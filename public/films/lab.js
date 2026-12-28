/* Deneme alanı: filmin 3D parçaları izleyenin eline geçer. Sahne LAB'ı tarif eder:
   { cam, ctl: [[ad, etiket, 'sw', değer] | [ad, etiket, 'range', değer, en az, en çok, birim] | [ad, etiket, 'pick', sıra, [seçenekler]]],
     go: düğme yazısı?, wait: sonucun gecikmesi (ms),
     goals: [[görev, (v, ran) => tamam mı, çözüm, açıklama]...],   çözüm testte uygulanır
     make(st) { ...parçalar...; return (v, ran, later) => ['ok' | 'bad' | '', sonuç] } } */
window.openLab = onClose => {
  const { ctl, go, goals, make, cam = [-18, 28, 1], wait = 0 } = LAB, root = document.documentElement
  const ui = el(`<div id="lab" role="dialog" aria-label="${L('Kendin dene', 'Try it yourself')}">
    <div class="lv"><div class="ls"></div><label class="rot">${L('Döndür', 'Rotate')} <input type="range" min="-70" max="70" value="${cam[1]}"></label></div>
    <div class="lp"><div class="lh"><b class="g"></b><button class="x">${L('Filme dön', 'Back to film')}</button></div><p class="gt"></p><div class="lc"></div>${go ? `<button class="go">${go}</button>` : ''}<p class="lr" aria-live="polite"></p><button class="nx" hidden></button></div></div>`, document.body)
  const v = Object.fromEntries(ctl.map(c => [c[0], c[3]])), box = $('.ls', ui), view = $('.lv', ui), st = stage3({ n: box, lab: true }, { x: 0, y: 0 })
  const upd = make(st), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let C = [...cam], raf, prev = performance.now(), timers = [], goal = 0, won = false
  const later = (ms, f) => timers.push(setTimeout(f, calm ? 0 : ms)), rot = $('.rot input', ui)
  const turn = (rx, ry) => { C[0] = clamp(rx, -65, 12); C[1] = clamp(ry, -70, 70); rot.value = C[1] }
  function fit() { const k = Math.min(view.clientWidth / 1200, view.clientHeight / 900); box.style.transform = `translate(${view.clientWidth / 2}px,${view.clientHeight / 2}px) scale(${k})` }
  function frame(now) {
    const k = calm ? 1 : 1 - Math.exp(-(now - prev) / 130); prev = now; st.look(...C)
    for (const o of st.list) { for (const q in o.to) o.p[q] += (o.to[q] - o.p[q]) * k; o.paint() }
    raf = requestAnimationFrame(frame)
  }
  function showGoal() { won = false; $('.g', ui).textContent = `${L('Görev', 'Task')} ${goal + 1}/${goals.length}`; $('.gt', ui).textContent = goals[goal][0]; $('.nx', ui).hidden = true; ui.classList.remove('won') }
  function run(ran) {
    timers.forEach(clearTimeout); timers = []
    const [kind, text] = upd(v, ran, later), res = $('.lr', ui)
    const show = () => {
      res.className = `lr ${kind}`; res.textContent = text
      if (won || (go && !ran) || !goals[goal][1](v, ran)) return
      won = true; ui.classList.add('won'); el(`<span class="af">✔ ${goals[goal][3]}</span>`, res)
      const nx = $('.nx', ui); nx.hidden = false; nx.textContent = goal < goals.length - 1 ? L('Sıradaki görev', 'Next task') : L('Bitti, filme dön', 'Done, back to film')
    }
    if (ran && wait) { res.className = 'lr'; res.textContent = '…'; later(wait, show) } else show()
  }
  for (const [id, name, type, def, a, b, unit = ''] of ctl) {
    const row = el(`<div class="r"></div>`, $('.lc', ui))
    if (type === 'sw') { const n = el(`<button role="switch" aria-checked="${def}" data-c="${id}"><i></i><span>${name}</span></button>`, row); n.onclick = () => { v[id] = !v[id]; n.ariaChecked = String(v[id]); run(false) } }
    if (type === 'range') { const n = el(`<label><span>${name}: <b>${def}${unit}</b></span><input type="range" min="${a}" max="${b}" value="${def}" data-c="${id}"></label>`, row), i = $('input', n); i.oninput = () => { v[id] = Number(i.value); $('b', n).textContent = i.value + unit; run(false) } }
    if (type === 'pick') { const n = el(`<div role="group" aria-label="${name}"><span>${name}</span><div class="pk">${a.map((s, i) => `<button aria-pressed="${i === def}" data-c="${id}" data-i="${i}">${s}</button>`).join('')}</div></div>`, row); const B = [...n.querySelectorAll('button')]; B.forEach((q, i) => { q.onclick = () => { v[id] = i; B.forEach((z, j) => { z.ariaPressed = String(i === j) }); run(false) } }) }
  }
  if (go) $('.go', ui).onclick = () => run(true)
  $('.nx', ui).onclick = () => { if (++goal < goals.length) { showGoal(); $('.gt', ui).scrollIntoView({ block: 'nearest' }); if (!go) run(false); else { $('.lr', ui).textContent = '' } } else close() }
  const close = () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); removeEventListener('resize', fit); removeEventListener('keydown', esc_); ui.remove(); root.classList.remove('labbing'); onClose?.() }
  const esc_ = e => { if (e.key === 'Escape') close() }
  $('.x', ui).onclick = close; addEventListener('keydown', esc_); addEventListener('resize', fit)
  rot.oninput = () => turn(C[0], Number(rot.value))
  let grab; const sc = $('.lv', ui)
  sc.onpointerdown = e => { if (e.target.closest('.rot')) return; grab = [e.clientX, e.clientY, C[0], C[1]]; sc.setPointerCapture(e.pointerId) }
  sc.onpointermove = e => { if (grab) turn(grab[2] - (e.clientY - grab[1]) * .3, grab[3] + (e.clientX - grab[0]) * .35) }
  sc.onpointerup = sc.onpointercancel = () => { grab = null }
  root.classList.add('labbing'); fit(); showGoal(); run(false); st.list.forEach(o => Object.assign(o.p, o.to)); raf = requestAnimationFrame(frame); $('.x', ui).focus({ preventScroll: true })
}
