# Prototyp: od kosztu transportu do ogólnej wyceny

**Quest:** Prototype Forge (Q3.2-OWN0). **Wersja:** v2 po odpowiedziach Rafała, 2026-11-29. **Gałąź:** `prototype-forge`.
**Decyzja:** Rafał, 2026-11-16 i 2026-11-24: ścieżka B2 i A, bez zmiany zakresu. Okres zwrotu 1, 2 albo 3 lata. Zamiast stałych 75% oszczędności model liczy z realnych składników.
**Decyzja:** Rafał, 2026-11-29: stawki A zostają. Wózki to środek trwały firmy, a nie wynajem. Energię liczymy według napędu wózka, a klient może zmienić jej cenę. Odpowiedzi są w sekcji 8.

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
- 10 pól kalkulatora B2 (sekcja 3) i 8 pytań wywiadu A (sekcja 4).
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
| 4. Zbuduj prototyp z agentem | najpierw kalkulator (ekrany 1–3), potem wycena (ekrany 4–5); małe zmiany sprawdzane w przeglądarce |
| 5. Przejdź zadanie samodzielnie | Twoje przejście ścieżki i karta zapisu |
| 6. Pokaż prototyp na Circle | screenshot do questa i post ze szkicem z sekcji 1 i 6 |

Kroki 1–3 zamknięte 2026-11-29. Dalej numerujemy pracę krokami questa, bez osobnych etapów.

---

## 2. Ścieżka ekranów

| # | Plik | Co widzi kierownik | Zmiana |
|---|---|---|---|
| 1 | `kalkulator.html` | Wejście: po co jest kalkulator, jak liczymy | teksty: 1–3 lata, jawne założenia |
| 2 | `oszacuj-koszt.html` | 3 kroki pytań B2 | nowe pola: napęd wózków, cena energii lub paliwa, osoby po automatyzacji; koszt pracy miesięcznie zamiast godzinowego; koszt posiadania wózka zamiast wynajmu |
| 3 | `wynik.html` | Koszt dziś, oszczędność, budżet; tabela „dziś i po automatyzacji” | liczby z odpowiedzi, przełącznik 1/2/3 lata, nowy złoty przycisk |
| 4 | `wycena.html` | 4 kroki: ładunek, trasa, zakres, kontakt | nowy |
| 5 | `wycena-wynik.html` | Cena, termin, zwrot; rozbicie ceny; w zakresie i poza zakresem | nowy |

`index.html`: 5 przycisków „Oszacuj koszt swojej linii” prowadzi do `kalkulator.html`. Teksty zostają bez zmian. Jeśli Rafałowi się nie spodoba, przywracamy poprzednią wersję pliku z gita.

---

## 3. Model B2: ile kosztuje Cię obecny transport

### Pola

| Pole                                                                 | Domyślnie                                    | Uwagi                                                                                                             |
| -------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Sposób transportu                                                    | wózki widłowe                                | wózki widłowe, wózki paletowe, ręcznie; „częściowo zautomatyzowany” wyłączony jak dziś                            |
| **Napęd wózków widłowych** (nowe)                                    | elektryczny                                  | elektryczny, gazowy (propan-butan), diesel; tylko przy wózkach widłowych. Wózki paletowe liczymy jako elektryczne |
| Osoby przy transporcie na jednej zmianie                             | 3                                            | stanowiska, bez zastępstw                                                                                         |
| Zmiany na dobę                                                       | 2                                            | 1, 2, 3                                                                                                           |
| Dni pracy w roku                                                     | 251                                          | 1–365                                                                                                             |
| **Osoby na zmianę po automatyzacji** (nowe)                          | 1                                            | od 0 do liczby osób dziś; zwykle ktoś odbiera palety z końca przenośnika                                          |
| **Miesięczny koszt pracodawcy na osobę** (zamiast stawki godzinowej) | 7 500 zł                                     | wynagrodzenie brutto i składki pracodawcy                                                                         |
| Liczba wózków                                                        | 3                                            | ukryte przy „ręcznie”                                                                                             |
| **Roczny koszt posiadania jednego wózka** (zamiast wynajmu)          | 17 000 zł (widłowy), 5 000 zł (paletowy)     | amortyzacja, serwis i przeglądy UDT; ukryte przy „ręcznie”                                                        |
| **Cena energii lub paliwa** (nowe)                                   | 0,88 zł/kWh; 70 zł za butlę 11 kg; 5,87 zł/l | netto, zależnie od napędu; ukryte przy „ręcznie”                                                                  |

### Założenia

| Założenie | Wartość | Odznaka | Skąd |
|---|---|---|---|
| Koszt pracodawcy na osobę | 7 500 zł/mies. | Szacunek | mediana operatora wózka 6 260 zł brutto [S2] × 1,2048 (składki pracodawcy 20,48% [S3]) = 7 542 zł; bez PPK i dodatków |
| Wymiar czasu pracy 2026 | 2 008 h | Źródło | [S4] |
| Urlop | 26 dni | Źródło | Kodeks pracy, art. 154 § 1, staż od 10 lat [S5]; przy krótszym stażu 20 dni |
| Zwolnienia lekarskie | 10,5 dnia roboczego | Szacunek | ZUS: 14,76 dnia kalendarzowego na ubezpieczonego w 2025 r. [S6] × 5/7 |
| **Godziny pracy na etat rocznie** | **1 716 h** | Szacunek | 2 008 − 26 × 8 − 10,5 × 8 |
| Koszt posiadania wózka widłowego | 17 000 zł/rok | Szacunek | amortyzacja 14% rocznie [S17] × 80 000 zł (nowe wózki LPG 2,5 t w ogłoszeniach: 72–74 tys. zł netto [S9]) = 11 200 zł; serwis i części 5 000 zł (bez źródła, Rafał przyjął 29.11); badanie okresowe UDT 250–400 zł [S16] |
| Koszt posiadania wózka paletowego | 5 000 zł/rok | Szacunek | bez źródła |
| Prąd: wózek widłowy elektryczny | 3 kWh na godzinę pracy | Szacunek | około 60% wyniku testu VDI 60 dla wózków 2 t: 4,4–5,8 kWh/h [S7]; zwykła zmiana jest spokojniejsza niż test |
| Gaz: wózek widłowy gazowy | 2 kg na godzinę pracy (butla 11 kg na około 5,5 h) | Szacunek | około 60% wyniku testu VDI 60: Jungheinrich TFG 425, 3,6 kg/h [S13] |
| Olej napędowy: wózek widłowy diesel | 2 l na godzinę pracy | Szacunek | około 60% wyniku testu VDI 60: Jungheinrich DFG 425, 3,5 l/h [S13] |
| Prąd: wózek paletowy | 0,5 kWh na godzinę pracy | Szacunek | bez źródła; mała bateria 24 V |
| Cena prądu dla firmy | 0,88 zł/kWh netto | Źródło | Eurostat: firmy zużywające 500–1 999 MWh rocznie, I półrocze 2026, z dystrybucją i opłatami, bez VAT [S8]. Przy 20–499 MWh: 1,12 zł, przy 2 000–19 999 MWh: 0,77 zł |
| Cena butli propan-butan 11 kg | 70 zł netto | Szacunek | hurt: 54–61 zł netto za butlę, wrzesień 2026 [S14]; detal: około 95 zł brutto [S15] |
| Cena oleju napędowego | 5,87 zł/l netto | Źródło | średnia na stacjach 25.11.2026: 7,22 zł/l brutto [S18], podzielone przez 1,23 |
| Utrzymanie systemu: serwis, części, energia | 4% budżetu rocznie | Szacunek | 3% kosztu inwestycji rocznie na utrzymanie przenośników [S10] plus około 1% na energię |

### Wzory

```
etaty            = osoby × zmiany × dni × 8 h ÷ 1 716 h
praca            = etaty × 12 × koszt miesięczny
wózki            = liczba wózków × koszt posiadania wózka rocznie   (ręcznie: 0)
godziny wózków   = osoby × zmiany × 8 h × dni
energia          = godziny wózków × zużycie na godzinę × cena       (ręcznie: 0)
                   elektryczny: 3 kWh × cena za kWh
                   gazowy:      2 kg × cena butli ÷ 11 kg
                   diesel:      2 l × cena za litr
                   paletowy:    0,5 kWh × cena za kWh
KOSZT DZIŚ       = praca + wózki + energia

po automatyzacji: te same wzory dla „osób po automatyzacji”;
wózki po         = w górę( liczba wózków × osoby po ÷ osoby )
OSZCZĘDNOŚĆ BRUTTO = KOSZT DZIŚ − koszt po automatyzacji

BUDŻET           = lata × OSZCZĘDNOŚĆ BRUTTO ÷ (1 + 4% × lata)
utrzymanie       = 4% × BUDŻET
OSZCZĘDNOŚĆ      = OSZCZĘDNOŚĆ BRUTTO − utrzymanie
(sprawdzenie: BUDŻET = lata × OSZCZĘDNOŚĆ)
```

- Wiersze tabeli zaokrąglamy do 1 000 zł (połówki w górę, np. 10 500 zł do 11 000 zł), a sumy liczymy z zaokrąglonych wierszy, żeby tabela się sumowała.
- Wzory są w `js/model-kosztow.js`. Przypadki z sekcji 5 sprawdza w przeglądarce test z 2026-11-29.
- Okres zwrotu jest prosty: bez finansowania, amortyzacji i podatków.

### Czego nie liczymy (napiszemy to pod tabelą)

- Szkód i przestojów przez wózki. Bez danych klienta byłaby to liczba z powietrza, dlatego wypadła z wersji System Weaver (było 15 000 zł).
- Kosztów rekrutacji, przestoju na czas montażu i finansowania.
- Sprzedaży zbędnych wózków po automatyzacji. To jednorazowy wpływ, a nie oszczędność roczna.
- **Wózki zamortyzowane:** jeśli firma nie planuje ich wymiany, amortyzacja nie jest realną oszczędnością. Podpowiedź przy polu mówi, żeby wpisać wtedy tylko serwis i przeglądy.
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
| 3 | Połączenie z systemem magazynowym (WMS), tylko przy pełnej integracji | tak; nie; nie wiem | nie |
| 4 Kontakt | Imię i nazwisko, firma, e-mail służbowy, telefon, zgoda na kontakt | wymagane; nic nie jest wysyłane ani zapisywane | puste |

### Stawki (Założenie Synergy, do poprawy przez Rafała)

Ceny netto. Publicznych cenników nowych przenośników paletowych nie znalazłem; w sieci są głównie ogłoszenia maszyn używanych [S11].

| Stawka | Palety | Pojemniki i kartony |
|---|---|---|
| Przenośnik rolkowy napędzany, za metr | 4 000 zł | 1 800 zł |
| Zmiana kierunku (krzyżówka albo obrotnica) | 45 000 zł | 12 000 zł |
| Miejsce odbioru lub podania | 20 000 zł | 6 000 zł |
| Mnożnik dla palet 1000–1500 kg (przenośnik, krzyżówki i obrotnice) | × 1,15 | nie dotyczy |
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
| T1 | wózki widłowe elektryczne, 3 os., 2 zmiany, 250 dni, 7 500 zł, 3 wózki × 17 000 zł, 0,88 zł/kWh, po: 1 os. (wartości domyślne) | 712 000 zł (praca 629 000, wózki 51 000, prąd 32 000; 6,99 etatu) | 238 000 zł (praca 210 000, 1 wózek 17 000, prąd 11 000) | 456 000 / 456 000 zł | 439 000 / 878 000 zł | 423 000 / 1 269 000 zł |
| T1g | jak T1, ale gazowe, 70 zł za butlę | 833 000 zł (gaz 153 000) | 278 000 zł (gaz 51 000) | 534 000 / 534 000 zł | 514 000 / 1 028 000 zł | 496 000 / 1 488 000 zł |
| T1g2 | jak T1g, ale 90 zł za butlę (zmiana ceny przez klienta) | 876 000 zł (gaz 196 000) | 292 000 zł (gaz 65 000) | 562 000 / 562 000 zł | 541 000 / 1 082 000 zł | 521 000 / 1 563 000 zł |
| T1d | jak T1, ale diesel, 5,87 zł/l | 821 000 zł (olej 141 000) | 274 000 zł (olej 47 000) | 526 000 / 526 000 zł | 506 000 / 1 012 000 zł | 488 000 / 1 464 000 zł |
| T2 | ręcznie, 4 os., 1 zmiana, 250 dni, 6 500 zł, po: 1 os. | 364 000 zł | 91 000 zł | 262 000 / 262 000 zł | 253 000 / 506 000 zł | 244 000 / 732 000 zł |
| T3 | jak T1, ale po: 3 os. | 712 000 zł | 712 000 zł | stan „brak oszczędności” | | |
| T4 | wózki paletowe, 2 os., 3 zmiany, 300 dni, 7 000 zł, 2 wózki × 5 000 zł, 0,88 zł/kWh, po: 1 os. | 721 000 zł (praca 705 000, wózki 10 000, prąd 6 000; 8,39 etatu) | 360 000 zł | 347 000 / 347 000 zł | 334 000 / 668 000 zł | 322 000 / 966 000 zł |

Utrzymanie w T1: 18 000, 35 000 i 51 000 zł rocznie dla 1, 2 i 3 lat.

### A

| # | Dane | Cena (suma) | Widełki | Termin | Zwrot z T1 |
|---|---|---|---|---|---|
| A1 | palety EUR do 1000 kg, 70 m, 2 skręty, 3 miejsca, pełna integracja, WMS nie | 760 000 zł | 680–950 tys. zł | 18–24 tyg. | 1,5–2,2 roku |
| A2 | jak A1, ale 1000–1500 kg i WMS tak | 905 000 zł | 810–1 140 tys. zł | 20–26 tyg. | 1,8–2,7 roku |
| A3 | jak A1, ale sama mechanika | 516 000 zł | 460–650 tys. zł | 14–20 tyg. | nie liczymy |
| A4 | pojemniki, 40 m, 1 skręt, 2 miejsca, pełna integracja (z T2) | 239 000 zł | 210–300 tys. zł | 15–21 tyg. | 0,8–1,1 roku |

Zwrot A1 przy wózkach gazowych (T1g) wynosi 1,3–1,8 roku, a przy wózkach diesla (T1d) 1,3–1,9 roku.

Przypadki A policzone 2026-11-29 w przeglądarce (`js/model-kosztow.js`). Procenty liczymy od zaokrąglonych wierszy, które widać w tabeli, a połówki zaokrąglamy w górę. Dlatego A1 to 760 000 zł, a nie 759 000 zł z pierwszej wersji (montaż 64 500 zł daje 65 000 zł), a A2 to 905 000 zł.

Rozbicie A1:
- przenośniki 280 000 zł;
- krzyżówki i obrotnice 90 000 zł;
- miejsca odbioru i podania 60 000 zł;
- sterowanie 108 000 zł;
- bezpieczeństwo i CE 60 000 zł;
- projekt 54 000 zł;
- montaż 65 000 zł;
- uruchomienie 35 000 zł;
- szkolenie 8 000 zł.

**Porównanie:** `materials.md` z 16.11 podawał dla tego scenariusza 420–610 tys. zł. Stawki agenta dają 680–950 tys. zł. Rafał 29.11: bliższa rynkowi jest wersja ze stawkami agenta. Projekty, które widział, często przekraczały około 1 mln zł, choć to zależy od zakresu.

---

## 6. Co działa naprawdę, a co jest symulacją (do posta na Circle)

**Działa naprawdę:**
- przejście całej ścieżki: 5 ekranów, kroki, walidacja pól;
- obliczenia B2 i A w przeglądarce, według jawnych wzorów, bez AI;
- wybór napędu wózka i własna cena prądu, gazu albo oleju;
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

Znalezione w wyszukiwarce 2026-11-24 i 2026-11-29. Otwarte i sprawdzone 29.11: S8 (dane z API Eurostatu), S13 (karta PDF) i S14 (strona e-petrol). Pozostałe liczby pochodzą z wyników wyszukiwania. W kroku 4, zanim linki trafią na stronę wyniku, otworzę każdy i sprawdzę liczbę.

- [S1] Płaca minimalna 2026: 4 806 zł brutto (Dz.U. 2025 poz. 1242). [bankier.pl](https://www.bankier.pl/wiadomosc/Placa-minimalna-w-gore-od-stycznia-2026-Znamy-stawke-9009373.html). Tylko punkt odniesienia; nie wchodzi do wzorów.
- [S2] Operator wózka widłowego, mediana wynagrodzenia całkowitego 6 260 zł brutto, połowa zarabia 5 590–7 000 zł. Sedlak & Sedlak, Ogólnopolskie Badanie Wynagrodzeń; strona nie podaje roku badania. [wynagrodzenia.pl](https://wynagrodzenia.pl/moja-placa/ile-zarabia-operator-wozka-widlowego)
- [S3] Składki pracodawcy: emerytalna 9,76%, rentowa 6,50%, wypadkowa 1,67% (zależy od firmy, 0,67–3,33%), Fundusz Pracy i Solidarnościowy 2,45%, FGŚP 0,10%, razem 20,48%. [poradnikprzedsiebiorcy.pl](https://poradnikprzedsiebiorcy.pl/-skladki-zus-za-pracownikow-stopy-procentowe-i-zrodla-ich-finansowania-2026)
- [S4] Wymiar czasu pracy 2026: 2 008 h, 251 dni. [infakt.pl](https://www.infakt.pl/blog/wymiar-czasu-pracy-2026-r-pelna-lista-swiat-i-tabele/)
- [S5] Kodeks pracy, art. 154 § 1: 20 dni urlopu przy stażu poniżej 10 lat, 26 dni od 10 lat. [ISAP](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19740240141)
- [S6] ZUS, „Absencja chorobowa w 2025 roku”: 14,76 dnia na jednego ubezpieczonego (2024: 14,65). [zus.pl, PDF](https://www.zus.pl/documents/10182/39590/Raport+Absencja+chorobowa+w+2025+roku.pdf/b2b8893f-049d-0782-1787-415168d381b3?t=1790249197211)
- [S7] Zużycie energii w teście VDI 60, wózki elektryczne 2 t: Yale ERP2.0 4,75–5,8 kWh/h ([karta](https://www.yale.com/globalassets/coms/yale/apac/product-brochures/erp20-35mxlg---tech-guide-builder.pdf)), Hyworth 2 t 4,4 kWh/h ([karta](https://hyworthforklifts.com.au/wp-content/uploads/2024/10/A-Hyworth-Forklifts-Info-Fact-Sheets-2T-3-Wheel-Electric-v1-4.pdf)).
- [S8] Eurostat, ceny prądu dla odbiorców innych niż gospodarstwa domowe (zbiór `nrg_pc_205`), Polska, I półrocze 2026, w złotych, bez VAT i podatków podlegających odliczeniu. Zużycie 20–499 MWh rocznie: 1,1243 zł/kWh; 500–1 999 MWh: 0,8780 zł/kWh; 2 000–19 999 MWh: 0,7685 zł/kWh. [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205/default/table)
- [S9] Nowe wózki widłowe LPG 2,5 t, pojedyncze ogłoszenia z 11.2026: Heli CPYD25, 74 000 zł netto ([otomoto.pl](https://www.otomoto.pl/oferta/heli-cpyd25-ku1rg3-nowy-wozek-heli-cpyd25-ku1rg3-2-5tony-premium-przesuw-boczny-kabina-ID6I9fqC.html)); Hangcha CPYD25, 72 000 zł netto. Cen nowych wózków elektrycznych nie znalazłem. Słabe źródło.
- [S10] Utrzymanie przenośników: 3% kosztu inwestycji rocznie, [analiza stanu Kolorado dla przenośnika w kopalni](https://dnrweblink.state.co.us/DRMSSearch/0/doc/741062/Page9.aspx). Wytyczna CEMA (2% konstrukcji, 5% taśmy) jest znana tylko z [forum](https://www.bulk-online.com/en/node/76766). Źródła dotyczą przenośników taśmowych, nie rolkowych paletowych.
- [S11] Przenośniki paletowe: w ogłoszeniach maszyn używanych są głównie ceny odsprzedaży, np. [machineseeker](https://www.machineseeker.ie/mss/pallet+roller+conveyor?page=2). Cen nowych systemów publicznie nie ma.
- [S12] Dyrektywa 2006/42/WE, deklaracja włączenia maszyny nieukończonej. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2006/42/oj)
- [S13] Jungheinrich DFG/TFG 425–435, karta według VDI 2198 (06/2010). Zużycie w cyklu VDI: DFG 425 (diesel) 2,5 l/h przy 45 cyklach na godzinę i 3,5 l/h przy 60; TFG 425 (gaz) 2,6 kg/h przy 45 cyklach i 3,6 kg/h przy 60. [karta PDF](https://secondowner.com/storage/attachments/dfg_tfg425_435_en(265).pdf)
- [S14] e-petrol, hurtowe ceny butli LPG 11 kg, 8.09.2026 (tydzień 37): 54,43–60,70 zł netto za butlę, zależnie od województwa. Darmowa strona pokazuje dane przykładowe; aktualne są po zalogowaniu. [e-petrol.pl](https://www.e-petrol.pl/notowania/notowania-cen-hurtowych-butli-lpg)
- [S15] Cena gazu w butli 11 kg w sprzedaży detalicznej: 85–110 zł brutto, do wózków około 95 zł brutto. Strona bez daty. [pomoc-instalacja.pl](https://pomoc-instalacja.pl/cena-gazu-propan-butan-butla-11-kg)
- [S16] Badanie okresowe UDT wózka widłowego do 10 t: 250–400 zł, co rok; orientacyjny cennik oddziału UDT w Poznaniu z serwisu pośredniego, niesprawdzony na stronie UDT. [formularze.net](https://formularze.net/instytucje/udt/poznan)
- [S17] Stawka amortyzacji wózków widłowych: 14% rocznie. [poradnikprzedsiebiorcy.pl](https://poradnikprzedsiebiorcy.pl/-amortyzacja-wozka-widlowego-jaka-metode-wybrac). Przed publikacją sprawdzić w wykazie stawek w ustawie o CIT.
- [S18] Średnia cena oleju napędowego na stacjach, e-petrol, 25.11.2026: 7,22 zł/l brutto. [motoguru.pl](https://motoguru.pl/na-czasie/ceny-paliw-23-29-listopada-diesel-nawet-po-729-zl-lpg-nizej/)
- Okres zwrotu: artykuły branżowe podają około 1–2 lat dla prostych systemów przenośnikowych i 3–4 lata dla bardziej złożonych ([Bastian Solutions](https://bastiansolutions.com/blog/roi-factors-in-a-material-handling-automation-project), [TT News](https://ttnews.com/articles/warehouse-automation)). Liczby pochodzą z podsumowania wyszukiwarki i nie sprawdziłem, który artykuł je podaje. Na stronie ich nie używamy.

---

## 8. Odpowiedzi Rafała (2026-11-29)

1. **Stawki A:** zostają stawki agenta. Nazewnictwo: nie „krzyżownice”, tylko „krzyżówki, obrotnice”.
2. **Wózki:** to zwykle środek trwały kupiony przez firmę, a nie wynajem. Liczymy koszt posiadania: amortyzację, serwis i przeglądy UDT (sekcja 3). Rafał przyjął serwis 5 000 zł rocznie.
3. **Energia:** rozdzielona według napędu: elektryczny, gazowy (propan-butan) i diesel. Klient wybiera napęd i może zmienić cenę domyślną. Rafał przyjął 2 kg gazu na godzinę pracy. Domyślnie wózki elektryczne.
4. **Utrzymanie systemu:** 4% budżetu rocznie, przyjęte.
5. **Osoby po automatyzacji:** 1 na zmianę, przyjęte.
6. **Kryterium sukcesu testu:** przyjęte w brzmieniu z sekcji 1.

---

## 9. Stan prac i ustalenia (2026-11-29, sesja przerwana, wracamy do tego)

Termin oddania questa: 9.12.2026.

### Ustalenia z tej sesji

- **Numeracja:** pracę numerujemy krokami questa (1–6), bez osobnych „etapów” agenta (Rafał 29.11).
- **Kroki 1–3 questa** są zamknięte: pytanie, zadanie, ścieżka i model (sekcje 1–4) oraz odpowiedzi z sekcji 8.
- **Krok 4, budowa:** Rafał 29.11: „przejdź już do budowania prototypu”, potem „twórz już wycenę A, a potem będziemy poprawiać”. Kalkulator i wycena A są zbudowane i czekają na przegląd Rafała.
- **GitHub:** nic nie wysyłamy, dopóki Rafał nie zdecyduje (29.11: „nie wysyłaj tego do githuba”). Zmiany są tylko w lokalnych commitach na gałęzi `prototype-forge`. Wyjątek: dokumentacja design systemu (`design-system/`) jest od 29.11 na GitHubie, na gałęzi `system-weaver` (commit 1fb52fc), za zgodą Rafała.
- **Rafał przyjął propozycje agenta** dotyczące wózków i energii: koszt posiadania 17 000 zł rocznie, serwis 5 000 zł, 2 kg gazu na godzinę, diesel jako trzeci napęd.

### Co zrobiliśmy (lokalne commity na `prototype-forge`)

| Commit | Co |
|---|---|
| c474be3 | etap 1 po przeniesieniu gałęzi: brief, model, teksty ekranów |
| df88571 | model B2 po odpowiedziach Rafała: wózki jako środek trwały, napędy, krzyżówki i obrotnice |
| 0496377 | model kosztów `js/model-kosztow.js`, przypadki T1–T4 sprawdzone w Chrome |
| 799048a | kalkulator liczy z odpowiedzi: pytania, wynik, teksty `kalkulator.html`, przyciski `index.html` → `kalkulator.html` |
| 0dd6a16 | skill `synergy-ui`: model zamiast liczb przykładowych, reguły 15–17 |
| d3d73e5 | wycena A: `wycena.html`, `wycena-wynik.html`, model A, wspólne kroki `js/kroki.js` |
| 03329ec | skill `synergy-ui`: komponent c17 (pole wyboru, pole tekstowe), przepis wyceny, reguły 18–19 |

Ścieżka działa od początku do końca: `kalkulator.html` → `oszacuj-koszt.html` (3 kroki) → `wynik.html` → `wycena.html` (4 kroki z kontaktem i zgodą) → `wycena-wynik.html`. Dla wartości domyślnych wynik kalkulatora to 712 000 zł rocznie i budżet 878 000 zł przy zwrocie w 2 lata. Wycena to 680–950 tys. zł, 18–24 tygodnie i zwrot w 1,5–2,2 roku.

Audyt w Chrome bez okna (1440, 390 i 320 px): ścieżka kalkulatora 32 sprawdzenia, wygląd kalkulatora 77, wycena i cała ścieżka 102. Wszystko przechodzi poza starym nadmiarem 1 px na `index.html` przy 320 px, który istniał przed tą sesją. Nie sprawdzone: prawdziwy telefon, Safari, czytnik ekranu. Skrypty audytu były w katalogu tymczasowym sesji i zniknęły; reguły, jak je napisać, są w skillu (`screen-recipes.md`, reguły 16 i 19).

Podgląd: `uruchom.cmd`, a w przeglądarce Ctrl+F5, bo zwykły serwer nie wyłącza pamięci przeglądarki. Bez tego problemu: `python .claude/skills/synergy-ui/assets/serve_nocache.py 8080 .`

### Otwarte, do decyzji Rafała

1. **Przegląd ekranów:** Rafał jeszcze ich nie oglądał. Uwagi: liniami `>>` w `TRESC.md` albo w czacie.
2. **Opis „Wózki paletowe: Ręczne albo elektryczne, operator idzie obok.”** Model liczy je jako elektryczne (prąd i 5 000 zł rocznie za wózek), więc przy ręcznych zawyża koszt. Propozycja: „Elektryczne, operator idzie obok.”
3. **Teksty agenta spoza `TRESC.md`** (dopisane w `TRESC.md`, do akceptacji): złota liczba w wycenie to cena; nagłówek „Co obejmuje ta kwota”; podpisy przy samej mechanice; pytanie o WMS tylko przy pełnej integracji.
4. **Sekcja „Jak pracujemy” na `index.html`** obiecuje „około 20 pytań” i specyfikację wstępną. Nowa ścieżka ma 10 pól w kalkulatorze i 8 pytań w wycenie.
5. **Push gałęzi `prototype-forge`** i połączenie z `main`. Quest nie wymaga linku do prototypu.

### Następne kroki

1. Poprawki po przeglądzie Rafała.
2. Krok 4, reszta: linki do źródeł pod tabelą wyniku kalkulatora. Przed wstawieniem otworzyć każdy link i sprawdzić liczbę (sekcja 7: sprawdzone są tylko S8, S13 i S14).
3. Krok 5: Rafał przechodzi zadanie sam i zapisuje przebieg w karcie z `materials.md`.
4. Krok 6: jeden screenshot do questa i post w AI Prototype Arena na Circle (problem, po czym poznamy, że działa, co działa naprawdę, a co jest symulacją: sekcja 6).

### Do dopisania w Super Brainie (Rafał, ręcznie)

- **Słownik (`rules.md`):** „krzyżówka”, „obrotnica”, a nie „krzyżownica”. Słowo „krzyżownice” jest jeszcze w `brief.md` (linia 29) i w `supersprint/tydzien-2/experiments/materials.md` (linia 26).
- **Rynek:** projekty transportu wewnętrznego, które Rafał widział, często przekraczały około 1 mln zł, zależnie od zakresu.
- **Klienci:** wózki widłowe są zwykle środkiem trwałym firmy. Do zwykłego transportu firmy ich nie wynajmują.
