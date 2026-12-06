# Prototyp: od kosztu transportu do ogólnej wyceny

**Quest:** Prototype Forge (Q3.2-OWN0). **Wersja:** v3 po komentarzach Rafała w artefakcie, 2026-12-06. **Gałąź:** `prototype-forge`.
**Decyzja:** Rafał, 2026-11-16 i 2026-11-24: ścieżka B2 i A, bez zmiany zakresu. Okres zwrotu 1, 2 albo 3 lata. Zamiast stałych 75% oszczędności model liczy z realnych składników.
**Decyzja:** Rafał, 2026-11-29: stawki A zostają. Wózki to środek trwały firmy, a nie wynajem. Energię liczymy według napędu wózka, a klient może zmienić jej cenę. Odpowiedzi są w sekcji 8.
**Decyzja:** Rafał, 2026-12-06: model nie może „ściemniać”. Duże dane mają dawać duże koszty. Klient podaje odległość z punktu A do punktu B, a model liczy z niej przewozy wózków i liczbę linii przenośnika. Odpowiedzi są w sekcji 9.

Firma Synergy Engineering jest fikcyjna. Każda liczba ma jedną z odznak:
- **Źródło:** wartość z publicznych danych, link w sekcji 7.
- **Szacunek:** przybliżenie agenta oparte na źródłach, które nie podają tej liczby wprost.
- **Założenie Synergy:** stawka fikcyjnej firmy. Wpisał ją agent albo Rafał, poprawia Rafał.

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
- 11 pól kalkulatora B2 (sekcja 3) i do 11 pytań wywiadu A (sekcja 4; przy pojemnikach 7 albo 8).
- Dane kontaktowe.
- Model kosztów w kodzie strony.
- Przenoszenie odpowiedzi B2 do A w adresie strony, żeby A policzyło zwrot i liczbę linii.

**5. Co symulujemy, a czego nie budujemy?** Zobacz sekcję 6.

**6. Po czym poznamy gotowość do testu?**
Lista z Live 5:
- zadanie da się wykonać od początku do wyniku;
- treści pasują do sytuacji kierownika;
- stany działają (błędy pól, brak oszczędności, brak danych z B2);
- usterki nie przesłaniają problemu;
- znamy granice i elementy symulowane.

**Kryterium sukcesu testu (przyjęte 29.11):** uzasadnienie dla zarządu zawiera kwotę, termin, zwrot i to, co nie wchodzi w zakres. Powstaje wyłącznie z informacji na ekranach, bez dopisywania „trzeba zapytać”. Przebieg zapisujemy w karcie z `materials.md`.

### Które części Prototype Forge to załatwia

| Krok questa | Gdzie |
|---|---|
| 1. Określ, co chcesz sprawdzić | sekcja 1, pytania 1–2 |
| 2. Wybierz zadanie użytkownika | sekcja 1, pytania 2–3, i sekcja 2 |
| 3. Zdecyduj, co musi działać | sekcje 3, 4 i 6 |
| 4. Zbuduj prototyp z agentem | kalkulator (ekrany 1–3) i wycena (ekrany 4–5); poprawki Rafała z komentarzy w artefakcie |
| 5. Przejdź zadanie samodzielnie | Twoje przejście ścieżki i karta zapisu |
| 6. Pokaż prototyp na Circle | screenshot do questa i post ze szkicem z sekcji 1 i 6 |

Kroki 1–3 zamknięte 2026-11-29. Krok 4 trwa: ekrany są zbudowane, a Rafał poprawia je komentarzami w artefakcie (sekcja 10). Pracę numerujemy krokami questa, bez osobnych etapów.

---

## 2. Ścieżka ekranów

| # | Plik | Co widzi kierownik |
|---|---|---|
| 1 | `kalkulator.html` | Wejście „Kalkulator kosztów transportu”: po co jest kalkulator, trzy karty, sekcja „Metoda obliczeń” |
| 2 | `oszacuj-koszt.html` | 3 kroki pytań B2: transport i odległość A–B; ludzie i zmiany; koszty |
| 3 | `wynik.html` | „Ile kosztuje Ciebie obecna organizacja pracy”: koszt dziś, oszczędność (na zielono), budżet; przełącznik 1/2/3 lata; tabela „dziś i po automatyzacji”; „Metoda obliczeń” z przewozami i liczbą linii |
| 4 | `wycena.html` | 4 kroki: ładunek (z prędkościami i ogrodzeniem), trasa, zakres, kontakt |
| 5 | `wycena-wynik.html` | Cena, termin, zwrot; tabela w 3 grupach; liczba linii i czas przejazdu palety; w zakresie, poza zakresem, do ustalenia |

Menu na wszystkich 5 ekranach (wariant A, Rafał 6.12): Realizacja linii (`index.html`), Kalkulator kosztów (`kalkulator.html`), Metoda obliczeń (`kalkulator.html#jak-liczymy`).

`index.html`: 5 przycisków „Oszacuj koszt swojej linii” prowadzi do `kalkulator.html`. Reszta tekstów strony czeka na decyzję w sprawie opcji B (propozycje w `TRESC.md`, sekcja 10).

Podgląd dla Rafała: artefakt https://claude.ai/artifact/KQSaeVaoofyHUnQByEUhhq. Pod `index.html` jest strona główna ze sceną 3D, pod `kalkulator.html` kalkulator. Uwagi Rafał zostawia w komentarzach artefaktu.

---

## 3. Model B2: ile kosztuje Ciebie obecny transport

### Pola

| Pole | Domyślnie | Uwagi |
|---|---|---|
| Sposób transportu | wózki widłowe | wózki widłowe, wózki paletowe, ręcznie („częściowo zautomatyzowany” usunięty 6.12) |
| Napęd wózków widłowych | elektryczny | elektryczny, gazowy (propan-butan), diesel; tylko przy wózkach widłowych. Wózki paletowe liczymy jako elektryczne |
| **Odległość z punktu A do punktu B** (nowe 6.12) | 70 m | 5–50 000 m; jeden przejazd z ładunkiem. Z niej liczymy przewozy i liczbę linii |
| Osoby przy transporcie na jednej zmianie | 3 | stanowiska, bez zastępstw |
| Zmiany na dobę | 2 | 1, 2, 3 |
| Dni pracy w roku | 251 | 1–365 |
| Osoby na zmianę po automatyzacji | 1 na każdą linię | od 0 do liczby osób dziś. Pole samo idzie za liczbą linii, dopóki klient nie wpisze własnej liczby (Rafał 6.12) |
| Miesięczny koszt pracodawcy na osobę | 7 500 zł | wynagrodzenie brutto i składki pracodawcy |
| Liczba wózków | 3 | ukryte przy „ręcznie” |
| Roczny koszt posiadania jednego wózka | 17 000 zł (widłowy), 5 000 zł (paletowy) | amortyzacja, serwis i przeglądy UDT; ukryte przy „ręcznie” |
| Cena energii lub paliwa | 0,88 zł/kWh; 70 zł za butlę 11 kg; 5,87 zł/l | netto, zależnie od napędu; ukryte przy „ręcznie” |

### Założenia

| Założenie | Wartość | Odznaka | Skąd |
|---|---|---|---|
| Koszt pracodawcy na osobę | 7 500 zł/mies. | Szacunek | mediana operatora wózka 6 260 zł brutto [S2] × 1,2048 (składki pracodawcy 20,48% [S3]) = 7 542 zł; bez PPK i dodatków |
| Wymiar czasu pracy 2026 | 2 008 h, 251 dni | Źródło | [S4] |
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
| **Prędkość wózka widłowego z ładunkiem** | 6 km/h | Szacunek | w Polsce nie ma jednego limitu w przepisach, prędkość ustala zakład w instrukcji i ocenie ryzyka; w halach zwykle 6 km/h, przy ludziach 3 km/h [S19]; zagraniczne wytyczne mówią o „tempie marszu” [S20] |
| **Prędkość wózka paletowego prowadzonego** | 4,5 km/h | Szacunek | karty producentów: 4–6 km/h z ładunkiem [S21] |
| **Pobranie i odstawienie palety** | 60 s na kurs | Szacunek | bez źródła |
| **Wykorzystanie czasu pracy wózka** | 70% | Szacunek | bez źródła; reszta to czekanie, manewry, przerwy |
| **Przepustowość jednej linii przenośnika** | 60 palet na godzinę | Szacunek | wąskim gardłem są krzyżówki i obrotnice, nie prędkość prostych odcinków (sekcja 4) |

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

przewozy dziś (nie przy „ręcznie”):
kurs [s]         = 2 × odległość A–B ÷ prędkość wózka + 60 s
palety na wózek  = 3 600 ÷ kurs × 70%                     [palet na godzinę]
palety razem     = palety na wózek × min(osoby, wózki)
LINIE            = w górę( palety razem ÷ 60 ), co najmniej 1   (ręcznie: 1)
osoby po (domyślnie) = min(LINIE, osoby)

po automatyzacji: te same wzory dla „osób po automatyzacji”;
wózki po         = w górę( liczba wózków × osoby po ÷ osoby )
OSZCZĘDNOŚĆ BRUTTO = KOSZT DZIŚ − koszt po automatyzacji

BUDŻET           = lata × OSZCZĘDNOŚĆ BRUTTO ÷ (1 + 4% × lata)
utrzymanie       = 4% × BUDŻET
OSZCZĘDNOŚĆ      = OSZCZĘDNOŚĆ BRUTTO − utrzymanie
(sprawdzenie: BUDŻET = lata × OSZCZĘDNOŚĆ)
```

- Wiersze tabeli zaokrąglamy do 1 000 zł (najpierw do groszy, potem połówki w górę, np. 10 500 zł do 11 000 zł), a sumy liczymy z zaokrąglonych wierszy, żeby tabela się sumowała.
- Wzory są w `js/model-kosztow.js`. Przypadki z sekcji 5 policzone w przeglądarce 2026-12-06.
- Okres zwrotu jest prosty: bez finansowania, amortyzacji i podatków.
- Wiersz energii nazywa się „Energia dla wózków” przy każdym napędzie, a rodzaj energii stoi w podstawie (Rafał 6.12).

### Czego nie liczymy (pod tabelą wyniku)

- Szkód i przestojów przez wózki. Bez danych klienta byłaby to liczba z powietrza, dlatego wypadła z wersji System Weaver (było 15 000 zł).
- Kosztów rekrutacji, przestoju na czas montażu i finansowania.
- Sprzedaży zbędnych wózków po automatyzacji. To jednorazowy wpływ, a nie oszczędność roczna.
- **Wózki zamortyzowane:** jeśli firma nie planuje ich wymiany, amortyzacja nie jest realną oszczędnością. Podpowiedź przy polu mówi, żeby wpisać wtedy tylko serwis i przeglądy.
- **Warunek:** oszczędność na pracy jest prawdziwa tylko wtedy, gdy przeniesione osoby zastąpią planowane zatrudnienie lub odejdą z firmy.

### Stany

- **Brak oszczędności** (osoby po automatyzacji = osoby dziś): zamiast oszczędności i budżetu pokazujemy komunikat. Złotym przyciskiem zostaje „Zmień dane”.
- **Wejście na `wynik.html` bez odpowiedzi** (np. z zakładki): liczymy dla wartości domyślnych i pokazujemy odznakę „Dane przykładowe”.
- **Podpis oszczędności:** „przy linii” przy jednej linii, „przy liniach” przy kilku; przy 0 osób „nie pozostanie nikt”.

---

## 4. Model A: ogólna wycena systemu

### Wywiad: do 11 pytań i kontakt

| Krok | Pytanie | Odpowiedzi | Domyślnie |
|---|---|---|---|
| 1 Ładunek | Co będzie jechać przenośnikiem? | palety EUR 1200 × 800; palety przemysłowe 1200 × 1000; pojemniki i kartony do 50 kg | palety EUR (przy „ręcznie” w B2: pojemniki) |
| 1 | Masa palety z ładunkiem (tylko palety) | do 1000 kg; 1000–1500 kg; nie wiem | do 1000 kg |
| 1 | **Prędkość w strefie z ludźmi** (tylko palety, nowe 6.12) | 0,1–0,3 m/s | 0,2 m/s |
| 1 | **Prędkość za ogrodzeniem** (tylko palety, nowe 6.12) | 0,3–0,5 m/s | 0,4 m/s |
| 1 | **Część trasy za ogrodzeniem** (tylko palety, nowe 6.12) | 0–100% | 50% |
| 2 Trasa | Długość trasy | 5–50 000 m | 70 m; z kalkulatora podpowiadamy odległość A–B |
| 2 | Zmiany kierunku (skręty o 90°) | 0–20 | 2 |
| 2 | Miejsca odbioru i podania | 2–20 | 3 |
| 2 | Czy trasa zmienia poziom? | jeden poziom; zmienia poziom (antresola, winda) | jeden poziom |
| 3 Zakres | Czego potrzebujesz? | pełna integracja; sama mechanika z montażem | pełna integracja |
| 3 | Połączenie z systemem magazynowym (WMS), tylko przy pełnej integracji | tak; nie; nie wiem | nie |
| 4 Kontakt | Imię i nazwisko, firma, e-mail służbowy, telefon, zgoda na kontakt | wymagane; nic nie jest wysyłane ani zapisywane | puste |

Zakresy prędkości pochodzą z kart producentów przenośników palet (0,1–0,5 m/s [S22]). W przepisach nie ma jednego limitu. EN 619 podaje 0,3 m/s przy podłodze, ale tylko dla przenośników, po których mogą chodzić ludzie, a VDI 2854 uznaje prędkość za bezpieczną, gdy człowiek zdąży się odsunąć [S23]. Ostatecznie decyduje ocena ryzyka.

### Stawki (Założenie Synergy, do poprawy przez Rafała)

Ceny netto. Publicznych cenników nowych przenośników paletowych nie znalazłem; w sieci są głównie ogłoszenia maszyn używanych [S11]. Stawek i procentów nie pokazujemy na stronie (sekcja „Tabela na ekranie”).

| Stawka | Palety | Pojemniki i kartony |
|---|---|---|
| Przenośnik rolkowy napędzany, za metr | 4 000 zł | 1 800 zł |
| Zmiana kierunku (krzyżówka albo obrotnica) | 45 000 zł | 12 000 zł |
| Miejsce odbioru lub podania | 20 000 zł | 6 000 zł |
| Mnożnik dla palet 1000–1500 kg (przenośnik, krzyżówki i obrotnice) | × 1,15 | nie dotyczy |
| **Ogrodzenie strefy szybkiej jazdy, za metr ogrodzenia** (nowe 6.12) | 400 zł (Rafał 6.12); ogrodzenie po obu stronach trasy, więc metr trasy to 2 m ogrodzenia (założenie agenta) | nie pytamy |
| Sterowanie: szafa, PLC, HMI, okablowanie, oprogramowanie | 25% mechaniki | tak samo |
| Bezpieczeństwo i CE: ocena ryzyka, osłony, kurtyny z mutingiem, dokumentacja, deklaracja | 30 000 zł + 10 000 zł za każde miejsce odbioru lub podania | tak samo |
| Projekt i inżynieria | 10% (mechanika + sterowanie) | tak samo |
| Montaż | 15% mechaniki | tak samo |
| Uruchomienie i testy | 35 000 zł | tak samo |
| Szkolenie operatorów i utrzymania ruchu | 8 000 zł | tak samo |
| Połączenie z WMS | 60 000 zł | tak samo |
| Widełki ceny | od −10% do +25% | tak samo |

Widełki są niesymetryczne, bo pierwsze szacunki częściej rosną niż maleją. Ogrodzenie nie wchodzi do mechaniki, więc sterowanie, projekt i montaż od niego nie rosną.

### Wzory

```
LINIE       = z kalkulatora B2 (sekcja 3); bez danych z B2: 1
mechanika   = metry × stawka za metr × mnożnik × LINIE
              + zmiany kierunku × stawka × mnożnik × LINIE
              + miejsca × stawka
ogrodzenie  = metry × część za ogrodzeniem × 2 strony × LINIE × 400 zł   (tylko palety)
PEŁNA INTEGRACJA:
  cena      = mechanika + ogrodzenie + sterowanie + bezpieczeństwo i CE + projekt + montaż
              + uruchomienie + szkolenie (+ WMS, gdy „tak”)
SAMA MECHANIKA:
  cena      = mechanika + ogrodzenie + projekt 10% mechaniki + montaż mechaniczny 10% mechaniki
widełki     = cena × 0,90 w dół do 10 000 zł  …  cena × 1,25 w górę do 10 000 zł

metry montażu = metry × LINIE
montaż [tyg.] = w górę(min(metry montażu, 500) ÷ 20) + w górę(max(metry montażu − 500, 0) ÷ 100)
termin [tyg.] = 12 + montaż + zmiany kierunku (+ 2 przy WMS) (− 4 przy samej mechanice)
widełki terminu = termin … termin + 6

czas przejazdu palety = metry w strefie z ludźmi ÷ prędkość wolna + metry za ogrodzeniem ÷ prędkość szybka

zwrot [lata] = cena ÷ (OSZCZĘDNOŚĆ BRUTTO z B2 − 4% × cena), osobno dla obu końców widełek
```

- Montaż do 500 m robi jedna ekipa, 20 m na tydzień. Dłuższą trasę montuje kilka ekip naraz, razem 100 m na tydzień (Założenie Synergy 6.12, do sprawdzenia przez Rafała).
- Prędkość prawie nie zmienia liczby palet na godzinę: nawet 0,2 m/s na prostym odcinku przepuści około 280 palet na godzinę. Dlatego linia ma stałe 60 palet na godzinę, a prędkość wpływa na czas przejazdu.

### Tabela na ekranie

Trzy grupy zamiast pozycji, bez stawek i procentów (Rafał 6.12: „nie znam żadnej firmy, która podaje swoją marżę w procentach lub procent kwoty z czegoś”; potem wybrał grupowanie). Kolumna „Zakres” mówi, co jest w grupie, i podaje tylko ilości.

| Grupa | Co zawiera |
|---|---|
| Mechanika | przenośniki, krzyżówki i obrotnice, miejsca odbioru i podania |
| Sterowanie i bezpieczeństwo | sterowanie, bezpieczeństwo i CE, ogrodzenie, WMS |
| Projekt, montaż i uruchomienie | projekt, montaż, uruchomienie, szkolenie |

Przy samej mechanice: Mechanika; Bezpieczeństwo (tylko gdy jest ogrodzenie); Projekt i montaż mechaniczny.

Pod tabelą: liczba linii i skąd się wzięła, czas przejazdu palety (przy paletach), widełki.

### Zakres na ekranie wyniku

- **W zakresie (pełna integracja):** przenośniki, zmiany kierunku, miejsca odbioru i podania; ogrodzenie strefy szybkiej jazdy z bramkami, gdy jest; sterowanie i szafa; bezpieczeństwo i deklaracja CE dla całego systemu; projekt, montaż, uruchomienie, szkolenie, dokumentacja. Do tego połączenie z WMS, gdy „tak”.
- **W zakresie (sama mechanika):** przenośniki, zmiany kierunku, miejsca odbioru i podania, ogrodzenie (gdy jest), projekt, montaż mechaniczny, deklaracja włączenia maszyny nieukończonej.
- **Poza zakresem, zawsze:** prace budowlane i fundamenty, doprowadzenie zasilania do szafy, demontaż obecnych urządzeń (`materials.md`).
- **Poza zakresem przy samej mechanice:** sterowanie oraz ocena ryzyka i deklaracja zgodności CE dla całości. Wtedy robi je klient albo inny integrator; dyrektywa 2006/42/WE [S12], od 20.01.2027 rozporządzenie 2023/1230. Treść informacyjna, nie porada prawna.
- **Do ustalenia na rozmowie:**
  - wydajność i wymiary ładunku;
  - prędkości i granice stref (przy paletach): ostatecznie ustali je ocena ryzyka;
  - masa „nie wiem” (liczymy jak do 1000 kg);
  - WMS „nie wiem” (może dodać około 60 tys. zł i 2 tygodnie);
  - zmiana poziomu (winda nie jest w tej kwocie).

### Stany

- **Brak danych z B2** (ktoś wszedł prosto na wycenę): zamiast zwrotu jest komunikat „Zwrotu nie policzymy bez kosztu obecnego transportu” i link do kalkulatora. Liczba linii: 1.
- **Sama mechanika:** zwrotu nie liczymy, bo sterowanie i CE są po stronie klienta; ekran to mówi.
- **Zwrot dłuższy niż 5 lat albo oszczędność mniejsza niż utrzymanie:** komunikat, że przy tych danych system się nie zwróci, i propozycja rozmowy.
- **Cena od 10 mln zł:** pokazujemy miliony z jednym miejscem po przecinku.

---

## 5. Przypadki testowe (policzone w przeglądarce 2026-12-06, `js/model-kosztow.js`)

### B2

Wspólne dla T1–T5: odległość A–B 70 m, 251 dni, wózki 17 000 zł, 0,88 zł/kWh, jeśli nie napisano inaczej.

| # | Dane | Linie | Koszt dziś | Po automatyzacji (bez utrzymania) | Oszczędność / budżet: 1 rok | 2 lata | 3 lata |
|---|---|---|---|---|---|---|---|
| T1 | wózki widłowe elektryczne, 3 os., 2 zmiany, 7 500 zł, 3 wózki, po: 1 os. (wartości domyślne) | 1 (53 palety/h) | 715 000 zł (praca 632 000, wózki 51 000, energia 32 000; 7,02 etatu) | 239 000 zł (praca 211 000, 1 wózek 17 000, energia 11 000) | 458 000 / 458 000 zł | 441 000 / 882 000 zł | 425 000 / 1 275 000 zł |
| T1g | jak T1, ale gazowe, 70 zł za butlę | 1 | 836 000 zł (gaz 153 000) | 279 000 zł (gaz 51 000) | 536 000 / 536 000 zł | 516 000 / 1 032 000 zł | 497 000 / 1 491 000 zł |
| T1g2 | jak T1g, ale 90 zł za butlę | 1 | 880 000 zł (gaz 197 000) | 294 000 zł (gaz 66 000) | 563 000 / 563 000 zł | 543 000 / 1 086 000 zł | 523 000 / 1 569 000 zł |
| T1d | jak T1, ale diesel, 5,87 zł/l | 1 | 824 000 zł (olej 141 000) | 275 000 zł (olej 47 000) | 528 000 / 528 000 zł | 508 000 / 1 016 000 zł | 490 000 / 1 470 000 zł |
| T2 | ręcznie, 4 os., 1 zmiana, 6 500 zł, po: 1 os. | 1 | 365 000 zł | 91 000 zł | 263 000 / 263 000 zł | 254 000 / 508 000 zł | 245 000 / 735 000 zł |
| T3 | jak T1, ale po: 3 os. | 1 | 715 000 zł | 715 000 zł | stan „brak oszczędności” | | |
| T4 | wózki paletowe, 2 os., 3 zmiany, 300 dni, 7 000 zł, 2 wózki × 5 000 zł, po: 1 os. | 1 (29 palet/h) | 721 000 zł (praca 705 000, wózki 10 000, energia 6 000; 8,39 etatu) | 360 000 zł | 347 000 / 347 000 zł | 334 000 / 668 000 zł | 322 000 / 966 000 zł |
| T5 | jak T1, ale 20 os., 3 zmiany, 20 wózków, po: 6 os. (domyślnie 1 na linię) | 6 (350 palet/h) | 6 977 000 zł (praca 6 319 000, wózki 340 000, energia 318 000) | 2 093 000 zł | 4 696 000 / 4 696 000 zł | 4 522 000 / 9 044 000 zł | 4 361 000 / 13 083 000 zł |
| T5b | jak T5, ale odległość 300 m, po: 2 os. | 2 (120 palet/h) | 6 977 000 zł | 698 000 zł | 6 037 000 / 6 037 000 zł | 5 814 000 / 11 628 000 zł | 5 606 000 / 16 818 000 zł |

Utrzymanie w T1: 18 000, 35 000 i 51 000 zł rocznie dla 1, 2 i 3 lat.

### A

Wspólne dla A1–A5: palety EUR do 1000 kg, 2 skręty, 3 miejsca, jeden poziom, pełna integracja, WMS nie, prędkości 0,2 i 0,4 m/s, 50% trasy za ogrodzeniem, jeśli nie napisano inaczej.

| # | Dane | Cena (suma) | Widełki | Termin | Zwrot | Przejazd palety |
|---|---|---|---|---|---|---|
| A1 | 70 m, z T1 (1 linia) | 788 000 zł | 700–990 tys. zł | 18–24 tyg. | 1,6–2,3 roku | około 4 min |
| A1b | jak A1, ale 0% za ogrodzeniem | 760 000 zł | 680–950 tys. zł | 18–24 tyg. | 1,5–2,2 roku | około 6 min |
| A2 | jak A1, ale 1000–1500 kg i WMS tak | 933 000 zł | 830–1 170 tys. zł | 20–26 tyg. | 1,9–2,7 roku | około 4 min |
| A3 | jak A1, ale sama mechanika | 544 000 zł | 480–680 tys. zł | 14–20 tyg. | nie liczymy | około 4 min |
| A4 | pojemniki, 40 m, 1 skręt, 2 miejsca, z T2 | 239 000 zł | 210–300 tys. zł | 15–21 tyg. | 0,8–1,1 roku | nie pytamy |
| A5 | jak A1, ale z T5 (6 linii) | 3 748 000 zł | 3 370–4 690 tys. zł | 35–41 tyg. | 0,7–1,0 roku | około 4 min |
| A5b | 300 m, z T5b (2 linie) | 4 369 000 zł | 3 930–5 470 tys. zł | 40–46 tyg. | 0,6–0,9 roku | około 19 min |

Zwrot A1 przy wózkach gazowych (T1g) i diesla (T1d) wynosi 1,3–1,9 roku.

Rozbicie A1, tak jak na ekranie:
- **Mechanika 430 000 zł:** przenośniki 280 000, krzyżówki i obrotnice 90 000, miejsca odbioru i podania 60 000.
- **Sterowanie i bezpieczeństwo 196 000 zł:** sterowanie 108 000, bezpieczeństwo i CE 60 000, ogrodzenie 28 000 (35 m trasy × 2 strony × 400 zł).
- **Projekt, montaż i uruchomienie 162 000 zł:** projekt 54 000, montaż 65 000, uruchomienie 35 000, szkolenie 8 000.

Procenty liczymy od zaokrąglonych wierszy, a połówki zaokrąglamy w górę (montaż 64 500 zł daje 65 000 zł).

**Porównanie:** `materials.md` z 16.11 podawał dla tego scenariusza 420–610 tys. zł. Stawki agenta dają 680–950 tys. zł, z ogrodzeniem 700–990 tys. zł. Rafał 29.11: bliższa rynkowi jest wersja ze stawkami agenta. Projekty, które widział, często przekraczały około 1 mln zł, choć to zależy od zakresu.

**Duży zakład zwraca się szybko** (A5: 0,7–1,0 roku), bo 20 osób na trzech zmianach kosztuje prawie 7 mln zł rocznie. Cena rośnie z liczbą linii, więc model nie daje już zawsze 1,5–2 lat.

---

## 6. Co działa naprawdę, a co jest symulacją (do posta na Circle)

**Działa naprawdę:**
- przejście całej ścieżki: 5 ekranów, kroki, walidacja pól;
- obliczenia B2 i A w przeglądarce, według jawnych wzorów, bez AI;
- wybór napędu wózka i własna cena prądu, gazu albo oleju;
- liczba linii przenośnika z odległości A–B i przewozów wózków; cena i termin rosną z liczbą linii;
- prędkości w strefie z ludźmi i za ogrodzeniem, czas przejazdu palety i koszt ogrodzenia;
- przełącznik zwrotu 1, 2 i 3 lata;
- zakres i komunikaty zależne od odpowiedzi;
- zwrot w A liczony z danych z B2.

**Przygotowane albo symulowane:**
- stawki wyceny A to fikcyjne stawki Synergy;
- część założeń B2 i przewozów to szacunki z publicznych danych;
- dane kontaktowe nie są nigdzie wysyłane ani zapisywane;
- klauzula RODO jest atrapą;
- umawianie rozmowy pokazuje tylko komunikat;
- firma jest fikcyjna.

**Nie budujemy:**
- wysyłki zapytania i widoku dla zespołu pierwszego kontaktu;
- PDF z wyceną;
- wyceny windy i antresoli;
- pytań o wymiary ładunku (wydajność liczymy z przewozów wózków);
- asystenta AI.

---

## 7. Źródła

Znalezione w wyszukiwarce 2026-11-24, 2026-11-29 i 2026-12-06. Otwarte i sprawdzone 29.11: S8 (dane z API Eurostatu), S13 (karta PDF) i S14 (strona e-petrol). Pozostałe liczby pochodzą z wyników wyszukiwania. Zanim linki trafią na stronę wyniku, otworzę każdy i sprawdzę liczbę.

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
- [S19] Prędkość wózków widłowych w zakładach: brak jednego limitu w polskich przepisach, limit ustala pracodawca; w halach zwykle 6 km/h, przy ludziach i w wąskich przejściach około 3 km/h. Poradniki firm szkoleniowych i serwisowych, nie akt prawny: [fltgrupa.pl](https://fltgrupa.pl/predkosc-wozka-widlowego-dopuszczalna-i-maksymalna-predkosc-wozka/), [carterpolska.pl](https://carterpolska.pl/predkosc-bezpieczna-wozek-widlowy/), [cwwblum.com](https://cwwblum.com/blog/maksymalna-predkosc-wozkow-widlowych-na-terenie-obiektow-magazynowych-i-hal), [zawodowe-szkolenia.com](https://zawodowe-szkolenia.com/predkosc-wozka-widlowego-przepisy-ograniczenia-i-bezpieczenstwo-pracy/).
- [S20] Wytyczne zagraniczne: prędkość w miejscach z pieszymi zbliżona do tempa marszu. [HSE, workplace transport: speed](https://hse.gov.uk/workplacetransport/factsheets/speed.htm), [WorkSafe Victoria](https://worksafe.vic.gov.au/forklift-hazards-and-risk-controls).
- [S21] Wózki paletowe elektryczne prowadzone, prędkość jazdy z ładunkiem w kartach producentów: około 4–6 km/h. [Cat Lift Trucks, karta](https://www.catlifttruck.com/sites/default/files/documents/wposc2232.pdf), [Cormak Q15](https://www.cormak.pl/gb/product/2224-electric-pallet-truck-cormak-q15-2-1500kg-li-ion-forks-1150mm-electric-lift-and-drive-5906800301147.html).
- [S22] Prędkość przenośników palet: Interroll PM 9720, 0,1–0,5 m/s ([karta PDF](https://www.interroll.com/fileadmin/products/product_data/PM-9720/PM9720_EN.pdf)); inne karty podają 10–30 m/min, wyjątkowo do 60 m/min ([mk](https://www.mk-group.com/fileadmin/media/ebook/en/construction_kit/page_21.html)).
- [S23] EN 619 i VDI 2854 o prędkości przenośników przy ludziach, omówienie Pilz. [pilz.com](https://www.pilz.com/en-INT/support/faq/standards/articles/167669)
- [S24] Ogrodzenia posesji z montażem: 60–350 zł za metr bieżący, zależnie od fundamentu ([kb.pl](https://kb.pl/cenniki/uslugi/ogrodzenia/)). Tylko punkt odniesienia: stawkę ogrodzenia maszyn (400 zł za metr) podał Rafał.
- Okres zwrotu: artykuły branżowe podają około 1–2 lat dla prostych systemów przenośnikowych i 3–4 lata dla bardziej złożonych ([Bastian Solutions](https://bastiansolutions.com/blog/roi-factors-in-a-material-handling-automation-project), [TT News](https://ttnews.com/articles/warehouse-automation)). Liczby pochodzą z podsumowania wyszukiwarki i nie sprawdziłem, który artykuł je podaje. Na stronie ich nie używamy.

---

## 8. Odpowiedzi Rafała (2026-11-29)

1. **Stawki A:** zostają stawki agenta. Nazewnictwo: nie „krzyżownice”, tylko „krzyżówki, obrotnice”.
2. **Wózki:** to zwykle środek trwały kupiony przez firmę, a nie wynajem. Liczymy koszt posiadania: amortyzację, serwis i przeglądy UDT (sekcja 3). Rafał przyjął serwis 5 000 zł rocznie.
3. **Energia:** rozdzielona według napędu: elektryczny, gazowy (propan-butan) i diesel. Klient wybiera napęd i może zmienić cenę domyślną. Rafał przyjął 2 kg gazu na godzinę pracy. Domyślnie wózki elektryczne.
4. **Utrzymanie systemu:** 4% budżetu rocznie, przyjęte.
5. **Osoby po automatyzacji:** 1 na zmianę, przyjęte. Zmienione 6.12: 1 na każdą linię (sekcja 9).
6. **Kryterium sukcesu testu:** przyjęte w brzmieniu z sekcji 1.

---

## 9. Odpowiedzi Rafała (2026-12-06)

Z czatu i z komentarzy w artefakcie. Teksty z komentarzy są słowo w słowo w `TRESC.md`.

1. **Dni pracy:** domyślnie 251, najwyżej 365.
2. **Trasa:** do 50 km (wcześniej 500 m).
3. **Bez „ściemniania”:** duże dane mają dawać duże koszty, a nie zawsze zwrot 1,5–2 lata. Rozwiązanie: liczba linii z przewozów wózków (sekcje 3 i 4).
4. **Odległość A–B:** podaje klient, model liczy przewozy i linie.
5. **Prędkość wózków:** zgodna z praktyką BHP (sekcja 3, S19–S21).
6. **Sposób transportu:** usunięty „częściowo zautomatyzowany”.
7. **Menu:** wariant A: Realizacja linii, Kalkulator kosztów, Metoda obliczeń.
8. **„Metoda obliczeń”:** wariant 2: sekcja i przycisk na kalkulatorze oraz podtytuł na wyniku nazywają się tak jak link w menu.
9. **Forma zwracania się:** „Ciebie”, także w podpisie „rocznie kosztuje Ciebie dziś transport wewnętrzny”.
10. **Tabela wyniku kalkulatora:** wiersz „Energia dla wózków” przy każdym napędzie; oszczędność na zielono.
11. **Stawki w wycenie:** utajnić; tabela w 3 grupach bez stawek i procentów.
12. **Prędkość palet:** wolno w strefie z ludźmi, szybko za ogrodzeniem; Rafał zatwierdził plan („buduj”).
13. **Ogrodzenie:** 400 zł za metr.
14. **Osoby po automatyzacji:** domyślnie 1 na każdą linię.
15. **Nota pod kalkulatorem:** „Szacunek niewiążący. To nie jest oferta. Nie otrzymamy tych informacji od Ciebie bezpośrednio z kalkulatora.”
16. **Wózki paletowe:** opis „Elektryczne, operator idzie obok.” (było „Ręczne albo elektryczne”), bo model liczy je jako elektryczne.

---

## 10. Stan prac (2026-12-06)

Termin oddania questa: 9.12.2026.

### Ustalenia

- **Numeracja:** pracę numerujemy krokami questa (1–6), bez osobnych „etapów” agenta (Rafał 29.11).
- **Kroki 1–3 questa** są zamknięte. **Krok 4** trwa: Rafał przegląda ekrany w artefakcie i zostawia komentarze, agent poprawia, publikuje nową wersję i zapisuje lokalny commit.
- **GitHub:** 6.12 Rafał przeszedł ścieżkę (krok 5) i zgodził się na wysyłkę. Gałąź `prototype-forge` i tag `prototype-forge-v1` (działająca wersja, commit c56a4a5) są na GitHubie. `main` nadal stoi na 98b67f9; scalenie tylko za zgodą Rafała. Wyjątek: dokumentacja design systemu (`design-system/`) jest od 29.11 na GitHubie, na gałęzi `system-weaver` (commit 1fb52fc), za zgodą Rafała.
- **Opcja B dla strony głównej:** tylko spójność tekstów z nową ścieżką. Propozycje są w `TRESC.md` (linie `>> Propozycja agenta`) i czekają na „wprowadź zmiany z TRESC.md”.

### Co zrobiliśmy (lokalne commity na `prototype-forge`)

| Commit | Co |
|---|---|
| c474be3 | brief, model, teksty ekranów |
| df88571 | model B2 po odpowiedziach Rafała: wózki jako środek trwały, napędy, krzyżówki i obrotnice |
| 0496377 | model kosztów `js/model-kosztow.js`, przypadki T1–T4 sprawdzone w Chrome |
| 799048a | kalkulator liczy z odpowiedzi: pytania, wynik, teksty `kalkulator.html`, przyciski `index.html` → `kalkulator.html` |
| 0dd6a16 | skill `synergy-ui`: model zamiast liczb przykładowych, reguły 15–17 |
| d3d73e5 | wycena A: `wycena.html`, `wycena-wynik.html`, model A, wspólne kroki `js/kroki.js` |
| 03329ec | skill `synergy-ui`: komponent c17 (pole wyboru, pole tekstowe), przepis wyceny, reguły 18–19 |
| d7de9fd | stan prac z 29.11 w tym pliku |
| 067469d | 251 dni pracy (najwyżej 365), trasa do 50 km |
| 3fa14a9 | poprawki Rafała z komentarzy w artefakcie |
| c4d992e | odległość A–B, przewozy wózków i liczba linii w wycenie |
| 82a9303 | wiersz „Energia dla wózków” |
| 9434faa | wycena bez stawek i procentów |
| 93ae6f5 | prędkość palet w strefie z ludźmi i za ogrodzeniem, ogrodzenie w wycenie |
| 0f4bd3c | „Metoda obliczeń”, wycena w 3 grupach |
| 5055063 | ogrodzenie 400 zł za metr, domyślnie 1 osoba na każdą linię |

Ścieżka działa od początku do końca: `kalkulator.html` → `oszacuj-koszt.html` (3 kroki) → `wynik.html` → `wycena.html` (4 kroki z kontaktem i zgodą) → `wycena-wynik.html`. Dla wartości domyślnych wynik kalkulatora to 715 000 zł rocznie i budżet 882 000 zł przy zwrocie w 2 lata. Wycena to 700–990 tys. zł, 18–24 tygodnie i zwrot w 1,6–2,3 roku.

Sprawdzone 6.12 w Chrome bez okna: przypadki z sekcji 5, wszystkie napędy, grupy w tabeli (sumy zgodne co do złotówki), pole „osoby po automatyzacji” idące za liczbą linii, brak błędów w konsoli. Nie sprawdzone: prawdziwy telefon, Safari, czytnik ekranu.

Podgląd lokalny: `uruchom.cmd`, a w przeglądarce Ctrl+F5, bo zwykły serwer nie wyłącza pamięci przeglądarki. Bez tego problemu: `python .claude/skills/synergy-ui/assets/serve_nocache.py 8080 .`

### Otwarte, do decyzji Rafała

1. **Ogrodzenie po obu stronach trasy:** założenie agenta. Jeśli jedna strona to zwykle ściana, koszt ogrodzenia spada o połowę.
2. **Montaż długich tras:** kilka ekip, razem 100 m na tydzień powyżej 500 m (Założenie Synergy, do sprawdzenia).
3. **Opcja B, strona główna:** propozycje w `TRESC.md`, w tym sekcja „Jak pracujemy”, która obiecuje „około 20 pytań” i specyfikację wstępną.
4. **Połączenie `prototype-forge` z `main`** (gałąź jest już na GitHubie). Quest nie wymaga linku do prototypu.

### Następne kroki

1. Poprawki po kolejnych komentarzach Rafała w artefakcie.
2. Krok 4, reszta: linki do źródeł pod tabelą wyniku kalkulatora. Przed wstawieniem otworzyć każdy link i sprawdzić liczbę (sekcja 7).
3. Krok 5: Rafał przechodzi zadanie sam i zapisuje przebieg w karcie z `materials.md`.
4. Krok 6: jeden screenshot do questa i post w AI Prototype Arena na Circle (problem, po czym poznamy, że działa, co działa naprawdę, a co jest symulacją: sekcja 6).

### Do dopisania w Super Brainie (Rafał, ręcznie)

- **Słownik (`rules.md`):** „krzyżówka”, „obrotnica”, a nie „krzyżownica”. Słowo „krzyżownice” jest jeszcze w `brief.md` (linia 29) i w `supersprint/tydzien-2/experiments/materials.md` (linia 26).
- **Rynek:** projekty transportu wewnętrznego, które Rafał widział, często przekraczały około 1 mln zł, zależnie od zakresu.
- **Klienci:** wózki widłowe są zwykle środkiem trwałym firmy. Do zwykłego transportu firmy ich nie wynajmują.
- **Oferta i ton:** firma nie pokazuje stawek ani narzutów w procentach; wycena dzieli cenę na 3 grupy. Do klienta zwracamy się „Ciebie”.
- **Bezpieczeństwo:** przenośnik jedzie wolno w strefie z ludźmi, szybko za ogrodzeniem; ogrodzenie około 400 zł za metr (szacunek Rafała).
- **Po automatyzacji:** zwykle zostaje 1 osoba na każdą linię przenośnika.
