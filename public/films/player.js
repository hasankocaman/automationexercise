/* Konu filmi oynatıcısı. Sahne video dosyası değildir: her kare tarayıcıda
   çizilir, müzik ▶'e basılınca Worker'da hesaplanır. Bu sayede film indirme
   yükü taşımaz ve ortasında durup izleyene soru sorabilir (window.ASK). */
(() => {
  const root = document.documentElement, film = Q.get('s') || ''
  if (!/^[a-z0-9~-]+$/.test(film)) return
  const lang = TR ? 'tr' : 'en', load = (src, next) => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = next; document.body.append(s) }
  const scene = () => load(`scenes/${film}.js`, () => Q.get('bare') || mount())
  load(`voice/${film}.js`, () => film.startsWith('site--') ? load('guide.js', scene) : scene())

  /* Tempoyu anlatıcı belirler: sahne zamanı (s) ile izleme zamanı (p) ayrıdır.
     Sözü biten cümle sahneyi ilerletir. Hareketler doğal hızında oynar, uzayan
     süre aradaki durgun anlara dağıtılır; böylece görüntü ağır çekime düşmez. */
  function timeline() {
    const V = window.VT?.[lang]; if (!V) return [[0, 0], [DURATION, DURATION]]
    const busy = OBJ.flatMap(o => [o.in, o.out, o.a, o.shk, ...[o.st, o.tx, o.mk].flatMap(l => (l || []).map(x => x[0]))]).filter(v => v > 0).map(v => [v, v + .5])
      .concat(CUE.filter(c => c[0] === 'type').map(c => [c[1], c[2]])).sort((a, b) => a[0] - b[0])
    const K = [[0, 0]]
    V.at.slice(1).forEach(([s1, p1], i) => {
      const [s0, p0] = V.at[i], extra = p1 - p0 - (s1 - s0), idle = []
      let at = s0
      for (const [a, b] of busy) { if (b <= at || a >= s1) continue; if (a > at) idle.push([at, a]); at = Math.min(s1, Math.max(at, b)) }
      if (at < s1) idle.push([at, s1])
      const sum = idle.reduce((n, [a, b]) => n + b - a, 0)
      let p = p0, s = s0
      if (extra > 0 && sum > .1) for (const [a, b] of idle) { if (a > s) K.push([p += a - s, a]); K.push([p += (b - a) * (1 + extra / sum), b]); s = b }
      K.push([p1, s1])
    })
    return K
  }
  const map = (K, v, i, o) => { let k = 1; while (k < K.length - 1 && K[k][i] < v) k++; const a = K[k - 1], b = K[k]; return b[i] === a[i] ? b[o] : a[o] + (b[o] - a[o]) * clamp((v - a[i]) / (b[i] - a[i])) }

  const I = { play: 'M6 4l14 8-14 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', again: 'M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z', on: 'M4 9v6h4l5 5V4L8 9zM16 8a5 5 0 0 1 0 8z', off: 'M4 9v6h4l5 5V4L8 9zM16 9l5 6m0-6l-5 6', full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z' }
  const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" ${k === 'off' ? 'stroke="currentColor" stroke-width="2"' : ''}><path d="${I[k]}"/></svg>`
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) === '1'; localStorage.setItem(k, v ? '1' : '0') } catch { return false } }

  function mount() {
    const K = timeline(), scene = p => map(K, p, 0, 1), play_ = s => map(K, s, 1, 0), TOTAL = K.at(-1)[0], ASK_AT = window.ASK ? play_(ASK[0]) : Infinity
    Object.assign(window, { TOTAL, ASK_AT, sceneAt: scene })
    let pos = 0
    root.classList.add('pl'); root.lang = TR ? 'tr' : 'en'
    const view = $('#view'), T = { play: L('Oynat', 'Play'), pause: L('Duraklat', 'Pause'), again: L('Baştan izle', 'Watch again') }
    const ui = el(`<div id="ui"><div id="sub" aria-live="polite"></div><button id="hit" aria-label="${T.play}"></button><div id="big">${ic('play')}</div>
      <div id="ctl"><button id="pp"></button><input id="bar" type="range" min="0" max="${TOTAL}" step="0.05" value="0" aria-label="${L('Film konumu', 'Film position')}"><span id="tm"></span><button id="cc">CC</button><button id="mu"></button><button id="fs" aria-label="${L('Tam ekran', 'Full screen')}">${ic('full')}</button></div>
      <div id="ask" role="dialog"><p></p><div class="o"></div><div class="w"><span></span><button>${L('Devam et', 'Continue')}</button></div></div>${window.LAB ? `<button id="try">🧪 ${L('Kendin dene', 'Try it yourself')}</button>` : ''}</div>`, document.body)
    const pp = $('#pp'), bar = $('#bar'), tm = $('#tm'), mu = $('#mu'), sub = $('#sub'), ask = $('#ask'), hit = $('#hit')
    const mmss = v => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, '0')}`

    function fit() {
      const w = innerWidth, h = innerHeight, tall = w / h < 1.6, k = Math.min(w / 1920, (tall ? h - 100 : h) / 1080)
      root.classList.toggle('tall', tall)
      const x = (w - 1920 * k) / 2, y = tall ? Math.max(0, (h - 100 - 1080 * k) / 2) : (h - 1080 * k) / 2
      view.style.transform = `translate(${x}px,${y}px) scale(${k})`
      $('#big').style.cssText = `left:${w / 2}px;top:${y + 540 * k}px`
      sub.style.cssText = tall ? `top:${y + 1080 * k}px;height:52px` : `top:${y + 800 * k}px;height:${200 * k}px;font-size:${46 * k}px`
    }

    // ── Ses ──
    let ac, gain, music, buf, src, talk, talkSrc, muted = store('filmMuted'), asked = false, wait = false
    function loadSound() {
      if (ac || !window.AudioContext) return
      ac = new AudioContext(); gain = ac.createGain(); gain.gain.value = muted ? 0 : .8; gain.connect(ac.destination)
      // Anlatıcı varsa müzik geri çekilir. Ses dosyası gelmezse film müzikle sürer.
      music = ac.createGain(); music.connect(gain)
      // Film, anlatıcının ilk cümlesi kaçmasın diye ses hazır olana dek (en çok 8 sn) bekler.
      const ready_ = () => { if (!wait) return; hold(false); if (playing) sound() }
      if (window.VOICE && !muted) { hold(true); setTimeout(ready_, 8000) }
      if (window.VOICE) fetch(`voice/${film}-${TR ? 'tr' : 'en'}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ac.decodeAudioData(b)).then(b => { talk = b; music.gain.value = .3; if (wait) ready_(); else if (playing) sound() }).catch(ready_)
      const w = new Worker('audio.js', { type: 'module' })
      w.onmessage = ({ data: { L: l, R: r, peak } }) => {
        const k = .7 / peak; buf = ac.createBuffer(2, l.length, 22050)
        ;[l, r].forEach((c, i) => { const d = buf.getChannelData(i); for (let j = 0; j < c.length; j++) d[j] = c[j] * k })
        w.terminate(); if (playing) sound()
      }
      w.postMessage({ duration: TOTAL, music: { ...MUSIC, start: play_(MUSIC.start) }, cues: CUES.map(([k, a, ...c]) => k === 'type' ? [k, play_(a), play_(c[0]), c[1]] : [k, play_(a), ...c]), rate: 22050 })
    }
    const hold = on => { wait = on; root.classList.toggle('wait', on) }
    const hush = () => { [src, talkSrc].forEach(s => { try { s?.stop() } catch { /* zaten durdu */ } }); src = talkSrc = null }
    const from = (b, to) => { const s = ac.createBufferSource(); s.buffer = b; s.connect(to); s.start(0, pos); return s }
    function sound() { hush(); if (wait || pos >= TOTAL) return; if (buf) src = from(buf, music); if (talk && pos < talk.duration) talkSrc = from(talk, gain) }

    // ── Anlatım metni: ses kapalıyken ya da CC açıkken sahne altyazısının yerini alır ──
    let cc = store('filmCC')
    const lines = (window.VT?.[lang]?.said || []).flatMap(([p, len], i) => {
      const parts = window.VOICE[i][1].match(/[^.!?:;]+[.!?:;]+["”’)]*\s*|[^.!?:;]+$/g).flatMap(s => s.length < 70 ? [s] : s.split(/(?<=,)\s/)).reduce((o, s) => { const l = o.at(-1); if (l && l.length + s.length < 70) o[o.length - 1] = `${l.trim()} ${s.trim()}`; else o.push(s.trim()); return o }, [])
      const n = parts.reduce((a, s) => a + s.length, 0); let q = p
      return parts.map(s => [q, q += len * s.length / n, s])
    })
    const spoken = () => !lines.length || !(muted || cc) ? null : lines.find(([a, b]) => pos >= a && pos < b + .3)?.[2] ?? ''
    const captionMode = () => { root.classList.toggle('cc', !!lines.length && (muted || cc)); $('#cc').ariaPressed = String(!!cc); $('#cc').ariaLabel = L('Anlatım metni', 'Narration text') }

    // ── Oynatma ──
    let playing = false, t0 = 0, idle
    const wake = () => { root.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => root.classList.add('idle'), 2200) }
    function paint() {
      bar.value = pos; tm.textContent = `${mmss(pos)} / ${mmss(TOTAL)}`
      const c = $('#cap .txt'), on = spoken() ?? ($('#cap').style.visibility !== 'hidden' ? c.textContent : '')
      if (sub.textContent !== on) sub.textContent = on
    }
    function label() { const k = playing ? 'pause' : pos >= TOTAL ? 'again' : 'play'; pp.innerHTML = ic(k); pp.ariaLabel = hit.ariaLabel = T[k]; root.classList.toggle('playing', playing); root.classList.toggle('ended', !playing && pos >= TOTAL) }
    function go(v) { pos = clamp(v, 0, TOTAL); seek(scene(pos)); paint() }
    function play() {
      if (pos >= TOTAL) { asked = false; go(0) }
      if (!root.classList.contains('started')) { root.classList.add('started'); go(0); parent !== window && parent.postMessage({ film, event: 'play' }, location.origin) }
      loadSound(); ac?.resume(); playing = true; t0 = performance.now() - pos * 1000; sound(); label(); wake(); requestAnimationFrame(tick)
    }
    function pause() { playing = false; hush(); label() }
    function tick() {
      if (!playing) return
      if (wait) { t0 = performance.now() - pos * 1000; return requestAnimationFrame(tick) }
      const v = (performance.now() - t0) / 1000
      if (window.ASK && !asked && v >= ASK_AT) { asked = true; go(ASK_AT); pause(); return question() }
      go(v)
      if (v >= TOTAL) { pause(); parent !== window && parent.postMessage({ film, event: 'end' }, location.origin); return }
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
    const tell = event => { if (parent !== window) parent.postMessage({ film, event }, location.origin) }
    if (window.LAB) $('#try').onclick = () => { if (playing) pause(); tell('lab'); const open = () => openLab(() => { tell('labclose'); $('#try').focus() }); window.openLab ? open() : load('lab.js', open) }
    const toggle = () => playing ? pause() : play()
    hit.onclick = pp.onclick = toggle
    // Çubukla sorunun gerisine dönülürse soru yeniden sorulur, ilerisine atlanırsa sorulmaz.
    bar.oninput = () => { const was = playing; if (was) pause(); go(Number(bar.value)); asked = pos > ASK_AT; label(); if (was) play() }
    const vol = () => { mu.innerHTML = ic(muted ? 'off' : 'on'); mu.ariaLabel = muted ? L('Sesi aç', 'Unmute') : L('Sesi kapat', 'Mute'); if (gain) gain.gain.value = muted ? 0 : .8; captionMode() }
    mu.onclick = () => { muted = !muted; if (muted) hold(false); store('filmMuted', muted); vol(); paint() }
    $('#cc').onclick = () => { cc = !cc; store('filmCC', cc); captionMode(); paint() }
    if (document.fullscreenEnabled) $('#fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen(); else $('#fs').remove()
    addEventListener('keydown', e => { if (root.classList.contains('asking') || root.classList.contains('labbing') || e.target.closest('#ctl')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); bar.value = pos + (e.key === 'ArrowRight' ? 3 : -3); bar.oninput() } })
    addEventListener('mousemove', wake); addEventListener('resize', fit); document.addEventListener('visibilitychange', () => document.hidden && playing && pause())
    fit(); vol(); label(); ready.then(() => { if (!root.classList.contains('started')) { seek(POSTER); paint() } root.dataset.ready = '1' })
  }
})()
