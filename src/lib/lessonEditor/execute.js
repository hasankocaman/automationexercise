// Ders editörlerindeki kodu çalıştıran saf işlevler (yalnızca worker'dan çağrılır).
// Dönüş: { output } ya da { error }.

// Sınırsız çıktı, süre dolmadan da sekmeyi boğar; fazlası kesilir.
const MAX_OUTPUT = 100_000
const clip = (text) => (text.length > MAX_OUTPUT ? `${text.slice(0, MAX_OUTPUT)}\n…` : text)

const messageOf = (error) => String(error?.message ?? error)

export function executeJs(code) {
    const logs = []
    let size = 0
    const push = (line) => {
        if (size > MAX_OUTPUT) return
        size += line.length + 1
        logs.push(line)
    }
    try {
        new Function('console', code)({
            log: (...a) => push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x))).join(' ')),
            error: (...a) => push('❌ ' + a.join(' ')),
        })
        return { output: clip(logs.join('\n')) }
    } catch (error) {
        return { error: messageOf(error) }
    }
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
