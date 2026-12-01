#!/usr/bin/env python3
"""Kokoro CPU test: a tiny local web server for the test page.

Why a server at all: multithreaded WebAssembly needs SharedArrayBuffer, and browsers only allow that on a page that
is "cross-origin isolated", which a page only gets when it's served with two headers:
    Cross-Origin-Opener-Policy: same-origin
    Cross-Origin-Embedder-Policy: require-corp
A file:// page can't send headers, so this script serves the folder on http://127.0.0.1 (a secure context, like
https) with those headers. This is the Firefox work-around from Mozilla bug 1673477: a regular web page with
COOP/COEP that runs the model in a worker.

Model files: the first time a file is asked for, it's downloaded once from huggingface.co (the same files the Club Kit
downloads) into ./hf-cache next to this script, and served from there after that. Nothing else is fetched from
anywhere; SmallBall's servers are never contacted. Run with --offline to refuse any download.

Usage:  python serve.py [--port 8787] [--offline] [--no-open]
Only listens on 127.0.0.1 (this computer). Python 3.8+, standard library only.
"""
import argparse, hashlib, http.server, os, shutil, socketserver, sys, threading, urllib.request, webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "hf-cache")
# The Club Kit's own ONNX Runtime + kokoro-js files: ./vendor if it was copied next to this script, else the repo copy.
VENDOR = next((p for p in [os.path.join(HERE, "vendor"), os.path.join(HERE, "..", "..", "club-kit", "extension", "kokoro", "vendor")]
               if os.path.isfile(os.path.join(p, "kokoro.bundle.js"))), None)
# Only these model repos may be fetched (the page asks for nothing else).
ALLOWED = ("onnx-community/Kokoro-82M-v1.0-ONNX/",)
TYPES = {".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".json": "application/json",
         ".html": "text/html; charset=utf-8", ".css": "text/css", ".onnx": "application/octet-stream", ".bin": "application/octet-stream",
         ".md": "text/plain; charset=utf-8", ".wav": "audio/wav"}
LOCK = threading.Lock()
OFFLINE = False


def fetch_once(rel):
    """Download huggingface.co/<rel> into the cache (once) and return the local path."""
    dest = os.path.normpath(os.path.join(CACHE, rel))
    if not dest.startswith(CACHE + os.sep):
        return None
    if os.path.isfile(dest):
        return dest
    if OFFLINE or not rel.startswith(ALLOWED) or "/resolve/" not in rel:
        return None
    with LOCK:   # one download at a time (the page asks for the same file from several places)
        if os.path.isfile(dest):
            return dest
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        url = "https://huggingface.co/" + rel
        print(f"  downloading {url} (once) ...", flush=True)
        tmp = dest + ".part"
        h = hashlib.sha256()
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "kokoro-cpu-test"}), timeout=60) as r, open(tmp, "wb") as f:
                while True:
                    b = r.read(1 << 20)
                    if not b:
                        break
                    h.update(b)
                    f.write(b)
        except Exception as e:
            print(f"  download failed: {e}", flush=True)
            try:
                os.remove(tmp)
            except OSError:
                pass
            return None
        os.replace(tmp, dest)
        print(f"  saved {os.path.relpath(dest, HERE)}  sha256 {h.hexdigest()}", flush=True)
        return dest


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=HERE, **k)

    def end_headers(self):
        # cross-origin isolation (SharedArrayBuffer → multithreaded WebAssembly)
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        if self.path.startswith("/hf/"):   # model files: also readable by the test extension (ext-thread-test)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
        else:
            self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def guess_type(self, path):
        return TYPES.get(os.path.splitext(path)[1].lower()) or super().guess_type(path)

    def log_message(self, fmt, *args):
        if "/hf/" not in (args[0] if args else ""):
            return   # keep the console quiet: only model requests are shown
        sys.stdout.write("  " + (fmt % args) + "\n")

    def send_file(self, path):
        try:
            f = open(path, "rb")
        except OSError:
            return self.send_error(404)
        with f:
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size))
            self.end_headers()
            if self.command != "HEAD":
                shutil.copyfileobj(f, self.wfile)

    def route(self):
        p = self.path.split("?", 1)[0].split("#", 1)[0]
        if p.startswith("/hf/"):
            rel = urllib.request.unquote(p[4:])
            local = fetch_once(rel)
            return self.send_file(local) if local else self.send_error(404, "not cached" + (" (offline)" if OFFLINE else ""))
        if p.startswith("/vendor/"):
            if not VENDOR:
                return self.send_error(404, "Club Kit vendor files not found")
            name = os.path.basename(p)
            return self.send_file(os.path.join(VENDOR, name))
        if p.startswith("/hf-cache/"):
            return self.send_error(403)
        return None

    def do_GET(self):
        if self.route() is None:
            super().do_GET()

    def do_HEAD(self):
        if self.route() is None:
            super().do_HEAD()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    global OFFLINE
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--port", type=int, default=8787)
    ap.add_argument("--offline", action="store_true", help="never download; serve only what's in hf-cache")
    ap.add_argument("--no-open", action="store_true", help="don't open the browser")
    a = ap.parse_args()
    OFFLINE = a.offline
    if not VENDOR:
        sys.exit("Can't find the Club Kit's kokoro/vendor files (kokoro.bundle.js). Put them in ./vendor next to this script.")
    url = f"http://127.0.0.1:{a.port}/"
    srv = Server(("127.0.0.1", a.port), Handler)
    print(f"Kokoro CPU test on {url}   (Ctrl+C to stop)")
    print(f"  runtime files: {os.path.relpath(VENDOR, HERE)}   model cache: hf-cache{'   OFFLINE' if OFFLINE else ''}")
    print("  Open it in Chrome/Edge and in Firefox; both get cross-origin isolation from this server.")
    if not a.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
