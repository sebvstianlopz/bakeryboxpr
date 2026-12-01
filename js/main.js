(function () {
  "use strict";

  var B = window.BAKERY;
  var T = window.I18N;
  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var TZ = "America/Puerto_Rico";
  var lang = "es";
  var OK = B.confirmed || {};

  /* ── helpers ─────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) { return (T[lang] && T[lang][key]) || T.es[key] || key; }
  function pick(obj) { return obj ? (obj[lang] || obj.es || "") : ""; }
  function fill(str, map) { return str.replace(/\{(\w+)\}/g, function (_, k) { return map[k]; }); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function storage(fn) { try { return fn(window.localStorage); } catch (e) { return null; } }

  function fmtTime(hhmm) {
    var p = hhmm.split(":"), h = +p[0], m = p[1];
    var suffix = h < 12 ? "a.m." : "p.m.";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + m + " " + suffix;
  }
  function toMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }

  /* Current day/minute in Puerto Rico, whatever the visitor's clock says. */
  function nowInPR() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
    return { day: day, min: (+o.hour % 24) * 60 + (+o.minute) };
  }

  /* ── open / closed ───────────────────────── */
  function status() {
    var now = nowInPR();
    var today = B.hours[DAY_KEYS[now.day]];
    if (today && now.min >= toMin(today[0]) && now.min < toMin(today[1])) {
      return { open: true, line: fill(t("status.closesAt"), { t: fmtTime(today[1]) }) };
    }
    if (today && now.min < toMin(today[0])) {
      return { open: false, line: fill(t("status.opensToday"), { t: fmtTime(today[0]) }) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7, h = B.hours[DAY_KEYS[d]];
      if (h) {
        if (i === 1) return { open: false, line: fill(t("status.opensTomorrow"), { t: fmtTime(h[0]) }) };
        var dayName = t("days")[d];
        if (lang === "es") dayName = dayName.toLowerCase();
        return { open: false, line: fill(t("status.opensOn"), { d: dayName, t: fmtTime(h[0]) }) };
      }
    }
    return { open: false, line: t("status.closedToday") };
  }

  var lastOpen = null;
  function renderStatus() {
    var s = status();
    var neon = $("#neon");
    neon.dataset.state = s.open ? "open" : "closed";
    neon.setAttribute("aria-label", (s.open ? t("neon.open") : t("neon.closed")) + ". " + s.line);
    if (lastOpen !== null && lastOpen !== s.open && s.open) {
      neon.classList.remove("is-igniting"); void neon.offsetWidth; neon.classList.add("is-igniting");
    }
    lastOpen = s.open;
    $$(".js-status-line").forEach(function (n) { n.textContent = s.line; });
    $$(".js-hours-sample").forEach(function (n) { n.hidden = !!OK.hours; });
    $$(".hours__status").forEach(function (n) { n.dataset.state = s.open ? "open" : "closed"; });
    var row = $("#hours-table tr.is-today");
    if (!row || +row.dataset.day !== nowInPR().day) renderHours();
  }

  /* ── hours table (Monday first, as people read a week) ── */
  function renderHours() {
    var tbody = $("#hours-table tbody");
    tbody.textContent = "";
    var today = nowInPR().day;
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var h = B.hours[DAY_KEYS[d]];
      var tr = el("tr");
      tr.dataset.day = d;
      if (d === today) tr.className = "is-today";
      var th = el("th", null, t("days")[d]);
      th.scope = "row";
      if (d === today) th.appendChild(el("span", "hours__today", t("visit.todayLabel")));
      var td = el("td", h ? null : "is-closed", h ? fmtTime(h[0]) + " – " + fmtTime(h[1]) : t("visit.closed"));
      tr.appendChild(th); tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  /* ── menu board ──────────────────────────── */
  function picture(item, alt, cls) {
    var frame = el("div", "frame " + (cls || ""));
    var img = el("img");
    img.src = item.img || item.art;
    img.alt = alt;
    img.loading = "lazy";
    img.decoding = "async";
    if (!item.img) frame.classList.add("frame--art");
    frame.appendChild(img);
    if (item.placeholder && !item.img) frame.appendChild(el("span", "tag", t("tag.sample")));
    return frame;
  }

  function renderMenu() {
    var cols = $("#menu-cols");
    cols.textContent = "";
    B.menu.forEach(function (cat) {
      var col = el("section", "col");
      col.setAttribute("aria-labelledby", "cat-" + cat.id);
      var h = el("h3", "col__title", pick(cat.title));
      h.id = "cat-" + cat.id;
      col.appendChild(h);
      var ul = el("ul", "items");
      cat.items.forEach(function (it) {
        var li = el("li", "item");
        li.appendChild(picture(it, pick(it.name)));
        var txt = el("div", "item__txt");
        txt.appendChild(el("p", "item__name", pick(it.name)));
        txt.appendChild(el("p", "item__desc", pick(it.desc)));
        li.appendChild(txt);
        ul.appendChild(li);
      });
      col.appendChild(ul);
      cols.appendChild(col);
    });

    var f = $("#box-feature");
    f.textContent = "";
    f.appendChild(picture(B.box, pick(B.box.name), "frame--feature"));
    var body = el("div", "feature__body");
    body.appendChild(el("h3", "feature__title", pick(B.box.name)));
    body.appendChild(el("p", "feature__desc", pick(B.box.desc)));
    var a = el("a", "plaque plaque--yellow js-doordash");
    a.href = B.doordashUrl; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-bag"/></svg>';
    a.appendChild(el("span", null, t("menu.boxCta")));
    a.appendChild(el("span", "sr", t("cta.newTab")));
    body.appendChild(a);
    f.appendChild(body);
  }

  function renderHero() {
    var pane = $("#hero-pane");
    pane.textContent = "";
    if (B.hero.img) {
      var img = el("img");
      img.src = B.hero.img;
      img.alt = pick(B.hero.alt);
      img.fetchPriority = "high";
      pane.appendChild(img);
      pane.classList.remove("window__pane--art");
    } else {
      pane.classList.add("window__pane--art");
      var scene = el("div", "scene");
      scene.setAttribute("role", "img");
      scene.setAttribute("aria-label", t("hero.art"));
      scene.innerHTML =
        '<img class="scene__box" src="assets/img/art/caja.svg" alt="">' +
        '<img class="scene__cup" src="assets/img/art/cafe-con-leche.svg" alt="">' +
        '<img class="scene__quesito" src="assets/img/art/quesito.svg" alt="">';
      pane.appendChild(scene);
      pane.appendChild(el("span", "tag tag--hero", t("tag.photo")));
    }
  }

  function renderStory() {
    var wrap = $("#story-photos");
    wrap.textContent = "";
    B.storyPhotos.forEach(function (p, i) {
      var fig = el("figure", "snap snap--" + (i + 1) + " reveal");
      if (p.img) {
        var img = el("img");
        img.src = p.img; img.alt = pick(p.alt); img.loading = "lazy";
        fig.appendChild(img);
      } else {
        var ph = el("div", "snap__empty");
        ph.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-camera"/></svg>';
        ph.appendChild(el("span", null, pick(p.label)));
        fig.appendChild(ph);
        fig.appendChild(el("span", "tag", t("tag.photo")));
      }
      wrap.appendChild(fig);
    });
  }

  function renderReviews() {
    var ul = $("#reviews-list");
    ul.textContent = "";
    B.reviews.forEach(function (r) {
      var li = el("li", "note reveal");
      var bq = el("blockquote");
      bq.appendChild(el("p", null, "“" + pick(r.quote) + "”"));
      li.appendChild(bq);
      li.appendChild(el("p", "note__who", "— " + r.author));
      if (r.placeholder) li.appendChild(el("span", "tag", t("tag.review")));
      ul.appendChild(li);
    });
  }

  function renderContact() {
    var a = B.address;
    var addr = $("#address");
    addr.textContent = "";
    addr.appendChild(el("span", null, a.street));
    addr.appendChild(el("span", null, a.city + ", " + a.region + " " + a.postalCode));
    addr.appendChild(el("span", null, "Puerto Rico"));

    var maps = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(B.mapsQuery);
    $$(".js-maps").forEach(function (n) { n.href = maps; });
    $$(".js-tel").forEach(function (n) { n.href = "tel:" + B.phone.tel; });
    $$(".js-phone-display").forEach(function (n) { n.textContent = B.phone.display; });
    $$(".js-instagram").forEach(function (n) { n.href = "https://www.instagram.com/" + B.instagram + "/"; });
    // No link to a handle the owner hasn't confirmed: it could belong to someone else.
    $$(".js-instagram").forEach(function (n) { n.hidden = !OK.instagram; });
    $$(".js-ig-handle").forEach(function (n) { n.textContent = OK.instagram ? "@" + B.instagram : ""; });
    $$(".js-address-sample").forEach(function (n) { n.hidden = !!OK.address; });
    $$(".js-doordash").forEach(function (n) { n.href = B.doordashUrl; });
    $$(".js-year").forEach(function (n) { n.textContent = new Date().getFullYear(); });
  }

  /* Structured data for search engines, built from the same content. */
  function renderSchema() {
    var spec = [];
    DAY_KEYS.forEach(function (k, i) {
      var h = B.hours[k];
      if (h) spec.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "https://schema.org/" + ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i],
        opens: h[0], closes: h[1],
      });
    });
    var data = {
      "@context": "https://schema.org",
      "@type": "Bakery",
      name: B.name,
      description: T.es["meta.desc"],
      url: location.origin + location.pathname,
      servesCuisine: ["Puerto Rican", "Bakery", "Coffee"],
      address: {
        "@type": "PostalAddress",
        addressLocality: B.address.city,
        addressRegion: B.address.region,
        addressCountry: B.address.country,
      },
    };
    // Only facts the owner has confirmed in content.js go to search engines.
    if (OK.address) { data.address.streetAddress = B.address.street; data.address.postalCode = B.address.postalCode; }
    if (OK.phone) data.telephone = B.phone.tel;
    if (OK.hours) data.openingHoursSpecification = spec;
    if (OK.instagram) data.sameAs = ["https://www.instagram.com/" + B.instagram + "/"];
    if (OK.doordash) data.potentialAction = { "@type": "OrderAction", target: B.doordashUrl };
    var s = $("#ld-bakery") || el("script");
    s.type = "application/ld+json";
    s.id = "ld-bakery";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* ── language ────────────────────────────── */
  function applyLang(next) {
    lang = next === "en" ? "en" : "es";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (n) {
      var v = t(n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    $$("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var kv = pair.split(":");
        n.setAttribute(kv[0].trim(), t(kv[1].trim()));
      });
    });
    $$(".lang__btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    var og = $('meta[property="og:locale"]');
    if (og) og.content = lang === "en" ? "en_US" : "es_PR";
    renderHero(); renderMenu(); renderStory(); renderReviews(); renderHours(); renderStatus(); renderContact();
    observeReveals();
    storage(function (s) { s.setItem("bb-lang", lang); });
  }

  /* ── motion: boards settle in once; content is visible without JS ── */
  var io = null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function observeReveals() {
    if (reduce.matches || !("IntersectionObserver" in window)) return;
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    $$(".reveal:not(.is-in)").forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.top < window.innerHeight) { n.classList.add("is-in"); return; }
      n.classList.add("is-armed");
      io.observe(n);
    });
  }

  /* ── phone dock appears once the storefront actions scroll away ── */
  function dock() {
    var d = $("#dock"), target = $(".counter__actions");
    if (!("IntersectionObserver" in window) || !d || !target) return;
    var visitSeen = false, heroGone = false;
    function sync() {
      var show = heroGone && !visitSeen;
      d.classList.toggle("is-shown", show);
      d.setAttribute("aria-hidden", String(!show));
      $$("a", d).forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    }
    new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; sync(); }).observe(target);
    new IntersectionObserver(function (e) { visitSeen = e.some(function (x) { return x.isIntersecting; }); sync(); }, { threshold: 0.15 })
      .observe($(".close"));
  }

  /* ── boot ───────────────────────────────── */
  document.documentElement.classList.add("js");
  $$(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.dataset.lang); });
  });
  var saved = storage(function (s) { return s.getItem("bb-lang"); });
  applyLang(saved || "es");
  renderSchema();
  dock();
  setInterval(renderStatus, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) renderStatus(); });
})();
