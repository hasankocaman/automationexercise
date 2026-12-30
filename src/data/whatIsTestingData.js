import { fillMissingCodeTrios } from './interactiveTrioFillers.js'

// ─── Dalga 19 film sabitleri (video-scene — TEK ağaç, bilingual field'lar) ──
// Spesifikasyon kalıbı: Documents/video-rollout-plan.md §2 · CLAUDE.md §9.5

const bugCostSdlcFilm = {
  type: 'video-scene',
  id: 'wit-bug-cost-sdlc-film',
  title: { tr: '🎬 Bir Hatanın SDLC\'de Katlanan Maliyeti', en: '🎬 A Bug\'s Compounding Cost Through the SDLC' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'req',    emoji: '📋', label: { tr: 'Gereksinim ($1)',   en: 'Requirement ($1)' },   color: '#22c55e' },
    { id: 'design', emoji: '📐', label: { tr: 'Tasarım ($10)',     en: 'Design ($10)' },        color: '#0ea5e9' },
    { id: 'code',   emoji: '💻', label: { tr: 'Kod ($100)',        en: 'Code ($100)' },         color: '#f59e0b' },
    { id: 'test',   emoji: '🧪', label: { tr: 'Test ($1.000)',     en: 'Test ($1,000)' },       color: '#f97316' },
    { id: 'prod',   emoji: '💥', label: { tr: 'Production ($440M / 45dk)', en: 'Production ($440M / 45min)' }, color: '#ef4444' },
  ],
  scenes: [
    { caption: { tr: 'Bir gereksinim toplantısında bulunan belirsizlik, düzeltilmesi en UCUZ anda yakalanır — sadece bir cümleyi netleştirmek yeterlidir.', en: 'An ambiguity caught during a requirements meeting is fixed at its CHEAPEST point — clarifying one sentence is enough.' }, code: { tr: `Gereksinim netlestir: maliyet ~$1`, en: `Clarify requirement: cost ~$1` }, positions: { req: { x: 16, y: 40, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Aynı belirsizlik tasarım aşamasına sızarsa, birden fazla diyagramın yeniden çizilmesi gerekir.', en: 'If the same ambiguity leaks into design, multiple diagrams need to be redrawn.' }, code: { tr: `Tasarim revize: maliyet ~$10`, en: `Design revision: cost ~$10` }, positions: { req: { x: 14, y: 40, opacity: 0.5, scale: 0.9 }, design: { x: 42, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'req', to: 'design', color: '#0ea5e9' }] },
    { caption: { tr: 'Kodlama aşamasına ulaşırsa, yazılmış onlarca satır kod yeniden yazılmalıdır.', en: 'If it reaches the coding phase, dozens of already-written lines need rewriting.' }, code: { tr: `Kod yeniden yaz: maliyet ~$100`, en: `Rewrite code: cost ~$100` }, positions: { design: { x: 24, y: 40, opacity: 0.6, scale: 0.9 }, code: { x: 50, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'design', to: 'code', color: '#f59e0b' }] },
    { caption: { tr: 'Test aşamasında yakalanırsa, hatayı bulan, raporlayan ve doğrulayan üç ayrı adım gerekir.', en: 'Caught at the testing phase, it takes three separate steps: finding, reporting, and verifying the fix.' }, code: { tr: `Bul + rapor + retest: maliyet ~$1.000`, en: `Find + report + retest: cost ~$1,000` }, positions: { code: { x: 30, y: 40, opacity: 0.6, scale: 0.9 }, test: { x: 58, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'code', to: 'test', color: '#f97316' }] },
    { caption: { tr: 'Final — hiç yakalanmadan production\'a ulaşırsa: Knight Capital, kontrol edilmemiş bir deploy yüzünden 45 dakikada 440 milyon dolar kaybetti. Maliyet eğrisi doğrusal değil, KATLANARAKTIR.', en: 'Final — reaching production uncaught: Knight Capital lost $440 million in 45 minutes due to an unverified deploy. The cost curve isn\'t linear, it COMPOUNDS.' }, positions: { test: { x: 34, y: 40, opacity: 0.6, scale: 0.9 }, prod: { x: 62, y: 40, scale: 1.3, pulse: true } }, beams: [{ from: 'test', to: 'prod', color: '#ef4444' }] },
  ],
}

const pesticideParadoxFilm = {
  type: 'video-scene',
  id: 'wit-pesticide-paradox-film',
  title: { tr: '🎬 Pestisit Paradoksu: Aynı Testler Neden Artık Hata Bulmuyor?', en: '🎬 The Pesticide Paradox: Why the Same Tests Stop Finding Bugs' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'suite',  emoji: '🧪', label: { tr: 'Test Suite (v1)',    en: 'Test Suite (v1)' },    color: '#f97316' },
    { id: 'run1',   emoji: '🐛', label: { tr: 'Koşum 1: 5 hata bulur', en: 'Run 1: finds 5 bugs' }, color: '#ef4444' },
    { id: 'run10',  emoji: '😴', label: { tr: 'Koşum 10: 0 yeni hata', en: 'Run 10: 0 new bugs' }, color: '#64748b' },
    { id: 'hidden', emoji: '👻', label: { tr: 'Gizli Kalan Hatalar',  en: 'Bugs Still Hiding' },  color: '#a855f7' },
    { id: 'revised', emoji: '🔄', label: { tr: 'Güncellenmiş Testler', en: 'Revised Tests' },     color: '#22c55e' },
  ],
  scenes: [
    { caption: { tr: 'Bir test suite ilk yazıldığında 5 gerçek hata bulur — herkes etkilenir, hepsi düzeltilir.', en: 'When a test suite is first written, it finds 5 real bugs — everyone is impressed, all get fixed.' }, code: { tr: `Run 1: 5 bugs found`, en: `Run 1: 5 bugs found` }, positions: { suite: { x: 20, y: 40, scale: 1.1, pulse: true } } },
    { caption: { tr: 'AYNI testler tekrar tekrar çalıştırılır — kod değişse de test senaryoları hiç güncellenmez.', en: 'The SAME tests are run over and over — even as the code changes, the test scenarios never get updated.' }, code: { tr: `Run 2..9: ayni senaryolar`, en: `Run 2..9: same scenarios` }, positions: { suite: { x: 18, y: 40, opacity: 0.6, scale: 0.9 }, run1: { x: 46, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'suite', to: 'run1', color: '#ef4444' }] },
    { caption: { tr: '10. koşumda artık hiçbir yeni hata bulunmaz — sanki uygulama mükemmelmiş gibi görünür.', en: 'By run 10, no new bugs are found at all — the app looks perfect, as if bug-free.' }, code: { tr: `Run 10: 0 new bugs`, en: `Run 10: 0 new bugs` }, positions: { run1: { x: 30, y: 40, opacity: 0.6, scale: 0.9 }, run10: { x: 58, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'run1', to: 'run10', color: '#64748b' }] },
    { caption: { tr: 'Ama tıpkı böceklerin aynı pestisite bağışıklık kazanması gibi, kod YENİ hatalar üretmeye devam eder — sadece bu ESKİ testlerin GÖREMEDİĞİ yerlerde.', en: 'But just like pests build immunity to the same pesticide, the code keeps producing NEW bugs — just in places these OLD tests can\'t SEE.' }, code: { tr: `Yeni kod yollari test edilmiyor`, en: `New code paths untested` }, positions: { run10: { x: 34, y: 40, opacity: 0.6, scale: 0.9 }, hidden: { x: 62, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'run10', to: 'hidden', color: '#a855f7' }] },
    { caption: { tr: 'Final — çözüm: test senaryoları düzenli olarak GÖZDEN GEÇİRİLİR ve YENİ senaryolar eklenir. Sabit bir test suite, zamanla giderek daha az işe yarar.', en: 'Final — the fix: test scenarios get REVIEWED regularly and NEW scenarios get added. A frozen test suite becomes less useful over time.' }, positions: { hidden: { x: 40, y: 40, opacity: 0.6, scale: 0.9 }, revised: { x: 66, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'hidden', to: 'revised', color: '#22c55e' }] },
  ],
}

const qaVsQcFilm = {
  type: 'video-scene',
  id: 'wit-qa-vs-qc-film',
  title: { tr: '🎬 QA Süreci Önler, QC Ürünü Yakalar', en: '🎬 QA Prevents the Process, QC Catches the Product' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'req',   emoji: '📋', label: { tr: 'Belirsiz Gereksinim',  en: 'Ambiguous Requirement' }, color: '#f97316' },
    { id: 'qa',    emoji: '🛡️', label: { tr: 'QA: Toplantıda Yakalar', en: 'QA: Catches It in the Meeting' }, color: '#22c55e' },
    { id: 'build', emoji: '💻', label: { tr: 'Uygulama İnşa Edilir', en: 'App Gets Built' },       color: '#0ea5e9' },
    { id: 'qc',    emoji: '🔍', label: { tr: 'QC: Bitmiş Üründe Test Eder', en: 'QC: Tests the Finished Product' }, color: '#a855f7' },
    { id: 'fire',  emoji: '🔥', label: { tr: 'QA Olmadan: Tekrar Eden Yangın', en: 'Without QA: Recurring Fire' }, color: '#ef4444' },
  ],
  scenes: [
    { caption: { tr: 'Bir gereksinim toplantısında belirsiz bir cümle var: "Kullanıcı ödeme yapabilmeli."', en: 'A requirements meeting has an ambiguous sentence: "The user should be able to pay."' }, code: { tr: `"Kullanici odeme yapabilmeli" // hangi yontemle?`, en: `"User should be able to pay" // which method?` }, positions: { req: { x: 50, y: 30, scale: 1.1, pulse: true } } },
    { caption: { tr: 'QA (süreç odaklı), bunu KOD YAZILMADAN ÖNCE toplantıda sorgular: "Kredi kartı mı, havale mi, ikisi de mi?"', en: 'QA (process-focused) questions this in the meeting BEFORE any code is written: "Credit card, bank transfer, or both?"' }, code: { tr: `QA: "hangi odeme yontemleri destekleniyor?"`, en: `QA: "which payment methods are supported?"` }, positions: { req: { x: 44, y: 30, scale: 1.0 }, qa: { x: 72, y: 20, scale: 1.2, pulse: true } }, beams: [{ from: 'req', to: 'qa', color: '#22c55e' }] },
    { caption: { tr: 'Netleşen gereksinimle uygulama inşa edilir — belirsizlik koda hiç ulaşmaz.', en: 'The app gets built with the clarified requirement — the ambiguity never reaches the code.' }, code: { tr: `build(clearRequirement)`, en: `build(clearRequirement)` }, positions: { qa: { x: 60, y: 20, opacity: 0.6, scale: 0.9 }, build: { x: 34, y: 45, scale: 1.15, pulse: true } }, beams: [{ from: 'qa', to: 'build', color: '#0ea5e9' }] },
    { caption: { tr: 'QC (ürün odaklı), bitmiş uygulamada gerçek testleri çalıştırır — kredi kartı akışı gerçekten çalışıyor mu?', en: 'QC (product-focused) runs real tests on the finished app — does the credit card flow actually work?' }, code: { tr: `QC: driver.click(payButton) -> assert success`, en: `QC: driver.click(payButton) -> assert success` }, positions: { build: { x: 40, y: 45, opacity: 0.6, scale: 0.9 }, qc: { x: 66, y: 45, scale: 1.2, pulse: true } }, beams: [{ from: 'build', to: 'qc', color: '#a855f7' }] },
    { caption: { tr: 'Final (kontrast) — QA olmadan çalışsaydı: belirsizlik koda sızar, QC her release\'de AYNI belirsizlikten doğan hatayı bulur, ekip sürekli aynı yangını söndürür.', en: 'Final (the contrast) — without QA: the ambiguity leaks into code, QC finds the SAME ambiguity-born bug every release, the team keeps fighting the same fire.' }, positions: { qc: { x: 40, y: 45, scale: 1.0, opacity: 0.5 }, fire: { x: 66, y: 45, scale: 1.25, pulse: true } }, beams: [{ from: 'qc', to: 'fire', color: '#ef4444' }] },
  ],
}

const automationPyramidFilm = {
  type: 'video-scene',
  id: 'wit-automation-pyramid-film',
  title: { tr: '🎬 Test Otomasyon Piramidi: Neden Çoğu Test Birim Seviyesinde?', en: '🎬 The Test Automation Pyramid: Why Most Tests Should Be Unit Tests' },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'unit',   emoji: '⚡', label: { tr: 'Birim Testleri (1000x, ms)', en: 'Unit Tests (1000x, ms)' }, color: '#22c55e' },
    { id: 'integ',  emoji: '🔗', label: { tr: 'Entegrasyon (100x, sn)',    en: 'Integration (100x, sec)' }, color: '#0ea5e9' },
    { id: 'e2e',    emoji: '🌐', label: { tr: 'E2E (10x, dk)',             en: 'E2E (10x, min)' },      color: '#f97316' },
    { id: 'cone',   emoji: '🍦', label: { tr: 'Dondurma Külahı Anti-Pattern', en: 'Ice-Cream Cone Anti-Pattern' }, color: '#ef4444' },
  ],
  scenes: [
    { caption: { tr: 'Piramidin tabanı: yüzlerce birim testi, milisaniyeler içinde, tek bir fonksiyonu izole test eder.', en: 'The base of the pyramid: hundreds of unit tests, running in milliseconds, testing one function in isolation.' }, code: { tr: `assert calculate_total([10,20]) == 30`, en: `assert calculate_total([10,20]) == 30` }, positions: { unit: { x: 50, y: 65, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Ortada daha az sayıda entegrasyon testi — birden fazla bileşenin (DB + API) birlikte çalıştığını doğrular, saniyeler sürer.', en: 'In the middle, fewer integration tests — verifying multiple components (DB + API) work together, taking seconds.' }, code: { tr: `test_order_saves_to_db_and_returns_id()`, en: `test_order_saves_to_db_and_returns_id()` }, positions: { unit: { x: 40, y: 65, opacity: 0.6, scale: 0.9 }, integ: { x: 55, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'unit', to: 'integ', color: '#0ea5e9' }] },
    { caption: { tr: 'Tepede en az sayıda E2E testi — gerçek bir tarayıcıda TÜM sistemi uçtan uca doğrular, dakikalar sürer, en KIRILGAN olanıdır.', en: 'At the top, the fewest E2E tests — verifying the ENTIRE system end to end in a real browser, taking minutes, the most FRAGILE kind.' }, code: { tr: `driver.click(checkout) -> assert orderConfirmed`, en: `driver.click(checkout) -> assert orderConfirmed` }, positions: { integ: { x: 45, y: 40, opacity: 0.6, scale: 0.9 }, e2e: { x: 60, y: 18, scale: 1.2, pulse: true } }, beams: [{ from: 'integ', to: 'e2e', color: '#f97316' }] },
    { caption: { tr: 'Neden bu oran? Bir E2E test, aynı mantığı doğrulayan bir birim testinden 100 KAT daha yavaş ve 10 kat daha kırılgandır (ağ, tarayıcı, timing).', en: 'Why this ratio? An E2E test verifying the same logic is 100x SLOWER and 10x more fragile (network, browser, timing) than a unit test.' }, positions: { e2e: { x: 50, y: 30, scale: 1.0 } } },
    { caption: { tr: 'Final (kontrast) — piramit tersine çevrilirse ("dondurma külahı"): çoğu test E2E olur, suite 2 saat sürer, sık sık rastgele başarısız olur ve kimse ona güvenmez.', en: 'Final (the contrast) — invert the pyramid ("ice-cream cone"): most tests become E2E, the suite takes 2 hours, fails randomly often, and nobody trusts it.' }, positions: { e2e: { x: 40, y: 30, scale: 0.9, opacity: 0.6 }, cone: { x: 66, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'e2e', to: 'cone', color: '#ef4444' }] },
  ],
}

const devopsLoopFilm = {
  type: 'video-scene',
  id: 'wit-devops-loop-film',
  title: { tr: '🎬 Bir Özelliğin DevOps Döngüsündeki Yolculuğu', en: '🎬 A Feature\'s Journey Through the DevOps Loop' },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'plan',   emoji: '📋', label: { tr: 'Plan',    en: 'Plan' },    color: '#0ea5e9' },
    { id: 'code',   emoji: '💻', label: { tr: 'Code',    en: 'Code' },    color: '#f97316' },
    { id: 'test',   emoji: '🧪', label: { tr: 'Test',    en: 'Test' },    color: '#22c55e' },
    { id: 'deploy', emoji: '🚀', label: { tr: 'Deploy',  en: 'Deploy' },  color: '#a855f7' },
    { id: 'monitor', emoji: '📊', label: { tr: 'Monitor', en: 'Monitor' }, color: '#f59e0b' },
  ],
  scenes: [
    { caption: { tr: 'Bir özellik "Plan" aşamasında tanımlanır — kullanıcı hikayesi ve kabul kriterleri yazılır.', en: 'A feature is defined in the "Plan" phase — user story and acceptance criteria get written.' }, code: { tr: `Kullanici hikayesi + kabul kriterleri`, en: `User story + acceptance criteria` }, positions: { plan: { x: 50, y: 40, scale: 1.1, pulse: true } } },
    { caption: { tr: '"Code" aşamasında geliştirici özelliği yazar — QA aynı sprint içinde test senaryolarını PARALEL yazar.', en: 'In the "Code" phase the developer writes the feature — QA writes test scenarios in PARALLEL within the same sprint.' }, code: { tr: `feature branch + test senaryolari`, en: `feature branch + test scenarios` }, positions: { plan: { x: 20, y: 40, opacity: 0.6, scale: 0.9 }, code: { x: 46, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'plan', to: 'code', color: '#f97316' }] },
    { caption: { tr: '"Test" aşamasında otomasyon suite\'i çalışır — CI pipeline\'ı her commit\'te otomatik tetiklenir.', en: 'In the "Test" phase the automation suite runs — the CI pipeline triggers automatically on every commit.' }, code: { tr: `CI: npm test -> pass/fail`, en: `CI: npm test -> pass/fail` }, positions: { code: { x: 26, y: 40, opacity: 0.6, scale: 0.9 }, test: { x: 52, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'code', to: 'test', color: '#22c55e' }] },
    { caption: { tr: 'Testler geçince "Deploy" aşamasına otomatik geçilir — insan onayı beklemeden production\'a çıkar.', en: 'Once tests pass, it automatically moves to "Deploy" — reaching production without waiting for human approval.' }, code: { tr: `CD: auto-deploy on green build`, en: `CD: auto-deploy on green build` }, positions: { test: { x: 30, y: 40, opacity: 0.6, scale: 0.9 }, deploy: { x: 58, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'test', to: 'deploy', color: '#a855f7' }] },
    { caption: { tr: 'Final — "Monitor" aşaması, production\'daki gerçek kullanıcı davranışını izler ve bir sonraki "Plan" aşamasına GERİ BESLEME sağlar. Döngü kapanmaz, sürekli döner.', en: 'Final — the "Monitor" phase watches real user behavior in production and feeds back into the next "Plan" phase. The loop never closes, it keeps spinning.' }, positions: { deploy: { x: 34, y: 40, opacity: 0.6, scale: 0.9 }, monitor: { x: 62, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'deploy', to: 'monitor', color: '#f59e0b' }] },
  ],
}

const learningRoadmapFilm = {
  type: 'video-scene',
  id: 'wit-learning-roadmap-film',
  title: { tr: '🎬 Neden Önce Python, Sonra Selenium?', en: '🎬 Why Python First, Then Selenium?' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'jump',     emoji: '🎯', label: { tr: 'Doğrudan Selenium\'a Atla', en: 'Jump Straight to Selenium' }, color: '#ef4444' },
    { id: 'stuck',    emoji: '🚧', label: { tr: 'Syntax Hatasında Takılır', en: 'Stuck on Syntax Errors' }, color: '#ef4444' },
    { id: 'python',   emoji: '🐍', label: { tr: '1. Python Temelleri',    en: '1. Python Basics' },   color: '#22c55e' },
    { id: 'pytest',   emoji: '🧪', label: { tr: '2. pytest Framework\'ü', en: '2. pytest Framework' }, color: '#0ea5e9' },
    { id: 'selenium', emoji: '🟢', label: { tr: '3. Selenium + POM',      en: '3. Selenium + POM' },   color: '#a855f7' },
  ],
  scenes: [
    { caption: { tr: 'Bir yeni başlayan, heyecanla doğrudan Selenium tutorial\'ına atlar — "web testi öğreneceğim" diye.', en: 'A beginner excitedly jumps straight into a Selenium tutorial — "I\'ll learn web testing".' }, code: { tr: `driver.find_element(By.ID, "login")`, en: `driver.find_element(By.ID, "login")` }, positions: { jump: { x: 50, y: 30, scale: 1.15, pulse: true } } },
    { caption: { tr: 'İlk satırda takılır: "for", "def", girinti nedir? Selenium\'u değil, Python\'un TEMELİNİ öğrenmesi gerektiğini fark eder.', en: 'They get stuck on the first line: what\'s "for", "def", indentation? They realize they need Python BASICS, not Selenium.' }, code: { tr: `IndentationError: unexpected indent`, en: `IndentationError: unexpected indent` }, positions: { jump: { x: 44, y: 30, scale: 1.0 }, stuck: { x: 72, y: 20, scale: 1.2, pulse: true } }, beams: [{ from: 'jump', to: 'stuck', color: '#ef4444' }] },
    { caption: { tr: 'Doğru sıra: ÖNCE Python temelleri — değişkenler, fonksiyonlar, döngüler — sağlam bir zemin kurulur.', en: 'The right order: Python basics FIRST — variables, functions, loops — building solid ground.' }, code: { tr: `def greet(name): return f"Merhaba {name}"`, en: `def greet(name): return f"Hello {name}"` }, positions: { stuck: { x: 60, y: 20, opacity: 0.5, scale: 0.9 }, python: { x: 30, y: 50, scale: 1.15, pulse: true } }, beams: [{ from: 'stuck', to: 'python', color: '#22c55e' }] },
    { caption: { tr: 'SONRA pytest — test yazma, assert, fixture kavramları Python\'un ÜZERİNE oturur, sıfırdan öğrenilmez.', en: 'THEN pytest — writing tests, assert, fixture concepts build ON TOP of Python, not learned from scratch.' }, code: { tr: `def test_login(): assert login("a","b") == True`, en: `def test_login(): assert login("a","b") == True` }, positions: { python: { x: 36, y: 50, opacity: 0.6, scale: 0.9 }, pytest: { x: 58, y: 50, scale: 1.2, pulse: true } }, beams: [{ from: 'python', to: 'pytest', color: '#0ea5e9' }] },
    { caption: { tr: 'Final — EN SON Selenium: artık Python\'u ve test yazmayı bildiği için, sadece "tarayıcıyı nasıl kontrol ederim" kısmına odaklanır. Sıra, öğrenme hızını ve motivasyonu doğrudan belirler.', en: 'Final — Selenium LAST: now knowing Python and how to write tests, they focus only on "how do I control the browser". Order directly determines learning speed and motivation.' }, positions: { pytest: { x: 40, y: 50, opacity: 0.6, scale: 0.9 }, selenium: { x: 66, y: 50, scale: 1.25, pulse: true } }, beams: [{ from: 'pytest', to: 'selenium', color: '#a855f7' }] },
  ],
}

// Eksik animasyon/sandbox tamamlamaları — kodsuz sekmeler (CLAUDE.md §9.5)

const bugCostStep = {
  type: 'step-animation',
  title: { tr: 'Bir Hatanın SDLC Aşamalarındaki Maliyeti', en: 'A Bug\'s Cost Across SDLC Phases' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Gereksinim aşaması…', en: 'Requirements phase…' }, detail: { tr: 'Gereksinim aşaması: bir belirsizliği netleştirmek sadece bir cümle demektir.', en: 'Requirements phase: clarifying an ambiguity is just one sentence.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Kodlama aşaması…', en: 'Coding phase…' }, detail: { tr: 'Kodlama aşaması: aynı hata artık yazılmış kodun yeniden yazılmasını gerektirir.', en: 'Coding phase: the same bug now requires rewriting already-written code.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Production…', en: 'Production…' }, detail: { tr: 'Production: aynı hata artık müşteri kaybı, itibar zedelenmesi ve acil müdahale demektir.', en: 'Production: the same bug now means customer loss, reputation damage, and an emergency response.' } },
  ],
}

const bugCostPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-intro',
  id: 'wit-intro-practice-01',
  title: { tr: 'Kendin Dene: Hatayı En Ucuz Aşamada Yakala', en: 'Try It Yourself: Catch the Bug at the Cheapest Stage' },
  starterCode: `// Senaryo: gereksinim toplantisinda "kullanici sifresini sifirlayabilmeli" yaziyor
// ama HANGI yontemle (email? SMS?) belirtilmemis
// TODO: bu belirsizligi hangi asamada yakalamak en UCUZ olur?
const asama = "?"; // "gereksinim" | "kodlama" | "production"`,
  solutionCode: `// Senaryo: gereksinim toplantisinda "kullanici sifresini sifirlayabilmeli" yaziyor
// ama HANGI yontemle (email? SMS?) belirtilmemis
const asama = "gereksinim";`,
  hint: { tr: 'Bir belirsizlik ne kadar erken yakalanırsa, düzeltme maliyeti o kadar düşüktür — gereksinim aşamasında bir SORU sormak, production\'da bir INCIDENT yönetmekten çok daha ucuzdur.', en: 'The earlier an ambiguity is caught, the cheaper the fix — asking a QUESTION at the requirements stage is far cheaper than managing an INCIDENT in production.' },
  successMessage: { tr: 'Doğru! QA mühendisinin en değerli katkılarından biri, kod hiç yazılmadan önce soru sormaktır.', en: 'Correct! One of a QA engineer\'s most valuable contributions is asking questions before any code gets written.' },
}

const istqbStep = {
  type: 'step-animation',
  title: { tr: 'ISTQB\'nin 7 İlkesini Hatırlama Sırası', en: 'The Order to Recall ISTQB\'s 7 Principles' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Test, hataların VARLIĞINI gösterir —…', en: 'Testing shows the PRESENCE of defects…' }, detail: { tr: 'Test, hataların VARLIĞINI gösterir — YOKLUĞUNU asla kanıtlayamaz.', en: 'Testing shows the PRESENCE of defects — it can never prove their ABSENCE.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Eksiksiz test imkansızdır…', en: 'Exhaustive testing is impossible…' }, detail: { tr: 'Eksiksiz test imkansızdır — bu yüzden risk analizi ve önceliklendirme şarttır.', en: 'Exhaustive testing is impossible — so risk analysis and prioritization are required.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Pestisit paradoksu…', en: 'Pesticide paradox…' }, detail: { tr: 'Pestisit paradoksu: aynı testler tekrarlanınca yeni hata bulmayı bırakır — senaryolar güncellenmeli.', en: 'Pesticide paradox: repeated tests stop finding new bugs — scenarios must be revised.' } },
  ],
}

const istqbPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-istqb',
  id: 'wit-istqb-practice-01',
  title: { tr: 'Kendin Dene: Doğru İlkeyi Eşleştir', en: 'Try It Yourself: Match the Right Principle' },
  starterCode: `// Senaryo: ayni regresyon suite'i 6 aydir hic degismedi,
// son 20 kosumda hic yeni hata bulunmadi
// TODO: bu hangi ISTQB ilkesinin somut ornegi?
const ilke = "?";`,
  solutionCode: `// Senaryo: ayni regresyon suite'i 6 aydir hic degismedi,
// son 20 kosumda hic yeni hata bulunmadi
const ilke = "pestisit paradoksu";`,
  hint: { tr: 'Sabit kalan bir test suite, tıpkı aynı pestisite bağışıklık kazanan böcekler gibi, kodun yeni değişen kısımlarını GÖREMEZ hale gelir.', en: 'A frozen test suite, just like pests building immunity to the same pesticide, becomes UNABLE TO SEE the newly changed parts of the code.' },
  successMessage: { tr: 'Doğru! 20 koşumda hiç yeni hata bulunmaması "mükemmel kod" değil, "kör test suite" anlamına gelir.', en: 'Correct! Finding zero new bugs in 20 runs doesn\'t mean "perfect code", it means "blind test suite".' },
}

const devopsStep = {
  type: 'step-animation',
  title: { tr: 'DevOps Döngüsünde QA\'in Yeri', en: 'Where QA Fits in the DevOps Loop' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Plan: QA, kabul kriterlerini…', en: 'Plan: QA writes acceptance criteria…' }, detail: { tr: 'Plan: QA, kabul kriterlerini geliştiriciyle BİRLİKTE yazar — sadece kod bitince devreye girmez.', en: 'Plan: QA writes acceptance criteria TOGETHER with the developer — not just stepping in once code is done.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Test: CI pipeline\'ı her commit\'te…', en: 'Test: the CI pipeline triggers…' }, detail: { tr: 'Test: CI pipeline\'ı her commit\'te otomatik tetiklenir, insan beklemez.', en: 'Test: the CI pipeline triggers automatically on every commit, no human waits.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Monitor…', en: 'Monitor…' }, detail: { tr: 'Monitor: production\'daki gerçek davranış, bir sonraki Plan aşamasına GERİ BESLEME sağlar — döngü hiç kapanmaz.', en: 'Monitor: real production behavior feeds back into the next Plan phase — the loop never closes.' } },
  ],
}

const devopsPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-web-mobile-process',
  id: 'wit-devops-practice-01',
  title: { tr: 'Kendin Dene: DevOps Döngüsündeki Doğru Aşamayı Bul', en: 'Try It Yourself: Find the Right DevOps Loop Phase' },
  starterCode: `// Senaryo: production'da bir hata sepete ekleme oranini dusuruyor,
// bu veri bir sonraki sprint planlamasina giriyor
// TODO: bu geri besleme hangi iki asama arasinda gerceklesir?
const gecis = "? -> ?";`,
  solutionCode: `// Senaryo: production'da bir hata sepete ekleme oranini dusuruyor,
// bu veri bir sonraki sprint planlamasina giriyor
const gecis = "Monitor -> Plan";`,
  hint: { tr: 'DevOps döngüsü doğrusal değil DAİRESELDİR — Monitor aşamasında toplanan gerçek kullanıcı verisi, bir sonraki Plan aşamasının GİRDİSİ olur.', en: 'The DevOps loop isn\'t linear, it\'s CIRCULAR — real user data gathered in Monitor becomes the INPUT for the next Plan phase.' },
  successMessage: { tr: 'Doğru! Bu geri besleme döngüsü olmadan, ekip aynı hatayı fark etmeden tekrar tekrar üretebilir.', en: 'Correct! Without this feedback loop, a team can keep producing the same bug without ever noticing.' },
}

const roadmapStep = {
  type: 'step-animation',
  title: { tr: 'Doğru Öğrenme Sırasını Kurma', en: 'Building the Right Learning Order' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Önce temel test kavramları…', en: 'First, basic testing concepts — QA, QC,…' }, detail: { tr: 'Önce temel test kavramları — QA, QC, test seviyeleri — anlaşılır.', en: 'First, basic testing concepts — QA, QC, test levels — are understood.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Sonra programlama dili (Python/Java/TS)…', en: 'Then the programming language…' }, detail: { tr: 'Sonra programlama dili (Python/Java/TS) öğrenilir — bu, ARAÇ öğrenmenin ön koşuludur.', en: 'Then the programming language (Python/Java/TS) is learned — this is the PREREQUISITE for tool learning.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'En son araç (Selenium/Playwright) öğrenilir…', en: 'Finally the tool (Selenium/Playwright) is…' }, detail: { tr: 'En son araç (Selenium/Playwright) öğrenilir — artık sadece "tarayıcıyı nasıl kontrol ederim" kalır.', en: 'Finally the tool (Selenium/Playwright) is learned — now only "how do I control the browser" remains.' } },
  ],
}

const roadmapPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-site-map',
  id: 'wit-site-map-practice-01',
  title: { tr: 'Kendin Dene: Öğrenme Sırasını Doğru Diz', en: 'Try It Yourself: Order the Learning Path Correctly' },
  starterCode: `// Hedef: Java bilen bir QA'nin dogru ogrenme sirasini yaz
// TODO: dogru sirayi yaz (1, 2, 3)
// A) Selenium + Page Object Model
// B) Python temelleri (sozdizimi, fonksiyonlar)
// C) pytest framework'u (assert, fixture)
const sira = ["?", "?", "?"];`,
  solutionCode: `// Hedef: Java bilen bir QA'nin dogru ogrenme sirasini yaz
const sira = ["B", "C", "A"];
// B) Python temelleri -> C) pytest -> A) Selenium + POM`,
  hint: { tr: 'Selenium\'a doğrudan atlamak, önce Python\'u sıfırdan öğrenmeyi GEREKTİRİR — sıra atlanırsa, kişi Selenium hatası mı yoksa Python syntax hatası mı olduğunu ayırt edemez.', en: 'Jumping straight to Selenium REQUIRES learning Python from scratch anyway — skip the order and you can\'t tell if it\'s a Selenium error or a Python syntax error.' },
  successMessage: { tr: 'Doğru! Java bildiğin için Python\'un syntax\'ı hızlı geçer — ama yine de atlanmaması gereken bir adımdır.', en: 'Correct! Knowing Java means Python\'s syntax goes fast — but it\'s still a step that shouldn\'t be skipped.' },
}

// ── SMOKE & SANITY + REGRESSION sekmelerinin film / animasyon / alıştırma sabitleri ──

const smokeFilm = {
  type: 'video-scene',
  id: 'wit-smoke-film',
  title: { tr: '🎬 Smoke Test: Bu Build Test Edilmeye Değer mi?', en: '🎬 Smoke Test: Is This Build Worth Testing?' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'build', emoji: '📦', label: { tr: 'Yeni build v2.4', en: 'New build v2.4' }, color: '#3b82f6' },
    { id: 'smoke', emoji: '💨', label: { tr: 'Smoke suite (15 dk)', en: 'Smoke suite (15 min)' }, color: '#f59e0b' },
    { id: 'reject', emoji: '⛔', label: { tr: 'Build reddedildi', en: 'Build rejected' }, color: '#ef4444' },
    { id: 'accept', emoji: '✅', label: { tr: 'Build kabul edildi', en: 'Build accepted' }, color: '#22c55e' },
    { id: 'team', emoji: '🧪', label: { tr: 'Detaylı test', en: 'Detailed testing' }, color: '#a855f7' },
  ],
  scenes: [
    { caption: { tr: 'CI yeni bir build üretir ve test ortamına deploy eder. Ekip henüz hiçbir şeye dokunmadı.', en: 'CI produces a new build and deploys it to the test environment. The team has not touched anything yet.' }, code: { tr: 'deploy v2.4 → test ortamı', en: 'deploy v2.4 → test env' }, positions: { build: { x: 14, y: 40, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Smoke suite yalnızca kritik yolları koşar: uygulama açılıyor mu, login çalışıyor mu, ana sayfa ve sepete ekleme cevap veriyor mu?', en: 'The smoke suite runs only the critical paths: does the app start, does login work, do the home page and add-to-cart respond?' }, code: { tr: '10 kontrol · @Tag("smoke")', en: '10 checks · @Tag("smoke")' }, positions: { build: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, smoke: { x: 42, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'build', to: 'smoke', color: '#f59e0b' }] },
    { caption: { tr: 'Senaryo A: login sayfası 500 hatası veriyor. Tek bir kritik kontrol kırmızı — bu build test edilmeye değmez.', en: 'Scenario A: the login page returns a 500 error. One critical check is red — this build is not worth testing.' }, code: { tr: 'GET /login → 500 ✗', en: 'GET /login → 500 ✗' }, positions: { smoke: { x: 42, y: 40, scale: 1 }, reject: { x: 70, y: 22, scale: 1.2, pulse: true } }, beams: [{ from: 'smoke', to: 'reject', color: '#ef4444' }] },
    { caption: { tr: 'Build 15 dakikada geliştiriciye döner. Ekibin iki gününü, açılmayan bir uygulamayı test etmeye harcamaktan kurtarır.', en: 'The build goes back to the developer within 15 minutes. It saves the team from spending two days testing an app that does not even start.' }, code: { tr: 'karar süresi: 15 dk', en: 'decision time: 15 min' }, positions: { reject: { x: 70, y: 22, scale: 1.1, pulse: true }, build: { x: 14, y: 40, opacity: 0.5, scale: 0.85 } }, beams: [{ from: 'reject', to: 'build', color: '#ef4444' }] },
    { caption: { tr: 'Senaryo B: düzeltilmiş build geliyor ve 10 kontrolün 10\'u da geçiyor. Build teste kabul edilir.', en: 'Scenario B: the fixed build arrives and all 10 checks pass. The build is accepted for testing.' }, code: { tr: '10/10 ✓', en: '10/10 ✓' }, positions: { smoke: { x: 42, y: 40, scale: 1.05 }, accept: { x: 70, y: 60, scale: 1.2, pulse: true } }, beams: [{ from: 'smoke', to: 'accept', color: '#22c55e' }] },
    { caption: { tr: 'Final: smoke test hata AVLAMAZ, KAPI tutar. Asıl hata avı kabul edilen build\'de başlar: fonksiyonel test, regression, keşif.', en: 'Final: a smoke test does not HUNT bugs, it GUARDS the gate. The real bug hunt starts on the accepted build: functional testing, regression, exploration.' }, positions: { accept: { x: 56, y: 60, opacity: 0.7, scale: 0.95 }, team: { x: 84, y: 48, scale: 1.25, pulse: true } }, beams: [{ from: 'accept', to: 'team', color: '#a855f7' }] },
  ],
}

const smokeStep = {
  type: 'step-animation',
  title: { tr: 'Bir Build\'in Smoke Kapısından Geçişi', en: 'How a Build Passes the Smoke Gate' },
  steps: [
    { id: 1, icon: '📦', label: { tr: 'Build test ortamına gelir', en: 'Build lands in the test environment' }, detail: { tr: 'CI yeni build\'i üretir ve test ortamına deploy eder. Henüz kimse detaylı teste başlamaz.', en: 'CI produces the new build and deploys it to the test environment. Nobody starts detailed testing yet.' } },
    { id: 2, icon: '🗺️', label: { tr: 'Kritik yollar seçilir', en: 'Critical paths are picked' }, detail: { tr: 'Smoke suite yalnızca "bu çalışmıyorsa hiçbir şeyi test edemem" dediğin 10-20 kontrolü içerir: açılış, login, ana menü, en kritik işlem.', en: 'The smoke suite holds only the 10-20 checks where "if this fails I cannot test anything": startup, login, main menu, the most critical transaction.' } },
    { id: 3, icon: '⏱️', label: { tr: 'Hızlı koşum', en: 'Fast run' }, detail: { tr: 'Koşum dakikalar sürer. Smoke suite saatler sürmeye başlarsa artık hızlı bir karar değil, küçük bir regression koşusudur.', en: 'The run takes minutes. If the smoke suite starts taking hours, it is no longer a quick decision but a small regression run.' } },
    { id: 4, icon: '🚦', label: { tr: 'Kabul ya da red', en: 'Accept or reject' }, detail: { tr: 'Tek bir kritik kontrol kırmızıysa build reddedilir ve geliştiriciye döner. Hepsi yeşilse build teste kabul edilir.', en: 'If a single critical check is red, the build is rejected and goes back to the developer. If all are green, the build is accepted for testing.' } },
    { id: 5, icon: '🧪', label: { tr: 'Detaylı test başlar', en: 'Detailed testing starts' }, detail: { tr: 'Kabul edilen build\'de fonksiyonel test, regression ve keşif testi başlar. Smoke test bu yatırımın boşa gitmemesini sağlar.', en: 'Functional testing, regression and exploratory testing start on the accepted build. The smoke test makes sure that investment is not wasted.' } },
  ],
}

const smokeOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-smoke-order-01',
  question: { tr: 'Yeni bir build\'in test ortamına gelişinden detaylı teste kadar adımları doğru sıraya diz.', en: 'Order the steps from a new build landing in the test environment to detailed testing.' },
  items: [
    { id: '1', text: { tr: 'CI build\'i üretir ve test ortamına deploy eder', en: 'CI produces the build and deploys it to the test environment' }, order: 1 },
    { id: '2', text: { tr: 'Smoke suite kritik yolları koşar (açılış, login, ana işlem)', en: 'The smoke suite runs the critical paths (startup, login, main transaction)' }, order: 2 },
    { id: '3', text: { tr: 'Bir kritik kontrol kırmızıysa build reddedilir, hepsi yeşilse kabul edilir', en: 'If a critical check is red the build is rejected; if all are green it is accepted' }, order: 3 },
    { id: '4', text: { tr: 'Kabul edilen build\'de fonksiyonel test ve regression başlar', en: 'Functional testing and regression start on the accepted build' }, order: 4 },
    { id: '5', text: { tr: 'Bulgular raporlanır ve bir sonraki build için öncelik belirlenir', en: 'Findings are reported and priorities are set for the next build' }, order: 5 },
  ],
  xpReward: 10,
}

const smokePractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-smoke-test',
  id: 'wit-smoke-practice-01',
  title: { tr: 'Kendin Dene: Bu Kararı Hangi Test Verir?', en: 'Try It Yourself: Which Test Makes This Call?' },
  starterCode: {
    tr: `// Yeni build test ortamına geldi ve elinde 15 dakika var.
// Soru: "Bu build'i detaylı teste kabul edelim mi?"
// Bu kararı veren test türünü yaz: "smoke" ya da "regression"
const testTuru = "?";`,
    en: `// A new build just landed in the test environment and you have 15 minutes.
// Question: "Should we accept this build for detailed testing?"
// Write the test type that makes this call: "smoke" or "regression"
const testType = "?";`,
  },
  solutionCode: {
    tr: `// Yeni build test ortamına geldi ve elinde 15 dakika var.
// Soru: "Bu build'i detaylı teste kabul edelim mi?"
// Bu kararı veren test türünü yaz: "smoke" ya da "regression"
const testTuru = "smoke";`,
    en: `// A new build just landed in the test environment and you have 15 minutes.
// Question: "Should we accept this build for detailed testing?"
// Write the test type that makes this call: "smoke" or "regression"
const testType = "smoke";`,
  },
  hint: { tr: 'Burada soru "hangi hatalar var?" değil, "bu build\'e zaman harcamaya değer mi?" sorusu. Kısa süre ve kabul/red kararı tek bir test türünü işaret ediyor.', en: 'The question here is not "which bugs exist?" but "is this build worth our time?". The short time box and the accept/reject decision point to one test type.' },
  successMessage: { tr: 'Doğru! Smoke test hata avlamaz, kapı tutar: build test edilmeye değer mi, değmez mi?', en: 'Correct! A smoke test does not hunt bugs, it guards the gate: is this build worth testing or not?' },
}

const regressionFilm = {
  type: 'video-scene',
  id: 'wit-regression-film',
  title: { tr: '🎬 Regression: Küçük Bir Düzeltme, Dokunulmayan Bir Yeri Nasıl Bozar?', en: '🎬 Regression: How a Small Fix Breaks an Untouched Area' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'fix', emoji: '🔧', label: { tr: 'Bug #482 düzeltmesi', en: 'Fix for bug #482' }, color: '#3b82f6' },
    { id: 'retest', emoji: '🎯', label: { tr: 'Re-test: bug kapandı mı?', en: 'Re-test: is the bug fixed?' }, color: '#22c55e' },
    { id: 'checkout', emoji: '🛒', label: { tr: 'Ödeme akışı (dokunulmadı)', en: 'Checkout flow (untouched)' }, color: '#64748b' },
    { id: 'suite', emoji: '🔁', label: { tr: 'Regression suite', en: 'Regression suite' }, color: '#f59e0b' },
    { id: 'sidefx', emoji: '🐛', label: { tr: 'Yan etki: KDV yanlış', en: 'Side effect: wrong VAT' }, color: '#ef4444' },
    { id: 'ci', emoji: '⚙️', label: { tr: 'CI: her commit\'te', en: 'CI: on every commit' }, color: '#a855f7' },
  ],
  scenes: [
    { caption: { tr: 'Geliştirici 10 TL\'lik kuponun yanlış uygulanmasını (Bug #482) düzeltir. Değişen tek şey ortak fiyat hesaplama fonksiyonu.', en: 'A developer fixes the 10-off coupon being applied wrongly (bug #482). The only thing that changes is the shared price calculation function.' }, code: { tr: 'FiyatHesaplayici.indirimUygula() değişti', en: 'PriceCalculator.applyDiscount() changed' }, positions: { fix: { x: 16, y: 40, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Re-test: bug\'ın kendi adımları tekrar koşulur. İndirim artık doğru — bug kapanır.', en: 'Re-test: the bug\'s own steps are run again. The discount is now correct — the bug is closed.' }, code: { tr: '100 TL - 10 TL kupon = 90 TL ✓', en: '100 - 10 coupon = 90 ✓' }, positions: { fix: { x: 16, y: 40, opacity: 0.6, scale: 0.9 }, retest: { x: 44, y: 24, scale: 1.2, pulse: true } }, beams: [{ from: 'fix', to: 'retest', color: '#22c55e' }] },
    { caption: { tr: 'Ama aynı fonksiyonu ödeme sayfası da kullanıyor. Kimse ödeme akışına dokunmadı, kimse orayı test etmeyi düşünmedi.', en: 'But the checkout page uses the same function. Nobody touched the checkout flow, nobody thought of testing it.' }, code: { tr: 'Odeme → FiyatHesaplayici (ortak)', en: 'Checkout → PriceCalculator (shared)' }, positions: { retest: { x: 44, y: 24, opacity: 0.6, scale: 0.9 }, checkout: { x: 44, y: 62, scale: 1.15, pulse: true } }, beams: [{ from: 'fix', to: 'checkout', color: '#64748b' }] },
    { caption: { tr: 'Regression suite dokunulmamış alanları da koşar: ödeme, fatura, iade. Testin amacı "değişen yer" değil, "değişikliğin etkileyebileceği her yer".', en: 'The regression suite also runs the untouched areas: checkout, invoicing, refunds. The goal is not "what changed" but "everything the change could affect".' }, code: { tr: 'mvn test -Dgroups=regression', en: 'mvn test -Dgroups=regression' }, positions: { suite: { x: 74, y: 62, scale: 1.2, pulse: true }, checkout: { x: 44, y: 62, scale: 1 } }, beams: [{ from: 'suite', to: 'checkout', color: '#f59e0b' }] },
    { caption: { tr: 'Yan etki yakalanır: KDV artık indirimden ÖNCE hesaplanıyor, müşteri fazla ödüyor. Re-test bunu asla görmezdi, çünkü bug\'ın adımlarında ödeme yoktu.', en: 'The side effect is caught: VAT is now calculated BEFORE the discount and the customer overpays. A re-test would never see this, because the bug\'s steps never reached checkout.' }, code: { tr: 'beklenen 108,00 · gelen 110,00 ✗', en: 'expected 108.00 · got 110.00 ✗' }, positions: { checkout: { x: 44, y: 62, opacity: 0.7, scale: 0.95 }, sidefx: { x: 74, y: 24, scale: 1.25, pulse: true } }, beams: [{ from: 'checkout', to: 'sidefx', color: '#ef4444' }] },
    { caption: { tr: 'Final: bu yüzden regression suite otomatik ve CI\'da her commit\'te koşar. Hepsini koşmak çok uzunsa, risk en yüksek kısmı her commit\'te, tamamı gece koşar.', en: 'Final: that is why the regression suite is automated and runs in CI on every commit. If running all of it is too slow, the riskiest part runs on every commit and the full suite runs nightly.' }, positions: { suite: { x: 46, y: 46, opacity: 0.7, scale: 0.95 }, ci: { x: 78, y: 46, scale: 1.25, pulse: true } }, beams: [{ from: 'suite', to: 'ci', color: '#a855f7' }] },
  ],
}

const regressionStep = {
  type: 'step-animation',
  title: { tr: 'Bir Düzeltmeden Sonra Test Sırası', en: 'The Testing Order After a Fix' },
  steps: [
    { id: 1, icon: '🎯', label: { tr: 'Re-test', en: 'Re-test' }, detail: { tr: 'Önce bug\'ın kendi adımlarını tekrar koşarsın: düzeltme gerçekten çalışıyor mu? ISTQB buna confirmation testing der.', en: 'First you rerun the bug\'s own steps: does the fix really work? ISTQB calls this confirmation testing.' } },
    { id: 2, icon: '🔍', label: { tr: 'Etki analizi', en: 'Impact analysis' }, detail: { tr: 'Değişen kodu kim kullanıyor? Ortak bir fonksiyon, bir tablo ya da bir API alanı değiştiyse, ona bağlı her ekran risk altındadır.', en: 'Who uses the changed code? If a shared function, a table or an API field changed, every screen that depends on it is at risk.' } },
    { id: 3, icon: '🎚️', label: { tr: 'Regression seçimi', en: 'Regression selection' }, detail: { tr: 'Etkilenen alanlar + her zaman koşan kritik akışlar seçilir. Süre yetiyorsa suite\'in tamamı koşar.', en: 'Affected areas plus the always-on critical flows are selected. If time allows, the full suite runs.' } },
    { id: 4, icon: '⚙️', label: { tr: 'Otomatik koşum', en: 'Automated run' }, detail: { tr: 'Regression her değişiklikte tekrarlandığı için otomasyonun en kârlı olduğu yerdir; CI her commit\'te koşar.', en: 'Because regression repeats on every change, it is where automation pays off most; CI runs it on every commit.' } },
    { id: 5, icon: '🧹', label: { tr: 'Kırmızıları ayrıştır', en: 'Triage the reds' }, detail: { tr: 'Her kırmızı bir regression değildir: gerçek yan etki mi, flaky test mi, yoksa davranış bilerek değiştiği için eskiyen bir test mi?', en: 'Not every red is a regression: is it a real side effect, a flaky test, or a test that is outdated because the behaviour changed on purpose?' } },
  ],
}

const regressionOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-regression-order-01',
  question: { tr: 'Bir bug düzeltmesi merge edildikten sonraki test adımlarını doğru sıraya diz.', en: 'Order the testing steps after a bug fix is merged.' },
  items: [
    { id: '1', text: { tr: 'Düzeltme merge edilir ve yeni build test ortamına gelir', en: 'The fix is merged and the new build reaches the test environment' }, order: 1 },
    { id: '2', text: { tr: 'Re-test: bug\'ın kendi adımları tekrar koşulur', en: 'Re-test: the bug\'s own steps are run again' }, order: 2 },
    { id: '3', text: { tr: 'Etki analizi: değişen kodu kullanan alanlar belirlenir', en: 'Impact analysis: the areas using the changed code are identified' }, order: 3 },
    { id: '4', text: { tr: 'Regression suite etkilenen alanlar ve kritik akışlar için koşar', en: 'The regression suite runs for the affected areas and critical flows' }, order: 4 },
    { id: '5', text: { tr: 'Kırmızılar ayrıştırılır: gerçek yan etki, flaky ya da eskimiş test', en: 'Reds are triaged: real side effect, flaky or outdated test' }, order: 5 },
  ],
  xpReward: 10,
}

const regressionPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-regression-test',
  id: 'wit-regression-practice-01',
  title: { tr: 'Kendin Dene: Re-test mi, Regression mı?', en: 'Try It Yourself: Re-test or Regression?' },
  starterCode: {
    tr: `// Bug #482 (kupon indirimi yanlış hesaplanıyor) düzeltildi.
// 1) Önce bug'ın kendi adımlarını tekrar koşuyorsun.
// 2) Sonra hiç dokunulmayan ödeme akışının bozulmadığını kontrol ediyorsun.
// Her adımın test türünü yaz: "retest" ya da "regression"
const birinciAdim = "?";
const ikinciAdim = "?";`,
    en: `// Bug #482 (coupon discount calculated wrong) has been fixed.
// 1) First you rerun the bug's own steps.
// 2) Then you check that the untouched checkout flow is not broken.
// Write the test type for each step: "retest" or "regression"
const firstStep = "?";
const secondStep = "?";`,
  },
  solutionCode: {
    tr: `// Bug #482 (kupon indirimi yanlış hesaplanıyor) düzeltildi.
// 1) Önce bug'ın kendi adımlarını tekrar koşuyorsun.
// 2) Sonra hiç dokunulmayan ödeme akışının bozulmadığını kontrol ediyorsun.
// Her adımın test türünü yaz: "retest" ya da "regression"
const birinciAdim = "retest";
const ikinciAdim = "regression";`,
    en: `// Bug #482 (coupon discount calculated wrong) has been fixed.
// 1) First you rerun the bug's own steps.
// 2) Then you check that the untouched checkout flow is not broken.
// Write the test type for each step: "retest" or "regression"
const firstStep = "retest";
const secondStep = "regression";`,
  },
  hint: { tr: 'İki adımı ayıran soru şu: test edilen yer DEĞİŞEN kod mu, yoksa değişikliğin dokunmadığı ama etkileyebileceği bir yer mi?', en: 'The question that separates the two steps: is the tested area the code that CHANGED, or an area the change did not touch but could affect?' },
  successMessage: { tr: 'Doğru! Re-test düzeltmenin çalıştığını, regression ise düzeltmenin başka bir yeri bozmadığını gösterir. İkisi birbirinin yerine geçmez.', en: 'Correct! A re-test shows the fix works; regression shows the fix did not break anything else. One cannot replace the other.' },
}

// ── KARA KUTU / BEYAZ KUTU + SINIR DEĞER sekmelerinin film / animasyon / alıştırma sabitleri ──

const boxTestingFilm = {
  type: 'video-scene',
  id: 'wit-black-white-box-film',
  title: { tr: '🎬 Kara Kutu ve Beyaz Kutu: Biri Görmediğini Öbürü Görür', en: '🎬 Black-Box and White-Box: Each Sees What the Other Misses' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'spec', emoji: '📄', label: { tr: 'Gereksinim', en: 'Requirement' }, color: '#3b82f6' },
    { id: 'black', emoji: '⬛', label: { tr: 'Kara kutu testi', en: 'Black-box test' }, color: '#0f172a' },
    { id: 'code', emoji: '🧩', label: { tr: 'Kaynak kod', en: 'Source code' }, color: '#64748b' },
    { id: 'white', emoji: '🔍', label: { tr: 'Coverage raporu', en: 'Coverage report' }, color: '#f59e0b' },
    { id: 'hidden', emoji: '🕳️', label: { tr: 'Belgesiz dal', en: 'Undocumented branch' }, color: '#ef4444' },
    { id: 'missing', emoji: '❓', label: { tr: 'Yazılmamış kural', en: 'Unwritten rule' }, color: '#a855f7' },
  ],
  scenes: [
    { caption: { tr: 'Gereksinim: 500 TL ve üzeri sepette ya da premium üyede kargo ücretsiz, hafta sonu herkese ücretsiz.', en: 'Requirement: free shipping on carts of 500 or more or for premium members, and free for everyone at weekends.' }, code: { tr: '3 kural', en: '3 rules' }, positions: { spec: { x: 14, y: 40, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Kara kutu testi yalnızca gereksinimi okur: 499 ve 500 TL, premium üye, cumartesi günü. Kodun içine hiç bakmaz.', en: 'The black-box test reads only the requirement: 499 and 500, a premium member, a Saturday. It never looks inside the code.' }, code: { tr: 'girdi → beklenen çıktı', en: 'input → expected output' }, positions: { spec: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, black: { x: 42, y: 24, scale: 1.2, pulse: true } }, beams: [{ from: 'spec', to: 'black', color: '#3b82f6' }] },
    { caption: { tr: 'Cumartesi testi kırmızı: kodda hafta sonu kuralı hiç yazılmamış. Bunu yalnızca gereksinimden yola çıkan test bulabilir.', en: 'The Saturday test is red: the weekend rule was never written in the code. Only a test that starts from the requirement can find this.' }, code: { tr: 'cumartesi → 50 TL ✗', en: 'Saturday → 50 ✗' }, positions: { black: { x: 42, y: 24, scale: 1 }, missing: { x: 74, y: 24, scale: 1.2, pulse: true } }, beams: [{ from: 'black', to: 'missing', color: '#a855f7' }] },
    { caption: { tr: 'Şimdi beyaz kutu: testler coverage aracıyla koşulur ve kodun hangi satırının, hangi dalının çalıştığı ölçülür.', en: 'Now white-box: the tests run with a coverage tool, measuring which lines and which branches of the code actually ran.' }, code: { tr: 'mvn test jacoco:report', en: 'mvn test jacoco:report' }, positions: { code: { x: 42, y: 64, scale: 1.1 }, white: { x: 74, y: 64, scale: 1.2, pulse: true } }, beams: [{ from: 'code', to: 'white', color: '#f59e0b' }] },
    { caption: { tr: 'Rapor hiç çalışmamış bir dal gösterir: "STAFF" kuponu kargoyu sıfırlıyor. Gereksinimde böyle bir kural yok; kara kutu testi bunu asla denemezdi.', en: 'The report shows a branch that never ran: a "STAFF" coupon zeroes the shipping fee. No such rule exists in the requirement; a black-box test would never try it.' }, code: { tr: 'if (coupon.equals("STAFF")) → 0 kez çalıştı', en: 'if (coupon.equals("STAFF")) → ran 0 times' }, positions: { white: { x: 74, y: 64, scale: 1 }, hidden: { x: 46, y: 46, scale: 1.25, pulse: true } }, beams: [{ from: 'white', to: 'hidden', color: '#ef4444' }] },
    { caption: { tr: 'Final: kara kutu eksik yazılmış kuralı, beyaz kutu belgesiz kodu bulur. Biri öbürünün yerine geçmez; iyi bir test stratejisi ikisini birlikte kullanır.', en: 'Final: black-box finds the rule that was never written, white-box finds the undocumented code. Neither replaces the other; a good test strategy uses both.' }, positions: { missing: { x: 30, y: 30, scale: 1.05 }, hidden: { x: 70, y: 30, scale: 1.05 }, black: { x: 30, y: 68, scale: 1 }, white: { x: 70, y: 68, scale: 1 } }, beams: [{ from: 'black', to: 'missing', color: '#a855f7' }, { from: 'white', to: 'hidden', color: '#ef4444' }] },
  ],
}

const boxTestingStep = {
  type: 'step-animation',
  title: { tr: 'Statement Coverage, Branch Coverage ve Sınırlar', en: 'Statement Coverage, Branch Coverage and Boundaries' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Tek test: premium üye', en: 'One test: premium member' }, detail: { tr: 'shippingFee(100, true) koşar: fee = 50 satırı, if içindeki fee = 0 satırı ve return çalışır. Her satır en az bir kez çalıştı, yani statement coverage %100.', en: 'shippingFee(100, true) runs: the fee = 50 line, the fee = 0 line inside the if and the return all execute. Every line ran at least once, so statement coverage is 100%.' } },
    { id: 2, icon: '🔀', label: { tr: 'Ama if\'in iki çıkışı var', en: 'But the if has two exits' }, detail: { tr: 'Koşul hep doğru oldu; yanlış dalı (fee = 50 kalır) hiç çalışmadı. Branch coverage bu yüzden %50: iki karar çıkışından yalnızca biri sınandı.', en: 'The condition was always true; the false branch (fee stays 50) never ran. Branch coverage is therefore 50%: only one of the two decision outcomes was exercised.' } },
    { id: 3, icon: '2️⃣', label: { tr: 'İkinci test: küçük sepet', en: 'Second test: small cart' }, detail: { tr: 'shippingFee(499, false) eklenir ve koşul yanlış olur. Artık iki çıkış da çalıştı: branch coverage %100. %100 branch coverage, %100 statement coverage\'ı da kapsar; tersi doğru değildir.', en: 'shippingFee(499, false) is added and the condition is false. Both exits have now run: branch coverage is 100%. 100% branch coverage implies 100% statement coverage; the reverse is not true.' } },
    { id: 4, icon: '🐛', label: { tr: 'Biri >= yerine > yazarsa?', en: 'What if someone writes > instead of >=?' }, detail: { tr: 'cartTotal > 500 yazılsa iki test de yeşil kalır: 499 her iki koşulda da ücretli, premium her iki koşulda da ücretsiz. Coverage %100 ama 500 TL\'lik sepet artık yanlışlıkla ücretli.', en: 'If someone writes cartTotal > 500, both tests stay green: 499 pays under both conditions, premium ships free under both. Coverage is 100%, yet a cart of exactly 500 now wrongly pays.' } },
    { id: 5, icon: '📏', label: { tr: 'Coverage ≠ doğruluk', en: 'Coverage ≠ correctness' }, detail: { tr: 'Coverage hangi kodun ÇALIŞTIĞINI söyler, doğru çalıştığını değil. 500 değerini deneyen bir sınır değer testi bu hatayı yakalar; bu, kara kutu tekniklerinin işidir.', en: 'Coverage tells you which code RAN, not whether it ran correctly. A boundary value test that tries 500 catches this bug; that is the job of black-box techniques.' } },
  ],
}

const boxTestingOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-box-testing-order-01',
  question: { tr: 'Kara kutu testlerinden başlayıp beyaz kutu ölçümüyle boşluk kapatan akışı doğru sıraya diz.', en: 'Order the flow that starts with black-box tests and closes gaps with white-box measurement.' },
  items: [
    { id: '1', text: { tr: 'Gereksinimden kara kutu testleri tasarlanır (girdi → beklenen çıktı)', en: 'Black-box tests are designed from the requirement (input → expected output)' }, order: 1 },
    { id: '2', text: { tr: 'Testler coverage aracıyla koşulur (ör. JaCoCo)', en: 'The tests run with a coverage tool (e.g. JaCoCo)' }, order: 2 },
    { id: '3', text: { tr: 'Raporda hiç çalışmamış satırlar ve dallar okunur', en: 'Lines and branches that never ran are read from the report' }, order: 3 },
    { id: '4', text: { tr: 'Her boşluk için sorulur: eksik test mi, belgesiz kod mu, ölü kod mu?', en: 'For each gap you ask: a missing test, undocumented code or dead code?' }, order: 4 },
    { id: '5', text: { tr: 'Eksik test yazılır ya da belgesiz kural ekiple netleştirilir', en: 'The missing test is written or the undocumented rule is clarified with the team' }, order: 5 },
  ],
  xpReward: 10,
}

const boxTestingPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-black-white-box',
  id: 'wit-box-testing-practice-01',
  title: { tr: 'Kendin Dene: Branch Coverage İçin Kaç Test?', en: 'Try It Yourself: How Many Tests for Branch Coverage?' },
  starterCode: {
    tr: `// int fee = 50;
// if (premium || cartTotal >= 500) { fee = 0; }
// return fee;
//
// shippingFee(100, true) tek başına statement coverage'ı %100 yaptı.
// Branch coverage'ı %100 yapmak için EN AZ kaç test gerekir?
const minTests = 0;`,
    en: `// int fee = 50;
// if (premium || cartTotal >= 500) { fee = 0; }
// return fee;
//
// shippingFee(100, true) alone made statement coverage 100%.
// What is the MINIMUM number of tests for 100% branch coverage?
const minTests = 0;`,
  },
  solutionCode: {
    tr: `// int fee = 50;
// if (premium || cartTotal >= 500) { fee = 0; }
// return fee;
//
// shippingFee(100, true) tek başına statement coverage'ı %100 yaptı.
// Branch coverage'ı %100 yapmak için EN AZ kaç test gerekir?
const minTests = 2;`,
    en: `// int fee = 50;
// if (premium || cartTotal >= 500) { fee = 0; }
// return fee;
//
// shippingFee(100, true) alone made statement coverage 100%.
// What is the MINIMUM number of tests for 100% branch coverage?
const minTests = 2;`,
  },
  hint: { tr: 'Tek bir if, iki karar çıkışı demektir: koşulun doğru olduğu ve yanlış olduğu. Mevcut test hangisini çalıştırdı, hangisi hiç çalışmadı?', en: 'A single if means two decision outcomes: the condition true and the condition false. Which one did the existing test run, and which one never ran?' },
  successMessage: { tr: 'Doğru! Biri koşulu doğru, biri yanlış yapan iki test her iki dalı da çalıştırır. Ama unutma: coverage %100 olsa bile 500 sınırını kimse denemedi.', en: 'Correct! Two tests, one making the condition true and one false, run both branches. But remember: even at 100% coverage nobody has tried the 500 boundary.' },
}

const boundaryFilm = {
  type: 'video-scene',
  id: 'wit-boundary-value-film',
  title: { tr: '🎬 Sınır Değer: Hatalar Neden Kenarlarda Saklanır?', en: '🎬 Boundary Values: Why Bugs Hide at the Edges' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'field', emoji: '🔢', label: { tr: 'Yaş alanı: 18–65', en: 'Age field: 18–65' }, color: '#3b82f6' },
    { id: 'low', emoji: '⬅️', label: { tr: '< 18 geçersiz', en: '< 18 invalid' }, color: '#ef4444' },
    { id: 'valid', emoji: '✅', label: { tr: '18–65 geçerli', en: '18–65 valid' }, color: '#22c55e' },
    { id: 'high', emoji: '➡️', label: { tr: '> 65 geçersiz', en: '> 65 invalid' }, color: '#ef4444' },
    { id: 'edge', emoji: '🎯', label: { tr: 'Sınır testleri', en: 'Boundary tests' }, color: '#f59e0b' },
    { id: 'bug', emoji: '🐛', label: { tr: 'age > 18', en: 'age > 18' }, color: '#a855f7' },
  ],
  scenes: [
    { caption: { tr: 'Gereksinim: sigorta başvurusu 18 ile 65 yaş arasını (ikisi dahil) kabul eder. 0\'dan 120\'ye her yaşı denemek 121 test demektir.', en: 'Requirement: the insurance form accepts ages 18 to 65 (both inclusive). Trying every age from 0 to 120 means 121 tests.' }, code: { tr: '18 <= yaş <= 65', en: '18 <= age <= 65' }, positions: { field: { x: 50, y: 22, scale: 1.2, pulse: true } } },
    { caption: { tr: 'Equivalence partitioning: aynı davranışı bekleyen değerler bir partition oluşturur. Burada üç tane var: 18\'den küçük, 18–65 arası, 65\'ten büyük.', en: 'Equivalence partitioning: values expected to behave the same form one partition. There are three here: below 18, 18 to 65, above 65.' }, code: { tr: '3 partition', en: '3 partitions' }, positions: { field: { x: 50, y: 22, opacity: 0.6, scale: 0.9 }, low: { x: 18, y: 58, scale: 1.1 }, valid: { x: 50, y: 58, scale: 1.15, pulse: true }, high: { x: 82, y: 58, scale: 1.1 } }, beams: [{ from: 'field', to: 'low', color: '#ef4444' }, { from: 'field', to: 'valid', color: '#22c55e' }, { from: 'field', to: 'high', color: '#ef4444' }] },
    { caption: { tr: 'Her partition\'dan bir temsilci yeter: 10, 30 ve 70. Üç test, üçü de yeşil. 121 test üçe indi.', en: 'One representative per partition is enough: 10, 30 and 70. Three tests, all three green. 121 tests became three.' }, code: { tr: '10 red · 30 kabul · 70 red — üçü de beklendiği gibi', en: '10 rejected · 30 accepted · 70 rejected — all as expected' }, positions: { low: { x: 18, y: 58, scale: 1 }, valid: { x: 50, y: 58, scale: 1 }, high: { x: 82, y: 58, scale: 1 } } },
    { caption: { tr: 'Ama geliştirici koşulu age > 18 diye yazmış. 30 bu hatayı göremez: hata partition\'ın ortasında değil, kenarında.', en: 'But the developer wrote the condition as age > 18. The value 30 cannot see this bug: it lives not in the middle of the partition but at its edge.' }, code: { tr: 'if (age > 18 && age <= 65)', en: 'if (age > 18 && age <= 65)' }, positions: { valid: { x: 50, y: 58, scale: 1 }, bug: { x: 30, y: 26, scale: 1.25, pulse: true } }, beams: [{ from: 'bug', to: 'valid', color: '#a855f7' }] },
    { caption: { tr: 'Boundary value analysis kenarları dener: 17, 18, 65, 66. 18 reddedilir — 18 yaşındaki her başvuru sahibi sessizce geri çevriliyordu.', en: 'Boundary value analysis tries the edges: 17, 18, 65, 66. 18 is rejected — every 18-year-old applicant was being silently turned away.' }, code: { tr: '17 red · 18 red ✗ (beklenen: kabul) · 65 kabul · 66 red', en: '17 rejected · 18 rejected ✗ (expected: accepted) · 65 accepted · 66 rejected' }, positions: { edge: { x: 50, y: 24, scale: 1.25, pulse: true }, bug: { x: 22, y: 24, scale: 1.1 } }, beams: [{ from: 'edge', to: 'bug', color: '#f59e0b' }] },
    { caption: { tr: 'Final: equivalence partitioning test sayısını azaltır, boundary value analysis kalan testleri hatanın en sık saklandığı yere, > ve >= farkına nişanlar.', en: 'Final: equivalence partitioning cuts the number of tests, and boundary value analysis aims the remaining ones where bugs hide most often: the difference between > and >=.' }, positions: { low: { x: 18, y: 62, scale: 0.95 }, valid: { x: 50, y: 62, scale: 0.95 }, high: { x: 82, y: 62, scale: 0.95 }, edge: { x: 50, y: 24, scale: 1.15, pulse: true } }, beams: [{ from: 'edge', to: 'low', color: '#f59e0b' }, { from: 'edge', to: 'high', color: '#f59e0b' }] },
  ],
}

const boundaryStep = {
  type: 'step-animation',
  title: { tr: 'Bir Gereksinimden Sınır Değer Testlerine', en: 'From a Requirement to Boundary Value Tests' },
  steps: [
    { id: 1, icon: '📄', label: { tr: 'Girdiyi ve kuralı bul', en: 'Find the input and the rule' }, detail: { tr: 'Gereksinimi oku ve test edilecek girdiyi ayır: "yaş 18 ile 65 arası, ikisi dahil". "Dahil" kelimesi sınırın hangi tarafta olduğunu belirler; belirsizse önce sor.', en: 'Read the requirement and isolate the input under test: "age between 18 and 65, both inclusive". The word "inclusive" decides which side the boundary is on; if it is unclear, ask first.' } },
    { id: 2, icon: '🧺', label: { tr: 'Partition\'lara böl', en: 'Split into partitions' }, detail: { tr: 'Aynı davranışı bekleyen değerleri grupla: geçersiz (< 18), geçerli (18–65), geçersiz (> 65). Sayı olmayan girdi ya da boş alan gibi geçersiz partition\'ları da unutma.', en: 'Group the values expected to behave the same: invalid (< 18), valid (18–65), invalid (> 65). Do not forget invalid partitions such as non-numeric input or an empty field.' } },
    { id: 3, icon: '🎲', label: { tr: 'Her partition\'dan bir temsilci', en: 'One representative per partition' }, detail: { tr: 'Equivalence partitioning varsayımı: aynı partition\'daki bir değer çalışıyorsa hepsi çalışır. 10, 30 ve 70 üç partition\'ı da kapsar.', en: 'The equivalence partitioning assumption: if one value in a partition works, they all do. 10, 30 and 70 cover all three partitions.' } },
    { id: 4, icon: '📏', label: { tr: 'Sınırları ve komşularını seç', en: 'Pick the boundaries and their neighbours' }, detail: { tr: '2 değerli boundary value analysis: her sınır ve komşu partition\'daki en yakın değer → 17, 18, 65, 66. 3 değerli sürüm sınırın iki komşusunu da ekler → 17, 18, 19, 64, 65, 66.', en: '2-value boundary value analysis: each boundary and the closest value in the adjacent partition → 17, 18, 65, 66. The 3-value version adds both neighbours of each boundary → 17, 18, 19, 64, 65, 66.' } },
    { id: 5, icon: '✅', label: { tr: 'Beklenen sonucu yaz', en: 'Write the expected result' }, detail: { tr: 'Her değerin yanına beklenen sonuç yazılır (17 → red, 18 → kabul). Beklenen sonucu olmayan bir değer test değil, deneme olur.', en: 'Each value gets an expected result next to it (17 → reject, 18 → accept). A value without an expected result is an experiment, not a test.' } },
  ],
}

const boundaryOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-boundary-order-01',
  question: { tr: 'Bir sayısal alan için test tasarım adımlarını doğru sıraya diz.', en: 'Order the test design steps for a numeric field.' },
  items: [
    { id: '1', text: { tr: 'Gereksinimden girdiyi ve geçerli aralığı çıkar', en: 'Extract the input and the valid range from the requirement' }, order: 1 },
    { id: '2', text: { tr: 'Geçerli ve geçersiz partition\'ları belirle', en: 'Identify the valid and invalid partitions' }, order: 2 },
    { id: '3', text: { tr: 'Her partition\'dan bir temsilci değer seç', en: 'Pick one representative value per partition' }, order: 3 },
    { id: '4', text: { tr: 'Her sınırı ve komşu partition\'daki en yakın değeri ekle', en: 'Add each boundary and the closest value in the adjacent partition' }, order: 4 },
    { id: '5', text: { tr: 'Her değere beklenen sonucu yazıp testleri koş', en: 'Write the expected result for each value and run the tests' }, order: 5 },
  ],
  xpReward: 10,
}

const boundaryPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-boundary-value',
  id: 'wit-boundary-practice-01',
  title: { tr: 'Kendin Dene: 2 Değerli Sınır Değerleri Bul', en: 'Try It Yourself: Find the 2-Value Boundaries' },
  starterCode: {
    tr: `// Gereksinim: alan 18 ile 65 arası yaşı kabul eder (ikisi dahil).
// 2 değerli boundary value analysis ile dört değeri doldur:
// her sınır + komşu partition'daki en yakın değer.
const belowMin = 0;
const min = 0;
const max = 0;
const aboveMax = 0;`,
    en: `// Requirement: the field accepts ages 18 to 65 (both inclusive).
// Fill in the four values with 2-value boundary value analysis:
// each boundary + the closest value in the adjacent partition.
const belowMin = 0;
const min = 0;
const max = 0;
const aboveMax = 0;`,
  },
  solutionCode: {
    tr: `// Gereksinim: alan 18 ile 65 arası yaşı kabul eder (ikisi dahil).
// 2 değerli boundary value analysis ile dört değeri doldur:
// her sınır + komşu partition'daki en yakın değer.
const belowMin = 17;
const min = 18;
const max = 65;
const aboveMax = 66;`,
    en: `// Requirement: the field accepts ages 18 to 65 (both inclusive).
// Fill in the four values with 2-value boundary value analysis:
// each boundary + the closest value in the adjacent partition.
const belowMin = 17;
const min = 18;
const max = 65;
const aboveMax = 66;`,
  },
  hint: { tr: '"İkisi dahil" ifadesi 18 ve 65\'in geçerli partition\'da olduğunu söyler. Her sınırın hemen dışındaki tam sayı, komşu geçersiz partition\'ın en yakın değeridir.', en: '"Both inclusive" means 18 and 65 belong to the valid partition. The whole number just outside each boundary is the closest value of the neighbouring invalid partition.' },
  successMessage: { tr: 'Doğru! 17, 18, 65, 66: dört test, > ile >= karışıklığını iki uçta da yakalar.', en: 'Correct! 17, 18, 65, 66: four tests that catch a > versus >= mix-up at both ends.' },
}

// ── BUG RAPORU + SEVERITY/PRIORITY sekmelerinin film / animasyon / alıştırma sabitleri ──

const bugReportFilm = {
  type: 'video-scene',
  id: 'wit-bug-report-film',
  title: { tr: '🎬 Bug Raporu: "Ödeme Çalışmıyor" Neden Geri Döner?', en: '🎬 Bug Report: Why "Checkout Is Broken" Comes Back' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'tester', emoji: '🕵️', label: { tr: 'QA', en: 'QA' }, color: '#3b82f6' },
    { id: 'bad', emoji: '📝', label: { tr: '"Ödeme çalışmıyor"', en: '"Checkout is broken"' }, color: '#94a3b8' },
    { id: 'dev', emoji: '👩‍💻', label: { tr: 'Geliştirici', en: 'Developer' }, color: '#a855f7' },
    { id: 'back', emoji: '↩️', label: { tr: 'Cannot reproduce', en: 'Cannot reproduce' }, color: '#ef4444' },
    { id: 'good', emoji: '📋', label: { tr: 'BUG-1042 (tam rapor)', en: 'BUG-1042 (full report)' }, color: '#f59e0b' },
    { id: 'closed', emoji: '✅', label: { tr: 'Fixed → Closed', en: 'Fixed → Closed' }, color: '#22c55e' },
  ],
  scenes: [
    { caption: { tr: 'QA, ödeme sayfasında süresi geçmiş bir kuponun hâlâ indirim uyguladığını fark eder.', en: 'QA notices that an expired coupon still applies a discount on the checkout page.' }, code: { tr: 'WINTER25 → %25 indirim (süresi 31 Ocak\'ta doldu)', en: 'WINTER25 → 25% off (expired on 31 January)' }, positions: { tester: { x: 14, y: 40, scale: 1.15, pulse: true } } },
    { caption: { tr: 'Aceleyle tek satırlık bir rapor açılır: "Ödeme çalışmıyor". Adım yok, ortam yok, beklenen ve gerçekleşen sonuç yok.', en: 'A one-line report is filed in a hurry: "Checkout is broken". No steps, no environment, no expected and actual result.' }, code: { tr: 'Başlık: Ödeme çalışmıyor', en: 'Title: Checkout is broken' }, positions: { tester: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, bad: { x: 40, y: 24, scale: 1.15, pulse: true } }, beams: [{ from: 'tester', to: 'bad', color: '#94a3b8' }] },
    { caption: { tr: 'Geliştirici geçerli bir kuponla deneyip ödemenin çalıştığını görür. Bug "cannot reproduce" diye geri döner; iki gün kaybolur.', en: 'The developer tries with a valid coupon and sees checkout works. The bug comes back as "cannot reproduce"; two days are lost.' }, code: { tr: 'durum: Rejected — Cannot reproduce', en: 'status: Rejected — Cannot reproduce' }, positions: { bad: { x: 40, y: 24, scale: 1 }, dev: { x: 70, y: 24, scale: 1.1 }, back: { x: 70, y: 62, scale: 1.2, pulse: true } }, beams: [{ from: 'bad', to: 'dev', color: '#94a3b8' }, { from: 'dev', to: 'back', color: '#ef4444' }] },
    { caption: { tr: 'Rapor yeniden yazılır: net başlık, ortam ve build, ön koşul, numaralı adımlar, beklenen ve gerçekleşen sonuç, ekran görüntüsü ve log.', en: 'The report is rewritten: a clear title, environment and build, precondition, numbered steps, expected and actual result, a screenshot and the log.' }, code: { tr: 'Beklenen: kupon reddedilir · Gerçekleşen: %25 indirim', en: 'Expected: coupon rejected · Actual: 25% off' }, positions: { back: { x: 70, y: 62, opacity: 0.5, scale: 0.85 }, good: { x: 40, y: 62, scale: 1.2, pulse: true } }, beams: [{ from: 'tester', to: 'good', color: '#f59e0b' }] },
    { caption: { tr: 'Geliştirici adımları izleyip hatayı beş dakikada yeniden üretir: tarih kontrolü sepette yapılıyor, ödemede tekrar yapılmıyor.', en: 'The developer follows the steps and reproduces the bug in five minutes: the date check runs in the cart but is not repeated at checkout.' }, code: { tr: 'durum: Open → In Progress → Fixed', en: 'status: Open → In Progress → Fixed' }, positions: { good: { x: 40, y: 62, scale: 1 }, dev: { x: 70, y: 24, scale: 1.2, pulse: true } }, beams: [{ from: 'good', to: 'dev', color: '#f59e0b' }] },
    { caption: { tr: 'Final: QA düzeltmeyi raporun kendi adımlarıyla tekrar test eder ve bug kapanır. İyi bir rapor, hatayı bulan kişi orada olmasa da yeniden üretilebilen rapordur.', en: 'Final: QA re-tests the fix with the report\'s own steps and the bug is closed. A good report is one that can be reproduced even when the person who found the bug is not there.' }, code: { tr: 'Retest ✓ → Closed', en: 'Retest ✓ → Closed' }, positions: { dev: { x: 50, y: 24, opacity: 0.7, scale: 0.95 }, closed: { x: 82, y: 46, scale: 1.25, pulse: true }, tester: { x: 18, y: 46, scale: 1 } }, beams: [{ from: 'tester', to: 'closed', color: '#22c55e' }] },
  ],
}

const bugLifecycleStep = {
  type: 'step-animation',
  title: { tr: 'Bir Bug\'ın Yaşam Döngüsü', en: 'The Life Cycle of a Bug' },
  steps: [
    { id: 1, icon: '🆕', label: { tr: 'New', en: 'New' }, detail: { tr: 'QA raporu açar. Henüz kimse incelemedi; rapor tek başına anlaşılır olmalı, çünkü onu okuyan kişi hatayı görmedi.', en: 'QA files the report. Nobody has reviewed it yet; the report must stand on its own, because whoever reads it did not see the bug.' } },
    { id: 2, icon: '🧭', label: { tr: 'Triage → Open / Assigned', en: 'Triage → Open / Assigned' }, detail: { tr: 'Ekip raporu değerlendirir: gerçek bir bug mı, priority ne? Gerçekse bir geliştiriciye atanır. Değilse Rejected (bug değil, tekrar, tasarım böyle) ya da Deferred (sonraki sürüme) olur.', en: 'The team reviews the report: is it a real bug, what is the priority? If real, it is assigned to a developer. If not, it becomes Rejected (not a bug, duplicate, works as designed) or Deferred (to a later release).' } },
    { id: 3, icon: '🔧', label: { tr: 'In Progress → Fixed', en: 'In Progress → Fixed' }, detail: { tr: 'Geliştirici hatayı yeniden üretir ve düzeltir. "Fixed" düzeltmenin yazıldığını söyler, çalıştığını değil; bunu QA doğrular.', en: 'The developer reproduces and fixes the bug. "Fixed" says the fix was written, not that it works; QA confirms that.' } },
    { id: 4, icon: '🎯', label: { tr: 'Retest', en: 'Retest' }, detail: { tr: 'QA raporun kendi adımlarını yeni build\'de tekrar koşar. Ardından değişikliğin başka bir yeri bozmadığını regression ile kontrol eder.', en: 'QA reruns the report\'s own steps on the new build. Then regression checks that the change did not break anything else.' } },
    { id: 5, icon: '🔁', label: { tr: 'Closed ya da Reopened', en: 'Closed or Reopened' }, detail: { tr: 'Retest geçerse bug kapanır (Closed). Kalmışsa yeni bir bug açılmaz, aynı bug yeniden açılır (Reopened) ve geçmişi korunur. Kesin durum adları Jira gibi araçlarda ekipten ekibe değişir.', en: 'If the retest passes, the bug is closed. If it is still there, no new bug is filed; the same bug is reopened and its history is kept. Exact status names vary from team to team in tools such as Jira.' } },
  ],
}

const bugLifecycleOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-bug-lifecycle-order-01',
  question: { tr: 'Bir bug\'ın başarılı bir düzeltmeyle kapanana kadar geçtiği durumları doğru sıraya diz.', en: 'Order the states a bug goes through until it is closed after a successful fix.' },
  items: [
    { id: '1', text: { tr: 'New: QA raporu açar', en: 'New: QA files the report' }, order: 1 },
    { id: '2', text: { tr: 'Open / Assigned: triage sonrası geliştiriciye atanır', en: 'Open / Assigned: assigned to a developer after triage' }, order: 2 },
    { id: '3', text: { tr: 'In Progress: geliştirici yeniden üretir ve düzeltir', en: 'In Progress: the developer reproduces and fixes it' }, order: 3 },
    { id: '4', text: { tr: 'Fixed: düzeltme yeni build\'e girer', en: 'Fixed: the fix lands in a new build' }, order: 4 },
    { id: '5', text: { tr: 'Retest: QA raporun adımlarını tekrar koşar', en: 'Retest: QA reruns the report\'s steps' }, order: 5 },
    { id: '6', text: { tr: 'Closed: retest geçti, bug kapanır', en: 'Closed: the retest passed, the bug is closed' }, order: 6 },
  ],
  xpReward: 10,
}

const bugLifecyclePractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-bug-report',
  id: 'wit-bug-lifecycle-practice-01',
  title: { tr: 'Kendin Dene: Bug Hangi Duruma Geçer?', en: 'Try It Yourself: Which State Does the Bug Move To?' },
  starterCode: {
    tr: `// BUG-1042 "Fixed" durumunda, yeni build test ortamına geldi.
// Kullanılabilecek durumlar: New, Open, In Progress, Fixed, Reopened, Closed, Rejected
// Senaryo A: retest'te kupon artık reddediliyor.
// Senaryo B: retest'te kupon hâlâ %25 indirim uyguluyor.
const scenarioA = "?";
const scenarioB = "?";`,
    en: `// BUG-1042 is "Fixed" and a new build has reached the test environment.
// Available states: New, Open, In Progress, Fixed, Reopened, Closed, Rejected
// Scenario A: on retest the coupon is now rejected.
// Scenario B: on retest the coupon still applies 25% off.
const scenarioA = "?";
const scenarioB = "?";`,
  },
  solutionCode: {
    tr: `// BUG-1042 "Fixed" durumunda, yeni build test ortamına geldi.
// Kullanılabilecek durumlar: New, Open, In Progress, Fixed, Reopened, Closed, Rejected
// Senaryo A: retest'te kupon artık reddediliyor.
// Senaryo B: retest'te kupon hâlâ %25 indirim uyguluyor.
const scenarioA = "Closed";
const scenarioB = "Reopened";`,
    en: `// BUG-1042 is "Fixed" and a new build has reached the test environment.
// Available states: New, Open, In Progress, Fixed, Reopened, Closed, Rejected
// Scenario A: on retest the coupon is now rejected.
// Scenario B: on retest the coupon still applies 25% off.
const scenarioA = "Closed";
const scenarioB = "Reopened";`,
  },
  hint: { tr: 'Senaryo B\'de yeni bir rapor açmak, hatanın geçmişini ve ilk düzeltme denemesini kaybettirir. Aynı kaydın üzerinde kalan durum hangisi?', en: 'In scenario B, filing a new report would lose the bug\'s history and the first fix attempt. Which state keeps you on the same record?' },
  successMessage: { tr: 'Doğru! Geçen retest bug\'ı kapatır; kalan hata aynı bug\'ı yeniden açar, böylece ilk düzeltmenin neden yetmediği kayıtta kalır.', en: 'Correct! A passing retest closes the bug; a remaining failure reopens the same bug, so the record shows why the first fix was not enough.' },
}

const severityFilm = {
  type: 'video-scene',
  id: 'wit-severity-priority-film',
  title: { tr: '🎬 Severity ve Priority: Hangisi Önce Düzeltilir?', en: '🎬 Severity and Priority: Which One Gets Fixed First?' },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'crash', emoji: '💥', label: { tr: 'BUG-1: yıllık rapor çöküyor', en: 'BUG-1: yearly report crashes' }, color: '#ef4444' },
    { id: 'typo', emoji: '🔤', label: { tr: 'BUG-2: ana sayfada marka adı yanlış', en: 'BUG-2: brand name misspelled on home page' }, color: '#f59e0b' },
    { id: 'qa', emoji: '🕵️', label: { tr: 'QA: severity', en: 'QA: severity' }, color: '#3b82f6' },
    { id: 'po', emoji: '📅', label: { tr: 'Product owner: priority', en: 'Product owner: priority' }, color: '#a855f7' },
    { id: 'queue', emoji: '📋', label: { tr: 'Düzeltme sırası', en: 'Fix order' }, color: '#22c55e' },
  ],
  scenes: [
    { caption: { tr: 'Aynı gün iki bug gelir. BUG-1: yıllık muhasebe raporu çöküyor. BUG-2: ana sayfada marka adı yanlış yazılmış.', en: 'Two bugs arrive on the same day. BUG-1: the yearly accounting report crashes. BUG-2: the brand name is misspelled on the home page.' }, positions: { crash: { x: 22, y: 30, scale: 1.15, pulse: true }, typo: { x: 22, y: 66, scale: 1.15, pulse: true } } },
    { caption: { tr: 'QA severity\'yi belirler, yani hatanın sisteme etkisini: BUG-1 Critical (özellik tamamen kullanılamıyor), BUG-2 Trivial (yalnızca görsel).', en: 'QA sets the severity, the bug\'s impact on the system: BUG-1 Critical (the feature is completely unusable), BUG-2 Trivial (cosmetic only).' }, code: { tr: 'BUG-1: Critical · BUG-2: Trivial', en: 'BUG-1: Critical · BUG-2: Trivial' }, positions: { crash: { x: 22, y: 30, scale: 1.05 }, typo: { x: 22, y: 66, scale: 0.95 }, qa: { x: 52, y: 46, scale: 1.2, pulse: true } }, beams: [{ from: 'qa', to: 'crash', color: '#3b82f6' }, { from: 'qa', to: 'typo', color: '#3b82f6' }] },
    { caption: { tr: 'Product owner iş bağlamını ekler: yıllık rapor 11 ay sonra, iki iç kullanıcı tarafından kullanılacak. Reklam kampanyası ise yarın sabah başlıyor.', en: 'The product owner adds the business context: the yearly report will be used by two internal users in 11 months. The ad campaign starts tomorrow morning.' }, code: { tr: 'kampanya: yarın 09:00', en: 'campaign: tomorrow 09:00' }, positions: { qa: { x: 52, y: 46, opacity: 0.6, scale: 0.9 }, po: { x: 78, y: 46, scale: 1.2, pulse: true } } },
    { caption: { tr: 'Priority düzeltme sırasıdır: BUG-2 P1 (kampanyadan önce), BUG-1 P3 (sonraki sprint). Severity ile priority burada ters yönde.', en: 'Priority is the fix order: BUG-2 P1 (before the campaign), BUG-1 P3 (next sprint). Severity and priority point in opposite directions here.' }, code: { tr: 'BUG-2: P1 · BUG-1: P3', en: 'BUG-2: P1 · BUG-1: P3' }, positions: { po: { x: 78, y: 46, scale: 1.05 }, typo: { x: 22, y: 66, scale: 1.2, pulse: true }, crash: { x: 22, y: 30, scale: 0.95 } }, beams: [{ from: 'po', to: 'typo', color: '#a855f7' }, { from: 'po', to: 'crash', color: '#94a3b8' }] },
    { caption: { tr: 'Sıralama önce priority\'ye, eşitlikte severity\'ye göre yapılır. Marka adı bu akşam düzeltilir, rapor çökmesi planlanır.', en: 'Bugs are sorted by priority first, severity as the tie-breaker. The brand name is fixed tonight, the report crash is scheduled.' }, code: { tr: '1) BUG-2  2) BUG-1', en: '1) BUG-2  2) BUG-1' }, positions: { queue: { x: 52, y: 46, scale: 1.25, pulse: true }, typo: { x: 22, y: 66, scale: 1 }, crash: { x: 22, y: 30, scale: 1 } }, beams: [{ from: 'typo', to: 'queue', color: '#22c55e' }, { from: 'crash', to: 'queue', color: '#22c55e' }] },
    { caption: { tr: 'Final: severity "ne kadar kötü?", priority "ne kadar acil?" sorusunu cevaplar. Biri teknik etki, öbürü iş kararıdır; ikisini tek alana sıkıştıran ekip yanlış bug\'ı önce düzeltir.', en: 'Final: severity answers "how bad?", priority answers "how urgent?". One is technical impact, the other a business decision; a team that squeezes both into one field fixes the wrong bug first.' }, positions: { qa: { x: 30, y: 46, scale: 1.05 }, po: { x: 70, y: 46, scale: 1.05 }, queue: { x: 50, y: 78, scale: 1 } }, beams: [{ from: 'qa', to: 'queue', color: '#3b82f6' }, { from: 'po', to: 'queue', color: '#a855f7' }] },
  ],
}

const severityStep = {
  type: 'step-animation',
  title: { tr: 'Triage Toplantısında Bir Bug', en: 'A Bug in a Triage Meeting' },
  steps: [
    { id: 1, icon: '🕵️', label: { tr: 'QA severity önerir', en: 'QA proposes the severity' }, detail: { tr: 'Raporu açan QA, hatanın teknik etkisini yazar: sistem çöküyor mu, veri bozuluyor mu, bir geçici çözüm (workaround) var mı?', en: 'The QA who files the report states the technical impact: does the system crash, is data corrupted, is there a workaround?' } },
    { id: 2, icon: '📊', label: { tr: 'Etki ve kapsam', en: 'Impact and reach' }, detail: { tr: 'Kaç kullanıcı etkileniyor, hangi akışta, ne sıklıkla? Severity aynı kalsa da bu bilgi priority kararını değiştirir.', en: 'How many users are affected, in which flow, how often? Even if severity stays the same, this changes the priority decision.' } },
    { id: 3, icon: '📅', label: { tr: 'Product owner priority verir', en: 'The product owner sets the priority' }, detail: { tr: 'İş bağlamı eklenir: yaklaşan bir kampanya, bir müşteri sözleşmesi, yasal bir son tarih. Priority bu bilgiyle belirlenir.', en: 'Business context is added: an upcoming campaign, a customer contract, a legal deadline. Priority is set with this information.' } },
    { id: 4, icon: '📋', label: { tr: 'Sıraya girer', en: 'It joins the queue' }, detail: { tr: 'Backlog önce priority\'ye, eşitlikte severity\'ye göre sıralanır. P1 genellikle "şimdi", P3 "planlanır" demektir.', en: 'The backlog is sorted by priority first and severity as the tie-breaker. P1 usually means "now", P3 means "scheduled".' } },
    { id: 5, icon: '🔄', label: { tr: 'Koşullar değişince güncellenir', en: 'Updated when conditions change' }, detail: { tr: 'Severity genelde sabit kalır, çünkü hatanın etkisi değişmez. Priority ise değişir: yıllık rapor dönemi yaklaştığında BUG-1 P3\'ten P1\'e çıkar.', en: 'Severity usually stays fixed, because the bug\'s impact does not change. Priority does: as the yearly reporting period approaches, BUG-1 moves from P3 to P1.' } },
  ],
}

const severityOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'wit-severity-priority-order-01',
  question: { tr: 'Kampanya yarın başlıyor. Bu dört bug\'ı düzeltme sırasına diz (önce priority, eşitlikte severity).', en: 'The campaign starts tomorrow. Put these four bugs in fix order (priority first, severity as the tie-breaker).' },
  items: [
    { id: '1', text: { tr: 'Ödeme herkes için çöküyor — Critical / P1', en: 'Checkout crashes for everyone — Critical / P1' }, order: 1 },
    { id: '2', text: { tr: 'Ana sayfada marka adı yanlış — Trivial / P1', en: 'Brand name misspelled on the home page — Trivial / P1' }, order: 2 },
    { id: '3', text: { tr: 'Sipariş geçmişi filtresi yanlış sonuç veriyor — Major / P2', en: 'Order history filter returns wrong results — Major / P2' }, order: 3 },
    { id: '4', text: { tr: 'Yıllık muhasebe raporu çöküyor — Critical / P3', en: 'Yearly accounting report crashes — Critical / P3' }, order: 4 },
  ],
  xpReward: 10,
}

const severityPractice = {
  type: 'code-playground',
  relatedTopicId: 'wit-severity-priority',
  id: 'wit-severity-priority-practice-01',
  title: { tr: 'Kendin Dene: Daha Ağır Olan mı, Önce Düzeltilen mi?', en: 'Try It Yourself: The More Severe One or the First to Fix?' },
  starterCode: {
    tr: `// BUG-1: yıllık muhasebe raporu çöküyor; 11 ay sonra 2 iç kullanıcı kullanacak.
// BUG-2: ana sayfada marka adı yanlış; reklam kampanyası yarın sabah başlıyor.
// Her soruya bug id'si ile cevap ver: "BUG-1" ya da "BUG-2"
const higherSeverity = "?";
const fixFirst = "?";`,
    en: `// BUG-1: the yearly accounting report crashes; 2 internal users will use it in 11 months.
// BUG-2: the brand name is misspelled on the home page; the ad campaign starts tomorrow morning.
// Answer each question with a bug id: "BUG-1" or "BUG-2"
const higherSeverity = "?";
const fixFirst = "?";`,
  },
  solutionCode: {
    tr: `// BUG-1: yıllık muhasebe raporu çöküyor; 11 ay sonra 2 iç kullanıcı kullanacak.
// BUG-2: ana sayfada marka adı yanlış; reklam kampanyası yarın sabah başlıyor.
// Her soruya bug id'si ile cevap ver: "BUG-1" ya da "BUG-2"
const higherSeverity = "BUG-1";
const fixFirst = "BUG-2";`,
    en: `// BUG-1: the yearly accounting report crashes; 2 internal users will use it in 11 months.
// BUG-2: the brand name is misspelled on the home page; the ad campaign starts tomorrow morning.
// Answer each question with a bug id: "BUG-1" or "BUG-2"
const higherSeverity = "BUG-1";
const fixFirst = "BUG-2";`,
  },
  hint: { tr: 'İki soru farklı şeyi ölçüyor: biri hatanın sisteme verdiği zararı, öbürü iş takvimini. Çöken bir özellik ile yanlış bir harfi karşılaştır, sonra yarın sabahı düşün.', en: 'The two questions measure different things: one the damage to the system, the other the business calendar. Compare a crashing feature with a wrong letter, then think about tomorrow morning.' },
  successMessage: { tr: 'Doğru! BUG-1 daha ağırdır (Critical), ama önce BUG-2 düzeltilir (P1). Severity ve priority aynı yönü göstermek zorunda değildir.', en: 'Correct! BUG-1 is more severe (Critical), but BUG-2 is fixed first (P1). Severity and priority do not have to point the same way.' },
}

const sections = [
  // ── 0. INTRO & WHY ──────────────────────────────────────────────────────────
  {
    title: { tr: '🎯 Giriş & Yazılım Testinin Önemi', en: '🎯 Intro & Why Testing Matters' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🛡️',
        content: {
          tr: "Yazılım testi, bir köprünün trafiğe açılmadan önce statik ve dinamik yük altında her bağlantı noktasının ayrı ayrı test edilmesine benzer — her parça tek başına sağlamsa da sistemin bütünü farklı davranabilir. Peki Java'da JUnit ile her metodu ayrı ayrı test ediyorken neden farklı katmanları birleştirip entegrasyon veya E2E testi yapmak gerekir? Çünkü birim testleri hiçbir zaman gerçek kullanıcının tarayıcısını, ağ gecikmesini veya bir servisin güncellenmesiyle bozulan sözleşmeyi görmez. QA açısından en kritik gerçek: test etmeden canlıya çıkılan her özellik, sessizce yanlış çalışan ve ancak müşteri şikâyetiyle fark edilen bir zaman bombası haline gelir — Knight Capital'in 45 dakikada 440 milyon dolar kaybetmesi bunun en somut kanıtıdır.",
          en: "Software testing is like stress-testing every joint of a bridge under static and dynamic load before it opens to traffic — even if each part passes alone, the integrated system can behave differently. You already have JUnit for every method in Java, so why do you also need integration or E2E tests? Because unit tests never see the real browser, network latency, or a contract broken by a third-party service update. The most critical QA truth: every untested feature that reaches production is a silent time bomb only discovered through a customer complaint — Knight Capital losing $440 million in 45 minutes is the most concrete proof of that."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Testi Nedir?', en: 'What is Software Testing?' }
      },
      {
        type: 'text',
        content: {
          tr: 'Yazılım testi; bir yazılım uygulamasının kalitesini ölçmek, hataları (bug) tespit etmek ve yazılımın iş gereksinimlerine uygun olduğunu doğrulamak amacıyla yürütülen sistematik bir süreçtir. Sadece kod yazıldıktan sonra yapılan bir aktivite değil, yazılım geliştirme yaşam döngüsünün (SDLC) her aşamasında yer alan kritik bir disiplindir.',
          en: 'Software testing is a systematic process conducted to measure the quality of a software application, identify defects (bugs), and verify that it meets business requirements. It is not just an activity performed after coding, but a critical discipline integrated throughout the Software Development Life Cycle (SDLC).'
        }
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Testinin Amaçları Nelerdir?', en: 'What are the Objectives of Testing?' }
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            icon: '🐛',
            label: { tr: 'Hataları Bulmak', en: 'Finding Defects' },
            desc: { tr: 'Uygulama canlıya çıkmadan önce gizli hataları tespit edip düzeltilmesini sağlamak.', en: 'Detecting hidden issues and ensuring they are fixed before the application goes live.' }
          },
          {
            icon: '🤝',
            label: { tr: 'Güven Kazanmak', en: 'Gaining Confidence' },
            desc: { tr: 'Yazılımın kalitesi ve belirlenen gereksinimleri karşıladığı konusunda paydaşlara güven vermek.', en: 'Providing stakeholders with confidence in the quality and compliance of the software.' }
          },
          {
            icon: '🛑',
            label: { tr: 'Hataları Önlemek', en: 'Preventing Defects' },
            desc: { tr: 'Gereksinimler analiz edilirken mantık hatalarını erken fark edip kodlama aşamasında hata yapılmasını önlemek.', en: 'Identifying logic flaws early during requirement analysis to prevent bugs from being coded.' }
          },
          {
            icon: '📊',
            label: { tr: 'Kalite Seviyesini Raporlamak', en: 'Reporting Quality Level' },
            desc: { tr: 'Yöneticilere ve müşterilere ürünün durumu hakkında objektif veri sunmak.', en: 'Providing managers and clients with objective data about the state of the product.' }
          }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Testi Olmasaydı Ne Olurdu? (Somut Felaket Örnekleri)', en: 'What If We Didn\'t Test? (Real-World Disasters)' }
      },
      {
        type: 'text',
        content: {
          tr: 'Tarih, yeterince test edilmeyen yazılımların şirketleri iflasa sürüklediği, milyonlarca dolarlık kayıplara ve hatta can kayıplarına yol açtığı somut örneklerle doludur:',
          en: 'History is full of concrete examples where insufficiently tested software drove companies to bankruptcy, caused millions of dollars in losses, or even resulted in loss of life:'
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Olay', en: 'Event' },
          { tr: 'Hatanın Nedeni', en: 'Root Cause' },
          { tr: 'Sonuç & Zarar', en: 'Impact & Cost' }
        ],
        rows: [
          [
            { tr: 'Knight Capital Group (2012)', en: 'Knight Capital Group (2012)' },
            { tr: 'Yeni kod canlıya alınırken eski sistemdeki bir bayrağın (flag) yanlış yorumlanması ve regression testlerinin eksikliği.', en: 'An unused configuration flag was re-enabled in a deployment without adequate regression testing.' },
            { tr: 'Sistem 45 dakikada milyonlarca hatalı işlem yaptı; şirket 440 Milyon Dolar zarar ederek iflas etti.', en: 'The system made millions of unintended trades in 45 minutes; the firm lost $440 Million and collapsed.' }
          ],
          [
            { tr: 'Ariane 5 Roketi (1996)', en: 'Ariane 5 Flight 501 (1996)' },
            { tr: '64-bitlik kayan noktalı (double) bir sayının 16-bitlik tam sayıya (integer) dönüştürülmesi sırasında oluşan taşma (overflow) hatası. Entegrasyon testi yapılmadı.', en: 'A 64-bit floating-point value was cast to a 16-bit signed integer, causing a data overflow. Missing integration testing.' },
            { tr: 'Roket kalkıştan 40 saniye sonra patladı. Kayıp: 370 Milyon Dolar.', en: 'The launcher self-destructed 40 seconds after launch. Cost: $370 Million.' }
          ],
          [
            { tr: 'Therac-25 Cihazı (1985)', en: 'Therac-25 Radiation Machine (1985)' },
            { tr: 'Yazılımdaki eşzamanlılık (race condition) hatası nedeniyle dozaj hesaplamasının yanlış yapılması. Yetersiz sistem testi.', en: 'A race condition in the software caused incorrect dosage calculations. Lack of end-to-end system testing.' },
            { tr: 'Hastalara aşırı dozda radyasyon verildi; 3 kişi hayatını kaybetti, birçok kişi ağır yaralandı.', en: 'Patients received massive radiation overdoses; 3 deaths and multiple severe injuries.' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Firmalara Faydası Nedir? (ROI - Yatırım Getirisi)', en: 'What is the Business Benefit? (ROI - Return on Investment)' }
      },
      {
        type: 'text',
        content: {
          tr: "Bir hatayı kod yazılırken bulmanın maliyeti 1 birim ise, test aşamasında bulmak 10 birim, canlıya (üretime) çıktıktan sonra bulup düzeltmek 100 birimdir. Erken test etmek şirketlere doğrudan milyonlarca lira tasarruf sağlar, marka itibarını korur ve müşteri memnuniyetini en üst düzeyde tutar.",
          en: "If finding a bug during coding costs 1 unit, finding it during testing costs 10 units, and fixing it in production costs 100 units. Early testing saves companies millions of dollars, protects brand reputation, and keeps customers satisfied."
        }
      },
      {
        type: 'visual',
        variant: 'boxes',
        title: { tr: 'Hata Bulma Maliyetinin SDLC Aşamalarına Göre Artışı', en: 'Cost of Finding a Bug Across SDLC Phases' },
        items: [
          { icon: '📝', label: { tr: 'Gereksinimler', en: 'Requirements' }, desc: { tr: '1x Maliyet', en: '1x Cost' } },
          { arrow: true },
          { icon: '💻', label: { tr: 'Kodlama / Geliştirme', en: 'Development' }, desc: { tr: '5x Maliyet', en: '5x Cost' } },
          { arrow: true },
          { icon: '🧪', label: { tr: 'QA / Test Aşaması', en: 'QA / Testing' }, desc: { tr: '15x Maliyet', en: '15x Cost' } },
          { arrow: true },
          { icon: '🚀', label: { tr: 'Üretim / Canlı', en: 'Production' }, desc: { tr: '100x+ Maliyet', en: '100x+ Cost' }, highlight: true }
        ],
        note: {
          tr: 'Hata ne kadar geç bulunursa, mimari değişiklik, yeniden kodlama, veritabanı temizleme ve müşteri kaybı gibi faktörlerden dolayı düzeltme maliyeti katlanarak artar.',
          en: 'The later a bug is caught, the cost of correction increases exponentially due to redesign, recoding, data cleanup, and customer attrition.'
        }
      },
      bugCostSdlcFilm,
      bugCostStep,
      bugCostPractice,
      {
        type: 'heading',
        text: { tr: 'QA Mühendisi Nasıl Olunur?', en: 'How Do You Become a QA Engineer?' }
      },
      {
        type: 'simple-box',
        emoji: '🕵️',
        content: {
          tr: "QA mühendisi olmak, bina denetçisi olmaya benzer — mimar (geliştirici) değil. Mimar, doğru olduğuna inandığı bir plana göre tasarlar ve inşa eder; denetçinin TÜM işi, planın bir yerde başarısız olduğunu VARSAYIP o yeri bulmaktır. Bir geliştirici kod yazarken \"bu çalışıyor mu?\" diye sorar — kendi mantığını kontrol eder. QA mühendisi ise \"bu HANGİ koşullarda çalışmıyor?\" diye sorar — kendi mantığına karşı aktif olarak çalışır. Bu, aynı becerinin zayıf bir versiyonu değil, gerçekten farklı bir zihinsel alışkanlıktır.\n\nDüşündürücü soru: geliştiriciler zaten kendi kodlarını test ediyorken (unit test yazıyorken), neden ayrı bir QA rolüne ihtiyaç var? Çünkü bir kişinin kendi varsayımlarındaki köşe durumu (edge case) yine kendi kör noktasıdır — kodu yazan kişi, o kodun NEREDE yanlış gideceğini genelde göremez, çünkü zaten \"doğru\" düşündüğü şekilde yazmıştır.\n\nKarşılaştır: bir geliştirici \"kullanıcı doğru e-posta girerse ne olur?\" sorusuyla ilerler; bir test mühendisi aynı forma \"boş bırakırsam, 300 karakter yapıştırırsam, emoji girersem, aynı anda iki kere gönder'e basarsam ne olur?\" diye yaklaşır. İkisi de mühendislik ama farklı bir hipotez kurma biçimi.\n\nQA açısından somut örnek: Knight Capital'in 45 dakikada 440 milyon dolar kaybettiği olayda kod \"çalışıyordu\" — geliştiricinin sorduğu soruya doğru cevap veriyordu. Kayıp, kimsenin \"eski bir bayrak yanlışlıkla yeniden açılırsa ne olur?\" sorusunu sormamış olmasından geldi. Bu soruyu sormak, tam olarak QA'in işidir.",
          en: "Becoming a QA engineer is like becoming a building inspector rather than the architect. The architect (developer) designs and builds according to a plan they believe is correct; the inspector's entire job is to ASSUME the plan has failed somewhere and go find where. A developer writing code asks \"does this work?\" — checking their own reasoning. A QA engineer asks \"under which conditions does this NOT work?\" — actively working against their own reasoning. That is not a weaker version of the same skill; it is a genuinely different mental habit.\n\nA question worth pausing on: developers already test their own code with unit tests, so why does a separate QA role exist at all? Because a person's own blind spot around edge cases stays their own blind spot — the person who wrote the code usually cannot see where it will break, precisely because they wrote it believing it was correct.\n\nCompare: a developer moves forward with \"what happens if the user enters a valid email?\" A test engineer approaches the same form with \"what if I leave it empty, paste 300 characters, type an emoji, or click submit twice at once?\" Both are engineering, just a different way of forming a hypothesis.\n\nThe concrete QA stakes: in the incident where Knight Capital lost $440 million in 45 minutes, the code \"worked\" — it correctly answered the question the developer had asked. The loss came from nobody asking \"what happens if an old flag gets accidentally re-enabled?\" Asking exactly that question is the job of QA."
        }
      },
      {
        type: 'text',
        content: {
          tr: "Java'da sertifikalı bir öğrenme yolun vardır: Syntax → OOP → Collections → Generics → Concurrency; her katman bir öncekine oturur, atlarsan üstündeki anlamsızlaşır. Test otomasyonunda da aynı hiyerarşi geçerlidir: **Temel Test Kavramları** (bu sayfadaki QA/QC farkı, test türleri, SDLC) → **Programlama Dili** (Java veya Python/TypeScript) → **Test Framework'ü** (pytest, JUnit gibi) → **Otomasyon Aracı** (Selenium veya Playwright) → **CI/CD Entegrasyonu** (Jenkins, GitHub Actions). Bu sırayı atlayıp doğrudan \"Selenium öğreneyim\" diyen biri, birkaç hafta sonra locator yazmayı değil, Java'nın kendisini öğrenmesi gerektiğini keşfeder.\n\nManuel testten otomasyona geçiş bir sıfırlama değil, bir üst katman eklemektir: manuel test sırasında geliştirdiğin \"bu senaryo neyi kırar?\" sezgisi, otomasyonda HANGİ testin yazılmaya değer olduğuna karar verirken doğrudan işine yarar — bu sezgiyi olmayan biri, teknik olarak çalışan ama hiçbir gerçek riski yakalamayan testler yazar.\n\nİlk işe girerken beklenen seviye genelde şudur: temel bir programlama dili bilgisi, bir otomasyon aracıyla basit bir test senaryosu yazabilme, SQL ile veri doğrulayabilme ve bir bug'ı net biçimde raporlayabilme. Uzmanlık (framework mimarisi kurmak, CI pipeline'ı yönetmek) işe girdikten SONRA, gerçek bir kod tabanı üzerinde gelişir — bunu öğrenmeden işe giremeyeceğini düşünmek yaygın ama yanlış bir varsayımdır.",
          en: "In Java you have a certified learning path: Syntax → OOP → Collections → Generics → Concurrency; each layer builds on the last, and skipping one makes the next meaningless. The same hierarchy applies to test automation: **Basic Testing Concepts** (the QA vs QC distinction, testing types, SDLC covered on this page) → **Programming Language** (Java or Python/TypeScript) → **Test Framework** (pytest, JUnit) → **Automation Tool** (Selenium or Playwright) → **CI/CD Integration** (Jenkins, GitHub Actions). Someone who skips this order and jumps straight to \"let me learn Selenium\" usually discovers a few weeks in that what they actually need to learn is Java itself, not locators.\n\nMoving from manual testing to automation is not a reset, it is adding a layer on top: the \"what breaks this scenario?\" instinct you build during manual testing directly feeds into deciding WHICH tests are worth automating — someone without that instinct writes tests that technically pass but catch no real risk.\n\nThe level expected at a first job is usually this: basic programming language knowledge, the ability to write a simple test scenario with an automation tool, validating data with SQL, and reporting a bug clearly. Expertise — building framework architecture, running a CI pipeline — develops AFTER you're hired, on a real codebase. Assuming you can't get hired without already knowing that is a common but wrong assumption."
        }
      },
      {
        // Kilitsiz Sık Sorulan Sorular bloğu (SEO Faz 3 §4 B2). %60 quiz
        // kilidinin ARKASINDA DEĞİL; sayfa içi FAQPage şemasının TEK kaynağıdır.
        type: 'faq',
        items: [
          {
            q: { tr: 'Yazılım testi nedir?', en: 'What is software testing?' },
            a: {
              tr: 'Yazılım testi, bir uygulamanın beklendiği gibi çalışıp çalışmadığını, gerçek kullanıcıya ulaşmadan önce sistematik olarak kontrol etme sürecidir. Manuel test insan gözlemiyle yapılırken, otomasyon testi kodla tekrarlanır.',
              en: 'Software testing is the process of systematically checking whether an application works as expected before it reaches real users. Manual testing relies on human observation, while automation testing repeats the same checks through code.',
            },
          },
          {
            q: { tr: 'QA mühendisi nasıl olunur?', en: 'How do you become a QA engineer?' },
            a: {
              tr: 'Sırayla ilerle: önce temel test kavramları (QA/QC farkı, test türleri), sonra bir programlama dili (Java veya Python/TypeScript), sonra bir test framework\'ü, sonra bir otomasyon aracı (Selenium/Playwright), en son CI/CD entegrasyonu. Manuel test deneyimi bir dezavantaj değil — "bu senaryo neyi kırar?" sezgisi otomasyonda hangi testin yazılmaya değer olduğuna karar vermeni sağlar.',
              en: 'Progress in order: first basic testing concepts (QA vs QC, testing types), then a programming language (Java or Python/TypeScript), then a test framework, then an automation tool (Selenium/Playwright), and CI/CD integration last. Manual testing experience is not a disadvantage — the "what breaks this scenario?" instinct is exactly what helps you decide which tests are worth automating.',
            },
          },
          {
            q: { tr: 'Test türleri nelerdir?', en: 'What are the types of testing?' },
            a: {
              tr: 'En temel ayrım manuel test ile otomasyon testidir. Kapsam açısından ise birim (unit), entegrasyon (integration), sistem (system) ve kabul (acceptance) testi olarak katmanlara ayrılır; her katman farklı bir hata sınıfını yakalamayı hedefler.',
              en: 'The most basic split is manual testing vs. automation testing. By scope, testing is layered into unit, integration, system and acceptance testing; each layer targets catching a different class of defect.',
            },
          },
          {
            q: { tr: 'QA ile QC arasındaki fark nedir?', en: 'What is the difference between QA and QC?' },
            a: {
              tr: 'QA (Kalite Güvencesi), hataların baştan oluşmasını önleyen SÜRECE odaklanır; QC (Kalite Kontrol) ise zaten üretilmiş ÜRÜNÜ test ederek hataları bulur. QA proaktif, QC reaktiftir.',
              en: 'QA (Quality Assurance) focuses on the PROCESS that prevents defects from happening in the first place; QC (Quality Control) tests the already-built PRODUCT to find defects. QA is proactive, QC is reactive.',
            },
          },
          {
            q: { tr: 'SDET nedir?', en: 'What is an SDET?' },
            a: {
              tr: 'SDET (Software Development Engineer in Test), test otomasyon kodu yazan, framework kuran ve geliştirme ekibiyle aynı mühendislik standartlarına tabi olan bir roldür — klasik manuel test uzmanından farklı olarak güçlü kodlama becerisi gerektirir.',
              en: 'An SDET (Software Development Engineer in Test) writes test automation code, builds frameworks, and is held to the same engineering standards as the development team — unlike a classic manual tester, it requires strong coding skills.',
            },
          },
          {
            q: { tr: 'Yazılım testi öğrenmek ne kadar sürer?', en: 'How long does it take to learn software testing?' },
            a: {
              tr: 'Temel kavramları (test türleri, ISTQB terminolojisi, QA/QC farkı) birkaç günde öğrenebilirsin. Otomasyon araçlarıyla (Selenium/Playwright) pratik yapıp mülakat seviyesine gelmek genelde birkaç ay sürer.',
              en: 'You can learn the basic concepts (types of testing, ISTQB terminology, QA vs QC) in a few days. Practicing with automation tools (Selenium/Playwright) to reach interview-ready level usually takes a few months.',
            },
          },
        ],
      },
      {
        type: 'quiz',
        question: {
          tr: 'Yazılım testinin en önemli finansal gerekçesi aşağıdakilerden hangisidir?',
          en: 'What is the primary financial justification for software testing?'
        },
        options: [
          { id: 'a', text: { tr: 'Test uzmanlarının geliştiricilerden daha az maaş alması.', en: 'Testers earn lower salaries than developers.' } },
          { id: 'b', text: { tr: 'Hataları erken bulmanın düzeltme maliyetini katlanarak düşürmesi.', en: 'Finding defects early reduces the cost of correction exponentially.' } },
          { id: 'c', text: { tr: 'Müşterilerin hatasız yazılımlara daha çok para ödemesi.', en: 'Customers pay more money for bug-free software.' } },
          { id: 'd', text: { tr: 'Test araçlarının tamamen ücretsiz olması.', en: 'Testing tools are completely free of charge.' } }
        ],
        correct: 'b',
        explanation: {
          tr: 'Yazılım geliştirme yaşam döngüsünde (SDLC) hataları analiz veya geliştirme aşamasında bulup çözmek, canlı ortamda (production) bulmaktan kat kat daha ucuzdur.',
          en: 'Catching and resolving bugs during requirements or development is orders of magnitude cheaper than resolving them in production.'
        }
      ,
        retryQuestion: {
      "question": {
            "tr": "Yazılım geliştirme sürecinde 'Shift-Left' (Sola Kaydırma) yaklaşımının temel amacı nedir?",
            "en": "What is the core objective of the 'Shift-Left' approach in the software development process?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Testleri sadece geliştirme süreci bittikten sonra yapmak.",
                        "en": "Performing tests only after the development process is finished."
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Test faaliyetlerini erken aşamalara çekerek hata maliyetini azaltmak.",
                        "en": "Reducing defect costs by initiating testing activities in earlier stages."
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Yazılımı kullanıcıya daha hızlı teslim etmek için dokümantasyonu azaltmak.",
                        "en": "Reducing documentation to deliver software faster to the user."
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Tüm testleri otomatik araçlarla tamamen ücretsiz bir şekilde gerçekleştirmek.",
                        "en": "Executing all tests completely for free using automated tools."
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Shift-Left yaklaşımı, testin yazılım geliştirme sürecinin en başından itibaren dahil edilmesini ve hataların henüz kodlanmadan veya erken aşamalarda tespit edilerek düzeltilmesini amaçlar; bu da maliyet tasarrufu sağlar.",
            "en": "The Shift-Left approach emphasizes involving testing from the very beginning of the software development lifecycle to identify and resolve defects early, which significantly saves costs."
      }
}
}
    ]
  },

  // ── 1. ISTQB & FOUNDATIONS ──────────────────────────────────────────────────
  {
    title: { tr: '📖 ISTQB & Test Temelleri', en: '📖 ISTQB & Testing Core' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '📖',
        content: {
          tr: "ISTQB, yazılım testinin tıp sertifikasyon sistemine benzeyen bir akreditasyon çerçevesidir — bir anestezi uzmanının 'ilaç dozu hesabı' için izleyeceği protokol nasıl dünya genelinde aynıysa, ISTQB'nin 7 İlkesi de farklı ülkelerdeki ekiplerin aynı kavramsal dili konuşmasını sağlar. Peki neden Java'nın kendi test standardı (JUnit + TestNG) yetmez, ayrıca bir ISTQB çerçevesine ihtiyaç duyulur? Çünkü JUnit bir araç sözlüğüdür, ISTQB ise 'bu aracı ne zaman, neden, hangi risk analizine göre kullanırsın' sorusuna yanıt verir. QA açısından en kritik bağlam: mülakatlarda ve çok uluslu projelerde 'regression testi mi, smoke testi mi koşalım?' tartışması ISTQB terminolojisi olmadan ortak bir zemin bulamaz — sessiz bir anlaşmazlık olarak kalır ve hatalı canlıya çıkışa zemin hazırlar.",
          en: "ISTQB is an accreditation framework for software testing similar to the certification system in medicine — just as an anesthesiologist's dosage protocol is the same worldwide, ISTQB's 7 Principles ensure teams in different countries speak the same conceptual language. But if Java already gives you JUnit and TestNG, why do you need a separate ISTQB framework on top? Because JUnit is a vocabulary of tools; ISTQB answers when, why, and based on which risk analysis you use those tools. The most critical QA context: in interviews and multinational projects, debates like 'should we run regression or smoke tests?' cannot find common ground without ISTQB terminology — they stay silent disagreements that pave the way for defective production releases."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Testinin 7 Temel İlkesi', en: 'The 7 Principles of Software Testing' }
      },
      {
        type: 'text',
        content: {
          tr: 'ISTQB tarafından tanımlanan bu 7 kural, her test mühendisinin felsefesi olmalıdır:',
          en: 'These 7 principles defined by ISTQB should guide every test engineer\'s mindset:'
        }
      },
      {
        type: 'list',
        icon: '📌',
        items: [
          {
            label: { tr: '1. Test hataların varlığını gösterir, yokluğunu değil', en: '1. Testing shows the presence of defects, not their absence' },
            desc: { tr: 'Testler sistemde hata bulabilir ama sistemin %100 hatasız olduğunu kanıtlayamaz.', en: 'Testing can show that defects are present, but cannot prove that there are no remaining defects.' }
          },
          {
            label: { tr: '2. Eksiksiz (tüm olasılıkları) test etmek imkansızdır', en: '2. Exhaustive testing is impossible' },
            desc: { tr: 'Her kombinasyonu test etmek sonsuz zaman alır. Risk analizi ve önceliklendirme şarttır.', en: 'Testing everything (all combinations of inputs and preconditions) is not feasible. Risk analysis is required.' }
          },
          {
            label: { tr: '3. Erken test zaman ve para kazandırır', en: '3. Early testing saves time and money' },
            desc: { tr: 'Test faaliyetleri SDLC başlar başlamaz, henüz kod yazılmadan (doküman inceleme ile) başlamalıdır.', en: 'Testing should start as early as possible in the SDLC to find issues before they are coded.' }
          },
          {
            label: { tr: '4. Hatalar belirli alanlarda kümelenir', en: '4. Defects cluster together' },
            desc: { tr: 'Hataların %80\'i sistemin %20\'lik karmaşık modüllerinde bulunur (Pareto İlkesi).', en: 'A small number of modules usually contain most of the defects discovered (80/20 rule).' }
          },
          {
            label: { tr: '5. Tarım ilacı paradoksuna dikkat edin (Pesticide Paradox)', en: '5. Beware of the pesticide paradox' },
            desc: { tr: 'Aynı testleri defalarca koşarsanız yeni hatalar bulamazsınız. Test senaryoları sürekli güncellenmelidir.', en: 'If the same tests are repeated, they will eventually stop finding new defects. Tests must be revised.' }
          },
          {
            label: { tr: '6. Test bağlama bağımlıdır', en: '6. Testing is context dependent' },
            desc: { tr: 'Bir e-ticaret sitesiyle, bir kalp pili yazılımı veya nükleer santral kontrol yazılımı aynı yöntemlerle test edilemez.', en: 'Testing is done differently in different contexts (e.g., e-commerce app vs. safety-critical medical software).' }
          },
          {
            label: { tr: '7. Hata olmaması yanılgısı', en: '7. Absence-of-errors fallacy' },
            desc: { tr: 'Sıfır hatalı bir uygulama yapsanız bile, eğer kullanıcı ihtiyaçlarını karşılamıyorsa o sistem başarısızdır.', en: 'Finding and fixing defects does not help if the system is unusable and does not fulfill user needs.' }
          }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Statik Test vs Dinamik Test', en: 'Static Testing vs Dynamic Testing' }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Özellik', en: 'Feature' },
          { tr: 'Statik Test (Static Testing)', en: 'Static Testing' },
          { tr: 'Dinamik Test (Dynamic Testing)', en: 'Dynamic Testing' }
        ],
        rows: [
          [
            { tr: 'Kodun Çalıştırılması', en: 'Code Execution' },
            { tr: 'Kod veya doküman çalıştırılmaz.', en: 'Code is NOT executed.' },
            { tr: 'Kod çalıştırılarak test edilir.', en: 'Code IS executed.' }
          ],
          [
            { tr: 'Yapılan Aktivite', en: 'Activity' },
            { tr: 'Gereksinim analizi, kod inceleme (code review), tasarım kontrolü.', en: 'Requirements review, design check, code reviews.' },
            { tr: 'Fonksiyonel testler, performans testleri, otomasyon koşumları.', en: 'Functional testing, performance runs, UI/API automation.' }
          ],
          [
            { tr: 'Amaç', en: 'Goal' },
            { tr: 'Daha kodlama yapılmadan mantık hatalarını ve eksiklikleri bulmak.', en: 'To prevent bugs and logical flaws before coding begins.' },
            { tr: 'Uygulamanın çalışma anındaki hatalarını ve çökmelerini yakalamak.', en: 'To identify runtime failures, UI glitches, and API errors.' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Test Seviyeleri', en: 'Levels of Software Testing' }
      },
      {
        type: 'grid',
        cols: 4,
        items: [
          {
            icon: '📦',
            label: { tr: 'Birim Testi (Unit Testing)', en: 'Unit Testing' },
            desc: { tr: 'En küçük kod parçalarının (metotlar, sınıflar) genellikle yazılımcılar tarafından izole şekilde test edilmesidir. Java\'da JUnit ile yazılır.', en: 'Testing individual components (methods, classes) in isolation. Typically written by developers using JUnit/TestNG.' }
          },
          {
            icon: '⚙️',
            label: { tr: 'Entegrasyon (Integration)', en: 'Integration Testing' },
            desc: { tr: 'Farklı modüllerin birbirleriyle iletişiminin test edilmesidir. Örneğin, UI\'ın veritabanına veri yazması veya API\'ların birbiriyle konuşması.', en: 'Testing the interactions between integrated modules or systems, such as database or API connections.' }
          },
          {
            icon: '🖥️',
            label: { tr: 'Sistem Testi (System Testing)', en: 'System Testing' },
            desc: { tr: 'Uygulamanın uçtan uca (E2E), tüm özellikleri entegre edilmiş şekilde, gerçek kullanıcı senaryolarıyla fonksiyonel ve performans yönüyle test edilmesidir.', en: 'Testing the fully integrated software product end-to-end to verify it meets functional and non-functional specifications.' }
          },
          {
            icon: '🎓',
            label: { tr: 'Kabul Testi (Acceptance)', en: 'Acceptance Testing' },
            desc: { tr: 'Sistemin teslimata hazır olup olmadığını doğrulamak amacıyla son kullanıcılar (UAT) veya iş birimleri tarafından yapılan son test seviyesidir.', en: 'Determining whether the system satisfies its acceptance criteria and is ready for production deployment.' }
          }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Test Tipleri: Fonksiyonel vs Fonksiyonel Olmayan', en: 'Test Types: Functional vs Non-Functional' }
      },
      {
        type: 'text',
        content: {
          tr: 'Yazılım testleri, testin odağına göre iki ana gruba ayrılır. Fonksiyonel testler sistemin ne yaptığını (sayfa açılıyor mu, login olunuyor mu), fonksiyonel olmayan testler ise sistemin bu işi ne kadar iyi yaptığını (hızlı mı, güvenli mi, yük altında çöküyor mu) ölçer.',
          en: 'Tests are divided into two categories. Functional testing verifies *what* the system does (e.g. login, payment). Non-functional testing evaluates *how well* the system performs (speed, security, stability under heavy load).'
        }
      },
      pesticideParadoxFilm,
      istqbStep,
      istqbPractice,
      {
        type: 'quiz',
        question: {
          tr: 'Bir web sitesine 10.000 kullanıcının aynı anda girmesi durumunda sitenin yanıt verme hızını ölçen test türü aşağıdakilerden hangisine girer?',
          en: 'Which testing category evaluates a website\'s response time under 10,000 concurrent users?'
        },
        options: [
          { id: 'a', text: { tr: 'Fonksiyonel Test (Kullanıcı Giriş Testi)', en: 'Functional Testing (Login Flow)' } },
          { id: 'b', text: { tr: 'Birim Testi (Unit Testing)', en: 'Unit Testing' } },
          { id: 'c', text: { tr: 'Fonksiyonel Olmayan Test (Performans/Yük Testi)', en: 'Non-Functional Testing (Performance/Load Test)' } },
          { id: 'd', text: { tr: 'Kabul Testi (Acceptance Testing)', en: 'Acceptance Testing' } }
        ],
        correct: 'c',
        explanation: {
          tr: 'Sistemin yük, stres, yanıt süresi ve ölçeklenebilirlik gibi davranışlarını inceleyen testler, fonksiyonel olmayan testlerin (Non-Functional Testing) altındaki Performans Testleri alanına girer.',
          en: 'Evaluating system behavior under heavy load, stress, and response times falls under Performance Testing, which is a subcategory of Non-Functional Testing.'
        }
      ,
        retryQuestion: {
      "question": {
            "tr": "Bir e-ticaret sitesinin, indirim dönemlerinde artan trafiğe rağmen sistemin ne kadar kararlı çalıştığını belirlemek için yapılan test türü hangisidir?",
            "en": "Which type of testing is used to determine how stable an e-commerce site remains despite increased traffic during sales periods?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Birim Testi (Unit Testing)",
                        "en": "Unit Testing"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Uyumluluk Testi (Compatibility Testing)",
                        "en": "Compatibility Testing"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Yük ve Stres Testi (Load and Stress Testing)",
                        "en": "Load and Stress Testing"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Arayüz Testi (UI Testing)",
                        "en": "UI Testing"
                  }
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "Yük ve stres testleri, uygulamanın yüksek trafik altında nasıl performans gösterdiğini, sistemin çöküp çökmediğini ve yanıt sürelerinin ne kadar değiştiğini anlamak için kullanılır ve bu fonksiyonel olmayan bir test türüdür.",
            "en": "Load and stress testing are used to understand how an application performs under high traffic, whether it crashes, and how response times vary; this is a category of non-functional testing."
      }
}
}
    ]
  },

  // ── 2. QA vs QC ─────────────────────────────────────────────────────────────
  {
    title: { tr: '🛡️ Quality Assurance (QA) Nedir?', en: '🛡️ Quality Assurance (QA) vs QC' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🍳',
        content: {
          tr: "QA ile QC arasındaki farkı şöyle düşün: bir ilaç fabrikasında QA, üretim hattının kendisini denetleyen ISO sertifikasyon sürecidir — malzeme raflarının etiketlenmesi, temiz oda prosedürü, çalışan eğitimi. QC ise band sonunda her kapsülün ağırlığını ölçerek kusurlu olanı banttan çıkaran son kontrol noktasıdır. Java'da JUnit testleri yazıyorsun; bu bir QC aktivitesidir. Peki neden ayrıca pull request şablonu, code review standartı ve test planlama süreci gibi QA pratiklerine de ihtiyaç var? Çünkü JUnit, hatalı tasarlanmış bir mimarinin veya belirsiz bir gereksinimin ürettiği bug'ı asla göremez — o bug hiç test edilemeyecek kadar erken bir kararın ürünüdür. QA açısından en kritik gerçek: QC olmadan hata production'a ulaşır; QA olmadan hata sürekli tekrar üretilir ve her release döngüsünde ekip aynı yangını söndürmek zorunda kalır.",
          en: "Think of the difference between QA and QC like a pharmaceutical factory: QA is the ISO certification process auditing the production line itself — labeling material racks, clean-room procedures, employee training. QC is the final checkpoint at the end of the line, measuring every capsule's weight and removing defective ones. Writing JUnit tests in Java is a QC activity. But why do you also need QA practices like pull request templates, code review standards, and test planning processes? Because JUnit can never catch a bug produced by a poorly designed architecture or an ambiguous requirement — that bug is the product of a decision made too early to be tested. The most critical QA truth: without QC, bugs reach production; without QA, bugs keep being regenerated and every release cycle forces the team to fight the same fire."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Quality Assurance (QA) ne demektir?', en: 'What does Quality Assurance mean?' }
      },
      {
        type: 'text',
        content: {
          tr: 'Quality Assurance (Kalite Güvence), yazılım geliştirme sürecinin kalitesini artırmaya ve standartları belirlemeye odaklanan, süreç yönelimli (process-oriented) bir disiplindir. Amacı, geliştirme aşamasında hataların en başından ortaya çıkmasını önlemektir (Defect Prevention).',
          en: 'Quality Assurance (QA) is a process-oriented discipline focused on improving the software development process and setting quality standards. Its primary goal is to prevent defects from occurring in the first place (Defect Prevention).'
        }
      },
      {
        type: 'heading',
        text: { tr: 'QA, QC ve Test Arasındaki Farklar', en: 'Differences Between QA, QC, and Testing' }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Karşılaştırma Noktası', en: 'Comparison point' },
          { tr: 'Kalite Güvence (QA)', en: 'Quality Assurance (QA)' },
          { tr: 'Kalite Kontrol (QC)', en: 'Quality Control (QC)' },
          { tr: 'Yazılım Testi (Testing)', en: 'Software Testing' }
        ],
        rows: [
          [
            { tr: 'Odak Noktası', en: 'Focus' },
            { tr: 'Süreç (Süreci iyileştirerek hata oluşumunu önlemek)', en: 'Process (Preventing defects by improving the process)' },
            { tr: 'Ürün (Nihai üründeki hataları bulup ayıklamak)', en: 'Product (Finding defects in the final product)' },
            { tr: 'Aktivite (Kodu çalıştırıp bug aramak)', en: 'Activity (Running code and looking for bugs)' }
          ],
          [
            { tr: 'Yaklaşım', en: 'Approach' },
            { tr: 'Önleyici (Proactive - Preventative)', en: 'Preventative (Proactive)' },
            { tr: 'Bulucu (Reactive - Detective)', en: 'Detective (Reactive)' },
            { tr: 'Doğrulayıcı (Verification)', en: 'Verification' }
          ],
          [
            { tr: 'Sorumluluk', en: 'Responsibility' },
            { tr: 'Tüm proje ekibi (Analist, Geliştirici, Test Uzmanı)', en: 'Entire project team (Analyst, Dev, Tester)' },
            { tr: 'Test Uzmanları / Kalite Ekibi', en: 'Testing Team / QC inspectors' },
            { tr: 'Test Mühendisleri', en: 'Test Engineers' }
          ],
          [
            { tr: 'Örnek Aktivite', en: 'Example Activity' },
            { tr: 'Kod standartlarını belirleme, dokümantasyon inceleme, süreç denetimi.', en: 'Defining code standards, reviewing specs, auditing processes.' },
            { tr: 'Çalışan uygulamanın gereksinimlere uyup uymadığını kontrol etme.', en: 'Verifying if the working application meets the specifications.' },
            { tr: 'Selenium/Playwright ile script koşma, butonları tıklama, log inceleme.', en: 'Executing Selenium/Playwright scripts, clicking buttons, inspecting logs.' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Yazılım Geliştirme Yaşam Döngüsünde (SDLC) QA\'in Yeri', en: 'The Role of QA in the SDLC' }
      },
      {
        type: 'text',
        content: {
          tr: 'Modern yazılım dünyasında test uzmanları artık kod yazımı bittikten sonra devreye giren kişiler değildir. Çevik (Agile/Scrum) yöntemlerde QA mühendisleri gereksinimlerin yazıldığı ilk günden itibaren projededir. Yanlış veya eksik yazılmış bir gereksinimi analiz toplantısında fark edip düzeltmek, kod yazıldıktan sonra çıkacak onlarca hatayı daha doğmadan engeller.',
          en: 'In modern software teams, QA engineers are no longer downstream operators waiting for coding to finish. In Agile/Scrum environments, QA engineers participate from day one. Catching a requirement error during design saves dozens of future coding bugs from being created.'
        }
      },
      {
        type: 'code',
        topicId: 'qa-test-levels-example',
        language: 'python',
        code: {
          tr: `# Test seviyeleri: Birim → Entegrasyon → E2E
# Birim Testi: sadece bir fonksiyon test edilir
def test_login_gecerli_kullanici():
    sonuc = login("admin", "sifre123")
    assert sonuc["basarili"] == True

# Entegrasyon Testi: servis + veritabanı birlikte test edilir
def test_kullanici_kaydedildi_mi(db_baglantisi):
    kullanici = KullaniciServisi(db_baglantisi)
    kullanici.olustur("yeni@test.com", "test123")
    assert db_baglantisi.bul(email="yeni@test.com") is not None

# E2E Testi: gerçek tarayıcı + tüm sistem test edilir
def test_urun_satin_alma(tarayici):
    tarayici.get("https://example.com")
    tarayici.find_element("id", "urun-ekle").click()
    tarayici.find_element("id", "odeme-yap").click()
    assert "Sipariş onaylandı" in tarayici.page_source`,
          en: `# Test levels: Unit → Integration → E2E
# Unit Test: only one function is tested
def test_login_valid_user():
    result = login("admin", "password123")
    assert result["success"] == True

# Integration Test: service + database tested together
def test_user_was_saved(db_connection):
    user_service = UserService(db_connection)
    user_service.create("new@test.com", "test123")
    assert db_connection.find(email="new@test.com") is not None

# E2E Test: real browser + full system tested
def test_product_purchase(browser):
    browser.get("https://example.com")
    browser.find_element("id", "add-product").click()
    browser.find_element("id", "checkout").click()
    assert "Order confirmed" in browser.page_source`,
        },
      },
      qaVsQcFilm,
      {
        type: 'quiz',
        question: {
          tr: 'Yazılım geliştirme sürecinin kalitesini iyileştirerek hataların oluşmasını en baştan önlemeyi hedefleyen disiplin hangisidir?',
          en: 'Which discipline focuses on preventing defects by improving the software development process itself?'
        },
        options: [
          { id: 'a', text: { tr: 'Kalite Kontrol (Quality Control)', en: 'Quality Control (QC)' } },
          { id: 'b', text: { tr: 'Yazılım Testi (Testing)', en: 'Software Testing' } },
          { id: 'c', text: { tr: 'Kalite Güvence (Quality Assurance)', en: 'Quality Assurance (QA)' } },
          { id: 'd', text: { tr: 'Sistem Entegrasyonu (System Integration)', en: 'System Integration' } }
        ],
        correct: 'c',
        explanation: {
          tr: 'Quality Assurance (QA) süreç odaklıdır ve hataları önlemeye (defect prevention) odaklanır. Quality Control (QC) ise ürün odaklıdır ve mevcut hataları bulmaya (defect detection) çalışır.',
          en: 'Quality Assurance (QA) is process-oriented and focuses on defect prevention. Quality Control (QC) is product-oriented and focuses on defect detection.'
        }
      ,
        retryQuestion: {
      "question": {
            "tr": "Aşağıdakilerden hangisi doğrudan bir 'Kalite Güvence' (QA) aktivitesidir?",
            "en": "Which of the following is directly a 'Quality Assurance' (QA) activity?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Bir hata bulunduğunda test raporu oluşturmak.",
                        "en": "Creating a test report when a defect is found."
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Yazılım süreçlerini iyileştirmek için standartlar ve prosedürler belirlemek.",
                        "en": "Defining standards and procedures to improve software processes."
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Canlıya çıkacak sürümü manuel olarak test etmek.",
                        "en": "Manually testing the build before it goes live."
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Yazılımdaki hataları bulup geliştiricilere raporlamak.",
                        "en": "Finding defects in the software and reporting them to developers."
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Kalite Güvence (QA), hata bulmaktan ziyade hata oluşmasını önleyecek süreçleri ve standartları yönetmeyi hedefler. Hata bulma, raporlama ve doğrulama faaliyetleri Kalite Kontrol (QC) kapsamındadır.",
            "en": "Quality Assurance (QA) aims to manage processes and standards to prevent defects rather than just finding them. Bug finding, reporting, and verification activities fall under Quality Control (QC)."
      }
}
}
    ]
  },

  // ── 3. SDET & AUTOMATION ────────────────────────────────────────────────────
  {
    title: { tr: '💻 SDET ve Otomasyon Nedir?', en: '💻 What is SDET & Automation?' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '💻',
        content: {
          tr: "Manuel Test, Otomasyon ve SDET rolleri arasındaki farkı bir hastanenin acil servisine benzetebiliriz: acil doktor (Manuel Tester) hasta önüne geldiğinde durumu gerçek zamanlı değerlendirir ve sezgisel kararlar alır — robot yapamaz bunu; tıbbi cihaz teknisyeni (Otomasyon Mühendisi) rutin EKG, tansiyon, oksijen ölçümlerini otomatik çalıştıran sistemleri kurar ve insanı bu rutinden kurtarır; biyomedikal mühendis (SDET) ise bu cihazların yazılımını yazar, test eder, hastane bilgi sistemiyle konuşturur ve sistem çöktüğünde onu ayağa kaldırır. Peki 'otomasyon her şeyi yapabiliyorsa neden hâlâ manuel tester\'a ihtiyaç var?' Çünkü otomasyon ancak önceden tanımlı senaryoları kontrol eder; kullanıcının 'checkout formuna emoji yazması' gibi hiçbir spesifikasyon metninde geçmeyen kenar senaryolar ancak insan sezgisiyle keşfedilir. Java\'da bu rolleri JUnit testlerine benzetebilirsin: @Test metotları SDET\'in yazdığı otomasyondur, CI pipeline\'ındaki smoke suite Otomasyon Mühendisi\'nin kurduğu sistemdir; ama pre-launch exploratory session\'ı düzenleyen deneyimli QA Manuel Tester\'dır. QA kariyeri açısından pratik strateji: yeni başlayan bir QA Manuel Test becerisiyle neyin test edilmesi gerektiğini anlar; sonra otomasyonla bunu ölçeklendirir; SDET seviyesinde ise test altyapısını tasarlar — bu üç seviye birbiriyle rekabet etmez, birbirinin üzerine inşa edilir.",
          en: "The difference between Manual Testing, Automation, and SDET roles can be compared to a hospital emergency room: the emergency doctor (Manual Tester) evaluates the patient in real time and makes intuitive decisions that a robot cannot; the medical device technician (Automation Engineer) sets up systems that automatically run routine ECG, blood pressure, and oxygen measurements, freeing humans from that repetition; the biomedical engineer (SDET) writes and tests the software for those devices, makes them talk to the hospital information system, and brings the system back up when it crashes. 'If automation can do everything, why do we still need manual testers?' Because automation only checks pre-defined scenarios; edge cases like 'a user types an emoji into the checkout form' — never appearing in any specification — can only be discovered by human intuition. In Java you can map these roles to JUnit tests: the @Test methods are what the SDET writes, the smoke suite in the CI pipeline is the system the Automation Engineer set up, but the experienced QA who runs the pre-launch exploratory session is the Manual Tester. The practical QA career strategy: a new QA starts with Manual Testing to understand what needs to be tested; then learns automation to scale it; at SDET level, designs test infrastructure and manages the team's test process with an engineering mindset — these three levels do not compete with each other, they are built one on top of the other."
        }
      },
      {
        type: 'heading',
        text: { tr: 'SDET Ne Demektir?', en: 'What does SDET mean?' }
      },
      {
        type: 'text',
        content: {
          tr: "SDET (Software Development Engineer in Test), hem yazılım geliştirici (developer) seviyesinde kod yazabilen hem de bir test uzmanının ürün kalitesini sorgulayan vizyonuna sahip hibrit bir mühendislik rolüdür. SDET'ler sadece test koşmazlar; testleri koşturacak otomasyon altyapılarını, test framework'lerini ve CI/CD (Continuous Integration/Continuous Deployment) entegrasyonlarını sıfırdan inşa ederler.",
          en: "SDET stands for Software Development Engineer in Test. It is a hybrid role requiring the coding skills of a software developer combined with the quality-focused mindset of a test engineer. SDETs do not just execute test cases; they architect test automation frameworks and build continuous integration (CI/CD) pipelines from scratch."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Manuel Tester vs Otomasyon Mühendisi vs SDET', en: 'Manual Tester vs Automation Engineer vs SDET' }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Kriter', en: 'Criteria' },
          { tr: 'Manuel Test Uzmanı', en: 'Manual Tester' },
          { tr: 'Otomasyon Mühendisi', en: 'Automation Engineer' },
          { tr: 'SDET', en: 'SDET' }
        ],
        rows: [
          [
            { tr: 'Kod Yazma Becerisi', en: 'Coding Skill' },
            { tr: 'Gerekmiyor (Temel seviye)', en: 'No programming (Basic scripting)' },
            { tr: 'Orta Seviye (Selenium/Playwright ile test yazma)', en: 'Intermediate (Writing scripts in Selenium/Playwright)' },
            { tr: 'İleri Seviye (OOP, Tasarım Şablonları, Algoritmalar)', en: 'Advanced (OOP, Design Patterns, Algorithms)' }
          ],
          [
            { tr: 'Ana Sorumluluk', en: 'Core Focus' },
            { tr: 'Kullanıcı gözüyle test, UX kontrolü, keşif testleri.', en: 'Exploratory testing, usability, manual execution.' },
            { tr: 'Mevcut manuel senaryoları kod diline dönüştürmek.', en: 'Automating existing manual test cases.' },
            { tr: 'Test altyapısı kurmak, framework yazmak, birim testleri incelemek.', en: 'Architecting frameworks, code review, performance testing, tooling.' }
          ],
          [
            { tr: 'CI/CD & DevOps Katılımı', en: 'CI/CD & DevOps' },
            { tr: 'Çok az / Yok', en: 'Minimal / None' },
            { tr: 'Orta (Jenkins\'te hazır test tetiklemek)', en: 'Moderate (Triggering tests in Jenkins)' },
            { tr: 'Çok Yüksek (Pipeline kurma, Dockerize etme, Kubernetes yönetimi)', en: 'High (Designing pipelines, Dockerization, Kubernetes clusters)' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'SDET Olmak İçin Hangi Beceriler Gerekir?', en: 'Required Skills for an SDET' }
      },
      {
        type: 'grid',
        cols: 3,
        items: [
          {
            icon: '☕',
            label: { tr: 'Programlama Dilleri', en: 'Programming Languages' },
            desc: { tr: "Java, Python, TypeScript gibi en az bir dilde 'Temiz Kod' yazabilmek.", en: "Strong command of at least one programming language like Java, Python, or TypeScript." }
          },
          {
            icon: '🚀',
            label: { tr: 'Otomasyon Araçları', en: 'Automation Frameworks' },
            desc: { tr: 'Selenium WebDriver, Playwright, REST Assured, Appium gibi sektör standartlarında uzmanlık.', en: 'Expertise in industry-standard tools like Selenium, Playwright, REST Assured, and Appium.' }
          },
          {
            icon: '♾️',
            label: { tr: 'CI/CD & DevOps', en: 'CI/CD & DevOps' },
            desc: { tr: 'Jenkins, GitHub Actions, Docker ve Git kullanımı ile testleri pipeline\'a bağlamak.', en: 'Integrating tests into automation pipelines using Jenkins, GitHub Actions, Docker, and Git.' }
          },
          {
            icon: '🗄️',
            label: { tr: 'SQL & Veritabanı', en: 'SQL & Database' },
            desc: { tr: 'Veritabanı düzeyinde sorgular yazıp backend durumunu doğrulayabilmek.', en: 'Writing database queries to validate backend state and ensure data integrity.' }
          },
          {
            icon: '🧠',
            label: { tr: 'Tasarım Şablonları', en: 'Design Patterns' },
            desc: { tr: "Page Object Model (POM), Singleton, Factory gibi otomasyonda kod tekrarını azaltan yapılar.", en: 'Implementing Page Object Model (POM), Singleton, and Factory patterns to reduce code duplication.' }
          },
          {
            icon: '🛡️',
            label: { tr: 'Mülakat & Kalite Vizyonu', en: 'Quality Mindset' },
            desc: { tr: 'Nerede bug çıkabileceğini kestirme, risk analizi yapma ve sınır değerleri (boundary) test edebilme.', en: 'Understanding edge cases, boundary values, risk analysis, and software architecture.' }
          }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Java Kullanan QA Mühendisleri İçin SDET Perspektifi', en: 'SDET Perspective for Java-Based QA Engineers' }
      },
      {
        type: 'text',
        content: {
          tr: "Java, kurumsal şirketlerin test otomasyonlarında en çok tercih ettiği dildir. Bir Java QA mühendisi, sadece `driver.findElement` yazmakla kalmaz; Java'nın OOP (Nesne Yönelimli Programlama) prensiplerini kullanarak ölçeklenebilir, bakımı kolay framework'ler yazar. Örneğin, test raporlarını otomatik gönderen, paralel çalışabilen ve hata anında otomatik ekran görüntüsü alan sistemleri Java Collection ve Concurrency yapılarıyla inşa eder.",
          en: "Java is the most popular language for enterprise test automation. A Java QA engineer does not just write `driver.findElement`. They leverage OOP (Object-Oriented Programming) concepts to build robust, scalable frameworks. Using Java Collections and Concurrency, they design frameworks that run tests in parallel, handle failures gracefully, and auto-capture screenshots upon test failures."
        }
      },
      {
        type: 'code',
        topicId: 'sdet-pytest-basics',
        language: 'python',
        code: {
          tr: `# SDET'in yazdığı tipik bir pytest testi
# Aşama 1: Arrange — test verisi hazırla
def hesapla_indirim(fiyat, oran):
    """İndirim hesaplayan fonksiyon."""
    return fiyat * (1 - oran / 100)

# Aşama 2: Test sınıfı — pytest otomatik keşfeder
class TestIndirimHesaplama:

    def test_standart_indirim(self):
        # Act — fonksiyonu çağır
        sonuc = hesapla_indirim(100, 20)
        # Assert — beklenen ile gerçeği karşılaştır
        assert sonuc == 80.0, f"Beklenen 80, gelen: {sonuc}"

    def test_sifir_indirim(self):
        sonuc = hesapla_indirim(100, 0)
        assert sonuc == 100.0  # İndirim yoksa fiyat değişmemeli

    def test_tam_indirim(self):
        sonuc = hesapla_indirim(100, 100)
        assert sonuc == 0.0   # %100 indirimde fiyat sıfır olmalı`,
          en: `# A typical pytest test written by an SDET
# Stage 1: Arrange — prepare test data
def calculate_discount(price, rate):
    """Function that calculates discount."""
    return price * (1 - rate / 100)

# Stage 2: Test class — pytest auto-discovers it
class TestDiscountCalculation:

    def test_standard_discount(self):
        # Act — call the function
        result = calculate_discount(100, 20)
        # Assert — compare expected vs actual
        assert result == 80.0, f"Expected 80, got: {result}"

    def test_zero_discount(self):
        result = calculate_discount(100, 0)
        assert result == 100.0  # No discount means no price change

    def test_full_discount(self):
        result = calculate_discount(100, 100)
        assert result == 0.0   # 100% discount should make price zero`,
        },
      },
      automationPyramidFilm,
      {
        type: 'quiz',
        question: {
          tr: "Bir yazılım projesinde test otomasyon mimarisini sıfırdan tasarlayan, testleri Docker üzerinde ayağa kaldıran ve CI/CD pipeline'ını kurgulayan role ne ad verilir?",
          en: "Which role is responsible for designing automation architectures from scratch, dockerizing test suites, and setting up CI/CD pipelines?"
        },
        options: [
          { id: 'a', text: { tr: 'Manuel Test Uzmanı (Manual QA)', en: 'Manual QA Tester' } },
          { id: 'b', text: { tr: 'SDET (Software Development Engineer in Test)', en: 'SDET' } },
          { id: 'c', text: { tr: 'İş Analisti (Business Analyst)', en: 'Business Analyst' } },
          { id: 'd', text: { tr: 'Proje Yöneticisi (Project Manager)', en: 'Project Manager' } }
        ],
        correct: 'b',
        explanation: {
          tr: "SDET'ler ileri seviye kodlama, mimari tasarım, DevOps araçları (Docker, CI/CD) entegrasyonu ve framework oluşturma yetkinliklerine sahip test mühendisleridir.",
          en: "SDETs are test engineers equipped with advanced software development capabilities, systems design, DevOps integration (Docker, CI/CD), and framework engineering."
        }
      ,
        retryQuestion: {
      "question": {
            "tr": "Test otomasyonu için ölçeklenebilir bir framework geliştiren, bulut tabanlı altyapıları yöneten ve test süreçlerini yazılım geliştirme döngüsüne entegre eden mühendislik rolü hangisidir?",
            "en": "Which engineering role is responsible for developing scalable automation frameworks, managing cloud-based test infrastructures, and integrating test processes into the software development lifecycle?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Destek Uzmanı (Support Specialist)",
                        "en": "Support Specialist"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "SDET (Software Development Engineer in Test)",
                        "en": "SDET"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "UI Tasarımcısı (UI Designer)",
                        "en": "UI Designer"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Sistem Yöneticisi (System Administrator)",
                        "en": "System Administrator"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "SDET rolü, hem yazılım geliştirme prensiplerini hem de test otomasyonunu birleştirerek, altyapı yönetimi ve pipeline kurulumu gibi teknik sorumlulukları üstlenen uzmanları tanımlar.",
            "en": "The SDET role defines experts who combine software development principles with test automation, taking on technical responsibilities such as infrastructure management and pipeline setup."
      }
}
}
    ]
  },

  // ── 4. WEB, MOBILE & PROCESS ────────────────────────────────────────────────
  {
    title: { tr: '🌐 Web, Mobil Test & Süreçler', en: '🌐 Web, Mobile Testing & Process' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🍽️',
        content: {
          tr: "Web mimarisini bir şehrin belediye sistemi gibi düşünebilirsin: vatandaş (kullanıcı) belediye binasına (Frontend/UI) gelir; gişe görevlisi (API) vatandaşın talebini alır ve doğru departmana iletir; arka ofisteki bürokratlar (Backend) talebi işler; arşiv odası (Database) tüm kayıtları tutar. Peki 'test ederken sadece UI\'yı tıklamak yeterli değil mi?' Çünkü gişe görevlisi 'başvurunuzu aldım' dese bile arka ofis süreci başlatmamış olabilir — bir ödeme formu 'tamamlandı' mesajı gösterse bile backend transaction kaydetmemiş olabilir; bu sessiz başarısızlığı ancak API seviyesinde assertion yaparak veya database\'i sorgulayarak yakalarsın. Java\'da bu mimariyi Spring Boot projesi olarak düşünebilirsin: Controller → Service → Repository → Entity katmanları; her katmanı birim testi yazmak önemli ama sadece `@SpringBootTest` ile tüm yığını entegrasyon testi yapmak gerçek akışı valide eder. QA açısından kritik fark: UI testi 'onay sayfasını gördüğünde' geçer; API testi `/payment` endpoint\'inin 200 döndürdüğünü kontrol eder; entegrasyon testi ise database\'deki `orders` tablosunda kayıt oluştuğunu doğrular — üçünü birden yapan QA 'ödeme sayfası açılıyor ama para çekilmiyor' gibi katman sınırındaki hataları yakalar, sadece UI testi yapan ise bu hataları müşteri şikayetiyle öğrenir.",
          en: "Think of web architecture like a city's municipal system: a citizen (user) comes to the municipal building (Frontend/UI); the counter clerk (API) takes the citizen's request and routes it to the right department; the back-office staff (Backend) process the request; the archive room (Database) holds all the records. 'When testing, isn't clicking the UI enough?' Because even if the counter clerk says 'your application has been received,' the back office may not have started the process — even if a payment form shows 'completed,' the backend may not have recorded the transaction. You can only catch this silent failure by asserting at the API level or querying the database. In Java you can map this architecture to a Spring Boot project: Controller → Service → Repository → Entity layers; writing unit tests for each layer matters, but only `@SpringBootTest` with a full-stack integration test validates the real flow. The critical QA difference: a UI test passes when it sees the 'confirmation page'; an API test checks that `/payment` returned 200; an integration test verifies that a record was created in the `orders` table. A QA who does all three catches boundary-layer bugs like 'the payment page loads but no money is charged' — a QA who only does UI testing learns about those bugs from customer complaints."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Bir Web Uygulaması Hangi Katmanlardan Oluşur?', en: 'What Layers Make Up a Web Application?' }
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            icon: '🎨',
            label: { tr: 'UI / Frontend Nedir?', en: 'What is UI / Frontend?' },
            desc: { tr: "Kullanıcının tarayıcıda gördüğü ve etkileşime girdiği her şey: butonlar, formlar, sayfa tasarımı. HTML/CSS/JavaScript (React, Angular, Vue) ile yazılır. Test ederken locator'larla element bulunup tıklama/yazma işlemleri doğrulanır.", en: 'Everything the user sees and interacts with in the browser: buttons, forms, page layout. Built with HTML/CSS/JavaScript (React, Angular, Vue). Testing it means locating elements and verifying clicks/inputs behave correctly.' }
          },
          {
            icon: '⚙️',
            label: { tr: 'Backend Nedir?', en: 'What is the Backend?' },
            desc: { tr: 'Kullanıcının görmediği, iş mantığını çalıştıran sunucu tarafı kod. İstekleri (request) işler, kuralları uygular, veritabanıyla konuşur. Java (Spring Boot), Python (Django/Flask), Node.js gibi dillerle yazılır.', en: 'The server-side code the user never sees, running business logic. Processes requests, applies rules, talks to the database. Written in Java (Spring Boot), Python (Django/Flask), Node.js, etc.' }
          },
          {
            icon: '🗄️',
            label: { tr: 'Database Nedir?', en: 'What is a Database?' },
            desc: { tr: 'Kullanıcı bilgileri, siparişler, ürünler gibi verilerin kalıcı olarak saklandığı sistem. MySQL/PostgreSQL gibi ilişkisel (SQL) veya MongoDB gibi NoSQL olabilir. Test ederken UI üzerinde yapılan işlemin veritabanına doğru yazılıp yazılmadığı kontrol edilir.', en: 'The system where user info, orders, products, etc. are permanently stored. Can be relational (SQL) like MySQL/PostgreSQL or NoSQL like MongoDB. Testing it means verifying that UI actions are correctly persisted in the database.' }
          },
          {
            icon: '🔌',
            label: { tr: 'API Nedir?', en: 'What is an API?' },
            desc: { tr: "Frontend ile Backend'in veya iki farklı sistemin birbiriyle konuşmasını sağlayan kurallar bütünü. Genellikle REST (HTTP + JSON) şeklindedir. Postman veya REST Assured ile UI'a hiç dokunmadan doğrudan test edilebilir.", en: 'The set of rules that lets the frontend and backend (or two different systems) talk to each other. Usually REST (HTTP + JSON). Can be tested directly with Postman or REST Assured without touching the UI at all.' }
          }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Web Testi Nedir?', en: 'What is Web Testing?' }
      },
      {
        type: 'text',
        content: {
          tr: 'Web testi; bir web uygulamasının fonksiyonel olarak doğru çalıştığını (linkler, formlar, butonlar), farklı tarayıcılarda (Chrome, Firefox, Safari) ve farklı ekran boyutlarında (responsive) doğru göründüğünü, hızlı yüklendiğini ve güvenli olduğunu doğrulayan test sürecidir. Selenium ve Playwright gibi araçlar, bir kullanıcının yapacağı tıklama ve yazma işlemlerini otomatik olarak tekrarlayarak bu testleri yapar.',
          en: 'Web testing verifies that a web application works correctly functionally (links, forms, buttons), renders correctly across browsers (Chrome, Firefox, Safari) and screen sizes (responsive), loads fast, and is secure. Tools like Selenium and Playwright automate the clicks and inputs a real user would perform to run these checks.'
        }
      },
      {
        type: 'heading',
        text: { tr: 'Mobil Uygulama Testi Nedir, Nasıl Yapılır?', en: 'What is Mobile App Testing & How is it Done?' }
      },
      {
        type: 'text',
        content: {
          tr: "Mobil test, bir uygulamanın Android ve iOS gibi farklı işletim sistemlerinde, farklı ekran boyutu ve donanımlara sahip cihazlarda doğru çalıştığını doğrular. Üç uygulama tipi vardır: Native (Kotlin/Swift ile yazılan, mağazadan indirilen), Hybrid (tek kod tabanından hem Android hem iOS'a derlenen, React Native/Flutter gibi) ve Mobil Web (tarayıcıda açılan responsive site). Appium gibi araçlar, Selenium'a çok benzer bir mantıkla gerçek cihaz veya emülatör üzerinde dokunma, kaydırma (swipe) gibi gerçek kullanıcı hareketlerini otomatikleştirir.",
          en: "Mobile testing verifies that an app works correctly across different operating systems (Android, iOS) and devices with varying screen sizes and hardware. There are three app types: Native (written in Kotlin/Swift, downloaded from a store), Hybrid (compiled from one codebase to both platforms, e.g. React Native/Flutter), and Mobile Web (a responsive site opened in a browser). Tools like Appium, working very similarly to Selenium, automate real user gestures like tapping and swiping on real devices or emulators."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Uygulama Tipi', en: 'App Type' },
          { tr: 'Nasıl Yazılır?', en: 'How is it Built?' },
          { tr: 'Nasıl Test Edilir?', en: 'How is it Tested?' }
        ],
        rows: [
          [
            { tr: 'Native', en: 'Native' },
            { tr: 'Kotlin/Java (Android), Swift (iOS) ile platforma özel yazılır.', en: 'Written natively per platform: Kotlin/Java (Android), Swift (iOS).' },
            { tr: 'Appium + platforma özel locator (resource-id, accessibility id) ile.', en: 'With Appium, using platform-specific locators (resource-id, accessibility id).' }
          ],
          [
            { tr: 'Hybrid', en: 'Hybrid' },
            { tr: 'React Native, Flutter gibi tek kod tabanıyla her iki platforma derlenir.', en: 'Compiled to both platforms from one codebase, e.g. React Native, Flutter.' },
            { tr: 'Appium aynı test mantığıyla çoğunlukla her iki platformda da çalışır.', en: 'Appium tests largely work on both platforms with the same logic.' }
          ],
          [
            { tr: 'Mobil Web', en: 'Mobile Web' },
            { tr: 'Normal web teknolojileriyle (HTML/CSS/JS) yazılır, tarayıcıda açılır.', en: 'Built with standard web tech (HTML/CSS/JS), opened in a browser.' },
            { tr: 'Selenium/Playwright ile, mobil tarayıcı emülasyonu (responsive mode) kullanılarak.', en: 'With Selenium/Playwright, using mobile browser emulation (responsive mode).' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'DevOps Nedir? Amacı Nedir?', en: 'What is DevOps and What is its Purpose?' }
      },
      {
        type: 'text',
        content: {
          tr: "DevOps (Development + Operations), yazılımı geliştiren (Dev) ve canlı ortamda çalıştıran (Ops) ekipleri birleştiren bir kültür ve pratikler bütünüdür. Amacı, kod yazıldıktan sonra üretime (production) çıkana kadar geçen süreci otomatikleştirip hızlandırmak, hataları erken yakalamak ve sık, güvenli sürümler (release) yapabilmektir. Jenkins gibi araçlarla kurulan CI/CD (Continuous Integration/Continuous Deployment) pipeline'ları, kod her push edildiğinde otomatik build + test + deploy adımlarını çalıştırır. Docker ve Kubernetes ise bu uygulamaların her ortamda (geliştirici bilgisayarı, test sunucusu, canlı) aynı şekilde çalışmasını garanti eder.",
          en: "DevOps (Development + Operations) is a culture and set of practices that unifies the teams building software (Dev) and running it in production (Ops). Its goal is to automate and accelerate the path from code to production, catch issues early, and enable frequent, safe releases. CI/CD (Continuous Integration/Continuous Deployment) pipelines built with tools like Jenkins automatically run build + test + deploy steps on every code push. Docker and Kubernetes guarantee that these applications run identically across every environment (a developer's laptop, a test server, production)."
        }
      },
      {
        type: 'visual',
        variant: 'boxes',
        title: { tr: 'DevOps Döngüsü (Basitleştirilmiş)', en: 'The DevOps Loop (Simplified)' },
        items: [
          { icon: '📝', label: { tr: 'Planla', en: 'Plan' }, desc: { tr: 'Gereksinim', en: 'Requirement' } },
          { arrow: true },
          { icon: '💻', label: { tr: 'Geliştir', en: 'Code' }, desc: { tr: 'Backend/Frontend', en: 'Backend/Frontend' } },
          { arrow: true },
          { icon: '🧪', label: { tr: 'Test Et', en: 'Test' }, desc: { tr: 'Selenium/API', en: 'Selenium/API' } },
          { arrow: true },
          { icon: '📦', label: { tr: 'Paketle', en: 'Build' }, desc: { tr: 'Docker image', en: 'Docker image' } },
          { arrow: true },
          { icon: '🚀', label: { tr: 'Dağıt', en: 'Deploy' }, desc: { tr: 'Kubernetes', en: 'Kubernetes' }, highlight: true },
          { arrow: true },
          { icon: '📡', label: { tr: 'İzle', en: 'Monitor' }, desc: { tr: 'Loglar/Metrikler', en: 'Logs/Metrics' } }
        ],
        note: {
          tr: "Bu döngü Jenkins/GitHub Actions gibi CI/CD araçlarıyla otomatikleştirilir; her adımda otomatik test koşulmazsa hatalar canlıya kadar fark edilmeyebilir.",
          en: "This loop is automated with CI/CD tools like Jenkins/GitHub Actions; without automated tests at each step, defects may go unnoticed until production."
        }
      },
      {
        type: 'heading',
        text: { tr: 'Agile Nedir? Scrum Nedir?', en: 'What is Agile? What is Scrum?' }
      },
      {
        type: 'text',
        content: {
          tr: "Agile (Çevik), büyük bir projeyi tek seferde teslim etmek yerine küçük, sürekli geri bildirim alınan parçalara (sprint) bölerek geliştirme felsefesidir. Scrum ise Agile felsefesini uygulamak için kullanılan en yaygın çerçevedir (framework): iş genellikle 2 haftalık sprint'lere bölünür, her sprint planlama, günlük kısa toplantı (daily stand-up), sprint sonu demo (review) ve retrospektif ile yönetilir. Eski Waterfall (Şelale) modelinde ise tüm gereksinimler en başta belirlenir, test aşaması en sona bırakılır — bu da hataların çok geç fark edilmesine yol açar.",
          en: "Agile is a development philosophy that breaks a large project into small, continuously reviewed pieces (sprints) instead of delivering everything at once. Scrum is the most common framework for applying Agile: work is typically split into 2-week sprints, each managed with sprint planning, daily stand-ups, a sprint review/demo, and a retrospective. In the older Waterfall model, all requirements are fixed upfront and testing is pushed to the very end — meaning bugs are caught far too late."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Özellik', en: 'Feature' },
          { tr: 'Waterfall (Şelale)', en: 'Waterfall' },
          { tr: 'Agile / Scrum', en: 'Agile / Scrum' }
        ],
        rows: [
          [
            { tr: 'Test ne zaman yapılır?', en: 'When is testing done?' },
            { tr: 'Sadece en sonda, geliştirme bitince.', en: 'Only at the very end, after development finishes.' },
            { tr: 'Her sprint içinde, sürekli (continuous testing).', en: 'Continuously, inside every sprint.' }
          ],
          [
            { tr: 'Değişikliklere uyum', en: 'Adapting to change' },
            { tr: 'Zor — plan baştan belirlenir ve değişmez.', en: 'Hard — the plan is fixed upfront and rarely changes.' },
            { tr: 'Kolay — her sprint sonunda yön değiştirilebilir.', en: 'Easy — direction can shift after every sprint.' }
          ],
          [
            { tr: 'Müşteriye teslimat', en: 'Customer delivery' },
            { tr: 'Tek seferde, proje sonunda (aylar/yıllar sonra).', en: 'Once, at project end (months/years later).' },
            { tr: 'Sık sık, her sprint sonunda çalışan bir parça.', en: 'Frequently — a working increment after every sprint.' }
          ],
          [
            { tr: "QA'in rolü", en: "QA's role" },
            { tr: 'Ayrı bir "test fazı"nda devreye girer.', en: 'Joins in a separate, late "testing phase".' },
            { tr: 'Geliştirmeyle iç içe, en baştan katılır (shift-left).', en: 'Embedded with development from day one (shift-left).' }
          ]
        ]
      },
      {
        type: 'heading',
        text: { tr: 'Bir Yazılım Geliştirme (Development) Takımı Kimlerden Oluşur?', en: 'Who Makes Up a Software Development Team?' }
      },
      {
        type: 'grid',
        cols: 3,
        items: [
          { icon: '🧭', label: { tr: 'Product Owner', en: 'Product Owner' }, desc: { tr: 'Neyin yapılacağına karar verir, önceliklendirir; iş birimi ile geliştirme ekibi arasındaki köprüdür.', en: 'Decides what gets built and prioritizes it; bridges the business side with the dev team.' } },
          { icon: '🌀', label: { tr: 'Scrum Master', en: 'Scrum Master' }, desc: { tr: 'Ekibin Scrum sürecini doğru uygulamasına yardım eder, engelleri (blocker) kaldırır.', en: 'Helps the team follow the Scrum process correctly and removes blockers.' } },
          { icon: '👨‍💻', label: { tr: 'Developer', en: 'Developer' }, desc: { tr: 'Frontend, Backend veya Full-stack kod yazan, özellikleri (feature) hayata geçiren kişidir.', en: 'Writes frontend, backend, or full-stack code that implements features.' } },
          { icon: '🛡️', label: { tr: 'QA / Test Mühendisi', en: 'QA / Test Engineer' }, desc: { tr: 'Geliştirilen özelliklerin doğru çalıştığını manuel veya otomasyonla doğrular, hata raporlar.', en: 'Verifies features work correctly — manually or via automation — and reports bugs.' } },
          { icon: '🤖', label: { tr: 'SDET / Otomasyon Mühendisi', en: 'SDET / Automation Engineer' }, desc: { tr: 'Test süreçlerini hızlandıran otomasyon framework\'leri ve CI/CD entegrasyonları kurar.', en: 'Builds automation frameworks and CI/CD integrations that speed up testing.' } },
          { icon: '🐳', label: { tr: 'DevOps Mühendisi', en: 'DevOps Engineer' }, desc: { tr: 'Build, deploy ve sunucu altyapısını (Docker, Kubernetes, Jenkins) kurar ve yönetir.', en: 'Sets up and maintains build, deploy, and infrastructure (Docker, Kubernetes, Jenkins).' } },
          { icon: '🎨', label: { tr: 'UI/UX Tasarımcı', en: 'UI/UX Designer' }, desc: { tr: 'Kullanıcının göreceği arayüzü ve deneyimi tasarlar, geliştiriciye mockup/prototip sağlar.', en: 'Designs the interface and experience users see, providing mockups/prototypes to developers.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: 'SDLC Nedir? (Software Development Life Cycle)', en: 'What is SDLC? (Software Development Life Cycle)' }
      },
      {
        type: 'text',
        content: {
          tr: "SDLC (Yazılım Geliştirme Yaşam Döngüsü), bir yazılımın fikir aşamasından emekli edilmesine kadar geçirdiği tüm aşamaları tanımlayan standart süreçtir. Her aşamada test uzmanlarının farklı bir görevi vardır — sadece 'Test' aşamasında değil, 'Gereksinim Analizi' aşamasında bile (gereksinim dokümanını inceleyip belirsizlikleri sorgulayarak) devrededirler.",
          en: "SDLC (Software Development Life Cycle) is the standard process describing every phase a piece of software goes through, from idea to retirement. Testers have a role at every phase — not just the 'Testing' phase, but even during 'Requirement Analysis' (reviewing the requirements doc and questioning ambiguities)."
        }
      },
      {
        type: 'visual',
        variant: 'boxes',
        title: { tr: 'SDLC Aşamaları', en: 'SDLC Phases' },
        items: [
          { icon: '📋', label: { tr: 'Gereksinim Analizi', en: 'Requirement Analysis' } },
          { arrow: true },
          { icon: '📐', label: { tr: 'Tasarım', en: 'Design' } },
          { arrow: true },
          { icon: '💻', label: { tr: 'Geliştirme', en: 'Development' } },
          { arrow: true },
          { icon: '🧪', label: { tr: 'Test', en: 'Testing' }, highlight: true },
          { arrow: true },
          { icon: '🚀', label: { tr: 'Dağıtım', en: 'Deployment' } },
          { arrow: true },
          { icon: '🔧', label: { tr: 'Bakım', en: 'Maintenance' } }
        ],
        note: {
          tr: 'Çevik (Agile) ekiplerde bu aşamalar sırayla bir kere değil, her sprint içinde küçük döngüler halinde tekrar tekrar yaşanır.',
          en: 'In Agile teams these phases do not happen once in sequence — they repeat in small loops inside every sprint.'
        }
      },
      devopsLoopFilm,
      devopsStep,
      devopsPractice,
      {
        type: 'quiz',
        question: {
          tr: "Bir e-ticaret sitesinde kullanıcı 'Sepete Ekle' butonuna tıkladığında, ürün bilgisinin kalıcı olarak saklandığı katman hangisidir?",
          en: "On an e-commerce site, when a user clicks 'Add to Cart', which layer is responsible for permanently storing that product information?"
        },
        options: [
          { id: 'a', text: { tr: 'UI / Frontend', en: 'UI / Frontend' } },
          { id: 'b', text: { tr: 'API', en: 'API' } },
          { id: 'c', text: { tr: 'Database', en: 'Database' } },
          { id: 'd', text: { tr: 'DevOps pipeline', en: 'DevOps pipeline' } }
        ],
        correct: 'c',
        explanation: {
          tr: 'UI tıklamayı yakalar, API isteği backend\'e taşır, backend mantığı işler ve veriyi kalıcı olarak saklayan katman Database\'dir.',
          en: 'The UI captures the click, the API carries the request to the backend, backend logic processes it, and the Database is the layer that permanently stores the data.'
        }
      ,
        retryQuestion: {
      "question": {
            "tr": "Bir kullanıcı profil sayfasında 'Kaydet' butonuna bastığında, güncellenen kullanıcı bilgilerinin sistemde kalıcı hale getirilmesi hangi katmanda gerçekleşir?",
            "en": "When a user clicks 'Save' on a profile page, at which layer does the persistence of the updated user information occur?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Tarayıcı Önbelleği (Browser Cache)",
                        "en": "Browser Cache"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Test Ortamı (Test Environment)",
                        "en": "Test Environment"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Veritabanı (Database)",
                        "en": "Database"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "İstemci Tarafı (Client-side)",
                        "en": "Client-side"
                  }
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "Verilerin uzun vadeli tutulduğu, güncellendiği ve sorgulanabildiği yer veritabanıdır. Frontend ve API sadece arayüz ve iletişim görevlerini üstlenirken, veritabanı kalıcılığı sağlar.",
            "en": "The database is where data is kept, updated, and queried for the long term. While frontend and API handle the interface and communication, the database provides persistence."
      }
}
}
    ]
  },

  // ── 5. SMOKE & SANITY ───────────────────────────────────────────────────────
  {
    title: { tr: '💨 Smoke & Sanity Testi: Bu Build Test Edilmeye Değer mi?', en: '💨 Smoke & Sanity Testing: Is This Build Worth Testing?' },
    seo: {
      title: { tr: "Smoke Test Nedir? Sanity Testten Farkı", en: "What Is Smoke Testing? Smoke vs Sanity Testing" },
      description: {
        tr: "Smoke test, yeni bir build'in kritik işlevlerini dakikalar içinde kontrol edip teste kabul kararını verir. Sanity testten farkı, JUnit örneği ve alıştırmalar.",
        en: "A smoke test checks a new build's critical functions within minutes and decides whether it is accepted for testing. Smoke vs sanity, a JUnit example and exercises."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '💨',
        content: {
          tr: "Bir restoranın akşam servisinden önceki beş dakikasını düşün: şef her yemeği tatmaz; ocaklar yanıyor mu, buzdolabı soğutuyor mu, gaz açık mı diye bakar. Biri bile çalışmıyorsa servis başlamaz, çünkü o mutfakta hiçbir yemek doğru pişemez. Smoke test tam olarak budur: geniş ama sığ bir yoklama. Peki zaten bütün testleri koşacakken neden ayrıca kısa bir smoke testine ihtiyaç var? Çünkü detaylı test pahalıdır; beş kişilik bir ekibin iki gününü, login'i bile açılmayan bir build'i test etmeye harcamak, hataları değil zamanı yakar. Java'da bunun en tanıdık örneği Spring Boot projelerindeki contextLoads() testidir: hiçbir iş kuralını doğrulamaz, yalnızca uygulamanın ayağa kalkıp kalkmadığına bakar — kalkmıyorsa diğer bin test zaten anlamsızdır. QA işinde smoke test bir hata avı değil, bir kapıdır: kırık bir build'i dakikalar içinde geri çevirir ve ekibin yanlış alarm üreten, \"ortam bozuk\" diye kapanan sahte bug raporlarıyla uğraşmasını önler.",
          en: "Picture the five minutes before a restaurant's dinner service: the chef does not taste every dish; they check that the stoves light, the fridge is cold and the gas is on. If even one fails, service does not start, because no dish can be cooked properly in that kitchen. That is exactly what a smoke test is: a wide but shallow check. So why do we need a separate short smoke test when we are going to run all the tests anyway? Because detailed testing is expensive; spending two days of a five-person team on a build whose login does not even open burns time, not bugs. In Java the most familiar example is the contextLoads() test in Spring Boot projects: it verifies no business rule, it only checks that the application starts — if it does not, the other thousand tests are meaningless anyway. In QA work a smoke test is not a bug hunt but a gate: it sends a broken build back within minutes and saves the team from false alarms and fake bug reports closed as \"environment was broken\"."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Smoke Test Nedir?', en: '📌 What Is a Smoke Test?' }
      },
      {
        type: 'text',
        content: {
          tr: "Smoke test, yeni bir build'in en kritik işlevlerinin çalışıp çalışmadığını hızlıca kontrol eden küçük bir test setidir. Amacı tek bir soruya cevap vermektir: \"Bu build detaylı teste kabul edilebilir mi?\" Bu yüzden ISTQB sözlüğünde smoke test, planlanan teste başlanıp başlanamayacağına karar vermek için ana işlevleri kapsayan test seti olarak tanımlanır; sektörde build verification test (BVT) ya da build acceptance test diye de geçer. Adı donanım dünyasından gelir: yeni bir devre ilk kez fişe takıldığında duman çıkıyorsa, başka hiçbir ölçüm yapmaya gerek yoktur.",
          en: "A smoke test is a small test set that quickly checks whether the most critical functions of a new build work. Its purpose is to answer one question: \"Can this build be accepted for detailed testing?\" That is why the ISTQB glossary defines a smoke test as a test suite covering the main functionality, used to decide whether planned testing can begin; in the industry it is also called a build verification test (BVT) or build acceptance test. The name comes from hardware: if smoke comes out when a new circuit is plugged in for the first time, there is no point in taking any other measurement."
        }
      },
      {
        type: 'text',
        content: {
          tr: "Sanity test ise daha dar bir kontroldür: küçük bir düzeltme ya da değişiklikten sonra, yalnızca o alanın mantıklı çalışıp çalışmadığına hızlıca bakılır. Smoke geniş ve sığdır (birçok özelliğe yüzeysel dokunur), sanity dar ve odaklıdır (tek bir alana bakar). Dikkat: ISTQB sözlüğü sanity'yi smoke'a çok yakın, neredeyse eş anlamlı bir terim olarak verir ve şirketler bu iki kelimeyi farklı kullanır. Mülakatta güvenli cevap, tanımı ezberlemek değil amacı anlatmaktır: \"build'i kabul etme kararı\" mı, yoksa \"değişen alanın akla yatkın çalışması\" mı?",
          en: "A sanity test is a narrower check: after a small fix or change, you quickly look only at whether that area works sensibly. Smoke is wide and shallow (it touches many features lightly), sanity is narrow and focused (it looks at one area). Note: the ISTQB glossary treats sanity as very close to, almost a synonym of, smoke, and companies use the two words differently. In an interview the safe answer is not to recite a definition but to explain the purpose: is it \"the decision to accept the build\" or \"the changed area working sensibly\"?"
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Özellik', en: 'Aspect' },
          { tr: 'Smoke', en: 'Smoke' },
          { tr: 'Sanity', en: 'Sanity' },
          { tr: 'Regression', en: 'Regression' }
        ],
        rows: [
          [{ tr: 'Cevapladığı soru', en: 'Question it answers' }, { tr: 'Build test edilmeye değer mi?', en: 'Is the build worth testing?' }, { tr: 'Değişen alan mantıklı çalışıyor mu?', en: 'Does the changed area work sensibly?' }, { tr: 'Değişiklik başka bir yeri bozdu mu?', en: 'Did the change break anything else?' }],
          [{ tr: 'Kapsam', en: 'Scope' }, { tr: 'Geniş ve sığ', en: 'Wide and shallow' }, { tr: 'Dar ve odaklı', en: 'Narrow and focused' }, { tr: 'Geniş ve derin', en: 'Wide and deep' }],
          [{ tr: 'Ne zaman', en: 'When' }, { tr: 'Her yeni build / deploy sonrası', en: 'After every new build / deploy' }, { tr: 'Küçük bir düzeltmeden sonra', en: 'After a small fix' }, { tr: 'Her değişiklikten sonra, release öncesi', en: 'After every change, before release' }],
          [{ tr: 'Süre', en: 'Duration' }, { tr: 'Dakikalar', en: 'Minutes' }, { tr: 'Dakikalar', en: 'Minutes' }, { tr: 'Saatler (seçimle kısalır)', en: 'Hours (shortened by selection)' }],
          [{ tr: 'Kırmızı olursa', en: 'If it fails' }, { tr: 'Build reddedilir', en: 'The build is rejected' }, { tr: 'Düzeltme geri döner', en: 'The fix goes back' }, { tr: 'Yan etki bug olarak açılır', en: 'The side effect is filed as a bug' }],
          [{ tr: 'Otomasyon', en: 'Automation' }, { tr: 'Neredeyse her zaman otomatik', en: 'Almost always automated' }, { tr: 'Çoğu zaman manuel', en: 'Often manual' }, { tr: 'Otomasyonun en kârlı alanı', en: 'Where automation pays off most' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          { icon: '📦', label: { tr: 'Her yeni build sonrası', en: 'After every new build' }, desc: { tr: 'CI test ortamına deploy eder etmez koşar; kırık build ekibe hiç ulaşmaz.', en: 'Runs as soon as CI deploys to the test environment; a broken build never reaches the team.' } },
          { icon: '🚀', label: { tr: 'Canlıya çıkıştan hemen sonra', en: 'Right after a production release' }, desc: { tr: 'Production smoke: gerçek ortamda login ve ana işlem çalışıyor mu? Kırmızıysa geri alma (rollback) kararı dakikalar içinde verilir.', en: 'Production smoke: do login and the main transaction work in the real environment? If red, the rollback decision is made within minutes.' } },
          { icon: '🔧', label: { tr: 'Ortam değişikliğinde', en: 'When the environment changes' }, desc: { tr: 'Yeni veritabanı sürümü, değişen config ya da sertifika — kod aynı olsa da uygulama ayağa kalkmayabilir.', en: 'A new database version, changed config or certificate — even with the same code, the app may not start.' } },
          { icon: '🩹', label: { tr: 'Hotfix sonrası', en: 'After a hotfix' }, desc: { tr: 'Acil düzeltme hızlı çıkar ve az test edilir; smoke, düzeltmenin uygulamanın geri kalanını devirmediğini en kısa yoldan gösterir.', en: 'An urgent fix ships fast and is barely tested; smoke is the shortest way to show it did not take down the rest of the app.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile Smoke Suite: Etiketle, Ayrı Koş', en: '☕ A Smoke Suite in Java: Tag It, Run It Separately' }
      },
      {
        type: 'code',
        topicId: 'wit-smoke-test',
        language: 'java',
        code: {
          tr: `import static org.junit.jupiter.api.Assertions.assertEquals;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class SmokeTest {

    // Adres koşum anında verilir: aynı suite test ortamında da canlıda da koşar
    private static final String BASE = System.getProperty("baseUrl", "http://localhost:8080");
    private static final HttpClient CLIENT = HttpClient.newHttpClient();

    private int statusOf(String path) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create(BASE + path)).GET().build();
        return CLIENT.send(request, HttpResponse.BodyHandlers.discarding()).statusCode();
    }

    @Test
    @Tag("smoke") // kapı kontrolü: uygulama ayakta mı?
    void appIsUp() throws Exception {
        assertEquals(200, statusOf("/health"), "Uygulama ayakta değilse build teste kabul edilmez");
    }

    @Test
    @Tag("smoke") // kapı kontrolü: kullanıcı içeri girebiliyor mu?
    void loginPageOpens() throws Exception {
        assertEquals(200, statusOf("/login"), "Login açılmıyorsa hiçbir akış test edilemez");
    }
}

// Yalnızca smoke etiketli testleri koş (Maven Surefire + JUnit 5):
// mvn test -Dgroups=smoke -DbaseUrl=https://test.example.com`,
          en: `import static org.junit.jupiter.api.Assertions.assertEquals;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class SmokeTest {

    // The address is given at run time: the same suite runs on test and in production
    private static final String BASE = System.getProperty("baseUrl", "http://localhost:8080");
    private static final HttpClient CLIENT = HttpClient.newHttpClient();

    private int statusOf(String path) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create(BASE + path)).GET().build();
        return CLIENT.send(request, HttpResponse.BodyHandlers.discarding()).statusCode();
    }

    @Test
    @Tag("smoke") // gate check: is the application up?
    void appIsUp() throws Exception {
        assertEquals(200, statusOf("/health"), "If the app is not up, the build is not accepted for testing");
    }

    @Test
    @Tag("smoke") // gate check: can a user get in?
    void loginPageOpens() throws Exception {
        assertEquals(200, statusOf("/login"), "If login does not open, no flow can be tested");
    }
}

// Run only the smoke-tagged tests (Maven Surefire + JUnit 5):
// mvn test -Dgroups=smoke -DbaseUrl=https://test.example.com`
        }
      },
      {
        type: 'text',
        content: {
          tr: "Buradaki asıl fikir etiketlemedir: smoke testleri ayrı bir projede değil, aynı test kodunun içinde @Tag(\"smoke\") ile işaretlenir ve -Dgroups=smoke ile ayrıca koşulur. TestNG kullanıyorsan aynı iş @Test(groups = \"smoke\") ile yapılır; Playwright'ta test adına @smoke yazıp --grep @smoke ile, pytest'te @pytest.mark.smoke yazıp -m smoke ile koşarsın. Araç değişir, mantık aynıdır: kritik yolların küçük, hızlı ve ayrı çalıştırılabilen bir alt kümesi.",
          en: "The key idea here is tagging: smoke tests are not a separate project, they are marked with @Tag(\"smoke\") inside the same test code and run on their own with -Dgroups=smoke. With TestNG the same is done with @Test(groups = \"smoke\"); in Playwright you add @smoke to the test title and run --grep @smoke, in pytest you write @pytest.mark.smoke and run -m smoke. The tool changes, the logic stays: a small, fast, separately runnable subset of the critical paths."
        }
      },
      smokeStep,
      smokeOrder,
      smokePractice,
      smokeFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Smoke test nedir?', en: 'What is a smoke test?' },
            a: {
              tr: "Smoke test, yeni bir build'in en kritik işlevlerinin (uygulamanın açılması, login, ana işlem) çalışıp çalışmadığını dakikalar içinde kontrol eden küçük bir test setidir. Amacı hata avlamak değil, build'in detaylı teste kabul edilip edilmeyeceğine karar vermektir. Kritik bir kontrol kırmızıysa build reddedilir ve geliştiriciye döner.",
              en: "A smoke test is a small test set that checks within minutes whether a new build's most critical functions (app startup, login, the main transaction) work. Its purpose is not to hunt bugs but to decide whether the build is accepted for detailed testing. If a critical check fails, the build is rejected and goes back to the developer."
            }
          },
          {
            q: { tr: 'Smoke test ile sanity test arasındaki fark nedir?', en: 'What is the difference between smoke testing and sanity testing?' },
            a: {
              tr: "Smoke geniş ve sığdır: yeni bir build'de birçok kritik özelliğe yüzeysel dokunur ve build'i kabul etme kararını verir. Sanity dar ve odaklıdır: küçük bir düzeltmeden sonra yalnızca değişen alanın mantıklı çalışıp çalışmadığına bakar. ISTQB iki terimi çok yakın kabul eder ve şirketler farklı kullanır; bu yüzden amacı anlatmak, tanımı ezberlemekten daha güvenlidir.",
              en: "Smoke is wide and shallow: on a new build it touches many critical features lightly and decides whether to accept the build. Sanity is narrow and focused: after a small fix it checks only whether the changed area works sensibly. ISTQB treats the two terms as very close and companies use them differently, so explaining the purpose is safer than reciting a definition."
            }
          },
          {
            q: { tr: 'Smoke test otomatik mi olmalı?', en: 'Should smoke tests be automated?' },
            a: {
              tr: "Neredeyse her zaman evet. Smoke test her build'de, yani günde onlarca kez koşar; elle yapıldığında ya atlanır ya da gecikir ve kapı işlevini kaybeder. En yaygın kurulum, CI'ın deploy'dan hemen sonra smoke etiketli testleri koşması ve kırmızıda pipeline'ı durdurmasıdır. Canlıya çıkıştan sonra aynı suite production smoke olarak da koşturulur.",
              en: "Almost always, yes. A smoke test runs on every build, that is, dozens of times a day; done by hand it is either skipped or delayed and loses its gate function. The most common setup is CI running the smoke-tagged tests right after deploy and stopping the pipeline on red. After a production release the same suite runs again as a production smoke."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: "Yeni build test ortamına geldi ve smoke suite'teki login kontrolü kırmızı. Doğru hamle hangisi?",
          en: 'A new build has landed in the test environment and the login check in the smoke suite is red. What is the right move?'
        },
        options: [
          { id: 'a', text: { tr: "Detaylı teste başla, login hatasını sonra raporla.", en: 'Start detailed testing and report the login failure later.' } },
          { id: 'b', text: { tr: "Build'i reddet ve geliştiriciye geri gönder.", en: 'Reject the build and send it back to the developer.' } },
          { id: 'c', text: { tr: "Login testini smoke suite'ten çıkar ki pipeline geçsin.", en: 'Remove the login test from the smoke suite so the pipeline passes.' } },
          { id: 'd', text: { tr: "Önce regression suite'in tamamını koş, sonra karar ver.", en: 'Run the full regression suite first, then decide.' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Smoke testin tek işi kapı tutmaktır. Login çalışmıyorsa neredeyse hiçbir akış test edilemez; detaylı teste ya da saatler süren regression'a başlamak, zamanı açılmayan bir uygulamaya harcamak demektir. Testi suite'ten çıkarmak ise kapıyı söküp atmaktır.",
          en: "A smoke test's only job is to guard the gate. If login does not work, almost no flow can be tested; starting detailed testing or an hours-long regression run means spending time on an app that does not open. Removing the test from the suite is tearing the gate down."
        },
        retryQuestion: {
          question: {
            tr: "Ekibin smoke suite'i zamanla büyüdü ve artık 3 saat sürüyor. Asıl sorun nedir?",
            en: "The team's smoke suite has grown over time and now takes 3 hours. What is the real problem?"
          },
          options: [
            { id: 'a', text: { tr: 'Sorun yok; kapsam ne kadar genişse o kadar iyi.', en: 'There is no problem; the wider the scope, the better.' } },
            { id: 'b', text: { tr: "Suite kritik yolların ötesine büyümüş; ayrıntılı kontroller regression'a taşınmalı.", en: 'The suite has grown beyond the critical paths; detailed checks should move to regression.' } },
            { id: 'c', text: { tr: 'Smoke testler manuel yapılmalı.', en: 'Smoke tests should be done manually.' } },
            { id: 'd', text: { tr: 'Testler asla paralel koşmamalı.', en: 'Tests should never run in parallel.' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Smoke testin değeri hızından gelir: dakikalar içinde kabul ya da red kararı. 3 saatlik bir suite artık hızlı bir karar aracı değil, küçük bir regression koşusudur. Kritik yolları bırakıp gerisini regression suite'e taşımak kapıyı yeniden hızlandırır.",
            en: "A smoke test's value comes from its speed: an accept or reject decision within minutes. A 3-hour suite is no longer a quick decision tool but a small regression run. Keeping the critical paths and moving the rest to the regression suite makes the gate fast again."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: 'Geliştirici yalnızca arama filtresindeki bir hatayı düzeltti. Sen de sadece arama ekranına odaklanan kısa ve dar bir kontrol yapıyorsun. Bu kontrole sektörde en sık hangi ad verilir?',
          en: 'A developer fixed only a bug in the search filter. You do a short, narrow check focused only on the search screen. What is this check most often called in the industry?'
        },
        options: [
          { id: 'a', text: { tr: 'Smoke test', en: 'Smoke test' } },
          { id: 'b', text: { tr: 'Sanity test', en: 'Sanity test' } },
          { id: 'c', text: { tr: 'Load test', en: 'Load test' } },
          { id: 'd', text: { tr: 'Kullanıcı kabul testi (UAT)', en: 'User acceptance testing (UAT)' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Dar ve odaklı, küçük bir değişiklikten sonra yapılan kontrol sektörde çoğunlukla sanity diye anılır. Smoke ise yeni bir build'in geneline yüzeysel dokunur. ISTQB iki terimi çok yakın kabul ettiği için mülakatta tanımın yanında amacı da söylemek en güvenli cevaptır.",
          en: "A narrow, focused check after a small change is usually called sanity in the industry. Smoke touches a new build broadly and lightly. Because ISTQB treats the two terms as very close, giving the purpose along with the name is the safest interview answer."
        },
        retryQuestion: {
          question: {
            tr: 'Aşağıdakilerden hangisi smoke test için doğrudur?',
            en: 'Which of the following is true for a smoke test?'
          },
          options: [
            { id: 'a', text: { tr: 'Geniş ve sığdır: birçok kritik özelliğe yüzeysel dokunur.', en: 'It is wide and shallow: it touches many critical features lightly.' } },
            { id: 'b', text: { tr: 'Dar ve derindir: tek bir özelliğin tüm sınır değerlerini dener.', en: 'It is narrow and deep: it tries every boundary value of one feature.' } },
            { id: 'c', text: { tr: 'Yalnızca canlı ortamda koşulabilir.', en: 'It can only run in production.' } },
            { id: 'd', text: { tr: 'Yalnızca performansı ölçer.', en: 'It only measures performance.' } }
          ],
          correct: 'a',
          explanation: {
            tr: "Smoke test çok sayıda kritik özelliğe kısa birer kontrolle dokunur; derinlik değil genişlik arar. Tek bir özelliği sınır değerleriyle derinlemesine sınamak fonksiyonel testin işidir. Smoke hem test ortamında hem canlıda koşabilir ve performans ölçmez.",
            en: "A smoke test touches many critical features with one short check each; it looks for breadth, not depth. Probing one feature in depth with boundary values is the job of functional testing. Smoke can run both on test and in production, and it does not measure performance."
          }
        }
      }
    ]
  },

  // ── 6. REGRESSION ───────────────────────────────────────────────────────────
  {
    title: { tr: '🔁 Regresyon Testi (Regression): Değişiklik Başka Bir Yeri Bozdu mu?', en: '🔁 Regression Testing: Did the Change Break Something Else?' },
    seo: {
      title: { tr: "Regresyon Testi Nedir? Re-test Farkı, Örnekler", en: "What Is Regression Testing? Examples & Re-test" },
      description: {
        tr: "Regresyon testi, bir değişikliğin daha önce çalışan bölümleri bozup bozmadığını doğrular. Re-test farkı, seçim stratejileri, JUnit örneği ve alıştırmalar.",
        en: "Regression testing verifies that a change did not break parts that worked before. Re-test vs regression, selection strategies, a JUnit example and exercises."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🔁',
        content: {
          tr: "Banyonu yeniletiyorsun: usta yalnızca lavaboyu değiştiriyor. Ertesi gün mutfaktaki musluktan su gelmiyor — çünkü iki oda aynı ana boruyu paylaşıyordu ve usta vanayı kapatıp unutmuştu. Kimse mutfağa dokunmadı, ama mutfak bozuldu. Regression testi bu sürprizi aramaktır: değişikliğin dokunmadığı ama bağlı olduğu yerleri yeniden kontrol etmek. Peki değiştirdiğin yeri zaten test ettiysen, neden hiç dokunmadığın bir yeri test edesin? Çünkü yazılımda odalar boruyu paylaşır: ortak bir fonksiyon, bir tablo, bir API alanı. Java'dan bunu iyi bilirsin: bir sınıfın equals() ve hashCode() metodunu değiştirdiğinde derleyici hiçbir şey demez, ama o sınıfı HashMap anahtarı olarak kullanan ve senin hiç açmadığın bir servis, kayıtlarını artık bulamaz. QA işinde regression, \"küçük bir düzeltme\" ile canlıya çıkan ödeme hatası arasındaki tek ağdır — ve her değişiklikte tekrarlandığı için otomasyonun en çok kâr getirdiği yerdir.",
          en: "You are renovating your bathroom: the plumber replaces only the sink. The next day no water comes from the kitchen tap — because both rooms shared the same main pipe and the plumber closed the valve and forgot it. Nobody touched the kitchen, yet the kitchen broke. Regression testing is hunting for that surprise: re-checking the places the change did not touch but depends on. So if you already tested what you changed, why test a place you never touched? Because in software, rooms share pipes: a common function, a table, an API field. You know this well from Java: when you change a class's equals() and hashCode(), the compiler says nothing, but a service you never opened that uses that class as a HashMap key can no longer find its entries. In QA work, regression is the only net between a \"small fix\" and a checkout bug in production — and because it repeats on every change, it is where automation pays off most."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Regresyon Testi Nedir?', en: '📌 What Is Regression Testing?' }
      },
      {
        type: 'text',
        content: {
          tr: "Regression testi (Türkçede regresyon testi), bir değişiklikten sonra yazılımın daha önce çalışan bölümlerinin hâlâ çalıştığını doğrulayan testtir. ISTQB bunu değişiklikle ilgili test türlerinden biri olarak tanımlar: amaç, değişikliğin dokunulmayan alanlarda yeni bir defect yaratıp yaratmadığını ya da gizli kalmış bir defect'i ortaya çıkarıp çıkarmadığını bulmaktır. Değişiklik yalnızca kod değildir: yeni bir kütüphane sürümü, değişen config, yeni bir veritabanı ya da işletim sistemi güncellemesi de regression gerektirir.",
          en: "Regression testing verifies, after a change, that the parts of the software that worked before still work. ISTQB defines it as one of the change-related test types: the goal is to find whether the change introduced a new defect, or uncovered a hidden one, in areas that were not touched. A change is not only code: a new library version, a changed config, a new database or an operating system update also calls for regression."
        }
      },
      {
        type: 'text',
        content: {
          tr: "Değişiklikle ilgili ikinci test türü re-test'tir (ISTQB'de confirmation testing): bir bug düzeltildiğinde, o bug'ın kendi adımları tekrar koşulur ve düzeltmenin gerçekten çalıştığı doğrulanır. İkisi sık karıştırılır ama farklı soruları cevaplar ve biri öbürünün yerine geçmez: re-test \"düzeldi mi?\" diye sorar, regression \"başka bir şey bozuldu mu?\".",
          en: "The second change-related test type is the re-test (confirmation testing in ISTQB): when a bug is fixed, that bug's own steps are run again to confirm the fix really works. The two are often confused, but they answer different questions and one cannot replace the other: a re-test asks \"is it fixed?\", regression asks \"did anything else break?\"."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Özellik', en: 'Aspect' },
          { tr: 'Re-test (confirmation)', en: 'Re-test (confirmation)' },
          { tr: 'Regression', en: 'Regression' }
        ],
        rows: [
          [{ tr: 'Cevapladığı soru', en: 'Question it answers' }, { tr: 'Bug gerçekten düzeldi mi?', en: 'Is the bug really fixed?' }, { tr: 'Değişiklik başka bir yeri bozdu mu?', en: 'Did the change break anything else?' }],
          [{ tr: 'Neyi test eder', en: 'What it tests' }, { tr: 'Değişen kodu, bug\'ın kendi adımlarıyla', en: "The changed code, with the bug's own steps" }, { tr: 'Değişikliğin etkileyebileceği, dokunulmamış alanları', en: 'Untouched areas the change could affect' }],
          [{ tr: 'Test senaryoları', en: 'Test cases' }, { tr: 'Önceden bilinir: bug raporundaki adımlar', en: 'Known in advance: the steps in the bug report' }, { tr: 'Etki analizi ve risk ile seçilir', en: 'Selected by impact analysis and risk' }],
          [{ tr: 'Sonuç kırmızıysa', en: 'If it fails' }, { tr: 'Bug yeniden açılır', en: 'The bug is reopened' }, { tr: 'Yeni bir bug açılır', en: 'A new bug is filed' }],
          [{ tr: 'Otomasyon', en: 'Automation' }, { tr: 'Tek seferlik olabilir; sonra regression\'a eklenir', en: 'Can be one-off; then it joins regression' }, { tr: 'Her değişiklikte tekrarlandığı için otomasyon adayı', en: 'An automation candidate because it repeats on every change' }]
        ]
      },
      {
        type: 'heading',
        text: { tr: '🎚️ Her Şeyi Her Seferinde Koşamazsın: Seçim Stratejileri', en: '🎚️ You Cannot Run Everything Every Time: Selection Strategies' }
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          { icon: '🧱', label: { tr: 'Hepsini koş (retest all)', en: 'Run everything (retest all)' }, desc: { tr: 'En güvenli ama en yavaş yol. Suite gece ya da release öncesinde koşar; her commit\'te beklemek ekibi yavaşlatır.', en: 'The safest but slowest path. The suite runs nightly or before a release; waiting for it on every commit slows the team down.' } },
          { icon: '🔍', label: { tr: 'Etkiye göre seç', en: 'Select by impact' }, desc: { tr: 'Değişen kodu kullanan alanların testleri seçilir. Ortak bir fonksiyon değiştiyse ona bağlı her ekran listeye girer.', en: 'Tests for the areas that use the changed code are selected. If a shared function changed, every screen depending on it joins the list.' } },
          { icon: '⚖️', label: { tr: 'Riske göre önceliklendir', en: 'Prioritise by risk' }, desc: { tr: 'Bozulursa en çok zarar verecek akışlar (ödeme, login, veri kaybı) her koşumda en önce koşar.', en: 'The flows that would hurt most if broken (payment, login, data loss) run first in every run.' } },
          { icon: '🧹', label: { tr: 'Suite\'i bakımda tut', en: 'Keep the suite maintained' }, desc: { tr: 'Aynı testler zamanla yeni hata bulmaz (pesticide paradox). Kaçan her bug için bir test eklenir, değeri kalmayan ve flaky testler ayıklanır.', en: 'The same tests stop finding new bugs over time (pesticide paradox). A test is added for every escaped bug, and worthless or flaky tests are weeded out.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile Regression Testi: Yan Etkiyi Sabitle', en: '☕ Regression Testing in Java: Pin the Side Effect' }
      },
      {
        type: 'code',
        topicId: 'wit-regression-test',
        language: 'java',
        code: {
          tr: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class CheckoutRegressionTest {

    @Test
    @Tag("regression") // ödeme akışını korur: kupon kodu değişse de bu kural değişmez
    @Tag("checkout")   // alan etiketi: ödeme koduna dokunan değişiklikte seçilir
    void vatIsAppliedAfterTheDiscount() {
        Cart cart = new Cart();
        cart.add(new Item("Klavye", 100.00));
        cart.applyCoupon("SAVE10"); // 10 TL sabit indirim

        // KDV (%20) indirimden SONRA uygulanır: (100 - 10) * 1.20 = 108.00
        // Sıra ters dönerse: 100 * 1.20 - 10 = 110.00 ve müşteri fazla öder
        assertEquals(108.00, cart.total(), 0.001);
    }
}

// Ödeme koduna dokunan commit'te: smoke + etkilenen alan (JUnit 5 etiket ifadesi)
// mvn test -Dgroups="smoke | checkout"
// Her gece: suite'in tamamı
// mvn test -Dgroups="smoke | regression"`,
          en: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class CheckoutRegressionTest {

    @Test
    @Tag("regression") // guards the checkout flow: this rule holds even if the coupon code changes
    @Tag("checkout")   // area tag: selected when a change touches checkout code
    void vatIsAppliedAfterTheDiscount() {
        Cart cart = new Cart();
        cart.add(new Item("Keyboard", 100.00));
        cart.applyCoupon("SAVE10"); // fixed discount of 10

        // VAT (20%) is applied AFTER the discount: (100 - 10) * 1.20 = 108.00
        // If the order flips: 100 * 1.20 - 10 = 110.00 and the customer overpays
        assertEquals(108.00, cart.total(), 0.001);
    }
}

// On a commit touching checkout code: smoke + the affected area (JUnit 5 tag expression)
// mvn test -Dgroups="smoke | checkout"
// Every night: the full suite
// mvn test -Dgroups="smoke | regression"`
        }
      },
      {
        type: 'text',
        content: {
          tr: "Bu test kupon kodunu değil, bir iş kuralını korur: KDV indirimden sonra hesaplanır. Kupon fonksiyonuna dokunan herhangi biri bu sırayı bozarsa, ödeme sayfasını hiç açmamış olsa bile test kırmızıya döner. İyi bir regression testi tam olarak budur: geçmişte çalışan bir davranışı sabitler ve onu bozan değişikliği, yazanın aklına gelmese bile yakalar. Kaçan her bug'dan sonra onu yakalayacak bir test eklemek, suite'in zamanla gerçek risklerle büyümesini sağlar.",
          en: "This test does not guard the coupon code but a business rule: VAT is calculated after the discount. If anyone touching the coupon function breaks that order, the test turns red even if they never opened the checkout page. That is exactly what a good regression test is: it pins a behaviour that worked in the past and catches the change that breaks it, even when its author never thought of it. Adding a test that would catch every escaped bug makes the suite grow with real risks over time."
        }
      },
      regressionStep,
      regressionOrder,
      regressionPractice,
      regressionFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Regresyon testi nedir?', en: 'What is regression testing?' },
            a: {
              tr: "Regresyon (regression) testi, bir kod, config ya da ortam değişikliğinden sonra yazılımın daha önce çalışan bölümlerinin hâlâ çalıştığını doğrulayan testtir. Amacı, değişikliğin dokunulmayan alanlarda yarattığı yan etkileri bulmaktır. Her değişiklikte tekrarlandığı için genellikle otomatikleştirilir ve CI'da koşar.",
              en: "Regression testing verifies, after a code, config or environment change, that the parts of the software that worked before still work. Its purpose is to find side effects the change created in untouched areas. Because it repeats on every change, it is usually automated and runs in CI."
            }
          },
          {
            q: { tr: 'Regresyon testi ile re-test arasındaki fark nedir?', en: 'What is the difference between regression testing and re-testing?' },
            a: {
              tr: "Re-test (confirmation testing), düzeltilen bug'ın kendi adımlarını tekrar koşar ve düzeltmenin çalıştığını doğrular. Regression ise değişikliğin başka, dokunulmamış alanları bozup bozmadığına bakar. Re-test \"düzeldi mi?\", regression \"başka bir şey bozuldu mu?\" sorusunu cevaplar; ikisi de gereklidir.",
              en: "A re-test (confirmation testing) reruns the fixed bug's own steps and confirms the fix works. Regression checks whether the change broke other, untouched areas. A re-test answers \"is it fixed?\", regression answers \"did anything else break?\"; both are needed."
            }
          },
          {
            q: { tr: "Hangi testler regression suite'e girmeli?", en: 'Which tests should go into a regression suite?' },
            a: {
              tr: "Bozulursa en çok zarar verecek iş akışları (ödeme, login, veri kaydı), sık değişen kodun etrafındaki alanlar ve geçmişte kaçmış her bug için yazılan testler. Değeri kalmayan, sürekli flaky olan ya da artık var olmayan bir davranışı test eden senaryolar düzenli olarak ayıklanır; yoksa suite yavaşlar ve kırmızılarına güvenilmez hâle gelir.",
              en: "The business flows that would hurt most if broken (payment, login, saving data), the areas around frequently changing code, and a test for every bug that escaped in the past. Scenarios that have lost their value, are constantly flaky or test behaviour that no longer exists are weeded out regularly; otherwise the suite slows down and its reds can no longer be trusted."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: "Bug #482 düzeltildi ve re-test geçti. Neden yine de regression koşarsın?",
          en: 'Bug #482 was fixed and the re-test passed. Why do you still run regression?'
        },
        options: [
          { id: 'a', text: { tr: 'Re-test yanlış sonuç vermiş olabileceği için.', en: 'Because the re-test may have given a wrong result.' } },
          { id: 'b', text: { tr: 'Düzeltme, aynı kodu kullanan ama dokunulmayan alanları bozmuş olabileceği için.', en: 'Because the fix may have broken untouched areas that use the same code.' } },
          { id: 'c', text: { tr: 'Regression, re-test\'ten daha hızlı olduğu için.', en: 'Because regression is faster than a re-test.' } },
          { id: 'd', text: { tr: 'Bug kapanmadan önce doldurulması gereken bir formalite olduğu için.', en: 'Because it is a formality required before closing the bug.' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Re-test yalnızca değişen yere bakar ve orada başarılıdır. Ama değişen kod ortak bir fonksiyonsa, onu kullanan başka ekranlar da etkilenir. Regression tam olarak bu görünmeyen etkiyi arar.",
          en: 'A re-test looks only at the changed area and succeeds there. But if the changed code is a shared function, other screens that use it are affected too. Regression hunts for exactly that invisible effect.'
        },
        retryQuestion: {
          question: {
            tr: 'Re-test ile regression testi arasındaki doğru ayrım hangisidir?',
            en: 'Which is the correct distinction between a re-test and regression testing?'
          },
          options: [
            { id: 'a', text: { tr: 'Aynı şeyin iki farklı adıdır.', en: 'They are two names for the same thing.' } },
            { id: 'b', text: { tr: 'Re-test düzeltmenin çalıştığını, regression değişikliğin başka yeri bozmadığını doğrular.', en: 'A re-test confirms the fix works; regression confirms the change did not break anything else.' } },
            { id: 'c', text: { tr: 'Re-test her zaman otomatik, regression her zaman manueldir.', en: 'A re-test is always automated, regression is always manual.' } },
            { id: 'd', text: { tr: 'Regression yalnızca yeni özellikler için koşulur.', en: 'Regression is run only for new features.' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Re-test \"düzeldi mi?\", regression \"başka bir şey bozuldu mu?\" sorusunu cevaplar. Otomasyon ikisinde de mümkündür; regression ise yalnızca yeni özelliklerde değil, düzeltmelerde, config ve ortam değişikliklerinde de koşar.",
            en: "A re-test answers \"is it fixed?\", regression answers \"did anything else break?\". Both can be automated; and regression runs not only for new features but also after fixes, config and environment changes."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: "Regression suite'in tamamı 4 saat sürüyor ve ekip her commit'te sonuç bekliyor. En sağlıklı yaklaşım hangisi?",
          en: 'The full regression suite takes 4 hours and the team waits for results on every commit. What is the healthiest approach?'
        },
        options: [
          { id: 'a', text: { tr: 'Regression\'ı tamamen bırakmak.', en: 'Dropping regression entirely.' } },
          { id: 'b', text: { tr: 'Her commit\'te riskli ve etkilenen alt kümeyi, tamamını her gece koşmak.', en: 'Running the risky, affected subset on every commit and the full suite every night.' } },
          { id: 'c', text: { tr: 'Yalnızca release öncesinde bir kez manuel koşmak.', en: 'Running it manually once, only before a release.' } },
          { id: 'd', text: { tr: 'Kırmızı olan testleri silmek.', en: 'Deleting the tests that are red.' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Hız ile güvenlik arasındaki dengeyi seçim stratejisi kurar: risk ve etkiye göre seçilen alt küme her commit'te dakikalar içinde geri bildirim verir, tam suite gece kalan boşluğu kapatır. Regression'ı bırakmak ya da kırmızıları silmek ağı tamamen kaldırır.",
          en: "A selection strategy strikes the balance between speed and safety: a subset chosen by risk and impact gives feedback within minutes on every commit, and the full nightly suite closes the remaining gap. Dropping regression or deleting the reds removes the net entirely."
        },
        retryQuestion: {
          question: {
            tr: "6 aydır hiç güncellenmeyen ve her koşumda yeşil olan bir regression suite neyi işaret eder?",
            en: 'What does a regression suite that has not been updated for 6 months and is green on every run point to?'
          },
          options: [
            { id: 'a', text: { tr: 'Uygulamada hiç hata kalmadığını.', en: 'That no bugs are left in the application.' } },
            { id: 'b', text: { tr: 'Pesticide paradox\'u: aynı testler artık yeni hata bulmuyor; suite yeni risklerle güncellenmeli.', en: 'The pesticide paradox: the same tests no longer find new bugs; the suite must be updated with new risks.' } },
            { id: 'c', text: { tr: 'Testlerin gereğinden hızlı olduğunu.', en: 'That the tests are too fast.' } },
            { id: 'd', text: { tr: 'Daha az test yazılması gerektiğini.', en: 'That fewer tests should be written.' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Sürekli yeşil bir suite, uygulamanın hatasız olduğunu değil, testlerin yalnızca eski yolları yokladığını gösterebilir. Yeni özellikler ve kaçan bug'lar için test eklenmezse suite zamanla bir güvenlik hissine dönüşür, gerçek bir ağa değil.",
            en: "A suite that is always green may show not that the application is bug-free but that the tests only probe old paths. If tests are not added for new features and escaped bugs, the suite turns into a feeling of safety over time rather than a real net."
          }
        }
      }
    ]
  },

  // ── 7. BLACK-BOX & WHITE-BOX ────────────────────────────────────────────────
  {
    title: { tr: '⬛ Kara Kutu ve Beyaz Kutu Testi: Neye Bakarak Test Ediyorsun?', en: '⬛ Black-Box and White-Box Testing: What Are You Testing Against?' },
    seo: {
      title: { tr: "Kara Kutu ve Beyaz Kutu Testi Nedir? Farkları", en: "Black-Box vs White-Box Testing: Differences" },
      description: {
        tr: "Kara kutu testi gereksinimden, beyaz kutu testi kodun iç yapısından tasarlanır. Farkları, statement ve branch coverage, JUnit örneği ve alıştırmalar.",
        en: "Black-box tests are designed from the requirement, white-box tests from the code's internal structure. Differences, statement vs branch coverage and a JUnit example."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '⬛',
        content: {
          tr: "Bir arabayı iki kişi muayene ediyor. Biri müşteri gibi davranır: kontağı çevirir, frene basar, 0'dan 100'e hızlanır, kaputu hiç açmaz — yalnızca aracın söz verdiği şeyi yapıp yapmadığına bakar. Öbürü tamirci: kaputu açar, her hortumu ve kabloyu izler, bir parçanın hiç kullanılmadığını fark eder. Kara kutu testi ilk kişidir, beyaz kutu testi ikincisi. Peki kodu okuyabiliyorken neden gözünü kapatıp yalnızca gereksinime bakarak test edesin? Çünkü kodu okuyan kişi, kodun YAZDIĞI şeyi test eder; hiç yazılmamış bir kuralın eksikliğini kodda göremezsin. Java'dan bir benzetme: bir interface'in sözleşmesine (Javadoc'una) göre test yazmak kara kutu, implementasyon sınıfının içindeki her if'i çalıştıran test yazmak beyaz kutudur — List arayüzünü test eden biri ArrayList'in iç dizisini bilmek zorunda değildir. QA işinde bu ayrım, kimin neyi kaçırdığını belirler: kara kutu eksik özelliği, beyaz kutu test edilmemiş ve belgesiz kodu bulur; yalnızca birine güvenen ekip ötekinin göremediği hatayı canlıya taşır.",
          en: "Two people inspect a car. One behaves like a customer: turns the key, brakes, accelerates from 0 to 100 and never opens the bonnet — they only check whether the car does what it promised. The other is a mechanic: opens the bonnet, follows every hose and cable, and notices a part that is never used. Black-box testing is the first person, white-box testing the second. So when you can read the code, why close your eyes and test only from the requirement? Because whoever reads the code tests what the code SAYS; you cannot see a rule that was never written by reading the code. A Java analogy: writing tests against an interface's contract (its Javadoc) is black-box, writing tests that execute every if inside the implementation class is white-box — someone testing the List interface does not need to know ArrayList's internal array. In QA work this split decides who misses what: black-box finds the missing feature, white-box finds untested and undocumented code; a team that trusts only one ships to production the bug the other could have seen."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Kara Kutu Testi Nedir?', en: '📌 What Is Black-Box Testing?' }
      },
      {
        type: 'text',
        content: {
          tr: "Kara kutu (black-box) testi, testleri sistemin iç yapısına bakmadan, yalnızca belirtilen davranıştan — gereksinim, user story, kabul kriteri, API sözleşmesi — tasarlamaktır. Test eden kişi girdiyi verir, çıktıyı beklenen sonuçla karşılaştırır. ISTQB bunlara specification-based (belirtime dayalı) teknikler de der. En bilinen dört teknik: equivalence partitioning, boundary value analysis, decision table testing ve state transition testing. Kara kutu testi her test seviyesinde kullanılabilir; manuel testin büyük kısmı ve UI/API otomasyonunun çoğu bu bakış açısıyla yazılır.",
          en: "Black-box testing means designing tests from the specified behaviour — requirement, user story, acceptance criteria, API contract — without looking at the system's internal structure. The tester provides the input and compares the output with the expected result. ISTQB also calls these specification-based techniques. The four best-known techniques are equivalence partitioning, boundary value analysis, decision table testing and state transition testing. Black-box testing can be used at every test level; most manual testing and most UI/API automation are written from this point of view."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Beyaz Kutu Testi Nedir?', en: '📌 What Is White-Box Testing?' }
      },
      {
        type: 'text',
        content: {
          tr: "Beyaz kutu (white-box) testi, testleri kodun iç yapısından — satırlardan, kararlardan, dallardan — tasarlamaktır; ISTQB'de structure-based (yapıya dayalı) teknikler diye geçer. Başarısı coverage ile ölçülür: statement coverage çalışan satırların, branch coverage ise çalışan karar çıkışlarının (if'in doğru ve yanlış dalı gibi) oranıdır. %100 branch coverage, %100 statement coverage'ı da kapsar; tersi doğru değildir. Java'da bunu JaCoCo ölçer, Python'da coverage.py, JavaScript/TypeScript'te Istanbul (nyc) ya da Playwright'ın coverage API'si. Gri kutu (grey-box) ise sektörde kullanılan ama ISTQB'de ayrı bir teknik olmayan bir terimdir: kodu değil ama veritabanı şemasını, API'nin iç akışını ya da log'ları bilerek kara kutu testi tasarlamak.",
          en: "White-box testing means designing tests from the code's internal structure — lines, decisions, branches; ISTQB calls these structure-based techniques. Success is measured with coverage: statement coverage is the share of lines executed, branch coverage the share of decision outcomes executed (such as the true and false branch of an if). 100% branch coverage implies 100% statement coverage; the reverse is not true. In Java JaCoCo measures it, in Python coverage.py, in JavaScript/TypeScript Istanbul (nyc) or Playwright's coverage API. Grey-box is an industry term, not a separate technique in ISTQB: designing black-box tests while knowing not the code but the database schema, the API's internal flow or the logs."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Özellik', en: 'Aspect' },
          { tr: 'Kara kutu (black-box)', en: 'Black-box' },
          { tr: 'Beyaz kutu (white-box)', en: 'White-box' }
        ],
        rows: [
          [{ tr: 'Testin kaynağı', en: 'Test basis' }, { tr: 'Gereksinim, user story, API sözleşmesi', en: 'Requirement, user story, API contract' }, { tr: 'Kaynak kod, kararlar, dallar', en: 'Source code, decisions, branches' }],
          [{ tr: 'Kodu bilmek gerekir mi?', en: 'Do you need to know the code?' }, { tr: 'Hayır', en: 'No' }, { tr: 'Evet', en: 'Yes' }],
          [{ tr: 'Teknikler', en: 'Techniques' }, { tr: 'Equivalence partitioning, boundary value, decision table, state transition', en: 'Equivalence partitioning, boundary value, decision table, state transition' }, { tr: 'Statement testing, branch testing', en: 'Statement testing, branch testing' }],
          [{ tr: 'Ölçüt', en: 'Measure' }, { tr: 'Gereksinim kapsamı (hangi kural test edildi?)', en: 'Requirement coverage (which rule was tested?)' }, { tr: 'Kod kapsamı (statement / branch coverage)', en: 'Code coverage (statement / branch coverage)' }],
          [{ tr: 'İyi bulduğu', en: 'Good at finding' }, { tr: 'Eksik ya da yanlış uygulanmış kural', en: 'A missing or wrongly implemented rule' }, { tr: 'Hiç çalışmamış, belgesiz ya da ölü kod', en: 'Code that never ran, undocumented or dead code' }],
          [{ tr: 'Göremediği', en: 'Blind to' }, { tr: 'Gereksinimde olmayan gizli kod yolları', en: 'Hidden code paths not in the requirement' }, { tr: 'Hiç yazılmamış bir gereksinim', en: 'A requirement that was never written' }],
          [{ tr: 'Tipik sahibi', en: 'Typical owner' }, { tr: 'QA, test mühendisi', en: 'QA, test engineer' }, { tr: 'Geliştirici, SDET (unit test)', en: 'Developer, SDET (unit tests)' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          { icon: '🧺', label: { tr: 'Equivalence partitioning', en: 'Equivalence partitioning' }, desc: { tr: 'Aynı davranışı bekleyen girdileri gruplar ve her gruptan bir temsilci dener. Sınır Değer & Eşdeğer Bölümleme sekmesinde ayrıntılı.', en: 'Groups inputs expected to behave the same and tries one representative per group. Covered in detail in the Boundary Values & Partitions tab.' } },
          { icon: '📏', label: { tr: 'Boundary value analysis', en: 'Boundary value analysis' }, desc: { tr: 'Grupların kenarlarını dener: 17/18 ve 65/66 gibi. Hataların en sık saklandığı yer.', en: 'Tries the edges of the groups, such as 17/18 and 65/66. Where bugs hide most often.' } },
          { icon: '🧮', label: { tr: 'Decision table', en: 'Decision table' }, desc: { tr: 'Birden fazla koşulun birleşimini tabloya döker: premium mu, sepet 500 üstü mü, kupon var mı? Her satır bir test olur.', en: 'Puts combinations of several conditions into a table: premium or not, cart above 500 or not, coupon or not? Each row becomes a test.' } },
          { icon: '🔄', label: { tr: 'State transition', en: 'State transition' }, desc: { tr: 'Durumlar arası geçişleri test eder: ödenmemiş bir sipariş kargolanabilir mi? İzin verilmeyen geçişler de test edilir.', en: 'Tests transitions between states: can an unpaid order be shipped? Forbidden transitions are tested too.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile: Aynı Fonksiyona İki Bakış', en: '☕ In Java: Two Views of the Same Function' }
      },
      {
        type: 'code',
        topicId: 'wit-black-white-box',
        language: 'java',
        code: {
          tr: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class ShippingRule {

    // Gereksinim: premium üyeye ya da 500 TL ve üzeri sepete kargo ücretsiz, diğerlerine 50 TL
    static int shippingFee(int cartTotal, boolean premium) {
        int fee = 50;
        if (premium || cartTotal >= 500) {
            fee = 0;
        }
        return fee;
    }
}

class ShippingRuleTest {

    @Test // bu tek test her SATIRI çalıştırır: statement coverage %100
    void premiumMemberShipsFree() {
        assertEquals(0, ShippingRule.shippingFee(100, true));
    }

    @Test // if'in YANLIŞ dalı: bu test olmadan branch coverage %50 kalır
    void smallCartPaysShipping() {
        assertEquals(50, ShippingRule.shippingFee(499, false));
    }

    @Test // kara kutu bakışı: gereksinimdeki sınır, kodu okumadan bulunur
    void cartOfExactly500ShipsFree() {
        assertEquals(0, ShippingRule.shippingFee(500, false));
    }
}

// Kapsamı ölç (JaCoCo Maven eklentisi pom.xml'de tanımlıysa):
// mvn test jacoco:report   → target/site/jacoco/index.html`,
          en: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class ShippingRule {

    // Requirement: free shipping for premium members or carts of 500 or more, otherwise 50
    static int shippingFee(int cartTotal, boolean premium) {
        int fee = 50;
        if (premium || cartTotal >= 500) {
            fee = 0;
        }
        return fee;
    }
}

class ShippingRuleTest {

    @Test // this single test runs EVERY line: statement coverage 100%
    void premiumMemberShipsFree() {
        assertEquals(0, ShippingRule.shippingFee(100, true));
    }

    @Test // the FALSE branch of the if: without it branch coverage stays at 50%
    void smallCartPaysShipping() {
        assertEquals(50, ShippingRule.shippingFee(499, false));
    }

    @Test // black-box view: the boundary in the requirement is found without reading the code
    void cartOfExactly500ShipsFree() {
        assertEquals(0, ShippingRule.shippingFee(500, false));
    }
}

// Measure coverage (if the JaCoCo Maven plugin is configured in pom.xml):
// mvn test jacoco:report   → target/site/jacoco/index.html`
        }
      },
      {
        type: 'text',
        content: {
          tr: "İlk iki test beyaz kutu bakışıyla yazıldı: biri if'in doğru, öbürü yanlış dalını çalıştırıyor ve branch coverage %100 oluyor. Ama biri >= yerine > yazsa ikisi de yeşil kalır. Üçüncü test kodu hiç okumadan, yalnızca gereksinimdeki \"500 TL ve üzeri\" ifadesinden doğdu ve tam olarak o hatayı yakalar. Ders şudur: coverage hangi kodun çalıştığını söyler, doğru çalıştığını söylemez.",
          en: "The first two tests were written with a white-box view: one runs the true branch of the if, the other the false branch, and branch coverage reaches 100%. But if someone wrote > instead of >=, both would stay green. The third test was born without reading the code at all, only from \"500 or more\" in the requirement, and catches exactly that bug. The lesson: coverage tells you which code ran, not that it ran correctly."
        }
      },
      boxTestingStep,
      boxTestingOrder,
      boxTestingPractice,
      boxTestingFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Kara kutu testi nedir?', en: 'What is black-box testing?' },
            a: {
              tr: "Kara kutu testi, testlerin sistemin iç yapısına bakılmadan yalnızca gereksinim, user story ya da API sözleşmesi gibi belirtilen davranıştan tasarlanmasıdır. Test eden kişi girdiyi verir ve çıktıyı beklenen sonuçla karşılaştırır. Equivalence partitioning, boundary value analysis, decision table ve state transition en bilinen kara kutu teknikleridir.",
              en: "Black-box testing means designing tests only from the specified behaviour, such as a requirement, user story or API contract, without looking at the system's internal structure. The tester provides the input and compares the output with the expected result. Equivalence partitioning, boundary value analysis, decision tables and state transition are the best-known black-box techniques."
            }
          },
          {
            q: { tr: 'Beyaz kutu testi nedir?', en: 'What is white-box testing?' },
            a: {
              tr: "Beyaz kutu testi, testlerin kodun iç yapısından — satırlar, kararlar ve dallar — tasarlanmasıdır. Başarısı statement coverage ve branch coverage gibi kod kapsamı ölçütleriyle ölçülür; Java'da bunu genellikle JaCoCo raporlar. %100 coverage kodun hatasız olduğunu göstermez, yalnızca her satırın ya da dalın en az bir kez çalıştığını gösterir.",
              en: "White-box testing means designing tests from the code's internal structure — lines, decisions and branches. Its success is measured with code coverage measures such as statement coverage and branch coverage; in Java JaCoCo usually reports it. 100% coverage does not show the code is bug-free, only that every line or branch ran at least once."
            }
          },
          {
            q: { tr: 'Gri kutu testi nedir?', en: 'What is grey-box testing?' },
            a: {
              tr: "Gri kutu testi, kaynak kodu okumadan ama sistemin iç yapısının bir kısmını — veritabanı şeması, API'nin iç akışı, log'lar — bilerek test tasarlamaktır. Örneğin arayüzden bir sipariş verip sonucu veritabanında SQL ile doğrulamak gri kutu bir yaklaşımdır. Sektörde yaygın bir terimdir ama ISTQB'de ayrı bir teknik olarak tanımlanmaz.",
              en: "Grey-box testing means designing tests without reading the source code but with partial knowledge of the system's internals — database schema, the API's internal flow, logs. For example, placing an order through the UI and verifying the result in the database with SQL is a grey-box approach. It is a common industry term but is not defined as a separate technique in ISTQB."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: 'Kargo kuralının testleri statement coverage\'ı %100 yapıyor, yine de canlıda 500 TL\'lik sepetlerden kargo ücreti alındı. Bu nasıl mümkün?',
          en: 'The shipping rule\'s tests reach 100% statement coverage, yet in production carts of exactly 500 were charged for shipping. How is that possible?'
        },
        options: [
          { id: 'a', text: { tr: 'Coverage aracı yanlış ölçmüştür.', en: 'The coverage tool measured wrongly.' } },
          { id: 'b', text: { tr: 'Coverage hangi satırın çalıştığını söyler, doğru çalıştığını değil; 500 sınırını deneyen test yoktu.', en: 'Coverage tells which lines ran, not that they ran correctly; no test tried the 500 boundary.' } },
          { id: 'c', text: { tr: '%100 statement coverage her hatayı yakalar, sorun canlı ortamdadır.', en: '100% statement coverage catches every bug, so the problem is in production.' } },
          { id: 'd', text: { tr: 'Branch coverage da %100 olsaydı hata kesinlikle yakalanırdı.', en: 'If branch coverage were also 100%, the bug would certainly have been caught.' } }
        ],
        correct: 'b',
        explanation: {
          tr: ">= yerine > yazılan bir koşulda her satır yine çalışır, hatta her iki dal da çalışabilir. Hata ancak tam sınırdaki değer (500) denenince görünür. Bu yüzden coverage bir boşluk dedektörüdür, doğruluk kanıtı değil; sınırı bulan kara kutu tekniğidir.",
          en: "With > written instead of >=, every line still runs, and both branches may run too. The bug only shows when the exact boundary value (500) is tried. That is why coverage is a gap detector, not proof of correctness; it is the black-box technique that finds the boundary."
        },
        retryQuestion: {
          question: {
            tr: 'Beyaz kutu test tasarımı için hangi bilgi gereklidir?',
            en: 'What information is needed to design white-box tests?'
          },
          options: [
            { id: 'a', text: { tr: 'Yalnızca kullanıcı arayüzünün ekran görüntüleri.', en: 'Only screenshots of the user interface.' } },
            { id: 'b', text: { tr: 'Kodun iç yapısı: satırlar, kararlar ve dallar.', en: 'The internal structure of the code: lines, decisions and branches.' } },
            { id: 'c', text: { tr: 'Yalnızca kabul kriterleri.', en: 'Only the acceptance criteria.' } },
            { id: 'd', text: { tr: 'Yalnızca performans ölçümleri.', en: 'Only performance measurements.' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Beyaz kutu testleri kodun yapısından türetilir: hangi satırın, hangi if dalının çalışacağına bakarak test seçilir. Kabul kriterleri ve ekranlar kara kutu tasarımının girdisidir.",
            en: "White-box tests are derived from the code's structure: tests are chosen by looking at which line and which if branch will run. Acceptance criteria and screens are inputs for black-box design."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: 'Gereksinimde "hafta sonu kargo herkese ücretsiz" yazıyor ama geliştirici bu kuralı hiç kodlamamış. Bu eksikliği hangisi yakalayabilir?',
          en: 'The requirement says "shipping is free for everyone at weekends" but the developer never coded this rule. Which one can catch this gap?'
        },
        options: [
          { id: 'a', text: { tr: 'Branch coverage raporu', en: 'The branch coverage report' } },
          { id: 'b', text: { tr: 'Gereksinimden tasarlanan kara kutu testi', en: 'A black-box test designed from the requirement' } },
          { id: 'c', text: { tr: 'Statement coverage raporu', en: 'The statement coverage report' } },
          { id: 'd', text: { tr: 'Hiçbiri; yazılmamış kod test edilemez', en: 'None; code that was never written cannot be tested' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Coverage yalnızca var olan kodu ölçebilir; hiç yazılmamış bir dal raporda görünmez, coverage %100 bile olabilir. Gereksinimden yola çıkan bir test ise cumartesi günü sipariş verir, 0 TL bekler ve 50 TL görünce kırmızıya döner.",
          en: "Coverage can only measure code that exists; a branch that was never written does not appear in the report, and coverage may even be 100%. A test that starts from the requirement places an order on a Saturday, expects 0 and turns red when it sees 50."
        },
        retryQuestion: {
          question: {
            tr: 'Kodda gereksinimde hiç geçmeyen bir "STAFF" kuponu dalı var. Bunu fark etmenin en kolay yolu hangisi?',
            en: 'The code has a "STAFF" coupon branch that is not in the requirement anywhere. What is the easiest way to notice it?'
          },
          options: [
            { id: 'a', text: { tr: 'Coverage raporunda hiç çalışmamış dalları incelemek', en: 'Reviewing branches that never ran in the coverage report' } },
            { id: 'b', text: { tr: 'Gereksinimden yeni kara kutu testleri türetmek', en: 'Deriving new black-box tests from the requirement' } },
            { id: 'c', text: { tr: 'Smoke testi tekrar koşmak', en: 'Running the smoke test again' } },
            { id: 'd', text: { tr: 'Load test yapmak', en: 'Running a load test' } }
          ],
          correct: 'a',
          explanation: {
            tr: "Gereksinimde olmayan bir kuralı gereksinimden test türeterek bulamazsın. Coverage raporu ise o dalı \"hiç çalışmadı\" diye işaretler ve şu soruyu sordurur: bu kod neden var, belgelenmemiş bir kural mı, unutulmuş bir arka kapı mı?",
            en: "You cannot find a rule that is not in the requirement by deriving tests from the requirement. The coverage report marks that branch as \"never ran\" and makes you ask: why does this code exist, is it an undocumented rule or a forgotten back door?"
          }
        }
      }
    ]
  },

  // ── 8. BOUNDARY VALUE & EQUIVALENCE PARTITIONING ────────────────────────────
  {
    title: { tr: '📏 Sınır Değer Analizi ve Eşdeğer Bölümleme (Equivalence Partitioning)', en: '📏 Boundary Value Analysis and Equivalence Partitioning' },
    seo: {
      title: { tr: "Sınır Değer Analizi ve Eşdeğer Bölümleme Örneği", en: "Boundary Value Analysis & Equivalence Classes" },
      description: {
        tr: "Sınır değer analizi ve equivalence partitioning ile az testle çok hata yakala. 18–65 yaş örneği, 2 ve 3 değerli sınır değerleri, JUnit testi ve alıştırmalar.",
        en: "Catch more bugs with fewer tests using boundary value analysis and equivalence partitioning. An 18–65 age example, 2-value and 3-value boundaries and a JUnit test."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '📏',
        content: {
          tr: "Bir lunaparktaki boy ölçme çubuğunu düşün: \"120 cm ve üstü binebilir\". Görevli 90 cm'lik bir çocuğu ve 180 cm'lik bir yetişkini ölçmekle kuralı test etmiş olmaz; ikisi de belli sonucu verir. Asıl soru 119 ve 120 cm'liklerde başlar: çubuk doğru yere mi çakılmış, \"üstü\" 120'yi kapsıyor mu? Equivalence partitioning sana \"aynı sonucu bekleyen herkesi tek tek ölçme, gruptan birini ölç\" der; boundary value analysis ise \"en çok yanılınan yer grupların kenarıdır\" der. Peki bir aralığın ortasındaki değer çalışıyorsa, kenardakinin çalışmaması nasıl mümkün? Çünkü geliştirici kuralı tek bir karakterle yazar ve o karakter > mı >= mi diye karar verir; ortadaki değer iki yazımda da aynı sonucu verir, kenardaki vermez. Java'dan tanıdık: for (int i = 0; i <= list.size(); i++) içinde list.get(i) çağırırsan, tek bir = işareti listenin ortasındaki her elemanda sorunsuz çalışan döngüyü son adımda IndexOutOfBoundsException ile düşürür. QA işinde bu iki teknik, sonsuz sayıda olası girdiyi bir avuç anlamlı teste indirir ve test sayını azaltırken bulduğun hata sayısını artırır: off-by-one hataları sınırda yaşar.",
          en: "Think of the height bar at a theme park: \"120 cm and above may ride\". Measuring a 90 cm child and a 180 cm adult does not test the rule; both give an obvious result. The real question starts at 119 and 120 cm: is the bar fixed in the right place, does \"above\" include 120? Equivalence partitioning tells you \"do not measure everyone expected to get the same result, measure one from the group\"; boundary value analysis says \"the place people get wrong most is the edge of the groups\". So if a value in the middle of a range works, how can the one at the edge fail? Because the developer writes the rule with a single character, and that character decides > or >=; a value in the middle gives the same result either way, the one at the edge does not. Familiar from Java: if you call list.get(i) inside for (int i = 0; i <= list.size(); i++), a single = sign makes a loop that works fine on every element in the middle of the list crash with IndexOutOfBoundsException on the last step. In QA work these two techniques shrink an infinite number of possible inputs to a handful of meaningful tests and increase the bugs you find while reducing your test count: off-by-one bugs live at the boundary."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Eşdeğer Bölümleme (Equivalence Partitioning) Nedir?', en: '📌 What Is Equivalence Partitioning?' }
      },
      {
        type: 'text',
        content: {
          tr: "Equivalence partitioning (eşdeğer bölümleme), girdileri sistemin aynı şekilde işlemesi beklenen gruplara — partition ya da equivalence class — ayırır ve her gruptan bir temsilci değer test eder. Varsayımı şudur: bir partition'daki bir değer hata bulursa, aynı partition'daki diğer değerler de aynı hatayı bulur. Geçerli partition'lar kadar geçersiz olanlar da test edilir: sayı yerine harf, boş alan, negatif değer. Bu tekniğin kapsamı partition'lar üzerinden ölçülür: her partition'ı en az bir kez deneyen test seti %100 kapsamdır.",
          en: "Equivalence partitioning divides inputs into groups — partitions or equivalence classes — that the system is expected to handle in the same way, and tests one representative value from each group. Its assumption: if one value in a partition finds a bug, the other values in the same partition will find the same bug. Invalid partitions are tested as well as valid ones: letters instead of numbers, an empty field, a negative value. Coverage for this technique is measured in partitions: a test set that tries every partition at least once reaches 100%."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Sınır Değer Analizi (Boundary Value Analysis) Nedir?', en: '📌 What Is Boundary Value Analysis?' }
      },
      {
        type: 'text',
        content: {
          tr: "Boundary value analysis (sınır değer analizi), sıralı değerlerden oluşan partition'ların kenarlarını test eder, çünkü geliştirici hataları en çok burada olur: > yerine >=, < yerine <=, sıfırdan mı birden mi başlanacağı. ISTQB iki sürüm tanımlar. 2 değerli sınır değer analizinde her sınır ve komşu partition'daki en yakın değer test edilir; 18–65 aralığında bu 17, 18, 65 ve 66'dır. 3 değerli sürümde sınırın iki komşusu da eklenir: 17, 18, 19, 64, 65, 66. 3 değerli sürüm daha fazla test ister ama 2 değerlinin kaçırabileceği bazı hataları yakalar: \"18 yaş ve üzeri\" kuralında age >= 18 yerine age == 18 yazılırsa 17 ve 18 yine doğru sonuç verir, hatayı yalnızca 19 gösterir.",
          en: "Boundary value analysis tests the edges of partitions made of ordered values, because that is where developers make mistakes most: >= instead of >, <= instead of <, whether to start from zero or one. ISTQB defines two versions. In 2-value boundary value analysis, each boundary and the closest value in the adjacent partition are tested; for the range 18–65 that is 17, 18, 65 and 66. The 3-value version adds both neighbours of the boundary: 17, 18, 19, 64, 65, 66. The 3-value version needs more tests but catches some bugs the 2-value one can miss: in an \"18 and over\" rule, if age == 18 is written instead of age >= 18, 17 and 18 still give the right result and only 19 reveals the bug."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Partition', en: 'Partition' },
          { tr: 'Aralık', en: 'Range' },
          { tr: 'EP temsilcisi', en: 'EP representative' },
          { tr: '2 değerli BVA', en: '2-value BVA' },
          { tr: '3 değerli BVA', en: '3-value BVA' },
          { tr: 'Beklenen', en: 'Expected' }
        ],
        rows: [
          [{ tr: 'Geçersiz (alt)', en: 'Invalid (low)' }, { tr: '< 18', en: '< 18' }, { tr: '10', en: '10' }, { tr: '17', en: '17' }, { tr: '17', en: '17' }, { tr: 'Red', en: 'Rejected' }],
          [{ tr: 'Geçerli', en: 'Valid' }, { tr: '18 – 65', en: '18 – 65' }, { tr: '30', en: '30' }, { tr: '18, 65', en: '18, 65' }, { tr: '18, 19, 64, 65', en: '18, 19, 64, 65' }, { tr: 'Kabul', en: 'Accepted' }],
          [{ tr: 'Geçersiz (üst)', en: 'Invalid (high)' }, { tr: '> 65', en: '> 65' }, { tr: '70', en: '70' }, { tr: '66', en: '66' }, { tr: '66', en: '66' }, { tr: 'Red', en: 'Rejected' }],
          [{ tr: 'Geçersiz (biçim)', en: 'Invalid (format)' }, { tr: 'Harf, boş, ondalık', en: 'Letters, empty, decimal' }, { tr: '"abc"', en: '"abc"' }, { tr: '—', en: '—' }, { tr: '—', en: '—' }, { tr: 'Doğrulama mesajı', en: 'Validation message' }]
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile: Sınır Değerleri Tek Testte Koş', en: '☕ In Java: Run the Boundary Values in One Test' }
      },
      {
        type: 'code',
        topicId: 'wit-boundary-value',
        language: 'java',
        code: {
          tr: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class AgeRule {

    // Gereksinim: 18 ile 65 arası yaş kabul edilir (ikisi dahil)
    static boolean isEligible(int age) {
        return age >= 18 && age <= 65;
    }
}

class AgeRuleTest {

    @ParameterizedTest(name = "yaş {0} → kabul: {1}")
    @CsvSource({
        "10, false", // EP: geçersiz alt partition'ın temsilcisi
        "17, false", // BVA: alt sınırın hemen altı
        "18, true",  // BVA: alt sınır — "age > 18" hatasını yakalar
        "30, true",  // EP: geçerli partition'ın temsilcisi
        "65, true",  // BVA: üst sınır — "age < 65" hatasını yakalar
        "66, false", // BVA: üst sınırın hemen üstü
        "70, false"  // EP: geçersiz üst partition'ın temsilcisi
    })
    void ageBoundaries(int age, boolean expected) {
        assertEquals(expected, AgeRule.isEligible(age));
    }
}`,
          en: `import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class AgeRule {

    // Requirement: ages 18 to 65 are accepted (both inclusive)
    static boolean isEligible(int age) {
        return age >= 18 && age <= 65;
    }
}

class AgeRuleTest {

    @ParameterizedTest(name = "age {0} → accepted: {1}")
    @CsvSource({
        "10, false", // EP: representative of the invalid low partition
        "17, false", // BVA: just below the lower boundary
        "18, true",  // BVA: lower boundary — catches the "age > 18" bug
        "30, true",  // EP: representative of the valid partition
        "65, true",  // BVA: upper boundary — catches the "age < 65" bug
        "66, false", // BVA: just above the upper boundary
        "70, false"  // EP: representative of the invalid high partition
    })
    void ageBoundaries(int age, boolean expected) {
        assertEquals(expected, AgeRule.isEligible(age));
    }
}`
        }
      },
      {
        type: 'text',
        content: {
          tr: "@ParameterizedTest ve @CsvSource, her satırı ayrı bir test olarak koşar ve raporda ayrı gösterir; yani yedi değer için yedi ayrı metod yazmazsın. Aynı fikir başka araçlarda da vardır: TestNG'de @DataProvider, pytest'te @pytest.mark.parametrize, Playwright'ta değerler üzerinde döngüyle üretilen testler. Burada EP ve BVA değerleri aynı tabloda duruyor: EP temsilcileri partition'ları kapsar, BVA değerleri kenarları keskinleştirir. Bu değerleri koddan değil gereksinimden türettiğin için bu bir kara kutu testidir.",
          en: "@ParameterizedTest and @CsvSource run each row as a separate test and report it separately, so you do not write seven methods for seven values. The same idea exists in other tools: @DataProvider in TestNG, @pytest.mark.parametrize in pytest, tests generated by a loop over the values in Playwright. Here the EP and BVA values sit in the same table: the EP representatives cover the partitions, the BVA values sharpen the edges. Because you derived these values from the requirement and not from the code, this is a black-box test."
        }
      },
      boundaryStep,
      boundaryOrder,
      boundaryPractice,
      boundaryFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Sınır değer analizi nedir?', en: 'What is boundary value analysis?' },
            a: {
              tr: "Sınır değer analizi (boundary value analysis), sıralı değerlerden oluşan bir aralığın kenarlarını test eden kara kutu tekniğidir. Örneğin 18–65 yaş aralığında 17, 18, 65 ve 66 test edilir. Hatalar en çok > ile >= gibi karşılaştırma işaretlerinin karıştırıldığı sınırlarda oluştuğu için az testle çok hata yakalar.",
              en: "Boundary value analysis is a black-box technique that tests the edges of a range of ordered values. For an age range of 18–65, for example, 17, 18, 65 and 66 are tested. Because bugs occur most at boundaries where comparison signs such as > and >= get mixed up, it catches many bugs with few tests."
            }
          },
          {
            q: { tr: 'Eşdeğer bölümleme (equivalence partitioning) nedir?', en: 'What is equivalence partitioning?' },
            a: {
              tr: "Eşdeğer bölümleme, girdileri sistemin aynı şekilde işlemesi beklenen gruplara (partition) ayırıp her gruptan bir temsilci değer test eden kara kutu tekniğidir. 18–65 yaş kuralında 18'den küçük, 18–65 arası ve 65'ten büyük olmak üzere üç partition vardır; 10, 30 ve 70 bunları kapsar. Geçersiz biçimdeki girdiler (harf, boş alan) de ayrı partition olarak test edilir.",
              en: "Equivalence partitioning is a black-box technique that divides inputs into groups (partitions) the system is expected to handle in the same way and tests one representative value from each. The 18–65 age rule has three partitions: below 18, 18 to 65 and above 65; 10, 30 and 70 cover them. Inputs in an invalid format (letters, an empty field) are also tested as separate partitions."
            }
          },
          {
            q: { tr: '2 değerli ve 3 değerli sınır değer analizi arasındaki fark nedir?', en: 'What is the difference between 2-value and 3-value boundary value analysis?' },
            a: {
              tr: "2 değerli sürümde her sınır ve komşu partition'daki en yakın değer test edilir (18–65 için 17, 18, 65, 66). 3 değerli sürümde sınırın iki komşusu da eklenir (17, 18, 19, 64, 65, 66). 3 değerli sürüm daha fazla test gerektirir ama bazı hataları 2 değerlinin kaçırdığı yerde yakalar: \"18 yaş ve üzeri\" kuralında age >= 18 yerine age == 18 yazılırsa 17 ve 18 doğru sonuç verir, hatayı yalnızca 19 gösterir.",
              en: "In the 2-value version, each boundary and the closest value in the adjacent partition are tested (17, 18, 65, 66 for 18–65). The 3-value version adds both neighbours of the boundary (17, 18, 19, 64, 65, 66). The 3-value version needs more tests but catches some bugs where the 2-value one misses them: in an \"18 and over\" rule, if age == 18 is written instead of age >= 18, 17 and 18 still give the right result and only 19 reveals the bug."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: 'Bir alan 18 ile 65 arası yaşı kabul ediyor (ikisi dahil). 2 değerli sınır değer analizine göre hangi değerler test edilir?',
          en: 'A field accepts ages 18 to 65 (both inclusive). Which values are tested with 2-value boundary value analysis?'
        },
        options: [
          { id: 'a', text: { tr: '18 ve 65', en: '18 and 65' } },
          { id: 'b', text: { tr: '17, 18, 65 ve 66', en: '17, 18, 65 and 66' } },
          { id: 'c', text: { tr: '0, 18, 65 ve 120', en: '0, 18, 65 and 120' } },
          { id: 'd', text: { tr: 'Yalnızca 30', en: 'Only 30' } }
        ],
        correct: 'b',
        explanation: {
          tr: "2 değerli sürüm her sınırı ve komşu partition'daki en yakın değeri test eder: 17/18 alt sınırda, 65/66 üst sınırda. Yalnızca 18 ve 65 sınırın öbür tarafını denemez; 0 ve 120 sınıra yakın değildir; 30 ise bir EP temsilcisidir.",
          en: "The 2-value version tests each boundary and the closest value in the adjacent partition: 17/18 at the lower boundary, 65/66 at the upper one. 18 and 65 alone do not try the other side of the boundary; 0 and 120 are not near a boundary; 30 is an EP representative."
        },
        retryQuestion: {
          question: {
            tr: 'Aynı 18–65 aralığı için 3 değerli sınır değer analizi hangi değerleri test eder?',
            en: 'For the same 18–65 range, which values does 3-value boundary value analysis test?'
          },
          options: [
            { id: 'a', text: { tr: '17, 18, 65, 66', en: '17, 18, 65, 66' } },
            { id: 'b', text: { tr: '17, 18, 19, 64, 65, 66', en: '17, 18, 19, 64, 65, 66' } },
            { id: 'c', text: { tr: '16, 17, 18, 65, 66, 67', en: '16, 17, 18, 65, 66, 67' } },
            { id: 'd', text: { tr: '10, 30, 70', en: '10, 30, 70' } }
          ],
          correct: 'b',
          explanation: {
            tr: "3 değerli sürüm her sınırı ve iki komşusunu dener: 18 için 17 ve 19, 65 için 64 ve 66. 10, 30, 70 ise equivalence partitioning temsilcileridir.",
            en: "The 3-value version tries each boundary and both its neighbours: 17 and 19 for 18, 64 and 66 for 65. 10, 30 and 70 are equivalence partitioning representatives."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: 'Equivalence partitioning ile 10, 30 ve 70 test edildi, üçü de beklendiği gibi. Geliştirici koşulu age > 18 yazmış. Bu hata neden yakalanmadı?',
          en: 'With equivalence partitioning, 10, 30 and 70 were tested and all three behaved as expected. The developer wrote the condition as age > 18. Why was the bug not caught?'
        },
        options: [
          { id: 'a', text: { tr: 'Temsilciler partition\'ların ortasında; hata ise sınırda, 18\'de.', en: 'The representatives are in the middle of the partitions; the bug is at the boundary, at 18.' } },
          { id: 'b', text: { tr: 'Üç test yetmez, en az on test gerekir.', en: 'Three tests are not enough; at least ten are needed.' } },
          { id: 'c', text: { tr: 'Geçersiz partition\'lar test edilmemeliydi.', en: 'The invalid partitions should not have been tested.' } },
          { id: 'd', text: { tr: 'Equivalence partitioning yalnızca metin alanlarında çalışır.', en: 'Equivalence partitioning only works on text fields.' } }
        ],
        correct: 'a',
        explanation: {
          tr: "30, age > 18 ve age >= 18 için aynı sonucu verir; fark yalnızca 18'de ortaya çıkar. Test sayısını artırmak değil, doğru yere test koymak gerekir: equivalence partitioning'i boundary value analysis ile birlikte kullanmanın sebebi budur.",
          en: "30 gives the same result for age > 18 and age >= 18; the difference only shows at 18. The answer is not more tests but tests in the right place: that is why equivalence partitioning is used together with boundary value analysis."
        },
        retryQuestion: {
          question: {
            tr: 'Equivalence partitioning\'in temel varsayımı nedir?',
            en: 'What is the core assumption of equivalence partitioning?'
          },
          options: [
            { id: 'a', text: { tr: 'Her girdi değeri ayrı ayrı test edilmelidir.', en: 'Every input value must be tested separately.' } },
            { id: 'b', text: { tr: 'Aynı partition\'daki değerler sistem tarafından aynı şekilde işlenir; biri yeterli bir temsilcidir.', en: 'Values in the same partition are handled the same way by the system; one is an adequate representative.' } },
            { id: 'c', text: { tr: 'Yalnızca geçerli değerler test edilir.', en: 'Only valid values are tested.' } },
            { id: 'd', text: { tr: 'Hatalar her zaman partition\'ın ortasındadır.', en: 'Bugs are always in the middle of a partition.' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Equivalence partitioning, aynı partition'daki değerlerin aynı davranışı göstereceğini varsayar; bu yüzden her partition'dan bir temsilci yeter. Geçersiz partition'lar da test edilir. Hatalar ise çoğunlukla ortada değil, sınırlarda saklanır.",
            en: "Equivalence partitioning assumes values in the same partition behave the same, so one representative per partition is enough. Invalid partitions are tested too. Bugs, however, mostly hide at the boundaries, not in the middle."
          }
        }
      }
    ]
  },

  // ── 9. BUG REPORT & LIFE CYCLE ──────────────────────────────────────────────
  {
    title: { tr: '🐞 Bug Raporu ve Bug Yaşam Döngüsü: Yeniden Üretilemeyen Bug Düzeltilemez', en: '🐞 Bug Report and Bug Life Cycle: A Bug Nobody Can Reproduce Cannot Be Fixed' },
    seo: {
      title: { tr: "Bug Raporu Nasıl Yazılır? Örnek ve Yaşam Döngüsü", en: "How to Write a Bug Report: Example & Life Cycle" },
      description: {
        tr: "İyi bir bug raporu başlık, ortam, adımlar, beklenen ve gerçekleşen sonuçla yeniden üretilebilir olur. Örnek rapor, bug yaşam döngüsü, JUnit testi ve alıştırmalar.",
        en: "A good bug report is reproducible: title, environment, steps, expected and actual result. A sample report, the bug life cycle, a JUnit test and exercises."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🐞',
        content: {
          tr: "Arabanı servise bırakırken \"bir ses geliyor\" demekle \"soğuk motorda, 40 km/s civarında, sağa dönerken ön sağ tekerden tıkırtı geliyor\" demek arasındaki farkı düşün. İlkinde usta arabayı bir tur gezdirir, ses o an çıkmazsa \"bir şey bulamadık\" der ve sen ertesi gün aynı sesle geri dönersin. İkincisinde usta sesi beş dakikada duyar. Bug raporu ikinci cümledir: hatayı görmemiş birinin onu kendi başına yeniden üretebilmesi için gereken her şey. Peki hatayı zaten bulmuşken, onu bu kadar ayrıntılı yazmaya neden zaman harcayasın? Çünkü bug'ı düzeltecek kişi sen değilsin ve senin ekranını görmedi; yeniden üretemediği hata onun için yoktur, \"cannot reproduce\" diye geri döner. Java'dan tanıdık: iyi bir bug raporu, iyi bir exception stack trace'i gibidir — yalnızca \"NullPointerException\" yazan bir log ile hangi sınıfta, hangi satırda, hangi çağrı zinciriyle oluştuğunu gösteren tam iz arasındaki fark, saatlerce arama ile beş dakikalık düzeltme arasındaki farktır. QA işinde bug raporu, işinin geri kalanının görünür çıktısıdır: eksik bir rapor hem bug'ı canlıya kaçırır hem de QA ile geliştirici arasındaki güveni aşındırır.",
          en: "Think of the difference between telling a mechanic \"it makes a noise\" and \"with a cold engine, at around 40 km/h, turning right, there is a clicking from the front right wheel\". With the first, the mechanic drives around the block, the noise does not happen at that moment, they say \"we found nothing\" and you come back the next day with the same noise. With the second, the mechanic hears it in five minutes. A bug report is the second sentence: everything someone who never saw the bug needs to reproduce it on their own. So when you have already found the bug, why spend time writing it up in such detail? Because you are not the one who will fix it and they never saw your screen; a bug they cannot reproduce does not exist for them, it comes back as \"cannot reproduce\". Familiar from Java: a good bug report is like a good exception stack trace — the difference between a log that only says \"NullPointerException\" and a full trace showing which class, which line and which call chain caused it is the difference between hours of searching and a five-minute fix. In QA work the bug report is the visible output of everything else you did: an incomplete report both lets the bug escape to production and wears down the trust between QA and developers."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 İyi Bir Bug Raporunda Ne Olur?', en: '📌 What Goes Into a Good Bug Report?' }
      },
      {
        type: 'text',
        content: {
          tr: "ISTQB'ye göre bir bug (defect) raporunun üç amacı vardır: sorunu çözecek kişilere yeterli bilgiyi vermek, iş ürününün kalitesini takip etmenin bir yolunu sağlamak ve geliştirme ile test sürecini iyileştirmek için fikir vermek. Bunun için rapor tek başına anlaşılır olmalıdır: okuyan kişi seni aramadan hatayı yeniden üretebilmeli. En önemli iki alan beklenen sonuç ile gerçekleşen sonuçtur, çünkü bug tam olarak bu ikisi arasındaki farktır; beklenen sonucu yazamıyorsan elinde henüz bir bug değil, bir soru vardır.",
          en: "According to ISTQB a bug (defect) report has three purposes: to give the people who will resolve the problem enough information, to provide a way of tracking the quality of the work product, and to give ideas for improving the development and test process. For that, the report must stand on its own: the reader should be able to reproduce the bug without calling you. The two most important fields are the expected result and the actual result, because a bug is exactly the difference between the two; if you cannot write the expected result, what you have is not a bug yet but a question."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Alan', en: 'Field' },
          { tr: 'Örnek (BUG-1042)', en: 'Example (BUG-1042)' },
          { tr: 'Neden gerekli', en: 'Why it is needed' }
        ],
        rows: [
          [{ tr: 'Başlık', en: 'Title' }, { tr: 'Süresi geçmiş kupon ödeme sayfasında indirim uyguluyor', en: 'Expired coupon applies a discount on the checkout page' }, { tr: 'Listede okunarak ne, nerede sorusunu cevaplar; "Ödeme çalışmıyor" hiçbir şey söylemez', en: 'Read in a list, it answers what and where; "Checkout is broken" says nothing' }],
          [{ tr: 'Ortam ve build', en: 'Environment and build' }, { tr: 'Test ortamı, build 2.4.1, Chrome 131, Windows 11', en: 'Test environment, build 2.4.1, Chrome 131, Windows 11' }, { tr: 'Hata yalnızca bir sürümde ya da tarayıcıda olabilir', en: 'The bug may exist only in one version or browser' }],
          [{ tr: 'Ön koşul', en: 'Precondition' }, { tr: 'WINTER25 kuponunun süresi 31 Ocak\'ta doldu; sistem tarihi 1 Şubat', en: 'Coupon WINTER25 expired on 31 January; the system date is 1 February' }, { tr: 'Geliştirici aynı başlangıç durumunu kurabilmeli', en: 'The developer must be able to set up the same starting state' }],
          [{ tr: 'Adımlar', en: 'Steps' }, { tr: '1) Sepete ürün ekle 2) Ödemeye geç 3) WINTER25 kodunu gir 4) Uygula\'ya tıkla', en: '1) Add a product to the cart 2) Go to checkout 3) Enter code WINTER25 4) Click Apply' }, { tr: 'Numaralı, tek eylemli adımlar; "kuponu dene" yorum gerektirir', en: 'Numbered steps with one action each; "try the coupon" needs interpretation' }],
          [{ tr: 'Beklenen sonuç', en: 'Expected result' }, { tr: 'Kupon reddedilir, "Kuponun süresi dolmuş" mesajı görünür', en: 'The coupon is rejected and "This coupon has expired" is shown' }, { tr: 'Bug, beklenen ile gerçekleşen arasındaki farktır', en: 'A bug is the difference between expected and actual' }],
          [{ tr: 'Gerçekleşen sonuç', en: 'Actual result' }, { tr: '%25 indirim uygulanıyor, sipariş tamamlanabiliyor', en: '25% off is applied and the order can be completed' }, { tr: 'Gözlenen davranış, yorum katmadan', en: 'The observed behaviour, without interpretation' }],
          [{ tr: 'Kanıt', en: 'Evidence' }, { tr: 'Ekran görüntüsü, ağ isteğinin response\'u, sunucu log\'u', en: 'Screenshot, the network request\'s response, server log' }, { tr: 'Geliştiricinin aramaya nereden başlayacağını gösterir', en: 'Shows the developer where to start looking' }],
          [{ tr: 'Severity / Priority', en: 'Severity / Priority' }, { tr: 'Major / P1 (gelir kaybı, kampanya sürüyor)', en: 'Major / P1 (revenue loss, campaign running)' }, { tr: 'Etkiyi ve aciliyeti ayrı ayrı bildirir', en: 'Reports impact and urgency separately' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          { icon: '🎯', label: { tr: 'Bir rapor, bir bug', en: 'One report, one bug' }, desc: { tr: 'Üç hatayı tek rapora koymak, biri düzelince raporun kapanıp kalan ikisinin kaybolmasına yol açar.', en: 'Putting three bugs in one report means that when one is fixed, the report closes and the other two get lost.' } },
          { icon: '🔍', label: { tr: 'Önce ara, sonra aç', en: 'Search before filing' }, desc: { tr: 'Aynı hata zaten raporlanmış olabilir. Tekrar (duplicate) rapor triage süresini boşa harcar; varsa mevcut rapora yeni bilgini ekle.', en: 'The same bug may already be reported. A duplicate report wastes triage time; if one exists, add your new information to it.' } },
          { icon: '🧊', label: { tr: 'Gözlem yaz, suçlama yazma', en: 'Write observations, not blame' }, desc: { tr: '"Geliştirici yine kontrolü unutmuş" değil, "ödeme adımında tarih kontrolü yapılmıyor". Rapor bir kişiyi değil davranışı anlatır.', en: 'Not "the developer forgot the check again" but "the date check is not done at checkout". A report describes behaviour, not a person.' } },
          { icon: '🔁', label: { tr: 'Yeniden üretme oranını yaz', en: 'State how often it reproduces' }, desc: { tr: 'Her seferinde mi, 10 denemede 3 mü? Ara sıra olan bir hata için bu bilgi, "cannot reproduce" cevabını önleyen en önemli satırdır.', en: 'Every time, or 3 in 10 attempts? For an intermittent bug this is the line that prevents a "cannot reproduce" answer.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile: Her Bug Raporu Bir Teste Dönüşür', en: '☕ In Java: Every Bug Report Becomes a Test' }
      },
      {
        type: 'code',
        topicId: 'wit-bug-report',
        language: 'java',
        code: {
          tr: `import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDate;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class CouponCheckoutTest {

    @Test
    @Tag("regression")
    @DisplayName("BUG-1042: süresi geçmiş kupon ödemede reddedilir")
    void expiredCouponIsRejectedAtCheckout() {
        // Ön koşul: 31 Ocak'ta süresi dolan kupon, ödeme 1 Şubat'ta
        Coupon coupon = new Coupon("WINTER25", LocalDate.of(2026, 1, 31));
        Checkout checkout = new Checkout(LocalDate.of(2026, 2, 1));

        // Adım: kuponu ödeme sayfasında uygula
        CouponResult result = checkout.apply(coupon);

        // Beklenen: kupon reddedilir (bug anında gerçekleşen: %25 indirim uygulanıyordu)
        assertEquals(CouponResult.EXPIRED, result);
    }
}`,
          en: `import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDate;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class CouponCheckoutTest {

    @Test
    @Tag("regression")
    @DisplayName("BUG-1042: an expired coupon is rejected at checkout")
    void expiredCouponIsRejectedAtCheckout() {
        // Precondition: a coupon that expired on 31 January, checkout on 1 February
        Coupon coupon = new Coupon("WINTER25", LocalDate.of(2026, 1, 31));
        Checkout checkout = new Checkout(LocalDate.of(2026, 2, 1));

        // Step: apply the coupon on the checkout page
        CouponResult result = checkout.apply(coupon);

        // Expected: the coupon is rejected (actual at the time of the bug: 25% off was applied)
        assertEquals(CouponResult.EXPIRED, result);
    }
}`
        }
      },
      {
        type: 'text',
        content: {
          tr: "İyi yazılmış bir raporun her alanı testin bir parçasına denk gelir: ön koşul test verisine, adımlar çağrılara, beklenen sonuç assertion'a dönüşür. Bu yüzden düzeltme kapanırken bug'ı yakalayan bir test yazmak yaygın bir alışkanlıktır: test regression suite'te kalır ve aynı hata bir gün sessizce geri gelirse ilk kırmızıyı o verir. @DisplayName'deki bug id'si, test raporunu okuyan kişiyi doğrudan rapora götürür. Bug'ın kendisi Jira gibi bir takip aracında yaşar; durumu ve geçmişi orada tutulur.",
          en: "Every field of a well-written report maps to a part of the test: the precondition becomes test data, the steps become calls, the expected result becomes the assertion. That is why writing a test that catches the bug when the fix is closed is a common habit: the test stays in the regression suite, and if the same bug quietly comes back one day, it is the first to turn red. The bug id in @DisplayName takes whoever reads the test report straight to the report. The bug itself lives in a tracking tool such as Jira, where its status and history are kept."
        }
      },
      {
        type: 'heading',
        text: { tr: '🔁 Bug Yaşam Döngüsü', en: '🔁 The Bug Life Cycle' }
      },
      {
        type: 'text',
        content: {
          tr: "Bir bug açıldığı andan kapandığı ana kadar bir dizi durumdan geçer: New → Open/Assigned → In Progress → Fixed → Retest → Closed. Yol her zaman düz değildir: retest başarısız olursa bug Reopened olur; triage'da gerçek bir bug olmadığı anlaşılırsa Rejected (bug değil, duplicate, tasarım böyle, cannot reproduce), bu sürümde düzeltilmeyecekse Deferred olur. Durum adları ve geçişler takip aracına ve ekibe göre değişir — Jira'da bu akış bir workflow olarak ekibin kendisi tarafından tanımlanır — ama mantık aynıdır: bug'ı yalnızca düzeltmenin çalıştığını doğrulayan kişi kapatır.",
          en: "From the moment a bug is filed until it is closed it passes through a series of states: New → Open/Assigned → In Progress → Fixed → Retest → Closed. The path is not always straight: if the retest fails the bug is Reopened; if triage shows it is not a real bug it is Rejected (not a bug, duplicate, works as designed, cannot reproduce), and if it will not be fixed in this release it is Deferred. State names and transitions vary by tracking tool and team — in Jira the flow is defined by the team itself as a workflow — but the logic is the same: only the person who confirms the fix works closes the bug."
        }
      },
      bugLifecycleStep,
      bugLifecycleOrder,
      bugLifecyclePractice,
      bugReportFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Bug raporu nasıl yazılır?', en: 'How do you write a bug report?' },
            a: {
              tr: "İyi bir bug raporu, hatayı görmemiş birinin onu kendi başına yeniden üretebileceği kadar bilgi içerir: ne ve nerede sorusunu cevaplayan net bir başlık, ortam ve build, ön koşul, numaralı adımlar, beklenen ve gerçekleşen sonuç, ekran görüntüsü ya da log gibi kanıtlar, severity ve priority. Her rapor tek bir bug anlatır, açmadan önce aynı bug'ın zaten raporlanıp raporlanmadığı aranır.",
              en: "A good bug report contains enough information for someone who never saw the bug to reproduce it on their own: a clear title answering what and where, environment and build, precondition, numbered steps, expected and actual result, evidence such as a screenshot or log, severity and priority. Each report describes a single bug, and before filing you check whether the same bug was already reported."
            }
          },
          {
            q: { tr: 'Bug yaşam döngüsü nedir?', en: 'What is the bug life cycle?' },
            a: {
              tr: "Bug yaşam döngüsü, bir bug'ın açıldığı andan kapandığı ana kadar geçtiği durumlardır: New, Open/Assigned, In Progress, Fixed, Retest ve Closed. Retest başarısız olursa bug Reopened olur; gerçek bir bug değilse Rejected, sonraki sürüme kalıyorsa Deferred olur. Durum adları Jira gibi araçlarda ekibin workflow'una göre değişebilir.",
              en: "The bug life cycle is the set of states a bug passes through from being filed to being closed: New, Open/Assigned, In Progress, Fixed, Retest and Closed. If the retest fails the bug is Reopened; if it is not a real bug it is Rejected, and if it moves to a later release it is Deferred. State names may differ in tools such as Jira depending on the team's workflow."
            }
          },
          {
            q: { tr: 'Bug "cannot reproduce" diye geri dönerse ne yapılır?', en: 'What do you do when a bug comes back as "cannot reproduce"?' },
            a: {
              tr: "Önce raporu, hatayı hiç görmemiş biri gibi yeniden oku: ortam, build, ön koşul ya da test verisi eksik mi? Hatayı aynı adımlarla tekrar üretmeyi dene ve kaç denemede bir oluştuğunu yaz. Kanıt ekle (log, ağ isteği, video) ve gerekirse geliştiriciyle birlikte ekranını paylaşarak üret. Hata gerçekten artık oluşmuyorsa nedenini (ör. başka bir düzeltme) not edip kapat.",
              en: "First reread the report as someone who never saw the bug: is the environment, build, precondition or test data missing? Try to reproduce it with the same steps and note how often it happens. Add evidence (log, network request, video) and, if needed, reproduce it together with the developer while sharing your screen. If the bug really no longer happens, note why (for example another fix) and close it."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: 'Bir bug raporunda en kritik iki alan hangisidir?',
          en: 'Which two fields are the most critical in a bug report?'
        },
        options: [
          { id: 'a', text: { tr: 'Raporu açan kişinin adı ve tarih', en: 'The reporter\'s name and the date' } },
          { id: 'b', text: { tr: 'Beklenen sonuç ve gerçekleşen sonuç', en: 'The expected result and the actual result' } },
          { id: 'c', text: { tr: 'Geliştiricinin adı ve tahmini süre', en: 'The developer\'s name and the estimate' } },
          { id: 'd', text: { tr: 'Ekran görüntüsü ve renk etiketi', en: 'A screenshot and a colour label' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Bug, beklenen davranış ile gözlenen davranış arasındaki farktır. Bu iki alan olmadan geliştirici neyin yanlış olduğunu ve düzeltince neyin doğru sayılacağını bilemez; diğer alanlar bu farkı yeniden üretmeye yardım eder.",
          en: "A bug is the difference between expected and observed behaviour. Without these two fields the developer cannot know what is wrong or what counts as correct once fixed; the other fields help reproduce that difference."
        },
        retryQuestion: {
          question: {
            tr: 'Rapor "cannot reproduce" diye geri döndü. İlk yapman gereken nedir?',
            en: 'The report came back as "cannot reproduce". What should you do first?'
          },
          options: [
            { id: 'a', text: { tr: 'Aynı raporu değiştirmeden tekrar açmak', en: 'Reopen the same report without changes' } },
            { id: 'b', text: { tr: 'Raporu hatayı görmemiş biri gibi okuyup eksik ortamı, ön koşulu ya da veriyi tamamlamak', en: 'Read the report as someone who never saw the bug and add the missing environment, precondition or data' } },
            { id: 'c', text: { tr: 'Bug\'ı yok saymak', en: 'Ignore the bug' } },
            { id: 'd', text: { tr: 'Severity\'yi Critical yapmak', en: 'Raise the severity to Critical' } }
          ],
          correct: 'b',
          explanation: {
            tr: "\"Cannot reproduce\" çoğu zaman raporda eksik bir bilgiye işaret eder: farklı build, eksik ön koşul, özel bir test verisi. Bu bilgiyi eklemeden raporu yeniden açmak aynı sonucu doğurur; severity'yi yükseltmek ise etkiyi değil baskıyı artırır.",
            en: "\"Cannot reproduce\" usually points to missing information in the report: a different build, a missing precondition, special test data. Reopening without adding it leads to the same result; raising the severity increases pressure, not impact."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: 'Bir bug "Fixed" durumuna geçti ama retest\'te hata hâlâ oluşuyor. Doğru hamle hangisi?',
          en: 'A bug moved to "Fixed" but the bug still happens on retest. What is the right move?'
        },
        options: [
          { id: 'a', text: { tr: 'Yeni bir bug raporu açmak', en: 'File a new bug report' } },
          { id: 'b', text: { tr: 'Aynı bug\'ı Reopened yapıp retest bulgularını eklemek', en: 'Set the same bug to Reopened and add the retest findings' } },
          { id: 'c', text: { tr: 'Bug\'ı Closed yapıp sonraki sprintte bakmak', en: 'Close the bug and look at it next sprint' } },
          { id: 'd', text: { tr: 'Bug\'ı Rejected yapmak', en: 'Set the bug to Rejected' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Aynı hata devam ediyorsa aynı kayıt yeniden açılır; böylece ilk düzeltme denemesi, neden yetmediği ve yeni bulgular tek bir geçmişte kalır. Yeni rapor geçmişi böler; kapatmak ya da reddetmek ise hatayı kayıttan siler.",
          en: "If the same bug persists, the same record is reopened, so the first fix attempt, why it was not enough and the new findings stay in one history. A new report splits the history; closing or rejecting it removes the bug from the record."
        },
        retryQuestion: {
          question: {
            tr: 'Triage\'da raporun, ürünün bilerek tasarlanmış davranışını anlattığı anlaşıldı. Bug hangi duruma geçer?',
            en: 'In triage it turns out the report describes the product\'s intended behaviour. Which state does the bug move to?'
          },
          options: [
            { id: 'a', text: { tr: 'Fixed', en: 'Fixed' } },
            { id: 'b', text: { tr: 'Rejected (tasarım böyle)', en: 'Rejected (works as designed)' } },
            { id: 'c', text: { tr: 'Reopened', en: 'Reopened' } },
            { id: 'd', text: { tr: 'In Progress', en: 'In Progress' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Davranış bilerek böyle tasarlandıysa ortada düzeltilecek bir kod hatası yoktur; bug \"works as designed\" gerekçesiyle Rejected olur. Tasarımın kendisi yanlışsa bu bir bug değil, ayrı bir iyileştirme talebidir.",
            en: "If the behaviour was designed that way on purpose, there is no code defect to fix; the bug is Rejected as \"works as designed\". If the design itself is wrong, that is not a bug but a separate improvement request."
          }
        }
      }
    ]
  },

  // ── 10. SEVERITY & PRIORITY ─────────────────────────────────────────────────
  {
    title: { tr: '🚦 Severity ve Priority: Ne Kadar Kötü, Ne Kadar Acil?', en: '🚦 Severity and Priority: How Bad, How Urgent?' },
    seo: {
      title: { tr: "Severity ve Priority Farkı (Önem ve Öncelik)", en: "Severity vs Priority in Testing, with Examples" },
      description: {
        tr: "Severity hatanın sisteme etkisini, priority düzeltme sırasını belirler. Yüksek severity düşük priority örnekleri, kimin karar verdiği ve triage.",
        en: "Severity is a bug's impact on the system, priority is the order of fixing. High severity low priority examples, who decides each and how triage works."
      }
    },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🚦',
        content: {
          tr: "Bir hastanenin acil servisini düşün: kırık bir bacak, aynı anda gelen hafif nefes darlığından daha ağır görünen bir yaradır. Ama triyaj hemşiresi nefes darlığını önce alabilir, çünkü bir saat beklemek ona daha pahalıya mal olabilir. Yaranın ne kadar ağır olduğu ile kimin önce bakılacağı iki ayrı karardır. Yazılımda severity birincisi, priority ikincisidir. Peki bir hata çok ağırsa neden hemen düzeltilmesin, ya da küçük bir yazım hatası neden gece yarısı acil düzeltme gerektirsin? Çünkü düzeltme sırası yalnızca teknik etkiye değil, iş takvimine de bağlıdır: yılda bir kez kullanılan bir raporun çökmesi bekleyebilir, yarın sabah milyonlarca kişiye gösterilecek bir reklamın ana sayfasındaki yanlış marka adı bekleyemez. Java'dan tanıdık: bir listeyi Comparator.comparing(...).thenComparing(...) ile sıralarken birincil anahtarı seçmek, sonucun tamamını belirler — backlog'da birincil anahtar priority, eşitliği bozan ikinci anahtar severity'dir. QA işinde bu ayrım bir müzakere aracıdır: severity'yi sen kanıtla belirlersin, priority'yi iş tarafı verir; ikisini tek bir alana sıkıştıran ekip ya her şeyi acil sayar ya da gerçekten acil olanı kaçırır.",
          en: "Think of a hospital emergency room: a broken leg looks like a worse injury than mild shortness of breath arriving at the same time. But the triage nurse may take the breathing problem first, because waiting an hour could cost that patient more. How serious the injury is and who is seen first are two separate decisions. In software, severity is the first and priority the second. So if a bug is very serious, why not fix it right away — or why would a small typo need an urgent fix at midnight? Because fix order depends not only on technical impact but also on the business calendar: a crash in a report used once a year can wait, a wrong brand name on the home page of an ad shown to millions tomorrow morning cannot. Familiar from Java: when you sort a list with Comparator.comparing(...).thenComparing(...), choosing the primary key decides the whole result — in a backlog the primary key is priority and the tie-breaker is severity. In QA work the split is a negotiation tool: you set severity with evidence, the business sets priority; a team that squeezes both into one field either treats everything as urgent or misses what really is."
        }
      },
      {
        type: 'heading',
        text: { tr: '📌 Severity ve Priority Nedir?', en: '📌 What Are Severity and Priority?' }
      },
      {
        type: 'text',
        content: {
          tr: "Severity (önem derecesi), bir hatanın bileşen ya da sistem üzerindeki etkisinin derecesidir: sistem çöküyor mu, veri bozuluyor mu, bir geçici çözüm var mı, yoksa yalnızca görsel mi? Genellikle Critical (Blocker), Major, Minor ve Trivial gibi seviyelerle ifade edilir ve hatanın kendisine bağlı olduğu için zamanla pek değişmez. Priority (öncelik) ise hatanın ne kadar acil düzeltilmesi gerektiğidir ve iş bağlamıyla belirlenir: kaç kullanıcı etkileniyor, gelir kaybı var mı, yaklaşan bir tarih var mı? P1–P4 ya da Highest–Lowest gibi ölçeklerle yazılır ve koşullar değiştikçe değişir. Not: Jira varsayılan olarak yalnızca bir Priority alanıyla gelir; severity için ekipler genellikle özel bir alan (custom field) ekler.",
          en: "Severity is the degree of impact a defect has on a component or system: does the system crash, is data corrupted, is there a workaround, or is it only cosmetic? It is usually expressed in levels such as Critical (Blocker), Major, Minor and Trivial, and because it depends on the defect itself it rarely changes over time. Priority is how urgently the defect must be fixed, and it is set by business context: how many users are affected, is there revenue loss, is there an approaching date? It is written on scales such as P1–P4 or Highest–Lowest and changes as conditions change. Note: Jira comes with only a Priority field by default; teams usually add a custom field for severity."
        }
      },
      {
        type: 'table',
        headers: [
          { tr: 'Durum', en: 'Case' },
          { tr: 'Örnek', en: 'Example' },
          { tr: 'Neden', en: 'Why' }
        ],
        rows: [
          [{ tr: 'Yüksek severity, yüksek priority', en: 'High severity, high priority' }, { tr: 'Ödeme sayfası tüm kullanıcılar için çöküyor', en: 'The checkout page crashes for all users' }, { tr: 'Ana iş akışı durdu, her dakika gelir kaybı', en: 'The main business flow has stopped; revenue is lost every minute' }],
          [{ tr: 'Yüksek severity, düşük priority', en: 'High severity, low priority' }, { tr: 'Yılda bir kez, iki iç kullanıcının açtığı rapor çöküyor', en: 'A report opened once a year by two internal users crashes' }, { tr: 'Etki ağır ama kullanım uzak ve dar; planlanarak düzeltilir', en: 'The impact is severe but usage is distant and narrow; fixed as planned' }],
          [{ tr: 'Düşük severity, yüksek priority', en: 'Low severity, high priority' }, { tr: 'Kampanya öncesi ana sayfada marka adı yanlış yazılmış', en: 'The brand name is misspelled on the home page before a campaign' }, { tr: 'Sistem çalışıyor ama marka itibarı ve kampanya tarihi bekleyemez', en: 'The system works, but brand reputation and the campaign date cannot wait' }],
          [{ tr: 'Düşük severity, düşük priority', en: 'Low severity, low priority' }, { tr: 'Yardım sayfasının dipnotunda yazım hatası', en: 'A typo in the footnote of a help page' }, { tr: 'Etki ve görünürlük düşük; uygun bir zamanda düzeltilir', en: 'Low impact and visibility; fixed when convenient' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          { icon: '🕵️', label: { tr: 'Severity\'yi kim belirler?', en: 'Who sets severity?' }, desc: { tr: 'Genellikle QA, kanıtla: çökme, veri kaybı, workaround olup olmadığı. Teknik bir değerlendirmedir.', en: 'Usually QA, with evidence: a crash, data loss, whether a workaround exists. It is a technical assessment.' } },
          { icon: '📅', label: { tr: 'Priority\'yi kim belirler?', en: 'Who sets priority?' }, desc: { tr: 'Genellikle product owner ya da proje yöneticisi, triage\'da QA ve geliştiriciyle birlikte. Bir iş kararıdır.', en: 'Usually the product owner or project manager, together with QA and developers in triage. It is a business decision.' } },
          { icon: '🔄', label: { tr: 'Hangisi değişir?', en: 'Which one changes?' }, desc: { tr: 'Severity hatanın etkisine bağlıdır ve genelde sabit kalır. Priority takvime bağlıdır; rapor dönemi yaklaşınca P3 olan bir hata P1 olabilir.', en: 'Severity depends on the impact and usually stays the same. Priority depends on the calendar; as the reporting period nears, a P3 bug can become P1.' } },
          { icon: '⚠️', label: { tr: 'En sık hata', en: 'The most common mistake' }, desc: { tr: 'Her bug\'ı Critical/P1 açmak. Her şey acilse hiçbir şey acil değildir; ekip gerçekten acil olanı ayıramaz hâle gelir.', en: 'Filing every bug as Critical/P1. If everything is urgent, nothing is; the team can no longer tell what truly is.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '☕ Java ile: Backlog\'u Priority ve Severity\'ye Göre Sırala', en: '☕ In Java: Sort the Backlog by Priority and Severity' }
      },
      {
        type: 'code',
        topicId: 'wit-severity-priority',
        language: 'java',
        code: {
          tr: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

enum Severity { CRITICAL, MAJOR, MINOR, TRIVIAL } // sıra: en ağırdan en hafife
enum Priority { P1, P2, P3, P4 }                  // sıra: en acilden en az acile

record Bug(String id, String title, Severity severity, Priority priority) { }

public class TriageQueue {

    public static void main(String[] args) {
        List<Bug> backlog = new ArrayList<>(List.of(
            new Bug("BUG-1", "Yıllık muhasebe raporu çöküyor", Severity.CRITICAL, Priority.P3),
            new Bug("BUG-2", "Ana sayfada marka adı yanlış", Severity.TRIVIAL, Priority.P1),
            new Bug("BUG-3", "Ödeme herkes için çöküyor", Severity.CRITICAL, Priority.P1)
        ));

        // Önce priority (iş kararı), eşitlikte severity (teknik etki)
        // Enum'lar tanım sırasına (ordinal) göre karşılaştırılır
        backlog.sort(Comparator.comparing(Bug::priority)
                               .thenComparing(Bug::severity));

        backlog.forEach(bug -> System.out.println(bug.priority() + " / " + bug.severity() + " → " + bug.id()));
        // P1 / CRITICAL → BUG-3
        // P1 / TRIVIAL → BUG-2
        // P3 / CRITICAL → BUG-1
    }
}`,
          en: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

enum Severity { CRITICAL, MAJOR, MINOR, TRIVIAL } // order: most to least severe
enum Priority { P1, P2, P3, P4 }                  // order: most to least urgent

record Bug(String id, String title, Severity severity, Priority priority) { }

public class TriageQueue {

    public static void main(String[] args) {
        List<Bug> backlog = new ArrayList<>(List.of(
            new Bug("BUG-1", "Yearly accounting report crashes", Severity.CRITICAL, Priority.P3),
            new Bug("BUG-2", "Brand name misspelled on home page", Severity.TRIVIAL, Priority.P1),
            new Bug("BUG-3", "Checkout crashes for everyone", Severity.CRITICAL, Priority.P1)
        ));

        // Priority first (business decision), severity as the tie-breaker (technical impact)
        // Enums are compared by their declaration order (ordinal)
        backlog.sort(Comparator.comparing(Bug::priority)
                               .thenComparing(Bug::severity));

        backlog.forEach(bug -> System.out.println(bug.priority() + " / " + bug.severity() + " → " + bug.id()));
        // P1 / CRITICAL → BUG-3
        // P1 / TRIVIAL → BUG-2
        // P3 / CRITICAL → BUG-1
    }
}`
        }
      },
      {
        type: 'text',
        content: {
          tr: "Comparator'daki sıra iki alanın rolünü gösterir: priority birincil anahtardır, severity yalnızca aynı priority'deki bug'ları ayırır. BUG-1 en ağır hatalardan biri olmasına rağmen listenin sonundadır. Severity'yi birincil anahtar yapsaydın BUG-1, kampanyadan önce düzeltilmesi gereken marka adının önüne geçerdi. Gerçek takip araçlarında bu sıralamayı sorgular yapar — Jira'da JQL ile ORDER BY priority DESC gibi — ama karar mantığı aynıdır.",
          en: "The order in the Comparator shows the role of the two fields: priority is the primary key, severity only separates bugs with the same priority. BUG-1 is at the end of the list even though it is one of the most severe bugs. If you made severity the primary key, BUG-1 would jump ahead of the brand name that must be fixed before the campaign. In real tracking tools queries do this sorting — in Jira with JQL such as ORDER BY priority DESC — but the decision logic is the same."
        }
      },
      severityStep,
      severityOrder,
      severityPractice,
      severityFilm,
      {
        type: 'faq',
        items: [
          {
            q: { tr: 'Severity ve priority arasındaki fark nedir?', en: 'What is the difference between severity and priority?' },
            a: {
              tr: "Severity, bir hatanın sisteme etkisinin derecesidir (çökme, veri kaybı, yalnızca görsel); priority ise hatanın ne kadar acil düzeltileceğidir. Severity teknik bir değerlendirmedir ve genelde QA belirler; priority iş bağlamına göre product owner tarafından verilir. Severity çoğunlukla sabit kalır, priority takvim ve iş koşulları değiştikçe değişir.",
              en: "Severity is the degree of a defect's impact on the system (a crash, data loss, cosmetic only); priority is how urgently it will be fixed. Severity is a technical assessment usually made by QA; priority is set by the product owner based on business context. Severity mostly stays the same, while priority changes as the calendar and business conditions change."
            }
          },
          {
            q: { tr: 'Yüksek severity düşük priority örneği nedir?', en: 'What is an example of high severity and low priority?' },
            a: {
              tr: "Yılda bir kez, yalnızca iki iç kullanıcının açtığı bir muhasebe raporunun çökmesi: özellik tamamen kullanılamaz olduğu için severity yüksektir, ama kullanım aylarca uzakta ve dar olduğu için düzeltme planlanabilir. Tersine, kampanyadan bir gün önce ana sayfadaki yanlış marka adı düşük severity ama yüksek priority örneğidir.",
              en: "A crash in an accounting report opened only once a year by two internal users: severity is high because the feature is completely unusable, but because usage is months away and narrow, the fix can be scheduled. Conversely, a misspelled brand name on the home page a day before a campaign is an example of low severity but high priority."
            }
          },
          {
            q: { tr: 'Severity\'yi kim, priority\'yi kim belirler?', en: 'Who sets severity and who sets priority?' },
            a: {
              tr: "Severity'yi genellikle bug'ı raporlayan QA, gözlenen etkiye dayanarak önerir. Priority'yi ise genellikle product owner ya da proje yöneticisi, triage toplantısında QA ve geliştiricilerin bilgisini de alarak belirler. Ekipten ekibe değişebilir; önemli olan iki kararın ayrı alanlarda ve gerekçesiyle tutulmasıdır.",
              en: "Severity is usually proposed by the QA who reports the bug, based on the observed impact. Priority is usually set by the product owner or project manager in a triage meeting, with input from QA and developers. It may vary from team to team; what matters is keeping the two decisions in separate fields with their reasons."
            }
          }
        ]
      },
      {
        type: 'quiz',
        question: {
          tr: 'Reklam kampanyası yarın başlıyor ve ana sayfada şirketin adı yanlış yazılmış. Bu bug için en doğru sınıflandırma hangisi?',
          en: 'The ad campaign starts tomorrow and the company name is misspelled on the home page. What is the most accurate classification for this bug?'
        },
        options: [
          { id: 'a', text: { tr: 'Yüksek severity, yüksek priority', en: 'High severity, high priority' } },
          { id: 'b', text: { tr: 'Düşük severity, yüksek priority', en: 'Low severity, high priority' } },
          { id: 'c', text: { tr: 'Yüksek severity, düşük priority', en: 'High severity, low priority' } },
          { id: 'd', text: { tr: 'Düşük severity, düşük priority', en: 'Low severity, low priority' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Sistemin hiçbir işlevi bozulmadığı için teknik etki, yani severity düşüktür. Ama kampanya yarın milyonlarca kişiye bu sayfayı gösterecek; marka itibarı ve takvim bunu acil yapar, yani priority yüksektir.",
          en: "No function of the system is broken, so the technical impact, the severity, is low. But tomorrow the campaign will show this page to millions; brand reputation and the calendar make it urgent, so priority is high."
        },
        retryQuestion: {
          question: {
            tr: 'Aşağıdakilerden hangisi zamanla değişme olasılığı daha yüksek olandır?',
            en: 'Which of the following is more likely to change over time?'
          },
          options: [
            { id: 'a', text: { tr: 'Severity, çünkü hatanın etkisi her gün farklıdır', en: 'Severity, because the bug\'s impact differs every day' } },
            { id: 'b', text: { tr: 'Priority, çünkü iş takvimi ve koşullar değişir', en: 'Priority, because the business calendar and conditions change' } },
            { id: 'c', text: { tr: 'İkisi de asla değişmez', en: 'Neither ever changes' } },
            { id: 'd', text: { tr: 'İkisi de her sprintte sıfırlanır', en: 'Both are reset every sprint' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Severity hatanın kendisine bağlıdır: rapor çöküyorsa bugün de bir ay sonra da çöker. Priority ise takvime bağlıdır; yıllık rapor dönemi yaklaştığında aynı hata P3'ten P1'e çıkabilir.",
            en: "Severity depends on the bug itself: if the report crashes, it crashes today and a month from now. Priority depends on the calendar; as the yearly reporting period nears, the same bug can move from P3 to P1."
          }
        }
      },
      {
        type: 'quiz',
        question: {
          tr: 'Bir ekipte açılan bug\'ların %90\'ı Critical / P1 olarak işaretleniyor. Bu durumun asıl sonucu nedir?',
          en: 'In a team, 90% of filed bugs are marked Critical / P1. What is the real consequence?'
        },
        options: [
          { id: 'a', text: { tr: 'Bug\'lar daha hızlı düzeltilir.', en: 'Bugs get fixed faster.' } },
          { id: 'b', text: { tr: 'Alanlar ayırt edici olmaktan çıkar; gerçekten acil olan bug diğerlerinin arasında kaybolur.', en: 'The fields stop distinguishing anything; the truly urgent bug gets lost among the others.' } },
          { id: 'c', text: { tr: 'Ürün kalitesi otomatik olarak artar.', en: 'Product quality rises automatically.' } },
          { id: 'd', text: { tr: 'Triage toplantısına gerek kalmaz.', en: 'There is no longer any need for triage.' } }
        ],
        correct: 'b',
        explanation: {
          tr: "Severity ve priority'nin değeri, bug'ları birbirinden ayırabilmelerinden gelir. Her şey en üst seviyede olunca sıralama anlamsızlaşır ve ekip sırayı yeniden, alanlara bakmadan tartışmak zorunda kalır. Kanıtla verilen severity, bu enflasyonun en iyi ilacıdır.",
          en: "The value of severity and priority comes from their ability to tell bugs apart. When everything is at the top level, sorting becomes meaningless and the team has to argue about the order again without looking at the fields. Severity backed by evidence is the best cure for this inflation."
        },
        retryQuestion: {
          question: {
            tr: 'Backlog\'u sıralarken birincil anahtar ve eşitlik bozucu ne olmalıdır?',
            en: 'When sorting the backlog, what should be the primary key and the tie-breaker?'
          },
          options: [
            { id: 'a', text: { tr: 'Birincil: severity, eşitlik bozucu: açılış tarihi', en: 'Primary: severity, tie-breaker: creation date' } },
            { id: 'b', text: { tr: 'Birincil: priority, eşitlik bozucu: severity', en: 'Primary: priority, tie-breaker: severity' } },
            { id: 'c', text: { tr: 'Birincil: raporu açan kişi, eşitlik bozucu: priority', en: 'Primary: the reporter, tie-breaker: priority' } },
            { id: 'd', text: { tr: 'Birincil: başlığın alfabetik sırası', en: 'Primary: alphabetical order of the title' } }
          ],
          correct: 'b',
          explanation: {
            tr: "Düzeltme sırası bir iş kararıdır, bu yüzden priority birincil anahtardır. Aynı priority'deki bug'lar arasında teknik etkisi daha ağır olan önce gelir; severity tam olarak bu eşitliği bozar.",
            en: "Fix order is a business decision, so priority is the primary key. Among bugs with the same priority, the one with the heavier technical impact comes first; severity breaks exactly that tie."
          }
        }
      }
    ]
  },

  // ── 11. SITE MAP ──────────────────────────────────────────────────────────────
  {
    title: { tr: '🗺️ Site Haritası — Bu Platformda Neler Var?', en: '🗺️ Site Map — What\'s on This Platform?' },
    blocks: [
      {
        type: 'simple-box',
        emoji: '🗺️',
        content: {
          tr: "Yazılım testi öğrenmek, bir şehirde ilk kez navigasyon kullanmak gibidir: GPS seni doğrudan hedefe götürür ama etraftaki sokakları, kestirmeleri ve tehlikeli bölgeleri ancak biraz dolaşarak öğrenirsin — o dolaşmayı doğru haritayla yapman zamandan kazandırır. 'Önce hangi konuyu öğreneyim sorusunu kendim çözemez miyim; neden bir roadmap\'e ihtiyacım var?' Çünkü 'Selenium mi önce, pytest mi?' sorusuna yanlış cevap versen Selenium öğrenmeye çalışırken Python\'u da sıfırdan öğrenmek zorunda olduğunu sonradan keşfedersin — önce Python → sonra pytest → sonra Selenium Page Object sıralaması hem öğrenme hızını artırır hem motivasyonu korur. Java\'da sertifikalı bir öğrenme yolun var: Syntax → OOP → Collections → Generics → Concurrency; test otomasyonunda da benzer bir hiyerarşi geçerlidir: Temel Test Kavramları → Programlama Dili → Test Framework → Araç → CI/CD Entegrasyonu. QA kariyeri açısından pratik değer: roadmap\'e göre ilerlediğinde her yeni konunun önceki konuya oturduğunu görürsün — hedefsiz atlama yöntemiyle ise 3 ayda 10 araç tanıyıp hiçbirini gerçek projede kullanamaz hale gelirsin.",
          en: "Learning software testing is like using GPS navigation in a city for the first time: the GPS takes you straight to the destination, but you only truly learn the surrounding streets, shortcuts, and dangerous zones by exploring a little — doing that exploring with the right map saves you time. 'Can't I figure out which topic to learn first on my own — why do I need a roadmap?' Because if you answer 'Selenium first or pytest first?' incorrectly you discover only later that learning Selenium requires also learning Python from scratch — the Python → pytest → Selenium Page Object sequence both speeds up learning and keeps motivation intact. In Java you have a certified learning path: Syntax → OOP → Collections → Generics → Concurrency; a similar hierarchy applies in test automation: Basic Testing Concepts → Programming Language → Test Framework → Tool → CI/CD Integration. The practical career value: following the roadmap, you find that every new topic builds on the previous one — the 'jump around randomly' approach results in knowing 10 tools after 3 months but being unable to use any of them in a real project."
        }
      },
      {
        type: 'heading',
        text: { tr: '🛡️ Test Temelleri & Manuel Test', en: '🛡️ Testing Fundamentals & Manual Testing' }
      },
      {
        type: 'link-grid',
        cols: 3,
        items: [
          { icon: '🛡️', route: '/what-is-testing', label: { tr: 'Yazılım Testi & QA Temelleri', en: 'Software Testing & QA Fundamentals' }, desc: { tr: 'Yazılım testi nedir, neden test yapılır, ISTQB temel prensipleri, QA vs QC ve SDET rolleri.', en: 'What is software testing, why we test, ISTQB core principles, QA vs QC, and SDET roles.' } },
          { icon: '✍️', route: '/manual-testing', label: { tr: 'Manuel Test Temelleri', en: 'Manual Testing Fundamentals' }, desc: { tr: 'Test senaryosu (test case) yazımı, hata (bug) raporlama, test tasarım teknikleri ve Agile QA süreçleri.', en: 'Writing test cases, reporting bugs, test design techniques, and Agile QA processes.' } },
          { icon: '🤖', route: '/test-automation', label: { tr: 'Test Otomasyonuna Giriş', en: 'Introduction to Test Automation' }, desc: { tr: 'Test otomasyonu nedir, ne zaman otomatikleştirilir, hangi araç seçilir, maliyet/ROI ve kariyer yol haritası.', en: 'What test automation is, when to automate, which tool to pick, cost/ROI, and the career roadmap.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🎨 UI / Web Test Otomasyonu', en: '🎨 UI / Web Test Automation' }
      },
      {
        type: 'link-grid',
        cols: 3,
        items: [
          { icon: '🟢', route: '/selenium', label: { tr: 'Selenium WebDriver', en: 'Selenium WebDriver' }, desc: { tr: "En yaygın web otomasyon aracı: locator stratejileri, wait'ler, gerçek senaryolar ve 50+ mülakat sorusu.", en: 'The most widely used web automation tool: locator strategies, waits, real scenarios, and 50+ interview questions.' } },
          { icon: '🎭', route: '/playwright', label: { tr: 'Playwright', en: 'Playwright' }, desc: { tr: 'Modern, hızlı ve otomatik bekleyen (auto-wait) yeni nesil web test aracı.', en: 'A modern, fast, auto-waiting next-generation web testing tool.' } },
          { icon: '🌲', route: '/cypress', label: { tr: 'Cypress', en: 'Cypress' }, desc: { tr: 'Modern frontend test aracı: test izolasyonu, time-travel, intercepting ve Selector Playground.', en: 'Modern frontend testing tool: test isolation, time-travel debugging, network intercepting, and Selector Playground.' } },
          { icon: '📏', route: '/gauge', label: { tr: 'Gauge', en: 'Gauge' }, desc: { tr: 'Markdown spec dosyalarıyla test otomasyonu: @Step bağlama, Selenium By locator ve JSON locator deposu.', en: 'Test automation with Markdown spec files: @Step bindings, Selenium By locators, and a JSON locator repository.' } },
          { icon: '🖥️', route: '/qa-frontend', label: { tr: 'QA için Frontend', en: 'Frontend for QA' }, desc: { tr: 'React/Angular kaynak kodunu okuyup oluşacak DOM\'u canlandır; kırılgan XPath yerine kalıcı locator seç.', en: 'Read React/Angular source, picture the DOM it produces, and pick durable locators instead of fragile XPath.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '📋 Süreç, İş Takibi & Hata Yönetimi', en: '📋 Process, Work Tracking & Defect Management' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '📋', route: '/jira', label: { tr: 'Jira', en: 'Jira' }, desc: { tr: 'Bug raporlama, issue türleri, workflow, JQL sorguları, Scrum/Kanban panoları, test yönetimi ve REST API ile otomasyon.', en: 'Bug reporting, issue types, workflows, JQL queries, Scrum/Kanban boards, test management, and REST API automation.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🔌 API Testi', en: '🔌 API Testing' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🔌', route: '/api-testing', label: { tr: 'API Testi (Uçtan Uca)', en: 'API Testing (End to End)' }, desc: { tr: 'Önce API\'yi Java, Express ve NestJS ile yaz; sonra DevTools, Swagger, Postman ve Playwright ile test et.', en: 'First build the API with Java, Express and NestJS, then test it with DevTools, Swagger, Postman and Playwright.' } },
          { icon: '📮', route: '/postman', label: { tr: 'Postman', en: 'Postman' }, desc: { tr: "Collection, environment, script ve Newman ile CI'a entegre API testi.", en: 'API testing with collections, environments, scripts, and CI integration via Newman.' } },
          { icon: '☕', route: '/rest-assured', label: { tr: 'REST Assured', en: 'REST Assured' }, desc: { tr: 'Java ile kod tabanlı API otomasyonu: given-when-then zinciri ve assertion\'lar.', en: 'Code-based API automation in Java: the given-when-then chain and assertions.' } },
          { icon: '📦', route: '/bruno', label: { tr: 'Bruno', en: 'Bruno' }, desc: { tr: 'Git tabanlı açık kaynak API client: .bru dosyaları, script yazımı, CLI otomasyonu ve Postman karşılaştırması.', en: 'Git-native open-source API client: .bru files, scripting, CLI automation, and a Postman comparison.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🗄️ Database Testi', en: '🗄️ Database Testing' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🗃️', route: '/sql', label: { tr: 'SQL & Veri Doğrulama', en: 'SQL & Data Validation' }, desc: { tr: 'SELECT, JOIN, GROUP BY ve interaktif sorgu pratiğiyle backend veri doğrulama.', en: 'Validate backend data with SELECT, JOIN, GROUP BY, and interactive query practice.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🧪 Uçtan Uca Pratik Ortamı (QA Shop)', en: '🧪 End-to-End Practice Environment (QA Shop)' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🛒', route: '/qa-shop', label: { tr: 'Pratik Dükkânı — buradan başla', en: 'Practice Store — start here' }, desc: { tr: 'Kararlı test id\'leri taşıyan, çalışan bir dükkân arayüzü. Kurulum gerekmeden açılır; Selenium, Playwright veya Cypress ile otomatikleştir.', en: 'A working store interface with stable test ids. It opens with no setup; automate it with Selenium, Playwright or Cypress.' } },
          { icon: '📋', route: '/qa-shop-spec', label: { tr: 'Şartname & User Story\'ler', en: 'Product Spec & User Stories' }, desc: { tr: '16 user story, kabul kriterleri, iş kuralları ve hata sözlüğü: test case yazma pratiğinin referansı.', en: '16 user stories, acceptance criteria, business rules and an error glossary: the reference for writing test cases.' } },
          { icon: '🗂️', route: '/qa-shop-backlog', label: { tr: 'Backlog: Gereksinimden Test\'e', en: 'Backlog: From Requirement to Test' }, desc: { tr: 'Gerçek bir şirketteki zincir: iş gereksinimi, epic, business story ve ayrı frontend/backend story\'leri.', en: 'The chain as it works in a real company: business requirement, epic, business story and separate frontend and backend stories.' } },
          { icon: '🔌', route: '/qa-shop-api', label: { tr: 'QA Shop API Sözleşmesi', en: 'QA Shop API Contract' }, desc: { tr: '46 endpoint\'in tamamı etiketlere ayrılmış: istek gövdeleri, kimlik başlıkları ve cevap şemalarıyla. Docker kurmadan da incelenir.', en: 'All 46 endpoints grouped by tag, with request bodies, auth headers and response schemas. Browsable without installing Docker.' } },
          { icon: '🛠️', route: '/qa-shop-setup', label: { tr: 'Kurulum: Docker & DBeaver', en: 'Setup: Docker & DBeaver' }, desc: { tr: 'Kendi makinende gerçek bir PostgreSQL ve REST API ayağa kaldır, DBeaver ile bağlan, endpoint\'leri Postman ile test et.', en: 'Bring a real PostgreSQL and REST API up on your own machine, connect with DBeaver, and test endpoints with Postman.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🔐 Güvenlik Testi', en: '🔐 Security Testing' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🛡️', route: '/security', label: { tr: 'Siber Güvenlik & OWASP Top 10', en: 'Security Testing & OWASP Top 10' }, desc: { tr: 'Web uygulaması sızma testi: SQLi, XSS, JWT, IDOR ve SSRF açıklarını interaktif simülasyonlarla öğren.', en: 'Web application penetration testing: learn SQLi, XSS, JWT, IDOR, and SSRF vulnerabilities with interactive simulations.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '📱 Mobil Test', en: '📱 Mobile Testing' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '📱', route: '/appium', label: { tr: 'Appium', en: 'Appium' }, desc: { tr: 'Android ve iOS\'ta gerçek cihaz/emülatör üzerinde dokunma, kaydırma gibi gerçek kullanıcı hareketlerini otomatikleştirme.', en: 'Automate real user gestures like tapping and swiping on real devices or emulators for Android and iOS.' } },
          { icon: '🎼', route: '/maestro', label: { tr: 'Maestro', en: 'Maestro' }, desc: { tr: 'Mobil UI testlerini derleme gerektirmeyen YAML flow\'larıyla yazma; otomatik bekleme, emülatör ve BrowserStack koşumu.', en: 'Write mobile UI tests as YAML flows with no compile step; built-in waiting, emulator and BrowserStack runs.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '⚡ Performans & Bulut Test Çalıştırma', en: '⚡ Performance & Cloud Test Execution' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '⚡', route: '/jmeter', label: { tr: 'JMeter', en: 'JMeter' }, desc: { tr: 'Yük testi (load testing), test planları ve performans raporları.', en: 'Load testing, test plans, and performance reports.' } },
          { icon: '☁️', route: '/browserstack', label: { tr: 'BrowserStack', en: 'BrowserStack' }, desc: { tr: 'Selenium/Playwright/Appium testlerini gerçek cihaz bulutunda çalıştırma.', en: 'Run Selenium/Playwright/Appium tests on a real device cloud.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🐳 DevOps, CI/CD & Cloud', en: '🐳 DevOps, CI/CD & Cloud' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🐙', route: '/git-github', label: { tr: 'Git & GitHub', en: 'Git & GitHub' }, desc: { tr: 'Versiyon kontrol temelleri, branch yönetimi, conflict çözümü ve GitHub Actions ile Pages arayüz rehberi.', en: 'Version control fundamentals, branch management, conflict resolution, and GitHub Actions/Pages UI guide.' } },
          { icon: '🐧', route: '/linux', label: { tr: 'Linux Temelleri', en: 'Linux Fundamentals' }, desc: { tr: 'Dosya sistemi, izinler (chmod), metin işleme (pipe/grep), süreç yönetimi ve QA için Linux senaryoları.', en: 'File system, permissions (chmod), text processing (pipes/grep), process management, and QA Linux scenarios.' } },
          { icon: '🐳', route: '/docker', label: { tr: 'Docker', en: 'Docker' }, desc: { tr: 'Container, image, Selenium Grid ve test ortamlarını izole şekilde ayağa kaldırma.', en: 'Containers, images, Selenium Grid, and spinning up isolated test environments.' } },
          { icon: '🔧', route: '/jenkins', label: { tr: 'Jenkins', en: 'Jenkins' }, desc: { tr: 'Pipeline, build aşamaları, test raporları ve otomatik tetiklenen CI/CD akışları.', en: 'Pipelines, build stages, test reports, and automatically triggered CI/CD flows.' } },
          { icon: '☸️', route: '/kubernetes', label: { tr: 'Kubernetes', en: 'Kubernetes' }, desc: { tr: 'Pod, deployment, service kavramları ve kubectl ile test ortamı yönetimi.', en: 'Pods, deployments, services, and managing test environments with kubectl.' } },
          { icon: '📨', route: '/kafka', label: { tr: 'Kafka', en: 'Kafka' }, desc: { tr: 'Producer/consumer, topic/partition kavramları ve event-driven sistemlerde test.', en: 'Producers/consumers, topics/partitions, and testing event-driven systems.' } },
          { icon: '🟧', route: '/aws', label: { tr: 'AWS', en: 'AWS' }, desc: { tr: 'QA otomasyonu için bulut servisleri, CI pipeline\'ları ve ölçeklenebilir test çalıştırma.', en: 'Cloud services for QA automation, CI pipelines, and scalable test execution.' } },
          { icon: '🔷', route: '/azure', label: { tr: 'Azure', en: 'Azure' }, desc: { tr: 'Azure DevOps pipeline\'ları, bulut test ortamları ve CI/CD iş akışları.', en: 'Azure DevOps pipelines, cloud test environments, and CI/CD workflows.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '💻 Programlama Dilleri', en: '💻 Programming Languages' }
      },
      {
        type: 'link-grid',
        cols: 3,
        items: [
          { icon: '☕', route: '/java', label: { tr: 'Java', en: 'Java' }, desc: { tr: 'Selenium/REST Assured otomasyonu ve mülakatlar için Java temelleri.', en: 'Java fundamentals for Selenium/REST Assured automation and interviews.' } },
          { icon: '🐍', route: '/python', label: { tr: 'Python', en: 'Python' }, desc: { tr: 'pytest, Selenium ve Playwright ile sıfırdan Python otomasyonu.', en: 'Python automation from scratch with pytest, Selenium, and Playwright.' } },
          { icon: '🔷', route: '/typescript', label: { tr: 'TypeScript', en: 'TypeScript' }, desc: { tr: 'Playwright TS ile tip güvenli (type-safe) test otomasyonu.', en: 'Type-safe test automation with Playwright TS.' } },
          { icon: '🟨', route: '/javascript', label: { tr: 'JavaScript', en: 'JavaScript' }, desc: { tr: 'QA otomasyonu için JavaScript: DOM, event\'ler, async yapılar ve event loop.', en: 'JavaScript for QA automation: the DOM, events, async structures, and the event loop.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🧩 Algoritmalar & Problem Çözme', en: '🧩 Algorithms & Problem Solving' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🧠', route: '/algorithms', label: { tr: 'Temel Algoritmalar', en: 'Basic Algorithms' }, desc: { tr: 'QA mülakatlarında sıkça sorulan algoritma soruları, dizi/sicim işlemleri ve interaktif soru bankası.', en: 'Algorithm questions frequently asked in QA interviews, array/string operations, and interactive question bank.' } },
          { icon: '🚀', route: '/advanced-algorithms', label: { tr: 'İleri Seviye Algoritmalar', en: 'Advanced Algorithms' }, desc: { tr: 'Arama ve sıralama algoritmaları, karmaşıklık analizi (Big O) ve gelişmiş problem çözme pratikleri.', en: 'Search and sort algorithms, complexity analysis (Big O), and advanced problem solving practices.' } },
          { icon: '⌨️', route: '/advanced-algorithms/practice', label: { tr: 'Algoritma Pratiği', en: 'Algorithm Practice' }, desc: { tr: '74 klasik mülakat sorusu: Java, JavaScript ya da Python ile kod yaz, testleri tarayıcıda çalıştır.', en: '74 classic interview problems: write Java, JavaScript or Python and run the tests in your browser.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🤖 Yapay Zekâ & QA', en: '🤖 Artificial Intelligence & QA' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🧠', route: '/claude-ai', label: { tr: 'Claude AI ile QA', en: 'QA with Claude AI' }, desc: { tr: 'Prompt engineering, test case üretimi, Selenium/Playwright otomasyonunda AI kullanımı, Claude Code ve MCP.', en: 'Prompt engineering, test case generation, using AI in Selenium/Playwright automation, Claude Code, and MCP.' } },
          { icon: '🕸️', route: '/llm-agents', label: { tr: 'LLM & AI Agent Temelleri', en: 'LLM & AI Agent Fundamentals' }, desc: { tr: 'LLM nedir, nasıl eğitilir ve bir testçi OpenAI API ile nasıl basit bir test agent\'ı yazar — uygulamalı lab\'larla.', en: 'What an LLM is, how it is trained, and how a tester builds a simple test agent with the OpenAI API, with hands-on labs.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🎮 Uygulamalı Lab & Simülasyon', en: '🎮 Hands-On Labs & Simulation' }
      },
      {
        type: 'link-grid',
        cols: 2,
        items: [
          { icon: '🏃', route: '/sprint', label: { tr: 'QA Sprint Simülatörü', en: 'QA Sprint Simulator' }, desc: { tr: 'Gerçek bir sprint\'i adım adım çalış: bug\'ı analiz et, test case yaz, otomatikleştir, CI hatasını oku, merge öncesi doğrula.', en: 'Work a real sprint step by step: analyze the bug, write the test case, automate it, read the CI failure, verify before merge.' } },
          { icon: '🧰', route: '/basit-backend', label: { tr: 'E-Ticaret SQL & API Lab', en: 'E-Commerce SQL & API Lab' }, desc: { tr: 'DBeaver ile PostgreSQL şeması ve mock veri kur, Next.js TypeScript API route\'ları yazıp endpoint ve header dene.', en: 'Set up a PostgreSQL schema and mock data with DBeaver, then write Next.js TypeScript API routes and try endpoints and headers.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '🗺️ Kariyer & Rehberlik', en: '🗺️ Career & Guidance' }
      },
      {
        type: 'link-grid',
        cols: 3,
        items: [
          { icon: '🗺️', route: '/qa-mentor', label: { tr: 'QA Mentor (AI)', en: 'QA Mentor (AI)' }, desc: { tr: 'AI destekli kariyer yol haritası oluşturucu: Manuel, Otomasyon veya DevOps yönelimli kişisel planlar.', en: 'AI-backed career roadmap builder: personalized plans tailored for Manual, Automation, or DevOps paths.' } },
          { icon: '💼', route: '/portfolio', label: { tr: 'QA Portfolyo', en: 'QA Portfolio' }, desc: { tr: 'Çözdüğün görevleri, kapattığın bug\'ları ve ustalaştığın konuları tek sayfada topla, Markdown olarak dışa aktar.', en: 'Collect the missions you solved, bugs you closed, and topics you mastered on one page, and export it as Markdown.' } },
          { icon: '🏆', route: '/leaderboard', label: { tr: 'Liderlik Tablosu', en: 'Leaderboard' }, desc: { tr: 'Ders ve quiz tamamlayarak en çok XP kazanan ilk 10 üyeyi gör.', en: 'See the top 10 members by XP, earned from completing lessons and quizzes.' } }
        ]
      },
      {
        type: 'heading',
        text: { tr: '📚 Karşılaştırma & Referans', en: '📚 Comparison & Reference' }
      },
      {
        type: 'link-grid',
        cols: 3,
        items: [
          { icon: '⚖️', route: '/test-frameworks', label: { tr: 'pytest vs Selenium vs Playwright', en: 'pytest vs Selenium vs Playwright' }, desc: { tr: 'Üç framework\'ün güçlü/zayıf yönlerini ve ne zaman hangisinin seçileceğini karşılaştırma.', en: 'Compare the strengths, trade-offs, and when to choose each of the three frameworks.' } },
          { icon: '📖', route: '/java-document', label: { tr: 'Java Referans Dokümanı', en: 'Java Reference Document' }, desc: { tr: 'Collections, OOP, exception ve concurrency konularını kapsayan aranabilir Java rehberi.', en: 'A searchable Java reference covering collections, OOP, exceptions, and concurrency.' } },
          { icon: '🐙', route: '/git-document', label: { tr: 'Git Referans Dokümanı', en: 'Git Reference Document' }, desc: { tr: 'Git kurulumu, hesap açma, branching, conflict ve gelişmiş Git konularını içeren rehber.', en: 'A searchable Git reference covering installation, account creation, branching, conflict resolution, and advanced Git concepts.' } }
        ]
      },
      learningRoadmapFilm,
      roadmapStep,
      roadmapPractice,
      {
        type: 'quiz',
        question: {
          tr: 'Bir QA, Python ile otomasyon yapmaya karar verip Python\'un temel söz dizimini hiç öğrenmeden doğrudan pytest + Selenium öğrenmeye başlarsa en olası sonuç nedir?',
          en: 'If a QA decides to automate with Python and jumps straight into pytest + Selenium without ever learning Python\'s basic syntax first, what is the most likely outcome?'
        },
        options: [
          { id: 'a', text: { tr: 'Hiçbir sorun çıkmaz, pytest ve Selenium kendi başına yeterlidir', en: 'No problem at all, pytest and Selenium are self-sufficient' } },
          { id: 'b', text: { tr: 'pytest\'in veya Selenium\'un verdiği bir hatanın aslında temel bir Python söz dizimi hatası olduğunu fark edemez, iki farklı problemi birbirine karıştırır', en: 'They can\'t tell that an error from pytest or Selenium is actually a basic Python syntax mistake — they conflate two different problems' } },
          { id: 'c', text: { tr: 'Sadece biraz daha yavaş öğrenir, sonuçta hiçbir fark olmaz', en: 'They just learn a bit slower, but it makes no real difference in the end' } },
          { id: 'd', text: { tr: 'Selenium\'un kendi söz dizimi vardır, Python bilgisine hiç gerek kalmaz', en: 'Selenium has its own syntax anyway, so Python knowledge is never needed' } }
        ],
        correct: 'b',
        explanation: {
          tr: 'Doğru sıra (dil → framework → araç) tam olarak bu yüzden var: Python\'u SEÇTİYSEN önce onun temel söz dizimini öğrenmen gerekir, çünkü pytest ve Selenium\'un Python API\'leri sıradan Python koduyla yazılır — bu temel olmadan "Selenium çalışmıyor" sandığın şey aslında unuttuğun bir Python kuralı olabilir. Not: bu sıralama SADECE Python yolunu seçenler için geçerlidir — Java bilen bir QA, Selenium\'un Java binding\'leriyle Python\'a hiç dokunmadan da tamamen çalışan bir otomasyon kurabilir; dil seçimi kişiye bağlıdır, zorunlu tek bir yol yoktur.',
          en: 'The correct order (language → framework → tool) exists exactly for this: if you CHOOSE Python, you need its basic syntax first, because pytest\'s and Selenium\'s Python APIs are written in ordinary Python code — without that base, what looks like "Selenium isn\'t working" might actually be a Python rule you haven\'t learned yet. Note: this order only applies to whoever picks the Python track — a QA who already knows Java can build a fully working automation setup using Selenium\'s Java bindings without ever touching Python; the language choice is up to the person, there is no single mandatory path.'
        },
        retryQuestion: {
          question: {
            tr: 'Python ile otomasyon yapmayı seçen bir QA için önerilen öğrenme sırası nedir?',
            en: 'What is the recommended learning order for a QA who chooses to automate with Python?'
          },
          options: [
            { id: 'a', text: { tr: 'Selenium → Python → pytest', en: 'Selenium → Python → pytest' } },
            { id: 'b', text: { tr: 'Python → Selenium → pytest', en: 'Python → Selenium → pytest' } },
            { id: 'c', text: { tr: 'Python → pytest → Selenium', en: 'Python → pytest → Selenium' } },
            { id: 'd', text: { tr: 'pytest → Selenium → Python', en: 'pytest → Selenium → Python' } }
          ],
          correct: 'c',
          explanation: {
            tr: 'Önce dil (Python), sonra o dilin test framework\'ü (pytest), en son da o framework üzerine kurulan araç (Selenium) öğrenilir — bu sıralama sadece Python yolunu seçenler içindir; Java veya TypeScript yolunu seçen birinde sıralama aynı mantıkla ama kendi diliyle işler.',
            en: 'First the language (Python), then that language\'s test framework (pytest), and finally the tool built on top of it (Selenium) — this order applies only to whoever picks the Python track; someone on the Java or TypeScript track follows the same logic with their own language instead.'
          }
        }
      }
    ]
  }
]

const trHero = {
  title: '🛡️ Yazılım Testi ve QA Temelleri',
  subtitle: 'Sıfırdan Başlayanlar İçin Test Mühendisliği Kılavuzu',
  intro: "Yazılım testinin ne olduğunu, modern yazılımdaki hayati önemini, ISTQB temellerini, Kalite Güvencesi (QA) ve SDET rollerinin ne anlama geldiğini somut örnekler ve günlük hayat benzetmeleriyle öğrenin.",
}

const trTabs = ['🎯 Giriş & Neden', '📖 ISTQB & Temeller', '🛡️ QA vs QC', '💻 SDET & Otomasyon', '🌐 Web, Mobil & Süreçler', '💨 Smoke & Sanity', '🔁 Regresyon Testi', '⬛ Kara Kutu & Beyaz Kutu', '📏 Sınır Değer & Eşdeğer Bölümleme', '🐞 Bug Raporu & Yaşam Döngüsü', '🚦 Severity & Priority', '🗺️ Site Haritası']

const enHero = {
  title: '🛡️ Software Testing & QA Fundamentals',
  subtitle: 'A Beginner\'s Guide to Software Test Engineering',
  intro: 'Learn what software testing is, its vital role in modern software development, ISTQB fundamentals, and the differences between QA, QC, and SDET roles with concrete real-world examples.',
}

const enTabs = ['🎯 Intro & Why', '📖 ISTQB & Core', '🛡️ QA vs QC', '💻 SDET & Automation', '🌐 Web, Mobile & Process', '💨 Smoke & Sanity', '🔁 Regression Testing', '⬛ Black-Box & White-Box', '📏 Boundary Values & Partitions', '🐞 Bug Report & Life Cycle', '🚦 Severity & Priority', '🗺️ Site Map']

const trSeoAnswer = 'Yazılım testi, bir uygulamanın beklendiği gibi çalışıp çalışmadığını, gerçek kullanıcıya ulaşmadan önce sistematik olarak kontrol etme sürecidir. Manuel test insan gözlemiyle yapılırken, otomasyon testi Selenium veya Playwright gibi araçlarla yazılan kod üzerinden tekrarlanır. En yaygın kullanım alanı, her yeni özellik eklendiğinde eski özelliklerin bozulmadığını doğrulayan regresyon testidir — bu da QA mühendisinin bir yazılım ekibindeki temel sorumluluğudur.';
const enSeoAnswer = 'Software testing is the process of systematically checking whether an application works as expected before it reaches real users. Manual testing relies on human observation, while automation testing repeats the same checks through code written with tools like Selenium or Playwright. Its most common use is regression testing — verifying that existing features still work after a new one is added — which is a core responsibility of a QA engineer on any software team.';

export const whatIsTestingData = {
  en: { hero: enHero, tabs: enTabs, sections, seoAnswer: enSeoAnswer },
  tr: { hero: trHero, tabs: trTabs, sections, seoAnswer: trSeoAnswer },
}

fillMissingCodeTrios(whatIsTestingData, 'what-is-testing')
