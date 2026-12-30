import { Link } from 'react-router-dom'
import { CATALOG } from '../../data/algorithmPractice/catalog'
import { buttonClass, cardClass, mutedClass } from './parts'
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
