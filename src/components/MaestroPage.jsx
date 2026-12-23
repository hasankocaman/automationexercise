import { useEffect, useRef, useState } from 'react'
import TopicPage from './TopicPage'
import { maestroData } from '../data/maestroData'
import { useLanguage } from '../context/LanguageContext'

/* ─── Flow → Cihaz → Rapor zinciri ────────────────────────────────────────────
 * Bir Maestro koşumunun uçtan uca yolu: YAML flow, CLI, koşum yeri (yerel
 * emülatör ya da bulut cihaz), makinece okunur rapor ve raporun gittiği üç
 * yer. Sayfanın geri kalan sekmeleri bu zincirin her halkasını ayrı anlatır;
 * banner kullanıcıya baştan büyük resmi gösterir. Ayrı CSS dosyası yok —
 * yalnızca Tailwind (yeni sayfa, efekt paketi ihtiyacı doğarsa sonra eklenir).
 */
function MaestroChain({ isTr }) {
    const stages = [
        { icon: '📄', label: 'YAML flow' },
        { icon: '🎼', label: 'Maestro CLI' },
        { icon: '📱', label: isTr ? 'Emülatör / BrowserStack' : 'Emulator / BrowserStack' },
        { icon: '🧾', label: 'JUnit XML' },
        { icon: '📊', label: 'Azure Tests · Allure · Grafana' },
    ]
    return (
        <div className="rounded-2xl border border-violet-300/40 bg-violet-500/5 p-3 md:p-4" data-testid="maestro-chain">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-violet-500 dark:text-violet-300">
                {isTr ? 'Bir Maestro koşumunun yolu' : 'The path of a Maestro run'}
            </div>
            {/* Kartlar tek, temadan bağımsız renkte: açık ve koyu temada aynı
                kontrastı verir (tema geçersiz kılmaları bg-white'ı griye
                çevirip metni okunmaz yapıyordu). Yarım genişlikte sığmayan
                aşama alt satıra kayar, kutudan taşmaz. */}
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-2">
                {stages.map((s, i) => (
                    <li key={s.label} className="flex items-center gap-1">
                        <span className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-violet-600 px-3 py-2 text-sm font-semibold text-white shadow-sm">
                            <span aria-hidden="true">{s.icon}</span>
                            <span>{s.label}</span>
                        </span>
                        {i < stages.length - 1 && (
                            <span aria-hidden="true" className="px-0.5 font-bold text-violet-400">→</span>
                        )}
                    </li>
                ))}
            </ol>
        </div>
    )
}

/* ─── maestro test konsolu ──────────────────────────────────────────────────
 * Kullanıcı `maestro test` yazınca bir flow'un komut komut koşuşunu gösterir.
 * Gerçek bir cihaz yok; amaç çıktının biçimini (her komut için ayrı satır,
 * sonda özet) tanıtmak. Bilinmeyen komutta ne yazılabileceğini söyler.
 */
function MaestroConsole({ isTr }) {
    const [input, setInput] = useState('')
    const [output, setOutput] = useState(
        isTr
            ? 'Maestro konsoluna hoş geldin.\nBir flow koşmak için: maestro test login.yaml'
            : 'Welcome to the Maestro console.\nTo run a flow: maestro test login.yaml'
    )
    const timersRef = useRef([])
    useEffect(() => () => timersRef.current.forEach((t) => clearTimeout(t)), [])

    const lines = isTr
        ? ['Launch app "com.ornek.magaza"', 'Tap on "Giriş Yap"', 'Input text qa@ornek.com', 'Assert that "Hoş geldin" is visible']
        : ['Launch app "com.example.shop"', 'Tap on "Log In"', 'Input text qa@example.com', 'Assert that "Welcome" is visible']

    function runFlow(raw) {
        timersRef.current.forEach((t) => clearTimeout(t))
        timersRef.current = []
        setOutput((prev) => `${prev}\n> ${raw}\n\n Running on emulator-5554\n`)
        lines.forEach((line, i) => {
            const t = setTimeout(() => {
                setOutput((prev) => `${prev}  ✅  ${line}\n`)
            }, (i + 1) * 380)
            timersRef.current.push(t)
        })
        const done = setTimeout(() => {
            setOutput((prev) => `${prev}\n[Passed] login (${lines.length} ${isTr ? 'komut' : 'commands'})`)
        }, (lines.length + 1) * 380)
        timersRef.current.push(done)
    }

    function onKeyDown(e) {
        if (e.key !== 'Enter') return
        const raw = input.trim()
        setInput('')
        if (!raw) return
        if (/^maestro\s+test\b/i.test(raw)) {
            runFlow(raw)
        } else {
            setOutput((prev) => `${prev}\n> ${raw}\n` + (isTr
                ? `Komut tanınmadı. Deneyebileceğin komut:\n- maestro test login.yaml`
                : `Command not recognized. Try:\n- maestro test login.yaml`))
        }
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-700 px-3 py-2 text-xs text-slate-400">
                <span>maestro</span>
                <span>{isTr ? 'HAZIR' : 'READY'}</span>
            </div>
            <pre className="max-h-64 overflow-auto whitespace-pre-wrap px-3 py-2 font-mono text-xs leading-relaxed md:text-sm" data-testid="maestro-console-output">{output}</pre>
            <div className="flex items-center gap-2 border-t border-slate-700 px-3 py-2">
                <span className="font-mono text-violet-300">$</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    className="min-h-[36px] flex-1 bg-transparent font-mono text-base text-slate-100 outline-none placeholder:text-slate-500 md:text-sm"
                    placeholder={isTr ? 'Komut yaz ve Enter\'a bas...' : 'Type a command and press Enter...'}
                    aria-label={isTr ? 'Maestro konsol komutu' : 'Maestro console command'}
                    data-testid="maestro-console-input"
                />
            </div>
        </div>
    )
}

function MaestroBanner() {
    const { language } = useLanguage()
    const isTr = language === 'tr'
    return (
        <div className="mt-4 grid gap-3 md:grid-cols-2" data-testid="maestro-banner">
            <MaestroChain isTr={isTr} />
            <MaestroConsole key={isTr ? 'tr' : 'en'} isTr={isTr} />
        </div>
    )
}

function MaestroPage() {
    return (
        <div className="maestro-page">
            <TopicPage
                data={maestroData}
                gradient="from-violet-600 to-fuchsia-600"
                bgLight="bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-50"
                extraBanner={<MaestroBanner />}
            />
        </div>
    )
}

export default MaestroPage
