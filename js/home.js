/* =========================================================
   11N Brasserie · home.js (solo página de inicio)
   1. Carrusel del hero  2. Tarjetas de matcha (vasos que se llenan)
   3. Pestañas del brunch  4. Reseñas
   Todo funciona sin animaciones si el sistema pide menos movimiento.
   ========================================================= */
(function () {
  "use strict";
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. CARRUSEL DEL HERO ---------- */
  var car = document.querySelector("[data-carrusel]");
  if (car) {
    var slides = car.querySelectorAll("[data-slide]");
    var nums = car.querySelectorAll(".carrusel__nums span");
    var pie = car.querySelector("[data-carrusel-pie]");
    var minis = document.querySelectorAll(".miniaturas button");
    var actual = 0, temporizador = null, pausado = false;

    var ir = function (n) {
      actual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("activa", i === actual);
        s.setAttribute("aria-hidden", i === actual ? "false" : "true");
        if (i === actual) { var img = s.querySelector("img"); if (img) img.loading = "eager"; }
      });
      nums.forEach(function (s, i) { s.classList.toggle("activa", i === actual); });
      minis.forEach(function (b, i) { b.setAttribute("aria-current", i === actual ? "true" : "false"); });
      if (pie) pie.textContent = slides[actual].getAttribute("data-nombre") || "";
    };
    var arrancar = function () {
      if (quieto || temporizador) return;
      temporizador = setInterval(function () { if (!pausado && !document.hidden) ir(actual + 1); }, 5000);
    };
    minis.forEach(function (b, i) { b.addEventListener("click", function () { ir(i); }); });
    [car, document.querySelector(".miniaturas")].forEach(function (zona) {
      if (!zona) return;
      zona.addEventListener("mouseenter", function () { pausado = true; });
      zona.addEventListener("mouseleave", function () { pausado = false; });
      zona.addEventListener("focusin", function () { pausado = true; });
      zona.addEventListener("focusout", function () { pausado = false; });
    });
    ir(0);
    arrancar();
  }

  /* ---------- 2. TARJETAS DE MATCHA ---------- */
  var pista = document.querySelector("[data-tarjetas]");
  if (pista) {
    var tarjetas = pista.querySelectorAll(".tarjeta");
    if (quieto || !("IntersectionObserver" in window)) {
      tarjetas.forEach(function (t) { t.classList.add("llena"); });
    } else {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("llena"); io.unobserve(e.target); }
        });
      }, { threshold: 0.55 });
      tarjetas.forEach(function (t) { io.observe(t); });
    }
    var paso = function () { return tarjetas[0] ? tarjetas[0].getBoundingClientRect().width + 24 : 300; };
    var prev = document.querySelector("[data-tarjetas-prev]");
    var next = document.querySelector("[data-tarjetas-next]");
    var mover = function (dir) { pista.scrollBy({ left: dir * paso(), behavior: quieto ? "auto" : "smooth" }); };
    if (prev) prev.addEventListener("click", function () { mover(-1); });
    if (next) next.addEventListener("click", function () { mover(1); });
    pista.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); mover(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); mover(-1); }
    });
  }

  /* ---------- 3. PESTAÑAS DEL BRUNCH ---------- */
  var caja = document.querySelector("[data-pestanas]");
  if (caja) {
    var tabs = Array.prototype.slice.call(caja.querySelectorAll('[role="tab"]'));
    var elegir = function (tab, enfocar) {
      tabs.forEach(function (t) {
        var si = t === tab;
        t.setAttribute("aria-selected", si ? "true" : "false");
        t.tabIndex = si ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (!panel) return;
        panel.hidden = !si;
        panel.classList.remove("entra");
        if (si) { void panel.offsetWidth; panel.classList.add("entra"); }
      });
      if (enfocar) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { elegir(t, false); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); elegir(tabs[n], true); }
      });
    });
  }

  /* ---------- 4. RESEÑAS ---------- */
  var op = document.querySelector("[data-opiniones]");
  if (op) {
    var autores = Array.prototype.slice.call(document.querySelectorAll(".autor"));
    var texto = op.querySelector("[data-opinion-texto]");
    var firma = op.querySelector("[data-opinion-autor]");
    var foto = op.querySelector("[data-opinion-foto]");
    var cual = 0;
    var srcset = function (nombre, ext) {
      return [480, 800, 1200].map(function (w) { return "img/" + nombre + "-" + w + "." + ext + " " + w + "w"; }).join(", ");
    };
    var mostrar = function (n) {
      cual = (n + autores.length) % autores.length;
      var b = autores[cual];
      autores.forEach(function (a) { a.setAttribute("aria-current", a === b ? "true" : "false"); });
      texto.textContent = b.getAttribute("data-texto");
      firma.textContent = "";
      var s = document.createElement("strong");
      s.textContent = b.querySelector(".autor__txt strong").textContent;
      firma.appendChild(s);
      firma.appendChild(document.createTextNode(" · Reseña en Google"));
      var nombre = b.getAttribute("data-foto");
      if (foto && nombre) {
        var pic = foto.querySelector("picture");
        if (pic) {
          var fuentes = pic.querySelectorAll("source");
          if (fuentes[0]) fuentes[0].srcset = srcset(nombre, "avif");
          if (fuentes[1]) fuentes[1].srcset = srcset(nombre, "webp");
          var img = pic.querySelector("img");
          img.srcset = srcset(nombre, "jpg");
          img.src = "img/" + nombre + "-800.jpg";
          img.alt = b.getAttribute("data-alt") || "";
        }
      }
      op.classList.remove("cambia"); void op.offsetWidth; op.classList.add("cambia");
    };
    autores.forEach(function (b, i) { b.addEventListener("click", function () { mostrar(i); }); });
    var p = op.querySelector("[data-opinion-prev]");
    var nx = op.querySelector("[data-opinion-next]");
    if (p) p.addEventListener("click", function () { mostrar(cual - 1); });
    if (nx) nx.addEventListener("click", function () { mostrar(cual + 1); });
    texto.parentElement.setAttribute("aria-live", "polite");
  }
})();
