/**
 * TECHNOVA / practice/robotics-quiz.js
 * Викторина по робототехнике на базе общего движка quiz.js.
 * Точка монтирования: [data-practice="robotics-quiz"].
 */
(function () {
  "use strict";

  window.TechnovaPractice = window.TechnovaPractice || {};
  window.TechnovaPractice.roboticsQuiz = function (root) {
    if (!root || !window.TechnovaPractice.createQuiz) return;
    var questions = (window.TechnovaQuestions && window.TechnovaQuestions.robotics) || [];
    return window.TechnovaPractice.createQuiz(root, {
      questions: questions,
      storageKey: "robotics-quiz"
    });
  };
})();
