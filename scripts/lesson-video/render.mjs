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
import { synth } from '../../public/films/audio.js'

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
    // Konu filmleri (<ders>--<sekme>) public/films/ altında durur; çıplak oynatıcıyla açılır.
    if (lesson.includes('--')) await page.goto(`${pathToFileURL(join(HERE, '../../public/films/player.html'))}?s=${lesson}&lang=${lang}&bare=1`)
    else await page.goto(existsSync(own) ? `${pathToFileURL(own)}?lang=${lang}` : `${pathToFileURL(join(HERE, 'film.html'))}?s=${lesson}&lang=${lang}`)
    await page.waitForFunction(() => window.ready)
    await page.evaluate(() => window.ready.then(() => {}))
    // Videoya yedek yazı tipi gömülmesin: sayfada kabul edilir, kayıtta edilmez.
    const missing = await page.evaluate(() => window.missingFonts || [])
    if (missing.length) throw new Error(`Yazı tipi inemedi: ${missing.join(', ')}`)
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
const SR = 44100, { L, R, peak } = synth({ duration, music, cues }, SR), N = L.length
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
