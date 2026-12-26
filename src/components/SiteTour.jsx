import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { SITE_FILMS } from '../data/topicFilms'
import { trackEvent } from '../lib/analytics'

// Pencerede oynayan filmler. `cta`, film bitince gidilecek sayfadır.
const FILMS = {
    tour: {
        testid: 'site-tour',
        icon: '🦁',
        label: { tr: 'Site turunu izle (2,5 dk)', en: 'Watch the site tour (2.5 min)' },
        cta: { to: '/qa-mentor', tr: 'Kişisel Yol Haritanı Oluştur', en: 'Build Your Personal Roadmap' },
    },
    'qa-shop': {
        testid: 'qa-shop-tour',
        icon: '🦁',
        label: { tr: 'QA Shop turunu izle (2,5 dk)', en: 'Watch the QA Shop tour (2.5 min)' },
        cta: { to: '/qa-shop', tr: 'Dükkânda ava başla', en: 'Start the hunt in the shop' },
    },
}

/* Site turu: ilk kez gelene ne nerede ve hangi sırayla ilerlenir, onu anlatan film.
   Düğme + pencere birliktedir; ana sayfada, hoş geldin kartında ve 🗺️ panelinde durur.
   film="qa-shop" aynı pencerede QA Shop turunu gösterir.
   Pencere yerel <dialog>'dur: odak hapsi, Escape ve en üst katman tarayıcıdan gelir. */
export default function SiteTour({ className = '', film = 'tour' }) {
    const { language } = useLanguage()
    const isTr = language === 'tr'
    const lang = isTr ? 'tr' : 'en'
    const { testid, icon, label, cta } = FILMS[film]
    const title = SITE_FILMS[`site/${film}`][lang]
    const [open, setOpen] = useState(false)
    const dialog = useRef(null)
    useEffect(() => { if (open) dialog.current?.showModal() }, [open])

    const show = () => { setOpen(true); trackEvent('site_tour_open', { language: lang, film }) }
    const close = () => dialog.current?.close()
    // Escape yalnız filmi kapatsın; arkadaki 🗺️ paneli açık kalsın.
    const onKeyDown = (e) => { if (e.key === 'Escape') e.stopPropagation() }

    return (
        <>
            <button
                type="button"
                data-testid={`${testid}-open`}
                onClick={show}
                className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl font-semibold transition-colors ${className}`}
            >
                <span aria-hidden="true">{icon}</span>
                <span>{label[lang]}</span>
            </button>
            {open && (
                <dialog
                    ref={dialog}
                    data-testid={testid}
                    aria-label={title}
                    onClose={() => setOpen(false)}
                    onKeyDown={onKeyDown}
                    onClick={(e) => { if (e.target === e.currentTarget) close() }}
                    className="m-auto w-[min(96vw,1100px)] max-w-none rounded-2xl border border-slate-700 bg-[#0F172A] p-0 text-slate-100 backdrop:bg-slate-950/80"
                >
                    <div className="p-3 sm:p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <h2 className="text-base font-bold text-white">{title}</h2>
                            <button
                                type="button"
                                data-testid={`${testid}-close`}
                                onClick={close}
                                aria-label={isTr ? 'Filmi kapat' : 'Close the film'}
                                className="min-h-[40px] min-w-[40px] rounded-lg text-slate-300 hover:bg-slate-800"
                            >
                                ✕
                            </button>
                        </div>
                        <iframe
                            src={`/films/player.html?s=site--${film}&lang=${lang}`}
                            title={title}
                            allow="fullscreen; autoplay"
                            className="block w-full aspect-[14/13] sm:aspect-video rounded-xl bg-[#0a0f14]"
                        />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-slate-400">{isTr ? 'Anlatan ses yapay zekâ ile üretildi.' : 'The narrator is an AI-generated voice.'}</span>
                            <Link
                                to={cta.to}
                                onClick={close}
                                data-testid={`${testid}-cta`}
                                className="!inline-flex min-h-[40px] items-center rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                            >
                                {cta[lang]}
                            </Link>
                        </div>
                    </div>
                </dialog>
            )}
        </>
    )
}
