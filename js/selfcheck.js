/**
 * TECHNOVA / selfcheck.js
 * Небольшой интерактивный самочек с мгновенной обратной связью.
 *
 * Разметка:
 * <div class="quiz" data-selfcheck data-answer="b" data-explanation="...">
 *   <p class="quiz__question">Вопрос</p>
 *   <div class="quiz__options">
 *     <label class="quiz__option"><input type="radio" name="q1" value="a"> Вариант</label>
 *     ...
 *   </div>
 *   <button class="btn btn--primary btn--sm" type="button" data-check>Проверить</button>
 *   <p class="quiz__feedback" data-feedback hidden></p>
 * </div>
 */
(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-check]");
    if (!button) return;

    var quiz = button.closest("[data-selfcheck]");
    if (!quiz) return;

    var selected = quiz.querySelector("input:checked");
    var feedback = quiz.querySelector("[data-feedback]");
    if (!selected || !feedback) return;

    var correct = selected.value === quiz.dataset.answer;
    feedback.hidden = false;
    feedback.className = "quiz__feedback " +
      (correct ? "quiz__feedback--correct" : "quiz__feedback--wrong");
    feedback.textContent = correct
      ? "Верно! " + (quiz.dataset.explanation || "")
      : "Пока неверно. " + (quiz.dataset.explanation || "");
  });
})();
