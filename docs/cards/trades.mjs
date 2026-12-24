// 🔁 Collector Cards trading: what the pages need to know about it. The trades live in the sbsn-live relay (/trade); the bot's
// binder keeps every card you ever got, so a page showing a binder takes out the traded-away cards and adds the traded-in ones.
export const RELAY = "https://sbsn-live.bamafan425.workers.dev/trade";
export const tradeId = (c) => { const m = Number(c && c.mint), t = Date.parse((c && c.at) || ""); return m > 0 && t > 0 ? m + "-" + t.toString(36) : ""; };
// { out: [ids], in: [cards] }, or null if the relay didn't answer within 4 seconds
export const moves = (id) => fetch(RELAY + "?b=" + id, { signal: AbortSignal.timeout(4000) }).then((r) => r.json()).then((o) => (o && o.ok ? o : null)).catch(() => null);
// 🧝 3 men of your own Christmas pack are with the elves until the relay swaps them (or a day passes): shown as a wrapped card
const ELF_MS = 864e5;
const wrap = (cards, mv) => { const done = new Set((mv && mv.elf) || []); return cards.map((c) => c.elf && Date.now() - Date.parse(c.at) < ELF_MS && !done.has(tradeId(c)) ? Object.assign({}, c, { kind: "wrap" }) : c); };
export const withTrades = (cards, mv) => { if (!cards) return cards; if (!mv) return wrap(cards, mv); const gone = new Set(mv.out); return wrap(cards.filter((c) => !gone.has(tradeId(c))), mv).concat(mv.in); };
