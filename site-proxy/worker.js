/* SmallBall.Club front door (Cloudflare Worker).
   Serves the GitHub Pages site (slipnsliders.github.io/smallball-tools/) at the root of our own domain.
   The old github.io address keeps working exactly as before, so no installed kit breaks.
   Also /forum-feed/latest.json (and categories, top): the forum's public topic lists for the Forums page.
   Read-only: GET and HEAD only. No secrets, no storage. Paste into Cloudflare: see site-proxy/README.md. */
const ORIGIN = 'https://slipnsliders.github.io';
const BASE = '/smallball-tools';
const FORUM = 'https://smallball.discourse.group';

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

    // 🗣️ Forums page: the forum's public topic lists, read through our own address (the forum doesn't allow
    // other sites to read them directly). Only these public, read-only lists; cached for a minute.
    const feed = /^\/forum-feed\/(latest|categories|top)\.json$/.exec(path);
    if (feed) {
      const r = await fetch(FORUM + '/' + feed[1] + '.json', { headers: { accept: 'application/json' }, cf: { cacheTtl: 60, cacheEverything: true } });
      return new Response(r.body, { status: r.status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60', 'access-control-allow-origin': '*' } });
    }
    if (path === BASE || path.startsWith(BASE + '/')) return Response.redirect(url.origin + (path.slice(BASE.length) || '/') + url.search, 301);

    const headers = new Headers();
    for (const h of ['accept', 'accept-language', 'if-none-match', 'if-modified-since', 'range']) {
      const v = request.headers.get(h); if (v) headers.set(h, v);
    }
    const upstream = await fetch(ORIGIN + BASE + path + url.search, { method: request.method, headers, redirect: 'manual' });

    // GitHub adds the closing slash with a redirect (/hill -> /smallball-tools/hill/): keep the visitor on our domain.
    // 304 "Not Modified" (the answer to a refresh, "use your saved copy") is not a redirect: it has no location and
    // goes back to the browser as it is. Treating it as one sent every refresh to the homepage (fixed Dec 16, 2026).
    if (upstream.status >= 300 && upstream.status < 400 && upstream.status !== 304 && upstream.headers.get('location')) {
      let loc = upstream.headers.get('location');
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
