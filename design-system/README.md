# Synergy Engineering: design system, styl B „przemysłowy”

**Dokumentacja komponentów dla designerów, wersja v1 (do oceny), 2026-11-23**

Synergy Engineering to fikcyjna firma, integrator systemów transportu wewnętrznego. Ten dokument opisuje system wizualny, z którego zbudowano kalkulator kosztu transportu (pomysł B2): wejście, pytania i wynik. Ma pomóc designerowi wybrać komponent, ustawić go i użyć zgodnie z zasadami.

**Teza stylu:** precyzyjny przyrząd w ciemnej scenie, w wersji przemysłowej. Ekran mówi jedną rzecz naraz: wielkim hasłem albo wielką liczbą, na czerni. Złoto wskazuje tylko to, co jest wybrane albo co kliknąć. Litery są wąskie i wysokie jak na tabliczce znamionowej maszyny, a liczby wyniku stoją w rzędzie jak odczyty na panelu. Narożniki są ledwie zaokrąglone (4 px), jak obudowa urządzenia.

![Wynik kalkulatora na komputerze](img/s19-wynik-1440.png)

---

## Spis treści

- [Źródła, pokrycie i legenda](#źródła-pokrycie-i-legenda)
- [Indeks komponentów](#indeks-komponentów)
- [1. Fundamenty](#1-fundamenty): zasady, kolor, typografia, kształty i odstępy, układ, ruch, ozdoby, język
- [2. Komponenty](#2-komponenty): K01–K14
- [3. Wzorce ekranów](#3-wzorce-ekranów): wejście, pytania, wynik
- [4. Dostępność całego systemu](#4-dostępność-całego-systemu)
- [5. Luki i pytania do właściciela](#5-luki-i-pytania-do-właściciela)
- [Aneks: macierz wariantów i stanów](#aneks-macierz-wariantów-i-stanów)

---

## Źródła, pokrycie i legenda

### Materiały źródłowe

| Id | Materiał | Co zawiera |
|---|---|---|
| S01–S16 | `img/c01-nav.png` … `img/c16-band.png` | Obrazy wzorcowe komponentów, zrzuty sekcji wzornika `wzornik.html` przy szerokości okna 1440 px i skali 1 (1 piksel obrazu = 1 px CSS). Wzornik używa prawdziwego arkusza `css/synergy-ui.css`. |
| S17 | `img/s17-wejscie-1440.png` | Ekran wejścia `kalkulator.html`, komputer, cała strona |
| S18 | `img/s18-pytania-1440.png` | Ekran pytań `oszacuj-koszt.html`, krok 1, komputer |
| S19 | `img/s19-wynik-1440.png` | Ekran wyniku `wynik.html`, komputer, cała strona |
| S20 | `img/s20-wynik-390.png` | Ekran wyniku na telefonie (390 px) |
| D1 | `.claude/skills/synergy-ui/SKILL.md` | Gramatyka stylu, kompozycje, 14 wniosków z poprawek |
| D2 | `…/references/visual-system.md` | Decyzje, kolory, kontrasty, typografia, kształty, dryf |
| D3 | `…/references/components.md` | Anatomia, stany i wzorcowy CSS komponentów c01–c16 |
| D4 | `…/references/screen-recipes.md` | Przepisy na ekrany i lista audytu |
| D5 | `…/assets/tokens.css` | Tokeny i klasy typografii |
| D6 | `css/synergy-ui.css` | Arkusz wdrożony na ekranach |
| D7 | `kalkulator.html`, `oszacuj-koszt.html`, `wynik.html` | Kod HTML ekranów (atrybuty dostępności, treści) |

Data analizy: 2026-11-23. Wszystkie ścieżki `…/` prowadzą do `.claude/skills/synergy-ui/`.

### Pokrycie

- Przeanalizowano 20 obrazów (16 wzorów i 4 zrzuty ekranów) oraz 7 dokumentów i plików kodu. To cały dostarczony materiał.
- Rozpoznano **14 rodzin komponentów** (K01–K14), **3 wzorce ekranów** i fundamenty. Wzór c02 (typografia) opisano w fundamentach, a c15 („jedna myśl”) we wzorcach ekranów, bo to kompozycje, a nie osobne komponenty.
- Tryb kolorystyczny: tylko ciemny. Jasnego trybu nie ma w materiałach.
- Szerokości: komputer 1440 px, telefon 390 px; audyty sprawdzały też 320 px. Ekrany pośrednie (np. tablet 768 px) nie mają osobnych zrzutów.
- To nie jest inwentarz całego produktu. Strona główna `index.html` ma jeszcze stary styl (Archivo, kanty 2 px) i jest poza zakresem, poza logo, które ma już specyfikację z tego systemu.

### Legenda oznaczeń

| Znacznik | Znaczenie |
|---|---|
| **[P]** | Potwierdzone w dokumentacji: wartość podana w specyfikacji (D1–D6) albo widoczna na wzorze lub zrzucie. |
| **[A]** | Sprawdzone w działającym prototypie: audyt w Chrome (zrzuty 1440 / 390 / 320 px, przejście klawiaturą i myszą, 2026-11-19 i 2026-11-23). Nie obejmuje Safari, telefonu fizycznego ani czytnika ekranu. |
| **[S]** | Szacunek z obrazu. |
| **[R]** | Rekomendacja: propozycja, nie istniejąca zasada zespołu. |
| **[?]** | Do potwierdzenia: brak danych albo decyzja właściciela. |
| **[T]** | Do testu we wdrożeniu: zachowanie, którego nie da się ocenić bez testu (np. czytnik ekranu). |

Statusy pochodzenia wartości w D2: „zmierzone” (odczytane z CSS strony źródłowej), „dokumentacja” (IBM Carbon), „przyjęta propozycja” i „decyzja Rafała”. W tym dokumencie wszystkie są oznaczone [P], bo trafiły do specyfikacji.

---

## Indeks komponentów

| Id | Rodzina | Przeznaczenie | Wzór | Gdzie na ekranach |
|---|---|---|---|---|
| K01 | Nawigacja i logo | Znak firmy i przejście między stronami | c01 | S17, S18, S19, S20 |
| K02 | Przycisk | Akcja: główna, druga, tekstowa | c03 | S17, S18, S19 |
| K03 | Filtr (przycisk przełączany) | Włączenie parametru albo otwarcie menu | c04 | „Menu” na telefonie (S20) |
| K04 | Przełącznik segmentowy | Wybór jednego trybu z 2–4 | c05 | S19 („Zwrot w: 1 rok / 2 lata”) |
| K05 | Karta wyboru | Odpowiedź zamknięta z opisem i konsekwencją | c06 | S18 |
| K06 | Pole liczbowe z jednostką | Wpisanie liczby z jednostką i przyciskami − / + | c07 | ekran pytań, kroki 2–3 |
| K07 | Kroki | Postęp w formularzu wieloetapowym | c08 | S18 |
| K08 | Wynik: rząd liczb | 2–3 najważniejsze liczby wyniku | c09 | S19, S20 |
| K09 | Tabela rozbicia kosztu | Skąd się bierze liczba | c10 | S19, S20 |
| K10 | Odznaka | Status liczby: założenie, szacunek, przykład | c11 | S19 |
| K11 | Komunikat | Zastrzeżenie, ostrzeżenie, błąd | c12 | S19 |
| K12 | Karta treści i karta-scena | Krótka porcja treści; miejsce na obraz | c13 | S17 |
| K13 | Przypięty pasek | Postęp i akcja kroku po przewinięciu | c14 | ekran pytań po przewinięciu |
| K14 | Pas sekcji i linia urwania | Rytm ekranu: granica między funkcjami | c16 | S17, S19 |

---

## 1. Fundamenty

### 1.1 Zasady (gramatyka stylu)

Źródło: D1 „Gramatyka stylu”. Wszystkie [P].

1. **Ekran mówi jedną rzecz naraz.** Jedno hasło albo jedna grupa wielkich liczb na czerni. Reszta jest cicha.
2. **Złoto znaczy „wybrane” albo „kliknij”.** Złoto ma cztery role: główny przycisk (CTA), stan wybrany i aktywny, aktualny krok, liczba decyzji. **Najwyżej jeden złoty przycisk na ekranie**, licząc nawigację i przypięty pasek. Jedyny wyjątek dekoracyjny to linia urwania (K14), zawsze w ciemnym złocie.
3. **Narożniki 4 px, bez pigułek.** Wnętrze pola lub przełącznika 3 px, odznaka 2 px.
4. **Wybór bez skoku treści.** Ramka 1 px zmienia się na 2 px, a wewnętrzny odstęp maleje o 1 px.
5. **Wynik to rząd liczb-bohaterów.** Najwyżej 3 liczby, każda z podpisem i odznaką; złota tylko liczba decyzji.
6. **Dwa kroje, zero ozdobników.** Bez fontu Mono, wersalików w etykietach, kropek „·” jako separatora i strzałek w przyciskach. Wersaliki ma tylko logo.
7. **Formularz i tabela mówią językiem IBM Carbon.** Wysokości 48 / 40 / 32, liczby wyrównane do prawej, cyfry tabelaryczne.
8. **Czerwień i żółć mają znaczenie.** Czerwień: bezpieczeństwo i błąd. Żółć: tylko bezpieczeństwo.
9. **Rytm sekcji.** Co druga funkcja ekranu leży na jaśniejszym pasie z linią urwania (K14).

### 1.2 Kolor

Tylko tryb ciemny [P]. Nazwy tokenów pochodzą z D5 [P].

| Token | Wartość | Rola | Status |
|---|---|---|---|
| `--void` | #0A0A0B | Tło strony | [P] |
| `--carbon` | #121214 | Powierzchnia kart, pól, tabel, toru przełącznika; tło pasa sekcji | [P] |
| `--graphite` | #232327 | Linie podziału, ramka karty treści, tło przycisku nieaktywnego | [P] |
| `--graphite-2` | #34343A | Ramka pól, kart wyboru, przycisku drugiego, filtra, odznaki, − / + | [P] |
| `--ash` | #8A8780 | Tekst drugorzędny, jednostki, odznaki, nieaktywny segment | [P] |
| `--bone` | #EDE8DD | Tekst główny, etykiety pól | [P] |
| `--gold` | #C9A45C | Główny przycisk, stan wybrany, aktualny krok, liczba decyzji, eyebrow | [P] |
| `--gold-hi` | #E2C17E | Hover głównego przycisku, tekst aktywnego segmentu i filtra, obwódka fokusu, suma w tabeli | [P] |
| `--gold-lo` | #7E6532 | Ramka aktywnego segmentu, linia nad sumą, podkreślenie linku, linia urwania | [P] |
| `--ink` | #16130E | Tekst na złotym przycisku | [P] |
| `--signal-red` | #D7362B | Bezpieczeństwo; ramka pola z błędem, ikona błędu | [P] |
| `--signal-red-text` | #FF8A80 | Tekst komunikatu błędu pod polem | [P] |
| `--signal-yellow` | #E8B720 | Tylko bezpieczeństwo (odznaka, komunikat) | [P] |
| `--glass` | rgba(18,18,20,.8) + rozmycie 20 px | Tło przypiętego paska | [P] |
| (bez tokenu) | #5C5A55 | Tekst przycisku nieaktywnego | [P] w D3; [R] nadać mu token, np. `--ash-off` |

**Kontrast** (policzony wzorem WCAG 2.x z wartości tokenów, nie próbkowany z obrazu; D2 i obliczenia 2026-11-23):

| Para | Kontrast | Ocena |
|---|---|---|
| bone na void / carbon | 16,2 / 15,3 : 1 | tekst: AAA |
| ash na void / carbon | 5,52 / 5,22 : 1 | tekst: AA |
| ash na graphite | 4,37 : 1 | **poniżej AA**: nie pisz tekstu ash na tle graphite |
| gold na void | 8,43 : 1 | tekst: AAA |
| gold-hi na void / carbon | 11,46 / 10,84 : 1 | tekst i obwódka fokusu: AAA |
| ink na gold / gold-hi | 7,89 / 10,73 : 1 | tekst przycisku: AAA |
| signal-red na carbon | 3,97 : 1 | ramka i ikona: OK (≥ 3 : 1); **mały tekst: za mało** |
| #FF8A80 na carbon | 8,2 : 1 | tekst błędu: AAA |
| signal-yellow na void / carbon | 10,58 / 10,0 : 1 | tekst: AAA |
| gold-lo na void / carbon | 3,58 / 3,38 : 1 | ramka aktywnego segmentu, linia urwania: ≥ 3 : 1 |
| graphite-2 na void / carbon | 1,60 / 1,51 : 1 | **ramka pola, przycisku drugiego, odznaki: poniżej 3 : 1** (zob. pytanie P1) |
| carbon na void | 1,06 : 1 | pas sekcji: różnica celowo subtelna; granicę wyznacza linia urwania |

### 1.3 Typografia

Fonty: **Barlow** (400, 500, 600, 700) i **Barlow Semi Condensed** (500, 600, 700), Google Fonts, licencja SIL OFL [P]. Obie mają polskie znaki i cyfry tabelaryczne (sprawdzone 2026-11-19) [P]. Barlow nawiązuje do oznakowania drogowego i tabliczek (rodzina DIN) [P, D2].

![Skala typografii](img/c02-type.png)

| Token (klasa) | Rozmiar / interlinia (px) | Waga | Światło | Font | Rola | Telefon ≤ 900 px |
|---|---|---|---|---|---|---|
| `t-display-01` | 84 / 84 | 600 | −0,005 em | Semi Condensed | Jedno hasło ekranu otwarcia | 48 / 50 |
| `t-display-02` | 68 / 70 | 600 | −0,005 em | Semi Condensed | Tytuł kalkulatora, hasło sekcji | 42 / 44 |
| `t-h1` | 52 / 56 | 600 | 0 | Semi Condensed | Nagłówek sekcji | 36 / 40 |
| `t-h2` | 36 / 42 | 600 | 0 | Semi Condensed | Nagłówek bloku („Ile kosztuje Cię obecny sposób”) | 30 / 36 |
| `t-h3` | 28 / 34 | 600 | 0 | Semi Condensed | Pytanie w kalkulatorze | 24 / 30 |
| `t-h4` | 20 / 28 | 600 | 0 | Barlow | Tytuł karty, tytuł tabeli | 20 / 28 |
| `t-h5` | 17 / 24 | 600 | 0 | Barlow | Nagłówek grupy pól | 17 / 24 |
| `t-h6` | 15 / 20 | 600 | 0 | Barlow | Nagłówek tabeli | 15 / 20 |
| `t-body-lg` | 20 / 30 | 400 | 0 | Barlow | Zdanie pod hasłem | 20 / 30 |
| `t-body` | 17 / 26 | 400 | 0 | Barlow | Tekst podstawowy | 17 / 26 |
| `t-body-sm` | 15 / 22 | 400 | 0 | Barlow | Opisy w kartach, pomoc pod pytaniem | 15 / 22 |
| `t-caption` | 13 / 18 | 400 | 0 | Barlow | Tekst pod polem, przypis, stopka | 13 / 18 |
| `t-num-xl` | 72 / 72 | 600 | 0 | Semi Condensed, cyfry tabelaryczne | Liczby wyniku | 52 / 54 |
| `t-num-md` | 30 / 34 | 600 | 0 | Semi Condensed, cyfry tabelaryczne | Liczby pomocnicze | 30 / 34 |
| `t-kicker` | 18 / 24 | 600 | 0,01 em | Semi Condensed | Eyebrow nad hasłem (zwykle złoty) | 18 / 24 |
| `t-label` | 15 / 20 | 600 | 0 | Barlow | Etykieta, nazwa grupy, „Krok 2 z 4” | 15 / 20 |

Wszystkie wartości [P] (D2, D5). Na ekranach nie pokazano `t-h5`, `t-h6` i `t-num-md`: istnieją w skali, ale nie mają jeszcze wystąpienia [P].

**Zasady składu** [P, D2]:

- Hasło ma 2–5 słów. Nie zmniejszaj stopnia, żeby się zmieściło: skróć tekst albo weź `t-display-02`.
- Bez wersalików i rozstrzelonych liter w etykietach, odznakach, eyebrow i przyciskach. Bez „·” jako separatora: „Założenie: 75 % kosztu”, nie „Założenie · 75 % kosztu”.
- Kwoty po polsku: twarda spacja tysięcy (`600&nbsp;000&nbsp;zł`), przecinek dziesiętny (`42,50`). Liczba nie może się rozpaść na dwa wiersze.
- Cyfry tabelaryczne w tabelach, polach i wynikach.
- Jednoliterowe spójniki i przyimki (a, i, o, u, w, z) wiązane twardą spacją z następnym słowem.

### 1.4 Kształty, wymiary i odstępy

| Token | Wartość | Użycie | Status |
|---|---|---|---|
| `--r` | 4 px | Przyciski, pola, tor przełącznika, filtry, karty, komunikaty, pasek | [P] |
| `--r-in` | 3 px | Element wewnątrz pola lub przełącznika: − / +, aktywny segment, ikona komunikatu | [P] |
| `--r-tag` | 2 px | Odznaka | [P] |
| `--h-lg` / `--h-md` / `--h-sm` | 48 / 40 / 32 px | Wysokość przycisków i pól | [P] |
| `--sp-1` … `--sp-10` | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px | Skala odstępów | [P] |
| Ramki | 1 px; 2 px przy wyborze, fokusie pola i błędzie | Karty wyboru, pola | [P] |
| Obwódka fokusu | 2 px `--gold-hi`, odstęp 2–3 px | Wszystkie elementy klikalne | [P] |
| Cienie | brak | Hierarchię dają powierzchnia, linia i odstęp | [P] |
| Gradient | tylko w tle karty-sceny | K12 | [P] |

Uwaga: część odstępów w arkuszu (np. 88 px w pasie, 72 px nad linią urwania, 10 px pod liczbą wyniku) jest spoza skali `--sp` [P, D6]. [R] Albo dopisać je do skali, albo zaokrąglić do najbliższych wartości (96, 64, 8/12).

### 1.5 Układ i punkty łamania

| Element | Wartość | Status |
|---|---|---|
| Szerokość treści | 1200 px (`--content`) | [P] |
| Margines boczny | 64 px; ≤ 900 px: 24 px (`--gutter`) | [P] |
| Rama strony | `.wrap`: treść wyśrodkowana, maks. 1200 + 2 × margines | [P] |
| Formularz pytań | jedna kolumna, maks. 640 px | [P] |
| Punkt 900 px | telefon i tablet: jedna kolumna, „Menu” zamiast linków, mniejsza skala nagłówków i liczb | [P] |
| Punkt 600 px | mały telefon: kroki jako „Krok 2 z 4”, karta wyboru w dwóch wierszach, tabela bez przewijania, pole na całą szerokość | [P] |
| Zakres 901–1100 px | liczby wyniku 60 / 62 px, żeby trzy kwoty zmieściły się w rzędzie | [P] |
| 320 px | brak przewijania strony w bok na wszystkich trzech ekranach | [A] |

### 1.6 Ruch

Tylko przejścia hover i fokus (np. kolor tła i ramki 0,15 s) [P]. Bez animacji wejścia, paralaksy i liczników, które „nabijają” liczby [P]. Przy `prefers-reduced-motion: reduce` przejścia są wyłączone [P, D6]. Ruchu nie badano z użytkownikami [?].

### 1.7 Ikony i ozdoby

- Jedyne ikony to znaki „i” (informacja) i „!” (ostrzeżenie, błąd) w kwadracie 22 px z narożnikiem 3 px, jak znak informacyjny na maszynie (K11) [P]. Nie ma biblioteki ikon. Ikona „(i)” w kółku to wzór dryfu [P, D2].
- Jedyna ozdoba to linia urwania z rysunku technicznego (K14) [P].
- Bez zdjęć. Karta-scena (K12) trzyma miejsce na przyszłą scenę 3D [P].

### 1.8 Treść i język

- Firma i liczby są fikcyjne. **Każda zmyślona liczba ma odznakę** „Założenie”, „Szacunek” albo „Liczba przykładowa” [P].
- Przy wyniku zawsze stoi: **„Szacunek niewiążący, to nie jest oferta.”** [P]
- Przycisk mówi czasownikiem, co się stanie: „Policz koszt”, „Pokaż wynik”, „Umów rozmowę z inżynierem” [P].
- Eyebrow to zwykła fraza („Kalkulator kosztu transportu”), nie „KATEGORIA · PODKATEGORIA” [P].
- Ryzyko maszyn jest „zmniejszane do akceptowalnego poziomu”, nie „eliminowane”. Przepisy zawsze ze źródłem i zastrzeżeniem, że to nie porada prawna [P].
- Bez zmyślonych opinii, logotypów klientów, certyfikatów i realizacji [P].
- Lokalizacja: tylko polski [P]. Inne języki i pismo od prawej do lewej nie są przewidziane [?].

---

## 2. Komponenty

### K01 Nawigacja i logo

![Nawigacja: komputer i telefon](img/c01-nav.png)

**Przeznaczenie i wybór.** Pasek na górze każdej strony: logo prowadzi na stronę główną, 3–4 linki prowadzą do stron i sekcji [P]. Na ekranach kalkulatora nawigacja nie ma złotego przycisku, bo każdy ekran ma własny (zasada jednego złotego przycisku) [P, S17–S19]. Złoty przycisk w nawigacji tylko na ekranie bez własnego CTA [P, D3].

**Anatomia**

| Część | Wymagana? | Składowa / źródło | Co można zmienić |
|---|---|---|---|
| Logo: SYNERGY + ENGINEERING | wymagana | tekst, nie obraz [P] | nic; specyfikacja logo jest stała [P] |
| Linki | wymagane na komputerze (3–4) | link tekstowy [P] | treść i liczba w zakresie 3–4 [P] |
| Przycisk „Menu” | wymagany ≤ 900 px | K03 z `aria-expanded` [P] | nic |
| Panel menu | wymagany ≤ 900 px | lista linków pod nawigacją [P] | treść linków |
| Linia pod spodem | wymagana | 1 px `--graphite` [P] | nic |
| Złoty przycisk | opcjonalny | K02 główny [P] | tylko gdy ekran nie ma własnego CTA [P] |

**Warianty, rozmiary i stany**

| Oś | Wartość | Kiedy | Co się zmienia | Status |
|---|---|---|---|---|
| Układ | komputer | > 900 px | logo 24 / 14 px, linki w rzędzie | [P] S01 |
| Układ | telefon | ≤ 900 px | logo 20 / 11,5 px, „Menu” zamiast linków | [P] S01, S20 |
| Link | domyślny / hover / aktualna strona | zawsze | ash, potem bone; aktualna strona bone z `aria-current` | [P] |
| Link | fokus z klawiatury | zawsze | obwódka 2 px gold-hi, odstęp 3 px | [P] |
| Menu | zamknięte / otwarte | ≤ 900 px | „Menu” ze złotą ramką i tekstem gold-hi; panel z linkami 18 px | [P]; Esc zamyka [A] |

**Właściwości**

| Właściwość | Wartości pokazane | Domyślna | Efekt | Status |
|---|---|---|---|---|
| Aktualna strona | jeden z linków | brak | link w kolorze bone | [P] |
| CTA w nawigacji | tak / nie | nie (na ekranach kalkulatora) | złoty przycisk po prawej | [P] |

**Tokeny i style**: tło void; linia `--graphite`; linki `--ash` i `--bone`; logo `--bone` i `--gold` [P].

**Wymiary i układ**

| Element | Wartość | Status |
|---|---|---|
| Wysokość paska | 68 px | [P] |
| Odstęp między linkami | 24 px | [P] |
| Odstęp SYNERGY–ENGINEERING | 10 px; telefon 8 px | [P] |
| Logo + „Menu” przy 320 px | 165 + 65 px, mieszczą się w 272 px treści | [A] |

**Typografia**

| Rola | Font i waga | Rozmiar / interlinia | Światło | Kolor |
|---|---|---|---|---|
| SYNERGY | Semi Condensed 700 | 24 / 24 (telefon 20) | 0,02 em | bone |
| ENGINEERING | Semi Condensed 500 | 14 / 14 (telefon 11,5) | 0,14 em | gold |
| Link | Barlow 500 | 15 / 20 | 0 | ash, aktualny bone |
| Link w panelu menu | Barlow 500 | 18 / 24 | 0 | ash, aktualny bone |

Proporcja 24 : 14 w logo jest decyzją Rafała [P]. Wersaliki w logo są wpisane w tekst, a link ma nazwę dostępną „Synergy Engineering, strona główna” [P, D7].

**Zachowanie i treść.** „Menu” otwiera panel pod nawigacją, ponowne kliknięcie albo Esc go zamyka [A]. Linki krótkie, rzeczownikiem lub pytaniem: „Jak powstaje linia”, „Kalkulator”, „Jak liczymy” [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Na ekranie z „Policz koszt” nawigacja bez złotego przycisku | Złoty „Policz koszt” w nawigacji i drugi w haśle | Dwa złote przyciski łamią zasadę jednego CTA [P] |
| Logo zmieniane w `synergy-ui.css` i `styles.css` naraz | Zmiana logo tylko na nowych ekranach | Logo na stronie głównej rozjechało się już raz (2026-11-19) [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
|---|---|---|---|---|
| Pominięcie nawigacji | link „Przejdź do treści” na każdym ekranie | [P] | WCAG 2.4.1 (A) | Tab po wczytaniu strony |
| Przycisk „Menu” | `aria-expanded`, `aria-controls` | [P]; Esc [A] | APG Disclosure | czytnik ekranu: „przycisk, zwinięty / rozwinięty” [T] |
| Aktualna strona | `aria-current` na linku | [P] | WCAG 1.3.1 (A) | czytnik ekranu [T] |
| Fokus | obwódka gold-hi 11,46 : 1 na void | [P] | WCAG 2.4.7 (AA) | Tab przez linki [A] |
| Rozmiar celu | link ma 20 px wysokości, linki dzieli 24 px | [?] | WCAG 2.5.8 (AA): min. 24 × 24 px albo wyjątek odstępu | prawdopodobnie spełnia wyjątek odstępu; zmierzyć obszar klikalny [T]; [R] dla pewności padding pionowy 2 px |

**Źródła i otwarte kwestie.** S01, S17–S20, D3 c01, D6. Luka: obszar klikalny linków w nawigacji na komputerze może być niższy niż 24 px [?].

---

### K02 Przycisk

![Przyciski: warianty, rozmiary, fokus](img/c03-btn.png)

**Przeznaczenie i wybór.** Przycisk wywołuje akcję albo przechodzi dalej w ścieżce. Główny (złoty) tylko dla najważniejszej akcji ekranu, **jeden na ekran** [P]. Drugi dla akcji pobocznej obok głównej („Jak liczymy”, „Wstecz”, „Zmień dane”) [P]. Tekstowy dla akcji w treści [P]. Do włączania parametru lub otwierania menu użyj K03, nie przycisku [R].

**Anatomia**

| Część | Wymagana? | Źródło | Co można zmienić |
|---|---|---|---|
| Kontener 4 px | wymagany | [P] | wariant, rozmiar |
| Etykieta | wymagana | [P] | treść: czasownik + co się stanie |
| Ikona | nie pokazano | [P] brak strzałek | [?] czy ikony są dopuszczalne |

**Warianty, rozmiary i stany**

| Oś | Wartość | Kiedy | Co się zmienia | Status |
|---|---|---|---|---|
| Wariant | główny | najważniejsza akcja ekranu | tło gold, tekst ink | [P] S03, S17–S19 |
| Wariant | drugi | akcja poboczna | tło przezroczyste, ramka graphite-2, tekst bone | [P] S03, S17–S19 |
| Wariant | tekstowy | akcja w treści | złoty tekst podkreślony gold-lo | [P] S03; na ekranach nie pokazano |
| Rozmiar | lg 48 px | domyślnie na ekranach | wysokość 48, tekst 17 | [P] |
| Rozmiar | md 40 px | gęstsze miejsca | wysokość 40, tekst 16 | [P] S03; na ekranach nie pokazano |
| Rozmiar | sm 32 px | przypięty pasek K13 | wysokość 32, tekst 15 | [P] S14 |
| Stan | hover | wskazanie myszą | główny gold-hi; drugi ramka ash | [P] [A] |
| Stan | fokus | klawiatura | obwódka 2 px gold-hi, odstęp 3 px | [P] S03 [A] |
| Stan | nieaktywny | akcja niedostępna | tło graphite, tekst #5C5A55 | [P] S03; na ekranach nie pokazano |

**Właściwości**

| Właściwość | Wartości | Domyślna | Status |
|---|---|---|---|
| wariant | główny, drugi, tekstowy | nie określono | [P] |
| rozmiar | lg, md, sm | lg w użyciu na ekranach (nie jest to zapisana domyślna) | [P] |
| nieaktywny | tak / nie | nie | [P] |

**Tokeny i style**: `--gold`, `--gold-hi`, `--ink`, `--graphite-2`, `--ash`, `--graphite`, `--gold-lo`, `--r` [P].

**Wymiary i układ**

| Element | lg / md / sm | Status |
|---|---|---|
| Wysokość | 48 / 40 / 32 px | [P] |
| Odstęp boczny | 24 / 18 / 14 px | [P] |
| Odstęp między przyciskami w grupie | 12 px | [P] |
| Zawijanie tekstu | nie (`white-space: nowrap`) | [P] |

**Typografia**: Barlow 600, 17 / 16 / 15 px, interlinia 1 [P].

**Zachowanie i treść.** Etykieta 1–4 słowa, czasownik: „Policz koszt”, „Dalej”, „Pokaż wynik”, „Umów rozmowę z inżynierem” [P]. Bez „→” [P]. Ostatni krok formularza zmienia „Dalej” na „Pokaż wynik” [A].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| „Policz koszt” (główny) + „Jak liczymy” (drugi) | Dwa złote przyciski obok siebie | Złoto traci znaczenie „to kliknij” [P] |
| „Umów rozmowę z inżynierem” | „Dalej →”, „Wyślij” | Strzałka to wzór dryfu; „Wyślij” nie mówi, co się stanie [P] |
| Krótka etykieta, która mieści się w telefonie | Długa etykieta z `nowrap` | Na stronie głównej długi przycisk przesuwał stronę w bok (2026-11-23) [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
|---|---|---|---|---|
| Kontrast tekstu | ink na gold 7,89 : 1; bone na void 16,2 : 1 | [P] | WCAG 1.4.3 (AA) | obliczone z tokenów |
| Granica przycisku drugiego | ramka graphite-2 1,6 : 1 | [?] | WCAG 1.4.11 (AA) | przycisk rozpoznaje się po tekście; decyzja P1 |
| Fokus | obwódka gold-hi | [P] [A] | WCAG 2.4.7 (AA) | Tab |
| Rozmiar celu | min. 32 px wysokości | [P] | WCAG 2.5.8 (AA) | spełnione dla wszystkich rozmiarów |
| Nieaktywny | tekst 2,27 : 1 | [P] | WCAG 1.4.3: wyjątek dla elementów nieaktywnych | [R] wyjaśnić obok, dlaczego niedostępny |
| Rola | `<button>` albo `<a>` zależnie od akcji | [P] D7 | APG Button | czytnik ekranu [T] |

**Źródła i otwarte kwestie.** S03, S14, S17–S19, D3 c03. Luki: brak wzoru z ikoną; brak zapisanego rozmiaru domyślnego [?].

---

### K03 Filtr (przycisk przełączany)

![Filtr: domyślny, aktywny, Menu](img/c04-chip.png)

**Przeznaczenie i wybór.** Przycisk, który coś włącza albo rozwija: parametr kalkulatora („2 zmiany”) albo menu na telefonie [P]. Na ekranach występuje tylko jako „Menu” [P, S20]. Gdy użytkownik wybiera **jeden** tryb z kilku, użyj K04; gdy odpowiada na pytanie z opisem, użyj K05 [R].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Kontener 38 px, ramka graphite-2 | wymagany | [P] |
| Etykieta | wymagana | [P] |
| Licznik lub ikona | nie pokazano; arkusz ma odstęp 8 px na drugi element | [?] |

**Warianty i stany**

| Stan | Sygnał | Status |
|---|---|---|
| domyślny | ramka graphite-2, tekst bone | [P] S04 |
| hover | ramka ash | [P] |
| aktywny (`aria-pressed="true"` albo `aria-expanded="true"`) | ramka gold, tekst gold-hi | [P] S04 |
| fokus | obwódka 2 px gold-hi, odstęp 3 px | [P] |
| nieaktywny | nie pokazano | [?] |

**Właściwości**: etykieta (tekst); aktywny (tak / nie) [P]. Domyślna: nieaktywny filtr [?].

**Tokeny i style**: `--graphite-2`, `--ash`, `--gold`, `--gold-hi`, `--bone`, `--r` [P].

**Wymiary i układ**: wysokość 38 px; odstęp boczny 14 px; narożnik 4 px [P]. Odstęp między filtrami we wzorze ok. 16 px [S, S04].

**Typografia**: Barlow 500, 15 / 20 px, bone; aktywny gold-hi [P].

**Zachowanie i treść.** Etykieta to nazwa parametru, krótko („Wózki widłowe”, „2 zmiany”) [P]. Filtrów w działającym kalkulatorze jeszcze nie ma [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Aktywny filtr: złota ramka **i** atrybut `aria-pressed` | Aktywny filtr oznaczony tylko kolorem | Informacja nie może zależeć tylko od koloru (WCAG 1.4.1) [R] |
| Filtr do parametru, K04 do trybu | Rząd filtrów jako wybór jednej opcji | Filtry są niezależne, przełącznik wyklucza pozostałe opcje [R] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec |
|---|---|---|---|
| Stan | `aria-pressed` albo `aria-expanded` | [P] | APG Button (przełączany), Disclosure |
| Rozmiar celu | 38 px | [P] | WCAG 2.5.8 (AA): spełnione |
| Granica | ramka graphite-2 1,6 : 1 | [?] | WCAG 1.4.11; decyzja P1 |

**Źródła i otwarte kwestie.** S04, S20, D3 c04. Luki: licznik, ikona i stan nieaktywny nie są pokazane [?].

---

### K04 Przełącznik segmentowy

![Przełącznik segmentowy](img/c05-seg.png)

**Przeznaczenie i wybór.** Wybór jednego trybu z 2–4 krótkich opcji, który od razu zmienia widok, np. „Zwrot w: 1 rok / 2 lata” na wyniku [P, S19]. Gdy opcje potrzebują opisu, użyj K05 [R].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Etykieta grupy obok („Zwrot w”) | wymagana | [P] `t-label` ash |
| Tor | wymagany | [P] tło carbon, ramka graphite-2 |
| Segmenty 2–4 | wymagane | [P]; w środku prawdziwe pola radio |

**Warianty i stany**

| Stan | Sygnał | Status |
|---|---|---|
| segment domyślny | tekst ash | [P] |
| hover | tekst bone | [P] |
| wybrany | tło void, ramka gold-lo, tekst gold-hi (ramka, nie cień) | [P] S05, S19 |
| fokus | obwódka 2 px gold-hi, odstęp 2 px | [P] [A] |
| liczba opcji | 2 (ekran wyniku), 3 (wzór) | [P] S05 |

**Właściwości**

| Właściwość | Wartości | Domyślna | Status |
|---|---|---|---|
| opcje | 2–4 | — | [P] |
| wybrana opcja | jedna | na wyniku „2 lata” | [P] D7 |
| etykieta grupy | tekst | — | [P] |

**Tokeny i style**: `--carbon`, `--graphite-2`, `--void`, `--gold-lo`, `--gold-hi`, `--ash`, `--r` (tor), `--r-in` (segment) [P].

**Wymiary i układ**

| Element | Wartość | Status |
|---|---|---|
| Tor | 44 px (ramka 1 + padding 3 + segment 36) | [P] |
| Segment | 36 px, odstęp boczny 16 px, przerwa 2 px | [P] |
| Etykieta grupy – tor | 12 px | [P] |

**Typografia**: segment Barlow 500, 15 px; etykieta grupy `t-label` 15 / 20 [P].

**Zachowanie i treść.** Zmiana od razu podmienia liczbę decyzji na wyniku (450 000 zł albo 900 000 zł), a zmiana jest ogłaszana przez `aria-live="polite"` [P] [A]. Opcje krótkie, 1–2 słowa [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Aktywny segment z ramką gold-lo | Aktywny segment wypełniony złotem | Wyglądałby jak drugi złoty przycisk [P] |
| 2–4 opcje | 5 i więcej | Przy wąskim ekranie się nie zmieszczą [R] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
|---|---|---|---|---|
| Rola | `role="radiogroup"`, prawdziwe radio | [P] | APG Radio Group | strzałki zmieniają wybór [A] |
| Kontrast | gold-hi na void 11,46 : 1; ash na carbon 5,22 : 1 | [P] | WCAG 1.4.3 | — |
| Granica wybranego | gold-lo na void 3,58 : 1 | [P] | WCAG 1.4.11 | — |
| Ogłoszenie zmiany | `aria-live="polite"` przy liczbie decyzji | [P] | WCAG 4.1.3 (AA) | czytnik ekranu [T] |
| Rozmiar celu | segment 36 px | [P] | WCAG 2.5.8 | — |

**Źródła i otwarte kwestie.** S05, S19, D3 c05, D7 `wynik.html`.

---

### K05 Karta wyboru

![Karty wyboru: wybrana, domyślna, nieaktywna](img/c06-opt.png)

**Przeznaczenie i wybór.** Odpowiedź zamknięta, gdy opcja potrzebuje opisu albo pokazania konsekwencji („ludzie, wózki, energia”) [P]. Cała karta jest klikalna [P]. Do krótkich trybów bez opisu użyj K04 [R].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Kontener 4 px z ukrytym polem radio | wymagany | [P] |
| Tytuł | wymagany | [P] |
| Opis | opcjonalny | [P]; obie wersje na ekranie pytań |
| Wartość lub konsekwencja po prawej | opcjonalna | [P] („ludzie, wózki”) |
| Słowo „wybrane” | wymagane na wybranej karcie | [P] |
| Nazwa grupy nad kartami | wymagana | [P] pytanie `t-h3` albo `t-label` 16 / 22 |

**Warianty i stany**

| Stan | Sygnał | Status |
|---|---|---|
| domyślna | ramka 1 px graphite-2, padding 15 | [P] S06 |
| hover | ramka ash | [P] |
| wybrana | ramka 2 px gold, padding 14, słowo „wybrane” | [P] S06, S18 |
| fokus | obwódka 2 px gold-hi, odstęp 3 px | [P] [A] |
| nieaktywna | przezroczystość 45 %, wyjaśnienie w opisie | [P] S06, S18 |
| układ | komputer: wartość po prawej; ≤ 600 px: wartość pod opisem | [P] |

**Właściwości**

| Właściwość | Wartości | Domyślna | Status |
|---|---|---|---|
| tytuł, opis, wartość | tekst | — | [P] |
| wybrana | tak / nie | na ekranie: „Wózki widłowe”, „2 zmiany” zaznaczone od startu | [P] D7; [?] czy zaznaczać domyślnie |
| nieaktywna | tak / nie, z powodem | nie | [P] |

**Tokeny i style**: `--carbon`, `--graphite-2`, `--ash`, `--gold`, `--gold-hi`, `--bone`, `--r` [P].

**Wymiary i układ**: padding 15 px (wybrana 14 px); odstęp tytuł / wartość 16 px; odstęp między kartami 12 px; szerokość do 640 px (kolumna formularza) [P].

**Typografia**

| Rola | Font | Rozmiar / interlinia | Kolor |
|---|---|---|---|
| Tytuł | Barlow 600 | 18 / 24 | bone |
| Opis | Barlow 400 | 15 / 22 | ash |
| Wartość | Barlow 400 | 15 / 22 | ash |
| „wybrane” | Barlow 600 | 16 / 22 | bone |

**Zachowanie i treść.** Kliknięcie w dowolne miejsce karty wybiera opcję [A]. Nieaktywna karta mówi, dlaczego jest niedostępna: „Tego kalkulator nie policzy, omówimy to na rozmowie” [P]. Wybór sposobu transportu pokazuje albo chowa pola o wózkach w kroku 3 [A].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Wybrana karta ze słowem „wybrane” | Wybrana karta tylko w złotej ramce | WCAG 1.4.1: nie tylko kolor [P] |
| Nieaktywna z wyjaśnieniem | Nieaktywna bez słowa | Użytkownik nie wie, co z nią zrobić [P] |
| Ramka 2 px i padding 14 px | Ramka 2 px bez zmiany paddingu | Treść skoczyłaby o 1 px [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
|---|---|---|---|---|
| Rola | `<label>` z polem radio, grupa w `<fieldset>` z `<legend>` | [P] | APG Radio Group; WCAG 1.3.1 | strzałki i Tab [A] |
| Nieaktywna | `disabled` + `aria-describedby` z powodem | [P] | WCAG 4.1.2 (A) | czytnik ekranu [T] |
| Granica karty | graphite-2 1,51 : 1 na carbon | [?] | WCAG 1.4.11; decyzja P1 | — |
| Wybrana | gold na carbon 7,97 : 1 + słowo | [P] | WCAG 1.4.1, 1.4.11 | — |

**Źródła i otwarte kwestie.** S06, S18, D3 c06, D7. Pytanie: czy pytania kalkulatora mają mieć odpowiedź zaznaczoną od startu [?].

---

### K06 Pole liczbowe z jednostką

![Pole liczbowe: domyślne, fokus, błąd](img/c07-inp.png)

**Przeznaczenie i wybór.** Wpisanie liczby z jednostką: osoby, dni, stawka, liczba wózków, koszt roczny [P]. Przyciski − / + pozwalają zmieniać wartość bez klawiatury [P]. Do wyboru z kilku stałych wartości (np. liczba zmian) użyj K05 [P, S18].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Etykieta nad polem | wymagana | [P] |
| Pole z wartością | wymagane | [P] |
| Jednostka w polu („os.”, „dni”, „zł/h”, „szt.”, „zł/rok”) | wymagana przy liczbie z jednostką | [P] D7 |
| Przyciski − / + | opcjonalne | [P]; na wszystkich polach kalkulatora |
| Tekst pomocy pod polem | opcjonalny | [P] |
| Komunikat błędu pod polem | wymagany w stanie błędu | [P] |

**Warianty i stany**

| Stan | Sygnał | Status |
|---|---|---|
| domyślne | ramka 1 px graphite-2, tło carbon | [P] S07 |
| fokus | ramka 2 px gold | [P] S07 [A] |
| błąd | ramka 2 px signal-red + komunikat #FF8A80, co wpisać | [P] S07 [A] |
| nieaktywne | przezroczystość 45 % | [P] D6; nie pokazano na obrazie |
| − / + hover / fokus | ramka ash / obwódka gold-hi | [P] |

**Właściwości**

| Właściwość | Wartości pokazane | Status |
|---|---|---|
| etykieta | „Osoby przy transporcie na jednej zmianie”, „Dni pracy w roku”, „Średni koszt godziny pracy z narzutami pracodawcy”, „Liczba wózków”, „Leasing i serwis jednego wózka rocznie” | [P] D7 |
| jednostka | os., dni, zł/h, szt., zł/rok | [P] |
| typ liczby | całkowita (`inputmode="numeric"`) albo z przecinkiem (`decimal`) | [P] |
| zakres | np. dni 1–366 | [P] S07; pozostałe zakresy [?] |
| wartość startowa | wartości przykładowe, opisane w pomocy | [P] |

**Tokeny i style**: `--carbon`, `--graphite-2`, `--gold`, `--signal-red`, `--signal-red-text`, `--void` (− / +), `--r`, `--r-in` [P].

**Wymiary i układ**

| Element | Wartość | Status |
|---|---|---|
| Wysokość pola | 48 px | [P] |
| Padding pola | lewy 16, prawy 5 px (w fokusie i błędzie 15 / 4) | [P] |
| − / + | 36 × 36 px, narożnik 3 px | [P] |
| Etykieta – pole – pomoc | 8 px | [P] |
| Szerokość | maks. 340 px; ≤ 600 px cała szerokość | [P] |
| Pola w kroku | jedna kolumna, odstęp 28 px; między grupami (pole i karty wyboru) 32 px | [P] |

**Typografia**

| Rola | Font | Rozmiar / interlinia | Kolor |
|---|---|---|---|
| Etykieta | Barlow 600 | 16 / 22 | bone |
| Wartość | Barlow 500, cyfry tabelaryczne | 18 | bone |
| Jednostka | Barlow 400 | 15 | ash |
| Pomoc | Barlow 400 | 13 / 18 | ash |
| Błąd | Barlow 500 | 13 / 18 | #FF8A80 |
| − / + | Barlow 500 | 20 | bone |

**Zachowanie i treść.**
- Pole przyjmuje „24 000” i „42,50”, dlatego to pole tekstowe z klawiaturą liczbową, a nie `type="number"` [P] [A].
- − / + zmieniają wartość o krok [A]; [?] wielkość kroku dla stawek.
- Walidacja przy „Dalej”: błędne pola dostają ramkę i komunikat, fokus przechodzi na pierwsze błędne pole, a krok w K07 robi się czerwony [A]. Po poprawie błąd znika [A].
- Komunikat mówi, **co wpisać**: „Rok ma najwyżej 366 dni. Wpisz liczbę od 1 do 366.” [P]

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| „Wpisz liczbę od 1 do 366.” | „Błędna wartość” | Komunikat ma prowadzić do poprawy (WCAG 3.3.3) [P] |
| Tekst błędu w #FF8A80, ramka w signal-red | Tekst błędu w signal-red | signal-red ma na carbon 3,97 : 1, za mało dla 13 px [P] |
| Jednostka w polu, zwykłą pisownią („zł/h”) | Jednostka w etykiecie wersalikami | Wersaliki to wzór dryfu [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
|---|---|---|---|---|
| Etykieta | `<label for>` | [P] | WCAG 3.3.2 (A), 1.3.1 | — |
| Pomoc i błąd | `aria-describedby`, `aria-invalid="true"` | [P] | WCAG 3.3.1 (A), 4.1.2 | czytnik ekranu [T] |
| Jednostka | ukryta przed czytnikiem (`aria-hidden`) | [P] | WCAG 1.3.1 | [?] czy jednostka jest w etykiecie lub pomocy; [R] dodać ją do nazwy dostępnej |
| − / + | `aria-label` („Zmniejsz liczbę osób”) | [P] | APG Spinbutton (wzorzec pokrewny) | [T] |
| Granica pola | graphite-2 1,51 : 1 | [?] | WCAG 1.4.11; decyzja P1 | — |
| Fokus | ramka 2 px gold | [P] [A] | WCAG 2.4.7 | Tab |
| Zasłonięcie fokusu | pole ma `scroll-margin-top: 96px`, żeby nie wjechało pod pasek K13 | [P] | WCAG 2.4.11 (AA) | przewijanie z klawiatury [T] |

**Źródła i otwarte kwestie.** S07, S18, D3 c07, D6, D7. Luki: zakresy i kroki pozostałych pól; wzór stanu nieaktywnego [?].

---

### K07 Kroki

![Kroki: postęp i krok z błędem](img/c08-steps.png)

**Przeznaczenie i wybór.** Pokazuje, gdzie jest użytkownik w formularzu wieloetapowym (minimum 3 kroki) [P]. Kroki nie są klikalne [P, D7].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Linia nad krokami | wymagana | [P] |
| Numer („01”) | wymagany | [P] |
| Nazwa kroku | wymagana na komputerze | [P] |
| Podsumowanie „Krok 2 z 4” + nazwa | wymagane ≤ 600 px | [P] |

**Warianty i stany**

| Stan | Sygnał | Status |
|---|---|---|
| ukończony | linia bone, nazwa bone | [P] S08 |
| aktualny | linia i numer gold, nazwa bone, `aria-current="step"` | [P] S08, S18 |
| przyszły | numer i nazwa ash | [P] |
| z błędem | linia signal-red | [P] S08 [A] |
| telefon ≤ 600 px | same linie + „Krok 2 z 4” i nazwa aktualnego kroku | [P] |

**Właściwości**: liczba kroków (na ekranie 4: Transport, Ludzie i zmiany, Stawki, Wynik); aktualny krok; kroki z błędem [P].

**Tokeny i style**: `--graphite-2` (linia bazowa), `--bone`, `--gold`, `--signal-red`, `--ash` [P].

**Wymiary i układ**: linia bazowa 1 px, linia stanu 2 px; padding górny 12 px; numer i nazwa jeden pod drugim, odstęp 2 px; kroki dzielą szerokość po równo [P].

**Typografia**: numer Semi Condensed 600, 15 / 20, cyfry tabelaryczne; nazwa Barlow 500, 15 / 20 [P].

**Zachowanie i treść.** Nazwa kroku: jedno jasne słowo albo „rzeczownik i rzeczownik” („Ludzie i zmiany”) [P]. Krok „Wynik” prowadzi na osobny ekran [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Aktualny krok: złota linia **i** `aria-current` | Tylko złota linia | Czytnik ekranu nie widzi koloru [P] |
| Na telefonie „Krok 2 z 4” | Ściśnięte nazwy kroków w 320 px | Nazwy się nie mieszczą [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec |
|---|---|---|---|
| Struktura | `<ol aria-label="Kroki kalkulatora">`, `aria-current="step"` | [P] | WCAG 1.3.1; ARIA `aria-current` |
| Podsumowanie na telefonie | `aria-hidden="true"`, bo lista zostaje dostępna | [P] | czytnik ekranu [T] |
| Krok z błędem | tylko kolor linii | [?] | WCAG 1.4.1; [R] dodać tekst ukryty wizualnie „błąd” |

**Źródła i otwarte kwestie.** S08, S18, D3 c08, D7.

---

### K08 Wynik: rząd liczb

![Wynik: trzy liczby w rzędzie](img/c09-res.png)

**Przeznaczenie i wybór.** Pokazuje 2–3 najważniejsze liczby wyniku jak odczyty na panelu maszyny [P]. Kolejność wynika z mechanizmu B2: najpierw koszt obecnego stanu, potem oszczędność, na końcu budżet systemu [P]. Do rozbicia jednej liczby na składniki użyj K09 [P].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Linie: nad rzędem, pod nim i między liczbami | wymagane | [P] |
| Liczba | wymagana (2–3) | [P] |
| Podpis pod liczbą | wymagany | [P] |
| Odznaka K10 | wymagana przy każdej liczbie | [P] |
| Nad rzędem: eyebrow, tytuł `t-h2`, przełącznik K04 | wymagane na ekranie wyniku | [P] S19 |

**Warianty i stany**

| Oś | Wartość | Status |
|---|---|---|
| Liczba zwykła | bone | [P] |
| Liczba decyzji | gold, tylko jedna | [P] S09, S19 |
| Układ ≤ 900 px | liczby jedna pod drugą, linia między nimi, 52 / 54 px | [P] S20 |
| Układ 901–1100 px | 60 / 62 px | [P] |

**Właściwości**: liczba odczytów (2–3); która liczba jest decyzją (jedna); podpis; odznaka [P].

**Tokeny i style**: `--graphite` (linie), `--bone`, `--gold`, `--ash` [P].

**Wymiary i układ**: padding komórki 32 px; linia 1 px; telefon padding 24 px w pionie; podpis 10 px pod liczbą; odznaka 12 px pod podpisem [P].

**Typografia**: liczba Semi Condensed 600, 72 / 72, cyfry tabelaryczne; podpis Barlow 400, 15 / 22, ash [P].

**Zachowanie i treść.** Liczby nie łamią się na dwa wiersze [P]. Przełącznik „Zwrot w” (1, 2 albo 3 lata) przelicza oszczędność i liczbę decyzji [A]. W v1 wszystkie liczby były przykładowe; od 2026-11-29 (quest Prototype Forge) liczy je `js/model-kosztow.js` z odpowiedzi kalkulatora, a bez odpowiedzi wynik ma odznakę „Dane przykładowe” [A]. Podpis mówi, czym jest liczba („rocznie kosztuje Cię dziś transport wewnętrzny”) [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Jedna złota liczba: budżet systemu | Wszystkie liczby złote | Złoto na każdej liczbie to dryf w stronę dashboardu [P] |
| Odznaka przy każdej liczbie | Liczba bez statusu | Liczby są fikcyjne i muszą być tak oznaczone [P] |
| Zastrzeżenie K11 tuż pod rzędem | Zastrzeżenie na dole strony | Użytkownik musi je zobaczyć razem z liczbą [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium |
|---|---|---|---|
| Kontrast | bone 16,2 : 1, gold 8,43 : 1 na void | [P] | WCAG 1.4.3 |
| Zmiana liczby | `aria-live="polite"` | [P] | WCAG 4.1.3; czytnik ekranu [T] |
| Liczba decyzji | wyróżniona kolorem i podpisem „budżet systemu…” | [P] | WCAG 1.4.1 |
| Powiększenie | 72 px przy 200 % i 400 % | [T] | WCAG 1.4.4, 1.4.10 |

**Źródła i otwarte kwestie.** S09, S19, S20, D3 c09. Pytanie P3: przykładowe liczby czekają na sprawdzenie przez właściciela.

---

### K09 Tabela rozbicia kosztu

![Tabela rozbicia kosztu](img/c10-table.png)

**Przeznaczenie i wybór.** Pokazuje, z czego składa się liczba wyniku, z jawnymi założeniami w kolumnie „Podstawa” [P]. Na ekranie wyniku leży na pasie K14 [P].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Tytuł `t-h4` + odznaka „Liczby przykładowe” | wymagane | [P] |
| Nagłówki kolumn: Składnik, Podstawa, Rocznie | wymagane | [P] |
| Wiersze składników | wymagane | [P] |
| Wiersz „Razem” | wymagany | [P] |
| Przypis pod tabelą | wymagany przy założeniach | [P] |
| Ramka z przewijaniem w bok | wymagana | [P] |

**Warianty i stany**

| Oś | Wartość | Status |
|---|---|---|
| Wiersz zwykły | linia graphite pod spodem | [P] |
| Wiersz „Razem” | linia gold-lo nad nim, tekst gold-hi 600 | [P] S10 |
| Komputer | min. szerokość 560 px, padding 16 px | [P] |
| ≤ 600 px | min. 272 px, padding 12 / 8 px, „Podstawa” zawija się, kwoty zawsze widoczne | [P] S20 [A] |

**Właściwości**: tytuł; wiersze (składnik, podstawa, kwota); suma; przypis [P].

**Tokeny i style**: `--graphite-2` (linia pod nagłówkiem), `--graphite` (linie wierszy), `--gold-lo`, `--gold-hi`, `--ash`, `--bone` [P].

**Wymiary i układ**: nagłówek padding 12 × 16 px; komórka 16 px; kwoty do prawej, bez łamania; bez pasków zebry [P].

**Typografia**

| Rola | Font | Rozmiar / interlinia | Kolor |
|---|---|---|---|
| Nagłówek kolumny | Barlow 600 | 15 / 20 | ash |
| Komórka | Barlow 400 | 17 / 24 (telefon 16) | bone |
| Podstawa | Barlow 400 | 17 / 24 (telefon 15 / 22) | ash |
| Kwota | cyfry tabelaryczne | jak komórka | bone; suma gold-hi |

**Zachowanie i treść.** Założenia piszemy jawnie: „założenie: 3 000 zł na wózek” [P]. Suma tabeli równa się liczbie w K08 [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Kwoty widoczne na 320 px, zawija się „Podstawa” | Cała tabela przewijana w bok na telefonie | Kwota to sedno tabeli (wniosek z audytu) [P] |
| `min-width: 272px` na telefonie | 300 px | Przy 320 px ucinało kwoty [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium / wzorzec |
|---|---|---|---|
| Nagłówki | `<th scope="col">` | [P] | WCAG 1.3.1; APG Table |
| Przewijana ramka | `tabindex="0"`, `role="region"`, `aria-labelledby` | [P] | WCAG 2.1.1 (A) |
| Kontrast | ash na void 5,52 : 1; gold-hi 11,46 : 1 | [P] | WCAG 1.4.3 |

**Źródła i otwarte kwestie.** S10, S19, S20, D3 c10, D7.

---

### K10 Odznaka

![Odznaki](img/c11-tag.png)

**Przeznaczenie i wybór.** Mówi, jaki status ma liczba albo nagłówek obok: „Liczba przykładowa”, „Założenie: 75 % kosztu”, „Szacunek” [P]. Nie jest klikalna [P]. Gdy informacja wymaga zdania, użyj K11 [R].

**Anatomia**: kontener 24 px z ramką 1 px i narożnikiem 2 px; tekst [P].

**Warianty**

| Wariant | Kiedy | Sygnał | Status |
|---|---|---|---|
| neutralna | status liczby | ramka graphite-2, tekst ash | [P] S11, S19 |
| bezpieczeństwo | tylko strefy i zagrożenia | ramka i tekst signal-yellow | [P] S11; na ekranach nie pokazano |

**Właściwości**: treść; wariant [P].

**Tokeny i style**: `--graphite-2`, `--ash`, `--signal-yellow`, `--r-tag` [P].

**Wymiary i układ**: wysokość 24 px, odstęp boczny 8 px; obok tytułu 12 px; pod podpisem liczby 12 px [P].

**Typografia**: Barlow 500, 13 px, zwykłą pisownią [P].

**Zachowanie i treść.** Treść z wielkiej litery, bez wersalików: „Założenie: 75 % kosztu” [P]. Zawsze przy liczbie lub nagłówku, którego dotyczy [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Neutralna odznaka | Złota odznaka-pigułka | Złoto ma cztery role; pigułki to wzór dryfu [P] |
| Żółta tylko przy bezpieczeństwie | Żółta jako wyróżnienie | Żółć znaczy „uwaga, bezpieczeństwo” [P] |

**Dostępność**: tekst ash na void 5,52 : 1 [P] (WCAG 1.4.3); żółta 10,58 : 1 [P]. Odznaka jest zwykłym tekstem, więc czytnik przeczyta ją po liczbie [T].

**Źródła.** S11, S19, D3 c11.

---

### K11 Komunikat

![Komunikaty: informacja, bezpieczeństwo, błąd](img/c12-callout.png)

**Przeznaczenie i wybór.** Zdanie, które trzeba przeczytać razem z treścią obok: zastrzeżenie przy wyniku, ostrzeżenie o bezpieczeństwie, podsumowanie błędów [P]. Nie zamyka się [P]. Do krótkiego statusu liczby użyj K10 [R].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Karta 4 px, tło carbon | wymagana | [P] |
| Ikona „i” albo „!” w kwadracie 22 px | wymagana | [P] |
| Pogrubione zdanie | wymagane | [P] |
| Jedno zdanie wyjaśnienia | wymagane | [P] |

**Warianty**

| Wariant | Ikona | Kiedy | Status |
|---|---|---|---|
| informacja | „i”, złota | zastrzeżenie, wyjaśnienie | [P] S12, S19 |
| bezpieczeństwo | „!”, żółta | strefa robota, zagrożenie | [P] S12; na ekranach nie pokazano |
| błąd | „!”, czerwona | podsumowanie błędów formularza | [P] S12; na ekranach nie pokazano |
| status (`role="status"`) | „i” | odpowiedź po kliknięciu, np. zaślepka „Umów rozmowę” | [P] D7 [A] |

**Właściwości**: wariant; zdanie główne; wyjaśnienie [P].

**Tokeny i style**: `--carbon`, `--graphite-2`, `--gold`, `--signal-yellow`, `--signal-red`, `--bone`, `--ash`, `--r`, `--r-in` [P].

**Wymiary i układ**: padding 16 × 18 px; ikona – tekst 14 px; ikona 22 × 22 px, ramka 1,5 px; na wyniku 40 px pod rzędem liczb [P].

**Typografia**: Barlow 17 / 26; zdanie główne 600 bone, wyjaśnienie 400 ash; ikona Semi Condensed 700, 14 px [P].

**Zachowanie i treść.** Wzorcowa treść: **„Szacunek niewiążący, to nie jest oferta.”** + zdanie, skąd liczby i kiedy poznasz cenę [P]. O ryzyku: „Ryzyko zmniejszamy do akceptowalnego poziomu” [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Ikona w kwadracie jak znak na maszynie | „(i)” w kółku | Wzór dryfu [P] |
| Jedno zdanie główne + jedno wyjaśnienie | Akapit tekstu | Komunikat ma być przeczytany w całości [R] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium |
|---|---|---|---|
| Ikona | `aria-hidden="true"`; znaczenie niesie tekst | [P] | WCAG 1.1.1 |
| Status po kliknięciu | `role="status"` | [P] | WCAG 4.1.3; czytnik ekranu [T] |
| Kolor ikony | gold 7,97 : 1, red 3,97 : 1 na carbon | [P] | WCAG 1.4.11 |
| Wariant błędu | rola nie jest zapisana | [?] | [R] `role="alert"` tylko dla błędów po wysłaniu |

**Źródła.** S12, S19, D3 c12, D7.

---

### K12 Karta treści i karta-scena

![Karta treści i karta-scena](img/c13-card.png)

**Przeznaczenie i wybór.** Karta treści: krótka porcja informacji w siatce 2–3 kart („Jak liczymy”) [P]. Nie jest klikalna [P]. Karta-scena: miejsce na obraz lub scenę 3D, tekst na dole [P]; na ekranach jej nie ma [P].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Kontener 4 px, tło carbon (w pasie K14: void) | wymagany | [P] |
| Tytuł `t-h4` | wymagany | [P] |
| Opis `t-body-sm` ash | wymagany | [P] |
| Mała etykieta nad tytułem | opcjonalna, **nie w każdej karcie** | [P] |

**Warianty**

| Wariant | Sygnał | Status |
|---|---|---|
| karta treści | tło carbon, ramka graphite | [P] S13 |
| karta treści w pasie K14 | tło void | [P] S17 |
| karta-scena | gradient radialny, min. 220 px | [P] S13 |

**Właściwości**: tytuł; opis; etykieta (opcjonalna); tło zależne od miejsca [P].

**Tokeny i style**: `--carbon`, `--void`, `--graphite`, `--r` [P].

**Wymiary i układ**: padding 24 px (karta-scena 28 px); siatka 3 kolumny, odstęp 24 px; ≤ 900 px jedna kolumna, odstęp 16 px; tytuł – opis 8 px [P].

**Typografia**: tytuł Barlow 600, 20 / 28, bone; opis 400, 15 / 22, ash [P].

**Zachowanie i treść.** Tytuł mówi treść karty, więc nie potrzebuje etykiety nad sobą [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Trzy karty z samymi tytułami | Trzy karty z małą etykietą nad tytułem w każdej | Rozpoznawalny wzór strony generowanej przez AI [P] |
| Karta bez cienia | Karta z cieniem | W systemie nie ma cieni [P] |

**Dostępność**: tytuł jako `<h3>` w sekcji z `<h2>` [P] (WCAG 1.3.1, 2.4.6); ash na carbon 5,22 : 1, na void 5,52 : 1 [P].

**Źródła.** S13, S17, D3 c13.

---

### K13 Przypięty pasek

![Przypięty pasek](img/c14-bar.png)

**Przeznaczenie i wybór.** Gdy użytkownik przewinie formularz, pasek trzyma postęp i przycisk kroku w zasięgu [P]. Tylko na ekranie pytań [P]. Szkło (półprzezroczyste tło z rozmyciem) ma tylko ten komponent [P].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Nazwa kalkulatora | wymagana na komputerze; ≤ 600 px ukryta | [P] |
| „Krok 2 z 4” | wymagany | [P] |
| Przycisk K02 główny, mały | wymagany | [P] |

**Stany**: ukryty (nagłówek i przyciski kroku widoczne) / widoczny (oba poza ekranem) [P] [A]. Wtedy jego „Dalej” jest jedynym złotym przyciskiem na ekranie [P].

**Właściwości**: nazwa; krok; etykieta przycisku („Dalej” albo „Pokaż wynik”) [P].

**Tokeny i style**: `--glass`, `--glass-blur`, `--graphite`, `--r` [P].

**Wymiary i układ**: wysokość 52 px; 12 px od góry okna; szerokość jak treść (maks. 1200 px); padding 0 8 0 20 px [P].

**Typografia**: nazwa Semi Condensed 600, 18 px; „Krok 2 z 4” `t-label` ash [P].

**Zachowanie i treść.** Pasek nie przesuwa treści, gdy się pojawia (pozycja stała, nie przyklejona) [P]. Nie może zasłaniać fokusu, błędu ani ostatniego bloku [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Pasek widoczny tylko, gdy przyciski kroku są poza ekranem | Pasek zawsze widoczny | Dwa złote „Dalej” naraz [P] |
| Szkło tylko w pasku | Szkło na kartach | Dryf w stronę generycznego dashboardu [P] |

**Dostępność**

| Obszar | Ustalenie | Status | Kryterium |
|---|---|---|---|
| Zasłonięcie fokusu | pola mają `scroll-margin-top: 96px` | [P] | WCAG 2.4.11 (AA); test [T] |
| Kontrast na szkle | tło zależy od treści pod spodem | [?] | WCAG 1.4.3; zmierzyć nad jasną treścią [T] |
| Ukrycie | atrybut `hidden`, gdy niewidoczny | [P] | czytnik nie czyta podwójnego „Dalej” [T] |

**Źródła.** S14, D3 c14, D6.

---

### K14 Pas sekcji i linia urwania

![Pas sekcji i linia urwania](img/c16-band.png)

**Przeznaczenie i wybór.** Daje ekranowi rytm i znaczy granicę między funkcjami [P]. Co druga funkcja leży na pasie `--carbon` przez całą szerokość okna, a na jego górnej krawędzi biegnie cienka linia w ciemnym złocie z zygzakiem pośrodku, jak linia urwania na rysunku technicznym [P]. Ekran z jedną funkcją (formularz pytań) nie ma pasa [P]. Decyzja właściciela 2026-11-23: ekran na samej czerni „miał mało koloru i mało się działo” [P].

**Anatomia**

| Część | Wymagana? | Status |
|---|---|---|
| Pas: sekcja na całą szerokość okna, tło carbon | wymagany | [P] |
| Linia urwania: 1 px gold-lo + zygzak 18 × 20 px pośrodku | wymagana | [P] |
| Treść w ramie strony | wymagana | [P] |

**Warianty**: jeden wariant [P]. Linia w pełnym złocie i linia w szerokości treści zostały odrzucone na tablicy porównawczej [P].

**Właściwości**: treść pasa [P]. Położenie zygzaka zawsze pośrodku [P].

**Tokeny i style**: `--carbon`, `--gold-lo`; karty w pasie `--void` [P].

**Wymiary i układ**

| Element | Wartość | Status |
|---|---|---|
| Padding pasa | 88 / 96 px; ≤ 900 px: 64 / 72 px | [P] |
| Odstęp nad pasem na wyniku | 72 px; ≤ 900 px: 48 px | [P] |
| Linia | dokładnie na górnej krawędzi pasa | [P] [A] |
| Szerokość | lewa krawędź 0, prawa = szerokość okna, bez przewijania w bok | [A] |

**Typografia**: nie dotyczy (pas nie ma własnego tekstu).

**Zachowanie i treść.** Na wejściu pas niesie „Jak liczymy”, na wyniku tabelę rozbicia kosztu [P]. Pas buduje się jako sekcję pełnej szerokości, nie przez `100vw`, bo `100vw` liczy też pasek przewijania i przesuwa stronę w bok [P].

**Zalecane i niewskazane**

| Zalecane | Niewskazane | Powód |
|---|---|---|
| Linia w gold-lo | Linia w pełnym złocie | Konkurowałaby ze złotym przyciskiem [P] |
| Jeden zygzak pośrodku | Strzałki, numery, podpisy przy linii | Linia ma być znakiem rysunku, nie ozdobą [P] |
| Pas co drugą funkcję | Każda sekcja na pasie | Bez kontrastu void / carbon rytm znika [R] |

**Dostępność**: linia ma `aria-hidden="true"`, bo jest ozdobą [P] (WCAG 1.1.1). Granica pasa: carbon na void 1,06 : 1, ale treść jest rozpoznawalna nagłówkami [P]; linia 3,38 : 1 [P].

**Źródła.** S16, S17, S19, D3 c16, D1 wniosek 13.

---

## 3. Wzorce ekranów

### W1 Wejście: ekran „jedna myśl” (c15)

![Ekran wejścia](img/s17-wejscie-1440.png)

- Pierwszy widok: eyebrow złoty (`t-kicker`), hasło `t-display-01` (2–5 słów), jedno zdanie `t-body-lg` ash, przycisk główny i najwyżej jeden drugi [P].
- Odstępy: eyebrow – hasło 16 px; hasło – zdanie 20 px; zdanie – przyciski 32 px; hasło maks. 11 em, zdanie maks. 34 em; padding 128 / 128 px (telefon 64 / 96) [P].
- Hasło po lewej, pusta czerń po prawej jest celowa [P]. [?] Pomysł na później: rysunek linii transportowej w tym miejscu (wymaga zmiany zasady).
- Niżej, na pasie K14: „Jak liczymy” i trzy karty K12 [P].

### W2 Pytania kalkulatora

![Ekran pytań](img/s18-pytania-1440.png)

- Nagłówek: tytuł `t-display-02`, zdanie `t-body-sm`, kroki K07 [P].
- Jeden krok = jedno pytanie `t-h3` z pomocą i 1–3 grupami odpowiedzi (K05, K06) w kolumnie do 640 px [P].
- Przyciski kroku: „Wstecz” (drugi) i „Dalej” / „Pokaż wynik” (główny), 40 px pod polami; pod nimi przypis `t-caption` [P].
- Po przewinięciu pasek K13 [P]. Bez pasa K14, bo to jedna funkcja [P].

### W3 Wynik

![Ekran wyniku na telefonie](img/s20-wynik-390.png)

- Eyebrow „Wynik kalkulatora”, tytuł `t-h2`, po prawej K04 [P].
- Rząd liczb K08, pod nim zastrzeżenie K11 [P].
- Pas K14 z tabelą K09 i przypisem [P].
- Na końcu: nagłówek `t-h3`, zdanie, przycisk główny „Umów rozmowę z inżynierem” (na razie zaślepka) i drugi „Zmień dane” [P].
- Na telefonie wszystko w jednej kolumnie, liczby jedna pod drugą [P] [A].

---

## 4. Dostępność całego systemu

**Platforma i cel.** Strona internetowa, tylko polski, tylko tryb ciemny [P]. Cel nie został zapisany przez właściciela; **[R] przyjąć WCAG 2.2 na poziomie AA**. Ten dokument nie dowodzi zgodności produktu: część punktów sprawdzono w prototypie, reszta czeka na testy.

| Obszar | Ustalenie | Status | Kryterium (poziom) / wzorzec |
|---|---|---|---|
| Struktura strony | `header`, `nav`, `main`, `footer`, `lang="pl"`, link „Przejdź do treści” | [P] | 1.3.1 (A), 2.4.1 (A), 3.1.1 (A) |
| Kontrast tekstu | wszystkie pary tekstu ≥ 4,5 : 1 poza zakazanym ash na graphite | [P] | 1.4.3 (AA) |
| Kontrast granic | ramki graphite-2 1,5–1,6 : 1 | [?] P1 | 1.4.11 (AA) |
| Nie tylko kolor | „wybrane” na karcie, `aria-current` w krokach i nawigacji; krok z błędem tylko kolorem | [P] / [?] | 1.4.1 (A) |
| Fokus | obwódka 2 px gold-hi na wszystkich elementach klikalnych | [P] [A] | 2.4.7 (AA) |
| Fokus niezasłonięty | `scroll-margin-top` pod paskiem K13 | [P] / [T] | 2.4.11 (AA) |
| Klawiatura | Tab, strzałki w grupach radio, Esc w menu, fokus na pierwszym błędzie | [A] | 2.1.1 (A), 2.4.3 (A) |
| Rozmiar celu | przyciski ≥ 32 px, − / + 36 px, segment 36 px, filtr 38 px; linki w nawigacji do sprawdzenia | [P] / [?] | 2.5.8 (AA) |
| Błędy | ramka + komunikat, co wpisać, `aria-invalid`, `aria-describedby` | [P] [A] | 3.3.1 (A), 3.3.3 (AA) |
| Komunikaty statusu | `aria-live="polite"` przy liczbie decyzji, `role="status"` przy zaślepce | [P] / [T] | 4.1.3 (AA) |
| Reflow | brak przewijania w bok przy 320 px | [A] | 1.4.10 (AA); powiększenie 400 % [T] |
| Odstępy tekstu | nie testowano | [T] | 1.4.12 (AA) |
| Ruch | przejścia wyłączone przy `prefers-reduced-motion` | [P] | 2.3.3 (AAA), dobra praktyka |
| Czytnik ekranu | nie testowano (NVDA, VoiceOver) | [T] | 4.1.2 (A) |

Oficjalne źródła: [WCAG 2.2, szybka referencja](https://www.w3.org/WAI/WCAG22/quickref/); wzorce APG: [Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/), [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/), [Spinbutton](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/), [Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/). APG to wzorce dobrej praktyki, nie kryteria WCAG.

---

## 5. Luki i pytania do właściciela

**Pytania (odpowiedź zmienia dokumentację albo użycie):**

1. **P1. Ramki `--graphite-2` mają 1,5–1,6 : 1.** WCAG 1.4.11 wymaga 3 : 1 dla granic potrzebnych do rozpoznania pola. Rozjaśnić ramkę pól i kart wyboru (np. do ok. #5A5A62) czy zostawić i opierać się na etykietach? Wpływa na K02, K03, K05, K06, K10.
2. **P2. Domyślnie zaznaczone odpowiedzi** („Wózki widłowe”, „2 zmiany”). Zostają czy pytania startują bez zaznaczenia?
3. **P3. Liczby przykładowe** (42 zł/h, 8 h, 250 dni, 24 000 zł za wózek, 3 000 zł energii, 15 000 zł szkód, 75 % oszczędności) wymyślił agent. Czekają na sprawdzenie.
4. **P4. Odstępy spoza skali** (88, 72, 10 px). Dopisać do skali czy zaokrąglić?
5. **P5. Jednostka pola** jest ukryta przed czytnikiem ekranu. Dopisać ją do nazwy pola?

**Luki (brakujący widok lub test):**

- Brak wzorów: przycisk z ikoną, filtr z licznikiem, filtr nieaktywny, pole nieaktywne (jest tylko w CSS), komunikat błędu i bezpieczeństwa na prawdziwym ekranie, karta-scena z obrazem.
- Brak zrzutów tabletu (768 px) i stanów pośrednich.
- Nie testowano: Safari, telefon fizyczny, czytnik ekranu, powiększenie 200 % i 400 %, odstępy tekstu, kontrast na szkle paska.
- Strona główna `index.html` jest jeszcze w starym stylu; poza logo nie jest objęta systemem.

---

## Aneks: macierz wariantów i stanów

Znak „tak” oznacza stan pokazany na wzorze albo zrzucie lub opisany w specyfikacji. „Nie pokazano” nie znaczy, że stan nie istnieje.

| Komponent | Domyślny | Hover | Fokus | Wybrany / aktywny | Błąd | Nieaktywny | Telefon |
|---|---|---|---|---|---|---|---|
| K01 link | tak | tak | tak | tak (aktualna strona) | nie dotyczy | nie pokazano | tak („Menu”) |
| K02 główny | tak | tak | tak | nie dotyczy | nie dotyczy | tak | tak |
| K02 drugi | tak | tak | tak | nie dotyczy | nie dotyczy | nie pokazano | tak |
| K02 tekstowy | tak | nie pokazano | tak (wspólna obwódka) | nie dotyczy | nie dotyczy | nie pokazano | nie pokazano |
| K03 filtr | tak | tak | tak | tak | nie dotyczy | nie pokazano | tak |
| K04 segment | tak | tak | tak | tak | nie dotyczy | nie pokazano | tak |
| K05 karta | tak | tak | tak | tak | nie pokazano | tak | tak |
| K06 pole | tak | tak (− / +) | tak | nie dotyczy | tak | tak (tylko CSS) | tak |
| K07 krok | tak (przyszły) | nie dotyczy | nie dotyczy | tak (aktualny, ukończony) | tak | nie dotyczy | tak |
| K08 liczba | tak | nie dotyczy | nie dotyczy | tak (liczba decyzji) | nie dotyczy | nie dotyczy | tak |
| K09 wiersz | tak | nie dotyczy | tak (ramka tabeli) | tak (suma) | nie dotyczy | nie dotyczy | tak |
| K10 odznaka | tak | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | tak |
| K11 komunikat | tak (informacja) | nie dotyczy | nie dotyczy | nie dotyczy | tak (wariant błędu) | nie dotyczy | tak |
| K12 karta | tak | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | tak |
| K13 pasek | tak | nie dotyczy | tak (przycisk) | nie dotyczy | nie dotyczy | nie dotyczy | tak |
| K14 pas | tak | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | nie dotyczy | tak |

---

*Wersja v1, do oceny. Źródło prawdy dla budowy ekranów pozostaje skill `synergy-ui`; ten dokument opisuje ten sam system dla designerów.*
