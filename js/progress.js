/**
 * TECHNOVA / progress.js
 * Отметки о прохождении учебных материалов.
 * Добавляет кнопку к каждому блоку .lesson и сохраняет состояние в LocalStorage.
 */
(function () {
  "use strict";

  var KEY = "progress:lessons";

  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }

  ready(function () {
    var storage = window.TechnovaStorage;
    var done = storage ? storage.get(KEY, {}) : {};
    var file = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".lesson").forEach(function (section, index) {
      var id = file + ":" + (section.id || "lesson-" + (index + 1));

      var box = document.createElement("div");
      box.className = "lesson__complete";

      var button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn--ghost btn--sm";

      function sync() {
        var complete = !!done[id];
        section.classList.toggle("is-complete", complete);
        button.textContent = complete ? "Пройдено ✓" : "Отметить как пройденный";
        button.setAttribute("aria-pressed", String(complete));
      }

      button.addEventListener("click", function () {
        done[id] = !done[id];
        if (storage) storage.set(KEY, done);
        sync();
        document.dispatchEvent(new CustomEvent("technova:lessonprogress"));
      });

      box.appendChild(button);
      section.appendChild(box);
      sync();
    });
  });
})();
