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
    dni:        { def: 250,   min: 1,    max: 366 },
    osobyPo:    { def: 1,     min: 0,    max: 200 },     // dodatkowo najwyżej tyle, ile osób dziś
    kosztMies:  { def: 7500,  min: 1000, max: 50000 },   // Szacunek: mediana 6 260 zł brutto × 1,2048
    wozki:      { def: 3,     min: 1,    max: 100 },
    kosztWozka: { def: 17000, min: 0,    max: 500000 },  // domyślna zależy od rodzaju wózka, niżej
    cenaPradu:  { def: 0.88,  min: 0.3,  max: 3 },       // Źródło: Eurostat, firmy 500–1 999 MWh, I półrocze 2026
    cenaButli:  { def: 70,    min: 30,   max: 300 },     // Szacunek: hurt 54–61 zł netto, detal ok. 95 zł brutto
    cenaOleju:  { def: 5.87,  min: 3,    max: 15 }       // Źródło: e-petrol 25.11.2026, 7,22 zł brutto ÷ 1,23
  };
  // Szacunek: wózek widłowy 14 % × 80 000 zł + serwis 5 000 zł + UDT; wózek paletowy bez źródła.
  var KOSZT_WOZKA = { 'wozki-widlowe': 17000, 'wozki-paletowe': 5000 };

  var TRANSPORT = ['wozki-widlowe', 'wozki-paletowe', 'recznie'];
  var NAPED = ['elektryczny', 'gazowy', 'diesel'];
  var LATA = [1, 2, 3];

  // ---------- pomocnicze ----------
  function r1000(x) { return Math.round(x / 1000) * 1000; }   // wiersze tabeli zaokrąglamy do 1 000 zł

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
    var p = ['osoby', 'zmiany', 'dni', 'osobyPo', 'kosztMies'];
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
      brutto: brutto, brakOszczednosci: brutto <= 0, lata: lata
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

  var CALKOWITE = ['osoby', 'zmiany', 'dni', 'osobyPo', 'wozki'];   // liczby osób, zmian, dni i wózków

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

  var api = {
    POLA: POLA, KOSZT_WOZKA: KOSZT_WOZKA, ZUZYCIE: ZUZYCIE, LATA: LATA,
    GODZINY_ETATU: GODZINY_ETATU, GODZINY_ZMIANY: GODZINY_ZMIANY, UTRZYMANIE: UTRZYMANIE, BUTLA_KG: BUTLA_KG,
    CALKOWITE: CALKOWITE, domyslne: domyslne, potrzebne: potrzebne, rodzajEnergii: rodzajEnergii,
    liczB2: liczB2, zParametrow: zParametrow, doParametrow: doParametrow
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SynergyModel = api;
})(this);
