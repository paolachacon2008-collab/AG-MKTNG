# DESIGN.md · 11N Brasserie

Referencia de estructura: **Pinterest** (colección awesome-design-md, licencia MIT). Se toma la estructura y la sensación, no la marca: el color, el logo y las fuentes son de 11N.

## Qué se toma de la referencia
- **Muro de fotos en mosaico**: columnas que respetan la proporción natural de cada foto y huecos estrechos entre ellas.
- **Etiquetas sobre las fotos** («Salado», «Dulce», «Terraza»): pastilla crema abajo a la izquierda.
- **Dos radios**: 16 px (fotos y tarjetas normales) y 32 px (fotos grandes y la tarjeta del quiz). Pastillas y botones totalmente redondeados.
- **Superficies planas**: sin sombras en las tarjetas. La única sombra es la de las polaroid, para que parezcan papel.
- **Salto grande entre titular y texto**: titular muy grande y texto a 17 px, sin tamaños intermedios.

## Qué es propio de 11N
- **Paleta**: crema `#F7F5EE`, carbón `#2C2C2C`, verde bosque `#233329`, salvia `#8C9D70` (solo decorativo) y latón `#C5A866` (solo sobre verde bosque).
- **Acentos de las bebidas** (solo decorativos, nunca texto): matcha `#8FAE5B`, mango `#F2B84B`, coco `#FBF8EF`, ube `#7D5BA6`, con sus versiones suaves para fondos.
- **Tipografía**: Cormorant Garamond (titulares, pies de polaroid en cursiva) y DM Sans (texto).
- **Formas mezcladas**: un solo arco (foto principal), fotos planas, polaroid giradas que se enderezan al pasar el ratón y el contorno ondulado del vaso.

## Interacción
- **Paralaje**: la foto principal, la polaroid del hero, las columnas del muro (solo escritorio) y la foto del espacio se mueven a distinta velocidad al hacer scroll.
- **Vaso de capas**: al bajar por la sección de matcha, el vaso se llena (mango, coco y matcha) y se marca cada capa.
- **Quiz «¿Qué pido hoy?»**: tres preguntas con pastillas de color y un resultado que enlaza a la carta filtrada.
- Todo respeta `prefers-reduced-motion`: sin movimiento, el vaso aparece lleno y no hay paralaje.
