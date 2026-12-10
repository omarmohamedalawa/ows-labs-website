/* Desk-lamp intro. Once per session, home page only. Skippable. Not shown with reduced motion.
   Drag anywhere on the intro to pull the cord (touch and mouse); a tap also works.
   Each pull changes the light colour and moves the card to the next message; the last pull enters the site.
   The intro carries the site's own language and theme controls and stays in sync with them. */
(function () {
  var root = document.documentElement, el = document.getElementById("lampIntro");
  if (!el) return;

  function isAR() {
    return root.lang === "ar" || root.dir === "rtl" || (function () { try { return (new URLSearchParams(location.search).get("lang") || localStorage.getItem("ows-lang")) === "ar"; } catch (e) { return false; } })();
  }
  function copy(ar) {
    return ar
      ? {
          sub: "برمجيات للأعمال", enter: "ادخل الموقع", skip: "تخطي", welcome: "مرحبًا",
          label: "اسحب الخيط لأسفل أو اضغط عليه لتشغيل الضوء وتغيير الرسالة",
          lang: "English", themeLight: "الوضع الفاتح", themeDark: "الوضع الداكن",
          slides: [
            { tag: "المشكلة", h: "نبدأ بالمشكلة، لا بالبرمجيات.", p: "كل عمل متنامٍ يفقد طلبات وعملاء ووقتًا بين خمس أدوات منفصلة. نحدد أين يحدث ذلك، ثم نحلّه في مكان واحد." },
            { tag: "الذكاء الاصطناعي", h: "ذكاء اصطناعي يعمل على بياناتك الحقيقية.", p: "بيانات المنتجات والطلبات والعملاء في مساحة عمل واحدة مترابطة، فتعمل أدوات الذكاء الاصطناعي على عملك الحقيقي لا على التخمين." },
            { tag: "الأتمتة", h: "العمل المتكرر يمشي لوحده.", p: "تحديثات الطلبات وتنبيهات نقص المخزون والتذكيرات والتقارير الدورية تعمل بقواعد تحددها أنت، والقرار يبقى بيدك." },
            { tag: "العمل نفسه", h: "نحن نبني البرمجيات التي تدير العمل.", p: "تبني OWS Solutions برمجيات أعمال ذكية لرواد الأعمال والشركات المتنامية في الشرق الأوسط وشمال أفريقيا." }
          ]
        }
      : {
          sub: "Business software", enter: "Enter the site", skip: "Skip", welcome: "Welcome",
          label: "Drag the cord down or tap it to switch the light on and move to the next message",
          lang: "العربية", themeLight: "Switch to light mode", themeDark: "Switch to dark mode",
          slides: [
            { tag: "The problem", h: "We start with the problem, not the software.", p: "Growing businesses lose orders, customers and time between five separate tools. We find where it happens, then fix it in one place." },
            { tag: "AI", h: "AI that works from your real data.", p: "Product, order and customer data live in one connected workspace, so AI tools work from your actual business and not from guesses." },
            { tag: "Automation", h: "The routine work runs itself.", p: "Order updates, low-stock alerts, follow-up reminders and scheduled reports run on rules you set, and you stay in control." },
            { tag: "The business", h: "We build the software that runs the business.", p: "OWS Solutions builds intelligent business software for entrepreneurs and growing companies in the Middle East and North Africa." }
          ]
        };
  }

  var q = function (s) { return el.querySelector(s); };
  var slideEl = q(".slide"), tagEl = q(".tag"), hEl = q(".card h1"), pEl = q(".card p");
  var btn = q(".pull-btn"), cordG = q(".cord-g");
  var langBtn = q("[data-intro-lang]"), themeBtn = q("[data-intro-theme]");
  var AR = isAR(), T = copy(AR);
  var hues = ["#ffc94d", "#2dd4bf", "#6f86ff", "#e6f0ff"];
  var step = -1, finished = false, idx = 0, swapTimer = null, autoTimer = null;
  var app = document.getElementById("app");
  var reduce = function () { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

  function render(i) { var s = T.slides[i]; tagEl.textContent = s.tag; hEl.textContent = s.h; pEl.textContent = s.p; }
  function show(i) {
    if (i === idx) return;
    idx = i;
    if (reduce()) { render(i); return; }
    clearTimeout(swapTimer);
    slideEl.classList.add("swap");
    swapTimer = setTimeout(function () { render(i); slideEl.classList.remove("swap"); }, 220);
  }
  function paintTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    el.classList.toggle("light", !dark);
    themeBtn.textContent = dark ? "\u2600" : "\u263E";
    themeBtn.setAttribute("aria-label", dark ? T.themeLight : T.themeDark);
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

  if (app) app.setAttribute("aria-hidden", "true");
  function close() {
    if (finished) return; finished = true;
    clearTimeout(autoTimer);
    try { sessionStorage.setItem("ows-intro-seen", "1"); } catch (e) {}
    el.classList.add("done"); root.classList.remove("intro-on");
    if (app) app.removeAttribute("aria-hidden");
    var b = document.querySelector(".brand"); if (b && b.focus) b.focus({ preventScroll: true });
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900);
  }
  function pull() {
    if (finished) return;
    step++; el.classList.add("used");
    cordG.classList.add("pulled"); setTimeout(function () { cordG.classList.remove("pulled"); }, 180);
    if (step < hues.length) {
      el.style.setProperty("--lc", hues[step]);
      el.classList.add("on");
      show(step);
      if (step === hues.length - 1) { clearTimeout(autoTimer); autoTimer = setTimeout(close, 2600); }
    } else { close(); }
    if (el.classList.contains("on")) q(".enter").removeAttribute("tabindex"); else q(".enter").setAttribute("tabindex", "-1");
  }

  /* The site's own controls, mirrored on the intro. Clicks go to the header buttons so the
     site, the stored preferences and the intro all change together. */
  function siteClick(id) { var b = document.getElementById(id); if (b) { b.click(); return true; } return false; }
  langBtn.addEventListener("click", function () {
    if (!siteClick("langToggle")) { try { localStorage.setItem("ows-lang", AR ? "en" : "ar"); } catch (e) {} }
    paintText();
  });
  themeBtn.addEventListener("click", function () {
    if (!siteClick("themeToggle")) {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("ows-theme", next); } catch (e) {}
    }
    paintTheme();
  });
  try {
    new MutationObserver(paintTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (e) {}

  /* Drag anywhere on the intro: the cord follows the finger and one threshold advances a card.
     The cord itself is still directly grabbable, and a plain tap (anywhere but the buttons) works too. */
  var dragging = false, startY = 0, dy = 0, moved = false, swallow = false, swallowTimer = null;
  var THRESHOLD = 18, MAXPULL = 44;
  function setCord(v) { cordG.style.transform = v ? "translateY(" + v + "px)" : ""; }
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
