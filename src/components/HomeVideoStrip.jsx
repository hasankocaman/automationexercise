import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Play } from 'lucide-react'
import { LESSON_VIDEOS } from '../data/lessonVideos'
import { requestIntroPlayback } from '../lib/introPlayback'
import { trackEvent } from '../lib/analytics'

export const FEATURED = ['what-is-testing', 'java', 'selenium', 'playwright', 'api-testing', 'sql']

export const wantsMotion = () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function VideoCard({ slug, darkMode, isTr, playPreview = false, compact = false, hidden = false }) {
    const [hovering, setHovering] = useState(false)
    const previewing = hovering || playPreview
    const entry = LESSON_VIDEOS[slug]
    const name = typeof entry === 'string' ? entry : isTr ? entry.tr : entry.en
    const lang = isTr ? 'tr' : 'en'
    // Dokunmatikte hover yok: orada kapak + ▶ yeterli, dokunuş doğrudan derse gider.
    const start = (e) => { if (e.pointerType === 'mouse' && wantsMotion()) setHovering(true) }
    const open = (e) => {
        // Yeni sekmede açma: istek bu sekmenin belleğinde kalıp sonraki derse sızmasın.
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        requestIntroPlayback(slug)
        trackEvent('home_video_click', { lesson: slug, lang })
    }
    return (
        <Link
            to={`/${slug}`}
            onClick={open}
            onPointerEnter={start}
            onPointerLeave={() => setHovering(false)}
            tabIndex={hidden ? -1 : undefined}
            aria-hidden={hidden || undefined}
            data-testid={`home-video-${slug}`}
            aria-label={isTr ? `${name}: tanıtım videosunu izle` : `${name}: watch the intro video`}
            className={`group !block overflow-hidden rounded-xl border transition-colors ${
                darkMode
                    ? 'border-slate-800 bg-[#111827] hover:border-[#60A5FA]/60'
                    : 'border-slate-200 bg-white hover:border-[#2563EB]'
            }`}
        >
            <span className="relative block aspect-video overflow-hidden bg-[#0a1412]">
                <img
                    src={`/videos/${slug}-thumb-${lang}.jpg`}
                    alt=""
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                {previewing && (
                    <video
                        src={`/videos/${slug}-preview-${lang}.mp4`}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                )}
                <span
                    aria-hidden="true"
                    className={`absolute bottom-2 right-2 transition-opacity duration-200 ${previewing ? 'opacity-0' : 'opacity-100'}`}
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white ring-2 ring-white/80">
                        <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
                    </span>
                </span>
            </span>
            <span className={`block font-bold ${compact ? 'truncate px-3 py-2 text-[13px] leading-5' : 'px-3 py-2.5 text-sm'} ${darkMode ? 'text-[#E2E8F0]' : 'text-[#0B1F4D]'}`}>{name}</span>
        </Link>
    )
}

/* Ana sayfadaki tanıtım videosu şeridi. `categories`: ana sayfanın kendi konu
   listesi — "tümü" görünümü oradan gruplanır, ikinci bir ders listesi tutulmaz. */
export default function HomeVideoStrip({ categories, darkMode, language, showAll, setShowAll }) {
    const isTr = language === 'tr'
    const groups = categories
        .map((cat) => ({ ...cat, slugs: cat.items.map((i) => i.to.slice(1)).filter((s) => LESSON_VIDEOS[s]) }))
        .filter((cat) => cat.slugs.length)
    const total = Object.keys(LESSON_VIDEOS).length
    const Chevron = showAll ? ChevronUp : ChevronDown
    const heading = darkMode ? 'text-[#F1F5F9]' : 'text-[#0B1F4D]'

    return (
        <section id="home-videos" data-testid="home-video-strip" className="scroll-mt-20 mx-auto max-w-7xl px-4 pt-8 sm:px-6 md:pt-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className={`text-2xl font-bold tracking-tight ${heading}`}>
                        {isTr ? 'Dersleri 40 Saniyede Tanı' : 'Meet Each Lesson in 40 Seconds'}
                    </h2>
                    <p className={`mt-1 text-sm sm:text-base ${darkMode ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                        {isTr ? 'Bir videoya tıkla, izle, aynı sayfada derse devam et.' : 'Pick a video, watch it, then carry on with the lesson on the same page.'}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    aria-expanded={showAll}
                    data-testid="home-video-toggle"
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                        darkMode
                            ? 'border-[#60A5FA] text-[#60A5FA] hover:bg-slate-800 hover:text-[#93C5FD]'
                            : 'border-[#2563EB] text-[#2563EB] hover:bg-[#EFF6FF]'
                    }`}
                >
                    {showAll ? (isTr ? 'Daha az göster' : 'Show fewer') : (isTr ? `Tüm videolar (${total})` : `All videos (${total})`)}
                    <Chevron className="h-4 w-4" />
                </button>
            </div>
            {(showAll ? groups : [{ key: 'featured', slugs: FEATURED }]).map((group) => (
                <div key={group.key} className="mb-6 last:mb-0">
                    {group.title && (
                        <h3 className={`mb-3 text-base font-bold ${heading}`}>{isTr ? group.title.tr : group.title.en}</h3>
                    )}
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                        {group.slugs.map((slug) => <VideoCard key={slug} slug={slug} darkMode={darkMode} isTr={isTr} />)}
                    </div>
                </div>
            ))}
        </section>
    )
}
