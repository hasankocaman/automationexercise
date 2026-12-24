#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Sosyal medya klibi kaydedici — social-out/<id>/
//
// Yayınlanan sitedeki GERÇEK bir film bloğunu (video-scene) alır, sahneyi
// kadraja oturtur, üstüne açılış kartı / kısa altyazı / kapanış kartı bindirir
// ve videoya kaydeder. Tanımlar src/data/socialClipsData.js'tedir.
//
// NEDEN ayrı bir kompozisyon değil de sitenin kendi bloğu: klip sitede
// gerçekten olan şeyi gösterir. Film güncellenince klip yeniden kaydedilir;
// elle taşınan ikinci bir kopya zamanla ayrışırdı.
//
// NEDEN ürün koduna dokunmuyor: kadraj tamamen bu script'in sayfaya enjekte
// ettiği CSS ve katmandır. Sitede klip için tek bir route, bileşen ya da
// koşul yoktur.
//
// NASIL kaydediyor: tarayıcının ürettiği kareler (CDP screencast) yakalanır,
// sabit 30 fps'e doldurulur ve bir kodlayıcıya borulanır. Sistemde FFmpeg
// varsa MP4 de üretilir; yoksa Playwright'ın kendi kodlayıcısıyla yalnızca
// WebM (o kodlayıcı VP8'den başkasını bilmez).
//
// Kullanım:
//   node scripts/record-social-clip.mjs --list
//   node scripts/record-social-clip.mjs --check
//   node scripts/record-social-clip.mjs --id jmeter-virtual-user
//   node scripts/record-social-clip.mjs --id jmeter-virtual-user --lang tr --format square
//   node scripts/record-social-clip.mjs --all
//   node scripts/record-social-clip.mjs --id jmeter-virtual-user --snap
//       kayıt yapmadan kadrajı gösterir (her sahneden bir kare); metni ya da
//       kadrajı değiştirince ~20 saniyede sonucu görmek için
//
// Kayıt YAYINLANAN siteyi kullanır: önce `npm run build`.
// ─────────────────────────────────────────────────────────────────────────────
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCALES, ROUTE_SEO, SITE_URL, localizedPath } from '../src/utils/seo.js'
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js'
import { socialClipsData } from '../src/data/socialClipsData.js'
import { socialCardsData } from '../src/data/socialCardsData.js'
import { contentForLocale, loadDataModule } from './lib/topicDataModules.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT_ROOT = join(ROOT, 'social-out')
const FPS = 30
const DEFAULT_ACCENT = '#7c3aed'

// Zaman çizelgesi (ms). Sahne süresi klip başına `beatMs` ile değiştirilebilir.
const INTRO_MS = 2400
const FADE_MS = 450
const DEFAULT_BEAT_MS = 3200
const OUTRO_MS = 3000

const LIMITS = { hook: 60, beat: 78, cta: 48, linkedin: 600, x: 200, tags: 3 }

// Kadrajlar. `stage` ekranda görünen ÇERÇEVEDİR (x, y, width, height). Filmin
// sahnesi CSS pikselinde `cssWidth × cssHeight` boyutuna getirilir ve çerçevenin
// içine `inset` kadar pay bırakacak şekilde büyütülür — aktör konumları yüzde
// olduğu için sahne yeniden boyutlanınca düzen bozulmaz.
//
// NEDEN iç pay: filmde aktör etiketleri aktörün ORTASINA hizalıdır ve kenara
// yakın bir aktörün etiketi sahnenin dışına taşar. Sahne çerçeveyle aynı
// boyuttayken taşan kısım kırpılıyordu ("Güvenilir + h…"). Artık sahne taşmaya
// izin verir, çerçeve de o taşmayı içine alacak kadar geniştir.
const FORMATS = {
    vertical: {
        width: 1080, height: 1920,
        // Üstte ~110 px ve altta ~320 px BOŞ bırakılır: Shorts / Reels / TikTok
        // o bantlara kendi arayüzünü (başlık, beğeni, açıklama) bindirir.
        stage: { x: 40, y: 420, width: 1000, height: 690, cssWidth: 400, cssHeight: 276, inset: 64 },
        brand: { x: 56, y: 120, size: 42 },
        title: { x: 56, y: 214, width: 968, size: 62, height: 150 },
        beat: { x: 56, y: 1172, width: 968, size: 56, height: 232 },
        pips: { x: 56, y: 1462, width: 968 },
        url: { x: 56, y: 1524, size: 40 },
        card: { pad: 72, size: 96, sub: 46 },
        thumb: { width: 270, height: 480 },
    },
    square: {
        width: 1080, height: 1080,
        stage: { x: 60, y: 132, width: 960, height: 600, cssWidth: 480, cssHeight: 300, inset: 50 },
        brand: { x: 60, y: 40, size: 34 },
        title: null,
        beat: { x: 60, y: 770, width: 960, size: 42, height: 170 },
        pips: { x: 60, y: 964, width: 960 },
        url: { x: 60, y: 1002, size: 30 },
        card: { pad: 64, size: 70, sub: 36 },
        thumb: { width: 360, height: 360 },
    },
}

/** Çerçeve tanımından sahnenin gerçek konumunu, boyutunu ve ölçeğini türetir. */
function stageBox(format) {
    const s = format.stage
    const scale = (s.width - 2 * s.inset) / s.cssWidth
    const height = s.cssHeight * scale
    return {
        scale,
        left: s.x + s.inset,
        top: Math.round(s.y + (s.height - height) / 2),
        width: s.cssWidth * scale,
        height,
    }
}

// ─── Argümanlar ──────────────────────────────────────────────────────────────

function argValue(name) {
    const eq = process.argv.find((a) => a.startsWith(`--${name}=`))
    if (eq) return eq.slice(name.length + 3)
    const idx = process.argv.indexOf(`--${name}`)
    const next = idx >= 0 ? process.argv[idx + 1] : undefined
    return next && !next.startsWith('--') ? next : undefined
}
const hasFlag = (name) => process.argv.includes(`--${name}`)

// ─── Doğrulama ───────────────────────────────────────────────────────────────

const PICTOGRAPH = /\p{Extended_Pictographic}/u

function pick(value, locale) {
    if (value == null) return ''
    if (typeof value === 'string') return value
    return value[locale] ?? value.en ?? value.tr ?? ''
}

/** Bir sayfanın veri ağacında filmi arar; bulunduğu sekmenin sırasını da verir. */
async function findFilm(hubPath, filmId) {
    const loaded = await loadDataModule(hubPath)
    const sections = contentForLocale(loaded?.data, 'en')?.sections
    if (!Array.isArray(sections)) return { error: `${hubPath} için sekmeli ders verisi bulunamadı.` }

    for (const [sectionIndex, section] of sections.entries()) {
        let found = null
        let gated = false
        const seen = new Set()
        const walk = (node) => {
            if (!node || typeof node !== 'object' || seen.has(node)) return
            seen.add(node)
            if (node.type === 'interview-questions') gated = true
            if (node.type === 'video-scene' && (node.id === filmId || node.filmId === filmId)) found = node
            for (const value of Object.values(node)) walk(value)
        }
        walk(section)
        if (!found) continue

        let film = found
        if (typeof found.lazyLoader === 'function') {
            const mod = await found.lazyLoader()
            film = mod?.default?.[found.filmId] ?? mod?.[found.filmId] ?? null
            if (!film) return { error: `${filmId}: tembel yüklenen film çözülemedi.` }
        }
        return { film, sectionIndex, gated }
    }
    return { error: `${hubPath} verisinde "${filmId}" id'li film yok.` }
}

function checkText(errors, where, value, max) {
    if (typeof value !== 'string' || !value.trim()) { errors.push(`${where}: eksik.`); return }
    if (value !== value.trim()) errors.push(`${where}: başında/sonunda boşluk var.`)
    if (value.length > max) errors.push(`${where}: ${value.length} karakter, sınır ${max}.`)
    if (PICTOGRAPH.test(value)) errors.push(`${where}: emoji içeriyor.`)
    if (value.includes('—')) errors.push(`${where}: em dash yerine iki nokta ya da nokta kullan.`)
}

/** Tüm klip tanımlarını doğrular; her klip için çözülmüş filmi de döndürür. */
async function validateClips() {
    const errors = []
    const resolved = new Map()
    const ids = new Set()

    for (const clip of socialClipsData.clips) {
        const tag = clip.id || '(id yok)'
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(clip.id || '')) errors.push(`${tag}: id kebab-case olmalı.`)
        if (ids.has(clip.id)) errors.push(`${tag}: id yineleniyor.`)
        ids.add(clip.id)

        const segments = String(clip.path || '').split('/').filter(Boolean)
        const hubPath = `/${segments[0] || ''}`
        const hub = ROUTE_SEO.find((entry) => entry.path === hubPath)
        if (segments.length !== 2) { errors.push(`${tag}: path /sayfa/sekme-slug biçiminde olmalı (${clip.path}).`); continue }
        if (!hub || hub.noindex || hub.dynamic) { errors.push(`${tag}: ${hubPath} herkese açık bir sayfa değil.`); continue }

        const found = await findFilm(hubPath, clip.filmId)
        if (found.error) { errors.push(`${tag}: ${found.error}`); continue }

        const expectedSlug = SECTION_SLUGS[hubPath]?.[found.sectionIndex]?.slug
        if (expectedSlug !== segments[1]) {
            errors.push(`${tag}: film "${expectedSlug}" sekmesinde, path "${segments[1]}" diyor. Doğrusu: ${hubPath}/${expectedSlug}`)
        }
        // Mülakat sekmesi artık okuma modunda herkese açık: oradaki filmler de
        // ziyaretçiye görünür, klip yapılabilir (eskiden quiz barajı engeldi).

        const scenes = found.film.scenes || []
        if (!Array.isArray(clip.beats) || clip.beats.length !== scenes.length) {
            errors.push(`${tag}: ${clip.beats?.length ?? 0} beat var, filmde ${scenes.length} sahne var. Sayılar eşit olmalı.`)
        }
        if (clip.beatMs != null && (clip.beatMs < 2200 || clip.beatMs > 5000)) errors.push(`${tag}: beatMs 2200-5000 aralığında olmalı.`)

        for (const locale of LOCALES) {
            checkText(errors, `${tag} → hook.${locale}`, clip.hook?.[locale], LIMITS.hook)
            checkText(errors, `${tag} → cta.${locale}`, clip.cta?.[locale], LIMITS.cta)
            for (const [i, beat] of (clip.beats || []).entries()) {
                checkText(errors, `${tag} → beats[${i}].${locale}`, beat?.[locale], LIMITS.beat)
            }
            const paragraphs = clip.post?.linkedin?.[locale]
            if (!Array.isArray(paragraphs) || !paragraphs.length) {
                errors.push(`${tag} → post.linkedin.${locale}: paragraf dizisi olmalı.`)
            } else {
                checkText(errors, `${tag} → post.linkedin.${locale}`, paragraphs.join('\n\n'), LIMITS.linkedin)
            }
            checkText(errors, `${tag} → post.x.${locale}`, clip.post?.x?.[locale], LIMITS.x)
            for (const text of [...(paragraphs || []), clip.post?.x?.[locale] || '']) {
                if (/https?:\/\/|learnqa\.dev|#\w/.test(text)) {
                    errors.push(`${tag} → post (${locale}): URL ya da etiket yazma; kaydedici ekler.`)
                    break
                }
            }
        }
        if (clip.hook?.tr && clip.hook.tr === clip.hook.en) errors.push(`${tag}: hook iki dilde özdeş.`)

        const tags = clip.tags || []
        if (!Array.isArray(tags) || tags.length < 1 || tags.length > LIMITS.tags) errors.push(`${tag}: 1-${LIMITS.tags} etiket olmalı.`)
        for (const t of tags) if (!/^[A-Za-z0-9]+$/.test(t)) errors.push(`${tag}: etiket yalnızca harf/rakam olabilir (${t}).`)

        // Süre hedefi: 20-35 sn. Dışına çıkan klip ya çok kısa (kanca boşa gider)
        // ya da sosyal akışta izlenmeyecek kadar uzundur.
        const beatMs = clip.beatMs ?? DEFAULT_BEAT_MS
        const totalMs = INTRO_MS + FADE_MS + scenes.length * beatMs + OUTRO_MS
        if (totalMs < 18_000 || totalMs > 36_000) {
            errors.push(`${tag}: süre ${(totalMs / 1000).toFixed(1)} sn (hedef 20-35). Sahne sayısı ${scenes.length}; beatMs ile ayarla ya da başka film seç.`)
        }

        resolved.set(clip.id, { film: found.film, hubPath, totalMs, beatMs })
    }
    return { errors, resolved }
}

// ─── Kodlayıcılar ────────────────────────────────────────────────────────────

function findBundledFfmpeg() {
    const exe = process.platform === 'win32' ? 'ffmpeg-win64.exe' : process.platform === 'darwin' ? 'ffmpeg-mac' : 'ffmpeg-linux'
    const roots = [
        process.env.PLAYWRIGHT_BROWSERS_PATH,
        process.platform === 'win32' && process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
        process.platform === 'darwin' ? join(homedir(), 'Library', 'Caches', 'ms-playwright') : null,
        join(homedir(), '.cache', 'ms-playwright'),
    ].filter(Boolean)
    for (const root of roots) {
        if (!existsSync(root)) continue
        for (const dir of readdirSync(root).filter((name) => name.startsWith('ffmpeg-')).sort().reverse()) {
            const candidate = join(root, dir, exe)
            if (existsSync(candidate)) return candidate
        }
    }
    return null
}

function findSystemFfmpeg() {
    const probe = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' })
    return probe.status === 0 ? 'ffmpeg' : null
}

/** Karelerin borulandığı bir kodlayıcı süreci. */
function startEncoder(bin, outputArgs, outFile) {
    const child = spawn(bin, [
        '-loglevel', 'error', '-y',
        '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', 'pipe:0',
        ...outputArgs, outFile,
    ], { stdio: ['pipe', 'ignore', 'pipe'] })
    let stderr = ''
    child.stderr.on('data', (chunk) => { stderr += chunk })
    child.stdin.on('error', () => {})   // kodlayıcı erken kapanırsa hata `done`dan çıkar
    const done = new Promise((resolve, reject) => {
        child.on('error', reject)
        child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${bin} çıkış kodu ${code}: ${stderr.trim()}`))))
    })
    return {
        async write(frame) {
            if (!child.stdin.write(frame)) await new Promise((resolve) => child.stdin.once('drain', resolve))
        },
        async finish() { child.stdin.end(); await done },
    }
}

const WEBM_ARGS = ['-c:v', 'libvpx', '-b:v', '6M', '-crf', '6', '-qmin', '0', '-qmax', '36', '-deadline', 'good', '-cpu-used', '3', '-threads', '4', '-pix_fmt', 'yuv420p', '-an']
const MP4_ARGS = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an']

// ─── Sayfa içi kadraj ────────────────────────────────────────────────────────
// Bu fonksiyon TARAYICIDA çalışır (page.evaluate); dışarıdaki hiçbir değişkeni
// göremez, her şeyi `spec` ile alır.

function mountClipInPage(spec) {
    const { format, box, accent, filmTitle, brand, hook, cta, url, sceneCount, fadeMs } = spec

    // 1) Filmi bul: aynı sekmede birden fazla film olabilir, başlıkla seçilir.
    const blocks = [...document.querySelectorAll('[data-testid="video-scene-block"]')]
    const block = blocks.find((el) => el.querySelector('h4')?.textContent.trim() === filmTitle)
    if (!block) return { error: `Film bloğu sayfada bulunamadı: "${filmTitle}" (${blocks.length} film var).` }
    const stage = block.querySelector(':scope > div.relative')
    if (!stage) return { error: 'Film bloğunun sahne öğesi bulunamadı (VideoSceneBlock yapısı değişmiş olabilir).' }
    stage.setAttribute('data-clip-stage', 'true')

    // 2) Sahnenin atalarını etkisizleştir: transform/filter/contain taşıyan bir
    //    ata `position: fixed` için yeni bir kapsayıcı blok kurar, overflow'u
    //    da sahneyi kırpar. İkisi de kadrajı sessizce bozar.
    for (let el = stage.parentElement; el && el !== document.documentElement; el = el.parentElement) {
        for (const [prop, value] of [
            ['transform', 'none'], ['filter', 'none'], ['backdrop-filter', 'none'], ['perspective', 'none'],
            ['contain', 'none'], ['will-change', 'auto'], ['overflow', 'visible'], ['animation', 'none'],
            ['clip-path', 'none'], ['mask', 'none'], ['opacity', '1'], ['content-visibility', 'visible'],
        ]) el.style.setProperty(prop, value, 'important')
    }

    const s = format.stage
    const css = `
      html { background:
          radial-gradient(${format.width}px ${format.width * 0.8}px at 88% 4%, ${accent}66, transparent 70%),
          radial-gradient(${format.width * 0.9}px ${format.width * 0.7}px at 0% 100%, #7c3aed4d, transparent 70%),
          #0d0b14 !important; overflow: hidden !important; }
      body { background: transparent !important; overflow: hidden !important; }
      body * { visibility: hidden !important; }
      [data-clip-stage], [data-clip-stage] * { visibility: visible !important; }
      [data-clip-stage] {
          position: fixed !important; left: ${box.left}px !important; top: ${box.top}px !important;
          width: ${s.cssWidth}px !important; height: ${s.cssHeight}px !important; margin: 0 !important;
          transform: scale(${box.scale}) !important; transform-origin: top left !important;
          z-index: 2147483000 !important;
          /* Zemin ve kenarlık çerçeveye devredildi; sahne taşan etiketi kırpmaz. */
          overflow: visible !important; background: transparent !important;
          border-color: transparent !important; box-shadow: none !important;
      }
      /* Kök yığın bağlamında negatif z-index: html zemininin ÜSTÜNDE, sayfa
         içeriğinin ALTINDA boyanır — sahne hangi yığın bağlamında olursa olsun
         çerçevenin önünde kalır. */
      #clip-frame { position: fixed; z-index: -1; left: ${s.x}px; top: ${s.y}px;
          width: ${s.width}px; height: ${s.height}px; border-radius: 30px;
          background: linear-gradient(135deg, #020617 0%, #0f172a 55%, #2e106566 100%);
          box-shadow: 0 0 0 1.5px ${accent}55, 0 10px 40px #000a; }
      #clip-overlay { position: fixed; inset: 0; z-index: 2147483600; pointer-events: none;
          font-family: Inter, 'Segoe UI', system-ui, sans-serif; color: #fff; }
      #clip-overlay * { box-sizing: border-box; }
      .clip-abs { position: absolute; }
      .clip-brand { display: flex; align-items: center; gap: 0.4em; font-weight: 700; letter-spacing: -0.01em; }
      .clip-brand svg { width: 1.5em; height: 1.5em; }
      .clip-title { font-weight: 800; line-height: 1.12; letter-spacing: -0.02em; overflow: hidden; }
      .clip-beat { font-weight: 600; line-height: 1.26; color: #f1f5f9; overflow: hidden;
          border-left: 0.14em solid ${accent}; padding-left: 0.5em; display: flex; align-items: center; }
      .clip-beat > span { display: block; }
      .clip-beat.swap > span { animation: clipBeatIn 320ms ease-out both; }
      @keyframes clipBeatIn { from { opacity: 0; transform: translateY(0.4em); } to { opacity: 1; transform: none; } }
      .clip-pips { display: flex; gap: 12px; }
      .clip-pips i { flex: 1; height: 10px; border-radius: 5px; background: #ffffff26; transition: background 300ms; }
      .clip-pips i.on { background: ${accent}; }
      .clip-url { display: flex; align-items: center; gap: 0.5em; color: #e2e8f0;
          font-family: 'JetBrains Mono', Consolas, monospace; font-weight: 500; }
      /* flex: none — adres tek satıra sıkıştırıldığında nokta ezilip çizgiye dönüşüyordu. */
      .clip-url::before { content: ''; flex: none; width: 0.42em; height: 0.42em; border-radius: 50%; background: ${accent}; }
      .clip-card { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center;
          gap: 0.5em; padding: ${format.card.pad}px; opacity: 0; transition: opacity ${fadeMs}ms ease;
          background:
              radial-gradient(${format.width}px ${format.width * 0.9}px at 85% 10%, ${accent}73, transparent 70%),
              radial-gradient(${format.width * 0.9}px ${format.width * 0.7}px at 0% 100%, #7c3aed59, transparent 70%),
              #0d0b14; }
      .clip-card.show { opacity: 1; }
      .clip-card h1 { margin: 0; font-size: ${format.card.size}px; font-weight: 800; line-height: 1.08; letter-spacing: -0.025em; }
      .clip-card p { margin: 0; font-size: ${Math.round(format.card.sub * 1.2)}px; line-height: 1.25; color: #e2e8f0; font-weight: 600; }
      .clip-card .clip-url { font-size: ${format.card.sub}px; margin-top: 0.6em; }
      .clip-card .clip-brand { font-size: ${format.card.sub}px; margin-bottom: 1.2em; }
    `
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const logo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1a1816" stroke="#ffffff33" stroke-width="1.5"/><path d="M16 34c0-10 7-18 17-18 6 0 11 3 14 8l-8 5c-1-3-3-5-6-5-5 0-8 4-8 10s3 10 8 10c3 0 6-2 7-5h-8v-8h18v4c0 11-7 19-17 19-10 0-17-8-17-20z" fill="#7c3aed"/><path d="M14 49h36" stroke="#10b981" stroke-width="5" stroke-linecap="round"/></svg>'
    const overlay = document.createElement('div')
    overlay.id = 'clip-overlay'
    const place = (box) => `left:${box.x}px;top:${box.y}px;${box.width ? `width:${box.width}px;` : ''}${box.height ? `height:${box.height}px;` : ''}${box.size ? `font-size:${box.size}px;` : ''}`
    overlay.innerHTML = `
      <div class="clip-abs clip-brand" style="${place(format.brand)}">${logo}<span></span></div>
      ${format.title ? `<div class="clip-abs clip-title" data-fit="title" style="${place(format.title)}"></div>` : ''}
      <div class="clip-abs clip-beat" data-fit="beat" style="${place(format.beat)}"><span></span></div>
      <div class="clip-abs clip-pips" style="${place(format.pips)}">${'<i></i>'.repeat(sceneCount)}</div>
      <div class="clip-abs clip-url" style="${place(format.url)}"></div>
      <div class="clip-card show" data-card="intro"><div class="clip-brand">${logo}<span></span></div><h1 data-fit="intro"></h1></div>
      <div class="clip-card" data-card="outro"><div class="clip-brand">${logo}<span></span></div><p></p><div class="clip-url"></div></div>
    `
    document.documentElement.appendChild(overlay)

    const frame = document.createElement('div')
    frame.id = 'clip-frame'
    document.documentElement.appendChild(frame)

    overlay.querySelectorAll('.clip-brand span').forEach((el) => { el.textContent = brand })
    if (format.title) overlay.querySelector('.clip-title').textContent = hook
    overlay.querySelectorAll('.clip-url').forEach((el) => { el.textContent = url })
    overlay.querySelector('[data-card="intro"] h1').textContent = hook
    overlay.querySelector('[data-card="outro"] p').textContent = cta
    const outroUrl = overlay.querySelector('[data-card="outro"] .clip-url')
    outroUrl.style.fontSize = `${Math.round(format.card.size * 0.7)}px`
    outroUrl.style.color = '#fff'
    outroUrl.style.whiteSpace = 'nowrap'

    const beatBox = overlay.querySelector('.clip-beat')
    const beatText = beatBox.querySelector('span')
    const pips = [...overlay.querySelectorAll('.clip-pips i')]
    const overflows = (el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1

    // Sabit punto, metnin uzunluğuna göre taşıyordu: "learnqa.dev/en/playwright"
    // kapanış kartında sağ kenarda kırpılıyor, 58 karakterlik bir kanca da üst
    // başlığın üçüncü satırına düşüp kaydı durduruyordu. Metin, sığana kadar
    // küçültülür; alt sınırın altına inmesi gerekiyorsa `fits` yine raporlar.
    const shrinkToFit = (el, minSize, isOverflowing) => {
        let size = parseFloat(getComputedStyle(el).fontSize)
        while (isOverflowing(el) && size > minSize) {
            size -= 2
            el.style.fontSize = `${size}px`
        }
    }
    shrinkToFit(outroUrl, 34, (el) => el.scrollWidth > el.clientWidth + 1)
    if (format.title) shrinkToFit(overlay.querySelector('.clip-title'), 44, overflows)
    const introCard = overlay.querySelector('[data-card="intro"]')
    shrinkToFit(introCard.querySelector('h1'), 60, () => introCard.scrollHeight > introCard.clientHeight + 1)

    window.__clip = {
        setBeat(index, text) {
            beatText.textContent = text
            beatBox.classList.remove('swap')
            void beatBox.offsetWidth          // animasyonu yeniden başlat
            beatBox.classList.add('swap')
            pips.forEach((pip, i) => pip.classList.toggle('on', i <= index))
        },
        seek(index) {
            // Pip'ler görünmez olduğu için Playwright'ın tıklaması reddedilir;
            // DOM tıklaması görünürlüğe bakmaz ve React'in olay işleyicisini çalıştırır.
            block.querySelector(`[data-testid="video-scene-pip-${index}"]`)?.click()
        },
        card(name, visible) { overlay.querySelector(`[data-card="${name}"]`).classList.toggle('show', visible) },
        fits(beats) {
            const problems = []
            const intro = overlay.querySelector('[data-card="intro"]')
            if (intro.scrollHeight > intro.clientHeight + 1 || intro.querySelector('h1').scrollWidth > intro.clientWidth) problems.push('açılış kartı (hook) kadraja sığmıyor')
            if (format.title && overflows(overlay.querySelector('.clip-title'))) problems.push('üst başlık (hook) alanına sığmıyor')
            if (outroUrl.scrollWidth > outroUrl.clientWidth + 1) problems.push('kapanış kartındaki adres kadraja sığmıyor')
            beats.forEach((text, i) => {
                beatText.textContent = text
                if (overflows(beatBox)) problems.push(`beats[${i}] alanına sığmıyor: "${text}"`)
            })
            beatText.textContent = ''
            return problems
        },
        stageRect() {
            const r = stage.getBoundingClientRect()
            return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }
        },
        sceneLabel() { return block.querySelector('h4 + span')?.textContent.trim() || '' },
    }
    return { ok: true }
}

// ─── Kayıt ───────────────────────────────────────────────────────────────────

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function shortUrl(path, locale) {
    return `learnqa.dev${localizedPath(path.split('/').slice(0, 2).join('/'), locale)}`
}

function trackedUrl(path, locale, source, clipId) {
    return `${SITE_URL}${localizedPath(path, locale)}?utm_source=${source}&utm_medium=social&utm_campaign=clip-${clipId}`
}

function postText(clip, locale) {
    const tags = clip.tags.map((t) => `#${t}`).join(' ')
    return [
        '=== LinkedIn ===',
        clip.post.linkedin[locale].join('\n\n'),
        '',
        trackedUrl(clip.path, locale, 'linkedin', clip.id),
        '',
        tags,
        '',
        '=== X ===',
        `${clip.post.x[locale]} ${trackedUrl(clip.path, locale, 'x', clip.id)} ${tags}`,
        '',
        '=== YouTube Shorts (başlık / açıklama) ===',
        clip.hook[locale],
        `${clip.post.x[locale]} ${trackedUrl(clip.path, locale, 'youtube', clip.id)}`,
        '',
    ].join('\n')
}

/**
 * Klibin sayfasını açar, kadrajı kurar ve kaydetmeden ÖNCE doğrular: sahne
 * beklenen yerde mi, metinler sığıyor mu. Kayıt da önizleme de buradan başlar;
 * ikisinin farklı bir kadraj görmesi mümkün olmasın diye ortak.
 */
async function openClip({ browser, baseUrl, clip, info, locale, formatName }) {
    const format = FORMATS[formatName]
    const { film, hubPath } = info
    const accent = socialCardsData.cards[hubPath]?.accent || DEFAULT_ACCENT
    const outDir = join(OUT_ROOT, clip.id)
    const base = join(outDir, `${clip.id}-${locale}-${formatName}`)
    await mkdir(outDir, { recursive: true })

    const context = await browser.newContext({
        viewport: { width: format.width, height: format.height },
        deviceScaleFactor: 1,
        serviceWorkers: 'block',
        reducedMotion: 'no-preference',
        colorScheme: 'dark',
    })
    const page = await context.newPage()
    try {
        await page.goto(`${baseUrl}${localizedPath(clip.path, locale)}`, { waitUntil: 'load' })
        // Statik kabuk gidene kadar bekle: kabuğun da kendi başlıkları var, React
        // mount olmadan film bloğu aranırsa boş DOM görülür.
        await page.waitForFunction(() => !document.querySelector('[data-seo-fallback]'), undefined, { timeout: 45_000 })
        await page.waitForSelector('[data-testid="video-scene-block"]', { state: 'attached', timeout: 45_000 })
        await page.evaluate(() => document.fonts.ready)

        const beats = clip.beats.map((beat) => beat[locale])
        const box = stageBox(format)
        const mounted = await page.evaluate(mountClipInPage, {
            format, box, accent, fadeMs: FADE_MS,
            filmTitle: pick(film.title, locale).trim(),
            brand: 'LearnQA.dev',
            hook: clip.hook[locale],
            cta: clip.cta[locale],
            url: shortUrl(clip.path, locale),
            sceneCount: beats.length,
        })
        if (mounted.error) throw new Error(mounted.error)

        // Kadraj gerçekten kuruldu mu? Bir ata `position: fixed`i bozarsa sahne
        // beklenen yerde durmaz; kaydetmeden önce ÖLÇ.
        const rect = await page.evaluate(() => window.__clip.stageRect())
        const expected = { x: box.left, y: box.top, width: box.width, height: box.height }
        for (const key of Object.keys(expected)) {
            if (Math.abs(rect[key] - expected[key]) > 2) {
                throw new Error(`Sahne kadraja oturmadı (${key}: beklenen ${Math.round(expected[key])}, ölçülen ${rect[key]}). Sayfa yapısı kadrajı bozuyor.`)
            }
        }
        const problems = await page.evaluate((list) => window.__clip.fits(list), beats)
        if (problems.length) throw new Error(`Metin kadraja sığmıyor:\n    ${problems.join('\n    ')}`)
        await sleep(400)
        return { context, page, beats, format, base, outDir }
    } catch (err) {
        await context.close()
        throw err
    }
}

/**
 * Kayıt yapmadan kadrajı gösterir: açılış kartı, her sahne ve kapanış kartı
 * tek görselde. Bir klibi kaydetmek ~1 dakika sürer; metni ya da kadrajı
 * değiştirince sonucu ~20 saniyede görmek için.
 */
async function snapClip(args) {
    const { default: sharp } = await import('sharp')
    const { context, page, beats, format, base } = await openClip(args)
    try {
        const shots = [await page.screenshot()]
        await page.evaluate(() => { window.__clip.setBeat(0, ''); window.__clip.card('intro', false) })
        for (const [i, text] of beats.entries()) {
            await page.evaluate(([index, value]) => { if (index > 0) window.__clip.seek(index); window.__clip.setBeat(index, value) }, [i, text])
            await sleep(1300)   // aktör geçişi 0,8 sn sürer; bitmeden çekilen kare ara durumu gösterir
            shots.push(await page.screenshot())
        }
        await page.evaluate(() => window.__clip.card('outro', true))
        await sleep(FADE_MS + 250)
        shots.push(await page.screenshot())

        const { width: tw, height: th } = format.thumb
        const cols = Math.min(5, shots.length)
        const rows = Math.ceil(shots.length / cols)
        const pad = 10
        const thumbs = await Promise.all(shots.map((shot) => sharp(shot).resize(tw, th).png().toBuffer()))
        const out = `${base}-snap.png`
        await sharp({ create: { width: pad + cols * (tw + pad), height: pad + rows * (th + pad), channels: 3, background: '#334155' } })
            .composite(thumbs.map((input, i) => ({ input, left: pad + (i % cols) * (tw + pad), top: pad + Math.floor(i / cols) * (th + pad) })))
            .png().toFile(out)
        return out
    } finally {
        await context.close()
    }
}

async function recordClip({ browser, baseUrl, clip, info, locale, formatName, encoders }) {
    const { beatMs } = info
    const { context, page, beats, format, base, outDir } = await openClip({ browser, baseUrl, clip, info, locale, formatName })
    try {

        // ── Kare yakalama ──
        const writers = encoders.map((enc) => ({ ...enc, proc: startEncoder(enc.bin, enc.args, `${base}.${enc.ext}`) }))
        const cdp = await context.newCDPSession(page)
        let firstTs = null
        let lastFrame = null
        let written = 0
        let unique = 0
        let chain = Promise.resolve()
        const emit = (frame, count) => {
            if (count <= 0) return
            written += count
            chain = chain.then(async () => {
                for (let i = 0; i < count; i += 1) for (const w of writers) await w.proc.write(frame)
            })
        }
        cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
            cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
            const frame = Buffer.from(data, 'base64')
            unique += 1
            if (firstTs == null) { firstTs = metadata.timestamp; lastFrame = frame; return }
            // Önceki kare, bu kare gelene kadar ekranda kalmıştı: aradaki süreyi
            // onunla doldur. Böylece çıktı sabit kare hızında ve gerçek zamanlı olur.
            emit(lastFrame, Math.round((metadata.timestamp - firstTs) * FPS) - written)
            lastFrame = frame
        })
        await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, maxWidth: format.width, maxHeight: format.height, everyNthFrame: 1 })
        const startedAt = Date.now()

        // ── Zaman çizelgesi ──
        const marks = [{ label: 'intro', at: 1000 }]
        await sleep(INTRO_MS)
        await page.evaluate(() => { window.__clip.setBeat(0, ''); window.__clip.card('intro', false) })
        for (const [i, text] of beats.entries()) {
            await page.evaluate(([index, value]) => { if (index > 0) window.__clip.seek(index); window.__clip.setBeat(index, value) }, [i, text])
            marks.push({ label: `${i + 1}`, at: Date.now() - startedAt + beatMs * 0.8 })
            await sleep(i === 0 ? beatMs + FADE_MS : beatMs)
        }
        const lastLabel = await page.evaluate(() => window.__clip.sceneLabel())
        await page.evaluate(() => window.__clip.card('outro', true))
        marks.push({ label: 'outro', at: Date.now() - startedAt + OUTRO_MS * 0.6 })
        await sleep(OUTRO_MS)

        await cdp.send('Page.stopScreencast')
        const totalFrames = Math.round(((Date.now() - startedAt) / 1000) * FPS)
        if (!lastFrame) throw new Error('Tarayıcıdan hiç kare gelmedi.')
        emit(lastFrame, totalFrames - written)
        await chain
        for (const w of writers) await w.proc.finish()

        // Film gerçekten sona kadar ilerledi mi? Pip tıklaması işlemezse klip tek
        // sahnede donar ve bunu dosyanın var olması söylemez.
        if (!lastLabel.includes(`${beats.length}/${beats.length}`)) {
            throw new Error(`Film son sahneye ulaşmadı (gösterge: "${lastLabel}", beklenen ${beats.length}/${beats.length}).`)
        }

        await writeFile(join(outDir, `post-${locale}.txt`), postText(clip, locale))
        return { base, marks, seconds: totalFrames / FPS, unique, format }
    } finally {
        await context.close()
    }
}

/** Kodlanmış DOSYADAN kare çıkarıp tek görselde dizer — gözle denetim için. */
async function writeContactSheet({ file, marks, format, ffmpegBin, out }) {
    const { default: sharp } = await import('sharp')
    const tmp = `${out}.frames`
    await rm(tmp, { recursive: true, force: true })
    await mkdir(tmp, { recursive: true })
    const thumbs = []
    for (const [i, mark] of marks.entries()) {
        const png = join(tmp, `${String(i).padStart(2, '0')}.png`)
        const run = spawnSync(ffmpegBin, ['-loglevel', 'error', '-y', '-ss', (mark.at / 1000).toFixed(2), '-i', file, '-frames:v', '1', png])
        if (run.status !== 0 || !existsSync(png)) throw new Error(`Kare çıkarılamadı (${mark.label}): ${run.stderr}`)
        thumbs.push(await sharp(await readFile(png)).resize(format.thumb.width, format.thumb.height).png().toBuffer())
    }
    const cols = Math.min(5, thumbs.length)
    const rows = Math.ceil(thumbs.length / cols)
    const pad = 10
    const { width: tw, height: th } = format.thumb
    await sharp({ create: { width: pad + cols * (tw + pad), height: pad + rows * (th + pad), channels: 3, background: '#334155' } })
        .composite(thumbs.map((input, i) => ({ input, left: pad + (i % cols) * (tw + pad), top: pad + Math.floor(i / cols) * (th + pad) })))
        .png().toFile(out)
    await rm(tmp, { recursive: true, force: true })
}

// ─── Ana akış ────────────────────────────────────────────────────────────────

async function main() {
    const { errors, resolved } = await validateClips()

    if (hasFlag('list')) {
        for (const clip of socialClipsData.clips) {
            const info = resolved.get(clip.id)
            console.log(`${clip.id}  ${clip.path}  ${info ? `${(info.totalMs / 1000).toFixed(1)} sn, ${info.film.scenes.length} sahne` : '(geçersiz)'}`)
        }
    }
    if (errors.length) {
        console.error(`✗ Klip verisi geçersiz (${errors.length}):\n  ${errors.join('\n  ')}`)
        process.exit(1)
    }
    if (hasFlag('check') || hasFlag('list')) {
        if (hasFlag('check')) console.log(`✓ Sosyal klip verisi geçerli: ${socialClipsData.clips.length} klip.`)
        return
    }

    const id = argValue('id')
    const clips = hasFlag('all') ? socialClipsData.clips : socialClipsData.clips.filter((clip) => clip.id === id)
    if (!clips.length) {
        console.error(id ? `✗ Böyle bir klip yok: ${id}. Tanımlılar: ${socialClipsData.clips.map((c) => c.id).join(', ')}` : '✗ --id <klip> ya da --all gerekli (--list ile bak).')
        process.exit(1)
    }
    const langArg = argValue('lang') || 'both'
    const locales = langArg === 'both' ? LOCALES : [langArg]
    if (locales.some((l) => !LOCALES.includes(l))) { console.error('✗ --lang tr | en | both'); process.exit(1) }
    const formatName = argValue('format') || 'vertical'
    if (!FORMATS[formatName]) { console.error(`✗ --format ${Object.keys(FORMATS).join(' | ')}`); process.exit(1) }

    // Kodlayıcılar: sistemde FFmpeg varsa MP4 + WebM, yoksa Playwright'ınkiyle WebM.
    const systemFfmpeg = findSystemFfmpeg()
    const bundledFfmpeg = findBundledFfmpeg()
    const webmBin = systemFfmpeg || bundledFfmpeg
    if (!webmBin) {
        console.error('✗ Kodlayıcı bulunamadı. `npx playwright install chromium` ya da `winget install Gyan.FFmpeg` çalıştır.')
        process.exit(1)
    }
    const encoders = [{ ext: 'webm', bin: webmBin, args: WEBM_ARGS }]
    if (systemFfmpeg) encoders.push({ ext: 'mp4', bin: systemFfmpeg, args: MP4_ARGS })

    // Sunucu: verilmediyse dist/ için kendi preview sunucusunu açar.
    let baseUrl = argValue('base-url')
    let server = null
    if (!baseUrl) {
        if (!existsSync(join(ROOT, 'dist', 'index.html'))) {
            console.error('✗ dist/ yok. Kaydedici yayınlanan siteyi kaydeder: önce `npm run build`.')
            process.exit(1)
        }
        const { preview } = await import('vite')
        server = await preview({ root: ROOT, logLevel: 'error', preview: { port: 4177, strictPort: false, open: false } })
        baseUrl = server.resolvedUrls.local[0].replace(/\/$/, '')
    }

    const { chromium } = await import('@playwright/test')
    const browser = await chromium.launch()
    let failed = 0
    try {
        for (const clip of clips) {
            for (const locale of locales) {
                const label = `${clip.id} [${locale}, ${formatName}]`
                try {
                    if (hasFlag('snap')) {
                        const out = await snapClip({ browser, baseUrl, clip, info: resolved.get(clip.id), locale, formatName })
                        console.log(`✓ ${label}: önizleme (kayıt YOK)`)
                        console.log(`  ${out}  ← AÇ ve BAK`)
                        continue
                    }
                    const result = await recordClip({ browser, baseUrl, clip, info: resolved.get(clip.id), locale, formatName, encoders })
                    await writeContactSheet({ file: `${result.base}.webm`, marks: result.marks, format: result.format, ffmpegBin: webmBin, out: `${result.base}-sheet.png` })
                    console.log(`✓ ${label}: ${result.seconds.toFixed(1)} sn, ${result.unique} özgün kare → ${encoders.map((e) => `.${e.ext}`).join(' + ')}`)
                    console.log(`  ${result.base}-sheet.png  ← AÇ ve BAK`)
                } catch (err) {
                    failed += 1
                    console.error(`✗ ${label}: ${err.message}`)
                }
            }
        }
    } finally {
        await browser.close()
        if (server) await new Promise((resolve) => server.httpServer.close(resolve))
    }
    if (!systemFfmpeg) console.log('ℹ MP4 üretilmedi: sistemde FFmpeg yok (winget install Gyan.FFmpeg). X yalnızca MP4/MOV kabul eder.')
    if (failed) process.exit(1)
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})
