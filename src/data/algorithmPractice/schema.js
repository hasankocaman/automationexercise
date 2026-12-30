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
 * @property {{ name: string, type: 'json'|'list'|'lists'|'cycle-list'|'tree'|'tree-node'|'graph' }[]} params
 *   tree-node: ilk argümandaki ağacın, değeri verilen node'u; graph: komşuluk listesi
 * @property {'json'|'list'|'tree'|'tree-node'|'graph'} [returns]  graph: klon, node paylaşamaz
 * @property {'arg0'} [output]        in-place: dönüş değeri değil ilk argüman okunur
 * @property {string | { kind: string, tolerance?: number }} compare
 * @property {(x: { args, actual, expected }) => boolean} [check]  yalnızca `custom`
 * @property {{ pattern: RegExp, message: Localized }} [avoid]  Koddaki istenmeyen işlem: yalnızca uyarır
 * @property {Localized[]} [comments] Koddaki {{0}}, {{1}}… yer tutucularının metni; bir
 *   açıklama JS, Python ve Java'da ortak kullanılır
 * @property {{ js: string, python: string, java: string }} starter
 * @property {ProblemTest[]} tests
 * @property {[Localized, Localized, Localized]} hints   yön, veri yapısı, adımlar
 * @property {{ approach: Localized, bruteForce?: Localized, js: string, python: string,
 *   java: string, time: string, space: string }} solution
 * @property {string} [relatedSection]  /advanced-algorithms altındaki bölüm slug'ı
 */

const SHARED_COMMENTS = {
    todo: { tr: 'Çözümünü buraya yaz', en: 'Write your solution here' },
    heap: {
        tr: 'Hazır yardımcı: push(x), pop(), peek(), size. En küçük değer üsttedir; başka bir sıra için new MinHeap((a, b) => a.x < b.x)',
        en: 'Provided helper: push(x), pop(), peek(), size. The smallest value is on top; for another order use new MinHeap((a, b) => a.x < b.x)',
    },
}

/** Koddaki {{n}}, {{todo}} ve {{heap}} yer tutucularını sayfanın dilinde doldurur. */
export function localizeCode(code, problem, language) {
    const lang = language === 'en' ? 'en' : 'tr'
    return code.trim().replace(/\{\{(\w+)\}\}/g, (_, key) => (SHARED_COMMENTS[key] || problem.comments[Number(key)])[lang])
}

/** Tekrarlanabilir sözde rastgele sayı: aynı tohum her koşuda aynı girdiyi verir. */
export function seededRandom(seed) {
    let state = seed >>> 0
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0
        return state / 4294967296
    }
}

// ─── Soru dosyası yazarken kullanılan kısaltmalar ────────────────────────────

/** @returns {Localized} */
export const t = (tr, en) => ({ tr, en })

/** Örnek test: sayfada görünür, Çalıştır'da koşar. */
export const example = (args, expected, label, note) => ({ args, expected, visible: true, label, ...(note && { note }) })
/** Yalnızca Gönder'de koşan test. */
export const hidden = (args, expected, label) => ({ args, expected, visible: false, label })
/** Çalışırken üretilen büyük girdi. */
export const generated = (make, label) => ({ make, visible: false, label })

const JAVA_DEFAULTS = {
    int: '0', long: '0', double: '0', boolean: 'false', String: '""',
    'int[]': 'new int[0]', 'int[][]': 'new int[0][]',
}
const NODE_FIELDS = { ListNode: 'val, next', TreeNode: 'val, left, right', Node: 'val, neighbors' }

/** Fonksiyon sorularının başlangıç kodu; imza `entry` ve `params`tan türer. */
export function starterFor(entry, params) {
    const names = params.map((p) => p.name)
    const [[method, { params: types, returns }]] = Object.entries(entry.java.methods)
    const signature = [...types, returns].join(' ')
    const node = Object.keys(NODE_FIELDS).find((name) => signature.includes(name))
    const fields = (mark) => (node ? `${mark} ${node}: ${NODE_FIELDS[node]}\n` : '')
    const result = returns === 'void' ? '' : `
        return ${JAVA_DEFAULTS[returns] ?? (returns.startsWith('List<') ? 'new ArrayList<>()' : 'null')};`
    return {
        js: `${fields('//')}function ${entry.js}(${names.join(', ')}) {
    // {{todo}}
}`,
        python: `${fields('#')}def ${entry.python}(${names.map(snake).join(', ')}):
    # {{todo}}
    pass`,
        java: `import java.util.*;

${fields('//')}class ${entry.java.class} {
    public ${returns} ${method}(${types.map((type, i) => `${type} ${names[i]}`).join(', ')}) {
        // {{todo}}${result}
    }
}`,
    }
}

const snake = (name) => name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)

/** Tek fonksiyonlu soruların `entry` alanı: `functionEntry('maxProfit', ['int[]'], 'int')`. */
export const functionEntry = (name, types, returns) => ({
    js: name,
    python: snake(name),
    java: { class: 'Solution', methods: { [name]: { params: types, returns } } },
})

/** Aralıktaki deterministic tam sayılar. */
export function randomInts(seed, count, min, max) {
    const random = seededRandom(seed)
    return Array.from({ length: count }, () => min + Math.floor(random() * (max - min + 1)))
}
