#!/usr/bin/env node
// Algoritma pratiği denetimi. Sayfanın kullandığı motorun AYNISINI çalıştırır:
//   1. Katalog ve soru dosyaları birbirini tutar, zorunlu TR/EN alanlar dolu.
//   2. Her sorunun JS, Python ve Java çözümü kendi testlerinin tamamından geçer.
//   3. Hiçbir başlangıç kodu bütün testlerden geçmez.
//   4. Her karşılaştırıcı bilinçli yanlış cevabı reddeder.
// Java da sayfadaki derleyiciyle (public/vendor/teavm) koşar; JDK gerekmez.
//
// Kullanım: node scripts/check-algorithm-practice.mjs [--only=two-sum,three-sum]
// Sorular birbirinden bağımsızdır: çok soru varsa script kendini parçalar hâlinde
// (--shard=i/n) paralel başlatır.
import { fork } from 'node:child_process'
import { readFile, readdir } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { fileURLToPath } from 'node:url'
import { setFlagsFromString } from 'node:v8'
import { loadPyodide } from 'pyodide'
import { CATALOG, CATEGORIES, DIFFICULTIES, PLANNED_TOTAL, SECTION_PRACTICE, START_HERE } from '../src/data/algorithmPractice/catalog.js'
import { localizeCode } from '../src/data/algorithmPractice/schema.js'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { COMPARE_KINDS, compareSpec, judge, materializeTests, usesAvoided } from '../src/lib/algorithmPractice/judge.js'
import { findSyntaxError, runJsTest } from '../src/lib/algorithmPractice/jsRuntime.js'
import { PYODIDE_VERSION, createPyRuntime } from '../src/lib/algorithmPractice/pyRuntime.js'
import { JAVA_TYPES, createJavaRuntime } from '../src/lib/algorithmPractice/javaRuntime.js'
import { specFor, TIME_LIMIT_MS } from '../src/lib/algorithmPractice/engine.js'

const PROBLEMS_DIR = new URL('../src/data/algorithmPractice/problems/', import.meta.url)
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',')
const shard = process.argv.find((a) => a.startsWith('--shard='))?.slice(8).split('/').map(Number)
const errors = []
const LANGS = ['js', 'python', 'java']
const fail = (where, message) => errors.push(`${where}: ${message}`)

// ─── 1. Katalog ──────────────────────────────────────────────────────────────
const ids = CATALOG.map((item) => item.id)
if (new Set(ids).size !== ids.length) fail('katalog', 'tekrarlı id var')
if (ids.length !== PLANNED_TOTAL) fail('katalog', `${ids.length} soru var, olması gereken ${PLANNED_TOTAL}`)
const files = (await readdir(PROBLEMS_DIR)).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3))
for (const file of files) if (!ids.includes(file)) fail(file, 'dosyası var ama katalogda yok')
for (const item of CATALOG) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.id)) fail(item.id, 'id adres biçiminde değil')
    if (!item.title) fail(item.id, 'title boş')
    if (!DIFFICULTIES.includes(item.difficulty)) fail(item.id, `bilinmeyen zorluk ${item.difficulty}`)
    if (!item.categories?.length || item.categories.some((c) => !CATEGORIES[c])) fail(item.id, 'kategori eksik ya da bilinmiyor')
    if (!files.includes(item.id)) fail(item.id, 'katalogda var ama dosyası yok')
}
for (const [slug, list] of Object.entries(SECTION_PRACTICE)) {
    if (!SECTION_SLUGS['/advanced-algorithms'].some((s) => s.slug === slug)) fail('SECTION_PRACTICE', `bölüm yok: ${slug}`)
    for (const id of list) if (!ids.includes(id)) fail('SECTION_PRACTICE', `${id} katalogda yok`)
}
for (const id of START_HERE) if (!ids.includes(id)) fail('START_HERE', `${id} katalogda yok`)

// ─── Biçim ───────────────────────────────────────────────────────────────────
const TURKISH = /[ığşçöüİĞŞÇÖÜ]/
function checkText(where, value) {
    for (const lang of ['tr', 'en']) {
        if (typeof value?.[lang] !== 'string' || !value[lang].trim()) fail(where, `${lang} metni boş`)
    }
    if (TURKISH.test(value?.en || '')) fail(where, `en metninde Türkçe karakter: "${value.en.slice(0, 60)}"`)
    if (/§|CLAUDE\.md|leetcode/i.test(`${value?.tr} ${value?.en}`)) fail(where, 'yayınlanamayacak ifade')
}

function checkShape(id, p) {
    for (const key of ['summary', 'statement', 'qaContext']) checkText(`${id}.${key}`, p[key])
    for (const lang of ['tr', 'en']) {
        const length = p.summary?.[lang]?.length || 0
        if (length < 80 || length > 180) fail(`${id}.summary.${lang}`, `${length} karakter (80-180 olmalı)`)
    }
    if (!p.constraints?.length) fail(id, 'constraints boş')
    p.constraints?.forEach((c, i) => checkText(`${id}.constraints[${i}]`, c))
    p.comments?.forEach((c, i) => checkText(`${id}.comments[${i}]`, c))
    if (p.hints?.length !== 3) fail(id, 'tam 3 ipucu olmalı')
    p.hints?.forEach((h, i) => checkText(`${id}.hints[${i}]`, h))
    checkText(`${id}.solution.approach`, p.solution?.approach)
    if (p.solution?.bruteForce) checkText(`${id}.solution.bruteForce`, p.solution.bruteForce)
    for (const key of ['js', 'python', 'java', 'time', 'space']) if (!p.solution?.[key]) fail(id, `solution.${key} boş`)
    for (const type of Object.values(p.entry?.java?.methods || {}).flatMap((m) => m.params)) {
        if (!JAVA_TYPES.includes(type)) fail(id, `Java parametre tipi desteklenmiyor: ${type}`)
    }
    for (const lang of LANGS) {
        if (!p.entry?.[lang]) fail(id, `entry.${lang} boş`)
        if (!p.starter?.[lang]) fail(id, `starter.${lang} boş`)
    }
    const { kind } = compareSpec(p)
    if (!COMPARE_KINDS.includes(kind)) fail(id, `bilinmeyen karşılaştırıcı ${kind}`)
    if (kind === 'custom' && typeof p.check !== 'function') fail(id, 'custom için check() gerekli')
    if (p.relatedSection && !SECTION_SLUGS['/advanced-algorithms'].some((s) => s.slug === p.relatedSection)) {
        fail(id, `relatedSection yok: ${p.relatedSection}`)
    }
    const visible = p.tests.filter((t) => t.visible).length
    if (p.tests.length < 8) fail(id, `${p.tests.length} test var, en az 8 olmalı`)
    if (visible < 2 || visible > 3) fail(id, `${visible} görünür örnek var, 2-3 olmalı`)
    if (p.tests.some((t) => t.visible && t.make)) fail(id, 'görünür örnek üretilmiş veri olamaz')
    if (p.targetComplexity && !p.tests.some((t) => t.make)) fail(id, 'hedef karmaşıklık var ama büyük girdi testi yok')
    p.tests.forEach((t, i) => {
        checkText(`${id}.tests[${i}].label`, t.label)
        if (t.note) checkText(`${id}.tests[${i}].note`, t.note)
    })
}

// ─── 4. Karşılaştırıcılar: [doğru, yanlış, beklenen] ─────────────────────────
const COMPARATOR_CASES = {
    exact: [[[0, 1], [1, 0], [0, 1]], [-0, 1, 0], [true, 1, true], ['', null, '']],
    float: [[2.500001, 2.51, 2.5]],
    unordered: [[[2, 1], [1, 1], [1, 2]], [['b', 'a'], ['a'], ['a', 'b']]],
    'unordered-deep': [[[[2, 1], [3]], [[1, 2]], [[3], [1, 2]]], [[[1, 0]], [[1, 0], [0, 1]], [[0, 1]]]],
    'in-place': [[[[3, 1]], [[1, 3]], [[3, 1]]]],
    list: [[[1, 2], [2, 1], [1, 2]], [[], undefined, []]],
    tree: [[[1, null, 2], [1, 2], [1, null, 2]]],
    ops: [[[undefined, 2.500001], [null, 2.6], [null, 2.5]], [[null, 1], [null], [null, 1]]],
    roundtrip: [[[''], [], ['']]],
}
for (const kind of COMPARE_KINDS.filter((k) => k !== 'custom')) {
    if (!COMPARATOR_CASES[kind]) { fail(kind, 'karşılaştırıcının denetim örneği yok'); continue }
    for (const [good, bad, expected] of COMPARATOR_CASES[kind]) {
        const problem = { compare: { kind, tolerance: 1e-5 } }
        const status = (value) => judge(problem, { args: [], expected }, { value }).status
        if (status(good) !== 'pass') fail(kind, `doğru cevabı reddetti: ${JSON.stringify(good)}`)
        if (status(bad) !== 'fail') fail(kind, `yanlış cevabı kabul etti: ${JSON.stringify(bad)}`)
    }
}

// ─── 2 ve 3. Çözümler ve başlangıç kodları ───────────────────────────────────
const selected = ids.filter((id) => files.includes(id) && (!only || only.includes(id)))
const SHARDS = Math.min(4, Math.max(1, availableParallelism() >> 1), Math.ceil(selected.length / 4))
if (!shard && SHARDS > 1) {
    const codes = await Promise.all(Array.from({ length: SHARDS }, (_, i) => new Promise((resolve) => {
        fork(fileURLToPath(import.meta.url), [...process.argv.slice(2), `--shard=${i}/${SHARDS}`]).on('exit', resolve)
    })))
    if (codes.some((code) => code !== 0)) {
        console.error('Algoritma pratiği denetimi başarısız.')
        process.exit(1)
    }
    console.log(`Algorithm practice check passed: ${selected.length} soru.`)
    process.exit(0)
}

const problems = []
for (const [i, id] of selected.entries()) {
    if (shard && i % shard[1] !== shard[0]) continue
    const problem = (await import(new URL(`${id}.js`, PROBLEMS_DIR))).default
    checkShape(id, problem)
    problems.push({ id, problem })
}

const python = createPyRuntime(await loadPyodide())
// Java derleyicisi, Node 22'de henüz bayrak arkasında olan bir WebAssembly özelliği ister.
setFlagsFromString('--experimental-wasm-exnref')
const VENDOR = new URL('../public/vendor/teavm/', import.meta.url)
const { load } = await import(new URL('compiler.wasm-runtime.js', VENDOR))
const java = await createJavaRuntime(load, async (name) => new Int8Array(await readFile(new URL(name, VENDOR))))
const RUNTIMES = {
    js: { prepare: findSyntaxError, runTest: runJsTest },
    python: { prepare: python.findSyntaxError, runTest: python.runTest },
    java: { prepare: java.compile, runTest: (code, spec, args) => java.runTest(args) },
}

async function runAll(problem, lang, code, stopOnFail) {
    const spec = specFor(problem, lang)
    const broken = await RUNTIMES[lang].prepare(code, spec)
    if (broken) return { broken: true, failures: [`derlenmiyor: ${JSON.stringify(broken)}`], ms: 0 }
    const failures = []
    let ms = 0
    for (const test of materializeTests(problem)) {
        const outcome = await RUNTIMES[lang].runTest(code, spec, structuredClone(test.args))
        ms += outcome.ms
        const { status } = judge(problem, test, outcome)
        if (status === 'pass') continue
        const got = outcome.error ? JSON.stringify(outcome.error) : JSON.stringify(outcome.value)
        failures.push(`"${test.label.tr}" ${status}, gelen ${String(got).slice(0, 160)}`)
        if (stopOnFail) break
    }
    return { failures, ms }
}

const slowest = Object.fromEntries(LANGS.map((lang) => [lang, ['', 0]]))
for (const { id, problem } of problems) {
    for (const lang of LANGS) {
        if (usesAvoided(problem, localizeCode(problem.solution[lang], problem, 'tr'), lang)) fail(id, `${lang} çözümü kendi uyarısını tetikliyor`)
        const solved = await runAll(problem, lang, localizeCode(problem.solution[lang], problem, 'tr'))
        solved.failures.forEach((f) => fail(`${id} ${lang} çözümü`, f))
        // Makinede başka iş varken ölçüm 3 kat oynuyor (aynı kod 0,9 sn ve 2,7 sn).
        // En iyi ölçüm kodun kendi süresidir; gerçekten yavaş kod üçünde de yavaş kalır.
        for (let retry = 0; retry < 2 && solved.ms > TIME_LIMIT_MS[lang] / 2; retry++) {
            const again = await runAll(problem, lang, localizeCode(problem.solution[lang], problem, 'tr'))
            again.failures.forEach((f) => fail(`${id} ${lang} çözümü`, f))
            solved.ms = Math.min(solved.ms, again.ms)
        }
        if (solved.ms > slowest[lang][1]) slowest[lang] = [id, solved.ms]
        // Ziyaretçinin cihazı bu makineden yavaş olabilir: sınırın yarısı aşılmasın.
        if (solved.ms > TIME_LIMIT_MS[lang] / 2) fail(`${id} ${lang} çözümü`, `${Math.round(solved.ms)} ms, süre sınırına fazla yakın`)
        // İki dilin başlangıç kodu yalnızca yorumda ayrılır; Java derlemesi pahalı, bir kez yeter.
        for (const uiLang of lang === 'java' ? ['tr'] : ['tr', 'en']) {
            const starter = localizeCode(problem.starter[lang], problem, uiLang)
            const tried = await runAll(problem, lang, starter, true)
            if (tried.broken) fail(`${id} ${lang} başlangıç kodu`, tried.failures[0])
            else if (!tried.failures.length) fail(`${id} ${lang} başlangıç kodu`, 'bütün testlerden geçiyor')
        }
    }
}

if (errors.length) {
    console.error(errors.join('\n'))
    console.error(`\nAlgoritma pratiği denetimi: ${errors.length} hata.`)
    process.exit(1)
}
const slow = Object.entries(slowest).map(([lang, [id, ms]]) => `${lang} ${id} ${Math.round(ms)} ms`).join(', ')
console.log(`Algoritma pratiği${shard ? ` parça ${shard[0] + 1}/${shard[1]}` : ''}: ${problems.length} soru, JS, Python (Pyodide ${PYODIDE_VERSION}) ve Java (TeaVM) çözümleri geçti. En yavaş: ${slow}.`)
