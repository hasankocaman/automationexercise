// Canlı Kod sahneleri: sekme gerçekten var mı, her değişken bir sonuca varıyor mu, iki dil de dolu mu?
import { readdirSync } from 'node:fs'
import { SECTION_SLUGS } from '../src/utils/sectionRoutes.js'

const dir = new URL('../src/data/liveCode/', import.meta.url)
const errors = []
let scenes = 0
for (const file of readdirSync(dir)) {
    const lesson = file.replace('.js', '')
    const make = (await import(new URL(file, dir))).default
    const [tr, en] = [make((t) => t), make((_, e) => e)]
    for (const [tab, scene] of Object.entries(tr)) {
        scenes++
        const at = `${lesson}/${tab}`
        if (!SECTION_SLUGS[`/${lesson}`]?.some((s) => s.slug === tab)) errors.push(`${at}: böyle bir sekme yok`)
        for (const [lang, sc] of [['tr', scene], ['en', en[tab]]]) {
            if (!sc.title) errors.push(`${at} ${lang}: başlık yok`)
            if (lang === 'en' && /[ığşçöüİĞŞÇÖÜ]/.test(JSON.stringify(sc))) errors.push(`${at}: İngilizcede Türkçe harf var`)
            sc.variants.forEach((v) => {
                let s = { ...sc.init }
                v.lines.forEach((l, i) => {
                    if (!l.c || !l.say || !l.do) errors.push(`${at} ${lang} "${v.name}" satır ${i + 1}: c, say ve do zorunlu`)
                    if (s.result) errors.push(`${at} "${v.name}": sonuç son satırdan önce geldi`)
                    s = { ...s, ...(typeof l.do === 'function' ? l.do(s) : l.do) }
                    if (sc.stage === 'browser' && s.page) {
                        const ids = sc.pages[s.page]?.map((e) => e.id)
                        if (!ids) errors.push(`${at} "${v.name}" satır ${i + 1}: ${s.page} sayfası yok`)
                        else for (const k of ['look', 'hand']) if (s[k] && !ids.includes(s[k])) errors.push(`${at} "${v.name}" satır ${i + 1}: ${k}=${s[k]} bu sayfada yok`)
                    }
                    if (sc.stage === 'boxes') for (const id of Object.keys(s.in ?? {})) if (!sc.boxes.some(([b]) => b === id)) errors.push(`${at} "${v.name}": ${id} kutusu yok`)
                })
                if (!['ok', 'bad'].includes(s.result?.[0]) || !s.result[1]) errors.push(`${at} ${lang} "${v.name}": sonuca varmıyor`)
            })
        }
    }
}
if (errors.length) { console.error(`❌ Canlı Kod:\n${errors.join('\n')}`); process.exit(1) }
console.log(`✅ Canlı Kod: ${scenes} sahne, her değişken iki dilde bir sonuca varıyor.`)
