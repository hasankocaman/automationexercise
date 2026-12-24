// Filmlerin müziği ve sesleri: örnek dosyası yok, her örnek hesaplanır.
// İki kullanıcısı var: render.mjs (MP4 üretimi) ve oynatıcı (Worker içinde).
export function synth({ duration, music, cues }, SR) {
    const N = Math.round(duration * SR)
    const L = new Float32Array(N), R = new Float32Array(N)
    const hz = (m) => 440 * 2 ** ((m - 69) / 12)
    function add(at, len, fn, gain = 1, pan = 0) {
        const s = Math.floor(at * SR), n = Math.floor(len * SR)
        for (let i = 0; i < n && s + i < N; i++) { const v = fn(i / SR, i / n) * gain; L[s + i] += v * (1 - Math.max(0, pan)); R[s + i] += v * (1 + Math.min(0, pan)) }
    }
    let seed = 7
    const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1 }
    const sin = (f, x) => Math.sin(2 * Math.PI * f * x)
    const BEAT = 60 / music.bpm, BAR = BEAT * 4
    const CH = music.chords, START = music.start
    for (let b = 0; START + b * BAR < duration - 3; b++) {
        const c = CH[b % CH.length], at = START + b * BAR
        c.slice(1).forEach((m, k) => add(at, BAR * 1.15, (x, p) => (sin(hz(m), x) + .35 * sin(hz(m) * 2.003, x)) * Math.min(1, x / .35) * (1 - p) ** .7, .03, (k - 1.5) * .3))
        for (let q = 0; q < 4; q++) {
            if (at > 5) add(at + q * BEAT, .24, (x) => Math.sin(2 * Math.PI * (46 * x + 9 * (1 - Math.exp(-x * 28)))) * Math.exp(-x * 13), .2)
            if (at > 11) add(at + (q + .5) * BEAT, .05, (x) => noise() * Math.exp(-x * 90), .035, .25)
        }
        for (const q of [0, 1.5, 2.5]) add(at + q * BEAT, .5, (x) => (sin(hz(c[0]), x) + .3 * sin(hz(c[0]) * 2, x)) * Math.exp(-x * 5) * Math.min(1, x * 200), .11)
        for (let e = 0; e < 8; e++) { const m = c[1 + [0, 2, 1, 3, 2, 1, 3, 2][e]] + 12; add(at + e * BEAT / 2, .5, (x) => (sin(hz(m), x) + .25 * sin(hz(m) * 3, x)) * Math.exp(-x * 9), .032, e % 2 ? .4 : -.4) }
    }
    const ding = (at, m = 84, g = .09) => { add(at, .8, (x) => (sin(hz(m), x) + .4 * sin(hz(m) * 2.76, x) * Math.exp(-x * 14)) * Math.exp(-x * 6), g); }
    const thud = (at, g = .5) => add(at, .7, (x) => Math.sin(2 * Math.PI * (38 * x + 7 * (1 - Math.exp(-x * 18)))) * Math.exp(-x * 6) + .25 * noise() * Math.exp(-x * 26), g)
    const whoosh = (at, len = .9, g = .05) => { let y = 0; add(at, len, (x, p) => { y += (.04 + .22 * Math.sin(Math.PI * p)) * (noise() - y); return y * Math.sin(Math.PI * p) }, g * 3) }
    const type = (a, b, n) => { for (let i = 0; i < n; i++) add(a + (b - a) * (i + .3 * Math.abs(noise())) / n, .03, (x) => noise() * Math.exp(-x * 190), .05, noise() * .3) }
    const tick = (at, g = .07) => add(at, .08, (x) => noise() * Math.exp(-x * 100), g)
    const alarm = (at, g = .09) => add(at, 1.5, (x) => (sin(hz(45), x) + sin(hz(46), x) + .5 * sin(hz(51), x)) * Math.exp(-x * 2.4), g)
    const chord = (at, notes) => notes.forEach((m, i) => add(at + i * .03, 3.5, (x) => (sin(hz(m), x) + .25 * sin(hz(m) * 2, x)) * Math.exp(-x * 1.1) * Math.min(1, x * 60), .06, (i - 2.5) * .15))
    // Ses olayları sahnenin kendisinde yazılı: görüntü ile aynı zamanları paylaşır.
    const SFX = { ding, thud, whoosh, type, tick, alarm, chord }
    for (const [name, ...args] of cues) SFX[name](...args)
    let peak = 0
    for (let i = 0; i < N; i++) { const f = Math.min(1, (duration - i / SR) / 1.5); L[i] = Math.tanh(L[i] * f * 1.2); R[i] = Math.tanh(R[i] * f * 1.2); peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])) }
    return { L, R, peak }
}

if (typeof WorkerGlobalScope !== 'undefined') onmessage = ({ data }) => {
    const { L, R, peak } = synth(data, data.rate)
    postMessage({ L, R, peak }, [L.buffer, R.buffer])
}
