// Konu filmi kapısı: listedeki her filmin sahne dosyası ve sekmesi var mı,
// sahnelerin hepsi listede mi, sahne sözdizimi sağlam mı? Sahneler <script> ile
// yüklendiği için bozuk ya da eksik bir dosyayı vite build göremez.
import { readdirSync, readFileSync } from 'node:fs'
import { Script } from 'node:vm'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { TOPIC_FILMS } from '../src/data/topicFilms.js'

const dir = new URL('../public/films/scenes/', import.meta.url)
const files = new Set(readdirSync(dir))
const errors = []
for (const [key, title] of Object.entries(TOPIC_FILMS)) {
    const [lesson, section] = key.split('/'), file = `${lesson}--${section}.js`
    if (!SECTION_SLUGS[`/${lesson}`]?.some((s) => s.slug === section)) errors.push(`${key}: böyle bir sekme yok`)
    if (!title.tr || !title.en) errors.push(`${key}: başlık iki dilde olmalı`)
    if (!files.delete(file)) { errors.push(`${key}: sahne dosyası yok (${file})`); continue }
    const code = readFileSync(new URL(file, dir), 'utf8')
    try { new Script(code, { filename: file }) } catch (e) { errors.push(`${file}: ${e.message}`) }
    if (!/\bask: \[/.test(code) || !/\bkeep: /.test(code)) errors.push(`${file}: soru (ask) ve kapanış cümlesi (keep) zorunlu`)
}
for (const file of files) errors.push(`${file}: src/data/topicFilms.js listesinde yok`)
if (errors.length) { console.error(`❌ Konu filmleri:\n  ${errors.join('\n  ')}`); process.exit(1) }
console.log(`✅ Konu filmleri: ${Object.keys(TOPIC_FILMS).length} film, sahneleri ve sekmeleri yerinde.`)
