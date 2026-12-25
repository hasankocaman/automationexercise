import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { TOPIC_FILMS } from '../data/topicFilms'
import { trackEvent } from '../lib/analytics'

const name = (title, language) => (language === 'tr' ? title.tr : title.en)

/* Sekmenin başındaki konu filmi. MP4 değildir: public/films/player.html her
   kareyi tarayıcıda çizer, sesi hesaplar ve ortada durup soru sorar. iframe,
   sahne kodunun ve stillerinin sayfaya karışmasını önler. */
export default function TopicFilm({ basePath, section, darkMode, language }) {
    const frame = useRef(null)
    const key = `${basePath.slice(1)}/${section}`
    const title = TOPIC_FILMS[key]
    useEffect(() => {
        if (!title) return
        const onMessage = (e) => {
            if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return
            if (e.data?.film) trackEvent(`topic_film_${e.data.event}`, { film: e.data.film, language })
        }
        window.addEventListener('message', onMessage)
        return () => window.removeEventListener('message', onMessage)
    }, [title, language])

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
                className="block w-full aspect-[14/13] sm:aspect-video rounded-2xl bg-[#0a0f14]"
            />
            <figcaption className={`mt-2 text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                🎬 {name(title, language)}
                <span className={`ml-2 font-normal ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {lang === 'tr' ? 'Anlatan ses yapay zekâ ile üretildi.' : 'The narrator is an AI-generated voice.'}
                </span>
            </figcaption>
        </figure>
    )
}

/* Dersin ilk sekmesinde, tanıtım videosunun altında: bu derste hangi filmler var. */
export function LessonFilmList({ basePath, darkMode, language }) {
    const films = Object.entries(TOPIC_FILMS).filter(([k]) => k.startsWith(`${basePath.slice(1)}/`))
    if (!films.length) return null
    return (
        <nav data-testid="lesson-film-list" aria-label={language === 'tr' ? 'Bu dersin konu filmleri' : 'Topic films in this lesson'} className="mx-auto mt-3 flex max-w-4xl flex-wrap gap-2">
            {films.map(([k, title]) => (
                <Link
                    key={k}
                    to={`/${k}`}
                    className={`inline-flex min-h-[40px] items-center rounded-xl border px-3 py-2 text-sm font-semibold ${darkMode ? 'border-slate-600 bg-slate-800 text-gray-100 hover:border-slate-400' : 'border-slate-300 bg-white text-gray-800 hover:border-slate-500'}`}
                >
                    🎬 {name(title, language)}
                </Link>
            ))}
        </nav>
    )
}
