#!/usr/bin/env node
// scripts/check-learning-path.mjs
//
// Öğrenme yolu TEK KAYNAKTAN gelir (src/utils/guidedLearningPath.js). Bu kapı,
// o kaynağın sitenin geri kalanıyla tutarlı kaldığını doğrular:
//
//   1. Yayındaki (noindex/dynamic olmayan) her sayfa ya tam olarak BİR adıma
//      bağlıdır ya da NON_PATH_ROUTES'ta gerekçesiyle durur. Yeni bir ders
//      eklenip yola bağlanmazsa şerit o sayfada görünmez ve "sıradaki ders"
//      kartı çıkmaz — hiçbir şey kırılmadığı için bu fark edilmez. Kapı bu yüzden var.
//   2. Yoldaki her rota gerçekten var olan bir route'tur (ölü bağlantı yok).
//   3. Adım numaraları 1..N ardışıktır, id'ler benzersizdir.
//   4. Bölümler (hero özeti) her adımı TAM BİR KEZ kapsar ve adım sırasını bozmaz.
//   5. Her rotanın iki dilli başlığı vardır; asıl derslerin açıklaması vardır.
//   6. Seçim adımlarının başlığı/alt metni vardır.
//
// Bozuk girdiyle sınamak için: bir dersi GUIDED_STAGES'ten silip build'i koştur.

import { ROUTE_SEO } from '../src/utils/seo.js'
import {
    GUIDED_STAGES,
    GUIDED_PHASES,
    LESSONS,
    NON_PATH_ROUTES,
} from '../src/utils/guidedLearningPath.js'

const errors = []
const fail = (msg) => errors.push(msg)

const published = ROUTE_SEO.filter((r) => !r.noindex && !r.dynamic).map((r) => r.path)
const allRoutes = new Set(ROUTE_SEO.map((r) => r.path))

// Rota → kaç kez bağlandı
const seen = new Map()
for (const stage of GUIDED_STAGES) {
    for (const role of ['intro', 'lessons', 'related']) {
        for (const route of stage[role] || []) {
            seen.set(route, [...(seen.get(route) || []), `${stage.num}.${stage.id}/${role}`])
        }
    }
}

// 1 — kapsam
for (const route of published) {
    const where = seen.get(route)
    if (NON_PATH_ROUTES[route] !== undefined) {
        if (where) fail(`${route}: hem NON_PATH_ROUTES'ta hem yolda (${where.join(', ')}) — birini seç`)
        continue
    }
    if (!where) fail(`${route}: yayındaki bu sayfa hiçbir adıma bağlı değil. GUIDED_STAGES'e ekle ya da gerekçesiyle NON_PATH_ROUTES'a yaz.`)
    else if (where.length > 1) fail(`${route}: birden fazla adımda (${where.join(', ')}) — bir sayfa yolda tek yerde durur`)
}
for (const route of Object.keys(NON_PATH_ROUTES)) {
    if (!allRoutes.has(route)) fail(`NON_PATH_ROUTES ölü kayıt: ${route} artık bir route değil`)
}

// 2 — ölü bağlantı
for (const route of seen.keys()) {
    if (!allRoutes.has(route)) fail(`${route}: yolda geçiyor ama seo.js'te böyle bir route yok`)
}

// 3 — numaralar
const ids = new Set()
GUIDED_STAGES.forEach((stage, i) => {
    if (stage.num !== i + 1) fail(`adım ${stage.id}: num=${stage.num}, beklenen ${i + 1} (numaralar ardışık olmalı)`)
    if (ids.has(stage.id)) fail(`adım id tekrar ediyor: ${stage.id}`)
    ids.add(stage.id)
    if (!['single', 'choice', 'sequence'].includes(stage.type)) fail(`adım ${stage.id}: bilinmeyen tip ${stage.type}`)
    if (!stage.lessons?.length) fail(`adım ${stage.id}: asıl ders yok`)
    if (stage.type === 'single' && stage.lessons.length !== 1) fail(`adım ${stage.id}: single tipte tam bir asıl ders olmalı`)
    if (!stage.label?.tr || !stage.label?.en) fail(`adım ${stage.id}: label iki dilli olmalı`)
    if (!stage.summary?.tr || !stage.summary?.en) fail(`adım ${stage.id}: summary iki dilli olmalı`)
    // 6
    if (stage.type === 'choice') {
        if (!stage.choiceHeading?.tr || !stage.choiceHeading?.en) fail(`adım ${stage.id}: choiceHeading iki dilli olmalı`)
        if (!stage.choiceSubtitle?.tr || !stage.choiceSubtitle?.en) fail(`adım ${stage.id}: choiceSubtitle iki dilli olmalı`)
    }
})

// 4 — bölümler
const covered = []
for (const phase of GUIDED_PHASES) {
    if (!phase.label?.tr || !phase.label?.en) fail(`bölüm ${phase.id}: label iki dilli olmalı`)
    for (const id of phase.stageIds) {
        if (!ids.has(id)) fail(`bölüm ${phase.id}: olmayan adım ${id}`)
        covered.push(id)
    }
}
const order = GUIDED_STAGES.map((s) => s.id)
if (covered.join() !== order.join()) {
    fail(`bölümler adımları tam bir kez ve sırasıyla kapsamalı.\n    bölümler: ${covered.join(' → ')}\n    adımlar : ${order.join(' → ')}`)
}

// 5 — başlık / açıklama
for (const [route, places] of seen) {
    const entry = LESSONS[route]
    if (!entry?.title?.tr || !entry?.title?.en) {
        fail(`${route}: LESSONS'ta iki dilli başlık yok`)
        continue
    }
    if (places.some((p) => p.endsWith('/lessons')) && (!entry.desc?.tr || !entry.desc?.en)) {
        fail(`${route}: asıl ders, LESSONS'ta iki dilli desc gerekli (kartta görünür)`)
    }
}
for (const route of Object.keys(LESSONS)) {
    if (!seen.has(route)) fail(`LESSONS ölü kayıt: ${route} hiçbir adımda geçmiyor`)
}

if (errors.length) {
    console.error(`\n✗ check-learning-path: ${errors.length} sorun\n`)
    for (const e of errors) console.error(`  - ${e}`)
    console.error('')
    process.exit(1)
}

console.log(`✓ check-learning-path: ${GUIDED_STAGES.length} adım, ${GUIDED_PHASES.length} bölüm, ${seen.size} ders bağlı, ${Object.keys(NON_PATH_ROUTES).length} bilinçli istisna`)
