// src/hooks/useMediaQuery.js
// Bir CSS media query'nin anlık sonucunu döner ve değişince yeniden render eder.
// Yerleşimi değiştirmek için (öğeyi bir yerden başka yere taşımak) kullanılır;
// yalnızca görünürlük gerekiyorsa Tailwind sınıfları (md:hidden) yeterlidir.

import { useEffect, useState } from 'react'

export default function useMediaQuery(query) {
    const read = () => {
        try {
            return window.matchMedia(query).matches
        } catch {
            return false
        }
    }
    const [matches, setMatches] = useState(read)

    useEffect(() => {
        let mql
        try {
            mql = window.matchMedia(query)
        } catch {
            return undefined
        }
        const onChange = () => setMatches(mql.matches)
        onChange()
        mql.addEventListener?.('change', onChange)
        return () => mql.removeEventListener?.('change', onChange)
    }, [query])

    return matches
}
