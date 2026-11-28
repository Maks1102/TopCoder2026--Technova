/**
 * TECHNOVA / navigation.js
 * Мобильное меню, активный раздел и компактная шапка при прокрутке.
 */
(function () {
  "use strict";

  function initMobileMenu() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
  }

  function initDropdown() {
    var dropdowns = document.querySelectorAll(".nav__dropdown");
    if (!dropdowns.length) return;

    document.addEventListener("click", function (event) {
      var summary = event.target.closest(".nav__dropdown > summary");
      var panelLink = event.target.closest(".nav__dropdown-panel a");
      dropdowns.forEach(function (dropdown) {
        if (panelLink) {
          dropdown.open = false;
          return;
        }
        if (summary && dropdown.contains(summary)) return;
        if (!dropdown.contains(event.target)) dropdown.open = false;
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        dropdowns.forEach(function (dropdown) { dropdown.open = false; });
      }
    });
  }

  function markActive() {
    var file = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(
      ".nav__link[href], .nav__dropdown-panel a[href]"
    );

    links.forEach(function (link) {
      var target = link.getAttribute("href").split("#")[0].split("/").pop();
      if (target === file || (file === "" && target === "index.html")) {
        link.setAttribute("aria-current", "page");
        var dropdown = link.closest("details");
        if (dropdown) {
          var summary = dropdown.querySelector("summary");
          if (summary) summary.setAttribute("aria-current", "page");
        }
      }
    });
  }

  function compactHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var update = function () {
      header.classList.toggle("is-compact", window.scrollY > 12);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function init() {
    initMobileMenu();
    initDropdown();
    markActive();
    compactHeader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
