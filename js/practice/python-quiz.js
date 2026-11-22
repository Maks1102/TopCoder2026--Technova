/**
 * TECHNOVA / practice/python-quiz.js
 * Тест по Python на базе общего движка quiz.js.
 * Точка монтирования: [data-practice="python-quiz"].
 */
(function () {
  "use strict";

  window.TechnovaPractice = window.TechnovaPractice || {};
  window.TechnovaPractice.pythonQuiz = function (root) {
    if (!root || !window.TechnovaPractice.createQuiz) return;
    var questions = (window.TechnovaQuestions && window.TechnovaQuestions.python) || [];
    return window.TechnovaPractice.createQuiz(root, {
      questions: questions,
      storageKey: "python-quiz"
    });
  };
})();
