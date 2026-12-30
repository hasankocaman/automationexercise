import { useEffect, useRef, useState } from 'react'
import TopicHeader from '../TopicHeader'
import useKaranlikMod from '../../hooks/useKaranlikMod'
import useOdakModu from '../../hooks/useOdakModu'

function ScrollProgressBar() {
    const [progress, setProgress] = useState(0)
    useEffect(() => {
        const update = () => {
            const { scrollTop, scrollHeight, clientHeight } = document.documentElement
            setProgress(Math.min(100, (scrollTop / Math.max(1, scrollHeight - clientHeight)) * 100))
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        return () => window.removeEventListener('scroll', update)
    }, [])
    return (
        <div className="fixed left-0 right-0 top-0 z-[9999] h-[3px]" aria-hidden="true">
            <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
        </div>
    )
}

/** İki sayfanın ortak çerçevesi. Çocuk, tema bilgisini alan bir fonksiyondur. */
export function PracticeShell({ children }) {
    const [darkMode, setDarkMode] = useKaranlikMod()
    const [focusMode, setFocusMode] = useOdakModu()
    return (
        <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
            <ScrollProgressBar />
            <TopicHeader darkMode={darkMode} setDarkMode={setDarkMode} focusMode={focusMode} setFocusMode={setFocusMode} />
            <main className="mx-auto max-w-7xl px-3 py-5 pb-28 md:px-6 md:py-8 md:pb-28">
                {children(darkMode)}
            </main>
        </div>
    )
}

export const cardClass = (dark) => `rounded-lg border p-4 md:p-5 ${dark ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'}`
export const mutedClass = (dark) => (dark ? 'text-slate-300' : 'text-slate-600')
export const linkClass = (dark) => `font-semibold underline-offset-4 hover:underline ${dark ? 'text-emerald-300' : 'text-emerald-700'}`

export function buttonClass(dark, variant = 'secondary') {
    const base = 'min-h-10 rounded-lg px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60'
    if (variant === 'primary') return `${base} bg-emerald-700 text-white hover:bg-emerald-800`
    return `${base} border ${dark
        ? 'border-slate-600 bg-slate-800 text-slate-100 hover:border-slate-400'
        : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500'}`
}

const DIFFICULTY_CLASS = {
    easy: { dark: 'text-emerald-300 border-emerald-700', light: 'text-emerald-800 border-emerald-300' },
    medium: { dark: 'text-amber-300 border-amber-700', light: 'text-amber-800 border-amber-400' },
    hard: { dark: 'text-rose-300 border-rose-700', light: 'text-rose-800 border-rose-300' },
}

export function DifficultyBadge({ level, text, dark }) {
    return (
        <span className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-bold ${DIFFICULTY_CLASS[level][dark ? 'dark' : 'light']}`}>
            {text.difficulties[level]}
        </span>
    )
}

export function StatusBadge({ status, text, dark }) {
    const solved = status === 'solved'
    const tone = solved
        ? (dark ? 'text-emerald-300' : 'text-emerald-800')
        : mutedClass(dark)
    const icon = { solved: '✓', attempted: '◐', todo: '○' }[status]
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${tone}`} data-status={status}>
            <span aria-hidden="true">{icon}</span>{text.statuses[status]}
        </span>
    )
}

export function ProgressBar({ value, max, label }) {
    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            className="h-2 overflow-hidden rounded bg-slate-500/30"
        >
            <div className="h-full rounded bg-emerald-500" style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
        </div>
    )
}

function inline(text, dark) {
    return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) => {
        if (part.startsWith('`')) {
            return <code key={i} className={`rounded px-1 font-mono text-[0.9em] ${dark ? 'bg-slate-800 text-emerald-200' : 'bg-slate-100 text-emerald-900'}`}>{part.slice(1, -1)}</code>
        }
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
        return part
    })
}

/** Soru metni: boş satır paragraf, "- " madde; `kod` ve **vurgu**. */
export function RichText({ children, dark }) {
    return children.split('\n\n').map((block, i) => (
        block.startsWith('- ')
            ? (
                <ul key={i} className="my-3 list-disc space-y-1 pl-5">
                    {block.split('\n').map((line) => <li key={line}>{inline(line.slice(2), dark)}</li>)}
                </ul>
            )
            : <p key={i} className="my-3 leading-relaxed">{inline(block, dark)}</p>
    ))
}

export function CodeView({ code, lang, text }) {
    const [copied, setCopied] = useState(false)
    const ref = useRef(null)
    const prismLang = { js: 'javascript', python: 'python', java: 'java' }[lang]
    useEffect(() => { if (ref.current && window.Prism) window.Prism.highlightElement(ref.current) }, [])

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch { /* pano izni yok: kod seçilerek de kopyalanabilir */ }
    }

    return (
        <div className="overflow-hidden rounded-lg border border-slate-700 bg-[#111827]">
            <div className="flex justify-end border-b border-slate-700 px-2 py-1.5">
                <button type="button" onClick={copy} className="min-h-9 rounded bg-slate-800 px-3 text-xs font-bold text-slate-100 hover:bg-slate-700">
                    {copied ? text.copied : text.copy}
                </button>
            </div>
            <pre tabIndex={0} className="!m-0 overflow-x-auto !bg-transparent p-4 text-[13px] leading-relaxed text-slate-100">
                <code ref={ref} className={`language-${prismLang}`}>{code}</code>
            </pre>
        </div>
    )
}
