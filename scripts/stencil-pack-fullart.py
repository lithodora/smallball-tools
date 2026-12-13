#!/usr/bin/env python3
"""Adds 🖼 full art versions to the Skin Maker Stencil Pack zip (Dec 13, 2026).

usage: python3 scripts/stencil-pack-fullart.py
A full art skin is the game player's own shape (1160:730) at the park's height, e.g. 953×600 for an 800×600 park;
the park sits in the middle and the strips on each side are art only. For every park with strips (all but 10) this
writes full-art/parkNN-name-full-art-guide.png, -overlay.png and -original.jpg (if the pack has the original), built
from the park's regular files, and adds a FULL ART section to README.txt. Safe to run again (it replaces its own files).
"""
import io, zipfile, pathlib
from PIL import Image, ImageDraw, ImageFont

ZIP = pathlib.Path("downloads/SmallBall-Skin-Maker-Stencils.zip")
SIZE = {3: (671, 561), 4: (700, 600), 10: (800, 450), 11: (714, 600)}

def font(n):
    for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"):
        try: return ImageFont.truetype(f, n)
        except OSError: pass
    return ImageFont.load_default()

def dashed(d, x, h, col):
    for y in range(0, h, 14): d.line([(x, y), (x, min(h, y + 8))], fill=col, width=2)

def side_label(img, x0, w, h, text):
    t = Image.new("RGBA", (h, w), (0, 0, 0, 0)); td = ImageDraw.Draw(t); f = font(max(12, min(18, w // 5)))
    tw = td.textlength(text, font=f); td.text(((h - tw) / 2, (w - 20) / 2), text, font=f, fill=(255, 210, 90, 255))
    img.alpha_composite(t.rotate(90, expand=True), (x0, 0))

old = zipfile.ZipFile(ZIP)
names = {int(n[4:6]): n[: -len("-guide.png")] for n in old.namelist() if n.endswith("-guide.png") and "/" not in n}
assert len(names) == 12, names
made = {}
for k, base in sorted(names.items()):
    W, H = SIZE.get(k, (800, 600)); WW = round(H * 1160 / 730)
    if WW <= W + 8: continue   # Letterbox Park is wider than the player: no strips, no full art
    x0 = (WW - W) // 2
    g = Image.open(io.BytesIO(old.read(base + "-guide.png"))).convert("RGBA").resize((W, H))
    wide = Image.new("RGBA", (WW, H), (22, 26, 40, 255)); d = ImageDraw.Draw(wide)
    for s in range(-H, WW, 18): d.line([(s, H), (s + H, 0)], fill=(40, 46, 66, 255), width=2)   # hatched = art only
    wide.alpha_composite(g, (x0, 0)); d = ImageDraw.Draw(wide)
    for x in (x0, x0 + W): dashed(d, x, H, (255, 210, 90, 255))
    side_label(wide, 0, x0, H, "FULL ART · art only · stands, lights, scenery")
    side_label(wide, x0 + W, WW - x0 - W, H, "FULL ART · art only · stands, lights, scenery")
    d.rectangle([x0 + 6, H - 30, x0 + 300, H - 8], fill=(0, 0, 0, 170)); d.text((x0 + 12, H - 28), f"FULL ART {WW}×{H} · field = middle {W}", font=font(14), fill=(255, 255, 255, 255))
    b = io.BytesIO(); wide.convert("RGB").save(b, "PNG", optimize=True); made[f"full-art/{base}-full-art-guide.png"] = b.getvalue()
    o = Image.open(io.BytesIO(old.read(base + "-overlay.png"))).convert("RGBA").resize((W, H))
    ow = Image.new("RGBA", (WW, H), (0, 0, 0, 0)); ow.alpha_composite(o, (x0, 0)); od = ImageDraw.Draw(ow)
    for x in (x0, x0 + W): dashed(od, x, H, (255, 210, 90, 200))
    b = io.BytesIO(); ow.save(b, "PNG", optimize=True); made[f"full-art/{base}-full-art-overlay.png"] = b.getvalue()
    if base + "-original.jpg" in old.namelist():
        p = Image.open(io.BytesIO(old.read(base + "-original.jpg"))).convert("RGB").resize((W, H))
        pw = Image.new("RGB", (WW, H), (107, 114, 128)); pw.paste(p, (x0, 0))
        b = io.BytesIO(); pw.save(b, "JPEG", quality=90); made[f"full-art/{base}-full-art-original.jpg"] = b.getvalue()

README = """
FULL ART SKINS (the full-art folder)
  A full art skin is painted at the game player's own shape, so your art also fills the strips on each
  side of the park (normally a stretched copy of the picture's edge). The park-size middle lines up exactly
  like a regular skin; the sides are art only: stands, light towers, the wall carrying on, scenery.
    Most parks            953×600  (field = middle 800×600)
    Home field (3)        891×561  (field = middle 671×561)
    Homerun stadium (4)   953×600  (field = middle 700×600)
    Jurassic Park (11)    953×600  (field = middle 714×600)
    Letterbox Park (10)   no full art: it's already wider than the player
  full-art/parkNN-name-full-art-guide.png     the guide in the middle, hatched art-only sides, dashed
                                              gold lines where the field's picture ends
  full-art/parkNN-name-full-art-overlay.png   the overlay at full art size (see-through sides)
  full-art/parkNN-name-full-art-original.jpg  SmallBall's own picture in the middle, gray sides to paint
  The scoreboard box is your call: with Baseball only on (Club Kit and SBSN) SmallBall's scoreboard is
  hidden, so you can paint that spot as part of your stadium (your own board face, a video board, a sign,
  scenery), or keep a plain dark board there for SmallBall's scoreboard, like a regular skin.
  Share full art skins in the Gallery like any skin: https://smallball.club/skins/#fullart
"""
buf = io.BytesIO(); out = zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED)
for info in old.infolist():
    if info.filename.startswith("full-art/"): continue
    data = old.read(info.filename)
    if info.filename == "README.txt":
        t = data.decode("utf-8")
        if "FULL ART SKINS" in t: t = t[: t.index("\nFULL ART SKINS")] + t[t.index("\nPark numbers:"):] if "\nPark numbers:" in t[t.index("FULL ART SKINS"):] else t
        t = t.replace("\nPark numbers:", README + "\nPark numbers:", 1); data = t.encode("utf-8")
    out.writestr(info, data)
for n, data in made.items(): out.writestr(n, data)
out.close(); ZIP.write_bytes(buf.getvalue()); print("full art files:", len(made))
