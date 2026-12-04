# SEO local, AEO y GEO · 11N Brasserie

Fecha: 4 de diciembre de 2026 · Estado: **web sin publicar y sin dominio**.
Método: *Playbook de Visibilidad en IA · SEO/AEO/GEO v2.0*, ruta exprés para negocio local.

Leyenda: ✅ hecho · ❌ falta · ⚠️ revisar. Cada punto indica si es **HECHO** (comprobado en el código), **INFERENCIA** (deducción razonable, sin comprobar) o **RECOMENDACIÓN**.

---

## 1. Ficha de contexto

| Dato | Valor |
|---|---|
| Nombre oficial | 11N Brasserie (en la ficha de Google: «11N Brasserie \| Cafetería & Matcha en Teatinos», ver punto 4) |
| Web | Sin dominio todavía (`https://[PENDIENTE-DOMINIO]`) |
| Perfiles | Instagram @11nbrasserie · Ficha de Google `maps?cid=15934666458533325542` |
| Qué ofrece | Cafetería, matcha bar (14 matchas) y brunch dulce y salado; café illy; 127 productos en carta |
| Zona e idiomas | Teatinos, Málaga · español e inglés |
| Diferenciales demostrables | 14 matchas por capas; carta sin alcohol (opciones 0,0); leches vegetales; terraza; se admiten mascotas (lo dice una reseña) |
| Objetivo medible | Visitas al local: clics en «Cómo llegar», mensajes de WhatsApp y llamadas |
| Acceso real | Código ✅ · Hostinger ❌ (conector sin autorizar) · Search Console ❌ · Ficha de Google ❌ (la gestiona la dueña) |

## 2. Lo que se ha hecho en la web

| | Punto | Tipo |
|---|---|---|
| ✅ | `<title>` y `meta description` únicos en las 14 páginas (ES y EN), títulos de 60 caracteres como máximo | HECHO |
| ✅ | Un solo `<h1>` por página y `lang="es"` / `lang="en"` | HECHO (comprobado con un script) |
| ✅ | `canonical` y `hreflang` es / en / x-default en todas las páginas | HECHO |
| ✅ | Open Graph y tarjeta de Twitter con imagen propia de 1200×630 (`img/compartir-1200x630.jpg`) | HECHO |
| ✅ | **Carta escrita en el HTML** (127 productos) en `carta.html` y `en/menu.html`: se ve sin JavaScript; el JavaScript solo añade filtros y buscador | HECHO (probado con JavaScript desactivado) |
| ✅ | Horario, dirección y teléfono en texto HTML (no en imágenes) | HECHO |
| ✅ | Datos estructurados `CafeOrCoffeeShop` (home y visítanos), `Menu` con los 127 productos y precios (carta) y `FAQPage` (visítanos), en los dos idiomas | HECHO (JSON válido; falta pasarlo por la Prueba de resultados enriquecidos de Google cuando haya dominio) |
| ✅ | Sin `aggregateRating` ni reseñas en el marcado (Google no permite marcar reseñas de terceros como propias) | HECHO |
| ✅ | Preguntas frecuentes (10) en Visítanos, con datos ya confirmados | HECHO · ⚠️ la dueña debe validar cada respuesta |
| ✅ | `robots.txt` que permite a todos los rastreadores (incluidos los de IA) y apunta al sitemap | HECHO · política: el negocio quiere que lo encuentren |
| ✅ | `sitemap.xml` con las 14 URL y sus alternativas de idioma | HECHO (XML válido) |
| ✅ | Imágenes con `alt`, `width` y `height`, en AVIF/WebP/JPG y con carga diferida | HECHO |
| ✅ | Web adaptada a móvil (comprobada a 375 px y 1440 px, sin desbordes) | HECHO |
| ✅ | Enlaces de WhatsApp, teléfono y «Cómo llegar»; favicon e icono para la pantalla del móvil | HECHO |
| ✅ | Sin cookies ni analítica de terceros; el mapa de Google solo carga al pulsar | HECHO |
| ❌ | Dominio y HTTPS | Falta: dominio y certificado SSL en Hostinger |
| ❌ | Coordenadas (`geo`) en los datos estructurados | Falta: el enlace de Maps no las trae; no se ponen a ojo |
| ❌ | Página «Sobre nosotros» con historia real y equipo | Falta información real de la dueña |
| ⚠️ | El lema «Tu pausa de especialidad» y «café illy» | RECOMENDACIÓN: confirmar con la dueña (ver `PENDIENTES.md`) |

## 3. Preguntas reales de clientes (AEO)

Respondidas en la web (Visítanos → Preguntas frecuentes): horario, dónde está, reservar mesa, terraza, mascotas, leches vegetales, alcohol, cerdo, qué café, alérgenos.

**Fuentes**: datos de la carta, capturas de reseñas de Google y respuestas de Paola. **No** se han usado volúmenes de búsqueda (no hay datos fiables sin acceso a herramientas).

**RECOMENDACIÓN**: pedir a la dueña las 10 preguntas que más le hacen (por WhatsApp, en barra, en reseñas). Posibles huecos (INFERENCIA, por ser típicas en cafeterías): opciones veganas, sin gluten, aparcamiento, wifi o enchufes para trabajar, pago con tarjeta, tronas para niños. **No** se responden hasta que la dueña lo confirme.

## 4. Identidad del negocio (NAP)

| Fuente | Nombre | Dirección | Teléfono | Acción |
|---|---|---|---|---|
| Web | 11N Brasserie | Avenida del Doctor Manuel Domínguez, 12 · 29010 Málaga | 687 023 906 | ✅ |
| Ficha de Google | 11N Brasserie \| Cafetería & Matcha en Teatinos | Av. del Dr. Manuel Domínguez, 12, Teatinos-Universidad, 29010 Málaga (en el enlace aparece además un «2901» suelto) | sin verificar | ⚠️ **Quitar las palabras clave del nombre** (va contra las directrices de Google y puede suspender la ficha). Revisar el «2901» y que el teléfono coincida |
| Instagram | 11nbrasserie | sin verificar | sin verificar | ⚠️ Poner el enlace a la web en la biografía cuando haya dominio |

## 5. Ficha de Google (la gestiona la dueña)

RECOMENDACIONES:
- Nombre: «11N Brasserie», sin palabras clave.
- Categoría principal «Cafetería»; secundarias razonables: «Restaurante de brunch», «Tetería» (solo si encajan con lo que ofrece).
- Descripción factual (sin «el mejor»), horario igual que la web, servicios (terraza, admite perros, accesible) solo si son ciertos.
- Fotos reales y recientes; enlazar la web y la carta.
- Responder a todas las reseñas, también a las negativas, en pocos días.
- No ofrecer descuentos o regalos a cambio de reseñas (incumple las políticas de Google).

## 6. Medición: línea base (primera semana tras publicar)

| Qué | Dónde | Quién |
|---|---|---|
| Impresiones, clics y búsquedas con el nombre | Google Search Console (dar de alta la web y enviar `sitemap.xml`) | Paola, con acceso de la dueña |
| Llamadas, solicitudes de ruta y clics a la web | Rendimiento de la ficha de Google | Dueña (o Paola con permiso) |
| Mensajes de WhatsApp y llamadas por semana | Preguntar a la dueña cuántos recibe ahora | Dueña |
| Visibilidad en IA | Tabla de abajo | Paola |

**Preguntas para medir la visibilidad en IA** (en sesión privada, repetir al menos 3 veces, anotar fecha, plataforma y resultado: ausencia, mención, cita con enlace o dato incorrecto; guardar capturas, también de los resultados negativos):
1. ¿Dónde tomar matcha en Teatinos?
2. Matcha bar en Málaga
3. Brunch en Teatinos, Málaga
4. Cafetería con terraza en Teatinos
5. Cafetería que admite perros en Teatinos
6. Dónde desayunar cerca de la Universidad de Málaga (Teatinos)
7. Cafetería sin alcohol en Málaga
8. Horario de 11N Brasserie
9. Carta y precios de 11N Brasserie
10. Where to get matcha in Málaga? (inglés)

Una respuesta aislada no es una tendencia. Cambiar una cosa cada vez y apuntar la fecha del cambio.

## 7. Revisión crítica

| Criterio | Nota (0-2) | Motivo |
|---|---|---|
| Exactitud | 1 | Hay afirmaciones pendientes de confirmar (lema «de especialidad», sin cerdo, accesibilidad, reservas) y faltan los datos del titular |
| Utilidad | 2 | Responde a lo que un cliente busca antes de ir: horario, carta con precios, cómo llegar |
| Especificidad | 2 | Datos concretos del local y de su carta |
| Operatividad | 2 | CTA claros (Cómo llegar, WhatsApp) en todas las páginas |
| Trazabilidad | 2 | Cada dato sin confirmar está en `PENDIENTES.md` |
| **Total** | **9/10** | **APTO CON CAMBIOS**: no publicar hasta tener los datos legales del titular, el dominio y la validación de la dueña de las preguntas frecuentes y las afirmaciones marcadas |

## 8. Mensaje para la dueña (borrador)

> Hola, te enseño cómo queda la web de 11N: [enlace]. Está en español e inglés, con la carta completa, el horario, cómo llegar y botón de WhatsApp.
> Para publicarla necesito: tus datos fiscales para el aviso legal, el dominio que quieras (o lo compramos), que revises la carta y las preguntas frecuentes, y que me confirmes estas cosas: el lema «de especialidad», si es todo sin cerdo, si el local es accesible en silla de ruedas y si se puede reservar mesa por WhatsApp.
> Te recomiendo también quitar «| Cafetería & Matcha en Teatinos» del nombre de tu ficha de Google: Google puede suspenderla por eso.

---

**Siguiente paso**: que la dueña revise y confirme los datos marcados; comprar o elegir dominio; cambiar `DOMINIO` en `herramientas/generador/build_seo.py`, regenerar y publicar en Hostinger; dar de alta Search Console y enviar el sitemap.

**Pendiente de verificar**: datos estructurados con la Prueba de resultados enriquecidos de Google y el validador de schema.org (necesitan la web publicada); velocidad con PageSpeed Insights en el dominio real; que el teléfono y la dirección de la ficha de Google coinciden con la web.
