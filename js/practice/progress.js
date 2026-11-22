/**
 * TECHNOVA / practice/progress.js
 * Сводный прогресс практикума: набранные баллы и пройденные тренажёры.
 * Точка монтирования: [data-practice-progress].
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
    var root = document.querySelector("[data-practice-progress]");
    if (!root || !window.TechnovaStorage) return;

    var tools = [
      { key: "python-quiz", label: "Тест по Python" },
      { key: "robotics-quiz", label: "Викторина по робототехнике" },
      { key: "logic", label: "Логические задачи" },
      { key: "algorithm", label: "Найди ошибку" }
    ];

    var totalBest = 0;
    var totalPossible = 0;
    var completed = 0;

    tools.forEach(function (tool) {
      var data = window.TechnovaStorage.get("practice:" + tool.key, null);
      if (data && data.attempts > 0) {
        completed += 1;
        totalBest += data.best || 0;
        totalPossible += data.total || 0;
      }
    });

    var binary = window.TechnovaStorage.get("practice:binary", { count: 0 });
    var conversions = binary.count || 0;
    var lessons = window.TechnovaStorage.get("progress:lessons", {});
    var completedLessons = Object.keys(lessons).filter(function (key) {
      return !!lessons[key];
    }).length;

    var percent = totalPossible ? Math.round((totalBest / totalPossible) * 100) : 0;

    root.innerHTML = "";
    var bar = document.createElement("div");
    bar.className = "progress__head";
    bar.innerHTML = "<span>Общий прогресс практикума</span><span>" + percent + "%</span>";
    root.appendChild(bar);

    var track = document.createElement("div");
    track.className = "progress__track";
    var fill = document.createElement("div");
    fill.className = "progress__bar";
    fill.style.width = percent + "%";
    track.appendChild(fill);
    root.appendChild(track);

    var stats = document.createElement("div");
    stats.className = "progress__stats";
    stats.innerHTML =
      "<span>Пройдено тренажёров: <b>" + completed + " / " + tools.length + "</b></span>" +
      "<span>Лучший балл: <b>" + totalBest + " / " + totalPossible + "</b></span>" +
      "<span>Пройдено материалов: <b>" + completedLessons + "</b></span>" +
      "<span>Переводов выполнено: <b>" + conversions + "</b></span>";
    root.appendChild(stats);
  });
})();
