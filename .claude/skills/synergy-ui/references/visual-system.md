# System wizualny Synergy

## Teza i status dowodów

**Precyzyjny przyrząd w ciemnej scenie, w wersji przemysłowej.** Ekran mówi jedną rzecz naraz, wielkim hasłem albo wielką liczbą, na czerni. Złoto wskazuje tylko to, co jest wybrane albo co kliknąć. Litery są wąskie i wysokie jak na tabliczce znamionowej maszyny, a liczby wyniku stoją w rzędzie jak odczyty na panelu. Narożniki są ledwie zaokrąglone (4 px), jak obudowa urządzenia, a nie aplikacja w telefonie.

Kierunek złożono z czterech źródeł mechanizmów: **formularz i tabela IBM Carbon** (wysokości pól, tabela), **kompozycja Apple** (jedna myśl na ekran, liczba-bohater), **złoto jako stan aktywny** (Lyst i ciemne strony Apple), **kolory obecnego landingu Synergy**. Do tego od 2026-11-19 **typografia w duchu oznakowania przemysłowego**: krój Barlow, inspirowany szyldami drogowymi i tabliczkami (rodzina DIN). Studium powstało 2026-11-18, decyzje zapadły 2026-11-18 i 2026-11-19.

### Zmiana kierunku 2026-11-19 (styl B „przemysłowy”)

Rafał ocenił pierwsze trzy ekrany jako „trochę slopowate” i za bardzo podobne do stron robionych przez Claude. Na tablicy porównawczej z trzema wariantami wybrał wariant B. Zmiana zastępuje dwie jego wcześniejsze decyzje ze studium:

| Było (studium 2026-11-18) | Jest (decyzja Rafała 2026-11-19) |
|---|---|
| IBM Plex Sans + IBM Plex Mono | Barlow + Barlow Semi Condensed, **bez fontu Mono** |
| Przyciski, filtry, przełączniki i odznaki jako pigułki (999 px), karty 12 px | **Wszystko 4 px**; elementy wewnątrz pola i przełącznika 3 px, odznaka 2 px |
| Eyebrow, jednostki, numery kroków i odznaki: Mono, wersaliki, rozstrzelone litery | Zwykła pisownia, bez wersalików i rozstrzelonych liter |
| Strzałka „→” w głównym przycisku | Bez strzałek; przycisk mówi czasownikiem, co się stanie |
| Kropka „·” jako separator w etykietach | Bez kropek; dwukropek albo osobne słowa |
| Odznaki złote (ramka `--gold-lo`, tekst `--gold-hi`) | Odznaki neutralne (ramka `--graphite-2`, tekst `--ash`) |

Te elementy razem dawały rozpoznawalny wygląd strony generowanej przez AI. Nie wracaj do nich bez zgody Rafała.

Przy wartościach rozróżniaj pięć statusów (tak samo jak w studium):

- **zmierzone**: odczytane z CSS strony źródłowej lub landingu;
- **dokumentacja**: podane w dokumentacji Carbon;
- **zaobserwowane**: widoczne na zrzucie, nie zmierzone;
- **przyjęta propozycja**: propozycja przyjęta przez Rafała;
- **decyzja Rafała**: jego wybór.

Każdą decyzję można później zmienić, ale tylko za zgodą Rafała.

## Decyzje (nie zmieniaj ich bez Rafała)

| Decyzja | Wartość | Status |
|---|---|---|
| Font | **Barlow** (tekst, etykiety, przyciski, pola) + **Barlow Semi Condensed** (hasła, liczby, logo, eyebrow, numery kroków). Pliki lokalne w `fonts/` (pobrane z Google Fonts 2026-12-06), SIL OFL. Bez fontu Mono. | decyzja Rafała 2026-11-19 (wariant B) |
| Kształty | **4 px** dla przycisków, pól, przełącznika, kart, komunikatów i paska; 3 px dla − / + i aktywnego segmentu; 2 px dla odznaki. Bez pigułek. | decyzja Rafała 2026-11-19 (wariant B) |
| Pisownia etykiet | Zwykła, bez wersalików i rozstrzelonych liter. Bez „·” w etykietach i strzałek w przyciskach. | decyzja Rafała 2026-11-19 (wariant B) |
| Gęstość | Jedna myśl na ekran: eyebrow, hasło, jedno zdanie, jedna akcja | decyzja Rafała |
| Kolory | Czerń i złoto z obecnego landingu, bez zmian | decyzja Rafała |
| Waga haseł | Barlow Semi Condensed 600, światło prawie zerowe (−0,005 em tylko w display) | przyjęta propozycja (wariant B) |
| Kolor błędu w formularzu | `--signal-red`: czerwień znaczy „stop”, czyli bezpieczeństwo i błąd walidacji | przyjęta propozycja |
| Tekst komunikatu błędu | `--signal-red-text` #FF8A80 (ramka pola zostaje `--signal-red`), bo czerwień landingu jest za słaba dla małego tekstu | decyzja Rafała 2026-11-19 |
| Logo w nawigacji | SYNERGY Barlow Semi Condensed 700 24 px + ENGINEERING Barlow Semi Condensed 500 14 px w złocie, światło 0,14 em; proporcja 24 : 14 zostaje | uwaga Rafała (proporcja), font: wariant B |
| Rytm sekcji (c16) | Co druga funkcja ekranu na pasie `--carbon` przez całą szerokość okna; na górnej krawędzi pasa linia urwania `--gold-lo` z zygzakiem jak na rysunku technicznym | decyzja Rafała 2026-11-23 (wariant 3 z tablicy) |
| Scena 3D | Poza zakresem. Nie ruszaj `js/scene.js`. | decyzja Rafała |

Odrzucone: niebieski Apple `#0071E3` (rolę przejmuje złoto), kanty 0 px Carbona, Plex Serif, waga 300 dla haseł. 2026-11-19 odrzucone też: wariant A (Archivo jak na stronie głównej) i wariant C (Plex Sans bez Mono, narożniki 6 px).

## Kolor

| Token | Wartość | Rola | Pochodzenie |
|---|---|---|---|
| `--void` | #0A0A0B | Tło strony | landing, zmierzone |
| `--carbon` | #121214 | Powierzchnia kart, pól, tabel, toru przełącznika; tło pasa sekcji c16 (karty w pasie mają wtedy tło `--void`) | landing (panele), zmierzone |
| `--graphite` | #232327 | Linie podziału, ramka karty treści, tło przycisku nieaktywnego | landing, zmierzone |
| `--graphite-2` | #34343A | Ramka pól, kart wyboru, przycisku drugiego, przełącznika, − / + i odznaki | landing, zmierzone |
| `--ash` | #8A8780 | Tekst drugorzędny, jednostki, odznaki, nieaktywny segment | landing, zmierzone |
| `--bone` | #EDE8DD | Tekst główny, etykiety pól | landing, zmierzone |
| `--gold` | #C9A45C | Akcja główna, stan wybrany i aktywny, aktualny krok, liczba decyzji | landing, zmierzone |
| `--gold-hi` | #E2C17E | Hover CTA, tekst aktywnego segmentu, obwódka fokusu, suma w tabeli | landing, zmierzone |
| `--gold-lo` | #7E6532 | Ramka aktywnego segmentu, linia nad sumą, podkreślenie linku, linia urwania c16 | landing, zmierzone |
| `--ink` | #16130E | Tekst na złotym przycisku | landing, zmierzone |
| `--signal-red` | #D7362B | Bezpieczeństwo oraz błąd w polu formularza (ramka, ikona) | landing, zmierzone; rozszerzenie: przyjęta propozycja |
| `--signal-yellow` | #E8B720 | Tylko bezpieczeństwo (E-stop, strefa ostrzegawcza) | landing, zmierzone |
| `--signal-red-text` | #FF8A80 | Tekst komunikatu błędu pod polem | wzór c07 w studium; decyzja Rafała 2026-11-19 |

### Złoto: cztery role i nic więcej

1. Główne CTA (złoty przycisk). Najwyżej jedno na ekranie.
2. Stan wybrany i aktywny: ramka karty wyboru, aktywny filtr, aktywny segment przełącznika, fokus pola.
3. Aktualny krok w krokach (c08).
4. Liczba, o którą chodzi w decyzji (np. budżet systemu, który zwróci się w 1–3 lata).

Do tego dwa użycia pochodne: eyebrow w złocie na ekranie „jedna myśl” i nad wynikiem (c15, c09) oraz jedno wyróżnione słowo w haśle (c02). Odznaki nie są złote. Złoto nigdy nie służy jako gradient, połysk, ornament, tło sekcji ani kolor wszystkich liczb wyniku.

Jeden wyjątek, decyzja Rafała 2026-11-23: **linia urwania c16** na granicy pasa sekcji. Tylko ciemne złoto `--gold-lo`, cienka (1 px), z jednym zygzakiem pośrodku. Pełne złoto `--gold` w linii odpadło, bo konkurowało ze złotym przyciskiem (wariant 2 z tablicy).

### Kontrast (zmierzony wzorem WCAG 2.x, 2026-11-19)

| Para | Kontrast | Ocena |
|---|---|---|
| bone na void / carbon | 16,2 / 15,3 : 1 | tekst: AAA |
| ash na void / carbon | 5,52 / 5,22 : 1 | tekst: AA (≥ 4,5) |
| ash na graphite | 4,37 : 1 | tekst: **poniżej AA**, nie pisz ash na tle graphite |
| gold na void / carbon | 8,43 / 7,97 : 1 | tekst: AAA |
| gold-hi na carbon | 10,84 : 1 | tekst: AAA |
| ink na gold / gold-hi | 7,89 / 10,73 : 1 | tekst przycisku: AAA |
| signal-red na void / carbon | 4,20 / 3,97 : 1 | ramka i ikona: OK (≥ 3:1); **tekst 12–14 px: poniżej AA** |
| #FF8A80 na carbon | 8,2 : 1 | tekst komunikatu błędu: AAA |
| gold-lo na void | 3,58 : 1 | ramka aktywnego segmentu: OK (≥ 3:1) |
| gold-lo na carbon | 3,38 : 1 | linia urwania c16 (ozdoba, nie niesie treści): widoczna |
| carbon na void | 1,06 : 1 | pas sekcji c16: różnica tła subtelna celowo; granicę pasa wyznacza linia urwania |
| graphite-2 na carbon / void | 1,51 / 1,60 : 1 | ramka pola, przycisku drugiego i odznaki: **poniżej 3:1** (WCAG 1.4.11) |

Wnioski dla budowy:

- Komunikat błędu piszemy kolorem `--signal-red-text`, a ramkę pola `--signal-red`.
- Ramka `--graphite-2` jest słaba (1,5 : 1). Pole rozpoznaje się po etykiecie nad nim i po tle `--carbon`, przycisk drugi po tekście, odznakę po tekście. Rafał nie decydował jeszcze, czy to poprawić. Nie zmieniaj ramki na własną rękę, tylko zgłoś to w audycie.
- Tekst nieaktywny (#5C5A55 na graphite, 2,27 : 1) nie musi spełniać progów WCAG, ale stan nieaktywny musi mieć też inny sygnał niż kolor (atrybut `disabled`, kursor, opis).

## Typografia

Fonty: **Barlow** (400, 500, 600, 700) i **Barlow Semi Condensed** (500, 600, 700) z plików lokalnych w `fonts/`, wczytywanych przez `css/fonts.css` (reguła 28 w SKILL.md; wcześniej z Google Fonts). Obie odmiany mają polskie znaki i cyfry tabelaryczne (sprawdzone 2026-11-19: przy `tabular-nums` „111111” i „000000” mają tę samą szerokość).

| Token | px (rozmiar / interlinia) | Waga | Światło | Font | Użycie | Telefon (≤ 900 px) |
|---|---|---|---|---|---|---|
| `t-display-01` | 84 / 84 | 600 | −0,005 em | Semi Condensed | Jedno hasło na ekranie otwarcia | 48 / 50 |
| `t-display-02` | 68 / 70 | 600 | −0,005 em | Semi Condensed | Hasło sekcji, tytuł kalkulatora | 42 / 44 |
| `t-h1` | 52 / 56 | 600 | 0 | Semi Condensed | Nagłówek sekcji | 36 / 40 |
| `t-h2` | 36 / 42 | 600 | 0 | Semi Condensed | Nagłówek bloku („Wynik”) | 30 / 36 |
| `t-h3` | 28 / 34 | 600 | 0 | Semi Condensed | Pytanie w kalkulatorze | 24 / 30 |
| `t-h4` | 20 / 28 | 600 | 0 | Barlow | Tytuł karty, nagłówek tabeli wyniku | 20 / 28 |
| `t-h5` | 17 / 24 | 600 | 0 | Barlow | Nagłówek grupy pól | 17 / 24 |
| `t-h6` | 15 / 20 | 600 | 0 | Barlow | Nagłówek tabeli | 15 / 20 |
| `t-body-lg` | 20 / 30 | 400 | 0 | Barlow | Zdanie pod hasłem | 20 / 30 |
| `t-body` | 17 / 26 | 400 | 0 | Barlow | Tekst podstawowy | 17 / 26 |
| `t-body-sm` | 15 / 22 | 400 | 0 | Barlow | Opisy w kartach, pomoc pod pytaniem | 15 / 22 |
| `t-caption` | 13 / 18 | 400 | 0 | Barlow | Tekst pomocniczy pod polem, przypis, stopka | 13 / 18 |
| `t-num-xl` | 72 / 72 | 600 | 0 | Semi Condensed, cyfry tabelaryczne | Liczby wyniku | 52 / 54 |
| `t-num-md` | 30 / 34 | 600 | 0 | Semi Condensed, cyfry tabelaryczne | Liczby pomocnicze | 30 / 34 |
| `t-kicker` | 18 / 24 | 600 | 0,01 em | Semi Condensed | Eyebrow nad hasłem (zwykle złoty) | 18 / 24 |
| `t-label` | 15 / 20 | 600 | 0 | Barlow | Etykieta, nazwa grupy, „Krok 2 z 4”, „Zwrot w” | 15 / 20 |

Etykieta pola nad polem ma 16 / 22, 600, kolor bone (patrz c07). Jednostka w polu: Barlow 400 15 px, ash.

Pochodzenie: proporcje skali (hasło, sekcje, liczby) z apple.com, przeliczone na węższy krój: Semi Condensed przy tym samym stopniu zajmuje mniej miejsca, więc stopnie haseł i liczb są o 4–5 px większe niż w studium. Małe stopnie podniesione o 1 px względem Carbona (12 → 13, 14 → 15), bo Rafał uznał małą etykietę „Zapytamy Cię o” na stronie głównej za mało czytelną (2026-11-19).

Zasady składu:

- Hasło ma 2–5 słów. Długie hasło łamie się na kolejny wiersz. Nie zmniejszaj stopnia pojedynczego hasła, żeby się zmieściło; skróć tekst albo zmień token (display-01 → display-02).
- **Bez wersalików i rozstrzelonych liter** w etykietach, odznakach, eyebrow i przyciskach. Wersaliki ma tylko logo.
- **Bez „·” jako separatora** w widocznych etykietach. Zamiast „Założenie · 75 % kosztu” pisz „Założenie: 75 % kosztu”.
- Kwoty piszemy po polsku: spacja tysięcy jako twarda spacja (`412&nbsp;000&nbsp;zł`), przecinek dziesiętny (`1,65 zł`, `2,8 roku`). Liczba nie może się rozpaść na dwa wiersze.
- Liczby w tabelach, polach i wynikach mają cyfry tabelaryczne (`font-variant-numeric: tabular-nums`).
- Spójniki i przyimki jednoliterowe (a, i, o, u, w, z) wiąż twardą spacją z następnym słowem w hasłach i zdaniach pod hasłem.

## Kształty, wymiary, odstępy

| Token | Wartość | Użycie | Pochodzenie |
|---|---|---|---|
| `--r` | 4 px | Przyciski, pola, przełącznik (tor), filtry, karty wyboru, karty treści, komunikaty, pasek, karta-scena | decyzja Rafała 2026-11-19 (wariant B) |
| `--r-in` | 3 px | Element wewnątrz pola lub przełącznika: − / +, aktywny segment; ikona komunikatu | wariant B (4 px minus ramka) |
| `--r-tag` | 2 px | Odznaka | wariant B |
| `--h-lg / md / sm` | 48 / 40 / 32 px | Wysokość przycisków i pól | Carbon (dokumentacja) |
| Przełącznik | tor 44 px z ramką 1 px i paddingiem 3 px, segment 36 px, padding 0 16 | Wybór trybu, np. „1 rok / 2 lata” | Apple ƒ/1.48 (zmierzone), kształt: wariant B |
| Filtr | 38 px | Parametry kalkulatora, przycisk „Menu” | Lyst (zmierzone) |
| Odznaka | 24 px | „Założenie”, „Szacunek”, „Liczba przykładowa” | Carbon tag md (dokumentacja) |
| Ramka | 1 px → 2 px przy wyborze, padding 15 → 14 px | Karty wyboru i pola w fokusie | Apple karta zaznaczona (zmierzone) |
| Odstępy | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 | Skala odstępów `--sp-1…10` | przyjęta propozycja |
| Szkło paska | tło rgba(18,18,20,.8), rozmycie 20 px | Przypięty pasek kroku | Apple „Explore” (zmierzone) |
| Szerokość formularza | najwyżej 640 px, jedna kolumna | Pytania kalkulatora | przyjęta propozycja |

Cienie: brak (także `box-shadow` jako obwódka: aktywny segment ma ramkę, nie cień). Hierarchię dają powierzchnia (void → carbon), linia (graphite) i odstęp. Gradient wolno tylko w tle karty-sceny (miejsce na 3D).

## Materiały i ruch

- Na razie bez zdjęć. Karta-scena trzyma miejsce na przyszłą scenę 3D.
- Ruch nie był badany. Tylko zwykłe przejścia hover i fokus (np. `transition: background-color .15s, border-color .15s`). Bez animacji wejścia, paralaksy i liczników, które „nabijają” liczby.
- Szanuj `prefers-reduced-motion`.

## Rozpoznawalny dryf (popraw od razu)

**W stronę „strony zrobionej przez AI”** (uwaga Rafała 2026-11-19): font Mono w etykietach, wersaliki z rozstrzelonymi literami, eyebrow typu „KATEGORIA · PODKATEGORIA”, pigułki, złote odznaki-pigułki, strzałka „→” w każdym przycisku, ikona „(i)” w kółku, trzy jednakowe karty z małą etykietą nad tytułem w każdej sekcji.

**W stronę „generycznego ciemnego dashboardu”**: złote gradienty i poświaty, złoto na każdej liczbie, kilka złotych przycisków, karty z cieniem, szkło na wszystkim (szkło ma tylko pasek c14), ikony w każdej karcie, kilka haseł na jednym ekranie.

**W stronę starego landingu**: kanty 2 px, Archivo lub JetBrains Mono, kreskowanie i tabliczka rysunkowa jako ozdoba komponentów interfejsu. Kolory, koncepcja sceny 3D i storyboard ze starego `DESIGN.md` zostają; typografia, geometria, język detali i komponenty interfejsu są zastąpione przez ten skill.

Tożsamość ma przetrwać bez sceny 3D: czerń, jedno głośne hasło lub rząd liczb jak na panelu maszyny, wąskie litery jak na tabliczce, złoto tylko jako kursor, narożniki 4 px.
