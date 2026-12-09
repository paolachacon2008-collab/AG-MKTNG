"""Genera la web de Fisioterapia Margel en dist/ a partir de data/ y src/.

Uso:
    python3 herramientas/generador/generar.py            -> crea dist/ (lo que se sube a Hostinger)
    python3 herramientas/generador/generar.py --preview  -> además, vista-previa.html en un solo archivo

Necesita Python 3 y Jinja2 (pip install jinja2).
"""
import base64, datetime, json, os, re, shutil, sys, urllib.parse
from zoneinfo import ZoneInfo
from jinja2 import Environment, FileSystemLoader

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DIST = os.path.join(BASE, "dist")
ANCHOS = [480, 800, 1200]


def cargar(rel):
    with open(os.path.join(BASE, rel), encoding="utf-8") as f:
        return json.load(f)


site = cargar("data/site.json")
oferta = cargar("data/oferta.json")
medidas = cargar("img/medidas.json")
logo_svg = open(os.path.join(BASE, "img/logo-simbolo.svg"), encoding="utf-8").read().strip()
logo_svg = logo_svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ', 1)

DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"]
DIAS_LARGO = {"lun": "lunes", "mar": "martes", "mie": "miércoles", "jue": "jueves", "vie": "viernes", "sab": "sábado", "dom": "domingo"}
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
SCHEMA_DIAS = {"lun": "Monday", "mar": "Tuesday", "mie": "Wednesday", "jue": "Thursday", "vie": "Friday", "sab": "Saturday", "dom": "Sunday"}


def fecha_larga(iso):
    d = datetime.date.fromisoformat(iso)
    return "%s %d de %s" % (DIAS_LARGO[DIAS[d.weekday()]], d.day, MESES[d.month - 1])


def estado_inicial():
    """Texto del estado para quien navega sin JavaScript (se calcula al generar)."""
    hoy = datetime.datetime.now(ZoneInfo("Europe/Madrid")).date().isoformat()
    if site.get("apertura") and hoy < site["apertura"]:
        return "Abrimos el %s · Ya puedes reservar" % fecha_larga(site["apertura"])
    if not site.get("horario"):
        return "Mira los huecos libres en el calendario de citas"
    return "Consulta el horario más abajo"


def horario_texto():
    h = site.get("horario") or {}
    if not h:
        return "Las citas se reservan online: en el calendario ves los días y horas disponibles."
    partes = []
    for d in DIAS:
        tramos = h.get(d) or []
        partes.append("%s: %s" % (DIAS_LARGO[d].capitalize(), " y ".join("%s–%s" % (a, b) for a, b in tramos) if tramos else "cerrado"))
    return " · ".join(partes)


def srcset(nombre, ext):
    return ", ".join("img/%s-%d.%s %dw" % (nombre, w, ext, w) for w in ANCHOS if os.path.exists(os.path.join(BASE, "img/%s-%d.%s" % (nombre, w, ext))))


def alto(nombre, ancho):
    return round(ancho * medidas[nombre]["ratio"])


def jsonld():
    d = site["direccion"]
    negocio = {
        "@type": "Physiotherapy",
        "@id": (site["dominio"] + "/" if site["dominio"] else "") + "#clinica",
        "name": site["nombre"],
        "description": oferta["enfoque"],
        "telephone": site["telefono_e164"],
        "address": {"@type": "PostalAddress", "streetAddress": d["calle"], "addressLocality": d["ciudad"], "postalCode": d["cp"], "addressRegion": "Andalucía", "addressCountry": d["pais"]},
        "areaServed": "Puerto de la Torre, Málaga",
        "hasMap": site["maps_url"],
        "sameAs": [site["instagram"]],
        "potentialAction": {"@type": "ReserveAction", "target": site["citas_url"]},
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Servicios de fisioterapia",
            "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": "%s %s" % (s["titulo"], s["cursiva"]), "description": s["resumen"]}} for s in oferta["servicios"]],
        },
    }
    if site["dominio"]:
        negocio["url"] = site["dominio"] + "/"
        negocio["image"] = site["dominio"] + "/img/og-margel.jpg"
        negocio["logo"] = site["dominio"] + "/img/favicon.svg"
    if site.get("horario"):
        negocio["openingHoursSpecification"] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": SCHEMA_DIAS[dia], "opens": a, "closes": b}
            for dia in DIAS for a, b in (site["horario"].get(dia) or [])
        ]
    faq = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": f["p"], "acceptedAnswer": {"@type": "Answer", "text": f["r"]}} for f in oferta["faq"]]}
    return json.dumps({"@context": "https://schema.org", "@graph": [negocio, faq]}, ensure_ascii=False, indent=1).replace("</", "<\\/")


GALERIA = [
    {"foto": "sala-mueble", "alt": "Rincón de la sala con mueble blanco de cajones y ventana", "pie": "Sala 1"},
    {"foto": "sala-detalle", "alt": "Maniquí de madera en posición de carrera sobre una repisa blanca", "pie": "Los detalles"},
    {"foto": "logo-relieve", "alt": "Logotipo de Fisioterapia Margel en relieve sobre fondo azul marino", "pie": "Nuestra marca"},
    {"foto": "obra-antes", "alt": "El local de la calle Eurípides durante la obra, con el techo abierto", "pie": "Antes: el local en obras"},
]

wa_url = "https://wa.me/%s?text=%s" % (site["whatsapp"], urllib.parse.quote(site["whatsapp_mensaje"]))
datos_js = json.dumps({
    "apertura": site["apertura"], "horario": site["horario"], "cierres": site["cierres"],
    "citas_url": site["citas_url"], "whatsapp": site["whatsapp"], "quiz_aviso": oferta["quiz"]["aviso"],
    "servicios": [{"id": s["id"], "titulo": s["titulo"], "cursiva": s["cursiva"], "resumen": s["resumen"]} for s in oferta["servicios"]],
}, ensure_ascii=False).replace("</", "<\\/")

env = Environment(loader=FileSystemLoader(os.path.join(BASE, "src/plantillas")), autoescape=True, trim_blocks=True, lstrip_blocks=True)
comun = dict(site=site, oferta=oferta, logo_svg=logo_svg, wa_url=wa_url, datos_js=datos_js, srcset=srcset, alto=alto,
             estado_inicial=estado_inicial(), horario_texto=horario_texto(), galeria=GALERIA, inicio="index.html")

PAGINAS = [
    ("index.html", "index.html", dict(ruta="", intro=True, jsonld=jsonld(),
        title="Fisioterapia en Puerto de la Torre, Málaga | Margel",
        description="Fisioterapia personalizada y avanzada en Puerto de la Torre (Málaga): deportiva, invasiva ecoguiada, INDIBA®, osteopatía y ATM. Pide cita online.")),
    ("legal.html", "aviso-legal.html", dict(ruta="aviso-legal.html", tipo="aviso", h1_sans="Aviso", h1_cursiva="legal",
        title="Aviso legal | Fisioterapia Margel", description="Aviso legal de Fisioterapia Margel, clínica de fisioterapia en Puerto de la Torre, Málaga.")),
    ("legal.html", "privacidad.html", dict(ruta="privacidad.html", tipo="privacidad", h1_sans="Política de", h1_cursiva="privacidad",
        title="Privacidad | Fisioterapia Margel", description="Cómo trata Fisioterapia Margel los datos de sus pacientes y de quienes piden cita.")),
    ("legal.html", "cookies.html", dict(ruta="cookies.html", tipo="cookies", h1_sans="Política de", h1_cursiva="cookies",
        title="Cookies | Fisioterapia Margel", description="Esta web no usa cookies propias ni analítica. El mapa de Google solo se carga si lo pides.")),
]


def construir():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    for plantilla, salida, pagina in PAGINAS:
        html = env.get_template(plantilla).render(pagina=pagina, **comun)
        html = re.sub(r"\n\s*\n+", "\n", html)
        with open(os.path.join(DIST, salida), "w", encoding="utf-8") as f:
            f.write(html)
    shutil.copytree(os.path.join(BASE, "src/css"), os.path.join(DIST, "css"))
    shutil.copytree(os.path.join(BASE, "src/js"), os.path.join(DIST, "js"))
    shutil.copytree(os.path.join(BASE, "fonts"), os.path.join(DIST, "fonts"))
    os.makedirs(os.path.join(DIST, "img"))
    for f in os.listdir(os.path.join(BASE, "img")):
        if re.search(r"-(480|800|1200)\.(avif|webp|jpg)$", f) or f in ("og-margel.jpg",):
            shutil.copy(os.path.join(BASE, "img", f), os.path.join(DIST, "img", f))
    fav = logo_svg.replace('fill="currentColor"', 'fill="#172a39"')
    with open(os.path.join(DIST, "img/favicon.svg"), "w") as f:
        f.write(fav)
    print("Web generada en dist/ (%d páginas)" % len(PAGINAS))


def data_uri(ruta):
    mime = {"webp": "image/webp", "jpg": "image/jpeg", "woff2": "font/woff2", "svg": "image/svg+xml", "avif": "image/avif"}[ruta.rsplit(".", 1)[1]]
    with open(ruta, "rb") as f:
        return "data:%s;base64,%s" % (mime, base64.b64encode(f.read()).decode())


def vista_previa():
    """Un solo HTML con todo dentro (solo fotos WebP de 800 px) para enseñarlo sin hosting."""
    html = open(os.path.join(DIST, "index.html"), encoding="utf-8").read()
    css = open(os.path.join(DIST, "css/estilos.css"), encoding="utf-8").read()
    css = re.sub(r'url\("\.\./(fonts/[^"]+)"\)', lambda m: 'url("%s")' % data_uri(os.path.join(DIST, m.group(1))), css)
    html = html.replace('<link rel="stylesheet" href="css/estilos.css">', "<style>%s</style>" % css)
    html = re.sub(r'<link rel="preload"[^>]*>\n?', "", html)
    js = open(os.path.join(DIST, "js/main.js"), encoding="utf-8").read()
    html = html.replace('<script src="js/main.js" defer></script>', "<script>%s</script>" % js.replace("</script", "<\\/script"))
    html = html.replace('href="img/favicon.svg"', 'href="%s"' % data_uri(os.path.join(DIST, "img/favicon.svg")))
    html = re.sub(r'<source type="image/avif"[^>]*>\n?', "", html)
    cache = {}

    def foto(m):
        nombre = m.group(1)
        if nombre not in cache:
            cache[nombre] = data_uri(os.path.join(DIST, "img/%s-800.webp" % nombre))
        return cache[nombre]
    html = re.sub(r'srcset="[^"]*"', "", html)
    html = re.sub(r'img/([\w-]+)-(?:480|800|1200)\.(?:webp|jpg)', foto, html)
    for legal in ("aviso-legal.html", "privacidad.html", "cookies.html"):
        html = html.replace('href="%s"' % legal, 'href="#" title="Página legal: disponible en la versión completa"')
    html = html.replace('href="index.html#', 'href="#').replace('href="index.html"', 'href="#"')
    salida = os.path.join(BASE, "vista-previa.html")
    with open(salida, "w", encoding="utf-8") as f:
        f.write(html)
    print("Vista previa: %s (%.0f KB)" % (salida, os.path.getsize(salida) / 1024))


if __name__ == "__main__":
    construir()
    if "--preview" in sys.argv:
        vista_previa()
