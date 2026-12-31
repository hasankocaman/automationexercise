import { PYODIDE_BASE_URL } from '../algorithmPractice/pyRuntime.js'
import { executePython } from './execute.js'
import { serve } from './serve.js'

serve(async () => {
    const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_BASE_URL}pyodide.mjs`)
    const pyodide = await loadPyodide({ indexURL: PYODIDE_BASE_URL })
    return ({ code }) => executePython(pyodide, code)
})
