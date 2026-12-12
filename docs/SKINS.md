# Skin Gallery: how it works and how to add a skin

The Club Kit's 🏟 Skins window has a 🖼 Gallery tab. It reads `docs/skins/skins.json` from the GitHub Pages site
(`https://slipnsliders.github.io/smallball-tools/skins/`) each time it opens, so a skin added here shows up for
every player within a few minutes, with no kit release. The public page `docs/skins/index.html` shows the same list.

## Files

- `docs/skins/parkNN-skin-name.jpg`: the skin, at its park's exact size (800×600 for most; Training field 671×561,
  Homerun stadium 700×600, Letterbox Park 800×450, Jurassic Park 714×600). JPEG, about 230 KB or less.
- `docs/skins/thumbs/parkNN-skin-name.jpg`: the same picture shrunk to fit 240×180.
- `docs/skins/skins.json`: one entry per skin:
  `{ "id": "park12-ice-park", "park": 12, "name": "Ice Park", "by": "Lithodora", "file": "park12-ice-park.jpg", "w": 800, "h": 600 }`

`NN` is the park number with two digits. The game knows parks only by number:
02 League field · 03 Training field (the game calls it Home field) · 04 Homerun stadium · 05 World Park · 06 Monster Park · 07 BrickYard ·
08 Alice's Park · 09 Field of Dreams · 10 Letterbox Park · 11 Jurassic Park · 12 Ocean Park · 13 Centennial Field.

## Before a skin goes in

1. **It lines up:** lay that park's overlay from the Skin Maker Stencil Pack on top. Home, the bases, the foul
   lines and poles, the wall and the scoreboard box should all match.
2. **Original art:** no real teams, sponsor logos or famous characters. Paint small logos out or leave the skin out.
3. **Credit:** `by` is the maker, or the clan for classic skins whose maker isn't known.
4. Use a new branch and a pull request, like any other change.

## Starting from SmallBall's own park

The Club Kit's 🏟 Skins window has 🛠 **Edit original** and ⬇ **Original** on every park. Both read `/parks/<n>/art.jpg` from SmallBall in the player's own browser (a plain GET, same as the game) and fit it to the park's paint size. Edit original opens the Skin Builder at `builder/?park=<n>#sbx-orig=<n>,<data URL>` (URI-encoded); the builder takes the picture from the address, clears the address, and draws only the add-ons on top (`recipe.base` in `builder.js`). The builder's **Picture** choice can also start from a picture the player uploads. The Skin Maker Stencil Pack zip also carries each park's own picture (`parkNN-name-original.jpg`, at the paint size, Slip's call on Dec 6): run **Actions → Stencil Pack park pictures** to refresh them; it pushes the branch `stencil-pack-art-update` for a pull request (`scripts/stencil-pack-art.py`).

## AI Skin Prompt Maker (Nano Banana)

`docs/skins/prompt/` writes a prompt for Google's Nano Banana (Gemini image models) from `builder/parks.js`. The AI stencil is drawn in the browser at twice the park's size, padded out to the nearest aspect ratio Gemini makes (4:3, 5:4, 16:9…) with extra sky/stands, and the prompt gives every landmark in that picture's pixels and percent. Step 4 stretches the returned picture to the stencil, crops the padding off, scales to the park's paint size and lays `builder/stencils/parkNN.png` on top, with move/size nudges. Start from can also be the Stencil Pack guide (`docs/skins/prompt/guides/parkNN-<name>-guide.png`, copied from the zip; park size, no padding, the prompt adds a guide key and says to paint over every line and label) or SmallBall's own park picture (`docs/skins/prompt/originals/parkNN-<name>-original.jpg`, the same files as the Stencil Pack zip; the prompt says to replace real sponsor logos). Nothing is uploaded. If `parks.js` changes, bump its `?v=` here too.

## Skin Builder community parts

The Skin Builder (`docs/skins/builder/`) has a **Community parts** menu fed by `docs/skins/builder/parts/parts.json`.
Players send parts in the 🏟 Skin Submissions Discord thread; once Slip says yes, add them like this:

1. Save the picture as `docs/skins/builder/parts/<id>.png` (PNG, see-through background, 400–1200 px on the long side, under ~150 KB; trim empty edges).
2. Add a line to `parts.json`: `{"id": "<id>", "name": "<what it's called>", "by": "<player>", "file": "<id>.png", "kind": "sign" | "field" | "scenery" | "sky"}`.
   `kind` is only where it starts; players can move any part anywhere.
3. Check it in the builder (tap it, try each "Where"), then branch → pull request → merge. It's live on the website in a minute; no Club Kit update.

Same rules as Gallery skins: original art only, no real team names, sponsor logos or famous characters. Ids are used in share links, so never rename one.

Players' own uploaded pictures never leave their browser and are left out of 🔗 share links; community parts are kept in the link (`parts=<id>~<kind>~<along>~<up>~<size>~<mowed>!…`).

When you change `builder.js`, `parks.js` or `palettes.js`, bump the `?v=` on their `<script>` tags in `docs/skins/builder/index.html`. Browsers keep these files for a while, and an old engine with a new page quietly breaks things (picture layers didn't draw on 1.69 night because of this).

## Community skins (shared by players, Dec 5 2026)

Players share skins themselves now, like club logos:
- **From the website:** the Skin Gallery page (`docs/skins/`) has a 📤 Share a skin form. It checks the picture is the park's shape (and resizes it to the exact size), shows it under the park's stencil lines, and posts it to the bot. It has a 🕰 Vintage option (era + "shared by") for old skins from back in the day.
- **From the Skin Builder:** 📤 Share to gallery posts the current design.
- **The bot** (`discord-bot/worker.js`, `/skins/*`) keeps them in the `LOGOS` KV (or a `SKINS` binding): `skin:index` (the list), `skin:img:<id>` (the picture). It checks the size matches the park, allows 4 shares an hour per player, and posts each one to `SKIN_CHANNEL` (or `LOGO_CHANNEL`) with ⭐ Feature and 🗑️ Remove buttons for mods. `/skins/like` and `/skins/use` count ❤️ likes and 🧢 uses (once per player; uses once a month); counts for the curated skins below live in `skin:stats`.
- **Deleting player-made skins without Discord:** open the Gallery with `?mod` (`/skins/?mod`), paste the bot key (`SHARED_SECRET`) and tap Turn on. Every player-made card then has 🗑 Delete, which calls the bot's `/skins/remove`. The key stays in that browser only (`sbx-skin-modkey`); Turn off forgets it. Curated skins (`skins.json`) are removed with a pull request.
- **Makers deleting their own:** `/skins/submit` answers with a one-time `token` (only its SHA-256 is kept, in `skin:own:<id>`). The Gallery and the Skin Builder save it in `sbx-skin-mine` ({ id: token }), and the Gallery shows 🗑 Delete mine on those cards, which calls `POST /skins/delete { id, token }`. Only the browser that shared it can; skins shared before this have no token (a mod deletes those). To fix a skin: delete it, then share the new one.
- **The Club Kit's 🖼 Gallery** shows both lists, with badges, 👥 Player-made / 🕰 Vintage / ⭐ Featured filters and ✨ Use remastered, and pings `/skins/use` when someone picks one.

Curated `skins.json` entries can carry `vintage`, `featured`, `fun` and `remasterOf` (a remaster rides on its original's card). A good community skin can be promoted into `skins.json` (copy the picture from `…/skins/<id>.jpg`).
