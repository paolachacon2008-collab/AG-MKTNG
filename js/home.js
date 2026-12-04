/* =========================================================
   11N Brasserie · home.js (solo página de inicio)
   1. Carrusel del hero  2. Tarjetas de matcha (vasos que se llenan)
   3. Pestañas del brunch  4. Reseñas
   Todo funciona sin animaciones si el sistema pide menos movimiento.
   ========================================================= */
(function () {
  "use strict";
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 0. PORTADA DE ENTRADA ---------- */
  var raizDoc = document.documentElement;
  var portada = document.querySelector("[data-portada]");
  if (portada && raizDoc.classList.contains("portada-activa")) {
    try { sessionStorage.setItem("11n-portada", "1"); } catch (e) { /* sin almacenamiento: se verá en cada visita */ }
    var letras = portada.querySelector("[data-letras]");
    if (letras) {
      var n = 0, palabras = letras.textContent.split(" ");
      letras.textContent = "";
      palabras.forEach(function (p, i) {
        var w = document.createElement("span");
        w.className = "palabra";
        p.split("").forEach(function (ch) {
          var l = document.createElement("span");
          l.className = "letra";
          l.style.setProperty("--n", n++);
          l.textContent = ch;
          w.appendChild(l);
        });
        letras.appendChild(w);
        if (i < palabras.length - 1) letras.appendChild(document.createTextNode(" "));
      });
    }
    var cerrada = false, porTeclado = false;
    var cerrar = function () {
      if (cerrada) return;
      cerrada = true;
      clearTimeout(auto);
      portada.classList.add("sale");
      raizDoc.classList.remove("portada-activa");
      var fin = function () {
        portada.remove();
        raizDoc.classList.add("portada-vista");
        if (porTeclado) { var h1 = document.getElementById("titulo-hero"); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } }
      };
      portada.addEventListener("animationend", function (e) { if (e.target === portada) fin(); });
      setTimeout(function () { if (document.body.contains(portada)) fin(); }, 1600);
    };
    var auto = setTimeout(cerrar, quieto ? 2200 : 3900);
    var boton = portada.querySelector("[data-portada-entrar]");
    boton.addEventListener("click", function (e) { porTeclado = e.detail === 0; cerrar(); });
    portada.addEventListener("click", function (e) { if (e.target !== boton && !boton.contains(e.target)) cerrar(); });
    window.addEventListener("wheel", cerrar, { passive: true, once: true });
    window.addEventListener("touchmove", cerrar, { passive: true, once: true });
    document.addEventListener("keydown", function (e) {
      if (cerrada) return;
      if (["Escape", "ArrowDown", "PageDown", " ", "Enter"].indexOf(e.key) > -1 && document.activeElement !== boton) { porTeclado = true; e.preventDefault(); cerrar(); }
    });
    if (!quieto && window.matchMedia("(pointer: fine)").matches) {
      var luz = portada.querySelector(".portada__luz");
      var centro = portada.querySelector(".portada__centro");
      portada.addEventListener("pointermove", function (e) {
        var x = e.clientX / window.innerWidth, y = e.clientY / window.innerHeight;
        luz.style.setProperty("--x", (x * 100).toFixed(1) + "%");
        luz.style.setProperty("--y", (y * 100).toFixed(1) + "%");
        centro.style.setProperty("--px", ((x - 0.5) * 16).toFixed(1) + "px");
        centro.style.setProperty("--py", ((y - 0.5) * 12).toFixed(1) + "px");
      });
    }
  }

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
    var imgFoto = foto && foto.querySelector("img");
    var base = imgFoto ? imgFoto.getAttribute("src").replace(/[^\/]*$/, "") : "img/";
    var srcset = function (nombre, ext) {
      return [480, 800, 1200].map(function (w) { return base + nombre + "-" + w + "." + ext + " " + w + "w"; }).join(", ");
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
      firma.appendChild(document.createTextNode(" · " + (op.getAttribute("data-etiqueta") || "Reseña en Google")));
      var nombre = b.getAttribute("data-foto");
      if (foto && nombre) {
        var pic = foto.querySelector("picture");
        if (pic) {
          var fuentes = pic.querySelectorAll("source");
          if (fuentes[0]) fuentes[0].srcset = srcset(nombre, "avif");
          if (fuentes[1]) fuentes[1].srcset = srcset(nombre, "webp");
          var img = pic.querySelector("img");
          img.srcset = srcset(nombre, "jpg");
          img.src = base + nombre + "-800.jpg";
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
