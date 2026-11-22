/**
 * TECHNOVA / reveal.js
 * Появление элементов при прокрутке. При отсутствии IntersectionObserver
 * класс .js-reveal не добавляется, и весь контент остаётся видимым.
 */
(function () {
  "use strict";

  if (!("IntersectionObserver" in window)) return;

  var root = document.documentElement;
  root.classList.add("js-reveal");

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -48px 0px" });

  function init() {
    document.querySelectorAll(".reveal").forEach(function (element) {
      observer.observe(element);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.TechnovaReveal = { observer: observer, init: init };
})();
