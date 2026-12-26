import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { SITE_FILMS } from '../data/topicFilms'
import { trackEvent } from '../lib/analytics'

/* Site turu: ilk kez gelene ne nerede ve hangi sırayla ilerlenir, onu anlatan film.
   Düğme + pencere birliktedir; ana sayfada, hoş geldin kartında ve 🗺️ panelinde durur.
   Pencere yerel <dialog>'dur: odak hapsi, Escape ve en üst katman tarayıcıdan gelir. */
export default function SiteTour({ className = '' }) {
    const { language } = useLanguage()
    const isTr = language === 'tr'
    const lang = isTr ? 'tr' : 'en'
    const [open, setOpen] = useState(false)
    const dialog = useRef(null)
    useEffect(() => { if (open) dialog.current?.showModal() }, [open])

    const show = () => { setOpen(true); trackEvent('site_tour_open', { language: lang }) }
    const close = () => dialog.current?.close()
    // Escape yalnız filmi kapatsın; arkadaki 🗺️ paneli açık kalsın.
    const onKeyDown = (e) => { if (e.key === 'Escape') e.stopPropagation() }

    return (
        <>
            <button
                type="button"
                data-testid="site-tour-open"
                onClick={show}
                className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl font-semibold transition-colors ${className}`}
            >
                <span aria-hidden="true">🦁</span>
                <span>{isTr ? 'Site turunu izle (2,5 dk)' : 'Watch the site tour (2.5 min)'}</span>
            </button>
            {open && (
                <dialog
                    ref={dialog}
                    data-testid="site-tour"
                    aria-label={SITE_FILMS['site/tour'][lang]}
                    onClose={() => setOpen(false)}
                    onKeyDown={onKeyDown}
                    onClick={(e) => { if (e.target === e.currentTarget) close() }}
                    className="m-auto w-[min(96vw,1100px)] max-w-none rounded-2xl border border-slate-700 bg-[#0F172A] p-0 text-slate-100 backdrop:bg-slate-950/80"
                >
                    <div className="p-3 sm:p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <h2 className="text-base font-bold text-white">{SITE_FILMS['site/tour'][lang]}</h2>
                            <button
                                type="button"
                                data-testid="site-tour-close"
                                onClick={close}
                                aria-label={isTr ? 'Filmi kapat' : 'Close the film'}
                                className="min-h-[40px] min-w-[40px] rounded-lg text-slate-300 hover:bg-slate-800"
                            >
                                ✕
                            </button>
                        </div>
                        <iframe
                            src={`/films/player.html?s=site--tour&lang=${lang}`}
                            title={SITE_FILMS['site/tour'][lang]}
                            allow="fullscreen; autoplay"
                            className="block w-full aspect-[14/13] sm:aspect-video rounded-xl bg-[#0a0f14]"
                        />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-slate-400">{isTr ? 'Anlatan ses yapay zekâ ile üretildi.' : 'The narrator is an AI-generated voice.'}</span>
                            <Link
                                to="/qa-mentor"
                                onClick={close}
                                data-testid="site-tour-cta"
                                className="!inline-flex min-h-[40px] items-center rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                            >
                                {isTr ? 'Kişisel Yol Haritanı Oluştur' : 'Build Your Personal Roadmap'}
                            </Link>
                        </div>
                    </div>
                </dialog>
            )}
        </>
    )
}
