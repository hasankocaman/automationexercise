// src/components/TopicRoadmapBar.jsx
// Ders sayfalarının üstünde, kullanıcının 10 adımlık öğrenme yolundaki yerini
// gösteren ince şerit. Adımlar, sıralar ve "sıradaki" hedefi TEK KAYNAKTAN
// (utils/guidedLearningPath.js) gelir — ana sayfadaki harita ile aynı sayılar.
//
// Gösterdikleri:
//   - mevcut adım (mavi) + bu dersin kendi ilerlemesi (ör. 7/25 bölüm)
//   - bitmiş adımlar (yeşil tik). choice: biri yeter; sequence: hepsi gerekir
//   - sequence adımlarında kısmi ilerleme (ör. 1/4)
//   - seçim/sıra adımlarında açılan panel
//   - sağda "Sıradaki" bağlantısı (ders sonuna inmeden görünür)

import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Check, ArrowRight, Compass, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { basePathOf } from '../utils/sectionRoutes'
import { readMentorProfile } from '../utils/careerMapProfile'
import TopicIcon from './TopicIcon'
import {
    GUIDED_STAGES,
    isLessonRoadmapBarAllowed,
    locateRoute,
    stageProgress,
    stageById,
    getCompletedSet,
    readGuidedPreference,
    saveGuidedPreference,
    lessonTitle,
    resolveNextStepForRoute,
} from '../utils/guidedLearningPath'

const tx = (v, isTr) => (typeof v === 'string' ? v : (isTr ? v?.tr : v?.en))

export default function TopicRoadmapBar({ darkMode, focusMode, lessonProgress }) {
    const { language } = useLanguage()
    const isTr = language === 'tr'
    const location = useLocation()
    const [openStageId, setOpenStageId] = useState(null)
    const barRef = useRef(null)
    const activePillRef = useRef(null)

    const currentRoute = basePathOf(location.pathname)
    const allowed = !focusMode && isLessonRoadmapBarAllowed(location.pathname)

    useEffect(() => {
        setOpenStageId(null)
    }, [location.pathname])

    useEffect(() => {
        if (!openStageId) return
        const onDocClick = (e) => {
            if (barRef.current && !barRef.current.contains(e.target)) setOpenStageId(null)
        }
        const onKey = (e) => {
            if (e.key === 'Escape') setOpenStageId(null)
        }
        document.addEventListener('mousedown', onDocClick)
        window.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('mousedown', onDocClick)
            window.removeEventListener('keydown', onKey)
        }
    }, [openStageId])

    // Mevcut adımı şeridin ortasına getir — yalnızca şeridin KENDİ kaydırmasıyla.
    // scrollIntoView sayfayı da kaydırabileceği için kullanılmaz.
    useEffect(() => {
        const pill = activePillRef.current
        const track = pill?.parentElement?.parentElement
        if (!allowed || !pill || !track) return
        const p = pill.getBoundingClientRect()
        const t = track.getBoundingClientRect()
        track.scrollLeft += (p.left - t.left) - (t.width - p.width) / 2
    }, [allowed, currentRoute])

    if (!allowed) return null

    const completed = getCompletedSet()
    const here = locateRoute(currentRoute)
    const nextInfo = resolveNextStepForRoute(currentRoute)
    const profile = readMentorProfile()
    const hasPersonalMap = Boolean(
        profile && Array.isArray(profile.nodes) && profile.nodes.some((n) => n.route === currentRoute)
    )

    const barSurface = darkMode
        ? 'bg-slate-900/95 border-slate-800 text-slate-200'
        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
    const arrowCls = `w-3 h-3 flex-shrink-0 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`

    const pillCls = ({ isCurrent, isOpen, isDone }) => `inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[32px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
        isCurrent
            ? 'bg-[#2563EB] text-white shadow-sm'
            : isOpen
                ? (darkMode ? 'bg-slate-800 text-white ring-1 ring-blue-500' : 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]')
                : isDone
                    ? (darkMode
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 hover:bg-emerald-900/50'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100')
                    : (darkMode
                        ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                        : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB]')
    }`

    // Bu dersin kendi ilerlemesi (TopicPage verir). Rota tamamlanana kadar
    // yeşil tik gelmez; kullanıcı ilerlediğini burada görür.
    const lessonChip = lessonProgress && lessonProgress.total > 0 ? (
        <span
            data-testid="roadmap-lesson-progress"
            title={isTr
                ? `Bu derste tamamlanan bölüm: ${lessonProgress.done}/${lessonProgress.total}`
                : `Sections completed in this lesson: ${lessonProgress.done}/${lessonProgress.total}`}
            className="ml-0.5 px-1.5 py-px rounded-md bg-white/20 text-[11px] font-bold tabular-nums"
        >
            {lessonProgress.done}/{lessonProgress.total}
        </span>
    ) : null

    const openStage = openStageId ? stageById(openStageId) : null

    const nextTitle = nextInfo
        ? (nextInfo.kind === 'single'
            ? tx(nextInfo.nextTitle, isTr)
            : tx(stageById(nextInfo.stageId)?.label, isTr))
        : null
    const nextAria = nextTitle ? `${isTr ? 'Sıradaki' : 'Next'}: ${nextTitle}` : ''
    const nextCls = `inline-flex items-center justify-center gap-1 min-w-[36px] min-h-[36px] sm:min-h-0 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap flex-shrink-0 transition-colors ${
        darkMode
            ? 'text-[#93C5FD] bg-blue-950/50 hover:bg-blue-900/60'
            : 'text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE]'
    }`
    const nextInner = (
        <>
            <span className="hidden sm:inline">
                {isTr ? 'Sıradaki:' : 'Next:'} <span className="font-bold">{nextTitle}</span>
            </span>
            <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
        </>
    )

    return (
        <div
            ref={barRef}
            data-testid="learning-path-bar"
            className={`border-t border-b md:border-b-0 transition-colors ${barSurface}`}
        >
            <div className="container mx-auto px-3 md:px-6 py-1.5 md:py-2">
                <div className="flex items-center justify-between gap-2 md:gap-3">
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 min-w-0 flex-1">
                        <span className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider pr-1.5 flex-shrink-0 ${
                            darkMode ? 'text-slate-400' : 'text-[#475569]'
                        }`}>
                            <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>{isTr ? 'Yol Haritası:' : 'Roadmap:'}</span>
                        </span>

                        {hasPersonalMap ? (
                            profile.nodes.map((node, idx) => {
                                const isCurrent = node.route === currentRoute
                                const isDone = completed.has(node.route)
                                return (
                                    <div key={node.route} className="inline-flex items-center gap-1.5 flex-shrink-0">
                                        {idx > 0 && <ArrowRight className={arrowCls} />}
                                        <Link
                                            ref={isCurrent ? activePillRef : undefined}
                                            to={node.route}
                                            aria-current={isCurrent ? 'step' : undefined}
                                            className={`!inline-flex !flex-row ${pillCls({ isCurrent, isDone })}`}
                                        >
                                            {isDone && !isCurrent
                                                ? <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                                : <TopicIcon route={node.route} className="w-3.5 h-3.5" />}
                                            <span>{idx + 1}. {tx(node.title, isTr)}</span>
                                            {isCurrent && lessonChip}
                                        </Link>
                                    </div>
                                )
                            })
                        ) : (
                            GUIDED_STAGES.map((stage, idx) => {
                                const isCurrent = here?.stage.id === stage.id
                                const { done: isDone, count, total } = stageProgress(stage, completed)
                                const label = tx(stage.label, isTr)

                                if (stage.type === 'single') {
                                    const text = isCurrent ? lessonTitle(currentRoute, isTr) : label
                                    return (
                                        <div key={stage.id} className="inline-flex items-center gap-1.5 flex-shrink-0">
                                            {idx > 0 && <ArrowRight className={arrowCls} />}
                                            <Link
                                                ref={isCurrent ? activePillRef : undefined}
                                                to={stage.lessons[0]}
                                                data-stage={stage.num}
                                                aria-current={isCurrent ? 'step' : undefined}
                                                className={`!inline-flex !flex-row ${pillCls({ isCurrent, isDone })}`}
                                            >
                                                {isDone && !isCurrent
                                                    ? <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                                    : <TopicIcon route={isCurrent ? currentRoute : stage.lessons[0]} className="w-3.5 h-3.5" />}
                                                <span>{stage.num}. {text}</span>
                                                {isCurrent && lessonChip}
                                            </Link>
                                        </div>
                                    )
                                }

                                // choice / sequence: panel açan düğme
                                const savedPref = stage.prefKey ? readGuidedPreference(stage.prefKey) : null
                                const shownRoute = isCurrent
                                    ? currentRoute
                                    : (stage.type === 'choice' && savedPref && stage.lessons.includes(savedPref) ? savedPref : null)
                                const text = shownRoute ? lessonTitle(shownRoute, isTr) : label
                                const isOpen = openStageId === stage.id
                                const showCount = stage.type === 'sequence' && !isDone && count > 0

                                return (
                                    <div key={stage.id} className="inline-flex items-center gap-1.5 flex-shrink-0">
                                        {idx > 0 && <ArrowRight className={arrowCls} />}
                                        <button
                                            ref={isCurrent ? activePillRef : undefined}
                                            type="button"
                                            data-stage={stage.num}
                                            onClick={() => setOpenStageId(isOpen ? null : stage.id)}
                                            aria-expanded={isOpen}
                                            aria-current={isCurrent ? 'step' : undefined}
                                            className={pillCls({ isCurrent, isOpen, isDone })}
                                        >
                                            {isDone && !isCurrent
                                                ? <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                                : shownRoute && <TopicIcon route={shownRoute} className="w-3.5 h-3.5" />}
                                            <span>{stage.num}. {text}</span>
                                            {isCurrent && lessonChip}
                                            {showCount && (
                                                <span className="text-[11px] font-bold tabular-nums opacity-80">{count}/{total}</span>
                                            )}
                                            <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                    </div>
                                )
                            })
                        )}
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                        {nextInfo && nextTitle && (nextInfo.kind === 'single' ? (
                            <Link
                                to={nextInfo.nextRoute}
                                data-testid="roadmap-next-link"
                                aria-label={nextAria}
                                title={nextAria}
                                className={`!inline-flex !flex-row ${nextCls}`}
                            >
                                {nextInner}
                            </Link>
                        ) : (
                            <button
                                type="button"
                                data-testid="roadmap-next-link"
                                aria-label={nextAria}
                                title={nextAria}
                                aria-expanded={openStageId === nextInfo.stageId}
                                onClick={() => setOpenStageId(openStageId === nextInfo.stageId ? null : nextInfo.stageId)}
                                className={nextCls}
                            >
                                {nextInner}
                            </button>
                        ))}
                        <Link
                            to="/qa-mentor"
                            aria-label={hasPersonalMap ? (isTr ? 'Kişisel haritam' : 'My personal map') : (isTr ? 'Rotayı kişiselleştir' : 'Personalize roadmap')}
                            title={hasPersonalMap ? (isTr ? 'Kişisel haritam' : 'My personal map') : (isTr ? 'Rotayı kişiselleştir' : 'Personalize roadmap')}
                            className={`!inline-flex !flex-row items-center justify-center gap-1 min-w-[36px] min-h-[36px] sm:min-h-0 px-1.5 text-xs font-semibold whitespace-nowrap hover:underline ${
                                darkMode ? 'text-teal-300' : 'text-[#0F766E]'
                            }`}
                        >
                            <SlidersHorizontal className="w-4 h-4 sm:hidden" />
                            <span className="hidden sm:inline">{hasPersonalMap ? (isTr ? 'Haritam' : 'My Map') : (isTr ? 'Kişiselleştir' : 'Personalize')}</span>
                        </Link>
                    </div>
                </div>

                {openStage && openStage.type !== 'single' && (
                    <StagePanel
                        stage={openStage}
                        completed={completed}
                        currentRoute={currentRoute}
                        darkMode={darkMode}
                        isTr={isTr}
                        onPick={(route) => {
                            if (openStage.prefKey && openStage.lessons.includes(route)) saveGuidedPreference(openStage.prefKey, route)
                            setOpenStageId(null)
                        }}
                    />
                )}
            </div>
        </div>
    )
}

function StagePanel({ stage, completed, currentRoute, darkMode, isTr, onPick }) {
    const isSeq = stage.type === 'sequence'
    const extra = [...(stage.intro || []), ...(stage.related || [])]
    const hint = isSeq
        ? (isTr ? `${stage.num}. adımın dersleri — sırayla al:` : `Lessons in step ${stage.num} — take them in order:`)
        : (isTr ? `${stage.num}. adım — birini seçmen yeterli:` : `Step ${stage.num} — picking one is enough:`)

    return (
        <div
            data-testid={`roadmap-choice-panel-${stage.id}`}
            className={`mt-2 pt-2.5 pb-1 border-t ${darkMode ? 'border-slate-800' : 'border-[#E2E8F0]'}`}
        >
            <p className={`text-[11px] font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-[#475569]'}`}>
                {hint} <span className="font-normal">{isTr ? stage.summary.tr : stage.summary.en}</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {stage.lessons.map((route, i) => {
                    const done = completed.has(route)
                    const active = route === currentRoute
                    return (
                        <Link
                            key={route}
                            to={route}
                            onClick={() => onPick(route)}
                            aria-current={active ? 'page' : undefined}
                            className={`!flex !flex-row items-start gap-2.5 p-2.5 rounded-xl border text-left transition-colors ${
                                active
                                    ? (darkMode ? 'bg-blue-950/60 border-blue-500 text-white' : 'bg-[#EFF6FF] border-[#2563EB] text-[#0B1F4D]')
                                    : (darkMode ? 'bg-slate-950/70 border-slate-800 hover:border-blue-500/60 text-slate-200' : 'bg-white border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A]')
                            }`}
                        >
                            {isSeq ? (
                                <span className={`w-5 h-5 mt-0.5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 ${
                                    done ? 'bg-emerald-500 text-white' : (darkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#E2E8F0] text-[#334155]')
                                }`}>
                                    {done ? <Check className="w-3 h-3" /> : i + 1}
                                </span>
                            ) : (
                                <TopicIcon route={route} className="w-5 h-5 mt-0.5" />
                            )}
                            <span className="min-w-0 flex-1">
                                <span className="flex items-center justify-between gap-1.5">
                                    <span className="text-xs font-bold">{lessonTitle(route, isTr)}</span>
                                    {done && !isSeq && <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />}
                                </span>
                            </span>
                        </Link>
                    )
                })}
            </div>
            {extra.length > 0 && (
                <div className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] ${darkMode ? 'text-slate-400' : 'text-[#475569]'}`}>
                    <span className="font-semibold">{isTr ? 'İlgili dersler:' : 'Related lessons:'}</span>
                    {extra.map((route) => (
                        <Link
                            key={route}
                            to={route}
                            onClick={() => onPick(route)}
                            className={`font-semibold hover:underline ${darkMode ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'}`}
                        >
                            {lessonTitle(route, isTr)}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
