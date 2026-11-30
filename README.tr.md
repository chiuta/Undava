# Undava

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kahoot ruhunda bir bilgi yarışması oyunu — "Sınırsız Bilgi Yarışması", tek bir HTML dosyasında.

**Canlı:** https://chiuta.github.io/Undava/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Undava bir bilgi yarışması oyunudur: kendi yarışmalarınızı oluşturur, tek başınıza ya da arkadaşlarınızla aynı cihazda oynarsınız. Uygulama kendini "çevrimdışı, ücretsiz, hesap yok, reklam yok, telemetri yok" olarak tanımlar. Arayüz 8 dildedir. Depoda ayrıca bir sunucu sürümü olan `index.php` de bulunur (dosya tabanlı depolama, SQL veritabanı yok); bu sürüm dosya başlığında ve uygulama içi kılavuzda anlatılır; GitHub Pages üzerindeki sayfa ise statik sürüm olan `index.html`'dir.

## Özellikler

- **Oyun:** bir yarışma kitaplığı (demo yarışmalarla), arama ve sıralama (Varsayılan, Ad A-Z, Soru sayısı), **Tek kişilik (Solo)** ve **Sıralı** oyun kipleri (aynı cihazda birkaç oyuncu), soruların ve seçeneklerin karıştırılması, sonunda yanıtların gözden geçirilmesi.
- Yarışma başına **kişisel rekor** (Solo kipi): en iyi skor yerel olarak kaydedilir ve yarışma kartında görünür; rekoru geçtiğinizde sonda "Yeni rekor!" görünür, **Hataları yeniden dene** düğmesi ise yalnızca yanlış yanıtladığınız soruları yeniden oynatır (rekoru değiştirmeden).
- **Oluşturma:** başlık ve açıklamalı bir yarışma düzenleyicisi, dört soru türü — Çoktan seçmeli (4 seçenek), Doğru / Yanlış, Serbest yanıt (kabul edilen çeşitlemelerle), Sayısal (toleransla) —, Standart veya Çift puanlama, soru başına süre, soru çoğaltma.
- Yarışmaları JSON dosyaları olarak **İçe / Dışa aktarma** ("Dışa aktar", "Tümünü kaydet", "İçe aktar"), yazdırma.
- **Şans çarkı:** adlardan veya seçeneklerden rastgele seçici (Çevir, Karıştır, Sıfırla, kazananı çıkarma seçeneği).
- Uygulama içi kullanım kılavuzu (Hızlı kılavuz, Kullanıcı kılavuzu, Yönetici kılavuzu).
- Ayarlar: dil, ses.
- Eşzamanlı canlı oyun özellikleri, bağımsız tema ve izleyici etkinlikleri, uygulama içi kılavuzda statik sayfaya değil sunucu sürümüne (`index.php`) ait olarak anlatılır.
- Diller: Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca, Macarca.
- **Sunucu kipi (2.1.0):** oyun çubuğundaki 📺 düğmesi (ayrıca Ayarlar'da ve oyun sırasında `P` tuşu) soruyu, yanıtları, sayacı, sonuçları, skor tablosunu ve podyumu bir projektör veya TV için büyütür ve tarayıcıdan tam ekran ister (tarayıcı reddederse yalnızca daha büyük yerleşim uygulanır). Seçim hatırlanır. Diğer oyuncuların tek bir ekranda veya telefonlarında olduğu bir oyunun (canlı oyun) ev sahibi cihazı için tasarlanmıştır; ölçekleme yalnızca en az 900 px genişliğindeki pencerelerde uygulanır.
- **CSV'den içe aktarma (2.1.0):** "İçe aktar", **Fabrica ile aynı sütunlara** (`tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; ayırıcı `,` `;` veya sekme; RFC 4180 tırnaklama; UTF-8 BOM kabul edilir) sahip bir `.csv` dosyasını veya yapıştırılmış CSV'yi kabul eder; ayrıca indirilebilir bir şablon sunar. Tanınan türler: `unic` (çoktan seçmeli), `adevarat-fals`, `scurt` (çeşitlemeler `|` ile ayrılır) ve `numeric` (`greșit1` sütunu toleranstır). Diğer türlerdeki (çoklu, boşluk doldurma, sıralama, eşleştirme) satırlar ile eksik satırlar atlanır ve iletide sayılır. Dosya adı yarışmanın başlığı olur; olağan sınırlar geçerlidir (100 soru, metin uzunlukları). **Fabrica** ayrıca doğrudan Undava için JSON dışa aktarabilir ("Quiz for Undava"); mevcut JSON içe aktarma bunu okur; bu sürüm Fabrica'nın `.course.json` dosyasını kendisi okumaz.
- **Fabrica'dan içe aktarma (2.2.0):** "İçe aktar" ayrıca bir Fabrica `.course.json` dosyasını (veya `.fabrica.fff.json` yedeğini) kabul eder: ders ve final sınavı soruları bir veya daha fazla yarışmaya (her biri 100 soru) dönüşür. Dönüştürülenler: tek seçimli, doğru/yanlış, kısa yanıt, sayısal (toleranslı) ve **tek** boşluklu boşluk doldurma. **Atlananlar ve sayılanlar** (Undava'da karşılığı yok): çoklu seçim, sıralama, çift eşleştirme, birden çok boşluklu boşluk doldurma, metni 200 veya yanıtları 90 karakteri aşan sorular, yanlış seçeneği olmayan tek seçimli sorular. Markdown (kalın, bağlantılar, `{gl:}` / `{ev:}` işaretleri) düz metne indirgenir. Fabrica 2.1.0 koduyla üretilmiş bir dosyayla test edildi (`tests/fixtures/`); yeni arayüz metinleri 8 dildedir (FR/IT/ES/PT/DE/HU makine çevirisidir, ana dili konuşanlarca gözden geçirilmemiştir).
- **Rumence demo bankası (2.1.0):** dört demo yarışma daha ("DEMO · RO", 31 soru: Romanya - coğrafya, Romanya - tarih, Rumen edebiyatı, bilim ve doğa), bazı yanıtlar için açıklamalarla. Bunlar **yalnızca Rumence** olarak bulunur (diğer arayüz dilleri için kitaplıkta bir not görünür). **Sorular bir yapay zekâ asistanı tarafından yazılmıştır ve bir öğretmen ya da editör tarafından denetlenmemiştir: ciddi eğitim amaçlı kullanımdan önce doğrulayın.**
- **Düzeltme:** oyun sırasında bağış düğmesinin saydam kapsayıcısı üst çubuğu örtüyor ve ✕ (çık) düğmesini fareyle tıklanamaz hale getiriyordu; artık yalnızca bağış bağlantısının kendisi tıklama alır. (Çok dar ekranlarda sarı düğme yine de üst çubuğun üzerinde durabilir.)
- **Değişmedi:** `index.php` sunucu sürümü ayrı bir kopyadır (sürüm 1.0.1) ve bu özellikleri almaz.

## Kullanım kılavuzu

1. Sayfayı açın; dili ayarlardan veya dil anahtarından seçin.
2. **Yarışma oluştur**'a basın, bir başlık verin, "Soru ekle"ye basın, türü seçin, yanıtları yazın, "Doğru"yu işaretleyin ve "Yarışmayı kaydet"e basın.
3. **Oyna**'ya basın, bir yarışma ve bir kip seçin (**Solo** veya **Sıralı**; Sıralı kipte oyuncuları "+ Oyuncu ekle" ile ekleyin), ardından "Başlat".
4. Seçenekli sorularda tıklayarak/dokunarak ya da klavyeden yanıt verebilirsiniz: `1`–`4` veya `Q`, `W`, `E`, `R`. Serbest yanıtlı/sayısal sorularda "Yanıt…" alanına yazarsınız.
5. Sonunda doğru yanıtlarla birlikte "Gözden geçirme"yi görebilirsiniz.
6. **Dışa aktar** bir yarışmayı JSON dosyasına kaydeder; "Tümünü kaydet" hepsini dışa aktarır; **İçe aktar** bir JSON dosyası yükler (içe aktarırken tek dosyadan en fazla 50 yarışma kabul edilir).
7. **Çark**: her satıra bir öğe yazın, "Çevir"e basın.
8. Tam kılavuz için **Kılavuz**'a basın.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, anahtar `undava.quiz_v1` (yarışmalarınız, dil, ses ayarı vb.), `undava.quiz_v1_spin` (Çark'ın öğeleri) ve `undava.quiz_v1_best` (kişisel rekorlar). Site verilerini silerseniz yerel yarışmalar kaybolur; JSON dışa aktarmayı kullanın.
- **Ağ:** sayfa başka sitelerden betik, yazı tipi veya görsel yüklemez (CSP: `default-src 'self'`, `connect-src 'self'`). Koddaki tek `fetch`, aynı sitedeki `index.php?asset=manifest` adresine gider ve "sunucu sürümü"nü açtığınızda kullanılır; PHP çalıştırmayan statik bir barındırmada bu denetim başarısız olur ve uygulama bir kurulum kılavuzu gösterir.
- Open Graph meta etiketleri, bağlantı önizlemeleri için `chiuta.github.io` üzerindeki görsellere işaret eder; bunları uygulama değil, bağlantıyı gösteren platformlar okur.
- `index.php` sürümünün (barındırırsanız) kendi sunucusu, yönetici parolası ve geri bildirim dosyası vardır; statik sayfanın parçası değildir.
- `index.php` sürümüyle ilgili not: **verileri sunucuda saklar** (yarışmalar, `data/feedback.txt` içinde ziyaretçi geri bildirimleri: isteğe bağlı ad, derecelendirme, ileti, yarışma); bu nedenle "telemetri yok" sloganı, uygulamanın üçüncü taraflara gönderdiği şeyler için geçerlidir, sunucunuzun aldığı veriler için değil. Sunucu sürümünün geri bildirim formu (8 dilde) bir gizlilik notu gösterir: veriler örneğin sunucusunda tutulur ve yönetici tarafından okunabilir, silme ise yöneticiden istenir. Sunucu sürümünü herkese açık barındırırsanız veri işleyen sizsiniz (GDPR): ziyaretçileri bilgilendirin, talep üzerine silin (geri bildirim ekranındaki silme düğmesi veya `data/feedback.txt` dosyası) ve iletileri gerekenden uzun süre saklamayın.
- **Sunucu sürümünün kurulumu (kurulum anahtarı):** "ilk ziyaretçi yönetici olur" artık mümkün değildir. İlk parolayı oluşturmak için yalnızca sunucuda bulunan bir *kurulum anahtarı* gerekir: `index.php`'nin yanında en az 12 rastgele karakterli bir `setup.key` dosyası (veya daha güvenli olan, web kökünün dışındaki `../undava-setup.key`) ya da `UNDAVA_SETUP_KEY` ortam değişkeni. Anahtar yoksa kurulum reddedilir; uygulama dizinindeki bir `setup.key` kurulumdan sonra otomatik olarak silinir. Anahtar "Yönetici kurulumu" penceresine girilir. Hatalı denemeler IP başına yavaşlatılır.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; statik sürüm internetsiz çalışır. Sunucu sürümü, `index.php` başlığına göre PHP 7.4+ ve yazılabilir bir `data` dizini gerektirir.

## Lisans

MIT — LICENSE dosyasına bakın

## Ticari markalar

Kahoot! sahibinin ticari markasıdır; Undava, Kahoot! ile bağlantılı değildir ve ad yalnızca betimleyici olarak kullanılır ("…ruhunda"). Anılan diğer ticari adlar sahiplerine aittir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Undava ("Sınırsız Bilgi Yarışması"), tek bir HTML dosyasında Kahoot tarzı bir bilgi yarışması oyunudur: dört soru türüyle yarışmalar oluşturun, Solo veya sırayla oynayın, JSON içe/dışa aktarın ve rastgele bir çark kullanın. 8 dilli arayüz. Yarışmalar localStorage'da tutulur; statik sayfa üçüncü taraflara istek yapmaz. Depodaki ayrı bir PHP sunucu sürümü (`index.php`), sunucu gerektiren özellikleri ekler.

## Denetim

Denetim: 2026-10-10 (ikinci tur: 2026-10-11, ilk yönetici için kurulum anahtarı, geri bildirim için GDPR notu, geri bildirim formunda erişilebilir adlar) — tarayıcıda doğrulandı (JS hatası yok, tüm ekranlarda — ana sayfa, kitaplık, düzenleyici, oyun, çark, kılavuz, içe aktarma, ayarlar — axe WCAG 2.1 AA; düzenleyici etiketleri, kontrast ve kılavuzun içindekiler tablosu düzeltildikten sonra 0 ciddi/kritik sorun); `index.php`, `php -l` denetimini geçer ve aynı düzeltmeler PHP sürümüne de uygulanmıştır.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27

- Fabrica derslerinin içe aktarılması (`.course.json`, `.fabrica.fff.json`); toleranslı sayısal sorular aktarılır. `index.php` sunucu sürümü değişmedi.

### 2.1.0 — 2026-10-27
- Sunucu kipi (büyük metin ve tam ekran; düğme, ayar ve `P` tuşu).
- Fabrica ile aynı sütunlarla ve bir şablonla CSV'den içe aktarma; Rumence dört demo yarışma (31 soru, yapay zekâ yazımı, denetlenmemiş).
- Düzeltme: bağış kapsayıcısı artık oyun çubuğundaki tıklamaları engellemez.
- 8 dilde metinler (fr/it/es/pt/de/hu otomatiktir, ana dili konuşanlarca doğrulanmamıştır). Test: `tests/v21.test.mjs` (60 denetim).

### 2.0.0 — 2026-10-26

- **Yerel canlı oyun, sunucusuz** (oyun kurulumunda yeni kip): bu cihaz ev sahibidir, oyuncular telefonlarından bir QR/metin koduyla katılır (WebRTC, kitin `p2p` modülü). Ev sahibi soruyu ve skor tablosunu gösterir; telefonlar seçenekleri ve her oyuncunun sonucunu gösterir; puanlama (hız + seri) ev sahibi tarafından hesaplanır. Aynı ağda, küçük gruplar (~12) için çalışır; büyük sınıflar yine sunucu sürümünü kullanır. IP adresleri bağlı cihazlar arasında görünür.
- Düzeltme: iki veya daha çok oyunculu "Pass & play" kipinde skor tablosu artık sonraki soruya geçmeyi engellemiyordu.

### 1.2.7 — 2026-10-23
- Sağlamlık: yerel olarak kaydedilmiş bozuk yarışmalar (null girdiler, sorusuz, yanlış türler), kitaplığı bozmak yerine başlangıçta içe aktarmadakiyle aynı kurallarla doğrulanır.

### 1.2.6 — 2026-10-23

- Yerel depolama anahtarları artık `undava.` önekini kullanır (başlangıçta, herhangi bir okumadan önce `FFF.store.migrate`): mevcut veriler otomatik olarak korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma.

### 1.2.2 — 2026-10-22
- Yerel confirm() kutuları (kaydedilmemiş değişikliklerle düzenleyiciden çıkma, yarışma silme, oyundan çıkma) geçerli dilde erişilebilir bir iletişim kutusuyla değiştirildi.
- Tam olarak bir H1: bir yarışmanın yazdırma görünümü aynı görünüme sahip bir H2 kullanır.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

- 1.1.0 — 2026-10-14: Veri yedekleme ve etiketleme (fff-kit).

- 1.0.1 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- **11 Ekim 2026** (7. tur) — `'unsafe-inline'` yerine SHA-256 karma tabanlı `script-src`; "Undava" logosu (Ana sayfa), "← geri" bağlantıları ve ses anahtarına artık Tab ile ulaşılabilir ve Enter/Boşluk ile etkinleştirilebilir (önceden klavyeyle erişilemiyordu); Escape kipli pencereleri kapatır; test edildi (0 hata/CSP, 1280×800 ve 360×740'ta axe 0 ihlal). `index.php` (sunucu sürümü) değiştirilmedi.
- **11 Ekim 2026** — Solo kipinde yarışma başına kişisel rekorlar, sonda "Hataları yeniden dene" düğmesi (7 dilde metinler); tarayıcıda test edildi (0 JS hatası, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **11 Ekim 2026** — doğrulama turu: tarayıcıda yeniden doğrulandı (JS hatası yok, 1280×800 ve 360×740'ta axe-core 0 ihlal, yatay taşma yok); `index.html` içinde kod değişikliği gerekmedi. Uygulamanın sürüm numarası yoktur.
