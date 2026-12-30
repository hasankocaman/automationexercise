import { PYODIDE_BASE_URL, createPyRuntime } from './pyRuntime.js'
import { runCases } from './runCases.js'

const post = self.postMessage.bind(self)
let runtime = null

self.onmessage = ({ data }) => {
    if (data?.type === 'run' && runtime) runCases(data, runtime, post)
}

async function load() {
    const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_BASE_URL}pyodide.mjs`)
    runtime = createPyRuntime(await loadPyodide({ indexURL: PYODIDE_BASE_URL }))
}

load().then(
    () => post({ type: 'ready' }),
    (error) => post({ type: 'load-error', message: String(error?.message || error) }),
)
