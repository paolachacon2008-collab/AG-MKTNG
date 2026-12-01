# Web de 11N Brasserie

Web de muestra de **11N Brasserie**, cafetería, matcha bar y brunch en Teatinos (Málaga).
HTML, CSS y JavaScript sin frameworks ni paso de compilación: se sube tal cual a cualquier hosting.

> Estado: páginas en español hechas (inicio, carta provisional, el espacio, visítanos y legales). Falta la carta completa, la versión en inglés y el SEO. Ver `PENDIENTES.md`.

## Qué hay en cada carpeta

| Carpeta / archivo | Para qué sirve | ¿Se sube al hosting? |
|---|---|---|
| `index.html` y demás `.html` | Las páginas (ES en la raíz, EN en `/en`) | Sí |
| `css/styles.css` | Todo el diseño. Colores y tipografías arriba del todo | Sí |
| `js/main.js` | Horario de hoy, cierres por vacaciones, menú móvil | Sí |
| `data/carta.json` | La carta (fase 3) | Sí |
| `fonts/` | Tipografías autoalojadas (sin Google Fonts) | Sí |
| `img/` | Fotos ya optimizadas | Sí |
| `favicon.svg` | Icono de la pestaña | Sí |
| `fotos-originales/` | Fotos de partida | **No** |
| `herramientas/` | Script para preparar fotos | **No** |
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

## Cambiar un precio

*(Disponible en la fase 3.)* Abre `data/carta.json`, busca el producto por su nombre y cambia `"precio": 7.50`. Usa punto para los decimales. La web lo muestra como «7,50 €» en español y «€7.50» en inglés.

## Subirla a Hostinger

1. Entra en hPanel → **Archivos** → **Administrador de archivos**.
2. Abre la carpeta `public_html` del dominio.
3. Sube el contenido de este proyecto (no la carpeta entera, sino lo que hay dentro), excepto `fotos-originales/`, `herramientas/`, `docs/` y los `.md`.
4. Comprueba que `index.html` queda directamente dentro de `public_html`.
5. Activa el certificado SSL gratuito del dominio (hPanel → Seguridad → SSL).

## Decisiones de diseño

- **Paleta:** crema `#F7F5EE`, carbón `#2C2C2C`, verde bosque `#233329`, salvia `#8C9D70` (solo decorativo) y latón `#C5A866` (solo sobre verde bosque). Todos los textos cumplen WCAG AA; el contraste más bajo es 7,1:1.
- **Tipografía:** Cormorant Garamond (títulos) y DM Sans (texto), autoalojadas.
- **Formas:** arcos en las fotos (los arcos de luz del local) y una línea ondulada como separador (el contorno de sus vasos).
- **Logo:** vectorizado a partir del perfil de Instagram (`img/logo-11n.svg`), en línea en cada página para que herede el color.
