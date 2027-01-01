/* ==========================================================================
   ANIMATIONS — GSAP + ScrollTrigger, applied progressively and quietly.

   Scroll reveals only move content a few pixels into place; they never hide
   it, so the page reads completely in screenshots, previews and print.
   Only the hero entrance starts from a hidden state, and a safety timeout
   in each page <head> reveals it if this script never runs.
   ========================================================================== */

(function () {
  "use strict";

  var docEl = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;

  if (reduce || !gsap || !ScrollTrigger) {
    docEl.classList.remove("anim-ready");
    window.__anim = true;
    return;
  }

  window.__anim = true;
  docEl.classList.add("anim-ready");
  gsap.registerPlugin(ScrollTrigger);

  var EASE = "power3.out";
  /* Phones: one short slide per element, no staggering or image zooms */
  var phone = window.matchMedia("(max-width: 640px)").matches;
  var $$ = function (sel, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(sel));
  };

  /* ------------------------------------------------------------------------
     1. Hero entrance (runs once on load)
     ------------------------------------------------------------------------ */

  var heroLines = $$("[data-hero-line] > span");
  var heroFades = $$("[data-hero-fade]");
  var heroImage = document.querySelector("[data-hero-image]");
  var tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.1 });

  /* Phones show the photograph at once: fading it in delays the largest paint */
  if (heroImage && !phone) {
    tl.fromTo(heroImage, { opacity: 0 }, { opacity: 1, duration: 1.1 }, 0);
    var heroImg = heroImage.querySelector("img");
    if (heroImg && !phone) tl.fromTo(heroImg, { scale: 1.06 }, { scale: 1, duration: 1.6, clearProps: "transform" }, 0);
  }

  if (heroLines.length) {
    /* Keep the final position: the CSS start state would otherwise hide the lines again */
    tl.fromTo(heroLines, { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 1, stagger: 0.1 }, 0.15);
  }

  if (heroFades.length) {
    tl.fromTo(heroFades, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, clearProps: "transform" }, 0.35);
  }

  /* ------------------------------------------------------------------------
     2. Scroll reveals — a short slide, content always visible
     ------------------------------------------------------------------------ */

  function slideIn(targets, trigger, stagger) {
    gsap.fromTo(
      targets,
      { y: phone ? 12 : 22 },
      {
        y: 0,
        duration: phone ? 0.6 : 0.9,
        ease: EASE,
        stagger: phone ? 0 : stagger || 0,
        clearProps: "transform",
        scrollTrigger: { trigger: trigger, start: "top 92%", once: true },
      }
    );
  }

  $$("[data-reveal]").forEach(function (el) {
    slideIn(el, el);
  });

  $$("[data-reveal-stagger]").forEach(function (group) {
    if (group.children.length) slideIn(group.children, group, 0.06);
  });

  if (!phone) $$("[data-reveal-image]").forEach(function (el) {
    var img = el.querySelector("img");
    if (!img) return;
    gsap.fromTo(
      img,
      { scale: 1.06 },
      { scale: 1, duration: 1.4, ease: EASE, clearProps: "transform", scrollTrigger: { trigger: el, start: "top 92%", once: true } }
    );
  });

  /* ------------------------------------------------------------------------
     3. Timeline — the rail draws as you scroll and markers fill in
     ------------------------------------------------------------------------ */

  $$(".timeline").forEach(function (timeline) {
    var progress = timeline.querySelector(".timeline__progress");
    if (progress) {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
        }
      );
    }
    $$(".timeline__item", timeline).forEach(function (item) {
      ScrollTrigger.create({
        trigger: item,
        start: "top 70%",
        onEnter: function () { item.classList.add("is-active"); },
        onLeaveBack: function () { item.classList.remove("is-active"); },
      });
    });
  });

  /* Keep trigger positions accurate once fonts and images settle */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
