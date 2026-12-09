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

## Tipografía (autoalojada en /fonts, licencia OFL) · elegida por Paola (opción C)
- **Bricolage Grotesque** para los títulos: 600 en la palabra fuerte y 300 en la ligera («**Fisioterapia** deportiva»). Moderna y con calidez, y se aleja del aire editorial y de la cursiva que se ven en tantas webs.
- **Figtree** para el texto, los botones y las etiquetas (400, 500 y 600).
- Se descartaron Sora + Figtree, Gloock + Albert Sans y Young Serif + Hanken Grotesk (comparativa en `docs/muestra-tipografias.png`).

## Cercanía
- La portada lleva el retrato de Ignacio de fondo, en blanco y negro, al 16 % y con un difuminado radial: da presencia sin competir con el titular. Es decorativo (`alt=""`); su foto con descripción está en «Quién te atiende».
- El menú incluye «Quién te atiende». Hay botones flotantes de Instagram (crema) y WhatsApp (marino) con un anillo claro para que se vean sobre fondos oscuros.

## Qué se toma de su Instagram
- Tarjeta partida marino/kraft en los servicios, con la firma «Servicios · Fisioterapia Margel».
- Los 5 pilares en elipses superpuestas.
- El círculo con la fecha de apertura (11/12/26).
- Las fichas de lesión en crema con caja beige y la etiqueta «Soluciones», aquí «Cómo lo abordamos».

## Qué es propio
- Bloques de color desplazados detrás de las fotos, el retrato tipo polaroid y las fotos con arco en el carrusel.
- Portada de entrada: el símbolo se «dibuja» de izquierda a derecha (1,3 s), una vez por visita. Se puede saltar y no aparece con «reducir movimiento».
- Aparición suave al hacer scroll, que también se desactiva con «reducir movimiento».

## Logo
`img/logo-simbolo.svg` está vectorizado con potrace desde una captura (`herramientas/vectorizar_logo.py`). Es provisional hasta tener el SVG oficial.
