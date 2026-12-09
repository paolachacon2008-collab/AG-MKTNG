# Web de Fisioterapia Margel

Web estática (HTML, CSS y JavaScript, sin frameworks), generada con un pequeño script de Python. No usa cookies ni analítica.

## Carpetas

| Carpeta / archivo | Qué es | ¿Se sube a Hostinger? |
|---|---|---|
| `data/site.json` | Teléfono, dirección, horario, cierres, enlace de citas y **dominio** | No (se usa al generar) |
| `data/oferta.json` | Servicios, lesiones, test y preguntas frecuentes | No |
| `src/` | Plantillas, CSS y JavaScript | No |
| `img/`, `fonts/` | Fotos optimizadas, logo y fuentes | Sí, ya van dentro de `dist/` |
| `dist/` | **La web terminada** | ✅ Sí: es lo que va en `public_html` |
| `entrega/fisioterapia-margel-hostinger.zip` | `dist/` comprimida | ✅ Sí: se sube y se descomprime |
| `vista-previa.html` | La web en un solo archivo, para enseñarla | No |
| `fotos-originales/`, `fotos-recortadas/`, `herramientas/` | Material de trabajo | No |

## Verla en tu ordenador

```bash
python3 -m http.server 8000 --directory dist
```
Abre http://localhost:8000. Si abres `dist/index.html` con doble clic, las fuentes no cargan; para eso está `vista-previa.html`, que sí se puede abrir así.

## Cambiar algo y regenerar

Requisitos: Python 3 y Jinja2 (`pip install jinja2`).

1. Edita el dato:
   - **Horario** → `data/site.json`, campo `horario`. Ejemplo:
     `"horario": {"lun": [["09:00","14:00"],["16:00","21:00"]], "sab": [["09:00","13:00"]]}`
     El día que no aparece se muestra como cerrado. Con el horario puesto, la web enseña sola «Abierto ahora · cierra a las…» con la hora de Madrid.
   - **Cierre por vacaciones** → `cierres`: `{"desde": "2026-12-24", "hasta": "2026-12-26", "motivo": "Navidad"}`
   - **Un servicio o una pregunta frecuente** → `data/oferta.json`.
   - **Dominio** → `data/site.json`, campo `dominio`, por ejemplo `"https://www.fisioterapiamargel.es"`, sin barra final. Al ponerlo se generan solos el canonical, la imagen para redes y `sitemap.xml`.
2. Regenera:
   ```bash
   python3 herramientas/generador/generar.py --preview --zip
   ```
   Así se actualizan `dist/`, `vista-previa.html` y el ZIP.

Otras herramientas (solo si cambian las fotos o el logo): `herramientas/recortar_capturas.py`, `herramientas/optimizar_fotos.py`, `herramientas/vectorizar_logo.py` y `node herramientas/imagen_og.js`.

## Publicar en Hostinger

1. En hPanel, conecta el dominio y **activa el SSL** (gratis). El `.htaccess` obliga a usar HTTPS; sin SSL la web no cargaría.
2. Ve a **Administrador de archivos → `public_html`**, borra el `default.php` si lo hay, sube `entrega/fisioterapia-margel-hostinger.zip` y elige **Extraer**. `index.html` debe quedar directamente dentro de `public_html`, no en una subcarpeta.
3. Comprueba que se suba también el `.htaccess`: es un archivo oculto; en el Administrador de archivos se puede activar «mostrar ocultos».
4. Abre la web en el móvil y prueba: pedir cita, WhatsApp, llamar y cargar el mapa.
5. Da de alta el dominio en Google Search Console y envía `https://TU-DOMINIO/sitemap.xml`.

## Pendientes y documentación

- `PENDIENTES.md`: lo que falta, por prioridad.
- `docs/SEO.md`: checklist SEO, tabla de nombre, dirección y teléfono, preguntas para medir la visibilidad en IA y mensaje para Ignacio.
- `DESIGN.md`: colores, tipografías y decisiones de diseño.
