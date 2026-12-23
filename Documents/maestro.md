# Maestro Sayfası — Plan ve İş Bölümü (Opus / Sonnet)

> **Route:** `/maestro` · **Data:** `src/data/maestroData.js` · **Component:** `src/components/MaestroPage.jsx` · **Test:** `tests/maestro-page.spec.ts`
> Bu dosya kalıcı plan referansıdır (`gauge-plan.md` kalıbı). Anlık durum
> `.claude/NEXT_SESSION.md`'de tutulur, buraya commit hash yazılmaz.

---

## 1. Hedef ve Gerekçe

Sitede mobil test için yalnızca Appium vardı; Maestro hiç geçmiyordu (veri
dosyalarında 0 geçiş). Kullanıcının yeni iş projesinin test otomasyonu planı
şu zinciri kuruyor ve sayfa bu zinciri **sırasıyla** öğretir:

```
YAML flow → Maestro CLI → (yerel Android emülatörü | Docker'da emülatör + KVM | BrowserStack gerçek cihaz)
        → JUnit XML → Azure Tests (geçti/kaldı) + Allure (koşum detayı) + PostgreSQL/Grafana (trend)
```

Planın kurgusu: web, API ve mobil testler **tek bir Java reposunda**; mobil
flow'lar YAML'da kalır, Java yalnızca onları koşturan ve sonucu raporlayan ince
bir adaptör katmanıdır (lokal adaptör + BrowserStack adaptörü). Koşum takvimi:
PR açılınca API + web smoke (Docker), merge sonrası Maestro smoke (Android
emülatörü), her gece web + mobil regresyon (BrowserStack).

Aynı plandaki diğer boşluklar (bu sayfanın sekmeleri içinde kapatılır, ayrı
sayfa açılmaz): **KVM / Docker'da Android emülatörü** (sitede 0 geçiş),
**Allure'u pipeline'a bağlama**, **test sonuçlarını PostgreSQL'e yazıp
Grafana'da trend gösterme** (sitedeki tek Grafana anlatımı JMeter + InfluxDB).

## 2. Mimari Kararlar (Opus)

- **Tek ağaçlı veri dosyası** (`jiraData.js` / `gaugeData.js` kalıbı):
  `sections` TR ve EN'e AYNI referansla verilir, her metin alanı `{tr, en}`.
  Video-scene sabitleri dosyanın başında tanımlanır ve **TEK yere** konur.
- **`fillMissingCodeTrios` KULLANILMAZ.** Filler'ın profil tablosunda Maestro
  yok; YAML için üreteceği jenerik practice konuya bağlı olmaz. Animasyon,
  sürükle-bırak ve sandbox ELLE yazılır (Jira kalıbı). Feynman için
  `fillMissingFeynman(maestroData, maestroFeynmanDefs)` kullanılır.
- **Apostrof kuralı:** apostrof içeren metin ÇİFT tırnakla yazılır
  (`"Maestro'nun"`), içermeyen tek tırnakla. Tek tırnaklıda `\'` zorunlu.
- **Bileşen:** `MaestroPage.jsx` = `TopicPage` + `extraBanner` (koşum zinciri
  şeridi + `maestro test` konsolu). Ayrı CSS dosyası yok, yalnızca Tailwind.
  Zincir kartları temadan bağımsız tek renkte (koyu temada `bg-white` griye
  dönüp metni okunmaz yapıyordu — ekran görüntüsüyle yakalandı).
- **Sekme URL'leri:** `sectionSeo.mjs` 2'den az bölümü olan sayfaya sekme URL'i
  üretmez; `check-seo.mjs` ise `App.jsx`'teki `SECTION_PAGE_ELEMENTS`
  tablosuyla manifesti karşılaştırır. `/maestro` tabloya ikinci sekmeyle
  birlikte eklendi; 13 sekmenin adresi `sectionSlugs.js`'te üretildi.
- **Mülakat denetimi:** `/maestro`, `audit-interview-questions.mjs`
  listesinde (50 soru, 15/20/15).
- **`TRIO_COMPLETE_PAGES`:** `maestroData.js` listede; her sekmede film +
  animasyon + sandbox build'de denetlenir.
- **Cucumber kararı:** sayfa Cucumber'ı Maestro'nun üstüne katman olarak
  ÖĞRETMEZ. Maestro flow'u zaten iş dilinde okunur; üstüne Gherkin koymak aynı
  niyeti iki kez yazmaktır. Adaptör sekmesinde bu bir akıl yürütme sorusu
  olarak tartışılır ("feature dosyalarını kim okuyacak?").

## 3. Müfredat — 13 Sekme

| # | Sekme (TR / EN) | Kapsam | Kim |
|---|---|---|---|
| 0 | 📱 Neden Maestro? / Why Maestro? | Taksi analojisi, Appium ile yan yana kod, karşılaştırma tablosu, tek Java reposu senaryosu, iOS gerçek cihaz sınırı | ✅ Opus |
| 1 | ⚙️ Kurulum / Setup | Java 17+, `curl -fsSL "https://get.maestro.mobile.dev" \| bash`, Windows/macOS/Linux, Android SDK + AVD, `adb devices`, `maestro --version`, iOS simülatörü + Xcode (yalnız macOS), Maestro Studio | ✅ Opus (WP-S1 kapsamı) |
| 2 | 📄 Flow Anatomisi / Flow Anatomy | `appId`, `---`, `launchApp` (`clearState`), `tapOn`, `inputText`, `eraseText`, `scroll`, `swipe`, `back`, `hideKeyboard`, `assertVisible` / `assertNotVisible`, `takeScreenshot` | ✅ Opus (WP-S2 kapsamı) |
| 3 | 🎯 Seçiciler / Selectors | metin, `id`, `index`, regex, göreli seçiciler (`below`, `above`, `childOf`...), durum (`enabled`, `checked`); erişilebilirlik etiketi ile id ilişkisi; Appium locator önceliğiyle karşılaştırma | ✅ Opus (WP-S2 kapsamı) |
| 4 | ⏱️ Bekleme ve Flakiness / Waiting & Flakiness | otomatik bekleme, `extendedWaitUntil`, `waitForAnimationToEnd`, `optional`, `retry`; "sleep neden çözüm değil" | ✅ Opus (WP-S3 kapsamı) |
| 5 | 🧩 Alt Flow, Parametre, Koşul / Subflows, Params, Conditions | `runFlow`, `env` + `-e`, `when` koşulları, `repeat`, `runScript` / `evalScript` (JS), `onFlowStart` / `onFlowComplete` | ✅ Opus (WP-S3 kapsamı) |
| 6 | 🗂️ Workspace, Tag ve Rapor / Workspace, Tags & Reports | `config.yaml`, flow klasörü, `tags` + `--include-tags` / `--exclude-tags`, `--format junit --output`, hata ayıklama çıktısı ve ekran görüntüleri | ✅ Opus (WP-S4 kapsamı) |
| 7 | 🐳 Emülatör, Docker ve KVM / Emulator, Docker & KVM | Docker'da Android emülatörü, `/dev/kvm`, nested virtualization, Microsoft-hosted ve self-hosted agent farkı, headless emülatör, cihazın açılmasını bekleme | ✅ Opus (WP-S5 kapsamı) |
| 8 | ☁️ BrowserStack'te Maestro / Maestro on BrowserStack | uygulama yükleme → `app_url`, flow'ları zip'leyip yükleme → `test_suite_url`, build tetikleme, cihaz listesi, tag filtresi, yeniden koşum, paralel koşum kotası, gerçek iPhone (iOS 15+) | ✅ Opus (WP-S5 kapsamı) |
| 9 | ☕ Java Reposunda Maestro: Adaptör / Maestro in a Java Repo: Adapter | §9.6 beş görünüm (bkz. Bölüm 5) + `MaestroRunner` arayüzü, lokal ve BrowserStack adaptörü, JUnit 5 ile her flow'u ayrı test yapmak, Cucumber sorusu | ✅ Opus (WP-S6 kapsamı) |
| 10 | 🚀 Pipeline: Azure, Allure, Grafana | PR / merge / gece tetikleyicileri, `PublishTestResults@2` (JUnit), Allure, sonuçları PostgreSQL'e yazıp Grafana'da trend | ✅ Opus (WP-S7 kapsamı) |
| 11 | 🚨 Yaygın Hatalar / Troubleshooting | `error-dictionary` (≥8 gerçek hata) | ✅ Opus (WP-S8 kapsamı) |
| 12 | 💼 Mülakat Soruları / Interview Q&A | 50 soru (15/20/15) | ✅ Opus (WP-S9 kapsamı) |

## 4. Opus Tarafından Tamamlananlar

| İş | Dosya |
|----|-------|
| Veri dosyası iskeleti + hero + **Sekme 0 referans kalitede**: 4 katmanlı simple-box, gerçek senaryo, Appium ve Maestro kodu yan yana, karşılaştırma tablosu, LEGO callout, 7 sahnelik film, 5 adımlı step-animation, order-sort, code-playground, retry'lı 2 quiz, Feynman tanımı | `src/data/maestroData.js` |
| Sayfa bileşeni: koşum zinciri şeridi + `maestro test` konsol simülatörü | `src/components/MaestroPage.jsx` |
| Route (lazy) | `src/App.jsx` |
| İki dilli SEO metadata | `src/utils/seo.js` |
| Paylaşım kartı (og:image üretiliyor) | `src/data/socialCardsData.js` |
| Öğrenme yolu kataloğu + 6. adımın `related` listesi | `src/utils/guidedLearningPath.js` |
| Veri modülü tablosu (statik kabuk + sekme URL katmanı) | `scripts/lib/topicDataModules.mjs` |
| Ustalık manifesti, analoji denetimi | `scripts/generate-mastery-manifest.mjs`, `scripts/audit-analogy-depth.mjs` |
| i18n sıfır tolerans listesi | `scripts/check-i18n-leaks.mjs` (`STRICT_ZERO_FILES`) |
| İkon, ana sayfa menüsü, site haritası, ustalık kategorisi, mentor ipucu, analitik etiketi | `TopicIcon.jsx`, `HomePage.jsx`, `whatIsTestingData.js`, `progressStore.js`, `mentorAdvice.js`, `LearningAnalytics.jsx` |
| E2E: film + konsol davranışı + `/en` | `tests/maestro-page.spec.ts`; ayrıca `topic-pages-ui` ve `i18n-content-toggle` listelerine eklendi |

## 5. Adaptör Sekmesinin Tasarımı (WP-S6'nın bağlayıcı girdisi)

Bu tasarım kullanıcının iş planındaki "lokal adaptör" ve "BrowserStack
adaptörü" kutularının karşılığıdır. Sonnet içerik yazar ama tasarımı
DEĞİŞTİRMEZ.

```java
// Sözleşme: bir flow klasörünü koştur, JUnit XML'in yolunu döndür.
public interface MaestroRunner {
    RunResult run(Path flowsDir, Set<String> includeTags);
}

// 1) Lokal: maestro CLI'ı ProcessBuilder ile çağırır.
//    maestro test <flowsDir> --include-tags=<..> --format junit --output <xml>
//    Çıkış kodu != 0 → testler kaldı demektir, istisna DEĞİL; sonuç XML'den okunur.
public final class LocalMaestroRunner implements MaestroRunner { ... }

// 2) BrowserStack: REST ile (a) uygulamayı yükler → app_url,
//    (b) flow klasörünü zip'leyip yükler → test_suite_url,
//    (c) build tetikler, (d) durum bitene kadar yoklar, (e) raporu indirir.
public final class BrowserStackMaestroRunner implements MaestroRunner { ... }

// 3) Seçim yapılandırmadan gelir, koddan değil (DIP):
//    MAESTRO_TARGET=local | browserstack  → MaestroRunnerFactory.create()
```

- JUnit 5 tarafında `@TestFactory` ile her flow ayrı bir `DynamicTest` olur;
  böylece Azure Tests'te 40 flow tek satır değil 40 satır görünür.
- Bekleme ve seçici mantığı Java'ya TAŞINMAZ — flow'da kalır. Java katmanı
  yalnızca koşturur, sonucu toplar, raporlar.
- §9.6'nın beş görünümü bu sekmede: **Ana Akış** (`python-flow-diagram`:
  test sınıfı → factory → runner → CLI/REST → XML), **Kurulum Akışı**
  (`python-flow-diagram`: ortam değişkeni → factory → somut runner),
  **Paralel Çalışma** (`grid` cols 3: lokalde tek emülatör = sıralı;
  BrowserStack'te paralel oturum kotası; shard), **Veri Paylaşım Kapsamı**
  (`grid`: flow içi `env`, workspace `config.yaml`, pipeline değişkeni),
  **Kim Ne Yapar** (`grid`: ✔/✘ sorumluluk listesi).

## 6. Doğrulanmış Gerçekler ve Doğrulanması Gerekenler

**Resmi dokümandan doğrulandı (2026-12-23):**
- Maestro CLI Java 17 veya üstünü ister; kurulum
  `curl -fsSL "https://get.maestro.mobile.dev" | bash` (macOS'ta Homebrew de var).
- Fiziksel iOS cihazı yerelde **desteklenmez**; iOS simülatörü desteklenir ve
  macOS + Xcode + Command Line Tools ister. (İlk taslakta yazılan Facebook
  `idb` şartı güncel dokümanda YOK — sayfaya yazılmadı.)
- JUnit raporu yalnızca CLI bayrağıyla üretilir: `--format junit --output <dosya>`
  (`config.yaml` ile ayarlanamaz).
- BrowserStack App Automate Maestro'yu destekler. (İlk taslaktaki **Beta**
  ibaresi güncel sayfalarda geçmiyor — sayfaya yazılmadı.) Gerçek iOS cihazı
  iOS 15 ve üstü için desteklenir. Akış: uygulamayı yükle (`app_url`), flow'ları zip'leyip yükle
  (`test_suite_url`), Android/iOS build endpoint'ine POST; tag filtresi,
  otomatik yeniden koşum ve yalnızca kalanları koşma özellikleri var.

**Doğrulandı ya da sayfada ölçme yöntemi olarak öğretildi** (sekmeler Opus
tarafından bu listeye göre yazıldı; aşağıdaki maddeler tarihî kayıttır) (docs.maestro.dev,
browserstack.com/docs/app-automate/maestro, learn.microsoft.com):
- Windows'ta yerel kurulumun güncel adımları (WSL mi, yerel mi).
- `extendedWaitUntil`, `retry`, `optional`, `when`, `repeat` sözdizimi ve
  varsayılan zaman aşımı değerleri — **sayı uydurma**, emin değilsen sayı yazma.
- `config.yaml` anahtarları ve tag bayraklarının tam yazımı.
- Docker'da Android emülatörü için KVM gereksinimi ve Azure Microsoft-hosted
  agent'larda `/dev/kvm` erişimi olup olmadığı. Kullanıcının planı bunu bir
  **deneme** olarak koyuyor; sayfa da kesin hüküm değil, nasıl ölçüleceğini
  (`ls -l /dev/kvm`, `egrep -c '(vmx|svm)' /proc/cpuinfo`) öğretmeli.
- BrowserStack Maestro REST endpoint yolları ve paralel oturum kotasının
  nereden okunduğu.

> Ders (CLAUDE.md §23.31): bir aracın davranışı hakkındaki iddia, o aracın
> dokümanıyla karşılaştırılmadan doğru sayılmaz; tüm kapılar yanlış iddiayı
> geçirir.

## 7. Sonnet İş Paketleri

> ✅ **Tüm paketler (S1-S9) Opus tarafından yazıldı** — kullanıcı sayfanın tek
> oturumda bitmesini istedi. Aşağıdaki promptlar, sayfaya ileride yeni bir
> sekme eklemek ya da bir sekmeyi yeniden yazmak için şablon olarak duruyor.

> **Sıra:** WP-S1 → S2 → ... → S9. Her WP ayrı oturum ve ayrı commit olabilir.
> **Yayın:** sayfa şu an tek sekmeli; `main`'e push edildiği an herkese açık
> ve indekslenir. Öneri: işi `feat/maestro-page` dalında yürüt, en az WP-S4
> bitmeden `main`'e alma.

### 7.0 Ortak Prompt Başlığı (her WP'nin başına AYNEN eklenir)

```text
d:\ANTIGRAVITY\automationexercise projesinde çalışıyorsun. Önce CLAUDE.md'yi
(özellikle §1.1, §8, §9, §9.1-9.5, §11, §17, §18, §19, §23.2, §23.31, §24),
.claude/NEXT_SESSION.md'yi ve Documents/maestro.md'yi oku.

Referans: src/data/maestroData.js içindeki "📱 Neden Maestro?" sekmesi bu
sayfanın kalite barıdır. Blok şemalarını ORADAN kopyala, başka sayfadan değil
(code-playground için label/task/hints[]/expected; step-animation adımları
{id, icon, label:{tr,en}, detail:{tr,en}}; quiz'de retryQuestion zorunlu).

Dosya TEK AĞAÇLIDIR: yeni sekmeyi `sections` dizisinin sonuna ekle ve başlığı
trTabs ile enTabs'a AYNI konuma yaz. Film/animasyon sabitlerini dosyanın
üstünde, ilgili sekme başlığı altında tanımla ve TEK yere koy.

Her yeni sekmede zorunlu (sırasıyla):
 1. İlk blok: 4 katmanlı simple-box (somut analoji + "neden" sorusu + Java
    karşılaştırması + QA/pipeline bağlamı). Tek cümlelik benzetme YASAK.
 2. Konu anlatımı: heading/text/code/table. Kod blokları {tr, en}; TR'de
    yorumlar Türkçe, EN'de İngilizce. YAML anahtar kelimeleri ve Maestro
    komutları (tapOn, assertVisible...) hiçbir dilde çevrilmez.
 3. Her atomik kod bloğundan sonra: step-animation + order-sort challenge +
    code-playground (relatedTopicId: 'maestro-<sekme-anahtarı>', benzersiz id).
 4. 1 video-scene filmi: 5-8 sahne, benzersiz id ('maestro-<sekme>-...-film'),
    xpReward 10-15, sceneDurationMs 3400, her sahnede caption {tr,en}; aktör
    hareketi veri akışını göstermeli ve sekmedeki kodun mekanizmasını anlatmalı.
 5. 1 LEGO callout (color: 'purple', emoji: '🧱').
 6. Konu anlatımından SONRA 2 quiz, ikisinde de retryQuestion.
 7. maestroFeynmanDefs'e bu sekmenin sectionIndex'i için bir tanım.

Dil: TR metinde yazılım terimleri İngilizce kalır (flow, selector, assertion,
emulator değil "emülatör" — sitede yerleşik; endpoint, request, response,
pipeline, stage, branch, seed, deterministic). Emin değilsen o terimi sitenin
TR içeriğinde say ve çoğunluğa uy.

Kullanıcıya görünen metne plan dosyası adı, § numarası, WP/faz kodu, model
adı YAZMA.

Doğruluk: Maestro / BrowserStack / Azure hakkında yazdığın her komutu, bayrağı
ve davranışı resmi dokümanda doğrula (Documents/maestro.md Bölüm 6 listesi).
Emin olmadığın bir varsayılan değeri ya da sayıyı YAZMA.

Her düzenlemeden sonra: node --check src/data/maestroData.js

Bitirmeden önce CLAUDE.md §1.1'in 4 maddesini KENDİN çalıştır:
 (1) node scripts/check-content-integrity.mjs  (2) her hint/practice'in konu
 bağını tek tek oku  (3) TR bağlamdaki TÜM yorum satırlarını oku
 (4) npm run build. Sonra tests/maestro-page.spec.ts'e bu sekmenin filmi için
 bir render testi ekle (mevcut "ilk sekmede film render olur" testini
 kalıp al, sekme düğmesine tıkla) ve `npx playwright test
 tests/maestro-page.spec.ts` ile koştur (build'den SONRA — §23.29).
 Bloğu tarayıcıda açıp yazdığın her metnin ekranda olduğunu gör (§23.31).
 Son olarak .claude/NEXT_SESSION.md'ye ne yaptığını yaz.
```

---

### WP-S1 — ⚙️ Kurulum + sekme URL katmanını açma

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: maestroData.js'e sectionIndex 1 olarak "⚙️ Kurulum" / "⚙️ Setup"
sekmesini ekle.

İçerik:
- simple-box: kurulumun iki katmanlı olduğunu anlatan analoji (CLI tek başına
  bir şey koşturmaz; ona bir cihaz — emülatör ya da simülatör — gerekir).
  QA bağlamı: CI agent'ında "maestro çalışıyor ama cihaz yok" tuzağı.
- Önce mantık: Maestro'nun neye ihtiyaç duyduğu zinciri (Java 17+ → Maestro
  CLI → Android SDK platform-tools (adb) → AVD/emülatör → açık bir cihaz).
  Bu zinciri bir table ile ver: bileşen / neden gerekli / doğrulama komutu.
- Windows, macOS, Linux için ayrı code blokları (language: 'powershell' /
  'bash'), her adımdan sonra BEKLENEN ÇIKTI ve doğrulama komutu:
  java -version, maestro --version, adb devices (cihaz listelenmeli).
  Windows adımlarını resmi dokümandan doğrula.
- iOS: yalnızca macOS'ta, simülatör + idb; fiziksel iPhone'un yerelde
  desteklenmediğini ve buluta gittiğini hatırlat (Sekme 0'a atıf, sekmenin
  GÖRÜNÜR başlığıyla).
- Maestro Studio: ekrandaki elementlere tıklayıp komut üreten etkileşimli
  araç; ne zaman işe yarar, ne zaman yaramaz.
- Bash/powershell kod blokları sandbox sayılmaz; bu yüzden code-playground'u
  "kurulum doğrulama checklist'i" ya da "ilk flow dosyasını oluştur" gibi
  yazılabilir bir pratik olarak kur (language: 'yaml' veya 'text').
- Film: "maestro test → cihaz yok" hatasından "adb devices listeliyor"a
  uzanan teşhis zinciri.

SEKME URL KATMANI (bu WP'nin ayrı ve zorunlu parçası):
 a) src/App.jsx'teki SECTION_PAGE_ELEMENTS tablosuna, '/gauge' satırının
    altına   '/maestro': <MaestroPage />,   ekle.
 b) npm run seo:section-slugs çalıştır; src/data/generated/sectionSlugs.js
    içinde '/maestro' girdisinin iki slug ile oluştuğunu doğrula.
 c) npm run build — check-seo "renders section routes ... has none" hatası
    vermemeli.
```

### WP-S2 — 📄 Flow Anatomisi + 🎯 Seçiciler (iki sekme)

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 2 "📄 Flow Anatomisi" / "📄 Flow Anatomy" ve
sectionIndex 3 "🎯 Seçiciler" / "🎯 Selectors" sekmelerini ekle.
İki sekmeyi AYRI ayrı bitir; ilkinden sonra §1.1 kontrollerini koş.

Flow Anatomisi: appId ve `---` ayracı; launchApp (clearState dahil),
tapOn, inputText, eraseText, scroll, swipe, back, hideKeyboard,
assertVisible, assertNotVisible, takeScreenshot. Her komut grubu için kısa
YAML örneği + Appium/Java karşılığı (tek satırlık karşılaştırma). Bir
"eylem / doğrulama" ayrımı tablosu. Doğrulamasız flow'un neden hiçbir şey
test etmediğini gösteren bir prediction ya da quiz.

Seçiciler: görünen metin, id (Android resource-id / iOS accessibility
identifier), index, regex, göreli seçiciler (below, above, leftOf, rightOf,
childOf, containsChild — dokümandaki tam listeyi kullan), durum filtreleri
(enabled, checked, focused, selected). Seçici öncelik merdiveni: kararlı id
> erişilebilirlik etiketi > metin > göreli > index; her basamağın neyi
kırdığı. Çok dilli uygulamada metin seçicisinin dil değişince kırıldığı
senaryo (QA bağlamı) ve çözümü. Appium sayfasındaki mobil locator önceliğiyle
karşılaştır (o sayfanın sekme başlığını kullan).

Film önerileri: (Anatomi) bir flow dosyasının satır satır yürütülüşü ve
ilk başarısız assertion'da durması; (Seçiciler) aynı ekranda iki "Sil"
butonu olduğunda metin seçicisinin yanlış elemente gitmesi ve göreli
seçicinin doğru olanı bulması.
```

### WP-S3 — ⏱️ Bekleme ve Flakiness + 🧩 Alt Flow, Parametre, Koşul

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 4 "⏱️ Bekleme ve Flakiness" / "⏱️ Waiting & Flakiness"
ve sectionIndex 5 "🧩 Alt Flow, Parametre, Koşul" / "🧩 Subflows, Params,
Conditions" sekmelerini ekle; ikisini ayrı bitir.

Bekleme: komutların içindeki otomatik bekleme (Sekme 0'daki tapOn
animasyonuna görünür başlıkla atıf); bunun YETMEDİĞİ yerler (uzun ağ
istekleri, splash ekranı) ve extendedWaitUntil; waitForAnimationToEnd;
optional: true'nun tehlikesi (yanlış PASS üretebilir — ne zaman meşru, ne
zaman bug saklar); retry. Ana mesaj: sabit bekleme (sleep) flaky testi
çözmez, sadece yavaşlatır. Varsayılan zaman aşımı değerlerini dokümandan
doğrulamadan YAZMA. Java karşılaştırması: WebDriverWait / FluentWait.

Alt Flow: runFlow ile tekrar kullanılan login flow'u; env ile parametre ve
CLI'dan -e ile geçmek; when koşulu (ör. izin diyaloğu çıkarsa kabul et);
repeat; runScript/evalScript ile JavaScript (ör. test verisi üretme);
onFlowStart/onFlowComplete. QA bağlamı: şifre gibi gizli değerin flow'a
yazılmayıp pipeline değişkeninden -e ile gelmesi. Java karşılığı: metot
çıkarma, parametre, @BeforeEach.
```

### WP-S4 — 🗂️ Workspace, Tag ve Rapor

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 6 "🗂️ Workspace, Tag ve Rapor" / "🗂️ Workspace, Tags &
Reports" sekmesini ekle.

İçerik: flow klasörü yapısı (smoke/, regression/, subflows/) ve
config.yaml; tags ile flow etiketleme ve --include-tags / --exclude-tags
(tam bayrak yazımını dokümandan doğrula); `maestro test flows/ --format
junit --output build/maestro-report.xml` (JUnit'in yalnızca CLI bayrağıyla
üretildiğini, config.yaml ile ayarlanamadığını belirt); hata ayıklama
çıktısının nerede durduğu ve kırmızı bir flow'da ilk bakılacak üç şey
(ekran görüntüsü, komut logu, view hierarchy). JUnit XML'in anatomisi
(testsuite / testcase / failure) küçük bir örnekle — bir sonraki iki sekme
bu dosyayı Azure ve Allure'a taşıyacak. Film: tag filtresiyle 40 flow'dan
6 smoke flow'unun seçilip koşması ve tek XML'e düşmesi.
```

### WP-S5 — 🐳 Emülatör, Docker ve KVM + ☁️ BrowserStack'te Maestro

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 7 "🐳 Emülatör, Docker ve KVM" / "🐳 Emulator, Docker &
KVM" ve sectionIndex 8 "☁️ BrowserStack'te Maestro" / "☁️ Maestro on
BrowserStack" sekmelerini ekle; ayrı bitir.

Emülatör/KVM — EN DİKKATLİ SEKME, iddiaların hepsini doğrula:
- Neden: x86 Android emülatörü donanım sanallaştırması olmadan ya hiç
  açılmaz ya da kullanılamayacak kadar yavaş açılır; Linux'ta bu KVM'dir.
  Konteynerin içindeki emülatör, host'un /dev/kvm aygıtına erişmek zorundadır
  (docker run --device /dev/kvm ...).
- Ölçme: `ls -l /dev/kvm`, `egrep -c '(vmx|svm)' /proc/cpuinfo`, `kvm-ok`
  (varsa). Sayfa "şu agent'ta KVM var/yok" diye HÜKÜM vermez; kullanıcıya
  kendi agent'ında nasıl ÖLÇECEĞİNİ öğretir — kullanıcının planı bunu bir
  ilk hafta denemesi olarak koyuyor.
- Microsoft-hosted ve self-hosted agent farkı: kim kontrol eder, nested
  virtualization ne demek, KVM yoksa seçenekler (self-hosted agent, merge
  sonrası smoke'u buluta taşımak). Microsoft-hosted agent'larda /dev/kvm
  durumu için güncel Microsoft dokümanını kontrol et; doğrulayamazsan kesin
  cümle kurma, ölçme yöntemini ver.
- Emülatörün açılmasını beklemek: `adb wait-for-device` + boot tamamlanma
  özelliğini yoklamak; emülatör açılmadan maestro test koşmanın sonucu.
- Docker imajı örneğinde imaj adını sabitleme; "Android emülatörü içeren
  bir imaj" diye genel tut ya da dokümanını doğruladığın imajı kullan.

BrowserStack: Beta durumunu açıkça yaz; akış: uygulamayı yükle → app_url,
flow klasörünü zip'le ve yükle → test_suite_url, build tetikle (cihaz
listesiyle), durumu yokla, sonucu ve videoyu panelde gör. Tag filtresi,
otomatik yeniden koşum ve yalnızca kalanları koşma. Paralel oturum kotasının
neden planlamayı belirlediği (gece regresyonu süresi = flow sayısı × süre ÷
paralel oturum). Gerçek iPhone testinin yeri burasıdır. curl örneklerinde
kullanıcı adı ve anahtar ortam değişkeninden gelir, ASLA koda yazılmaz.
Endpoint yollarını resmi dokümandan al.
```

### WP-S6 — ☕ Java Reposunda Maestro: Adaptör

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 9 "☕ Java Reposunda Maestro: Adaptör" / "☕ Maestro in a
Java Repo: Adapter" sekmesini ekle. Tasarım Documents/maestro.md Bölüm 5'te
BAĞLAYICIDIR — arayüzü, sınıf adlarını ve sorumluluk dağılımını değiştirme.

Zorunlu yapı (CLAUDE.md §9.6): "Büyük Resim" anlatımını tek bir ASCII kod
bloğu olarak YAZMA. Şu beş görünümü sırayla ver: Ana Akış
(python-flow-diagram), Kurulum Akışı (python-flow-diagram), Paralel Çalışma
(grid, cols: 3), Veri Paylaşım Kapsamı (grid), Kim Ne Yapar (grid, ✔/✘).
Blok şemasını gaugeData.js'teki "🏗️ Framework Mimarisi" sekmesinden al.

Kod blokları (Java, {tr, en}, TR yorumlar Türkçe): MaestroRunner arayüzü,
LocalMaestroRunner (ProcessBuilder; çıkış kodu != 0 istisna değil, sonuç
XML'den okunur; stdout/stderr'in tükenmesi gerektiği — okunmazsa süreç
kilitlenir), BrowserStackMaestroRunner (iskelet + adımlar; gizli anahtar
ortam değişkeninden), MaestroRunnerFactory (MAESTRO_TARGET), JUnit 5
@TestFactory ile her flow'u ayrı DynamicTest yapmak.

SOLID bağlantısı: SRP (runner yalnızca koşturur), OCP (üçüncü bir hedef =
yeni sınıf, mevcut koda dokunmadan), DIP (test sınıfı somut runner'ı
bilmez). Akıl yürütme sorusu olarak Cucumber: "feature dosyalarını kim
okuyacak? Maestro flow'u zaten iş dilindeyse Gherkin katmanı neyi çözer?"
— cevabı tek yönlü dayatma, iki durumu da göster.

code-playground: LocalMaestroRunner'daki komut listesini tamamlama
(--format junit --output eksik) ya da factory'deki switch'i tamamlama.
```

### WP-S7 — 🚀 Pipeline: Azure, Allure, Grafana

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 10 "🚀 Pipeline: Azure, Allure, Grafana" / "🚀 Pipeline:
Azure, Allure, Grafana" sekmesini ekle.

İçerik:
- Koşum matrisi (table): tetikleyici / ne koşar / nerede / ne kadar sürmeli:
  PR açılınca → API + web smoke, Docker'da; merge sonrası → Maestro smoke,
  Android emülatöründe; her gece → web + mobil regresyon, BrowserStack'te.
  Neden bu dağılım: geri bildirim hızı ile kapsam arasındaki takas.
- azure-pipelines.yml: trigger/pr/schedules, üç stage ya da üç pipeline;
  her koşumdan sonra PublishTestResults@2 (testResultsFormat: JUnit,
  condition: succeededOrFailed() — testler kalınca da rapor yayınlanmalı;
  bunun neden kritik olduğunu anlat). Görev adlarını ve girdilerini
  Microsoft dokümanından doğrula.
- Tek JUnit XML'in üç yere gidişi: Azure Tests (geçti/kaldı), Allure
  (koşum detayı, ekran görüntüsü eki), PostgreSQL + Grafana (trend). Allure
  için JUnit XML'den rapor üretme yolu; Grafana için XML'i ayrıştırıp
  test_runs tablosuna satır yazan küçük bir adım (SQL CREATE TABLE + INSERT,
  TR yorumlar Türkçe) ve "son 30 gecede flow başına başarı oranı" sorgusu.
  Grafana bir PostgreSQL veri kaynağına bağlanır; sorguyu panel olarak
  gösterir. Sitedeki JMeter + InfluxDB anlatımından farkını tek cümleyle
  söyle (o sayfanın görünür başlığıyla).
- Gizli değerler: BrowserStack anahtarı ve veritabanı parolası pipeline
  değişken grubundan gelir, YAML'a yazılmaz.
Film: bir gece koşumunun BrowserStack'ten XML'e, oradan üç hedefe dağılması.
```

### WP-S8 — 🚨 Yaygın Hatalar

```text
[7.0 Ortak Prompt Başlığı]

GÖREV: sectionIndex 11 "🚨 Yaygın Hatalar" / "🚨 Troubleshooting" sekmesini
ekle. Ana blok: error-dictionary (relatedTopicId: 'maestro-troubleshooting'),
EN AZ 8 gerçek senaryo; her birinde gerçek hata metni, kök neden, codeWrong /
codeFixed ({tr, en}, TR yorumlar Türkçe). Hata metinlerini UYDURMA; dokümanda
ya da Maestro deposunun issue'larında gördüğün biçimi kullan, emin değilsen
mesajı "...gibi bir mesaj" diye tarif et.
Kapsanacak aileler: cihaz bulunamadı / adb görmüyor; Java sürümü eski;
element bulunamadı (seçici metni değişti); klavye elementi örtüyor;
emülatör açılmadan koşum; KVM yok, emülatör açılmıyor; JUnit raporu
üretilmedi (bayrak unutuldu); BrowserStack yükleme/kimlik hatası; iOS
simülatöründe idb eksik; optional: true ile saklanan gerçek bug.
Teşhis sırası (katman katman): CLI mi, cihaz mı, flow mu, uygulama mı?
```

### WP-S9 — 💼 Mülakat Soruları + sayfayı tamamlama kapıları

```text
[7.0 Ortak Prompt Başlığı]
Ek olarak .claude/INTERVIEW_TEMPLATE.md ve .claude/CONTENT_RULES.md Kural 6'yı oku.

GÖREV: sectionIndex 12 "💼 Mülakat Soruları" / "💼 Interview Q&A" sekmesini
ekle: ilk blok 4 katmanlı simple-box, sonra tek interview-questions bloğu
(relatedTopicId: 'maestro-interview', topic: 'Maestro'), TAM 50 soru:
15 basic, 20 intermediate, 15 advanced. "X nedir?" YASAK; her soru senaryo
tabanlı. Her cevap 3-6 cümle, {tr, en}, gerektiğinde kısa kod, Java/Appium
karşılaştırması. Konu dağılımı: flow yazımı ve seçiciler, bekleme ve
flakiness, alt flow ve parametre, tag ve rapor, emülatör/Docker/KVM,
BrowserStack ve paralel kota, Java adaptör tasarımı, pipeline ve raporlama,
Maestro mu Appium mu kararı.

TAMAMLAMA KAPILARI (bu WP'nin zorunlu parçası):
 a) scripts/audit-interview-questions.mjs listesine
    { route: '/maestro', file: 'maestroData.js', exportName: 'maestroData' }
    ekle; build "✅ OK" göstermeli.
 b) scripts/check-i18n-leaks.mjs içindeki TRIO_COMPLETE_PAGES'e
    'maestroData.js' ekle — her sekmede ≥1 video + ≥1 animasyon + ≥1 sandbox
    yoksa build kırılır; kırılırsa eksik sekmeyi tamamla, listeden çıkarma.
 c) node scripts/audit-analogy-depth.mjs maestro — bayrak kalan bölümü
    oku ve gerekiyorsa simple-box'ı güçlendir.
 d) Mülakat sekmesi %60 quiz kilidinin arkasındadır; bu beklenen davranış.
```

## 8. Kabul Ölçütleri (sayfa "tamam" sayılmadan önce)

- 13 sekme, her birinde ≥1 film + ≥1 animasyon + ≥1 sandbox (`TRIO_COMPLETE_PAGES` doğrular).
- 50 mülakat sorusu 15/20/15 (`audit-interview-questions` doğrular).
- Her sekme başlığı için iki dilli slug (`sectionSlugs.js`).
- `tests/maestro-page.spec.ts` her sekmenin filmi için bir render testi içerir.
- Bölüm 6'daki "doğrulanması gerekenler" listesinin her maddesi ya
  dokümanla doğrulanmış ya da sayfada kesin hüküm olarak yazılmamış.
