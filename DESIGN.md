# DESIGN.md · 11N Brasserie (v2)

Referencia elegida por Paola: **Roast & Ritual** (diseño de cafetería en Dribbble), con algún detalle de **Coffeelo** (pegatina giratoria). Se toma la estructura y la energía, no la marca: colores, logo, textos y fotos son de 11N.

> Estado: **toda la web** usa este estilo (`css/estilo.css`). Paola aprobó la home el 4-12-2026.

## Fotos sin fondo
- `bebidas-recorte` (PNG con transparencia): cabecera de la carta y junto al quiz de la home, sobre una mancha de color que flota.
- `bodegon-*` (fondo blanco): van sobre baldosas blancas con sombra de color, en «Fíjate en la vajilla».

## Qué se toma de la referencia
- **Titulares enormes** en mayúsculas, condensados y muy gruesos, con interlineado apretado.
- **Etiquetas en letra mono** (tipo máquina de escribir) para antetítulos, horarios y pequeños datos.
- **Damero** de cuadros de color como adorno y franja de damero antes del pie.
- **Fotos con bloque de color desplazado** detrás (rosa, mango o lila) y números grandes en caja lila.
- **Cinta inclinada** con palabras que se desplazan sin parar.
- **Pasos/pestañas numeradas 01–04** en un bloque oscuro con la lista debajo.
- **Botones píldora con sombra desplazada** que «se hunden» al pulsar.
- **Reseñas** con cita grande en mayúsculas, comillas lila y selector de autores.

## Qué es propio de 11N
- **Paleta**: verde bosque `#233329` (en lugar del marrón de la referencia) y crema `#F7F5EE`; acentos de sus bebidas: mango `#F4CF62`, rosa Pink Matcha `#F2A9C4`, lila arándanos `#C9C3F3`, matcha `#8FAE5B`. Mango, rosa y lila son solo fondos: el texto encima siempre en verde bosque.
- **Tipografía**: Sofia Sans Extra Condensed 800/900 (titulares), Onest 400–600 (texto), Fragment Mono 400 (etiquetas). Todas autoalojadas, licencia SIL OFL.
- **Vasos ilustrados**: cada tarjeta del Matcha Bar dibuja el vaso ondulado de 11N con las capas de esa bebida según la carta. Se llenan al aparecer en pantalla.
- **Datos reales**: nombres y precios de tarjetas y pestañas salen de `data/carta.json` al generar la página.

## Portada de entrada (solo home)
- Verde salvia `#7F9064` (un punto más profundo que el del logo para que el texto blanco se lea), logo de 11N, lema «Tu pausa de especialidad en Teatinos» y «Café · Brasserie · Matcha», como en la imagen de marca.
- El logo se dibuja trazo a trazo y se rellena; el lema aparece letra a letra; una luz suave sigue al ratón.
- A los 4 s (o al pulsar «Entrar», Escape, hacer clic o scroll) se abre un **arco** como los del local desde el centro y deja ver la home.
- Sale **una vez por visita** (se recuerda en la sesión del navegador). Sin JavaScript no aparece y la web se ve normal.

## Movimiento
- Titular que sube línea a línea al cargar; carrusel de fotos con cambio suave cada 5 s (se pausa al pasar el ratón o con el foco).
- Cinta en movimiento continuo (se para al pasar el ratón).
- Vasos que se llenan; pestañas con foto que se destapa; reseñas que cambian con fundido.
- Todo se desactiva con «reducir movimiento» del sistema: sin animaciones, sin carrusel automático y vasos llenos.
