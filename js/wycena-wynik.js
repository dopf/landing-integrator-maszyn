// Wycena A, wynik (wycena-wynik.html). Czyta odpowiedzi z adresu strony, liczy je w js/model-kosztow.js
// i wypełnia cenę, termin, zwrot, tabelę rozbicia ceny i zakres. Zwrot liczy z odpowiedzi kalkulatora B2.
(function () {
  'use strict';
  var M = window.SynergyModel, UI = window.SynergyUI;
  if (!M || !UI || !document.getElementById('wycena-liczby')) return;

  var NB = ' ';
  function $(id) { return document.getElementById(id); }
  function zl(n) { return UI.formatNum(n) + NB + 'zł'; }
  function tys(n) { return UI.formatNum(Math.round(n / 1000)); }
  function dziesietna(n) { return n.toFixed(1).replace('.', ','); }
  function odmiana(n, jeden, kilka, wiele) {
    if (n === 1) return jeden;
    var j = n % 10, d = n % 100;
    return j >= 2 && j <= 4 && (d < 12 || d > 14) ? kilka : wiele;
  }
  // 45 s, 4 min, 1 h 20 min, 35 h
  function czas(s) {
    if (s < 60) return Math.round(s) + NB + 's';
    var min = Math.round(s / 60);
    if (min < 60) return min + NB + 'min';
    var h = Math.floor(min / 60), r = min % 60;
    if (h >= 10 || r === 0) return Math.round(s / 3600) + NB + 'h';
    return h + NB + 'h ' + r + NB + 'min';
  }
  function zakresTxt(od, doo, f) { return od === doo ? f(od) : f(od) + '–' + f(doo); }
  function liczbaZJednostka(el, wartosc, jednostka) {
    el.innerHTML = '<span class="v"></span> <small></small>';   // spacja: tu jednostka może zejść do nowego wiersza
    el.querySelector('.v').textContent = wartosc;
    el.querySelector('small').textContent = jednostka;
  }
  function lista(el, punkty) {
    el.innerHTML = '';
    punkty.forEach(function (p) {
      var li = document.createElement('li');
      if (typeof p === 'string') li.textContent = p; else li.appendChild(p);
      el.appendChild(li);
    });
  }

  var search = window.location.search;
  var b2 = M.maB2(search) ? M.zParametrow(search).dane : null;
  var wej = M.zParametrowA(search, b2 && b2.transport);
  var a = wej.dane;
  var wB2 = b2 ? M.liczB2(b2) : null;
  var prz = wB2 ? wB2.przewozy : null;
  var linie = prz ? prz.linie : 1;
  var w = M.liczA(a, wB2 ? wB2.brutto : null, linie);

  // ---------- nagłówek i liczby ----------
  $('dane-przykladowe').hidden = !wej.przyklad;
  $('h-ladunek').textContent = w.palety ? 'palet' : 'pojemników i' + NB + 'kartonów';
  $('zmien').href = 'wycena.html?' + (b2 ? M.doParametrow(b2) + '&' : '') + M.doParametrowA(a);

  // od 10 mln zł pokazujemy miliony z jednym miejscem po przecinku, np. 274,8–381,7 mln zł
  if (w.od >= 10000000) {
    var mln = function (n) { return UI.formatNum(Math.round(n / 100000) / 10); };
    liczbaZJednostka($('n-cena'), zakresTxt(w.od, w.do, mln), 'mln' + NB + 'zł');
  } else {
    liczbaZJednostka($('n-cena'), zakresTxt(w.od, w.do, tys), 'tys.' + NB + 'zł');
  }
  $('c-cena').textContent = w.pelna ? 'netto za cały system z integracją' : 'netto za przenośniki z montażem, bez sterowania i CE';
  liczbaZJednostka($('n-termin'), w.termin.od + '–' + w.termin.do, odmiana(w.termin.do, 'tydzień', 'tygodnie', 'tygodni'));
  $('c-termin').textContent = w.pelna ? 'od zamówienia do uruchomienia' : 'od zamówienia do montażu';

  var msg = $('zwrot-msg-t');
  if (w.zwrot) {
    liczbaZJednostka($('n-zwrot'), zakresTxt(w.zwrot.od, w.zwrot.do, dziesietna), 'roku');
  } else {
    $('zwrot-num').hidden = true;
    $('zwrot-msg').hidden = false;
    var b = document.createElement('b'), s = document.createElement('span');
    if (w.bezZwrotu === 'brak-b2') {
      b.textContent = 'Zwrotu nie policzymy bez kosztu obecnego transportu.';
      var link = document.createElement('a');
      link.href = 'oszacuj-koszt.html';
      link.textContent = 'Policz koszt obecnego transportu';
      s.appendChild(link);
    } else if (w.bezZwrotu === 'mechanika') {
      b.textContent = 'Zwrot policzymy na rozmowie,';
      s.textContent = 'bo sterowanie i CE są po Twojej stronie.';
    } else {
      b.textContent = 'Przy tych danych system nie zwróci się w ciągu ' + M.A.ZWROT_MAX + ' lat.';
      s.textContent = 'Porozmawiaj z inżynierem: czasem wystarczy krótsza trasa albo mniej miejsc odbioru.';
    }
    msg.appendChild(b); msg.appendChild(document.createTextNode(' ')); msg.appendChild(s);
  }

  // ---------- tabela rozbicia ceny ----------
  // Trzy grupy zamiast pozycji, bez stawek i procentów: z kwot pojedynczych pozycji dałoby się
  // wyliczyć narzut (Rafał 2026-12-06: „to trzeba trochę utajnić”, potem wybrał grupowanie).
  // Kolumna „Zakres” mówi, co jest w grupie, i podaje tylko ilości.
  var P = w.pozycje;
  var rows = [];
  function row(nazwa, zakres, kwota, klasa) { rows.push([nazwa, zakres, kwota, klasa]); }
  function suma(klucze) { return klucze.reduce(function (s, k) { return s + (P[k] || 0); }, 0); }
  var ln = linie > 1 ? ', ' + linie + NB + odmiana(linie, 'linia', 'linie', 'linii') : '';
  var ciezkie = w.mnoznik !== 1 ? ', palety do 1500' + NB + 'kg' : '';

  // skąd liczba linii: z przewozów policzonych w kalkulatorze
  var notaLinie = $('nota-linie');
  if (notaLinie) {
    if (prz && prz.paletNaGodzine !== null) {
      notaLinie.textContent = 'Liczba linii: ' + linie + '. Dziś ' + prz.wozkiPracujace + NB + odmiana(prz.wozkiPracujace, 'wózek przewozi', 'wózki przewożą', 'wózków przewozi') +
        ' około ' + UI.formatNum(Math.round(prz.paletNaGodzine)) + NB + 'palet na godzinę (trasa ' + UI.formatNum(b2.trasa) + NB + 'm), a jedna linia przenośnika przejmie około ' +
        M.LINIA_PALET_H + NB + 'palet na godzinę.';
    } else {
      notaLinie.textContent = b2 ? 'Liczba linii: 1. Przy przenoszeniu ręcznym nie liczymy palet na godzinę.' : 'Liczba linii: 1. Bez danych z kalkulatora nie wiemy, ile palet przewozisz dziś.';
    }
  }
  var S = w.strefy;
  var mech = [(w.palety ? 'przenośniki rolkowe' : 'przenośniki rolkowe do pojemników') + ' (' + UI.formatNum(a.dlugosc) + NB + 'm trasy' + ln + ciezkie + ')'];
  if (a.skrety > 0) mech.push('krzyżówki i obrotnice (' + a.skrety + NB + odmiana(a.skrety, 'zmiana', 'zmiany', 'zmian') + ' kierunku' + (linie > 1 ? ' na każdej linii' : '') + ')');
  mech.push(a.miejsca + NB + odmiana(a.miejsca, 'miejsce', 'miejsca', 'miejsc') + ' odbioru i podania');
  row('Mechanika', mech.join(', '), suma(['przenosniki', 'kierunki', 'miejsca']));
  var ogr = P.ogrodzenie ? 'ogrodzenie strefy szybkiej jazdy z bramkami po obu stronach trasy (' +
    UI.formatNum(Math.round(S.metryOgrodzenia)) + NB + 'm trasy' + ln + ')' : '';
  var trasaTxt = UI.formatNum(a.dlugosc * linie) + NB + 'm trasy';
  if (w.pelna) {
    var ster = ['szafa, PLC, HMI, oprogramowanie', 'ocena ryzyka, osłony, kurtyny, deklaracja CE'];
    if (ogr) ster.push(ogr);
    if (w.wms) ster.push('połączenie z WMS');
    row('Sterowanie i bezpieczeństwo', ster.join(', '), suma(['sterowanie', 'ce', 'ogrodzenie', 'wms']));
    row('Projekt, montaż i uruchomienie', 'projekt, montaż w Twojej hali (' + trasaTxt + '), uruchomienie, testy, szkolenie operatorów i utrzymania ruchu', suma(['projekt', 'montaz', 'uruchomienie', 'szkolenie']));
  } else {
    if (ogr) row('Bezpieczeństwo', ogr, suma(['ogrodzenie']));
    row('Projekt i montaż mechaniczny', 'projekt przenośników i układu trasy, montaż w Twojej hali (' + trasaTxt + ')', suma(['projekt', 'montaz']));
  }
  row('Razem', '', w.cena, 'tot');

  // czas przejazdu palety z A do B: wolno przy ludziach, szybko za ogrodzeniem
  var notaCzas = $('nota-czas');
  if (notaCzas) {
    notaCzas.hidden = !S;
    if (S) {
      var ms = function (v) { return String(v).replace('.', ',') + NB + 'm/s'; };
      var czesci = [];
      if (S.metryZLudzmi > 0) czesci.push(UI.formatNum(Math.round(S.metryZLudzmi)) + NB + 'm w strefie z ludźmi przy ' + ms(a.vWolna));
      if (S.metryOgrodzenia > 0) czesci.push(UI.formatNum(Math.round(S.metryOgrodzenia)) + NB + 'm za ogrodzeniem przy ' + ms(a.vSzybka));
      notaCzas.textContent = 'Przejazd palety z punktu A do punktu B: około ' + czas(S.czasS) + ' (' + czesci.join(', ') + ').';
    }
  }
  var body = $('t-body');
  body.innerHTML = '';
  rows.forEach(function (r) {
    var tr = document.createElement('tr');
    if (r[3]) tr.className = r[3];
    [r[0], r[1], zl(r[2])].forEach(function (t, i) {
      var td = document.createElement('td');
      td.textContent = t;
      if (i === 2) td.className = 'n';
      // na telefonie kolumna „Podstawa” znika, a jej treść stoi pod nazwą pozycji
      if (i === 0 && r[1]) {
        var sub = document.createElement('span');
        sub.className = 'sub';
        sub.textContent = r[1];
        td.appendChild(sub);
      }
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  $('t-cena').textContent = zl(w.cena);

  // ---------- zakres ----------
  var wZakresie, poza = ['Prace budowlane i fundamenty.', 'Doprowadzenie zasilania do szafy.', 'Demontaż obecnych urządzeń.'];
  var ustal = ['Wydajność i wymiary ładunku.'];
  if (w.pelna) {
    wZakresie = ['Przenośniki, krzyżówki i obrotnice, miejsca odbioru i podania.', 'Sterowanie i szafa.',
      'Ocena ryzyka i deklaracja zgodności CE dla całego systemu.', 'Projekt, montaż, uruchomienie, szkolenie, dokumentacja.'];
    if (w.wms) wZakresie.push('Połączenie z WMS.');
    if (a.wms === 'nie') poza.push('Połączenie z WMS.');
    if (a.wms === 'niewiem') ustal.push('Połączenie z WMS: może dodać około 60 tys. zł i 2 tygodnie.');
  } else {
    var dekl = document.createElement('span');
    dekl.appendChild(document.createTextNode('Deklaracja włączenia maszyny nieukończonej ('));
    var eur = document.createElement('a');
    eur.href = 'https://eur-lex.europa.eu/eli/dir/2006/42/oj';
    eur.textContent = 'dyrektywa 2006/42/WE';
    eur.rel = 'noopener';
    dekl.appendChild(eur);
    dekl.appendChild(document.createTextNode('; od 20.01.2027 rozporządzenie 2023/1230).'));
    wZakresie = ['Przenośniki, krzyżówki i obrotnice, miejsca odbioru i podania.', 'Projekt i montaż mechaniczny.', dekl];
    poza.push('Sterowanie oraz ocena ryzyka i deklaracja zgodności CE dla całości. Robi je klient albo inny integrator.');
  }
  if (P.ogrodzenie) wZakresie.splice(1, 0, 'Ogrodzenie strefy szybkiej jazdy z bramkami.');
  if (w.palety) ustal.push('Prędkości i granice stref: ostatecznie ustali je ocena ryzyka.');
  if (w.palety && a.masa === 'niewiem') ustal.push('Masa palety: liczymy jak do 1000 kg.');
  if (a.poziom === 'zmienia') ustal.push('Winda albo antresola: nie ma ich w tej kwocie.');
  lista($('l-w'), wZakresie);
  lista($('l-poza'), poza);
  lista($('l-ustal'), ustal);
})();
