/* =========================================================
   11N Brasserie · main.js
   - Horario de hoy (hora de Madrid) y cierres temporales
   - Menú móvil
   - Cabecera con borde al hacer scroll
   - Aparición suave de secciones
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- 1. HORARIO (editar aquí) ----------
     Días: 0 = domingo, 1 = lunes … 6 = sábado.
     Cada día es una lista de tramos ["apertura", "cierre"]. */
  var HORARIO = {
    0: [["10:00", "13:30"], ["17:00", "21:00"]],
    1: [],
    2: [["10:00", "13:30"], ["17:00", "21:00"]],
    3: [["10:00", "13:30"], ["17:00", "21:00"]],
    4: [["10:00", "13:30"], ["17:00", "21:00"]],
    5: [["10:00", "13:30"], ["17:00", "21:00"]],
    6: [["10:00", "13:30"], ["17:00", "21:00"]]
  };

  /* Cierres temporales (vacaciones, festivos). Fechas en formato AAAA-MM-DD,
     ambas incluidas. Borra la entrada cuando pase.
     Fuente: publicación de Instagram "Volvemos el 9 de diciembre".
     [PENDIENTE: confirmar la fecha de inicio con el dueño] */
  var CIERRES = [
    {
      desde: "2026-12-01",
      hasta: "2026-12-08",
      es: "Cerrado por vacaciones · volvemos el miércoles 9 de diciembre",
      en: "Closed for holidays · back on Wednesday 9 December"
    }
  ];

  var ZONA = "Europe/Madrid";
  var lang = (document.documentElement.lang || "es").slice(0, 2) === "en" ? "en" : "es";

  var TXT = {
    es: {
      abiertoHasta: "Abierto ahora · cierra a las {h}",
      abreHoy: "Abre hoy a las {h}",
      abreA: "Abre a las {h}",
      cerradoHoy: "Hoy cerrado ({dia}) · abrimos {cuando} a las {h}",
      cerradoYa: "Cerrado · abrimos {cuando} a las {h}",
      manana: "mañana",
      el: "el {dia}",
      hoy: "Hoy",
      dias: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
    },
    en: {
      abiertoHasta: "Open now · closes at {h}",
      abreHoy: "Opens today at {h}",
      abreA: "Opens at {h}",
      cerradoHoy: "Closed today ({dia}) · we open {cuando} at {h}",
      cerradoYa: "Closed · we open {cuando} at {h}",
      manana: "tomorrow",
      el: "on {dia}",
      hoy: "Today",
      dias: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    }
  }[lang];

  function rellenar(plantilla, datos) {
    return plantilla.replace(/\{(\w+)\}/g, function (_, k) { return datos[k]; });
  }
  function aMinutos(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  /* Fecha y hora actuales en Madrid, sin depender de la zona del visitante */
  function ahoraEnMadrid() {
    var partes = new Intl.DateTimeFormat("en-GB", {
      timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short"
    }).formatToParts(new Date());
    var o = {};
    partes.forEach(function (p) { o[p.type] = p.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var hora = parseInt(o.hour, 10) % 24;
    return {
      fecha: o.year + "-" + o.month + "-" + o.day,
      dia: dias[o.weekday],
      minutos: hora * 60 + parseInt(o.minute, 10)
    };
  }

  function cierreActivo(fecha) {
    for (var i = 0; i < CIERRES.length; i++) {
      if (fecha >= CIERRES[i].desde && fecha <= CIERRES[i].hasta) return CIERRES[i];
    }
    return null;
  }

  /* Próximo día con apertura (a partir de mañana) */
  function proximaApertura(dia) {
    for (var i = 1; i <= 7; i++) {
      var d = (dia + i) % 7;
      if (HORARIO[d].length) return { offset: i, dia: d, hora: HORARIO[d][0][0] };
    }
    return null;
  }
  function cuando(prox) {
    return prox.offset === 1 ? TXT.manana : rellenar(TXT.el, { dia: TXT.dias[prox.dia] });
  }

  function estadoDeHoy() {
    var a = ahoraEnMadrid();
    var cierre = cierreActivo(a.fecha);
    if (cierre) return { texto: cierre[lang], estado: "cerrado", dia: a.dia };

    var tramos = HORARIO[a.dia];
    if (!tramos.length) {
      var p = proximaApertura(a.dia);
      return { texto: rellenar(TXT.cerradoHoy, { dia: TXT.dias[a.dia], cuando: cuando(p), h: p.hora }), estado: "cerrado", dia: a.dia };
    }
    for (var i = 0; i < tramos.length; i++) {
      var ini = aMinutos(tramos[i][0]), fin = aMinutos(tramos[i][1]);
      if (a.minutos >= ini && a.minutos < fin) {
        return { texto: rellenar(TXT.abiertoHasta, { h: tramos[i][1] }), estado: "abierto", dia: a.dia };
      }
      if (a.minutos < ini) {
        return { texto: rellenar(i === 0 ? TXT.abreHoy : TXT.abreA, { h: tramos[i][0] }), estado: "pronto", dia: a.dia };
      }
    }
    var prox = proximaApertura(a.dia);
    return { texto: rellenar(TXT.cerradoYa, { cuando: cuando(prox), h: prox.hora }), estado: "cerrado", dia: a.dia };
  }

  function pintarHorario() {
    var e;
    try { e = estadoDeHoy(); } catch (err) { return; } /* si falla, queda el texto estático */
    document.querySelectorAll("[data-horario-hoy]").forEach(function (el) {
      el.setAttribute("data-estado", e.estado);
      var t = el.querySelector("[data-horario-texto]");
      if (t) t.textContent = e.texto;
    });
    document.querySelectorAll(".horario tr[data-dia]").forEach(function (tr) {
      var esHoy = String(e.dia) === tr.getAttribute("data-dia");
      tr.classList.toggle("hoy", esHoy);
      var th = tr.querySelector("th");
      if (th) {
        if (esHoy) th.setAttribute("data-hoy", TXT.hoy); else th.removeAttribute("data-hoy");
      }
    });
  }
  pintarHorario();
  setInterval(pintarHorario, 60 * 1000);

  /* ---------- 2. MENÚ MÓVIL ---------- */
  var boton = document.querySelector(".menu-btn");
  var panel = document.getElementById("panel-movil");
  if (boton && panel) {
    var abrir = function (si) {
      boton.setAttribute("aria-expanded", si ? "true" : "false");
      panel.classList.toggle("abierto", si);
      panel.toggleAttribute("inert", !si);
      document.body.classList.toggle("menu-abierto", si);
      if (si) { var primero = panel.querySelector("a"); if (primero) primero.focus(); }
    };
    panel.setAttribute("inert", "");
    boton.addEventListener("click", function () { abrir(boton.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && boton.getAttribute("aria-expanded") === "true") { abrir(false); boton.focus(); }
    });
    panel.addEventListener("click", function (ev) { if (ev.target.closest("a")) abrir(false); });
    window.matchMedia("(min-width: 60em)").addEventListener("change", function (m) { if (m.matches) abrir(false); });
  }

  /* ---------- 3. CABECERA ---------- */
  var cabecera = document.querySelector(".cabecera, .cab");
  if (cabecera) {
    var marcar = function () { cabecera.classList.toggle("con-borde", window.scrollY > 8); };
    marcar();
    window.addEventListener("scroll", marcar, { passive: true });
  }

  /* ---------- 4. APARICIÓN AL HACER SCROLL ---------- */
  var animables = document.querySelectorAll(".aparece");
  if ("IntersectionObserver" in window && animables.length) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    animables.forEach(function (el) { io.observe(el); });
  } else {
    animables.forEach(function (el) { el.classList.add("visible"); });
  }

  var movimientoOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var limitar = function (v, min, max) { return Math.min(max, Math.max(min, v)); };

  /* ---------- 5. PARALAJE Y VASO DE CAPAS (un solo bucle de scroll) ---------- */
  var piezas = Array.prototype.slice.call(document.querySelectorAll("[data-paralaje]"));
  var columnas = Array.prototype.slice.call(document.querySelectorAll("[data-paralaje-col]"));
  var VEL_COL = [0, -0.1, 0.06];
  var escritorio = window.matchMedia("(min-width: 48em)");

  var vasoSec = document.querySelector(".vaso-seccion");
  var pista = vasoSec && vasoSec.querySelector(".vaso-pista");
  var capas = vasoSec ? vasoSec.querySelectorAll(".vaso__capa") : [];
  var pasos = vasoSec ? vasoSec.querySelectorAll(".capas__paso") : [];
  var hielo = vasoSec && vasoSec.querySelector(".vaso__hielo");
  if (pista && movimientoOK) document.documentElement.classList.add("js-vaso");

  function moverPieza(el, vel) {
    var ref = el.parentElement.getBoundingClientRect(); /* el padre no se mueve: sin bucles de medida */
    var centro = ref.top + ref.height / 2 - window.innerHeight / 2;
    el.style.setProperty("--py", limitar(-centro * vel, -70, 70).toFixed(1) + "px");
  }

  function pintarVaso() {
    if (!pista) return;
    var cab = document.querySelector(".cabecera");
    var alto = cab ? cab.offsetHeight : 0;
    var r = pista.getBoundingClientRect();
    var recorrido = pista.offsetHeight - (window.innerHeight - alto);
    var p = recorrido > 0 ? limitar((alto - r.top) / recorrido, 0, 1) : 1;
    for (var i = 0; i < capas.length; i++) {
      var c = limitar((p - i * 0.26) / 0.26, 0, 1);
      capas[i].style.transform = "scaleY(" + c.toFixed(3) + ")";
    }
    for (var j = 0; j < pasos.length; j++) pasos[j].classList.toggle("activa", p >= j * 0.26 + 0.04);
    if (hielo) hielo.style.opacity = p > 0.82 ? "1" : "0";
  }

  var pendienteDeFrame = false;
  function alHacerScroll() {
    if (pendienteDeFrame) return;
    pendienteDeFrame = true;
    requestAnimationFrame(function () {
      pendienteDeFrame = false;
      piezas.forEach(function (el) { moverPieza(el, parseFloat(el.getAttribute("data-paralaje")) || 0); });
      columnas.forEach(function (el) {
        if (escritorio.matches) moverPieza(el, VEL_COL[+el.getAttribute("data-paralaje-col")] || 0);
        else el.style.removeProperty("--py");
      });
      if (document.documentElement.classList.contains("js-vaso")) pintarVaso();
    });
  }
  if (movimientoOK) {
    alHacerScroll();
    window.addEventListener("scroll", alHacerScroll, { passive: true });
    window.addEventListener("resize", alHacerScroll);
  }

  /* ---------- 6. QUIZ «¿QUÉ PIDO HOY?» ----------
     Las categorías y etiquetas de los enlaces deben coincidir con data/carta.json (fase 3). */
  var quiz = document.querySelector("[data-quiz]");
  if (quiz) {
    var Q = {
      es: {
        pregunta: "Pregunta {n} de {t}",
        anuncio: "Tu pedido de hoy está listo.",
        nada: { titulo: "Échale un vistazo a la carta", texto: "Matchas, cafés, brunch dulce y salado.", enlace: "Ver la carta", url: "carta.html" },
        matcha_frio: { titulo: "Matcha Coco & Mango", texto: "El best seller: leche de coco, puré de mango y matcha · 7,50 €", enlace: "Ver matchas fríos", url: "carta.html?cat=matcha-bar&tag=frio" },
        matcha_caliente: { titulo: "Un matcha caliente", texto: "Mira los matchas calientes de la carta.", enlace: "Ver matchas calientes", url: "carta.html?cat=matcha-bar&tag=caliente" },
        cafe_frio: { titulo: "Un café frío", texto: "Café illy. Leche vegetal +0,50 €.", enlace: "Ver cafés fríos", url: "carta.html?cat=cafes-te&tag=frio" },
        cafe_caliente: { titulo: "Un café caliente", texto: "Café illy. Leche vegetal +0,50 €.", enlace: "Ver bebidas calientes", url: "carta.html?cat=cafes-te&tag=caliente" },
        salado: { titulo: "Algo salado", texto: "Tostadas, huevos, pancakes marroquíes y crêpes.", enlace: "Ver todo lo salado", url: "carta.html?tag=salado" },
        dulce: { titulo: "Algo dulce", texto: "Crêpes, waffles, pancakes y churros.", enlace: "Ver todo lo dulce", url: "carta.html?tag=dulce" }
      },
      en: {
        pregunta: "Question {n} of {t}",
        anuncio: "Your order for today is ready.",
        nada: { titulo: "Have a look at the menu", texto: "Matcha, coffee, sweet and savoury brunch.", enlace: "See the menu", url: "menu.html" },
        matcha_frio: { titulo: "Coconut & Mango Matcha", texto: "Our best seller: coconut milk, mango purée and matcha · €7.50", enlace: "See iced matcha", url: "menu.html?cat=matcha-bar&tag=frio" },
        matcha_caliente: { titulo: "A hot matcha", texto: "See the hot matcha drinks on the menu.", enlace: "See hot matcha", url: "menu.html?cat=matcha-bar&tag=caliente" },
        cafe_frio: { titulo: "An iced coffee", texto: "illy coffee. Plant-based milk +€0.50.", enlace: "See iced coffee", url: "menu.html?cat=cafes-te&tag=frio" },
        cafe_caliente: { titulo: "A hot coffee", texto: "illy coffee. Plant-based milk +€0.50.", enlace: "See hot coffee", url: "menu.html?cat=cafes-te&tag=caliente" },
        salado: { titulo: "Something savoury", texto: "Toasts, eggs, Moroccan pancakes and crêpes.", enlace: "See savoury brunch", url: "menu.html?tag=salado" },
        dulce: { titulo: "Something sweet", texto: "Crêpes, waffles, pancakes and churros.", enlace: "See sweets", url: "menu.html?tag=dulce" }
      }
    }[lang];

    var preguntas = quiz.querySelectorAll(".quiz__pregunta");
    var progreso = quiz.querySelector("[data-quiz-progreso]");
    var barra = quiz.querySelector("[data-quiz-barra]");
    var atras = quiz.querySelector("[data-quiz-atras]");
    var resultado = quiz.querySelector("[data-quiz-resultado]");
    var lista = quiz.querySelector("[data-quiz-lista]");
    var anuncio = quiz.querySelector("[data-quiz-anuncio]");
    var respuestas = {};
    var historial = [];

    var orden = function () {
      return respuestas.bebida === "nada" ? ["bebida", "comida"] : ["bebida", "temperatura", "comida"];
    };
    var mostrar = function (nombre) {
      var ord = orden();
      preguntas.forEach(function (f) { f.hidden = f.getAttribute("data-pregunta") !== nombre; });
      resultado.hidden = nombre !== "resultado";
      atras.hidden = historial.length === 0;
      var n = nombre === "resultado" ? ord.length : ord.indexOf(nombre) + 1;
      progreso.textContent = nombre === "resultado" ? "✓" : rellenar(Q.pregunta, { n: n, t: ord.length });
      barra.style.width = (nombre === "resultado" ? 100 : (n / ord.length) * 100) + "%";
      quiz.setAttribute("data-tono", respuestas.bebida === "matcha" ? "matcha" : respuestas.bebida === "cafe" ? "cafe" : respuestas.bebida === "nada" ? "comida" : "");
    };
    var item = function (d) {
      var li = document.createElement("li");
      var s = document.createElement("strong"); s.textContent = d.titulo;
      var p = document.createElement("p"); p.textContent = d.texto;
      if (d !== Q.nada && d.titulo !== Q.matcha_frio.titulo) { var idea = document.createElement("span"); idea.className = "quiz__idea"; idea.textContent = lang === "en" ? "An idea for today" : "Una idea para hoy"; li.appendChild(idea); }
      var a = document.createElement("a"); a.className = "enlace-flecha"; a.href = d.url;
      var sp = document.createElement("span"); sp.textContent = d.enlace; a.appendChild(sp);
      li.appendChild(s); li.appendChild(p); li.appendChild(a);
      return li;
    };
    /* Productos reales de la carta (si no carga, el quiz enlaza solo a secciones) */
    var productos = [];
    fetch(quiz.getAttribute("data-fuente") || "data/carta.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j) productos = j.productos; })
      .catch(function () {});
    var euros = new Intl.NumberFormat(lang === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR" });
    var tx = function (o) { return o ? (o[lang] || o.es || "") : ""; };
    var unaIdea = function (cat, tag) {
      var c = productos.filter(function (p) { return (!cat || p.categoria === cat) && p.etiquetas.indexOf(tag) > -1 && !p.precio_texto; });
      var best = c.filter(function (p) { return p.etiquetas.indexOf("best-seller") > -1; });
      var pool = best.length ? best : c;
      return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
    };
    var conProducto = function (base, prod) {
      if (!prod) return base;
      var extra = prod.etiquetas.indexOf("best-seller") > -1 ? " · Best seller" : "";
      return { titulo: tx(prod.nombre), texto: tx(prod.subcategoria) + " · " + (prod.descripcion ? tx(prod.descripcion) + " · " : "") + euros.format(prod.precio) + extra,
               enlace: base.enlace, url: base.url };
    };
    var resolver = function () {
      lista.textContent = "";
      var r = respuestas;
      if (r.bebida && r.bebida !== "nada") {
        var clave = r.bebida + "_" + r.temperatura;
        var cat = r.bebida === "matcha" ? "matcha-bar" : "cafes-te";
        lista.appendChild(item(conProducto(Q[clave], unaIdea(cat, r.temperatura))));
      }
      if (r.comida === "salado" || r.comida === "dulce") lista.appendChild(item(conProducto(Q[r.comida], unaIdea("", r.comida))));
      if (!lista.children.length) lista.appendChild(item(Q.nada));
      mostrar("resultado");
      anuncio.textContent = Q.anuncio;
      resultado.focus({ preventScroll: true });
    };

    quiz.addEventListener("click", function (ev) {
      var chip = ev.target.closest(".chip");
      if (!chip) return;
      var f = chip.closest(".quiz__pregunta");
      var nombre = f.getAttribute("data-pregunta");
      f.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      respuestas[nombre] = chip.getAttribute("data-valor");
      if (nombre === "bebida" && respuestas.bebida === "nada") delete respuestas.temperatura;
      historial.push(nombre);
      var ord = orden();
      var sig = ord[ord.indexOf(nombre) + 1];
      setTimeout(function () {
        if (sig) { mostrar(sig); var primero = quiz.querySelector('.quiz__pregunta:not([hidden]) .chip'); if (primero) primero.focus({ preventScroll: true }); }
        else resolver();
      }, 220);
    });
    atras.addEventListener("click", function () {
      var anterior = historial.pop();
      if (anterior) mostrar(anterior);
    });
    quiz.querySelector("[data-quiz-reiniciar]").addEventListener("click", function () {
      respuestas = {}; historial = [];
      quiz.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      mostrar("bebida");
      var primero = quiz.querySelector(".chip"); if (primero) primero.focus({ preventScroll: true });
    });
    quiz.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    mostrar("bebida");
  }

  /* ---------- 7. MAPA: solo se carga al pulsar (Google instala cookies) ---------- */
  document.querySelectorAll("[data-mapa]").forEach(function (caja) {
    var boton = caja.querySelector("[data-mapa-cargar]");
    if (!boton) return;
    boton.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.google.com/maps?q=11N%20Brasserie%2C%20Avenida%20del%20Doctor%20Manuel%20Dom%C3%ADnguez%2012%2C%2029010%20M%C3%A1laga&output=embed";
      f.title = lang === "en" ? "Google map showing 11N Brasserie" : "Mapa de Google con la ubicación de 11N Brasserie";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.setAttribute("allowfullscreen", "");
      caja.appendChild(f);
      var aviso = caja.querySelector(".mapa__aviso");
      if (aviso) aviso.hidden = true;
    });
  });

  /* ---------- 8. WHATSAPP EN MÓVIL: se aparta al bajar para no tapar texto ---------- */
  var wa = document.querySelector(".whatsapp");
  if (wa) {
    var ultimoY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      var movil = window.innerWidth < 768;
      wa.classList.toggle("oculto", movil && y > ultimoY + 4 && y > 240);
      if (!movil || y < ultimoY - 4) wa.classList.remove("oculto");
      ultimoY = y;
    }, { passive: true });
  }

  /* ---------- 9. AÑO EN EL PIE ---------- */
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
