theme(48, '#b45309', true)
setKW('const|let|await|async|function|return|new')
const SRC = ["console.log('A');", "setTimeout(() => console.log('B'), 0);", "console.log('C');"]
const h = S(-1, 4.8); code(h, { x: 110, y: 70, w: 1180, title: 'order.js', size: 42, rows: SRC.map((s, i) => ({ s, ty: [.2 + i * .6, .75 + i * .6] })) })
;['A', 'C', 'B'].forEach((k, i) => add(h, { x: 1400 + i * 140, y: 130, c: 'mono', css: `font-size:150px;font-weight:700;${i === 2 ? 'color:var(--hot)' : ''}`, t: k, in: 2.2 + i * .35, sfx: ['ding', 72 + i * 3, .07] }))
const a = S(5, 13.2); code(a, { x: 110, y: 30, w: 960, title: 'order.js', size: 34, rows: SRC.map((s, i) => ({ s, hl: [[5.8, 7], [7, 9], [9, 10.2]][i] })) })
const zone = (x, w, s) => { add(a, { x, y: 390, w, h: 330, c: 'panel', css: 'background:transparent;box-shadow:0 0 0 4px var(--line)' }); add(a, { x, y: 336, css: 'font-size:32px;font-weight:700', c: 'mute', t: s }) }
zone(110, 500, 'call stack'); zone(710, 500, 'task queue'); zone(1310, 500, 'console')
const chip = (s, path) => add(a, { x: 0, y: 0, c: 'chip mono', t: s, in: path[0][0], mv: path, css: 'width:440px;text-align:center;' })
chip("log('A')", [[5.9, 140, 430], [6.3, 140, 430], [6.8, 1340, 420]]); chip('setTimeout', [[7.1, 140, 430], [7.6, 140, 430], [8.2, 740, 430], [11, 740, 430], [11.6, 140, 430], [12, 140, 430], [12.4, 1340, 620]]).tx = [[8, "() => log('B')"], [11.9, "log('B')"]]
chip("log('C')", [[9.1, 140, 430], [9.5, 140, 430], [10, 1340, 520]])
add(a, { x: 140, y: 590, css: 'font-size:34px;font-weight:700', c: 'ok', in: 10.3, out: 11.5, t: L('Stack boş', 'Stack is empty') })
const b = S(13.4, 20.6, 'up'); code(b, { x: 110, y: 70, w: 1700, title: 'cart.test.js', size: 44, h: 240, rows: [{ s: 'const total = getTotal();', rm: 17 }, { s: 'const total = await getTotal();', at: 17, hl: [17, 19.5] }, 'expect(total).toBe(50);'] })
add(b, { x: 110, y: 330, w: 800, h: 300, c: 'panel mono', in: 14.8, css: 'padding:34px;font-size:40px;line-height:64px;white-space:pre', shk: 15.6, tx: [[0, ''], [14.8, `<span class="mute">Expected:</span> 50\n<span class="mute">Received:</span> <span class="bad">Promise {}</span>`], [18.6, `<span class="mute">Expected:</span> 50\n<span class="mute">Received:</span> <span class="ok">50</span>`]], mk: [[15.6, 'bad'], [18.6, 'ok']] })
add(b, { x: 1090, y: 330, w: 460, h: 300, css: 'border-radius:24px;background:var(--hot);color:#fff;font-size:150px;font-weight:800;display:flex;align-items:center;justify-content:center', in: 14.8, tx: [[0, '?'], [18.4, '50']], mv: [[17.6, 0, 0, 1, 0], [18, 0, 0, 1.08, -6], [18.4, 0, 0, 1, 0]] })
const c = S(20.8, 27.4); const T = [['html', 900, 60], ['body', 900, 200], ['button', 640, 340], ['span', 1160, 340]]
wire(c, 975, 100, 975, 240, 21.4); wire(c, 975, 240, 715, 380, 21.7); wire(c, 975, 240, 1235, 380, 21.7)
T.forEach(([s, x, y], i) => add(c, { x: x - 40, y, c: 'chip mono', css: 'width:230px;text-align:center;background:var(--panel);color:var(--ink);box-shadow:0 0 0 3px var(--line)', t: `&lt;${s}&gt;`, in: 21.2 + i * .2, st: i === 2 ? [[23.6, { background: 'var(--hot)', color: '#fff' }]] : i === 3 ? [[24.6, { background: 'var(--ok)', color: '#fff' }]] : null }))
code(c, { x: 110, y: 500, w: 1180, title: 'app.js', size: 38, rows: ["button.addEventListener('click', () => {", { s: '  span.textContent = ++count;', hl: [24.4, 26] }, '});'], h: 280 })
add(c, { x: 1380, y: 540, w: 430, h: 190, c: 'panel', css: 'font-size:110px;font-weight:800;text-align:center;line-height:190px', tx: [[0, '0'], [24.6, '1'], [25.3, '2'], [26, '3']] })
add(c, { c: 'cursor', t: ARROW, css: 'z-index:9', mv: [[22.6, 300, 460, 1.3], [23.5, 720, 390, 1.3], [23.6, 720, 390, 1.1], [23.8, 720, 390, 1.3]] })
const d = S(27.6, 34.4); const R = [['login', 1], ['cart', 0], ['search', 1], ['pay', 0], ['logout', 1]]
code(d, { x: 110, y: 60, w: 1700, title: 'report.js', size: 42, rows: ['tests', { s: '  .filter(t => t.failed)', hl: [29.6, 31.2] }, { s: '  .map(t => t.name);', hl: [31.2, 33] }] })
R.forEach(([s, ok], i) => add(d, { x: 110 + i * 345, y: 420, w: 315, h: 130, c: 'panel mono', css: 'font-size:36px;line-height:130px;padding:0 28px;', t: s, in: 28.3 + i * .12, mk: [[28.6 + i * .12, ok ? 'ok' : 'bad'], ...(ok ? [] : [[31.6, '']])], mv: ok ? [[29.8, 0, 0], [30.6, 0, 500, 1, 14]] : [[30.8, 0, 0], [31.4, i === 1 ? -345 : -690, 0]], st: ok ? null : [[31.6, { background: 'var(--hot)', color: '#fff' }]] }))
add(d, { x: 850, y: 440, c: 'mono', css: 'font-size:60px;font-weight:700;color:var(--hot)', in: 32, t: "['cart', 'pay']" })
film({ mood: 'bright', poster: 9.6, hook: [[1.9, L('B neden en son?', 'Why is B last?')]], steps: [[5, 13.2, 'Event loop', [5.6, L('Bekleyen iş, stack boşalınca çalışır.', 'Queued work runs once the stack is empty.')]], [13.4, 20.6, 'async / await', [14, L('await yoksa sonucu değil, Promise’i test edersin.', 'Without await you test a promise, not a result.')]], [20.8, 27.4, 'DOM', [21.4, L('Tıklama bir event, sayfa ona cevap verir.', 'A click is an event. The page responds.')]], [27.6, 34.4, 'Array', [28.2, L('Süz, dönüştür, raporla.', 'Filter, transform, report.')]]],
  end: ['JavaScript', 'javascript', L('Test yazan için JavaScript. Deneyerek öğren.', 'JavaScript for testers. Learn by doing.')] })
