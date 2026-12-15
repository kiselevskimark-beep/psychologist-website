"""Shrinks photos for the web.  Usage: python3 tools/optimize_images.py photo1.jpg photo2.png
Writes .webp files into assets/images/ (needs: pip install pillow)."""
import sys, pathlib
from PIL import Image, ImageOps
out = pathlib.Path(__file__).resolve().parent.parent / "assets" / "images"
for name in sys.argv[1:]:
    im = ImageOps.exif_transpose(Image.open(name))
    im.thumbnail((1600, 2000))
    target = out / (pathlib.Path(name).stem + ".webp")
    im.save(target, "WEBP", quality=82)
    print(target)
