/* ==========================================================================
   MAIN — shared helpers, configuration binding and data-driven renderers.
   Loaded on every page (deferred). Exposes a small `window.Site` namespace
   used by the other scripts.
   ========================================================================== */

(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var practice = window.PRACTICE_AREAS || [];
  var profile = window.PROFILE || {};
  var root = document.body.getAttribute("data-root") || "";

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  var ICONS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    linkedin:
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    twitter: '<path d="M4 4l16 16"/><path d="M20 4 4 20"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    landmark: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  };

  function icon(name, cls) {
    return (
      '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Escape, then highlight any [placeholder] text so it is easy to spot */
  function fmt(value) {
    return esc(value)
      .replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>')
      .replace(/@/g, "<wbr>@"); /* lets long email addresses wrap cleanly */
  }

  function isPlaceholder(value) {
    return /\[[^\]]+\]/.test(String(value || ""));
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function url(path) {
    if (!path) return "";
    return /^(https?:|mailto:|tel:|#|\/)/.test(path) ? path : root + path;
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function phNote(label) {
    return cfg.features && cfg.features.showPlaceholderNotes === false
      ? ""
      : '<span class="ph-note">' + esc(label || "Placeholder") + "</span>";
  }

  /* Run a renderer for every element matching [data-render="name"] */
  function render(name, fn) {
    $$('[data-render="' + name + '"]').forEach(function (el) {
      try {
        var html = fn(el);
        if (typeof html === "string") el.innerHTML = html;
      } catch (err) {
        if (window.console) console.warn("[render:" + name + "]", err);
      }
    });
  }

  /* Real pixel sizes, so the browser reserves the right shape */
  var IMAGE_SIZES = {
    "architecture-glass-800.webp": [800, 764],
    "books-pen-1600.webp": [1600, 900],
    "books-pen-800.webp": [800, 450],
    "columns-800.webp": [800, 533],
    "desk-writing-800.webp": [800, 534],
    "library-busts-1600.webp": [1600, 1067],
    "library-busts-800.webp": [800, 533],
    "library-round-1200.webp": [1200, 1680],
    "library-round-800.webp": [800, 1120],
    "pages-1600.webp": [1600, 1067],
    "pages-800.webp": [800, 533],
  };
  /* Practice cards are small: offer a 560px version */
  function cardSrcset(path) {
    if (!/-800\.webp$/.test(path)) return "";
    return ' srcset="' + esc(url(path.replace(/-800\.webp$/, "-560.webp"))) + " 560w, " + esc(url(path)) + ' 800w" sizes="(max-width: 640px) 19rem, 30vw"';
  }
  function dims(path) {
    var s = IMAGE_SIZES[String(path || "").split("/").pop()];
    return s ? ' width="' + s[0] + '" height="' + s[1] + '"' : "";
  }

  window.Site = {
    dims: dims,
    cfg: cfg,
    root: root,
    icon: icon,
    esc: esc,
    fmt: fmt,
    url: url,
    pad: pad,
    $$: $$,
    phNote: phNote,
    render: render,
    isPlaceholder: isPlaceholder,
  };

  var docEl = document.documentElement;

  /* ------------------------------------------------------------------------
     Global switches
     ------------------------------------------------------------------------ */

  if (cfg.features && cfg.features.showPlaceholderNotes === false) {
    docEl.classList.add("hide-placeholder-notes");
  }

  if (cfg.features && cfg.features.showSelectedMatters === false) {
    $$('[data-feature="matters"]').forEach(function (el) {
      el.parentNode.removeChild(el);
    });
  }

  /* ------------------------------------------------------------------------
     Configuration binding
       data-config="advocate.name"        → text content
       data-config-lines="contact.address" → array joined with <br>
       data-config-href="email|phone"      → mailto: / tel: link
     ------------------------------------------------------------------------ */

  var advocate = cfg.advocate || {};
  var contact = cfg.contact || {};

  $$("[data-config]").forEach(function (el) {
    var value = get(cfg, el.getAttribute("data-config"));
    if (value === undefined) return;
    if (value === "") {
      var wrap = el.closest("[data-config-wrap]");
      (wrap || el).hidden = true;
      return;
    }
    el.innerHTML = fmt(value);
  });

  $$("[data-config-lines]").forEach(function (el) {
    var value = get(cfg, el.getAttribute("data-config-lines"));
    if (!Array.isArray(value)) return;
    el.innerHTML = value.map(fmt).join("<br>");
  });

  $$("[data-config-href]").forEach(function (el) {
    var type = el.getAttribute("data-config-href");
    var value = type === "email" ? contact.email : contact.phone;
    if (!value || isPlaceholder(value)) {
      /* Placeholder contact details link to the contact page instead */
      el.setAttribute("href", url("contact.html"));
      return;
    }
    el.setAttribute("href", type === "email" ? "mailto:" + value : "tel:" + value.replace(/[^\d+]/g, ""));
  });

  if (advocate.logo) {
    $$(".brand__mark").forEach(function (el) {
      el.classList.add("brand__mark--logo");
      el.innerHTML = '<img src="' + esc(url(advocate.logo)) + '" alt="" width="240" height="240">';
    });
  }

  if (advocate.name && advocate.name !== "Advocate Name") {
    document.title = document.title.replace(/Advocate Name/g, advocate.name);
  }

  $$("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Social links — only rendered when a URL is configured */
  render("social", function () {
    var social = cfg.social || {};
    var out = "";
    if (social.linkedin) out += '<a href="' + esc(social.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn profile">' + icon("linkedin") + "</a>";
    if (social.twitter) out += '<a href="' + esc(social.twitter) + '" target="_blank" rel="noopener" aria-label="X / Twitter profile">' + icon("twitter") + "</a>";
    return out;
  });

  /* ------------------------------------------------------------------------
     Practice areas
     ------------------------------------------------------------------------ */

  render("practice-list", function (el) {
    var limit = parseInt(el.getAttribute("data-limit"), 10) || practice.length;
    return practice
      .slice(0, limit)
      .map(function (area, i) {
        return (
          "<li>" +
          '<a class="practice-row" href="' + url("practice-areas.html#" + area.slug) + '">' +
          '<span class="practice-row__num">' + pad(i + 1) + "</span>" +
          '<h3 class="practice-row__title">' + esc(area.title) + "</h3>" +
          '<p class="practice-row__desc">' + esc(area.short) + "</p>" +
          '<span class="practice-row__arrow" aria-hidden="true">' + icon("arrow-up-right") + "</span>" +
          "</a></li>"
        );
      })
      .join("");
  });

  render("practice-cards", function () {
    return practice
      .map(function (area, i) {
        return (
          '<a class="practice-card" href="' + url("practice-areas.html#" + area.slug) + '">' +
          (area.image
            ? '<span class="practice-card__media" aria-hidden="true"><img src="' + esc(url(area.image)) + '"' + cardSrcset(area.image) + dims(area.image) + ' alt="" loading="lazy" decoding="async"></span>'
            : "") +
          '<span class="practice-card__top">' +
          '<span class="practice-card__icon">' + icon(area.icon || "file-text") + "</span>" +
          "</span>" +
          '<h3 class="practice-card__title">' + esc(area.title) + "</h3>" +
          '<p class="practice-card__text">' + esc(area.short) + "</p>" +
          '<span class="practice-card__link">Learn more' + icon("arrow-right") + "</span>" +
          "</a>"
        );
      })
      .join("");
  });

  render("practice-index", function () {
    return practice
      .map(function (area) {
        return '<li><a class="pa-chip" href="#' + esc(area.slug) + '">' + icon(area.icon || "file-text") + "<span>" + esc(area.title) + "</span></a></li>";
      })
      .join("");
  });

  /* Pair an "-800.webp" image with its "-1600.webp" sibling when one exists */
  function srcset(path) {
    if (!/-800\.webp$/.test(path)) return "";
    return ' srcset="' + esc(url(path)) + " 800w, " + esc(url(path.replace(/-800\.webp$/, "-1600.webp"))) + ' 1600w"';
  }

  /* Practice areas page: photo on one side, content on the other, alternating */
  render("practice-detail", function () {
    return practice
      .map(function (area) {
        var issues = (area.issues || [])
          .map(function (item) {
            return "<li>" + icon("check") + "<span>" + esc(item) + "</span></li>";
          })
          .join("");
        return (
          '<article class="pa-item" id="' + esc(area.slug) + '" data-reveal>' +
          (area.image
            ? '<figure class="pa-item__media"><div class="media media--zoom"><img src="' + esc(url(area.image)) + '"' + srcset(area.image) + ' sizes="(max-width: 1024px) 92vw, 40vw" alt="" loading="lazy" decoding="async"' + dims(area.image) + '></div></figure>'
            : "") +
          '<div class="pa-item__content">' +
          '<header class="pa-item__head">' +
          '<span class="pa-item__icon">' + icon(area.icon || "file-text") + "</span>" +
          '<h2 class="pa-item__title">' + esc(area.title) + "</h2>" +
          "</header>" +
          (area.placeholder ? phNote("Placeholder — to be confirmed") : "") +
          '<p class="pa-item__overview">' + esc(area.overview) + "</p>" +
          '<h3 class="pa-item__label">Typical matters</h3>' +
          '<ul class="checklist pa-item__matters" role="list">' + issues + "</ul>" +
          '<aside class="pa-item__advice"><h3 class="pa-item__label">Worth knowing</h3><p>' + esc(area.advisory) + "</p></aside>" +
          '<a class="link-arrow pa-item__cta" href="' + url("contact.html?area=" + area.slug + "#enquiry") + '">Discuss a ' + esc(area.title.toLowerCase()) + " matter " + icon("arrow-right") + "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  });

  render("practice-options", function (el) {
    var current = new URLSearchParams(window.location.search).get("area");
    var options = '<option value="">Select an area</option>';
    practice.forEach(function (area) {
      options += '<option value="' + esc(area.title) + '"' + (area.slug === current ? " selected" : "") + ">" + esc(area.title) + "</option>";
    });
    options += '<option value="Other / not sure">Other / not sure</option>';
    return options;
  });

  render("footer-practice", function () {
    return practice
      .slice(0, 6)
      .map(function (area) {
        return '<li><a href="' + url("practice-areas.html#" + area.slug) + '">' + esc(area.title) + "</a></li>";
      })
      .concat('<li><a href="' + url("practice-areas.html") + '">All practice areas</a></li>')
      .join("");
  });

  /* ------------------------------------------------------------------------
     Profile renderers
     ------------------------------------------------------------------------ */

  function hideIfEmpty(el, list) {
    if (!list || !list.length) {
      var wrap = el.closest("[data-hide-empty]");
      (wrap || el).hidden = true;
      return true;
    }
    return false;
  }

  render("timeline", function (el) {
    var items = profile.timeline || [];
    if (hideIfEmpty(el, items)) return;
    return (
      '<div class="timeline__rail" aria-hidden="true"><span class="timeline__progress"></span></div>' +
      '<ol class="timeline__list" role="list">' +
      items
        .map(function (item) {
          /* Unconfirmed [Year] values are left out until the real year is added */
          var hasYear = item.year && !isPlaceholder(item.year);
          return (
            '<li class="timeline__item' + (hasYear ? "" : " timeline__item--no-year") + '">' +
            (hasYear ? '<span class="timeline__year">' + fmt(item.year) + "</span>" : "") +
            '<div class="timeline__body">' +
            (item.tag ? '<span class="timeline__tag">' + esc(item.tag) + "</span>" : "") +
            '<h3 class="timeline__title">' + fmt(item.title) + "</h3>" +
            '<p class="timeline__text">' + fmt(item.text) + "</p></div>" +
            "</li>"
          );
        })
        .join("") +
      "</ol>"
    );
  });

  /* "LL.B., Campus Law Centre…" → lead + detail, so phones can stack the two */
  function factLine(value) {
    var i = String(value).indexOf(", ");
    if (i < 0) return '<span class="fact-line"><span class="fact-line__lead">' + fmt(value) + "</span></span>";
    return (
      '<span class="fact-line"><span class="fact-line__lead">' + fmt(value.slice(0, i)) + "</span>" +
      '<span class="fact-line__sep">, </span><span class="fact-line__detail">' + fmt(value.slice(i + 2)) + "</span></span>"
    );
  }

  render("facts", function (el) {
    var key = el.getAttribute("data-source") || "facts";
    var items = profile[key] || [];
    if (hideIfEmpty(el, items)) return;
    return items
      .map(function (f) {
        return '<div class="facts__row"><dt>' + esc(f.label) + "</dt><dd>" + [].concat(f.value).map(factLine).join("") + "</dd></div>"; /* an array = one line each */
      })
      .join("");
  });

  render("figures", function (el) {
    var items = profile.figures || [];
    if (hideIfEmpty(el, items)) return;
    return items
      .map(function (f) {
        return (
          '<div class="figure-stat"><span class="figure-stat__value">' + esc(f.value) + "</span>" +
          '<span class="figure-stat__label">' + esc(f.label) + "</span>" +
          (f.note ? '<span class="figure-stat__note">' + fmt(f.note) + "</span>" : "") +
          "</div>"
        );
      })
      .join("");
  });

  function ledger(rows, cols) {
    return (
      '<div class="ledger__head" aria-hidden="true">' +
      cols.map(function (c) { return "<span>" + esc(c.label) + "</span>"; }).join("") +
      "</div>" +
      rows
        .map(function (row) {
          return (
            '<div class="ledger__row" role="listitem">' +
            cols
              .map(function (c, i) {
                var cls = i === 0 ? c.primaryClass || "ledger__primary" : c.className || "ledger__text";
                return '<div><span class="ledger__cell-label">' + esc(c.label) + '</span><div class="' + cls + '">' + fmt(row[c.key]) + "</div></div>";
              })
              .join("") +
            "</div>"
          );
        })
        .join("")
    );
  }

  /* Credential cards — shared by education and memberships.
     Unconfirmed [placeholder] values are shown as a quiet "to be confirmed"
     marker, or left out entirely when showPlaceholderNotes is false.
     A lone card, or one marked wide: true, spans the full row. */
  function credentialCards(items, opts) {
    var showPending = !(cfg.features && cfg.features.showPlaceholderNotes === false);
    var yearPrefix = opts.yearPrefix ? opts.yearPrefix + " " : "";

    return items
      .map(function (item, i) {
        var year = "";
        if (item.year && !isPlaceholder(item.year)) {
          year = '<span class="credential__year">' + esc(yearPrefix + item.year) + "</span>";
        }
        /* Unconfirmed years are not shown at all */

        var institution = isPlaceholder(item.institution)
          ? showPending
            ? '<span class="credential__pending">' + esc(opts.pendingInstitution || "To be confirmed") + "</span>"
            : ""
          : esc(item.institution || "");

        var cls = "credential" +
          (item.featured ? " credential--featured" : "") +
          (item.wide || items.length === 1 ? " credential--wide" : "");

        return (
          '<li class="' + cls + '">' +
          '<div class="credential__top">' +
          '<span class="credential__meta">' +
          '<span class="credential__level">' + esc(item.level || "") + "</span></span>" +
          year +
          "</div>" +
          '<div class="credential__main">' +
          '<h3 class="credential__title">' + esc(item.title) + "</h3>" +
          (item.degree ? '<p class="credential__degree">' + esc(item.degree) + "</p>" : "") +
          (item.focus ? '<p class="credential__focus"><span>' + esc(opts.focusLabel || "in") + "</span> " + esc(item.focus) + "</p>" : "") +
          "</div>" +
          (institution
            ? '<div class="credential__inst">' + icon(opts.icon || "landmark", "icon credential__icon") +
              "<p><span class=\"credential__school\">" + institution + "</span>" +
              (item.university ? '<span class="credential__uni">' + esc(item.university) + "</span>" : "") +
              "</p></div>"
            : "") +
          "</li>"
        );
      })
      .join("");
  }

  render("education", function (el) {
    var items = profile.education || [];
    if (hideIfEmpty(el, items)) return;
    return credentialCards(items, { pendingInstitution: "Institution to be confirmed" });
  });

  render("memberships", function (el) {
    var items = profile.memberships || [];
    if (hideIfEmpty(el, items)) return;
    return credentialCards(items, {
      yearPrefix: "Since",
      pendingYear: "Since · TBC",
      focusLabel: "as",
      icon: "shield",
    });
  });

  render("publications", function (el) {
    var items = profile.publications || [];
    if (hideIfEmpty(el, items)) return;
    el.setAttribute("role", "list");
    return ledger(items, [
      { key: "title", label: "Title" },
      { key: "venue", label: "Published / presented at" },
      { key: "year", label: "Year", className: "ledger__tag" },
    ]);
  });

  render("matters", function (el) {
    var items = profile.matters || [];
    if (hideIfEmpty(el, items)) return;
    el.setAttribute("role", "list");
    return ledger(items, [
      { key: "category", label: "Matter category", primaryClass: "ledger__tag" },
      { key: "issue", label: "Legal issue", className: "ledger__primary" },
      { key: "involvement", label: "Professional involvement" },
    ]);
  });

  /* ------------------------------------------------------------------------
     Contact details & map (contact page)
     ------------------------------------------------------------------------ */

  var mapWrap = document.querySelector("[data-map]");
  if (mapWrap && contact.mapEmbedUrl) {
    var frame = document.createElement("iframe");
    frame.src = contact.mapEmbedUrl;
    frame.title = "Office location map";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.setAttribute("allowfullscreen", "");
    mapWrap.querySelector("[data-map-frame]").appendChild(frame);
    mapWrap.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Structured data — only when explicitly enabled with verified details
     ------------------------------------------------------------------------ */

  var sd = cfg.seo && cfg.seo.structuredData;
  if (sd && sd.enabled && advocate.name && !isPlaceholder(advocate.name) && advocate.name !== "Advocate Name") {
    var data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: advocate.name,
      jobTitle: sd.jobTitle,
      url: cfg.seo.siteUrl,
    };
    if (contact.email && !isPlaceholder(contact.email)) data.email = contact.email;
    if (contact.phone && !isPlaceholder(contact.phone)) data.telephone = contact.phone;
    if (sd.areaServed && !isPlaceholder(sd.areaServed)) data.areaServed = sd.areaServed;
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------------
     Bar Council of India disclaimer.
     Shown when the site is opened (each new browser session) and again on
     every page reload. Moving between pages after agreeing does not show it
     again. "Decline & Exit" leaves the website.
     ------------------------------------------------------------------------ */

  (function barCouncilNotice() {
    /* The inline script in <head> raises a dark curtain before first paint */
    function dropCurtain() { docEl.classList.remove("bci-pending"); }
    if (!cfg.features || !cfg.features.barCouncilDisclaimer) { dropCurtain(); return; }
    var KEY = "bci-disclaimer-accepted";

    /* Earlier versions remembered the choice forever; clear that flag */
    try { localStorage.removeItem(KEY); } catch (e) {}

    function isReload() {
      try {
        var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
        if (nav) return nav.type === "reload";
        return !!(performance.navigation && performance.navigation.type === 1);
      } catch (e) { return false; }
    }
    function acceptedThisSession() {
      try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; }
    }
    function remember() {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    }
    if (acceptedThisSession() && !isReload()) { dropCurtain(); return; }

    var name = "Mr. " + esc(advocate.name || "the advocate");
    var mark = advocate.logo
      ? '<img class="bci__logo-img" src="' + esc(url(advocate.logo)) + '" alt="" width="240" height="240">'
      : '<span class="bci__monogram" aria-hidden="true">' + esc(advocate.initials || "") + "</span>";
    var points = [
      "You are seeking information about " + name + " of your own accord, and there has been no advertisement, solicitation, invitation or inducement of any kind by " + name + " or anyone on his behalf.",
      "The information on this website is provided at your request and for general information only. It is not legal advice and should not be relied upon as such.",
      "Using this website, or contacting " + name + " through it, does not by itself create an advocate&ndash;client relationship.",
      name + " is not liable for the consequences of any action taken in reliance on the material on this website. All content on this website is his intellectual property.",
    ];

    var dialog = document.createElement("div");
    dialog.className = "bci";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "bci-title");
    dialog.setAttribute("aria-describedby", "bci-text");
    dialog.innerHTML =
      '<div class="bci__panel">' +
      '<span class="bci__corner bci__corner--tl" aria-hidden="true"></span>' +
      '<span class="bci__corner bci__corner--tr" aria-hidden="true"></span>' +
      '<span class="bci__corner bci__corner--bl" aria-hidden="true"></span>' +
      '<span class="bci__corner bci__corner--br" aria-hidden="true"></span>' +
      '<div class="bci__body">' +
      '<div class="bci__head">' +
      '<div class="bci__brand">' + mark +
      '<span class="bci__practice">' + esc(advocate.practiceName || advocate.name || "") + "</span></div>" +
      '<p class="bci__eyebrow">As per the Bar Council of India Rules</p>' +
      '<h2 class="bci__title" id="bci-title">Disclaimer</h2>' +
      '<span class="bci__rule" aria-hidden="true"><span></span></span>' +
      "</div>" +
      '<div class="bci__text" id="bci-text">' +
      '<p class="bci__lead">The Bar Council of India does not permit advocates to advertise or solicit work in any form or manner. By clicking <strong>&ldquo;I Agree&rdquo;</strong>, you acknowledge and confirm that:</p>' +
      '<ol class="bci__list">' +
      points.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
      "</ol>" +
      "</div>" +
      "</div>" +
      '<div class="bci__actions">' +
      '<button type="button" class="btn btn--gold bci__agree" data-bci-agree>I Agree ' + icon("arrow-right", "icon btn__icon") + "</button>" +
      '<button type="button" class="btn btn--outline-light bci__decline" data-bci-decline>Decline &amp; Exit</button>' +
      "</div>" +
      "</div>";
    document.body.appendChild(dialog);

    var outside = $$("body > header, body > main, body > footer, .mobile-menu, .skip-link");
    outside.forEach(function (el) { el.setAttribute("inert", ""); });
    docEl.classList.add("bci-open");

    /* Wait a frame so the entrance transition runs */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { dialog.classList.add("is-visible"); dropCurtain(); });
    });

    var agree = dialog.querySelector("[data-bci-agree]");
    var decline = dialog.querySelector("[data-bci-decline]");
    var controls = [agree, decline];
    setTimeout(function () { agree.focus({ preventScroll: true }); }, 60);

    /* Keep keyboard focus inside the dialog until the visitor chooses */
    dialog.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      var i = controls.indexOf(document.activeElement);
      var next = e.shiftKey ? (i <= 0 ? controls.length - 1 : i - 1) : (i + 1) % controls.length;
      controls[next].focus();
    });

    agree.addEventListener("click", function () {
      remember();
      outside.forEach(function (el) { el.removeAttribute("inert"); });
      dialog.classList.remove("is-visible");
      dialog.classList.add("is-leaving");
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        docEl.classList.remove("bci-open");
        if (dialog.parentNode) dialog.parentNode.removeChild(dialog);
      }
      dialog.addEventListener("transitionend", function (e) { if (e.target === dialog) finish(); });
      setTimeout(finish, 700);
    });

    decline.addEventListener("click", function () {
      window.location.href = "https://www.google.com";
    });
  })();

  /* ------------------------------------------------------------------------
     Sticky index (practice areas, policy pages) — highlights the section
     currently in view
     ------------------------------------------------------------------------ */

  $$("[data-toc]").forEach(function (toc) {
    var links = $$('a[href^="#"]', toc);
    var targets = links
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            var active = a.getAttribute("href") === "#" + entry.target.id;
            a.classList.toggle("is-active", active);
            if (active) a.setAttribute("aria-current", "location");
            else a.removeAttribute("aria-current");
            /* Keep the current tab in view when the index scrolls sideways */
            var strip = active && a.closest(".pa-index__list");
            if (strip && strip.scrollWidth > strip.clientWidth) {
              strip.scrollTo({ left: strip.scrollLeft + a.getBoundingClientRect().left - 24, behavior: "smooth" });
            }
          });
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    targets.forEach(function (t) { observer.observe(t); });
  });

  /* ------------------------------------------------------------------------
     Practice areas on phones: the swipe row advances by itself. It waits
     while touched, focused, off screen or in a hidden tab, and
     does not run for visitors who prefer reduced motion.
     ------------------------------------------------------------------------ */

  (function practiceCarousel() {
    var row = document.querySelector('[data-render="practice-cards"]');
    if (!row || row.children.length < 2) return;
    if (!window.matchMedia("(max-width: 640px)").matches || !("IntersectionObserver" in window)) return;

    var DELAY = 3500;
    var cards = Array.prototype.slice.call(row.children);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var visible = false;
    var held = false;
    var timer = 0;

    function step() { return cards[1].offsetLeft - cards[0].offsetLeft; }
    function current() {
      var atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      return atEnd ? cards.length - 1 : Math.min(cards.length - 1, Math.round(row.scrollLeft / step()));
    }
    function schedule(delay) {
      clearTimeout(timer);
      if (!visible || held || document.hidden) return;
      timer = setTimeout(function () {
        var next = (current() + 1) % cards.length;
        row.scrollTo({ left: next * step(), behavior: "smooth" });
        schedule();
      }, delay || DELAY);
    }
    row.addEventListener("touchstart", function () { held = true; clearTimeout(timer); }, { passive: true });
    ["touchend", "touchcancel"].forEach(function (type) {
      row.addEventListener(type, function () { held = false; schedule(DELAY * 1.6); }, { passive: true });
    });
    row.addEventListener("focusin", function () { held = true; clearTimeout(timer); });
    row.addEventListener("focusout", function () { held = false; schedule(); });
    document.addEventListener("visibilitychange", function () { schedule(); });
    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      schedule();
    }, { threshold: 0.5 }).observe(row);

  })();
})();
