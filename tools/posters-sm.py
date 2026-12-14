"""Locandine piccole per la lista: assets/posters/sm/<file>.webp a 216x324 (72 px CSS fino a 3x), WebP qualita 78.
Uso: python3 tools/posters-sm.py   (serve Pillow)"""
import glob, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "posters")
os.makedirs(os.path.join(SRC, "sm"), exist_ok=True)
for f in sorted(glob.glob(os.path.join(SRC, "*.webp"))):
    out = os.path.join(SRC, "sm", os.path.basename(f))
    Image.open(f).convert("RGB").resize((216, 324), Image.LANCZOS).save(out, "WEBP", quality=78, method=6)
    print(out, os.path.getsize(out))
