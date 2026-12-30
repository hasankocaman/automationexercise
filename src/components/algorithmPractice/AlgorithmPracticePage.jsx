import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { CATALOG, CATEGORIES, DIFFICULTIES, START_HERE, findInCatalog } from '../../data/algorithmPractice/catalog'
import { readStatuses, subscribeToProgress } from '../../lib/algorithmPractice/progress'
import { foldTurkish } from '../../utils/foldTurkish'
import {
    DifficultyBadge, PracticeShell, ProgressBar, StatusBadge, buttonClass, cardClass, linkClass, mutedClass,
} from './parts'
import { uiText } from './uiText'

const BASE = '/advanced-algorithms/practice'
const STATUSES = ['todo', 'attempted', 'solved']

function useStatuses() {
    const [statuses, setStatuses] = useState(readStatuses)
    useEffect(() => subscribeToProgress(() => setStatuses(readStatuses())), [])
    return (id) => statuses.get(id) || 'todo'
}

function FilterSelect({ label, value, options, onChange, text, dark, testId }) {
    return (
        <label className="block text-sm font-semibold">
            {label}
            <select
                value={value} onChange={(e) => onChange(e.target.value)} data-testid={testId}
                className={`mt-1 block min-h-11 w-full rounded-lg border px-3 text-base ${dark ? 'border-slate-600 bg-slate-800 text-slate-100' : 'border-slate-300 bg-white text-slate-900'}`}
            >
                <option value="">{text.all}</option>
                {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
        </label>
    )
}

export default function AlgorithmPracticePage() {
    const { language } = useLanguage()
    const text = uiText(language)
    const statusOf = useStatuses()
    const [params, setParams] = useSearchParams()

    // Adresten gelen bilinmeyen değerler yok sayılır.
    const pick = (key, allowed) => (allowed.includes(params.get(key)) ? params.get(key) : '')
    const filters = {
        category: pick('category', Object.keys(CATEGORIES)),
        difficulty: pick('difficulty', DIFFICULTIES),
        status: pick('status', STATUSES),
        q: params.get('q') || '',
    }
    const setFilter = (key, value) => setParams((current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
    }, { replace: true })

    const query = foldTurkish(filters.q.trim())
    const visible = CATALOG.filter((item) => (
        (!filters.category || item.categories.includes(filters.category))
        && (!filters.difficulty || item.difficulty === filters.difficulty)
        && (!filters.status || statusOf(item.id) === filters.status)
        && (!query || foldTurkish(item.title).includes(query))
    ))
    const solvedIn = (items) => items.filter((item) => statusOf(item.id) === 'solved').length
    const solved = solvedIn(CATALOG)
    const categories = Object.entries(CATEGORIES)
        .map(([key, name]) => ({ key, name, items: CATALOG.filter((item) => item.categories.includes(key)) }))
        .filter((category) => category.items.length)
    const startHere = START_HERE.map(findInCatalog).filter(Boolean)
    const filtered = filters.category || filters.difficulty || filters.status || filters.q

    return (
        <PracticeShell>
            {(dark) => (
                <>
                    <Link to="/advanced-algorithms" className={linkClass(dark)}>{text.backToLesson}</Link>
                    <h1 className="mt-3 font-black">{text.moduleTitle}</h1>
                    <p className={`mt-2 max-w-3xl leading-relaxed ${mutedClass(dark)}`}>{text.moduleIntro}</p>

                    <div className="mt-6 grid gap-5 lg:grid-cols-2">
                        <section className={cardClass(dark)}>
                            <div className="flex items-baseline justify-between gap-3">
                                <h2 className="!text-lg font-bold">{text.progress}</h2>
                                <strong data-testid="overall-progress">{solved}/{CATALOG.length}</strong>
                            </div>
                            <div className="mt-2"><ProgressBar value={solved} max={CATALOG.length} label={text.progress} /></div>
                            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                                {categories.map(({ key, name, items }) => (
                                    <li key={key} className={`flex justify-between gap-3 py-1 text-sm ${mutedClass(dark)}`}>
                                        <span>{name}</span><span>{solvedIn(items)}/{items.length}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className={cardClass(dark)}>
                            <h2 className="!text-lg font-bold">{text.startHere}</h2>
                            <p className={`mt-1 text-sm ${mutedClass(dark)}`}>{text.startHereIntro}</p>
                            <ol className="mt-2 list-decimal pl-5">
                                {startHere.map((item) => (
                                    <li key={item.id}>
                                        <Link to={`${BASE}/${item.id}`} className={`py-2 ${linkClass(dark)}`}>{item.title}</Link>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <label className="block text-sm font-semibold">
                            {text.search}
                            <input
                                type="search" value={filters.q} onChange={(e) => setFilter('q', e.target.value)}
                                placeholder={text.searchPlaceholder} data-testid="filter-search"
                                className={`mt-1 block min-h-11 w-full rounded-lg border px-3 text-base ${dark ? 'border-slate-600 bg-slate-800 text-slate-100' : 'border-slate-300 bg-white text-slate-900'}`}
                            />
                        </label>
                        <FilterSelect label={text.category} value={filters.category} onChange={(v) => setFilter('category', v)} options={categories.map((c) => [c.key, c.name])} text={text} dark={dark} testId="filter-category" />
                        <FilterSelect label={text.difficulty} value={filters.difficulty} onChange={(v) => setFilter('difficulty', v)} options={DIFFICULTIES.map((d) => [d, text.difficulties[d]])} text={text} dark={dark} testId="filter-difficulty" />
                        <FilterSelect label={text.status} value={filters.status} onChange={(v) => setFilter('status', v)} options={STATUSES.map((s) => [s, text.statuses[s]])} text={text} dark={dark} testId="filter-status" />
                    </div>

                    <div className="mt-4 flex min-h-10 flex-wrap items-center justify-between gap-3">
                        <p role="status" className={`text-sm ${mutedClass(dark)}`}>{visible.length ? text.resultCount(visible.length) : text.noResults}</p>
                        {filtered && (
                            <button type="button" onClick={() => setParams({}, { replace: true })} className={buttonClass(dark)}>{text.clearFilters}</button>
                        )}
                    </div>

                    <ul className={`mt-2 divide-y overflow-hidden rounded-lg border ${dark ? 'divide-slate-700 border-slate-700 bg-slate-900' : 'divide-slate-200 border-slate-200 bg-white'}`} data-testid="problem-list">
                        {visible.map((item) => (
                            <li key={item.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 md:grid-cols-[1fr_12rem_5rem_7rem]">
                                <Link to={`${BASE}/${item.id}`} className={`py-1 ${linkClass(dark)}`}>{item.title}</Link>
                                <span className={`order-3 text-sm md:order-none ${mutedClass(dark)}`}>{item.categories.map((c) => CATEGORIES[c]).join(', ')}</span>
                                <span className="justify-self-end md:justify-self-start"><DifficultyBadge level={item.difficulty} text={text} dark={dark} /></span>
                                <span className="order-4 justify-self-end md:order-none md:justify-self-start"><StatusBadge status={statusOf(item.id)} text={text} dark={dark} /></span>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </PracticeShell>
    )
}
