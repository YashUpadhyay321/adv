/* ==========================================================================
   ARTICLES — renders insights listings, category filters, article meta
   and related articles from window.ARTICLES (js/data/articles.js).
   ========================================================================== */

(function () {
  "use strict";

  var Site = window.Site;
  var articles = (window.ARTICLES || []).slice();
  if (!Site) return;

  var esc = Site.esc;
  var url = Site.url;
  var icon = Site.icon;

  /* Newest first; drafts (no date) keep their authored order at the end */
  articles.sort(function (a, b) {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });

  var featured =
    articles.filter(function (a) { return a.featured; })[0] || articles[0];

  function href(a) {
    return url("articles/" + a.slug + ".html");
  }

  function formatDate(date) {
    if (!date) return "Unpublished draft";
    var d = new Date(date + "T00:00:00");
    if (isNaN(d)) return esc(date);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function meta(a) {
    return (
      '<div class="article-meta">' +
      '<span class="article-meta__cat">' + esc(a.category) + "</span>" +
      '<span class="article-meta__sep" aria-hidden="true"></span>' +
      (a.date ? '<time datetime="' + esc(a.date) + '">' + formatDate(a.date) + "</time>" : "<span>" + formatDate(null) + "</span>") +
      (a.sample ? '<span class="article-meta__draft">Sample</span>' : "") +
      "</div>"
    );
  }

  function featureHTML(a) {
    return (
      '<article class="article-feature">' +
      '<a href="' + href(a) + '" tabindex="-1" aria-hidden="true"><div class="media media--zoom" data-reveal-image>' +
      '<img src="' + esc(url(a.image)) + '" alt="" loading="lazy" decoding="async" width="1600" height="1100"></div></a>' +
      "<div>" + meta(a) +
      '<h3 class="article-feature__title"><a href="' + href(a) + '">' + esc(a.title) + "</a></h3>" +
      '<p class="article-feature__summary">' + esc(a.summary) + "</p>" +
      '<a class="link-arrow" href="' + href(a) + '">Read article<span class="visually-hidden">: ' + esc(a.title) + "</span>" + icon("arrow-right") + "</a>" +
      "</div></article>"
    );
  }

  function itemHTML(a) {
    return (
      '<article class="article-item">' + meta(a) +
      /* Shown on phones only; a hidden lazy image is never downloaded */
      '<span class="article-item__thumb" aria-hidden="true"><img src="' + esc(url(a.thumb || a.image)) + '" alt="" loading="lazy" decoding="async"' + Site.dims(a.thumb || a.image) + '></span>' +
      '<h3 class="article-item__title"><a href="' + href(a) + '">' + esc(a.title) + "</a></h3>" +
      '<p class="article-item__summary">' + esc(a.summary) + "</p>" +
      icon("arrow-up-right", "icon article-item__arrow") +
      "</article>"
    );
  }

  function cardHTML(a) {
    return (
      '<article class="article-card" data-category="' + esc(a.category) + '">' +
      '<div class="media media--zoom"><img src="' + esc(url(a.thumb || a.image)) + '" alt="" loading="lazy" decoding="async"' + Site.dims(a.thumb || a.image) + '></div>' +
      meta(a) +
      '<h3 class="article-card__title"><a href="' + href(a) + '">' + esc(a.title) + "</a></h3>" +
      '<p class="article-card__summary">' + esc(a.summary) + "</p>" +
      "</article>"
    );
  }

  /* Featured article */
  Site.render("article-featured", function () {
    return featured ? featureHTML(featured) : '<p class="empty-state">Articles will appear here once published.</p>';
  });

  /* Compact list (homepage) */
  Site.render("article-list", function (el) {
    var limit = parseInt(el.getAttribute("data-limit"), 10) || 3;
    var list = articles.filter(function (a) { return a !== featured; }).slice(0, limit);
    return list.map(itemHTML).join("");
  });

  /* Grid with category filters (Insights page) */
  Site.render("article-grid", function (grid) {
    var list = articles.filter(function (a) { return a !== featured; });
    var filterBar = document.querySelector('[data-render="article-filters"]');

    if (filterBar) {
      var cats = [];
      articles.forEach(function (a) {
        if (cats.indexOf(a.category) === -1) cats.push(a.category);
      });
      filterBar.innerHTML = ["All"]
        .concat(cats)
        .map(function (c, i) {
          return '<button type="button" class="chip" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
        })
        .join("");

      filterBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        var value = btn.getAttribute("data-filter");
        Site.$$("[data-filter]", filterBar).forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        /* The featured article participates in filtering too */
        var pool = value === "All" ? list : articles.filter(function (a) { return a.category === value; });
        grid.innerHTML = pool.length ? pool.map(cardHTML).join("") : '<p class="empty-state">No articles in this category yet.</p>';
        var featuredWrap = document.querySelector("[data-featured-wrap]");
        if (featuredWrap) featuredWrap.hidden = value !== "All";
        var status = document.querySelector("[data-filter-status]");
        if (status) status.textContent = pool.length + " article" + (pool.length === 1 ? "" : "s") + " shown";
      });
    }

    return list.length ? list.map(cardHTML).join("") : '<p class="empty-state">More articles will appear here once published.</p>';
  });

  /* ------------------------------------------------------------------------
     Single article page: <body data-article="slug">
     ------------------------------------------------------------------------ */

  var slug = document.body.getAttribute("data-article");
  if (!slug) return;

  var current = articles.filter(function (a) { return a.slug === slug; })[0];

  if (current) {
    Site.$$("[data-article-field]").forEach(function (el) {
      var field = el.getAttribute("data-article-field");
      if (field === "date") {
        el.textContent = formatDate(current.date);
        if (current.date) el.setAttribute("datetime", current.date);
      } else if (field === "image") {
        el.setAttribute("src", url(current.image));
      } else if (field === "sample") {
        el.hidden = !current.sample;
      } else if (current[field]) {
        el.textContent = current[field];
      }
    });
  }

  /* Reading time from the actual body copy (≈ 220 words per minute) */
  var body = document.querySelector("[data-article-body]");
  var readEl = document.querySelector("[data-reading-time]");
  if (body && readEl) {
    var words = (body.textContent || "").trim().split(/\s+/).length;
    readEl.textContent = Math.max(1, Math.round(words / 220)) + " min read";
  }

  /* Related: same category first, then most recent */
  Site.render("article-related", function () {
    var others = articles.filter(function (a) { return a.slug !== slug; });
    others.sort(function (a, b) {
      var sa = current && a.category === current.category ? 0 : 1;
      var sb = current && b.category === current.category ? 0 : 1;
      return sa - sb;
    });
    return others.slice(0, 3).map(cardHTML).join("");
  });
})();
