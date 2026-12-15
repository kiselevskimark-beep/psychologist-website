/* Turns content + settings into HTML. Used by the browser and by tools/build.js. */
(function (root) {
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var map = function (a, f) { return (a || []).map(f).join(""); };
  var li = function (a) { return map(a, function (x) { return "<li>" + esc(x) + "</li>"; }); };

  root.renderSite = function (t, cfg, lang, base) {
    base = base || "";
    var src = function (p) { return esc(/^(https?:|data:)/.test(p) ? p : base + p); };
    var on = cfg.sections;
    var ids = ["forwho", "achieve", "work", "products", "about", "testimonials", "contact"]
      .filter(function (id) { return on[id] !== false; });
    var book = function (cls) {
      var ext = cfg.bookingUrl;
      return '<a class="btn ' + (cls || "") + '" href="' + esc(ext || "#contact") + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(t.ui.book) + "</a>";
    };
    var photo = function (path, cls, eager) {
      return '<figure class="photo ' + cls + '" data-reveal>' + (path
        ? '<img src="' + src(path) + '" alt="' + esc(t.ui.photo) + '" width="1200" height="1500"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">'
        : '<div class="slot" role="img" aria-label="' + esc(t.ui.photo) + '"><span>' + esc(t.ui.photo) + "</span></div>") + "</figure>";
    };
    var h2 = function (s) { return '<h2 data-reveal="title"><span>' + esc(s) + "</span></h2>"; };
    var stagger = function (i) { return ' data-reveal style="--i:' + i + '"'; };

    var header = '<a class="skip" href="#main">' + esc(t.ui.skip) + '</a><div class="bar wrap">' +
      '<a class="logo" href="#top">' + esc(t.hero.name) + "</a>" +
      '<nav id="nav" aria-label="' + esc(t.ui.menu) + '">' + map(ids, function (id) { return '<a href="#' + id + '">' + esc(t.nav[id]) + "</a>"; }) + "</nav>" +
      '<div class="lang" role="group" aria-label="' + esc(t.ui.language) + '">' + map(["en", "ru"], function (l) {
        return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (l === lang) + '">' + l.toUpperCase() + "</button>"; }) + "</div>" +
      '<button type="button" class="burger" aria-controls="nav" aria-expanded="false">' + esc(t.ui.menu) + "</button></div>";

    var h = t.hero;
    var hero = '<section class="hero" id="top"><div class="wrap hero-grid"><div class="hero-copy">' +
      '<h1><span class="name" data-reveal="title"><span>' + esc(h.name) + '</span></span><span class="role" data-reveal>' + esc(h.role) + "</span></h1>" +
      '<p class="hero-text" data-reveal>' + esc(h.text) + "</p><div data-reveal>" + book() + "</div></div>" +
      '<div class="hero-photo"><div class="backdrop" data-parallax="0.08"></div>' + photo(cfg.photos.hero, "portrait", true) + "</div></div>" +
      '<ul class="areas wrap">' + li(h.areas) + "</ul></section>";

    var f = t.forwho;
    var forwho = '<section id="forwho" class="forwho"><div class="wrap">' + h2(f.title) + '<p class="intro" data-reveal>' + esc(f.intro) + "</p>" +
      '<div class="cols" aria-hidden="true"><span>' + esc(f.now) + "</span><span>" + esc(f.next) + '</span></div><ul class="shifts">' +
      map(f.items, function (x, i) {
        return "<li" + stagger(i % 3) + '><p class="now"><small>' + esc(f.now) + "</small>" + esc(x[0]) + '</p><i aria-hidden="true"></i><p class="next"><small>' + esc(f.next) + "</small>" + esc(x[1]) + "</p></li>";
      }) + "</ul>" + book() + "</div></section>";

    var a = t.achieve;
    var achieve = '<section id="achieve" class="achieve"><div class="wrap">' + h2(a.title) + "<ol>" + map(a.items, function (x, i) {
      return "<li" + stagger(i % 2) + '><h3><span class="from">' + esc(t.ui.from) + " " + esc(x.from) + '</span> <span class="to"><em>' + esc(t.ui.to) + "</em> " + esc(x.to) + ".</span></h3><p>" + esc(x.text) + "</p></li>";
    }) + "</ol></div></section>";

    var w = t.work, c = w.individual.coaching, k = w.individual.career, g = w.groups;
    var service = function (s, i, extra) {
      return '<article class="card"' + stagger(i) + "><h4>" + esc(s.title) + "</h4><p>" + esc(s.text) + '</p><ul class="ticks">' + li(s.list.concat(extra || [])) + "</ul>" + book("ghost") + "</article>";
    };
    var work = '<section id="work" class="work"><div class="wrap">' + h2(w.title) + '<p class="intro" data-reveal>' + esc(w.intro) + "</p>" +
      '<h3 class="format" data-reveal><b>A</b>' + esc(w.individual.title) + '</h3><div class="duo">' +
      service(c, 0) + service(k, 1, k.future && k.future.visible ? [k.future.text] : []) + "</div>" +
      '<h3 class="format" data-reveal><b>B</b>' + esc(g.title) + '</h3><div class="group"><div data-reveal><p class="big">' + esc(g.intro) + "</p><h4>" + esc(g.featuresTitle) + '</h4><ul class="ticks">' + li(g.features) + "</ul></div>" +
      '<div class="tracks">' + map(g.tracks, function (tr, i) {
        return '<article class="card"' + stagger(i) + "><h4>" + esc(tr.title) + "</h4>" + (tr.list.length ? '<ul class="ticks">' + li(tr.list) + "</ul>" : "") + book("ghost") + "</article>";
      }) + "</div></div></div></section>";

    var p = t.products;
    var products = on.products === false ? "" : '<section id="products" class="products"><div class="wrap">' +
      '<h3 class="format" data-reveal><b>C</b>' + esc(w.title) + "</h3>" + h2(p.title) +
      (cfg.products.length
        ? '<div class="shop">' + map(cfg.products, function (x, i) {
            var d = x[lang] || x.en;
            return '<article class="card product"' + stagger(i % 3) + ">" + (x.image ? '<img src="' + src(x.image) + '" alt="' + esc(d.title) + '" width="800" height="600" loading="lazy">' : "") +
              "<h4>" + esc(d.title) + "</h4><p>" + esc(d.description) + "</p>" + (x.price ? '<p class="price">' + esc(x.price) + "</p>" : "") +
              (x.buyUrl ? '<a class="btn" href="' + esc(x.buyUrl) + '" target="_blank" rel="noopener">' + esc(t.ui.buy) + "</a>" : '<p class="soon">' + esc(t.ui.comingSoon) + "</p>") + "</article>";
          }) + "</div>"
        : '<p class="soon large" data-reveal>' + esc(t.ui.comingSoon) + '</p><p class="intro" data-reveal>' + esc(p.intro) + '</p><ul class="planned" data-reveal>' + li(p.planned) + "</ul>") +
      "</div></section>";

    var b = t.about;
    var docs = function (title, list, slot) {
      return "<div data-reveal><h4>" + esc(title) + '</h4><div class="docs">' + (list.length
        ? map(list, function (d) { return '<figure><a href="' + src(d.image) + '" target="_blank" rel="noopener"><img src="' + src(d.image) + '" alt="' + esc(d[lang]) + '" loading="lazy"></a><figcaption>' + esc(d[lang]) + "</figcaption></figure>"; })
        : '<div class="slot"><span>' + esc(slot) + "<small>" + esc(t.ui.toBeAdded) + "</small></span></div>") + "</div></div>";
    };
    var about = '<section id="about" class="about"><div class="wrap">' + h2(b.title) +
      '<div class="about-top">' + photo(cfg.photos.about, "portrait") + '<div><p class="lead" data-reveal>' + esc(b.lead) + '</p><div class="story" data-reveal><h3>' + esc(b.storyTitle) + "</h3>" +
      (b.story.length ? map(b.story, function (s) { return "<p>" + esc(s) + "</p>"; }) : '<p class="pending">' + esc(b.storyPending) + "</p>") + "</div></div></div>" +
      '<div class="experience"><div data-reveal><h3>' + esc(b.experienceTitle) + '</h3><p class="years"><strong>' + esc(b.years) + "</strong><span>" + esc(b.yearsText) + '</span></p></div><ul data-reveal style="--i:1">' + li(b.experience) + "</ul></div>" +
      '<div class="education"><h3 data-reveal>' + esc(b.educationTitle) + "</h3><ul>" + map(b.education, function (e, i) {
        return "<li" + stagger(i) + "><h4>" + esc(e.title) + "</h4><p>" + esc(e.place) + "</p></li>";
      }) + '</ul><div class="proof">' + docs(b.diplomas, cfg.diplomas, b.diplomaSlot) + docs(b.certificates, cfg.certificates, b.certificateSlot) + "</div></div></div></section>";

    var tm = t.testimonials;
    var testimonials = on.testimonials === false ? "" : '<section id="testimonials" class="testimonials"><div class="wrap">' + h2(tm.title) +
      (cfg.testimonials.length
        ? '<div class="shop">' + map(cfg.testimonials, function (x, i) {
            var d = x[lang] || x.en;
            return '<figure class="card quote"' + stagger(i % 3) + ">" + (x.photo ? '<img src="' + src(x.photo) + '" alt="' + esc(x.name) + '" width="96" height="96" loading="lazy">' : "") +
              "<blockquote>" + esc(d.story) + '</blockquote><p class="result">' + esc(d.result) + "</p><figcaption>" + esc(x.name) + "</figcaption></figure>";
          }) + "</div>"
        : '<p class="pending" data-reveal>' + esc(tm.empty) + "</p>") + "</div></section>";

    var q = t.contact;
    var field = function (name, type, auto) {
      var attrs = 'id="f-' + name + '" name="' + name + '" required aria-describedby="e-' + name + '"';
      return '<div class="field"><label for="f-' + name + '">' + esc(q[name]) + "</label>" +
        (type === "area" ? "<textarea " + attrs + ' rows="5" maxlength="3000"></textarea>' : "<input " + attrs + ' type="' + type + '" autocomplete="' + auto + '" maxlength="200">') +
        '<p class="error" id="e-' + name + '"></p></div>';
    };
    var contact = '<section id="contact" class="contact"><div class="wrap contact-grid"><div>' + h2(q.title) + '<p class="intro" data-reveal>' + esc(q.intro) + "</p>" +
      (cfg.bookingUrl ? book() : "") +
      (cfg.contactEmail ? '<p data-reveal>' + esc(q.emailLabel) + ': <a href="mailto:' + esc(cfg.contactEmail) + '">' + esc(cfg.contactEmail) + "</a></p>" : "") +
      (cfg.photos.contact ? photo(cfg.photos.contact, "portrait aside") : "") +
      '<div class="social" data-reveal><h3>' + esc(q.social) + "</h3>" + (cfg.social.length
        ? "<ul>" + map(cfg.social, function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>"; }) + "</ul>"
        : '<p class="pending">' + esc(t.ui.toBeAdded) + "</p>") + "</div></div>" +
      '<form id="form" novalidate data-reveal>' + field("name", "text", "name") + field("email", "email", "email") + field("message", "area") +
      '<button class="btn" type="submit">' + esc(q.submit) + '</button><p class="status" id="status" role="status" aria-live="polite"></p><p class="note">' +
      '<a href="#legal-privacy">' + esc(q.privacy) + "</a></p></form></div></section>";

    var ft = t.footer;
    var footer = '<div class="wrap"><p class="logo">' + esc(h.name) + "</p><p>" + esc(h.role) + "</p>" + book("light") +
      "<h2>" + esc(ft.legalTitle) + '</h2><ul class="legal">' + map(ft.pages, function (pg) { return '<li><a href="#legal-' + pg.id + '">' + esc(pg.title) + "</a></li>"; }) +
      '</ul><p class="copy">© ' + new Date().getFullYear() + " " + esc(h.name) + ". " + esc(ft.rights) + "</p></div>";

    var dialogs = map(ft.pages, function (pg) {
      return '<dialog id="legal-' + pg.id + '" aria-labelledby="h-' + pg.id + '"><h2 id="h-' + pg.id + '">' + esc(pg.title) + "</h2>" +
        (pg.body.length ? map(pg.body, function (s) { return "<p>" + esc(s) + "</p>"; }) : '<p class="pending">' + esc(ft.pending) + "</p>") +
        (pg.fields.length ? "<dl>" + map(pg.fields, function (n) { return "<dt>" + esc(n) + "</dt><dd>" + esc(t.ui.toBeAdded) + "</dd>"; }) + "</dl>" : "") +
        '<form method="dialog"><button class="btn ghost">' + esc(t.ui.close) + "</button></form></dialog>";
    });

    return { header: header, main: hero + forwho + achieve + work + products + about + testimonials + contact, footer: footer, dialogs: dialogs };
  };
})(typeof window !== "undefined" ? window : globalThis);
