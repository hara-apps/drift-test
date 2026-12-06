// ЧЕСТНЫЙ ОТКАЗ НА БРАУЗЕРЕ НИЖЕ ПОЛА (решение Рена 06.12; пол iOS / Safari 16.4 — vite.config.js BUILD_TARGET).
//
// Зачем отдельным файлом: главный бандл собран под Safari 16.4, и на движке ниже он НЕ РАЗБИРАЕТСЯ — модуль молча не
// исполняется, игрок видит белую (здесь чёрную) страницу без единого слова. Этот файл — классический скрипт, он грузится
// РАНЬШЕ модуля и написан на старом синтаксисе (сторож tests/test_drift_oldgate.py: не новее ES2017; держим ES5).
//
// Проверяем сам синтаксис пола, а не строку агента: перед этим файлом грузится floor_probe.js, написанный
// синтаксисом пола (статический блок класса и lookbehind — Safari 16.4); разобрался он — стоит флаг
// window.__driftFloorOk. НЕ new Function: политика страницы запрещает eval (живая проба 06.12: с new Function экран
// отказа вставал на НОВЫХ браузерах). Подсадка ?mut=oldgate показывает экран на новом браузере (проверка вида и того,
// что игра после него не стартует: src/main.js смотрит window.__driftTooOld).
(function () {
  var forced = /[?&]mut=[^&]*oldgate/.test(window.location.search);
  var ok = window.__driftFloorOk === true;
  if (ok && !forced) return;
  window.__driftTooOld = true;
  var root = document.documentElement;
  root.setAttribute('data-drift', 'old');
  root.setAttribute('data-drift-old', forced ? 'forced' : 'syntax');
  var en = (root.getAttribute('lang') || '').indexOf('en') === 0;
  var title = en ? 'This browser is too old for DRIFT' : 'Браузер слишком старый для ДРЕЙФА';
  var text = en
    ? 'The game needs iOS 16.4 / Safari 16.4 or newer (or a current Chrome, Firefox or Edge). In Telegram on iPhone the game runs in the system browser, so update iOS — or open the game in another browser.'
    : 'Игре нужен iOS 16.4 / Safari 16.4 или новее (или свежий Chrome, Firefox, Edge). В Telegram на iPhone игра идёт во встроенном браузере системы — обновите iOS или откройте игру в другом браузере.';
  var box = document.createElement('div');
  box.id = 'drift-old';
  box.setAttribute('role', 'alert');
  box.style.cssText = 'position:fixed;inset:0;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;' +
    'background:#000;color:#e8e8e8;font:16px/1.45 system-ui,-apple-system,sans-serif;padding:24px;text-align:center;z-index:99999';
  var inner = document.createElement('div');
  inner.style.maxWidth = '34em';
  var h = document.createElement('div');
  h.style.cssText = 'font-size:20px;font-weight:600;margin-bottom:12px;color:#fff';
  h.textContent = title;
  var p = document.createElement('div');
  p.textContent = text;
  inner.appendChild(h);
  inner.appendChild(p);
  box.appendChild(inner);
  (document.body || root).appendChild(box);
})();
