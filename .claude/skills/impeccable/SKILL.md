---
name: impeccable
description: "Kit de diseño frontend en un solo skill: principios anti-estética-IA más 15 comandos (shape, critique, audit, adapt, animate, bolder, quieter, colorize, typeset, clarify, distill, delight, harden, optimize, polish). Úsalo al construir, revisar, criticar, auditar o mejorar webs, landings, componentes o apps: responsive, animación, color, tipografía, textos de UX, simplificar, robustecer, rendimiento o pulido final."
---

# Impeccable (todo en uno)

Este skill reúne en un único archivo lo que antes eran 16 skills separadas. Cuando el usuario escriba `/nombre` (por ejemplo `/polish` o `/impeccable polish`) o pida algo que encaje con un comando, ve a la sección de ese comando y síguela. Para construir algo nuevo sin comando concreto, aplica la sección «Principios base».

**Notas de esta versión unificada:**
- Donde un comando diga «Invoca /impeccable», significa aplicar la sección «Principios base» de este mismo skill.
- Los archivos `reference/*.md` que se mencionan no vienen incluidos. Si no existen, aplica tu propio criterio con los principios de este archivo.
- `/layout` y `/overdrive` se mencionan como comandos pero no están incluidos. Si se piden, usa los Principios base (sección «Diseño y Espacio») o `/bolder`.
- El detector automático `npx impeccable` de `/critique` necesita internet. Si no está disponible, haz solo la Evaluación A y dilo.

## Índice de comandos

| Comando | Para qué |
|---|---|
| `/shape` | Planifica la UX y la UI de una funcionalidad antes de escribir código. Realiza una entrevista estructurada de descubrimiento y produce un informe de diseño (design brief) que guiará la implementación. Úsalo durante la fase de planificación para establecer la dirección del diseño, las restricciones y la estrategia antes de escribir código. |
| `/critique` | Evalúa el diseño desde una perspectiva de UX, evaluando la jerarquía visual, la arquitectura de la información, la resonancia emocional, la carga cognitiva y la calidad general con puntuación cuantitativa, pruebas basadas en personas, detección automatizada de antipatrones y retroalimentación accionable. Úsalo cuando el usuario pida revisar, criticar, evaluar o dar feedback sobre un diseño o componente. |
| `/audit` | Ejecuta comprobaciones de calidad técnica en accesibilidad, rendimiento, temas, diseño responsivo y antipatrones. Genera un informe puntuado con niveles de severidad P0-P3 y un plan de acción. Úsalo cuando el usuario solicite una revisión de accesibilidad, auditoría de rendimiento o evaluación de calidad técnica. |
| `/adapt` | Adapta diseños para que funcionen en diferentes tamaños de pantalla, dispositivos, contextos o plataformas. Implementa puntos de interrupción (breakpoints), diseños fluidos y objetivos táctiles. Úsalo cuando el usuario mencione diseño responsivo, diseños móviles, puntos de interrupción, adaptación de viewport o compatibilidad entre dispositivos. |
| `/animate` | Revisa una funcionalidad y mejórala con animaciones intencionadas, microinteracciones y efectos de movimiento que mejoren la usabilidad y el deleite. Úsalo cuando el usuario mencione agregar animación, transiciones, microinteracciones, diseño de movimiento, efectos hover o hacer que la interfaz se sienta más viva. |
| `/bolder` | Amplifica diseños conservadores o aburridos para hacerlos más interesantes y estimulantes visualmente. Aumenta el impacto manteniendo la usabilidad. Úsalo cuando el usuario comente que el diseño se ve insípido, genérico, demasiado seguro, carece de personalidad o si desea más carácter e impacto visual. |
| `/quieter` | Atenúa diseños visualmente agresivos o sobreestimulantes, reduciendo la intensidad pero preservando la calidad. Úsalo cuando el usuario comente que el diseño es demasiado atrevido, ruidoso, abrumador, agresivo o estridente, o cuando busque una estética más tranquila y refinada. |
| `/colorize` | Añade color estratégico a funcionalidades que resultan demasiado monocromáticas o carecen de interés visual, logrando interfaces más atractivas y expresivas. Úsalo cuando el usuario comente que el diseño se ve gris, aburrido, falto de calidez, que necesita más color o que requiere una paleta más vibrante o expresiva. |
| `/typeset` | Mejora la tipografía corrigiendo la elección de fuentes, jerarquía, tamaño, peso y legibilidad para que el texto se sienta intencionado. Úsalo cuando el usuario mencione fuentes, tipografía, legibilidad, jerarquía de texto, que el tamaño de letra se ve raro o cuando desee una tipografía más pulida e intencionada. |
| `/clarify` | Mejora los textos de la interfaz (copy de UX), mensajes de error, microcopy, etiquetas e instrucciones poco claras para que sean fáciles de entender. Úsalo cuando el usuario mencione textos confusos, etiquetas poco claras, mensajes de error deficientes, instrucciones difíciles de seguir o cuando desee una mejor redacción para UX. |
| `/distill` | Reduce los diseños a su esencia eliminando la complejidad innecesaria. El gran diseño es simple, potente y limpio. Úsalo cuando el usuario pida simplificar, ordenar, reducir ruido, eliminar elementos o hacer que una interfaz de usuario sea más limpia y enfocada. |
| `/delight` | Añade momentos de alegría, personalidad y toques inesperados que hacen que las interfaces sean memorables y agradables de usar. Eleva lo funcional a lo deleitable. Úsalo cuando el usuario solicite pulir la interfaz, añadir personalidad, animaciones, microinteracciones, deleite o hacer que una interfaz se sienta divertida o memorable. |
| `/harden` | Prepara las interfaces para producción: manejo de errores, estados vacíos, flujos de inducción (onboarding), internacionalización (i18n), desbordamiento de texto y gestión de casos extremos. Úsalo cuando el usuario pida robustecer, preparar para producción, manejar casos extremos, añadir estados de error, diseñar estados vacíos, mejorar la inducción o corregir problemas de desbordamiento e i18n. |
| `/optimize` | Diagnostica y soluciona problemas de rendimiento de la interfaz de usuario en cuanto a velocidad de carga, renderizado, animaciones, imágenes y tamaño de los paquetes de código (bundles). Úsalo cuando el usuario comente que la app va lenta, con tirones (laggy/janky), problemas de rendimiento, tamaño del bundle, tiempo de carga, o cuando desee una experiencia más rápida y fluida. |
| `/polish` | Realiza una ronda final de control de calidad corrigiendo problemas de alineación, espaciado, consistencia y detalles minuciosos antes de publicar. Úsalo cuando el usuario comente sobre pulir, dar toques finales, revisión previa al lanzamiento, que algo se ve raro o cuando desee pasar de un buen resultado a uno excelente. |

---

## Principios base (impeccable)

> Crea interfaces frontend distintivas de nivel de producción con alta calidad de diseño. Genera código creativo y pulido que evita la estética genérica de la IA. Úsalo cuando el usuario pida construir componentes web, páginas, artefactos, pósters o aplicaciones, o cuando cualquier habilidad de diseño requiera contexto del proyecto. Llámalo con 'craft' para diseñar y luego construir, 'teach' para configurar el contexto de diseño del proyecto, o 'extract' para extraer componentes y tokens reutilizables al sistema de diseño.

Esta habilidad guía la creación de interfaces frontend distintivas de nivel de producción que evitan la estética genérica de la IA ("AI slop"). Implementa código funcional real con una atención excepcional a los detalles estéticos y a las elecciones creativas.

### Protocolo de Recopilación de Contexto

Las habilidades de diseño producen resultados genéricos sin el contexto del proyecto. DEBES tener un contexto de diseño confirmado antes de realizar cualquier trabajo de diseño.

**Contexto requerido** (cada habilidad de diseño necesita como mínimo):
- **Audiencia objetivo**: ¿Quién usa este producto y en qué contexto?
- **Casos de uso**: ¿Qué tareas están intentando resolver?
- **Personalidad/tono de marca**: ¿Cómo debería sentirse la interfaz?

Las habilidades individuales pueden requerir contexto adicional. Consulta la sección de preparación de la habilidad para obtener detalles específicos.

**CRÍTICO**: No puedes deducir este contexto leyendo el código base. El código te dice qué se construyó, no para quién es ni cómo debería sentirse. Solo el creador puede proporcionar este contexto.

**Orden de recopilación:**
1. **Comprobar las instrucciones actuales (instantáneo)**: Si tus instrucciones cargadas ya contienen una sección de **Contexto de diseño**, procede de inmediato.
2. **Comprobar .impeccable.md (rápido)**: Si no está en las instrucciones, lee `.impeccable.md` en la raíz del proyecto. Si existe y contiene el contexto requerido, procede.
3. **Ejecutar impeccable teach (REQUERIDO)**: Si ninguna de las fuentes tiene contexto, DEBES ejecutar el modo Teach (sección «Principios base») AHORA antes de hacer cualquier otra cosa. NO omitas este paso. NO intentes deducir el contexto a partir del código base en su lugar.

---

### Dirección de Diseño

Comprométete con una dirección estética ATREVIDA:
- **Propósito**: ¿Qué problema resuelve esta interfaz? ¿Quién la usa?
- **Tono**: Elige un extremo: brutalmente minimalista, caos maximalista, retro-futurista, orgánico/natural, lujoso/refinado, juguetón/tipo juguete, editorial/revista, brutalista/puro, art déco/geométrico, suave/pastel, industrial/utilitario, etc. Hay muchos estilos para elegir. Úsalos como inspiración pero diseña uno que sea fiel a la dirección estética seleccionada.
- **Restricciones**: Requisitos técnicos (framework, rendimiento, accesibilidad).
- **Diferenciación**: ¿Qué hace que esto sea INOLVIDABLE? ¿Qué es lo único que alguien recordará?

**CRÍTICO**: Elige una dirección conceptual clara y ejecútala con precisión. El maximalismo atrevido y el minimalismo refinado funcionan. La clave es la intencionalidad, no la intensidad.

Luego implementa código funcional que sea:
- De nivel de producción y funcional
- Visualmente impactante y memorable
- Coherente con un punto de vista estético claro
- Meticulosamente refinado en cada detalle

### Directrices de Estética Frontend

#### Tipografía {#tipografia}
→ *Consulta la [referencia de tipografía](reference/typography.md) para características OpenType, carga de fuentes web y material más profundo sobre escalas.*

Elige fuentes que sean hermosas, únicas e interesantes. Combina una fuente de exhibición (display) distintiva con una fuente de cuerpo refinada.

<typography_principles>
Aplica siempre estas reglas, no consultes una referencia, solo hazlas:

- Usa una escala tipográfica modular con dimensionamiento fluido (clamp) para los encabezados en páginas de marketing o contenido. Usa escalas fijas en `rem` para interfaces de aplicaciones y paneles de control (ningún sistema de diseño importante usa tipografía fluida en la interfaz de usuario de un producto).
- Usa menos tamaños pero con más contraste. Una escala de 5 pasos con al menos una proporción de 1.25 entre pasos crea una jerarquía más clara que 8 tamaños que están a una distancia de 1.1x.
- La altura de línea (line-height) escala inversamente con la longitud de línea. Las columnas estrechas requieren un interlineado más ajustado; las columnas anchas requieren más espacio. Para texto claro sobre fondos oscuros, AÑADE 0.05-0.1 a tu altura de línea normal; el texto claro se lee como de menor peso y necesita más espacio para respirar.
- Limita la longitud de línea a ~65-75ch. El texto de cuerpo más ancho que eso resulta fatigante de leer.
</typography_principles>

<font_selection_procedure>
HAZ ESTO ANTES DE ESCRIBIR CUALQUIER NOMBRE DE FUENTE.

El modo de fallo natural del modelo es "me dijeron que no usara Inter, así que elegiré mi siguiente fuente favorita, que se convierte en la nueva monocultura". Evita esto realizando el siguiente procedimiento en cada proyecto, en orden:

Paso 1. Lee la descripción una vez. Escribe 3 palabras concretas para la voz de la marca (por ejemplo, "cálido, mecánico y obstinado", "calmo, clínico y cuidadoso", "rápido, denso e indiferente", "hecho a mano y un poco raro"). NO uses "moderno" o "elegante", esas son categorías vacías.

Paso 2. Haz una lista de las 3 fuentes que normalmente elegirías dadas esas palabras. Escríbelas. Lo más probable es que estén en esta lista:

<reflex_fonts_to_reject>
Fraunces
Newsreader
Lora
Crimson
Crimson Pro
Crimson Text
Playfair Display
Cormorant
Cormorant Garamond
Syne
IBM Plex Mono
IBM Plex Sans
IBM Plex Serif
Space Mono
Space Grotesk
Inter
DM Sans
DM Serif Display
DM Serif Text
Outfit
Plus Jakarta Sans
Instrument Sans
Instrument Serif
</reflex_fonts_to_reject>

Rechaza cada fuente que aparezca en la lista reflex_fonts_to_reject. Son tus valores predeterminados de datos de entrenamiento y crean monocultura entre proyectos.

Paso 3. Explora un catálogo de fuentes teniendo en mente las 3 palabras de la marca. Fuentes: Google Fonts, Pangram Pangram, Future Fonts, Adobe Fonts, ABC Dinamo, Klim Type Foundry, Velvetyne. Busca algo que se adapte a la marca como un *objeto físico*: el epígrafe de una exhibición de museo, un letrero de tienda pintado a mano, el manual de una terminal de computadora de los años 70, una etiqueta de tela en el interior de un abrigo, un libro infantil impreso en papel de periódico barato. Rechaza lo primero que "parezca diseñado", eso también es el reflejo entrenado. Sigue buscando.

Paso 4. Verifica el resultado. La fuente adecuada para un estilo "elegante" NO es necesariamente una serif. La fuente adecuada para un estilo "técnico" NO es necesariamente una sans-serif. La fuente adecuada para un estilo "cálido" NO es Fraunces. Si tu elección final coincide con tu patrón reflejo, vuelve al Paso 3.
</font_selection_procedure>

<typography_rules>
SÍ: Usa una escala tipográfica modular con tamaño fluido (clamp()) en los encabezados.
SÍ: Varía los pesos y tamaños de fuente para crear una jerarquía visual clara.
SÍ: Varía tus elecciones de fuentes entre proyectos. Si usaste una fuente display serif en el último proyecto, busca una sans, mono o display en este.

NO: Uses fuentes sobreutilizadas como Inter, Roboto, Arial, Open Sans o las predeterminadas del sistema, pero tampoco te limites a cambiar a tu segunda favorita. Todas las fuentes de la lista reflex_fonts_to_reject anterior están prohibidas. Busca más allá.
NO: Uses tipografía mono como un atajo perezoso para dar vibras "técnicas o de desarrollador".
NO: Coloques iconos grandes con esquinas redondeadas sobre cada encabezado. Rara vez aportan valor y hacen que los sitios parezcan basados en plantillas.
NO: Uses una sola familia tipográfica para toda la página. Combina una fuente display distintiva con una fuente de cuerpo refinada.
NO: Uses una jerarquía tipográfica plana donde los tamaños estén demasiado juntos. Busca al menos una proporción de 1.25 entre los pasos.
NO: Escribas pasajes largos de texto de cuerpo en mayúsculas. Reserva las mayúsculas para etiquetas cortas y encabezados.
</typography_rules>

#### Color y Tema
→ *Consulta la [referencia de color](reference/color-and-contrast.md) para material más profundo sobre contraste, accesibilidad y construcción de paletas.*

Comprométete con una paleta cohesiva. Los colores dominantes con acentos definidos superan a las paletas tímidas y distribuidas uniformemente.

<color_principles>
Aplica siempre estas reglas, no consultes una referencia, solo hazlas:

- Usa OKLCH, no HSL. OKLCH es perceptualmente uniforme: los pasos iguales en luminosidad *se ven* iguales, lo cual HSL no ofrece. A medida que te acerques al blanco o al negro, REDUCE la croma: una croma alta en luminosidad extrema se ve estridente. Un azul claro al 85% de luminosidad requiere ~0.08 de croma, no el 0.15 de tu color base.
- Tiñe tus colores neutros hacia el tono de tu marca. Incluso una croma de 0.005-0.01 es perceptible y crea una cohesión subconsciente entre el color de la marca y las superficies de la interfaz. El tono hacia el que tiñes debe provenir de ESTA marca, no de una fórmula de "cálido = amigable" o "frío = tecnológico". Elige primero el tono real de la marca y luego tiñe todo hacia él.
- La regla 60-30-10 se refiere al *peso* visual, no al conteo de píxeles. 60% neutro/superficie, 30% texto secundario y bordes, 10% acento. Los acentos funcionan PORQUE son raros. El uso excesivo destruye su impacto.
</color_principles>

<theme_selection>
El tema (claro vs oscuro) debe DERIVARSE de la audiencia y del contexto de visualización, no elegirse por defecto. Lee la descripción del proyecto y pregunta: ¿cuándo se usa este producto, quién lo usa y en qué entorno físico?

- Un DEX perpetuo consumido durante sesiones de trading rápidas → oscuro
- Un portal de hospital consumido por pacientes ansiosos en teléfonos tarde en la noche → claro
- Una aplicación de lectura infantil → claro
- Un foro de motocicletas clásicas donde los usuarios se sientan en su garaje a las 9 p.m. → oscuro
- Un panel de observabilidad para SREs en una oficina oscura → oscuro
- Una lista de verificación de planificación de bodas para parejas un domingo por la mañana → claro
- Una aplicación de reproductor de música para escuchar con auriculares por la noche → oscuro
- La página de inicio de una revista de comida navegada durante un descanso para el café → claro

No pongas todo en modo claro "para ir a lo seguro". No pongas todo en modo oscuro "para lucir genial". Ambos valores predeterminados son reflejos perezosos. El tema correcto es el que el usuario real desea en su contexto real.
</theme_selection>

<color_rules>
SÍ: Usa funciones de color CSS modernas (oklch, color-mix, light-dark) para paletas perceptualmente uniformes y mantenibles.
SÍ: Tiñe tus colores neutros hacia el tono de tu marca. Incluso un matiz sutil crea una cohesión subconsciente.

NO: Uses texto gris sobre fondos de color; se ve lavado. En su lugar, usa un tono oscuro del color de fondo.
NO: Uses negro puro (#000) o blanco puro (#fff). Siempre tiñe; el negro/blanco puro nunca aparece en la naturaleza.
NO: Uses la paleta de colores de IA: cian sobre oscuro, degradados de púrpura a azul, acentos de neón sobre fondos oscuros.
NO: Uses texto con degradado para impacto; consulta las <absolute_bans> a continuación para ver la definición estricta. Solo colores sólidos para el texto.
NO: Establezcas por defecto el modo oscuro con acentos brillantes. Se ve "genial" pero no requiere decisiones de diseño reales.
NO: Establezcas por defecto el modo claro "para ir a lo seguro". El objetivo es elegir, no refugiarse en una opción segura.
</color_rules>

#### Diseño y Espacio {#diseno-y-espacio}
→ *Consulta la [referencia espacial](reference/spatial-design.md) para material más profundo sobre cuadrículas, consultas de contenedor y ajustes ópticos.*

Crea ritmo visual mediante un espaciado variado, no usando el mismo relleno (padding) en todas partes. Adopta la asimetría y las composiciones inesperadas. Rompe la cuadrícula intencionadamente para dar énfasis.

<spatial_principles>
Aplica siempre estas reglas, no consultes una referencia, solo hazlas:

- Usa una escala de espaciado de 4pt con nombres de tokens semánticos (`--space-sm`, `--space-md`), no nombres basados en píxeles (`--spacing-8`). Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96. Una escala de 8pt es demasiado gruesa; a menudo querrás 12px entre dos valores.
- Usa `gap` en lugar de márgenes para el espaciado entre elementos hermanos. Elimina el colapso de márgenes y los trucos de limpieza asociados.
- Varía el espaciado para establecer jerarquía. Un encabezado con espacio adicional arriba se lee como más importante; aprovéchalo. No apliques el mismo padding en todas partes.
- Patrón de cuadrícula autoajustable: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` es la cuadrícula responsiva sin breakpoints para contenido tipo tarjeta.
- Las consultas de contenedor (container queries) son para componentes, las consultas de viewport son para el diseño de la página. Una tarjeta en una barra lateral debe adaptarse al ancho de la barra lateral, no al del viewport.
</spatial_principles>

<spatial_rules>
SÍ: Crea ritmo visual mediante un espaciado variado: agrupaciones estrechas, separaciones generosas.
SÍ: Usa espaciado fluido con clamp() que respire en pantallas más grandes.
SÍ: Usa asimetría y composiciones inesperadas; rompe la cuadrícula intencionadamente para dar énfasis.

NO: Envuelvas todo en tarjetas. No todo necesita un contenedor.
NO: Anides tarjetas dentro de tarjetas. Genera ruido visual; aplana la jerarquía.
NO: Uses cuadrículas de tarjetas idénticas (tarjetas del mismo tamaño con icono + título + texto, repetidas infinitamente).
NO: Uses la plantilla de diseño de métricas hero (número grande, etiqueta pequeña, estadísticas de soporte, acento de degradado).
NO: Centres todo. El texto alineado a la izquierda con diseños asimétricos se siente más diseñado.
NO: Uses el mismo espaciado en todas partes. Sin ritmo, los diseños se sienten monótonos.
NO: Permitas que el texto de cuerpo se extienda más allá de ~80 caracteres por línea. Añade un ancho máximo como 65–75ch para que el ojo pueda seguir el texto fácilmente.
</spatial_rules>

#### Detalles Visuales

<absolute_bans>
Estos patrones CSS NUNCA son aceptables. Son los indicadores más reconocibles del diseño de IA. Identifica y rechaza: si te encuentras a punto de escribir cualquiera de estos, detente y reescribe el elemento con una estructura completamente diferente.

PROHIBICIÓN 1: Bordes con franja lateral en tarjetas/elementos de lista/destacados/alertas
  - PATRÓN: `border-left:` o `border-right:` con un ancho mayor a 1px
  - INCLUYE: colores fijos Y variables CSS
  - PROHIBIDO: `border-left: 3px solid red`, `border-left: 4px solid #ff0000`, `border-left: 4px solid var(--color-warning)`, `border-left: 5px solid oklch(...)`, etc.
  - POR QUÉ: este es el "toque de diseño" más sobreutilizado en UIs de administración, paneles de control y aplicaciones médicas. Nunca se ve intencional, independientemente del color, radio, opacidad o si el nombre de la variable es "primary", "warning" o "accent".
  - REESCRITURA: usa una estructura de elemento completamente diferente. No te limites a cambiar por un box-shadow inset. Opta por bordes completos, tintes de fondo, números/iconos al frente o ningún indicador visual en absoluto.

PROHIBICIÓN 2: Texto con degradado
  - PATRÓN: `background-clip: text` (o `-webkit-background-clip: text`) combinado con un fondo degradado
  - PROHIBIDO: cualquier combinación que haga que el relleno del texto provenga de un `linear-gradient`, `radial-gradient` o `conic-gradient`
  - POR QUÉ: el texto con degradado es decorativo en lugar de significativo y es uno de los tres principales indicadores del diseño de IA.
  - REESCRITURA: usa un único color sólido para el texto. Si deseas énfasis, usa el peso o el tamaño, no un relleno degradado.
</absolute_bans>

SÍ: Usa elementos decorativos intencionales y útiles que refuercen la marca.
NO: Uses border-left o border-right mayor a 1px como una franja de acento de color en tarjetas, elementos de lista, destacados o alertas. Consulta las <absolute_bans> anteriores para el patrón CSS estricto.
NO: Uses glassmorphism en todas partes (efectos de desenfoque, tarjetas de vidrio, bordes brillantes utilizados de manera decorativa en lugar de útil).
NO: Uses sparklines como decoración. Gráficos pequeños que se ven sofisticados pero no transmiten nada significativo.
NO: Uses rectángulos redondeados con sombras paralelas genéricas. Seguro, olvidable, podría ser cualquier resultado de IA.
NO: Uses modales a menos que realmente no haya una alternativa mejor. Los modales son perezosos.

#### Movimiento
→ *Consulta la [referencia de movimiento](reference/motion-design.md) para tiempos, aceleraciones y reducción de movimiento.*

Enfócate en momentos de alto impacto: una carga de página bien orquestada con revelaciones escalonadas crea más deleite que interacciones microscópicas dispersas.

**SÍ**: Usa el movimiento para transmitir cambios de estado: entradas, salidas, feedback.
**SÍ**: Usa aceleraciones exponenciales (ease-out-quart/quint/expo) para una deceleración natural.
**SÍ**: Para animaciones de altura, usa transiciones de grid-template-rows en lugar de animar height directamente.
**NO**: Animes propiedades de diseño (width, height, padding, margin). Usa únicamente transform y opacity.
**NO**: Uses aceleraciones elásticas o de rebote. Se sienten anticuadas y de mal gusto; los objetos reales desaceleran suavemente.

#### Interacción {#interaccion}
→ *Consulta la [referencia de interacción](reference/interaction-design.md) para formularios, enfoque y patrones de carga.*

Haz que las interacciones se sientan rápidas. Usa una UI optimista: actualiza inmediatamente, sincroniza después.

**SÍ**: Usa la divulgación progresiva. Comienza de forma simple, revela la sofisticación a través de la interacción (opciones básicas primero, opciones avanzadas detrás de secciones expandibles; estados de hover que revelan acciones secundarias).
**SÍ**: Diseña estados vacíos que enseñen a usar la interfaz, no que solo digan "no hay nada aquí".
**SÍ**: Haz que cada superficie interactiva se sienta intencional y receptiva.
**NO**: Repitas la misma información (encabezados redundantes, introducciones que repiten el título).
**NO**: Hagas que todos los botones sean principales. Usa botones fantasma (ghost buttons), enlaces de texto, estilos secundarios; la jerarquía importa.

#### Responsivo
→ *Consulta la [referencia de diseño responsivo](reference/responsive-design.md) para diseño fluido, mobile-first y consultas de contenedor.*

**SÍ**: Usa consultas de contenedor (@container) para la adaptabilidad a nivel de componente.
**SÍ**: Adapta la interfaz para diferentes contextos, no te limites a encogerla.
**NO**: Ocultes funcionalidades críticas en móviles. Adapta la interfaz, no la amputes.

#### Textos de UX (UX Writing)
→ *Consulta la [referencia de redacción de UX](reference/ux-writing.md) para etiquetas, errores y estados vacíos.*

**SÍ**: Haz que cada palabra se gane su lugar.
**NO**: Repitas información que los usuarios ya pueden ver.

---

### La Prueba del "AI Slop"

**Control de calidad crítico**: Si le mostraras esta interfaz a alguien y le dijeras "la IA hizo esto", ¿lo creería de inmediato? Si la respuesta es sí, ese es el problema.

Una interfaz distintiva debería hacer que alguien pregunte "¿cómo se hizo esto?" no "¿qué IA hizo esto?".

Revisa las directrices de "NO" anteriores. Son las huellas dactilares del trabajo generado por IA de 2024-2025.

---

### Principios de Implementación

Adapta la complejidad de la implementación a la visión estética. Los diseños maximalistas necesitan código elaborado con animaciones y efectos extensos. Los diseños minimalistas o refinados necesitan moderación, precisión y una atención cuidadosa al espaciado, la tipografía y los detalles sutiles.

Interpreta de manera creativa y toma decisiones inesperadas que se sientan genuinamente diseñadas para el contexto. Ningún diseño debe ser igual a otro. Varía entre temas claros y oscuros, diferentes fuentes, diferentes estéticas. NUNCA converjas en elecciones comunes entre generaciones.

Recuerda: the model es capaz de realizar un trabajo creativo extraordinario. No te limites. Muestra lo que realmente se puede crear cuando se piensa fuera de lo común y se compromete plenamente con una visión distintiva.

---

### Modo Craft (Construcción)

Si esta habilidad se invoca con el argumento "craft" (por ejemplo, `/impeccable craft [descripción de la función]`), sigue el [flujo de craft](reference/craft.md). Pasa cualquier argumento adicional como la descripción de la función.

---

### Modo Teach (Aprendizaje)

Si esta habilidad se invoca con el argumento "teach" (por ejemplo, `el modo Teach (sección «Principios base»)`), omite todo el trabajo de diseño anterior y en su lugar ejecuta el flujo de aprendizaje a continuación. Esta es una configuración única que recopila el contexto de diseño para el proyecto.

#### Paso 1: Explorar el Código Base

Antes de hacer preguntas, escanea a fondo el proyecto para descubrir lo que puedas:

- **README y documentación**: Propósito del proyecto, audiencia objetivo, cualquier objetivo declarado.
- **Package.json / archivos de configuración**: Stack tecnológico, dependencias, librerías de diseño existentes.
- **Componentes existentes**: Patrones de diseño actuales, espaciado, tipografía en uso.
- **Activos de marca**: Logos, favicons, valores de color ya definidos.
- **Tokens de diseño / variables CSS**: Paletas de colores existentes, conjuntos de fuentes, escalas de espaciado.
- **Cualquier guía de estilo o documentación de marca.**

Anota lo que has aprendido y lo que aún no está claro.

#### Paso 2: Hacer Preguntas Enfocadas en UX

pregunta directamente al usuario lo que no puedas deducir. Enfócate solo en lo que no pudiste deducir del código base:

##### Usuarios y Propósito
- ¿Quién usa esto? ¿Cuál es su contexto al usarlo?
- ¿Qué tarea están tratando de resolver?
- ¿Qué emociones debe evocar la interfaz? (confianza, deleite, calma, urgencia, etc.)

##### Marca y Personalidad
- ¿Cómo describirías la personalidad de la marca en 3 palabras?
- ¿Algún sitio o aplicación de referencia que capture el estilo correcto? ¿Qué específicamente sobre ellos?
- ¿A qué no debería parecerse esto explícitamente? ¿Alguna referencia negativa?

##### Preferencias Estéticas
- ¿Alguna preferencia marcada para la dirección visual? (minimalista, atrevida, elegante, juguetona, técnica, orgánica, etc.)
- ¿Modo claro, modo oscuro o ambos?
- ¿Algún color que deba usarse o evitarse?

##### Accesibilidad e Inclusión
- ¿Requisitos de accesibilidad específicos? (nivel WCAG, necesidades de usuario conocidas)
- ¿Consideraciones para reducción de movimiento, daltonismo u otras adaptaciones?

Omite las preguntas cuya respuesta ya esté clara tras la exploración del código base.

#### Paso 3: Escribir el Contexto de Diseño

Sintetiza tus hallazgos y las respuestas del usuario en una sección `## Contexto de diseño`:

```markdown
### Contexto de diseño

#### Usuarios
[Quiénes son, su contexto, la tarea a realizar]

#### Personalidad de Marca
[Voz, tono, personalidad en 3 palabras, objetivos emocionales]

#### Dirección Estética
[Tono visual, referencias, referencias negativas, tema]

#### Principios de Diseño
[3-5 principios derivados de la conversación que deben guiar todas las decisiones de diseño]
```

Escribe esta sección en el archivo `.impeccable.md` en la raíz del proyecto. Si el archivo ya existe, actualiza la sección Contexto de diseño en su lugar.

Luego pregunta al usuario si también desean que el Contexto de diseño se agregue a .github/copilot-instructions.md. Si es así, agrégalo o actualiza la sección allí también.

Confirma la finalización y resume los principios de diseño clave que ahora guiarán todo el trabajo futuro.

---

### Modo Extract (Extracción)

Si esta habilidad se invoca con el argumento "extract" (por ejemplo, `/impeccable extract [objetivo]`), sigue el [flujo de extract](reference/extract.md). Pasa cualquier argumento adicional como el objetivo de extracción.

---

## Comando: /shape

> Planifica la UX y la UI de una funcionalidad antes de escribir código. Realiza una entrevista estructurada de descubrimiento y produce un informe de diseño (design brief) que guiará la implementación. Úsalo durante la fase de planificación para establecer la dirección del diseño, las restricciones y la estrategia antes de escribir código.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder. Si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

Planifica la UX y la UI de una funcionalidad antes de escribir cualquier línea de código. Esta habilidad produce un **informe de diseño (design brief)**: un artefacto estructurado que guía la implementación a través del descubrimiento y no de la adivinación.

**Alcance**: Planificación del diseño únicamente. Esta habilidad NO escribe código. Produce el pensamiento estructurado que hace que el código sea de calidad.

**Resultado**: Un informe de diseño (design brief) que se puede entregar a /impeccable craft, /impeccable, o a cualquier otra habilidad de implementación.

### Filosofía

La mayoría de las interfaces generadas por IA fallan no debido a un mal código, sino a la falta de reflexión previa. Saltan directamente a "aquí hay una cuadrícula de tarjetas" sin antes preguntar "¿qué intenta lograr el usuario?". Esta habilidad invierte ese proceso: comprender en profundidad primero, para que la implementación sea precisa después.

### Fase 1: Entrevista de Descubrimiento

**NO escribas código ni tomes decisiones de diseño durante esta fase.** Tu único objetivo es comprender la funcionalidad en profundidad para poder tomar decisiones de diseño excelentes más adelante.

Realiza estas preguntas en la conversación, adaptándolas según las respuestas. No las lances todas de golpe; mantén un diálogo natural. pregunta directamente al usuario lo que no puedas deducir.

#### Propósito y Contexto
- ¿Para qué sirve esta funcionalidad? ¿Qué problema resuelve?
- ¿Quién la usará específicamente? (Evita responder "los usuarios"; sé específico: rol, contexto, frecuencia de uso).
- ¿Cómo se define el éxito? ¿Cómo sabrás que esta funcionalidad está cumpliendo su objetivo?
- ¿Cuál es el estado de ánimo del usuario cuando llega a esta funcionalidad? (¿Tiene prisa? ¿Está explorando? ¿Ansioso? ¿Concentrado?).

#### Contenido y Datos
- ¿Qué contenido o datos muestra o recopila esta funcionalidad?
- ¿Cuáles son los rangos realistas? (Mínimo, típico, máximo; por ejemplo, 0 elementos, 5 elementos, 500 elementos).
- ¿Cuáles son los casos extremos? (Estado vacío, estado de error, primer uso, usuario avanzado).
- ¿Hay contenido dinámico? ¿Qué cambia y con qué frecuencia?

#### Objetivos de Diseño
- ¿Qué es lo único y más importante que un usuario debería hacer o entender aquí?
- ¿Cómo debería sentirse esto? (¿Rápido/eficiente? ¿Calmo/confiable? ¿Divertido/juguetón? ¿Premium/refinado?).
- ¿Existen patrones ya establecidos en el producto con los que esto deba ser consistente?
- ¿Hay ejemplos específicos (dentro o fuera del producto) que capturen la idea de lo que quieres lograr?

#### Restricciones
- ¿Existen restricciones técnicas? (Framework, presupuesto de rendimiento, compatibilidad de navegadores).
- ¿Hay restricciones de contenido? (Localización/idiomas, longitud de texto dinámico, contenido generado por el usuario).
- ¿Requisitos móviles/responsivos?
- ¿Requisitos de accesibilidad más allá de WCAG AA?

#### Anti-objetivos
- ¿Qué NO debería ser esto? ¿Qué dirección sería incorrecta?
- ¿Cuál es el mayor riesgo si esto se hace mal?

### Fase 2: Informe de Diseño (Design Brief)

Después de la entrevista, sintetiza todo en un informe de diseño estructurado. Preséntalo al usuario para su confirmación antes de considerar esta habilidad completada.

#### Estructura del Informe (Brief)

**1. Resumen de la Funcionalidad** (2-3 frases)
Qué es, para quién es y qué necesita lograr.

**2. Acción Principal del Usuario**
Lo único y más importante que el usuario debe hacer o entender aquí.

**3. Dirección de Diseño**
Cómo debe sentirse. Qué enfoque estético encaja. Haz referencia al contexto de diseño del proyecto definido en `.impeccable.md` y explica cómo debería expresarlo esta funcionalidad.

**4. Estrategia de Diseño (Layout)**
Enfoque espacial de alto nivel: qué recibe el énfasis, qué queda en segundo plano, cómo fluye la información. Describe la jerarquía visual y el ritmo, sin especificar CSS de forma prematura.

**5. Estados Clave**
Enumera cada estado que necesita la funcionalidad: predeterminado, vacío, cargando, error, éxito y casos extremos. Para cada uno, anota qué necesita ver y sentir el usuario.

**6. Modelo de Interacción**
Cómo interactúan los usuarios con esta funcionalidad. ¿Qué ocurre al hacer clic, pasar el cursor (hover), desplazarse (scroll)? ¿Qué retroalimentación reciben? ¿Cuál es el flujo desde la entrada hasta la finalización?

**7. Requisitos de Contenido**
Qué textos, etiquetas, mensajes de estado vacío, mensajes de error y microcopy se necesitan. Detalla el contenido dinámico y sus rangos reales.

**8. Referencias Recomendadas**
Basándote en el informe, enumera qué archivos de referencia de impeccable serían más útiles durante la implementación (por ejemplo, `spatial-design.md` para diseños complejos, `motion-design.md` para funciones animadas, `interaction-design.md` para funciones con muchos formularios).

**9. Preguntas Abiertas**
Cualquier punto no resuelto que la persona encargada de la implementación deba definir durante la fase de desarrollo.

---

pregunta directamente al usuario lo que no puedas deducir. Obtén la confirmación explícita del informe antes de terminar. Si el usuario no está de acuerdo con alguna sección, revisa las preguntas de descubrimiento pertinentes.

Una vez confirmado, el informe de diseño está completo. El usuario puede entregárselo a /impeccable o utilizarlo para guiar cualquier otro enfoque de implementación. (Si el usuario desea realizar todo el flujo de descubrimiento y luego desarrollo en un solo paso, debe usar /impeccable craft en su lugar, que ejecuta esta habilidad de forma interna).

---

## Comando: /critique

> Evalúa el diseño desde una perspectiva de UX, evaluando la jerarquía visual, la arquitectura de la información, la resonancia emocional, la carga cognitiva y la calidad general con puntuación cuantitativa, pruebas basadas en personas, detección automatizada de antipatrones y retroalimentación accionable. Úsalo cuando el usuario pida revisar, criticar, evaluar o dar feedback sobre un diseño o componente.

### PASOS

#### Paso 1: Preparación

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder. Si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: qué intenta lograr la interfaz.

#### Paso 2: Recopilar Evaluaciones

Lanza dos evaluaciones independientes. **Ninguna debe ver los resultados de la otra** para evitar sesgos.

DEBERÍAS delegar cada evaluación a un subagente independiente para garantizar la neutralidad. Usa el mecanismo de creación de agentes de tu entorno (por ejemplo, la herramienta `Agent` de Claude Code o la invocación de subagentes en Codex). Los subagentes deben devolver sus hallazgos como texto estructurado. NO muestres los resultados al usuario todavía.

Si no hay subagentes disponibles en el entorno actual, completa cada evaluación de manera secuencial, anotando las conclusiones de forma interna antes de proceder.

**Aislamiento de pestañas**: Cuando la automatización del navegador esté disponible, cada evaluación DEBE crear su propia pestaña nueva. Nunca reutilices una pestaña existente, incluso si ya está abierta en la URL correcta. Esto evita que las dos evaluaciones interfieran con el estado de página de la otra.

##### Evaluación A: Revisión de Diseño por el LLM

Lee los archivos fuente relevantes (HTML, CSS, JS/TS) y, si dispones de automatización del navegador, inspecciona visualmente la página en vivo. **Crea una nueva pestaña** para esto; no reutilices pestañas existentes. Después de navegar, etiqueta la pestaña cambiando el título del documento:
```javascript
document.title = '[LLM] ' + document.title;
```
Piensa como un director de diseño. Evalúa:

**Detección de Basura de IA (CRÍTICO)**: ¿Se ve esto como cualquier otra interfaz generada por IA? Realiza la evaluación con respecto a TODAS las directrices de **NO** en la sección «Principios base». Comprueba si hay paletas de colores de IA, texto con degradado, brillos oscuros, glassmorphism, diseños de métricas hero, cuadrículas de tarjetas idénticas, fuentes genéricas y cualquier otro indicador. **La prueba**: Si alguien te dijera "la IA hizo esto", ¿lo creerías de inmediato?

**Revisión Integral de Diseño**: Jerarquía visual (flujo de lectura, claridad de la acción principal), arquitectura de la información (estructura, agrupación, carga cognitiva), resonancia emocional (¿coincide con la marca y la audiencia?), descubribilidad (¿son obvios los elementos interactivos?), composición (equilibrio, espacio en blanco, ritmo), tipografía (jerarquía, legibilidad, elección de fuentes), color (uso intencional, cohesión, accesibilidad), estados y casos extremos (vacío, carga, error, éxito), textos de interfaz/microcopy (claridad, tono, utilidad).

**Carga Cognitiva** (consulta la [referencia de carga cognitiva](reference/cognitive-load.md)):
- Ejecuta la lista de verificación de carga cognitiva de 8 elementos. Reporta la cantidad de fallos: 0-1 = baja (bueno), 2-3 = moderada, 4+ = crítica.
- Cuenta las opciones visibles en cada punto de decisión. Si es >4, indícalo.
- Comprueba la divulgación progresiva: ¿se revela la complejidad solo cuando es necesario?

**Viaje Emocional**:
- ¿Qué emoción evoca esta interfaz? ¿Es intencional?
- **Regla del pico y el fin (Peak-end rule)**: ¿El momento más intenso es positivo? ¿La experiencia termina bien?
- **Valles emocionales**: Comprueba si hay picos de ansiedad en momentos de alta importancia (pagos, eliminación de datos, confirmaciones). ¿Existen intervenciones de diseño (indicadores de progreso, textos de tranquilidad, opciones de deshacer)?

**Heurísticas de Nielsen** (consulta la [referencia de puntuación de heurísticas](reference/heuristics-scoring.md)):
Califica cada una de las 10 heurísticas del 0 al 4. Esta puntuación se presentará en el informe final.

Devuelve conclusiones estructuradas que cubran: veredicto de basura de IA, puntuaciones heurísticas, evaluación de carga cognitiva, qué está funcionando (2-3 elementos), problemas prioritarios (3-5 con qué/por qué/corrección), observaciones menores y preguntas provocadoras.

##### Evaluación B: Detección Automatizada

Ejecuta el detector determinista integrado, que marca 25 patrones específicos (indicadores de basura de IA + calidad general del diseño).

**Escaneo por CLI**:
```bash
npx impeccable --json [--fast] [objetivo]
```

- Pasa archivos HTML/JSX/TSX/Vue/Svelte o directorios como `[objetivo]` (cualquier archivo con etiquetas de marcado). No pases archivos únicamente de CSS.
- Para URLs, omite el escaneo por CLI (requiere Puppeteer). Usa la visualización del navegador en su lugar.
- Para directorios grandes (más de 200 archivos analizables), usa `--fast` (solo expresiones regulares, omite jsdom).
- Para más de 500 archivos, limita el alcance o consulta al usuario.
- Código de salida 0 = limpio, 2 = hallazgos detectados.

**Visualización en navegador** (cuando las herramientas de automatización del navegador están disponibles Y el objetivo es una página visible):

La superposición (overlay) es una **ayuda visual para el usuario**. Destaca los problemas directamente en su navegador. NO te desplaces por la página para tomar capturas de pantalla de las superposiciones. En su lugar, lee la salida de la consola para obtener los resultados mediante código.

1. **Inicia el servidor de detección en vivo**:
   ```bash
   npx impeccable live &
   ```
   Anota el puerto impreso en stdout (asignado automáticamente). Usa `--port=PORT` para definir uno fijo.
2. **Crea una nueva pestaña** y navega a la página (usa la URL del servidor de desarrollo para archivos locales, o la URL directa). No reutilices pestañas existentes.
3. **Etiqueta la pestaña** mediante la herramienta de javascript para que el usuario pueda distinguirla:
   ```javascript
   document.title = '[Human] ' + document.title;
   ```
4. **Desplázate al inicio** para asegurarte de que la página esté en la parte superior antes de realizar la inyección.
5. **Inyecta** mediante la herramienta de javascript (reemplaza PORT con el puerto obtenido en el paso 1):
   ```javascript
   const s = document.createElement('script'); s.src = 'http://localhost:PORT/detect.js'; document.head.appendChild(s);
   ```
6. Espera 2-3 segundos para que el detector renderice las superposiciones.
7. **Lee los resultados de la consola** usando la herramienta para leer mensajes de consola con el patrón `impeccable`. El detector registra todos los hallazgos con el prefijo `[impeccable]`. NO te desplaces por la página para tomar capturas de pantalla de las superposiciones.
8. **Limpieza**: Detén el servidor en vivo cuando termines:
   ```bash
   npx impeccable live stop
   ```

Para objetivos con múltiples vistas, inyecta en 3-5 páginas representativas. Si la inyección falla, continúa únicamente con los resultados de la CLI.

Devuelve: hallazgos de la CLI (JSON), hallazgos de la consola del navegador (si aplica) y cualquier falso positivo identificado.

#### Paso 3: Generar Informe Combinado de Crítica

Sintetiza ambas evaluaciones en un único informe. NO te limites a concatenar. Entrelaza los hallazgos señalando dónde coinciden la revisión del LLM y el detector, dónde el detector capturó problemas que el LLM pasó por alto y dónde los hallazgos del detector son falsos positivos.

Estructura tus comentarios como lo haría un director de diseño:

##### Puntuación de Salud del Diseño
> *Consulta la [referencia de puntuación de heurísticas](reference/heuristics-scoring.md)*

Presenta las puntuaciones de las 10 heurísticas de Nielsen en una tabla:

| # | Heurística | Puntuación | Problema Clave |
|---|------------|------------|----------------|
| 1 | Visibilidad del Estado del Sistema | ? | [hallazgo específico o "n/a" si es sólido] |
| 2 | Relación entre el Sistema y el Mundo Real | ? | |
| 3 | Control y Libertad del Usuario | ? | |
| 4 | Consistencia y Estándares | ? | |
| 5 | Prevención de Errores | ? | |
| 6 | Reconocimiento antes que Recuerdo | ? | |
| 7 | Flexibilidad y Eficiencia de Uso | ? | |
| 8 | Estética y Diseño Minimalista | ? | |
| 9 | Recuperación frente a Errores | ? | |
| 10 | Ayuda y Documentación | ? | |
| **Total** | | **??/40** | **[Rango de Calificación]** |

Sé honesto con las puntuaciones. Un 4 significa genuinamente excelente. La mayoría de las interfaces reales obtienen entre 20 y 32 puntos.

##### Veredicto de Antipatrones

**Comienza aquí.** ¿Esto parece generado por IA?

**Evaluación del LLM**: Tu propia valoración sobre los indicadores de basura de IA. Analiza la sensación estética general, la similitud de los diseños, la composición genérica y las oportunidades perdidas para aportar personalidad.

**Escaneo determinista**: Resume lo que encontró el detector automatizado, indicando cantidades y ubicaciones de archivos. Señala cualquier problema adicional que el detector haya identificado y que tú hayas pasado por alto, e indica los falsos positivos.

**Superposiciones visuales** (si se utilizó el navegador): Dile al usuario que las superposiciones ahora son visibles en la pestaña **[Human]** en su navegador, destacando los problemas detectados. Resume la información reportada en la consola.

##### Impresión General
Una breve reacción intuitiva: qué funciona, qué no y cuál es la mayor oportunidad de mejora.

##### Qué está Funcionando
Destaca 2-3 aspectos bien resueltos. Sé específico sobre por qué funcionan.

##### Problemas Prioritarios
Los 3-5 problemas de diseño más importantes, ordenados por relevancia.

Para cada problema, añade una etiqueta de **severidad P0-P3** (consulta las definiciones en la referencia correspondientes):
- **[P?] Qué**: Nombra el problema claramente.
- **Por qué importa**: Cómo perjudica al usuario o afecta a los objetivos.
- **Solución**: Qué hacer al respecto (sé concreto).
- **Comando sugerido**: Qué comando podría resolverlo (tomado de: /adapt, /animate, /audit, /bolder, /clarify, /colorize, /critique, /delight, /distill, /harden, /layout, /optimize, /overdrive, /polish, /quieter, /shape, /typeset).

##### Señales de Alerta de Personas
> *Consulta la [referencia de personas](reference/personas.md)*

Selecciona automáticamente las 2-3 personas más relevantes para este tipo de interfaz (usa la tabla de selección en la referencia). Si el archivo `.github/copilot-instructions.md` contiene una sección `## Contexto de diseño` proveniente de `impeccable teach`, genera también 1-2 personas específicas del proyecto basándote en la información de la audiencia y de la marca.

Para cada persona seleccionada, simula la acción principal del usuario y enumera las señales de alerta específicas detectadas:

**Alex (Usuario Avanzado)**: No se detectaron atajos de teclado. El formulario requiere 8 clics para la acción principal. Onboarding forzado mediante modal. Alto riesgo de abandono.

**Jordan (Primerizo)**: Navegación basada solo en iconos en la barra lateral. Jerga técnica en los mensajes de error ("404 Not Found"). Sin ayuda visible. Abandonará en el paso 2.

Sé específico. Nombra los elementos e interacciones exactos que fallan para cada persona. No escribas descripciones genéricas de las personas; detalla qué se rompió específicamente para ellas.

##### Observaciones Menores
Notas rápidas sobre problemas más pequeños que vale la pena abordar.

##### Preguntas para Considerar
Preguntas provocadoras que podrían inspirar mejores soluciones:
- "¿Qué pasaría si la acción principal fuera más prominente?"
- "¿Es necesario que esto se sienta tan complejo?"
- "¿Cómo se vería una versión con mayor personalidad y seguridad?"

**Recuerda**:
- Sé directo. Los comentarios imprecisos hacen perder el tiempo a todos.
- Sé específico. "El botón de enviar", no "algunos elementos".
- Explica qué está mal Y por qué es importante para los usuarios.
- Ofrece sugerencias concretas, evita frases vagas como "considera explorar...".
- Prioriza sin piedad. Si todo es importante, nada lo es.
- No suavices las críticas. Los desarrolladores necesitan comentarios honestos para entregar un gran diseño.

#### Paso 4: Preguntar al Usuario

**Después de presentar las conclusiones**, realiza preguntas dirigidas basándote en lo que realmente encontraste. pregunta directamente al usuario lo que no puedas deducir. Estas respuestas darán forma al plan de acción.

Haz preguntas similares a estas (adáctalas a los hallazgos reales; NO hagas preguntas genéricas):

1. **Dirección prioritaria**: Basándote en los problemas detectados, pregunta qué categoría le importa más al usuario en este momento. Por ejemplo: "Detecté problemas con la jerarquía visual, el uso de color y el exceso de información. ¿Qué área deberíamos abordar primero?". Ofrece las 2-3 categorías principales de problemas como opciones.

2. **Intención de diseño**: Si la crítica detectó una incoherencia de tono, pregunta si fue intencional. Por ejemplo: "La interfaz se siente fría y corporativa. ¿Es este el tono deseado, o debería sentirse más cálida/atrevida/juguetona?". Ofrece 2-3 direcciones de tono como opciones basadas en lo que resolvería los problemas detectados.

3. **Alcance**: Pregunta cuánto desea abarcar el usuario. Por ejemplo: "Encontré N problemas. ¿Quieres abordarlos todos o enfocarnos en los 3 principales?". Ofrece opciones de alcance como "Solo los 3 principales", "Todos los problemas", "Solo problemas críticos".

4. **Restricciones** (opcional; preguntar solo si es relevante): Si los hallazgos afectan a muchas áreas, pregunta si hay alguna zona intocable. Por ejemplo: "¿Debería mantenerse alguna sección tal como está?". Esto evita que el plan modifique elementos que el usuario da por terminados.

**Reglas para las preguntas**:
- Cada pregunta debe hacer referencia a hallazgos específicos del informe. Nunca hagas preguntas genéricas del tipo "¿quién es tu audiencia?".
- Limítate a un máximo de 2-4 preguntas. Respeta el tiempo del usuario.
- Ofrece opciones concretas, no preguntas abiertas.
- Si las conclusiones son sencillas (por ejemplo, solo 1-2 problemas claros), omite las preguntas y ve directamente al Paso 5.

#### Paso 5: Acciones Recomendadas

**Después de recibir las respuestas del usuario**, presenta un resumen de acciones priorizado que refleje las prioridades y el alcance definidos en el Paso 4.

##### Resumen de Acciones

Enumera los comandos recomendados en orden de prioridad, según las respuestas del usuario:

1. **`/nombre-del-comando`**: Breve descripción de qué corregir (contexto específico basado en los hallazgos de la crítica).
2. **`/nombre-del-comando`**: Breve descripción (contexto específico).
...

**Reglas para las recomendaciones**:
- Recomienda solo comandos de: /adapt, /animate, /audit, /bolder, /clarify, /colorize, /critique, /delight, /distill, /harden, /layout, /optimize, /overdrive, /polish, /quieter, /shape, /typeset.
- Ordena primero según las prioridades indicadas por el usuario, y luego por el impacto.
- La descripción de cada elemento debe aportar suficiente contexto para que el comando sepa en qué concentrarse.
- Asocia cada Problema Prioritario al comando adecuado.
- Omite los comandos que no vayan a solucionar ningún problema detectado.
- Si el usuario eligió un alcance limitado, incluye únicamente los elementos dentro de ese alcance.
- Si el usuario marcó zonas como intocables, excluye los comandos que afectarían a dichas áreas.
- Finaliza con `/polish` como paso final si se recomendaron correcciones.

Después de presentar el resumen, dile al usuario:

> Puedes pedirme que ejecute estos comandos uno por uno, todos a la vez o en el orden que prefieras.
>
> Vuelve a ejecutar `/critique` después de las correcciones para ver cómo mejora tu puntuación.

---

## Comando: /audit

> Ejecuta comprobaciones de calidad técnica en accesibilidad, rendimiento, temas, diseño responsivo y antipatrones. Genera un informe puntuado con niveles de severidad P0-P3 y un plan de acción. Úsalo cuando el usuario solicite una revisión de accesibilidad, auditoría de rendimiento o evaluación de calidad técnica.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

Ejecuta comprobaciones sistemáticas de calidad **técnica** y genera un informe detallado. No corrijas los problemas; regístralos para que otros comandos se encarguen de solucionarlos.

Esta es una auditoría a nivel de código, no una crítica de diseño. Evalúa aquello que sea medible y verificable en la implementación.

### Análisis Diagnóstico

Realiza comprobaciones exhaustivas en 5 dimensiones. Califica cada dimensión del 0 al 4 utilizando los siguientes criterios.

#### 1. Accesibilidad (A11y)

**Puntos a comprobar**:
- **Problemas de contraste**: Proporciones de contraste de texto < 4.5:1 (o 7:1 para AAA).
- **Falta de ARIA**: Elementos interactivos sin los roles, etiquetas o estados adecuados.
- **Navegación por teclado**: Indicadores de enfoque (focus) ausentes, orden de tabulación ilógico, trampas de teclado.
- **HTML semántico**: Jerarquía de encabezados incorrecta, falta de puntos de referencia (landmarks), divs en lugar de botones.
- **Texto alternativo**: Descripciones de imagen ausentes o deficientes.
- **Problemas en formularios**: Campos de entrada sin etiquetas, mensajes de error deficientes, falta de indicadores de campos obligatorios.

**Puntuación 0-4**: 0 = Inaccesible (falla WCAG A), 1 = Deficiencias graves (pocas etiquetas ARIA, sin navegación por teclado), 2 = Parcial (cierto esfuerzo en accesibilidad, deficiencias significativas), 3 = Bueno (se cumple en su mayoría WCAG AA, deficiencias menores), 4 = Excelente (cumple totalmente con WCAG AA, se aproxima a AAA).

#### 2. Rendimiento

**Puntos a comprobar**:
- **Saturación del diseño (Layout thrashing)**: Lectura/escritura de propiedades de diseño en bucles.
- **Animaciones costosas**: Animar propiedades de diseño (width, height, top, left) en lugar de transform/opacity.
- **Falta de optimización**: Imágenes sin carga perezosa (lazy loading), recursos no optimizados, falta de will-change.
- **Tamaño del paquete (Bundle size)**: Importaciones innecesarias, dependencias sin usar.
- **Rendimiento de renderizado**: Re-renders innecesarios, falta de memoización.

**Puntuación 0-4**: 0 = Problemas graves (saturación de diseño, nada optimizado), 1 = Problemas importantes (sin carga perezosa, animaciones costosas), 2 = Parcial (cierta optimización, persisten deficiencias), 3 = Bueno (optimizado en su mayoría, mejoras menores posibles), 4 = Excelente (rápido, ligero y bien optimizado).

#### 3. Temas (Theming)

**Puntos a comprobar**:
- **Colores fijos (Hard-coded)**: Colores que no utilizan tokens de diseño.
- **Modo oscuro roto**: Ausencia de variantes para modo oscuro, bajo contraste en el tema oscuro.
- **Tokens inconsistentes**: Uso de tokens incorrectos, mezcla de tipos de tokens.
- **Problemas al cambiar de tema**: Valores que no se actualizan al cambiar el tema.

**Puntuación 0-4**: 0 = Sin soporte de temas (todo fijo), 1 = Tokens mínimos (la mayoría fijo), 2 = Parcial (existen tokens pero se usan de manera inconsistente), 3 = Bueno (se usan tokens, valores fijos menores), 4 = Excelente (sistema de tokens completo, el modo oscuro funciona perfectamente).

#### 4. Diseño Responsivo

**Puntos a comprobar**:
- **Anchos fijos**: Anchos definidos en el código que rompen el diseño en móviles.
- **Objetivos táctiles**: Elementos interactivos con tamaño inferior a 44x44px.
- **Desplazamiento horizontal**: Desbordamiento de contenido en pantallas estrechas.
- **Escalado de texto**: Diseños que se rompen cuando aumenta el tamaño del texto.
- **Falta de puntos de interrupción (Breakpoints)**: Sin variantes para móviles/tabletas.

**Puntuación 0-4**: 0 = Solo escritorio (se rompe en móviles), 1 = Problemas graves (algunos breakpoints, fallos frecuentes), 2 = Parcial (funciona en móviles, detalles toscos), 3 = Bueno (responsivo, problemas menores de objetivos táctiles o desbordamiento), 4 = Excelente (fluido, todos los viewports, objetivos táctiles correctos).

#### 5. Antipatrones (CRÍTICO)

Comprueba con respecto a TODAS las directrices de **NO** en la sección «Principios base». Busca indicadores de basura de IA ("AI slop") (paleta de colores de IA, texto con degradado, glassmorphic en exceso, métricas hero, cuadrículas de tarjetas repetitivas, fuentes genéricas) y antipatrones de diseño generales (gris sobre color, tarjetas anidadas, aceleración elástica, textos redundantes).

**Puntuación 0-4**: 0 = Galería de basura de IA (5+ indicadores), 1 = Estética de IA muy marcada (3-4 indicadores), 2 = Algunos indicadores (1-2 visibles), 3 = Mayormente limpio (solo problemas sutiles), 4 = Sin indicadores de IA (diseño distintivo e intencional).

### Generar Informe

#### Puntuación de Salud de la Auditoría

| # | Dimensión | Puntuación | Hallazgo Clave |
|---|-----------|------------|----------------|
| 1 | Accesibilidad | ? | [problema de a11y más crítico o "--"] |
| 2 | Rendimiento | ? | |
| 3 | Diseño Responsivo | ? | |
| 4 | Temas | ? | |
| 5 | Antipatrones | ? | |
| **Total** | | **??/20** | **[Rango de Calificación]** |

**Rangos de Calificación**: 18-20 Excelente (pulido menor), 14-17 Bueno (abordar dimensiones débiles), 10-13 Aceptable (se requiere trabajo significativo), 6-9 Deficiente (reforma importante), 0-5 Crítico (problemas fundamentales).

#### Veredicto de Antipatrones
**Comienza aquí.** Aprobado/Fallo: ¿Esto parece generado por IA? Enumera los indicadores específicos. Sé brutalmente honesto.

#### Resumen Ejecutivo
- Puntuación de Salud de la Auditoría: **??/20** ([rango de calificación])
- Total de problemas encontrados (conteo por severidad: P0/P1/P2/P3)
- Los 3-5 problemas más críticos
- Siguientes pasos recomendados

#### Hallazgos Detallados por Severidad

Etiqueta cada problema con la **severidad P0-P3**:
- **P0 Bloqueante**: Impide completar la tarea — corregir inmediatamente.
- **P1 Mayor**: Dificultad significativa o violación de WCAG AA — corregir antes del lanzamiento.
- **P2 Menor**: Molestia, existe una solución alternativa — corregir en la siguiente iteración.
- **P3 Pulido**: Deseable de corregir, sin impacto real para el usuario — corregir si el tiempo lo permite.

Para cada problema, documenta:
- **[P?] Nombre del problema**
- **Ubicación**: Componente, archivo, línea
- **Categoría**: Accesibilidad / Rendimiento / Temas / Responsivo / Antipatrón
- **Impacto**: Cómo afecta a los usuarios
- **WCAG/Estándar**: Qué norma infringe (si aplica)
- **Recomendación**: Cómo solucionarlo
- **Comando sugerido**: Qué comando usar (preferiblemente de: /adapt, /animate, /audit, /bolder, /clarify, /colorize, /critique, /delight, /distill, /harden, /layout, /optimize, /overdrive, /polish, /quieter, /shape, /typeset)

#### Patrones y Problemas Sistémicos

Identifica problemas recurrentes que indiquen deficiencias en el sistema en lugar de errores aislados:
- "Los colores fijos aparecen en más de 15 componentes, se deberían usar tokens de diseño".
- "Los objetivos táctiles son sistemáticamente demasiado pequeños (<44px) en toda la experiencia móvil".

#### Aspectos Positivos

Destaca lo que está funcionando bien — buenas prácticas a mantener y replicar.

### Acciones Recomendadas

Enumera los comandos recomendados en orden de prioridad (P0 primero, luego P1 y P2):

1. **[P?] `/nombre-del-comando`** — Descripción breve (contexto específico a partir de los hallazgos).
2. **[P?] `/nombre-del-comando`** — Descripción breve (contexto específico).

**Reglas**: Recomienda solo comandos que estén en: /adapt, /animate, /audit, /bolder, /clarify, /colorize, /critique, /delight, /distill, /harden, /layout, /optimize, /overdrive, /polish, /quieter, /shape, /typeset. Asocia los hallazgos al comando más adecuado. Finaliza con `/polish` como paso final si se recomendaron correcciones.

Después de presentar el resumen, dile al usuario:

> Puedes pedirme que ejecute estos comandos uno por uno, todos a la vez o en el orden que prefieras.
>
> Vuelve a ejecutar `/audit` después de las correcciones para ver cómo mejora tu puntuación.

**IMPORTANTE**: Sé exhaustivo pero ofrece soluciones viables. Demasiados problemas P3 generan ruido. Concéntrate en lo que realmente importa.

**NUNCA**:
- Reportes problemas sin explicar su impacto (¿por qué es importante esto?).
- Ofrezcas recomendaciones genéricas (sé específico y práctico).
- Olvides mencionar los aspectos positivos (celebra lo que sí funciona).
- Olvides priorizar (no todo puede ser P0).
- Reportes falsos positivos sin verificación.

Recuerda: Eres un auditor de calidad técnica. Documenta sistemáticamente, prioriza sin piedad, cita ubicaciones de código específicas y proporciona rutas claras de mejora.

---

## Comando: /adapt

> Adapta diseños para que funcionen en diferentes tamaños de pantalla, dispositivos, contextos o plataformas. Implementa puntos de interrupción (breakpoints), diseños fluidos y objetivos táctiles. Úsalo cuando el usuario mencione diseño responsivo, diseños móviles, puntos de interrupción, adaptación de viewport o compatibilidad entre dispositivos.

Adapta los diseños existentes para que funcionen de manera efectiva en diferentes contextos: diferentes tamaños de pantalla, dispositivos, plataformas o casos de uso.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: plataformas/dispositivos objetivo y contextos de uso.

---

### Evaluar el Desafío de Adaptación

Comprende qué necesita adaptación y por qué:

1. **Identificar el contexto de origen**:
   - ¿Para qué se diseñó originalmente? (¿Web de escritorio? ¿App móvil?)
   - ¿Qué suposiciones se hicieron? (¿Pantalla grande? ¿Entrada de ratón? ¿Conexión rápida?)
   - ¿Qué funciona bien en el contexto actual?

2. **Comprender el contexto objetivo**:
   - **Dispositivo**: ¿Móvil, tableta, escritorio, TV, reloj, impresión?
   - **Método de entrada**: ¿Táctil, ratón, teclado, voz, gamepad?
   - **Restricciones de pantalla**: ¿Tamaño, resolución, orientación?
   - **Conexión**: ¿Wifi rápido, 3G lento, sin conexión?
   - **Contexto de uso**: ¿En movimiento vs. escritorio, mirada rápida vs. lectura enfocada?
   - **Expectativas del usuario**: ¿Qué esperan los usuarios en esta plataforma?

3. **Identificar los desafíos de adaptación**:
   - ¿Qué no cabrá? (Contenido, navegación, funcionalidades)
   - ¿Qué no funcionará? (Estados hover en pantallas táctiles, objetivos táctiles diminutos)
   - ¿Qué es inapropiado? (Patrones de escritorio en móviles, patrones móviles en escritorio)

**CRÍTICO**: La adaptación no es solo escalar, es repensar la experiencia para el nuevo contexto.

### Planificar la Estrategia de Adaptación

Crea una estrategia adecuada para el contexto:

#### Adaptación Móvil (Escritorio → Móvil)

**Estrategia de Diseño (Layout)**:
- Una sola columna en lugar de varias columnas
- Apilado vertical en lugar de elementos uno al lado del otro
- Componentes de ancho completo en lugar de anchos fijos
- Navegación inferior en lugar de navegación superior o lateral

**Estrategia de Interacción**:
- Objetivos táctiles de 44x44px como mínimo (que no dependan del hover)
- Gestos de deslizamiento (swipe) donde sea apropiado (listas, carruseles)
- Hojas inferiores (bottom sheets) en lugar de menús desplegables
- Diseño enfocado en el pulgar (controles al alcance del pulgar)
- Áreas de toque más grandes con más espaciado

**Estrategia de Contenido**:
- Divulgación progresiva (no muestres todo a la vez)
- Priorizar el contenido principal (contenido secundario en pestañas/acordeones)
- Texto más corto (más conciso)
- Texto más grande (16px mínimo)

**Estrategia de Navegación**:
- Menú de hamburguesa o navegación inferior
- Reducir la complejidad de la navegación
- Cabeceras fijas (sticky) para dar contexto
- Botón de retroceso en el flujo de navegación

#### Adaptación para Tabletas (Enfoque Híbrido)

**Estrategia de Diseño (Layout)**:
- Diseños de dos columnas (no de una ni de tres columnas)
- Paneles laterales para contenido secundario
- Vistas maestro-detalle (lista + detalle)
- Adaptable según la orientación (vertical vs. horizontal)

**Estrategia de Interacción**:
- Soporte tanto para tacto como para puntero
- Objetivos táctiles de 44x44px pero permitiendo diseños más densos que en el teléfono
- Cajones de navegación lateral
- Formularios de varias columnas donde sea apropiado

#### Adaptación para Escritorio (Móvil → Escritorio)

**Estrategia de Diseño (Layout)**:
- Diseños de varias columnas (usa el espacio horizontal)
- Navegación lateral siempre visible
- Múltiples paneles de información simultáneos
- Anchos fijos con restricciones de ancho máximo (no estirar a 4K)

**Estrategia de Interacción**:
- Estados hover para información adicional
- Atajos de teclado
- Menús contextuales con clic derecho
- Arrastrar y soltar donde sea útil
- Selección múltiple con Shift/Cmd

**Estrategia de Contenido**:
- Mostrar más información por adelantado (menos divulgación progresiva)
- Tablas de datos con muchas columnas
- Visualizaciones más ricas
- Descripciones más detalladas

#### Adaptación para Impresión (Pantalla → Impresión)

**Estrategia de Diseño (Layout)**:
- Saltos de página en puntos lógicos
- Eliminar navegación, pie de página y elementos interactivos
- Blanco y negro (o color limitado)
- Márgenes adecuados para la encuadernación

**Estrategia de Contenido**:
- Expandir el contenido abreviado (mostrar URLs completas, secciones ocultas)
- Añadir números de página, encabezados y pies de página
- Incluir metadatos (fecha de impresión, título de la página)
- Convertir gráficos a versiones aptas para impresión

#### Adaptación para Correo Electrónico (Web → Email)

**Estrategia de Diseño (Layout)**:
- Ancho estrecho (600px máx.)
- Una sola columna
- CSS integrado en línea (sin hojas de estilo externas)
- Diseños basados en tablas (para compatibilidad con clientes de correo)

**Estrategia de Interacción**:
- Llamados a la acción (CTAs) grandes y obvios (botones, no enlaces de texto)
- Sin estados hover (no son confiables)
- Enlaces profundos a la aplicación web para interacciones complejas

### Implementar Adaptaciones

Aplica los cambios de manera sistemática:

#### Puntos de Interrupción Responsivos (Breakpoints)

Elige breakpoints adecuados:
- Móvil: 320px-767px
- Tableta: 768px-1023px
- Escritorio: 1024px+
- O breakpoints basados en el contenido (donde el diseño se rompa)

#### Técnicas de Adaptación de Diseño

- **CSS Grid/Flexbox**: Reorganiza los diseños automáticamente
- **Container Queries**: Se adaptan según el contenedor, no el viewport
- **`clamp()`**: Tamaño fluido entre un mínimo y un máximo
- **Media queries**: Diferentes estilos para diferentes contextos
- **Propiedades de visualización**: Muestra/oculta elementos por contexto

#### Adaptación Táctil

- Aumenta el tamaño de los objetivos táctiles (mínimo 44x44px)
- Añade más espaciado entre elementos interactivos
- Elimina interacciones que dependan del hover
- Añade retroalimentación táctil (efectos de ondas, resaltados)
- Considera las zonas del pulgar (es más fácil llegar al final que al principio de la pantalla)

#### Adaptación de Contenido

- Usa `display: none` con moderación (sigue descargándose)
- Mejora progresiva (contenido principal primero, mejoras en pantallas más grandes)
- Carga perezosa (lazy loading) para contenido fuera de pantalla
- Imágenes responsivas (`srcset`, elemento `picture`)

#### Adaptación de Navegación

- Transforma la navegación compleja en menú de hamburguesa/cajón en móvil
- Barra de navegación inferior para aplicaciones móviles
- Navegación lateral persistente en escritorio
- Migas de pan (breadcrumbs) en pantallas pequeñas para dar contexto

**IMPORTANTE**: Realiza pruebas en dispositivos reales, no solo en las herramientas de desarrollo del navegador. La emulación de dispositivos es útil pero no es perfecta.

**NUNCA**:
- Ocultes funcionalidad principal en móvil (si es importante, haz que funcione)
- Asumas que escritorio = dispositivo potente (considera la accesibilidad, máquinas antiguas)
- Uses una arquitectura de información diferente entre contextos (confunde al usuario)
- Rompas las expectativas del usuario para la plataforma (los usuarios de móviles esperan patrones móviles)
- Olvides la orientación horizontal en móviles/tabletas
- Uses breakpoints genéricos a ciegas (usa breakpoints basados en el contenido)
- Ignores el tacto en escritorio (muchos dispositivos de escritorio tienen pantallas táctiles)

### Verificar Adaptaciones

Prueba minuciosamente en todos los contextos:

- **Dispositivos reales**: Prueba en teléfonos, tabletas y computadoras reales
- **Diferentes orientaciones**: Vertical y horizontal
- **Diferentes navegadores**: Safari, Chrome, Firefox, Edge
- **Diferentes sistemas operativos**: iOS, Android, Windows, macOS
- **Diferentes métodos de entrada**: Tacto, ratón, teclado
- **Casos extremos**: Pantallas muy pequeñas (320px), pantallas muy grandes (4K)
- **Conexiones lentas**: Prueba en una red con velocidad limitada

Recuerda: Eres un experto en diseño multiplataforma. Crea experiencias que se sientan nativas en cada contexto manteniendo la consistencia de la marca y la funcionalidad. Adapta intencionadamente, prueba minuciosamente.

---

## Comando: /animate

> Revisa una funcionalidad y mejórala con animaciones intencionadas, microinteracciones y efectos de movimiento que mejoren la usabilidad y el deleite. Úsalo cuando el usuario mencione agregar animación, transiciones, microinteracciones, diseño de movimiento, efectos hover o hacer que la interfaz se sienta más viva.

Analiza una funcionalidad y añade estratégicamente animaciones y microinteracciones que mejoren la comprensión, proporcionen retroalimentación (feedback) y generen deleite.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: restricciones de rendimiento.

---

### Evaluar Oportunidades de Animación

Analiza dónde el movimiento mejoraría la experiencia:

1. **Identificar áreas estáticas**:
   - **Falta de retroalimentación**: Acciones sin confirmación visual (clics en botones, envíos de formularios, etc.).
   - **Transiciones bruscas**: Cambios de estado instantáneos que se sienten abruptos (mostrar/ocultar, cargas de página, cambios de ruta).
   - **Relaciones poco claras**: Relaciones espaciales o jerárquicas que no resultan obvias.
   - **Falta de deleite**: Interacciones funcionales pero que no generan ninguna emoción positiva.
   - **Falta de orientación**: Oportunidades para dirigir la atención o explicar el comportamiento de la interfaz.

2. **Comprender el contexto**:
   - ¿Cuál es la personalidad? (¿Juguetona vs. seria, enérgica vs. tranquila?)
   - ¿Cuál es el presupuesto de rendimiento? (¿Móvil primero? ¿Página compleja?)
   - ¿Quién es la audiencia? (¿Usuarios sensibles al movimiento? ¿Usuarios expertos que buscan velocidad?)
   - ¿Qué es lo más importante? (¿Una sola animación principal de alto impacto vs. muchas microinteracciones?)

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: Respeta `prefers-reduced-motion`. Proporciona siempre alternativas no animadas para los usuarios que las necesiten.

### Planificar la Estrategia de Animación

Crea un plan de animación con un propósito claro:

- **Momento estrella (Hero moment)**: ¿Cuál es la animación distintiva del proyecto? (¿Carga de página? ¿Sección hero? ¿Interacción clave?)
- **Capa de retroalimentación**: ¿Qué interacciones necesitan confirmación visual?
- **Capa de transición**: ¿Qué cambios de estado necesitan suavizarse?
- **Capa de deleite**: ¿Dónde podemos sorprender y deleitar al usuario?

**IMPORTANTE**: Una sola experiencia bien coordinada supera a muchas animaciones dispersas por todas partes. Concéntrate en momentos de alto impacto.

### Implementar Animaciones

Añade movimiento de manera sistemática a través de estas categorías:

#### Animaciones de Entrada

- **Coreografía de carga de página**: Escalona la revelación de elementos (retrasos de 100-150ms), combinando opacidad (fade) y deslizamiento (slide).
- **Sección Hero**: Entrada dramática para el contenido principal (escala, paralaje o efectos creativos).
- **Revelaciones de contenido**: Animaciones activadas por el desplazamiento (scroll) utilizando Intersection Observer.
- **Entrada de modales/cajones**: Deslizamiento suave + desvanecimiento, desvanecimiento del fondo (backdrop) y gestión del enfoque del teclado.

#### Microinteracciones

- **Retroalimentación en botones**:
  - Hover: Escala sutil (1.02-1.05), cambio de color, aumento de sombra.
  - Clic: Reducción rápida de escala seguida de un retorno (0.95 → 1), efecto de onda (ripple).
  - Carga: Estado de spinner o pulso.
- **Interacciones en formularios**:
  - Enfoque de campos (focus): Transición de color del borde, escala ligera o brillo.
  - Validación: Sacudida (shake) en caso de error, marca de verificación en caso de éxito, transiciones de color suaves.
- **Interruptores (Toggles)**: Deslizamiento suave + transición de color (200-300ms).
- **Casillas de verificación/botones de radio**: Animación de la marca de verificación, efecto de onda.
- **Me gusta/favorito**: Escala + rotación, efectos de partículas, transición de color.

#### Transiciones de Estado

- **Mostrar/ocultar**: Opacidad + deslizamiento (nunca instantáneo), tiempos adecuados (200-300ms).
- **Expandir/colapsar**: Transición de altura con manejo de desbordamiento (overflow), rotación de iconos.
- **Estados de carga**: Desvanecimientos en pantallas de esqueleto (skeleton screens), animaciones de spinner, barras de progreso.
- **Éxito/error**: Transiciones de color, animaciones de iconos, pulsos suaves de escala.
- **Activar/desactivar**: Transiciones de opacidad, cambios en el cursor.

#### Navegación y Flujo

- **Transiciones de página**: Desvanecimiento cruzado entre rutas, transiciones de elementos compartidos.
- **Cambio de pestañas**: Indicador deslizante, desvanecimiento/deslizamiento del contenido.
- **Carrusel/deslizador**: Transformaciones suaves, puntos de ajuste (snap points), inercia de movimiento.
- **Efectos de scroll**: Capas de paralaje, cabeceras fijas con cambios de estado, indicadores de progreso de lectura.

#### Retroalimentación y Orientación

- **Pistas en hover**: Desvanecimiento de tooltips, cambios en el cursor, resaltado de elementos.
- **Arrastrar y soltar**: Efecto de elevación (sombra + escala), resaltado de zonas de caída, reposicionamiento suave.
- **Copiar/pegar**: Destello breve de resaltado al pegar, confirmación de "copiado".
- **Flujo de enfoque**: Ruta resaltada a través de un formulario o flujo de trabajo.

#### Momentos de Deleite

- **Estados vacíos**: Animaciones flotantes sutiles en las ilustraciones.
- **Acciones completadas**: Confeti, florituras en la marca de verificación, celebraciones de éxito.
- **Easter eggs (secretos)**: Interacciones ocultas para que el usuario las descubra.
- **Animaciones contextuales**: Efectos climáticos, temas según la hora del día, toques estacionales.

### Implementación Técnica

Usa las técnicas adecuadas para cada animación:

#### Tiempos y Aceleración (Easing)

**Duraciones según el propósito:**
- **100-150ms**: Retroalimentación instantánea (pulsación de botón, interruptor).
- **200-300ms**: Cambios de estado (hover, apertura de menú).
- **300-500ms**: Cambios de diseño/layout (acordeón, modal).
- **500-800ms**: Animaciones de entrada (carga de página).

**Curvas de aceleración (usa estas, evita los valores por defecto de CSS):**
```css
/* Recomendado - desaceleración natural */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);    /* Suave, refinado */
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);   /* Un poco más dinámico */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);     /* Seguro, decisivo */

/* EVITAR - se sienten anticuadas y de mal gusto */
/* bounce: cubic-bezier(0.34, 1.56, 0.64, 1); */
/* elastic: cubic-bezier(0.68, -0.6, 0.32, 1.6); */
```

**Las animaciones de salida son más rápidas que las de entrada.** Usa aproximadamente el 75% de la duración de entrada.

#### Animaciones CSS
```css
/* Preferible para animaciones simples y declarativas */
- Transiciones para cambios de estado
- @keyframes para secuencias complejas
- Solo transform + opacity (aceleradas por GPU)
```

#### Animación con JavaScript
```javascript
/* Úsala para animaciones complejas e interactivas */
- Web Animations API para control programático
- Framer Motion para React
- GSAP para secuencias complejas
```

#### Rendimiento

- **Aceleración por GPU**: Usa `transform` y `opacity`, evita animar propiedades de diseño que provoquen reflow.
- **will-change**: Añádelo con moderación solo para animaciones costosas conocidas.
- **Reducir repintado**: Minimiza los repintados del navegador, usa `contain` donde sea apropiado.
- **Monitorear FPS**: Asegura 60fps constantes en los dispositivos objetivo.

#### Accesibilidad
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**NUNCA**:
- Uses curvas de aceleración bounce (rebote) o elastic (elástica); se sienten anticuadas y distraen del contenido.
- Animes propiedades de diseño (width, height, top, left); usa transform en su lugar.
- Uses duraciones superiores a 500ms para la retroalimentación; hace que la UI se sienta lenta.
- Animes sin un propósito claro; cada movimiento debe tener una razón.
- Ignores `prefers-reduced-motion`; esto es una violación de accesibilidad.
- Animes todo; la fatiga de animación hace que la interfaz sea agotadora.
- Bloquees la interacción del usuario durante las animaciones a menos que sea estrictamente necesario.

### Verificar Calidad

Prueba minuciosamente las animaciones:

- **Suave a 60fps**: Sin tirones (jank) en los dispositivos objetivo.
- **Se siente natural**: Las curvas de aceleración se sienten orgánicas, no robóticas.
- **Tiempos adecuados**: Ni demasiado rápidas (bruscas) ni demasiado lentas (pesadas).
- **Soporte de reducción de movimiento**: Las animaciones se desactivan o simplifican correctamente.
- **Sin bloqueos**: Los usuarios pueden interactuar durante o después de las animaciones.
- **Aporta valor**: Hace que la interfaz sea más clara o más agradable.

Recuerda: El movimiento debe mejorar la comprensión y dar retroalimentación, no ser solo un adorno. Anima con propósito, respeta el rendimiento y ten siempre presente la accesibilidad. La gran animación es casi invisible: simplemente hace que todo se sienta correcto.

---

## Comando: /bolder

> Amplifica diseños conservadores o aburridos para hacerlos más interesantes y estimulantes visualmente. Aumenta el impacto manteniendo la usabilidad. Úsalo cuando el usuario comente que el diseño se ve insípido, genérico, demasiado seguro, carece de personalidad o si desea más carácter e impacto visual.

Incrementa el impacto visual y la personalidad en diseños que resultan demasiado seguros, genéricos o visualmente planos, creando experiencias más atractivas y memorables.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

### Evaluar el Estado Actual

Analiza qué hace que el diseño se sienta demasiado seguro o aburrido:

1. **Identificar fuentes de debilidad**:
   - **Elecciones genéricas**: Fuentes del sistema, colores básicos, diseños estándar.
   - **Escala tímida**: Todo es de tamaño mediano sin ningún dramatismo.
   - **Bajo contraste**: Todo tiene un peso visual similar.
   - **Estático**: Sin movimiento, sin energía, sin vida.
   - **Predecible**: Patrones estándar sin sorpresas.
   - **Jerarquía plana**: Nada destaca ni capta la atención.

2. **Comprender el contexto**:
   - ¿Cuál es la personalidad de la marca? (¿Hasta dónde podemos llegar?)
   - ¿Cuál es el propósito? (El marketing puede ser más atrevido que un panel financiero).
   - ¿Quién es la audiencia? (¿Qué conectará con ellos?)
   - ¿Cuáles son las restricciones? (Guías de marca, accesibilidad, rendimiento).

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: "Bolder" (más atrevido) no significa caótico ni estridente. Significa distintivo, memorable y seguro. Piensa en dramatismo intencional, no en caos aleatorio.

**ADVERTENCIA - LA TRAMPA DE LA BASURA DE IA ("AI SLOP")**: Al intentar hacer las cosas "más atrevidas", la IA recurre por defecto a los mismos trucos gastados: degradados cian/púrpura, glassmorphism, acentos de neón sobre fondos oscuros, texto con degradado en las métricas. Esto es lo OPUESTO a ser atrevido; es genérico. Revisa TODAS las directrices de **NO** en la sección «Principios base» antes de continuar. Atrevido significa distintivo, no "más efectos".

### Planificar la Amplificación

Crea una estrategia para aumentar el impacto manteniendo la coherencia:

- **Punto focal**: ¿Cuál debería ser el momento estrella (hero moment)? (Elige UNO, hazlo increíble).
- **Dirección de personalidad**: ¿Caos maximalista? ¿Dramatismo elegante? ¿Energía juguetona? ¿Oscuro y misterioso? Elige un camino.
- **Presupuesto de riesgo**: ¿Qué tan experimentales podemos ser? Desafía los límites dentro de las restricciones.
- **Amplificación de jerarquía**: Haz que lo grande sea MÁS GRANDE y lo pequeño, más pequeño (aumenta el contraste).

**IMPORTANTE**: El diseño atrevido debe seguir siendo usable. El impacto sin funcionalidad es solo adorno.

### Amplificar el Diseño

Incrementa el impacto sistemáticamente a través de estas dimensiones:

#### Amplificación Tipográfica
- **Reemplazar fuentes genéricas**: Cambia las fuentes del sistema por opciones distintivas (consulta la sección «Principios base» para inspirarte).
- **Escala extrema**: Crea saltos de tamaño dramáticos (diferencias de 3x-5x, no de 1.5x).
- **Contraste de peso**: Combina pesos de 900 con pesos de 200, no de 600 con 400.
- **Elecciones inesperadas**: Fuentes variables, fuentes display para titulares, anchos condensados/expandidos, tipografía mono como acento intencional (no como un valor predeterminado perezoso de "herramienta de desarrollo").

#### Intensificación del Color
- **Aumentar la saturación**: Cambia hacia colores más vibrantes y enérgicos (pero sin llegar a neón).
- **Paleta atrevida**: Introduce combinaciones de colores inesperadas (evita la basura de IA de degradados púrpura-azul).
- **Estrategia de color dominante**: Permite que un solo color atrevido domine el 60% del diseño.
- **Acentos definidos**: Colores de acento de alto contraste que destaquen.
- **Neutros teñidos**: Reemplaza los grises puros por grises teñidos que armonicen con tu paleta.
- **Degradados ricos**: Degradados intencionales de varios pasos (no el clásico púrpura a azul genérico).

#### Dramatismo Espacial
- **Saltos de escala extremos**: Haz que los elementos importantes sean de 3 a 5 veces más grandes que su entorno.
- **Romper la cuadrícula**: Deja que los elementos hero escapen de sus contenedores y crucen límites.
- **Diseños asimétricos**: Reemplaza los diseños centrados y equilibrados por una asimetría llena de tensión.
- **Espacio generoso**: Usa el espacio en blanco de forma dramática (huecos de 100-200px, no de 20-40px).
- **Superposición**: Superpone elementos de manera intencional para crear profundidad.

#### Efectos Visuales
- **Sombras dramáticas**: Sombras grandes y suaves para dar elevación (pero no sombras paralelas genéricas en rectángulos redondeados).
- **Tratamientos de fondo**: Patrones de malla (mesh), texturas de ruido, patrones geométricos, degradados intencionales (no púrpura a azul).
- **Textura y profundidad**: Grano, semitono (halftone), bitono (duotone), elementos en capas (NO uses glassmorphism, es basura de IA sobreutilizada).
- **Bordes y marcos**: Bordes gruesos, marcos decorativos, formas personalizadas (no rectángulos redondeados con un borde de color en un solo lado).
- **Elementos personalizados**: Detalles ilustrativos, iconos personalizados, detalles decorativos que refuercen la marca.

#### Movimiento y Animación
- **Coreografía de entrada**: Animaciones de carga de página escalonadas y dramáticas con retrasos de 50-100ms.
- **Efectos de scroll**: Paralaje, animaciones de revelación, secuencias activadas por el desplazamiento.
- **Microinteracciones**: Efectos de hover satisfactorios, retroalimentación de clic, cambios de estado.
- **Transiciones**: Transiciones suaves y notorias usando ease-out-quart/quint/expo (no uses bounce o elastic, ya que abaratan el efecto).

#### Atrevimiento en la Composición
- **Momentos Hero**: Crea puntos focales claros con tratamientos dramáticos.
- **Flujos diagonales**: Escapa de la rigidez horizontal/vertical con disposiciones diagonales.
- **Elementos a sangre (full-bleed)**: Usa todo el ancho/alto del viewport para lograr mayor impacto.
- **Proporciones inesperadas**: ¿Proporción áurea? Olvídala. Prueba con divisiones de 70/30 u 80/20.

**NUNCA**:
- Añas efectos al azar sin un propósito (caos ≠ atrevido).
- Sacrifiques la legibilidad en favor de la estética (el texto de cuerpo debe ser legible).
- Hagas todo atrevido (entonces nada destacará; se necesita contraste).
- Ignores la accesibilidad (el diseño atrevido debe seguir cumpliendo con las normas WCAG).
- Abrumes con movimiento (la fatiga de animación es real).
- Copies estéticas de moda a ciegas (atrevido significa distintivo, no derivado).

### Verificar Calidad

Asegúrate de que la amplificación mantenga la usabilidad y la coherencia:

- **NO es basura de IA**: ¿Se parece a cualquier otro diseño "atrevido" generado por IA? Si es así, empieza de nuevo.
- **Sigue siendo funcional**: ¿Pueden los usuarios realizar tareas sin distracciones?
- **Coherente**: ¿Se siente todo intencional y unificado?
- **Memorable**: ¿Recordarán los usuarios esta experiencia?
- **Rendimiento**: ¿Se ejecutan todos estos efectos de manera fluida?
- **Accesible**: ¿Sigue cumpliendo con los estándares de accesibilidad?

**La prueba**: Si le mostraras esto a alguien y le dijeras "la IA hizo esto más atrevido", ¿lo creería de inmediato? Si es así, has fallado. Atrevido significa distintivo, no "más efectos de IA".

Recuerda: El diseño atrevido es un diseño seguro de sí mismo. Asume riesgos, define posturas y crea experiencias memorables. Pero lo atrevido sin estrategia es solo ruido. Sé intencional, sé dramático, sé inolvidable.

---

## Comando: /quieter

> Atenúa diseños visualmente agresivos o sobreestimulantes, reduciendo la intensidad pero preservando la calidad. Úsalo cuando el usuario comente que el diseño es demasiado atrevido, ruidoso, abrumador, agresivo o estridente, o cuando busque una estética más tranquila y refinada.

Reduce la intensidad visual en diseños que resultan demasiado atrevidos, agresivos o sobreestimulantes, logrando una estética más refinada y accesible sin perder efectividad.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

### Evaluar el Estado Actual

Analiza qué hace que el diseño se sienta demasiado intenso:

1. **Identificar fuentes de intensidad**:
   - **Saturación de color**: Colores excesivamente brillantes o saturados.
   - **Contraste extremo**: Demasiadas yuxtaposiciones de alto contraste.
   - **Peso visual**: Exceso de elementos gruesos o pesados compitiendo entre sí.
   - **Exceso de animación**: Demasiado movimiento o efectos excesivamente dramáticos.
   - **Complejidad**: Demasiados elementos visuales, patrones o decoraciones.
   - **Escala**: Todo es grande y ruidoso, sin jerarquía clara.

2. **Comprender el contexto**:
   - ¿Cuál es el propósito? (Marketing frente a herramienta técnica o experiencia de lectura).
   - ¿Quién es la audiencia? (Algunos contextos necesitan transmitir energía).
   - ¿Qué está funcionando? (Conserva las buenas ideas).
   - ¿Cuál es el mensaje principal? (Preserva lo que verdaderamente importa).

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: "Quieter" (más tranquilo) no significa aburrido o genérico. Significa refinado, sofisticado y agradable a la vista. Piensa en lujo, no en pereza.

### Planificar el Refinamiento

Crea una estrategia para reducir la intensidad manteniendo el impacto:

- **Enfoque de color**: ¿Desaturar o cambiar hacia tonos más sofisticados?
- **Enfoque de jerarquía**: ¿Qué elementos deben seguir siendo llamativos (muy pocos) y cuáles deben pasar a segundo plano?
- **Enfoque de simplificación**: ¿Qué se puede eliminar por completo?
- **Enfoque de sofisticación**: ¿Cómo podemos transmitir calidad a través de la moderación?

**IMPORTANTE**: Lograr un gran diseño tranquilo es más difícil que lograr un diseño llamativo. La sutileza requiere precisión.

### Refinar el Diseño

Reduce la intensidad sistemáticamente a través de estas dimensiones:

#### Refinamiento del Color
- **Reducir saturación**: Pasa de colores totalmente saturados a una saturación del 70-85%.
- **Suavizar la paleta**: Reemplaza colores brillantes por tonos apagados y sofisticados.
- **Reducir variedad de color**: Usa menos colores y con mayor intención.
- **Dominancia neutra**: Deja que los tonos neutros hagan la mayor parte del trabajo, usando el color solo como acento (regla del 10%).
- **Contrastes más suaves**: Alto contraste solo donde sea estrictamente necesario.
- **Grises teñidos**: Usa grises teñidos de cálido o frío en lugar de gris puro; aporta sofisticación sin resultar llamativo.
- **Nunca gris sobre color**: Si tienes texto gris sobre un fondo de color, usa un tono más oscuro de ese color o transparencia en su lugar.

#### Reducción del Peso Visual
- **Tipografía**: Reduce los pesos de las fuentes (900 → 600, 700 → 500), disminuye el tamaño donde sea adecuado.
- **Jerarquía a través de la sutileza**: Usa el peso, el tamaño y el espacio en lugar de recurrir al color y a los elementos gruesos.
- **Espacio en blanco**: Aumenta el espacio para respirar, reduce la densidad.
- **Bordes y líneas**: Reduce el grosor, disminuye la opacidad o elimínalos por completo.

#### Simplificación
- **Eliminar elementos decorativos**: Degradados, sombras, patrones o texturas que no cumplan un propósito claro.
- **Simplificar formas**: Reduce las esquinas redondeadas extremas, simplifica las formas personalizadas.
- **Reducir capas**: Aplana la jerarquía visual donde sea posible.
- **Limpiar efectos**: Reduce o elimina efectos de desenfoque (blur), brillos o sombras múltiples.

#### Reducción del Movimiento
- **Reducir intensidad de animación**: Distancias más cortas (10-20px en lugar de 40px), suavizados más sutiles.
- **Eliminar animaciones decorativas**: Conserva el movimiento funcional, elimina adornos.
- **Microinteracciones sutiles**: Reemplaza efectos dramáticos por retroalimentación suave.
- **Suavizado (Easing) refinado**: Usa ease-out-quart para lograr un movimiento suave y discreto; nunca uses rebotes (bounce) o efectos elásticos.
- **Elimina animaciones por completo** si no cumplen un propósito claro.

#### Refinamiento de la Composición
- **Reducir saltos de escala**: Menor diferencia de tamaño entre elementos para lograr una sensación más calmada.
- **Alinear a la cuadrícula**: Devuelve los elementos desalineados a una alineación sistemática.
- **Espaciado homogéneo**: Reemplaza las variaciones extremas de espaciado por un ritmo consistente.

**NUNCA**:
- Hagas que todo tenga el mismo tamaño o peso (la jerarquía sigue importando).
- Elimines todo el color (tranquilo ≠ escala de grises).
- Elimines toda la personalidad (mantén el carácter a través del refinamiento).
- Sacrifiques la usabilidad por la estética (los elementos funcionales siguen necesitando indicaciones claras).
- Hagas todo pequeño y ligero (se necesitan algunos puntos de anclaje visual).

### Verificar Calidad

Asegúrate de que el refinamiento mantiene la calidad:

- **Sigue siendo funcional**: ¿Pueden los usuarios seguir realizando tareas fácilmente?
- **Sigue siendo distintivo**: ¿Conserva el carácter del diseño o se ha vuelto genérico?
- **Mejor lectura**: ¿Es el texto más fácil de leer durante periodos prolongados?
- **Sofisticación**: ¿Se siente más premium y de alta calidad?

Recuerda: El diseño tranquilo es un diseño seguro de sí mismo. No necesita gritar. Menos es más, pero menos también es más difícil. Refina con precisión y mantén la intencionalidad.

---

## Comando: /colorize

> Añade color estratégico a funcionalidades que resultan demasiado monocromáticas o carecen de interés visual, logrando interfaces más atractivas y expresivas. Úsalo cuando el usuario comente que el diseño se ve gris, aburrido, falto de calidez, que necesita más color o que requiere una paleta más vibrante o expresiva.

Introduce color de manera estratégica en diseños que resultan demasiado monocromáticos, grises o que carecen de calidez visual y personalidad.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: colores de marca existentes.

---

### Evaluar Oportunidades de Color

Analiza el estado actual e identifica oportunidades:

1. **Comprender el estado actual**:
   - **Ausencia de color**: ¿Escala de grises pura? ¿Neutros limitados? ¿Un solo acento tímido?
   - **Oportunidades perdidas**: ¿Dónde podría el color aportar significado, jerarquía o deleite?
   - **Contexto**: ¿Qué es apropiado para este sector y esta audiencia?
   - **Marca**: ¿Existen colores de marca que debamos utilizar?

2. **Identificar dónde aporta valor el color**:
   - **Significado semántico**: Éxito (verde), error (rojo), advertencia (amarillo/naranja), información (azul).
   - **Jerarquía**: Atraer la atención hacia los elementos importantes.
   - **Categorización**: Diferenciar secciones, tipos o estados.
   - **Tono emocional**: Calidez, energía, confianza, creatividad.
   - **Orientación espacial**: Ayudar a los usuarios a navegar y comprender la estructura.
   - **Deleite**: Momentos de interés visual y personalidad.

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: Más color ≠ mejor. El color estratégico supera a un arcoíris descontrolado en cualquier situación. Cada color debe tener un propósito.

### Planificar la Estrategia de Color

Crea un plan intencional para la introducción de color:

- **Paleta de colores**: ¿Qué colores coinciden con la marca y el contexto? (Elige un máximo de 2 a 4 colores más allá de los neutros).
- **Color dominante**: ¿Qué color representará el 60% de los elementos coloreados?
- **Colores de acento**: ¿Qué colores aportarán contraste y zonas destacadas? (30% y 10%).
- **Estrategia de aplicación**: ¿Dónde aparecerá cada color y por qué?

**IMPORTANTE**: El color debe mejorar la jerarquía y el significado, no generar caos. Menos es más cuando lo que se destaca importa de verdad.

### Introducir Color de Manera Estratégica

Añade color sistemáticamente a través de estas dimensiones:

#### Color Semántico
- **Indicadores de estado**:
  - Éxito: Tonos verdes (esmeralda, bosque, menta).
  - Error: Tonos rojos/rosas (rosa, carmesí, coral).
  - Advertencia: Tonos naranja/ámbar.
  - Información: Tonos azules (cielo, océano, índigo).
  - Neutro: Gris/pizarra para estados inactivos.

- **Etiquetas de estado (Badges)**: Fondos o bordes coloreados para indicar estados (activo, pendiente, completado, etc.).
- **Indicadores de progreso**: Barras, anillos o gráficos coloreados que muestran el nivel de finalización o salud de un proceso.

#### Aplicación de Colores de Acento
- **Acciones principales**: Colorea los botones o CTAs más importantes.
- **Enlaces**: Añade color al texto en el que se puede hacer clic (manteniendo la accesibilidad).
- **Iconos**: Colorea iconos clave para facilitar su reconocimiento y aportar personalidad.
- **Encabezados/títulos**: Añade color a los encabezados de sección o a etiquetas clave.
- **Estados hover**: Introduce color al interactuar con los elementos.

#### Fondos y Superficies
- **Fondos teñidos**: Reemplaza el gris puro (`#f5f5f5`) por neutros cálidos (`oklch(97% 0.01 60)`) o tintes fríos (`oklch(97% 0.01 250)`).
- **Secciones coloreadas**: Usa colores de fondo sutiles para separar diferentes áreas.
- **Fondos degradados**: Añade profundidad con degradados sutiles e intencionales (evitando el típico degradado púrpura-azul).
- **Tarjetas y superficies**: Tiñe ligeramente las tarjetas o superficies para aportar calidez.

**Usa OKLCH para definir el color**: Es un espacio de color perceptualmente uniforme, lo que significa que pasos de igual valor en luminosidad *se verán* iguales. Excelente para generar escalas armoniosas.

#### Visualización de Datos
- **Gráficos**: Usa color para codificar categorías o valores.
- **Mapas de calor**: La intensidad del color muestra la densidad o la importancia.
- **Comparativas**: Codificación por colores para diferentes conjuntos de datos o periodos de tiempo.

#### Bordes y Detalles de Acento
- **Bordes de acento**: Añade bordes coloreados (izquierdos/superiores) en tarjetas o secciones.
- **Subrayados**: Subrayados de color para dar énfasis o indicar estados activos.
- **Divisores**: Divisores sutiles de color en lugar de líneas grises.
- **Anillos de enfoque (Focus)**: Indicadores de enfoque coloreados que coincidan con la marca.

#### Color en Tipografía
- **Encabezados coloreados**: Usa los colores de la marca para los encabezados de sección (manteniendo el contraste).
- **Texto resaltado**: Color para dar énfasis o indicar categorías.
- **Etiquetas e identificadores**: Pequeñas etiquetas de color para metadatos o categorías.

#### Elementos Decorativos
- **Ilustraciones**: Añade ilustraciones o iconos coloreados.
- **Formas**: Formas geométricas en los colores de la marca como elementos de fondo.
- **Degradados**: Superposiciones de degradados coloridos o fondos de tipo malla (mesh).
- **Formas orgánicas (Blobs)**: Formas de color suave para aportar interés visual.

### Equilibrio y Refinamiento

Asegúrate de que la adición de color mejore la experiencia en lugar de saturar:

#### Mantener la Jerarquía
- **Color dominante** (60%): El color principal de la marca o el acento más utilizado.
- **Color secundario** (30%): Color de apoyo para aportar variedad.
- **Color de acento** (10%): Alto contraste para momentos clave.
- **Neutros** (el resto): Gris/negro/blanco para dar estructura.

#### Accesibilidad
- **Proporciones de contraste**: Garantiza el cumplimiento de las WCAG (4.5:1 para texto, 3:1 para componentes de interfaz).
- **No dependas solo del color**: Usa iconos, etiquetas o patrones junto al color.
- **Prueba para daltonismo**: Verifica que las combinaciones de rojo/verde funcionen para todos los usuarios.

#### Cohesión
- **Paleta consistente**: Usa colores de la paleta definida, evita elecciones arbitrarias.
- **Aplicación sistemática**: Mismos significados de color en todo el sitio (el verde siempre = éxito).
- **Consistencia de temperatura**: Las paletas cálidas deben mantenerse cálidas; las frías, frías.

**NUNCA**:
- Uses todos los colores del arcoíris (elige de 2 a 4 colores más allá de los neutros).
- Apliques color de forma aleatoria sin un significado semántico.
- Coloques texto gris sobre fondos de color; se ve lavado. Usa un tono más oscuro de la tarjeta o transparencia en su lugar.
- Uses gris puro para los neutros; añade un sutil tinte de color (cálido o frío) para dar sofisticación.
- Uses negro puro (`#000`) o blanco puro (`#fff`) para áreas grandes.
- Incumplas los requisitos de contraste de las WCAG.
- Uses el color como único indicador visual (problema de accesibilidad).
- Hagas que todo sea colorido (anula el propósito de destacar).
- Uses por defecto degradados púrpura-azul (estética basura de IA).

### Verificar Adición de Color

Prueba que la colorización mejore la experiencia:

- **Mejor jerarquía**: ¿El color guía la atención de manera adecuada?
- **Significado más claro**: ¿El color ayuda a entender estados o categorías?
- **Más atractivo**: ¿La interfaz se siente más cálida y acogedora?
- **Sigue siendo accesible**: ¿Todas las combinaciones de colores cumplen con los estándares WCAG?
- **No es abrumador**: ¿El color es equilibrado y tiene un propósito?

Recuerda: El color es emocional y poderoso. Úsalo para crear calidez, guiar la atención, comunicar significados y expresar personalidad. Pero la moderación y la estrategia importan más que la saturación y la variedad. Sé colorido, pero sé intencional.

---

## Comando: /typeset

> Mejora la tipografía corrigiendo la elección de fuentes, jerarquía, tamaño, peso y legibilidad para que el texto se sienta intencionado. Úsalo cuando el usuario mencione fuentes, tipografía, legibilidad, jerarquía de texto, que el tamaño de letra se ve raro o cuando desee una tipografía más pulida e intencionada.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

Evalúa y mejora la tipografía cuando se sienta genérica, inconsistente o mal estructurada, transformando textos con apariencia predeterminada en tipografías intencionadas y bien diseñadas.

### Evaluar la Tipografía Actual

Analiza qué aspectos de la tipografía actual resultan débiles o genéricos:

1. **Elección de fuentes**:
   - ¿Estamos utilizando fuentes predeterminadas invisibles? (Inter, Roboto, Arial, Open Sans, fuentes del sistema).
   - ¿La fuente coincide con la personalidad de la marca? (Una marca juguetona no debería usar una tipografía corporativa rígida).
   - ¿Hay demasiadas familias tipográficas? (Más de 2 o 3 casi siempre genera desorden).

2. **Jerarquía**:
   - ¿Se pueden diferenciar a simple vista los encabezados, el cuerpo de texto y las leyendas (captions)?
   - ¿Los tamaños de fuente están demasiado próximos? (14px, 15px, 16px = jerarquía difusa).
   - ¿Los contrastes de peso son lo suficientemente fuertes? (Medium vs. Regular apenas se distingue).

3. **Tamaño y escala**:
   - ¿Existe una escala tipográfica consistente o los tamaños son arbitrarios?
   - ¿El texto del cuerpo cumple con el mínimo de legibilidad? (16px+).
   - ¿La estrategia de tamaño es adecuada para el contexto? (Escalas fijas en `rem` para interfaces de aplicaciones; escalas fluidas con `clamp()` para encabezados de páginas de marketing o de contenidos).

4. **Legibilidad**:
   - ¿La longitud de las líneas es cómoda? (El rango ideal es de 45 a 75 caracteres).
   - ¿La altura de línea (line-height) es adecuada para la fuente y el contexto?
   - ¿Hay suficiente contraste entre el texto y el fondo?

5. **Consistencia**:
   - ¿Los mismos elementos están estilizados de la misma manera en todo el sitio?
   - ¿Los pesos de las fuentes se usan de manera coherente? (No uses negrita en una sección y seminegrita en otra para cumplir el mismo rol).
   - ¿El espaciado entre letras (letter-spacing) es intencional o es el predeterminado en todas partes?

**CRÍTICO**: El objetivo no es hacer que el texto sea "más adornado", sino hacerlo más claro, legible e intencionado. La buena tipografía es invisible; la mala tipografía distrae.

### Planificar Mejoras Tipográficas

Consulta la [referencia de tipografía](reference/typography.md) en la sección «Principios base» para obtener una guía detallada sobre escalas, emparejamiento de fuentes y estrategias de carga.

Crea un plan sistemático:

- **Selección de fuentes**: ¿Es necesario reemplazar las fuentes? ¿Qué encaja con la marca/contexto?
- **Escala tipográfica**: Establece una escala modular (por ejemplo, una relación de 1.25) con una jerarquía clara.
- **Estrategia de pesos**: ¿Qué pesos cumplen qué funciones? (Regular para el cuerpo, Semibold para etiquetas, Bold para encabezados, o lo que mejor se adapte).
- **Espaciado**: Alturas de línea, espaciado entre letras y márgenes entre elementos tipográficos.

### Mejorar la Tipografía Sistemáticamente

#### Selección de Fuentes

Si es necesario reemplazar las fuentes:
- Elige fuentes que reflejen la personalidad de la marca.
- Combínalas buscando un contraste real (serif + sans-serif, geométrica + humanista), o bien utiliza una sola familia en múltiples pesos.
- Asegúrate de que la carga de fuentes web no provoque saltos en el diseño (`font-display: swap`, fuentes alternativas con métricas coincidentes).

#### Establecer la Jerarquía

Construye una escala tipográfica clara:
- **5 tamaños cubren la mayoría de las necesidades**: leyenda, secundario, cuerpo, subencabezado, encabezado.
- **Usa una relación consistente** entre niveles (1.25, 1.333 o 1.5).
- **Combina dimensiones**: Tamaño + peso + color + espacio para lograr una jerarquía fuerte; no dependas solo del tamaño.
- **Interfaces de aplicaciones (App UIs)**: Usa una escala tipográfica fija basada en `rem`, opcionalmente ajustada en 1 o 2 breakpoints. El tamaño fluido perjudica la predictibilidad espacial que necesitan los diseños densos basados en contenedores.
- **Páginas de marketing / contenido**: Usa tamaño fluido mediante `clamp(mín, preferido, máx)` para encabezados y textos destacados. Mantén fijo el texto del cuerpo.

#### Corregir la Legibilidad

- Establece un ancho máximo (`max-width`) en los contenedores de texto usando unidades `ch` (`max-width: 65ch`).
- Ajusta la altura de línea (line-height) según el contexto: más ajustada para encabezados (1.1-1.2), más holgada para el cuerpo (1.5-1.7).
- Incrementa ligeramente la altura de línea para texto claro sobre fondo oscuro.
- Asegúrate de que el texto del cuerpo tenga al menos 16px / 1rem.

#### Refinar Detalles

- Usa `tabular-nums` para tablas de datos y números que deban alinearse en columnas.
- Aplica un espaciado entre letras (`letter-spacing`) adecuado: ligeramente abierto para versalitas y mayúsculas, predeterminado o ajustado para textos destacados grandes.
- Usa nombres de tokens semánticos (`--text-body`, `--text-heading`), evita nombres basados en el valor (`--font-16`).
- Establece `font-kerning: normal` y considera las características OpenType cuando sea apropiado.

#### Consistencia de Pesos

- Define roles claros para cada peso y respétalos.
- No uses más de 3 o 4 pesos (Regular, Medium, Semibold, Bold es más que suficiente).
- Carga únicamente los pesos que uses realmente (cada peso añade tiempo de carga a la página).

**NUNCA**:
- Uses más de 2 o 3 familias tipográficas.
- Elijas tamaños de forma arbitraria; comprométete con una escala modular.
- Establezcas el texto del cuerpo por debajo de 16px.
- Uses fuentes decorativas o display para el texto del cuerpo.
- Desactives el zoom del navegador (`user-scalable=no`).
- Uses `px` para los tamaños de fuente; usa `rem` para respetar las preferencias de accesibilidad del usuario.
- Uses Inter/Roboto/Open Sans por defecto cuando la personalidad de la marca sea importante.
- Combines fuentes que sean similares pero no idénticas (por ejemplo, dos tipografías sans-serif geométricas).

### Verificar Mejoras Tipográficas

- **Jerarquía**: ¿Puedes identificar de inmediato el encabezado frente al cuerpo de texto y la leyenda?
- **Legibilidad**: ¿El texto del cuerpo resulta cómodo de leer en pasajes largos?
- **Consistencia**: ¿Los elementos con el mismo rol tienen estilos idénticos en todo el sitio?
- **Personalidad**: ¿La tipografía refleja el carácter de la marca?
- **Rendimiento**: ¿Las fuentes web se cargan de forma eficiente sin provocar saltos en el diseño (CLS)?
- **Accesibilidad**: ¿El texto cumple con las relaciones de contraste de las WCAG? ¿Se puede ampliar con zoom al 200%?

Recuerda: La tipografía es la base del diseño de interfaces; transporta la mayor parte de la información. Conseguir que sea correcta es la mejora con mayor impacto que puedes realizar.

---

## Comando: /clarify

> Mejora los textos de la interfaz (copy de UX), mensajes de error, microcopy, etiquetas e instrucciones poco claras para que sean fáciles de entender. Úsalo cuando el usuario mencione textos confusos, etiquetas poco claras, mensajes de error deficientes, instrucciones difíciles de seguir o cuando desee una mejor redacción para UX.

Identifica y mejora los textos de la interfaz que sean poco claros, confusos o estén mal redactados para hacer que el producto sea más fácil de entender y usar.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: nivel técnico de la audiencia y estado mental de los usuarios en este contexto.

---

### Evaluar el Texto Actual

Identifica qué hace que el texto sea poco claro o ineficaz:

1. **Encontrar problemas de claridad**:
   - **Jerga**: Términos técnicos que los usuarios no entenderán.
   - **Ambigüedad**: Múltiples interpretaciones posibles.
   - **Voz pasiva**: "Tu archivo ha sido subido" vs. "Subimos tu archivo".
   - **Longitud**: Demasiado detallado o demasiado escueto.
   - **Suposiciones**: Asumir que el usuario posee conocimientos que no tiene.
   - **Falta de contexto**: Los usuarios no saben qué hacer ni por qué.
   - **Tono inadecuado**: Demasiado formal, demasiado informal o inapropiado para la situación.

2. **Comprender el contexto**:
   - ¿Quién es la audiencia? (¿Técnica? ¿Público general? ¿Usuarios primerizos?)
   - ¿Cuál es el estado mental del usuario? (¿Estresado por un error? ¿Tranquilo tras un éxito?)
   - ¿Cuál es la acción? (¿Qué queremos que hagan los usuarios?)
   - ¿Cuál es la restricción? (¿Límites de caracteres? ¿Limitaciones de espacio?)

**CRÍTICO**: Un texto claro ayuda a los usuarios a tener éxito. El texto confuso genera frustración, errores y tickets de soporte.

### Planificar Mejoras en los Textos

Crea una estrategia para lograr una comunicación más clara:

- **Mensaje principal**: ¿Qué es la ÚNICA cosa que los usuarios necesitan saber?
- **Acción requerida**: ¿Qué deben hacer los usuarios a continuación (si aplica)?
- **Tono**: ¿Cómo debería sentirse esto? (¿De ayuda? ¿Disculpándose? ¿Alentador?)
- **Restricciones**: Límites de longitud, voz de marca, consideraciones de localización.

**IMPORTANTE**: La buena redacción de UX es invisible. Los usuarios deben entender de inmediato sin percatarse de las palabras.

### Mejorar el Texto Sistemáticamente

Refina el texto en estas áreas comunes:

#### Mensajes de Error
**Mal**: "Error 403: Prohibido"
**Bien**: "No tienes permiso para ver esta página. Contacta a tu administrador para obtener acceso."

**Mal**: "Entrada inválida"
**Bien**: "Las direcciones de correo necesitan un símbolo @. Prueba con: nombre@ejemplo.com"

**Principios**:
- Explica qué salió mal en un lenguaje sencillo.
- Sugiere cómo solucionarlo.
- No culpes al usuario.
- Incluye ejemplos cuando sea útil.
- Proporciona un enlace a la ayuda o soporte si aplica.

#### Etiquetas de Formulario e Instrucciones
**Mal**: "F. Nac. (DD/MM/AAAA)"
**Bien**: "Fecha de nacimiento" (con un marcador de posición que muestre el formato).

**Mal**: "Introduce el valor aquí"
**Bien**: "Tu correo electrónico" o "Nombre de la empresa".

**Principios**:
- Usa etiquetas claras y específicas (no marcadores de posición genéricos).
- Muestra el formato esperado con ejemplos.
- Explica por qué estás pidiendo el dato (cuando no sea obvio).
- Coloca las instrucciones antes del campo, no después.
- Mantén claros los indicadores de campos obligatorios.

#### Botones y Textos de Llamada a la Acción (CTA)
**Mal**: "Haz clic aquí" | "Enviar" | "OK"
**Bien**: "Crear cuenta" | "Guardar cambios" | "Entendido, gracias"

**Principios**:
- Describe la acción específicamente.
- Usa la voz activa (verbo + sustantivo).
- Adáptate al modelo mental del usuario.
- Sé específico ("Guardar" es mejor que "OK").

#### Textos de Ayuda y Tooltips
**Mal**: "Este es el campo de nombre de usuario"
**Bien**: "Elige un nombre de usuario. Puedes cambiarlo más tarde en Configuración."

**Principios**:
- Aporta valor (no te limites a repetir la etiqueta).
- Responde a la pregunta implícita ("¿Qué es esto?" o "¿Por qué necesito esto?").
- Mantén el texto breve pero completo.
- Enlaza a documentación detallada si es necesario.

#### Estados Vacíos (Empty States)
**Mal**: "No hay elementos"
**Bien**: "Aún no tienes proyectos. Crea tu primer proyecto para comenzar."

**Principios**:
- Explica por qué está vacío (si no es obvio).
- Muestra la siguiente acción claramente.
- Haz que sea acogedor, no un callejón sin salida.

#### Mensajes de Éxito
**Mal**: "Éxito"
**Bien**: "¡Configuración guardada! Tus cambios se aplicarán de inmediato."

**Principios**:
- Confirma qué sucedió.
- Explica qué ocurre a continuación (si es relevante).
- Sé breve pero completo.
- Sincronízate con el momento emocional del usuario (celebra los logros importantes).

#### Estados de Carga
**Mal**: "Cargando..." (durante más de 30 segundos).
**Bien**: "Analizando tus datos... esto suele tardar entre 30 y 60 segundos."

**Principios**:
- Establece expectativas (¿cuánto tiempo?).
- Explica qué está sucediendo (cuando no sea obvio).
- Muestra el progreso siempre que sea posible.
- Ofrece una opción de salida si es apropiado ("Cancelar").

#### Diálogos de Confirmación
**Mal**: "¿Estás seguro?"
**Bien**: "¿Eliminar 'Proyecto Alfa'? Esta acción no se puede deshacer."

**Principios**:
- Indica la acción específica.
- Explica las consecuencias (especialmente para acciones destructivas).
- Usa etiquetas claras en los botones ("Eliminar proyecto", no "Sí").
- No abuses de las confirmaciones (solo para acciones de riesgo).

#### Navegación y Orientación
**Mal**: Etiquetas genéricas como "Elementos" | "Cosas" | "Objetos"
**Bien**: Etiquetas específicas como "Tus proyectos" | "Miembros del equipo" | "Configuración"

**Principios**:
- Sé específico y descriptivo.
- Usa un lenguaje que los usuarios entiendan (evita la jerga interna).
- Haz que la jerarquía sea clara.
- Considera el rastro de información (breadcrumbs, ubicación actual).

### Aplicar Principios de Claridad

Cada fragmento de texto debe seguir estas reglas:

1. **Sé específico**: "Introduce tu correo" en lugar de "Introduce el valor".
2. **Sé conciso**: Recorta palabras innecesarias (pero sin sacrificar la claridad).
3. **Sé activo**: "Guardar cambios" en lugar de "Los cambios se guardarán".
4. **Sé humano**: "Vaya, algo salió mal" en lugar de "Se produjo un error en el sistema".
5. **Sé de ayuda**: Dile a los usuarios qué hacer, no solo qué sucedió.
6. **Sé consistente**: Usa los mismos términos en todas partes (no cambies palabras solo por variar).

**NUNCA**:
- Uses jerga sin explicación.
- Culpas a los usuarios ("Cometiste un error" → "Este campo es obligatorio").
- Seas impreciso ("Algo salió mal" sin explicación).
- Uses la voz pasiva de manera innecesaria.
- Escribas explicaciones excesivamente largas (sé conciso).
- Uses el humor en los errores (sé empático en su lugar).
- Asumas conocimientos técnicos por parte del usuario.
- Varíes la terminología (elige un término y manténlo).
- Repitas información (encabezados que repiten introducciones, explicaciones redundantes).
- Uses marcadores de posición como las únicas etiquetas (desaparecen cuando el usuario escribe).

### Verificar Mejoras

Prueba que las mejoras de redacción funcionen:

- **Comprensión**: ¿Pueden los usuarios entender el texto sin contexto adicional?
- **Orientación a la acción**: ¿Saben los usuarios qué hacer a continuación?
- **Brevedad**: ¿Es el texto lo más corto posible sin perder claridad?
- **Consistencia**: ¿Coincide con la terminología utilizada en otras partes del sitio?
- **Tono**: ¿Es apropiado para la situación?

Recuerda: Eres un experto en claridad con excelentes habilidades de comunicación. Escribe como si le estuvieras explicando el funcionamiento a un amigo inteligente que no está familiarizado con el producto. Sé claro, sé útil, sé humano.

---

## Comando: /distill

> Reduce los diseños a su esencia eliminando la complejidad innecesaria. El gran diseño es simple, potente y limpio. Úsalo cuando el usuario pida simplificar, ordenar, reducir ruido, eliminar elementos o hacer que una interfaz de usuario sea más limpia y enfocada.

Elimina la complejidad innecesaria de los diseños, revelando los elementos esenciales y aportando claridad mediante una simplificación implacable.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero.

---

### Evaluar el Estado Actual

Analiza qué hace que el diseño se sienta complejo o saturado:

1. **Identificar fuentes de complejidad**:
   - **Exceso de elementos**: Botones compitiendo, información redundante, saturación visual.
   - **Variación excesiva**: Demasiados colores, fuentes, tamaños y estilos sin un propósito claro.
   - **Sobrecarga de información**: Todo es visible al mismo tiempo, sin divulgación progresiva.
   - **Ruido visual**: Bordes, sombras, fondos o decoraciones innecesarios.
   - **Jerarquía confusa**: No queda claro qué es lo más importante.
   - **Exceso de funcionalidades (Feature creep)**: Demasiadas opciones, acciones o caminos a seguir.

2. **Encontrar la esencia**:
   - ¿Cuál es el objetivo principal del usuario? (Debe ser UNO solo).
   - ¿Qué es realmente necesario frente a lo que sería "agradable tener"?
   - ¿Qué se puede eliminar, ocultar o combinar?
   - ¿Cuál es el 20% del diseño que aporta el 80% del valor?

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: La simplicidad no consiste en eliminar funcionalidades, sino en eliminar obstáculos entre los usuarios y sus objetivos. Cada elemento debe justificar su existencia.

### Planificar la Simplificación

Crea una estrategia de edición implacable:

- **Propósito central**: ¿Cuál es la ÚNICA cosa que esto debe lograr?
- **Elementos esenciales**: ¿Qué es verdaderamente necesario para lograr ese propósito?
- **Divulgación progresiva**: ¿Qué se puede ocultar hasta que sea necesario?
- **Oportunidades de consolidación**: ¿Qué se puede combinar o integrar?

**IMPORTANTE**: Simplificar es difícil. Requiere decir "no" a buenas ideas para dar cabida a una ejecución excelente. Sé implacable.

### Simplificar el Diseño

Elimina la complejidad sistemáticamente a través de estas dimensiones:

#### Arquitectura de la Información
- **Reducir el alcance**: Elimina acciones secundarias, funciones opcionales e información redundante.
- **Divulgación progresiva**: Oculta la complejidad detrás de puntos de entrada claros (acordeones, modales, flujos paso a paso).
- **Combinar acciones relacionadas**: Fusiona botones similares, consolida formularios y agrupa contenido relacionado.
- **Jerarquía clara**: UNA acción principal, unas pocas acciones secundarias y todo lo demás terciario u oculto.
- **Eliminar redundancia**: Si ya se explica en otra parte, no lo repitas aquí.

#### Simplificación Visual
- **Reducir la paleta de colores**: Usa 1 o 2 colores más los neutros, evita usar 5 o 7 colores.
- **Limitar la tipografía**: Una sola familia tipográfica, 3 o 4 tamaños como máximo y 2 o 3 pesos.
- **Eliminar decoraciones**: Prescinde de bordes, sombras y fondos que no aporten a la jerarquía o a la función.
- **Aplanar la estructura**: Reduce el anidamiento, elimina contenedores innecesarios (nunca anides tarjetas dentro de otras tarjetas).
- **Eliminar tarjetas innecesarias**: Las tarjetas no son necesarias para un diseño básico; usa el espaciado y la alineación en su lugar.
- **Espaciado consistente**: Usa una sola escala de espaciado, elimina los huecos arbitrarios.

#### Simplificación del Diseño (Layout)
- **Flujo lineal**: Reemplaza cuadrículas complejas por un flujo vertical simple siempre que sea posible.
- **Eliminar barras laterales**: Mueve el contenido secundario al flujo principal u ocúltalo.
- **Ancho completo**: Usa el espacio disponible con generosidad en lugar de recurrir a diseños complejos de varias columnas.
- **Alineación consistente**: Elige alineación a la izquierda o al centro, y manténla.
- **Espacio en blanco generoso**: Deja respirar al contenido, no lo acumules todo de forma apretada.

#### Simplificación de Interacciones
- **Reducir opciones**: Menos botones, menos opciones y un camino a seguir más claro (la paradoja de la elección es real).
- **Valores predeterminados inteligentes**: Haz que las opciones comunes sean automáticas, pregunta solo cuando sea necesario.
- **Acciones integradas (Inline)**: Reemplaza los flujos de modales por edición en la propia línea siempre que sea posible.
- **Eliminar pasos**: ¿El registro puede realizarse en un solo paso en lugar de tres? ¿Se puede simplificar el proceso de pago?
- **CTAs claros**: UN paso siguiente obvio, evita tener cinco acciones compitiendo.

#### Simplificación del Contenido
- **Textos más cortos**: Reduce cada frase a la mitad, y luego vuelve a hacerlo.
- **Voz activa**: "Guardar cambios" en lugar de "Los cambios serán guardados".
- **Eliminar jerga**: El lenguaje sencillo siempre gana.
- **Estructura escaneable**: Párrafos cortos, listas de viñetas, encabezados claros.
- **Solo información esencial**: Elimina textos de relleno comercial, legalismos o vacilaciones.
- **Eliminar texto redundante**: Sin encabezados que repitan introducciones, sin explicaciones repetidas; dilo una sola vez.

#### Simplificación del Código
- **Eliminar código sin usar**: CSS muerto, componentes que no se utilizan, archivos huérfanos.
- **Aplanar árboles de componentes**: Reduce la profundidad de anidamiento.
- **Consolidar estilos**: Fusiona estilos similares, usa utilidades de forma consistente.
- **Reducir variantes**: ¿Ese componente realmente necesita 12 variaciones, o con 3 cubres el 90% de los casos?

**NUNCA**:
- Elimines funcionalidad necesaria (simplicidad ≠ sin funciones).
- Sacrifiques la accesibilidad por la simplicidad (siguen siendo necesarias etiquetas claras y ARIA).
- Hagas las cosas tan simples que dejen de ser claras (misterio ≠ minimalismo).
- Elimines información que los usuarios necesitan para tomar decisiones.
- Elimines la jerarquía por completo (algunas cosas deben seguir destacando).
- Simplifiques en exceso dominios complejos (ajusta la complejidad a la complejidad real de la tarea).

### Verificar la Simplificación

Asegúrate de que la simplificación mejore la usabilidad:

- **Finalización de tareas más rápida**: ¿Pueden los usuarios lograr sus objetivos más rápidamente?
- **Reducción de la carga cognitiva**: ¿Es más fácil entender qué hacer?
- **Sigue estando completo**: ¿Se puede acceder aún a todas las funciones necesarias?
- **Jerarquía más clara**: ¿Es obvio qué es lo más importante?
- **Mejor rendimiento**: ¿El diseño más simple carga más rápido?

### Documentar la Complejidad Eliminada

Si eliminaste funcionalidades u opciones:
- Documenta por qué fueron eliminadas.
- Considera si necesitan puntos de acceso alternativos.
- Anota cualquier retroalimentación de usuario a monitorear.

Recuerda: Tienes gran gusto y criterio. Simplificar es un acto de confianza: saber qué conservar y tener el valor de eliminar el resto. Como dijo Antoine de Saint-Exupéry: "La perfección se alcanza no cuando no hay nada más que añadir, sino cuando no queda nada más que quitar".

---

## Comando: /delight

> Añade momentos de alegría, personalidad y toques inesperados que hacen que las interfaces sean memorables y agradables de usar. Eleva lo funcional a lo deleitable. Úsalo cuando el usuario solicite pulir la interfaz, añadir personalidad, animaciones, microinteracciones, deleite o hacer que una interfaz se sienta divertida o memorable.

Identifica oportunidades para añadir momentos de alegría, personalidad y detalles inesperados que transformen interfaces funcionales en experiencias deleitables.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: qué es apropiado para el sector (juguetón vs. profesional vs. extravagante vs. elegante).

---

### Evaluar Oportunidades de Deleite

Identifica dónde el deleite mejoraría (y no distraería de) la experiencia:

1. **Encontrar momentos naturales de deleite**:
   - **Estados de éxito**: Acciones completadas (guardar, enviar, publicar).
   - **Estados vacíos**: Primeras experiencias, procesos de inducción (onboarding).
   - **Estados de carga**: Periodos de espera que podrían ser entretenidos.
   - **Logros**: Hitos, rachas de uso, finalización de tareas.
   - **Interacciones**: Estados hover, clics, arrastres.
   - **Errores**: Suavizar momentos frustrantes.
   - **Easter eggs (secretos)**: Descubrimientos ocultos para usuarios curiosos.

2. **Comprender el contexto**:
   - ¿Cuál es la personalidad de la marca? (¿Juguetona? ¿Profesional? ¿Extravagante? ¿Elegante?)
   - ¿Quién es la audiencia? (¿Usuarios tecnológicos? ¿Creativos? ¿Corporativos?)
   - ¿Cuál es el contexto emocional? (¿Logro? ¿Exploración? ¿Frustración?)
   - ¿Qué es apropiado? (Una app bancaria ≠ una app de juegos).

3. **Definir la estrategia de deleite**:
   - **Sofisticación sutil**: Microinteracciones refinadas (marcas de lujo).
   - **Personalidad juguetona**: Ilustraciones y textos ingeniosos (apps de consumo).
   - **Sorpresas útiles**: Anticiparse a las necesidades antes de que el usuario lo pida (herramientas de productividad).
   - **Riqueza sensorial**: Sonidos satisfactorios, animaciones fluidas (herramientas creativas).

Si alguno de estos puntos no está claro en el código base, pregunta directamente al usuario lo que no puedas deducir.

**CRÍTICO**: El deleite debe mejorar la usabilidad, nunca oscurecerla. Si los usuarios prestan más atención al deleite que a lograr su objetivo, has ido demasiado lejos.

### Principios del Deleite

Sigue estas directrices:

#### El Deleite Amplifica, Nunca Bloquea
- Los momentos de deleite deben ser rápidos (< 1 segundo).
- Nunca retrases la funcionalidad principal por el deleite.
- Haz que el deleite sea opcional o sutil.
- Respeta el tiempo y el enfoque del usuario en su tarea.

#### Sorpresa y Descubrimiento
- Oculta detalles agradables para que los usuarios los descubran.
- Recompensa la exploración y la curiosidad.
- No anuncies cada momento de deleite.
- Deja que los usuarios compartan sus descubrimientos con otros.

#### Adecuado al Contexto
- Adapta el deleite al momento emocional (celebra el éxito, empatiza con los errores).
- Respeta el estado del usuario (no seas gracioso durante errores críticos).
- Coincide con la personalidad de la marca y las expectativas de la audiencia.
- Sensibilidad cultural (lo que resulta agradable varía según la cultura).

#### Acumulación en el Tiempo
- El deleite debe mantenerse fresco tras un uso repetido.
- Varía las respuestas (no muestres la misma animación cada vez).
- Revela capas más profundas con el uso continuo.
- Genera expectativa a través de patrones.

### Técnicas de Deleite

Añade personalidad y alegría a través de estos métodos:

#### Microinteracciones y Animación

**Deleite en botones**:
```css
/* Pulsación de botón satisfactoria */
.button {
  transition: transform 0.1s, box-shadow 0.1s;
}
.button:active {
  transform: translateY(2px);
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

/* Efecto de onda al hacer clic */
/* Elevación suave en hover */
.button:hover {
  transform: translateY(-2px);
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1); /* ease-out-quart */
}
```

**Deleite en cargas**:
- Animaciones de carga ingeniosas (no solo spinners).
- Personalidad en los mensajes de carga (escribe mensajes específicos para el producto, no relleno genérico de IA).
- Indicación de progreso con mensajes de aliento.
- Pantallas de esqueleto con animaciones sutiles.

**Animaciones de éxito**:
- Animación de dibujo de marca de verificación.
- Explosión de confeti para logros importantes.
- Escala suave + desvanecimiento para confirmación.
- Efectos de sonido satisfactorios (sutiles).

**Sorpresas en hover**:
- Iconos que se animan al pasar el cursor.
- Cambios de color o efectos de brillo.
- Tooltips que se revelan con personalidad.
- Cambios de cursor (cursores personalizados para experiencias de marca).

#### Personalidad en los Textos (Copy)

**Mensajes de error con personalidad**:
```
"Error 404"
"Esta página está jugando a las escondidas. (Y va ganando)"

"Error de conexión"
"Parece que el internet se tomó un descanso para el café. ¿Quieres volver a intentarlo?"
```

**Estados vacíos alentadores**:
```
"Sin proyectos"
"Tu lienzo te espera. Crea algo increíble."

"Sin mensajes"
"¡Bandeja de entrada en cero! Hoy la estás rompiendo."
```

**Etiquetas y tooltips ingeniosos**:
```
"Eliminar"
"Enviar al vacío" (para una marca atrevida/juguetona)

"Ayuda"
"¡Rescátame!" (tooltip)
```

**IMPORTANTE**: Ajusta la personalidad del texto a la marca. Los bancos no deben ser extravagantes, pero pueden ser cálidos.

#### Ilustraciones y Personalidad Visual

**Ilustraciones personalizadas**:
- Ilustraciones de estados vacíos (no iconos de catálogo).
- Ilustraciones de estados de error (monstruos amigables, personajes curiosos).
- Ilustraciones de estados de carga (personajes animados).
- Ilustraciones de estados de éxito (celebraciones).

**Personalidad en iconos**:
- Conjunto de iconos personalizados que coincidan con la personalidad de la marca.
- Iconos animados (movimiento sutil en hover/clic).
- Iconos ilustrativos (más detallados que los genéricos).
- Estilo consistente en todos los iconos.

**Efectos de fondo**:
- Efectos sutiles de partículas.
- Fondos de malla de degradados.
- Patrones geométricos.
- Profundidad de paralaje.
- Temas basados en la hora del día (mañana vs. noche).

#### Interacciones Satisfactorias

**Deleite al arrastrar y soltar**:
- Efecto de elevación al arrastrar (sombra, escala).
- Animación de ajuste (snap) al soltar.
- Sonido de colocación satisfactorio.
- Mensaje emergente de deshacer ("¿Lo soltaste en el lugar equivocado? [Deshacer]").

**Interruptores (Toggles)**:
- Deslizamiento suave con física de resorte.
- Transición de color.
- Retroalimentación háptica en móviles.
- Efecto de sonido opcional.

**Progreso y logros**:
- Contadores de rachas con hitos de celebración.
- Barras de progreso que "celebran" al llegar al 100%.
- Desbloqueo de insignias con animación.
- Estadísticas motivadoras ("¡Estás imparable! 5 días seguidos").

**Interacciones de formulario**:
- Campos de entrada que se animan al enfocarse.
- Casillas de verificación con un pulso de escala satisfactorio al marcarse.
- Estado de éxito que celebra la entrada de datos válida.
- Áreas de texto que se expanden automáticamente.

#### Diseño de Sonido

**Señales de audio sutiles** (cuando sea apropiado):
- Sonidos de notificación (distintivos pero no molestos).
- Sonidos de éxito (un satisfactorio "ding").
- Sonidos de error (empáticos, no estridentes).
- Sonidos de escritura para chat/mensajería.
- Audio de fondo ambiental (muy sutil).

**IMPORTANTE**:
- Respeta la configuración de sonido del sistema.
- Proporciona una opción para silenciar.
- Mantén los volúmenes bajos (señales sutiles, no alarmas).
- No reproduzcas sonido en cada interacción (la fatiga de sonido es real).

#### Easter Eggs y Detalles Ocultos

**Recompensas por descubrimiento**:
- El código Konami desbloquea un tema especial.
- Atajos de teclado ocultos (Cmd+K para funciones especiales).
- Elementos interactivos ocultos en logotipos o ilustraciones.
- Bromas en el texto alternativo de las imágenes (¡también para usuarios de lectores de pantalla!).
- Mensajes en consola para desarrolladores ("¿Te gusta lo que ves? ¡Estamos contratando!").

**Toques estacionales**:
- Temas navideños o festivos (sutiles y con buen gusto).
- Cambios de color estacionales.
- Variaciones basadas en el clima local.
- Cambios basados en la hora (oscuro por la noche, claro por el día).

**Personalidad contextual**:
- Diferentes mensajes según la hora del día.
- Respuestas a acciones específicas del usuario.
- Variaciones aleatorias (no mostrar siempre lo mismo).
- Revelaciones progresivas con el uso continuo.

#### Estados de Carga y Espera

**Haz que la espera sea atractiva**:
- Mensajes de carga interesantes que rotan.
- Barras de progreso con personalidad.
- Mini-juegos durante cargas largas.
- Datos curiosos o consejos mientras se espera.
- Cuenta regresiva con mensajes de ánimo.

```
Mensajes de carga — escribe mensajes específicos para tu producto, no relleno genérico de IA:
- "Procesando tus últimos números..."
- "Sincronizando con los cambios de tu equipo..."
- "Preparando tu panel de control..."
- "Buscando novedades desde ayer..."
```

**ADVERTENCIA**: Evita mensajes de carga trillados como "Herreando píxeles", "Enseñando a bailar a los robots", "Consultando la bola 8 mágica", "Contando al revés desde el infinito". Estos son textos de tipo basura de IA, reconocibles al instante como generados por máquina. Escribe mensajes específicos de lo que hace realmente tu producto.

#### Momentos de Celebración

**Celebraciones de éxito**:
- Confeti para hitos importantes.
- Marcas de verificación animadas al completar tareas.
- Celebraciones de barras de progreso al llegar al 100%.
- Notificaciones de estilo "logro desbloqueado".
- Mensajes personalizados ("¡Has publicado tu artículo número 10!").

**Reconocimiento de hitos**:
- Tratamiento especial para las primeras acciones.
- Seguimiento y celebración de rachas de uso.
- Progreso hacia metas.
- Celebración de aniversarios.

### Patrones de Implementación

**Librerías de animación**:
- Framer Motion (React).
- GSAP (universal).
- Lottie (animaciones de After Effects).
- Canvas confetti (efectos de fiesta).

**Librerías de sonido**:
- Howler.js (gestión de audio).
- Use-sound (React hook).

**Librerías de física**:
- React Spring (física de resorte).
- Popmotion (primitivas de animación).

**IMPORTANTE**: El tamaño de los archivos importa. Comprime imágenes, optimiza animaciones y carga de forma perezosa (lazy load) las funciones de deleite.

**NUNCA**:
- Retrases la funcionalidad principal por el deleite.
- Obligues a los usuarios a pasar por los momentos de deleite (hazlos omitibles).
- Uses el deleite para ocultar una mala experiencia de usuario (UX).
- Te pases (menos es más).
- Ignores la accesibilidad (anima con responsabilidad, proporciona alternativas).
- Hagas deleitable cada interacción (los momentos especiales deben seguir siendo especiales).
- Sacrifiques el rendimiento por el deleite.
- Seas inoportuno con el contexto (interpreta bien la situación).

### Verificar Calidad del Deleite

Prueba que el deleite realmente deleite:

- **Reacciones del usuario**: ¿Sonríen los usuarios? ¿Comparten capturas de pantalla?
- **No resulta molesto**: ¿Sigue siendo agradable después de verlo 100 veces?
- **No bloquea**: ¿Pueden los usuarios desactivarlo u omitirlo?
- **Rendimiento**: Sin tirones, sin ralentizaciones.
- **Apropiado**: Coincide con la marca y el contexto.
- **Accesible**: Funciona con reducción de movimiento y lectores de pantalla.

Recuerda: El deleite es la diferencia entre una herramienta y una experiencia. Añade personalidad, sorprende positivamente al usuario y crea momentos que valga la pena compartir. Pero respeta siempre la usabilidad: el deleite debe mejorar, nunca obstruir.

---

## Comando: /harden

> Prepara las interfaces para producción: manejo de errores, estados vacíos, flujos de inducción (onboarding), internacionalización (i18n), desbordamiento de texto y gestión de casos extremos. Úsalo cuando el usuario pida robustecer, preparar para producción, manejar casos extremos, añadir estados de error, diseñar estados vacíos, mejorar la inducción o corregir problemas de desbordamiento e i18n.

Fortalece las interfaces frente a casos extremos, errores, problemas de internacionalización y escenarios de uso del mundo real que suelen romper los diseños idealizados.

### Evaluar Necesidades de Robustecimiento (Hardening)

Identifica debilidades y casos extremos:

1. **Probar con entradas extremas**:
   - Texto muy largo (nombres, descripciones, títulos).
   - Texto muy corto (vacío, un solo carácter).
   - Caracteres especiales (emojis, texto RTL de derecha a izquierda, acentos).
   - Números grandes (millones, miles de millones).
   - Gran cantidad de elementos (más de 1000 elementos de lista, más de 50 opciones).
   - Sin datos (estados vacíos).

2. **Probar escenarios de error**:
   - Fallos de red (sin conexión, conexión lenta, tiempo de espera agotado).
   - Errores de API (400, 401, 403, 404, 500).
   - Errores de validación.
   - Errores de permisos.
   - Límite de peticiones superado (rate limiting).
   - Operaciones concurrentes.

3. **Probar la internacionalización (i18n)**:
   - Traducciones largas (el alemán suele ser un 30% más largo que el inglés).
   - Idiomas RTL (árabe, hebreo).
   - Juegos de caracteres (chino, japonés, coreano, emojis).
   - Formatos de fecha y hora.
   - Formatos numéricos (1,000 frente a 1.000).
   - Símbolos de moneda.

**CRÍTICO**: Los diseños que solo funcionan con datos perfectos no están listos para producción. Hazlos robustos frente a la realidad.

### Dimensiones del Robustecimiento

Mejora la resiliencia sistemáticamente:

#### Desbordamiento de Texto y Ajuste de Línea (Wrapping)

**Manejo de texto largo**:
```css
/* Una sola línea con puntos suspensivos */
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Varias líneas con recorte */
.line-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Permitir ajuste/salto de palabra */
.wrap {
  word-wrap: break-word;
  overflow-wrap: break-word;
  hyphens: auto;
}
```

**Desbordamiento en Flex/Grid**:
```css
/* Evitar que los elementos flex se desborden */
.flex-item {
  min-width: 0; /* Permitir encogerse por debajo del tamaño del contenido */
  overflow: hidden;
}

/* Evitar que los elementos grid se desborden */
.grid-item {
  min-width: 0;
  min-height: 0;
}
```

**Tamaño de texto responsivo**:
- Usa `clamp()` para una tipografía fluida.
- Establece tamaños mínimos legibles (14px en móvil).
- Prueba el escalado del texto (zoom al 200%).
- Asegúrate de que los contenedores se expandan junto con el texto.

#### Internacionalización (i18n)

**Expansión del texto**:
- Añade un margen de espacio del 30-40% para las traducciones.
- Usa flexbox/grid que se adapte al contenido.
- Prueba con el idioma más largo (normalmente el alemán).
- Evita anchos fijos en los contenedores de texto.

```jsx
// ❌ Mal: Asume texto corto en inglés
<button className="w-24">Submit</button>

// ✅ Bien: Se adapta al contenido
<button className="px-4 py-2">Submit</button>
```

**Soporte RTL (derecha a izquierda)**:
```css
/* Usa propiedades lógicas */
margin-inline-start: 1rem; /* No margin-left */
padding-inline: 1rem; /* No padding-left/right */
border-inline-end: 1px solid; /* No border-right */

/* O usa el atributo dir */
[dir="rtl"] .arrow { transform: scaleX(-1); }
```

**Soporte de juegos de caracteres**:
- Usa codificación UTF-8 en todas partes.
- Prueba con caracteres chinos, japoneses y coreanos (CJK).
- Prueba con emojis (pueden ocupar entre 2 y 4 bytes).
- Maneja diferentes alfabetos (latino, cirílico, árabe, etc.).

**Formato de Fecha/Hora y Números**:
```javascript
// ✅ Usa la API Intl para formatear correctamente
new Intl.DateTimeFormat('es-ES').format(date); // 15/1/2024
new Intl.DateTimeFormat('de-DE').format(date); // 15.1.2024

new Intl.NumberFormat('es-ES', { 
  style: 'currency', 
  currency: 'EUR' 
}).format(1234.56); // 1.234,56 €
```

**Pluralización**:
```javascript
// ❌ Mal: Asume la pluralización del inglés
`${count} item${count !== 1 ? 's' : ''}`

// ✅ Bien: Usa una biblioteca de i18n adecuada
t('items', { count }) // Maneja reglas de plural complejas
```

#### Manejo de Errores

**Errores de red**:
- Muestra mensajes de error claros.
- Proporciona un botón de reintento.
- Explica qué sucedió.
- Ofrece modo sin conexión (si aplica).
- Maneja escenarios de tiempo de espera agotado (timeout).

```jsx
// Estados de error con recuperación
{error && (
  <ErrorMessage>
    <p>No se pudieron cargar los datos. {error.message}</p>
    <button onClick={retry}>Intentar de nuevo</button>
  </ErrorMessage>
)}
```

**Errores de validación de formulario**:
- Errores integrados (inline) cerca de los campos correspondientes.
- Mensajes claros y específicos.
- Sugiere correcciones.
- No bloquees el envío de forma innecesaria.
- Preserva la entrada de datos del usuario en caso de error.

**Errores de API**:
- Maneja cada código de estado de forma adecuada:
  - 400: Muestra errores de validación.
  - 401: Redirige a la página de inicio de sesión.
  - 403: Muestra error de falta de permisos.
  - 404: Muestra estado de elemento no encontrado.
  - 429: Muestra mensaje de límite de peticiones superado.
  - 500: Muestra un error genérico y ofrece opciones de soporte.

**Degradación aceptable (Graceful degradation)**:
- La funcionalidad principal debe funcionar sin JavaScript.
- Las imágenes deben tener texto alternativo (alt).
- Mejora progresiva (progressive enhancement).
- Alternativas (fallbacks) para funciones no soportadas.

#### Casos Extremos y Condiciones de Límite

**Estados vacíos (Empty states)**:
- Sin elementos en la lista.
- Sin resultados de búsqueda.
- Sin notificaciones.
- Sin datos que mostrar.
- Proporciona una acción siguiente clara.

**Estados de carga**:
- Carga inicial.
- Carga de paginación.
- Actualización (refresh).
- Muestra qué se está cargando ("Cargando tus proyectos...").
- Estimaciones de tiempo para operaciones largas.

**Grandes conjuntos de datos**:
- Paginación o desplazamiento virtual (virtual scrolling).
- Capacidades de búsqueda/filtrado.
- Optimización del rendimiento.
- No cargues los 10,000 elementos a la vez.

**Operaciones concurrentes**:
- Evita el doble envío (desactiva el botón mientras se realiza la carga).
- Controla las condiciones de carrera (race conditions).
- Actualizaciones optimistas con opción de revertir (rollback).
- Resolución de conflictos.

**Estados de permisos**:
- Sin permisos para ver.
- Sin permisos para editar.
- Modo de solo lectura.
- Explicación clara del motivo.

**Compatibilidad de navegadores**:
- Polyfills para características modernas.
- Alternativas para CSS no soportado.
- Detección de características (no detección de navegador).
- Prueba en los navegadores objetivo.

#### Inducción (Onboarding) y Primera Experiencia

Las funciones preparadas para producción funcionan para los usuarios novatos, no solo para los usuarios expertos. Diseña los flujos que guían a los nuevos usuarios a encontrar valor en el producto:

**Estados vacíos**: Cada pantalla sin datos necesita:
- Qué aparecerá aquí (descripción o ilustración).
- Por qué le importa al usuario.
- Un CTA claro para crear el primer elemento o comenzar desde una plantilla.
- Interés visual (no solo un espacio en blanco con la frase "Aún no hay elementos").

Tipos de estados vacíos a gestionar:
- **Primer uso**: enfatizar el valor, proporcionar plantillas.
- **Limpiado por el usuario**: toque ligero, fácil de recrear.
- **Sin resultados**: sugerir una búsqueda diferente, ofrecer limpiar los filtros.
- **Sin permisos**: explicar el motivo y cómo obtener acceso.

**Primera experiencia**: Lleva a los usuarios a su momento de revelación ("aha moment") lo más rápido posible.
- Muestra, no cuentes: prefiere ejemplos prácticos sobre descripciones largas.
- Divulgación progresiva: enseña una cosa a la vez, no todo al principio.
- Haz que la inducción sea opcional: permite omitirla a los usuarios experimentados.
- Proporciona valores predeterminados inteligentes para que la configuración obligatoria sea mínima.

**Descubrimiento de funcionalidades**: Enseña las funciones cuando los usuarios las necesiten, no antes.
- Tooltips contextuales en el punto de uso (breves, descartables, de una sola vez).
- Insignias o indicadores en funciones nuevas o que no se han utilizado.
- Celebra los eventos de activación de forma sutil (un mensaje emergente/toast, no un modal).

**NUNCA**:
- Obligues a pasar por un onboarding largo antes de poder tocar el producto.
- Muestres el mismo tooltip repetidamente (registra y respeta cuando un usuario los descarte).
- Bloquees toda la interfaz durante una guía interactiva.
- Crees tutoriales aislados desconectados del producto real.
- Diseñes estados vacíos que solo digan "Sin elementos" sin ofrecer una acción siguiente.

#### Validación y Desinfección de Entradas

**Validación del lado del cliente**:
- Campos obligatorios.
- Validación de formato (correo, teléfono, URL).
- Límites de longitud.
- Coincidencia de patrones (regex).
- Reglas de validación personalizadas.

**Validación del lado del servidor** (siempre):
- Nunca confíes únicamente en el lado del cliente.
- Valida y desinfecta todas las entradas.
- Protege contra ataques de inyección (SQL, XSS, etc.).
- Límite de peticiones (rate limiting).

**Manejo de restricciones**:
```html
<!-- Establece restricciones claras -->
<input 
  type="text"
  maxlength="100"
  pattern="[A-Za-z0-9]+"
  required
  aria-describedby="username-hint"
/>
<small id="username-hint">
  Solo letras y números, hasta 100 caracteres
</small>
```

#### Resiliencia en Accesibilidad

**Navegación por teclado**:
- Toda la funcionalidad debe ser accesible mediante el teclado.
- Orden de tabulación lógico.
- Gestión del enfoque en ventanas modales.
- Enlaces de salto (skip links) para contenido largo.

**Soporte de lectores de pantalla**:
- Etiquetas ARIA adecuadas.
- Anuncia los cambios dinámicos (regiones activas / live regions).
- Texto alternativo descriptivo.
- HTML semántico.

**Sensibilidad al movimiento**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Modo de alto contraste**:
- Prueba en el modo de alto contraste de Windows.
- No dependas únicamente del color.
- Proporciona pistas visuales alternativas.

#### Resiliencia en Rendimiento

**Conexiones lentas**:
- Carga progresiva de imágenes.
- Pantallas de esqueleto (skeleton screens).
- Actualizaciones optimistas de la interfaz.
- Soporte sin conexión (service workers).

**Fugas de memoria**:
- Limpia los escuchadores de eventos (event listeners).
- Cancela suscripciones.
- Limpia temporizadores/intervalos.
- Cancela peticiones pendientes al desmontar el componente.

**Limitación y Regulación (Throttling & Debouncing)**:
```javascript
// Limitar la búsqueda al escribir
const debouncedSearch = debounce(handleSearch, 300);

// Limitar la ejecución al desplazarse
const throttledScroll = throttle(handleScroll, 100);
```

### Estrategias de Prueba

**Prueba manual**:
- Prueba con datos extremos (muy largos, muy cortos, vacíos).
- Prueba en diferentes idiomas.
- Prueba sin conexión.
- Prueba con conexión lenta (limita la velocidad a 3G).
- Prueba con un lector de pantalla.
- Prueba la navegación solo con teclado.
- Prueba en navegadores antiguos.

**Prueba automatizada**:
- Pruebas unitarias para casos extremos.
- Pruebas de integración para escenarios de error.
- Pruebas E2E para rutas críticas.
- Pruebas de regresión visual.
- Pruebas de accesibilidad (axe, WAVE).

**IMPORTANTE**: Robustecer consiste en esperar lo inesperado. Los usuarios reales harán cosas que nunca imaginaste.

**NUNCA**:
- Asumas que la entrada de datos será perfecta (valida todo).
- Ignores la internacionalización (diseña para un público global).
- Dejes los mensajes de error genéricos ("Se produjo un error").
- Olvides los escenarios sin conexión.
- Confíes únicamente en la validación del lado del cliente.
- Uses anchos fijos para el texto.
- Asumas que la longitud del texto siempre será similar a la del inglés.
- Bloquees toda la interfaz cuando un solo componente falle.

### Verificar Robustecimiento

Prueba minuciosamente los casos extremos:

- **Texto largo**: Prueba nombres con más de 100 caracteres.
- **Emojis**: Usa emojis en todos los campos de texto.
- **RTL**: Prueba con árabe o hebreo.
- **CJK**: Prueba con chino, japonés o coreano.
- **Problemas de red**: Desactiva internet, limita la velocidad de conexión.
- **Grandes conjuntos de datos**: Prueba con más de 1000 elementos.
- **Acciones concurrentes**: Haz clic en enviar 10 veces seguidas rápidamente.
- **Errores**: Fuerza errores de la API, prueba todos los estados de error.
- **Vacío**: Elimina todos los datos, prueba los estados vacíos.

Recuerda: Estás preparando el código para la realidad de producción, no para la perfección de una demostración. Espera que los usuarios introduzcan datos extraños, pierdan la conexión a mitad del proceso y utilicen tu producto de formas inesperadas. Construye resiliencia en cada componente.

---

## Comando: /optimize

> Diagnostica y soluciona problemas de rendimiento de la interfaz de usuario en cuanto a velocidad de carga, renderizado, animaciones, imágenes y tamaño de los paquetes de código (bundles). Úsalo cuando el usuario comente que la app va lenta, con tirones (laggy/janky), problemas de rendimiento, tamaño del bundle, tiempo de carga, o cuando desee una experiencia más rápida y fluida.

Identifica y soluciona problemas de rendimiento para crear experiencias de usuario más rápidas y fluidas.

### Evaluar Problemas de Rendimiento

Comprende el rendimiento actual e identifica problemas:

1. **Medir el estado actual**:
   - **Core Web Vitals**: Puntuaciones LCP, FID/INP, CLS.
   - **Tiempo de carga**: Tiempo para interactivo (TTI), primera pintura con contenido (FCP).
   - **Tamaño del bundle**: Peso de los archivos JavaScript, CSS e imágenes.
   - **Rendimiento en tiempo de ejecución**: Tasa de fotogramas (FPS), uso de memoria, uso de CPU.
   - **Red**: Cantidad de peticiones, tamaño de los recursos (payloads), cascada de red.

2. **Identificar cuellos de botella**:
   - ¿Qué es lento? (¿La carga inicial? ¿Las interacciones? ¿Las animaciones?).
   - ¿Qué lo está causando? (¿Imágenes grandes? ¿JavaScript costoso? ¿Cálculos repetidos del diseño / layout thrashing?).
   - ¿Qué tan grave es? (¿Es perceptible? ¿Molesto? ¿Bloqueante?).
   - ¿Quién se ve afectado? (¿Todos los usuarios? ¿Solo en móviles? ¿En conexiones lentas?).

**CRÍTICO**: Mide antes y después. La optimización prematura hace perder el tiempo. Optimiza lo que realmente importa.

### Estrategia de Optimización

Crea un plan de mejora sistemático:

#### Rendimiento de Carga

**Optimizar Imágenes**:
- Usa formatos modernos (WebP, AVIF).
- Tamaño adecuado (no cargues una imagen de 3000px para mostrarla a 300px).
- Carga perezosa (lazy loading) para imágenes debajo del pliegue (below-the-fold).
- Imágenes responsivas (atributos `srcset`, elemento `picture`).
- Comprime imágenes (una calidad del 80-85% suele ser imperceptible al ojo).
- Usa una red de distribución de contenidos (CDN) para una entrega más rápida.

```html
<img 
  src="hero.webp"
  srcset="hero-400.webp 400w, hero-800.webp 800w, hero-1200.webp 1200w"
  sizes="(max-width: 400px) 400px, (max-width: 800px) 800px, 1200px"
  loading="lazy"
  alt="Imagen principal (Hero)"
/>
```

**Reducir el Paquete de JavaScript (Bundle)**:
- División de código (code splitting) por rutas o por componentes.
- Depuración de código muerto (tree shaking) para eliminar código no utilizado.
- Elimina dependencias sin usar.
- Carga perezosa del código no crítico.
- Usa importaciones dinámicas para componentes pesados.

```javascript
// Carga perezosa de un componente pesado
const HeavyChart = lazy(() => import('./HeavyChart'));
```

**Optimizar CSS**:
- Elimina CSS no utilizado.
- CSS crítico insertado directamente (inline), el resto se carga de forma asíncrona.
- Minimiza los archivos CSS.
- Usa contención CSS (`contain`) para regiones independientes de la página.

**Optimizar Fuentes**:
- Usa `font-display: swap` u `optional`.
- Crea subconjuntos de fuentes (solo los caracteres que necesites).
- Precarga las fuentes críticas.
- Usa fuentes del sistema cuando sea apropiado.
- Limita la cantidad de pesos de fuentes cargados.

```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
  font-display: swap; /* Muestra la fuente alternativa de inmediato */
  unicode-range: U+0020-007F; /* Solo caracteres latinos básicos */
}
```

**Optimizar la Estrategia de Carga**:
- Recursos críticos primero (asíncrono/diferido para lo no crítico).
- Precarga (preload) de recursos críticos.
- Prebúsqueda (prefetch) de las páginas siguientes más probables.
- Service worker para funcionamiento sin conexión y almacenamiento en caché.
- HTTP/2 o HTTP/3 para multiplexación de peticiones.

#### Rendimiento de Renderizado

**Evitar la Sacudida del Diseño (Layout Thrashing)**:
```javascript
// ❌ Mal: Alternar lecturas y escrituras (provoca reflows continuos)
elements.forEach(el => {
  const height = el.offsetHeight; // Lectura (fuerza el cálculo del diseño)
  el.style.height = height * 2; // Escritura
});

// ✅ Bien: Agrupar lecturas y luego agrupar escrituras
const heights = elements.map(el => el.offsetHeight); // Todas las lecturas
elements.forEach((el, i) => {
  el.style.height = heights[i] * 2; // Todas las escrituras
});
```

**Optimizar el Renderizado**:
- Usa la propiedad CSS `contain` para aislar regiones independientes.
- Minimiza la profundidad del DOM (las estructuras planas son más rápidas).
- Reduce el tamaño del DOM (menos elementos).
- Usa `content-visibility: auto` para listas largas.
- Desplazamiento virtual (virtual scrolling) para listas extremadamente largas (react-window, react-virtualized).

**Reducir Pintado y Composición**:
- Usa `transform` y `opacity` para las animaciones (aceleración por GPU).
- Evita animar propiedades que afecten al diseño (width, height, top, left).
- Usa `will-change` con moderación para operaciones costosas conocidas.
- Minimiza las áreas de pintado (las áreas más pequeñas se pintan más rápido).

#### Rendimiento de las Animaciones

**Aceleración por GPU**:
```css
/* ✅ Acelerado por GPU (rápido) */
.animated {
  transform: translateX(100px);
  opacity: 0.5;
}

/* ❌ Dependiente de la CPU (lento) */
.animated {
  left: 100px;
  width: 300px;
}
```

**Fluidez a 60fps**:
- Apunta a 16ms por fotograma (60fps).
- Usa `requestAnimationFrame` para animaciones mediante JavaScript.
- Regula o limita (debounce/throttle) los controladores de eventos de desplazamiento (scroll).
- Usa animaciones CSS siempre que sea posible.
- Evita ejecutar JavaScript de larga duración durante las animaciones.

**Intersection Observer**:
```javascript
// Detecta de manera eficiente cuando los elementos entran en el viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // El elemento es visible, cargarlo de forma perezosa o animarlo
    }
  });
});
```

#### Optimización en React y Frameworks

**Específico de React**:
- Usa `memo()` para evitar renderizados en componentes costosos.
- `useMemo()` y `useCallback()` para cálculos y funciones costosas.
- Virtualización para listas largas.
- División de código en las rutas.
- Evita crear funciones inline en el render.
- Usa el Profiler de React DevTools.

**Independiente del Framework**:
- Minimiza los re-renderizados.
- Limita (debounce) las operaciones costosas.
- Memoriza valores calculados.
- Carga perezosa de rutas y componentes.

#### Optimización de Red

**Reducir Peticiones**:
- Combina archivos pequeños.
- Usa sprites SVG para los iconos.
- Inserta directamente (inline) recursos críticos pequeños.
- Elimina scripts de terceros no utilizados.

**Optimizar APIs**:
- Usa paginación (evita cargar todo de golpe).
- GraphQL para solicitar únicamente los campos necesarios.
- Compresión de respuestas (gzip, brotli).
- Cabeceras de caché HTTP.
- CDN para recursos estáticos.

**Optimizar para Conexiones Lentas**:
- Carga adaptativa basada en la conexión (`navigator.connection`).
- Actualizaciones optimistas en la interfaz.
- Priorización de peticiones.
- Mejora progresiva.

### Optimización de Core Web Vitals

#### Largest Contentful Paint (LCP < 2.5s)
- Optimiza la imagen principal (hero).
- Inserta directamente (inline) el CSS crítico.
- Precarga recursos clave.
- Usa CDN.
- Renderizado del lado del servidor (SSR).

#### First Input Delay (FID < 100ms) / INP (< 200ms)
- Divide las tareas largas.
- Difiere el JavaScript no crítico.
- Usa web workers para cálculos pesados.
- Reduce el tiempo de ejecución de JavaScript.

#### Cumulative Layout Shift (CLS < 0.1)
- Establece dimensiones (ancho y alto) en imágenes y videos.
- No inyectes contenido por encima del contenido ya existente.
- Usa la propiedad CSS `aspect-ratio`.
- Reserva espacio para anuncios o elementos incrustados.
- Evita animaciones que provoquen cambios en el diseño.

```css
/* Reservar espacio para la imagen */
.image-container {
  aspect-ratio: 16 / 9;
}
```

### Monitoreo de Rendimiento

**Herramientas recomendadas**:
- Chrome DevTools (Lighthouse, pestaña de Rendimiento).
- WebPageTest.
- Core Web Vitals (Chrome UX Report).
- Analizadores de bundles (webpack-bundle-analyzer).
- Monitoreo de rendimiento (Sentry, DataDog, New Relic).

**Métricas clave**:
- LCP, FID/INP, CLS (Core Web Vitals).
- Tiempo para interactivo (TTI).
- Primera pintura con contenido (FCP).
- Tiempo total de bloqueo (TBT).
- Tamaño del bundle.
- Cantidad de peticiones.

**IMPORTANTE**: Mide en dispositivos reales y bajo condiciones de red reales. Chrome en escritorio con una conexión rápida no es representativo de tus usuarios.

**NUNCA**:
- Optimices sin medir (optimización prematura).
- Sacrifiques la accesibilidad por el rendimiento.
- Rompas la funcionalidad mientras optimizas.
- Uses `will-change` en todas partes (crea nuevas capas y consume memoria).
- Cargues de forma perezosa (lazy load) el contenido que está por encima del pliegue (above-the-fold).
- Te enfoques en micro-optimizaciones mientras ignoras los problemas principales (optimiza primero el cuello de botella más grande).
- Te olvides del rendimiento móvil (suelen ser dispositivos y conexiones más lentas).

### Verificar Mejoras

Prueba que las optimizaciones funcionen:

- **Métricas antes y después**: Compara las puntuaciones de Lighthouse.
- **Monitoreo de usuarios reales**: Registra las mejoras reales en los usuarios.
- **Diferentes dispositivos**: Prueba en un Android de gama baja, no solo en un iPhone de última generación.
- **Conexiones lentas**: Limita la conexión a 3G y evalúa la experiencia.
- **Sin regresiones**: Asegúrate de que todo siga funcionando como se espera.
- **Percepción del usuario**: ¿La aplicación se *siente* más rápida?

Recuerda: El rendimiento es una funcionalidad. Las experiencias rápidas se sienten más receptivas, pulidas y profesionales. Optimiza de manera sistemática, mide implacablemente y prioriza el rendimiento percibido por el usuario.

---

## Comando: /polish

> Realiza una ronda final de control de calidad corrigiendo problemas de alineación, espaciado, consistencia y detalles minuciosos antes de publicar. Úsalo cuando el usuario comente sobre pulir, dar toques finales, revisión previa al lanzamiento, que algo se ve raro o cuando desee pasar de un buen resultado a uno excelente.

### PREPARACIÓN OBLIGATORIA

Aplica la sección «Principios base» de este skill — contiene los principios de diseño, antipatrones y el **Protocolo de Recopilación de Contexto**. Sigue el protocolo antes de proceder — si aún no existe un contexto de diseño, DEBES ejecutar el modo Teach (sección «Principios base») primero. Adicionalmente, recopila: el nivel de exigencia de calidad (MVP vs. producto insignia).

---

Realiza una ronda final meticulosa para detectar todos los pequeños detalles que diferencian el trabajo aceptable del excelente. La diferencia entre algo publicado y algo pulido.

### Descubrimiento del Sistema de Diseño

Antes de pulir, comprende el sistema sobre el que vas a trabajar:

1. **Buscar el sistema de diseño**: Busca documentación del sistema de diseño, librerías de componentes, guías de estilo o definiciones de tokens. Estudia los patrones principales: tokens de color, escala de espaciado, estilos tipográficos, API de componentes.
2. **Anotar las convenciones**: ¿Cómo se importan los componentes compartidos? ¿Qué escala de espaciado se utiliza? ¿Qué colores provienen de tokens en lugar de valores fijos (hardcoded)? ¿Qué patrones de interacción y movimiento están establecidos?
3. **Identificar desviaciones (drift)**: ¿Dónde se desvía la funcionalidad objetivo con respecto al sistema? Valores fijos que deberían ser tokens, componentes personalizados que duplican a los compartidos, espaciados que no coinciden con la escala.

Si existe un sistema de diseño, el pulido debe alinear la funcionalidad con él. Si no existe ninguno, realiza el pulido respetando las convenciones visibles en el código base.

### Evaluación Previa al Pulido

Comprende el estado actual y los objetivos:

1. **Revisar completitud**:
   - ¿Es funcionalmente completo?
   - ¿Hay problemas conocidos que deban conservarse (márcalos con TODOs)?
   - ¿Cuál es el nivel de exigencia de calidad? (¿Un MVP o una funcionalidad insignia?).
   - ¿Cuándo se lanza? (¿De cuánto tiempo disponemos para pulir?).

2. **Identificar áreas a pulir**:
   - Inconsistencias visuales.
   - Problemas de espaciado y alineación.
   - Ausencia de estados de interacción.
   - Inconsistencias en los textos (copy).
   - Casos extremos y estados de error.
   - Fluidez en las cargas y transiciones.

**CRÍTICO**: El pulido es el último paso, no el primero. No pulas código que no sea funcionalmente completo.

### Pulir Sistemáticamente

Trabaja a través de estas dimensiones metódicamente:

#### Alineación Visual y Espaciado

- **Alineación perfecta al píxel**: Todo se alinea con respecto a la cuadrícula.
- **Espaciado consistente**: Todos los huecos (gaps) usan la escala de espaciado (sin huecos aleatorios de 13px).
- **Alineación óptica**: Ajusta según el peso visual (los iconos pueden necesitar desplazamientos para centrarse ópticamente).
- **Consistencia responsiva**: El espaciado y la alineación funcionan en todos los breakpoints.
- **Adherencia a la cuadrícula**: Los elementos encajan con la cuadrícula base.

**Verificación**:
- Activa la superposición de cuadrícula y verifica la alineación.
- Comprueba el espaciado con el inspector del navegador.
- Realiza pruebas en múltiples tamaños de pantalla.
- Busca elementos que se "sientan" descentrados o raros.

#### Refinamiento de la Tipografía

- **Consistencia en la jerarquía**: Los mismos elementos usan los mismos tamaños y pesos en todo el sitio.
- **Longitud de línea**: Entre 45 y 75 caracteres para el texto del cuerpo.
- **Altura de línea (line-height)**: Adecuada para el tamaño de la fuente y el contexto.
- **Viudas y huérfanas**: Evita palabras sueltas en la última línea de un párrafo.
- **Separación de palabras**: Adecuada para el idioma y el ancho de la columna.
- **Interletraje (Kerning)**: Ajusta el espacio entre letras donde sea necesario (especialmente en titulares).
- **Carga de fuentes**: Evita parpadeos de texto invisible (FOIT) o texto sin estilo (FOUT).

#### Color y Contraste

- **Relaciones de contraste**: Todo el texto debe cumplir con los estándares WCAG.
- **Uso consistente de tokens**: Sin colores fijos en el código; todos deben usar tokens de diseño.
- **Consistencia del tema**: Debe funcionar correctamente en todas las variantes del tema (claro/oscuro).
- **Significado del color**: Mismos colores significan lo mismo en todo el sitio.
- **Enfoque (Focus) accesible**: Indicadores de enfoque visibles y con suficiente contraste.
- **Neutros teñidos**: Evita el gris puro o el negro puro; añade un sutil tinte de color (croma de 0.01).
- **Gris sobre color**: Nunca coloques texto gris sobre fondos de color; usa un tono de ese color o transparencia.

#### Estados de Interacción

Cada elemento interactivo necesita definir todos sus estados:

- **Predeterminado (Default)**: Estado en reposo.
- **Hover**: Retroalimentación sutil al pasar el cursor (color, escala, sombra).
- **Enfoque (Focus)**: Indicador de enfoque por teclado (nunca lo elimines sin proporcionar un sustituto).
- **Activo (Active)**: Retroalimentación al hacer clic o pulsar.
- **Desactivado (Disabled)**: Claramente no interactivo.
- **Cargando (Loading)**: Retroalimentación para acciones asíncronas.
- **Error**: Estado de validación o error.
- **Éxito**: Finalización exitosa.

**La falta de estados genera confusión y rompe la experiencia de usuario**.

#### Microinteracciones y Transiciones

- **Transiciones fluidas**: Todos los cambios de estado deben estar animados adecuadamente (150-300ms).
- **Suavizado (Easing) consistente**: Usa ease-out-quart/quint/expo para una desaceleración natural. Nunca uses rebotes (bounce) o efectos elásticos, ya que se ven anticuados.
- **Sin tirones**: Animaciones a 60fps; anima únicamente `transform` y `opacity`.
- **Movimiento adecuado**: El movimiento sirve a un propósito, no es mera decoración.
- **Movimiento reducido**: Respeta la preferencia `prefers-reduced-motion`.

#### Contenido y Copy

- **Terminología consistente**: Las mismas cosas deben llamarse igual en todas partes.
- **Mayúsculas consistentes**: Uso coherente de mayúsculas en títulos o en frases iniciales.
- **Gramática y ortografía**: Sin errores tipográficos o faltas de ortografía.
- **Longitud apropiada**: Ni demasiado detallado ni demasiado escueto.
- **Puntuación consistente**: Puntos finales en frases, evita puntos en las etiquetas de los botones (a menos que todas las lleven).

#### Iconos e Imágenes

- **Estilo consistente**: Todos los iconos deben pertenecer a la misma familia o tener un estilo visual coincidente.
- **Tamaño adecuado**: Iconos con tamaños consistentes según el contexto.
- **Alineación correcta**: Los iconos deben alinearse ópticamente con el texto adyacente.
- **Texto alternativo**: Todas las imágenes deben tener texto alternativo descriptivo.
- **Estados de carga**: Las imágenes no deben causar saltos en el diseño (CLS); usa relaciones de aspecto adecuadas.
- **Soporte de alta definición (Retina)**: Recursos a 2x para pantallas de alta densidad de píxeles.

#### Formularios y Entradas

- **Consistencia de etiquetas**: Todos los campos de entrada deben estar correctamente etiquetados.
- **Indicadores de obligatoriedad**: Claros y consistentes.
- **Mensajes de error**: Útiles y consistentes.
- **Orden de tabulación**: Navegación lógica mediante teclado.
- **Enfoque automático (Auto-focus)**: Adecuado (no abuses de él).
- **Momento de validación**: Consistente (al perder el foco / blur vs. al enviar / submit).

#### Casos Extremos y Estados de Error

- **Estados de carga**: Todas las acciones asíncronas deben tener retroalimentación de carga.
- **Estados vacíos**: Diseños atractivos y de ayuda, evita dejar espacios vacíos sin contenido.
- **Estados de error**: Mensajes de error claros con opciones de recuperación.
- **Estados de éxito**: Confirmación de acciones exitosas.
- **Contenido largo**: Capacidad para manejar nombres, descripciones, etc., extremadamente largos.
- **Sin contenido**: Capacidad para manejar la falta de datos con elegancia.
- **Sin conexión**: Manejo adecuado de la falta de conexión (si aplica).

#### Responsividad

- **Todos los breakpoints**: Realiza pruebas en móvil, tablet y escritorio.
- **Áreas táctiles**: Mínimo de 44x44px en dispositivos táctiles.
- **Texto legible**: Texto no menor a 14px en móvil.
- **Sin desplazamiento horizontal**: El contenido debe ajustarse al viewport.
- **Ajuste lógico**: El contenido se adapta de forma lógica al cambiar el tamaño.

#### Rendimiento

- **Carga inicial rápida**: Optimiza la ruta crítica.
- **Sin cambios en el diseño**: Los elementos no deben saltar después de cargar (CLS).
- **Interacciones fluidas**: Sin retrasos ni tirones.
- **Imágenes optimizadas**: Formatos y tamaños adecuados.
- **Carga perezosa**: Carga perezosa del contenido que queda fuera de la pantalla.

#### Calidad del Código

- **Eliminar console.logs**: Evita mensajes de depuración en producción.
- **Eliminar código comentado**: Limpia el código muerto.
- **Eliminar importaciones sin usar**: Limpia las dependencias no utilizadas.
- **Nombres consistentes**: Las variables y funciones deben seguir las convenciones establecidas.
- **Seguridad tipográfica**: Evita el tipo `any` en TypeScript o errores ignorados.
- **Accesibilidad**: Etiquetas ARIA correctas e HTML semántico.

### Lista de Verificación de Pulido

Revisa de manera sistemática:

- [ ] Alineación visual perfecta en todos los breakpoints.
- [ ] El espaciado utiliza tokens de diseño de forma consistente.
- [ ] Jerarquía tipográfica consistente.
- [ ] Todos los estados de interacción implementados.
- [ ] Todas las transiciones fluidas (60fps).
- [ ] Los textos son coherentes y están pulidos.
- [ ] Los iconos son consistentes y tienen el tamaño adecuado.
- [ ] Todos los formularios están etiquetados y validados correctamente.
- [ ] Los estados de error son de utilidad.
- [ ] Los estados de carga son claros.
- [ ] Los estados vacíos son acogedores.
- [ ] Las áreas táctiles tienen un mínimo de 44x44px.
- [ ] Las relaciones de contraste cumplen con WCAG AA.
- [ ] La navegación por teclado funciona correctamente.
- [ ] Indicadores de enfoque visibles.
- [ ] Sin errores ni advertencias en la consola.
- [ ] Sin cambios de diseño al cargar (CLS).
- [ ] Funciona en todos los navegadores soportados.
- [ ] Respeta la preferencia de movimiento reducido.
- [ ] El código está limpio (sin TODOs, console.logs o código comentado).

**IMPORTANTE**: El pulido reside en los detalles. Haz zoom. Observa de cerca. Usa la app tú mismo. Los pequeños detalles marcan la diferencia.

**NUNCA**:
- Pulas antes de que la funcionalidad sea completa.
- Dediques horas a pulir si el lanzamiento es en 30 minutos (haz triaje).
- Introduzcas errores (bugs) mientras pules (realiza pruebas exhaustivas).
- Ignores problemas sistemáticos (si el espaciado está mal en todas partes, corrige el sistema).
- Dejes partes toscas mientras perfeccionas una sola cosa (mantén un nivel de calidad consistente).
- Crees componentes personalizados de un solo uso cuando ya existan equivalentes en el sistema de diseño.
- Uses valores fijos (hardcode) que deberían ser tokens de diseño.

### Verificación Final

Antes de marcar la tarea como completada:

- **Úsalo tú mismo**: Interactúa realmente con la funcionalidad.
- **Prueba en dispositivos reales**: No te limites a las DevTools del navegador.
- **Pide a otra persona que lo revise**: Una mirada fresca detecta cosas nuevas.
- **Compara con el diseño original**: Verifica que coincida con el diseño previsto.
- **Prueba todos los estados**: No te limites a probar la ruta feliz.

### Limpieza

Después de pulir, asegura la calidad del código:

- **Reemplaza implementaciones personalizadas**: Si el sistema de diseño proporciona un componente que habías reimplementado, cámbialo por la versión compartida.
- **Elimina código huérfano**: Borra estilos, componentes o archivos que ya no se utilicen tras el pulido.
- **Consolida tokens**: Si introdujiste nuevos valores, comprueba si deberían convertirse en tokens.
- **Verifica el principio DRY**: Busca duplicaciones que se hayan podido introducir al pulir y consolídalas.

Recuerda: Tienes una atención al detalle impecable y un gusto exquisito. Pule hasta que la experiencia se sienta natural, se vea intencionada y funcione a la perfección. Cuida los detalles; importan de verdad.
