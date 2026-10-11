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
                tr: "Selenium'dan Kubernetes'e 30'dan fazla konu: filmle izle, sandbox'ta dene, mülakat sorularıyla pekiştir.",
                en: "30+ topics from Selenium to Kubernetes: watch the film, try it in a sandbox, then drill interview questions.",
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
                tr: "500 sanal kullanıcı, tek satır CSV. Thread Group'tan Listener'a zinciri filmle izle, sandbox'ta dene.",
                en: "500 virtual users, one CSV row. Watch the chain from Thread Group to Listener, then try it yourself.",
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
                tr: "Sorguyu tarayıcıda çalıştır, sonucu anında gör: SELECT'ten JOIN'e her konu denenebilir bir veritabanıyla.",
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
        '/test-frameworks': {
            mark: 'VS',
            headline: {
                tr: "Playwright mı, Selenium mu?",
                en: "Playwright or Selenium? Choose with examples",
            },
            hook: {
                tr: "pytest, Selenium ve Playwright'ı yan yana koy: async/await, locator, fixture ve trade-off'lar.",
                en: "Compare pytest, Selenium and Playwright in one QA stack: async/await, locators, fixtures and trade-offs.",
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
    },
}

// Kartı HENÜZ yazılmamış sayfalar. Bunlar SEO başlığından türetilen yedek kartı
// alır — görselsiz kalmazlar ama kanca cümleleri yoktur.
//
// Bu liste yalnızca KISALIR. Bir sayfanın kartını yazınca satırını buradan sil;
// kartı olan bir sayfayı listede bırakmak build'i kırar (ölü kayıt), listede
// olmayan kartsız sayfa da kırar.
export const PENDING_CARDS = [
    // API, DevOps, cloud
    '/postman', '/bruno', '/api-testing', '/rest-assured', '/docker',
    '/jenkins', '/kubernetes', '/kafka', '/linux', '/aws', '/azure', '/jira',
    '/security', '/claude-ai', '/llm-agents',
    // Temel kavramlar ve özel sayfalar
    '/what-is-testing', '/manual-testing', '/algorithms',
    '/advanced-algorithms', '/qa-mentor', '/sprint', '/portfolio',
    '/leaderboard', '/java-document', '/git-document', '/basit-backend',
    '/qa-shop-spec', '/qa-shop-backlog', '/qa-shop-api', '/qa-shop-setup',
]
