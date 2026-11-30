# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Postremo renovatum:** 2026-11-22

**Status:** stabilis · **Sine retis:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ludus quaestionum ad exemplum Kahoot — "Quiz without Borders" (Quaestiones sine finibus), in uno tantum fasciculo HTML.

**In directo:** https://chiuta.github.io/Undava/

![Imago ex screen](screenshot.en.png)

## Quid sit

Undava est ludus quaestionum: quaestionaria propria creas et solus vel cum amicis in eodem instrumento ludis. Applicatio ipsa se describit "sine retis, gratuita, sine rationibus, sine publicitate, sine telemetria". Interfacies in 8 linguis praebetur. Repositorium etiam `index.php` continet, editionem servitoris (repositio in fasciculis, sine base datorum SQL), quae in capite fasciculi et in manuali intra applicationem describitur; pagina in GitHub Pages est editio statica `index.html`.

## Facultates

- **Ludere:** bibliotheca quaestionariorum (cum quaestionariis exemplaribus), quaesitio et ordinatio (Praedefinitum, Nomen A-Z, Numerus quaestionum), modi ludendi **Solus** et **Per vices** (plures ludentes in eodem instrumento), commixtio quaestionum et optionum, recensio responsorum in fine.
- **Optimum personale** pro quaestionario (modus Solus): optimus eventus localiter servatur et in charta quaestionarii apparet; in fine "Novum recordum!" apparet cum id superas, et bottonus **Errores iterare** solas quaestiones repetit quas erraveras (recordo non mutato).
- **Creare:** editor quaestionariorum cum titulo et descriptione, quattuor genera quaestionum — Electio multiplex (4 optiones), Verum / Falsum, Responsum liberum (cum variantibus acceptis), Numericum (cum tolerantia) —, puncta Regularia vel Duplicia, tempus pro quaestione, duplicatio quaestionum.
- **Importare / Exportare** quaestionaria ut fasciculos JSON ("Exportare", "Omnia servare", "Importare"), impressio.
- **Rota fortunae:** electio fortuita ex nominibus vel optionibus (Torquere, Miscere, Reponere, facultas victorem removendi).
- Manuale usus intra applicationem (Manuale breve, Manuale utentis, Manuale administratoris).
- Optiones: lingua, sonus.
- Ludi vivi synchroni, thema autonomum et actiones spectatorum in manuali intra applicationem describuntur ut ad editionem servitoris (`index.php`) pertinentes, non ad paginam staticam.
- Linguae: Romanica, Anglica, Gallica, Italica, Hispanica, Lusitana, Germanica, Hungarica.
- **Modus praesentationis (2.1.0):** bottonus 📺 in vecta ludi (etiam in Optionibus, et clavis `P` in ludo) quaestionem, responsa, horologium, eventus, tabulam punctorum et podium auget ad projectorem vel televisionem, et a navigatro pantheonem plenam petit (si recusat, sola dispositio maior valet). Electio memoriae mandatur. Destinatus est instrumento hospitis ludi, ceteris ludentibus in uno schermo vel in telephonis suis (ludus vivus); amplificatio tantum in fenestris latitudinis saltem 900 px valet.
- **Importatio ex CSV (2.1.0):** "Importare" fasciculum `.csv` vel CSV adglutinatum accipit, cum **iisdem columnis ac Fabrica** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; separator `,` `;` vel tabulator; citatio secundum RFC 4180; UTF-8 BOM acceptum), praeterea exemplar descarricabile. Genera agnita: `unic` (electio multiplex), `adevarat-fals`, `scurt` (variantes per `|` separatae) et `numeric` (columna `greșit1` est tolerantia). Ordines aliorum generum (multi, complementum, ordinatio, coniugatio) et ordines imperfecti omittuntur et in nuntio numerantur. Nomen fasciculi fit titulus quaestionarii; limites solitae valent (100 quaestiones, longitudines textuum). **Fabrica** etiam JSON directe pro Undava exportare potest ("Quiz for Undava"), quod importatio JSON exstans legit; haec versio ipsa `.course.json` Fabricae non legit.
- **Importatio ex Fabrica (2.2.0):** "Importare" etiam `.course.json` Fabricae (vel exemplar subsidiarium `.fabrica.fff.json`) accipit: quaestiones lectionum et probationis finalis fiunt unum vel plura quaestionaria (100 quaestiones pro singulo). Conversa: electio unica, verum/falsum, responsum breve, numericum (cum tolerantia) et complementum cum **uno** tantum spatio vacuo. **Omissa et numerata** (sine pari in Undava): electio multiplex, ordinatio, coniugatio parium, complementum cum pluribus spatiis vacuis, quaestiones cum textibus supra 200 vel responsis supra 90 signa, quaestiones electionis unicae sine optione falsa. Markdown (litterae crassae, nexus, signa `{gl:}` / `{ev:}`) in textum simplicem complanatur. Probatum cum fasciculo a codice Fabricae 2.1.0 generato (`tests/fixtures/`); textus novi interfaciei in 8 linguis sunt (FR/IT/ES/PT/DE/HU machina translati, a loquentibus nativis non recogniti).
- **Copia exemplaris in lingua Romanica (2.1.0):** quattuor quaestionaria exemplaria addita ("DEMO · RO", 31 quaestiones: Romania - geographia, Romania - historia, litterae Romanicae, scientia et natura) cum explicationibus pro quibusdam responsis. **Solum in lingua Romanica** exstant (in bibliotheca nota apparet pro ceteris linguis interfaciei). **Quaestiones ab adiutore AI scriptae sunt nec a magistro vel editore inspectae: eas verifica ante usum educativum gravem.**
- **Correctio:** in ludo, receptaculum diaphanum bottoni donationis vectam superiorem tegebat et ✕ (exire) cum mure inclicabile faciebat; nunc solus nexus donationis ipse clicks accipit. (In schermis angustissimis bottonus flavus adhuc supra vectam superiorem iacere potest.)
- **Non mutatum:** editio servitoris `index.php` est exemplar separatum (versio 1.0.1) neque has facultates accipit.

## Manuale usus

1. Paginam aperi; linguam ex optionibus vel ex commutatore linguarum elige.
2. Preme **Quaestionarium creare**, titulum da, preme "Quaestionem addere", genus elige, responsa scribe, "Rectum" nota et preme "Quaestionarium servare".
3. Preme **Ludere**, quaestionarium et modum elige (**Solus** vel **Per vices**; in modo Per vices ludentes adde per "+ Ludentem addere"), deinde "Incipere".
4. Pro quaestionibus cum optionibus respondere potes per clicum/tactum vel ex claviatura: `1`–`4` vel `Q`, `W`, `E`, `R`. Pro quaestionibus responsi liberi/numerici in campo "Responsum…" scribis.
5. In fine "Recensionem" cum responsis rectis videre potes.
6. **Exportare** quaestionarium in fasciculum JSON servat; "Omnia servare" omnia exportat; **Importare** fasciculum JSON onerat (ex uno fasciculo in importatione non plus quam 50 quaestionaria accipiuntur).
7. **Rota**: unum elementum per lineam scribe, preme "Torquere".
8. Preme **Manuale** pro manuali pleno.

## Secretum et rete

- **Repositio localis:** `localStorage`, clavis `undava.quiz_v1` (quaestionaria tua, lingua, optio soni etc.), `undava.quiz_v1_spin` (elementa Rotae) et `undava.quiz_v1_best` (optima personalia). Si data situs delesti, quaestionaria localia pereunt; exportatione JSON utere.
- **Rete:** pagina nullas scripturas, formas litterarum vel imagines ex aliis situs non onerat (CSP: `default-src 'self'`, `connect-src 'self'`). Unicum `fetch` in codice ad `index.php?asset=manifest` in eodem situ it, quo uteris cum "editionem servitoris" aperis; in hospitio statico quod PHP non exsequitur haec probatio deficit et applicatio manuale installationis ostendit.
- Meta-tags Open Graph ad imagines in `chiuta.github.io` spectant pro praevisionibus nexuum; leguntur a suggestis quae nexum ostendunt, non ab applicatione.
- Editio `index.php` (si eam hospitaris) servitorem proprium, tesseram administratoris et fasciculum opinionum habet; pars paginae staticae non est.
- Nota de editione `index.php`: **data in servitore servat** (quaestionaria, opiniones visitatorum in `data/feedback.txt`: nomen facultativum, aestimatio, nuntius, quaestionarium), itaque dictum "sine telemetria" ad ea valet quae applicatio tertiis mittit, non ad data quae servitor tuus accipit. Formula opinionum editionis servitoris (in 8 linguis) notam de secreto ostendit: data in servitore instantiae servantur et ab administratore legi possunt, et deletio ab administratore petitur. Si editionem servitoris publice hospitaris, tu es operator datorum (GDPR): visitatores informa, dele ad petitionem (bottonus deletionis in schermo opinionum vel fasciculus `data/feedback.txt`) neque nuntios diutius serva quam necesse est.
- **Installatio editionis servitoris (clavis institutionis):** "primus visitator fit administrator" iam non fieri potest. Prima tessera creanda *clavem institutionis* (setup key) postulat quae in servitore tantum exstat: fasciculum `setup.key` iuxta `index.php` (vel `../undava-setup.key`, extra radicem interretialem, tutius) cum saltem 12 signis fortuitis, vel variabilem ambientis `UNDAVA_SETUP_KEY`. Sine clavi institutio recusatur; `setup.key` in directorio applicationis post institutionem sponte delet. Clavis in fenestra "Institutio administratoris" inseritur. Conatus falsi per IP retardantur.

## Localiter / sine retis exsequi

`index.html` descarrica et in navigatro aperi; editio statica sine interrete operatur. Editio servitoris PHP 7.4+ et directorium `data` scriptibile postulat, secundum caput `index.php`.

## Licentia

MIT — vide fasciculum LICENSE

## Notae mercatoriae

Kahoot! nota mercatoria domini sui est; Undava cum Kahoot! non coniungitur et nomen tantum descriptive adhibetur ("ad exemplum…"). Alia nomina mercatoria commemorata dominorum suorum sunt.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Undava ("Quaestiones sine finibus") est ludus quaestionum ad exemplum Kahoot in uno fasciculo HTML: quaestionaria cum quattuor generibus quaestionum crea, Solus vel per vices instrumento tradito lude, JSON importa/exporta et rota fortuita utere. Interfacies in 8 linguis. Quaestionaria in localStorage servantur; pagina statica nullas petitiones ad tertios facit. Editio servitoris PHP separata (`index.php`) in repositorio facultates addit quae servitorem requirunt.

## Auditio

Auditio: 2026-10-10 (secunda series: 2026-10-11, clavis institutionis pro administratore initiali, nota GDPR pro opinionibus, nomina accessibilia in formula opinionum) — in navigatro verificata (nullis erroribus JS, axe WCAG 2.1 AA in omnibus schermis — domus, bibliotheca, editor, ludus, rota, manuale, importatio, optiones — 0 problemata gravia/critica post correctionem etichettarum editoris, contrastus et indicis capitulorum manualis); `index.php` `php -l` transit, et eaedem correctiones etiam in editione PHP applicatae sunt.

## Historia / Tabula mutationum

### 2.2.0 — 2026-10-27

- Importatio cursuum Fabricae (`.course.json`, `.fabrica.fff.json`); quaestiones numericae cum tolerantia transeunt. Editio servitoris `index.php` non mutata est.

### 2.1.0 — 2026-10-27
- Modus praesentationis (textus magnus et pantheona plena; bottonus, optio et clavis `P`).
- Importatio ex CSV cum iisdem columnis ac Fabrica, cum exemplari; quattuor quaestionaria exemplaria in lingua Romanica (31 quaestiones, ab AI scriptae, non recognitae).
- Correctio: receptaculum donationis iam vectam ludi non impedit quominus clicetur.
- Textus in 8 linguis (fr/it/es/pt/de/hu automatici sunt, a nativis non verificati). Probatio: `tests/v21.test.mjs` (60 verificationes).

### 2.0.0 — 2026-10-26

- **Ludus vivus localis, sine servitore** (modus novus in ordinatione ludi): hoc instrumentum est hospes et ludentes e telephonis suis per codicem QR/textualem accedunt (WebRTC, modulus `p2p` kit). Hospes quaestionem et tabulam ordinis ostendit; telephona optiones et eventum uniuscuiusque ludentis ostendunt; puncta (celeritas + series) ab hospite computantur. In eadem rete operatur, pro parvis coetibus (~12); magnae classes adhuc editione servitoris utuntur. Inscriptiones IP inter instrumenta coniuncta visibiles sunt.
- Correctio: in "Pass & play" cum duobus pluribusve ludentibus, tabula punctorum non iam progressum ad quaestionem sequentem impediebat.

### 1.2.7 — 2026-10-23
- Robur: quaestionaria localiter servata corrupta (elementa nulla, sine quaestionibus, genera falsa) initio iisdem regulis ac in importatione validantur, loco bibliothecae frangendae.

### 1.2.6 — 2026-10-23

- Claves repositionis localis nunc praefixo `undava.` utuntur (`FFF.store.migrate` initio, ante omnem lectionem): data exstantia sponte servantur, et exemplaria subsidiaria vetera `.fff.json` adhuc importari possunt.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterationes, protectio contra clickjacking.

### 1.2.2 — 2026-10-22
- Arcae confirm() natae (relinquere editorem cum mutationibus non servatis, quaestionarium delere, ludum relinquere) dialogo accessibili in lingua praesenti substitutae sunt.
- Exacte unum H1: visus impressionis quaestionarii H2 eiusdem aspectus utitur.
- Mobile: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Subsidium datorum et etichettatio (fff-kit).

- 1.0.1 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- **11 Octobris 2026** (series 7) — `script-src` per haesionem SHA-256 loco `'unsafe-inline'`; logo "Undava" (Domus), nexus "← retro" et commutator soni nunc per Tab attingi et per Enter/Space activari possunt (antea per claviaturam accessibiles non erant); Escape fenestras modales claudit; probatum (0 errores/CSP, axe 0 violationes in 1280×800 et 360×740). `index.php` (editio servitoris) non est modificatum.
- **11 Octobris 2026** — optima personalia pro quaestionario in modo Solus, bottonus "Errores iterare" in fine (textus in 7 linguis); in navigatro probatum (0 errores JS, axe-core 0 violationes in 1280×800 et 360×740).
- **11 Octobris 2026** — series verificationis: in navigatro iterum verificatum (nullis erroribus JS, axe-core 0 violationes in 1280×800 et 360×740, nullo excessu horizontali); nullae mutationes codicis in `index.html` necessariae fuerunt. Applicatio numerum versionis non habet.
