"""Genera las 14 páginas HTML de 11N (ES y EN), robots.txt y sitemap.xml.

Uso, desde la carpeta del proyecto:  python3 herramientas/generador/generar.py
Necesita Python 3 y Pillow (pip install pillow). Lee data/carta.json para nombres y precios.
Para poner el dominio: cambia DOMINIO en build_seo.py y vuelve a ejecutar.
"""
import re, sys
from PIL import Image
import os
AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(AQUI, '..', '..'))
G = os.path.join(AQUI, 'plantillas') + os.sep
logo_d = open(os.path.join(AQUI, 'datos', 'logo-path.txt')).read()
vaso = open(os.path.join(AQUI, 'datos', 'vaso.txt')).read().split('\n')
LOGO = ('<svg viewBox="0 0 796 531" role="img" aria-label="11N" focusable="false">'
        f'<path fill="currentColor" fill-rule="evenodd" d="{logo_d}"/></svg>')
OLA = ('<svg class="ola" viewBox="0 0 72 12" aria-hidden="true" focusable="false">'
       '<path d="M1 6C5 0 9 0 13 6S21 12 25 6 33 0 37 6 45 12 49 6 57 0 61 6 69 12 71 6"/></svg>')
MAPS = 'https://www.google.com/maps/dir/?api=1&amp;destination=11N+Brasserie+Avenida+del+Doctor+Manuel+Dom%C3%ADnguez+12+29010+M%C3%A1laga'
PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
BOTON_MAPS = f'<a class="boton boton--primario" href="{MAPS}" target="_blank" rel="noopener">\n            {PIN}\n            Cómo llegar\n          </a>'
FILA = '10:00–13:30 · 17:00–21:00'
dias = [(1,'Lunes','Cerrado')]+[(d,n,FILA) for d,n in [(2,'Martes'),(3,'Miércoles'),(4,'Jueves'),(5,'Viernes'),(6,'Sábado'),(0,'Domingo')]]
TABLA = ('<table class="horario">\n          <caption><h3>Horario</h3></caption>\n          <tbody>\n' +
         ''.join(f'            <tr data-dia="{d}"><th scope="row">{n}</th><td>{h}</td></tr>\n' for d,n,h in dias) +
         '          </tbody>\n        </table>')

import os
def anchos(name, ext='jpg'):
    return [x for x in (480, 800, 1200) if os.path.exists(f'{ROOT}/img/{name}-{x}.{ext}')]
def pic(m):
    name, sizes, eager, alt = [s.strip() for s in m.group(1).split('|', 3)]
    ws = anchos(name)
    H = Image.open(f'{ROOT}/img/{name}-800.jpg').size[1]
    ss = lambda ext: ", ".join(f"img/{name}-{x}.{ext} {x}w" for x in ws)
    load = 'fetchpriority="high"' if eager == 'eager' else 'loading="lazy"'
    return (f'<picture><source type="image/avif" srcset="{ss("avif")}" sizes="{sizes}">'
            f'<source type="image/webp" srcset="{ss("webp")}" sizes="{sizes}">'
            f'<img src="img/{name}-800.jpg" srcset="{ss("jpg")}" sizes="{sizes}" width="800" height="{H}" alt="{alt}" {load} decoding="async"></picture>')
def pict(m):
    """Imagen con transparencia: AVIF/WebP con alfa y PNG de respaldo."""
    name, sizes, eager, alt = [s.strip() for s in m.group(1).split('|', 3)]
    ws = anchos(name, 'webp')
    H = Image.open(f'{ROOT}/img/{name}-800.png').size[1]
    ss = lambda ext: ", ".join(f"img/{name}-{x}.{ext} {x}w" for x in ws)
    load = 'fetchpriority="high"' if eager == 'eager' else 'loading="lazy"'
    return (f'<picture><source type="image/avif" srcset="{ss("avif")}" sizes="{sizes}">'
            f'<source type="image/webp" srcset="{ss("webp")}" sizes="{sizes}">'
            f'<img src="img/{name}-800.png" sizes="{sizes}" width="800" height="{H}" alt="{alt}" {load} decoding="async"></picture>')

HEAD = '''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#F7F5EE">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/styles.css">
<!-- SEO (canonical, hreflang, Open Graph, JSON-LD): se añade en la fase 6 -->
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>

'''
EN = {'index':'en/index.html','carta':'en/menu.html','el-espacio':'en/the-space.html','visitanos':'en/visit-us.html',
      'aviso-legal':'en/legal-notice.html','privacidad':'en/privacy.html','cookies':'en/cookies.html'}

def header(cur):
    h = open(G+'header.part').read()
    h = h.replace(' aria-current="page"', '')
    for f in ('carta', 'el-espacio', 'visitanos'):
        if f == cur:
            h = h.replace(f'<a href="{f}.html">', f'<a href="{f}.html" aria-current="page">')
    if cur == 'index':
        h = h.replace('<li><a href="index.html">Inicio</a></li>', '<li><a href="index.html" aria-current="page">Inicio</a></li>')
    h = h.replace('href="en/index.html"', f'href="{EN[cur]}"')
    return h

exec(open(os.path.join(AQUI, 'build_v2.py')).read())
exec(open(os.path.join(AQUI, 'build_seo.py')).read())

PAGES = [
 ('index', '11N Brasserie · Matcha bar y brunch en Teatinos, Málaga',
  'Cafetería, matcha bar y brunch en Teatinos (Málaga). Café illy, matchas, brunch dulce y salado y terraza. De martes a domingo.'),
 ('carta', 'Carta · 11N Brasserie, matcha bar y brunch en Teatinos',
  'Carta de 11N Brasserie en Teatinos (Málaga): matchas por capas, café illy y brunch dulce y salado. Sin cerdo y sin alcohol.'),
 ('el-espacio', 'El espacio · 11N Brasserie, cafetería en Teatinos',
  'Salón con arcos iluminados y terraza entre plantas en Teatinos, Málaga. Acceso en silla de ruedas y se admiten mascotas.'),
 ('visitanos', 'Visítanos · 11N Brasserie en Teatinos, Málaga',
  'Avenida del Doctor Manuel Domínguez, 12, Málaga. De martes a domingo, 10:00–13:30 y 17:00–21:00. Cómo llegar, teléfono y WhatsApp.'),
 ('aviso-legal', 'Aviso legal · 11N Brasserie', 'Aviso legal de la web de 11N Brasserie, cafetería y matcha bar en Teatinos, Málaga.'),
 ('privacidad', 'Política de privacidad · 11N Brasserie', 'Cómo trata 11N Brasserie los datos personales de quienes visitan su web o le escriben.'),
 ('cookies', 'Política de cookies · 11N Brasserie', 'La web de 11N Brasserie no usa cookies. El mapa de Google solo se carga si lo pides.'),
]
for name, title, desc in PAGES:
    assert len(title) <= 60 and len(desc) <= 155, (name, len(title), len(desc))
    h2 = open(G+'header2.part').read()
    if name == 'index':
        h2 = h2.replace('<li><a href="index.html">Inicio</a></li>', '<li><a href="index.html" aria-current="page">Inicio</a></li>')
    else:
        h2 = h2.replace(f'<a href="{name}.html">', f'<a href="{name}.html" aria-current="page">')
    h2 = h2.replace('href="en/index.html"', f'href="{EN[name]}"')
    if os.path.exists(G+f'main2-{name}.html'):
        main = open(G+f'main2-{name}.html').read()
    elif name == 'index':
        main = open(G+'main-index2.html').read()
    else:
        main = open(G+f'main-{name}.html').read().replace('class="antetitulo"', 'class="eti"')
    pie = open(G+'footer2.part').read()
    if name != 'index':
        pie = pie.replace('<script src="js/home.js" defer></script>', '<script src="js/carta.js" defer></script>' if name == 'carta' else '')
    s = HEAD2.format(title=title, desc=desc) + h2 + '<main id="contenido">' + main + '</main>\n\n' + pie + '</body>\n</html>\n'
    if name == 'index':
        guion = '<script>(function(d){d.classList.add("js");var v=false;try{v=sessionStorage.getItem("11n-portada")==="1"}catch(e){}d.classList.add(v?"portada-vista":"portada-activa")})(document.documentElement)</script>\n'
        s = s.replace('<meta name="viewport" content="width=device-width, initial-scale=1">\n', '<meta name="viewport" content="width=device-width, initial-scale=1">\n' + guion, 1)
        s = s.replace('<a class="saltar" href="#contenido">Saltar al contenido</a>\n', '<a class="saltar" href="#contenido">Saltar al contenido</a>\n' + open(G+'portada.part').read().replace('{{LOGO_D}}', logo_d), 1)
    s = re.sub(r'\{\{PICT (.+?)\}\}', pict, s)
    s = v2(s)
    s = re.sub(r'\{\{PIC (.+?)\}\}', pic, s)
    s = (s.replace('{{VASO_EXT}}', vaso[0]).replace('{{VASO_INT}}', vaso[1]).replace('{{LOGO}}', LOGO)
          .replace('{{OLA}}', OLA).replace('{{BOTON_MAPS}}', BOTON_MAPS).replace('{{TABLA_HORARIO}}', TABLA))
    s = aplicar_seo(s, 'es', name, title, desc)
    assert '{{' not in s, name
    open(f'{ROOT}/{name}.html', 'w').write(s)
    print('ok', name, len(s))

# ======================= ENGLISH (en/) =======================
dias_en = [(1, 'Monday', 'Closed')] + [(d, n, FILA) for d, n in [(2, 'Tuesday'), (3, 'Wednesday'), (4, 'Thursday'), (5, 'Friday'), (6, 'Saturday'), (0, 'Sunday')]]
TABLA_EN = ('<table class="horario">\n          <caption><h3>Opening hours</h3></caption>\n          <tbody>\n' +
            ''.join(f'            <tr data-dia="{d}"><th scope="row">{n}</th><td>{h}</td></tr>\n' for d, n, h in dias_en) +
            '          </tbody>\n        </table>')
PAGES_EN = [
 ('index', 'index', '11N Brasserie · Matcha bar & brunch in Teatinos, Málaga',
  'Café, matcha bar and brunch in Teatinos (Málaga). illy coffee, layered matchas, sweet and savoury brunch and a terrace. Tuesday to Sunday.', 'main-index2-en.html'),
 ('carta', 'menu', 'Menu · 11N Brasserie, matcha bar & brunch in Teatinos',
  '11N Brasserie menu in Teatinos (Málaga): layered matchas, illy coffee, sweet and savoury brunch. Pork-free and alcohol-free.', 'main2-carta-en.html'),
 ('el-espacio', 'the-space', 'The space · 11N Brasserie, café in Teatinos, Málaga',
  'A dining room with lit arches and a terrace among plants in Teatinos, Málaga. Wheelchair accessible and pet friendly.', 'main2-el-espacio-en.html'),
 ('visitanos', 'visit-us', 'Visit us · 11N Brasserie in Teatinos, Málaga',
  'Avenida del Doctor Manuel Domínguez, 12, Málaga. Tuesday to Sunday, 10:00–13:30 and 17:00–21:00. Directions, phone and WhatsApp.', 'main2-visitanos-en.html'),
 ('aviso-legal', 'legal-notice', 'Legal notice · 11N Brasserie', 'Legal notice for the 11N Brasserie website, café and matcha bar in Teatinos, Málaga.', 'main-aviso-legal-en.html'),
 ('privacidad', 'privacy', 'Privacy policy · 11N Brasserie', 'How 11N Brasserie handles the personal data of people who visit its website or contact it.', 'main-privacidad-en.html'),
 ('cookies', 'cookies', 'Cookie policy · 11N Brasserie', 'The 11N Brasserie website does not use cookies. The Google map only loads if you ask for it.', 'main-cookies-en.html'),
]
os.makedirs(ROOT + '/en', exist_ok=True)
for es, en, title, desc, mainf in PAGES_EN:
    assert len(title) <= 60 and len(desc) <= 155, (en, len(title), len(desc))
    h = open(G + 'header2_en.part').read()
    if en == 'index':
        h = h.replace('<li><a href="index.html">Home</a></li>', '<li><a href="index.html" aria-current="page">Home</a></li>')
    else:
        h = h.replace(f'<a href="{en}.html">', f'<a href="{en}.html" aria-current="page">')
    h = h.replace('{{ES_URL}}', f'../{es}.html')
    pie = open(G + 'footer2_en.part').read()
    if en != 'index':
        pie = pie.replace('<script src="js/home.js" defer></script>', '<script src="js/carta.js" defer></script>' if en == 'menu' else '')
    head = HEAD2.format(title=title, desc=desc).replace('<html lang="es">', '<html lang="en">').replace('Saltar al contenido', 'Skip to content')
    s = head + h + '<main id="contenido">' + open(G + mainf).read() + '</main>\n\n' + pie + '</body>\n</html>\n'
    if en == 'index':
        guion = '<script>(function(d){d.classList.add("js");var v=false;try{v=sessionStorage.getItem("11n-portada")==="1"}catch(e){}d.classList.add(v?"portada-vista":"portada-activa")})(document.documentElement)</script>\n'
        s = s.replace('<meta name="viewport" content="width=device-width, initial-scale=1">\n', '<meta name="viewport" content="width=device-width, initial-scale=1">\n' + guion, 1)
        s = s.replace('<a class="saltar" href="#contenido">Skip to content</a>\n', '<a class="saltar" href="#contenido">Skip to content</a>\n' + open(G + 'portada_en.part').read().replace('{{LOGO_D}}', logo_d), 1)
    s = re.sub(r'\{\{PICT (.+?)\}\}', pict, s)
    s = v2(s, 'en')
    s = re.sub(r'\{\{PIC (.+?)\}\}', pic, s)
    s = (s.replace('{{VASO_EXT}}', vaso[0]).replace('{{VASO_INT}}', vaso[1]).replace('{{LOGO}}', LOGO)
          .replace('{{OLA}}', OLA).replace('{{TABLA_HORARIO}}', TABLA_EN))
    s = aplicar_seo(s, 'en', es, title, desc)
    s = re.sub(r'(src|href|srcset)="(?=(?:css|js|img|fonts|data)/|favicon\.svg)', r'\1="../', s)
    s = s.replace(', img/', ', ../img/')
    assert '{{' not in s, en
    open(f'{ROOT}/en/{en}.html', 'w').write(s)
    print('ok en/' + en, len(s))

# ======================= robots.txt y sitemap.xml =======================
import datetime as _dt
hoy = _dt.date.today().isoformat()
open(ROOT + '/robots.txt', 'w').write(
    "# 11N Brasserie · política: la web es pública y queremos que la encuentren\n"
    "# buscadores y asistentes de IA, así que no se bloquea a ningún rastreador.\n"
    "User-agent: *\nAllow: /\n\n"
    f"Sitemap: {DOMINIO}/sitemap.xml\n")
filas = []
for es_name, en_name in ES_A_EN.items():
    u_es, u_en = url_de('es', es_name), url_de('en', en_name)
    alt = (f'    <xhtml:link rel="alternate" hreflang="es" href="{u_es}"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="en" href="{u_en}"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="x-default" href="{u_es}"/>\n')
    for u in (u_es, u_en):
        filas.append(f'  <url>\n    <loc>{u}</loc>\n    <lastmod>{hoy}</lastmod>\n{alt}  </url>\n')
open(ROOT + '/sitemap.xml', 'w').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + ''.join(filas) + '</urlset>\n')
print('robots.txt y sitemap.xml:', len(filas), 'URL')
