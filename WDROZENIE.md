# Wdrożenie landingu Synergy Engineering

Instrukcja publikacji, kontroli po publikacji, powrotu do poprzedniej wersji i działania przy awarii.
Powstała w queście Q4.1 Launch Inspector (2026-12-06). Raport gotowości: `docs/production-readiness.html`.

**Kto odpowiada:** Rafał. Agenci pomagają w porozumieniu z nim.

## Co publikujemy

- **Hosting:** Netlify, połączony z repozytorium GitHub `dopf/landing-integrator-maszyn`, gałąź `main`. Każdy push na `main` publikuje nową wersję. Konto i połączenie ustawione w Q4.2 Deploy Pilot (2026-12-07).
- **Adres produkcyjny:** https://landing-integrator-maszyn.netlify.app
- **Widoczność projektu: Public.** Nowe projekty Netlify są domyślnie prywatne i wtedy odwiedzający dostają ekran logowania (błąd 401). Ustawienie: Project configuration, General, Visitor access, Project visibility.
- **Netlify zmienia linki w HTML:** zamiast `kalkulator.html` pod adresem stoi `/kalkulator`, zamiast `index.html` stoi `/`, a na końcu strony pojawia się komentarz „This site is hosted on Netlify”. To normalne. Test ścieżki przyjmuje oba zapisy linków.
- **Co trafia pod adres:** tylko pliki strony. `netlify.toml` kopiuje je do folderu `dist` i publikuje sam `dist`. Dokumenty robocze (`CLAUDE.md`, `PROTOTYP.md`, `.claude/`, `design-system/`, `docs/`, `tests/`) zostają tylko w repo.
- **Nowy plik albo folder strony** (np. nowa podstrona) trzeba dopisać do listy w `netlify.toml`. Inaczej nie trafi pod adres strony.
- **Ustawienia i dane:** strona nie ma haseł, zmiennych środowiskowych ani bazy. Liczy wszystko w przeglądarce i niczego nie zapisuje. Jedyny klucz to publiczny klucz projektu PostHog (`phc_…` w `js/analityka.js`): służy tylko do wysyłania zdarzeń i z założenia jest widoczny w kodzie strony.
- **Analityka:** PostHog, opis w sekcji „Analityka (PostHog)” niżej.
- **Wersje:** każda wersja to commit na `main`. Wersja z Prototype Forge ma tag `prototype-forge-v1` (311f2a8).

## Limity darmowego planu Netlify

Dane z dokumentacji Netlify ([How credits work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [Credit-based pricing plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), sprawdzone 2026-12-06):

- Darmowy plan ma **300 kredytów miesięcznie**. To twardy limit, a niewykorzystane kredyty przepadają.
- **Każde udane wdrożenie produkcyjne kosztuje 15 kredytów.** Wdrożenia podglądowe (inne gałęzie) i nieudane są darmowe.
- Ruch kosztuje 20 kredytów za 1 GB i 2 kredyty za 10 tys. żądań. Przy kilkudziesięciu wejściach w miesiącu (najwyżej ok. 2 MB i 40 żądań na wejście) to łącznie mniej niż 5 kredytów.
- Powrót do wcześniejszego wdrożenia (**Publish deploy**) nie zużywa kredytów.
- **Po wyczerpaniu kredytów Netlify wstrzymuje wszystkie projekty na koncie:** odwiedzający widzą „Site not available” aż do początku następnego okresu rozliczeniowego.

**Zasada pracy, która z tego wynika:** każdy push na `main` to nowe wdrożenie produkcyjne, czyli 15 kredytów. Pracujemy więc na osobnej gałęzi, a na `main` scalamy tylko gotowe, sprawdzone paczki zmian, najwyżej około 15 razy w miesiącu. Zostaje wtedy zapas na ruch.

**Zmiany, które nie dotyczą strony** (dokumenty, testy, raport gotowości) wysyłamy na `main` z dopiskiem `[skip netlify]` w opisie commita. Netlify wtedy nie wdraża i nie zużywa kredytów. Dopisek musi być w ostatnim commicie wysyłanej paczki. Nie używaj go, gdy w paczce są pliki strony, bo strona się nie zaktualizuje. Stan kredytów sprawdzisz w panelu Netlify, w ustawieniach zespołu, w części o rozliczeniach i zużyciu.

## Przed publikacją

1. Uruchom test ścieżki z głównego folderu repo (albo poproś o to agenta):

   ```
   python tests/sciezka.py
   ```

   Na końcu ma być `WYNIK: wszystko działa`. Test wymaga Pythona 3.9+, Chrome albo Edge i pakietu `websocket-client`.
2. Jeśli zmieniła się lista plików strony, poproś agenta, żeby skopiował pliki z listy w `netlify.toml` do folderu tymczasowego i uruchomił test z `--folder <ten folder>`. Tak sprawdzisz dokładnie to, co opublikuje Netlify.
3. Scal gotową paczkę zmian z gałęzi roboczej na `main` i wyślij ją na GitHub (push). Netlify sam zacznie wdrożenie, które kosztuje 15 kredytów.

## Zaraz po publikacji: lista kontroli

Robi ją Rafał albo agent na jego prośbę.

1. W panelu Netlify, w zakładce **Deploys**, najnowsze wdrożenie ma status **Published**, a jego commit to ten, który właśnie wysłałeś.
2. Test pod adresem produkcyjnym kończy się wynikiem `WYNIK: wszystko działa`:

   ```
   python tests/sciezka.py --url https://landing-integrator-maszyn.netlify.app/
   ```

3. W oknie prywatnym przeglądarki:
   - adres `https://` otwiera stronę główną bez ostrzeżeń, a adres `http://` przekierowuje na `https://`;
   - przycisk „Policz koszt” prowadzi do kalkulatora;
   - ścieżka kalkulatora kończy się wynikiem bez odznaki „Dane przykładowe”;
   - ścieżka wyceny kończy się ceną, terminem i zwrotem;
   - na telefonie strona główna i oba wyniki mieszczą się na ekranie.

## Kiedy wycofać wersję

Wycofaj od razu, jeśli po publikacji:

- strona główna się nie otwiera albo przeglądarka ostrzega o połączeniu;
- ścieżka kalkulatora albo wyceny nie dochodzi do wyniku;
- wynik pokazuje puste pola albo liczby, które nie zgadzają się z poprzednią wersją przy tych samych odpowiedziach.

Kolejność: **najpierw powrót do działającej wersji, potem naprawa.** Odwiedzający nie czekają wtedy na poprawkę.

## Jak wrócić do poprzedniej wersji

Strona nie przechowuje danych, więc powrót nie wymaga odtwarzania danych. Wystarczy opublikować wcześniejsze pliki.

**A. W panelu Netlify (najszybciej, bez zmian w kodzie):**

1. Otwórz **Deploys**.
2. Wybierz ostatnie wdrożenie, które działało.
3. Kliknij **Publish deploy**.

Według dokumentacji Netlify ([Manage deploys](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview)) to publikuje wcześniejsze wdrożenie od razu, bez ponownego budowania. Po naprawie sprawdź w **Deploys**, że opublikowane jest najnowsze wdrożenie.

**B. W Git (gdy błędna zmiana ma zniknąć też z repo):** agent cofa błędny commit poleceniem `git revert` na `main` i wysyła zmianę. Netlify opublikuje wersję bez błędu.

Próbę powrotu (A) zrobimy przy następnym wdrożeniu strony, żeby sprawdzić ją na prawdziwym koncie.

## Awaria: co robić

1. **Rozpoznaj:** uruchom test z `--url`. Sprawdź w Netlify (**Deploys**), czy ostatnie wdrożenie się udało.
2. **Strona nie działa po publikacji:** wróć do poprzedniej wersji (A). Potem napraw błąd na osobnej gałęzi, sprawdź testem i opublikuj ponownie.
3. **Nie działa sam Netlify:** sprawdź stronę statusu Netlify i poczekaj. To wersja pokazowa fikcyjnej firmy, więc skutki przerwy są niskie. W razie pilnej potrzeby pokaż stronę lokalnie (`uruchom.cmd`).
4. **Zgłoszenia od odwiedzających:** trafiają do GitHub Issues repozytorium (link „Zgłoś błąd na GitHubie” w stopce każdej strony).
5. **Błędy u odwiedzających:** PostHog zbiera tylko wejścia i kliknięcia, nie błędy JavaScript (zbieranie błędów, „exception autocapture”, jest wyłączone). Błędy na ścieżce wyłapuje test z `--url`.

## Q4.2 Deploy Pilot: stan

**Quest zamknięty 2026-12-07.** Rafał przeszedł ścieżkę w oknie prywatnym i wkleił adres do Questloga.

- Zrobione: pierwsze wdrożenie (deploy 6b168214, commit 8697c56), widoczność Public, adres wpisany w tym pliku, test pod adresem produkcyjnym (24 z 24), audyt `production-readiness` po wdrożeniu (przygotowanie 14/14, wdrożenie 5/6).
- **Powiadomienia o nieudanym wdrożeniu nie włączamy.** E-mail o wdrożeniach jest w Netlify tylko w płatnym planie Pro, a automatu w GitHub Actions nie robimy, bo projekt służy do nauki wdrożenia (decyzja Rafała 2026-12-07). Nieudane wdrożenie zostawia pod adresem poprzednią, działającą wersję. Po każdym wysłaniu zmian strony sprawdzamy ręcznie zakładkę **Deploys** i uruchamiamy test z `--url`. W raporcie gotowości ten punkt zostaje otwarty, stąd wynik 5/6.
- Do zrobienia: przy następnym wdrożeniu strony zrobić próbę powrotu (A).

## Analityka (PostHog)

Podłączona w Q4.3 Event Scout (2026-12-07, commity 3584322 i 4bce2b8, wdrożenie z 14:49). Quest zaliczony: w Activity widać Pageview i Autocapture z adresu produkcyjnego.

- **Projekt:** PostHog, region EU (https://eu.posthog.com, projekt 387169). Konto Rafała.
- **Kod:** `js/analityka.js`, dołączony na 6 stronach. Startuje tylko pod adresem produkcyjnym; lokalny podgląd, podglądy Netlify i test `tests/sciezka.py` (Chrome bez okna) niczego nie wysyłają. Dlatego test nadal sprawdza, że strona nie łączy się z zewnętrznymi serwerami, a osobno, że analityka jest dołączona i w teście wyłączona.
- **Bez ciasteczek:** `cookieless_mode: 'always'` w kodzie i „Cookieless tracking” włączone w ustawieniach projektu PostHog. Oba muszą być włączone, inaczej PostHog odrzuca zdarzenia. Na urządzeniu nic się nie zapisuje (sprawdzone: 0 ciasteczek, pusta pamięć strony), a mimo to PostHog łączy przejścia jednej osoby między stronami (ta sama osoba `cookieless_…`). Skutek uboczny: PostHog nie pokazuje kraju ani miasta i nie odfiltrowuje botów.
- **Co zbiera:** Pageview (wejście na stronę), Pageleave (wyjście) i Autocapture (kliknięcia, wysłane formularze; w Metadata jako `$autocapture`). Nagrywanie sesji wyłączone (`disable_session_recording`).
- **Dane kontaktowe:** krok 4 wyceny (imię, e-mail, telefon) ma klasę `ph-no-autocapture`, więc PostHog go pomija. Zdanie „dane kontaktowe nie są nigdzie wysyłane ani zapisywane” w `wycena.html` pozostaje prawdą (Rafał sprawdził w PostHogu 7.12: w zdarzeniach nie ma danych z formularza). W adresach stron są tylko odpowiedzi z kalkulatora, bez danych osobowych.
- **Stopka:** na każdej stronie zdanie Rafała „Strona zbiera anonimowe statystyki odwiedzin bez ciasteczek.”
- **Jak oglądać:** w PostHogu Activity, potem **Reload** (lista nie odświeża się sama). W szczegółach zdarzenia czas jest w UTC (litera Z): czas polski to UTC + 1 h zimą, + 2 h latem.
- **Raport gotowości** (`docs/production-readiness.html`) opisuje jeszcze stronę bez analityki (punkt o danych osobowych jako „nie dotyczy”). Przy następnym audycie zrobić `refresh` i ocenić ten punkt na nowo.
