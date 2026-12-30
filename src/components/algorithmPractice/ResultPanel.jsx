import { formatInput, formatValue, toSnake } from '../../lib/algorithmPractice/values'
import { TIME_LIMIT_MS } from '../../lib/algorithmPractice/engine'
import { buttonClass, mutedClass } from './parts'

const STATUS = {
    pass: { icon: '✓', label: 'passed', dark: 'text-emerald-300', light: 'text-emerald-800' },
    fail: { icon: '✗', label: 'failed', dark: 'text-rose-300', light: 'text-rose-800' },
    error: { icon: '!', label: 'errored', dark: 'text-rose-300', light: 'text-rose-800' },
    timeout: { icon: '⏱', label: 'timedOut', dark: 'text-amber-300', light: 'text-amber-800' },
    skipped: { icon: '–', label: 'skipped', dark: 'text-slate-400', light: 'text-slate-600' },
}

function Field({ label, children, dark, testId }) {
    return (
        <div className="mt-2">
            <div className={`text-xs font-bold ${mutedClass(dark)}`}>{label}</div>
            <pre data-testid={testId} className={`mt-1 max-h-48 overflow-auto whitespace-pre-wrap break-words rounded p-2 font-mono text-[13px] ${dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>{children}</pre>
        </div>
    )
}

const errorLabel = (error, text) => ({ syntax: text.syntaxError, compile: text.compileError }[error.type] || text.runtimeError)
const isStackError = (error) => /RecursionError|StackOverflowError/.test(error.name) || /call stack|too much recursion/i.test(error.message || '')

function ErrorText({ error, text, dark }) {
    if (error.type === 'harness') return <p className="mt-2 text-sm font-semibold">{text.harness[error.code]?.(error.detail) || error.code}</p>
    return (
        <div className="mt-2" data-testid="error-text">
            <p className="text-sm font-bold">
                {errorLabel(error, text)}
                {error.line ? `, ${text.line(error.line)}` : ''}
            </p>
            <pre className={`mt-1 whitespace-pre-wrap break-words rounded p-2 font-mono text-[13px] ${dark ? 'bg-slate-950 text-rose-200' : 'bg-rose-50 text-rose-900'}`}>{[error.name, String(error.message).slice(0, 600)].filter(Boolean).join(': ')}</pre>
            {isStackError(error) && <p className="mt-1 text-sm">{text.stackLimit}</p>}
        </div>
    )
}

function firstDiff({ problem, item, lang, text }) {
    const { test, value, diffIndex } = item
    if (!(diffIndex >= 0)) return null
    const [names, args] = test.args
    const name = lang === 'python' && diffIndex > 0 ? toSnake(names[diffIndex]) : names[diffIndex]
    const show = (v) => formatValue(v, { lang })
    const call = `${name}(${args[diffIndex].map(show).join(', ')})`
    return `${text.firstDiff(diffIndex)}, ${call}. ${text.expected}: ${show(test.expected[diffIndex])}. ${text.actual}: ${show(value[diffIndex])}`
}

function TestCase({ item, index, open, problem, lang, language, text, dark }) {
    const { test, status, value, error, logs, hint } = item
    const look = STATUS[status]
    const diff = status === 'fail' ? firstDiff({ problem, item, lang, text }) : null
    return (
        <details open={open} data-testid="test-case" data-result={status} className={`rounded-lg border ${dark ? 'border-slate-700' : 'border-slate-200'}`}>
            <summary className="min-h-10 cursor-pointer px-3 py-2 text-sm">
                <span className={`font-bold ${dark ? look.dark : look.light}`}><span aria-hidden="true">{look.icon}</span> {text[look.label]}</span>
                {' · '}{text.test} {index + 1}: {test.label[language]}
            </summary>
            <div className="px-3 pb-3">
                {status === 'timeout' && <p className="text-sm font-semibold">{text.timeout(TIME_LIMIT_MS[lang] / 1000)}</p>}
                {status !== 'pass' && !test.visible && (
                    <p className="text-sm"><strong>{text.checks}:</strong> {test.label[language]}</p>
                )}
                {error && <ErrorText error={error} text={text} dark={dark} />}
                <Field label={text.input} dark={dark} testId="test-input">{formatInput(problem, test.args, { lang })}</Field>
                {test.generated && <p className={`mt-1 text-xs ${mutedClass(dark)}`}>{text.generatedInput}</p>}
                <Field label={text.expected} dark={dark} testId="test-expected">{formatValue(test.expected, { lang })}</Field>
                {(status === 'pass' || status === 'fail') && (
                    <Field label={text.actual} dark={dark} testId="test-actual">
                        {value === undefined ? text.noValue : formatValue(value, { lang })}
                    </Field>
                )}
                {diff && <p className="mt-2 break-words text-sm font-semibold">{diff}</p>}
                {hint && <p className="mt-2 text-sm font-semibold">{text.hints[hint]}</p>}
                {logs && <Field label={text.output} dark={dark} testId="test-logs">{logs}</Field>}
            </div>
        </details>
    )
}

export function summarize(run, text) {
    if (!run) return ''
    const { report, mode, award } = run
    if (report.fatal) {
        const { fatal } = report
        if (fatal.type === 'load-failed') return run.lang === 'js' ? text.engineFailed : text.runtimeStatus[run.lang].error
        if (fatal.type === 'harness') return text.harness[fatal.code]?.(fatal.detail) || fatal.code
        const label = errorLabel(fatal, text)
        return fatal.line ? `${label}, ${text.line(fatal.line)}` : label
    }
    const { passed, total } = report
    if (passed < total) {
        const stopped = report.results.some((item) => item.status === 'timeout')
        return `${stopped ? `${text.timedOut}. ` : ''}${text.somePassed(passed, total)}`
    }
    if (mode === 'run') return text.allPassedRun(total)
    return `${text.allPassedSubmit(total)} ${award.xp > 0 ? text.xpEarned(award.xp) : award.already ? text.xpAlready : text.xpRevealed}`
}

export default function ResultPanel({ run, running, problem, language, text, dark, onRetry }) {
    const fatal = run?.report.fatal
    const results = run?.report.results || []
    const firstBad = results.findIndex((item) => item.status !== 'pass')
    const ok = run && !fatal && firstBad === -1
    const summaryTone = !run || running ? mutedClass(dark)
        : ok ? (dark ? 'text-emerald-300' : 'text-emerald-800') : (dark ? 'text-rose-300' : 'text-rose-800')

    return (
        <section aria-labelledby="results-heading" className="mt-5">
            <h2 id="results-heading" className="!text-lg font-bold">{text.results}</h2>
            {/* Kalıcı canlı bölge: ekran okuyucu yalnızca özeti duyar, bütün listeyi değil. */}
            <p role="status" data-testid="result-summary" className={`mt-1 font-semibold ${summaryTone}`}>
                {running ? text.running : run ? summarize(run, text) : text.resultsEmpty}
            </p>
            {!running && run?.avoided && (
                <p data-testid="avoid-warning" className={`mt-1 text-sm ${dark ? 'text-amber-300' : 'text-amber-800'}`}>{problem.avoid.message[language]}</p>
            )}
            {!running && fatal && (
                <div className="mt-2">
                    {['syntax', 'compile', 'runtime'].includes(fatal.type) && <ErrorText error={fatal} text={text} dark={dark} />}
                    {fatal.type === 'load-failed' && <button type="button" onClick={onRetry} className={buttonClass(dark)}>{text.retry}</button>}
                    {run.report.logs && <Field label={text.output} dark={dark}>{run.report.logs}</Field>}
                </div>
            )}
            {!running && results.length > 0 && (
                <div className="mt-3 grid gap-2">
                    {results.map((item, i) => (
                        <TestCase
                            key={i} item={item} index={i} open={i === firstBad} problem={problem}
                            lang={run.lang} language={language} text={text} dark={dark}
                        />
                    ))}
                </div>
            )}
        </section>
    )
}
