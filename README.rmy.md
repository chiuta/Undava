# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Pașutni nevikerdipen:** 22 novembre 2026

**Status:** stabilo · **Offline:** sasto

Čhiba le interfațosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh quiz-xelipen sar o Kahoot — "Quiz bi granițăqo", ande jekh HTML file.

**Pe internet:** https://chiuta.github.io/Undava/

![Foto le ekranosqi](screenshot.en.png)

## So si

O Undava si jekh xelipen le quiz-enqo: kerdea tire quiz-a thaj xelea korkoro vai le amalencar pe jekh aparato. O aplikațiya phenel pesqe "offline, bi love, bi contura, bi reklame, bi telemetria". O interfața si ande 8 čhiba. Ando repozitoriu si vi `index.php`, jekh server-versia (thovipen ande files, bi SQL baza le datenqi), sikavdi ando kotor le file thaj ando manualo andar o aplikațiya; i pagina pe GitHub Pages si i statiko versia `index.html`.

## Šaipena

- **Xelipen:** jekh biblioteka le quiz-enqi (le demo quiz-encar), rodipen thaj rigišagarapen (Sar si, Anav A-Z, Numaro le pučipenqo), **Korkoro (Solo)** thaj **Pe rindă** forme le xelipnaske (but xelutne pe jekh aparato), amestecipen le pučipnenqo thaj le alternativenqo, dikhipen le aspunsurenqo ando agor.
- **Personalo rekordo** pala sako quiz (forma Solo): o maj lačho rezultato thovelas lokalo thaj ikljol pe kartela le quiz-eski; ando agor ikljol "Nevo rekordo!" kana les mudares, thaj o buton **Probaluva e greșeli** xelel numa le pučipen pe save aspundian xoxano (bi te ášaves o rekordo).
- **Kerdipen:** jekh editoro le quiz-enqo le anavesa thaj le deskripcia, štar felurya pučipnenqe — Alegeripen (4 variante), Čačipen / Xoxano, Liberi aspunsi (le variantencar save si primime), Numerično (le toleranța) —, Standardo vai Dujto punctajo, vrama pe sako pučipen, duplikipen le pučipnenqo.
- **Importo / Exporto** le quiz-enqo sar JSON files ("Exporto", "Thov sa", "Importo"), tipăripen.
- **Rota le bachtaqi:** jekh alegeripen la intâmplare andar anava vai variante (Phirav, Amestec, Resetuin, šaipen te iklistes le sikadone).
- Ghid le xasnaripnaskoro andar o aplikațiya (Lokho ghid, Manualo le xasnaritorosqo, Manualo le administratorosqo).
- Setări: čhib, avazo.
- Le xelipena live ande jekh vrama, i autonomo tema thaj le aktivitățile le publikosqe si phende ando manualo andar o aplikațiya sar le server-versiaqe (`index.php`), na la statika pagina.
- Čhiba: romanes, englezitika, fraṅțuzitika, italianitika, spaniolitika, portugalitika, nemțitika, ungurikanes.
- **Forma le prezentatorosqi (2.1.0):** o buton 📺 ando rindo le xelipnaskoro (vi ando Setări, thaj o tasto `P` kana xelel) bareǧarel o pučipen, o aspunsuri, o ceasorno, o rezultate, o tabelo le punctenqo thaj o podiumo, le proiectorosqe vai le televizorosqe, thaj mangel katar o browser o sasto ekrano (te na del, ladžol numa o maj baro aranžimento). O alegeripen na bisterel. Si kerdo le aparatosqe le gazdasqe ande jekh xelipen kaj le averen xelutne si pe jekh ekrano vai pe lenge telefonura (xelipen live); o bareǧaripen ladžol numa pe fereștri la phirimaske le 900 px.
- **Importo andar CSV (2.1.0):** "Importo" lel jekh `.csv` file vai CSV pišome, le **ačhe kolonenca sar o Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; rigišagarno `,` `;` vai tab; citațiile RFC 4180; UTF-8 BOM primimo), thaj jekh model te pelen les telo. Le felurya save prindžardon: `unic` (alegeripen), `adevarat-fals`, `scurt` (variante rigišagarde le `|`) thaj `numeric` (i kolona `greșit1` si i toleranța). Le rindurya le aver felurenqe (multiplo, kompletiripen, rindo, potrivipen) thaj le natasale rindurya si sartime thaj ginavde ando mesaji. O anav le file-eskoro avel o anav le quiz-eskoro; ladžon le sa le limite (100 pučipena, lungimea le textenqi). O **Fabrica** šaj vi exportil JSON direct le Undavaske ("Quiz for Undava"), save o importo JSON so si dikhel les; kadava versia korkoro na dikhel o `.course.json` le Fabricaqo.
- **Importo andar o Fabrica (2.2.0):** "Importo" lel vi jekh `.course.json` le Fabricaqo (vai jekh kopia `.fabrica.fff.json`): le pučipena le lekciengere thaj le agorutne testosqe aven jekh vai maj but quiz-a (100 pučipena sako). Si ancirde: jekh alegeripen, čačipen/xoxano, scurto aspunsi, numerično (le toleranța) thaj kompletiripen le **jekhe** kherutneqe. **Sartime thaj ginavde** (ando Undava na si ekvivalento): multiplo alegeripen, rindo, potrivipen le perenqo, kompletiripen le but kherutnenca, pučipena le textesa maj but sar 200 vai le aspunsurenca maj but sar 90 semne, pučipena le jekhe alegeripnasqe bi le xoxane varianta. O Markdown (tato, linkuri, le semne `{gl:}` / `{ev:}`) avel text sade. Probalo le jekhe file kerdo le kodosa le Fabrica 2.1.0 (`tests/fixtures/`); le neve textura le interfațaqe si ande 8 čhiba (FR/IT/ES/PT/DE/HU tradusi le mašinaça, bi te dikhen le manuša save vorbin kadala čhiba sar dajaqi čhib).
- **Demo banka ando romanes (2.1.0):** štar aver demo quiz-a ("DEMO · RO", 31 pučipena: Romania - geografia, Romania - istoria, romani literatura, sikavipen thaj natura) le explicațiencar pala varesave aspunsuri. Si **numa ando romanes** (ando biblioteka ikljol jekh notița pala le aver čhiba le interfațaqe). **O pučipena si ramome katar jekh AI-asistento thaj na si dikhle katar jekh sikavno vai jekh redactoro: dikh len angle te xasnares len ando serioso sikavipen.**
- **Ladžaripen:** ando xelipen, o transparento containero le buton le darurenqo xanzaravelas o rindo opral thaj o ✕ (iklis) na šaj pelas te peles les le mouse-ea; akana lel o click numa o link le darurenqo korkoro. (Pe but cinde ekrane o galbeno buton šaj ačhel vi akana opral o rindo.)
- **Na si bišardo:** i server-versia `index.php` si jekh aver kopia (versia 1.0.1) thaj na lel kadala šaipena.

## Ghid le xasnaritorosqo

1. Putar i pagina; alegar i čhib andar o setări vai andar o schimbătoro le čhibaqo.
2. Thav **Kher quiz**, de lesqe jekh anav, thav "Thov pučipen", alegar o felo, ramo le aspunsuri, markin "Čačo" thaj thav "Thov o quiz".
3. Thav **Xel**, alegar jekh quiz thaj jekh forma (**Solo** vai **Pe rindă**; ande forma Pe rindă thov le xelutne le "+ Thov xelutno"), pale "Start".
4. Pe le pučipena le variantenca šaj aspunes le click-ea/pe ekrano vai katar i tastatura: `1`–`4` vai `Q`, `W`, `E`, `R`. Pe le pučipena le liberi/numerično aspunsesqe ramos ando than "Aspunsi…".
5. Ando agor šaj dikhes o "Dikhipen" le čače aspunsurenca.
6. **Exporto** thovel jekh quiz ande jekh JSON file; "Thov sa" exportil sa; **Importo** lel jekh JSON file (ando importo si primime maximum 50 quiz-a andar jekh file).
7. **Rota**: ramo jekh element pe sako rindo, thav "Phirav".
8. Thav **Ghid** le sasto manualosqe.

## Privatipen thaj rețeaua

- **Lokalo thovipen:** `localStorage`, ključi `undava.quiz_v1` (tire quiz-a, i čhib, o setări le avazoskoro etc.), `undava.quiz_v1_spin` (le elemente le Rotaqe) thaj `undava.quiz_v1_best` (le personale rekorde). Te šuves le datele le sajtosqe, le lokale quiz-a našen; xasnar o exporto JSON.
- **Rețeaua:** i pagina na lel scripturi, fonturi vai poze andar aver sajturi (CSP: `default-src 'self'`, `connect-src 'self'`). O jekhutno `fetch` andar o kodo džal ko `index.php?asset=manifest` pe ole isto sajto thaj xasnarelas kana putares i "server-versia"; pe jekh statiko hosting save na xal PHP, kadava dikhipen našel thaj o aplikațiya sikavel jekh ghid le instalaripnasqo.
- Le meta-tagurya Open Graph sikaven pe poze pe `chiuta.github.io` le linkosqe anglodikhipnaske; le dikhen le platforme save sikaven o link, na o aplikațiya.
- I versia `index.php` (te thos la tu) si laqo korkoro server, laqi parola le administratorosqi thaj laqo file le feedbackoskoro; na si kotor la statika paginaqo.
- Notița pala i versia `index.php`: **thovel le datele pe server** (quiz-a, feedback le dikhutnengoro ando `data/feedback.txt`: anav pe mangipen, notiripen, mesaji, quiz), aša o slogano "bi telemetria" si pala so bišalel o aplikațiya le trinengere rigengere, na pala le datele save lel o tiro server. O formularo le feedbackoskoro le server-versiaqo sikavel (ande 8 čhiba) jekh notița le privatipnasqi: le datele ačhen pe serveri le instancaqo thaj šaj si genade katar o administratoro, thaj o xuripen mangelas katar o administratoro. Te thos i server-versia le publikoske, san o operatoro le datenqo (GDPR): informin le dikhutnen, xur pe mangipen (o buton le xuripnaskoro pe ekrano le feedbackoskoro vai o file `data/feedback.txt`) thaj na ačhar le mesaji maj but sar si trubul.
- **Instalaripen le server-versiaqo (ključi le setaripnasqo):** "o prvo dikhutno avel administratoro" na si maj šaipe. Te keres i prvi parola trubul jekh *ključi le setaripnasqo* save si numa pe serveri: jekh file `setup.key` paše o `index.php` (vai `../undava-setup.key`, avri andar o koreno le web-osqo, maj siguro) le 12 semnenca la intâmplare ar maj tikno, vai i variabila le mediosqi `UNDAVA_SETUP_KEY`. Bi ključi, o setaripen si refuzime; jekh `setup.key` ando direktoriu le aplikațiyaqo xuravelas korkoro pala o setaripen. O ključi thavel ando fereastra "Setaripen le administratorosqo". Le xoxane probe si pharavde pe sako IP.

## Xelipen lokalo / offline

Telo `index.html` thaj putar les ando browser; i statika versia kerel buti bi internet. I server-versia mangel PHP 7.4+ thaj jekh direktoriu `data` ando save šaj ramol, sar si ramo ando kotor le `index.php`.

## Licența

MIT — dikh o file LICENSE

## Marke komerciale

O Kahoot! si marka komerciala la sikavnaqi; o Undava na si phandlo le Kahoot!-ea thaj o anav si xasnardo numa sar deskripcia ("sar o…"). Le aver komerciale anava phende si le lenge sikavnengere.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

O Undava ("Quiz bi granițăqo") si jekh xelipen le quiz-enqo ando stilo le Kahoot-eskoro ande jekh HTML file: kher quiz-a le štar felurenca le pučipnenqo, xel Solo vai pe rindă, importil/exportil JSON thaj xasnar jekh rota la intâmplare. Interfața ande 8 čhiba. Le quiz-a ačhen ando localStorage; i statika pagina na kerel mangipena le trinengere rigenge. Jekh aver PHP server-versia (`index.php`) ando repozitoriu thovel le šaipena save mangen server.

## Audito

Audito: 2026-10-10 (dujto roto: 2026-10-11, ključi le setaripnasqo le prvone administratorosqe, notița GDPR le feedbackoske, anava dikhle ando formularo le feedbackoskoro) — dikhlo ando browser (bi greșeli JS, axe WCAG 2.1 AA pe sa le ekrane — ekrano le kheresqo, biblioteka, editoro, xelipen, rota, ghid, importo, setări — 0 problemi bare/kritice pala o lačharipen le etiketenqo le editorosqo, le kontrastosqo thaj le cuprinsosqo le ghidosqo); `index.php` ušel `php -l`, thaj le ole isto lačharipena si ladžde vi ando versia PHP.

## Istoria / Lista le bišaripnenqi

### 2.2.0 — 2026-10-27

- Importo le kursurenqo andar o Fabrica (`.course.json`, `.fabrica.fff.json`); le numerična pučipena le toleranțaça džan pe aver rig. I server-versia `index.php` na si bišardi.

### 2.1.0 — 2026-10-27
- Forma le prezentatorosqi (bari scrisoara thaj sasto ekrano; buton, setaripen thaj tasto `P`).
- Importo andar CSV le ole isto kolonenca sar o Fabrica, le modeloça; štar demo quiz-a ando romanes (31 pučipena, ramome katar AI, bi dikhle).
- Lačharipen: o containero le darurenqo na maj xanzaravel le click-uri pe rindo le xelipnaskoro.
- Textura ande 8 čhiba (fr/it/es/pt/de/hu si automatice, na dikhle katar le manuša save vorbin kadala čhiba sar dajaqi čhib). Test: `tests/v21.test.mjs` (60 dikhipena).

### 2.0.0 — 2026-10-26

- **Lokalo xelipen live, bi server** (nevi forma ando setaripen le xelipnaskoro): kado aparato si o gazda thaj le xelutne ale pe lenge telefonura le QR/text kodoça (WebRTC, o modulo `p2p` le kitosqo). O gazda sikavel o pučipen thaj o tabelo le anglutnenqo; le telefonura sikaven le variante thaj o rezultato sakone xelutnesqo; o punctajo (sigipen + šir) si ginado katar o gazda. Kerel buti pe jekh rețea, le cine grupenqe (~12); le bare klase xasnaren vi akana i server-versia. Le IP adresi si dikhle maškar le phandle aparatura.
- Lačharipen: ando "Pass & play" le duje vai maj but xelutnença, o tabelo le punctenqo na maj xanzaravelas o džaipen ko aglo pučipen.

### 1.2.7 — 2026-10-23
- Zurales: le xarabime quiz-a thode lokalo (intrări null, bi pučipena, felurya na čače) si dikhle ando startosqo le ole isto regulenca sar ando importo, na te xarabin i biblioteka.

### 1.2.6 — 2026-10-23

- Le ključi le lokale thovipnaskoro akana xasnaren o prefixo `undava.` (`FFF.store.migrate` ando start, angle sako genipen): le datele so si ačhen korkoro, thaj le purane kopie `.fff.json` šaj pelen importime vi akana.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: than le atingeripnasqe thaj tikno baripen le textosqo

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, apărărea kontra clickjacking.

### 1.2.2 — 2026-10-22
- Le lokale kutii confirm() (iklipen andar o editoro le bithovde bišaripnenca, xuripen le quiz-eskoro, iklipen andar o xelipen) si bišarde jekha dialogosa acesibilo ando čhib akanutni.
- Čače jekh H1: o dikhipen le tipăripnasqo le quiz-eskoro xasnarel jekh H2 le ole isto dikhipnaça.
- Mobilo: bi text maj tikno sar 12 px thaj le than le atingeripnasqe la 24 px ar maj bare (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Kopia le datenqi thaj etiketaripen (fff-kit).

- 1.0.1 — 2026-10-12: i versia thaj i data le pašutne nevikerdipnaski si sikade ando aplikațiya
- **11 oktombre 2026** (roto 7) — `script-src` pe hash SHA-256 ando than le `'unsafe-inline'`; o logo "Undava" (Kher), le linkuri "← palpale" thaj o schimbătoro le avazoskoro šaj pelen akana ar ande le Tab thaj aktivime le Enter/Spațiu (angle na sas dostupne katar i tastatura); o Escape phandel le modale fereștri; probalo (0 greșeli/CSP, axe 0 încălcări pe 1280×800 thaj 360×740). O `index.php` (i server-versia) na sas bišardo.
- **11 oktombre 2026** — personale rekorde pala sako quiz ande forma Solo, buton "Probaluva e greșeli" ando agor (textura ande 7 čhiba); probalo ando browser (0 greșeli JS, axe-core 0 încălcări pe 1280×800 thaj 360×740).
- **11 oktombre 2026** — roto le dikhipnaskoro: pale dikhlo ando browser (bi greșeli JS, axe-core 0 încălcări pe 1280×800 thaj 360×740, bi overflow orizontalo); na sas trubul bišaripena le kodoske ando `index.html`. O aplikațiya na si la numaro le versiaqo.
