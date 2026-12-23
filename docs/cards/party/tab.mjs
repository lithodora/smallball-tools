// 🃏 The Party tab of the SBSN Live Companion (docs/sbsnlive/): rip and trade buttons, the newest pack with 🔥 / 😱, Pull of the
// Party voting, big pulls, trades. mount(el) draws into el and keeps it fresh until el leaves the page.
import { esc, cardHtml, smoothIn } from "../card-view.mjs?v=6";
import { PARTY, GIFTS, ripFeed, tradeFeed, giftFeed, givers, send, isBig, ago, packName, cardLine, whyBig, also } from "./feed.mjs?v=6";
const CSS = `.pt-go{display:flex;gap:8px;margin-bottom:10px}.pt-go a{flex:1;text-align:center;text-decoration:none;color:#fff;font:600 18px/1.2 'Barlow Condensed',Barlow,sans-serif;border-radius:10px;padding:14px 6px;background:#C8102E}.pt-go a+a{background:#16733a}
.pt-one{display:flex;gap:14px;align-items:flex-start}.pt-cd{position:relative;flex:none;overflow:hidden}.pt-cd>div{position:absolute;left:0;top:0;width:280px;height:402px;transform-origin:0 0}
.pt-one h2{margin:2px 0 4px;overflow-wrap:anywhere}.pt-k{font:600 13px/1.2 Barlow,sans-serif;color:#ffe27a;text-transform:uppercase;letter-spacing:.06em}.pt-t{min-width:0;flex:1}.pt-rx{display:flex;gap:8px;margin-top:10px}.pt-rx button,.pt-vt button{min-height:40px;border-radius:20px;padding:4px 14px}
.pt-rw{display:flex;gap:10px;padding:8px 0;border-top:1px solid #22355a}.pt-rw:first-of-type{border-top:0}.pt-rw>div{flex:1;min-width:0}.pt-rw b{display:block;overflow-wrap:anywhere}.pt-rw small{color:#b9c2d6;font-size:14px}.pt-rw em{font-style:normal;color:#fde68a;white-space:nowrap;font-size:14px}
.pt-vt{display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #22355a}.pt-vt>div:nth-child(2){flex:1;min-width:0}.pt-vt button.on{background:#f5b301;color:#1a1300;border-color:#f5b301}`;
const LS = { get: (k) => { try { return localStorage.getItem(k) || ""; } catch (_) { return ""; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
const vid = () => { let v = LS.get("sbsn-party-v"); if (!/^[a-z0-9]{6,20}$/.test(v)) { v = Array.from({ length: 14 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join(""); LS.set("sbsn-party-v", v); } return v; };
const card = (m, w) => `<div class="pt-cd" style="width:${w}px;height:${Math.round(w * 402 / 280)}px"><div style="transform:scale(${w / 280})">${cardHtml(m, m.club || { n: "", t: 0 })}</div></div>`;
let R = null, T = null, G = null; const did = new Set();
export function mount(el, demo) {
  const doc = el.ownerDocument; if (!doc.getElementById("pt-css")) { const s = doc.createElement("style"); s.id = "pt-css"; s.textContent = CSS; doc.head.appendChild(s); const l = doc.createElement("link"); l.rel = "stylesheet"; l.href = new URL("../card-view.css?v=6", import.meta.url); doc.head.appendChild(l); }
  let sig = "", msg = "";
  const paint = (force) => {
    const now = R ? R.now : Date.now(), p = R && R.packs[0], h = p && p.cards[0], V = R && R.vote, mine = LS.get("sbsn-party-vote"), row = (a, b, at) => `<div class="pt-rw"><div><b>${esc(a)}</b><small>${esc(b)}</small></div><em>${ago(at, now)}</em></div>`;
    const tr = T ? T.done.slice(0, 4).map((d) => [d.at, `${d.a} and ${d.b} traded`, d.give.map(cardLine).join(", ") + " for " + d.get.map(cardLine).join(", ")]).concat(T.up.slice(0, 4).map((u) => [u.at, `${u.who} put ${u.card.n} up for trade`, u.x ? "Looking for: " + u.x : cardLine(u.card)])).sort((a, b) => b[0] - a[0]).slice(0, 5) : [];
    const k = JSON.stringify([p && [p.id, p.rx, ago(p.at, now)], V && [V.open, V.n, V.opts.map((x) => x.votes)], mine, tr.map((x) => [x[1], ago(x[0], now)]), R && R.big.length, G && G.length, now < GIFTS.to, msg, !!R]); if (!force && k === sig) return; sig = k;
    const t = (R && R.tot) || {};
    el.innerHTML = `<div class="pt-go"><a href="https://smallball.club/cards/open/#mine" target="_blank" rel="noopener">🎁 Rip my packs</a><a href="https://smallball.club/cards/trade/" target="_blank" rel="noopener">🔁 Trade</a></div>` +
      (V && V.opts.length > 1 ? `<section><h2>🏆 Pull of the Party</h2><p class="hint">${V.open ? "Vote for the best pull. You can change it until 10 PM Eastern." : "Voting is closed. Thanks for voting!"}</p>${V.opts.slice().sort((a, b) => (V.open ? 0 : b.votes - a.votes)).map((x) => `<div class="pt-vt">${card(x.card, 52)}<div><b>${esc(x.who)}: ${esc(cardLine(x.card))}</b><br><small>${x.votes} vote${x.votes === 1 ? "" : "s"}</small></div>${V.open ? `<button type="button" data-ptv="${esc(x.id)}" class="${mine === x.id ? "on" : ""}">${mine === x.id ? "✓ Mine" : "Vote"}</button>` : ""}</div>`).join("")}</section>` : "") +
      (p ? `<section><div class="pt-one">${card(h, 140)}<div class="pt-t"><div class="pt-k">${isBig(h) ? "🔥 Big pull" : "Just ripped"} · ${ago(p.at, now)}</div><h2>${esc(p.who)}</h2><div>${esc(cardLine(h))}</div><div class="hint">${esc([p.club.n, packName(p)].filter(Boolean).join(" · "))}</div>${also(p.cards.slice(1)) ? `<div class="hint">Also: ${esc(also(p.cards.slice(1)))}</div>` : ""}<div class="pt-rx">${["🔥", "😱"].map((e) => `<button type="button" data-ptr="${e}" data-id="${esc(p.id)}">${e} ${(p.rx || {})[e] || 0}</button>`).join("")}</div></div></div></section>`
        : `<section><h2>🃏 The Card Ripping Party</h2><p class="hint">${!R ? "Loading…" : now < PARTY.open ? "Packs open Christmas Eve at 7 PM Eastern. Everyone gets five free, and the best pulls show up here and on SBSN." : "Waiting for the next pack. It could be yours!"}</p></section>`) +
      (now < GIFTS.to || (G && G.length) ? `<section><h2>🎁 Give a ticket for Christmas</h2><p class="hint">${now < GIFTS.to ? "Got a spare one? In your trainer, gift any ticket to <b>club 1552</b> until noon Eastern on Christmas Day. It goes to another owner as a card with your name on it, now or when a new owner comes in." : "The collection is closed. Thank you to everyone who gave one!"}</p>${G && G.length ? `<p class="hint"><b>${G.length} given so far.</b> Thank you ${esc(givers(G).slice(0, 8).map((g) => g.who).join(", "))}!</p>` : ""}<div class="pt-go" style="margin:8px 0 0"><a href="https://smallball.club/cards/gifts/" target="_blank" rel="noopener">${now < GIFTS.to ? "🎁 How to give one" : "🎁 See who gave"}</a></div></section>` : "") +
      (msg ? `<p class="hint">${esc(msg)}</p>` : "") +
      (R && R.big.length ? `<section><h2>🔥 Biggest pulls</h2>${R.big.slice(0, 5).map((x) => row(`${x.who}: ${cardLine(x.card)}`, whyBig(x.card), x.at)).join("")}</section>` : "") +
      (tr.length ? `<section><h2>🔁 Trade wire</h2>${tr.map((x) => row(x[1], x[2], x[0])).join("")}</section>` : "") +
      (t.packs ? `<p class="note">${t.packs.toLocaleString("en-US")} packs ripped · ${t.cards.toLocaleString("en-US")} cards · ${t.santa}/10 Santas · ${t.hawt}/12 Hawt Dogs found</p>` : "") + '<p class="note">Don\'t want your pulls shown? Turn it off on the Rip page, under My binder.</p>';
    smoothIn(el);
  };
  el.onclick = async (e) => {
    const r = e.target.closest("[data-ptr]"), v = e.target.closest("[data-ptv]"); if (!r && !v) return; e.stopPropagation(); msg = "";
    if (r) { const p = R.packs.find((x) => x.id === r.dataset.id), k = r.dataset.id + r.dataset.ptr; if (!p || did.has(k)) return; did.add(k); p.rx = Object.assign({}, p.rx, { [r.dataset.ptr]: ((p.rx || {})[r.dataset.ptr] || 0) + 1 }); paint(); if (!demo) send({ do: "rx", v: vid(), id: r.dataset.id, e: r.dataset.ptr }); return; }
    v.disabled = true; const o = demo ? { ok: true } : await send({ do: "vote", v: vid(), id: v.dataset.ptv }); if (o.ok) LS.set("sbsn-party-vote", v.dataset.ptv); else msg = o.error || "That didn't work. Try again."; paint(true);
  };
  paint(true);
  (async () => { for (let n = 0; el.isConnected; n++) { if (!doc.hidden || !n) { const [a, b, g] = await Promise.all([ripFeed(demo), n % 3 ? null : tradeFeed(demo), n % 20 ? null : giftFeed(demo)]); if (a) R = a; if (b) T = b; if (g) G = g; if (el.isConnected) paint(); } await new Promise((r) => setTimeout(r, 6000)); } })();
}
