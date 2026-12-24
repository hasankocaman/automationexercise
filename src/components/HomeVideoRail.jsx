import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { LESSON_VIDEOS } from '../data/lessonVideos'
import { FEATURED, VideoCard, wantsMotion } from './HomeVideoStrip'

/* Geniş ekranda sayfanın boş sol kenarındaki dikey video şeridi.
   - Açılışta görünen kartlar sırayla bir kez önizlenir, sonra durur.
   - Fare üstündeyken şerit AŞAĞI doğru kart kart kayar, yeni ders üstten girer.
     Sürekli akış yerine adım adım: aradaki duruşta önizleme izlenir. Fare
     oynadıkça bekleme baştan başlar, böylece kart tıklanırken altından kaçmaz.
   - Hareket azaltma tercihinde yalnızca oklarla ilerler. */
const CARD_WIDTH = 200
const STEP = 164 // 150 px kart + boşluk
const PREVIEW_MS = 5400
const STEP_MS = 2600

const SLUGS = [...FEATURED, ...Object.keys(LESSON_VIDEOS).filter((s) => !FEATURED.includes(s))]
const mod = (n, m) => ((n % m) + m) % m

/* Sol kenara şerit sığıyor mu, sığıyorsa kaç kart? 0 = sığmıyor. İçerik 80rem
   genişliğinde ortalanır ve yakınlaştırma rem'i büyütür; o yüzden px sabitlenmez. */
export function useRailCards(zoom) {
    const [cards, setCards] = useState(0)
    useEffect(() => {
        const measure = () => {
            const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
            const gutter = (document.documentElement.clientWidth - 80 * rem) / 2
            // Üstte başlık, altta düğmeler ve "kaldığın yer" bildirimi için pay.
            const fit = Math.floor((window.innerHeight - 270) / STEP)
            setCards(gutter >= CARD_WIDTH + 16 && fit >= 2 ? Math.min(fit, 4) : 0)
        }
        measure()
        window.addEventListener('resize', measure)
        return () => window.removeEventListener('resize', measure)
    }, [zoom])
    return cards
}

export default function HomeVideoRail({ cards, darkMode, language, onShowAll }) {
    const isTr = language === 'tr'
    const [top, setTop] = useState(0) // en üstteki kartın sırası; azaldıkça kartlar aşağı iner
    const [hovered, setHovered] = useState(false)
    const [tour, setTour] = useState(0) // açılış turunda önizlenen kart
    const timer = useRef(null)

    useEffect(() => {
        if (hovered || tour >= cards || !wantsMotion()) return undefined
        const id = setTimeout(() => setTour((n) => n + 1), PREVIEW_MS)
        return () => clearTimeout(id)
    }, [tour, hovered, cards])

    const schedule = (delay) => {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => { setTop((n) => n - 1); schedule(STEP_MS) }, delay)
    }
    useEffect(() => () => clearTimeout(timer.current), [])

    const enter = (e) => {
        if (e.pointerType !== 'mouse' || !wantsMotion()) return
        setHovered(true)
        setTour(cards)
        schedule(300)
    }
    const leave = () => { setHovered(false); clearTimeout(timer.current) }
    const button = `inline-flex h-9 items-center justify-center rounded-lg border transition-colors ${
        darkMode ? 'border-slate-700 text-[#93C5FD] hover:bg-slate-800' : 'border-slate-300 text-[#2563EB] hover:bg-[#EFF6FF]'
    }`
    // Liste alttan üste dizilir: şerit aşağı kayarken üstten sıradaki ders girer.
    // Görünen kartların bir üstü ve bir altı da çizilir: kayarken boşluk görünmez.
    const slots = Array.from({ length: cards + 2 }, (_, i) => top - 1 + i)

    return (
        <div className="absolute left-0 top-6 z-10 flex justify-center" style={{ width: 'calc(50% - 40rem)' }}>
            <aside
                data-testid="home-video-rail"
                aria-label={isTr ? 'Ders tanıtım videoları' : 'Lesson intro videos'}
                style={{ width: CARD_WIDTH }}
            >
                <p className={`mb-3 text-sm font-bold leading-5 ${darkMode ? 'text-[#F1F5F9]' : 'text-[#0B1F4D]'}`}>
                    {isTr ? '🎬 Dersleri 40 saniyede tanı' : '🎬 Each lesson in 40 seconds'}
                </p>
                <div
                    className="relative overflow-hidden rounded-xl"
                    style={{ height: cards * STEP - 14 }}
                    onPointerEnter={enter}
                    onPointerMove={() => { if (hovered) schedule(STEP_MS) }}
                    onPointerLeave={leave}
                >
                    {slots.map((slot) => {
                        const row = slot - top
                        const visible = row >= 0 && row < cards
                        return (
                            <div
                                key={slot}
                                className="absolute inset-x-0 top-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                                style={{ transform: `translateY(${row * STEP}px)` }}
                            >
                                <VideoCard
                                    slug={SLUGS[mod(cards - 1 - slot, SLUGS.length)]}
                                    darkMode={darkMode}
                                    isTr={isTr}
                                    compact
                                    hidden={!visible}
                                    playPreview={!hovered && visible && row === tour && wantsMotion()}
                                />
                            </div>
                        )
                    })}
                </div>
                <div className="mt-3 flex gap-2">
                    <button type="button" className={`${button} w-9`} onClick={() => { setTour(cards); setTop(top + 1) }} aria-label={isTr ? 'Yukarı kaydır' : 'Slide up'}>
                        <ChevronUp className="h-4 w-4" />
                    </button>
                    <button type="button" className={`${button} w-9`} onClick={() => { setTour(cards); setTop(top - 1) }} aria-label={isTr ? 'Aşağı kaydır' : 'Slide down'}>
                        <ChevronDown className="h-4 w-4" />
                    </button>
                    <button type="button" data-testid="home-video-rail-all" className={`${button} flex-1 text-xs font-semibold`} onClick={onShowAll}>
                        {isTr ? `Tümü (${SLUGS.length})` : `All (${SLUGS.length})`}
                    </button>
                </div>
            </aside>
        </div>
    )
}
