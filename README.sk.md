# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kvízová hra v duchu Kahootu — „Kvíz bez hraníc“, v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/Undava/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Undava je kvízová hra: vytvárate si vlastné kvízy a hráte sami alebo s priateľmi na tom istom zariadení. Aplikácia sa sama opisuje ako „offline, zadarmo, bez účtov, bez reklám, bez telemetrie“. Rozhranie je v 8 jazykoch. Repozitár obsahuje aj `index.php`, serverovú edíciu (ukladanie do súborov, bez SQL databázy), opísanú v hlavičke súboru a v príručke v aplikácii; stránka na GitHub Pages je statická edícia `index.html`.

## Funkcie

- **Hra:** knižnica kvízov (s ukážkovými kvízmi), vyhľadávanie a zoraďovanie (Predvolené, Názov A–Z, Počet otázok), herné režimy **Sólo** a **Striedavo** (viac hráčov na tom istom zariadení), miešanie otázok a možností, prehľad odpovedí na konci.
- **Osobný rekord** pre každý kvíz (režim Sólo): najlepšie skóre sa ukladá lokálne a zobrazuje sa na karte kvízu; na konci sa po jeho prekonaní zobrazí „Nový rekord!“ a tlačidlo **Opakovať chyby** znova prehrá iba otázky, na ktoré ste odpovedali nesprávne (bez zmeny rekordu).
- **Tvorba:** editor kvízov s názvom a popisom, štyri typy otázok — Výber z viacerých možností (4 možnosti), Pravda / Nepravda, Voľná odpoveď (s prijateľnými variantmi), Číselná (s toleranciou) —, Štandardné alebo Dvojnásobné bodovanie, čas na otázku, duplikovanie otázok.
- **Import / Export** kvízov ako súborov JSON („Exportovať“, „Uložiť všetko“, „Importovať“), tlač.
- **Koleso šťastia:** náhodný výber z mien alebo možností (Roztočiť, Zamiešať, Obnoviť, možnosť odstrániť víťaza).
- Návod na používanie v aplikácii (Rýchly sprievodca, Používateľská príručka, Príručka správcu).
- Nastavenia: jazyk, zvuk.
- Synchrónna živá hra, samostatná téma a aktivity pre publikum sú v príručke v aplikácii opísané ako súčasť serverovej edície (`index.php`), nie statickej stránky.
- Jazyky: rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina, nemčina, maďarčina.
- **Režim prezentujúceho (2.1.0):** tlačidlo 📺 v hernom paneli (aj v Nastaveniach a klávesom `P` počas hry) zväčší otázku, odpovede, časovač, výsledky, tabuľku skóre a pódium pre projektor alebo televízor a požiada prehliadač o celú obrazovku (ak odmietne, uplatní sa len väčšie rozloženie). Voľba sa zapamätá. Je určený pre zariadenie hostiteľa hry, pri ktorej sú ostatní hráči na jednej obrazovke alebo na svojich telefónoch (živá hra); zväčšenie sa uplatní iba v oknách širokých aspoň 900 px.
- **Import z CSV (2.1.0):** „Importovať“ prijíma súbor `.csv` alebo vložený CSV s **rovnakými stĺpcami ako Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; oddeľovač `,` `;` alebo tabulátor; úvodzovky podľa RFC 4180; UTF-8 BOM sa akceptuje) a šablónou na stiahnutie. Rozpoznané typy: `unic` (výber z viacerých možností), `adevarat-fals`, `scurt` (varianty oddelené `|`) a `numeric` (stĺpec `greșit1` je tolerancia). Riadky iných typov (viacnásobný výber, dopĺňanie, radenie, priraďovanie) a neúplné riadky sa preskočia a spočítajú v správe. Názov súboru sa stane názvom kvízu; platia obvyklé limity (100 otázok, dĺžky textov). **Fabrica** vie tiež exportovať JSON priamo pre Undava („Kvíz pre Undava“), ktorý existujúci import JSON načíta; táto verzia sama nečíta súbor `.course.json` aplikácie Fabrica.
- **Import z Fabrica (2.2.0):** „Importovať“ prijíma aj súbor Fabrica `.course.json` (alebo zálohu `.fabrica.fff.json`): otázky z lekcií a záverečného testu sa stanú jedným alebo viacerými kvízmi (po 100 otázok). Prevádza sa: výber jednej možnosti, pravda/nepravda, krátka odpoveď, číselná (s toleranciou) a dopĺňanie s **jednou** medzerou. **Preskočí sa a spočíta** (v Undava nemá ekvivalent): výber viacerých možností, radenie, priraďovanie párov, dopĺňanie s viacerými medzerami, otázky s textom nad 200 alebo odpoveďami nad 90 znakov, otázky s výberom jednej možnosti bez nesprávnej možnosti. Markdown (tučné písmo, odkazy, značky `{gl:}` / `{ev:}`) sa zjednoduší na obyčajný text. Otestované so súborom vygenerovaným kódom Fabrica 2.1.0 (`tests/fixtures/`); nové texty rozhrania sú v 8 jazykoch (FR/IT/ES/PT/DE/HU strojovo preložené, bez kontroly rodenými hovorcami).
- **Ukážková banka v rumunčine (2.1.0):** štyri ďalšie ukážkové kvízy („DEMO · RO“, 31 otázok: Rumunsko – geografia, Rumunsko – história, rumunská literatúra, veda a príroda) s vysvetleniami k niektorým odpovediam. Existujú **iba v rumunčine** (pri ostatných jazykoch rozhrania sa v knižnici zobrazí poznámka). **Otázky napísal asistent AI a neskontroloval ich učiteľ ani redaktor: pred vážnym vzdelávacím použitím ich overte.**
- **Oprava:** počas hry priehľadný kontajner tlačidla na darovanie zakrýval hornú lištu a znemožňoval klikanie myšou na ✕ (ukončiť); teraz kliknutia prijíma iba samotný odkaz na darovanie. (Na veľmi úzkych obrazovkách môže žlté tlačidlo stále ležať nad hornou lištou.)
- **Nezmenené:** serverová edícia `index.php` je samostatná kópia (verzia 1.0.1) a tieto funkcie nezíska.

## Používateľská príručka

1. Otvorte stránku; jazyk vyberte v nastaveniach alebo prepínačom jazyka.
2. Stlačte **Vytvoriť kvíz**, zadajte názov, stlačte „Pridať otázku“, vyberte typ, napíšte odpovede, zaškrtnite „Správne“ a stlačte „Uložiť kvíz“.
3. Stlačte **Hrať**, vyberte kvíz a režim (**Sólo** alebo **Striedavo**; v režime Striedavo pridajte hráčov tlačidlom „+ Pridať hráča“), potom „Spustiť“.
4. Na otázky s možnosťami môžete odpovedať kliknutím/ťuknutím alebo z klávesnice: `1`–`4` alebo `Q`, `W`, `E`, `R`. Pri otázkach s voľnou/číselnou odpoveďou píšete do poľa „Odpoveď…“.
5. Na konci uvidíte „Prehľad“ so správnymi odpoveďami.
6. **Exportovať** uloží kvíz do súboru JSON; „Uložiť všetko“ exportuje všetky; **Importovať** načíta súbor JSON (pri importe sa prijme najviac 50 kvízov z jedného súboru).
7. **Koleso**: napíšte jednu položku na riadok, stlačte „Roztočiť“.
8. Stlačte **Sprievodca** pre úplnú príručku.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúč `undava.quiz_v1` (vaše kvízy, jazyk, nastavenie zvuku atď.), `undava.quiz_v1_spin` (položky Kolesa) a `undava.quiz_v1_best` (osobné rekordy). Ak vymažete údaje stránky, lokálne kvízy sa stratia; použite export JSON.
- **Sieť:** stránka nenačítava skripty, písma ani obrázky z iných stránok (CSP: `default-src 'self'`, `connect-src 'self'`). Jediný `fetch` v kóde smeruje na `index.php?asset=manifest` na tej istej stránke a používa sa pri otvorení „serverovej edície“; na statickom hostingu, ktorý nespúšťa PHP, táto kontrola zlyhá a aplikácia zobrazí návod na inštaláciu.
- Meta značky Open Graph odkazujú na obrázky na `chiuta.github.io` pre náhľady odkazov; čítajú ich platformy, ktoré odkaz zobrazujú, nie aplikácia.
- Edícia `index.php` (ak ju hostujete) má vlastný server, heslo správcu a súbor so spätnou väzbou; nie je súčasťou statickej stránky.
- Poznámka k edícii `index.php`: **ukladá údaje na server** (kvízy, spätnú väzbu návštevníkov v `data/feedback.txt`: voliteľné meno, hodnotenie, správa, kvíz), takže slogan „bez telemetrie“ sa vzťahuje na to, čo aplikácia odosiela tretím stranám, nie na údaje, ktoré prijíma váš server. Formulár spätnej väzby serverovej edície zobrazuje (v 8 jazykoch) poznámku o súkromí: údaje sa uchovávajú na serveri inštancie a môže ich čítať správca; vymazanie sa žiada od správcu. Ak serverovú edíciu hostujete verejne, ste prevádzkovateľom údajov (GDPR): informujte návštevníkov, na požiadanie mažte (tlačidlo na vymazanie na obrazovke spätnej väzby alebo súbor `data/feedback.txt`) a neuchovávajte správy dlhšie, než je nevyhnutné.
- **Inštalácia serverovej edície (inštalačný kľúč):** „prvý návštevník sa stane správcom“ už nie je možné. Vytvorenie prvého hesla vyžaduje *inštalačný kľúč*, ktorý existuje iba na serveri: súbor `setup.key` vedľa `index.php` (alebo `../undava-setup.key`, mimo koreňového adresára webu, bezpečnejšie) s najmenej 12 náhodnými znakmi, alebo premennú prostredia `UNDAVA_SETUP_KEY`. Bez kľúča sa inštalácia odmietne; súbor `setup.key` v adresári aplikácie sa po inštalácii automaticky odstráni. Kľúč sa zadáva v okne „Inštalácia správcu“. Chybné pokusy sa spomaľujú podľa IP adresy.

## Lokálne spustenie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; statická edícia funguje bez internetu. Serverová edícia vyžaduje PHP 7.4+ a zapisovateľný adresár `data`, podľa hlavičky súboru `index.php`.

## Licencia

MIT — pozrite si súbor LICENSE

## Ochranné známky

Kahoot! je ochranná známka svojho držiteľa; Undava nie je s Kahoot! nijako prepojená a názov sa používa len opisne („v duchu…“). Ostatné uvedené obchodné názvy patria ich držiteľom.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Undava („Kvíz bez hraníc“) je kvízová hra v štýle Kahootu v jedinom súbore HTML: vytvárajte kvízy so štyrmi typmi otázok, hrajte Sólo alebo striedavo, importujte/exportujte JSON a používajte náhodné koleso. Rozhranie v 8 jazykoch. Kvízy sa ukladajú v localStorage; statická stránka nevytvára žiadne požiadavky na tretie strany. Samostatná serverová edícia v PHP (`index.php`) v repozitári pridáva funkcie, ktoré potrebujú server.

## Audit

Audit: 2026-10-10 (2. kolo: 2026-10-11, inštalačný kľúč pre počiatočného správcu, poznámka GDPR k spätnej väzbe, prístupné názvy vo formulári spätnej väzby) — overené v prehliadači (bez chýb JS, axe WCAG 2.1 AA na všetkých obrazovkách — domov, knižnica, editor, hra, koleso, sprievodca, import, nastavenia — 0 vážnych/kritických problémov po oprave označení editora, kontrastu a obsahu sprievodcu); `index.php` prechádza `php -l` a rovnaké opravy sú použité aj v edícii PHP.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27

- Import kurzov Fabrica (`.course.json`, `.fabrica.fff.json`); číselné otázky s toleranciou sa prenášajú. Serverová edícia `index.php` sa nezmenila.

### 2.1.0 — 2026-10-27
- Režim prezentujúceho (veľký text a celá obrazovka; tlačidlo, nastavenie a kláves `P`).
- Import z CSV s rovnakými stĺpcami ako Fabrica, so šablónou; štyri ukážkové kvízy v rumunčine (31 otázok, napísané AI, nekontrolované).
- Oprava: kontajner darovania už neblokuje kliknutia na herný panel.
- Texty v 8 jazykoch (fr/it/es/pt/de/hu sú automatické, bez overenia rodenými hovorcami). Test: `tests/v21.test.mjs` (60 kontrol).

### 2.0.0 — 2026-10-26

- **Lokálna živá hra bez servera** (nový režim v nastavení hry): toto zariadenie je hostiteľ a hráči sa pripájajú zo svojich telefónov pomocou QR/textového kódu (WebRTC, modul `p2p` súpravy). Hostiteľ zobrazuje otázku a poradie; telefóny zobrazujú možnosti a výsledok každého hráča; bodovanie (rýchlosť + séria) počíta hostiteľ. Funguje v tej istej sieti, pre malé skupiny (~12); veľké triedy naďalej používajú serverovú edíciu. IP adresy sú medzi pripojenými zariadeniami viditeľné.
- Oprava: v režime „Pass & play“ s dvoma alebo viac hráčmi tabuľka skóre už neblokovala prechod na ďalšiu otázku.

### 1.2.7 — 2026-10-23
- Robustnosť: poškodené lokálne uložené kvízy (záznamy null, bez otázok, nesprávne typy) sa pri spustení overujú rovnakými pravidlami ako pri importe, namiesto toho, aby pokazili knižnicu.

### 1.2.6 — 2026-10-23

- Kľúče lokálneho úložiska teraz používajú predponu `undava.` (`FFF.store.migrate` pri spustení, pred akýmkoľvek čítaním): existujúce údaje sa zachovajú automaticky a staré zálohy `.fff.json` je stále možné importovať.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Natívne okná confirm() (opustenie editora s neuloženými zmenami, vymazanie kvízu, ukončenie hry) boli nahradené prístupným dialógom v aktuálnom jazyku.
- Presne jeden H1: tlačový náhľad kvízu používa H2 s rovnakým vzhľadom.
- Mobil: žiadny text pod 12 px a dotykové plochy najmenej 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Zálohovanie údajov a označovanie (fff-kit).

- 1.0.1 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- **11. október 2026** (7. kolo) — `script-src` založený na hašoch SHA-256 namiesto `'unsafe-inline'`; logo „Undava“ (Domov), odkazy „← späť“ a prepínač zvuku sú teraz dostupné klávesom Tab a aktivovateľné klávesmi Enter/Space (predtým neboli dostupné z klávesnice); Escape zatvára modálne okná; otestované (0 chýb/CSP, axe 0 porušení pri 1280×800 a 360×740). `index.php` (serverová edícia) sa nemenil.
- **11. október 2026** — osobné rekordy pre každý kvíz v režime Sólo, tlačidlo „Opakovať chyby“ na konci (texty v 7 jazykoch); otestované v prehliadači (0 chýb JS, axe-core 0 porušení pri 1280×800 a 360×740).
- **11. október 2026** — overovacie kolo: znova overené v prehliadači (bez chýb JS, axe-core 0 porušení pri 1280×800 a 360×740, bez horizontálneho pretekania); v `index.html` neboli potrebné žiadne zmeny kódu. Aplikácia nemá číslo verzie.
