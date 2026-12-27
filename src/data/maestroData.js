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
        tr: 'Adım 2 — CLI cihaza bağlanır: Android tarafında bağlantı adb üzerinden kurulur ve ekranın görünüm hiyerarşisi (view hierarchy) cihazdan okunur. Uygulamana test bağımlılığı eklemen, özel bir test APK\'sı derlemen ya da ayrı bir Appium sunucusu başlatman gerekmez; tek ön koşul uygulamanın cihazda zaten kurulu olmasıdır.',
        en: 'Step 2 — the CLI connects to the device: on Android the connection goes over adb and the screen\'s view hierarchy is read from the device. You do not add test dependencies to your app, compile a special test APK, or start a separate Appium server; the only precondition is that the app is already installed on the device.',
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
    { id: 2, icon: '🌳', label: { tr: 'Görünüm hiyerarşisi okunur', en: 'The view hierarchy is read' }, detail: { tr: 'Ekrandaki tüm elementlerin metni, id\'si ve konumu cihazdan bir ağaç olarak okunur; seçici bu ağaçta aranır.', en: 'The text, id, and position of every on-screen element are read from the device as a tree; the selector is searched in that tree.' } },
    { id: 3, icon: '🔎', label: { tr: 'Seçici aranır, yoksa tekrar denenir', en: 'The selector is searched, retried if missing' }, detail: { tr: '"Giriş Yap" metni ağaçta yoksa Maestro hemen pes etmez; içeriğin yüklenmesini bekleyip hiyerarşiyi yeniden okur. Ne kadar bekleyeceği komuta göre değişir; bunu Bekleme sekmesinde ayrıntılı göreceksin.', en: 'If the "Log In" text is not in the tree, Maestro does not give up immediately; it waits for the content to load and re-reads the hierarchy. How long it waits depends on the command; you will see this in detail in the Waiting tab.' } },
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

// ── 0: Neden Maestro? ───────────────────────────────────────────────────────
const whySection = {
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
}

// ═══════════════════════════════════════════════════════════════════════════
// ⚙️ 1 — Kurulum
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: "cihaz yok" hatasından yeşil koşuma teşhis zinciri ───────────────
const setupDiagnosisFilm = {
  type: 'video-scene',
  id: 'maestro-setup-diagnosis-film',
  title: {
    tr: '🎬 Kurulum Teşhisi: Kırmızı İlk Koşumdan Yeşile',
    en: '🎬 Setup Diagnosis: From a Red First Run to Green',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'java',     emoji: '☕', label: { tr: 'Java 17+',          en: 'Java 17+' },          color: '#f59e0b' },
    { id: 'cli',      emoji: '🎼', label: { tr: 'Maestro CLI',       en: 'Maestro CLI' },       color: '#8b5cf6' },
    { id: 'adb',      emoji: '🔌', label: { tr: 'adb',               en: 'adb' },               color: '#0ea5e9' },
    { id: 'emulator', emoji: '📱', label: { tr: 'Emülatör',          en: 'Emulator' },          color: '#22c55e' },
    { id: 'apk',      emoji: '📦', label: { tr: 'app-debug.apk',     en: 'app-debug.apk' },     color: '#6366f1' },
    { id: 'error',    emoji: '🛑', label: { tr: 'Kırmızı koşum',     en: 'Red run' },           color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: "Yeni makinede ilk deneme: `maestro test login.yaml` yazıldı ve koşum hemen kırmızı bitti. Kurulumda hangi halkanın eksik olduğunu tahmin etmek yerine zinciri baştan sona tek tek yoklayacağız.",
        en: 'First attempt on a new machine: `maestro test login.yaml` was typed and the run ended red at once. Instead of guessing which link is missing, we will check the chain one link at a time from start to end.',
      },
      positions: {
        cli: { x: 30, y: 50, scale: 1.0 },
        error: { x: 66, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'cli', to: 'error', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Halka 1 — Java: Maestro CLI Java ile çalışır ve 17 ya da üstünü ister. `java -version` daha eski bir sürüm gösteriyorsa CLI ya hiç açılmaz ya da sürüm hatası verir. Burada sürüm doğru: ilk halka sağlam.',
        en: 'Link 1 — Java: the Maestro CLI runs on Java and needs 17 or higher. If `java -version` shows an older version, the CLI either does not start or fails with a version error. Here the version is right: the first link holds.',
      },
      code: { tr: `java -version`, en: `java -version` },
      positions: {
        java: { x: 30, y: 50, scale: 1.2, pulse: true },
        cli: { x: 62, y: 50, scale: 0.95 },
      },
      beams: [{ from: 'java', to: 'cli', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Halka 2 — cihaz: Maestro Android'e adb üzerinden bağlanır. `adb devices` boş bir liste döndürüyor: ortada açık bir emülatör yok. Asıl sorun buymuş; CLI'ın kendisi sağlam.",
        en: 'Link 2 — the device: Maestro connects to Android over adb. `adb devices` returns an empty list: there is no running emulator. That was the real problem; the CLI itself is fine.',
      },
      code: {
        tr: `adb devices
List of devices attached
(boş — açık cihaz yok)`,
        en: `adb devices
List of devices attached
(empty — no running device)`,
      },
      positions: {
        cli: { x: 22, y: 50, opacity: 0.6, scale: 0.85 },
        adb: { x: 50, y: 50, scale: 1.2, pulse: true },
        error: { x: 78, y: 50, scale: 0.9 },
      },
      beams: [{ from: 'cli', to: 'adb' }, { from: 'adb', to: 'error', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Düzeltme — emülatör başlatılır (Android Studio Device Manager ya da `maestro start-device --platform android`). Açıldıktan sonra `adb devices` artık `emulator-5554  device` satırını gösterir.',
        en: 'The fix — start an emulator (Android Studio Device Manager or `maestro start-device --platform android`). Once it is up, `adb devices` now shows the `emulator-5554  device` line.',
      },
      code: {
        tr: `adb devices
List of devices attached
emulator-5554   device`,
        en: `adb devices
List of devices attached
emulator-5554   device`,
      },
      positions: {
        adb: { x: 28, y: 50, scale: 1.0 },
        emulator: { x: 64, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'adb', to: 'emulator', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Halka 3 — uygulama: Maestro uygulamayı cihaza KURMAZ, kurulu olduğunu varsayar. `launchApp` hâlâ kırmızıysa sebep budur. APK bir kez `adb install` ile yüklenir; bu adım CI'da da unutulmamalı.",
        en: 'Link 3 — the app: Maestro does NOT install the app on the device; it assumes the app is already installed. If `launchApp` is still red, this is why. The APK is installed once with `adb install`; this step must not be forgotten in CI either.',
      },
      code: { tr: `adb install -r build/app-debug.apk`, en: `adb install -r build/app-debug.apk` },
      positions: {
        apk: { x: 30, y: 50, scale: 1.2, pulse: true },
        emulator: { x: 64, y: 50, scale: 1.05 },
      },
      beams: [{ from: 'apk', to: 'emulator', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Final — dört halka da yerinde: Java → CLI → adb → açık emülatör → kurulu uygulama. Aynı komut şimdi yeşil biter. Ders: kırmızı bir ilk koşumda flow dosyasını değil önce zinciri şüphelen.',
        en: 'Final — all four links are in place: Java → CLI → adb → running emulator → installed app. The same command now ends green. Lesson: on a red first run, suspect the chain before the flow file.',
      },
      positions: {
        java: { x: 10, y: 50, scale: 0.85 },
        cli: { x: 28, y: 50, scale: 0.85 },
        adb: { x: 46, y: 50, scale: 0.85 },
        emulator: { x: 66, y: 50, scale: 1.15, pulse: true },
        apk: { x: 86, y: 50, scale: 0.85 },
      },
      beams: [{ from: 'java', to: 'cli', color: '#22c55e' }, { from: 'cli', to: 'adb', color: '#22c55e' }, { from: 'adb', to: 'emulator', color: '#22c55e' }, { from: 'apk', to: 'emulator', color: '#22c55e' }],
    },
  ],
}

// ─── step-animation: kurulum doğrulama refleksi ─────────────────────────────
const setupVerifySteps = {
  type: 'step-animation',
  id: 'maestro-setup-verify-steps',
  title: {
    tr: 'Adım Adım: Yeni Bir Makinede (ya da CI Agent\'ında) Kurulumu Doğrulama',
    en: 'Step by Step: Verifying the Setup on a New Machine (or CI Agent)',
  },
  steps: [
    { id: 1, icon: '☕', label: { tr: 'java -version', en: 'java -version' }, detail: { tr: 'Sürüm 17 ya da üstü olmalı; JAVA_HOME da aynı kuruluma işaret etmeli. Makinede birden fazla JDK varsa PATH\'te önce gelen kazanır.', en: 'The version must be 17 or higher, and JAVA_HOME must point to the same installation. With several JDKs on the machine, whichever comes first on PATH wins.' } },
    { id: 2, icon: '🎼', label: { tr: 'maestro --help', en: 'maestro --help' }, detail: { tr: 'Komut bulunuyorsa CLI kurulu ve PATH\'te demektir. "komut bulunamadı" hatası kurulumun değil PATH\'in sorunudur; yeni bir terminal aç.', en: 'If the command is found, the CLI is installed and on PATH. A "command not found" error is a PATH problem, not an installation problem; open a new terminal.' } },
    { id: 3, icon: '🔌', label: { tr: 'adb devices', en: 'adb devices' }, detail: { tr: 'Listede "device" durumunda en az bir satır olmalı. "unauthorized" görürsen fiziksel cihazda USB hata ayıklama iznini onayla.', en: 'The list must contain at least one line in the "device" state. If you see "unauthorized", approve the USB debugging prompt on the physical device.' } },
    { id: 4, icon: '📦', label: { tr: 'Uygulama kurulu mu?', en: 'Is the app installed?' }, detail: { tr: 'adb shell pm list packages | grep <paket-adı> paketi göstermeli. Göstermiyorsa adb install ile yükle — Maestro bunu senin yerine yapmaz.', en: 'adb shell pm list packages | grep <package-name> must show the package. If it does not, install it with adb install — Maestro does not do this for you.' } },
    { id: 5, icon: '✅', label: { tr: 'İlk flow\'u koş', en: 'Run the first flow' }, detail: { tr: 'Sadece launchApp içeren bir flow ile başla. Yeşilse altyapı tamamdır; bundan sonraki kırmızılar artık flow\'un ya da uygulamanın sorunudur.', en: 'Start with a flow that only contains launchApp. If it is green the infrastructure is complete; any red after that is a problem in the flow or the app.' } },
  ],
}

// ─── challenge (order-sort): kurulum zincirinin sırası ──────────────────────
const setupOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-setup-chain-order',
  question: {
    tr: 'Boş bir makinede ilk Android flow\'unu koşturana kadar gereken adımları doğru sıraya diz.',
    en: 'Arrange the steps needed on a blank machine before the first Android flow can run.',
  },
  items: [
    { id: '1', text: { tr: 'Java 17+ kur ve JAVA_HOME\'u ayarla', en: 'Install Java 17+ and set JAVA_HOME' }, order: 1 },
    { id: '2', text: { tr: 'Maestro CLI\'ı kur, maestro --help ile doğrula', en: 'Install the Maestro CLI, verify with maestro --help' }, order: 2 },
    { id: '3', text: { tr: 'Android SDK platform-tools\'u (adb) kur', en: 'Install the Android SDK platform-tools (adb)' }, order: 3 },
    { id: '4', text: { tr: 'Emülatörü başlat, adb devices ile gör', en: 'Start the emulator, see it with adb devices' }, order: 4 },
    { id: '5', text: { tr: 'APK\'yı adb install ile cihaza yükle', en: 'Install the APK on the device with adb install' }, order: 5 },
    { id: '6', text: { tr: 'maestro test ile ilk flow\'u koş', en: 'Run the first flow with maestro test' }, order: 6 },
  ],
  xpReward: 10,
}

// ─── code-playground: CI ön kontrol betiğini tamamla ────────────────────────
const setupPreflightPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-setup',
  id: 'maestro-setup-preflight-practice',
  label: {
    tr: 'Kendin Dene: CI İçin Ön Kontrol Betiği',
    en: 'Try It Yourself: A Preflight Script for CI',
  },
  language: 'bash',
  task: {
    tr: 'Bu betik pipeline\'da Maestro koşmadan önce zinciri doğrular. İki TODO satırını doldur: önce bağlı cihazları listeleyen komutu, sonra APK\'yı cihaza (üzerine yazarak) yükleyen komutu yaz.',
    en: 'This script verifies the chain in the pipeline before Maestro runs. Fill in the two TODO lines: first the command that lists connected devices, then the command that installs the APK on the device (overwriting it).',
  },
  explanation: {
    tr: 'Gerçek bir terminal değil; amaç kırmızı bir mobil koşumu "flow bozuk" sanmadan önce altyapıyı kanıtlayan adımları kendi elinle sıralamak. Bu betik pipeline\'da ilk adım olursa altyapı sorunu, testin sorunu gibi görünmez.',
    en: 'This is not a real terminal; the goal is to write, in order, the steps that prove the infrastructure before you blame a red mobile run on a "broken flow". If this script is the first pipeline step, an infrastructure problem never looks like a test problem.',
  },
  code: {
    tr: `#!/usr/bin/env bash
set -e
# 1) Java sürümünü yazdır
java -version
# 2) Maestro CLI erişilebilir mi?
maestro --help > /dev/null
# 3) Bağlı cihazları listele
adb devices
# 4) Uygulamayı cihaza yükle (varsa üzerine yaz)
adb install -r build/app-debug.apk
# 5) Altyapı hazır, smoke flow'larını koş
maestro test flows/smoke`,
    en: `#!/usr/bin/env bash
set -e
# 1) Print the Java version
java -version
# 2) Is the Maestro CLI reachable?
maestro --help > /dev/null
# 3) List connected devices
adb devices
# 4) Install the app on the device (overwrite if present)
adb install -r build/app-debug.apk
# 5) Infrastructure ready, run the smoke flows
maestro test flows/smoke`,
  },
  starterCode: {
    tr: `#!/usr/bin/env bash
set -e
# 1) Java sürümünü yazdır
java -version
# 2) Maestro CLI erişilebilir mi?
maestro --help > /dev/null
# 3) Bağlı cihazları listele
TODO
# 4) Uygulamayı cihaza yükle (varsa üzerine yaz)
TODO
# 5) Altyapı hazır, smoke flow'larını koş
maestro test flows/smoke`,
    en: `#!/usr/bin/env bash
set -e
# 1) Print the Java version
java -version
# 2) Is the Maestro CLI reachable?
maestro --help > /dev/null
# 3) List connected devices
TODO
# 4) Install the app on the device (overwrite if present)
TODO
# 5) Infrastructure ready, run the smoke flows
maestro test flows/smoke`,
  },
  solutionCode: {
    tr: `#!/usr/bin/env bash
set -e
# 1) Java sürümünü yazdır
java -version
# 2) Maestro CLI erişilebilir mi?
maestro --help > /dev/null
# 3) Bağlı cihazları listele
adb devices
# 4) Uygulamayı cihaza yükle (varsa üzerine yaz)
adb install -r build/app-debug.apk
# 5) Altyapı hazır, smoke flow'larını koş
maestro test flows/smoke`,
    en: `#!/usr/bin/env bash
set -e
# 1) Print the Java version
java -version
# 2) Is the Maestro CLI reachable?
maestro --help > /dev/null
# 3) List connected devices
adb devices
# 4) Install the app on the device (overwrite if present)
adb install -r build/app-debug.apk
# 5) Infrastructure ready, run the smoke flows
maestro test flows/smoke`,
  },
  expected: {
    tr: 'Betik artık altyapının dört halkasını sırayla kanıtlıyor; set -e sayesinde ilk kopuk halkada durur ve hangi halkanın koptuğu logda tek bakışta görünür.',
    en: 'The script now proves the four infrastructure links in order; thanks to set -e it stops at the first broken link, and the log shows at a glance which link broke.',
  },
  hints: [
    { tr: 'Cihaz listesini veren komut adb aracının kendisidir; alt komutu "cihazlar" anlamına gelen İngilizce kelimedir.', en: 'The command that lists devices is the adb tool itself; its subcommand is the English word for "devices".' },
    { tr: 'Yükleme için adb install kullanılır. -r bayrağı uygulama zaten kuruluysa üzerine yazar; CI\'da aynı emülatör tekrar kullanıldığında bu bayrak olmadan yükleme hata verebilir.', en: 'Installation uses adb install. The -r flag overwrites the app if it is already installed; when CI reuses the same emulator, installation can fail without it.' },
    { tr: 'APK yolu betiğin son satırına kadar aynı kalır: build/app-debug.apk. Maestro uygulamayı kendisi kurmadığı için bu satır atlanırsa launchApp kırmızı olur.', en: 'The APK path stays the same through the script: build/app-debug.apk. Because Maestro does not install the app itself, skipping this line makes launchApp go red.' },
  ],
  xpReward: 10,
}

const setupSection = {
  title: { tr: '⚙️ Kurulum: Windows, Linux', en: '⚙️ Setup: Windows, Linux' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🎻',
      content: {
        tr: "Maestro kurulumu bir orkestra şefini işe almaya benzer: şef (Maestro CLI) ne kadar iyi olursa olsun, sahnede çalacak bir orkestra (açık bir cihaz) ve çalınacak bir nota (cihaza kurulmuş uygulama) yoksa tek bir ses çıkmaz. Bu yüzden kurulum tek komut değil, bir zincirdir: Java → Maestro CLI → adb → açık emülatör → kurulu uygulama. Peki neden Maestro uygulamayı da cihaza kendisi kurmuyor, emülatörü kendisi açmıyor? Çünkü aynı flow bugün senin emülatöründe, yarın CI'daki bir Docker konteynerinde, gece de bulutta gerçek bir telefonda koşacak; cihazı kimin, nasıl hazırladığı ortamdan ortama değişir ve Maestro bu kararı sana bırakır. Java tarafındaki karşılığı: JUnit testi yazarsın ama veritabanını JUnit açmaz, test ortamını kuran ayrı bir adım vardır. QA bağlamında bu ayrımı bilmemenin bedeli şudur: yeni bir CI agent'ında koşum kırmızı biter, ekip saatlerce flow'u inceler, oysa sorun emülatörün hiç açılmamış ya da APK'nın yüklenmemiş olmasıdır. Bu sekmedeki doğrulama adımları, altyapı sorununun test sorunu gibi görünmesini engeller.",
        en: 'Installing Maestro is like hiring an orchestra conductor: however good the conductor (the Maestro CLI) is, not a single note sounds without an orchestra on stage (a running device) and a score to play (the app installed on the device). That is why setup is not one command but a chain: Java → Maestro CLI → adb → running emulator → installed app. So why does Maestro not install the app on the device itself, or start the emulator itself? Because the same flow will run on your emulator today, in a Docker container in CI tomorrow, and on a real phone in the cloud at night; who prepares the device, and how, differs per environment, and Maestro leaves that decision to you. The Java parallel: you write a JUnit test, but JUnit does not start the database; a separate step sets up the test environment. The QA cost of not knowing this split: on a new CI agent the run ends red, the team inspects the flow for hours, while the real problem is that the emulator never started or the APK was never installed. The verification steps in this tab keep an infrastructure problem from looking like a test problem.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🔗 Önce Mantık: Maestro Neye İhtiyaç Duyar?', en: '🔗 Logic First: What Does Maestro Need?' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Halka', en: 'Link' },
        { tr: 'Neden gerekli?', en: 'Why is it needed?' },
        { tr: 'Doğrulama komutu', en: 'Verification command' },
      ],
      rows: [
        ['Java 17+', { tr: 'Maestro CLI Java üzerinde çalışır', en: 'The Maestro CLI runs on Java' }, 'java -version'],
        ['Maestro CLI', { tr: 'Flow dosyasını okuyup komutları cihaza gönderir', en: 'Reads the flow file and sends commands to the device' }, 'maestro --help'],
        [{ tr: 'adb (platform-tools)', en: 'adb (platform-tools)' }, { tr: "Maestro Android'e adb üzerinden bağlanır", en: 'Maestro connects to Android over adb' }, 'adb devices'],
        [{ tr: 'Açık bir cihaz', en: 'A running device' }, { tr: 'Emülatör ya da USB hata ayıklaması açık telefon', en: 'An emulator or a phone with USB debugging enabled' }, { tr: 'adb devices → "device" satırı', en: 'adb devices → a "device" line' }],
        [{ tr: 'Kurulu uygulama', en: 'Installed app' }, { tr: 'Maestro uygulamayı kurmaz, kurulu olduğunu varsayar', en: 'Maestro does not install the app; it assumes it is installed' }, 'adb shell pm list packages'],
      ],
    },
    {
      type: 'heading',
      text: { tr: '🐧 Linux Kurulumu (Mac için sıradaki sekmeye geç)', en: '🐧 Installing on Linux (on a Mac, go to the next tab)' },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Linux', en: 'Linux' },
      code: {
        tr: `# 1) Java 17 veya üstü kurulu mu?
java -version
# Beklenen: "17" ya da daha yeni bir sürüm numarası

# 2) Maestro CLI'ı kur
curl -fsSL "https://get.maestro.mobile.dev" | bash

# 3) YENİ bir terminal aç (PATH güncellensin) ve doğrula
maestro --help
# Beklenen: kullanım bilgisi ve test, start-device gibi alt komutların listesi

# 4) Android cihazını doğrula
adb devices
# Beklenen:
# List of devices attached
# emulator-5554   device`,
        en: `# 1) Is Java 17 or higher installed?
java -version
# Expected: a version number of "17" or newer

# 2) Install the Maestro CLI
curl -fsSL "https://get.maestro.mobile.dev" | bash

# 3) Open a NEW terminal (so PATH refreshes) and verify
maestro --help
# Expected: usage information and a list of subcommands such as test, start-device

# 4) Verify the Android device
adb devices
# Expected:
# List of devices attached
# emulator-5554   device`,
      },
    },
    {
      type: 'heading',
      text: { tr: '🪟 Windows Kurulumu: Altı Adım', en: '🪟 Installing on Windows: Six Steps' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Adım', en: 'Step' },
        { tr: 'Nasıl?', en: 'How?' },
        { tr: 'Bitti mi? Bunu gör', en: 'Done? You should see' },
      ],
      rows: [
        [{ tr: '1. Java 17', en: '1. Java 17' }, { tr: 'adoptium.net adresinden JDK 17 indir, kurulumda "Set JAVA_HOME" seçeneğini aç', en: 'Download JDK 17 from adoptium.net and turn on "Set JAVA_HOME" in the installer' }, { tr: 'java -version → 17', en: 'java -version → 17' }],
        [{ tr: '2. Android Studio', en: '2. Android Studio' }, { tr: 'developer.android.com/studio adresinden indir, varsayılan ayarlarla kur ve bir kez aç', en: 'Download it from developer.android.com/studio, install with the default settings and open it once' }, { tr: 'Açılış ekranı ve "More Actions" menüsü', en: 'The welcome screen with a "More Actions" menu' }],
        [{ tr: '3. Sanal telefon', en: '3. A virtual phone' }, { tr: 'More Actions → Virtual Device Manager → + → Pixel 8 → API 34 → ▶', en: 'More Actions → Virtual Device Manager → + → Pixel 8 → API 34 → ▶' }, { tr: 'Ekranda telefonun ana ekranı', en: 'The phone\'s home screen' }],
        [{ tr: '4. adb', en: '4. adb' }, { tr: "Path'e yeni satır: %LOCALAPPDATA%\\Android\\Sdk\\platform-tools", en: 'New line in Path: %LOCALAPPDATA%\\Android\\Sdk\\platform-tools' }, { tr: 'adb devices → emulator-5554   device', en: 'adb devices → emulator-5554   device' }],
        [{ tr: '5. Maestro', en: '5. Maestro' }, { tr: "GitHub releases sayfasından maestro.zip indir, C:\\maestro içine çıkar, Path'e C:\\maestro\\bin ekle", en: 'Download maestro.zip from the GitHub releases page, extract it to C:\\maestro, add C:\\maestro\\bin to Path' }, { tr: 'maestro --version → bir sürüm numarası', en: 'maestro --version → a version number' }],
        [{ tr: '6. İlk test', en: '6. Your first test' }, { tr: '"İlk Testin" sekmesine geç; Rehber uygulaması telefonda hazır, APK gerekmez', en: 'Move on to the "Your First Test" tab; Contacts is already on the phone, you need no APK' }, { tr: 'Terminalde işaretli satırlar', en: 'Ticked lines in the terminal' }],
      ],
    },
    {
      type: 'code',
      language: 'powershell',
      title: { tr: 'Windows (PowerShell): her adımı kontrol et', en: 'Windows (PowerShell): check every step' },
      code: {
        tr: `# Path'i komutla değil PENCEREDEN düzenle:
#   Başlat → "ortam değişkenleri" → Path → Düzenle → Yeni → klasörü yapıştır
#   Komutla yazma: PowerShell'de setx PATH "%PATH%;..." eski listenin yerine geçer
# Her değişiklikten sonra YENİ bir terminal aç, eskisi ayarı görmez.

# 1) Java 17 mi? Değilse hangi java'nın önce geldiğine bak
java -version
where.exe java

# 2) Telefon görünüyor mu?
adb devices
# Beklenen: emulator-5554   device

# 3) Maestro kurulu mu?
maestro --version
# Beklenen: bir sürüm numarası (ör. 2.14.0)
# "tanınmıyor" derse: C:\\maestro\\maestro\\bin gibi iç içe klasör olabilir
dir C:\\maestro\\bin`,
        en: `# Edit Path in the WINDOW, not with a command:
#   Start → "environment variables" → Path → Edit → New → paste the folder
#   Not by command: in PowerShell, setx PATH "%PATH%;..." replaces your old list
# Open a NEW terminal after every change, the old one can't see it.

# 1) Is it Java 17? If not, see which java comes first
java -version
where.exe java

# 2) Is the phone visible?
adb devices
# Expected: emulator-5554   device

# 3) Is Maestro installed?
maestro --version
# Expected: a version number (e.g. 2.14.0)
# If it is "not recognized": there may be a nested folder, C:\\maestro\\maestro\\bin
dir C:\\maestro\\bin`,
      },
    },
    {
      type: 'heading',
      text: { tr: '📱 Android Cihazı ve Uygulama', en: '📱 The Android Device and the App' },
    },
    {
      type: 'text',
      content: {
        tr: "Emülatörü Android Studio'nun Device Manager ekranından ya da doğrudan Maestro ile açabilirsin: `maestro start-device --platform android` bir emülatör oluşturup başlatır. En yeni Android sürümünü seçme; araçlar her yeni sürüme sonradan yetişir. API 34 dokümanın desteklenenler listesinde olduğu için güvenli bir başlangıçtır. Fiziksel bir telefon kullanacaksan geliştirici seçeneklerinden USB hata ayıklamasını açman yeterli. Son ve en sık unutulan halka uygulamanın kendisidir: Maestro uygulamayı cihaza kurmaz, testin başında kurulu olduğunu varsayar.",
        en: 'You can start the emulator from Android Studio\'s Device Manager or directly with Maestro: `maestro start-device --platform android` creates and starts an emulator. Don\'t pick the newest Android version; tools catch up with each new release later. API 34 is on the docs\' supported list, so it is a safe place to start. For a physical phone, enabling USB debugging in the developer options is enough. The last and most often forgotten link is the app itself: Maestro does not install the app on the device; it assumes the app is installed when the test starts.',
      },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Emülatörü başlat ve uygulamayı yükle', en: 'Start the emulator and install the app' },
      code: {
        tr: `# Maestro ile bir Android emülatörü oluştur ve başlat
maestro start-device --platform android

# Cihazın göründüğünü doğrula
adb devices

# Uygulamayı yükle (-r: zaten kuruluysa üzerine yaz)
adb install -r build/app-debug.apk
# Beklenen: Success

# Paketin kurulu olduğunu doğrula
adb shell pm list packages | grep com.ornek.magaza
# Beklenen: package:com.ornek.magaza`,
        en: `# Create and start an Android emulator with Maestro
maestro start-device --platform android

# Verify the device is visible
adb devices

# Install the app (-r: overwrite if already installed)
adb install -r build/app-debug.apk
# Expected: Success

# Verify the package is installed
adb shell pm list packages | grep com.example.shop
# Expected: package:com.example.shop`,
      },
    },
    {
      type: 'callout',
      color: 'blue',
      emoji: '🍏',
      title: { tr: 'iOS: Yalnızca macOS ve Yalnızca Simülatör', en: 'iOS: macOS Only, Simulator Only' },
      content: {
        tr: "iOS flow'ları macOS'ta Xcode ve Xcode Command Line Tools (xcode-select --install) kurulduktan sonra, Xcode'un yönettiği bir iOS simülatöründe koşar. Fiziksel bir iPhone'u kabloyla bağlayıp yerelde koşturamazsın; gerçek iPhone testi bulut cihaz çiftliğinde yapılır. Planlama sonucu: Windows ya da Linux bir CI agent'ında iOS flow'u koşmaz, iOS için ya bir macOS agent'ı ya da bulut gerekir.",
        en: 'iOS flows run on macOS, after Xcode and the Xcode Command Line Tools (xcode-select --install) are installed, on an iOS simulator managed by Xcode. You cannot connect a physical iPhone by cable and run it locally; real-iPhone testing happens on a cloud device farm. Planning consequence: iOS flows do not run on a Windows or Linux CI agent; iOS needs either a macOS agent or the cloud.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Beş Tuğlalık Kule', en: 'Think in LEGO: A Five-Brick Tower' },
      content: {
        tr: 'Kurulumu beş tuğlalık bir kule gibi düşün: en altta Java, üstünde Maestro CLI, sonra adb, sonra açık cihaz, en üstte kurulu uygulama. Flow dosyası bu kulenin tepesine takılan bayraktır. Ortadaki tek bir tuğlayı çekersen bayrak düşer ve düşen şey bayrak olduğu için herkes bayrağı suçlar. İkinci oyun: kuleyi her makinede elle dikmek yerine "ön kontrol" diye tek parçalık bir kalıp yap (bu sekmedeki betik) ve her yeni agent\'a aynı kalıbı bas; hangi tuğlanın eksik olduğu kalıba oturmayan yerden hemen anlaşılır.',
        en: 'Think of setup as a five-brick tower: Java at the bottom, the Maestro CLI on top of it, then adb, then a running device, and the installed app at the top. The flow file is the flag snapped onto the top of the tower. Pull out a single brick from the middle and the flag falls, and because the flag is what fell, everyone blames the flag. Second game: instead of stacking the tower by hand on every machine, make a one-piece "preflight" mold (the script in this tab) and press the same mold onto every new agent; whichever brick is missing shows at once where the mold does not fit.',
      },
    },
    {
      type: 'callout',
      color: 'green',
      emoji: '🖱️',
      title: { tr: 'Maestro Studio: Komutu Tıklayarak Bul', en: 'Maestro Studio: Find the Command by Clicking' },
      content: {
        tr: "Maestro Studio, açık cihazın ekranını gösteren bir masaüstü uygulamasıdır: bir elemente tıkladığında onu bulan seçiciyi ve önerilen komutu gösterir. İlk flow'larda hangi metnin ya da id'nin kullanılacağını keşfetmek için çok hızlıdır. Ama ürettiği komutu körü körüne kopyalama: önerilen seçici bazen ekranda iki yerde geçen bir metindir; hangisinin kararlı olduğuna Seçiciler sekmesindeki öncelik merdiveniyle sen karar verirsin.",
        en: 'Maestro Studio is a desktop app that shows the screen of the running device: when you click an element, it shows the selector that finds it and a suggested command. It is very fast for discovering which text or id to use in your first flows. But do not copy its output blindly: the suggested selector is sometimes a text that appears in two places on screen; you decide which one is stable using the priority ladder in the Selectors tab.',
      },
    },
    setupDiagnosisFilm,
    setupVerifySteps,
    setupOrderChallenge,
    setupPreflightPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Yeni bir CI agent\'ında `maestro test` ilk komutta kırmızı bitiyor; `java -version` 17 gösteriyor ve `maestro --help` çalışıyor. İlk bakacağın yer neresi?',
        en: 'On a new CI agent `maestro test` ends red on the first command; `java -version` shows 17 and `maestro --help` works. Where do you look first?',
      },
      options: [
        { id: 'a', text: { tr: 'Flow dosyasındaki seçiciler', en: 'The selectors in the flow file' } },
        { id: 'b', text: { tr: '`adb devices` çıktısı: açık bir cihaz var mı, uygulama kurulu mu?', en: 'The `adb devices` output: is there a running device, is the app installed?' } },
        { id: 'c', text: { tr: "Maestro'yu kaldırıp yeniden kurmak", en: 'Uninstalling and reinstalling Maestro' } },
        { id: 'd', text: { tr: 'Java sürümünü 21\'e yükseltmek', en: 'Upgrading Java to 21' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'İlk iki halka (Java ve CLI) kanıtlandı; sıradaki halka cihazdır. Açık bir cihaz yoksa ya da uygulama kurulu değilse hiçbir flow koşamaz. Seçicilere bakmak, altyapı kanıtlanmadan yapılan erken bir teşhistir.',
        en: 'The first two links (Java and the CLI) are proven; the next link is the device. Without a running device, or with the app not installed, no flow can run. Looking at selectors before the infrastructure is proven is a premature diagnosis.',
      },
      retryQuestion: {
        question: {
          tr: '`adb devices` listesi boş dönüyor. Bu ne anlama gelir?',
          en: '`adb devices` returns an empty list. What does that mean?',
        },
        options: [
          { id: 'a', text: { tr: 'Maestro kurulu değil', en: 'Maestro is not installed' } },
          { id: 'b', text: { tr: 'adb\'nin görebildiği açık bir emülatör ya da bağlı bir telefon yok', en: 'There is no running emulator or connected phone that adb can see' } },
          { id: 'c', text: { tr: 'Java sürümü yanlış', en: 'The Java version is wrong' } },
          { id: 'd', text: { tr: 'Flow dosyası hatalı', en: 'The flow file is wrong' } },
        ],
        correct: 'b',
        explanation: {
          tr: "adb devices yalnızca adb'nin gördüğü cihazları listeler. Boş liste, Maestro'nun bağlanabileceği bir cihaz olmadığı anlamına gelir; emülatörü başlat ya da telefonda USB hata ayıklamasını aç.",
          en: 'adb devices lists only the devices adb can see. An empty list means there is no device Maestro can connect to; start the emulator or enable USB debugging on the phone.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: "Emülatör açık ve `adb devices` onu gösteriyor, ama flow'un ilk satırı olan `launchApp` kırmızı. En olası sebep hangisi?",
        en: 'The emulator is running and `adb devices` shows it, but `launchApp`, the first line of the flow, is red. What is the most likely cause?',
      },
      options: [
        { id: 'a', text: { tr: 'Uygulama cihaza kurulu değil; Maestro uygulamayı kendisi kurmaz', en: 'The app is not installed on the device; Maestro does not install the app itself' } },
        { id: 'b', text: { tr: 'launchApp komutu Android\'de çalışmaz', en: 'The launchApp command does not work on Android' } },
        { id: 'c', text: { tr: 'Emülatör çok hızlı', en: 'The emulator is too fast' } },
        { id: 'd', text: { tr: 'YAML dosyasında Türkçe karakter var', en: 'The YAML file contains Turkish characters' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Maestro testin başında uygulamanın cihazda kurulu olduğunu varsayar. CI\'da build adımı APK üretir ama yükleme adımı unutulursa launchApp açacak bir uygulama bulamaz. Çözüm: koşumdan önce adb install -r.',
        en: 'Maestro assumes the app is installed on the device when the test starts. In CI, the build step produces an APK, but if the install step is forgotten, launchApp finds no app to open. The fix: adb install -r before the run.',
      },
      retryQuestion: {
        question: {
          tr: 'Pipeline\'da APK üretiliyor ama Maestro adımı uygulamayı bulamıyor. Hangi adım eksik?',
          en: 'The pipeline produces the APK, but the Maestro step cannot find the app. Which step is missing?',
        },
        options: [
          { id: 'a', text: { tr: 'Koşumdan önce APK\'yı cihaza yükleyen adb install adımı', en: 'The adb install step that installs the APK on the device before the run' } },
          { id: 'b', text: { tr: 'maestro --help adımı', en: 'The maestro --help step' } },
          { id: 'c', text: { tr: 'Java\'yı yeniden kurma adımı', en: 'A step that reinstalls Java' } },
          { id: 'd', text: { tr: 'Flow dosyasını yeniden adlandırma adımı', en: 'A step that renames the flow file' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'APK üretmek uygulamayı cihaza koymaz. Build ve yükleme ayrı adımlardır; Maestro ise yalnızca kurulu uygulamayı açabilir.',
          en: 'Producing an APK does not put the app on the device. Building and installing are separate steps, and Maestro can only open an installed app.',
        },
      },
    },
  ],
}

const setupFeynman = {
  sectionIndex: 1,
  promptTr: 'Maestro kurulumunun neden tek komut değil bir zincir olduğunu ve kırmızı bir ilk koşumda zinciri hangi sırayla yoklayacağını, işe yeni başlayan birine anlatır gibi açıkla.',
  promptEn: 'Explain why setting up Maestro is a chain rather than one command, and in what order you would check the chain on a red first run, as if to a newcomer.',
  keywords: [['java', '17'], ['adb', 'devices', 'cihaz', 'device'], ['emülatör', 'emulator', 'emulat'], ['kurulu', 'install', 'apk'], ['sıra', 'sira', 'order', 'zincir', 'chain']],
  minScore: 3,
  modelAnswerTr: "Maestro tek başına bir şey koşturmaz; çalışabilmesi için bir zincir gerekir: Java 17 ve üstü, Maestro CLI, Android'e bağlanmak için adb, açık bir emülatör ya da telefon ve o cihaza önceden kurulmuş uygulama. Maestro uygulamayı kurmaz ve emülatörü kendisi açmaz, çünkü aynı flow yerelde, CI'da ve bulutta farklı biçimde hazırlanan cihazlarda koşar. İlk koşum kırmızıysa zinciri baştan yoklarım: java -version, maestro --help, adb devices ve uygulamanın paket listesinde olup olmadığı. Hepsi sağlamsa ancak o zaman flow'un kendisine bakarım; böylece altyapı sorunu test sorunu gibi görünmez.",
  modelAnswerEn: 'Maestro does not run anything on its own; it needs a chain: Java 17 or higher, the Maestro CLI, adb to connect to Android, a running emulator or phone, and the app already installed on that device. Maestro does not install the app or start the emulator itself, because the same flow runs on devices prepared differently locally, in CI, and in the cloud. If the first run is red I check the chain from the start: java -version, maestro --help, adb devices, and whether the app is in the package list. Only when all of them hold do I look at the flow itself; that way an infrastructure problem never looks like a test problem.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 📄 2 — Flow Anatomisi
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: flow satır satır koşar, ilk kırmızı assertion'da durur ────────────
const flowAnatomyFilm = {
  type: 'video-scene',
  id: 'maestro-anatomy-fail-fast-film',
  title: {
    tr: '🎬 Flow Satır Satır: Fail-Fast Ne Demek?',
    en: '🎬 A Flow Line by Line: What Does Fail-Fast Mean?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'header', emoji: '🏷️', label: { tr: 'Başlık (appId)',      en: 'Header (appId)' },       color: '#0ea5e9' },
    { id: 'launch', emoji: '🚀', label: { tr: 'launchApp',           en: 'launchApp' },            color: '#8b5cf6' },
    { id: 'input',  emoji: '⌨️', label: { tr: 'inputText',           en: 'inputText' },            color: '#6366f1' },
    { id: 'tap',    emoji: '👆', label: { tr: 'tapOn',               en: 'tapOn' },                color: '#22c55e' },
    { id: 'assert', emoji: '🔍', label: { tr: 'assertVisible',       en: 'assertVisible' },        color: '#f59e0b' },
    { id: 'skip',   emoji: '⏭️', label: { tr: 'Koşmayan satırlar',   en: 'Lines that never run' }, color: '#94a3b8' },
  ],
  scenes: [
    {
      caption: {
        tr: '`---` çizgisinin üstü başlıktır: hangi uygulamanın test edileceği (appId), etiketler (tags), değişkenler (env). Bu kısım koşmaz, koşumun AYARIDIR. Komutlar çizginin altından başlar.',
        en: 'Everything above the `---` line is the header: which app is tested (appId), tags, and variables (env). This part does not run; it is the run\'s CONFIGURATION. Commands start below the line.',
      },
      code: {
        tr: `appId: com.ornek.magaza
tags:
  - smoke
---`,
        en: `appId: com.example.shop
tags:
  - smoke
---`,
      },
      positions: { header: { x: 50, y: 50, scale: 1.2, pulse: true } },
    },
    {
      caption: {
        tr: 'Satır 1 — `launchApp` varsayılan olarak çalışan uygulamayı önce durdurur, sonra yeniden başlatır. `clearState: true` eklenirse uygulama verisi de silinir: her koşum aynı temiz noktadan başlar.',
        en: 'Line 1 — by default `launchApp` first stops the running app, then starts it again. With `clearState: true` the app data is wiped too: every run starts from the same clean point.',
      },
      positions: {
        header: { x: 16, y: 50, opacity: 0.5, scale: 0.85 },
        launch: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'header', to: 'launch' }],
    },
    {
      caption: {
        tr: 'Satır 2-3 — eylemler: önce alana dokunulur, sonra metin yazılır. Her komut bir öncekinin bitmesini bekler; satırlar paralel değil SIRAYLA koşar.',
        en: 'Lines 2-3 — actions: first the field is tapped, then text is typed. Each command waits for the previous one to finish; lines run IN ORDER, not in parallel.',
      },
      positions: {
        launch: { x: 16, y: 50, opacity: 0.5, scale: 0.85 },
        tap: { x: 44, y: 50, scale: 1.1 },
        input: { x: 72, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'launch', to: 'tap' }, { from: 'tap', to: 'input', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Satır 4 — doğrulama: `assertVisible` metni hemen bulamazsa testi anında düşürmez; dokümana göre 7 saniyeye kadar tekrar dener. Bu, eylemle sonuç arasındaki kısa gecikmeleri karşılamak içindir.',
        en: 'Line 4 — verification: if `assertVisible` cannot find the text immediately, it does not fail the test at once; per the docs it retries for up to 7 seconds. This covers the short delay between an action and its result.',
      },
      positions: {
        input: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        assert: { x: 58, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'input', to: 'assert', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Kırmızı an — "Hoş geldin" 7 saniye içinde görünmedi. Maestro fail-fast çalışır: ilk başarısız komutta flow DURUR. Altındaki satırlar hiç koşmaz.',
        en: 'The red moment — "Welcome" did not appear within 7 seconds. Maestro is fail-fast: the flow STOPS at the first failing command. The lines below it never run.',
      },
      positions: {
        assert: { x: 34, y: 50, scale: 1.15, pulse: true },
        skip: { x: 72, y: 50, scale: 1.0, opacity: 0.6 },
      },
      beams: [{ from: 'assert', to: 'skip', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Ders — bir flow\'u uzun tutmak, ilk kırmızıdan sonrasını görünmez yapar. 30 satırlık tek flow yerine bir işe odaklanan kısa flow\'lar, hatanın tam olarak nerede olduğunu raporda tek satırla söyler.',
        en: 'The lesson — a long flow hides everything after the first red. Instead of one 30-line flow, short flows focused on one job tell you in a single report line exactly where the failure is.',
      },
      positions: {
        header: { x: 12, y: 50, scale: 0.8 },
        launch: { x: 30, y: 50, scale: 0.8 },
        tap: { x: 48, y: 50, scale: 0.8 },
        input: { x: 66, y: 50, scale: 0.8 },
        assert: { x: 84, y: 50, scale: 1.1, pulse: true },
      },
      beams: [{ from: 'header', to: 'launch' }, { from: 'launch', to: 'tap' }, { from: 'tap', to: 'input' }, { from: 'input', to: 'assert', color: '#f59e0b' }],
    },
  ],
}

// ─── step-animation: launchApp clearState ile temiz başlangıç ───────────────
const clearStateSteps = {
  type: 'step-animation',
  id: 'maestro-anatomy-clearstate-steps',
  title: {
    tr: 'Adım Adım: clearState Olmadan Neden Testler Birbirini Bozar?',
    en: 'Step by Step: Why Tests Break Each Other Without clearState',
  },
  steps: [
    { id: 1, icon: '🧪', label: { tr: 'Flow A giriş yapar', en: 'Flow A logs in' }, detail: { tr: 'Uygulama oturum bilgisini cihazda saklar; flow A bitince bu veri silinmez.', en: 'The app stores the session on the device; that data is not deleted when flow A ends.' } },
    { id: 2, icon: '🚀', label: { tr: 'Flow B düz launchApp ile başlar', en: 'Flow B starts with a plain launchApp' }, detail: { tr: 'Uygulama yeniden başlar ama veri yerinde kalır: B doğrudan ana sayfada açılır, giriş ekranını hiç görmez.', en: 'The app restarts but the data stays: B opens directly on the home screen and never sees the login screen.' } },
    { id: 3, icon: '🎲', label: { tr: 'Sonuç sıraya bağlı', en: 'The result depends on order' }, detail: { tr: 'B tek başına koşunca giriş ekranında, A\'dan sonra koşunca ana sayfada başlar. Aynı test, sıraya göre bazen yeşil bazen kırmızı.', en: 'Run alone, B starts on the login screen; run after A, it starts on the home screen. The same test is sometimes green, sometimes red, depending on order.' } },
    { id: 4, icon: '🧹', label: { tr: 'clearState: true', en: 'clearState: true' }, detail: { tr: 'launchApp, uygulamayı açmadan önce verisini siler. Her flow aynı temiz noktadan başlar; sıra artık önemli değildir.', en: 'launchApp wipes the app data before opening it. Every flow starts from the same clean point; order no longer matters.' } },
  ],
}

// ─── challenge (order-sort): eylem → doğrulama sırası ───────────────────────
const anatomyOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-anatomy-search-order',
  question: {
    tr: 'Ürün arama flow\'unun komutlarını doğru sıraya diz: temiz başlangıç, eylemler ve en sonda doğrulama.',
    en: 'Arrange the commands of a product search flow in the right order: a clean start, the actions, and verification at the end.',
  },
  items: [
    { id: '1', text: { tr: 'launchApp (clearState: true)', en: 'launchApp (clearState: true)' }, order: 1 },
    { id: '2', text: { tr: 'tapOn: "Ara"', en: 'tapOn: "Search"' }, order: 2 },
    { id: '3', text: { tr: 'inputText: "kulaklık"', en: 'inputText: "headphones"' }, order: 3 },
    { id: '4', text: { tr: 'hideKeyboard', en: 'hideKeyboard' }, order: 4 },
    { id: '5', text: { tr: 'scrollUntilVisible: "Kablosuz Kulaklık"', en: 'scrollUntilVisible: "Wireless Headphones"' }, order: 5 },
    { id: '6', text: { tr: 'assertVisible: "Kablosuz Kulaklık"', en: 'assertVisible: "Wireless Headphones"' }, order: 6 },
  ],
  xpReward: 10,
}

// ─── code-playground: temiz başlangıçlı login flow'u ────────────────────────
const anatomyLoginPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-flow-anatomy',
  id: 'maestro-anatomy-login-practice',
  label: {
    tr: 'Kendin Dene: Her Koşumda Temiz Başlayan Login Flow\'u',
    en: 'Try It Yourself: A Login Flow That Starts Clean Every Run',
  },
  language: 'yaml',
  task: {
    tr: 'Flow her seferinde temiz bir uygulamayla başlamalı ve şifre alanını önce temizleyip sonra yazmalı. İlk TODO\'ya uygulamayı verisini silerek açan launchApp bloğunu (iki satır), ikinci TODO\'ya alandaki eski metni silen komutu yaz.',
    en: 'The flow must start with a clean app every time and must clear the password field before typing. Write the launchApp block that opens the app after wiping its data (two lines) in the first TODO, and the command that deletes the old text in the field in the second TODO.',
  },
  explanation: {
    tr: 'Gerçek cihaz yok; amaç iki koruyucu alışkanlığı elle yazmak: temiz başlangıç (sıra bağımlılığını öldürür) ve alanı temizleyerek yazmak (otomatik doldurulmuş eski metnin yeni metinle birleşmesini önler).',
    en: 'There is no real device; the goal is to write two protective habits by hand: a clean start (it kills order dependency) and clearing a field before typing (it stops old autofilled text from merging with the new text).',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
# Uygulamayı verisini silerek aç
- launchApp:
    clearState: true
- tapOn: "E-posta"
- inputText: "qa@ornek.com"
- tapOn: "Şifre"
# Alanda kalmış eski metni sil
- eraseText
- inputText: "Gizli123!"
- tapOn: "Giriş Yap"
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
# Open the app after wiping its data
- launchApp:
    clearState: true
- tapOn: "Email"
- inputText: "qa@example.com"
- tapOn: "Password"
# Delete any old text left in the field
- eraseText
- inputText: "Secret123!"
- tapOn: "Log In"
- assertVisible: "Welcome"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
# Uygulamayı verisini silerek aç
TODO
- tapOn: "E-posta"
- inputText: "qa@ornek.com"
- tapOn: "Şifre"
# Alanda kalmış eski metni sil
TODO
- inputText: "Gizli123!"
- tapOn: "Giriş Yap"
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
# Open the app after wiping its data
TODO
- tapOn: "Email"
- inputText: "qa@example.com"
- tapOn: "Password"
# Delete any old text left in the field
TODO
- inputText: "Secret123!"
- tapOn: "Log In"
- assertVisible: "Welcome"`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
# Uygulamayı verisini silerek aç
- launchApp:
    clearState: true
- tapOn: "E-posta"
- inputText: "qa@ornek.com"
- tapOn: "Şifre"
# Alanda kalmış eski metni sil
- eraseText
- inputText: "Gizli123!"
- tapOn: "Giriş Yap"
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
# Open the app after wiping its data
- launchApp:
    clearState: true
- tapOn: "Email"
- inputText: "qa@example.com"
- tapOn: "Password"
# Delete any old text left in the field
- eraseText
- inputText: "Secret123!"
- tapOn: "Log In"
- assertVisible: "Welcome"`,
  },
  expected: {
    tr: 'Flow artık önceki koşumlardan bağımsız: oturum verisi silinmiş bir uygulamayla başlıyor ve şifre alanına yalnızca yeni değeri yazıyor.',
    en: 'The flow is now independent of earlier runs: it starts with an app whose session data is wiped and types only the new value into the password field.',
  },
  hints: [
    { tr: 'launchApp parametre alınca harita (map) biçimine geçer: komutun sonuna iki nokta konur, parametre bir alt satıra girintiyle yazılır.', en: 'When launchApp takes a parameter it switches to map form: a colon goes after the command and the parameter goes on the next line, indented.' },
    { tr: 'Silme komutu parametresiz yazılırsa dokümana göre 50 karaktere kadar siler; bir sayı verirsen o kadar karakter siler.', en: 'Written without a parameter, the erase command deletes up to 50 characters per the docs; give it a number and it deletes that many characters.' },
    { tr: 'Parametreli launchApp bloğu iki satırdır; ikinci satırın başında iki boşluk ek girinti olmalı, yoksa YAML parametreyi komuta bağlayamaz.', en: 'The parameterized launchApp block is two lines; the second line needs two extra spaces of indentation, otherwise YAML cannot attach the parameter to the command.' },
  ],
  xpReward: 10,
}

const flowAnatomySection = {
  title: { tr: '📄 Flow Anatomisi', en: '📄 Flow Anatomy' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🧾',
      content: {
        tr: "Bir Maestro flow'u yemek tarifine benzer: en üstte malzeme listesi (hangi uygulama, hangi etiketler, hangi değişkenler), bir çizgi, sonra numaralı adımlar. Tarifte adımlar sırayla yapılır ve üçüncü adımda yumurta bozuk çıkarsa pastayı fırına sürmezsin; Maestro da ilk başarısız komutta durur (fail-fast). Peki neden \"hata olsa da devam et, sonunda hepsini raporla\" demiyor? Çünkü bir UI akışında adımlar birbirine bağlıdır: giriş başarısız olduysa sonraki \"sepete ekle\" adımı yanlış ekranda koşar ve gerçek hatayı gömen sahte hatalar üretir. Java tarafında karşılığı: JUnit'te bir assertion düştüğünde metodun geri kalanı koşmaz; aynı mantık burada flow düzeyinde geçerlidir. QA bağlamında asıl soru şu: bir flow'a kaç iş yüklüyorsun? Giriş, arama, sepet ve ödemeyi tek flow'a koyarsan girişteki bir hata diğer üç alanı da görünmez yapar ve gece raporu \"1 kırmızı\" der ama aslında 4 alan test edilmemiştir. Bu sekme flow'un parçalarını ve hangi komutun ne zaman kullanılacağını gösterir.",
        en: 'A Maestro flow is like a recipe: at the top the ingredient list (which app, which tags, which variables), a line, then numbered steps. In a recipe the steps happen in order, and if the egg turns out to be bad at step three you do not put the cake in the oven; Maestro also stops at the first failing command (fail-fast). So why does it not say "keep going on failure and report everything at the end"? Because in a UI flow the steps depend on each other: if login failed, the next "add to cart" step runs on the wrong screen and produces fake failures that bury the real one. The Java parallel: in JUnit, once an assertion fails the rest of the method does not run; the same logic applies here at flow level. The real QA question: how many jobs do you load onto one flow? Put login, search, cart, and payment into one flow and a login failure makes the other three areas invisible; the nightly report says "1 red", but in reality 4 areas went untested. This tab shows the parts of a flow and which command to use when.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🏷️ Başlık ve Gövde', en: '🏷️ Header and Body' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Bir flow dosyasının iskeleti', en: 'The skeleton of a flow file' },
      code: {
        tr: `# ── Başlık: koşmaz, koşumun ayarıdır ──
appId: com.ornek.magaza      # Android paket adı / iOS bundle id
tags:
  - smoke                    # workspace koşumunda filtrelemek için
env:
  KULLANICI: qa@ornek.com    # flow içinde \${KULLANICI} ile okunur
---
# ── Gövde: komutlar yukarıdan aşağı sırayla koşar ──
- launchApp:
    clearState: true          # uygulama verisini silerek başlat
- tapOn: "E-posta"
- inputText: \${KULLANICI}
- assertVisible: "Şifre"`,
        en: `# ── Header: does not run, it configures the run ──
appId: com.example.shop      # Android package name / iOS bundle id
tags:
  - smoke                    # for filtering in a workspace run
env:
  USER_EMAIL: qa@example.com # read inside the flow as \${USER_EMAIL}
---
# ── Body: commands run top to bottom, in order ──
- launchApp:
    clearState: true          # start after wiping app data
- tapOn: "Email"
- inputText: \${USER_EMAIL}
- assertVisible: "Password"`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Komutların iki yazılışı vardır. Kısa yazılış tek değer alır: `- tapOn: \"Giriş Yap\"`. Parametre gerektiğinde komut harita biçimine geçer: komut adından sonra iki nokta, parametreler bir alt satırda girintili. YAML'da girinti anlam taşır; parametre satırını bir boşluk eksik yazarsan YAML onu komuta değil bir üst seviyeye bağlar ve hata mesajı çoğu zaman girintiden değil \"bilinmeyen komut\"tan bahseder.",
        en: 'Commands have two forms. The short form takes a single value: `- tapOn: "Log In"`. When parameters are needed, the command switches to map form: a colon after the command name, parameters indented on the next line. Indentation carries meaning in YAML; write a parameter line one space short and YAML attaches it to the level above instead of the command, and the error message usually talks about an "unknown command" rather than indentation.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🧰 Eylem Komutları', en: '🧰 Action Commands' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Komut', en: 'Command' },
        { tr: 'Ne yapar?', en: 'What does it do?' },
        { tr: 'Appium/Java karşılığı', en: 'Appium/Java equivalent' },
      ],
      rows: [
        ['launchApp', { tr: 'Uygulamayı durdurup yeniden açar; clearState: true ile veriyi de siler', en: 'Stops and reopens the app; clearState: true also wipes its data' }, 'driver.activateApp(...) / noReset=false'],
        ['tapOn', { tr: 'Seçiciyle bulunan elemente dokunur', en: 'Taps the element found by the selector' }, 'element.click()'],
        ['inputText', { tr: 'Odaktaki alana metin yazar', en: 'Types text into the focused field' }, 'element.sendKeys(...)'],
        ['eraseText', { tr: 'Alandan karakter siler (varsayılan 50\'ye kadar)', en: 'Deletes characters from the field (up to 50 by default)' }, 'element.clear()'],
        ['scrollUntilVisible', { tr: 'Element görünene kadar kaydırır (varsayılan zaman aşımı 20 sn)', en: 'Scrolls until the element is visible (default timeout 20 s)' }, { tr: 'UiScrollable / elle döngü', en: 'UiScrollable / a manual loop' }],
        ['swipe', { tr: 'Yön ya da başlangıç-bitiş noktasıyla kaydırma hareketi', en: 'A swipe gesture by direction or start-end points' }, { tr: 'W3C Actions', en: 'W3C Actions' }],
        ['hideKeyboard', { tr: 'Ekran klavyesini kapatır', en: 'Closes the on-screen keyboard' }, 'driver.hideKeyboard()'],
        ['back', { tr: 'Geri tuşu (yalnızca Android ve Web)', en: 'The back button (Android and Web only)' }, 'driver.navigate().back()'],
        ['takeScreenshot', { tr: 'Ekran görüntüsünü PNG olarak kaydeder', en: 'Saves a screenshot as a PNG' }, 'getScreenshotAs(...)'],
      ],
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Eylem komutları bir arada: ürün arama', en: 'Action commands together: product search' },
      code: {
        tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
- tapOn: "Ara"
- inputText: "kulaklık"
# Klavye sonuç listesini örtmesin
- hideKeyboard
# Ürün listenin aşağısındaysa görünene kadar kaydır
- scrollUntilVisible:
    element: "Kablosuz Kulaklık"
    direction: DOWN
- tapOn: "Kablosuz Kulaklık"
# Kanıt olarak ürün detay ekranını kaydet
- takeScreenshot: urun-detay`,
        en: `appId: com.example.shop
---
- launchApp:
    clearState: true
- tapOn: "Search"
- inputText: "headphones"
# Keep the keyboard from covering the result list
- hideKeyboard
# If the product is further down the list, scroll until it is visible
- scrollUntilVisible:
    element: "Wireless Headphones"
    direction: DOWN
- tapOn: "Wireless Headphones"
# Save the product detail screen as evidence
- takeScreenshot: product-detail`,
      },
    },
    {
      type: 'heading',
      text: { tr: '🔍 Doğrulama Komutları', en: '🔍 Verification Commands' },
    },
    {
      type: 'text',
      content: {
        tr: "Eylem komutları ekranı DEĞİŞTİRİR, doğrulama komutları ekranı SORGULAR. `assertVisible` bir elementin göründüğünü, `assertNotVisible` görünmediğini doğrular; ikisi de dokümana göre ilk denemede bulamazsa testi hemen düşürmez, 7 saniyeye kadar tekrar dener. `assertTrue` ise ekrandaki bir şeyi değil bir JavaScript ifadesinin doğruluğunu kontrol eder (örneğin bir değişkenin dolu olması). Akıl yürütme sorusu: hiç doğrulama komutu içermeyen ama yeşil biten bir flow neyi kanıtlar? Yalnızca tıklamaların bir yere çarptığını — uygulamanın doğru davrandığını değil. Doğrulamasız flow, sonucuna bakılmayan bir deneydir.",
        en: 'Action commands CHANGE the screen; verification commands QUERY it. `assertVisible` verifies that an element is visible, `assertNotVisible` that it is not; per the docs, neither fails the test immediately if the first check misses, they retry for up to 7 seconds. `assertTrue` checks not something on screen but whether a JavaScript expression is true (for example, that a variable is set). Reasoning question: what does a flow prove if it has no verification command but ends green? Only that the taps landed somewhere, not that the app behaved correctly. A flow without verification is an experiment whose result nobody looks at.',
      },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Olumlu ve olumsuz doğrulama', en: 'Positive and negative verification' },
      code: {
        tr: `- tapOn: "Sepete Ekle"
# Olumlu: beklenen sonuç ekranda
- assertVisible: "Sepette 1 ürün"
# Olumsuz: hata mesajı ekranda OLMAMALI
- assertNotVisible: "Stok yetersiz"
# Durum filtresiyle: buton görünür VE tıklanabilir olmalı
- assertVisible:
    text: "Ödemeye Geç"
    enabled: true`,
        en: `- tapOn: "Add to Cart"
# Positive: the expected result is on screen
- assertVisible: "1 item in cart"
# Negative: the error message must NOT be on screen
- assertNotVisible: "Out of stock"
# With a state filter: the button must be visible AND enabled
- assertVisible:
    text: "Checkout"
    enabled: true`,
      },
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '⚠️',
      title: { tr: 'Platform Farkı: back Komutu', en: 'Platform Difference: the back Command' },
      content: {
        tr: "`back` dokümana göre yalnızca Android ve Web'de desteklenir; iPhone'da donanım geri tuşu yoktur. Hem Android hem iOS'ta koşacak bir flow'da geri dönmek için ekrandaki geri düğmesine `tapOn` ile dokunmak daha taşınabilir bir yoldur. Platforma özel adımları ayırmanın yolu (runFlow + when: platform) Alt Flow sekmesinde.",
        en: '`back` is supported only on Android and Web per the docs; iPhones have no hardware back button. In a flow that will run on both Android and iOS, tapping the on-screen back button with `tapOn` is the more portable way to go back. How to separate platform-specific steps (runFlow + when: platform) is in the Subflows tab.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Kırmızı ve Yeşil Tuğlalar', en: 'Think in LEGO: Red and Green Bricks' },
      content: {
        tr: 'Flow\'u bir LEGO dizisi gibi kur: kırmızı tuğlalar eylemdir (launchApp, tapOn, inputText), yeşil tuğlalar doğrulamadır (assertVisible, assertNotVisible). Kural basit: her birkaç kırmızı tuğladan sonra bir yeşil gelmeli; yalnızca kırmızıdan oluşan bir dizi bir şey inşa eder ama hiçbir şeyi kontrol etmez. İkinci oyun: başlık kısmını dizinin altındaki taban plakası gibi düşün; appId plakanın hangi masaya (hangi uygulamaya) oturduğunu söyler, plaka yanlışsa üstündeki her tuğla yanlış masada durur.',
        en: 'Build a flow like a LEGO row: red bricks are actions (launchApp, tapOn, inputText), green bricks are verifications (assertVisible, assertNotVisible). The rule is simple: after every few red bricks a green one must follow; a row made only of red bricks builds something but checks nothing. Second game: think of the header as the baseplate under the row; appId says which table (which app) the plate sits on, and if the plate is wrong every brick on top stands on the wrong table.',
      },
    },
    flowAnatomyFilm,
    clearStateSteps,
    anatomyOrderChallenge,
    anatomyLoginPractice,
    {
      type: 'quiz',
      question: {
        tr: '20 satırlık bir flow\'un 5. satırındaki assertVisible kırmızı oldu. 6-20 arasındaki satırlara ne olur?',
        en: 'The assertVisible on line 5 of a 20-line flow went red. What happens to lines 6-20?',
      },
      options: [
        { id: 'a', text: { tr: 'Koşmaya devam ederler, sonunda hepsi raporlanır', en: 'They keep running and are all reported at the end' } },
        { id: 'b', text: { tr: 'Hiç koşmazlar: Maestro ilk başarısız komutta flow\'u durdurur', en: 'They never run: Maestro stops the flow at the first failing command' } },
        { id: 'c', text: { tr: 'Rastgele bir kısmı koşar', en: 'A random subset runs' } },
        { id: 'd', text: { tr: 'Flow baştan yeniden başlar', en: 'The flow restarts from the beginning' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'Maestro fail-fast çalışır. Bu yüzden uzun bir flow, ilk kırmızıdan sonraki her şeyi test edilmemiş bırakır; kısa ve tek işe odaklı flow\'lar raporu daha dürüst yapar.',
        en: 'Maestro is fail-fast. That is why a long flow leaves everything after the first red untested; short flows focused on one job make the report more honest.',
      },
      retryQuestion: {
        question: {
          tr: 'Bir doğrulamanın başarısız olsa bile flow\'u durdurmaması için hangi özellik kullanılır ve riski nedir?',
          en: 'Which property keeps a verification from stopping the flow even if it fails, and what is its risk?',
        },
        options: [
          { id: 'a', text: { tr: 'optional: true — hata uyarıya dönüşür, ama gerçek bir bug\'ı da sessizce geçirebilir', en: 'optional: true — the failure becomes a warning, but it can also let a real bug pass silently' } },
          { id: 'b', text: { tr: 'clearState: true — riski yoktur', en: 'clearState: true — it has no risk' } },
          { id: 'c', text: { tr: 'tags: smoke — testi hızlandırır', en: 'tags: smoke — it speeds up the test' } },
          { id: 'd', text: { tr: 'hideKeyboard — klavyeyi kapatır', en: 'hideKeyboard — it closes the keyboard' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'optional: true ile başarısız komut uyarı olarak işaretlenir ve flow devam eder. Gelip gidebilen bir kampanya afişi için meşrudur; ama zorunlu bir ekrana konursa kırmızı olması gereken testi yeşil gösterir.',
          en: 'With optional: true a failing command is marked as a warning and the flow continues. It is legitimate for a campaign banner that may come and go; put it on a mandatory screen and it shows green a test that should be red.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Bir test tek başına koşunca yeşil, başka bir login testinden sonra koşunca kırmızı. En olası sebep ve çözüm hangisi?',
        en: 'A test is green when run alone but red when run after another login test. What is the most likely cause and fix?',
      },
      options: [
        { id: 'a', text: { tr: 'Önceki testin oturum verisi cihazda kalıyor; launchApp\'e clearState: true eklenmeli', en: 'The previous test\'s session data stays on the device; add clearState: true to launchApp' } },
        { id: 'b', text: { tr: 'Emülatör yavaş; flow\'a sabit bekleme eklenmeli', en: 'The emulator is slow; add a fixed wait to the flow' } },
        { id: 'c', text: { tr: 'Maestro testleri paralel koşuyor', en: 'Maestro runs the tests in parallel' } },
        { id: 'd', text: { tr: 'YAML girintisi yanlış', en: 'The YAML indentation is wrong' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Düz launchApp uygulamayı yeniden başlatır ama verisini silmez; ikinci test önceki testin bıraktığı oturumla açılır. clearState: true her testi aynı temiz noktadan başlatır ve sıra bağımlılığını ortadan kaldırır.',
        en: 'A plain launchApp restarts the app but does not wipe its data; the second test opens with the session the previous test left behind. clearState: true starts every test from the same clean point and removes the order dependency.',
      },
      retryQuestion: {
        question: {
          tr: 'launchApp varsayılan olarak ne yapar?',
          en: 'What does launchApp do by default?',
        },
        options: [
          { id: 'a', text: { tr: 'Çalışan uygulamayı durdurup yeniden başlatır; veriyi silmez', en: 'It stops the running app and starts it again; it does not wipe data' } },
          { id: 'b', text: { tr: 'Uygulamayı kaldırıp yeniden kurar', en: 'It uninstalls and reinstalls the app' } },
          { id: 'c', text: { tr: 'Cihazı yeniden başlatır', en: 'It restarts the device' } },
          { id: 'd', text: { tr: 'Uygulama açıksa hiçbir şey yapmaz', en: 'It does nothing if the app is already open' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Dokümana göre launchApp varsayılan olarak çalışan uygulamayı önce durdurur. Veriyi silmek için clearState: true gerekir; uygulamayı durdurmadan öne getirmek için ise stopApp: false kullanılır.',
          en: 'Per the docs, launchApp stops the running app first by default. Wiping data needs clearState: true; bringing the app to the foreground without stopping it uses stopApp: false.',
        },
      },
    },
  ],
}

const flowAnatomyFeynman = {
  sectionIndex: 4,
  promptTr: 'Bir Maestro flow\'unun başlık ve gövde kısımlarını, eylem ile doğrulama komutlarının farkını ve fail-fast davranışının flow tasarımını nasıl etkilediğini anlat.',
  promptEn: 'Explain the header and body of a Maestro flow, the difference between action and verification commands, and how fail-fast behavior shapes flow design.',
  keywords: [['başlık', 'baslik', 'header', 'appid'], ['assertvisible', 'doğrula', 'dogrula', 'verif'], ['fail', 'durur', 'stop'], ['clearstate', 'temiz', 'clean'], ['kısa', 'kisa', 'short', 'tek iş', 'one job']],
  minScore: 3,
  modelAnswerTr: "Flow'un `---` çizgisinin üstü başlıktır ve koşmaz; hangi uygulamanın (appId), hangi etiketlerin ve değişkenlerin kullanılacağını söyler. Çizginin altındaki komutlar sırayla koşar. Eylem komutları (launchApp, tapOn, inputText) ekranı değiştirir, doğrulama komutları (assertVisible, assertNotVisible) ekranı sorgular; doğrulamasız bir flow yalnızca tıklar, hiçbir şeyi kanıtlamaz. Maestro ilk başarısız komutta durur, bu yüzden tek flow'a çok iş yüklemek ilk kırmızıdan sonrasını test edilmemiş bırakır. Her flow'u launchApp ve clearState: true ile temiz başlatmak da testleri birbirinin bıraktığı veriden bağımsız yapar.",
  modelAnswerEn: 'Everything above the `---` line of a flow is the header and does not run; it states which app (appId), tags, and variables are used. Commands below the line run in order. Action commands (launchApp, tapOn, inputText) change the screen; verification commands (assertVisible, assertNotVisible) query it; a flow without verification only taps and proves nothing. Maestro stops at the first failing command, so loading many jobs onto one flow leaves everything after the first red untested. Starting every flow with launchApp and clearState: true also makes tests independent of data left behind by others.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎯 3 — Seçiciler
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: iki "Sil" butonu ve göreli seçici ────────────────────────────────
const twoDeleteButtonsFilm = {
  type: 'video-scene',
  id: 'maestro-selectors-two-delete-film',
  title: {
    tr: '🎬 Aynı Metin İki Yerde: Yanlış Ürün Nasıl Silinir?',
    en: '🎬 The Same Text in Two Places: How the Wrong Item Gets Deleted',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'flow',   emoji: '📄', label: { tr: 'tapOn: "Sil"',         en: 'tapOn: "Delete"' },          color: '#0ea5e9' },
    { id: 'row1',   emoji: '🎧', label: { tr: 'Satır 1: Kulaklık',    en: 'Row 1: Headphones' },        color: '#6366f1' },
    { id: 'del1',   emoji: '🗑️', label: { tr: 'Sil (1)',              en: 'Delete (1)' },               color: '#ef4444' },
    { id: 'row2',   emoji: '⌚', label: { tr: 'Satır 2: Akıllı Saat', en: 'Row 2: Smart Watch' },       color: '#6366f1' },
    { id: 'del2',   emoji: '🗑️', label: { tr: 'Sil (2)',              en: 'Delete (2)' },               color: '#22c55e' },
    { id: 'rel',    emoji: '🧭', label: { tr: 'rightOf: "Akıllı Saat"', en: 'rightOf: "Smart Watch"' }, color: '#f59e0b' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Sepette iki ürün var ve her satırda aynı "Sil" butonu duruyor. Test akıllı saati silmek istiyor; flow\'da yalnızca `tapOn: "Sil"` yazıyor.',
        en: 'There are two items in the cart and each row has the same "Delete" button. The test wants to delete the smart watch; the flow only says `tapOn: "Delete"`.',
      },
      positions: {
        row1: { x: 30, y: 30, scale: 1.0 }, del1: { x: 70, y: 30, scale: 1.0 },
        row2: { x: 30, y: 72, scale: 1.0 }, del2: { x: 70, y: 72, scale: 1.0 },
      },
    },
    {
      caption: {
        tr: 'Metin seçicisi ekranda "Sil" ile eşleşen İLK elementi bulur: birinci satırdaki buton. Hiyerarşide hangisinin önce geldiğini sen belirlemezsin.',
        en: 'The text selector finds the FIRST element matching "Delete" on screen: the button in the first row. You do not decide which one comes first in the hierarchy.',
      },
      positions: {
        flow: { x: 12, y: 50, scale: 1.0 },
        row1: { x: 40, y: 30, scale: 0.9 }, del1: { x: 76, y: 30, scale: 1.25, pulse: true },
        row2: { x: 40, y: 72, scale: 0.9, opacity: 0.6 }, del2: { x: 76, y: 72, scale: 0.9, opacity: 0.6 },
      },
      beams: [{ from: 'flow', to: 'del1', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Sonuç: kulaklık silindi ama test yine de yeşil bitebilir — çünkü sadece "sepette 1 ürün" yazısını doğruluyordu. Yanlış ürün silindi, doğru sayı kaldı: sessiz yanlış PASS.',
        en: 'The result: the headphones were deleted, yet the test can still end green — because it only verified "1 item in cart". The wrong item was deleted, the right count remained: a silent false PASS.',
      },
      positions: {
        row1: { x: 40, y: 30, scale: 0.7, opacity: 0.25 }, del1: { x: 76, y: 30, scale: 0.7, opacity: 0.25 },
        row2: { x: 40, y: 60, scale: 1.1, pulse: true }, del2: { x: 76, y: 60, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'Düzeltme — göreli seçici: "Akıllı Saat metninin SAĞINDAKİ Sil". Seçici artık ekrandaki konuma göre tek bir elemente iner. Bir blokta birden fazla özellik varsa hepsi aynı anda sağlanmalıdır (VE).',
        en: 'The fix — a relative selector: "the Delete to the RIGHT of the Smart Watch text". The selector now narrows to a single element by its position on screen. When a block has several properties, all must hold at once (AND).',
      },
      code: {
        tr: `- tapOn:
    text: "Sil"
    rightOf: "Akıllı Saat"`,
        en: `- tapOn:
    text: "Delete"
    rightOf: "Smart Watch"`,
      },
      positions: {
        rel: { x: 14, y: 50, scale: 1.15, pulse: true },
        row1: { x: 44, y: 30, scale: 0.85, opacity: 0.6 }, del1: { x: 80, y: 30, scale: 0.85, opacity: 0.6 },
        row2: { x: 44, y: 72, scale: 1.0 }, del2: { x: 80, y: 72, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'rel', to: 'row2', color: '#f59e0b' }, { from: 'row2', to: 'del2', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'En kalıcı çözüm geliştiriciyle konuşmaktır: her satırdaki butona benzersiz bir id (resource-id ya da accessibility identifier) verilirse seçici ne metne ne konuma bağımlı kalır.',
        en: 'The most durable fix is a conversation with the developer: give each row\'s button a unique id (resource-id or accessibility identifier) and the selector depends on neither text nor position.',
      },
      code: {
        tr: `- tapOn:
    id: "sepet_sil_akilli_saat"`,
        en: `- tapOn:
    id: "cart_delete_smart_watch"`,
      },
      positions: {
        flow: { x: 20, y: 50, scale: 1.0 },
        del2: { x: 64, y: 50, scale: 1.3, pulse: true },
      },
      beams: [{ from: 'flow', to: 'del2', color: '#22c55e' }],
    },
  ],
}

// ─── step-animation: seçici öncelik merdiveni ───────────────────────────────
const selectorLadderSteps = {
  type: 'step-animation',
  id: 'maestro-selectors-ladder-steps',
  title: {
    tr: 'Adım Adım: Seçici Öncelik Merdiveni (Kalıcıdan Kırılgana)',
    en: 'Step by Step: The Selector Priority Ladder (Durable to Fragile)',
  },
  steps: [
    { id: 1, icon: '🆔', label: { tr: 'Benzersiz id', en: 'A unique id' }, detail: { tr: 'Metin, dil ve tasarım değişse de kalır. Yalnızca geliştirici id\'yi değiştirirse kırılır.', en: 'Survives text, language, and design changes. Breaks only if a developer changes the id.' } },
    { id: 2, icon: '🔤', label: { tr: 'Görünen metin', en: 'Visible text' }, detail: { tr: 'Okunması en kolay seçici; ama metin değişince ya da uygulama başka dilde açılınca kırılır.', en: 'The easiest selector to read; but it breaks when the text changes or the app opens in another language.' } },
    { id: 3, icon: '🧭', label: { tr: 'Göreli seçici', en: 'A relative selector' }, detail: { tr: 'Aynı metin birden çok yerdeyse below / rightOf / childOf ile daraltılır; düzen değişirse kırılır.', en: 'When the same text appears in several places, below / rightOf / childOf narrows it; it breaks if the layout changes.' } },
    { id: 4, icon: '🔢', label: { tr: 'index', en: 'index' }, detail: { tr: 'Sıfırdan başlayan sıra numarası. Listeye bir öğe eklenince yanlış elemente dokunur; son çare.', en: 'A zero-based position number. When an item is added to the list it taps the wrong element; a last resort.' } },
    { id: 5, icon: '📍', label: { tr: 'Koordinat (point)', en: 'Coordinates (point)' }, detail: { tr: 'Doküman da açıkça önermez: ekran boyutu değişince başka bir yere dokunur. Yalnızca seçicisi olmayan çizimler için.', en: 'The docs explicitly discourage it: when the screen size changes it taps somewhere else. Only for drawings that have no selector.' } },
  ],
}

// ─── challenge (order-sort): merdiveni kalıcıdan kırılgana diz ──────────────
const selectorOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-selectors-ladder-order',
  question: {
    tr: 'Seçici türlerini en kalıcıdan en kırılgana doğru sırala.',
    en: 'Order the selector types from most durable to most fragile.',
  },
  items: [
    { id: '1', text: { tr: 'id: "sepete_ekle_butonu"', en: 'id: "add_to_cart_button"' }, order: 1 },
    { id: '2', text: { tr: 'text: "Sepete Ekle"', en: 'text: "Add to Cart"' }, order: 2 },
    { id: '3', text: { tr: 'text: "Sil" + rightOf: "Akıllı Saat"', en: 'text: "Delete" + rightOf: "Smart Watch"' }, order: 3 },
    { id: '4', text: { tr: 'text: "Sil" + index: 1', en: 'text: "Delete" + index: 1' }, order: 4 },
    { id: '5', text: { tr: 'point: "90%,50%"', en: 'point: "90%,50%"' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: dinamik metin ve göreli seçici ────────────────────────
const selectorPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-selectors',
  id: 'maestro-selectors-relative-practice',
  label: {
    tr: 'Kendin Dene: Doğru Ürünü Sil, Değişen Toplamı Doğrula',
    en: 'Try It Yourself: Delete the Right Item, Verify a Changing Total',
  },
  language: 'yaml',
  task: {
    tr: 'Sepette iki "Sil" butonu var. İlk TODO\'da yalnızca "Akıllı Saat" satırındaki butona dokunan bir tapOn bloğu yaz (metin + o metnin sağında olma koşulu). İkinci TODO\'da tutarı her gün değişebilen "Toplam: ... TL" yazısını sabit bir sayıya bağlamadan doğrulayan assertVisible satırını yaz.',
    en: 'There are two "Delete" buttons in the cart. In the first TODO, write a tapOn block that taps only the button in the "Smart Watch" row (the text plus the condition of being to the right of that text). In the second TODO, write an assertVisible line that verifies the "Total: ... USD" text without tying it to a fixed amount, since the amount can change daily.',
  },
  explanation: {
    tr: 'Gerçek bir cihaz yok; amaç iki seçici becerisini elle yazmak: aynı metni konumla daraltmak ve metin seçicisinin regex olduğunu kullanarak değişen kısmı .* ile karşılamak.',
    en: 'There is no real device; the goal is to write two selector skills by hand: narrowing the same text by position, and using the fact that the text selector is a regex to match the changing part with .*.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- tapOn: "Sepetim"
# Yalnızca Akıllı Saat satırındaki Sil butonu
- tapOn:
    text: "Sil"
    rightOf: "Akıllı Saat"
# Silinen ürün artık listede olmamalı
- assertNotVisible: "Akıllı Saat"
# Tutar değişebilir; metin seçicisi regex olduğu için .* ile karşıla
- assertVisible: "Toplam: .* TL"`,
    en: `appId: com.example.shop
---
- tapOn: "My Cart"
# Only the Delete button in the Smart Watch row
- tapOn:
    text: "Delete"
    rightOf: "Smart Watch"
# The deleted item must no longer be in the list
- assertNotVisible: "Smart Watch"
# The amount can change; the text selector is a regex, so match it with .*
- assertVisible: "Total: .* USD"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- tapOn: "Sepetim"
# Yalnızca Akıllı Saat satırındaki Sil butonu
TODO
# Silinen ürün artık listede olmamalı
- assertNotVisible: "Akıllı Saat"
# Tutar değişebilir; metin seçicisi regex olduğu için .* ile karşıla
TODO`,
    en: `appId: com.example.shop
---
- tapOn: "My Cart"
# Only the Delete button in the Smart Watch row
TODO
# The deleted item must no longer be in the list
- assertNotVisible: "Smart Watch"
# The amount can change; the text selector is a regex, so match it with .*
TODO`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- tapOn: "Sepetim"
# Yalnızca Akıllı Saat satırındaki Sil butonu
- tapOn:
    text: "Sil"
    rightOf: "Akıllı Saat"
# Silinen ürün artık listede olmamalı
- assertNotVisible: "Akıllı Saat"
# Tutar değişebilir; metin seçicisi regex olduğu için .* ile karşıla
- assertVisible: "Toplam: .* TL"`,
    en: `appId: com.example.shop
---
- tapOn: "My Cart"
# Only the Delete button in the Smart Watch row
- tapOn:
    text: "Delete"
    rightOf: "Smart Watch"
# The deleted item must no longer be in the list
- assertNotVisible: "Smart Watch"
# The amount can change; the text selector is a regex, so match it with .*
- assertVisible: "Total: .* USD"`,
  },
  expected: {
    tr: 'Flow artık doğru ürünü siliyor ve silindiğini kanıtlıyor; toplam doğrulaması da fiyat değişikliğinde kırılmıyor.',
    en: 'The flow now deletes the right item and proves it was deleted; the total check also survives price changes.',
  },
  hints: [
    { tr: 'İki koşulu aynı blokta yazarsan Maestro ikisini birden sağlayan elementi arar: text ile rightOf alt alta, aynı girintide.', en: 'Write the two conditions in the same block and Maestro looks for the element that satisfies both: text and rightOf one below the other, at the same indentation.' },
    { tr: 'rightOf bir seçici alır; buradaki en kısa biçimi, satırdaki ürünün görünen adıdır.', en: 'rightOf takes a selector; its shortest form here is the visible name of the product in the row.' },
    { tr: 'Değişen tutarı yazmak yerine nokta-yıldız kullan: "Toplam: " ile " TL" arasındaki her şeyi kabul eder.', en: 'Instead of writing the changing amount, use dot-star: it accepts everything between "Total: " and " USD".' },
  ],
  xpReward: 10,
}

const selectorsSection = {
  title: { tr: '🎯 Seçiciler', en: '🎯 Selectors' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🏘️',
      content: {
        tr: "Seçici, bir arkadaşına kalabalık bir apartmanda birini tarif etmeye benzer. \"Ahmet'i bul\" dersen ve binada üç Ahmet varsa ilk kapıyı açan Ahmet'le konuşursun; \"3. kattaki, mavi kapılı daire\" dersen doğru kişiye gidersin ama boya değişirse tarif çöker; en sağlamı kapı numarasıdır (id). Peki zaten metinle her şeyi bulabiliyorken neden id istemek için geliştiriciyle konuşmaya değer? Çünkü metin, ürünün en sık değişen parçasıdır: pazarlama butonu \"Satın Al\"dan \"Hemen Al\"a çevirir, uygulama İngilizce açılır, kampanya metni eklenir — ve her biri testi kırar, uygulama doğru çalışırken. Java tarafındaki karşılık Selenium'dan tanıdık: By.id kalıcıdır, By.xpath(\"//div[3]/span\") ilk tasarım değişikliğinde kırılır; Maestro'da aynı merdiven metin, göreli konum, index ve koordinatla devam eder. QA bağlamındaki asıl tehlike kırmızı test değil, yanlış elemente dokunup yeşil biten testtir: iki \"Sil\" butonlu bir sepette yanlış ürünü silip \"sepette 1 ürün\" yazısını görünce PASS veren flow, gerçek bir bug'ı aylarca saklayabilir.",
        en: 'A selector is like describing someone to a friend in a crowded apartment building. Say "find Ahmet" and with three Ahmets in the building you talk to whoever opens the first door; say "the flat with the blue door on the 3rd floor" and you reach the right person, until the paint changes; the most durable is the door number (the id). So if text can already find everything, why is it worth asking the developer for ids? Because text is the most frequently changing part of a product: marketing renames "Buy" to "Buy Now", the app opens in English, a campaign line is added — and each of them breaks the test while the app works correctly. The Java parallel is familiar from Selenium: By.id is durable, By.xpath("//div[3]/span") breaks at the first design change; in Maestro the same ladder continues with text, relative position, index, and coordinates. The real QA danger is not a red test but a test that taps the wrong element and ends green: in a cart with two "Delete" buttons, a flow that deletes the wrong item and passes on seeing "1 item in cart" can hide a real bug for months.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🔤 Temel Seçiciler: text, id, index', en: '🔤 Core Selectors: text, id, index' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Aynı elemente üç farklı yoldan ulaşmak', en: 'Reaching the same element three ways' },
      code: {
        tr: `# 1) Görünen metin (kısa yazılış text: ile aynıdır)
- tapOn: "Sepete Ekle"

# 2) id: Android'de resource-id, iOS'ta accessibility identifier
#    Android resource-id paket önekiyle gelebilir; regex olduğu için .* ile karşılanır
- tapOn:
    id: ".*sepete_ekle_butonu"

# 3) index: aynı seçiciyle eşleşen elementlerin sıfırdan başlayan sırası
- tapOn:
    text: "Sepete Ekle"
    index: 1          # ikinci eşleşme`,
        en: `# 1) Visible text (the short form is the same as text:)
- tapOn: "Add to Cart"

# 2) id: resource-id on Android, accessibility identifier on iOS
#    An Android resource-id can carry a package prefix; it is a regex, so match it with .*
- tapOn:
    id: ".*add_to_cart_button"

# 3) index: the zero-based position among elements matching the same selector
- tapOn:
    text: "Add to Cart"
    index: 1          # the second match`,
      },
    },
    {
      type: 'callout',
      color: 'red',
      emoji: '🧨',
      title: { tr: 'Tuzak: text ve id Varsayılan Olarak Regex\'tir', en: 'Trap: text and id Are Regexes by Default' },
      content: {
        tr: "Dokümana göre tüm metin seçicileri düzenli ifade (regex) olarak yorumlanır. Bu, değişen kısımları .* ile karşılamayı kolaylaştırır ama bir tuzak da getirir: noktalar, parantezler, köşeli parantez, + ve $ gibi karakterler özel anlam taşır. \"Fiyat (TL)\" yazan bir etiket, parantezler gruplama sayıldığı için olduğu gibi eşleşmeyebilir. Böyle bir metni ya özel karakterleri ters eğik çizgiyle kaçırarak ya da özel karakter içermeyen bir parçasını .* ile birleştirerek seç. Belirti tanıdıktır: element ekranda görünür ama Maestro bulamaz.",
        en: 'Per the docs, all text selectors are interpreted as regular expressions. That makes matching changing parts with .* easy, but it also brings a trap: characters such as dots, parentheses, square brackets, + and $ carry special meaning. A label reading "Price (USD)" may not match as written, because the parentheses count as a group. Select such text either by escaping the special characters with a backslash or by combining a part without special characters with .*. The symptom is familiar: the element is visible on screen, but Maestro cannot find it.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🧭 Göreli ve Durum Seçicileri', en: '🧭 Relative and State Selectors' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Seçici', en: 'Selector' },
        { tr: 'Anlamı', en: 'Meaning' },
        { tr: 'Ne zaman?', en: 'When?' },
      ],
      rows: [
        ['below / above', { tr: 'Verilen elementin altında / üstünde', en: 'Below / above the given element' }, { tr: 'Form alanı, etiketinin altındaysa', en: 'When a form field sits under its label' }],
        ['leftOf / rightOf', { tr: 'Verilen elementin solunda / sağında', en: 'To the left / right of the given element' }, { tr: 'Liste satırındaki butonlar', en: 'Buttons in a list row' }],
        ['childOf', { tr: 'Doğrudan ebeveyni verilen element olan', en: 'Whose direct parent is the given element' }, { tr: 'Belirli bir kartın içindeki buton', en: 'A button inside a specific card' }],
        ['containsChild', { tr: 'Doğrudan çocuğu verilen element olan', en: 'Whose direct child is the given element' }, { tr: 'Belirli bir ürün adını içeren satır', en: 'The row containing a given product name' }],
        ['containsDescendants', { tr: 'Herhangi bir derinlikte bu elementleri içeren', en: 'Containing these elements at any depth' }, { tr: 'İç içe düzenlerde kartı bulmak', en: 'Finding a card in nested layouts' }],
        ['enabled / checked / focused / selected', { tr: 'Elementin durumu (true / false)', en: 'The element state (true / false)' }, { tr: 'Buton aktif mi, kutu işaretli mi', en: 'Is the button enabled, is the box checked' }],
      ],
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Göreli ve durum seçicileri birlikte', en: 'Relative and state selectors together' },
      code: {
        tr: `# Etiketin altındaki alana dokun
- tapOn:
    below: "Teslimat Adresi"
# Bir bloktaki tüm koşullar aynı anda sağlanmalı (VE)
- tapOn:
    id: ".*odeme_butonu"
    enabled: true
    below: "Toplam: .* TL"
# Kullanım koşullarının işaretli olduğunu doğrula
- assertVisible:
    id: ".*kosullar_kutusu"
    checked: true`,
        en: `# Tap the field below the label
- tapOn:
    below: "Delivery Address"
# All conditions in one block must hold at the same time (AND)
- tapOn:
    id: ".*pay_button"
    enabled: true
    below: "Total: .* USD"
# Verify that the terms box is checked
- assertVisible:
    id: ".*terms_checkbox"
    checked: true`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Akıl yürütme sorusu: Maestro'nun Appium'dan farklı olarak XPath'i neden hiç sunmadığını düşün. XPath, hiyerarşinin YAPISINI tarif eder (\"üçüncü div'in içindeki span\"); yapı, ekranın en kararsız kısmıdır. Maestro seni kullanıcının gördüğü şeye (metin), geliştiricinin verdiği kimliğe (id) ve ekrandaki konum ilişkisine (göreli seçiciler) yönlendirir. Appium sayfasındaki mobil locator önceliğiyle karşılaştırırsan aynı mantığı görürsün: accessibility id ve resource-id önce, XPath en son. Maestro bu son basamağı tamamen kaldırmıştır.",
        en: 'Reasoning question: think about why Maestro, unlike Appium, offers no XPath at all. XPath describes the STRUCTURE of the hierarchy ("the span inside the third div"); structure is the least stable part of a screen. Maestro steers you toward what the user sees (text), the identity the developer assigns (id), and the positional relationship on screen (relative selectors). Compare it with the mobile locator priority on the Appium page and you see the same logic: accessibility id and resource-id first, XPath last. Maestro removes that last rung altogether.',
      },
    },
    {
      type: 'callout',
      color: 'blue',
      emoji: '🌍',
      title: { tr: 'Çok Dilli Uygulamada Metin Seçicisi', en: 'Text Selectors in a Multilingual App' },
      content: {
        tr: "Uygulaman Türkçe ve İngilizce açılıyorsa \"Giriş Yap\" metniyle yazılmış flow, İngilizce cihazda \"Log In\" bulamayıp kırılır. Üç yol var: (1) id kullanmak — en kalıcısı; (2) regex ile iki dili birden karşılamak: \"Giriş Yap|Log In\"; (3) metni flow başlığında değişkene koyup dile göre dışarıdan vermek. İkinci yol hızlıdır ama her yeni dilde büyür; uzun vadede geliştiriciden id istemek daha ucuzdur.",
        en: 'If your app opens in English and German, a flow written with the "Log In" text breaks on a German device, because there the button says "Anmelden". There are three ways out: (1) use an id — the most durable; (2) match both languages with a regex: "Log In|Anmelden"; (3) put the text into a variable in the flow header and pass it in per language. The second way is quick but grows with every new language; in the long run, asking the developer for ids is cheaper.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Doğru Tuğlayı Seçmek', en: 'Think in LEGO: Picking the Right Brick' },
      content: {
        tr: 'Kutuda yüzlerce kırmızı 2x4 tuğla var ve sen belirli birini istiyorsun. "Kırmızı 2x4" demek (metin) ilk eline geleni verir. "Mavi plakanın sağındaki kırmızı 2x4" demek (göreli seçici) doğrusunu verir, ama biri plakayı kaydırırsa şaşırır. En iyisi tuğlanın altına bir numara yazmaktır (id): kutu ne kadar karışırsa karışsın aynı tuğla bulunur. İkinci oyun: koşulları üst üste koymak iki LEGO parçasını kilitlemek gibidir; text + rightOf + enabled üçü birden oturmadıkça parça yerine geçmez.',
        en: 'The box holds hundreds of red 2x4 bricks and you want one particular brick. Saying "red 2x4" (text) gives you the first one at hand. Saying "the red 2x4 to the right of the blue plate" (a relative selector) gives you the right one, until someone moves the plate. Best of all is writing a number under the brick (an id): however mixed up the box gets, the same brick is found. Second game: stacking conditions is like locking two LEGO pieces together; the piece does not click into place until text + rightOf + enabled all fit at once.',
      },
    },
    twoDeleteButtonsFilm,
    selectorLadderSteps,
    selectorOrderChallenge,
    selectorPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Ekranda "İndirim (%20)" yazan bir etiket açıkça görünüyor ama `assertVisible: "İndirim (%20)"` kırmızı. En olası sebep nedir?',
        en: 'A label reading "Discount (20%)" is clearly visible on screen, but `assertVisible: "Discount (20%)"` is red. What is the most likely cause?',
      },
      options: [
        { id: 'a', text: { tr: 'Metin seçicisi regex olarak yorumlanır; parantezler gruplama sayılır ve metin olduğu gibi eşleşmez', en: 'The text selector is interpreted as a regex; the parentheses count as a group and the text does not match as written' } },
        { id: 'b', text: { tr: 'assertVisible yüzde işaretini desteklemez', en: 'assertVisible does not support the percent sign' } },
        { id: 'c', text: { tr: 'Emülatör çok yavaş', en: 'The emulator is too slow' } },
        { id: 'd', text: { tr: 'Etiket aslında bir görsel', en: 'The label is actually an image' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Dokümana göre metin seçicileri regex\'tir. Parantez gibi özel karakterler ya ters eğik çizgiyle kaçırılmalı ya da özel karakter içermeyen bir parçayla .* birleştirilerek (örneğin "İndirim.*") seçilmelidir.',
        en: 'Per the docs, text selectors are regexes. Special characters such as parentheses must either be escaped with a backslash or avoided by combining a part without special characters with .* (for example "Discount.*").',
      },
      retryQuestion: {
        question: {
          tr: 'Tutarı her gün değişen "Toplam: 349,90 TL" yazısını flow\'da en sağlam nasıl doğrularsın?',
          en: 'How do you verify most robustly a "Total: 349.90 USD" text whose amount changes daily?',
        },
        options: [
          { id: 'a', text: { tr: 'assertVisible: "Toplam: .* TL" — değişen kısmı regex ile karşılamak', en: 'assertVisible: "Total: .* USD" — match the changing part with a regex' } },
          { id: 'b', text: { tr: 'Her gün flow\'daki tutarı elle güncellemek', en: 'Update the amount in the flow by hand every day' } },
          { id: 'c', text: { tr: 'Doğrulamayı tamamen kaldırmak', en: 'Remove the verification entirely' } },
          { id: 'd', text: { tr: 'point ile ekranın ortasına dokunmak', en: 'Tap the middle of the screen with point' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Metin seçicisi regex olduğu için .* değişen tutarı karşılar; flow hem metnin varlığını doğrular hem de fiyat değişince kırılmaz. Tutarın kendisinin doğruluğu ise API ya da veritabanı testiyle ölçülmelidir.',
          en: 'Because the text selector is a regex, .* matches the changing amount; the flow verifies the text is present and does not break when the price changes. Whether the amount itself is correct should be measured by an API or database test.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Sepette iki ürün satırı var ve ikisinde de "Sil" butonu bulunuyor. `tapOn: "Sil"` ne yapar ve bu neden tehlikelidir?',
        en: 'The cart has two item rows and both have a "Delete" button. What does `tapOn: "Delete"` do, and why is it dangerous?',
      },
      options: [
        { id: 'a', text: { tr: 'İki butona birden dokunur', en: 'It taps both buttons' } },
        { id: 'b', text: { tr: 'Eşleşen ilk elemente dokunur; yanlış ürünü silip yine de yeşil bitebilir', en: 'It taps the first matching element; it can delete the wrong item and still end green' } },
        { id: 'c', text: { tr: 'Hata verir ve flow durur', en: 'It throws an error and the flow stops' } },
        { id: 'd', text: { tr: 'Rastgele birini seçer', en: 'It picks one at random' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'Seçici birden çok elementle eşleşirse ilk eşleşme kullanılır. Test yalnızca ürün sayısını doğruluyorsa yanlış ürünün silinmesi fark edilmez. Çözüm: rightOf / childOf ile daraltmak ve silinen ürünün adını assertNotVisible ile doğrulamak.',
        en: 'When a selector matches several elements, the first match is used. If the test only verifies the item count, deleting the wrong item goes unnoticed. The fix: narrow it with rightOf / childOf and verify the deleted item\'s name with assertNotVisible.',
      },
      retryQuestion: {
        question: {
          tr: 'Aynı blokta `text`, `rightOf` ve `enabled: true` birlikte yazılırsa Maestro neyi arar?',
          en: 'If `text`, `rightOf`, and `enabled: true` are written together in one block, what does Maestro look for?',
        },
        options: [
          { id: 'a', text: { tr: 'Üç koşulu da aynı anda sağlayan elementi', en: 'The element that satisfies all three conditions at once' } },
          { id: 'b', text: { tr: 'Koşullardan herhangi birini sağlayan ilk elementi', en: 'The first element that satisfies any one of the conditions' } },
          { id: 'c', text: { tr: 'Yalnızca son yazılan koşulu', en: 'Only the condition written last' } },
          { id: 'd', text: { tr: 'Hiçbirini; birden çok koşul desteklenmez', en: 'None; multiple conditions are not supported' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Dokümana göre bir seçici bloğundaki özellikler VE ile birleşir. Her eklenen koşul eşleşebilecek element kümesini daraltır.',
          en: 'Per the docs, the properties in one selector block are combined with AND. Every added condition narrows the set of elements that can match.',
        },
      },
    },
  ],
}

const selectorsFeynman = {
  sectionIndex: 5,
  promptTr: 'Maestro seçicilerini kalıcıdan kırılgana doğru sırala, metin seçicisinin regex olmasının getirdiği kolaylığı ve tuzağı anlat ve aynı metin iki yerdeyken ne yapılacağını açıkla.',
  promptEn: 'Order Maestro selectors from durable to fragile, explain the convenience and the trap of the text selector being a regex, and what to do when the same text appears in two places.',
  keywords: [['id', 'kimlik'], ['regex', 'düzenli', 'duzenli', '.*'], ['rightof', 'below', 'childof', 'göreli', 'goreli', 'relative'], ['index', 'point', 'koordinat', 'coordinate'], ['yanlış', 'yanlis', 'wrong', 'false pass', 'yeşil', 'green']],
  minScore: 3,
  modelAnswerTr: "En kalıcı seçici geliştiricinin verdiği benzersiz id'dir; ardından görünen metin, göreli seçiciler (below, rightOf, childOf), index ve en son koordinat gelir. Metin seçicisi regex olarak yorumlanır: değişen bir tutarı .* ile karşılamak kolaylaşır ama parantez, nokta ya da $ gibi karakterler özel anlam taşıdığı için bunları içeren bir metin olduğu gibi eşleşmeyebilir. Aynı metin iki yerdeyse Maestro ilk eşleşmeye dokunur; bu yanlış elemente dokunup yeşil biten bir teste yol açabilir. O yüzden seçiciyi göreli bir koşulla daraltır, sonucu da silinen ya da değişen şeyin adıyla doğrularım; kalıcı çözüm için geliştiriciden id isterim.",
  modelAnswerEn: 'The most durable selector is a unique id assigned by the developer; then come visible text, relative selectors (below, rightOf, childOf), index, and coordinates last. The text selector is interpreted as a regex: matching a changing amount with .* becomes easy, but characters such as parentheses, dots, or $ carry special meaning, so text containing them may not match as written. When the same text appears in two places, Maestro taps the first match; that can lead to a test that taps the wrong element and ends green. So I narrow the selector with a relative condition and verify the result by the name of what was deleted or changed; for a lasting fix I ask the developer for an id.',
}

// ═══════════════════════════════════════════════════════════════════════════
// ⏱️ 4 — Bekleme ve Flakiness
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: 12 saniyelik açılış ekranı ve 7 saniyelik assertion ──────────────
const splashWaitFilm = {
  type: 'video-scene',
  id: 'maestro-waiting-splash-film',
  title: {
    tr: '🎬 12 Saniyelik Açılış Ekranı: 7 Saniye Neden Yetmez?',
    en: '🎬 A 12-Second Splash Screen: Why 7 Seconds Is Not Enough',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'splash', emoji: '⏳', label: { tr: 'Açılış ekranı (12 sn)', en: 'Splash screen (12 s)' }, color: '#f59e0b' },
    { id: 'assert', emoji: '🔍', label: { tr: 'assertVisible (7 sn)',   en: 'assertVisible (7 s)' },   color: '#ef4444' },
    { id: 'ewu',    emoji: '⏱️', label: { tr: 'extendedWaitUntil',      en: 'extendedWaitUntil' },     color: '#8b5cf6' },
    { id: 'home',   emoji: '🏠', label: { tr: '"Ana Sayfa"',            en: '"Home"' },                color: '#22c55e' },
    { id: 'sleep',  emoji: '😴', label: { tr: 'Sabit bekleme',          en: 'Fixed sleep' },           color: '#94a3b8' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Uygulama açılışta sunucudan yapılandırma indiriyor; test ortamında bu bazen 3, bazen 12 saniye sürüyor. Flow\'un ilk doğrulaması "Ana Sayfa" metnini arıyor.',
        en: 'At startup the app downloads configuration from the server; in the test environment this takes sometimes 3, sometimes 12 seconds. The flow\'s first verification looks for the "Home" text.',
      },
      positions: { splash: { x: 50, y: 50, scale: 1.25, pulse: true } },
    },
    {
      caption: {
        tr: '`assertVisible` dokümana göre 7 saniyeye kadar tekrar dener. Açılış 3 saniye sürdüğü günlerde yeşil, 12 saniye sürdüğü günlerde kırmızı: aynı test, aynı uygulama, farklı sonuç. Flaky testin tanımı budur.',
        en: 'Per the docs, `assertVisible` retries for up to 7 seconds. On days when startup takes 3 seconds it is green, on days it takes 12 seconds it is red: the same test, the same app, a different result. That is the definition of a flaky test.',
      },
      positions: {
        splash: { x: 30, y: 50, scale: 1.1, pulse: true },
        assert: { x: 70, y: 50, scale: 1.2 },
      },
      beams: [{ from: 'splash', to: 'assert', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Yanlış çözüm — sabit bekleme: "15 saniye bekle". Açılış 3 saniye sürdüğünde 12 saniye boşa gider; 100 flow\'luk gece koşumunda bu dakikalar eder. Açılış 16 saniye sürerse yine kırmızı. Sabit bekleme flaky testi çözmez, yalnızca yavaşlatır.',
        en: 'The wrong fix — a fixed sleep: "wait 15 seconds". When startup takes 3 seconds, 12 seconds are wasted; across a 100-flow nightly run that adds up to minutes. If startup takes 16 seconds it is red again. A fixed sleep does not fix a flaky test; it only slows it down.',
      },
      positions: {
        sleep: { x: 50, y: 50, scale: 1.25, pulse: true },
        splash: { x: 18, y: 50, scale: 0.85, opacity: 0.6 },
      },
    },
    {
      caption: {
        tr: 'Doğru çözüm — koşula bağlı bekleme: `extendedWaitUntil` "Ana Sayfa" görünene kadar, en fazla verilen süre kadar bekler ve koşul sağlandığı AN biter. 3 saniyelik günde 3 saniye, 12 saniyelik günde 12 saniye sürer.',
        en: 'The right fix — a conditional wait: `extendedWaitUntil` waits until "Home" is visible, at most for the given time, and finishes the MOMENT the condition is met. On a 3-second day it takes 3 seconds, on a 12-second day 12 seconds.',
      },
      code: {
        tr: `- extendedWaitUntil:
    visible: "Ana Sayfa"
    timeout: 20000      # milisaniye: en fazla 20 sn`,
        en: `- extendedWaitUntil:
    visible: "Home"
    timeout: 20000      # milliseconds: at most 20 s`,
      },
      positions: {
        ewu: { x: 30, y: 50, scale: 1.2, pulse: true },
        home: { x: 70, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'ewu', to: 'home', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ama 20 saniyelik tavan da bir sözleşmedir: açılış bir gün 25 saniye sürerse test kırmızı olur ve bu sefer HAKLIDIR. Kullanıcı 25 saniye bekliyorsa bu bir performans sorunudur; testin işi onu görünmez kılmak değil, haber vermektir.',
        en: 'But the 20-second ceiling is a contract too: if startup takes 25 seconds one day, the test goes red, and this time it is RIGHT. If the user waits 25 seconds, that is a performance problem; the test\'s job is not to hide it but to report it.',
      },
      positions: {
        ewu: { x: 30, y: 50, scale: 1.0 },
        assert: { x: 70, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'ewu', to: 'assert', color: '#ef4444' }],
    },
  ],
}

// ─── step-animation: kırmızı bir testi "flaky" demeden önce ─────────────────
const flakyTriageSteps = {
  type: 'step-animation',
  id: 'maestro-waiting-flaky-triage-steps',
  title: {
    tr: 'Adım Adım: Bir Teste "Flaky" Demeden Önce',
    en: 'Step by Step: Before You Call a Test "Flaky"',
  },
  steps: [
    { id: 1, icon: '🖼️', label: { tr: 'Ekran görüntüsüne bak', en: 'Look at the screenshot' }, detail: { tr: 'Hata anında ekranda ne vardı? Yükleme göstergesi mi, hata mesajı mı, beklenmedik bir izin diyaloğu mu?', en: 'What was on screen at the moment of failure? A loading spinner, an error message, an unexpected permission dialog?' } },
    { id: 2, icon: '⏱️', label: { tr: 'Yükleme mi?', en: 'Is it loading?' }, detail: { tr: 'Element sonradan geliyorsa sorun zamanlamadır: doğru bekleme komutunu, gerçekçi bir tavanla ekle.', en: 'If the element arrives later, the problem is timing: add the right wait command with a realistic ceiling.' } },
    { id: 3, icon: '💬', label: { tr: 'Beklenmedik diyalog mu?', en: 'An unexpected dialog?' }, detail: { tr: 'Bazen çıkan bir pencere ise ona koşullu bir adım yaz (yalnızca görünürse kapat). Bu, bekleme sorunu değil akış sorunudur.', en: 'If a window shows up only sometimes, write a conditional step for it (close it only if visible). That is a flow problem, not a waiting problem.' } },
    { id: 4, icon: '🐞', label: { tr: 'Uygulama mı yanlış?', en: 'Is the app wrong?' }, detail: { tr: 'Ekran beklenen durumda değilse ve hiç gelmiyorsa elinde flaky test değil bug vardır. Yeniden koşup yeşili kabul etmek onu saklar.', en: 'If the screen is not in the expected state and never gets there, you have a bug, not a flaky test. Re-running until green hides it.' } },
    { id: 5, icon: '🔁', label: { tr: 'retry en son', en: 'retry last' }, detail: { tr: 'Gerçekten kontrol edemediğin dış bir kararsızlık kaldıysa küçük bir adımı retry ile sar. Büyük blokları sarmak sorunu gizler.', en: 'If a truly uncontrollable external instability remains, wrap a small step in retry. Wrapping big blocks hides the problem.' } },
  ],
}

// ─── challenge (order-sort): bekleme araçlarını tercih sırasına diz ─────────
const waitingOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-waiting-tool-order',
  question: {
    tr: 'Kırmızı bir mobil testte bekleme araçlarını, önce denenmesi gerekenden en son çareye doğru sırala.',
    en: 'For a red mobile test, order the waiting tools from what to try first to the last resort.',
  },
  items: [
    { id: '1', text: { tr: 'Ekran görüntüsüyle kök nedeni bul', en: 'Find the root cause with the screenshot' }, order: 1 },
    { id: '2', text: { tr: 'assertVisible\'ın kendi tekrar denemesine güven', en: 'Rely on assertVisible\'s own retrying' }, order: 2 },
    { id: '3', text: { tr: 'Uzun yüklemede extendedWaitUntil + gerçekçi timeout', en: 'For a long load, extendedWaitUntil + a realistic timeout' }, order: 3 },
    { id: '4', text: { tr: 'Bazen çıkan diyalog için koşullu adım', en: 'A conditional step for a dialog that only sometimes appears' }, order: 4 },
    { id: '5', text: { tr: 'Küçük bir adımı retry ile sarmak', en: 'Wrapping a small step in retry' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: açılış beklemesi + isteğe bağlı kampanya kapatma ──────
const waitingPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-waiting',
  id: 'maestro-waiting-splash-practice',
  label: {
    tr: 'Kendin Dene: Uzun Açılış ve Bazen Çıkan Kampanya Penceresi',
    en: 'Try It Yourself: A Long Startup and a Campaign Window That Appears Sometimes',
  },
  language: 'yaml',
  task: {
    tr: 'Uygulama açılışta 20 saniyeye kadar sürebiliyor ve bazı günler bir kampanya penceresi çıkıyor. İlk TODO\'ya "Ana Sayfa" görünene kadar en fazla 20000 ms bekleyen bloğu yaz. İkinci TODO\'ya "Kapat" butonuna dokunan ama pencere yoksa flow\'u düşürmeyen bloğu yaz.',
    en: 'The app can take up to 20 seconds to start, and on some days a campaign window appears. In the first TODO, write the block that waits at most 20000 ms until "Home" is visible. In the second TODO, write a block that taps the "Close" button but does not fail the flow if the window is absent.',
  },
  explanation: {
    tr: 'Gerçek cihaz yok; amaç iki farklı belirsizliği iki farklı araçla karşılamak: süresi değişen bir yükleme için koşula bağlı bekleme, var olup olmadığı değişen bir pencere için isteğe bağlı adım.',
    en: 'There is no real device; the goal is to handle two different uncertainties with two different tools: a conditional wait for a load whose duration varies, and an optional step for a window whose presence varies.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Açılış sunucuya bağlı: koşul sağlanınca hemen devam et
- extendedWaitUntil:
    visible: "Ana Sayfa"
    timeout: 20000
# Kampanya penceresi her gün çıkmaz; yoksa flow düşmesin
- tapOn:
    text: "Kapat"
    optional: true
- assertVisible: "Kategoriler"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Startup depends on the server: continue as soon as the condition holds
- extendedWaitUntil:
    visible: "Home"
    timeout: 20000
# The campaign window does not appear every day; do not fail the flow if absent
- tapOn:
    text: "Close"
    optional: true
- assertVisible: "Categories"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Açılış sunucuya bağlı: koşul sağlanınca hemen devam et
TODO
# Kampanya penceresi her gün çıkmaz; yoksa flow düşmesin
TODO
- assertVisible: "Kategoriler"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Startup depends on the server: continue as soon as the condition holds
TODO
# The campaign window does not appear every day; do not fail the flow if absent
TODO
- assertVisible: "Categories"`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Açılış sunucuya bağlı: koşul sağlanınca hemen devam et
- extendedWaitUntil:
    visible: "Ana Sayfa"
    timeout: 20000
# Kampanya penceresi her gün çıkmaz; yoksa flow düşmesin
- tapOn:
    text: "Kapat"
    optional: true
- assertVisible: "Kategoriler"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Startup depends on the server: continue as soon as the condition holds
- extendedWaitUntil:
    visible: "Home"
    timeout: 20000
# The campaign window does not appear every day; do not fail the flow if absent
- tapOn:
    text: "Close"
    optional: true
- assertVisible: "Categories"`,
  },
  expected: {
    tr: 'Flow artık hızlı günde hızlı, yavaş günde yavaş ilerliyor ve kampanya penceresinin varlığına göre kırılmıyor; ama "Kategoriler" hâlâ zorunlu bir doğrulama.',
    en: 'The flow now moves fast on a fast day and slowly on a slow day, and it does not break depending on the campaign window; but "Categories" is still a mandatory verification.',
  },
  hints: [
    { tr: 'Koşula bağlı bekleme bloğunun iki alt anahtarı var: görünmesi beklenen element ve milisaniye cinsinden tavan süre.', en: 'The conditional wait block has two sub-keys: the element expected to become visible and the ceiling time in milliseconds.' },
    { tr: 'Bir komutun başarısızlığını uyarıya çevirmek için seçicinin yanına optional anahtarını true olarak ekle; bunun için komutu harita biçiminde yazman gerekir.', en: 'To turn a command\'s failure into a warning, add the optional key set to true next to the selector; this requires writing the command in map form.' },
    { tr: 'optional\'ı son satırdaki "Kategoriler" doğrulamasına koyma: o ekran zorunludur ve yokluğu gerçek bir hatadır.', en: 'Do not put optional on the final "Categories" verification: that screen is mandatory, and its absence is a real failure.' },
  ],
  xpReward: 10,
}

const waitingSection = {
  title: { tr: '⏱️ Bekleme ve Flakiness', en: '⏱️ Waiting & Flakiness' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🚦',
      content: {
        tr: "Doğru bekleme, kavşakta ışığın yeşile dönmesini beklemeye benzer; yanlış bekleme ise \"her kavşakta 40 saniye dur\" kuralına. Işık 5 saniyede yandığında 35 saniye boşa gider, 45 saniyede yandığında yine kırmızıda geçersin. Testte de sabit bekleme ya fazla bekler ya yetmez; koşula bağlı bekleme ise ışığa bakar. Peki Maestro zaten içeriğin yüklenmesini kendisi bekliyorsa neden ayrıca bekleme komutlarına ihtiyaç var? Çünkü otomatik beklemenin bir sınırı vardır: dokümana göre assertVisible yalnızca 7 saniyeye kadar tekrar dener; sunucuya bağlı bir açılış ekranı ya da uzun bir ödeme işlemi bunu aşabilir. Java tarafındaki karşılık Selenium'dan bilinir: Thread.sleep yerine WebDriverWait + ExpectedConditions kullanılır, çünkü koşul sağlandığı an devam eder. QA bağlamındaki bedel ise güvendir: \"tekrar koşunca geçti\" ile kapatılan her kırmızı, ekibe pipeline'ın yalan söylediğini öğretir ve gün gelir gerçek bir bug da aynı cümleyle kapatılır. Bu sekme hangi beklemenin ne zaman meşru olduğunu ve hangisinin bug sakladığını ayırır.",
        en: 'The right wait is like waiting for the light to turn green at a junction; the wrong wait is a rule saying "stop for 40 seconds at every junction". When the light turns green in 5 seconds, 35 seconds are wasted; when it takes 45 seconds, you cross on red anyway. In tests too, a fixed sleep either waits too long or not long enough, while a conditional wait watches the light. So if Maestro already waits for content to load by itself, why do we need separate wait commands? Because automatic waiting has a limit: per the docs, assertVisible retries only for up to 7 seconds; a server-bound splash screen or a long payment step can exceed that. The Java parallel is known from Selenium: WebDriverWait + ExpectedConditions instead of Thread.sleep, because it continues the moment the condition is met. The QA cost is trust: every red closed with "passed on re-run" teaches the team that the pipeline lies, until one day a real bug is closed with the same sentence. This tab separates which wait is legitimate when, and which one hides bugs.',
      },
    },
    {
      type: 'heading',
      text: { tr: '⏲️ Hangi Komut Ne Kadar Bekler?', en: '⏲️ How Long Does Each Command Wait?' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Komut', en: 'Command' },
        { tr: 'Bekleme davranışı (dokümana göre)', en: 'Waiting behavior (per the docs)' },
        { tr: 'Süre dolunca', en: 'When time runs out' },
      ],
      rows: [
        ['assertVisible / assertNotVisible', { tr: '7 saniyeye kadar tekrar dener', en: 'Retries for up to 7 seconds' }, { tr: 'Komut başarısız, flow durur', en: 'The command fails, the flow stops' }],
        ['extendedWaitUntil', { tr: 'Verdiğin timeout\'a (ms) kadar; koşul sağlanınca hemen biter', en: 'Up to the timeout you give (ms); finishes as soon as the condition holds' }, { tr: 'Komut başarısız, flow durur', en: 'The command fails, the flow stops' }],
        ['waitForAnimationToEnd', { tr: 'Animasyon bitene kadar; varsayılan tavan 15000 ms', en: 'Until animations end; default ceiling 15000 ms' }, { tr: 'Komut BAŞARILI sayılır, flow devam eder', en: 'The command counts as SUCCESSFUL, the flow continues' }],
        ['scrollUntilVisible', { tr: 'Element görünene kadar kaydırır; varsayılan tavan 20000 ms', en: 'Scrolls until the element is visible; default ceiling 20000 ms' }, { tr: 'Komut başarısız, flow durur', en: 'The command fails, the flow stops' }],
      ],
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '👀',
      title: { tr: 'Dikkat: waitForAnimationToEnd Süre Dolunca Hata Vermez', en: 'Watch Out: waitForAnimationToEnd Does Not Fail on Timeout' },
      content: {
        tr: "Dokümana göre waitForAnimationToEnd süre dolduğunda başarılı sayılır ve flow devam eder. Yani bu komut bir doğrulama değildir: sonsuz dönen bir yükleme göstergesi olsa bile 15 saniye sonra geçer. Animasyonun ardından bir şeyin GERÇEKTEN geldiğini kanıtlamak istiyorsan arkasına bir assertVisible ya da extendedWaitUntil koy. extendedWaitUntil için ise dokümanda varsayılan bir süre yazmaz; timeout'u her zaman açıkça ver.",
        en: 'Per the docs, waitForAnimationToEnd counts as successful when time runs out and the flow continues. So this command is not a verification: even with a spinner that turns forever, it passes after 15 seconds. If you want to prove that something REALLY arrived after the animation, put an assertVisible or extendedWaitUntil after it. As for extendedWaitUntil, the docs state no default duration; always give the timeout explicitly.',
      },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Koşula bağlı bekleme: görünmesini ve kaybolmasını beklemek', en: 'Conditional waiting: waiting for something to appear and to disappear' },
      code: {
        tr: `# Ödeme isteği gönderildi; sonuç ekranı 30 sn'ye kadar gelebilir
- tapOn: "Ödemeyi Tamamla"
# Yükleme göstergesinin KAYBOLMASINI bekle
- extendedWaitUntil:
    notVisible:
      id: ".*odeme_yukleniyor"
    timeout: 30000
# Ardından sonucun GELDİĞİNİ doğrula
- assertVisible: "Siparişin alındı"`,
        en: `# The payment request was sent; the result screen may take up to 30 s
- tapOn: "Complete Payment"
# Wait for the spinner to DISAPPEAR
- extendedWaitUntil:
    notVisible:
      id: ".*payment_loading"
    timeout: 30000
# Then verify that the result ARRIVED
- assertVisible: "Your order is placed"`,
      },
    },
    {
      type: 'heading',
      text: { tr: '🩹 optional ve retry: Meşru mu, Bug Saklıyor mu?', en: '🩹 optional and retry: Legitimate, or Hiding Bugs?' },
    },
    {
      type: 'text',
      content: {
        tr: "Maestro varsayılan olarak fail-fast çalışır. `optional: true` bir komutun başarısızlığını uyarıya çevirir ve flow devam eder; raporda \"warned\" olarak görünür. Bu, varlığı ürün kararıyla değişen öğeler için meşrudur: bazen çıkan kampanya penceresi, bölgeye göre gösterilen bir afiş. Zorunlu bir ekrana konduğunda ise kırmızı olması gereken testi yeşil gösterir. `retry` bir adımı en fazla 3 kez (varsayılan 1) yeniden dener; doküman da flow'un büyük kısımlarını retry ile sarmamayı açıkça uyarır. Akıl yürütme sorusu: bir ödeme adımını retry ile üç kez denemek ne demektir? Gerçek kullanıcı için üç ödeme denemesi olabilir. retry'ı yan etkisi olmayan, tekrarlanması güvenli adımlara sakla.",
        en: 'By default Maestro is fail-fast. `optional: true` turns a command\'s failure into a warning and the flow continues; the report shows it as "warned". That is legitimate for elements whose presence changes by product decision: a campaign window that appears sometimes, a banner shown by region. Put on a mandatory screen, it shows green a test that should be red. `retry` re-runs a step at most 3 times (1 by default); the docs also explicitly warn against wrapping large parts of a flow in retry. Reasoning question: what does trying a payment step three times with retry mean? For a real user it could be three payment attempts. Keep retry for steps that are side-effect free and safe to repeat.',
      },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'retry: yalnızca küçük ve tekrarlanması güvenli bir adım', en: 'retry: only a small step that is safe to repeat' },
      code: {
        tr: `# Liste dış bir servisten geliyor ve ilk yüklemede bazen boş dönüyor
- retry:
    maxRetries: 2
    commands:
      # Yenilemek yan etkisizdir: tekrar denemek güvenli
      - swipe:
          direction: DOWN
      - assertVisible: "Önerilen Ürünler"`,
        en: `# The list comes from an external service and is sometimes empty on first load
- retry:
    maxRetries: 2
    commands:
      # Refreshing has no side effects: retrying is safe
      - swipe:
          direction: DOWN
      - assertVisible: "Recommended Products"`,
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Kum Saati mi, Sensör mü?', en: 'Think in LEGO: Hourglass or Sensor?' },
      content: {
        tr: 'Sabit bekleme, LEGO kulenin yanına konmuş bir kum saatidir: kum bitince bir sonraki tuğla takılır, alttaki tuğlanın gelip gelmediğine bakılmaz. Koşula bağlı bekleme ise tuğlanın altındaki sensördür: alttaki parça oturduğu an üstteki takılır. İkinci oyun: optional bir tuğlayı "varsa tak, yoksa geç" diye işaretlemektir; ama kulenin taşıyıcı tuğlasını (zorunlu ekranı) böyle işaretlersen kule boşluğun üstünde yükselir ve çöktüğünü kimse fark etmez.',
        en: 'A fixed sleep is an hourglass placed next to the LEGO tower: when the sand runs out the next brick goes on, without checking whether the brick below has arrived. A conditional wait is a sensor under the brick: the upper piece goes on the moment the lower one is seated. Second game: marking a brick optional means "attach it if it is there, skip it if not"; but mark the tower\'s load-bearing brick (a mandatory screen) that way and the tower rises over a gap, and nobody notices it has collapsed.',
      },
    },
    splashWaitFilm,
    flakyTriageSteps,
    waitingOrderChallenge,
    waitingPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Bir flow\'da sonsuza kadar dönen bir yükleme göstergesi var. Flow\'daki `waitForAnimationToEnd` satırı ne yapar?',
        en: 'A flow has a loading spinner that turns forever. What does the flow\'s `waitForAnimationToEnd` line do?',
      },
      options: [
        { id: 'a', text: { tr: 'Süre dolunca başarılı sayılır ve flow devam eder; bu yüzden ardından bir doğrulama gerekir', en: 'It counts as successful when time runs out and the flow continues; that is why a verification must follow it' } },
        { id: 'b', text: { tr: 'Animasyon durana kadar sonsuza dek bekler', en: 'It waits forever until the animation stops' } },
        { id: 'c', text: { tr: 'Hemen başarısız olur', en: 'It fails immediately' } },
        { id: 'd', text: { tr: 'Uygulamayı yeniden başlatır', en: 'It restarts the app' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Dokümana göre waitForAnimationToEnd varsayılan olarak 15000 ms bekler ve süre dolduğunda başarılı sayılır. Bekleme komutu doğrulama değildir; sonucun geldiğini assertVisible ya da extendedWaitUntil kanıtlar.',
        en: 'Per the docs, waitForAnimationToEnd waits 15000 ms by default and counts as successful when time runs out. A wait command is not a verification; assertVisible or extendedWaitUntil proves the result arrived.',
      },
      retryQuestion: {
        question: {
          tr: 'Açılış ekranı 3 ila 12 saniye arasında değişiyor. En doğru bekleme hangisi?',
          en: 'The splash screen varies between 3 and 12 seconds. Which wait is most correct?',
        },
        options: [
          { id: 'a', text: { tr: 'extendedWaitUntil ile "Ana Sayfa" görünene kadar, gerçekçi bir timeout ile beklemek', en: 'Waiting with extendedWaitUntil until "Home" is visible, with a realistic timeout' } },
          { id: 'b', text: { tr: 'Her zaman 15 saniye sabit beklemek', en: 'Always waiting a fixed 15 seconds' } },
          { id: 'c', text: { tr: 'assertVisible\'ın 7 saniyesine güvenmek', en: 'Relying on assertVisible\'s 7 seconds' } },
          { id: 'd', text: { tr: 'Testi optional yapmak', en: 'Making the test optional' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'extendedWaitUntil koşul sağlandığı anda biter: hızlı günde hızlı, yavaş günde yavaş. 7 saniye 12 saniyelik günü kaçırır; sabit 15 saniye hızlı günde zaman harcar ve 16 saniyelik günü yine kaçırır.',
          en: 'extendedWaitUntil finishes the moment the condition holds: fast on a fast day, slow on a slow day. 7 seconds misses the 12-second day; a fixed 15 seconds wastes time on a fast day and still misses a 16-second day.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Bir ekip, kırmızılar azalsın diye "Siparişin alındı" doğrulamasına optional: true ekledi. Bu neyi riske atar?',
        en: 'To reduce reds, a team added optional: true to the "Your order is placed" verification. What does this put at risk?',
      },
      options: [
        { id: 'a', text: { tr: 'Sipariş gerçekten oluşmasa bile flow yeşil (uyarılı) biter; gerçek bir bug görünmez olur', en: 'Even if the order is not really created, the flow ends green (with a warning); a real bug becomes invisible' } },
        { id: 'b', text: { tr: 'Hiçbir şeyi; optional sadece raporu güzelleştirir', en: 'Nothing; optional only makes the report prettier' } },
        { id: 'c', text: { tr: 'Testi yavaşlatır', en: 'It slows down the test' } },
        { id: 'd', text: { tr: 'Uygulamanın verisini siler', en: 'It wipes the app data' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'optional, varlığı ürün kararıyla değişen öğeler içindir. Zorunlu bir sonucu optional yapmak, kırmızı olması gereken testi susturur. Kırmızıların asıl nedeni ekran görüntüsüyle bulunmalıdır.',
        en: 'optional is for elements whose presence changes by product decision. Making a mandatory outcome optional silences a test that should be red. The real cause of the reds must be found from the screenshot.',
      },
      retryQuestion: {
        question: {
          tr: 'retry komutunu hangi adım için kullanmak en güvenlidir?',
          en: 'For which step is the retry command safest?',
        },
        options: [
          { id: 'a', text: { tr: 'Listeyi aşağı çekip yenilemek gibi yan etkisi olmayan küçük bir adım', en: 'A small side-effect-free step such as pulling the list down to refresh' } },
          { id: 'b', text: { tr: 'Ödeme butonuna basmak', en: 'Pressing the payment button' } },
          { id: 'c', text: { tr: 'Flow\'un tamamı', en: 'The entire flow' } },
          { id: 'd', text: { tr: 'Hesap silme adımı', en: 'The account deletion step' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'retry adımı yeniden koşturur. Yan etkili bir adımı (ödeme, silme) tekrarlamak gerçek dünyada çift işlem demektir. Doküman da büyük blokları retry ile sarmamayı uyarır.',
          en: 'retry runs the step again. Repeating a side-effecting step (payment, deletion) means a double operation in the real world. The docs also warn against wrapping big blocks in retry.',
        },
      },
    },
  ],
}

const waitingFeynman = {
  sectionIndex: 6,
  promptTr: 'Sabit beklemenin neden flaky testi çözmediğini, assertVisible, extendedWaitUntil ve waitForAnimationToEnd\'in farkını ve optional ile retry\'ın ne zaman bug sakladığını anlat.',
  promptEn: 'Explain why a fixed sleep does not fix a flaky test, how assertVisible, extendedWaitUntil, and waitForAnimationToEnd differ, and when optional and retry hide bugs.',
  keywords: [['sabit', 'sleep', 'fixed'], ['extendedwaituntil', 'timeout', 'koşul', 'kosul', 'condition'], ['7', 'assertvisible'], ['optional', 'uyarı', 'uyari', 'warn'], ['retry', 'yan etki', 'side effect']],
  minScore: 3,
  modelAnswerTr: "Sabit bekleme ya fazla bekler ya yetmez: hızlı günde zaman harcar, yavaş günde yine kırmızı olur. Koşula bağlı bekleme koşul sağlandığı an biter. Dokümana göre assertVisible 7 saniyeye kadar tekrar dener; daha uzun yüklemeler için extendedWaitUntil ile görünmeyi ya da kaybolmayı, açıkça verilen bir timeout ile beklerim. waitForAnimationToEnd ise süre dolunca başarılı sayılır, yani doğrulama değildir; ardından bir assertion gerekir. optional, varlığı ürün kararıyla değişen bir pencere için meşrudur ama zorunlu bir ekrana konursa bug saklar. retry yalnızca yan etkisi olmayan küçük adımlar içindir; ödeme gibi adımları tekrar denemek gerçek dünyada çift işlem demektir.",
  modelAnswerEn: 'A fixed sleep either waits too long or not long enough: it wastes time on a fast day and is still red on a slow day. A conditional wait finishes the moment the condition holds. Per the docs, assertVisible retries for up to 7 seconds; for longer loads I use extendedWaitUntil to wait for appearance or disappearance, with an explicitly given timeout. waitForAnimationToEnd counts as successful when time runs out, so it is not a verification; an assertion must follow it. optional is legitimate for a window whose presence changes by product decision, but on a mandatory screen it hides bugs. retry is only for small side-effect-free steps; retrying a step like payment means a double operation in the real world.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🧩 5 — Alt Flow, Parametre, Koşul
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: giriş ekranı değişti, tek dosya düzeltildi ───────────────────────
const subflowReuseFilm = {
  type: 'video-scene',
  id: 'maestro-subflow-reuse-film',
  title: {
    tr: '🎬 Giriş Ekranı Değişti: 30 Dosya mı, 1 Dosya mı?',
    en: '🎬 The Login Screen Changed: 30 Files or 1 File?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'login',  emoji: '🔑', label: { tr: 'subflows/giris.yaml', en: 'subflows/login.yaml' }, color: '#8b5cf6' },
    { id: 'cart',   emoji: '🛒', label: { tr: 'sepet.yaml',          en: 'cart.yaml' },           color: '#0ea5e9' },
    { id: 'order',  emoji: '📦', label: { tr: 'siparis.yaml',        en: 'order.yaml' },          color: '#0ea5e9' },
    { id: 'profile',emoji: '👤', label: { tr: 'profil.yaml',         en: 'profile.yaml' },        color: '#0ea5e9' },
    { id: 'secret', emoji: '🔐', label: { tr: '-e SIFRE=...',        en: '-e PASSWORD=...' },     color: '#f59e0b' },
    { id: 'change', emoji: '🎨', label: { tr: 'Yeni giriş tasarımı', en: 'New login design' },    color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Üç flow da giriş yaparak başlıyor. Giriş adımları her dosyaya kopyalanırsa 30 flow\'luk bir suite\'te aynı 6 satır 30 kez tekrarlanır.',
        en: 'All three flows start by logging in. If the login steps are copied into every file, the same 6 lines repeat 30 times in a 30-flow suite.',
      },
      positions: {
        cart: { x: 22, y: 30 }, order: { x: 50, y: 30 }, profile: { x: 78, y: 30 },
      },
    },
    {
      caption: {
        tr: 'Bunun yerine giriş adımları tek bir alt flow\'a taşınır ve her flow onu `runFlow` ile çağırır. Java\'daki "extract method" refactoring\'inin flow düzeyindeki karşılığı.',
        en: 'Instead, the login steps move into a single subflow and every flow calls it with `runFlow`. It is the flow-level equivalent of Java\'s "extract method" refactoring.',
      },
      code: {
        tr: `- runFlow: subflows/giris.yaml`,
        en: `- runFlow: subflows/login.yaml`,
      },
      positions: {
        login: { x: 50, y: 72, scale: 1.2, pulse: true },
        cart: { x: 22, y: 26 }, order: { x: 50, y: 26 }, profile: { x: 78, y: 26 },
      },
      beams: [{ from: 'cart', to: 'login' }, { from: 'order', to: 'login' }, { from: 'profile', to: 'login' }],
    },
    {
      caption: {
        tr: 'Şifre alt flow\'a yazılmaz: `${SIFRE}` değişkeni olarak okunur ve koşum anında `-e SIFRE=...` ile dışarıdan verilir. Pipeline\'da bu değer gizli bir değişkenden gelir; repoda hiçbir zaman açık metin olarak durmaz.',
        en: 'The password is not written into the subflow: it is read as the `${PASSWORD}` variable and passed in at run time with `-e PASSWORD=...`. In the pipeline this value comes from a secret variable; it never sits in the repo as plain text.',
      },
      positions: {
        secret: { x: 22, y: 50, scale: 1.2, pulse: true },
        login: { x: 62, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'secret', to: 'login', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Tasarım ekibi giriş ekranını değiştirdi: "Giriş Yap" butonu artık "Devam Et". Kopyalanmış adımlarla bu 30 dosyada değişiklik demekti.',
        en: 'The design team changed the login screen: the "Log In" button is now "Continue". With copied steps, this would have meant changes in 30 files.',
      },
      positions: {
        change: { x: 24, y: 50, scale: 1.2, pulse: true },
        login: { x: 64, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'change', to: 'login', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Alt flow sayesinde tek dosya, tek satır değişir ve üç flow birden düzelir. Ders: tekrar eden adım dizisi, bakım maliyetinin çarpanıdır.',
        en: 'Thanks to the subflow, one file and one line change, and all three flows are fixed at once. Lesson: a repeated step sequence is a multiplier of maintenance cost.',
      },
      positions: {
        login: { x: 50, y: 72, scale: 1.2, pulse: true },
        cart: { x: 22, y: 26 }, order: { x: 50, y: 26 }, profile: { x: 78, y: 26 },
      },
      beams: [{ from: 'login', to: 'cart', color: '#22c55e' }, { from: 'login', to: 'order', color: '#22c55e' }, { from: 'login', to: 'profile', color: '#22c55e' }],
    },
  ],
}

// ─── step-animation: onFlowStart / onFlowComplete akışı ─────────────────────
const hooksSteps = {
  type: 'step-animation',
  id: 'maestro-subflow-hooks-steps',
  title: {
    tr: 'Adım Adım: onFlowStart ve onFlowComplete Ne Zaman Koşar?',
    en: 'Step by Step: When Do onFlowStart and onFlowComplete Run?',
  },
  steps: [
    { id: 1, icon: '🟢', label: { tr: 'onFlowStart', en: 'onFlowStart' }, detail: { tr: 'Her flow\'un gövdesinden ÖNCE koşar: test verisi hazırlamak, giriş yapmak gibi işler için.', en: 'Runs BEFORE every flow\'s body: for jobs such as preparing test data or logging in.' } },
    { id: 2, icon: '⛔', label: { tr: 'onFlowStart başarısızsa', en: 'If onFlowStart fails' }, detail: { tr: 'Dokümana göre gövde atlanır; test hazırlığı olmadan koşmanın anlamı yoktur.', en: 'Per the docs, the body is skipped; running without the test setup would be meaningless.' } },
    { id: 3, icon: '📄', label: { tr: 'Gövde', en: 'The body' }, detail: { tr: 'Flow\'un asıl komutları sırayla koşar; ilk başarısız komutta durur.', en: 'The flow\'s actual commands run in order; it stops at the first failing command.' } },
    { id: 4, icon: '🧹', label: { tr: 'onFlowComplete her durumda', en: 'onFlowComplete in every case' }, detail: { tr: 'Gövde geçse de kalsa da koşar: oluşturulan test verisini silmek için doğru yer. JUnit\'teki @AfterEach gibidir.', en: 'Runs whether the body passed or failed: the right place to delete the test data that was created. Like @AfterEach in JUnit.' } },
    { id: 5, icon: '❗', label: { tr: 'onFlowComplete başarısızsa', en: 'If onFlowComplete fails' }, detail: { tr: 'Temizlik adımı da kırılabilir. Raporda kancanın sonucuna da bak: temizlik yapılamadıysa bir sonraki test kirli ortamda başlar ve kırmızı orada, ilgisiz bir yerde çıkar.', en: 'The cleanup step can break too. Check the hook\'s result in the report as well: if cleanup failed, the next test starts in a dirty environment and the red shows up there, somewhere unrelated.' } },
  ],
}

// ─── challenge (order-sort): parametreli koşumun sırası ─────────────────────
const subflowOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-subflow-param-order',
  question: {
    tr: 'Şifrenin pipeline\'daki gizli değişkenden alt flow\'daki inputText\'e ulaşma yolunu sırala.',
    en: 'Order the path a password takes from the pipeline\'s secret variable to inputText in the subflow.',
  },
  items: [
    { id: '1', text: { tr: 'Pipeline gizli değişkeni (TEST_SIFRESI)', en: 'The pipeline secret variable (TEST_PASSWORD)' }, order: 1 },
    { id: '2', text: { tr: 'maestro test -e SIFRE=$TEST_SIFRESI', en: 'maestro test -e PASSWORD=$TEST_PASSWORD' }, order: 2 },
    { id: '3', text: { tr: 'Ana flow runFlow ile alt flow\'u çağırır', en: 'The main flow calls the subflow with runFlow' }, order: 3 },
    { id: '4', text: { tr: 'Alt flow: inputText: ${SIFRE}', en: 'The subflow: inputText: ${PASSWORD}' }, order: 4 },
    { id: '5', text: { tr: 'Değer şifre alanına yazılır', en: 'The value is typed into the password field' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: parametreli alt flow + koşullu izin diyaloğu ──────────
const subflowPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-subflows',
  id: 'maestro-subflow-param-practice',
  label: {
    tr: 'Kendin Dene: Alt Flow\'u Parametreyle Çağır, İzin Diyaloğunu Koşulla Kapat',
    en: 'Try It Yourself: Call a Subflow with a Parameter, Close a Permission Dialog Conditionally',
  },
  language: 'yaml',
  task: {
    tr: 'İlk TODO\'da subflows/giris.yaml dosyasını, KULLANICI değişkenini qa@ornek.com olarak vererek çağıran runFlow bloğunu yaz. İkinci TODO\'da yalnızca "Bildirimlere izin ver" metni görünürse "İzin Ver"e dokunan koşullu runFlow bloğunu yaz.',
    en: 'In the first TODO, write the runFlow block that calls subflows/login.yaml with the USER_EMAIL variable set to qa@example.com. In the second TODO, write a conditional runFlow block that taps "Allow" only if the "Allow notifications" text is visible.',
  },
  explanation: {
    tr: 'Gerçek cihaz yok; amaç iki yeniden kullanım aracını elle yazmak: değer alan bir alt flow çağrısı ve yalnızca bir koşul sağlanınca koşan bir adım grubu. Şifre burada yazılmaz; koşum anında dışarıdan gelir.',
    en: 'There is no real device; the goal is to write two reuse tools by hand: a subflow call that takes a value, and a group of steps that runs only when a condition holds. The password is not written here; it comes in from outside at run time.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Giriş adımları tek dosyada; kullanıcıyı parametre olarak ver
- runFlow:
    file: subflows/giris.yaml
    env:
      KULLANICI: qa@ornek.com
# İzin diyaloğu yalnızca ilk açılışta çıkar
- runFlow:
    when:
      visible: "Bildirimlere izin ver"
    commands:
      - tapOn: "İzin Ver"
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# The login steps live in one file; pass the user as a parameter
- runFlow:
    file: subflows/login.yaml
    env:
      USER_EMAIL: qa@example.com
# The permission dialog only appears on first launch
- runFlow:
    when:
      visible: "Allow notifications"
    commands:
      - tapOn: "Allow"
- assertVisible: "Welcome"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Giriş adımları tek dosyada; kullanıcıyı parametre olarak ver
TODO
# İzin diyaloğu yalnızca ilk açılışta çıkar
TODO
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# The login steps live in one file; pass the user as a parameter
TODO
# The permission dialog only appears on first launch
TODO
- assertVisible: "Welcome"`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Giriş adımları tek dosyada; kullanıcıyı parametre olarak ver
- runFlow:
    file: subflows/giris.yaml
    env:
      KULLANICI: qa@ornek.com
# İzin diyaloğu yalnızca ilk açılışta çıkar
- runFlow:
    when:
      visible: "Bildirimlere izin ver"
    commands:
      - tapOn: "İzin Ver"
- assertVisible: "Hoş geldin"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# The login steps live in one file; pass the user as a parameter
- runFlow:
    file: subflows/login.yaml
    env:
      USER_EMAIL: qa@example.com
# The permission dialog only appears on first launch
- runFlow:
    when:
      visible: "Allow notifications"
    commands:
      - tapOn: "Allow"
- assertVisible: "Welcome"`,
  },
  expected: {
    tr: 'Flow artık giriş adımlarını tekrar etmiyor, kullanıcıyı parametreyle veriyor ve yalnızca bazen çıkan diyaloğa karşı kırılmıyor.',
    en: 'The flow no longer repeats the login steps, passes the user as a parameter, and does not break on a dialog that only sometimes appears.',
  },
  hints: [
    { tr: 'Parametreli çağrı için runFlow harita biçimine geçer: file anahtarı dosya yolunu, env anahtarı altındaki satırlar değişkenleri taşır.', en: 'For a parameterized call runFlow switches to map form: the file key holds the path, and the lines under the env key carry the variables.' },
    { tr: 'Koşullu blokta when anahtarının altına koşulu, commands anahtarının altına koşacak komut listesini yaz; commands içindeki her komut yine "- " ile başlar.', en: 'In the conditional block, put the condition under the when key and the list of commands to run under the commands key; every command inside commands still starts with "- ".' },
    { tr: 'Koşul olarak, diyaloğun kendisini tanıtan metnin görünür olmasını kullan; dokunulacak buton metni ise commands içindedir.', en: 'Use the visibility of the text that identifies the dialog as the condition; the button text to tap goes inside commands.' },
  ],
  xpReward: 10,
}

const subflowsSection = {
  title: { tr: '🧩 Alt Flow, Parametre, Koşul', en: '🧩 Subflows, Params, Conditions' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🍳',
      content: {
        tr: "Alt flow, bir mutfaktaki temel sos tarifine benzer: beşamel sosu her lazanya tarifinde baştan anlatmazsın, \"temel beşamel tarifini uygula\" dersin; tarif değişirse tek bir sayfa güncellenir. Parametre ise o tarifin değişken kısmıdır (\"tuz miktarı\"), koşul da \"misafir vejetaryense eti çıkar\" notudur. Peki neden her flow'u kendi içinde eksiksiz ve okunaklı tutmak yerine dosyalar arasına bağımlılık ekleyelim? Çünkü UI testlerinin en büyük maliyeti yazmak değil BAKIMDIR: giriş ekranı değiştiğinde 30 dosyada aynı düzeltmeyi yapmak hem zaman kaybıdır hem de birini unutma riskidir. Java tarafındaki karşılığı açık: tekrar eden kodu metoda çıkarırsın, değişken kısmı parametre yaparsın, @BeforeEach ile ortak hazırlığı tek yere koyarsın; Maestro'da bunların karşılığı runFlow, env ve onFlowStart'tır. QA bağlamında bir de güvenlik boyutu var: şifre flow dosyasına yazılırsa repoya girer, herkesin görebileceği bir geçmişe kaydedilir. Parametre mekanizması, gizli değerin yalnızca koşum anında, pipeline'ın gizli değişkeninden gelmesini sağlar.",
        en: 'A subflow is like a base sauce recipe in a kitchen: you do not explain béchamel from scratch in every lasagna recipe; you say "apply the base béchamel recipe", and if the recipe changes, a single page is updated. A parameter is the variable part of that recipe ("amount of salt"), and a condition is the note "if the guest is vegetarian, leave out the meat". So why add dependencies between files instead of keeping every flow complete and readable on its own? Because the biggest cost of UI tests is not writing them but MAINTAINING them: when the login screen changes, making the same fix in 30 files wastes time and risks forgetting one. The Java parallel is clear: you extract repeated code into a method, turn the variable part into a parameter, and put shared setup in one place with @BeforeEach; in Maestro the equivalents are runFlow, env, and onFlowStart. There is a security dimension in QA too: a password written into a flow file goes into the repo and is recorded in a history anyone can see. The parameter mechanism makes sure the secret value arrives only at run time, from the pipeline\'s secret variable.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🔁 runFlow ile Alt Flow', en: '🔁 Subflows with runFlow' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'subflows/giris.yaml — yeniden kullanılan giriş adımları', en: 'subflows/login.yaml — reusable login steps' },
      code: {
        tr: `appId: com.ornek.magaza
---
# Değerler çağıran taraftan ya da koşum anında -e ile gelir
- tapOn: "E-posta"
- inputText: \${KULLANICI}
- tapOn: "Şifre"
- inputText: \${SIFRE}
- tapOn: "Giriş Yap"
- assertVisible: "Hoş geldin"`,
        en: `appId: com.example.shop
---
# Values come from the caller or from -e at run time
- tapOn: "Email"
- inputText: \${USER_EMAIL}
- tapOn: "Password"
- inputText: \${PASSWORD}
- tapOn: "Log In"
- assertVisible: "Welcome"`,
      },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Gizli değeri koşum anında vermek', en: 'Passing the secret value at run time' },
      code: {
        tr: `# Şifre repoda değil, ortam değişkeninde durur (pipeline'da gizli değişkenden gelir)
maestro test -e SIFRE="$TEST_SIFRESI" flows/sepet.yaml

# Birden fazla değer için -e tekrarlanır
maestro test -e KULLANICI=qa@ornek.com -e SIFRE="$TEST_SIFRESI" flows/`,
        en: `# The password lives in an environment variable, not the repo (in the pipeline it comes from a secret variable)
maestro test -e PASSWORD="$TEST_PASSWORD" flows/cart.yaml

# Repeat -e for several values
maestro test -e USER_EMAIL=qa@example.com -e PASSWORD="$TEST_PASSWORD" flows/`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Değişkenler `${AD}` biçiminde okunur ve büyük-küçük harfe duyarlıdır: `${Sifre}` ile `${SIFRE}` iki ayrı değişkendir. Değer üç yerden gelebilir: flow başlığındaki env (varsayılanlar), runFlow çağrısındaki env (o çağrıya özel) ve komut satırındaki -e (koşuma özel). Akıl yürütme sorusu: test kullanıcısının e-postasını başlığa, şifresini ise yalnızca -e ile vermenin mantığı nedir? E-posta gizli değildir ve flow'u okuyan kişiye bağlam verir; şifre ise gizlidir ve repoya hiç girmemelidir.",
        en: 'Variables are read as `${NAME}` and are case-sensitive: `${Password}` and `${PASSWORD}` are two different variables. A value can come from three places: env in the flow header (defaults), env in a runFlow call (specific to that call), and -e on the command line (specific to the run). Reasoning question: what is the logic of putting the test user\'s email in the header but passing the password only with -e? The email is not secret and gives context to whoever reads the flow; the password is secret and must never enter the repo.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🔀 Koşullar ve Döngüler', en: '🔀 Conditions and Loops' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'when ile koşul, repeat ile döngü', en: 'Conditions with when, loops with repeat' },
      code: {
        tr: `# Yalnızca Android'de: donanım geri tuşu iOS'ta yok
- runFlow:
    when:
      platform: Android
    commands:
      - back

# Sepeti boşalt: "Sil" görünür olduğu sürece sil, ama en fazla 10 kez
- repeat:
    while:
      visible: "Sil"
    times: 10
    commands:
      - tapOn: "Sil"
- assertVisible: "Sepetin boş"`,
        en: `# Android only: iOS has no hardware back button
- runFlow:
    when:
      platform: Android
    commands:
      - back

# Empty the cart: delete while "Delete" is visible, but at most 10 times
- repeat:
    while:
      visible: "Delete"
    times: 10
    commands:
      - tapOn: "Delete"
- assertVisible: "Your cart is empty"`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "when koşulu platform (Android, iOS, Web), visible, notVisible ya da true (bir JavaScript ifadesi) alabilir; aynı when altındaki birden fazla koşul VE ile birleşir. repeat, while koşulu yanlış olduğunda ya da times sayısına ulaşıldığında (hangisi önce gelirse) durur. times'ı güvenlik tavanı olarak koymak iyi bir alışkanlıktır: bir hata yüzünden \"Sil\" hiç kaybolmazsa flow sonsuz döngüye girmez, sonraki assertion kırmızı olur ve sorunu söyler.",
        en: 'A when condition can take platform (Android, iOS, Web), visible, notVisible, or true (a JavaScript expression); several conditions under the same when are combined with AND. repeat stops when the while condition becomes false or the times count is reached, whichever comes first. Setting times as a safety ceiling is a good habit: if a bug keeps "Delete" from ever disappearing, the flow does not loop forever; the next assertion goes red and reports the problem.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🧪 JavaScript ile Test Verisi ve Kancalar', en: '🧪 Test Data with JavaScript, and Hooks' },
    },
    {
      type: 'code',
      language: 'javascript',
      title: { tr: 'scripts/eposta-uret.js', en: 'scripts/make-email.js' },
      code: {
        tr: `// Her koşumda benzersiz bir e-posta üret: kayıt testi aynı adresle iki kez koşamaz
output.eposta = 'qa+' + Date.now() + '@ornek.com'`,
        en: `// Produce a unique email on every run: a sign-up test cannot run twice with the same address
output.email = 'qa+' + Date.now() + '@example.com'`,
      },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Betiği çağırmak ve kancalar', en: 'Calling the script, and hooks' },
      code: {
        tr: `appId: com.ornek.magaza
# Her flow'dan önce ve sonra koşacak adımlar
onFlowStart:
  - runScript: scripts/eposta-uret.js
onFlowComplete:
  - runFlow: subflows/test-hesabini-sil.yaml
---
- launchApp:
    clearState: true
- tapOn: "Kayıt Ol"
- tapOn: "E-posta"
# Betiğin ürettiği değer output üzerinden okunur
- inputText: \${output.eposta}
# Alternatif: yerleşik komut rastgele bir e-posta yazar
# - inputRandomEmail`,
        en: `appId: com.example.shop
# Steps that run before and after every flow
onFlowStart:
  - runScript: scripts/make-email.js
onFlowComplete:
  - runFlow: subflows/delete-test-account.yaml
---
- launchApp:
    clearState: true
- tapOn: "Sign Up"
- tapOn: "Email"
# The value produced by the script is read through output
- inputText: \${output.email}
# Alternative: a built-in command types a random email
# - inputRandomEmail`,
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Hazır Alt Montaj', en: 'Think in LEGO: A Prebuilt Subassembly' },
      content: {
        tr: 'Büyük LEGO setlerinde motor ya da tekerlek grubu ayrı bir poşette, ayrı bir alt montaj olarak kurulur, sonra ana gövdeye tek hamlede takılır. Alt flow budur: giriş adımları bir kez monte edilir, her flow\'a takılır. Parametre, alt montajın renk seçimidir; aynı tekerlek grubu kırmızı ya da mavi jantla gelir. İkinci oyun: koşul, "yalnızca bu parça kutudaysa tak" talimatıdır; izin diyaloğu kutuda yoksa o adım sessizce atlanır, montaj durmaz.',
        en: 'In big LEGO sets the engine or the wheel group is built from a separate bag as a separate subassembly, then snapped onto the main body in one move. That is a subflow: the login steps are assembled once and attached to every flow. A parameter is the subassembly\'s color choice; the same wheel group comes with red or blue rims. Second game: a condition is the instruction "attach this only if the piece is in the box"; if the permission dialog is not in the box, that step is skipped quietly and the build does not stop.',
      },
    },
    subflowReuseFilm,
    hooksSteps,
    subflowOrderChallenge,
    subflowPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Bir ekip test kullanıcısının şifresini giris.yaml içine açık metin olarak yazdı. En iyi düzeltme hangisi?',
        en: 'A team wrote the test user\'s password into login.yaml as plain text. What is the best fix?',
      },
      options: [
        { id: 'a', text: { tr: 'Şifreyi ${SIFRE} değişkeni yapıp koşum anında -e ile, pipeline\'ın gizli değişkeninden vermek', en: 'Make the password a ${PASSWORD} variable and pass it at run time with -e, from the pipeline\'s secret variable' } },
        { id: 'b', text: { tr: 'Dosyanın adını gizli bir şey yapmak', en: 'Give the file a secret-sounding name' } },
        { id: 'c', text: { tr: 'Şifreyi flow başlığındaki env\'e taşımak', en: 'Move the password into env in the flow header' } },
        { id: 'd', text: { tr: 'Şifreyi Base64 ile kodlamak', en: 'Encode the password with Base64' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Başlıktaki env de dosyanın içindedir, yani repoya girer; Base64 şifreleme değildir. Değerin yalnızca koşum anında, gizli değişkenden gelmesi gerekir: -e SIFRE="$TEST_SIFRESI".',
        en: 'env in the header is also inside the file, so it enters the repo; Base64 is not encryption. The value must arrive only at run time, from a secret variable: -e PASSWORD="$TEST_PASSWORD".',
      },
      retryQuestion: {
        question: {
          tr: 'Alt flow\'da ${Kullanici} yazılmış ama komut satırında -e KULLANICI=qa@ornek.com verilmiş. Ne olur?',
          en: 'The subflow says ${UserEmail}, but the command line passes -e USER_EMAIL=qa@example.com. What happens?',
        },
        options: [
          { id: 'a', text: { tr: 'Değişkenler büyük-küçük harfe duyarlı olduğu için değer eşleşmez; alana beklenen e-posta yazılmaz', en: 'Variables are case-sensitive, so the value does not match; the expected email is not typed into the field' } },
          { id: 'b', text: { tr: 'Maestro adları otomatik eşleştirir', en: 'Maestro matches the names automatically' } },
          { id: 'c', text: { tr: 'Flow hiç başlamaz', en: 'The flow never starts' } },
          { id: 'd', text: { tr: 'Değer başlıktaki env\'e yazılır', en: 'The value is written into env in the header' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Değişken adları büyük-küçük harfe duyarlıdır. Ad eşleşmezse değişken tanımsız kalır; belirtisi genellikle alana yanlış ya da boş bir değerin yazılması ve sonraki assertion\'ın kırmızı olmasıdır.',
          en: 'Variable names are case-sensitive. If the name does not match, the variable stays undefined; the usual symptom is a wrong or empty value typed into the field and the next assertion going red.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Kayıt testi oluşturduğu hesabı silmek için temizlik adımına ihtiyaç duyuyor. Bu adım nereye konmalı ve neden?',
        en: 'The sign-up test needs a cleanup step to delete the account it created. Where should this step go, and why?',
      },
      options: [
        { id: 'a', text: { tr: 'onFlowComplete\'e: gövde kırmızı bitse bile koşar', en: 'In onFlowComplete: it runs even if the body ends red' } },
        { id: 'b', text: { tr: 'Gövdenin son satırına', en: 'On the last line of the body' } },
        { id: 'c', text: { tr: 'onFlowStart\'a', en: 'In onFlowStart' } },
        { id: 'd', text: { tr: 'Hiçbir yere; test verisi silinmez', en: 'Nowhere; test data is not deleted' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Gövdenin son satırı, ondan önceki bir komut kırmızı olursa hiç koşmaz (fail-fast) ve hesap ortamda kalır. onFlowComplete dokümana göre gövde geçse de kalsa da koşar; JUnit\'teki @AfterEach\'in karşılığıdır.',
        en: 'The body\'s last line never runs if an earlier command goes red (fail-fast), so the account stays in the environment. Per the docs, onFlowComplete runs whether the body passed or failed; it is the equivalent of JUnit\'s @AfterEach.',
      },
      retryQuestion: {
        question: {
          tr: '`repeat` bloğuna `times: 10` eklemenin amacı nedir?',
          en: 'What is the purpose of adding `times: 10` to a `repeat` block?',
        },
        options: [
          { id: 'a', text: { tr: 'Koşul hiç yanlış olmazsa sonsuz döngüyü önleyen bir güvenlik tavanı olmak', en: 'To be a safety ceiling that prevents an infinite loop if the condition never becomes false' } },
          { id: 'b', text: { tr: 'Döngüyü tam 10 kez koşmaya zorlamak', en: 'To force the loop to run exactly 10 times' } },
          { id: 'c', text: { tr: 'Testi hızlandırmak', en: 'To speed up the test' } },
          { id: 'd', text: { tr: 'Döngüyü paralel koşturmak', en: 'To run the loop in parallel' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'while ile times birlikte verildiğinde döngü hangisi önce gerçekleşirse onda durur. times, bir hata yüzünden koşul hep doğru kalırsa flow\'un takılıp kalmasını önler.',
          en: 'When while and times are both given, the loop stops at whichever happens first. times keeps the flow from getting stuck if a bug keeps the condition true forever.',
        },
      },
    },
  ],
}

const subflowsFeynman = {
  sectionIndex: 8,
  promptTr: 'runFlow, env/-e parametreleri, when koşulu ve onFlowStart/onFlowComplete kancalarının ne işe yaradığını ve gizli bir değerin neden flow dosyasına yazılmaması gerektiğini anlat.',
  promptEn: 'Explain what runFlow, env/-e parameters, the when condition, and the onFlowStart/onFlowComplete hooks are for, and why a secret value must not be written into a flow file.',
  keywords: [['runflow', 'alt flow', 'subflow'], ['env', '-e', 'parametre', 'parameter'], ['when', 'koşul', 'kosul', 'condition'], ['onflowcomplete', 'temizlik', 'cleanup'], ['şifre', 'sifre', 'password', 'gizli', 'secret', 'repo']],
  minScore: 3,
  modelAnswerTr: "runFlow tekrar eden adımları (örneğin giriş) tek bir alt flow dosyasına taşır; ekran değişince tek dosya düzeltilir, Java'daki extract method gibi. Değişken kısımlar ${AD} biçiminde okunur ve büyük-küçük harfe duyarlıdır; değer başlıktaki env'den, runFlow çağrısındaki env'den ya da komut satırındaki -e'den gelir. when, bir adım grubunu yalnızca bir koşul sağlanınca (platform, bir metnin görünmesi) koşturur; bazen çıkan izin diyaloğu için idealdir. onFlowStart her flow'dan önce, onFlowComplete ise gövde geçse de kalsa da sonra koşar; test verisini silmek için doğru yer orasıdır. Şifre flow dosyasına yazılırsa repoya ve geçmişine girer; bu yüzden yalnızca koşum anında, pipeline'ın gizli değişkeninden -e ile verilir.",
  modelAnswerEn: 'runFlow moves repeated steps (for example login) into a single subflow file; when the screen changes, one file is fixed, like extract method in Java. Variable parts are read as ${NAME} and are case-sensitive; the value comes from env in the header, env in the runFlow call, or -e on the command line. when runs a group of steps only when a condition holds (a platform, a text becoming visible); it is ideal for a permission dialog that appears only sometimes. onFlowStart runs before every flow, and onFlowComplete runs afterwards whether the body passed or failed; that is the right place to delete test data. A password written into a flow file enters the repo and its history; so it is passed only at run time, with -e, from the pipeline\'s secret variable.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🗂️ 6 — Workspace, Tag ve Rapor
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: PR'da smoke, gecede regression — aynı klasör, iki seçim ──────────
const tagSelectionFilm = {
  type: 'video-scene',
  id: 'maestro-workspace-tag-selection-film',
  title: {
    tr: '🎬 Aynı Klasör, İki Koşum: Tag ile Seçim ve JUnit Raporu',
    en: '🎬 Same Folder, Two Runs: Selecting by Tag and the JUnit Report',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'folder', emoji: '🗂️', label: { tr: 'flows/ (24 flow)',        en: 'flows/ (24 flows)' },        color: '#8b5cf6' },
    { id: 'smoke',  emoji: '💨', label: { tr: 'tags: smoke (4)',         en: 'tags: smoke (4)' },          color: '#22c55e' },
    { id: 'wip',    emoji: '🚧', label: { tr: 'tags: wip (2)',           en: 'tags: wip (2)' },            color: '#f59e0b' },
    { id: 'cli',    emoji: '⌨️', label: { tr: 'maestro test',            en: 'maestro test' },             color: '#0ea5e9' },
    { id: 'xml',    emoji: '📄', label: { tr: 'rapor.xml (JUnit)',       en: 'report.xml (JUnit)' },        color: '#ef4444' },
    { id: 'debug',  emoji: '🖼️', label: { tr: '~/.maestro/tests',        en: '~/.maestro/tests' },         color: '#94a3b8' },
  ],
  scenes: [
    {
      caption: {
        tr: 'flows/ klasöründe 24 flow var. Her flow başlığında `tags:` ile etiketlenmiş: 4 tanesi smoke, 2 tanesi henüz yarım kalmış (wip), kalanı regression.',
        en: 'The flows/ folder has 24 flows. Each flow is labeled with `tags:` in its header: 4 are smoke, 2 are still half-finished (wip), the rest are regression.',
      },
      positions: {
        folder: { x: 50, y: 34, scale: 1.25, pulse: true },
        smoke: { x: 28, y: 78, scale: 0.9 },
        wip: { x: 72, y: 78, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'Merge sonrası koşum yalnızca smoke istiyor. `--include-tags=smoke` 24 flow\'dan 4\'ünü seçer; aynı klasör, farklı bir koşum. Dosya taşımak ya da kopyalamak gerekmez.',
        en: 'The post-merge run only wants smoke. `--include-tags=smoke` picks 4 of the 24 flows; the same folder, a different run. No files need to be moved or copied.',
      },
      code: {
        tr: `maestro test --include-tags=smoke flows/`,
        en: `maestro test --include-tags=smoke flows/`,
      },
      positions: {
        cli: { x: 22, y: 50, scale: 1.1 },
        folder: { x: 52, y: 50, scale: 0.9, opacity: 0.6 },
        smoke: { x: 80, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'cli', to: 'smoke', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Gece koşumu her şeyi istiyor ama yarım kalanları değil. `--exclude-tags=wip` onları dışarıda tutar. Yarım bir flow her gece kırmızı verseydi ekip kırmızıya bakmayı bırakırdı.',
        en: 'The nightly run wants everything except the half-finished ones. `--exclude-tags=wip` keeps them out. If a half-finished flow went red every night, the team would stop looking at reds.',
      },
      code: {
        tr: `maestro test --exclude-tags=wip flows/`,
        en: `maestro test --exclude-tags=wip flows/`,
      },
      positions: {
        cli: { x: 22, y: 50, scale: 1.1 },
        wip: { x: 78, y: 50, scale: 1.1, opacity: 0.4 },
        folder: { x: 50, y: 50, scale: 1.0, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Varsayılan çıktı yalnızca terminaldir; pipeline onu okuyamaz. `--format junit --output rapor.xml` sonucu her flow\'un bir testcase olduğu bir XML\'e yazar. Bu dosya Azure Tests\'in, Allure\'un ve trend veritabanının ortak girişidir.',
        en: 'The default output is only the terminal; a pipeline cannot read it. `--format junit --output report.xml` writes the result to an XML where each flow is a testcase. That file is the common input for Azure Tests, Allure, and the trend database.',
      },
      code: {
        tr: `maestro test --include-tags=smoke \\
  --format junit --output rapor.xml flows/`,
        en: `maestro test --include-tags=smoke \\
  --format junit --output report.xml flows/`,
      },
      positions: {
        cli: { x: 22, y: 50, scale: 1.0 },
        xml: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'cli', to: 'xml', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'XML kırmızıyı söyler ama NEDENİNİ göstermez. Ekran görüntüleri, komut zaman çizelgesi ve maestro.log hata ayıklama klasörüne (varsayılan ~/.maestro/tests) yazılır. Pipeline bu klasörü artefakt olarak saklamazsa, ajan temizlendiğinde kanıt da gider.',
        en: 'The XML says what is red but does not show WHY. Screenshots, the command timeline, and maestro.log are written to the debug folder (default ~/.maestro/tests). If the pipeline does not keep that folder as an artifact, the evidence is gone once the agent is cleaned.',
      },
      positions: {
        xml: { x: 28, y: 50, scale: 1.0 },
        debug: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'xml', to: 'debug', color: '#94a3b8' }],
    },
  ],
}

// ─── step-animation: maestro test flows/ komutunun izlediği yol ─────────────
const workspaceRunSteps = {
  type: 'step-animation',
  id: 'maestro-workspace-run-steps',
  title: {
    tr: 'Adım Adım: "maestro test flows/" Ne Yapar?',
    en: 'Step by Step: What Does "maestro test flows/" Do?',
  },
  steps: [
    { id: 1, icon: '📁', label: { tr: 'Klasör = workspace', en: 'Folder = workspace' }, detail: { tr: 'Tek dosya yerine bir klasör verilince Maestro onu workspace olarak ele alır ve içinde config.yaml arar.', en: 'When given a folder instead of a single file, Maestro treats it as a workspace and looks for config.yaml inside it.' } },
    { id: 2, icon: '🧾', label: { tr: 'Flow listesi', en: 'The flow list' }, detail: { tr: 'config.yaml\'daki flows desenleri koşulacak dosyaları belirler; "!" ile başlayan desen hariç tutar. Alt flow\'lar bu yüzden ayrı bir klasörde tutulur.', en: 'The flows patterns in config.yaml decide which files run; a pattern starting with "!" excludes. That is why subflows are kept in a separate folder.' } },
    { id: 3, icon: '🏷️', label: { tr: 'Tag süzgeci', en: 'The tag filter' }, detail: { tr: 'Komut satırındaki --include-tags ve --exclude-tags (ya da config.yaml\'daki karşılıkları) listeyi daraltır.', en: '--include-tags and --exclude-tags on the command line (or their config.yaml counterparts) narrow the list.' } },
    { id: 4, icon: '▶️', label: { tr: 'Koşum', en: 'The run' }, detail: { tr: 'Varsayılan olarak bir flow kırmızı olsa da diğerleri koşmaya devam eder; sıra istenirse executionOrder ile sabitlenir.', en: 'By default the other flows keep running even if one goes red; the order can be fixed with executionOrder if needed.' } },
    { id: 5, icon: '📄', label: { tr: 'Rapor + kanıt', en: 'Report + evidence' }, detail: { tr: '--format junit verildiyse XML yazılır; hata ayıklama klasörüne ekran görüntüleri ve log düşer. Çıkış kodu, flow\'lardan biri kırmızıysa sıfır olmaz.', en: 'If --format junit was given, the XML is written; screenshots and logs go to the debug folder. The exit code is non-zero if any flow is red.' } },
  ],
}

// ─── challenge (order-sort): PR → merge → gece seçimleri ────────────────────
const workspaceOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-workspace-report-order',
  question: {
    tr: 'Bir Maestro sonucunun terminalden Azure Tests sekmesine giden yolunu sırala.',
    en: 'Order the path of a Maestro result from the terminal to the Azure Tests tab.',
  },
  items: [
    { id: '1', text: { tr: 'Flow başlıklarına tags ekle', en: 'Add tags to the flow headers' }, order: 1 },
    { id: '2', text: { tr: 'maestro test --include-tags ile seç', en: 'Select with maestro test --include-tags' }, order: 2 },
    { id: '3', text: { tr: '--format junit --output ile XML yaz', en: 'Write XML with --format junit --output' }, order: 3 },
    { id: '4', text: { tr: 'Pipeline XML\'i yayınlar', en: 'The pipeline publishes the XML' }, order: 4 },
    { id: '5', text: { tr: 'Sonuç Tests sekmesinde görünür', en: 'The result appears in the Tests tab' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: config.yaml yaz ───────────────────────────────────────
const workspacePractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-workspace',
  id: 'maestro-workspace-config-practice',
  label: {
    tr: 'Kendin Dene: Alt Flow\'ları Dışlayan ve Yarım Flow\'ları Atlayan config.yaml',
    en: 'Try It Yourself: A config.yaml That Excludes Subflows and Skips Half-Finished Flows',
  },
  language: 'yaml',
  task: {
    tr: 'İlk TODO\'ya, flows/ altındaki tüm yaml dosyalarını alan ama subflows/ klasörünü hariç tutan iki desenli flows listesini yaz. İkinci TODO\'ya wip etiketli flow\'ları her koşumdan çıkaran excludeTags listesini yaz.',
    en: 'In the first TODO, write the two-pattern flows list that takes every yaml file under flows/ but excludes the subflows/ folder. In the second TODO, write the excludeTags list that removes wip-tagged flows from every run.',
  },
  explanation: {
    tr: 'Gerçek bir workspace yok; amaç, alt flow\'ların kendi başına koşulmasını ve yarım flow\'ların gece raporunu kirletmesini engelleyen yapılandırmayı elle yazmak.',
    en: 'There is no real workspace; the goal is to write by hand the configuration that stops subflows from running on their own and half-finished flows from polluting the nightly report.',
  },
  code: {
    tr: `# flows/config.yaml
# Koşulacak flow'lar: alt flow'lar tek başına koşmaz
flows:
  - "**/*.yaml"
  - "!subflows/**"
# Yarım kalan flow'lar hiçbir koşuma girmez
excludeTags:
  - wip
executionOrder:
  # Bir flow kırmızı olsa da kalanlar koşsun
  continueOnFailure: true`,
    en: `# flows/config.yaml
# Flows to run: subflows do not run on their own
flows:
  - "**/*.yaml"
  - "!subflows/**"
# Half-finished flows enter no run
excludeTags:
  - wip
executionOrder:
  # Keep running the rest even if one flow goes red
  continueOnFailure: true`,
  },
  starterCode: {
    tr: `# flows/config.yaml
# Koşulacak flow'lar: alt flow'lar tek başına koşmaz
TODO
# Yarım kalan flow'lar hiçbir koşuma girmez
TODO
executionOrder:
  # Bir flow kırmızı olsa da kalanlar koşsun
  continueOnFailure: true`,
    en: `# flows/config.yaml
# Flows to run: subflows do not run on their own
TODO
# Half-finished flows enter no run
TODO
executionOrder:
  # Keep running the rest even if one flow goes red
  continueOnFailure: true`,
  },
  solutionCode: {
    tr: `# flows/config.yaml
# Koşulacak flow'lar: alt flow'lar tek başına koşmaz
flows:
  - "**/*.yaml"
  - "!subflows/**"
# Yarım kalan flow'lar hiçbir koşuma girmez
excludeTags:
  - wip
executionOrder:
  # Bir flow kırmızı olsa da kalanlar koşsun
  continueOnFailure: true`,
    en: `# flows/config.yaml
# Flows to run: subflows do not run on their own
flows:
  - "**/*.yaml"
  - "!subflows/**"
# Half-finished flows enter no run
excludeTags:
  - wip
executionOrder:
  # Keep running the rest even if one flow goes red
  continueOnFailure: true`,
  },
  expected: {
    tr: 'maestro test flows/ artık giris.yaml gibi alt flow\'ları kendi başına koşturmaz ve wip etiketli flow\'ları raporlara sokmaz.',
    en: 'maestro test flows/ no longer runs subflows such as login.yaml on their own and keeps wip-tagged flows out of the reports.',
  },
  hints: [
    { tr: 'flows anahtarı bir glob desen listesi alır: ilk desen tüm alt klasörlerdeki yaml dosyalarını, ikincisi ünlemle başlayarak hariç tutulacak klasörü tarif eder.', en: 'The flows key takes a list of glob patterns: the first describes yaml files in all subfolders, the second starts with an exclamation mark and describes the folder to exclude.' },
    { tr: 'Glob desenlerini tırnak içine al; yıldız ve ünlem YAML\'da özel anlam taşıyabilir.', en: 'Put the glob patterns in quotes; the asterisk and the exclamation mark can carry special meaning in YAML.' },
    { tr: 'Tag süzgecinin config.yaml\'daki adı komut satırındaki bayrağın camelCase hâlidir ve altına etiket adları liste olarak yazılır.', en: 'In config.yaml the tag filter\'s name is the camelCase form of the command-line flag, and the tag names go under it as a list.' },
  ],
  xpReward: 10,
}

const workspaceSection = {
  title: { tr: '🗂️ Workspace, Tag ve Rapor', en: '🗂️ Workspace, Tags & Reports' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '📚',
      content: {
        tr: "Tag'li bir workspace, kütüphanedeki renkli sırt etiketlerine benzer: kitapları rafta yer değiştirmeden \"bugün yalnızca kırmızı etiketlileri al\" diyebilirsin. Rapor ise ödünç defteridir: hangi kitap kime, ne zaman verildi; defter yoksa kütüphane yalnızca hafızaya güvenir. Peki her flow'u ayrı ayrı komut satırından koşmak yetmiyor mu, neden etiket ve XML raporuyla uğraşalım? Çünkü pipeline'da insan yok: PR'da 4 smoke flow'u, gecede 20 regression flow'unu seçecek olan bir komut, sonucu okuyacak olan da bir makinedir ve makine terminal çıktısını değil yapılandırılmış bir dosyayı okur. Java tarafındaki karşılığı tanıdık: JUnit 5'te @Tag(\"smoke\") ile etiketler, Maven Surefire'da groups ile seçersin; Surefire de sonucu target/surefire-reports altına TEST-*.xml olarak yazar. Maestro'da bunlar tags, --include-tags ve --format junit'tir, üretilen XML de aynı JUnit biçimindedir. QA bağlamında bu, mobil sonuçların web ve API sonuçlarıyla AYNI panoda durabilmesi demektir: ayrı bir \"mobil rapor\" kimsenin açmadığı bir rapordur.",
        en: 'A tagged workspace is like the colored spine labels in a library: you can say "take only the red-labeled ones today" without moving books around on the shelf. The report is the lending log: which book went to whom and when; without the log, the library relies only on memory. So is running each flow from the command line not enough; why bother with tags and an XML report? Because there is no human in the pipeline: the one picking 4 smoke flows on a PR and 20 regression flows at night is a command, and the one reading the result is a machine, and a machine reads a structured file, not terminal output. The Java parallel is familiar: in JUnit 5 you label with @Tag("smoke") and select with groups in Maven Surefire; Surefire also writes the result as TEST-*.xml under target/surefire-reports. In Maestro these are tags, --include-tags, and --format junit, and the XML produced is the same JUnit format. In QA terms this means mobile results can sit on the SAME dashboard as web and API results: a separate "mobile report" is a report nobody opens.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🗂️ Workspace Düzeni ve config.yaml', en: '🗂️ Workspace Layout and config.yaml' },
    },
    {
      type: 'code',
      language: 'text',
      title: { tr: 'Önerilen klasör düzeni', en: 'Suggested folder layout' },
      code: {
        tr: `flows/
├── config.yaml          # workspace ayarları
├── giris/
│   └── basarili-giris.yaml
├── sepet/
│   ├── urun-ekle.yaml
│   └── sepeti-bosalt.yaml
├── subflows/            # yalnızca runFlow ile çağrılır
│   └── giris.yaml
└── scripts/
    └── eposta-uret.js`,
        en: `flows/
├── config.yaml          # workspace settings
├── login/
│   └── successful-login.yaml
├── cart/
│   ├── add-product.yaml
│   └── empty-cart.yaml
├── subflows/            # only called through runFlow
│   └── login.yaml
└── scripts/
    └── make-email.js`,
      },
    },
    {
      type: 'table',
      headers: [
        { tr: 'config.yaml anahtarı', en: 'config.yaml key' },
        { tr: 'Ne yapar', en: 'What it does' },
      ],
      rows: [
        ['flows', { tr: 'Koşulacak dosyaların glob desenleri; "!" ile başlayan desen hariç tutar', en: 'Glob patterns of the files to run; a pattern starting with "!" excludes' }],
        ['includeTags / excludeTags', { tr: 'Her koşumda geçerli tag süzgeci', en: 'A tag filter that applies to every run' }],
        ['executionOrder', { tr: 'continueOnFailure (varsayılan true) ve flowsOrder ile sıralı koşum', en: 'Ordered runs with continueOnFailure (default true) and flowsOrder' }],
        ['testOutputDir', { tr: 'Hata ayıklama çıktılarının yazılacağı klasör', en: 'The folder where debug output is written' }],
      ],
    },
    {
      type: 'heading',
      text: { tr: '🏷️ Tag Mantığı: VEYA mı, VE mi?', en: '🏷️ Tag Logic: OR or AND?' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'Flow başlığında tag ve JUnit özellikleri', en: 'Tags and JUnit properties in the flow header' },
      code: {
        tr: `appId: com.ornek.magaza
tags:
  - smoke
  - sepet
# JUnit raporuna <property> olarak yazılır
properties:
  ekip: mobil
  oncelik: P1
---
- launchApp
- assertVisible: "Sepet"`,
        en: `appId: com.example.shop
tags:
  - smoke
  - cart
# Written to the JUnit report as <property>
properties:
  team: mobile
  priority: P1
---
- launchApp
- assertVisible: "Cart"`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Dokümana göre aynı bayrağa virgülle verilen tag'ler VEYA ile birleşir: `--include-tags=smoke,sepet` smoke OLAN ya da sepet OLAN flow'ları alır. include ile exclude birlikte verildiğinde ise VE ile birleşir: flow, include listesinden en az birine sahip OLMALI ve exclude listesinden hiçbirine sahip OLMAMALIDIR. Akıl yürütme sorusu: hem smoke hem wip etiketli bir flow `--include-tags=smoke --exclude-tags=wip` ile koşar mı? Koşmaz; dışlama her zaman kazanır. Bu, yarım bir flow'a yanlışlıkla smoke etiketi konsa bile merge sonrası koşumu kırmasını engeller.",
        en: 'Per the docs, tags given to the same flag with commas are combined with OR: `--include-tags=smoke,cart` takes flows that HAVE smoke or HAVE cart. When include and exclude are given together they combine with AND: a flow MUST have at least one of the include list and MUST NOT have any of the exclude list. Reasoning question: does a flow tagged both smoke and wip run with `--include-tags=smoke --exclude-tags=wip`? It does not; exclusion always wins. That keeps a half-finished flow from breaking the post-merge run even if it is mistakenly tagged smoke.',
      },
    },
    {
      type: 'heading',
      text: { tr: '📄 JUnit XML: Pipeline\'ın Okuduğu Dil', en: '📄 JUnit XML: The Language the Pipeline Reads' },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Raporlu koşum', en: 'A run with a report' },
      code: {
        tr: `# JUnit XML: pipeline'ın okuyacağı sonuç dosyası
maestro test --include-tags=smoke \\
  --format junit --output sonuclar/maestro-smoke.xml \\
  --test-output-dir sonuclar/maestro-kanit \\
  flows/

# İnsan için tek dosyalık HTML rapor
maestro test --format html --output sonuclar/maestro.html flows/`,
        en: `# JUnit XML: the result file the pipeline will read
maestro test --include-tags=smoke \\
  --format junit --output results/maestro-smoke.xml \\
  --test-output-dir results/maestro-evidence \\
  flows/

# A single-file HTML report for humans
maestro test --format html --output results/maestro.html flows/`,
      },
    },
    {
      type: 'code',
      language: 'xml',
      title: { tr: 'Raporun anatomisi (kısaltılmış örnek)', en: 'Anatomy of the report (shortened example)' },
      code: {
        tr: `<testsuites>
  <!-- Bir koşum = bir testsuite -->
  <testsuite name="Test Suite" tests="2" failures="1">
    <!-- Her flow bir testcase; name flow'un adıdır -->
    <testcase id="urun-ekle" name="urun-ekle" classname="urun-ekle">
      <properties>
        <property name="ekip" value="mobil"/>
      </properties>
    </testcase>
    <testcase id="sepeti-bosalt" name="sepeti-bosalt" classname="sepeti-bosalt">
      <!-- Kırmızı flow'un hata mesajı burada durur -->
      <failure>Element not found: Text matching regex: Sepetin boş</failure>
    </testcase>
  </testsuite>
</testsuites>`,
        en: `<testsuites>
  <!-- One run = one testsuite -->
  <testsuite name="Test Suite" tests="2" failures="1">
    <!-- Each flow is a testcase; name is the flow's name -->
    <testcase id="add-product" name="add-product" classname="add-product">
      <properties>
        <property name="team" value="mobile"/>
      </properties>
    </testcase>
    <testcase id="empty-cart" name="empty-cart" classname="empty-cart">
      <!-- The red flow's error message lives here -->
      <failure>Element not found: Text matching regex: Your cart is empty</failure>
    </testcase>
  </testsuite>
</testsuites>`,
      },
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '📌',
      title: { tr: 'Raporlar Yalnızca Komut Satırından', en: 'Reports Only from the Command Line' },
      content: {
        tr: 'Dokümana göre rapor biçimi config.yaml ile verilemez; --format bayrağı her koşumda komut satırında yazılmalıdır. --output verilmezse JUnit dosyası çalışılan klasöre report.xml olarak yazılır ve aynı klasörde iki koşum birbirinin raporunu ezer. Pipeline\'da her koşuma ayrı bir dosya adı ver. Yukarıdaki XML\'deki öznitelik adları ve mesaj biçimi örnektir; kendi sürümünün ürettiği dosyayı bir kez açıp bakmak, onu okuyacak her araç için en güvenilir referanstır.',
        en: 'Per the docs, the report format cannot be set through config.yaml; the --format flag must be written on the command line on every run. If --output is not given, the JUnit file is written to the working folder as report.xml, and two runs in the same folder overwrite each other\'s report. Give every run its own file name in the pipeline. The attribute names and message format in the XML above are an example; opening the file your own version produces once is the most reliable reference for every tool that will read it.',
      },
    },
    {
      type: 'heading',
      text: { tr: '⚡ Sharding: Aynı Suite, Birden Fazla Cihaz', en: '⚡ Sharding: The Same Suite, Several Devices' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Bayrak', en: 'Flag' },
        { tr: 'Davranış', en: 'Behavior' },
        { tr: 'Ne zaman', en: 'When' },
      ],
      rows: [
        ['--shard-split=N', { tr: 'Flow\'ları N cihaza böler; her flow tek cihazda koşar', en: 'Splits the flows across N devices; each flow runs on one device' }, { tr: 'Süreyi kısaltmak için', en: 'To shorten the duration' }],
        ['--shard-all=N', { tr: 'Tüm flow\'ları N cihazın her birinde koşar', en: 'Runs every flow on each of the N devices' }, { tr: 'Farklı cihaz/sürüm kapsamı için', en: 'For coverage across devices/versions' }],
      ],
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Renkli Kutular ve Envanter Listesi', en: 'Think in LEGO: Colored Boxes and an Inventory List' },
      content: {
        tr: 'Tag, LEGO kutularının üstüne yapıştırılan renkli çıkartmadır: "bugün yalnızca yeşil çıkartmalı kutuları aç" dersin ve kimse kutuları yeniden düzenlemez. Kırmızı bant (wip) yapıştırılmış kutu hiçbir oyuna girmez, üstünde yeşil çıkartma olsa bile. İkinci oyun: JUnit XML oyun sonunda doldurulan envanter listesidir; hangi model tamamlandı, hangisi yarım kaldı ve neden. Liste herkesin okuyabildiği standart bir formda olduğu için aynı listeyi hem ebeveyn (Azure Tests), hem koleksiyoncu (Allure), hem de yıllık istatistik tutan (Grafana) okuyabilir.',
        en: 'A tag is the colored sticker on a LEGO box: you say "open only the boxes with green stickers today" and nobody rearranges the boxes. A box with red tape (wip) enters no game, even if it also has a green sticker. Second game: the JUnit XML is the inventory list filled in at the end of play; which model was completed, which was left half-finished, and why. Because the list is in a standard form everyone can read, the same list can be read by the parent (Azure Tests), the collector (Allure), and the one keeping yearly statistics (Grafana).',
      },
    },
    tagSelectionFilm,
    workspaceRunSteps,
    workspaceOrderChallenge,
    workspacePractice,
    {
      type: 'quiz',
      question: {
        tr: '`maestro test --include-tags=smoke,sepet --exclude-tags=wip flows/` komutu hangi flow\'u KOŞMAZ?',
        en: 'Which flow does `maestro test --include-tags=smoke,cart --exclude-tags=wip flows/` NOT run?',
      },
      options: [
        { id: 'a', text: { tr: 'Etiketleri smoke ve wip olan flow', en: 'The flow tagged smoke and wip' } },
        { id: 'b', text: { tr: 'Yalnızca sepet etiketli flow', en: 'The flow tagged only cart' } },
        { id: 'c', text: { tr: 'Yalnızca smoke etiketli flow', en: 'The flow tagged only smoke' } },
        { id: 'd', text: { tr: 'Etiketleri smoke ve sepet olan flow', en: 'The flow tagged smoke and cart' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Aynı bayraktaki tag\'ler VEYA ile birleşir, include ile exclude ise VE ile. smoke+wip flow\'u include\'u sağlar ama exclude listesindeki wip\'e sahip olduğu için dışarıda kalır.',
        en: 'Tags in the same flag combine with OR, while include and exclude combine with AND. The smoke+wip flow satisfies include but stays out because it has wip, which is on the exclude list.',
      },
      retryQuestion: {
        question: {
          tr: 'Pipeline\'da Maestro sonuçlarının Tests sekmesinde görünmesi için koşuma ne eklenmelidir?',
          en: 'What must be added to the run for the Maestro results to show in the pipeline\'s Tests tab?',
        },
        options: [
          { id: 'a', text: { tr: '--format junit --output <dosya>.xml', en: '--format junit --output <file>.xml' } },
          { id: 'b', text: { tr: 'config.yaml\'a format: junit', en: 'format: junit in config.yaml' } },
          { id: 'c', text: { tr: '--debug', en: '--debug' } },
          { id: 'd', text: { tr: 'Hiçbir şey; terminal çıktısı yeterli', en: 'Nothing; the terminal output is enough' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Pipeline yapılandırılmış bir dosya okur. Dokümana göre rapor biçimi yalnızca komut satırından verilebilir, config.yaml\'dan verilemez.',
          en: 'The pipeline reads a structured file. Per the docs, the report format can only be given on the command line, not through config.yaml.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Gece koşumu kırmızı ama ajan temizlendiği için ekran görüntülerine ulaşılamıyor. Bu neyi gösterir?',
        en: 'The nightly run is red, but the screenshots cannot be reached because the agent was cleaned. What does this show?',
      },
      options: [
        { id: 'a', text: { tr: 'Hata ayıklama klasörü (--test-output-dir) pipeline artefaktı olarak saklanmamış', en: 'The debug folder (--test-output-dir) was not kept as a pipeline artifact' } },
        { id: 'b', text: { tr: 'Maestro ekran görüntüsü almaz', en: 'Maestro does not take screenshots' } },
        { id: 'c', text: { tr: 'JUnit XML ekran görüntülerini içerir, onu açmak yeterli', en: 'The JUnit XML contains the screenshots; opening it is enough' } },
        { id: 'd', text: { tr: 'Testi yeniden koşmak tek yol', en: 'Re-running the test is the only way' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'XML hangi flow\'un kırmızı olduğunu ve hata mesajını söyler; ekran görüntüleri ve maestro.log hata ayıklama klasörüne yazılır. O klasörü bilinen bir yola yazdırıp artefakt olarak yayınlamak, kırmızıyı yeniden üretmeden incelemeyi sağlar.',
        en: 'The XML says which flow is red and gives the error message; screenshots and maestro.log are written to the debug folder. Writing that folder to a known path and publishing it as an artifact lets you inspect the red without reproducing it.',
      },
      retryQuestion: {
        question: {
          tr: 'Giriş alt flow\'u (subflows/giris.yaml) gece raporunda kendi başına kırmızı görünüyor. Neden?',
          en: 'The login subflow (subflows/login.yaml) shows up red on its own in the nightly report. Why?',
        },
        options: [
          { id: 'a', text: { tr: 'config.yaml\'daki flows desenleri subflows/ klasörünü hariç tutmuyor', en: 'The flows patterns in config.yaml do not exclude the subflows/ folder' } },
          { id: 'b', text: { tr: 'Alt flow\'lar her zaman kırmızıdır', en: 'Subflows are always red' } },
          { id: 'c', text: { tr: 'runFlow alt flow\'u iki kez çağırır', en: 'runFlow calls the subflow twice' } },
          { id: 'd', text: { tr: 'Tag eksik', en: 'A tag is missing' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Desenler alt flow\'u da yakalarsa, değişkenleri dışarıdan beklenen dosya parametresiz koşar ve kırmızı olur. "!subflows/**" deseni onu workspace koşumundan çıkarır.',
          en: 'If the patterns also catch the subflow, the file that expects its variables from outside runs without parameters and goes red. The "!subflows/**" pattern removes it from the workspace run.',
        },
      },
    },
  ],
}

const workspaceFeynman = {
  sectionIndex: 9,
  promptTr: 'Bir Maestro workspace\'inin nasıl düzenlendiğini, tag\'lerin VEYA/VE mantığını ve JUnit XML raporunun pipeline için neden gerekli olduğunu anlat.',
  promptEn: 'Explain how a Maestro workspace is organized, the OR/AND logic of tags, and why the JUnit XML report is needed for the pipeline.',
  keywords: [['config.yaml', 'workspace'], ['tag', 'include', 'exclude'], ['veya', 'or', 've', 'and'], ['junit', 'xml', 'rapor', 'report'], ['subflow', 'alt flow', '!subflows']],
  minScore: 3,
  modelAnswerTr: "Bir klasörü maestro test'e verdiğimde Maestro onu workspace olarak ele alır ve config.yaml'daki flows desenleriyle hangi dosyaların koşacağını belirler; alt flow'ları \"!subflows/**\" ile dışlarım ki kendi başlarına parametresiz koşmasınlar. Her flow başlığında tags ile etiketlenir. Aynı bayraktaki tag'ler VEYA ile, include ile exclude ise VE ile birleşir; yani wip etiketli bir flow smoke da olsa dışlanır. Pipeline terminali okuyamaz; --format junit --output ile her flow'un bir testcase olduğu XML üretirim. Bu dosya Azure Tests, Allure ve trend veritabanının ortak girişidir; ekran görüntüleri ise hata ayıklama klasöründedir ve artefakt olarak saklanmalıdır.",
  modelAnswerEn: 'When I give a folder to maestro test, Maestro treats it as a workspace and uses the flows patterns in config.yaml to decide which files run; I exclude subflows with "!subflows/**" so they do not run on their own without parameters. Each flow is labeled with tags in its header. Tags in the same flag combine with OR, while include and exclude combine with AND; so a flow tagged wip is excluded even if it is also smoke. A pipeline cannot read the terminal; with --format junit --output I produce an XML where each flow is a testcase. That file is the common input for Azure Tests, Allure, and the trend database; the screenshots are in the debug folder and must be kept as an artifact.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🐳 7 — Emülatör, Docker ve KVM
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: emülatör pipeline'da neden 40 dakika sürdü? ──────────────────────
const kvmDiagnosisFilm = {
  type: 'video-scene',
  id: 'maestro-kvm-diagnosis-film',
  title: {
    tr: '🎬 Emülatör Pipeline\'da Açılmıyor: Sorun Maestro mu, Donanım mı?',
    en: '🎬 The Emulator Will Not Start in the Pipeline: Maestro or Hardware?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'agent',  emoji: '🖥️', label: { tr: 'CI agent (Linux VM)',   en: 'CI agent (Linux VM)' },   color: '#0ea5e9' },
    { id: 'kvm',    emoji: '⚙️', label: { tr: '/dev/kvm',              en: '/dev/kvm' },              color: '#f59e0b' },
    { id: 'docker', emoji: '🐳', label: { tr: 'Docker konteyneri',     en: 'Docker container' },      color: '#3b82f6' },
    { id: 'emu',    emoji: '📱', label: { tr: 'Android emülatörü',     en: 'Android emulator' },      color: '#22c55e' },
    { id: 'maestro',emoji: '🎼', label: { tr: 'maestro test',          en: 'maestro test' },          color: '#8b5cf6' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Yerelde 40 saniyede açılan emülatör, pipeline\'da ya hiç açılmıyor ya da Maestro\'nun ilk komutu zaman aşımına düşüyor. İlk refleks "Maestro flaky" demek. Doğru ilk soru: bu makinede donanım hızlandırma var mı?',
        en: 'The emulator that starts in 40 seconds locally either does not start at all in the pipeline or Maestro\'s first command times out. The first reflex is to say "Maestro is flaky". The right first question: does this machine have hardware acceleration?',
      },
      positions: {
        agent: { x: 50, y: 50, scale: 1.25, pulse: true },
      },
    },
    {
      caption: {
        tr: 'x86_64 bir Android emülatörü, Linux\'ta işlemcinin sanallaştırma desteğini KVM üzerinden kullanır. CI agent\'ının kendisi zaten bir sanal makineyse, bu destek ancak sağlayıcı iç içe sanallaştırmayı (nested virtualization) açtıysa görünür.',
        en: 'An x86_64 Android emulator on Linux uses the CPU\'s virtualization support through KVM. If the CI agent is itself a virtual machine, that support is only visible if the provider enabled nested virtualization.',
      },
      positions: {
        agent: { x: 28, y: 50, scale: 1.0 },
        kvm: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'agent', to: 'kvm', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Tahmin yerine ölç: /dev/kvm var mı, işlemci vmx/svm bayrağı taşıyor mu, emülatör hızlandırmayı görüyor mu? Üç komut, bir dakika. Sonuç "yok" ise sorun Maestro\'da değil, agent seçiminde.',
        en: 'Measure instead of guessing: does /dev/kvm exist, does the CPU carry the vmx/svm flag, does the emulator see acceleration? Three commands, one minute. If the answer is "no", the problem is not Maestro but the choice of agent.',
      },
      code: {
        tr: `ls -l /dev/kvm
grep -E -c '(vmx|svm)' /proc/cpuinfo
emulator -accel-check`,
        en: `ls -l /dev/kvm
grep -E -c '(vmx|svm)' /proc/cpuinfo
emulator -accel-check`,
      },
      positions: {
        kvm: { x: 50, y: 50, scale: 1.3, pulse: true },
      },
    },
    {
      caption: {
        tr: 'KVM varsa emülatör Docker\'da da koşabilir, ama konteyner cihaz dosyasını kendiliğinden görmez: `--device /dev/kvm` ile açıkça verilmelidir. Unutulursa konteynerin içinden bakan ölçüm "yok" der, oysa makinede vardır.',
        en: 'If KVM exists, the emulator can run in Docker too, but the container does not see the device file by itself: it must be passed explicitly with `--device /dev/kvm`. If forgotten, a measurement from inside the container says "no" while the machine actually has it.',
      },
      positions: {
        kvm: { x: 20, y: 50, scale: 1.0 },
        docker: { x: 50, y: 50, scale: 1.2, pulse: true },
        emu: { x: 80, y: 50, scale: 1.0 },
      },
      beams: [{ from: 'kvm', to: 'docker', color: '#f59e0b' }, { from: 'docker', to: 'emu', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Emülatör sürecinin başlaması Android\'in açılması demek değildir. adb cihazı gördükten sonra bile sistem açılışı sürer; Maestro ancak sys.boot_completed 1 olduğunda başlamalıdır.',
        en: 'The emulator process starting does not mean Android has booted. Even after adb sees the device, the system boot goes on; Maestro should start only when sys.boot_completed is 1.',
      },
      code: {
        tr: `adb wait-for-device
adb shell getprop sys.boot_completed   # 1 olana kadar bekle`,
        en: `adb wait-for-device
adb shell getprop sys.boot_completed   # wait until it is 1`,
      },
      positions: {
        emu: { x: 32, y: 50, scale: 1.2, pulse: true },
        maestro: { x: 72, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
    {
      caption: {
        tr: 'Açılış tamamlandı, uygulama kuruldu, Maestro koşuyor. Aynı flow\'lar yerelde ve pipeline\'da aynı davranır; çünkü fark Maestro\'da değil, altındaki cihazın hazır olup olmamasındaydı.',
        en: 'Boot is complete, the app is installed, Maestro is running. The same flows behave the same locally and in the pipeline; the difference was never in Maestro but in whether the device underneath was ready.',
      },
      positions: {
        emu: { x: 30, y: 50, scale: 1.0 },
        maestro: { x: 70, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'maestro', to: 'emu', color: '#22c55e' }],
    },
  ],
}

// ─── step-animation: KVM karar ağacı ────────────────────────────────────────
const kvmDecisionSteps = {
  type: 'step-animation',
  id: 'maestro-kvm-decision-steps',
  title: {
    tr: 'Adım Adım: Emülatörü Nerede Koşturacağına Karar Vermek',
    en: 'Step by Step: Deciding Where to Run the Emulator',
  },
  steps: [
    { id: 1, icon: '🔍', label: { tr: 'Agent\'ta ölç', en: 'Measure on the agent' }, detail: { tr: 'Pipeline\'a geçici bir adım ekle: /dev/kvm, vmx/svm sayısı ve emulator -accel-check çıktısını logla.', en: 'Add a temporary pipeline step: log /dev/kvm, the vmx/svm count, and the emulator -accel-check output.' } },
    { id: 2, icon: '✅', label: { tr: 'KVM var', en: 'KVM is present' }, detail: { tr: 'Emülatörü doğrudan agent\'ta ya da --device /dev/kvm ile bir konteynerde koştur; açılışı sys.boot_completed ile bekle.', en: 'Run the emulator directly on the agent or in a container with --device /dev/kvm; wait for boot with sys.boot_completed.' } },
    { id: 3, icon: '🏠', label: { tr: 'KVM yok: self-hosted', en: 'No KVM: self-hosted' }, detail: { tr: 'İç içe sanallaştırmayı destekleyen bir VM ya da fiziksel bir Linux makine üzerinde kendi agent\'ını kur. Bakım yükü sende.', en: 'Set up your own agent on a VM that supports nested virtualization or on a physical Linux machine. The maintenance burden is yours.' } },
    { id: 4, icon: '☁️', label: { tr: 'KVM yok: bulut cihaz', en: 'No KVM: cloud device' }, detail: { tr: 'Emülatörü hiç koşturmayıp flow\'ları bulut cihaz sağlayıcısına gönder. Bakım yok ama kota ve kuyruk süresi var.', en: 'Do not run an emulator at all; send the flows to a cloud device provider. No maintenance, but there are quotas and queue times.' } },
    { id: 5, icon: '📝', label: { tr: 'Kararı yaz', en: 'Write the decision down' }, detail: { tr: 'Ölçüm çıktısını ve seçimi takımın belgesine ekle; ajan imajı değiştiğinde aynı ölçümü tekrar koş.', en: 'Add the measurement output and the choice to the team\'s document; when the agent image changes, run the same measurement again.' } },
  ],
}

// ─── challenge (order-sort): pipeline'da emülatör hazırlığı sırası ──────────
const kvmOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-kvm-boot-order',
  question: {
    tr: 'Bir CI agent\'ında emülatörle Maestro koşumunun adımlarını sırala.',
    en: 'Order the steps of a Maestro run with an emulator on a CI agent.',
  },
  items: [
    { id: '1', text: { tr: 'KVM\'i ölç (/dev/kvm, -accel-check)', en: 'Measure KVM (/dev/kvm, -accel-check)' }, order: 1 },
    { id: '2', text: { tr: 'Emülatörü -no-window ile başlat', en: 'Start the emulator with -no-window' }, order: 2 },
    { id: '3', text: { tr: 'sys.boot_completed 1 olana kadar bekle', en: 'Wait until sys.boot_completed is 1' }, order: 3 },
    { id: '4', text: { tr: 'adb install ile uygulamayı kur', en: 'Install the app with adb install' }, order: 4 },
    { id: '5', text: { tr: 'maestro test --format junit', en: 'maestro test --format junit' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: açılış bekleme betiği ─────────────────────────────────
const kvmPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-emulator-kvm',
  id: 'maestro-kvm-boot-wait-practice',
  label: {
    tr: 'Kendin Dene: Emülatör Açılışını Beklemeden Maestro\'yu Başlatma',
    en: 'Try It Yourself: Do Not Start Maestro Before the Emulator Has Booted',
  },
  language: 'bash',
  task: {
    tr: 'İlk TODO\'ya, adb cihazı görene kadar bekleyen komutu yaz. İkinci TODO\'ya, sys.boot_completed özelliği 1 olana kadar 2 saniyede bir kontrol eden while döngüsünü yaz.',
    en: 'In the first TODO, write the command that waits until adb sees the device. In the second TODO, write the while loop that checks every 2 seconds until the sys.boot_completed property is 1.',
  },
  explanation: {
    tr: 'Gerçek bir emülatör yok; amaç, "süreç başladı" ile "Android hazır" arasındaki farkı kapatan bekleme betiğini elle yazmak. Betik timeout komutuyla sarıldığı için cihaz hiç açılmazsa pipeline sonsuza kadar asılı kalmaz.',
    en: 'There is no real emulator; the goal is to write by hand the wait script that closes the gap between "the process started" and "Android is ready". Because the script is wrapped in the timeout command, the pipeline does not hang forever if the device never boots.',
  },
  code: {
    tr: `#!/usr/bin/env bash
set -euo pipefail
# Önce donanım hızlandırmayı doğrula; yoksa erken ve anlaşılır biçimde dur
emulator -accel-check
emulator -avd ci_cihazi -no-window -no-audio -no-snapshot &
# adb cihazı görene kadar bekle
adb wait-for-device
# Android açılışı bitene kadar bekle (en fazla 5 dakika)
timeout 300 bash -c 'while [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" != "1" ]; do sleep 2; done'
adb install -r uygulama.apk
maestro test --format junit --output sonuclar/maestro.xml flows/`,
    en: `#!/usr/bin/env bash
set -euo pipefail
# Verify hardware acceleration first; if absent, stop early and clearly
emulator -accel-check
emulator -avd ci_device -no-window -no-audio -no-snapshot &
# Wait until adb sees the device
adb wait-for-device
# Wait until the Android boot finishes (at most 5 minutes)
timeout 300 bash -c 'while [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" != "1" ]; do sleep 2; done'
adb install -r app.apk
maestro test --format junit --output results/maestro.xml flows/`,
  },
  starterCode: {
    tr: `#!/usr/bin/env bash
set -euo pipefail
# Önce donanım hızlandırmayı doğrula; yoksa erken ve anlaşılır biçimde dur
emulator -accel-check
emulator -avd ci_cihazi -no-window -no-audio -no-snapshot &
# adb cihazı görene kadar bekle
TODO
# Android açılışı bitene kadar bekle (en fazla 5 dakika)
TODO
adb install -r uygulama.apk
maestro test --format junit --output sonuclar/maestro.xml flows/`,
    en: `#!/usr/bin/env bash
set -euo pipefail
# Verify hardware acceleration first; if absent, stop early and clearly
emulator -accel-check
emulator -avd ci_device -no-window -no-audio -no-snapshot &
# Wait until adb sees the device
TODO
# Wait until the Android boot finishes (at most 5 minutes)
TODO
adb install -r app.apk
maestro test --format junit --output results/maestro.xml flows/`,
  },
  solutionCode: {
    tr: `#!/usr/bin/env bash
set -euo pipefail
# Önce donanım hızlandırmayı doğrula; yoksa erken ve anlaşılır biçimde dur
emulator -accel-check
emulator -avd ci_cihazi -no-window -no-audio -no-snapshot &
# adb cihazı görene kadar bekle
adb wait-for-device
# Android açılışı bitene kadar bekle (en fazla 5 dakika)
timeout 300 bash -c 'while [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" != "1" ]; do sleep 2; done'
adb install -r uygulama.apk
maestro test --format junit --output sonuclar/maestro.xml flows/`,
    en: `#!/usr/bin/env bash
set -euo pipefail
# Verify hardware acceleration first; if absent, stop early and clearly
emulator -accel-check
emulator -avd ci_device -no-window -no-audio -no-snapshot &
# Wait until adb sees the device
adb wait-for-device
# Wait until the Android boot finishes (at most 5 minutes)
timeout 300 bash -c 'while [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" != "1" ]; do sleep 2; done'
adb install -r app.apk
maestro test --format junit --output results/maestro.xml flows/`,
  },
  expected: {
    tr: 'Maestro yalnızca Android tamamen açıldıktan sonra başlar; cihaz 5 dakikada açılmazsa adım anlaşılır biçimde kırmızı olur ve pipeline asılı kalmaz.',
    en: 'Maestro starts only after Android has fully booted; if the device does not boot within 5 minutes, the step goes red clearly and the pipeline does not hang.',
  },
  hints: [
    { tr: 'İlk bekleme tek kelimelik bir adb alt komutudur: cihaz adb\'ye bağlanana kadar döner.', en: 'The first wait is a single-word adb subcommand: it blocks until the device connects to adb.' },
    { tr: 'Açılış bilgisini adb shell getprop ile okursun; çıktının sonundaki satır başı karakterini tr -d ile temizlemezsen "1" ile karşılaştırma hiç doğru olmaz.', en: 'You read the boot property with adb shell getprop; if you do not strip the trailing carriage return with tr -d, the comparison with "1" is never true.' },
    { tr: 'Döngüyü timeout ile saran bir bash -c çağrısı içine koy; böylece sonsuz bekleme ihtimali bir süre tavanına dönüşür.', en: 'Put the loop inside a bash -c call wrapped by timeout; that turns the risk of waiting forever into a time ceiling.' },
  ],
  xpReward: 12,
}

const emulatorSection = {
  title: { tr: '🐳 Emülatör, Docker ve KVM', en: '🐳 Emulator, Docker & KVM' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🏎️',
      content: {
        tr: "KVM'siz bir emülatör, bir yarış arabasını römorkla çekmeye benzer: araba aynı araba, motoru çalışıyor, ama tekerlekler kendi gücüyle dönmüyor. Emülatör de işlemcinin sanallaştırma desteğini KVM üzerinden kullanamazsa, Android'in her komutu yazılımla taklit edilir ve dakikalar süren bir açılış, zaman aşımına düşen bir ilk komut ortaya çıkar. Peki yerelde sorunsuz çalışan aynı flow'lar pipeline'da neden çalışmasın, aynı Maestro değil mi? Çünkü Maestro aynıdır, altındaki makine değildir: yerel bilgisayarın donanıma doğrudan erişimi vardır, CI agent'ı ise çoğunlukla kendisi bir sanal makinedir ve iç içe sanallaştırma sağlayıcı açmadıkça görünmez. Java tarafından tanıdık bir benzetme: aynı JAR yerelde hızlı, konteynerde yavaşsa önce JVM'e verilen bellek ve CPU sınırlarına bakarsın, kodu değiştirmezsin. Burada da önce donanımı ölçersin. QA bağlamındaki bedel büyüktür: altyapı sorunu \"Maestro flaky\" diye etiketlenirse ekip haftalarca flow'larla uğraşır, asıl karar (hangi agent, Docker mı bulut mu) hiç verilmez.",
        en: 'An emulator without KVM is like towing a race car with a trailer: the car is the same, its engine runs, but the wheels are not turning under their own power. If the emulator cannot use the CPU\'s virtualization support through KVM, every Android instruction is imitated in software, and you get a boot that takes minutes and a first command that times out. So why would the same flows that run fine locally fail in the pipeline; is it not the same Maestro? Because Maestro is the same but the machine under it is not: your local computer has direct access to the hardware, while a CI agent is usually a virtual machine itself, and nested virtualization is invisible unless the provider enables it. A familiar Java comparison: if the same JAR is fast locally and slow in a container, you first look at the memory and CPU limits given to the JVM; you do not change the code. Here too you measure the hardware first. The QA cost is high: if an infrastructure problem is labeled "Maestro is flaky", the team spends weeks on flows and the real decision (which agent, Docker or cloud) is never made.',
      },
    },
    {
      type: 'heading',
      text: { tr: '📏 Önce Ölç: Bu Makinede KVM Var mı?', en: '📏 Measure First: Does This Machine Have KVM?' },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Agent üzerinde KVM ölçümü', en: 'Measuring KVM on the agent' },
      code: {
        tr: `# 1) Aygıt dosyası var mı? Yoksa KVM bu makinede kullanılamaz
ls -l /dev/kvm

# 2) İşlemci sanallaştırma bayrağı taşıyor mu? (0 = hayır)
grep -E -c '(vmx|svm)' /proc/cpuinfo

# 3) Ubuntu'da hazır denetim aracı (cpu-checker paketi)
sudo apt-get install -y cpu-checker
kvm-ok

# 4) Emülatörün kendi görüşü: hızlandırma kullanılabilir mi?
emulator -accel-check

# Aygıt var ama "permission denied" ise kullanıcıyı kvm grubuna ekle
sudo usermod -aG kvm "$USER"`,
        en: `# 1) Does the device file exist? If not, KVM cannot be used on this machine
ls -l /dev/kvm

# 2) Does the CPU carry a virtualization flag? (0 = no)
grep -E -c '(vmx|svm)' /proc/cpuinfo

# 3) A ready-made checker on Ubuntu (cpu-checker package)
sudo apt-get install -y cpu-checker
kvm-ok

# 4) The emulator's own view: is acceleration usable?
emulator -accel-check

# If the device exists but you get "permission denied", add the user to the kvm group
sudo usermod -aG kvm "$USER"`,
      },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Ölçüm sonucu', en: 'Measurement result' },
        { tr: 'Anlamı', en: 'Meaning' },
        { tr: 'Sonraki adım', en: 'Next step' },
      ],
      rows: [
        [{ tr: '/dev/kvm yok, vmx/svm 0', en: 'No /dev/kvm, vmx/svm 0' }, { tr: 'Makine sanallaştırmayı dışarı açmıyor', en: 'The machine does not expose virtualization' }, { tr: 'Self-hosted agent ya da bulut cihaz', en: 'A self-hosted agent or a cloud device' }],
        [{ tr: '/dev/kvm var, izin hatası', en: '/dev/kvm exists, permission error' }, { tr: 'Donanım var, kullanıcının erişimi yok', en: 'The hardware is there, the user has no access' }, { tr: 'Kullanıcıyı kvm grubuna ekle', en: 'Add the user to the kvm group' }],
        [{ tr: 'Makinede var, konteynerde yok', en: 'Present on the machine, absent in the container' }, { tr: 'Aygıt konteynere verilmemiş', en: 'The device was not passed into the container' }, { tr: 'docker run --device /dev/kvm', en: 'docker run --device /dev/kvm' }],
        [{ tr: '-accel-check olumlu', en: '-accel-check positive' }, { tr: 'Emülatör hızlandırmayı görüyor', en: 'The emulator sees acceleration' }, { tr: 'Açılışı bekle, Maestro\'yu koş', en: 'Wait for boot, run Maestro' }],
      ],
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '☁️',
      title: { tr: 'Microsoft-hosted Agent\'larda Durum', en: 'The Situation on Microsoft-hosted Agents' },
      content: {
        tr: 'Microsoft\'un dokümanı net: Microsoft-hosted Ubuntu agent\'larında donanım hızlandırma yoktur, Android emülatörü orada çalıştırılmaz. İki yolun var. Ya emülatör işini macOS imajında koşturursun (daha yavaş açılır, dakikası da tükenir) ya da KVM\'i açık bir Linux makineyi self-hosted agent yaparsın. API ve web testleri ubuntu-latest\'ta kalabilir, BrowserStack\'e giden flow\'lar da öyle, çünkü telefon o makinede açılmaz.',
        en: 'Microsoft\'s docs are clear: Microsoft-hosted Ubuntu agents have no hardware acceleration, so the Android emulator is not run there. You have two options. Run the emulator job on a macOS image (it boots more slowly and uses up your minutes), or turn a Linux machine with KVM enabled into a self-hosted agent. API and web tests can stay on ubuntu-latest, and so can flows that go to BrowserStack, because the phone does not start on that machine.',
      },
    },
    {
      type: 'heading',
      text: { tr: '📱 Başsız Emülatör ve Açılış Beklemesi', en: '📱 A Headless Emulator and Waiting for Boot' },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'CI için emülatör kurulumu ve başlatma', en: 'Setting up and starting an emulator for CI' },
      code: {
        tr: `# Sistem imajını indir ve sanal cihazı oluştur (bir kez)
sdkmanager "system-images;android-34;google_apis;x86_64"
echo no | avdmanager create avd -n ci_cihazi \\
  -k "system-images;android-34;google_apis;x86_64"

# Ekransız ve sessiz başlat; her koşum temiz bir açılışla başlasın
emulator -avd ci_cihazi -no-window -no-audio -no-snapshot \\
  -gpu swiftshader_indirect &

# Süreç başladı ≠ Android hazır: ikisini ayrı bekle
adb wait-for-device
adb shell getprop sys.boot_completed`,
        en: `# Download the system image and create the virtual device (once)
sdkmanager "system-images;android-34;google_apis;x86_64"
echo no | avdmanager create avd -n ci_device \\
  -k "system-images;android-34;google_apis;x86_64"

# Start headless and silent; every run begins with a clean boot
emulator -avd ci_device -no-window -no-audio -no-snapshot \\
  -gpu swiftshader_indirect &

# Process started ≠ Android ready: wait for each separately
adb wait-for-device
adb shell getprop sys.boot_completed`,
      },
    },
    {
      type: 'heading',
      text: { tr: '🐳 Emülatörü Docker\'da Koşmak', en: '🐳 Running the Emulator in Docker' },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'KVM aygıtını konteynere vermek', en: 'Passing the KVM device to the container' },
      code: {
        tr: `# <emulator-imaji> yerine ekibin seçtiği Android emülatör imajını yaz
docker run -d --name android \\
  --device /dev/kvm \\
  -p 5555:5555 \\
  <emulator-imaji>

# Konteynerdeki emülatöre adb ile bağlan
adb connect localhost:5555
adb wait-for-device

# Ölçümü KONTEYNERİN İÇİNDEN de yap: makinede olması yetmez
docker exec android ls -l /dev/kvm`,
        en: `# Replace <emulator-image> with the Android emulator image your team chose
docker run -d --name android \\
  --device /dev/kvm \\
  -p 5555:5555 \\
  <emulator-image>

# Connect to the emulator in the container with adb
adb connect localhost:5555
adb wait-for-device

# Measure from INSIDE the container too: the host having it is not enough
docker exec android ls -l /dev/kvm`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Bu örnekte bilerek belirli bir imaj adı vermiyoruz: imajların bağlantı noktası, ortam değişkenleri ve açılış betiği birbirinden farklıdır ve hangisinin kullanılacağı ekibin kararıdır. Değişmeyen kısım şudur: konteyner KVM'i kendi başına göremez, aygıt `--device /dev/kvm` ile verilir ve ölçüm konteynerin içinden yapılır. Akıl yürütme sorusu: makinede /dev/kvm varken konteynerin içindeki emülatör neden hâlâ yavaş olabilir? Çünkü konteyner ayrı bir aygıt görünümüne sahiptir; aygıt verilmediyse içeriden bakıldığında KVM yoktur.",
        en: 'In this example we deliberately do not give a specific image name: images differ in their ports, environment variables, and boot scripts, and which one to use is the team\'s decision. The part that does not change is this: a container cannot see KVM on its own, the device is passed with `--device /dev/kvm`, and the measurement is made from inside the container. Reasoning question: why could the emulator inside the container still be slow while the host has /dev/kvm? Because the container has its own view of devices; if the device was not passed in, KVM does not exist from the inside.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Motorlu Parça ve Pil Kutusu', en: 'Think in LEGO: The Motor Piece and the Battery Box' },
      content: {
        tr: 'Emülatör, LEGO setindeki motorlu parçadır; KVM ise pil kutusudur. Pil kutusu takılmazsa motor yine "takılı" görünür ama tekerleği elle itmen gerekir. Docker, motoru şeffaf bir kutunun içine koymaktır: kutunun içine kablo (--device /dev/kvm) geçirmezsen pil masanın üstünde dursa bile motora ulaşmaz. İkinci oyun: boot_completed beklemesi, motor döndükten sonra arabanın vitese takılmasını beklemektir; motor sesini duyar duymaz yarışı başlatırsan araba ilk virajda durur.',
        en: 'The emulator is the motorized piece in the LEGO set; KVM is the battery box. Without the battery box the motor still looks "attached", but you have to push the wheel by hand. Docker is putting the motor inside a transparent box: unless you run a cable into the box (--device /dev/kvm), the battery does not reach the motor even though it sits right there on the table. Second game: waiting for boot_completed is waiting for the car to shift into gear after the motor spins; start the race as soon as you hear the motor and the car stops at the first corner.',
      },
    },
    kvmDiagnosisFilm,
    kvmDecisionSteps,
    kvmOrderChallenge,
    kvmPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Pipeline\'da emülatör hiç açılmıyor. Agent\'ta `ls -l /dev/kvm` "No such file" diyor ve vmx/svm sayısı 0. En doğru sonraki adım hangisi?',
        en: 'In the pipeline the emulator never boots. On the agent, `ls -l /dev/kvm` says "No such file" and the vmx/svm count is 0. What is the most correct next step?',
      },
      options: [
        { id: 'a', text: { tr: 'Bu agent\'ta emülatörü bırakıp KVM\'li bir self-hosted agent ya da bulut cihaz seçmek', en: 'Give up the emulator on this agent and choose a self-hosted agent with KVM or a cloud device' } },
        { id: 'b', text: { tr: 'Maestro flow\'larına daha uzun timeout eklemek', en: 'Add longer timeouts to the Maestro flows' } },
        { id: 'c', text: { tr: 'Maestro\'yu yeniden kurmak', en: 'Reinstall Maestro' } },
        { id: 'd', text: { tr: 'kvm grubuna kullanıcı eklemek', en: 'Add the user to the kvm group' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Aygıt dosyası yok ve işlemci bayrağı görünmüyor: makine sanallaştırmayı dışarı açmıyor. Grup eklemek ancak aygıt varken izin sorununu çözer; timeout eklemek altyapı sorununu flow\'lara taşır.',
        en: 'There is no device file and the CPU flag is not visible: the machine does not expose virtualization. Adding a group only fixes a permission problem when the device exists; adding timeouts moves an infrastructure problem into the flows.',
      },
      retryQuestion: {
        question: {
          tr: 'Makinede /dev/kvm var ama konteynerin içinden bakınca yok. Neden?',
          en: 'The host has /dev/kvm, but looking from inside the container it does not. Why?',
        },
        options: [
          { id: 'a', text: { tr: 'Konteyner --device /dev/kvm ile başlatılmamış', en: 'The container was not started with --device /dev/kvm' } },
          { id: 'b', text: { tr: 'Docker KVM desteklemez', en: 'Docker does not support KVM' } },
          { id: 'c', text: { tr: 'Maestro konteynerde çalışmaz', en: 'Maestro does not work in a container' } },
          { id: 'd', text: { tr: 'Emülatör yanlış API seviyesinde', en: 'The emulator is on the wrong API level' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Konteynerin ayrı bir aygıt görünümü vardır; makinedeki aygıt ona açıkça verilmelidir. Ölçümü her zaman emülatörün koştuğu yerden yap.',
          en: 'A container has its own view of devices; the host device must be passed to it explicitly. Always measure from where the emulator actually runs.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: '`adb wait-for-device` döndükten hemen sonra başlatılan Maestro\'nun ilk komutu ara sıra kırmızı oluyor. Kök neden ne olabilir?',
        en: 'Maestro started right after `adb wait-for-device` returns sometimes goes red on its first command. What could the root cause be?',
      },
      options: [
        { id: 'a', text: { tr: 'adb cihazı gördü ama Android açılışı henüz bitmedi; sys.boot_completed beklenmemiş', en: 'adb saw the device but the Android boot had not finished; sys.boot_completed was not awaited' } },
        { id: 'b', text: { tr: 'Maestro adb kullanmaz', en: 'Maestro does not use adb' } },
        { id: 'c', text: { tr: 'Uygulama iOS için derlenmiş', en: 'The app was built for iOS' } },
        { id: 'd', text: { tr: 'JUnit raporu yazılamadı', en: 'The JUnit report could not be written' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'wait-for-device yalnızca adb bağlantısını bekler. Sistem açılışı devam ederken başlayan bir test, bazen hazır, bazen hazır olmayan bir cihazla karşılaşır; bu da tipik bir "ara sıra kırmızı" belirtisidir.',
        en: 'wait-for-device only waits for the adb connection. A test that starts while the system is still booting meets a device that is sometimes ready and sometimes not; that is a typical "sometimes red" symptom.',
      },
      retryQuestion: {
        question: {
          tr: 'Açılış bekleme döngüsü neden timeout ile sarılmalıdır?',
          en: 'Why should the boot wait loop be wrapped with timeout?',
        },
        options: [
          { id: 'a', text: { tr: 'Cihaz hiç açılmazsa pipeline sonsuza kadar asılı kalmasın, anlaşılır biçimde kırmızı olsun diye', en: 'So that if the device never boots, the pipeline does not hang forever but goes red clearly' } },
          { id: 'b', text: { tr: 'Açılışı hızlandırmak için', en: 'To speed up the boot' } },
          { id: 'c', text: { tr: 'Maestro bunu zorunlu tuttuğu için', en: 'Because Maestro requires it' } },
          { id: 'd', text: { tr: 'KVM\'i etkinleştirmek için', en: 'To enable KVM' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Tavansız bir bekleme, açılmayan bir cihazda pipeline\'ı kendi zaman aşımına kadar kilitler ve hatanın nedeni loglarda görünmez. timeout, sorunu doğru adımda ve doğru mesajla kırmızıya çevirir.',
          en: 'A wait without a ceiling locks the pipeline until its own timeout on a device that never boots, and the cause of the failure does not show in the logs. timeout turns the problem red at the right step with the right message.',
        },
      },
    },
  ],
}

const emulatorFeynman = {
  sectionIndex: 10,
  promptTr: 'Bir Android emülatörünün CI agent\'ında neden yavaş ya da hiç açılmayabileceğini, KVM\'in nasıl ölçüldüğünü ve Maestro\'nun ne zaman başlatılması gerektiğini anlat.',
  promptEn: 'Explain why an Android emulator might be slow or never boot on a CI agent, how KVM is measured, and when Maestro should be started.',
  keywords: [['kvm', '/dev/kvm', 'sanallaştırma', 'sanallastirma', 'virtualization'], ['ölç', 'olc', 'measure', 'accel-check', 'kvm-ok'], ['docker', '--device', 'konteyner', 'container'], ['boot_completed', 'açılış', 'acilis', 'boot'], ['self-hosted', 'bulut', 'cloud']],
  minScore: 3,
  modelAnswerTr: "x86_64 Android emülatörü Linux'ta işlemcinin sanallaştırma desteğini KVM üzerinden kullanır; CI agent'ı kendisi bir sanal makineyse bu destek ancak iç içe sanallaştırma açıksa görünür. Yoksa her şey yazılımla taklit edilir ve açılış dakikalar sürer. Tahmin yerine ölçerim: ls -l /dev/kvm, vmx/svm sayısı ve emulator -accel-check. Docker'da aygıtı --device /dev/kvm ile vermem ve ölçümü konteynerin içinden yapmam gerekir. KVM yoksa self-hosted bir agent ya da bulut cihaz seçerim. Maestro'yu adb cihazı gördüğünde değil, sys.boot_completed 1 olduğunda başlatırım ve bekleme döngüsünü timeout ile sararım.",
  modelAnswerEn: 'An x86_64 Android emulator on Linux uses the CPU\'s virtualization support through KVM; if the CI agent is itself a virtual machine, that support is visible only if nested virtualization is enabled. Otherwise everything is imitated in software and boot takes minutes. I measure instead of guessing: ls -l /dev/kvm, the vmx/svm count, and emulator -accel-check. In Docker I must pass the device with --device /dev/kvm and measure from inside the container. If there is no KVM, I choose a self-hosted agent or a cloud device. I start Maestro not when adb sees the device but when sys.boot_completed is 1, and I wrap the wait loop with timeout.',
}

// ═══════════════════════════════════════════════════════════════════════════
// ☁️ 8 — BrowserStack'te Maestro
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: üç istek, bir build ──────────────────────────────────────────────
const browserstackFlowFilm = {
  type: 'video-scene',
  id: 'maestro-browserstack-three-calls-film',
  title: {
    tr: '🎬 Üç İstek, Bir Build: Flow\'lar Gerçek Cihaza Nasıl Gider?',
    en: '🎬 Three Requests, One Build: How Do Flows Reach a Real Device?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'ci',    emoji: '🚀', label: { tr: 'Gece pipeline\'ı',     en: 'Nightly pipeline' },   color: '#0ea5e9' },
    { id: 'apk',   emoji: '📦', label: { tr: 'uygulama.apk',         en: 'app.apk' },            color: '#22c55e' },
    { id: 'zip',   emoji: '🗜️', label: { tr: 'flows.zip',            en: 'flows.zip' },          color: '#8b5cf6' },
    { id: 'bs',    emoji: '☁️', label: { tr: 'BrowserStack',         en: 'BrowserStack' },       color: '#f59e0b' },
    { id: 'dev1',  emoji: '📱', label: { tr: 'Pixel',                en: 'Pixel' },              color: '#64748b' },
    { id: 'dev2',  emoji: '📱', label: { tr: 'Galaxy',               en: 'Galaxy' },             color: '#64748b' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Gece koşumu emülatör yerine gerçek cihaz istiyor. Pipeline\'ın elinde iki dosya var: derlenmiş uygulama ve flow klasörü. Kimlik bilgileri ise pipeline\'ın gizli değişkenlerinde; hiçbir dosyada yazılı değil.',
        en: 'The nightly run wants real devices instead of an emulator. The pipeline has two files: the built app and the flows folder. The credentials are in the pipeline\'s secret variables; they are not written in any file.',
      },
      positions: {
        ci: { x: 50, y: 30, scale: 1.2, pulse: true },
        apk: { x: 32, y: 72, scale: 0.9 },
        zip: { x: 68, y: 72, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'İstek 1: uygulama yüklenir ve karşılığında bir bs:// adresi döner. Bu adres sonraki istekte uygulamanın kimliğidir.',
        en: 'Request 1: the app is uploaded and a bs:// address comes back. That address is the app\'s identity in the next request.',
      },
      code: {
        tr: `POST /app-automate/maestro/v2/app  →  "app_url": "bs://..."`,
        en: `POST /app-automate/maestro/v2/app  →  "app_url": "bs://..."`,
      },
      positions: {
        apk: { x: 25, y: 50, scale: 1.2, pulse: true },
        bs: { x: 72, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'apk', to: 'bs', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'İstek 2: flow\'lar zip olarak yüklenir. Zip\'in içinde TEK bir üst klasör olmalıdır; flow\'lar zip\'in köküne dağılmışsa yükleme reddedilir ya da flow\'lar bulunamaz.',
        en: 'Request 2: the flows are uploaded as a zip. The zip must contain a SINGLE parent folder; if the flows are scattered at the zip\'s root, the upload is rejected or the flows are not found.',
      },
      code: {
        tr: `POST /app-automate/maestro/v2/test-suite  →  "test_suite_url": "bs://..."`,
        en: `POST /app-automate/maestro/v2/test-suite  →  "test_suite_url": "bs://..."`,
      },
      positions: {
        zip: { x: 25, y: 50, scale: 1.2, pulse: true },
        bs: { x: 72, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'zip', to: 'bs', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'İstek 3: build başlatılır. Gövde iki bs:// adresini, cihaz listesini ve hangi flow\'ların koşacağını (execute) taşır. Karşılığında bir build_id döner.',
        en: 'Request 3: the build is started. The body carries the two bs:// addresses, the device list, and which flows to run (execute). A build_id comes back.',
      },
      code: {
        tr: `POST /app-automate/maestro/v2/android/build  →  "build_id": "..."`,
        en: `POST /app-automate/maestro/v2/android/build  →  "build_id": "..."`,
      },
      positions: {
        bs: { x: 30, y: 50, scale: 1.2, pulse: true },
        dev1: { x: 70, y: 30, scale: 1.0 },
        dev2: { x: 70, y: 72, scale: 1.0 },
      },
      beams: [{ from: 'bs', to: 'dev1', color: '#f59e0b' }, { from: 'bs', to: 'dev2', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Build başlatma isteği sonucu beklemez; hemen döner. Pipeline build_id ile durumu aralıklarla sorgular, build bittiğinde sonucu okur ve kırmızıysa kendini kırmızıya çevirir. Sorgulamayan bir pipeline, cihazlar daha çalışırken yeşil biter.',
        en: 'The build start request does not wait for the result; it returns immediately. The pipeline polls the status with build_id at intervals, reads the result when the build finishes, and turns itself red if it is red. A pipeline that does not poll finishes green while the devices are still running.',
      },
      code: {
        tr: `GET /app-automate/maestro/v2/builds/{build_id}`,
        en: `GET /app-automate/maestro/v2/builds/{build_id}`,
      },
      positions: {
        ci: { x: 28, y: 50, scale: 1.2, pulse: true },
        bs: { x: 72, y: 50, scale: 1.0 },
      },
      beams: [{ from: 'ci', to: 'bs', color: '#0ea5e9' }],
    },
  ],
}

// ─── step-animation: build durumunu sorgulama döngüsü ───────────────────────
const pollingSteps = {
  type: 'step-animation',
  id: 'maestro-browserstack-polling-steps',
  title: {
    tr: 'Adım Adım: Build Bitene Kadar Sorgulamak',
    en: 'Step by Step: Polling Until the Build Finishes',
  },
  steps: [
    { id: 1, icon: '🆔', label: { tr: 'build_id sakla', en: 'Keep the build_id' }, detail: { tr: 'Build başlatma cevabındaki build_id\'yi bir değişkende tut; boşsa istek başarısız olmuştur, hemen dur.', en: 'Keep the build_id from the build start response in a variable; if it is empty, the request failed, so stop right away.' } },
    { id: 2, icon: '🔁', label: { tr: 'Aralıklı sorgula', en: 'Poll at intervals' }, detail: { tr: 'Birkaç saniyede bir build durumunu iste. Çok sık sorgulamak gereksiz istek, çok seyrek sorgulamak gecikmiş sonuç demektir.', en: 'Request the build status every few seconds. Polling too often is wasted requests; too rarely means a delayed result.' } },
    { id: 3, icon: '⏳', label: { tr: 'Süre tavanı koy', en: 'Set a time ceiling' }, detail: { tr: 'Cihaz kuyruğu uzayabilir. Toplam bekleme için bir tavan belirle; aşılırsa build\'in adresini loglayıp kırmızı bitir.', en: 'The device queue can grow long. Set a ceiling for the total wait; if exceeded, log the build\'s address and end red.' } },
    { id: 4, icon: '📊', label: { tr: 'Sonucu yorumla', en: 'Interpret the result' }, detail: { tr: 'Durum değeri bittiğini gösterince cevaptaki oturum ve testcase sayılarını oku; başarısız sayısı sıfır değilse pipeline adımı kırmızı olmalı.', en: 'When the status shows it is done, read the session and testcase counts in the response; if the failed count is not zero, the pipeline step must be red.' } },
    { id: 5, icon: '🔗', label: { tr: 'Kanıta bağlan', en: 'Link to the evidence' }, detail: { tr: 'Video ve loglar BrowserStack panosundadır. Build adresini pipeline özetine yaz ki kırmızıya bakan kişi tek tıkla kanıta ulaşsın.', en: 'Videos and logs are on the BrowserStack dashboard. Write the build address into the pipeline summary so whoever looks at the red reaches the evidence in one click.' } },
  ],
}

// ─── challenge (order-sort): üç isteği sırala ───────────────────────────────
const browserstackOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-browserstack-call-order',
  question: {
    tr: 'BrowserStack\'te bir Maestro koşumunun API adımlarını sırala.',
    en: 'Order the API steps of a Maestro run on BrowserStack.',
  },
  items: [
    { id: '1', text: { tr: 'Uygulamayı yükle → app_url', en: 'Upload the app → app_url' }, order: 1 },
    { id: '2', text: { tr: 'Flow zip\'ini yükle → test_suite_url', en: 'Upload the flows zip → test_suite_url' }, order: 2 },
    { id: '3', text: { tr: 'Build\'i başlat → build_id', en: 'Start the build → build_id' }, order: 3 },
    { id: '4', text: { tr: 'build_id ile durumu sorgula', en: 'Poll the status with build_id' }, order: 4 },
    { id: '5', text: { tr: 'Başarısız varsa pipeline\'ı kırmızı bitir', en: 'If anything failed, end the pipeline red' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: build gövdesini tamamla ───────────────────────────────
const browserstackPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-browserstack',
  id: 'maestro-browserstack-build-body-practice',
  label: {
    tr: 'Kendin Dene: Build İsteğinin Gövdesini Tamamla',
    en: 'Try It Yourself: Complete the Build Request Body',
  },
  language: 'bash',
  task: {
    tr: 'İlk TODO\'ya, iki Android cihazı listeleyen devices satırını yaz. İkinci TODO\'ya, zip\'in içindeki kritik-akislar klasörünü koşturan execute satırını yaz. Kimlik bilgileri ortam değişkenlerinden okunuyor; onları değiştirme.',
    en: 'In the first TODO, write the devices line listing two Android devices. In the second TODO, write the execute line that runs the critical-flows folder inside the zip. The credentials are read from environment variables; do not change them.',
  },
  explanation: {
    tr: 'Gerçek bir hesap yok; amaç build isteğinin gövdesini doğru anahtarlarla kurmak. execute\'u açıkça vermek önemlidir: dokümanın farklı sayfaları, execute verilmediğinde neyin koşacağını farklı anlatıyor.',
    en: 'There is no real account; the goal is to build the request body with the right keys. Giving execute explicitly matters: different pages of the docs describe differently what runs when execute is not given.',
  },
  code: {
    tr: `# Kimlik bilgileri pipeline'ın gizli değişkenlerinden gelir
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    "devices": ["Google Pixel 8-14.0", "Samsung Galaxy S23-13.0"],
    "execute": ["kritik-akislar"],
    "project": "magaza-mobil"
  }'`,
    en: `# The credentials come from the pipeline's secret variables
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    "devices": ["Google Pixel 8-14.0", "Samsung Galaxy S23-13.0"],
    "execute": ["critical-flows"],
    "project": "shop-mobile"
  }'`,
  },
  starterCode: {
    tr: `# Kimlik bilgileri pipeline'ın gizli değişkenlerinden gelir
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    TODO
    TODO
    "project": "magaza-mobil"
  }'`,
    en: `# The credentials come from the pipeline's secret variables
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    TODO
    TODO
    "project": "shop-mobile"
  }'`,
  },
  solutionCode: {
    tr: `# Kimlik bilgileri pipeline'ın gizli değişkenlerinden gelir
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    "devices": ["Google Pixel 8-14.0", "Samsung Galaxy S23-13.0"],
    "execute": ["kritik-akislar"],
    "project": "magaza-mobil"
  }'`,
    en: `# The credentials come from the pipeline's secret variables
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{
    "app": "'"$APP_URL"'",
    "testSuite": "'"$TEST_SUITE_URL"'",
    "devices": ["Google Pixel 8-14.0", "Samsung Galaxy S23-13.0"],
    "execute": ["critical-flows"],
    "project": "shop-mobile"
  }'`,
  },
  expected: {
    tr: 'İstek iki cihazda yalnızca kritik-akislar klasörünü koşturan bir build başlatır ve cevapta build_id döner. Cihaz adları örnektir; gerçek liste hesabının cihaz listesinden alınır.',
    en: 'The request starts a build that runs only the critical-flows folder on two devices, and build_id comes back in the response. The device names are examples; the real list comes from your account\'s device list.',
  },
  hints: [
    { tr: 'Her iki satır da JSON dizisi alır; diziden sonra virgül koymayı unutma, çünkü ardından project satırı geliyor.', en: 'Both lines take a JSON array; do not forget the comma after the array, because the project line follows.' },
    { tr: 'Cihaz değeri "Cihaz Adı-Sürüm" biçiminde tek bir dizedir; adı ve sürümü ayrı anahtarlara bölme.', en: 'A device value is a single string in the "Device Name-Version" form; do not split the name and version into separate keys.' },
    { tr: 'Koşulacak klasör adı, zip\'in içindeki tek üst klasörün altında duran klasörün adıdır; zip dosyasının kendi adı değildir.', en: 'The folder name to run is the name of the folder under the single parent folder inside the zip; it is not the name of the zip file itself.' },
  ],
  xpReward: 12,
}

const browserstackSection = {
  title: { tr: '☁️ BrowserStack\'te Maestro', en: '☁️ Maestro on BrowserStack' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🏨',
      content: {
        tr: "Bulut cihaz çiftliği, bir otelin oda servisine benzer: mutfağın, şefin ve malzemenin sahibi sen değilsin; sipariş fişini (build isteği) doğru doldurursun, yemek odana gelir. Fişte oda numarası (app_url), menüden seçimler (execute) ve kaç kişilik olduğu (cihaz listesi) yazmalıdır; eksik fiş ya yanlış yemek ya da hiç yemek demektir. Peki elimizde zaten çalışan bir emülatör varken neden gerçek cihaz için para ve kota harcayalım? Çünkü emülatör bir cihaz modelidir, gerçek cihaz değil: üreticinin özelleştirdiği arayüz, gerçek bellek baskısı, farklı ekran oranları ve iOS gerçek cihazı emülatörde yoktur. Java tarafından bilinen karşılığı Selenium Grid'dir: testi yerelde bir tarayıcıda yazar, Grid'e RemoteWebDriver ile gönderip birçok tarayıcıda koşarsın. Burada da flow aynı kalır, değişen yalnızca nerede koştuğudur. QA bağlamındaki asıl risk ise sessiz başarıdır: build isteği sonucu beklemeden döndüğü için, durumu sorgulamayan bir pipeline cihazlar daha çalışırken yeşil biter ve gece regression'ı hiç koşmamış gibi bir güven verir.",
        en: 'A cloud device farm is like a hotel\'s room service: you do not own the kitchen, the chef, or the ingredients; you fill in the order slip (the build request) correctly and the food comes to your room. The slip must carry the room number (app_url), the menu choices (execute), and how many people it is for (the device list); an incomplete slip means either the wrong food or no food at all. So when we already have a working emulator, why spend money and quota on real devices? Because an emulator is a model of a device, not a real device: the manufacturer\'s customized UI, real memory pressure, different screen ratios, and a real iOS device do not exist in an emulator. The familiar Java parallel is Selenium Grid: you write the test locally in one browser, send it to the Grid with RemoteWebDriver, and run it on many browsers. Here too the flow stays the same; only where it runs changes. The real QA risk is silent success: because the build request returns without waiting for the result, a pipeline that does not poll the status finishes green while the devices are still running, giving the confidence of a nightly regression that never actually ran.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🔑 Kimlik ve Temel Adres', en: '🔑 Credentials and the Base Address' },
    },
    {
      type: 'text',
      content: {
        tr: "Tüm istekler `https://api-cloud.browserstack.com` adresine, kullanıcı adı ve erişim anahtarıyla temel kimlik doğrulamasıyla (curl'de `-u \"KULLANICI:ANAHTAR\"`) gider. Bu iki değer hiçbir dosyaya yazılmaz: yerelde ortam değişkeninde, pipeline'da gizli bir değişken grubunda durur. Anahtarı repoya bir kez commit etmek, geçmişten silinse bile ifşa olmuş sayılması için yeterlidir; yapılacak iş anahtarı yenilemektir.",
        en: 'All requests go to `https://api-cloud.browserstack.com` with basic authentication using the username and access key (in curl, `-u "USERNAME:KEY"`). These two values are not written into any file: locally they live in environment variables, in the pipeline in a secret variable group. Committing the key to the repo once is enough for it to count as exposed even if it is removed from history; the job then is to rotate the key.',
      },
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'İstek 1 ve 2: uygulamayı ve flow\'ları yüklemek', en: 'Requests 1 and 2: uploading the app and the flows' },
      code: {
        tr: `# Zip'in içinde TEK bir üst klasör olmalı: flows/ klasörünü klasör olarak sıkıştır
zip -r flows.zip flows/

# 1) Uygulamayı yükle; cevaptaki app_url sonraki istekte kullanılır
APP_URL=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/app" \\
  -F "file=@uygulama.apk" -F "custom_id=magaza-gece" | jq -r '.app_url')

# 2) Flow'ları yükle; cevaptaki test_suite_url sonraki istekte kullanılır
TEST_SUITE_URL=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/test-suite" \\
  -F "file=@flows.zip" | jq -r '.test_suite_url')

# Boş değer, isteğin başarısız olduğu anlamına gelir: erken dur
[ -n "$APP_URL" ] && [ "$APP_URL" != "null" ] || { echo "Uygulama yüklenemedi"; exit 1; }`,
        en: `# The zip must contain a SINGLE parent folder: compress flows/ as a folder
zip -r flows.zip flows/

# 1) Upload the app; app_url from the response is used in the next request
APP_URL=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/app" \\
  -F "file=@app.apk" -F "custom_id=shop-nightly" | jq -r '.app_url')

# 2) Upload the flows; test_suite_url from the response is used in the next request
TEST_SUITE_URL=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/test-suite" \\
  -F "file=@flows.zip" | jq -r '.test_suite_url')

# An empty value means the request failed: stop early
[ -n "$APP_URL" ] && [ "$APP_URL" != "null" ] || { echo "App upload failed"; exit 1; }`,
      },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Build gövdesi anahtarı', en: 'Build body key' },
        { tr: 'Ne taşır', en: 'What it carries' },
      ],
      rows: [
        ['app / testSuite', { tr: 'Yüklemelerden dönen iki bs:// adresi', en: 'The two bs:// addresses returned by the uploads' }],
        ['devices', { tr: '"Cihaz Adı-Sürüm" biçiminde cihaz listesi', en: 'A device list in the "Device Name-Version" form' }],
        ['execute', { tr: 'Zip içinde koşulacak flow/klasör listesi; her zaman açıkça ver', en: 'The list of flows/folders to run inside the zip; always give it explicitly' }],
        ['tags', { tr: 'includeTags / excludeTags: workspace\'teki tag mantığının bulut karşılığı', en: 'includeTags / excludeTags: the cloud counterpart of the workspace tag logic' }],
        ['setEnvVariables', { tr: 'Flow\'lara verilecek değişkenler (yereldeki -e\'nin karşılığı)', en: 'Variables passed to the flows (the counterpart of -e locally)' }],
        ['shards', { tr: 'numberOfShards ile flow\'ları cihazlara bölme', en: 'Splitting flows across devices with numberOfShards' }],
        ['project', { tr: 'Panoda build\'leri gruplayan proje adı', en: 'A project name that groups builds on the dashboard' }],
      ],
    },
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'İstek 3 ve sorgulama: build\'i başlat, bitene kadar bekle', en: 'Request 3 and polling: start the build, wait until it finishes' },
      code: {
        tr: `BUILD_ID=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{"app":"'"$APP_URL"'","testSuite":"'"$TEST_SUITE_URL"'",
       "devices":["Google Pixel 8-14.0"],"execute":["kritik-akislar"],
       "tags":{"includeTags":["regression"],"excludeTags":["wip"]}}' \\
  | jq -r '.build_id')

# Durumu 15 sn'de bir sor, en fazla 60 dakika bekle
for i in $(seq 1 240); do
  DURUM=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
    "https://api-cloud.browserstack.com/app-automate/maestro/v2/builds/$BUILD_ID" \\
    | jq -r '.status')
  echo "Build durumu: $DURUM"
  # Hesabının döndürdüğü bitiş değerlerini bir kez gözle doğrula ve buraya yaz
  case "$DURUM" in running|queued) sleep 15 ;; *) break ;; esac
done`,
        en: `BUILD_ID=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
  -X POST "https://api-cloud.browserstack.com/app-automate/maestro/v2/android/build" \\
  -H "Content-Type: application/json" \\
  -d '{"app":"'"$APP_URL"'","testSuite":"'"$TEST_SUITE_URL"'",
       "devices":["Google Pixel 8-14.0"],"execute":["critical-flows"],
       "tags":{"includeTags":["regression"],"excludeTags":["wip"]}}' \\
  | jq -r '.build_id')

# Ask for the status every 15 s, wait at most 60 minutes
for i in $(seq 1 240); do
  STATUS=$(curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \\
    "https://api-cloud.browserstack.com/app-automate/maestro/v2/builds/$BUILD_ID" \\
    | jq -r '.status')
  echo "Build status: $STATUS"
  # Verify once by eye the end values your account returns, and write them here
  case "$STATUS" in running|queued) sleep 15 ;; *) break ;; esac
done`,
      },
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '⚠️',
      title: { tr: 'Dokümanın Kendi İçinde Çeliştiği İki Yer', en: 'Two Places Where the Docs Contradict Themselves' },
      content: {
        tr: 'Birincisi: execute verilmediğinde neyin koşacağı farklı sayfalarda farklı anlatılıyor (bir yerde ana flow dosyası, başka yerde kökteki tüm flow\'lar). Bu yüzden execute\'u her zaman açıkça ver; davranışı tahmine bırakma. İkincisi: build durumunun alabileceği değerler sayfalar arasında tutarlı yazılmamış. Sorgulama döngüsünün bitiş koşulunu yazmadan önce kendi hesabında küçük bir build başlat, cevabı jq ile yazdır ve gördüğün değerleri döngüye koy. iOS için adres /v2/ios/build\'tir ve doküman gerçek iOS cihazlarını iOS 15 ve üstü için destekler.',
        en: 'First: what runs when execute is not given is described differently on different pages (in one place the main flow file, in another all flows at the root). So always give execute explicitly; do not leave the behavior to a guess. Second: the values the build status can take are not written consistently across pages. Before writing the end condition of the polling loop, start a small build on your own account, print the response with jq, and put the values you see into the loop. For iOS the address is /v2/ios/build, and the docs support real iOS devices on iOS 15 and above.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Postayla Gönderilen Set', en: 'Think in LEGO: A Set Sent by Mail' },
      content: {
        tr: 'Flow zip\'i, arkadaşına postayla gönderdiğin bir LEGO setidir. Kutunun içinde tek bir torba (tek üst klasör) varsa arkadaşın her şeyi bulur; parçaları kutunun dibine serbest dökersen kayıplar başlar. Talimat kâğıdı (execute) "önce şu modeli kur" demezse arkadaşın kutudan rastgele bir model seçer. İkinci oyun: kargo takip numarası build_id\'dir; paketi gönderdin diye teslim edildiğini varsayarsan, kargo yolda kaldığında bunu hiç öğrenmezsin. Takip numarasıyla durumu sormak, gece koşumunun gerçekten koştuğunu bilmenin tek yoludur.',
        en: 'The flows zip is a LEGO set you mail to a friend. If there is a single bag (a single parent folder) inside the box, your friend finds everything; pour the pieces loose into the bottom of the box and losses begin. If the instruction sheet (execute) does not say "build this model first", your friend picks a random model from the box. Second game: the tracking number is the build_id; if you assume the package was delivered just because you sent it, you never learn when it gets stuck on the way. Asking for the status with the tracking number is the only way to know the nightly run really ran.',
      },
    },
    browserstackFlowFilm,
    pollingSteps,
    browserstackOrderChallenge,
    browserstackPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Gece pipeline\'ı BrowserStack build isteğini gönderdikten hemen sonra yeşil bitiyor; ertesi sabah panoda kırmızı oturumlar görünüyor. Kök neden nedir?',
        en: 'The nightly pipeline finishes green right after sending the BrowserStack build request; the next morning red sessions show up on the dashboard. What is the root cause?',
      },
      options: [
        { id: 'a', text: { tr: 'Build isteği sonucu beklemeden döner; pipeline build_id ile durumu sorgulamamış', en: 'The build request returns without waiting for the result; the pipeline did not poll the status with build_id' } },
        { id: 'b', text: { tr: 'BrowserStack sonuçları gecikmeli yazar, yapılacak bir şey yok', en: 'BrowserStack writes results late; nothing can be done' } },
        { id: 'c', text: { tr: 'Flow\'lar yanlış tag\'lenmiş', en: 'The flows are tagged wrong' } },
        { id: 'd', text: { tr: 'Zip birden fazla klasör içeriyor', en: 'The zip contains more than one folder' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Build başlatma isteği bir build_id döndürür, sonucu değil. Pipeline adımı, durum bitişi gösterene kadar sorgulamalı ve başarısız sayısı sıfırdan büyükse kırmızı bitmelidir.',
        en: 'The build start request returns a build_id, not the result. The pipeline step must poll until the status shows completion and end red if the failed count is above zero.',
      },
      retryQuestion: {
        question: {
          tr: 'BrowserStack erişim anahtarı nerede durmalıdır?',
          en: 'Where should the BrowserStack access key live?',
        },
        options: [
          { id: 'a', text: { tr: 'Pipeline\'ın gizli değişken grubunda; betik onu ortam değişkeninden okur', en: 'In the pipeline\'s secret variable group; the script reads it from an environment variable' } },
          { id: 'b', text: { tr: 'Flow\'ların başlığındaki env\'de', en: 'In env in the flows\' header' } },
          { id: 'c', text: { tr: 'azure-pipelines.yml dosyasında açık metin olarak', en: 'As plain text in azure-pipelines.yml' } },
          { id: 'd', text: { tr: 'README dosyasında', en: 'In the README file' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Repoya giren her dosya geçmişte kalır. Anahtar yalnızca koşum anında, gizli değişkenden gelir; yanlışlıkla commit edilirse silmek yetmez, anahtar yenilenir.',
          en: 'Every file that enters the repo stays in history. The key arrives only at run time from a secret variable; if it is committed by mistake, deleting it is not enough; the key is rotated.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'flows.zip yüklendi ama build "flow bulunamadı" benzeri bir hatayla bitti. Zip, flow dosyaları doğrudan köke gelecek şekilde oluşturulmuş. Ne düzeltilmeli?',
        en: 'flows.zip was uploaded, but the build ended with a "flow not found" style error. The zip was created with the flow files directly at its root. What should be fixed?',
      },
      options: [
        { id: 'a', text: { tr: 'Zip\'i tek bir üst klasör içerecek şekilde (zip -r flows.zip flows/) yeniden oluşturup execute\'u o yapıya göre vermek', en: 'Recreate the zip so it contains a single parent folder (zip -r flows.zip flows/) and give execute according to that structure' } },
        { id: 'b', text: { tr: 'Uygulamayı yeniden yüklemek', en: 'Upload the app again' } },
        { id: 'c', text: { tr: 'Daha fazla cihaz eklemek', en: 'Add more devices' } },
        { id: 'd', text: { tr: 'Sorgulama aralığını kısaltmak', en: 'Shorten the polling interval' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Doküman zip\'in tek bir üst klasör içermesini ister. Dosyaları köke dökmek bu yapıyı bozar; execute değerleri de bu üst klasörün altındaki yollarla eşleşmelidir.',
        en: 'The docs require the zip to contain a single parent folder. Dumping the files at the root breaks that structure; the execute values must also match paths under that parent folder.',
      },
      retryQuestion: {
        question: {
          tr: 'Build isteğinde execute anahtarını her zaman açıkça vermenin nedeni nedir?',
          en: 'Why should the execute key always be given explicitly in the build request?',
        },
        options: [
          { id: 'a', text: { tr: 'Doküman, execute verilmediğinde neyin koşacağını farklı sayfalarda farklı anlatıyor; açıkça vermek davranışı tahminden çıkarır', en: 'The docs describe differently on different pages what runs without execute; giving it explicitly removes the guesswork' } },
          { id: 'b', text: { tr: 'execute olmadan istek reddedilir', en: 'The request is rejected without execute' } },
          { id: 'c', text: { tr: 'execute cihaz sayısını belirler', en: 'execute decides the number of devices' } },
          { id: 'd', text: { tr: 'execute kimlik doğrulama için gereklidir', en: 'execute is needed for authentication' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Belirsiz bir varsayılana dayanan pipeline, sağlayıcı davranışı değiştirdiğinde sessizce farklı flow\'ları koşmaya başlar. Açık execute listesi, neyin koşacağını koda yazar.',
          en: 'A pipeline relying on an ambiguous default silently starts running different flows when the provider changes behavior. An explicit execute list writes into code what will run.',
        },
      },
    },
  ],
}

const browserstackFeynman = {
  sectionIndex: 11,
  promptTr: 'Maestro flow\'larının BrowserStack\'te nasıl koşturulduğunu üç istek üzerinden, kimlik bilgilerinin nerede durduğunu ve pipeline\'ın neden build durumunu sorgulaması gerektiğini anlat.',
  promptEn: 'Explain how Maestro flows are run on BrowserStack through the three requests, where the credentials live, and why the pipeline must poll the build status.',
  keywords: [['app_url', 'uygulama', 'app'], ['zip', 'test_suite', 'klasör', 'klasor', 'folder'], ['build_id', 'build'], ['sorgula', 'poll', 'durum', 'status'], ['gizli', 'secret', 'ortam değişkeni', 'environment variable', 'anahtar', 'key']],
  minScore: 3,
  modelAnswerTr: "Üç istek var: önce uygulamayı yükleyip bir bs:// app_url alırım, sonra flow'ları tek üst klasörlü bir zip olarak yükleyip test_suite_url alırım, en son bu iki adres, cihaz listesi ve açık bir execute listesiyle build'i başlatıp build_id alırım. Kullanıcı adı ve erişim anahtarı hiçbir dosyada durmaz; pipeline'ın gizli değişken grubundan ortam değişkeni olarak gelir. Build isteği sonucu beklemeden döndüğü için pipeline build_id ile durumu aralıklarla sorgular, bir süre tavanı koyar ve başarısız sayısı sıfırdan büyükse kırmızı biter. Sorgulamazsa cihazlar daha çalışırken yeşil biter.",
  modelAnswerEn: 'There are three requests: first I upload the app and get a bs:// app_url, then I upload the flows as a zip with a single parent folder and get test_suite_url, and finally I start the build with those two addresses, the device list, and an explicit execute list, and get build_id. The username and access key live in no file; they come as environment variables from the pipeline\'s secret variable group. Because the build request returns without waiting for the result, the pipeline polls the status with build_id at intervals, sets a time ceiling, and ends red if the failed count is above zero. If it does not poll, it finishes green while the devices are still running.',
}

// ═══════════════════════════════════════════════════════════════════════════
// ☕ 9 — Java Reposunda Maestro: Adaptör
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: aynı test sınıfı, iki hedef ──────────────────────────────────────
const adapterSwitchFilm = {
  type: 'video-scene',
  id: 'maestro-adapter-switch-film',
  title: {
    tr: '🎬 Aynı Test Sınıfı, İki Hedef: MAESTRO_TARGET Değişince Ne Olur?',
    en: '🎬 The Same Test Class, Two Targets: What Happens When MAESTRO_TARGET Changes?',
  },
  xpReward: 14,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'test',    emoji: '🧪', label: { tr: 'MobilSmokeTest',          en: 'MobileSmokeTest' },          color: '#0ea5e9' },
    { id: 'factory', emoji: '🏭', label: { tr: 'MaestroRunnerFactory',    en: 'MaestroRunnerFactory' },     color: '#8b5cf6' },
    { id: 'local',   emoji: '💻', label: { tr: 'LocalMaestroRunner',      en: 'LocalMaestroRunner' },       color: '#22c55e' },
    { id: 'bs',      emoji: '☁️', label: { tr: 'BrowserStackMaestroRunner', en: 'BrowserStackMaestroRunner' }, color: '#f59e0b' },
    { id: 'xml',     emoji: '📄', label: { tr: 'JUnit XML → RunResult',   en: 'JUnit XML → RunResult' },    color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Test sınıfı tek bir şey ister: "bu flow klasörünü smoke tag\'iyle koştur, sonucu ver". Nerede koşacağını bilmez ve bilmek zorunda değildir.',
        en: 'The test class asks for one thing: "run this flows folder with the smoke tag and give me the result". It does not know where it will run, and it does not need to.',
      },
      positions: {
        test: { x: 50, y: 50, scale: 1.25, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Fabrika ortam değişkenine bakar. Merge sonrası pipeline\'da MAESTRO_TARGET=local yazıyor: fabrika LocalMaestroRunner döndürür.',
        en: 'The factory looks at the environment variable. In the post-merge pipeline it says MAESTRO_TARGET=local: the factory returns LocalMaestroRunner.',
      },
      positions: {
        test: { x: 18, y: 50, scale: 0.9 },
        factory: { x: 50, y: 50, scale: 1.2, pulse: true },
        local: { x: 82, y: 50, scale: 1.0 },
      },
      beams: [{ from: 'test', to: 'factory' }, { from: 'factory', to: 'local', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Lokal adaptör maestro CLI\'ını ProcessBuilder ile çağırır, --format junit ile XML yazdırır. Çıkış kodu sıfır değilse istisna FIRLATMAZ: bu, "bazı flow\'lar kırmızı" demektir ve cevap XML\'dedir.',
        en: 'The local adapter calls the maestro CLI with ProcessBuilder and has it write XML with --format junit. If the exit code is not zero it does NOT throw: that means "some flows are red", and the answer is in the XML.',
      },
      code: {
        tr: `new ProcessBuilder("maestro", "test", ..., "--format", "junit", "--output", xml)`,
        en: `new ProcessBuilder("maestro", "test", ..., "--format", "junit", "--output", xml)`,
      },
      positions: {
        local: { x: 30, y: 50, scale: 1.2, pulse: true },
        xml: { x: 72, y: 50, scale: 1.0 },
      },
      beams: [{ from: 'local', to: 'xml', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Gece pipeline\'ında aynı değişken browserstack diyor. Fabrika bu kez BrowserStack adaptörünü döndürür; o da yükler, build başlatır, sorgular ve sonucu AYNI RunResult biçimine çevirir.',
        en: 'In the nightly pipeline the same variable says browserstack. This time the factory returns the BrowserStack adapter; it uploads, starts the build, polls, and turns the result into the SAME RunResult shape.',
      },
      positions: {
        test: { x: 18, y: 50, scale: 0.9 },
        factory: { x: 50, y: 50, scale: 1.1 },
        bs: { x: 82, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'test', to: 'factory' }, { from: 'factory', to: 'bs', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Test sınıfında tek satır değişmedi. Üçüncü bir hedef (başka bir bulut sağlayıcı) eklemek de yeni bir sınıf ve fabrikada bir satırdır; mevcut iki adaptöre dokunulmaz.',
        en: 'Not a single line changed in the test class. Adding a third target (another cloud provider) is also a new class and one line in the factory; the existing two adapters are not touched.',
      },
      positions: {
        test: { x: 50, y: 26, scale: 1.1 },
        local: { x: 26, y: 72, scale: 1.0 },
        bs: { x: 74, y: 72, scale: 1.0 },
        xml: { x: 50, y: 72, scale: 1.1, pulse: true },
      },
      beams: [{ from: 'local', to: 'xml', color: '#22c55e' }, { from: 'bs', to: 'xml', color: '#f59e0b' }, { from: 'xml', to: 'test', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Son adım: JUnit 5\'in @TestFactory\'si RunResult\'taki her flow için ayrı bir DynamicTest üretir. Azure Tests sekmesinde 40 flow tek satır değil 40 satır görünür; hangi flow\'un kırmızı olduğu bir bakışta anlaşılır.',
        en: 'Last step: JUnit 5\'s @TestFactory produces a separate DynamicTest for every flow in RunResult. In the Azure Tests tab, 40 flows show up as 40 rows instead of one; which flow is red is clear at a glance.',
      },
      positions: {
        xml: { x: 30, y: 50, scale: 1.0 },
        test: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'xml', to: 'test', color: '#22c55e' }],
    },
  ],
}

// ─── step-animation: LocalMaestroRunner.run() içinde ne olur? ───────────────
const localRunnerSteps = {
  type: 'step-animation',
  id: 'maestro-adapter-local-run-steps',
  title: {
    tr: 'Adım Adım: LocalMaestroRunner.run() İçinde Ne Olur?',
    en: 'Step by Step: What Happens Inside LocalMaestroRunner.run()?',
  },
  steps: [
    { id: 1, icon: '🧾', label: { tr: 'Komut listesi', en: 'The command list' }, detail: { tr: 'maestro test, tag süzgeci, --format junit ve --output ayrı ayrı liste elemanı olarak kurulur; tek bir dize olarak değil.', en: 'maestro test, the tag filter, --format junit, and --output are built as separate list elements, not as a single string.' } },
    { id: 2, icon: '📝', label: { tr: 'Çıktıyı dosyaya yönlendir', en: 'Redirect output to a file' }, detail: { tr: 'Alt sürecin çıktısı okunmazsa işletim sisteminin tamponu dolar ve süreç kilitlenir. Çıktıyı bir log dosyasına yönlendirmek bunu önler ve kanıt da bırakır.', en: 'If the child process\'s output is not read, the OS buffer fills and the process locks up. Redirecting output to a log file prevents that and also leaves evidence.' } },
    { id: 3, icon: '⏳', label: { tr: 'Süre tavanıyla bekle', en: 'Wait with a time ceiling' }, detail: { tr: 'waitFor(süre) ile bekle; süre aşılırsa süreci sonlandır ve bunu "zaman aşımı" olarak raporla, "kırmızı flow" olarak değil.', en: 'Wait with waitFor(timeout); if exceeded, kill the process and report it as a "timeout", not as a "red flow".' } },
    { id: 4, icon: '🔢', label: { tr: 'Çıkış kodu ≠ istisna', en: 'Exit code ≠ exception' }, detail: { tr: 'Sıfır olmayan çıkış kodu kırmızı flow demektir; bu bir test sonucudur, altyapı hatası değil. Yalnızca XML hiç üretilmediyse istisna fırlatılır.', en: 'A non-zero exit code means red flows; that is a test result, not an infrastructure error. An exception is thrown only if no XML was produced at all.' } },
    { id: 5, icon: '📄', label: { tr: 'XML\'den RunResult', en: 'RunResult from the XML' }, detail: { tr: 'Her testcase bir FlowResult olur: ad, geçti mi, hata mesajı. Test sınıfı yalnızca bu nesneyi görür.', en: 'Every testcase becomes a FlowResult: name, passed or not, error message. The test class sees only this object.' } },
  ],
}

// ─── challenge (order-sort): çağrı zinciri ──────────────────────────────────
const adapterOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-adapter-call-order',
  question: {
    tr: 'Bir JUnit koşumunda çağrı zincirini baştan sona sırala.',
    en: 'Order the call chain in a JUnit run from start to end.',
  },
  items: [
    { id: '1', text: { tr: '@TestFactory metodu çağrılır', en: 'The @TestFactory method is called' }, order: 1 },
    { id: '2', text: { tr: 'Fabrika MAESTRO_TARGET\'a göre runner seçer', en: 'The factory picks a runner by MAESTRO_TARGET' }, order: 2 },
    { id: '3', text: { tr: 'Runner CLI\'ı ya da REST\'i çağırır', en: 'The runner calls the CLI or REST' }, order: 3 },
    { id: '4', text: { tr: 'JUnit XML RunResult\'a çevrilir', en: 'The JUnit XML is turned into RunResult' }, order: 4 },
    { id: '5', text: { tr: 'Her flow ayrı bir DynamicTest olur', en: 'Every flow becomes a separate DynamicTest' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: fabrika switch'ini tamamla ────────────────────────────
const adapterPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-java-adapter',
  id: 'maestro-adapter-factory-practice',
  label: {
    tr: 'Kendin Dene: Fabrikanın Hedef Seçimini Tamamla',
    en: 'Try It Yourself: Complete the Factory\'s Target Selection',
  },
  language: 'java',
  task: {
    tr: 'switch ifadesine iki dal ekle: "local" için LocalMaestroRunner, "browserstack" için ortam değişkenlerinden kullanıcı adı ve anahtarı okuyan BrowserStackMaestroRunner döndür. Bilinmeyen değer için var olan default dalı koru.',
    en: 'Add two branches to the switch expression: return LocalMaestroRunner for "local", and BrowserStackMaestroRunner reading the username and key from environment variables for "browserstack". Keep the existing default branch for unknown values.',
  },
  explanation: {
    tr: 'Gerçek bir derleyici yok; amaç, hedef seçiminin koddan değil yapılandırmadan geldiği fabrikayı elle yazmak. Bilinmeyen değerde sessizce lokale düşmek yerine anlaşılır bir hata vermek, pipeline\'da yazım hatasını ilk koşumda yakalar.',
    en: 'There is no real compiler; the goal is to write by hand the factory where target selection comes from configuration, not code. Failing clearly on an unknown value, instead of silently falling back to local, catches a typo in the pipeline on the first run.',
  },
  code: {
    tr: `public final class MaestroRunnerFactory {
    // Hedef koddan değil, ortamdan gelir: local | browserstack
    public static MaestroRunner create() {
        String hedef = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (hedef) {
            case "local" -> new LocalMaestroRunner(Duration.ofMinutes(30));
            case "browserstack" -> new BrowserStackMaestroRunner(
                    gerekli("BROWSERSTACK_USERNAME"),
                    gerekli("BROWSERSTACK_ACCESS_KEY"));
            // Yazım hatası sessizce lokale düşmesin
            default -> throw new IllegalStateException("Bilinmeyen MAESTRO_TARGET: " + hedef);
        };
    }

    private static String gerekli(String ad) {
        String deger = System.getenv(ad);
        if (deger == null || deger.isBlank()) {
            throw new IllegalStateException(ad + " ortam değişkeni tanımlı değil");
        }
        return deger;
    }
}`,
    en: `public final class MaestroRunnerFactory {
    // The target comes from the environment, not the code: local | browserstack
    public static MaestroRunner create() {
        String target = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (target) {
            case "local" -> new LocalMaestroRunner(Duration.ofMinutes(30));
            case "browserstack" -> new BrowserStackMaestroRunner(
                    required("BROWSERSTACK_USERNAME"),
                    required("BROWSERSTACK_ACCESS_KEY"));
            // A typo must not silently fall back to local
            default -> throw new IllegalStateException("Unknown MAESTRO_TARGET: " + target);
        };
    }

    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException(name + " environment variable is not set");
        }
        return value;
    }
}`,
  },
  starterCode: {
    tr: `public final class MaestroRunnerFactory {
    // Hedef koddan değil, ortamdan gelir: local | browserstack
    public static MaestroRunner create() {
        String hedef = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (hedef) {
            TODO
            // Yazım hatası sessizce lokale düşmesin
            default -> throw new IllegalStateException("Bilinmeyen MAESTRO_TARGET: " + hedef);
        };
    }

    private static String gerekli(String ad) {
        String deger = System.getenv(ad);
        if (deger == null || deger.isBlank()) {
            throw new IllegalStateException(ad + " ortam değişkeni tanımlı değil");
        }
        return deger;
    }
}`,
    en: `public final class MaestroRunnerFactory {
    // The target comes from the environment, not the code: local | browserstack
    public static MaestroRunner create() {
        String target = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (target) {
            TODO
            // A typo must not silently fall back to local
            default -> throw new IllegalStateException("Unknown MAESTRO_TARGET: " + target);
        };
    }

    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException(name + " environment variable is not set");
        }
        return value;
    }
}`,
  },
  solutionCode: {
    tr: `public final class MaestroRunnerFactory {
    // Hedef koddan değil, ortamdan gelir: local | browserstack
    public static MaestroRunner create() {
        String hedef = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (hedef) {
            case "local" -> new LocalMaestroRunner(Duration.ofMinutes(30));
            case "browserstack" -> new BrowserStackMaestroRunner(
                    gerekli("BROWSERSTACK_USERNAME"),
                    gerekli("BROWSERSTACK_ACCESS_KEY"));
            // Yazım hatası sessizce lokale düşmesin
            default -> throw new IllegalStateException("Bilinmeyen MAESTRO_TARGET: " + hedef);
        };
    }

    private static String gerekli(String ad) {
        String deger = System.getenv(ad);
        if (deger == null || deger.isBlank()) {
            throw new IllegalStateException(ad + " ortam değişkeni tanımlı değil");
        }
        return deger;
    }
}`,
    en: `public final class MaestroRunnerFactory {
    // The target comes from the environment, not the code: local | browserstack
    public static MaestroRunner create() {
        String target = System.getenv().getOrDefault("MAESTRO_TARGET", "local");
        return switch (target) {
            case "local" -> new LocalMaestroRunner(Duration.ofMinutes(30));
            case "browserstack" -> new BrowserStackMaestroRunner(
                    required("BROWSERSTACK_USERNAME"),
                    required("BROWSERSTACK_ACCESS_KEY"));
            // A typo must not silently fall back to local
            default -> throw new IllegalStateException("Unknown MAESTRO_TARGET: " + target);
        };
    }

    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException(name + " environment variable is not set");
        }
        return value;
    }
}`,
  },
  expected: {
    tr: 'MAESTRO_TARGET=local lokal adaptörü, browserstack bulut adaptörünü döndürür; anahtar eksikse ya da değer yanlış yazılmışsa koşum ilk satırda anlaşılır bir mesajla durur.',
    en: 'MAESTRO_TARGET=local returns the local adapter and browserstack returns the cloud adapter; if the key is missing or the value is misspelled, the run stops on the first line with a clear message.',
  },
  hints: [
    { tr: 'Java 14 ve sonrasının switch ifadesinde her dal "case değer -> ifade;" biçimindedir ve break gerekmez.', en: 'In the switch expression of Java 14 and later, every branch has the form "case value -> expression;" and no break is needed.' },
    { tr: 'Bulut adaptörünün kurucusu iki dize alır; ikisini de sınıfın altındaki yardımcı metotla oku ki eksik değer erken yakalansın.', en: 'The cloud adapter\'s constructor takes two strings; read both with the helper method at the bottom of the class so a missing value is caught early.' },
    { tr: 'Lokal adaptörün kurucusu bir Duration bekler: tüm koşum için bir süre tavanı.', en: 'The local adapter\'s constructor expects a Duration: a time ceiling for the whole run.' },
  ],
  xpReward: 12,
}

const adapterSection = {
  title: { tr: '☕ Java Reposunda Maestro: Adaptör', en: '☕ Maestro in a Java Repo: Adapter' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🔌',
      content: {
        tr: "Adaptör, yurt dışına giderken yanına aldığın priz dönüştürücüsüne benzer: telefonunun şarj aleti değişmez, yalnızca duvara takılan uç değişir. Test sınıfın şarj aletidir, MaestroRunner arayüzü dönüştürücünün sana bakan yüzüdür; lokal emülatör ve BrowserStack ise iki farklı ülkenin prizidir. Peki flow'lar zaten YAML'da ve maestro test komutu tek satırken, neden araya bir Java katmanı koyalım? Çünkü planda web, API ve mobil testlerin aynı Java reposunda yaşaması, aynı Maven komutuyla koşması ve aynı rapora düşmesi isteniyor. Java katmanı olmadan mobil sonuçlar ayrı bir betik, ayrı bir rapor ve ayrı bir hata ayıklama alışkanlığı demektir. Java tarafından tanıdık karşılık WebDriver'dır: test kodu ChromeDriver'ı mı RemoteWebDriver'ı mı kullandığını bilmez, yalnızca WebDriver arayüzünü görür; burada da test sınıfı yalnızca MaestroRunner'ı görür. QA bağlamındaki kazanç somuttur: PR'da lokal, gecede bulut koşumu aynı test sınıfıyla yapılır ve bir gün sağlayıcı değişirse yalnızca yeni bir adaptör yazılır. Bu sekmede kritik kural da var: bekleme ve seçici mantığı Java'ya TAŞINMAZ, flow'da kalır; Java yalnızca koşturur, sonucu toplar, raporlar.",
        en: 'An adapter is like the plug converter you take abroad: your phone charger does not change; only the end that goes into the wall changes. Your test class is the charger, the MaestroRunner interface is the side of the converter facing you, and the local emulator and BrowserStack are the sockets of two different countries. So when the flows are already in YAML and maestro test is a single line, why put a Java layer in between? Because the plan wants web, API, and mobile tests to live in the same Java repo, run with the same Maven command, and land in the same report. Without a Java layer, mobile results mean a separate script, a separate report, and a separate debugging habit. The familiar Java counterpart is WebDriver: the test code does not know whether it uses ChromeDriver or RemoteWebDriver; it only sees the WebDriver interface; here too the test class only sees MaestroRunner. The QA gain is concrete: local runs on PRs and cloud runs at night are done with the same test class, and if the provider changes one day, only a new adapter is written. This tab has a critical rule too: waiting and selector logic do NOT move into Java; they stay in the flow; Java only runs, collects the result, and reports.',
      },
    },
    {
      type: 'text',
      content: {
        tr: 'Aynı mimari burada beş ayrı açıdan gösteriliyor: önce ana akış (bir test koşarken kim kimi çağırır), sonra kurulum akışı (hedef seçimi nereden gelir), sonra paralel çalışma (hangi hedefte kaç flow aynı anda koşar), sonra veri paylaşım kapsamı (bir değer hangi katmanda tanımlanır) ve son olarak her sınıfın "yapar / yapmaz" listesi. İlk iki kutuda ▶ Animasyon butonuna basarak akışın adım adım ilerleyişini izleyebilirsin.',
        en: 'The same architecture is shown here from five angles: first the main flow (who calls whom while a test runs), then the setup flow (where the target choice comes from), then parallel execution (how many flows run at once on which target), then the data-sharing scope (which layer a value is defined in), and finally a "does / does not" list for every class. Press ▶ Animate on the first two boxes to watch the flow advance step by step.',
      },
    },
    {
      type: 'python-flow-diagram',
      titleTr: '1️⃣ Ana Akış — Bir Test Koşarken Kim Kimi Çağırır?',
      titleEn: '1️⃣ Main Flow — Who Calls Whom While a Test Runs?',
      steps: [
        { type: 'action', code: 'MobileSmokeTest', desc: '@TestFactory: asks for a run, knows no concrete runner', descTr: '@TestFactory: koşum ister, somut runner bilmez' },
        { type: 'action', code: 'MaestroRunner.run()', desc: 'The contract: flows folder + tags in, RunResult out', descTr: 'Sözleşme: içeri flow klasörü + tag, dışarı RunResult' },
        { type: 'action', code: 'Local / BrowserStack runner', desc: 'Calls the maestro CLI or the REST API', descTr: 'maestro CLI\'ını ya da REST API\'yi çağırır' },
        { type: 'action', code: 'JUnit XML', desc: 'Each flow is a testcase', descTr: 'Her flow bir testcase' },
        { type: 'end', code: 'RunResult → DynamicTest', desc: 'One JUnit test per flow, one row per flow in Azure Tests', descTr: 'Flow başına bir JUnit testi, Azure Tests\'te flow başına bir satır' },
      ],
    },
    {
      type: 'python-flow-diagram',
      titleTr: '2️⃣ Kurulum Akışı — Hedef Seçimi Nereden Gelir?',
      titleEn: '2️⃣ Setup Flow — Where Does the Target Choice Come From?',
      steps: [
        { type: 'action', code: 'Pipeline variables', desc: 'MAESTRO_TARGET + secret BrowserStack key', descTr: 'MAESTRO_TARGET + gizli BrowserStack anahtarı' },
        { type: 'action', code: 'MaestroRunnerFactory.create()', desc: 'Reads the environment, fails clearly on unknown values', descTr: 'Ortamı okur, bilinmeyen değerde anlaşılır biçimde durur' },
        { type: 'end', code: 'Concrete runner', desc: 'Created BEFORE the main flow above starts', descTr: 'Yukarıdaki ana akış başlamadan ÖNCE yaratılır' },
      ],
    },
    {
      type: 'subheading',
      text: { tr: '3️⃣ Paralel Çalışma — Kaç Flow Aynı Anda Koşar?', en: '3️⃣ Parallel Execution — How Many Flows Run at Once?' },
    },
    {
      type: 'grid',
      cols: 3,
      items: [
        { icon: '💻', label: { tr: 'Lokal, tek emülatör', en: 'Local, one emulator' }, desc: { tr: 'Flow\'lar sırayla koşar; aynı cihazda iki flow aynı anda dokunamaz', en: 'Flows run one after another; two flows cannot touch the same device at once' } },
        { icon: '📱📱', label: { tr: 'Lokal, birden fazla cihaz', en: 'Local, several devices' }, desc: { tr: '--shard-split ile flow\'lar bağlı cihazlara bölünür', en: 'With --shard-split the flows are split across the connected devices' } },
        { icon: '☁️', label: { tr: 'BrowserStack', en: 'BrowserStack' }, desc: { tr: 'Cihaz listesi ve shard ayarı paralelliği belirler; üst sınır hesabın paralel oturum kotasıdır', en: 'The device list and shard setting decide parallelism; the ceiling is the account\'s parallel session quota' } },
      ],
    },
    {
      type: 'text',
      content: {
        tr: 'JUnit tarafında paralellik AÇILMAZ: @TestFactory tek bir Maestro koşumu başlatır ve paralellik o koşumun içinde (shard ya da bulut oturumları) yönetilir. JUnit\'in kendi paralel koşumunu da açmak, aynı emülatöre iki ayrı maestro sürecinin aynı anda dokunması demektir.',
        en: 'Parallelism is NOT enabled on the JUnit side: @TestFactory starts a single Maestro run, and parallelism is managed inside that run (shards or cloud sessions). Enabling JUnit\'s own parallel execution as well would mean two separate maestro processes touching the same emulator at the same time.',
      },
    },
    {
      type: 'subheading',
      text: { tr: '4️⃣ Veri Paylaşım Kapsamı — Bir Değer Nerede Tanımlanır?', en: '4️⃣ Data-Sharing Scope — Where Is a Value Defined?' },
    },
    {
      type: 'grid',
      cols: 3,
      items: [
        { icon: '📄', label: { tr: 'Flow başlığı (env)', en: 'Flow header (env)' }, desc: { tr: 'Kapsam: TEK flow — gizli olmayan varsayılanlar', en: 'Scope: a SINGLE flow — non-secret defaults' } },
        { icon: '🗂️', label: { tr: 'Workspace (config.yaml)', en: 'Workspace (config.yaml)' }, desc: { tr: 'Kapsam: TÜM flow\'lar — hangi dosyalar, hangi tag\'ler', en: 'Scope: ALL flows — which files, which tags' } },
        { icon: '🔐', label: { tr: 'Pipeline değişkeni', en: 'Pipeline variable' }, desc: { tr: 'Kapsam: TÜM koşum — hedef seçimi ve gizli değerler; repoya girmez', en: 'Scope: the WHOLE run — target choice and secrets; never enters the repo' } },
      ],
    },
    {
      type: 'subheading',
      text: { tr: '5️⃣ Kim Ne Yapar? — Sınıf Sorumlulukları', en: '5️⃣ Who Does What? — Class Responsibilities' },
    },
    {
      type: 'grid',
      cols: 3,
      items: [
        { icon: '📜', label: { tr: 'Flow (YAML)', en: 'Flow (YAML)' }, desc: { tr: '✔ Seçici · ✔ Bekleme · ✔ Assertion · ✘ Hedef bilgisi içermez', en: '✔ Selectors · ✔ Waiting · ✔ Assertions · ✘ Contains no target info' } },
        { icon: '🧪', label: { tr: 'MobileSmokeTest', en: 'MobileSmokeTest' }, desc: { tr: '✔ Koşum ister · ✔ DynamicTest üretir · ✘ CLI/REST çağırmaz', en: '✔ Requests a run · ✔ Produces DynamicTests · ✘ Calls no CLI/REST' } },
        { icon: '🏭', label: { tr: 'MaestroRunnerFactory', en: 'MaestroRunnerFactory' }, desc: { tr: '✔ Ortamı okur · ✔ Runner seçer · ✘ Koşturmaz', en: '✔ Reads the environment · ✔ Picks a runner · ✘ Runs nothing' } },
        { icon: '💻', label: { tr: 'LocalMaestroRunner', en: 'LocalMaestroRunner' }, desc: { tr: '✔ CLI çağırır · ✔ XML okur · ✘ Assertion içermez', en: '✔ Calls the CLI · ✔ Reads XML · ✘ Contains no assertions' } },
        { icon: '☁️', label: { tr: 'BrowserStackMaestroRunner', en: 'BrowserStackMaestroRunner' }, desc: { tr: '✔ Yükler · ✔ Build başlatır · ✔ Sorgular · ✘ Anahtarı kodda tutmaz', en: '✔ Uploads · ✔ Starts the build · ✔ Polls · ✘ Keeps no key in code' } },
        { icon: '📦', label: { tr: 'RunResult', en: 'RunResult' }, desc: { tr: '✔ Flow adı · ✔ Geçti/kaldı · ✔ Mesaj · ✘ Davranış içermez', en: '✔ Flow name · ✔ Passed/failed · ✔ Message · ✘ Contains no behavior' } },
      ],
    },
    {
      type: 'heading',
      text: { tr: '📐 Sözleşme ve Lokal Adaptör', en: '📐 The Contract and the Local Adapter' },
    },
    {
      type: 'code',
      language: 'java',
      title: { tr: 'MaestroRunner ve sonuç tipleri', en: 'MaestroRunner and the result types' },
      code: {
        tr: `// Sözleşme: bir flow klasörünü koştur, sonucu döndür
public interface MaestroRunner {
    RunResult run(Path flowsDir, Set<String> includeTags);
}

// Değer nesneleri: davranış yok, yalnızca veri
public record FlowResult(String name, boolean passed, String message) {}

public record RunResult(List<FlowResult> flows, Path reportFile) {
    public boolean allPassed() {
        // Hiç flow yoksa yeşil SAYMA: yanlış tag ya da boş klasör de bir hatadır
        return !flows.isEmpty() && flows.stream().allMatch(FlowResult::passed);
    }
}`,
        en: `// The contract: run a flows folder, return the result
public interface MaestroRunner {
    RunResult run(Path flowsDir, Set<String> includeTags);
}

// Value objects: no behavior, only data
public record FlowResult(String name, boolean passed, String message) {}

public record RunResult(List<FlowResult> flows, Path reportFile) {
    public boolean allPassed() {
        // Do NOT count zero flows as green: a wrong tag or an empty folder is an error too
        return !flows.isEmpty() && flows.stream().allMatch(FlowResult::passed);
    }
}`,
      },
    },
    {
      type: 'code',
      language: 'java',
      title: { tr: 'LocalMaestroRunner: CLI\'ı güvenli çağırmak', en: 'LocalMaestroRunner: calling the CLI safely' },
      code: {
        tr: `public final class LocalMaestroRunner implements MaestroRunner {
    private final Duration timeout;

    public LocalMaestroRunner(Duration timeout) {
        this.timeout = timeout;
    }

    @Override
    public RunResult run(Path flowsDir, Set<String> includeTags) {
        Path out = Path.of("target", "maestro");
        Path xml = out.resolve("maestro-junit.xml");
        Path log = out.resolve("maestro.log");
        try {
            Files.createDirectories(out);
            // Windows'ta dosyanın tam adı gerekir: Java .bat uzantısını kendisi eklemez
            String cli = System.getProperty("os.name").startsWith("Windows") ? "maestro.bat" : "maestro";
            // Her argüman ayrı eleman: boşluklu yollar bozulmaz
            List<String> cmd = new ArrayList<>(List.of(cli, "test"));
            if (!includeTags.isEmpty()) {
                cmd.add("--include-tags=" + String.join(",", includeTags));
            }
            cmd.addAll(List.of("--format", "junit", "--output", xml.toString(),
                    "--test-output-dir", out.resolve("kanit").toString(),
                    flowsDir.toString()));

            Process p = new ProcessBuilder(cmd)
                    .redirectErrorStream(true)
                    // Çıktı okunmazsa tampon dolar ve süreç kilitlenir: dosyaya yönlendir
                    .redirectOutput(log.toFile())
                    .start();

            if (!p.waitFor(timeout.toMinutes(), TimeUnit.MINUTES)) {
                p.destroyForcibly();
                throw new IllegalStateException("Maestro zaman aşımına uğradı; log: " + log);
            }
            // Sıfır olmayan çıkış kodu = kırmızı flow; bu bir SONUÇTUR, istisna değil
            if (!Files.exists(xml)) {
                throw new IllegalStateException("JUnit raporu üretilmedi; log: " + log);
            }
            return new RunResult(JUnitXml.parse(xml), xml);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException(e);
        }
    }
}`,
        en: `public final class LocalMaestroRunner implements MaestroRunner {
    private final Duration timeout;

    public LocalMaestroRunner(Duration timeout) {
        this.timeout = timeout;
    }

    @Override
    public RunResult run(Path flowsDir, Set<String> includeTags) {
        Path out = Path.of("target", "maestro");
        Path xml = out.resolve("maestro-junit.xml");
        Path log = out.resolve("maestro.log");
        try {
            Files.createDirectories(out);
            // Windows needs the full file name: Java does not add .bat by itself
            String cli = System.getProperty("os.name").startsWith("Windows") ? "maestro.bat" : "maestro";
            // Each argument is a separate element: paths with spaces do not break
            List<String> cmd = new ArrayList<>(List.of(cli, "test"));
            if (!includeTags.isEmpty()) {
                cmd.add("--include-tags=" + String.join(",", includeTags));
            }
            cmd.addAll(List.of("--format", "junit", "--output", xml.toString(),
                    "--test-output-dir", out.resolve("evidence").toString(),
                    flowsDir.toString()));

            Process p = new ProcessBuilder(cmd)
                    .redirectErrorStream(true)
                    // If output is not read, the buffer fills and the process locks up: redirect to a file
                    .redirectOutput(log.toFile())
                    .start();

            if (!p.waitFor(timeout.toMinutes(), TimeUnit.MINUTES)) {
                p.destroyForcibly();
                throw new IllegalStateException("Maestro timed out; log: " + log);
            }
            // A non-zero exit code = red flows; that is a RESULT, not an exception
            if (!Files.exists(xml)) {
                throw new IllegalStateException("No JUnit report was produced; log: " + log);
            }
            return new RunResult(JUnitXml.parse(xml), xml);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException(e);
        }
    }
}`,
      },
    },
    {
      type: 'code',
      language: 'java',
      title: { tr: 'JUnitXml: raporu FlowResult listesine çevirmek', en: 'JUnitXml: turning the report into a FlowResult list' },
      code: {
        tr: `final class JUnitXml {
    // Her <testcase> bir flow; içinde <failure> varsa flow kırmızıdır
    static List<FlowResult> parse(Path xml) {
        try {
            Document doc = DocumentBuilderFactory.newInstance()
                    .newDocumentBuilder().parse(xml.toFile());
            NodeList cases = doc.getElementsByTagName("testcase");
            List<FlowResult> sonuc = new ArrayList<>();
            for (int i = 0; i < cases.getLength(); i++) {
                Element tc = (Element) cases.item(i);
                NodeList hatalar = tc.getElementsByTagName("failure");
                boolean gecti = hatalar.getLength() == 0;
                String mesaj = gecti ? "" : hatalar.item(0).getTextContent();
                sonuc.add(new FlowResult(tc.getAttribute("name"), gecti, mesaj));
            }
            return sonuc;
        } catch (Exception e) {
            throw new IllegalStateException("JUnit raporu okunamadı: " + xml, e);
        }
    }
}`,
        en: `final class JUnitXml {
    // Each <testcase> is a flow; if it contains <failure>, the flow is red
    static List<FlowResult> parse(Path xml) {
        try {
            Document doc = DocumentBuilderFactory.newInstance()
                    .newDocumentBuilder().parse(xml.toFile());
            NodeList cases = doc.getElementsByTagName("testcase");
            List<FlowResult> result = new ArrayList<>();
            for (int i = 0; i < cases.getLength(); i++) {
                Element tc = (Element) cases.item(i);
                NodeList failures = tc.getElementsByTagName("failure");
                boolean passed = failures.getLength() == 0;
                String message = passed ? "" : failures.item(0).getTextContent();
                result.add(new FlowResult(tc.getAttribute("name"), passed, message));
            }
            return result;
        } catch (Exception e) {
            throw new IllegalStateException("Could not read the JUnit report: " + xml, e);
        }
    }
}`,
      },
    },
    {
      type: 'heading',
      text: { tr: '☁️ BrowserStack Adaptörü ve JUnit 5', en: '☁️ The BrowserStack Adapter and JUnit 5' },
    },
    {
      type: 'code',
      language: 'java',
      title: { tr: 'BrowserStackMaestroRunner: iskelet ve adımlar', en: 'BrowserStackMaestroRunner: skeleton and steps' },
      code: {
        tr: `public final class BrowserStackMaestroRunner implements MaestroRunner {
    private static final String TABAN = "https://api-cloud.browserstack.com/app-automate/maestro/v2";
    private final HttpClient http = HttpClient.newHttpClient();
    private final String yetki;

    // Kullanıcı adı ve anahtar fabrikadan, yani ortam değişkenlerinden gelir
    public BrowserStackMaestroRunner(String kullanici, String anahtar) {
        this.yetki = "Basic " + Base64.getEncoder()
                .encodeToString((kullanici + ":" + anahtar).getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public RunResult run(Path flowsDir, Set<String> includeTags) {
        // 1) Uygulamayı yükle → app_url
        String appUrl = yukle("/app", Path.of(System.getenv("APP_PATH")), "app_url");
        // 2) Flow klasörünü tek üst klasörlü zip yap ve yükle → test_suite_url
        String suiteUrl = yukle("/test-suite", Zipper.zipFolder(flowsDir), "test_suite_url");
        // 3) Build'i başlat: execute ve tag'leri açıkça ver → build_id
        String buildId = buildBaslat(appUrl, suiteUrl, includeTags);
        // 4) Durum bitene kadar sorgula (süre tavanıyla)
        JsonNode build = bitenekadarSorgula(buildId, Duration.ofMinutes(60));
        // 5) Cevaptaki testcase sonuçlarını AYNI RunResult biçimine çevir
        return BuildResponse.toRunResult(build);
    }

    // yukle, buildBaslat, bitenekadarSorgula: Authorization başlığına
    // "yetki" alanını koyan sıradan HttpClient çağrıları
}`,
        en: `public final class BrowserStackMaestroRunner implements MaestroRunner {
    private static final String BASE = "https://api-cloud.browserstack.com/app-automate/maestro/v2";
    private final HttpClient http = HttpClient.newHttpClient();
    private final String auth;

    // The username and key come from the factory, i.e. from environment variables
    public BrowserStackMaestroRunner(String username, String accessKey) {
        this.auth = "Basic " + Base64.getEncoder()
                .encodeToString((username + ":" + accessKey).getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public RunResult run(Path flowsDir, Set<String> includeTags) {
        // 1) Upload the app → app_url
        String appUrl = upload("/app", Path.of(System.getenv("APP_PATH")), "app_url");
        // 2) Zip the flows folder with a single parent folder and upload → test_suite_url
        String suiteUrl = upload("/test-suite", Zipper.zipFolder(flowsDir), "test_suite_url");
        // 3) Start the build: give execute and tags explicitly → build_id
        String buildId = startBuild(appUrl, suiteUrl, includeTags);
        // 4) Poll until the status is done (with a time ceiling)
        JsonNode build = pollUntilDone(buildId, Duration.ofMinutes(60));
        // 5) Turn the testcase results in the response into the SAME RunResult shape
        return BuildResponse.toRunResult(build);
    }

    // upload, startBuild, pollUntilDone: ordinary HttpClient calls
    // that put the "auth" field into the Authorization header
}`,
      },
    },
    {
      type: 'code',
      language: 'java',
      title: { tr: 'JUnit 5: her flow ayrı bir test', en: 'JUnit 5: every flow is a separate test' },
      code: {
        tr: `@Tag("mobile")
class MobilSmokeTest {

    @TestFactory
    Stream<DynamicTest> smokeFlowlari() {
        // Test sınıfı somut runner'ı bilmez: yalnızca sözleşmeyi görür
        MaestroRunner runner = MaestroRunnerFactory.create();
        RunResult sonuc = runner.run(Path.of("flows"), Set.of("smoke"));

        // Boş sonuç yeşil sayılmasın: yanlış tag ya da boş klasör
        assertFalse(sonuc.flows().isEmpty(), "Hiç flow koşmadı; tag'leri kontrol et");

        // Her flow Azure Tests'te ve Allure'da ayrı bir satır olur
        return sonuc.flows().stream().map(flow ->
                DynamicTest.dynamicTest(flow.name(),
                        () -> assertTrue(flow.passed(), flow.message())));
    }
}`,
        en: `@Tag("mobile")
class MobileSmokeTest {

    @TestFactory
    Stream<DynamicTest> smokeFlows() {
        // The test class does not know the concrete runner: it only sees the contract
        MaestroRunner runner = MaestroRunnerFactory.create();
        RunResult result = runner.run(Path.of("flows"), Set.of("smoke"));

        // An empty result must not count as green: a wrong tag or an empty folder
        assertFalse(result.flows().isEmpty(), "No flows ran; check the tags");

        // Every flow becomes a separate row in Azure Tests and in Allure
        return result.flows().stream().map(flow ->
                DynamicTest.dynamicTest(flow.name(),
                        () -> assertTrue(flow.passed(), flow.message())));
    }
}`,
      },
    },
    {
      type: 'table',
      headers: [
        { tr: 'SOLID ilkesi', en: 'SOLID principle' },
        { tr: 'Bu tasarımdaki karşılığı', en: 'Its counterpart in this design' },
      ],
      rows: [
        [{ tr: 'SRP — tek sorumluluk', en: 'SRP — single responsibility' }, { tr: 'Runner yalnızca koşturur ve sonuç toplar; assertion test sınıfında, seçici ve bekleme flow\'da', en: 'The runner only runs and collects results; assertions are in the test class, selectors and waits in the flow' }],
        [{ tr: 'OCP — genişlemeye açık', en: 'OCP — open for extension' }, { tr: 'Üçüncü bir hedef yeni bir sınıf ve fabrikada bir satırdır; mevcut iki adaptöre dokunulmaz', en: 'A third target is a new class and one line in the factory; the existing two adapters are not touched' }],
        [{ tr: 'LSP — yerine geçebilirlik', en: 'LSP — substitutability' }, { tr: 'Her adaptör aynı RunResult biçimini döndürür; test sınıfı hangisinin geldiğini fark etmez', en: 'Every adapter returns the same RunResult shape; the test class cannot tell which one it got' }],
        [{ tr: 'DIP — soyutlamaya bağımlılık', en: 'DIP — depend on abstractions' }, { tr: 'Test sınıfı MaestroRunner arayüzüne bağlıdır, LocalMaestroRunner\'a değil', en: 'The test class depends on the MaestroRunner interface, not on LocalMaestroRunner' }],
      ],
    },
    {
      type: 'callout',
      color: 'blue',
      emoji: '🥒',
      title: { tr: 'Açık Soru: Bu Yapıya Cucumber Gerekir mi?', en: 'Open Question: Does This Structure Need Cucumber?' },
      content: {
        tr: 'Önce şu soruyu sor: feature dosyalarını kim okuyacak? Maestro flow\'u zaten okunabilir bir dildedir; ürün ekibi "tapOn: Sepete Ekle" satırını anlayabiliyorsa üstüne bir Gherkin katmanı eklemek, aynı adımı iki yerde (feature + flow) tutmak ve bakım maliyetini ikiye katlamak demektir. Öte yandan web ve API testleri zaten Cucumber ile yazılıyorsa, ürün ekibi kabul kriterlerini feature dosyalarında onaylıyorsa ve aynı senaryonun web ve mobil karşılıkları tek bir raporda yan yana görülmek isteniyorsa, mobil senaryoları da feature dosyasına koymak tutarlılık kazandırır; o durumda step tanımı yalnızca ilgili flow\'u MaestroRunner üzerinden çağırır, adım mantığını Java\'ya taşımaz. Karar teknik değil, ekibin kimin neyi okuduğuna dair bir karardır.',
        en: 'First ask: who will read the feature files? A Maestro flow is already in a readable language; if the product team can understand the line "tapOn: Add to Cart", adding a Gherkin layer on top means keeping the same step in two places (feature + flow) and doubling the maintenance cost. On the other hand, if the web and API tests are already written with Cucumber, if the product team approves acceptance criteria in feature files, and if the web and mobile versions of the same scenario should appear side by side in one report, putting the mobile scenarios into feature files too brings consistency; in that case the step definition only calls the relevant flow through MaestroRunner and does not move step logic into Java. The decision is not technical; it is a decision about who on the team reads what.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Standart Bağlantı Pimi', en: 'Think in LEGO: The Standard Connector Pin' },
      content: {
        tr: 'LEGO Technic\'teki standart pim, MaestroRunner arayüzüdür: her parçada aynı ölçüde bir delik vardır, bu yüzden motor bloğunu (lokal adaptör) çıkarıp yerine uzaktan kumandalı bloğu (BrowserStack adaptörü) takabilirsin ve aracın gövdesi (test sınıfı) bunu fark etmez. İkinci oyun: fabrika, kutunun üstündeki seçim düğmesidir; düğme "local" konumundaysa motor bloğu, "browserstack" konumundaysa kumanda bloğu takılır. Düğme tanımsız bir konuma getirilirse araç hiç çalışmaz ve bunu hemen söyler; sessizce yanlış bloğu takmaz.',
        en: 'The standard pin in LEGO Technic is the MaestroRunner interface: every piece has a hole of the same size, so you can pull out the motor block (the local adapter) and snap in the remote-control block (the BrowserStack adapter), and the vehicle body (the test class) does not notice. Second game: the factory is the selector switch on top of the box; in the "local" position the motor block goes in, in the "browserstack" position the remote-control block. If the switch is turned to an undefined position, the vehicle does not run at all and says so right away; it does not quietly fit the wrong block.',
      },
    },
    adapterSwitchFilm,
    localRunnerSteps,
    adapterOrderChallenge,
    adapterPractice,
    {
      type: 'quiz',
      question: {
        tr: 'LocalMaestroRunner, maestro süreci sıfır olmayan bir çıkış koduyla bittiğinde ne yapmalıdır?',
        en: 'What should LocalMaestroRunner do when the maestro process ends with a non-zero exit code?',
      },
      options: [
        { id: 'a', text: { tr: 'İstisna fırlatmadan XML\'i okuyup kırmızı flow\'ları RunResult\'ta döndürmek', en: 'Read the XML without throwing and return the red flows in RunResult' } },
        { id: 'b', text: { tr: 'Hemen RuntimeException fırlatmak', en: 'Throw a RuntimeException right away' } },
        { id: 'c', text: { tr: 'Koşumu yeşil saymak', en: 'Count the run as green' } },
        { id: 'd', text: { tr: 'Koşumu otomatik olarak üç kez tekrarlamak', en: 'Automatically repeat the run three times' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Sıfır olmayan çıkış kodu "bazı flow\'lar kırmızı" demektir; bu bir test sonucudur. İstisna fırlatmak, hangi flow\'un neden kaldığı bilgisini kaybettirir. İstisna yalnızca altyapı hatasında (XML hiç yok, zaman aşımı) gerekir.',
        en: 'A non-zero exit code means "some flows are red"; that is a test result. Throwing would lose which flow failed and why. An exception is only needed for an infrastructure error (no XML at all, a timeout).',
      },
      retryQuestion: {
        question: {
          tr: 'ProcessBuilder ile başlatılan maestro süreci arada bir sonsuza kadar asılı kalıyor; komutu terminalde elle koşunca bitiyor. En olası neden nedir?',
          en: 'The maestro process started with ProcessBuilder sometimes hangs forever; run by hand in a terminal, the command finishes. What is the most likely cause?',
        },
        options: [
          { id: 'a', text: { tr: 'Sürecin çıktısı okunmuyor, işletim sisteminin tamponu doluyor ve süreç yazmayı bekliyor', en: 'The process\'s output is not being read; the OS buffer fills and the process waits to write' } },
          { id: 'b', text: { tr: 'Maestro Java\'dan çağrılamaz', en: 'Maestro cannot be called from Java' } },
          { id: 'c', text: { tr: 'Flow\'larda tag eksik', en: 'Tags are missing in the flows' } },
          { id: 'd', text: { tr: 'JUnit 5 sürümü eski', en: 'The JUnit 5 version is old' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Terminal çıktıyı sürekli okur, Java tarafı okumazsa tampon dolar. Çıktıyı redirectOutput ile bir dosyaya yönlendirmek hem kilitlenmeyi önler hem de hata ayıklama için log bırakır; ayrıca waitFor\'a süre tavanı verilmelidir.',
          en: 'A terminal reads output continuously; if the Java side does not, the buffer fills. Redirecting output to a file with redirectOutput both prevents the lock-up and leaves a log for debugging; waitFor should also be given a time ceiling.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Ekip gece koşumunu BrowserStack\'ten başka bir bulut sağlayıcıya taşımak istiyor. Bu tasarımda hangi değişiklik gerekir?',
        en: 'The team wants to move the nightly run from BrowserStack to another cloud provider. Which change does this design need?',
      },
      options: [
        { id: 'a', text: { tr: 'Yeni bir MaestroRunner sınıfı ve fabrikada bir dal; test sınıfları ve flow\'lar değişmez', en: 'A new MaestroRunner class and one branch in the factory; the test classes and flows do not change' } },
        { id: 'b', text: { tr: 'Tüm test sınıflarını yeniden yazmak', en: 'Rewrite all the test classes' } },
        { id: 'c', text: { tr: 'Flow\'ları sağlayıcıya özel YAML\'a çevirmek', en: 'Convert the flows into provider-specific YAML' } },
        { id: 'd', text: { tr: 'LocalMaestroRunner\'a if eklemek', en: 'Add an if to LocalMaestroRunner' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Açık-kapalı ilkesi: sistem yeni bir sınıfla genişler, mevcut sınıflar değişmez. Test sınıfı yalnızca arayüze bağlı olduğu için (DIP) hangi adaptörün geldiğini bilmez.',
        en: 'The open-closed principle: the system extends with a new class, and the existing classes do not change. Because the test class depends only on the interface (DIP), it does not know which adapter it gets.',
      },
      retryQuestion: {
        question: {
          tr: 'RunResult.allPassed() neden boş flow listesinde false döndürür?',
          en: 'Why does RunResult.allPassed() return false for an empty flow list?',
        },
        options: [
          { id: 'a', text: { tr: 'Yanlış bir tag ya da boş bir klasör hiç flow koşturmaz; bunu yeşil saymak sahte bir başarıdır', en: 'A wrong tag or an empty folder runs no flows; counting that as green is a fake success' } },
          { id: 'b', text: { tr: 'Java\'da boş liste her zaman false döner', en: 'In Java an empty list always returns false' } },
          { id: 'c', text: { tr: 'JUnit boş testleri desteklemez', en: 'JUnit does not support empty tests' } },
          { id: 'd', text: { tr: 'Performans için', en: 'For performance' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Stream.allMatch boş akışta true döner; bu matematiksel olarak doğrudur ama test bağlamında tehlikelidir. Tag adını yanlış yazan bir pipeline sıfır flow koşturur ve yeşil biter; açık kontrol bunu yakalar.',
          en: 'Stream.allMatch returns true on an empty stream; that is mathematically correct but dangerous in a test context. A pipeline that misspells the tag name runs zero flows and ends green; the explicit check catches that.',
        },
      },
    },
  ],
}

const adapterFeynman = {
  sectionIndex: 12,
  promptTr: 'Maestro flow\'larını bir Java reposunda MaestroRunner arayüzü, iki adaptör ve bir fabrikayla koşturmanın neden işe yaradığını ve JUnit 5\'te her flow\'un nasıl ayrı bir test olduğunu anlat.',
  promptEn: 'Explain why running Maestro flows in a Java repo with a MaestroRunner interface, two adapters, and a factory works, and how every flow becomes a separate test in JUnit 5.',
  keywords: [['maestrorunner', 'arayüz', 'arayuz', 'interface'], ['local', 'lokal', 'browserstack', 'adaptör', 'adaptor', 'adapter'], ['factory', 'fabrika', 'maestro_target'], ['dynamictest', 'testfactory'], ['çıkış kodu', 'cikis kodu', 'exit code', 'xml']],
  minScore: 3,
  modelAnswerTr: "Test sınıfı yalnızca MaestroRunner arayüzünü görür: içeri flow klasörü ve tag verir, dışarı RunResult alır. Lokal adaptör maestro CLI'ını ProcessBuilder ile --format junit vererek çağırır, çıktıyı dosyaya yönlendirir ki süreç kilitlenmesin; sıfır olmayan çıkış kodu istisna değil kırmızı flow demektir ve sonuç XML'den okunur. BrowserStack adaptörü yükler, build başlatır, sorgular ve sonucu aynı RunResult biçimine çevirir. Hangisinin kullanılacağına fabrika MAESTRO_TARGET ortam değişkenine bakarak karar verir; yeni bir hedef yeni bir sınıftır (OCP), test sınıfı değişmez (DIP). JUnit 5'in @TestFactory'si her FlowResult için ayrı bir DynamicTest üretir, böylece Azure Tests'te her flow ayrı bir satırdır. Seçici ve bekleme mantığı Java'ya taşınmaz, flow'da kalır.",
  modelAnswerEn: 'The test class only sees the MaestroRunner interface: it passes in a flows folder and tags and gets RunResult back. The local adapter calls the maestro CLI with ProcessBuilder and --format junit, redirecting output to a file so the process does not lock up; a non-zero exit code is not an exception but red flows, and the result is read from the XML. The BrowserStack adapter uploads, starts the build, polls, and turns the result into the same RunResult shape. The factory decides which one to use by looking at the MAESTRO_TARGET environment variable; a new target is a new class (OCP), and the test class does not change (DIP). JUnit 5\'s @TestFactory produces a separate DynamicTest for every FlowResult, so every flow is a separate row in Azure Tests. Selector and waiting logic do not move into Java; they stay in the flow.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🚀 10 — Pipeline: Azure, Allure, Grafana
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: bir gece koşumu, üç hedef ────────────────────────────────────────
const pipelineFanOutFilm = {
  type: 'video-scene',
  id: 'maestro-pipeline-fan-out-film',
  title: {
    tr: '🎬 Bir Gece Koşumu, Tek XML, Üç Hedef',
    en: '🎬 One Nightly Run, One XML, Three Destinations',
  },
  xpReward: 14,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'cron',    emoji: '🌙', label: { tr: 'schedules: 01:00',      en: 'schedules: 01:00' },      color: '#6366f1' },
    { id: 'mvn',     emoji: '☕', label: { tr: 'mvn test',              en: 'mvn test' },              color: '#0ea5e9' },
    { id: 'xml',     emoji: '📄', label: { tr: 'TEST-*.xml',            en: 'TEST-*.xml' },            color: '#ef4444' },
    { id: 'azure',   emoji: '✅', label: { tr: 'Azure Tests',           en: 'Azure Tests' },           color: '#2563eb' },
    { id: 'allure',  emoji: '📊', label: { tr: 'Allure',                en: 'Allure' },                color: '#22c55e' },
    { id: 'grafana', emoji: '📈', label: { tr: 'PostgreSQL + Grafana',  en: 'PostgreSQL + Grafana' },  color: '#f59e0b' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Saat 01:00\'de zamanlanmış tetikleyici çalışır. Build.Reason değişkeni "Schedule" olduğu için yalnızca gece stage\'i koşar: web regression ve BrowserStack\'te mobil regression.',
        en: 'At 01:00 the scheduled trigger fires. Because the Build.Reason variable is "Schedule", only the nightly stage runs: web regression and mobile regression on BrowserStack.',
      },
      positions: {
        cron: { x: 50, y: 50, scale: 1.25, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Maven testleri koşturur; Maestro flow\'ları JUnit\'te DynamicTest olduğu için web, API ve mobil sonuçlar AYNI Surefire raporuna, TEST-*.xml dosyalarına düşer.',
        en: 'Maven runs the tests; because the Maestro flows are DynamicTests in JUnit, web, API, and mobile results all land in the SAME Surefire report, the TEST-*.xml files.',
      },
      positions: {
        cron: { x: 18, y: 50, scale: 0.9 },
        mvn: { x: 50, y: 50, scale: 1.2, pulse: true },
        xml: { x: 82, y: 50, scale: 1.0 },
      },
      beams: [{ from: 'cron', to: 'mvn' }, { from: 'mvn', to: 'xml', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Testler kırmızı bitse bile sonraki adımlar koşmalıdır: condition: succeededOrFailed(). Bu satır yoksa pipeline ilk kırmızı testte durur ve rapor hiç yayınlanmaz; yani en çok ihtiyaç duyulan gece rapor kaybolur.',
        en: 'Even if the tests end red, the next steps must run: condition: succeededOrFailed(). Without that line the pipeline stops at the first red test and the report is never published; the report is lost exactly on the night it is needed most.',
      },
      positions: {
        xml: { x: 50, y: 50, scale: 1.3, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Hedef 1 — Azure Tests: PublishTestResults@2 XML\'i okur; pipeline\'ın Tests sekmesinde geçti/kaldı tablosu, kırmızı testlerin mesajı ve önceki koşumla farkı görünür.',
        en: 'Destination 1 — Azure Tests: PublishTestResults@2 reads the XML; the pipeline\'s Tests tab shows the passed/failed table, the red tests\' messages, and the difference from the previous run.',
      },
      positions: {
        xml: { x: 22, y: 50, scale: 1.0 },
        azure: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'xml', to: 'azure', color: '#2563eb' }],
    },
    {
      caption: {
        tr: 'Hedef 2 — Allure: allure-jupiter aynı koşumdan allure-results üretir, rapor pipeline artefaktı olarak saklanır. Koşum detayı, adımlar ve ekler buradadır.',
        en: 'Destination 2 — Allure: allure-jupiter produces allure-results from the same run, and the report is kept as a pipeline artifact. The run detail, steps, and attachments live here.',
      },
      positions: {
        xml: { x: 22, y: 50, scale: 1.0 },
        allure: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'xml', to: 'allure', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Hedef 3 — Trend: küçük bir adım XML\'i ayrıştırıp her test için bir satırı PostgreSQL\'e yazar; Grafana bu tabloyu okuyarak "son 30 gecede hangi flow ne sıklıkla kırmızı" panosunu çizer. Azure tek koşumu, Grafana zamanı gösterir.',
        en: 'Destination 3 — Trend: a small step parses the XML and writes one row per test into PostgreSQL; Grafana reads that table to draw the "which flow went red how often over the last 30 nights" panel. Azure shows a single run; Grafana shows time.',
      },
      positions: {
        xml: { x: 22, y: 50, scale: 1.0 },
        grafana: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'xml', to: 'grafana', color: '#f59e0b' }],
    },
  ],
}

// ─── step-animation: üç tetikleyici, üç stage ───────────────────────────────
const triggerMatrixSteps = {
  type: 'step-animation',
  id: 'maestro-pipeline-trigger-steps',
  title: {
    tr: 'Adım Adım: Hangi Tetikleyici Hangi Testi Koşturur?',
    en: 'Step by Step: Which Trigger Runs Which Test?',
  },
  steps: [
    { id: 1, icon: '🔀', label: { tr: 'PR açıldı', en: 'A PR is opened' }, detail: { tr: 'Build.Reason = PullRequest. API + web smoke, Docker\'da. Hedef: birkaç dakikada geri bildirim, geliştirici beklerken.', en: 'Build.Reason = PullRequest. API + web smoke, in Docker. Goal: feedback within minutes, while the developer is waiting.' } },
    { id: 2, icon: '✅', label: { tr: 'Merge edildi', en: 'Merged' }, detail: { tr: 'Build.Reason = IndividualCI (ya da BatchedCI). Maestro smoke, KVM\'li agent\'ta Android emülatöründe. Hedef: ana dalı bozan mobil değişikliği aynı gün yakalamak.', en: 'Build.Reason = IndividualCI (or BatchedCI). Maestro smoke, on an Android emulator on a KVM agent. Goal: catch a mobile change that breaks the main branch the same day.' } },
    { id: 3, icon: '🌙', label: { tr: 'Gece', en: 'Night' }, detail: { tr: 'Build.Reason = Schedule. Web + mobil regression, BrowserStack\'te gerçek cihazlarda. Hedef: kapsam; süre önemli değil, kimse beklemiyor.', en: 'Build.Reason = Schedule. Web + mobile regression, on real devices on BrowserStack. Goal: coverage; duration does not matter, nobody is waiting.' } },
    { id: 4, icon: '📄', label: { tr: 'Her durumda rapor', en: 'A report in every case' }, detail: { tr: 'Üç stage de testten sonra succeededOrFailed() koşuluyla sonuç yayınlar; kırmızı bir koşum raporsuz kalmaz.', en: 'All three stages publish results after the tests with the succeededOrFailed() condition; a red run is never left without a report.' } },
    { id: 5, icon: '⚖️', label: { tr: 'Takas', en: 'The trade-off' }, detail: { tr: 'Hız ile kapsam arasındaki takas: ne kadar sık koşuyorsa o kadar küçük ve hızlı; ne kadar seyrek koşuyorsa o kadar geniş.', en: 'The trade-off between speed and coverage: the more often it runs, the smaller and faster it is; the less often, the broader.' } },
  ],
}

// ─── challenge (order-sort): stage içi adım sırası ──────────────────────────
const pipelineOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-pipeline-stage-order',
  question: {
    tr: 'Gece stage\'inin adımlarını doğru sıraya koy.',
    en: 'Put the steps of the nightly stage in the right order.',
  },
  items: [
    { id: '1', text: { tr: 'Gizli değerleri değişken grubundan al', en: 'Take the secrets from the variable group' }, order: 1 },
    { id: '2', text: { tr: 'mvn test (MAESTRO_TARGET=browserstack)', en: 'mvn test (MAESTRO_TARGET=browserstack)' }, order: 2 },
    { id: '3', text: { tr: 'PublishTestResults@2, succeededOrFailed()', en: 'PublishTestResults@2, succeededOrFailed()' }, order: 3 },
    { id: '4', text: { tr: 'Allure raporunu artefakt olarak yayınla', en: 'Publish the Allure report as an artifact' }, order: 4 },
    { id: '5', text: { tr: 'Sonuçları PostgreSQL\'e yaz', en: 'Write the results to PostgreSQL' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: PublishTestResults adımını tamamla ────────────────────
const pipelinePractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-pipeline',
  id: 'maestro-pipeline-publish-practice',
  label: {
    tr: 'Kendin Dene: Kırmızı Gecede de Raporu Yayınla',
    en: 'Try It Yourself: Publish the Report on a Red Night Too',
  },
  language: 'yaml',
  task: {
    tr: 'TODO satırına, Surefire raporlarını JUnit biçiminde yayınlayan PublishTestResults@2 görevini yaz. Testler kırmızı olsa da koşmasını sağlayan koşulu, koşuma bir başlık vermeyi ve kırmızı testlerde adımın da kırmızı olmasını unutma.',
    en: 'In the TODO line, write the PublishTestResults@2 task that publishes the Surefire reports in JUnit format. Do not forget the condition that makes it run even if the tests are red, giving the run a title, and turning the step red when tests fail.',
  },
  explanation: {
    tr: 'Gerçek bir pipeline yok; amaç, raporun yalnızca yeşil gecelerde değil en çok gerektiği kırmızı gecelerde de yayınlandığı adımı elle yazmak. Maven adımı kırmızı biterse koşulsuz bir yayın adımı hiç çalışmaz.',
    en: 'There is no real pipeline; the goal is to write by hand the step that publishes the report not only on green nights but also on the red nights when it is needed most. If the Maven step ends red, an unconditional publish step never runs.',
  },
  code: {
    tr: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobil regression
    env:
      MAESTRO_TARGET: browserstack
      # Gizli değişkenler ortama kendiliğinden gelmez: açıkça eşle
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Testler kırmızı olsa da rapor yayınlansın
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      testRunTitle: Gece mobil regression
      failTaskOnFailedTests: true`,
    en: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobile regression
    env:
      MAESTRO_TARGET: browserstack
      # Secret variables do not reach the environment by themselves: map them explicitly
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Publish the report even if the tests are red
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      testRunTitle: Nightly mobile regression
      failTaskOnFailedTests: true`,
  },
  starterCode: {
    tr: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobil regression
    env:
      MAESTRO_TARGET: browserstack
      # Gizli değişkenler ortama kendiliğinden gelmez: açıkça eşle
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Testler kırmızı olsa da rapor yayınlansın
  TODO`,
    en: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobile regression
    env:
      MAESTRO_TARGET: browserstack
      # Secret variables do not reach the environment by themselves: map them explicitly
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Publish the report even if the tests are red
  TODO`,
  },
  solutionCode: {
    tr: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobil regression
    env:
      MAESTRO_TARGET: browserstack
      # Gizli değişkenler ortama kendiliğinden gelmez: açıkça eşle
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Testler kırmızı olsa da rapor yayınlansın
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      testRunTitle: Gece mobil regression
      failTaskOnFailedTests: true`,
    en: `steps:
  - script: mvn -B test -Dgroups=mobile
    displayName: Mobile regression
    env:
      MAESTRO_TARGET: browserstack
      # Secret variables do not reach the environment by themselves: map them explicitly
      BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
  # Publish the report even if the tests are red
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      testRunTitle: Nightly mobile regression
      failTaskOnFailedTests: true`,
  },
  expected: {
    tr: 'Maven adımı kırmızı bitse bile sonuçlar Tests sekmesine yayınlanır, koşum adıyla ayırt edilir ve kırmızı testler yayın adımını da kırmızı yapar.',
    en: 'Even if the Maven step ends red, the results are published to the Tests tab, told apart by the run title, and red tests turn the publish step red too.',
  },
  hints: [
    { tr: 'Görevin koşulu, görev adıyla aynı girinti seviyesinde ayrı bir anahtardır; inputs bloğunun içine girmez.', en: 'The task\'s condition is a separate key at the same indentation level as the task name; it does not go inside the inputs block.' },
    { tr: 'Surefire dosyalarının adı TEST- ile başlar; desen tüm alt klasörlerde aramalıdır.', en: 'Surefire file names start with TEST-; the pattern must search all subfolders.' },
    { tr: 'Koşum başlığı ve kırmızı testlerde görevi kırmızı yapan bayrak da inputs altındaki anahtarlardır.', en: 'The run title and the flag that turns the task red on failed tests are also keys under inputs.' },
  ],
  xpReward: 12,
}

const pipelineSection = {
  title: { tr: '🚀 Pipeline: Azure, Allure, Grafana', en: '🚀 Pipeline: Azure, Allure, Grafana' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🏥',
      content: {
        tr: "Bir test pipeline'ı, hastanedeki üç farklı kontrole benzer: acilde nabız ve tansiyon (PR'da dakikalar süren smoke), serviste günlük vizit (merge sonrası mobil smoke) ve yıllık kapsamlı check-up (gece regression). Üç sonuç da aynı hasta dosyasına yazılır; ama doktor dosyayı üç farklı açıdan okur: bugün ne durumda (Azure Tests), bu muayenede tam olarak ne bulundu (Allure), son bir yılda neler değişti (Grafana). Peki her şeyi her PR'da koşmak daha güvenli değil mi? Değil: 40 dakikalık bir PR kontrolü geliştiricinin beklemeyi bırakıp başka işe geçmesi, sonucu da saatler sonra görmesi demektir. Geri bildirim ne kadar geç gelirse o kadar pahalıdır. Java tarafındaki karşılık Maven'ın yaşam döngüsünden tanıdıktır: hızlı birim testleri test fazında, uzun entegrasyon testleri failsafe ile verify fazında koşar; aynı ayrım burada tetikleyici düzeyinde yapılır. QA bağlamındaki kritik nokta raporun kendisidir: kırmızı bir gecede rapor yayınlanmıyorsa ya da trend tutulmuyorsa, \"bu flow son iki haftada dört kez düştü\" gibi en değerli bilgi hiç oluşmaz ve her kırmızı yeni bir sürprizmiş gibi incelenir.",
        en: 'A test pipeline is like three different checks in a hospital: pulse and blood pressure in the emergency room (a smoke run of a few minutes on PR), the daily ward round (mobile smoke after merge), and the yearly comprehensive check-up (nightly regression). All three results are written into the same patient file, but the doctor reads the file from three angles: how things stand today (Azure Tests), what exactly was found in this examination (Allure), and what has changed over the last year (Grafana). So is running everything on every PR not safer? It is not: a 40-minute PR check means the developer stops waiting, moves on to something else, and sees the result hours later. The later feedback arrives, the more expensive it is. The Java parallel is familiar from Maven\'s lifecycle: fast unit tests run in the test phase, long integration tests run with failsafe in the verify phase; the same split happens here at the trigger level. The critical QA point is the report itself: if no report is published on a red night or no trend is kept, the most valuable information, like "this flow failed four times in the last two weeks", never comes into being, and every red is examined as if it were a new surprise.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🗓️ Koşum Matrisi', en: '🗓️ The Run Matrix' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Tetikleyici (Build.Reason)', en: 'Trigger (Build.Reason)' },
        { tr: 'Ne koşar', en: 'What runs' },
        { tr: 'Nerede', en: 'Where' },
        { tr: 'Hedef süre', en: 'Target duration' },
      ],
      rows: [
        ['PullRequest', { tr: 'API + web smoke', en: 'API + web smoke' }, { tr: 'Docker, Microsoft-hosted agent', en: 'Docker, Microsoft-hosted agent' }, { tr: 'Birkaç dakika', en: 'A few minutes' }],
        ['IndividualCI / BatchedCI', { tr: 'Maestro smoke', en: 'Maestro smoke' }, { tr: 'Android emülatörü, KVM\'li agent', en: 'Android emulator, KVM agent' }, { tr: 'Çeyrek saatin altında', en: 'Under a quarter of an hour' }],
        ['Schedule', { tr: 'Web + mobil regression', en: 'Web + mobile regression' }, { tr: 'BrowserStack gerçek cihazlar', en: 'BrowserStack real devices' }, { tr: 'Sınır yok, kimse beklemiyor', en: 'No limit, nobody is waiting' }],
      ],
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'azure-pipelines.yml: tetikleyiciler ve üç stage', en: 'azure-pipelines.yml: triggers and three stages' },
      code: {
        tr: `trigger:
  branches:
    include: [main]

schedules:
  - cron: "0 1 * * *"        # her gece 01:00 (UTC)
    displayName: Gece regression
    branches:
      include: [main]
    always: true             # kod değişmese de koş

variables:
  # Gizli değerler (BrowserStack anahtarı, veritabanı parolası) burada
  - group: mobil-test-gizli

stages:
  - stage: PrSmoke
    condition: eq(variables['Build.Reason'], 'PullRequest')
    jobs:
      - job: ApiWeb
        pool: { vmImage: ubuntu-latest }
        steps:
          - script: mvn -B test -Dgroups=smoke
          - template: sonuclari-yayinla.yml

  - stage: MobilSmoke
    condition: in(variables['Build.Reason'], 'IndividualCI', 'BatchedCI')
    jobs:
      - job: Emulator
        # KVM'li kendi agent havuzumuz
        pool: { name: mobil-kvm-havuzu }
        steps:
          - script: ./scripts/emulatoru-baslat.sh
          - script: mvn -B test -Dgroups=mobile
            env: { MAESTRO_TARGET: local }
          - template: sonuclari-yayinla.yml

  - stage: GeceRegression
    condition: eq(variables['Build.Reason'], 'Schedule')
    jobs:
      - job: WebMobil
        pool: { vmImage: ubuntu-latest }
        steps:
          # @Tag("regression") taşıyan web ve mobil test sınıfları
          - script: mvn -B test -Dgroups=regression
            env:
              MAESTRO_TARGET: browserstack
              BROWSERSTACK_USERNAME: $(BROWSERSTACK_USERNAME)
              BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
          - template: sonuclari-yayinla.yml`,
        en: `trigger:
  branches:
    include: [main]

schedules:
  - cron: "0 1 * * *"        # every night at 01:00 (UTC)
    displayName: Nightly regression
    branches:
      include: [main]
    always: true             # run even if the code did not change

variables:
  # Secrets (BrowserStack key, database password) live here
  - group: mobile-test-secrets

stages:
  - stage: PrSmoke
    condition: eq(variables['Build.Reason'], 'PullRequest')
    jobs:
      - job: ApiWeb
        pool: { vmImage: ubuntu-latest }
        steps:
          - script: mvn -B test -Dgroups=smoke
          - template: publish-results.yml

  - stage: MobileSmoke
    condition: in(variables['Build.Reason'], 'IndividualCI', 'BatchedCI')
    jobs:
      - job: Emulator
        # Our own agent pool with KVM
        pool: { name: mobile-kvm-pool }
        steps:
          - script: ./scripts/start-emulator.sh
          - script: mvn -B test -Dgroups=mobile
            env: { MAESTRO_TARGET: local }
          - template: publish-results.yml

  - stage: NightlyRegression
    condition: eq(variables['Build.Reason'], 'Schedule')
    jobs:
      - job: WebMobile
        pool: { vmImage: ubuntu-latest }
        steps:
          # Web and mobile test classes carrying @Tag("regression")
          - script: mvn -B test -Dgroups=regression
            env:
              MAESTRO_TARGET: browserstack
              BROWSERSTACK_USERNAME: $(BROWSERSTACK_USERNAME)
              BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
          - template: publish-results.yml`,
      },
    },
    {
      type: 'callout',
      color: 'amber',
      emoji: '🔀',
      title: { tr: 'Azure Repos Kullanıyorsan: PR Tetikleyicisi YAML\'da Değil', en: 'If You Use Azure Repos: The PR Trigger Is Not in YAML' },
      content: {
        tr: 'YAML\'daki pr: anahtarı GitHub ve Bitbucket depoları içindir. Kod Azure Repos Git\'teyse PR koşumu, main dalının branch policy ayarlarında "Build validation" olarak tanımlanır; YAML\'a pr: yazmak orada etkisizdir. İki durumda da koşum Build.Reason = PullRequest ile gelir, yani yukarıdaki stage koşulları aynen çalışır. Zamanlanmış saatler UTC\'dir; Türkiye saatiyle 04:00 için cron\'a 01:00 yazılır.',
        en: 'The pr: key in YAML is for GitHub and Bitbucket repos. If the code is in Azure Repos Git, the PR run is defined as "Build validation" in the branch policy settings of the main branch; writing pr: in YAML has no effect there. In both cases the run arrives with Build.Reason = PullRequest, so the stage conditions above work as they are. Scheduled times are UTC; plan the cron expression for your own time zone accordingly.',
      },
    },
    {
      type: 'heading',
      text: { tr: '📤 Sonuçları Üç Yere Yayınlamak', en: '📤 Publishing Results to Three Places' },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'sonuclari-yayinla.yml: her stage\'in ortak son adımları', en: 'publish-results.yml: the shared last steps of every stage' },
      code: {
        tr: `steps:
  # 1) Azure Tests: geçti/kaldı tablosu
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      mergeTestResults: true
      testRunTitle: $(System.StageName)
      failTaskOnFailedTests: true

  # 2) Allure: koşum detayı; rapor artefakt olarak saklanır
  - script: allure generate target/allure-results -o target/allure-report --clean
    condition: succeededOrFailed()
  - task: PublishPipelineArtifact@1
    condition: succeededOrFailed()
    inputs:
      targetPath: target/allure-report
      artifact: allure-$(System.StageName)

  # Maestro kanıtları (ekran görüntüleri, log) da saklansın
  - task: PublishPipelineArtifact@1
    condition: succeededOrFailed()
    inputs:
      targetPath: target/maestro
      artifact: maestro-kanit-$(System.StageName)

  # 3) Trend: her test için bir satır PostgreSQL'e
  - script: python3 scripts/junit_to_pg.py target/surefire-reports
    condition: succeededOrFailed()
    env:
      PG_DSN: $(TREND_DB_DSN)`,
        en: `steps:
  # 1) Azure Tests: the passed/failed table
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs:
      testResultsFormat: JUnit
      testResultsFiles: '**/TEST-*.xml'
      mergeTestResults: true
      testRunTitle: $(System.StageName)
      failTaskOnFailedTests: true

  # 2) Allure: the run detail; the report is kept as an artifact
  - script: allure generate target/allure-results -o target/allure-report --clean
    condition: succeededOrFailed()
  - task: PublishPipelineArtifact@1
    condition: succeededOrFailed()
    inputs:
      targetPath: target/allure-report
      artifact: allure-$(System.StageName)

  # Keep the Maestro evidence (screenshots, log) too
  - task: PublishPipelineArtifact@1
    condition: succeededOrFailed()
    inputs:
      targetPath: target/maestro
      artifact: maestro-evidence-$(System.StageName)

  # 3) Trend: one row per test into PostgreSQL
  - script: python3 scripts/junit_to_pg.py target/surefire-reports
    condition: succeededOrFailed()
    env:
      PG_DSN: $(TREND_DB_DSN)`,
      },
    },
    {
      type: 'text',
      content: {
        tr: "Allure tarafı Java'da kurulur: pom.xml'e allure-jupiter bağımlılığı eklenince JUnit testleri koşarken target/allure-results klasörüne sonuç dosyaları yazılır. Maestro flow'ları DynamicTest olduğu için orada da flow başına ayrı bir test olarak görünür; böylece mobil sonuçlar için ayrı bir Allure kurulumu gerekmez. Akıl yürütme sorusu: Azure Tests zaten geçti/kaldı gösteriyorken Allure'a neden ihtiyaç var? Azure tek bir koşumun tablosunu verir; Allure aynı koşumun içine girer: adımlar, ekler, ortam bilgisi. İkisi aynı soruyu cevaplamaz.",
        en: 'The Allure side is set up in Java: once the allure-jupiter dependency is added to pom.xml, result files are written to the target/allure-results folder while the JUnit tests run. Because the Maestro flows are DynamicTests, they show up there as a separate test per flow too; so no separate Allure setup is needed for mobile results. Reasoning question: Azure Tests already shows passed/failed, so why do we need Allure? Azure gives the table of a single run; Allure goes inside that same run: steps, attachments, environment info. The two do not answer the same question.',
      },
    },
    {
      type: 'heading',
      text: { tr: '📈 Trend: PostgreSQL ve Grafana', en: '📈 Trend: PostgreSQL and Grafana' },
    },
    {
      type: 'code',
      language: 'sql',
      title: { tr: 'test_runs tablosu', en: 'The test_runs table' },
      code: {
        tr: `-- Her koşumda her test için bir satır
CREATE TABLE IF NOT EXISTS test_runs (
    id           BIGSERIAL PRIMARY KEY,
    run_id       TEXT        NOT NULL,   -- pipeline koşum numarası
    stage        TEXT        NOT NULL,   -- PrSmoke / MobilSmoke / GeceRegression
    suite        TEXT        NOT NULL,   -- testsuite adı
    test_name    TEXT        NOT NULL,   -- flow ya da test adı
    passed       BOOLEAN     NOT NULL,
    duration_ms  INTEGER,
    started_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Trend sorguları test adına ve zamana göre süzer
CREATE INDEX IF NOT EXISTS ix_test_runs_name_time ON test_runs (test_name, started_at);`,
        en: `-- One row per test in every run
CREATE TABLE IF NOT EXISTS test_runs (
    id           BIGSERIAL PRIMARY KEY,
    run_id       TEXT        NOT NULL,   -- pipeline run number
    stage        TEXT        NOT NULL,   -- PrSmoke / MobileSmoke / NightlyRegression
    suite        TEXT        NOT NULL,   -- testsuite name
    test_name    TEXT        NOT NULL,   -- flow or test name
    passed       BOOLEAN     NOT NULL,
    duration_ms  INTEGER,
    started_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Trend queries filter by test name and time
CREATE INDEX IF NOT EXISTS ix_test_runs_name_time ON test_runs (test_name, started_at);`,
      },
    },
    {
      type: 'code',
      language: 'python',
      title: { tr: 'scripts/junit_to_pg.py: XML\'den satıra', en: 'scripts/junit_to_pg.py: from XML to rows' },
      code: {
        tr: `import glob, os, sys
import xml.etree.ElementTree as ET
import psycopg  # pip install "psycopg[binary]"

rapor_klasoru = sys.argv[1]
satirlar = []
for dosya in glob.glob(os.path.join(rapor_klasoru, "TEST-*.xml")):
    kok = ET.parse(dosya).getroot()
    # Kök <testsuite> da olabilir <testsuites> da: ikisini de gez
    for suite in kok.iter("testsuite"):
        for tc in suite.iter("testcase"):
            kirmizi = tc.find("failure") is not None or tc.find("error") is not None
            sure_ms = int(float(tc.get("time", "0")) * 1000)
            satirlar.append((os.environ["BUILD_BUILDID"], os.environ["SYSTEM_STAGENAME"],
                             suite.get("name"), tc.get("name"), not kirmizi, sure_ms))

# Parola koda yazılmaz: bağlantı dizesi pipeline'ın gizli değişkeninden gelir
with psycopg.connect(os.environ["PG_DSN"]) as baglanti:
    baglanti.cursor().executemany(
        "INSERT INTO test_runs (run_id, stage, suite, test_name, passed, duration_ms)"
        " VALUES (%s, %s, %s, %s, %s, %s)", satirlar)
print(f"{len(satirlar)} satır yazıldı")`,
        en: `import glob, os, sys
import xml.etree.ElementTree as ET
import psycopg  # pip install "psycopg[binary]"

report_dir = sys.argv[1]
rows = []
for path in glob.glob(os.path.join(report_dir, "TEST-*.xml")):
    root = ET.parse(path).getroot()
    # The root can be <testsuite> or <testsuites>: walk both
    for suite in root.iter("testsuite"):
        for tc in suite.iter("testcase"):
            red = tc.find("failure") is not None or tc.find("error") is not None
            duration_ms = int(float(tc.get("time", "0")) * 1000)
            rows.append((os.environ["BUILD_BUILDID"], os.environ["SYSTEM_STAGENAME"],
                         suite.get("name"), tc.get("name"), not red, duration_ms))

# The password is not written into code: the connection string comes from the pipeline's secret variable
with psycopg.connect(os.environ["PG_DSN"]) as conn:
    conn.cursor().executemany(
        "INSERT INTO test_runs (run_id, stage, suite, test_name, passed, duration_ms)"
        " VALUES (%s, %s, %s, %s, %s, %s)", rows)
print(f"{len(rows)} rows written")`,
      },
    },
    {
      type: 'code',
      language: 'sql',
      title: { tr: 'Grafana paneli: flow başına günlük başarı oranı', en: 'Grafana panel: daily pass rate per flow' },
      code: {
        tr: `-- Grafana'nın PostgreSQL veri kaynağında çalışır
-- $__timeFilter panelin seçili zaman aralığını uygular
SELECT
  $__timeGroupAlias(started_at, '1d'),
  test_name AS metric,
  ROUND(100.0 * AVG(CASE WHEN passed THEN 1 ELSE 0 END), 1) AS basari_orani
FROM test_runs
WHERE $__timeFilter(started_at)
  AND stage = 'GeceRegression'
GROUP BY 1, test_name
ORDER BY 1;`,
        en: `-- Runs on Grafana's PostgreSQL data source
-- $__timeFilter applies the panel's selected time range
SELECT
  $__timeGroupAlias(started_at, '1d'),
  test_name AS metric,
  ROUND(100.0 * AVG(CASE WHEN passed THEN 1 ELSE 0 END), 1) AS pass_rate
FROM test_runs
WHERE $__timeFilter(started_at)
  AND stage = 'NightlyRegression'
GROUP BY 1, test_name
ORDER BY 1;`,
      },
    },
    {
      type: 'callout',
      color: 'blue',
      emoji: '📊',
      title: { tr: 'JMeter Sayfasındaki Grafana\'dan Farkı', en: 'How It Differs from the Grafana on the JMeter Page' },
      content: {
        tr: 'JMeter sayfasındaki Grafana anlatımı, tek bir yük testinin saniye saniye metriklerini (yanıt süresi, istek sayısı) zaman serisi veritabanı InfluxDB\'ye akıtır. Buradaki amaç farklıdır: her gece bir satır, her test için bir sonuç. Soru "bu koşum ne kadar hızlı" değil, "bu flow son 30 gecede kaç kez kırmızı oldu" sorusudur. Bu yüzden ilişkisel bir tablo ve SQL yeterlidir. Grafana iki durumda da yalnızca okuyan taraftır.',
        en: 'The Grafana explanation on the JMeter page streams the second-by-second metrics of a single load test (response time, request count) into the time-series database InfluxDB. The goal here is different: one row per night, one result per test. The question is not "how fast was this run" but "how many times did this flow go red over the last 30 nights". That is why a relational table and SQL are enough. In both cases Grafana is only the reading side.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Tek Parça, Üç Fotoğraf', en: 'Think in LEGO: One Model, Three Photos' },
      content: {
        tr: 'Her gece bitirdiğin LEGO modelinin üç fotoğrafını çekiyorsun: biri "bitti mi, eksik parça var mı" listesi için (Azure Tests), biri yakından detay çekimi (Allure), biri de rafındaki önceki modellerle yan yana, aylık albüme (Grafana). Model kırık bittiği gece fotoğraf çekmeyi atlarsan (succeededOrFailed yoksa) albüm yalnızca başarılı geceleri gösterir ve her şey yolunda gibi görünür. İkinci oyun: hızlı kontroller kapıdaki küçük kutudur, gece regression ise büyük saklama kutusudur; ikisini aynı anda açmaya çalışmak sabah oyuna geç başlamak demektir.',
        en: 'Every night you take three photos of the LEGO model you finished: one for the "is it done, are pieces missing" list (Azure Tests), one close-up detail shot (Allure), and one side by side with the previous models on your shelf for the monthly album (Grafana). If you skip the photos on the night the model ends broken (no succeededOrFailed), the album shows only successful nights and everything looks fine. Second game: the quick checks are the small box by the door, and the nightly regression is the big storage box; trying to open both at once means starting play late in the morning.',
      },
    },
    pipelineFanOutFilm,
    triggerMatrixSteps,
    pipelineOrderChallenge,
    pipelinePractice,
    {
      type: 'quiz',
      question: {
        tr: 'Gece regression\'ı kırmızı bitti ama Tests sekmesinde hiçbir sonuç yok. YAML\'da en olası eksik nedir?',
        en: 'The nightly regression ended red, but there are no results in the Tests tab. What is most likely missing from the YAML?',
      },
      options: [
        { id: 'a', text: { tr: 'PublishTestResults@2 adımında condition: succeededOrFailed()', en: 'condition: succeededOrFailed() on the PublishTestResults@2 step' } },
        { id: 'b', text: { tr: 'schedules altında always: true', en: 'always: true under schedules' } },
        { id: 'c', text: { tr: 'trigger bloğu', en: 'The trigger block' } },
        { id: 'd', text: { tr: 'Allure bağımlılığı', en: 'The Allure dependency' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Varsayılan koşul önceki adımların başarılı olmasıdır. Maven adımı kırmızı bitince koşulsuz yayın adımı atlanır; rapor tam ihtiyaç duyulan gece kaybolur.',
        en: 'The default condition is that the previous steps succeeded. When the Maven step ends red, an unconditional publish step is skipped; the report is lost on exactly the night it is needed.',
      },
      retryQuestion: {
        question: {
          tr: 'BrowserStack anahtarı değişken grubunda gizli olarak tanımlı ama betik onu boş okuyor. Ne eksik?',
          en: 'The BrowserStack key is defined as secret in the variable group, but the script reads it as empty. What is missing?',
        },
        options: [
          { id: 'a', text: { tr: 'Adımın env bloğunda gizli değişkenin açıkça eşlenmesi', en: 'Mapping the secret variable explicitly in the step\'s env block' } },
          { id: 'b', text: { tr: 'Anahtarın YAML\'a açık metin olarak yazılması', en: 'Writing the key into the YAML as plain text' } },
          { id: 'c', text: { tr: 'Değişken grubunun silinmesi', en: 'Deleting the variable group' } },
          { id: 'd', text: { tr: 'Pipeline\'ın yeniden adlandırılması', en: 'Renaming the pipeline' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Azure, gizli değişkenleri betiklere ortam değişkeni olarak kendiliğinden vermez. Adımın env bloğunda BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY) gibi açıkça eşlemek gerekir.',
          en: 'Azure does not hand secret variables to scripts as environment variables automatically. They must be mapped explicitly in the step\'s env block, like BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY).',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Bir ekip tüm web ve mobil regression\'ı her PR\'da koşturmak istiyor. Bu kararın en büyük bedeli nedir?',
        en: 'A team wants to run the whole web and mobile regression on every PR. What is the biggest cost of that decision?',
      },
      options: [
        { id: 'a', text: { tr: 'Geri bildirim geç gelir; geliştirici beklemeyi bırakır ve sonucu saatler sonra görür', en: 'Feedback arrives late; the developer stops waiting and sees the result hours later' } },
        { id: 'b', text: { tr: 'Hiçbir bedeli yoktur; daha çok test her zaman daha iyidir', en: 'There is no cost; more tests are always better' } },
        { id: 'c', text: { tr: 'Raporlar yayınlanamaz', en: 'Reports cannot be published' } },
        { id: 'd', text: { tr: 'Tag\'ler çalışmaz', en: 'Tags stop working' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Sık koşan kontrol küçük ve hızlı olmalıdır. Uzun suite\'i PR\'a koymak bulut kotasını da hızla tüketir; geniş kapsam kimsenin beklemediği gece koşumunun işidir.',
        en: 'A check that runs often must be small and fast. Putting the long suite on PRs also burns the cloud quota quickly; broad coverage is the job of the nightly run nobody waits for.',
      },
      retryQuestion: {
        question: {
          tr: 'Azure Tests zaten geçti/kaldı gösteriyorken trend için ayrı bir PostgreSQL + Grafana neden kurulur?',
          en: 'Since Azure Tests already shows passed/failed, why set up a separate PostgreSQL + Grafana for trends?',
        },
        options: [
          { id: 'a', text: { tr: 'Tek koşumu değil zamanı göstermek için: hangi flow son 30 gecede ne sıklıkla kırmızı oldu', en: 'To show time rather than a single run: which flow went red how often over the last 30 nights' } },
          { id: 'b', text: { tr: 'Azure Tests kırmızı testleri göstermediği için', en: 'Because Azure Tests does not show red tests' } },
          { id: 'c', text: { tr: 'JUnit XML başka türlü okunamadığı için', en: 'Because JUnit XML cannot be read any other way' } },
          { id: 'd', text: { tr: 'Allure\'un yerine geçmesi için', en: 'To replace Allure' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Kalıcı bir tablo, "bu flow ara sıra düşüyor" gibi örüntüleri görünür yapar ve flaky flow\'ları sayıyla gösterir. Sorgu ve pano ekibin kendisine aittir; hangi soruyu soracağına sen karar verirsin.',
          en: 'A persistent table makes patterns like "this flow fails now and then" visible and shows flaky flows with numbers. The query and the dashboard belong to the team; you decide which question to ask.',
        },
      },
    },
  ],
}

const pipelineFeynman = {
  sectionIndex: 13,
  promptTr: 'PR, merge ve gece tetikleyicilerinde neden farklı testlerin koştuğunu, raporun neden succeededOrFailed() ile yayınlandığını ve aynı JUnit XML\'in Azure Tests, Allure ve Grafana\'ya nasıl gittiğini anlat.',
  promptEn: 'Explain why different tests run on PR, merge, and nightly triggers, why the report is published with succeededOrFailed(), and how the same JUnit XML reaches Azure Tests, Allure, and Grafana.',
  keywords: [['pullrequest', 'pr', 'schedule', 'gece', 'nightly', 'build.reason'], ['succeededorfailed', 'kırmızı', 'kirmizi', 'red'], ['publishtestresults', 'azure tests'], ['allure'], ['grafana', 'postgresql', 'trend']],
  minScore: 3,
  modelAnswerTr: "Sık koşan kontrol küçük ve hızlı olmalı: PR'da birkaç dakikalık API + web smoke, merge sonrası emülatörde Maestro smoke, gece ise BrowserStack'te geniş regression koşar; stage'leri Build.Reason değeriyle (PullRequest, IndividualCI, Schedule) ayırırım. Testler kırmızı bitince sonraki adımlar varsayılan olarak atlanır, bu yüzden yayın adımlarına condition: succeededOrFailed() koyarım; yoksa rapor en gerekli gecede kaybolur. Maestro flow'ları DynamicTest olduğu için Surefire'ın TEST-*.xml dosyalarına düşer; PublishTestResults@2 bunları Azure Tests'e, allure-jupiter Allure raporuna taşır, küçük bir betik de her test için bir satırı PostgreSQL'e yazar ve Grafana zaman içindeki başarı oranını çizer. Gizli değerler değişken grubundan gelir ve adımın env bloğunda açıkça eşlenir.",
  modelAnswerEn: 'A check that runs often must be small and fast: a few-minute API + web smoke on PR, Maestro smoke on an emulator after merge, and broad regression on BrowserStack at night; I separate the stages by the Build.Reason value (PullRequest, IndividualCI, Schedule). When tests end red, the next steps are skipped by default, so I put condition: succeededOrFailed() on the publish steps; otherwise the report is lost on the night it is needed most. Because the Maestro flows are DynamicTests, they land in Surefire\'s TEST-*.xml files; PublishTestResults@2 carries them to Azure Tests, allure-jupiter to the Allure report, and a small script writes one row per test into PostgreSQL while Grafana draws the pass rate over time. Secrets come from the variable group and are mapped explicitly in the step\'s env block.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🚨 11 — Yaygın Hatalar / Troubleshooting
// ═══════════════════════════════════════════════════════════════════════════

// ─── Film: katman katman teşhis ─────────────────────────────────────────────
const layeredDiagnosisFilm = {
  type: 'video-scene',
  id: 'maestro-troubleshooting-layers-film',
  title: {
    tr: '🎬 Kırmızı Bir Koşum: Sorun Hangi Katmanda?',
    en: '🎬 A Red Run: Which Layer Is the Problem In?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'cli',    emoji: '⌨️', label: { tr: '1. CLI ve Java',     en: '1. CLI and Java' },    color: '#0ea5e9' },
    { id: 'device', emoji: '📱', label: { tr: '2. Cihaz',           en: '2. Device' },          color: '#f59e0b' },
    { id: 'flow',   emoji: '📄', label: { tr: '3. Flow',            en: '3. Flow' },            color: '#8b5cf6' },
    { id: 'app',    emoji: '🐞', label: { tr: '4. Uygulama',        en: '4. App' },             color: '#ef4444' },
    { id: 'shot',   emoji: '🖼️', label: { tr: 'Ekran görüntüsü',    en: 'Screenshot' },         color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Merge sonrası koşum kırmızı. Mesaj "Element not found". İlk refleks seçiciyi değiştirmek. Ama aynı mesaj dört farklı katmandan gelebilir; aşağıdan yukarı elenmezse yanlış yer düzeltilir.',
        en: 'The post-merge run is red. The message is "Element not found". The first reflex is to change the selector. But the same message can come from four different layers; unless they are ruled out from the bottom up, the wrong place gets fixed.',
      },
      positions: {
        cli: { x: 15, y: 50, scale: 0.9 }, device: { x: 38, y: 50, scale: 0.9 },
        flow: { x: 62, y: 50, scale: 0.9 }, app: { x: 85, y: 50, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'Katman 1 — CLI: maestro --version çalışıyor mu, Java 17 mi? Komut hiç başlamıyorsa sorun bu katmandadır ve flow\'a bakmak anlamsızdır. Burada her şey yolunda.',
        en: 'Layer 1 — CLI: does maestro --version work, is it Java 17? If the command never starts, the problem is in this layer, and looking at the flow is pointless. Here everything is fine.',
      },
      positions: {
        cli: { x: 15, y: 50, scale: 1.2, pulse: true }, device: { x: 38, y: 50, scale: 0.9 },
        flow: { x: 62, y: 50, scale: 0.9 }, app: { x: 85, y: 50, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'Katman 2 — Cihaz: adb devices cihazı "device" durumunda gösteriyor mu, açılış bitmiş mi, uygulama kurulu mu? Burası da yolunda.',
        en: 'Layer 2 — Device: does adb devices show the device in the "device" state, has boot finished, is the app installed? This is fine too.',
      },
      positions: {
        cli: { x: 15, y: 50, scale: 0.9, opacity: 0.5 }, device: { x: 38, y: 50, scale: 1.2, pulse: true },
        flow: { x: 62, y: 50, scale: 0.9 }, app: { x: 85, y: 50, scale: 0.9 },
      },
    },
    {
      caption: {
        tr: 'Katman 3 — Flow: hata anındaki ekran görüntüsü açılır. Aranan "Sepete Ekle" butonu ekranda var ama açılan klavyenin altında kalmış. Sorun seçici değil, flow\'daki eksik bir hideKeyboard adımı.',
        en: 'Layer 3 — Flow: the screenshot from the moment of failure is opened. The "Add to Cart" button being searched for is on screen but hidden under the open keyboard. The problem is not the selector but a missing hideKeyboard step in the flow.',
      },
      positions: {
        flow: { x: 40, y: 50, scale: 1.2, pulse: true },
        shot: { x: 76, y: 50, scale: 1.1 },
        cli: { x: 15, y: 50, scale: 0.8, opacity: 0.4 }, device: { x: 15, y: 80, scale: 0.8, opacity: 0.4 },
      },
      beams: [{ from: 'shot', to: 'flow', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Katman 4 hiç açılmadı: uygulama doğru davranıyordu. Ekran görüntüsü bakılmadan seçici değiştirilseydi flow geçmeyecek, ekip de uygulamada olmayan bir bug için ticket açacaktı. Ders: önce kanıta bak, sonra katmanı seç.',
        en: 'Layer 4 was never opened: the app was behaving correctly. Had the selector been changed without looking at the screenshot, the flow would not pass, and the team would have opened a ticket for a bug the app does not have. Lesson: look at the evidence first, then pick the layer.',
      },
      positions: {
        app: { x: 50, y: 50, scale: 1.2 },
        shot: { x: 20, y: 50, scale: 1.0, pulse: true },
      },
    },
  ],
}

// ─── step-animation: teşhis sırası ──────────────────────────────────────────
const diagnosisOrderSteps = {
  type: 'step-animation',
  id: 'maestro-troubleshooting-order-steps',
  title: {
    tr: 'Adım Adım: Kırmızıyı Katman Katman Ele',
    en: 'Step by Step: Rule Out the Red Layer by Layer',
  },
  steps: [
    { id: 1, icon: '⌨️', label: { tr: 'CLI', en: 'CLI' }, detail: { tr: 'maestro --version ve java -version. Komut hiç başlamıyorsa kurulum ya da PATH sorunudur.', en: 'maestro --version and java -version. If the command never starts, it is an installation or PATH problem.' } },
    { id: 2, icon: '📱', label: { tr: 'Cihaz', en: 'Device' }, detail: { tr: 'adb devices, sys.boot_completed, pm list packages. Cihaz yoksa, açılmadıysa ya da uygulama kurulu değilse flow\'a bakma.', en: 'adb devices, sys.boot_completed, pm list packages. If there is no device, it has not booted, or the app is not installed, do not look at the flow.' } },
    { id: 3, icon: '🖼️', label: { tr: 'Kanıt', en: 'Evidence' }, detail: { tr: 'Hata anındaki ekran görüntüsü ve maestro.log. Ekranda ne vardı: aranan öğe mi, yükleme mi, diyalog mu, klavye mi?', en: 'The screenshot from the moment of failure and maestro.log. What was on screen: the element, a spinner, a dialog, the keyboard?' } },
    { id: 4, icon: '📄', label: { tr: 'Flow', en: 'Flow' }, detail: { tr: 'Ekran beklenen durumdaysa sorun flow\'dadır: seçici, bekleme ya da eksik bir adım.', en: 'If the screen is in the expected state, the problem is in the flow: a selector, a wait, or a missing step.' } },
    { id: 5, icon: '🐞', label: { tr: 'Uygulama', en: 'App' }, detail: { tr: 'Ekran beklenen durumda değilse ve hiç gelmiyorsa elinde bir bug vardır. Ekran görüntüsünü ve adımları ticket\'a ekle.', en: 'If the screen is not in the expected state and never gets there, you have a bug. Attach the screenshot and the steps to the ticket.' } },
  ],
}

// ─── challenge (order-sort): teşhis sırası ──────────────────────────────────
const troubleshootingOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-troubleshooting-layer-order',
  question: {
    tr: 'Kırmızı bir Maestro koşumunda katmanları kontrol sırasına diz.',
    en: 'Order the layers to check in a red Maestro run.',
  },
  items: [
    { id: '1', text: { tr: 'CLI ve Java sürümü', en: 'CLI and Java version' }, order: 1 },
    { id: '2', text: { tr: 'Cihaz bağlı ve açılmış mı', en: 'Is the device connected and booted' }, order: 2 },
    { id: '3', text: { tr: 'Hata anındaki ekran görüntüsü', en: 'The screenshot at the moment of failure' }, order: 3 },
    { id: '4', text: { tr: 'Flow: seçici, bekleme, eksik adım', en: 'The flow: selector, wait, missing step' }, order: 4 },
    { id: '5', text: { tr: 'Uygulamada bug: ticket aç', en: 'A bug in the app: open a ticket' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: klavye örtüyor ────────────────────────────────────────
const troubleshootingPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-troubleshooting',
  id: 'maestro-troubleshooting-keyboard-practice',
  label: {
    tr: 'Kendin Dene: Klavyenin Örttüğü Butonu Kurtar',
    en: 'Try It Yourself: Rescue the Button the Keyboard Covers',
  },
  language: 'yaml',
  task: {
    tr: 'Ekran görüntüsü "Kaydet" butonunun açık klavyenin altında kaldığını gösteriyor. TODO satırına, butona dokunmadan önce klavyeyi kapatan adımı yaz. Seçiciyi değiştirme: sorun seçici değil.',
    en: 'The screenshot shows the "Save" button is under the open keyboard. In the TODO line, write the step that closes the keyboard before tapping the button. Do not change the selector: the selector is not the problem.',
  },
  explanation: {
    tr: 'Gerçek bir cihaz yok; amaç, kanıtın gösterdiği katmanı düzeltmek. Yazı yazılan alan odakta kaldıkça klavye açık kalır ve ekranın alt kısmındaki butonlar görünmez olur.',
    en: 'There is no real device; the goal is to fix the layer the evidence points to. As long as the text field stays focused, the keyboard stays open and the buttons at the bottom of the screen become invisible.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp
- tapOn: "Profil"
- tapOn: "Ad Soyad"
- inputText: "Ayşe Yılmaz"
# Klavye ekranın altını örtüyor: dokunmadan önce kapat
- hideKeyboard
- tapOn: "Kaydet"
- assertVisible: "Profil güncellendi"`,
    en: `appId: com.example.shop
---
- launchApp
- tapOn: "Profile"
- tapOn: "Full Name"
- inputText: "Jane Doe"
# The keyboard covers the bottom of the screen: close it before tapping
- hideKeyboard
- tapOn: "Save"
- assertVisible: "Profile updated"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp
- tapOn: "Profil"
- tapOn: "Ad Soyad"
- inputText: "Ayşe Yılmaz"
# Klavye ekranın altını örtüyor: dokunmadan önce kapat
TODO
- tapOn: "Kaydet"
- assertVisible: "Profil güncellendi"`,
    en: `appId: com.example.shop
---
- launchApp
- tapOn: "Profile"
- tapOn: "Full Name"
- inputText: "Jane Doe"
# The keyboard covers the bottom of the screen: close it before tapping
TODO
- tapOn: "Save"
- assertVisible: "Profile updated"`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp
- tapOn: "Profil"
- tapOn: "Ad Soyad"
- inputText: "Ayşe Yılmaz"
# Klavye ekranın altını örtüyor: dokunmadan önce kapat
- hideKeyboard
- tapOn: "Kaydet"
- assertVisible: "Profil güncellendi"`,
    en: `appId: com.example.shop
---
- launchApp
- tapOn: "Profile"
- tapOn: "Full Name"
- inputText: "Jane Doe"
# The keyboard covers the bottom of the screen: close it before tapping
- hideKeyboard
- tapOn: "Save"
- assertVisible: "Profile updated"`,
  },
  expected: {
    tr: 'Klavye kapandıktan sonra "Kaydet" görünür olur, dokunma hedefine ulaşır ve onay metni doğrulanır.',
    en: 'After the keyboard closes, "Save" becomes visible, the tap reaches its target, and the confirmation text is verified.',
  },
  hints: [
    { tr: 'Klavyeyi kapatan komut parametre almaz ve tek satırdır; adı ne yaptığını söyler.', en: 'The command that closes the keyboard takes no parameters and is a single line; its name says what it does.' },
    { tr: 'Adımı metni yazan satırdan SONRA, butona dokunan satırdan ÖNCE koy.', en: 'Put the step AFTER the line that types the text and BEFORE the line that taps the button.' },
    { tr: 'Android\'de geri tuşu da klavyeyi kapatabilir ama iOS\'ta yoktur; iki platformda da çalışacak komutu seç.', en: 'On Android the back button can also close the keyboard, but iOS has none; choose the command that works on both platforms.' },
  ],
  xpReward: 10,
}

const troubleshootingErrors = {
  type: 'error-dictionary',
  relatedTopicId: 'maestro-troubleshooting',
  framework: 'Maestro',
  errors: [
    {
      error: 'UnsupportedClassVersionError (class file version 61.0)',
      fullMessage: 'java.lang.UnsupportedClassVersionError: ... has been compiled by a more recent version of the Java Runtime (class file version 61.0), this version of the Java Runtime only recognizes class file versions up to 55.0',
      cause: {
        tr: 'Maestro Java 17 ister (class file 61 = Java 17). PATH\'teki java daha eski bir sürüm (55 = Java 11). Makinede birden fazla JDK varsa, terminalin gördüğü sürüm IDE\'nin gördüğünden farklı olabilir.',
        en: 'Maestro needs Java 17 (class file 61 = Java 17). The java on PATH is an older version (55 = Java 11). With several JDKs on the machine, the version the terminal sees can differ from the one the IDE sees.',
      },
      solution: {
        tr: 'java -version ile terminalin gördüğü sürümü doğrula. JAVA_HOME\'u bir JDK 17\'ye çevir ve PATH\'te onun bin klasörünün önce geldiğinden emin ol. CI imajında JDK sürümünü sabitle.',
        en: 'Verify with java -version which version the terminal sees. Point JAVA_HOME at a JDK 17 and make sure its bin folder comes first on PATH. Pin the JDK version in the CI image.',
      },
      codeWrong: {
        tr: `java -version        # openjdk version "11.0.x"
maestro test flows/  # UnsupportedClassVersionError`,
        en: `java -version        # openjdk version "11.0.x"
maestro test flows/  # UnsupportedClassVersionError`,
      },
      codeFixed: {
        tr: `# Windows: where.exe java ile hangisinin önce geldiğine bak,
# Path penceresinde JDK 17'nin bin satırını en üste taşı

# macOS / Linux: JAVA_HOME'u JDK 17'ye çevir ve PATH'in başına koy
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export PATH="$JAVA_HOME/bin:$PATH"
java -version        # openjdk version "17.x"
maestro --version`,
        en: `# Windows: see which one comes first with where.exe java,
# then move the JDK 17 bin line to the top in the Path window

# macOS / Linux: point JAVA_HOME at JDK 17 and put it at the front of PATH
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export PATH="$JAVA_HOME/bin:$PATH"
java -version        # openjdk version "17.x"
maestro --version`,
      },
    },
    {
      error: "'adb' is not recognized / adb: command not found",
      fullMessage: "'adb' is not recognized as an internal or external command, operable program or batch file.",
      cause: {
        tr: 'Android SDK kurulu ama platform-tools klasörü PATH\'te değil. Maestro Android cihaza adb üzerinden bağlandığı için adb bulunamazsa cihaz da bulunamaz.',
        en: 'The Android SDK is installed, but the platform-tools folder is not on PATH. Maestro connects to the Android device through adb, so if adb cannot be found, neither can the device.',
      },
      solution: {
        tr: 'ANDROID_HOME\'u tanımla ve platform-tools klasörünü PATH\'e ekle. Yeni bir terminal aç ve adb version ile doğrula.',
        en: 'Define ANDROID_HOME and add the platform-tools folder to PATH. Open a new terminal and verify with adb version.',
      },
      codeWrong: {
        tr: `adb devices
# 'adb' is not recognized as an internal or external command`,
        en: `adb devices
# 'adb' is not recognized as an internal or external command`,
      },
      codeFixed: {
        tr: `# Windows: Ortam Değişkenleri → Path → Düzenle → Yeni
#   %LOCALAPPDATA%\\Android\\Sdk\\platform-tools
#   sonra YENİ bir terminal aç

# macOS / Linux: kabuk profiline ekle
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
adb version   # Android Debug Bridge version ...`,
        en: `# Windows: Environment Variables → Path → Edit → New
#   %LOCALAPPDATA%\\Android\\Sdk\\platform-tools
#   then open a NEW terminal

# macOS / Linux: add to your shell profile
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
adb version   # Android Debug Bridge version ...`,
      },
    },
    {
      error: { tr: 'Cihaz bulunamadı / adb cihazı "unauthorized" gösteriyor', en: 'No device found / adb shows the device as "unauthorized"' },
      fullMessage: { tr: 'maestro test cihaz bulamadığını söyleyen bir mesajla durur; adb devices çıktısında cihaz ya hiç yoktur ya da "unauthorized" / "offline" durumundadır.', en: 'maestro test stops with a message saying it found no device; in the adb devices output the device is either missing or in the "unauthorized" / "offline" state.' },
      cause: {
        tr: 'Emülatör başlatılmamış, gerçek cihazda USB hata ayıklama onayı verilmemiş ya da adb sunucusu takılmış. Maestro cihazı ancak adb onu "device" durumunda gösteriyorsa kullanabilir.',
        en: 'The emulator was not started, USB debugging was not approved on a real device, or the adb server is stuck. Maestro can use a device only if adb shows it in the "device" state.',
      },
      solution: {
        tr: 'adb devices çıktısına bak. Durum unauthorized ise cihazdaki onay penceresini kabul et; offline ise adb sunucusunu yeniden başlat. Birden fazla cihaz bağlıysa --device ile hangisinin kullanılacağını belirt.',
        en: 'Look at the adb devices output. If the state is unauthorized, accept the approval dialog on the device; if it is offline, restart the adb server. If several devices are connected, say which one to use with --device.',
      },
      codeWrong: {
        tr: `adb devices
# emulator-5554   offline
maestro test flows/   # cihaz bulunamadı`,
        en: `adb devices
# emulator-5554   offline
maestro test flows/   # no device found`,
      },
      codeFixed: {
        tr: `adb kill-server && adb start-server
adb devices
# emulator-5554   device
# Birden fazla cihaz varsa hangisini kullanacağını söyle
maestro --device emulator-5554 test flows/`,
        en: `adb kill-server && adb start-server
adb devices
# emulator-5554   device
# With several devices, say which one to use
maestro --device emulator-5554 test flows/`,
      },
    },
    {
      error: { tr: 'launchApp kırmızı: uygulama açılamıyor', en: 'launchApp is red: the app can\'t be opened' },
      fullMessage: { tr: 'Unable to launch app com.ornek.magaza (ilk adımda durur, uygulama hiç açılmaz)', en: 'Unable to launch app com.example.shop (stops at the first step, the app never opens)' },
      cause: {
        tr: 'Uygulama bu telefonda kurulu değil ya da appId harfi harfine aynı değil. Geliştirici sürümlerinin paket adı çoğu zaman .debug ile biter; telefon için bu ayrı bir uygulamadır. Bir ihtimal daha var: ad doğrudur ama uygulama açılırken çöküyordur.',
        en: 'The app isn\'t installed on this phone, or the appId doesn\'t match letter by letter. The package name of a developer build often ends in .debug; to the phone that is a different app. There is one more possibility: the name is right but the app crashes on start.',
      },
      solution: {
        tr: 'Paket adını ezberden yazma, telefona sor ve kopyala. Liste boşsa APK\'yı yükle. Ad doğruysa uygulamayı parmağınla aç: çöküyorsa test değil, bug bulmuşsundur.',
        en: 'Don\'t type the package name from memory; ask the phone and copy it. If the list is empty, install the APK. If the name is right, open the app with your finger: if it crashes, you have found a bug, not a broken test.',
      },
      codeWrong: { tr: `appId: com.ornek.magaza
---
- launchApp`, en: `appId: com.example.shop
---
- launchApp` },
      codeFixed: { tr: `# Önce telefona sor: adb shell pm list packages | findstr magaza
# Cevap: package:com.ornek.magaza.debug
appId: com.ornek.magaza.debug
---
- launchApp`, en: `# Ask the phone first: adb shell pm list packages | findstr shop
# Answer: package:com.example.shop.debug
appId: com.example.shop.debug
---
- launchApp` },
    },
    {
      error: { tr: 'Flow hiç başlamıyor: YAML girinti hatası', en: 'The flow never starts: a YAML indentation error' },
      fullMessage: { tr: 'maestro test, hiçbir adım koşmadan dosyanın okunamadığını söyler; maestro check-syntax ise satır ve sütunu verir (login.yaml:4:1).', en: 'maestro test says the file can\'t be read before any step runs; maestro check-syntax gives the line and column (login.yaml:4:1).' },
      cause: {
        tr: 'YAML, bir satırın kime ait olduğunu satır başındaki boşluktan anlar. Java\'daki süslü parantezin işini burada girinti yapar. Ayar satırı komutla aynı hizadaysa sahipsiz kalır; girintide Tab tuşu ise hiç kabul edilmez.',
        en: 'YAML decides what a line belongs to by the spaces in front of it. Indentation does the job of curly braces in Java. A setting at the same level as its command belongs to nobody, and the Tab key is not accepted for indentation at all.',
      },
      solution: {
        tr: 'Ayarları komuttan dört boşluk içeride yaz. Editöründe "Tab yerine boşluk" ayarını aç. Koşmadan önce maestro check-syntax çalıştır, telefon gerekmez.',
        en: 'Write settings four spaces further in than the command. Turn on "insert spaces for tabs" in your editor. Run maestro check-syntax before you run the flow; it needs no phone.',
      },
      codeWrong: { tr: `- launchApp:
clearState: true`, en: `- launchApp:
clearState: true` },
      codeFixed: { tr: `- launchApp:
    clearState: true

# Koşmadan önce: maestro check-syntax login.yaml`, en: `- launchApp:
    clearState: true

# Before you run: maestro check-syntax login.yaml` },
    },
    {
      error: { tr: 'NO ya da YES yazdım, "false" ya da "true" aranıyor', en: 'I wrote NO or YES, it looks for "false" or "true"' },
      fullMessage: 'Element not found: Text matching regex: false',
      cause: {
        tr: 'Dosyayı Maestro\'dan önce YAML okur. Tırnaksız NO ve YES onun için yazı değil, hayır ve evet cevabıdır; Maestro\'ya false ve true olarak ulaşır.',
        en: 'YAML reads the file before Maestro does. To YAML, NO and YES without quotes aren\'t texts but the answers no and yes; they reach Maestro as false and true.',
      },
      solution: {
        tr: 'Ekranda gördüğün her yazıyı tırnak içine al. Hata mesajı senin yazmadığın bir kelime arıyorsa sorun düğmede değil, dosyanın okunuşundadır.',
        en: 'Put every text you see on the screen in quotes. If the error looks for a word you never wrote, the problem isn\'t the button but how the file was read.',
      },
      codeWrong: { tr: `- tapOn: NO`, en: `- tapOn: NO` },
      codeFixed: { tr: `- tapOn: "NO"`, en: `- tapOn: "NO"` },
    },
    {
      error: { tr: 'Türkçe karakter yazılamıyor (ş, ğ, ı)', en: 'Letters such as é, ñ or ß can\'t be typed' },
      fullMessage: 'Unicode character input is not supported',
      cause: {
        tr: 'Maestro 2.7.0\'dan önce Android\'de yalnızca İngilizce klavyedeki harfleri yazabiliyordu. Yeni sürümde aynı satır "No active input connection" derse o an seçili bir kutu yoktur.',
        en: 'Before 2.7.0, Maestro could only type the letters of an English keyboard on Android. If a newer version answers the same line with "No active input connection", no field is selected at that moment.',
      },
      solution: {
        tr: 'maestro --version ile bak, 2.7.0\'dan eskiyse güncelle. Yazmadan önce mutlaka kutuya dokun. Türkçe harfleri testten çıkarma: adı ve adresi bozan bug\'lar o harflerde çıkar.',
        en: 'Check with maestro --version and update if it is older than 2.7.0. Always tap the field before typing. Don\'t remove special letters from the test: bugs that break names and addresses show up in exactly those letters.',
      },
      codeWrong: { tr: `# Kutu seçilmeden yazılıyor
- inputText: "Şişli"`, en: `# Typing without selecting a field
- inputText: "José"` },
      codeFixed: { tr: `- tapOn: "Semt"
- inputText: "Şişli"`, en: `- tapOn: "Name"
- inputText: "José"` },
    },
    {
      error: { tr: 'Dokundu diyor ama ekran değişmiyor', en: 'It says it tapped, but the screen doesn\'t change' },
      fullMessage: { tr: 'tapOn adımı yeşildir, bir sonraki assertVisible kırmızı olur. Aynı koşum bazen geçer.', en: 'The tapOn step is green and the next assertVisible is red. The same run passes now and then.' },
      cause: {
        tr: 'Düğme ekrana çizilmiş ama uygulama onu henüz dinlemeye başlamamıştır. Dokunuş o kısa aralığa denk gelir ve kaybolur.',
        en: 'The button has been drawn, but the app isn\'t listening to it yet. The tap lands in that short gap and is lost.',
      },
      solution: {
        tr: 'Yalnız o düğmeye retryTapIfNoChange ekle: ekran değişmediyse bir kez daha dokunur. Her zaman iki kez dokunma, siparişi iki kez verebilirsin. Gecikme kullanıcıya da yansıyorsa bug olarak yaz.',
        en: 'Add retryTapIfNoChange to that one button: it taps again only if the screen didn\'t change. Don\'t always tap twice, you could place the order twice. If users feel the delay too, report it as a bug.',
      },
      codeWrong: { tr: `- tapOn: "Giriş Yap"
- assertVisible: "Hoş geldin"`, en: `- tapOn: "Login"
- assertVisible: "Welcome"` },
      codeFixed: { tr: `- tapOn:
    text: "Giriş Yap"
    retryTapIfNoChange: true
- assertVisible: "Hoş geldin"`, en: `- tapOn:
    text: "Login"
    retryTapIfNoChange: true
- assertVisible: "Welcome"` },
    },
    {
      error: { tr: 'İki cihaz bağlı, test yanlış telefonda koşuyor', en: 'Two devices are connected and the wrong one runs the test' },
      fullMessage: { tr: 'Hata mesajı yoktur: emülatör ekranı hiç kıpırdamaz, terminal ise adımları işaretler.', en: 'There is no error message: the emulator never moves while the terminal ticks off the steps.' },
      cause: {
        tr: 'adb devices listesinde birden fazla cihaz var ve komutta hangisi olduğu yazmıyor. Kabloda şarj olan kişisel telefonun da listeye girer.',
        en: 'adb devices lists more than one device and the command doesn\'t say which. Your own phone, charging on the cable, is on that list too.',
      },
      solution: {
        tr: 'Cihaz adını listeden kopyala ve --device ile ver. Kişisel telefonunu koşum sırasında kablodan çıkar: clearState içindeki uygulama verisini geri dönüşsüz siler.',
        en: 'Copy the device name from the list and pass it with --device. Unplug your personal phone while tests run: clearState erases the app\'s data for good.',
      },
      codeWrong: { tr: `maestro test login.yaml`, en: `maestro test login.yaml` },
      codeFixed: { tr: `adb devices
maestro --device emulator-5554 test login.yaml`, en: `adb devices
maestro --device emulator-5554 test login.yaml` },
    },
    {
      error: 'Unable to clear state for app',
      fullMessage: { tr: 'Unable to clear state for app com.ornek.magaza (emülatörde çalışır, bazı Oppo ve Realme telefonlarda çalışmaz)', en: 'Unable to clear state for app com.example.shop (works on the emulator, not on some Oppo and Realme phones)' },
      cause: {
        tr: 'clearState başka bir uygulamanın verisini siler ve bunun için telefonun izin vermesi gerekir. Bazı markalar bu izni varsayılan olarak kapalı tutar.',
        en: 'clearState erases another app\'s data, and the phone has to allow that. Some brands keep it switched off by default.',
      },
      solution: {
        tr: 'Test telefonunda Geliştirici seçenekleri\'ni aç: "Verify apps over USB" kapalı, "Disable permission monitoring" açık olsun. clearState satırını silmek hatayı gizler ama dünkü oturumu teste karıştırır.',
        en: 'On the test phone open Developer options: turn "Verify apps over USB" off and "Disable permission monitoring" on. Deleting the clearState line hides the error but lets yesterday\'s login leak into the test.',
      },
      codeWrong: { tr: `# Hata kaybolur, test ise dünkü oturuma bağlı kalır
- launchApp`, en: `# The error is gone, but the test now depends on yesterday's login
- launchApp` },
      codeFixed: { tr: `# Telefon ayarı değişti, satır yerinde kaldı
- launchApp:
    clearState: true`, en: `# The phone setting changed, the line stayed
- launchApp:
    clearState: true` },
    },
    {
      error: 'Element not found: Text matching regex',
      fullMessage: { tr: 'Element not found: Text matching regex: Sepete Ekle', en: 'Element not found: Text matching regex: Add to Cart' },
      cause: {
        tr: 'Aynı mesaj üç farklı nedenden gelir: metin gerçekten değişti (ürün kararı), öğe henüz yüklenmedi (bekleme), ya da öğe ekranda ama başka bir şeyin altında (klavye, diyalog). Metin varsayılan olarak regex\'tir; nokta, parantez ya da artı içeren bir metin de beklenmedik biçimde eşleşmeyebilir.',
        en: 'The same message has three different causes: the text really changed (a product decision), the element has not loaded yet (waiting), or the element is on screen but under something else (keyboard, dialog). Text is regex by default; text containing a dot, parentheses, or a plus can also fail to match unexpectedly.',
      },
      solution: {
        tr: 'Önce hata anındaki ekran görüntüsüne bak. Metin değiştiyse seçiciyi güncelle ya da daha kararlı bir id kullan; yükleme ise extendedWaitUntil ekle; örtülüyse örten şeyi kapat. Özel karakterli metinleri kaçışla yaz.',
        en: 'First look at the screenshot from the moment of failure. If the text changed, update the selector or use a more stable id; if it is loading, add extendedWaitUntil; if it is covered, close whatever covers it. Escape text with special characters.',
      },
      codeWrong: {
        tr: `# Fiyat metnindeki nokta ve artı regex olarak yorumlanır
- assertVisible: "Toplam: 1.299 TL (+KDV)"`,
        en: `# The dot and plus in the price text are interpreted as regex
- assertVisible: "Total: 1.299 USD (+tax)"`,
      },
      codeFixed: {
        tr: `# Özel karakterleri kaçışla yaz ya da kararlı bir id kullan
- assertVisible: "Toplam: 1\\\\.299 TL \\\\(\\\\+KDV\\\\)"
- assertVisible:
    id: "toplam_tutar"`,
        en: `# Escape the special characters or use a stable id
- assertVisible: "Total: 1\\\\.299 USD \\\\(\\\\+tax\\\\)"
- assertVisible:
    id: "total_amount"`,
      },
    },
    {
      error: { tr: 'Buton ekranda ama dokunulamıyor (klavye örtüyor)', en: 'The button is on screen but cannot be tapped (the keyboard covers it)' },
      fullMessage: { tr: 'tapOn ya bulunamadı hatası verir ya da dokunma klavyenin bir tuşuna gider ve sonraki assertion kırmızı olur.', en: 'tapOn either fails with a not-found error or the tap lands on a keyboard key and the next assertion goes red.' },
      cause: {
        tr: 'inputText sonrası alan odakta kaldığı için klavye açık kalır ve ekranın alt kısmını örter. Küçük ekranlı cihazlarda ya da yatay modda daha sık görülür; bu yüzden "bende çalışıyor" ile "pipeline\'da kırmızı" arasında gidip gelir.',
        en: 'After inputText the field stays focused, so the keyboard stays open and covers the bottom of the screen. It is more common on small-screen devices or in landscape; that is why it flips between "works on my machine" and "red in the pipeline".',
      },
      solution: {
        tr: 'Butona dokunmadan önce hideKeyboard ekle. Ekranın altındaki öğeler için gerekirse scrollUntilVisible kullan.',
        en: 'Add hideKeyboard before tapping the button. For elements at the bottom of the screen, use scrollUntilVisible if needed.',
      },
      codeWrong: {
        tr: `- inputText: "Ayşe Yılmaz"
- tapOn: "Kaydet"    # klavyenin altında kalıyor`,
        en: `- inputText: "Jane Doe"
- tapOn: "Save"      # it stays under the keyboard`,
      },
      codeFixed: {
        tr: `- inputText: "Ayşe Yılmaz"
- hideKeyboard       # önce klavyeyi kapat
- tapOn: "Kaydet"`,
        en: `- inputText: "Jane Doe"
- hideKeyboard       # close the keyboard first
- tapOn: "Save"`,
      },
    },
    {
      error: 'x86_64 emulation currently requires hardware acceleration',
      fullMessage: 'ERROR | x86_64 emulation currently requires hardware acceleration! CPU acceleration status: /dev/kvm is not found: VT disabled in BIOS or KVM kernel module not loaded',
      cause: {
        tr: 'Makinede KVM yok ya da konteynere verilmemiş. CI agent\'ı bir sanal makineyse ve iç içe sanallaştırma açık değilse /dev/kvm görünmez. Aygıt varsa ama "permission denied" deniyorsa kullanıcı kvm grubunda değildir.',
        en: 'The machine has no KVM, or it was not passed into the container. If the CI agent is a virtual machine without nested virtualization, /dev/kvm is not visible. If the device exists but you get "permission denied", the user is not in the kvm group.',
      },
      solution: {
        tr: 'ls -l /dev/kvm, vmx/svm sayısı ve emulator -accel-check ile ölç. Konteynerdeyse --device /dev/kvm ekle; izin hatasında kullanıcıyı kvm grubuna ekle. Makine desteklemiyorsa KVM\'li bir self-hosted agent ya da bulut cihaz kullan.',
        en: 'Measure with ls -l /dev/kvm, the vmx/svm count, and emulator -accel-check. In a container, add --device /dev/kvm; for a permission error, add the user to the kvm group. If the machine does not support it, use a self-hosted agent with KVM or a cloud device.',
      },
      codeWrong: {
        tr: `# Aygıt konteynere verilmemiş
docker run -d --name android <emulator-imaji>`,
        en: `# The device was not passed to the container
docker run -d --name android <emulator-image>`,
      },
      codeFixed: {
        tr: `# Önce makinede ölç, sonra aygıtı konteynere ver
ls -l /dev/kvm && emulator -accel-check
docker run -d --name android --device /dev/kvm <emulator-imaji>`,
        en: `# Measure on the host first, then pass the device to the container
ls -l /dev/kvm && emulator -accel-check
docker run -d --name android --device /dev/kvm <emulator-image>`,
      },
    },
    {
      error: { tr: 'İlk komut ara sıra kırmızı: emülatör henüz açılmamış', en: 'The first command is red now and then: the emulator has not booted yet' },
      fullMessage: { tr: 'launchApp ya da ilk assertion ara sıra başarısız olur; aynı koşum ikinci denemede geçer.', en: 'launchApp or the first assertion fails now and then; the same run passes on the second try.' },
      cause: {
        tr: 'Betik adb wait-for-device döndükten hemen sonra Maestro\'yu başlatıyor. adb cihazı gördü ama Android açılışı sürüyor; bazen hazır, bazen değil.',
        en: 'The script starts Maestro right after adb wait-for-device returns. adb saw the device but Android is still booting; sometimes it is ready, sometimes not.',
      },
      solution: {
        tr: 'sys.boot_completed 1 olana kadar bekle ve bekleme döngüsünü timeout ile sar. "Tekrar koşunca geçti" ile kapatma: bu bir zamanlama hatasıdır, şans değil.',
        en: 'Wait until sys.boot_completed is 1 and wrap the wait loop with timeout. Do not close it with "passed on re-run": this is a timing bug, not luck.',
      },
      codeWrong: {
        tr: `emulator -avd ci_cihazi -no-window &
adb wait-for-device
maestro test flows/   # Android henüz açılmadı`,
        en: `emulator -avd ci_device -no-window &
adb wait-for-device
maestro test flows/   # Android has not booted yet`,
      },
      codeFixed: {
        tr: `emulator -avd ci_cihazi -no-window &
adb wait-for-device
# Açılış bitene kadar bekle (en fazla 5 dakika)
timeout 300 bash -c 'until [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" = "1" ]; do sleep 2; done'
maestro test flows/`,
        en: `emulator -avd ci_device -no-window &
adb wait-for-device
# Wait until boot finishes (at most 5 minutes)
timeout 300 bash -c 'until [ "$(adb shell getprop sys.boot_completed | tr -d "\\r")" = "1" ]; do sleep 2; done'
maestro test flows/`,
      },
    },
    {
      error: 'No test result files matching **/TEST-*.xml were found',
      fullMessage: { tr: 'PublishTestResults@2 adımı, desene uyan sonuç dosyası bulamadığını söyleyen bir uyarı verir ve Tests sekmesi boş kalır.', en: 'The PublishTestResults@2 step gives a warning saying it found no result files matching the pattern, and the Tests tab stays empty.' },
      cause: {
        tr: 'Ya maestro test --format junit olmadan koşturuldu (terminal çıktısı pipeline\'a görünmez), ya dosya desenin aramadığı bir yere/ada yazıldı, ya da bir önceki adım kırmızı bitti ve rapor adımı koşulsuz olduğu için hiç çalışmadı.',
        en: 'Either maestro test ran without --format junit (terminal output is invisible to the pipeline), the file was written to a place/name the pattern does not search, or the previous step ended red and the report step never ran because it was unconditional.',
      },
      solution: {
        tr: 'Raporu komut satırında --format junit --output ile üret (config.yaml ile verilemez). Deseni dosyanın gerçek adına göre yaz ve yayın adımına condition: succeededOrFailed() ekle.',
        en: 'Produce the report on the command line with --format junit --output (it cannot be set through config.yaml). Write the pattern to match the file\'s real name, and add condition: succeededOrFailed() to the publish step.',
      },
      codeWrong: {
        tr: `- script: maestro test flows/
- task: PublishTestResults@2
  inputs:
    testResultsFiles: '**/TEST-*.xml'`,
        en: `- script: maestro test flows/
- task: PublishTestResults@2
  inputs:
    testResultsFiles: '**/TEST-*.xml'`,
      },
      codeFixed: {
        tr: `- script: maestro test --format junit --output sonuclar/maestro-smoke.xml flows/
# Testler kırmızı olsa da raporu yayınla
- task: PublishTestResults@2
  condition: succeededOrFailed()
  inputs:
    testResultsFormat: JUnit
    testResultsFiles: 'sonuclar/maestro-*.xml'`,
        en: `- script: maestro test --format junit --output results/maestro-smoke.xml flows/
# Publish the report even if the tests are red
- task: PublishTestResults@2
  condition: succeededOrFailed()
  inputs:
    testResultsFormat: JUnit
    testResultsFiles: 'results/maestro-*.xml'`,
      },
    },
    {
      error: { tr: 'BrowserStack 401 Unauthorized / boş app_url', en: 'BrowserStack 401 Unauthorized / an empty app_url' },
      fullMessage: { tr: 'Yükleme isteği 401 döner ya da cevapta app_url yoktur; betik boş bir değerle build başlatmaya çalışır ve anlaşılmaz bir hatayla düşer.', en: 'The upload request returns 401 or the response has no app_url; the script tries to start a build with an empty value and fails with an unclear error.' },
      cause: {
        tr: 'Gizli değişken adımın ortamına eşlenmemiş (Azure gizli değişkenleri kendiliğinden ortama vermez), değişken adı yanlış yazılmış ya da anahtar yenilenmiş ama değişken grubunda eskisi duruyor.',
        en: 'The secret variable was not mapped into the step\'s environment (Azure does not hand secrets to the environment automatically), the variable name is misspelled, or the key was rotated but the old one is still in the variable group.',
      },
      solution: {
        tr: 'Gizli değişkeni adımın env bloğunda açıkça eşle. Her isteğin cevabını kontrol et; boş ya da null bir adresle bir sonraki isteğe geçme, orada anlaşılır bir mesajla dur.',
        en: 'Map the secret variable explicitly in the step\'s env block. Check every request\'s response; do not move to the next request with an empty or null address; stop there with a clear message.',
      },
      codeWrong: {
        tr: `- script: ./scripts/browserstack-gece.sh
  # BROWSERSTACK_ACCESS_KEY ortama gelmiyor: değişken grubu yetmez`,
        en: `- script: ./scripts/browserstack-nightly.sh
  # BROWSERSTACK_ACCESS_KEY does not reach the environment: the variable group alone is not enough`,
      },
      codeFixed: {
        tr: `- script: ./scripts/browserstack-gece.sh
  env:
    BROWSERSTACK_USERNAME: $(BROWSERSTACK_USERNAME)
    BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
# Betiğin içinde: boş adresle devam etme
# [ -n "$APP_URL" ] && [ "$APP_URL" != "null" ] || exit 1`,
        en: `- script: ./scripts/browserstack-nightly.sh
  env:
    BROWSERSTACK_USERNAME: $(BROWSERSTACK_USERNAME)
    BROWSERSTACK_ACCESS_KEY: $(BROWSERSTACK_ACCESS_KEY)
# Inside the script: do not continue with an empty address
# [ -n "$APP_URL" ] && [ "$APP_URL" != "null" ] || exit 1`,
      },
    },
    {
      error: 'xcrun: error: unable to find utility "simctl"',
      fullMessage: 'xcrun: error: unable to find utility "simctl", not a developer tool or in PATH',
      cause: {
        tr: 'iOS simülatörü için Xcode ve Command Line Tools gerekir. Yalnızca Command Line Tools kuruluysa ya da aktif geliştirici dizini Xcode\'u göstermiyorsa simülatör aracı bulunamaz. Maestro iOS\'ta yalnızca simülatörde, yalnızca macOS\'ta çalışır.',
        en: 'An iOS simulator needs Xcode and the Command Line Tools. If only the Command Line Tools are installed, or the active developer directory does not point at Xcode, the simulator tool cannot be found. On iOS, Maestro runs only on a simulator, and only on macOS.',
      },
      solution: {
        tr: 'Xcode\'u kur, aktif geliştirici dizinini Xcode\'a çevir ve xcrun simctl list ile simülatörleri görebildiğini doğrula.',
        en: 'Install Xcode, point the active developer directory at Xcode, and verify that you can see simulators with xcrun simctl list.',
      },
      codeWrong: {
        tr: `xcode-select -p
# /Library/Developer/CommandLineTools   (Xcode değil)
xcrun simctl list   # unable to find utility "simctl"`,
        en: `xcode-select -p
# /Library/Developer/CommandLineTools   (not Xcode)
xcrun simctl list   # unable to find utility "simctl"`,
      },
      codeFixed: {
        tr: `# Aktif geliştirici dizinini Xcode'a çevir
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
xcrun simctl list devices   # simülatörler listelenir`,
        en: `# Point the active developer directory at Xcode
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
xcrun simctl list devices   # simulators are listed`,
      },
    },
    {
      error: { tr: 'Flow yeşil ama özellik bozuk (optional bug saklıyor)', en: 'The flow is green but the feature is broken (optional hides a bug)' },
      fullMessage: { tr: 'Hata mesajı yoktur: raporda flow geçmiş, bir adım yalnızca "warned" olarak işaretlenmiş görünür.', en: 'There is no error message: in the report the flow passed, and one step is only marked as "warned".' },
      cause: {
        tr: 'Kırmızılar azalsın diye zorunlu bir doğrulamaya optional: true eklenmiş. optional başarısızlığı uyarıya çevirir; flow yeşil kalır ve gerçek bir bug görünmez olur.',
        en: 'optional: true was added to a mandatory verification to reduce reds. optional turns a failure into a warning; the flow stays green and a real bug becomes invisible.',
      },
      solution: {
        tr: 'optional\'ı yalnızca varlığı ürün kararıyla değişen öğelerde kullan (bazen çıkan kampanya penceresi). Raporlardaki "warned" adımlarını düzenli olarak gözden geçir; kalıcı uyarı, saklanan bir kırmızıdır.',
        en: 'Use optional only on elements whose presence changes by product decision (a campaign window that appears sometimes). Review the "warned" steps in the reports regularly; a permanent warning is a hidden red.',
      },
      codeWrong: {
        tr: `- tapOn: "Siparişi Onayla"
- assertVisible:
    text: "Siparişin alındı"
    optional: true      # kırmızıyı susturur, bug'ı saklar`,
        en: `- tapOn: "Confirm Order"
- assertVisible:
    text: "Your order is placed"
    optional: true      # silences the red, hides the bug`,
      },
      codeFixed: {
        tr: `- tapOn: "Siparişi Onayla"
# Sonuç zorunlu: optional yok, gerçekçi bir bekleme var
- extendedWaitUntil:
    visible: "Siparişin alındı"
    timeout: 30000`,
        en: `- tapOn: "Confirm Order"
# The outcome is mandatory: no optional, a realistic wait instead
- extendedWaitUntil:
    visible: "Your order is placed"
    timeout: 30000`,
      },
    },
  ],
}

const troubleshootingSection = {
  title: { tr: '🚨 Yaygın Hatalar', en: '🚨 Troubleshooting' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🩺',
      content: {
        tr: "Kırmızı bir Maestro koşumunu teşhis etmek, arızalı bir aracı tamirciye götürmeye benzer: iyi tamirci \"motor ses yapıyor\" şikâyetini duyunca hemen motoru açmaz; önce yakıt var mı, akü dolu mu, uyarı lambası ne diyor diye bakar, sonra motora iner. Aynı belirti (ses) yakıttan da, aküden de, motordan da gelebilir. Maestro'da da aynı mesaj (\"Element not found\") CLI'dan, cihazdan, flow'dan ya da uygulamanın kendisinden gelebilir. Peki mesaj zaten neyin bulunamadığını söylüyorken neden katman katman eleyelim? Çünkü mesaj belirtiyi söyler, nedeni değil: \"Sepete Ekle bulunamadı\" cümlesi, butonun değiştiğini de, klavyenin onu örttüğünü de, emülatörün açılmadığını da anlatabilir. Java tarafından tanıdık bir benzetme: NoSuchElementException gördüğünde de önce sayfanın yüklenip yüklenmediğine, bir iframe'in içinde olup olmadığına bakarsın; locator'ı değiştirmek son adımdır. QA bağlamında yanlış katmanı düzeltmenin bedeli iki yönlüdür: ya sağlam bir flow bozulur ya da uygulamada olmayan bir bug için ticket açılır ve ekip arasında güven kaybolur. Bu sekme en sık karşılaşılan hataları katmanlarıyla birlikte listeler.",
        en: 'Diagnosing a red Maestro run is like taking a broken car to a mechanic: a good mechanic does not open the engine as soon as they hear "the engine makes a noise"; they first check whether there is fuel, whether the battery is charged, what the warning light says, and only then go down to the engine. The same symptom (a noise) can come from the fuel, the battery, or the engine. In Maestro too, the same message ("Element not found") can come from the CLI, the device, the flow, or the app itself. So if the message already says what was not found, why rule things out layer by layer? Because the message tells the symptom, not the cause: the sentence "Add to Cart not found" can mean the button changed, the keyboard covered it, or the emulator never booted. A familiar Java comparison: when you see NoSuchElementException, you also first check whether the page loaded and whether the element is inside an iframe; changing the locator is the last step. In QA, fixing the wrong layer costs in two directions: either a sound flow is broken, or a ticket is opened for a bug the app does not have, and trust across the team is lost. This tab lists the most common errors together with their layers.',
      },
    },
    {
      type: 'heading',
      text: { tr: '🧭 Katman Tablosu', en: '🧭 The Layer Table' },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Katman', en: 'Layer' },
        { tr: 'Tipik belirti', en: 'Typical symptom' },
        { tr: 'İlk kontrol', en: 'First check' },
      ],
      rows: [
        [{ tr: '1. CLI ve Java', en: '1. CLI and Java' }, { tr: 'Komut hiç başlamıyor', en: 'The command never starts' }, 'maestro --version, java -version'],
        [{ tr: '2. Cihaz', en: '2. Device' }, { tr: 'Cihaz bulunamadı, ilk komut ara sıra kırmızı', en: 'No device found, the first command is red now and then' }, 'adb devices, sys.boot_completed'],
        [{ tr: '3. Flow', en: '3. Flow' }, { tr: 'Element not found, ekranda öğe var', en: 'Element not found while the element is on screen' }, { tr: 'Hata anındaki ekran görüntüsü', en: 'The screenshot at the moment of failure' }],
        [{ tr: '4. Uygulama', en: '4. App' }, { tr: 'Ekran beklenen duruma hiç gelmiyor', en: 'The screen never reaches the expected state' }, { tr: 'Aynı adımları elle dene, ticket aç', en: 'Try the same steps by hand, open a ticket' }],
        [{ tr: '5. Pipeline', en: '5. Pipeline' }, { tr: 'Tests sekmesi boş, BrowserStack 401', en: 'Empty Tests tab, BrowserStack 401' }, { tr: 'Rapor bayrağı, env eşlemesi, koşul', en: 'Report flag, env mapping, condition' }],
      ],
    },
    {
      type: 'heading',
      text: { tr: '📚 Hata Sözlüğü', en: '📚 Error Dictionary' },
    },
    troubleshootingErrors,
    {
      type: 'callout',
      color: 'amber',
      emoji: '🔎',
      title: { tr: 'Hata Metinleri Sürüme Göre Değişir', en: 'Error Texts Change Between Versions' },
      content: {
        tr: 'Yukarıdaki bazı mesajlar işletim sisteminden, JVM\'den, Android emülatöründen ya da Xcode\'dan gelir ve uzun zamandır aynı biçimdedir. Maestro\'nun ve pipeline görevlerinin kendi mesajları ise sürümden sürüme değişebilir; bu yüzden onları birebir değil, "şunu söyleyen bir mesaj" diye tarif ettik. Kendi ortamında gördüğün tam metni ekibin hata notlarına eklemek, bir sonraki kişinin aynı aramayı yapmasını kısaltır.',
        en: 'Some of the messages above come from the operating system, the JVM, the Android emulator, or Xcode and have kept the same form for a long time. Maestro\'s own messages and those of pipeline tasks can change from version to version; that is why we described them as "a message saying this" rather than verbatim. Adding the exact text you see in your environment to the team\'s error notes shortens the same search for the next person.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Kuleyi Alttan Yokla', en: 'Think in LEGO: Check the Tower from the Bottom' },
      content: {
        tr: 'Sallanan bir LEGO kulesinde en üstteki tuğlayı değiştirmek kuleyi düzeltmez, çünkü sallantı çoğu zaman alttan gelir: zemin plakası (CLI) oturmamıştır ya da ikinci kat (cihaz) yamuktur. Alttan yukarı her katı parmağınla bastırıp yoklarsın; sağlam olanı geçer, oynayanı bulduğunda durursun. İkinci oyun: ekran görüntüsü kulenin fotoğrafıdır; tahmin etmek yerine fotoğrafa bakınca hangi katın yamuk olduğu çoğu zaman bir saniyede görünür.',
        en: 'In a wobbling LEGO tower, replacing the top brick does not fix the tower, because the wobble usually comes from below: the baseplate (CLI) is not seated or the second floor (device) is crooked. You press each floor with your finger from the bottom up; you pass the solid ones and stop when you find the one that moves. Second game: the screenshot is a photo of the tower; instead of guessing, looking at the photo usually shows which floor is crooked within a second.',
      },
    },
    layeredDiagnosisFilm,
    diagnosisOrderSteps,
    troubleshootingOrderChallenge,
    troubleshootingPractice,
    {
      type: 'quiz',
      question: {
        tr: '"Element not found: Text matching regex: Sepete Ekle" hatası alındı. İlk yapılması gereken nedir?',
        en: 'You got "Element not found: Text matching regex: Add to Cart". What should be done first?',
      },
      options: [
        { id: 'a', text: { tr: 'Hata anındaki ekran görüntüsüne bakıp sorunun hangi katmanda olduğunu anlamak', en: 'Look at the screenshot from the moment of failure to see which layer the problem is in' } },
        { id: 'b', text: { tr: 'Seçiciyi hemen bir koordinatla değiştirmek', en: 'Immediately replace the selector with a coordinate' } },
        { id: 'c', text: { tr: 'Adıma optional: true eklemek', en: 'Add optional: true to the step' } },
        { id: 'd', text: { tr: 'Uygulamada bug ticket\'ı açmak', en: 'Open a bug ticket on the app' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Aynı mesaj metin değişikliğinden, yüklemeden, örten bir klavye ya da diyalogdan veya uygulamadaki bir bug\'dan gelebilir. Kanıt hangi katmanın düzeltileceğini söyler; tahmin değil.',
        en: 'The same message can come from a text change, loading, a covering keyboard or dialog, or a bug in the app. The evidence says which layer to fix, not a guess.',
      },
      retryQuestion: {
        question: {
          tr: '`UnsupportedClassVersionError ... class file version 61.0 ... up to 55.0` hatası neyi gösterir?',
          en: 'What does the error `UnsupportedClassVersionError ... class file version 61.0 ... up to 55.0` show?',
        },
        options: [
          { id: 'a', text: { tr: 'PATH\'teki java, Maestro\'nun istediği Java 17\'den eski (55 = Java 11)', en: 'The java on PATH is older than the Java 17 Maestro needs (55 = Java 11)' } },
          { id: 'b', text: { tr: 'Flow dosyası bozuk', en: 'The flow file is corrupt' } },
          { id: 'c', text: { tr: 'Cihaz bağlı değil', en: 'The device is not connected' } },
          { id: 'd', text: { tr: 'Uygulama kurulu değil', en: 'The app is not installed' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Bu bir JVM hatasıdır: daha yeni bir Java ile derlenmiş sınıflar eski bir Java ile çalıştırılmaya çalışılmış. Katman 1 sorunudur; flow\'a ya da cihaza bakmak anlamsızdır.',
          en: 'This is a JVM error: classes compiled with a newer Java were run on an older Java. It is a layer 1 problem; looking at the flow or the device is pointless.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Pipeline\'da Maestro adımı kırmızı bitti ama Tests sekmesi boş. Hangisi bu belirtiyi AÇIKLAMAZ?',
        en: 'In the pipeline the Maestro step ended red, but the Tests tab is empty. Which of these does NOT explain the symptom?',
      },
      options: [
        { id: 'a', text: { tr: 'Flow\'larda tag kullanılması', en: 'Using tags in the flows' } },
        { id: 'b', text: { tr: 'maestro test\'in --format junit olmadan koşması', en: 'maestro test running without --format junit' } },
        { id: 'c', text: { tr: 'Yayın adımında succeededOrFailed() koşulunun olmaması', en: 'The publish step lacking the succeededOrFailed() condition' } },
        { id: 'd', text: { tr: 'Dosya deseninin raporun gerçek adına uymaması', en: 'The file pattern not matching the report\'s real name' } },
      ],
      correct: 'a',
      explanation: {
        tr: 'Tag\'ler hangi flow\'ların koşacağını seçer, raporun yayınlanmasını etkilemez. Diğer üçü boş Tests sekmesinin en sık üç nedenidir.',
        en: 'Tags select which flows run; they do not affect whether the report is published. The other three are the three most common causes of an empty Tests tab.',
      },
      retryQuestion: {
        question: {
          tr: 'Bir flow aylardır yeşil ama müşteriler sipariş onay ekranının gelmediğini söylüyor. Raporda bir adım "warned" görünüyor. En olası neden?',
          en: 'A flow has been green for months, but customers say the order confirmation screen does not appear. In the report a step shows as "warned". The most likely cause?',
        },
        options: [
          { id: 'a', text: { tr: 'Zorunlu doğrulamaya optional: true eklenmiş; başarısızlık uyarıya dönüşmüş', en: 'optional: true was added to a mandatory verification; the failure turned into a warning' } },
          { id: 'b', text: { tr: 'Maestro uyarıları her zaman yok sayar', en: 'Maestro always ignores warnings' } },
          { id: 'c', text: { tr: 'Cihaz bağlı değil', en: 'The device is not connected' } },
          { id: 'd', text: { tr: 'JUnit raporu bozuk', en: 'The JUnit report is corrupt' } },
        ],
        correct: 'a',
        explanation: {
          tr: 'Kalıcı bir "warned" saklanan bir kırmızıdır. optional yalnızca varlığı ürün kararıyla değişen öğeler içindir; sonucu zorunlu bir adımda bug saklar.',
          en: 'A permanent "warned" is a hidden red. optional is only for elements whose presence changes by product decision; on a step whose outcome is mandatory, it hides bugs.',
        },
      },
    },
  ],
}

const troubleshootingFeynman = {
  sectionIndex: 14,
  promptTr: 'Kırmızı bir Maestro koşumunu teşhis ederken neden katman katman (CLI, cihaz, flow, uygulama) ilerlemek gerektiğini ve aynı "Element not found" mesajının neden farklı nedenlerden gelebileceğini anlat.',
  promptEn: 'Explain why diagnosing a red Maestro run must go layer by layer (CLI, device, flow, app) and why the same "Element not found" message can have different causes.',
  keywords: [['katman', 'layer'], ['cli', 'java'], ['cihaz', 'device', 'adb'], ['ekran görüntüsü', 'ekran goruntusu', 'screenshot', 'kanıt', 'kanit', 'evidence'], ['klavye', 'keyboard', 'optional', 'bug']],
  minScore: 3,
  modelAnswerTr: "Mesaj belirtiyi söyler, nedeni değil. \"Element not found\" metnin değişmesinden, henüz yüklenmemesinden, klavyenin ya da bir diyaloğun öğeyi örtmesinden veya uygulamadaki bir bug'dan gelebilir. Bu yüzden alttan yukarı elerim: önce CLI ve Java sürümü, sonra cihaz (adb devices, açılış tamamlandı mı, uygulama kurulu mu), sonra hata anındaki ekran görüntüsü ve log, sonra flow, en son uygulama. Yanlış katmanı düzeltmek ya sağlam bir flow'u bozar ya da olmayan bir bug için ticket açtırır. Ayrıca optional: true ile yeşile dönen ama 'warned' görünen adımlara bakarım; kalıcı bir uyarı saklanan bir kırmızıdır.",
  modelAnswerEn: 'The message tells the symptom, not the cause. "Element not found" can come from the text changing, the element not having loaded yet, the keyboard or a dialog covering it, or a bug in the app. So I rule things out from the bottom up: first the CLI and the Java version, then the device (adb devices, has boot finished, is the app installed), then the screenshot and the log from the moment of failure, then the flow, and the app last. Fixing the wrong layer either breaks a sound flow or gets a ticket opened for a bug that does not exist. I also look at steps that turned green with optional: true but show as "warned"; a permanent warning is a hidden red.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 💼 12 — Mülakat Soruları / Interview Q&A
// ═══════════════════════════════════════════════════════════════════════════

const maestroInterviewQuestions = [
  // ─── BASIC (15) ───────────────────────────────────────────────────────────
  {
    level: 'basic',
    q: {
      tr: "Yeni bir mobil projede ekip lideri \"Appium yerine neden Maestro?\" diye soruyor. Ne cevap verirsin ve hangi durumda yine de Appium önerirsin?",
      en: "On a new mobile project the team lead asks, \"Why Maestro instead of Appium?\" What do you answer, and in which case would you still recommend Appium?",
    },
    a: {
      tr: "Maestro flow'ları YAML'da, kod yazmadan ve sürücü sunucusu kurmadan koşar; bekleme ve tekrar deneme komutların içine gömülüdür, bu da yeni bir projede ilk kırmızıya kadar geçen süreyi kısaltır. Appium ise WebDriver protokolüyle çalışan, Java'da Selenium'a çok benzeyen bir API sunar ve her şey programlanabilir. Eğer test karmaşık iş mantığı, veritabanı kontrolü ya da cihazla derin etkileşim gerektiriyorsa (örneğin bildirim içeriğini okumak, uygulama içi ağ trafiğine müdahale), Appium'un esnekliği daha uygundur. Java tarafından bakınca seçim, Selenium ile kayıt-oynat araçları arasındaki seçime benzemez; Maestro da kod deposunda yaşar, gözden geçirilir ve pipeline'da koşar. Kararı tek seferde değil, iki haftalık bir deneme ve kritik akışların süresiyle veriye dayandırırım.",
      en: "Maestro flows run in YAML, without writing code and without setting up a driver server; waiting and retrying are built into the commands, which shortens the time to the first red on a new project. Appium offers an API that works through the WebDriver protocol, very similar to Selenium in Java, and everything is programmable. If the test needs complex business logic, database checks, or deep interaction with the device (for example reading notification content, intercepting in-app network traffic), Appium's flexibility fits better. Seen from Java, the choice is not like Selenium versus record-and-playback tools; Maestro also lives in the code repo, gets reviewed, and runs in the pipeline. I base the decision not on a one-time opinion but on a two-week trial and the duration of the critical flows.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Windows'ta Maestro'yu kurdun ama terminal 'maestro' komutunu tanımıyor. Adım adım nasıl teşhis edersin?",
      en: "You installed Maestro on Windows, but the terminal does not recognize the 'maestro' command. How do you diagnose it step by step?",
    },
    a: {
      tr: "Önce zip'in çıkarıldığı klasörün bin alt klasörünün PATH'te olup olmadığına bakarım; PATH değişikliği yalnızca yeni açılan terminallerde görünür, bu yüzden yeni bir terminal açarım. Sonra java -version ile Java 17 ya da üstünün terminalin gördüğü sürüm olduğunu doğrularım, çünkü eski bir Java komutu başlatsa bile UnsupportedClassVersionError ile düşer. setx ile uzun bir PATH'i yazmak 1024 karakterde kesebileceği için PATH'i sistem ayarlarından düzenlerim. Son olarak maestro --version ile zinciri doğrularım. Java tarafındaki karşılığı mvn komutu bulunamadığında MAVEN_HOME ve PATH'e bakmaktır; sorun araçta değil ortamdadır.",
      en: "First I check whether the bin subfolder of the folder where the zip was extracted is on PATH; a PATH change only shows up in newly opened terminals, so I open a new terminal. Then I verify with java -version that Java 17 or later is the version the terminal sees, because an older Java fails with UnsupportedClassVersionError even if the command starts. Since writing a long PATH with setx can truncate it at 1024 characters, I edit PATH from the system settings. Finally I verify the chain with maestro --version. The Java counterpart is checking MAVEN_HOME and PATH when the mvn command is not found; the problem is the environment, not the tool.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "İlk flow'un launchApp adımında kırmızı oldu; emülatör açık ve adb cihazı görüyor. Neye bakarsın?",
      en: "Your first flow went red on its launchApp step; the emulator is up and adb sees the device. What do you check?",
    },
    a: {
      tr: "Uygulamanın cihazda gerçekten kurulu olup olmadığına ve appId'nin paket adıyla birebir aynı olduğuna bakarım: adb shell pm list packages ile paket adını ararım. Maestro uygulamayı kendisi kurmaz ve uygulamaya test kodu eklemez; uygulama cihazda hazır olmalıdır. Kurulu değilse adb install -r ile kurarım, appId yanlışsa flow başlığını düzeltirim. Java tarafında bunun karşılığı, Selenium testinde baseUrl yanlış olduğu için sayfanın hiç açılmamasıdır; test mantığı değil ön koşul eksiktir. Pipeline'da kurulumu ayrı bir adım yaparım ki bu ön koşul açıkça görünsün.",
      en: "I check whether the app is really installed on the device and whether appId exactly matches the package name: I look for the package name with adb shell pm list packages. Maestro does not install the app itself and does not add test code to the app; the app must already be on the device. If it is not installed, I install it with adb install -r; if appId is wrong, I fix the flow header. The Java counterpart is a Selenium test where the page never opens because baseUrl is wrong; it is not the test logic but a missing precondition. In the pipeline I make installation a separate step so this precondition is visible.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "tapOn: \"Giriş\" yazdın ama Maestro ekrandaki \"Girişimci Paketi\" kartına dokundu. Neden ve nasıl düzeltirsin?",
      en: "You wrote tapOn: \"Log\" but Maestro tapped the \"Logistics Package\" card on screen. Why, and how do you fix it?",
    },
    a: {
      tr: "Maestro'da metin seçicileri varsayılan olarak regex'tir ve yazdığım metin, ekrandaki daha uzun bir metnin içinde de eşleşebilir. İlk çözüm daha kararlı bir id kullanmaktır; geliştiriciden bir erişilebilirlik kimliği istemek uzun vadede en ucuz yoldur. Kimlik yoksa metni tam eşleşmeye zorlarım ya da göreli bir seçiciyle (örneğin bir başlığın altındaki buton) aramayı daraltırım. Java'daki karşılığı, XPath'te contains() kullanıp beklenmedik bir öğeyi yakalamaktır; çözüm orada da daha dar bir locator'dır. Bunu kod incelemesinde fark edilecek bir risk olarak ekibe de anlatırım.",
      en: "In Maestro, text selectors are regex by default, and the text I wrote can also match inside a longer text on screen. The first fix is a more stable id; asking the developer for an accessibility identifier is the cheapest path in the long run. Without an id, I force the text to a full match or narrow the search with a relative selector (for example a button below a heading). The Java counterpart is using contains() in XPath and catching an unexpected element; the fix there is also a narrower locator. I also explain this to the team as a risk to watch for in code review.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Bir ekip arkadaşın flaky bir flow'u düzeltmek için her ekran geçişine 10 saniyelik sabit bekleme koydu. Kod incelemesinde ne dersin?",
      en: "A teammate fixed a flaky flow by putting a fixed 10-second wait after every screen transition. What do you say in code review?",
    },
    a: {
      tr: "Sabit bekleme ya fazla bekler ya yetmez: hızlı günde her geçişte saniyeler kaybedilir, yavaş günde 11. saniyede açılan ekran yine kırmızı verir. Maestro zaten içeriğin yüklenmesini bekler; assertVisible da 7 saniyeye kadar tekrar dener. Daha uzun yüklemeler için extendedWaitUntil ile görünmeyi ya da kaybolmayı, açıkça verilmiş bir timeout ile beklemeyi öneririm. Java tarafındaki karşılığı Thread.sleep yerine WebDriverWait kullanmaktır. Önce de hata anındaki ekran görüntüsüne bakmayı öneririm; bazen sorun zamanlama değil, araya giren bir diyalogdur.",
      en: "A fixed wait either waits too long or not long enough: on a fast day seconds are lost on every transition, and on a slow day a screen that opens at second 11 is still red. Maestro already waits for content to load; assertVisible also retries for up to 7 seconds. For longer loads I suggest waiting for appearance or disappearance with extendedWaitUntil and an explicitly given timeout. The Java counterpart is using WebDriverWait instead of Thread.sleep. I also suggest looking first at the screenshot from the moment of failure; sometimes the problem is not timing but a dialog in between.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Flow'lar tek tek koşunca geçiyor ama suite olarak koşunca bazıları kırmızı. İlk şüphen ne olur?",
      en: "The flows pass when run one by one, but some go red when run as a suite. What is your first suspicion?",
    },
    a: {
      tr: "İlk şüphem, flow'ların birbirinin bıraktığı duruma bağımlı olmasıdır: biri oturum açık bırakır, diğeri sepeti dolu bulur. Her flow'u launchApp ve clearState: true ile başlatırım ki uygulama verisi temizlensin ve flow kendi başına koşabilsin. Hazırlık gerekiyorsa onFlowStart'a, temizlik gerekiyorsa onFlowComplete'e koyarım. Java'da bunun karşılığı, JUnit testlerinin statik bir alanı paylaşması ve sıraya bağlı hâle gelmesidir; orada da çözüm @BeforeEach ile her testi temiz başlatmaktır. Sıralama gereken nadir durumlarda bunu executionOrder ile açıkça yazarım, kazaya bırakmam.",
      en: "My first suspicion is that the flows depend on the state others leave behind: one leaves a session logged in, another finds the cart full. I start every flow with launchApp and clearState: true so the app data is cleared and the flow can run on its own. If setup is needed I put it in onFlowStart, and cleanup in onFlowComplete. The Java counterpart is JUnit tests sharing a static field and becoming order-dependent; the fix there is also starting every test clean with @BeforeEach. In the rare cases where order is needed, I write it explicitly with executionOrder instead of leaving it to chance.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Bir flow yalnızca tapOn adımlarından oluşuyor ve her zaman yeşil. Bu flow neyi kanıtlar, neyi kanıtlamaz?",
      en: "A flow consists only of tapOn steps and is always green. What does this flow prove, and what does it not prove?",
    },
    a: {
      tr: "Yalnızca butonların bulunup dokunulabildiğini kanıtlar; dokunmanın istenen sonucu doğurduğunu kanıtlamaz. \"Siparişi Onayla\"ya dokunmak, siparişin oluştuğu anlamına gelmez; sunucu hata döndürmüş olabilir. Her kritik eylemin ardına sonucu doğrulayan bir assertVisible ya da extendedWaitUntil eklerim. Java tarafındaki karşılığı, Selenium testinde click() çağırıp hiçbir assertion yazmamaktır; test yeşildir ama bir şey test etmez. Kod incelemesinde \"bu flow kırmızıya dönebilir mi?\" sorusunu sorarım; cevap hayırsa flow eksiktir.",
      en: "It only proves that the buttons can be found and tapped; it does not prove that tapping produced the intended result. Tapping \"Confirm Order\" does not mean the order was created; the server may have returned an error. After every critical action I add an assertVisible or extendedWaitUntil that verifies the outcome. The Java counterpart is calling click() in a Selenium test and writing no assertion; the test is green but tests nothing. In code review I ask, \"can this flow ever turn red?\"; if the answer is no, the flow is incomplete.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Uygulama Türkçe ve İngilizce destekliyor. Seçicilerde metin mi id mi kullanırsın? Gerekçen ne?",
      en: "The app supports Turkish and English. Do you use text or id in selectors? What is your reasoning?",
    },
    a: {
      tr: "Mümkün olan her yerde id kullanırım, çünkü metin dile, pazarlama kararlarına ve yazım düzeltmelerine göre değişir; id ise geliştiricinin bilerek koruduğu bir sözleşmedir. Metin kullanmak zorunda kaldığımda iki dilin metnini regex ile birlikte yazabilirim ya da dili flow parametresi yaparım. Kullanıcının gördüğü metni doğrulamak da bir test hedefi olabilir; o durumda metni assertion olarak bilerek kullanırım, gezinme için değil. Java'da bunun karşılığı, Selenium'da data-testid gibi test kimliklerini görünür metne tercih etmektir. Kimlik eksikse geliştiriciden istemeyi test edilebilirlik gereksinimi olarak sunarım.",
      en: "I use id wherever possible, because text changes with language, marketing decisions, and spelling fixes, while an id is a contract the developer deliberately keeps. When I must use text, I can write both languages' texts together with regex, or I make the language a flow parameter. Verifying the text the user sees can itself be a test goal; in that case I use text deliberately as an assertion, not for navigation. The Java counterpart is preferring test identifiers like data-testid over visible text in Selenium. If ids are missing, I present asking the developer for them as a testability requirement.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Ürün yöneticisi iPhone'da gerçek cihazda yerel Maestro koşumu istiyor. Ne cevap verirsin?",
      en: "The product manager wants a local Maestro run on a real iPhone. What do you answer?",
    },
    a: {
      tr: "Maestro iOS'ta yerelde yalnızca simülatörü destekler ve bu macOS ile Xcode gerektirir; fiziksel bir iPhone'a yerel koşum desteklenmez. Gerçek iOS cihazı ihtiyacını bulut cihaz sağlayıcısıyla (örneğin BrowserStack'in gerçek iOS cihazlarıyla) karşılamayı öneririm. Hangi kontrolün simülatörde, hangisinin gerçek cihazda yapılacağını da ayırırım: akış doğruluğu simülatörde, donanıma bağlı davranışlar gerçek cihazda. Java tarafındaki karşılığı, Selenium'da yerelde tek tarayıcıyla geliştirip Grid ya da bulut üzerinden geniş kapsamda koşmaktır. Bunu bir sınırlama olarak değil, maliyeti düşük bir dağılım olarak anlatırım.",
      en: "On iOS, Maestro locally supports only the simulator, which needs macOS and Xcode; a local run on a physical iPhone is not supported. I propose covering the real iOS device need with a cloud device provider (for example BrowserStack's real iOS devices). I also split which checks are done on the simulator and which on a real device: flow correctness on the simulator, hardware-dependent behavior on a real device. The Java counterpart is developing locally with one browser in Selenium and running broadly through a Grid or the cloud. I present this not as a limitation but as a low-cost distribution.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Yeni bir ekip üyesinin flow'u \"appId bulunamadı\" benzeri bir hatayla hiç başlamıyor; dosyada appId satırı var. Neye bakarsın?",
      en: "A new team member's flow never starts, failing with something like \"appId not found\"; the file does have an appId line. What do you look at?",
    },
    a: {
      tr: "Başlık ile gövdeyi ayıran üç tirelik satırın (---) yerinde olup olmadığına bakarım. appId, tags ve env başlıkta, komutlar ise o satırın altında durur; ayırıcı yoksa dosya tek bir belge olarak okunur ve yapı bozulur. Ardından girintiyi ve her komutun bir liste elemanı olarak \"- \" ile başladığını kontrol ederim. Java'daki karşılığı, bir sınıfta paket bildiriminin ya da sınıf gövdesinin yanlış yerde olmasıdır; derleyici asıl hatayı başka bir yerde söyler. Ekibe bir şablon flow dosyası vermek bu hatayı kalıcı olarak azaltır.",
      en: "I check whether the three-dash line (---) separating the header from the body is in place. appId, tags, and env live in the header, and the commands go under that line; without the separator the file is read as a single document and the structure breaks. Then I check the indentation and that every command starts with \"- \" as a list item. The Java counterpart is a class with its package declaration or class body in the wrong place; the compiler reports the real error somewhere else. Giving the team a template flow file reduces this error for good.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Pipeline'daki bir flow kırmızı ve log tek satır. Ekran görüntülerini nerede bulursun ve pipeline'da kaybolmamasını nasıl sağlarsın?",
      en: "A flow in the pipeline is red and the log is a single line. Where do you find the screenshots, and how do you make sure they are not lost in the pipeline?",
    },
    a: {
      tr: "Maestro hata ayıklama çıktısını varsayılan olarak kullanıcı dizinindeki .maestro/tests klasörüne yazar: ekran görüntüleri, komut zaman çizelgesi ve maestro.log orada durur. Pipeline'da --test-output-dir ile bu klasörü bilinen bir yola yönlendiririm ve o yolu, testler kırmızı olsa da koşan bir adımla artefakt olarak yayınlarım. Aksi hâlde ajan temizlendiğinde kanıt da gider ve kırmızıyı yeniden üretmek gerekir. Java tarafında bunun karşılığı, Selenium'da hata anında ekran görüntüsü alıp Surefire raporunun yanına koymaktır. Kanıt olmadan yapılan teşhis tahmindir.",
      en: "By default Maestro writes debug output to the .maestro/tests folder in the user directory: screenshots, the command timeline, and maestro.log live there. In the pipeline I redirect that folder to a known path with --test-output-dir and publish that path as an artifact with a step that runs even when tests are red. Otherwise the evidence disappears when the agent is cleaned, and the red has to be reproduced. The Java counterpart is taking a screenshot on failure in Selenium and putting it next to the Surefire report. Diagnosis without evidence is guessing.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "PR'da yalnızca 4 kritik flow, gecede ise 40 flow koşsun istiyorsun. Dosyaları ayırmadan bunu nasıl yaparsın?",
      en: "You want only 4 critical flows to run on PRs and 40 flows at night. How do you do this without splitting the files?",
    },
    a: {
      tr: "Flow başlıklarına tags ile etiket koyarım (örneğin smoke, regression) ve koşumu --include-tags ile seçerim; aynı klasör, farklı koşum. Yarım kalan flow'ları wip etiketiyle işaretleyip --exclude-tags ya da config.yaml'daki excludeTags ile dışarıda tutarım. Aynı bayraktaki tag'lerin VEYA ile, include ile exclude'un ise VE ile birleştiğini bilerek yazarım; dışlama her zaman kazanır. Java tarafındaki karşılığı JUnit 5'te @Tag ile etiketleyip Maven Surefire'da groups ile seçmektir. Böylece dosya kopyalamadan ve klasör taşımadan iki farklı kapsam elde ederim.",
      en: "I label the flow headers with tags (for example smoke, regression) and select the run with --include-tags; the same folder, a different run. I mark half-finished flows with a wip tag and keep them out with --exclude-tags or excludeTags in config.yaml. I write them knowing that tags in the same flag combine with OR, while include and exclude combine with AND; exclusion always wins. The Java counterpart is labeling with @Tag in JUnit 5 and selecting with groups in Maven Surefire. That way I get two different scopes without copying files or moving folders.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Kod incelemesinde bir flow dosyasında test kullanıcısının şifresini açık metin olarak gördün. Ne yaparsın?",
      en: "In code review you saw the test user's password as plain text in a flow file. What do you do?",
    },
    a: {
      tr: "Önce değişikliği birleştirmemeyi isterim ve şifreyi bir değişkene (${SIFRE}) çevirmeyi öneririm; değer koşum anında -e ile, pipeline'ın gizli değişken grubundan gelir. Şifre bir kez bile repoya girdiyse geçmişten silmek yetmez, test hesabının şifresini yenilemek gerekir. Flow başlığındaki env de dosyanın içindedir, yani gizli değerler için bir çözüm değildir. Java tarafında bunun karşılığı şifreyi kaynak koduna değil, System.getenv ile okunan bir ortam değişkenine koymaktır. Bunu suçlama olarak değil, ekip için bir kontrol listesi maddesi olarak gündeme getiririm.",
      en: "First I ask not to merge the change and suggest turning the password into a variable (${PASSWORD}); the value arrives at run time with -e, from the pipeline's secret variable group. If the password entered the repo even once, removing it from history is not enough; the test account's password must be rotated. env in the flow header is also inside the file, so it is no solution for secrets. The Java counterpart is putting the password not in source code but in an environment variable read with System.getenv. I bring it up not as blame but as a checklist item for the team.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Yeni bir ekranın flow'unu yazacaksın ama hiyerarşiyi bilmiyorsun. Maestro Studio sana ne kazandırır, neyin yerini tutmaz?",
      en: "You are about to write a flow for a new screen but do not know its hierarchy. What does Maestro Studio give you, and what does it not replace?",
    },
    a: {
      tr: "Maestro Studio masaüstü uygulamasıdır; cihazın ekran hiyerarşisini görsel olarak gösterir, bir öğeye tıklayınca hangi seçicilerle bulunabileceğini önerir ve komutları anında deneyerek yazmamı sağlar. Bu, ilk flow'u yazma süresini ciddi biçimde kısaltır. Ancak üretilen seçicinin kararlı olup olmadığına ben karar veririm: önerilen bir index ya da uzun bir metin, ilk tasarım değişikliğinde kırılabilir. Java'daki karşılığı, tarayıcı geliştirici araçlarıyla locator kopyalamaktır; kopyalanan XPath her zaman iyi bir locator değildir. Studio'yu keşif için kullanırım, kalıcı flow'u yine kod incelemesinden geçiririm.",
      en: "Maestro Studio is a desktop app; it shows the device's screen hierarchy visually, suggests which selectors can find an element when I click it, and lets me write commands by trying them instantly. That cuts the time to write the first flow considerably. But I decide whether the generated selector is stable: a suggested index or a long text can break at the first design change. The Java counterpart is copying locators from the browser's developer tools; a copied XPath is not always a good locator. I use Studio for exploration and still put the permanent flow through code review.",
    },
  },
  {
    level: 'basic',
    q: {
      tr: "Aynı flow Android'de geçiyor, iOS simülatöründe \"back\" adımında kırmızı oluyor. Neden ve ne yaparsın?",
      en: "The same flow passes on Android but goes red on the iOS simulator at the \"back\" step. Why, and what do you do?",
    },
    a: {
      tr: "back komutu donanım/sistem geri tuşuna basar ve dokümana göre yalnızca Android ve web'de çalışır; iOS'ta böyle bir tuş yoktur. Ya geri dönüşü uygulamanın kendi geri butonuna dokunarak yaparım ya da back adımını runFlow içinde when: platform: Android koşuluna alırım. Platforma özgü kısımları açıkça koşullamak, flow'u okuyan kişiye farkı da gösterir. Java tarafındaki karşılığı, Appium testinde driver.navigate().back() çağrısının iOS'ta farklı davranması ve platforma göre ayrı bir Page Object yöntemi yazmaktır. Ortak flow'larda platform farkını sessiz bir hata olarak bırakmam.",
      en: "The back command presses the hardware/system back button, and per the docs it works only on Android and the web; iOS has no such button. Either I navigate back by tapping the app's own back button, or I put the back step inside runFlow with the when: platform: Android condition. Conditioning platform-specific parts explicitly also shows the difference to whoever reads the flow. The Java counterpart is driver.navigate().back() behaving differently on iOS in an Appium test and writing a separate Page Object method per platform. In shared flows I do not leave a platform difference as a silent failure.",
    },
  },

  // ─── INTERMEDIATE (20) ───────────────────────────────────────────────────
  {
    level: 'intermediate',
    q: {
      tr: "Bir flow yerelde hep geçiyor, CI'da beş koşumdan birinde kırmızı. Ekip \"flaky, retry ekleyelim\" diyor. Nasıl ilerlersin?",
      en: "A flow always passes locally but goes red in one out of five CI runs. The team says, \"it is flaky, let's add a retry\". How do you proceed?",
    },
    a: {
      tr: "Önce kırmızı koşumların ekran görüntülerini ve maestro.log'unu yan yana koyar, ortak noktayı ararım: yükleme göstergesi mi, araya giren bir diyalog mu, açılmamış bir emülatör mü? Yükleme ise gerçekçi bir timeout'la extendedWaitUntil eklerim; diyalogsa koşullu bir adım; cihaz hazır değilse açılış beklemesini düzeltirim. Hiçbiri değilse ve ekran beklenen duruma hiç gelmiyorsa elimde aralıklı bir bug vardır, ticket açarım. retry'ı en son, yalnızca kontrol edemediğim dış bir kararsızlık için ve küçük, yan etkisiz bir adımda kullanırım. Java'da bu, rerunFailingTestsCount ile kırmızıyı gizlemek yerine kök nedeni bulmaktır.",
      en: "First I put the screenshots and maestro.log of the red runs side by side and look for the common factor: a spinner, an interrupting dialog, an emulator that had not booted? If it is loading, I add extendedWaitUntil with a realistic timeout; if a dialog, a conditional step; if the device was not ready, I fix the boot wait. If none of these and the screen never reaches the expected state, I have an intermittent bug and open a ticket. I use retry last, only for an external instability I cannot control, and on a small, side-effect-free step. In Java this is finding the root cause instead of hiding the red with rerunFailingTestsCount.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Bazen çıkan bir kampanya penceresi için ekipte iki öneri var: tapOn ile optional: true ya da runFlow ile when visible. Hangisini seçersin?",
      en: "For a campaign window that appears only sometimes, the team has two proposals: tapOn with optional: true, or runFlow with when visible. Which do you choose?",
    },
    a: {
      tr: "İkisi de flow'u düşürmez ama niyetleri farklıdır. optional: true, adım başarısız olduğunda bunu uyarı olarak kaydeder; pencere çıkmadığı her gün raporda \"warned\" görünür ve zamanla gürültüye dönüşür. runFlow ile when: visible ise niyeti açıkça yazar: pencere görünüyorsa kapat, görünmüyorsa hiçbir şey yapma; uyarı üretmez. Bu yüzden when'i tercih ederim ve optional'ı, uyarının bir anlam taşıdığı durumlara saklarım. Java tarafındaki karşılığı, try/catch ile istisnayı yutmak yerine önce if ile koşulu kontrol etmektir.",
      en: "Neither fails the flow, but their intent differs. optional: true records a failed step as a warning; on every day the window does not appear, the report shows \"warned\", and over time that becomes noise. runFlow with when: visible writes the intent explicitly: if the window is visible, close it; if not, do nothing; it produces no warning. So I prefer when and save optional for cases where the warning carries meaning. The Java counterpart is checking the condition with an if first instead of swallowing the exception with try/catch.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Sepet ekranında her ürünün yanında bir \"Sil\" butonu var ve flow ikinci ürünü silmeli. index: 1 kullanmak neden riskli ve alternatifin ne?",
      en: "On the cart screen every product has a \"Delete\" button and the flow must delete the second product. Why is using index: 1 risky, and what is your alternative?",
    },
    a: {
      tr: "Index, öğelerin ekrandaki sırasına bağlıdır; sıralama, yeni bir ürün ya da ekran boyutu değişince flow sessizce yanlış ürünü siler ve testin kendisi yanlış bir şey doğrular. Bunun yerine butonu, ait olduğu ürünle ilişkilendiren bir seçici kullanırım: ürün adını taşıyan satırın içindeki Sil butonu (childOf ya da containsChild) veya ürün adının sağındaki buton. En iyisi, geliştiriciden ürüne özgü bir id istemektir. Java'daki karşılığı, Selenium'da findElements(...).get(1) yerine satırı ürün adıyla bulup içinde aramaktır. Silmeden sonra doğru ürünün gittiğini ve diğerinin kaldığını ayrıca doğrularım.",
      en: "An index depends on the order of elements on screen; when the sort order, a new product, or the screen size changes, the flow silently deletes the wrong product and the test itself verifies the wrong thing. Instead, I use a selector that ties the button to its product: the Delete button inside the row carrying the product name (childOf or containsChild), or the button to the right of the product name. Best of all is asking the developer for a product-specific id. The Java counterpart is finding the row by product name and searching inside it instead of findElements(...).get(1) in Selenium. After deleting, I also verify that the right product is gone and the other remains.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "30 flow'un hepsi aynı 6 satırlık giriş adımıyla başlıyor ve giriş ekranı yeniden tasarlanacak. Bakım riskini nasıl azaltırsın?",
      en: "All 30 flows start with the same 6-line login steps, and the login screen is about to be redesigned. How do you reduce the maintenance risk?",
    },
    a: {
      tr: "Giriş adımlarını tek bir alt flow dosyasına taşır ve her flow'dan runFlow ile çağırırım; kullanıcı adı gibi değişen kısımları env ile parametre yaparım. Tasarım değiştiğinde tek dosya güncellenir ve 30 flow birden düzelir. Alt flow'u config.yaml'da hariç tutarım ki workspace koşumunda kendi başına, parametresiz koşup kırmızı vermesin. Java tarafındaki karşılığı, tekrar eden adımları bir Page Object metoduna ya da yardımcı sınıfa çıkarmaktır (extract method). Bu refactoring'i tasarım değişikliğinden ÖNCE yaparım, çünkü sonrasında 30 dosyayı aynı anda düzeltmek hata riskini artırır.",
      en: "I move the login steps into a single subflow file and call it from every flow with runFlow; I parameterize the changing parts, such as the username, with env. When the design changes, one file is updated and all 30 flows are fixed at once. I exclude the subflow in config.yaml so it does not run on its own without parameters in the workspace run and go red. The Java counterpart is extracting repeated steps into a Page Object method or a helper class (extract method). I do this refactoring BEFORE the design change, because fixing 30 files at once afterwards raises the risk of mistakes.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Kayıt testi ilk koşumda geçiyor, ikincide \"bu e-posta zaten kayıtlı\" hatasıyla kırmızı. Nasıl düzeltirsin?",
      en: "The sign-up test passes on the first run and goes red on the second with \"this email is already registered\". How do you fix it?",
    },
    a: {
      tr: "Test her koşumda aynı veriyi kullandığı için kendi bıraktığı izle çakışıyor. Her koşumda benzersiz bir e-posta üretirim: runScript ile zaman damgasından türetilmiş bir adres yazıp output üzerinden okurum ya da yerleşik rastgele e-posta komutunu kullanırım. Ayrıca oluşturulan hesabı onFlowComplete'te silen bir temizlik adımı eklerim; bu adım gövde kırmızı bitse bile koşar. Java tarafında bunun karşılığı, test verisini UUID ile üretmek ve @AfterEach'te temizlemektir. Test ortamı sınırsız hesapla dolmasın diye temizliği ihmal etmem.",
      en: "Because the test uses the same data on every run, it collides with the trace it left behind. I produce a unique email on every run: I write an address derived from a timestamp with runScript and read it through output, or I use the built-in random email command. I also add a cleanup step in onFlowComplete that deletes the created account; that step runs even if the body ends red. The Java counterpart is generating test data with a UUID and cleaning it up in @AfterEach. I do not skip cleanup, so the test environment does not fill up with endless accounts.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Pipeline'da Maestro adımı koşuyor ama Azure'un Tests sekmesinde mobil sonuç hiç görünmüyor. Olası nedenler ve teşhis sıran nedir?",
      en: "In the pipeline the Maestro step runs, but no mobile results ever show up in Azure's Tests tab. What are the possible causes, and what is your diagnosis order?",
    },
    a: {
      tr: "Önce Maestro'nun --format junit --output ile bir XML üretip üretmediğine bakarım; bayrak yoksa sonuç yalnızca terminaldedir ve rapor config.yaml ile açılamaz. Sonra PublishTestResults@2'nin dosya deseninin, üretilen dosyanın gerçek adı ve yoluyla eşleşip eşleşmediğini kontrol ederim. Ardından yayın adımının condition: succeededOrFailed() taşıyıp taşımadığına bakarım; taşımıyorsa testler kırmızıyken hiç koşmaz. Java tarafında aynı belirti, Surefire raporlarının yanlış klasörde aranmasıyla ortaya çıkar. Görevin uyarı satırı, hangi desenin hiçbir şey bulmadığını söyler; teşhise oradan başlarım.",
      en: "First I check whether Maestro produced an XML with --format junit --output; without the flag the result is only in the terminal, and the report cannot be enabled through config.yaml. Then I check whether the file pattern of PublishTestResults@2 matches the real name and path of the produced file. Next I check whether the publish step carries condition: succeededOrFailed(); if not, it never runs while tests are red. On the Java side, the same symptom shows up when Surefire reports are searched for in the wrong folder. The task's warning line says which pattern found nothing; I start the diagnosis there.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Gece raporunda giriş alt flow'u kendi başına kırmızı bir test olarak görünüyor. Neden ve nasıl düzeltirsin?",
      en: "In the nightly report, the login subflow shows up on its own as a red test. Why, and how do you fix it?",
    },
    a: {
      tr: "maestro test bir klasörle çağrıldığında workspace'teki flows desenlerine uyan her dosyayı flow sayar; alt flow da bunlara dahildir. Alt flow değişkenlerini çağırandan beklediği için kendi başına koşunca boş değerlerle çalışır ve kırmızı verir. config.yaml'da alt flow klasörünü \"!subflows/**\" gibi bir desenle hariç tutarım ve alt flow'ları her zaman ayrı bir klasörde tutarım. Java'daki karşılığı, yardımcı bir sınıfın adı Test ile bittiği için Surefire tarafından test olarak koşturulmasıdır. Bunu bir klasör düzeni kuralı olarak ekip belgesine eklerim.",
      en: "When maestro test is called with a folder, it counts every file matching the workspace flows patterns as a flow; the subflow is included. Because the subflow expects its variables from the caller, running on its own it works with empty values and goes red. In config.yaml I exclude the subflow folder with a pattern like \"!subflows/**\", and I always keep subflows in a separate folder. The Java counterpart is Surefire running a helper class as a test because its name ends with Test. I add this to the team document as a folder layout rule.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Bir ekip arkadaşın --include-tags=smoke,sepet yazdı ve yalnızca hem smoke hem sepet etiketli flow'ların koşacağını sanıyor. Ne açıklarsın?",
      en: "A teammate wrote --include-tags=smoke,cart and thinks only flows tagged both smoke and cart will run. What do you explain?",
    },
    a: {
      tr: "Aynı bayrağa virgülle verilen tag'ler VEYA ile birleşir: bu komut smoke OLAN ya da sepet OLAN her flow'u koşturur, kesişimi değil birleşimi alır. include ile exclude birlikte verildiğinde ise VE ile birleşirler: flow include listesinden en az birine sahip olmalı ve exclude listesinden hiçbirine sahip olmamalıdır. Kesişim gerekiyorsa ayrı ve anlamlı bir tag tanımlamak (örneğin sepet-smoke) en okunaklı yoldur. Java'daki karşılığı, JUnit 5'te tag ifadelerinde | ile & arasındaki farktır. Bu yanlış anlaşılma koşum süresini sessizce şişirdiği için koşum sonundaki flow sayısını da kontrol ederim.",
      en: "Tags given to the same flag with commas combine with OR: this command runs every flow that HAS smoke or HAS cart; it takes the union, not the intersection. When include and exclude are given together, they combine with AND: a flow must have at least one of the include list and none of the exclude list. If an intersection is needed, defining a separate meaningful tag (for example cart-smoke) is the most readable way. The Java counterpart is the difference between | and & in JUnit 5 tag expressions. Because this misunderstanding silently inflates run time, I also check the flow count at the end of the run.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "CI'da emülatör yerelde 40 saniyede açılırken 10 dakika sürüyor ya da hiç açılmıyor. İlk ne yaparsın?",
      en: "In CI the emulator takes 10 minutes to boot, or never boots, while it boots in 40 seconds locally. What do you do first?",
    },
    a: {
      tr: "Donanım hızlandırmanın olup olmadığını ölçerim: ls -l /dev/kvm, işlemcideki vmx/svm bayrağı sayısı ve emulator -accel-check. CI agent'ı kendisi bir sanal makineyse KVM ancak iç içe sanallaştırma açıksa görünür; yoksa emülatör her şeyi yazılımla taklit eder. Ölçüm \"yok\" derse sorun Maestro'da değil agent seçimindedir: KVM'li bir self-hosted agent ya da bulut cihaz seçerim. Java tarafındaki karşılığı, uygulama konteynerde yavaşken kodu değil JVM'e verilen CPU ve bellek sınırlarını incelemektir. Ölçüm çıktısını karar belgesine eklerim ki tartışma tahmin üzerine dönmesin.",
      en: "I measure whether hardware acceleration exists: ls -l /dev/kvm, the vmx/svm flag count on the CPU, and emulator -accel-check. If the CI agent is itself a virtual machine, KVM is visible only if nested virtualization is enabled; otherwise the emulator imitates everything in software. If the measurement says \"no\", the problem is not Maestro but the choice of agent: I choose a self-hosted agent with KVM or a cloud device. The Java counterpart is inspecting the CPU and memory limits given to the JVM, not the code, when an app is slow in a container. I add the measurement output to the decision document so the discussion does not revolve around guesses.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Makinede /dev/kvm var ama Docker konteynerinde koşan emülatör yine çok yavaş. Neyi kontrol edersin?",
      en: "The host has /dev/kvm, but the emulator running in a Docker container is still very slow. What do you check?",
    },
    a: {
      tr: "Konteynerin KVM aygıtını görüp görmediğini, ölçümü konteynerin İÇİNDEN yaparak kontrol ederim: docker exec ile ls -l /dev/kvm. Konteyner ayrı bir aygıt görünümüne sahiptir; aygıt --device /dev/kvm ile açıkça verilmediyse içeriden bakıldığında KVM yoktur. Aygıt varsa ama izin hatası alınıyorsa konteynerdeki kullanıcının erişimini kontrol ederim. Java'daki karşılığı, makinede tanımlı bir ortam değişkeninin konteynere -e ile verilmeden görünmemesidir. Ölçümü her zaman emülatörün gerçekten koştuğu yerden yaparım.",
      en: "I check whether the container sees the KVM device by measuring from INSIDE the container: ls -l /dev/kvm through docker exec. A container has its own view of devices; if the device was not passed explicitly with --device /dev/kvm, KVM does not exist from the inside. If the device is there but there is a permission error, I check the access of the user in the container. The Java counterpart is an environment variable defined on the host not being visible in the container until passed with -e. I always measure from where the emulator actually runs.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Merge sonrası koşumda ilk komut ara sıra kırmızı; betik adb wait-for-device'tan hemen sonra Maestro'yu başlatıyor. Kök neden ve çözüm nedir?",
      en: "In the post-merge run the first command is red now and then; the script starts Maestro right after adb wait-for-device. What is the root cause and the fix?",
    },
    a: {
      tr: "adb wait-for-device yalnızca adb bağlantısını bekler; Android'in açılışı bundan sonra da sürer. Maestro bazen hazır, bazen hazır olmayan bir cihazla karşılaşır ve bu tipik bir aralıklı kırmızıdır. sys.boot_completed özelliği 1 olana kadar bekleyen bir döngü eklerim ve döngüyü timeout ile sararım ki cihaz hiç açılmazsa pipeline asılı kalmasın. Java tarafındaki karşılığı, bir servisin portu açıldı diye hazır sayılmayıp sağlık uç noktasının beklenmesidir. Bunu \"tekrar koşunca geçti\" ile kapatmam; zamanlama hatası şans değildir.",
      en: "adb wait-for-device only waits for the adb connection; the Android boot continues after that. Maestro meets a device that is sometimes ready and sometimes not, which is a typical intermittent red. I add a loop that waits until the sys.boot_completed property is 1, and I wrap the loop with timeout so the pipeline does not hang if the device never boots. The Java counterpart is not counting a service as ready because its port opened, but waiting for its health endpoint. I do not close it with \"passed on re-run\"; a timing bug is not luck.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Gece pipeline'ı BrowserStack'e build gönderdikten hemen sonra yeşil bitiyor; sabah panoda kırmızı oturumlar var. Ne değiştirirsin?",
      en: "The nightly pipeline finishes green right after sending a build to BrowserStack; in the morning there are red sessions on the dashboard. What do you change?",
    },
    a: {
      tr: "Build başlatma isteği sonucu beklemez, yalnızca bir build_id döndürür; pipeline bu noktada bitince cihazlar daha çalışırken yeşil görünür. build_id ile durumu aralıklarla sorgulayan, toplam bekleme için bir süre tavanı olan ve bittiğinde başarısız sayısı sıfırdan büyükse kırmızı biten bir adım eklerim. Build'in pano adresini pipeline özetine yazarım ki kırmızıya bakan kişi kanıta tek tıkla ulaşsın. Java tarafındaki karşılığı, asenkron bir işi başlatıp Future'ın sonucunu hiç beklememektir. Sessiz başarı, kırmızıdan daha tehlikelidir; çünkü ekip regression'ın koştuğunu sanır.",
      en: "The build start request does not wait for the result; it only returns a build_id, and when the pipeline ends there, it looks green while the devices are still running. I add a step that polls the status with build_id at intervals, has a time ceiling for the total wait, and ends red when finished if the failed count is above zero. I write the build's dashboard address into the pipeline summary so whoever looks at the red reaches the evidence in one click. The Java counterpart is starting an asynchronous job and never waiting for the Future's result. Silent success is more dangerous than red, because the team believes the regression ran.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "BrowserStack'e yüklenen flows.zip ile build \"flow bulunamadı\" benzeri bir hatayla bitiyor. Neyi kontrol edersin?",
      en: "A build with the flows.zip uploaded to BrowserStack ends with a \"flow not found\" style error. What do you check?",
    },
    a: {
      tr: "Zip'in yapısını kontrol ederim: doküman zip'in içinde tek bir üst klasör olmasını ister; dosyalar köke dökülmüşse yapı bozulur. Zip'i klasörün kendisini sıkıştırarak (zip -r flows.zip flows/) yeniden oluştururum ve build isteğinde execute değerlerini bu üst klasörün altındaki yollara göre veririm. execute'u her zaman açıkça veririm, çünkü doküman execute verilmediğinde neyin koşacağını farklı sayfalarda farklı anlatıyor. Java'daki karşılığı, bir JAR'ın içindeki paket yapısı bozuk olduğu için sınıfların bulunamamasıdır. Zip'i pipeline'da üretip içeriğini loglarım ki yapı her koşumda görünsün.",
      en: "I check the zip's structure: the docs require a single parent folder inside the zip; if the files are dumped at the root, the structure breaks. I recreate the zip by compressing the folder itself (zip -r flows.zip flows/) and give the execute values in the build request according to paths under that parent folder. I always give execute explicitly, because the docs describe differently on different pages what runs when it is not given. The Java counterpart is classes not being found because the package structure inside a JAR is broken. I produce the zip in the pipeline and log its contents so the structure is visible on every run.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Bir ekip arkadaşın ödeme adımı ara sıra kırmızı olduğu için onu retry ile maxRetries: 3 olarak sarmayı öneriyor. Ne dersin?",
      en: "A teammate proposes wrapping the payment step in retry with maxRetries: 3 because it goes red now and then. What do you say?",
    },
    a: {
      tr: "retry adımı baştan yeniden koşturur; ödeme gibi yan etkili bir adımı tekrarlamak gerçek dünyada çift ödeme denemesi demektir ve test, ürünün idempotency davranışını sınamadan onu kirletir. Doküman da büyük blokları retry ile sarmamayı açıkça uyarır. Önce kırmızının ekran görüntüsünü inceleyip nedenini bulmayı, gerekirse sonuç ekranı için gerçekçi bir bekleme eklemeyi öneririm. retry'ı yalnızca yenileme gibi yan etkisiz ve küçük adımlar için kabul ederim. Java tarafında bu, POST çağrısını bir retry kütüphanesiyle körlemesine tekrarlamanın yarattığı çift kayıt riskine benzer.",
      en: "retry runs the step again from the start; repeating a side-effecting step like payment means a double payment attempt in the real world, and the test pollutes the product without testing its idempotency behavior. The docs also explicitly warn against wrapping big blocks in retry. I propose first examining the red's screenshot to find the cause and, if needed, adding a realistic wait for the result screen. I accept retry only for small, side-effect-free steps such as refreshing. On the Java side, this resembles the duplicate-record risk created by blindly repeating a POST call with a retry library.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Bir flow animasyonlu bir sonuç ekranından sonra yalnızca waitForAnimationToEnd ile bitiyor ve hep yeşil. Neden bu bir sorun?",
      en: "A flow ends with only waitForAnimationToEnd after an animated result screen and is always green. Why is that a problem?",
    },
    a: {
      tr: "waitForAnimationToEnd bir doğrulama değil, bir beklemedir: dokümana göre varsayılan 15 saniyelik tavan dolduğunda başarılı sayılır ve flow devam eder. Yani sonsuz dönen bir yükleme göstergesinde de, hata ekranında da flow yeşil biter. Bekleme komutunun ardına sonucu kanıtlayan bir assertVisible ya da extendedWaitUntil eklerim. Java tarafındaki karşılığı, bir WebDriverWait'in istisnasını yakalayıp yutmak ve testi geçmiş saymaktır. Kod incelemesinde her flow'un son satırının bir doğrulama olmasını bir kural olarak öneririm.",
      en: "waitForAnimationToEnd is a wait, not a verification: per the docs, it counts as successful when its default 15-second ceiling runs out, and the flow continues. So the flow ends green both with a spinner that turns forever and on an error screen. After the wait command I add an assertVisible or extendedWaitUntil that proves the result. The Java counterpart is catching and swallowing a WebDriverWait's exception and counting the test as passed. In code review I propose as a rule that the last line of every flow be a verification.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Profil kaydetme flow'u büyük ekranlı cihazlarda geçiyor, küçük ekranlı bir cihazda \"Kaydet\" bulunamıyor. Ne düşünürsün?",
      en: "The profile save flow passes on large-screen devices, but on a small-screen device \"Save\" cannot be found. What do you think?",
    },
    a: {
      tr: "İlk şüphem, metin yazıldıktan sonra açık kalan klavyenin küçük ekranda butonu örtmesidir; büyük ekranda buton klavyenin üstünde kaldığı için sorun görünmez. Hata anındaki ekran görüntüsüyle bunu doğrular, butona dokunmadan önce hideKeyboard eklerim; buton ekranın altındaysa scrollUntilVisible da kullanırım. Seçiciyi değiştirmem, çünkü sorun seçici değildir. Java tarafındaki karşılığı, Selenium'da küçük bir pencere boyutunda öğenin görünür alanın dışında kalıp tıklanamamasıdır. Cihaz matrisine en az bir küçük ekranlı cihaz koymayı da öneririm, çünkü bu tür hatalar orada ortaya çıkar.",
      en: "My first suspicion is that the keyboard left open after typing covers the button on the small screen; on a large screen the button stays above the keyboard, so the problem is invisible. I confirm it with the screenshot from the moment of failure and add hideKeyboard before tapping the button; if the button is at the bottom of the screen, I also use scrollUntilVisible. I do not change the selector, because the selector is not the problem. The Java counterpart is an element falling outside the visible area at a small window size in Selenium and not being clickable. I also suggest putting at least one small-screen device into the device matrix, because errors like this surface there.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "\"Toplam: 1.299 TL (+KDV)\" metnini doğrulayan assertion, metin ekranda olduğu hâlde kırmızı. Neden?",
      en: "The assertion verifying the text \"Total: 1.299 USD (+tax)\" is red even though the text is on screen. Why?",
    },
    a: {
      tr: "Maestro metin seçicilerini varsayılan olarak regex olarak yorumlar; nokta herhangi bir karakter, parantez grup, artı da tekrar anlamına gelir. Bu yüzden yazdığım dize, ekrandaki metinle değil, regex'in tarif ettiği başka bir şeyle eşleşmeye çalışır. Özel karakterleri ters eğik çizgiyle kaçırırım ya da tutarı taşıyan öğenin id'sini kullanıp metni ayrı bir assertion ile kontrol ederim. Java tarafındaki karşılığı, String.matches() ile bir fiyatı karşılaştırırken Pattern.quote kullanmamaktır. Para tutarları gibi biçimli metinlerde id'yi her zaman tercih ederim.",
      en: "Maestro interprets text selectors as regex by default; a dot means any character, parentheses a group, and a plus a repetition. So the string I wrote tries to match not the text on screen but something else the regex describes. I escape the special characters with backslashes, or I use the id of the element carrying the amount and check the text with a separate assertion. The Java counterpart is comparing a price with String.matches() without using Pattern.quote. For formatted texts like money amounts I always prefer the id.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Alt flow'da ${Kullanici} yazılı, koşum -e KULLANICI=... ile veriliyor ve alana boş bir değer yazılıyor. Nasıl yakalardın, nasıl önlersin?",
      en: "The subflow says ${UserEmail}, the run passes -e USER_EMAIL=..., and an empty value is typed into the field. How would you catch it, and how do you prevent it?",
    },
    a: {
      tr: "Değişken adları büyük-küçük harfe duyarlıdır; iki ad eşleşmediği için alt flow tanımsız bir değişken okur. Belirti genellikle alana yanlış ya da boş değer yazılması ve bir sonraki assertion'ın kırmızı olmasıdır; ekran görüntüsünde alanın içeriği bunu hemen gösterir. Önlemek için değişken adlarında tek bir yazım kuralı (tümü büyük harf) belirler ve alt flow'un başında kullandığı değişkenleri bir yorumla listelerim. Java tarafındaki karşılığı, System.getenv(\"Kullanici\") ile KULLANICI'yı okumaya çalışıp null almaktır. Ayrıca girişten hemen sonra bir doğrulama koyarım ki hata kaynağına yakın yerde görünsün.",
      en: "Variable names are case-sensitive; because the two names do not match, the subflow reads an undefined variable. The usual symptom is a wrong or empty value typed into the field and the next assertion going red; the field's content in the screenshot shows it right away. To prevent it, I set a single naming rule for variables (all uppercase) and list the variables a subflow uses in a comment at its top. The Java counterpart is trying to read USER_EMAIL with System.getenv(\"UserEmail\") and getting null. I also put a verification right after login so the error shows up close to its source.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "PR'da smoke ve web testleri aynı klasörde paralel koşuyor; bazen Maestro raporu web raporunu eziyor ya da kayboluyor. Ne değiştirirsin?",
      en: "On PRs the smoke and web tests run in parallel in the same folder; sometimes the Maestro report overwrites the web report or disappears. What do you change?",
    },
    a: {
      tr: "--output verilmezse Maestro raporu çalışılan klasöre report.xml olarak yazar; aynı klasörde iki koşum birbirinin raporunu ezer. Her koşuma ayrı ve anlamlı bir dosya adı veririm (örneğin sonuclar/maestro-smoke.xml) ve yayın adımının desenini bu adlara göre yazarım. Hata ayıklama klasörünü de --test-output-dir ile koşuma özel bir yola ayırırım. Java tarafındaki karşılığı, iki Maven modülünün aynı surefire-reports klasörüne yazmasıdır. Dosya adlarını koşumun kimliğinden türetmek, sonuçların karışmasını tamamen önler.",
      en: "If --output is not given, Maestro writes the report to the working folder as report.xml; two runs in the same folder overwrite each other's report. I give every run its own meaningful file name (for example results/maestro-smoke.xml) and write the publish step's pattern according to those names. I also separate the debug folder into a run-specific path with --test-output-dir. The Java counterpart is two Maven modules writing into the same surefire-reports folder. Deriving file names from the run's identity prevents results from mixing completely.",
    },
  },
  {
    level: 'intermediate',
    q: {
      tr: "Uygulamada kararlı id'ler yok ve geliştirici \"test için kod değiştirmem\" diyor. Onu nasıl ikna edersin?",
      en: "The app has no stable ids, and the developer says, \"I will not change code for testing\". How do you convince them?",
    },
    a: {
      tr: "Bunu test için bir iyilik değil, ürünün bir gereksinimi olarak sunarım: erişilebilirlik kimlikleri ekran okuyucu kullanan kullanıcılar için de gereklidir, yani değişiklik ürüne değer katar. Somut veriyle konuşurum: son bir ayda metin değişikliği yüzünden kırılan flow sayısı ve bunların düzeltilmesine harcanan süre. Küçük başlarım: önce yalnızca kritik akışlardaki birkaç butona id istemek, bunun kırmızı sayısını nasıl düşürdüğünü göstermek. Java tarafındaki karşılığı, web ekibinden data-testid istemektir; orada da kazanç kırılgan XPath'lerin ortadan kalkmasıdır. Kuralı tanım dosyasına (definition of done) eklemeyi önererek kalıcı hâle getiririm.",
      en: "I present it not as a favor to testing but as a product requirement: accessibility identifiers are also needed for users of screen readers, so the change adds value to the product. I speak with concrete data: the number of flows broken by text changes in the last month and the time spent fixing them. I start small: first asking for ids on just a few buttons in the critical flows and showing how that lowers the red count. The Java counterpart is asking the web team for data-testid; the gain there is also the disappearance of fragile XPaths. I make it permanent by proposing to add the rule to the definition of done.",
    },
  },

  // ─── ADVANCED (15) ───────────────────────────────────────────────────────
  {
    level: 'advanced',
    q: {
      tr: "Web, API ve mobil testlerin aynı Java reposunda yaşaması isteniyor. Maestro'yu bu repoya nasıl bağlarsın? Mimarini anlat.",
      en: "Web, API, and mobile tests are meant to live in the same Java repo. How do you connect Maestro to this repo? Describe your architecture.",
    },
    a: {
      tr: "Bir MaestroRunner arayüzü tanımlarım: içeri flow klasörü ve tag'ler, dışarı flow başına sonuç taşıyan bir RunResult. İki adaptör yazarım: maestro CLI'ını ProcessBuilder ile çağıran LocalMaestroRunner ve REST ile yükleyip build başlatan, sorgulayan BrowserStackMaestroRunner. Hangisinin kullanılacağına MAESTRO_TARGET ortam değişkenine bakan bir fabrika karar verir; test sınıfı somut adaptörü bilmez. JUnit 5'in @TestFactory'si her flow sonucunu ayrı bir DynamicTest yapar, böylece mobil sonuçlar Surefire üzerinden web ve API ile aynı rapora düşer. Seçici ve bekleme mantığını Java'ya taşımam; Java yalnızca koşturur, toplar ve raporlar. Bu, WebDriver arayüzünün ChromeDriver ile RemoteWebDriver'ı saklamasının aynısıdır.",
      en: "I define a MaestroRunner interface: a flows folder and tags go in, and a RunResult carrying per-flow results comes out. I write two adapters: LocalMaestroRunner, which calls the maestro CLI with ProcessBuilder, and BrowserStackMaestroRunner, which uploads, starts a build, and polls over REST. A factory looking at the MAESTRO_TARGET environment variable decides which one to use; the test class does not know the concrete adapter. JUnit 5's @TestFactory turns every flow result into a separate DynamicTest, so mobile results land in the same report as web and API through Surefire. I do not move selector and waiting logic into Java; Java only runs, collects, and reports. This is the same as the WebDriver interface hiding ChromeDriver and RemoteWebDriver.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "LocalMaestroRunner'daki maestro süreci ara sıra sonsuza kadar asılı kalıyor; aynı komut terminalde elle koşunca bitiyor. Neden olur ve nasıl çözersin?",
      en: "The maestro process in LocalMaestroRunner sometimes hangs forever; the same command finishes when run by hand in a terminal. Why does this happen, and how do you fix it?",
    },
    a: {
      tr: "Terminal çıktıyı sürekli okur; Java tarafı alt sürecin stdout ve stderr'ini okumazsa işletim sisteminin tamponu dolar ve süreç yazabilmek için beklemeye geçer, waitFor da sonsuza kadar bekler. Çıktıyı redirectErrorStream ile birleştirip redirectOutput ile bir log dosyasına yönlendiririm; bu hem kilitlenmeyi önler hem de kanıt bırakır. waitFor'a bir süre tavanı veririm, aşılırsa süreci sonlandırır ve bunu kırmızı flow olarak değil zaman aşımı olarak raporlarım. Komutu tek bir dize olarak değil, her argümanı ayrı bir liste elemanı olarak kurarım ki boşluklu yollar bozulmasın. Bu, Java'da Runtime.exec ile çalışan her harici süreç için geçerli bir kuraldır.",
      en: "A terminal reads output continuously; if the Java side does not read the child process's stdout and stderr, the OS buffer fills, the process waits to be able to write, and waitFor waits forever. I merge the output with redirectErrorStream and redirect it to a log file with redirectOutput; that both prevents the lock-up and leaves evidence. I give waitFor a time ceiling; if exceeded, I kill the process and report it as a timeout, not as a red flow. I build the command not as a single string but with every argument as a separate list element so paths with spaces do not break. This rule applies to every external process run from Java with Runtime.exec.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "maestro test sıfır olmayan bir çıkış koduyla bitti. Adaptörün istisna mı fırlatmalı, sonuç mu döndürmeli? Kararını gerekçelendir.",
      en: "maestro test ended with a non-zero exit code. Should your adapter throw an exception or return a result? Justify your decision.",
    },
    a: {
      tr: "Sonuç döndürmeli: sıfır olmayan çıkış kodu, bazı flow'ların kırmızı olduğu anlamına gelir ve bu bir test sonucudur, altyapı hatası değil. İstisna fırlatmak, hangi flow'un neden kaldığı bilgisini kaybettirir ve tek bir kırmızı yüzünden tüm sonuçlar raporsuz kalır. İstisnayı yalnızca altyapı gerçekten çöktüğünde fırlatırım: XML hiç üretilmediyse, süreç zaman aşımına uğradıysa ya da komut hiç başlamadıysa. Kırmızı flow'ları DynamicTest'lerdeki assertion'lar raporlar. Java tarafındaki karşılığı, JUnit'in bir assertion hatasını (failure) ile beklenmedik bir istisnayı (error) ayrı saymasıdır; ikisi aynı şeyi anlatmaz.",
      en: "It should return a result: a non-zero exit code means some flows are red, which is a test result, not an infrastructure error. Throwing would lose which flow failed and why, and all results would go unreported because of a single red. I throw only when the infrastructure really broke: if no XML was produced, the process timed out, or the command never started. The assertions in the DynamicTests report the red flows. The Java counterpart is JUnit counting an assertion failure (failure) separately from an unexpected exception (error); the two do not tell the same story.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "40 Maestro flow'unu tek bir JUnit testiyle mi, flow başına bir testle mi raporlarsın? Seçiminin raporlamaya etkisi ne?",
      en: "Do you report 40 Maestro flows with a single JUnit test or one test per flow? How does your choice affect reporting?",
    },
    a: {
      tr: "Flow başına bir test: @TestFactory, koşumun sonucundaki her flow için bir DynamicTest üretir. Tek bir testte 40 flow'dan biri kırmızı olduğunda rapor yalnızca \"mobil test kaldı\" der; hangi flow olduğunu bulmak için log okumak gerekir. Flow başına testle Azure Tests'te, Allure'da ve trend tablosunda her flow ayrı bir satırdır; geçmişi ayrı izlenir ve flaky olanı sayıyla görünür. Maestro yine tek bir koşum olarak çalışır, DynamicTest'ler yalnızca sonuçları dağıtır; böylece cihaz başına bir maestro süreci açılmaz. Bu, JUnit 5'in parametreli testlerinin mantığıyla aynıdır: veri başına bir satır.",
      en: "One test per flow: @TestFactory produces a DynamicTest for every flow in the run's result. With a single test, when one of 40 flows is red, the report only says \"mobile test failed\", and you have to read logs to find which flow. With one test per flow, every flow is a separate row in Azure Tests, in Allure, and in the trend table; its history is tracked separately and the flaky one shows up with numbers. Maestro still runs as a single run; the DynamicTests only distribute the results, so no maestro process is opened per device. This is the same logic as JUnit 5's parameterized tests: one row per data item.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Bir pipeline değişikliğinden sonra mobil smoke hep yeşil ama raporda hiç mobil test yok. Bunu nasıl yakalarsın ve kalıcı olarak nasıl önlersin?",
      en: "After a pipeline change the mobile smoke is always green, but there are no mobile tests at all in the report. How do you catch it, and how do you prevent it permanently?",
    },
    a: {
      tr: "Büyük olasılıkla tag adı yanlış yazıldı ya da flow klasörü değişti ve koşum sıfır flow koşturdu; sıfır kırmızı, yeşil sayıldı. Bunu önlemek için RunResult'ta \"tüm flow'lar geçti\" kontrolünü boş listede false döndürecek şekilde yazarım ve test sınıfında flow listesinin boş olmadığını ayrıca doğrularım. Java'nın Stream.allMatch'i boş akışta true döner; bu matematiksel olarak doğrudur ama test bağlamında sahte bir başarıdır. Ek olarak trend tablosunda koşum başına test sayısını izlerim; ani bir düşüş, kırmızıdan önce görülmesi gereken bir alarmdır. \"Hiçbir şey test edilmedi\" durumunun her zaman kırmızı olmasını bir tasarım kuralı yaparım.",
      en: "Most likely the tag name was misspelled or the flows folder changed and the run executed zero flows; zero reds were counted as green. To prevent it, I write the \"all flows passed\" check in RunResult so it returns false for an empty list, and I verify separately in the test class that the flow list is not empty. Java's Stream.allMatch returns true on an empty stream; that is mathematically correct but a fake success in a test context. I also track the test count per run in the trend table; a sudden drop is an alarm that should be seen before any red. I make \"nothing was tested\" always red as a design rule.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Planda PR'da API + web smoke (Docker), merge sonrası Maestro smoke (emülatör), gecede regression (BrowserStack) var. Bunu tek bir azure-pipelines.yml'da nasıl kurarsın?",
      en: "The plan has API + web smoke on PR (Docker), Maestro smoke after merge (emulator), and regression at night (BrowserStack). How do you set this up in a single azure-pipelines.yml?",
    },
    a: {
      tr: "trigger ile main'e merge'i, schedules ile gece koşumunu tanımlarım; PR koşumu GitHub'da pr: anahtarıyla, Azure Repos'ta ise branch policy'deki build validation ile gelir. Üç stage yazarım ve her birinin koşulunu Build.Reason değerine bağlarım: PullRequest, IndividualCI/BatchedCI ve Schedule. Emülatör stage'ini KVM'li bir self-hosted havuza, diğerlerini Microsoft-hosted agent'a koyarım; hedef seçimini her stage'de MAESTRO_TARGET ortam değişkeniyle veririm. Her stage'in sonunda aynı yayın şablonunu (Azure Tests, Allure, trend) succeededOrFailed() koşuluyla çağırırım. Bu, Maven'da hızlı testleri test fazına, uzun testleri verify fazına ayırmanın tetikleyici düzeyindeki karşılığıdır.",
      en: "I define the merge to main with trigger and the nightly run with schedules; the PR run comes through the pr: key on GitHub, and through build validation in the branch policy on Azure Repos. I write three stages and tie each one's condition to the Build.Reason value: PullRequest, IndividualCI/BatchedCI, and Schedule. I put the emulator stage on a self-hosted pool with KVM and the others on Microsoft-hosted agents; I give the target choice in each stage with the MAESTRO_TARGET environment variable. At the end of every stage I call the same publish template (Azure Tests, Allure, trend) with the succeededOrFailed() condition. This is the trigger-level counterpart of splitting fast tests into Maven's test phase and long tests into the verify phase.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "BrowserStack anahtarı değişken grubunda gizli olarak tanımlı ama betik onu boş okuyor; ekip anahtarı YAML'a yazmayı öneriyor. Ne yaparsın?",
      en: "The BrowserStack key is defined as secret in the variable group, but the script reads it as empty; the team suggests writing the key into the YAML. What do you do?",
    },
    a: {
      tr: "Anahtarı YAML'a yazmayı reddederim: repoya giren her değer geçmişte kalır ve anahtar ifşa olmuş sayılır. Asıl neden, Azure'un gizli değişkenleri betiklere ortam değişkeni olarak kendiliğinden vermemesidir; değeri adımın env bloğunda açıkça eşlerim. Betiğin başına, gerekli her gizli değerin dolu olduğunu kontrol eden ve yoksa anlaşılır bir mesajla duran bir satır eklerim. Java tarafındaki fabrika da aynı kontrolü yapar: eksik ortam değişkeninde ilk satırda IllegalStateException fırlatır. Böylece \"401 neden geliyor\" araştırması yerine \"anahtar eşlenmemiş\" mesajı doğrudan görünür.",
      en: "I refuse to write the key into the YAML: every value that enters the repo stays in history and the key counts as exposed. The real cause is that Azure does not hand secret variables to scripts as environment variables automatically; I map the value explicitly in the step's env block. At the top of the script I add a line that checks every required secret is set and otherwise stops with a clear message. The Java factory does the same check: on a missing environment variable it throws IllegalStateException on the first line. That way, instead of investigating \"why do we get a 401\", the message \"the key is not mapped\" shows up directly.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Merge sonrası emülatör koşumu için Microsoft-hosted ile self-hosted agent arasında karar vermen gerekiyor. Kararı neye dayandırırsın?",
      en: "You must decide between a Microsoft-hosted and a self-hosted agent for the post-merge emulator run. What do you base the decision on?",
    },
    a: {
      tr: "Önce ölçerim: Microsoft-hosted Linux agent'ının dokümanı makine boyutunu belirtir ama KVM ya da iç içe sanallaştırma desteğinden söz etmez; bu yüzden /dev/kvm ve emulator -accel-check'i geçici bir pipeline adımıyla koştururum. KVM yoksa emülatör pratikte kullanılamaz ve self-hosted bir agent ya da bulut cihaz gerekir. Self-hosted'ın bedeli bakımdır: güncellemeler, disk temizliği, güvenlik yamaları ve agent düştüğünde koşumların beklemesi. Bulut cihazın bedeli kota ve kuyruk süresidir. Kararı ölçüm çıktısı, beklenen koşum sayısı ve bakım yükünü kimin taşıyacağıyla birlikte yazar, ajan imajı değiştiğinde ölçümü tekrarlarım.",
      en: "First I measure: the docs for the Microsoft-hosted Linux agent state the machine size but say nothing about KVM or nested virtualization support, so I run /dev/kvm and emulator -accel-check in a temporary pipeline step. If there is no KVM, the emulator is practically unusable and a self-hosted agent or a cloud device is needed. The cost of self-hosted is maintenance: updates, disk cleanup, security patches, and runs waiting when the agent goes down. The cost of a cloud device is quota and queue time. I write the decision down together with the measurement output, the expected number of runs, and who will carry the maintenance burden, and I repeat the measurement when the agent image changes.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Hangi flow'ların flaky olduğunu tahminle değil veriyle göstermen isteniyor. Trend altyapısını nasıl kurarsın?",
      en: "You are asked to show which flows are flaky with data, not guesses. How do you set up the trend infrastructure?",
    },
    a: {
      tr: "Her koşumdan sonra JUnit XML'i ayrıştırıp her test için bir satırı PostgreSQL'deki test_runs tablosuna yazan küçük bir adım eklerim: koşum numarası, stage, test adı, geçti mi, süre ve zaman. Bağlantı dizesi pipeline'ın gizli değişkeninden gelir. Grafana bu tabloya bir PostgreSQL veri kaynağıyla bağlanır ve flow başına günlük başarı oranını gösterir; flaky flow, başarı oranı ne 0 ne 100 olan ve ardışık koşumlarda sonucu değişen flow'dur. Bu, tek bir koşumun tablosunu veren Azure Tests'in cevaplayamadığı \"zaman içinde ne oldu\" sorusunu cevaplar. Java tarafında aynı veriyi Surefire raporlarından türetmek mümkündür; önemli olan sonucu kalıcı bir yerde biriktirmektir.",
      en: "After every run I add a small step that parses the JUnit XML and writes one row per test into the test_runs table in PostgreSQL: run number, stage, test name, passed or not, duration, and time. The connection string comes from the pipeline's secret variable. Grafana connects to that table through a PostgreSQL data source and shows the daily pass rate per flow; a flaky flow is one whose pass rate is neither 0 nor 100 and whose result changes between consecutive runs. This answers the question \"what happened over time\", which Azure Tests, giving the table of a single run, cannot answer. On the Java side the same data can be derived from Surefire reports; what matters is accumulating the result in a persistent place.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Bir yönetici \"Azure Tests varken Allure ve Grafana neden gerekli, üç araç fazla\" diyor. Nasıl savunursun ya da sadeleştirirsin?",
      en: "A manager says, \"Why do we need Allure and Grafana when we have Azure Tests? Three tools is too many.\" How do you defend or simplify it?",
    },
    a: {
      tr: "Üç araç üç farklı soruyu cevaplar: Azure Tests bu koşumun geçti/kaldı tablosunu, Allure aynı koşumun içini (adımlar, ekler, ortam), Grafana ise zaman içindeki eğilimi gösterir. Üçü de aynı JUnit XML'den beslenir; yani üç ayrı test kodu değil, tek bir kaynağın üç görünümüdür. Yine de sadeleştirmeye açığım: ekip Allure'u açmıyorsa onu kaldırıp ekran görüntülerini pipeline artefaktı olarak tutmak yeterli olabilir. Kararı kullanım verisiyle veririm: hangi rapor hangi sıklıkta açılıyor, hangi kırmızı hangi araçla çözüldü. Java tarafında bunun karşılığı, Surefire raporu, bir HTML rapor ve bir kalite panosu arasında aynı soruyu sormaktır: her biri kime ne söylüyor?",
      en: "The three tools answer three different questions: Azure Tests shows the passed/failed table of this run, Allure shows the inside of the same run (steps, attachments, environment), and Grafana shows the trend over time. All three are fed from the same JUnit XML; so they are not three separate test codes but three views of a single source. Still, I am open to simplifying: if the team never opens Allure, removing it and keeping screenshots as pipeline artifacts may be enough. I decide with usage data: which report is opened how often, and which red was solved with which tool. The Java counterpart is asking the same question about a Surefire report, an HTML report, and a quality dashboard: what does each one tell to whom?",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Ekipte Maestro flow'larının üstüne Cucumber katmanı eklenip eklenmeyeceği tartışılıyor. Kararı nasıl verirsin?",
      en: "The team is debating whether to add a Cucumber layer on top of the Maestro flows. How do you make the decision?",
    },
    a: {
      tr: "İlk sorum şudur: feature dosyalarını kim okuyacak? Maestro flow'u zaten okunabilir bir dildedir; ürün ekibi flow'u anlayabiliyorsa Gherkin katmanı aynı adımı iki yerde tutmak ve bakım maliyetini ikiye katlamak demektir. Öte yandan web ve API testleri zaten Cucumber ile yazılıyorsa, kabul kriterleri feature dosyalarında onaylanıyorsa ve aynı senaryonun web ve mobil karşılıkları tek bir raporda yan yana görülmek isteniyorsa, tutarlılık bu maliyete değebilir. O durumda step tanımı yalnızca ilgili flow'u MaestroRunner üzerinden çağırır; tıklama ve bekleme mantığını Java'ya taşımaz. Kararı teknik bir tercih olarak değil, ekibin kimin neyi okuduğuna dair bir karar olarak, iki haftalık bir denemeyle veririm.",
      en: "My first question is: who will read the feature files? A Maestro flow is already in a readable language; if the product team can understand the flow, a Gherkin layer means keeping the same step in two places and doubling the maintenance cost. On the other hand, if web and API tests are already written with Cucumber, if acceptance criteria are approved in feature files, and if the web and mobile versions of the same scenario should appear side by side in one report, consistency may be worth that cost. In that case the step definition only calls the relevant flow through MaestroRunner; it does not move tapping and waiting logic into Java. I make the decision not as a technical preference but as a decision about who on the team reads what, with a two-week trial.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Süreyi kısaltmak için biri JUnit'in paralel koşumunu açmayı öneriyor; merge sonrası koşumda tek bir emülatör var. Ne olur ve doğru yol nedir?",
      en: "To cut the duration, someone proposes enabling JUnit's parallel execution; the post-merge run has a single emulator. What happens, and what is the right way?",
    },
    a: {
      tr: "JUnit paralelliği birden fazla maestro sürecini aynı anda başlatabilir ve bunlar aynı emülatöre aynı anda dokunur: biri giriş yaparken diğeri uygulamayı sıfırlar ve sonuçlar rastgeleleşir. Paralelliği JUnit'te değil Maestro koşumunun içinde yönetirim: lokalde birden fazla cihaz bağlıysa --shard-split ile flow'ları cihazlara bölerim, gecede BrowserStack'in cihaz listesi ve shard ayarı paralelliği belirler. @TestFactory tek bir koşum başlatır ve sonuçları dağıtır, bu yüzden JUnit tarafında paralellik gerekmez. Java tarafındaki karşılığı, tek bir WebDriver örneğini birden fazla thread'in paylaşmasıdır; çözüm orada da paylaşılan kaynağı çoğaltmaktır, thread sayısını artırmak değil.",
      en: "JUnit parallelism can start several maestro processes at once, and they touch the same emulator at the same time: one logs in while another resets the app, and the results become random. I manage parallelism not in JUnit but inside the Maestro run: locally, with several devices connected, I split the flows across them with --shard-split; at night BrowserStack's device list and shard setting decide parallelism. @TestFactory starts a single run and distributes the results, so no parallelism is needed on the JUnit side. The Java counterpart is several threads sharing a single WebDriver instance; the fix there too is multiplying the shared resource, not increasing the thread count.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Şirket gece koşumunu BrowserStack'ten başka bir bulut sağlayıcıya taşımaya karar verdi. Senin mimarinde ne değişir, ne değişmez?",
      en: "The company decided to move the nightly run from BrowserStack to another cloud provider. In your architecture, what changes and what does not?",
    },
    a: {
      tr: "Yeni sağlayıcı için MaestroRunner'ı uygulayan yeni bir sınıf yazar ve fabrikaya bir dal eklerim; pipeline'da gece stage'inin MAESTRO_TARGET değerini değiştiririm. Test sınıfları, flow'lar, yayın şablonu ve trend tablosu değişmez, çünkü yeni adaptör de aynı RunResult biçimini döndürür. Bu açık-kapalı ilkesinin (OCP) somut sonucudur: sistem yeni bir sınıfla genişler, mevcut sınıflar değişmez; test sınıfı arayüze bağlı olduğu için (DIP) farkı görmez. Geçiş sırasında iki adaptörü bir süre birlikte koşturup sonuçları karşılaştırırım. Bu, Selenium'da RemoteWebDriver'ın adresini bir Grid'den bulut sağlayıcıya çevirmenin mimari karşılığıdır.",
      en: "I write a new class implementing MaestroRunner for the new provider and add a branch to the factory; in the pipeline I change the nightly stage's MAESTRO_TARGET value. The test classes, the flows, the publish template, and the trend table do not change, because the new adapter also returns the same RunResult shape. This is the concrete result of the open-closed principle (OCP): the system extends with a new class and existing classes do not change; because the test class depends on the interface (DIP), it does not see the difference. During the migration I run both adapters side by side for a while and compare the results. This is the architectural counterpart of pointing RemoteWebDriver's address from a Grid to a cloud provider in Selenium.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Son sürümden sonra flaky flow sayısı artıyor ve PR'lar sık sık kırmızıya takılıyor. Hem ekibi bloke etmeden hem de sorunu kaybetmeden nasıl yönetirsin?",
      en: "After the latest release the number of flaky flows is rising and PRs keep getting stuck on red. How do you manage it without blocking the team and without losing the problem?",
    },
    a: {
      tr: "Trend tablosundan, sürümden sonra başarı oranı düşen flow'ları sayıyla çıkarırım; tahminle değil veriyle konuşurum. Bunları bir karantina tag'iyle işaretleyip PR koşumundan dışlarım ama gece koşumunda çalıştırmaya devam ederim; her birine sahibi ve son tarihi olan bir ticket açarım. Karantina süreli olmalıdır: süre dolan flow ya düzeltilir ya da gerçekten gereksizse silinir, yoksa karantina kalıcı bir çöplüğe dönüşür. Aynı zamanda kök nedenleri gruplarım; çoğu zaman birçok flaky flow tek bir ortak nedenden (yeni bir yükleme ekranı, bir izin diyaloğu) gelir. Java tarafındaki karşılığı, @Disabled ile testi kapatıp unutmak yerine izlenen bir karantina süreci işletmektir.",
      en: "From the trend table I pull out, with numbers, the flows whose pass rate dropped after the release; I speak with data, not guesses. I mark them with a quarantine tag and exclude them from the PR run, but keep running them at night; I open a ticket for each with an owner and a deadline. The quarantine must be time-boxed: when time runs out, the flow is either fixed or deleted if truly unnecessary; otherwise the quarantine becomes a permanent dumping ground. At the same time I group the root causes; often many flaky flows come from a single common cause (a new loading screen, a permission dialog). The Java counterpart is running a tracked quarantine process instead of disabling the test with @Disabled and forgetting it.",
    },
  },
  {
    level: 'advanced',
    q: {
      tr: "Yeni işinde ilk dört haftada Maestro'yu ekibe kuracaksın ve ürünü henüz tanımıyorsun. Planını ve ölçülebilir kontrol noktalarını anlat.",
      en: "In your new job you will set up Maestro for the team in the first four weeks, and you do not know the product yet. Describe your plan and its measurable checkpoints.",
    },
    a: {
      tr: "İlk hafta iki riskli varsayımı ölçerim: BrowserStack deneme hesabında bir flow'un koşup koşmadığı ve CI agent'ında KVM olup olmadığı; emülatör ve bulut planı bu iki sonuca bağlıdır. Aynı hafta ürünü tanımak için 2-3 demo flow yazarım. İkinci hafta Java repoda lokal adaptörü ve bir flow'u pipeline'da JUnit raporuyla çalıştırırım; kontrol noktası, flow'un Azure Tests'te ayrı bir satır olarak görünmesidir. Üçüncü ve dördüncü haftada BrowserStack adaptörü ve 5-10 kritik flow gelir, gece koşumu ve trend tablosu kurulur. Her kontrol noktasının sonucunu ekiple paylaşırım; Java'daki bir framework'ü kurarken önce iskelet ve tek test, sonra genişleme yapmanın aynısıdır.",
      en: "In the first week I measure two risky assumptions: whether a flow runs on a BrowserStack trial account and whether the CI agent has KVM; the emulator and cloud plan depend on these two results. In the same week I write 2-3 demo flows to get to know the product. In the second week I run the local adapter and one flow in the Java repo through the pipeline with a JUnit report; the checkpoint is the flow appearing as a separate row in Azure Tests. In the third and fourth weeks come the BrowserStack adapter and 5-10 critical flows, and the nightly run and the trend table are set up. I share the result of every checkpoint with the team; it is the same as building a framework in Java: first a skeleton and a single test, then expansion.",
    },
  },
]

// ─── Film: iyi bir mülakat cevabının yapısı ─────────────────────────────────
const interviewAnswerFilm = {
  type: 'video-scene',
  id: 'maestro-interview-answer-shape-film',
  title: {
    tr: '🎬 "Flow\'un Flaky, Ne Yaparsın?" Sorusuna İyi Bir Cevabın Yapısı',
    en: '🎬 The Shape of a Good Answer to "Your Flow Is Flaky, What Do You Do?"',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'q',       emoji: '❓', label: { tr: 'Soru',             en: 'Question' },         color: '#0ea5e9' },
    { id: 'evidence',emoji: '🖼️', label: { tr: 'Kanıt',            en: 'Evidence' },         color: '#22c55e' },
    { id: 'layer',   emoji: '🧭', label: { tr: 'Katman',           en: 'Layer' },            color: '#8b5cf6' },
    { id: 'fix',     emoji: '🔧', label: { tr: 'Düzeltme',         en: 'Fix' },              color: '#f59e0b' },
    { id: 'guard',   emoji: '🛡️', label: { tr: 'Kalıcı önlem',     en: 'Lasting guard' },    color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Soru geliyor: "Bir flow beş koşumdan birinde kırmızı. Ne yaparsın?" Zayıf cevap tek kelimedir: "retry eklerim". Mülakatçı burada bir araç değil, bir düşünme biçimi arıyor.',
        en: 'The question arrives: "A flow is red in one out of five runs. What do you do?" A weak answer is one word: "I add a retry". The interviewer is looking not for a tool here but for a way of thinking.',
      },
      positions: { q: { x: 50, y: 50, scale: 1.25, pulse: true } },
    },
    {
      caption: {
        tr: 'Güçlü cevap kanıtla başlar: "Kırmızı koşumların ekran görüntülerini ve loglarını yan yana koyarım." Bu cümle, tahmin etmediğini gösterir.',
        en: 'A strong answer starts with evidence: "I put the screenshots and logs of the red runs side by side." That sentence shows you do not guess.',
      },
      positions: {
        q: { x: 22, y: 50, scale: 0.9 },
        evidence: { x: 62, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'q', to: 'evidence', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Sonra katmanı adlandırır: "Cihaz mı hazır değil, yükleme mi uzun, araya bir diyalog mu giriyor, yoksa uygulamada aralıklı bir bug mı var?"',
        en: 'Then it names the layer: "Is the device not ready, is the load long, is a dialog interrupting, or is there an intermittent bug in the app?"',
      },
      positions: {
        evidence: { x: 22, y: 50, scale: 0.9 },
        layer: { x: 62, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'evidence', to: 'layer', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Düzeltmeyi katmana bağlar: yüklemede extendedWaitUntil, diyalogda koşullu adım, cihazda açılış beklemesi, bug\'da ticket. retry yalnızca en sonda ve küçük bir adımda.',
        en: 'It ties the fix to the layer: extendedWaitUntil for loading, a conditional step for a dialog, a boot wait for the device, a ticket for a bug. retry only at the very end, and on a small step.',
      },
      positions: {
        layer: { x: 22, y: 50, scale: 0.9 },
        fix: { x: 62, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'layer', to: 'fix', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Ve kalıcı bir önlemle biter: "Trend tablosunda bu flow\'un başarı oranını izlerim; tekrar düşerse veriyle konuşurum." Java karşılaştırması tek cümle: "WebDriverWait yerine Thread.sleep kullanmamak gibi." Cevap 4-5 cümlede tamamdır.',
        en: 'And it ends with a lasting guard: "I track this flow\'s pass rate in the trend table; if it drops again, I speak with data." The Java comparison is one sentence: "Like not using Thread.sleep instead of WebDriverWait." The answer is complete in 4-5 sentences.',
      },
      positions: {
        fix: { x: 22, y: 50, scale: 0.9 },
        guard: { x: 62, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'fix', to: 'guard', color: '#ef4444' }],
    },
  ],
}

// ─── step-animation: senaryo sorusuna cevap kurma ───────────────────────────
const interviewAnswerSteps = {
  type: 'step-animation',
  id: 'maestro-interview-answer-steps',
  title: {
    tr: 'Adım Adım: Senaryo Sorusuna Cevap Kurmak',
    en: 'Step by Step: Building an Answer to a Scenario Question',
  },
  steps: [
    { id: 1, icon: '👂', label: { tr: 'Belirtiyi tekrar et', en: 'Restate the symptom' }, detail: { tr: 'Sorudaki belirtiyi kendi cümlenle söyle: neyin, nerede, ne sıklıkla kırmızı olduğu. Yanlış anladıysan mülakatçı burada düzeltir.', en: 'Say the symptom from the question in your own words: what is red, where, and how often. If you misunderstood, the interviewer corrects you here.' } },
    { id: 2, icon: '🖼️', label: { tr: 'Kanıtı söyle', en: 'Name the evidence' }, detail: { tr: 'Hangi kanıta bakacağını söyle: ekran görüntüsü, log, ölçüm komutu, trend tablosu.', en: 'Say which evidence you will look at: a screenshot, a log, a measurement command, the trend table.' } },
    { id: 3, icon: '🧭', label: { tr: 'Katmanı seç', en: 'Pick the layer' }, detail: { tr: 'CLI, cihaz, flow, uygulama ya da pipeline: kanıtın gösterdiği katmanı adlandır.', en: 'CLI, device, flow, app, or pipeline: name the layer the evidence points to.' } },
    { id: 4, icon: '🔧', label: { tr: 'Düzeltme + Java', en: 'Fix + Java' }, detail: { tr: 'Katmana uygun düzeltmeyi anlat ve tek cümlelik bir Java karşılaştırması ekle.', en: 'Describe the fix suited to the layer and add a one-sentence Java comparison.' } },
    { id: 5, icon: '🛡️', label: { tr: 'Kalıcı önlem', en: 'Lasting guard' }, detail: { tr: 'Aynı sorunun tekrar etmemesi için ne kurarsın: bir kural, bir kontrol, bir pano ya da bir şablon.', en: 'What you set up so the same problem does not recur: a rule, a check, a dashboard, or a template.' } },
  ],
}

// ─── challenge (order-sort): cevap yapısı ───────────────────────────────────
const interviewOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-interview-answer-order',
  question: {
    tr: 'Bir senaryo sorusuna verilen güçlü cevabın parçalarını sıraya koy.',
    en: 'Put the parts of a strong answer to a scenario question in order.',
  },
  items: [
    { id: '1', text: { tr: 'Belirtiyi kendi cümlenle tekrar et', en: 'Restate the symptom in your own words' }, order: 1 },
    { id: '2', text: { tr: 'Bakacağın kanıtı söyle', en: 'Name the evidence you will look at' }, order: 2 },
    { id: '3', text: { tr: 'Sorunun katmanını adlandır', en: 'Name the layer of the problem' }, order: 3 },
    { id: '4', text: { tr: 'Düzeltmeyi ve Java karşılaştırmasını anlat', en: 'Describe the fix and the Java comparison' }, order: 4 },
    { id: '5', text: { tr: 'Kalıcı önlemle bitir', en: 'End with a lasting guard' }, order: 5 },
  ],
  xpReward: 10,
}

// ─── code-playground: mülakatta canlı düzeltme ──────────────────────────────
const interviewPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-interview',
  id: 'maestro-interview-live-fix-practice',
  label: {
    tr: 'Kendin Dene: Mülakatta Önüne Konan Flow\'daki İki Kusuru Düzelt',
    en: 'Try It Yourself: Fix the Two Flaws in the Flow Put in Front of You in the Interview',
  },
  language: 'yaml',
  task: {
    tr: 'Mülakatçı bu flow\'u gösterip "neresi kırılgan?" diye soruyor. İlk TODO\'ya, sabit bekleme yerine "Siparişlerim" görünene kadar en fazla 15000 ms bekleyen bloğu yaz. İkinci TODO\'ya, flow\'un sonucunu kanıtlayan, "Sipariş #" ile başlayan bir metnin görünür olduğunu doğrulayan satırı yaz.',
    en: 'The interviewer shows this flow and asks, "where is it fragile?" In the first TODO, write the block that waits at most 15000 ms until "My Orders" is visible, instead of a fixed wait. In the second TODO, write the line that proves the flow\'s outcome by verifying that a text starting with "Order #" is visible.',
  },
  explanation: {
    tr: 'Gerçek bir cihaz yok; amaç, canlı kod sorularında en sık gösterilen iki kusuru bulup düzeltmek: sabit bekleme ve sonucu doğrulamayan bir son satır. Düzeltirken nedenini de yüksek sesle söylemek, mülakatta kodun kendisi kadar önemlidir.',
    en: 'There is no real device; the goal is to find and fix the two flaws most often shown in live coding questions: a fixed wait and a last line that does not verify the outcome. Saying the reason out loud while you fix it matters as much as the code itself in an interview.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
- runFlow: subflows/giris.yaml
- tapOn: "Hesabım"
# Sabit bekleme yerine koşula bağlı bekleme
- extendedWaitUntil:
    visible: "Siparişlerim"
    timeout: 15000
- tapOn: "Siparişlerim"
# Son satır bir doğrulama olmalı: regex ile sipariş numarası
- assertVisible: "Sipariş #.*"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
- runFlow: subflows/login.yaml
- tapOn: "My Account"
# A conditional wait instead of a fixed wait
- extendedWaitUntil:
    visible: "My Orders"
    timeout: 15000
- tapOn: "My Orders"
# The last line must be a verification: the order number with regex
- assertVisible: "Order #.*"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
- runFlow: subflows/giris.yaml
- tapOn: "Hesabım"
# Sabit bekleme yerine koşula bağlı bekleme
TODO
- tapOn: "Siparişlerim"
# Son satır bir doğrulama olmalı: regex ile sipariş numarası
TODO`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
- runFlow: subflows/login.yaml
- tapOn: "My Account"
# A conditional wait instead of a fixed wait
TODO
- tapOn: "My Orders"
# The last line must be a verification: the order number with regex
TODO`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
- runFlow: subflows/giris.yaml
- tapOn: "Hesabım"
# Sabit bekleme yerine koşula bağlı bekleme
- extendedWaitUntil:
    visible: "Siparişlerim"
    timeout: 15000
- tapOn: "Siparişlerim"
# Son satır bir doğrulama olmalı: regex ile sipariş numarası
- assertVisible: "Sipariş #.*"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
- runFlow: subflows/login.yaml
- tapOn: "My Account"
# A conditional wait instead of a fixed wait
- extendedWaitUntil:
    visible: "My Orders"
    timeout: 15000
- tapOn: "My Orders"
# The last line must be a verification: the order number with regex
- assertVisible: "Order #.*"`,
  },
  expected: {
    tr: 'Flow artık hızlı ağda hızlı, yavaş ağda yavaş ilerliyor ve sipariş listesi gerçekten yüklenmediyse kırmızı oluyor.',
    en: 'The flow now moves fast on a fast network and slowly on a slow one, and it goes red if the order list did not really load.',
  },
  hints: [
    { tr: 'Koşula bağlı bekleme bloğu, görünmesi beklenen metni ve milisaniye cinsinden tavanı iki ayrı alt anahtarda taşır.', en: 'The conditional wait block carries the expected text and the ceiling in milliseconds as two separate sub-keys.' },
    { tr: 'Metin seçicileri varsayılan olarak regex olduğu için "herhangi bir devam" anlamına gelen iki karakteri sabit önekin arkasına ekleyebilirsin.', en: 'Because text selectors are regex by default, you can append the two characters meaning "anything after" to the fixed prefix.' },
    { tr: 'Mülakatta düzeltmeyi yazarken nedenini de söyle: sabit bekleme ya fazla bekler ya yetmez, doğrulamasız son satır ise kırmızıya hiç dönemez.', en: 'In the interview, say the reason while writing the fix: a fixed wait either waits too long or not long enough, and a last line without verification can never turn red.' },
  ],
  xpReward: 10,
}

const interviewSection = {
  title: { tr: '💼 Mülakat Soruları', en: '💼 Interview Q&A' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🎤',
      content: {
        tr: "Bir mülakat sorusu, bir arıza kaydına benzer: mülakatçı sana bir belirti verir (\"flow beş koşumdan birinde kırmızı\") ve senin onu nasıl ele aldığını izler. Tanım ezberlemek, arıza kaydına ansiklopedi maddesiyle cevap vermek gibidir: doğrudur ama sorunu çözmez. Peki Maestro'yu biliyorsan neden ayrıca cevap yapısına çalışasın? Çünkü bilmek ile anlatabilmek ayrı becerilerdir; baskı altında en bildiğin konuda bile cevap dağılır ve araç adlarının arasına sıkışır. Java tarafında bunu zaten yaşamışsındır: Collections'ı iyi bilen biri bile \"HashMap neden yavaşladı?\" sorusunda önce ölçüm, sonra hipotez, sonra düzeltme sırası kurmazsa zayıf görünür. Bu sekmedeki 50 soru ezber listesi değil, gerçek iş senaryolarıdır ve her cevap aynı iskeleti izler: belirti, kanıt, katman, düzeltme ve Java karşılaştırması, kalıcı önlem. QA bağlamında mülakatçının asıl ölçtüğü şey de budur: kırmızı bir pipeline karşısında sakin, sıralı ve veriye dayalı düşünüp düşünmediğin.",
        en: 'An interview question is like an incident ticket: the interviewer gives you a symptom ("the flow is red in one out of five runs") and watches how you handle it. Memorizing definitions is like answering an incident ticket with an encyclopedia entry: correct, but it does not solve the problem. So if you know Maestro, why practice answer structure separately? Because knowing and explaining are separate skills; under pressure, even on your strongest topic, the answer falls apart and gets lost among tool names. You have already lived this on the Java side: even someone who knows Collections well looks weak on "why did the HashMap slow down?" if they do not build the order of measurement, hypothesis, fix. The 50 questions in this tab are not a memorization list but real work scenarios, and every answer follows the same skeleton: symptom, evidence, layer, fix plus a Java comparison, lasting guard. That is also what the interviewer really measures in QA: whether you think calmly, in order, and with data in front of a red pipeline.',
      },
    },
    {
      type: 'table',
      headers: [
        { tr: 'Seviye', en: 'Level' },
        { tr: 'Adet', en: 'Count' },
        { tr: 'Odak', en: 'Focus' },
      ],
      rows: [
        [{ tr: 'Temel', en: 'Basic' }, '15', { tr: 'Kurulum, flow yapısı, seçici, bekleme, tag', en: 'Setup, flow structure, selectors, waiting, tags' }],
        [{ tr: 'Orta', en: 'Intermediate' }, '20', { tr: 'Flaky teşhis, alt flow, rapor, KVM, BrowserStack', en: 'Flaky diagnosis, subflows, reports, KVM, BrowserStack' }],
        [{ tr: 'İleri', en: 'Advanced' }, '15', { tr: 'Java adaptörü, pipeline tasarımı, trend, mimari kararlar', en: 'Java adapter, pipeline design, trends, architecture decisions' }],
      ],
    },
    interviewAnswerFilm,
    interviewAnswerSteps,
    interviewOrderChallenge,
    interviewPractice,
    {
      type: 'interview-questions',
      relatedTopicId: 'maestro-interview',
      topic: 'Maestro',
      questions: maestroInterviewQuestions,
    },
  ],
}

const interviewFeynman = {
  sectionIndex: 15,
  promptTr: 'Bir Maestro senaryo sorusuna (örneğin "flow\'un flaky, ne yaparsın?") güçlü bir cevabın hangi adımlardan oluştuğunu anlat.',
  promptEn: 'Explain which steps a strong answer to a Maestro scenario question (for example "your flow is flaky, what do you do?") consists of.',
  keywords: [['belirti', 'symptom'], ['kanıt', 'kanit', 'evidence', 'ekran görüntüsü', 'screenshot'], ['katman', 'layer'], ['java'], ['önlem', 'onlem', 'guard', 'trend']],
  minScore: 3,
  modelAnswerTr: "Önce belirtiyi kendi cümlemle tekrar ederim ki doğru anladığımı göstereyim. Sonra bakacağım kanıtı söylerim: hata anındaki ekran görüntüsü, log ya da trend tablosu. Kanıtın gösterdiği katmanı adlandırırım: CLI, cihaz, flow, uygulama ya da pipeline. Katmana uygun düzeltmeyi anlatır, tek cümlelik bir Java karşılaştırması eklerim (örneğin Thread.sleep yerine WebDriverWait). En son aynı sorunun tekrar etmemesi için kurduğum kalıcı önlemi söylerim: bir kural, bir kontrol ya da bir pano. Cevap 4-6 cümlede tamamlanır ve tek kelimelik bir araç adından çok daha güçlüdür.",
  modelAnswerEn: 'First I restate the symptom in my own words to show I understood it correctly. Then I name the evidence I will look at: the screenshot from the moment of failure, the log, or the trend table. I name the layer the evidence points to: CLI, device, flow, app, or pipeline. I describe the fix suited to that layer and add a one-sentence Java comparison (for example WebDriverWait instead of Thread.sleep). Finally I state the lasting guard I set up so the same problem does not recur: a rule, a check, or a dashboard. The answer is complete in 4-6 sentences and much stronger than a one-word tool name.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🍎 Kurulum: macOS (Windows kurulumundan hemen sonra gelir)
// ═══════════════════════════════════════════════════════════════════════════

const macToolboxFilm = {
  type: 'video-scene',
  id: 'maestro-mac-two-roads-film',
  title: {
    tr: "🎬 Mac'te Bir Dokunuşun İki Yolu: adb ve simctl",
    en: '🎬 Two Roads for One Tap on a Mac: adb and simctl',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'maestro', emoji: '🎼', label: { tr: 'Maestro', en: 'Maestro' }, color: '#8b5cf6' },
    { id: 'adb', emoji: '🔌', label: { tr: 'adb', en: 'adb' }, color: '#0ea5e9' },
    { id: 'xcode', emoji: '🧰', label: { tr: 'Xcode araçları', en: 'Xcode tools' }, color: '#f59e0b' },
    { id: 'android', emoji: '🤖', label: { tr: 'Android emülatörü', en: 'Android emulator' }, color: '#22c55e' },
    { id: 'iphone', emoji: '🍎', label: { tr: 'iPhone simülatörü', en: 'iPhone simulator' }, color: '#6366f1' },
  ],
  scenes: [
    {
      caption: {
        tr: "Mac'te iki sanal telefon açık: bir Android emülatörü, bir iPhone simülatörü. Maestro ikisine de dokunabilir ama aynı yoldan gitmez.",
        en: 'Two virtual phones are open on the Mac: an Android emulator and an iPhone simulator. Maestro can tap both, but it does not take the same road.',
      },
      positions: { maestro: { x: 14, y: 50, scale: 1.15 }, android: { x: 84, y: 26 }, iphone: { x: 84, y: 74 } },
    },
    {
      caption: {
        tr: 'Android yolu adb üzerinden geçer. `adb devices` listesinde `emulator-5554   device` satırı varsa bu yol açıktır.',
        en: 'The Android road goes through adb. If `adb devices` shows the line `emulator-5554   device`, this road is open.',
      },
      code: { tr: `adb devices\nemulator-5554   device`, en: `adb devices\nemulator-5554   device` },
      positions: { maestro: { x: 14, y: 50 }, adb: { x: 48, y: 26, scale: 1.15, pulse: true }, android: { x: 84, y: 26, scale: 1.1 }, iphone: { x: 84, y: 74, opacity: 0.45 } },
      beams: [{ from: 'maestro', to: 'adb', color: '#22c55e' }, { from: 'adb', to: 'android', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'iPhone bu listede görünmez, çünkü adb yalnızca Android tanır. iPhone için Xcode araçlarına sorulur: `xcrun simctl list devices booted`.',
        en: 'The iPhone is not in that list, because adb only knows Android. For the iPhone you ask the Xcode tools: `xcrun simctl list devices booted`.',
      },
      code: { tr: `xcrun simctl list devices booted\niPhone 17 (5B6D...) (Booted)`, en: `xcrun simctl list devices booted\niPhone 17 (5B6D...) (Booted)` },
      positions: { maestro: { x: 14, y: 50 }, adb: { x: 48, y: 26, opacity: 0.45 }, xcode: { x: 48, y: 74, scale: 1.15, pulse: true }, android: { x: 84, y: 26, opacity: 0.45 }, iphone: { x: 84, y: 74, scale: 1.1 } },
      beams: [{ from: 'maestro', to: 'xcode', color: '#22c55e' }, { from: 'xcode', to: 'iphone', color: '#22c55e' }],
    },
    {
      caption: {
        tr: '`simctl` bulunamıyorsa Xcode silinmiş değildir; terminal küçük araç kutusunu (CommandLineTools) seçmiştir ve o kutuda simülatör yoktur.',
        en: 'If `simctl` cannot be found, Xcode is not gone; the terminal has selected the small tool box (CommandLineTools), and that box has no simulator.',
      },
      code: { tr: `xcode-select -p\n/Library/Developer/CommandLineTools`, en: `xcode-select -p\n/Library/Developer/CommandLineTools` },
      positions: { maestro: { x: 14, y: 50 }, xcode: { x: 48, y: 74, scale: 0.8, opacity: 0.6 }, iphone: { x: 84, y: 74, opacity: 0.4 } },
      beams: [{ from: 'maestro', to: 'xcode', color: '#ef4444' }],
    },
    {
      caption: {
        tr: "Seçim Xcode'a çevrilince yol yeniden açılır. İki yol da açıkken Maestro'ya hangi telefonu istediğini `--device` ile söylersin.",
        en: 'Once the selection is switched to Xcode, the road opens again. When both roads are open, you tell Maestro which phone you want with `--device`.',
      },
      code: { tr: `sudo xcode-select -s /Applications/Xcode.app`, en: `sudo xcode-select -s /Applications/Xcode.app` },
      positions: { maestro: { x: 14, y: 50, scale: 1.1 }, adb: { x: 48, y: 26 }, xcode: { x: 48, y: 74, scale: 1.1, pulse: true }, android: { x: 84, y: 26 }, iphone: { x: 84, y: 74 } },
      beams: [{ from: 'maestro', to: 'adb', color: '#22c55e' }, { from: 'adb', to: 'android', color: '#22c55e' }, { from: 'maestro', to: 'xcode', color: '#22c55e' }, { from: 'xcode', to: 'iphone', color: '#22c55e' }],
    },
  ],
}

const macVerifySteps = {
  type: 'step-animation',
  id: 'maestro-mac-verify-steps',
  title: { tr: "Adım Adım: Mac'te Kurulum Tamam mı?", en: 'Step by Step: Is the Mac Setup Complete?' },
  steps: [
    { id: 1, icon: '☕', label: { tr: 'java -version', en: 'java -version' }, detail: { tr: '17 ya da üstü görünmeli. Başka sürüm çıkıyorsa `echo $JAVA_HOME` yaz: o satır doluysa Mac en yeni Java\'ya değil ona uyar.', en: 'It must show 17 or higher. If another version shows up, type `echo $JAVA_HOME`: when it is set, the Mac follows it, not the newest Java.' } },
    { id: 2, icon: '🎼', label: { tr: 'maestro --version', en: 'maestro --version' }, detail: { tr: 'Bir sürüm numarası görmelisin. "command not found" çıkarsa yeni bir terminal aç; kurulumun eklediği PATH satırını eski pencere bilmez.', en: 'You should see a version number. On "command not found", open a new terminal; an old window does not know the PATH line the installer added.' } },
    { id: 3, icon: '🤖', label: { tr: 'adb devices', en: 'adb devices' }, detail: { tr: 'Yalnızca Android için. Emülatörün adı ve yanında "device" yazmalı.', en: 'For Android only. You should see the name of the emulator with "device" next to it.' } },
    { id: 4, icon: '🍎', label: { tr: 'xcrun simctl list devices booted', en: 'xcrun simctl list devices booted' }, detail: { tr: 'Yalnızca iPhone için. Açık simülatörün adı ve "(Booted)" yazmalı. "unable to find utility simctl" çıkarsa `xcode-select -p` ile seçili araç kutusuna bak.', en: 'For the iPhone only. You should see the open simulator with "(Booted)". On "unable to find utility simctl", check the selected tool box with `xcode-select -p`.' } },
    { id: 5, icon: '✅', label: { tr: 'maestro test settings.yaml', en: 'maestro test settings.yaml' }, detail: { tr: 'Simülatörde hazır gelen Ayarlar uygulamasıyla üç adımlık bir deneme. Yeşilse kurulum bitti demektir.', en: 'A three-step try with the Settings app that is already on the simulator. If it is green, the setup is done.' } },
  ],
}

const macOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-mac-ios-order',
  question: {
    tr: "Boş bir Mac'te ilk iPhone testini koşturana kadar gereken adımları sıraya diz.",
    en: 'Put the steps in order, from a blank Mac to the first iPhone test.',
  },
  items: [
    { id: '1', text: { tr: 'Java 17 kur ve java -version ile kontrol et', en: 'Install Java 17 and check it with java -version' }, order: 1 },
    { id: '2', text: { tr: "Maestro'yu resmî komutla kur, yeni terminal aç", en: 'Install Maestro with the official command, open a new terminal' }, order: 2 },
    { id: '3', text: { tr: "Xcode'u kur ve bir kez aç", en: 'Install Xcode and open it once' }, order: 3 },
    { id: '4', text: { tr: "Xcode ayarlarında Components bölümünden iOS'u indir", en: 'Download iOS from Components in the Xcode settings' }, order: 4 },
    { id: '5', text: { tr: 'Simülatörü aç, listede (Booted) yazdığını gör', en: 'Open the simulator and see (Booted) in the list' }, order: 5 },
    { id: '6', text: { tr: 'maestro test settings.yaml', en: 'maestro test settings.yaml' }, order: 6 },
  ],
  xpReward: 10,
}

const macFlowPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-setup-macos',
  id: 'maestro-mac-first-ios-flow-practice',
  label: { tr: "Kendin Dene: Android Flow'unu iPhone'a Taşı", en: 'Try It Yourself: Move an Android Flow to the iPhone' },
  language: 'yaml',
  task: {
    tr: "Bu flow simülatördeki Ayarlar uygulamasını açıp General sayfasına girecek. İki TODO'yu doldur: en üste iPhone Ayarlar'ının kimliğini, en alta sayfanın açıldığını kanıtlayan kontrolü yaz.",
    en: 'This flow opens the Settings app on the simulator and goes to the General page. Fill in the two TODOs: at the top, the identity of the iPhone Settings app; at the bottom, the check that proves the page opened.',
  },
  explanation: {
    tr: "Adımlar iki telefonda aynı kalabilir, uygulamanın kimliği kalamaz. Bu alıştırma o tek satırı değiştirmeyi ve sonunda bir kontrol bırakmayı öğretir.",
    en: 'The steps can stay the same on both phones, but the identity of the app cannot. This exercise is about changing that one line and leaving a check at the end.',
  },
  code: { tr: `appId: com.apple.Preferences\n---\n- launchApp\n- tapOn: "General"\n- assertVisible: "About"`, en: `appId: com.apple.Preferences\n---\n- launchApp\n- tapOn: "General"\n- assertVisible: "About"` },
  starterCode: { tr: `appId: TODO\n---\n- launchApp\n- tapOn: "General"\n- TODO`, en: `appId: TODO\n---\n- launchApp\n- tapOn: "General"\n- TODO` },
  solutionCode: { tr: `appId: com.apple.Preferences\n---\n- launchApp\n- tapOn: "General"\n- assertVisible: "About"`, en: `appId: com.apple.Preferences\n---\n- launchApp\n- tapOn: "General"\n- assertVisible: "About"` },
  expected: {
    tr: 'Flow Ayarlar\'ı açar, General\'a dokunur ve About yazısını görünce yeşil biter. Son satır olmasaydı yanlış sayfaya da girse yeşil kalırdı.',
    en: 'The flow opens Settings, taps General and ends green when it sees About. Without the last line it would stay green even on the wrong page.',
  },
  hints: [
    { tr: "iPhone'da Apple'ın kendi uygulamalarının kimliği com.apple ile başlar. Ayarlar'ınki, tercihler kelimesinin İngilizcesidir.", en: "On the iPhone, the identities of Apple's own apps start with com.apple. The one for Settings is the English word for preferences." },
    { tr: "Son satırda bir şeye dokunmuyorsun, bir yazının ekranda göründüğünü doğruluyorsun. General sayfasının ilk satırı About'tur.", en: 'On the last line you do not tap anything; you check that a text is visible. The first line of the General page is About.' },
  ],
  xpReward: 10,
}

const macSetupSection = {
  title: { tr: '🍎 Kurulum: macOS', en: '🍎 Setup on macOS' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🧳',
      content: {
        tr: "Mac'te Maestro kurmak, aynı bavulla iki ülkeye gitmeye benzer: bavul (Java ve Maestro) ortaktır, ama her ülkenin prizi farklıdır. Android'in prizi adb, iPhone'unki Xcode'un araçlarıdır. Peki Maestro zaten ikisine de dokunabiliyorken neden iki ayrı kurulum gerekiyor? Çünkü telefona son adımda Maestro değil, o telefonun kendi aracı bağlanır. Java'daki karşılığı JDBC'dir: sorguyu aynı yazarsın, ama her veritabanı kendi driver'ını ister. İşteki sonucu şudur: `adb devices` listesinde iPhone arayan biri, çalışan bir simülatörü saatlerce bozuk sanabilir. Önce hangi telefon için kurduğuna karar ver, sonra yalnızca onun aracını kur.",
        en: "Installing Maestro on a Mac is like travelling to two countries with one suitcase: the suitcase (Java and Maestro) is shared, but each country has a different socket. Android's socket is adb, the iPhone's is the Xcode tools. So if Maestro can tap both, why do you need two setups? Because in the last step it is not Maestro that connects to the phone but the phone's own tool. The Java parallel is JDBC: you write the same query, but every database wants its own driver. What it means at work: someone who looks for the iPhone in the `adb devices` list can think a working simulator is broken for hours. First decide which phone you are setting up for, then install only its tool.",
      },
    },
    { type: 'heading', text: { tr: '🧭 Hangi Telefon İçin Ne Gerekir?', en: '🧭 What Do You Need for Which Phone?' } },
    {
      type: 'table',
      headers: [
        { tr: 'Parça', en: 'Part' },
        { tr: 'Android emülatörü', en: 'Android emulator' },
        { tr: 'iPhone simülatörü', en: 'iPhone simulator' },
      ],
      rows: [
        ['Java 17 + Maestro', '✅', '✅'],
        [{ tr: 'Telefonu veren', en: 'Provides the phone' }, 'Android Studio', 'Xcode'],
        [{ tr: 'Kontrol komutu', en: 'Check command' }, 'adb devices', 'xcrun simctl list devices booted'],
        [{ tr: 'Hazır demek', en: 'Means ready' }, 'device', 'Booted'],
        [{ tr: 'Uygulama dosyası', en: 'App file' }, '.apk', { tr: '.app (.ipa değil)', en: '.app (not .ipa)' }],
        [{ tr: 'Kabloyla gerçek telefon', en: 'Real phone on a cable' }, '✅', { tr: '❌ bulut gerekir', en: '❌ needs the cloud' }],
      ],
    },
    { type: 'heading', text: { tr: '👣 Yedi Adımda Kurulum', en: '👣 The Setup in Seven Steps' } },
    {
      type: 'table',
      headers: [
        { tr: 'Adım', en: 'Step' },
        { tr: 'Nasıl?', en: 'How?' },
        { tr: 'Bitti mi? Bunu gör', en: 'Done? You should see' },
      ],
      rows: [
        [{ tr: '1. Çipine bak', en: '1. Check your chip' }, { tr: 'Apple menüsü → Bu Mac Hakkında', en: 'Apple menu → About This Mac' }, { tr: 'Apple M… ya da Intel', en: 'Apple M… or Intel' }],
        [{ tr: '2. Java 17', en: '2. Java 17' }, { tr: "adoptium.net → JDK 17 → .pkg (M çipi: aarch64, Intel: x64)", en: 'adoptium.net → JDK 17 → .pkg (M chip: aarch64, Intel: x64)' }, 'java -version → 17'],
        [{ tr: '3. Maestro', en: '3. Maestro' }, { tr: 'Aşağıdaki curl satırı, ardından yeni terminal', en: 'The curl line below, then a new terminal' }, { tr: 'maestro --version → bir sürüm numarası', en: 'maestro --version → a version number' }],
        [{ tr: '4. Android telefon', en: '4. Android phone' }, { tr: 'Android Studio → Virtual Device Manager → Pixel 8 → API 34 (M çipinde arm64-v8a)', en: 'Android Studio → Virtual Device Manager → Pixel 8 → API 34 (arm64-v8a on an M chip)' }, { tr: 'Ekranda telefonun ana ekranı', en: "The phone's home screen" }],
        [{ tr: '5. adb', en: '5. adb' }, { tr: '~/.zshrc dosyasına platform-tools klasörünü ekle', en: 'Add the platform-tools folder to ~/.zshrc' }, 'adb devices → emulator-5554   device'],
        [{ tr: '6. iPhone simülatörü', en: '6. iPhone simulator' }, { tr: "Xcode'u kur ve bir kez aç → Settings → Components → iOS", en: 'Install Xcode and open it once → Settings → Components → iOS' }, { tr: 'Listede (Booted) yazan bir iPhone', en: 'An iPhone marked (Booted) in the list' }],
        [{ tr: '7. İlk test', en: '7. The first test' }, { tr: 'Aşağıdaki settings.yaml', en: 'The settings.yaml below' }, { tr: 'Her adımın yanında işaret', en: 'A tick next to every step' }],
      ],
    },
    {
      type: 'code',
      language: 'bash',
      label: { tr: 'Mac: Java, Maestro ve adb', en: 'Mac: Java, Maestro and adb' },
      code: {
        tr: `# Kurulu bütün Java'ları listele
/usr/libexec/java_home -V

# Maestro'yu resmî komutla kur
# "brew install maestro" YAZMA: o ad başka bir uygulamaya ait
curl -fsSL "https://get.maestro.mobile.dev" | bash

# Kalıcı ayarlar için dosyayı aç (yoksa önce touch oluşturur)
touch ~/.zshrc
open -e ~/.zshrc

# Dosyanın en altına şu üç satırı ekle ve kaydet:
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME=~/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# YENİ bir terminal aç ve kontrol et
java -version        # 17
maestro --version    # bir sürüm numarası
adb devices          # emulator-5554   device`,
        en: `# List every Java that is installed
/usr/libexec/java_home -V

# Install Maestro with the official command
# DON'T type "brew install maestro": that name belongs to another app
curl -fsSL "https://get.maestro.mobile.dev" | bash

# Open the file for settings that stay (touch creates it if it is missing)
touch ~/.zshrc
open -e ~/.zshrc

# Add these three lines at the bottom of the file and save:
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME=~/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Open a NEW terminal and check
java -version        # 17
maestro --version    # a version number
adb devices          # emulator-5554   device`,
      },
    },
    {
      type: 'callout',
      color: 'orange',
      emoji: '🍺',
      title: { tr: 'brew kullanacaksan uzun adı yaz', en: 'If you use brew, type the long name' },
      content: {
        tr: "Homebrew'un kendi listesindeki maestro, yapay zekâ ajanlarını yöneten bambaşka bir masaüstü uygulamasıdır ve hatasız kurulur. Test aracı için dokümandaki üç komut sırayla yazılır (hemen altta). Yanlışını kurduysan brew uninstall maestro ile kaldır.",
        en: "In Homebrew's own list, maestro is a completely different desktop app for managing AI agents, and it installs without an error. For the test tool, type the three commands from the docs in order (right below). If you installed the wrong one, remove it with brew uninstall maestro.",
      },
    },
    {
      type: 'code',
      language: 'bash',
      label: { tr: 'brew ile kurmak istersen', en: 'If you prefer brew' },
      code: `brew tap mobile-dev-inc/tap
brew trust --formula mobile-dev-inc/tap/maestro
brew install mobile-dev-inc/tap/maestro`,
    },
    { type: 'heading', text: { tr: '🍎 iPhone Simülatörü ve İlk Test', en: '🍎 The iPhone Simulator and the First Test' } },
    {
      type: 'code',
      language: 'bash',
      label: { tr: 'Mac: iPhone simülatörünü hazırla', en: 'Mac: prepare the iPhone simulator' },
      code: {
        tr: `# Komut satırı araçlarını kur
xcode-select --install

# Hangi araç kutusu seçili? Xcode.app görünmeli
xcode-select -p
# CommandLineTools yazıyorsa Xcode'a çevir (Mac şifreni sorar)
sudo xcode-select -s /Applications/Xcode.app

# Simülatörü aç ve açık olanları listele
open -a Simulator
xcrun simctl list devices booted
# Beklenen: iPhone ... (Booted)

# Ekipten gelen uygulamayı kur (.app olmalı, .ipa kurulmaz)
xcrun simctl install booted Magaza.app
# Kimliğini bul: CFBundleIdentifier satırı
xcrun simctl listapps booted`,
        en: `# Install the command line tools
xcode-select --install

# Which tool box is selected? It should be Xcode.app
xcode-select -p
# If it says CommandLineTools, switch to Xcode (it asks for your Mac password)
sudo xcode-select -s /Applications/Xcode.app

# Open the simulator and list the ones that are on
open -a Simulator
xcrun simctl list devices booted
# Expected: iPhone ... (Booted)

# Install the app your team sent (it must be a .app, an .ipa won't install)
xcrun simctl install booted Shop.app
# Find its identity: the CFBundleIdentifier line
xcrun simctl listapps booted`,
      },
    },
    {
      type: 'code',
      language: 'yaml',
      label: { tr: 'settings.yaml: uygulama dosyası beklemeden ilk iPhone testi', en: 'settings.yaml: a first iPhone test without waiting for an app file' },
      code: {
        tr: `# Ayarlar uygulaması simülatörde hazır gelir
appId: com.apple.Preferences
---
- launchApp
- tapOn: "General"
- assertVisible: "About"

# Koştur:                 maestro test settings.yaml
# İki telefon da açıksa:  maestro --device <kimlik> test settings.yaml`,
        en: `# The Settings app is already on the simulator
appId: com.apple.Preferences
---
- launchApp
- tapOn: "General"
- assertVisible: "About"

# Run it:                   maestro test settings.yaml
# If both phones are open:  maestro --device <id> test settings.yaml`,
      },
    },
    macToolboxFilm,
    macVerifySteps,
    macOrderChallenge,
    macFlowPractice,
    {
      type: 'quiz',
      question: {
        tr: "Mac'te iPhone simülatörü açık ama `adb devices` boş liste veriyor. Ne anlama gelir?",
        en: 'The iPhone simulator is open on your Mac, but `adb devices` returns an empty list. What does it mean?',
      },
      options: [
        { id: 'a', text: { tr: 'Simülatör bozuk, yeniden kurulmalı', en: 'The simulator is broken and must be reinstalled' } },
        { id: 'b', text: { tr: 'Normal: adb yalnızca Android listeler, iPhone için simctl kullanılır', en: 'It is normal: adb only lists Android, for the iPhone you use simctl' } },
        { id: 'c', text: { tr: 'Maestro kurulu değil', en: 'Maestro is not installed' } },
        { id: 'd', text: { tr: 'Java sürümü yanlış', en: 'The Java version is wrong' } },
      ],
      correct: 'b',
      explanation: {
        tr: "adb Android'in aracıdır, iPhone'u hiç görmez. Açık simülatörleri `xcrun simctl list devices booted` gösterir. Boş adb listesi yalnızca açık bir Android olmadığını söyler.",
        en: "adb is Android's tool and never sees an iPhone. `xcrun simctl list devices booted` shows the open simulators. An empty adb list only says that no Android is open.",
      },
      retryQuestion: {
        question: { tr: '`xcrun simctl` "unable to find utility" diyor, Xcode ise kurulu. İlk ne yaparsın?', en: '`xcrun simctl` says "unable to find utility", but Xcode is installed. What do you do first?' },
        options: [
          { id: 'a', text: { tr: "Xcode'u silip yeniden indiririm", en: 'Delete Xcode and download it again' } },
          { id: 'b', text: { tr: '`xcode-select -p` ile hangi araç kutusunun seçili olduğuna bakarım', en: 'Check which tool box is selected with `xcode-select -p`' } },
          { id: 'c', text: { tr: 'Android Studio kurarım', en: 'Install Android Studio' } },
          { id: 'd', text: { tr: "Mac'e bir iPhone takarım", en: 'Plug an iPhone into the Mac' } },
        ],
        correct: 'b',
        explanation: {
          tr: "CommandLineTools seçiliyse simctl orada yoktur. `sudo xcode-select -s /Applications/Xcode.app` seçimi düzeltir; indirme gerekmez.",
          en: 'If CommandLineTools is selected, simctl is not in there. `sudo xcode-select -s /Applications/Xcode.app` fixes the selection; nothing needs to be downloaded.',
        },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Ekip iPhone uygulamasını Magaza.ipa olarak gönderdi ve simülatör kurmayı reddediyor. Ne yaparsın?',
        en: 'The team sent the iPhone app as Shop.ipa, and the simulator refuses to install it. What do you do?',
      },
      options: [
        { id: 'a', text: { tr: 'Dosyanın adını Magaza.app yaparım', en: 'Rename the file to Shop.app' } },
        { id: 'b', text: { tr: 'Simülatör için derlenmiş .app dosyasını isterim', en: 'Ask for a .app built for the simulator' } },
        { id: 'c', text: { tr: 'adb install ile kurarım', en: 'Install it with adb install' } },
        { id: 'd', text: { tr: "Maestro'yu güncellerim", en: 'Update Maestro' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'Bir .ipa gerçek iPhone için paketlenir. Simülatör için uygulamanın ayrıca derlenmesi gerekir; dosyanın adını değiştirmek içindekini değiştirmez. .ipa dosyasını buluttaki gerçek iPhone testleri için sakla.',
        en: 'An .ipa is packed for a real iPhone. For the simulator the app has to be built separately; renaming the file does not change what is inside. Keep the .ipa for your tests on real iPhones in the cloud.',
      },
      retryQuestion: {
        question: { tr: "Android'de yeşil olan flow, iPhone simülatöründe daha `launchApp` satırında kalıyor. En olası sebep?", en: 'A flow that is green on Android fails on the `launchApp` line on the iPhone simulator. What is the most likely cause?' },
        options: [
          { id: 'a', text: { tr: "appId hâlâ Android uygulamasının kimliği", en: "The appId is still the Android app's identity" } },
          { id: 'b', text: { tr: 'iPhone YAML dosyası okuyamaz', en: 'An iPhone cannot read YAML files' } },
          { id: 'c', text: { tr: 'launchApp yalnızca Android komutudur', en: 'launchApp is an Android-only command' } },
          { id: 'd', text: { tr: 'Simülatörün ekranı küçük', en: "The simulator's screen is small" } },
        ],
        correct: 'a',
        explanation: {
          tr: "Her telefonun kendi uygulama kimlikleri vardır. Adımlar aynı kalabilir, appId iPhone'daki bundle ID ile değişmelidir.",
          en: 'Each phone has its own app identities. The steps can stay the same, but the appId must change to the bundle ID on the iPhone.',
        },
      },
    },
  ],
}

const macSetupFeynman = {
  sectionIndex: 2,
  promptTr: "Mac kullanan bir arkadaşına, Maestro'nun Android emülatörüne ve iPhone simülatörüne neden farklı araçlarla bağlandığını ve her ikisinin hazır olduğunu nasıl kontrol edeceğini anlat.",
  promptEn: 'Explain to a friend with a Mac why Maestro connects to the Android emulator and the iPhone simulator with different tools, and how to check that each one is ready.',
  keywords: [['adb'], ['xcode', 'simctl'], ['android', 'emülatör', 'emulator'], ['iphone', 'ios', 'simülatör', 'simulator'], ['device', 'booted', 'kontrol', 'check']],
  minScore: 3,
  modelAnswerTr: "Java ve Maestro iki telefon için de ortaktır, ama telefona son bağlantıyı o telefonun kendi aracı kurar. Android için bu araç adb'dir: adb devices yazarım, emülatörün yanında device görürsem hazırdır. iPhone simülatörünü ise Xcode'un araçları yönetir: xcrun simctl list devices booted yazarım, yanında Booted görürsem hazırdır. adb listesinde iPhone görünmemesi bir hata değildir, çünkü adb yalnızca Android tanır.",
  modelAnswerEn: "Java and Maestro are shared by both phones, but the last connection is made by the phone's own tool. For Android that tool is adb: I type adb devices, and if I see device next to the emulator, it is ready. The iPhone simulator is controlled by the Xcode tools: I type xcrun simctl list devices booted, and if I see Booted, it is ready. It is not an error that the iPhone is missing from the adb list, because adb only knows Android.",
}

// ═══════════════════════════════════════════════════════════════════════════
// 🚀 İlk Testin: Adım Adım (Kurulum'dan hemen sonra gelir)
// ═══════════════════════════════════════════════════════════════════════════
// Örnekler, her Android emülatöründe hazır gelen Rehber (Contacts) uygulamasını
// kullanır: öğrenen kişinin elinde bir APK olmadan da gerçekten koşabilsin diye.

const firstTestFilm = {
  type: 'video-scene',
  id: 'maestro-first-test-file-to-phone-film',
  title: {
    tr: '🎬 Boş Dosyadan Yeşil Teste: Beş Satırın Yolculuğu',
    en: '🎬 From an Empty File to a Green Test: The Journey of Five Lines',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'file',     emoji: '📄', label: { tr: 'contacts.yaml', en: 'contacts.yaml' }, color: '#6366f1' },
    { id: 'terminal', emoji: '⌨️', label: { tr: 'Terminal',      en: 'Terminal' },      color: '#0ea5e9' },
    { id: 'maestro',  emoji: '🎼', label: { tr: 'Maestro',       en: 'Maestro' },       color: '#8b5cf6' },
    { id: 'phone',    emoji: '📱', label: { tr: 'Rehber açık',   en: 'Contacts open' }, color: '#22c55e' },
    { id: 'result',   emoji: '✅', label: { tr: 'Yeşil',         en: 'Green' },         color: '#16a34a' },
  ],
  scenes: [
    {
      caption: { tr: 'Her şey küçük bir metin dosyasıyla başlar. contacts.yaml içinde derlenecek bir kod yok, yalnızca yapılacak işlerin listesi var.', en: 'Everything starts with a small text file. contacts.yaml has no code to compile, only a list of things to do.' },
      positions: { file: { x: 50, y: 50, scale: 1.3, pulse: true } },
    },
    {
      caption: { tr: 'Terminalde `maestro test contacts.yaml` yazarsın. Bu komut tek bir şey söyler: "Şu listeyi oku ve sırayla yap."', en: 'In the terminal you type `maestro test contacts.yaml`. The command says just one thing: "Read this list and do it in order."' },
      positions: { file: { x: 22, y: 50, scale: 0.95 }, terminal: { x: 60, y: 50, scale: 1.2, pulse: true } },
      beams: [{ from: 'file', to: 'terminal' }],
    },
    {
      caption: { tr: 'Maestro ilk satırda hangi uygulamayla çalışacağını öğrenir: appId. Bu ad telefonda bulunamazsa koşum burada biter.', en: 'From the first line Maestro learns which app to work with: the appId. If that name isn\'t on the phone, the run ends right here.' },
      positions: { file: { x: 14, y: 50, scale: 0.85 }, maestro: { x: 50, y: 50, scale: 1.25, pulse: true }, phone: { x: 86, y: 50, scale: 0.9 } },
      beams: [{ from: 'file', to: 'maestro' }],
    },
    {
      caption: { tr: '`launchApp` telefonda Rehber uygulamasını açar, `tapOn` "Create contact" düğmesine dokunur. Bunları emülatör ekranında kendi gözünle izlersin.', en: '`launchApp` opens the Contacts app on the phone, `tapOn` taps the "Create contact" button. You can watch both happen on the emulator screen.' },
      positions: { maestro: { x: 28, y: 50, scale: 1.0 }, phone: { x: 72, y: 50, scale: 1.3, pulse: true } },
      beams: [{ from: 'maestro', to: 'phone' }],
    },
    {
      caption: { tr: '`assertVisible` bu kez dokunmaz, sorar: "First name" kutusu ekranda mı? Dosyayı teste dönüştüren satır budur.', en: '`assertVisible` doesn\'t tap this time, it asks: is the "First name" field on the screen? This is the line that turns the file into a test.' },
      positions: { maestro: { x: 28, y: 50, scale: 1.15, pulse: true }, phone: { x: 72, y: 50, scale: 1.1 } },
      beams: [{ from: 'phone', to: 'maestro', color: '#22c55e' }],
    },
    {
      caption: { tr: 'Cevap evet. Terminalde bütün satırlar işaretlenir ve test yeşil biter. Artık her yeni satır, bu çalışan dosyanın üstüne eklenir.', en: 'The answer is yes. Every line in the terminal gets its mark and the test ends green. From now on each new line is added on top of this working file.' },
      positions: { file: { x: 14, y: 50, scale: 0.85 }, maestro: { x: 38, y: 50, scale: 0.9 }, phone: { x: 62, y: 50, scale: 0.9 }, result: { x: 87, y: 50, scale: 1.3, pulse: true } },
      beams: [{ from: 'phone', to: 'result', color: '#22c55e' }],
    },
  ],
}

const firstTestRunSteps = {
  type: 'step-animation',
  id: 'maestro-first-test-growing-steps',
  title: { tr: 'Adım Adım: Bir Flow Nasıl Büyütülür?', en: 'Step by Step: How Do You Grow a Flow?' },
  steps: [
    { id: 1, icon: '🚪', label: { tr: 'Yalnız launchApp yaz, koş', en: 'Write only launchApp, run it' }, detail: { tr: 'Uygulama açılıyorsa Java, Maestro, adb ve telefon birlikte çalışıyor demektir. Buradan sonraki hatalar kurulumda değil, eklediğin satırdadır.', en: 'If the app opens, Java, Maestro, adb and the phone all work together. Any error after this is in the line you added, not in the setup.' } },
    { id: 2, icon: '👆', label: { tr: 'Bir tapOn ekle, koş', en: 'Add one tapOn, run it' }, detail: { tr: 'Ekranda gördüğün yazıyı harfi harfine yaz. Doğru yere dokunduğunu emülatörde izle.', en: 'Write the text exactly as you see it on the screen. Watch the emulator to see that it taps the right place.' } },
    { id: 3, icon: '⌨️', label: { tr: 'Bir inputText ekle, koş', en: 'Add one inputText, run it' }, detail: { tr: 'inputText nereye yazacağını bilmez, seçili kutuya yazar. Bu yüzden önünde her zaman o kutuya dokunan bir tapOn vardır.', en: 'inputText doesn\'t know where to type, it types into the selected field. That is why a tapOn on that field always comes before it.' } },
    { id: 4, icon: '👀', label: { tr: 'assertVisible ile bitir, koş', en: 'Finish with assertVisible, run it' }, detail: { tr: 'Kendine sor: "Bunun çalıştığını gözümle nereden anlarım?" O yazıyı assertVisible satırına koy.', en: 'Ask yourself: "How would I see with my own eyes that this worked?" Put that text in the assertVisible line.' } },
    { id: 5, icon: '💥', label: { tr: 'Bir kez bilerek boz', en: 'Break it once on purpose' }, detail: { tr: 'assertVisible içindeki yazıyı değiştir ve koş. Kırmızı olmuyorsa test hiçbir şeyi korumuyordur. Gördükten sonra geri al.', en: 'Change the text in assertVisible and run it. If it doesn\'t turn red, the test protects nothing. Once you have seen it, change it back.' } },
  ],
}

const firstTestOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-first-test-routine-order',
  question: { tr: 'İlk testini sıfırdan yazıp koşacaksın. Adımları doğru sıraya diz.', en: 'You are about to write and run your first test from scratch. Put the steps in the right order.' },
  items: [
    { id: '1', text: { tr: 'Emülatörü aç, ana ekranı bekle', en: 'Start the emulator, wait for its home screen' }, order: 1 },
    { id: '2', text: { tr: 'adb devices yaz, "device" satırını gör', en: 'Type adb devices, see the "device" line' }, order: 2 },
    { id: '3', text: { tr: 'contacts.yaml dosyasına appId, --- ve launchApp yaz', en: 'Write appId, --- and launchApp into contacts.yaml' }, order: 3 },
    { id: '4', text: { tr: 'maestro test contacts.yaml ile koş, uygulamanın açıldığını gör', en: 'Run maestro test contacts.yaml, see the app open' }, order: 4 },
    { id: '5', text: { tr: 'tapOn satırını ekle, yeniden koş', en: 'Add the tapOn line, run it again' }, order: 5 },
    { id: '6', text: { tr: 'assertVisible ile sonucu kontrol et', en: 'Check the result with assertVisible' }, order: 6 },
  ],
  xpReward: 10,
}

const firstTestPractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-first-test',
  id: 'maestro-first-test-new-contact-practice',
  label: { tr: 'Kendin Dene: Rehbere Kişi Ekleyen Test', en: 'Try It Yourself: A Test That Adds a Contact' },
  language: 'yaml',
  task: {
    tr: 'Test "Ayse" adında bir kişi ekliyor ama üç satırı eksik. Önce "First name" kutusuna dokun, sonra "Ayse" yaz, en sonda da ekranda "Ayse" yazdığını kontrol et.',
    en: 'The test adds a contact named "Ayse", but three lines are missing. First tap the "First name" field, then type "Ayse", and at the end check that the screen shows "Ayse".',
  },
  explanation: {
    tr: 'Burada telefon koşmaz, yazdığın satırlar doğru çözümle karşılaştırılır. Geçtikten sonra aynı dosyayı kendi emülatöründe de koş; asıl öğreten an, telefonun kendi kendine yazdığını görmektir.',
    en: 'No phone runs here; your lines are compared with the right solution. Once it passes, run the same file on your own emulator too; the moment that really teaches is seeing the phone type by itself.',
  },
  code: {
    tr: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Ad kutusunu seç ve yaz
- tapOn: "First name"
- inputText: "Ayse"
- tapOn: "Save"
# Kayıt gerçekten oluştu mu?
- assertVisible: "Ayse"`,
    en: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Select the name field and type
- tapOn: "First name"
- inputText: "Ayse"
- tapOn: "Save"
# Was the contact really created?
- assertVisible: "Ayse"`,
  },
  starterCode: {
    tr: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Ad kutusunu seç ve yaz
TODO
TODO
- tapOn: "Save"
# Kayıt gerçekten oluştu mu?
TODO`,
    en: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Select the name field and type
TODO
TODO
- tapOn: "Save"
# Was the contact really created?
TODO`,
  },
  solutionCode: {
    tr: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Ad kutusunu seç ve yaz
- tapOn: "First name"
- inputText: "Ayse"
- tapOn: "Save"
# Kayıt gerçekten oluştu mu?
- assertVisible: "Ayse"`,
    en: `appId: com.google.android.contacts
---
- launchApp:
    clearState: true
- tapOn: "Create contact"
# Select the name field and type
- tapOn: "First name"
- inputText: "Ayse"
- tapOn: "Save"
# Was the contact really created?
- assertVisible: "Ayse"`,
  },
  expected: {
    tr: 'Test artık bir kullanıcının üç hareketini yapıyor: kutuyu seçiyor, yazıyor ve kaydın gerçekten göründüğünü kontrol ediyor.',
    en: 'The test now makes the three moves of a user: it selects the field, types, and checks that the contact really shows up.',
  },
  hints: [
    { tr: 'Kutunun üstünde "First name" yazıyor. Düğmeye dokunurken kullandığın komut kutular için de geçerlidir.', en: 'The field says "First name". The command you use to tap a button works for fields too.' },
    { tr: 'Yazma komutunun adı "girdi metni" demek: inputText. Hangi kutuya yazacağını ona söylemezsin, bir önceki satırda seçmiş olursun.', en: 'The typing command is inputText. You don\'t tell it which field to use; you already selected the field on the line before.' },
    { tr: 'Son TODO bir hareket değil, bir sorudur: "Ayse" yazısı görünüyor mu? Cevabı assertVisible verir.', en: 'The last TODO is not an action but a question: is the text "Ayse" visible? assertVisible answers it.' },
  ],
  xpReward: 10,
}

const firstTestSection = {
  title: { tr: '🚀 İlk Testin: Adım Adım', en: '🚀 Your First Test' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '🅿️',
      content: {
        tr: "İlk testi kendi uygulamanla değil, telefonda hazır gelen Rehber ile yazacaksın; tıpkı direksiyona ilk kez boş bir otoparkta geçmek gibi. Orada trafik, yokuş ve korna yoktur; araba stop ederse sebebin sen olduğunu bilirsin. Peki asıl test edeceğin uygulama varken neden önce Rehber? Çünkü ilk kırmızıda iki şüpheli olmasın: Rehber çalıştığı bilinen bir uygulamadır, test kalırsa sorun yazdığın satırdadır. Java'da ilk gün bir veritabanı projesiyle değil \"Hello World\" ile başlamanın sebebi de aynıdır; fark şu ki burada class, main metodu ve derleme adımı yok, beş satırlık bir metin dosyası yetiyor. İşte de bu alışkanlık işine yarar: yeni bir bilgisayarda ya da CI'da önce bilinen küçük bir testi koşarsın, o yeşilse asıl testlere geçersin ve bozuk bir ortam yüzünden boşuna bug açmazsın.",
        en: 'You will write your first test not with your own app but with Contacts, which is already on the phone; just like getting behind the wheel for the first time in an empty parking lot. There is no traffic, no hill and no honking, and if the car stalls you know it was you. But why Contacts first, when you have an app you actually need to test? So that your first red run doesn\'t have two suspects: Contacts is known to work, so if the test fails, the problem is in the line you wrote. It is the same reason you start Java with "Hello World" and not with a database project; the difference is that here there is no class, no main method and no compile step, a five-line text file is enough. The habit pays off at work too: on a new computer or in CI you run a small test you trust first, and only when it is green do you move on, so you never report a bug that was really a broken environment.',
      },
    },
    { type: 'heading', text: { tr: '⏱️ On Dakikalık Plan', en: '⏱️ A Ten-Minute Plan' } },
    {
      type: 'table',
      headers: [
        { tr: 'Ne yapacaksın?', en: 'What do you do?' },
        { tr: 'Ne görmelisin?', en: 'What should you see?' },
        { tr: 'Görmüyorsan', en: 'If you don\'t' },
      ],
      rows: [
        [{ tr: '1. Emülatörü başlat', en: '1. Start the emulator' }, { tr: 'Telefonun ana ekranı', en: 'The phone\'s home screen' }, { tr: 'Bir iki dakika bekle, ilk açılış yavaştır', en: 'Wait a minute or two, the first start is slow' }],
        [{ tr: '2. adb devices yaz', en: '2. Type adb devices' }, 'emulator-5554   device', { tr: 'Kurulum sekmesindeki 4. filme dön', en: 'Go back to film 4 in the Setup tab' }],
        [{ tr: '3. Klasörü aç, dosyayı yaz', en: '3. Make the folder, write the file' }, 'contacts.yaml', { tr: 'Dosya adı .txt ile bitmesin', en: 'Make sure the name doesn\'t end in .txt' }],
        [{ tr: '4. maestro test contacts.yaml', en: '4. maestro test contacts.yaml' }, { tr: 'Telefonda Rehber açılır, satırlar işaretlenir', en: 'Contacts opens on the phone, the lines get their marks' }, { tr: 'Kırmızı satırı oku, aşağıdaki tabloya bak', en: 'Read the red line, see the table below' }],
      ],
    },
    { type: 'heading', text: { tr: '✍️ Dosyayı Yaz ve Koş', en: '✍️ Write the File and Run It' } },
    {
      type: 'code',
      language: 'powershell',
      title: { tr: 'Windows (PowerShell): klasör, dosya, koşum', en: 'Windows (PowerShell): folder, file, run' },
      code: {
        tr: `# 1) Testlerin duracağı bir klasör aç ve içine gir
mkdir C:\\maestro-testlerim
cd C:\\maestro-testlerim

# 2) Boş dosyayı oluştur ve Not Defteri ile aç
New-Item contacts.yaml
notepad contacts.yaml

# 3) Aşağıdaki flow'u yapıştır, kaydet (Ctrl+S), sonra koş
maestro test contacts.yaml`,
        en: `# 1) Make a folder for your tests and go into it
mkdir C:\\my-maestro-tests
cd C:\\my-maestro-tests

# 2) Create an empty file and open it in Notepad
New-Item contacts.yaml
notepad contacts.yaml

# 3) Paste the flow below, save it (Ctrl+S), then run it
maestro test contacts.yaml`,
      },
    },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'contacts.yaml: ilk testin', en: 'contacts.yaml: your first test' },
      code: {
        tr: `# Hangi uygulama? Rehber'in paket adı
appId: com.google.android.contacts
---
# Uygulamayı aç
- launchApp
# Yeni kişi düğmesine dokun
- tapOn: "Create contact"
# Form açıldı mı? Asıl test bu satır
- assertVisible: "First name"`,
        en: `# Which app? The package name of Contacts
appId: com.google.android.contacts
---
# Open the app
- launchApp
# Tap the new contact button
- tapOn: "Create contact"
# Did the form open? This line is the actual test
- assertVisible: "First name"`,
      },
    },
    firstTestFilm,
    {
      type: 'callout',
      color: 'amber',
      emoji: '🔔',
      title: { tr: 'İlk Açılışta Bir Pencere Çıkarsa', en: 'If a Window Pops Up the First Time' },
      content: {
        tr: 'Rehber ilk açılışta bildirim ya da hesap izni sorabilir ve o pencere düğmenin önüne geçer. Emülatörde ne yazdığına bak ve launchApp satırının altına ona dokunan bir satır ekle, örneğin tapOn: "Allow". Telefonun dili Türkçe ise düğme yazıları da Türkçedir ve bu flow onları bulamaz; ilk denemelerde emülatörün dilini İngilizce bırak.',
        en: 'The first time it opens, Contacts may ask for permission to send notifications or use an account, and that window covers the button. Read what it says on the emulator and add a line under launchApp that taps it, for example tapOn: "Allow". If the phone\'s language is not English, the button texts are different too and this flow won\'t find them; keep the emulator in English for your first tries.',
      },
    },
    { type: 'heading', text: { tr: '🌱 Testi Büyüt: Satır Satır', en: '🌱 Grow the Test: Line by Line' } },
    firstTestRunSteps,
    {
      type: 'code',
      language: 'bash',
      title: { tr: 'Yazarken en çok kullanacağın dört komut', en: 'The four commands you will use most while writing' },
      code: {
        tr: `# Dosyayı koşmadan yazım hatası ara (telefon gerekmez)
maestro check-syntax contacts.yaml

# Bir kez koş
maestro test contacts.yaml

# Dosyayı izle: her kaydettiğinde kendiliğinden koşar (durdurmak: Ctrl+C)
maestro test -c contacts.yaml

# Ekrandaki öğelerin adını ve id'sini yazdır
maestro hierarchy`,
        en: `# Look for typing mistakes without running (no phone needed)
maestro check-syntax contacts.yaml

# Run it once
maestro test contacts.yaml

# Watch the file: it runs by itself every time you save (stop: Ctrl+C)
maestro test -c contacts.yaml

# Print the names and ids of what is on the screen
maestro hierarchy`,
      },
    },
    { type: 'heading', text: { tr: '🔴 İlk Kırmızıda Ne Yapacaksın?', en: '🔴 What Do You Do at the First Red?' } },
    {
      type: 'table',
      headers: [
        { tr: 'Kırmızı olan', en: 'What is red' },
        { tr: 'Büyük ihtimalle', en: 'Most likely' },
        { tr: 'Yap', en: 'Do this' },
      ],
      rows: [
        [{ tr: 'Hiçbir satır koşmadı', en: 'Not one line ran' }, { tr: 'Dosyada boşluk ya da yazım hatası', en: 'A spacing or typing mistake in the file' }, 'maestro check-syntax contacts.yaml'],
        ['launchApp', { tr: 'Paket adı farklı ya da uygulama yok', en: 'A different package name, or no such app' }, 'adb shell pm list packages'],
        ['tapOn', { tr: 'Yazı ekranda farklı ya da önünde pencere var', en: 'The text is different, or a window is in front of it' }, { tr: 'Hata anının ekran görüntüsüne bak', en: 'Look at the screenshot of that moment' }],
        ['assertVisible', { tr: 'Bir önceki adım beklediğin ekranı açmadı', en: 'The step before didn\'t open the screen you expected' }, { tr: 'Aynı adımı parmağınla dene', en: 'Try the same step with your finger' }],
      ],
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Her Seferinde Bir Tuğla', en: 'Think in LEGO: One Brick at a Time' },
      content: {
        tr: 'Yirmi tuğlayı üst üste dizip sonra sallarsan kule yıkılır ve hangi tuğlanın gevşek olduğunu bilemezsin. Her tuğladan sonra hafifçe salla: devrildiyse suçlu, son koyduğun tuğladır. Flow yazarken sallamak, dosyayı koşmaktır. İkinci oyun: bitmiş kulenin en üstündeki tuğlayı bilerek çek. Kule hiç tepki vermiyorsa o tuğla kuleye bağlı değilmiş; hiç kırmızı olmayan bir assertVisible de böyledir.',
        en: 'If you stack twenty bricks and only then shake the tower, it falls and you can\'t tell which brick was loose. Shake it gently after every brick: if it tips over, the last brick you placed is to blame. When you write a flow, shaking means running the file. Second game: pull out the top brick of the finished tower on purpose. If the tower doesn\'t react at all, that brick was never attached; an assertVisible that can never turn red is just like that.',
      },
    },
    firstTestOrderChallenge,
    firstTestPractice,
    {
      type: 'quiz',
      question: {
        tr: 'Flow\'un şu üç adımdan oluşuyor: launchApp, tapOn: "Create contact", tapOn: "Save". Koşum yeşil bitti. Neyi kanıtladın?',
        en: 'Your flow has three steps: launchApp, tapOn: "Create contact", tapOn: "Save". The run ended green. What have you proven?',
      },
      options: [
        { id: 'a', text: { tr: 'Kişinin rehbere kaydedildiğini', en: 'That the contact was saved' } },
        { id: 'b', text: { tr: 'Yalnızca iki düğmenin bulunup dokunulabildiğini', en: 'Only that two buttons could be found and tapped' } },
        { id: 'c', text: { tr: 'Uygulamada hiç bug olmadığını', en: 'That the app has no bugs' } },
        { id: 'd', text: { tr: 'Formun bütün alanlarının çalıştığını', en: 'That every field in the form works' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'Dokunmak bir hareket, kontrol etmek ayrı bir iştir. Kayıt başarısız olsa ve ekranda hata yazsa bile bu flow yeşil kalır, çünkü sonuca bakan bir assertVisible satırı yoktur.',
        en: 'Tapping is an action, checking is a separate job. Even if saving failed and the screen showed an error, this flow would stay green, because no assertVisible line looks at the result.',
      },
      retryQuestion: {
        question: { tr: 'Aynı flow\'u gerçek bir teste dönüştürmek için sonuna ne eklersin?', en: 'What do you add at the end to turn that flow into a real test?' },
        options: [
          { id: 'a', text: { tr: 'Bir tapOn: "Save" daha', en: 'One more tapOn: "Save"' } },
          { id: 'b', text: { tr: 'Kaydedilen adı arayan bir assertVisible', en: 'An assertVisible that looks for the saved name' } },
          { id: 'c', text: { tr: 'Bir launchApp daha', en: 'One more launchApp' } },
          { id: 'd', text: { tr: 'Boş bir satır', en: 'An empty line' } },
        ],
        correct: 'b',
        explanation: { tr: 'Kullanıcı kaydın olduğunu, adı ekranda görünce anlar. assertVisible testin de aynı şeye bakmasını sağlar.', en: 'A user knows the contact was saved when they see the name on the screen. assertVisible makes the test look at the same thing.' },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'On satırlık bir flow\'u tek seferde yazdın, koştun ve altıncı satır kırmızı. Yedinci ile onuncu satırlar hakkında ne söyleyebilirsin?',
        en: 'You wrote a ten-line flow in one go, ran it, and the sixth line is red. What can you say about lines seven to ten?',
      },
      options: [
        { id: 'a', text: { tr: 'Hepsi çalışıyor', en: 'They all work' } },
        { id: 'b', text: { tr: 'Hepsi bozuk', en: 'They are all broken' } },
        { id: 'c', text: { tr: 'Hiçbir şey; koşum altıncı satırda durdu', en: 'Nothing; the run stopped at the sixth line' } },
        { id: 'd', text: { tr: 'Maestro onları sildi', en: 'Maestro deleted them' } },
      ],
      correct: 'c',
      explanation: {
        tr: 'Maestro ilk hatada durur, sonraki satırlara sıra gelmez. Onlarda da hata olabilir, bunu ancak altıncı satır düzelince öğrenirsin. Satır satır koşarak yazmanın sebebi budur.',
        en: 'Maestro stops at the first error, so the next lines never get their turn. They may have mistakes too, and you only find out once line six is fixed. That is why you write and run line by line.',
      },
      retryQuestion: {
        question: { tr: 'Yazarken her kaydettiğinde testin kendiliğinden koşmasını istiyorsun. Hangi komut?', en: 'While writing, you want the test to run by itself every time you save. Which command?' },
        options: [
          { id: 'a', text: 'maestro check-syntax contacts.yaml' },
          { id: 'b', text: 'maestro test -c contacts.yaml' },
          { id: 'c', text: 'maestro hierarchy' },
          { id: 'd', text: 'adb devices' },
        ],
        correct: 'b',
        explanation: { tr: '-c, continuous (sürekli) demektir. Maestro dosyayı izler ve her kayıtta baştan koşar.', en: '-c stands for continuous. Maestro watches the file and runs it from the start on every save.' },
      },
    },
  ],
}

const firstTestFeynman = {
  sectionIndex: 3,
  promptTr: 'Hiç test yazmamış bir arkadaşına, beş satırlık ilk Maestro testinin nasıl yazılıp koşulduğunu ve hangi satırın onu gerçekten "test" yaptığını anlat.',
  promptEn: 'Tell a friend who has never written a test how a first five-line Maestro test is written and run, and which line really makes it a "test".',
  keywords: [['appid', 'uygulama', 'app'], ['launch', 'aç', 'open'], ['tap', 'dokun'], ['assert', 'kontrol', 'doğrula', 'check'], ['maestro test', 'koş', 'run', 'çalıştır']],
  minScore: 3,
  modelAnswerTr: 'Küçük bir metin dosyası açarım. En üste hangi uygulamayla çalışacağımı, yani appId yazarım. Altına sırayla yapılacakları eklerim: launchApp ile uygulamayı aç, tapOn ile düğmeye dokun. Son satır assertVisible olur ve beklediğim yazının ekranda olup olmadığına bakar. Dosyayı test yapan bu satırdır; o olmadan telefon yalnızca kendi kendine tıklar. Terminalde maestro test ve dosya adını yazınca satırlar sırayla koşar, kırmızı olursa ilk kırmızı satırda durur. Yeni satırları tek tek ekleyip her seferinde koşarım, böylece hatanın son eklediğim satırda olduğunu bilirim.',
  modelAnswerEn: 'I create a small text file. At the top I write which app I am working with, the appId. Below it I list what to do in order: open the app with launchApp, tap the button with tapOn. The last line is assertVisible, and it checks whether the text I expect is on the screen. That line makes the file a test; without it the phone just taps by itself. In the terminal I type maestro test and the file name, the lines run in order, and if one is red the run stops there. I add new lines one at a time and run each time, so I know the mistake is in the line I added last.',
}

// ═══════════════════════════════════════════════════════════════════════════
// 🧪 Örnek Flow'lar (Bekleme'den hemen sonra gelir)
// ═══════════════════════════════════════════════════════════════════════════

const examplePatternFilm = {
  type: 'video-scene',
  id: 'maestro-examples-three-moves-film',
  title: {
    tr: '🎬 Her Örnekte Aynı Üç Hareket: Hazırla, Yap, Kontrol Et',
    en: '🎬 The Same Three Moves in Every Example: Prepare, Act, Check',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'prepare', emoji: '🧹', label: { tr: 'Hazırla',        en: 'Prepare' },       color: '#0ea5e9' },
    { id: 'act',     emoji: '👆', label: { tr: 'Yap',            en: 'Act' },           color: '#8b5cf6' },
    { id: 'check',   emoji: '👀', label: { tr: 'Kontrol et',     en: 'Check' },         color: '#22c55e' },
    { id: 'app',     emoji: '🛍️', label: { tr: 'Mağaza',         en: 'The shop' },      color: '#f59e0b' },
    { id: 'bug',     emoji: '🐞', label: { tr: 'Gizli bug',      en: 'A hidden bug' },  color: '#ef4444' },
  ],
  scenes: [
    {
      caption: { tr: 'Giriş, sepet, profil: üç farklı ekran. Ama iyi bir flow hepsinde aynı üç hareketi yapar. Önce temiz bir başlangıç hazırlar.', en: 'Login, cart, profile: three different screens. But a good flow makes the same three moves on all of them. First it prepares a clean start.' },
      positions: { prepare: { x: 28, y: 50, scale: 1.3, pulse: true }, app: { x: 74, y: 50, scale: 1.0 } },
      beams: [{ from: 'prepare', to: 'app' }],
    },
    {
      caption: { tr: '`launchApp` ve `clearState` dünkü oturumu ve sepeti siler. Atlarsan test, dün kimin ne yaptığına göre geçer ya da kalır.', en: '`launchApp` with `clearState` wipes yesterday\'s login and cart. Skip it, and the test passes or fails depending on what someone did yesterday.' },
      positions: { prepare: { x: 28, y: 50, scale: 1.1 }, app: { x: 74, y: 50, scale: 1.25, pulse: true } },
      beams: [{ from: 'prepare', to: 'app', color: '#0ea5e9' }],
    },
    {
      caption: { tr: 'İkinci hareket: kullanıcının yaptığını yap. Kutuya dokun, yaz, düğmeye bas. Bu kısım hep `tapOn` ve `inputText` satırlarından oluşur.', en: 'Second move: do what the user does. Tap the field, type, press the button. This part is always made of `tapOn` and `inputText` lines.' },
      positions: { prepare: { x: 14, y: 50, scale: 0.8 }, act: { x: 42, y: 50, scale: 1.3, pulse: true }, app: { x: 80, y: 50, scale: 1.05 } },
      beams: [{ from: 'act', to: 'app' }],
    },
    {
      caption: { tr: 'Burada durursan flow yeşil biter ama bug içeride kalır: ürün sepete hiç eklenmemiş olabilir ve kimse bakmamıştır.', en: 'Stop here and the flow ends green while the bug stays inside: the product may never have reached the cart, and nobody looked.' },
      positions: { act: { x: 24, y: 50, scale: 0.9 }, app: { x: 60, y: 50, scale: 1.1 }, bug: { x: 84, y: 50, scale: 1.2, pulse: true } },
      beams: [{ from: 'act', to: 'app' }],
    },
    {
      caption: { tr: 'Üçüncü hareket sonuca bakar. `assertVisible` olması gerekeni, `assertNotVisible` olmaması gerekeni kontrol eder.', en: 'The third move looks at the result. `assertVisible` checks what must be there, `assertNotVisible` checks what must not.' },
      positions: { app: { x: 34, y: 50, scale: 1.0 }, bug: { x: 56, y: 50, scale: 0.9 }, check: { x: 82, y: 50, scale: 1.3, pulse: true } },
      beams: [{ from: 'check', to: 'bug', color: '#22c55e' }],
    },
    {
      caption: { tr: 'Aşağıdaki dört örneği okurken satırları bu üç gruba ayır. Kendi uygulamana geçtiğinde değişen yalnızca ekrandaki yazılar olacak.', en: 'As you read the four examples below, sort the lines into these three groups. When you move to your own app, only the texts on the screen will change.' },
      positions: { prepare: { x: 18, y: 50, scale: 1.1 }, act: { x: 50, y: 50, scale: 1.1 }, check: { x: 82, y: 50, scale: 1.1 } },
      beams: [{ from: 'prepare', to: 'act', color: '#22c55e' }, { from: 'act', to: 'check', color: '#22c55e' }],
    },
  ],
}

const exampleReadingSteps = {
  type: 'step-animation',
  id: 'maestro-examples-adapt-steps',
  title: { tr: 'Adım Adım: Bir Örneği Kendi Uygulamana Uyarla', en: 'Step by Step: Adapt an Example to Your Own App' },
  steps: [
    { id: 1, icon: '📦', label: { tr: 'appId satırını değiştir', en: 'Change the appId line' }, detail: { tr: 'Paket adını telefona sor: adb shell pm list packages. Listedeki adı olduğu gibi kopyala.', en: 'Ask the phone for the package name: adb shell pm list packages. Copy the name from the list as it is.' } },
    { id: 2, icon: '🔤', label: { tr: 'Tırnak içindeki yazıları değiştir', en: 'Change the texts in quotes' }, detail: { tr: 'Senin düğmende "Login" yerine "Giriş Yap" yazıyor olabilir. Büyük küçük harf ve noktalama dahil ekrandakini yaz.', en: 'Your button may say "Sign in" instead of "Login". Write what the screen shows, including punctuation.' } },
    { id: 3, icon: '🖱️', label: { tr: 'Yazısız düğmeleri Studio ile bul', en: 'Find buttons without text with Studio' }, detail: { tr: 'Yalnız simgesi olan düğmelerde Maestro Studio ya da maestro hierarchy sana id\'yi gösterir.', en: 'For buttons that only have an icon, Maestro Studio or maestro hierarchy shows you the id.' } },
    { id: 4, icon: '👀', label: { tr: 'Son satırı kendin düşün', en: 'Think up the last line yourself' }, detail: { tr: 'Kontrol satırı kopyalanamaz. "Bu iş başarılı olduğunda ekranda ne değişir?" sorusunun cevabı uygulamana özeldir.', en: 'The check can\'t be copied. "What changes on the screen when this works?" has an answer that belongs to your app.' } },
  ],
}

const exampleOrderChallenge = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'maestro-examples-profile-order',
  question: { tr: 'Profildeki adı değiştiren testi doğru sıraya diz. Kutuda eski ad yazılı.', en: 'Put the test that changes the profile name in order. The old name is already in the field.' },
  items: [
    { id: '1', text: 'tapOn: "Name"', order: 1 },
    { id: '2', text: 'eraseText', order: 2 },
    { id: '3', text: 'inputText: "Fatma"', order: 3 },
    { id: '4', text: 'hideKeyboard', order: 4 },
    { id: '5', text: 'tapOn: "Save"', order: 5 },
    { id: '6', text: 'assertVisible: "Fatma"', order: 6 },
  ],
  xpReward: 10,
}

const examplePractice = {
  type: 'code-playground',
  relatedTopicId: 'maestro-example-flows',
  id: 'maestro-examples-cart-practice',
  label: { tr: 'Kendin Dene: Listenin Altındaki Kulaklık', en: 'Try It Yourself: The Headphones Down the List' },
  language: 'yaml',
  task: {
    tr: 'Kulaklık uzun bir listenin altında, ekranda görünmüyor. İlk TODO\'ya "Kulaklık" yazısı görünene kadar kaydıran iki satırı yaz. Son TODO\'da sepette "Kulaklık" yazdığını kontrol et.',
    en: 'The headphones are far down a long list and not on the screen. At the first TODO write the two lines that scroll until "Headphones" is visible. At the last TODO check that the cart shows "Headphones".',
  },
  explanation: {
    tr: 'Kaydırma komutunun altındaki element satırı içeriden başlar, çünkü onun bir ayarıdır. Kaç kez kaydırılacağını yazmazsın, neyin aranacağını yazarsın.',
    en: 'The element line under the scroll command starts further in, because it is one of its settings. You don\'t write how many times to scroll, you write what to look for.',
  },
  code: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Ürün görünene kadar listeyi kaydır
- scrollUntilVisible:
    element: "Kulaklık"
- tapOn: "Kulaklık"
- tapOn: "Sepete Ekle"
- tapOn: "Sepetim"
# Ürün sepette mi?
- assertVisible: "Kulaklık"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Scroll the list until the product shows up
- scrollUntilVisible:
    element: "Headphones"
- tapOn: "Headphones"
- tapOn: "Add to Cart"
- tapOn: "My Cart"
# Is the product in the cart?
- assertVisible: "Headphones"`,
  },
  starterCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Ürün görünene kadar listeyi kaydır
TODO
- tapOn: "Kulaklık"
- tapOn: "Sepete Ekle"
- tapOn: "Sepetim"
# Ürün sepette mi?
TODO`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Scroll the list until the product shows up
TODO
- tapOn: "Headphones"
- tapOn: "Add to Cart"
- tapOn: "My Cart"
# Is the product in the cart?
TODO`,
  },
  solutionCode: {
    tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Ürün görünene kadar listeyi kaydır
- scrollUntilVisible:
    element: "Kulaklık"
- tapOn: "Kulaklık"
- tapOn: "Sepete Ekle"
- tapOn: "Sepetim"
# Ürün sepette mi?
- assertVisible: "Kulaklık"`,
    en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Scroll the list until the product shows up
- scrollUntilVisible:
    element: "Headphones"
- tapOn: "Headphones"
- tapOn: "Add to Cart"
- tapOn: "My Cart"
# Is the product in the cart?
- assertVisible: "Headphones"`,
  },
  expected: {
    tr: 'Listeye yarın elli ürün eklense de test aynı kalır: ne aradığını söylüyor, kaç kez kaydıracağını saymıyor.',
    en: 'Even if fifty products are added tomorrow, the test stays the same: it says what it is looking for and doesn\'t count the scrolls.',
  },
  hints: [
    { tr: 'Komutun adı ne yaptığını söylüyor: scrollUntilVisible, yani "görünene kadar kaydır". Satırın sonuna iki nokta koy, ayarı bir alt satıra yaz.', en: 'The command says what it does: scrollUntilVisible. End the line with a colon and put its setting on the next line.' },
    { tr: 'Alt satır dört boşlukla başlar ve element: ile aranan yazıyı söyler.', en: 'The next line starts with four spaces and names the text to look for with element:' },
    { tr: 'Sepet ekranına geçtikten sonra dokunma, yalnızca bak: ürünün adı görünüyor mu?', en: 'Once you are on the cart screen don\'t tap, just look: is the product\'s name there?' },
  ],
  xpReward: 10,
}

const exampleFlowsSection = {
  title: { tr: "🧪 Örnek Flow'lar", en: '🧪 Example Flows' },
  blocks: [
    {
      type: 'simple-box',
      emoji: '👩‍🍳',
      content: {
        tr: "Yemek yapmayı malzeme listesi ezberleyerek değil, birkaç temel yemeği baştan sona pişirerek öğrenirsin: menemeni yapan kişi, malzemesi farklı olsa da omleti de çıkarır. Bu sekmedeki dört flow da öyle dört temel tarif: giriş, uzun listede arama, form güncelleme ve değişen bir fiyatı doğrulama. Komutları zaten görmüşken neden bir de bütün örneklere bakasın? Çünkü zor olan tek bir komut değil, hangisinin hangisinden önce geleceğidir; kutuyu silmeden yazan bir flow'da her satır doğrudur ama sonuç yanlıştır. Java'da da String metotlarını tek tek bilmek yetmez, çalışan bir login testi okuyunca Page Object ve WebDriverWait yerine oturur; burada o testin tamamı on satır olduğu için kalıbı tek bakışta görürsün. İşte de yeni bir ekran geldiğinde boş dosyaya bakmazsın: en yakın tarifi kopyalar, yazıları değiştirir ve asıl zamanını ekranda neyin doğru olması gerektiğini düşünmeye ayırırsın.",
        en: 'You don\'t learn to cook by memorizing ingredients but by making a few basic dishes from start to finish: someone who can make scrambled eggs can manage an omelette too. The four flows in this tab are basic recipes like that: logging in, finding something in a long list, updating a form, and checking a price that changes. But you have already seen the commands, so why read whole examples? Because the hard part isn\'t a single command, it is which one comes before which; in a flow that types without erasing first, every line is right and the result is wrong. In Java too, knowing the String methods one by one isn\'t enough; Page Object and WebDriverWait only fall into place when you read a login test that works. Here that whole test is ten lines, so you see the pattern at a glance. And at work, when a new screen arrives, you don\'t stare at an empty file: you copy the closest recipe, change the texts, and spend your time on what should be true on the screen.',
      },
    },
    { type: 'heading', text: { tr: '🧭 Hangi Ekranda Hangi Tarif?', en: '🧭 Which Recipe for Which Screen?' } },
    {
      type: 'table',
      headers: [
        { tr: 'Ekranda ne var?', en: 'What is on the screen?' },
        { tr: 'Anahtar komut', en: 'Key command' },
        { tr: 'Unutulan satır', en: 'The line people forget' },
      ],
      rows: [
        [{ tr: 'Giriş formu', en: 'A login form' }, 'inputText', { tr: 'Yanlış şifreyle assertNotVisible', en: 'assertNotVisible with a wrong password' }],
        [{ tr: 'Uzun bir liste', en: 'A long list' }, 'scrollUntilVisible', { tr: 'Kaydırdıktan sonra tapOn', en: 'The tapOn after scrolling' }],
        [{ tr: 'Dolu bir kutu', en: 'A filled field' }, 'eraseText', 'hideKeyboard'],
        [{ tr: 'Değişen bir sayı', en: 'A number that changes' }, 'copyTextFrom', { tr: 'İlk değeri saklayan evalScript', en: 'The evalScript that keeps the first value' }],
      ],
    },
    examplePatternFilm,
    { type: 'heading', text: { tr: '1️⃣ Giriş: Doğru ve Yanlış Şifre', en: '1️⃣ Login: Right and Wrong Password' } },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'login-wrong.yaml: yanlış şifre içeri almamalı', en: 'login-wrong.yaml: a wrong password must not get in' },
      code: {
        tr: `appId: com.ornek.magaza
---
# Hazırla: dünkü oturumu sil
- launchApp:
    clearState: true
# Yap: yanlış şifreyle dene
- tapOn: "E-posta"
- inputText: "ali@ornek.com"
- tapOn: "Şifre"
- inputText: "Yanlis1"
- hideKeyboard
- tapOn: "Giriş Yap"
# Kontrol et: uyarı var, ana sayfa yok
- assertVisible: "Şifre yanlış"
- assertNotVisible: "Hoş geldin.*"`,
        en: `appId: com.example.shop
---
# Prepare: wipe yesterday's login
- launchApp:
    clearState: true
# Act: try a wrong password
- tapOn: "Email"
- inputText: "ali@example.com"
- tapOn: "Password"
- inputText: "Wrong1"
- hideKeyboard
- tapOn: "Login"
# Check: the warning is there, the home page is not
- assertVisible: "Wrong password"
- assertNotVisible: "Welcome.*"`,
      },
    },
    { type: 'heading', text: { tr: '2️⃣ Uzun Listede Ürün Bulma', en: '2️⃣ Finding a Product in a Long List' } },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'cart.yaml: listenin altındaki ürünü ekle', en: 'cart.yaml: add the product further down' },
      code: {
        tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
# Görünene kadar kaydır, en fazla 20 saniye ara
- scrollUntilVisible:
    element: "Mouse"
    timeout: 20000
- tapOn: "Mouse"
- tapOn: "Sepete Ekle"
# Parantez özel bir işarettir, önüne ters çizgi gelir
- assertVisible: "Sepet \\\\(1\\\\)"`,
        en: `appId: com.example.shop
---
- launchApp:
    clearState: true
# Scroll until it shows, look for 20 seconds at most
- scrollUntilVisible:
    element: "Mouse"
    timeout: 20000
- tapOn: "Mouse"
- tapOn: "Add to Cart"
# A bracket is a special sign, so slashes go before it
- assertVisible: "Cart \\\\(1\\\\)"`,
      },
    },
    { type: 'heading', text: { tr: '3️⃣ Dolu Bir Formu Güncelleme', en: '3️⃣ Updating a Filled Form' } },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'profile.yaml: eski adı sil, yenisini yaz', en: 'profile.yaml: erase the old name, type the new one' },
      code: {
        tr: `appId: com.ornek.magaza
---
- launchApp
- tapOn: "Profilim"
- tapOn: "Ad"
# Silmezsen "AyseFatma" olur
- eraseText
- inputText: "Fatma"
# Klavye Kaydet düğmesini örtmesin
- hideKeyboard
- tapOn: "Kaydet"
- assertVisible: "Fatma"`,
        en: `appId: com.example.shop
---
- launchApp
- tapOn: "My Profile"
- tapOn: "Name"
# Without this it becomes "AyseFatma"
- eraseText
- inputText: "Fatma"
# Don't let the keyboard cover the Save button
- hideKeyboard
- tapOn: "Save"
- assertVisible: "Fatma"`,
      },
    },
    { type: 'heading', text: { tr: '4️⃣ Her Gün Değişen Fiyatı Doğrulama', en: '4️⃣ Checking a Price That Changes Daily' } },
    {
      type: 'code',
      language: 'yaml',
      title: { tr: 'cart-total.yaml: iki ekranı karşılaştır', en: 'cart-total.yaml: compare two screens' },
      code: {
        tr: `appId: com.ornek.magaza
---
- launchApp:
    clearState: true
- tapOn: "Mouse"
# Ürün sayfasındaki fiyatı oku ve sakla
- copyTextFrom:
    id: "productPrice"
- evalScript: \${output.price = maestro.copiedText}
- tapOn: "Sepete Ekle"
- tapOn: "Sepetim"
# Sepetteki toplamı oku ve ilkiyle karşılaştır
- copyTextFrom:
    id: "cartTotal"
- assertTrue: \${maestro.copiedText == output.price}`,
        en: `appId: com.example.shop
---
- launchApp:
    clearState: true
- tapOn: "Mouse"
# Read the price on the product page and keep it
- copyTextFrom:
    id: "productPrice"
- evalScript: \${output.price = maestro.copiedText}
- tapOn: "Add to Cart"
- tapOn: "My Cart"
# Read the total in the cart and compare it with the first one
- copyTextFrom:
    id: "cartTotal"
- assertTrue: \${maestro.copiedText == output.price}`,
      },
    },
    { type: 'heading', text: { tr: '🔧 Kendi Uygulamana Uyarla', en: '🔧 Adapt It to Your Own App' } },
    exampleReadingSteps,
    {
      type: 'callout',
      color: 'blue',
      emoji: '📥',
      title: { tr: 'Daha Fazla Örnek: Tek Komut', en: 'More Examples: One Command' },
      content: {
        tr: 'Terminale maestro download-samples yaz. Maestro, çalışan örnek flow\'ları bulunduğun klasöre indirir. Önce oku, sonra bir satırını değiştir ve ne olacağını tahmin edip koş; en hızlı öğreten yol budur.',
        en: 'Type maestro download-samples in the terminal. Maestro downloads working sample flows into your current folder. Read one first, then change a line, guess what will happen and run it; that is the fastest way to learn.',
      },
    },
    {
      type: 'callout',
      color: 'purple',
      emoji: '🧱',
      title: { tr: 'LEGO ile Düşün: Üç Renkli Kule', en: 'Think in LEGO: A Three-Colour Tower' },
      content: {
        tr: 'Bir flow\'un satırlarını üç renge boya: mavi hazırlık, mor hareket, yeşil kontrol. Kule hep mavi ile başlar, yeşil ile biter. Yeşili olmayan bir kule gördüğünde eksik olanı saymana gerek kalmaz. İkinci oyun: iki kulenin yalnız mor tuğlaları farklıysa ortak mavi tuğlaları tek parçaya çevir; bunu bir sonraki sekmede alt flow olarak yapacaksın.',
        en: 'Paint the lines of a flow in three colours: blue for preparing, purple for acting, green for checking. A tower always starts blue and ends green. When you see one with no green, you don\'t have to count what is missing. Second game: if two towers differ only in their purple bricks, turn the shared blue ones into a single piece; that is what you will do in the next tab with a subflow.',
      },
    },
    exampleOrderChallenge,
    examplePractice,
    {
      type: 'quiz',
      question: {
        tr: 'Yanlış şifre testinde yalnız assertVisible: "Şifre yanlış" var. Uygulamadaki bug şu: uyarı çıkıyor ama kullanıcı yine de içeri giriyor. Test ne yapar?',
        en: 'A wrong-password test only has assertVisible: "Wrong password". The app has this bug: the warning appears, but the user gets in anyway. What does the test do?',
      },
      options: [
        { id: 'a', text: { tr: 'Kırmızı olur, bug\'ı yakalar', en: 'It turns red and catches the bug' } },
        { id: 'b', text: { tr: 'Yeşil kalır, çünkü yalnız uyarıya bakıyor', en: 'It stays green, because it only looks at the warning' } },
        { id: 'c', text: { tr: 'Hiç koşmaz', en: 'It doesn\'t run at all' } },
        { id: 'd', text: { tr: 'Maestro iki ekranı da kendiliğinden kontrol eder', en: 'Maestro checks both screens by itself' } },
      ],
      correct: 'b',
      explanation: {
        tr: 'Test yalnızca sorduğun soruyu cevaplar. Uyarı gerçekten göründüğü için yeşil kalır. İçeri girilmediğini ayrıca sormalısın: ana sayfaya ait bir yazı için assertNotVisible ekle.',
        en: 'A test only answers the question you asked. The warning did appear, so it stays green. You have to ask separately whether the user stayed out: add assertNotVisible for a text that belongs to the home page.',
      },
      retryQuestion: {
        question: { tr: 'Bir şeyin ekranda OLMAMASI gerektiğini hangi komut kontrol eder?', en: 'Which command checks that something must NOT be on the screen?' },
        options: [
          { id: 'a', text: 'assertVisible' },
          { id: 'b', text: 'assertNotVisible' },
          { id: 'c', text: 'hideKeyboard' },
          { id: 'd', text: 'eraseText' },
        ],
        correct: 'b',
        explanation: { tr: 'assertNotVisible, yazı ekrandaysa testi kırmızı yapar. Silinen bir kayıt ya da girilmemesi gereken bir sayfa için kullanılır.', en: 'assertNotVisible turns the test red if the text is on the screen. Use it for a deleted record or a page nobody should reach.' },
      },
    },
    {
      type: 'quiz',
      question: {
        tr: 'Sepet toplamı testinde ürün sayfasındaki fiyatı okudun, ama evalScript ile saklamayı unuttun ve sepette yeniden copyTextFrom kullandın. maestro.copiedText içinde ne var?',
        en: 'In the cart total test you read the price on the product page, but forgot to keep it with evalScript, and used copyTextFrom again in the cart. What is in maestro.copiedText?',
      },
      options: [
        { id: 'a', text: { tr: 'İki fiyat da, sırayla', en: 'Both prices, in order' } },
        { id: 'b', text: { tr: 'Yalnız ürün sayfasındaki fiyat', en: 'Only the price from the product page' } },
        { id: 'c', text: { tr: 'Yalnız sepetteki toplam; ilk değer kayboldu', en: 'Only the total in the cart; the first value is gone' } },
        { id: 'd', text: { tr: 'Hiçbir şey', en: 'Nothing' } },
      ],
      correct: 'c',
      explanation: {
        tr: 'copiedText tek bir değer tutar ve her yeni okuma öncekinin üstüne yazar. Karşılaştırma yapabilmek için ilk değeri output.price gibi kendi adıyla saklaman gerekir.',
        en: 'copiedText holds a single value, and every new read replaces the last one. To compare, you have to keep the first value under a name of its own, such as output.price.',
      },
      retryQuestion: {
        question: { tr: 'Fiyatı flow\'a "1450" diye elle yazmanın sorunu nedir?', en: 'What is the problem with typing the price "1450" into the flow by hand?' },
        options: [
          { id: 'a', text: { tr: 'Maestro sayıları okuyamaz', en: 'Maestro can\'t read numbers' } },
          { id: 'b', text: { tr: 'Fiyat değiştiği gün, uygulama sağlamken test kırmızı olur', en: 'The day the price changes, the test turns red while the app is fine' } },
          { id: 'c', text: { tr: 'Test daha yavaş koşar', en: 'The test runs slower' } },
          { id: 'd', text: { tr: 'Hiçbir sorunu yoktur', en: 'There is no problem' } },
        ],
        correct: 'b',
        explanation: { tr: 'Fiyat değişen bir veridir. Test, sayının kendisini değil iki ekranın aynı sayıyı gösterdiğini kontrol etmelidir.', en: 'A price is data that changes. The test should check not the number itself but that both screens show the same one.' },
      },
    },
  ],
}

const exampleFlowsFeynman = {
  sectionIndex: 7,
  promptTr: 'İyi bir flow\'un üç hareketini (hazırla, yap, kontrol et) bir giriş testi üzerinden anlat. Kontrol kısmı olmasa ne kaybederdin?',
  promptEn: 'Explain the three moves of a good flow (prepare, act, check) using a login test. What would you lose without the check?',
  keywords: [['hazırla', 'temiz', 'clearstate', 'prepare', 'clean'], ['dokun', 'yaz', 'tap', 'type', 'input'], ['kontrol', 'assert', 'check', 'doğrula'], ['yanlış şifre', 'wrong password', 'şifre', 'password'], ['bug', 'yeşil', 'green']],
  minScore: 3,
  modelAnswerTr: 'Önce hazırlarım: uygulamayı clearState ile temiz açarım ki dünkü oturum teste karışmasın. Sonra kullanıcının yaptığını yaparım: e-posta kutusuna dokunur, yazarım, şifreyi yazar ve giriş düğmesine basarım. En son kontrol ederim: doğru şifrede karşılama yazısı görünmeli, yanlış şifrede uyarı görünmeli ama ana sayfa görünmemeli. Kontrol olmasaydı flow yalnızca düğmelere basardı. Yanlış şifre içeri alsa bile koşum yeşil biter ve bug fark edilmeden yayına çıkardı.',
  modelAnswerEn: 'First I prepare: I open the app clean with clearState so yesterday\'s login doesn\'t leak into the test. Then I do what a user does: tap the email field, type, enter the password and press login. Last I check: with the right password the welcome text must be there, with a wrong password the warning must be there and the home page must not. Without the check, the flow would only press buttons. Even if a wrong password got in, the run would end green and the bug would ship unnoticed.',
}

// @@SEKME-EKLE@@ — yeni sekme sabitleri bu satırın ÜSTÜNE eklenir.

const sections = [
  whySection,
  setupSection,
  macSetupSection,
  firstTestSection,
  flowAnatomySection,
  selectorsSection,
  waitingSection,
  exampleFlowsSection,
  subflowsSection,
  workspaceSection,
  emulatorSection,
  browserstackSection,
  adapterSection,
  pipelineSection,
  troubleshootingSection,
  interviewSection,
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
  '⚙️ Kurulum: Windows, Linux',
  '🍎 Kurulum: macOS',
  '🚀 İlk Testin: Adım Adım',
  '📄 Flow Anatomisi',
  '🎯 Seçiciler',
  '⏱️ Bekleme ve Flakiness',
  "🧪 Örnek Flow'lar",
  '🧩 Alt Flow, Parametre, Koşul',
  '🗂️ Workspace, Tag ve Rapor',
  '🐳 Emülatör, Docker ve KVM',
  "☁️ BrowserStack'te Maestro",
  '☕ Java Reposunda Maestro: Adaptör',
  '🚀 Pipeline: Azure, Allure, Grafana',
  '🚨 Yaygın Hatalar',
  '💼 Mülakat Soruları',
]

const enTabs = [
  '📱 Why Maestro?',
  '⚙️ Setup: Windows, Linux',
  '🍎 Setup on macOS',
  '🚀 Your First Test',
  '📄 Flow Anatomy',
  '🎯 Selectors',
  '⏱️ Waiting & Flakiness',
  '🧪 Example Flows',
  '🧩 Subflows, Params, Conditions',
  '🗂️ Workspace, Tags & Reports',
  '🐳 Emulator, Docker & KVM',
  '☁️ Maestro on BrowserStack',
  '☕ Maestro in a Java Repo: Adapter',
  '🚀 Pipeline: Azure, Allure, Grafana',
  '🚨 Troubleshooting',
  '💼 Interview Q&A',
]

// ─── Export ─────────────────────────────────────────────────────────────────

export const maestroData = {
  tr: { hero: trHero, tabs: trTabs, sections },
  en: { hero: enHero, tabs: enTabs, sections },
  // 2026-12-27: araya üç sekme girdi (Kurulum: macOS → 2, İlk Testin → 3, Örnek Flow'lar → 7).
  // Kayıtlı ilerleme sıra numarasıyla tutulduğu için eski numaralar yenilerine
  // taşınır; bu harita olmasa kullanıcının ✓'leri yanlış sekmelere kayardı.
  progressMigration: {
    version: 2,
    tabMap: { 0: [0], 1: [1], 2: [4], 3: [5], 4: [6], 5: [8], 6: [9], 7: [10], 8: [11], 9: [12], 10: [13], 11: [14], 12: [15] },
  },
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
  setupFeynman,
  macSetupFeynman,
  firstTestFeynman,
  flowAnatomyFeynman,
  selectorsFeynman,
  waitingFeynman,
  exampleFlowsFeynman,
  subflowsFeynman,
  workspaceFeynman,
  emulatorFeynman,
  browserstackFeynman,
  adapterFeynman,
  pipelineFeynman,
  troubleshootingFeynman,
  interviewFeynman,
]

fillMissingFeynman(maestroData, maestroFeynmanDefs)
