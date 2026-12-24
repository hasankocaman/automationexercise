import { useEffect, useRef } from 'react'
import { LESSON_VIDEOS } from '../data/lessonVideos'
import { consumeIntroPlayback } from '../lib/introPlayback'

/* Dersin başındaki tanıtım videosu. Videosu olmayan route'ta hiçbir şey çizmez.
   Ders verisindeki `blocks` dizisine girmez: quiz ilerlemesi blok sırasıyla
   saklandığı için araya eklenen bir blok kayıtlı cevapları kaydırırdı.
   preload="none": video ancak ▶'e basılınca iner, sayfa yalnızca kapak
   görselini taşır. key={src}: dil değişince tarayıcı eski dosyada kalmasın. */
export default function LessonVideoBlock({ slug, darkMode, language }) {
    const videoRef = useRef(null)
    // Ana sayfadaki video kartından gelindiyse kendiliğinden başlat. Tarayıcı
    // sesli otomatik oynatmayı engellerse video ▶ ile bekler, hata sayılmaz.
    useEffect(() => {
        const video = videoRef.current
        if (!video || !consumeIntroPlayback(slug)) return
        // Ders sayfası açılışta başa kayar; video ondan sonra görüş alanına alınır.
        setTimeout(() => video.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100)
        video.play().catch(() => {})
    }, [slug])

    const name = LESSON_VIDEOS[slug]
    if (!name) return null
    const isTr = language === 'tr'
    const base = `/videos/${slug}-intro-${isTr ? 'tr' : 'en'}`
    const label = typeof name === 'string' ? name : isTr ? name.tr : name.en
    const title = isTr ? `${label} tanıtım videosu` : `${label} intro video`
    return (
        <div className="mx-auto mt-6 max-w-4xl" data-testid="lesson-video">
            <video
                key={base}
                ref={videoRef}
                src={`${base}.mp4`}
                poster={`${base}.jpg`}
                controls
                playsInline
                preload="none"
                aria-label={title}
                className={`aspect-video w-full rounded-2xl border bg-[#0a1412] ${darkMode ? 'border-slate-700' : 'border-slate-300'}`}
            />
        </div>
    )
}
