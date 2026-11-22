/**
 * TECHNOVA / app.js
 * Точка входа: инициализация модулей страницы.
 * Порядок загрузки скриптов в HTML важнее порядка вызовов здесь.
 */
(function () {
  "use strict";

  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }

  ready(function () {
    // Кнопки копирования кода
    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-copy-code]");
      if (!button) return;

      var block = button.closest(".code-block");
      var code = block && block.querySelector("code, pre");
      if (!code) return;

      var text = code.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          button.textContent = "Скопировано";
          setTimeout(function () { button.textContent = "Копировать"; }, 1600);
        });
      }
    });
  });

  window.TechnovaApp = { ready: ready };
})();
