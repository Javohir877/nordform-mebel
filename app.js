/* NordForm — vanilla JS, hech qanday kutubxonasiz */
(function () {
  "use strict";
  var D = window.NF;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = {};
  D.PRODUCTS.forEach(function (p, i) { p.order = i; byId[p.id] = p; });
  var catName = {};
  D.CATEGORIES.forEach(function (c) { catName[c.id] = c.name; });

  /* ---------- helpers ---------- */
  /* Mahsulot rasmlari lokal (img/<id>-<rang>.webp, 500 va 1000px); kategoriyalar Unsplash'dan */
  function img(id, w) {
    if (id.indexOf("img/") === 0) return id + (w <= 500 ? "-500" : "") + ".webp";
    return "https://images.unsplash.com/photo-" + id + "?w=" + w + "&q=70&auto=format&fit=crop";
  }
  function pic(p, c) { return (p.imgs && p.imgs[c]) || p.img; }
  function srcSet(id) { return img(id, 500) + " 500w, " + img(id, 1000) + " 1000w"; }
  /* Rang rasmlarini oldindan yuklash (kartochka: srcset, modal: 1000px) */
  var preloaded = {};
  function preload(id, w, sizes, done) {
    var key = id + "|" + (sizes ? "set" : w);
    var im = new Image();
    if (sizes) { im.sizes = sizes; im.srcset = srcSet(id); }
    im.src = img(id, w);
    preloaded[key] = true;
    if (!done) return;
    var fin = function () { done(); fin = function () {}; };
    if (im.decode) im.decode().then(fin, fin); else { im.onload = im.onerror = fin; }
  }
  function warmColors(p, w, sizes) {
    if (!p.imgs) return;
    p.colors.forEach(function (c) { var id = pic(p, c); if (!preloaded[id + "|" + (sizes ? "set" : w)]) preload(id, w, sizes); });
  }
  /* Rasmni almashtirish: yangisi yuklangach, eskisi ustida qisqa crossfade */
  var wants = {}; // har bir joy (kartochka / modal) uchun oxirgi so'ralgan rasm
  function swapPhoto(key, getEl, id, w, withSet, done) {
    var el = getEl(); if (!el) return;
    wants[key] = id;
    preload(id, w, withSet ? el.sizes : null, function () {
      var cur = getEl();
      if (!cur || wants[key] !== id) return; // boshqa rang tanlangan yoki oyna yopilgan
      var ghost = null;
      if (!reduceMotion && cur.complete && cur.naturalWidth) {
        ghost = document.createElement("img");
        ghost.className = "img-ghost"; ghost.alt = ""; ghost.setAttribute("aria-hidden", "true");
        ghost.src = cur.currentSrc || cur.src;
        cur.parentNode.insertBefore(ghost, cur.nextSibling);
      }
      if (withSet) cur.srcset = srcSet(id);
      cur.src = img(id, w);
      cur.classList.remove("img-fail");
      if (done) done();
      if (ghost) {
        requestAnimationFrame(function () { requestAnimationFrame(function () { ghost.classList.add("is-out"); }); });
        setTimeout(function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 520);
      }
    });
  }
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function calcPrice(p, mat, size) {
    var o = D.OPTIONS[p.opt] || {};
    var k = 1;
    if (o.material && o.material[mat]) k *= o.material[mat][1];
    if (o.size && o.size[size]) k *= o.size[size][1];
    return Math.round(p.price * k / 10000) * 10000;
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  var ICON = function (id) { return '<svg><use href="#' + id + '"/></svg>'; };
  var FAIL = ' onerror="this.classList.add(\'img-fail\')"';

  /* ---------- state ---------- */
  var cart = (store("nf_cart") || []).filter(function (l) { return byId[l.id]; });
  var favs = (store("nf_favs") || []).filter(function (id) { return byId[id]; });
  var pick = {}; // tanlangan rang har bir kartochka uchun
  var F = { cat: "all", min: null, max: null, colors: [], onlyNew: false, q: "", sort: "popular" };

  /* ---------- categories ---------- */
  function countIn(cat) { return D.PRODUCTS.filter(function (p) { return p.cat === cat; }).length; }
  /* kategoriya guruhlari (karusel tablari uchun) */
  var GROUP = { yumshoq: "home", yotoqxona: "home", eshiklar: "home", shkaflar: "home", oshxona: "kitchen", "stol-stul": "kitchen", ofis: "work", bolalar: "work" };
  $("#cats").innerHTML = D.CATEGORIES.map(function (c, i) {
    return '<a class="cat" href="#katalog" data-cat="' + c.id + '" data-group="' + (GROUP[c.id] || "home") + '">' +
      '<img loading="lazy" decoding="async" src="' + img(c.img, 700) + '" alt="' + esc(c.name) + '"' + FAIL + '>' +
      '<span class="cat__chip">' + (i < 9 ? "0" : "") + (i + 1) + ' · ' + esc(c.hint) + '</span>' +
      '<div class="cat__panel"><span>Kategoriya</span><b>' + esc(c.name) + '</b>' +
      '<div class="cat__row"><span>' + countIn(c.id) + ' ta mahsulot</span>' + ICON("i-arrow") + '</div></div></a>';
  }).join("");
  var catLinks = D.CATEGORIES.map(function (c) { return '<a href="#katalog" data-cat="' + c.id + '">' + esc(c.name) + '<small>' + countIn(c.id) + '</small></a>'; }).join("");
  $("#menuCats").innerHTML = catLinks;
  $("#footerCats").innerHTML = catLinks.replace(/<small>\d+<\/small>/g, "");

  $("#catFilter").innerHTML = '<button data-cat="all" class="is-active">Barchasi <small>' + D.PRODUCTS.length + '</small></button>' +
    D.CATEGORIES.map(function (c) { return '<button data-cat="' + c.id + '">' + esc(c.name) + ' <small>' + countIn(c.id) + '</small></button>'; }).join("");

  var usedColors = {};
  D.PRODUCTS.forEach(function (p) { p.colors.forEach(function (c) { usedColors[c] = 1; }); });
  $("#colorFilter").innerHTML = Object.keys(D.COLORS).filter(function (k) { return usedColors[k]; }).map(function (k) {
    var c = D.COLORS[k];
    return '<button data-color="' + k + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '" style="background:' + c.hex + '"></button>';
  }).join("");

  /* ---------- catalog ---------- */
  function filtered() {
    var q = F.q.trim().toLowerCase();
    var list = D.PRODUCTS.filter(function (p) {
      if (F.cat !== "all" && p.cat !== F.cat) return false;
      if (F.min != null && p.price < F.min) return false;
      if (F.max != null && p.price > F.max) return false;
      if (F.onlyNew && p.badge !== "Yangi") return false;
      if (F.colors.length && !p.colors.some(function (c) { return F.colors.indexOf(c) > -1; })) return false;
      if (q) {
        var hay = (p.name + " " + catName[p.cat] + " " + p.desc + " " + p.colors.map(function (c) { return D.COLORS[c].name; }).join(" ")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var s = F.sort;
    list.sort(function (a, b) {
      if (s === "price-asc") return a.price - b.price;
      if (s === "price-desc") return b.price - a.price;
      if (s === "name") return a.name.localeCompare(b.name);
      if (s === "new") return (b.badge === "Yangi") - (a.badge === "Yangi") || a.order - b.order;
      return (b.badge === "Bestseller") - (a.badge === "Bestseller") || a.order - b.order;
    });
    return list;
  }

  function cardColor(p) {
    var c = pick[p.id];
    if (!c && F.colors.length) c = p.colors.filter(function (x) { return F.colors.indexOf(x) > -1; })[0];
    return c || p.colors[0];
  }

  function swatchHTML(p, active, lg) {
    return '<div class="swatches' + (lg ? " swatches--lg" : "") + '" role="radiogroup" aria-label="Rang">' +
      p.colors.map(function (k) {
        var c = D.COLORS[k];
        return '<button class="sw' + (k === active ? " is-active" : "") + '" role="radio" aria-checked="' + (k === active) + '" data-sw="' + k + '" aria-label="' + esc(c.name) + '" style="background:' + c.hex + '"></button>';
      }).join("") + '<span class="sw-label">' + esc(D.COLORS[active].name) + '</span></div>';
  }

  function cardHTML(p, i) {
    var col = cardColor(p);
    var badge = p.badge ? '<span class="card__badge' + (p.badge === "Yangi" ? " card__badge--new" : "") + '">' + esc(p.badge) + '</span>' : "";
    return '<article class="card" data-id="' + p.id + '">' +
      '<div class="card__media" data-open>' +
        '<img loading="lazy" decoding="async" src="' + img(pic(p, col), 500) + '" srcset="' + srcSet(pic(p, col)) + '" sizes="(max-width:1024px) 50vw, 30vw" alt="' + esc(p.name) + '"' + FAIL + '>' +
        badge + '<span class="card__glare" aria-hidden="true"></span>' +
        '<button class="card__quick" data-open>Tez ko\'rish</button>' +
      '</div>' +
      '<div class="card__body">' +
        '<div class="card__top"><span class="card__cat">' + esc(catName[p.cat]) + '</span><h3 class="card__name" data-open>' + esc(p.name) + '</h3></div>' +
        swatchHTML(p, col) +
        '<div class="card__row"><span class="price"><small>dan </small>' + money(p.price) + '</span>' +
        '<button class="card__add" data-add aria-label="Savatga qo\'shish">' + ICON("i-bag") + '</button></div>' +
      '</div></article>';
  }

  function renderGrid() {
    var list = filtered();
    $("#grid").innerHTML = list.map(cardHTML).join("");
    stageCards();
    $("#empty").hidden = list.length > 0;
    $("#catalogTitle").textContent = F.cat === "all" ? "Barcha mebellar" : catName[F.cat];
    renderActive(list.length);
    $$("#catFilter button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.cat === F.cat); });
    $$("#colorFilter button").forEach(function (b) { b.classList.toggle("is-active", F.colors.indexOf(b.dataset.color) > -1); });
    $$("#nav a[data-cat]").forEach(function (a) { a.classList.toggle("is-active", a.dataset.cat === F.cat && F.cat !== "all"); });
  }

  function renderActive(n) {
    var t = [];
    if (F.q) t.push(['q', '“' + esc(F.q) + '”']);
    if (F.cat !== "all") t.push(["cat", esc(catName[F.cat])]);
    if (F.min != null || F.max != null) t.push(["price", (F.min ? money(F.min) : "0") + " – " + (F.max ? money(F.max) : "∞")]);
    F.colors.forEach(function (c) { t.push(["color:" + c, esc(D.COLORS[c].name)]); });
    if (F.onlyNew) t.push(["new", "Yangiliklar"]);
    $("#activeBar").innerHTML = '<span>' + n + ' ta mahsulot</span>' + t.map(function (x) {
      return '<span class="tag">' + x[1] + '<button data-clear="' + x[0] + '" aria-label="Olib tashlash">' + ICON("i-close") + '</button></span>';
    }).join("");
  }

  function setCat(cat) { F.cat = cat; renderGrid(); }
  function resetFilters() {
    F.cat = "all"; F.min = F.max = null; F.colors = []; F.onlyNew = false; F.q = "";
    $("#priceMin").value = $("#priceMax").value = ""; $("#onlyNew").checked = false; $("#searchInput").value = "";
    renderGrid();
  }

  /* ---------- rang rasmlarini oldindan yuklash (hover / fokus / teginish) ---------- */
  function warmCard(e) {
    var card = e.target.closest && e.target.closest(".card");
    if (!card || card.dataset.warm) return;
    card.dataset.warm = "1";
    var im = $(".card__media img", card), p = byId[card.dataset.id];
    if (p && im) warmColors(p, 500, im.sizes);
  }
  document.addEventListener("mouseover", warmCard);
  document.addEventListener("focusin", warmCard);
  document.addEventListener("touchstart", warmCard, { passive: true });

  /* ---------- global click delegation ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var catLink = t.closest("[data-cat]");
    if (catLink && !catLink.closest("#catFilter")) {
      setCat(catLink.dataset.cat);
      closeNav();
      return; // anchor scrolls to #katalog naturally
    }
    var card = t.closest(".card");
    if (card) {
      var p = byId[card.dataset.id];
      var sw = t.closest("[data-sw]");
      if (sw) {
        pick[p.id] = sw.dataset.sw;
        $$(".sw", card).forEach(function (b) { var on = b === sw; b.classList.toggle("is-active", on); b.setAttribute("aria-checked", on); });
        var lab = $(".sw-label", card);
        lab.textContent = D.COLORS[sw.dataset.sw].name;
        replay(lab, "is-swap"); replay(sw, "is-pick");
        if (p.imgs) swapPhoto("c:" + p.id, function () { return $(".card__media img:not(.img-ghost)", card); }, pic(p, sw.dataset.sw), 500, true);
        return;
      }
      if (t.closest("[data-fav]")) { toggleFav(p.id); return; }
      var addBtn = t.closest("[data-add]");
      if (addBtn) {
        flyToCart($(".card__media img", card));
        addBtn.classList.remove("added"); void addBtn.offsetWidth; addBtn.classList.add("added");
        addToCart(p.id, cardColor(p), 0, 0, 1); return;
      }
      if (t.closest("[data-open]")) { openModal(p.id); return; }
    }
  });

  $("#catFilter").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setCat(b.dataset.cat); });
  $("#colorFilter").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.color, i = F.colors.indexOf(k);
    if (i > -1) F.colors.splice(i, 1); else F.colors.push(k);
    renderGrid();
  });
  function readPrice() {
    var a = parseInt($("#priceMin").value, 10), b = parseInt($("#priceMax").value, 10);
    F.min = isNaN(a) ? null : a; F.max = isNaN(b) ? null : b;
    renderGrid();
  }
  var priceT;
  ["#priceMin", "#priceMax"].forEach(function (s) { $(s).addEventListener("input", function () { clearTimeout(priceT); priceT = setTimeout(readPrice, 300); }); });
  $("#pricePresets").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $("#priceMin").value = b.dataset.min || ""; $("#priceMax").value = b.dataset.max || "";
    readPrice();
  });
  $("#onlyNew").addEventListener("change", function () { F.onlyNew = this.checked; renderGrid(); });
  $("#sortSelect").addEventListener("change", function () { F.sort = this.value; renderGrid(); });
  $("#resetFilters").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);
  $("#activeBar").addEventListener("click", function (e) {
    var b = e.target.closest("[data-clear]"); if (!b) return;
    var k = b.dataset.clear;
    if (k === "q") { F.q = ""; $("#searchInput").value = ""; }
    else if (k === "cat") F.cat = "all";
    else if (k === "price") { F.min = F.max = null; $("#priceMin").value = $("#priceMax").value = ""; }
    else if (k === "new") { F.onlyNew = false; $("#onlyNew").checked = false; }
    else if (k.indexOf("color:") === 0) F.colors.splice(F.colors.indexOf(k.slice(6)), 1);
    renderGrid();
  });

  /* search */
  var searchT;
  $("#searchInput").addEventListener("input", function () {
    var v = this.value;
    clearTimeout(searchT);
    searchT = setTimeout(function () { F.q = v; renderGrid(); }, 180);
  });
  $("#searchInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter") { F.q = this.value; renderGrid(); $("#katalog").scrollIntoView(); $(".search").classList.remove("is-open"); }
  });
  $("#searchToggle").addEventListener("click", function () {
    var s = $(".search"); s.classList.toggle("is-open");
    if (s.classList.contains("is-open")) $("#searchInput").focus();
  });

  /* mobile nav + filters */
  var overlay = $("#overlay");
  var layers = [];
  var ovT;
  function showOverlay(closeFn) {
    layers.push(closeFn); clearTimeout(ovT);
    overlay.classList.remove("is-leaving"); overlay.hidden = false; document.body.classList.add("lock");
  }
  function hideOverlay(closeFn) {
    layers = layers.filter(function (f) { return f !== closeFn; });
    if (layers.length) return;
    document.body.classList.remove("lock");
    overlay.classList.add("is-leaving");
    ovT = setTimeout(function () { overlay.hidden = true; overlay.classList.remove("is-leaving"); }, reduceMotion ? 0 : 350);
  }
  overlay.addEventListener("click", function () { var f = layers[layers.length - 1]; if (f) f(); });
  /* to'liq ekranli menyu */
  function setNav(on) {
    $("#nav").classList.toggle("is-open", on); $("#nav").setAttribute("aria-hidden", String(!on));
    $(".header").classList.toggle("nav-open", on);
    $("#menuBtn").setAttribute("aria-expanded", String(on));
    $("#menuBtn").setAttribute("aria-label", on ? "Menyuni yopish" : "Menyuni ochish");
  }
  function openNav() { setNav(true); showOverlay(closeNav); }
  function closeNav() {
    if (!$("#nav").classList.contains("is-open")) return;
    setNav(false); hideOverlay(closeNav);
  }
  $("#nav").addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(); });
  $("#menuBtn").addEventListener("click", function () { if ($("#nav").classList.contains("is-open")) closeNav(); else openNav(); });
  function openFilters() { $("#filters").classList.add("is-open"); showOverlay(closeFilters); }
  function closeFilters() { if (!$("#filters").classList.contains("is-open")) return; $("#filters").classList.remove("is-open"); hideOverlay(closeFilters); }
  $("#filterToggle").addEventListener("click", openFilters);
  $("#filterClose").addEventListener("click", closeFilters);
  $("#filterApply").addEventListener("click", function () { closeFilters(); $("#katalog").scrollIntoView(); });

  /* ---------- favorites ---------- */
  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i > -1) favs.splice(i, 1); else favs.push(id);
    store("nf_favs", favs);
    var on = i === -1;
    $$('.card[data-id="' + id + '"] .card__fav, [data-mfav="' + id + '"]').forEach(function (b) { b.classList.toggle("is-fav", on); b.setAttribute("aria-pressed", on); });
    updateCounts(on ? "fav" : null);
    toast(on ? "Sevimlilarga qo'shildi" : "Sevimlilardan olib tashlandi", on ? ["Ko'rish", function () { openDrawer("fav"); }] : null);
    if (drawerOpen && tab === "fav") renderDrawer();
  }

  /* ---------- cart ---------- */
  function lineKey(l) { return [l.id, l.color, l.mat, l.size].join("|"); }
  function addToCart(id, color, mat, size, qty) {
    var l = { id: id, color: color, mat: mat || 0, size: size || 0, qty: qty || 1 };
    var ex = cart.filter(function (x) { return lineKey(x) === lineKey(l); })[0];
    if (ex) ex.qty += l.qty; else cart.push(l);
    saveCart();
    updateCounts("cart");
    toast(byId[id].name + " savatga qo'shildi", ["Savat", function () { openDrawer("cart"); }]);
  }
  function saveCart() { store("nf_cart", cart); }
  function cartTotal() { return cart.reduce(function (s, l) { return s + calcPrice(byId[l.id], l.mat, l.size) * l.qty; }, 0); }
  function cartQty() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }

  function updateCounts(bump) {
    var c = cartQty(), f = favs.length;
    var cc = $("#cartCount"), fc = $("#favCount");
    cc.textContent = c; cc.hidden = !c;
    fc.textContent = f; fc.hidden = !f;
    $("#cartTabCount").textContent = c ? "(" + c + ")" : "";
    $("#favTabCount").textContent = f ? "(" + f + ")" : "";
    var el = bump === "cart" ? cc : bump === "fav" ? fc : null;
    if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  }

  /* ---------- drawer ---------- */
  var drawer = $("#drawer"), drawerOpen = false, tab = "cart", step = "list", drawerT;
  function openDrawer(which) {
    tab = which || "cart"; step = "list";
    if (!drawerOpen) {
      clearTimeout(drawerT); drawer.classList.remove("is-static");
      renderDrawer();
      drawerOpen = true; drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); showOverlay(closeDrawer);
      drawerT = setTimeout(function () { drawer.classList.add("is-static"); }, 800);
    } else renderDrawer();
    setTimeout(function () { $("#drawerClose").focus(); }, 50);
  }
  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false; drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); hideOverlay(closeDrawer);
  }
  $("#cartBtn").addEventListener("click", function () { openDrawer("cart"); });
  $("#favBtn").addEventListener("click", function () { openDrawer("fav"); });
  $("#drawerClose").addEventListener("click", closeDrawer);
  $$(".tabs button").forEach(function (b) { b.addEventListener("click", function () { tab = b.dataset.tab; step = "list"; renderDrawer(); }); });

  function optLabel(p, kind, i) { var o = D.OPTIONS[p.opt]; return o && o[kind] ? o[kind][i][0] : ""; }

  function renderDrawer() {
    $$(".tabs button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.tab === tab); });
    var body = $("#drawerBody"), foot = $("#drawerFoot");
    if (tab === "fav") {
      foot.innerHTML = "";
      if (!favs.length) { body.innerHTML = emptyHTML("i-heart", "Sevimlilar bo'sh", "Yoqqan mebellarni ♡ tugmasi bilan saqlang."); return; }
      body.innerHTML = favs.map(function (id) {
        var p = byId[id];
        return '<div class="line" data-id="' + id + '"><img src="' + img(p.img, 200) + '" alt="" data-open loading="lazy"' + FAIL + '>' +
          '<div><div class="line__name" data-open>' + esc(p.name) + '</div><div class="line__meta">' + esc(catName[p.cat]) + '</div>' +
          '<div class="line__row"><span class="price">' + money(p.price) + '</span><button class="btn btn--line" style="height:36px;padding:0 14px" data-favadd>Savatga</button></div>' +
          '<button class="line__remove" data-favrm>Olib tashlash</button></div></div>';
      }).join("");
      return;
    }
    if (step === "done") return;
    if (!cart.length) { body.innerHTML = emptyHTML("i-bag", "Savat bo'sh", "Katalogdan o'zingizga yoqqan mebelni tanlang."); foot.innerHTML = ""; return; }
    if (step === "checkout") { renderCheckout(); return; }
    body.innerHTML = cart.map(function (l, i) {
      var p = byId[l.id], c = D.COLORS[l.color];
      var meta = ['<i style="background:' + c.hex + '"></i>' + esc(c.name), optLabel(p, "material", l.mat), optLabel(p, "size", l.size)].filter(Boolean).join(" · ");
      return '<div class="line" data-i="' + i + '" data-id="' + l.id + '"><img src="' + img(pic(p, l.color), 200) + '" alt="" data-open loading="lazy"' + FAIL + '>' +
        '<div><div class="line__name" data-open>' + esc(p.name) + '</div><div class="line__meta">' + meta + '</div>' +
        '<div class="line__row"><div class="qty"><button data-q="-1" aria-label="Kamaytirish">−</button><span>' + l.qty + '</span><button data-q="1" aria-label="Ko\'paytirish">+</button></div>' +
        '<span class="price">' + money(calcPrice(p, l.mat, l.size) * l.qty) + '</span></div>' +
        '<button class="line__remove" data-rm>Olib tashlash</button></div></div>';
    }).join("") + recsHTML();
    var total = cartTotal();
    foot.innerHTML = '<div class="cart-sum"><h4 class="cart-sum__title">Buyurtma xulosasi</h4><div class="sum"><span>Mahsulotlar (' + cartQty() + ')</span><span>' + money(total) + '</span></div>' +
      '<div class="sum"><span>Yetkazish va yig\'ish</span><span>Bepul</span></div>' +
      '<div class="sum"><span>Muddatli to\'lov, 12 oy</span><span>' + money(Math.ceil(total / 12 / 1000) * 1000) + ' / oy</span></div>' +
      '<div class="sum sum--total"><span>Jami</span><span>' + money(total) + '</span></div>' +
      '<button class="btn btn--dark btn--block" data-checkout>Buyurtma berish ' + ICON("i-arrow") + '</button>' +
      '<ul class="cart-perks"><li>Bepul yetkazish va yig\'ish</li><li>5 yil kafolat</li><li>14 kun ichida qaytarish</li></ul></div>';
  }
  /* savatdagi mebelga mos tavsiyalar: savatda yo'q kategoriyalardan */
  function recsHTML() {
    var inCart = {}, inCats = {};
    cart.forEach(function (l) { inCart[l.id] = 1; inCats[byId[l.id].cat] = 1; });
    var seen = {}, recs = [];
    D.PRODUCTS.slice().sort(function (a, b) { return (b.badge === "Bestseller") - (a.badge === "Bestseller") || a.order - b.order; })
      .forEach(function (p) {
        if (recs.length < 3 && !inCart[p.id] && !inCats[p.cat] && !seen[p.cat]) { seen[p.cat] = 1; recs.push(p); }
      });
    if (!recs.length) return "";
    return '<div class="recs"><h4>Bunga mos keladi</h4><div class="recs__grid">' + recs.map(function (p) {
      return '<div class="rec" data-rec="' + p.id + '"><div class="rec__media"><img src="' + img(p.img, 400) + '" alt="' + esc(p.name) + '" loading="lazy" data-recopen' + FAIL + '></div>' +
        '<b data-recopen>' + esc(p.name) + '</b><span>' + money(p.price) + '</span>' +
        '<button class="btn btn--line" data-recadd>Qo\'shish</button></div>';
    }).join("") + '</div></div>';
  }
  function emptyHTML(icon, title, text) {
    return '<div class="drawer-empty">' + ICON(icon) + '<b>' + title + '</b><p>' + text + '</p><a href="#katalog" class="btn btn--line" data-cat="all" data-closedrawer>Katalogga o\'tish</a></div>';
  }
  function renderCheckout() {
    $("#drawerBody").innerHTML = '<form class="checkout" id="checkoutForm" novalidate>' +
      '<h3>Buyurtmani rasmiylashtirish</h3>' +
      '<label>Ismingiz<input name="name" required autocomplete="name" placeholder="Ism Familiya"></label>' +
      '<label>Telefon raqam<input name="phone" required type="tel" autocomplete="tel" placeholder="+998 90 123 45 67"></label>' +
      '<label>Shahar<select name="city"><option>Toshkent</option><option>Samarqand</option><option>Farg\'ona</option><option>Buxoro</option><option>Andijon</option><option>Namangan</option><option>Boshqa</option></select></label>' +
      '<label>To\'lov usuli<select name="pay"><option>Naqd yoki karta (yetkazilganda)</option><option>Muddatli to\'lov, 12 oy</option><option>Bank o\'tkazmasi</option></select></label>' +
      '<p style="font-size:12.5px;color:var(--muted);margin:0">Menejerimiz 15 daqiqa ichida qo\'ng\'iroq qilib, buyurtmani tasdiqlaydi.</p>' +
      '</form>';
    $("#drawerFoot").innerHTML = '<div class="cart-sum"><h4 class="cart-sum__title">To\'lov</h4>' +
      '<div class="sum"><span>Mahsulotlar (' + cartQty() + ')</span><span>' + money(cartTotal()) + '</span></div>' +
      '<div class="sum"><span>Yetkazish va yig\'ish</span><span>Bepul</span></div>' +
      '<div class="sum sum--total"><span>Jami</span><span>' + money(cartTotal()) + '</span></div>' +
      '<button class="btn btn--gold btn--block" data-submit>Buyurtmani tasdiqlash</button>' +
      '<button class="btn btn--block" data-back>← Savatga qaytish</button></div>';
  }

  drawer.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-closedrawer]")) { closeDrawer(); return; }
    if (t.closest("[data-checkout]")) { step = "checkout"; renderDrawer(); return; }
    if (t.closest("[data-back]")) { step = "list"; renderDrawer(); return; }
    if (t.closest("[data-submit]")) { submitOrder(); return; }
    var rec = t.closest("[data-rec]");
    if (rec) {
      var rid = rec.dataset.rec;
      if (t.closest("[data-recadd]")) { addToCart(rid, byId[rid].colors[0], 0, 0, 1); renderDrawer(); }
      else if (t.closest("[data-recopen]")) openModal(rid);
      return;
    }
    var line = t.closest(".line"); if (!line) return;
    var id = line.dataset.id;
    if (t.closest("[data-open]")) { openModal(id); return; }
    if (t.closest("[data-favrm]")) { toggleFav(id); return; }
    if (t.closest("[data-favadd]")) { addToCart(id, byId[id].colors[0], 0, 0, 1); renderDrawer(); return; }
    var i = +line.dataset.i, q = t.closest("[data-q]");
    if (q) { cart[i].qty += +q.dataset.q; if (cart[i].qty < 1) cart.splice(i, 1); }
    else if (t.closest("[data-rm]")) cart.splice(i, 1);
    else return;
    saveCart(); updateCounts(); renderDrawer();
  });

  function submitOrder() {
    var f = $("#checkoutForm");
    var name = f.name.value.trim(), phone = f.phone.value.replace(/[^\d+]/g, "");
    var ok = true;
    [[f.name, name.length >= 2], [f.phone, phone.replace(/\D/g, "").length >= 9]].forEach(function (x) {
      x[0].style.borderColor = x[1] ? "" : "#b4552f"; if (!x[1]) ok = false;
    });
    if (!ok) { toast("Ism va telefon raqamni to'g'ri kiriting"); return; }
    var num = "NF-" + String(Date.now()).slice(-6);
    cart = []; saveCart(); updateCounts(); step = "done";
    $("#drawerBody").innerHTML = '<div class="success"><svg class="logo__mark"><use href="#logo-mark"/></svg><h3>Rahmat, ' + esc(name.split(" ")[0]) + '!</h3>' +
      '<p>Buyurtmangiz qabul qilindi. Raqami: <b>' + num + '</b>.<br>Menejerimiz tez orada ' + esc(f.phone.value) + ' raqamiga qo\'ng\'iroq qiladi.</p></div>';
    $("#drawerFoot").innerHTML = '<div class="cart-sum"><button class="btn btn--dark btn--block" data-closedrawer>Xaridni davom ettirish</button></div>';
  }

  /* ---------- product modal ---------- */
  var modal = $("#modal"), mState = null, lastFocus = null, modalT;
  function openModal(id) {
    var p = byId[id];
    lastFocus = document.activeElement;
    clearTimeout(modalT); modal.classList.remove("is-closing");
    mState = { id: id, color: cardColor(p), mat: 0, size: 0, qty: 1, fresh: true };
    wants.modal = null;
    renderModal();
    warmColors(p, 1000);
    mState.fresh = false;
    if (modal.hidden) { modal.hidden = false; document.body.classList.add("lock"); }
    setTimeout(function () { var c = $(".modal__close"); if (c) c.focus({ preventScroll: true }); $("#modalBox").scrollTop = 0; }, 30);
  }
  function closeModal() {
    if (modal.hidden || modal.classList.contains("is-closing")) return;
    modal.classList.add("is-closing");
    modalT = setTimeout(function () { modal.hidden = true; modal.classList.remove("is-closing"); }, reduceMotion ? 0 : 280);
    if (!layers.length) document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function segHTML(p, kind, title) {
    var o = D.OPTIONS[p.opt]; if (!o || !o[kind]) return "";
    return '<div class="opt"><h4>' + title + '<span>' + esc(o[kind][mState[kind === "material" ? "mat" : "size"]][0]) + '</span></h4><div class="seg" data-seg="' + kind + '">' +
      o[kind].map(function (x, i) {
        var active = i === mState[kind === "material" ? "mat" : "size"];
        var plus = x[1] > 1 ? '<small>+' + Math.round((x[1] - 1) * 100) + '%</small>' : "";
        return '<button data-i="' + i + '" class="' + (active ? "is-active" : "") + '">' + esc(x[0]) + plus + '</button>';
      }).join("") + '</div></div>';
  }
  function renderModal() {
    var p = byId[mState.id];
    var price = calcPrice(p, mState.mat, mState.size);
    $("#modalBox").innerHTML =
      '<div class="modal__media' + (mState.fresh ? "" : " is-static") + '"><img src="' + img(mState.shown || pic(p, mState.color), 1000) + '" alt="' + esc(p.name) + '"' + FAIL + '>' +
      (p.badge ? '<span class="card__badge' + (p.badge === "Yangi" ? " card__badge--new" : "") + '">' + esc(p.badge) + '</span>' : "") + '</div>' +
      '<div class="modal__info">' +
        '<button class="icon-btn modal__close" data-mclose aria-label="Yopish">' + ICON("i-close") + '</button>' +
        '<div><p class="eyebrow">' + esc(catName[p.cat]) + '</p><h2 id="mTitle">' + esc(p.name) + '</h2></div>' +
        '<p class="modal__desc">' + esc(p.desc) + '</p>' +
        '<div class="modal__price">' + money(price * mState.qty) + '<small>yoki ' + money(Math.ceil(price * mState.qty / 12 / 1000) * 1000) + ' × 12 oy, 0% ustamasiz</small></div>' +
        '<div class="opt"><h4>Rang<span>' + esc(D.COLORS[mState.color].name) + '</span></h4>' + swatchHTML(p, mState.color, true).replace(/<span class="sw-label">.*?<\/span>/, "") + '</div>' +
        segHTML(p, "material", "Material") +
        segHTML(p, "size", "O'lcham") +
        '<div class="modal__actions">' +
          '<div class="qty"><button data-mq="-1" aria-label="Kamaytirish">−</button><span>' + mState.qty + '</span><button data-mq="1" aria-label="Ko\'paytirish">+</button></div>' +
          '<button class="btn btn--dark" data-madd>' + ICON("i-bag") + ' Savatga qo\'shish</button>' +
        '</div>' +
        '<div class="modal__meta"><div><span>O\'lchamlari</span><b>' + esc(p.dims) + '</b></div><div><span>Yetkazish</span><b>3–7 kun, bepul</b></div><div><span>Kafolat</span><b>5 yil</b></div></div>' +
      '</div>';
  }
  modal.addEventListener("click", function (e) {
    var t = e.target;
    if (t === modal || t.closest("[data-mclose]")) { closeModal(); return; }
    var sw = t.closest("[data-sw]");
    if (sw) {
      var mp = byId[mState.id], shownId = mState.shown || pic(mp, mState.color), nextId = pic(mp, sw.dataset.sw);
      mState.color = sw.dataset.sw;
      if (nextId === shownId) { renderModal(); return; }
      mState.shown = shownId; renderModal(); // rasm hozircha eskisi, yangisi yuklangach almashadi
      swapPhoto("modal", function () { return $(".modal__media img:not(.img-ghost)"); }, nextId, 1000, false, function () { mState.shown = null; });
      return;
    }
    var seg = t.closest(".seg button");
    if (seg) { mState[seg.parentNode.dataset.seg === "material" ? "mat" : "size"] = +seg.dataset.i; renderModal(); return; }
    var q = t.closest("[data-mq]");
    if (q) { mState.qty = Math.max(1, mState.qty + +q.dataset.mq); renderModal(); return; }
    if (t.closest("[data-mfav]")) { toggleFav(mState.id); return; }
    if (t.closest("[data-madd]")) {
      pick[mState.id] = mState.color;
      flyToCart($(".modal__media img"));
      addToCart(mState.id, mState.color, mState.mat, mState.size, mState.qty);
      closeModal();
      if (drawerOpen) renderDrawer();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeModal();
    else if (layers.length) layers[layers.length - 1]();
  });

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg, action) {
    toastEl.innerHTML = "<span>" + esc(msg) + "</span>" + (action ? "<button>" + esc(action[0]) + "</button>" : "");
    if (action) toastEl.querySelector("button").onclick = function () { toastEl.classList.remove("is-on"); action[1](); };
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2800);
  }

  /* newsletter */
  $("#newsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    this.reset();
    toast("Rahmat! Obuna muvaffaqiyatli rasmiylashtirildi");
  });

  /* about animation on view */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in-view"); io.unobserve(x.target); } });
    }, { threshold: .3 });
    io.observe($("#biz"));
  } else $("#biz").classList.add("in-view");

  /* hero slider: fade in / fade out */
  (function () {
    var hero = $(".hero"), slides = $$(".hero__img", hero), cur = 0, timer, DUR = 6000;
    if (slides.length < 2) return;
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var pager = document.createElement("div");
    pager.className = "hero__pager";
    pager.style.setProperty("--slide", DUR / 1000 + "s");
    pager.innerHTML = '<div class="hero__label"></div><div class="hero__dots">' +
      slides.map(function (s, i) { return '<button aria-label="' + (i + 1) + '-slayd"></button>'; }).join("") + '</div>';
    hero.appendChild(pager);
    var dots = $$(".hero__dots button", pager), label = $(".hero__label", pager);
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function go(n) {
      slides[cur].classList.remove("is-on");
      cur = (n + slides.length) % slides.length;
      slides[cur].loading = "eager";
      slides[cur].classList.add("is-on");
      dots.forEach(function (d, i) { d.classList.toggle("is-done", i < cur); d.classList.remove("is-on"); });
      void pager.offsetWidth;
      dots[cur].classList.add("is-on");
      label.innerHTML = '<span>' + pad(cur + 1) + ' / ' + pad(slides.length) + '</span><b><span>' + esc(slides[cur].dataset.label || "") + '</span></b>';
      clearTimeout(timer);
      if (!still) timer = setTimeout(function () { go(cur + 1); }, DUR);
    }
    pager.addEventListener("click", function (e) { var i = dots.indexOf(e.target.closest("button")); if (i > -1) go(i); });
    hero.classList.add("is-slider");
    go(0);
  })();

  /* ---------- jonli effektlar ---------- */
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* savatga uchuvchi rasm */
  function flyToCart(srcImg) {
    if (reduceMotion || !srcImg || !srcImg.animate || !srcImg.naturalWidth) return;
    var a = srcImg.getBoundingClientRect(), b = $("#cartBtn").getBoundingClientRect();
    if (!a.width) return;
    var f = srcImg.cloneNode(); f.removeAttribute("srcset"); f.className = "fly"; f.alt = "";
    var w = Math.min(a.width, 220), h = w * a.height / a.width;
    f.style.cssText = "left:" + (a.left + (a.width - w) / 2) + "px;top:" + (a.top + (a.height - h) / 2) + "px;width:" + w + "px;height:" + h + "px";
    document.body.appendChild(f);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    f.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "4px" },
      { transform: "translate(" + dx * .55 + "px," + (dy * .55 - 60) + "px) scale(.5)", opacity: 1, offset: .6 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(.08)", opacity: .3, borderRadius: "50%" }
    ], { duration: 850, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = function () { f.remove(); };
  }

  /* ---------- kartochka animatsiyalari ---------- */
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* ekranga kirgan kartochkalar navbat bilan ochiladi */
  var cardIO = null;
  function stageCards() {
    var grid = $("#grid"), cards = $$(".card", grid);
    if (reduceMotion || !("IntersectionObserver" in window)) { grid.classList.remove("is-staged"); cards.forEach(function (c) { c.classList.add("is-in"); }); return; }
    if (!cardIO) cardIO = new IntersectionObserver(function (en) {
      var k = 0;
      en.filter(function (x) { return x.isIntersecting; })
        .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left; })
        .forEach(function (x) {
          x.target.style.setProperty("--d", Math.min(k++, 8) * 0.08 + "s");
          x.target.classList.add("is-in");
          cardIO.unobserve(x.target);
        });
    }, { threshold: .15, rootMargin: "0px 0px -30px 0px" });
    else cardIO.disconnect();
    grid.classList.add("is-staged");
    cards.forEach(function (c) { cardIO.observe(c); });
  }

  /* 3D egilish + yorug'lik: faqat sichqoncha bilan, rAF orqali */
  if (!reduceMotion && window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var gridEl = $("#grid"), tiltEl = null, tiltRect = null, px = 0, py = 0, tiltQueued = false;
    var resetTilt = function () {
      if (!tiltEl) return;
      ["--rx", "--ry"].forEach(function (v) { tiltEl.style.removeProperty(v); });
      tiltEl.classList.remove("is-tilt");
      tiltEl = tiltRect = null;
    };
    var tiltFrame = function () {
      tiltQueued = false;
      if (!tiltEl || !tiltEl.isConnected) { tiltEl = null; return; }
      if (!tiltRect) tiltRect = tiltEl.getBoundingClientRect();
      var x = Math.min(Math.max((px - tiltRect.left) / tiltRect.width, 0), 1);
      var y = Math.min(Math.max((py - tiltRect.top) / tiltRect.height, 0), 1);
      var s = tiltEl.style;
      s.setProperty("--ry", ((x - .5) * 6).toFixed(2) + "deg");
      s.setProperty("--rx", ((.5 - y) * 6).toFixed(2) + "deg");
      s.setProperty("--mx", (x * 100).toFixed(1) + "%");
      s.setProperty("--my", (y * 100).toFixed(1) + "%");
    };
    gridEl.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var m = e.target.closest(".card__media");
      if (m !== tiltEl) { resetTilt(); if (m) { tiltEl = m; m.classList.add("is-tilt"); } }
      if (!m) return;
      px = e.clientX; py = e.clientY;
      if (!tiltQueued) { tiltQueued = true; requestAnimationFrame(tiltFrame); }
    });
    gridEl.addEventListener("pointerleave", resetTilt);
    window.addEventListener("scroll", function () { tiltRect = null; }, { passive: true });
  }

  /* scroll progress, header soyasi, yuqoriga tugmasi */
  var prog = document.createElement("div"); prog.className = "progress"; document.body.appendChild(prog);
  var top = document.createElement("button"); top.className = "to-top"; top.setAttribute("aria-label", "Yuqoriga"); top.innerHTML = ICON("i-arrow");
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  document.body.appendChild(top);
  var header = $(".header"), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    header.classList.toggle("is-scrolled", y > 10);
    header.classList.toggle("is-light", y > heroH - 90);
    top.classList.toggle("is-on", y > 900);
    litWords();
    bandMove();
  }
  var heroH = 0;
  function measure() { heroH = $(".hero").offsetHeight; }
  measure();
  window.addEventListener("resize", function () { measure(); onScroll(); });

  /* Missiya: so'zlar o'qilgandek birin-ketin yorishadi */
  var stmt = $("#statement"), words = [];
  (function () {
    var gold = { "uyga": 1, "shakl": 1, "beramiz": 1 };
    stmt.innerHTML = stmt.textContent.trim().split(/\s+/).map(function (w) {
      var g = gold[w.replace(/[^a-z']/gi, "").toLowerCase()];
      return '<span class="w' + (g ? " is-gold" : "") + '">' + esc(w) + '</span>';
    }).join(" ");
    words = $$(".w", stmt);
    if (reduceMotion) words.forEach(function (w) { w.classList.add("is-lit"); });
  })();
  function litWords() {
    if (reduceMotion || !words.length) return;
    var r = stmt.getBoundingClientRect(), vh = innerHeight;
    if (r.top > vh || r.bottom < 0) return;
    var k = Math.min(Math.max((vh * .82 - r.top) / (r.height + vh * .3), 0), 1);
    var n = Math.round(k * words.length);
    words.forEach(function (w, i) { w.classList.toggle("is-lit", i < n); });
  }

  /* keng rasm lentasida yengil parallaks */
  var band = $(".band"), bandImg = $(".band__img");
  function bandMove() {
    if (reduceMotion) return;
    var r = band.getBoundingClientRect(), vh = innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    bandImg.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -0.08).toFixed(1) + "px");
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* sonlar sanog'i */
  function countUp(el) {
    var end = +el.dataset.count, suf = el.dataset.suffix || "", pad = +el.dataset.pad || 0, t0 = null, dur = 1600;
    if (reduceMotion) return;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      var txt = String(v); while (txt.length < pad) txt = "0" + txt;
      el.textContent = txt.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (k === 1 ? suf : "");
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* scroll reveal */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var groups = [".rule", ".section__head", ".tabs-line", ".cat", ".mission__media", ".mission__text > *", ".why__head", ".why__card", ".paths__img", ".path", ".process h2", ".process__art", ".steps li", ".band__content", ".story", ".newsletter__box", ".footer__grid > *", ".footer__pay"];
    groups.forEach(function (sel) {
      $$(sel).forEach(function (el) {
        var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(sibs, 5) * 0.09 + "s");
      });
    });
    var rio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target;
        el.classList.add("is-in");
        $$("[data-count]", el).forEach(countUp);
        rio.unobserve(el);
        /* kirish tugagach reveal klassi olinadi: hover effektlari bemalol ishlaydi */
        setTimeout(function () { el.classList.remove("reveal", "is-in"); el.style.removeProperty("--d"); }, 1600);
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { rio.observe(el); });
  }

  /* ---------- gorizontal karusellar ---------- */
  var rails = $$(".rail__nav").map(function (nav) {
    var rail = document.getElementById(nav.dataset.rail), bar = $(".rail__bar i", nav), cnt = $(".rail__count", nav);
    var btns = $$(".rail__btn", nav);
    function items() { return $$(".rail__track > *", rail).filter(function (el) { return !el.classList.contains("is-hidden"); }); }
    function stepW() { var it = items(); if (it.length < 2) return rail.clientWidth; return it[1].offsetLeft - it[0].offsetLeft; }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function update() {
      var sl = rail.scrollLeft, cw = rail.clientWidth, sw = rail.scrollWidth, max = sw - cw, list = items();
      bar.style.setProperty("--w", Math.min(100, cw / sw * 100).toFixed(2) + "%");
      bar.style.setProperty("--x", (sl / cw * 100).toFixed(2) + "%");
      var idx = max <= 2 ? 1 : Math.min(list.length, Math.round(sl / stepW()) + 1);
      if (max > 2 && sl >= max - 2) idx = list.length;
      cnt.textContent = pad(idx) + " / " + pad(list.length);
      btns[0].disabled = sl <= 2; btns[1].disabled = sl >= max - 2;
    }
    nav.addEventListener("click", function (e) {
      var b = e.target.closest(".rail__btn"); if (!b) return;
      rail.scrollBy({ left: +b.dataset.dir * stepW(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    var q = false;
    rail.addEventListener("scroll", function () { if (!q) { q = true; requestAnimationFrame(function () { q = false; update(); }); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
    return { rail: rail, update: update };
  });

  /* kategoriya guruhlari */
  $("#catTabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("#catTabs button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    var g = b.dataset.group;
    $$("#cats .cat").forEach(function (c) { c.classList.toggle("is-hidden", g !== "all" && c.dataset.group !== g); });
    rails[0].rail.scrollLeft = 0; rails[0].update();
  });

  /* jarayon: akkordeon + chizmadagi nuqta */
  var stepItems = $$("#steps li"), dots = $$(".p-dot");
  function openStep(i) {
    stepItems.forEach(function (li, k) { var on = k === i; li.classList.toggle("is-open", on); $("button", li).setAttribute("aria-expanded", String(on)); });
    dots.forEach(function (d) { d.classList.toggle("is-on", +d.dataset.step === i); });
    $("#processStep").textContent = "0" + (i + 1) + " / 0" + stepItems.length;
  }
  stepItems.forEach(function (li, i) { $("button", li).addEventListener("click", function () { openStep(i); }); });
  openStep(0);

  /* init */
  renderGrid();
  updateCounts();
})();
