// Kalkulator B2 (oszacuj-koszt.html): pola zależne od transportu i napędu, domyślny koszt wózka,
// odpowiedzi w adresie wyniku. Kroki, walidacja i pasek są wspólne: js/kroki.js.
// Nie liczy kosztów sam: liczy js/model-kosztow.js na wynik.html.
(function () {
  'use strict';
  var form = document.getElementById('calc');
  if (!form || !window.SynergyKroki) return;

  var K = window.SynergyKroki;
  var parseNum = window.SynergyUI.parseNum;
  var formatNum = window.SynergyUI.formatNum;
  var Model = window.SynergyModel;
  var kosztWozka = document.getElementById('kosztWozka');
  var POLA = ['trasa', 'osoby', 'dni', 'osobyPo', 'kosztMies', 'wozki', 'kosztWozka', 'cenaPradu', 'cenaButli', 'cenaOleju'];
  function radio(name) { return K.radio(form, name); }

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

  // Domyślny koszt posiadania wózka zależy od rodzaju wózka (17 000 zł widłowy, 5 000 zł paletowy).
  // Podmieniamy go tylko wtedy, gdy użytkownik nie wpisał własnej kwoty.
  var lastTransport = radio('transport');
  function syncKosztWozka() {
    var t = radio('transport');
    var stary = Model.KOSZT_WOZKA[lastTransport];
    var nowy = Model.KOSZT_WOZKA[t];
    if (nowy !== undefined && stary !== undefined && parseNum(kosztWozka.value) === stary) {
      kosztWozka.value = formatNum(nowy);
      kroki.setError(kosztWozka, '');
    }
    lastTransport = t;
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'transport') syncKosztWozka();
    if (e.target.name === 'transport' || e.target.name === 'naped') K.syncNeeds(form, needs);
  });

  function collect() {
    var d = { transport: radio('transport'), naped: radio('naped'), zmiany: Number(radio('zmiany')) };
    POLA.forEach(function (k) { d[k] = parseNum(document.getElementById(k).value); });
    return d;
  }
  // „Zmień dane” na wyniku wraca tu z odpowiedziami w adresie: wstawiamy je do pól.
  function restore() {
    if (!new URLSearchParams(window.location.search).has('transport')) return;
    var d = Model.zParametrow(window.location.search).dane;
    K.setRadio(form, 'transport', d.transport);
    K.setRadio(form, 'naped', d.naped);
    K.setRadio(form, 'zmiany', d.zmiany);
    POLA.forEach(function (k) { document.getElementById(k).value = formatNum(d[k]); });
    lastTransport = d.transport;
  }

  var kroki = K(form, {
    finish: function () {
      window.location.href = form.getAttribute('action') + '?' + Model.doParametrow(collect());
    }
  });
  restore();
  K.syncNeeds(form, needs);
  kroki.show(1, false);
})();
