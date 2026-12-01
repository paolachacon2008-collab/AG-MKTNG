# PENDIENTES · Web de 11N Brasserie

Ordenado por prioridad. Lo marcado ✅ ya está resuelto.

## 🔴 Bloqueante (sin esto no se puede terminar)

1. **Fotos de la carta.** No hay briefing: la carta completa con precios se pasará a limpio a partir de las fotos de la carta que mande Paola. Hasta entonces, `carta.html` es provisional y solo muestra el Matcha Coco & Mango (7,50 €).
2. **Textos provisionales escritos sin briefing (revisar con el dueño).** Solo usan datos confirmados o lo que se ve en las fotos:
   - Inicio: titular, entradilla del hero, títulos de sección, texto del brunch («Tostadas, croissants, bowls y algo dulce…»), del espacio y del cierre («Si vienes en grupo, escríbenos por WhatsApp…»).
   - El espacio: textos del salón, la terraza («con sombra de árboles y plantas alrededor») y la vajilla.
   - Visítanos: «Mañanas y tardes, de martes a domingo».
   - El «Matcha Coco & Mango · 7,50 €» sale del ejemplo del prompt: comprobarlo con la carta.
3. **Reseñas.** No se muestra ninguna reseña: hay una banda que enlaza a la ficha de Google. Si el dueño elige 3 o 4 reseñas, se ponen con nombre de pila + inicial y la etiqueta «Reseña en Google».
4. **Versión en inglés.** El enlace EN aún no lleva a ninguna página (fase 5). Se traducirá cuando los textos en español estén revisados.

## 🟠 Confirmar con el dueño antes de publicar

2. **«Café de especialidad» vs. café illy.** El dueño usa café illy (confirmado). illy es una marca comercial de calidad, pero en el sector no se suele considerar «de especialidad». La web dice «Café illy» y no usa la expresión «café de especialidad». Decidir con el dueño cómo nombrarlo.
3. **Halal.** En la web pone «Sin cerdo: solo pavo y pollo». «Apto halal» implica origen y sacrificio certificados: solo activarlo si el dueño tiene el certificado del proveedor.
4. **«Mixto» (pitufo, croissant, crêpe, pancake).** Confirmar que lleva pavo y no jamón york.
5. **«100 % sin alcohol».** La carta tiene cervezas y tinto de verano 0,0, que pueden tener trazas. La web dice «Carta sin alcohol (incluye opciones 0,0)».
6. **Alérgenos (obligatorio, Reglamento UE 1169/2011).** El briefing no los tiene. La carta mostrará «Consulta los alérgenos con nuestro equipo» y `alergenos: []` vacío en `carta.json`. No se rellenan sin el dueño.
7. **Reseñas de Google.** Usar solo las 4 del briefing, con nombre de pila + inicial y la etiqueta «Reseña en Google» (no «Reseña verificada»). Confirmar la nota media y el número de reseñas actuales.
8. **Horario.** 10:00–13:30 y 17:00–21:00 cierra a mediodía, raro para un brunch. Confirmar.
9. **Vacaciones.** Instagram dice «Volvemos el 9 de diciembre». Está programado en `js/main.js` (bloque `CIERRES`) del 1 al 8 de diciembre de 2026. Confirmar la fecha de inicio y borrar la entrada cuando pase.
10. **Leches vegetales en el Matcha Bar.** En cafés cuestan +0,50 €; en matchas, ¿igual?
11. **Matcha «ceremonial».** Confirmar el grado del matcha antes de usar la palabra.
12. **Servicios.** Terraza ✅ confirmada. Confirmar acceso en silla de ruedas (¿también el baño?) y si las mascotas pueden entrar o solo en terraza.
13. **Nombre de la ficha de Google.** Ahora es «11N Brasserie | Cafetería & Matcha en Teatinos». Meter palabras clave en el nombre va contra las directrices de Google y puede llevar a la suspensión de la ficha. Recomendar dejarlo en «11N Brasserie».
14. **Pequeñas incoherencias del briefing** (aplicadas en la carta): «espuma de chocolate» del Latte Dubai Chocolate (la de la carta), «Cappuccino» (no «Capuccino») y «Chocolate blanco» en ES (no «White Chocolate»).

15b. **Vaso de capas (matcha bar).** La ilustración pone el puré de mango abajo, la leche de coco en medio y el matcha arriba, como se ve en la foto de la terraza. Confirmar que ese es el Matcha Coco & Mango y el orden de las capas.
15c. **Quiz «¿Qué pido hoy?».** Los enlaces usan categorías y etiquetas provisionales (`matcha-bar`, `cafes`, `brunch-salado`, `dulces`, `frio`, `caliente`). Se ajustarán a la carta del briefing en la fase 3. Solo recomienda un producto concreto (Matcha Coco & Mango); con la carta completa podrá recomendar más.

## 🟡 Datos para legal y SEO

15. **Datos fiscales del titular** (razón social, NIF, domicilio) para el Aviso Legal.
16. **Dominio.** Sustituir `[PENDIENTE-DOMINIO]` en `sitemap.xml`, `robots.txt`, canonical y Open Graph.
17. **Coordenadas exactas** del local para el mapa y schema.org (sacarlas de la ficha de Google, no a ojo).

## 🟢 Fotos y marca

18. **Fotos originales.** Las de la web son recortes de capturas de Instagram y Google Maps (permiso confirmado por Paola). Pedir los archivos originales en alta resolución y sustituirlos (ver `img/LISTA-FOTOS.md`).
19. **Logo.** No hay archivo original. Se ha vectorizado a partir de la foto de perfil de Instagram (`img/logo-11n.svg`). Se ve bien, pero si el diseñador del logo tiene el SVG o el PDF, sustituirlo.

## ✅ Resuelto

- Usan café illy (confirmado por Paola).
- La terraza es suya (confirmado).
- Permiso para usar las fotos (confirmado).
- Usuario de Instagram: **@11nbrasserie** (visible en las capturas).
- Fuentes autoalojadas en `/fonts` (DM Sans y Cormorant Garamond, licencia SIL OFL).
