import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { trackEvent } from '../lib/analytics'
import './LiveCode.css'

/* Canlı Kod: kod satır satır yazılır, biten her satırın etkisi yandaki uygulamada görünür.
   İzleyen bir satırı değiştirir ("Ne değişirse?") ve sonucun nasıl değiştiğini görür.
   Veri: src/data/liveCode/<ders>.js → L => ({ '<sekme>': {
     title, file, lang, stage: 'browser' | 'memory' | 'table' | 'boxes', init: { ...ilk durum },
     variants: [{ name, lines: [{ c: 'kod', say: 'ne oldu', do: { ...durum farkı } | (s) => fark, wait?: ms }] }] } })
   Durum hep baştan katlanarak bulunur; bu yüzden geri adım ve satıra tıklama bedavadır. */
const DATA = import.meta.glob('../data/liveCode/*.js')
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fold = (scene, lines, n) => lines.slice(0, n).reduce((s, l) => ({ ...s, ...(typeof l.do === 'function' ? l.do(s) : l.do) }), scene.init)

function Code({ text, lang }) {
    const P = window.Prism
    const g = P?.languages[lang]
    if (!g) return <span>{text}</span>
    return <span dangerouslySetInnerHTML={{ __html: P.highlight(text, g, lang) }} />
}

/* Tarayıcı: { url, page, els: { id: {v, err} }, look, hand, busy } ; sayfalar scene.pages içindedir. */
function Browser({ scene, s }) {
    const box = useRef(null)
    const [at, setAt] = useState(null)
    useLayoutEffect(() => {
        const place = () => {
            const n = s.hand && box.current?.querySelector(`[data-el="${s.hand}"]`)
            setAt(n ? [n.offsetLeft + Math.min(n.offsetWidth * 0.6, 150), n.offsetTop + n.offsetHeight * 0.55] : null)
        }
        place()
        const ro = new ResizeObserver(place)
        ro.observe(box.current)
        return () => ro.disconnect()
    }, [s])
    return (
        <div className={`lc-win ${scene.phone ? 'lc-phone' : ''}`}>
            <div className="lc-bar"><i /><i /><i /><span>{s.url || (scene.phone ? '📱' : 'about:blank')}</span></div>
            <div className="lc-page" ref={box}>
                {(scene.pages[s.page] ?? []).map((e) => {
                    const v = s.els?.[e.id]?.v
                    const cls = `lc-${e.k} ${s.look === e.id ? 'lc-look' : ''}`
                    if (e.k === 'input') return <div key={s.page + e.id} data-el={e.id} className={cls}><small>{e.t}</small><b>{v ? <span key={v} className="lc-typed">{v}</span> : <em>&nbsp;</em>}</b></div>
                    return <div key={s.page + e.id} data-el={e.id} className={cls}>{v ?? e.t}</div>
                })}
                {s.busy && <div className="lc-busy">{s.busy}</div>}
                {at && <span aria-hidden="true" className="lc-hand" style={{ transform: `translate(${at[0]}px, ${at[1]}px)` }}>👆</span>}
            </div>
        </div>
    )
}

/* Bellek: { vars: [[ad, tür, kutuNo | değer]], heap: { no: { t, items } }, hot, out } ; aynı kutuyu gösteren iki değişken aynı oka bakar. */
const HUES = ['#38bdf8', '#f59e0b', '#a78bfa']
function Memory({ scene, s, L }) {
    const box = useRef(null)
    // Yalnız sayı ve yazı tutan sahnede nesne sütunu boş durmasın.
    const heap = useMemo(() => scene.init.heap || scene.variants.some((v) => v.lines.some((l) => l.do.heap)), [scene])
    const [wires, setWires] = useState([])
    useLayoutEffect(() => {
        const draw = () => {
            const o = box.current.getBoundingClientRect()
            setWires((s.vars ?? []).flatMap(([name, , ref]) => {
                if (!s.heap?.[ref]) return []
                const a = box.current.querySelector(`[data-var="${name}"]`)?.getBoundingClientRect()
                const b = box.current.querySelector(`[data-obj="${ref}"]`)?.getBoundingClientRect()
                return a && b ? [[a.right - o.left, a.top + a.height / 2 - o.top, b.left - o.left, b.top + b.height / 2 - o.top, HUES[Object.keys(s.heap).indexOf(ref) % 3]]] : []
            }))
        }
        draw()
        const ro = new ResizeObserver(draw)
        ro.observe(box.current)
        return () => ro.disconnect()
    }, [s])
    return (
        <div className="lc-win lc-mem">
            <div className="lc-cols" ref={box}>
                <div><h5>{L('Değişkenler', 'Variables')}</h5>{(s.vars ?? []).map(([n, t, r]) => <div key={n} data-var={n} className="lc-var"><small>{t}</small><b>{n}</b>{!s.heap?.[r] && <span className="lc-item">{r}</span>}</div>)}</div>
                {heap && <div><h5>{scene.heap ?? L('Bellekteki nesneler', 'Objects in memory')}</h5>{Object.entries(s.heap ?? {}).map(([id, h], i) => (
                    <div key={id} data-obj={id} className={`lc-obj ${s.hot === id ? 'lc-look' : ''}`} style={{ borderColor: HUES[i % 3] }}><small>{h.t}</small><div>{h.items.length ? h.items.map((x) => <span key={x} className="lc-item">{x}</span>) : <em>{L('boş', 'empty')}</em>}</div></div>))}</div>}
                <svg aria-hidden="true">{wires.map(([x1, y1, x2, y2, c], i) => <g key={i} stroke={c} fill={c}><path fill="none" strokeWidth="3" d={`M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2 - 7} ${y2}`} /><path d={`M${x2 - 9} ${y2 - 5} L${x2 - 1} ${y2} L${x2 - 9} ${y2 + 5}Z`} /></g>)}</svg>
            </div>
            <pre className="lc-out"><small>{L('Konsol', 'Console')}</small>{'\n'}{s.out || ' '}</pre>
        </div>
    )
}

/* Tablo: scene.cols, scene.rows ; { show: [satır sırası], cols: [sütunlar] | undefined, vals: { satır: { sütun: yeni değer } } } */
function Table({ scene, s, L }) {
    const show = s.show ?? []
    return (
        <div className="lc-win">
            <div className="lc-bar"><span>{s.show ? L(`${show.length} satır`, `${show.length} row${show.length === 1 ? '' : 's'}`) : L('sonuç yok', 'no result yet')}</span></div>
            <div className="lc-tab" style={{ height: (scene.rows.length + 1) * 40 + 8 }}>
                <div className="lc-tr lc-th">{scene.cols.map((c) => <span key={c} className={s.cols && !s.cols.includes(c) ? 'lc-off' : ''}>{c}</span>)}</div>
                {scene.rows.map((r, i) => {
                    const p = show.indexOf(i)
                    return <div key={i} aria-hidden={p < 0} className={`lc-tr ${p < 0 ? 'lc-gone' : ''}`} style={{ transform: `translate(${p < 0 ? 40 : 0}px, ${((p < 0 ? i : p) + 1) * 40}px)` }}>{r.map((v, k) => { const w = s.vals?.[i]?.[scene.cols[k]]; return <span key={k} className={`${s.cols && !s.cols.includes(scene.cols[k]) ? 'lc-off' : ''} ${w === undefined ? '' : 'lc-chg'}`}>{w ?? v}</span> })}</div>
                })}
                {s.show && !show.length && <p className="lc-none">{L('Hiç satır gelmedi', 'No rows came back')}</p>}
            </div>
        </div>
    )
}

/* Kutular: scene.boxes = [[id, başlık]] ; { in: { id: [öğe | [öğe, 'ok'|'bad'|'off']] }, hot: id, out: terminal yazısı }.
   Dosya, container, mesaj, commit… bir kutudan ötekine geçen her şey için. */
function Boxes({ scene, s, L }) {
    const hasOut = scene.variants.some((v) => v.lines.some((l) => typeof l.do === 'function' || 'out' in l.do))
    return (
        <div className="lc-win lc-mem">
            <div className="lc-boxes" style={{ '--n': Math.min(scene.boxes.length, 3) }}>
                {scene.boxes.map(([id, t]) => (
                    <div key={id} className={`lc-box ${s.hot === id ? 'lc-look' : ''}`}><h5>{t}</h5>{(s.in?.[id] ?? []).map((x, i) => { const [text, k] = Array.isArray(x) ? x : [x]; return <span key={i} className={`lc-item ${k ? `lc-i-${k}` : ''}`}>{text}</span> })}</div>
                ))}
            </div>
            {hasOut && <pre className="lc-out"><small>{L('Çıktı', 'Output')}</small>{'\n'}{s.out || ' '}</pre>}
        </div>
    )
}
const STAGES = { browser: Browser, memory: Memory, table: Table, boxes: Boxes }

export default function LiveCode({ basePath, section, darkMode, language }) {
    const [make, setMake] = useState(null)
    const lesson = basePath.slice(1)
    useEffect(() => {
        let on = true
        DATA[`../data/liveCode/${lesson}.js`]?.().then((m) => { if (on) setMake(() => m.default) })
        return () => { on = false }
    }, [lesson])
    const L = useMemo(() => (tr, en) => (language === 'tr' ? tr : en), [language])
    const scene = useMemo(() => make?.(L)[section], [make, L, section])
    if (!scene) return null
    return <Player key={`${lesson}/${section}/${language}`} id={`${lesson}/${section}`} scene={scene} L={L} darkMode={darkMode} />
}

function Player({ id, scene, L, darkMode }) {
    const [pick, setPick] = useState(0)
    const [n, setN] = useState(0) // biten satır sayısı
    const [typed, setTyped] = useState(0) // yazılmakta olan satırın harfleri
    const [run, setRun] = useState(false)
    const lines = scene.variants[pick].lines
    const line = lines[n]
    const done = !line
    const s = fold(scene, lines, n)
    const Stage = STAGES[scene.stage]

    useEffect(() => {
        if (!run) return
        if (done) { setRun(false); trackEvent('live_code_end', { scene: id, variant: pick }); return }
        const quick = calm()
        // Satır bitince etkisi okunacak kadar beklenir, sonra sıradaki satır yazılır.
        const pause = typed === 0 && n > 0 ? 1500 + (lines[n - 1].wait ?? 0) : 0
        const t = typed < line.c.length && !quick
            ? setTimeout(() => setTyped(typed + 1), pause || 28)
            : setTimeout(() => { setN(n + 1); setTyped(0) }, quick ? 1500 : 250)
        return () => clearTimeout(t)
    }, [run, done, typed, n, line, lines, id, pick])

    const go = (k) => { setRun(false); setTyped(0); setN(Math.max(0, Math.min(lines.length, k))) }
    const play = () => { if (done) { setN(0); setTyped(0) } setRun(!run || done); if (!run) trackEvent('live_code_play', { scene: id, variant: pick }) }
    const choose = (i) => {
        const next = scene.variants[i].lines
        const same = next.findIndex((l, k) => l.c !== lines[k]?.c)
        setPick(i); setTyped(0); setN(Math.max(0, same < 0 ? 0 : same)); setRun(true)
        trackEvent('live_code_variant', { scene: id, variant: i })
    }
    const base = scene.variants[0].lines.map((l) => l.c)
    const last = lines[n - 1]
    const tone = done ? s.result?.[0] : ''
    return (
        <section data-testid="live-code" data-step={n} data-result={tone || undefined} aria-label={L('Canlı kod', 'Live code')} className={`lc ${darkMode ? 'lc-dark' : ''}`}>
            <header><b>⚡ {L('Canlı kod', 'Live code')}</b><span>{scene.title}</span></header>
            <div className="lc-grid">
                <div className="lc-code">
                    <div className="lc-bar"><i /><i /><i /><span>{scene.file}</span></div>
                    <ol>
                        {lines.map((l, i) => (
                            <li key={i} className={`${i === n - 1 ? 'lc-now' : ''} ${pick && !base.includes(l.c) ? 'lc-diff' : ''}`}>
                                <button type="button" className="no-hover-scale" onClick={() => go(i + 1)} aria-label={L(`${i + 1}. satıra kadar çalıştır: ${l.c}`, `Run up to line ${i + 1}: ${l.c}`)}>
                                    {i < n ? <Code text={l.c} lang={scene.lang} /> : <><Code text={i === n ? l.c.slice(0, typed) : ''} lang={scene.lang} />{i === n && run && <u />}<s>{i === n ? l.c.slice(typed) : l.c}</s></>}
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="lc-stage"><Stage scene={scene} s={s} L={L} /></div>
            </div>
            <p aria-live="polite" className={`lc-say ${tone ? `lc-${tone}` : ''}`}>
                {done && s.result && <b>{s.result[1]}</b>}
                <span>{last ? last.say : L('Başlat’a bas: her satır yazıldıkça uygulamada ne değiştiğini izle.', 'Press Start and watch what each line changes in the app.')}</span>
            </p>
            <div className="lc-ctl">
                <button type="button" data-testid="lc-play" className="lc-main" onClick={play}>{run ? L('⏸ Duraklat', '⏸ Pause') : done ? L('↻ Baştan', '↻ Replay') : n ? L('▶ Devam', '▶ Continue') : L('▶ Başlat', '▶ Start')}</button>
                <button type="button" onClick={() => go(n - 1)} disabled={!n}>{L('← Satır geri', '← Line back')}</button>
                <button type="button" data-testid="lc-next" onClick={() => go(n + 1)} disabled={done}>{L('Satır ileri →', 'Next line →')}</button>
            </div>
            <div className="lc-if" role="group" aria-label={L('Ne değişirse?', 'What if?')}>
                <b>{L('Kodu değiştir, etkisini gör:', 'Change the code, see the effect:')}</b>
                {scene.variants.map((v, i) => <button key={i} type="button" data-testid="lc-variant" aria-pressed={i === pick} onClick={() => choose(i)}>{v.name}</button>)}
            </div>
        </section>
    )
}
