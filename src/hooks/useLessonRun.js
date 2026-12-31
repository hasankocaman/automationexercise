import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { TIME_LIMIT_MS, getStatus, runCode, subscribe, warm } from '../lib/lessonEditor/runner'

// Kod string diff'i DEĞİL — gerçek çalıştırılan programın çıktısı karşılaştırılır.
// Girinti/boşluk gibi biçimsel farkları yok sayar.
const normalizeOutput = (text) => (text || '').replace(/\s+/g, ' ').trim()

const PAGE_API = /\b(document|window|alert|confirm|prompt|localStorage|sessionStorage) is not defined/

function errorText(lang, error, code, isTr) {
    if (lang === 'js' && PAGE_API.test(error)) {
        return `${error}\n${isTr
            ? '💡 Bu editör kodu sayfadan ayrı çalıştırır; document, window ve alert burada yok. Sonucu console.log ile yazdır.'
            : '💡 This editor runs code separately from the page, so document, window and alert are not available. Print the result with console.log.'}`
    }
    if (lang === 'python' && error.includes('I/O error') && /\binput\s*\(/.test(code)) {
        return `${error}\n${isTr
            ? '💡 Bu editörde input() klavyeden okuyamaz. Değeri doğrudan bir değişkene ata.'
            : '💡 input() cannot read from the keyboard in this editor. Assign the value to a variable instead.'}`
    }
    return error
}

function timeoutText(lang, isTr) {
    const seconds = TIME_LIMIT_MS[lang] / 1000
    return isTr
        ? `Süre doldu: kod ${seconds} saniyede bitmediği için durduruldu. Büyük olasılıkla hiç bitmeyen bir döngü var. Durma koşulunu kontrol edip yeniden çalıştır.`
        : `Time is up: the code was stopped because it did not finish in ${seconds} seconds. Most likely a loop never ends. Check its stop condition and run again.`
}

/** Ders editörlerinin ortak çalıştırma durumu. `expected` null ise yalnızca çalışması yeterlidir. */
export function useLessonRun({ lang, expected, onFirstSuccess, isTr }) {
    const status = useSyncExternalStore(subscribe, () => getStatus(lang))
    const [output, setOutput] = useState('')
    const [passed, setPassed] = useState(null)
    const [celebrating, setCelebrating] = useState(false)
    const [running, setRunning] = useState(false)
    const [attempts, setAttempts] = useState(0)
    const token = useRef(0)

    useEffect(() => { warm(lang) }, [lang])
    useEffect(() => () => { token.current += 1 }, []) // sayfadan çıkılınca geç gelen sonuç yok sayılır

    const fail = (text) => {
        setOutput('❌ ' + text)
        if (expected != null) { setPassed(false); setAttempts((a) => a + 1) }
    }

    const run = async (payload) => {
        const mine = ++token.current
        setRunning(true); setOutput(''); setPassed(null)
        const result = await runCode(lang, payload)
        if (mine !== token.current) return
        setRunning(false)
        if (result.loadFailed) {
            setOutput(isTr
                ? '❌ Çalıştırma ortamı yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.'
                : '❌ The runtime could not be loaded. Check your connection and try again.')
        } else if (result.timeout) fail(timeoutText(lang, isTr))
        else if (result.error != null) fail(errorText(lang, result.error, payload.code, isTr))
        else {
            setOutput(result.output || '(no output)')
            if (expected == null) return onFirstSuccess?.()
            const isMatch = normalizeOutput(result.output) === normalizeOutput(expected)
            setPassed(isMatch)
            if (isMatch) { setCelebrating(true); onFirstSuccess?.() } else setAttempts((a) => a + 1)
        }
    }

    const reset = useCallback(() => {
        token.current += 1
        setRunning(false)
        setPassed(null)
    }, [])

    return { status, output, passed, celebrating, stopCelebrating: () => setCelebrating(false), running, attempts, run, fail, reset }
}
