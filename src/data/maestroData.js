// ─── Maestro: YAML Flow'larla Mobil UI Test Otomasyonu ──────────────────────
//
// TEK AĞAÇLI veri dosyası: `sections` dizisi TR ve EN ağaçlarına AYNI referansla
// verilir, her metin alanı `{ tr, en }` objesidir — tx() helper doğru dili seçer.
// Kod blokları da bilingual: TR varyantında yorumlar Türkçe, EN varyantında
// İngilizce. Video-scene sabitleri TEK yere konur (§9.5, tek ağaç kuralı).
//
// Yazım kuralı: içinde apostrof geçen metinler ÇİFT tırnakla yazılır
// ("Maestro'nun"), geçmeyenler tek tırnakla. Tek tırnaklı string'in Türkçe ekli
// terimlerde ("flow'u", "YAML'ı") erken kapanmasını baştan engeller.
//
// Bu sayfa fillMissingCodeTrios KULLANMAZ: filler'ın profil tablosunda Maestro
// yok ve YAML flow'ları için üreteceği jenerik practice konuya bağlı olmaz.
// Animasyon, sürükle-bırak ve sandbox blokları ELLE yazılır; her elle yazılan
// code-playground'a relatedTopicId zorunludur (§9.4).
//
// Plan ve kalan sekmelerin iş paketleri: Documents/maestro.md
import { fillMissingFeynman } from './interactiveTrioFillers.js'

// ═══════════════════════════════════════════════════════════════════════════
// 📱 0 — Neden Maestro?
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: bir YAML satırının cihazda dokunmaya dönüşmesi ───────────────────
const flowJourneyFilm = {
  type: 'video-scene',
  id: 'maestro-why-flow-journey-film',
  title: {
    tr: '🎬 maestro test: Bir YAML Satırı Ekranda Nasıl Dokunmaya Dönüşür?',
    en: '🎬 maestro test: How One YAML Line Becomes a Tap on Screen',
  },
  xpReward: 15,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'flow',    emoji: '📄', label: { tr: 'login.yaml',            en: 'login.yaml' },             color: '#0ea5e9' },
    { id: 'cli',     emoji: '🎼', label: { tr: 'Maestro CLI',           en: 'Maestro CLI' },            color: '#8b5cf6' },
    { id: 'device',  emoji: '📱', label: { tr: 'Android Emülatör',      en: 'Android Emulator' },       color: '#22c55e' },
    { id: 'spinner', emoji: '⏳', label: { tr: 'Yükleniyor...',         en: 'Loading...' },             color: '#f59e0b' },
    { id: 'button',  emoji: '🔘', label: { tr: '"Giriş Yap" butonu',    en: '"Log In" button' },        color: '#6366f1' },
    { id: 'report',  emoji: '📊', label: { tr: 'JUnit XML Rapor',       en: 'JUnit XML Report' },       color: '#10b981' },
  ],
  scenes: [
    {
      caption: {
        tr: "Başlangıç — elinde tek bir dosya var: login.yaml. İçinde Java sınıfı, driver kurulumu, capability listesi YOK; sadece kullanıcının ekranda ne yapacağı yazıyor. `maestro test login.yaml` dediğinde bu dosyanın gerçek bir dokunmaya nasıl dönüştüğünü izleyeceksin.",
        en: 'The start — you hold a single file: login.yaml. It has NO Java class, NO driver setup, NO capability list; it only says what the user does on screen. When you run `maestro test login.yaml`, you will watch how this file turns into a real tap.',
      },
      code: {
        tr: `appId: com.ornek.magaza
---
- launchApp
- tapOn: "Giriş Yap"`,
        en: `appId: com.example.shop
---
- launchApp
- tapOn: "Log In"`,
      },
      positions: {
        flow: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Adım 1 — Maestro CLI dosyayı okur: `---` üstündeki kısım ayarlardır (hangi uygulama: appId), altındaki her `-` satırı sırayla koşacak bir KOMUTTUR. Derleme adımı yoktur; dosya kaydedildiği an koşmaya hazırdır.',
        en: 'Step 1 — the Maestro CLI reads the file: the part above `---` is configuration (which app: appId), and every `-` line below it is a COMMAND that runs in order. There is no compile step; the file is ready to run the moment it is saved.',
      },
      positions: {
        flow: { x: 18, y: 50, scale: 0.95 },
        cli: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'flow', to: 'cli', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 2 — CLI cihaza bağlanır: Android tarafında adb üzerinden emülatöre küçük bir sürücü (driver) uygulaması kurar ve ekranın görünüm hiyerarşisini (view hierarchy) ondan okur. Senin ayrıca bir Appium sunucusu başlatman gerekmez.',
        en: 'Step 2 — the CLI connects to the device: on Android it installs a small driver app on the emulator over adb and reads the screen\'s view hierarchy through it. You do not have to start a separate Appium server.',
      },
      positions: {
        flow: { x: 12, y: 50, opacity: 0.4, scale: 0.8 },
        cli: { x: 38, y: 50, scale: 1.0 },
        device: { x: 68, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'cli', to: 'device', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 3 — uygulama açılır ama ekran henüz hazır DEĞİL: bir yükleme göstergesi dönüyor. Appium testinde burada WebDriverWait yazmazsan tıklama boşa gider. Maestro ise ekranın sakinleşmesini kendisi bekler — senin `sleep` yazmana gerek kalmaz.",
        en: 'Step 3 — the app opens but the screen is NOT ready yet: a loading spinner is turning. In an Appium test, if you do not write a WebDriverWait here, the tap goes nowhere. Maestro waits for the screen to settle by itself — you do not need to write a `sleep`.',
      },
      positions: {
        cli: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        device: { x: 48, y: 50, scale: 1.1 },
        spinner: { x: 76, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'device', to: 'spinner', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 4 — "Giriş Yap" metni hiyerarşide belirir ve Maestro elementin ortasına dokunur. Seçici bir id ya da XPath değil, kullanıcının ekranda GÖRDÜĞÜ metindir; bu yüzden flow okunurken bir test senaryosu gibi okunur.',
        en: 'Step 4 — the "Log In" text appears in the hierarchy and Maestro taps the center of the element. The selector is not an id or an XPath but the text the user SEES on screen; that is why a flow reads like a test case.',
      },
      positions: {
        device: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        spinner: { x: 48, y: 22, opacity: 0.2, scale: 0.6 },
        button: { x: 66, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'device', to: 'button', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 5 — sonuç makinenin okuyacağı biçimde yazılır: `--format junit` verilirse koşum bir JUnit XML raporu üretir. Pipeline bu dosyayı okuyup "geçti/kaldı" sonucunu kendi test sekmesinde gösterir — Java test raporlarıyla aynı format.',
        en: 'Step 5 — the result is written in a machine-readable form: with `--format junit` the run produces a JUnit XML report. The pipeline reads this file and shows "passed/failed" in its own test tab — the same format as Java test reports.',
      },
      code: {
        tr: `maestro test login.yaml --format junit --output rapor.xml`,
        en: `maestro test login.yaml --format junit --output report.xml`,
      },
      positions: {
        button: { x: 24, y: 50, opacity: 0.6, scale: 0.9 },
        report: { x: 64, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'button', to: 'report', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — metin değişirse ne olur? Tasarımcı butonu "Oturum Aç" yaparsa Maestro "Giriş Yap" metnini bekleme süresi boyunca arar, bulamaz ve flow KIRMIZI biter; hata ayıklama çıktısına ekran görüntüsü düşer. Sessiz bir yanlış PASS yok: ekranda gördüğün metin, testin sözleşmesidir.',
        en: 'Final (the contrast) — what if the text changes? If the designer renames the button to "Sign In", Maestro searches for "Log In" for the whole wait period, cannot find it, and the flow ends RED; a screenshot lands in the debug output. No silent false PASS: the text you see on screen is the test\'s contract.',
      },
      positions: {
        flow: { x: 16, y: 50, scale: 0.9 },
        device: { x: 46, y: 50, scale: 1.0 },
        spinner: { x: 76, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'flow', to: 'device' }, { from: 'device', to: 'spinner', color: '#ef4444' }],
    },
  ],
}

// ─── step-animation: tapOn komutunun içinde ne olur? ─────────────────────────
const tapOnInsideSteps = {
  type: 'step-animation',
  id: 'maestro-why-tapon-inside-steps',
  title: {
    tr: 'Adım Adım: Tek Bir tapOn Satırının İçinde Ne Olur?',
    en: 'Step by Step: What Happens Inside a Single tapOn Line?',
  },
  steps: [
    { id: 1, icon: '🌀', label: { tr: 'Ekranın sakinleşmesi beklenir', en: 'Wait for the screen to settle' }, detail: { tr: 'Animasyon ya da geçiş sürüyorsa Maestro önce ekranın durulmasını bekler; hareket eden bir elemente dokunmaya çalışmaz.', en: 'If an animation or transition is running, Maestro first waits for the screen to settle; it does not try to tap a moving element.' } },
    { id: 2, icon: '🌳', label: { tr: 'Görünüm hiyerarşisi okunur', en: 'The view hierarchy is read' }, detail: { tr: 'Cihazdaki sürücü uygulaması, ekrandaki tüm elementlerin metnini, id\'sini ve konumunu bir ağaç olarak CLI\'a gönderir.', en: 'The driver app on the device sends the text, id, and position of every on-screen element to the CLI as a tree.' } },
    { id: 3, icon: '🔎', label: { tr: 'Seçici aranır, yoksa tekrar denenir', en: 'The selector is searched, retried if missing' }, detail: { tr: '"Giriş Yap" metni ağaçta yoksa Maestro hemen pes etmez; bekleme süresi dolana kadar hiyerarşiyi yeniden okuyup arar.', en: 'If the "Log In" text is not in the tree, Maestro does not give up immediately; it re-reads and searches the hierarchy until the wait period expires.' } },
    { id: 4, icon: '👆', label: { tr: 'Elementin merkezine dokunulur', en: 'The element\'s center is tapped' }, detail: { tr: 'Bulunan elementin sınırlarından merkez koordinatı hesaplanır ve gerçek bir dokunma olayı gönderilir.', en: 'The center coordinate is computed from the found element\'s bounds and a real touch event is sent.' } },
    { id: 5, icon: '🧾', label: { tr: 'Bulunamazsa: kırmızı + kanıt', en: 'Not found: red + evidence' }, detail: { tr: 'Süre dolar ve element hâlâ yoksa komut fail olur, flow durur; hata ayıklama klasörüne ekran görüntüsü ve log yazılır.', en: 'If time runs out and the element is still missing, the command fails and the flow stops; a screenshot and logs are written to the debug folder.' } },
  ],
}

// ─── challenge (order-sort): bir flow dosyasının doğru sırası ────────────────
const flowOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-why-flow-order',
  question: {
    tr: 'Bir login flow dosyasının satırlarını, Maestro\'nun okuyup koşturacağı doğru sıraya diz.',
    en: 'Arrange the lines of a login flow file in the order Maestro reads and runs them.',
  },
  items: [
    { id: '1', text: { tr: 'appId: com.ornek.magaza (hangi uygulama)', en: 'appId: com.example.shop (which app)' }, order: 1 },
    { id: '2', text: { tr: '--- (ayarlar biter, komutlar başlar)', en: '--- (configuration ends, commands begin)' }, order: 2 },
    { id: '3', text: { tr: '- launchApp (uygulamayı aç)', en: '- launchApp (open the app)' }, order: 3 },
    { id: '4', text: { tr: '- tapOn: "E-posta" (alana dokun)', en: '- tapOn: "Email" (tap the field)' }, order: 4 },
    { id: '5', text: { tr: '- inputText: "qa@ornek.com" (yaz)', en: '- inputText: "qa@example.com" (type)' }, order: 5 },
    { id: '6', text: { tr: '- assertVisible: "Hoş geldin" (sonucu doğrula)', en: '- assertVisible: "Welcome" (verify the result)' }, order: 6 },
  ],
  xpReward: 10,
}

// ─── code-playground: ilk flow'u kendin tamamla ─────────────────────────────
const firstFlowPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-why',
  id: 'maestro-why-first-flow-practice',
  label: {
    tr: 'Kendin Dene: Sepete Ekleme Flow\'unu Tamamla',
    en: 'Try It Yourself: Complete the Add-to-Cart Flow',
  },
  language: 'yaml',
  task: {
    tr: 'Aşağıdaki flow, mağaza uygulamasında bir ürünü sepete ekliyor ama son iki satır eksik. TODO satırlarının yerine önce "Sepete Ekle" butonuna dokunan komutu, sonra "Sepette 1 ürün" metninin ekranda göründüğünü doğrulayan komutu yaz.',
    en: 'The flow below adds a product to the cart in the shop app, but the last two lines are missing. Replace the TODO lines with a command that taps the "Add to Cart" button, then a command that verifies the "1 item in cart" text is visible.',
  },
  explanation: {
    tr: 'Bu bir gerçek cihaz koşumu değil; amaç bir flow\'un iki temel hareketini, yani eylem (tapOn) ile doğrulamayı (assertVisible), kendi elinle yazmak. Doğrulamasız bir flow sadece tıklar ve hiçbir şeyi test etmez.',
    en: 'This is not a real device run; the goal is to write the two basic moves of a flow yourself: an action (tapOn) and a verification (assertVisible). A flow without a verification only taps and tests nothing.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp
# Arama kutusuna ürün adını yaz
- tapOn: "Ara"
- inputText: "Kablosuz Kulaklık"
- tapOn: "Kablosuz Kulaklık"
# Ürünü sepete ekle ve sonucu doğrula
- tapOn: "Sepete Ekle"
- assertVisible: "Sepette 1 ürün"`,
    en: `appId: com.example.shop
---
- launchApp
# Type the product name into the search box
- tapOn: "Search"
- inputText: "Wireless Headphones"
- tapOn: "Wireless Headphones"
# Add the product to the cart and verify the result
- tapOn: "Add to Cart"
- assertVisible: "1 item in cart"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp
# Arama kutusuna ürün adını yaz
- tapOn: "Ara"
- inputText: "Kablosuz Kulaklık"
- tapOn: "Kablosuz Kulaklık"
# Ürünü sepete ekle ve sonucu doğrula
TODO
TODO`,
    en: `appId: com.example.shop
---
- launchApp
# Type the product name into the search box
- tapOn: "Search"
- inputText: "Wireless Headphones"
- tapOn: "Wireless Headphones"
# Add the product to the cart and verify the result
TODO
TODO`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp
# Arama kutusuna ürün adını yaz
- tapOn: "Ara"
- inputText: "Kablosuz Kulaklık"
- tapOn: "Kablosuz Kulaklık"
# Ürünü sepete ekle ve sonucu doğrula
- tapOn: "Sepete Ekle"
- assertVisible: "Sepette 1 ürün"`,
    en: `appId: com.example.shop
---
- launchApp
# Type the product name into the search box
- tapOn: "Search"
- inputText: "Wireless Headphones"
- tapOn: "Wireless Headphones"
# Add the product to the cart and verify the result
- tapOn: "Add to Cart"
- assertVisible: "1 item in cart"`,
  },
  expected: {
    tr: 'Flow artık hem eylemi hem doğrulamayı içeriyor: sepet metni görünmezse flow kırmızı biter ve hata, kullanıcının gördüğü ekranla birebir eşleşir.',
    en: 'The flow now contains both the action and the verification: if the cart text does not appear, the flow ends red and the failure matches exactly what the user sees on screen.',
  },
  hints: [
    { tr: 'Her komut `- ` ile başlar ve bir öncekiyle aynı girintidedir. Butona dokunmak için yukarıdaki satırlarda kullanılan komutun aynısını kullan, sadece metni değiştir.', en: 'Every command starts with `- ` and has the same indentation as the previous one. To tap the button, reuse the exact command from the lines above and only change the text.' },
    { tr: 'Doğrulama komutu `assertVisible`\'dır. Maestro bu metni bekleme süresi boyunca arar; bulamazsa flow orada durur.', en: 'The verification command is `assertVisible`. Maestro searches for this text throughout the wait period; if it cannot find it, the flow stops there.' },
    { tr: 'İki TODO\'nun sırası önemlidir: önce eylem, sonra sonuç. Ters yazarsan doğrulama, butona henüz dokunulmadan koşar ve hep kırmızı olur.', en: 'The order of the two TODOs matters: action first, then result. Reverse them and the verification runs before the button is tapped, so it is always red.' },
  ],
  xpReward: 10,
}

// ─── Seçiciler ve yapı karşılaştırma kodu ───────────────────────────────────
const appiumVsMaestroCode = {
  type: 'code',
  language: 'java',
  title: { tr: 'Aynı adım Appium + Java ile (karşılaştırma için)', en: 'The same step with Appium + Java (for comparison)' },
  code: {
    tr: `// Appium: NASIL yapılacağını adım adım sen söylersin
WebDriverWait bekle = new WebDriverWait(driver, Duration.ofSeconds(10));
// Yükleme bitene kadar elementin tıklanabilir olmasını bekle
WebElement giris = bekle.until(
    ExpectedConditions.elementToBeClickable(
        AppiumBy.accessibilityId("login_button")));
giris.click();
// Sonucu doğrula
assertTrue(driver.findElement(AppiumBy.xpath("//*[@text='Hoş geldin']")).isDisplayed());`,
    en: `// Appium: you spell out HOW to do it, step by step
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
// Wait until the element is clickable after loading finishes
WebElement login = wait.until(
    ExpectedConditions.elementToBeClickable(
        AppiumBy.accessibilityId("login_button")));
login.click();
// Verify the result
assertTrue(driver.findElement(AppiumBy.xpath("//*[@text='Welcome']")).isDisplayed());`,
  },
}

const maestroFlowCode = {
  type: 'code',
  language: 'yaml',
  title: { tr: 'Aynı adım Maestro ile: login.yaml', en: 'The same step with Maestro: login.yaml' },
  code: {
    tr: `# Hangi uygulamanın test edileceği (Android paket adı / iOS bundle id)
appId: com.ornek.magaza
---
# Uygulamayı temiz başlat
- launchApp
# Ekranda görünen metne dokun; bekleme Maestro'nun işi
- tapOn: "Giriş Yap"
# Kullanıcının göreceği sonucu doğrula
- assertVisible: "Hoş geldin"`,
    en: `# Which app to test (Android package name / iOS bundle id)
appId: com.example.shop
---
# Launch the app fresh
- launchApp
# Tap the text visible on screen; waiting is Maestro's job
- tapOn: "Log In"
# Verify the result the user will see
- assertVisible: "Welcome"`,
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// SEKMELER
// ═══════════════════════════════════════════════════════════════════════════

const sections = [

  // ── 0: Neden Maestro? ───────────────────────────────────────────────────────
  {
    title: { tr: '📱 Neden Maestro?', en: '📱 Why Maestro?' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🚕',
        content: {
          tr: "Maestro ile Appium arasındaki fark, bir taksiye binince şoföre ADRESİ söylemekle her kavşakta TARİFİ vermek arasındaki farktır. Appium'da tarifi sen verirsin: \"bu id'li elementi bul, 10 saniye tıklanabilir olmasını bekle, sonra tıkla\". Maestro'da sadece adresi söylersin: `tapOn: \"Giriş Yap\"` — kırmızı ışıkta beklemek (yükleme göstergesi, animasyon, geç gelen liste) şoförün işidir. Peki Appium zaten her şeyi yapabiliyorken neden ikinci bir araca ihtiyaç var? Çünkü mobil testlerin kırmızıya dönmesinin en sık sebebi uygulamadaki bir hata değil ZAMANLAMADIR: test, ekran hazır olmadan dokunur. Appium bu sorumluluğu sana bırakır, Maestro üstlenir. Java tarafındaki karşılığı düşün: bir listeyi indeksle gezen `for` döngüsü NASIL yapılacağını söyler, `list.stream().filter(...)` ise NE istediğini — Appium testi `for` döngüsüne, Maestro flow'u stream'e benzer; daha az kontrol, çok daha az hata yüzeyi. QA bağlamındaki gerçek bedel şu: gece koşan mobil regresyonun yüzde kaçının \"tekrar koşunca geçti\" ile kapandığını say. Her flaky kırmızı, ekibin pipeline'a olan güvenini biraz daha aşındırır ve sonunda gerçek bir bug da \"yine flaky\" diye geçiştirilir. Maestro'nun vaadi daha hızlı test değil, daha güvenilir kırmızıdır.",
          en: 'The difference between Maestro and Appium is the difference between telling a taxi driver the ADDRESS and giving turn-by-turn DIRECTIONS at every junction. In Appium you give the directions: "find the element with this id, wait 10 seconds for it to be clickable, then click". In Maestro you only give the address: `tapOn: "Log In"` — waiting at red lights (a loading spinner, an animation, a late list) is the driver\'s job. But if Appium can already do everything, why do we need a second tool? Because the most common reason a mobile test turns red is not a bug in the app but TIMING: the test taps before the screen is ready. Appium leaves that responsibility to you; Maestro takes it on. Think of the Java parallel: a `for` loop walking a list by index says HOW to do it, while `list.stream().filter(...)` says WHAT you want — an Appium test resembles the `for` loop, a Maestro flow resembles the stream; less control, far less error surface. The real QA cost: count what share of your nightly mobile regression gets closed with "passed on re-run". Every flaky red erodes the team\'s trust in the pipeline a little more, until a real bug is dismissed as "flaky again". Maestro\'s promise is not faster tests but a more trustworthy red.',
        },
      },
      {
        type: 'heading',
        text: {
          tr: '🏢 Gerçek Senaryo: Tek Java Reposunda Web, API ve Mobil',
          en: '🏢 Real Scenario: Web, API and Mobile in One Java Repo',
        },
      },
      {
        type: 'text',
        content: {
          tr: "Yeni bir projeye katıldın. Web ve API testleri Java ile tek bir repoda yazılacak, mobil testler de aynı repoya girecek. Ekip mobil için Maestro'yu seçmiş; gerçek cihaz testleri ise BrowserStack'te koşacak. Bu sayfanın geri kalanı tam olarak bu kurulumu adım adım inşa eder: önce flow yazmayı öğrenirsin, sonra flow'ları Java reposuna bağlayan bir adaptör yazarsın, en sonunda da pull request açıldığında, merge sonrasında ve her gece hangi testin nerede koştuğunu belirleyen bir pipeline kurarsın. Akıl yürütme sorusu: ekip neden mobil testleri de Java ile Appium'da yazmadı? Çünkü üç test türünün hepsi Java'da olunca tutarlılık kazanılır ama mobilin en pahalı sorunu olan zamanlama problemi her test yazanın omzunda kalır. Maestro ile mobil flow'lar YAML'da kalır, Java ise sadece onları koşturan ve sonucunu raporlayan ince bir katman olur.",
          en: 'You have joined a new project. Web and API tests will be written in Java in a single repo, and mobile tests will live in the same repo. The team picked Maestro for mobile; real-device tests will run on BrowserStack. The rest of this page builds exactly this setup step by step: first you learn to write flows, then you write an adapter that connects flows to the Java repo, and finally you build a pipeline that decides which test runs where when a pull request opens, after a merge, and every night. Reasoning question: why did the team not write the mobile tests in Java with Appium as well? Having all three test types in Java buys consistency, but the most expensive mobile problem, timing, stays on the shoulders of every test author. With Maestro, mobile flows stay in YAML and Java becomes only a thin layer that runs them and reports the result.',
        },
      },
      appiumVsMaestroCode,
      maestroFlowCode,
      {
        type: 'text',
        content: {
          tr: "İki kod bloğunu yan yana oku. Appium örneğinde testin üçte ikisi beklemek ve element bulmakla ilgili; asıl niyet (\"Giriş Yap'a bas, hoş geldin mesajını gör\") bu altyapının içinde kayboluyor. Maestro flow'unda ise her satır bir niyettir. Bunun bir bedeli de var: Maestro'da döngü, koşul ya da karmaşık veri hazırlığı gibi programlama gerektiren işler için JavaScript adımları ya da dış bir katman gerekir. Bu yüzden doğru soru \"hangisi daha iyi\" değil, \"bu testin karmaşıklığı nerede yaşıyor\" sorusudur: karmaşıklık ekran akışındaysa Maestro, test verisi ve iş mantığındaysa Java katmanı.",
          en: 'Read the two code blocks side by side. In the Appium example, two thirds of the test is about waiting and finding elements; the actual intent ("press Log In, see the welcome message") gets lost inside that plumbing. In the Maestro flow every line is an intent. There is a price, too: in Maestro, anything that needs programming, such as loops, conditions, or complex data setup, requires JavaScript steps or an outside layer. So the right question is not "which one is better" but "where does this test\'s complexity live": if it lives in the screen flow, Maestro; if it lives in test data and business logic, the Java layer.',
        },
      },
      {
        type: 'table',
        headers: [
          { tr: 'Kriter', en: 'Criterion' },
          'Maestro',
          'Appium (Java)',
        ],
        rows: [
          [
            { tr: 'Test dili', en: 'Test language' },
            { tr: 'YAML flow (derleme yok)', en: 'YAML flow (no compile step)' },
            { tr: 'Java / Python / JS kodu', en: 'Java / Python / JS code' },
          ],
          [
            { tr: 'Bekleme', en: 'Waiting' },
            { tr: 'Otomatik: ekran sakinleşene ve element görünene kadar', en: 'Automatic: until the screen settles and the element appears' },
            { tr: 'Elle: WebDriverWait + ExpectedConditions', en: 'Manual: WebDriverWait + ExpectedConditions' },
          ],
          [
            { tr: 'Seçici', en: 'Selector' },
            { tr: 'Görünen metin, id, konum ilişkisi', en: 'Visible text, id, relative position' },
            { tr: 'accessibilityId, id, XPath, UiAutomator', en: 'accessibilityId, id, XPath, UiAutomator' },
          ],
          [
            { tr: 'Kurulum', en: 'Setup' },
            { tr: 'Tek CLI + Java 17', en: 'A single CLI + Java 17' },
            { tr: 'Appium sunucusu + driver + capability', en: 'Appium server + driver + capabilities' },
          ],
          [
            { tr: 'Gerçek iPhone', en: 'Real iPhone' },
            { tr: 'Yerelde yok; bulut cihaz çiftliğinde (BrowserStack)', en: 'Not locally; on a cloud device farm (BrowserStack)' },
            { tr: 'Destekleniyor (XCUITest driver)', en: 'Supported (XCUITest driver)' },
          ],
          [
            { tr: 'En güçlü olduğu yer', en: 'Strongest fit' },
            { tr: 'Ekran akışı ağırlıklı smoke ve regresyon', en: 'Screen-flow-heavy smoke and regression' },
            { tr: 'Karmaşık mantık, derin cihaz kontrolü', en: 'Complex logic, deep device control' },
          ],
        ],
      },
      {
        type: 'callout',
        color: 'purple',
        emoji: '🧱',
        title: { tr: 'LEGO ile Düşün: Hazır Parça mı, Tek Tek Tuğla mı?', en: 'Think in LEGO: Ready-Made Piece or Brick by Brick?' },
        content: {
          tr: "Appium ile test yazmak, bir kapıyı küçük tuğlalardan tek tek örmeye benzer: menteşe, çerçeve, kol — her parçayı sen seçer, sen yerleştirirsin; istediğin her şekli verebilirsin ama bir tuğlayı unutursan kapı açılmaz. Maestro ise hazır kapı parçasıdır: \"tapOn\" tek bir büyük parçadır ve içinde bekleme, arama, dokunma tuğlaları zaten birleştirilmiş gelir. İkinci LEGO oyunu: sık kullandığın \"giriş yap\" dizisini ayrı bir flow dosyasına koyup her testte tek parça olarak takabilirsin — bu, alt flow (runFlow) konusunun ta kendisi ve ileriki sekmelerde göreceksin.",
          en: 'Writing a test with Appium is like building a door brick by brick: hinge, frame, handle — you choose and place every piece; you can make any shape, but forget one brick and the door will not open. Maestro is a ready-made door piece: "tapOn" is one big brick with the wait, search, and tap bricks already joined inside. The second LEGO game: you can put your frequently used "log in" sequence into a separate flow file and snap it into every test as a single piece — that is exactly the subflow (runFlow) topic you will see in later tabs.',
        },
      },
      flowJourneyFilm,
      tapOnInsideSteps,
      flowOrderChallenge,
      firstFlowPractice,
      {
        type: 'quiz',
        question: {
          tr: 'Mobil testlerin kırmızıya dönmesinin en sık sebebi nedir ve Maestro buna nasıl yaklaşır?',
          en: 'What most often turns mobile tests red, and how does Maestro approach it?',
        },
        options: [
          { id: 'a', text: { tr: 'Uygulamadaki gerçek bug\'lar; Maestro bug\'ları otomatik düzeltir', en: 'Real bugs in the app; Maestro fixes bugs automatically' } },
          { id: 'b', text: { tr: 'Zamanlama: test, ekran hazır olmadan dokunur; Maestro ekranın sakinleşmesini ve elementin görünmesini kendisi bekler', en: 'Timing: the test taps before the screen is ready; Maestro itself waits for the screen to settle and the element to appear' } },
          { id: 'c', text: { tr: 'Cihaz pilinin bitmesi; Maestro cihazı şarj eder', en: 'The device battery running out; Maestro charges the device' } },
          { id: 'd', text: { tr: 'YAML dosyalarının çok uzun olması', en: 'YAML files being too long' } },
        ],
        correct: 'b',
        explanation: {
          tr: 'Mobil ekranlarda yükleme göstergesi, animasyon ve geç gelen veri çok yaygındır. Appium\'da bunu WebDriverWait ile sen yönetirsin; Maestro ise her komuttan önce ekranın durulmasını ve elementin belirmesini bekler, belirli bir süre boyunca yeniden dener.',
          en: 'Loading spinners, animations, and late data are very common on mobile screens. In Appium you manage this with WebDriverWait; Maestro waits for the screen to settle and the element to appear before each command, retrying for a period of time.',
        },
        retryQuestion: {
          question: {
            tr: 'Bir Maestro flow\'unda `tapOn: "Giriş Yap"` satırından önce neden `sleep` ya da açık bir bekleme komutu yazmak genellikle gerekmez?',
            en: 'Why is it usually unnecessary to write a `sleep` or an explicit wait command before `tapOn: "Log In"` in a Maestro flow?',
          },
          options: [
            { id: 'a', text: { tr: 'Çünkü tapOn, elementi bulana kadar bekleme süresi boyunca hiyerarşiyi yeniden okuyup arar', en: 'Because tapOn keeps re-reading and searching the hierarchy for the wait period until it finds the element' } },
            { id: 'b', text: { tr: 'Çünkü Maestro testleri her zaman yavaş çalıştırır', en: 'Because Maestro always runs tests slowly' } },
            { id: 'c', text: { tr: 'Çünkü YAML\'da bekleme komutu yoktur', en: 'Because YAML has no wait command' } },
            { id: 'd', text: { tr: 'Çünkü emülatör her zaman anında hazırdır', en: 'Because the emulator is always ready instantly' } },
          ],
          correct: 'a',
          explanation: {
            tr: 'Bekleme tapOn\'un içine gömülüdür: element yoksa Maestro süre dolana kadar tekrar arar, gereğinden uzun beklemez. Sabit bir sleep ise ya fazla bekler (yavaş suite) ya da yetmez (flaky test).',
            en: 'The wait is built into tapOn: if the element is missing, Maestro searches again until time runs out and waits no longer than needed. A fixed sleep either waits too long (a slow suite) or not long enough (a flaky test).',
          },
        },
      },
      {
        type: 'quiz',
        question: {
          tr: 'Ekip gerçek bir iPhone üzerinde Maestro flow\'u koşmak istiyor. Doğru yaklaşım hangisi?',
          en: 'The team wants to run a Maestro flow on a real iPhone. Which approach is correct?',
        },
        options: [
          { id: 'a', text: { tr: 'iPhone\'u USB ile bağlayıp yerelde `maestro test` çalıştırmak', en: 'Connect the iPhone over USB and run `maestro test` locally' } },
          { id: 'b', text: { tr: 'Yerelde iOS simülatörü kullanmak, gerçek iPhone testini ise BrowserStack gibi bir bulut cihaz çiftliğinde koşmak', en: 'Use the iOS simulator locally and run the real-iPhone test on a cloud device farm such as BrowserStack' } },
          { id: 'c', text: { tr: 'Android emülatöründe iOS uygulamasını açmak', en: 'Open the iOS app on the Android emulator' } },
          { id: 'd', text: { tr: 'Flow\'u Appium Java koduna elle çevirmek zorunludur', en: 'You must hand-convert the flow into Appium Java code' } },
        ],
        correct: 'b',
        explanation: {
          tr: 'Maestro yerelde Android emülatörü/cihazı ve iOS simülatörünü destekler, fiziksel iOS cihazını desteklemez. Gerçek iPhone testi, Maestro flow\'larını kendi cihazlarında koşturan bir bulut servisinde yapılır; flow dosyası değişmez.',
          en: 'Locally, Maestro supports Android emulators/devices and the iOS simulator, not physical iOS devices. Real-iPhone testing happens on a cloud service that runs Maestro flows on its own devices; the flow file stays the same.',
        },
        retryQuestion: {
          question: {
            tr: 'Aynı Maestro flow dosyası hem yerel emülatörde hem bulut cihaz çiftliğinde koşabiliyorsa, bu ekibe en çok ne kazandırır?',
            en: 'If the same Maestro flow file can run both on a local emulator and on a cloud device farm, what does that gain the team most?',
          },
          options: [
            { id: 'a', text: { tr: 'Testi bir kez yazıp, hızlı geri bildirim için yerelde, kapsam için bulutta koşmak', en: 'Writing the test once, running it locally for fast feedback and in the cloud for coverage' } },
            { id: 'b', text: { tr: 'Bulut faturasının sıfırlanması', en: 'The cloud bill dropping to zero' } },
            { id: 'c', text: { tr: 'Emülatörün gerçek cihazdan daha doğru sonuç vermesi', en: 'The emulator giving more accurate results than a real device' } },
            { id: 'd', text: { tr: 'Raporlamaya gerek kalmaması', en: 'No longer needing any reporting' } },
          ],
          correct: 'a',
          explanation: {
            tr: 'Tek kaynak, iki koşum yeri: geliştirici emülatörde dakikalar içinde sonuç alır, gece regresyonu ise aynı dosyayı gerçek cihazlarda koşar. Farklı yerlerde farklı test kopyası tutmak, iki kopyanın sessizce ayrışması demektir.',
            en: 'One source, two places to run: a developer gets a result on the emulator within minutes, and the nightly regression runs the same file on real devices. Keeping different test copies in different places means the two copies silently drift apart.',
          },
        },
      },
    ],
  },
]

// ═══════════════════════════════════════════════════════════════════════════
// HERO + SEKME BAŞLIKLARI
// ═══════════════════════════════════════════════════════════════════════════

const trHero = {
  title: '🎼 Maestro',
  subtitle: 'YAML Flow\'larla Mobil UI Test Otomasyonu',
  intro: "Maestro, mobil uygulamaları kullanıcının ekranda gördüğü metinle test eden açık kaynak bir UI test framework'üdür: testler derleme gerektirmeyen YAML flow'ları olarak yazılır ve bekleme işini araç kendisi üstlenir. Bu sayfada ilk flow'dan başlayıp flow'ları bir Java reposuna bağlamayı, Android emülatörünü Docker'da ve BrowserStack'te koşmayı, sonuçları da bir pipeline üzerinden raporlamayı öğreneceksin.",
}

const enHero = {
  title: '🎼 Maestro',
  subtitle: 'Mobile UI Test Automation with YAML Flows',
  intro: 'Maestro is an open-source mobile UI testing framework that tests apps through the text a user sees on screen: tests are written as YAML flows with no compile step, and the tool takes care of waiting itself. On this page you start from your first flow and learn to connect flows to a Java repo, run the Android emulator in Docker and on BrowserStack, and report results through a pipeline.',
}

// Sekme başlıkları sections dizisiyle BİREBİR aynı sırada olmalıdır. Yeni bir
// bölüm eklendiğinde başlığı iki listeye de aynı konuma yazılır.
const trTabs = [
  '📱 Neden Maestro?',
]

const enTabs = [
  '📱 Why Maestro?',
]

// ─── Export ─────────────────────────────────────────────────────────────────

export const maestroData = {
  tr: { hero: trHero, tabs: trTabs, sections },
  en: { hero: enHero, tabs: enTabs, sections },
}

// ─── Feynman checkpoint'leri (her bölümün sonuna) ───────────────────────────
const maestroFeynmanDefs = [
  {
    sectionIndex: 0,
    promptTr: 'Maestro\'nun Appium\'dan farkını ve bir mobil testin neden en çok zamanlama yüzünden kırmızıya döndüğünü, işe yeni başlayan birine anlatır gibi açıkla.',
    promptEn: 'Explain how Maestro differs from Appium and why a mobile test most often turns red because of timing, as if to someone just starting out.',
    keywords: [['yaml', 'flow'], ['bekle', 'wait', 'otomatik', 'automatic'], ['zamanlama', 'timing', 'flaky', 'hazir', 'hazır', 'ready'], ['appium', 'webdriverwait', 'java'], ['metin', 'text', 'ekran', 'screen']],
    minScore: 3,
    modelAnswerTr: "Bir mobil test çoğu zaman uygulama bozuk olduğu için değil, ekran hazır olmadan dokunduğu için kırmızıya döner: yükleme göstergesi dönerken, animasyon sürerken ya da liste geç gelirken yapılan dokunma boşa gider. Appium'da bu bekleme işini WebDriverWait ile testi yazan kişi yönetir; unutursa test flaky olur. Maestro'da test, derleme gerektirmeyen bir YAML flow'udur ve her komut ekranın sakinleşmesini ve elementin görünmesini kendisi bekler, belirli bir süre boyunca yeniden dener. Seçici de çoğunlukla kullanıcının ekranda gördüğü metindir; bu yüzden flow bir test senaryosu gibi okunur. Bedeli, döngü ve karmaşık veri hazırlığı gibi işlerin flow dışında bir katmana kalmasıdır.",
    modelAnswerEn: 'A mobile test most often turns red not because the app is broken but because it taps before the screen is ready: a tap made while a spinner turns, an animation runs, or a list arrives late goes nowhere. In Appium, the test author manages that waiting with WebDriverWait; forget it and the test becomes flaky. In Maestro, a test is a YAML flow with no compile step, and every command itself waits for the screen to settle and the element to appear, retrying for a period of time. The selector is usually the text the user sees on screen, so a flow reads like a test case. The price is that work like loops and complex data setup falls to a layer outside the flow.',
  },
]

fillMissingFeynman(maestroData, maestroFeynmanDefs)
