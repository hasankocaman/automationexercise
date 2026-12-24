// Sekme (bölüm) metadata TÜRETİMİ — saf fonksiyonlar, Node API'si kullanmaz.
//
// Neden `src/utils` altında: bu türetme İKİ yerde birden çalışır.
//   1. Build zamanı — statik shell ve sitemap üretimi (scripts/lib/sectionSeo.mjs)
//   2. Çalışma zamanı — bir sekme URL'i açıldığında sayfanın gerçek
//      <title>/description'ı (SeoMeta + TopicPage)
// İkisi ayrı yazılsaydı, Google'ın ham HTML'de gördüğü başlıkla JavaScript
// çalıştıktan sonra gördüğü başlık ayrışırdı — indeksleme bunu kararsızlık
// sayar. Tek kaynak olduğu için ayrışamaz.

const TURKISH_MAP = {
    ı: 'i', İ: 'i', ğ: 'g', Ğ: 'g', ş: 's', Ş: 's',
    ç: 'c', Ç: 'c', ö: 'o', Ö: 'o', ü: 'u', Ü: 'u',
}

const TAIL_STOPWORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'of', 'to', 'for', 'in', 'on', 'with',
    'is', 'are', 'it', 'its', 'do', 'does', 'how', 'why', 'what', 'when',
    've', 'ile', 'bir', 'da', 'de',
])

/**
 * Bölüm başlığından URL slug'ı üretir.
 * Emoji ve Türkçe karakterler temizlenir; başlıkta " — " varsa yalnızca ilk
 * parça kullanılır ("Wait Strategies — Handling Timing Issues" →
 * "wait-strategies"), çünkü kısa slug hem okunur hem paylaşılabilir kalır.
 */
export function slugifySectionTitle(title, { full = false } = {}) {
    const raw = String(title || '')
    const head = full ? raw : raw.split(/\s[—–-]\s/)[0]
    const source = head.trim().length >= 3 ? head : raw

    const ascii = [...source].map((ch) => TURKISH_MAP[ch] ?? ch).join('')
    const slug = ascii
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

    // 6 kelime / 48 karakter üstünü kelime sınırında kes.
    const words = slug.split('-').filter(Boolean).slice(0, 6)
    let out = words.join('-')
    while (out.length > 48 && words.length > 1) {
        words.pop()
        out = words.join('-')
    }

    // Kırpma sonrası sonda kalan bağlaç/yardımcı fiil at
    // ("what-is-selenium-how-does-it" → "what-is-selenium"). SADECE sondan:
    // baştaki "what"/"nedir" sorgunun kendisidir, korunur.
    while (words.length > 2 && TAIL_STOPWORDS.has(words[words.length - 1])) {
        words.pop()
    }
    return words.join('-')
}

/** `{tr, en}` objesi ya da düz string → istenen dildeki metin. */
export function textValue(value, locale) {
    if (!value) return ''
    if (typeof value === 'string') return value
    if (typeof value === 'object' && !Array.isArray(value)) {
        const other = locale === 'tr' ? 'en' : 'tr'
        if (typeof value[locale] === 'string') return value[locale]
        if (typeof value[other] === 'string') return value[other]
    }
    return ''
}

// Gövde metnine GİRECEK alanlar. Allowlist bilinçli: bir veri dosyasına yeni
// bir alan eklendiğinde otomatik olarak SEO metnine sızmasın (kod, çözüm,
// cevap anahtarı gibi alanlar kazara yayına çıkmasın) diye.
const PROSE_KEYS = new Set([
    'content', 'text', 'title', 'description', 'intro', 'subtitle', 'summary',
    'label', 'detail', 'explanation', 'caption', 'tip', 'why', 'analogy',
    'note', 'term', 'definition', 'meaning', 'scenario', 'goal', 'cause',
    'fix', 'when', 'headline', 'body', 'question', 'prompt',
])

// Hiç inilmeyen alanlar: kod, görsel kaynak, cevap anahtarı, teknik kimlikler.
const SKIP_KEYS = new Set([
    'code', 'starterCode', 'solutionCode', 'codeWrong', 'codeFixed', 'svg',
    'java', 'python', 'typescript', 'javascript', 'sql', 'html', 'css',
    'command', 'output', 'keywords', 'highlights', 'id', 'type', 'icon',
    'emoji', 'color', 'gradient', 'className', 'image', 'src', 'href',
    'correct', 'answerIndex', 'solution', 'relatedTopicId', 'topicId',
])

function cleanProse(value) {
    return String(value)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
}

function collectProse(node, locale, out, depth = 0) {
    if (!node || depth > 6 || out.length >= 40) return

    if (Array.isArray(node)) {
        for (const item of node) collectProse(item, locale, out, depth + 1)
        return
    }

    if (typeof node !== 'object') return

    for (const [key, value] of Object.entries(node)) {
        if (SKIP_KEYS.has(key)) continue

        if (typeof value === 'string') {
            if (!PROSE_KEYS.has(key)) continue
            const cleaned = cleanProse(value)
            if (cleaned.length >= 20) out.push(cleaned)
            continue
        }

        if (value && typeof value === 'object') {
            const localized = textValue(value, locale)
            // `{tr, en}` çifti: dil seçilir, içine inilmez.
            if (localized && PROSE_KEYS.has(key) && !Array.isArray(value)) {
                const cleaned = cleanProse(localized)
                if (cleaned.length >= 20) out.push(cleaned)
                continue
            }
            collectProse(value, locale, out, depth + 1)
        }
    }
}

/** Bir bölümün crawl edilebilir düz metin parçaları (kod ve cevap anahtarı hariç). */
export function sectionProse(section, locale) {
    const out = []
    collectProse(section?.blocks ?? [], locale, out)
    // Tekrarları at (aynı metin birden çok blokta geçebilir).
    return [...new Set(out)]
}

export function wordCount(parts) {
    return parts.join(' ').split(/\s+/).filter(Boolean).length
}

/** Başlıktaki baştaki emoji/simge süslerini atar. */
export function stripLeadingEmoji(title) {
    return String(title || '')
        .replace(/^[^\p{L}\p{N}]+/u, '')
        .trim()
}

export function truncateAtWord(value, max) {
    const text = String(value || '').trim()
    if (text.length <= max) return text
    const cut = text.slice(0, max)
    const lastSpace = cut.lastIndexOf(' ')
    return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-—–]+$/, '')
}

/**
 * Kırpılmış bir başlığın sonunda kalan artıkları temizler: noktalama, ayraç,
 * kapanmamış parantez, tek başına kalmış bağlaç. Ölçülen gerçek bozulmalar:
 * "Error Handling Middleware: (err, req" ve "Framework Architecture (SOLID".
 */
function trimDangling(value) {
    let out = String(value || '').trim()
    for (let i = 0; i < 4; i += 1) {
        const before = out
        out = out.replace(/[\s,;:.\-—–·/&+]+$/u, '')
        const opens = (out.match(/\(/g) || []).length
        const closes = (out.match(/\)/g) || []).length
        if (opens > closes) out = out.slice(0, out.lastIndexOf('(')).trimEnd()
        out = out.replace(/\s+(ve|ile|veya|için|and|or|with|for|the|a|an|of|to)$/iu, '')
        if (out === before) break
    }
    return out
}

const TITLE_SEPARATORS = [' — ', ' – ', ': ', ' (', ' · ', ', ', ' - ']

/**
 * Başlık/etiket kırpma. Önce DOĞAL bir ayraçta keser ("Playwright — Modern
 * Tarayıcı Otomasyonu" → "Playwright"); yoksa kelime sınırında. Böylece
 * başlık hiçbir zaman parantezin ya da bir ifadenin ortasında bitmez.
 */
export function truncateTitle(value, max) {
    const text = String(value || '').replace(/\s+/g, ' ').trim()
    if (text.length <= max) return text
    const window = text.slice(0, max + 1)
    let cut = -1
    for (const separator of TITLE_SEPARATORS) {
        const at = window.lastIndexOf(separator)
        if (at >= max * 0.4 && at > cut) cut = at
    }
    const out = trimDangling(cut !== -1 ? text.slice(0, cut) : truncateAtWord(text, max))
    return out || truncateAtWord(text, max)
}

// Açıklamada markdown işareti görünmesin: veri dosyalarında `**vurgu**` ve
// `kod` yazımı yaygın; arama sonucunda ham yıldız ve ters tırnak olarak çıkıyordu.
function cleanForDescription(value) {
    return String(value || '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
        .replace(/(^|\s)#{1,6}\s+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim()
}

const SENTENCE_END = /[.!?…]["'’”)»]?$/u

/**
 * Metni cümlelere böler. Nokta yalnızca ardından boşluk VE büyük harf/rakam
 * geliyorsa cümle sonu sayılır ("Selenium 4.x", "e.g. the" bölünmez).
 * Lookbehind KULLANILMAZ: bu dosya tarayıcıda da çalışır ve eski Safari
 * lookbehind içeren bir modülü hiç yükleyemez.
 */
function splitSentences(text) {
    const out = []
    const boundary = /[.!?…]+["'’”)»]*\s+/gu
    let start = 0
    let match
    while ((match = boundary.exec(text)) !== null) {
        const end = match.index + match[0].length
        if (/[\p{Lu}\d"'“(]/u.test(text.charAt(end))) {
            out.push(text.slice(start, end).trim())
            start = end
        }
    }
    const rest = text.slice(start).trim()
    if (rest) out.push(rest)
    return out
}

const DESCRIPTION_MAX = 178

/**
 * Açıklamayı üst sınıra sığdırır: önce bütün cümlelerle; tek bir cümle bile
 * sığmıyorsa kelime sınırında keser ve kesildiğini "…" ile belli eder.
 * Ölçüm (2026-12-23): eski kural indekslenen 734 açıklamanın 569'unu cümle
 * ortasında, hiçbir işaret olmadan bitiriyordu.
 */
export function clampDescription(value, max = DESCRIPTION_MAX) {
    const text = String(value || '').trim()
    if (text.length <= max) return text
    let out = ''
    for (const sentence of splitSentences(text)) {
        const next = out ? `${out} ${sentence}` : sentence
        if (next.length > max) break
        out = next
    }
    if (out.length >= 95 && SENTENCE_END.test(out)) return out

    // Tek cümle bile sığmıyor: kelime yerine bir CÜMLECİK sınırında kes ki
    // kalan parça kendi başına okunabilsin ("…çağrısına benzer…", değil
    // "…beklediğini sen…"). Güçlü ayraçlar önce denenir; parantez içindeki
    // virgül sınır sayılmaz ("get(timeout, SECONDS)" ortadan bölünmez).
    const window = text.slice(0, max - 1)
    const balanced = (head) => (head.match(/\(/g) || []).length === (head.match(/\)/g) || []).length
    for (const group of [[' — ', ' – ', '; '], [': ', ', ']]) {
        let cut = -1
        for (const separator of group) {
            let at = window.lastIndexOf(separator)
            while (at >= 100 && !balanced(window.slice(0, at))) at = window.lastIndexOf(separator, at - 1)
            if (at >= 100 && at > cut) cut = at
        }
        if (cut !== -1) return `${trimDangling(window.slice(0, cut))}…`
    }
    return `${trimDangling(truncateAtWord(text, max - 1))}…`
}

const DESCRIPTION_TAIL = {
    tr: 'Örnekler, alıştırmalar ve gerçek QA senaryolarıyla adım adım anlatım.',
    en: 'Step-by-step explanation with examples, exercises and real QA scenarios.',
}

/**
 * Sekme için title/description türetir.
 * ELLE yazılmaz: 400+ bölüm için metadata'yı elle girmek hem sürdürülemez hem
 * de içerik değiştiğinde sessizce eskir. Kurallar (uzunluk, tekillik,
 * canonical) `check-dist-seo.mjs` tarafından doğrulanır.
 */
export function deriveSectionSeo({ sectionTitle, pageLabel, prose = [], locale, manual = null }) {
    const cleanPage = truncateTitle(stripLeadingEmoji(pageLabel), 24)
    const pageKeyword = (cleanPage.split(/\s+/)[0] || '').toLowerCase()

    // ── title ────────────────────────────────────────────────────────────────
    // Hedef ≤ 62 karakter: Google bunun üstünü SERP'te kırpar ve kırpılan
    // başlık tıklanma oranını düşürür. Bölüm başlığı zaten sayfanın adını
    // içeriyorsa ("Selenium Nedir?") sayfa etiketi TEKRAR EDİLMEZ.
    const suffix = ' | LearnQA.dev'
    let section = truncateTitle(stripLeadingEmoji(sectionTitle), 46) || cleanPage
    const repeatsPage = pageKeyword.length > 2 && section.toLowerCase().includes(pageKeyword)

    // Bölüm başlığı kendi içinde " — " kullanabiliyor; sayfa etiketi aynı
    // işaretle eklenirse başlık iki tireli, okunması zor bir dizeye dönüşür.
    // Sayfa etiketi bu yüzden " · " ile ayrılır.
    const shortPage = cleanPage.split(/\s+/)[0]
    const build = (sec, page) => (repeatsPage ? `${sec}${suffix}` : `${sec} · ${page}${suffix}`)

    let title = build(section, cleanPage)
    if (title.length > 62) title = build(section, shortPage)
    while (title.length > 62 && section.length > 24) {
        section = truncateTitle(section, section.length - 6)
        title = build(section, shortPage)
    }

    // ── description ──────────────────────────────────────────────────────────
    // Bölüm başlığıyla AÇILIR: aranan terim description'ın başında geçsin
    // (SERP'te kalın yazılır, sorguyla eşleşme sinyali güçlenir). Gövde BÜTÜN
    // cümlelerden kurulur ve en az ~120 karaktere ulaşınca durur.
    const lead = truncateTitle(stripLeadingEmoji(sectionTitle), 40)
    const joiner = /[.!?:]$/.test(lead) ? ' ' : ': '
    const sentences = []
    for (const part of prose) {
        const cleaned = cleanForDescription(part)
        // Noktalamasız kısa parçalar başlık/etikettir ("Adım 1: Python 3
        // İndirme"); ardından gelen cümleyle noktasız birleşip okunmaz bir
        // dizi oluşturuyorlardı.
        if (!SENTENCE_END.test(cleaned) && cleaned.length < 60) continue
        sentences.push(...splitSentences(cleaned))
        if (sentences.length >= 6) break
    }

    // Tam cümleyi korumak için üç kurgu sırayla denenir: tam bölüm başlığı +
    // cümle, başlığın " — " öncesi kısmı + cümle, cümle tek başına (bölüm adı
    // zaten <title>'da). Hiçbiri sığmazsa kesilir ve "…" ile belli edilir.
    const fill = (prefix) => {
        let out = ''
        for (const sentence of sentences) {
            const candidate = out ? `${out} ${sentence}` : `${prefix}${sentence}`
            if (candidate.length > DESCRIPTION_MAX) break
            out = candidate
            if (out.length >= 120) break
        }
        return out
    }
    const leadHead = trimDangling(lead.split(/\s[—–]\s/)[0])
    const prefixes = [`${lead}${joiner}`]
    if (leadHead && leadHead !== lead) prefixes.push(`${leadHead}${/[.!?:]$/.test(leadHead) ? ' ' : ': '}`)
    prefixes.push('')

    let description = ''
    for (const prefix of prefixes) {
        const candidate = fill(prefix)
        if (candidate.length >= 80) {
            description = candidate
            break
        }
    }
    if (!description) {
        description = sentences.length ? `${lead}${joiner}${sentences.join(' ')}` : lead
        if (description.length < 80) {
            const separator = SENTENCE_END.test(description) ? ' ' : '. '
            description = `${description}${separator}${DESCRIPTION_TAIL[locale] || DESCRIPTION_TAIL.en}`
        }
    }
    description = clampDescription(description)
    // Noktalamasız uzun bir parçayla biten açıklama da düz bir cümle gibi bitsin.
    if (!SENTENCE_END.test(description)) description = `${trimDangling(description)}.`

    // Bölüm verisindeki isteğe bağlı `seo: { title: {tr,en}, description: {tr,en} }`.
    // Gerekçe: her sekme kural gereği bir benzetmeyle açılır; türetilen açıklama
    // da o yüzden arama sonucunda "Banyonu yeniletiyorsun…" diye başlıyordu.
    // Bir arama sorgusunu hedefleyen sekmede tanımla başlayan metin elle yazılır.
    // Uzunluk kuralları türetilmiş metinle AYNIDIR (check-dist-seo doğrular).
    const manualTitle = textValue(manual?.title, locale)
    if (manualTitle) title = `${truncateTitle(manualTitle, 62 - suffix.length)}${suffix}`
    const manualDescription = textValue(manual?.description, locale)
    if (manualDescription) description = clampDescription(manualDescription)

    return { title, description }
}
