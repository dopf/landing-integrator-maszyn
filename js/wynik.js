// Wynik kalkulatora B2. Czyta odpowiedzi z adresu strony, liczy je w js/model-kosztow.js
// i wypełnia liczby, tabelę „dziś i po automatyzacji” oraz stany: brak oszczędności, dane przykładowe.
(function () {
  'use strict';
  var M = window.SynergyModel, UI = window.SynergyUI;
  if (!M || !UI || !document.getElementById('wynik-liczby')) return;

  var NB = ' ';
  function $(id) { return document.getElementById(id); }
  function zl(n) { return UI.formatNum(n) + NB + 'zł'; }
  function grosze(n) { return n.toFixed(2).replace('.', ','); }          // 0,88  5,87
  function ulamek(n) { return String(n).replace('.', ','); }              // 0,5  3
  // odmiana po polsku: 1 osoba, 2 osoby, 5 osób, 22 osoby, 12 osób
  function odmiana(n, jeden, kilka, wiele) {
    if (n === 1) return jeden;
    var j = n % 10, d = n % 100;
    return j >= 2 && j <= 4 && (d < 12 || d > 14) ? kilka : wiele;
  }
  function ile(n, jeden, kilka, wiele) { return UI.formatNum(n) + NB + odmiana(n, jeden, kilka, wiele); }

  var wej = M.zParametrow(window.location.search);
  var d = wej.dane;
  var w = M.liczB2(d);

  // ---------- stałe części ekranu ----------
  $('dane-przykladowe').hidden = !wej.przyklad;
  $('zmien').href = 'oszacuj-koszt.html?' + M.doParametrow(d);
  // do wyceny przekazujemy odpowiedzi z kalkulatora, żeby wycena policzyła zwrot (bez danych przykładowych)
  $('do-wyceny').href = wej.przyklad ? 'wycena.html' : 'wycena.html?' + M.doParametrow(d);
  $('n-dzis').textContent = zl(w.dzis.suma);
  $('t-suma').textContent = zl(w.dzis.suma);

  var brak = w.brakOszczednosci;
  document.querySelectorAll('[data-gdy="oszczednosc"]').forEach(function (el) { el.hidden = brak; });
  document.querySelector('[data-gdy="brak"]').hidden = !brak;
  $('payback').hidden = brak;
  if (brak) {
    // jedno złote CTA: przy braku oszczędności jest nim „Zmień dane”
    $('zastrzezenie-t').textContent = 'Liczymy z Twoich odpowiedzi i jawnych założeń opisanych pod tabelą.';
    $('zmien').className = 'btn btn-primary';
    $('do-wyceny').className = 'btn btn-secondary';
  }

  // przewozy dziś: z odległości A–B, prędkości wózka i czasu pobrania palety
  var prz = w.przewozy;
  if (prz.paletNaGodzine !== null) {
    var kmh = Math.round(M.PREDKOSC[d.transport] * 3.6 * 10) / 10;
    $('li-przewozy').textContent = 'Jeden wózek robi kurs ' + UI.formatNum(d.trasa) + NB + 'm w obie strony z prędkością ' +
      String(kmh).replace('.', ',') + NB + 'km/h (typowy limit w halach) i ' + M.POBRANIE_S + NB + 's na pobranie i odstawienie palety, przez ' +
      Math.round(M.WYKORZYSTANIE * 100) + NB + '% czasu pracy. To około ' + UI.formatNum(Math.round(prz.naWozek)) + NB + 'palet na godzinę na wózek, razem około ' +
      UI.formatNum(Math.round(prz.paletNaGodzine)) + NB + 'palet na godzinę. Taki przewóz ' + odmiana(prz.linie, 'przejmie', 'przejmą', 'przejmie') + ' ' + prz.linie + NB +
      odmiana(prz.linie, 'linia', 'linie', 'linii') + ' przenośnika (' + M.LINIA_PALET_H + NB + 'palet na godzinę na linię): tyle policzymy w wycenie. ' +
      'Domyślnie przy każdej linii zostaje 1 osoba na zmianę.';
    $('li-przewozy').hidden = false;
  }

  var po = d.osobyPo;
  var przy = prz.linie > 1 ? 'przy liniach' : 'przy linii';   // przy kilku liniach liczba mnoga
  $('c-osz').textContent = po === 0
    ? 'możliwa oszczędność roczna, jeśli ' + przy + ' nie pozostanie nikt'
    : 'możliwa oszczędność roczna, jeśli ' + przy + ' ' + odmiana(po, 'pozostanie', 'pozostaną', 'pozostanie') + ' ' + ile(po, 'osoba', 'osoby', 'osób') + ' na zmianę';

  // ---------- wiersze tabeli ----------
  // Treść wierszy składamy z naszych tekstów i liczb z modelu; z adresu bierzemy tylko liczby i wartości z listy.
  function wiersz(nazwa, podstawa, dzis, poAuto, klasa) {
    return '<tr' + (klasa ? ' class="' + klasa + '"' : '') + '>' +
      '<td>' + nazwa + (podstawa ? '<span class="sub">' + podstawa + '</span>' : '') + '</td>' +
      '<td>' + podstawa + '</td><td class="n">' + dzis + '</td><td class="n">' + poAuto + '</td></tr>';
  }

  function podstawaPracy() {
    return d.osoby + NB + 'os. × ' + ile(d.zmiany, 'zmiana', 'zmiany', 'zmian') + ' × 8' + NB + 'h × ' +
      ile(d.dni, 'dzień', 'dni', 'dni') + ' ÷ ' + UI.formatNum(M.GODZINY_ETATU) + NB + 'h = ' +
      w.dzis.etaty.toFixed(1).replace('.', ',') + NB + 'etatu × ' + zl(d.kosztMies) + ' × 12';
  }

  function wierszEnergii() {
    var r = w.energia, z = M.ZUZYCIE[r];
    // jedna nazwa wiersza dla każdego napędu; rodzaj energii widać w podstawie
    if (r === 'gazowy') return wiersz('Energia dla wózków', ulamek(z.ile) + NB + 'kg gazu na godzinę pracy × ' + zl(d.cenaButli) + ' za butlę 11' + NB + 'kg', zl(w.dzis.energia), zl(w.po.energia));
    if (r === 'diesel') return wiersz('Energia dla wózków', ulamek(z.ile) + NB + 'l oleju napędowego na godzinę pracy × ' + grosze(d.cenaOleju) + NB + 'zł za litr', zl(w.dzis.energia), zl(w.po.energia));
    return wiersz('Energia dla wózków', ulamek(z.ile) + NB + 'kWh prądu na godzinę pracy × ' + grosze(d.cenaPradu) + NB + 'zł za kWh', zl(w.dzis.energia), zl(w.po.energia));
  }

  function render(L) {
    var x = w.lata[L];
    if (x) {
      $('n-osz').textContent = zl(x.oszczednosc);
      $('n-bud').textContent = zl(x.budzet);
      $('c-bud').textContent = 'budżet systemu, który zwróci się w' + NB + ile(L, 'rok', 'lata', 'lat');
    }
    var html = wiersz('Praca przy transporcie', podstawaPracy(), zl(w.dzis.praca), zl(w.po.praca));
    if (w.energia) {
      html += wiersz('Wózki: amortyzacja, serwis, przeglądy UDT', ile(d.wozki, 'wózek', 'wózki', 'wózków') + ' × ' + zl(d.kosztWozka), zl(w.dzis.wozki), zl(w.po.wozki));
      html += wierszEnergii();
    }
    if (x) {
      html += wiersz('Utrzymanie systemu: serwis, części, energia', Math.round(M.UTRZYMANIE * 100) + NB + '% budżetu rocznie', zl(0), zl(x.utrzymanie));
      html += wiersz('Razem', '', zl(w.dzis.suma), zl(w.po.suma + x.utrzymanie), 'tot');
      html += wiersz('Oszczędność rocznie', '', '', zl(x.oszczednosc), 'sav');
    } else {
      html += wiersz('Razem', '', zl(w.dzis.suma), zl(w.po.suma), 'tot');
    }
    $('t-body').innerHTML = html;
  }

  var seg = document.querySelector('#payback .seg');
  function lata() { var c = seg.querySelector('input:checked'); return c ? Number(c.value) : 2; }
  seg.addEventListener('change', function () { render(lata()); });
  render(lata());
})();
