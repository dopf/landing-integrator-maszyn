// Kalkulator B2: kroki, walidacja pól, pola zależne od transportu i napędu, przypięty pasek (c14).
// Nie liczy kosztów sam: odpowiedzi przechodzą w adresie do wynik.html, a liczy js/model-kosztow.js.
(function () {
  'use strict';
  var form = document.getElementById('calc');
  if (!form) return;

  var parseNum = window.SynergyUI.parseNum;
  var formatNum = window.SynergyUI.formatNum;
  var Model = window.SynergyModel;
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
  var kosztWozka = document.getElementById('kosztWozka');
  var cur = 1;

  function label(i) { return items[i - 1].querySelector('.l').textContent; }
  function radio(name) { var r = form.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : null; }
  function setRadio(name, value) {
    var r = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (r && !r.disabled) r.checked = true;
  }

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

  // ---------- pola zależne od sposobu transportu i napędu ----------
  // data-needs: wozki (każde wózki), widlowe, prad (elektryczne widłowe albo paletowe), gaz, diesel
  function needs(key) {
    var t = radio('transport'), n = radio('naped');
    switch (key) {
      case 'wozki': return t !== 'recznie';
      case 'widlowe': return t === 'wozki-widlowe';
      case 'prad': return t === 'wozki-paletowe' || (t === 'wozki-widlowe' && n === 'elektryczny');
      case 'gaz': return t === 'wozki-widlowe' && n === 'gazowy';
      case 'diesel': return t === 'wozki-widlowe' && n === 'diesel';
    }
    return true;
  }
  function syncNeeds() {
    form.querySelectorAll('[data-needs]').forEach(function (el) { el.hidden = !needs(el.dataset.needs); });
  }

  // Domyślny koszt posiadania wózka zależy od rodzaju wózka (17 000 zł widłowy, 5 000 zł paletowy).
  // Podmieniamy go tylko wtedy, gdy użytkownik nie wpisał własnej kwoty.
  var lastTransport = radio('transport');
  function syncKosztWozka() {
    var t = radio('transport');
    var stary = Model.KOSZT_WOZKA[lastTransport];
    var nowy = Model.KOSZT_WOZKA[t];
    if (nowy !== undefined && stary !== undefined && parseNum(kosztWozka.value) === stary) {
      kosztWozka.value = formatNum(nowy);
      setError(kosztWozka, '');
    }
    lastTransport = t;
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'transport') syncKosztWozka();
    if (e.target.name === 'transport' || e.target.name === 'naped') syncNeeds();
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
  function maxOf(input) {
    var max = Number(input.dataset.max);
    if (input.dataset.maxFrom) {
      var other = parseNum(document.getElementById(input.dataset.maxFrom).value);
      if (!isNaN(other)) max = Math.min(max, other);
    }
    return max;
  }
  function check(input) {
    var v = parseNum(input.value);
    var max = maxOf(input);
    var range = input.dataset.msgRange.replace('{max}', formatNum(max));
    if (input.value.trim() === '') return input.dataset.msgEmpty;
    if (isNaN(v) || v < Number(input.dataset.min) || v > max) return range;
    if (input.hasAttribute('data-int') && Math.round(v) !== v) return range;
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

  // ---------- odpowiedzi: z formularza do adresu wyniku i z adresu z powrotem ----------
  function collect() {
    var d = { transport: radio('transport'), naped: radio('naped'), zmiany: Number(radio('zmiany')) };
    ['osoby', 'dni', 'osobyPo', 'kosztMies', 'wozki', 'kosztWozka', 'cenaPradu', 'cenaButli', 'cenaOleju'].forEach(function (k) {
      d[k] = parseNum(document.getElementById(k).value);
    });
    return d;
  }
  // „Zmień dane” na wyniku wraca tu z odpowiedziami w adresie: wstawiamy je do pól.
  function restore() {
    if (!window.location.search) return;
    var d = Model.zParametrow(window.location.search).dane;
    setRadio('transport', d.transport);
    setRadio('naped', d.naped);
    setRadio('zmiany', d.zmiany);
    ['osoby', 'dni', 'osobyPo', 'kosztMies', 'wozki', 'kosztWozka', 'cenaPradu', 'cenaButli', 'cenaOleju'].forEach(function (k) {
      document.getElementById(k).value = formatNum(d[k]);
    });
    lastTransport = d.transport;
  }

  // ---------- nawigacja ----------
  function goNext() {
    var bad = validate(cur);
    if (bad) { bad.focus(); return; }
    if (cur < LAST) show(cur + 1, true);
    else window.location.href = form.getAttribute('action') + '?' + Model.doParametrow(collect());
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

  restore();
  syncNeeds();
  show(1, false);
})();
