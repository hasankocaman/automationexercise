// Ana sayfa araması — çalışma zamanı tarafı.
//
// Dizin build sırasında üretilir (scripts/build-search-index.mjs) ve
// public/search-index/<tr|en>.json olarak yayınlanır. Bu modül ders veri
// dosyalarını İMPORT ETMEZ ve etmemelidir: eskiden 28 veri dosyasını statik
// import ettiği için ana sayfayı açan HER ziyaretçi, aramaya hiç dokunmasa bile
// ~12 MB JavaScript indirip derliyordu. Dizin artık yalnızca arama açılınca
// (ya da kullanıcı arama düğmesine yönelince) bir kez indirilir ve sayfa
// açık kaldığı sürece bellekte tutulur.

import { foldTurkish } from './foldTurkish.js'

const loads = new Map()

// Aramada büyük/küçük harf ve Türkçe harf farkı yok sayılır: "gorsel" yazan
// "görsel"i, "ISTEK" yazan "istek"i bulur (bkz. foldTurkish).
export const foldForSearch = foldTurkish

function prepareEntries(payload) {
    const entries = Array.isArray(payload?.entries) ? payload.entries : []
    return entries.map((entry) => ({
        ...entry,
        foldedText: foldForSearch(entry.text),
        foldedTab: foldForSearch(entry.tabName),
    }))
}

/**
 * Dilin arama dizinini indirir (aynı dil için tek istek). Başarısız bir yükleme
 * önbellekte TUTULMAZ, bir sonraki çağrı yeniden dener.
 */
export function loadSearchIndex(language) {
    const locale = language === 'en' ? 'en' : 'tr'
    if (!loads.has(locale)) {
        const request = fetch(`${import.meta.env.BASE_URL}search-index/${locale}.json`)
            .then((response) => {
                if (!response.ok) throw new Error(`search index HTTP ${response.status}`)
                return response.json()
            })
            .then(prepareEntries)
            .catch((error) => {
                loads.delete(locale)
                throw error
            })
        loads.set(locale, request)
    }
    return loads.get(locale)
}

function countOccurrences(text, needle, from, cap = 20) {
    let count = 0
    let position = from
    while (position !== -1 && count < cap) {
        count += 1
        position = text.indexOf(needle, position + needle.length)
    }
    return count
}

/** Eşleşmenin çevresinden, kelime ortasından kesmeyen kısa bir önizleme. */
function snippetAround(text, at, length) {
    let start = Math.max(0, at - 50)
    let end = Math.min(text.length, at + length + 90)
    if (start > 0) {
        const space = text.indexOf(' ', start)
        if (space !== -1 && space < at) start = space + 1
    }
    if (end < text.length) {
        const space = text.lastIndexOf(' ', end)
        if (space > at + length) end = space
    }
    const prefix = start > 0 ? '…' : ''
    const suffix = end < text.length ? '…' : ''
    const highlightStart = prefix.length + (at - start)
    return {
        snippet: prefix + text.slice(start, end) + suffix,
        highlight: [highlightStart, highlightStart + length],
    }
}

/**
 * Hazırlanmış dizinde arar. Sıralama: sekme adı eşleşmesi > sayfa adı
 * eşleşmesi > ifadenin metinde birebir geçmesi > geçiş sayısı.
 *
 * Çok kelimeli sorguda ifade birebir geçmiyorsa, kelimelerin hepsinin sekmede
 * geçmesi yeterlidir ("wait strategy" → "...strategy... wait..."); bu sonuçlar
 * birebir eşleşmelerin altında sıralanır.
 *
 * @returns {{route, path, tabIndex, tabName, snippet, highlight: [number, number]}[]}
 */
export function searchIndex(entries, query, { limit = 12, pageLabel = () => '' } = {}) {
    const needle = foldForSearch(String(query ?? '').trim()).replace(/\s+/g, ' ')
    if (needle.length < 2 || !Array.isArray(entries)) return []
    const words = needle.split(' ').filter((word) => word.length >= 2)

    const scored = []
    for (const entry of entries) {
        const text = entry.foldedText
        let at = text.indexOf(needle)
        let matched = needle
        let score = 0
        if (at !== -1) {
            score += 30
        } else {
            if (words.length < 2 || !words.every((word) => text.includes(word))) continue
            matched = words[0]
            at = text.indexOf(matched)
        }

        const tab = entry.foldedTab
        if (tab.includes(needle) || (words.length > 1 && words.every((word) => tab.includes(word)))) score += 100
        const label = foldForSearch(pageLabel(entry.route))
        if (label && (label.includes(needle) || words.includes(label))) score += 50
        score += countOccurrences(text, matched, at)

        scored.push({ entry, at, length: matched.length, score })
    }

    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, limit).map(({ entry, at, length }) => ({
        route: entry.route,
        path: entry.path || entry.route,
        tabIndex: entry.tabIndex,
        tabName: entry.tabName,
        ...snippetAround(entry.text, at, length),
    }))
}
