/* =========================================================
   11N Brasserie · carta.js
   Lee data/carta.json y pinta la carta con filtros combinables.
   El estado va en la URL: carta.html?cat=matcha-bar&tag=frio,best-seller&q=coco
   ========================================================= */
(function () {
  "use strict";
  var raiz = document.querySelector("[data-carta]");
  if (!raiz) return;

  var lang = (document.documentElement.lang || "es").slice(0, 2) === "en" ? "en" : "es";
  var T = {
    es: {
      todo: "Todo", cargando: "Cargando la carta…",
      contador: function (n) { return n === 1 ? "1 producto" : n + " productos"; },
      vacio: "No hay nada con estos filtros.", quitar: "Quitar filtros",
      error: "No hemos podido cargar la carta. Pregúntanos por WhatsApp y te la enviamos.",
      extras: "Extras", whatsapp: "Escribir por WhatsApp"
    },
    en: {
      todo: "All", cargando: "Loading the menu…",
      contador: function (n) { return n === 1 ? "1 item" : n + " items"; },
      vacio: "Nothing matches these filters.", quitar: "Clear filters",
      error: "We couldn't load the menu. Message us on WhatsApp and we'll send it to you.",
      extras: "Extras", whatsapp: "Message us on WhatsApp"
    }
  }[lang];

  var euros = new Intl.NumberFormat(lang === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR" });
  var txt = function (o) { return o ? (o[lang] || o.es || "") : ""; };
  var normal = function (s) { return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  var el = function (tag, clase, texto) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto != null) e.textContent = texto;
    return e;
  };

  var cajaCats = raiz.querySelector("[data-carta-cats]");
  var cajaTags = raiz.querySelector("[data-carta-tags]");
  var buscador = raiz.querySelector("[data-carta-q]");
  var contador = raiz.querySelector("[data-carta-contador]");
  var lista = raiz.querySelector("[data-carta-lista]");

  var datos = null;
  var estado = { cat: "", tags: [], q: "" };

  /* ---------- Estado <-> URL ---------- */
  function leerURL() {
    var p = new URLSearchParams(location.search);
    estado.cat = p.get("cat") || "";
    estado.tags = (p.get("tag") || "").split(",").filter(Boolean);
    estado.q = p.get("q") || "";
  }
  function escribirURL() {
    var p = new URLSearchParams();
    if (estado.cat) p.set("cat", estado.cat);
    if (estado.tags.length) p.set("tag", estado.tags.join(","));
    if (estado.q) p.set("q", estado.q);
    var qs = p.toString();
    try { history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash); } catch (e) { /* vista previa sin historial */ }
  }

  /* ---------- Controles ---------- */
  var CLASE_TAG = { "frio": "chip--frio", "caliente": "chip--mango", "best-seller": "chip--best", "leche-vegetal": "chip--matcha", "dulce": "chip--ube", "salado": "chip--salado" };

  function pintarControles() {
    cajaCats.textContent = "";
    var todas = [{ id: "", nombre: { es: T.todo, en: T.todo } }].concat(datos.categorias);
    todas.forEach(function (c) {
      var b = el("button", "chip chip--categoria", txt(c.nombre));
      b.type = "button";
      b.setAttribute("data-cat", c.id);
      cajaCats.appendChild(b);
    });
    cajaTags.textContent = "";
    datos.etiquetas.forEach(function (t) {
      var b = el("button", "chip chip--pequena " + (CLASE_TAG[t.id] || ""), txt(t.nombre));
      b.type = "button";
      b.setAttribute("data-tag", t.id);
      cajaTags.appendChild(b);
    });
    buscador.value = estado.q;
  }
  function marcarControles() {
    cajaCats.querySelectorAll("[data-cat]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-cat") === estado.cat ? "true" : "false");
    });
    var activa = cajaCats.querySelector('[aria-pressed="true"]');
    if (activa && cajaCats.scrollWidth > cajaCats.clientWidth) cajaCats.scrollLeft = activa.offsetLeft - 16;
    cajaTags.querySelectorAll("[data-tag]").forEach(function (b) {
      b.setAttribute("aria-pressed", estado.tags.indexOf(b.getAttribute("data-tag")) > -1 ? "true" : "false");
    });
  }

  /* ---------- Filtrado ---------- */
  function pasaFiltros(p) {
    if (estado.cat && p.categoria !== estado.cat) return false;
    for (var i = 0; i < estado.tags.length; i++) if (p.etiquetas.indexOf(estado.tags[i]) === -1) return false;
    if (estado.q) {
      var q = normal(estado.q);
      var heno = normal(txt(p.nombre) + " " + txt(p.descripcion) + " " + txt(p.subcategoria));
      if (heno.indexOf(q) === -1) return false;
    }
    return true;
  }

  /* ---------- Pintado ---------- */
  function plato(p) {
    var li = el("li", "plato");
    li.id = "p-" + p.id;
    var fila = el("p", "plato__fila");
    fila.appendChild(el("span", "plato__nombre", txt(p.nombre)));
    var puntos = el("span", "plato__puntos"); puntos.setAttribute("aria-hidden", "true");
    fila.appendChild(puntos);
    fila.appendChild(el("span", "plato__precio", p.precio_texto ? txt(p.precio_texto) : euros.format(p.precio)));
    li.appendChild(fila);

    var marcas = [];
    if (p.etiquetas.indexOf("best-seller") > -1) marcas.push(el("span", "etiqueta", "Best seller"));
    if (p.etiquetas.indexOf("leche-vegetal") > -1) marcas.push(el("span", "etiqueta etiqueta--suave", lang === "en" ? "Plant milk" : "Leche vegetal"));
    if (marcas.length || p.descripcion) {
      var d = el("p", "plato__desc");
      marcas.forEach(function (m) { d.appendChild(m); });
      if (p.descripcion) d.appendChild(document.createTextNode(txt(p.descripcion)));
      li.appendChild(d);
    }
    if (p.extras && p.extras.length) {
      var ex = p.extras.map(function (e) { return txt(e.nombre) + " +" + euros.format(e.precio); }).join(" · ");
      li.appendChild(el("p", "plato__extras", T.extras + ": " + ex));
    }
    return li;
  }

  function pintar() {
    marcarControles();
    escribirURL();
    lista.textContent = "";
    var visibles = datos.productos.filter(pasaFiltros);
    contador.textContent = T.contador(visibles.length);

    if (!visibles.length) {
      var vacio = el("div", "carta-vacia");
      vacio.appendChild(el("p", null, T.vacio));
      var b = el("button", "boton boton--secundario boton--compacto", T.quitar);
      b.type = "button";
      b.addEventListener("click", function () { estado = { cat: "", tags: [], q: "" }; buscador.value = ""; pintar(); });
      vacio.appendChild(b);
      lista.appendChild(vacio);
      return;
    }

    datos.categorias.forEach(function (c) {
      var deCat = visibles.filter(function (p) { return p.categoria === c.id; });
      if (!deCat.length) return;
      var sec = el("section", "carta-cat");
      sec.setAttribute("aria-labelledby", "cat-" + c.id);
      var h2 = el("h2", "carta-cat__titulo", txt(c.nombre)); h2.id = "cat-" + c.id;
      sec.appendChild(h2);
      var cols = el("div", "carta-cat__subs");
      datos.subcategorias.filter(function (s) { return s.categoria === c.id; }).forEach(function (s) {
        var deSub = deCat.filter(function (p) { return p.subcategoria_id === s.id; });
        if (!deSub.length) return;
        var bloque = el("div", "carta-sub");
        bloque.appendChild(el("h3", "carta-sub__titulo", txt(s.nombre)));
        if (s.aviso) bloque.appendChild(el("p", "pastilla carta-sub__aviso", txt(s.aviso)));
        var ul = el("ul", "carta-sub__lista");
        deSub.forEach(function (p) { ul.appendChild(plato(p)); });
        bloque.appendChild(ul);
        (s.notas || []).forEach(function (n) { bloque.appendChild(el("p", "carta-sub__nota", txt(n))); });
        cols.appendChild(bloque);
      });
      sec.appendChild(cols);
      lista.appendChild(sec);
    });
  }

  /* ---------- Eventos ---------- */
  cajaCats.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-cat]");
    if (!b) return;
    estado.cat = b.getAttribute("data-cat");
    pintar();
  });
  cajaTags.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-tag]");
    if (!b) return;
    var t = b.getAttribute("data-tag");
    var i = estado.tags.indexOf(t);
    if (i > -1) estado.tags.splice(i, 1); else estado.tags.push(t);
    pintar();
  });
  var espera;
  buscador.addEventListener("input", function () {
    clearTimeout(espera);
    espera = setTimeout(function () { estado.q = buscador.value.trim(); pintar(); }, 150);
  });
  raiz.querySelector("form") && raiz.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); });

  /* ---------- Carga ---------- */
  function fallo() {
    if (lista.querySelector(".carta-cat")) return; /* la carta ya viene escrita en el HTML */
    lista.textContent = "";
    var caja = el("div", "carta-vacia");
    caja.appendChild(el("p", null, T.error));
    var a = el("a", "boton boton--primario boton--compacto", T.whatsapp);
    a.href = "https://wa.me/34687023906";
    a.target = "_blank"; a.rel = "noopener";
    caja.appendChild(a);
    lista.appendChild(caja);
    contador.textContent = "";
  }
  leerURL();
  fetch(raiz.getAttribute("data-fuente") || "data/carta.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) { datos = j; pintarControles(); pintar(); })
    .catch(fallo);
})();
