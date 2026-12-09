"""Recorta la interfaz de Instagram de las capturas (fotos-originales/) y deja
las fotos limpias en fotos-recortadas/. Coordenadas medidas a 1390 px de ancho."""
import os
from PIL import Image

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(BASE, "fotos-originales")
SAL = os.path.join(BASE, "fotos-recortadas")
os.makedirs(SAL, exist_ok=True)

RECORTES = {
    "ignacio": ("ignacio-retrato.png", (0, 62, 1390, 1935)),
    "sala-camilla": ("sala-camilla.png", (54, 98, 1388, 1828)),
    "sala-mueble": ("sala-mueble.png", (20, 80, 1372, 1838)),
    "sala-detalle": ("sala-estante-figura.png", (24, 110, 1388, 1902)),
    "obra-antes": ("obra-antes.png", (156, 180, 1223, 1604)),
    "logo-relieve": ("logo-mockup.png", (120, 330, 1270, 1760)),
    "logo-blanco-raw": ("ig-servicio-avanzada.png", (284, 1356, 408, 1498)),
}

for nombre, (archivo, caja) in RECORTES.items():
    im = Image.open(os.path.join(ORIG, archivo)).convert("RGB")
    k = im.width / 1390
    im = im.crop(tuple(round(v * k) for v in caja))
    im.save(os.path.join(SAL, nombre + ".png"))
    print(nombre, im.size)
