#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// check-ascii-turkish.mjs — TR metinde Türkçe harf kaybı (ASCII Türkçe) denetimi
//
// NEDEN VAR: Sitede ı/ş/ğ/ç/ö/ü kullanılmadan yazılmış binlerce TR dize vardı
// ("Kullanici", "icin", "dogrula"). Hiçbir kapı bunu görmüyordu: i18n taraması
// EN tarafını denetler, içerik bütünlüğü yapıyı denetler. Kullanıcı ise sayfayı
// bozuk klavyeyle yazılmış gibi okur. /manual-testing ve /advanced-algorithms
// Türkçe arayüzünün TAMAMI böyleydi; üretilen alıştırma metinleri 28 sayfaya
// aynı kusuru taşıyordu.
//
// NE SAYAR: TR bağlamındaki (anahtarı `tr` ya da `...Tr`) bir dize, HİÇ Türkçe
// harf içermiyor VE doğru yazımda mutlaka Türkçe harf taşıyan bir kelime
// içeriyorsa ("icin", "degil", "kullanici"...) bir ihlaldir. Kod alanları ve
// cevap eşleştirme anahtarları sayılmaz. Veri modülleri İMPORT edilir, yani
// çalışma anında üretilen alıştırma metni de sayılır.
//
// BASELINE: mevcut borç dosya bazında `scripts/ascii-turkish-baseline.json`'da
// tutulur. Kapı yalnızca baseline'ı AŞAN dosyada kırılır. Borç azaldıkça
// `--update-baseline` ile düşür; asla yükseltme.
//
// Kullanım:
//   node scripts/check-ascii-turkish.mjs                    # denetle (build)
//   node scripts/check-ascii-turkish.mjs --list [dosya]     # ihlalleri yazdır
//   node scripts/check-ascii-turkish.mjs --update-baseline  # baseline'ı yaz
// ─────────────────────────────────────────────────────────────────────────────

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = join(__dirname, '..', 'src', 'data')
const BASELINE_PATH = join(__dirname, 'ascii-turkish-baseline.json')

const TR_CHARS = /[ığşçöüİĞŞÇÖÜ]/
// Doğru Türkçede HER ZAMAN Türkçe harf taşıyan, İngilizcede karşılığı olmayan
// kelimeler. Bilerek dar tutuldu: yanlış alarm, kaçırılan bir kelimeden pahalıdır.
const MARKERS = new RegExp('\\b(' + [
    'icin', 'degil', 'degildir', 'nasil', 'gore', 'simdi', 'yanlis', 'onemli', 'hizli', 'buyuk', 'kucuk',
    'gorsel', 'cunku', 'ornek', 'ornegin', 'sayfasi', 'icinde', 'disinda', 'uzerinde', 'baslangic',
    'ogren\\w*', 'gercek\\w*', 'calis\\w*', 'dogru\\w*', 'kullanici\\w*', 'goster\\w*', 'degis\\w*',
    'ozellik\\w*', 'dusun\\w*', 'kanit\\w*', 'muhendis\\w*', 'cozum\\w*', 'akis\\w*', 'guven\\w*',
    'yazilim\\w*', 'kosul\\w*', 'siparis\\w*', 'tikla\\w*', 'adim\\w*', 'oncelik\\w*', 'hazir\\w*',
    'basari\\w*',
    // sonuç ünlüyle başlayan ekte c'ye yumuşar: sonucu/sonuca DOĞRU yazımdır, yalnızca sonuc/sonuclar/sonucta bozuktur
    'sonuc(?:l\\w*|t\\w*)?', 'olustur\\w*', 'guncelle\\w*',
].join('|') + ')\\b', 'i')

// Kullanıcıya düzyazı olarak gösterilmeyen alanlar: kod (yorumları ayrı
// kurallarla denetlenir), cevap eşleştirme anahtarları ve kimlikler.
const SKIP_KEYS = new Set([
    'code', 'starterCode', 'solutionCode', 'codeWrong', 'codeFixed', 'defaultCode', 'expected', 'expectedOutput',
    'snippet', 'command', 'cmd', 'java', 'python', 'typescript', 'sql', 'javascript', 'bash', 'yaml', 'json',
    'keywords', 'highlights', 'id', 'relatedTopicId', 'slug', 'type', 'language',
])

function collect(value, inTr, hits, seen) {
    if (value == null) return
    if (typeof value === 'string') {
        if (inTr && !TR_CHARS.test(value) && MARKERS.test(value)) hits.add(value)
        return
    }
    if (typeof value !== 'object' || seen.has(value)) return
    seen.add(value)
    if (Array.isArray(value)) { for (const item of value) collect(item, inTr, hits, seen); return }
    for (const [key, child] of Object.entries(value)) {
        if (SKIP_KEYS.has(key)) continue
        const trKey = key === 'tr' || /Tr$/.test(key)
        const enKey = key === 'en' || /En$/.test(key)
        collect(child, enKey ? false : (trKey ? true : inTr), hits, seen)
    }
}

const files = readdirSync(DATA_DIR).filter((f) => f.endsWith('.js')).sort()
const found = {}
for (const file of files) {
    let mod
    try {
        mod = await import(pathToFileURL(join(DATA_DIR, file)).href)
    } catch {
        continue // veri olmayan yardımcı modüller (tarayıcı API'si isteyenler) atlanır
    }
    const hits = new Set()
    collect(mod, false, hits, new Set())
    if (hits.size) found[file] = [...hits]
}

const counts = Object.fromEntries(Object.entries(found).map(([f, list]) => [f, list.length]))

const listIdx = process.argv.indexOf('--list')
if (listIdx !== -1) {
    const only = process.argv[listIdx + 1] && !process.argv[listIdx + 1].startsWith('--') ? process.argv[listIdx + 1] : null
    for (const [file, list] of Object.entries(found)) {
        if (only && file !== only) continue
        console.log(`\n${file} (${list.length})`)
        for (const s of list) console.log('  · ' + s.replace(/\s+/g, ' ').slice(0, 160))
    }
    process.exit(0)
}

if (process.argv.includes('--update-baseline')) {
    writeFileSync(BASELINE_PATH, JSON.stringify(Object.fromEntries(Object.entries(counts).sort()), null, 2) + '\n')
    const total = Object.values(counts).reduce((a, b) => a + b, 0)
    console.log(`ASCII-Türkçe baseline yazıldı: ${Object.keys(counts).length} dosya, ${total} dize.`)
    process.exit(0)
}

const baseline = existsSync(BASELINE_PATH) ? JSON.parse(readFileSync(BASELINE_PATH, 'utf8')) : {}
const regressions = Object.entries(counts).filter(([f, n]) => n > (baseline[f] || 0))
const total = Object.values(counts).reduce((a, b) => a + b, 0)
const allowed = Object.values(baseline).reduce((a, b) => a + b, 0)

console.log('─'.repeat(64))
if (regressions.length) {
    for (const [file, n] of regressions) {
        console.error(`✗ ${file}: ${n} ASCII-Türkçe dize (baseline ${baseline[file] || 0}).`)
        const sample = found[file].slice(0, 5)
        for (const s of sample) console.error('    · ' + s.replace(/\s+/g, ' ').slice(0, 140))
    }
    console.error('\nTR metin Türkçe harfle yazılmalı (ı ş ğ ç ö ü). Tam liste:')
    console.error('  node scripts/check-ascii-turkish.mjs --list <dosya>')
    console.log('─'.repeat(64))
    process.exit(1)
}
const improved = Object.entries(baseline).filter(([f, n]) => (counts[f] || 0) < n).map(([f]) => f)
console.log(`ASCII-Türkçe: regresyon YOK (borç ${total} / baseline ${allowed}).`)
if (improved.length) console.log(`Borç azalmış: ${improved.join(', ')} — baseline'ı düşür: npm run tr:ascii-baseline`)
console.log('─'.repeat(64))
