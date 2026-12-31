// src/components/HomeButton.jsx
//
// Site genelindeki 🏠 düğmesi: bulunduğu sayfanın BAŞINA kaydırır (kullanıcı
// kararı, 2026-12-22 — sayfadan çıkmaz; ana sayfaya dönüş üst başlıktaki
// "← Ana Sayfa" düğmesiyle olur).
//
// App.jsx'te TEK YERDE render edilir. Önceden 12 sayfanın her birinde kendi
// kopyası vardı: 7 farklı renk, 3 farklı konum, ana sayfada hiç yoktu ve ders
// sayfalarındaki kopya sohbet düğmesiyle (bottom-4 right-4) aynı noktaya
// oturup onu örtüyordu. Kopyalar sessizce ayrıştığı için tek dosyaya alındı.
//
// Konum: sağ alt köşe yığınının üstü — sohbet 16–56 px, yorumlar 80–120 px,
// 🏠 144 px. z-katmanı yüzen sohbet/yorum panelinin BİR ALTINDA: panel
// açılınca düğmenin üstüne biner, tersi olmaz.
//
// /qa-shop* sayfalarında render edilmez: orada aynı işi yapan ⬆ düğmesi
// geçiş şeridinin parçasıdır ve /qa-shop bir otomasyon hedefidir.

import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const HARIC = ['/qa-shop']

export default function HomeButton() {
    const { language } = useLanguage()
    const { pathname } = useLocation()
    const isTr = language === 'tr'

    const yol = pathname.replace(/\/+$/, '') || '/'
    if (HARIC.some((p) => yol === p || yol.startsWith(`${p}-`) || yol.startsWith(`${p}/`))) return null

    const basaDon = () => {
        let azHareket = false
        try {
            azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        } catch {
            // eski tarayıcı
        }
        window.scrollTo({ top: 0, behavior: azHareket ? 'auto' : 'smooth' })
    }

    const etiket = isTr ? 'Sayfanın başına dön' : 'Back to top of page'

    return (
        <button
            type="button"
            data-testid="back-to-top-btn"
            data-floating="button"
            onClick={basaDon}
            aria-label={etiket}
            title={etiket}
            className="fixed bottom-36 right-4 z-[998] flex h-11 w-11 items-center justify-center rounded-full bg-[#2563EB] text-xl text-white shadow-lg shadow-blue-600/30 ring-2 ring-white/70 transition hover:scale-110 hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
        >
            <span aria-hidden="true">🏠</span>
        </button>
    )
}
