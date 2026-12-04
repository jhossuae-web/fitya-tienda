(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => CONFIG.moneda + (/[A-Za-z]$/.test(CONFIG.moneda) ? " " : "") + Number(n).toLocaleString("es", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const porId = (id) => PRODUCTOS.find((p) => p.id === id);

  /* ---------- Metricas ---------- */
  function cargarMetricas() {
    if (CONFIG.ga4) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.ga4);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag("js", new Date());
      gtag("config", CONFIG.ga4);
    }
    if (CONFIG.metaPixel) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", CONFIG.metaPixel);
      fbq("track", "PageView");
    }
    if (CONFIG.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", CONFIG.clarity);
    }
  }

  // Eventos: ver_producto, agregar_carrito, abrir_carrito, enviar_whatsapp, consulta_whatsapp
  const MAPA_META = { ver_producto: "ViewContent", agregar_carrito: "AddToCart", abrir_carrito: "InitiateCheckout", enviar_whatsapp: "Lead", consulta_whatsapp: "Contact" };
  const MAPA_GA = { ver_producto: "view_item", agregar_carrito: "add_to_cart", abrir_carrito: "begin_checkout", enviar_whatsapp: "generate_lead", consulta_whatsapp: "contact" };
  function track(evento, datos) {
    datos = datos || {};
    const base = { currency: "MXN", value: datos.valor || 0, items: datos.items || [] };
    if (window.gtag) gtag("event", MAPA_GA[evento] || evento, base);
    if (window.fbq) fbq("track", MAPA_META[evento] || evento, { value: base.value, currency: base.currency, content_ids: base.items.map((i) => i.item_id) });
  }

  /* ---------- Estado ---------- */
  const CLAVE = "carritoTienda";
  let carrito = [];
  try { carrito = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { carrito = []; }
  carrito = carrito.filter((i) => porId(i.id));
  let categoria = "Todos";
  let busqueda = "";
  let orden = "";

  const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(carrito));
  const total = () => carrito.reduce((t, i) => t + porId(i.id).precio * i.qty, 0);
  const cuenta = () => carrito.reduce((t, i) => t + i.qty, 0);

  /* ---------- Aviso ---------- */
  let tAviso;
  function aviso(texto) {
    const a = $("#aviso");
    a.textContent = texto;
    a.classList.add("ver");
    clearTimeout(tAviso);
    tAviso = setTimeout(() => a.classList.remove("ver"), 2400);
  }

  /* ---------- Catalogo ---------- */
  function fotoDe(p, v) {
    return (p.imagenes && v && p.imagenes[v]) || p.imagen || "";
  }
  function visual(p, clase, v) {
    const f = fotoDe(p, v);
    return f
      ? '<img src="' + esc(f) + '" alt="' + esc(p.nombre) + '" loading="lazy">'
      : '<span class="' + (clase || "emoji") + '">' + esc(p.emoji || "🛍️") + "</span>";
  }

  function renderChips() {
    const cats = ["Todos"].concat([...new Set(PRODUCTOS.map((p) => p.categoria))]);
    $("#chips").innerHTML = cats
      .map((c) => '<button class="chip' + (c === categoria ? " activo" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>")
      .join("");
  }

  function renderProductos() {
    let lista = PRODUCTOS.filter((p) => (categoria === "Todos" || p.categoria === categoria) &&
      (p.nombre + " " + p.descripcion + " " + p.categoria + " " + (p.marca || "")).toLowerCase().includes(busqueda));
    if (orden === "menor") lista.sort((a, b) => a.precio - b.precio);
    if (orden === "mayor") lista.sort((a, b) => b.precio - a.precio);
    if (orden === "az") lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

    $("#sinResultados").hidden = lista.length > 0;
    $("#grilla").innerHTML = lista.map((p, n) => {
      const vars = p.variantes && p.variantes.length
        ? '<select data-var="' + esc(p.id) + '" aria-label="Opcion">' + p.variantes.map((v) => "<option>" + esc(v) + "</option>").join("") + "</select>"
        : "";
      return '<article class="tarjeta" style="animation-delay:' + n * 40 + 'ms">' +
        '<div class="foto" data-foto="' + esc(p.id) + '">' + (p.etiqueta ? '<span class="etiqueta">' + esc(p.etiqueta) + "</span>" : "") + visual(p, "", p.variantes && p.variantes[0]) + "</div>" +
        '<div class="cuerpo"><span class="categoria">' + esc(p.categoria) + (p.marca ? " · " + esc(p.marca) : "") + "</span><h3>" + esc(p.nombre) + "</h3>" +
        '<p class="desc">' + esc(p.descripcion) + "</p>" + vars +
        '<div class="precio">' + money(p.precio) + "</div>" +
        '<div class="acciones"><button class="agregar" data-add="' + esc(p.id) + '">Agregar</button>' +
        '<button class="comprar" data-buy="' + esc(p.id) + '">Comprar ya</button></div></div></article>';
    }).join("");
  }

  const variante = (id) => { const s = document.querySelector('[data-var="' + id + '"]'); return s ? s.value : ""; };

  /* ---------- Carrito ---------- */
  function agregar(id, v) {
    const ex = carrito.find((i) => i.id === id && i.variante === v);
    if (ex) ex.qty++; else carrito.push({ id: id, variante: v, qty: 1 });
    guardar(); renderCarrito();
    const p = porId(id);
    track("agregar_carrito", { valor: p.precio, items: [{ item_id: p.id, item_name: p.nombre, price: p.precio, quantity: 1 }] });
    const c = $("#contador"); c.classList.remove("salto"); void c.offsetWidth; c.classList.add("salto");
    aviso(p.nombre + " agregado al carrito");
  }

  function renderCarrito() {
    $("#contador").textContent = cuenta();
    const lista = $("#carritoLista");
    if (!carrito.length) {
      lista.innerHTML = '<div class="carrito-vacio"><span>🛒</span>Tu carrito esta vacio.<br>Agrega productos para armar tu pedido.</div>';
      $("#carritoPie").style.display = "none";
    } else {
      $("#carritoPie").style.display = "";
      lista.innerHTML = carrito.map((it, idx) => {
        const p = porId(it.id);
        return '<div class="item"><div class="mini">' + visual(p, "", it.variante) + "</div><div><b>" + esc(p.nombre) + "</b>" +
          (it.variante ? "<small>" + esc(it.variante) + "</small>" : "") +
          '<div class="cantidad"><button data-menos="' + idx + '" aria-label="Menos">−</button><span>' + it.qty +
          '</span><button data-mas="' + idx + '" aria-label="Mas">+</button></div></div>' +
          '<div><div class="sub">' + money(p.precio * it.qty) + '</div><button class="quitar" data-quitar="' + idx + '">Quitar</button></div></div>';
      }).join("");
    }
    $("#total").textContent = money(total());

    const meta = Number(CONFIG.envioGratisDesde) || 0;
    const caja = $("#envio");
    if (meta > 0 && carrito.length) {
      caja.hidden = false;
      const falta = meta - total();
      $("#envioTexto").textContent = falta > 0 ? "Te faltan " + money(falta) + " para envio gratis" : "Tienes envio gratis 🎉";
      $("#envioBarra").style.width = Math.min(100, (total() / meta) * 100) + "%";
    } else caja.hidden = true;
  }

  function abrirCarrito() {
    $("#carrito").classList.add("abierto");
    $("#carrito").setAttribute("aria-hidden", "false");
    $("#fondo").hidden = false;
    if (carrito.length) track("abrir_carrito", { valor: total() });
  }
  function cerrarCarrito() {
    $("#carrito").classList.remove("abierto");
    $("#carrito").setAttribute("aria-hidden", "true");
    $("#fondo").hidden = true;
  }

  /* ---------- WhatsApp ---------- */
  function numeroValido() {
    const n = String(CONFIG.whatsapp || "").replace(/\D/g, "");
    return n.length >= 8 && !/^\d?0+$/.test(n) && !n.endsWith("0000000000") ? n : "";
  }

  function abrirWhatsApp(texto) {
    const n = numeroValido();
    if (!n) { aviso("Configura tu numero de WhatsApp en config.js"); return false; }
    window.open("https://wa.me/" + n + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    return true;
  }

  function armarMensaje(items) {
    const L = [CONFIG.mensajeInicio, ""];
    let suma = 0;
    items.forEach((it) => {
      const p = porId(it.id), sub = p.precio * it.qty;
      suma += sub;
      L.push("• " + it.qty + " x " + p.nombre + (it.variante ? " (" + it.variante + ")" : "") + " = " + money(sub));
    });
    L.push("", "Total: " + money(suma));
    const nombre = $("#cliNombre").value.trim(), dir = $("#cliDireccion").value.trim(), notas = $("#cliNotas").value.trim();
    if (nombre || dir || notas) L.push("");
    if (nombre) L.push("Nombre: " + nombre);
    if (dir) L.push("Direccion: " + dir);
    if (notas) L.push("Notas: " + notas);
    if (CONFIG.mensajeFin) L.push("", CONFIG.mensajeFin);
    return L.join("\n");
  }

  function eventosItems(items) {
    return items.map((it) => { const p = porId(it.id); return { item_id: p.id, item_name: p.nombre, price: p.precio, quantity: it.qty }; });
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.cat) { categoria = t.dataset.cat; renderChips(); renderProductos(); }
    else if (t.dataset.add) { agregar(t.dataset.add, variante(t.dataset.add)); }
    else if (t.dataset.buy) {
      const item = [{ id: t.dataset.buy, variante: variante(t.dataset.buy), qty: 1 }];
      if (abrirWhatsApp(armarMensaje(item))) track("enviar_whatsapp", { valor: porId(t.dataset.buy).precio, items: eventosItems(item) });
    }
    else if (t.dataset.mas) { carrito[+t.dataset.mas].qty++; guardar(); renderCarrito(); }
    else if (t.dataset.menos) { const i = carrito[+t.dataset.menos]; if (--i.qty <= 0) carrito.splice(+t.dataset.menos, 1); guardar(); renderCarrito(); }
    else if (t.dataset.quitar) { carrito.splice(+t.dataset.quitar, 1); guardar(); renderCarrito(); }
  });

  $("#abrirCarrito").addEventListener("click", abrirCarrito);
  $("#cerrarCarrito").addEventListener("click", cerrarCarrito);
  $("#fondo").addEventListener("click", cerrarCarrito);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarCarrito(); });
  $("#vaciar").addEventListener("click", () => { carrito = []; guardar(); renderCarrito(); });
  $("#buscar").addEventListener("input", (e) => { busqueda = e.target.value.trim().toLowerCase(); renderProductos(); });
  document.addEventListener("change", (e) => {
    const id = e.target.dataset && e.target.dataset.var;
    if (!id) return;
    const p = porId(id), f = fotoDe(p, e.target.value);
    const caja = document.querySelector('[data-foto="' + id + '"]');
    if (!caja || !f) return;
    const img = caja.querySelector("img");
    if (img) img.src = f;
  });
  $("#orden").addEventListener("change", (e) => { orden = e.target.value; renderProductos(); });

  $("#enviarPedido").addEventListener("click", () => {
    if (!carrito.length) return aviso("Tu carrito esta vacio");
    if (abrirWhatsApp(armarMensaje(carrito))) {
      track("enviar_whatsapp", { valor: total(), items: eventosItems(carrito) });
      aviso("Pedido enviado a WhatsApp");
    }
  });

  function consulta() {
    if (abrirWhatsApp(CONFIG.mensajeConsulta)) track("consulta_whatsapp");
  }
  $("#wspFlotante").addEventListener("click", consulta);
  $("#heroWsp").addEventListener("click", consulta);

  /* ---------- Inicio ---------- */
  function iniciar() {
    const r = document.documentElement.style;
    r.setProperty("--acento", CONFIG.colorPrincipal);
    r.setProperty("--oscuro", CONFIG.colorOscuro);
    document.title = CONFIG.tienda + " | Suplementos deportivos";
    $("#logo").textContent = CONFIG.tienda;
    $("#pieTienda").textContent = CONFIG.tienda;
    $("#heroTitulo").textContent = CONFIG.eslogan;
    if (CONFIG.subtitulo) $("#heroTexto").textContent = CONFIG.subtitulo;
    if (CONFIG.aviso) { $("#avisoTop").textContent = CONFIG.aviso; $("#avisoTop").hidden = false; }
    if (CONFIG.ciudad) $("#bCiudad").textContent = "En " + CONFIG.ciudad;
    if (CONFIG.pagos) $("#bPagos").textContent = CONFIG.pagos;
    if (CONFIG.mayoristas) $("#bMayor").textContent = CONFIG.mayoristas;
    if (CONFIG.colorAcento) r.setProperty("--acento2", CONFIG.colorAcento);
    cargarMetricas();
    renderChips();
    renderProductos();
    renderCarrito();
  }
  iniciar();
})();
