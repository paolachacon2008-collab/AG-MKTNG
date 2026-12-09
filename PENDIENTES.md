# PENDIENTES · Web de 11N Brasserie

Ordenado por prioridad. Lo marcado ✅ ya está resuelto.

## 🔴 Bloqueante (sin esto no se puede terminar)

1. **Carta transcrita: 127 productos** en `data/carta.json`, a partir de las fotos 2.jpg–6.jpg de la ficha de Google (hace un mes). Revisar con el dueño:
   - **¿Falta la página 1?** Las fotos empiezan en 2.jpg: puede haber otra página (portada u otra sección, por ejemplo las galletas de las fotos de Instagram, que no salen en la carta).
   - **Precios.** Las fotos tienen un mes: confirmar que no han cambiado. Ojo con los batidos a 2,00 € y los zumos de botella a 2,00 €.
   - **«Limonada de Limón y Menta Estilo Alec»**: el nombre parece cortado. ¿Cómo se llama exactamente?
   - **«Churros Chocolate» (3,50 €)** está en Bebidas calientes: ¿es chocolate para churros?
   - **Leches vegetales en el Matcha Bar**: la carta no dice si cuestan +0,50 € como en los cafés.
   - **Erratas corregidas al transcribir**: Capuccino → Cappuccino, Omlette → Omelette, Patats → Patatas, Té Turko → té turco, Arandanos → Arándanos, White Chocolate → Chocolate blanco, y mayúsculas en algunas descripciones.
   - **Traducciones al inglés** de la carta: pendientes (campos `"en": null`).
2. **Textos provisionales escritos sin briefing (revisar con el dueño).** Solo usan datos confirmados o lo que se ve en las fotos:
   - Inicio: titular, entradilla del hero, títulos de sección, texto del brunch («Tostadas, croissants, bowls y algo dulce…»), del espacio y del cierre («Si vienes en grupo, escríbenos por WhatsApp…»).
   - El espacio: textos del salón, la terraza («con sombra de árboles y plantas alrededor») y la vajilla.
   - Visítanos: «Mañanas y tardes, de martes a domingo».
   - El «Matcha Coco & Mango · 7,50 €» sale del ejemplo del prompt: comprobarlo con la carta.
3. **Reseñas** ✅ Puestas las 4 que mandó Paola (Serena D., Melissa R., Salvador Q., Mayling H.), citadas tal cual con «[…]» donde se recorta. Enlazan a la ficha exacta de Google. Las reseñas mencionan un **postre banoffee** y una **crêpe de almendras y miel** que no salen en la carta: otra pista de que falta una página.
4. **Versión en inglés** ✅ Hecha (carpeta `en/`). Todas las traducciones son de Claude: conviene que una persona nativa o la dueña las revise, sobre todo la carta (`"en_revisar": true` en `carta.json`) y el lema de la portada («Your specialty break in Teatinos»). Algunos nombres se dejan en español a propósito (Pitufos, Café Manchado, Mixto, Churros Chocolate) porque no hay equivalente claro o no sabemos qué llevan.

## 🟠 Confirmar con el dueño antes de publicar

5. **«Café de especialidad» vs. café illy.** El dueño usa café illy (confirmado). illy es una marca comercial de calidad, pero en el sector no se suele considerar «de especialidad». La web dice «Café illy» y no usa la expresión «café de especialidad». Decidir con el dueño cómo nombrarlo.
6. **Sin cerdo / halal.** La carta tiene «Carne picada» y «Salchichas al grill» sin decir de qué carne son, así que la web ya no dice «solo pavo y pollo»: dice «Sin cerdo» y que el tocino y el beicon son de pavo (lo que pone la carta). Confirmar el tipo de carne y las salchichas. «Apto halal» solo si el dueño tiene certificado del proveedor.
7. **«Mixto».** En los pancakes marroquíes la carta dice «queso y tocino de pavo». En pitufos, croissants y crêpes no lo especifica: confirmar que también es de pavo.
8. **«100 % sin alcohol».** La carta tiene cervezas y tinto de verano 0,0, que pueden tener trazas. La web dice «Carta sin alcohol (incluye opciones 0,0)».
9. **Alérgenos (obligatorio, Reglamento UE 1169/2011).** El briefing no los tiene. La carta mostrará «Consulta los alérgenos con nuestro equipo» y `alergenos: []` vacío en `carta.json`. No se rellenan sin el dueño.
10. **Horario.** 10:00–13:30 y 17:00–21:00 cierra a mediodía, raro para un brunch. Confirmar.
11. **Cierres por vacaciones o festivos.** El cierre del 1 al 8 de diciembre de 2026 ya ha pasado y se ha quitado. Para el próximo (por ejemplo, Navidad), pedir las fechas al dueño y añadirlas en `js/main.js` (bloque `CIERRES`).
12. **Leches vegetales en el Matcha Bar.** En cafés cuestan +0,50 €; en matchas, ¿igual?
13. **Matcha «ceremonial».** Confirmar el grado del matcha antes de usar la palabra.
14. **Servicios.** Terraza ✅ confirmada. Mascotas ✅ (lo dice una reseña: «Aceptan mascotas»; confirmar si también dentro o solo en terraza). Confirmar acceso en silla de ruedas (¿también el baño?).
15. **Nombre de la ficha de Google.** Ahora es «11N Brasserie | Cafetería & Matcha en Teatinos». Meter palabras clave en el nombre va contra las directrices de Google y puede llevar a la suspensión de la ficha. Recomendar dejarlo en «11N Brasserie».
16. **Pequeñas incoherencias del briefing** (aplicadas en la carta): «espuma de chocolate» del Latte Dubai Chocolate (la de la carta), «Cappuccino» (no «Capuccino») y «Chocolate blanco» en ES (no «White Chocolate»).

17. **Vaso de capas (matcha bar).** La ilustración pone el puré de mango abajo, la leche de coco en medio y el matcha arriba, como se ve en la foto de la terraza. Confirmar que ese es el Matcha Coco & Mango y el orden de las capas.
18. **Quiz «¿Qué pido hoy?».** Ya usa la carta real: elige al azar un producto que encaje (priorizando los best seller) y lo presenta como «Una idea para hoy». Las etiquetas frío/caliente/dulce/salado/leche vegetal las he puesto yo según la carta; revisar.

19. **Vasos ilustrados del Matcha Bar (home nueva).** Las capas de cada vaso son una interpretación de los ingredientes de la carta, no fotos. Lo indica una nota en la web. Confirmar con la dueña que le parece bien o sustituir por fotos de producto.
20. **Fotos nuevas sin fondo** (bebidas y bodegón de vajilla, enviadas por Paola el 4-12-2026). Confirmar que son fotos reales de los productos y la vajilla de 11N. Si alguna está generada o retocada con IA, conviene no presentarla como foto real del producto. La bebida morada no se nombra en la web porque no está claro qué producto es.

21. **Lema de la portada: «Tu pausa de especialidad en Teatinos».** Se usa tal cual porque es el lema de 11N (imagen enviada por Paola). Confirmar con la dueña que quiere mantener «de especialidad» en la web, ya que el café es illy.

22. **Preguntas frecuentes (Visítanos).** Son 10, con datos ya confirmados, pero la dueña debe validar cada respuesta, sobre todo «¿Se puede reservar mesa?» (la web dice que por WhatsApp) y «¿Usáis cerdo?». Los datos para Google dicen `acceptsReservations: true`: confirmarlo.

## 🟡 Datos para legal y SEO

23. **Datos fiscales del titular** (razón social, NIF, domicilio) para el Aviso Legal.
24. **Dominio.** Cambiar `DOMINIO` en `herramientas/generador/build_seo.py` y regenerar (ver README). Afecta a canonical, hreflang, Open Graph, datos estructurados, `robots.txt` y `sitemap.xml`.
25. **Coordenadas exactas** del local para el mapa y schema.org (sacarlas de la ficha de Google, no a ojo). El enlace de Maps de Paola da el identificador de la ficha (`cid=15934666458533325542`), que ya se usa en los enlaces a Google, pero no las coordenadas.

## 🟢 Fotos y marca

26. **Fotos originales.** Las de la web son recortes de capturas de Instagram y Google Maps (permiso confirmado por Paola). Pedir los archivos originales en alta resolución y sustituirlos (ver `img/LISTA-FOTOS.md`).
27. **Logo.** No hay archivo original. Se ha vectorizado a partir de la foto de perfil de Instagram (`img/logo-11n.svg`). Se ve bien, pero si el diseñador del logo tiene el SVG o el PDF, sustituirlo.

## ✅ Resuelto

- Usan café illy (confirmado por Paola).
- La terraza es suya (confirmado).
- Permiso para usar las fotos (confirmado).
- Usuario de Instagram: **@11nbrasserie** (visible en las capturas).
- Fuentes autoalojadas en `/fonts` (DM Sans y Cormorant Garamond, licencia SIL OFL).
