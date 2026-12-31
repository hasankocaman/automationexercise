// Ders editörlerindeki kodu çalıştıran saf işlevler (yalnızca worker'dan çağrılır).
// Dönüş: { output } ya da { error }; JavaScript'te hatadan önceki çıktı da gelir.

// Sınırsız çıktı, süre dolmadan da sekmeyi boğar; fazlası kesilir.
const MAX_OUTPUT = 100_000
const clip = (text) => (text.length > MAX_OUTPUT ? `${text.slice(0, MAX_OUTPUT)}\n…` : text)

const messageOf = (error) => String(error?.message ?? error)

// Bekleyen zamanlayıcı ya da istek kalmayınca kod bitmiş sayılır; hiç
// durdurulmayan bir setInterval ise bu süre sonunda kesilir.
export const ASYNC_LIMIT_MS = 5000
const PROGRESS_MS = 100
const SETTLE_MS = 30 // yakalanmamış promise hatası mikrotasklardan SONRA bildirilir; ondan önce bitirme
const FETCH_BODY_MS = 500 // cevap geldikten sonra .json()/.text() okuması için pay

/** Worker'ın genel zamanlayıcılarını sayarak "bekleyen iş var mı?" sorusunu cevaplar. */
function trackAsyncWork(scope, onSettled) {
    // Yerel işlevler scope'a bağlanmalı: başka bir nesne üstünden çağrılırsa tarayıcı reddeder.
    const later = scope.setTimeout.bind(scope)
    const every = scope.setInterval.bind(scope)
    const cancelLater = scope.clearTimeout.bind(scope)
    const cancelEvery = scope.clearInterval.bind(scope)
    const request = scope.fetch?.bind(scope)
    const pending = new Set()
    const release = (key) => { pending.delete(key); later(onSettled, SETTLE_MS) }
    const call = (handler, args) => (typeof handler === 'function' ? handler(...args) : (0, eval)(handler))

    scope.setTimeout = (handler, delay, ...args) => {
        const id = later(() => { try { call(handler, args) } finally { release(id) } }, delay)
        pending.add(id)
        return id
    }
    scope.setInterval = (handler, delay, ...args) => {
        const id = every(() => call(handler, args), delay)
        pending.add(id)
        return id
    }
    scope.clearTimeout = scope.clearInterval = (id) => { cancelLater(id); cancelEvery(id); release(id) }
    if (request) {
        scope.fetch = (...args) => {
            const key = {}
            pending.add(key)
            const response = request(...args)
            const done = () => later(() => release(key), FETCH_BODY_MS)
            response.then(done, done)
            return response
        }
    }
    return { later, every, isIdle: () => pending.size === 0 }
}

/**
 * Kodu çalıştırır ve setTimeout / await sonrasında yazılan satırları da bekler.
 * Global zamanlayıcıları değiştirdiği için her çalıştırma temiz worker ister.
 * @returns {Promise<{ output: string, error?: string, stopped?: true }>}
 */
export function executeJs(code, onProgress, scope = self) {
    const logs = []
    let size = 0
    const push = (line) => {
        if (size > MAX_OUTPUT) return
        size += line.length + 1
        logs.push(line)
    }
    const text = () => clip(logs.join('\n'))

    return new Promise((resolve) => {
        const finish = (extra) => resolve({ output: text(), ...extra })
        const work = trackAsyncWork(scope, () => { if (work.isIdle()) finish() })
        const failWith = (event, error) => { event.preventDefault(); finish({ error: messageOf(error) }) }
        scope.addEventListener('error', (event) => failWith(event, event.error ?? event.message))
        scope.addEventListener('unhandledrejection', (event) => failWith(event, event.reason))

        try {
            new Function('console', code)({
                log: (...a) => push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x))).join(' ')),
                error: (...a) => push('❌ ' + a.join(' ')),
            })
        } catch (error) {
            return finish({ error: messageOf(error) })
        }
        onProgress(text())
        // Düzenli haber, ana thread'e worker'ın döngüde takılmadığını da söyler.
        work.every(() => onProgress(text()), PROGRESS_MS)
        work.later(() => finish({ stopped: true }), ASYNC_LIMIT_MS)
        work.later(() => { if (work.isIdle()) finish() }, SETTLE_MS)
        return undefined
    })
}

export function executePython(pyodide, code) {
    try {
        pyodide.runPython('import sys, io\nsys.stdout = io.StringIO()')
        pyodide.runPython(code)
        return { output: clip(pyodide.runPython('sys.stdout.getvalue()') || '') }
    } catch (error) {
        return { error: clip(messageOf(error)) }
    }
}

export function executeSql(SQL, code, schema) {
    const db = new SQL.Database()
    try {
        if (schema) db.run(schema)
        const results = db.exec(code.trim())
        if (!results.length) return { output: '✅ Query executed. No rows returned.' }
        const { columns, values } = results[0]
        const colWidths = columns.map((c, i) => values.reduce((w, r) => Math.max(w, String(r[i] ?? '').length), c.length))
        const pad = (s, w) => String(s ?? '').padEnd(w)
        const sep = colWidths.map((w) => '-'.repeat(w)).join('-+-')
        const header = columns.map((c, i) => pad(c, colWidths[i])).join(' | ')
        const rows = values.map((r) => r.map((v, i) => pad(v, colWidths[i])).join(' | ')).join('\n')
        return { output: clip(`${header}\n${sep}\n${rows}\n\n(${values.length} row${values.length !== 1 ? 's' : ''})`) }
    } catch (error) {
        return { error: messageOf(error) }
    } finally {
        db.close()
    }
}
