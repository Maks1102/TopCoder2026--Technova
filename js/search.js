/**
 * TECHNOVA / search.js
 * Поиск по сайту. Индекс наполняется реальными разделами и материалами
 * по мере реализации страниц (данные — в data/search-index.js).
 */
(function () {
  "use strict";

  var INDEX = Array.isArray(window.TechnovaSearchIndex)
    ? window.TechnovaSearchIndex
    : [];

  var base = document.documentElement.dataset.base || "./";

  function normalise(text) {
    return String(text || "").toLocaleLowerCase("ru-RU").trim();
  }

  function search(query, limit) {
    var q = normalise(query);
    if (!q) return [];

    return INDEX.filter(function (item) {
      return normalise(item.title + " " + item.description + " " + item.keywords)
        .includes(q);
    }).slice(0, limit || 10);
  }

  function renderResults(items, query) {
    if (!query) return "";
    if (!items.length) {
      return '<p class="search__empty">По запросу «' + query +
        '» ничего не найдено. Попробуйте другой запрос.</p>';
    }

    return '<ul class="search__results">' + items.map(function (item) {
      return '<li><a href="' + base + item.url + '">' +
        '<strong>' + item.title + "</strong>" +
        "<span>" + item.description + "</span>" +
        '<small>' + item.category + "</small>" +
        "</a></li>";
    }).join("") + "</ul>";
  }

  var api = { search: search, render: renderResults, get index() { return INDEX; } };
  window.TechnovaSearch = api;

  document.addEventListener("technova:components", function () {
    var form = document.querySelector("[data-search-form]");
    if (!form) return;

    var input = form.querySelector('input[type="search"]');
    var output = form.querySelector("[data-search-output]");

    form.addEventListener("submit", function (event) { event.preventDefault(); });
    input.addEventListener("input", function () {
      var query = input.value.trim();
      output.innerHTML = renderResults(search(query), query);
    });
  });
})();
