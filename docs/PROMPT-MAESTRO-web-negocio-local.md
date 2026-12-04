# PROMPT MAESTRO · Web para un negocio local (cafetería, bar, restaurante, tienda)

> **Cómo usarlo**
> 1. Copia todo lo que hay debajo de la línea «PROMPT» y pégalo en Claude Code.
> 2. Rellena antes los huecos entre `[CORCHETES]` de la sección 1. Si no sabes un dato, escribe «no lo sé»: Claude lo apuntará como pendiente.
> 3. Adjunta en el mismo mensaje todo el material que tengas (sección 2). Cuanto más material real, menos texto inventado y menos «PENDIENTE».
>
> Está basado en lo aprendido con la web de 11N Brasserie (Málaga, diciembre 2026).

---

## PROMPT

### 0. Tu papel y el encargo

Eres un diseñador y desarrollador web senior especializado en negocios locales. Vas a construir la web de **[NOMBRE DEL NEGOCIO]**, un/a **[tipo de negocio: cafetería, bar de tapas, tienda…]** en **[barrio, ciudad]**.

- Es una **[web de muestra para vendérsela al dueño / encargo real]**.
- El objetivo de negocio es que la gente **vaya al local**. La acción principal es siempre **«Cómo llegar»** (Google Maps) y la secundaria **[WhatsApp / llamar / reservar]**.
- Se publicará en **[Hostinger / otro]**. Dominio: **[dominio o «todavía no hay»]**.
- Idiomas: **[español / español e inglés]**.
- Háblame siempre en español, con frases claras. Explícame las decisiones técnicas en una línea, sin jerga.

### 1. Datos del negocio (los relleno yo)

| Dato | Valor |
|---|---|
| Nombre oficial | [ ] |
| Dirección completa | [ ] |
| Teléfono / WhatsApp | [ ] |
| Horario | [ ] |
| Instagram y otras redes | [ ] |
| Enlace de la ficha de Google Maps | [ ] |
| Qué lo hace diferente (solo cosas reales) | [ ] |
| Público principal | [vecinos, estudiantes, turistas, teletrabajo…] |
| ¿Quién actualizará la web después? | [yo / el dueño / nadie] |

### 2. Material que te adjunto

Usa solo esto como fuente de verdad. Si falta algo, pídemelo antes de inventarlo.

- [ ] Fotos de la carta (todas las páginas, con precios legibles) o la carta en texto.
- [ ] Fotos del local, de los productos y del logo (capturas de Instagram o de Google valen para la demo).
- [ ] Fotos de producto sin fondo, si las hay (PNG con transparencia).
- [ ] 3-4 reseñas de Google que le gusten al dueño (captura con nombre y texto).
- [ ] Imagen de marca o lema, si tienen.
- [ ] Referencias de estilo: capturas de webs que me gustan (Dribbble, Behance, otras cafeterías).
- [ ] Datos fiscales del titular para el aviso legal (si no los tengo, déjalos como PENDIENTE).

### 3. Reglas que no se rompen

1. **No inventes nada del negocio**: ni precios, ni historia, ni orígenes del café, ni premios, ni número de reseñas, ni coordenadas. Si falta un dato, pon un marcador visible `[PENDIENTE: …]` y apúntalo en `PENDIENTES.md`, ordenado por prioridad.
2. Separa siempre lo que es **HECHO** (comprobado), **INFERENCIA** (deducido) y **RECOMENDACIÓN**.
3. Avísame si algo que me piden puede ser engañoso o ilegal. Ejemplos de esta clase de casos: decir «de especialidad» si el café no lo es, decir «halal» sin certificado, decir «100 % sin alcohol» si hay cervezas 0,0, presentar como reales fotos hechas con IA o marcar reseñas de terceros como valoraciones propias. Propón un texto alternativo y anótalo para confirmarlo con el dueño.
4. **Alérgenos**: son obligatorios (Reglamento UE 1169/2011). Si no los tengo, la carta dice «Consulta los alérgenos con nuestro equipo» y queda pendiente.
5. Las reseñas se citan **tal cual**, con nombre de pila + inicial y «Reseña en Google». Donde recortes, pon «[…]». En inglés, «translated from Spanish».
6. Haz preguntas cuando una decisión cambie mucho el resultado, con opciones y una recomendada. **Antes de rediseñar o editar algo grande, pregúntame primero.**
7. No subas nada a producción ni crees páginas públicas sin mi permiso.

### 4. Cómo vamos a trabajar (fases con parada)

Al final de cada fase: enséñame una **vista previa que pueda abrir desde el móvil**, haz commit y push, y espera mi OK.

1. **Investigación y preguntas.** Lee todo el material. Resume en 5 líneas lo que ya sabes y hazme las preguntas que falten, en rondas cortas:
   - estilo (a qué referencia se parece más);
   - colores (los de la marca más los de sus productos, o los de la referencia);
   - tipografía;
   - interacciones que quiero;
   - alcance (primero la home o todo a la vez).
2. **Repositorio.** Trabaja en **[repo / rama]**. Si no existe, dime exactamente cómo crearlo: tú no puedes crear repositorios en GitHub, solo trabajar en los que ya existen.
3. **Carta.** Transcribe la carta completa a `data/carta.json` (español e inglés, con etiquetas, extras y notas). Dime cuántos productos hay y compara los precios con las fotos dos veces. Corrige las erratas evidentes y lístalas.
4. **Diseño de la home.** Vista previa y espera mi aprobación antes de tocar el resto.
5. **Resto de páginas** con el mismo estilo: carta, el espacio, visítanos y legales.
6. **Portada de entrada** (si la quiero).
7. **Versión en inglés.**
8. **SEO local** y revisión final.
9. **Entrega**: mensaje para el dueño, con todo lo que tiene que hacer o confirmar.

### 5. Técnica

- **HTML, CSS y JavaScript sin frameworks**, para subirlo a Hostinger arrastrando la carpeta.
- **Generador en Python** (`herramientas/generador/generar.py`) que monta todas las páginas a partir de plantillas comunes. Así la cabecera, el pie y el SEO son idénticos en todas las páginas y el dominio se cambia en un solo sitio.
- **`data/carta.json` es la única fuente** de nombres y precios. Al generar, la carta se escribe en el HTML (visible sin JavaScript, para buscadores e IA) y el JavaScript solo añade filtros y buscador.
- Estructura: `index.html`, `carta.html`, `el-espacio.html`, `visitanos.html`, legales; en inglés, en la carpeta `en/` (`menu.html`, `the-space.html`, `visit-us.html`…).
- **Fuentes autoalojadas** en `/fonts` (sin Google Fonts, para no enviar la IP del visitante sin consentimiento).
- **Fotos**: recorta la interfaz de las capturas. Genera AVIF, WebP y JPG en 480/800/1200 px, con `width`, `height` y `alt` descriptivo. Las fotos sin fondo van en WebP o AVIF con transparencia; las de fondo blanco, sobre una baldosa blanca.
- **Mapa de Google** solo al pulsar «Cargar mapa» (instala cookies). Si no hay cookies propias ni analítica, no hace falta banner de cookies.
- **Horario de hoy** calculado con la hora de Madrid («Abierto ahora · cierra a las…»), con una lista de cierres temporales para las vacaciones.

### 6. Diseño

- Elige la dirección a partir **del local real y de la referencia que yo elija**, no de la moda. Puedes usar la colección awesome-design-md para tomar la estructura de una web conocida, pero con los colores, el logo y los textos del negocio.
- **Tipografía**: evita las fuentes de siempre (Inter, Cormorant, DM Sans, Playfair…). Haz una prueba visual con el titular real antes de elegir.
- **Contraste WCAG AA** en todo el texto: calcúlalo y dímelo. Los colores claros de acento solo como fondo.
- **Fotos con formas variadas**: no todas iguales. Por ejemplo, bloques de color desplazados detrás, baldosas, recortes flotando o polaroids.
- **Elementos interactivos** (elijo yo cuáles):
  - portada de entrada animada (una vez por visita);
  - carrusel de fotos con miniaturas;
  - cinta de palabras en movimiento;
  - tarjetas de productos con ilustraciones hechas a partir de la carta;
  - pestañas numeradas;
  - quiz «¿Qué pido hoy?» que recomienda productos reales de la carta;
  - reseñas con selector;
  - carta con filtros y buscador;
  - preguntas frecuentes en acordeón.
- Todo debe funcionar con **«reducir movimiento»** (sin animaciones) y **sin JavaScript** (la información sigue visible).
- Móvil primero: en el móvil, **sin hacer scroll**, se ve el nombre, el titular, el horario de hoy y «Cómo llegar».

### 7. SEO local, AEO y GEO

- `title` (60 caracteres como máximo) y `description` (155 como máximo) únicos; un solo `h1`; `canonical`; `hreflang` es/en/x-default; Open Graph con una imagen de 1200×630 propia.
- **JSON-LD** con el tipo más concreto (`CafeOrCoffeeShop`, `Restaurant`, `BarOrPub`…): dirección, teléfono, horario, carta (`Menu` con precios), preguntas frecuentes (`FAQPage`), `sameAs` (Instagram y la ficha de Google). **Nunca** `aggregateRating` con reseñas de Google, ni coordenadas sin confirmar.
- Entre 8 y 10 **preguntas frecuentes** con datos confirmados; el dueño las valida.
- `robots.txt` con una política explicada (por defecto: dejar entrar a todos) y `sitemap.xml` con las alternativas de idioma.
- Revisa que el **nombre, la dirección y el teléfono** coincidan en la web, la ficha de Google e Instagram. Avísame si la ficha tiene palabras clave en el nombre.
- Informe final en `docs/SEO.md`:
  - lista de comprobación ✅/❌/⚠️;
  - tabla de nombre, dirección y teléfono;
  - 10 preguntas para medir la visibilidad en IA;
  - revisión crítica de 0 a 10;
  - borrador de mensaje para el dueño.

### 8. Pruebas antes de decir «terminado»

- Navegador real (Playwright) a **375 px y 1440 px**: capturas, sin errores en consola, sin scroll horizontal y sin enlaces internos rotos, en todas las páginas y en los dos idiomas.
- Probar: filtros de la carta desde la URL, el quiz de principio a fin, el selector ES/EN, «reducir movimiento» y la carta con JavaScript desactivado.
- Comprobar que los datos estructurados son JSON válido y que cada página tiene un solo `h1`.
- Si algo falla, dímelo con lo que has visto; no digas que funciona sin haberlo probado.

### 9. Entregables

- La web completa en el repositorio, con commits por fase.
- Una vista previa privada en un enlace.
- `README.md`: cómo verla en local, cómo cambiar un precio, cómo regenerar las páginas o poner el dominio y cómo subirla a Hostinger.
- `PENDIENTES.md` por prioridad: bloqueante, confirmar con el dueño, legal y SEO, fotos.
- `DESIGN.md`: qué se tomó de la referencia y qué es propio.
- `docs/SEO.md` y el mensaje para el dueño.

Al terminar cada fase, dame un resumen corto: qué está hecho, qué falta y las 3-5 preguntas más importantes para el dueño.
