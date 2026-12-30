// ─────────────────────────────────────────────────────────────────────────────
// Paylaşım önizleme kartları — bir link LinkedIn, X, WhatsApp ya da Slack'te
// paylaşıldığında görünen 1200×630 görselin METNİ.
//
// Bu dosya uygulamaya GİRMEZ (hiçbir bileşen import etmez); yalnızca build
// sırasında scripts/build-og-images.mjs okur ve public/og/ altına görsel üretir.
//
// Her kart:
//   mark     — motifteki monogram, en çok 4 karakter (isteğe bağlı)
//   accent   — vurgu rengi, #rrggbb (isteğe bağlı; yoksa site moru)
//   headline — sayfanın SÖZÜ, en çok 46 karakter
//   hook     — tek somut cümle, en çok 110 karakter
//
// Karakter sınırı yalnızca ilk süzgeçtir: üreteç metni gerçekten dizer ve
// alana sığmayan kart build'i kırar. Emoji yazılmaz — gömülü yazı tipinde
// yoktur, boş kutu basılır.
//
// TR dizeleri ÇİFT tırnakla yazılır: "Locator'ı" gibi Türkçe ek alan terimler
// tek tırnaklı dizeyi erken kapatır.
// ─────────────────────────────────────────────────────────────────────────────

export const socialCardsData = {
    cards: {
        '/': {
            mark: 'QA',
            headline: {
                tr: "Test otomasyonunu deneyerek öğren",
                en: "Learn test automation by doing",
            },
            hook: {
                tr: "Selenium'dan Kubernetes'e 30'dan fazla konu: filmle izle, sandbox'ta dene, mülakatla pekiştir.",
                en: "30+ topics from Selenium to Kubernetes: a film to watch, a sandbox to try and interview questions to drill.",
            },
        },
        '/jmeter': {
            mark: 'JM',
            accent: '#f97316',
            headline: {
                tr: "JMeter: yük testindeki sessiz hatayı gör",
                en: "JMeter: catch the silent failures",
            },
            hook: {
                tr: "Assertion yoksa 200 dönen hata sayfası PASS görünür. Thread Group'tan Listener'a zinciri filmle izle.",
                en: "With no Assertion, an error page returned with 200 passes. Follow the chain from Thread Group to Listener.",
            },
        },
        '/selenium': {
            mark: 'Se',
            accent: '#22c55e',
            headline: {
                tr: "Selenium: flaky testin kök nedenini bul",
                en: "Selenium: find out why the test is flaky",
            },
            hook: {
                tr: "Locator stratejileri, wait yapıları ve Page Object Model: Java örnekleri, canlı sandbox, 50+ mülakat sorusu.",
                en: "Locator strategies, waits and Page Object Model: Java examples, a live sandbox and 50+ interview questions.",
            },
        },
        '/playwright': {
            mark: 'PW',
            accent: '#0ea5e9',
            headline: {
                tr: "Playwright: auto-waiting gerçekte ne yapar?",
                en: "Playwright: what auto-waiting really does",
            },
            hook: {
                tr: "Locator API, fixture ve API testi: TypeScript, Java ve Python örnekleri, kısa filmler ve canlı sandbox.",
                en: "Locators, fixtures and API testing with TypeScript, Java and Python examples, short films and a live sandbox.",
            },
        },
        '/sql': {
            mark: 'SQL',
            accent: '#38bdf8',
            headline: {
                tr: "SQL: test verisini kendin doğrula",
                en: "SQL: verify your own test data",
            },
            hook: {
                tr: "Sorguyu tarayıcıda çalıştır, sonucu anında gör: SELECT'ten JOIN'e, canlı bir veritabanında.",
                en: "Run the query in your browser and see the result at once: every topic from SELECT to JOIN on a live database.",
            },
        },
        '/qa-shop': {
            mark: 'Shop',
            accent: '#f59e0b',
            headline: {
                tr: "QA Shop: gerçek bir dükkânda bug avı",
                en: "QA Shop: hunt bugs in a real store",
            },
            hook: {
                tr: "Çalışan bir dükkân, gerçek API ve veritabanı. Defect'lerin yerini kimse söylemiyor; bulmak senin işin.",
                en: "A working store with a real API and database. Nobody tells you where the defects are. Finding them is the job.",
            },
        },

        // ── Dalga 1: otomasyon araçları ve diller ────────────────────────────
        '/cypress': {
            mark: 'cy',
            accent: '#2dd4bf',
            headline: {
                tr: "Cypress: time-travel ile hatanın izini sür",
                en: "Cypress: trace the failure with time-travel",
            },
            hook: {
                tr: "Retry-ability, cy.intercept() ve cy.clock(): JavaScript örnekleri, canlı sandbox ve 50 mülakat sorusu.",
                en: "Retry-ability, cy.intercept() and cy.clock(): JavaScript examples, a live sandbox and 50 interview questions.",
            },
        },
        '/python': {
            mark: 'Py',
            accent: '#ffd43b',
            headline: {
                tr: "Python: Java'dan pytest'e en kısa yol",
                en: "Python: from Java to pytest, fast",
            },
            hook: {
                tr: "Java karşılaştırmaları, pytest ve tarayıcıda çalışan alıştırmalar. 50+ mülakat sorusu.",
                en: "Java comparisons, pytest and exercises that run in your browser. 50+ interview questions.",
            },
        },
        '/typescript': {
            mark: 'TS',
            accent: '#3178c6',
            headline: {
                tr: "TypeScript: hatayı testten önce yakala",
                en: "TypeScript: catch bugs before the test runs",
            },
            hook: {
                tr: "Generics, utility types, Playwright örnekleri ve Java'dan hızlı geçiş. 50+ mülakat sorusu.",
                en: "Generics, utility types and Playwright examples, plus a quick on-ramp from Java and 50+ interview questions.",
            },
        },
        '/javascript': {
            mark: 'JS',
            accent: '#f7df1e',
            headline: {
                tr: "JavaScript: event loop'u adım adım izle",
                en: "JavaScript: watch the event loop step by step",
            },
            hook: {
                tr: "Lego oyun alanları, call stack ve queue animasyonları, async yapılar, DOM ve 50 mülakat sorusu.",
                en: "Lego playgrounds, call stack and queue animations, async code, the DOM and 50 interview questions.",
            },
        },
        '/java': {
            mark: 'Java',
            accent: '#f89820',
            headline: {
                tr: "Java: ilk testinden gerçek QA projesine",
                en: "Java: from first test to a real QA project",
            },
            hook: {
                tr: "JUnit5, TestNG, Cucumber, Selenium ve Playwright Java: uygulamalı alıştırmalar ve 50 mülakat sorusu.",
                en: "JUnit5, TestNG, Cucumber, Selenium and Playwright Java with hands-on exercises and 50 interview questions.",
            },
        },
        '/appium': {
            mark: 'Ap',
            accent: '#a855f7',
            headline: {
                tr: "Appium: mobil testi sıfırdan kur",
                en: "Appium: Android and iOS tests",
            },
            hook: {
                tr: "Android ve iOS: capability, locator, Page Object ve ürün arama senaryosu. 50 mülakat sorusu.",
                en: "Capabilities, locators and Page Object in a search scenario, with 50 interview questions.",
            },
        },
        '/gauge': {
            mark: 'Ga',
            headline: {
                tr: "Gauge: senaryoyu Markdown ile yaz",
                en: "Gauge: specs in plain Markdown",
            },
            hook: {
                tr: "Spec dosyaları, @Step bağlama, @FindBy PageFactory ve JSON locator deposu.",
                en: "Specs, @Step bindings, @FindBy PageFactory and a JSON locator repository.",
            },
        },
        '/maestro': {
            mark: 'Ma',
            headline: {
                tr: "Maestro: mobil testi YAML ile yaz",
                en: "Maestro: mobile tests in YAML",
            },
            hook: {
                tr: "Otomatik bekleme, Docker'da emülatör, BrowserStack ve Java pipeline'ında JUnit raporu.",
                en: "Built-in waiting, emulators in Docker, BrowserStack and JUnit reports in a Java pipeline.",
            },
        },
        '/test-frameworks': {
            mark: 'VS',
            headline: {
                tr: "Playwright mı, Selenium mu?",
                en: "Playwright or Selenium?",
            },
            hook: {
                tr: "pytest, Selenium ve Playwright'ı yan yana koy: async/await, locator, fixture ve trade-off'lar.",
                en: "Compare pytest, Selenium and Playwright side by side: async/await, locators and fixtures.",
            },
        },
        '/test-automation': {
            mark: 'Auto',
            headline: {
                tr: "Test otomasyonu: neyi otomatikleştirmeli?",
                en: "Test automation: what to automate",
            },
            hook: {
                tr: "Ne zaman otomatikleştirmeli, hangi araç seçilmeli, maliyet ve ROI ne olur, otomasyon neden başarısız olur?",
                en: "When to automate, which tool to pick, what it costs and returns, and why automation fails.",
            },
        },
        '/qa-frontend': {
            mark: 'FE',
            headline: {
                tr: "Frontend: sağlam locator'ı bul",
                en: "Frontend: find locators that won't break",
            },
            hook: {
                tr: "React ve Angular kaynağını oku, ürettiği DOM'u gör; kırılgan XPath yerine data-testid ve role seç.",
                en: "Read React and Angular source, picture the DOM it makes, and pick data-testid and role over fragile XPath.",
            },
        },
        '/browserstack': {
            mark: 'BS',
            headline: {
                tr: "BrowserStack: her tarayıcıda koş",
                en: "BrowserStack: test on every browser",
            },
            hook: {
                tr: "Selenium ve Playwright'ı bulutta çalıştır: capability ayarları, local testing, CI entegrasyonu, hata ayıklama.",
                en: "Run Selenium and Playwright in the cloud: capabilities, local testing, CI and debugging.",
            },
        },
        '/git-github': {
            mark: 'Git',
            accent: '#f05032',
            headline: {
                tr: "Git: merge conflict'ten korkma",
                en: "Git: don't panic at a merge conflict",
            },
            hook: {
                tr: "Branch'ten pull request'e ve GitHub Actions'a: görsel akışlar, komut pratiği, 50+ mülakat sorusu.",
                en: "From branch to pull request to GitHub Actions: visual workflows, command practice and 50+ interview questions.",
            },
        },
        // ── Dalga 2: API, DevOps, cloud ─────────────────────────────────────
        '/postman': {
            mark: 'Pm',
            accent: '#ff6c37',
            headline: {
                tr: "Postman: request'i teste çevir",
                en: "Postman: turn requests into tests",
            },
            hook: {
                tr: "Collection, environment, pm.test ve Newman ile CI'da koşan API testleri. 50+ mülakat sorusu.",
                en: "Collections, pm.test and Newman: API tests that run in CI. 50+ interview questions.",
            },
        },
        '/bruno': {
            mark: 'Bru',
            headline: {
                tr: "Bruno: Git'te yaşayan API testi",
                en: "Bruno: API tests that live in Git",
            },
            hook: {
                tr: "Düz metin .bru dosyaları, CLI otomasyonu ve Postman karşılaştırması. 50 mülakat sorusu.",
                en: "Plain-text .bru files, CLI automation, CI/CD and a Postman comparison. 50 interview questions.",
            },
        },
        '/api-testing': {
            mark: 'API',
            headline: {
                tr: "API testi: önce API'yi yaz",
                en: "API testing: build it first",
            },
            hook: {
                tr: "API'yi Java, Express ve NestJS ile yaz; DevTools, Swagger, Postman ve REST Assured ile test et.",
                en: "Build the API in Java, Express or NestJS, then test it with DevTools, Swagger, Postman and REST Assured.",
            },
        },
        '/rest-assured': {
            mark: 'RA',
            headline: {
                tr: "REST Assured: Java'da API testi",
                en: "REST Assured: API tests in Java",
            },
            hook: {
                tr: "Hamcrest assertion'ları, POJO serialization ve test chaining. 50 mülakat sorusu.",
                en: "Hamcrest assertions, POJO serialization and request chaining. 50 interview questions.",
            },
        },
        '/docker': {
            mark: 'Dkr',
            accent: '#2496ed',
            headline: {
                tr: "Docker: her makinede aynı test",
                en: "Docker: the same test everywhere",
            },
            hook: {
                tr: "Image, volume, Compose ve Selenium Grid: testi container'da koştur. 50 mülakat sorusu.",
                en: "Images, volumes, networks, Compose and Selenium Grid: run tests in containers. 50 interview questions.",
            },
        },
        '/jenkins': {
            mark: 'Jen',
            accent: '#d33833',
            headline: {
                tr: "Jenkins: testi pipeline'a bağla",
                en: "Jenkins: put tests in a pipeline",
            },
            hook: {
                tr: "Jenkinsfile, credentials, pytest ve Playwright koşumu, Slack raporu. 50 mülakat sorusu.",
                en: "Jenkinsfile, credentials, pytest and Playwright runs, Slack reports. 50 interview questions.",
            },
        },
        '/kubernetes': {
            mark: 'K8s',
            accent: '#326ce5',
            headline: {
                tr: "Kubernetes: test ortamını kur",
                en: "Kubernetes: build a test environment",
            },
            hook: {
                tr: "Pod, deployment, service, kubectl ve YAML: elle dene, hatayı gör. 50 mülakat sorusu.",
                en: "Pods, deployments, services, kubectl and YAML manifests, hands-on. 50 interview questions.",
            },
        },
        '/kafka': {
            mark: 'Kfk',
            headline: {
                tr: "Kafka: mesajın yolunu izle",
                en: "Kafka: follow a message's path",
            },
            hook: {
                tr: "Producer, consumer, topic ve partition mantığı, Spring Boot test senaryoları. 50 mülakat sorusu.",
                en: "Producers, consumers, topics, partitions and Spring Boot scenarios. 50 interview questions.",
            },
        },
        '/linux': {
            mark: 'Lx',
            accent: '#fcc624',
            headline: {
                tr: "Linux: CI agent'ta yolunu bul",
                en: "Linux: don't get lost on a CI agent",
            },
            hook: {
                tr: "Dosya sistemi, izinler, pipe, process ve bash script: terminalde hata ayıklamayı öğren. 50 mülakat sorusu.",
                en: "Permissions, pipes, processes and bash: debug in the terminal. 50 interview questions.",
            },
        },
        '/aws': {
            mark: 'AWS',
            accent: '#ff9900',
            headline: {
                tr: "AWS: testlerini buluta taşı",
                en: "AWS: take tests to the cloud",
            },
            hook: {
                tr: "AWS CLI kurulumu, S3, EC2 ve CodeBuild ile QA senaryoları, sık hatalar. 50 mülakat sorusu.",
                en: "AWS CLI setup, S3, EC2 and CodeBuild for QA, plus common errors. 50 interview questions.",
            },
        },
        '/azure': {
            mark: 'Az',
            accent: '#0078d4',
            headline: {
                tr: "Azure: pipeline'ı QA için kur",
                en: "Azure: set up a QA pipeline",
            },
            hook: {
                tr: "Azure DevOps pipeline'ları, Azure CLI, test ortamları ve sık hatalar. 50+ mülakat sorusu.",
                en: "Azure DevOps pipelines, Azure CLI, test environments and common errors. 50+ interview questions.",
            },
        },
        '/jira': {
            mark: 'Jira',
            accent: '#2684ff',
            headline: {
                tr: "Jira: bug raporunu doğru yaz",
                en: "Jira: bug reports that get fixed",
            },
            hook: {
                tr: "Bug raporu, workflow, JQL, Scrum ve Kanban panoları, Xray ve REST API ile otomasyon. 50+ mülakat sorusu.",
                en: "Bug reports, workflows, JQL, Scrum and Kanban boards, Xray and REST API automation. 50+ interview questions.",
            },
        },
        '/security': {
            mark: 'Sec',
            accent: '#ef4444',
            headline: {
                tr: "OWASP Top 10'u saldırı gözüyle gör",
                en: "OWASP Top 10, attacker's view",
            },
            hook: {
                tr: "SQLi, XSS, JWT, IDOR ve SSRF: Lego animasyonları ve simülasyonlarla dene. 50 mülakat sorusu.",
                en: "SQLi, XSS, JWT, IDOR and SSRF in Lego animations. 50 interview questions.",
            },
        },
        '/claude-ai': {
            mark: 'AI',
            accent: '#d97757',
            headline: {
                tr: "Claude ile test case üret",
                en: "Claude: generate test cases",
            },
            hook: {
                tr: "Prompt engineering, bug analizi, Selenium ve Playwright otomasyonu, Claude Code ve MCP. 50 mülakat sorusu.",
                en: "Prompt engineering, test cases, Playwright, Claude Code and MCP. 50 interview questions.",
            },
        },
        '/llm-agents': {
            mark: 'LLM',
            headline: {
                tr: "Kendi test agent'ını yaz",
                en: "Build your own test agent",
            },
            hook: {
                tr: "LLM, function calling, RAG testi ve red teaming: ilk agent laboratuvarın. 50+ mülakat sorusu.",
                en: "LLMs, function calling, RAG testing and red teaming. 50+ interview questions.",
            },
        },
        // ── Dalga 3: temel kavramlar ve özel sayfalar ───────────────────────
        '/what-is-testing': {
            mark: 'Test',
            headline: {
                tr: "Yazılım testi: temelden başla",
                en: "Software testing: start here",
            },
            hook: {
                tr: "ISTQB prensipleri, QA ile QC farkı, SDET rolü ve test türleri: örneklerle ve kısa filmlerle.",
                en: "ISTQB principles, QA vs QC, the SDET role and testing types, with real examples and short films.",
            },
        },
        '/manual-testing': {
            mark: 'MT',
            headline: {
                tr: "Manuel test: ilk test case'in",
                en: "Manual testing: write the case",
            },
            hook: {
                tr: "Test case yazımı, keşifsel test, bug raporu ve severity: etkileşimli alıştırmalarla öğren.",
                en: "Test case writing, exploratory testing, bug reports and severity, with interactive exercises.",
            },
        },
        '/algorithms': {
            mark: 'Alg',
            headline: {
                tr: "Algoritma: koddan önce düşün",
                en: "Algorithms: think before code",
            },
            hook: {
                tr: "Tarif, girdi-çıktı, karar, döngü, bellek ve hata ayıklama: görsel oyunlar ve akış şemalarıyla.",
                en: "Recipes, decisions, loops, memory and debugging: visual games and flowcharts.",
            },
        },
        '/advanced-algorithms': {
            mark: 'O(n)',
            headline: {
                tr: "Algoritmayı QA işine uygula",
                en: "Algorithms that solve QA problems",
            },
            hook: {
                tr: "Sıralama, binary search, graph traversal ve state machine: görsel laboratuvarlarda dene.",
                en: "Sorting, binary search, graph traversal, state machines and complexity in visual labs.",
            },
        },
        // 74 soru sayfası da bu kartı kullanır.
        '/advanced-algorithms/practice': {
            mark: '74',
            accent: '#10b981',
            headline: {
                tr: "74 algoritma sorusunu kodla çöz",
                en: "Solve 74 algorithm problems in code",
            },
            hook: {
                tr: "Java, JavaScript ya da Python yaz; testler tarayıcında gerçekten çalışır ve hangisi kaldıysa gösterir.",
                en: "Write Java, JavaScript or Python. Real tests run in your browser and show you which one failed.",
            },
        },
        '/qa-mentor': {
            mark: 'Map',
            headline: {
                tr: "QA kariyer yol haritanı çiz",
                en: "Your personal QA career map",
            },
            hook: {
                tr: "Deneyim seviyene, hedeflerine ve araç tercihlerine göre adım adım yol haritası.",
                en: "A step-by-step roadmap built from your experience level, goals and tool preferences.",
            },
        },
        '/sprint': {
            mark: 'Spr',
            headline: {
                tr: "Sprint: bug'ı merge'e taşı",
                en: "Sprint: take a bug to merge",
            },
            hook: {
                tr: "Bug'ı analiz et, test case yaz, otomatikleştir, CI hatasını oku, merge'den önce doğrula.",
                en: "Analyze the bug report, write the test case, automate it, read the CI failure, gate the merge.",
            },
        },
        '/portfolio': {
            mark: 'Port',
            headline: {
                tr: "Pratiğini somut kanıta çevir",
                en: "Turn your practice into proof",
            },
            hook: {
                tr: "Çözdüğün görevler, kapattığın bug'lar ve ustalaştığın konular tek sayfada; Markdown olarak dışa aktar.",
                en: "Missions solved, bugs closed and topics mastered, on one page you can export.",
            },
        },
        '/leaderboard': {
            mark: 'XP',
            headline: {
                tr: "XP tablosunda yerini al",
                en: "See where you rank on XP",
            },
            hook: {
                tr: "Ders ve quiz tamamlayarak XP kazan; ilk 10 LearnQA.dev üyesini gör.",
                en: "Earn XP by completing lessons and quizzes, and see the top 10 LearnQA.dev members.",
            },
        },
        '/java-document': {
            mark: 'Jv',
            accent: '#f89820',
            headline: {
                tr: "Java: QA için referans rehber",
                en: "Java: a reference for QA",
            },
            hook: {
                tr: "Collection'lar, OOP, exception yönetimi, concurrency ve test desenleri: pratik bir referans.",
                en: "Collections, OOP, exceptions, concurrency and testing patterns in one practical reference.",
            },
        },
        '/git-document': {
            mark: 'Git',
            accent: '#f05032',
            headline: {
                tr: "Git ve GitHub: QA için rehber",
                en: "Git and GitHub: a QA reference",
            },
            hook: {
                tr: "Kurulum, hesap ayarları, branch açma, conflict çözme, stash ve rebase: kısa ve pratik.",
                en: "Installation, accounts, branching, conflict resolution, stash and rebase: short and practical.",
            },
        },
        '/basit-backend': {
            mark: 'BB',
            headline: {
                tr: "Backend'i elle kur, sonra test et",
                en: "Build a backend, then test it",
            },
            hook: {
                tr: "DBeaver ile PostgreSQL şeması, mock veri, Next.js TypeScript API route'ları, endpoint ve header denemeleri.",
                en: "A PostgreSQL schema in DBeaver, mock data and Next.js TypeScript API routes you can test.",
            },
        },
        '/qa-shop-spec': {
            mark: 'Spec',
            accent: '#f59e0b',
            headline: {
                tr: "QA Shop: ürünü önce anla",
                en: "QA Shop: the product first",
            },
            hook: {
                tr: "16 user story, iş kuralları ve veri modeli: test yazmadan önce okuyacağın ürün belgesi.",
                en: "16 user stories, business rules and the data model: read it before you write a test.",
            },
        },
        '/qa-shop-backlog': {
            mark: 'Epic',
            accent: '#f59e0b',
            headline: {
                tr: "Backlog'u baştan sona oku",
                en: "Read a real backlog end to end",
            },
            hook: {
                tr: "8 iş gereksinimi, 6 epic, 16 user story ve ayrı frontend ve backend story'leri.",
                en: "8 business requirements, 6 epics, 16 user stories and separate frontend and backend stories.",
            },
        },
        '/qa-shop-api': {
            mark: 'API',
            accent: '#f59e0b',
            headline: {
                tr: "Test etmeden önce sözleşmeyi oku",
                en: "Read a real OpenAPI contract",
            },
            hook: {
                tr: "Tag'li endpoint'ler, request body'leri ve response şemaları: gerçek bir OpenAPI belgesi.",
                en: "Endpoints grouped by tag, request bodies and response schemas: a real OpenAPI contract.",
            },
        },
        '/qa-shop-setup': {
            mark: 'Dkr',
            accent: '#f59e0b',
            headline: {
                tr: "Test ortamını makinede kur",
                en: "Run the test stack locally",
            },
            hook: {
                tr: "Docker kurulumu, DBeaver bağlantısı, OpenAPI sözleşmesi ve Postman ile ilk endpoint testi.",
                en: "Docker setup, a DBeaver connection, the OpenAPI contract and a first Postman test.",
            },
        },
    },
}

// Kartı HENÜZ yazılmamış sayfalar. Bunlar SEO başlığından türetilen yedek kartı
// alır — görselsiz kalmazlar ama kanca cümleleri yoktur.
//
// Bu liste yalnızca KISALIR. Bir sayfanın kartını yazınca satırını buradan sil;
// kartı olan bir sayfayı listede bırakmak build'i kırar (ölü kayıt), listede
// olmayan kartsız sayfa da kırar.
export const PENDING_CARDS = []
