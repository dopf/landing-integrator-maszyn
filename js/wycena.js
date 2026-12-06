// Wycena A, pytania (wycena.html): pola zależne od ładunku i zakresu, odpowiedzi w adresie wyniku.
// Kroki, walidacja i pasek są wspólne: js/kroki.js. Liczy js/model-kosztow.js na wycena-wynik.html.
// Dane kontaktowe sprawdzamy tylko w przeglądarce: nie trafiają do adresu strony i nie są nigdzie wysyłane.
(function () {
  'use strict';
  var form = document.getElementById('wycena');
  if (!form || !window.SynergyKroki) return;

  var K = window.SynergyKroki;
  var parseNum = window.SynergyUI.parseNum;
  var formatNum = window.SynergyUI.formatNum;
  var Model = window.SynergyModel;
  var search = window.location.search;
  var b2 = Model.maB2(search) ? Model.zParametrow(search).dane : null;   // odpowiedzi z kalkulatora, jeśli są
  var POLA = ['dlugosc', 'skrety', 'miejsca', 'vWolna', 'vSzybka', 'ogrodzenie'];
  var WYBORY = ['ladunek', 'masa', 'poziom', 'zakres', 'wms'];

  function radio(name) { return K.radio(form, name); }
  function needs(key) {
    if (key === 'palety') return radio('ladunek') !== 'pojemniki';
    if (key === 'pelna') return radio('zakres') === 'pelna';
    return true;
  }
  form.addEventListener('change', function (e) {
    if (e.target.name === 'ladunek' || e.target.name === 'zakres') K.syncNeeds(form, needs);
  });

  function collect() {
    var a = {};
    WYBORY.forEach(function (k) { a[k] = radio(k); });
    POLA.forEach(function (k) { a[k] = parseNum(document.getElementById(k).value); });
    return a;
  }

  // Wartości startowe: odpowiedzi z adresu („Zmień odpowiedzi” na wyniku), a bez nich domyślne.
  // Gdy w kalkulatorze transport był ręczny, domyślnym ładunkiem są pojemniki i kartony.
  function restore() {
    var p = new URLSearchParams(search);
    var a = p.has('ladunek') ? Model.zParametrowA(search, b2 && b2.transport).dane : Model.domyslneA(b2 && b2.transport);
    // długość trasy podpowiadamy z odległości A–B podanej w kalkulatorze
    if (!p.has('ladunek') && b2) a.dlugosc = b2.trasa;
    WYBORY.forEach(function (k) { K.setRadio(form, k, a[k]); });
    POLA.forEach(function (k) { document.getElementById(k).value = formatNum(a[k]); });
  }

  var kroki = K(form, {
    finish: function () {
      var q = (b2 ? Model.doParametrow(b2) + '&' : '') + Model.doParametrowA(collect());
      window.location.href = form.getAttribute('action') + '?' + q;
    }
  });
  restore();
  K.syncNeeds(form, needs);
  kroki.show(1, false);
})();
