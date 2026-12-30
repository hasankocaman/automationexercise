// Ana thread tarafı: worker'ları kurar, süreyi tutar, sonuçları değerlendirir.
// Kullanıcı kodu ana thread'de HİÇ çalışmaz.
import { judge, materializeTests } from './judge.js'

export const TIME_LIMIT_MS = { js: 3000, python: 5000, java: 3000 }
const LOAD_LIMIT_MS = { js: 15_000, python: 90_000, java: 90_000 }
// İşin başlaması için üst sınır; Java'da derleme bu payın içindedir.
const START_LIMIT_MS = 30_000

const CREATE_WORKER = {
    js: () => new Worker(new URL('./js.worker.js', import.meta.url), { type: 'module' }),
    python: () => new Worker(new URL('./python.worker.js', import.meta.url), { type: 'module' }),
    java: () => new Worker(new URL('./java.worker.js', import.meta.url), { type: 'module' }),
}

/** Worker'a gidebilen (fonksiyonsuz) soru tanımı. */
export const specFor = (problem, lang) => ({
    kind: problem.kind || 'function',
    entry: problem.entry[lang],
    params: problem.params,
    returns: problem.returns,
    output: problem.output,
})

// `new Function` sözdizimi hatasının satırını söylemez, tarayıcının worker
// hatası ise söyler. Kod burada çalışmaz: yalnızca zaten derlenmediği bilinen
// kod için çağrılır.
function locateJsSyntaxError(code) {
    return new Promise((resolve) => {
        const url = URL.createObjectURL(new Blob([`"use strict";${code}\n`], { type: 'text/javascript' }))
        const worker = new Worker(url)
        const finish = (line) => {
            clearTimeout(timer)
            worker.terminate()
            URL.revokeObjectURL(url)
            resolve(line)
        }
        const timer = setTimeout(() => finish(null), 1500)
        worker.onerror = (event) => {
            event.preventDefault()
            finish(event.lineno ? Math.min(event.lineno, code.split('\n').length) : null)
        }
    })
}

export function createEngine({ onStatus } = {}) {
    const slots = { js: null, python: null, java: null }
    let runCounter = 0
    let disposed = false
    let active = null // { lang, cancel } — aynı anda tek çalıştırma

    const setStatus = (lang, status) => { if (!disposed) onStatus?.(lang, status) }

    function drop(lang) {
        slots[lang]?.worker.terminate()
        slots[lang] = null
    }

    function acquire(lang) {
        if (slots[lang]) return slots[lang]
        const worker = CREATE_WORKER[lang]()
        const slot = { worker, onMessage: null, cancel: null }
        slots[lang] = slot
        setStatus(lang, 'loading')
        slot.ready = new Promise((resolve, reject) => {
            const fail = () => {
                clearTimeout(timer)
                if (slots[lang] === slot) drop(lang) // sıradaki deneme temiz worker'la başlar
                setStatus(lang, 'error')
                reject(new Error('load-failed'))
            }
            const timer = setTimeout(fail, LOAD_LIMIT_MS[lang])
            worker.onerror = (event) => { event.preventDefault?.(); fail() }
            worker.onmessage = ({ data }) => {
                if (data?.type === 'ready') {
                    clearTimeout(timer)
                    worker.onerror = (event) => { event.preventDefault?.(); slot.cancel?.('crashed') }
                    setStatus(lang, 'ready')
                    resolve()
                } else if (data?.type === 'load-error') fail()
                else slot.onMessage?.(data)
            }
        })
        slot.ready.catch(() => {}) // önden ısıtmada bekleyen yok; hata durumla bildirilir
        return slot
    }

    /**
     * @returns {Promise<{ fatal?: object, logs?: string, results: object[], total: number, passed: number }>}
     */
    async function run({ problem, lang, code, visibleOnly, retried = false }) {
        const slot = acquire(lang)
        const mine = { slot, started: false }
        const cancelled = new Promise((resolve) => { mine.cancel = () => resolve('cancelled') })
        active = mine
        const loaded = await Promise.race([slot.ready.then(() => 'ready', () => 'failed'), cancelled])
        if (loaded === 'cancelled') return { cancelled: true }
        if (loaded === 'failed') return { fatal: { type: 'load-failed' }, results: [], total: 0, passed: 0 }
        mine.started = true

        const tests = materializeTests(problem, { visibleOnly })
        const runId = ++runCounter
        const results = tests.map((test) => ({ test, status: 'skipped' }))
        let current = 0

        const end = await new Promise((resolve) => {
            let timer = setTimeout(() => finish({ crashed: true }), START_LIMIT_MS)
            const finish = (value) => { clearTimeout(timer); slot.onMessage = null; slot.cancel = null; resolve(value) }
            slot.cancel = (reason) => finish({ [reason]: true })
            mine.cancel = () => finish({ cancelled: true })
            slot.onMessage = (message) => {
                if (message?.runId !== runId) return
                if (message.type === 'started') {
                    clearTimeout(timer)
                    timer = setTimeout(() => finish({ timeout: true }), TIME_LIMIT_MS[lang])
                } else if (message.type === 'engine-crash') finish({ engineCrash: true })
                else if (message.type === 'case') current = message.index
                else if (message.type === 'result') {
                    const { outcome, index } = message
                    results[index] = { test: tests[index], ...outcome, ...judge(problem, tests[index], outcome) }
                } else if (message.type === 'fatal') finish({ fatal: message.error, logs: message.logs })
                else if (message.type === 'done') finish({})
            }
            slot.worker.postMessage({ type: 'run', runId, code, spec: specFor(problem, lang), cases: tests.map((t) => t.args) })
        })

        if (active === mine) active = null
        if (end.cancelled || end.disposed) return { cancelled: true }

        if (end.engineCrash) {
            // Eski Chromium sürümlerinde Java derleyicisi birkaç kullanımdan sonra
            // çökebiliyor; temiz worker'da aynı kod sorunsuz derlenir.
            drop(lang)
            if (!retried) return run({ problem, lang, code, visibleOnly, retried: true })
            acquire(lang)
            return { fatal: { type: 'harness', code: 'runtime-crashed' }, results: [], total: 0, passed: 0 }
        }

        if (end.timeout || end.crashed) {
            drop(lang) // sonsuz döngü ancak worker öldürülerek durur
            results[current] = {
                ...results[current],
                status: end.timeout ? 'timeout' : 'error',
                ...(end.crashed ? { error: { type: 'harness', code: 'runtime-crashed' } } : {}),
            }
            // Python'un yeniden yüklenmesi sürer; kullanıcı düzeltirken arkada hazırlansın.
            if (!disposed) acquire(lang)
        }
        if (end.fatal?.type === 'syntax' && lang === 'js') end.fatal.line = await locateJsSyntaxError(code)

        return {
            fatal: end.fatal,
            logs: end.logs,
            results: end.fatal ? [] : results,
            total: tests.length,
            passed: results.filter((item) => item.status === 'pass').length,
        }
    }

    return {
        run,
        warm: (lang) => { acquire(lang) },
        /** Süren çalıştırmayı bırakır. Kod dönüyorsa worker öldürülür; yükleme sürüyorsa dokunulmaz. */
        cancel() {
            const running = active
            active = null
            if (!running) return
            running.cancel()
            if (!running.started) return
            const lang = Object.keys(slots).find((key) => slots[key] === running.slot)
            if (!lang) return
            drop(lang)
            acquire(lang)
        },
        dispose() {
            disposed = true
            active?.cancel()
            for (const lang of Object.keys(slots)) {
                slots[lang]?.cancel?.('disposed')
                drop(lang)
            }
        },
    }
}
