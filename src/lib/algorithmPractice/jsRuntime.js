// Kullanıcının JavaScript kodunu çalıştırır. Tarayıcıda YALNIZCA worker içinden
// çağrılır; Node'daki denetim script'i de aynı fonksiyonları kullanır.
import {
    GraphNode, HarnessError, ListNode, TreeNode, buildArg, buildArgs, formatValue, readResult, toPlain,
} from './values.js'

const SOURCE_NAME = 'user-code.js'
const MAX_LOG_CHARS = 4000
const now = () => performance.now()

export function createLogSink() {
    let text = ''
    let cut = false
    return {
        write(line) {
            if (cut) return
            if (text.length + line.length > MAX_LOG_CHARS) {
                text += `${line.slice(0, MAX_LOG_CHARS - text.length)}…`
                cut = true
            } else text += `${line}\n`
        },
        read: () => text.replace(/\n$/, ''),
    }
}

function wrap(code, names) {
    const exports = names.map((n) => `${JSON.stringify(n)}: typeof ${n} === 'undefined' ? undefined : ${n}`)
    // Önek kullanıcının İLK satırıyla aynı satırda: satır numarası kaymaz.
    return new Function(`"use strict";${code}\n;return {${exports.join(',')}}\n//# sourceURL=${SOURCE_NAME}`)
}

const stackLine = (error) => {
    const match = new RegExp(`${SOURCE_NAME}:(\\d+)`).exec(String(error?.stack || ''))
    return match ? Number(match[1]) : null
}

// Function gövdesinin kaç satır aşağıdan başladığı motora göre değişir; varsaymak
// yerine bilinen bir hatayla ölçülür.
let lineOffset = null
function measureOffset() {
    if (lineOffset === null) {
        try { wrap('throw new Error()', [])() } catch (error) { lineOffset = (stackLine(error) ?? 1) - 1 }
    }
    return lineOffset
}

function describeError(error) {
    if (error instanceof HarnessError) return { type: 'harness', code: error.code, detail: error.detail }
    const line = stackLine(error)
    return {
        type: 'runtime',
        name: error?.name || 'Error',
        message: error instanceof Error ? error.message : `throw ${formatValue(toPlain(error))}`,
        line: line === null ? null : Math.max(1, line - measureOffset()),
    }
}

/** Yalnızca sözdizimi denetimi; kod çalışmaz. */
export function findSyntaxError(code) {
    try {
        new Function(`"use strict";${code}\n`)
        return null
    } catch (error) {
        // Tarayıcı burada satır vermez; satırı engine.js ayrıca bulur.
        return { type: 'syntax', name: error.name, message: error.message, line: null }
    }
}

function callProblem(spec, exported, load, args) {
    const names = [].concat(spec.entry)
    for (const name of names) {
        if (typeof exported[name] !== 'function') throw new HarnessError('missing-entry', name)
    }

    if (spec.kind === 'class') {
        const [ops, opArgs] = args
        const Target = exported[names[0]]
        const instance = new Target(...opArgs[0])
        const out = [null]
        for (let i = 1; i < ops.length; i++) {
            if (typeof instance[ops[i]] !== 'function') throw new HarnessError('missing-method', ops[i])
            out.push(toPlain(instance[ops[i]](...opArgs[i])))
        }
        return { value: out }
    }

    if (spec.kind === 'codec') {
        const type = spec.params[0].type
        const encoded = exported[names[0]](buildArg(type, args[0]))
        // decode taze yüklenen kodda koşar: girdiyi global değişkende saklamak geçmesin.
        // Ara biçim serbest ama METİN olmalı; yoksa girdiyi aynen döndürmek geçerdi.
        if (typeof encoded !== 'string') throw new HarnessError('encode-not-string', names[0])
        return { value: readResult(type, load()[names[1]](encoded)) }
    }

    const built = buildArgs(spec.params, args)
    const returned = exported[names[0]](...built)
    if (spec.output === 'arg0') {
        return { value: readResult(spec.params[0].type, built[0]), returned: returned !== undefined }
    }
    return { value: readResult(spec.returns || 'json', returned, built) }
}

/** Tek test. Kod her testte yeniden yüklenir: üst seviye değişkenler taşınmaz. */
export function runJsTest(code, spec, args) {
    const sink = createLogSink()
    const realConsole = globalThis.console
    const write = (...items) => sink.write(items
        .map((item) => (typeof item === 'string' ? item : formatValue(toPlain(item))))
        .join(' '))
    globalThis.ListNode = ListNode
    globalThis.TreeNode = TreeNode
    globalThis.Node = GraphNode
    globalThis.console = { ...realConsole, log: write, info: write, warn: write, error: write, debug: write }

    const started = now()
    let phase = 'load'
    try {
        const load = wrap(code, [].concat(spec.entry))
        const first = load()
        phase = 'call'
        const result = callProblem(spec, first, load, args)
        return { ...result, logs: sink.read(), ms: now() - started }
    } catch (error) {
        const described = describeError(error)
        return {
            error: described,
            fatal: phase === 'load' || described.code === 'missing-entry',
            logs: sink.read(),
            ms: now() - started,
        }
    } finally {
        globalThis.console = realConsole
    }
}
