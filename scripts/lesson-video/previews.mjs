// Ana sayfadaki video şeridinin küçük dosyaları: tanıtım videosunun üç anından
// kesilmiş ~5 sn'lik sessiz önizleme + küçük kapak. Asıl videoyu yeniden
// ürettikten sonra koştur:
//   node scripts/lesson-video/previews.mjs [slug...]      (boş = hepsi)
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LESSON_VIDEOS } from '../../src/data/lessonVideos.js'

const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg'
const DIR = join(dirname(fileURLToPath(import.meta.url)), '../../public/videos')
const CUTS = [8, 15, 23] // her derste anlatım sahnelerine denk gelen saniyeler
const LEN = 1.8

const ffmpeg = (args) => new Promise((ok, fail) => {
    const p = spawn(FFMPEG, ['-loglevel', 'error', '-y', ...args], { stdio: 'inherit' })
    p.on('error', fail)
    p.on('exit', (code) => (code === 0 ? ok() : fail(new Error(`ffmpeg ${code}: ${args.at(-1)}`))))
})

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LESSON_VIDEOS)
for (const slug of slugs) {
    await Promise.all(['tr', 'en'].map(async (lang) => {
        const file = (kind, ext) => join(DIR, `${slug}-${kind}-${lang}.${ext}`)
        const trims = CUTS.map((s, i) => `[0:v]trim=${s}:${s + LEN},setpts=PTS-STARTPTS[c${i}]`).join(';')
        await ffmpeg(['-i', file('intro', 'mp4'), '-an', '-filter_complex',
            `${trims};${CUTS.map((_, i) => `[c${i}]`).join('')}concat=n=${CUTS.length},scale=640:-2,fps=24,format=yuv420p`,
            '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-movflags', '+faststart', file('preview', 'mp4')])
        await ffmpeg(['-i', file('intro', 'jpg'), '-vf', 'scale=640:-2', '-q:v', '6', file('thumb', 'jpg')])
    }))
    console.log('OK', slug)
}
