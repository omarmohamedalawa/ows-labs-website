/* Desk-lamp intro. Once per session, home page only. Skippable. Not shown with reduced motion. */
(function () {
  var root = document.documentElement, el = document.getElementById("lampIntro");
  if (!el) return;
  var AR = root.lang === "ar" || (function () { try { return (new URLSearchParams(location.search).get("lang") || localStorage.getItem("ows-lang")) === "ar"; } catch (e) { return false; } })();
  var T = AR
    ? { sub: "برمجيات للأعمال", tag: "مساحتك", h: "برمجيات تساعد الأعمال على أن تبدأ وتعمل وتنمو.", p: "OWS Intelligence: الذكاء الاصطناعي والأتمتة وتشغيل الأعمال اليومية في مكان واحد.", enter: "ادخل الموقع", skip: "تخطي", label: "اسحب الخيط لتشغيل الضوء وتغيير لونه" }
    : { sub: "Business software", tag: "Your space", h: "Software that helps businesses start, run and grow.", p: "OWS Intelligence: AI, automation and daily operations in one place.", enter: "Enter the site", skip: "Skip", label: "Pull the cord to switch the light on and change its color" };
  var q = function (s) { return el.querySelector(s); };
  q(".tag").textContent = T.tag; q(".ttl-sub em").textContent = T.sub; q(".card h1").textContent = T.h;
  q(".card p").textContent = T.p; q(".enter").textContent = T.enter; q(".skip").textContent = T.skip;
  q(".pull-btn").setAttribute("aria-label", T.label);
  el.setAttribute("dir", AR ? "rtl" : "ltr");
  var hues = ["#ffc94d", "#2dd4bf", "#6f86ff", "#e6f0ff"], step = -1, finished = false, app = document.getElementById("app");
  if (app) app.setAttribute("aria-hidden", "true");
  function close() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem("ows-intro-seen", "1"); } catch (e) {}
    el.classList.add("done"); root.classList.remove("intro-on");
    if (app) app.removeAttribute("aria-hidden");
    var b = document.querySelector(".brand"); if (b && b.focus) b.focus({ preventScroll: true });
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900);
  }
  function pull() {
    if (finished) return;
    step++; el.classList.add("used");
    var cord = q(".cord-g"); cord.classList.add("pulled"); setTimeout(function () { cord.classList.remove("pulled"); }, 180);
    if (step < hues.length) { el.style.setProperty("--lc", hues[step]); el.classList.add("on"); }
    else { el.classList.remove("on"); step = -1; }
    if (el.classList.contains("on")) q(".enter").removeAttribute("tabindex"); else q(".enter").setAttribute("tabindex", "-1");
  }
  q(".enter").setAttribute("tabindex", "-1");
  q(".pull-btn").addEventListener("click", pull);
  q(".enter").addEventListener("click", close);
  q(".skip").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  q(".pull-btn").focus({ preventScroll: true });
})();
