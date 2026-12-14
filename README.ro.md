# Undava

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.4.5 · **Ultima actualizare:** 2026-12-13

**Stare:** stabil · **Offline:** complet

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Joc de quiz în spiritul Kahoot — „Quiz fără frontiere”, într-un singur fișier HTML.

**Live:** https://chiuta.github.io/Undava/

![Captura de ecran](screenshot.ro.png)

## Ce este

Undava este un joc de quiz: creezi propriile quiz-uri și joci singur sau cu prietenii pe același dispozitiv. Aplicația se descrie ca „offline, gratuit, fără conturi, fără reclame, fără telemetrie”. Interfața este în 8 limbi. Repository-ul conține și `index.php`, o ediție server (stocare în fișiere, fără bază de date SQL), descrisă în antetul fișierului și în manualul din aplicație; pagina de pe GitHub Pages este ediția statică `index.html`.

## Funcții

- **Joacă:** bibliotecă de quiz-uri (cu quiz-uri demonstrative), căutare și sortare (Implicit, Nume A-Z, Nr. întrebări), moduri de joc **Solo** și **Pe rând** (mai mulți jucători pe același dispozitiv), amestecarea întrebărilor și a variantelor, recapitulare a răspunsurilor la final.
- **Record personal** pe quiz (modul Solo): cel mai bun scor este salvat local și apare pe cardul quiz-ului; la final apare „Record nou!” când îl depășești, iar butonul **Repetă greșelile** reia doar întrebările la care ai greșit (fără a modifica recordul).
- **Creează:** editor de quiz cu titlu și descriere, patru tipuri de întrebări — Grilă (4 variante), Adevărat / Fals, Răspuns liber (cu variante acceptate), Numeric (cu toleranță) —, punctaj Standard sau Dublu, durată per întrebare, duplicarea întrebărilor.
- **Importă / Exportă** quiz-uri ca fișiere JSON („Exportă”, „Salvează toate”, „Importă”), printare.
- **Roata norocului:** selector aleatoriu din nume sau opțiuni (Învârte, Amestecă, Resetează, opțiunea de eliminare a câștigătorului).
- Ghid de utilizare în aplicație (Ghid simplu, Manual utilizator, Manual administrator).
- Setări: limbă, sunet.
- Funcțiile de joc live sincron, tema autonomă și activitățile de audiență sunt descrise în manualul din aplicație ca aparținând ediției server (`index.php`), nu paginii statice.
- Limbi: română, engleză, franceză, italiană, spaniolă, portugheză, germană, maghiară.
- **Mod prezentator (2.1.0):** butonul 📺 din bara jocului (și din Setări, iar în timpul jocului tasta `P`) mărește întrebarea, răspunsurile, cronometrul, rezultatele, clasamentul și podiumul pentru proiector sau TV și cere browserului ecran complet (dacă refuză, se aplică doar aspectul mărit). Alegerea este reținută. Este gândit pentru dispozitivul gazdă al unui joc cu ceilalți jucători pe același ecran sau pe telefoane (joc live); scalarea se aplică doar ferestrelor late de cel puțin 900 px.
- **Import din CSV (2.1.0):** „Importă” acceptă un fișier `.csv` sau CSV lipit, cu **aceleași coloane ca Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; separator `,` `;` sau tab; ghilimele RFC 4180; BOM UTF-8 acceptat), plus un șablon descărcabil. Tipuri recunoscute: `unic` (variante), `adevarat-fals`, `scurt` (variante separate cu `|`) și `numeric` (coloana `greșit1` este toleranța). Rândurile de alte tipuri (multi, completare, ordonare, potrivire) și cele incomplete sunt sărite și numărate în mesaj. Numele fișierului devine titlul quiz-ului; se aplică limitele obișnuite (100 de întrebări, lungimi de text). **Fabrica** poate exporta și direct JSON pentru Undava („Quiz pentru Undava”), pe care importul JSON existent îl citește; această versiune nu citește `.course.json`-ul Fabrica.
- **Import din Fabrica (2.2.0):** „Importă” acceptă și un `.course.json` Fabrica (sau copia `.fabrica.fff.json`): întrebările din lecții și din testul final devin unul sau mai multe quiz-uri (câte 100 de întrebări). Se convertesc: alegere unică, adevărat/fals, răspuns scurt, numeric (cu toleranță) și completare cu **un singur** gol. **Sărite și numărate** (fără echivalent în Undava): alegere multiplă, ordonare, potrivire, completare cu mai multe goluri, întrebări cu text de peste 200 sau răspunsuri de peste 90 de caractere, alegeri unice fără nicio variantă greșită. Markdown-ul (îngroșat, linkuri, marcaje `{gl:}` / `{ev:}`) devine text simplu. Testat cu un fișier generat de codul Fabrica 2.1.0 (`tests/fixtures/`); textele noi sunt în 8 limbi (FR/IT/ES/PT/DE/HU traduse automat, nerevizuite de vorbitori nativi).
- **Bancă demo în română (2.1.0):** încă patru quiz-uri demonstrative („DEMO · RO”, 31 de întrebări: România - geografie, România - istorie, Literatura română, Știință și natură), cu explicații la unele răspunsuri. Există **doar în română** (în bibliotecă apare o notă pentru celelalte limbi ale interfeței). **Întrebările au fost scrise de un asistent AI și nu au fost verificate de un profesor sau redactor: verifică-le înainte de o folosire educațională serioasă.**
- **Reparat:** în joc, containerul transparent al butonului de donații acoperea bara de sus și făcea ✕ (ieșire) imposibil de apăsat cu mouse-ul; acum doar linkul de donație primește clicuri. (Pe ecrane foarte înguste butonul galben poate încă acoperi bara de sus.)
- **Neschimbat:** ediția server `index.php` este o copie separată (versiunea 1.0.1) și nu primește aceste funcții.

## Manual de utilizare

1. Deschide pagina; alege limba din setări sau din comutatorul de limbă.
2. Apasă **Creează quiz**, dă un titlu, apasă „Adaugă întrebare”, alege tipul, scrie răspunsurile, bifează „Corect” și apasă „Salvează quiz-ul”.
3. Apasă **Joacă**, alege un quiz și un mod (**Solo** sau **Pe rând**; în modul Pe rând adaugă jucătorii cu „+ Adaugă jucător”), apoi „Start”.
4. La întrebări cu variante poți răspunde cu click/atingere sau de la tastatură: `1`–`4` sau `Q`, `W`, `E`, `R`. La întrebările cu răspuns liber/numeric scrii în câmpul „Răspuns…”.
5. La final poți vedea „Recapitulare” cu răspunsurile corecte.
6. **Exportă** salvează un quiz în fișier JSON; „Salvează toate” le exportă pe toate; **Importă** încarcă un fișier JSON (la import sunt acceptate cel mult 50 de quiz-uri dintr-un fișier).
7. **Roata**: scrie câte un element pe linie, apasă „Învârte”.
8. Apasă **Ghid** pentru manualul complet.

## Confidențialitate și rețea

- **Stocare locală:** `localStorage`, cheia `undava.quiz_v1` (quiz-urile tale, limba, setarea de sunet etc.), `undava.quiz_v1_spin` (elementele Roții) și `undava.quiz_v1_best` (recordurile personale). Dacă ștergi datele site-ului, quiz-urile locale se pierd; folosește exportul JSON.
- **Rețea:** pagina nu încarcă scripturi, fonturi sau imagini de pe alte site-uri (CSP: `default-src 'self'`, `connect-src 'self'`). Singurul `fetch` din cod este către `index.php?asset=manifest` de pe același site, folosit când deschizi „ediția server”; pe un host static care nu rulează PHP această verificare eșuează și aplicația afișează un ghid de instalare.
- **Joc live local (2.0.0):** conexiunea dintre gazdă și jucători e directă (WebRTC), fără server de semnalizare: codul QR/text conține adresele de rețea ale dispozitivului (IP local; opțional un server STUN, dezactivat implicit), deci ele se văd între cei conectați. Camera se pornește doar când apeși „Scanează cu camera”. Nu se trimite nimic către terți.
- Metaetichetele Open Graph indică imagini de pe `chiuta.github.io` pentru previzualizarea linkului; ele sunt citite de platformele care afișează linkul, nu de aplicație.
- Ediția `index.php` (dacă o găzduiești) are propriul server, parolă de administrator și fișier de feedback; ea nu face parte din pagina statică.
- Atenție la ediția `index.php`: ea **stochează date pe server** (quiz-uri, feedback-ul vizitatorilor în `data/feedback.txt`: nume opțional, notă, mesaj, quiz), deci sloganul „fără telemetrie” se aplică la ce trimite aplicația către terți, nu la datele pe care serverul tău le primește. Formularul de feedback din ediția server afișează (în cele 8 limbi) o notă de confidențialitate: datele sunt păstrate pe serverul instanței și pot fi citite de administrator, iar ștergerea se cere administratorului. Dacă găzduiești public ediția server ești operatorul datelor (GDPR): informează vizitatorii, șterge la cerere (butonul de ștergere din ecranul de feedback sau fișierul `data/feedback.txt`) și nu păstra mesajele mai mult decât este necesar.
- **Instalarea ediției server (cheie de instalare):** „primul vizitator devine administrator” nu mai este posibil. Crearea primei parole cere o *cheie de instalare* care există doar pe server: fișierul `setup.key` lângă `index.php` (sau `../undava-setup.key`, în afara rădăcinii web, mai sigur) cu cel puțin 12 caractere aleatorii, ori variabila de mediu `UNDAVA_SETUP_KEY`. Fără cheie, configurarea este refuzată; un `setup.key` din directorul aplicației este șters automat după configurare. Cheia se introduce în fereastra „Configurare administrator”. Încercările greșite sunt încetinite pe IP.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser; ediția statică funcționează fără internet. Pentru ediția server este nevoie de PHP 7.4+ și de un director `data` scriptibil, conform antetului din `index.php`.

## Licență

Apache-2.0 — vezi fișierul LICENSE

## Mărci

Kahoot! este o marcă a deținătorului ei; Undava nu este afiliată cu Kahoot! și numele este folosit doar descriptiv („în spiritul…”). Alte nume comerciale menționate aparțin deținătorilor lor.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

Undava („Quiz fără frontiere”) este un joc de tip Kahoot într-un singur fișier HTML: creezi chestionare cu patru tipuri de întrebări, joci Solo sau pe rând, imporți/exporți JSON și folosești o roată aleatorie. Interfață în 8 limbi. Chestionarele se păstrează în localStorage; pagina statică nu face cereri către terți. O ediție separată cu server PHP (`index.php`) în depozit adaugă funcțiile care necesită server.

## Audit

Audit: 2026-10-10 (rundă 2: 2026-10-11, cheie de instalare pentru administratorul inițial, notă GDPR pentru feedback, nume accesibile în formularul de feedback) — verificat în browser (fără erori JS, axe WCAG 2.1 AA pe toate ecranele — acasă, bibliotecă, editor, joc, roată, ghid, import, setări — 0 probleme serious/critical după corectarea etichetelor din editor, a contrastului și a cuprinsului ghidului); `index.php` trece `php -l`, iar aceleași corecturi sunt aplicate și în ediția PHP.

## Istoric / Changelog

### 2.2.0 — 2026-10-27

- Import de cursuri Fabrica (`.course.json`, `.fabrica.fff.json`); întrebările numerice cu toleranță se transferă. Ediția server `index.php` rămâne neschimbată.

### 2.1.0 — 2026-10-27
- Mod prezentator (text mare și ecran complet; buton, setare și tasta `P`).
- Import din CSV cu aceleași coloane ca Fabrica, cu șablon; patru quiz-uri demonstrative în română (31 de întrebări, scrise de AI, neverificate editorial).
- Reparat: containerul butonului de donații nu mai blochează clicurile pe bara jocului.
- Texte în 8 limbi (fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi). Test: `tests/v21.test.mjs` (60 de verificări).

### 2.0.0 — 2026-10-26

- **Joc live local, fără server** (modul nou la pregătirea jocului): acest dispozitiv e gazda, iar jucătorii se alătură de pe telefoane prin cod QR / cod text (WebRTC, modulul `p2p` al kitului). Gazda arată întrebarea și clasamentul, telefoanele arată variantele și rezultatul fiecărui jucător; punctajul (viteză + serie) e calculat de gazdă. Merge în aceeași rețea, pentru grupuri mici (~12); pentru clase mari rămâne ediția cu server. Adresele IP se văd între dispozitivele conectate.
- Corecție: la „Pe rând” cu cel puțin doi jucători, din clasament nu se mai putea trece la întrebarea următoare.

### 1.2.7 — 2026-10-23
- Robustețe: quiz-urile salvate local corupte (intrări nule, fără întrebări, tipuri greșite) sunt validate la pornire cu aceleași reguli ca la import, în loc să blocheze biblioteca.

### 1.2.6 — 2026-10-23

- Cheile din stocarea locală folosesc acum prefixul `undava.` (`FFF.store.migrate` la pornire, înainte de orice citire): datele existente se păstrează automat, iar copiile `.fff.json` vechi se pot importa în continuare.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 de iterații, protecție anti-clickjacking.

### 1.2.2 — 2026-10-22
- Casetele confirm() native (ieșire din editor cu modificări nesalvate, ștergerea unui quiz, părăsirea unui joc) au fost înlocuite cu un dialog accesibil, în limba curentă.
- Exact un singur H1: vizualizarea de tipărire a unui quiz folosește un H2 cu același aspect.
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.1 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație
- **11 octombrie 2026** (runda 7) — `script-src` pe hash SHA-256 în loc de `'unsafe-inline'`; sigla „Undava” (Acasă), linkurile „← înapoi” și comutatorul de sunet pot fi acum atinse cu Tab și activate cu Enter/Spațiu (înainte nu erau accesibile de la tastatură); Escape închide ferestrele modale; testat (0 erori/CSP, axe 0 violări la 1280×800 și 360×740). `index.php` (ediția server) nu a fost modificat.
- **11 octombrie 2026** — recorduri personale pe quiz în modul Solo, buton „Repetă greșelile” la final (texte în cele 7 limbi); testat în browser (0 erori JS, axe-core 0 violări la 1280×800 și 360×740).
- **11 octombrie 2026** — rundă de verificare: reverificat în browser (fără erori JS, axe-core 0 violări la 1280×800 și 360×740, fără depășire orizontală); nu au fost necesare modificări de cod în `index.html`. Aplicația nu are număr de versiune.
