# Prototyp: od kosztu transportu do ogólnej wyceny

**Quest:** Prototype Forge (Q3.2-OWN0). **Wersja:** v1 do przeglądu, 2026-11-24. **Gałąź:** `prototype-forge` (powstanie w etapie 2).
**Decyzja:** Rafał, 2026-11-16 i 2026-11-24: ścieżka B2 i A, bez zmiany zakresu. Okres zwrotu 1, 2 albo 3 lata. Zamiast stałych 75% oszczędności model liczy z realnych składników.

Firma Synergy Engineering jest fikcyjna. Każda liczba ma jedną z odznak:
- **Źródło:** wartość z publicznych danych, link w sekcji 7.
- **Szacunek:** przybliżenie agenta oparte na źródłach, które nie podają tej liczby wprost.
- **Założenie Synergy:** stawka fikcyjnej firmy. Wpisał ją agent, poprawia Rafał.

LLM niczego tu nie liczy. Wszystkie kwoty pochodzą z wzorów poniżej (`rules.md`).

---

## 1. Brief prototypu (6 pytań z Live 5)

**1. Dla kogo i w jakiej sytuacji?**
Kierownik utrzymania ruchu w zakładzie produkcyjnym. Dyrektor powierzył mu automatyzację transportu palet z linii pakowania do magazynu. Decyzję podejmuje właściciel z dyrektorem finansowym, a zarząd pyta: ile, kiedy i kiedy się zwróci (scenariusz z `materials.md`).

**2. Co sprawdzamy i jakie to zadanie?**
- **Pytanie:** czy kierownik przejdzie od kosztu obecnego transportu do ogólnej wyceny i potrafi na tej podstawie napisać uzasadnienie dla zarządu?
- **Zadanie:** policz, ile kosztuje dziś transport. Poproś o ogólną wycenę. Odczytaj cenę, termin, zakres i zwrot. Napisz 5 zdań uzasadnienia.

**3. Gdzie zaczyna się i kończy ścieżka?**
- Start: `kalkulator.html`.
- Koniec: `wycena-wynik.html` z przyciskiem „Umów rozmowę z inżynierem sprzedaży”.

Ekrany opisuje sekcja 2.

**4. Jakich danych i funkcji potrzebujemy?**
- 8 pól kalkulatora B2 (sekcja 3) i 8 pytań wywiadu A (sekcja 4).
- Dane kontaktowe.
- Model kosztów w kodzie strony.
- Przenoszenie odpowiedzi B2 do A w adresie strony, żeby A policzyło zwrot.

**5. Co symulujemy, a czego nie budujemy?** Zobacz sekcję 6.

**6. Po czym poznamy gotowość do testu?**
Lista z Live 5:
- zadanie da się wykonać od początku do wyniku;
- treści pasują do sytuacji kierownika;
- stany działają (błędy pól, brak oszczędności, brak danych z B2);
- usterki nie przesłaniają problemu;
- znamy granice i elementy symulowane.

**Kryterium sukcesu testu (propozycja):** uzasadnienie dla zarządu zawiera kwotę, termin, zwrot i to, co nie wchodzi w zakres. Powstaje wyłącznie z informacji na ekranach, bez dopisywania „trzeba zapytać”. Przebieg zapisujemy w karcie z `materials.md`.

### Które części Prototype Forge to załatwia

| Krok questa | Gdzie |
|---|---|
| 1. Określ, co chcesz sprawdzić | sekcja 1, pytania 1–2 |
| 2. Wybierz zadanie użytkownika | sekcja 1, pytania 2–3, i sekcja 2 |
| 3. Zdecyduj, co musi działać | sekcje 3, 4 i 6 |
| 4. Zbuduj prototyp z agentem | etapy 2 i 3 |
| 5. Przejdź zadanie samodzielnie | etap 4: Twoje przejście i karta zapisu |
| 6. Pokaż prototyp na Circle | etap 4: szkic posta z sekcji 1 i 6 |

---

## 2. Ścieżka ekranów

| # | Plik | Co widzi kierownik | Zmiana |
|---|---|---|---|
| 1 | `kalkulator.html` | Wejście: po co jest kalkulator, jak liczymy | teksty: 1–3 lata, jawne założenia |
| 2 | `oszacuj-koszt.html` | 3 kroki pytań B2 | nowe pole „osoby po automatyzacji”, koszt pracy miesięcznie zamiast godzinowego |
| 3 | `wynik.html` | Koszt dziś, oszczędność, budżet; tabela „dziś i po automatyzacji” | liczby z odpowiedzi, przełącznik 1/2/3 lata, nowy złoty przycisk |
| 4 | `wycena.html` | 4 kroki: ładunek, trasa, zakres, kontakt | nowy |
| 5 | `wycena-wynik.html` | Cena, termin, zwrot; rozbicie ceny; w zakresie i poza zakresem | nowy |

`index.html`: 5 przycisków „Oszacuj koszt swojej linii” prowadzi do `kalkulator.html`. Teksty zostają bez zmian. Jeśli Rafałowi się nie spodoba, przywracamy poprzednią wersję pliku z gita.

---

## 3. Model B2: ile kosztuje Cię obecny transport

### Pola

| Pole | Domyślnie | Uwagi |
|---|---|---|
| Sposób transportu | wózki widłowe | wózki widłowe, wózki paletowe, ręcznie; „częściowo zautomatyzowany” wyłączony jak dziś |
| Osoby przy transporcie na jednej zmianie | 3 | stanowiska, bez zastępstw |
| Zmiany na dobę | 2 | 1, 2, 3 |
| Dni pracy w roku | 250 | 1–366 |
| **Osoby na zmianę po automatyzacji** (nowe) | 1 | od 0 do liczby osób dziś; zwykle ktoś odbiera palety z końca przenośnika |
| **Miesięczny koszt pracodawcy na osobę** (zamiast stawki godzinowej) | 7 500 zł | wynagrodzenie brutto i składki pracodawcy |
| Liczba wózków | 3 | ukryte przy „ręcznie” |
| Wynajem lub leasing i serwis jednego wózka rocznie | 24 000 zł | ukryte przy „ręcznie” |

### Założenia

| Założenie | Wartość | Odznaka | Skąd |
|---|---|---|---|
| Koszt pracodawcy na osobę | 7 500 zł/mies. | Szacunek | mediana operatora wózka 6 260 zł brutto [S2] × 1,2048 (składki pracodawcy 20,48% [S3]) = 7 542 zł; bez PPK i dodatków |
| Wymiar czasu pracy 2026 | 2 008 h | Źródło | [S4] |
| Urlop | 26 dni | Źródło | Kodeks pracy, art. 154 § 1, staż od 10 lat [S5]; przy krótszym stażu 20 dni |
| Zwolnienia lekarskie | 10,5 dnia roboczego | Szacunek | ZUS: 14,76 dnia kalendarzowego na ubezpieczonego w 2025 r. [S6] × 5/7 |
| **Godziny pracy na etat rocznie** | **1 716 h** | Szacunek | 2 008 − 26 × 8 − 10,5 × 8 |
| Wynajem i serwis wózka | 2 000 zł/mies. | Szacunek | pojedyncze ogłoszenia 990–1 950 zł/mies. [S9]; brak cennika rynkowego |
| Energia wózka widłowego | 3 kWh na godzinę pracy | Szacunek | test VDI 60 dla wózków 2 t: 4,4–5,8 kWh/h [S7]; zwykła zmiana jest mniej intensywna niż test |
| Energia wózka paletowego | 0,5 kWh na godzinę pracy | Szacunek | bez źródła; mała bateria 24 V |
| Cena energii dla firmy | 1,00 zł/kWh netto | Szacunek | URE: sama energia 0,495 zł/kWh netto (gospodarstwa) plus dystrybucja [S8]; średniej dla firm nie znalazłem |
| Utrzymanie systemu: serwis, części, energia | 4% budżetu rocznie | Szacunek | 3% kosztu inwestycji rocznie na utrzymanie przenośników [S10] plus około 1% na energię |

### Wzory

```
etaty            = osoby × zmiany × dni × 8 h ÷ 1 716 h
praca            = etaty × 12 × koszt miesięczny
wózki            = liczba wózków × koszt wózka rocznie          (ręcznie: 0)
energia          = osoby × zmiany × 8 h × dni × kWh na godzinę × 1,00 zł
KOSZT DZIŚ       = praca + wózki + energia

po automatyzacji: te same wzory dla „osób po automatyzacji”;
wózki po         = w górę( liczba wózków × osoby po ÷ osoby )
OSZCZĘDNOŚĆ BRUTTO = KOSZT DZIŚ − koszt po automatyzacji

BUDŻET           = lata × OSZCZĘDNOŚĆ BRUTTO ÷ (1 + 4% × lata)
utrzymanie       = 4% × BUDŻET
OSZCZĘDNOŚĆ      = OSZCZĘDNOŚĆ BRUTTO − utrzymanie
(sprawdzenie: BUDŻET = lata × OSZCZĘDNOŚĆ)
```

- Wiersze tabeli zaokrąglamy do 1 000 zł, a sumy liczymy z zaokrąglonych wierszy, żeby tabela się sumowała.
- Okres zwrotu jest prosty: bez finansowania, amortyzacji i podatków.

### Czego nie liczymy (napiszemy to pod tabelą)

- Szkód i przestojów przez wózki. Bez danych klienta byłaby to liczba z powietrza, dlatego wypadła z wersji System Weaver (było 15 000 zł).
- Kosztów rekrutacji, przestoju na czas montażu i finansowania.
- **Warunek:** oszczędność na pracy jest prawdziwa tylko wtedy, gdy przeniesione osoby zastąpią planowane zatrudnienie albo odejdą naturalnie.

### Stany

- **Brak oszczędności** (osoby po automatyzacji = osoby dziś): zamiast oszczędności i budżetu pokazujemy komunikat. Złotym przyciskiem zostaje „Zmień dane”.
- **Wejście na `wynik.html` bez odpowiedzi** (np. z zakładki): liczymy dla wartości domyślnych i pokazujemy odznakę „Dane przykładowe”.

---

## 4. Model A: ogólna wycena systemu

### Wywiad: 8 pytań i kontakt

| Krok | Pytanie | Odpowiedzi | Domyślnie |
|---|---|---|---|
| 1 Ładunek | Co będzie jechać przenośnikiem? | palety EUR 1200 × 800; palety przemysłowe 1200 × 1000; pojemniki i kartony do 50 kg | palety EUR (przy „ręcznie” w B2: pojemniki) |
| 1 | Masa palety z ładunkiem | do 1000 kg; 1000–1500 kg; nie wiem | do 1000 kg |
| 2 Trasa | Długość trasy | 5–500 m | 70 m |
| 2 | Zmiany kierunku (skręty o 90°) | 0–20 | 2 |
| 2 | Miejsca odbioru i podania | 2–20 | 3 |
| 2 | Czy trasa zmienia poziom? | jeden poziom; zmienia poziom (antresola, winda) | jeden poziom |
| 3 Zakres | Czego potrzebujesz? | pełna integracja; sama mechanika z montażem | pełna integracja |
| 3 | Połączenie z systemem magazynowym (WMS) | tak; nie; nie wiem | nie |
| 4 Kontakt | Imię i nazwisko, firma, e-mail służbowy, telefon, zgoda na kontakt | wymagane; nic nie jest wysyłane ani zapisywane | puste |

### Stawki (Założenie Synergy, do poprawy przez Rafała)

Ceny netto. Publicznych cenników nowych przenośników paletowych nie znalazłem; w sieci są głównie ogłoszenia maszyn używanych [S11].

| Stawka | Palety | Pojemniki i kartony |
|---|---|---|
| Przenośnik rolkowy napędzany, za metr | 4 000 zł | 1 800 zł |
| Zmiana kierunku (krzyżownica, przekładak) | 45 000 zł | 12 000 zł |
| Miejsce odbioru lub podania | 20 000 zł | 6 000 zł |
| Mnożnik dla palet 1000–1500 kg (przenośnik i krzyżownice) | × 1,15 | nie dotyczy |
| Sterowanie: szafa, PLC, HMI, okablowanie, oprogramowanie | 25% mechaniki | tak samo |
| Bezpieczeństwo i CE: ocena ryzyka, osłony, kurtyny z mutingiem, dokumentacja, deklaracja | 30 000 zł + 10 000 zł za każde miejsce odbioru lub podania | tak samo |
| Projekt i inżynieria | 10% (mechanika + sterowanie) | tak samo |
| Montaż | 15% mechaniki | tak samo |
| Uruchomienie i testy | 35 000 zł | tak samo |
| Szkolenie operatorów i utrzymania ruchu | 8 000 zł | tak samo |
| Połączenie z WMS | 60 000 zł | tak samo |
| Widełki ceny | od −10% do +25% | tak samo |

Widełki są niesymetryczne, bo pierwsze szacunki częściej rosną niż maleją.

### Wzory

```
mechanika   = metry × stawka za metr × mnożnik + zmiany kierunku × stawka × mnożnik
              + miejsca × stawka
PEŁNA INTEGRACJA:
  cena      = mechanika + sterowanie + bezpieczeństwo i CE + projekt + montaż
              + uruchomienie + szkolenie (+ WMS, gdy „tak”)
SAMA MECHANIKA:
  cena      = mechanika + projekt 10% mechaniki + montaż mechaniczny 10% mechaniki
widełki     = cena × 0,90 w dół do 10 000 zł  …  cena × 1,25 w górę do 10 000 zł

termin [tyg.] = 12 + w górę(metry ÷ 20) + zmiany kierunku (+ 2 przy WMS) (− 4 przy samej mechanice)
widełki terminu = termin … termin + 6

zwrot [lata] = cena ÷ (OSZCZĘDNOŚĆ BRUTTO z B2 − 4% × cena), osobno dla obu końców widełek
```

### Zakres na ekranie wyniku

- **W zakresie (pełna integracja):** przenośniki, zmiany kierunku, miejsca odbioru i podania, sterowanie i szafa, bezpieczeństwo i deklaracja CE dla całego systemu, projekt, montaż, uruchomienie, szkolenie, dokumentacja. Do tego połączenie z WMS, gdy „tak”.
- **W zakresie (sama mechanika):** przenośniki, zmiany kierunku, miejsca odbioru i podania, projekt, montaż mechaniczny, deklaracja włączenia maszyny nieukończonej.
- **Poza zakresem, zawsze:** prace budowlane i fundamenty, doprowadzenie zasilania do szafy, demontaż obecnych urządzeń (`materials.md`).
- **Poza zakresem przy samej mechanice:** sterowanie oraz ocena ryzyka i deklaracja zgodności CE dla całości. Wtedy robi je klient albo inny integrator; dyrektywa 2006/42/WE [S12], od 20.01.2027 rozporządzenie 2023/1230. Treść informacyjna, nie porada prawna.
- **Do ustalenia na rozmowie:**
  - masa „nie wiem” (liczymy jak do 1000 kg);
  - WMS „nie wiem” (może dodać około 60 tys. zł i 2 tygodnie);
  - zmiana poziomu (winda nie jest w tej kwocie);
  - wydajność i wymiary ładunku (nie pytamy o nie w tej wersji).

### Stany

- **Brak danych z B2** (ktoś wszedł prosto na wycenę): zamiast zwrotu jest komunikat „Zwrotu nie policzymy bez kosztu obecnego transportu” i link do kalkulatora.
- **Sama mechanika:** zwrotu nie liczymy, bo sterowanie i CE są po stronie klienta; ekran to mówi.
- **Zwrot dłuższy niż 5 lat albo oszczędność mniejsza niż utrzymanie:** komunikat, że przy tych danych system się nie zwróci, i propozycja rozmowy.

---

## 5. Przypadki testowe (policzone skryptem, do sprawdzenia w przeglądarce)

### B2

| # | Dane | Koszt dziś | Po automatyzacji (bez utrzymania) | Oszczędność / budżet: 1 rok | 2 lata | 3 lata |
|---|---|---|---|---|---|---|
| T1 | wózki widłowe, 3 os., 2 zmiany, 250 dni, 7 500 zł, 3 wózki × 24 000 zł, po: 1 os. | 737 000 zł (praca 629 000, wózki 72 000, energia 36 000; 6,99 etatu) | 246 000 zł (praca 210 000, 1 wózek 24 000, energia 12 000) | 472 000 / 472 000 zł | 455 000 / 910 000 zł | 438 000 / 1 314 000 zł |
| T2 | ręcznie, 4 os., 1 zmiana, 250 dni, 6 500 zł, po: 1 os. | 364 000 zł | 91 000 zł | 263 000 / 263 000 zł | 253 000 / 506 000 zł | 244 000 / 732 000 zł |
| T3 | jak T1, ale po: 3 os. | 737 000 zł | 737 000 zł | stan „brak oszczędności” | | |
| T4 | wózki paletowe, 2 os., 3 zmiany, 300 dni, 7 000 zł, 2 wózki × 15 000 zł, po: 1 os. | 742 000 zł (8,39 etatu) | 372 000 zł | 356 000 / 356 000 zł | 343 000 / 686 000 zł | 330 000 / 990 000 zł |

Utrzymanie w T1: 19 000, 36 000 i 53 000 zł rocznie dla 1, 2 i 3 lat.

### A

| # | Dane | Cena (suma) | Widełki | Termin | Zwrot z T1 |
|---|---|---|---|---|---|
| A1 | palety EUR do 1000 kg, 70 m, 2 skręty, 3 miejsca, pełna integracja, WMS nie | 759 000 zł | 680–950 tys. zł | 18–24 tyg. | 1,5–2,1 roku |
| A2 | jak A1, ale 1000–1500 kg i WMS tak | 903 000 zł | 810–1 130 tys. zł | 20–26 tyg. | 1,8–2,5 roku |
| A3 | jak A1, ale sama mechanika | 516 000 zł | 460–650 tys. zł | 14–20 tyg. | nie liczymy |
| A4 | pojemniki, 40 m, 1 skręt, 2 miejsca, pełna integracja (z T2) | 239 000 zł | 210–300 tys. zł | 15–21 tyg. | 0,8–1,1 roku |

Rozbicie A1:
- przenośniki 280 000 zł;
- krzyżownice 90 000 zł;
- miejsca odbioru i podania 60 000 zł;
- sterowanie 108 000 zł;
- bezpieczeństwo i CE 60 000 zł;
- projekt 54 000 zł;
- montaż 64 000 zł;
- uruchomienie 35 000 zł;
- szkolenie 8 000 zł.

**Porównanie:** `materials.md` z 16.11 podawał dla tego scenariusza 420–610 tys. zł. Moje stawki dają 680–950 tys. zł. Którą wersję uważasz za bliższą rynkowi, rozstrzygasz Ty.

---

## 6. Co działa naprawdę, a co jest symulacją (do posta na Circle)

**Działa naprawdę:**
- przejście całej ścieżki: 5 ekranów, kroki, walidacja pól;
- obliczenia B2 i A w przeglądarce, według jawnych wzorów, bez AI;
- przełącznik zwrotu 1, 2 i 3 lata;
- zakres i komunikaty zależne od odpowiedzi;
- zwrot w A liczony z danych z B2.

**Przygotowane albo symulowane:**
- stawki wyceny A to fikcyjne stawki Synergy;
- część założeń B2 to szacunki z publicznych danych;
- dane kontaktowe nie są nigdzie wysyłane ani zapisywane;
- klauzula RODO jest atrapą;
- umawianie rozmowy pokazuje tylko komunikat;
- firma jest fikcyjna.

**Nie budujemy:**
- wysyłki zapytania i widoku dla zespołu pierwszego kontaktu;
- PDF z wyceną;
- wyceny windy i antresoli;
- pytań o wydajność i wymiary ładunku;
- asystenta AI.

---

## 7. Źródła

Znalezione w wyszukiwarce 2026-11-24. Liczby pochodzą z wyników wyszukiwania, a samych stron nie otwierałem. W etapie 2, zanim linki trafią na stronę wyniku, otworzę każdy i sprawdzę liczbę.

- [S1] Płaca minimalna 2026: 4 806 zł brutto (Dz.U. 2025 poz. 1242). [bankier.pl](https://www.bankier.pl/wiadomosc/Placa-minimalna-w-gore-od-stycznia-2026-Znamy-stawke-9009373.html). Tylko punkt odniesienia; nie wchodzi do wzorów.
- [S2] Operator wózka widłowego, mediana wynagrodzenia całkowitego 6 260 zł brutto, połowa zarabia 5 590–7 000 zł. Sedlak & Sedlak, Ogólnopolskie Badanie Wynagrodzeń; strona nie podaje roku badania. [wynagrodzenia.pl](https://wynagrodzenia.pl/moja-placa/ile-zarabia-operator-wozka-widlowego)
- [S3] Składki pracodawcy: emerytalna 9,76%, rentowa 6,50%, wypadkowa 1,67% (zależy od firmy, 0,67–3,33%), Fundusz Pracy i Solidarnościowy 2,45%, FGŚP 0,10%, razem 20,48%. [poradnikprzedsiebiorcy.pl](https://poradnikprzedsiebiorcy.pl/-skladki-zus-za-pracownikow-stopy-procentowe-i-zrodla-ich-finansowania-2026)
- [S4] Wymiar czasu pracy 2026: 2 008 h, 251 dni. [infakt.pl](https://www.infakt.pl/blog/wymiar-czasu-pracy-2026-r-pelna-lista-swiat-i-tabele/)
- [S5] Kodeks pracy, art. 154 § 1: 20 dni urlopu przy stażu poniżej 10 lat, 26 dni od 10 lat. [ISAP](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19740240141)
- [S6] ZUS, „Absencja chorobowa w 2025 roku”: 14,76 dnia na jednego ubezpieczonego (2024: 14,65). [zus.pl, PDF](https://www.zus.pl/documents/10182/39590/Raport+Absencja+chorobowa+w+2025+roku.pdf/b2b8893f-049d-0782-1787-415168d381b3?t=1790249197211)
- [S7] Zużycie energii w teście VDI 60, wózki elektryczne 2 t: Yale ERP2.0 4,75–5,8 kWh/h ([karta](https://www.yale.com/globalassets/coms/yale/apac/product-brochures/erp20-35mxlg---tech-guide-builder.pdf)), Hyworth 2 t 4,4 kWh/h ([karta](https://hyworthforklifts.com.au/wp-content/uploads/2024/10/A-Hyworth-Forklifts-Info-Fact-Sheets-2T-3-Wheel-Electric-v1-4.pdf)).
- [S8] Ceny prądu 2026: energia w taryfach URE 495,16 zł/MWh netto, dystrybucja średnio +9,36%. Dotyczy gospodarstw domowych; dla firm średniej nie znalazłem. [infor.pl](https://www.infor.pl/prawo/nowosci-prawne/7482689,ceny-pradu-2026-koniec-z-mrozeniem-ure-gospodarstwa-domowe-zaplaca-w-sumie-3-wiecej-niz-teraz-tanszy-prad-49516-zl-netto-za-1-mwh-drozsza-dystrybucja.html)
- [S9] Wynajem wózków, pojedyncze ogłoszenia z 11.2026:
  - Jungheinrich EJC 14 od 990 zł netto/mies.;
  - Cesab M318 (LPG) od 1 950 zł netto/mies., [otomoto.pl](https://www.otomoto.pl/maszyny-budowlane/oferta/cesab-m318-ID6HTsGx.html).

  To słabe źródło. Lepiej wziąć stawkę z oferty wypożyczalni.
- [S10] Utrzymanie przenośników: 3% kosztu inwestycji rocznie, [analiza stanu Kolorado dla przenośnika w kopalni](https://dnrweblink.state.co.us/DRMSSearch/0/doc/741062/Page9.aspx). Wytyczna CEMA (2% konstrukcji, 5% taśmy) jest znana tylko z [forum](https://www.bulk-online.com/en/node/76766). Źródła dotyczą przenośników taśmowych, nie rolkowych paletowych.
- [S11] Przenośniki paletowe: w ogłoszeniach maszyn używanych są głównie ceny odsprzedaży, np. [machineseeker](https://www.machineseeker.ie/mss/pallet+roller+conveyor?page=2). Cen nowych systemów publicznie nie ma.
- [S12] Dyrektywa 2006/42/WE, deklaracja włączenia maszyny nieukończonej. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2006/42/oj)
- Okres zwrotu: artykuły branżowe podają około 1–2 lat dla prostych systemów przenośnikowych i 3–4 lata dla bardziej złożonych ([Bastian Solutions](https://bastiansolutions.com/blog/roi-factors-in-a-material-handling-automation-project), [TT News](https://ttnews.com/articles/warehouse-automation)). Liczby pochodzą z podsumowania wyszukiwarki i nie sprawdziłem, który artykuł je podaje. Na stronie ich nie używamy.

---

## 8. Pytania do Rafała

1. **Stawki A:** przenośnik paletowy 4 000 zł/m, krzyżownica 45 000 zł, miejsce odbioru lub podania 20 000 zł, sterowanie 25% mechaniki. Czy to blisko rynku?
2. **Wynajem i serwis wózka:** 24 000 zł rocznie. Znasz lepszą liczbę?
3. **Energia wózka:** 3 kWh na godzinę pracy i 1,00 zł/kWh netto. Czy przyjąć wózki elektryczne jako domyślne, czy też LPG?
4. **Utrzymanie systemu:** 4% budżetu rocznie.
5. **Osoby po automatyzacji:** domyślnie 1 na zmianę.
6. **Kryterium sukcesu testu** z sekcji 1, pytanie 6: czy tak je zapisać?
