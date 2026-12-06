# Komponenty Synergy (c01–c17)

Każdy komponent ma obraz wzorcowy w `specimens/`. **Od 2026-11-19 obrazy pokazują styl B „przemysłowy”** (Barlow, narożniki 4 px, bez Mono i pigułek). Wyrenderowano je z wzornika `specimens/wzornik.html`, który używa prawdziwego arkusza projektu `css/synergy-ui.css`. **Otwórz obraz narzędziem do podglądu, zanim zbudujesz komponent.** Nazwa pliku nie zastępuje patrzenia.

Obrazy ze studium z 2026-11-18 (Plex, pigułki, Mono) są nieaktualne. Oryginały leżą w Super Brainie (`design/2026-11-18-kierunek-wizualny/skill-refs/`). Nie wzoruj się na nich: zgadza się w nich tylko układ, a kształt i font już nie.

Małe szare napisy na obrazach („wybrane”, „błąd”, „nieaktywny”) opisują stan we wzorniku; nie są treścią interfejsu.

## Tabela komponentów

Wartości w nawiasach to tokeny z `assets/tokens.css`.

| # | Komponent | Wzór | Anatomia | Stany | Źródło mechanizmu |
|---|---|---|---|---|---|
| c01 | Nawigacja górna | [c01-nav.png](specimens/c01-nav.png) | Logo (SYNERGY 24 / ENGINEERING 14, oba Semi Condensed), 3–4 linki Barlow 500 15 px ash, aktualna strona bone, linia `--graphite` pod spodem. Złote CTA tylko wtedy, gdy ekran nie ma własnego | Link: domyślny / hover bone / aktualny bone. **Telefon:** logo (20 / 11,5) + przycisk „Menu” (c04); CTA przechodzi do paska c14 | landing + Apple |
| c02 | Nagłówki i tekst | [c02-type.png](specimens/c02-type.png) | Skala typografii z `visual-system.md`: hasła i liczby Semi Condensed, reszta Barlow | Kolory: bone, ash; złoto tylko dla eyebrow i jednego wyróżnionego słowa. Bez wersalików | Apple (proporcje) + wariant B |
| c03 | Przyciski | [c03-btn.png](specimens/c03-btn.png) | r 4. Główny: złoty, tekst `--ink` Barlow 600 17. Drugi: ramka `--graphite-2`, tekst bone. Tekstowy: złoty link z podkreśleniem `--gold-lo`. **Bez strzałek** | Domyślny / hover (`--gold-hi`; drugi: ramka ash) / fokus obwódka 2 px `--gold-hi`, odstęp 3 px / nieaktywny `--graphite`. Rozmiary 48 · 40 · 32. `white-space: nowrap` | Carbon + landing |
| c04 | Filtr | [c04-chip.png](specimens/c04-chip.png) | 38 px, r 4, ramka `--graphite-2`, etykieta Barlow 500 15 | Domyślny / hover ramka ash / aktywny (`aria-pressed`, `aria-expanded`) ramka gold, tekst gold-hi | Lyst |
| c05 | Przełącznik segmentowy | [c05-seg.png](specimens/c05-seg.png) | Tor 44 px: tło carbon, ramka `--graphite-2`, r 4, padding 3. Segment 36 px, r 3, padding 0 16, Barlow 500 15 ash; 2–4 opcje | Aktywny: tło `--void`, ramka `--gold-lo`, tekst `--gold-hi` (ramka, nie cień) | Apple (ƒ/1.48) |
| c06 | Karty wyboru | [c06-opt.png](specimens/c06-opt.png) | r 4, tło carbon, padding 15, tytuł Barlow 600 18, opis 15 ash, po prawej wartość lub konsekwencja; cała karta klikalna (radio) | Domyślna / hover ramka ash / wybrana 2 px gold, padding 14, słowo „wybrane” / nieaktywna 45 % | Apple (konfigurator) |
| c07 | Pole liczbowe z jednostką | [c07-inp.png](specimens/c07-inp.png) | Etykieta Barlow 600 16 bone nad polem; pole 48 px, r 4, carbon, ramka `--graphite-2`; wartość 500 18 tabelaryczna; jednostka Barlow 400 15 ash zwykłą pisownią („zł/h”, „dni”); − / + 36 px, r 3, tło void, ramka `--graphite-2`; pomoc 13 px pod polem | Domyślne / fokus 2 px gold / błąd 2 px `--signal-red` + komunikat 13/500 `--signal-red-text`, co wpisać / nieaktywne | Carbon + Apple |
| c08 | Kroki | [c08-steps.png](specimens/c08-steps.png) | Linia na górze, numer Semi Condensed 600 15 („01”), nazwa Barlow 500 15, minimum 3 kroki | Ukończony: linia bone / aktualny: linia i numer gold / przyszły: ash / błąd: red | Carbon |
| c09 | Wynik: liczby-bohaterowie | [c09-res.png](specimens/c09-res.png) | Rząd 2–3 odczytów rozdzielonych liniami `--graphite` (u góry, u dołu i między liczbami), jak na panelu maszyny. Liczba Semi Condensed 600 72, podpis Barlow 15 ash, odznaka przy każdej liczbie | Złoto tylko dla liczby decyzji; pozostałe liczby bone. Telefon: liczby jedna pod drugą, linia między nimi | Apple (Summary) + wariant B |
| c10 | Tabela rozbicia kosztu | [c10-table.png](specimens/c10-table.png) | Nagłówek Barlow 600 15 ash, komórki 17 px, padding 16, liczby do prawej, wiersz sumy z linią `--gold-lo` i tekstem gold-hi | Bez pasków zebry. Na telefonie kolumna z kwotą widoczna bez przewijania (zawija się „Podstawa”); przewija się najwyżej ramka tabeli, nigdy cała strona | Carbon |
| c11 | Odznaki | [c11-tag.png](specimens/c11-tag.png) | 24 px, r 2, Barlow 500 13 zwykłą pisownią, ramka `--graphite-2`, tekst ash; zawsze obok liczby lub nagłówka, którego dotyczy | Neutralna (założenie, szacunek, liczba przykładowa) / żółta (tylko bezpieczeństwo). Nieklikalna | Carbon (tag) |
| c12 | Komunikat i zastrzeżenie | [c12-callout.png](specimens/c12-callout.png) | Karta r 4, ikona „i” w kwadracie r 3 (jak znak informacyjny), pogrubione zdanie + jedno zdanie wyjaśnienia; nie zamyka się | Informacja: złota ikona / bezpieczeństwo: żółta / błąd: red | Carbon (callout) |
| c13 | Karty | [c13-card.png](specimens/c13-card.png) | Karta treści: r 4, carbon, padding 24, nieklikalna. Karta-scena: r 4, na obraz lub 3D, tekst na dole | — | Apple |
| c14 | Przypięty pasek | [c14-bar.png](specimens/c14-bar.png) | Pojawia się po przewinięciu; nazwa kalkulatora (Semi Condensed 600 18) + „Krok 2 z 4” (`t-label` ash); po prawej złote CTA sm albo przełącznik; tło `rgba(18,18,20,.8)` + `backdrop-filter: blur(20px)`, r 4 | — | Apple |
| c15 | Ekran „jedna myśl” | [c15-hero.png](specimens/c15-hero.png) | Eyebrow `t-kicker` złoty, hasło display, jedno zdanie body-lg, jedno CTA + najwyżej jedno drugie; reszta niżej | Telefon: hasło 48 px | Apple |
| c16 | Pas sekcji i linia urwania | [c16-band.png](specimens/c16-band.png) | Sekcja na całą szerokość okna, tło carbon, treść w `.wrap`; na górnej krawędzi linia 1 px `--gold-lo` z zygzakiem 18 × 20 px pośrodku, jak linia urwania na rysunku technicznym. Karty w pasie: tło void | Co druga funkcja ekranu; ekran z jedną funkcją bez pasa. Padding 88 / 96 px (telefon 64 / 72) | rysunek techniczny (linia urwania); decyzja Rafała 2026-11-23 |
| c17 | Pole wyboru i pole tekstowe | [c17-chk.png](specimens/c17-chk.png) | Pole wyboru: prawdziwy `checkbox` ukryty wizualnie, kwadrat 22 px, r 3, ramka `--graphite-2`, treść obok Barlow 400 16 bone (nie jak etykieta pola). Pole tekstowe: c07 bez jednostki i bez − / + (imię, firma, e-mail, telefon) | Pole wyboru: zaznaczone gold ze znaczkiem `--ink` (stan wybrany) / fokus obwódka gold-hi / błąd ramka 2 px `--signal-red` + komunikat, co zrobić. Rozwijana klauzula (`details`) bez trójkąta przeglądarki | wycena A, Prototype Forge 2026-11-29 |

## Wzorcowy CSS

Pełny, działający arkusz to `css/synergy-ui.css` w projekcie. Poniżej rdzeń każdego komponentu. Stany zapisuj jako prawdziwe pseudoklasy i atrybuty (`:hover`, `:focus-visible`, `:has(input:checked)`, `aria-invalid`, `aria-current`), a nie klasy `.hover` czy `.sel`. Nowy ekran rozbudowuje wspólny arkusz, zamiast stylować się osobno.

### c01 Nawigacja i logo

```css
.nav{display:flex;align-items:center;justify-content:space-between;gap:24px;height:68px;border-bottom:1px solid var(--graphite)}
.nav .links{display:flex;align-items:center;gap:24px}
.nav .links a{color:var(--ash);font:500 15px/20px var(--sans);text-decoration:none}
.nav .links a:hover,.nav .links a[aria-current]{color:var(--bone)}
.nav .menu-btn{display:none}                          /* selektor z rodzicem: .chip{display:inline-flex} nie może wygrać */
.logo{display:inline-flex;align-items:baseline;white-space:nowrap;font:700 24px/1 var(--cond);letter-spacing:.02em;color:var(--bone);text-decoration:none}
.logo small{font:500 14px/1 var(--cond);letter-spacing:.14em;color:var(--gold);margin-left:10px}
@media (max-width:900px){
  .nav .links{display:none} .nav .menu-btn{display:inline-flex}
  .logo{font-size:20px} .logo small{font-size:11.5px;margin-left:8px}   /* proporcja 24 : 14 zostaje */
}
```

Logo w HTML: `<a class="logo" href="index.html" aria-label="Synergy Engineering, strona główna">SYNERGY<small>ENGINEERING</small></a>`. Na 320 px logo (165 px) i „Menu” (65 px) mieszczą się w 272 px treści, więc osobna reguła dla ≤ 360 px nie jest już potrzebna (sprawdzone 2026-11-19). Ta sama specyfikacja logo jest w `css/styles.css` strony głównej (`.brand-mark`, `.brand-sub`, od 2026-11-23): zmieniaj ją w obu miejscach.

„Menu” to `.chip.menu-btn` z `aria-expanded` i `aria-controls`; otwiera listę linków pod nawigacją, zamyka się też klawiszem Esc.

Złote CTA w nawigacji to jedyne złote CTA na ekranie, chyba że ekran ma własne CTA główne. Wtedy w nawigacji użyj przycisku drugiego albo samego linku (patrz reguła „jedno złote CTA” w `SKILL.md`).

### c03 Przyciski

```css
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;white-space:nowrap;height:var(--h-lg);padding:0 24px;border-radius:var(--r);font:600 17px/1 var(--sans);border:1px solid transparent;cursor:pointer;text-decoration:none;transition:background-color .15s,border-color .15s,color .15s}
.btn-primary{background:var(--gold);color:var(--ink)}
.btn-primary:hover{background:var(--gold-hi)}
.btn-secondary{background:transparent;color:var(--bone);border-color:var(--graphite-2)}
.btn-secondary:hover{border-color:var(--ash)}
.btn:focus-visible{outline:2px solid var(--gold-hi);outline-offset:3px}
.btn:disabled,.btn[aria-disabled="true"]{background:var(--graphite);color:#5C5A55;border-color:transparent;cursor:not-allowed}
.btn-md{height:var(--h-md);padding:0 18px;font-size:16px}
.btn-sm{height:var(--h-sm);padding:0 14px;font-size:15px}
.btn-text{color:var(--gold);text-decoration:underline;text-decoration-color:var(--gold-lo);text-underline-offset:4px}
```

Etykieta przycisku to czasownik i to, co się stanie: „Policz koszt”, „Pokaż wynik”, „Umów rozmowę z inżynierem”. Bez strzałek „→”.

### c04 Filtr

```css
.chip{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:var(--r);border:1px solid var(--graphite-2);color:var(--bone);font:500 15px/20px var(--sans);background:transparent;cursor:pointer}
.chip:hover{border-color:var(--ash)}
.chip[aria-pressed="true"],.chip[aria-expanded="true"]{border-color:var(--gold);color:var(--gold-hi)}
.chip:focus-visible{outline:2px solid var(--gold-hi);outline-offset:3px}
```

### c05 Przełącznik segmentowy (prawdziwe radio w środku)

```css
.seg{display:inline-flex;gap:2px;padding:3px;border-radius:var(--r);background:var(--carbon);border:1px solid var(--graphite-2);height:44px}
.seg label{position:relative;display:inline-flex;align-items:center;height:36px;padding:0 16px;border-radius:var(--r-in);border:1px solid transparent;font:500 15px/1 var(--sans);color:var(--ash);cursor:pointer;white-space:nowrap}
.seg label:hover{color:var(--bone)}
.seg input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.seg label:has(input:checked){background:var(--void);color:var(--gold-hi);border-color:var(--gold-lo)}
.seg label:has(input:focus-visible){outline:2px solid var(--gold-hi);outline-offset:2px}
```

HTML: `<div class="seg" role="radiogroup" aria-labelledby="…"><label><input type="radio" name="zwrot" value="1">1&nbsp;rok</label>…</div>`. Etykieta grupy obok („Zwrot w”) ma `t-label c-ash`.

### c06 Karta wyboru (radio)

```css
.opt{display:flex;justify-content:space-between;gap:16px;padding:15px;border-radius:var(--r);border:1px solid var(--graphite-2);background:var(--carbon);cursor:pointer}
.opt:hover{border-color:var(--ash)}
.opt:has(input:checked){border:2px solid var(--gold);padding:14px}          /* wybór bez skoku treści */
.opt:has(input:focus-visible){outline:2px solid var(--gold-hi);outline-offset:3px}
.opt:has(input:disabled){opacity:.45;cursor:not-allowed}
.opt .ot{display:block;font:600 18px/24px var(--sans)}
.opt .od{display:block;font:400 15px/22px var(--sans);color:var(--ash);margin-top:2px}
.opt .ov{text-align:right;font:400 15px/22px var(--sans);color:var(--ash);white-space:nowrap}
.opt .ov b{display:block;color:var(--bone);font:600 16px/22px var(--sans)}
.opt .ov .sel{display:none}                           /* „wybrane” tylko na zaznaczonej karcie */
.opt:has(input:checked) .ov .sel{display:block}
```

Kartę buduj jako `<label class="opt">` z ukrytym wizualnie `<input type="radio">` w środku. Wybrana karta pokazuje słowo „wybrane” (`<b class="sel">wybrane</b>` w `.ov`), żeby wybór nie zależał tylko od koloru. Na telefonie (≤ 600 px) prawa kolumna schodzi pod opis. Nazwa grupy kart nad nimi to `<legend class="t-label">` (16 / 22, bone), tak samo jak etykieta pola.

### c07 Pole liczbowe z jednostką

```css
.field{display:flex;flex-direction:column;gap:8px;max-width:340px}
.field label,.field .lbl{font:600 16px/22px var(--sans);color:var(--bone)}
.inp{display:flex;align-items:center;height:var(--h-lg);border-radius:var(--r);background:var(--carbon);border:1px solid var(--graphite-2);padding:0 5px 0 16px;gap:8px}
.inp input{flex:1;width:0;min-width:0;background:transparent;   /* width:0: bez wrodzonej szerokości pola (reguła 15) */border:0;color:var(--bone);font:500 18px/1 var(--sans);font-variant-numeric:tabular-nums;outline:none}
.inp .u{font:400 15px/1 var(--sans);color:var(--ash);white-space:nowrap}
.inp .stepper{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:var(--r-in);background:var(--void);color:var(--bone);font:500 20px/1 var(--sans);border:1px solid var(--graphite-2);cursor:pointer}
.inp .stepper:hover{border-color:var(--ash)}
.inp:focus-within{border:2px solid var(--gold);padding-left:15px;padding-right:4px}
.inp.is-error,.inp:has(input[aria-invalid="true"]){border:2px solid var(--signal-red);padding-left:15px;padding-right:4px}
.help{font:400 13px/18px var(--sans);color:var(--ash)}
.help.err{color:var(--signal-red-text);font-weight:500}
```

Komunikat błędu mówi, **co wpisać**, nie tylko że jest źle („Rok ma najwyżej 366 dni. Wpisz liczbę od 1 do 366.”). Połącz go z polem przez `aria-describedby`. Przyciski − / + mają klasę `.stepper` (nie `.step`: tak nazywają się kroki formularza) i `aria-label` („Zmniejsz liczbę osób”). Pole z kwotą to `type="text"` z `inputmode="numeric"` albo `"decimal"`, bo `type="number"` nie przyjmie „24 000” ani „42,50”.

### c08 Kroki

```css
.steps{display:flex;list-style:none;margin:0;padding:0;border-top:1px solid var(--graphite-2)}
.steps li{flex:1;padding:12px 12px 0 0;border-top:2px solid transparent;margin-top:-1px}
.steps li.done{border-top-color:var(--bone)}
.steps li[aria-current="step"]{border-top-color:var(--gold)}
.steps li.err{border-top-color:var(--signal-red)}
.steps .n{display:block;font:600 15px/20px var(--cond);color:var(--ash);font-variant-numeric:tabular-nums}
.steps li[aria-current="step"] .n{color:var(--gold)}
.steps .l{display:block;font:500 15px/20px var(--sans);color:var(--ash);margin-top:2px}
.steps li[aria-current="step"] .l,.steps li.done .l{color:var(--bone)}
```

Na telefonie (≤ 600 px) zostają same linie, a nad nimi `<p class="steps-sum"><span class="t-label">Krok 2 z 4</span><span class="now">Ludzie i zmiany</span></p>`.

### c09 Wynik: liczby-bohaterowie

```css
.res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--graphite);border-bottom:1px solid var(--graphite)}
.res > div{padding:32px 32px 32px 0}
.res > div + div{padding-left:32px;border-left:1px solid var(--graphite)}
.res .num{font:600 72px/72px var(--cond);font-variant-numeric:tabular-nums;color:var(--bone);white-space:nowrap}
.res .num.decision{color:var(--gold)}            /* tylko jedna liczba: ta, o którą chodzi w decyzji */
.res .cap{font:400 15px/22px var(--sans);color:var(--ash);margin-top:10px}
.res .tag{margin-top:12px}
@media (max-width:1100px) and (min-width:901px){ .res .num{font-size:60px;line-height:62px} }
@media (max-width:900px){
  .res{grid-template-columns:1fr}
  .res > div,.res > div + div{padding:24px 0;border-left:0}
  .res > div + div{border-top:1px solid var(--graphite)}
  .res .num{font-size:52px;line-height:54px}
}
```

Nad wynikiem: eyebrow `t-kicker c-gold` („Wynik kalkulatora”), pod nim tytuł `t-h2`, a po prawej przełącznik c05.

### c10 Tabela rozbicia kosztu

```css
.tbl-wrap{overflow-x:auto}                                  /* przewija się tabela, nie strona */
table.cost{width:100%;min-width:560px;border-collapse:collapse;font:400 17px/24px var(--sans);color:var(--bone)}
table.cost th{font:600 15px/20px var(--sans);color:var(--ash);text-align:left;padding:12px 16px;border-bottom:1px solid var(--graphite-2)}
table.cost td{padding:16px;border-bottom:1px solid var(--graphite)}
table.cost td:nth-child(2){color:var(--ash)}                 /* kolumna „Podstawa” */
table.cost .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
table.cost tr.tot td{border-bottom:0;font-weight:600;color:var(--gold-hi);border-top:1px solid var(--gold-lo)}
@media (max-width:600px){                                  /* kwoty widoczne bez przewijania */
  table.cost{min-width:272px;font-size:16px}               /* 272 = treść ekranu 320 px */
  table.cost th,table.cost td{padding:12px 8px}
  table.cost th:first-child,table.cost td:first-child{padding-left:0}
  table.cost th:last-child,table.cost td:last-child{padding-right:0}
  table.cost td:nth-child(2){font-size:15px;line-height:22px}
}
```

Obok tytułu tabeli: odznaka „Liczby przykładowe”. Pod tabelą: `<p class="t-label c-ash">Wszystkie kwoty przykładowe</p>` i przypis `t-caption c-ash` z założeniami.

### c11 Odznaki

```css
.tag{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:var(--r-tag);font:500 13px/1 var(--sans);border:1px solid var(--graphite-2);color:var(--ash);white-space:nowrap}
.tag.safety{border-color:var(--signal-yellow);color:var(--signal-yellow)}
```

Treść zwykłą pisownią, z wielkiej litery: „Liczba przykładowa”, „Założenie: 75 % kosztu”, „Szacunek”. Odznaka **nie jest klikalna**: bez kursora wskaźnika i hovera. Nie jest złota, bo złoto ma cztery role.

### c12 Komunikat i zastrzeżenie

```css
.callout{display:flex;gap:14px;align-items:flex-start;border-radius:var(--r);background:var(--carbon);border:1px solid var(--graphite-2);padding:16px 18px;font:400 17px/26px var(--sans)}
.callout .ic{flex:none;width:22px;height:22px;margin-top:2px;border-radius:var(--r-in);border:1.5px solid var(--gold);color:var(--gold);display:grid;place-items:center;font:700 14px/1 var(--cond)}
.callout.safety .ic{border-color:var(--signal-yellow);color:var(--signal-yellow)}
.callout.error .ic{border-color:var(--signal-red);color:var(--signal-red)}
.callout b{color:var(--bone);font-weight:600} .callout span{color:var(--ash)}
```

Wzorcowa treść: **„Szacunek niewiążący, to nie jest oferta.”** + jedno zdanie, skąd liczby i kiedy poznasz cenę.

### c13 Karta treści i karta-scena

```css
.card{border-radius:var(--r);background:var(--carbon);border:1px solid var(--graphite);padding:24px}
.media{border-radius:var(--r);background:radial-gradient(120% 90% at 70% 30%,#1D1D21 0,#0E0E10 60%);min-height:220px;display:flex;align-items:flex-end;padding:28px;border:1px solid var(--graphite)}
```

Mała etykieta nad tytułem karty (`t-label c-ash`) jest opcjonalna. Nie dawaj jej w każdej karcie każdej sekcji: trzy jednakowe karty z etykietą nad tytułem to rozpoznawalny wzór strony generowanej przez AI.

### c14 Przypięty pasek

```css
.bar{position:fixed;top:12px;left:0;right:0;margin:0 auto;width:min(1200px,calc(100% - 2 * var(--gutter)));z-index:10;display:flex;align-items:center;justify-content:space-between;gap:16px;height:52px;padding:0 8px 0 20px;border-radius:var(--r);background:var(--glass);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur));border:1px solid var(--graphite)}
.bar .name{font:600 18px/1 var(--cond)}
.bar .t-label{color:var(--ash);margin-left:12px}
```

Pasek ma `position: fixed` i atrybut `hidden`, dopóki nagłówek kalkulatora i przyciski kroku są widoczne (IntersectionObserver). `sticky` w przepływie przesuwałby treść w chwili pojawienia się. Na ≤ 600 px chowaj nazwę kalkulatora, zostaje „Krok 2 z 4” i przycisk. Pola dostają `scroll-margin-top: 96px`, żeby pasek nie zasłaniał pola z błędem. Pasek nie może zasłaniać fokusu, komunikatu błędu ani ostatniego bloku treści. Sprawdź to w przewijaniu, nie na pojedynczym zrzucie.

### c15 Ekran „jedna myśl”

Kompozycja, nie osobny komponent: eyebrow `t-kicker c-gold` (odstęp 16 px), hasło `t-display-01` (odstęp 20 px), zdanie `t-body-lg c-ash` o szerokości do 34 em (odstęp 32 px), potem `btn-primary` i opcjonalnie `btn-secondary` z odstępem 12 px. Wszystko inne niżej, po przewinięciu. Eyebrow to zwykła fraza („Kalkulator kosztu transportu”), nie „KATEGORIA · PODKATEGORIA”.

### c16 Pas sekcji i linia urwania

Decyzja Rafała 2026-11-23 (wariant 3 z tablicy): ekran na samej czerni „ma mało koloru i mało się dzieje”. Co druga funkcja ekranu leży na pasie `--carbon`, a granicę pasa znaczy cienka ciemnozłota linia z zygzakiem, jak linia urwania na rysunku technicznym. Na wejściu pas niesie „Metoda obliczeń”, na wyniku tabelę rozbicia kosztu. Formularz pytań to jedna funkcja, więc nie ma pasa.

```html
<section class="band" aria-labelledby="jak-h">
  <div class="brk" aria-hidden="true"><svg width="18" height="20" viewBox="0 0 18 20" focusable="false"><polyline points="0,10 6,2 12,18 18,10" fill="none" stroke="currentColor" stroke-width="1.25"/></svg></div>
  <div class="wrap"> … treść funkcji … </div>
</section>
```

```css
.band{position:relative;background:var(--carbon);padding:88px 0 96px}
.band > .brk{position:absolute;top:-10px;left:0;right:0}   /* linia dokładnie na krawędzi pasa */
.band .card{background:var(--void)}
.brk{display:flex;align-items:center;height:20px;color:var(--gold-lo)}
.brk::before,.brk::after{content:"";flex:1;border-top:1px solid currentColor}
.brk svg{flex:none;display:block}
@media (max-width:900px){ .band{padding:64px 0 72px} }
```

Pas to sekcja pełnej szerokości z `.wrap` w środku. Nie rozciągaj `.wrap` przez `100vw`: `100vw` liczy też pasek przewijania i przesuwa stronę w bok. Linia jest tylko w `--gold-lo`, nigdy w pełnym `--gold` (konkurowałaby ze złotym przyciskiem). Jeden zygzak pośrodku, bez strzałek, numerów i podpisów przy linii.

### c17 Pole wyboru i pole tekstowe

```css
.chk{position:relative;display:flex;gap:12px;align-items:flex-start;cursor:pointer;font:400 16px/22px var(--sans);color:var(--bone)}
.chk input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.chk .box{flex:none;width:22px;height:22px;border-radius:var(--r-in);border:1px solid var(--graphite-2);background:var(--carbon);display:grid;place-items:center}
.chk input:checked + .box{background:var(--gold);border-color:var(--gold)}
.chk input:checked + .box::after{content:"";width:6px;height:11px;margin-top:-3px;border:solid var(--ink);border-width:0 2px 2px 0;transform:rotate(45deg)}
.chk input:focus-visible + .box{outline:2px solid var(--gold-hi);outline-offset:3px}
.chk input[aria-invalid="true"] + .box{border:2px solid var(--signal-red)}
.field label.chk{font:400 16px/22px var(--sans)}
```

Pole wyboru buduj jako `<label class="chk">` z `<input type="checkbox">`, pustym `<span class="box">` i treścią. Komunikat błędu (`.help.err`) i rozwijana klauzula stoją pod spodem z wcięciem 34 px. Pole tekstowe to `.inp` z samym `<input>` (`type="email"` / `"tel"`, `autocomplete`), bez jednostki i − / +. **Dane kontaktowe nie mają atrybutu `name`**: przeglądarka nie dopisze ich do adresu strony nawet bez JavaScriptu, a skrypt sprawdza je tylko w przeglądarce.
