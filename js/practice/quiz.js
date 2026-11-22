/**
 * TECHNOVA / practice/quiz.js
 * Общий движок тестов с несколькими вариантами ответа.
 * Используется тестом по Python и викториной по робототехнике.
 */
(function () {
  "use strict";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createQuiz(root, config) {
    var questions = Array.isArray(config.questions) ? config.questions : [];
    var storageKey = "practice:" + config.storageKey;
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
        total: questions.length,
        updated: Date.now()
      });
    }

    function renderFinal() {
      root.innerHTML = "";
      var percent = Math.round((score / questions.length) * 100);
      var box = el("div", "quiz__final");
      box.appendChild(el("p", "eyebrow", "Результат"));
      box.appendChild(el("h3", "", score + " из " + questions.length + " (" + percent + "%)"));
      var message = percent >= 80
        ? "Отличный результат! Ты уверенно разбираешься в теме."
        : percent >= 50
          ? "Хорошее начало. Вернись к материалам и попробуй ещё раз."
          : "Не расстраивайся. Открой учебный материал и попробуй снова.";
      box.appendChild(el("p", "", message));

      var best = Math.max(saved().best || 0, score);
      box.appendChild(el("p", "quiz__best", "Лучший результат: " + best + " из " + questions.length));

      var restart = el("button", "btn btn--accent btn--sm", "Пройти заново");
      restart.type = "button";
      restart.dataset.restartQuiz = "";
      box.appendChild(restart);
      root.appendChild(box);
      save();
    }

    function render() {
      root.innerHTML = "";
      if (index >= questions.length) {
        renderFinal();
        return;
      }

      var question = questions[index];
      root.appendChild(el("p", "quiz__progress", "Вопрос " + (index + 1) + " из " + questions.length));
      root.appendChild(el("p", "quiz__question", question.question));

      var options = el("div", "quiz__options");
      question.options.forEach(function (option, i) {
        var label = el("label", "quiz__option");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = config.storageKey + "-q" + index;
        input.value = String(i);
        label.appendChild(input);
        label.appendChild(document.createTextNode(" " + option));
        options.appendChild(label);
      });
      root.appendChild(options);

      var actions = el("div", "quiz__actions");
      var check = el("button", "btn btn--primary btn--sm", "Проверить");
      check.type = "button";
      check.dataset.checkQuiz = "";
      var next = el("button", "btn btn--outline btn--sm", "Следующий");
      next.type = "button";
      next.dataset.nextQuiz = "";
      next.hidden = true;
      actions.appendChild(check);
      actions.appendChild(next);
      root.appendChild(actions);

      var feedback = el("p", "quiz__feedback");
      feedback.hidden = true;
      root.appendChild(feedback);
    }

    function check(button) {
      var selected = root.querySelector("input:checked");
      var feedback = root.querySelector("[data-feedback], .quiz__feedback");
      if (!selected || !feedback) return;

      var correct = Number(selected.value) === questions[index].answer;
      if (correct) score += 1;
      feedback.hidden = false;
      feedback.className = "quiz__feedback " +
        (correct ? "quiz__feedback--correct" : "quiz__feedback--wrong");
      feedback.textContent = (correct ? "Верно! " : "Неверно. ") +
        (questions[index].explanation || "");

      root.querySelectorAll("input").forEach(function (input) { input.disabled = true; });
      button.hidden = true;
      var next = root.querySelector("[data-next-quiz]");
      if (next) next.hidden = false;
    }

    root.addEventListener("click", function (event) {
      if (event.target.closest("[data-check-quiz]")) {
        check(event.target.closest("[data-check-quiz]"));
      } else if (event.target.closest("[data-next-quiz]")) {
        index += 1;
        render();
      } else if (event.target.closest("[data-restart-quiz]")) {
        index = 0;
        score = 0;
        render();
      }
    });

    render();

    return {
      get score() { return score; },
      reset: function () { index = 0; score = 0; render(); }
    };
  }

  window.TechnovaPractice = window.TechnovaPractice || {};
  window.TechnovaPractice.createQuiz = createQuiz;
})();
