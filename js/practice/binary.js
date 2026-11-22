/**
 * TECHNOVA / practice/binary.js
 * Тренажёр перевода десятичного числа в двоичную систему.
 * Точка монтирования: [data-practice="binary"].
 */
(function () {
  "use strict";

  window.TechnovaPractice = window.TechnovaPractice || {};

  window.TechnovaPractice.binary = function (root) {
    if (!root) return;

    var STORAGE_KEY = "practice:binary";
    var saved = window.TechnovaStorage
      ? window.TechnovaStorage.get(STORAGE_KEY, { count: 0 })
      : { count: 0 };

    root.innerHTML = "";

    var form = document.createElement("form");
    form.className = "answer-row";
    form.innerHTML =
      '<div class="field"><label for="binary-input">Десятичное число (0–1023)</label>' +
      '<input id="binary-input" type="number" min="0" max="1023" step="1" ' +
      'inputmode="numeric" required></div>' +
      '<button class="btn btn--primary" type="submit">Перевести</button>';
    root.appendChild(form);

    var feedback = document.createElement("p");
    feedback.className = "quiz__feedback";
    feedback.hidden = true;
    root.appendChild(feedback);

    var result = document.createElement("div");
    result.className = "binary-result";
    root.appendChild(result);

    var meta = document.createElement("p");
    meta.className = "tool__meta";
    meta.textContent = "Выполнено переводов: " + (saved.count || 0);
    root.appendChild(meta);

    function convert(number) {
      if (number === 0) return "0";
      var bits = "";
      var value = number;
      while (value > 0) {
        bits = (value % 2) + bits;
        value = Math.floor(value / 2);
      }
      return bits;
    }

    function steps(number) {
      var rows = [];
      var value = number;
      while (value > 0) {
        rows.push([value, Math.floor(value / 2), value % 2]);
        value = Math.floor(value / 2);
      }
      return rows;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input");
      var raw = input.value.trim();
      var number = Number(raw);

      if (raw === "" || !Number.isFinite(number) || !Number.isInteger(number) ||
          number < 0 || number > 1023) {
        feedback.hidden = false;
        feedback.className = "quiz__feedback quiz__feedback--wrong";
        feedback.textContent = "Введите целое число от 0 до 1023.";
        result.innerHTML = "";
        return;
      }
      feedback.hidden = true;

      var binary = convert(number);
      var rows = steps(number);

      var heading = document.createElement("p");
      heading.className = "binary-result__value";
      heading.textContent = number + "₁₀ = " + binary + "₂";

      var table = document.createElement("table");
      table.className = "steps";
      var caption = document.createElement("caption");
      caption.textContent = "Пошаговое деление на 2";
      table.appendChild(caption);
      var thead = document.createElement("thead");
      thead.innerHTML = "<tr><th>Число</th><th>Частное</th><th>Остаток</th></tr>";
      table.appendChild(thead);
      var tbody = document.createElement("tbody");
      rows.forEach(function (row) {
        var tr = document.createElement("tr");
        row.forEach(function (cell) {
          var td = document.createElement("td");
          td.textContent = String(cell);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);

      var note = document.createElement("p");
      note.className = "tool__meta";
      note.textContent = rows.length
        ? "Остатки читаются снизу вверх — так получается " + binary + "."
        : "Ноль в двоичной системе тоже записывается как 0.";

      result.innerHTML = "";
      result.appendChild(heading);
      result.appendChild(table);
      result.appendChild(note);

      saved.count = (saved.count || 0) + 1;
      if (window.TechnovaStorage) window.TechnovaStorage.set(STORAGE_KEY, saved);
      meta.textContent = "Выполнено переводов: " + saved.count;
    });
  };
})();
