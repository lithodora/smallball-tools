/* smallball.club front door (Cloudflare Worker).
   Serves the GitHub Pages site (slipnsliders.github.io/smallball-tools/) at the root of our own domain.
   The old github.io address keeps working exactly as before, so no installed kit breaks.
   Read-only: GET and HEAD only. No secrets, no storage. Paste into Cloudflare: see site-proxy/README.md. */
const ORIGIN = 'https://slipnsliders.github.io';
const BASE = '/smallball-tools';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });

    // A link written the old way (/smallball-tools/hill/) still lands on the right page.
    let path = url.pathname;
    if (path === BASE || path.startsWith(BASE + '/')) return Response.redirect(url.origin + (path.slice(BASE.length) || '/') + url.search, 301);

    const headers = new Headers();
    for (const h of ['accept', 'accept-language', 'if-none-match', 'if-modified-since', 'range']) {
      const v = request.headers.get(h); if (v) headers.set(h, v);
    }
    const upstream = await fetch(ORIGIN + BASE + path + url.search, { method: request.method, headers, redirect: 'manual' });

    // GitHub adds the closing slash with a redirect (/hill -> /smallball-tools/hill/): keep the visitor on our domain.
    if (upstream.status >= 300 && upstream.status < 400) {
      let loc = upstream.headers.get('location') || '/';
      if (loc.startsWith(ORIGIN)) loc = loc.slice(ORIGIN.length);
      if (loc === BASE || loc.startsWith(BASE + '/')) loc = loc.slice(BASE.length) || '/';
      if (/^https?:/i.test(loc)) return Response.redirect(loc, 302);
      return Response.redirect(new URL(loc, url.origin).toString(), upstream.status === 301 ? 301 : 302);
    }

    const out = new Headers(upstream.headers);
    out.set('access-control-allow-origin', '*');   // the kit and On Air read our .json files from other pages
    out.delete('x-github-request-id');
    return new Response(upstream.body, { status: upstream.status, headers: out });
  }
};
