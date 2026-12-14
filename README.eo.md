# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kvizludo laŭ la spirito de Kahoot — "Quiz without Borders" (Kvizo sen limoj), en unu sola HTML-dosiero.

**Rekte:** https://chiuta.github.io/Undava/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Undava estas kvizludo: vi kreas viajn proprajn kvizojn kaj ludas sole aŭ kun amikoj sur la sama aparato. La aplikaĵo mem priskribas sin kiel "senrete, senpage, sen kontoj, sen reklamoj, sen telemetrio". La interfaco ekzistas en 8 lingvoj. La deponejo enhavas ankaŭ `index.php`, servilan eldonon (dosierbazita konservado, sen SQL-datumbazo), priskribitan en la kapo de la dosiero kaj en la manlibro ene de la aplikaĵo; la paĝo en GitHub Pages estas la statika eldono `index.html`.

## Funkcioj

- **Ludi:** kvizbiblioteko (kun demonstraciaj kvizoj), serĉo kaj ordigo (Implicite, Nomo A-Z, Nombro de demandoj), ludreĝimoj **Sola** kaj **Laŭvice** (pluraj ludantoj sur la sama aparato), miksado de demandoj kaj opcioj, revizio de la respondoj fine.
- **Persona rekordo** por ĉiu kvizo (reĝimo Sola): la plej bona poentaro estas konservata loke kaj aperas sur la kvizkarto; fine aperas "Nova rekordo!" kiam vi superas ĝin, kaj la butono **Reprovi erarojn** reludas nur la demandojn, kiujn vi malĝuste respondis (sen ŝanĝi la rekordon).
- **Krei:** kviz-redaktilo kun titolo kaj priskribo, kvar demandospecoj — Plurelekta (4 opcioj), Vera / Malvera, Libera respondo (kun akceptitaj variantoj), Nombra (kun tolero) —, Norma aŭ Duobla poentado, tempo por demando, duplikato de demandoj.
- **Importi / Eksporti** kvizojn kiel JSON-dosierojn ("Eksporti", "Konservi ĉion", "Importi"), presado.
- **Hazardrado:** hazarda elektilo el nomoj aŭ opcioj (Turni, Miksi, Restarigi, la eblo forigi la gajninton).
- Uzgvidilo ene de la aplikaĵo (Rapida gvidilo, Uzantomanlibro, Administrantomanlibro).
- Agordoj: lingvo, sono.
- La sinkronaj vivaj ludoj, la memstara etoso kaj la spektantaj agadoj estas priskribitaj en la manlibro ene de la aplikaĵo kiel apartenantaj al la servila eldono (`index.php`), ne al la statika paĝo.
- Lingvoj: la rumana, la angla, la franca, la itala, la hispana, la portugala, la germana, la hungara.
- **Prezenta reĝimo (2.1.0):** la butono 📺 en la ludstrio (ankaŭ en Agordoj, kaj la klavo `P` dum ludo) pligrandigas la demandon, respondojn, tempigilon, rezultojn, poentotabulon kaj podion por projekciilo aŭ televidilo, kaj petas de la retumilo plenekranan reĝimon (se ĝi rifuzas, validas nur la pli granda aranĝo). La elekto estas memorata. Ĝi estas destinita por la gastiga aparato de ludo kun la aliaj ludantoj sur unu ekrano aŭ sur iliaj telefonoj (viva ludo); la skalo validas nur en fenestroj larĝaj almenaŭ 900 px.
- **Importo el CSV (2.1.0):** "Importi" akceptas dosieron `.csv` aŭ algluitan CSV, kun la **samaj kolumnoj kiel Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; disigilo `,` `;` aŭ tabo; citado laŭ RFC 4180; UTF-8 BOM akceptata), plus elŝutebla ŝablono. Rekonataj specoj: `unic` (plurelekta), `adevarat-fals`, `scurt` (variantoj disigitaj per `|`) kaj `numeric` (la kolumno `greșit1` estas la tolero). Vicoj de aliaj specoj (multi, plenigo, ordigo, parigo) kaj nekompletaj vicoj estas preterlasataj kaj kalkulataj en la mesaĝo. La dosiernomo fariĝas la kviztitolo; validas la kutimaj limoj (100 demandoj, tekstolongoj). **Fabrica** povas ankaŭ rekte eksporti JSON por Undava ("Quiz for Undava"), kiun la ekzistanta JSON-importo legas; ĉi tiu versio mem ne legas la `.course.json` de Fabrica.
- **Importo el Fabrica (2.2.0):** "Importi" akceptas ankaŭ Fabrica-n `.course.json` (aŭ rezervkopion `.fabrica.fff.json`): demandoj de lecionoj kaj de la fina testo fariĝas unu aŭ pluraj kvizoj (po 100 demandoj). Konvertitaj: unuelekta, vera/malvera, mallonga respondo, nombra (kun tolero) kaj plenigo kun **unu sola** malplenaĵo. **Preterlasitaj kaj kalkulitaj** (sen ekvivalento en Undava): plurelekta, ordigo, parigo, plenigo kun pluraj malplenaĵoj, demandoj kun tekstoj pli ol 200 aŭ respondoj pli ol 90 signoj, unuelektaj demandoj sen malĝusta opcio. Markdown (grasa, ligiloj, markoj `{gl:}` / `{ev:}`) estas platigita al simpla teksto. Provita per dosiero generita de la kodo de Fabrica 2.1.0 (`tests/fixtures/`); la novaj interfacaj tekstoj ekzistas en 8 lingvoj (FR/IT/ES/PT/DE/HU maŝine tradukitaj, ne reviziitaj de denaskaj parolantoj).
- **Demonstracia banko en la rumana (2.1.0):** kvar pliaj demonstraciaj kvizoj ("DEMO · RO", 31 demandoj: Rumanio - geografio, Rumanio - historio, rumana literaturo, scienco kaj naturo) kun klarigoj por kelkaj respondoj. Ili ekzistas **nur en la rumana** (en la biblioteko aperas noto por la aliaj interfacaj lingvoj). **La demandoj estis verkitaj de AI-asistanto kaj ne estis kontrolitaj de instruisto aŭ redaktoro: kontrolu ilin antaŭ serioza eduka uzo.**
- **Korekto:** dum ludo, la travidebla ujo de la donacbutono kovris la supran breton kaj malebligis klaki ✕ (forlasi) per la muso; nun nur la donaca ligilo mem ricevas klakojn. (Sur tre mallarĝaj ekranoj la flava butono ankoraŭ povas troviĝi super la supra breto.)
- **Ne ŝanĝita:** la servila eldono `index.php` estas aparta kopio (versio 1.0.1) kaj ne ricevas ĉi tiujn funkciojn.

## Uzgvidilo

1. Malfermu la paĝon; elektu la lingvon el la agordoj aŭ el la lingvokomutilo.
2. Premu **Krei kvizon**, donu al ĝi titolon, premu "Aldoni demandon", elektu la specon, skribu la respondojn, marku "Ĝusta" kaj premu "Konservi kvizon".
3. Premu **Ludi**, elektu kvizon kaj reĝimon (**Sola** aŭ **Laŭvice**; en reĝimo Laŭvice aldonu la ludantojn per "+ Aldoni ludanton"), poste "Komenci".
4. Por demandoj kun opcioj vi povas respondi per klako/tuŝo aŭ per la klavaro: `1`–`4` aŭ `Q`, `W`, `E`, `R`. Por demandoj kun libera/nombra respondo vi tajpas en la kampo "Respondo…".
5. Fine vi povas vidi la "Revizion" kun la ĝustaj respondoj.
6. **Eksporti** konservas kvizon en JSON-dosieron; "Konservi ĉion" eksportas ĉiujn; **Importi** ŝargas JSON-dosieron (el unu dosiero oni akceptas je importo maksimume 50 kvizojn).
7. **Rado**: skribu unu eron po linio, premu "Turni".
8. Premu **Gvidilo** por la plena manlibro.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosilo `undava.quiz_v1` (viaj kvizoj, lingvo, sona agordo ktp.), `undava.quiz_v1_spin` (la eroj de la Rado) kaj `undava.quiz_v1_best` (personaj rekordoj). Se vi viŝas la retejajn datumojn, la lokaj kvizoj perdiĝas; uzu la JSON-eksporton.
- **Reto:** la paĝo ŝargas neniujn skriptojn, tiparojn aŭ bildojn el aliaj retejoj (CSP: `default-src 'self'`, `connect-src 'self'`). La sola `fetch` en la kodo iras al `index.php?asset=manifest` en la sama retejo, uzata kiam vi malfermas la "servilan eldonon"; sur statika gastigo, kiu ne rulas PHP, ĉi tiu kontrolo malsukcesas kaj la aplikaĵo montras instalgvidilon.
- La metaetikedoj Open Graph montras al bildoj en `chiuta.github.io` por ligilaj antaŭvidoj; ilin legas la platformoj, kiuj montras la ligilon, ne la aplikaĵo.
- La eldono `index.php` (se vi gastigas ĝin) havas propran servilon, administrantan pasvorton kaj retrodonan dosieron; ĝi ne estas parto de la statika paĝo.
- Noto pri la eldono `index.php`: ĝi **konservas datumojn en la servilo** (kvizoj, vizitantaj opinioj en `data/feedback.txt`: nedeviga nomo, takso, mesaĝo, kvizo), do la slogano "sen telemetrio" validas por tio, kion la aplikaĵo sendas al triaj, ne por la datumoj, kiujn via servilo ricevas. La retrodona formularo de la servila eldono montras (en la 8 lingvoj) privatecan noton: la datumoj estas konservataj en la servilo de la instanco kaj povas esti legataj de la administranto, kaj forigo estas petata de la administranto. Se vi publike gastigas la servilan eldonon, vi estas la datumoperatoro (GDPR): informu la vizitantojn, forigu laŭ peto (la forigbutono en la retrodona ekrano aŭ la dosiero `data/feedback.txt`) kaj ne konservu mesaĝojn pli longe ol necese.
- **Instalado de la servila eldono (agorda ŝlosilo):** "la unua vizitanto fariĝas administranto" ne plu eblas. Kreo de la unua pasvorto postulas *agordan ŝlosilon* (setup key), kiu ekzistas nur en la servilo: dosiero `setup.key` apud `index.php` (aŭ `../undava-setup.key`, ekster la retradiko, pli sekure) kun almenaŭ 12 hazardaj signoj, aŭ la medivariablo `UNDAVA_SETUP_KEY`. Sen ŝlosilo la agordo estas rifuzata; `setup.key` en la aplikaĵa dosierujo estas aŭtomate forigata post la agordo. La ŝlosilo estas enigata en la fenestro "Agordo de administranto". Malĝustaj provoj estas malrapidigataj laŭ IP.

## Ruli loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; la statika eldono funkcias sen interreto. La servila eldono postulas PHP 7.4+ kaj skribeblan dosierujon `data`, laŭ la kapo de `index.php`.

## Licenco

MIT — vidu la dosieron LICENSE

## Varmarkoj

Kahoot! estas varmarko de ĝia posedanto; Undava ne estas ligita kun Kahoot! kaj la nomo estas uzata nur priskribe ("laŭ la spirito de…"). Aliaj menciitaj komercaj nomoj apartenas al siaj posedantoj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Undava ("Kvizo sen limoj") estas kvizludo laŭ Kahoot en unu HTML-dosiero: kreu kvizojn per kvar demandospecoj, ludu Sole aŭ pasante la aparaton, importu/eksportu JSON kaj uzu hazardan radon. Interfaco en 8 lingvoj. La kvizoj estas konservataj en localStorage; la statika paĝo faras neniujn petojn al triaj. Aparta PHP-servila eldono (`index.php`) en la deponejo aldonas la funkciojn, kiuj bezonas servilon.

## Revizio

Revizio: 2026-10-10 (dua rondo: 2026-10-11, agorda ŝlosilo por la unua administranto, GDPR-noto por retrodonoj, alirebla nomado en la retrodona formularo) — kontrolita en la retumilo (neniuj JS-eraroj, axe WCAG 2.1 AA sur ĉiuj ekranoj — hejmo, biblioteko, redaktilo, ludo, rado, gvidilo, importo, agordoj — 0 seriozaj/kritikaj problemoj post la korekto de la etikedoj de la redaktilo, la kontrasto kaj la enhavtabelo de la gvidilo); `index.php` trapasas `php -l`, kaj la samaj korektoj estas aplikitaj ankaŭ en la PHP-eldono.

## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27

- Importo de Fabrica-kursoj (`.course.json`, `.fabrica.fff.json`); nombraj demandoj kun tolero transiras. La servila eldono `index.php` estas neŝanĝita.

### 2.1.0 — 2026-10-27
- Prezenta reĝimo (granda teksto kaj plena ekrano; butono, agordo kaj klavo `P`).
- Importo el CSV kun la samaj kolumnoj kiel Fabrica, kun ŝablono; kvar demonstraciaj kvizoj en la rumana (31 demandoj, verkitaj de AI, nereviziitaj).
- Korekto: la donaca ujo ne plu blokas klakojn sur la ludstrio.
- Tekstoj en 8 lingvoj (fr/it/es/pt/de/hu estas aŭtomataj, ne verigitaj de denaskaj parolantoj). Testo: `tests/v21.test.mjs` (60 kontroloj).

### 2.0.0 — 2026-10-26

- **Loka viva ludo, sen servilo** (nova reĝimo en la ludagordo): ĉi tiu aparato estas la gastiganto kaj la ludantoj aliĝas de siaj telefonoj per QR/teksta kodo (WebRTC, la modulo `p2p` de la kit). La gastiganto montras la demandon kaj la klasifikon; la telefonoj montras la elektojn kaj la rezulton de ĉiu ludanto; la poentado (rapido + serio) estas kalkulata de la gastiganto. Funkcias en la sama reto, por malgrandaj grupoj (~12); grandaj klasoj ankoraŭ uzas la servilan eldonon. IP-adresoj estas videblaj inter konektitaj aparatoj.
- Korekto: en "Pass & play" kun du aŭ pli da ludantoj, la poentotabulo ne plu blokis la transiron al la sekva demando.

### 1.2.7 — 2026-10-23
- Fortikeco: difektitaj loke konservitaj kvizoj (nulaj eroj, sen demandoj, malĝustaj specoj) estas validigataj ĉe la starto laŭ la samaj reguloj kiel je importo, anstataŭ rompi la bibliotekon.

### 1.2.6 — 2026-10-23

- La lokaj konservaj ŝlosiloj nun uzas la prefikson `undava.` (`FFF.store.migrate` ĉe la starto, antaŭ ĉiu legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj rezervkopioj `.fff.json` ankoraŭ povas esti importataj.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.2 — 2026-10-22
- La denaskaj confirm()-skatoloj (forlasi la redaktilon kun nekonservitaj ŝanĝoj, forigi kvizon, forlasi ludon) estis anstataŭigitaj per alirebla dialogo en la aktuala lingvo.
- Ĝuste unu H1: la presvido de kvizo uzas H2 kun la sama aspekto.
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Rezervkopio de datumoj kaj etikedado (fff-kit).

- 1.0.1 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- **11 oktobro 2026** (7-a rondo) — `script-src` bazita sur SHA-256-haŝo anstataŭ `'unsafe-inline'`; la emblemo "Undava" (Hejmo), la ligiloj "← reen" kaj la sonŝaltilo nun atingeblas per Tab kaj aktivigeblas per Enter/Space (antaŭe ili ne estis klavar-alireblaj); Escape fermas modalajn fenestrojn; testita (0 eraroj/CSP, axe 0 malrespektoj ĉe 1280×800 kaj 360×740). `index.php` (la servila eldono) ne estis modifita.
- **11 oktobro 2026** — personaj rekordoj por kvizo en reĝimo Sola, butono "Reprovi erarojn" fine (tekstoj en la 7 lingvoj); testita en la retumilo (0 JS-eraroj, axe-core 0 malrespektoj ĉe 1280×800 kaj 360×740).
- **11 oktobro 2026** — kontrola rondo: reverigita en la retumilo (neniuj JS-eraroj, axe-core 0 malrespektoj ĉe 1280×800 kaj 360×740, neniu horizontala superfluo); neniuj kodŝanĝoj necesis en `index.html`. La aplikaĵo ne havas versionumeron.
