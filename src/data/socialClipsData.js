// ─────────────────────────────────────────────────────────────────────────────
// Sosyal medya klipleri — LinkedIn / X / YouTube için kısa tanıtım videolarının
// TANIMI. Videonun kendisi depoda durmaz; scripts/record-social-clip.mjs bu
// tanımı okur, yayınlanan sitedeki GERÇEK film bloğunu kaydeder ve çıktıyı
// social-out/ altına yazar.
//
// Bu dosya uygulamaya GİRMEZ (hiçbir bileşen import etmez).
//
// Her klip:
//   id      — çıktı klasörünün ve ölçüm etiketinin adı (kebab-case)
//   path    — filmin durduğu SEKME adresi: /sayfa/sekme-slug
//   filmId  — o sekmedeki video-scene bloğunun id'si
//   hook    — açılış kartı, en çok 60 karakter: soru ya da çelişki
//   beats   — filmin HER sahnesi için bir satır, en çok 78 karakter.
//             Sayı filmin sahne sayısına eşit olmalı. Filmin kendi altyazısı
//             paragraf uzunluğundadır ve klipte okunmaz; yerine bu gösterilir.
//   cta     — kapanış kartı, en çok 48 karakter
//   tags    — en çok 3 etiket, # işaretsiz
//   post    — gönderi metni. linkedin: paragraf dizisi (toplam en çok 600
//             karakter); x: tek dize (en çok 200). URL ve etiket YAZILMAZ,
//             kaydedici ekler.
//
// TR dizeleri ÇİFT tırnakla yazılır ("Sampler'ına" gibi ekler tek tırnaklı
// dizeyi erken kapatır). Emoji ve em dash yazılmaz.
// ─────────────────────────────────────────────────────────────────────────────

export const socialClipsData = {
    clips: [
        {
            id: 'jmeter-virtual-user',
            path: '/jmeter/what-is-jmeter-and-performance-testing',
            filmId: 'jmeter-virtual-user-journey-film',
            hook: {
                tr: "JMeter'da Start'a bastın. Arkada ne oluyor?",
                en: "You hit Start in JMeter. What happens next?",
            },
            beats: [
                {
                    tr: "Tek bir Start tuşunun arkasında tam bir zincir çalışır.",
                    en: "Behind one Start button, a whole chain is running.",
                },
                {
                    tr: "Thread Group, her sanal kullanıcı için gerçek bir JVM thread'i başlatır.",
                    en: "Thread Group starts a real JVM thread for every virtual user.",
                },
                {
                    tr: "Kullanıcı HTTP Sampler'ına ulaşır; Sampler gerçek bir request kurar.",
                    en: "The user reaches its HTTP Sampler, which builds a real request.",
                },
                {
                    tr: "Request ağdan sunucuya gider. Binlerce kopyası aynı anda çalışabilir.",
                    en: "The request travels to the server. Thousands can run at once.",
                },
                {
                    tr: "Assertion response'u denetler: status kodu ve body beklenen gibi mi?",
                    en: "The Assertion checks the response: status code and body as expected?",
                },
                {
                    tr: "Sonuç Listener'a akar: süre, status kodu ve pass/fail tek satır olur.",
                    en: "The result flows to the Listener: time, status and pass/fail in one row.",
                },
                {
                    tr: "Assertion yoksa 200 ile dönen bir hata sayfası da PASS görünür.",
                    en: "With no Assertion, an error page returned with 200 still shows as PASS.",
                },
            ],
            cta: {
                tr: "Filmin tamamı, sandbox ve mülakat soruları:",
                en: "Full film, sandbox and interview questions:",
            },
            tags: ['JMeter', 'PerformanceTesting', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "JMeter'da Start'a basınca ekranda tek bir yeşil tuş görürsün. Arkasında Thread Group'tan Listener'a uzanan bir zincir çalışır.",
                        "Bu kısa klip tek bir sanal kullanıcının o zinciri nasıl geçtiğini gösteriyor: thread, sampler, sunucu, assertion, listener. Sondaki ayrıntıya dikkat: Assertion yoksa 200 ile dönen bir hata sayfası da PASS görünür.",
                        "Sitede aynı filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "When you hit Start in JMeter you see one green button. Behind it runs a chain that reaches from the Thread Group to the Listener.",
                        "This short clip follows one virtual user through that chain: thread, sampler, server, assertion, listener. Watch the last detail: with no Assertion, an error page returned with 200 still shows as PASS.",
                        "The site has the interactive version of the film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "JMeter'da Start'a bastın. Arkada ne oluyor? Tek bir sanal kullanıcının Thread Group'tan Listener'a yolculuğu, yarım dakikada.",
                    en: "You hit Start in JMeter. What happens next? One virtual user's trip from Thread Group to Listener, in half a minute.",
                },
            },
        },
        {
            id: 'selenium-sleep-bill',
            path: '/selenium/wait-strategies',
            filmId: 'selenium-wait-reflex-film',
            hook: {
                tr: "50 testte Thread.sleep(3000) kaç saniyeyi çöpe atar?",
                en: "Thread.sleep(3000) in 50 tests: how much is wasted?",
            },
            beats: [
                {
                    tr: "Buton ne zaman gelecek belli değil; refleks çözüm: Thread.sleep(3000).",
                    en: "No one knows when the button appears. The reflex fix: Thread.sleep(3000).",
                },
                {
                    tr: "Buton 0,5 sn'de hazır olsa bile 3 saniyenin tamamı beklenir.",
                    en: "Even if the button is ready in 0.5 s, the full 3 seconds are spent.",
                },
                {
                    tr: "50 test × yaklaşık 2 sn = her CI koşumunda 100 saniye boşa gider.",
                    en: "50 tests × about 2 s = 100 wasted seconds on every CI run.",
                },
                {
                    tr: "Ağ yavaşlayıp 3 saniyeyi aşarsa test yine kırılır: daha yavaş ve yine flaky.",
                    en: "If latency spikes past 3 s, it still fails: slower and still flaky.",
                },
                {
                    tr: "Doğrusu: WebDriverWait ile elementToBeClickable. Süreyi değil koşulu bekler.",
                    en: "The fix: WebDriverWait + elementToBeClickable waits for a condition.",
                },
                {
                    tr: "Buton 0,5 sn'de hazırsa test 0,5 sn'de ilerler; 10 sn yalnızca güvenlik ağı.",
                    en: "Ready in 0.5 s means the test moves in 0.5 s. The 10 s is only a safety net.",
                },
                {
                    tr: "Thread.sleep koşulu hiç sormaz; WebDriverWait neyi beklediğini sen söylersin.",
                    en: "Thread.sleep never asks the condition. WebDriverWait waits for yours.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Selenium', 'TestAutomation', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Buton ne zaman gelecek belli değil, refleks çözüm: Thread.sleep(3000).",
                        "Bu kısa klip, 50 testlik bir paketin bu alışkanlıkla ne kadar zaman kaybettiğini ve WebDriverWait ile elementToBeClickable'ın neden doğru araç olduğunu gösteriyor. Dikkat edilecek ayrıntı: sleep hem boşa bekletir hem de ağ yavaşlayınca yine flaky kalır.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "No one knows when the button will appear, so the reflex fix is Thread.sleep(3000).",
                        "This short clip shows how much time a 50-test suite loses to that habit, and why WebDriverWait with elementToBeClickable is the right tool. The detail to watch: sleep wastes time and still stays flaky when the network slows down.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Thread.sleep(3000) 50 testte kaç saniyeyi çöpe atar? Cevap ve doğru çözüm yarım dakikada.",
                    en: "How many seconds does Thread.sleep(3000) waste across 50 tests? The answer and the right fix, in half a minute.",
                },
            },
        },
        {
            // Ders özeti: sayfanın başındaki tanıtım filmi. Diğer kliplerin
            // aksine tek bir mekanizmayı değil dersin tamamını tanıtır.
            id: 'playwright-lesson-intro',
            path: '/playwright/what-is-playwright-why-use',
            filmId: 'playwright-lesson-intro-film',
            hook: {
                tr: "Bilgisayarında geçen test CI'da neden düşüyor?",
                en: "Why does your test pass locally and fail in CI?",
            },
            beats: [
                {
                    tr: "Aynı sepet testi: sende geçiyor, CI'da düşüyor. Adım adım düzeltelim.",
                    en: "The same cart test passes locally and fails in CI. Let's fix it step by step.",
                },
                {
                    tr: "1. Locator: butonu XPath ile değil, rolü ve adıyla bul.",
                    en: "1. Locator: find the button by role and name, not by XPath.",
                },
                {
                    tr: "2. Auto-wait: click(), buton hazır olana kadar kendisi bekler.",
                    en: "2. Auto-wait: click() waits until the button is ready.",
                },
                {
                    tr: "3. Assertion: expect(), sayaç 1 olana kadar yeniden dener.",
                    en: "3. Assertion: expect() retries until the counter shows 1.",
                },
                {
                    tr: "4. Fixture: her test kendi temiz sayfasıyla başlar.",
                    en: "4. Fixture: every test starts with its own fresh page.",
                },
                {
                    tr: "5. Trace: düşerse tahmin etme, kaydı aç ve adımı gör.",
                    en: "5. Trace: if it fails, don't guess. Open the recording and see the step.",
                },
                {
                    tr: "Aynı test üç tarayıcıda paralel koşar ve geçer.",
                    en: "The same test runs in three browsers in parallel, and passes.",
                },
            ],
            cta: {
                tr: "Dersin tamamı ücretsiz:",
                en: "The full lesson is free:",
            },
            tags: ['Playwright', 'TestAutomation', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Test senin bilgisayarında geçiyor, CI'da düşüyor. Çoğu zaman sebep kırılgan bir locator, eksik bir bekleme ya da önceki testten kalan veridir.",
                        "Bu klip aynı sepet testini beş adımda güvenilir hale getiriyor: locator, auto-wait, assertion, fixture ve trace.",
                        "Playwright dersinin tamamı sitede ücretsiz: her konuda etkileşimli film, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "The test passes on your machine and fails in CI. The cause is usually a brittle locator, a missing wait, or data left over from the previous test.",
                        "This clip makes the same cart test reliable in five steps: locator, auto-wait, assertion, fixture and trace.",
                        "The full Playwright lesson is free on the site, with an interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Bilgisayarında geçen test CI'da neden düşer? Playwright ile beş adımda düzeltelim: locator, auto-wait, assertion, fixture, trace.",
                    en: "Why does a test pass locally and fail in CI? Fix it with Playwright in five steps: locator, auto-wait, assertion, fixture, trace.",
                },
            },
        },
        {
            id: 'playwright-five-checks',
            path: '/playwright/basic-actions',
            filmId: 'playwright-actionability-film',
            hook: {
                tr: "Playwright tıklamadan önce 5 şeyi kontrol eder. Hangileri?",
                en: "Before .click(), Playwright checks 5 things. Which ones?",
            },
            beats: [
                {
                    tr: "click() hemen tıklamaz; önce görünmez bir kontrol zinciri çalışır.",
                    en: "click() does not fire at once. A hidden check chain runs first.",
                },
                {
                    tr: "Kontrol 1: öğe DOM'a eklenmiş mi? Yoksa hata atmaz, bekler.",
                    en: "Check 1: is it attached to the DOM? If not, it waits instead of throwing.",
                },
                {
                    tr: "Kontrol 2: görünür mü? display:none ya da visibility:hidden ise bekler.",
                    en: "Check 2: is it visible? display:none or visibility:hidden means it waits.",
                },
                {
                    tr: "Kontrol 3: stabil mi? Konum 2 frame boyunca sabit kalana kadar bekler.",
                    en: "Check 3: is it stable? It waits until the position holds for 2 frames.",
                },
                {
                    tr: "Hareket eden öğeye tıklamak yanlış noktaya düşer; bu yüzden durmayı bekler.",
                    en: "Clicking a moving element lands on the wrong spot, so it waits for the stop.",
                },
                {
                    tr: "Kontrol 4 ve 5: üstü kapalı değil mi, disabled değil mi? İkisi de tamam.",
                    en: "Checks 4 and 5: nothing covering it, and not disabled. Both pass.",
                },
                {
                    tr: "Gerçek tıklama, 5 kontrolün aynı anda doğru olduğu karede gönderilir.",
                    en: "The real click fires on the frame where all 5 checks pass at once.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Playwright', 'TestAutomation', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Playwright'ta click() çağrıldığında hemen tıklanmaz: önce 5 kontrolden oluşan görünmez bir zincir çalışır.",
                        "Bu klip o zinciri sırayla gösteriyor: attached, visible, stable, receives events, enabled. Öğe hazır değildi hatalarının Playwright'ta neden neredeyse hiç görülmediğinin cevabı burada.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "When click() is called in Playwright it does not fire at once: a hidden chain of 5 checks runs first.",
                        "This clip walks that chain in order: attached, visible, stable, receives events, enabled. It explains why the element was not ready errors are so rare in Playwright.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Playwright tıklamadan önce hangi 5 şeyi kontrol eder? attached, visible, stable, receives events, enabled: yarım dakikada.",
                    en: "Which 5 things does Playwright check before a click? Attached, visible, stable, receives events, enabled: in half a minute.",
                },
            },
        },
        {
            id: 'sql-null-trap',
            path: '/sql/null-values',
            filmId: 'sql-null-values-film',
            hook: {
                tr: "WHERE phone = NULL kaç satır döndürür?",
                en: "How many rows does WHERE phone = NULL return?",
            },
            beats: [
                {
                    tr: "phone sütunu NULL olan bir satır var: telefon hiç girilmemiş.",
                    en: "One row has a NULL phone: no number was ever entered.",
                },
                {
                    tr: "Java'daki x == null gibi görünür; SQL'de NULL hiçbir şeye eşit olmaz.",
                    en: "It looks like Java's x == null, but in SQL NULL equals nothing.",
                },
                {
                    tr: "Karşılaştırma UNKNOWN çıkar, WHERE yalnızca TRUE satırı tutar: 0 satır.",
                    en: "The comparison is UNKNOWN and WHERE keeps only TRUE: 0 rows.",
                },
                {
                    tr: "IS NULL farklı sorar: bu değer bilinmiyor mu? NULL için TRUE döner.",
                    en: "IS NULL asks a different question: is this value unknown? TRUE for NULL.",
                },
                {
                    tr: "Doğru satır geldi. 0 satır beklemediğin yerde ilk şüphelin = NULL olsun.",
                    en: "Now the right row appears. Zero rows where you expect data? Suspect = NULL.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['SQL', 'QA', 'Testing'],
            post: {
                linkedin: {
                    tr: [
                        "WHERE phone = NULL yazdın ve sorgu 0 satır döndürdü, oysa o satır tabloda duruyor.",
                        "Bu klip nedenini 30 saniyede gösteriyor: SQL'de NULL hiçbir şeye eşit değil, karşılaştırma UNKNOWN çıkıyor ve WHERE yalnızca TRUE satırları tutuyor. Doğrusu IS NULL.",
                        "Sitede filmin etkileşimli hâli, tarayıcıda çalışan SQL sandbox'ı ve mülakat soruları var.",
                    ],
                    en: [
                        "You wrote WHERE phone = NULL and the query returned 0 rows, even though that row is in the table.",
                        "This clip shows why in 30 seconds: in SQL NULL equals nothing, the comparison is UNKNOWN and WHERE keeps only TRUE rows. The right form is IS NULL.",
                        "The site has the interactive film, an in-browser SQL sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "WHERE phone = NULL kaç satır döndürür? Sıfır. Nedeni ve doğru yazım yarım dakikada.",
                    en: "How many rows does WHERE phone = NULL return? Zero. The reason and the right form, in half a minute.",
                },
            },
        },
        {
            id: 'docker-works-on-my-machine',
            path: '/docker/what-is-docker',
            filmId: 'docker-works-on-my-machine-film',
            hook: {
                tr: "Laptopta yeşil, CI'da kırmızı. Neden?",
                en: "Green on your laptop, red in CI. Why?",
            },
            beats: [
                {
                    tr: "Test laptopta YEŞİL: tüm sistem kütüphaneleri zaten makinede kurulu.",
                    en: "The test is GREEN on your laptop: every system library is already installed.",
                },
                {
                    tr: "git push: kod, laptop olmayan sıfırdan bir Linux ortamına, CI agent'a gider.",
                    en: "git push sends the code to a CI agent: a fresh, minimal Linux image.",
                },
                {
                    tr: "CI patlar: libgconf-2.so.4 bulunamadı. Laptopta vardı, CI'da yok.",
                    en: "CI blows up: libgconf-2.so.4 not found. It was on your laptop, not here.",
                },
                {
                    tr: "Docker'sız çözüm: her agent'a elle apt-get, sonra bir sonraki eksik kütüphane.",
                    en: "Without Docker: apt-get by hand on every agent, then the next missing library.",
                },
                {
                    tr: "Dockerfile paketleri kodla yan yana yazar; docker build tek bir Image üretir.",
                    en: "A Dockerfile lists the packages next to the code. One docker build, one Image.",
                },
                {
                    tr: "Aynı Image laptopta da CI'da da aynı container'ı üretir.",
                    en: "The same Image gives the identical container on your laptop and in CI.",
                },
                {
                    tr: "JAR yalnızca bytecode taşır; Image işletim sistemi paketlerini de taşır.",
                    en: "A JAR carries only bytecode. An Image carries the OS packages too.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Docker', 'CI', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Test laptopta yeşil, CI'da kırmızı: ImportError, libgconf-2.so.4 bulunamadı. Kütüphane makinende zaten kuruluydu, kimse onu kurmadı.",
                        "Bu klip sorunu ve Docker'ın çözümünü gösteriyor: paketler Dockerfile'da kodun yanında yazılıyor ve tek bir Image her yerde aynı container'ı üretiyor. Java köprüsü: JAR yalnızca bytecode taşır, Image işletim sistemi paketlerini de.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "The test is green on your laptop and red in CI: ImportError, libgconf-2.so.4 not found. The library was already on your machine and nobody installed it.",
                        "This clip shows the problem and Docker's fix: packages are written in the Dockerfile next to the code, and one Image gives the same container everywhere. The Java bridge: a JAR carries only bytecode, an Image carries the OS packages too.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Laptopta yeşil, CI'da kırmızı: eksik bir sistem kütüphanesi. Docker bunu nasıl bitirir? Yarım dakikada.",
                    en: "Green on your laptop, red in CI: a missing system library. How does Docker end that? In half a minute.",
                },
            },
        },
        {
            id: 'git-merge-two-faces',
            path: '/git-github/merge-and-conflict-bring-changes-together',
            filmId: 'git-merge-two-faces-film',
            hook: {
                tr: "Merge conflict hata değil. Git sana ne diyor?",
                en: "A merge conflict is not an error. What is Git saying?",
            },
            beats: [
                {
                    tr: "Senaryo 1: main hiç ilerlemedi, feature branch'i tek başına commit attı.",
                    en: "Scenario 1: main never moved while the feature branch kept committing.",
                },
                {
                    tr: "Fast-forward: main, feature'ın ucuna kayar; yeni bir commit oluşmaz.",
                    en: "Fast-forward: main simply slides to the tip of feature. No new commit.",
                },
                {
                    tr: "Senaryo 2: iki branch de ilerledi; Git ortak atayı bulup 3-way merge dener.",
                    en: "Scenario 2: both moved. Git finds the common ancestor and tries a 3-way merge.",
                },
                {
                    tr: "Farklı satırlar değiştiyse Git kendisi birleştirir; gerçek bir conflict yok.",
                    en: "Different lines changed: Git merges it alone. There is no real collision.",
                },
                {
                    tr: "Aynı satır iki tarafta değiştiyse Git durur, dosyaya marker'ları yazar.",
                    en: "Same line changed on both sides: Git stops and writes markers into the file.",
                },
                {
                    tr: "İnsan doğru içeriği seçer, marker satırlarını siler, git add ve commit eder.",
                    en: "A human picks the content, deletes the markers, then git add and commit.",
                },
                {
                    tr: "Conflict hata değil: Git iki doğru var, birini sen seç diyor.",
                    en: "A conflict is not an error: Git says there are two truths, you pick one.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Git', 'GitHub', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Merge conflict bir hata değildir: Git'in iki doğru var, birini sen seç deme biçimidir.",
                        "Bu klip merge'ün iki yüzünü gösteriyor: hiçbir şeyin çakışmadığı fast-forward ve aynı satırın iki tarafta değiştiği gerçek conflict. Conflict'te Git tahmin etmez, durur ve kararı sana bırakır.",
                        "Sitede filmin etkileşimli hâli, komut pratiği ve mülakat soruları var.",
                    ],
                    en: [
                        "A merge conflict is not an error: it is Git saying there are two truths and you pick one.",
                        "This clip shows the two faces of merge: the fast-forward where nothing collides, and the real conflict where the same line changed on both sides. On a conflict Git does not guess, it stops and leaves the decision to you.",
                        "The site has the interactive film, command practice and interview questions.",
                    ],
                },
                x: {
                    tr: "Merge conflict hata değil: Git iki doğru var, birini sen seç diyor. Fast-forward ve conflict, yarım dakikada.",
                    en: "A merge conflict is not an error: Git is saying there are two truths, you pick one. Fast-forward and conflict, in half a minute.",
                },
            },
        },
        {
            id: 'cypress-only-ghost',
            path: '/cypress/writing-and-organizing-tests',
            filmId: 'cypress-only-danger-film',
            hook: {
                tr: "it.only() commit'e girerse 47 test nereye gider?",
                en: "Where do 47 tests go when it.only() ships?",
            },
            beats: [
                {
                    tr: "Bir describe'ta 48 test var, biri kırık. Geliştirici it.only() yazar.",
                    en: "A describe has 48 tests and one is failing. The developer adds it.only().",
                },
                {
                    tr: "Yerelde 48 testi beklememek için yalnızca bu teste it.only() ekler.",
                    en: "To avoid waiting for 48 tests, it.only() runs just this one locally.",
                },
                {
                    tr: ".only() aktifken Mocha diğer 47 testi tümden atlar: bu bir hata değil.",
                    en: "While .only() is active, Mocha skips the other 47 tests. That is by design.",
                },
                {
                    tr: "Hata düzelir ama .only() silinmez; commit ve push gider, review de yakalamaz.",
                    en: "The bug is fixed but .only() stays: committed, pushed, missed in review.",
                },
                {
                    tr: "CI yeşil görünür ama diğer 47 test hiç koşmadı: regresyon kapsamı sıfır.",
                    en: "CI looks green, but the other 47 tests never ran: zero regression coverage.",
                },
                {
                    tr: ".only() commit'e girmeden lint kuralı ya da pre-commit hook ile yakala.",
                    en: "Catch .only() before it ships: a lint rule or a pre-commit hook.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Cypress', 'TestAutomation', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "48 testlik bir describe'ta biri kırık. Geliştirici o teste it.only() ekliyor, hatayı düzeltiyor ve .only()'yi silmeyi unutup commit ediyor.",
                        "Bu klip sonucunu gösteriyor: CI yeşil, ama diğer 47 test hiç koşmadı ve regresyon kapsamı sıfır bir PR merge ediliyor. Çözüm .only() ve .skip()'i CI'a gelmeden lint kuralı ya da pre-commit hook ile yakalamak.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "One test in a 48-test describe is failing. The developer adds it.only(), fixes the bug and forgets to remove .only() before committing.",
                        "This clip shows the result: CI is green, but the other 47 tests never ran, and a PR with zero regression coverage gets merged. The fix is to catch .only() and .skip() before CI with a lint rule or a pre-commit hook.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "it.only() commit'e girerse CI yeşil görünür ama diğer 47 test hiç koşmaz. Nasıl yakalanır? Yarım dakikada.",
                    en: "Ship it.only() and CI looks green while the other 47 tests never run. How do you catch it? In half a minute.",
                },
            },
        },
        {
            id: 'postman-script-timing',
            path: '/postman/writing-automated-tests',
            filmId: 'pm-test-script-timing-film',
            hook: {
                tr: "pm.test() response'tan önce mi, sonra mı çalışır?",
                en: "Does pm.test() run before or after the response?",
            },
            beats: [
                {
                    tr: "Tests sekmesine pm.response.json() yazdın: bu kod ne zaman çalışır?",
                    en: "You wrote pm.response.json() in the Tests tab. When does that run?",
                },
                {
                    tr: "Send: request ağa çıkar. Tests sekmesindeki kod henüz hiç çalışmadı.",
                    en: "Send: the request goes out. The Tests code has not run at all yet.",
                },
                {
                    tr: "Sunucu request'i işler; bu süreç boyunca Tests kodu hâlâ çalışmıyor.",
                    en: "The server processes the request. Tests still has not run.",
                },
                {
                    tr: "Response gelince Tests çalışır; pm.response artık gerçek veriyle dolu.",
                    en: "The response arrives, then Tests runs. pm.response now holds real data.",
                },
                {
                    tr: "Aynı kodu Pre-request Script'e yazarsan request'ten önce çalışır ve çöker.",
                    en: "The same code in Pre-request Script runs before sending, and crashes.",
                },
                {
                    tr: "Pre-request: request'ten önce (token, veri). Tests: response'tan sonra.",
                    en: "Pre-request runs before (tokens, data). Tests runs after (assertions).",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Postman', 'APITesting', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Postman'de Tests sekmesine pm.response.json() yazdın. Bu kod request'ten önce mi, response'tan sonra mı çalışır?",
                        "Bu klip sırayı adım adım gösteriyor ve aynı kodu yanlışlıkla Pre-request Script'e yazınca neden çöktüğünü açıklıyor: o aşamada pm.response henüz yok. Sekme adlarındaki pre ve test kelimeleri tam olarak zamanlamayı anlatıyor.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "You wrote pm.response.json() in the Postman Tests tab. Does that code run before the request or after the response?",
                        "This clip walks the order step by step and explains why the same code crashes in the Pre-request Script: pm.response does not exist yet at that stage. The words pre and test in the tab names describe the timing exactly.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Postman'de pm.test() response'tan önce mi sonra mı çalışır? Pre-request ile Tests farkı yarım dakikada.",
                    en: "In Postman, does pm.test() run before or after the response? The Pre-request versus Tests difference, in half a minute.",
                },
            },
        },
        {
            id: 'python-truthy-zero',
            path: '/python/strings-and-booleans',
            filmId: 'py-truthy-falsy-film',
            hook: {
                tr: "if retry_count: değeri 0 ise ne olur?",
                en: "What does if retry_count: do when the value is 0?",
            },
            beats: [
                {
                    tr: "Python'da boş liste, 0 ve None falsy sayılır; ama 0 gerçekten hiçbir şey mi?",
                    en: "In Python an empty list, 0 and None are all falsy. But is 0 really nothing?",
                },
                {
                    tr: "Response'ta retry_count 0 geliyor: anlamlı bir değer, veri yokluğu değil.",
                    en: "The API returns retry_count = 0: a meaningful value, not missing data.",
                },
                {
                    tr: "if retry_count: yazılmış; Python 0'ı boş sayar ve koşul False olur.",
                    en: "The code says if retry_count: and Python treats 0 as empty, so it is False.",
                },
                {
                    tr: "Log satırı hiç çalışmaz; rapor sessiz kalır, hata bile fırlatılmaz.",
                    en: "The log line never runs. The report goes silent and no error is raised.",
                },
                {
                    tr: "Doğrusu: if retry_count is not None. Değeri değil varlığı sorar.",
                    en: "The fix: if retry_count is not None. It asks about presence, not value.",
                },
                {
                    tr: "if x: kısa ama 0, boş string ve boş liste için bilinçli bir seçim olmalı.",
                    en: "if x: is short, but for 0 or empty values it must be a deliberate choice.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Python', 'Testing', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "API response'unda retry_count 0 geliyor, yani test ilk denemede geçti. Kod ise if retry_count: diye soruyor ve Python 0'ı boş sayıyor.",
                        "Bu klip sonucunu gösteriyor: log satırı hiç çalışmıyor, rapor hata vermeden sessiz kalıyor. Doğrusu varlığı soran if retry_count is not None. Java'da if (x) yalnızca boolean kabul ettiği için bu risk yok.",
                        "Sitede filmin etkileşimli hâli, tarayıcıda çalışan Python alıştırmaları ve mülakat soruları var.",
                    ],
                    en: [
                        "The API returns retry_count 0, meaning the test passed on the first try. The code asks if retry_count: and Python treats 0 as empty.",
                        "This clip shows the result: the log line never runs and the report goes silent without an error. The right check asks about presence: if retry_count is not None. Java does not have this risk because if (x) accepts only a boolean.",
                        "The site has the interactive film, in-browser Python exercises and interview questions.",
                    ],
                },
                x: {
                    tr: "if retry_count: değeri 0 ise Python ne yapar? Log sessizce kaybolur. Doğru kontrol yarım dakikada.",
                    en: "What does Python do with if retry_count: when the value is 0? The log silently disappears. The right check, in half a minute.",
                },
            },
        },
        {
            id: 'kubernetes-self-healing',
            path: '/kubernetes/core-kubernetes-concepts',
            filmId: 'kubernetes-core-selfheal-film',
            hook: {
                tr: "Bir Pod çökerse Kubernetes neden fark eder?",
                en: "A Pod crashes. How does Kubernetes notice?",
            },
            beats: [
                {
                    tr: "Deployment, ReplicaSet, Pod: üç katman neden? Tek bir Pod yetmez mi?",
                    en: "Deployment, ReplicaSet, Pod: why three layers? Is one Pod not enough?",
                },
                {
                    tr: "Deployment hedefi söyler: bu template'ten hep 3 kopya. Kendisi Pod yaratmaz.",
                    en: "The Deployment states the target: always 3 copies. It creates no Pods itself.",
                },
                {
                    tr: "ReplicaSet tek işi yapar: kaç Pod var, kaç olmalı diye sürekli karşılaştırır.",
                    en: "The ReplicaSet has one job: compare how many Pods exist with how many should.",
                },
                {
                    tr: "ReplicaSet aynı label ile 3 Pod yaratır; gerçek container'lar artık çalışıyor.",
                    en: "The ReplicaSet creates 3 Pods with one label. Real containers are now running.",
                },
                {
                    tr: "Pod 2 çöker: 2 Pod kaldı, hedef hâlâ 3. ReplicaSet sürekli izler, bunu görür.",
                    en: "Pod 2 crashes: 2 Pods left, target still 3. The ReplicaSet is watching.",
                },
                {
                    tr: "Boşluk görülünce yeni Pod 2 istenir ve sayı 3'e döner. Script bunu yapmaz.",
                    en: "On seeing the gap it requests a new Pod 2 and the count is back to 3.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Kubernetes', 'DevOps', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Kubernetes'te Deployment, ReplicaSet ve Pod diye üç katman var. Tek bir Pod neden yetmiyor?",
                        "Bu klip cevabı bir Pod çöküşü üzerinden gösteriyor: Deployment hedefi söylüyor, ReplicaSet kaç Pod var ve kaç olmalı diye sürekli karşılaştırıyor ve fark görünce yenisini istiyor. Tek seferlik bir script bunu yapamaz, işini bitirip gider.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "Kubernetes has three layers: Deployment, ReplicaSet and Pod. Why is a single Pod not enough?",
                        "This clip answers through a Pod crash: the Deployment states the target, the ReplicaSet keeps comparing how many Pods exist with how many should, and requests a new one when it sees the gap. A one-off script cannot do that, it finishes and leaves.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Bir Pod çökerse Kubernetes bunu nasıl fark eder? Deployment, ReplicaSet ve Pod katmanları yarım dakikada.",
                    en: "When a Pod crashes, how does Kubernetes notice? The Deployment, ReplicaSet and Pod layers, in half a minute.",
                },
            },
        },
        {
            id: 'jenkins-parallel-stages',
            path: '/jenkins/advanced-jenkins',
            filmId: 'jenkins-parallel-stages-film',
            hook: {
                tr: "Chrome ve Firefox testi: sırayla mı, aynı anda mı?",
                en: "Chrome and Firefox tests: in turn or at once?",
            },
            beats: [
                {
                    tr: "parallel {} bloğu açılır: altındaki tüm stage'ler aynı anda başlar.",
                    en: "A parallel {} block opens: every stage under it starts at the same time.",
                },
                {
                    tr: "İki ayrı stage tanımlı: UI Tests - Chrome ve UI Tests - Firefox.",
                    en: "Two separate stages: UI Tests - Chrome and UI Tests - Firefox.",
                },
                {
                    tr: "Her stage'in kendi agent'ı varsa Jenkins ikisine ayrı Executor verir.",
                    en: "With an agent per stage, Jenkins gives each branch its own executor.",
                },
                {
                    tr: "İki branch playwright test komutlarını aynı anda, yan yana koşar.",
                    en: "Both branches run their playwright test commands at the same wall-clock time.",
                },
                {
                    tr: "İkisi bitince parallel {} sonuçları tek bir üst stage kararında birleştirir.",
                    en: "When both finish, parallel {} merges the results into one stage decision.",
                },
                {
                    tr: "parallel {} olmasa Firefox beklerdi; toplam süre neredeyse iki katına çıkardı.",
                    en: "Without parallel {}, Firefox waits for Chrome and the time nearly doubles.",
                },
            ],
            cta: {
                tr: "Filmin tamamı ve sandbox:",
                en: "Full film and sandbox:",
            },
            tags: ['Jenkins', 'CICD', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "Chrome ve Firefox testlerini Jenkins'te sırayla koşarsan pipeline süresi neredeyse iki katına çıkar.",
                        "Bu klip parallel {} bloğunun nasıl çalıştığını gösteriyor: iki branch aynı anda koşuyor (her stage'in kendi agent'ı varsa ayrı Executor'larda) ve sonuçlar tek bir stage kararında birleşiyor. Süre iki testin toplamı değil, daha yavaş olanın süresi kadar oluyor.",
                        "Sitede filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "If you run Chrome and Firefox tests one after another in Jenkins, the pipeline time nearly doubles.",
                        "This clip shows how a parallel {} block works: the two branches run at the same time (on separate executors when each stage has its own agent) and merge into one stage decision. The time becomes that of the slower branch, not the sum of both.",
                        "The site has the interactive film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "Chrome ve Firefox testlerini Jenkins'te sırayla koşarsan süre neredeyse ikiye katlanır. parallel {} yarım dakikada.",
                    en: "Run Chrome and Firefox tests one after another in Jenkins and the time nearly doubles. parallel {} in half a minute.",
                },
            },
        },
    ],
}
