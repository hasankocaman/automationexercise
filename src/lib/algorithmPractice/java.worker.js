import { createJavaRuntime } from './javaRuntime.js'

const post = self.postMessage.bind(self)
const BASE = new URL('/vendor/teavm/', self.location.origin).href
let runtime = null

async function readFile(name) {
    const response = await fetch(BASE + name)
    if (!response.ok) throw new Error(`${name}: ${response.status}`)
    return new Int8Array(await response.arrayBuffer())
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
