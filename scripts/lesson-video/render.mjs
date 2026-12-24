#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Ders tanıtım videosu üreticisi.
//
// Sahneyi (<ders>.html) tarayıcıda açar, her kareyi window.seek(t) ile
// çizdirip görüntüsünü alır, müziği ve sesleri kodla üretir, ffmpeg ile
// public/videos/ altına MP4 + kapak görseli yazar. Kare zamana değil t'ye bağlı
// olduğu için makinenin hızı sonucu değiştirmez.
//
//   node scripts/lesson-video/render.mjs --lesson java --lang tr --stills   yalnızca örnek kareler
//   node scripts/lesson-video/render.mjs --lesson java --lang tr            tam video
//
// FFmpeg: PATH'te ya da FFMPEG_PATH ortam değişkeninde.
// ─────────────────────────────────────────────────────────────────────────────
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, writeFileSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const HERE = dirname(fileURLToPath(import.meta.url))
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1] }
const lang = arg('lang', 'tr')
const lesson = arg('lesson', 'playwright')
const FPS = 30, WORKERS = 4
const TMP = join(arg('tmp', tmpdir()), `lesson-video-${lesson}-${lang}`)
const OUT = join(HERE, '..', '..', 'public', 'videos')
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg'

const browser = await chromium.launch()
async function open() {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
    page.on('pageerror', (e) => { console.error('sahne hatası:', e.message); process.exitCode = 1 })
    const own = join(HERE, `${lesson}.html`) // kendi sayfası yoksa scenes/<ders>.js, film.html içinde oynar
    await page.goto(existsSync(own) ? `${pathToFileURL(own)}?lang=${lang}` : `${pathToFileURL(join(HERE, 'film.html'))}?s=${lesson}&lang=${lang}`)
    await page.evaluate(() => window.ready.then(() => {}))
    return page
}

mkdirSync(TMP, { recursive: true })

if (process.argv.includes('--stills')) {
    const { default: sharp } = await import('sharp')
    const times = (arg('at', '') || Array.from({ length: 20 }, (_, i) => 1 + i * 2).join()).split(',').map(Number)
    const page = await open()
    const cols = Number(arg('cols', 4)), w = Math.floor(1920 / cols), h = Math.round(w * 9 / 16)
    const items = []
    for (const [i, at] of times.entries()) {
        await page.evaluate((v) => window.seek(v), at)
        items.push({ input: await sharp(await page.screenshot()).resize(w - 6, h - 6).png().toBuffer(), left: (i % cols) * w, top: Math.floor(i / cols) * h })
    }
    const out = join(TMP, 'stills.png')
    await sharp({ create: { width: w * cols, height: h * Math.ceil(times.length / cols), channels: 3, background: '#777' } }).composite(items).png().toFile(out)
    console.log(out)
    await browser.close()
    process.exit()
}

// ── Kareler ──
const started = Date.now()
const first = await open()
const { duration, poster, music, cues } = await first.evaluate(() => ({ duration: DURATION, poster: POSTER, music: MUSIC, cues: CUES }))
const total = Math.round(duration * FPS)
const pages = [first, ...await Promise.all(Array.from({ length: WORKERS - 1 }, open))]
let next = 0
await Promise.all(pages.map(async (page) => {
    while (next < total) {
        const i = next++
        await page.evaluate((v) => window.seek(v), i / FPS)
        await page.screenshot({ path: join(TMP, `${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 94 })
    }
}))
await first.evaluate((v) => window.seek(v), poster)
mkdirSync(OUT, { recursive: true })
await first.screenshot({ path: join(OUT, `${lesson}-intro-${lang}.jpg`), type: 'jpeg', quality: 82 })
await browser.close()
console.log(`${total} kare, ${Math.round((Date.now() - started) / 1000)} sn`)

// ── Ses: örnek dosyası yok, her şey hesaplanır ──
const SR = 44100, N = Math.round(duration * SR)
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
const wav = Buffer.alloc(44 + N * 4), k = .7 / peak * 32767
wav.write('RIFF', 0); wav.writeUInt32LE(36 + N * 4, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22)
wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(N * 4, 40)
for (let i = 0; i < N; i++) { wav.writeInt16LE(Math.round(L[i] * k), 44 + i * 4); wav.writeInt16LE(Math.round(R[i] * k), 46 + i * 4) }
writeFileSync(join(TMP, 'music.wav'), wav)

// ── Birleştirme ──
const mp4 = join(OUT, `${lesson}-intro-${lang}.mp4`)
const run = spawnSync(FFMPEG, ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', join(TMP, '%05d.jpg'), '-i', join(TMP, 'music.wav'),
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', '28', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-shortest', mp4], { stdio: 'inherit' })
if (run.status !== 0) { console.error('ffmpeg başarısız', run.error?.message ?? ''); process.exit(1) }
rmSync(TMP, { recursive: true, force: true })
console.log(`${mp4}  ${(statSync(mp4).size / 1048576).toFixed(1)} MB`)
