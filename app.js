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

  function pageHero(p) {
    var s = '<section class="page-hero"><div class="wrap"><h1>' + esc(p.heroTitle) + "</h1>";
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
  function tickList(items) {
    return '<ul class="tick-list">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }

  var renderers = {
    home: function (p, lang) {
      return '' +
        '<section class="hero"><div class="wrap">' +
          '<span class="hero-kicker">' + SITE.product + "</span>" +
          "<h1>" + esc(p.heroTitle) + "</h1>" +
          '<p class="lead">' + esc(p.heroLead) + "</p>" +
          '<p class="body-text">' + esc(p.heroBody) + "</p>" +
          '<div class="hero-ctas">' + ctaButton(p.ctaPrimary, "platform", "btn-primary") + ctaButton(p.ctaSecondary, "contact", "btn-ghost") + "</div>" +
        "</div></section>" +
        '<div class="trust-strip"><div class="wrap"><ul class="grid" style="display:contents">' +
          p.trust.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
        "</ul></div></div>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.capTitle) + "</h2>" +
          '<p class="lead">' + esc(p.capLead) + "</p>" +
          '<p class="body-text">' + esc(p.capBody) + "</p></div>" +
          gridCards(p.caps, 3, true) +
        "</div></section>" +
        '<section class="section band-dark"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.aiTitle) + "</h2>" +
          '<p class="lead">' + esc(p.aiLead) + "</p>" +
          '<p class="body-text">' + esc(p.aiBody) + "</p></div>" +
          tickList(p.aiPoints) +
        "</div></section>" +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.growTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.growBody) + "</p></div>" +
        "</div></section>" +
        '<section class="cta-band"><div class="wrap">' +
          "<h2>" + esc(p.finalTitle) + "</h2>" +
          "<p>" + esc(p.finalBody) + "</p>" +
          '<div class="hero-ctas">' + ctaButton(p.finalPrimary, "platform", "btn-light") + ctaButton(p.finalSecondary, "contact", "btn-outline-light") + "</div>" +
        "</div></section>";
    },

    platform: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' + gridCards(p.features, 3, true) + "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.dataTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.dataBody) + "</p></div>" +
          ctaButton(p.cta, "contact", "btn-primary") +
        "</div></section>";
    },

    "ai-agents": function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.doTitle) + "</h2></div>" +
          tickList(p.doPoints) +
        "</div></section>" +
        '<section class="section band-dark"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.controlsTitle) + "</h2>" +
          '<p class="lead">' + esc(p.controlsLead) + "</p></div>" +
          '<div class="grid grid-2">' +
            p.controls.map(function (c) { return '<div class="card" style="background:var(--dark-2);border-color:var(--dark-line)"><p style="color:var(--on-dark)">' + esc(c) + "</p></div>"; }).join("") +
          "</div>" +
          '<div style="margin-top:36px">' + ctaButton(p.cta, "contact", "btn-light") + "</div>" +
        "</div></section>";
    },

    automation: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.listTitle) + "</h2></div>" +
          tickList(p.list) +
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
          tickList(p.list) +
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
          tickList(p.list) +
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
          '<div class="note-box">' + esc(p.note) + "</div>" +
        "</div></section>" +
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><h2>' + esc(p.principlesTitle) + "</h2></div>" +
          tickList(p.principles) +
          '<div style="margin-top:32px">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    solutions: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          gridCards(p.cards, 2, false) +
          '<div style="margin-top:36px">' + ctaButton(p.cta, "contact", "btn-primary") + "</div>" +
        "</div></section>";
    },

    about: function (p) {
      return pageHero(p) +
        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><p class="lead">' + esc(p.belief) + "</p></div>" +
          '<div class="section-head"><h2>' + esc(p.approachTitle) + "</h2></div>" +
          gridCards(p.principles, 3, false) +
        "</div></section>" +
        '<section class="section band-dark"><div class="wrap"><div class="grid grid-2">' +
          '<div><div class="section-head"><h2>' + esc(p.visionTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.vision) + "</p></div></div>" +
          '<div><div class="section-head"><h2>' + esc(p.missionTitle) + "</h2>" +
          '<p class="body-text">' + esc(p.mission) + "</p></div></div>" +
        "</div></div></section>";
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
          '<div class="hero-ctas" style="justify-content:center;margin-top:40px">' +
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
          '<form class="form-card" id="contactForm" novalidate>' +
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
            '<div style="margin-top:22px"><button class="btn btn-primary" type="submit">' + esc(p.submit) + "</button></div>" +
            '<div class="form-success" id="formSuccess">' + esc(p.success) + "</div>" +
          "</form>" +
        "</div></section>";
    },

    soon: function (p) {
      return pageHero({ heroTitle: p.title, heroLead: p.body });
    },
  };

  function renderFooter(lang) {
    var f = SITE.footer[lang];
    function col(title, links) {
      return '<div class="footer-col"><h4>' + esc(title) + "</h4>" +
        links.map(function (l) { return '<a href="#/' + l.route + '">' + esc(l.label) + "</a>"; }).join("") + "</div>";
    }
    var exploreLinks = SITE.nav.filter(function (n) { return ["platform", "ai-agents", "automation", "commerce", "bi", "integrations"].indexOf(n.id) !== -1; })
      .map(function (n) { return { label: n[lang], route: n.id }; });
    footer.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
        '<div class="footer-brand"><a href="#/home" class="brand"><span class="brand-mark">OWS</span><span class="brand-name">Solutions</span></a>' +
        "<p>" + esc(f.tagline) + "</p></div>" +
        col(f.explore, exploreLinks) +
        col(f.company, f.companyLinks) +
        col(f.resources, f.resourceLinks) +
        col(f.legal, f.legalLinks) +
      "</div>" +
      '<div class="footer-bottom">' + esc(f.rights) + "</div></div>";
  }

  function renderNav(lang, route) {
    nav.innerHTML = SITE.nav.map(function (n) {
      var label = (n.short && n.short[lang]) || n[lang];
      return '<a href="#/' + n.id + '"' + (n.id === route ? ' class="active"' : "") + ">" + esc(label) + "</a>";
    }).join("");
    navCta.textContent = SITE.ctaNav[lang];
  }

  function render() {
    var lang = getLang();
    var route = getRoute();
    if (!SITE.pages[route]) route = "home";
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "en" ? "العربية" : "English";
    renderNav(lang, route);
    var p = t(route, lang);
    app.innerHTML = renderers[route](p, lang);
    renderFooter(lang);
    document.title = (route === "home" ? SITE.brand + " — " + SITE.product : p.heroTitle + " — " + SITE.brand);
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

  langToggle.addEventListener("click", function () {
    setLang(getLang() === "en" ? "ar" : "en");
    render();
  });
  menuToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  render();
})();
