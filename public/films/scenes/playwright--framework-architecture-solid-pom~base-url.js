theme(178, '#ffb35c')
/* Adres tuğlaları: sunucu + klasör + sayfa. /app tuğlası bazen düşer. */
const HO = '#3f7fd1', AP = '#d1495b', PA = '#2a9d72'
const ho = (st, o = {}) => brick(st, { n_: 5, m_: 2, x: -260, y: 60, c: HO, t: 'shop.test', fs: 38, ...o }), ap = (st, o = {}) => brick(st, { n_: 3, m_: 2, x: -18, y: 60, c: AP, t: '/app', fs: 38, ...o }), pa = (st, o = {}) => brick(st, { n_: 3, m_: 2, x: 164, y: 60, c: PA, t: '/cart', fs: 38, ...o })
const h = S(-1, 3.6); code(h, { x: 110, y: 60, w: 1250, title: 'playwright.config.ts', size: 44, in: .3, rows: ["baseURL: 'https://shop.test/app'"] }); code(h, { x: 110, y: 280, w: 1250, title: 'cart.spec.ts', size: 44, in: 1, rows: ["await page.goto('/cart')"] }); say(h, 1420, 330, 56, '404', { in: 2.2, k: 'bad' })
const a = S(3.8, 10), A = stage3(a, { x: 820, y: 330, cam: [[3.8, -20, 24, 1.2], [10, -20, 12, 1.2]] })
ho(A, { in: 4.4, sfx: ['thud', .3] }); ap(A, { in: 5, sfx: ['thud', .3], mv: [[7.8, 0, 0, 0], [8.6, 0, 330, 0]], out: 8.4 }); pa(A, { in: 7.2, from: 'down', mv: [[7.8, 40, -120, 0], [8.6, -182, 0, 0]] })
say(a, 1400, 90, 40, L('baseURL: iki tuğla', 'baseURL: two bricks'), { in: 5 }); say(a, 1400, 160, 40, L('goto: “/cart”', 'goto: “/cart”'), { in: 7.2 }); say(a, 1400, 280, 44, L('/app düştü', '/app fell out'), { in: 8.7, k: 'bad' })
const b = S(10.2, 17.8), B = stage3(b, { x: 820, y: 330, cam: [[10.2, -20, 12, 1.2], [17.8, -22, 28, 1.2]] })
ho(B); ap(B, { t: '/app/', in: 11.6 }); pa(B, { t: 'cart', in: 15, from: 'down', sfx: ['thud', .4], co: [[15.6, '#4fd98b']] })
say(b, 1400, 90, 40, L('sonuna / koy', 'add / at the end'), { in: 12, k: 'hot' }); say(b, 1400, 160, 40, L('baştaki / kalksın', 'drop the first /'), { in: 13, k: 'hot' }); say(b, 1400, 280, 40, 'shop.test/app/cart', { in: 15.6, k: 'ok', css: "font-family:'JetBrains Mono';" })
const c = S(18, 24.2, 'up'); pairs(c, [["…/app  +  '/cart'", 'shop.test/cart', 'bad'], ["…/app  +  'cart'", 'shop.test/cart', 'bad'], ["…/app/  +  'cart'", 'shop.test/app/cart']], { x: 900 })
topic({ voice: L(
  [[0.4, "Base URL'e app klasörünü yazdım, testte cart sayfasına git dedim. Tarayıcı bambaşka bir adrese gitti ve dört yüz dört aldı."], [4.3, "Adresi tuğlalardan kuralım. Sunucu ve app klasörü ayardan geliyor. Testten de cart geliyor, başında bir eğik çizgiyle."], [7.6, "O çizgi, en baştan demek. Sunucunun köküne gider, app tuğlası düşer."], [10.8, "İki şeyi değiştiriyorum. Base URL'in sonuna çizgi koyuyorum, cart'ın başındaki çizgiyi siliyorum. Şimdi adres ne olur?"], [14.9, "Shop test, app, cart. Üç tuğla da yerinde. Sondaki çizgi, bu bir klasör, içinden devam et demek."], [18.4, "İkisinden yalnız birini düzeltirsen yetmez, app yine düşer. Bu Playwright'a özgü bir tuhaflık değil. Tarayıcılar bağlantıları da aynı kuralla birleştirir."], [24.6, "Framework kurarken ortam adresini teste yazma, ayarda dursun. Ama ayarı yazdığın gün bir kez page url'i ekrana bas. Bütün testler o tek satırın üstünde duracak."]],
  [[0.4, "I put the app folder into the base URL and told the test to go to cart. The browser went somewhere else and got a four oh four."], [4.3, "Let's build the address out of bricks. The server and the app folder come from the config. The test brings cart, with a slash in front."], [7.6, "That slash means: from the very beginning. It goes to the root of the server, and the app brick falls out."], [10.8, "I change two things. I put a slash at the end of the base URL, and I drop the one in front of cart. What's the address now?"], [14.9, "Shop test, app, cart. All three bricks are in place. The slash at the end says: this is a folder, carry on inside it."], [18.4, "If you fix only one of them, it isn't enough, and app still falls out. This isn't a Playwright quirk. Browsers join links by the same rule."], [24.6, "When you build a framework, keep the address in the config, not in the tests. But on the day you write it, print page url once. Every test you have will stand on that one line."]]),
  mood: 'drive', poster: 9.3, hook: [[.4, 'baseURL: …/app'], [1.6, L('/app nereye kayboldu?', 'Where did /app go?'), 1]],
  steps: [[3.8, 10, L('Adres tuğlaları', 'Address bricks'), [4.4, L('Ayardan iki, testten bir tuğla.', 'Two from the config, one from the test.')], [7.7, L('Baştaki / en başa götürür.', 'A leading / goes back to the root.')]], [10.2, 17.8, L('İki çizgi', 'Two slashes'), [10.8, L('…/app/ + cart. Adres ne olur?', '…/app/ + cart. What’s the address?')], [15, L('Üç tuğla da yerinde.', 'All three bricks stay.')]], [18, 24.2, L('Üç deneme', 'Three tries'), [18.6, L('İkisini birden düzelt.', 'You need both fixes.')]]],
  ask: [14.4, L('baseURL …/app/ ve goto(“cart”). Tarayıcı nereye gider?', 'baseURL is …/app/ and goto(“cart”). Where does the browser go?'), ['shop.test/cart', 'shop.test/app/cart', 'shop.test/app/app/cart'], 1, L('Sondaki / klasör demek. Baştaki / olmayınca adres o klasörün içinden devam eder.', 'A trailing / means a folder. Without a leading /, the address continues inside it.')],
  keep: L('baseURL / ile biter,<br>goto / ile başlamaz.', 'baseURL ends with /,<br>goto doesn’t start with it.'),
  lab: {
    cam: [-20, 20, 1.2],
    ctl: [['b', 'baseURL', 'pick', 0, ['…/app', '…/app/']], ['g', 'goto()', 'pick', 0, ["'/cart'", "'cart'"]]],
    goals: [
      [L('Baştaki çizgiyi sil ama yine 404 al.', 'Drop the leading slash and still get a 404.'), v => v.b === 0 && v.g === 1, { b: 0, g: 1 }, L('Sonunda / olmayan “app” klasör değil, dosya sayılır.', 'Without the final /, “app” counts as a file, not a folder.')],
      [L('Tarayıcıyı shop.test/app/cart adresine götür.', 'Take the browser to shop.test/app/cart.'), v => v.b === 1 && v.g === 1, { b: 1, g: 1 }, L('Üç tuğla da yerinde.', 'All three bricks are in place.')]],
    make(st) {
      ho(st); const A_ = ap(st), P = pa(st)
      return v => {
        const url = new URL(['/cart', 'cart'][v.g], 'https://shop.test' + ['/app', '/app/'][v.b]).pathname, ok = url === '/app/cart'
        A_.text(['/app', '/app/'][v.b]); P.text(['/cart', 'cart'][v.g]); A_.to.o = ok ? 1 : .0; A_.to.y = ok ? 60 : 330; P.to.x = ok ? 164 : -18; P.color(ok ? PA : '#8a5a2f')
        return [ok ? 'ok' : 'bad', `shop.test${url}${ok ? '' : '  →  404'}`]
      }
    } } })
