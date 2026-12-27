# Jurnal de modificări — Undava

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 2.5.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.5.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.5.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.
- Ediția PHP (index.php): dacă pagina nu se descarcă la instalarea service worker-ului, instalarea eșuează și se reîncearcă, în loc să se activeze cu cache-ul gol.

## 2.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.3.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.0 — 2026-10-27

Anterior: v2.1.0.

### Adăugat
- Import de cursuri Fabrica: `.course.json` (format `fabrica-course`, schema 1) și copia `.fabrica.fff.json`. Se convertesc alegerea unică, adevărat/fals, răspunsul scurt, numericul (cu toleranță) și completarea cu un singur gol; restul (alegere multiplă, ordonare, potrivire, completare cu mai multe goluri, texte prea lungi) sunt sărite și numărate în mesaj. Markdown-ul devine text simplu; peste 100 de întrebări se împart în mai multe quiz-uri.
- Texte noi (`course_ok`, `course_err`) în 8 limbi (fr/it/es/pt/de/hu automate, nerevizuite de vorbitori nativi).
- Test nou `tests/v22.test.mjs` (19 verificări) cu un fișier generat de codul Fabrica 2.1.0 (`tests/fixtures/mostra-fabrica.course.json`).

### Nu s-a implementat
- Tipurile multi, ordonare, potrivire din Fabrica (Undava nu are echivalent).
- Aceleași funcții în ediția server `index.php` (copie separată, v1.0.1).
- Testul cu fișiere `.course.json` produse de alte versiuni de Fabrica decât 2.1.0 (formatul `schema: 1` este același, dar nu am rulat altă versiune).

## 2.1.0 — 2026-10-27

### Adăugat
- Mod prezentator pentru ecran mare / proiector: buton 📺 în bara jocului, comutator în Setări, tasta `P`; text, răspunsuri, cronometru, rezultate, clasament și podium mărite (doar la ferestre de cel puțin 900 px), cerere de ecran complet; starea se reține.
- Import din CSV (fișier `.csv`, CSV lipit sau șablon descărcabil) cu aceleași coloane ca Fabrica: tipurile `unic`, `adevarat-fals`, `scurt`, `numeric`; rândurile nerecunoscute sunt sărite și numărate. Import JSON existent neschimbat.
- Patru quiz-uri demonstrative în română (31 de întrebări), marcate „DEMO · RO”, cu notă în bibliotecă pentru celelalte limbi.
- Texte noi în 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).
- Test nou `tests/v21.test.mjs` (60 de verificări; rețea blocată).
- README: „Stare” și „Offline”.

### Reparat
- Containerul transparent al butonului de donații acoperea în joc bara de sus (✕ nu putea fi apăsat cu mouse-ul): acum doar linkul primește clicuri.

### Nu s-a implementat
- Citirea fișierelor `.course.json` din Fabrica (Fabrica poate exporta direct JSON pentru Undava, pe care importul JSON îl citește deja).
- Tipurile multi, completare, ordonare și potrivire din CSV (Undava nu are echivalent).
- Verificarea editorială a întrebărilor din banca demo (scrise de AI): de făcut de un profesor/redactor.
- Testarea modului prezentator pe un proiector/TV real și a ecranului complet în browsere reale (testat doar în Chromium headless; ecranul complet depinde de browser).
- Aceleași funcții în ediția server `index.php` (copie separată, v1.0.1).

## 2.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
