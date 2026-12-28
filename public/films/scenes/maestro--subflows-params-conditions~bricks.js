theme(12, '#ffcf5c')
/* Her sütun bir flow: altta giriş adımları, üstte testin kendi işi */
const ISIM = L(['sepet', 'arama', 'profil', 'ödeme', 'stok', 'rapor'], ['cart', 'search', 'profile', 'payment', 'stock', 'report']), ADMIN = i => i > 3
const sx = i => -475 + i * 190, GIR = '#3f7fd6', ADMR = '#8a5bd6', DEG = '#ff6257'
const isTug = (st, i, o = {}) => brick(st, { n_: 3, c: '#e0913a', t: ISIM[i], fs: 32, x: sx(i), y: 40, ...o })
const girTug = (st, i, o = {}) => brick(st, { n_: 3, c: ADMIN(i) ? ADMR : GIR, t: L('giriş', 'login'), fs: 32, x: sx(i), y: 118, ...o })
const h = S(-1, 3.6); tile(h, 110, 60, 720, 230, L('Giriş ekranına<br>onay kodu eklendi', 'The login screen<br>got a code step'), { fs: 48, in: .3 }); tile(h, 880, 60, 720, 230, L('Bozulan flow: 6', 'Broken flows: 6'), { fs: 56, in: 1.6, css: 'color:var(--bad)', shk: 1.7 })
const a = S(3.8, 10), A = stage3(a, { x: 960, y: 330, cam: [[3.8, -22, 24, 1.05], [10, -18, 8, 1.05]] })
N(0, 6, i => { girTug(A, i, { in: 4.4 + i * .12, co: [[8, DEG]] }); isTug(A, i, { in: 5.2 + i * .12, sfx: ['tick', .1] }) })
say(a, 110, 560, 44, L('6 dosya, 6 kopya giriş', '6 files, 6 copies of the login'), { in: 8.4, k: 'bad' })
const b = S(10.2, 17.8), B = stage3(b, { x: 960, y: 310, cam: [[10.2, -18, 8, 1.05], [17.8, -20, 20, 1]] })
N(0, 6, i => { isTug(B, i); girTug(B, i, { c: DEG, out: 15.4, mv: [[0, 0, 0, 0], [15, 0, 0, 0], [15.7, -sx(i), 0, 0]] }) }); brick(B, { n_: 19, m_: 2, c: GIR, t: 'login.yaml', fs: 38, y: 118, in: 15.4, from: 'stay', sfx: ['thud', .4] })
say(b, 110, 560, 44, L('6 flow, tek giriş dosyası', '6 flows, one login file'), { in: 16.2, k: 'ok' })
const c = S(18, 24.2, 'up'); code(c, { x: 110, y: 40, w: 820, title: 'cart.yaml', size: 40, rows: ['- runFlow:', '    file: login.yaml', '    env:', { s: L('      ROL: musteri', '      ROLE: customer'), hl: [19.6, 23.6] }] }); code(c, { x: 990, y: 40, w: 820, title: 'stock.yaml', size: 40, rows: ['- runFlow:', '    file: login.yaml', '    env:', { s: L('      ROL: admin', '      ROLE: admin'), hl: [20.4, 23.6] }] }); say(c, 110, 440, 48, L('Dosya aynı, giren kişi farklı.', 'Same file, a different person logs in.'), { in: 21, k: 'hot' })
topic({ voice: L(
  [[0.4, "Uygulamanın giriş ekranına bir onay kodu adımı eklendi. Tek ekran değişti, altı testim birden kırıldı."], [4.3, "Her sütun bir flow. Üstteki tuğla testin asıl işi, sepet ya da arama. Alttaki tuğla giriş adımları."], [7.6, "Aynı mavi tuğlayı altı kez kopyalamışım. Giriş değişince altısını da elle düzeltmem gerekiyor. Birini unutursam o test kırmızı kalır."], [10.8, "Bu altı kopyanın yerine ne koyardın? Şunu da düşün: Son iki test müşteri değil, admin olarak giriyor."], [14.9, "Hepsinin altına tek bir uzun tuğla. Giriş adımları login dosyasında durur, her flow onu run flow ile çağırır. Değişiklik tek yerde yapılır, altısı da onu alır."], [18.4, "Admin için dosyayı kopyalama. O zaman yine iki giriş dosyan olur. Kimin gireceğini env ile dışarıdan ver. Tuğla aynı kalır, üstüne yazılan isim değişir."], [24.6, "Ama şunu bil: Ortak tuğla bozulursa üstündeki her şey düşer. Bu yüzden giriş için ayrı, küçük bir test de tut. Altı kırmızı gördüğünde önce ona bak. O da kırmızıysa altı hatan yok, tek hatan var."]],
  [[0.4, "A code step was added to the app's login screen. One screen changed, and six of my tests broke at once."], [4.3, "Every column is a flow. The brick on top is what the test is really about, like the cart or the search. The brick below is the login steps."], [7.6, "I copied that same blue brick six times. When the login changes, I have to fix all six by hand. If I forget one, that test stays red."], [10.8, "What would you put in place of these six copies? And think about this, too: the last two tests don't log in as a customer, but as an admin."], [14.9, "One long brick under all of them. The login steps live in the login file, and every flow calls it with run flow. You make the change in one place, and all six get it."], [18.4, "Don't copy the file for the admin. Then you'd have two login files again. Pass in who is logging in from outside, with env. The brick stays the same, only the name on it changes."], [24.6, "But keep this in mind. If the shared brick breaks, everything on it falls. So keep one small test just for the login as well. When you see six reds, look at that one first. If it's red, too, you don't have six problems. You have one."]]),
  mood: 'warm', poster: 17, hook: [[.4, L('Tek ekran değişti.', 'One screen changed.')], [1.8, L('Altı test kırıldı.', 'Six tests broke.'), 1]],
  steps: [[3.8, 10, L('Kopyalar', 'The copies'), [4.4, L('Üstte testin işi, altta giriş.', 'The test on top, the login below.')], [7.8, L('Giriş altı kez kopyalanmış.', 'The login was copied six times.')]], [10.2, 17.8, L('Ortak tuğla', 'A shared brick'), [10.8, L('Altı kopyanın yerine ne koyarsın?', 'What replaces the six copies?')], [15, L('Tek dosya, herkes onu çağırır.', 'One file that everyone calls.')]], [18, 24.2, 'env', [18.6, L('Kimin gireceğini dışarıdan ver.', 'Pass in who logs in.')]]],
  ask: [14.4, L('4 test müşteri, 2 test admin olarak giriyor. Kaç giriş dosyası yeter?', '4 tests log in as a customer, 2 as an admin. How many login files do you need?'), ['6', '2', '1'], 2, L('Adımlar aynı, yalnız kullanıcı farklı. Farkı env ile verince tek dosya yeter.', 'The steps are the same, only the user differs. Pass the difference with env, and one file is enough.')],
  keep: L('Adımları bir kez yaz,<br>farkı env ile ver.', 'Write the steps once,<br>pass the difference with env.'),
  lab: {
    cam: [-20, 14, .92], wait: 700, go: L('Giriş ekranını değiştir', 'Change the login screen'),
    ctl: [['sub', L('Girişi ortak dosyaya al (runFlow)', 'Move the login to a shared file (runFlow)'), 'sw', false], ['env', L('Rolü env ile ver', 'Pass the role with env'), 'sw', false]],
    goals: [
      [L('Giriş ekranı değişince 6 dosya düzeltiyorsun. Bunu 2’ye indir.', 'When the login screen changes, you fix 6 files. Get that down to 2.'), v => v.sub && !v.env, { sub: true, env: false }, L('Müşteri ve admin için birer dosya kaldı.', 'One file each for customer and admin is left.')],
      [L('Tek dosyaya indir.', 'Get it down to one file.'), v => v.sub && v.env, { sub: true, env: true }, L('Rol artık dosya değil, bir değer.', 'The role is a value now, not a file.')]],
    make(st) {
      N(0, 6, i => isTug(st, i)); const G = N(0, 6, i => girTug(st, i)), uz = (n_, x, c, t) => brick(st, { n_, c, t, fs: 32, x, y: 118 }), m = uz(12, sx(1.5), GIR, 'login-customer.yaml'), d = uz(6, sx(4.5), ADMR, 'login-admin.yaml'), one = uz(19, 0, GIR, 'login.yaml')
      return (v, ran, later) => {
        const iki = v.sub && !v.env, tek = v.sub && v.env, set = (o, on) => { o.to.o = on ? 1 : 0; o.to.y = on ? 118 : 330 }
        G.forEach((o, i) => { set(o, !v.sub); o.color(ADMIN(i) ? ADMR : GIR) }); set(m, iki); set(d, iki); set(one, tek); m.color(GIR); d.color(ADMR); one.color(GIR)
        const n = tek ? 1 : iki ? 2 : 6
        if (!ran) return ['', v.env && !v.sub ? L('env’i alacak ortak bir dosya yok, bu yüzden bir şey değişmedi.', 'There’s no shared file to take the env, so nothing changed.') : L('Alt sıradaki tuğlaları say: her biri bir dosya.', 'Count the bricks at the bottom: each one is a file.')]
        later(200, () => [...(v.sub ? iki ? [m, d] : [one] : G)].forEach(o => o.color(DEG)))
        return [n > 1 ? 'bad' : 'ok', `${L('Düzeltilecek dosya', 'Files to fix')}: ${n}.`]
      }
    } } })
