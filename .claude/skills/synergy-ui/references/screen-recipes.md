# Przepisy na ekrany i audyt

Przepisy rozszerzają kierunek ze studium. Nie są zapisem gotowych ekranów: studium pokazało komponenty, a nie całe strony. Kompozycję wybieraj według zadania ekranu.

## Wspólna rama każdego ekranu

- Tło `--void`, tekst `--bone`, fonty Barlow i Barlow Semi Condensed (bez Mono). Szerokość treści do ok. 1200 px, margines boczny 24 px na telefonie, 48–64 px na komputerze.
- Nawigacja c01 na górze. Na ekranach kalkulatora może być zastąpiona paskiem c14.
- Jeden arkusz stylów dla wszystkich nowych ekranów (np. `css/synergy-ui.css`: tokeny z `assets/tokens.css` + komponenty z `components.md`). Nowe ekrany nie wczytują starego `css/styles.css` (Archivo, kanty 2 px), chyba że Rafał zdecyduje inaczej.
- Link „Przejdź do treści”, `lang="pl"`, `<main>`, jeden `<h1>` na stronę.
- Przed hasłem lub liczbą nic głośnego. Hierarchia: eyebrow → hasło/liczba → jedno zdanie → akcja.

## 1. Wejście („jedna myśl”)

Komponenty: c15 + c01 + c16 (+ c13 niżej, opcjonalnie). Wzory: [c15](specimens/c15-hero.png), [c01](specimens/c01-nav.png), [c16](specimens/c16-band.png).

- Pierwszy widok: eyebrow `t-kicker` w złocie, zwykłą frazą (np. „Kalkulator kosztu transportu”, nie „KALKULATOR · KOSZT…”), hasło `t-display-01` (2–5 słów, np. „Ile kosztuje Cię dziś transport wewnętrzny?”), jedno zdanie `t-body-lg` ash, jedno złote CTA i najwyżej jedno drugie (przycisk z ramką).
- Hasło po lewej, wyrównane do siatki; pusta czerń po prawej jest celowa. Nie wypełniaj jej grafiką ani liczbami.
- Złote CTA w nawigacji i złote CTA w pierwszym widoku to dwa złote CTA na jednym ekranie. Wybierz jedno: na ekranie wejścia CTA nawigacji zamień na przycisk drugi albo link.
- Niżej (po przewinięciu), na pasie c16 z linią urwania, wolno pokazać 2–3 karty treści c13 (w pasie z tłem void), np. „Koszt obecnego transportu”, „Jawne założenia”, „To nie jest oferta”. Bez małej etykiety nad tytułem każdej karty (wzór strony AI). Bez opinii klientów, logotypów i realizacji (firma jest fikcyjna).
- Telefon: hasło 48/50, CTA na pełną szerokość albo pod sobą; nawigacja: logo + przycisk „Menu”.

## 2. Kalkulator: pytania

Komponenty: c08 + c06 + c07 + c14 (+ c05, c12). Wzory: [c08](specimens/c08-steps.png), [c06](specimens/c06-opt.png), [c07](specimens/c07-inp.png), [c14](specimens/c14-bar.png).

- Kroki c08 nad treścią: co najmniej 3, nazwy jako „czasownik + rzeczownik” albo jedno jasne słowo. Aktualny krok w złocie, ukończone bone, przyszłe ash.
- **Jedno pytanie albo jedna grupa pól na krok.** Pytanie `t-h3`, pod nim jedno zdanie wyjaśnienia `t-body-sm` ash. Formularz w jednej kolumnie, najwyżej 640 px.
- Odpowiedź zamknięta (np. liczba zmian: 1 / 2 / 3, rodzaj transportu: wózki widłowe / wózki ręczne / ręcznie) → karty wyboru c06. Odpowiedź liczbowa (liczba osób, koszt godziny pracy, dni pracy w roku) → pole c07 z jednostką (zwykłą pisownią: „zł/h”, „dni”) i − / +.
- Wartości przykładowe w polach mają odznakę „Założenie” albo tekst pomocy „Wartość przykładowa, zmień na swoją”. Nie podawaj stawek rynkowych jako faktów.
- Pasek c14 pojawia się po przewinięciu: nazwa kalkulatora + „Krok 2 z 4” + złote CTA sm „Dalej”. Wtedy główne CTA pod formularzem i CTA w pasku to ta sama akcja: na ekranie widać najwyżej jedno złote naraz (ukryj jedno, gdy drugie jest widoczne, albo zostaw tylko pasek).
- Akcje kroku: „Dalej”, w ostatnim kroku „Pokaż wynik” (złote), „Wstecz” (przycisk drugi). Bez strzałek. Nieaktywne „Dalej” tylko wtedy, gdy wiadomo dlaczego; lepiej pozwolić kliknąć i pokazać błąd przy polu.
- Błąd: ramka 2 px `--signal-red`, komunikat `--signal-red-text` pod polem, mówi, co wpisać. Krok z błędem w c08 ma linię red.
- Telefon: kroki zwijają się do „Krok 2 z 4” + paska postępu z tych samych linii; karty wyboru w jednej kolumnie; pola na pełną szerokość.

## 3. Kalkulator: wynik

Komponenty: c09 + c10 + c11 + c12 + c16 (+ c05, c03). Wzory: [c09](specimens/c09-res.png), [c10](specimens/c10-table.png), [c11](specimens/c11-tag.png), [c12](specimens/c12-callout.png), [c16](specimens/c16-band.png).

- Eyebrow `t-kicker` w złocie („Wynik kalkulatora”), pod nim nagłówek `t-h2`, po prawej przełącznik c05.
- 2–3 liczby `t-num-xl` w rzędzie, rozdzielone cienkimi liniami jak odczyty na panelu. Każda: podpis 15 ash pod spodem i odznaka c11 („Liczba przykładowa”, „Założenie: 250 dni”, „Szacunek”). **Złota jest tylko jedna**: liczba decyzji, czyli budżet systemu, który zwróci się w 1–3 lata. Roczny koszt obecnego stanu jest bone.
- Kolejność mechanizmu B2: najpierw korzyść, potem cena. Pierwsza liczba to roczny koszt obecnego sposobu, dopiero potem budżet systemu i czas zwrotu.
- Tuż przy liczbach (obok albo bezpośrednio pod nimi, przed tabelą) komunikat c12: **„Szacunek niewiążący, to nie jest oferta.”** Nie chowaj go na dole strony.
- Pod liczbami, na pasie c16 z linią urwania (odstęp 72 px nad linią), tabela c10: składnik / podstawa / rocznie, wiersz „Razem” z linią `--gold-lo` i tekstem gold-hi. W kolumnie „Podstawa” założenia jawnie („założenie: 250 dni pracy”). Pod tabelą „Wszystkie kwoty przykładowe”.
- Opcjonalnie przełącznik c05 („1 rok / 2 lata”, „rocznie / miesięcznie”) nad liczbami (aktywny segment ma tekst gold-hi: to stan wybrany, nie drugie CTA).
- Jedno złote CTA na końcu, np. „Umów rozmowę z inżynierem”. Obok najwyżej przycisk drugi („Zmień dane”).
- **Liczby liczy model** `js/model-kosztow.js` (Prototype Forge, 2026-11-29) z odpowiedzi w adresie strony; ekran tylko je wyświetla. Bez odpowiedzi w adresie: wartości domyślne i odznaka „Dane przykładowe”. Liczby muszą być ze sobą spójne (suma tabeli = liczba roczna), więc wiersze zaokrągla model, a sumy liczy z zaokrąglonych wierszy.
- Tabela „dziś i po automatyzacji” ma 4 kolumny: składnik / podstawa / dziś / po automatyzacji, a pod nią wiersz „Oszczędność rocznie” (pogrubiony, bez złota). Na telefonie (≤ 600 px) kolumna „Podstawa” znika, a jej treść stoi pod nazwą składnika (`.sub`), żeby obie kwoty były widoczne bez przewijania.
- Stan „brak oszczędności” (po automatyzacji tyle samo osób co dziś): komunikat c12 zamiast liczb 2 i 3, bez przełącznika lat, a złotym przyciskiem jest „Zmień dane”.
- Telefon: liczby jedna pod drugą (52/54) z linią między nimi, w tabeli kwoty widoczne bez przewijania (zawija się „Podstawa”), komunikat c12 zaraz pod liczbami.

## 3a. Wycena: pytania i wynik (od 2026-11-29)

Pytania (`wycena.html`): jak przepis 2, ale 4 kroki pytań + „Wycena” w c08, ostatni przycisk „Pokaż wycenę”. Ostatni krok to dane kontaktowe (c07 bez jednostki) i zgoda (c17), komunikat c12 „To wersja pokazowa. Dane kontaktowe nie są nigdzie wysyłane ani zapisywane.” Kroki, walidacja i pasek pochodzą ze wspólnego `js/kroki.js` (rodzaje pól: liczba, `text`, `email`, `tel`, `check`).

Wynik (`wycena-wynik.html`): trzy liczby c09 z zakresem i jednostką („680–950” + mniejsze „tys. zł”, klasa `.num.rng`, między liczbą a jednostką spacja, żeby jednostka mogła zejść do nowego wiersza). Złota jest cena. Gdy zwrotu nie da się policzyć (brak danych z kalkulatora, sama mechanika, zwrot ponad 5 lat), w miejscu trzeciej liczby stoi komunikat c12. Rytm: liczby na czerni → pas c16 z tabelą rozbicia ceny → zakres w trzech kartach c13 („W zakresie”, „Poza zakresem”, „Do ustalenia na rozmowie”) na czerni → pas c16 z rozmową i jednym złotym CTA.

## 4. Treść i wyjaśnienia („Metoda obliczeń”, „Zakres”)

Komponenty: c02 + c13 + c12 (+ c11).

- Nagłówek sekcji `t-h1`, tekst `t-body` do ok. 68 znaków w wierszu.
- Karty treści c13 w siatce 2–3 kolumn; nagłówek `t-h4`, opis `t-body-sm` ash. Mała etykieta `t-label` nad tytułem tylko wtedy, gdy niesie informację, której nie ma w tytule (np. numer warstwy); nie w każdej karcie.
- Przepisy (2006/42/WE, 2023/1230, EN ISO 12100) zawsze ze źródłem i zastrzeżeniem, że to nie porada prawna. Ryzyko jest „zmniejszane do akceptowalnego poziomu”, nie „eliminowane”.
- Żółć tylko przy bezpieczeństwie (odznaka `tag.safety`, komunikat `callout.safety`).

## Przypadki do sprawdzenia na każdym ekranie

| Przypadek | Przykład | Oczekiwane zachowanie |
|---|---|---|
| Długie polskie hasło | „Ile kosztuje Cię dziś transport wewnętrzny?” | Łamie się na 2–3 wiersze; ogonki (ę, ą, ś, ż) nie są ucinane przez interlinię 84/84 i 48/50; brak przewijania w bok na 390 px |
| Długa etykieta pola | „Średni koszt godziny pracy z narzutami pracodawcy” | Zawija się nad polem, pole nie zmienia wysokości |
| Duża liczba | `1 234 000 zł` przy 72 px i przy 52 px | Mieści się w kolumnie albo kolumny przechodzą pod siebie; liczba nie łamie się w środku |
| Błąd walidacji | 400 dni pracy w roku | Ramka red, komunikat mówi, co wpisać, fokus zostaje w polu |
| Brak odpowiedzi | Pole puste po „Dalej” | Komunikat przy polu, nie tylko na górze strony |
| Stan nieaktywny | Karta „Ładunek niestandardowy: wymaga rozmowy z inżynierem” | 45 % krycia, nieklikalna, opis mówi dlaczego |
| Klawiatura | Tab przez cały ekran | Widoczny fokus (2 px gold-hi, odstęp 3 px) na każdym elemencie klikalnym; kolejność zgodna z czytaniem |

## Audyt przed pokazaniem Rafałowi (obowiązkowy)

Lekcja z Live 5: agent ogłasza „gotowe”, a przechodzące testy nie dowodzą zgodności wyglądu. Ekranu nie pokazujesz, dopóki nie przejdzie audytu.

### Zrzuty

1. Uruchom lokalny serwer w katalogu projektu: `python -m http.server 8080` (tak robi `uruchom.cmd`). Fonty są lokalne (`css/fonts.css`), więc podgląd działa bez internetu.
2. Zrób zrzuty każdego ekranu na **1440 px** i **390 px**, **całej długości strony** (także dolnych części). Zrzut tylko pierwszego widoku nie wystarcza.
3. Na tym komputerze są Chrome i Edge, więc działa tryb headless, np.:
   ```
   "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --window-size=1440,3000 --screenshot="<scratchpad>\ekran-1440.png" http://localhost:8080/<plik>.html
   ```
   Wysokość okna dobierz do długości strony (albo zrób kilka zrzutów z przewinięciem). Na 390 px użyj `--window-size=390,2400`. Jeśli w sesji jest narzędzie przeglądarki (Playwright, Claude in Chrome), możesz użyć go zamiast tego.
4. Zrzuty zapisuj w katalogu tymczasowym sesji, nie w repozytorium. Do repozytorium trafia tylko zrzut wybrany do Questloga.
5. **Stany sprawdzaj w działaniu, nie tylko na zrzucie.** Przejdź kalkulator do końca: Tab do kart wyboru, strzałki, „Dalej” z pustym i złym polem, − / +, „Wstecz”, pasek c14 po przewinięciu, przełącznik, menu na telefonie. Na tym komputerze działa Python z `websocket-client`, więc Chrome bez okna da się sterować przez DevTools Protocol (`--remote-debugging-port`). Zbieraj też błędy konsoli. Przed kliknięciem skryptem przewiń element do widoku: kliknięcie poza oknem nic nie robi i wygląda jak błąd strony.

### Porównanie

Otwórz każdy zrzut i obok niego obrazy wzorcowe użytych komponentów z `specimens/`. Każdą uwagę wypisz ze statusem: **OK**, **poprawione**, **otwarte (dlaczego)**.

### Lista kontrolna

- [ ] Złoto tylko w czterech rolach (CTA, wybrane/aktywne, aktualny krok, liczba decyzji) + eyebrow. Odznaki nie są złote.
- [ ] Najwyżej jedno złote CTA widoczne na ekranie (licz też nawigację i pasek c14).
- [ ] Pas c16: co druga funkcja, na całą szerokość okna (lewa krawędź 0, prawa = `innerWidth`), linia urwania `--gold-lo` dokładnie na górnej krawędzi pasa, zygzak pośrodku; ekran z jedną funkcją bez pasa.
- [ ] Żadnych pigułek: wszystkie zaokrąglenia to 4 px (`--r`), 3 px (`--r-in`) albo 2 px (odznaka); żadnych cieni. Skryptem: zbiór `borderTopLeftRadius` wszystkich widocznych elementów (wyjątek: ukryte `input type=radio`, 50 %).
- [ ] Brak przewijania strony w bok na 390 px i 320 px. Porównuj z **zadaną szerokością**, nie z `innerWidth`: `scrollWidth <= 390 && innerWidth === 390`, bo przy emulacji telefonu za szeroka treść poszerza też `innerWidth` (np. 402 zamiast 390) i porównanie z nim zawsze wychodzi dobrze. Sprawdź też, czy nic w `<main>` (poza samym `.wrap`) nie wchodzi na prawy margines 24 px. Przejdź **każdy krok** formularza, nie tylko pierwszy. W tabeli kwoty widoczne bez przewijania.
- [ ] Polskie znaki w długim haśle wyglądają dobrze (ogonki, kreski nad literami nie są ucięte).
- [ ] Stany: fokus, wybrane, błąd, nieaktywne są widoczne i działają (nie tylko narysowane).
- [ ] Każda zmyślona liczba ma odznakę („Założenie”, „Szacunek”, „Liczba przykładowa”).
- [ ] Przy wyniku stoi „Szacunek niewiążący, to nie jest oferta.”
- [ ] Bez fontu Mono, wersalików w etykietach (poza logo), „·” w etykietach i strzałek w przyciskach. Skryptem: `getComputedStyle(el).fontFamily` bez „Mono”, `textTransform` bez „uppercase”, tekst przycisków bez „→”.
- [ ] Ekran mówi jedną rzecz: jedno hasło albo jedna grupa liczb w pierwszym widoku.
- [ ] Kwoty z twardą spacją i przecinkiem dziesiętnym; cyfry tabelaryczne.
- [ ] Tekst ash nie leży na tle graphite (kontrast 4,37 : 1).
- [ ] Brak dryfu (lista w `visual-system.md`).
- [ ] `python tests/sciezka.py` kończy się „WYNIK: wszystko działa”: ścieżka przechodzi, brak błędów JS i 404, strona nie łączy się z zewnętrznymi serwerami (reguła 28).
- [ ] Po zmianie CSS lub JS numer wersji `?v=RRRRMMDD` w odnośnikach jest podbity na każdej stronie, która wczytuje ten plik. Pokazując Rafałowi zmianę, przypomnij o Ctrl+F5, jeśli strona była otwarta wcześniej.

### Po audycie

Popraw, zrób audyt jeszcze raz (nowe zrzuty), a potem **dopisz do `SKILL.md`, w sekcji „Wnioski z poprawek”, regułę, która zapobiegnie temu błędowi**. W raporcie dla Rafała podaj: co sprawdziłeś, na jakich szerokościach, listę uwag ze statusami i czego nie sprawdziłeś (np. czytnik ekranu, Safari, prawdziwy telefon).
