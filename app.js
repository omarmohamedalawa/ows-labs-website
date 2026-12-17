/* OWS Labs site router + renderer. Hash routes: #/<pageId>. */
(function () {
  "use strict";

  var html = document.documentElement;
  var app = document.getElementById("app");
  var nav = document.getElementById("mainNav");
  var footer = document.getElementById("siteFooter");
  var langToggle = document.getElementById("langToggle");
  var menuToggle = document.getElementById("menuToggle");
  var navCta = document.getElementById("navCta");

  function getLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "ar" || q === "en") return q;
      return localStorage.getItem("ows-lang") || "en";
    } catch (e) { return "en"; }
  }
  function setLang(l) {
    try { localStorage.setItem("ows-lang", l); } catch (e) {}
  }
  function getRoute() {
    var h = (location.hash || "#/home").replace(/^#\//, "").split("?")[0];
    return h || "home";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function t(page, lang) { return SITE.pages[page][lang]; }
  /* A product site that takes ?lang= gets the language the visitor is reading, so a click
     through from the Arabic site lands in Arabic instead of dropping them into English. */
  function outUrl(url, lang) {
    if (!url || url.indexOf(SITE.intelligenceUrl) !== 0) return url;
    return SITE.intelligenceUrl + "?lang=" + (lang === "ar" ? "ar" : "en");
  }

  function pageHero(p) {
    var s = '<section class="page-hero"><div class="wrap">' + (p.heroKicker ? '<span class="hero-kicker">' + esc(p.heroKicker) + "</span>" : "") + "<h1>" + esc(p.heroTitle) + "</h1>";
    if (p.heroLead) s += '<p class="lead">' + esc(p.heroLead) + "</p>";
    if (p.heroBody) s += '<p class="body-text">' + esc(p.heroBody) + "</p>";
    return s + "</div></section>";
  }
  function ctaButton(label, route, cls) {
    return '<a class="btn ' + cls + '" href="#/' + route + '">' + esc(label) + "</a>";
  }
  function gridCards(items, cols, withIcons) {
    var s = '<div class="grid grid-' + cols + '">';
    items.forEach(function (c, i) {
      s += '<div class="card">';
      if (withIcons) s += '<div class="card-icon">' + (i + 1) + "</div>";
      s += "<h3>" + esc(c.name) + "</h3><p>" + esc(c.text) + "</p></div>";
    });
    return s + "</div>";
  }
  /* A numbered sequence keeps its numbers in one row of five, so the last row is never a
     half-empty grid with a hole in it. */
  function stepCards(items) {
    var cols = items.length >= 5 ? "grid-5" : items.length === 4 ? "grid-4" : "grid-3";
    return '<div class="grid ' + cols + '">' + items.map(function (c, i) {
      return '<div class="card"><div class="card-icon">' + (i + 1) + "</div><h3>" + esc(c.name) + "</h3>" +
        (c.text ? "<p>" + esc(c.text) + "</p>" : "") + "</div>";
    }).join("") + "</div>";
  }
  /* One list treatment across the whole site. */
  function tickList(items) {
    return '<ul class="bullet-list">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  /* Small line-icon set, drawn inline so a page never waits on an image request. */
  var ICONS = {
    spark: '<path d="M12 3v3.2M12 17.8V21M4.4 7.6l2.7 1.6M16.9 14.8l2.7 1.6M4.4 16.4l2.7-1.6M16.9 9.2l2.7-1.6"/><circle cx="12" cy="12" r="3.4"/>',
    door: '<path d="M3.5 21h17"/><path d="M6.5 21V5.6a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V21"/><path d="M14.3 12.6v1.2"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.4" cy="10" r="1.5"/><path d="M21 16.2l-4.8-4.8-6.4 6.4"/>',
    device: '<rect x="2.5" y="4.5" width="12.5" height="10" rx="1.6"/><path d="M6 18h6"/><rect x="16.6" y="9" width="4.6" height="11" rx="1.3"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16.5v-4M12 16.5V7.5M16 16.5v-6.5"/>',
    bolt: '<path d="M13 3L5.5 13.2h5L10.6 21l7.9-10.4h-5.1L13 3z"/>',
    chat: '<path d="M20.5 12.2c0 3.9-3.8 7-8.5 7-1 0-2-.14-2.9-.4L4 20.5l1.6-3.6A6.6 6.6 0 0 1 3.5 12.2c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7z"/>'
  };
  function icon(name) {
    return '<span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICONS[name] || ICONS.spark) + "</svg></span>";
  }
  function featureCards(items, cols) {
    return '<div class="grid grid-' + cols + '">' + items.map(function (c) {
      return '<div class="card">' + icon(c.icon) + "<h3>" + esc(c.name) + "</h3><p>" + esc(c.text) + "</p></div>";
    }).join("") + "</div>";
  }
  function extButton(label, url, cls, arrow) {
    return '<a class="btn ' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) +
      (arrow ? '<span class="btn-arw" aria-hidden="true">\u2197</span>' : "") + "</a>";
  }
  /* A company with more than one product links between them, so a visitor who lands on one
     page can reach the other without going back to the menu. */
  function crossLink(o, route) {
    return '<section class="section"><div class="wrap"><div class="cross-link"><div class="cross-copy">' +
      '<span class="hero-kicker">' + esc(o.crossLabel) + "</span>" +
      "<h3>" + esc(o.crossName) + "</h3><p>" + esc(o.crossText) + "</p></div>" +
      (o.crossUrl ? extButton(o.crossCta, o.crossUrl, "btn-ghost", true) : ctaButton(o.crossCta, route, "btn-ghost")) + "</div></div></section>";
  }

  var renderers = {
    home: function (p, lang) {
      return '' +
        '<section class="hero"><div class="wrap">' +
          '<span class="hero-kicker">' + esc(p.heroKicker || SITE.product) + "</span>" +
          "<h1>" + esc(p.heroTitle) + "</h1>" +
          (p.heroSupport ? '<p class="lead" style="font-weight:600;color:var(--ink)">' + esc(p.heroSupport) + "</p>" : "") +
          '<p class="lead">' + esc(p.heroLead) + "</p>" +
          '<div class="hero-ctas">' + extButton(p.ctaPrimary, outUrl(SITE.intelligenceUrl, lang), "btn-primary", true) + ctaButton(p.ctaSecondary, "contact", "btn-ghost") +
            (SITE.saasSignupUrl && SITE.ctaDemo
              ? '<a class="hero-demo" href="' + esc(SITE.saasSignupUrl) + '" target="_blank" rel="noopener">' +
                esc(SITE.ctaDemo[lang]) + '<span class="hero-demo-arw" aria-hidden="true">\u2197</span></a>'
              : "") +
          "</div>" +
          (SITE.saasSignupUrl && SITE.demoNote ? '<p class="cta-note">' + esc(SITE.demoNote[lang]) + "</p>" : "") +
        "</div></section>" +
        '<div class="trust-strip"><div class="wrap"><ul class="grid" style="display:contents">' +
          p.trust.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
        "</ul></div></div>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><span class="hero-kicker">' + esc(p.productsLabel) + "</span>" +
          "<h2>" + esc(p.productsTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.productsBody) + "</p></div>" +
          '<div class="product-grid">' + p.products.map(function (c) {
            return '<article class="product-card' + (c.accent ? ' is-' + c.accent : '') + '">' +
              '<div class="product-head"><span class="product-mark">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[c.icon || "spark"]) + "</svg></span>" +
                '<span class="product-name">' + esc(c.name) + "</span>" +
                '<span class="product-chip">' + esc(c.chip) + "</span></div>" +
              "<p>" + esc(c.text) + "</p>" +
              tickList(c.points) +
              '<div class="card-cta">' + (c.url ? extButton(c.cta, outUrl(c.url, lang), "btn-ghost", true) : ctaButton(c.cta, c.route, "btn-ghost")) + "</div></article>";
          }).join("") + "</div>" +
        "</div></section>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.pathsTitle) + "</h2></div>" +
          '<div class="grid grid-2">' +
            p.paths.map(function (c, i) {
              return '<div class="card"><h3>' + esc(c.name) + "</h3><p>" + esc(c.text) + "</p>" +
                '<div class="card-cta">' + ctaButton(c.cta, i === 0 ? "start" : "grow", "btn-primary") + "</div></div>";
            }).join("") +
          "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.aiTitle) + "</h2>" +
          '<p class="lead">' + esc(p.aiLead) + "</p></div>" +
          featureCards(p.aiCards, 3) +
          (p.aiNote ? '<div class="note-box block-cta">' + esc(p.aiNote) + "</div>" : "") +
        "</div></section>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.startTitle) + "</h2></div>" +
          stepCards(p.startSteps) +
          '<div class="note-box block-cta">' + esc(p.startNote) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.growTitle) + "</h2></div>" +
          stepCards(p.growSteps) +
        "</div></section>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.problemsTitle) + "</h2></div>" +
          gridCards(p.problems, 3, false) +
        "</div></section>" +
        '<section class="cta-band"><div class="wrap">' +
          "<h2>" + esc(p.finalTitle) + "</h2>" +
          "<p>" + esc(p.finalBody) + "</p>" +
          '<div class="hero-ctas">' + ctaButton(p.finalPrimary, "contact", "btn-light") + extButton(p.finalSecondary, outUrl(SITE.intelligenceUrl, lang), "btn-outline-light", true) +
            (p.finalThird ? extButton(p.finalThird, SITE.tourUrl, "btn-outline-light", true) : "") + "</div>" +
        "</div></section>";
    },


    platform: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap"><div class="grid grid-2">' +
          p.journeys.map(function (j) {
            return '<div class="card"><h3>' + esc(j.name) + "</h3><p>" + esc(j.text) + "</p>" +
              '<div class="card-cta">' + ctaButton(j.cta, j.route, "btn-primary") + "</div></div>";
          }).join("") +
        "</div></div></section>" +
        '<section class="section"><div class="wrap">' + gridCards(p.features, 3, true) + "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.dataTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.dataBody) + "</p></div>" +
          ctaButton(p.cta, "contact", "btn-primary") +
        "</div></section>" +
        crossLink(p, "tour");
    },

    overview: function (p, lang) {
      /* Bullets over prose: each block is a heading, a few short points and a link to the page
         that covers it in full. */
      function block(b) {
        return '<div class="card"><h3>' + esc(b.title) + "</h3>" +
          '<ul class="bullet-list">' + b.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
          '<div class="card-cta">' + (b.url ? extButton(b.link, outUrl(b.url, lang), "btn-ghost", true) : ctaButton(b.link, b.route, "btn-ghost")) + "</div></div>";
      }
      return pageHero(p) + '<section class="section"><div class="wrap">' +
        '<div class="grid grid-2">' + p.sections.map(block).join("") + "</div></div></section>";
    },

    modules: function (p, lang) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="grid grid-3">' + p.items.map(function (m) {
            return '<div class="card"><h3>' + esc(m.name) + "</h3><p>" + esc(m.one) + "</p>" +
              '<div class="card-cta">' + (m.url ? extButton(p.openLabel || m.name, outUrl(m.url, lang), "btn-ghost", true) : ctaButton(p.openLabel || m.name, m.route, "btn-ghost")) + "</div></div>";
          }).join("") + "</div>" +
          '<div class="note-box block-cta">' + esc(p.note) + ' <a href="#/' + p.noteRoute + '" style="text-decoration:underline">' + esc(p.noteLink) + "</a></div>" +
        "</div></section>";
    },

    paths: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="grid grid-2">' + p.sections.map(function (b) {
            return '<div class="card"><h3>' + esc(b.title) + "</h3>" +
              '<ul class="bullet-list">' + b.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
              '<div class="card-cta">' + ctaButton(b.link, b.route, "btn-primary") + "</div></div>";
          }).join("") + "</div>" +
          '<div class="note-box block-cta">' + esc(p.note) + "</div>" +
        "</div></section>";
    },

    "ai-agents": function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.doTitle) + "</h2></div>" +
          '<div class="card">' + tickList(p.doPoints) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.controlsTitle) + "</h2>" +
          '<p class="lead">' + esc(p.controlsLead) + "</p></div>" +
          '<div class="grid grid-3">' +
            p.controls.map(function (c) { return '<div class="card"><p>' + esc(c) + "</p></div>"; }).join("") +
          "</div>" +
          '<div class="block-cta">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    automation: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.listTitle) + "</h2></div>" +
          '<div class="card">' + tickList(p.list) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.engineTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.engineBody) + "</p></div>" +
          ctaButton(p.cta, "contact", "btn-primary") +
        "</div></section>";
    },

    commerce: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.listTitle) + "</h2></div>" +
          '<div class="card">' + tickList(p.list) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.moreTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.moreBody) + "</p></div>" +
          ctaButton(p.cta, "contact", "btn-primary") +
        "</div></section>";
    },

    bi: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.listTitle) + "</h2></div>" +
          '<div class="card">' + tickList(p.list) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.actionTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.actionBody) + "</p></div>" +
          ctaButton(p.cta, "contact", "btn-primary") +
        "</div></section>";
    },

    integrations: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.capTitle) + "</h2></div>" +
          '<div class="grid grid-3">' +
            p.caps.map(function (c) {
              return '<div class="card"><h3>' + esc(c) + '</h3><span class="chip">' + esc(p.statusLabel) + "</span></div>";
            }).join("") +
          "</div>" +
          '<div class="note-box block-cta">' + esc(p.note) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.principlesTitle) + "</h2></div>" +
          tickList(p.principles) +
          '<div class="block-cta">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    solutions: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          gridCards(p.cards, 2, false) +
          '<div class="block-cta">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    about: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><p class="lead">' + esc(p.belief) + "</p></div>" +
          '<div class="section-head"><h2>' + esc(p.approachTitle) + "</h2></div>" +
          gridCards(p.principles, 3, false) +
        "</div></section>" +
        '<section class="section alt"><div class="wrap"><div class="grid grid-2">' +
          '<div class="card"><h3>' + esc(p.visionTitle) + "</h3><p>" + esc(p.vision) + "</p></div>" +
          '<div class="card"><h3>' + esc(p.missionTitle) + "</h3><p>" + esc(p.mission) + "</p></div>" +
        "</div></div></section>" +
        (p.closing ? '<section class="section"><div class="wrap"><div class="section-head"><h2>' + esc(p.closing) + "</h2></div></div></section>" : "");
    },

    pricing: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="grid grid-2">' +
            p.plans.map(function (pl, i) {
              return '<div class="card price-card' + (i === 1 ? " featured" : "") + '">' +
                "<h3>" + esc(pl.name) + "</h3>" +
                '<p class="tag">' + esc(pl.tag) + "</p>" +
                tickList(pl.points) + "</div>";
            }).join("") +
          "</div>" +
          (p.todayNow ? '<div class="grid grid-2 block-cta">' +
            '<div class="card"><h3>' + esc(p.todayTitle) + '</h3><ul class="bullet-list">' +
              p.todayNow.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
            '<div class="card"><h3>' + esc(p.todaySetupTitle) + '</h3><ul class="bullet-list">' +
              p.todaySetup.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
              '<div class="card-cta">' + ctaButton(p.todayCta, "contact", "btn-ghost") + "</div></div>" +
            "</div>" : "") +
          '<div class="hero-ctas block-cta is-center">' +
            ctaButton(p.ctaPrimary, "contact", "btn-primary") + ctaButton(p.ctaSecondary, "contact", "btn-ghost") +
          "</div>" +
          '<p class="pricing-note">' + esc(p.note) + "</p>" +
        "</div></section>";
    },

    contact: function (p, lang) {
      var f = p.fields;
      function field(id, label, type, full) {
        return '<div class="' + (full ? "full" : "") + '"><label for="f-' + id + '">' + esc(label) + "</label>" +
          '<input id="f-' + id + '" name="' + id + '" type="' + type + '" required></div>';
      }
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<form class="card form-card" id="contactForm" novalidate>' +
            '<div class="form-grid">' +
              field("name", f.name, "text") +
              field("business", f.business, "text") +
              field("email", f.email, "email") +
              field("country", f.country, "text") +
              '<div><label for="f-type">' + esc(f.type) + "</label>" +
                '<select id="f-type" name="type">' +
                  p.types.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("") +
                "</select></div>" +
              field("improve", f.improve, "text") +
              '<div class="full"><label for="f-message">' + esc(f.message) + "</label>" +
                '<textarea id="f-message" name="message" required></textarea></div>' +
            "</div>" +
            '<div class="card-cta"><button class="btn btn-primary" type="submit">' + esc(p.submit) + "</button></div>" +
            '<div class="form-success" id="formSuccess">' + esc(p.success) + "</div>" +
          "</form>" +
        "</div></section>";
    },

    start: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' + stepCards(p.steps) + "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.outsideTitle) + "</h2></div>" +
          tickList(p.outsidePoints) +
          '<div class="note-box block-cta">' + esc(p.note) + "</div>" +
          '<div class="block-cta">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    grow: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.problemsTitle) + "</h2></div>" +
          gridCards(p.problems, 3, false) +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.pathTitle) + "</h2></div>" +
          stepCards(p.path) +
          '<div class="block-cta">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    tour: function (p) {
      var steps = stepCards(p.how);
      var plans = '<div class="plan-grid">' + p.plans.map(function (pl, i) {
        return '<div class="plan' + (i === 2 ? " featured" : "") + '">' +
          (i === 2 ? '<span class="plan-badge">' + esc(p.popularLabel) + "</span>" : "") +
          "<h3>" + esc(pl.name) + "</h3>" +
          '<p class="plan-tag">' + esc(pl.tag) + "</p>" +
          '<div class="plan-price"><span class="plan-amount">' + esc(pl.price) + '</span>' +
            '<span class="plan-unit">' + esc(p.priceUnit) + "</span></div>" +
          tickList(pl.points) + "</div>";
      }).join("") + "</div>";
      /* A published tour, captured from the viewer itself: the product page shows the product. */
      var heroCard = '<a class="tour-preview" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">' +
        '<img class="tp-img" src="tour-example.webp" width="1200" height="711" alt="' + esc(p.liveAlt) + '">' +
        '<span class="tp-foot"><span class="tp-badge">360\u00b0</span>' +
          '<span class="tp-text"><span class="tp-name">' + esc(p.liveName) + "</span>" +
          '<span class="tp-label">' + esc(p.liveExample) + "</span></span>" +
          '<span class="tp-cta">' + esc(p.liveOpen) + ' <span aria-hidden="true">\u2197</span></span>' +
        "</span></a>";
      var heroWho = '<div class="hero-who"><span class="hw-label">' + esc(p.whoLabel) + "</span>" +
        '<ul class="chip-row">' + p.who.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul></div>";
      return '<section class="hero hero-product"><div class="wrap"><div class="hero-split">' +
          '<div class="hero-copy">' +
            '<span class="hero-kicker">' + esc(p.heroKicker) + "</span>" +
            "<h1>" + esc(p.heroTitle) + "</h1>" +
            '<p class="lead">' + esc(p.heroLead) + "</p>" +
            '<div class="hero-ctas">' + extButton(p.liveCta, p.liveUrl, "btn-primary", true) +
              ctaButton(p.secondaryCta, "contact", "btn-ghost") + "</div>" +
            '<p class="cta-note">' + esc(p.studioNote) + " " +
              '<a class="inline-link" href="' + esc(p.studioUrl) + '" target="_blank" rel="noopener">' +
              esc(p.studioCta) + ' <span aria-hidden="true">\u2197</span></a></p>' +
          "</div>" +
          '<aside class="hero-aside">' + heroCard + "</aside>" +
        "</div>" + heroWho + "</div></section>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><span class="hero-kicker">' + esc(p.howLabel) + "</span>" +
          "<h2>" + esc(p.howTitle) + "</h2></div>" + steps +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><span class="hero-kicker">' + esc(p.insideLabel) + "</span>" +
          "<h2>" + esc(p.insideTitle) + "</h2></div>" + featureCards(p.inside, 4) +
        "</div></section>" +
        '<section class="section"><div class="wrap"><div class="split">' +
          '<div><span class="hero-kicker">' + esc(p.brandLabel) + "</span>" +
          '<h2 class="split-title">' + esc(p.brandTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.brandBody) + "</p></div>" +
          '<div class="split-side">' + tickList(p.brandPoints) + "</div>" +
        "</div></div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><span class="hero-kicker">' + esc(p.pricingLabel) + "</span>" +
          "<h2>" + esc(p.pricingTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.pricingLead) + "</p></div>" + plans +
          '<p class="pricing-note">' + esc(p.pricingNote) + "</p>" +
        "</div></section>" +
        crossLink(p, "platform") +
        '<section class="cta-band"><div class="wrap">' +
          "<h2>" + esc(p.finalTitle) + "</h2>" +
          "<p>" + esc(p.finalBody) + "</p>" +
          '<div class="hero-ctas">' + extButton(p.liveCta, p.liveUrl, "btn-light", true) +
            ctaButton(p.secondaryCta, "contact", "btn-outline-light") + "</div>" +
        "</div></section>";
    },

    soon: function (p) {
      return pageHero({ heroTitle: p.title, heroLead: p.body });
    },

    doc: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap doc-body">' +
        p.sections.map(function (s) {
          return '<div class="doc-sec card"><h3>' + esc(s.title) + "</h3>" +
            (s.body ? "<p>" + esc(s.body) + "</p>" : "") +
            (s.points ? tickList(s.points) : "") + "</div>";
        }).join("") +
        "</div></section>";
    },
  };
  ["careers", "docs", "help", "blog", "status", "privacy", "terms", "cookies"].forEach(function (r) { renderers[r] = renderers.doc; });

  var SOCIAL_ICONS = {
    x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z",
    instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C3.17 15.58 3.16 15.2 3.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C9.42 2.17 9.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z",
    linkedin: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z",
    facebook: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z",
    tiktok: "M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    youtube: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"
  };

  function renderSocial(links) {
    var box = document.getElementById("footerSocial");
    if (!box) return;
    var items = (links || []).filter(function (l) { return l && SOCIAL_ICONS[l.name] && l.url; });
    box.innerHTML = items.map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener" aria-label="' + esc(l.name) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + SOCIAL_ICONS[l.name] + '"/></svg></a>';
    }).join("");
    box.style.display = items.length ? "flex" : "none";
  }

  function loadSocial() {
    if (!SITE.socialApiUrl) { renderSocial(SITE.social); return; }
    fetch(SITE.socialApiUrl, { headers: { "Accept": "application/json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) { renderSocial((data && (data.social_links || data.links)) || SITE.social); })
      .catch(function () { renderSocial(SITE.social); });
  }

  function renderFooter(lang) {
    var f = SITE.footer[lang];
    function col(title, links) {
      links = links.filter(function (l) { return l.route !== "soon"; });
      if (!links.length) return "";
      return '<div class="footer-col"><h4>' + esc(title) + "</h4>" +
        links.map(function (l) {
          return l.url
            ? '<a href="' + esc(outUrl(l.url, lang)) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"
            : '<a href="#/' + l.route + '">' + esc(l.label) + "</a>";
        }).join("") + "</div>";
    }
    /* The product column lists the two products by name, so a visitor looking for OWS Tour
       finds it from any page. Its sub-pages stay in their own column underneath Intelligence. */
    var INTELLIGENCE_PAGES = ["overview", "modules", "paths", "ai-agents", "automation", "commerce", "bi", "integrations"];
    var intelligenceLinks = SITE.nav.filter(function (n) { return INTELLIGENCE_PAGES.indexOf(n.id) !== -1; })
      .map(function (n) { return { label: (n.short && n.short[lang]) || n[lang], route: n.id }; });
    footer.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
        '<div class="footer-brand"><a href="#/home" class="brand"><span class="brand-mark">OWS</span><span class="brand-name">Solutions</span></a>' +
        "<p>" + esc(f.tagline) + "</p></div>" +
        '<div class="footer-col-stack">' + col(f.products, f.productLinks) + col(f.paths, f.pathLinks) + col(f.company, f.companyLinks) + "</div>" +
        col(f.intelligence, intelligenceLinks) +
        '<div class="footer-col-stack">' + col(f.legal, f.legalLinks) + col(f.resources, f.resourceLinks) + "</div>" +
      "</div>" +
      '<div class="footer-bottom"><span>' + esc(f.rights) + '</span><div class="footer-social" id="footerSocial"></div></div></div>';
    loadSocial();
  }

  /* The desktop bar carries six items a visitor needs first; the rest live under "More".
     Below the drawer breakpoint the same markup flattens into the full menu, so nothing is
     ever unreachable. */
  var NAV_CORE = ["home", "overview", "modules", "paths", "products", "pricing"];
  function navLink(n, route, lang) {
    var label = (n.short && n.short[lang]) || n[lang];
    var active = n.id === route ? ' class="active"' : "";
    /* A product that lives on its own site opens there; one that lives here keeps a hash route. */
    if (n.url) return '<a href="' + esc(outUrl(n.url, lang)) + '" target="_blank" rel="noopener"' + active + ">" + esc(label) + "</a>";
    return '<a href="#/' + n.id + '"' + active + ">" + esc(label) + "</a>";
  }
  /* An item with children opens a menu instead of navigating: both products sit under one
     slot, so the bar keeps six items and never clips. Below the drawer breakpoint the same
     markup flattens into plain links (styles.css), so nothing is hidden on a phone. */
  function navEntry(n, route, lang) {
    if (!n.children || !n.children.length) return navLink(n, route, lang);
    var active = n.children.some(function (c) { return c.id === route; });
    var id = "navMenu-" + n.id;
    return '<div class="nav-more">' +
      '<button type="button" class="nav-more-btn' + (active ? " active" : "") + '" aria-expanded="false" aria-haspopup="true" aria-controls="' + id + '">' +
        esc((n.short && n.short[lang]) || n[lang]) + '<span class="nav-caret" aria-hidden="true">\u25be</span>' +
      "</button>" +
      '<div class="nav-more-panel" id="' + id + '">' +
        n.children.map(function (c) { return navLink(c, route, lang); }).join("") +
      "</div></div>";
  }
  function closeNavMore() {
    var boxes = nav.querySelectorAll(".nav-more.open");
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].classList.remove("open");
      var btn = boxes[i].querySelector(".nav-more-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  }
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) closeNavMore();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNavMore();
  });
  function renderNav(lang, route) {
    var core = [], more = [];
    SITE.nav.forEach(function (n) { (NAV_CORE.indexOf(n.id) >= 0 ? core : more).push(n); });
    var html = core.map(function (n) { return navEntry(n, route, lang); }).join("") +
      (more.length
        ? '<div class="nav-more">' +
            '<button type="button" class="nav-more-btn" aria-expanded="false" aria-haspopup="true" aria-controls="navMorePanel">' +
              esc(lang === "ar" ? "\u0627\u0644\u0645\u0632\u064a\u062f" : "More") + '<span class="nav-caret" aria-hidden="true">\u25be</span>' +
            "</button>" +
            '<div class="nav-more-panel" id="navMorePanel">' +
              more.map(function (n) { return navLink(n, route, lang); }).join("") +
            "</div>" +
          "</div>"
        : "");
    /* Below the drawer breakpoint the header button is hidden, so the menu carries the same
       call to action. Built into the same string: assigning innerHTML twice would throw away
       the element the dropdown listener is attached to. */
    if (SITE.saasSignupUrl) {
      html += '<a class="nav-cta-mobile" href="' + esc(SITE.saasSignupUrl) + '" target="_blank" rel="noopener">' +
        esc(SITE.ctaSignup[lang]) + "</a>";
    }
    nav.innerHTML = html;
    var buttons = nav.querySelectorAll(".nav-more-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function (e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        var box = btn.parentNode;
        var open = !box.classList.contains("open");
        closeNavMore();
        box.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
    }
    if (SITE.saasSignupUrl) {
      navCta.textContent = SITE.ctaSignup[lang];
      navCta.href = SITE.saasSignupUrl;
      navCta.target = "_blank";
      navCta.rel = "noopener";
    } else {
      navCta.removeAttribute("target");
      navCta.removeAttribute("rel");
      navCta.textContent = SITE.ctaNav[lang];
      navCta.href = "#/contact";
    }
  }


  function render() {
    var lang = getLang();
    var route = getRoute();
    /* OWS Tour lives on its own site now, so an old link to its page here hands over to it. */
    if (route === "tour") { location.replace(SITE.tourUrl); return; }
    /* OWS Intelligence lives on its own site too, so #/platform hands over to it. */
    if (route === "platform") { location.replace(outUrl(SITE.intelligenceUrl, lang)); return; }
    if (!SITE.pages[route]) route = "home";
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "en" ? "العربية" : "English";
    renderNav(lang, route);
    var p = t(route, lang);
    app.innerHTML = renderers[route](p, lang);
    renderFooter(lang);
    if (route === "home") {
      document.title = SITE.meta[lang].title;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", SITE.meta[lang].desc);
    } else {
      document.title = p.heroTitle + " — " + SITE.brand;
    }
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    var form = document.getElementById("contactForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        document.getElementById("formSuccess").classList.add("show");
        form.reset();
      });
    }
  }

  var themeToggle = document.getElementById("themeToggle");
  function paintTheme() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.textContent = dark ? "\u2600" : "\u263E";
    var ar = getLang() === "ar";
    themeToggle.setAttribute("aria-label", dark ? (ar ? "الوضع الفاتح" : "Switch to light mode") : (ar ? "الوضع الداكن" : "Switch to dark mode"));
    themeToggle.title = themeToggle.getAttribute("aria-label");
  }
  themeToggle.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("ows-theme", next); localStorage.setItem("ows-theme-set", "1"); } catch (e) {}
    paintTheme();
  });
  paintTheme();
  langToggle.addEventListener("click", function () {
    setTimeout(paintTheme, 0);
    setLang(getLang() === "en" ? "ar" : "en");
    render();
  });
  menuToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  /* Jump links on the guide page scroll within the page; the hash stays on #/guide so the
     router never treats an anchor as a route. */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("[data-jump]") : null;
    if (!a) return;
    e.preventDefault();
    var target = document.getElementById(a.getAttribute("data-jump"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  window.addEventListener("hashchange", render);
  render();
})();
