# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një lojë kuizi në frymën e Kahoot — „Kuiz pa kufij“, në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/Undava/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Undava është një lojë kuizi: krijoni kuizet tuaja dhe luani vetëm ose me miq në të njëjtën pajisje. Aplikacioni e përshkruan veten si „offline, falas, pa llogari, pa reklama, pa telemetri“. Ndërfaqja është në 8 gjuhë. Depoja përmban edhe `index.php`, një botim për server (ruajtje në skedarë, pa bazë të dhënash SQL), i përshkruar në kokën e skedarit dhe në manualin brenda aplikacionit; faqja në GitHub Pages është botimi statik `index.html`.

## Veçoritë

- **Loja:** një bibliotekë kuizesh (me kuize demonstruese), kërkim dhe renditje (Parazgjedhja, Emri A–Z, Nr. i pyetjeve), mënyrat e lojës **Vetëm** dhe **Me radhë** (disa lojtarë në të njëjtën pajisje), përzierje e pyetjeve dhe e opsioneve, një rishikim i përgjigjeve në fund.
- **Rekordi personal** për çdo kuiz (mënyra Vetëm): rezultati më i mirë ruhet lokalisht dhe shfaqet në kartën e kuizit; në fund shfaqet „Rekord i ri!“ kur e kaloni, dhe butoni **Riprovo gabimet** rilën vetëm pyetjet që i keni gabuar (pa ndryshuar rekordin).
- **Krijimi:** një redaktues kuizesh me titull dhe përshkrim, katër lloje pyetjesh — Zgjedhje e shumëfishtë (4 opsione), E vërtetë / E gabuar, Përgjigje e lirë (me variante të pranuara), Numerike (me tolerancë) —, pikëzim Standard ose Dyfish, kohë për pyetje, dyfishim i pyetjeve.
- **Importim / Eksportim** i kuizeve si skedarë JSON („Eksporto“, „Ruaj të gjitha“, „Importo“), printim.
- **Rrota e fatit:** një zgjedhës i rastësishëm nga emra ose opsione (Rrotullo, Përziej, Rivendos, mundësia për të hequr fituesin).
- Udhëzues përdorimi brenda aplikacionit (Udhëzues i shpejtë, Manuali i përdoruesit, Manuali i administratorit).
- Cilësimet: gjuha, zëri.
- Loja e drejtpërdrejtë sinkrone, tema e pavarur dhe aktivitetet për publikun përshkruhen në manualin brenda aplikacionit si pjesë e botimit për server (`index.php`), jo e faqes statike.
- Gjuhët: rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht, hungarisht.
- **Mënyra e prezantuesit (2.1.0):** butoni 📺 në shiritin e lojës (gjithashtu te Cilësimet, dhe tasti `P` gjatë një loje) zmadhon pyetjen, përgjigjet, kohëmatësin, rezultatet, tabelën e pikëve dhe podiumin për një projektor ose televizor, dhe i kërkon shfletuesit ekran të plotë (nëse refuzon, zbatohet vetëm paraqitja më e madhe). Zgjedhja mbahet mend. Është menduar për pajisjen pritëse të një loje ku lojtarët e tjerë ndodhen para një ekrani ose në telefonat e tyre (lojë e drejtpërdrejtë); shkallëzimi zbatohet vetëm në dritare të gjera të paktën 900 px.
- **Importim nga CSV (2.1.0):** „Importo“ pranon një skedar `.csv` ose CSV të ngjitur, me **të njëjtat kolona si Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; ndarës `,` `;` ose tab; thonjëzim sipas RFC 4180; UTF-8 BOM pranohet), plus një shabllon për shkarkim. Llojet e njohura: `unic` (zgjedhje e shumëfishtë), `adevarat-fals`, `scurt` (variantet të ndara me `|`) dhe `numeric` (kolona `greșit1` është toleranca). Rreshtat e llojeve të tjera (shumë përgjigje, plotësim, renditje, përputhje) dhe rreshtat e paplotë anashkalohen dhe numërohen në mesazh. Emri i skedarit bëhet titulli i kuizit; zbatohen kufijtë e zakonshëm (100 pyetje, gjatësi tekstesh). **Fabrica** mund të eksportojë gjithashtu JSON drejtpërdrejt për Undava („Kuiz për Undava“), të cilin importimi ekzistues JSON e lexon; ky version nuk lexon vetë `.course.json` e Fabrica-s.
- **Importim nga Fabrica (2.2.0):** „Importo“ pranon gjithashtu një `.course.json` të Fabrica-s (ose kopje rezervë `.fabrica.fff.json`): pyetjet e mësimeve dhe të testit përfundimtar bëhen një ose më shumë kuize (nga 100 pyetje). Konvertohen: zgjedhje e vetme, e vërtetë/e gabuar, përgjigje e shkurtër, numerike (me tolerancë) dhe plotësim me **një** vend bosh. **Anashkalohen dhe numërohen** (pa ekuivalent në Undava): zgjedhje e shumëfishtë me disa përgjigje, renditje, përputhje çiftesh, plotësim me disa vende bosh, pyetje me tekste mbi 200 ose përgjigje mbi 90 karaktere, pyetje me zgjedhje të vetme pa asnjë opsion të gabuar. Markdown (të trasha, lidhje, shenjat `{gl:}` / `{ev:}`) sheshohet në tekst të thjeshtë. U testua me një skedar të gjeneruar nga kodi i Fabrica 2.1.0 (`tests/fixtures/`); tekstet e reja të ndërfaqes janë në 8 gjuhë (FR/IT/ES/PT/DE/HU të përkthyera automatikisht, të pashqyrtuara nga folës amtarë).
- **Banka demo në rumanisht (2.1.0):** katër kuize të tjera demonstruese („DEMO · RO“, 31 pyetje: Rumania - gjeografi, Rumania - histori, letërsia rumune, shkencë dhe natyrë) me shpjegime për disa përgjigje. Ekzistojnë **vetëm në rumanisht** (në bibliotekë shfaqet një shënim për gjuhët e tjera të ndërfaqes). **Pyetjet janë shkruar nga një asistent AI dhe nuk janë kontrolluar nga një mësues apo redaktor: verifikojini para përdorimit serioz arsimor.**
- **Korrigjim:** gjatë lojës, kontejneri transparent i butonit të dhurimit mbulonte shiritin e sipërm dhe e bënte ✕ (dil) të pakapshëm me maus; tani vetëm lidhja e dhurimit merr klikime. (Në ekrane shumë të ngushtë, butoni i verdhë mund të qëndrojë ende mbi shiritin e sipërm.)
- **Pa ndryshim:** botimi për server `index.php` është një kopje më vete (versioni 1.0.1) dhe nuk i merr këto veçori.

## Udhëzues përdorimi

1. Hapni faqen; zgjidhni gjuhën nga cilësimet ose nga ndërruesi i gjuhës.
2. Shtypni **Krijo kuiz**, jepini një titull, shtypni „Shto pyetje“, zgjidhni llojin, shkruani përgjigjet, shënoni „E saktë“ dhe shtypni „Ruaj kuizin“.
3. Shtypni **Luaj**, zgjidhni një kuiz dhe një mënyrë (**Vetëm** ose **Me radhë**; në mënyrën Me radhë shtoni lojtarët me „+ Shto lojtar“), pastaj „Fillo“.
4. Për pyetjet me opsione mund të përgjigjeni me klikim/prekje ose nga tastiera: `1`–`4` ose `Q`, `W`, `E`, `R`. Për pyetjet me përgjigje të lirë/numerike shkruani në fushën „Përgjigje…“.
5. Në fund mund të shihni „Rishikimin“ me përgjigjet e sakta.
6. **Eksporto** ruan një kuiz në një skedar JSON; „Ruaj të gjitha“ i eksporton të gjitha; **Importo** ngarkon një skedar JSON (nga një skedar pranohen në importim më së shumti 50 kuize).
7. **Rrota**: shkruani një element për rresht, shtypni „Rrotullo“.
8. Shtypni **Udhëzues** për manualin e plotë.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësi `undava.quiz_v1` (kuizet tuaja, gjuha, cilësimi i zërit etj.), `undava.quiz_v1_spin` (elementet e Rrotës) dhe `undava.quiz_v1_best` (rekordet personale). Nëse pastroni të dhënat e faqes, kuizet lokale humbasin; përdorni eksportin JSON.
- **Rrjeti:** faqja nuk ngarkon skripte, shkronja apo imazhe nga faqe të tjera (CSP: `default-src 'self'`, `connect-src 'self'`). I vetmi `fetch` në kod shkon te `index.php?asset=manifest` në të njëjtën faqe, i përdorur kur hapni „botimin për server“; në një host statik që nuk ekzekuton PHP ky kontroll dështon dhe aplikacioni shfaq një udhëzues instalimi.
- Meta-etiketat Open Graph tregojnë imazhe në `chiuta.github.io` për paraqitjet paraprake të lidhjeve; ato lexohen nga platformat që shfaqin lidhjen, jo nga aplikacioni.
- Botimi `index.php` (nëse e strehoni) ka serverin e vet, fjalëkalimin e administratorit dhe skedarin e komenteve; nuk është pjesë e faqes statike.
- Shënim për botimin `index.php`: ai **ruan të dhëna në server** (kuize, komente të vizitorëve në `data/feedback.txt`: emër opsional, vlerësim, mesazh, kuiz), prandaj parulla „pa telemetri“ vlen për atë që aplikacioni u dërgon palëve të treta, jo për të dhënat që merr serveri juaj. Formulari i komenteve të botimit për server shfaq (në 8 gjuhë) një njoftim privatësie: të dhënat ruhen në serverin e instancës dhe mund të lexohen nga administratori, ndërsa fshirja kërkohet nga administratori. Nëse e strehoni botimin për server publikisht, jeni operator i të dhënave (GDPR): informoni vizitorët, fshini sipas kërkesës (butoni i fshirjes në ekranin e komenteve ose skedari `data/feedback.txt`) dhe mos i mbani mesazhet më gjatë se sa është e nevojshme.
- **Instalimi i botimit për server (çelësi i instalimit):** „vizitori i parë bëhet administrator“ nuk është më i mundur. Krijimi i fjalëkalimit të parë kërkon një *çelës instalimi* që ekziston vetëm në server: një skedar `setup.key` pranë `index.php` (ose `../undava-setup.key`, jashtë rrënjës së ueb-it, më i sigurt) me të paktën 12 karaktere të rastësishme, ose ndryshoren e mjedisit `UNDAVA_SETUP_KEY`. Pa çelës, instalimi refuzohet; një `setup.key` në drejtorinë e aplikacionit fshihet automatikisht pas instalimit. Çelësi futet në dritaren „Konfigurimi i administratorit“. Përpjekjet e gabuara ngadalësohen sipas IP-së.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; botimi statik funksionon pa internet. Botimi për server kërkon PHP 7.4+ dhe një drejtori `data` të shkrueshme, sipas kokës së `index.php`.

## Licenca

MIT — shihni skedarin LICENSE

## Markat tregtare

Kahoot! është markë tregtare e mbajtësit të saj; Undava nuk është e lidhur me Kahoot! dhe emri përdoret vetëm përshkruese („në frymën e…“). Emrat e tjerë tregtarë të përmendur u përkasin mbajtësve të tyre.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Undava („Kuiz pa kufij“) është një lojë kuizi në stilin Kahoot në një skedar të vetëm HTML: krijoni kuize me katër lloje pyetjesh, luani Vetëm ose me radhë, importoni/eksportoni JSON dhe përdorni një rrotë të rastësishme. Ndërfaqe në 8 gjuhë. Kuizet ruhen në localStorage; faqja statike nuk bën kërkesa te palë të treta. Një botim i veçantë për server në PHP (`index.php`) në depo shton veçoritë që kërkojnë server.

## Auditimi

Auditimi: 2026-10-10 (raundi 2: 2026-10-11, çelësi i instalimit për administratorin fillestar, shënim GDPR për komentet, emra të aksesueshëm në formularin e komenteve) — verifikuar në shfletues (pa gabime JS, axe WCAG 2.1 AA në të gjitha ekranet — kryesorja, biblioteka, redaktuesi, loja, rrota, udhëzuesi, importimi, cilësimet — 0 probleme serioze/kritike pas rregullimit të etiketave të redaktuesit, kontrastit dhe tabelës së përmbajtjes së udhëzuesit); `index.php` kalon `php -l`, dhe të njëjtat rregullime janë zbatuar edhe në botimin PHP.

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27

- Importim i kurseve të Fabrica-s (`.course.json`, `.fabrica.fff.json`); pyetjet numerike me tolerancë kalojnë. Botimi për server `index.php` mbetet i pandryshuar.

### 2.1.0 — 2026-10-27
- Mënyra e prezantuesit (tekst i madh dhe ekran i plotë; buton, cilësim dhe tasti `P`).
- Importim nga CSV me të njëjtat kolona si Fabrica, me shabllon; katër kuize demonstruese në rumanisht (31 pyetje, të shkruara nga AI, të pashqyrtuara).
- Korrigjim: kontejneri i butonit të dhurimit nuk bllokon më klikimet në shiritin e lojës.
- Tekste në 8 gjuhë (fr/it/es/pt/de/hu janë automatike, të paverifikuara nga folës amtarë). Test: `tests/v21.test.mjs` (60 kontrolle).

### 2.0.0 — 2026-10-26

- **Lojë e drejtpërdrejtë lokale, pa server** (mënyrë e re në konfigurimin e lojës): kjo pajisje është pritësi dhe lojtarët bashkohen nga telefonat e tyre me një kod QR/tekst (WebRTC, moduli `p2p` i paketës). Pritësi shfaq pyetjen dhe renditjen; telefonat shfaqin opsionet dhe rezultatin e secilit lojtar; pikëzimi (shpejtësi + seri) llogaritet nga pritësi. Funksionon në të njëjtin rrjet, për grupe të vogla (~12); klasat e mëdha përdorin ende botimin për server. Adresat IP janë të dukshme mes pajisjeve të lidhura.
- Korrigjim: në „Pass & play“ me dy ose më shumë lojtarë, tabela e pikëve nuk e bllokonte më kalimin te pyetja tjetër.

### 1.2.7 — 2026-10-23
- Qëndrueshmëri: kuizet e ruajtura lokalisht që janë dëmtuar (zëra bosh, pa pyetje, lloje të gabuara) validohen në nisje me të njëjtat rregulla si në importim, në vend që ta prishin bibliotekën.

### 1.2.6 — 2026-10-23

- Çelësat e ruajtjes lokale përdorin tani parashtesën `undava.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht dhe kopjet e vjetra rezervë `.fff.json` mund të importohen ende.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.2 — 2026-10-22
- Kutitë natyrale confirm() (largimi nga redaktuesi me ndryshime të paruajtura, fshirja e një kuizi, braktisja e një loje) u zëvendësuan me një dialog të aksesueshëm në gjuhën aktuale.
- Saktësisht një H1: pamja e printimit të një kuizi përdor një H2 me të njëjtën pamje.
- Celular: asnjë tekst nën 12 px dhe objektiva prekjeje të paktën 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Kopjimi rezervë i të dhënave dhe etiketimi (fff-kit).

- 1.0.1 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- **11 tetor 2026** (raundi 7) — `script-src` me hash SHA-256 në vend të `'unsafe-inline'`; logoja „Undava“ (Kryefaqja), lidhjet „← kthehu“ dhe çelësi i zërit mund të arrihen tani me Tab dhe të aktivizohen me Enter/Space (më parë nuk ishin të aksesueshme me tastierë); Escape mbyll dritaret modale; testuar (0 gabime/CSP, axe 0 shkelje në 1280×800 dhe 360×740). `index.php` (botimi për server) nuk u modifikua.
- **11 tetor 2026** — rekordet personale për çdo kuiz në mënyrën Vetëm, butoni „Riprovo gabimet“ në fund (tekste në 7 gjuhë); testuar në shfletues (0 gabime JS, axe-core 0 shkelje në 1280×800 dhe 360×740).
- **11 tetor 2026** — raund verifikimi: u verifikua sërish në shfletues (pa gabime JS, axe-core 0 shkelje në 1280×800 dhe 360×740, pa tejmbushje horizontale); nuk u deshën ndryshime kodi në `index.html`. Aplikacioni nuk ka numër versioni.
