// Kalkulator B2: kroki, walidacja pól i przypięty pasek (c14).
// Nie liczy kosztów: wynik.html pokazuje stałe liczby przykładowe (System Weaver).
// Prawdziwy model z jawnymi wzorami powstanie w questcie Prototype Forge.
(function () {
  'use strict';
  var form = document.getElementById('calc');
  if (!form) return;

  var parseNum = window.SynergyUI.parseNum;
  var steps = [].slice.call(form.querySelectorAll('.step'));
  var items = [].slice.call(document.querySelectorAll('#steps li'));
  var TOTAL = items.length;               // 4: trzy kroki pytań + wynik
  var LAST = steps.length;                // 3: ostatni krok z pytaniami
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
    nextT.textContent = n === LAST ? 'Pokaż wynik' : 'Dalej';
    barNext.textContent = n === LAST ? 'Pokaż wynik' : 'Dalej';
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

  // ---------- pola zależne od sposobu transportu ----------
  function syncTransport() {
    var t = form.querySelector('input[name="transport"]:checked');
    var wozki = t && t.value !== 'recznie';
    form.querySelectorAll('[data-needs="wozki"]').forEach(function (f) { f.hidden = !wozki; });
  }
  form.addEventListener('change', function (e) {
    if (e.target.name === 'transport') syncTransport();
  });

  // ---------- walidacja (c07: błąd mówi, co wpisać) ----------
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
  function check(input) {
    var v = parseNum(input.value);
    if (input.value.trim() === '') return input.dataset.msgEmpty;
    if (isNaN(v) || v < Number(input.dataset.min) || v > Number(input.dataset.max)) return input.dataset.msgRange;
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
  form.addEventListener('input', function (e) {
    var input = e.target;
    if (input.getAttribute('aria-invalid') === 'true' && !check(input)) {
      setError(input, '');
      if (!steps[cur - 1].querySelector('[aria-invalid="true"]')) items[cur - 1].classList.remove('err');
    }
  });

  // ---------- nawigacja ----------
  function goNext() {
    var bad = validate(cur);
    if (bad) { bad.focus(); return; }
    if (cur < LAST) show(cur + 1, true);
    else window.location.href = form.getAttribute('action');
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
      es.forEach(function (en) {
        if (en.target === head) headVisible = en.isIntersecting;
        if (en.target === acts) actsVisible = en.isIntersecting;
      });
      updateBar();
    }).observe(head);
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { actsVisible = en.isIntersecting; });
      updateBar();
    }).observe(acts);
  }

  syncTransport();
  show(1, false);
})();
