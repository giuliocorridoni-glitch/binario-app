"""Dump embedded images from selected PDF pages + build a labelled contact sheet."""
import sys, os, fitz
from PIL import Image, ImageDraw

pdf, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
doc = fitz.open(pdf)
pages = [0, 1, 2, 6, 12, 13, 14, 15, 16, 17, 20, 36]
seen, thumbs = set(), []
for p in pages:
    for im in doc[p].get_images(full=True):
        xref, smask, w, h = im[0], im[1], im[2], im[3]
        if xref in seen or w < 100 or h < 60:
            continue
        seen.add(xref)
        pix = fitz.Pixmap(doc, xref)
        if smask:
            pix = fitz.Pixmap(pix, fitz.Pixmap(doc, smask))
        if pix.n - pix.alpha >= 4:
            pix = fitz.Pixmap(fitz.csRGB, pix)
        name = f"p{p+1}_x{xref}.png"
        pix.save(os.path.join(out, name))
        thumbs.append(name)

cols, tw, th = 8, 220, 170
rows = (len(thumbs) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw, rows * th), "white")
d = ImageDraw.Draw(sheet)
for i, n in enumerate(thumbs):
    im = Image.open(os.path.join(out, n)).convert("RGB")
    im.thumbnail((tw - 10, th - 30))
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x + 5, y + 5))
    d.text((x + 5, y + th - 22), n, fill="red")
sheet.save(os.path.join(out, "_sheet.png"))
print(len(thumbs), "images")
