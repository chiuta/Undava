# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kviz igra u duhu Kahoota — „Kviz bez granica“, u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/Undava/

![Snimka zaslona](screenshot.en.png)

## Što je to

Undava je kviz igra: izrađujete vlastite kvizove i igrate sami ili s prijateljima na istom uređaju. Aplikacija sebe opisuje kao „offline, besplatna, bez računa, bez oglasa, bez telemetrije“. Sučelje je na 8 jezika. Repozitorij sadrži i `index.php`, poslužiteljsko izdanje (pohrana u datotekama, bez SQL baze podataka), opisano u zaglavlju datoteke i u priručniku unutar aplikacije; stranica na GitHub Pages statičko je izdanje `index.html`.

## Značajke

- **Igra:** knjižnica kvizova (s demo kvizovima), pretraživanje i sortiranje (Zadano, Naziv A–Ž, Broj pitanja), načini igre **Solo** i **Naizmjence** (više igrača na istom uređaju), miješanje pitanja i opcija, pregled odgovora na kraju.
- **Osobni rekord** po kvizu (način Solo): najbolji rezultat sprema se lokalno i prikazuje na kartici kviza; na kraju se pojavi „Novi rekord!“ kad ga nadmašite, a gumb **Ponovi pogreške** ponovno igra samo pitanja na koja ste pogrešno odgovorili (bez promjene rekorda).
- **Izrada:** uređivač kvizova s naslovom i opisom, četiri vrste pitanja — Višestruki izbor (4 opcije), Točno / Netočno, Slobodan odgovor (s prihvaćenim varijantama), Numeričko (s tolerancijom) —, Standardno ili Dvostruko bodovanje, vrijeme po pitanju, dupliciranje pitanja.
- **Uvoz / Izvoz** kvizova kao JSON datoteka („Izvezi“, „Spremi sve“, „Uvezi“), ispis.
- **Kolo sreće:** nasumični odabir iz imena ili opcija (Zavrti, Promiješaj, Resetiraj, mogućnost uklanjanja pobjednika).
- Upute za korištenje u aplikaciji (Brzi vodič, Korisnički priručnik, Priručnik za administratore).
- Postavke: jezik, zvuk.
- Sinkrona igra uživo, samostalna tema i aktivnosti za publiku opisani su u priručniku u aplikaciji kao dio poslužiteljskog izdanja (`index.php`), a ne statične stranice.
- Jezici: rumunjski, engleski, francuski, talijanski, španjolski, portugalski, njemački, mađarski.
- **Način voditelja (2.1.0):** gumb 📺 u traci igre (također u Postavkama i tipka `P` tijekom igre) povećava pitanje, odgovore, odbrojavanje, rezultate, ljestvicu i postolje za projektor ili TV te traži od preglednika cijeli zaslon (ako odbije, primjenjuje se samo povećani raspored). Izbor se pamti. Namijenjen je uređaju domaćina igre u kojoj su ostali igrači na jednom zaslonu ili na svojim telefonima (igra uživo); povećanje se primjenjuje samo na prozore široke najmanje 900 px.
- **Uvoz iz CSV-a (2.1.0):** „Uvezi“ prihvaća datoteku `.csv` ili zalijepljeni CSV, s **istim stupcima kao Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; razdjelnik `,` `;` ili tabulator; navodnici prema RFC 4180; UTF-8 BOM se prihvaća), uz predložak za preuzimanje. Prepoznate vrste: `unic` (višestruki izbor), `adevarat-fals`, `scurt` (varijante odvojene znakom `|`) i `numeric` (stupac `greșit1` je tolerancija). Reci drugih vrsta (višestruki odabir, dopunjavanje, redoslijed, spajanje) i nepotpuni reci preskaču se i broje u poruci. Naziv datoteke postaje naslov kviza; vrijede uobičajena ograničenja (100 pitanja, duljine tekstova). **Fabrica** također može izravno izvesti JSON za Undava („Kviz za Undava“), koji postojeći uvoz JSON-a čita; ova verzija sama ne čita Fabricin `.course.json`.
- **Uvoz iz Fabrice (2.2.0):** „Uvezi“ prihvaća i Fabrica `.course.json` (ili sigurnosnu kopiju `.fabrica.fff.json`): pitanja iz lekcija i završnog testa postaju jedan ili više kvizova (po 100 pitanja). Pretvaraju se: jedan točan odgovor, točno/netočno, kratki odgovor, numeričko (s tolerancijom) i dopunjavanje s **jednom** prazninom. **Preskaču se i broje** (nemaju ekvivalent u Undavi): višestruki izbor, redoslijed, spajanje parova, dopunjavanje s više praznina, pitanja s tekstom duljim od 200 ili odgovorima duljim od 90 znakova, pitanja s jednim točnim odgovorom bez netočne opcije. Markdown (podebljano, poveznice, oznake `{gl:}` / `{ev:}`) svodi se na običan tekst. Testirano datotekom generiranom kodom Fabrice 2.1.0 (`tests/fixtures/`); novi tekstovi sučelja na 8 jezika (FR/IT/ES/PT/DE/HU strojno prevedeni, bez provjere izvornih govornika).
- **Demo banka na rumunjskom (2.1.0):** još četiri demo kviza („DEMO · RO“, 31 pitanje: Rumunjska – geografija, Rumunjska – povijest, rumunjska književnost, znanost i priroda) s objašnjenjima za neke odgovore. Postoje **samo na rumunjskom** (u knjižnici se za ostale jezike sučelja pojavljuje napomena). **Pitanja je napisao AI asistent i nisu ih provjerili ni nastavnik ni urednik: provjerite ih prije ozbiljne obrazovne uporabe.**
- **Ispravak:** tijekom igre prozirni spremnik gumba za donaciju prekrivao je gornju traku i činio ✕ (izlaz) nekliktljivim mišem; sada klikove prima samo sama poveznica za donaciju. (Na vrlo uskim zaslonima žuti gumb i dalje može stajati iznad gornje trake.)
- **Nije promijenjeno:** poslužiteljsko izdanje `index.php` zasebna je kopija (verzija 1.0.1) i ne dobiva ove značajke.

## Korisnički vodič

1. Otvorite stranicu; odaberite jezik u postavkama ili pomoću prekidača jezika.
2. Pritisnite **Izradi kviz**, dajte mu naslov, pritisnite „Dodaj pitanje“, odaberite vrstu, upišite odgovore, označite „Točno“ i pritisnite „Spremi kviz“.
3. Pritisnite **Igraj**, odaberite kviz i način (**Solo** ili **Naizmjence**; u načinu Naizmjence dodajte igrače s „+ Dodaj igrača“), zatim „Start“.
4. Na pitanja s opcijama možete odgovarati klikom/dodirom ili tipkovnicom: `1`–`4` ili `Q`, `W`, `E`, `R`. Za pitanja sa slobodnim/numeričkim odgovorom tipkate u polje „Odgovor…“.
5. Na kraju možete vidjeti „Pregled“ s točnim odgovorima.
6. **Izvezi** sprema kviz u JSON datoteku; „Spremi sve“ izvozi sve; **Uvezi** učitava JSON datoteku (pri uvozu se prihvaća najviše 50 kvizova iz jedne datoteke).
7. **Kolo**: upišite jednu stavku po retku, pritisnite „Zavrti“.
8. Pritisnite **Vodič** za cjelovit priručnik.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključ `undava.quiz_v1` (vaši kvizovi, jezik, postavka zvuka itd.), `undava.quiz_v1_spin` (stavke Kola) i `undava.quiz_v1_best` (osobni rekordi). Ako obrišete podatke web-mjesta, lokalni kvizovi se gube; koristite izvoz u JSON.
- **Mreža:** stranica ne učitava skripte, fontove ni slike s drugih web-mjesta (CSP: `default-src 'self'`, `connect-src 'self'`). Jedini `fetch` u kodu ide na `index.php?asset=manifest` na istom web-mjestu, a koristi se kad otvorite „poslužiteljsko izdanje“; na statičkom poslužitelju koji ne izvodi PHP ta provjera ne uspijeva i aplikacija prikazuje vodič za instalaciju.
- Open Graph meta oznake upućuju na slike na `chiuta.github.io` radi pregleda poveznica; čitaju ih platforme koje prikazuju poveznicu, a ne aplikacija.
- Izdanje `index.php` (ako ga hostirate) ima vlastiti poslužitelj, administratorsku lozinku i datoteku s povratnim informacijama; nije dio statične stranice.
- Napomena o izdanju `index.php`: ono **pohranjuje podatke na poslužitelju** (kvizove, povratne informacije posjetitelja u `data/feedback.txt`: neobvezno ime, ocjena, poruka, kviz), pa se slogan „bez telemetrije“ odnosi na ono što aplikacija šalje trećim stranama, a ne na podatke koje prima vaš poslužitelj. Obrazac za povratne informacije poslužiteljskog izdanja prikazuje (na 8 jezika) napomenu o privatnosti: podaci se čuvaju na poslužitelju instance i može ih čitati administrator, a brisanje se traži od administratora. Ako poslužiteljsko izdanje hostirate javno, vi ste voditelj obrade podataka (GDPR): obavijestite posjetitelje, brišite na zahtjev (gumb za brisanje na zaslonu povratnih informacija ili datoteka `data/feedback.txt`) i ne čuvajte poruke dulje nego što je potrebno.
- **Instalacija poslužiteljskog izdanja (ključ za postavljanje):** „prvi posjetitelj postaje administrator“ više nije moguće. Za izradu prve lozinke potreban je *ključ za postavljanje* koji postoji samo na poslužitelju: datoteka `setup.key` pokraj `index.php` (ili `../undava-setup.key`, izvan korijena weba, sigurnije) s najmanje 12 nasumičnih znakova ili varijabla okruženja `UNDAVA_SETUP_KEY`. Bez ključa postavljanje se odbija; `setup.key` u direktoriju aplikacije automatski se briše nakon postavljanja. Ključ se unosi u prozoru „Postavljanje administratora“. Pogrešni pokušaji usporavaju se po IP adresi.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; statično izdanje radi bez interneta. Poslužiteljsko izdanje zahtijeva PHP 7.4+ i direktorij `data` u koji se može pisati, prema zaglavlju datoteke `index.php`.

## Licenca

MIT — pogledajte datoteku LICENSE

## Žigovi

Kahoot! je žig svojeg vlasnika; Undava nije povezana s Kahoot! i naziv se koristi samo opisno („u duhu…“). Ostali spomenuti trgovački nazivi pripadaju svojim vlasnicima.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Undava („Kviz bez granica“) je kviz igra u stilu Kahoota u jednoj HTML datoteci: izrađujte kvizove s četiri vrste pitanja, igrajte Solo ili naizmjence, uvozite/izvozite JSON i koristite nasumično kolo. Sučelje na 8 jezika. Kvizovi se čuvaju u localStorage; statična stranica ne šalje zahtjeve trećim stranama. Zasebno PHP poslužiteljsko izdanje (`index.php`) u repozitoriju dodaje značajke koje trebaju poslužitelj.

## Revizija

Revizija: 2026-10-10 (2. krug: 2026-10-11, ključ za postavljanje za početnog administratora, GDPR napomena za povratne informacije, pristupačni nazivi u obrascu za povratne informacije) — provjereno u pregledniku (bez JS pogrešaka, axe WCAG 2.1 AA na svim zaslonima — početni, knjižnica, uređivač, igra, kolo, vodič, uvoz, postavke — 0 ozbiljnih/kritičnih problema nakon ispravka oznaka uređivača, kontrasta i sadržaja vodiča); `index.php` prolazi `php -l`, a isti ispravci primijenjeni su i u PHP izdanju.

## Povijest / Dnevnik promjena

### 2.2.0 — 2026-10-27

- Uvoz Fabrica tečajeva (`.course.json`, `.fabrica.fff.json`); numerička pitanja s tolerancijom se prenose. Poslužiteljsko izdanje `index.php` nije promijenjeno.

### 2.1.0 — 2026-10-27
- Način voditelja (veliki tekst i cijeli zaslon; gumb, postavka i tipka `P`).
- Uvoz iz CSV-a s istim stupcima kao Fabrica, s predloškom; četiri demo kviza na rumunjskom (31 pitanje, napisao AI, neprovjereno).
- Ispravak: spremnik donacije više ne blokira klikove na traku igre.
- Tekstovi na 8 jezika (fr/it/es/pt/de/hu su automatski, bez provjere izvornih govornika). Test: `tests/v21.test.mjs` (60 provjera).

### 2.0.0 — 2026-10-26

- **Lokalna igra uživo, bez poslužitelja** (novi način u postavljanju igre): ovaj uređaj je domaćin, a igrači se pridružuju s telefona pomoću QR/tekstualnog koda (WebRTC, modul `p2p` kita). Domaćin prikazuje pitanje i ljestvicu; telefoni prikazuju opcije i rezultat svakog igrača; bodovanje (brzina + niz) izračunava domaćin. Radi u istoj mreži, za male skupine (~12); veliki razredi i dalje koriste poslužiteljsko izdanje. IP adrese vidljive su među povezanim uređajima.
- Ispravak: u načinu „Pass & play“ s dva ili više igrača ljestvica više nije blokirala prelazak na sljedeće pitanje.

### 1.2.7 — 2026-10-23
- Otpornost: oštećeni lokalno spremljeni kvizovi (null unosi, bez pitanja, pogrešne vrste) provjeravaju se pri pokretanju istim pravilima kao pri uvozu, umjesto da pokvare knjižnicu.

### 1.2.6 — 2026-10-23

- Ključevi lokalne pohrane sada koriste prefiks `undava.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći podaci čuvaju se automatski, a stare `.fff.json` sigurnosne kopije i dalje se mogu uvesti.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: površine za dodir i najmanja veličina teksta

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.2 — 2026-10-22
- Izvorni okviri confirm() (napuštanje uređivača s nespremljenim promjenama, brisanje kviza, izlaz iz igre) zamijenjeni su pristupačnim dijalogom na trenutnom jeziku.
- Točno jedan H1: prikaz kviza za ispis koristi H2 istog izgleda.
- Mobilni: bez teksta ispod 12 px i s površinama za dodir od najmanje 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Sigurnosna kopija podataka i označavanje (fff-kit).

- 1.0.1 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- **11. listopada 2026.** (7. krug) — `script-src` temeljen na SHA-256 sažecima umjesto `'unsafe-inline'`; logotip „Undava“ (Početna), poveznice „← natrag“ i prekidač zvuka sada se mogu dosegnuti tipkom Tab i aktivirati tipkama Enter/Space (prije nisu bili dostupni tipkovnicom); Escape zatvara modalne prozore; testirano (0 pogrešaka/CSP, axe 0 povreda pri 1280×800 i 360×740). `index.php` (poslužiteljsko izdanje) nije mijenjan.
- **11. listopada 2026.** — osobni rekordi po kvizu u načinu Solo, gumb „Ponovi pogreške“ na kraju (tekstovi na 7 jezika); testirano u pregledniku (0 JS pogrešaka, axe-core 0 povreda pri 1280×800 i 360×740).
- **11. listopada 2026.** — krug provjere: ponovno provjereno u pregledniku (bez JS pogrešaka, axe-core 0 povreda pri 1280×800 i 360×740, bez vodoravnog preljevanja); u `index.html` nisu bile potrebne izmjene koda. Aplikacija nema broj verzije.
