# Paylaşım Önizleme Görselleri + Sosyal Medya Klipleri — Plan

> Kalıcı yayılım planı (`video-sitewide-plan.md` ile aynı tür). Anlık durum
> — hangi dalga bitti, sırada ne var — `.claude/NEXT_SESSION.md`'dedir; bu
> dosyada commit hash / "şu an ne yapıyoruz" bilgisi TUTULMAZ.

## 0. Neden bu plan var — ve neyi YAPMIYORUZ

Çıkış noktası dışarıdan gelen bir öneriydi: "siteye HyperFrames ile video üret,
GSAP/Lottie ile canlı animasyon ekle". Öneri projeye karşı ölçüldü
(2026-10-11) ve üç şey ortaya çıktı:

| Ölçüm | Sonuç |
|---|---|
| Sitede animasyon kütüphanesi | **Sıfır** — ve açık yok: 571 kod bloğuna karşı 744 animasyon, 466 `@keyframes`, kapsam %100 |
| Sitede film (`video-scene`) | 35 veri dosyasında **~450 tanım**; iki dilli, etkileşimli, 0 bayt medya |
| Paylaşım önizleme görseli (`og:image`) | **Hiç yoktu**; `twitter:card` = `summary` — paylaşılan her link görselsiz çıkıyordu |

Bundan çıkan iki karar:

1. **Ders anlatımının içine MP4 GÖMÜLMEZ** (tek istisna: dersin başındaki
   tanıtım videosu, bkz. CLAUDE.md §11). Mevcut film bloğu dil değiştirir, sahne
   atlar, temaya uyar, XP verir ve medya dosyası taşımaz; MP4 bunların hepsini
   kaybeder. Sayfa içi GSAP/Lottie de çözülmüş bir problemi ikinci kez çözer.
   (CLAUDE.md §9.5 "Video = `video-scene` bloğu" tanımı ve §11 "dış görsel
   dosyası kullanma" kuralı aynen sürer.)
2. **Videonun yeri site DIŞIDIR**: LinkedIn / X / YouTube'da trafik çeken kısa
   klipler. Ama ondan önce daha ucuz ve her paylaşımı etkileyen eksik
   kapatılır: önizleme görseli.

**Sıra bağlayıcıdır:** önce önizleme görseli (Faz A), sonra klip (Faz B).
Görselsiz linke klip eklemek yarım iştir.

**HyperFrames / Remotion bu planda YOK.** Mevcut filmler zamanlayıcı + CSS
geçişiyle çalışır, kare-kare aranabilir bir zaman çizelgesine doğrudan
taşınmaz; ayrı bir kompozisyon hattı kurmak, kliplerin trafik getirdiği
ölçülmeden yapılmaz. Karar noktası §6'dadır.

---

## 1. Mimari — ne nerede durur

| Parça | Dosya | Not |
|---|---|---|
| Kart metinleri (başlık + kanca) | `src/data/socialCardsData.js` | İçerik burada; `*Data.js` olduğu için i18n ve içerik bütünlüğü taramaları otomatik kapsar |
| Kart üreteci | `scripts/build-og-images.mjs` | SVG zemin + gömülü yazı tipiyle metin → 1200×630 PNG. Build zincirinde `vite build`'den ÖNCE koşar |
| Yazı tipleri | `scripts/assets/fonts/` | Inter + JetBrains Mono (OFL). Depoda durur: CI ile yerel makine AYNI görseli üretir |
| Üretilen görseller | `public/og/<sayfa>-<dil>.png` | **TÜREVDİR, depoya girmez** (`.gitignore`); her build'de yeniden üretilir, değişmeyen kart önbellekten atlanır |
| Adres yardımcıları | `src/utils/seo.js` → `ogImagePath`, `ogImageUrl`, `OG_IMAGE_VERSION` | Kabuk, çalışma anı ve kapı AYNI fonksiyonu kullanır |
| Etiketler | `index.html` (şablon), `scripts/generate-static-routes.mjs` (her kabuk), `src/components/SeoMeta.jsx` (çalışma anı) | Sosyal ağ botları JS çalıştırmaz — asıl önemli olan KABUKTUR |
| Yayın kapısı | `scripts/check-dist-seo.mjs` | Her kabukta doğru `og:image` + dosya `dist/`te var + 1200×630 + boyut sınırı |
| Klip tanımları | `src/data/socialClipsData.js` | Hangi film, kanca, sahne başına kısa satır, CTA, gönderi metni |
| Klip kaydedici | `scripts/record-social-clip.mjs` | Yayınlanan sitenin GERÇEK film bloğunu kaydeder |
| Klip çıktıları | `social-out/` | **Depoya girmez** (`.gitignore`) |

### 1.1 Kart kuralları (kapı bunları zorlar)

- Her indekslenen sayfanın bir kartı olur: `headline` + `hook`, ikisi de `{tr, en}`.
- `headline` ≤ 46 karakter, `hook` ≤ 110 karakter — ama asıl sınır PİKSELDİR:
  üreteç metni gerçekten dizer, sığmayan kart build'i kırar.
- Emoji YASAK (gömülü yazı tipinde yok, boş kutu basılır).
- TR metinde yazılım terimleri İngilizce kalır (CLAUDE.md §8).
- `headline` "X nedir?" olamaz — sayfanın SÖZÜNÜ verir (ne öğreneceksin /
  hangi sorunu çözeceksin).
- `hook` somut olmalı: bir sayı, bir senaryo ya da bir sonuç. Doğrulanamayan
  sayı yazılmaz (sitede gerçekten olan şey sayılır).
- **Satır kırılımı:** başlık iki satır olmalı ve hiçbir satırda tek kelime
  kalmamalı; kancanın son satırında da tek kelime kalmamalı. Üreteç başlık
  boyutunu kancanın yüksekliğine göre seçer: kanca kısalınca başlık BÜYÜR ve
  satır başına ~19 karakteri aşan başlık üçüncü satıra düşer. Kırılımı tahmin
  etme: `npm run og:images -- --explain --only=<sayfa>` satırları yazdırır
  (görsel üretmez, birkaç saniye); temiz çıkınca `--sheet` ile görsele bak.
- Kartı henüz yazılmamış sayfa `PENDING_CARDS` listesinde durur ve SEO
  başlığından türetilen yedek kartı alır. Liste yalnızca KISALIR; kartı
  yazılmış bir sayfayı listede bırakmak da build'i kırar (ölü kayıt).

### 1.2 Klip kuralları

- Klip, sitedeki GERÇEK bir filmi gösterir (`filmId`). Konudan kopuk klip
  uydurulmaz.
- Sahne başına bir `beat`: ≤ 78 karakter, tek cümle. Filmin kendi altyazısı
  paragraf uzunluğundadır ve 3 saniyede okunmaz — klipte o gizlenir, `beat`
  gösterilir. `beats` sayısı filmin sahne sayısına EŞİT olmalıdır.
- `hook` (açılış kartı) ≤ 60 karakter: soru ya da çelişki. İlk iki saniye
  her şeydir.
- Süre hedefi 20–35 sn. Varsayılan sahne süresi 3,2 sn.
- Gönderi metni: `post.linkedin` ≤ 600, `post.x` ≤ 200 karakter. Bağlantıyı
  ve ölçüm etiketini (`utm_*`) kaydedici ekler — metne URL YAZILMAZ.
- Mülakat sekmesindeki filmler klip yapılmaz (quiz barajının arkasındadır).
- CLAUDE.md §25: klip bir pratik alanının cevabını (kusurun yeri, beklenen
  status kodu) göstermez. `/qa-shop` klibi dükkânı tanıtır, avı çözmez.
- **Filmin EKRANA basılan her metnini doğrula, yalnızca altyazıyı değil.**
  Klipte filmin altyazısı gizlenir ama aktör etiketleri ekranda kalır ve
  altyazıyla çelişebilir. İlk incelemede iki örnek çıktı: Cypress filminin
  altyazısı "1/1 PASS" derken etiketi "48/48 PASS" yazıyordu; Postman filminin
  kodu `TypeError` derken etiketi "ReferenceError" yazıyordu. Kayıttan sonra
  karelerdeki ETİKETLERİ de oku.
- **Terimi sitenin KULLANDIĞI hâliyle yaz — tahminle değil, ölçerek.** TR
  metinde yazılım terimi İngilizce kalır (CLAUDE.md §8). İlk klip dalgalarında
  sitede HİÇ geçmeyen Türkçeleştirmeler yazılmıştı; ölçüm (TR ağacında geçiş
  sayısı): `branch` 456 / "dal" 19 / "kol" 0 · `stage` 408 / "aşama" 14 ·
  `marker` 32 / "işaretçi" 6 · `label` 59 / "etiket" 27. Emin değilsen o
  sayfanın veri dosyasında say.

---

## 2. Görev dağılımı

### 2.1 Opus — altyapı, kapılar, pilot (tek oturum)

| # | Görev | Çıktı |
|---|---|---|
| O1 | Kart üreteci + yazı tipleri + adres yardımcıları | `build-og-images.mjs`, `scripts/assets/fonts/`, `seo.js` |
| O2 | Etiketlerin üç yere bağlanması (şablon / kabuk / çalışma anı), `twitter:card` → `summary_large_image` | `index.html`, `generate-static-routes.mjs`, `SeoMeta.jsx` |
| O3 | Yayın kapısı + tarayıcı testi | `check-dist-seo.mjs`, `tests/social-preview.spec.ts` |
| O4 | Pilot kartlar (6 sayfa) + kalanların `PENDING_CARDS`'a alınması | `socialCardsData.js` |
| O5 | Klip kaydedici + doğrulama karesi (contact sheet) | `record-social-clip.mjs` |
| O6 | Pilot klip: JMeter, TR + EN, dikey (+ kare biçim kadraj doğrulaması) | `socialClipsData.js`, `social-out/jmeter-virtual-user/` |
| O7 | Klip verisi kapısı (sahne sayısı, uzunluk sınırları, film gerçekten var mı) | `record-social-clip.mjs --check`, build zinciri |
| O8 | Kural ve durum belgeleri | `CLAUDE.md`, `.claude/NEXT_SESSION.md` |

### 2.2 Sonnet — içerik yayılımı (dalga dalga)

| # | Görev | Hacim |
|---|---|---|
| S1 | Kart metinleri — Dalga 1: otomasyon araçları + diller | 12 sayfa |
| S2 | Kart metinleri — Dalga 2: API / DevOps / cloud | 15 sayfa |
| S3 | Kart metinleri — Dalga 3: temel kavramlar + özel sayfalar | 15 sayfa → `PENDING_CARDS` BOŞALIR |
| S4 | Klipler — Dalga 1 (5 sayfa) | 5 klip × 2 dil |
| S5 | Klipler — Dalga 2 (5 sayfa) | 5 klip × 2 dil |

S1–S3 birbirinden bağımsızdır ama AYNI dosyaya yazar: **paralel değil, sırayla**
koşturulur. S4–S5 kart işine bağlı değildir, S1 bittikten sonra başlayabilir.

### 2.3 Kullanıcı — hesap / kurulum gerektiren adımlar

| # | Adım | Ne zaman |
|---|---|---|
| K1 | `winget install Gyan.FFmpeg` (MP4 çıktısı için; X yalnızca MP4/MOV kabul eder) | Klip yayınlamadan önce |
| K2 | Yayından sonra önizlemeyi doğrula: LinkedIn Post Inspector (`linkedin.com/post-inspector`) + bir X taslağı | Faz A yayına çıkınca |
| K3 | Klipleri yükle (LinkedIn / X / YouTube Shorts); gönderi metni klibin yanındaki `.txt` dosyasında hazır | Her klip dalgasından sonra |
| K4 | 2 hafta sonra ölç: `utm_campaign` bazında ziyaret (analytics) + Search Console gösterim | §6 karar noktası |

---

## 3. Sayfa envanteri

### 3.1 Kart dalgaları

**Pilot (Opus, yazıldı):** `/`, `/jmeter`, `/selenium`, `/playwright`, `/sql`, `/qa-shop`

**Dalga 1 (S1):** `/cypress`, `/python`, `/typescript`, `/javascript`, `/java`,
`/appium`, `/gauge`, `/test-frameworks`, `/test-automation`, `/qa-frontend`,
`/browserstack`, `/git-github`

**Dalga 2 (S2):** `/postman`, `/bruno`, `/api-testing`, `/rest-assured`,
`/docker`, `/jenkins`, `/kubernetes`, `/kafka`, `/linux`, `/aws`, `/azure`,
`/jira`, `/security`, `/claude-ai`, `/llm-agents`

**Dalga 3 (S3):** `/what-is-testing`, `/manual-testing`, `/algorithms`,
`/advanced-algorithms`, `/qa-mentor`, `/sprint`, `/portfolio`, `/leaderboard`,
`/java-document`, `/git-document`, `/basit-backend`, `/qa-shop-spec`,
`/qa-shop-backlog`, `/qa-shop-api`, `/qa-shop-setup`

### 3.2 Klip dalgaları

**Pilot (Opus):** `/jmeter`

**Dalga 1 (S4):** `/selenium`, `/playwright`, `/sql`, `/docker`, `/git-github`

**Dalga 2 (S5):** `/cypress`, `/postman`, `/python`, `/kubernetes`, `/jenkins`

Sonraki dalgalar §6'daki ölçüm sonucuna göre açılır — körlemesine 35 sayfaya
yayılmaz.

---

## 4. Komutlar

```bash
npm run og:images                 # kartları üret (değişmeyeni atlar)
npm run og:images -- --check      # yalnızca doğrula, dosya yazma
npm run og:images -- --force      # önbelleği yok say
npm run og:images -- --explain --only=jmeter,sql      # satır kırılımını yazdır (görsel üretmez)
npm run og:images -- --sheet      # tüm kartları tek sayfada göster → social-out/og-sheet.png
npm run og:images -- --sheet --only=home,jmeter,sql   # yalnızca o sayfalar (BÜYÜK gösterir)

npm run social:clip -- --list                       # tanımlı klipler
npm run social:clip -- --check                      # klip verisini doğrula (build zincirinde koşar)
npm run social:clip -- --id jmeter-virtual-user     # TR + EN, dikey
npm run social:clip -- --id jmeter-virtual-user --lang tr --format square
npm run social:clip -- --id jmeter-virtual-user --lang tr --snap   # kayıt YOK: her sahneden bir kare (~20 sn)
```

`--snap` metni ya da kadrajı değiştirdikten sonra İLK bakılacak yerdir: tam
kayıt klip başına ~1 dakika sürer, önizleme aynı kadrajı kayıt yapmadan
gösterir (`…-snap.png`). Kayıt, önizleme temiz çıktıktan sonra yapılır.

Ön koşul: `npm ci` ve `npx playwright install chromium` (kaydedici o tarayıcıyı
ve onun kodlayıcısını kullanır). Kaydedici YAYINLANAN siteyi kaydeder: önce
`npm run build` gerekir.
Çıktı: `social-out/<id>/<id>-<dil>-<biçim>.webm` (+ FFmpeg kuruluysa `.mp4`),
`…-sheet.png` (doğrulama karesi) ve `post-<dil>.txt`.

---

## 5. Sonnet promptları

> Her prompt kendi başına yeter; sırayla, ayrı oturumlarda verilir. Bir dalga
> bitmeden sonraki verilmez.

### 5.1 — S1 / S2 / S3: kart metinleri (parametrik)

`{DALGA}` ve `{SAYFALAR}` yerine §3.1'deki değerleri koy.

````text
Görev: LearnQA.dev paylaşım önizleme kartlarının {DALGA} metinlerini yaz.

ÖNCE OKU (sırayla):
1. CLAUDE.md — özellikle §1.1 (4 maddelik doğruluk checklist'i), §8 (dil
   kuralı, Türkçeleştirilmeyen terimler tablosu), §23.2 (apostrof tuzağı),
   §24 (iç koordinasyon dili sızmaz).
2. Documents/social-preview-and-clips-plan.md — §1.1 "Kart kuralları".
3. src/data/socialCardsData.js — dosyanın tamamı. Pilot kartlar kalite
   barıdır; biçimi ve tonu onlardan al.

YAPILACAK:
Şu sayfaların her biri için bir kart yaz: {SAYFALAR}

Her sayfa için ÖNCE o sayfanın gerçek içeriğine bak — src/utils/seo.js'teki
girdisi ve src/data/ altındaki veri dosyasının sekme başlıkları. Kart sayfada
GERÇEKTEN olan bir şeyi vaat etmeli. Sayfada olmayan bir konuyu ya da
doğrulayamadığın bir sayıyı yazma.

Kart biçimi (pilotlarla aynı):
  '/sayfa': {
      mark: 'XX',                       // ≤ 4 karakter, motifteki monogram
      accent: '#rrggbb',                // isteğe bağlı; aracın tanınan rengi
      headline: { tr: "...", en: "..." },   // ≤ 46 karakter
      hook:     { tr: "...", en: "..." },   // ≤ 110 karakter
  },

Yazım kuralları:
- headline sayfanın SÖZÜNÜ verir: ne öğreneceksin / hangi sorunu çözeceksin.
  "X nedir?" YASAK. "X Eğitimi" gibi düz etiket de zayıftır.
- hook tek cümle ve somut: bir senaryo, bir sonuç ya da sitede gerçekten
  sayılabilen bir şey.
- Emoji YOK (yazı tipinde yok, boş kutu basılır — kapı reddeder).
- TR metinde yazılım terimleri İngilizce kalır: flaky, locator, fixture,
  assertion, pipeline, endpoint, defect, stack, seed... Türkçe ek alan terimde
  apostrof kullan ve dizeyi ÇİFT TIRNAKLA yaz ("Locator'ı"), tek tırnaklı
  dizeye apostrof koyma.
- EN metinde Türkçe karakter olmaz. TR ile EN birbirinin kelime kelime
  çevirisi olmak zorunda değil; ikisi de kendi dilinde doğal okunmalı.
- Em dash (—) kullanma; iki nokta ya da nokta kullan.

Kartını yazdığın her sayfayı aynı dosyadaki PENDING_CARDS listesinden SİL.
Listede bırakırsan build "ölü kayıt" diye kırılır.

DOĞRULAMA (her 4-5 karttan sonra, hepsi bitince tekrar):
1. node --check src/data/socialCardsData.js
2. npm run og:images            → sığmayan kartı adıyla söyler; kısalt.
   npm run og:images -- --explain --only=<yazdığın sayfalar>
   → her kartın satır kırılımını yazdırır. Uyarı (üç satırlık başlık, son
   satırda tek kelime, adres çipine dar pay) kalmayana kadar metni düzelt.
   Kancayı kısaltmak başlığı BÜYÜTÜR; kırılımı tahmin etme, bu çıktıya bak.
3. npm run og:images -- --sheet --only=<yazdığın sayfalar, virgülle>
   (sayfa adını EĞİK ÇİZGİSİZ yaz: cypress,python — ana sayfa için home)
   → social-out/og-sheet.png dosyasını AÇ ve BAK: taşan metin, boş kutu,
   üst üste binen satır var mı? Kanca tek kelimeyle üçüncü satıra mı
   düşmüş? Yazdığın her kartı gözle doğrula. "Komut hata vermedi" yeterli
   değildir. Tek seferde en çok 6 sayfa göster; fazlası küçülür ve kusur
   görünmez.
4. node scripts/check-content-integrity.mjs
5. node scripts/check-i18n-leaks.mjs
6. npm run build

DOKUNMA: scripts/build-og-images.mjs, src/utils/seo.js, pilot kartlar,
başka hiçbir veri dosyası. Üreteçte bir sorun görürsen düzeltme, raporla.

BİTİNCE: .claude/NEXT_SESSION.md'deki "Paylaşım kartları" satırını güncelle
(hangi dalga bitti, PENDING_CARDS'ta kaç sayfa kaldı). Commit ATMA; ne
yaptığını ve yukarıdaki 6 adımın sonucunu raporla. Emin olamadığın bir kart
varsa "şunu kontrol etmen gerekebilir" diye ayrıca yaz.
````

Dalga değerleri:

| Prompt | `{DALGA}` | `{SAYFALAR}` |
|---|---|---|
| S1 | Dalga 1 (otomasyon araçları ve diller) | `/cypress`, `/python`, `/typescript`, `/javascript`, `/java`, `/appium`, `/gauge`, `/test-frameworks`, `/test-automation`, `/qa-frontend`, `/browserstack`, `/git-github` |
| S2 | Dalga 2 (API, DevOps, cloud) | `/postman`, `/bruno`, `/api-testing`, `/rest-assured`, `/docker`, `/jenkins`, `/kubernetes`, `/kafka`, `/linux`, `/aws`, `/azure`, `/jira`, `/security`, `/claude-ai`, `/llm-agents` |
| S3 | Dalga 3 (temel kavramlar ve özel sayfalar) | `/what-is-testing`, `/manual-testing`, `/algorithms`, `/advanced-algorithms`, `/qa-mentor`, `/sprint`, `/portfolio`, `/leaderboard`, `/java-document`, `/git-document`, `/basit-backend`, `/qa-shop-spec`, `/qa-shop-backlog`, `/qa-shop-api`, `/qa-shop-setup` |

S3'e ek satır: "Bu dalga bitince PENDING_CARDS BOŞ olmalı. `/qa-shop-*`
kartlarında CLAUDE.md §25'e uy: dükkânı ve belgeyi tanıt, hiçbir kusurun
yerini ya da beklenen status kodunu yazma."

### 5.2 — S4 / S5: klipler (parametrik)

`{DALGA}` ve `{SAYFALAR}` yerine §3.2'deki değerleri koy.

````text
Görev: LearnQA.dev sosyal medya kliplerinin {DALGA} tanımlarını yaz ve kaydet.

ÖNCE OKU (sırayla):
1. CLAUDE.md — §1.1, §8, §23.2, §24, §25.
2. Documents/social-preview-and-clips-plan.md — §1.2 "Klip kuralları", §4.
3. src/data/socialClipsData.js — pilot klip (jmeter-virtual-user) kalite
   barıdır.
4. Pilotun çıktısına BAK: social-out/jmeter-virtual-user/ altındaki
   *-sheet.png dosyaları. Kendi kliplerin bu görünüme ulaşmalı.

YAPILACAK:
Şu sayfaların her biri için BİR klip tanımla: {SAYFALAR}

Her sayfa için:
1. Film seç. Sayfanın veri dosyasında (src/data/<sayfa>Data.js)
   type: 'video-scene' olan sabitleri listele. En güçlü KANCAYA sahip olanı
   seç: bir çelişki ("500 kullanıcı, tek satır"), sessiz bir hata ya da
   somut bir önce/sonra. Düz "X nasıl çalışır" turu en son tercihtir.
   Mülakat sekmesindeki filmleri SEÇME (quiz barajının arkasındadır).
   5-8 sahneli filmler uygundur (kapı süreyi 18-36 sn dışında reddeder).
   Filmin İDDİASINI doğrula: klip siteden çok daha geniş bir kitleye gider
   ve teknik bir yanlış orada "aslında öyle değil" yorumlarıyla karşılanır.
   Emin olamadığın bir iddia varsa o filmi SEÇME ve raporda belirt.
   (Pilotta böyle bir yanlış bulundu ve düzeltildi: JMeter 5xx yanıtını
   Assertion olmadan da FAIL sayar; PASS görünen şey 200 ile dönen hata
   sayfasıdır.)
2. Filmin hangi sekmede olduğunu bul; klibin `path` alanı o sekmenin
   adresidir (/sayfa/sekme-slug). Slug'ı
   src/data/generated/sectionSlugs.js'ten al, tahmin etme.
3. Tanımı yaz (pilotla aynı biçim): id, path, filmId, hook, beats, cta, post.

Yazım kuralları:
- hook ≤ 60 karakter: soru ya da çelişki. İzleyenin ilk iki saniyede
  durmasını sağlayan şey bu.
- beats: filmin HER sahnesi için bir satır, ≤ 78 karakter, tek cümle.
  Sayı filmin sahne sayısına EŞİT olmalı (kapı reddeder). Filmin kendi
  altyazısını kısaltarak yaz; o sahnede ekranda OLAN şeyi anlat, yeni bilgi
  uydurma.
- cta ≤ 48 karakter; iki noktayla biter (altına adres basılır).
- post.linkedin ≤ 600, post.x ≤ 200 karakter. URL ve hashtag YAZMA —
  kaydedici ekler. LinkedIn metni 3 kısa paragraf: sorun → klibin gösterdiği
  → sitede ne var.
- TR'de yazılım terimleri İngilizce; EN'de Türkçe karakter yok; emoji yok;
  em dash yok. Apostroflu TR dizeleri çift tırnakla yaz.
- Terimi KENDİN çevirme, sitenin yazdığı hâliyle yaz: branch (kol/dal değil),
  stage (aşama değil), marker (işaretçi değil), request/response (istek/cevap
  değil), label, template. Emin değilsen o sayfanın veri dosyasında say.
- Filmin altyazısıyla yetinme: AKTÖR ETİKETLERİNİ de oku (`actors[].label`).
  Klipte altyazı gizlenir ama etiketler ekranda kalır; altyazıyla çelişen bir
  etiket klibi yanlış gösterir. Çelişki görürsen o filmi seçme ve raporla.
- /qa-shop ile ilgili hiçbir klipte kusurun yeri ya da beklenen status kodu
  geçmez.

KAYIT (her klip için):
1. node --check src/data/socialClipsData.js
2. npm run social:clip -- --check
3. npm run build      (dalga başına BİR kez yeter; veri dosyası klibi
   etkilemez, kaydedici siteyi kaydeder)
4. npm run social:clip -- --id <id> --snap
   → kayıt yapmadan her sahneden bir kare (~20 sn/dil). *-snap.png dosyalarına
   BAK; metin ya da kadraj sorunu varsa burada düzelt. Temizse:
   npm run social:clip -- --id <id>
5. social-out/<id>/ altındaki İKİ *-sheet.png dosyasını AÇ ve BAK:
   - Her karede sahne dolu mu (aktörler görünüyor mu)?
   - beat metni taşıyor ya da kesiliyor mu?
   - Kare kare sahne DEĞİŞİYOR mu (hepsi aynıysa film ilerlememiştir)?
   - Açılış ve kapanış kartı okunuyor mu?
   Sorun varsa metni kısalt ve yeniden kaydet. "Komut hata vermedi"
   yeterli değildir.

DOĞRULAMA (dalga bitince):
- node scripts/check-content-integrity.mjs
- node scripts/check-i18n-leaks.mjs
- npm run build

DOKUNMA: scripts/record-social-clip.mjs, src/components/VideoSceneBlock.jsx,
film sabitlerinin kendisi, pilot klip. Kaydedicide sorun görürsen düzeltme,
raporla. social-out/ depoya girmez; commit'e ekleme.

BİTİNCE: .claude/NEXT_SESSION.md'deki "Sosyal klipler" satırını güncelle.
Commit ATMA; her klip için seçtiğin filmi, NEDEN onu seçtiğini ve sheet
kontrolünün sonucunu raporla.
````

Dalga değerleri:

| Prompt | `{DALGA}` | `{SAYFALAR}` |
|---|---|---|
| S4 | Dalga 1 | `/selenium`, `/playwright`, `/sql`, `/docker`, `/git-github` |
| S5 | Dalga 2 | `/cypress`, `/postman`, `/python`, `/kubernetes`, `/jenkins` |

---

## 6. Karar noktası — kliplerden sonra ne olacak

İlk iki klip dalgası yayınlandıktan **2 hafta sonra** ölç (K4):

| Sonuç | Karar |
|---|---|
| Klip gönderileri, görselli düz link gönderilerinden belirgin fazla ziyaret getiriyor | Kalan sayfalara yayıl; cilalı tanıtım klibi için ayrı bir kompozisyon hattı (HyperFrames) O ZAMAN değerlendirilir |
| Fark yok / çok az | Klip üretimi durur. Önizleme görselleri kalır — onlar zaten her paylaşımda çalışıyor |

Ölçmeden yayılma. 35 sayfa × 2 dil klip, kimse izlemiyorsa boşa emektir.

---

## 7. Bilinen sınırlar

- **Kayıt gerçek zamanlıdır**, kare-kare değil: tarayıcının ürettiği kareler
  yakalanır ve sabit 30 fps'e doldurulur. Sosyal klip için yeterli; yayın
  kalitesinde hareket grafiği değildir.
- **FFmpeg yoksa çıktı yalnızca WebM'dir** (Playwright'ın kendi kodlayıcısı
  VP8'den başkasını bilmez). LinkedIn ve YouTube WebM kabul eder, X etmez.
- **Sahne etiketleri küçüktür.** Kadraj, kenardaki etiket kırpılmasın diye
  sahneyi çerçevenin içine payla oturtur; bunun bedeli etiketlerin 1080 px
  genişlikte ~26 px basılmasıdır. Klibin anlatımını `beat` taşır, etiket değil.
- **`jmeter-csv-scope-film` yeniden yazıldı ve artık klip adayı olabilir.**
  Eski kurgu yanlıştı ("varsayılan ayar herkese aynı satırı okutur"); oysa
  `Sharing mode` varsayılanı `All threads`tir ve o kipte her thread SIRADAKİ
  satırı alır. Yeni kurgu iki soruyu ayırır: konum değişkeni KİMİN göreceğini,
  `Sharing mode` satırı KİMİN alacağını belirler; "500 kullanıcı, tek satır"
  yalnızca `Current thread` kipinde olur. Kanca aynen duruyor. Aktör etiketleri
  kısadır (dar ekranda üst üste binmesin diye), ayrıntıyı altyazı taşır.
- **Sekme adresleri hub'ın görselini kullanır** (`/sql/sql-joins` →
  `/og/sql-tr.png`). Sekme başına ayrı görsel yüzlerce dosya demektir ve şu an
  karşılığı yok.
- **Sosyal ağlar görseli adres bazında önbellekler.** Kart şablonu ya da çok
  sayıda kart değişirse `seo.js`'teki `OG_IMAGE_VERSION` artırılır; yoksa eski
  görsel günlerce görünmeye devam eder.
