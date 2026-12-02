(function () {
  "use strict";

  var B = window.BAKERY;
  var T = window.I18N;
  var OK = B.confirmed || {};
  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var TZ = "America/Puerto_Rico";
  var lang = "es";
  var activeCat = "all";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    return (h % 12 === 0 ? 12 : h % 12) + ":" + m + " " + (h < 12 ? "a.m." : "p.m.");
  }
  function toMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }

  /* Current day/minute in Puerto Rico, whatever the visitor's clock says. */
  function nowInPR() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday), min: (+o.hour % 24) * 60 + (+o.minute) };
  }

  /* A line drawing that takes the colour of its surroundings (CSS mask). */
  function drawing(name, cls, label) {
    var d = el("span", "drawing " + (cls || ""));
    // absolute URL: a url() inside a custom property resolves against the stylesheet, not the page
    d.style.setProperty("--src", "url('" + new URL("assets/img/drawings/" + name + ".svg", document.baseURI).href + "')");
    if (label) { d.setAttribute("role", "img"); d.setAttribute("aria-label", label); }
    else d.setAttribute("aria-hidden", "true");
    return d;
  }

  // Swap a masked drawing for its inline SVG so its strokes can animate.
  // mode "draw": the lines draw themselves once, when first seen. mode "steam": the steam wisps loop.
  var svgCache = {};
  function liveDrawing(holder, name, mode) {
    if (reduce.matches || !window.fetch || !holder) return;
    var url = new URL("assets/img/drawings/" + name + ".svg", document.baseURI).href;
    (svgCache[url] = svgCache[url] || fetch(url).then(function (r) { return r.text(); }))
      .then(function (txt) {
        if (!holder.isConnected || holder.classList.contains("is-inline")) return;
        var box = document.createElement("div"); box.innerHTML = txt;
        var svg = box.querySelector("svg"); if (!svg) return;
        var title = svg.querySelector("title"); if (title) title.remove();
        svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
        svg.classList.add("drawing__svg");
        var wisp = 0;
        $$("path, ellipse, circle, rect", svg).forEach(function (n, i) {
          n.setAttribute("pathLength", "1");
          n.style.setProperty("--k", i);
          if (n.classList.contains("steam")) n.style.setProperty("--w", wisp++);
        });
        holder.classList.add("is-inline", "draw--" + mode);
        holder.appendChild(svg);
        if ("IntersectionObserver" in window) {   // both modes start when first seen
          var ob = new IntersectionObserver(function (e) {
            if (e[0].isIntersecting) { holder.classList.add("is-live"); ob.disconnect(); }
          }, { threshold: 0.35 });
          ob.observe(holder);
        } else holder.classList.add("is-live");
      })
      .catch(function () {});
  }

  /* ── open / closed ───────────────────────── */
  function status() {
    var now = nowInPR();
    var today = B.hours[DAY_KEYS[now.day]];
    if (today && now.min >= toMin(today[0]) && now.min < toMin(today[1])) {
      return { open: true, line: fill(t("status.closesAt"), { t: fmtTime(today[1]) }) };
    }
    if (today && now.min < toMin(today[0])) return { open: false, line: fill(t("status.opensToday"), { t: fmtTime(today[0]) }) };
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

  function renderStatus() {
    var s = status();
    $$(".js-status").forEach(function (n) { n.dataset.state = s.open ? "open" : "closed"; });
    $$(".js-status-word").forEach(function (n) { n.textContent = s.open ? t("neon.open") : t("neon.closed"); });
    $$(".js-status-line").forEach(function (n) { n.textContent = "· " + s.line; });
    $$(".js-hours-sample").forEach(function (n) { n.hidden = !!OK.hours; });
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
      tr.style.setProperty("--r", tbody.children.length);
      if (d === today) tr.className = "is-today";
      var th = el("th", null, t("days")[d]);
      th.scope = "row";
      if (d === today) th.appendChild(el("span", "hours__today", t("visit.todayLabel")));
      tr.appendChild(th);
      tr.appendChild(el("td", h ? null : "is-closed", h ? fmtTime(h[0]) + " – " + fmtTime(h[1]) : t("visit.closed")));
      tbody.appendChild(tr);
    });
  }

  /* ── hero ────────────────────────────────── */
  function renderHero() {
    var art = $("#hero-art");
    art.textContent = "";
    art.classList.toggle("is-cake", !!B.hero.split);
    if (B.hero.split) {
      var sp = B.hero.split, cake = el("div", "cake");
      cake.setAttribute("role", "img");
      cake.setAttribute("aria-label", pick(B.hero.alt));
      cake.style.setProperty("--ratio", sp.ratio);
      ["crumbs", "left", "right"].forEach(function (k) {
        var im = el("img", "cake__" + k);
        im.src = sp[k]; im.alt = ""; im.draggable = false; im.decoding = "async";
        if (k !== "crumbs") im.fetchPriority = "high";
        cake.appendChild(im);
      });
      art.appendChild(cake);
    } else if (B.hero.cutout) {
      var img = el("img", "hero__cutout");
      img.src = B.hero.cutout; img.alt = pick(B.hero.alt); img.fetchPriority = "high"; img.decoding = "async";
      art.appendChild(img);
    } else {
      var name = B.hero.drawing || "caja";
      if (name === "caja") art.appendChild(drawing("caja-fill", "hero__fill"));
      art.appendChild(drawing(name, "hero__drawing", t("hero.art")));
      art.appendChild(el("span", "tag tag--hero", t("tag.photo")));
    }
  }

  /* ── signature item + spec sheet ─────────── */
  function renderSignature() {
    var s = B.signature, wrap = $("#signature");
    wrap.textContent = "";
    var media = el("div", "signature__media");
    if (s.cutout) {
      var img = el("img"); img.src = s.cutout; img.alt = pick(s.name); img.loading = "lazy";
      media.appendChild(img);
    } else {
      var sd = drawing(s.drawing || "caja", "signature__drawing");
      media.appendChild(sd);
      liveDrawing(sd, s.drawing || "caja", "steam");
      if (s.placeholder) media.appendChild(el("span", "tag tag--onbrown", t("tag.photo")));
    }
    wrap.appendChild(media);
    var body = el("div", "signature__body");
    body.appendChild(el("h3", "signature__name", pick(s.name)));
    var dl = el("dl", "specs");
    s.specs.forEach(function (sp) {
      var row = el("div", "specs__row");
      row.style.setProperty("--r", dl.children.length);
      row.appendChild(el("dt", null, pick(sp.label)));
      row.appendChild(el("dd", null, pick(sp.value)));
      dl.appendChild(row);
    });
    body.appendChild(dl);
    wrap.appendChild(body);
  }

  /* ── most-loved carousel ─────────────────── */
  function renderFilters() {
    var f = $("#filters");
    f.textContent = "";
    // only offer filters that have something in them
    var used = B.categories.filter(function (c) { return B.products.some(function (p) { return p.cat === c.id; }); });
    var cats = [{ id: "all", title: { es: t("menu.all"), en: t("menu.all") } }].concat(used);
    cats.forEach(function (c) {
      var b = el("button", "chip chip--filter", pick(c.title));
      b.type = "button";
      b.dataset.cat = c.id;
      b.setAttribute("aria-pressed", String(c.id === activeCat));
      b.addEventListener("click", function () {
        activeCat = c.id;
        $$(".chip--filter", f).forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.cat === activeCat)); });
        var swap = function () { renderProducts(); $("#track").scrollLeft = 0; };
        // cards that stay glide to their new places; the rest fade (cross-fade where unsupported)
        // if the cards are still being dealt in, finish that and just swap (a glide from half-faded cards would dip)
        var rail = $("#rail");
        var dealing = !rail.classList.contains("is-in") ||
          $$("#track .card").some(function (c) { return c.getAnimations && c.getAnimations().length; });
        if (dealing) rail.classList.add("is-in");
        if (document.startViewTransition && !reduce.matches && !dealing) document.startViewTransition(swap);
        else { swap(); }
      });
      f.appendChild(b);
    });
  }

  function renderProducts() {
    var track = $("#track");
    track.textContent = "";
    B.products.filter(function (p) { return activeCat === "all" || p.cat === activeCat; }).forEach(function (p, i) {
      var li = el("li", "card");
      li.style.setProperty("--i", i);
      li.style.viewTransitionName = "card-" + B.products.indexOf(p);
      var media = el("div", "card__media");
      if (p.photo) {
        // a normal photo fills the card; no stand
        media.classList.add("card__media--photo");
        var ph = el("img", "card__photo"); ph.src = p.photo; ph.alt = pick(p.name); ph.loading = "lazy"; ph.decoding = "async"; ph.draggable = false;
        media.appendChild(ph);
      } else {
        if (p.cutout) {
          var img = el("img"); img.src = p.cutout; img.alt = pick(p.name); img.loading = "lazy"; img.draggable = false;
          media.appendChild(img);
        } else {
          media.appendChild(drawing(p.drawing, "card__drawing"));
          if (p.placeholder) media.appendChild(el("span", "tag", t("tag.sample")));
        }
        media.appendChild(el("span", "card__plinth"));
      }
      li.appendChild(media);
      li.appendChild(el("p", "card__name", pick(p.name)));
      li.appendChild(el("p", "card__desc", pick(p.desc)));
      track.appendChild(li);
    });
    syncArrows();
  }

  function step() {
    var card = $("#track .card");
    return card ? card.getBoundingClientRect().width + 24 : 300;
  }
  function syncArrows() {
    var tr = $("#track");
    $(".js-prev").disabled = tr.scrollLeft < 4;
    $(".js-next").disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
  }

  function carousel() {
    var track = $("#track"), rail = $("#rail"), cursor = $("#drag");
    var behavior = function () { return reduce.matches ? "auto" : "smooth"; };
    $(".js-prev").addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: behavior() }); });
    $(".js-next").addEventListener("click", function () { track.scrollBy({ left: step(), behavior: behavior() }); });
    track.addEventListener("scroll", syncArrows, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: behavior() }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: behavior() }); }
    });

    // Mouse drag-to-scroll with the "Desliza" cursor; touch keeps native swiping.
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    var down = false, startX = 0, startLeft = 0, moved = 0, lastX = 0, settle = 0;
    function relax() { track.style.setProperty("--tilt", 0); cursor.style.scale = ""; }
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = 0; startX = lastX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add("is-dragging"); rail.classList.add("is-pressed");
    });
    window.addEventListener("pointermove", function (e) {
      rail.classList.toggle("is-hover", fine.matches && e.pointerType === "mouse" && (down || rail.contains(e.target)));
      if (fine.matches) {
        var r = rail.getBoundingClientRect();
        cursor.style.transform = "translate(" + (e.clientX - r.left) + "px," + (e.clientY - r.top) + "px) translate(-50%,-50%)";
      }
      if (!down) return;
      moved = Math.abs(e.clientX - startX);
      track.scrollLeft = startLeft - (e.clientX - startX);
      if (!reduce.matches) {
        var vx = e.clientX - lastX; lastX = e.clientX;
        var sp = Math.min(Math.abs(vx), 40);
        track.style.setProperty("--tilt", Math.max(-2.5, Math.min(2.5, -vx * 0.2)).toFixed(2));
        cursor.style.scale = (1 + sp * 0.006).toFixed(3) + " " + (1 - sp * 0.004).toFixed(3);
        clearTimeout(settle); settle = setTimeout(relax, 90);
      }
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false; track.classList.remove("is-dragging"); rail.classList.remove("is-pressed"); relax();
    });
    track.addEventListener("click", function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    rail.addEventListener("pointerleave", function () { if (!down) rail.classList.remove("is-hover"); });
  }

  /* ── boxes, story, reviews ───────────────── */
  function renderBox() {
    var m = $("#box-media");
    m.textContent = "";
    if (B.boxPhoto.img) {
      var img = el("img"); img.src = B.boxPhoto.img; img.alt = pick(B.boxPhoto.alt); img.loading = "lazy";
      m.appendChild(img);
    } else {
      m.classList.add("is-empty");
      m.appendChild(drawing("caja", "boxes__drawing"));
      m.appendChild(el("span", "tag", t("tag.photo")));
    }
    $$(".js-badge-text").forEach(function (n) { n.textContent = t("box.badge") + t("box.badge"); });
  }

  function renderStory() {
    var wrap = $("#story-photos");
    wrap.textContent = "";
    B.storyPhotos.forEach(function (p, i) {
      var fig = el("figure", "photo photo--" + (i + 1) + " reveal");
      var frame = el("div", "photo__frame");
      if (p.img) {
        var img = el("img"); img.src = p.img; img.alt = pick(p.alt); img.loading = "lazy";
        frame.appendChild(img);
      } else {
        frame.classList.add("is-empty");
        if (p.drawing) {
          var pd = drawing(p.drawing, "photo__drawing");
          frame.appendChild(pd);
          liveDrawing(pd, p.drawing, "draw");
        }
        frame.appendChild(el("span", "photo__label", pick(p.label)));
        frame.appendChild(el("span", "tag", t("tag.photo")));
      }
      fig.appendChild(frame);
      wrap.appendChild(fig);
    });
  }

  function renderReviews() {
    var ul = $("#reviews-list");
    ul.textContent = "";
    B.reviews.forEach(function (r) {
      var li = el("li", "quote reveal");
      li.style.setProperty("--q", ul.children.length);
      var bq = el("blockquote");
      bq.appendChild(el("p", null, "“" + pick(r.quote) + "”"));
      li.appendChild(bq);
      var who = el("p", "quote__who", r.author);
      if (r.placeholder) { who.appendChild(document.createTextNode(" ")); who.appendChild(el("span", "tag", t("tag.review"))); }
      li.appendChild(who);
      ul.appendChild(li);
    });
  }

  function renderContact() {
    var a = B.address, addr = $("#address");
    addr.textContent = "";
    addr.appendChild(el("span", null, a.street));
    addr.appendChild(el("span", null, a.city + ", " + a.region + " " + a.postalCode));
    addr.appendChild(el("span", null, "Puerto Rico"));
    var maps = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(B.mapsQuery);
    $$(".js-maps").forEach(function (n) { n.href = maps; });
    $$(".js-tel").forEach(function (n) { n.href = "tel:" + B.phone.tel; });
    $$(".js-phone-display").forEach(function (n) { n.textContent = B.phone.display; });
    $$(".js-phone-sample").forEach(function (n) { n.hidden = !!OK.phone; });
    $$(".js-email").forEach(function (n) { n.href = "mailto:" + B.email; n.hidden = !B.email; });
    $$(".js-email-display").forEach(function (n) { n.textContent = B.email; });
    // No link to a handle the owner hasn't confirmed: it could belong to someone else.
    $$(".js-instagram").forEach(function (n) { n.href = "https://www.instagram.com/" + B.instagram + "/"; n.hidden = !OK.instagram; });
    $$(".js-address-sample").forEach(function (n) { n.hidden = !!OK.address; });
    $$(".js-doordash").forEach(function (n) { n.href = B.doordashUrl; });
    $$(".js-year").forEach(function (n) { n.textContent = new Date().getFullYear(); });
  }

  /* Structured data for search engines: only facts the owner has confirmed. */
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
      address: { "@type": "PostalAddress", addressLocality: B.address.city, addressRegion: B.address.region, addressCountry: B.address.country },
    };
    if (B.email) data.email = B.email;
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
    renderHero(); renderSignature(); renderFilters(); renderProducts(); renderBox(); renderStory(); renderReviews();
    renderHours(); renderStatus(); renderContact();
    splitAll();
    refreshCache();
    observeReveals();
    storage(function (s) { s.setItem("bb-lang", lang); });
  }

  /* ── motion ──────────────────────────────── */
  // One shared scroll loop. Each effect is a "read" function: it measures layout and returns a
  // "write" function. All reads run first, then all writes, so the frame never forces layout twice.
  var fx = [];
  var fxQueued = false;
  var writes = [];
  function runFx() {
    fxQueued = false;
    var y = window.scrollY, vh = window.innerHeight;
    writes.length = 0;
    for (var i = 0; i < fx.length; i++) { var w = fx[i](y, vh); if (w) writes.push(w); }
    for (var j = 0; j < writes.length; j++) writes[j]();
  }
  function queueFx() { if (!fxQueued) { fxQueued = true; requestAnimationFrame(runFx); } }
  window.addEventListener("scroll", queueFx, { passive: true });
  window.addEventListener("resize", queueFx);
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  // 0 when the element's top is at `from` (fraction of the viewport), 1 when it reaches `to`
  function travel(el, vh, from, to) { return clamp01((vh * from - el.getBoundingClientRect().top) / (vh * (from - to))); }

  // Lists that re-render on a language switch are cached here and refreshed by applyLang.
  var cache = { photos: [], quotes: [] };
  function refreshCache() { cache.photos = $$(".photo"); cache.quotes = $$(".quote"); }

  // Brown bands open like a box lid: inset, round-cornered → full width.
  // (Not the first band: it sits right under the hero, where the cake is already moving.)
  function bandLids() {
    var bands = $$(".band--brown").filter(function (b) { return !b.classList.contains("statement"); });
    fx.push(function (y, vh) {
      if (reduce.matches) return null;
      var ps = bands.map(function (b) { return travel(b, vh, 1, 0.62).toFixed(3); });
      return function () { bands.forEach(function (b, i) { b.style.setProperty("--lid", ps[i]); }); };
    });
  }

  // Top bar settles once the hero is behind you: smaller logo, solid cream, hairline.
  function barSettle() {
    var bar = $(".topbar"), hero = $(".hero");
    if (!bar || !hero) return;
    fx.push(function (y) {
      var on = y > hero.offsetHeight * 0.6;
      return function () { bar.classList.toggle("is-settled", on); };
    });
  }

  // Story photos sit at two depths; the image inside each frame drifts slowly.
  function storyDepth() {
    fx.push(function (y, vh) {
      if (reduce.matches) return null;
      var vals = cache.photos.map(function (f) {
        var r = f.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return null;
        return Math.max(-1.2, Math.min(1.2, ((r.top + r.height / 2) - vh / 2) / vh)).toFixed(3);   // -1 .. 1 around the centre
      });
      return function () { cache.photos.forEach(function (f, i) { if (vals[i] !== null) f.style.setProperty("--d", vals[i]); }); };
    });
  }

  // When the reviews stack (phones), the quote nearest the middle of the screen reads strongest.
  function reviewFocus() {
    fx.push(function (y, vh) {
      if (reduce.matches || window.innerWidth > 760) return null;
      var vals = cache.quotes.map(function (q) {
        var r = q.getBoundingClientRect();
        return (1 - clamp01(Math.abs(r.top + r.height / 2 - vh * 0.5) / (vh * 0.45))).toFixed(3);
      });
      return function () { cache.quotes.forEach(function (q, i) { q.style.setProperty("--focus", vals[i]); }); };
    });
  }

  // Footer curtain: the page lifts off the big wordmark; its letters rise as it's uncovered.
  function footerCurtain() {
    var foot = $(".footer"), main = $("main"), word = $(".footer__word");
    if (!foot || !main || !word) return;
    if (!word.dataset.split) {
      var text = word.textContent; word.textContent = "";
      Array.prototype.forEach.call(text, function (ch, i) {
        if (ch === " ") { word.appendChild(document.createTextNode(" ")); return; }
        var s = el("span", "ch", ch); s.style.setProperty("--i", i); word.appendChild(s);
      });
      word.dataset.split = "1";
    }
    fx.push(function (y, vh) {
      if (reduce.matches) return function () { foot.style.removeProperty("--fp"); };
      var fp = clamp01((vh - main.getBoundingClientRect().bottom) / Math.max(foot.offsetHeight, 1)).toFixed(3);
      return function () { foot.style.setProperty("--fp", fp); };
    });
  }

  // Split a heading into masked words and number their lines, for the "type being set" reveal.
  function splitWords(h) {
    if (!h) return;
    var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (tn) {
      if (tn.parentNode.classList && tn.parentNode.classList.contains("w__in")) return;
      var frag = document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
        var o = el("span", "w"); o.appendChild(el("span", "w__in", w)); frag.appendChild(o);
      });
      tn.parentNode.replaceChild(frag, tn);
    });
    numberLines(h);
  }
  function numberLines(h) {
    var top = null, line = -1, wi = 0;
    $$(".w", h).forEach(function (w) {
      var tp = w.offsetTop;
      if (top === null || Math.abs(tp - top) > 4) { line++; top = tp; }
      w.style.setProperty("--line", line);
      w.style.setProperty("--wi", wi++);
    });
    h.style.setProperty("--lines", line + 1);
  }
  function splitAll() { $$(".js-split").forEach(splitWords); }
  var relineTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(relineTimer);
    relineTimer = setTimeout(function () { $$(".js-split").forEach(numberLines); }, 150);
  });

  // Sections rise the last few px into place; content is never hidden.
  var io = null;
  function observeReveals() {
    if (reduce.matches || !("IntersectionObserver" in window)) return;
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    $$(".reveal:not(.is-in)").forEach(function (n) {
      if (n.getBoundingClientRect().top < window.innerHeight) { n.classList.add("is-in"); return; }
      n.classList.add("is-armed");
      io.observe(n);
    });
  }

  // Keep the pastry centred on the gap between "Bakery" and "Box" (the words differ in width).
  function placeHeroArt() {
    var stage = $(".hero__stage"), lines = $$(".hero__line");
    if (!stage || lines.length < 2) return;
    // the cake photo sits dead centre over the wordmark (CSS); only the drawing placeholder follows the gap
    if ($("#hero-art.is-cake")) { stage.style.removeProperty("--gap-x"); return; }
    var s = stage.getBoundingClientRect(), a = lines[0].getBoundingClientRect(), b = lines[1].getBoundingClientRect();
    if (b.left > a.right) stage.style.setProperty("--gap-x", ((a.right + b.left) / 2 - s.left) + "px");
    else stage.style.removeProperty("--gap-x"); // stacked (phones): centred by CSS
  }

  // Signature moment: the hero pastry lifts off the page a little faster than the letters.
  // With the cake photo, the same scroll also breaks it: --p runs 0 (whole) → 1 (split apart).
  function heroLift() {
    var art = $("#hero-art"), word = $(".hero__word"), frameEl = $(".hero__frame");
    if (!art || !word) return;
    fx.push(function (sy, vh) {
      if (reduce.matches) return function () { art.style.transform = ""; word.style.transform = ""; art.style.removeProperty("--p"); };
      if (sy > vh * 1.5) return null;                                    // hero long gone: nothing to do
      var y = Math.min(sy, vh);
      var cake = art.classList.contains("is-cake");
      var span = Math.max(frameEl ? frameEl.offsetHeight * 0.45 : 360, 220);
      var p = clamp01(sy / span);
      var eased = (1 - Math.pow(1 - p, 2)).toFixed(4);                   // ease-out: the crack comes fast, then settles
      // the cake trails the scroll (moves down a little) so it stays in view while it breaks;
      // the drawing placeholder lifts off instead
      // (on phones the words are stacked around the cake, so it moves with them)
      var trail = window.innerWidth <= 760 ? 0.08 : 0.32;
      var artT = cake
        ? "translate3d(0," + (y * trail) + "px,0)"
        : "translate3d(0," + (-y * 0.22) + "px,0) rotate(" + (-y * 0.012) + "deg)";
      var wordT = "translate3d(0," + (y * 0.08) + "px,0)";
      return function () { art.style.setProperty("--p", eased); art.style.transform = artT; word.style.transform = wordT; };
    });
  }

  /* ── phone dock appears once the hero actions scroll away ── */
  function dock() {
    var d = $("#dock"), target = $(".hero__actions");
    if (!("IntersectionObserver" in window) || !d || !target) return;
    var endSeen = false, heroGone = false;
    function sync() {
      var show = heroGone && !endSeen;
      d.classList.toggle("is-shown", show);
      d.setAttribute("aria-hidden", String(!show));
      $$("a", d).forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    }
    new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; sync(); }).observe(target);
    new IntersectionObserver(function (e) { endSeen = e.some(function (x) { return x.isIntersecting; }); sync(); }, { threshold: 0.1 })
      .observe($("#visitanos"));
  }

  /* ── boot ───────────────────────────────── */
  document.documentElement.classList.add("js");
  $$(".lang__btn").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });
  applyLang(storage(function (s) { return s.getItem("bb-lang"); }) || "es");
  carousel();
  renderSchema();
  placeHeroArt();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeHeroArt);
  window.addEventListener("resize", placeHeroArt);
  heroLift();
  bandLids();
  footerCurtain();
  barSettle();
  storyDepth();
  reviewFocus();
  runFx();
  dock();
  setInterval(renderStatus, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) renderStatus(); });
})();
