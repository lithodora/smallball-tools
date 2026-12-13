#!/usr/bin/env python3
"""Adds SmallBall's own park pictures to the Skin Maker Stencil Pack zip.

usage: python3 scripts/stencil-pack-art.py <folder with art2.jpg … art13.jpg>
Each picture is fitted to the park's paint size (the size the stencils use) and saved in the zip as
parkNN-<name>-original.jpg, next to that park's guide and overlay. README.txt is updated to match.
The pictures are fetched by .github/workflows/stencil-pack-art.yml (a plain read of /parks/<n>/art.jpg).
"""
import io, sys, zipfile, pathlib
from PIL import Image

ZIP = pathlib.Path("downloads/SmallBall-Skin-Maker-Stencils.zip")
SIZE = {3: (671, 561), 4: (700, 600), 10: (800, 450), 11: (714, 600)}

src = pathlib.Path(sys.argv[1])
old = zipfile.ZipFile(ZIP)
names = {}
for n in old.namelist():   # park02-league-field-guide.png -> 2: "park02-league-field"
    if n.endswith("-guide.png"):
        names[int(n[4:6])] = n[: -len("-guide.png")]
assert len(names) == 12, names

buf = io.BytesIO()
out = zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED)
for info in old.infolist():
    if info.filename.endswith("-original.jpg") and "/" not in info.filename:
        continue   # replaced below (the full-art/ copies are stencil-pack-fullart.py's)
    data = old.read(info.filename)
    if info.filename == "README.txt":
        t = data.decode("utf-8")
        t = t.replace("There's no SmallBall artwork in this pack: just lines, labels and a grid.",
                      "It also has a copy of each park's own SmallBall picture to start from.")
        if "-original.jpg" not in t:
            t = t.replace("  contact-sheet.png ",
                          "  parkNN-name-original.jpg  SmallBall's own picture of that park, at the park's paint size.\n"
                          "                            Paint on it, or put the overlay on top to see how it lines up.\n"
                          "  contact-sheet.png ", 1)
        data = t.encode("utf-8")
    out.writestr(info, data)

for pk, base in sorted(names.items()):
    f = src / f"art{pk}.jpg"
    img = Image.open(f).convert("RGB")
    W, H = SIZE.get(pk, (800, 600))
    print(f"park {pk}: {img.size[0]}x{img.size[1]} -> {W}x{H}  {base}-original.jpg")
    if img.size != (W, H):
        img = img.resize((W, H), Image.LANCZOS)
    b = io.BytesIO(); img.save(b, "JPEG", quality=92)
    out.writestr(f"{base}-original.jpg", b.getvalue())
out.close(); old.close()
ZIP.write_bytes(buf.getvalue())
print("wrote", ZIP, len(buf.getvalue()), "bytes")
