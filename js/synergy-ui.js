// synergy-ui: wspólne zachowania nowych ekranów (menu na telefonie, pola − / +,
// przełącznik czasu zwrotu, przycisk-zaślepka). Bez animacji i bez liczenia kosztów.
(function () {
  'use strict';

  // ---------- menu na telefonie (c01) ----------
  var menuBtn = document.querySelector('.menu-btn');
  var menu = menuBtn && document.getElementById(menuBtn.getAttribute('aria-controls'));
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menu.hidden = open;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        menuBtn.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
        menuBtn.focus();
      }
    });
  }

  // ---------- pola liczbowe z − / + (c07) ----------
  // Wartość może mieć spacje tysięcy („24 000”) i przecinek dziesiętny („42,50”).
  function parseNum(text) {
    var t = String(text).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    if (t === '' || !/^-?\d*\.?\d+$/.test(t)) return NaN;
    return Number(t);
  }
  function formatNum(n) {
    var parts = String(n).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
    return parts.join(',');
  }
  window.SynergyUI = { parseNum: parseNum, formatNum: formatNum };

  document.querySelectorAll('.inp').forEach(function (box) {
    var input = box.querySelector('input');
    if (!input) return;
    box.querySelectorAll('.stepper').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var step = Number(input.dataset.step || 1) * (btn.dataset.dir === '-' ? -1 : 1);
        var min = input.dataset.min !== undefined ? Number(input.dataset.min) : -Infinity;
        var max = input.dataset.max !== undefined ? Number(input.dataset.max) : Infinity;
        var cur = parseNum(input.value);
        if (isNaN(cur)) cur = min > -Infinity ? min - step : 0;
        var next = Math.min(max, Math.max(min, Math.round((cur + step) * 100) / 100));
        input.value = formatNum(next);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    // spacje tysięcy po wyjściu z pola tylko w polach liczbowych (nie w telefonie, e-mailu ani nazwisku)
    if (input.inputMode !== 'numeric' && input.inputMode !== 'decimal') return;
    input.addEventListener('blur', function () {
      var n = parseNum(input.value);
      if (!isNaN(n)) input.value = formatNum(n);
    });
  });

  // ---------- przełącznik czasu zwrotu (c05) ----------
  // Podmienia gotowe liczby przykładowe zapisane w atrybutach data-*. Nic nie liczy.
  document.querySelectorAll('[data-switch]').forEach(function (group) {
    var target = document.getElementById(group.dataset.switch);
    if (!target) return;
    function apply() {
      var checked = group.querySelector('input:checked');
      if (!checked) return;
      target.querySelectorAll('[data-v1]').forEach(function (el) {
        el.innerHTML = el.dataset['v' + checked.value];
      });
    }
    group.addEventListener('change', apply);
    apply();
  });

  // ---------- przycisk-zaślepka: funkcja jeszcze nie działa ----------
  document.querySelectorAll('[data-placeholder]').forEach(function (btn) {
    var note = document.getElementById(btn.dataset.placeholder);
    if (!note) return;
    btn.addEventListener('click', function () { note.hidden = false; });
  });
})();
