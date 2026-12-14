# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gra quizowa w duchu Kahoota — „Quiz bez granic”, w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/Undava/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Undava to gra quizowa: tworzysz własne quizy i grasz sam lub ze znajomymi na jednym urządzeniu. Aplikacja opisuje siebie jako „offline, darmową, bez kont, bez reklam, bez telemetrii”. Interfejs jest w 8 językach. Repozytorium zawiera także `index.php`, edycję serwerową (przechowywanie w plikach, bez bazy SQL), opisaną w nagłówku pliku i w podręczniku w aplikacji; strona na GitHub Pages to edycja statyczna `index.html`.

## Funkcje

- **Gra:** biblioteka quizów (z quizami demonstracyjnymi), wyszukiwanie i sortowanie (Domyślnie, Nazwa A–Z, Liczba pytań), tryby gry **Solo** i **Na zmianę** (kilku graczy na jednym urządzeniu), tasowanie pytań i opcji, przegląd odpowiedzi na końcu.
- **Rekord osobisty** dla każdego quizu (tryb Solo): najlepszy wynik jest zapisywany lokalnie i widoczny na karcie quizu; na końcu pojawia się „Nowy rekord!”, gdy go pobijesz, a przycisk **Powtórz błędy** odtwarza tylko pytania, na które odpowiedziano błędnie (bez zmiany rekordu).
- **Tworzenie:** edytor quizów z tytułem i opisem, cztery typy pytań — Wielokrotny wybór (4 opcje), Prawda / Fałsz, Odpowiedź otwarta (z akceptowanymi wariantami), Liczbowe (z tolerancją) —, punktacja Standardowa lub Podwójna, czas na pytanie, powielanie pytań.
- **Import / Eksport** quizów jako plików JSON („Eksportuj”, „Zapisz wszystko”, „Importuj”), drukowanie.
- **Koło fortuny:** losowy wybór z imion lub opcji (Zakręć, Pomieszaj, Resetuj, możliwość usunięcia zwycięzcy).
- Przewodnik użytkowania w aplikacji (Krótki przewodnik, Podręcznik użytkownika, Podręcznik administratora).
- Ustawienia: język, dźwięk.
- Synchroniczna gra na żywo, samodzielny motyw i aktywności dla publiczności są opisane w podręczniku w aplikacji jako należące do edycji serwerowej (`index.php`), a nie do strony statycznej.
- Języki: rumuński, angielski, francuski, włoski, hiszpański, portugalski, niemiecki, węgierski.
- **Tryb prezentera (2.1.0):** przycisk 📺 na pasku gry (także w Ustawieniach oraz klawisz `P` podczas gry) powiększa pytanie, odpowiedzi, licznik czasu, wyniki, tablicę wyników i podium na potrzeby projektora lub telewizora i prosi przeglądarkę o pełny ekran (jeśli odmówi, stosuje się tylko większy układ). Wybór jest zapamiętywany. Jest przeznaczony dla urządzenia gospodarza gry, w której pozostali gracze patrzą na jeden ekran lub na swoje telefony (gra na żywo); skalowanie działa tylko w oknach o szerokości co najmniej 900 px.
- **Import z CSV (2.1.0):** „Importuj” przyjmuje plik `.csv` lub wklejony tekst CSV z **tymi samymi kolumnami co Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; separator `,` `;` lub tabulator; cytowanie wg RFC 4180; akceptowany UTF-8 BOM), a także szablon do pobrania. Rozpoznawane typy: `unic` (wybór jednokrotny), `adevarat-fals`, `scurt` (warianty oddzielone znakiem `|`) i `numeric` (kolumna `greșit1` to tolerancja). Wiersze innych typów (wielokrotny wybór, uzupełnianie, porządkowanie, dopasowywanie) oraz niekompletne wiersze są pomijane i liczone w komunikacie. Nazwa pliku staje się tytułem quizu; obowiązują zwykłe limity (100 pytań, długości tekstów). **Fabrica** potrafi także eksportować JSON bezpośrednio dla Undavy („Quiz dla Undavy”), który istniejący import JSON odczytuje; ta wersja sama nie czyta pliku `.course.json` z Fabriki.
- **Import z Fabriki (2.2.0):** „Importuj” przyjmuje także plik Fabrica `.course.json` (lub kopię zapasową `.fabrica.fff.json`): pytania z lekcji i testu końcowego stają się jednym lub kilkoma quizami (po 100 pytań). Przekonwertowane: jednokrotny wybór, prawda/fałsz, odpowiedź krótka, liczbowe (z tolerancją) i uzupełnianie z **jedną** luką. **Pominięte i policzone** (brak odpowiednika w Undavie): wielokrotny wybór, porządkowanie, dopasowywanie par, uzupełnianie z kilkoma lukami, pytania z tekstami dłuższymi niż 200 lub odpowiedziami dłuższymi niż 90 znaków, pytania jednokrotnego wyboru bez błędnej opcji. Markdown (pogrubienie, odnośniki, znaczniki `{gl:}` / `{ev:}`) jest spłaszczany do zwykłego tekstu. Przetestowano na pliku wygenerowanym kodem Fabriki 2.1.0 (`tests/fixtures/`); nowe teksty interfejsu są w 8 językach (FR/IT/ES/PT/DE/HU przetłumaczone maszynowo, niesprawdzone przez native speakerów).
- **Bank demo po rumuńsku (2.1.0):** jeszcze cztery quizy demonstracyjne („DEMO · RO”, 31 pytań: Rumunia – geografia, Rumunia – historia, literatura rumuńska, nauka i przyroda) z wyjaśnieniami do niektórych odpowiedzi. Istnieją **tylko po rumuńsku** (w bibliotece dla pozostałych języków interfejsu pojawia się uwaga). **Pytania napisał asystent AI i nie sprawdził ich nauczyciel ani redaktor: zweryfikuj je przed poważnym użyciem edukacyjnym.**
- **Poprawka:** podczas gry przezroczysty kontener przycisku darowizn zasłaniał górny pasek i uniemożliwiał kliknięcie myszą ✕ (zakończ); teraz kliknięcia przyjmuje tylko sam odnośnik darowizny. (Na bardzo wąskich ekranach żółty przycisk może nadal znajdować się nad górnym paskiem.)
- **Bez zmian:** edycja serwerowa `index.php` jest osobną kopią (wersja 1.0.1) i nie otrzymuje tych funkcji.

## Przewodnik użytkownika

1. Otwórz stronę; wybierz język w ustawieniach lub przełącznikiem języka.
2. Naciśnij **Utwórz quiz**, nadaj mu tytuł, naciśnij „Dodaj pytanie”, wybierz typ, wpisz odpowiedzi, zaznacz „Poprawna” i naciśnij „Zapisz quiz”.
3. Naciśnij **Graj**, wybierz quiz i tryb (**Solo** lub **Na zmianę**; w trybie Na zmianę dodaj graczy przyciskiem „+ Dodaj gracza”), potem „Start”.
4. Na pytania z opcjami można odpowiadać kliknięciem/dotknięciem lub z klawiatury: `1`–`4` albo `Q`, `W`, `E`, `R`. W pytaniach z odpowiedzią otwartą/liczbową wpisujesz w polu „Odpowiedź…”.
5. Na końcu zobaczysz „Przegląd” z poprawnymi odpowiedziami.
6. **Eksportuj** zapisuje quiz do pliku JSON; „Zapisz wszystko” eksportuje wszystkie; **Importuj** wczytuje plik JSON (z jednego pliku przy imporcie przyjmowanych jest najwyżej 50 quizów).
7. **Koło**: wpisz jedną pozycję w wierszu, naciśnij „Zakręć”.
8. Naciśnij **Przewodnik**, aby zobaczyć pełny podręcznik.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucz `undava.quiz_v1` (twoje quizy, język, ustawienie dźwięku itd.), `undava.quiz_v1_spin` (pozycje Koła) i `undava.quiz_v1_best` (rekordy osobiste). Jeśli wyczyścisz dane witryny, lokalne quizy zostaną utracone; używaj eksportu JSON.
- **Sieć:** strona nie ładuje skryptów, czcionek ani obrazów z innych witryn (CSP: `default-src 'self'`, `connect-src 'self'`). Jedyny `fetch` w kodzie trafia do `index.php?asset=manifest` w tej samej witrynie i jest używany po otwarciu „edycji serwerowej”; na hostingu statycznym, który nie uruchamia PHP, to sprawdzenie kończy się niepowodzeniem, a aplikacja pokazuje przewodnik instalacji.
- Metaznaczniki Open Graph wskazują obrazy na `chiuta.github.io` na potrzeby podglądów linków; czytają je platformy wyświetlające odnośnik, a nie aplikacja.
- Edycja `index.php` (jeśli ją hostujesz) ma własny serwer, hasło administratora i plik opinii; nie jest częścią strony statycznej.
- Uwaga o edycji `index.php`: **przechowuje dane na serwerze** (quizy, opinie odwiedzających w `data/feedback.txt`: opcjonalne imię, ocena, wiadomość, quiz), więc slogan „bez telemetrii” dotyczy tego, co aplikacja wysyła osobom trzecim, a nie danych, które odbiera twój serwer. Formularz opinii edycji serwerowej pokazuje (w 8 językach) informację o prywatności: dane są przechowywane na serwerze instancji i może je czytać administrator, a o usunięcie prosi się administratora. Jeśli hostujesz edycję serwerową publicznie, jesteś administratorem danych (RODO): informuj odwiedzających, usuwaj na żądanie (przycisk usuwania na ekranie opinii lub plik `data/feedback.txt`) i nie przechowuj wiadomości dłużej, niż to konieczne.
- **Instalacja edycji serwerowej (klucz instalacyjny):** „pierwszy odwiedzający zostaje administratorem” nie jest już możliwe. Utworzenie pierwszego hasła wymaga *klucza instalacyjnego*, który istnieje tylko na serwerze: pliku `setup.key` obok `index.php` (lub `../undava-setup.key`, poza katalogiem głównym witryny, bezpieczniej) z co najmniej 12 losowymi znakami albo zmiennej środowiskowej `UNDAVA_SETUP_KEY`. Bez klucza instalacja jest odrzucana; plik `setup.key` w katalogu aplikacji jest po instalacji automatycznie usuwany. Klucz wpisuje się w oknie „Konfiguracja administratora”. Błędne próby są spowalniane według IP.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; edycja statyczna działa bez internetu. Edycja serwerowa wymaga PHP 7.4+ i zapisywalnego katalogu `data`, zgodnie z nagłówkiem `index.php`.

## Licencja

MIT — zobacz plik LICENSE

## Znaki towarowe

Kahoot! jest znakiem towarowym swojego właściciela; Undava nie jest związana z Kahoot!, a nazwa jest używana wyłącznie opisowo („w duchu…”). Inne wymienione nazwy handlowe należą do ich właścicieli.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Undava („Quiz bez granic”) to gra quizowa w stylu Kahoota w jednym pliku HTML: twórz quizy z czterema typami pytań, graj Solo lub na zmianę, importuj/eksportuj JSON i korzystaj z losowego koła. Interfejs w 8 językach. Quizy są przechowywane w localStorage; strona statyczna nie wysyła żądań do podmiotów trzecich. Osobna edycja serwerowa w PHP (`index.php`) w repozytorium dodaje funkcje wymagające serwera.

## Audyt

Audyt: 2026-10-10 (runda 2: 2026-10-11, klucz instalacyjny dla pierwszego administratora, uwaga o RODO dla opinii, dostępne nazwy w formularzu opinii) — zweryfikowano w przeglądarce (brak błędów JS, axe WCAG 2.1 AA na wszystkich ekranach — strona główna, biblioteka, edytor, gra, koło, przewodnik, import, ustawienia — 0 poważnych/krytycznych problemów po poprawieniu etykiet edytora, kontrastu i spisu treści przewodnika); `index.php` przechodzi `php -l`, a te same poprawki zastosowano także w edycji PHP.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27

- Import kursów z Fabriki (`.course.json`, `.fabrica.fff.json`); pytania liczbowe z tolerancją są przenoszone. Edycja serwerowa `index.php` bez zmian.

### 2.1.0 — 2026-10-27
- Tryb prezentera (duży tekst i pełny ekran; przycisk, ustawienie i klawisz `P`).
- Import z CSV z tymi samymi kolumnami co Fabrica, z szablonem; cztery quizy demonstracyjne po rumuńsku (31 pytań, napisane przez AI, niesprawdzone).
- Poprawka: kontener przycisku darowizn nie blokuje już kliknięć na pasku gry.
- Teksty w 8 językach (fr/it/es/pt/de/hu są automatyczne, niezweryfikowane przez native speakerów). Test: `tests/v21.test.mjs` (60 sprawdzeń).

### 2.0.0 — 2026-10-26

- **Lokalna gra na żywo, bez serwera** (nowy tryb w ustawieniach gry): to urządzenie jest gospodarzem, a gracze dołączają z telefonów za pomocą kodu QR/tekstowego (WebRTC, moduł `p2p` z zestawu). Gospodarz wyświetla pytanie i ranking; telefony pokazują opcje i wynik każdego gracza; punktację (szybkość + seria) oblicza gospodarz. Działa w tej samej sieci, dla małych grup (~12); duże klasy nadal korzystają z edycji serwerowej. Adresy IP są widoczne między połączonymi urządzeniami.
- Poprawka: w trybie „Pass & play” z dwoma lub więcej graczami tablica wyników nie blokowała już przejścia do następnego pytania.

### 1.2.7 — 2026-10-23
- Odporność: uszkodzone lokalnie zapisane quizy (puste wpisy, brak pytań, błędne typy) są przy starcie weryfikowane tymi samymi regułami co przy imporcie, zamiast psuć bibliotekę.

### 1.2.6 — 2026-10-23

- Klucze pamięci lokalnej używają teraz prefiksu `undava.` (`FFF.store.migrate` przy starcie, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie `.fff.json` nadal można importować.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.2 — 2026-10-22
- Natywne okna confirm() (opuszczenie edytora z niezapisanymi zmianami, usunięcie quizu, zakończenie gry) zastąpiono dostępnym oknem dialogowym w bieżącym języku.
- Dokładnie jeden H1: widok wydruku quizu używa H2 o tym samym wyglądzie.
- Urządzenia mobilne: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Kopia zapasowa danych i oznaczanie (fff-kit).

- 1.0.1 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji
- **11 października 2026** (runda 7) — `script-src` oparty na skrócie SHA-256 zamiast `'unsafe-inline'`; logo „Undava” (Strona główna), odnośniki „← wstecz” i przełącznik dźwięku są teraz dostępne klawiszem Tab i aktywowane Enterem/Spacją (wcześniej nie były dostępne z klawiatury); Escape zamyka okna modalne; przetestowano (0 błędów/CSP, axe 0 naruszeń przy 1280×800 i 360×740). `index.php` (edycja serwerowa) nie został zmodyfikowany.
- **11 października 2026** — rekordy osobiste dla każdego quizu w trybie Solo, przycisk „Powtórz błędy” na końcu (teksty w 7 językach); przetestowano w przeglądarce (0 błędów JS, axe-core 0 naruszeń przy 1280×800 i 360×740).
- **11 października 2026** — runda weryfikacyjna: ponownie zweryfikowano w przeglądarce (brak błędów JS, axe-core 0 naruszeń przy 1280×800 i 360×740, brak przewijania poziomego); w `index.html` nie były potrzebne żadne zmiany kodu. Aplikacja nie ma numeru wersji.
