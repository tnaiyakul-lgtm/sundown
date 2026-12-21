"""Convert a generated image to a web-sized WebP in assets/menu/.
Usage: python tools/import_image.py <source image> <output name without extension>"""
import sys
from PIL import Image

src, name = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
w, h = im.size
side = min(w, h)  # center-crop to square
im = im.crop(((w - side) // 2, (h - side) // 2, (w - side) // 2 + side, (h - side) // 2 + side))
im = im.resize((900, 900), Image.LANCZOS)
out = f"assets/menu/{name}.webp"
im.save(out, "WEBP", quality=82, method=6)
print(out)
