// Model kosztów Synergy Engineering (quest Prototype Forge).
// Jawne wzory z PROTOTYP.md, sekcja 3. Liczy przeglądarka, bez AI i bez serwera.
// Każda stała ma komentarz: skąd jest i jaką odznakę dostaje na stronie.
// Ten sam plik działa w Node (testy przypadków T1–T4 z PROTOTYP.md, sekcja 5).
(function (root) {
  'use strict';

  // ---------- stałe ----------
  var GODZINY_ETATU = 1716;  // Szacunek: 2 008 h wymiaru 2026 − 26 dni urlopu × 8 h − 10,5 dnia zwolnień × 8 h
  var GODZINY_ZMIANY = 8;
  var UTRZYMANIE = 0.04;     // Szacunek: 4 % budżetu rocznie (serwis, części, energia systemu)
  var BUTLA_KG = 11;         // butla propan-butan do wózka widłowego

  // Zużycie na godzinę pracy. Szacunek: około 60 % wyniku testu VDI 60
  // (elektryczne 4,4–5,8 kWh/h; Jungheinrich TFG 425 3,6 kg/h; DFG 425 3,5 l/h).
  var ZUZYCIE = {
    elektryczny: { ile: 3,   jedn: 'kWh' },
    gazowy:      { ile: 2,   jedn: 'kg' },
    diesel:      { ile: 2,   jedn: 'l' },
    paletowy:    { ile: 0.5, jedn: 'kWh' }   // bez źródła; mała bateria 24 V
  };

  // Wartości domyślne i granice pól. Te same liczby są w oszacuj-koszt.html (data-min, data-max).
  var POLA = {
    osoby:      { def: 3,     min: 1,    max: 200 },
    zmiany:     { def: 2,     min: 1,    max: 3 },
    dni:        { def: 251,   min: 1,    max: 365 },     // 251 dni roboczych w 2026 r. (Rafał 2026-12-06)
    osobyPo:    { def: 1,     min: 0,    max: 200 },     // dodatkowo najwyżej tyle, ile osób dziś
    kosztMies:  { def: 7500,  min: 1000, max: 50000 },   // Szacunek: mediana 6 260 zł brutto × 1,2048
    wozki:      { def: 3,     min: 1,    max: 100 },
    kosztWozka: { def: 17000, min: 0,    max: 500000 },  // domyślna zależy od rodzaju wózka, niżej
    cenaPradu:  { def: 0.88,  min: 0.3,  max: 3 },       // Źródło: Eurostat, firmy 500–1 999 MWh, I półrocze 2026
    cenaButli:  { def: 70,    min: 30,   max: 300 },     // Szacunek: hurt 54–61 zł netto, detal ok. 95 zł brutto
    cenaOleju:  { def: 5.87,  min: 3,    max: 15 },      // Źródło: e-petrol 25.11.2026, 7,22 zł brutto ÷ 1,23
    trasa:      { def: 70,    min: 5,    max: 50000 }    // odległość z punktu A do punktu B, podaje klient (Rafał 2026-12-06)
  };

  // Ile palet na godzinę przewożą dziś wózki (Rafał 2026-12-06: „klient podaje metry z A do B, a Ty to liczysz”).
  // kurs [s] = 2 × trasa ÷ prędkość + pobranie i odstawienie palety; palety/h = 3600 ÷ kurs × wykorzystanie.
  // Prędkość: w Polsce nie ma jednego limitu ustawowego, ustala go zakład. W halach zwykle 6 km/h,
  // przy ludziach 3 km/h; elektryczne wózki paletowe prowadzone jeżdżą z ładunkiem 4–6 km/h (Szacunek).
  var PREDKOSC = { 'wozki-widlowe': 6 / 3.6, 'wozki-paletowe': 4.5 / 3.6 };   // m/s
  var POBRANIE_S = 60;          // Szacunek: pobranie i odstawienie palety na obu końcach, razem
  var WYKORZYSTANIE = 0.7;      // Szacunek: przerwy, czekanie na paletę, ładowanie albo wymiana butli
  var LINIA_PALET_H = 60;       // Szacunek: przepustowość jednej linii z krzyżówkami i obrotnicami
  // Szacunek: wózek widłowy 14 % × 80 000 zł + serwis 5 000 zł + UDT; wózek paletowy bez źródła.
  var KOSZT_WOZKA = { 'wozki-widlowe': 17000, 'wozki-paletowe': 5000 };

  var TRANSPORT = ['wozki-widlowe', 'wozki-paletowe', 'recznie'];
  var NAPED = ['elektryczny', 'gazowy', 'diesel'];
  var LATA = [1, 2, 3];

  // ---------- pomocnicze ----------
  // Wiersze tabeli zaokrąglamy do 1 000 zł, połówki w górę. Najpierw do pełnych groszy, bo komputer liczy
  // np. 2 × 45 000 × 1,15 jako 103 499,999…, a to musi dać 104 000 zł, nie 103 000 zł.
  function r1000(x) { return Math.round(Math.round(x * 100) / 100 / 1000) * 1000; }

  // Rodzaj energii: elektryczny, gazowy, diesel, paletowy albo null (ręcznie).
  function rodzajEnergii(d) {
    if (d.transport === 'recznie') return null;
    if (d.transport === 'wozki-paletowe') return 'paletowy';
    return d.naped;
  }

  // Cena jednostki zużycia: zł za kWh, za kg gazu albo za litr oleju.
  function cenaJednostki(d) {
    var r = rodzajEnergii(d);
    if (r === 'gazowy') return d.cenaButli / BUTLA_KG;
    if (r === 'diesel') return d.cenaOleju;
    if (r) return d.cenaPradu;
    return 0;
  }

  // Które pola są potrzebne przy danym sposobie transportu i napędzie.
  function potrzebne(d) {
    var p = ['trasa', 'osoby', 'zmiany', 'dni', 'osobyPo', 'kosztMies'];
    var r = rodzajEnergii(d);
    if (r) p.push('wozki', 'kosztWozka');
    if (r === 'elektryczny' || r === 'paletowy') p.push('cenaPradu');
    if (r === 'gazowy') p.push('cenaButli');
    if (r === 'diesel') p.push('cenaOleju');
    return p;
  }

  // ---------- wzory B2 ----------
  // etaty    = osoby × zmiany × dni × 8 h ÷ 1 716 h
  // praca    = etaty × 12 × koszt miesięczny
  // wózki    = liczba wózków × koszt posiadania wózka rocznie
  // energia  = osoby × zmiany × 8 h × dni × zużycie na godzinę × cena jednostki
  function kosztRoczny(d, osoby, liczbaWozkow) {
    var etaty = osoby * d.zmiany * d.dni * GODZINY_ZMIANY / GODZINY_ETATU;
    var praca = r1000(etaty * 12 * d.kosztMies);
    var r = rodzajEnergii(d);
    var wozki = r ? r1000(liczbaWozkow * d.kosztWozka) : 0;
    var energia = r ? r1000(osoby * d.zmiany * GODZINY_ZMIANY * d.dni * ZUZYCIE[r].ile * cenaJednostki(d)) : 0;
    return { osoby: osoby, etaty: etaty, praca: praca, liczbaWozkow: r ? liczbaWozkow : 0, wozki: wozki, energia: energia, suma: praca + wozki + energia };
  }

  // Przewozy dziś i liczba linii przenośnika, które je przejmą. Przy przenoszeniu ręcznym
  // (kartony, nie palety) nie liczymy palet na godzinę: zakładamy jedną linię.
  function przewozy(d) {
    var v = PREDKOSC[d.transport];
    if (!v) return { kurs: null, naWozek: null, wozkiPracujace: 0, paletNaGodzine: null, linie: 1 };
    var kurs = 2 * d.trasa / v + POBRANIE_S;
    var naWozek = 3600 / kurs * WYKORZYSTANIE;
    var pracujace = Math.min(d.osoby, d.wozki);              // jeden operator prowadzi jeden wózek
    var palet = naWozek * pracujace;
    return { kurs: kurs, naWozek: naWozek, wozkiPracujace: pracujace, paletNaGodzine: palet,
             linie: Math.max(1, Math.ceil(palet / LINIA_PALET_H - 1e-9)) };
  }

  // BUDŻET      = lata × OSZCZĘDNOŚĆ BRUTTO ÷ (1 + 4 % × lata)
  // utrzymanie  = 4 % × BUDŻET
  // OSZCZĘDNOŚĆ = OSZCZĘDNOŚĆ BRUTTO − utrzymanie;  BUDŻET = lata × OSZCZĘDNOŚĆ
  function liczB2(d) {
    var dzis = kosztRoczny(d, d.osoby, d.wozki);
    // wózków ubywa w tej samej proporcji co osób, w górę (− 1e-9 chroni przed błędem zaokrąglenia, np. 3 × 1 ÷ 3)
    var wozkiPo = rodzajEnergii(d) ? Math.ceil(d.wozki * d.osobyPo / d.osoby - 1e-9) : 0;
    var po = kosztRoczny(d, d.osobyPo, wozkiPo);
    var brutto = dzis.suma - po.suma;
    var lata = {};
    LATA.forEach(function (L) {
      if (brutto <= 0) { lata[L] = null; return; }
      var utrzymanie = r1000(UTRZYMANIE * L * brutto / (1 + UTRZYMANIE * L));
      var oszczednosc = brutto - utrzymanie;
      lata[L] = { utrzymanie: utrzymanie, oszczednosc: oszczednosc, budzet: L * oszczednosc };
    });
    return {
      dane: d, energia: rodzajEnergii(d), dzis: dzis, po: po,
      brutto: brutto, brakOszczednosci: brutto <= 0, lata: lata, przewozy: przewozy(d)
    };
  }

  // ---------- odpowiedzi w adresie strony ----------
  // Kalkulator przekazuje odpowiedzi do wyniku w adresie, np. wynik.html?transport=wozki-widlowe&osoby=3…
  // Niczego nie zapisujemy ani nie wysyłamy.
  function domyslne(transport) {
    var d = { transport: transport || 'wozki-widlowe', naped: 'elektryczny' };
    Object.keys(POLA).forEach(function (k) { d[k] = POLA[k].def; });
    d.kosztWozka = KOSZT_WOZKA[d.transport] || POLA.kosztWozka.def;
    return d;
  }

  var CALKOWITE = ['osoby', 'zmiany', 'dni', 'osobyPo', 'wozki', 'trasa'];   // liczby osób, zmian, dni i wózków

  function poprawna(k, v, d) {
    var p = POLA[k];
    if (typeof v !== 'number' || !isFinite(v) || v < p.min || v > p.max) return false;
    if (CALKOWITE.indexOf(k) >= 0 && Math.round(v) !== v) return false;
    if (k === 'osobyPo' && v > d.osoby) return false;
    return true;
  }

  // Zwraca { dane, przyklad }. przyklad = true, gdy brakuje potrzebnej odpowiedzi albo jest błędna:
  // wtedy wstawiamy wartość domyślną, a wynik dostaje odznakę „Dane przykładowe”.
  function zParametrow(search) {
    var p = new URLSearchParams(search || '');
    var t = p.get('transport');
    var przyklad = TRANSPORT.indexOf(t) < 0;
    var d = domyslne(przyklad ? 'wozki-widlowe' : t);
    if (d.transport === 'wozki-widlowe') {
      var n = p.get('naped');
      if (NAPED.indexOf(n) >= 0) d.naped = n; else przyklad = true;
    }
    potrzebne(d).forEach(function (k) {
      var raw = p.get(k);
      var v = raw === null || raw.trim() === '' ? NaN : Number(raw);
      if (poprawna(k, v, d)) d[k] = v;
      else {
        przyklad = true;
        if (k === 'osobyPo') d.osobyPo = Math.min(POLA.osobyPo.def, d.osoby);
      }
    });
    return { dane: d, przyklad: przyklad };
  }

  function doParametrow(d) {
    var p = new URLSearchParams();
    p.set('transport', d.transport);
    if (d.transport === 'wozki-widlowe') p.set('naped', d.naped);
    potrzebne(d).forEach(function (k) { p.set(k, String(d[k])); });
    return p.toString();
  }

  // =====================================================================
  // Model A: ogólna wycena systemu (PROTOTYP.md, sekcja 4).
  // Stawki to Założenie Synergy: fikcyjna firma, liczby wpisał agent, Rafał przyjął 2026-11-29.
  // =====================================================================
  var STAWKI_A = {
    palety:    { metr: 4000, kierunek: 45000, miejsce: 20000 },
    pojemniki: { metr: 1800, kierunek: 12000, miejsce: 6000 }
  };
  var A = {
    MNOZNIK_CIEZKIE: 1.15,  // palety 1000–1500 kg: przenośnik, krzyżówki i obrotnice
    STEROWANIE: 0.25,       // szafa, PLC, HMI, okablowanie, oprogramowanie: 25 % mechaniki
    CE_STALA: 30000,        // ocena ryzyka, osłony, kurtyny z mutingiem, dokumentacja, deklaracja
    CE_MIEJSCE: 10000,      // + za każde miejsce odbioru lub podania
    PROJEKT: 0.10,          // projekt i inżynieria: 10 % (mechanika + sterowanie); sama mechanika: 10 % mechaniki
    MONTAZ: 0.15,           // montaż: 15 % mechaniki; sama mechanika: 10 % mechaniki
    MONTAZ_MECH: 0.10,
    URUCHOMIENIE: 35000,
    SZKOLENIE: 8000,
    WMS: 60000,
    // Ogrodzenie strefy szybkiej jazdy: 400 zł za metr ogrodzenia (Rafał 2026-12-06), panele, bramki, montaż.
    // Ogrodzenie stoi po obu stronach przenośnika, więc metr trasy to 2 metry ogrodzenia (założenie agenta).
    OGRODZENIE_M: 400,
    OGRODZENIE_STRONY: 2,
    DOL: 0.90, GORA: 1.25,  // widełki ceny: od −10 % do +25 %, do pełnych 10 000 zł
    ZWROT_MAX: 5            // dłuższy zwrot: komunikat, że system się nie zwróci
  };
  var POLA_A = {
    dlugosc: { def: 70, min: 5, max: 50000 },   // do 50 km (Rafał 2026-12-06)
    skrety:  { def: 2,  min: 0, max: 20 },
    miejsca: { def: 3,  min: 2, max: 20 },
    // Prędkość palet (Rafał 2026-12-06): wolno w strefie z ludźmi, szybko za ogrodzeniem.
    // Zakresy z kart producentów przenośników palet (Interroll PM 9720: 0,1–0,5 m/s). Limit ustala ocena ryzyka.
    vWolna:     { def: 0.2, min: 0.1, max: 0.3, dec: true },   // m/s
    vSzybka:    { def: 0.4, min: 0.3, max: 0.5, dec: true },   // m/s
    ogrodzenie: { def: 50,  min: 0,   max: 100 }               // % trasy za ogrodzeniem
  };
  var WYBORY_A = {
    ladunek: ['palety-eur', 'palety-przem', 'pojemniki'],
    masa:    ['do1000', 'do1500', 'niewiem'],
    poziom:  ['jeden', 'zmienia'],
    zakres:  ['pelna', 'mechanika'],
    wms:     ['nie', 'tak', 'niewiem']
  };

  function domyslneA(transport) {
    return {
      ladunek: transport === 'recznie' ? 'pojemniki' : 'palety-eur',
      masa: 'do1000', dlugosc: 70, skrety: 2, miejsca: 3,
      vWolna: POLA_A.vWolna.def, vSzybka: POLA_A.vSzybka.def, ogrodzenie: POLA_A.ogrodzenie.def,
      poziom: 'jeden', zakres: 'pelna', wms: 'nie'
    };
  }
  function potrzebneA(a) {
    var p = ['ladunek', 'dlugosc', 'skrety', 'miejsca', 'poziom', 'zakres'];
    if (a.ladunek !== 'pojemniki') p.push('masa', 'vWolna', 'vSzybka', 'ogrodzenie');
    if (a.zakres === 'pelna') p.push('wms');
    return p;
  }

  function zParametrowA(search, transport) {
    var p = new URLSearchParams(search || '');
    var a = domyslneA(transport);
    var przyklad = false;
    if (WYBORY_A.ladunek.indexOf(p.get('ladunek')) >= 0) a.ladunek = p.get('ladunek'); else przyklad = true;
    if (WYBORY_A.zakres.indexOf(p.get('zakres')) >= 0) a.zakres = p.get('zakres'); else przyklad = true;
    potrzebneA(a).forEach(function (k) {
      if (k === 'ladunek' || k === 'zakres') return;
      var raw = p.get(k);
      if (WYBORY_A[k]) {
        if (WYBORY_A[k].indexOf(raw) >= 0) a[k] = raw; else przyklad = true;
      } else {
        var v = raw === null || raw.trim() === '' ? NaN : Number(raw);
        var f = POLA_A[k];
        if (isFinite(v) && (f.dec || Math.round(v) === v) && v >= f.min && v <= f.max) a[k] = v; else przyklad = true;
      }
    });
    return { dane: a, przyklad: przyklad };
  }
  function doParametrowA(a) {
    var p = new URLSearchParams();
    potrzebneA(a).forEach(function (k) { p.set(k, String(a[k])); });
    return p.toString();
  }

  // Czy w adresie są poprawne odpowiedzi z kalkulatora B2 (potrzebne do zwrotu).
  function maB2(search) {
    var p = new URLSearchParams(search || '');
    return p.has('transport') && !zParametrow(search).przyklad;
  }

  // mechanika = metry × stawka × mnożnik + zmiany kierunku × stawka × mnożnik + miejsca × stawka
  // pełna integracja: + sterowanie + bezpieczeństwo i CE + projekt + montaż + uruchomienie + szkolenie (+ WMS)
  // sama mechanika:   + projekt 10 % mechaniki + montaż mechaniczny 10 % mechaniki
  // Procenty liczymy od zaokrąglonych wierszy, które widać w tabeli, żeby tabela się sumowała.
  // linie: liczba równoległych linii przenośnika z kalkulatora B2 (przewozy dziś ÷ 60 palet/h); bez B2 jedna.
  function liczA(a, brutto, linie) {
    linie = linie || 1;
    var palety = a.ladunek !== 'pojemniki';
    var s = STAWKI_A[palety ? 'palety' : 'pojemniki'];
    var mn = palety && a.masa === 'do1500' ? A.MNOZNIK_CIEZKIE : 1;
    var pelna = a.zakres === 'pelna';
    var wms = pelna && a.wms === 'tak';
    var poz = {};
    poz.przenosniki = r1000(a.dlugosc * s.metr * mn * linie);
    poz.kierunki = r1000(a.skrety * s.kierunek * mn * linie);
    poz.miejsca = r1000(a.miejsca * s.miejsce);
    var mechanika = poz.przenosniki + poz.kierunki + poz.miejsca;
    // Prędkości i ogrodzenie pytamy tylko przy paletach. Ogrodzenie nie wchodzi do mechaniki
    // (nie liczymy od niego sterowania, projektu ani montażu przenośników).
    var strefy = null;
    if (palety) {
      var mOgr = a.dlugosc * a.ogrodzenie / 100, mLudzie = a.dlugosc - mOgr;
      strefy = { metryOgrodzenia: mOgr, metryZLudzmi: mLudzie,
                 czasS: mLudzie / a.vWolna + mOgr / a.vSzybka };   // przejazd jednej palety z A do B
      strefy.metryPlotu = mOgr * A.OGRODZENIE_STRONY * linie;
      if (mOgr > 0) poz.ogrodzenie = r1000(strefy.metryPlotu * A.OGRODZENIE_M);
    }
    if (pelna) {
      poz.sterowanie = r1000(A.STEROWANIE * mechanika);
      poz.ce = A.CE_STALA + A.CE_MIEJSCE * a.miejsca;
      poz.projekt = r1000(A.PROJEKT * (mechanika + poz.sterowanie));
      poz.montaz = r1000(A.MONTAZ * mechanika);
      poz.uruchomienie = A.URUCHOMIENIE;
      poz.szkolenie = A.SZKOLENIE;
      if (wms) poz.wms = A.WMS;
    } else {
      poz.projekt = r1000(A.PROJEKT * mechanika);
      poz.montaz = r1000(A.MONTAZ_MECH * mechanika);
    }
    var cena = 0;
    Object.keys(poz).forEach(function (k) { cena += poz[k]; });
    var od = Math.floor(cena * A.DOL / 10000 + 1e-9) * 10000;
    var doo = Math.ceil(cena * A.GORA / 10000 - 1e-9) * 10000;

    // termin [tyg.] = 12 + w górę(metry ÷ 20) + zmiany kierunku (+ 2 przy WMS) (− 4 przy samej mechanice)
    // Montaż: do 500 m jedna ekipa, 20 m na tydzień. Dłuższą trasę montuje kilka ekip naraz,
    // razem 100 m na tydzień (Założenie Synergy 2026-12-06, do sprawdzenia przez Rafała).
    var metry = a.dlugosc * linie;   // każda linia to osobna trasa do zmontowania
    var montaz = Math.ceil(Math.min(metry, 500) / 20 - 1e-9) + Math.ceil(Math.max(metry - 500, 0) / 100 - 1e-9);
    var termin = 12 + montaz + a.skrety + (wms ? 2 : 0) - (pelna ? 0 : 4);

    // zwrot [lata] = cena ÷ (OSZCZĘDNOŚĆ BRUTTO z B2 − 4 % × cena), osobno dla obu końców widełek
    var zwrot = null, bezZwrotu = null;
    if (!pelna) bezZwrotu = 'mechanika';
    else if (brutto === null || brutto === undefined) bezZwrotu = 'brak-b2';
    else {
      var mOd = brutto - UTRZYMANIE * od, mDo = brutto - UTRZYMANIE * doo;
      var zOd = mOd > 0 ? od / mOd : Infinity, zDo = mDo > 0 ? doo / mDo : Infinity;
      if (zOd > A.ZWROT_MAX || !isFinite(zDo)) bezZwrotu = 'nie-zwraca';
      else zwrot = { od: Math.round(zOd * 10) / 10, do: Math.round(zDo * 10) / 10 };
    }
    return {
      dane: a, palety: palety, mnoznik: mn, pelna: pelna, wms: wms, stawki: s,
      pozycje: poz, mechanika: mechanika, strefy: strefy, cena: cena, od: od, do: doo,
      termin: { od: termin, do: termin + 6 }, zwrot: zwrot, bezZwrotu: bezZwrotu
    };
  }

  var api = {
    STAWKI_A: STAWKI_A, A: A, POLA_A: POLA_A, WYBORY_A: WYBORY_A,
    domyslneA: domyslneA, potrzebneA: potrzebneA, zParametrowA: zParametrowA, doParametrowA: doParametrowA,
    maB2: maB2, liczA: liczA, przewozy: przewozy,
    PREDKOSC: PREDKOSC, POBRANIE_S: POBRANIE_S, WYKORZYSTANIE: WYKORZYSTANIE, LINIA_PALET_H: LINIA_PALET_H,
    POLA: POLA, KOSZT_WOZKA: KOSZT_WOZKA, ZUZYCIE: ZUZYCIE, LATA: LATA,
    GODZINY_ETATU: GODZINY_ETATU, GODZINY_ZMIANY: GODZINY_ZMIANY, UTRZYMANIE: UTRZYMANIE, BUTLA_KG: BUTLA_KG,
    CALKOWITE: CALKOWITE, domyslne: domyslne, potrzebne: potrzebne, rodzajEnergii: rodzajEnergii,
    liczB2: liczB2, zParametrow: zParametrow, doParametrow: doParametrow
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SynergyModel = api;
})(this);
