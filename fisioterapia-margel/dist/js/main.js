/* Fisioterapia Margel · interacciones. Todo funciona también sin este archivo:
   aquí solo se añaden pestañas, test, filtros, carrusel, mapa y horario en vivo. */
(function () {
  "use strict";
  var D = window.MARGEL || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Portada de entrada ---------- */
  var intro = $("#intro");
  if (intro && document.documentElement.classList.contains("intro-on")) {
    var cerrarIntro = function () {
      if (!intro) return;
      intro.classList.add("fuera");
      var el = intro; intro = null;
      setTimeout(function () { el.remove(); document.documentElement.classList.remove("intro-on"); }, 460);
    };
    $(".intro__saltar", intro).addEventListener("click", cerrarIntro);
    intro.addEventListener("click", cerrarIntro);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarIntro(); }, { once: true });
    setTimeout(function () { if (intro) { var el = intro; intro = null; el.remove(); document.documentElement.classList.remove("intro-on"); } }, 2800);
  } else if (intro) { intro.remove(); }

  /* ---------- Horario de hoy (hora de Madrid) ---------- */
  var DIAS = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];
  var DIAS_LARGO = { lun: "lunes", mar: "martes", mie: "miércoles", jue: "jueves", vie: "viernes", sab: "sábado", dom: "domingo" };
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function ahoraMadrid() {
    var p = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var fecha = p.year + "-" + p.month + "-" + p.day;
    var dia = new Date(Date.UTC(+p.year, +p.month - 1, +p.day)).getUTCDay();
    return { fecha: fecha, dia: dia, min: (+p.hour) * 60 + (+p.minute) };
  }
  function aMin(h) { var x = h.split(":"); return (+x[0]) * 60 + (+x[1]); }
  function sumaDias(fecha, n) { var d = new Date(fecha + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function fechaLarga(fecha) { var d = new Date(fecha + "T12:00:00Z"); return DIAS_LARGO[DIAS[d.getUTCDay()]] + " " + d.getUTCDate() + " de " + MESES[d.getUTCMonth()]; }
  function cierre(fecha) { return (D.cierres || []).filter(function (c) { return fecha >= c.desde && fecha <= c.hasta; })[0]; }

  function estado() {
    var a = ahoraMadrid(), h = D.horario || {}, ap = D.apertura;
    if (ap && a.fecha < ap) {
      var manana = sumaDias(a.fecha, 1) === ap;
      return { tipo: "pronto", texto: (manana ? "Abrimos mañana, " : "Abrimos el ") + fechaLarga(ap) + " · Ya puedes reservar" };
    }
    var c = cierre(a.fecha);
    if (c) return { tipo: "cerrado", texto: "Cerrado" + (c.motivo ? " por " + c.motivo.toLowerCase() : "") + " hasta el " + fechaLarga(c.hasta) };
    if (!Object.keys(h).length) return { tipo: "pronto", texto: (a.fecha === ap ? "¡Hoy abrimos! " : "") + "Mira los huecos libres en el calendario de citas" };
    var hoy = h[DIAS[a.dia]] || [];
    for (var i = 0; i < hoy.length; i++) {
      if (a.min >= aMin(hoy[i][0]) && a.min < aMin(hoy[i][1])) return { tipo: "abierto", texto: "Abierto ahora · cierra a las " + hoy[i][1] };
      if (a.min < aMin(hoy[i][0])) return { tipo: "cerrado", texto: "Cerrado · abre hoy a las " + hoy[i][0] };
    }
    for (var n = 1; n <= 14; n++) {
      var f = sumaDias(a.fecha, n), d = DIAS[(a.dia + n) % 7];
      if (!cierre(f) && h[d] && h[d].length) return { tipo: "cerrado", texto: "Cerrado · abre " + (n === 1 ? "mañana" : "el " + DIAS_LARGO[d]) + " a las " + h[d][0][0] };
    }
    return { tipo: "cerrado", texto: "Cerrado" };
  }
  function pintaEstado() {
    var e = estado();
    $$("[data-estado]").forEach(function (el) { el.setAttribute("data-tipo", e.tipo); $("[data-estado-texto]", el).textContent = e.texto; });
  }
  pintaEstado(); setInterval(pintaEstado, 60000);

  /* ---------- Pestañas de servicios ---------- */
  var tabs = $("[data-tabs]");
  var activarServicio = function () {};
  if (tabs) {
    var lista = $(".tabs__lista", tabs), botones = $$(".tabs__boton", tabs), paneles = $$(".servicio", tabs);
    lista.hidden = false; tabs.classList.add("tabs--activas");
    activarServicio = function (id, foco) {
      botones.forEach(function (b) {
        var si = b.id === "tab-" + id;
        b.setAttribute("aria-selected", si); b.tabIndex = si ? 0 : -1;
        if (si) { if (foco) b.focus(); b.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      });
      paneles.forEach(function (p) {
        var si = p.id === "servicio-" + id; p.hidden = !si;
        if (si && !menosMovimiento) { p.classList.remove("entra"); void p.offsetWidth; p.classList.add("entra"); }
      });
    };
    paneles.forEach(function (p, i) { p.hidden = i !== 0; });
    botones.forEach(function (b, i) {
      b.addEventListener("click", function () { activarServicio(b.id.slice(4)); });
      b.addEventListener("keydown", function (e) {
        var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (e.key === "Home") k = -i; if (e.key === "End") k = botones.length - 1 - i;
        if (k === undefined) return; e.preventDefault();
        activarServicio(botones[(i + k + botones.length) % botones.length].id.slice(4), true);
      });
    });
    var desdeHash = function () { var m = location.hash.match(/^#servicio-([\w-]+)/); if (m && $("#servicio-" + m[1])) { activarServicio(m[1]); $("#servicios").scrollIntoView(); } };
    window.addEventListener("hashchange", desdeHash); desdeHash();
  }
  function irAServicio(id) {
    activarServicio(id);
    var s = $("#servicios"); if (s) s.scrollIntoView({ behavior: menosMovimiento ? "auto" : "smooth" });
    history.replaceState(null, "", "#servicio-" + id);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-ir-servicio]");
    if (a && tabs) { e.preventDefault(); irAServicio(a.getAttribute("data-ir-servicio")); }
  });

  /* ---------- ¿Qué tratamiento me va? ---------- */
  var form = $("[data-quiz]");
  if (form) {
    var pasos = $$(".quiz__paso", form), actual = 0;
    var txtPaso = $("[data-quiz-paso]", form), barra = $("[data-quiz-barra]", form);
    var res = $("[data-quiz-resultado]", form), atras = $("[data-quiz-atras]", form), reiniciar = $("[data-quiz-reiniciar]", form);
    var serv = {}; (D.servicios || []).forEach(function (s) { serv[s.id] = s; });

    function mostrar(n) {
      actual = n;
      pasos.forEach(function (p, i) { p.classList.toggle("activo", i === n); });
      res.hidden = true; reiniciar.hidden = true; atras.hidden = n === 0;
      txtPaso.textContent = "Paso " + (n + 1) + " de " + pasos.length;
      barra.style.width = ((n + 1) / pasos.length * 100) + "%";
    }
    function valor(nombre) { var x = $("input[name=" + nombre + "]:checked", form); return x ? x.value : ""; }
    function recomendar(z, i, m) {
      var r = [], porque = "";
      if (z === "peque") { r = ["osteopatia"]; porque = "Hacemos osteopatía integrada para bebés, niños y adultos."; }
      else if (z === "cabeza") { r = ["atm", "indiba"]; porque = "La tensión y el estrés se acumulan en la musculatura de la mandíbula, y pueden dar dolor de cabeza."; }
      else if (i === "estres") { r = ["general", "atm"]; porque = "El estrés diario también se acumula en el cuello, los hombros y la mandíbula."; }
      else if (i === "cirugia") { r = ["general", "indiba"]; porque = "La rehabilitación postquirúrgica es parte de la fisioterapia general; INDIBA® se usa también en el edema y el dolor postquirúrgico."; }
      else if (i === "golpe") { r = (m === "deporte" || z === "pierna") ? ["deportiva", "invasiva"] : ["general", "invasiva"]; porque = "Un dolor que aparece de golpe (un tirón, una torcedura) conviene valorarlo con ecografía para ver qué ha pasado en el músculo, el tendón o el ligamento."; }
      else if (i === "poco") { r = z === "espalda" ? ["general"] : ["invasiva", m === "deporte" ? "deportiva" : "general"]; porque = z === "espalda" ? "Las molestias de espalda y cuello por sobrecarga son lo más habitual en fisioterapia general." : "Las molestias que aparecen poco a poco por sobrecarga suelen afectar a los tendones."; }
      else { r = ["general"]; porque = "Si no sabes de dónde viene, lo primero es una valoración individual para encontrar el origen."; }
      if ((m === "deporte" || m === "prevenir") && r.indexOf("deportiva") < 0 && z !== "peque" && z !== "cabeza") r.push("deportiva");
      return { ids: r.slice(0, 3), porque: porque };
    }
    function etiqueta(nombre) { var x = $("input[name=" + nombre + "]:checked", form); return x ? x.nextElementSibling.textContent : ""; }
    function resultado() {
      var z = valor("zona"), i = valor("inicio"), m = valor("meta"), r = recomendar(z, i, m);
      var msg = "Hola, me gustaría pedir una valoración en Fisioterapia Margel. Lo noto en: " + etiqueta("zona").toLowerCase() + ". Empezó: " + etiqueta("inicio").toLowerCase() + ". Quiero: " + etiqueta("meta").toLowerCase() + ".";
      var html = '<p class="antetitulo">Te puede encajar</p><h3>' + (serv[r.ids[0]] ? serv[r.ids[0]].titulo + " <em>" + serv[r.ids[0]].cursiva + "</em>" : "") + "</h3>";
      html += '<p class="por-que">' + r.porque + "</p><ul>";
      r.ids.forEach(function (id) { var s = serv[id]; if (s) html += '<li><a href="#servicio-' + id + '" data-ir-servicio="' + id + '">' + s.titulo + " " + s.cursiva + "</a>: " + s.resumen + "</li>"; });
      html += '</ul><div class="acciones"><a class="boton boton--marino boton--peq" href="' + D.citas_url + '" target="_blank" rel="noopener">Pedir valoración</a>';
      html += '<a class="boton boton--linea boton--peq" href="https://wa.me/' + D.whatsapp + "?text=" + encodeURIComponent(msg) + '" target="_blank" rel="noopener">Contárnoslo por WhatsApp</a></div>';
      html += '<p class="aviso">' + D.quiz_aviso + "</p>";
      res.innerHTML = html;
      pasos.forEach(function (p) { p.classList.remove("activo"); });
      res.hidden = false; atras.hidden = false; reiniciar.hidden = false;
      txtPaso.textContent = "Tu orientación"; barra.style.width = "100%";
      res.focus({ preventScroll: true });
    }
    form.addEventListener("change", function (e) {
      if (e.target.type !== "radio") return;
      setTimeout(function () { if (actual < pasos.length - 1) { mostrar(actual + 1); var f = $(".quiz__paso.activo input", form); if (f) f.focus({ preventScroll: true }); } else resultado(); }, menosMovimiento ? 0 : 220);
    });
    atras.addEventListener("click", function () { mostrar(res.hidden ? Math.max(0, actual - 1) : pasos.length - 1); });
    reiniciar.addEventListener("click", function () { form.reset(); mostrar(0); });
    mostrar(0);
  }

  /* ---------- Lesiones: filtros y buscador (también desde la URL) ---------- */
  var filtros = $("[data-filtros]");
  if (filtros) {
    filtros.hidden = false;
    var tarjetas = $$("[data-lesion]"), contador = $("[data-contador]"), vacio = $("[data-vacio]"), buscar = $("[data-buscar]");
    var est = { zona: "", contexto: "", q: "" };
    var params = new URLSearchParams(location.search);
    est.zona = params.get("zona") || ""; est.contexto = params.get("contexto") || ""; est.q = params.get("q") || "";
    buscar.value = est.q;
    var normal = function (t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var verMas = $("[data-ver-mas]"), todas = false, LIMITE = 6;
    verMas.addEventListener("click", function () { todas = true; aplicar(false); var sig = tarjetas.filter(function (t) { return !t.hidden; })[LIMITE]; if (sig) sig.querySelector("a").focus(); });
    function aplicar(actualizarUrl) {
      var q = normal(est.q.trim()), n = 0, sinFiltro = !est.zona && !est.contexto && !q;
      tarjetas.forEach(function (t) {
        var ok = (!est.zona || t.dataset.zona === est.zona) && (!est.contexto || t.dataset.contexto.split(" ").indexOf(est.contexto) >= 0) && (!q || normal(t.dataset.texto).indexOf(q) >= 0);
        if (ok) n++;
        t.hidden = !ok || (sinFiltro && !todas && n > LIMITE);
      });
      verMas.hidden = !(sinFiltro && !todas && n > LIMITE);
      verMas.textContent = "Ver las " + n + " lesiones";
      contador.textContent = n === 1 ? "1 lesión" : n + " lesiones";
      vacio.hidden = n > 0;
      $$("[data-zona]", filtros).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.zona === est.zona); });
      $$("[data-contexto]", filtros).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.contexto === est.contexto); });
      if (actualizarUrl) {
        var u = new URLSearchParams(); if (est.zona) u.set("zona", est.zona); if (est.contexto) u.set("contexto", est.contexto); if (est.q) u.set("q", est.q);
        history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "") + "#lesiones");
      }
    }
    filtros.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-zona")) est.zona = b.dataset.zona;
      if (b.hasAttribute("data-contexto")) est.contexto = est.contexto === b.dataset.contexto ? "" : b.dataset.contexto;
      aplicar(true);
    });
    buscar.addEventListener("input", function () { est.q = buscar.value; aplicar(true); });
    $("[data-limpiar]").addEventListener("click", function () { est = { zona: "", contexto: "", q: "" }; buscar.value = ""; aplicar(true); });
    aplicar(false);
    if (params.has("zona") || params.has("contexto") || params.has("q")) setTimeout(function () { $("#lesiones").scrollIntoView(); }, 50);
  }

  /* ---------- Carrusel del espacio ---------- */
  var car = $("[data-carrusel]");
  if (car) {
    var pista = $("[data-pista]", car), items = $$(".carrusel__item", car), minis = $$("[data-mini]", car);
    var ant = $("[data-anterior]", car), sig = $("[data-siguiente]", car), idx = 0;
    ant.hidden = sig.hidden = false;
    function ir(n) { idx = (n + items.length) % items.length; pista.scrollTo({ left: items[idx].offsetLeft - pista.offsetLeft - parseFloat(getComputedStyle(pista).paddingLeft), behavior: menosMovimiento ? "auto" : "smooth" }); }
    function marcar(n) { idx = n; minis.forEach(function (m, i) { m.classList.toggle("activa", i === n); if (i === n) m.setAttribute("aria-current", "true"); else m.removeAttribute("aria-current"); }); }
    minis.forEach(function (m, i) { m.addEventListener("click", function (e) { e.preventDefault(); ir(i); }); });
    ant.addEventListener("click", function () { ir(idx - 1); });
    sig.addEventListener("click", function () { ir(idx + 1); });
    pista.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); ir(idx + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); ir(idx - 1); } });
    var t; pista.addEventListener("scroll", function () {
      clearTimeout(t); t = setTimeout(function () {
        var pl = parseFloat(getComputedStyle(pista).paddingLeft), mejor = 0, dist = 1e9;
        items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft - pista.offsetLeft - pl - pista.scrollLeft); if (d < dist) { dist = d; mejor = i; } });
        marcar(mejor);
      }, 80);
    }, { passive: true });
    marcar(0);
  }

  /* ---------- Mapa: solo al pulsar ---------- */
  $$("[data-cargar-mapa]").forEach(function (b) {
    b.addEventListener("click", function () {
      var caja = b.closest("[data-mapa]"), f = document.createElement("iframe");
      f.src = b.getAttribute("data-cargar-mapa"); f.title = "Mapa de Fisioterapia Margel en Google Maps"; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
      caja.innerHTML = ""; caja.appendChild(f);
    });
  });

  /* ---------- Aparición suave al hacer scroll ---------- */
  if (!menosMovimiento && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".seccion-cab, .duele__intro, .equipo__foto, .equipo__texto, .visitanos__datos").forEach(function (el) { el.classList.add("revelar"); obs.observe(el); });
  }

  /* Los botones flotantes aparecen al pasar la portada: en ella ya están «Pedir cita» y WhatsApp */
  (function () {
    var hero = $(".hero");
    if (!hero || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (e) { document.documentElement.classList.toggle("flotantes-ocultos", e[0].isIntersecting); }, { threshold: 0.35 }).observe(hero);
  })();
})();
