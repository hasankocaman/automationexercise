import { useState } from 'react'
import { highlightGlossaryTerms } from './TermTooltip'

const LIMIT = 60 // kelime: bundan kısa metin hiç katlanmaz
const FIRST = 22 // görünen parça en az bu kadar kelime taşır, sonra ilk cümle sonunda kesilir

/** Metni görünen giriş + katlanan devam olarak böler; kısa metinde devam boştur. */
function split(text) {
    if (text.split(/\s+/).length <= LIMIT) return [text, '']
    // Cümle sonu: nokta/soru/ünlem + boşluk + büyük harf ya da tırnak ("3. sekme", "örn. x" bölünmez).
    for (const m of text.matchAll(/[.!?]["”’)*]*\s+(?=["“‘(*]*\p{Lu})/gu)) {
        const at = m.index + m[0].length
        const words = text.slice(0, at).trim().split(/\s+/).length
        if (words < FIRST) continue
        const rest = text.slice(at)
        return rest.split(/\s+/).length < 20 ? [text, ''] : [text.slice(0, at), rest]
    }
    return [text, '']
}

/* Uzun açıklama: önce ilk bir iki cümle, gerisi istenince. Devamı DOM'da kalır
   (sayfa içi arama motoru metni eksilmez), yalnızca gizlenir. */
export default function FoldedText({ text, language, darkMode }) {
    const [open, setOpen] = useState(false)
    const [first, rest] = split(text)
    if (!rest) return highlightGlossaryTerms(text, language, darkMode)
    const isTr = language === 'tr'
    return (
        <>
            {highlightGlossaryTerms(first, language, darkMode)}
            <span hidden={!open} data-testid="folded-rest">{highlightGlossaryTerms(rest, language, darkMode)}</span>
            {' '}
            <button
                type="button"
                data-testid="fold-toggle"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="inline-flex min-h-[36px] items-center px-1 font-bold underline underline-offset-4"
            >
                {open ? (isTr ? 'Kısalt' : 'Show less') : (isTr ? 'Devamını oku' : 'Read more')}
            </button>
        </>
    )
}
