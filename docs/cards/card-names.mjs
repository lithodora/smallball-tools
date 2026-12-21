// 🃏 Card names (shared: the robots import it through scripts/card-names.mjs; Real Stats' player card imports it here): tidy a SmallBall man's name for a collector card. Owners type jersey numbers, position marks and
// symbols into names ("2 Bear Bryant**", "Loki (P)", "2 JeffVerde* - p", "+9)K.C. Jones"). The card shows the
// name only; a man whose name is just a number shows as "No. 3". The real name stays on the card data as `raw`.
const POS = new Set(['P', 'C', '1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF', 'B', 'DH', 'IF', 'OF', 'UT']);
export function cardName(raw) {
  let s = String(raw ?? '').normalize('NFKC').trim();
  if (/^#\d{5,}$/.test(s)) return 'Unnamed';          // SmallBall's placeholder for a man with no name
  const num = (s.match(/\d+/) || [])[0];
  s = s.replace(/\([^)]*\)/g, ' ')                 // (P) (L) (1)
    .replace(/\s+-\s+\S{1,2}\s*$/, ' ')             // trailing " - p"
    .replace(/^[^A-Za-z]*\d+[).\-:]?\s*/, ' ')     // leading jersey number: "2 ", "+9)", "10-", "3. "
    .replace(/[*~^!+#_|"`]+/g, ' ')                 // symbols
    .replace(/'+(\s|$)/g, '$1')                     // stray trailing quote
    .replace(/\s+[pP]$/, '')                        // trailing pitcher mark "Charlie p", "Adams P"
    .replace(/\.{2,}|…/g, ' ')                     // trailing "..."
    .replace(/^[\s\-.:@]+|[\s\-:@]+$/g, '')       // leftover dashes around the name ("-Intern-")
    .replace(/\s+/g, ' ').trim();
  if (/^(\d?[A-Z]{1,2}|[1-3]B)$/.test(s) && POS.has(s.replace(/^\d(?=[A-Z]{2})/, ''))) s = '';  // only a position left ("6SS", "4*1B")
  if (!/[A-Za-z]/.test(s)) return num ? 'No. ' + num : (String(raw ?? '').trim() || 'Unknown');
  if (s === s.toLowerCase()) s = s.replace(/\b[a-z]/g, c => c.toUpperCase());
  return s;
}
