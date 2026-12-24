/* Konu filmi oynatıcısı. Sahne video dosyası değildir: her kare tarayıcıda
   çizilir, müzik ▶'e basılınca Worker'da hesaplanır. Bu sayede film indirme
   yükü taşımaz ve ortasında durup izleyene soru sorabilir (window.ASK). */
(() => {
  const root = document.documentElement, film = Q.get('s') || ''
  if (!/^[a-z0-9-]+$/.test(film)) return
  const s = document.createElement('script'); s.src = `scenes/${film}.js`; s.onload = () => Q.get('bare') || mount(); document.body.append(s)

  const I = { play: 'M6 4l14 8-14 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', again: 'M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z', on: 'M4 9v6h4l5 5V4L8 9zM16 8a5 5 0 0 1 0 8z', off: 'M4 9v6h4l5 5V4L8 9zM16 9l5 6m0-6l-5 6', full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z' }
  const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" ${k === 'off' ? 'stroke="currentColor" stroke-width="2"' : ''}><path d="${I[k]}"/></svg>`
  const store = (v) => { try { if (v === undefined) return localStorage.getItem('filmMuted') === '1'; localStorage.setItem('filmMuted', v ? '1' : '0') } catch { return false } }

  function mount() {
    root.classList.add('pl'); root.lang = TR ? 'tr' : 'en'
    const view = $('#view'), T = { play: L('Oynat', 'Play'), pause: L('Duraklat', 'Pause'), again: L('Baştan izle', 'Watch again') }
    const ui = el(`<div id="ui"><div id="sub" aria-live="polite"></div><button id="hit" aria-label="${T.play}"></button><div id="big">${ic('play')}</div>
      <div id="ctl"><button id="pp"></button><input id="bar" type="range" min="0" max="${DURATION}" step="0.05" value="0" aria-label="${L('Film konumu', 'Film position')}"><span id="tm"></span><button id="mu"></button><button id="fs" aria-label="${L('Tam ekran', 'Full screen')}">${ic('full')}</button></div>
      <div id="ask" role="dialog"><p></p><div class="o"></div><div class="w"><span></span><button>${L('Devam et', 'Continue')}</button></div></div></div>`, document.body)
    const pp = $('#pp'), bar = $('#bar'), tm = $('#tm'), mu = $('#mu'), sub = $('#sub'), ask = $('#ask'), hit = $('#hit')
    const mmss = v => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, '0')}`

    function fit() {
      const w = innerWidth, h = innerHeight, tall = w / h < 1.6, k = Math.min(w / 1920, (tall ? h - 100 : h) / 1080)
      root.classList.toggle('tall', tall)
      const x = (w - 1920 * k) / 2, y = tall ? Math.max(0, (h - 100 - 1080 * k) / 2) : (h - 1080 * k) / 2
      view.style.transform = `translate(${x}px,${y}px) scale(${k})`
      $('#big').style.cssText = `left:${w / 2}px;top:${y + 540 * k}px`
      sub.style.cssText = `top:${y + 1080 * k}px;height:52px`
    }

    // ── Ses ──
    let ac, gain, buf, src, muted = store(), asked = false
    function loadSound() {
      if (ac || !window.AudioContext) return
      ac = new AudioContext(); gain = ac.createGain(); gain.gain.value = muted ? 0 : .8; gain.connect(ac.destination)
      const w = new Worker('audio.js', { type: 'module' })
      w.onmessage = ({ data: { L: l, R: r, peak } }) => {
        const k = .7 / peak; buf = ac.createBuffer(2, l.length, 22050)
        ;[l, r].forEach((c, i) => { const d = buf.getChannelData(i); for (let j = 0; j < c.length; j++) d[j] = c[j] * k })
        w.terminate(); if (playing) sound()
      }
      w.postMessage({ duration: DURATION, music: MUSIC, cues: CUES, rate: 22050 })
    }
    const hush = () => { try { src?.stop() } catch { /* zaten durdu */ } src = null }
    function sound() { hush(); if (!buf || t >= DURATION) return; src = ac.createBufferSource(); src.buffer = buf; src.connect(gain); src.start(0, t) }

    // ── Oynatma ──
    let playing = false, t0 = 0, idle
    const wake = () => { root.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => root.classList.add('idle'), 2200) }
    function paint() {
      bar.value = t; tm.textContent = `${mmss(t)} / ${mmss(DURATION)}`
      const c = [...document.querySelectorAll('#cap .txt')][0], on = $('#cap').style.visibility !== 'hidden' ? c.textContent : ''
      if (sub.textContent !== on) sub.textContent = on
    }
    function label() { const k = playing ? 'pause' : t >= DURATION ? 'again' : 'play'; pp.innerHTML = ic(k); pp.ariaLabel = hit.ariaLabel = T[k]; root.classList.toggle('playing', playing) }
    function go(v) { seek(clamp(v, 0, DURATION)); paint() }
    function play() {
      if (t >= DURATION) { asked = false; go(0) }
      if (!root.classList.contains('started')) { root.classList.add('started'); go(0); parent !== window && parent.postMessage({ film, event: 'play' }, location.origin) }
      loadSound(); ac?.resume(); playing = true; t0 = performance.now() - t * 1000; sound(); label(); wake(); requestAnimationFrame(tick)
    }
    function pause() { playing = false; hush(); label() }
    function tick() {
      if (!playing) return
      const v = (performance.now() - t0) / 1000
      if (window.ASK && !asked && v >= ASK[0]) { asked = true; go(ASK[0]); pause(); return question() }
      go(v)
      if (v >= DURATION) { pause(); parent !== window && parent.postMessage({ film, event: 'end' }, location.origin); return }
      requestAnimationFrame(tick)
    }
    function question() {
      const [, q, opts, right, why] = ASK, box = $('.o', ask); ask.className = ''; $('p', ask).textContent = q; ask.ariaLabel = q
      box.innerHTML = opts.map(o => `<button>${esc(o)}</button>`).join(''); root.classList.add('asking')
      ;[...box.children].forEach((b, i) => { b.onclick = () => {
        [...box.children].forEach((n, j) => { n.disabled = true; if (j === right) n.className = 'r' }); if (i !== right) b.className = 'x'
        $('.w span', ask).textContent = `${i === right ? L('Doğru.', 'Correct.') : L('Tam değil.', 'Not quite.')} ${why}`; ask.className = 'done'; $('.w button', ask).focus()
      } })
      box.firstChild.focus()
    }
    $('.w button', ask).onclick = () => { root.classList.remove('asking'); play() }
    const toggle = () => playing ? pause() : play()
    hit.onclick = pp.onclick = toggle
    // Çubukla sorunun gerisine dönülürse soru yeniden sorulur, ilerisine atlanırsa sorulmaz.
    bar.oninput = () => { const was = playing; if (was) pause(); go(Number(bar.value)); asked = window.ASK && t > ASK[0]; label(); if (was) play() }
    const vol = () => { mu.innerHTML = ic(muted ? 'off' : 'on'); mu.ariaLabel = muted ? L('Sesi aç', 'Unmute') : L('Sesi kapat', 'Mute'); if (gain) gain.gain.value = muted ? 0 : .8 }
    mu.onclick = () => { muted = !muted; store(muted); vol() }
    if (document.fullscreenEnabled) $('#fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen(); else $('#fs').remove()
    addEventListener('keydown', e => { if (root.classList.contains('asking') || e.target.closest('#ctl')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); bar.value = t + (e.key === 'ArrowRight' ? 3 : -3); bar.oninput() } })
    addEventListener('mousemove', wake); addEventListener('resize', fit); document.addEventListener('visibilitychange', () => document.hidden && playing && pause())
    fit(); vol(); label(); ready.then(() => { if (!root.classList.contains('started')) { seek(POSTER); paint() } root.dataset.ready = '1' })
  }
})()
