theme(340, '#ffd166')
/* Fixture kulesi: alttaki tuğla olmadan üstteki durmaz. */
const KAT = [['db', '#3f6fd1', 8], ['user', '#d1495b', 6], ['cart', '#2a9d72', 4], ['test', '#e09f3e', 2]], yK = i => 190 - i * (BH + 2)
const kat = (st, i, o = {}) => brick(st, { n_: KAT[i][2], m_: 4, c: KAT[i][1], t: KAT[i][0], y: yK(i), fs: 38, ...o })
const h = S(-1, 3.6); code(h, { x: 110, y: 60, w: 1300, title: 'cart.spec.ts', size: 46, in: .3, rows: [L("test('sepet', async ({ cart }) => {", "test('cart', async ({ cart }) => {")] }); L(['db kuruldu', 'user kuruldu', 'cart kuruldu'], ['db created', 'user created', 'cart created']).forEach((s, i) => tile(h, 110 + i * 440, 280, 415, 120, s, { fs: 42, in: 1.1 + i * .4 }))
const a = S(3.8, 10), A = stage3(a, { x: 640, y: 350, cam: [[3.8, -22, 30, 1.15], [10, -22, 18, 1.15]] })
N(0, 4, i => kat(A, i, { in: [5.6, 6.6, 7.6, 8.8][i], sfx: ['thud', .35] }))
say(a, 1180, 110, 44, L('test, cart istedi', 'the test asked for cart'), { in: 4.4, k: 'hot' }); say(a, 1180, 200, 44, L('cart, user ister', 'cart needs user'), { in: 4.9 }); say(a, 1180, 290, 44, L('user, db ister', 'user needs db'), { in: 5.3 }); say(a, 1180, 410, 44, L('en alttan başlanır', 'it starts at the bottom'), { in: 7 })
const b = S(10.2, 17.8), B = stage3(b, { x: 640, y: 350, cam: [[10.2, -22, 18, 1.15], [17.8, -22, 34, 1.15]] })
N(0, 4, i => kat(B, i, i ? { out: [0, 16.4, 15.5, 11.4][i], mv: [[0, 0, 0, 0], [[0, 16.2, 15.3, 11.2][i], 0, 0, 0], [[0, 16.8, 15.9, 11.8][i], 0, -190, 0]] } : {}))
say(b, 1180, 110, 44, L('test bitti', 'the test is done'), { in: 11.4 }); say(b, 1180, 200, 44, L('1. cart silinir', '1. cart is removed'), { in: 15.3, k: 'ok' }); say(b, 1180, 290, 44, L('2. user silinir', '2. user is removed'), { in: 16.2, k: 'ok' }); say(b, 1180, 410, 44, L('db kalır:', 'db stays:'), { in: 16.9, k: 'hot' }); say(b, 1180, 465, 36, "scope: 'worker'", { in: 16.9, k: 'mute', css: "font-family:'JetBrains Mono';" })
const c = S(18, 24.2, 'up'); pairs(c, [["scope: 'test'", L('her test için yeniden', 'again for every test')], ["scope: 'worker'", L('worker başına bir kez', 'once per worker')], [L('kimse istemezse', 'if nobody asks'), L('hiç kurulmaz', 'never created'), 'hot']], { x: 900 })
topic({ voice: L(
  [[0.4, "Testte yalnız cart yazıyor. Ama arka planda bir veritabanı bağlantısı, bir kullanıcı ve bir sepet kuruldu. Bunları kim istedi?"], [4.3, "Test sepeti istedi. Sepet bir kullanıcı olmadan açılmaz, kullanıcı da veritabanı olmadan."], [6.6, "Playwright bunu tuğla gibi kurar. En altta duran önce gelir, test en son, kulenin tepesine konur. Sırayı sen yazmazsın, bağımlılıklardan kendisi çıkarır."], [10.8, "Test bitti, şimdi kule sökülecek. Önce kullanıcıyı silmeye kalksak ne olurdu? Hangisi ilk çıkmalı?"], [14.9, "En üstteki, yani sepet. Sonra kullanıcı. Kurulumun tam tersi, çünkü alttaki tuğlayı üstü doluyken çekemezsin. Veritabanı ise yerinde kalır."], [18.4, "Çünkü onun scope'u worker. Bağlantı açmak pahalı, bu yüzden bir kez kurulur, aynı worker'daki bütün testler kullanır. Kullanıcı ise her test için yenidir, kimse kimsenin verisini bozmaz."], [24.6, "Karar verirken iki soru yeter. Kurulması yavaş mı? Testler onu değiştiriyor mu? Yavaş ve kimse değiştirmiyorsa worker, değiştiren varsa test."]],
  [[0.4, "The test only says cart. But in the background a database connection, a user and a cart were created. Who asked for those?"], [4.3, "The test asked for the cart. A cart can't exist without a user, and a user can't exist without the database."], [6.6, "Playwright builds this like bricks. Whatever sits at the bottom comes first, and the test goes on last, at the top of the tower. You don't write the order. It works that out from the dependencies."], [10.8, "The test is over, and now the tower comes down. What would happen if we removed the user first? Which one has to go first?"], [14.9, "The one on top, the cart. Then the user. It's the exact reverse of the setup, because you can't pull out a brick while something stands on it. The database stays where it is."], [18.4, "That's because its scope is worker. Opening a connection is expensive, so it's created once, and all the tests in the same worker use it. The user is new for every test, so nobody spoils anybody's data."], [24.6, "Two questions are enough to decide. Is it slow to create? Do the tests change it? If it's slow and nobody changes it, use worker. If somebody does, use test."]]),
  mood: 'warm', poster: 9.6, hook: [[.4, L('Test yalnız “cart” dedi.', 'The test only said “cart”.')], [1.8, L('Üç şey birden kuruldu.', 'Three things were created.'), 1]],
  steps: [[3.8, 10, L('Kurulum', 'Setup'), [4.4, L('Her fixture altındakini ister.', 'Each fixture asks for the one below.')], [6.8, L('Kule en alttan kurulur.', 'The tower is built from the bottom.')]], [10.2, 17.8, L('Söküm', 'Teardown'), [10.8, L('Hangi tuğla ilk çıkar?', 'Which brick comes off first?')], [15, L('En üstteki: kurulumun tersi.', 'The top one: setup in reverse.')]], [18, 24.2, 'scope', [18.6, L('Ne kadar yaşayacağını sen seçersin.', 'You choose how long it lives.')]]],
  ask: [14.4, L('Test bitti. İlk hangisi silinir?', 'The test is over. Which one is removed first?'), ['db', 'user', 'cart'], 2, L('Sepet kullanıcıya dayanıyor. Dayanan önce gider, dayanılan sonra.', 'The cart depends on the user. What depends on something goes before it.')],
  keep: L('Kurulum alttan yukarı,<br>söküm yukarıdan aşağı.', 'Setup goes bottom up,<br>teardown goes top down.'),
  lab: {
    cam: [-22, 24, 1], wait: 4700, go: L('3 testi koştur', 'Run 3 tests'),
    ctl: [['want', L('Testler ne istiyor?', 'What do the tests ask for?'), 'pick', 2, [L('hiçbir şey', 'nothing'), 'user', 'cart']], ['sc', L('user’ın scope’u', 'The scope of user'), 'pick', 0, ['test', 'worker']]],
    goals: [
      [L('Üç test de user kullansın ama user yalnız bir kez kurulsun.', 'All three tests use user, but user is created only once.'), v => v.want > 0 && v.sc === 1, { want: 1, sc: 1 }, L('Bedeli: üç test aynı kullanıcıyı paylaşıyor. Biri adını değiştirirse öbürleri de görür.', 'The price: three tests share one user. If one changes its name, the others see it.')],
      [L('Hiç tuğla kurulmadan üç testi koştur.', 'Run the three tests without a single brick being created.'), v => v.want === 0, { want: 0 }, L('İstenmeyen fixture hiç kurulmaz.', 'A fixture nobody asks for is never created.')]],
    make(st) {
      const K = N(0, 4, i => kat(st, i)), up = (i, on) => Object.assign(K[i].to, { o: on ? 1 : 0, y: on ? (i === 3 ? 190 - (KN + 1) * (BH + 2) : yK(i)) : yK(i) - 220 }); let KN = 2
      return (v, ran, later) => {
        KN = v.want; const n = v.want, once = v.sc === 1
        if (n === 0) KN = -1
        N(0, 4, i => up(i, !ran && (i === 3 || (n > 0 && i <= n))))
        if (!ran) return ['', n ? L('Bu kule kurulacak. Kaç kez, onu scope belirler.', 'This tower will be built. The scope decides how often.') : L('Test tek başına duruyor.', 'The test stands alone.')]
        const T = 1450
        if (n) { later(60, () => up(0, true)); if (once) later(220, () => up(1, true)) }
        N(0, 3, k => { const z = 200 + k * T; if (n && !once) later(z + 150, () => up(1, true)); if (n === 2) later(z + 320, () => up(2, true)); later(z + 520, () => up(3, true)); if (k < 2 || n) later(z + 950, () => up(3, false)); if (n === 2) later(z + 1080, () => up(2, false)); if (n && !once) later(z + 1220, () => up(1, false)) })
        const un = n ? (once ? 1 : 3) : 0, cn = n === 2 ? 3 : 0
        return ['ok', `3 ${L('test koştu. Kurulma sayısı:', 'tests ran. Times created:')} db ${n ? 1 : 0}, user ${un}, cart ${cn}.`]
      }
    } } })
