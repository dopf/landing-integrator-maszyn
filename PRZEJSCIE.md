# Krok 5: przejście ścieżki (Prototype Forge)

Quest, krok 5: „Przejdź zadanie samodzielnie. Sprawdź, czy da się dojść do wyniku, czy treści są czytelne i czy potrzebne przyciski działają. Zapisz działającą wersję.”

**Wersja do przejścia:** lokalny commit na gałęzi `prototype-forge` (ostatni przed przejściem: `6e200f2`) albo artefakt https://claude.ai/artifact/KQSaeVaoofyHUnQByEUhhq. Lokalnie: `uruchom.cmd`, potem Ctrl+F5.

## Wynik

**2026-12-06, Rafał:** „przeszedłem całą testowaną ścieżkę i wszystko działa”. Kartę poniżej Rafał może uzupełnić później; quest jej nie wymaga.

## Przed przejściem (2 minuty)

Zapisz, zanim zaczniesz, czego Twoim zdaniem zabraknie na wyniku wyceny, żeby napisać uzasadnienie dla zarządu:

> …

## Zadanie

Grasz kierownika utrzymania ruchu z `materials.md`: zakład 140 osób, 2 zmiany, palety z dwóch linii pakowania jadą wózkami do magazynu, około 70 m, 3 osoby na zmianę. Zarząd pyta: ile, kiedy i kiedy się zwróci.

1. Wejdź na `kalkulator.html` i policz, ile kosztuje dziś transport. Wpisz dane z sytuacji powyżej, resztę zostaw domyślną albo zmień według siebie.
2. Na wyniku przejdź do ogólnej wyceny i odpowiedz na pytania.
3. Na wyniku wyceny odczytaj cenę, termin, zakres i zwrot.
4. Napisz 5 zdań uzasadnienia dla zarządu, tylko z tego, co widać na ekranach.

## Karta zapisu

| Pole | Wpis |
|---|---|
| Data, godzina, urządzenie i szerokość ekranu | |
| Czy doszedłeś do wyniku wyceny bez pomocy (tak / nie, gdzie utknąłeś) | |
| Przyciski, które nie zadziałały albo zrobiły coś innego, niż się spodziewałeś | |
| Teksty niejasne albo za długie (ekran i zdanie) | |
| Liczby, które Cię zaskoczyły (za duże, za małe, bez wyjaśnienia) | |
| Uzasadnienie (5 zdań, wkleić dosłownie) | |
| Czas pisania uzasadnienia | |
| Informacje dopisane spoza ekranu lub „trzeba zapytać” (lista) | |
| Zgodność z przewidywaniem sprzed przejścia | |
| Czy kwotę z kalkulatora potraktowałeś jak wycenę | |
| Następny krok kierownika i powód | |
| Uwagi | |

**Kryterium sukcesu (sekcja 1 w `PROTOTYP.md`):** uzasadnienie zawiera kwotę, termin, zwrot i to, co nie wchodzi w zakres, i powstaje wyłącznie z informacji na ekranach.

**Oznaczenie wyniku:** autotest Rafała w roli kupującego. Nie jest dowodem od klientów i nie liczy się do miary G1.

## Co sprawdził agent przed przejściem (2026-12-06)

Chrome bez okna, szerokości 1440, 390 i 320 px, pliki lokalne. Ścieżka przechodzi: wejście, 3 kroki kalkulatora, wynik (715 000 zł, budżet 882 000 zł na 2 lata), przycisk do wyceny z odpowiedziami z kalkulatora, 4 kroki wyceny z kontaktem i zgodą, wynik wyceny (700–990 tys. zł, 18–24 tygodnie, zwrot 1,6–2,3 roku, tabela sumuje się do 788 000 zł), komunikat po „Umów rozmowę”. Na żadnym kroku strona nie przewija się w bok, na każdym ekranie jest jedno złote CTA, dane kontaktowe nie trafiają do adresu strony, w konsoli nie ma błędów. Nie sprawdzone: prawdziwy telefon, Safari, czytnik ekranu.
