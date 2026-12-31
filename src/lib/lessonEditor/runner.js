// Ders editörlerinin ana thread tarafı. Kullanıcı kodu burada HİÇ çalışmaz:
// sonsuz döngü ancak worker öldürülerek durdurulabilir.

export const TIME_LIMIT_MS = { js: 3000, python: 5000, sql: 5000 }
const LOAD_LIMIT_MS = 300_000 // Python ~12 MB iner; yavaş bağlantıda indirme yarıda kesilmesin
const START_LIMIT_MS = 5000 // önceki kod arkada dönmeye devam ediyorsa worker hiç cevap veremez

const CREATE_WORKER = {
    js: () => new Worker(new URL('./js.worker.js', import.meta.url), { type: 'module' }),
    python: () => new Worker(new URL('./python.worker.js', import.meta.url), { type: 'module' }),
    sql: () => new Worker(new URL('./sql.worker.js', import.meta.url), { type: 'module' }),
}

const statuses = { js: 'idle', python: 'idle', sql: 'idle' } // idle | loading | ready | error
const slots = {}
const queues = {}
const listeners = new Set()
let counter = 0

export const getStatus = (lang) => statuses[lang]
export const subscribe = (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } }

function setStatus(lang, status) {
    statuses[lang] = status
    listeners.forEach((listener) => listener())
}

function drop(lang) {
    slots[lang]?.worker.terminate()
    delete slots[lang]
    setStatus(lang, 'idle')
}

function acquire(lang) {
    if (slots[lang]) return slots[lang]
    const slot = { worker: CREATE_WORKER[lang](), onMessage: null, onCrash: null }
    slots[lang] = slot
    setStatus(lang, 'loading')
    slot.ready = new Promise((resolve) => {
        const settle = (ok) => {
            clearTimeout(timer)
            if (!ok) drop(lang) // sıradaki deneme temiz worker'la başlar
            setStatus(lang, ok ? 'ready' : 'error')
            resolve(ok)
        }
        const timer = setTimeout(() => settle(false), LOAD_LIMIT_MS)
        slot.worker.onerror = (event) => { event.preventDefault?.(); settle(false) }
        slot.worker.onmessage = ({ data }) => {
            if (data?.type === 'ready') {
                // Kullanıcının zamanlayıcısından gelen geç hata çalıştırmayı bozmaz.
                slot.worker.onerror = (event) => event.preventDefault?.()
                settle(true)
            } else if (data?.type === 'load-error') settle(false)
            else slot.onMessage?.(data)
        }
    })
    return slot
}

export const warm = (lang) => { acquire(lang) }

async function execute(lang, payload, onProgress) {
    const slot = acquire(lang)
    if (!await slot.ready) return { loadFailed: true }
    const id = ++counter
    let partial = ''
    const result = await new Promise((resolve) => {
        let timer = setTimeout(() => resolve({ timeout: true }), START_LIMIT_MS)
        slot.onMessage = (message) => {
            if (message?.id !== id) return
            clearTimeout(timer)
            if (message.type === 'done') resolve(message.result)
            else {
                if (message.type === 'progress' && message.output !== partial) {
                    partial = message.output
                    onProgress?.(partial)
                }
                // Her haber süreyi yeniler: beklemek serbest, takılmak değil.
                timer = setTimeout(() => resolve({ timeout: true, output: partial }), TIME_LIMIT_MS[lang])
            }
        }
        slot.worker.postMessage({ id, ...payload })
    })
    slot.onMessage = null
    // JavaScript her seferinde temiz worker'da çalışır: await sonrasında dönen
    // bir döngü de böylece durur. Python'da değişkenler editörler arasında
    // paylaşıldığı ve yükleme pahalı olduğu için worker yalnızca takılınca ölür.
    if (result.timeout || lang === 'js') {
        drop(lang)
        acquire(lang)
    }
    return result
}

/** @returns {Promise<{ output?: string, error?: string, timeout?: true, stopped?: true, loadFailed?: true }>} */
export function runCode(lang, payload, onProgress) {
    const next = (queues[lang] || Promise.resolve()).then(() => execute(lang, payload, onProgress))
    queues[lang] = next.catch(() => {})
    return next
}
