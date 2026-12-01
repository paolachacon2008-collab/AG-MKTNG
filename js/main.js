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
  var cabecera = document.querySelector(".cabecera");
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

  /* ---------- 5. AÑO EN EL PIE ---------- */
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
