// src/components/NextStepBridge.jsx
// Her dersin sonunda (LessonFinishBadge altında) kullanıcıyı bir sonraki adıma
// yönlendiren köprü kartı:
// - Sıradaki adım tekil bir dersse net "Sıradaki Ders →" butonu + sonraki adımların özeti
// - Sıradaki adım bir Seçim Kavşağı ise (Programlama Dili Seçimi veya Test Aracı Seçimi)
//   3 belirgin seçim kartı + kararsızlar için yardımcı bağlantı

import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import TopicIcon from './TopicIcon'
import {
    resolveNextStepForRoute,
    saveGuidedPreference,
    isLessonRoadmapBarAllowed,
    lessonTitle,
} from '../utils/guidedLearningPath'

export default function NextStepBridge({ language, darkMode, route }) {
    const location = useLocation()
    const isTr = language === 'tr'
    const targetPath = route || location.pathname

    if (!isLessonRoadmapBarAllowed(targetPath)) return null

    const nextInfo = resolveNextStepForRoute(targetPath)
    if (!nextInfo) return null

    const cardSurface = darkMode
        ? 'bg-slate-900/90 border-slate-700 text-slate-100'
        : 'bg-white border-[#E2E8F0] text-[#0F172A] shadow-sm'
    const subText = darkMode ? 'text-slate-300' : 'text-[#475569]'
    const mutedText = darkMode ? 'text-slate-400' : 'text-[#64748B]'

    if (nextInfo.kind === 'choice') {
        return (
            <section
                data-testid="next-step-bridge"
                data-bridge-kind="choice"
                className={`mt-5 rounded-2xl border p-5 md:p-6 text-left ${cardSurface}`}
            >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                        darkMode ? 'text-teal-300' : 'text-[#0F766E]'
                    }`}>
                        <Compass className="w-4 h-4" />
                        <span>{isTr ? 'Sıradaki Yol Ayrımı' : 'Next Learning Crossroads'}</span>
                    </span>
                </div>

                <h3 className={`text-lg md:text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#0B1F4D]'}`}>
                    {isTr ? nextInfo.heading.tr : nextInfo.heading.en}
                </h3>
                <p className={`mt-1 text-xs md:text-sm leading-relaxed ${subText}`}>
                    {isTr ? nextInfo.subtitle.tr : nextInfo.subtitle.en}
                </p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {nextInfo.choices.map((choice) => (
                        <Link
                            key={choice.route}
                            to={choice.route}
                            onClick={() => {
                                if (nextInfo.prefKey) saveGuidedPreference(nextInfo.prefKey, choice.route)
                            }}
                            className={`group !flex !flex-col justify-between gap-3 rounded-xl border p-4 transition-all ${
                                darkMode
                                    ? 'bg-slate-950/70 border-slate-800 hover:border-blue-500'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/50'
                            }`}
                        >
                            <div className="space-y-1.5">
                                {choice.badge && (
                                    <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                        darkMode ? 'bg-blue-950 text-blue-300' : 'bg-[#EFF6FF] text-[#2563EB]'
                                    }`}>
                                        {isTr ? choice.badge.tr : choice.badge.en}
                                    </span>
                                )}
                                <div className="flex items-center gap-2">
                                    <TopicIcon route={choice.route} className="w-5 h-5" />
                                    <span className={`font-bold text-base ${darkMode ? 'text-white' : 'text-[#0B1F4D]'}`}>
                                        {isTr ? choice.title.tr : choice.title.en}
                                    </span>
                                </div>
                                <p className={`text-xs leading-relaxed ${subText}`}>
                                    {isTr ? choice.desc.tr : choice.desc.en}
                                </p>
                            </div>
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold group-hover:underline ${darkMode ? 'text-[#60A5FA]' : 'text-[#2563EB]'}`}>
                                <span>
                                    {isTr
                                        ? `${choice.title.tr} ile Devam Et`
                                        : `Continue with ${choice.title.en}`}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>
                    ))}
                </div>

                <div className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
                    darkMode ? 'border-slate-800' : 'border-[#E2E8F0]'
                }`}>
                    {nextInfo.upcoming?.length > 0 && (
                        <div className={mutedText}>
                            <span className="font-semibold">{isTr ? 'Bundan sonra: ' : 'After this: '}</span>
                            {nextInfo.upcoming.map((u, i) => (
                                <span key={i}>
                                    {i > 0 && ' → '}
                                    {isTr ? u.label.tr : u.label.en}
                                </span>
                            ))}
                        </div>
                    )}
                    {nextInfo.helperLink && (
                        <Link
                            to={nextInfo.helperLink.to}
                            className={`font-semibold hover:underline ${darkMode ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}`}
                        >
                            {isTr ? nextInfo.helperLink.label.tr : nextInfo.helperLink.label.en}
                        </Link>
                    )}
                </div>
            </section>
        )
    }

    const titleText = typeof nextInfo.nextTitle === 'string'
        ? nextInfo.nextTitle
        : (isTr ? nextInfo.nextTitle?.tr : nextInfo.nextTitle?.en)
    const descText = typeof nextInfo.nextDesc === 'string'
        ? nextInfo.nextDesc
        : (isTr ? nextInfo.nextDesc?.tr : nextInfo.nextDesc?.en)

    return (
        <section
            data-testid="next-step-bridge"
            data-bridge-kind="single"
            className={`mt-5 rounded-2xl border p-5 md:p-6 text-left ${cardSurface}`}
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                        darkMode ? 'text-teal-300' : 'text-[#0F766E]'
                    }`}>
                        <Compass className="w-4 h-4" />
                        <span>
                            {nextInfo.isPersonalMap
                                ? (isTr
                                    ? `Kişisel Haritanda Sıradaki Ders (${nextInfo.stepNum}/${nextInfo.totalSteps})`
                                    : `Next on Your Personal Roadmap (${nextInfo.stepNum}/${nextInfo.totalSteps})`)
                                : (isTr
                                    ? `Yol Haritasında Sıradaki Ders · ${nextInfo.stepNum}. Adım${nextInfo.seqPos ? ` (${nextInfo.seqPos.index}/${nextInfo.seqPos.total})` : ` / ${nextInfo.totalSteps}`}`
                                    : `Next Lesson on Your Roadmap · Step ${nextInfo.stepNum}${nextInfo.seqPos ? ` (${nextInfo.seqPos.index}/${nextInfo.seqPos.total})` : ` of ${nextInfo.totalSteps}`}`)}
                        </span>
                    </span>
                    <div className="flex items-center gap-2.5">
                        <TopicIcon route={nextInfo.nextRoute} className="w-6 h-6" />
                        <h3 className={`text-lg md:text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#0B1F4D]'}`}>
                            {titleText}
                        </h3>
                    </div>
                    {descText && (
                        <p className={`text-xs md:text-sm leading-relaxed ${subText}`}>
                            {descText}
                        </p>
                    )}
                </div>

                <Link
                    to={nextInfo.nextRoute}
                    className="!inline-flex !flex-row items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-sm transition-colors whitespace-nowrap flex-shrink-0 w-fit"
                >
                    <span>{isTr ? `Sıradaki Ders: ${titleText}` : `Next Lesson: ${titleText}`}</span>
                    <ArrowRight className="w-4 h-4 flex-shrink-0" />
                </Link>
            </div>

            {nextInfo.extras?.length > 0 && (
                <div data-testid="next-step-extras" className={`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${mutedText}`}>
                    <span className="font-semibold">
                        {isTr ? 'Bu adımda isteğe bağlı:' : 'Optional in this step:'}
                    </span>
                    {nextInfo.extras.map((route) => (
                        <Link
                            key={route}
                            to={route}
                            className={`font-semibold hover:underline ${darkMode ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'}`}
                        >
                            {lessonTitle(route, isTr)}
                        </Link>
                    ))}
                </div>
            )}

            {nextInfo.upcoming?.length > 0 && (
                <div className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
                    darkMode ? 'border-slate-800' : 'border-[#E2E8F0]'
                }`}>
                    <div className={mutedText}>
                        <span className="font-semibold">{isTr ? 'Sonraki adımlar: ' : 'Coming up next: '}</span>
                        {nextInfo.upcoming.map((u, i) => (
                            <span key={i}>
                                {i > 0 && ' → '}
                                {typeof u.label === 'string' ? u.label : (isTr ? u.label?.tr : u.label?.en)}
                            </span>
                        ))}
                    </div>
                    <Link
                        to="/qa-mentor"
                        className={`font-semibold hover:underline ${darkMode ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}`}
                    >
                        {isTr ? 'Rotayı kişiselleştir →' : 'Personalize roadmap →'}
                    </Link>
                </div>
            )}
        </section>
    )
}
