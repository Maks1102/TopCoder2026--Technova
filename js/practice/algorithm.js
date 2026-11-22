/**
 * TECHNOVA / practice/algorithm.js
 * Задание «Найди ошибку в алгоритме»: код, варианты ответа, подсказка и разбор.
 * Точка монтирования: [data-practice="algorithm"].
 */
(function () {
  "use strict";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  window.TechnovaPractice = window.TechnovaPractice || {};

  window.TechnovaPractice.algorithm = function (root) {
    if (!root) return;

    var tasks = (window.TechnovaTasks && window.TechnovaTasks.debug) || [];
    var storageKey = "practice:algorithm";
    var index = 0;
    var score = 0;

    function saved() {
      return window.TechnovaStorage
        ? window.TechnovaStorage.get(storageKey, { best: 0, attempts: 0 })
        : { best: 0, attempts: 0 };
    }

    function save() {
      if (!window.TechnovaStorage) return;
      var data = saved();
      window.TechnovaStorage.set(storageKey, {
        best: Math.max(data.best || 0, score),
        attempts: (data.attempts || 0) + 1,
        total: tasks.length,
        updated: Date.now()
      });
    }

    function finalScreen() {
      root.innerHTML = "";
      var box = el("div", "quiz__final");
      box.appendChild(el("p", "eyebrow", "Результат"));
      box.appendChild(el("h3", "", score + " из " + tasks.length));
      box.appendChild(el("p", "", score >= tasks.length - 1
        ? "Ты почти безошибочно находишь проблемы в коде!"
        : "Полезно перечитать разделы об условиях и циклах."));
      box.appendChild(el("p", "quiz__best", "Лучший результат: " + Math.max(saved().best || 0, score) + " из " + tasks.length));
      var restart = el("button", "btn btn--accent btn--sm", "Попробовать снова");
      restart.type = "button";
      restart.dataset.restartDebug = "";
      box.appendChild(restart);
      root.appendChild(box);
      save();
    }

    function render() {
      root.innerHTML = "";
      if (index >= tasks.length) {
        finalScreen();
        return;
      }

      var task = tasks[index];
      root.appendChild(el("p", "quiz__progress", "Задание " + (index + 1) + " из " + tasks.length));

      var block = el("div", "code-block");
      var bar = el("div", "code-block__bar");
      bar.appendChild(el("span", "", "фрагмент " + (index + 1)));
      block.appendChild(bar);
      var pre = el("pre");
      pre.appendChild(el("code", "", task.code));
      block.appendChild(pre);
      root.appendChild(block);

      root.appendChild(el("p", "quiz__question", task.question));

      var options = el("div", "quiz__options");
      task.options.forEach(function (option, i) {
        var label = el("label", "quiz__option");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "debug-q" + index;
        input.value = String(i);
        label.appendChild(input);
        label.appendChild(document.createTextNode(" " + option));
        options.appendChild(label);
      });
      root.appendChild(options);

      var actions = el("div", "quiz__actions");
      var check = el("button", "btn btn--primary btn--sm", "Проверить");
      check.type = "button";
      check.dataset.checkDebug = "";
      var hint = el("button", "btn btn--ghost btn--sm", "Подсказка");
      hint.type = "button";
      hint.dataset.hintDebug = "";
      var next = el("button", "btn btn--outline btn--sm", "Следующее");
      next.type = "button";
      next.dataset.nextDebug = "";
      next.hidden = true;
      actions.appendChild(check);
      actions.appendChild(hint);
      actions.appendChild(next);
      root.appendChild(actions);

      var hintBox = el("p", "hint", "Подсказка: " + task.hint);
      hintBox.hidden = true;
      root.appendChild(hintBox);

      var feedback = el("p", "quiz__feedback");
      feedback.hidden = true;
      root.appendChild(feedback);
    }

    root.addEventListener("click", function (event) {
      if (event.target.closest("[data-hint-debug]")) {
        var hintBox = root.querySelector(".hint");
        if (hintBox) hintBox.hidden = !hintBox.hidden;
        return;
      }

      if (event.target.closest("[data-check-debug]")) {
        var selected = root.querySelector("input:checked");
        var feedback = root.querySelector(".quiz__feedback");
        if (!selected || !feedback) {
          feedback.hidden = false;
          feedback.className = "quiz__feedback quiz__feedback--wrong";
          feedback.textContent = "Выберите вариант ответа.";
          return;
        }
        var correct = Number(selected.value) === tasks[index].answer;
        if (correct) score += 1;
        feedback.hidden = false;
        feedback.className = "quiz__feedback " +
          (correct ? "quiz__feedback--correct" : "quiz__feedback--wrong");
        feedback.textContent = (correct ? "Верно! " : "Неверно. ") + tasks[index].explanation;
        root.querySelectorAll("input").forEach(function (input) { input.disabled = true; });
        event.target.closest("[data-check-debug]").hidden = true;
        var next = root.querySelector("[data-next-debug]");
        if (next) next.hidden = false;
        return;
      }

      if (event.target.closest("[data-next-debug]")) {
        index += 1;
        render();
        return;
      }

      if (event.target.closest("[data-restart-debug]")) {
        index = 0;
        score = 0;
        render();
      }
    });

    render();
  };
})();
