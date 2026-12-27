// Konu filmi kapısı: listedeki her filmin sahne dosyası ve sekmesi var mı,
// sahnelerin hepsi listede mi, sahne sözdizimi sağlam mı? Sahneler <script> ile
// yüklendiği için bozuk ya da eksik bir dosyayı vite build göremez.
import { readdirSync, readFileSync } from 'node:fs'
import { Script, createContext, runInContext } from 'node:vm'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { SITE_FILMS, TOPIC_FILMS } from '../src/data/topicFilms.js'

const dir = new URL('../public/films/scenes/', import.meta.url)
const files = new Set(readdirSync(dir))
const voices = new Set(readdirSync(new URL('../voice/', dir)))
const errors = []
for (const [key, title] of Object.entries({ ...TOPIC_FILMS, ...SITE_FILMS })) {
    const [lesson, section] = key.split('/'), file = `${lesson}--${section}.js`
    if (!(key in SITE_FILMS) && !SECTION_SLUGS[`/${lesson}`]?.some((s) => s.slug === section.split('~')[0])) errors.push(`${key}: böyle bir sekme yok`)
    if (!title.tr || !title.en) errors.push(`${key}: başlık iki dilde olmalı`)
    if (!files.delete(file)) { errors.push(`${key}: sahne dosyası yok (${file})`); continue }
    const code = readFileSync(new URL(file, dir), 'utf8')
    try { new Script(code, { filename: file }) } catch (e) { errors.push(`${file}: ${e.message}`) }
    if (!/\bask: \[/.test(code) || !/\bkeep: /.test(code)) errors.push(`${file}: soru (ask) ve kapanış cümlesi (keep) zorunlu`)
    // wire() zamanı düz sayı ister; { in: 5 } verilirse çizgi sahnenin başından beri görünür.
    if (/wire\([^(){};]*, \{ in: /.test(code)) errors.push(`${file}: wire() zamanı { in: } ile değil sayıyla verilir`)
    // Ses dosyası metinden üretilir (scripts/lesson-video/narrate.mjs); eksikse film sessiz kalır.
    if (!/\bvoice: /.test(code)) errors.push(`${file}: anlatıcı metni (voice) yok`)
    for (const lang of ['tr', 'en']) if (!voices.delete(`${lesson}--${section}-${lang}.mp3`)) errors.push(`${file}: ${lang} ses dosyası yok`)
    // Zaman çizelgesi de sesle birlikte üretilir; metne satır eklenip ses yenilenmezse film ile söz kayar.
    if (!voices.delete(file)) { errors.push(`${file}: ses zaman çizelgesi yok`); continue }
    const from = code.indexOf('voice: L('), said = JSON.parse(readFileSync(new URL(`../voice/${file}`, dir), 'utf8').slice(10))
    const [tr, en] = runInContext(code.slice(from + 7, code.indexOf(']]),', from) + 3), createContext({ L: (...both) => both }))
    for (const [lang, lines] of [['tr', tr], ['en', en]]) {
        if (said[lang]?.said.length !== lines.length || lines.some(([t], i) => Math.abs(said[lang].at[i + 1]?.[0] - t) > 0.01 && !said[lang].at.some(([s]) => Math.abs(s - t) < 0.01))) errors.push(`${file}: ${lang} sesi metinle uyuşmuyor, yeniden üret`)
    }
}
for (const file of voices) errors.push(`${file}: filmi olmayan ses dosyası`)
for (const file of files) errors.push(`${file}: src/data/topicFilms.js listesinde yok`)
if (errors.length) { console.error(`❌ Konu filmleri:\n  ${errors.join('\n  ')}`); process.exit(1) }
console.log(`✅ Konu filmleri: ${Object.keys(TOPIC_FILMS).length} film, sahneleri ve sekmeleri yerinde.`)
