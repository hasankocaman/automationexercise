// Test hazırlama ve karşılaştırma. Sayfa ve denetim script'i aynı kodu kullanır.

/** Üretilen (büyük) girdileri açar. Her çağrı taze veri döndürür. */
/** Sorunun istemediği işlem kullanılmış mı? Engel değil uyarı; yorum ve metinler sayılmaz. */
export function usesAvoided(problem, code, lang) {
    if (!problem.avoid) return false
    const comments = lang === 'python' ? /#.*/g : /\/\*[\s\S]*?\*\/|\/\/.*/g
    const bare = code.replace(/'[^'\n]*'|"[^"\n]*"/g, '').replace(comments, '')
    return problem.avoid.pattern.test(bare)
}

export function materializeTests(problem, { visibleOnly = false } = {}) {
    return problem.tests
        .filter((test) => !visibleOnly || test.visible)
        .map((test) => (test.make ? { ...test, ...test.make(), generated: true } : test))
}

function sameNumber(a, b, tolerance) {
    if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return true // 0 === -0 bilerek eşit
    return tolerance > 0 && Math.abs(a - b) <= tolerance
}

export function deepEqual(a, b, tolerance = 0) {
    if (typeof a === 'number' && typeof b === 'number') return sameNumber(a, b, tolerance)
    if (a === b) return true
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false
    if (Array.isArray(a) !== Array.isArray(b)) return false
    if (Array.isArray(a)) {
        return a.length === b.length && a.every((item, i) => deepEqual(item, b[i], tolerance))
    }
    const keys = Object.keys(a)
    return keys.length === Object.keys(b).length
        && keys.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key], tolerance))
}

// Sırasız karşılaştırma için kararlı anahtar. `-0` JSON'da zaten "0" yazılır.
const keyOf = (value) => (value === undefined ? 'undefined' : JSON.stringify(value))
const sortedKeys = (items) => items.map(keyOf).sort()
const sameBag = (a, b) => a.length === b.length && deepEqual(sortedKeys(a), sortedKeys(b))
const sortInner = (item) => (Array.isArray(item)
    ? [...item].sort((x, y) => (keyOf(x) < keyOf(y) ? -1 : keyOf(x) > keyOf(y) ? 1 : 0))
    : item)

const COMPARATORS = {
    exact: (actual, expected) => deepEqual(actual, expected),
    float: (actual, expected, { tolerance = 1e-5 }) => deepEqual(actual, expected, tolerance),
    unordered: (actual, expected) => Array.isArray(actual) && sameBag(actual, expected),
    'unordered-deep': (actual, expected) => Array.isArray(actual)
        && sameBag(actual.map(sortInner), expected.map(sortInner)),
    ops: (actual, expected, { tolerance = 0 }) => Array.isArray(actual)
        && actual.length === expected.length
        && firstOpsDiff(actual, expected, tolerance) === -1,
}
// Bu dördü değeri farklı YERDEN okur (değişen argüman, dönüştürülen node'lar,
// decode sonucu); okunan değerin karşılaştırması derin eşitliktir.
for (const kind of ['in-place', 'list', 'tree', 'roundtrip']) COMPARATORS[kind] = COMPARATORS.exact

export const COMPARE_KINDS = [...Object.keys(COMPARATORS), 'custom']

// Değer döndürmeyen metotta JS `undefined`, Python `None` verir; ikisi aynıdır.
function firstOpsDiff(actual, expected, tolerance) {
    return expected.findIndex((want, i) => !deepEqual(actual[i] ?? null, want, tolerance))
}

export function compareSpec(problem) {
    return typeof problem.compare === 'string' ? { kind: problem.compare } : problem.compare
}

/**
 * Çalıştırma sonucunu (`{ value, error, returned }`) teste göre değerlendirir.
 * @returns {{ status: 'pass'|'fail'|'error', diffIndex?: number, hint?: string }}
 */
export function judge(problem, test, outcome) {
    if (outcome.error) return { status: 'error' }
    const spec = compareSpec(problem)
    const ok = spec.kind === 'custom'
        ? problem.check({ args: test.args, actual: outcome.value, expected: test.expected })
        : COMPARATORS[spec.kind](outcome.value, test.expected, spec)
    if (ok) return { status: 'pass' }
    const verdict = { status: 'fail' }
    if (spec.kind === 'ops' && Array.isArray(outcome.value)) {
        verdict.diffIndex = firstOpsDiff(outcome.value, test.expected, spec.tolerance || 0)
    }
    if (spec.kind === 'in-place' && outcome.returned) verdict.hint = 'returned-instead'
    else if (outcome.value === undefined) verdict.hint = 'returned-nothing'
    return verdict
}
