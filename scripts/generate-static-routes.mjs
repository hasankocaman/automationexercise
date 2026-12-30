import { CATALOG as PRACTICE_CATALOG, practiceTitle } from '../src/data/algorithmPractice/catalog.js'
import { formatInput, formatValue } from '../src/lib/algorithmPractice/values.js'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCALES, ROUTE_SEO, alternatesFor, canonicalUrl, localizedPath, ogImageUrl, seoFor } from '../src/utils/seo.js'
import { INTERVIEW_SHOWCASE } from '../src/data/generated/interviewShowcase.js'
import { interviewWarmupData } from '../src/data/interviewWarmupData.js'
// QA Shop kabukları veri dosyalarından TÜRETİLİR, elle kopyalanmaz. Elle
// yazılsaydı sayfa güncellenince kabuk sessizce eskir ve arama motoruna artık
// doğru olmayan bir metin gösterirdik. SSS için bu ayrıca ZORUNLU: şemaya
// giren soru, sayfada görünen soruyla birebir aynı olmak durumunda.
import { qaShopSpecData } from '../src/data/qaShopSpecData.js'
import { qaShopBacklogData, businessStoryById } from '../src/data/qaShopBacklogData.js'
import { qaShopSetupData } from '../src/data/qaShopSetupData.js'
import { SQL_PACK_GROUPS } from '../src/data/qaShopSqlPackData.js'
import { OPENAPI } from '../src/data/generated/qaShopOpenApi.js'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { buildSectionSeoIndex } from './lib/sectionSeo.mjs'
import { lastModFor } from './lib/lastmod.mjs'
import {
    AUTHOR_ID,
    ORGANIZATION_ID,
    authorNode,
    bylineParts,
    organizationNode,
} from '../src/utils/authorship.js'
import { DATA_MODULES, loadDataModule } from './lib/topicDataModules.mjs'
import { buildTopicClusters, clusterSiblings, otherClusterAnchors } from './lib/topicClusters.mjs'

// Konu aileleri, sitenin görünür site haritasından türetilir — ikinci bir
// kategori listesi tutulmaz (bkz. lib/topicClusters.mjs). Shell üretiminden
// ÖNCE bir kez kurulur; `fallbackContent` senkron olduğu için burada await'lenir.
const TOPIC_CLUSTERS = await buildTopicClusters()

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, '..')
const distDir = join(rootDir, 'dist')
const indexPath = join(distDir, 'index.html')


function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('"', '&quot;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
}

// Shell'ler artık iki dilde üretiliyor (Documents/seo-phase-2-plan.md §2):
// TR → dist/<route>/index.html, EN → dist/en/<route>/index.html.
// Gövde metni ELLE yazılmaz; mevcut bilingual veriden locale'e göre seçilir.
function textValue(value, locale = 'en') {
    if (!value) return ''
    if (typeof value === 'string') return value
    if (typeof value === 'object') {
        const other = locale === 'tr' ? 'en' : 'tr'
        return value[locale] || value[other] || ''
    }
    return ''
}

// Statik shell'deki sabit arayüz metinleri (gövde crawler için okunabilir olmalı,
// bu yüzden sayfanın diliyle aynı dilde olmalı).
const UI_TEXT = {
    tr: {
        whatYouLearn: 'Bu sayfada neler öğreneceksin',
        topicNav: 'QA Öğrenme Konuları',
        navLabel: 'LearnQA.dev konu bağlantıları',
        clusterNavLabel: 'Aynı alandaki konular',
        otherAreas: 'Diğer alanlar',
        sectionNav: 'Bu dersin bölümleri',
        sectionNavLabel: 'Ders bölümleri',
        howToHeading: 'Kurulum adımları',
        bylineLabel: 'Sayfa künyesi',
    },
    en: {
        whatYouLearn: 'What you can learn on this page',
        topicNav: 'QA Learning Topics',
        navLabel: 'LearnQA.dev topic links',
        clusterNavLabel: 'Topics in the same area',
        otherAreas: 'Other areas',
        sectionNav: 'Sections in this lesson',
        sectionNavLabel: 'Lesson sections',
        howToHeading: 'Installation steps',
        bylineLabel: 'Page credits',
    },
}

// Görünür künye: içeriğin arkasında gerçek bir kişi ve kurum olduğunu HEM
// kullanıcıya HEM makineye söyler. Şemadaki `author`/`publisher` düğümleriyle
// AYNI kaynaktan (src/utils/authorship.js) beslenir — ayrışamaz. Aynı metin
// TopicPage'de de render edilir, böylece JavaScript sonrası kaybolmaz.
function bylineHtml(locale, updatedIso) {
    const ui = UI_TEXT[locale]
    const parts = bylineParts(locale, updatedIso)
    const items = [
        `<a href="${escapeHtml(parts.authorUrl)}" rel="author noopener" target="_blank">${escapeHtml(parts.author)}</a>`,
        escapeHtml(parts.role),
        escapeHtml(parts.publisher),
        parts.updated ? escapeHtml(parts.updated) : '',
    ].filter(Boolean)

    return `<footer data-seo-byline="true" aria-label="${escapeHtml(ui.bylineLabel)}" style="margin-top: 32px; font-size: 14px; opacity: 0.85;">
        <p>${items.join(' · ')}</p>
        </footer>`
}

// Kurulum prosedürünün GÖRÜNÜR hâli. HowTo şemasına giren her adım burada da
// basılır: kullanıcının göremediği bir adımı şemaya koymak, ana sayfanın FAQ
// şemasının bir zamanlar kaldırılma sebebiyle aynı ihlaldir (check-dist-seo.mjs
// her adımı gövdede arar). Yan kazanç: `cmd` ve düz metin adım listeleri bu
// sayede ilk kez crawl edilebilir metne girdi.
function howToHtml(howTo, locale) {
    if (!howTo?.steps?.length) return ''
    const ui = UI_TEXT[locale]
    const steps = howTo.steps
        .map((step) => {
            const name = step.derivedName ? '' : `<strong>${escapeHtml(step.name)}</strong> — `
            return `          <li>${name}${escapeHtml(step.text)}</li>`
        })
        .join('\n')

    return `<section data-seo-howto="true">
        <h2>${escapeHtml(ui.howToHeading)}</h2>
        <ol>
${steps}
        </ol>
        </section>`
}

function testFrameworksContent(locale) {
    if (locale === 'tr') {
        return {
            title: 'pytest, Selenium ve Playwright Karşılaştırması',
            intro: 'pytest, Selenium ve Playwright\'ı QA otomasyonu açısından karşılaştır: hangi araç ne zaman kullanılır, dil tercihinin getirdiği ödünleşimler, locator stratejisi, wait yapıları, raporlama, CI kullanımı ve Java bilenler için geçiş rehberi.',
            topics: [
                {
                    title: 'Framework Karşılaştırması',
                    snippets: [
                        'pytest, Selenium ve Playwright\'ın gerçek bir QA stack\'inde nereye oturduğunu anla: test runner, tarayıcı otomasyonu, API doğrulama, raporlama ve CI/CD koşumu.',
                        'Bir projenin Selenium ekosistem genişliğine mi, Playwright auto-waiting ve modern locator API\'sine mi, yoksa pytest fixture düzenine mi ihtiyacı olduğuna karar vermek için karşılaştırmayı kullan.',
                    ],
                },
                {
                    title: 'Playwright Dil Karşılaştırması',
                    snippets: [
                        'Playwright örneklerini TypeScript, Python ve Java üzerinde karşılaştır; bildiğin Java desenlerini modern tarayıcı otomasyon API\'lerine eşle.',
                        'Diller arasında async/await kullanımı, assertion yazımı, locator sözdizimi, fixture yapısı ve page object tasarımı farklarını öğren.',
                    ],
                },
                {
                    title: 'Python Framework\'leri',
                    snippets: [
                        'Python tarafında pytest, Selenium ve Playwright\'ı incele: proje yapısı, fixture kullanımı, setup ve teardown, tarayıcı aksiyonları, wait yapıları ve sık görülen otomasyon hataları.',
                        'pytest kavramlarını JUnit/TestNG alışkanlıklarına bağla: test keşfi, parametrizasyon, marker kullanımı, fixture, assertion ve rapor üretimi.',
                    ],
                },
            ],
        }
    }

    return {
        title: 'Pytest vs Selenium vs Playwright Comparison',
        intro: 'Compare pytest, Selenium and Playwright from a QA automation perspective, including when to use each framework, language trade-offs, locator strategy, waits, reporting, CI usage and Java-friendly migration guidance.',
        topics: [
            {
                title: 'Framework Comparison',
                snippets: [
                    'Understand where pytest, Selenium and Playwright fit in a real QA stack: test runner, browser automation, API validation, reporting and CI/CD execution.',
                    'Use the comparison to decide whether a project needs Selenium ecosystem coverage, Playwright auto-waiting and modern locators, or pytest fixture-driven test organization.',
                ],
            },
            {
                title: 'Playwright Language Comparison',
                snippets: [
                    'Compare Playwright examples across TypeScript, Python and Java so QA engineers can map familiar Java patterns to modern browser automation APIs.',
                    'Learn differences in async/await, assertions, locator syntax, fixtures and page object design across supported languages.',
                ],
            },
            {
                title: 'Python Frameworks',
                snippets: [
                    'Explore pytest, Selenium and Playwright in Python with project structure, fixtures, setup and teardown, browser actions, waits and common automation failures.',
                    'Connect pytest concepts to JUnit/TestNG habits: test discovery, parametrization, markers, fixtures, assertions and report generation.',
                ],
            },
        ],
    }
}

function cleanDocumentLine(line) {
    return line
        .replace(/\*\*/g, '')
        .replace(/\\(!|\[|\]|=|\+|>|<|-|&|'|")/g, '$1')
        .trim()
}

// TR dokümanlarında bölüm satırı `**Chapter N: Türkçe Başlık**` biçimindedir —
// cleanDocumentLine `**` işaretlerini attığı için aynı regex iki dilde de çalışır.
function documentPath(baseName, locale) {
    return join(rootDir, 'public', 'documents', locale === 'tr' ? `${baseName}_tr.md` : `${baseName}.md`)
}

const DOC_TEXT = {
    java: {
        tr: {
            title: 'QA Otomasyonu İçin Java Referans Rehberi',
            intro: 'QA otomasyon mühendisleri için hazırlanmış Java referansına göz at: aranabilir bölümler, iki dilli gezinme, kopyalanabilir Java örnekleri ve Selenium, API testi ile mülakat hazırlığına bağlanan konular.',
            chapterSnippet: 'Java sözdizimini, nesne yönelimli tasarımı, collection yapılarını, exception yönetimini, concurrency konularını ve teste dönük desenleri QA otomasyonu bakış açısıyla gözden geçir.',
            chapterLabel: 'Bölüm',
        },
        en: {
            title: 'Java Reference Guide for QA Automation',
            intro: 'Browse a Java reference tailored for QA automation engineers, with searchable chapters, bilingual navigation, copyable Java examples and topics that map back to Selenium, API testing and interview preparation.',
            chapterSnippet: 'Review Java syntax, object-oriented design, collections, exceptions, concurrency and testing-related patterns from a QA automation point of view.',
            chapterLabel: 'Chapter',
        },
    },
    git: {
        tr: {
            title: 'QA Otomasyonu İçin Git ve GitHub Referans Rehberi',
            intro: 'QA otomasyon mühendisleri için hazırlanmış Git ve GitHub referans kitabına göz at: aranabilir bölümler, iki dilli çeviri, kopyalanabilir komut örnekleri ve SSH ile credential kurulumlarının ayrıntılı anlatımı.',
            chapterSnippet: 'Git geçmişini, staging alanını, commit atmayı, remote yapılandırmasını, branch açmayı, conflict çözmeyi, stash kullanımını, rebase işlemini ve GitHub iş birliği akışlarını gözden geçir.',
            chapterLabel: 'Bölüm',
        },
        en: {
            title: 'Git & GitHub Reference Guide for QA Automation',
            intro: 'Browse a Git and GitHub reference book tailored for QA automation engineers, featuring searchable chapters, bilingual translation, copyable command examples and detailed setups for SSH and credentials.',
            chapterSnippet: 'Review Git history, staging, committing, remote configuration, branching, conflict resolution, stashing, rebasing, and GitHub collaboration workflows.',
            chapterLabel: 'Chapter',
        },
    },
}

async function javaDocumentContent(locale) {
    const docPath = documentPath('JavaNotesForProfessionals', locale)
    const text_ = DOC_TEXT.java[locale]

    try {
        const text = await readFile(docPath, 'utf8')
        const chapters = []

        for (const line of text.split('\n')) {
            const cleaned = cleanDocumentLine(line)
            if (cleaned.includes('...')) continue

            const match = cleaned.match(/^Chapter\s+(\d+)\s*:\s*(.+)$/i)
            if (!match) continue

            chapters.push({
                number: Number(match[1]),
                title: match[2].trim(),
            })

            if (chapters.length >= 12) break
        }

        return {
            title: text_.title,
            intro: text_.intro,
            topics: chapters.map((chapter) => ({
                title: `${text_.chapterLabel} ${chapter.number}: ${chapter.title}`,
                snippets: [text_.chapterSnippet],
            })),
        }
    } catch (error) {
        console.warn(`Could not load Java document SEO content (${locale}): ${error.message}`)
        return {
            title: text_.title,
            intro: text_.intro,
            topics: locale === 'tr'
                ? [
                    { title: 'Java Dil Temelleri', snippets: ['Java otomasyon araçları kullanan QA mühendisleri için temel sözdizimi, tipler, string işlemleri, diziler ve kontrol akışı.'] },
                    { title: 'Collection Yapıları ve OOP', snippets: ['Güvenilir otomasyon kodu için list, set, map yapıları, class, interface, kalıtım ve generics kullanımı.'] },
                    { title: 'Exception Yönetimi ve Test', snippets: ['Java QA projelerinde kullanılan exception yönetimi, assertion yazımı, unit test ve hata ayıklama desenleri.'] },
                ]
                : [
                    { title: 'Java Language Basics', snippets: ['Core syntax, types, strings, arrays and control flow for QA engineers using Java automation tools.'] },
                    { title: 'Collections and OOP', snippets: ['Lists, sets, maps, classes, interfaces, inheritance and generics for reliable automation code.'] },
                    { title: 'Exceptions and Testing', snippets: ['Exception handling, assertions, unit testing and debugging patterns used in Java QA projects.'] },
                ],
        }
    }
}

async function gitDocumentContent(locale) {
    const docPath = documentPath('GitNotesForProfessionals', locale)
    const text_ = DOC_TEXT.git[locale]

    try {
        const text = await readFile(docPath, 'utf8')
        const chapters = []

        for (const line of text.split('\n')) {
            const cleaned = cleanDocumentLine(line)
            if (cleaned.includes('...')) continue

            const match = cleaned.match(/^Chapter\s+(\d+)\s*:\s*(.+)$/i)
            if (!match) continue

            chapters.push({
                number: Number(match[1]),
                title: match[2].trim(),
            })

            if (chapters.length >= 12) break
        }

        return {
            title: text_.title,
            intro: text_.intro,
            topics: chapters.map((chapter) => ({
                title: `${text_.chapterLabel} ${chapter.number}: ${chapter.title}`,
                snippets: [text_.chapterSnippet],
            })),
        }
    } catch (error) {
        console.warn(`Could not load Git document SEO content (${locale}): ${error.message}`)
        return {
            title: text_.title,
            intro: text_.intro,
            topics: locale === 'tr'
                ? [
                    { title: 'Başlangıç ve Yapılandırma', snippets: ['Git kurulumu, credential ayarları, GitHub hesabı açma ve SSH anahtarı yapılandırması.'] },
                    { title: 'Remote ve Staging', snippets: ['Remote URL yönetimi, staging alanına ekleme, geri alma, commit atma, push ve pull işlemleri.'] },
                    { title: 'Branch ve Conflict', snippets: ['Branch yönetimi, merge işlemleri, merge conflict çözümü ve interaktif rebase.'] },
                ]
                : [
                    { title: 'Getting Started and Config', snippets: ['Git installation, credentials setup, GitHub account registration, and SSH key configurations.'] },
                    { title: 'Remotes and Staging', snippets: ['Working with remote URLs, staging, unstaging, committing, pushing and pulling.'] },
                    { title: 'Branching and Conflicts', snippets: ['Managing branches, merge operations, resolving merge conflicts, and interactive rebasing.'] },
                ],
        }
    }
}

async function specialRouteContent(seo, locale) {
    if (seo.path === '/test-frameworks') return testFrameworksContent(locale)
    if (seo.path === '/java-document') return javaDocumentContent(locale)
    if (seo.path === '/advanced-algorithms/practice') return locale === 'tr' ? {
        title: 'Algoritma Pratiği',
        intro: 'Soruyu oku, kodunu yaz, testleri tarayıcıda çalıştır ve hangi testin neden kaldığını gör. Takılırsan kademeli ipuçlarını aç, sonunda çözümü ve karmaşıklığını incele.',
        topics: [],
    } : {
        title: 'Algorithm Practice',
        intro: 'Read the problem, write your code, run the tests in the browser and see which test failed and why. Open step-by-step hints when you get stuck, then study the solution and its complexity.',
        topics: [],
    }
    if (seo.path === '/git-document') return gitDocumentContent(locale)
    if (seo.path === '/sprint') return locale === 'tr' ? {
        title: 'QA Sprint Simülatörü — Analiz Et, Test Yaz, Otomatikleştir, Yayınla',
        intro: 'Bir QA ekibine katıl ve gerçek sprint bug\'larını uçtan uca kapat. Her bug, bir QA mühendisinin gerçekten izlediği akışı takip eder: raporu analiz edip hatalı katmanı bul, gözlemlenebilir bir test case yaz, doğru assertion ile otomatikleştir, CI hatasını kanıt olarak oku ve merge öncesi pipeline\'da kapıya bağla.',
        topics: [
            { title: 'Bug raporunu analiz et', snippets: ['Raporlamadan önce yeniden üret: tek bir test yazmadan önce hatanın frontend\'de mi, API\'de mi, yoksa veri katmanında mı olduğunu bul.'] },
            { title: 'Test case yaz', snippets: ['Gözlemlenebilir bir sonucu ifade eden Given/When/Then adımları — bug\'ı maskeleyecek olan sayfa yenileme adımı olmadan.'] },
            { title: 'Assertion ile otomatikleştir', snippets: ['Sabit süre yerine koşul bekleyen Selenium ve Playwright testleri; böylece bug varken güvenilir biçimde kırmızı olurlar.'] },
            { title: 'CI hatasını oku', snippets: ['Yeni yazılmış bir regresyon testinin ilk koşumda kırmızı olması testin çalıştığının kanıtıdır, devre dışı bırakılacak bir sorun değil.'] },
            { title: 'Merge öncesi kapıya bağla', snippets: ['Testi regresyon suite\'ine etiketle ve her pull request\'te pipeline\'ı tetikle ki bug sessizce geri dönemesin.'] },
        ],
    } : {
        title: 'QA Sprint Simulator — Analyze, Test, Automate, Ship',
        intro: 'Join a QA team and close real sprint bugs end to end. Every bug follows the workflow a QA engineer actually uses: analyze the report and find the faulty layer, write an observable test case, automate it with a proper assertion, read the CI failure as evidence, and gate it in the pipeline before merge.',
        topics: [
            { title: 'Analyze the bug report', snippets: ['Reproduce before you report: find whether the fault lives in the frontend, the API or the data layer before writing a single test.'] },
            { title: 'Write the test case', snippets: ['Given/When/Then steps that state an observable outcome, without the refresh step that would mask the bug.'] },
            { title: 'Automate with an assertion', snippets: ['Selenium and Playwright tests that wait on a condition instead of a fixed duration, so they fail reliably while the bug exists.'] },
            { title: 'Read the CI failure', snippets: ['A newly written regression test going red on its first run is proof the test works, not a problem to disable.'] },
            { title: 'Gate it before merge', snippets: ['Tag the test into the regression suite and trigger the pipeline on every pull request so the bug cannot silently return.'] },
        ],
    }
    // Portfolyo içeriği %100 yerel (kullanıcının tarayıcısında) üretilir —
    // crawler'a gösterilecek gerçek kullanıcı verisi YOKTUR. Shell, sayfanın NE
    // OLDUĞUNU anlatan tanıtım metni içerir; kullanıcı verisi taklit etmez.
    if (seo.path === '/portfolio') return locale === 'tr' ? {
        title: 'QA Portfolyo — Çözdüğün Görevleri Somut Kanıta Dönüştür',
        intro: 'QA öğrenme ilerlemeni tek sayfada topla. Portfolyo yeni bir şey üretmez; çözdüğün görev zincirlerini, kapattığın sprint bug\'larını, ustalık skorlarını ve kariyer rozetlerini bir araya getirip gösterilebilir bir çalışma günlüğüne çevirir. Tamamen tarayıcında çalışır, üyelik gerektirmez ve Markdown olarak dışa aktarılabilir.',
        topics: [
            { title: 'İnşa ettiklerin', snippets: ['Bitirdiğin her görev zinciri için ne yaptığını, hangi beceriyi kullandığını ve ne zaman tamamladığını gösteren bir kart.'] },
            { title: 'Sprint deneyimi', snippets: ['Kapattığın bug\'lar: severity rozeti, bug başlığı ve Analiz → Test Case → Otomasyon → CI → Merge akışının hangi adımlarından geçtiği.'] },
            { title: 'Beceri haritası ve ustalık', snippets: ['Beceri alanı başına ortalama ustalık skoru ve başladığın konuların mülakat puanıyla birlikte listesi.'] },
            { title: 'Markdown dışa aktarım', snippets: ['Portfolyonu GitHub README veya LinkedIn profiline yapıştırabileceğin bir metne çevir.'] },
        ],
    } : {
        title: 'QA Portfolio — Turn the Missions You Solved Into Proof',
        intro: 'Gather your QA learning progress onto one page. The portfolio produces nothing new; it brings together the mission chains you solved, the sprint bugs you closed, your mastery scores and your career badges, turning them into a work log you can actually show. It runs entirely in your browser, needs no account, and exports as Markdown.',
        topics: [
            { title: 'What you built', snippets: ['A card for every mission chain you finished, showing what you did, which skill you used and when you completed it.'] },
            { title: 'Sprint experience', snippets: ['The bugs you closed: severity badge, bug title, and the Analyze to Test Case to Automate to CI to Merge steps you worked through.'] },
            { title: 'Skill map and mastery', snippets: ['Average mastery score per skill area, plus a list of the topics you started along with their interview scores.'] },
            { title: 'Markdown export', snippets: ['Turn your portfolio into text you can paste into a GitHub README or your LinkedIn profile.'] },
        ],
    }
    if (seo.path === '/qa-mentor') return locale === 'en' ? {
        title: 'QA Career Roadmap — Personalized Learning Plan',
        intro: 'Build a personalized QA career mind map based on your experience level and preferences. Four different maps, from the Algorithms → Manual Testing → Java → Selenium path for absolute beginners to the Java+Playwright or Python/TypeScript routes for experienced developers.',
        topics: [
            { title: 'QA Engineer From Scratch (MAP A)', snippets: ['An 11-step path for people starting without a software background: Algorithms, Manual Testing, Java, Selenium, Postman, REST Assured, Jenkins, AWS, Docker, Kubernetes, Kafka.'] },
            { title: 'Java + Selenium Path (MAP C1)', snippets: ['For QA engineers with a software background who want the classic industry stack: Java, Selenium, REST Assured, Jenkins, Docker, AWS, Kubernetes.'] },
            { title: 'Java + Playwright Path (MAP C2)', snippets: ['For modern QA automation: Java, Playwright, TypeScript, REST Assured, Jenkins, Docker, AWS, Kubernetes plus optional Cypress and Azure DevOps.'] },
            { title: 'Python / TypeScript Path (MAP B)', snippets: ['Modern automation with Python and TypeScript: pytest, Playwright, Postman, SQL, Jenkins, Docker, AWS plus optional Selenium, Cypress and BrowserStack.'] },
        ],
    } : {
        title: 'QA Kariyer Yol Haritası — Kişiselleştirilmiş Öğrenme Planı',
        intro: 'Deneyim seviyene ve tercihlerine göre kişiselleştirilmiş bir QA kariyer zihin haritası oluştur. Sıfırdan başlayanlar için Algoritma → Manuel Test → Java → Selenium yolundan, deneyimli geliştiriciler için Java+Playwright veya Python/TypeScript yoluna kadar 4 farklı kişiselleştirilmiş harita.',
        topics: [
            { title: 'Sıfırdan QA Mühendisi (MAP A)', snippets: ['Yazılım geçmişi olmadan başlayanlar için 11 adımlı yol: Algoritma, Manuel Test, Java, Selenium, Postman, REST Assured, Jenkins, AWS, Docker, Kubernetes, Kafka.'] },
            { title: 'Java + Selenium Yolu (MAP C1)', snippets: ['Yazılım geçmişi olan ve klasik sektör stack\'ini öğrenmek isteyen QA mühendisleri için: Java, Selenium, REST Assured, Jenkins, Docker, AWS, Kubernetes.'] },
            { title: 'Java + Playwright Yolu (MAP C2)', snippets: ['Modern QA automation için: Java, Playwright, TypeScript, REST Assured, Jenkins, Docker, AWS, Kubernetes ve opsiyonel Cypress/Azure DevOps.'] },
            { title: 'Python / TypeScript Yolu (MAP B)', snippets: ['Python ve TypeScript ile modern otomasyon: pytest, Playwright, Postman, SQL, Jenkins, Docker, AWS ve opsiyonel Selenium/Cypress/BrowserStack.'] },
        ],
    }
    // ─── QA Shop pratik ortamı — üç sayfa ───────────────────────────────────
    // Bu üç sayfa TopicPage kullanmadığı için otomatik kabuk üretimine
    // girmiyordu ve arama motoruna neredeyse boş bir gövde gösteriyorlardı
    // (yalnızca başlık + navigasyon linkleri). İçerik veri dosyalarından
    // türetiliyor ki sayfa değişince kabuk da değişsin.
    if (seo.path === '/qa-shop-spec') return qaShopSpecShell(locale)
    if (seo.path === '/qa-shop-backlog') return qaShopBacklogShell(locale)
    if (seo.path === '/qa-shop-api') return qaShopApiShell(locale)
    if (seo.path === '/qa-shop-setup') return qaShopSetupShell(locale)
    if (seo.path === '/qa-shop') return qaShopStoreShell(locale)

    return null
}

// Şartname sayfası: büyük resim + bölüm hedefleri + iş kuralları + SSS.
// `faqItems` üç ve üzeri olduğunda FAQPage şeması da üretilir — ve o şemanın
// her sorusu sayfanın görünür gövdesinde de bulunmak ZORUNDA. İkisi de
// aynı veriden geldiği için ayrışamazlar.
function qaShopApiShell(locale) {
    const tr = locale === 'tr'

    // Etiket başına uç listesi: sayfanın asıl arama değeri "hangi uç var"
    // sorusunun cevabıdır, genel bir tanıtım cümlesi değil.
    const topics = OPENAPI.etiketSirasi
        .filter((etiket) => OPENAPI.uclar.some((u) => u.etiket === etiket))
        .map((etiket) => {
            const uclar = OPENAPI.uclar.filter((u) => u.etiket === etiket)
            return {
                title: tr ? `${etiket} uçları` : `${etiket} endpoints`,
                snippets: [
                    OPENAPI.etiketAciklamalari[etiket] || '',
                    uclar.map((u) => `${u.method} ${u.yol} — ${u.ozet}`).join(' · '),
                ].filter(Boolean),
            }
        })

    // Status kodu okuması: sayfanın öğrettiği asıl şey ve en çok aranan konu.
    const kodlar = [...new Set(OPENAPI.uclar.flatMap((u) => u.cevaplar.map((c) => c.kod)))].sort()
    topics.push({
        title: tr ? 'Sözleşmedeki status kodları' : 'Status codes in the contract',
        snippets: [
            tr
                ? `Hata yolları 200 ile kapatılmaz. Sözleşmede geçen kodlar: ${kodlar.join(', ')}. 401 kimlik doğrulanmadı, 403 yetki yok, 409 durum izin vermiyor, 422 iş kuralı reddetti.`
                : `Error paths are not closed with 200. Codes used in the contract: ${kodlar.join(', ')}. 401 not authenticated, 403 not authorized, 409 state does not allow it, 422 a business rule rejected it.`,
        ],
    })

    return {
        title: tr ? 'QA Shop API Sözleşmesi — Örnek Swagger / OpenAPI' : 'QA Shop API Contract — Example Swagger / OpenAPI',
        seoAnswer: tr
            ? `QA Shop pratik ortamının REST API sözleşmesi: ${OPENAPI.uclar.length} uç, etiketlere ayrılmış, her ucun beklenen status kodlarıyla birlikte. Test case'lerini bu sözleşmeye göre yazarsın.`
            : `The REST API contract of the QA Shop practice environment: ${OPENAPI.uclar.length} endpoints grouped by tag, each with the status codes you should expect. You write your test cases against this contract.`,
        intro: tr
            ? 'Sayfa sözleşmeyi build sırasında üretilen bir türevden okur; Docker kurulu olmasa da tüm uçları inceleyebilirsin. Ham openapi.yaml dosyasını Postman veya Swagger Editor\'a aktarmak istersen yığının ayakta olması gerekir.'
            : 'The page reads the contract from a derivative generated at build time, so you can browse every endpoint without Docker installed. Importing the raw openapi.yaml into Postman or Swagger Editor requires the stack to be running.',
        topics,
    }
}

function qaShopSpecShell(locale) {
    const bp = qaShopSpecData.meta.bigPicture
    const topics = qaShopSpecData.sections.map((section) => ({
        title: textValue(section.title, locale),
        snippets: [ilkAciklama(section.blocks, locale)].filter(Boolean),
    }))

    // İş kuralları ve user story başlıkları da gövdeye girsin: sayfanın asıl
    // arama değeri burada. Bölüm hedefleri tek başına "ne öğrenirsin"i anlatır
    // ama "hangi kural" ve "hangi senaryo" sorularına cevap vermez.
    const rules = []
    const stories = []
    for (const section of qaShopSpecData.sections) {
        for (const block of section.blocks ?? []) {
            if (block.type === 'ruleCard') rules.push(textValue(block.title, locale))
            if (block.type === 'userStory') stories.push(`${block.id} ${textValue(block.title, locale)}`)
        }
    }
    if (rules.length) {
        topics.push({
            title: locale === 'tr' ? 'Test edilebilir iş kuralları' : 'Testable business rules',
            snippets: [rules.join(' · ')],
        })
    }
    if (stories.length) {
        topics.push({
            title: locale === 'tr' ? 'User story listesi' : 'User story list',
            snippets: [stories.join(' · ')],
        })
    }

    return {
        title: textValue(qaShopSpecData.meta.title, locale),
        seoAnswer: textValue(bp.pitch, locale),
        intro: textValue(bp.comparison.intro, locale),
        topics,
        faqItems: qaShopSpecData.faq.map((item) => ({
            q: textValue(item.q, locale),
            a: textValue(item.a, locale),
        })),
    }
}

// Backlog: gereksinim → epic → business story → frontend/backend story.
//
// İçerik VERİDEN TÜRETİLİR, elle kopyalanmaz — kopyalanan metin sayfa
// güncellenince sessizce eskir ve arama motoruna artık doğru olmayan bir şey
// gösterirsin. Bu sayfa TopicPage kullanmadığı için burada bir girdisi
// olmasaydı kabukta yalnızca başlık + navigasyon linkleri kalırdı ve sayfanın
// asıl değeri (gereksinimler, epic hedefleri, story başlıkları) arama motoruna
// HİÇ görünmezdi. Hiçbir kapı bunu kırmaz; yalnızca ölçerek görülür.
function qaShopBacklogShell(locale) {
    const { meta, chain, requirements, epics, childStories, testerFlow, faq } = qaShopBacklogData

    const topics = [
        {
            title: textValue(chain.title, locale),
            snippets: [chain.steps.map((s) => `${textValue(s.label, locale)}: ${textValue(s.detail, locale)}`).join(' · ')],
        },
        {
            title: locale === 'tr' ? 'İş gereksinimleri' : 'Business requirements',
            snippets: requirements.map((r) => `${r.id} ${textValue(r.title, locale)} — ${textValue(r.need, locale)}`),
        },
    ]

    // Her epic kendi hedefi ve altındaki story başlıklarıyla girer: sayfanın
    // aranabilir değeri burada ("epic user story örneği", "kabul kriteri").
    for (const epic of epics) {
        const storyTitles = epic.stories
            .map((sid) => `${sid} ${textValue(businessStoryById[sid]?.title, locale)}`)
            .join(' · ')
        topics.push({
            title: `${epic.id} ${textValue(epic.title, locale)}`,
            snippets: [textValue(epic.goal, locale), storyTitles].filter(Boolean),
        })
    }

    if (childStories.length) {
        topics.push({
            title: locale === 'tr' ? 'Frontend ve backend story listesi' : 'Frontend and backend story list',
            snippets: [childStories.map((c) => `${c.id} ${textValue(c.title, locale)}`).join(' · ')],
        })
    }

    topics.push({
        title: textValue(testerFlow.title, locale),
        snippets: testerFlow.steps.map((s) => `${textValue(s.title, locale)} — ${textValue(s.detail, locale)}`),
    })

    return {
        title: textValue(meta.title, locale),
        seoAnswer: textValue(meta.subtitle, locale),
        intro: textValue(chain.intro, locale),
        topics,
        faqItems: faq.map((item) => ({
            q: textValue(item.q, locale),
            a: textValue(item.a, locale),
        })),
    }
}

// Kurulum rehberi: dört adım, her birinin hedefi.
function qaShopSetupShell(locale) {
    // Hazır SQL paketinin dizini kabuğa da giriyor: sayfanın en aranabilir
    // içeriği bu ("e-ticaret veri doğrulama sorguları") ve React yüklenmeden
    // görünmesi gerek. Metin veriden TÜRETİLİYOR — elle kopyalanan bir liste
    // paket değişince sessizce eskir ve arama motoruna artık doğru olmayan
    // bir şey gösterirdik.
    // Grup başına TEK madde yazmak işe yaramıyor: kabuk her maddenin
    // açıklamasını 260 karaktere kırpıyor ve sekiz sorgulu grubun sonu
    // düşüyordu (ölçüldü: G4 kabukta hiç yoktu). Sorgu başına bir madde
    // hem kırpılmıyor hem her sorguyu ayrı ayrı aranabilir kılıyor.
    const sqlTopics = SQL_PACK_GROUPS.flatMap((grup) =>
        grup.queries.map((q) => ({
            title: `${q.id} · ${textValue(grup.title, locale)}`,
            snippets: [textValue(q.bakar, locale)],
        })),
    )
    return {
        title: textValue(qaShopSetupData.meta.title, locale),
        seoAnswer: textValue(qaShopSetupData.meta.subtitle, locale),
        intro: textValue(qaShopSetupData.meta.isolationNote, locale),
        topics: [
            ...qaShopSetupData.steps.map((step) => ({
                title: textValue(step.title, locale),
                snippets: [ilkAciklama(step.blocks, locale)].filter(Boolean),
            })),
            ...sqlTopics,
        ],
    }
}

// Dükkân arayüzü: veri dosyası YOK (metinler bileşenin içinde), bu yüzden
// kabuk metni elle yazılıyor. Sayfanın ne olduğunu anlatır, kullanıcının
// kendi makinesindeki veriyi TAKLİT ETMEZ — orada gösterilecek gerçek bir
// katalog yok, uydurmak arama motoruna yanlış vaat olurdu.
function qaShopStoreShell(locale) {
    return locale === 'tr' ? {
        title: 'QA Shop Dükkânı — UI Otomasyonu Pratiği İçin Test Hedefi',
        seoAnswer: 'QA Shop dükkânı, arayüz otomasyonu pratiği için tasarlanmış bir test hedefidir: kendi makinende çalışan gerçek bir API\'ye bağlanır, her etkileşimli öğesi kararlı bir data-testid taşır ve yaptığın her hareketin hangi API çağrısına dönüştüğünü bir olay günlüğünde gösterir. Selenium, Playwright veya Cypress ile otomatikleştirmek için kurulmuştur.',
        intro: 'Sayfa yığın kapalıyken boş bir hata göstermez; ne yapman gerektiğini söyler ve kurulum rehberine yönlendirir. Yazma işlemleri için kendi izole veri alanını açarsın; anahtarsız bağlanırsan demo verisine salt okunur erişirsin.',
        topics: [
            { title: 'Kararlı test id\'leri', snippets: ['Her etkileşimli öğe kararlı bir data-testid taşır. Locator\'ı CSS sınıfına veya görünen metne bağlamak en sık kırılan alışkanlıktır: metin dil değişince, sınıf tasarım değişince kırılır.'] },
            { title: 'Olay günlüğü', snippets: ['Arayüzdeki her hareket hangi API çağrısına dönüştü, tablo hâlinde görünür. Arayüz testi ile API testinin aynı işin iki yarısı olduğu böyle somutlaşır.'] },
            { title: 'Sepet ve sipariş akışı', snippets: ['Ürün arama, sepete ekleme, kupon uygulama ve sipariş verme adımlarının tamamı gerçek veritabanına yazar; stok gerçekten düşer.'] },
            { title: 'Kendi izole veri alanın', snippets: ['Tek tıklamayla kendi sandbox alanını açarsın, veriyi bozarsın ve tek istekle tohum veriye dönersin. Kimse kimsenin verisini göremez.'] },
        ],
    } : {
        title: 'QA Shop Store — A Test Target for UI Automation Practice',
        seoAnswer: 'The QA Shop store is a test target built for UI automation practice: it connects to a real API running on your own machine, every interactive element carries a stable data-testid, and an event log shows which API call each action turned into. It exists to be automated with Selenium, Playwright or Cypress.',
        intro: 'When the stack is down the page does not show a blank error; it tells you what to do and points you to the setup guide. For write operations you open your own isolated data area; connecting without a key gives you read-only access to the demo data.',
        topics: [
            { title: 'Stable test ids', snippets: ['Every interactive element carries a stable data-testid. Binding a locator to a CSS class or visible text is the habit that breaks most often: text breaks when the language changes, classes break when the design does.'] },
            { title: 'Event log', snippets: ['Every action in the interface is shown as a table row with the API call it produced. This is what makes UI testing and API testing visibly two halves of the same job.'] },
            { title: 'Cart and order flow', snippets: ['Searching products, adding to the cart, applying a coupon and placing an order all write to a real database; stock genuinely decreases.'] },
            { title: 'Your own isolated data area', snippets: ['One click opens your own sandbox area, you corrupt the data, and one request returns you to the seed data. Nobody can see anyone else\'s data.'] },
        ],
    }
}

// Bir bölümün/adımın kabuk özetini KENDİ bloklarından türetir.
//
// Eskiden bunun yerine `goal` alanı ("Sonunda: ... olacaksın") kullanılıyordu;
// o alan sayfadan kaldırıldı. Kabuğa yalnızca sayfada GÖRÜNEN metin girmeli —
// yoksa arama motoruna kullanıcının okuyamadığı bir şey gösterilmiş olur.
// Bu yüzden özet, bölümün ilk açıklama bloğundan okunuyor.
function ilkAciklama(bloklar, locale) {
    for (const block of bloklar ?? []) {
        const metin = snippetFromBlock(block, locale)
        if (metin && metin.length > 40) return metin
    }
    return ''
}

function snippetFromBlock(block, locale) {
    if (!block || typeof block !== 'object') return ''
    if (['code', 'editor', 'visual', 'diagram', 'table'].includes(block.type)) return ''
    return textValue(block.content || block.text || block.title || block.question || block.description, locale)
}

// `faq` bloğu (TopicPage.jsx) — quiz/mülakat gating'ine TABİ DEĞİL, sayfa içi
// FAQPage şemasının TEK meşru kaynağıdır (Documents/seo-phase-3-plan.md §4 B2).
// `interview-questions` blokları burada BİLEREK atlanır: onlar %60 quiz
// barajının arkasında, kullanıcının göremediği içeriği şemaya koymak arama
// motoru politikasını ihlal eder.
function faqItemsFromContent(content, locale) {
    const sections = Array.isArray(content?.sections) ? content.sections : []
    const items = []
    for (const section of sections) {
        for (const block of section.blocks ?? []) {
            if (block?.type !== 'faq' || !Array.isArray(block.items)) continue
            for (const item of block.items) {
                const q = textValue(item.q, locale)
                const a = textValue(item.a, locale)
                if (q && a) items.push({ q, a })
            }
        }
    }
    return items
}

function snippetsFromLesson(lesson, locale) {
    return [
        textValue(lesson.analogy, locale),
        textValue(lesson.why, locale),
        textValue(lesson.game?.title, locale),
        textValue(lesson.game?.prompt, locale),
    ].filter(Boolean).slice(0, 2)
}

async function routeContent(seo, locale) {
    const specialContent = await specialRouteContent(seo, locale)
    if (specialContent) return specialContent

    const config = DATA_MODULES[seo.path]
    if (!config) return null

    try {
        const loaded = await loadDataModule(seo.path)
        const data = loaded?.data
        const other = locale === 'tr' ? 'en' : 'tr'
        const content = data?.[locale] || data?.[other] || data
        if (!content) return null

        const hero = content.hero || {}
        const sections = Array.isArray(content.sections) ? content.sections : []
        const lessons = Array.isArray(content.lessons) ? content.lessons : []
        const topicSource = sections.length ? sections : lessons
        const topics = topicSource
            .map((item, index) => ({
                title: item.title || content.tabs?.[index] || '',
                snippets: Array.isArray(item.blocks)
                    ? item.blocks.map((block) => snippetFromBlock(block, locale)).filter(Boolean).slice(0, 2)
                    : snippetsFromLesson(item, locale),
            }))
            .filter((item) => item.title)
            .slice(0, 8)

        return {
            title: hero.title || seo.title.replace(' | LearnQA.dev', ''),
            intro: hero.intro || hero.subtitle || '',
            // "X nedir?" sorusunun doğrudan cevabı — uygulamada da AYNEN
            // görünür (bkz. TopicPage hero altı). Tanımlıysa gövdenin ilk
            // paragrafı olur, çünkü öne çıkan cevap kutusu ilk paragrafa bakar.
            seoAnswer: textValue(content.seoAnswer, locale),
            // Kilitsiz `faq` bloklarından toplanan sorular — hem shell'de
            // görünür basılır hem FAQPage şemasının kaynağıdır (aşağıya bak).
            faqItems: faqItemsFromContent(content, locale),
            topics,
            isCourse: Boolean(config.exportName),
        }
    } catch (error) {
        console.warn(`Could not load SEO content for ${seo.path} (${locale}): ${error.message}`)
        return null
    }
}

/** Route için görünür bağlantı etiketi (başlıktan marka son ekini atar). */
function linkLabelFor(routePath, locale) {
    const entry = ROUTE_SEO.find((item) => item.path === routePath)
    if (!entry) return routePath
    return seoFor(entry, locale).title.replace(' | LearnQA.dev', '')
}

function linkListItem(routePath, locale) {
    return `          <li><a href="${escapeHtml(localizedPath(routePath, locale))}">${escapeHtml(linkLabelFor(routePath, locale))}</a></li>`
}

// Hub shell'inin alt bağlantı bloğu. İki katmanlı:
//
//   1. KENDİ KÜMESİ — aynı konu ailesindeki sayfalar, kategori adıyla
//      başlıklandırılmış. Asıl konu sinyali burada: "Selenium ile Playwright
//      aynı ailede" demek, ikisini rastgele iki sayfa gibi bağlamaktan
//      farklıdır.
//   2. DİĞER ALANLAR — her kategoriden YALNIZCA çapa sayfası. Böylece site
//      bütünlüğü korunur (her yerden her yere en fazla iki adım) ama sayfa
//      başına 41 düz link 17'ye iner.
//
// ⚠ Ana sayfa İSTİSNADIR: orası sitenin dizini, tam listeyi O taşır. Her
// indekslenebilir sayfanın en az bir yerden link alması bu istisnaya bağlı —
// kaldırılırsa kümesi tek sayfadan oluşan route'lar bağlantı grafiğinde
// öksüz kalır. `check-dist-seo.mjs` bunu her build'de doğruluyor.
function topicNavHtml(seo, locale) {
    const ui = UI_TEXT[locale]
    const isHome = seo.path === '/'

    if (isHome) {
        const all = ROUTE_SEO
            .filter((item) => item.path !== seo.path && !item.dynamic && !item.noindex)
            .map((item) => linkListItem(item.path, locale))
            .join('\n')
        return `<nav aria-label="${escapeHtml(ui.navLabel)}">
        <h2>${escapeHtml(ui.topicNav)}</h2>
        <ul>
${all}
        </ul>
        </nav>`
    }

    const siblings = clusterSiblings(TOPIC_CLUSTERS, seo.path)
    const anchors = otherClusterAnchors(TOPIC_CLUSTERS, seo.path)

    // Site haritasında yer almayan bir route çıkarsa (yeni sayfa eklenip
    // haritaya konmamışsa) eski davranışa düşülür — sessizce linksiz kalmaktansa
    // tam liste basmak yeğdir.
    if (!siblings && !anchors.length) {
        const all = ROUTE_SEO
            .filter((item) => item.path !== seo.path && !item.dynamic && !item.noindex)
            .map((item) => linkListItem(item.path, locale))
            .join('\n')
        return `<nav aria-label="${escapeHtml(ui.navLabel)}">
        <h2>${escapeHtml(ui.topicNav)}</h2>
        <ul>
${all}
        </ul>
        </nav>`
    }

    const clusterBlock = siblings?.routes.length
        ? `<nav aria-label="${escapeHtml(ui.clusterNavLabel)}">
        <h2>${escapeHtml(textValue(siblings.label, locale))}</h2>
        <ul>
${siblings.routes.map((path) => linkListItem(path, locale)).join('\n')}
        </ul>
        </nav>`
        : ''

    const anchorBlock = anchors.length
        ? `<nav aria-label="${escapeHtml(ui.navLabel)}">
        <h2>${escapeHtml(ui.otherAreas)}</h2>
        <ul>
${anchors.map((entry) => linkListItem(entry.route, locale)).join('\n')}
${linkListItem('/', locale)}
        </ul>
        </nav>`
        : ''

    return `${clusterBlock}
        ${anchorBlock}`
}

function fallbackContent(seo, content, locale) {
    const ui = UI_TEXT[locale]
    // Statik shell'deki iç bağlantılar da dil-tutarlı olmalı: TR shell TR
    // sayfalara, EN shell /en/... sayfalarına link verir. Karışık linkleme,
    // crawler'ın dil kümelerini birbirine bağlamasına yol açar.
    const topicNav = topicNavHtml(seo, locale)
    // Cevap paragrafı, açıklama ve giriş metninden ÖNCE gelir: "X nedir"
    // sorgularında arama motoru sayfanın ilk paragrafına bakar.
    const seoAnswer = content?.seoAnswer
        ? `<p data-seo-answer="true">${escapeHtml(textValue(content.seoAnswer, locale))}</p>`
        : ''
    const contentIntro = content?.intro ? `<p>${escapeHtml(textValue(content.intro, locale))}</p>` : ''
    const topicList = content?.topics?.length
        ? `<section>
        <h2>${escapeHtml(ui.whatYouLearn)}</h2>
        <ul>
${content.topics.map((topic) => `          <li><strong>${escapeHtml(textValue(topic.title, locale))}</strong>${topic.snippets.length ? ` — ${escapeHtml(topic.snippets.join(' ')).slice(0, 260)}` : ''}</li>`).join('\n')}
        </ul>
        </section>`
        : ''

    // Sayfa içi Sık Sorulan Sorular — YALNIZCA kilitsiz `faq` bloklarından
    // (mülakat sorularından DEĞİL). Ekranda yazan metinle FAQPage şemasına
    // giren metin BİREBİR aynı olmalı; ikisi de `content.faqItems`'tan gelir.
    const faq = content?.faqItems?.length
        ? `<section>
        <h2>${escapeHtml(locale === 'tr' ? 'Sık Sorulan Sorular' : 'Frequently Asked Questions')}</h2>
${content.faqItems.map((item) => `        <article>
          <h3>${escapeHtml(item.q)}</h3>
          <p>${escapeHtml(item.a)}</p>
        </article>`).join('\n')}
        </section>`
        : ''

    // Mülakat ısınma bölümü YALNIZCA ana sayfada. Bu metin gate'siz ve
    // görünürdür; ana sayfanın FAQPage şeması BİREBİR bu metinden üretilir
    // (şema ile ekranda yazan şey ayrışmasın diye — bkz. DEPLOY.md §9.3).
    const warmup = seo.path === '/' && INTERVIEW_SHOWCASE.length
        ? `<section>
        <h2>${escapeHtml(textValue(interviewWarmupData.heading, locale))}</h2>
        <p>${escapeHtml(textValue(interviewWarmupData.intro, locale))}</p>
        <p><strong>${escapeHtml(textValue(interviewWarmupData.purposeTitle, locale))}</strong> ${escapeHtml(textValue(interviewWarmupData.purposeBody, locale))}</p>
${INTERVIEW_SHOWCASE.map((item) => `        <article>
          <h3>${escapeHtml(textValue(item.q, locale))}</h3>
          <p>${escapeHtml(textValue(item.a, locale))}</p>
          <p><a href="${escapeHtml(localizedPath(item.route, locale))}">${escapeHtml(interviewWarmupData.routeLabels[item.route] || item.route)}</a></p>
        </article>`).join('\n')}
        </section>`
        : ''

    // Bu dersin KENDİ bölümlerine bağlantılar. Bunlar olmadan sekme URL'leri
    // yalnızca sitemap'ten keşfedilebilirdi: hub sayfası sitenin en çok iç
    // bağlantı alan sayfası olduğu hâlde ondan bölümlere HİÇ link çıkmıyordu,
    // yani 688 indekslenebilir sekme link grafiğinde öksüz kalıyordu. Sitemap
    // yalnızca keşif sağlar; tarama önceliğini ve sayfa otoritesini iç
    // bağlantılar dağıtır — bu yüzden hub'dan bölüme link ZORUNLU.
    const sectionLinks = seo.sectionLinks?.length
        ? `<nav aria-label="${escapeHtml(ui.sectionNavLabel)}">
        <h2>${escapeHtml(ui.sectionNav)}</h2>
        <ul>
${seo.sectionLinks.map((item) => `          <li><a href="${escapeHtml(localizedPath(item.path, locale))}">${escapeHtml(item.label)}</a></li>`).join('\n')}
        </ul>
        </nav>`
        : ''

    return `<main data-seo-fallback="true" style="font-family: Inter, Arial, sans-serif; max-width: 960px; margin: 0 auto; padding: 32px 20px; line-height: 1.6;">
        <h1>${escapeHtml(textValue(content?.title, locale) || seo.title.replace(' | LearnQA.dev', ''))}</h1>
        ${seoAnswer}
        <p>${escapeHtml(seo.description)}</p>
        ${contentIntro}
        ${topicList}
        ${faq}
        ${warmup}
        ${sectionLinks}
        ${topicNav}
        ${bylineHtml(locale, seo.updatedIso)}
    </main>`
}

// Sekme shell'inin gövdesi. Hub shell'inden farkı: burada O SEKMENİN gerçek
// metni basılır (8 başlıklık özet değil), altında da aynı dersin diğer
// sekmelerine bağlantı listesi olur — crawler sayfayı bulduğunda kardeş
// sekmeleri de keşfedebilsin diye.
// Mülakat sekmesinin soruları ve model cevapları. Sekme okuma modunda herkese
// açık; kullanıcı her soruyu açıp model cevabı görebilir, yani bu metin
// arama motoruna gösterilen "gizli" içerik değil, sayfanın kendisidir.
function interviewQaHtml(items, locale) {
    if (!Array.isArray(items) || items.length === 0) return ''
    const heading = locale === 'tr' ? 'Sorular ve model cevaplar' : 'Questions and model answers'
    const list = items
        .map((item) => `          <h3>${escapeHtml(item.q)}</h3>\n          <p>${escapeHtml(item.a)}</p>`)
        .join('\n')
    return `<section>
        <h2>${escapeHtml(heading)}</h2>
${list}
        </section>`
}

function sectionFallbackContent(seo, locale) {
    const ui = UI_TEXT[locale]
    // Açıklama, sekme metninin ilk cümlelerinden türetilir; o metin aşağıda
    // paragraf olarak zaten basılıyorsa açıklamayı ikinci kez basma (aynı
    // cümleler sayfada iki kez geçiyordu).
    // Açıklama çoğu zaman "Sekme adı: ilk cümleler" biçimindedir; basılacak bir
    // paragrafın başı açıklamanın içinde geçiyorsa ikisi aynı metni taşır.
    const description = String(seo.description || '')
    const descriptionRepeated = description.length > 0
        && seo.prose.slice(0, 14).some((part) => description.includes(part.slice(0, Math.min(60, part.length))))
    const paragraphs = seo.prose
        .slice(0, 14)
        .map((part) => `        <p>${escapeHtml(part)}</p>`)
        .join('\n')

    const siblings = seo.siblings
        .map((item) => `          <li><a href="${escapeHtml(localizedPath(item.path, locale))}">${escapeHtml(item.label)}</a></li>`)
        .join('\n')

    return `<main data-seo-fallback="true" data-seo-section="true" style="font-family: Inter, Arial, sans-serif; max-width: 960px; margin: 0 auto; padding: 32px 20px; line-height: 1.6;">
        <nav aria-label="breadcrumb">
        <a href="${escapeHtml(localizedPath('/', locale))}">LearnQA.dev</a> › <a href="${escapeHtml(localizedPath(seo.hubPath, locale))}">${escapeHtml(seo.hubLabel)}</a>
        </nav>
        <h1>${escapeHtml(seo.sectionLabel)}</h1>
${descriptionRepeated ? '' : `        <p>${escapeHtml(seo.description)}</p>\n`}${paragraphs}
        ${howToHtml(seo.howTo, locale)}
        ${interviewQaHtml(seo.interviewQa, locale)}
        <nav aria-label="${escapeHtml(ui.navLabel)}">
        <h2>${escapeHtml(seo.siblingsHeading)}</h2>
        <ul>
${siblings}
        </ul>
        </nav>
        ${bylineHtml(locale, seo.updatedIso)}
    </main>`
}

// E-E-A-T: her sayfanın grafiğinde içeriği YAZAN kişi ve YAYINLAYAN kurum
// bulunur. Arama motoru "bu içeriğin arkasında kim var?" sorusuna makine
// tarafından okunur bir cevap arıyor; anonim içerik, aynı kalitede imzalı
// içerikten sistematik olarak geride kalıyor. Düğümler `@id` ile bir kez
// tanımlanır, WebPage/Course onlara REFERANS verir — aynı kişiyi her sayfada
// yeniden tarif etmek yerine tek bir kimlikte birleştirmek, motorun kişiyi
// site genelinde tek bir varlık olarak tanımasını sağlar.
function identityNodes(locale) {
    return [organizationNode(locale), authorNode(locale)]
}

function webPageNode(seo, url, locale) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: seo.title,
        description: seo.description,
        url,
        inLanguage: locale,
        isPartOf: {
            '@type': 'WebSite',
            name: 'LearnQA.dev',
            url: 'https://learnqa.dev/',
        },
        author: { '@id': AUTHOR_ID },
        publisher: { '@id': ORGANIZATION_ID },
        // Tarih yalnızca güvenilirse yazılır (shallow clone'da hiç üretilmez);
        // uydurma bir "bugün güncellendi" sinyali, hiç tarih vermemekten kötüdür.
        ...(seo.updatedIso ? { dateModified: seo.updatedIso } : {}),
    }
}

function structuredDataFor(seo, url, locale) {
    // Sekme sayfaları: 3 basamaklı breadcrumb (Ana Sayfa › Ders › Bölüm).
    // SERP'te çıplak URL yerine bu yol gösterilir ve sayfanın hiyerarşideki
    // yerini Google'a açıkça bildirir.
    if (seo.isSection) {
        const sectionGraph = [
            webPageNode(seo, url, locale),
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'LearnQA.dev', item: 'https://learnqa.dev/' },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: seo.hubLabel,
                        item: canonicalUrl(localizedPath(seo.hubPath, locale)),
                    },
                    { '@type': 'ListItem', position: 3, name: seo.sectionLabel, item: url },
                ],
            },
            ...identityNodes(locale),
        ]

        // HowTo: YALNIZCA kurulum sekmelerinde ve YALNIZCA sayfada görünür olan
        // adımlardan (bkz. scripts/lib/howTo.mjs + howToHtml). "X nasıl kurulur"
        // sorgusu prosedür arar; bu düğüm sayfanın bir prosedür olduğunu ve
        // adımlarının ne olduğunu açıkça bildirir. İndekslenmeyen (ince/kilitli)
        // sekmelerde üretilmez — indekslenmeyecek sayfaya şema koymak boşa yazı.
        if (seo.howTo?.steps?.length && !seo.noindex && !seo.canonicalPath) {
            sectionGraph.push({
                '@context': 'https://schema.org',
                '@type': 'HowTo',
                name: seo.howTo.name || seo.sectionLabel,
                description: seo.description,
                inLanguage: locale,
                url,
                author: { '@id': AUTHOR_ID },
                publisher: { '@id': ORGANIZATION_ID },
                step: seo.howTo.steps.map((item, position) => ({
                    '@type': 'HowToStep',
                    position: position + 1,
                    // Türetilmiş (metnin kırpılmışı) adlar şemaya girmez:
                    // aynı cümleyi ad ve metin olarak iki kez vermek makineye
                    // hiçbir bilgi eklemez, sadece gürültü üretir.
                    ...(item.derivedName ? {} : { name: item.name }),
                    text: item.text,
                })),
            })
        }

        return JSON.stringify(sectionGraph, null, 2).replaceAll('</script', '<\\/script')
    }

    const graph = [
        webPageNode(seo, url, locale),
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'LearnQA.dev',
                    item: 'https://learnqa.dev/',
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: seo.path === '/' ? 'QA Learning Platform' : seo.title.replace(' | LearnQA.dev', ''),
                    item: url,
                },
            ],
        },
        ...identityNodes(locale),
    ]

    // Course: gerçek ders sayfaları için (veri modülü olan route'lar).
    if (seo.content?.isCourse) {
        graph.push({
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: seo.title.replace(' | LearnQA.dev', ''),
            description: seo.description,
            url,
            inLanguage: locale,
            isAccessibleForFree: true,
            // Kurum artık her sayfada yeniden tarif edilmiyor, tek kimliğe
            // referans veriyor — dersi yayınlayan kurumla sitenin sahibi
            // kurumun AYNI varlık olduğu böylece açıkça söylenmiş oluyor.
            provider: { '@id': ORGANIZATION_ID },
            author: { '@id': AUTHOR_ID },
        })
    }

    // FAQPage: YALNIZCA ana sayfada ve YALNIZCA orada GÖRÜNÜR olan sorulardan.
    //
    // Geçmişi önemli: şema önce her ders sayfasında mülakat sorularından
    // üretiliyordu, ama o sorular sayfanın görünür gövdesinde YOKTU (yalnızca
    // JSON-LD içindeydiler) ve uygulamada %60 quiz barajının arkasındaydılar.
    // Arama motoru politikası soru/cevabın kullanıcıya GÖRÜNÜR olmasını şart
    // koştuğu için şema tamamen kaldırılmıştı. Ana sayfaya eklenen gate'siz
    // ısınma bölümüyle koşul artık gerçekten sağlanıyor: aşağıdaki metnin
    // AYNISI yukarıda `fallbackContent`'te görünür olarak basılıyor ve
    // uygulamada `InterviewWarmup` bileşeni olarak render ediliyor.
    //
    // KURAL: bu şemaya, sayfada görünmeyen tek bir soru bile eklenemez.
    // `tests/seo-phase2-coverage.spec.ts` her FAQPage sorusunun aynı sayfanın
    // görünür gövdesinde bulunduğunu doğrular.
    if (seo.path === '/' && INTERVIEW_SHOWCASE.length >= 3) {
        graph.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: locale,
            mainEntity: INTERVIEW_SHOWCASE.map((item) => ({
                '@type': 'Question',
                name: textValue(item.q, locale),
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: textValue(item.a, locale),
                },
            })),
        })
    }

    // Diğer TÜM route'lar için: yalnızca kilitsiz `faq` bloklarından üretilir
    // (bkz. faqItemsFromContent). Aynı kural: şemadaki her soru/cevap yukarıda
    // `fallbackContent`'te AYNI metinle görünür basılmış olmalı —
    // `check-dist-seo.mjs` bunu her route için doğrular.
    if (seo.path !== '/' && seo.content?.faqItems?.length >= 3) {
        graph.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: locale,
            mainEntity: seo.content.faqItems.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.a,
                },
            })),
        })
    }

    return JSON.stringify(graph, null, 2).replaceAll('</script', '<\\/script')
}

function replaceMeta(html, seo, locale) {
    const urlPath = localizedPath(seo.path, locale)
    const url = canonicalUrl(urlPath)
    // Sekme shell'lerinin bir kısmı canonical'ını KENDİNE değil hub'a verir
    // (ilk sekme: içeriği hub sayfasının hedeflediği sorguyla aynı).
    const canonicalPath = localizedPath(seo.canonicalPath || seo.path, locale)
    const canonicalHref = canonicalUrl(canonicalPath)
    const title = escapeHtml(seo.title)
    const description = escapeHtml(seo.description)
    const canonical = escapeHtml(canonicalHref)
    const ogImage = escapeHtml(ogImageUrl(seo.path, locale))
    const structuredData = structuredDataFor(seo, url, locale)
    const hreflangTags = alternatesFor(seo.canonicalPath || seo.path)
        .map((alt) => `    <link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtml(alt.href)}" data-seo-hreflang="true" />`)
        .join('\n')
    // Korumalı/işlevsel sayfalar sitemap'e girmez ama shell'leri yine üretilir
    // (GitHub Pages'te derin bağlantıda sert yenileme için gerekir). Crawler bu
    // sayfaları başka bir yoldan bulursa (dış bağlantı, tarayıcı geçmişi)
    // indekslemesin diye robots meta'sı burada basılır. `follow` bilinçli:
    // sayfayı indeksleme ama üzerindeki linkleri izlemeye devam et.
    const robotsTag = seo.noindex ? '    <meta name="robots" content="noindex,follow" />\n' : ''

    return html
        .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${description}" />`)
        .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonical}" />`)
        .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${title}" />`)
        .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${description}" />`)
        .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonical}" />`)
        .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${title}" />`)
        .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${description}" />`)
        // Sosyal ağ botları JS çalıştırmaz: önizleme görselini YALNIZCA bu
        // kabuktan okurlar. Sekme kabukları hub'ın görselini taşır.
        .replace(/<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${ogImage}" />`)
        .replace(/<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${ogImage}" />`)
        .replace('<div id="root"></div>', `<div id="root">\n${seo.isSection ? sectionFallbackContent(seo, locale) : fallbackContent(seo, seo.content, locale)}\n    </div>`)
        .replace('</head>', `${robotsTag}${hreflangTags}\n    <script type="application/ld+json">\n${structuredData}\n    </script>\n  </head>`)
}

const template = await readFile(indexPath, 'utf8')

// Algoritma pratiği: her soru kendi veri dosyasından statik gövde alır.
const PRACTICE_PATH = '/advanced-algorithms/practice'
const practiceEntry = ROUTE_SEO.find((item) => item.path === PRACTICE_PATH)
const practiceLinks = PRACTICE_CATALOG.map((item) => ({ path: `${PRACTICE_PATH}/${item.id}`, label: item.title }))

// Sekme kataloğu hub shell'lerinden ÖNCE hesaplanır: hub gövdesi kendi
// bölümlerine bağlantı verecek (bkz. `fallbackContent` içindeki `sectionLinks`).
const { index: sectionIndex, problems } = await buildSectionSeoIndex(SECTION_SLUGS)
if (problems.length) {
    console.error(problems.join('\n'))
    process.exit(1)
}

/** Hub sayfasının gövdesine girecek bölüm bağlantıları (indekslenebilir olanlar). */
function sectionLinksFor(hubPath, locale) {
    const entries = sectionIndex[hubPath]
    if (!Array.isArray(entries)) return []
    return entries
        .filter((entry) => entry.indexable)
        .map((entry) => ({ path: entry.path, label: entry.titles[locale] }))
}

const staticRoutes = ROUTE_SEO.filter((seo) => !seo.dynamic)
let written = 0

for (const locale of LOCALES) {
    for (const entry of staticRoutes) {
        const localized = { ...entry, ...seoFor(entry, locale) }
        const html = replaceMeta(template, {
            ...localized,
            content: await routeContent(localized, locale),
            sectionLinks: entry.path === PRACTICE_PATH ? practiceLinks : sectionLinksFor(entry.path, locale),
            updatedIso: lastModFor(entry.path),
        }, locale)
        const urlPath = localizedPath(entry.path, locale)

        // TR ana sayfa dist/index.html'i EZER (GitHub Pages 404 fallback'i de
        // bundan kopyalanır — varsayılan dil TR olduğu için doğru davranış).
        if (urlPath === '/') {
            await writeFile(indexPath, html)
            written += 1
            continue
        }

        const routeDir = join(distDir, urlPath.replace(/^\//, ''))
        await mkdir(routeDir, { recursive: true })
        await writeFile(join(routeDir, 'index.html'), html)
        written += 1
    }
}

console.log(`Generated ${written} static route shells (${staticRoutes.length} routes x ${LOCALES.length} locales).`)

// ─── Sekme (bölüm) shell'leri ────────────────────────────────────────────────
// Ders sayfalarının her dikey sekmesi kendi URL'ini ve kendi crawl edilebilir
// gövdesini alır. Bu adım olmadan sitedeki içeriğin büyük bölümü tek URL'in
// arkasında kalıyor ve Google yalnızca ilk sekmenin özetini görüyordu.

const SIBLINGS_HEADING = {
    tr: 'Bu dersin diğer bölümleri',
    en: 'Other sections in this lesson',
}

// `sectionIndex` yukarıda, hub shell'lerinden önce hesaplandı.
let sectionsWritten = 0
let sectionsIndexable = 0

for (const locale of LOCALES) {
    for (const [hubPath, entries] of Object.entries(sectionIndex)) {
        const hubEntry = ROUTE_SEO.find((item) => item.path === hubPath)
        if (!hubEntry) continue

        for (const entry of entries) {
            const hubLabel = entry.pageLabels[locale] || seoFor(hubEntry, locale).title.replace(' | LearnQA.dev', '')
            const siblings = entries
                .filter((item) => item.index !== entry.index && !item.isHubDuplicate)
                .map((item) => ({ path: item.path, label: item.titles[locale] }))

            const seo = {
                path: entry.path,
                title: entry.seo[locale].title,
                description: entry.seo[locale].description,
                isSection: true,
                hubPath,
                hubLabel,
                sectionLabel: entry.titles[locale],
                prose: entry.prose[locale],
                siblings,
                siblingsHeading: SIBLINGS_HEADING[locale],
                // Sekmenin tarihi, içeriğini taşıyan veri dosyasının tarihidir
                // (sekmeler ayrı dosyalarda değil, hub'ın veri dosyasında).
                updatedIso: lastModFor(hubPath),
                howTo: entry.howTo?.[locale] || null,
                interviewQa: entry.interviewQa?.[locale] || [],
                // İlk sekme: canonical HUB'a gider (aynı sorguyu hedefliyorlar,
                // ikisi birden indekslenirse birbirini yerler). Canonical tek
                // başına birleştirme sinyalidir; üstüne noindex EKLENMEZ —
                // ikisi birlikte çelişkili sinyal olur.
                canonicalPath: entry.isHubDuplicate ? hubPath : undefined,
                // İnce bölümler indekslenmez (mülakat sekmeleri okuma modunda açık).
                noindex: !entry.indexable && !entry.isHubDuplicate,
            }

            const html = replaceMeta(template, seo, locale)
            const urlPath = localizedPath(entry.path, locale)
            const routeDir = join(distDir, urlPath.replace(/^\//, ''))
            await mkdir(routeDir, { recursive: true })
            await writeFile(join(routeDir, 'index.html'), html)
            sectionsWritten += 1
            if (entry.indexable && locale === 'tr') sectionsIndexable += 1
        }
    }
}

console.log(`Generated ${sectionsWritten} section shells (${sectionsIndexable} indexable sections x ${LOCALES.length} locales).`)

// ─── Algoritma pratiği soru shell'leri ───────────────────────────────────────
const PRACTICE_TEXT = {
    tr: { siblings: 'Diğer algoritma soruları', hub: 'Algoritma Pratiği', input: 'Input', output: 'Output' },
    en: { siblings: 'Other algorithm problems', hub: 'Algorithm Practice', input: 'Input', output: 'Output' },
}

for (const { id, title } of PRACTICE_CATALOG) {
    const { default: problem } = await import(`../src/data/algorithmPractice/problems/${id}.js`)
    const path = `${PRACTICE_PATH}/${id}`
    for (const locale of LOCALES) {
        const ui = PRACTICE_TEXT[locale]
        const plain = (value) => value[locale].replace(/[`*]/g, '')
        const examples = problem.tests.filter((test) => test.visible).map((test) => (
            `${ui.input}: ${formatInput(problem, test.args)} | ${ui.output}: ${formatValue(test.expected)}`
        ))
        const html = replaceMeta(template, {
            path,
            title: practiceTitle(title, locale),
            description: problem.summary[locale],
            isSection: true,
            hubPath: PRACTICE_PATH,
            hubLabel: ui.hub,
            sectionLabel: title,
            prose: [...plain(problem.statement).split('\n\n'), ...examples, plain(problem.qaContext)],
            siblings: practiceLinks.filter((item) => item.path !== path),
            siblingsHeading: ui.siblings,
            updatedIso: lastModFor('/advanced-algorithms'),
            interviewQa: [],
            noindex: Boolean(practiceEntry.noindex),
        }, locale)
        const routeDir = join(distDir, localizedPath(path, locale).replace(/^\//, ''))
        await mkdir(routeDir, { recursive: true })
        await writeFile(join(routeDir, 'index.html'), html)
    }
}

console.log(`Generated ${PRACTICE_CATALOG.length * LOCALES.length} algorithm practice shells (${practiceEntry.noindex ? 'noindex' : 'indexable'}).`)
