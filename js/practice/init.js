/**
 * TECHNOVA / practice/init.js
 * Монтирует тренажёры в элементы [data-practice="..."].
 * Подключается после всех модулей практикума.
 */
(function () {
  "use strict";

  function run() {
    var practice = window.TechnovaPractice || {};
    var modules = [
      ["binary", practice.binary],
      ["python-quiz", practice.pythonQuiz],
      ["robotics-quiz", practice.roboticsQuiz],
      ["logic", practice.logic],
      ["algorithm", practice.algorithm]
    ];

    modules.forEach(function (item) {
      if (typeof item[1] !== "function") return;
      document.querySelectorAll('[data-practice="' + item[0] + '"]').forEach(function (root) {
        try {
          item[1](root);
        } catch (error) {
          root.textContent = "Не удалось загрузить тренажёр. Обновите страницу.";
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
