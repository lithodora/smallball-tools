# SBTC page kit: the baseline for every tournament page

Every SBTC tournament page (the ballpark bracket, the golf Scramble, and anything new) follows one flow and shares one set of pieces. They live in `tournament-script/SmallBallTournament.gs` as `PAGE_KIT_CSS_` and `PAGE_KIT_JS_`. A page template pulls them in by writing `/*KIT_CSS*/` in its `<style>` block and `//KIT_JS` right after `var D=__DATA__;`. `pageHtml_` swaps those markers for the kit when it publishes the page.

## The flow (top to bottom)

1. **Sticky jump bar** (`kbar(name, links)`): short links to the page's sections, such as Now · On the field · Bracket · Clubs · Rules. The tournament name is hidden on phones.
2. **Compact header:** a back link, a small kicker, the title and a row of **chips** (`chipRow([...])`) for pace, format, star range, weekly, club count and prizes. A long prize list becomes "Prizes: see the rules". Keep it to about one phone screen's top half.
3. **The status box** (`<section class="now su|live|fin" id="now">`): what's happening and what to do. It is always the first thing after the header.
   - **Sign-ups:** `nowHead('Sign-ups are open <em>closes in …</em>')`, then **3 numbered `steps([...])`**: sign up in Discord (`/signup`, with the form as a small fallback), when the draw happens, and how play works for this pace. Then `signupBtn()`.
   - **Live:** `nowHead('Live · <round>')`, then `stats([[n,'to play'],[n,'found'],[done/total,'done']])`.
   - **Finished:** `nowHead('Finished · 👑 champ')`.
   - Every phase ends with the **Your club** picker (`picker(list)`) and the page's own **next-step card** (`<div class="mine">`). The card always answers "what do I do now?" in one bold line ("👉 Your move: …"), with a big `playBtn(me, opp, 'Start the game')` when there's an action.
4. **What's live now:** the matches being played right now as full-width cards (ballpark: "On the field now"; Scramble: "The draw"). The player's own match gets `.me` / `.k-me` (green outline, "⭐ YOURS").
5. **The full bracket / roster / standings.**
6. **Rules / How it works** (`<details id="rules" open>`: open by default, players can fold it).
7. Updated time in the footer.

## Rules of thumb

- **Discord first.** Sign-up text and buttons point to `/signup` and the channel (`D.chat`). The form is the backup.
- **One bold "do this" line per state.** Skip paragraphs of explanation in the status box. Detail goes in the rules.
- **Phone first (390 px wide).** No sideways scrolling for anything you have to act on, only for the full bracket, with a "👉 Swipe sideways" hint.
- **Color means something:** `--k-go` red = waiting on you / open, `--k-accent` gold = found / airing, `--k-ok` green = yours or done.
- **No spoilers:** a score shows only once its game has aired.
- The chosen club is remembered on the player's device (`localStorage sbtc_club`), and `?club=12345` in a link preselects it.

## Theming

A page sets these colors in its own `:root` (see the ballpark and golf themes in the templates):

`--k-panel --k-field --k-edge --k-line --k-ink --k-muted --k-accent --k-go --k-ok --k-link --k-code --k-bar --k-barink --k-barmuted --k-chip --k-chipink --k-chipedge`

## Kit helpers (JS)

`cnt(ms)` countdown · `ME` / `pick(id)` chosen club · `picker(list, label)` · `steps(items)` · `chipRow(items)` · `stats(pairs)` · `nowHead(html)` · `kbar(name, links)` · `playBtn(me, opp, text)` · `changeLink()` · `signupBtn()` · `chatLink(text)` · `rnd(match)` round name.

A new page writes only its own `mine()`-style card and its own now-panel content. Everything else comes from the kit.

## Data a page can count on (bracket.json)

`name, pace (slowpitch|quickdraw), noClock, weekly, stars, chat, form, prizes, signupClose, start, entrants[]`, and once drawn: `seeds[], matches[] (a, z, w, sc, open, live, dl, g, sp {A,B} for Slow Pitch, games[] for the Scramble), out[], champ, done`.
