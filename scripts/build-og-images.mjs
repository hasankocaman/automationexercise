#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Paylaşım önizleme görselleri (og:image) — public/og/<sayfa>-<dil>.png
//
// Bir link LinkedIn, X, WhatsApp ya da Slack'te paylaşıldığında görünen
// 1200×630 kartı üretir. Kart metni src/data/socialCardsData.js'tedir; bu
// script onu doğrular, dizer ve görsele basar.
//
// NEDEN yazı tipi depoda duruyor: metni sistemdeki yazı tipiyle basmak, aynı
// kartın geliştiricinin makinesinde ve CI'da FARKLI çıkması demektir (satır
// kırılımı değişir, sığan başlık orada taşar). scripts/assets/fonts/ altındaki
// dosyalar her ortamda aynı sonucu verir.
//
// NEDEN çıktı depoya girmiyor: görseller TÜREVDİR. Depoya girseydi kart metni
// değişip görsel unutulduğunda site eski metni paylaşırdı. Her build yeniden
// üretir; girdisi değişmeyen kart önbellekten atlanır.
//
// Kullanım:
//   node scripts/build-og-images.mjs            üret (değişmeyeni atla)
//   node scripts/build-og-images.mjs --check    yalnızca doğrula, dosya yazma
//   node scripts/build-og-images.mjs --force    önbelleği yok say
//   node scripts/build-og-images.mjs --sheet    tüm kartları tek sayfada göster
//   node scripts/build-og-images.mjs --explain  satır kırılımını yazdır (görsel üretmez)
//   node scripts/build-og-images.mjs --explain --only=jmeter,sql
//   node scripts/build-og-images.mjs --sheet --only=home,jmeter,sql
//                                               yalnızca o sayfaların kartlarını göster
// ─────────────────────────────────────────────────────────────────────────────
import { createHash } from 'node:crypto'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import {
    LOCALES, OG_IMAGE_SIZE, localizedPath, ogCardRoutes, ogImagePath, seoFor,
} from '../src/utils/seo.js'
import { PENDING_CARDS, socialCardsData } from '../src/data/socialCardsData.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = join(ROOT, 'public', 'og')
// Önbellek kaydı public/ içinde DURMAZ: orada dursa siteyle birlikte yayınlanırdı.
const MANIFEST_PATH = join(ROOT, 'node_modules', '.cache', 'learnqa', 'og-manifest.json')
const SHEET_PATH = join(ROOT, 'social-out', 'og-sheet.png')
const FONT_SANS = join(ROOT, 'scripts', 'assets', 'fonts', 'Inter-Variable.ttf')
const FONT_MONO = join(ROOT, 'scripts', 'assets', 'fonts', 'JetBrainsMono-Variable.ttf')

// Şablonun görünümü değişince artır: önbellekteki TÜM kartlar yeniden üretilir.
const TEMPLATE_VERSION = 7

const { width: W, height: H } = OG_IMAGE_SIZE
const DEFAULT_ACCENT = '#7c3aed'
// Palet (8 bit) PNG dosyayı yarıya indiriyor ama parıltı geçişlerinde halka
// halka bantlanma yapıyordu ve üretimi iki kat yavaşlatıyordu (ölçüldü:
// 96 kart 28 sn → 14 sn). Tam renk: kart başına ~150 KB, bantlanma yok.
const PNG_OPTIONS = { compressionLevel: 9 }

// ─── Yerleşim (piksel) ───────────────────────────────────────────────────────
const LEFT = 72                 // sol sütunun başlangıcı
const TEXT_WIDTH = 640          // başlık ve kancanın dizildiği genişlik
const TEXT_TOP = 168            // başlığın üst kenarı
const TEXT_GAP = 30             // başlığın ALT ÇİZGİSİ (descender payı dahil) ile kanca arası
const TEXT_BOTTOM = 492         // kancanın inebileceği en alt nokta
const HEADLINE_SIZES = [76, 68, 60, 54]   // büyükten küçüğe denenir
const HEADLINE_LEADING = 0.92   // Pango çarpanı: yazı tipinin kendi satır yüksekliğine göre
const HOOK_SIZE = 30
const CHIP_TOP = 520
const CHIP_HEIGHT = 54

// ─── Metin sınırları (ilk süzgeç; asıl sınır pikseldir) ──────────────────────
const LIMITS = { headline: 46, hook: 110, mark: 4 }

const args = new Set(process.argv.slice(2))
const CHECK_ONLY = args.has('--check')
const FORCE = args.has('--force')
const SHEET = args.has('--sheet')
const EXPLAIN = args.has('--explain')
// Kontrol sayfasını daraltır; üretim ve doğrulama HER ZAMAN tüm sayfaları kapsar.
// Sayfa adı eğik çizgisiz de yazılabilir (`jmeter`, ana sayfa için `home`): Git Bash
// eğik çizgiyle başlayan argümanı dosya yoluna çevirip bozuyor.
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice('--only='.length)
    .split(',').map((v) => v.trim()).filter(Boolean)
    .map((v) => (v === 'home' || v === '/' ? '/' : `/${v.replace(/^\/+/, '')}`))

// ─── Metin → şeffaf PNG ──────────────────────────────────────────────────────

function escapeMarkup(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Bir metni gömülü yazı tipiyle dizer. dpi 72'de 1pt = 1px olduğu için `size`
 * doğrudan piksel yüksekliğidir. Dönen `width`/`height` GERÇEK dizilmiş boyuttur
 * — sığma kararı tahminle değil bununla verilir.
 */
async function renderText(text, { size, weight, color, width, mono = false, lineHeight = 1.12, tracking = 0 }) {
    const markup = `<span foreground="${color}" size="${Math.round(size * 1024)}" weight="${weight}"`
        + ` letter_spacing="${Math.round(tracking * 1024)}" line_height="${lineHeight}">${escapeMarkup(text)}</span>`
    const { data, info } = await sharp({
        text: {
            text: markup,
            font: mono ? 'JetBrains Mono' : 'Inter',
            fontfile: mono ? FONT_MONO : FONT_SANS,
            width,
            dpi: 72,
            rgba: true,
            wrap: 'word',
            align: 'left',
        },
    }).png().toBuffer({ resolveWithObject: true })
    return { data, width: info.width, height: info.height }
}

// ─── Zemin (SVG) ─────────────────────────────────────────────────────────────

// Sağdaki motif sitenin film bloğunu yankılar: beam'lerle bağlanan aktörler,
// altyazı çubuğu ve sahne pip'leri. Sayfaya özgü olan yalnızca vurgu rengi ve
// büyük düğümdeki monogramdır (monogram metin olarak sonradan bindirilir).
const MOTIF = {
    panel: { x: 770, y: 96, w: 358, h: 438 },
    nodes: [
        { x: 846, y: 196, color: '#0ea5e9' },
        { x: 1052, y: 244, color: '#f59e0b' },
        { x: 872, y: 322, color: '#10b981' },
    ],
    main: { x: 1016, y: 388, r: 50 },
}

function backgroundSvg({ accent, chipWidth, hasMark }) {
    const { panel, nodes, main } = MOTIF
    const chain = [...nodes, main]
    const beams = chain.slice(0, -1).map((from, i) => {
        const to = chain[i + 1]
        const color = i === chain.length - 2 ? accent : from.color
        return `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="${color}" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.75"/>`
    }).join('')
    const dimNodes = nodes.map((n) => (
        `<circle cx="${n.x}" cy="${n.y}" r="27" fill="#0f0d1a" stroke="${n.color}" stroke-width="3"/>`
        + `<circle cx="${n.x}" cy="${n.y}" r="7" fill="${n.color}" opacity="0.9"/>`
    )).join('')
    const pips = Array.from({ length: 6 }, (_, i) => {
        const fill = i < 4 ? accent : 'rgba(255,255,255,0.14)'
        return `<rect x="${panel.x + 30 + i * 51}" y="${panel.y + 26}" width="42" height="7" rx="3.5" fill="${fill}" opacity="${i === 3 ? 0.6 : 1}"/>`
    }).join('')

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glowA" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#7c3aed" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#7c3aed" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#ffffff" opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="#0d0b14"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <ellipse cx="1010" cy="150" rx="520" ry="420" fill="url(#glowA)"/>
  <ellipse cx="120" cy="640" rx="460" ry="300" fill="url(#glowB)"/>

  <!-- Marka: favicon işareti -->
  <g transform="translate(${LEFT},52) scale(0.8125)">
    <rect width="64" height="64" rx="14" fill="#1a1816" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
    <path d="M16 34c0-10 7-18 17-18 6 0 11 3 14 8l-8 5c-1-3-3-5-6-5-5 0-8 4-8 10s3 10 8 10c3 0 6-2 7-5h-8v-8h18v4c0 11-7 19-17 19-10 0-17-8-17-20z" fill="#7c3aed"/>
    <path d="M14 49h36" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Film bloğu motifi -->
  <rect x="${panel.x}" y="${panel.y}" width="${panel.w}" height="${panel.h}" rx="28" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.11)" stroke-width="1.5"/>
  ${pips}
  ${beams}
  ${dimNodes}
  <circle cx="${main.x}" cy="${main.y}" r="${main.r + 34}" fill="url(#glowC)"/>
  <circle cx="${main.x}" cy="${main.y}" r="${main.r}" fill="#0f0d1a" stroke="${accent}" stroke-width="4"/>
  ${hasMark ? "" : `<circle cx="${main.x}" cy="${main.y}" r="15" fill="${accent}"/>`}
  <rect x="${panel.x + 28}" y="${panel.y + 368}" width="${panel.w - 56}" height="46" rx="10" fill="${accent}" opacity="0.16"/>
  <rect x="${panel.x + 28}" y="${panel.y + 368}" width="5" height="46" rx="2.5" fill="${accent}"/>
  <rect x="${panel.x + 48}" y="${panel.y + 382}" width="190" height="7" rx="3.5" fill="#ffffff" opacity="0.45"/>
  <rect x="${panel.x + 48}" y="${panel.y + 397}" width="120" height="7" rx="3.5" fill="#ffffff" opacity="0.22"/>

  <!-- Adres çipi -->
  <rect x="${LEFT}" y="${CHIP_TOP}" width="${chipWidth}" height="${CHIP_HEIGHT}" rx="${CHIP_HEIGHT / 2}" fill="rgba(255,255,255,0.05)" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5"/>
  <circle cx="${LEFT + 27}" cy="${CHIP_TOP + CHIP_HEIGHT / 2}" r="6" fill="${accent}"/>
</svg>`
}

// ─── Kart dizimi ─────────────────────────────────────────────────────────────

// Satır aralığı, büyük harf yüksekliği ve descender derinliği yazı tipinden
// ÖLÇÜLÜR. İlk sürüm bunları "satır aralığı = boyut × line_height" diye
// varsaymıştı; Pango'da line_height yazı tipinin KENDİ satır yüksekliğini
// çarpar (boyutu değil), sonuç ~%30 sapıyordu ve iki satırlık başlık dört
// satır sayılıp sığan kart "sığmıyor" diye reddediliyordu.
const metricsCache = new Map()
async function headlineMetrics(style) {
    if (!metricsCache.has(style.size)) {
        const one = await renderText('H', style)
        const two = await renderText(['H', 'H'].join(String.fromCharCode(10)), style)
        const deep = await renderText('Hg', style)
        metricsCache.set(style.size, { cap: one.height, pitch: two.height - one.height, descender: deep.height - one.height })
    }
    return metricsCache.get(style.size)
}

/**
 * Kartı dizer. Başlık için büyükten küçüğe boyut dener ve başlık + kancanın
 * birlikte alana sığdığı İLK boyutu seçer. Hiçbiri sığmıyorsa `null` döner —
 * çağıran taraf bunu ya hataya (yazılmış kart) ya da kırpmaya (yedek kart)
 * çevirir.
 */
async function layoutCard(card) {
    const hook = await renderText(card.hook, {
        size: HOOK_SIZE, weight: 400, color: '#cbd5e1', width: TEXT_WIDTH, lineHeight: 1.14,
    })
    for (const size of HEADLINE_SIZES) {
        const style = { size, weight: 800, color: '#ffffff', width: TEXT_WIDTH, lineHeight: HEADLINE_LEADING, tracking: -size * 0.018 }
        const headline = await renderText(card.headline, style)
        // Dizilen görsel MÜREKKEBE göre kırpılır: son satırda "g/y/ğ" varsa görsel
        // uzar, yoksa uzamaz. Kancayı görselin altına hizalamak, aynı şablonda
        // başlık-kanca arasını karttan karta 15 px oynatıyordu ("own test data"
        // sıkışık, "kendin doğrula" ferah). Bu yüzden konum mürekkepten değil
        // satır sayısından türetilen TABAN ÇİZGİSİNDEN hesaplanır.
        const m = await headlineMetrics(style)
        const lines = Math.floor((headline.height - m.cap) / m.pitch + 0.6) + 1
        const baseline = (lines - 1) * m.pitch + m.cap
        const hookTop = Math.round(TEXT_TOP + baseline + m.descender + TEXT_GAP)
        if (hookTop + hook.height <= TEXT_BOTTOM) return { headline, hook, size, hookTop }
    }
    return null
}

async function composeCard(card, layout) {
    const accent = card.accent || DEFAULT_ACCENT
    const { headline, hook } = layout

    const brand = await renderText('LearnQA.dev', { size: 27, weight: 700, color: '#ffffff', width: 400, tracking: -0.3 })
    const url = await renderText(card.urlLabel, { size: 23, weight: 500, color: '#e2e8f0', width: 900, mono: true })
    const chipWidth = Math.min(url.width + 72, TEXT_WIDTH)

    const layers = [
        { input: brand.data, left: LEFT + 66, top: Math.round(52 + (52 - brand.height) / 2) },
        { input: headline.data, left: LEFT, top: TEXT_TOP },
        { input: hook.data, left: LEFT, top: layout.hookTop },
        { input: url.data, left: LEFT + 46, top: Math.round(CHIP_TOP + (CHIP_HEIGHT - url.height) / 2) },
    ]

    if (card.mark) {
        const { main } = MOTIF
        // Monogram düğümün içine sığacak en büyük boyutta basılır.
        const size = card.mark.length <= 2 ? 40 : card.mark.length === 3 ? 31 : 25
        const mark = await renderText(card.mark, { size, weight: 800, color: '#ffffff', width: 200, tracking: -0.5 })
        layers.push({
            input: mark.data,
            left: Math.round(main.x - mark.width / 2),
            top: Math.round(main.y - mark.height / 2),
        })
    }

    return sharp(Buffer.from(backgroundSvg({ accent, chipWidth, hasMark: Boolean(card.mark) })))
        .composite(layers)
        .png(PNG_OPTIONS)
        .toBuffer()
}

// ─── Kart verisi: doğrulama + yedek ──────────────────────────────────────────

const PICTOGRAPH = /\p{Extended_Pictographic}/u
const HEX = /^#[0-9a-fA-F]{6}$/

function urlLabelFor(routePath, locale) {
    const path = localizedPath(routePath, locale)
    return `learnqa.dev${path === '/' ? '' : path}`
}

/** Yazılmış kartların biçim/sınır denetimi. Piksel sığması ayrıca ölçülür. */
function validateCards(routes) {
    const errors = []
    const cards = socialCardsData.cards
    const routePaths = new Set(routes.map((r) => r.path))
    const pending = new Set(PENDING_CARDS)

    if (pending.size !== PENDING_CARDS.length) errors.push('PENDING_CARDS içinde yinelenen satır var.')

    for (const path of Object.keys(cards)) {
        if (!routePaths.has(path)) errors.push(`Kart var ama böyle bir indekslenen sayfa yok: ${path}`)
        if (pending.has(path)) errors.push(`Ölü kayıt: ${path} kartı yazılmış ama hâlâ PENDING_CARDS listesinde. Listeden sil.`)
    }
    for (const path of pending) {
        if (!routePaths.has(path)) errors.push(`PENDING_CARDS içinde indekslenmeyen/var olmayan sayfa: ${path}`)
    }
    for (const path of routePaths) {
        if (!cards[path] && !pending.has(path)) {
            errors.push(`Kartsız sayfa: ${path}. src/data/socialCardsData.js'e kart yaz ya da PENDING_CARDS'a ekle.`)
        }
    }

    for (const [path, card] of Object.entries(cards)) {
        if (card.accent && !HEX.test(card.accent)) errors.push(`${path}: accent #rrggbb biçiminde olmalı (${card.accent}).`)
        if (card.mark != null) {
            if (typeof card.mark !== 'string' || !card.mark.trim()) errors.push(`${path}: mark boş.`)
            else if (card.mark.length > LIMITS.mark) errors.push(`${path}: mark en çok ${LIMITS.mark} karakter (${card.mark.length}).`)
        }
        for (const field of ['headline', 'hook']) {
            for (const locale of LOCALES) {
                const value = card[field]?.[locale]
                const where = `${path} → ${field}.${locale}`
                if (typeof value !== 'string' || !value.trim()) { errors.push(`${where}: eksik.`); continue }
                if (value !== value.trim()) errors.push(`${where}: başında/sonunda boşluk var.`)
                if (value.length > LIMITS[field]) errors.push(`${where}: ${value.length} karakter, sınır ${LIMITS[field]}.`)
                if (PICTOGRAPH.test(value)) errors.push(`${where}: emoji içeriyor (yazı tipinde yok, boş kutu basılır).`)
                if (value.includes('—')) errors.push(`${where}: em dash yerine iki nokta ya da nokta kullan.`)
            }
        }
        if (card.hook?.tr && card.hook.tr === card.hook.en) errors.push(`${path}: hook iki dilde özdeş.`)
        if (/\bnedir\s*\??$/i.test(card.headline?.tr || '') || /^what is\b/i.test(card.headline?.en || '')) {
            errors.push(`${path}: headline tanım sorusu olamaz ("X nedir?"). Sayfanın sözünü ver.`)
        }
    }
    return errors
}

function clampWords(text, max) {
    if (text.length <= max) return text
    const cut = text.slice(0, max - 1)
    return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 1)).replace(/[\s,;:.]+$/, '')}…`
}

/** Yazılmış kartı ya da (bekleyen sayfa için) SEO başlığından türetilen yedeği verir. */
function cardFor(entry, locale) {
    const written = socialCardsData.cards[entry.path]
    const urlLabel = urlLabelFor(entry.path, locale)
    if (written) {
        return {
            fallback: false,
            headline: written.headline[locale],
            hook: written.hook[locale],
            mark: written.mark || null,
            accent: written.accent || null,
            urlLabel,
        }
    }
    const seo = seoFor(entry, locale)
    return {
        fallback: true,
        headline: seo.title.replace(/\s*\|\s*LearnQA\.dev$/, ''),
        hook: clampWords(seo.description, LIMITS.hook),
        mark: null,
        accent: null,
        urlLabel,
    }
}

// ─── Önbellek ────────────────────────────────────────────────────────────────

let fontDigest = null
async function inputHash(card) {
    if (!fontDigest) {
        const h = createHash('sha256')
        h.update(await readFile(FONT_SANS))
        h.update(await readFile(FONT_MONO))
        fontDigest = h.digest('hex').slice(0, 16)
    }
    return createHash('sha256')
        .update(JSON.stringify([TEMPLATE_VERSION, fontDigest, card.headline, card.hook, card.mark, card.accent, card.urlLabel]))
        .digest('hex')
        .slice(0, 20)
}

async function readManifest() {
    try { return JSON.parse(await readFile(MANIFEST_PATH, 'utf8')) } catch { return {} }
}

// ─── Satır kırılımı raporu (--explain) ───────────────────────────────────────
//
// Kartın NASIL dizildiğini görsel üretmeden gösterir: başlık boyutu, satırlar ve
// kanca ile adres çipi arasındaki pay. Kart yazarken asıl zorluk karakter
// sınırı değil satır kırılımıdır: üreteç başlık boyutunu kancanın yüksekliğine
// göre seçtiği için kancayı kısaltmak başlığı BÜYÜTÜR ve iki satırlık başlık
// üçe düşer. Bunu görselde aramak kart başına üç-dört tur sürüyordu; rapor
// kırılımı yazarken gösterir.
//
// Kırılım, Pango'nun yaptığını taklit eden açgözlü bir dizimle bulunur:
// boşlukta ve "-" ile "/" sonrasında kırılabilir. Gerçek render'larla
// karşılaştırılarak doğrulandı; yine de son söz görseldedir (--sheet).

function breakUnits(text) {
    const units = []
    text.split(' ').forEach((word, wi) => {
        const pieces = word.match(/[^-/]+[-/]?|[-/]/g) || [word]
        pieces.forEach((piece, pi) => units.push({ text: piece, sep: pi === 0 && wi > 0 ? ' ' : '' }))
    })
    return units
}

async function wrapLines(text, style) {
    const lines = []
    let current = ''
    for (const unit of breakUnits(text)) {
        const candidate = current ? current + unit.sep + unit.text : unit.text
        const { width } = await renderText(candidate, { ...style, width: undefined })
        if (!current || width <= TEXT_WIDTH) current = candidate
        else { lines.push(current); current = unit.text }
    }
    if (current) lines.push(current)
    return lines
}

async function explain(routes) {
    const shown = ONLY.length ? routes.filter((entry) => ONLY.includes(entry.path)) : routes
    if (!shown.length) {
        console.error(`✗ --only ile eşleşen sayfa yok: ${ONLY.join(', ')}`)
        process.exit(1)
    }
    let warned = 0
    for (const entry of shown) {
        for (const locale of LOCALES) {
            const card = cardFor(entry, locale)
            const layout = await layoutCard(card)
            const where = `${entry.path} [${locale}]${card.fallback ? ' (yedek kart)' : ''}`
            if (!layout) { console.log(`✗ ${where}  SIĞMIYOR`); warned += 1; continue }

            const headStyle = { size: layout.size, weight: 800, color: '#ffffff', lineHeight: HEADLINE_LEADING, tracking: -layout.size * 0.018 }
            const head = await wrapLines(card.headline, headStyle)
            const hook = await wrapLines(card.hook, { size: HOOK_SIZE, weight: 400, color: '#cbd5e1', lineHeight: 1.14 })
            const room = TEXT_BOTTOM - (layout.hookTop + layout.hook.height)

            const notes = []
            if (head.length > 2) notes.push(`başlık ${head.length} satır`)
            if (head.length > 2 && !head.at(-1).includes(' ')) notes.push('başlığın son satırı tek kelime')
            if (hook.length > 1 && !hook.at(-1).includes(' ')) notes.push('kancanın son satırı tek kelime')
            if (hook.length > 3) notes.push(`kanca ${hook.length} satır`)
            if (room < 12) notes.push(`adres çipine yalnızca ${room} px kaldı`)
            if (notes.length) warned += 1

            console.log(`${notes.length ? '⚠' : '✓'} ${where}  ${layout.size} px, pay ${room} px${notes.length ? `  →  ${notes.join(', ')}` : ''}`)
            console.log(`    B: ${head.join(' / ')}`)
            console.log(`    K: ${hook.join(' / ')}`)
        }
    }
    console.log(warned ? `\n${warned} kartta uyarı var. Uyarı build'i kırmaz; görsele bakıp karar ver (--sheet).` : '\nUyarı yok.')
}

// ─── Ana akış ────────────────────────────────────────────────────────────────

async function main() {
    const routes = ogCardRoutes()
    const errors = validateCards(routes)
    if (errors.length) {
        console.error(`✗ Paylaşım kartı verisi geçersiz (${errors.length}):\n  ${errors.join('\n  ')}`)
        process.exit(1)
    }

    if (EXPLAIN) {
        await explain(routes)
        return
    }

    if (!CHECK_ONLY) await mkdir(OUT_DIR, { recursive: true })
    const manifest = FORCE ? {} : await readManifest()
    const nextManifest = {}
    const produced = []       // { file, buffer?, card }
    const fitErrors = []
    let rendered = 0
    let cached = 0

    for (const entry of routes) {
        for (const locale of LOCALES) {
            const card = cardFor(entry, locale)
            const file = ogImagePath(entry.path, locale).replace('/og/', '')
            const target = join(OUT_DIR, file)

            let layout = await layoutCard(card)
            if (!layout && card.fallback) {
                // Yedek kartın metni SEO alanlarından gelir ve kart için yazılmamıştır;
                // sığmıyorsa build'i kırmak yerine sığana kadar kısaltılır.
                let max = Math.min(card.headline.length - 1, 80)
                while (!layout && max > 12) {
                    layout = await layoutCard({ ...card, headline: clampWords(card.headline, max) })
                    if (layout) card.headline = clampWords(card.headline, max)
                    max -= 6
                }
            }
            if (!layout) {
                fitErrors.push(`${entry.path} (${locale}): metin alana sığmıyor. headline ya da hook'u kısalt.`)
                continue
            }

            const hash = await inputHash(card)
            nextManifest[file] = hash
            if (CHECK_ONLY) continue

            if (!SHEET && manifest[file] === hash && existsSync(target)) {
                cached += 1
                produced.push({ file, card })
                continue
            }
            const buffer = await composeCard(card, layout)
            await writeFile(target, buffer)
            rendered += 1
            produced.push({ file, card, buffer, path: entry.path })
        }
    }

    if (fitErrors.length) {
        console.error(`✗ Sığmayan kart (${fitErrors.length}):\n  ${fitErrors.join('\n  ')}`)
        process.exit(1)
    }

    const pending = PENDING_CARDS.length
    const written = Object.keys(socialCardsData.cards).length
    if (CHECK_ONLY) {
        console.log(`✓ Paylaşım kartları geçerli: ${written} yazılmış, ${pending} bekleyen (yedek kart).`)
        return
    }

    // Artık hiçbir sayfaya ait olmayan eski görselleri temizle.
    const keep = new Set(Object.keys(nextManifest))
    for (const name of await readdir(OUT_DIR)) {
        if (!keep.has(name)) await rm(join(OUT_DIR, name))
    }
    await mkdir(dirname(MANIFEST_PATH), { recursive: true })
    await writeFile(MANIFEST_PATH, `${JSON.stringify(nextManifest, null, 2)}\n`)

    if (SHEET) {
        const shown = ONLY.length ? produced.filter((item) => ONLY.includes(item.path)) : produced
        if (!shown.length) {
            console.error(`✗ --only ile eşleşen sayfa yok: ${ONLY.join(', ')}`)
            process.exit(1)
        }
        await writeSheet(shown)
    }

    console.log(`✓ Paylaşım görselleri: ${rendered} üretildi, ${cached} önbellekten (${written} yazılmış kart, ${pending} bekleyen).`)
    if (SHEET) console.log(`  Kontrol sayfası: ${SHEET_PATH}`)
}

/** Tüm kartları küçültüp tek görselde dizer — gözle denetim için. */
async function writeSheet(items) {
    // Az kart varsa büyük göster: küçültülmüş görselde taşan satır fark edilmez.
    const cols = items.length <= 12 ? 2 : 4
    const tw = items.length <= 12 ? 1200 : 600
    const th = Math.round(tw * H / W)
    const pad = 12
    const rows = Math.ceil(items.length / cols)
    const layers = []
    for (const [i, item] of items.entries()) {
        const thumb = await sharp(item.buffer).resize(tw, th).png().toBuffer()
        layers.push({ input: thumb, left: pad + (i % cols) * (tw + pad), top: pad + Math.floor(i / cols) * (th + pad) })
    }
    await mkdir(dirname(SHEET_PATH), { recursive: true })
    await sharp({
        create: { width: pad + cols * (tw + pad), height: pad + rows * (th + pad), channels: 3, background: '#1f2937' },
    }).composite(layers).png().toFile(SHEET_PATH)
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})
