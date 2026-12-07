---
name: synergy-ui
description: >-
  Buduje i rozbudowuje ekrany Synergy Engineering w kierunku „precyzyjny przyrząd w ciemnej scenie”:
  czerń i złoto, styl przemysłowy: Barlow + Barlow Semi Condensed, narożniki 4 px, bez fontu Mono
  i pigułek, jedna myśl na ekran, rząd liczb-bohaterów w wyniku. Używaj przy każdym nowym ekranie, podstronie lub komponencie strony
  Synergy: kalkulator kosztu transportu wewnętrznego (B2), wycena, wynik z liczbami i tabelą,
  formularz, kroki, landing. Nie używaj do sceny 3D (js/scene.js).
argument-hint: "[jaki ekran zbudować, np. wynik kalkulatora B2]"
---

# Synergy UI

Budujesz jedną rodzinę ekranów dla fikcyjnej firmy **Synergy Engineering**, integratora systemów transportu wewnętrznego. Kierunek: **precyzyjny przyrząd w ciemnej scenie, w wersji przemysłowej** (styl B, decyzja Rafała 2026-11-19). Ekran mówi jedną rzecz naraz, wielkim hasłem albo wielką liczbą, na czerni. Złoto wskazuje tylko to, co jest wybrane albo co kliknąć. Litery są wąskie i wysokie jak na tabliczce znamionowej, liczby wyniku stoją w rzędzie jak odczyty na panelu maszyny, a narożniki mają 4 px jak obudowa urządzenia. Etykiety piszesz zwykłym tekstem, bez fontu Mono, wersalików, kropek „·” i strzałek.

**Zadanie:** $ARGUMENTS (jeśli puste, zadanie wynika z rozmowy).

Rozmawiaj z Rafałem po polsku, prostym językiem. Zanim poprosisz go o wybór, pokaż go na przykładzie. Rafał podejmuje decyzje, a Ty je przygotowujesz.

## Zanim zaczniesz

1. Przeczytaj zasady projektu: `CLAUDE.md` w repozytorium i pliki, które wskazuje (szczególnie `rules.md` w Super Brainie, tylko do odczytu).
2. Przeczytaj [system wizualny](references/visual-system.md) i [komponenty](references/components.md). Do zadania dobierz przepis z [przepisów na ekrany](references/screen-recipes.md).
3. **Otwórz obrazy wzorcowe** komponentów, których użyjesz (`references/specimens/c01…c16.png`). Nazwa pliku nie zastępuje patrzenia. Obrazy to zrzuty wzornika `references/specimens/wzornik.html`, który działa na prawdziwym `css/synergy-ui.css`; po zmianie stylu odśwież je z wzornika.
4. Przeczytaj sekcję [Wnioski z poprawek](#wnioski-z-poprawek) na dole tego pliku. Powstała z uwag Rafała i błędów z audytów, więc ma pierwszeństwo przed resztą skilla.

## Ciągłość i zakres

- Nowy ekran to nowy plik. Bez zgody Rafała nie zmieniaj geometrii ani ruchu sceny w `js/scene.js` (scena 3D jest poza zakresem); napisy etykiet zmieniasz tylko za jego zgodą.
- **Kalkulator B2 zastępuje `oszacuj-koszt.html`** (decyzja Rafała 2026-11-19). Ekrany B2: `kalkulator.html` (wejście), `oszacuj-koszt.html` (pytania, 3 kroki), `wynik.html` (wynik). Cztery złote przyciski na `index.html` („Policz koszt obecnego transportu”, bez strzałki) prowadzą do `kalkulator.html`.
- **`index.html` jest w stylu synergy-ui od 2026-12-07** (decyzja Rafała 2026-12-06). Wczytuje `css/fonts.css`, `css/synergy-ui.css`, a potem `css/styles.css`, w którym jest tylko to, czego nie ma we wspólnym arkuszu: scena 3D, karty arkuszy, wykaz pozycji A–G, kartka z przykładem wyceny, kroki na linii wymiarowej i stopka z napisem z kropek (`js/footer.js`). Menu jak na innych ekranach (reguła 21), bez złotego przycisku w pasku. Napisy na rysunku (etykiety sceny, tabliczka, panel warstw) są w wariancie A z tablicy (Rafał 2026-12-06): Barlow Semi Condensed, wersalikami, bez „·” (przecinek). Wersaliki zostają tylko tam i na pieczątce kartki. „Zapytamy Cię o” w kartach jest pogrubione, wyśrodkowane i złote (prośba Rafała 2026-11-19). Treść strony opisuje ścieżkę kalkulator, wycena, rozmowa (opcja B z `TRESC.md`).
- Wszystkie nowe ekrany korzystają z **jednego wspólnego arkusza `css/synergy-ui.css`** ([tokeny](assets/tokens.css) + wzorcowy CSS z `components.md`) i ze wspólnego skryptu `js/synergy-ui.js` (menu, pola − / +, przełącznik, przycisk-zaślepka). Wspólny mechanizm kroków (przechodzenie, walidacja, pasek c14) jest w `js/kroki.js`. Kalkulator: `js/kalkulator.js` i `js/wynik.js`; wycena A: `wycena.html` + `js/wycena.js` i `wycena-wynik.html` + `js/wycena-wynik.js`. Oba liczą przez `js/model-kosztow.js`. Nowy ekran rozbudowuje te pliki, zamiast stylować się osobno. Strona nie może odwoływać się do plików w `.claude/`.
- **Nowa podstrona albo nowy folder strony trafia na listę w `netlify.toml`**, inaczej Netlify go nie opublikuje. Przed oddaniem uruchom `python tests/sciezka.py` (test głównej ścieżki), a jeśli ekran jest na tej ścieżce, rozbuduj test. Publikacja i limity Netlify: `WDROZENIE.md`.
- **Nowa podstrona dołącza `js/analityka.js`** (PostHog, od Q4.3, 2026-12-07) jako ostatni skrypt przed `</body>` i ma w stopce zdanie „Strona zbiera anonimowe statystyki odwiedzin bez ciasteczek.” Pola z danymi osobowymi (imię, e-mail, telefon) leżą w kontenerze z klasą `ph-no-autocapture`. Nie włączaj nagrywania sesji bez zgody Rafała. Szczegóły: `WDROZENIE.md`, sekcja „Analityka (PostHog)”.
- Prośba o jeden ekran nie upoważnia do przebudowy całego landingu.
- Decyzje z `visual-system.md` (font, kształty, gęstość, kolory, logo) zmieniasz tylko za zgodą Rafała. Jeśli uważasz, że któraś szkodzi ekranowi, powiedz to i pokaż przykład, ale nie zmieniaj jej sam.

## Gramatyka stylu

1. **Ekran mówi jedną rzecz naraz.** Jedno hasło albo jedna grupa wielkich liczb, na czerni. Reszta jest cicha (bone, ash, grafit).
2. **Złoto znaczy „wybrane” albo „kliknij”.** Złoto ma tylko cztery role: CTA, stan wybrany i aktywny, aktualny krok, liczba, o którą chodzi w decyzji. Nigdy nie służy jako dekoracja, gradient ani połysk. **Najwyżej jedno złote CTA na ekranie** (licz też nawigację i przypięty pasek). Jedyny wyjątek to linia urwania c16 w ciemnym złocie `--gold-lo` (reguła 9).
3. **Narożniki 4 px, bez pigułek.** Przyciski, pola, przełącznik, filtry, karty, komunikaty i pasek mają `--r` 4 px; elementy wewnątrz pola lub przełącznika (− / +, aktywny segment) 3 px; odznaka 2 px. Klikalność pokazuje kształt przycisku i kolor, a nie zaokrąglenie.
4. **Wybór bez skoku treści.** Ramka 1 px `--graphite-2` → 2 px `--gold`, padding −1 px. Wybrana karta mówi też słowem „wybrane”, nie tylko kolorem.
5. **Wynik to rząd liczb-bohaterów.** Najwyżej 3 liczby `t-num-xl` w rzędzie, rozdzielone cienkimi liniami jak odczyty na panelu, każda z podpisem i odznaką. Złota jest tylko liczba decyzji. Pod nimi tabela rozbicia, obok komunikat „Szacunek niewiążący, to nie jest oferta”.
6. **Dwa kroje, zero ozdobników.** Hasła, liczby, logo, eyebrow i numery kroków: Barlow Semi Condensed. Reszta: Barlow. Etykiety, odznaki i eyebrow zwykłą pisownią, bez wersalików i rozstrzelonych liter (wersaliki ma tylko logo). Bez „·” jako separatora i bez strzałek w przyciskach: przycisk mówi czasownikiem, co się stanie.
7. **Formularz i tabela mówią językiem Carbona.** Wysokości 48/40/32, etykieta pola 16/600 bone nad polem, pomoc 13/18 ash, nagłówki tabeli 15/600, komórki 17 z odstępem 16, liczby wyrównane do prawej, cyfry tabelaryczne.
8. **Czerwień i żółć mają znaczenie.** Czerwień: bezpieczeństwo i błąd walidacji. Żółć: tylko bezpieczeństwo.
9. **Rytm sekcji: pas i linia urwania (c16).** Gdy ekran ma kilka funkcji (np. liczby wyniku, potem rozbicie kosztu, potem rozmowa), co druga funkcja leży na pasie `--carbon` na całą szerokość okna. Na górnej krawędzi pasa biegnie linia urwania: cienka linia `--gold-lo` z zygzakiem pośrodku, jak na rysunku technicznym. Ekran z jedną funkcją (formularz pytań) nie ma pasa. Karty w pasie mają tło `--void`.

## Wybierz kompozycję według zadania

| Zadanie ekranu | Kompozycja | Komponenty | Wzory do otwarcia |
|---|---|---|---|
| Wejście, zaproszenie | Eyebrow, jedno hasło display, jedno zdanie, jedno CTA; reszta po przewinięciu, na pasie c16 | c15, c01, c16, (c13) | c15, c01, c16 |
| Formularz, pytania kalkulatora | Kroki na górze, jedno pytanie lub grupa pól na krok, jedna kolumna do 640 px, pasek kroku po przewinięciu | c08, c06, c07, c14, (c05, c12) | c08, c06, c07, c14 |
| Wynik, wycena | 2–3 liczby-bohaterowie z odznakami (w wycenie zakresy z jednostką, przepis 3a), zastrzeżenie tuż obok, tabela rozbicia pod spodem na pasie c16, jedno CTA na końcu | c09, c10, c11, c12, c16, (c05) | c09, c10, c11, c12, c16 |
| Treść, wyjaśnienie | Nagłówek sekcji, krótki tekst, karty treści w siatce, komunikaty | c02, c13, c12, (c11) | c02, c13 |

Na telefonie (≤ 900 px) przekomponuj ekran, zamiast go skalować: jedna kolumna, liczby jedna pod drugą, w tabeli kwoty widoczne bez przewijania (zawija się „Podstawa”), nawigacja to logo + „Menu”. Szczegóły i przypadki brzegowe są w `screen-recipes.md`.

## Zasady treści (obowiązują na każdym ekranie)

- **Firma i wszystkie liczby są fikcyjne.** Każda zmyślona liczba (stawka, koszt, zwrot) ma odznakę „Założenie”, „Szacunek” albo „Liczba przykładowa”.
- **LLM nie wylicza kosztów sam.** Od questa Prototype Forge (2026-11-29) liczby wyniku liczy `js/model-kosztow.js` według jawnych wzorów z `PROTOTYP.md`, z odpowiedzi przekazanych w adresie strony. Ekran niczego nie liczy poza modelem. Nowa stała trafia do modelu z komentarzem: skąd jest i jaką ma odznakę. Nie wymyślaj stawek rynkowych i nie podawaj ich jako faktów. Bez odpowiedzi w adresie wynik liczy się dla wartości domyślnych i ma odznakę „Dane przykładowe”.
- Przy wyniku zawsze stoi zastrzeżenie: **„Szacunek niewiążący, to nie jest oferta.”**
- O ryzyku maszyn pisz, że jest „zmniejszane do akceptowalnego poziomu”, a nie „eliminowane”. Przy przepisach podawaj źródło i zastrzeżenie, że to nie porada prawna.
- Nie zmyślaj opinii, logotypów klientów, certyfikatów ani realizacji. Jeśli czegoś brakuje, wstaw wyraźnie oznaczony placeholder.
- Nie używaj danych pracodawcy Rafała i o nie nie proś.
- Kwoty po polsku: `412&nbsp;000&nbsp;zł`, `2,8 roku`. Hasło ma 2–5 słów.
- Do klienta zwracamy się „Ciebie”, wielką literą, także po czasowniku („rocznie kosztuje Ciebie”) (reguła 22).
- Wycena nie pokazuje stawek, narzutów ani procentów od innych kwot. Cena jest w grupach, a obok stoją tylko ilości i zakres (reguła 23).

## Zbuduj

- Dostarczaj działające kontrolki: prawdziwe `input type="radio"` w kartach wyboru, `input` w polach z działającymi − / +, przyciski z fokusem, kroki z `aria-current="step"`. Jeśli coś jest tylko wizualnym wzorem stanu, oznacz to wyraźnie.
- Stany, których potrzebuje ekran: fokus, hover, wybrane, błąd, nieaktywne. Błąd mówi, co wpisać.
- Animacje: tylko przejścia hover i fokus. Bez liczników, paralaksy i animacji wejścia.

## Sprawdź, zanim pokażesz

Nie mów „gotowe”, dopóki ekran nie przejdzie audytu z `screen-recipes.md`:

1. Zrzuty każdego ekranu na **1440 px** i **390 px**, całej długości strony.
2. Porównanie ze wzorami z `specimens/` i z gramatyką stylu. Każda uwaga ze statusem: OK / poprawione / otwarte.
3. Lista kontrolna: złoto w czterech rolach (plus linia urwania c16 w `--gold-lo`) i jedno złote CTA; pas c16 na całą szerokość okna, bez przewijania w bok; zaokrąglenia tylko 4 / 3 / 2 px, żadnych pigułek i cieni; bez Mono, wersalików w etykietach, „·” i strzałek; brak przewijania w bok; polskie znaki w długim haśle; stany fokus, wybrane, błąd, nieaktywne; każda liczba z odznaką.
4. Popraw, zrób audyt jeszcze raz, a potem **dopisz regułę do sekcji „Wnioski z poprawek”**, żeby błąd się nie powtórzył.

## Oddaj

Pokaż Rafałowi ekran (zrzut albo link do lokalnego serwera) i krótko napisz: które elementy trzymają ekran w tej rodzinie, co sprawdziłeś i na jakich szerokościach, listę uwag ze statusami i czego nie sprawdziłeś. Nie twierdź, że coś działa, jeśli widziałeś tylko statyczny zrzut.

Po każdej uwadze Rafała: popraw ekran → sprawdź, czy zmiana pasuje do pozostałych ekranów → zaktualizuj skill (regułę w gramatyce, przepis albo wpis poniżej).

## Wnioski z poprawek

Dopisuj tu reguły z audytów i z uwag Rafała, najnowsze na dole. Format: `N. [RRRR-MM-DD] Reguła. Powód: skąd się wzięła (uwaga Rafała / audyt / pomiar).` Jeśli reguła zmienia coś wyżej w skillu, popraw też tamto miejsce.

1. [2026-11-19] Tekst komunikatu błędu pisz kolorem `--signal-red-text` (#FF8A80), a ramkę pola kolorem `--signal-red`. Powód: pomiar przy pisaniu skilla. `--signal-red` ma na `--carbon` kontrast 3,97 : 1, za mały dla tekstu 12 px (WCAG AA wymaga 4,5 : 1). Jaśniejsza czerwień pochodzi ze wzoru c07 w studium. **Zatwierdzone przez Rafała 2026-11-19.**
2. [2026-11-19] Na elemencie z klasą `.wrap` ustawiaj tylko `padding-top` i `padding-bottom`. Skrót `padding: 64px 0` kasuje margines boczny strony. Powód: audyt ekranów B2. Hasło i wynik przykleiły się do lewej krawędzi, a na telefonie do samej krawędzi ekranu.
3. [2026-11-19] Przyciski − / + w polu c07 mają klasę `.stepper`, nie `.step`. Powód: audyt. Sekcje kroków kalkulatora też nazywały się `.step`, więc skrypt kroków potraktował przyciski jak kroki i je schował. Na zrzucie tego nie widać, wyszło dopiero przy przejściu przez kroki.
4. [2026-11-19] Gdy element ma się pokazywać tylko w jednym stanie (np. „Menu” tylko na telefonie, „wybrane” tylko na zaznaczonej karcie), pisz selektor z rodzicem (`.nav .menu-btn`, `.opt .ov .sel`). Powód: audyt. Klasy bazowe `.chip{display:inline-flex}` i `.opt .ov b{display:block}` wygrały z `display:none`, więc „Menu” było widać na komputerze, a „wybrane” na każdej karcie.
5. [2026-11-19] Tabela c10 na telefonie: kolumna z kwotą jest widoczna bez przewijania. Zawija się kolumna „Podstawa”, odstępy w komórkach maleją do 12 / 8 px, a przewijanie w ramce zostaje tylko na wypadek, gdy to nie wystarczy. Powód: audyt na 390 px. Przy `min-width: 560px` kwoty, czyli sedno tabeli, chowały się za prawą krawędzią. Poprawione też w `components.md` (c10) i `screen-recipes.md`.
6. [2026-11-19] Pasek c14 ma `position: fixed`, a nie `sticky`. Pokazuje się tylko wtedy, gdy nagłówek kalkulatora i przyciski kroku są poza ekranem (IntersectionObserver), więc jego złote „Dalej” jest wtedy jedynym złotym CTA. Powód: budowa. Element `sticky` w przepływie strony przesuwałby treść w chwili pojawienia się. Na wąskim ekranie pasek pokazuje samo „Krok 2 z 4” i przycisk.
7. [2026-11-19] ~~Przy szerokości ≤ 360 px logo ma 15 / 8,75 px.~~ Nieaktualne od stylu B: logo w Barlow Semi Condensed jest węższe, a na 320 px logo 20 / 11,5 px (165 px) i „Menu” (65 px) mieszczą się w 272 px treści. Zasada zostaje: **na 320 px zmierz szerokość logo + „Menu”**. Powód: audyt na 320 px. W stylu Plex logo 18 px i „Menu” były razem szersze niż ekran (329 px przy 320 px).
8. [2026-11-19] Gdy pytanie kroku jest legendą `fieldset`, odstęp pod nim daje `padding-bottom` legendy, a nie `margin-top` następnego elementu. Powód: audyt. Legenda pływa (`float`), więc margines następnego elementu znikał.
9. [2026-11-19] **Styl B „przemysłowy” zamiast Plex, Mono i pigułek.** Fonty Barlow + Barlow Semi Condensed, narożniki 4 / 3 / 2 px, etykiety zwykłą pisownią, odznaki neutralne (nie złote), eyebrow jako zwykła fraza, przyciski bez strzałek, bez „·” w etykietach. Powód: uwaga Rafała. Pierwsze ekrany wyglądały „trochę slopowato” i jak strona zrobiona przez Claude: font Mono w wersalikach z rozstrzelonymi literami (także „ENGINEERING” w logo), pigułki, kropki „·”, strzałki. Rafał wybrał wariant B z tablicy trzech wariantów (A: Archivo, B: Barlow, C: Plex bez ozdobników). Zmienia to jego decyzje ze studium (font i kształty); poprawione w całym skillu i we wzorach `specimens/`.
10. [2026-11-19] Tabela c10 na telefonie ma `min-width: 272px` (treść ekranu 320 px minus dwa marginesy po 24 px). Powód: audyt na 320 px. Przy `min-width: 300px` ramka tabeli przewijała się już na 320 px i kwoty „Rocznie” były ucięte.
11. [2026-11-19] Nie dawaj małej etykiety nad tytułem w każdej karcie sekcji (np. „Co policzymy” nad „Koszt obecnego transportu”). Powód: przegląd po uwadze Rafała o „slopie”. Trzy jednakowe karty z etykietą nad tytułem to rozpoznawalny wzór strony generowanej przez AI, a tytuł mówił to samo. Etykieta zostaje tylko tam, gdzie niesie nową informację (np. numer warstwy).
12. [2026-11-23] Gdy zmieniasz tekst przycisku, sprawdź na 320, 360 i 375 px **każdą stronę, na której ten przycisk stoi**, także `index.html`. Długi przycisk na telefonie łamie się na dwie linie (`white-space: normal`), a nie poszerza strony. Powód: audyt po ujednoliceniu logo. „Policz koszt obecnego transportu →” w `index.html` miał `white-space: nowrap` i przesuwał stronę w bok na telefonach 360 i 375 px. Wcześniejszy audyt 320 px obejmował tylko nowe ekrany, więc tego nie złapał.
13. [2026-11-23] **Pas sekcji i linia urwania (c16).** Co druga funkcja ekranu leży na pasie `--carbon` na całą szerokość okna, a na górnej krawędzi pasa biegnie cienka linia `--gold-lo` z zygzakiem jak linia urwania na rysunku technicznym. Pas budujesz jako sekcję pełnej szerokości z `.wrap` w środku (`<section class="band">`), a nie przez `100vw`: `100vw` liczy też pasek przewijania i przesuwa stronę w bok w Chrome na Windows. Powód: uwaga Rafała. Strona na czerni „ma mało koloru i mało się dzieje”, a sam Rafał zaproponował złotą linię przerwania jak na rysunku technicznym. Wybrał wariant 3 („pasy i linia”) z tablicy trzech wariantów (1: cicha linia w szerokości treści, 2: linia w pełnym złocie przez cały ekran, 3: pasy i linia). Wariant 2 odpadł, bo linia w pełnym złocie konkuruje ze złotym przyciskiem.
14. [2026-11-23] Każdy odnośnik do własnego pliku CSS i JS ma numer wersji: `css/synergy-ui.css?v=20261123`. **Po każdej zmianie pliku CSS lub JS zmień numer na dzisiejszą datę (RRRRMMDD) we wszystkich stronach, które ten plik wczytują**, także w `index.html` i we wzorniku; druga zmiana tego samego dnia: `20261123b`. Lokalny podgląd uruchamiaj skryptem `assets/serve_nocache.py PORT KATALOG` (jak `python -m http.server`, ale z nagłówkiem `Cache-Control: no-cache`). Powód: uwaga Rafała. Po dodaniu pasa c16 jego przeglądarka pokazała nowy HTML ze starym CSS z pamięci: zygzak stał przy lewej krawędzi, bez linii i bez pasa. Audyt tego nie złapał, bo robi zrzuty z wyłączoną pamięcią przeglądarki. Zwykły `http.server` nie wysyła nagłówka o pamięci, więc przeglądarka trzyma stare pliki nawet kilka godzin.
15. [2026-11-29] Pole tekstowe w c07 ma `width:0` obok `flex:1`, a elementy siatki z polami (`.fields > *`, `.step .stack > *`) mają `min-width:0`. Powód: audyt kroku 3 kalkulatora. Pole tekstowe ma wrodzoną szerokość około 20 znaków, więc wiersz pola nie zwężał się poniżej około 378 px: na 390 px wchodził na prawy margines, a przy dłuższej jednostce („zł/mies.”) poszerzał stronę do 402 px. Na 320 px tak samo w kroku 2. Błąd istniał od questa System Weaver, ale audyt sprawdzał tylko krok 1.
16. [2026-11-29] Brak przewijania w bok sprawdzaj względem zadanej szerokości okna (`scrollWidth <= 390 && innerWidth === 390`), a nie względem `innerWidth`, i na każdym kroku formularza. Powód: audyt. Przy emulacji telefonu za szeroka treść poszerza `innerWidth`, więc sprawdzenie `scrollWidth <= innerWidth` przechodziło przy stronie o szerokości 402 px. Usterkę pokazał dopiero zrzut. Poprawione też na liście kontrolnej w `screen-recipes.md`.
17. [2026-11-29] Tabela c10 z dwiema kolumnami kwot („Dziś” i „Po automatyzacji”) na telefonie chowa kolumnę „Podstawa” i pokazuje jej treść pod nazwą składnika (`.sub`). Na ekranie ≤ 360 px stopień pisma tabeli spada do 15 px, a odstępy w komórkach do 5 px. Powód: audyt na 320 px. Przy 4 kolumnach tabela miała 289 px przy 272 px miejsca i kwoty „Po automatyzacji” chowały się za krawędzią ramki.
18. [2026-11-29] Między liczbą a jednostką w `.num.rng` stoi zwykła spacja (`<span class="v">810–1 130</span> <small>tys. zł</small>`). Powód: audyt wyceny na 320 px. Bez spacji przeglądarka nie miała gdzie złamać wiersza, więc „810–1 130 tys. zł” wychodziło poza ekran zamiast zejść jednostką do nowej linii.
19. [2026-11-29] W teście sterowanym skryptem po nawigacji kliknięciem czekaj, aż `document.readyState` jest `complete` i adres pokazuje nową stronę. Dopiero wtedy czytaj wartości. Powód: audyt ścieżki. Strona wyniku ma w HTML liczby awaryjne (na wypadek wyłączonego JavaScriptu), więc test przeczytał je i adres przycisku, zanim skrypt strony je przeliczył, i zgłosił błąd, którego nie było.
20. [2026-12-06] **Zieleń `--saving-green` (#7DCB8F) znaczy tylko „oszczędność”**, np. wiersz „Oszczędność rocznie” w tabeli wyniku. Nie służy jako dekoracja, CTA ani stan wybrany (to role złota). Powód: uwaga Rafała w artefakcie („na zielono bym zmienił”). To pierwszy kolor spoza czerni, złota i sygnałów bezpieczeństwa, więc nie rozszerzaj go na inne elementy bez jego zgody.
21. [2026-12-06] **Menu na każdym nowym ekranie: „Realizacja linii” (`index.html`), „Kalkulator kosztów” (`kalkulator.html`), „Metoda obliczeń” (`kalkulator.html#jak-liczymy`).** Sekcja, do której prowadzi link, i przycisk, który do niej przewija, nazywają się tak samo jak link. Na wyniku kalkulatora podtytuł pod tabelą też brzmi „Metoda obliczeń”. Powód: uwagi Rafała w artefakcie. Wybrał wariant A nazw menu, a gdy „Metoda obliczeń” prowadziła do sekcji „Jak liczymy”, wybrał zmianę nazwy sekcji (wariant 2), a nie linku.
22. [2026-12-06] **Forma „Ciebie”**, także w miejscu, w którym gramatyka dopuszcza „Cię” („rocznie kosztuje Ciebie dziś transport wewnętrzny”). Powód: decyzja Rafała po pytaniu o „Cię” i „Ciebie”. Obie formy są poprawne, a Rafał wybrał jedną dla całej ścieżki. Na `index.html` zostało „Zapytamy Cię o”; nie zmieniaj go bez zgody.
23. [2026-12-06] **Wycena: cena w grupach, bez stawek i procentów.** Tabela wyceny ma 3 grupy (Mechanika; Sterowanie i bezpieczeństwo; Projekt, montaż i uruchomienie), a kolumna „Zakres” mówi, co jest w grupie, i podaje tylko ilości („70 m trasy, 2 linie”, „3 miejsca”). Stawki zostają w `js/model-kosztow.js` i `PROTOTYP.md`. Procent widełek ceny może zostać, bo to niepewność szacunku, a nie marża. Powód: uwaga Rafała („nie znam żadnej firmy, która podaje swoją marżę w procentach lub procent kwoty z czegoś. To trzeba trochę utajnić”). Same ilości przy pojedynczych pozycjach nie wystarczyły, bo z kwot dało się wyliczyć narzut, więc Rafał wybrał grupy.
24. [2026-12-06] **Nazwa wiersza tabeli nie zmienia się od wyboru klienta, jeśli wybór da się pokazać w podstawie.** Przykład: „Energia dla wózków” przy każdym napędzie, a w podstawie „3 kWh prądu”, „2 kg gazu” albo „2 l oleju napędowego”. Powód: uwaga Rafała („znowu prąd dla wózków, energia dla wózków ma być”). Nazwa zależna od napędu wracała przy innym wyborze, choć Rafał już ją poprawiał.
25. [2026-12-06] **Tekst z liczbą odmieniaj przez całą frazę**, a nie tylko rzeczownik przy liczbie: „przy linii pozostanie 1 osoba”, „przy liniach pozostaną 2 osoby”, „pozostanie 6 osób”. Używaj funkcji `odmiana(n, jeden, kilka, wiele)` z `js/wynik.js` i sprawdź przypadki 0, 1, 2, 5, 12 i 22. Powód: budowa liczby linii. Podpis Rafała „przy linii” przy 6 liniach brzmiał źle.
26. [2026-12-06] **Wartość domyślna liczona z innych pól idzie za nimi, dopóki klient nie wpisze własnej.** Przykład: „Osoby na zmianę po automatyzacji” = liczba linii (1 osoba na linię), przeliczana przy zmianie odległości A–B, osób, wózków i sposobu transportu. Własną wartość rozpoznaje zdarzenie `input` na polu (pisanie albo − / +); skrypt ustawia wartość bez wysyłania tego zdarzenia. Po powrocie z „Zmień dane” wartość inna niż domyślna liczy się jako własna. Powód: decyzja Rafała („przy automatyzacji zostaje domyślnie 1 osoba na każdą linię”). Pole stoi w kroku 2, a liczba wózków dopiero w kroku 3, więc stała wartość domyślna byłaby często błędna.
27. [2026-12-06] **Pole wypełnione przez autouzupełnianie przeglądarki wygląda jak puste pole:** przezroczyste tło i tekst w kolorze `--bone`. W Chrome robi to reguła `.inp input:-webkit-autofill` z `-webkit-text-fill-color` i opóźnionym `transition` tła (Chrome nie pozwala nadpisać tego tła wprost). Autouzupełniania nie da się wywołać w teście skryptem, więc sprawdź je ręcznie w prawdziwej przeglądarce. Powód: uwaga Rafała ze zrzutem kroku „Kontakt”: Chrome wstawił jasnoniebieskie tło i czarny tekst, które wybijały się ze stylu ciemnej strony.
28. [2026-12-06] **Fonty tylko z własnego serwera: `<link rel="stylesheet" href="css/fonts.css?v=…">` przed `css/synergy-ui.css`, bez Google Fonts i bez innych zewnętrznych adresów.** Pliki czcionek są w `fonts/` (z licencjami OFL), reguły `@font-face` w `css/fonts.css`. Nowy krój albo nową grubość dodaj tam jako lokalny plik (tylko zestawy `latin` i `latin-ext`) i dołącz licencję. Test `tests/sciezka.py` sprawdza, że strona nie łączy się z zewnętrznymi serwerami. Powód: audyt Q4.1 Launch Inspector. Google Fonts przekazywał Google adres IP każdego odwiedzającego bez zgody, a w UE uznawano to za naruszenie RODO. Rafał zgodził się przenieść czcionki do repo.
29. [2026-12-07] **Sekcja tuż pod przyklejoną sceną ma `position: relative`** (`.section` w `css/styles.css`). Scena ma `margin-bottom: -100vh` i jako element pozycjonowany maluje się nad zwykłą sekcją, która stoi po niej. Powód: audyt przebudowy `index.html`. Cała sekcja „Zakres” zniknęła pod sceną; stary `.block` miał `position: relative`, a `.section` z `synergy-ui.css` nie ma.
30. [2026-12-07] **Na kartach sceny klasy `t-*` i `c-*` przegrywają z `.cards .card p`**, więc etykietę w karcie (eyebrow, numer arkusza, przypis) stylujesz selektorem `.cards .card .klasa`. Powód: audyt przebudowy. Eyebrow otwarcia i numery arkuszy wyszły zwykłym tekstem w kolorze bone zamiast złotym Barlow Semi Condensed.
