// Wspólny formularz krokowy Synergy (c08 kroki, c06 karty, c07 pola, c17 pole wyboru, c14 pasek).
// Używają go kalkulator (oszacuj-koszt.html) i wycena (wycena.html). Nic nie liczy i nic nie wysyła.
//
// SynergyKroki(form, { finish: function () {…} }) zwraca { show, setError, cur }.
// Rodzaje pól (data-kind): brak = liczba z data-min / data-max (data-int: całkowita,
// data-max-from: górna granica z innego pola, {max} w komunikacie), text, email, tel, check.
(function () {
  'use strict';

  function SynergyKroki(form, opts) {
    var parseNum = window.SynergyUI.parseNum;
    var formatNum = window.SynergyUI.formatNum;
    var steps = [].slice.call(form.querySelectorAll('.step'));
    var items = [].slice.call(document.querySelectorAll('#steps li'));
    var TOTAL = items.length;                      // kroki pytań + ekran wyniku
    var LAST = steps.length;                       // ostatni krok z pytaniami
    var lastLabel = form.dataset.lastLabel || 'Pokaż wynik';
    var back = document.getElementById('back');
    var nextT = document.getElementById('next-t');
    var bar = document.getElementById('bar');
    var barStep = document.getElementById('bar-step');
    var barNext = document.getElementById('bar-next');
    var sumN = document.getElementById('sum-n');
    var sumL = document.getElementById('sum-l');
    var cur = 1;

    function label(i) { return items[i - 1].querySelector('.l').textContent; }

    function show(n, moveFocus) {
      cur = n;
      steps.forEach(function (s) { s.hidden = Number(s.dataset.step) !== n; });
      items.forEach(function (li, i) {
        var k = i + 1;
        li.classList.toggle('done', k < n);
        li.classList.remove('err');
        if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      back.hidden = n === 1;
      nextT.textContent = n === LAST ? lastLabel : 'Dalej';
      barNext.textContent = n === LAST ? lastLabel : 'Dalej';
      var txt = 'Krok ' + n + ' z ' + TOTAL;
      barStep.textContent = txt;
      sumN.textContent = txt;
      sumL.textContent = label(n);
      if (moveFocus) {
        var h = steps[n - 1].querySelector('h2');
        document.getElementById('calc-head').scrollIntoView({ block: 'start' });
        h.focus({ preventScroll: true });
      }
      updateBar();
    }

    // ---------- walidacja (błąd mówi, co wpisać) ----------
    function setError(input, msg) {
      var err = document.getElementById(input.id + '-err');
      var help = document.getElementById(input.id + '-help');
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        err.textContent = msg;
        err.hidden = false;
        if (help) help.hidden = true;
      } else {
        input.removeAttribute('aria-invalid');
        err.hidden = true;
        err.textContent = '';
        if (help) help.hidden = false;
      }
    }
    function maxOf(input) {
      var max = Number(input.dataset.max);
      if (input.dataset.maxFrom) {
        var other = parseNum(document.getElementById(input.dataset.maxFrom).value);
        if (!isNaN(other)) max = Math.min(max, other);
      }
      return max;
    }
    function check(input) {
      var kind = input.dataset.kind;
      var v = input.value.trim();
      if (kind === 'check') return input.checked ? '' : input.dataset.msgEmpty;
      if (v === '') return input.dataset.msgEmpty;
      if (kind === 'text') return '';
      if (kind === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : input.dataset.msgRange;
      if (kind === 'tel') {
        var cyfry = v.replace(/[\s\-()+.]/g, '');
        return /^\d{9,15}$/.test(cyfry) ? '' : input.dataset.msgRange;
      }
      var n = parseNum(v);
      var max = maxOf(input);
      var range = input.dataset.msgRange.replace('{max}', formatNum(max));
      if (isNaN(n) || n < Number(input.dataset.min) || n > max) return range;
      if (input.hasAttribute('data-int') && Math.round(n) !== n) return range;
      return '';
    }
    function validate(n) {
      var first = null;
      steps[n - 1].querySelectorAll('.field').forEach(function (f) {
        if (f.hidden) return;
        var input = f.querySelector('input');
        var msg = check(input);
        setError(input, msg);
        if (msg && !first) first = input;
      });
      items[n - 1].classList.toggle('err', !!first);
      return first;
    }
    // błąd znika, gdy wartość jest już poprawna; nowego błędu w trakcie pisania nie pokazujemy
    function clearIfOk(e) {
      var input = e.target;
      if (input.getAttribute && input.getAttribute('aria-invalid') === 'true' && !check(input)) {
        setError(input, '');
        if (!steps[cur - 1].querySelector('[aria-invalid="true"]')) items[cur - 1].classList.remove('err');
      }
    }
    form.addEventListener('input', clearIfOk);
    form.addEventListener('change', clearIfOk);

    // ---------- nawigacja ----------
    function goNext() {
      var bad = validate(cur);
      if (bad) { bad.focus(); return; }
      if (cur < LAST) show(cur + 1, true);
      else opts.finish();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); goNext(); });
    barNext.addEventListener('click', goNext);
    back.addEventListener('click', function () { show(cur - 1, true); });

    // ---------- c14: pasek tylko wtedy, gdy nagłówek i przyciski kroku są poza ekranem ----------
    // Wtedy złote „Dalej” w pasku jest jedynym złotym CTA na ekranie.
    var head = document.getElementById('calc-head');
    var acts = document.getElementById('step-actions');
    var headVisible = true, actsVisible = true;
    function updateBar() { bar.hidden = headVisible || actsVisible; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { headVisible = en.isIntersecting; });
        updateBar();
      }).observe(head);
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { actsVisible = en.isIntersecting; });
        updateBar();
      }).observe(acts);
    }

    return { show: show, setError: setError, cur: function () { return cur; } };
  }

  // Pola zależne od odpowiedzi: el[data-needs="klucz"] widać tylko wtedy, gdy needs(klucz) zwraca true.
  SynergyKroki.syncNeeds = function (form, needs) {
    form.querySelectorAll('[data-needs]').forEach(function (el) { el.hidden = !needs(el.dataset.needs); });
  };
  SynergyKroki.radio = function (form, name) {
    var r = form.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : null;
  };
  SynergyKroki.setRadio = function (form, name, value) {
    var r = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (r && !r.disabled) r.checked = true;
  };

  window.SynergyKroki = SynergyKroki;
})();
