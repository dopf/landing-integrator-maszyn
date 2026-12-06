# Treści strony do przeglądu

> Kopia wszystkich tekstów z landingu (stan z 2026-10-27), wygenerowana z kodu.
> Jak pracować: popraw tekst bezpośrednio w tym pliku albo dopisz pod zdaniem linię zaczynającą się od `>>` z uwagą,
> np. `>> za ogólnie, napisz konkretnie o przenośnikach`. Potem napisz w czacie: „wprowadź zmiany z TRESC.md”.
> Wprowadzę je do strony, sprawdzę spójność całości i odświeżę ten plik oraz artefakt.
>
> **2026-12-06, opcja B (spójność strony głównej z prototypem):** propozycje agenta są w liniach `>> Propozycja agenta`. Strona `index.html` jeszcze ich nie ma. Przyciski poniżej wyrównane do stanu strony z 19.11 (wcześniej plik pokazywał stare „Oszacuj koszt swojej linii”).


## Otwarcie i arkusze 01–06 (karty przy przewijanej scenie)

**Nad nagłówkiem:** Szukasz możliwości zautomatyzowania procesów transportu logistycznego?
**H1:** Twoja linia transportowa, którą policzymy warstwa po warstwie.
Synergy Engineering projektuje, buduje i uruchamia systemy transportu wewnętrznego od A do Z. Kompleksowo zajmiemy się mechaniką, elektryką, automatyką, integracją z WMS, a nawet zabezpieczymy sieć OT Twojej linii. Wykonamy ocenę ryzyka i oddamy Ci w pełni zwalidowany system, w którym ryzyko zmniejszyliśmy do akceptowalnego poziomu.
[Przycisk] Policz koszt obecnego transportu →
[Przycisk] Zobacz, jak powstaje linia ↓
Szacunek niewiążący · to nie jest oferta

### Arkusz 01 / 06 · Hala
**Nagłówek:** Najpierw pusta hala i kilka liczb.
Jaka ma być wydajność linii? Samodzielnie, a przede wszystkim z naszą pomocą, dobierasz maszyny do realizacji swojego celu.
W tym przykładzie paleta z kartonami zostaje wprowadzona do systemu wózkiem widłowym i przetransportowana do strefy robota paletyzującego, a stamtąd trafia do magazynu wysyłkowego.
**Zapytamy Cię o:** rodzaj jednostki logistycznej, jej wymiary, masę ładunku, rodzaj wejścia i wyjścia z systemu, a także łączną długość linii.

### Arkusz 02 / 06 · Mechanika
**Nagłówek:** Linia z modułów dobranych do ładunku.
Przepaletyzowanie kartonów z palety dostawczej na paletę wysyłkową z przekładkami kartonowymi oraz zabezpieczeniem krawędzi kartonów. Antresola prowadzi linię nad drogą dla wózków i pieszych.
- 1 | Przenośnik rolkowy
- 2 | Winda z przenośnikiem
- 3 | Obrotnica na antresoli
- 4 | Krzyżówka
- 5 | Przenośnik łańcuchowy
- 6 | Robot paletyzujący z magazynkiem przekładek
- 7 | Destacker palet ze stołem nożycowym
- 8 | Owijarka (obrotnica z modułem owijania palety folią stretch i aplikatorem narożników)
- 9 | Brama szybkobieżna
- 10 | Wózek jazdy poziomej
- 11 | Stół nożycowy unoszący
Numeracja jak na rysunku złożeniowym: jedna pozycja na typ elementu.
**Zapytamy Cię o:** nośnik logistyczny, wydajność, funkcje maszyn, zakres dostawy itp.

### Arkusz 03 / 06 · Automatyka
**Nagłówek:** Linia musi wiedzieć, gdzie jest każda paleta.
Bramka kontroli konturu nie wpuści palety, z której ładunek wystaje poza obrys. Czujniki przesyłają na wejścia sterownika PLC informację o położeniu palet i maszyn, a skaner odczytuje kod QR owiniętej folią palety. Przy wszystkich stanowiskach są wyłączniki awaryjne.
**Zapytamy Cię o:** identyfikację i śledzenie ładunku, standard sterowników w zakładzie i czas pracy (liczbę zmian).

### Arkusz 03 / 06 · Szafa sterownicza
**Nagłówek:** Sterowanie to osobna część projektu.
W szafie pracują sterownik PLC z modułami wejść i wyjść, sterownik bezpieczeństwa, falowniki i wyłączniki silnikowe napędów, styczniki, przekaźniki, zabezpieczenia, zasilacze 24 V i przełącznik sieciowy.
Na froncie szafy głównej: wyłącznik główny, panel HMI, lampki sygnalizacyjne, przycisk reset oraz wyłącznik awaryjny.
W zapytaniach tę część łatwo pominąć, a ona też posiada swój koszt.

### Arkusz 04 / 06 · Bezpieczeństwo
**Nagłówek:** Ryzyko zmniejszamy do akceptowalnego poziomu.
W ocenie ryzyka (EN ISO 12100) szacujemy ryzyko, określamy wymagany Performance Level (PLr) dla funkcji bezpieczeństwa (EN ISO 13849-1) i dobieramy odpowiednie środki techniczne, m.in. wygrodzenie celi z drzwiami z ryglem, radar bezpieczeństwa w celi zrobotyzowanej, skaner laserowy z polem ostrzegawczym i ochronnym na wózku jazdy poziomej oraz kurtyny bezpieczeństwa.
Warto zapamiętać: od 20 stycznia 2027 r. rozporządzenie (UE) 2023/1230 zastępuje dyrektywę maszynową 2006/42/WE.
**Zapytamy Cię o:** miejsca przebywania ludzi w pobliżu maszyn, środowisko, w którym mają pracować maszyny (np. mroźnia, ATEX), i ograniczenia hali.

### Arkusz 04 / 06 · Muting krzyżowy
**Nagłówek:** Paletę kurtyna przepuści.
Przed bramą szybkobieżną stoją czujniki, których wiązki krzyżują się nad przenośnikiem. Paleta przecina obie wiązki w określonym oknie czasowym, więc sterownik na chwilę wycisza kurtynę (muting). Brama się podnosi, paleta przejeżdża, kurtyna wraca do pracy.

### Arkusz 04 / 06 · Zatrzymanie
**Nagłówek:** Człowieka nie przepuści.
Człowiek nie uruchomi mutingu tak jak paleta, więc kurtyna pozostaje aktywna. Gdy wejdzie w jej pole, linia natychmiast się zatrzyma. Ponowny start wymaga potwierdzenia przez operatora.

### Arkusz 05 / 06 · Sieć OT
**Nagłówek:** Sieć linii jest odrębna i chroniona przed siecią zewnętrzną.
Sterowniki, robot, panel HMI i skaner pracują w osobnej, lokalnej sieci OT. Od sieci biurowej i internetu oddziela ją zapora, która przepuszcza tylko zdefiniowany ruch, na przykład dane palety do WMS. Próba dostępu z zewnątrz kończy się na zaporze.
Rozporządzenie 2023/1230 (zał. III, pkt 1.1.9, ang. protection against corruption) wymaga, by podłączenie do maszyny innego urządzenia, także zdalnego, nie prowadziło do sytuacji niebezpiecznej. Sieć dzielimy na strefy i kanały według IEC 62443.
**Zapytamy Cię o:** połączenie z WMS / ERP, potrzebę zdalnego serwisu i politykę IT zakładu.

### Arkusz 06 / 06 · Gotowa linia
**Nagłówek:** Jedna hala, cztery warstwy.
Mechanika, automatyka, bezpieczeństwo i sieć OT. Każda z nich zmienia koszt, dlatego zanim podamy liczbę, pytamy o wszystkie warstwy.
>> Propozycja agenta: Mechanika, automatyka, bezpieczeństwo i sieć OT. Każda z nich zmienia koszt. Ogólną wycenę policzymy z kilku pytań o ładunek, trasę i zakres, a resztę warstw ustalimy na rozmowie z inżynierem.
>> Powód: wycena pyta o ładunek, trasę, zakres i WMS, a nie o wszystkie warstwy. Sieć OT, środowisko i ograniczenia hali są „do ustalenia na rozmowie”.
Przełączaj warstwy w panelu, żeby zobaczyć, z czego składa się linia.
[Przycisk] Policz koszt obecnego transportu →

## Zakres (wykaz pozycji A–G)

### Wykaz pozycji · zakres Synergy
**Nagłówek:** Od koncepcji po uruchomienie. Jeden wykonawca.
Projektujemy, budujemy i uruchamiamy całą linię lub tylko wybrane przez Ciebie zakresy, np. budujemy tylko maszyny, a Ty integrujesz je z automatyką i zapewniasz bezpieczeństwo.
- Poz. | Nazwa | Zakres | Arkusz
- A | Koncepcja i layout | Przepływ, wydajność, miejsce w hali, układ linii. | 01
- B | Konstrukcja mechaniczna | Maszyny i moduły projektowane pod Twój ładunek. | 02
- C | Produkcja | Maszyny budujemy od zera. | 02
- D | Elektryka i automatyka | Szafy sterownicze, PLC, HMI, napędy, czujniki, oprogramowanie. | 03
- E | Bezpieczeństwo maszyn i CE | Ocena ryzyka, techniczne środki bezpieczeństwa, dokumentacja, deklaracja zgodności dla całej linii. | 04
- F | Sieć OT i integracja IT | Odrębna sieć linii, zapora, wymiana danych z WMS / ERP. | 05
- G | Montaż i uruchomienie | W Twojej hali, do pracy linii. | 06

## Przykładowe zapytanie

### Wynik kwestionariusza
**Nagłówek:** To dostaniesz na końcu.
Na końcu dostaniesz specyfikację wstępną, która trafi również do naszego zespołu inżynierów. Pola, których nie wypełnisz, oznaczymy jako „do ustalenia”. Przy polach obowiązkowych wystarczy nam szacunek. Formularz przepuści Cię dalej nawet bez nich, ale wtedy nie policzy kosztu orientacyjnego. Skontaktujemy się z Tobą i pomożemy Ci zbudować system szyty na Twoją miarę.
Koszt orientacyjny zobaczysz po podaniu danych kontaktowych.
[Przycisk] Policz koszt obecnego transportu →
>> Propozycja agenta, cała sekcja: zamiast specyfikacji wstępnej pokazać przykład ogólnej wyceny, bo tak kończy się prototyp.
>> Menu: „Przykładowe zapytanie” zmienić na „Przykładowa wycena”. Nad nagłówkiem: „Wynik wyceny” (było: Wynik kwestionariusza).
>> Nagłówek bez zmian: To dostaniesz na końcu.
>> Tekst: Najpierw policzysz, ile kosztuje Ciebie dziś transport wewnętrzny. Potem odpowiesz na kilka pytań o ładunek, prędkość, trasę i zakres. Po podaniu danych kontaktowych zobaczysz ogólną wycenę: widełki ceny, termin, zwrot i to, co wchodzi w zakres, a co nie. Czego formularz nie wie, ustalimy na rozmowie z inżynierem sprzedaży.
>> Kartka (pieczątka „Przykład, dane fikcyjne” zostaje), nagłówek: Przykład ogólnej wyceny (było: Zapytanie · specyfikacja wstępna). Pola:
>> - Ładunek: palety EUR 1200 × 800, do 1000 kg
>> - Trasa: 70 m, 2 zmiany kierunku, 3 miejsca odbioru i podania, jeden poziom
>> - Zakres: pełna integracja (mechanika, sterowanie, bezpieczeństwo i CE, montaż, uruchomienie, szkolenie)
>> - Termin: 18–24 tygodnie
>> - Zwrot: 1,5–2,2 roku, z kosztu obecnego transportu
>> - Poza zakresem: prace budowlane, zasilanie do szafy, demontaż obecnych urządzeń
>> - Do ustalenia na rozmowie (wyszarzone): wydajność i wymiary ładunku; połączenie z WMS
>> - Koszt orientacyjny: bez zmian, zamaskowany, „pojawi się po podaniu danych kontaktowych”.
>> Powód: obecny tekst obiecuje specyfikację wstępną, pola „do ustalenia” i przejście dalej bez pól obowiązkowych. Prototyp tego nie robi. Przykład z robotem, owijarką i windami wykracza też poza wycenę, która liczy przenośniki (windy nie wycenia). Liczby w przykładzie to przypadek A1 z PROTOTYP.md.
- Rodzaj ładunku: Kartony zbiorcze, zamknięte
- Wymiary ładunku: 400 × 300 × 250 mm
- Nośnik: Paleta EUR 1200 × 800 (dostawcza i wysyłkowa)
- Masa: do 12 kg / karton, paleta do 600 kg
- Wydajność: średnio 8, szczytowo 12 palet / h
- Wejście → wyjście: wózek widłowy → odbiór wózkiem paletowym w magazynie; trasa przez antresolę nad drogą pojazdów
- Funkcje: podnoszenie (2 windy), obracanie, przepaletyzowanie z przekładkami, owijanie z zabezpieczeniem krawędzi, identyfikacja QR
- Zakres dostawy: pełna integracja: 1–11 + automatyka, bezpieczeństwo, sieć OT
- Styk z ludźmi: droga pieszych i pojazdów pod antresolą
- Czas pracy: 2 zmiany
- Połączenie z WMS / ERP: do ustalenia na pierwszej rozmowie
- Termin i okno montażowe: do ustalenia na pierwszej rozmowie

## Jak pracujemy

### Od pytania do oferty
**Nagłówek:** Co dzieje się po wysłaniu zapytania.
>> Propozycja agenta: Od pierwszych pytań do oferty.
>> Powód: krok 1 to odpowiadanie na pytania, czyli to, co dzieje się przed wysłaniem.
- 1 | Odpowiadasz na pytania | Około 20 pytań. Przy części z nich możesz wpisać „nie wiem”. Uszczegółowimy to razem z zespołem inżynierów z Synergy Engineering.
>> Propozycja agenta: 1 | Liczysz koszt i odpowiadasz na pytania | Najpierw 3 krótkie kroki kalkulatora kosztu obecnego transportu, potem kilka pytań o ładunek, prędkość, trasę i zakres. Przy części z nich możesz wybrać „nie wiem”.
>> Powód: ścieżka ma 11 pól w kalkulatorze i do 11 pytań w wycenie, a nie około 20 pytań.
- 2 | Widzisz koszt orientacyjny | Po podaniu danych kontaktowych, razem ze specyfikacją.
>> Propozycja agenta: 2 | Widzisz ogólną wycenę | Po podaniu danych kontaktowych: widełki ceny, termin, zwrot i zakres.
>> Powód: wynik nie zawiera specyfikacji.
- 3 | Czyta je zespół pierwszego kontaktu | Inżynierowie sprzedaży oraz inżynierowie aplikacji.
>> Propozycja agenta: 3 | Wycenę czyta zespół pierwszego kontaktu | Inżynierowie sprzedaży oraz inżynierowie aplikacji. Inżynier sprzedaży dzwoni, żeby ją z Tobą omówić.
>> Powód: tak mówi ekran kontaktu w wycenie. Uwaga: w prototypie dane nie są nigdzie wysyłane, to obietnica produktu.
- 4 | Rozmowa i oferta | Ustalamy pola „do ustalenia” i przygotowujemy ofertę.
>> Propozycja agenta: 4 | Rozmowa i oferta | Ustalamy to, czego formularz nie wie, np. wydajność i ograniczenia hali, robimy wizję lokalną i przygotowujemy wiążącą ofertę.
>> Powód: tak mówi ekran wyniku wyceny; „pola do ustalenia” były częścią specyfikacji, której już nie ma.
- Szacunek jest niewiążący.
- To nie jest oferta.
- Dane kontaktowe trafiają tylko do zespołu pierwszego kontaktu.

## Finał

**Nagłówek:** Twoja hala jest jeszcze pusta.
Opisz, co ma w niej jeździć. Resztę policzymy warstwa po warstwie.
[Przycisk] Policz koszt obecnego transportu →

## Stopka

SYNERGY ENGINEERING
Projekt koncepcyjny: firma Synergy Engineering i przykłady na tej stronie są fikcyjne.
Materiał stanowi jedynie informację i nie zawiera porad prawnych.

## Podstrona „Oszacuj koszt” (oszacuj-koszt.html)

### Kwestionariusz kosztu linii · status: w przygotowaniu
**H1:** Kwestionariusz kosztu linii jest w przygotowaniu.
Uruchomimy go wkrótce. Poniżej znajdziesz pytania, które zadamy, żebyś mógł przygotować dane. Na końcu kwestionariusza, po podaniu danych kontaktowych, zobaczysz niewiążący koszt orientacyjny i specyfikację wstępną.
[Przycisk] Kopiuj listę pytań
Na tej stronie nie zbieramy żadnych danych.

**Nagłówek:** Obowiązkowe
Bez nich nie policzymy kosztu orientacyjnego. Wystarczy odpowiedź szacunkowa. Formularz przepuści Cię dalej nawet bez nich, a koszt ustalimy wtedy na rozmowie.

- Rodzaj ładunku | Kartony, worki, pojemniki, palety. Od tego zależy typ przenośnika i sposób chwytania.
- Wymiary ładunku | Szerokość i rozstaw rolek, wielkość windy, gabaryty celi.
- Nośnik logistyczny | Paleta EUR, przemysłowa, pojemnik albo bez nośnika. Decyduje o wyborze przenośnika rolkowego lub łańcuchowego.
- Masa | Napędy, konstrukcja nośna, udźwig windy i robota.
- Wydajność średnia i szczytowa | Prędkości, liczba torów i buforów, czasem drugi robot.
- Wejście, wyjście i długość trasy | Liczba modułów, zakręty, antresole, przejścia przez ściany.
- Funkcje | Podnoszenie, obracanie, sortowanie, paletyzacja, owijanie. Każda funkcja to osobna maszyna.
- Zakres dostawy | Sama mechanika czy pełna integracja z automatyką, bezpieczeństwem i siecią.

**Nagłówek:** „Nie wiem” wystarczy
Jeśli nie wiesz, pole trafi do zapytania jako „do ustalenia na pierwszej rozmowie”.

- Stabilność i opakowanie | Czy ładunek wymaga prowadnic, owijania, łagodnego startu.
- Identyfikacja i śledzenie | Kody, RFID, skanery i wymiana danych.
- Środowisko | Mroźnia, wilgoć, pył, strefa ATEX: inne komponenty i obudowy.
- Ograniczenia hali | Wysokość, nośność posadzki, słupy, drogi pożarowe.
- Greenfield czy brownfield | Nowa hala czy praca obok istniejących maszyn.
- Styk z ludźmi | Gdzie ludzie wchodzą w strefę linii. Od tego zależą środki bezpieczeństwa.
- Czas pracy | Liczba zmian, obciążenie napędów, serwis.
- Połączenie z IT | WMS, ERP, zakres wymiany danych i zasady sieci.
- Termin i okno montażowe | Czy montaż w trakcie produkcji, praca w weekendy.

**Nagłówek:** Opcjonalne
Pomagają dobrać wariant i policzyć zwrot z inwestycji.

- Standardy klienta | Na przykład preferowany producent sterowników lub komponentów bezpieczeństwa.
- Budżet orientacyjny | Pomaga dobrać wariant rozwiązania.
- Obecny koszt czynności | Pozwala policzyć zwrot z inwestycji przed zarządem.

Szacunek z kwestionariusza jest niewiążący i nie jest ofertą. Projekt koncepcyjny: firma Synergy Engineering jest fikcyjna.

## Opisy na rysunku 3D (etykiety w scenie)

- **Arkusz 01 · strefy na posadzce:** WEJŚCIE · WÓZEK WIDŁOWY · DROGA WÓZKÓW I PIESZYCH · CELA PRZEPALETYZOWANIA · MAGAZYN WYSYŁKOWY · TRASA ŁADUNKU
- **Otwarcie · wymiary hali:** 50 000 · 28 000
- **Arkusz 03 · automatyka:** KONTROLA KONTURU · CZUJNIKI FOTOELEKTRYCZNE · CZUJNIKI INDUKCYJNE · SKANER KODÓW QR · WYŁĄCZNIKI AWARYJNE · TRASY KABLOWE · SZAFA STEROWNICZA
- **Arkusz 03 · szafa sterownicza:** ZABEZPIECZENIA · STEROWNIK PLC · PANEL HMI · FALOWNIKI · E-STOP · RESET · WYŁĄCZNIKI SILNIKOWE · ZŁĄCZKI NA SZYNACH DIN · ZASILACZE 24 V · PRZEŁĄCZNIK · STEROWNIK BEZPIECZEŃSTWA · WYŁĄCZNIK GŁÓWNY · PRZEKAŹNIKI · STYCZNIKI
- **Arkusz 04 · bezpieczeństwo:** WYGRODZENIE CELI · DRZWI Z RYGLEM · RADAR BEZPIECZEŃSTWA · SKANER LASEROWY · POLA OCHRONNE · KURTYNA + MUTING KRZYŻOWY · CZUJNIKI MUTINGU · KURTYNA BEZPIECZEŃSTWA · BRAMA SZYBKOBIEŻNA
- **Arkusz 05 · sieć OT:** SIEĆ OT · LOKALNA · PRZEŁĄCZNIK · ZAPORA SIECI OT · SIEĆ BIUROWA · WMS / ERP · INTERNET · DOSTĘP Z ZEWNĄTRZ ZABLOKOWANY
- **Arkusz 02 · numery pozycji:** 1–11 jak na liście w karcie arkusza 02
- **Tabliczka rysunkowa:** Arkusz NN / 06 · Warstwa · Status (Projekt, Montaż, Uruchamianie, Praca, STOP) · „Przykładowa linia · dane fikcyjne”
- **Panel warstw:** Hala · Mechanika · Automatyka · Bezpieczeństwo · Sieć OT (w finale: „Warstwy · przełącz”)


## Ścieżka kalkulatora i wyceny (Prototype Forge, do przeglądu, 2026-11-24)

> Teksty zmienionych i nowych ekranów. Model, wzory i źródła są w `PROTOTYP.md`.
> Wartości w nawiasach klamrowych `{…}` liczy strona. Tu wpisałem przykłady dla danych domyślnych (przypadki T1 i A1 z `PROTOTYP.md`).
> Poprawiaj jak wyżej: wprost albo liniami `>>`.
> Sekcja „Podstrona Oszacuj koszt” powyżej opisuje stary kwestionariusz sprzed questa System Weaver i jest nieaktualna.

### Kalkulator: wejście (kalkulator.html), zmiany

**Pod H1:** Krótki wywiad, w którym podasz nam, ile osób i wózków pracuje przy obecnym układzie logistycznym, a my pokażemy Ci okres zwrotu w przypadku, gdy podejmiesz z nami współpracę i zgodzisz się na zautomatyzowany system logistyczny. (Rafał, komentarz w artefakcie 2026-12-06)
**Karta „Koszt obecnego transportu”:** Pracę ludzi, którzy wożą ładunki, razem z zastępstwami za urlopy i zwolnienia, oraz koszt posiadania wózków i ich prąd albo paliwo. Rocznie, w złotych.
**Karta „Jawne założenia”:** Liczby, których nie podasz, mają odznakę „Szacunek” i źródło. Wzory oraz to, czego nie liczymy, opisujemy pod wynikiem.
**Karta „To nie jest oferta”:** bez zmian.
**Sekcja z wzorami:** nagłówek „Metoda obliczeń” (było: Jak liczymy), przycisk drugi pod H1 też „Metoda obliczeń”, tak samo jak link w menu (Rafał 6.12, wariant 2). Na wyniku kalkulatora podtytuł pod tabelą też „Metoda obliczeń”.
**Opis strony dla wyszukiwarki:** Policz, ile kosztuje Ciebie obecny transport wewnętrzny, i zobacz budżet systemu, który zwróci się w 1–3 lata. Szacunek niewiążący.

### Kalkulator: pytania (oszacuj-koszt.html), zmiany

**Pod H1:** Trzy krótkie kroki. Wynik policzymy z Twoich odpowiedzi.
**Pasek kroków:** Transport, Ludzie i zmiany, Koszty (było: Stawki), Wynik.

**Krok 1:** bez zmian. Przy „Wózki paletowe” dopisek: ludzie, wózki, energia. Opis „Wózki paletowe”: Elektryczne, operator idzie obok. (było: Ręczne albo elektryczne; Rafał 6.12)

**Nowe pytanie w kroku 1, tylko przy „Wózki widłowe”:** Jaki napęd mają wózki?
- Elektryczny | Akumulator ładowany z sieci
- Gazowy | Butle z propanem-butanem
- Diesel | Olej napędowy

Domyślnie: Elektryczny.

**Nowe pole w kroku 1 (2026-12-06, Rafał: „klient podaje metry z A do B, a Ty to liczysz”): Odległość z punktu A do punktu B**, m, domyślnie 70, od 5 do 50 000. Pomoc: Jeden przejazd z ładunkiem, np. od linii pakowania do magazynu. Z tej odległości policzymy, ile palet na godzinę przewożą dziś wózki i ile linii przenośnika by je zastąpiło. Błąd: Wpisz odległość od 5 do 50 000 m.
Na wyniku, w „Metoda obliczeń”: Jeden wózek robi kurs {70 m} w obie strony z prędkością {6 km/h} (typowy limit w halach) i 60 s na pobranie i odstawienie palety, przez 70% czasu pracy. To około {18} palet na godzinę na wózek, razem około {53} palet na godzinę. Taki przewóz przejmie {1 linia} przenośnika (60 palet na godzinę na linię): tyle policzymy w wycenie.
Na wyniku wyceny, pod tabelą: Liczba linii: {1}. Dziś {3 wózki przewożą} około {53} palet na godzinę (trasa {70 m}), a jedna linia przenośnika przejmie około 60 palet na godzinę.

**Krok 2, nagłówek:** Ile osób i ile zmian pracuje przy transporcie?
- **Osoby przy transporcie na jednej zmianie.** Pomoc: Licz stanowiska, np. operatorów wózków. Zastępstwa za urlopy i zwolnienia doliczymy sami.
- **Zmiany na dobę** i **Dni pracy w roku:** bez zmian.
- **Nowe pole: Osoby na zmianę po automatyzacji.** Pomoc: Domyślnie 1 osoba na każdą linię przenośnika, np. do odbierania ładunków z końca linii. Liczbę linii liczymy z odległości A–B oraz liczby osób i wózków. Jeśli wiesz lepiej, wpisz swoją liczbę. (Rafał 6.12: „przy automatyzacji zostaje domyślnie 1 osoba na każdą linię”; pole samo idzie za liczbą linii, dopóki ktoś nie wpisze własnej liczby.)
  - Błąd, puste pole: Wpisz liczbę osób, np. 1. Jeśli nikt nie zostanie, wpisz 0.
  - Błąd, za dużo: Po automatyzacji nie może pracować więcej osób niż dziś. Wpisz liczbę od 0 do {3}.

**Krok 3, nagłówek:** Ile kosztuje praca i wózki?
Wpisz pełne koszty pracodawcy. Jeśli ich nie znasz, zostaw wartości przykładowe.
- **Miesięczny koszt pracodawcy na jedną osobę** (zamiast kosztu godziny), jednostka zł/mies. Pomoc: Wynagrodzenie brutto i składki pracodawcy. Przykład: mediana dla operatora wózka to 6 260 zł brutto, a ze składkami około 7 500 zł. Błąd: Wpisz kwotę od 1 000 do 50 000 zł. Błąd, puste pole: Wpisz kwotę, np. 7 500.
- **Liczba wózków:** bez zmian.
- **Roczny koszt posiadania jednego wózka** (było: Leasing i serwis jednego wózka rocznie), jednostka zł/rok. Pomoc: Amortyzacja, serwis i przeglądy UDT. Przykład dla wózka widłowego: 14% ceny zakupu 80 000 zł, około 5 000 zł serwisu i badanie UDT, razem około 17 000 zł. Jeśli wózki są już zamortyzowane i nie planujesz ich wymiany, wpisz tylko serwis i przeglądy. Wartość przykładowa dla wózka paletowego: 5 000 zł. Błąd: Wpisz kwotę od 0 do 500 000 zł. Błąd, puste pole: Wpisz kwotę, np. 17 000. Przy zmianie wózków widłowych na paletowe wartość przykładowa zmienia się sama, jeśli nie wpisałeś własnej.
- **Nowe pole, zależne od napędu** (przy pustym polu błąd: Wpisz cenę, np. 0,88 / 70 / 5,87):
  - Przy wózkach elektrycznych i paletowych: **Cena prądu**, zł/kWh netto. Pomoc: Średnia dla firm, które zużywają 500–1 999 MWh rocznie, razem z dystrybucją i opłatami (Eurostat, I półrocze 2026). Jeśli znasz swoją stawkę, wpisz ją. Błąd: Wpisz cenę od 0,30 do 3,00 zł za kWh.
  - Przy wózkach gazowych: **Cena butli gazu 11 kg**, zł netto. Pomoc: Szacunek: około 70 zł netto za butlę. Wpisz cenę od swojego dostawcy. Błąd: Wpisz cenę od 30 do 300 zł.
  - Przy wózkach diesla: **Cena oleju napędowego**, zł/l netto. Pomoc: Średnia na stacjach 25.11.2026 to 7,22 zł brutto, czyli 5,87 zł netto. Błąd: Wpisz cenę od 3 do 15 zł za litr.

### Kalkulator: wynik (wynik.html), zmiany

**Nad nagłówkiem:** Wynik kalkulatora
**H1:** Ile kosztuje Ciebie obecna organizacja pracy (Rafał, komentarz w artefakcie 2026-12-06)
**Przełącznik:** Zwrot w: 1 rok, 2 lata, 3 lata. Domyślnie 2 lata.
**Liczba 1:** {715 000 zł}. Rocznie kosztuje Ciebie dziś transport wewnętrzny. Odznaka: Szacunek. (Rafał 6.12: „Ciebie”.)
**Liczba 2:** {439 000 zł}. Możliwa oszczędność roczna, jeśli przy linii pozostaną {2 osoby} na zmianę. Odznaka: Szacunek. (Rafał, komentarz w artefakcie 2026-12-06) Przy kilku liniach: „przy liniach”.
**Liczba 3:** {878 000 zł}. Budżet systemu, który zwróci się w {2 lata}. Odznaka: Szacunek.
**Komunikat:** Szacunek niewiążący, to nie jest oferta. To budżet, w którym system się zwróci, a nie jego cena. Ogólną cenę dla Twojej hali policzymy w następnym kroku.
**Komunikat, gdy nie ma oszczędności (zamiast liczb 2 i 3):** Przy tych danych automatyzacja nie obniży kosztu, bo przy transporcie zostaje tyle samo osób co dziś. Zmień liczbę osób po automatyzacji. O innych korzyściach, np. o bezpieczeństwie, porozmawiasz z inżynierem.
**Odznaka, gdy ktoś wejdzie na wynik bez odpowiedzi:** Dane przykładowe.
**Komunikat przy braku oszczędności, zamiast drugiego zdania zastrzeżenia:** Liczymy z Twoich odpowiedzi i jawnych założeń opisanych pod tabelą.
**Liczba 2, gdy po automatyzacji nikt nie zostaje:** Możliwa oszczędność roczna, jeśli przy linii nie pozostanie nikt.

**Pas z tabelą, nagłówek:** Skąd {712 000 zł} rocznie
- Składnik | Podstawa | Dziś | Po automatyzacji
- Praca przy transporcie | {3} os. × {2} zmiany × 8 h × {250} dni ÷ 1 716 h = {7,0} etatu × {7 500} zł × 12 | {629 000 zł} | {210 000 zł}
- Wózki: amortyzacja, serwis, przeglądy UDT | {3} wózki × {17 000} zł | {51 000 zł} | {17 000 zł}
- Energia dla wózków | {3} kWh prądu na godzinę pracy × {0,88} zł za kWh | {32 000 zł} | {11 000 zł}
  - nazwa wiersza jest ta sama dla każdego napędu (Rafał, komentarz 6.12: „energia dla wózków ma być”), rodzaj energii stoi w podstawie;
  - przy gazie: {2} kg gazu na godzinę pracy × {70} zł za butlę 11 kg;
  - przy dieslu: {2} l oleju napędowego na godzinę pracy × {5,87} zł za litr.
- Utrzymanie systemu: serwis, części, energia | 4% budżetu rocznie | 0 zł | {35 000 zł}
- Razem | | {712 000 zł} | {273 000 zł}
- Oszczędność rocznie | | | {439 000 zł}

**Pod tabelą, „Metoda obliczeń”** (było: Jak liczymy)**:**
- Etat to 1 716 godzin pracy w roku: 2 008 godzin wymiaru w 2026 r., minus 26 dni urlopu i średnio 10,5 dnia roboczego zwolnień lekarskich.
- Wózków po automatyzacji ubywa w tej samej proporcji co osób. Wynik zaokrąglamy w górę.
- Koszt posiadania wózka to amortyzacja (14% ceny zakupu rocznie), serwis i przeglądy UDT.
- Zużycie prądu, gazu i oleju to około 60% wyniku z testu VDI 60. (Rafał 2026-12-06: bez dopisku o spokojniejszej zmianie)
- Budżet to oszczędność roczna razy liczba lat zwrotu. To prosty okres zwrotu, bez finansowania, amortyzacji i podatków.

**„Czego nie liczymy”:** Szkód i przestojów przez wózki, kosztów rekrutacji, przestoju podczas montażu ani sprzedaży zbędnych wózków. Oszczędność na pracy jest prawdziwa tylko wtedy, gdy przeniesione osoby zastąpią planowane zatrudnienie lub odejdą z firmy. (Rafał, komentarz w artefakcie 2026-12-06)
**Źródła (linki):** wymiar czasu pracy 2026, Kodeks pracy art. 154, ZUS: absencja chorobowa w 2025 r., Sedlak & Sedlak: wynagrodzenia operatorów wózków, składki ZUS pracodawcy, zużycie energii w teście VDI 60, Eurostat: ceny prądu dla firm, e-petrol: ceny butli gazowych i oleju napędowego, stawka amortyzacji wózków.

**Dalej, nagłówek:** Sprawdź teraz, ile kosztowałby Ciebie zautomatyzowany system w Twojej hali. (Rafał, komentarz w artefakcie 2026-12-06)
Odpowiesz na kilka pytań o ładunek, prędkość, trasę i zakres. Po podaniu danych kontaktowych od razu zobaczysz ogólną cenę, termin i zwrot.
[Przycisk] Poproś o ogólną wycenę dla Twojej hali
[Przycisk] Zmień dane

### Wycena: pytania (wycena.html), nowy ekran

**H1:** Ogólna wycena systemu transportu
Cztery krótkie kroki. Na końcu podasz dane kontaktowe i od razu zobaczysz ogólną cenę, termin i zakres.
**Pasek kroków:** Ładunek, Trasa, Zakres, Kontakt, Wycena.

**Krok 1, nagłówek:** Co będzie jechać przenośnikiem?
Od ładunku zależy typ przenośnika i jego cena.
- Palety EUR | 1200 × 800 mm
- Palety przemysłowe | 1200 × 1000 mm
- Pojemniki i kartony | Do 50 kg na sztukę

**Masa palety z ładunkiem** (tylko przy paletach):
- Do 1000 kg
- 1000–1500 kg | Mocniejsze rolki i napędy
- Nie wiem | Policzymy jak do 1000 kg i ustalimy na rozmowie

**Prędkość palet** (tylko przy paletach; Rafał, komentarz 6.12: „wolne jazdy, kiedy ludzie są w określonej strefie, i szybkie, kiedy ludzie są za ogrodzeniem. Podaj min i max.”, potem „buduj”):
- Prędkość w strefie z ludźmi | {0,2} m/s, od 0,1 do 0,3 | Tam, gdzie ludzie podchodzą do przenośnika. Zwykle 0,1–0,3 m/s, czyli 6–18 m/min. Dokładny limit ustali ocena ryzyka.
- Prędkość za ogrodzeniem | {0,4} m/s, od 0,3 do 0,5 | Tam, gdzie ludzie nie mają wstępu. Zwykle 0,3–0,5 m/s, czyli 18–30 m/min.
- Część trasy za ogrodzeniem | {50} %, od 0 do 100 | Za ogrodzeniem palety jadą szybciej, ale ogrodzenie doliczymy do ceny.
- Źródło zakresów: karty producentów przenośników palet (Interroll PM 9720: 0,1–0,5 m/s). W przepisach nie ma jednego limitu; EN 619 podaje 0,3 m/s przy podłodze tylko dla przenośników, po których mogą chodzić ludzie.

**Krok 2, nagłówek:** Jak wygląda trasa?
Wystarczy szacunek. Dokładne wymiary ustalimy na wizji lokalnej.
- **Długość trasy** (m). Pomoc: Wartość przykładowa, np. od linii pakowania do magazynu. Błąd: Wpisz długość od 5 do 500 m.
- **Zmiany kierunku** (szt.). Pomoc: Każdy skręt o 90° to jedna krzyżówka albo obrotnica. Błąd: Wpisz liczbę od 0 do 20.
- **Miejsca odbioru i podania** (szt.). Pomoc: Miejsca, w których ładunek wjeżdża na przenośnik albo z niego zjeżdża, np. 2 linie pakowania i magazyn. Błąd: Wpisz liczbę od 2 do 20.
- **Czy trasa zmienia poziom?** Jeden poziom | Zmienia poziom: antresola albo winda. Windy nie ma w tej kwocie, wycenimy ją po rozmowie.

**Krok 3, nagłówek:** Czego potrzebujesz od nas?
- Pełna integracja | Mechanika, sterowanie, bezpieczeństwo i CE, montaż, uruchomienie, szkolenie.
- Sama mechanika | Przenośniki z montażem. Sterowanie oraz ocena ryzyka i CE dla całości po Twojej stronie.

**Połączenie z systemem magazynowym (WMS)**, tylko przy pełnej integracji: Tak | Nie | Nie wiem: ustalimy na rozmowie.

**Krok 4, nagłówek:** Z kim mamy omówić wycenę?
Ogólną cenę zobaczysz od razu. Inżynier sprzedaży zadzwoni, żeby ją z Tobą omówić.
- Imię i nazwisko. Błąd: Wpisz imię i nazwisko.
- Firma. Błąd: Wpisz nazwę firmy.
- E-mail służbowy. Błąd: Wpisz adres e-mail, np. imie.nazwisko@firma.pl.
- Telefon. Błąd: Wpisz numer telefonu, np. 600 100 200.
- [Pole wyboru] Zgadzam się na kontakt w sprawie tej wyceny. Błąd: Zaznacz zgodę, żeby zobaczyć wycenę.
- [Rozwijane] Klauzula informacyjna (wersja pokazowa). Po rozwinięciu: Miejsce na klauzulę informacyjną RODO. Firma Synergy Engineering jest fikcyjna, a w tej wersji pokazowej dane kontaktowe nie są nigdzie wysyłane ani zapisywane.

**Informacja:** To wersja pokazowa. Dane kontaktowe nie są nigdzie wysyłane ani zapisywane.
[Przycisk w ostatnim kroku] Pokaż wycenę
**Pod formularzem:** Wycena niewiążąca, to nie jest oferta.

### Wycena: wynik (wycena-wynik.html), nowy ekran

**Nad nagłówkiem:** Ogólna wycena
**H1:** System transportu {palet} dla Twojej hali
**Liczba 1:** {680–950 tys. zł}. Netto za cały system z integracją (przy samej mechanice: netto za przenośniki z montażem, bez sterowania i CE). Odznaka: Szacunek.
**Liczba 2:** {18–24 tygodnie}. Od zamówienia do uruchomienia (przy samej mechanice: od zamówienia do montażu). Odznaka: Szacunek.
**Liczba 3:** {1,5–2,2 roku}. Zwrot inwestycji, policzony z Twoich danych z kalkulatora. Odznaka: Szacunek.
**Komunikat:** Wycena orientacyjna i niewiążąca, to nie jest oferta. Wiążącą ofertę przygotuje inżynier sprzedaży po rozmowie i wizji lokalnej.

Zamiast liczby 3 w szczególnych przypadkach:
- **Bez danych z kalkulatora:** Zwrotu nie policzymy bez kosztu obecnego transportu. [Link] Policz koszt obecnego transportu
- **Przy samej mechanice:** Zwrot policzymy na rozmowie, bo sterowanie i CE są po Twojej stronie.
- **Gdy system się nie zwraca:** Przy tych danych system nie zwróci się w ciągu 5 lat. Porozmawiaj z inżynierem: czasem wystarczy krótsza trasa albo mniej miejsc odbioru.

**Pas z tabelą, nagłówek:** Z czego składa się {760 000 zł}. Odznaka: Założenie: stawki Synergy.
- Pozycja | Zakres | Kwota
- Trzy grupy zamiast dziesięciu pozycji, bez stawek i procentów (Rafał, komentarz 6.12: „nie znam żadnej firmy, która podaje swoją marżę w procentach lub procent kwoty z czegoś. To trzeba trochę utajnić”; potem wybrał grupowanie). Z kwot pojedynczych pozycji dałoby się wyliczyć narzut. Stawki zostają w js/model-kosztow.js i w PROTOTYP.md.
- Mechanika | przenośniki rolkowe ({70} m trasy{, 2 linie}{, palety do 1500 kg}), krzyżówki i obrotnice ({2} zmiany kierunku{ na każdej linii}), {3} miejsca odbioru i podania | {430 000 zł}
- Sterowanie i bezpieczeństwo | szafa, PLC, HMI, oprogramowanie, ocena ryzyka, osłony, kurtyny, deklaracja CE{, ogrodzenie strefy szybkiej jazdy z bramkami po obu stronach trasy ({35} m trasy)}{, połączenie z WMS} | {196 000 zł}
- Projekt, montaż i uruchomienie | projekt, montaż w Twojej hali ({70} m trasy), uruchomienie, testy, szkolenie operatorów i utrzymania ruchu | {162 000 zł}
- Razem | | {788 000 zł}
- Przy samej mechanice: Mechanika | jak wyżej; {Bezpieczeństwo | ogrodzenie strefy szybkiej jazdy z bramkami po obu stronach trasy ({35} m trasy)}; Projekt i montaż mechaniczny | projekt przenośników i układu trasy, montaż w Twojej hali ({70} m trasy).

**Pod tabelą:** Widełki od −10% do +25%, bo pierwsze szacunki częściej rosną, niż maleją. Stawki są fikcyjne. Ceny netto.
**Sekcja z zakresem, nagłówek:** Co obejmuje ta kwota. Trzy karty: W zakresie, Poza zakresem, Do ustalenia na rozmowie.
**W zakresie:** Przenośniki, krzyżówki i obrotnice, miejsca odbioru i podania, sterowanie i szafa, ocena ryzyka i deklaracja zgodności CE dla całego systemu, projekt, montaż, uruchomienie, szkolenie, dokumentacja. {Połączenie z WMS.}
**W zakresie przy samej mechanice:** Przenośniki, krzyżówki i obrotnice, miejsca odbioru i podania, projekt, montaż mechaniczny, deklaracja włączenia maszyny nieukończonej (dyrektywa 2006/42/WE z linkiem do EUR-Lex; od 20.01.2027 rozporządzenie 2023/1230). Poza zakresem dopisek: Robi je klient albo inny integrator.
**Poza zakresem:** Prace budowlane i fundamenty. Doprowadzenie zasilania do szafy. Demontaż obecnych urządzeń. {Połączenie z WMS.} {Przy samej mechanice: sterowanie oraz ocena ryzyka i deklaracja zgodności CE dla całości.}
**Ogrodzenie przy paletach, gdy część trasy jest za ogrodzeniem:** wchodzi do grupy „Sterowanie i bezpieczeństwo” (przy samej mechanice: osobna grupa „Bezpieczeństwo”), w domyślnym przypadku {28 000 zł}. Stawka 400 zł za metr ogrodzenia (Rafał 6.12), ogrodzenie po obu stronach trasy, więc metr trasy to 2 metry ogrodzenia (założenie agenta). Ogrodzenie nie wchodzi do mechaniki.
**Pod tabelą, przy paletach:** Przejazd palety z punktu A do punktu B: około {4 min} ({35} m w strefie z ludźmi przy {0,2} m/s, {35} m za ogrodzeniem przy {0,4} m/s).
**W zakresie, gdy jest ogrodzenie:** Ogrodzenie strefy szybkiej jazdy z bramkami.
**Do ustalenia na rozmowie:** Wydajność i wymiary ładunku. {Przy paletach: Prędkości i granice stref: ostatecznie ustali je ocena ryzyka.} {Masa palety: liczymy jak do 1000 kg.} {Połączenie z WMS: może dodać około 60 tys. zł i 2 tygodnie.} {Winda albo antresola: nie ma ich w tej kwocie.}

**Dalej, nagłówek:** Omówmy tę wycenę.
Inżynier sprzedaży sprawdzi założenia i zapyta o to, czego formularz nie wie, np. o wydajność i ograniczenia hali.
[Przycisk] Umów rozmowę z inżynierem sprzedaży
[Przycisk] Zmień odpowiedzi
**Po kliknięciu:** To wersja pokazowa. Umawianie rozmów jeszcze nie działa.

### Strona główna (index.html)

Teksty bez zmian. 5 przycisków „Oszacuj koszt swojej linii” prowadzi do kalkulator.html.
>> Uwaga agenta: sekcja „Jak pracujemy” obiecuje „Około 20 pytań” i specyfikację wstępną. Nowa ścieżka ma 10 pól w kalkulatorze i 8 pytań w wycenie, bez specyfikacji. Do decyzji później.
