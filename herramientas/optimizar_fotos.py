"""Genera las fotos de la web a partir de /fotos-originales.

Uso (desde la carpeta del proyecto):  python3 herramientas/optimizar_fotos.py
Necesita Pillow 11.3 o superior (pip install pillow) para crear AVIF.
Crea img/<nombre>-480|800|1200.(avif|webp|jpg). No borra nada.
"""
import glob, os
from PIL import Image, features

ANCHOS = (480, 800, 1200)
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(raiz)
avif = features.check("avif")
if not avif:
    print("Aviso: esta versión de Pillow no crea AVIF; se generan solo WebP y JPG.")

for ruta in sorted(glob.glob("fotos-originales/*.jpg") + glob.glob("fotos-originales/*.png")):
    nombre = os.path.splitext(os.path.basename(ruta))[0]
    im = Image.open(ruta).convert("RGB")
    for w in ANCHOS:
        if w > im.width:
            continue
        t = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        t.save(f"img/{nombre}-{w}.webp", quality=78, method=6)
        t.save(f"img/{nombre}-{w}.jpg", quality=80, optimize=True, progressive=True)
        if avif:
            t.save(f"img/{nombre}-{w}.avif", quality=55)
    print("ok", nombre, im.size)
