import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ASYNC_LIMIT_MS } from '../lib/lessonEditor/execute'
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

const stoppedText = (isTr) => (isTr
    ? `⏹ ${ASYNC_LIMIT_MS / 1000} saniye sonra durduruldu: hâlâ bekleyen bir setTimeout ya da durdurulmamış bir setInterval var.`
    : `⏹ Stopped after ${ASYNC_LIMIT_MS / 1000} seconds: a setTimeout is still waiting or a setInterval was never cleared.`)

/** Ders editörlerinin ortak çalıştırma durumu. `expected` null ise yalnızca çalışması yeterlidir. */
export function useLessonRun({ lang, expected, onFirstSuccess, isTr }) {
    const status = useSyncExternalStore(subscribe, () => getStatus(lang))
    const [output, setOutput] = useState('')
    const [failed, setFailed] = useState(false)
    const [passed, setPassed] = useState(null)
    const [celebrating, setCelebrating] = useState(false)
    const [running, setRunning] = useState(false)
    const [attempts, setAttempts] = useState(0)
    const token = useRef(0)

    useEffect(() => { warm(lang) }, [lang])
    useEffect(() => () => { token.current += 1 }, []) // sayfadan çıkılınca geç gelen sonuç yok sayılır

    const fail = (text, printed) => {
        setOutput(`${printed ? `${printed}\n` : ''}❌ ${text}`)
        setFailed(true)
        if (expected != null) { setPassed(false); setAttempts((a) => a + 1) }
    }

    const run = async (payload) => {
        const mine = ++token.current
        setRunning(true); setOutput(''); setFailed(false); setPassed(null)
        const result = await runCode(lang, payload, (partial) => { if (mine === token.current) setOutput(partial) })
        if (mine !== token.current) return
        setRunning(false)
        if (result.loadFailed) {
            setOutput(isTr
                ? '❌ Çalıştırma ortamı yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.'
                : '❌ The runtime could not be loaded. Check your connection and try again.')
        } else if (result.timeout) fail(timeoutText(lang, isTr), result.output)
        else if (result.error != null) fail(errorText(lang, result.error, payload.code, isTr), result.output)
        else {
            const shown = result.output || '(no output)'
            setOutput(result.stopped ? `${shown}\n${stoppedText(isTr)}` : shown)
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

    return { status, output, failed, passed, celebrating, stopCelebrating: () => setCelebrating(false), running, attempts, run, fail, reset }
}
