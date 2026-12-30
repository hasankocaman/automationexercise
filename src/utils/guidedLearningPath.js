// src/utils/guidedLearningPath.js
//
// ÖĞRENME YOLUNUN TEK KAYNAĞI.
//
// Aynı yol daha önce beş ayrı yerde, beş ayrı sayıyla (4 / 6 / 9 / 10 / 01-06)
// ve iki farklı sırayla anlatılıyordu. Artık hepsi buradan TÜRETİLİR:
//   - ana sayfa hero özeti (GUIDED_PHASES)
//   - ana sayfa üst menüsündeki "Öğrenme Yolu" listesi (GUIDED_PHASES)
//   - ana sayfa yol haritası bölümü (GUIDED_STAGES)
//   - ders üstü yol haritası şeridi (TopicRoadmapBar)
//   - ders sonu "sıradaki ders" kartı (NextStepBridge → resolveNextStepForRoute)
//
// Adım eklemek, silmek ya da sıralamak YALNIZCA bu dosyada yapılır.
// scripts/check-learning-path.mjs build'de şunu doğrular: yayındaki her ders
// sayfası tam olarak bir adıma bağlıdır, adım numaraları 1..N ardışıktır ve
// her bölüm adımları bir kez kapsar.
//
// Adım tipleri:
//   single   — tek ders
//   choice   — seçeneklerden BİRİ yeterlidir (dil, UI aracı)
//   sequence — dersler SIRAYLA alınır (Postman → API Testing → SQL → REST Assured)
// Bir adımdaki rota rolleri:
//   lessons  — adımın asıl dersleri (choice'ta seçenekler, sequence'te sıra)
//   intro    — adımdan ÖNCE okunabilecek hazırlık dersleri (sıradaki = bu adımın kendisi)
//   related  — isteğe bağlı/alternatif dersler (sıradaki = bir sonraki adım)
//
// Not: importlar uzantılıdır, çünkü build kapısı bu dosyayı düz Node ile okur.

import { basePathOf } from './sectionRoutes.js'
import { readMentorProfile, getLocalCompletedRoutes } from './careerMapProfile.js'

export const PREF_LANG_KEY = 'lqa_guided_lang'
export const PREF_TOOL_KEY = 'lqa_guided_tool'

// Bu sayfalarda ders üstü yol haritası şeridi GÖSTERİLMEZ:
// - /qa-shop* otomasyon hedefidir (DOM sade kalmalı)
// - geri kalanlar araç/meta sayfalarıdır
const EXCLUDED_BAR_PREFIXES = [
    '/qa-shop',
    '/qa-mentor',
    '/sprint',
    '/portfolio',
    '/leaderboard',
    '/verify-certificate',
    '/qa-assistant',
]

// Yayında olup BİLEREK hiçbir adıma bağlanmayan sayfalar (ders değil).
// Build kapısı bu listeyi okur; buraya eklenen her sayfanın gerekçesi yazılır.
export const NON_PATH_ROUTES = {
    '/': 'ana sayfa — yolun kendisini gösterir',
    '/qa-mentor': 'kişisel harita sihirbazı — yolu kişiselleştirir, yolun adımı değildir',
    '/leaderboard': 'XP liderlik tablosu — ders değil',
    '/qa-shop-backlog': 'QA Shop iç belgesi — 10. adımın şartname sayfasından ulaşılır',
    '/qa-shop-api': 'QA Shop API sözleşmesi — 10. adımın şartname sayfasından ulaşılır',
    '/advanced-algorithms/practice': 'algoritma pratiği: ders değil, /advanced-algorithms dersinden ulaşılır',
}

// ─── Ders kataloğu: başlık + tek cümlelik açıklama (+ seçim rozeti) ─────────
// desc yalnızca adımın asıl dersleri için zorunludur (kartlarda görünür).
export const LESSONS = {
    '/what-is-testing': {
        title: { tr: 'Test Nedir?', en: 'What is Testing?' },
        desc: {
            tr: 'Testin neden yapıldığını, hatanın maliyetini ve temel test türlerini öğren.',
            en: 'Learn why we test, what a defect really costs, and the core types of testing.',
        },
    },
    '/algorithms': {
        title: { tr: 'Algoritma Temeli', en: 'Algorithm Basics' },
        desc: {
            tr: 'Kod yazmaya başlamadan önce problem çözme, akış şeması ve algoritmik düşünme mantığını kur.',
            en: 'Build logical problem-solving, flowcharts, and algorithmic thinking before writing code.',
        },
    },
    '/advanced-algorithms': { title: { tr: 'İleri Algoritmalar', en: 'Advanced Algorithms' } },
    '/manual-testing': {
        title: { tr: 'Manuel Test Atölyesi', en: 'Manual Testing Workshop' },
        desc: {
            tr: 'Test senaryosu tasarımı, sınır değer analizi, keşif testi ve bug raporlamayı uygula.',
            en: 'Practice test case design, boundary value analysis, exploratory testing, and bug reporting.',
        },
    },
    '/java': {
        title: { tr: 'Java', en: 'Java' },
        badge: { tr: 'Kurumsal Öneri', en: 'Enterprise Pick' },
        desc: {
            tr: 'Banka, telekom ve kurumsal QA ilanlarının en yaygın standardı.',
            en: 'Most widely requested language in enterprise, banking, and telecom QA.',
        },
    },
    '/python': {
        title: { tr: 'Python', en: 'Python' },
        badge: { tr: 'Hızlı Başlangıç', en: 'Fast Start' },
        desc: {
            tr: 'Okunaklı sözdizimiyle otomasyona hızlı giriş ve veri/AI ekosistemi.',
            en: 'Readable syntax for rapid test scripting and AI/data workflows.',
        },
    },
    '/typescript': {
        title: { tr: 'TypeScript', en: 'TypeScript' },
        badge: { tr: 'Modern Web', en: 'Modern Web' },
        desc: {
            tr: 'Tip güvenli modern frontend ve Playwright otomasyon ekosistemi.',
            en: 'Type-safe modern web stack and flagship Playwright ecosystem.',
        },
    },
    '/javascript': { title: { tr: 'JavaScript', en: 'JavaScript' } },
    '/java-document': { title: { tr: 'Java Başvuru Kitabı', en: 'Java Reference' } },
    '/git-github': {
        title: { tr: 'Git & GitHub', en: 'Git & GitHub' },
        desc: {
            tr: 'Otomasyon projesi kurmadan önce kodunu versiyonlamayı, branch ve Pull Request akışını öğren.',
            en: 'Master version control, branching, and Pull Requests before building your test automation project.',
        },
    },
    '/git-document': { title: { tr: 'Git Başvuru Kitabı', en: 'Git Reference' } },
    '/test-automation': { title: { tr: 'Otomasyona Giriş', en: 'Test Automation Intro' } },
    '/qa-frontend': { title: { tr: 'QA için Frontend', en: 'Frontend for QA' } },
    '/test-frameworks': { title: { tr: 'Framework Karşılaştırma', en: 'Framework Comparison' } },
    '/selenium': {
        title: { tr: 'Selenium', en: 'Selenium' },
        badge: { tr: 'Sektör Klasiği', en: 'Industry Classic' },
        desc: {
            tr: 'En geniş kurumsal iş ilanı havuzu; Java ve Python ile tam uyum.',
            en: 'Largest enterprise job market footprint across Java and Python.',
        },
    },
    '/playwright': {
        title: { tr: 'Playwright', en: 'Playwright' },
        badge: { tr: 'Modern E2E', en: 'Modern E2E' },
        desc: {
            tr: 'Auto-wait, Trace Viewer ve paralel koşu ile modern tarayıcı otomasyonu.',
            en: 'Auto-wait, Trace Viewer, and fast cross-browser parallel execution.',
        },
    },
    '/cypress': {
        title: { tr: 'Cypress', en: 'Cypress' },
        badge: { tr: 'JS / TS Odaklı', en: 'JS / TS Focused' },
        desc: {
            tr: 'Time-travel debugging ile hızlı frontend ve component E2E testleri.',
            en: 'Time-travel debugging and fast in-browser frontend E2E testing.',
        },
    },
    '/gauge': { title: { tr: 'Gauge', en: 'Gauge' } },
    '/appium': { title: { tr: 'Appium (Mobil)', en: 'Appium (Mobile)' } },
    '/maestro': { title: { tr: 'Maestro (Mobil)', en: 'Maestro (Mobile)' } },
    '/browserstack': { title: { tr: 'BrowserStack', en: 'BrowserStack' } },
    '/jira': {
        title: { tr: 'Jira & İş Takibi', en: 'Jira & Issue Tracking' },
        desc: {
            tr: 'Bulduğun bug’ları ve test koşularını gerçek Scrum/Kanban iş akışında yönet.',
            en: 'Manage bugs and test runs in real Scrum/Kanban workflows and JQL.',
        },
    },
    '/postman': {
        title: { tr: 'Postman', en: 'Postman' },
        desc: {
            tr: 'Arayüzün arkasındaki REST servislerini, HTTP status kodlarını ve JSON body’lerini doğrula.',
            en: 'Validate REST endpoints, HTTP status codes, and JSON payloads behind the UI.',
        },
    },
    '/api-testing': {
        title: { tr: 'API Testing', en: 'API Testing' },
        desc: {
            tr: 'HTTP anatomisi, auth mekanizmaları ve hatanın hangi backend katmanında doğduğunu bulmayı derinleştir.',
            en: 'Deepen your mastery of HTTP anatomy, auth flows, and backend error isolation.',
        },
    },
    '/sql': {
        title: { tr: 'SQL', en: 'SQL' },
        desc: {
            tr: 'Arayüzde ya da API’de yapılan işlemin veritabanına doğru yazıldığını JOIN sorgularıyla test et.',
            en: 'Verify that UI and API actions persist accurately in the database using SQL and JOINs.',
        },
    },
    '/rest-assured': {
        title: { tr: 'REST Assured', en: 'REST Assured' },
        desc: {
            tr: 'Elle yaptığın API kontrollerini kodla yazılmış, tekrar koşulabilir testlere dönüştür.',
            en: 'Turn manual API checks into maintainable, code-driven automated API test suites.',
        },
    },
    '/bruno': { title: { tr: 'Bruno', en: 'Bruno' } },
    '/basit-backend': { title: { tr: 'Basit Backend Lab', en: 'Simple Backend Lab' } },
    '/linux': {
        title: { tr: 'Linux', en: 'Linux' },
        desc: {
            tr: 'Container’larda ve CI sunucularında test koşmak için gereken terminal ve log analizi becerileri.',
            en: 'The terminal commands, permissions, and log analysis needed for Docker and CI servers.',
        },
    },
    '/docker': {
        title: { tr: 'Docker', en: 'Docker' },
        desc: {
            tr: 'Test ortamlarını ve tarayıcı grid’lerini izole container’larda tek komutla ayağa kaldır.',
            en: 'Run isolated test environments and browser grids reproducibly inside Docker containers.',
        },
    },
    '/jenkins': {
        title: { tr: 'Jenkins (CI/CD)', en: 'Jenkins (CI/CD)' },
        desc: {
            tr: 'Her commit’te UI ve API testlerini otomatik tetikleyen pipeline’lar kur.',
            en: 'Build automated pipelines that run your UI and API test suites on every commit.',
        },
    },
    '/jmeter': { title: { tr: 'JMeter', en: 'JMeter' } },
    '/aws': { title: { tr: 'AWS', en: 'AWS' } },
    '/azure': { title: { tr: 'Azure', en: 'Azure' } },
    '/kubernetes': { title: { tr: 'Kubernetes', en: 'Kubernetes' } },
    '/kafka': { title: { tr: 'Kafka', en: 'Kafka' } },
    '/security': { title: { tr: 'Güvenlik (OWASP)', en: 'Security (OWASP)' } },
    '/claude-ai': { title: { tr: 'Claude AI', en: 'Claude AI' } },
    '/llm-agents': { title: { tr: 'LLM Agent’ları', en: 'LLM Agents' } },
    '/qa-shop': {
        title: { tr: 'QA Shop Canlı Proje', en: 'QA Shop Live Project' },
        desc: {
            tr: 'Manuel, UI otomasyon, API ve SQL becerilerini gerçek API ve veritabanı olan bir dükkânda birleştir.',
            en: 'Apply your manual, UI automation, API, and SQL skills on a shop with a real API and database.',
        },
    },
    '/qa-shop-spec': { title: { tr: 'Şartname & User Story', en: 'Spec & User Stories' } },
    '/qa-shop-setup': { title: { tr: 'QA Shop Kurulumu', en: 'QA Shop Setup' } },
    '/sprint': { title: { tr: 'Sprint Simülatörü', en: 'Sprint Simulator' } },
    '/portfolio': { title: { tr: 'QA Portfolyo', en: 'QA Portfolio' } },
}

// ─── 10 adım ─────────────────────────────────────────────────────────────────
export const GUIDED_STAGES = [
    {
        id: 'fundamentals',
        num: 1,
        type: 'single',
        label: { tr: 'Test Nedir?', en: 'Testing Basics' },
        summary: {
            tr: 'Yazılım testinin mantığını ve hatanın gerçek maliyetini kavra.',
            en: 'Understand the logic of software testing and the real cost of a defect.',
        },
        lessons: ['/what-is-testing'],
    },
    {
        id: 'algorithms',
        num: 2,
        type: 'single',
        label: { tr: 'Algoritma', en: 'Algorithms' },
        summary: {
            tr: 'Kod yazmadan önce problemi adımlara bölmeyi öğren.',
            en: 'Learn to break a problem into steps before writing code.',
        },
        lessons: ['/algorithms'],
        related: ['/advanced-algorithms'],
    },
    {
        id: 'manual',
        num: 3,
        type: 'single',
        label: { tr: 'Manuel Test', en: 'Manual Testing' },
        summary: {
            tr: 'Test senaryosu tasarla, sınır değerleri dene, bug raporu yaz.',
            en: 'Design test cases, probe boundary values, write bug reports.',
        },
        lessons: ['/manual-testing'],
    },
    {
        id: 'language',
        num: 4,
        type: 'choice',
        prefKey: PREF_LANG_KEY,
        label: { tr: 'Programlama Dili', en: 'Programming Language' },
        summary: {
            tr: 'Hedefine uygun BİR dil seç: Java, Python ya da TypeScript.',
            en: 'Pick ONE language that fits your goal: Java, Python, or TypeScript.',
        },
        choiceHeading: { tr: 'Programlama Dilini Seç', en: 'Choose Your Programming Language' },
        choiceSubtitle: {
            tr: 'Üç dili birden değil, hedeflediğin QA işine uygun tek bir ana dil seç. Dilden sonraki ortak adım Git & GitHub.',
            en: 'Pick one primary language that matches your target QA role rather than all three. The shared step after that is Git & GitHub.',
        },
        helper: {
            to: '/qa-mentor',
            label: {
                tr: 'Kararsız mısın? 1 dakikalık QA Mentor sana uygun dili önersin →',
                en: 'Not sure? Let the 1-min QA Mentor recommend one →',
            },
        },
        lessons: ['/java', '/python', '/typescript'],
        related: ['/javascript', '/java-document'],
    },
    {
        id: 'git',
        num: 5,
        type: 'single',
        label: { tr: 'Git & GitHub', en: 'Git & GitHub' },
        summary: {
            tr: 'Kodunu versiyonla, branch aç, Pull Request gönder.',
            en: 'Version your code, open branches, send Pull Requests.',
        },
        lessons: ['/git-github'],
        related: ['/git-document'],
    },
    {
        id: 'ui-tool',
        num: 6,
        type: 'choice',
        prefKey: PREF_TOOL_KEY,
        label: { tr: 'UI Test Aracı', en: 'UI Test Tool' },
        summary: {
            tr: 'Bir tarayıcı otomasyon aracı seç: Selenium, Playwright ya da Cypress.',
            en: 'Pick one browser automation tool: Selenium, Playwright, or Cypress.',
        },
        choiceHeading: { tr: 'UI Test Otomasyon Aracını Seç', en: 'Choose Your UI Test Automation Tool' },
        choiceSubtitle: {
            tr: 'Seçtiğin dile ve hedeflediğin ilanlara uyan bir araçla devam et; üçünü birden öğrenmen gerekmez.',
            en: 'Continue with the tool that fits your language and target roles; you do not need all three.',
        },
        helper: {
            to: '/test-automation',
            label: {
                tr: 'Önce karşılaştırmak mı istiyorsun? Otomasyona Giriş →',
                en: 'Want to compare first? Test Automation Intro →',
            },
        },
        intro: ['/test-automation', '/qa-frontend', '/test-frameworks'],
        lessons: ['/selenium', '/playwright', '/cypress'],
        related: ['/gauge', '/appium', '/maestro', '/browserstack'],
    },
    {
        id: 'jira',
        num: 7,
        type: 'single',
        label: { tr: 'Jira', en: 'Jira' },
        summary: {
            tr: 'Bug’ları ve test koşularını Scrum/Kanban akışında takip et.',
            en: 'Track bugs and test runs in a Scrum/Kanban workflow.',
        },
        lessons: ['/jira'],
    },
    {
        id: 'api-sql',
        num: 8,
        type: 'sequence',
        label: { tr: 'API & SQL', en: 'API & SQL' },
        summary: {
            tr: 'Arayüzün arkasını test et: önce API, sonra veritabanı, en son kodla API otomasyonu.',
            en: 'Test behind the UI: API first, then the database, then coded API automation.',
        },
        lessons: ['/postman', '/api-testing', '/sql', '/rest-assured'],
        related: ['/bruno', '/basit-backend'],
    },
    {
        id: 'devops',
        num: 9,
        type: 'sequence',
        label: { tr: 'Linux, Docker & CI/CD', en: 'Linux, Docker & CI/CD' },
        summary: {
            tr: 'Testlerini sunucuda, container içinde ve her commit’te otomatik koştur.',
            en: 'Run your tests on servers, inside containers, and on every commit.',
        },
        lessons: ['/linux', '/docker', '/jenkins'],
        related: ['/jmeter', '/aws', '/azure', '/kubernetes', '/kafka', '/security', '/claude-ai', '/llm-agents'],
    },
    {
        id: 'project',
        num: 10,
        type: 'single',
        label: { tr: 'Canlı Proje: QA Shop', en: 'Live Project: QA Shop' },
        summary: {
            tr: 'Öğrendiğin her şeyi gerçek API ve veritabanı olan bir dükkânda birleştir.',
            en: 'Combine everything you learned on a shop with a real API and database.',
        },
        lessons: ['/qa-shop'],
        related: ['/qa-shop-spec', '/qa-shop-setup', '/sprint', '/portfolio'],
    },
]

// ─── 4 bölüm: hero özeti ve menü için adımların gruplanmış hâli ────────────
export const GUIDED_PHASES = [
    { id: 'foundations', label: { tr: 'Temeller', en: 'Foundations' }, stageIds: ['fundamentals', 'algorithms', 'manual'] },
    { id: 'coding', label: { tr: 'Kod & Versiyon Kontrolü', en: 'Code & Version Control' }, stageIds: ['language', 'git'] },
    { id: 'automation', label: { tr: 'Otomasyon & Süreç', en: 'Automation & Workflow' }, stageIds: ['ui-tool', 'jira', 'api-sql'] },
    { id: 'delivery', label: { tr: 'CI/CD & Gerçek Proje', en: 'CI/CD & Real Project' }, stageIds: ['devops', 'project'] },
]

export const TOTAL_STAGES = GUIDED_STAGES.length

// ─── Okuma yardımcıları ──────────────────────────────────────────────────────
const pick = (obj, isTr) => (obj ? (isTr ? obj.tr : obj.en) : '')

export function stageById(id) {
    return GUIDED_STAGES.find((s) => s.id === id) || null
}

export function stagesOfPhase(phase) {
    return phase.stageIds.map(stageById).filter(Boolean)
}

/** "1–3" gibi adım aralığı. */
export function phaseRange(phase) {
    const nums = stagesOfPhase(phase).map((s) => s.num)
    const lo = Math.min(...nums)
    const hi = Math.max(...nums)
    return lo === hi ? String(lo) : `${lo}–${hi}`
}

export function lessonTitle(route, isTr) {
    const entry = LESSONS[route]
    return entry ? pick(entry.title, isTr) : route
}

export function lessonTitleObj(route) {
    return LESSONS[route]?.title || { tr: route, en: route }
}

export function stageLabel(stage, isTr) {
    return `${stage.num}. ${pick(stage.label, isTr)}`
}

/** Bir rotanın yoldaki yeri: hangi adım, hangi rol, asıl derslerde kaçıncı. */
export function locateRoute(pathname) {
    const route = basePathOf(pathname)
    for (const stage of GUIDED_STAGES) {
        const li = stage.lessons.indexOf(route)
        if (li !== -1) return { stage, role: 'core', index: li, route }
        if (stage.intro?.includes(route)) return { stage, role: 'intro', index: -1, route }
        if (stage.related?.includes(route)) return { stage, role: 'related', index: -1, route }
    }
    return null
}

export function isLessonRoadmapBarAllowed(pathname) {
    const base = basePathOf(pathname)
    if (!base || base === '/') return false
    if (EXCLUDED_BAR_PREFIXES.some((prefix) => base === prefix || base.startsWith(`${prefix}-`))) return false
    return locateRoute(base) !== null
}

/**
 * Bir adımın tamamlanma durumu.
 *   single   → asıl ders bitti mi
 *   choice   → seçeneklerden BİRİ bitti mi (hepsini bitirmek gerekmez)
 *   sequence → dersin HEPSİ bitti mi; count/total kısmi ilerlemeyi verir
 */
export function stageProgress(stage, completed) {
    const total = stage.lessons.length
    const count = stage.lessons.filter((r) => completed.has(r)).length
    const done = stage.type === 'choice' ? count > 0 : count === total
    return { done, count, total }
}

export function readGuidedPreference(key) {
    try {
        return window.localStorage.getItem(key) || null
    } catch {
        return null
    }
}

export function saveGuidedPreference(key, route) {
    try {
        if (route) window.localStorage.setItem(key, route)
    } catch {
        // localStorage kapalı olabilir
    }
}

export function getCompletedSet() {
    try {
        return getLocalCompletedRoutes()
    } catch {
        return new Set()
    }
}

// ─── Sıradaki adım ──────────────────────────────────────────────────────────

function upcomingAfter(stageIndex, limit = 3) {
    return GUIDED_STAGES.slice(stageIndex + 1, stageIndex + 1 + limit).map((s) => ({
        label: { tr: `${s.num}. ${s.label.tr}`, en: `${s.num}. ${s.label.en}` },
    }))
}

function choiceFor(stage, currentRoute) {
    const idx = GUIDED_STAGES.indexOf(stage)
    return {
        kind: 'choice',
        stageId: stage.id,
        stepNum: stage.num,
        totalSteps: TOTAL_STAGES,
        prefKey: stage.prefKey,
        heading: {
            tr: `${stage.num}. Adım — ${stage.choiceHeading.tr}`,
            en: `Step ${stage.num} — ${stage.choiceHeading.en}`,
        },
        subtitle: stage.choiceSubtitle,
        choices: stage.lessons.map((route) => ({
            route,
            badge: LESSONS[route]?.badge,
            title: lessonTitleObj(route),
            desc: LESSONS[route]?.desc,
        })),
        helperLink: stage.helper && stage.helper.to !== currentRoute ? stage.helper : null,
        upcoming: upcomingAfter(idx, 2),
    }
}

function singleFor(stage, route, extras = []) {
    const idx = GUIDED_STAGES.indexOf(stage)
    const seqIndex = stage.type === 'sequence' ? stage.lessons.indexOf(route) : -1
    return {
        kind: 'single',
        stageId: stage.id,
        stepNum: stage.num,
        totalSteps: TOTAL_STAGES,
        seqPos: seqIndex !== -1 ? { index: seqIndex + 1, total: stage.lessons.length } : null,
        nextRoute: route,
        nextTitle: lessonTitleObj(route),
        nextDesc: LESSONS[route]?.desc,
        extras,
        upcoming: seqIndex !== -1 && seqIndex < stage.lessons.length - 1
            ? stage.lessons.slice(seqIndex + 1).map((r) => ({ label: lessonTitleObj(r) }))
                .concat(upcomingAfter(idx, 1))
            : upcomingAfter(idx, 3),
    }
}

/** Bir adıma "girildiğinde" gösterilecek hedef: seçim kartı ya da ilk ders. */
function entryOf(stage, currentRoute, extras = []) {
    if (stage.type === 'choice') return choiceFor(stage, currentRoute)
    return singleFor(stage, stage.lessons[0], extras)
}

/**
 * Ders sonundaki kart ve şeridin "Sıradaki" bağlantısı için hedef.
 * 1) Kullanıcının QA Mentor haritası varsa ve bu ders o haritadaysa kişisel
 *    haritadaki bir sonraki düğüm.
 * 2) Yoksa bu dosyadaki 10 adımlık yol:
 *    - sequence'in son dersinde değilsen → aynı adımın sıradaki dersi
 *    - intro dersindeysen → aynı adımın kendisi (genelde seçim)
 *    - asıl dersi bitirdiysen ya da ilgili bir dersteysen → bir sonraki adım
 * Son adımda (QA Shop) null döner.
 */
export function resolveNextStepForRoute(pathname) {
    const currentRoute = basePathOf(pathname)
    if (!currentRoute || currentRoute === '/') return null

    const profile = readMentorProfile()
    if (profile && Array.isArray(profile.nodes) && profile.nodes.length > 0) {
        const idx = profile.nodes.findIndex((n) => n.route === currentRoute)
        if (idx !== -1 && idx < profile.nodes.length - 1) {
            const nextNode = profile.nodes[idx + 1]
            return {
                kind: 'single',
                isPersonalMap: true,
                stepNum: idx + 2,
                totalSteps: profile.nodes.length,
                nextRoute: nextNode.route,
                nextTitle: nextNode.title,
                nextDesc: nextNode.desc,
                extras: [],
                upcoming: profile.nodes.slice(idx + 2, idx + 5).map((n) => ({ label: n.title })),
            }
        }
    }

    const here = locateRoute(currentRoute)
    if (!here) return null
    const { stage, role, index } = here

    if (role === 'intro') return entryOf(stage, currentRoute)

    if (role === 'core' && stage.type === 'sequence' && index < stage.lessons.length - 1) {
        return singleFor(stage, stage.lessons[index + 1])
    }

    const stageIndex = GUIDED_STAGES.indexOf(stage)
    const nextStage = GUIDED_STAGES[stageIndex + 1]
    if (!nextStage) return null

    // Adımdan çıkarken o adımın isteğe bağlı derslerini hatırlat.
    const extras = (stage.related || []).filter((r) => r !== currentRoute)
    return entryOf(nextStage, currentRoute, extras)
}
