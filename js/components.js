/**
 * TECHNOVA / components.js
 * Переиспользуемые компоненты шапки и подвала.
 * Подключаются в контейнеры [data-component="header|footer"].
 * Базовый путь берётся из <html data-base="..."> ("./" или "../").
 */
(function () {
  "use strict";

  var base = document.documentElement.dataset.base || "./";
  var href = function (path) { return base + path; };

  var navLink = function (file, label) {
    return '<a class="nav__link" href="' + href(file) + '">' + label + "</a>";
  };

  var header =
    '<header class="site-header" id="site-header">' +
    '<div class="container header__inner">' +
      '<a class="logo" href="' + href("index.html") + '" aria-label="TECHNOVA — на главную">' +
        '<img src="' + href("assets/icons/logo.svg") + '" alt="" width="36" height="36">' +
        '<span class="logo__text">TECHNOVA</span>' +
      "</a>" +

      '<button class="icon-button nav-toggle" type="button" data-nav-toggle ' +
        'aria-expanded="false" aria-controls="primary-nav" aria-label="Открыть меню">' +
        "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" " +
          "stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\">" +
          '<path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button>" +

      '<nav class="nav" id="primary-nav" aria-label="Основная навигация">' +
        navLink("index.html", "Главная") +
        '<details class="nav__item nav__dropdown">' +
          '<summary class="nav__link">Направления</summary>' +
          '<div class="nav__dropdown-panel">' +
            '<a href="' + href("programming.html") + '">Программирование</a>' +
            '<a href="' + href("robotics.html") + '">Робототехника</a>' +
            '<a href="' + href("ai.html") + '">Искусственный интеллект</a>' +
            '<a href="' + href("mathematics.html") + '">Математика</a>' +
          "</div>" +
        "</details>" +
        navLink("practice.html", "Практикум") +
        '<a class="nav__link" href="' + href("index.html") + '#library">Библиотека</a>' +
        navLink("about.html", "О проекте") +
      "</nav>" +

      '<div class="nav__actions">' +
        '<button class="icon-button theme-toggle" type="button" data-theme-toggle ' +
          'aria-pressed="false" aria-label="Включить тёмную тему">' +
          '<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" ' +
            'stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
            '<circle cx="12" cy="12" r="4"/>' +
            '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41' +
              'M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
          "</svg>" +
          '<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" ' +
            'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
            'stroke-linejoin="round">' +
            '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>' +
          "</svg>" +
        "</button>" +
      "</div>" +
    "</div>" +
    "</header>";

  var footer =
    '<footer class="site-footer">' +
    '<div class="container">' +
      '<div class="footer__grid">' +
        '<div class="footer__brand">' +
          '<a class="logo" href="' + href("index.html") + '" aria-label="TECHNOVA — на главную">' +
            '<img src="' + href("assets/icons/logo.svg") + '" alt="" width="36" height="36">' +
            '<span class="logo__text">TECHNOVA</span>' +
          "</a>" +
          "<p>Образовательная лаборатория для подростков, которые хотят понять " +
            "цифровой мир и создавать собственные технологические проекты.</p>" +
        "</div>" +
        '<div>' +
          '<h2 class="footer__title">Навигация</h2>' +
          '<ul class="footer__list">' +
            '<li><a href="' + href("index.html") + '">Главная</a></li>' +
            '<li><a href="' + href("practice.html") + '">Практикум</a></li>' +
            '<li><a href="' + href("index.html") + '#library">Библиотека</a></li>' +
            '<li><a href="' + href("about.html") + '">О проекте</a></li>' +
          "</ul>" +
        "</div>" +
        '<div>' +
          '<h2 class="footer__title">Направления</h2>' +
          '<ul class="footer__list">' +
            '<li><a href="' + href("programming.html") + '">Программирование</a></li>' +
            '<li><a href="' + href("robotics.html") + '">Робототехника</a></li>' +
            '<li><a href="' + href("ai.html") + '">Искусственный интеллект</a></li>' +
            '<li><a href="' + href("mathematics.html") + '">Математика</a></li>' +
          "</ul>" +
        "</div>" +
        '<div>' +
          '<h2 class="footer__title">Проект</h2>' +
          '<ul class="footer__list">' +
            "<li>Аудитория: 13–17 лет</li>" +
            "<li>Номинация: образовательный портал</li>" +
            "<li>Технологии: HTML, CSS, JavaScript</li>" +
          "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="footer__bottom">' +
        "<span>© TECHNOVA, 2026</span>" +
        "<span>Создано для учащихся 13–17 лет</span>" +
      "</div>" +
    "</div>" +
    "</footer>";

  function mount(name, markup) {
    document.querySelectorAll('[data-component="' + name + '"]').forEach(function (el) {
      el.insertAdjacentHTML("beforebegin", markup);
      el.remove();
    });
  }

  mount("header", header);
  mount("footer", footer);

  document.dispatchEvent(new CustomEvent("technova:components", {
    detail: { base: base }
  }));
})();
