/* Desk-lamp intro. Once per session, home page only. Skippable. Not shown with reduced motion.
   Drag anywhere on the intro to pull the cord (touch and mouse); a tap also works.
   Each pull changes the light colour and moves the card to the next message (AI, automation, data, business);
   one more pull switches the lamp and the card off, then the site opens.
   The intro carries the site's own language and theme controls and stays in sync with them. */
(function () {
  var root = document.documentElement, el = document.getElementById("lampIntro");
  if (!el) return;

  /* The intro always opens in English, like the dark theme. A stored site language does not
     leak into it; only the intro's own switch changes it, and the site follows from there. */
  var introLang = "en";
  function isAR() { return introLang === "ar"; }
  function copy(ar) {
    return ar
      ? {
          sub: "برمجيات للأعمال", enter: "ادخل الموقع", skip: "تخطي", welcome: "مرحبًا",
          label: "اسحب الخيط لأسفل أو اضغط عليه لتشغيل الضوء وتغيير الرسالة",
          lang: "English", themeLight: "الوضع الفاتح", themeDark: "الوضع الداكن",
          slides: [
            { tag: "الذكاء الاصطناعي", h: "ذكاء اصطناعي يعمل على بياناتك الحقيقية.", p: "بيانات المنتجات والطلبات والعملاء في مساحة عمل واحدة مترابطة، فيعمل الذكاء الاصطناعي على عملك الحقيقي لا على التخمين. ويساعد وكيل المبيعات بالإجابة من كتالوجك الفعلي واقتراح البدائل وإتمام الطلب بينما أنت مشغول." },
            { tag: "الأتمتة", h: "العمل المتكرر يمشي لوحده.", p: "تحديثات الطلبات وتنبيهات نقص المخزون والتذكيرات والتقارير الدورية تعمل بقواعد تحددها مرة واحدة. كل قاعدة تراقب حدثًا حقيقيًا في مساحة عملك وتتصرف بناءً عليه، ويمكنك إيقافها أو تعديلها في أي وقت." },
            { tag: "البيانات", h: "تعرف ما يحدث فعلًا في عملك.", p: "تقارير المبيعات والمنتجات والعملاء تُظهر ما يبيع وما يتعطل وأين تتحرك بعد ذلك، فتصبح قراراتك مبنية على أرقامك لا على الإحساس. لوحة واحدة تغطي المبيعات والطلبات والأداء، والبيانات نفسها تغذي الذكاء الاصطناعي والأتمتة." },
            { tag: "الواقع الافتراضي", h: "امشِ في الشقة قبل أن تُبنى.", p: "يحوّل OWS Tour رندرات شركة التشطيب إلى جولة ٣٦٠° يفتحها العميل من رابط واحد، على الهاتف أو داخل النظارة. بلا تطبيق يُثبَّت ولا ملف يُحمَّل.", accent: "vr", link: { label: "افتح عرض الواقع الافتراضي", url: "https://omarmohamedalawa.github.io/apartment-vr-tour/" } },
            { tag: "العمل نفسه", h: "نحن نبني البرمجيات التي تدير العمل.", p: "تبني OWS Solutions برمجيات أعمال ذكية لرواد الأعمال والشركات المتنامية في الشرق الأوسط وشمال أفريقيا. تبدأ من فكرة، أو تنقل عملياتك القائمة إلى منصة واحدة: المنتجات والأسعار والطلبات والعملاء في المكان نفسه." },
          ]
        }
      : {
          sub: "Business software", enter: "Enter the site", skip: "Skip", welcome: "Welcome",
          label: "Drag the cord down or tap it to switch the light on and move to the next message",
          lang: "العربية", themeLight: "Switch to light mode", themeDark: "Switch to dark mode",
          slides: [
            { tag: "AI", h: "AI that works from your real data.", p: "Product, order and customer data live in one connected workspace, so the AI works from your real business instead of guessing. Our sales agent answers from your actual catalog, suggests alternatives and helps finish the order while you are busy." },
            { tag: "Automation", h: "The routine work runs itself.", p: "Order updates, low-stock alerts, follow-up reminders and scheduled reports run on rules you set once. Each rule watches a real event in your workspace and acts on it, and you can pause or change any rule at any time." },
            { tag: "Data", h: "You see what is really happening.", p: "Sales, product and customer reports show what sells, what stalls and where to act next, so decisions come from your numbers and not from a feeling. One dashboard covers sales, orders and performance, and the same data feeds the AI and the automations." },
            { tag: "VR", h: "Walk the apartment before it is built.", p: "OWS Tour turns a finishing company's renders into a 360\u00b0 walkthrough a client opens from one link, on a phone or inside a headset. Nothing to install, nothing to download.", accent: "vr", link: { label: "Open the VR demo", url: "https://omarmohamedalawa.github.io/apartment-vr-tour/" } },
            { tag: "The business", h: "We build the software that runs the business.", p: "OWS Solutions builds intelligent business software for entrepreneurs and growing companies across the Middle East and North Africa. Start from an idea, or bring the operations you already run into one platform: products, prices, orders and customers in the same place." },
          ]
        };
  }

  var q = function (s) { return el.querySelector(s); };
  var slideEl = q(".slide"), tagEl = q(".tag"), hEl = q(".card h1"), pEl = q(".card p"), linkEl = q(".card-link");
  var btn = q(".pull-btn"), cordG = q(".cord-g"), cordLine = q(".cord"), knobG = q(".knob-g");
  var sceneEl = q(".scene"), cardEl = q(".card");
  var langBtn = q("[data-intro-lang]"), themeBtn = q("[data-intro-theme]");
  var AR = isAR(), T = copy(AR);
  /* One colour per step: AI blue, automation green, data white, VR tour gold, business gold. */
  /* One light colour per message. The VR message carries its own violet, so the lamp, the card
     edge and the product link all read as VR rather than borrowing the tour's gold. */
  var hues = ["#6f86ff", "#34d399", "#e6f0ff", "#9b86ff", "#ffc94d"];
  var step = -1, finished = false, idx = 0, swapTimer = null, autoTimer = null;
  var introLight = false; /* the intro is always dark first; light is opt-in from its own toggle */
  var app = document.getElementById("app");
  var reduce = function () { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

  function render(i) { var s = T.slides[i]; tagEl.textContent = s.tag; hEl.textContent = s.h; pEl.textContent = s.p;
    cardEl.classList.toggle("is-vr", s.accent === "vr");
    /* The wordmark belongs to the company, not to whichever product is on screen, so the
       VR slide gets a marker the stylesheet can use to keep the title block its own colour. */
    el.classList.toggle("vr-slide", s.accent === "vr");
    if (s.link) { linkEl.hidden = false; linkEl.href = s.link.url; linkEl.textContent = s.link.label; }
    else { linkEl.hidden = true; linkEl.removeAttribute("href"); linkEl.textContent = ""; } }
  function show(i) {
    if (i === idx) return;
    idx = i;
    if (reduce()) { render(i); return; }
    clearTimeout(swapTimer);
    slideEl.classList.add("swap");
    swapTimer = setTimeout(function () { render(i); slideEl.classList.remove("swap"); }, 220);
  }
  function paintTheme() {
    el.classList.toggle("light", introLight);
    themeBtn.textContent = introLight ? "\u2600" : "\u263E";
    themeBtn.setAttribute("aria-label", introLight ? T.themeDark : T.themeLight);
    themeBtn.title = themeBtn.getAttribute("aria-label");
  }
  function paintText() {
    AR = isAR(); T = copy(AR);
    el.setAttribute("dir", AR ? "rtl" : "ltr");
    el.setAttribute("aria-label", T.welcome);
    q(".ttl-sub em").textContent = T.sub;
    q(".enter").textContent = T.enter;
    q(".skip").textContent = T.skip;
    btn.setAttribute("aria-label", T.label);
    langBtn.textContent = T.lang;
    langBtn.setAttribute("aria-label", AR ? "Switch to English" : "التبديل إلى العربية");
    render(idx);
    paintTheme();
  }
  paintText();

  /* Nothing may move between steps: the panel is measured once against the longest message and
     held at that height, so the lamp and the panel keep the same box from the first pull on. */
  function lockCardHeight() {
    if (!cardEl || !T.slides.length) return;
    cardEl.style.minHeight = "";
    var prev = idx < 0 ? 0 : idx, max = 0;
    for (var i = 0; i < T.slides.length; i++) {
      render(i);
      var h = cardEl.offsetHeight;
      if (h > max) max = h;
    }
    render(prev);
    cardEl.style.minHeight = max + "px";
  }
  lockCardHeight();
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockCardHeight); } catch (e) {}
  window.addEventListener("load", lockCardHeight);

  /* The lamp group is centred in the space it actually has: below the title, above the bottom
     bar, and clear of the card - left of it on desktop, above it on mobile. Runs before the
     first pull and again once the card appears, so the group never drifts under the card. */
  function freeRect() {
    var er = el.getBoundingClientRect(), cs = getComputedStyle(el);
    var top = er.top + (parseFloat(cs.paddingTop) || 0);
    var bottom = er.bottom - (parseFloat(cs.paddingBottom) || 0);
    var left = er.left + (parseFloat(cs.paddingLeft) || 0);
    var right = er.right - (parseFloat(cs.paddingRight) || 0);
    var ttl = el.querySelector(".ttl");
    if (ttl && getComputedStyle(ttl).position !== "absolute") {
      var tr = ttl.getBoundingClientRect();
      if (tr.bottom + 8 > top) top = tr.bottom + 8;
    }
    /* Before the first pull the lamp sits centred in the whole space; on the pull it moves aside
       so the panel can open next to it (left of the panel on desktop, above it on mobile). */
    var cr = (cardEl && el.classList.contains("used")) ? cardEl.getBoundingClientRect() : null;
    if (cr && cr.width) {
      if (cr.left > er.left + er.width * 0.45) { if (cr.left - 40 < right) right = cr.left - 40; }
      else if (cr.top > top + 20 && cr.top - 10 < bottom) bottom = cr.top - 10;
    }
    return { top: top, bottom: bottom, left: left, right: right };
  }
  function centreScene() {
    if (finished || !sceneEl) return;
    sceneEl.style.transform = "";
    /* Before the first pull the flex layout already centres the lamp; the opening close-up is a
       transform on the svg, so leave the box alone until the lamp has settled back. */
    return;
    var f = freeRect();
    /* Measure the layout box, not the painted box: the opening close-up is a transform on the
       svg and must not skew where the group is centred. */
    var par = sceneEl.offsetParent || el, pr = par.getBoundingClientRect();
    var cx = pr.left + sceneEl.offsetLeft + sceneEl.offsetWidth / 2;
    var cy = pr.top + sceneEl.offsetTop + sceneEl.offsetHeight / 2;
    /* If the lamp is taller than the free area (the opening close-up on a phone), leave it to the
       flex layout instead of shifting it, so nothing is cropped. */
    if (sceneEl.offsetHeight > (f.bottom - f.top) * 0.95) return;
    var dx = Math.round((f.left + f.right) / 2 - cx);
    var dy = Math.round((f.top + f.bottom) / 2 - cy);
    if (dx || dy) sceneEl.style.transform = "translate(" + dx + "px," + dy + "px)";
  }
  /* Fit the whole rig (lamp and beam) inside the svg viewBox so the scene box
     centres the group as one piece and nothing clips at any width. */
  function fitRig() {
    var svg = el.querySelector(".scene svg"), rig = el.querySelector(".rig");
    if (!svg || !rig) return;
    try {
      /* Fit the lamp itself (shade, arm, joints, base, cord) and let the light beam bleed past the
         box, the way the reference does - fitting the beam would shrink the lamp. */
      var parts = [".dome", ".rim", ".cord-g", ".arm", ".base", ".base-ring", ".joint"], b = null;
      for (var i = 0; i < parts.length; i++) {
        var n = rig.querySelector(parts[i]);
        if (!n) continue;
        var bb = n.getBBox();
        if (!bb || !bb.width) continue;
        b = b ? { x: Math.min(b.x, bb.x), y: Math.min(b.y, bb.y),
                  r: Math.max(b.r, bb.x + bb.width),
                  b2: Math.max(b.b2, bb.y + bb.height) } : { x: bb.x, y: bb.y, r: bb.x + bb.width, b2: bb.y + bb.height };
      }
      if (!b) return;
      var pad = 4, w = b.r - b.x, h = b.b2 - b.y;
      svg.setAttribute("viewBox", (b.x - pad) + " " + (b.y - pad) + " " + (w + pad * 2) + " " + (h + pad * 2));
    } catch (e) {}
  }
  function placeBtn() {
    if (!btn || !knobG || !sceneEl) return;
    var r = knobG.getBoundingClientRect(), s = sceneEl.getBoundingClientRect();
    btn.style.left = Math.round(r.left + r.width / 2 - s.left - btn.offsetWidth / 2) + "px";
    btn.style.top = Math.round(r.top + r.height / 2 - s.top - btn.offsetHeight / 2) + "px";
  }
  fitRig();
  centreScene();
  placeBtn();
  window.addEventListener("resize", function () { centreScene(); placeBtn(); lockCardHeight(); });

  if (app) app.setAttribute("aria-hidden", "true");
  function close() {
    if (finished) return; finished = true;
    clearTimeout(autoTimer);
    try { sessionStorage.setItem("ows-intro-seen", "1"); } catch (e) {}
    /* The intro is always shot dark, but it must not leave a light-mode visitor in dark.
       Both the intro's own theme button and the site toggle write this key, so the
       stored value is the visitor's latest choice. */
    try {
      var want = localStorage.getItem("ows-theme");
      if (want === "light" || want === "dark") root.setAttribute("data-theme", want);
    } catch (e) {}
    el.classList.add("done"); root.classList.remove("intro-on");
    if (app) app.removeAttribute("aria-hidden");
    /* Move focus into the page for screen readers, but never onto the wordmark: a link focused
       by script can draw a focus ring around it the moment the site opens. The heading is the
       landing point and it carries no ring. */
    var landing = document.querySelector("#app h1") || document.getElementById("app");
    if (landing) {
      if (!landing.hasAttribute("tabindex")) landing.setAttribute("tabindex", "-1");
      try { landing.focus({ preventScroll: true }); } catch (e) {}
    }
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900);
  }
  function pull() {
    if (finished) return;
    step++; el.classList.add("used");
    if (step === 0 && sceneEl) sceneEl.style.transform = "";
    cordG.classList.add("pulled"); setCord(16); setTimeout(function () { cordG.classList.remove("pulled"); setCord(0); }, 180);
    var rigEl = el.querySelector(".rig");
    if (rigEl) { rigEl.classList.remove("shake"); void rigEl.offsetWidth; rigEl.classList.add("shake"); setTimeout(function () { rigEl.classList.remove("shake"); }, 620); }
    if (step < hues.length) {
      el.style.setProperty("--lc", hues[step]);
      el.classList.add("on");
      show(step);
      /* Each pull opens one more part of the card: tag and title, then the paragraph, then the button. */
      if (cardEl) {
        cardEl.classList.remove("card-s0", "card-s1", "card-s2", "card-s3");
        cardEl.classList.add("card-s" + Math.min(step, 3));
      }
      requestAnimationFrame(function () { centreScene(); placeBtn(); });
    } else if (step === hues.length) {
      /* The last pull: the light goes out on the lamp and the card, everything goes dark,
         then the site opens. */
      clearTimeout(autoTimer);
      el.classList.remove("on");
      el.classList.add("lightsoff");
      if (cardEl) cardEl.classList.remove("card-s0", "card-s1", "card-s2", "card-s3");
      autoTimer = setTimeout(close, 1600);
    } else { close(); }
    if (el.classList.contains("on")) q(".enter").removeAttribute("tabindex"); else q(".enter").setAttribute("tabindex", "-1");
  }

  /* The site's own controls, mirrored on the intro. Clicks go to the header buttons so the
     site, the stored preferences and the intro all change together. */
  function siteClick(id) { var b = document.getElementById(id); if (b) { b.click(); return true; } return false; }
  langBtn.addEventListener("click", function () {
    introLang = introLang === "ar" ? "en" : "ar";
    var siteNow = (root.lang || "en").slice(0, 2).toLowerCase();
    if (siteNow !== introLang && !siteClick("langToggle")) {
      root.setAttribute("lang", introLang);
      root.setAttribute("dir", introLang === "ar" ? "rtl" : "ltr");
      try { localStorage.setItem("ows-lang", introLang); } catch (e) {}
    }
    paintText();
    lockCardHeight();
  });
  themeBtn.addEventListener("click", function () {
    introLight = !introLight;
    var want = introLight ? "light" : "dark";
    if (root.getAttribute("data-theme") !== want) {
      if (!siteClick("themeToggle")) {
        root.setAttribute("data-theme", want);
        try { localStorage.setItem("ows-theme", want); localStorage.setItem("ows-theme-set", "1"); } catch (e) {}
      }
    }
    paintTheme();
  });
  try {
    new MutationObserver(paintTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (e) {}

  /* Drag anywhere on the intro: the cord follows the finger and one threshold advances a card.
     The cord itself is still directly grabbable, and a plain tap (anywhere but the buttons) works too. */
  var dragging = false, startY = 0, dy = 0, moved = false, swallow = false, swallowTimer = null;
  var THRESHOLD = 18, MAXPULL = 46;
  function setCord(v) {
    if (cordLine) cordLine.setAttribute("y2", String(158 + (v || 0)));
    if (knobG) knobG.style.transform = v ? "translateY(" + v + "px)" : "";
  }
  function ignore(e) {
    var t = e.target;
    if (!t || !t.closest) return false;
    var b = t.closest("button");
    return !!b && !b.classList.contains("pull-btn");
  }
  el.addEventListener("pointerdown", function (e) {
    if (finished || ignore(e)) return;
    dragging = true; moved = false; startY = e.clientY; dy = 0;
    cordG.classList.add("dragging"); el.classList.add("dragging");
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
  });
  el.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    dy = Math.max(0, Math.min(MAXPULL, e.clientY - startY));
    if (dy > 3) moved = true;
    setCord(dy);
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    cordG.classList.remove("dragging"); el.classList.remove("dragging");
    var fired = dy >= THRESHOLD || !moved;
    setCord(0);
    swallow = true; clearTimeout(swallowTimer);
    swallowTimer = setTimeout(function () { swallow = false; }, 500);
    if (fired) pull();
  }
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", function () {
    if (!dragging) return;
    dragging = false; cordG.classList.remove("dragging"); el.classList.remove("dragging"); setCord(0);
    swallow = true; clearTimeout(swallowTimer);
    swallowTimer = setTimeout(function () { swallow = false; }, 500);
  });
  btn.addEventListener("click", function () { if (swallow) { swallow = false; return; } pull(); });

  q(".enter").setAttribute("tabindex", "-1");
  q(".enter").addEventListener("click", close);
  q(".skip").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true });
})();
