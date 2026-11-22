/**
 * TECHNOVA / search.js
 * Поиск по статьям, направлениям, практическим заданиям и терминам.
 * Индекс — в data/search-index.js.
 */
(function () {
  "use strict";

  var INDEX = Array.isArray(window.TechnovaSearchIndex)
    ? window.TechnovaSearchIndex
    : [];
  var base = document.documentElement.dataset.base || "./";

  var overlay = document.querySelector("[data-search-overlay]");
  var form = document.querySelector("[data-search-form]");
  var input = form && form.querySelector('input[type="search"]');
  var output = document.querySelector("[data-search-output]");

  function normalise(value) {
    return String(value || "").toLocaleLowerCase("ru-RU").trim();
  }

  function search(query, limit) {
    var q = normalise(query);
    if (!q) return [];
    return INDEX.filter(function (item) {
      return normalise(
        item.title + " " + item.description + " " + item.keywords + " " + item.category
      ).includes(q);
    }).slice(0, limit || 12);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function render(items, query) {
    if (!query) {
      output.innerHTML = "";
      return;
    }
    if (!items.length) {
      output.innerHTML = '<p class="search__empty">По запросу «' + escapeHtml(query) +
        '» ничего не найдено. Попробуйте другой запрос.</p>';
      return;
    }
    output.innerHTML = "<ul class=\"search__results\">" + items.map(function (item) {
      return '<li><a href="' + escapeHtml(base + item.url) + '">' +
        '<span class="search__result-category">' + escapeHtml(item.category) + "</span>" +
        '<strong>' + escapeHtml(item.title) + "</strong>" +
        "<span>" + escapeHtml(item.description) + "</span>" +
        "</a></li>";
    }).join("") + "</ul>";
  }

  function open() {
    if (!overlay) return;
    overlay.hidden = false;
    document.body.classList.add("search-open");
    if (input) {
      input.value = "";
      render([], "");
      input.focus();
    }
  }

  function close() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove("search-open");
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-search-toggle]")) {
      event.preventDefault();
      open();
    } else if (event.target.closest("[data-search-close]") ||
               (overlay && event.target === overlay)) {
      close();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && overlay && !overlay.hidden) close();
  });

  if (form) {
    form.addEventListener("submit", function (event) { event.preventDefault(); });
  }
  if (input) {
    input.addEventListener("input", function () {
      var query = input.value.trim();
      render(search(query), query);
    });
  }

  window.TechnovaSearch = {
    search: search,
    render: render,
    open: open,
    close: close,
    get index() { return INDEX; }
  };
})();
