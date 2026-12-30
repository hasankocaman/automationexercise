import { createJavaRuntime } from './javaRuntime.js'

const post = self.postMessage.bind(self)
const BASE = new URL('/vendor/teavm/', self.location.origin).href
let runtime = null

async function readFile(name) {
    const response = await fetch(BASE + name)
    if (!response.ok) throw new Error(`${name}: ${response.status}`)
    const bytes = new Int8Array(await response.arrayBuffer())
    return name === 'compiler.wasm' ? unshared(bytes) : bytes
}

// Eski Chromium (143'te ölçüldü) derleyiciyi ısındıkça hatalı optimize edip
// çökertiyor. Tarayıcı aynı baytlı WebAssembly'nin optimize kodunu worker'lar
// arasında paylaştığı için temiz worker da çöküyordu. Sona eklenen, anlamı
// olmayan rastgele bölüm her worker'a kendi kopyasını verir.
function unshared(bytes) {
    const section = [0, 10, 1, 120, ...crypto.getRandomValues(new Uint8Array(8))] // id, boy, ad boyu, "x", rastgele
    const copy = new Int8Array(bytes.length + section.length)
    copy.set(bytes)
    copy.set(section, bytes.length)
    return copy
}

async function run({ runId, code, spec, cases }) {
    let error
    try {
        error = await runtime.compile(code, spec)
    } catch {
        // Derleyicinin kendisi çöktü (kullanıcının kodu değil): ana thread yeni worker'la bir kez daha dener.
        return post({ type: 'engine-crash', runId })
    }
    if (error) return post({ type: 'fatal', runId, error, logs: '' })
    post({ type: 'started', runId }) // süre derlemeden SONRA başlar
    for (let index = 0; index < cases.length; index++) {
        post({ type: 'case', runId, index })
        post({ type: 'result', runId, index, outcome: await runtime.runTest(cases[index]) })
    }
    return post({ type: 'done', runId })
}

self.onmessage = ({ data }) => { if (data?.type === 'run' && runtime) run(data) }

async function start() {
    const { load } = await import(/* @vite-ignore */ `${BASE}compiler.wasm-runtime.js`)
    runtime = await createJavaRuntime(load, readFile)
}

start().then(
    () => post({ type: 'ready' }),
    (error) => post({ type: 'load-error', message: String(error?.message || error) }),
)
