import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Telefonda sağ alttaki yüzen düğmeler (sohbet, yorum, 🏠, 🗺️, "kaldığın yer")
// okunan metnin ve kod editörünün üstüne biniyordu. Aşağı kaydırırken ve bir
// alana yazarken gizlenir; yukarı kaydırınca ya da sayfa başında geri gelir.
//
// Durum <html data-floating-hidden> olarak yazılır; gizleme kuralı index.css'te
// ve yalnızca dar ekranda geçerlidir. Düğmeler `data-floating` taşır; paneli açık
// olan (`data-floating="open"`) hiç gizlenmez.

const NEAR_TOP = 80
const HIDE_AFTER = 24
const SHOW_AFTER = 40

const isTyping = (el) => Boolean(el?.matches?.('input, textarea, select, [contenteditable="true"]')) && !el.closest('[data-floating]')

export default function useFloatingControlsAutoHide() {
    const { pathname } = useLocation()

    useEffect(() => {
        const root = document.documentElement
        // iOS'un sayfa sonundaki esneme hareketi "yukarı kaydırma" sayılmasın.
        const position = () => Math.min(Math.max(window.scrollY, 0), Math.max(root.scrollHeight - window.innerHeight, 0))
        let last = position()
        let travelled = 0
        let hiddenByScroll = false
        let typing = isTyping(document.activeElement)

        const apply = () => { root.toggleAttribute('data-floating-hidden', hiddenByScroll || typing) }
        const onScroll = () => {
            const now = position()
            const delta = now - last
            last = now
            if (now < NEAR_TOP) {
                hiddenByScroll = false
                travelled = 0
            } else {
                // Yön değişince sayaç sıfırlanır: küçük titremeler durumu değiştirmez.
                travelled = Math.sign(delta) === Math.sign(travelled) ? travelled + delta : delta
                if (travelled > HIDE_AFTER) hiddenByScroll = true
                else if (travelled < -SHOW_AFTER) hiddenByScroll = false
            }
            apply()
        }
        const onFocusIn = (event) => { typing = isTyping(event.target); apply() }
        const onFocusOut = () => { typing = false; apply() }

        apply()
        window.addEventListener('scroll', onScroll, { passive: true })
        document.addEventListener('focusin', onFocusIn)
        document.addEventListener('focusout', onFocusOut)
        return () => {
            window.removeEventListener('scroll', onScroll)
            document.removeEventListener('focusin', onFocusIn)
            document.removeEventListener('focusout', onFocusOut)
            root.removeAttribute('data-floating-hidden')
        }
    }, [pathname])
}
