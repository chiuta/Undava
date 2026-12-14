# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Soñki yañartma:** 2026 senesi noyabrniñ 22-si

**Vaziyet:** sabit · **Oflayn:** tam

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kahoot ruhunda bir viktorina oyunı — "Sıñırsız Viktorina", bir HTML dosyasında.

**Canlı:** https://chiuta.github.io/Undava/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Undava — viktorina oyunıdır: öz viktorinalarıñıznı yaratasıñız ve yalıñız yaki dostlarıñız ile bir cihazda oynaysıñız. Ilova özüni "oflayn, bedava, esaplar yok, reklama yok, telemetriya yok" dep tasvirley. Arayüz 8 tilde. Depoda ayrıca `index.php` — server nusha (dosya esaslı saqlama, SQL malümat bazası yok) bar; ol dosya başlığında ve ilova ichindeki qılavuzda tasvirlenir; GitHub Pages sahifesi ise statik nusha `index.html`dir.

## İmkânlar

- **Oyun:** viktorina kitaphanesi (demo viktorinalar ile), qıdıruv ve tizüv (Original, Ad A-Z, Sual sayısı), **Yalıñız (Solo)** ve **Sıra ile** oyun rejimleri (bir cihazda bir qaç oyuncı), suallerniñ ve variantlarnıñ qarıştırılması, soñunda cevaplarnıñ közden keçirilmesi.
- Her viktorina içün **şahsiy rekord** (Solo rejimi): eñ yahşı netice yerli olaraq saqlanır ve viktorina kartında körüne; onı keçseñiz soñunda "Yañı rekord!" peyda ola, **Hatalarnı tekrarla** tuvmesi ise tek yañlış cevap bergen sualleriñizni tekrar oynatır (rekordnı deñiştirmey).
- **Yaratuv:** adı ve tasviri olğan viktorina redaktorı, dört sual türü — Çoq secimli (4 variant), Doğru / Yañlış, Serbest cevap (qabul etilgen variantlar ile), Sayılı (tolerantlıq ile) —, Standart yaki Çift balllandırma, sual başına vaqıt, sualnı kopiyalav.
- Viktinalarnı JSON dosyaları olaraq **İçeri aluv / Dışarı çıqaruv** ("Çıqar", "Episini saqla", "İçeri al"), basıp çıqaruv.
- **Baht çarhı:** adlardan yaki variantlardan tesadüfiy saylav (Çevir, Qarıştır, Sıfırla, ğalibni çıqaruv imkânı).
- Ilova ichindeki qullanuv qılavuzı (Tez qılavuz, Qullanıcı qılavuzı, İdareci qılavuzı).
- Ayarlar: til, ses.
- Eş zamanlı canlı oyun imkânları, müstaqil tema ve tamaşacılar faaliyetleri ilova ichindeki qılavuzda statik sahifege degil, server nushasına (`index.php`) ait olaraq tasvirlenir.
- Tiller: romen, ingliz, fransuz, italyan, ispan, portugal, alman, macar.
- **Alıp barıcı rejimi (2.1.0):** oyun çubuğındaki 📺 tuvmesi (ayrıca Ayarlarda ve oyun vaqtında `P` tuşı) sualni, cevaplarnı, sayğıçnı, neticelerni, balllar cedvelini ve podiumnı proyektor yaki televizor içün büyütir ve brauzerden tam ekran soray (brauzer ret etse, tek büyükçe yerleşim qullanıla). Saylav hatırlanır. Ol, diger oyuncılar bir ekranda yaki öz telefonlarında olğan oyunnıñ (canlı oyun) alıp barıcı cihazı içün mülahaza etilgen; ölçeklendirme tek eñi en az 900 px olğan pencerelerde qullanıla.
- **CSV'den içeri aluv (2.1.0):** "İçeri al" **Fabrica ile aynı sutunlarğa** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; ayırıcı `,` `;` yaki tabulyatsiya; RFC 4180 tırnaqlav; UTF-8 BOM qabul etile) sahip `.csv` dosyasını yaki yapıştırılğan CSV'ni qabul ete; ayrıca endirilebilir şablon bar. Tanılğan türler: `unic` (çoq secimli), `adevarat-fals`, `scurt` (variantlar `|` ile ayırıla) ve `numeric` (`greșit1` sutunı tolerantlıqtır). Diger türlerniñ (çoqlu, boşluq toldurma, tizüv, eşleştirme) satırları ve tamam olmağan satırlar atlanıp mesajda sayıla. Dosya adı viktorina başlığı ola; adetiy sıñırlar qullanıla (100 sual, metin uzunlıqları). **Fabrica** ayrıca Undava içün doğrudan JSON çıqara bile ("Quiz for Undava"); mevcut JSON içeri aluv onı oquy; bu nusha Fabrica'nıñ `.course.json` dosyasını özü oqumay.
- **Fabrica'dan içeri aluv (2.2.0):** "İçeri al" ayrıca Fabrica'nıñ `.course.json` dosyasını (yaki `.fabrica.fff.json` yedegini) qabul ete: ders ve soñki imtihan suallerı bir yaki daha çoq viktorinağa (herbiri 100 sual) çevrile. Çevrilgenler: bir secimli, doğru/yañlış, qısqa cevap, sayılı (tolerantlıq ile) ve **bir** boşluqlı boşluq toldurma. **Atlanğan ve sayılğanlar** (Undava'da muqabili yoq): çoq secim, tizüv, cüt eşleştirme, bir qaç boşluqlı boşluq toldurma, metni 200'den yaki cevapları 90 işaretten uzun sualler, yañlış variantı olmağan bir secimli sualler. Markdown (qalın, bağlantılar, `{gl:}` / `{ev:}` işaretleri) adiy metinge indirgenir. Fabrica 2.1.0 kodu ile yaratılğan dosya ile sınaldı (`tests/fixtures/`); yañı arayüz metinleri 8 tilde (FR/IT/ES/PT/DE/HU maşina tercümesi, ana tilini bilgenler tarafından közden keçirilmegen).
- **Romence demo bankası (2.1.0):** dört demo viktorina daha ("DEMO · RO", 31 sual: Romaniya - coğrafiya, Romaniya - tarih, romen edebiyatı, ilim ve tabiat), bazı cevaplar içün izahatlar ile. Olar **tek romence** mevcut (diger arayüz tilleri içün kitaphanede bir not körüne). **Suallerni bir yapay zekâ yardımcısı yazğan ve muallim yaki redaktor tarafından teşkerilmegen: cidiy talim maqsatlı qullanuvdan evel teşkeriñiz.**
- **Tüzetme:** oyun vaqtında bağış tuvmesiniñ şeffaf qabı üst çubuqnı yaba ve ✕ (çıq) tuvmesini sıçqan ile basıp olmay edi; endi tek bağış bağlantısınıñ özü basuv ala. (Pek dar ekranlarda sarı tuvme yine de üst çubuq üstünde ola bile.)
- **Deñişmedi:** `index.php` server nushası ayrı kopiyadır (sürüm 1.0.1) ve bu imkânlarnı almay.

## Qullanıcı qılavuzı

1. Sahifeni açıñız; tilni ayarlardan yaki til deñiştirgiciden saylañız.
2. **Viktorina yarat** tuvmesini basıñız, ad beriñiz, "Sual ekle" tuvmesini basıñız, türni saylañız, cevaplarnı yazıñız, "Doğru"nı işaretleñiz ve "Viktorinanı saqla" tuvmesini basıñız.
3. **Oyna** tuvmesini basıñız, viktorina ve rejim saylañız (**Solo** yaki **Sıra ile**; Sıra ile rejiminde oyuncılarnı "+ Oyuncı ekle" ile ekleñiz), soñra "Başla".
4. Variantlı suallerde basıp/tuvunıp yaki klaviaturadan cevap berebilesiñiz: `1`–`4` yaki `Q`, `W`, `E`, `R`. Serbest cevaplı/sayılı suallerde "Cevap…" saasına yazasıñız.
5. Soñunda doğru cevaplar ile "Közden keçiriv"ni körebilesiñiz.
6. **Çıqar** viktorinanı JSON dosyasına saqlay; "Episini saqla" episini çıqara; **İçeri al** JSON dosyasını yükley (içeri aluvda bir dosyadan en çoq 50 viktorina qabul etile).
7. **Çarh**: her satırğa bir unsur yazıñız, "Çevir" tuvmesini basıñız.
8. Tam qılavuz içün **Qılavuz** tuvmesini basıñız.

## Mahremiyet ve ağ

- **Yerli saqlama:** `localStorage`, açar `undava.quiz_v1` (viktorinalarıñız, til, ses ayarı ve ilh.), `undava.quiz_v1_spin` (Çarhnıñ unsurları) ve `undava.quiz_v1_best` (şahsiy rekordlar). Sayt malümatlarını silseñiz, yerli viktorinalar yoq ola; JSON çıqaruvından faydalanıñız.
- **Ağ:** sahife başqa saytlardan skriptler, yazı türleri yaki suretler yüklemey (CSP: `default-src 'self'`, `connect-src 'self'`). Kodda yalğız `fetch` aynı saytta `index.php?asset=manifest` adresine barır ve "server nushası"nı açqanıñızda qullanıla; PHP işletmegen statik hostingde bu teşkerüv muvafaqiyetsiz ola ve ilova quruv qılavuzını köstere.
- Open Graph meta etiketleri bağlantı ögrenüv içün `chiuta.github.io` üzerindeki suretlerge işaret ete; olarnı ilova degil, bağlantını köstergen platformalar oquy.
- `index.php` nushasınıñ (hostinglesiñiz) öz serveri, idareci parolı ve fikir-mülahaza dosyası bar; o statik sahifeniñ qısmı degil.
- `index.php` nushası aqqında not: o **malümatnı serverde saqlay** (viktorinalar, `data/feedback.txt` dosyasında ziyaretçi fikirleri: ihtiyariy ad, baalav, mesaj, viktorina); şuña köre "telemetriya yok" şiarı ilovanıñ üçünci taraflarğa yibergenine ait, serveriñiz alğan malümatqa degil. Server nushasınıñ fikir-mülahaza formasında (8 tilde) mahremiyet notu körsetile: malümat nusha serverinde saqlana ve idareci tarafından oqula bile, silüv ise idareciden istenile. Server nushasını umumiy hostingleseñiz, malümat operatorı siz (GDPR): ziyaretçilerni haberdar etiñiz, talap üzerine siliñiz (fikir-mülahaza ekranındaki silüv tuvmesi yaki `data/feedback.txt` dosyası) ve mesajlarnı lâzimdan uzun saqlamañız.
- **Server nushasını quruv (quruv açarı):** "ilk ziyaretçi idareci ola" artıq mümkün degil. İlk parolnı yaratmaq içün tek serverde mevcut *quruv açarı* kerek: `index.php` yanında en az 12 tesadüfiy işaretli `setup.key` dosyası (yaki daha emniyetli, web kökünden tışarıdaki `../undava-setup.key`) yaki `UNDAVA_SETUP_KEY` muhit deñişkeni. Açar olmasa, quruv ret etile; ilova dizinindeki `setup.key` quruvdan soñra avtomatik silinir. Açar "İdareci quruvı" penceresine kirsetile. Yañlış denemeler IP başına yavaşlatıla.

## Yerli olaraq / oflayn işletüv

`index.html` dosyasını indiriñiz ve brauzerde açıñız; statik nusha internetsiz işley. Server nushası `index.php` başlığına köre PHP 7.4+ ve yazılabilir `data` dizini talap ete.

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Ticaret markaları

Kahoot! — sahibiniñ ticaret markasıdır; Undava Kahoot! ile bağlı degil ve ad tek tasvirlev içün qullanıla ("…ruhunda"). Zikir etilgen diger ticaret adları sahiplerine aittir.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Undava ("Sıñırsız Viktorina") — bir HTML dosyasında Kahoot tarzı viktorina oyunı: dört sual türü ile viktorinalar yaratıñız, Solo yaki sıra ile oynañız, JSON içeri alıñız/çıqarıñız ve tesadüfiy çarhtan faydalanıñız. 8 tilli arayüz. Viktorinalar localStorage'da saqlana; statik sahife üçünci taraflarğa talap yapmay. Depodaki ayrı PHP server nushası (`index.php`) server kerek olğan imkânlarnı qoşa.

## Teşkerüv

Teşkerüv: 2026-10-10 (ikinci devre: 2026-10-11, ilk idareci içün quruv açarı, fikir-mülahaza içün GDPR notu, fikir-mülahaza formasında erişilebilir adlar) — brauzerde doğrulandı (JS hataları yoq, barça ekranlarda — baş sahife, kitaphane, redaktor, oyun, çarh, qılavuz, içeri aluv, ayarlar — axe WCAG 2.1 AA; redaktor etiketleri, kontrast ve qılavuz mündericesi tüzetilgenden soñ 0 cidiy/kritik mesele); `index.php` `php -l` teşkerüvinden keçe, ve aynı tüzetmeler PHP nushasına da qullanılğan.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27

- Fabrica kurslarınıñ içeri aluvı (`.course.json`, `.fabrica.fff.json`); tolerantlıqlı sayılı sualler köçürile. `index.php` server nushası deñişmedi.

### 2.1.0 — 2026-10-27
- Alıp barıcı rejimi (büyük metin ve tam ekran; tuvme, ayar ve `P` tuşı).
- Fabrica ile aynı sutunlar ve şablon ile CSV'den içeri aluv; romence dört demo viktorina (31 sual, yapay zekâ yazğan, teşkerilmegen).
- Tüzetme: bağış qabı artıq oyun çubuğındaki basuvlarnı tosmay.
- 8 tilde metinler (fr/it/es/pt/de/hu avtomatik, ana tilini bilgenler tarafından doğrulanmağan). Sınav: `tests/v21.test.mjs` (60 teşkerüv).

### 2.0.0 — 2026-10-26

- **Yerli canlı oyun, serversiz** (oyun quruvında yañı rejim): bu cihaz alıp barıcıdır, oyuncılar telefonlarından QR/metin kodu ile qoşula (WebRTC, kitniñ `p2p` modulü). Alıp barıcı sualni ve liderler cedvelini köstere; telefonlar variantlarnı ve her oyuncınıñ neticesini köstere; balllandırma (sür'at + serie) alıp barıcı tarafından esaplana. Bir ağda, kiçik gruppalar (~12) içün işley; büyük sınıflar içün yine server nushası qullanıla. IP adresleri bağlanğan cihazlar arasında körüne.
- Tüzetme: eki yaki daha çoq oyuncılı "Pass & play" rejiminde balllar cedveli endi soñraki sualge keçüvni tosmay edi.

### 1.2.7 — 2026-10-23
- Metinlik: yerli olaraq saqlanğan bozuq viktorinalar (null yazuvlar, sualsız, yañlış türler) kitaphanenı bozmaq yerine, başlanğıçta içeri aluvdaki ile aynı qaideler ile teşkerile.

### 1.2.6 — 2026-10-23

- Yerli saqlama açarları endi `undava.` ögsözünü qullanalar (başlanğıçta, er bir oquvdan evel `FFF.store.migrate`): mevcut malümat avtomatik saqlana, eski `.fff.json` yedekleri ise yine içeri alına bile.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: tuvunuv hedefleri ve eñ az metin ölçüsi

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ge qarşı qorçalav.

### 1.2.2 — 2026-10-22
- Yerli confirm() qutuları (saqlanmağan deñişikliklerle redaktordan çıquv, viktorinanı silüv, oyundan çıquv) cari tilde erişilebilir diyalog ile deñiştirildi.
- Tam bir H1: viktorinanıñ basıp çıqaruv körünişi aynı körünişli H2 qullana.
- Mobil: 12 px'ten kiçik metin yoq ve tuvunuv hedefleri en az 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Malümat yedeklemesi ve etiketlev (fff-kit).

- 1.0.1 — 2026-10-12: sürüm ve soñki yañartma tarihi ilovada köstere
- **2026 senesi oktyabrniñ 11-i** (7-nci devre) — `'unsafe-inline'` yerine SHA-256 hash esaslı `script-src`; "Undava" logotipi (Baş sahife), "← keri" bağlantıları ve ses deñiştirgici endi Tab ile erişilebilir ve Enter/Boşluq ile faalleştirile (evel klaviaturadan erişilmey edi); Escape modal pencerelerni yaba; sınaldı (0 hata/CSP, 1280×800 ve 360×740'ta axe 0 ihlal). `index.php` (server nushası) deñiştirilmedi.
- **2026 senesi oktyabrniñ 11-i** — Solo rejiminde her viktorina içün şahsiy rekordlar, soñunda "Hatalarnı tekrarla" tuvmesi (7 tilde metinler); brauzerde sınaldı (0 JS hatası, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **2026 senesi oktyabrniñ 11-i** — doğrulav devresi: brauzerde tekrar doğrulandı (JS hataları yoq, 1280×800 ve 360×740'ta axe-core 0 ihlal, gorizontal taşuv yoq); `index.html` içinde kod deñişikligi kerek olmadı. İlovanıñ sürüm numerası yoq.
