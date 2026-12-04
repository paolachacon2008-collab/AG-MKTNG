# Home v2 (se ejecuta dentro de build.py: usa ROOT, HEAD, MAPS, PIN, vaso, re)
import json as _json
CARTA = {p['id']: p for p in _json.load(open(ROOT + '/data/carta.json'))['productos']}
FICHA = 'https://www.google.com/maps?cid=15934666458533325542'
WA = 'https://wa.me/34687023906?text=Hola%2C%20quer%C3%ADa%20consultar%20disponibilidad%20de%20mesa%20en%2011N%20%F0%9F%98%8A'
FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
ESTRELLA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>'
ASTER = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0l2.4 7.2L21 3.5l-3.7 6.6L24 12l-6.7 1.9L21 20.5l-6.6-3.7L12 24l-2.4-7.2L3 20.5l3.7-6.6L0 12l6.7-1.9L3 3.5l6.6 3.7z"/></svg>'
LANG = 'es'
PALABRAS = {'es': ['Matcha', 'Café illy', 'Brunch', 'Crêpes', 'Pancakes marroquíes', 'Limonadas caseras', 'Terraza'],
            'en': ['Matcha', 'illy coffee', 'Brunch', 'Crêpes', 'Moroccan pancakes', 'Homemade lemonades', 'Terrace']}
def cinta():
    return '<div class="cinta__grupo">' + ''.join('<span>%s</span>%s' % (w, ASTER) for w in PALABRAS[LANG]) + '</div>'
WA_EN = 'https://wa.me/34687023906?text=Hi!%20I%27d%20like%20to%20check%20table%20availability%20at%2011N'

def euros(v):
    if LANG == 'en':
        return '€%.2f' % v
    return ('%.2f' % v).replace('.', ',') + ' €'

def lista(m):
    out = []
    for i in m.group(1).split(','):
        p = CARTA[i.strip()]
        out.append('<li><span class="nombre">%s</span><span class="puntos"></span><span class="precio">%s</span></li>' % (p['nombre'][LANG], euros(p['precio'])))
    return ''.join(out)

def desc(m):
    return CARTA[m.group(1)]['descripcion'][LANG] + '.'

# Capas de cada vaso, de abajo arriba (% del alto). Ilustración interpretada a partir de la carta.
LECHE, MATCHA = '#FBF8EF', '#8FAE5B'
VASOS = [
    ('matcha-coco-mango', 'var(--mango)', [('#F2B84B', 30), (LECHE, 36), (MATCHA, 26)], True),
    ('pink-matcha', 'var(--rosa)', [('#E8778C', 22), (LECHE, 30), (MATCHA, 28), ('#F7C3D3', 12)], False),
    ('iced-matcha-avena-vainilla', 'var(--salvia-suave)', [('#EFE4CC', 52), (MATCHA, 40)], True),
    ('matcha-de-platano', 'var(--mango)', [('#F3D873', 22), (LECHE, 30), (MATCHA, 28), ('#FAEBB5', 12)], False),
    ('matcha-arandanos', 'var(--lila)', [(LECHE, 38), (MATCHA, 30), ('#A78ED3', 24)], True),
    ('matcha-cherry', 'var(--rosa)', [('#B73A52', 24), ('#F6EFE4', 30), (MATCHA, 26), ('#F2A2B0', 12)], False),
]

def tarjetas():
    out = []
    for pid, fondo, capas, hielo in VASOS:
        p = CARTA[pid]
        y = 316.0
        rects = []
        for k, (color, pct) in enumerate(capas):
            h = 276 * pct / 100
            y -= h
            rects.append('<rect class="vaso__capa" x="0" y="%.1f" width="200" height="%.1f" style="fill:%s;--i:%d"/>' % (y, h + 0.6, color, k))
        ice = ''
        if hielo:
            ice = ('<g class="vaso__hielo"><rect x="58" y="%.0f" width="34" height="30" rx="7" transform="rotate(-12 75 %.0f)"/>'
                   '<rect x="104" y="%.0f" width="32" height="30" rx="7" transform="rotate(9 120 %.0f)"/></g>') % (y - 6, y + 9, y - 12, y + 3)
        et = p['etiquetas']
        tags = []
        if 'best-seller' in et:
            tags.append('<span class="best">Best seller</span>')
        if 'frio' in et and 'caliente' in et:
            tags.append('<span>%s</span>' % ('Hot or iced' if LANG == 'en' else 'Frío o caliente'))
        elif 'frio' in et:
            tags.append('<span>%s</span>' % ('Iced' if LANG == 'en' else 'Frío'))
        if 'leche-vegetal' in et:
            tags.append('<span>%s</span>' % ('Plant milk' if LANG == 'en' else 'Leche vegetal'))
        svg = ('<svg viewBox="0 0 200 320" aria-hidden="true" focusable="false"><defs><clipPath id="v-%s"><path d="%s"/></clipPath></defs>'
               '<g clip-path="url(#v-%s)"><rect class="vaso__fondo" x="0" y="0" width="200" height="320"/>%s%s</g>'
               '<path class="vaso__cristal" d="%s"/><path class="vaso__brillo" d="M38 70c-6 26-6 52 0 78M36 190c-5 22-5 44 0 66"/></svg>') % (
               pid, vaso[1], pid, ''.join(rects), ice, vaso[0])
        out.append(
            '<article class="tarjeta" style="--fondo:%s">\n'
            '          <span class="tarjeta__precio">%s</span>\n'
            '          <div class="tarjeta__vaso">%s</div>\n'
            '          <div class="tarjeta__cuerpo"><div class="tarjeta__tags">%s</div><h3>%s</h3><p>%s</p></div>\n'
            '        </article>' % (fondo, euros(p['precio']), svg, ''.join(tags), p['nombre'][LANG], p['descripcion'][LANG]))
    return '\n        '.join(out)

HEAD2 = HEAD.replace('css/styles.css', 'css/estilo.css').replace(
    '<link rel="preload" href="fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>\n'
    '<link rel="preload" href="fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="fonts/sofia-sans-extra-condensed-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>\n'
    '<link rel="preload" href="fonts/onest-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>')
assert HEAD2 != HEAD

def v2(s, lang='es'):
    global LANG
    LANG = lang
    s = re.sub(r'\{\{LISTA:(.+?)\}\}', lista, s)
    s = re.sub(r'\{\{DESC:(.+?)\}\}', desc, s)
    for k, v in [('{{TARJETAS_MATCHA}}', tarjetas()), ('{{CINTA}}', cinta()), ('{{ESTRELLAS}}', ESTRELLA * 5),
                 ('{{MAPS}}', MAPS), ('{{PIN}}', PIN), ('{{FLECHA}}', FLECHA), ('{{WA}}', WA_EN if lang == 'en' else WA), ('{{FICHA}}', FICHA)]:
        s = s.replace(k, v)
    return s
