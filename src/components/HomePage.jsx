import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronUp, Menu, X, ArrowRight, BookOpen, FlaskConical, HelpCircle, CheckCircle2, Compass, Code2, Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { loadSearchIndex, searchIndex } from '../utils/searchIndex'
import { readMentorProfile, getLocalCompletedRoutes } from '../utils/careerMapProfile'
import InterviewWarmup from './InterviewWarmup'
import HomeVideoStrip from './HomeVideoStrip'
import HomeVideoRail, { useRailCards } from './HomeVideoRail'
import { useZoom } from '../context/ZoomContext'
import AccountMenu from './AccountMenu'
import BasicElements from './BasicElements'
import ComplexInteractions from './ComplexInteractions'
import AdvancedScenarios from './AdvancedScenarios'
import DataTable from './DataTable'
import APISimulation from './APISimulation'
import FrameworkComparison from './FrameworkComparison'
import LocatorGuide from './LocatorGuide'
import Practice from './Practice'
import PlaywrightLangCompare from './PlaywrightLangCompare'
import NeuroLocateLab from './NeuroLocateLab'
import TrendingSkillsWidget from './TrendingSkillsWidget'
import CommentsSection from './CommentsSection'
import TopicIcon from './TopicIcon'
import {
    GUIDED_PHASES,
    TOTAL_STAGES,
    stagesOfPhase,
    phaseRange,
    stageProgress,
    lessonTitle,
} from '../utils/guidedLearningPath'
import { readLastPosition, getWeakCompletedTopics } from '../lib/progressStore'
import ZoomControls from './ZoomControls'
import MembershipPromo from './MembershipPromo'
import ReviewQueuePanel from './ReviewQueuePanel'
import ActivityHeatmap from './ActivityHeatmap'
import LearningAnalytics from './LearningAnalytics'
import MentorPanel from './MentorPanel'
import OnboardingTour from './OnboardingTour'
import SiteTour from './SiteTour'
import { hasSeenOnboarding, markOnboardingSeen } from '../lib/onboarding'
import { getQueueStats, REVIEW_QUEUE_SESSION_SIZE } from '../lib/reviewQueue'
import { getDailyGoalProgress, getStreak, subscribeToActivityChanges, checkStreakStatus } from '../lib/activityLog'
import { trackMapEvent } from '../utils/mapEvents'
import '../homepage-effects.css'

// Öğrenme yolunun adımları ve bölümleri utils/guidedLearningPath.js'ten gelir —
// burada yol tanımı TUTULMAZ (ders üstü şerit ve ders sonu kartı aynı kaynağı okur).

const POPULAR_TOPICS = [
    { to: '/java', name: 'Java', tag: { tr: 'Programlama', en: 'Language' }, desc: { tr: 'OOP, Collections ve test otomasyonu için Java temelleri.', en: 'OOP, Collections, and Java fundamentals for test automation.' } },
    { to: '/selenium', name: 'Selenium', tag: { tr: 'UI Otomasyon', en: 'UI Automation' }, desc: { tr: 'WebDriver, wait stratejileri ve Page Object Model.', en: 'WebDriver, wait strategies, and Page Object Model.' } },
    { to: '/playwright', name: 'Playwright', tag: { tr: 'Modern E2E', en: 'Modern E2E' }, desc: { tr: 'Auto-wait, trace viewer ve paralel tarayıcı testleri.', en: 'Auto-wait, trace viewer, and parallel browser tests.' } },
    { to: '/cypress', name: 'Cypress', tag: { tr: 'Frontend E2E', en: 'Frontend E2E' }, desc: { tr: 'Komut zinciri, network stubbing ve hızlı E2E akışları.', en: 'Command chaining, network stubbing, and fast E2E flows.' } },
    { to: '/api-testing', name: 'API Testing', tag: { tr: 'Backend & API', en: 'Backend & API' }, desc: { tr: 'REST sözleşmeleri, auth akışları ve negatif senaryolar.', en: 'REST contracts, auth flows, and negative test cases.' } },
    { to: '/sql', name: 'SQL', tag: { tr: 'Veritabanı', en: 'Database' }, desc: { tr: 'JOIN, gruplama ve gerçek tarayıcı içi SQL sorgu pratiği.', en: 'JOINs, aggregations, and live in-browser SQL practice.' } },
    { to: '/python', name: 'Python', tag: { tr: 'Programlama', en: 'Language' }, desc: { tr: 'Java analojileriyle pytest ve test otomasyonuna geçiş.', en: 'Transition to pytest and automation with Java analogies.' } },
    { to: '/manual-testing', name: { tr: 'Test Tasarım Teknikleri', en: 'Test Design Techniques' }, tag: { tr: 'Temel QA', en: 'Core QA' }, desc: { tr: 'Denklik bölümleme, sınır değer ve karar tablosu teknikleri.', en: 'Equivalence partitioning, boundary value, and decision tables.' } },
]

const ALL_TOPIC_CATEGORIES = [
    {
        key: 'languages',
        title: { tr: 'Programlama Dilleri & Temeller', en: 'Languages & Foundations' },
        items: [
            { to: '/algorithms', tr: 'Algoritma Temeli', en: 'Algorithms', testId: 'nav-algorithms' },
            { to: '/advanced-algorithms', tr: 'İleri Algoritmalar', en: 'Advanced Algorithms' },
            { to: '/advanced-algorithms/practice', tr: 'Algoritma Pratiği', en: 'Algorithm Practice' },
            { to: '/java', tr: 'Java', en: 'Java', testId: 'nav-java' },
            { to: '/python', tr: 'Python', en: 'Python', testId: 'nav-python' },
            { to: '/typescript', tr: 'TypeScript', en: 'TypeScript', testId: 'nav-typescript' },
            { to: '/javascript', tr: 'JavaScript', en: 'JavaScript', testId: 'nav-javascript' },
            { to: '/sql', tr: 'SQL', en: 'SQL', testId: 'nav-sql' },
        ],
    },
    {
        key: 'testTools',
        title: { tr: 'Test Araçları & Otomasyon', en: 'Testing & Automation' },
        items: [
            { to: '/what-is-testing', tr: 'Test Nedir?', en: 'What is Testing?', testId: 'nav-what-is-testing' },
            { to: '/manual-testing', tr: 'Manuel Test', en: 'Manual Testing', testId: 'nav-manual-testing' },
            { to: '/test-automation', tr: 'Otomasyona Giriş', en: 'Test Automation Intro', testId: 'nav-test-automation' },
            { to: '/selenium', tr: 'Selenium', en: 'Selenium', testId: 'nav-selenium' },
            { to: '/playwright', tr: 'Playwright', en: 'Playwright', testId: 'nav-playwright' },
            { to: '/cypress', tr: 'Cypress', en: 'Cypress', testId: 'nav-cypress' },
            { to: '/qa-frontend', tr: 'QA için Frontend', en: 'Frontend for QA', testId: 'nav-qa-frontend' },
            { to: '/rest-assured', tr: 'REST Assured', en: 'REST Assured', testId: 'nav-rest-assured' },
            { to: '/gauge', tr: 'Gauge', en: 'Gauge', testId: 'nav-gauge' },
            { to: '/appium', tr: 'Appium', en: 'Appium', testId: 'nav-appium' },
            { to: '/maestro', tr: 'Maestro', en: 'Maestro', testId: 'nav-maestro' },
            { to: '/browserstack', tr: 'BrowserStack', en: 'BrowserStack', testId: 'nav-browserstack' },
            { to: '/jira', tr: 'Jira', en: 'Jira', testId: 'nav-jira' },
            { to: '/claude-ai', tr: 'Claude AI', en: 'Claude AI', testId: 'nav-claude-ai' },
            { to: '/llm-agents', tr: 'LLM & Agents', en: 'LLM & Agents', testId: 'nav-llm-agents' },
            { to: '/security', tr: 'Siber Güvenlik', en: 'Cyber Security', testId: 'nav-security' },
        ],
    },
    {
        key: 'apiPerf',
        title: { tr: 'API & Performans', en: 'API & Performance' },
        items: [
            { to: '/api-testing', tr: 'API Testing', en: 'API Testing', testId: 'nav-api-testing' },
            { to: '/postman', tr: 'Postman', en: 'Postman', testId: 'nav-postman' },
            { to: '/bruno', tr: 'Bruno', en: 'Bruno', testId: 'nav-bruno' },
            { to: '/jmeter', tr: 'JMeter', en: 'JMeter', testId: 'nav-jmeter' },
        ],
    },
    {
        key: 'devOps',
        title: { tr: 'DevOps, Cloud & QA Shop', en: 'DevOps, Cloud & QA Shop' },
        items: [
            { to: '/git-github', tr: 'Git & GitHub', en: 'Git & GitHub', testId: 'nav-git-github' },
            { to: '/linux', tr: 'Linux', en: 'Linux', testId: 'nav-linux' },
            { to: '/docker', tr: 'Docker', en: 'Docker', testId: 'nav-docker' },
            { to: '/jenkins', tr: 'Jenkins', en: 'Jenkins', testId: 'nav-jenkins' },
            { to: '/kubernetes', tr: 'Kubernetes', en: 'Kubernetes', testId: 'nav-kubernetes' },
            { to: '/kafka', tr: 'Kafka', en: 'Kafka', testId: 'nav-kafka' },
            { to: '/aws', tr: 'AWS', en: 'AWS', testId: 'nav-aws' },
            { to: '/azure', tr: 'Azure', en: 'Azure', testId: 'nav-azure' },
            { to: '/qa-shop', tr: 'QA Shop Dükkân', en: 'QA Shop Store', testId: 'nav-qa-shop-card' },
            { to: '/qa-shop-spec', tr: 'QA Shop Şartname', en: 'QA Shop Spec', testId: 'nav-qa-shop-spec-card' },
            { to: '/qa-shop-backlog', tr: 'QA Shop Backlog', en: 'QA Shop Backlog', testId: 'nav-qa-shop-backlog-card' },
            { to: '/qa-shop-setup', tr: 'QA Shop Kurulum', en: 'QA Shop Setup', testId: 'nav-qa-shop-setup-card' },
        ],
    },
]

const TOTAL_TOPICS_COUNT = ALL_TOPIC_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0)

// Footer'ın son sütunu: ders kategorilerinde olmayan ama herkese açık ve
// indekslenen sayfalar (referans belgeler, kariyer ve pratik araçları).
// Footer ders sütunlarını ALL_TOPIC_CATEGORIES'ten okur; bu liste yalnızca
// onların dışında kalanları taşır.
const FOOTER_EXTRA_LINKS = {
    key: 'labs',
    title: { tr: 'Pratik, Kariyer & Referans', en: 'Labs, Career & Reference' },
    items: [
        { to: '/qa-mentor', tr: 'QA Mentor', en: 'QA Mentor' },
        { to: '/sprint', tr: 'Sprint Simülatörü', en: 'Sprint Simulator' },
        { to: '/portfolio', tr: 'QA Portfolyo', en: 'QA Portfolio' },
        { to: '/leaderboard', tr: 'Liderlik Tablosu', en: 'Leaderboard' },
        { to: '/test-frameworks', tr: 'Framework Karşılaştırması', en: 'Framework Comparison' },
        { to: '/qa-shop-api', tr: 'QA Shop API Sözleşmesi', en: 'QA Shop API Contract' },
        { to: '/basit-backend', tr: 'Basit Backend', en: 'Basit Backend' },
        { to: '/java-document', tr: 'Java Referans Rehberi', en: 'Java Reference Guide' },
        { to: '/git-document', tr: 'Git Referans Rehberi', en: 'Git Reference Guide' },
        { to: '/what-is-testing/site-map', tr: 'Site Haritası', en: 'Site Map', icon: false },
    ],
}

// Arama sonucundaki kısa sayfa adı — menü ve footer'daki adlarla AYNI kaynak,
// ikinci bir ad listesi tutulmaz.
const TOPIC_LABELS = Object.fromEntries(
    [...ALL_TOPIC_CATEGORIES, FOOTER_EXTRA_LINKS].flatMap((cat) => cat.items.map((item) => [item.to, item])),
)

function topicLabel(route, language) {
    const item = TOPIC_LABELS[route]
    return (item && (item[language] || item.tr)) || String(route || '').replace(/^\//, '')
}

function HomePage() {
    const { language, t, toggleLanguage } = useLanguage()
    const { session, displayName, getResumePoint } = useAuth()
    const navigate = useNavigate()

    const [darkMode, setDarkMode] = useState(() => {
        // Site varsayılan olarak KOYU açılır (kullanıcı kararı, 2026-12-22) —
        // diğer bütün sayfalar ve index.html'deki ilk boya betiği de böyle.
        // Hiç yayınlanmayan bir deneme sürümünün bıraktığı zorla-"açık" kaydını
        // o ilk boya betiği temizler (her sayfada, React'ten önce).
        const saved = localStorage.getItem('darkMode')
        const isDark = saved !== null ? JSON.parse(saved) : true
        if (isDark) {
            document.documentElement.classList.add('dark-mode')
            document.documentElement.classList.remove('light-mode-forced')
        } else {
            document.documentElement.classList.remove('dark-mode')
            document.documentElement.classList.add('light-mode-forced')
        }
        return isDark
    })

    const [openDropdown, setOpenDropdown] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [allTopicsOpen, setAllTopicsOpen] = useState(false)
    const [playgroundOpen, setPlaygroundOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('basic')
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    // Sonuçlar ait oldukları sorguyla birlikte tutulur: yazarken eski sonuçların
    // altında bir an "sonuç bulunamadı" yanıp sönmesin.
    const [searchResults, setSearchResults] = useState({ query: '', items: [] })
    const [searchIndexState, setSearchIndexState] = useState({ status: 'idle', locale: null, entries: null })
    const [searchAttempt, setSearchAttempt] = useState(0)
    const [resumePoint, setResumePoint] = useState(null)
    const [rulesOpen, setRulesOpen] = useState(false)
    // Odak Modu — dekoratif efektleri (parçacık, gece gökyüzü, glitch, 3D tilt, ambiyans sesi)
    // sadece CSS ile kapatır (bkz. src/focus-mode.css). darkMode ile birebir aynı kalıp.
    const [focusMode, setFocusMode] = useState(() => {
        const saved = localStorage.getItem('focusMode')
        const isFocus = saved !== null ? JSON.parse(saved) : false
        if (isFocus) {
            document.documentElement.classList.add('focus-mode')
        } else {
            document.documentElement.classList.remove('focus-mode')
        }
        return isFocus
    })
    // WP4 "Bugünkü Tekrar": daha önce yanlış cevaplanmış, tekrar zamanı gelmiş
    // quiz sorusu sayısı — 0 ise kart hiç gösterilmez.
    const [dueReviewCount, setDueReviewCount] = useState(0)
    const [reviewPanelOpen, setReviewPanelOpen] = useState(false)
    // İlk ziyaretçi hoş geldin turu (retention-and-motivation-plan.md §6.4
    // Aşama E.3) — localStorage bayrağı `false` dönene kadar (SSR/ilk render
    // güvenliği için) gösterilmez, mount sonrası bir kez kontrol edilir.
    // Kişisel yol haritasını bir kez oluşturmuş kullanıcıya kart HİÇ gösterilmez
    // (bayrak başka bir cihazda yazılmış olsa bile harita kaydı yeterli kanıt).
    // createRoot ile render edildiği için ilk değer doğrudan okunur: önce
    // işaretin görünüp kart açılınca kaybolması (titreme) böyle önlenir.
    const [showOnboarding, setShowOnboarding] = useState(
        () => !hasSeenOnboarding() && !(readMentorProfile()?.nodes?.length > 0),
    )
    const roadmapCtaRef = useRef(null)
    function dismissOnboarding(reason) {
        markOnboardingSeen()
        setShowOnboarding(false)
        // Turu sonuna kadar izleyen kullanıcıyı tek bir sonraki adıma götür:
        // haritayı oluşturma düğmesi görünür alana gelir ve odak ona geçer.
        if (reason === 'finish') {
            requestAnimationFrame(() => {
                const el = roadmapCtaRef.current
                if (!el) return
                let azHareket = false
                try { azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { /* eski tarayıcı */ }
                el.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth', block: 'center' })
                el.focus({ preventScroll: true })
            })
        }
    }
    // "Kaldığın yer" bildirimi: kapatılırsa bu oturumda bir daha çıkmaz.
    const RESUME_TOAST_KEY = 'learnqa_resume_toast_closed'
    const [resumeToastClosed, setResumeToastClosed] = useState(() => {
        try { return window.sessionStorage.getItem(RESUME_TOAST_KEY) === '1' } catch { return false }
    })
    function closeResumeToast() {
        try { window.sessionStorage.setItem(RESUME_TOAST_KEY, '1') } catch { /* sessionStorage kapalı olabilir */ }
        setResumeToastClosed(true)
    }

    useEffect(() => {
        setDueReviewCount(getQueueStats(Date.now()).dueCount)
    }, [])

    // "Bugün" şeridi (Learning OS Faz 1, plan §5-F3) — activityLog'dan senkron
    // okunur (mentorMapState kalıbı); aynı sekmede quiz/egzersiz tamamlanırsa
    // subscribeToActivityChanges ile canlı güncellenir.
    const readDailyLoop = () => ({
        goal: getDailyGoalProgress(Date.now()),
        streak: getStreak(Date.now()),
        weakTopics: getWeakCompletedTopics(2),
    })
    const [dailyLoop, setDailyLoop] = useState(readDailyLoop)
    useEffect(() => subscribeToActivityChanges(() => setDailyLoop(readDailyLoop())), [])

    // Plan §8.2-S5 — event ölçümü (fire-and-forget, mapEvents.js kalıbı):
    // dashboard_viewed yalnızca "Bugün" şeridi AKTİF durumdayken (davet
    // modunda DEĞİLKEN), oturum başına 1 kez tetiklenir — ilk mount'taki
    // dailyLoop değeri kullanılır, sonraki state güncellemeleri tekrar
    // TETİKLEMEZ. checkStreakStatus zaman geçmesiyle sessizce kırılan
    // streak'leri (kullanıcı hiç dönmeden) mount başına yakalar.
    // dailyLoopEventsFiredRef: React.StrictMode dev modda mount→cleanup→
    // mount döngüsü yaptığından (bkz. JenkinsSandboxBlock.jsx mountedRef
    // kalıbı) ref olmadan bu blok geliştirme ortamında 2 kez çalışıp
    // streak_broken'ı yanlışlıkla iki kez atardı — üretimde StrictMode
    // devre dışı olsa da ref korumasız bırakmak riskli.
    const dailyLoopEventsFiredRef = useRef(false)
    useEffect(() => {
        if (dailyLoopEventsFiredRef.current) return
        dailyLoopEventsFiredRef.current = true
        const isInviteAtMount = dailyLoop.goal.units === 0 && dailyLoop.streak.streak === 0
        if (!isInviteAtMount) trackMapEvent('dashboard_viewed')
        checkStreakStatus(Date.now())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        localStorage.setItem('focusMode', JSON.stringify(focusMode))
        if (focusMode) {
            document.documentElement.classList.add('focus-mode')
        } else {
            document.documentElement.classList.remove('focus-mode')
        }
    }, [focusMode])


    const searchInputRef = useRef(null)
    const navRef = useRef(null)
    const topicsRef = useRef(null)
    const playgroundRef = useRef(null)

    const [homeCompleted] = useState(() => getLocalCompletedRoutes())

    const [mentorMapState] = useState(() => {
        const mentorProfile = readMentorProfile()
        if (!mentorProfile || !Array.isArray(mentorProfile.nodes) || mentorProfile.nodes.length === 0) {
            return { state: 'none' }
        }
        const completedRoutes = getLocalCompletedRoutes()
        const total = mentorProfile.nodes.length
        const done = mentorProfile.nodes.filter((n) => completedRoutes.has(n.route)).length
        const nextNode = mentorProfile.nodes.find((n) => !completedRoutes.has(n.route))
        if (!nextNode) return { state: 'done', total }
        return { state: 'progress', done, total, percent: Math.round((done / total) * 100), nextNode }
    })

    useEffect(() => {
        getResumePoint().then(setResumePoint).catch(() => setResumePoint(null))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [session])

    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(darkMode))
        if (darkMode) {
            document.documentElement.classList.add('dark-mode')
            document.documentElement.classList.remove('light-mode-forced')
        } else {
            document.documentElement.classList.remove('dark-mode')
            document.documentElement.classList.add('light-mode-forced')
        }
    }, [darkMode])

    // Arama dizini ana sayfayla birlikte İNMEZ (dil başına ~3 MB metin); arama
    // açılınca bir kez indirilir. Arama açıkken dil değişirse o dilin dizini gelir.
    useEffect(() => {
        if (!searchOpen) return undefined
        let alive = true
        setSearchIndexState((prev) => (prev.status === 'ready' && prev.locale === language
            ? prev
            : { status: 'loading', locale: language, entries: null }))
        loadSearchIndex(language)
            .then((entries) => {
                if (!alive) return
                setSearchIndexState((prev) => (prev.entries === entries ? prev : { status: 'ready', locale: language, entries }))
            })
            .catch(() => {
                if (alive) setSearchIndexState({ status: 'error', locale: language, entries: null })
            })
        return () => { alive = false }
    }, [searchOpen, language, searchAttempt])

    useEffect(() => {
        const query = searchQuery.trim()
        if (query.length < 2 || searchIndexState.status !== 'ready') {
            setSearchResults((prev) => (prev.query === '' && prev.items.length === 0 ? prev : { query: '', items: [] }))
            return undefined
        }
        const timer = setTimeout(() => {
            setSearchResults({
                query,
                items: searchIndex(searchIndexState.entries, query, { pageLabel: (route) => topicLabel(route, language) }),
            })
        }, 150)
        return () => clearTimeout(timer)
    }, [searchQuery, searchIndexState, language])

    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                setSearchOpen(true)
            }
            if (e.key === 'Escape') {
                setSearchOpen(false)
                setOpenDropdown(null)
                setMobileMenuOpen(false)
            }
        }
        const onClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setOpenDropdown(null)
            }
        }
        window.addEventListener('keydown', onKey)
        document.addEventListener('mousedown', onClickOutside)
        return () => {
            window.removeEventListener('keydown', onKey)
            document.removeEventListener('mousedown', onClickOutside)
        }
    }, [])

    useEffect(() => {
        if (searchOpen && searchInputRef.current) {
            setTimeout(() => searchInputRef.current?.focus(), 40)
        } else if (!searchOpen) {
            setSearchQuery('')
            setSearchResults({ query: '', items: [] })
        }
    }, [searchOpen])

    // Sonuç sekmenin KENDİ adresine gider (/selenium/wait-strategies); sekme
    // adresi olmayan sayfalar için openTab durumu yedek olarak taşınır.
    const handleSearchNavigate = (result) => {
        setSearchOpen(false)
        navigate(result.path, { state: { openTab: result.tabIndex } })
    }

    // Kullanıcı arama düğmesine yöneldiğinde dizini indirmeye başla: tıklamaya
    // kadar geçen süre indirme süresinden düşer. Hata burada yutulur; arama
    // açılınca aynı yükleme yeniden denenir ve hata orada gösterilir.
    const prefetchSearchIndex = () => {
        loadSearchIndex(language).catch(() => {})
    }

    const scrollToEl = (id) => {
        setOpenDropdown(null)
        setMobileMenuOpen(false)
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const openInlinePlayground = (sectionId = 'basic') => {
        setActiveSection(sectionId)
        setPlaygroundOpen(true)
        setTimeout(() => {
            playgroundRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
    }

    const playgroundSections = [
        { id: 'basic', name: t('nav.basic') },
        { id: 'locator-guide', name: t('nav.locatorGuide') },
        { id: 'complex', name: t('nav.complex') },
        { id: 'advanced', name: t('nav.advanced') },
        { id: 'table', name: t('nav.table') },
        { id: 'api', name: t('nav.api') },
        { id: 'practice', name: t('nav.practice') || 'Practice Playground' },
        { id: 'neuro-locate', name: t('nav.neuroLocate') || 'Neuro-Locate Lab' },
        { id: 'comparison', name: language === 'tr' ? 'Araç Karşılaştırma' : 'Compare Tools' },
    ]

    const renderSection = () => {
        switch (activeSection) {
            case 'basic': return <BasicElements darkMode={true} />
            case 'locator-guide': return <LocatorGuide darkMode={true} />
            case 'complex': return <ComplexInteractions darkMode={true} />
            case 'advanced': return <AdvancedScenarios darkMode={true} />
            case 'table': return <DataTable darkMode={true} />
            case 'api': return <APISimulation darkMode={true} />
            case 'comparison': return <FrameworkComparison darkMode={true} />
            case 'lang-compare': return <PlaywrightLangCompare darkMode={true} />
            case 'practice': return <Practice darkMode={true} onHomeClick={() => setActiveSection('basic')} />
            case 'neuro-locate': return <NeuroLocateLab darkMode={true} />
            default: return <BasicElements darkMode={true} />
        }
    }

    const navDropdowns = [
        {
            id: 'path',
            label: language === 'tr' ? 'Öğrenme Yolu' : 'Learning Path',
            links: [
                { type: 'scroll', target: 'learning-roadmap', tr: `${TOTAL_STAGES} Adımlık QA Yol Haritası`, en: `${TOTAL_STAGES}-Step QA Roadmap` },
                { to: '/qa-mentor', tr: 'Kişisel QA Mentor Sihirbazı', en: 'Personal QA Mentor Wizard' },
                ...GUIDED_PHASES.map((phase) => ({
                    type: 'scroll',
                    target: `phase-${phase.id}`,
                    tr: `Adım ${phaseRange(phase)} · ${phase.label.tr}`,
                    en: `Steps ${phaseRange(phase)} · ${phase.label.en}`,
                })),
            ],
        },
        {
            id: 'topics',
            label: language === 'tr' ? 'Konular' : 'Topics',
            links: [
                { to: '/java', tr: 'Java', en: 'Java' },
                { to: '/python', tr: 'Python', en: 'Python' },
                { to: '/typescript', tr: 'TypeScript', en: 'TypeScript' },
                { to: '/selenium', tr: 'Selenium', en: 'Selenium' },
                { to: '/playwright', tr: 'Playwright', en: 'Playwright' },
                { to: '/cypress', tr: 'Cypress', en: 'Cypress' },
                { to: '/api-testing', tr: 'API Testing', en: 'API Testing' },
                { to: '/sql', tr: 'SQL', en: 'SQL' },
                {
                    type: 'action',
                    fn: () => { setAllTopicsOpen(true); scrollToEl('popular-topics') },
                    tr: `Tüm Konuları Gör (${TOTAL_TOPICS_COUNT}) →`,
                    en: `Explore All Topics (${TOTAL_TOPICS_COUNT}) →`,
                },
            ],
        },
        {
            id: 'practice',
            label: language === 'tr' ? 'Pratik' : 'Practice',
            links: [
                { to: '/qa-shop', tr: 'QA Shop (Gerçek API & DB)', en: 'QA Shop (Real API & DB)' },
                { to: '/qa-shop-spec', tr: 'QA Shop Şartname', en: 'QA Shop Specification' },
                { to: '/qa-shop-backlog', tr: 'QA Shop Backlog', en: 'QA Shop Backlog' },
                { to: '/sprint', tr: 'QA Sprint Simülatörü', en: 'QA Sprint Simulator' },
                { type: 'action', fn: () => { setOpenDropdown(null); openInlinePlayground('basic') }, tr: 'UI Element Oyun Alanı', en: 'UI Element Playground' },
            ],
        },
        {
            id: 'interview',
            label: language === 'tr' ? 'Mülakat Hazırlığı' : 'Interview Preparation',
            links: [
                { type: 'scroll', target: 'interview-warmup', tr: 'Açık Mülakat Isınma Soruları', en: 'Open Interview Warm-Up Q&A' },
                { to: '/java/java-qa-interview-questions-50-questions', tr: 'Java Mülakat Soruları (50)', en: 'Java Interview Q&A (50)' },
                { to: '/selenium/interview-questions', tr: 'Selenium Mülakat Soruları (50)', en: 'Selenium Interview Q&A (50)' },
                { to: '/playwright/50-interview-questions', tr: 'Playwright Mülakat Soruları (50)', en: 'Playwright Interview Q&A (50)' },
                { to: '/sql/interview-q', tr: 'SQL Mülakat Soruları', en: 'SQL Interview Q&A' },
                { to: '/portfolio', tr: 'Kişisel QA Portfolyo Özeti', en: 'Personal QA Portfolio Summary' },
            ],
        },
    ]

    // "Kaldığın yer": önce üyenin SUNUCUDA kayıtlı noktası (📍 Kaldığın yeri kaydet),
    // yoksa tarayıcının son konumu. İkisi de sekme numarası taşır; bağlantı o
    // sekmeyi açar — yayındaki eski kart da böyle yapıyordu, üye kaydettiği
    // sekmeye dönebilmeli. Tamamlanmış ders "kaldığın yer" sayılmaz.
    const lastPos = readLastPosition()
    const resumeTarget = (() => {
        const done = getLocalCompletedRoutes()
        if (resumePoint?.routePath && !done.has(resumePoint.routePath)) {
            const tab = Number(resumePoint.topicSlug)
            return {
                route: resumePoint.routePath,
                tab: Number.isFinite(tab) ? tab : 0,
                tabLabel: (resumePoint.topicLabel || '').replace(/^[^\p{L}\p{N}]+/u, '').trim(),
            }
        }
        if (lastPos && !done.has(lastPos.route)) return { route: lastPos.route, tab: lastPos.tabIndex || 0, tabLabel: '' }
        return null
    })()
    const continueRoute = resumeTarget?.route || null

    // Geniş ekranda videolar sol kenarda dikey durur; yatay şerit orada yalnızca
    // "Tümü" istenince açılır (aynı kartlar iki kez görünmesin).
    const { zoom } = useZoom()
    const railCards = useRailCards(zoom)
    const [allVideosOpen, setAllVideosOpen] = useState(false)
    const showAllVideos = () => {
        setAllVideosOpen(true)
        setTimeout(() => document.getElementById('home-videos')?.scrollIntoView({ behavior: 'smooth' }), 50)
    }

    const shellBg = darkMode ? 'bg-[#0B1120] text-[#CBD5E1]' : 'bg-white text-[#0F172A]'
    const surfaceBg = darkMode ? 'bg-[#111827] border-slate-800' : 'bg-[#F8FAFC] border-slate-200'
    const cardBg = darkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
    const headingColor = darkMode ? 'text-[#F1F5F9]' : 'text-[#0B1F4D]'
    const cardTitleColor = darkMode ? 'text-[#E2E8F0]' : 'text-[#0B1F4D]'
    const secondaryText = darkMode ? 'text-[#CBD5E1]' : 'text-[#475569]'
    const mutedText = darkMode ? 'text-[#94A3B8]' : 'text-[#64748B]'
    const tagAccent = darkMode ? 'text-[#FCD34D]' : 'text-[#64748B]'
    const primaryLink = darkMode ? 'text-[#60A5FA] hover:text-[#93C5FD]' : 'text-[#2563EB] hover:text-[#1D4ED8]'
    const tealLink = darkMode ? 'text-[#2DD4BF] hover:text-[#5EEAD4]' : 'text-[#0F766E] hover:text-[#0D9488]'
    const footerLinkHover = darkMode ? 'hover:text-[#60A5FA]' : 'hover:text-[#2563EB]'

    return (
        <div className={`homepage-page min-h-screen transition-colors duration-200 ${shellBg}`}>

            {showOnboarding && (
                <OnboardingTour darkMode={darkMode} language={language} onDone={dismissOnboarding} />
            )}

            {/* ── SECTION 1: Clean Responsive Navigation Bar ── */}
            <header
                ref={navRef}
                className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
                    darkMode ? 'bg-[#0B1120]/90 border-slate-800' : 'bg-white/95 border-slate-200'
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    {/* Logo */}
                    <Link
                        to="/"
                        data-testid="main-title"
                        className="!inline-flex !flex-row items-center gap-2.5 flex-shrink-0 lqa-focus-ring rounded-lg whitespace-nowrap"
                    >
                        <span className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-black text-sm flex items-center justify-center shadow-sm">
                            LQ
                        </span>
                        <span className={`hidden min-[460px]:inline font-extrabold text-base sm:text-lg tracking-tight ${headingColor}`}>
                            LearnQA.dev
                        </span>
                    </Link>

                    {/* Desktop Dropdown Navigation */}
                    <nav className="hidden lg:flex items-center gap-1" aria-label={language === 'tr' ? 'Ana menü' : 'Main menu'}>
                        {navDropdowns.map((menu) => {
                            const isOpen = openDropdown === menu.id
                            return (
                                <div key={menu.id} className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                                        aria-expanded={isOpen}
                                        className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors lqa-focus-ring ${
                                            isOpen
                                                ? (darkMode ? 'bg-slate-800 text-[#93C5FD]' : 'bg-[#EFF6FF] text-[#2563EB]')
                                                : `${secondaryText} ${darkMode ? 'hover:text-[#60A5FA] hover:bg-slate-800/70' : 'hover:text-[#2563EB] hover:bg-slate-50'}`
                                        }`}
                                    >
                                        <span>{menu.label}</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {isOpen && (
                                        <div className={`absolute left-0 mt-1.5 w-64 rounded-xl border shadow-lg py-1.5 z-50 ${cardBg}`}>
                                            {menu.links.map((item, idx) => (
                                                item.to ? (
                                                    <Link
                                                        key={idx}
                                                        to={item.to}
                                                        onClick={() => setOpenDropdown(null)}
                                                        className={`!flex !flex-row items-center gap-2.5 px-4 py-2 text-sm font-medium transition-colors ${
                                                            darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                                                        }`}
                                                    >
                                                        <TopicIcon route={item.to} className="w-4 h-4" />
                                                        <span>{language === 'tr' ? item.tr : item.en}</span>
                                                    </Link>
                                                ) : (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => item.target ? scrollToEl(item.target) : item.fn()}
                                                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                                                            darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                                                        }`}
                                                    >
                                                        {language === 'tr' ? item.tr : item.en}
                                                    </button>
                                                )
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </nav>

                    {/* Right Controls: Search, TR/EN, Theme, Login/Profile, Mobile Toggle */}
                    <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                            type="button"
                            data-testid="home-search-button"
                            onClick={() => setSearchOpen(true)}
                            onPointerEnter={prefetchSearchIndex}
                            onFocus={prefetchSearchIndex}
                            aria-label={t('search.tooltip')}
                            title={t('search.tooltip')}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors lqa-focus-ring ${
                                darkMode ? 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600' : 'border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-slate-300'
                            }`}
                        >
                            <span>🔍</span>
                            <span className="hidden sm:inline">{t('buttons.search')}</span>
                        </button>

                        <div
                            className={`inline-flex rounded-lg border overflow-hidden ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}
                            data-testid="language-toggle"
                        >
                            <button
                                type="button"
                                onClick={() => language === 'tr' && toggleLanguage()}
                                className={`px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                    language === 'en'
                                        ? 'bg-[#2563EB] text-white'
                                        : (darkMode ? 'bg-slate-900 text-slate-300 hover:bg-slate-800' : 'bg-white text-[#475569] hover:bg-slate-50')
                                }`}
                            >
                                ENG
                            </button>
                            <button
                                type="button"
                                onClick={() => language === 'en' && toggleLanguage()}
                                className={`px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                    language === 'tr'
                                        ? 'bg-[#2563EB] text-white'
                                        : (darkMode ? 'bg-slate-900 text-slate-300 hover:bg-slate-800' : 'bg-white text-[#475569] hover:bg-slate-50')
                                }`}
                            >
                                TR
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => setDarkMode(!darkMode)}
                            data-testid="dark-mode-toggle"
                            aria-label={darkMode ? t('buttons.lightMode') : t('buttons.darkMode')}
                            title={darkMode ? t('buttons.lightMode') : t('buttons.darkMode')}
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors lqa-focus-ring ${
                                darkMode ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800' : 'border-slate-200 bg-white text-[#475569] hover:bg-slate-50'
                            }`}
                        >
                            {darkMode ? '☀️' : '🌙'}
                        </button>

                        {/* Yakınlaştırma geniş ekranda başlıkta; dar ekranda başlık taşar ve
                            menü düğmesi ekran dışına itilir, orada tarayıcının kendi
                            yakınlaştırması zaten var. */}
                        <div className="hidden xl:block">
                            <ZoomControls darkMode={darkMode} onLight />
                        </div>

                        <button
                            type="button"
                            onClick={() => setFocusMode(!focusMode)}
                            data-testid="focus-mode-toggle"
                            aria-label={language === 'tr' ? 'Odak modu — dekoratif efektleri kapat' : 'Focus mode — turn off decorative effects'}
                            title={language === 'tr' ? 'Odak modu — dekoratif efektleri kapat' : 'Focus mode — turn off decorative effects'}
                            className={`hidden md:inline-flex px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors lqa-focus-ring ${
                                focusMode
                                    ? 'border-emerald-400 bg-emerald-500 text-white hover:bg-emerald-400'
                                    : (darkMode ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800' : 'border-slate-200 bg-white text-[#475569] hover:bg-slate-50')
                            }`}
                        >
                            🎯
                        </button>

                        <AccountMenu darkMode={darkMode} promoOnHover onLight />

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={language === 'tr' ? 'Menüyü aç' : 'Toggle menu'}
                            className={`lg:hidden p-2 rounded-lg border ${darkMode ? 'border-slate-700 text-slate-200' : 'border-slate-200 text-[#0F172A]'}`}
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                {mobileMenuOpen && (
                    <div className={`lg:hidden border-t px-4 py-4 space-y-4 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                        {/* Dar ekranda başlıkta yer olmadığı için odak modu burada. */}
                        <button
                            type="button"
                            onClick={() => setFocusMode(!focusMode)}
                            data-testid="focus-mode-toggle-mobile"
                            aria-pressed={focusMode}
                            className={`md:hidden w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border text-sm font-medium ${
                                focusMode
                                    ? 'border-emerald-400 bg-emerald-500/10 text-emerald-500'
                                    : (darkMode ? 'border-slate-800 text-slate-200' : 'border-slate-200 text-[#0F172A]')
                            }`}
                        >
                            <span>🎯 {language === 'tr' ? 'Odak modu' : 'Focus mode'}</span>
                            <span className="text-xs font-semibold">{focusMode ? (language === 'tr' ? 'Açık' : 'On') : (language === 'tr' ? 'Kapalı' : 'Off')}</span>
                        </button>
                        {navDropdowns.map((menu) => (
                            <div key={menu.id} className="space-y-1.5">
                                <div className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>{menu.label}</div>
                                <div className="grid grid-cols-1 gap-1">
                                    {menu.links.map((item, idx) => (
                                        item.to ? (
                                            <Link
                                                key={idx}
                                                to={item.to}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className={`!flex !flex-row items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${darkMode ? 'text-slate-200 hover:bg-slate-900' : 'text-[#0F172A] hover:bg-[#EFF6FF]'}`}
                                            >
                                                <TopicIcon route={item.to} className="w-4 h-4" />
                                                <span>{language === 'tr' ? item.tr : item.en}</span>
                                            </Link>
                                        ) : (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => { setMobileMenuOpen(false); item.target ? scrollToEl(item.target) : item.fn() }}
                                                className={`text-left px-3 py-2 rounded-lg text-sm font-medium ${darkMode ? 'text-slate-200 hover:bg-slate-900' : 'text-[#0F172A] hover:bg-[#EFF6FF]'}`}
                                            >
                                                {language === 'tr' ? item.tr : item.en}
                                            </button>
                                        )
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </header>

            {/* Search Modal */}
            {searchOpen && (
                <div
                    className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-sm"
                    onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false) }}
                >
                    <div className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden ${cardBg}`}>
                        <div className={`flex items-center gap-3 p-4 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                            <span className="text-lg">🔍</span>
                            <input
                                ref={searchInputRef}
                                data-testid="home-search-input"
                                aria-label={t('search.tooltip')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('search.placeholder')}
                                className={`flex-1 outline-none text-sm md:text-base bg-transparent ${darkMode ? 'text-white placeholder-slate-500' : 'text-[#0F172A] placeholder-slate-400'}`}
                            />
                            <button
                                type="button"
                                onClick={() => setSearchOpen(false)}
                                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${mutedText} hover:bg-slate-100 dark:hover:bg-slate-800`}
                            >
                                ✕
                            </button>
                        </div>
                        {searchResults.items.length > 0 && (
                            <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                                {searchResults.items.map((r) => (
                                    <button
                                        key={`${r.path}#${r.tabIndex}`}
                                        type="button"
                                        data-testid="home-search-result"
                                        onClick={() => handleSearchNavigate(r)}
                                        className={`w-full text-left px-4 py-3 transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-[#EFF6FF]'}`}
                                    >
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <TopicIcon route={r.route} className="w-4 h-4" />
                                            <span className={`font-semibold text-sm ${primaryLink}`}>{topicLabel(r.route, language)}</span>
                                            <span className={mutedText}>›</span>
                                            <span className={`text-xs truncate ${secondaryText}`}>{r.tabName}</span>
                                        </div>
                                        <p className={`text-xs line-clamp-2 ${mutedText}`}>
                                            {r.snippet.slice(0, r.highlight[0])}
                                            <mark className={`rounded px-0.5 ${darkMode ? 'bg-amber-400/25 text-amber-100' : 'bg-amber-200 text-slate-900'}`}>
                                                {r.snippet.slice(r.highlight[0], r.highlight[1])}
                                            </mark>
                                            {r.snippet.slice(r.highlight[1])}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        )}
                        {searchIndexState.status === 'error' && (
                            <div data-testid="home-search-status" className={`p-6 text-center text-sm ${mutedText}`}>
                                <p>{t('search.loadError')}</p>
                                <button
                                    type="button"
                                    onClick={() => setSearchAttempt((n) => n + 1)}
                                    className={`mt-3 px-3 py-2 rounded-lg border text-xs font-semibold lqa-focus-ring ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-[#EFF6FF]'}`}
                                >
                                    {t('search.retry')}
                                </button>
                            </div>
                        )}
                        {searchIndexState.status !== 'error' && searchQuery.trim().length >= 2 && searchIndexState.status !== 'ready' && (
                            <div data-testid="home-search-status" className={`p-8 text-center text-sm ${mutedText}`}>{t('search.loading')}</div>
                        )}
                        {searchIndexState.status === 'ready' && searchQuery.trim().length >= 2
                            && searchResults.query === searchQuery.trim() && searchResults.items.length === 0 && (
                            <div data-testid="home-search-status" className={`p-8 text-center text-sm ${mutedText}`}>{t('search.noResults')}</div>
                        )}
                        {searchIndexState.status !== 'error' && searchQuery.trim().length < 2 && (
                            <div className={`p-4 text-xs ${mutedText}`}>{t('search.hint')}</div>
                        )}
                    </div>
                </div>
            )}

            {railCards > 0 && (
                <div className="relative">
                    <HomeVideoRail cards={railCards} darkMode={darkMode} language={language} onShowAll={showAllVideos} />
                </div>
            )}

            {/* ── EN ÜST: kişisel haritası olan kullanıcı yalnızca harita kartını
                görür (el işareti "Devam Et"i gösterir); haritası olmayan başlangıç
                bandını görür. "Kaldığın yer" bu kartın satırı değil, aşağıdaki
                kapatılabilir bildirimdir. ── */}
            {mentorMapState.state !== 'none' ? (
                    <section data-testid="continue-banner" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
                        <div className={`rounded-xl border ${surfaceBg}`}>
                            {/* Kişisel harita satırı — üyenin haritası ve ilerlemesi
                                tarayıcıdaki kayıttan okunur (giriş yapınca sunucudan
                                eşitlenir); bu satır yalnızca OKUR, hiçbir şey yazmaz. */}
                            {mentorMapState.state === 'progress' && (() => {
                                const n = mentorMapState.nextNode
                                const sameAsResume = resumeTarget?.route === n.route
                                return (
                                    <div data-testid="continue-map-row" className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                                        <div className="min-w-0 flex-1 space-y-1.5">
                                            <p className={`text-sm ${secondaryText}`}>
                                                <Compass className="inline w-4 h-4 mr-1.5 -mt-0.5 text-[#0F766E]" />
                                                {language === 'tr'
                                                    ? <>{displayName ? `${displayName}, ` : ''}kişisel haritanda sıradaki ders: <strong className={cardTitleColor}>{n.emoji || ''} {n.title?.tr || lessonTitle(n.route, true)}</strong></>
                                                    : <>Next on your personal roadmap: <strong className={cardTitleColor}>{n.emoji || ''} {n.title?.en || lessonTitle(n.route, false)}</strong></>}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <div className={`h-1.5 flex-1 max-w-[200px] rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                                                    <div className="h-full rounded-full bg-[#0F766E]" style={{ width: `${mentorMapState.percent}%` }} />
                                                </div>
                                                <span className={`text-xs font-semibold ${secondaryText}`}>
                                                    {language === 'tr'
                                                        ? `${mentorMapState.done}/${mentorMapState.total} adım · %${mentorMapState.percent}`
                                                        : `${mentorMapState.done}/${mentorMapState.total} steps · ${mentorMapState.percent}%`}
                                                </span>
                                            </div>
                                        </div>
                                        <span className="inline-flex items-center gap-2">
                                            <span aria-hidden="true" data-testid="roadmap-hand" className="roadmap-cue-hand text-xl">👉</span>
                                            <Link
                                                to={n.route}
                                                state={sameAsResume ? { openTab: resumeTarget.tab } : undefined}
                                                className={`!inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${primaryLink}`}
                                            >
                                                <span>{language === 'tr' ? 'Devam Et' : 'Continue Learning'}</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </span>
                                    </div>
                                )
                            })()}
                            {mentorMapState.state === 'done' && (
                                <div data-testid="continue-map-row" className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                                    <p className={`text-sm ${secondaryText}`}>
                                        {language === 'tr'
                                            ? '🏆 Haritandaki ana yolu bitirdin! Ekstra derslerle uzmanlaşabilirsin.'
                                            : '🏆 You finished your map\'s main path! Specialize with extra lessons.'}
                                    </p>
                                    <span className="inline-flex items-center gap-2">
                                        <span aria-hidden="true" data-testid="roadmap-hand" className="roadmap-cue-hand text-xl">👉</span>
                                        <Link to="/qa-mentor" className={`!inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${primaryLink}`}>
                                            <span>{language === 'tr' ? 'Haritana Git' : 'View Your Map'}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </span>
                                </div>
                            )}
                        </div>
                    </section>
            ) : (
                <section data-testid="start-band" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
                    <div className={`rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
                        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-[#0B1F4D] border-[#0B1F4D] text-white'
                    }`}>
                        <div className="space-y-2 max-w-2xl">
                            <h2 className="text-2xl font-bold tracking-tight text-white">
                                {language === 'tr'
                                    ? 'QA öğrenme yolculuğun burada başlıyor.'
                                    : 'Your QA learning journey starts here.'}
                            </h2>
                            <p className="text-sm sm:text-base text-slate-300">
                                {language === 'tr'
                                    ? 'Bugün öğrenmeye başla ve her gün bir adım ilerle.'
                                    : 'Start learning today and improve one step at a time.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                            {/* Hoş geldin kartı açıkken işaret yok (kart zaten
                                anlatıyor); kart kapanınca düğme yanıp söner ve el
                                işareti onu gösterir. */}
                            <span className="inline-flex items-center gap-2">
                                {!showOnboarding && (
                                    <span aria-hidden="true" data-testid="roadmap-hand" className="roadmap-cue-hand text-2xl">👉</span>
                                )}
                                <Link
                                    to="/qa-mentor"
                                    ref={roadmapCtaRef}
                                    data-testid="start-band-roadmap"
                                    data-cue={showOnboarding ? 'off' : 'on'}
                                    className={`!inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap ${showOnboarding ? '' : 'roadmap-cue-pulse'}`}
                                >
                                    <span>{language === 'tr' ? 'Kişisel Yol Haritanı Oluştur' : 'Build Your Personal Roadmap'}</span>
                                    <ArrowRight className="w-4 h-4 flex-shrink-0" />
                                </Link>
                            </span>
                            <Link
                                to="/what-is-testing"
                                data-testid="start-band-step1"
                                className="!inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-600 text-white hover:bg-white/10 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
                            >
                                <span>{language === 'tr' ? '1. Adımla Başla' : 'Start with Step 1'}</span>
                            </Link>
                            <SiteTour className="border border-slate-600 text-white hover:bg-white/10 px-4 py-3 text-sm sm:text-base" />
                        </div>
                    </div>
                </section>
            )}

            {/* ── Bu haftanın en çok aranan skill'leri: ilk açılışta görünsün diye
                en üst bandın hemen altında (kullanıcı kararı, 2026-12-23). Veri
                gelmezse bileşen hiçbir şey basmaz, boş kutu kalmaz. ── */}
            <div data-testid="home-trending-skills" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 empty:hidden">
                <TrendingSkillsWidget darkMode={darkMode} />
            </div>

            {/* Kaldığın yer: kart değil, kapatılabilir küçük bir bildirim. Hoş
                geldin kartı açıkken gösterilmez (ikisi aynı köşeyi kullanır).
                Telefonda sağ alttaki sohbet düğmesinin satırına inmemesi için
                yukarıda durur (karşılama kartıyla aynı konum). */}
            {resumeTarget && !showOnboarding && !resumeToastClosed && (
                <div
                    data-testid="resume-toast"
                    role="status"
                    aria-live="polite"
                    className={`fixed bottom-24 left-4 z-[140] w-[calc(100%-6rem)] max-w-sm rounded-xl border p-3 shadow-2xl sm:bottom-4 md:left-6 ${
                        darkMode ? 'border-slate-700 bg-[#111827]' : 'border-slate-200 bg-white'
                    }`}
                >
                    <div className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-lg leading-none mt-0.5">📍</span>
                        <div className="min-w-0 flex-1">
                            <p className={`text-xs leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? <>En son <strong className={cardTitleColor}>{lessonTitle(resumeTarget.route, true)}</strong> dersinde{resumeTarget.tabLabel ? ` “${resumeTarget.tabLabel}” sekmesinde` : ''} kalmıştın.</>
                                    : <>You last left off in <strong className={cardTitleColor}>{lessonTitle(resumeTarget.route, false)}</strong>{resumeTarget.tabLabel ? ` at “${resumeTarget.tabLabel}”` : ''}.</>}
                            </p>
                            <Link
                                to={resumeTarget.route}
                                state={{ openTab: resumeTarget.tab }}
                                data-testid="resume-link"
                                className={`mt-1 !inline-flex items-center gap-1 text-xs font-bold hover:underline ${primaryLink}`}
                            >
                                <span>{language === 'tr' ? 'Kaldığın Yere Dön' : 'Resume'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <button
                            type="button"
                            onClick={closeResumeToast}
                            data-testid="resume-toast-close"
                            aria-label={language === 'tr' ? 'Bildirimi kapat' : 'Dismiss notification'}
                            className={`min-h-[36px] min-w-[36px] flex-shrink-0 rounded-lg text-sm ${darkMode ? 'text-slate-500 hover:bg-slate-800 hover:text-slate-300' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* ── SECTION 2: Hero ── */}
            <section className={`border-b ${darkMode ? 'bg-[#0B1120] border-slate-800' : 'bg-[#EFF6FF] border-[#E2E8F0]'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left Copy */}
                    <div className="lg:col-span-6 space-y-5">
                        <p className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-[#5EEAD4]' : 'text-[#0F766E]'}`}>
                            {language === 'tr' ? 'Ücretsiz · Kayıt Gerektirmez' : 'Free · No Signup Required'}
                        </p>

                        <h1 className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] ${headingColor}`}>
                            {language === 'tr'
                                ? 'Yazılım Testini Adım Adım Öğren.'
                                : 'Learn Software Testing, Step by Step.'}
                        </h1>

                        <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${secondaryText}`}>
                            {language === 'tr'
                                ? 'Temellerden test otomasyonuna kadar, kendi hızında öğren ve öğrendiklerini gerçek örneklerle uygula.'
                                : 'From testing fundamentals to test automation, learn at your own pace and practice with real-world examples.'}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            {/* "1. Adımla Başla" burada YOK: yeni gelen kullanıcı onu
                                hemen üstteki başlangıç bandında görüyor; ikinci kopya
                                aynı işi yapan iki düğme demekti. */}
                            <button
                                type="button"
                                onClick={() => { setAllTopicsOpen(true); scrollToEl('popular-topics') }}
                                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-semibold text-sm sm:text-base transition-colors whitespace-nowrap lqa-focus-ring ${
                                    darkMode
                                        ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
                                        : 'border-[#E2E8F0] bg-white text-[#0B1F4D] hover:bg-[#F8FAFC]'
                                }`}
                            >
                                {language === 'tr' ? 'Konuları Keşfet' : 'Explore Topics'}
                            </button>
                        </div>
                    </div>

                    {/* Right Connected Learning Journey (Horizontal on desktop, Vertical on mobile) */}
                    <div className="lg:col-span-6">
                        <div className={`rounded-2xl border p-6 sm:p-7 shadow-sm ${darkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-[#E2E8F0]'}`}>
                            <div className="flex items-center justify-between mb-6">
                                <span className={`text-xs font-bold uppercase tracking-wider ${tagAccent}`}>
                                    {language === 'tr' ? `${TOTAL_STAGES} Adımlık Öğrenme Yolu` : `${TOTAL_STAGES}-Step Learning Path`}
                                </span>
                                <span className={`text-xs font-semibold ${darkMode ? 'text-[#5EEAD4]' : 'text-[#0F766E]'}`}>
                                    {language === 'tr' ? 'Bölüme tıkla →' : 'Click a phase →'}
                                </span>
                            </div>

                            <div className="relative">
                                {/* Masaüstü yatay bağlantı çizgisi */}
                                <div
                                    aria-hidden="true"
                                    className={`hidden md:block absolute top-5 left-[12.5%] right-[12.5%] h-0.5 ${darkMode ? 'bg-slate-700' : 'bg-[#CBD5E1]'}`}
                                />
                                {/* Mobil dikey bağlantı çizgisi */}
                                <div
                                    aria-hidden="true"
                                    className={`md:hidden absolute top-5 bottom-5 left-5 w-0.5 ${darkMode ? 'bg-slate-700' : 'bg-[#CBD5E1]'}`}
                                />

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-3 relative">
                                    {GUIDED_PHASES.map((phase, idx) => {
                                        const isFirst = idx === 0
                                        const isLast = idx === GUIDED_PHASES.length - 1
                                        const steps = stagesOfPhase(phase)
                                        return (
                                            <button
                                                key={phase.id}
                                                type="button"
                                                data-testid={`hero-phase-${phase.id}`}
                                                onClick={() => scrollToEl(`phase-${phase.id}`)}
                                                className="group flex flex-row md:flex-col items-center md:justify-start text-left md:text-center gap-3.5 md:gap-2.5 lqa-focus-ring rounded-xl"
                                            >
                                                <span
                                                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 border-2 tabular-nums transition-transform group-hover:scale-105 ${
                                                        isFirst
                                                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                                                            : isLast
                                                                ? 'bg-[#0F766E] border-[#0F766E] text-white'
                                                                : (darkMode
                                                                    ? 'bg-slate-900 border-blue-500 text-blue-300'
                                                                    : 'bg-white border-[#2563EB] text-[#2563EB]')
                                                    }`}
                                                >
                                                    {phaseRange(phase)}
                                                </span>
                                                <span className="min-w-0">
                                                    <span className={`block text-sm font-bold leading-snug transition-colors ${cardTitleColor} ${darkMode ? 'group-hover:text-[#93C5FD]' : 'group-hover:text-[#2563EB]'}`}>
                                                        {language === 'tr' ? phase.label.tr : phase.label.en}
                                                    </span>
                                                    <span className={`block mt-0.5 text-xs leading-snug ${secondaryText}`}>
                                                        {steps.map((st) => (language === 'tr' ? st.label.tr : st.label.en)).join(' · ')}
                                                    </span>
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {(!railCards || allVideosOpen) && (
                <HomeVideoStrip
                    categories={[...ALL_TOPIC_CATEGORIES, FOOTER_EXTRA_LINKS]}
                    darkMode={darkMode}
                    language={language}
                    showAll={allVideosOpen}
                    setShowAll={setAllVideosOpen}
                />
            )}

            {/* ── "Bugün" şeridi (Learning OS Faz 1, plan §5-F3) — günlük hedef + streak + Devam et ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 md:pt-6">
                {(() => {
                    const { goal, streak } = dailyLoop
                    const isInvite = goal.units === 0 && streak.streak === 0
                    // "Devam et" düğmesi bu şeritte YOK: aynı hedef (son konum ya da
                    // haritanın sıradaki dersi) sayfanın en üstündeki devam şeridinde
                    // zaten var; iki ayrı düğmenin aynı yere götürmesi kafa karıştırıyordu.

                    if (isInvite) {
                        return (
                            <div
                                data-testid="daily-strip-invite"
                                className={`flex items-center gap-3 md:gap-4 rounded-2xl border-2 p-3.5 md:p-4 ${darkMode
                                    ? 'border-amber-700/60 bg-gradient-to-r from-amber-900/40 via-orange-900/30 to-amber-900/40'
                                    : 'border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50'
                                    }`}
                            >
                                <div className={`flex-shrink-0 rounded-xl p-2.5 shadow-lg ${darkMode ? 'bg-amber-700/60' : 'bg-amber-500'}`}>
                                    <span className="text-xl md:text-2xl">🎯</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h2 className={`text-sm md:text-base font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {language === 'tr' ? 'Bugün 10 birimle başla' : 'Start today with 10 units'}
                                    </h2>
                                    <p className={`text-xs md:text-sm leading-relaxed ${darkMode ? 'text-amber-200/80' : 'text-amber-700'}`}>
                                        {language === 'tr'
                                            ? 'Quiz cevapla, egzersiz bitir — günlük hedefini doldur, streak\'ini başlat. 🔥'
                                            : 'Answer quizzes, finish exercises — hit your daily goal and start your streak. 🔥'}
                                    </p>
                                </div>
                            </div>
                        )
                    }

                    const percent = Math.min(100, Math.round((goal.units / goal.goal) * 100))
                    return (
                        <div
                            data-testid="daily-strip"
                            className={`flex flex-wrap items-center gap-3 md:gap-4 rounded-2xl border-2 p-3.5 md:p-4 ${darkMode
                                ? 'border-amber-700/60 bg-gradient-to-r from-amber-900/40 via-orange-900/30 to-amber-900/40'
                                : 'border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50'
                                }`}
                        >
                            {/* Streak — grace kuralı: dün hedefliyse ❄️ donmuş görünür. */}
                            <span
                                data-testid="daily-streak"
                                title={streak.frozen
                                    ? (language === 'tr' ? 'Streak donmuş — bugün çalışırsan devam eder!' : 'Streak frozen — study today to keep it going!')
                                    : streak.streak === 0
                                        ? (language === 'tr' ? 'Bugünkü hedefi doldurunca serin başlar' : 'Hit today\'s goal to start your streak')
                                        : (language === 'tr' ? 'Üst üste hedefli gün sayın' : 'Consecutive goal-met days')}
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-black ${darkMode ? 'bg-amber-800/60 text-amber-200' : 'bg-amber-100 text-amber-800'}`}
                            >
                                {streak.streak === 0 && !streak.frozen
                                    ? <>🌱 {language === 'tr' ? 'Bugün başladın!' : 'You started today!'}</>
                                    : <>{streak.frozen ? '❄️' : '🔥'} {streak.streak} {language === 'tr' ? 'gün' : streak.streak === 1 ? 'day' : 'days'}</>}
                            </span>

                            {/* Günlük hedef barı */}
                            <div className="flex items-center gap-2 flex-1 min-w-[140px]">
                                <div
                                    data-testid="daily-goal-bar"
                                    role="progressbar"
                                    aria-valuenow={goal.units}
                                    aria-valuemin={0}
                                    aria-valuemax={goal.goal}
                                    aria-label={language === 'tr' ? `Günlük hedef: ${goal.units}/${goal.goal} birim` : `Daily goal: ${goal.units}/${goal.goal} units`}
                                    className={`h-2.5 flex-1 max-w-[220px] rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-amber-100'}`}
                                >
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{ width: `${percent}%`, background: 'linear-gradient(90deg, #f59e0b, #f97316)' }}
                                    />
                                </div>
                                <p className={`text-xs font-bold whitespace-nowrap ${darkMode ? 'text-amber-200/90' : 'text-amber-700'}`}>
                                    {goal.units}/{goal.goal}
                                </p>
                                {goal.met && (
                                    <span
                                        data-testid="daily-goal-done"
                                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black ${darkMode ? 'bg-emerald-800/60 text-emerald-200' : 'bg-emerald-100 text-emerald-700'}`}
                                    >
                                        🎉 {language === 'tr' ? 'Bugünkü hedef tamam!' : 'Daily goal done!'}
                                    </span>
                                )}
                            </div>

                        </div>
                    )
                })()}

                {/* Weak Topic Reminders */}
                {dailyLoop.weakTopics && dailyLoop.weakTopics.length > 0 && (
                    <div
                        data-testid="weak-topic-reminder"
                        className={`mt-3 flex flex-wrap items-center gap-2 rounded-xl p-2.5 px-4 text-xs font-medium border ${darkMode
                            ? 'bg-indigo-950/40 border-indigo-800/60 text-indigo-200'
                            : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                            }`}
                    >
                        <p className={`text-xs font-bold ${darkMode ? 'text-indigo-200' : 'text-indigo-800'}`}>
                            {language === 'tr' ? 'Bir tekrar iyi gelir:' : 'A quick refresher would help:'}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {dailyLoop.weakTopics.map((w) => (
                                <Link
                                    key={w.route}
                                    to={w.route}
                                    data-testid="weak-topic-link"
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${darkMode
                                        ? 'bg-indigo-900/60 text-indigo-200 hover:bg-indigo-800/70'
                                        : 'bg-white text-indigo-700 hover:bg-indigo-100'
                                        }`}
                                >
                                    {lessonTitle(w.route, language === 'tr') || w.route.replace(/^\//, '').replace(/-/g, ' ')}
                                    <span className={darkMode ? 'text-indigo-400' : 'text-indigo-500'}>%{w.mastery}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ── SECTION 3: Choose Your Learning Path ── */}
            <section id="choose-path" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
                <div className="mb-7">
                    <h2 className={`text-2xl font-bold tracking-tight ${headingColor}`}>
                        {language === 'tr' ? 'Öğrenme Yolunu Seç' : 'Choose Your Learning Path'}
                    </h2>
                    <p className={`mt-1.5 text-sm sm:text-base ${secondaryText}`}>
                        {language === 'tr'
                            ? 'Seviyene göre bir başlangıç noktası seç veya istediğin konuya doğrudan geç.'
                            : 'Pick a starting point that fits your experience, or jump straight into any topic.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1: New to Software Testing */}
                    <div className={`rounded-2xl border p-7 flex flex-col justify-between gap-6 ${darkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-[#E2E8F0] shadow-sm'}`}>
                        <div className="space-y-3">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${darkMode ? 'bg-blue-950 text-[#93C5FD]' : 'bg-[#EFF6FF] text-[#2563EB]'}`}>
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className={`text-xl font-bold ${cardTitleColor}`}>
                                {language === 'tr' ? 'Yazılım Testine Yeniyim' : "I'm New to Software Testing"}
                            </h3>
                            <p className={`text-sm sm:text-base leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? 'Yazılım veya test geçmişin yoksa buradan başla: önce test mantığını ve manuel testi öğren, ardından adım adım kodlama ve otomasyona geç.'
                                    : 'No coding or QA background needed: build your testing mindset and manual testing skills first, then progress step by step into coding and automation.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                to="/what-is-testing"
                                className="!inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                            >
                                <span>{language === 'tr' ? 'Temellerden Başla' : 'Start from Zero'}</span>
                                <ArrowRight className="w-4 h-4 flex-shrink-0" />
                            </Link>
                            <Link
                                to="/qa-mentor"
                                data-testid="qa-mentor-banner"
                                className={`text-sm font-semibold hover:underline whitespace-nowrap ${primaryLink}`}
                            >
                                {language === 'tr' ? '1 Dk Kişisel Harita Oluştur' : 'Build 1-Min Personal Roadmap'}
                            </Link>
                        </div>
                    </div>

                    {/* Card 2: Know the Basics */}
                    <div className={`rounded-2xl border p-7 flex flex-col justify-between gap-6 ${darkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-[#E2E8F0] shadow-sm'}`}>
                        <div className="space-y-3">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${darkMode ? 'bg-teal-950 text-[#5EEAD4]' : 'bg-[#CCFBF1] text-[#0F766E]'}`}>
                                <Code2 className="w-5 h-5" />
                            </div>
                            <h3 className={`text-xl font-bold ${cardTitleColor}`}>
                                {language === 'tr' ? 'Temelleri Biliyorum' : 'I Know the Basics'}
                            </h3>
                            <p className={`text-sm sm:text-base leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? 'Manuel test biliyorsan 2. adımdan (Algoritma) devam et. Kod yazabiliyorsan doğrudan 6. adıma (UI otomasyon) ya da 8. adıma (API & SQL) geç.'
                                    : 'Know manual testing? Continue from step 2 (Algorithms). Already code? Jump straight to step 6 (UI automation) or step 8 (API & SQL).'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                            <Link
                                to="/algorithms"
                                className="!inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                            >
                                <span>{language === 'tr' ? '2. Adımdan Devam Et' : 'Continue from Step 2'}</span>
                                <ArrowRight className="w-4 h-4 flex-shrink-0" />
                            </Link>
                            <Link
                                to="/test-automation"
                                className={`!inline-flex !flex-row items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap ${tealLink}`}
                            >
                                <TopicIcon route="/test-automation" className="w-4 h-4" />
                                <span>{language === 'tr' ? '6. UI Otomasyon' : '6. UI Automation'}</span>
                            </Link>
                            <Link
                                to="/api-testing"
                                className={`!inline-flex !flex-row items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap ${tealLink}`}
                            >
                                <TopicIcon route="/api-testing" className="w-4 h-4" />
                                <span>{language === 'tr' ? '8. API Testi' : '8. API Testing'}</span>
                            </Link>
                            <Link
                                to="/sql"
                                className={`!inline-flex !flex-row items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap ${tealLink}`}
                            >
                                <TopicIcon route="/sql" className="w-4 h-4" />
                                <span>SQL</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION 4: Öğrenme yol haritası — adımlar utils/guidedLearningPath.js'ten ── */}
            <section id="learning-roadmap" data-testid="home-roadmap" className={`border-y ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-[#F8FAFC] border-[#E2E8F0]'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
                    <div className="mb-8">
                        <h2 className={`text-2xl font-bold tracking-tight ${headingColor}`}>
                            {language === 'tr' ? `${TOTAL_STAGES} Adımlık Öğrenme Yol Haritası` : `${TOTAL_STAGES}-Step Learning Roadmap`}
                        </h2>
                        <p className={`mt-1.5 text-sm sm:text-base ${secondaryText}`}>
                            {language === 'tr'
                                ? 'Her dersin üstündeki şeritte aynı adımları görürsün; dersi bitirince sıradaki adım önerilir.'
                                : 'Every lesson shows the same steps in the bar at the top, and suggests the next step when you finish.'}
                        </p>
                    </div>

                    <div className="space-y-10">
                        {GUIDED_PHASES.map((phase) => (
                            <div key={phase.id} id={`phase-${phase.id}`} className="scroll-mt-6">
                                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                                    <h3 className={`text-sm font-bold uppercase tracking-wider ${headingColor}`}>
                                        {language === 'tr' ? phase.label.tr : phase.label.en}
                                    </h3>
                                    <span className={`text-xs font-semibold ${mutedText}`}>
                                        {language === 'tr' ? `Adım ${phaseRange(phase)}` : `Steps ${phaseRange(phase)}`}
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {stagesOfPhase(phase).map((stage) => {
                                        const prog = stageProgress(stage, homeCompleted)
                                        const extra = [...(stage.intro || []), ...(stage.related || [])]
                                        const typeHint = stage.type === 'choice'
                                            ? (language === 'tr' ? 'Birini seç' : 'Pick one')
                                            : stage.type === 'sequence'
                                                ? (language === 'tr' ? `Sırayla · ${prog.count}/${prog.total}` : `In order · ${prog.count}/${prog.total}`)
                                                : null
                                        return (
                                            <div
                                                key={stage.id}
                                                data-testid={`home-stage-${stage.num}`}
                                                className={`h-full rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-all ${
                                                    darkMode
                                                        ? 'bg-[#111827] border-slate-800 hover:border-[#60A5FA]/60'
                                                        : 'bg-white border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-sm'
                                                }`}
                                            >
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3">
                                                        <span
                                                            className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 text-white ${prog.done ? 'bg-emerald-600' : 'bg-[#2563EB]'}`}
                                                            aria-label={prog.done ? (language === 'tr' ? `${stage.num}. adım tamamlandı` : `Step ${stage.num} completed`) : undefined}
                                                        >
                                                            {prog.done ? <Check className="w-4 h-4" /> : stage.num}
                                                        </span>
                                                        <h4 className={`font-bold text-base leading-snug ${cardTitleColor}`}>
                                                            {language === 'tr' ? stage.label.tr : stage.label.en}
                                                        </h4>
                                                        {typeHint && (
                                                            <span className={`ml-auto text-[11px] font-semibold whitespace-nowrap px-2 py-0.5 rounded-md ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#F1F5F9] text-[#475569]'}`}>
                                                                {typeHint}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className={`text-sm leading-relaxed ${secondaryText}`}>
                                                        {language === 'tr' ? stage.summary.tr : stage.summary.en}
                                                    </p>
                                                </div>
                                                <div className={`pt-3 border-t space-y-2 ${darkMode ? 'border-slate-800' : 'border-[#E2E8F0]'}`}>
                                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                                        {stage.lessons.map((route, idx) => (
                                                            <span key={route} className="inline-flex items-center gap-3">
                                                                <Link
                                                                    to={route}
                                                                    className={`!inline-flex !flex-row items-center gap-1.5 text-xs font-semibold hover:underline whitespace-nowrap ${primaryLink}`}
                                                                >
                                                                    {homeCompleted.has(route)
                                                                        ? <Check className="w-4 h-4 text-emerald-600" />
                                                                        : <TopicIcon route={route} className="w-4 h-4" />}
                                                                    <span>{lessonTitle(route, language === 'tr')}</span>
                                                                </Link>
                                                                {idx < stage.lessons.length - 1 && (
                                                                    <span className={mutedText} aria-hidden="true">{stage.type === 'sequence' ? '→' : '·'}</span>
                                                                )}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    {extra.length > 0 && (
                                                        <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] ${mutedText}`}>
                                                            <span className="font-semibold">{language === 'tr' ? 'İlgili:' : 'Related:'}</span>
                                                            {extra.map((route) => (
                                                                <Link key={route} to={route} className="hover:underline">
                                                                    {lessonTitle(route, language === 'tr')}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SECTION 5: Learn by Practicing ── */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12">
                <div className="mb-7">
                    <h2 className={`text-2xl font-bold tracking-tight ${headingColor}`}>
                        {language === 'tr' ? 'Pratik Yaparak Öğren' : 'Learn by Practicing'}
                    </h2>
                    <p className={`mt-1 text-sm sm:text-base ${secondaryText}`}>
                        {language === 'tr'
                            ? 'Sadece okumak yerine gerçek arayüzler, API uçları ve mülakat senaryolarıyla çalış.'
                            : 'Move beyond reading with real UIs, live APIs, and structured interview practice.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Interactive Lessons */}
                    <div className={`rounded-2xl border p-6 flex flex-col justify-between gap-4 ${cardBg}`}>
                        <div className="space-y-2.5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-blue-950 text-[#93C5FD]' : 'bg-[#EFF6FF] text-[#2563EB]'}`}>
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className={`text-lg font-bold ${cardTitleColor}`}>
                                {language === 'tr' ? 'Etkileşimli Dersler' : 'Interactive Lessons'}
                            </h3>
                            <p className={`text-sm leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? 'Adım adım anlatımlar, Java analojileri ve tarayıcı içi kod editörleri.'
                                    : 'Step-by-step explanations, Java analogies, and in-browser code playgrounds.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                type="button"
                                onClick={() => { setAllTopicsOpen(true); scrollToEl('popular-topics') }}
                                className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline w-fit ${primaryLink}`}
                            >
                                <span>{language === 'tr' ? 'Tüm Dersleri İncele' : 'Browse All Lessons'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <Link
                                to="/java"
                                className={`!inline-flex !flex-row items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap ${tealLink}`}
                            >
                                <TopicIcon route="/java" className="w-4 h-4" />
                                <span>{language === 'tr' ? 'Örnek: Java Dersi' : 'Sample: Java'}</span>
                            </Link>
                        </div>
                    </div>

                    {/* Practical Testing Labs */}
                    <div className={`rounded-2xl border p-6 flex flex-col justify-between gap-4 ${cardBg}`}>
                        <div className="space-y-2.5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-teal-950 text-[#5EEAD4]' : 'bg-[#CCFBF1] text-[#0F766E]'}`}>
                                <FlaskConical className="w-5 h-5" />
                            </div>
                            <h3 className={`text-lg font-bold ${cardTitleColor}`}>
                                {language === 'tr' ? 'Gerçek Test Laboratuvarları' : 'Practical Testing Labs'}
                            </h3>
                            <p className={`text-sm leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? '18 tablolu, 46 endpoint’li QA Shop ortamı, Sprint Simülatörü ve canlı UI locator oyun alanı.'
                                    : 'QA Shop with 18 tables & 46 endpoints, Sprint Simulator, and live UI locator playground.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            <Link
                                to="/qa-shop"
                                data-testid="qa-shop-banner"
                                className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${tealLink}`}
                            >
                                <span>{language === 'tr' ? 'QA Shop’a Git' : 'Open QA Shop'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/sprint"
                                data-testid="sprint-simulator-banner"
                                className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${primaryLink}`}
                            >
                                <span>{language === 'tr' ? 'Sprint Simülatörü' : 'Sprint Simulator'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <button
                                type="button"
                                onClick={() => openInlinePlayground('basic')}
                                className={`inline-flex items-center gap-1 text-sm font-semibold hover:underline ${primaryLink}`}
                            >
                                <span>{language === 'tr' ? 'UI Oyun Alanı' : 'UI Playground'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Quizzes and Interview Preparation */}
                    <div className={`rounded-2xl border p-6 flex flex-col justify-between gap-4 ${cardBg}`}>
                        <div className="space-y-2.5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-blue-950 text-[#93C5FD]' : 'bg-[#EFF6FF] text-[#2563EB]'}`}>
                                <HelpCircle className="w-5 h-5" />
                            </div>
                            <h3 className={`text-lg font-bold ${cardTitleColor}`}>
                                {language === 'tr' ? 'Quiz ve Mülakat Hazırlığı' : 'Quizzes and Interview Preparation'}
                            </h3>
                            <p className={`text-sm leading-relaxed ${secondaryText}`}>
                                {language === 'tr'
                                    ? 'Her konu için en az 50 mülakat sorusu, yapay zeka geri bildirimi ve ilerleme özeti.'
                                    : '50+ interview questions per topic, AI-evaluated answers, and portfolio tracking.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                type="button"
                                onClick={() => scrollToEl('interview-warmup')}
                                className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline w-fit ${primaryLink}`}
                            >
                                <span>{language === 'tr' ? 'Isınma Sorularını Gör' : 'Try Interview Warm-Up'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <Link
                                to="/portfolio"
                                className={`text-sm font-semibold hover:underline ${tealLink}`}
                            >
                                {language === 'tr' ? 'QA Portfolyo' : 'QA Portfolio'}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Interactive Practice Playground (Opens right below Practice Cards) ── */}
            {playgroundOpen && (
                <section id="practice-playground" ref={playgroundRef} className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
                    <div className="rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 overflow-hidden shadow-lg">
                        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                                {playgroundSections.map((sec) => (
                                    <button
                                        key={sec.id}
                                        type="button"
                                        onClick={() => setActiveSection(sec.id)}
                                        data-testid={`nav-${sec.id}`}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                            activeSection === sec.id
                                                ? 'bg-[#2563EB] text-white'
                                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                        }`}
                                    >
                                        {sec.name}
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={() => setPlaygroundOpen(false)}
                                className="text-xs font-semibold text-slate-400 hover:text-white px-2 py-1"
                            >
                                ✕ {language === 'tr' ? 'Kapat' : 'Close'}
                            </button>
                        </div>
                        <div className="p-4 sm:p-6">
                            {renderSection()}
                        </div>
                    </div>
                </section>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 md:pt-6">
                <ActivityHeatmap darkMode={darkMode} language={language} />
            </div>

            {/* ── Öğrenme Analitiği panosu (öğrenme yazısı #7) — sadece en az bir
                quiz denenmişse render edilir (LearningAnalytics içinde hasData gate'i) ── */}
            <div className="max-w-7xl mx-auto"><LearningAnalytics darkMode={darkMode} language={language} /></div>

            {/* ── Kişisel Mentor (öğrenme yazısı #5) — analitiğin hemen altında;
                kalıcı zayıflık varsa "N gündür X'te takılıyorsun" + somut adımlar
                (MentorPanel içinde zayıflık yoksa hiç render edilmez) ── */}
            <div className="max-w-7xl mx-auto"><MentorPanel darkMode={darkMode} language={language} /></div>

            {/* ── "Bugünkü Tekrar" kartı (WP4) — sadece tekrar zamanı gelmiş soru varsa görünür ── */}
            {dueReviewCount > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 md:pt-6">
                    <button
                        onClick={() => setReviewPanelOpen(true)}
                        data-testid="review-queue-card"
                        className={`group w-full flex items-center gap-3 md:gap-4 rounded-2xl border-2 p-3.5 md:p-5 text-left transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl ${darkMode
                            ? 'border-emerald-700/60 bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-emerald-900/40 hover:border-emerald-500/80'
                            : 'border-emerald-300 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 hover:border-emerald-400'
                            }`}
                    >
                        <div className={`flex-shrink-0 rounded-xl p-2.5 md:p-3 shadow-lg transition-transform duration-200 group-hover:scale-110 ${darkMode ? 'bg-emerald-700/60' : 'bg-emerald-600'}`}>
                            <span className="text-2xl md:text-3xl">🔄</span>
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className={`text-sm md:text-base font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {language === 'tr' ? '🔄 Bugünkü Tekrar' : '🔄 Today\'s Review'}
                                </h2>
                                {/* Mikro-oturum zaman çerçevesi (retention-and-motivation-plan.md Aşama D,
                                    learning-os-redesign-plan.md §7 Faz 3 dilimi) — "Flow State" endişesine
                                    cevap: açık bir süre taahhüdü, düşük bağlılık hissi verir. Panel zaten
                                    en fazla REVIEW_QUEUE_SESSION_SIZE soru gösterdiği için (bkz.
                                    ReviewQueuePanel.jsx) tahmin buna göre hesaplanır, ~30sn/soru. */}
                                <span
                                    data-testid="review-queue-time-estimate"
                                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black ${darkMode ? 'bg-emerald-800/60 text-emerald-200' : 'bg-emerald-100 text-emerald-700'}`}
                                >
                                    ⏱ {language === 'tr'
                                        ? `~${Math.max(1, Math.round(Math.min(dueReviewCount, REVIEW_QUEUE_SESSION_SIZE) * 0.5))} dk`
                                        : `~${Math.max(1, Math.round(Math.min(dueReviewCount, REVIEW_QUEUE_SESSION_SIZE) * 0.5))} min`}
                                </span>
                            </div>
                            <p className={`text-xs md:text-sm leading-relaxed ${darkMode ? 'text-emerald-200/80' : 'text-emerald-700'}`}>
                                {language === 'tr'
                                    ? `${dueReviewCount} soru seni bekliyor — daha önce yanlış yaptıkların.`
                                    : `${dueReviewCount} question${dueReviewCount === 1 ? '' : 's'} waiting for you — ones you got wrong before.`}
                            </p>
                        </div>
                        <div className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-bold text-white shadow-lg whitespace-nowrap ${darkMode ? 'bg-emerald-600' : 'bg-emerald-600'}`}>
                            {language === 'tr' ? 'Başla' : 'Start'} →
                        </div>
                    </button>
                </div>
            )}

            {reviewPanelOpen && (
                <ReviewQueuePanel
                    darkMode={darkMode}
                    language={language}
                    onClose={() => {
                        setReviewPanelOpen(false)
                        setDueReviewCount(getQueueStats(Date.now()).dueCount)
                    }}
                />
            )}

            {/* ── Ders Tamamlama Kuralları — herkese açık, şeffaflık için ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 md:pt-6">
                <div className={`rounded-2xl border-2 overflow-hidden ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <button
                        onClick={() => setRulesOpen((prev) => !prev)}
                        data-testid="completion-rules-toggle"
                        className="w-full flex items-center justify-between gap-3 p-4 md:p-5 text-left"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl flex-shrink-0">📐</span>
                            <div>
                                <h2 className={`text-sm md:text-base font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {language === 'tr' ? 'Bir ders nasıl "tamamlandı" sayılır?' : 'How does a lesson count as "completed"?'}
                                </h2>
                                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {language === 'tr' ? 'Tıkla ve kuralları gör — tüm kullanıcılar için geçerlidir.' : 'Tap to see the rules — the same for every user.'}
                                </p>
                            </div>
                        </div>
                        {rulesOpen ? <ChevronUp className={darkMode ? 'text-gray-400' : 'text-gray-500'} /> : <ChevronDown className={darkMode ? 'text-gray-400' : 'text-gray-500'} />}
                    </button>

                    {rulesOpen && (
                        <div className={`px-4 pb-5 md:px-5 space-y-3 text-sm leading-relaxed border-t ${darkMode ? 'border-gray-700 text-gray-300' : 'border-gray-100 text-gray-700'}`}>
                            {[
                                {
                                    icon: '🧠',
                                    tr: ['Her sekmede en az bir quiz sorusu bulunur.', 'Bir sekmeyi manuel olarak "tamamlandı" diye işaretleyemezsin — gerçekten doğru cevaplaman gerekir.', 'Bir quiz sorusunu yanlış cevapladığında aynı soru tekrar gösterilmez — alternatif bir soru sorulur, doğru cevabı ezberleyip geçemezsin.'],
                                    en: ['Every tab has at least one quiz question.', 'You can\'t manually mark a tab "completed" — you have to actually answer it correctly.', 'If you answer a quiz question incorrectly, you won\'t see the same question again — you get an alternative question instead, so you can\'t pass by memorizing the answer.'],
                                },
                                {
                                    icon: '🔒',
                                    tr: ['Sayfadaki TÜM sekmelerin quizlerinin en az %60\'ını doğru cevaplayınca Mülakat Soruları sekmesinde pratik açılır. O zamana kadar soruları ve örnek cevapları okuyabilirsin.', 'Sidebar\'da: boş kutu = henüz denenmedi, kırmızı ✗ = denendi ama %60\'ı geçemedi, yeşil ✓ = geçti.'],
                                    en: ['Practice in the Interview Questions tab opens once you\'ve answered at least 60% of the quizzes across ALL tabs on the page correctly. Until then you can read the questions and sample answers.', 'In the sidebar: empty box = not tried yet, red ✗ = tried but below 60%, green ✓ = passed.'],
                                },
                                {
                                    icon: '🤖',
                                    tr: ['Bir quiz sorusunu cevapladığında AI, senin SEÇTİĞİN cevaba özel bir açıklama yazar — sadece "doğru cevap bu" demez, neden öyle olduğunu (veya neden yanlış seçtiğini) öğretir.'],
                                    en: ['When you answer a quiz question, the AI writes an explanation specific to YOUR choice — not just "the answer is X", but why (or why your pick was wrong).'],
                                },
                                {
                                    icon: '🎤',
                                    tr: ['Mülakat sorularında çoktan seçmeli şık YOKTUR — gerçek bir mülakatta olduğu gibi kendi cümlelerinle cevap yazarsın. Cevap sana önceden gösterilmez.', 'AI seni mantığına/akıl yürütmene göre değerlendirir, kelime ezberine göre değil.', 'AI\'ın değerlendirmesine katılmıyorsan itiraz edip kendi gerekçeni yazabilirsin — AI itirazını gerçek bir teknik tartışma gibi inceler.'],
                                    en: ['Interview questions have NO multiple-choice options — just like a real interview, you write your own answer in your own words. The answer is never shown to you in advance.', 'The AI judges your reasoning and logic, not rote keyword matching.', 'If you disagree with the AI\'s verdict, you can dispute it and write your own justification — the AI treats it as a real technical discussion.'],
                                },
                                {
                                    icon: '🏅',
                                    tr: ['Mülakat pratiğinde örnek sorularının ortalaması %80\'e ulaşınca o sekme — ve gerekli sekme sayısına ulaşıldığında bitirme rozeti — kazanılır.'],
                                    en: ['Once your average score on the sampled interview questions reaches 80%, that tab — and, once enough tabs are done, a completion badge — is earned.'],
                                },
                            ].map((rule, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <span className="text-lg flex-shrink-0">{rule.icon}</span>
                                    <div className="space-y-1">
                                        {(language === 'tr' ? rule.tr : rule.en).map((line, j) => (
                                            <p key={j} className={j === 0 ? 'font-semibold' : 'opacity-90'}>{line}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Bu üç bileşen kendi "container" kabını kullanır; 1536 px üstünde sayfanın
                geri kalanından geniş açılmasınlar diye sayfa genişliğine sarılır. */}
            {!session && <div className="max-w-7xl mx-auto"><MembershipPromo darkMode={darkMode} /></div>}

            {/* ── SECTION 6: Explore Popular Topics ── */}
            <section id="popular-topics" ref={topicsRef} className={`border-y ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-[#F8FAFC] border-slate-200'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12">
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                        <div>
                            <h2 className={`text-2xl font-bold tracking-tight ${headingColor}`}>
                                {language === 'tr' ? 'Popüler Konuları Keşfet' : 'Explore Popular Topics'}
                            </h2>
                            <p className={`mt-1 text-sm sm:text-base ${secondaryText}`}>
                                {language === 'tr'
                                    ? `QA mühendislerinin en sık başladığı 8 temel konu — istersen tüm ${TOTAL_TOPICS_COUNT} konuluk kataloğu açabilirsin.`
                                    : `Eight core topics QA engineers start with most — expand below to browse all ${TOTAL_TOPICS_COUNT} subjects.`}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setAllTopicsOpen(!allTopicsOpen)}
                            data-testid="toggle-all-lessons"
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                                darkMode
                                    ? 'border-[#60A5FA] text-[#60A5FA] hover:bg-slate-800 hover:text-[#93C5FD]'
                                    : 'border-[#2563EB] text-[#2563EB] hover:bg-[#EFF6FF]'
                            }`}
                        >
                            <span>
                                {allTopicsOpen
                                    ? (language === 'tr' ? 'Popüler Konulara Dön ▴' : 'Show Popular Only ▴')
                                    : (language === 'tr' ? `Tüm Konuları Keşfet (${TOTAL_TOPICS_COUNT}) ▾` : `Explore All Topics (${TOTAL_TOPICS_COUNT}) ▾`)}
                            </span>
                        </button>
                    </div>

                    {/* 8 Selected Popular Topics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {POPULAR_TOPICS.map((topic) => {
                            const topicTitle = typeof topic.name === 'string'
                                ? topic.name
                                : (language === 'tr' ? topic.name.tr : topic.name.en)
                            return (
                            <Link
                                key={topic.to}
                                to={topic.to}
                                className={`group rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                                    darkMode
                                        ? 'border-slate-800 bg-[#111827] hover:border-[#60A5FA]/60'
                                        : 'border-slate-200 bg-white hover:border-[#2563EB] hover:bg-[#EFF6FF]/40'
                                }`}
                            >
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`text-[11px] font-bold uppercase tracking-wider ${tagAccent}`}>
                                            {language === 'tr' ? topic.tag.tr : topic.tag.en}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <TopicIcon route={topic.to} className="w-5 h-5" />
                                        <h3 className={`text-base font-bold ${cardTitleColor}`}>{topicTitle}</h3>
                                    </div>
                                    <p className={`text-xs leading-relaxed ${secondaryText}`}>
                                        {language === 'tr' ? topic.desc.tr : topic.desc.en}
                                    </p>
                                </div>
                                <span className={`text-xs font-semibold inline-flex items-center gap-1 ${primaryLink}`}>
                                    {language === 'tr' ? 'Derse Git' : 'Open Lesson'} <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                            </Link>
                            )
                        })}
                    </div>

                    {/* Expandable Full Catalog */}
                    {allTopicsOpen && (
                        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" data-testid="main-navigation">
                            {ALL_TOPIC_CATEGORIES.map((cat) => (
                                <div key={cat.key} className={`rounded-xl border p-4 ${cardBg}`}>
                                    <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 ${tagAccent}`}>
                                        {language === 'tr' ? cat.title.tr : cat.title.en}
                                    </h3>
                                    <ul className="space-y-1.5">
                                        {cat.items.map((item) => (
                                            <li key={item.to}>
                                                <Link
                                                    to={item.to}
                                                    data-testid={item.testId}
                                                    className={`!flex !flex-row items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                                        darkMode
                                                            ? 'text-[#E2E8F0] hover:bg-slate-800 hover:text-[#93C5FD]'
                                                            : 'text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                                                    }`}
                                                >
                                                    <TopicIcon route={item.to} className="w-4 h-4" />
                                                    <span>{language === 'tr' ? item.tr : item.en}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* ── Interview Warmup (Preserved for FAQPage Schema Visibility) ── */}
            <div id="interview-warmup">
                <InterviewWarmup darkMode={darkMode} />
            </div>

            {/* ── Community Comments ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                <CommentsSection pagePath="/" darkMode={darkMode} />
            </div>

            {/* ── Clean Footer ── */}
            <footer className={`border-t mt-8 ${darkMode ? 'bg-[#0B1120] border-slate-800 text-[#CBD5E1]' : 'bg-[#F8FAFC] border-slate-200 text-[#475569]'}`}>
                {/* Ders sütunları ALL_TOPIC_CATEGORIES'ten türetilir: "Tüm Konular"
                    paneline eklenen her ders footer'a da kendiliğinden girer. Önceden
                    footer elle yazılmış 13 bağlantıydı ve 39 dersin çoğu eksikti. */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8" data-testid="home-footer-links">
                    <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-3">
                        <div className={`font-extrabold text-base ${headingColor}`}>LearnQA.dev</div>
                        <p className={`text-xs leading-relaxed ${mutedText}`} data-testid="footer-text">
                            {t('footer.text')}
                        </p>
                        <div className="flex flex-col gap-1.5">
                            <a
                                href="https://www.linkedin.com/in/hasankocaman/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-xs font-semibold hover:underline w-fit ${primaryLink}`}
                            >
                                {/* Dizilim içteki span'de: sitenin genel kuralı flex
                                    kaptaki <a>'yı inline-block yapıp simgeyi metnin
                                    üstüne düşürüyordu. */}
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className={`w-3.5 h-3.5 ${darkMode ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}`} />
                                    <span>Hasan Kocaman · LinkedIn</span>
                                </span>
                            </a>
                            <a
                                href="https://app.slack.com/t/turkiyetester/join/kMbpDZxCLHm"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 text-xs font-semibold hover:underline w-fit ${tealLink}`}
                            >
                                <span>💬 {language === 'tr' ? 'TürkiyeTester Slack Topluluğu' : 'TurkiyeTester Slack Community'}</span>
                            </a>
                        </div>
                    </div>

                    {[...ALL_TOPIC_CATEGORIES, FOOTER_EXTRA_LINKS].map((cat) => (
                        <div key={cat.key} data-testid={`footer-col-${cat.key}`}>
                            <h3 className={`font-bold text-xs uppercase tracking-wider mb-3 ${tagAccent}`}>
                                {language === 'tr' ? cat.title.tr : cat.title.en}
                            </h3>
                            <ul className="space-y-1.5 text-xs">
                                {cat.items.map((item) => (
                                    <li key={item.to}>
                                        <Link to={item.to} className={`!inline-flex !flex-row items-center gap-1.5 ${footerLinkHover}`}>
                                            {item.icon !== false && <TopicIcon route={item.to} className="w-3.5 h-3.5" />}
                                            <span>{language === 'tr' ? item.tr : item.en}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className={`border-t py-4 px-4 sm:px-6 text-center text-xs ${mutedText} ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    © 2026 LearnQA.dev — Clear Learning, Practical Testing
                </div>
            </footer>
        </div>
    )
}

export default HomePage
