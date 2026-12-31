/* Tanıtım videolarının ortak araçları. Sahneler zamanlayıcı kullanmaz: seek(t)
   çağrılınca t saniyesindeki kare çizilir, aynı t her makinede aynı kareyi verir. */
const Q = new URLSearchParams(location.search)
const TR = (Q.get('lang') || 'tr') === 'tr'
const L = (tr, en) => TR ? tr : en
let t = 0
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const seg = (a, b) => clamp((t - a) / (b - a))
const lerp = (a, b, p) => a + (b - a) * p
const out = p => 1 - Math.pow(1 - p, 3)
const inOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
const back = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2)
const bump = (a, b) => Math.sin(Math.PI * seg(a, b))
const shake = (at, amp = 16) => t < at ? 0 : Math.sin((t - at) * 55) * amp * Math.exp(-(t - at) * 7)
const $ = (s, r = document) => r.querySelector(s)
document.body.innerHTML = '<div id="view"><div id="world"></div><div id="scrim"></div><div id="cap"><div class="key"></div><div class="txt"></div></div><div id="steps"></div><div id="hook"></div><div id="flash"></div><div id="end"></div></div>'
const world = $('#world')
function el(html, parent = world) { const d = document.createElement('div'); d.innerHTML = html.trim(); const n = d.firstChild; parent.appendChild(n); return n }
const css = (n, o) => { for (const k in o) n.style[k] = o[k] }
const vis = (n, o) => { n.style.opacity = o; n.style.visibility = o <= 0.001 ? 'hidden' : 'visible' }
const put = (n, html) => { if (n._h !== html) { n.innerHTML = html; n._h = html } }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const KW = 'public|private|class|void|new|return|const|let|await|async|function|interface|type|import|int|boolean|true|false|null|undefined|if|for|string|number'
let RE
const setKW = (kw) => { RE = new RegExp(`("[^"]*"?|'[^']*'?)|(@\\w+)|\\b(${kw})\\b|\\b([A-Z]\\w*)|(\\w+)(?=\\()|([^\\w\\s"'@]+)|(\\w+|\\s+|.)`, 'g') }
setKW(KW)
/* Markdown spec satırı (# başlık, * adım): yalnızca tırnaklı değer renklenir */
const paint = s => /^[#*]/.test(s) ? s.replace(/("[^"]*"?)|[^"]+/g, (m, q) => `<em class="${q ? 's' : s[0] === '#' ? 'f' : ''}">${esc(m)}</em>`) : s.replace(RE, (m, str, an, kw, ty, fn, pu) => `<em class="${str ? 's' : an || kw ? 'k' : ty ? 'c' : fn ? 'f' : pu ? 'p' : ''}">${esc(m)}</em>`)
/** Kod kutusu; set(satırlar): {s, hl, del, caret, wave:[ilk, son]} */
function codeBox(x, y, w, h, title, size, parent = world) {
  const n = el(`<div class="win" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="bar mono"><i></i><i></i><i></i><span>${title}</span></div><div class="code mono" style="font-size:${size}px;line-height:${Math.round(size * 1.55)}px"></div></div>`, parent)
  const body = $('.code', n), cw = size * .6
  n.set = rows => put(body, rows.map(r => `<div class="row ${r.del ? 'del' : r.hl ? 'hl' : ''}" style="height:${Math.round(size * 1.55)}px">${r.del ? `<span style="text-decoration:line-through var(--bad) 4px">${paint(r.s)}</span>` : `<span>${paint(r.s)}${r.caret ? '<u class="caret"></u>' : ''}</span>`}${r.wave ? `<svg style="position:absolute;left:${34 + r.wave[0] * cw}px;bottom:0;overflow:visible" width="${(r.wave[1] - r.wave[0]) * cw}" height="10"><path d="${'M0 5' + Array.from({ length: Math.round((r.wave[1] - r.wave[0]) * cw / 8) }, (_, i) => `q4 ${i % 2 ? 9 : -9} 8 0`).join('')}" fill="none" stroke="var(--bad)" stroke-width="4"/></svg>` : ''}</div>`).join(''))
  return n
}
/** Satırları a→b arasında harf harf yazar. */
function typed(lines, a, b, extra = {}) {
  if (t < a) return []
  let left = Math.floor(lines.reduce((n, l) => n + l.trimStart().length, 0) * seg(a, b)); const res = []
  for (const l of lines) {
    const body = l.trimStart(), take = Math.min(left, body.length)
    res.push({ ...extra, s: ' '.repeat(l.length - body.length) + body.slice(0, take), caret: take < body.length || (l === lines.at(-1) && t < b + .4) })
    left -= take
    if (take < body.length) break
  }
  return res
}
const TICK = `<svg viewBox="0 0 34 34" width="100%" height="100%"><circle cx="17" cy="17" r="17" fill="var(--ok)"/><path d="M9.5 17.5l5 5 10-11" fill="none" stroke="var(--bg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const CROSS = `<svg viewBox="0 0 34 34" width="100%" height="100%"><circle cx="17" cy="17" r="17" fill="var(--bad)"/><path d="M11 11l12 12M23 11L11 23" stroke="var(--bg)" stroke-width="4" stroke-linecap="round"/></svg>`
const ARROW = `<svg viewBox="0 0 52 52"><path d="M4 3l13 41 8-17 18-6z" fill="#101614" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg>`
/** Kamera anahtarları: [zaman, x, y, yakınlık] */
function camera(CAM, cy = 540) {
  let i = 0; while (i < CAM.length - 2 && t >= CAM[i + 1][0]) i++
  const a = CAM[i], b = CAM[i + 1], p = clamp((t - a[0]) / (b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]), far = d > 120 || Math.abs(b[3] / a[3] - 1) > .3
  const e = far ? inOut(p) : p
  let z = a[3] * Math.pow(b[3] / a[3], e); if (d > 1000 && far) z *= 1 - .2 * Math.sin(Math.PI * e)
  world.style.transform = `translate(960px,${cy}px) scale(${z}) translate(${-lerp(a[1], b[1], e)}px,${-lerp(a[2], b[2], e)}px)`
}
/** Altyazı: [baş, son, adım no, başlık, metin]; adım no STEP dışındaysa numara basılmaz. */
let capId = -1
function captions(CAPS, STEP, endAt) {
  if (!$('#steps').children.length) $('#steps').innerHTML = STEP.map(() => '<i><b></b></i>').join('')
  const i = CAPS.findIndex(c => t >= c[0] && t < c[1]), box = $('#cap')
  if (i < 0) vis(box, 0); else {
    const c = CAPS[i]
    if (capId !== i) { capId = i; $('.key', box).textContent = c[2] < STEP.length ? `${c[2] + 1}. ${c[3]}` : c[3]; $('.txt', box).innerHTML = c[4].split(' ').map(w => `<span class="w">${esc(w)} </span>`).join('') }
    box.querySelectorAll('.w').forEach((w, k) => { const p = out(seg(c[0] + k * .055, c[0] + k * .055 + .42)); css(w, { opacity: p, transform: `translateY(${(1 - p) * 34}px)` }) })
    $('.key', box).style.opacity = CAPS[i - 1]?.[2] === c[2] ? 1 : out(seg(c[0], c[0] + .3))
    vis(box, 1 - seg(c[1] - .22, c[1]))
  }
  vis($('#steps'), seg(STEP[0][0] - .2, STEP[0][0] + .2) * (1 - seg(endAt - .3, endAt)))
  document.querySelectorAll('#steps b').forEach((b, k) => { b.style.width = seg(...STEP[k]) * 100 + '%'; b.style.background = t > STEP.at(-1)[1] ? 'var(--ok)' : 'var(--hot)' })
  vis($('#scrim'), seg(STEP[0][0] - .5, STEP[0][0]))
}
const LOGO = `<svg viewBox="0 0 64 64" width="84" height="84"><rect width="64" height="64" rx="14" fill="#1a1816" stroke="#ffffff33" stroke-width="1.5"/><path d="M16 34c0-10 7-18 17-18 6 0 11 3 14 8l-8 5c-1-3-3-5-6-5-5 0-8 4-8 10s3 10 8 10c3 0 6-2 7-5h-8v-8h18v4c0 11-7 19-17 19-10 0-17-8-17-20z" fill="#7c3aed"/><path d="M14 49h36" stroke="#10b981" stroke-width="5" stroke-linecap="round"/></svg>`
function endCard(name, slug, line, note, at) {
  if (!$('#end').children.length) $('#end').innerHTML = `<div class="abs e" style="left:110px;top:110px;display:flex;align-items:center;gap:22px;font-size:44px;font-weight:800">${LOGO}LearnQA.dev</div>
    <div class="abs e" style="left:110px;top:350px;font-size:150px;line-height:1;font-weight:800;letter-spacing:-.045em">${name}</div>
    <div class="abs e" style="left:110px;top:530px;width:1600px;font-size:62px;line-height:1.2;font-weight:600;letter-spacing:-.02em">${line}</div>
    <div class="abs e mono" style="left:110px;top:760px;font-size:58px;font-weight:700;color:var(--ok)">learnqa.dev${L('', '/en')}/${slug}</div>
    <div class="abs e" style="left:110px;top:860px;font-size:36px;color:var(--mute)">${note}</div>`
  const p = inOut(seg(at, at + .7)); $('#end').style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`; vis($('#end'), t > at ? 1 : 0)
  document.querySelectorAll('#end .e').forEach((n, i) => { const q = out(seg(at + .5 + i * .16, at + 1.1 + i * .16)); css(n, { opacity: q, transform: `translateY(${(1 - q) * 50}px)` }) })
}
const flash = at => vis($('#flash'), t > at ? .3 * Math.exp(-(t - at) * 6) : 0)
/** Sahneyi başlatır. music: {bpm, start, chords}, cues: ses olayları (render.mjs okur). */
function start({ duration, poster, music, cues, draw }) {
  Object.assign(window, { DURATION: duration, POSTER: poster, MUSIC: music, CUES: cues })
  window.seek = v => { t = v; draw() }
  // Yazı tipi inemezse film yedek yazı tipiyle açılır; kayıt aracı (render.mjs) bu listeye bakıp durur.
  window.missingFonts = []
  window.ready = document.fonts.ready.then(() => Promise.all(['700 30px "JetBrains Mono"', '800 60px "Plus Jakarta Sans"', '400 30px "JetBrains Mono"', '600 30px "Plus Jakarta Sans"', '700 30px "Plus Jakarta Sans"'].map(f => document.fonts.load(f, 'şığ A').catch(() => { window.missingFonts.push(f) }))))
  seek(Number(Q.get('t') || 0))
  if (Q.get('play')) { const s = performance.now(), f = () => { seek(((performance.now() - s) / 1000) % duration); requestAnimationFrame(f) }; f() }
}

/* Son sahnede sık kullanılan liste: solda durum, sağda karşılığı. R: [sol, sağ, renk] */
const pairs = (p, R, { at = 18.5, gap = 1.4, x = 860, y: y0, fs = 50 } = {}) => R.forEach(([s, d, k = 'ok'], i) => { const t0 = at + i * gap, h = R.length > 3 ? 155 : 205, y = (y0 ?? 40) + i * h; tile(p, 110, y, 1700, h - 30 + (h < 200 ? 10 : 0), '', { in: t0, from: 'left' }); say(p, 160, y + (h < 200 ? 35 : 52), fs, s, { in: t0 + .1 }); say(p, x, y + (h < 200 ? 35 : 52), fs, d, { in: t0 + .4, k }) })
