// src/components/RoadmapButton.jsx
//
// Site genelindeki 🗺️ düğmesi: kullanıcı hangi sayfada olursa olsun yol
// haritasını TEK tıkla görür (kullanıcı kararı, 2026-12-23). Sayfadan çıkmaz;
// sağdan açılan bir panel gösterir.
//
//   • Kişisel haritası varsa: haritanın adımları, tamamlananlar ✓, sıradaki
//     ders vurgulu, şu an bulunduğu ders "Buradasın" etiketli.
//   • Haritası yoksa: sitenin 10 adımlık öğrenme yolu + "Kişisel Yol Haritanı
//     Oluştur" düğmesi.
//
// Veriyi yalnızca OKUR (harita kaydı ve tamamlanan dersler); hiçbir şey yazmaz.
// Panel her açılışta veriyi yeniden okur — başka bir sekmede ders bitirilmişse
// eski durum gösterilmez.
//
// App.jsx'te TEK YERDE render edilir (🏠 ile aynı ilke). Konum: sağ alt yığının
// en üstü — sohbet 16–56 px, yorumlar 80–120 px, 🏠 144–188 px, 🗺️ 200–244 px.
// /qa-shop* sayfalarında render edilmez: orası bir otomasyon hedefidir.

import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import SiteTour from './SiteTour'
import { readMentorProfile, getLocalCompletedRoutes } from '../utils/careerMapProfile'
import { GUIDED_STAGES, lessonTitle, locateRoute, readGuidedPreference, stageLabel, stageProgress } from '../utils/guidedLearningPath'
import { basePathOf } from '../utils/sectionRoutes'

const HARIC = ['/qa-shop']

function readDarkMode() {
    try {
        const saved = localStorage.getItem('darkMode')
        return saved !== null ? JSON.parse(saved) : true
    } catch {
        return true
    }
}

function readRoadmap() {
    let completed = new Set()
    try { completed = getLocalCompletedRoutes() } catch { /* localStorage kapalı olabilir */ }
    const profile = readMentorProfile()
    const nodes = Array.isArray(profile?.nodes) ? profile.nodes : []
    return { nodes, completed }
}

export default function RoadmapButton() {
    const { language } = useLanguage()
    const isTr = language === 'tr'
    const { pathname } = useLocation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const closeRef = useRef(null)
    const buttonRef = useRef(null)

    const close = useCallback(() => {
        setOpen(false)
        // Odak, paneli açan düğmeye geri döner (klavye kullanıcısı yerini kaybetmez).
        requestAnimationFrame(() => buttonRef.current?.focus())
    }, [])

    // Sayfa değişince panel kapanır (panelden bir derse gidildiğinde).
    useEffect(() => { setOpen(false) }, [pathname])

    useEffect(() => {
        if (!open) return undefined
        const onKey = (e) => { if (e.key === 'Escape') close() }
        window.addEventListener('keydown', onKey)
        closeRef.current?.focus()
        return () => window.removeEventListener('keydown', onKey)
    }, [open, close])

    const yol = pathname.replace(/\/+$/, '') || '/'
    if (HARIC.some((p) => yol === p || yol.startsWith(`${p}-`) || yol.startsWith(`${p}/`))) return null

    const toggle = () => {
        if (open) { close(); return }
        setData(readRoadmap())
        setOpen(true)
    }

    const darkMode = readDarkMode()
    const here = basePathOf(yol)
    const etiket = isTr ? 'Yol haritanı göster' : 'Show your roadmap'

    const panelBg = darkMode ? 'bg-[#0F172A] border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
    const muted = darkMode ? 'text-slate-400' : 'text-slate-500'
    const rowHover = darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                data-testid="roadmap-btn"
                data-floating="button"
                onClick={toggle}
                aria-label={etiket}
                title={etiket}
                aria-expanded={open}
                aria-controls="roadmap-panel"
                className="fixed bottom-[200px] right-4 z-[998] flex h-11 w-11 items-center justify-center rounded-full bg-[#0F766E] text-xl text-white shadow-lg shadow-teal-700/30 ring-2 ring-white/70 transition hover:scale-110 hover:bg-[#115E59] focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
            >
                <span aria-hidden="true">🗺️</span>
            </button>

            {open && data && (
                <div className="fixed inset-0 z-[1001]" data-testid="roadmap-overlay">
                    <div className="absolute inset-0 bg-slate-950/50" onClick={close} aria-hidden="true" />
                    <aside
                        id="roadmap-panel"
                        data-testid="roadmap-panel"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="roadmap-panel-title"
                        className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l shadow-2xl ${panelBg}`}
                    >
                        <div className={`flex items-center justify-between gap-2 border-b px-4 py-3 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                            <h2 id="roadmap-panel-title" className="text-base font-bold">
                                🗺️ {data.nodes.length > 0
                                    ? (isTr ? 'Kişisel Yol Haritan' : 'Your Personal Roadmap')
                                    : (isTr ? 'Öğrenme Yolu' : 'Learning Path')}
                            </h2>
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={close}
                                data-testid="roadmap-panel-close"
                                aria-label={isTr ? 'Paneli kapat' : 'Close panel'}
                                className={`min-h-[36px] min-w-[36px] rounded-lg text-sm ${muted} ${rowHover}`}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-3">
                            {data.nodes.length > 0
                                ? <PersonalMap nodes={data.nodes} completed={data.completed} here={here} isTr={isTr} muted={muted} rowHover={rowHover} darkMode={darkMode} />
                                : <GuidedPath completed={data.completed} here={here} isTr={isTr} muted={muted} rowHover={rowHover} darkMode={darkMode} />}
                        </div>

                        <div className={`border-t px-4 py-3 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                            <Link
                                to="/qa-mentor"
                                data-testid="roadmap-panel-cta"
                                className="!flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                            >
                                <span>
                                    {data.nodes.length > 0
                                        ? (isTr ? 'Haritanın tamamını aç' : 'Open your full roadmap')
                                        : (isTr ? 'Kişisel Yol Haritanı Oluştur' : 'Build Your Personal Roadmap')}
                                </span>
                                <span aria-hidden="true">→</span>
                            </Link>
                            <SiteTour className={`mt-2 w-full px-4 py-2 text-sm ${rowHover}`} />
                        </div>
                    </aside>
                </div>
            )}
        </>
    )
}

function HereBadge({ isTr }) {
    return (
        <span data-testid="roadmap-here" className="ml-auto flex-shrink-0 rounded-full bg-[#2563EB] px-2 py-0.5 text-[10px] font-bold text-white">
            {isTr ? 'Buradasın' : 'You are here'}
        </span>
    )
}

function PersonalMap({ nodes, completed, here, isTr, muted, rowHover, darkMode }) {
    const done = nodes.filter((n) => completed.has(n.route)).length
    const percent = Math.round((done / nodes.length) * 100)
    const nextRoute = nodes.find((n) => !completed.has(n.route))?.route || null

    return (
        <>
            <div className="mb-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={muted}>{isTr ? 'İlerleme' : 'Progress'}</span>
                    <span data-testid="roadmap-panel-progress">
                        {isTr ? `${done}/${nodes.length} adım · %${percent}` : `${done}/${nodes.length} steps · ${percent}%`}
                    </span>
                </div>
                <div className={`mt-1.5 h-1.5 overflow-hidden rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                    <div className="h-full rounded-full bg-[#0F766E]" style={{ width: `${percent}%` }} />
                </div>
            </div>
            <ol className="space-y-1">
                {nodes.map((n, i) => {
                    const isDone = completed.has(n.route)
                    const isNext = n.route === nextRoute
                    const title = (isTr ? n.title?.tr : n.title?.en) || lessonTitle(n.route, isTr)
                    return (
                        <li key={`${n.route}-${i}`}>
                            <Link
                                to={n.route}
                                data-testid="roadmap-node"
                                data-state={isDone ? 'done' : isNext ? 'next' : 'todo'}
                                className={`!flex items-center gap-2 rounded-lg px-2 py-2 text-sm ${rowHover} ${
                                    isNext ? (darkMode ? 'bg-blue-950/60 ring-1 ring-blue-700' : 'bg-blue-50 ring-1 ring-blue-200') : ''
                                }`}
                            >
                                <span aria-hidden="true" className="w-5 flex-shrink-0 text-center">
                                    {isDone ? '✅' : isNext ? '👉' : `${i + 1}.`}
                                </span>
                                <span className={`min-w-0 truncate ${isDone ? muted : ''} ${isNext ? 'font-bold' : ''}`}>
                                    {n.emoji ? `${n.emoji} ` : ''}{title}
                                </span>
                                {n.route === here && <HereBadge isTr={isTr} />}
                            </Link>
                        </li>
                    )
                })}
            </ol>
        </>
    )
}

// Bir adıma tıklayınca gidilecek ders: seçimli adımda kullanıcının seçtiği
// seçenek, sıralı adımda ilk bitmemiş ders, yoksa adımın ilk dersi.
function stageTarget(stage, completed) {
    if (stage.type === 'choice') {
        const pref = stage.prefKey ? readGuidedPreference(stage.prefKey) : null
        if (pref && stage.lessons.includes(pref)) return pref
        return stage.lessons.find((r) => completed.has(r)) || stage.lessons[0]
    }
    if (stage.type === 'sequence') return stage.lessons.find((r) => !completed.has(r)) || stage.lessons[0]
    return stage.lessons[0]
}

function GuidedPath({ completed, here, isTr, muted, rowHover, darkMode }) {
    const hereStage = locateRoute(here)?.stage?.id || null
    return (
        <>
            <p className={`mb-3 text-xs leading-relaxed ${muted}`}>
                {isTr
                    ? 'Henüz kişisel haritan yok. Sitenin önerdiği 10 adımlık yol aşağıda; 4 kısa soruyla sana özel haritanı oluşturabilirsin.'
                    : 'You have no personal roadmap yet. The site\'s 10-step path is below; answer 4 quick questions to build your own.'}
            </p>
            <ol className="space-y-1">
                {GUIDED_STAGES.map((stage) => {
                    const p = stageProgress(stage, completed)
                    return (
                        <li key={stage.id}>
                            <Link
                                to={stageTarget(stage, completed)}
                                data-testid="roadmap-stage"
                                data-state={p.done ? 'done' : 'todo'}
                                className={`!flex items-center gap-2 rounded-lg px-2 py-2 text-sm ${rowHover} ${
                                    stage.id === hereStage ? (darkMode ? 'bg-blue-950/60 ring-1 ring-blue-700' : 'bg-blue-50 ring-1 ring-blue-200') : ''
                                }`}
                            >
                                <span aria-hidden="true" className="w-5 flex-shrink-0 text-center">{p.done ? '✅' : '•'}</span>
                                <span className={`min-w-0 truncate ${p.done ? muted : ''}`}>{stageLabel(stage, isTr)}</span>
                                {stage.type === 'sequence' && p.total > 1 && !p.done && (
                                    <span className={`flex-shrink-0 text-[11px] ${muted}`}>{p.count}/{p.total}</span>
                                )}
                                {stage.id === hereStage && <HereBadge isTr={isTr} />}
                            </Link>
                        </li>
                    )
                })}
            </ol>
        </>
    )
}
