# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kvízová hra v duchu Kahootu — „Kvíz bez hranic“, v jediném souboru HTML.

**Naživo:** https://chiuta.github.io/Undava/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Undava je kvízová hra: vytváříte vlastní kvízy a hrajete sami nebo s přáteli na jednom zařízení. Aplikace sama o sobě říká, že je „offline, zdarma, bez účtů, bez reklam, bez telemetrie“. Rozhraní je v 8 jazycích. Repozitář obsahuje také `index.php`, serverovou edici (úložiště v souborech, bez databáze SQL), popsanou v záhlaví souboru a v příručce přímo v aplikaci; stránka na GitHub Pages je statická edice `index.html`.

## Funkce

- **Hraní:** knihovna kvízů (s ukázkovými kvízy), vyhledávání a řazení (Výchozí, Název A–Z, Počet otázek), herní režimy **Sólo** a **Střídání** (více hráčů na jednom zařízení), míchání otázek a možností, přehled odpovědí na konci.
- **Osobní rekord** pro každý kvíz (režim Sólo): nejlepší výsledek se ukládá lokálně a zobrazuje se na kartě kvízu; na konci se objeví „Nový rekord!“, pokud jej překonáte, a tlačítko **Opakovat chyby** znovu zahraje jen otázky, které jste zodpověděli špatně (bez změny rekordu).
- **Tvorba:** editor kvízů s názvem a popisem, čtyři typy otázek — Výběr z možností (4 možnosti), Pravda / Nepravda, Volná odpověď (s přijatelnými variantami), Číselná (s tolerancí) —, Standardní nebo Dvojité bodování, čas na otázku, duplikace otázek.
- **Import / Export** kvízů jako soubory JSON („Exportovat“, „Uložit vše“, „Importovat“), tisk.
- **Kolo štěstí:** náhodný výběr ze jmen nebo možností (Roztočit, Zamíchat, Resetovat, možnost odebrat vítěze).
- Návod k použití přímo v aplikaci (Rychlý návod, Uživatelská příručka, Příručka správce).
- Nastavení: jazyk, zvuk.
- Synchronní živá hra, samostatný motiv a aktivity pro publikum jsou v příručce v aplikaci popsány jako součást serverové edice (`index.php`), nikoli statické stránky.
- Jazyky: rumunština, angličtina, francouzština, italština, španělština, portugalština, němčina, maďarština.
- **Režim prezentujícího (2.1.0):** tlačítko 📺 v herní liště (také v Nastavení a klávesa `P` během hry) zvětší otázku, odpovědi, časovač, výsledky, tabulku skóre a stupně vítězů pro projektor nebo televizi a požádá prohlížeč o celou obrazovku (pokud odmítne, uplatní se jen větší rozvržení). Volba se pamatuje. Je určen pro hostitelské zařízení hry, kde ostatní hráči sledují jednu obrazovku nebo své telefony (živá hra); zvětšení platí jen v oknech širokých alespoň 900 px.
- **Import z CSV (2.1.0):** „Importovat“ přijímá soubor `.csv` nebo vložený text CSV se **stejnými sloupci jako Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; oddělovač `,` `;` nebo tabulátor; uvozování podle RFC 4180; UTF-8 BOM je přijat), a také šablonu ke stažení. Rozpoznané typy: `unic` (výběr z možností), `adevarat-fals`, `scurt` (varianty oddělené znakem `|`) a `numeric` (sloupec `greșit1` je tolerance). Řádky jiných typů (více odpovědí, doplňování, řazení, přiřazování) a neúplné řádky se přeskočí a započítají se ve zprávě. Název souboru se stane názvem kvízu; platí obvyklé limity (100 otázek, délky textů). **Fabrica** umí také přímo exportovat JSON pro Undava („Kvíz pro Undava“), který stávající import JSON přečte; tato verze sama nečte soubor `.course.json` z Fabriky.
- **Import z Fabriky (2.2.0):** „Importovat“ přijímá také soubor Fabrica `.course.json` (nebo zálohu `.fabrica.fff.json`): otázky z lekcí a závěrečného testu se stanou jedním či více kvízy (po 100 otázkách). Převedeno: výběr jedné možnosti, pravda/nepravda, krátká odpověď, číselná (s tolerancí) a doplňování s **jednou** mezerou. **Přeskočeno a započítáno** (v Undavě bez ekvivalentu): výběr více možností, řazení, přiřazování dvojic, doplňování s více mezerami, otázky s texty delšími než 200 nebo odpověďmi delšími než 90 znaků, otázky s jednou správnou odpovědí bez nesprávné možnosti. Markdown (tučné písmo, odkazy, značky `{gl:}` / `{ev:}`) se převede na prostý text. Otestováno se souborem vygenerovaným kódem Fabriky 2.1.0 (`tests/fixtures/`); nové texty rozhraní jsou v 8 jazycích (FR/IT/ES/PT/DE/HU strojově přeložené, rodilými mluvčími nezkontrolované).
- **Ukázková banka v rumunštině (2.1.0):** další čtyři ukázkové kvízy („DEMO · RO“, 31 otázek: Rumunsko – zeměpis, Rumunsko – dějiny, rumunská literatura, věda a příroda) s vysvětlením u některých odpovědí. Existují **pouze v rumunštině** (v knihovně se u ostatních jazyků rozhraní zobrazí poznámka). **Otázky napsal AI asistent a neověřil je učitel ani redaktor: před vážným vzdělávacím použitím je ověřte.**
- **Oprava:** při hře průhledný kontejner tlačítka pro dary překrýval horní lištu a znemožňoval kliknutí myší na ✕ (ukončit); nyní přijímá kliknutí jen samotný odkaz na dary. (Na velmi úzkých obrazovkách se žluté tlačítko může stále objevit nad horní lištou.)
- **Beze změny:** serverová edice `index.php` je samostatná kopie (verze 1.0.1) a tyto funkce nezískává.

## Návod k použití

1. Otevřete stránku; jazyk zvolte v nastavení nebo přepínačem jazyků.
2. Stiskněte **Vytvořit kvíz**, zadejte název, stiskněte „Přidat otázku“, zvolte typ, napište odpovědi, zaškrtněte „Správně“ a stiskněte „Uložit kvíz“.
3. Stiskněte **Hrát**, zvolte kvíz a režim (**Sólo** nebo **Střídání**; v režimu Střídání přidejte hráče tlačítkem „+ Přidat hráče“), poté „Start“.
4. U otázek s možnostmi lze odpovídat kliknutím/klepnutím nebo z klávesnice: `1`–`4` nebo `Q`, `W`, `E`, `R`. U otázek s volnou/číselnou odpovědí píšete do pole „Odpověď…“.
5. Na konci uvidíte „Přehled“ se správnými odpověďmi.
6. **Exportovat** uloží kvíz do souboru JSON; „Uložit vše“ exportuje všechny; **Importovat** načte soubor JSON (z jednoho souboru se při importu přijme nejvýše 50 kvízů).
7. **Kolo**: napište jednu položku na řádek, stiskněte „Roztočit“.
8. Stiskněte **Návod** pro úplnou příručku.

## Soukromí a síť

- **Lokální úložiště:** `localStorage`, klíč `undava.quiz_v1` (vaše kvízy, jazyk, nastavení zvuku atd.), `undava.quiz_v1_spin` (položky Kola) a `undava.quiz_v1_best` (osobní rekordy). Pokud vymažete data webu, lokální kvízy se ztratí; použijte export do JSON.
- **Síť:** stránka nenačítá žádné skripty, písma ani obrázky z jiných webů (CSP: `default-src 'self'`, `connect-src 'self'`). Jediný `fetch` v kódu směřuje na `index.php?asset=manifest` na stejném webu, používá se při otevření „serverové edice“; na statickém hostingu, který PHP nespouští, tato kontrola selže a aplikace zobrazí instalační návod.
- Metaznačky Open Graph odkazují na obrázky na `chiuta.github.io` pro náhledy odkazů; čtou je platformy, které odkaz zobrazují, nikoli aplikace.
- Edice `index.php` (pokud ji hostujete) má vlastní server, heslo správce a soubor se zpětnou vazbou; není součástí statické stránky.
- Poznámka k edici `index.php`: **ukládá data na serveru** (kvízy, zpětnou vazbu návštěvníků v `data/feedback.txt`: volitelné jméno, hodnocení, zpráva, kvíz), takže slogan „bez telemetrie“ se vztahuje na to, co aplikace odesílá třetím stranám, nikoli na data, která přijímá váš server. Formulář zpětné vazby serverové edice zobrazuje (v 8 jazycích) upozornění na soukromí: data se uchovávají na serveru instance a správce je může číst, o smazání se žádá správce. Pokud serverovou edici hostujete veřejně, jste správcem údajů (GDPR): informujte návštěvníky, na žádost mažte (tlačítko pro smazání na obrazovce zpětné vazby nebo soubor `data/feedback.txt`) a zprávy neuchovávejte déle, než je nutné.
- **Instalace serverové edice (instalační klíč):** „první návštěvník se stane správcem“ již není možné. Vytvoření prvního hesla vyžaduje *instalační klíč*, který existuje jen na serveru: soubor `setup.key` vedle `index.php` (nebo `../undava-setup.key`, mimo kořen webu, bezpečnější) s alespoň 12 náhodnými znaky, nebo proměnnou prostředí `UNDAVA_SETUP_KEY`. Bez klíče je instalace odmítnuta; soubor `setup.key` v adresáři aplikace se po instalaci automaticky smaže. Klíč se zadává v okně „Nastavení správce“. Chybné pokusy jsou zpomalovány podle IP.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; statická edice funguje bez internetu. Serverová edice vyžaduje PHP 7.4+ a zapisovatelný adresář `data`, podle záhlaví souboru `index.php`.

## Licence

MIT — viz soubor LICENSE

## Ochranné známky

Kahoot! je ochranná známka svého držitele; Undava není s Kahootem! nijak spojena a název se používá pouze popisně („v duchu…“). Další zmíněné obchodní názvy patří jejich držitelům.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Undava („Kvíz bez hranic“) je kvízová hra ve stylu Kahootu v jediném souboru HTML: vytvářejte kvízy se čtyřmi typy otázek, hrajte Sólo nebo se střídáním, importujte/exportujte JSON a používejte náhodné kolo. Rozhraní v 8 jazycích. Kvízy se ukládají v localStorage; statická stránka nevytváří žádné požadavky na třetí strany. Samostatná serverová edice v PHP (`index.php`) v repozitáři přidává funkce, které vyžadují server.

## Audit

Audit: 2026-10-10 (2. kolo: 2026-10-11, instalační klíč pro prvního správce, poznámka o GDPR pro zpětnou vazbu, přístupné názvy ve formuláři zpětné vazby) — ověřeno v prohlížeči (žádné chyby JS, axe WCAG 2.1 AA na všech obrazovkách — domů, knihovna, editor, hra, kolo, návod, import, nastavení — 0 závažných/kritických problémů po opravě popisků editoru, kontrastu a obsahu návodu); `index.php` projde kontrolou `php -l` a stejné opravy jsou použity i v edici PHP.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27

- Import kurzů z Fabriky (`.course.json`, `.fabrica.fff.json`); číselné otázky s tolerancí se přenesou. Serverová edice `index.php` zůstává beze změny.

### 2.1.0 — 2026-10-27
- Režim prezentujícího (velký text a celá obrazovka; tlačítko, nastavení a klávesa `P`).
- Import z CSV se stejnými sloupci jako Fabrica, se šablonou; čtyři ukázkové kvízy v rumunštině (31 otázek, napsané AI, nezkontrolované).
- Oprava: kontejner tlačítka pro dary již neblokuje kliknutí na herní lištu.
- Texty v 8 jazycích (fr/it/es/pt/de/hu jsou automatické, rodilými mluvčími neověřené). Test: `tests/v21.test.mjs` (60 kontrol).

### 2.0.0 — 2026-10-26

- **Lokální živá hra bez serveru** (nový režim v nastavení hry): toto zařízení je hostitel a hráči se připojují ze svých telefonů pomocí QR/textového kódu (WebRTC, modul `p2p` ze sady). Hostitel zobrazuje otázku a žebříček; telefony zobrazují možnosti a výsledek každého hráče; bodování (rychlost + série) počítá hostitel. Funguje v téže síti, pro malé skupiny (~12); velké třídy nadále používají serverovou edici. IP adresy jsou mezi připojenými zařízeními viditelné.
- Oprava: v režimu „Pass & play“ se dvěma či více hráči již tabulka skóre neblokovala přechod na další otázku.

### 1.2.7 — 2026-10-23
- Robustnost: poškozené lokálně uložené kvízy (prázdné položky, bez otázek, špatné typy) se při spuštění ověřují stejnými pravidly jako při importu, místo aby rozbily knihovnu.

### 1.2.6 — 2026-10-23

- Klíče lokálního úložiště nyní používají předponu `undava.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se automaticky zachovají a staré zálohy `.fff.json` lze stále importovat.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Nativní okna confirm() (opuštění editoru s neuloženými změnami, smazání kvízu, ukončení hry) byla nahrazena přístupným dialogem v aktuálním jazyce.
- Právě jeden H1: tisková verze kvízu používá H2 se stejným vzhledem.
- Mobil: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Zálohování dat a označování (fff-kit).

- 1.0.1 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace
- **11. října 2026** (7. kolo) — `script-src` založený na hashi SHA-256 místo `'unsafe-inline'`; logo „Undava“ (Domů), odkazy „← zpět“ a přepínač zvuku lze nyní dosáhnout klávesou Tab a aktivovat klávesou Enter/Mezerník (dříve nebyly přístupné z klávesnice); Escape zavírá modální okna; otestováno (0 chyb/CSP, axe 0 porušení při 1280×800 a 360×740). `index.php` (serverová edice) nebyl upraven.
- **11. října 2026** — osobní rekordy pro každý kvíz v režimu Sólo, tlačítko „Opakovat chyby“ na konci (texty v 7 jazycích); otestováno v prohlížeči (0 chyb JS, axe-core 0 porušení při 1280×800 a 360×740).
- **11. října 2026** — kolo ověření: znovu ověřeno v prohlížeči (žádné chyby JS, axe-core 0 porušení při 1280×800 a 360×740, žádné horizontální přetékání); v `index.html` nebyly potřeba žádné změny kódu. Aplikace nemá číslo verze.
