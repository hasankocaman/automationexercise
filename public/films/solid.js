/* 3D katmanı: kutu, cam kutu, tuğla, bilye ve etiket. Kütüphane yok, CSS 3D.
   Aynı nesne iki yerde çalışır: filmde konumu t'den hesaplanır, deneme alanında
   (lab.js) hedefine doğru kayar. Birimler piksel; x sağa, y aşağı, z izleyiciye. */
// Adlar const değil window özelliği olur: eski sahnelerin kendi `const U`, `const face` gibi adlarıyla çakışan bir const, o filmi hiç açtırmıyordu.
;(() => {
/** Sahne: {x, y: merkez, cam: [[t, eğim, dönüş, yakınlık, kayX, kayY]...]} ; eğim eksiyse üstten bakılır */
function stage3(p, { x = 960, y = 350, cam = [[0, -18, 28, 1]] } = {}) {
  const n = el(`<div class="d3" style="left:${x}px;top:${y}px"><div class="rig"></div></div>`, p.n), st = { n, rig: $('.rig', n), cam: [-18, 28, 1, 0, 0], list: [], lab: !!p.lab }
  st.look = (rx, ry, z = 1, dx = 0, dy = 0) => { st.cam = [rx, ry, z, dx, dy]; st.rig.style.transform = `translate(${dx}px,${dy}px) scale3d(${z},${z},${z}) rotateX(${rx}deg) rotateY(${ry}deg)` }
  if (!st.lab) OBJ.push({ n, d3: () => { let i = 0; while (i < cam.length - 1 && t >= cam[i + 1][0]) i++; const a = cam[i], b = cam[i + 1] || a, e = a === b ? 0 : inOut(clamp((t - a[0]) / (b[0] - a[0]))); st.look(...[1, 2, 3, 4, 5].map(k => lerp(a[k] ?? (k === 3 ? 1 : 0), b[k] ?? (k === 3 ? 1 : 0), e))) } })
  return st
}
const face = (w, h, tr, c, html = '', css = '') => `<div class="fc ${c}" style="width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:${tr};${css}">${html}</div>`
/** Ortak: in/out/mv filmde zamanla, lab'da o.to ile oynar. mv: [[t, dx, dy, dz, rx, ry, ölçek]] co: [[t, renk]] tx: [[t, html]] */
function node3(st, o, html, c = '') {
  const n = o.n = el(`<div class="s3 ${c}">${html}</div>`, st.rig), base = { x: o.x || 0, y: o.y || 0, z: o.z || 0, rx: o.rx || 0, ry: o.ry || 0, s: 1, o: o.o ?? 1 }
  o.p = { ...base }; o.to = { ...base }
  o.color = v => { if (o._c !== v) { n.style.setProperty('--c', v); o._c = v } }; o.color(o.c || 'var(--panel)')
  o.text = v => { const f = $('.tx', n); if (f) put(f, v) }
  o.paint = () => {
    const p = o.p; n.style.transform = `translate3d(${p.x}px,${p.y}px,${p.z}px) ${o.flat ? `rotateY(${-st.cam[1]}deg) rotateX(${-st.cam[0]}deg)` : `rotateX(${p.rx}deg) rotateY(${p.ry}deg)`} scale3d(${p.s},${p.s},${p.s})`
    n.style.setProperty('--o', p.o); n.style.visibility = p.o <= .01 ? 'hidden' : 'visible'
  }
  if (st.lab) st.list.push(o)
  else {
    if (o.sfx) CUE.push([].concat(o.sfx).length > 1 ? [o.sfx[0], o.in ?? 0, ...o.sfx.slice(1)] : [[].concat(o.sfx)[0], o.in ?? 0])
    o.d3 = () => {
      const p = Object.assign(o.p, base)
      if (o.in != null) { const e = out(seg(o.in, o.in + .5)), d = 1 - e; p.o *= clamp(e * 1.5); const f = o.from || 'up'; if (f === 'up') p.y -= d * 220; if (f === 'down') p.y += d * 220; if (f === 'front') p.z += d * 500; if (f === 'left') p.x -= d * 400; if (f === 'pop') p.s = .4 + .6 * back(seg(o.in, o.in + .5)) }
      if (o.out != null) p.o *= 1 - seg(o.out, o.out + .35)
      if (o.mv) { const m = o.mv; let i = 0; while (i < m.length - 1 && t >= m[i + 1][0]) i++; const a = m[i], b = m[i + 1] || a, e = a === b ? 0 : inOut(clamp((t - a[0]) / (b[0] - a[0]))); const g = (k, d = 0) => lerp(a[k] ?? d, b[k] ?? d, e); p.x += g(1); p.y += g(2); p.z += g(3); p.rx += g(4); p.ry += g(5); p.s *= g(6, 1) }
      if (o.co) o.color(last(o.co, o.c || 'var(--panel)'))
      if (o.tx) o.text(last(o.tx, o.t ?? ''))
      o.paint()
    }
    OBJ.push(o)
  }
  return o
}
const label3 = o => `<div class="tx ${o.k || ''}" style="font-size:${o.fs || 34}px;${o.css || ''}">${o.t ?? ''}</div>`
/** Dolu kutu. t: ön yüz yazısı, top: üst yüz yazısı. glass: içi görünen cam kutu */
function box3(st, o) {
  const { w = 200, h = 120, d = 40 } = o, r = o.r ?? 10, rr = `border-radius:${r}px`
  return node3(st, o, face(w, h, `translateZ(${d / 2}px)`, 'f', label3(o), rr) + face(w, h, `translateZ(${-d / 2}px) rotateY(180deg)`, 'b', '', rr)
    + face(w, d, `translateY(${-h / 2}px) rotateX(90deg)`, 't', o.top ? `<div style="font-size:${o.fs || 34}px">${o.top}</div>` : '') + face(w, d, `translateY(${h / 2}px) rotateX(-90deg)`, 'u')
    + face(d, h, `translateX(${-w / 2}px) rotateY(-90deg)`, 'l') + face(d, h, `translateX(${w / 2}px) rotateY(90deg)`, 'r'), o.glass ? 'gl' : '')
}
/** Tuğla: genişlik çıkıntı sayısıyla (n × m) verilir, bir çıkıntı 60 px. Yükseklik 74. */
const U = 60, BH = 74
function brick(st, o) {
  const w = o.n_ * U, d = (o.m_ || 2) * U, h = BH, b = o.t; o.fs ??= 32
  const stud = [0, 4, 8, 12].map((q, i) => face(w, d, `translateY(${-h / 2 - q}px) rotateX(90deg)`, 'sd' + (i === 3 ? ' tp' : ''))).join('')
  return node3(st, Object.assign(o, { t: b }), face(w, h, `translateZ(${d / 2}px)`, 'f', label3(o)) + face(w, h, `translateZ(${-d / 2}px) rotateY(180deg)`, 'b') + face(w, d, `translateY(${-h / 2}px) rotateX(90deg)`, 't')
    + face(d, h, `translateX(${-w / 2}px) rotateY(-90deg)`, 'l') + face(d, h, `translateX(${w / 2}px) rotateY(90deg)`, 'r') + stud)
}
/** Her zaman izleyiciye dönük yazı ve bilye */
const tag3 = (st, o) => node3(st, { flat: 1, ...o }, `<div class="tg ${o.chip ? 'cp' : ''}">${label3(o)}</div>`)
const ball3 = (st, o) => { const r = o.r || 26; return node3(st, { flat: 1, ...o }, `<div class="bl" style="width:${2 * r}px;height:${2 * r}px;margin:${-r}px"></div>`) }
Object.assign(window, { stage3, box3, brick, tag3, ball3, BH })
})()
