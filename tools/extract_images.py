"""Extract and name the images BINARIO app needs from the presentation PDF.
Usage: python -I tools/extract_images.py <BINARIO.pdf> <out_img_dir> <out_icons_dir>
"""
import sys, os, io, fitz
from PIL import Image

pdf, out, icons = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
os.makedirs(icons, exist_ok=True)
doc = fitz.open(pdf)


def load(xref):
    """Return a PIL RGB(A) image for an xref, applying its soft mask."""
    base = fitz.Pixmap(doc, xref)
    info = doc.xref_get_key(xref, "SMask")
    if info[0] == "xref":
        mask = fitz.Pixmap(doc, int(info[1].split()[0]))
        base = fitz.Pixmap(base, mask)
    if base.n - base.alpha >= 4:
        base = fitz.Pixmap(fitz.csRGB, base)
    return Image.open(io.BytesIO(base.tobytes("png")))


def save(img, name, max_w=900, q=82):
    img = img.convert("RGB")
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    img.save(os.path.join(out, name + ".webp"), "WEBP", quality=q, method=6)


def crop_frac(img, l, t, r, b):
    w, h = img.size
    return img.crop((round(l * w), round(t * h), round(r * w), round(b * h)))


# --- Signature menu (slide 13) ---
meals = {
    2853: "m01-pesto", 2862: "m02-salmon-pasta", 2869: "m03-couscous",
    2876: "m04-black-rice", 2885: "m05-farro", 2892: "m06-udon",
    2901: "m07-salmon", 2906: "m08-chicken", 2911: "m09-nuggets",
    2920: "m10-tuna", 2927: "m11-beef", 2934: "m12-seabass",
}
for x, n in meals.items():
    save(load(x), n, 700)

# --- Desserts & drinks (slide 14) ---
for x, n in {2985: "d-tiramisu", 3064: "d-banana-bread", 3069: "d-apple-cake",
             3072: "drink-kombucha"}.items():
    save(load(x), n, 700)

# Counter grid 2x4 (fruit cup, protein bar, avocado egg, avocado salmon / wrap, yogurt, juice)
grid = load(2999).convert("RGB")
names = [["c-fruit-cup", "c-protein-bar", "c-avocado-egg", "c-avocado-salmon"],
         ["c-wrap", "c-yogurt", "c-juice", None]]
for r, row in enumerate(names):
    for c, n in enumerate(row):
        if n:
            save(crop_frac(grid, c / 4, r / 2, (c + 1) / 4, (r + 1) / 2), n, 400)

# --- Brand ---
save(load(55), "logo-full", 1000)
logo = load(55).convert("RGB")
save(load(61), "train", 600)
save(crop_frac(load(67).convert("RGB"), 0.40, 0.10, 0.86, 0.95), "store", 900)

# --- Station / location (slide 7) ---
save(load(134), "station-platforms", 1000)
save(load(131), "station-aerial", 700)

# --- Locker + lounge crops from slide-2 render (2000x1125 reference) ---
slide2 = load(64).convert("RGB")
save(crop_frac(slide2, 62 / 2000, 515 / 1125, 322 / 2000, 740 / 1125), "lockers", 600)
save(crop_frac(slide2, 745 / 2000, 517 / 1125, 997 / 2000, 740 / 1125), "lounge-2", 600)

# --- Packaging (slide 15) ---
for x, n in {3093: "pack-open", 3111: "pack-step1", 3114: "pack-step2", 3117: "pack-step3",
             3127: "pack-single", 3130: "pack-stack", 3133: "pack-dessert"}.items():
    save(load(x), n, 700)

# --- Rewards (slide 18) + bowl (slide 17) ---
for x, n in {3241: "r-juice", 3246: "r-cutlery", 3251: "lounge", 3256: "r-bottle",
             3261: "r-bag", 3181: "bowl-hero"}.items():
    save(load(x), n, 800)

# --- Communication (slide 21) + card (slide 37) ---
for x, n in {492: "quiz-box", 494: "poster", 3934: "binario-card"}.items():
    save(load(x), n, 800)

# --- App icons: logo mark on cream, square ---
w, h = logo.size
mark = logo.crop((round(w * 0.27), round(h * 0.02), round(w * 0.73), round(h * 0.565)))
bg = logo.getpixel((5, 5))
side = max(mark.size)
for size in (180, 192, 512):
    canvas = Image.new("RGB", (side, side), bg)
    canvas.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
    pad = Image.new("RGB", (round(side * 1.25), round(side * 1.25)), bg)
    pad.paste(canvas, ((pad.width - side) // 2, (pad.height - side) // 2))
    pad.resize((size, size), Image.LANCZOS).save(os.path.join(icons, f"icon-{size}.png"))


# --- Transparent logo variants for in-app use ---
def knockout(img, light=False):
    """Make the cream background transparent; optionally recolour ink to cream/sage."""
    img = img.convert("RGB")
    out_px = []
    br, bg_, bb = bg
    for r, g, b in img.getdata():
        dist = abs(r - br) + abs(g - bg_) + abs(b - bb)
        a = max(0, min(255, int((dist - 18) * 255 / 160)))
        if light:
            # dark green ink -> cream, olive accents -> sage
            if r > 80 and b < r - 25:   # olive leaf / arc (low blue)
                r, g, b = 184, 196, 150
            else:
                r, g, b = 243, 237, 222
        out_px.append((r, g, b, a))
    res = Image.new("RGBA", img.size)
    res.putdata(out_px)
    return res.crop(res.getbbox())


full = logo.crop((round(w * 0.0), round(h * 0.0), w, h))
for name, src, light in [("mark-dark", mark, False), ("mark-light", mark, True),
                         ("logo-dark", full, False), ("logo-light", full, True)]:
    im = knockout(src, light)
    if im.width > 700:
        im = im.resize((700, round(im.height * 700 / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, name + ".png"), optimize=True)
print("done")
