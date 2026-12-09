# SEO local, AEO y GEO · Fisioterapia Margel

**Fecha:** 9 de diciembre de 2026 · **Estado de la web:** demo sin publicar, sin dominio
**Método:** skill *seo-local-publicacion* (ruta exprés del *Playbook de Visibilidad en IA v2.0*).
**Etiquetas:** HECHO = comprobado en el código o en el material · INFERENCIA = deducido · RECOMENDACIÓN = propuesta.

---

## 1. Ficha de contexto

| Dato | Valor |
|---|---|
| Nombre oficial | Fisioterapia Margel (HECHO: ficha de Google e Instagram) |
| Qué ofrece | Fisioterapia general y musculoesquelética, deportiva, invasiva ecoguiada (EPI/EPTE, neuromodulación, punción seca), ecografía, INDIBA®, osteopatía y ATM (HECHO) |
| Zona | Puerto de la Torre, Málaga (HECHO) · Idioma: español |
| Objetivo medible | Citas reservadas en el calendario de Google + WhatsApp + llamadas (RECOMENDACIÓN: pedir a Ignacio cuántas recibe al mes desde la apertura) |
| Diferenciales demostrables | Fisioterapia invasiva **guiada con ecógrafo**, INDIBA® y osteopatía para bebés (HECHO: aparecen en sus posts). Formación y experiencia: **desconocido** |
| Acceso real | Código ✅ · Hostinger ❌ · Search Console ❌ · Ficha de Google ❌ (la gestiona Ignacio) |

## 2. Checklist

### En la web (comprobado en el código generado)
- ✅ `<title>` únicos y de menos de 60 caracteres. Portada: «Fisioterapia en Puerto de la Torre, Málaga | Margel» (51). HECHO
- ✅ `meta description` única en cada página, de menos de 155 caracteres (la de la portada tiene 145). HECHO
- ✅ Un solo `<h1>` por página y `lang="es"`. HECHO
- ✅ Servicios, lesiones, preguntas frecuentes, dirección y teléfono en texto HTML. Se ven sin JavaScript (comprobado con Playwright). HECHO
- ✅ Todas las imágenes tienen `alt`, `width` y `height`, en AVIF, WebP y JPG a 480, 800 y 1200 px. HECHO
- ✅ JSON-LD con el tipo **`Physiotherapy`**. Es subtipo de `MedicalBusiness` → `LocalBusiness`, comprobado en el repositorio oficial de schema.org (`med-health-core.ttl`, extensión de salud). Incluye dirección, teléfono, mapa, Instagram, acción de reservar y catálogo de servicios **sin precios**. HECHO
- ✅ `FAQPage` con las 10 preguntas visibles en la página. HECHO
- ✅ **No** hay `aggregateRating` ni reseñas en el marcado: la clínica aún no tiene reseñas. HECHO
- ✅ **No** hay coordenadas `geo`, porque no las tenemos confirmadas. HECHO
- ✅ `robots.txt` con una política explícita: se permite a todos los bots, también a los de IA, porque la clínica quiere que la encuentren. HECHO
- ✅ `.htaccess` para Hostinger: obliga a usar HTTPS, define los tipos AVIF, WebP y WOFF2, la caché y la compresión. HECHO (⚠️ hay que probarlo en el servidor real)
- ✅ Imagen para compartir en redes (`og-margel.jpg`, 1200×630) y favicon. HECHO
- ✅ Sin cookies propias ni analítica. El mapa de Google solo se carga al pulsar el botón. HECHO
- ✅ Los enlaces `tel:`, WhatsApp (con el mensaje ya escrito), «Cómo llegar» y el calendario de citas funcionan. No hay enlaces internos rotos (comprobado). HECHO
- ✅ Funciona en móvil (375 px), iPad (1000 px) y ordenador (1440 px), sin scroll horizontal. HECHO
- ❌ `canonical`, `og:url`, `og:image` absoluta y `sitemap.xml`. **Se generan solos** al escribir el dominio en `data/site.json`; probado con un dominio de prueba. Bloqueante: no hay dominio.
- ❌ Horario en la web y en `openingHoursSpecification`. Falta el horario; en cuanto se escriba en `data/site.json`, se rellena solo.
- ⚠️ 3 respuestas de las preguntas frecuentes están sin validar: volante médico, si duele la punción y qué llevar a la primera sesión.
- ⚠️ `hreflang`: no aplica mientras la web esté solo en español.

### Fuera de la web (lo hace Ignacio o tú, con su permiso)
- ❌ Corregir la dirección de Instagram («C/ Balzac, 8» → «C. Eurípides, 1»).
- ❌ Search Console: dar de alta el dominio y enviar `sitemap.xml`. Si se puede, también Bing Webmaster Tools (Bing alimenta a algunos asistentes de IA). INFERENCIA: Copilot usa Bing; con otros asistentes no está confirmado.
- ⚠️ Ficha de Google:
  - Categoría principal «Fisioterapeuta» (por verificar en la ficha).
  - Horario.
  - Servicios: los mismos 6 de la web.
  - Fotos reales: fachada con el letrero, sala, Ignacio.
  - Web enlazada cuando exista.
- ⚠️ El nombre de la ficha parece «Fisioterapia Margel», sin palabras clave añadidas. Lo he visto en la captura de la descripción; hay que comprobarlo en la ficha.
- ❌ Plan de reseñas: pedirlas a pacientes reales al terminar el tratamiento, sin regalos ni descuentos a cambio, y responderlas todas.

## 3. Nombre, dirección y teléfono (NAP)

| Fuente | Nombre | Dirección | Teléfono | Acción |
|---|---|---|---|---|
| Web | Fisioterapia Margel | C. Eurípides, 1, 29190 Málaga | 679 09 36 02 | ✅ Referencia |
| Ficha de Google | Fisioterapia Margel | C. Euripides, 1, Puerto de la Torre, 29190 Málaga | 679 09 36 02 (dado por Paola; no se ve en la captura) | ⚠️ Comprobar el teléfono. Si se puede, poner tilde en «Eurípides» (menor) |
| Instagram | Fisioterapia Margel \| Málaga | **C/ Balzac, 8** (post «Próxima apertura») | No visible | ❌ **Corregir la dirección**. El «\| Málaga» del nombre de perfil es aceptable en Instagram |

## 4. Preguntas reales (AEO)

Las preguntas frecuentes de la web responden en la primera frase, para que se entiendan solas. **RECOMENDACIÓN:** después de un mes abierto, pedirle a Ignacio las 10 preguntas que más le hacen por teléfono y WhatsApp, y cambiar las que no se usen. No hay datos de volumen de búsqueda y no me los invento.

## 5. Medir la visibilidad en IA (línea base)

**Cómo:** en sesión privada, en ChatGPT, Gemini, Perplexity y Copilot, 3 veces cada pregunta. Apuntar fecha, plataforma y resultado (no aparece / la menciona / la cita con enlace / da un dato incorrecto) y guardar capturas, también de los resultados negativos.
**Línea base esperada (INFERENCIA):** 0 apariciones, porque la clínica abre el 11/12/2026 y no tiene web publicada ni reseñas.

1. ¿Qué fisioterapeuta me recomiendas en Puerto de la Torre, Málaga?
2. ¿Dónde puedo hacerme punción seca en Puerto de la Torre?
3. ¿Hay alguna clínica con INDIBA en Puerto de la Torre o en el norte de Málaga?
4. Fisioterapia deportiva cerca de Puerto de la Torre
5. ¿Dónde hacen osteopatía para bebés en Málaga?
6. Tengo codo de tenista: ¿dónde hacen electrólisis percutánea ecoguiada en Málaga?
7. Fisioterapeuta para el bruxismo y la ATM en Málaga
8. ¿Dónde está Fisioterapia Margel y cómo pido cita?
9. ¿Qué tratamientos ofrece Fisioterapia Margel?
10. Creo que tengo una rotura fibrilar: ¿dónde me la valoran con ecografía en Málaga?

Además: impresiones y clics en Search Console, y llamadas, rutas y clics a la web en la ficha de Google. Cambiar una sola cosa cada vez y apuntar la fecha.

## 6. Revisión crítica

| Criterio | 0-2 | Por qué |
|---|---|---|
| Exactitud | 1 | Todo viene de sus posts y de la ficha, pero 3 preguntas frecuentes y las definiciones de lesiones están sin validar |
| Utilidad | 2 | Responde a qué hacen, dónde están y cómo pedir cita |
| Especificidad | 2 | Técnicas, zona y servicios concretos; sin frases genéricas |
| Operatividad | 1 | Faltan horario y precios orientativos, que es lo que más pregunta un paciente |
| Trazabilidad | 2 | Cada texto tiene su fuente anotada en `data/oferta.json` |
| **Total** | **8/10** | **APTO CON CAMBIOS**: publicar cuando estén el horario, la dirección de Instagram corregida y las preguntas frecuentes validadas |

## 7. Borrador de mensaje para Ignacio

> Hola, Ignacio. Te enseño la web que he preparado para Fisioterapia Margel: [enlace].
> Está pensada para que la gente pida cita directamente en tu calendario de Google, por WhatsApp o llamando, y para que te encuentren en Google y en asistentes como ChatGPT cuando busquen fisioterapia en Puerto de la Torre.
>
> Para dejarla lista necesitaría que me confirmaras:
> 1. Tu horario (y si cierras algún día en Navidad).
> 2. Si quieres publicar precios orientativos o prefieres darlos al pedir cita.
> 3. Tu número de colegiado y la formación que quieras que aparezca.
> 4. Los datos del titular para el aviso legal (nombre o razón social, NIF y correo).
> 5. El logo en SVG o PDF, una foto de la fachada y una foto horizontal de la sala.
> 6. Si trabajas con mutuas o seguros.
> 7. Que revises 3 respuestas de las preguntas frecuentes (te las marco).
>
> Un detalle importante: en Instagram pone «C/ Balzac, 8» y en Google «C. Eurípides, 1». Conviene que las dos digan lo mismo, porque Google lo tiene en cuenta y los pacientes se pueden confundir.
>
> No te puedo prometer posiciones en Google ni salir en ChatGPT: nadie puede garantizarlo. Lo que sí hace la web es ponérselo fácil a los buscadores y medir los resultados desde el primer día.

---

**Siguiente paso:** conseguir el dominio, el horario y la corrección de Instagram; después, publicar en Hostinger y dar de alta Search Console.
**Pendiente de verificar:** el `.htaccess` en el servidor real, la categoría y el teléfono de la ficha de Google, y la validación del JSON-LD con la Prueba de resultados enriquecidos de Google (desde aquí no tengo acceso a esa herramienta).
