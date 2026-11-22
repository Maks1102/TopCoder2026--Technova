/**
 * TECHNOVA / storage.js
 * Безопасная обёртка над LocalStorage с пространством имён `technova:`.
 * Если хранилище недоступно (приватный режим, quota), используется память.
 */
(function (global) {
  "use strict";

  var PREFIX = "technova:";
  var memory = Object.create(null);
  var enabled = (function () {
    try {
      var probe = PREFIX + "__probe__";
      global.localStorage.setItem(probe, "1");
      global.localStorage.removeItem(probe);
      return true;
    } catch (error) {
      return false;
    }
  })();

  function key(name) {
    return PREFIX + name;
  }

  var Storage = {
    /** Доступность LocalStorage в текущем браузере. */
    get available() {
      return enabled;
    },

    get: function (name, fallback) {
      var k = key(name);
      try {
        var raw = enabled ? global.localStorage.getItem(k) : memory[k];
        if (raw === null || raw === undefined) {
          return fallback === undefined ? null : fallback;
        }
        return JSON.parse(raw);
      } catch (error) {
        return fallback === undefined ? null : fallback;
      }
    },

    set: function (name, value) {
      var k = key(name);
      var raw = JSON.stringify(value);
      try {
        if (enabled) global.localStorage.setItem(k, raw);
        else memory[k] = raw;
      } catch (error) {
        memory[k] = raw;
      }
      return value;
    },

    remove: function (name) {
      var k = key(name);
      try {
        if (enabled) global.localStorage.removeItem(k);
      } catch (error) {
        /* noop */
      }
      delete memory[k];
    },

    /** Полный снимок прогресса — удобно для отладки и экспорта. */
    snapshot: function () {
      var result = {};
      if (!enabled) return Object.assign({}, memory);
      try {
        for (var i = 0; i < global.localStorage.length; i += 1) {
          var k = global.localStorage.key(i);
          if (k && k.indexOf(PREFIX) === 0) {
            result[k.slice(PREFIX.length)] = this.get(k.slice(PREFIX.length));
          }
        }
      } catch (error) {
        /* noop */
      }
      return result;
    }
  };

  global.TechnovaStorage = Storage;
})(window);
