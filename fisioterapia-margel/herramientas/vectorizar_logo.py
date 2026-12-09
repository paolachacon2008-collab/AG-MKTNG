"""Vectoriza el símbolo del logo (la «A» con la figura) a partir de la captura
en blanco sobre azul. Resultado provisional: sustituir por el SVG oficial."""
import os
import numpy as np
import potrace
from PIL import Image, ImageFilter

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(os.path.join(BASE, "fotos-recortadas/logo-blanco-raw.png")).convert("L")
w, h = im.size
im = im.crop((0, 0, w, int(h * 0.68)))  # solo el símbolo, sin el texto
im = im.resize((im.width * 8, im.height * 8), Image.LANCZOS).filter(ImageFilter.GaussianBlur(6))
arr = np.pad(np.array(im) > 128, 40)
# potracer rellena los píxeles en False, así que se le pasa la máscara invertida
bm = potrace.Bitmap(~arr)
plist = bm.trace(turdsize=200, alphamax=1.2, opticurve=True, opttolerance=0.4)
parts = []
H, W = arr.shape
for curve in plist:
    s = curve.start_point
    d = ["M%.1f,%.1f" % (s.x, s.y)]
    for seg in curve.segments:
        if seg.is_corner:
            d.append("L%.1f,%.1fL%.1f,%.1f" % (seg.c.x, seg.c.y, seg.end_point.x, seg.end_point.y))
        else:
            d.append("C%.1f,%.1f %.1f,%.1f %.1f,%.1f" % (seg.c1.x, seg.c1.y, seg.c2.x, seg.c2.y, seg.end_point.x, seg.end_point.y))
    parts.append("".join(d) + "Z")
ys, xs = np.where(arr)
pad = 6
vb = "%d %d %d %d" % (xs.min() - pad, ys.min() - pad, xs.max() - xs.min() + 2 * pad, ys.max() - ys.min() + 2 * pad)
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" fill="currentColor" fill-rule="evenodd"><path d="%s"/></svg>\n' % (vb, "".join(parts))
os.makedirs(os.path.join(BASE, "img"), exist_ok=True)
open(os.path.join(BASE, "img/logo-simbolo.svg"), "w").write(svg)
print("curvas:", len(plist), "viewBox:", vb, "bytes:", len(svg))
