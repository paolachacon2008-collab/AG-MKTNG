# Web de 11N Brasserie

Web de muestra de **11N Brasserie**, cafetería, matcha bar y brunch en Teatinos (Málaga).
HTML, CSS y JavaScript sin frameworks ni paso de compilación: se sube tal cual a cualquier hosting.

> Estado: web completa en español y en inglés, con portada animada, carta con filtros y SEO (ver `docs/SEO-11N.md`). Falta el dominio, los datos legales del titular y publicar. Ver `PENDIENTES.md`.

## Qué hay en cada carpeta

| Carpeta / archivo | Para qué sirve | ¿Se sube al hosting? |
|---|---|---|
| `index.html` y demás `.html` | Las páginas (ES en la raíz, EN en `/en`) | Sí |
| `css/estilo.css` | Todo el diseño (estilo v2). Colores y tipografías arriba del todo | Sí |
| `js/main.js` | Horario de hoy, cierres por vacaciones, menú móvil, quiz, mapa | Sí |
| `js/home.js` | Carrusel, tarjetas de matcha, pestañas y reseñas de la home | Sí |
| `js/carta.js` | Carta con filtros y buscador | Sí |
| `data/carta.json` | La carta: 127 productos con precios, etiquetas y extras | Sí |
| `fonts/` | Tipografías autoalojadas (sin Google Fonts) | Sí |
| `img/` | Fotos ya optimizadas | Sí |
| `favicon.svg` | Icono de la pestaña | Sí |
| `fotos-originales/` | Fotos de partida | **No** |
| `herramientas/` | Script para preparar fotos y generador de páginas | **No** |
| `docs/` | Briefing del encargo | **No** |
| `PENDIENTES.md`, `README.md` | Documentación | **No** |

## Ver la web en tu ordenador

Abre una terminal en la carpeta del proyecto y escribe:

```bash
python3 -m http.server 8000
```

Después abre <http://localhost:8000> en el navegador.
Hace falta este pequeño servidor porque la carta se carga desde `data/carta.json`, y los navegadores no permiten leer archivos con `fetch` si abres el HTML con doble clic (`file://`).

## Cambiar el horario o un cierre por vacaciones

Abre `js/main.js`. Arriba del todo están `HORARIO` (tramos de cada día) y `CIERRES` (fechas de vacaciones).
Cambia también el horario escrito en el HTML (tabla de Visítanos y pie), que es lo que se ve si falla el JavaScript.

## Textos en inglés

Las páginas en inglés están en `en/` (`index.html`, `menu.html`, `the-space.html`, `visit-us.html` y las legales). La carta en inglés sale del mismo `data/carta.json`: cada producto tiene `"es"` y `"en"`. Si cambias un precio, cambia en los dos idiomas a la vez.

## Cambiar un precio

Abre `data/carta.json`, busca el producto por su nombre y cambia `"precio": 7.50`. Usa punto para los decimales. La web lo muestra como «7,50 €» en español y «€7.50» en inglés.


## Volver a generar las páginas (o poner el dominio)

Las 14 páginas, `robots.txt` y `sitemap.xml` salen de plantillas comunes, para que la cabecera, el pie y el SEO sean iguales en todas.

1. Para poner el dominio: abre `herramientas/generador/build_seo.py` y cambia la línea `DOMINIO = 'https://[PENDIENTE-DOMINIO]'` por el dominio real, por ejemplo `DOMINIO = 'https://11nbrasserie.com'`.
2. Desde la carpeta del proyecto, ejecuta: `python3 herramientas/generador/generar.py` (necesita Python 3 y `pip install pillow`).
3. Los textos de cada página están en `herramientas/generador/plantillas/`. Si editas un `.html` de la raíz a mano, se perderá la próxima vez que se genere: edita la plantilla.
4. Los nombres y precios de la carta salen de `data/carta.json`: cambia ahí el precio y vuelve a generar, para que se actualice también en la home y en los datos para Google.

## Subirla a Hostinger

1. Entra en hPanel → **Archivos** → **Administrador de archivos**.
2. Abre la carpeta `public_html` del dominio.
3. Sube el contenido de este proyecto (no la carpeta entera, sino lo que hay dentro), excepto `fotos-originales/`, `herramientas/`, `docs/` y los `.md`.
4. Comprueba que `index.html` queda directamente dentro de `public_html`.
5. Activa el certificado SSL gratuito del dominio (hPanel → Seguridad → SSL).

## Decisiones de diseño

- **Paleta:** verde bosque `#233329` y crema `#F7F5EE`, con acentos de las bebidas: mango `#F4CF62`, rosa `#F2A9C4` y lila `#C9C3F3` (solo fondos). Ver `DESIGN.md`.
- **Tipografía:** Sofia Sans Extra Condensed (titulares), Onest (texto) y Fragment Mono (etiquetas), autoalojadas.
- **Formas:** fotos con bloque de color desplazado, damero, cinta en movimiento y vasos ilustrados.
- **Logo:** vectorizado a partir del perfil de Instagram (`img/logo-11n.svg`), en línea en cada página para que herede el color.
