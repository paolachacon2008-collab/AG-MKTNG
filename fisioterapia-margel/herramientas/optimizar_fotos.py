"""Convierte las fotos de fotos-recortadas/ a AVIF, WebP y JPG en 480, 800 y 1200 px
de ancho y las deja en img/. Uso: python3 herramientas/optimizar_fotos.py"""
import json, os
from PIL import Image

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(BASE, "fotos-recortadas")
SAL = os.path.join(BASE, "img")
FOTOS = ["ignacio", "sala-camilla", "sala-mueble", "sala-detalle", "obra-antes", "logo-relieve"]
ANCHOS = [480, 800, 1200]
os.makedirs(SAL, exist_ok=True)
medidas = {}
for nombre in FOTOS:
    im = Image.open(os.path.join(ORIG, nombre + ".png")).convert("RGB")
    medidas[nombre] = {"ratio": round(im.height / im.width, 4)}
    for w in ANCHOS:
        if w > im.width:
            continue
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(SAL, "%s-%d.avif" % (nombre, w)), quality=55)
        r.save(os.path.join(SAL, "%s-%d.webp" % (nombre, w)), quality=78, method=6)
        r.save(os.path.join(SAL, "%s-%d.jpg" % (nombre, w)), quality=80, optimize=True, progressive=True)
json.dump(medidas, open(os.path.join(SAL, "medidas.json"), "w"), indent=1)
print(medidas)
