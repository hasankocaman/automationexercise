import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { CATALOG, CATEGORIES, findInCatalog, practiceTitle } from '../../data/algorithmPractice/catalog'
import { localizeCode } from '../../data/algorithmPractice/schema'
import { createEngine } from '../../lib/algorithmPractice/engine'
import { usesAvoided } from '../../lib/algorithmPractice/judge'
import {
    clearDraft, completeProblem, isRevealed, isSolved, markAttempted, markRevealed,
    readDraft, readLang, readStatuses, writeDraft, writeLang,
} from '../../lib/algorithmPractice/progress'
import { formatInput, formatValue } from '../../lib/algorithmPractice/values'
import { setSeoOverride } from '../../lib/seoOverride'
import {
    CodeView, DifficultyBadge, PracticeShell, RichText, StatusBadge, buttonClass, cardClass, linkClass, mutedClass,
} from './parts'
import ResultPanel from './ResultPanel'
import { LANG_LABELS, uiText } from './uiText'

const CodeEditor = lazy(() => import('./CodeEditor'))

const BASE = '/advanced-algorithms/practice'
const LOADERS = import.meta.glob('../../data/algorithmPractice/problems/*.js', { import: 'default' })
const loadProblem = (id) => LOADERS[`../../data/algorithmPractice/problems/${id}.js`]()
const LANGS = ['js', 'python', 'java']
const TABS = ['problem', 'hints', 'solution']

/** Editör paketi inmezse sayfanın kalanı (soru, ipuçları) çalışmaya devam etsin. */
class EditorBoundary extends Component {
    state = { failed: false }
    static getDerivedStateFromError() { return { failed: true } }
    render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/** Klavyeyle ok tuşlarıyla gezilen sekme şeridi. */
function Tabs({ items, active, onSelect, label, idPrefix, dark }) {
    const move = (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!step) return
        event.preventDefault()
        const next = items[(items.findIndex((t) => t.key === active) + step + items.length) % items.length]
        onSelect(next.key)
        document.getElementById(`${idPrefix}-tab-${next.key}`)?.focus()
    }
    return (
        <div role="tablist" aria-label={label} onKeyDown={move} className={`flex gap-1 border-b ${dark ? 'border-slate-700' : 'border-slate-200'}`}>
            {items.map(({ key, name }) => {
                const selected = key === active
                return (
                    <button
                        key={key} type="button" role="tab" id={`${idPrefix}-tab-${key}`} aria-selected={selected}
                        aria-controls={`${idPrefix}-panel`} tabIndex={selected ? 0 : -1} onClick={() => onSelect(key)}
                        className={`no-hover-scale min-h-10 border-b-2 px-3 text-sm font-bold ${selected
                            ? (dark ? 'border-emerald-400 text-emerald-300' : 'border-emerald-700 text-emerald-800')
                            : `border-transparent ${mutedClass(dark)}`}`}
                    >
                        {name}
                    </button>
                )
            })}
        </div>
    )
}

function ProblemTab({ problem, lang, language, text, dark }) {
    return (
        <>
            <RichText dark={dark}>{problem.statement[language]}</RichText>

            <h2 className="mt-5 !text-lg font-bold">{text.examples}</h2>
            {problem.kind === 'class' && <p className={`mt-1 text-sm ${mutedClass(dark)}`}>{text.classOutput(formatValue(null, { lang }))}</p>}
            {problem.tests.filter((test) => test.visible).map((test, i) => (
                <div key={i} className={`mt-3 rounded-lg border p-3 text-sm ${dark ? 'border-slate-700 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="break-words font-mono"><strong className="font-sans">{text.input}:</strong> {formatInput(problem, test.args, { lang })}</div>
                    <div className="mt-1 break-words font-mono"><strong className="font-sans">{text.expected}:</strong> {formatValue(test.expected, { lang })}</div>
                    {test.note && <p className={`mt-2 ${mutedClass(dark)}`}>{test.note[language]}</p>}
                </div>
            ))}

            <h2 className="mt-5 !text-lg font-bold">{text.constraints}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {problem.constraints.map((item) => <li key={item.en}>{item[language]}</li>)}
                {problem.targetComplexity && <li><strong>{text.target}:</strong> {problem.targetComplexity}</li>}
            </ul>

            <div className={`mt-5 rounded-lg p-4 ${dark ? 'bg-emerald-950/60' : 'bg-emerald-50'}`}>
                <h2 className="!text-base font-bold">{text.qaTitle}</h2>
                <p className="mt-1 text-sm leading-relaxed">{problem.qaContext[language]}</p>
            </div>
        </>
    )
}

function HintsTab({ problem, shown, onShow, language, text, dark }) {
    return (
        <>
            <p className={`mt-3 text-sm ${mutedClass(dark)}`}>{text.hintsIntro}</p>
            <ol className="mt-3 grid gap-3" aria-live="polite">
                {problem.hints.slice(0, shown).map((hint, i) => (
                    <li key={i} className={`rounded-lg border p-3 ${dark ? 'border-slate-700 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
                        <strong className="text-sm">{text.hintLevels[i]}</strong>
                        <p className="mt-1 text-sm leading-relaxed">{hint[language]}</p>
                    </li>
                ))}
            </ol>
            {shown < problem.hints.length && (
                <button type="button" onClick={onShow} className={`mt-3 ${buttonClass(dark)}`}>
                    {text.showHint}: {text.hintLevels[shown]}
                </button>
            )}
        </>
    )
}

function SolutionTab({ problem, unlocked, onReveal, onCancel, language, text, dark }) {
    const [codeLang, setCodeLang] = useState(readLang)
    if (!unlocked) {
        return (
            <div className="mt-4" data-testid="solution-gate">
                <p className="leading-relaxed">{text.solutionGate}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={onCancel} className={buttonClass(dark, 'primary')}>{text.keepTrying}</button>
                    <button type="button" onClick={onReveal} className={buttonClass(dark)}>{text.revealSolution}</button>
                </div>
            </div>
        )
    }
    const { solution } = problem
    const code = localizeCode(solution[codeLang], problem, language)
    return (
        <div data-testid="solution">
            <h2 className="mt-4 !text-lg font-bold">{text.approach}</h2>
            <p className="mt-1 leading-relaxed">{solution.approach[language]}</p>
            <p className="mt-3 text-sm"><strong>{text.time}:</strong> {solution.time} · <strong>{text.space}:</strong> {solution.space}</p>
            <div className="mt-4">
                <Tabs
                    items={LANGS.map((key) => ({ key, name: LANG_LABELS[key] }))}
                    active={codeLang} onSelect={setCodeLang} label={text.codeLanguage} idPrefix="solution" dark={dark}
                />
                <div role="tabpanel" id="solution-panel" aria-labelledby={`solution-tab-${codeLang}`} className="mt-3">
                    <CodeView key={codeLang} code={code} lang={codeLang} text={text} />
                </div>
            </div>
            {solution.bruteForce && (
                <>
                    <h2 className="mt-5 !text-lg font-bold">{text.bruteForce}</h2>
                    <p className="mt-1 leading-relaxed">{solution.bruteForce[language]}</p>
                </>
            )}
        </div>
    )
}

function Workspace({ entry, problem, engine, runtimeStatus, language, text, dark }) {
    const { id } = entry
    const [tab, setTab] = useState('problem')
    const [hintsShown, setHintsShown] = useState(0)
    const [status, setStatus] = useState(() => readStatuses().get(id) || 'todo')
    const [revealed, setRevealed] = useState(() => isRevealed(id))
    const [lang, setLang] = useState(readLang)
    const [editorVersion, setEditorVersion] = useState(0)
    const [confirmReset, setConfirmReset] = useState(false)
    const [running, setRunning] = useState(false)
    const [run, setRun] = useState(null)

    const starterFor = (l) => localizeCode(problem.starter[l], problem, language)
    // Kod burada durur (depolama kapalı olsa da dil değişiminde kaybolmaz).
    const codeRef = useRef(null)
    if (!codeRef.current) {
        codeRef.current = Object.fromEntries(LANGS.map((key) => [key, readDraft(id, key) ?? starterFor(key)]))
    }

    useEffect(() => { if (lang !== 'js') engine.warm(lang) }, [engine, lang])
    useEffect(() => () => engine.cancel(), [engine])

    const changeCode = (value) => {
        codeRef.current[lang] = value
        writeDraft(id, lang, value) // her tuşta: dil düğmesi sayfayı yeniden yükler
    }

    const changeLang = (next) => {
        if (next === lang) return
        engine.cancel()
        setLang(next)
        writeLang(next)
        setRun(null)
        setConfirmReset(false)
    }

    const reset = () => {
        codeRef.current[lang] = starterFor(lang)
        clearDraft(id, lang)
        setEditorVersion((v) => v + 1)
        setConfirmReset(false)
        setRun(null)
    }

    const execute = async (mode) => {
        if (running) return
        setRunning(true)
        const report = await engine.run({ problem, lang, code: codeRef.current[lang], visibleOnly: mode === 'run' })
        setRunning(false)
        if (report.cancelled) return
        let award = null
        if (report.fatal?.type !== 'load-failed') {
            markAttempted(id)
            if (mode === 'submit' && !report.fatal && report.passed === report.total) {
                const already = isSolved(id)
                award = { already, xp: completeProblem(entry) }
            }
            setStatus(readStatuses().get(id) || (award ? 'solved' : 'attempted'))
        }
        setRun({ report, mode, lang, award, avoided: usesAvoided(problem, codeRef.current[lang], lang) })
    }

    const reveal = () => { markRevealed(id); setRevealed(true) }

    return (
        <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:items-start">
            <section className={`min-w-0 ${cardClass(dark)}`}>
                <div className="mb-2 flex flex-wrap items-center gap-3">
                    <DifficultyBadge level={entry.difficulty} text={text} dark={dark} />
                    <span className={`text-sm ${mutedClass(dark)}`}>{entry.categories.map((c) => CATEGORIES[c]).join(', ')}</span>
                    <span data-testid="problem-status"><StatusBadge status={status} text={text} dark={dark} /></span>
                </div>
                <Tabs items={TABS.map((key) => ({ key, name: text.tabs[key] }))} active={tab} onSelect={setTab} label={text.tabsLabel} idPrefix="problem" dark={dark} />
                <div role="tabpanel" id="problem-panel" aria-labelledby={`problem-tab-${tab}`}>
                    {tab === 'problem' && <ProblemTab {...{ problem, lang, language, text, dark }} />}
                    {tab === 'hints' && <HintsTab {...{ problem, language, text, dark }} shown={hintsShown} onShow={() => setHintsShown((n) => n + 1)} />}
                    {tab === 'solution' && (
                        <SolutionTab
                            {...{ problem, language, text, dark }}
                            unlocked={revealed || status === 'solved'} onReveal={reveal} onCancel={() => setTab('problem')}
                        />
                    )}
                </div>
            </section>

            <section className={`min-w-0 ${cardClass(dark)}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div role="group" aria-label={text.codeLanguage} className="flex flex-wrap gap-2">
                        {LANGS.map((key) => (
                            <button
                                key={key} type="button" aria-pressed={lang === key} onClick={() => changeLang(key)} data-testid={`lang-${key}`}
                                className={lang === key ? buttonClass(dark, 'primary') : buttonClass(dark)}
                            >
                                {LANG_LABELS[key]}
                            </button>
                        ))}
                    </div>
                    <button type="button" onClick={() => setConfirmReset(true)} disabled={running} className={buttonClass(dark)} data-testid="reset">{text.reset}</button>
                </div>

                {confirmReset && (
                    <div role="alert" className={`mb-3 rounded-lg border p-3 text-sm ${dark ? 'border-amber-700 bg-amber-950/40' : 'border-amber-400 bg-amber-50'}`}>
                        <p>{text.resetConfirm}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            <button type="button" onClick={reset} className={buttonClass(dark)} data-testid="reset-confirm">{text.resetYes}</button>
                            <button type="button" onClick={() => setConfirmReset(false)} className={buttonClass(dark)}>{text.cancel}</button>
                        </div>
                    </div>
                )}

                {lang !== 'js' && (
                    <div className={`mb-3 text-sm ${mutedClass(dark)}`} data-testid="runtime-status" data-state={runtimeStatus[lang]}>
                        <p role="status">
                            {text.runtimeStatus[lang][runtimeStatus[lang]] || text.runtimeStatus[lang].loading}
                        </p>
                        {runtimeStatus[lang] === 'error' && (
                            <button type="button" onClick={() => engine.warm(lang)} className={`mt-2 ${buttonClass(dark)}`} data-testid="runtime-retry">{text.retry}</button>
                        )}
                    </div>
                )}

                <EditorBoundary fallback={<p role="alert" className="font-semibold">{text.editorFailed}</p>}>
                    <Suspense fallback={<div className="flex min-h-[18rem] items-center justify-center rounded-lg bg-[#111827] text-sm text-slate-300">{text.editorLoading}</div>}>
                        <CodeEditor
                            key={`${lang}-${editorVersion}`} initialCode={codeRef.current[lang]} lang={lang}
                            label={text.editorLabel(LANG_LABELS[lang])} describedBy="editor-hint"
                            onChange={changeCode} onRun={() => execute('run')}
                        />
                    </Suspense>
                </EditorBoundary>
                <p id="editor-hint" className={`mt-2 text-xs ${mutedClass(dark)}`}>{text.editorHint}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => execute('run')} disabled={running} className={buttonClass(dark)} data-testid="run">{text.run}</button>
                    <button type="button" onClick={() => execute('submit')} disabled={running} className={buttonClass(dark, 'primary')} data-testid="submit">{text.submit}</button>
                </div>
                <p className={`mt-2 text-xs ${mutedClass(dark)}`}>{text.runHint} {text.draftNote}</p>

                <ResultPanel {...{ run, running, problem, language, text, dark }} onRetry={() => execute(run.mode)} />
            </section>
        </div>
    )
}

function ProblemNav({ id, text, dark }) {
    const index = CATALOG.findIndex((item) => item.id === id)
    const previous = CATALOG[index - 1]
    const next = CATALOG[index + 1]
    const item = (target, label) => (target
        ? <Link to={`${BASE}/${target.id}`} className={`py-2 ${linkClass(dark)}`}>{label(target.title)}</Link>
        : <span />)
    return (
        <nav aria-label={text.problemNav} className="mt-6 flex flex-wrap justify-between gap-3">
            {item(previous, text.previous)}
            {item(next, text.next)}
        </nav>
    )
}

function ProblemView({ slug, engine, runtimeStatus, language, text, dark }) {
    const entry = findInCatalog(slug)
    const [problem, setProblem] = useState(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        if (!entry) return undefined
        let alive = true
        loadProblem(entry.id).then((data) => { if (alive) setProblem(data) }, () => { if (alive) setFailed(true) })
        return () => { alive = false }
    }, [entry])

    useEffect(() => {
        const path = window.location.pathname
        if (!entry) setSeoOverride({ path, title: `${text.notFound} | LearnQA.dev`, description: text.notFoundText })
        else if (problem) setSeoOverride({ path, title: practiceTitle(entry.title, language), description: problem.summary[language] })
    }, [entry, problem, language, text])

    return (
        <>
            <Link to={BASE} className={linkClass(dark)}>{text.backToList}</Link>
            <h1 className="mt-3 font-black">{entry ? entry.title : text.notFound}</h1>
            {!entry && <p className="mt-2">{text.notFoundText}</p>}
            {entry && !problem && <p role="status" className="mt-4">{failed ? text.problemLoadFailed : text.loadingProblem}</p>}
            {problem && (
                <>
                    {engine && <Workspace {...{ entry, problem, engine, runtimeStatus, language, text, dark }} />}
                    <ProblemNav id={entry.id} text={text} dark={dark} />
                    {problem.relatedSection && (
                        <p className="mt-3">
                            <Link to={`/advanced-algorithms/${problem.relatedSection}`} className={linkClass(dark)}>{text.relatedSection}</Link>
                        </p>
                    )}
                </>
            )}
        </>
    )
}

export default function AlgorithmProblemPage() {
    const { slug } = useParams()
    const { language } = useLanguage()
    const text = uiText(language)
    // Motor sorular arasında yaşar: Python her soruda yeniden yüklenmesin.
    const [engine, setEngine] = useState(null)
    const [runtimeStatus, setRuntimeStatus] = useState({})

    useEffect(() => {
        const created = createEngine({ onStatus: (lang, status) => setRuntimeStatus((all) => ({ ...all, [lang]: status })) })
        setEngine(created)
        return () => created.dispose()
    }, [])

    return (
        <PracticeShell>
            {(dark) => <ProblemView key={slug} {...{ slug, engine, runtimeStatus, language, text, dark }} />}
        </PracticeShell>
    )
}
