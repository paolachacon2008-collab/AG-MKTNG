# DESIGN · Fisioterapia Margel

**Dirección:** seguir el Instagram que ya tienen (editorial, sereno y con mucho aire). Nada nuevo que el paciente no reconozca.

## Colores (cuentagotas sobre sus posts)
| Token | HEX | De dónde sale | Uso |
|---|---|---|---|
| marino | `#172A39` | Mitad azul de los posts de servicios | Texto, fondos oscuros, botón principal |
| kraft | `#AD9980` | Mitad kraft de los posts de servicios | **Solo fondo** (con texto marino: 5,4:1) |
| arena | `#E2D7CA` | Fondo del post «Próxima apertura» | Fondos de sección (test, preguntas frecuentes) |
| crema | `#F8F4EB` | Fondo del post «El codo del tenista» | Fondo general |
| tinta suave | `#4B5763` | Propio (gris azulado) | Texto secundario (≥ 5,2:1 en todos los fondos) |

## Tipografía (autoalojada en /fonts, licencia OFL)
- **Jost** (sans geométrica): parecida a la de «Fisioterapia» en sus posts. Para el texto y la primera parte de los títulos.
- **Bodoni Moda Italic**: la serifa cursiva de «avanzada», «integrada» o «Próxima apertura». Para la segunda parte de los títulos.
- El patrón de los títulos es el mismo que en sus posts: palabra en sans + palabra en cursiva («Fisioterapia *deportiva*»).

## Qué se toma de su Instagram
- Tarjeta partida marino/kraft en los servicios, con la firma «Servicios · Fisioterapia Margel» en cursiva.
- Los 5 pilares en elipses superpuestas.
- El círculo con la fecha de apertura (11/12/26).
- Las fichas de lesión en crema con caja beige y la etiqueta «Soluciones», aquí «Cómo lo abordamos».

## Qué es propio
- Bloques de color desplazados detrás de las fotos, el retrato tipo polaroid y las fotos con arco en el carrusel.
- Portada de entrada: el símbolo se «dibuja» de izquierda a derecha (1,3 s), una vez por visita. Se puede saltar y no aparece con «reducir movimiento».
- Aparición suave al hacer scroll, que también se desactiva con «reducir movimiento».

## Logo
`img/logo-simbolo.svg` está vectorizado con potrace desde una captura (`herramientas/vectorizar_logo.py`). Es provisional hasta tener el SVG oficial.
