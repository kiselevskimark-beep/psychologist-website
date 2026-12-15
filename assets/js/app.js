(function () {
  var cfg = window.SITE_CONFIG, content = window.SITE_CONTENT, doc = document, rootEl = doc.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  var store = { get: function () { try { return localStorage.getItem("lang"); } catch (e) { return null; } },
                set: function (v) { try { localStorage.setItem("lang", v); } catch (e) {} } };
  var $ = function (s) { return doc.querySelector(s); }, $$ = function (s) { return [].slice.call(doc.querySelectorAll(s)); };
  var query = (location.search.match(/[?&]lang=(en|ru)/) || [])[1];
  var lang = query || store.get() || "en";          // first visit: English
  var observer;

  function render(instant) {
    var t = content[lang], out = window.renderSite(t, cfg, lang);
    $("#header").innerHTML = out.header; $("#main").innerHTML = out.main;
    $("#footer").innerHTML = out.footer; $("#dialogs").innerHTML = out.dialogs;
    rootEl.lang = lang; doc.title = t.meta.title;
    var m = $('meta[name="description"]'); if (m) m.content = t.meta.description;
    observe(instant); parallax();
  }

  function observe(instant) {
    if (observer) observer.disconnect();
    var items = $$("[data-reveal]");
    if (reduce.matches || !("IntersectionObserver" in window)) { rootEl.classList.remove("anim"); return; }
    rootEl.classList.add("anim");
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) {
      if (instant && el.getBoundingClientRect().top < innerHeight) el.classList.add("in", "now");
      else observer.observe(el);
    });
  }

  var ticking = false;
  function parallax() {
    ticking = false;
    if (reduce.matches || innerWidth < 900) { $$("[data-parallax]").forEach(function (el) { el.style.transform = ""; }); return; }
    $$("[data-parallax]").forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      el.style.transform = "translate3d(0," + (-r.top * el.dataset.parallax).toFixed(1) + "px,0)";
    });
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });

  /* Switch language, keeping the reader at the same place in the same section. */
  function setLang(next) {
    if (next === lang || !content[next]) return;
    var line = $("#header").offsetHeight + 1, current = null, ratio = 0;
    $$("#main > section").forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= line) { current = s.id; ratio = (line - r.top) / r.height; }
    });
    var values = {}; $$("#form input, #form textarea").forEach(function (f) { values[f.name] = f.value; });
    lang = next; store.set(lang); render(true);
    $$("#form input, #form textarea").forEach(function (f) { f.value = values[f.name] || ""; });
    if (current && scrollY > 0) {
      var restore = function () {
        var r = doc.getElementById(current).getBoundingClientRect();
        scrollTo({ top: scrollY + r.top + ratio * r.height - line, behavior: "instant" });
      };
      restore();
      // Fonts for the other alphabet may arrive now and change section heights.
      var at = scrollY;
      if (doc.fonts) doc.fonts.ready.then(function () { if (lang === next && Math.abs(scrollY - at) < 200) restore(); });
    }
    var btn = $('[data-lang="' + lang + '"]'); if (btn) btn.focus({ preventScroll: true });
  }

  function menu(open) {
    var b = $(".burger"); if (!b) return;
    b.setAttribute("aria-expanded", open); $("#header").classList.toggle("open", open);
  }

  function openLegal(id) {
    var d = doc.getElementById(id);
    if (d && d.tagName === "DIALOG" && !d.open) d.showModal();
  }

  doc.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lang], .burger, a[href^='#']");
    if (e.target.tagName === "DIALOG") e.target.close();   // click on the backdrop
    if (!el) return;
    if (el.dataset.lang) return setLang(el.dataset.lang);
    if (el.classList.contains("burger")) return menu(el.getAttribute("aria-expanded") !== "true");
    menu(false);
    var id = el.getAttribute("href").slice(1);
    if (id.indexOf("legal-") === 0) { e.preventDefault(); openLegal(id); }
  });
  addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  /* Contact form */
  var checks = {
    name: function (v) { return v.length > 0; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
    message: function (v) { return v.length >= 10; }
  };
  function validate(field) {
    var ok = checks[field.name](field.value.trim());
    field.setAttribute("aria-invalid", !ok);
    doc.getElementById("e-" + field.name).textContent = ok ? "" : content[lang].contact.errors[field.name];
    return ok;
  }
  doc.addEventListener("input", function (e) {
    if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
  });
  function status(key, type) {
    var s = $("#status"); if (!s) return;
    s.textContent = content[lang].contact[key]; s.className = "status " + type;
  }
  var sending = false;
  doc.addEventListener("submit", function (e) {
    if (e.target.id !== "form") return;
    e.preventDefault();
    if (sending) return;
    var fields = $$("#form input, #form textarea");
    var bad = fields.filter(function (f) { return !validate(f); });
    $("#status").textContent = "";
    if (bad.length) return bad[0].focus();
    if (!cfg.formEndpoint) return status("notConnected", "warn");   // never fake success
    var data = {}; fields.forEach(function (f) { data[f.name] = f.value.trim(); }); data.language = lang;
    var button = e.target.querySelector("button"); sending = true; button.disabled = true; status("sending", "");
    var abort = new AbortController(), timer = setTimeout(function () { abort.abort(); }, 15000);
    fetch(cfg.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data), signal: abort.signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); e.target.reset(); status("success", "ok"); })
      .catch(function () { status("failure", "bad"); })
      .then(function () { clearTimeout(timer); sending = false; var b = $("#form button"); if (b) b.disabled = false; });
  });

  render(false);
  if (location.hash) { var target = doc.getElementById(location.hash.slice(1)); if (target) { openLegal(target.id); if (target.tagName !== "DIALOG") target.scrollIntoView(); } }
})();
