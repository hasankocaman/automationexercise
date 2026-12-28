/* Bildirimsel sahne katmanı: sahne dosyası nesneleri ve zamanlarını tarif eder,
   her karede hepsi t'ye göre yeniden hesaplanır (bkz. lib.js). */
const OBJ = [], CUE = []
/** Renk: ton (0-360), vurgu rengi, açık zemin mi */
function theme(h, hot, light = false) {
  const v = light
    ? { bg: `hsl(${h} 30% 91%)`, panel: `hsl(${h} 40% 98%)`, line: `hsl(${h} 18% 76%)`, ink: `hsl(${h} 35% 12%)`, mute: `hsl(${h} 10% 42%)`, ok: '#16873f', bad: '#d0342a', shade: '#0002', k: '#9b2f78', s: '#9a5208', f: '#1b5fa6', c: '#0f766e', on: '#fff' }
    : { bg: `hsl(${h} 45% 8%)`, panel: `hsl(${h} 38% 13%)`, line: `hsl(${h} 30% 28%)`, ink: '#f5f4ef', mute: `hsl(${h} 22% 70%)`, ok: '#4fd98b', bad: '#ff6257', shade: '#0008', k: '#ff9fb5', s: '#ffd36b', f: '#86c8ff', c: '#7fe3cf', on: `hsl(${h} 50% 8%)` }
  Object.entries({ ...v, hot }).forEach(([k, x]) => document.documentElement.style.setProperty(`--${k}`, x))
}
/** Bölüm: a'da girer, b'de çıkar. tr: left | up | zoom | fade */
function S(a, b, tr = 'left') { const o = { n: el('<div class="st"></div>'), a, b, tr }; OBJ.push(o); if (a > 0) CUE.push(['whoosh', a - .1, .8]); return o }
/**
 * Nesne: {x,y,w,h, c: sınıf, t: html, css, in, out, from: pop|up|down|left|right|fade, mv: [[t,dx,dy,ölçek,açı]],
 *         st: [[t,{css}]], tx: [[t,html]], mk: [[t,'ok'|'bad'|'']], shk: t, sfx: 'ding'|..., fn(n)}
 */
function add(p, o) {
  const n = el(`<div class="abs ${o.c || ''}" style="left:${o.x || 0}px;top:${o.y || 0}px;${o.w ? `width:${o.w}px;` : ''}${o.h ? `height:${o.h}px;` : ''}${o.css || ''}"></div>`, p.n)
  if (o.t != null) n.innerHTML = o.t
  o.n = n; o.base = {}; if (o.mk) o.mn = el('<div class="mk"></div>', n)
  ;(o.st || []).forEach(([, c]) => Object.keys(c).forEach(k => { o.base[k] ??= n.style[k] }))
  if (o.sfx) CUE.push([].concat(o.sfx).length > 1 ? [o.sfx[0], o.in ?? 0, ...o.sfx.slice(1)] : [[].concat(o.sfx)[0], o.in ?? 0])
  if (o.shk) CUE.push(['thud', o.shk, .45])
  ;(o.mk || []).forEach(([a, k]) => { if (k === 'ok') CUE.push(['ding', a, 79, .06]); if (k === 'bad') CUE.push(['ding', a, 58, .06]) })
  OBJ.push(o); return o
}
const last = (list, d) => { let r = d; for (const [a, v] of list) if (t >= a) r = v; return r }
function drawObj(o) {
  if (o.d3) return o.d3()
  const n = o.n
  if (o.tr) {
    const p = o.a <= 0 ? 1 : inOut(seg(o.a, o.a + .6)), q = inOut(seg(o.b, o.b + .5)), on = t >= o.a && t <= o.b + .5
    n.style.transform = o.tr === 'left' ? `translateX(${(1 - p) * 1920 - q * 1920}px)` : o.tr === 'up' ? `translateY(${(1 - p) * 1080 - q * 1080}px)` : o.tr === 'zoom' ? `scale(${(.5 + .5 * p) * (1 + q)})` : ''
    n.style.transformOrigin = '960px 430px'; vis(n, on ? (o.tr === 'left' || o.tr === 'up' ? 1 : p * (1 - q)) : 0); return
  }
  let x = 0, y = 0, s = 1, r = 0, op = 1
  if (o.in != null) { const p = back(seg(o.in, o.in + .45)), d = 1 - p, f = o.from || 'pop'; op = clamp(p * 1.6); if (f === 'pop') s = .6 + .4 * p; if (f === 'up') y = d * 80; if (f === 'down') y = -d * 80; if (f === 'left') x = -d * 160; if (f === 'right') x = d * 160 }
  if (o.out != null) op *= 1 - seg(o.out, o.out + .3)
  if (o.mv) { const m = o.mv; let i = 0; while (i < m.length - 1 && t >= m[i + 1][0]) i++; const a = m[i], b = m[i + 1] || a, e = b === a ? 0 : inOut(clamp((t - a[0]) / (b[0] - a[0]))); const g = (k, d) => lerp(a[k] ?? d, b[k] ?? d, e); x += g(1, 0); y += g(2, 0); s *= g(3, 1); r += g(4, 0) }
  if (o.shk) x += shake(o.shk)
  n.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`; vis(n, op)
  if (o.st) { const c = { ...o.base }; for (const [a, v] of o.st) if (t >= a) Object.assign(c, v); css(n, c) }
  if (o.tx) put(n, last(o.tx, o.t ?? ''))
  if (o.mk) { let a0 = 0, k = ''; for (const [a, v] of o.mk) if (t >= a) { a0 = a; k = v } put(o.mn, k === 'ok' ? TICK : k === 'bad' ? CROSS : ''); if (o.mn.parentNode !== n) n.appendChild(o.mn); o.mn.style.transform = `scale(${back(seg(a0, a0 + .3))})` }
  o.fn?.(n)
}
/** Kod penceresi. rows: 'metin' ya da {s, ty:[a,b], at, hl:[a,b], del, rm, wave} */
function code(p, { x, y, w, h, title, size = 40, rows, ...rest }) {
  const lh = Math.round(size * 1.55), list = rows.map(r => typeof r === 'string' ? { s: r } : r)
  list.forEach(r => { if (r.ty) CUE.push(['type', r.ty[0], r.ty[1], Math.max(4, Math.round(r.s.trim().length / 2))]) })
  const box = codeBox(0, 0, w, h || 104 + list.length * lh, title, size, p.n); box.remove(); box.style.position = 'relative'
  const o = add(p, { x, y, ...rest }); o.n.appendChild(box)
  const f = o.fn; o.fn = n => { f?.(n); box.set(list.filter(r => t >= (r.at ?? r.ty?.[0] ?? -1) && !(r.rm && t >= r.rm)).map(r => { const k = r.ty ? typed([r.s], ...r.ty)[0] ?? { s: '' } : { s: r.s }; return { ...k, hl: r.hl && t >= r.hl[0] && t < r.hl[1], del: r.del && t >= r.del, wave: r.wave && t >= r.wave[0] ? r.wave.slice(1) : null } })) }
  return o
}
/** Terminal. rows: [zaman, html, yazılma süresi?] ; '$ ' ile başlayan satır komuttur */
function term(p, { x, y, w, h, size = 36, title = 'terminal', rows, ...rest }) {
  rows.forEach(r => { if (r[2]) CUE.push(['type', r[0], r[0] + r[2], Math.round(r[1].length / 2)]) })
  const o = add(p, { x, y, w, h: h || 104 + rows.length * Math.round(size * 1.5), c: 'win mono', t: `<div class="bar"><i></i><i></i><i></i><span>${title}</span></div><div class="b" style="padding:22px 34px;font-size:${size}px;line-height:${Math.round(size * 1.5)}px;white-space:pre"></div>`, ...rest })
  const b = $('.b', o.n), f = o.fn
  o.fn = n => { f?.(n); put(b, rows.filter(r => t >= r[0]).map(r => r[1].startsWith('$ ') ? `<span class="mute">$</span> ${esc(r[1].slice(2, 2 + (r[2] ? Math.floor((r[1].length - 2) * seg(r[0], r[0] + r[2])) : 999)))}` : r[1]).join('\n')) }
  return o
}
/** İki nokta arasında çizgi */
const wire = (p, x1, y1, x2, y2, at, o = {}) => { const d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1); const r = add(p, { x: x1, y: y1 - 3, w: d, c: 'wire', ...o }); const f = r.fn; r.fn = n => { f?.(n); n.style.transform = `rotate(${a}rad) scaleX(${at == null ? 1 : out(seg(at, at + .5))})` }; return r }
/** Çizgi üzerinde giden etiket: path [[t,x,y]...] merkez noktaları */
const pkt = (p, txt, path, o = {}) => { const [a, x0, y0] = path[0], e = path.at(-1)[0]; return add(p, { x: x0, y: y0, c: 'chip mono', t: txt, in: a - .2, out: o.keep ? null : e + .05, mv: path.map(([k, x, y]) => [k, x - x0, y - y0]), css: `translate:-50% -50%;${o.css || ''}`, ...(o.o || {}) }) }
/** Kutu: başlık + alt yazı */
const card = (p, o) => add(p, { c: 'panel', ...o, t: `<div style="padding:${o.pad ?? 26}px 30px"><div style="font-size:${o.fs || 38}px;font-weight:700;line-height:1.2">${o.ti}</div>${o.sub ? `<div class="mono mute" style="font-size:${o.ss || 28}px;margin-top:12px;line-height:1.4">${o.sub}</div>` : ''}</div>` })
/** Tablo: cols [genişlik...], rows [[...]]; satır nesnelerini döner */
function table(p, { x, y, cols, head, rows, size = 32, o = () => ({}) }) {
  const W = cols.reduce((a, b) => a + b, 0), cell = (r, st = '') => r.map((c, i) => `<span style="width:${cols[i]}px;${st}">${c}</span>`).join('')
  const g = add(p, { x, y, w: W, h: 72 + rows.length * 66 })
  add(g, { c: 'tr mono', w: W, css: `font-size:${size}px;font-weight:700;color:var(--hot)`, t: cell(head) })
  g.rows = rows.map((r, i) => add(g, { y: 70 + i * 66, c: 'tr mono', w: W, css: `font-size:${size}px;`, t: cell(r), ...o(i, r) })); return g
}
const pageBox = (p, o) => add(p, { ...o, c: 'pgw', t: `<div class="ub mono">${o.url || 'shop.test'}</div>${o.t || ''}` })
const phone = (p, o) => { const f = add(p, { w: 330, h: 660, ...o, c: 'ph', t: '<div class="sc"></div>' }); f.sc = { n: $('.sc', f.n) }; return f }
const N = (a, b, f) => Array.from({ length: b - a }, (_, i) => f(i + a))
const MOODS = {
  calm: { bpm: 92, chords: [[45, 60, 64, 67, 71], [41, 57, 60, 64, 67], [48, 55, 60, 64, 71], [43, 59, 62, 64, 67]] },
  warm: { bpm: 96, chords: [[43, 58, 62, 65, 70], [39, 58, 62, 63, 67], [46, 58, 62, 65, 69], [41, 57, 60, 65, 67]] },
  drive: { bpm: 112, chords: [[40, 55, 59, 64, 66], [36, 55, 59, 64, 67], [43, 55, 59, 62, 66], [38, 57, 62, 66, 69]] },
  bright: { bpm: 104, chords: [[45, 61, 64, 68, 73], [42, 57, 61, 64, 69], [50, 57, 61, 66, 69], [40, 56, 59, 64, 66]] },
  dusk: { bpm: 100, chords: [[38, 57, 60, 65, 69], [34, 58, 62, 65, 69], [41, 57, 60, 65, 67], [36, 55, 60, 64, 67]] },
}
/**
 * hook: [[t, metin, vurgulu?]...]  steps: [[baş, son, ad, [t, altyazı], [t, altyazı]?]...]
 * end: [ad, slug, slogan, not?], mood: MOODS anahtarı
 */
/** Konu filminin kapanışı: akılda kalması gereken tek cümle. */
function keepCard(line, at) {
  if (!$('#end').children.length) $('#end').innerHTML = `<div class="abs e hot" style="left:110px;top:300px;font-size:44px;font-weight:700">${L('Aklında kalsın', 'Remember this')}</div><div class="abs e" style="left:110px;top:390px;width:1660px;font-size:100px;line-height:1.12;font-weight:800;letter-spacing:-.035em">${line}</div>`
  const p = inOut(seg(at, at + .6)); $('#end').style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`; vis($('#end'), t > at ? 1 : 0)
  document.querySelectorAll('#end .e').forEach((n, i) => { const q = out(seg(at + .4 + i * .15, at + .9 + i * .15)); css(n, { opacity: q, transform: `translateY(${(1 - q) * 50}px)` }) })
}
function film({ hook, hookOut, steps, end, keep, mood = 'calm', poster, cues = [], dur }) {
  const E = steps.at(-1)[1], h = el(`<div class="big" style="bottom:96px">${hook.map(([, s, k]) => `<div style="${k ? 'color:var(--hot)' : ''}">${s}</div>`).join('')}</div>`, $('#hook'))
  const caps = steps.flatMap(([, b, name, ...c], i) => c.map(([a, txt], j) => [a, c[j + 1]?.[0] - .02 || b, i, name, txt])), bar = steps.map(s => [s[0], s[1]]), hb = hookOut ?? steps[0][0] - .5
  start({
    duration: dur ?? E + 4.6, poster: poster ?? steps[1][0] + 3, music: { start: hook.at(-1)[0] + .6, ...MOODS[mood] },
    cues: [...CUE, ...cues, ['whoosh', E, 1], ['chord', E + .7, MOODS[mood].chords[2].concat(MOODS[mood].chords[2][1] + 12)]],
    draw() {
      OBJ.forEach(drawObj); captions(caps, bar, E + .1)
      ;[...h.children].forEach((d, i) => { const p = out(seg(hook[i][0], hook[i][0] + .5)); css(d, { opacity: p, transform: `translateY(${(1 - p) * 60}px)` }) }); vis(h, 1 - seg(hb, hb + .3)); vis($('#flash'), 0)
      if (keep) keepCard(keep, E + .1)
      else endCard(end[0], end[1], end[2], end[3] ?? L('Ücretsiz. 50 mülakat sorusu dahil.', 'Free. 50 interview questions included.'), E + .1)
    },
  })
}
