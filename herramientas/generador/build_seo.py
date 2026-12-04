# SEO: cabecera (canonical, hreflang, Open Graph), JSON-LD y carta estática. Se ejecuta dentro de build.py.
import json as _js
DOMINIO = 'https://[PENDIENTE-DOMINIO]'   # <- cambiar aquí cuando haya dominio y volver a generar
SEO_COMENTARIO = '<!-- SEO (canonical, hreflang, Open Graph, JSON-LD): se añade en la fase 6 -->'
ES_A_EN = {'index': 'index', 'carta': 'menu', 'el-espacio': 'the-space', 'visitanos': 'visit-us',
           'aviso-legal': 'legal-notice', 'privacidad': 'privacy', 'cookies': 'cookies'}
OG_IMG = DOMINIO + '/img/compartir-1200x630.jpg'

def url_de(lang, pagina):
    if lang == 'es':
        return DOMINIO + ('/' if pagina == 'index' else f'/{pagina}.html')
    return DOMINIO + ('/en/' if pagina == 'index' else f'/en/{pagina}.html')

def seo_head(lang, es_name, title, desc, extra_ld=''):
    en_name = ES_A_EN[es_name]
    u_es, u_en = url_de('es', es_name), url_de('en', en_name)
    actual = u_es if lang == 'es' else u_en
    pre = '' if lang == 'es' else '../'
    t = title.replace('"', '&quot;'); d = desc.replace('"', '&quot;')
    return (f'<link rel="canonical" href="{actual}">\n'
            f'<link rel="alternate" hreflang="es" href="{u_es}">\n'
            f'<link rel="alternate" hreflang="en" href="{u_en}">\n'
            f'<link rel="alternate" hreflang="x-default" href="{u_es}">\n'
            f'<link rel="apple-touch-icon" href="{pre}apple-touch-icon.png">\n'
            f'<meta property="og:type" content="website">\n'
            f'<meta property="og:site_name" content="11N Brasserie">\n'
            f'<meta property="og:locale" content="{"es_ES" if lang == "es" else "en_GB"}">\n'
            f'<meta property="og:locale:alternate" content="{"en_GB" if lang == "es" else "es_ES"}">\n'
            f'<meta property="og:title" content="{t}">\n'
            f'<meta property="og:description" content="{d}">\n'
            f'<meta property="og:url" content="{actual}">\n'
            f'<meta property="og:image" content="{OG_IMG}">\n'
            f'<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
            f'<meta property="og:image:alt" content="{"Logo de 11N Brasserie sobre fondo verde: Tu pausa de especialidad en Teatinos" if lang == "es" else "11N Brasserie logo on a green background: Your specialty break in Teatinos"}">\n'
            f'<meta name="twitter:card" content="summary_large_image">\n'
            + extra_ld)

def ld(obj):
    return '<script type="application/ld+json">\n' + _js.dumps(obj, ensure_ascii=False, indent=1) + '\n</script>\n'

def ld_negocio(lang):
    es = lang == 'es'
    return ld({
        '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', '@id': DOMINIO + '/#negocio',
        'name': '11N Brasserie',
        'description': ('Cafetería, matcha bar y brunch en Teatinos (Málaga): café illy, matchas por capas y brunch dulce y salado.' if es else
                        'Café, matcha bar and brunch in Teatinos (Málaga): illy coffee, layered matchas and sweet and savoury brunch.'),
        'url': url_de(lang, 'index'), 'telephone': '+34687023906',
        'image': [OG_IMG, DOMINIO + '/img/salon-1200.jpg', DOMINIO + '/img/terraza-1200.jpg'],
        'logo': DOMINIO + '/img/logo-11n.svg',
        'address': {'@type': 'PostalAddress', 'streetAddress': 'Avenida del Doctor Manuel Domínguez, 12', 'addressLocality': 'Málaga',
                    'postalCode': '29010', 'addressRegion': 'Málaga', 'addressCountry': 'ES'},
        'openingHoursSpecification': [
            {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '10:00', 'closes': '13:30'},
            {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '17:00', 'closes': '21:00'}],
        'servesCuisine': ['Café', 'Matcha', 'Brunch', 'Desayunos', 'Crêpes'] if es else ['Coffee', 'Matcha', 'Brunch', 'Breakfast', 'Crêpes'],
        'hasMenu': url_de(lang, 'carta' if es else 'menu'),
        'priceRange': '€',
        'acceptsReservations': True,
        'amenityFeature': [
            {'@type': 'LocationFeatureSpecification', 'name': 'Terraza' if es else 'Terrace', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Acceso en silla de ruedas' if es else 'Wheelchair accessible', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Se admiten mascotas' if es else 'Pet friendly', 'value': True}],
        'hasMap': FICHA,
        'sameAs': ['https://www.instagram.com/11nbrasserie/', FICHA],
    })

_CARTA = _js.load(open(ROOT + '/data/carta.json'))

def ld_carta(lang):
    secciones = []
    for c in _CARTA['categorias']:
        subs = []
        for s in [x for x in _CARTA['subcategorias'] if x['categoria'] == c['id']]:
            items = []
            for p in [x for x in _CARTA['productos'] if x['subcategoria_id'] == s['id']]:
                it = {'@type': 'MenuItem', 'name': p['nombre'][lang]}
                desc = (p['descripcion'] or {}).get(lang)
                if p['precio_texto']:
                    desc = ((desc + '. ') if desc else '') + p['precio_texto'][lang]
                if desc: it['description'] = desc
                if not p['precio_texto'] or p['id'].startswith('mini-churros'):
                    it['offers'] = {'@type': 'Offer', 'price': '%.2f' % p['precio'], 'priceCurrency': 'EUR'}
                items.append(it)
            subs.append({'@type': 'MenuSection', 'name': s['nombre'][lang], 'hasMenuItem': items})
        secciones.append({'@type': 'MenuSection', 'name': c['nombre'][lang], 'hasMenuSection': subs})
    return ld({'@context': 'https://schema.org', '@type': 'Menu', 'name': 'Carta de 11N Brasserie' if lang == 'es' else '11N Brasserie menu',
               'inLanguage': lang, 'url': url_de(lang, 'carta' if lang == 'es' else 'menu'),
               'hasMenuSection': secciones})

def carta_estatica(lang):
    """Mismo marcado que pinta js/carta.js, para que la carta esté en el HTML sin JavaScript."""
    def eur(v):
        return ('€%.2f' % v) if lang == 'en' else ('%.2f' % v).replace('.', ',') + ' €'
    esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;')
    out = []
    for c in _CARTA['categorias']:
        out.append(f'<section class="carta-cat" aria-labelledby="cat-{c["id"]}"><h2 class="carta-cat__titulo" id="cat-{c["id"]}">{esc(c["nombre"][lang])}</h2><div class="carta-cat__subs">')
        for s in [x for x in _CARTA['subcategorias'] if x['categoria'] == c['id']]:
            out.append(f'<div class="carta-sub"><h3 class="carta-sub__titulo">{esc(s["nombre"][lang])}</h3>')
            if s['aviso']: out.append(f'<p class="pastilla carta-sub__aviso">{esc(s["aviso"][lang])}</p>')
            out.append('<ul class="carta-sub__lista">')
            for p in [x for x in _CARTA['productos'] if x['subcategoria_id'] == s['id']]:
                precio = esc(p['precio_texto'][lang]) if p['precio_texto'] else eur(p['precio'])
                marcas = ''
                if 'best-seller' in p['etiquetas']: marcas += '<span class="etiqueta">Best seller</span>'
                if 'leche-vegetal' in p['etiquetas']: marcas += '<span class="etiqueta etiqueta--suave">%s</span>' % ('Plant milk' if lang == 'en' else 'Leche vegetal')
                desc = esc(p['descripcion'][lang]) if p['descripcion'] else ''
                li = (f'<li class="plato" id="p-{p["id"]}"><p class="plato__fila"><span class="plato__nombre">{esc(p["nombre"][lang])}</span>'
                      f'<span class="plato__puntos" aria-hidden="true"></span><span class="plato__precio">{precio}</span></p>')
                if marcas or desc: li += f'<p class="plato__desc">{marcas}{desc}</p>'
                if p['extras']:
                    li += '<p class="plato__extras">Extras: ' + ' · '.join(esc(e['nombre'][lang]) + ' +' + eur(e['precio']) for e in p['extras']) + '</p>'
                out.append(li + '</li>')
            out.append('</ul>')
            for n in s['notas']: out.append(f'<p class="carta-sub__nota">{esc(n[lang])}</p>')
            out.append('</div>')
        out.append('</div></section>')
    return ''.join(out)

# Preguntas frecuentes (solo datos confirmados; la dueña debe validarlas)
FAQ = {
 'es': [
  ('¿Cuál es el horario de 11N Brasserie?', 'De martes a domingo, de 10:00 a 13:30 y de 17:00 a 21:00. Los lunes cerramos.'),
  ('¿Dónde está 11N Brasserie?', 'En la Avenida del Doctor Manuel Domínguez, 12, en Teatinos (29010 Málaga).'),
  ('¿Se puede reservar mesa?', 'Escríbenos por WhatsApp al 687 023 906 y te confirmamos si hay mesa.'),
  ('¿Tenéis terraza?', 'Sí, tenemos terraza.'),
  ('¿Se admiten mascotas?', 'Sí, se admiten mascotas.'),
  ('¿Tenéis leches vegetales?', 'Sí: soja, avena, coco y almendra. En los cafés cuestan 0,50 € más.'),
  ('¿Servís alcohol?', 'No. La carta es sin alcohol; tenemos cervezas y tinto de verano 0,0.'),
  ('¿Usáis cerdo?', 'No. El tocino y el beicon son de pavo.'),
  ('¿Qué café servís?', 'Servimos café illy.'),
  ('¿Dónde puedo consultar los alérgenos?', 'Pregunta a nuestro equipo por los alérgenos de cada producto antes de pedir.'),
 ],
 'en': [
  ('What are 11N Brasserie’s opening hours?', 'Tuesday to Sunday, 10:00 to 13:30 and 17:00 to 21:00. Closed on Mondays.'),
  ('Where is 11N Brasserie?', 'At Avenida del Doctor Manuel Domínguez, 12, in Teatinos (29010 Málaga, Spain).'),
  ('Can I book a table?', 'Message us on WhatsApp at +34 687 023 906 and we will confirm if there is a table.'),
  ('Do you have a terrace?', 'Yes, we have a terrace.'),
  ('Are pets allowed?', 'Yes, pets are welcome.'),
  ('Do you have plant-based milk?', 'Yes: soy, oat, coconut and almond. In coffees they cost €0.50 extra.'),
  ('Do you serve alcohol?', 'No. The menu is alcohol-free; we have 0.0 beers and tinto de verano.'),
  ('Do you use pork?', 'No. Our bacon is turkey bacon.'),
  ('What coffee do you serve?', 'We serve illy coffee.'),
  ('Where can I check allergens?', 'Ask our team about the allergens in each product before ordering.'),
 ]}

def faq_html(lang):
    tit = 'Preguntas frecuentes' if lang == 'es' else 'Frequently asked questions'
    eti = 'Antes de venir' if lang == 'es' else 'Before you come'
    items = ''.join(f'<details class="faq__item"><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ[lang])
    return (f'<section class="faq" aria-labelledby="titulo-faq"><div class="contenedor faq__grid">'
            f'<div class="faq__cabeza"><p class="eti aparece">{eti}</p><h2 id="titulo-faq" class="aparece" data-retraso="1">{tit}</h2></div>'
            f'<div class="faq__lista aparece">{items}</div></div></section>')

def ld_faq(lang):
    return ld({'@context': 'https://schema.org', '@type': 'FAQPage', 'inLanguage': lang,
               'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ[lang]]})

def aplicar_seo(s, lang, es_name, title, desc):
    extra = ''
    if es_name in ('index', 'visitanos'): extra += ld_negocio(lang)
    if es_name == 'carta': extra += ld_carta(lang)
    if es_name == 'visitanos': extra += ld_faq(lang)
    s = s.replace(SEO_COMENTARIO, seo_head(lang, es_name, title, desc, extra))
    s = s.replace('{{CARTA_ESTATICA}}', carta_estatica(lang)).replace('{{FAQ}}', faq_html(lang))
    n = len(_CARTA['productos'])
    s = s.replace('{{N_PRODUCTOS}}', f'{n} productos' if lang == 'es' else f'{n} items')
    return s
