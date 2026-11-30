# Skin Gallery: how it works and how to add a skin

The Club Kit's 🏟 Skins window has a 🖼 Gallery tab. It reads `docs/skins/skins.json` from the GitHub Pages site
(`https://slipnsliders.github.io/smallball-tools/skins/`) each time it opens, so a skin added here shows up for
every player within a few minutes, with no kit release. The public page `docs/skins/index.html` shows the same list.

## Files

- `docs/skins/parkNN-skin-name.jpg`: the skin, at its park's exact size (800×600 for most; Home field 671×561,
  Homerun stadium 700×600, Letterbox Park 800×450, Jurassic Park 714×600). JPEG, about 230 KB or less.
- `docs/skins/thumbs/parkNN-skin-name.jpg`: the same picture shrunk to fit 240×180.
- `docs/skins/skins.json`: one entry per skin:
  `{ "id": "park12-ice-park", "park": 12, "name": "Ice Park", "by": "Elemental", "file": "park12-ice-park.jpg", "w": 800, "h": 600 }`

`NN` is the park number with two digits. The game knows parks only by number:
02 League field · 03 Home field · 04 Homerun stadium · 05 World Park · 06 Monster Park · 07 BrickYard ·
08 Alice's Park · 09 Field of Dreams · 10 Letterbox Park · 11 Jurassic Park · 12 Ocean Park · 13 Centennial Field.

## Before a skin goes in

1. **It lines up:** lay that park's overlay from the Skin Maker Stencil Pack on top. Home, the bases, the foul
   lines and poles, the wall and the scoreboard box should all match.
2. **Original art:** no real teams, sponsor logos or famous characters. Paint small logos out or leave the skin out.
3. **Credit:** `by` is the maker, or the clan for classic skins whose maker isn't known.
4. Use a new branch and a pull request, like any other change.
