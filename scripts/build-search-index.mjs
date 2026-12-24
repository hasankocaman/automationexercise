import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { ROUTE_SEO } from '../src/utils/seo.js'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { DATA_MODULES, contentForLocale, loadDataModule } from './lib/topicDataModules.mjs'

// ─────────────────────────────────────────────────────────────────────────────
// Ana sayfa araması için build-time arama dizini (TR + EN).
//
// NEDEN VAR: Arama dizini eskiden çalışma zamanında kuruluyordu —
// src/utils/searchIndex.js 28 ders veri dosyasını STATİK import ediyordu ve
// tek kullanıcısı ana sayfa olduğu için ana sayfayı açan HER ziyaretçi, aramaya
// hiç dokunmasa bile ~12 MB JavaScript indirip derliyordu. Ölçüm (mobil
// emülasyon, CPU 4x, yavaş 4G, ilk ziyaret): ana sayfanın kullanılabilir hâle
// gelmesi 7,3 sn, ana iş parçacığı bloklanma süresi 1,4 sn. Arama dizini artık
// burada, build sırasında üretilir; ana sayfa onu YALNIZCA arama açıldığında
// indirir (src/utils/searchIndex.js → loadSearchIndex).
//
// Çıktı: public/search-index/<tr|en>.json — TÜREVDİR, depoya girmez
// (.gitignore). Her build'de ve `npm run dev` öncesinde yeniden üretilir;
// içerik değiştirip dev modunda aramayı güncellemek için:
//   npm run search:index
//
// Kapsam: scripts/lib/topicDataModules.mjs'teki ders sayfaları (tek kaynak —
// yeni bir ders sayfası oraya eklendiği anda aranabilir olur). Arama motoruna
// kapalı (noindex) ve dinamik route'lar dizine girmez: admin'e açık /backend
// gibi bir sayfanın içeriği ana sayfadaki herkese açık aramada görünmemeli.
//
// Mülakat soruları (interview-questions) BİLEREK dizine girmez: ders
// sayfasında %60 quiz barajının arkasında kilitlidirler ve arama sonucundaki
// önizleme metni o kilidi delmiş olurdu. Statik SEO kabukları da aynı bloğu
// aynı gerekçeyle atlar. Sekmenin kendisi yine bulunur (başlığıyla).
// ─────────────────────────────────────────────────────────────────────────────

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = join(__dirname, '..', 'public', 'search-index')
const LOCALES = ['tr', 'en']
const SKIPPED_BLOCK_TYPES = new Set(['interview-questions'])

// Bir dilin dizini bu boyutu aşarsa build kırılır. Ölçüm (2026-12-23): TR
// ~3,1 MB (gzip ~930 KB), EN ~2,8 MB. Dizinin büyük kısmı gerçek düzyazıdır;
// kodu tekil tanımlayıcılara indirmek yalnızca ~%10 kazandırıp önizlemeyi
// bozduğu için yapılmadı. Bütçe kaçağı yakalamak içindir (bir veri dosyasına
// gömülen base64 görsel, dizine yanlışlıkla giren dev bir blok tipi);
// aşılıyorsa çözüm bütçeyi büyütmek değil, dizine neyin girdiğine bakmaktır.
const MAX_RAW_BYTES = 4_000_000

/** Düz string'i olduğu gibi, `{tr,en}` objesini dile göre, diziyi birleştirerek döndürür. */
function str(value, language) {
    if (!value) return ''
    if (typeof value === 'string') return value
    if (Array.isArray(value)) return value.map((item) => str(item, language)).join(' ')
    if (typeof value === 'object' && typeof value[language] === 'string') return value[language]
    return ''
}

/**
 * Düzyazı alanları için: markdown vurgu işaretlerini temizler ki sonuç
 * önizlemesinde `**kalın**` gibi ham işaretler görünmesin. Kod alanlarına
 * UYGULANMAZ — `**kwargs` ya da template literal gibi gerçek sözdizimini bozar.
 * `__` bilerek dokunulmaz: düzyazıda geçen `__init__` gibi adları yok ederdi.
 */
function prose(value, language) {
    return str(value, language)
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/`([^`\n]+)`/g, '$1')
        .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
}

function blockText(block, language) {
    if (!block || SKIPPED_BLOCK_TYPES.has(block.type)) return ''
    const parts = [
        prose(block.text, language),
        prose(block.content, language),
        prose(block.title, language),
        prose(block.description, language),
        prose(block.label, language),
        prose(block.heading, language),
        prose(block.note, language),
        prose(block.subtitle, language),
        // Kod alanları: düz string de olabilir, TR yorumlu `{tr,en}` objesi de.
        str(block.code, language),
        str(block.initialCode, language),
        str(block.java, language),
        str(block.tree, language),
    ]
    if (Array.isArray(block.questions)) {
        // quiz soruları (cevap anahtarı değil, soru metni)
        block.questions.forEach((q) => {
            parts.push(prose(q.q, language), prose(q.question, language))
        })
    }
    if (Array.isArray(block.terms)) {
        block.terms.forEach((term) => parts.push(prose(term.term, language), prose(term.definition, language)))
    }
    if (Array.isArray(block.headers)) parts.push(block.headers.map((h) => prose(h, language)).join(' '))
    if (Array.isArray(block.rows)) {
        block.rows.forEach((row) => {
            if (Array.isArray(row)) row.forEach((cell) => parts.push(prose(cell, language)))
            else parts.push(prose(row, language))
        })
    }
    if (Array.isArray(block.items)) {
        block.items.forEach((item) => {
            if (typeof item === 'string') { parts.push(item); return }
            parts.push(
                prose(item?.title, language),
                prose(item?.content, language),
                prose(item?.label, language),
                prose(item?.description, language),
                prose(item?.text, language),
                str(item?.code, language),
            )
        })
    }
    if (Array.isArray(block.sides)) {
        block.sides.forEach((side) => parts.push(prose(side?.label, language), prose(side?.note, language), str(side?.code, language)))
    }
    if (Array.isArray(block.errors)) {
        block.errors.forEach((err) => {
            parts.push(
                prose(err?.title, language),
                prose(err?.message, language),
                prose(err?.cause, language),
                prose(err?.solution, language),
                str(err?.fullMessage, language),
            )
        })
    }
    if (Array.isArray(block.steps)) {
        block.steps.forEach((step) => {
            parts.push(
                prose(step?.title || step?.label || step, language),
                // step-animation adımlarının açıklaması `detail` alanındadır.
                prose(step?.content || step?.description || step?.detail, language),
            )
        })
    }
    return parts.filter(Boolean).join(' ')
}

function sectionText(section, language) {
    const parts = [
        prose(section.title, language),
        prose(section.shortTitle, language),
        prose(section.analogy, language),
        prose(section.why, language),
        prose(section.game?.title, language),
        prose(section.game?.prompt, language),
        prose(section.game?.success, language),
    ]
    if (Array.isArray(section.game?.items)) {
        section.game.items.forEach((item) => parts.push(prose(item?.text || item?.label, language)))
    }
    if (Array.isArray(section.game?.options)) {
        section.game.options.forEach((option) => parts.push(prose(option?.label, language), prose(option?.output, language)))
    }
    if (Array.isArray(section.blocks)) {
        section.blocks.forEach((block) => parts.push(blockText(block, language)))
    }
    // Kod girintileri ve satır sonları önizlemede zaten tek boşluğa çöker
    // (sonuç satırı düz bir paragraftır); dosyada taşımanın anlamı yok.
    return parts.join(' ').replace(/\s+/g, ' ').trim()
}

/** Sekmenin adres çubuğundaki path'i — runtime'daki pathForSection ile aynı kural. */
function pathForSection(routePath, index) {
    if (index <= 0) return routePath
    const slug = SECTION_SLUGS[routePath]?.[index]?.slug
    return slug ? `${routePath}/${slug}` : routePath
}

function isSearchable(routePath) {
    const seo = ROUTE_SEO.find((item) => item.path === routePath)
    return Boolean(seo) && !seo.noindex && !seo.dynamic
}

const startedAt = Date.now()
const problems = []
const entriesByLocale = Object.fromEntries(LOCALES.map((locale) => [locale, []]))
let routeCount = 0

for (const routePath of Object.keys(DATA_MODULES)) {
    if (!isSearchable(routePath)) continue
    const loaded = await loadDataModule(routePath)
    if (!loaded?.data) continue
    routeCount += 1

    for (const locale of LOCALES) {
        const content = contentForLocale(loaded.data, locale)
        const sections = Array.isArray(content) ? content : (content?.sections || content?.lessons)
        if (!Array.isArray(sections) || sections.length === 0) {
            problems.push(`${routePath} (${locale}): bölüm listesi bulunamadı`)
            continue
        }
        const tabs = Array.isArray(content?.tabs) ? content.tabs : []
        sections.forEach((section, tabIndex) => {
            const tabName = str(tabs[tabIndex], locale) || str(section?.title, locale) || `Tab ${tabIndex + 1}`
            const text = sectionText(section ?? {}, locale)
            if (!text) problems.push(`${routePath} (${locale}) #${tabIndex}: aranabilir metin çıkmadı`)
            entriesByLocale[locale].push({
                route: routePath,
                path: pathForSection(routePath, tabIndex),
                tabIndex,
                tabName,
                text,
            })
        })
    }
}

if (routeCount === 0) problems.push('hiçbir ders sayfası dizine girmedi — veri modülleri yüklenemiyor olabilir')

await mkdir(OUT_DIR, { recursive: true })
for (const locale of LOCALES) {
    const json = JSON.stringify({ version: 1, locale, entries: entriesByLocale[locale] })
    const rawBytes = Buffer.byteLength(json)
    if (rawBytes > MAX_RAW_BYTES) {
        problems.push(`${locale}.json ${Math.round(rawBytes / 1024)} KB — bütçe ${Math.round(MAX_RAW_BYTES / 1024)} KB`)
    }
    await writeFile(join(OUT_DIR, `${locale}.json`), json)
    const gzBytes = gzipSync(json).length
    console.log(
        `search-index: ${locale}.json — ${entriesByLocale[locale].length} sekme, `
        + `${Math.round(rawBytes / 1024)} KB (gzip ${Math.round(gzBytes / 1024)} KB)`,
    )
}

if (problems.length > 0) {
    console.error(`\n❌ Arama dizini üretilemedi (${problems.length} sorun):`)
    for (const problem of problems) console.error(`  - ${problem}`)
    process.exit(1)
}

console.log(`search-index: ${routeCount} ders sayfası, ${Date.now() - startedAt} ms`)
