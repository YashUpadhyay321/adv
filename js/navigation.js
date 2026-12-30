/* ==========================================================================
   NAVIGATION — sticky header states and the accessible mobile menu.
   ========================================================================== */

(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var docEl = document.documentElement;

  /* ------------------------------------------------------------------------
     Header: transparent at the top, solid once the page has scrolled.
     ------------------------------------------------------------------------ */

  if (header) {
    var ticking = false;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */

  if (!toggle || !menu) return;

  var label = toggle.querySelector(".menu-toggle__label");
  var outside = Array.prototype.slice.call(document.querySelectorAll("main, footer"));
  var lastFocus = null;

  function focusables() {
    return [toggle].concat(
      Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])'))
    );
  }

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (label) label.textContent = open ? "Close" : "Menu";
    menu.classList.toggle("is-open", open);
    docEl.classList.toggle("menu-is-open", open);
    outside.forEach(function (el) {
      if (open) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });

    if (open) {
      lastFocus = document.activeElement;
      var first = menu.querySelector("a[href]");
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 350);
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a[href]")) setOpen(false);
  });

  /* A tap on the dimmed page beside the panel closes the menu */
  document.addEventListener("click", function (e) {
    if (!menu.classList.contains("is-open")) return;
    if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (!menu.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      setOpen(false);
      toggle.focus();
      return;
    }

    if (e.key === "Tab") {
      var items = focusables();
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* Close the menu if the viewport grows to desktop size */
  var desktop = window.matchMedia("(min-width: 1101px)");
  function onChange(mq) {
    if (mq.matches && menu.classList.contains("is-open")) setOpen(false);
  }
  if (desktop.addEventListener) desktop.addEventListener("change", onChange);
  else if (desktop.addListener) desktop.addListener(onChange);
})();
