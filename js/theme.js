/**
 * TECHNOVA / theme.js
 * Переключение светлой и тёмной темы с сохранением выбора.
 * Первичная установка темы выполняется inline-скриптом в <head>
 * во избежание мигания содержимого (FOUC); здесь — только кнопки.
 */
(function (global) {
  "use strict";

  var KEY = "theme";
  var root = document.documentElement;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncButtons() {
    var isDark = current() === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
      );
    });
  }

  function setTheme(value) {
    root.setAttribute("data-theme", value);
    if (global.TechnovaStorage) global.TechnovaStorage.set(KEY, value);
    syncButtons();
    document.dispatchEvent(
      new CustomEvent("technova:themechange", { detail: { theme: value } })
    );
  }

  function toggle() {
    setTheme(current() === "dark" ? "light" : "dark");
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-theme-toggle]");
    if (button) {
      event.preventDefault();
      toggle();
    }
  });

  syncButtons();

  global.TechnovaTheme = {
    get: current,
    set: setTheme,
    toggle: toggle
  };
})(window);
