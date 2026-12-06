# Szkic posta do AI Prototype Arena (krok 6)

Do wklejenia na Circle po kroku 5. Zrzuty są w folderze `zrzuty/`. Do questa idzie jeden zrzut: `zrzuty/5-wycena-wynik-1440.png`.

---

**Prototype Forge: od kosztu wózków do ogólnej wyceny systemu transportu**

**Problem.** Kierownik utrzymania ruchu w zakładzie produkcyjnym dostaje zadanie: zautomatyzować przewóz palet z linii pakowania do magazynu. Zarząd pyta go o trzy rzeczy: ile to kosztuje, kiedy będzie gotowe i kiedy się zwróci. Pierwsze liczby dostaje zwykle dopiero z ofertą integratora, po rozmowach i wizji lokalnej. Bez nich nie napisze uzasadnienia dla zarządu.

**Co sprawdzam.** Czy kierownik przejdzie od kosztu obecnego transportu do ogólnej wyceny i napisze na tej podstawie 5 zdań dla zarządu: z kwotą, terminem, zwrotem i tym, co nie wchodzi w zakres. Wyłącznie z informacji na ekranach, bez „trzeba zapytać”.

**Po czym poznam, że prototyp działa.** Da się przejść całą ścieżkę na 5 ekranach:
1. Kalkulator: 3 krótkie kroki o tym, ile osób i wózków wozi dziś palety, na jakiej trasie i ile to kosztuje.
2. Wynik: roczny koszt dziś, możliwa oszczędność i budżet, w którym system zwróci się w 1, 2 albo 3 lata, z tabelą „dziś i po automatyzacji”.
3. Wycena: 4 kroki o ładunku, prędkości, trasie i zakresie, na końcu dane kontaktowe.
4. Wynik wyceny: widełki ceny, termin, zwrot liczony z danych z kalkulatora, cena w trzech grupach oraz lista: w zakresie, poza zakresem, do ustalenia na rozmowie.

Przykład z wartościami domyślnymi: transport kosztuje 715 000 zł rocznie, system 700–990 tys. zł, termin 18–24 tygodnie, zwrot 1,6–2,3 roku.

**Co działa naprawdę:**
- cała ścieżka: kroki, walidacja pól, przejście z kalkulatora do wyceny z przeniesionymi odpowiedziami;
- obliczenia w przeglądarce według jawnych wzorów, bez AI; każda liczba ma odznakę „Szacunek” albo „Założenie”;
- z odległości między punktami A i B model liczy, ile palet na godzinę przewożą dziś wózki i ile linii przenośnika je zastąpi; cena i termin rosną z liczbą linii, więc duży zakład nie dostaje tej samej odpowiedzi co mały;
- wybór napędu wózka (prąd, gaz, olej) i własna cena energii;
- prędkość w strefie z ludźmi i za ogrodzeniem, czas przejazdu palety, koszt ogrodzenia;
- zakres i komunikaty zależne od odpowiedzi.

**Co jest przygotowane albo symulowane:**
- firma Synergy Engineering jest fikcyjna, a jej stawki to założenia;
- część założeń kosztowych to szacunki z publicznych danych (płace, ceny prądu i paliwa, zużycie energii wózków);
- dane kontaktowe nie są nigdzie wysyłane ani zapisywane, zgoda RODO jest atrapą;
- „Umów rozmowę z inżynierem sprzedaży” pokazuje tylko komunikat.

**Jak powstało.** Claude Code i własny design system z questa System Weaver. Poprawki zgłaszałem komentarzami do podglądu, a agent zmieniał kod, sprawdzał ścieżkę w przeglądarce na szerokości komputera i telefonu i zapisywał wersję.

**Czego jeszcze nie wiem.** Przeszedłem całą ścieżkę sam, w roli kierownika: od kalkulatora do wyniku wyceny wszystko działa. To mój autotest, a nie dowód od klientów. Następny krok to ten sam test z kierownikami utrzymania ruchu.
