import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { TOPIC_FILMS } from '../data/topicFilms'
import { trackEvent } from '../lib/analytics'

const name = (title, language) => (language === 'tr' ? title.tr : title.en)

/* Sekmenin başındaki konu filmi. MP4 değildir: public/films/player.html her
   kareyi tarayıcıda çizer, sesi hesaplar ve ortada durup soru sorar. iframe,
   sahne kodunun ve stillerinin sayfaya karışmasını önler.
   Bir sekmenin birden fazla filmi olabilir: 'ders/sekme~ad' anahtarları listedeki
   sırayla bir diziye dönüşür (kurulum adımları, örnekler, hatalar). */
export default function TopicFilm({ basePath, section, darkMode, language }) {
    const frame = useRef(null)
    const base = `${basePath.slice(1)}/${section}`
    const series = Object.keys(TOPIC_FILMS).filter((k) => k.split('~')[0] === base)
    // ?film=3 dizinin üçüncü filmini açar (paylaşılan bağlantı).
    const [picked, setPicked] = useState(() => series[Number(new URLSearchParams(window.location.search).get('film')) - 1] ?? null)
    const [ended, setEnded] = useState(null)
    const [lab, setLab] = useState(null)
    // Sekme değişince seçim kendiliğinden düşer: anahtar yeni dizide yoktur.
    const key = series.includes(picked) ? picked : series[0]
    const title = TOPIC_FILMS[key]
    const next = series[series.indexOf(key) + 1]
    useEffect(() => {
        if (!title) return
        const onMessage = (e) => {
            if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return
            if (!e.data?.film) return
            trackEvent(`topic_film_${e.data.event}`, { film: e.data.film, language })
            // Deneme alanı açılınca dar ekranda çerçeve uzar: 3D sahne ile kontroller üst üste sığmaz.
            if (e.data.event.startsWith('lab')) return setLab(e.data.event === 'lab' ? key : null)
            setEnded(e.data.event === 'end' ? key : null)
        }
        window.addEventListener('message', onMessage)
        return () => window.removeEventListener('message', onMessage)
    }, [title, language, key])

    if (!title) return null
    const lang = language === 'tr' ? 'tr' : 'en'
    return (
        <figure className="mb-6" data-testid="topic-film">
            <iframe
                key={`${key}-${lang}`}
                ref={frame}
                src={`/films/player.html?s=${key.replace('/', '--')}&lang=${lang}`}
                title={`${lang === 'tr' ? 'Konu filmi' : 'Topic film'}: ${name(title, language)}`}
                loading="lazy"
                allow="fullscreen; autoplay"
                className={`block w-full ${lab === key ? 'aspect-[4/9]' : 'aspect-[14/13]'} sm:aspect-video rounded-2xl bg-[#0a0f14]`}
            />
            <figcaption className={`mt-2 text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                🎬 {name(title, language)}
                <span className={`ml-2 font-normal ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {lang === 'tr' ? 'Anlatan ses yapay zekâ ile üretildi.' : 'The narrator is an AI-generated voice.'}
                </span>
            </figcaption>
            {series.length > 1 && (
                <ol data-testid="film-series" aria-label={lang === 'tr' ? 'Bu sekmenin filmleri' : 'Films in this section'} className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
                    {series.map((k, i) => (
                        <li key={k}>
                            <button
                                type="button"
                                aria-current={k === key ? 'true' : undefined}
                                onClick={() => { setPicked(k); setEnded(null) }}
                                className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold ${k === key
                                    ? (darkMode ? 'border-emerald-400 bg-emerald-950 text-white' : 'border-emerald-600 bg-emerald-50 text-gray-900')
                                    : ended === key && k === next
                                        ? (darkMode ? 'border-amber-400 bg-slate-800 text-white' : 'border-amber-500 bg-amber-50 text-gray-900')
                                        : (darkMode ? 'border-slate-600 bg-slate-800 text-gray-100 hover:border-slate-400' : 'border-slate-300 bg-white text-gray-800 hover:border-slate-500')}`}
                            >
                                <span aria-hidden="true" className="w-5 shrink-0 text-center">{k === key ? '▶' : i + 1}</span>
                                <span>{ended === key && k === next && <b>{lang === 'tr' ? 'Sıradaki: ' : 'Next: '}</b>}{/* sıra solda yazıyor, başlıktaki numara tekrarlanmaz */}{name(TOPIC_FILMS[k], language).replace(/^(\d+\.|\p{L}+ \d+:) /u, '')}</span>
                            </button>
                        </li>
                    ))}
                </ol>
            )}
        </figure>
    )
}

/* Dersin ilk sekmesinde, tanıtım videosunun altında: bu derste hangi filmler var. */
export function LessonFilmList({ basePath, darkMode, language }) {
    // Sekme başına tek düğme: dizinin ilk filmi görünür, kaç film olduğu yazar.
    const tabs = new Map()
    for (const [k, title] of Object.entries(TOPIC_FILMS)) {
        if (!k.startsWith(`${basePath.slice(1)}/`)) continue
        const tab = k.split('~')[0]
        tabs.set(tab, { title: tabs.get(tab)?.title ?? title, count: (tabs.get(tab)?.count ?? 0) + 1 })
    }
    const films = [...tabs]
    if (!films.length) return null
    return (
        <nav data-testid="lesson-film-list" aria-label={language === 'tr' ? 'Bu dersin konu filmleri' : 'Topic films in this lesson'} className="mx-auto mt-3 flex max-w-4xl flex-wrap gap-2">
            {films.map(([k, { title, count }]) => (
                <Link
                    key={k}
                    to={`/${k}`}
                    className={`inline-flex min-h-[40px] items-center rounded-xl border px-3 py-2 text-sm font-semibold ${darkMode ? 'border-slate-600 bg-slate-800 text-gray-100 hover:border-slate-400' : 'border-slate-300 bg-white text-gray-800 hover:border-slate-500'}`}
                >
                    🎬 {name(title, language)}{count > 1 && ` · ${count} film${language === 'tr' ? '' : 's'}`}
                </Link>
            ))}
        </nav>
    )
}
