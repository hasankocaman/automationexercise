import { Link } from 'react-router-dom'
import { CATALOG, SECTION_PRACTICE, findInCatalog } from '../../data/algorithmPractice/catalog'
import { DifficultyBadge, buttonClass, cardClass, mutedClass } from './parts'
import { uiText } from './uiText'

const PRACTICE_PATH = '/advanced-algorithms/practice'

/** /advanced-algorithms girişindeki pratik kartı. Sayı katalogdan gelir. */
export function PracticeCard({ darkMode, language }) {
    const text = uiText(language)
    return (
        <section data-testid="practice-card" className={`mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between ${cardClass(darkMode)}`}>
            <div>
                <h2 className={`!text-lg font-black ${darkMode ? 'text-white' : 'text-slate-950'}`}>{text.cardTitle(CATALOG.length)}</h2>
                <p className={`mt-1 max-w-3xl text-sm leading-relaxed ${mutedClass(darkMode)}`}>{text.cardBody}</p>
            </div>
            <Link to={PRACTICE_PATH} className="shrink-0 no-underline">
                <span className={`flex items-center justify-center ${buttonClass(darkMode, 'primary')}`}>{text.cardAction}</span>
            </Link>
        </section>
    )
}

/** Ders bölümünün sonundaki soru önerileri; önerisi olmayan bölümde hiçbir şey basmaz. */
export function SectionPractice({ slug, darkMode, language }) {
    const ids = SECTION_PRACTICE[slug]
    if (!ids) return null
    const text = uiText(language)
    return (
        <aside data-testid="section-practice" aria-label={text.sectionPractice} className={`mt-6 border-t pt-4 ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
            <h3 className={`!text-base font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>{text.sectionPractice}</h3>
            <ul className="mt-2 grid gap-2 md:grid-cols-3">
                {ids.map((id) => {
                    const { title, difficulty } = findInCatalog(id)
                    return (
                        <li key={id}>
                            <Link to={`${PRACTICE_PATH}/${id}`} className="w-full no-underline">
                                <span className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm font-bold ${darkMode ? 'border-slate-700 text-emerald-300 hover:border-emerald-400' : 'border-slate-300 text-emerald-800 hover:border-emerald-600'}`}>
                                    {title}
                                    <DifficultyBadge level={difficulty} text={text} dark={darkMode} />
                                </span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </aside>
    )
}

/** Sol menüdeki bağlantı. */
export function PracticeNavLink({ darkMode, language }) {
    return (
        <Link to={PRACTICE_PATH} data-testid="practice-nav-link" className="mt-3 w-full no-underline">
            <span className={`flex min-h-10 items-center rounded-lg border px-3 text-sm font-bold ${darkMode ? 'border-emerald-700 text-emerald-300 hover:border-emerald-400' : 'border-emerald-300 text-emerald-800 hover:border-emerald-600'}`}>
                {uiText(language).cardNav(CATALOG.length)}
            </span>
        </Link>
    )
}
