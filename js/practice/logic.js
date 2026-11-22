/**
 * TECHNOVA / practice/logic.js
 * Логические задачи с подсказкой и разбором решения.
 * Точка монтирования: [data-practice="logic"].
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

  window.TechnovaPractice.logic = function (root) {
    if (!root) return;

    var tasks = (window.TechnovaTasks && window.TechnovaTasks.logic) || [];
    var storageKey = "practice:logic";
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
      box.appendChild(el("p", "", score === tasks.length
        ? "Все задачи решены верно — отличная логика!"
        : "Посмотри разборы решений и попробуй ещё раз."));
      box.appendChild(el("p", "quiz__best", "Лучший результат: " + Math.max(saved().best || 0, score) + " из " + tasks.length));
      var restart = el("button", "btn btn--accent btn--sm", "Решить заново");
      restart.type = "button";
      restart.dataset.restartLogic = "";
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
      root.appendChild(el("p", "quiz__progress", "Задача " + (index + 1) + " из " + tasks.length));
      root.appendChild(el("p", "quiz__question", task.statement));

      var field = el("div", "field");
      var input = el("input");
      input.type = "text";
      input.id = "logic-answer";
      input.placeholder = "Введи ответ";
      input.autocomplete = "off";
      var label = el("label", "", "Твой ответ");
      label.htmlFor = "logic-answer";
      field.appendChild(label);
      field.appendChild(input);
      root.appendChild(field);

      var actions = el("div", "quiz__actions");
      var check = el("button", "btn btn--primary btn--sm", "Проверить");
      check.type = "button";
      check.dataset.checkLogic = "";
      var hint = el("button", "btn btn--ghost btn--sm", "Подсказка");
      hint.type = "button";
      hint.dataset.hintLogic = "";
      var next = el("button", "btn btn--outline btn--sm", "Следующая");
      next.type = "button";
      next.dataset.nextLogic = "";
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
      if (event.target.closest("[data-hint-logic]")) {
        var hintBox = root.querySelector(".hint");
        if (hintBox) hintBox.hidden = !hintBox.hidden;
        return;
      }

      if (event.target.closest("[data-check-logic]")) {
        var task = tasks[index];
        var input = root.querySelector("#logic-answer");
        var feedback = root.querySelector(".quiz__feedback");
        if (!input || !feedback || !input.value.trim()) {
          feedback.hidden = false;
          feedback.className = "quiz__feedback quiz__feedback--wrong";
          feedback.textContent = "Введите ответ перед проверкой.";
          return;
        }
        var correct = input.value.trim().toLocaleLowerCase("ru-RU") ===
          String(task.answer).toLocaleLowerCase("ru-RU");
        if (correct) score += 1;
        feedback.hidden = false;
        feedback.className = "quiz__feedback " +
          (correct ? "quiz__feedback--correct" : "quiz__feedback--wrong");
        feedback.textContent = (correct ? "Верно! " : "Неверно. ") + task.explanation;
        input.disabled = true;
        event.target.closest("[data-check-logic]").hidden = true;
        var next = root.querySelector("[data-next-logic]");
        if (next) next.hidden = false;
        return;
      }

      if (event.target.closest("[data-next-logic]")) {
        index += 1;
        render();
        return;
      }

      if (event.target.closest("[data-restart-logic]")) {
        index = 0;
        score = 0;
        render();
      }
    });

    render();
  };
})();
