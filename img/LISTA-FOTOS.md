# Fotos de la web

Las fotos actuales son **recortes de capturas** de Instagram (@11nbrasserie) y de Google Maps, con permiso confirmado. Sirven para la demo; antes de publicar conviene sustituirlas por los archivos originales.

Cada foto está en 3 anchos (480, 800 y 1200 px) y 3 formatos (AVIF, WebP y JPG). Los originales recortados están en `/fotos-originales` (no se suben al hosting).

| Archivo | Qué se ve | Dónde se usa | Orientación | Origen |
|---|---|---|---|---|
| `terraza` | Camarera en la terraza con matcha en capas, wrap, patatas y ensalada | Hero (foto principal) | Vertical 4:5 | Instagram |
| `espresso` | Espresso cayendo en la taza de ojos azules | Hero (círculo) | Vertical, se recorta en círculo | Instagram |
| `matcha-latte` | Matcha latte en capas en vaso ondulado | Inicio · Matcha bar | Vertical 4:5 | Ficha de Google (subida por el negocio) |
| `tostada-salmon` | Tostada con aguacate y salmón, café y bebida morada | Inicio · Brunch | Vertical | Instagram |
| `croissant-salmon` | Croissant de salmón y rúcula, bebida de matcha | Inicio · Brunch | Vertical | Instagram |
| `acai-bowl` | Bowl de frutos rojos, granola y crema de cacahuete | Inicio · Brunch | Cuadrada (recorte) | Instagram |
| `cookies` | Galletas apiladas en plato de rayas | Inicio · Brunch | Horizontal 5:4 (recorte) | Instagram |
| `salon` | Salón con arcos iluminados y banco corrido | Inicio · El espacio | Vertical 4:5 | Google Maps · foto de Ana Miranda (usuaria de Google) |

| `bebidas-recorte` | Tres bebidas frías en vasos ondulados (café, matcha y morada), **sin fondo** | Carta (cabecera) y home (quiz) | Vertical, PNG/WebP/AVIF con transparencia | Paola |
| `bodegon-tazas` | Tazas apiladas con corazones y ojos azules sobre platillo de rayas | El espacio · vajilla | Vertical, fondo blanco | Paola |
| `bodegon-galletas` | Galletas sobre plato de rayas blanco y negro | El espacio · vajilla | Horizontal, fondo blanco | Paola |
| `bodegon-acai` | Bowl de açaí visto desde arriba | Sin usar todavía | Cuadrada, fondo blanco | Paola |

## Fotos que faltan (pedir al dueño)

- Fachada o entrada desde la calle (para la página Visítanos): horizontal 3:2, mínimo 1600 px.
- Barra y máquina de café: vertical 4:5, mínimo 1200 px.
- Imagen para compartir en redes (Open Graph): 1200 × 630 px.
- Una foto por categoría de la carta (opcional): cuadrada, mínimo 1000 px.

## Cómo sustituir una foto

Pon la nueva foto en `/fotos-originales` con el mismo nombre y ejecuta `python3 herramientas/optimizar_fotos.py` (genera los 9 archivos de `img/`).
