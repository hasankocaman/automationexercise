// Soru dosyalarının tipi (JSDoc) ve ortak yardımcılar.

/**
 * @typedef {{ tr: string, en: string }} Localized
 *
 * @typedef {object} ProblemTest
 * @property {unknown[]} [args]      `kind: 'class'` için [metotAdları, argümanListeleri]
 * @property {unknown} [expected]
 * @property {() => { args: unknown[], expected: unknown }} [make]  Büyük girdi: dosyaya
 *   gömülmez, deterministic üretilir
 * @property {boolean} visible       true: örnek olarak görünür, Çalıştır'da koşar
 * @property {Localized} label       Testin neyi sınadığı ("boş liste" gibi)
 * @property {Localized} [note]      Örneğin altındaki açıklama
 *
 * @typedef {object} JavaEntry  Java tipli olduğu için imza da verilir (tipler: javaRuntime.js)
 * @property {string} class
 * @property {string[]} [init]    constructor parametre tipleri
 * @property {Record<string, { params: string[], returns: string }>} methods
 *
 * @typedef {object} Problem
 * @property {'function'|'class'|'codec'} [kind]   codec: decode(encode(x)) === x
 * @property {Localized} summary      Sayfa açıklaması (80-180 karakter)
 * @property {Localized} statement    Paragraflar boş satırla ayrılır
 * @property {Localized} qaContext
 * @property {Localized[]} constraints
 * @property {string} [targetComplexity]
 * @property {{ js: string|string[], python: string|string[], java: JavaEntry }} entry
 * @property {{ name: string, type: 'json'|'list'|'lists'|'cycle-list'|'tree' }[]} params
 * @property {'json'|'list'|'tree'} [returns]
 * @property {'arg0'} [output]        in-place: dönüş değeri değil ilk argüman okunur
 * @property {string | { kind: string, tolerance?: number }} compare
 * @property {(x: { args, actual, expected }) => boolean} [check]  yalnızca `custom`
 * @property {Localized[]} [comments] Koddaki {{0}}, {{1}}… yer tutucularının metni; bir
 *   açıklama JS, Python ve Java'da ortak kullanılır
 * @property {{ js: string, python: string, java: string }} starter
 * @property {ProblemTest[]} tests
 * @property {[Localized, Localized, Localized]} hints   yön, veri yapısı, adımlar
 * @property {{ approach: Localized, bruteForce?: Localized, js: string, python: string,
 *   java: string, time: string, space: string }} solution
 * @property {string} [relatedSection]  /advanced-algorithms altındaki bölüm slug'ı
 */

const TODO = { tr: 'Çözümünü buraya yaz', en: 'Write your solution here' }

/** Koddaki {{n}} ve {{todo}} yer tutucularını sayfanın dilinde doldurur. */
export function localizeCode(code, problem, language) {
    const lang = language === 'en' ? 'en' : 'tr'
    return code.trim().replace(/\{\{(\d+|todo)\}\}/g, (_, key) => (
        key === 'todo' ? TODO[lang] : problem.comments[Number(key)][lang]
    ))
}

/** Tekrarlanabilir sözde rastgele sayı: aynı tohum her koşuda aynı girdiyi verir. */
export function seededRandom(seed) {
    let state = seed >>> 0
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0
        return state / 4294967296
    }
}
