// Canlı Kod sahneleri. Davranışlar JMeter belgelerine dayanır, çalıştırılmadı.
export default (L) => {
    const send = { c: 'Thread Group: 3 users\n  HTTP Request: GET /cart', say: L('3 kullanıcı sepeti istedi. Sunucu üçüne de 200 döndürdü.', '3 users asked for the cart. The server returned 200 to all of them.'), do: { hot: 'srv', in: { usr: ['user 1', 'user 2', 'user 3'], srv: ['200 {"items":3}', '200 {"items":3}', ['200 {"error":"db"}', 'bad']] } } }
    const all = send.do.in
    const users = (n) => Array.from({ length: n }, (_, i) => `user ${i + 1}`)
    const _l = (c, say, d = {}) => ({ c, say, do: d }), _v = (name, ...lines) => ({ name, lines })
    const _x = (file, lang, title, boxes, init, ...variants) => ({ title, file, lang, stage: 'boxes', boxes, init, variants })
    return {
        'core-concepts-and-building-your-first': {
            title: L('200 döndü, ama içinde hata yazıyor', 'It returned 200, but there’s an error inside'), file: 'cart.jmx', lang: 'text', stage: 'boxes', boxes: [['usr', L('Kullanıcılar', 'Users')], ['srv', L('Sunucunun cevabı', 'Server’s answer')], ['rep', L('Rapor', 'Report')]], init: {},
            variants: [
                { name: L('Assertion yok', 'No assertion'), lines: [send, { c: '  Summary Report', say: L('JMeter yalnız koda baktı. 200 gördü, geçti saydı.', 'JMeter only looked at the code. It saw 200 and counted a pass.'), do: { hot: 'rep', in: { ...all, rep: ['✔ 200', '✔ 200', ['✔ 200', 'bad']] }, result: ['bad', L('Error: %0, oysa 1 sepet bozuk', 'Error: 0%, but 1 cart is broken')] } }] },
                { name: 'Response Assertion', lines: [send, { c: '  Response Assertion\n    Text Response contains: "items"', say: L('Cevabın içine de bakılıyor: “items” yazıyor mu?', 'Now it looks inside the answer: does it say “items”?'), do: { hot: 'srv' } }, { c: '  Summary Report', say: L('Üçüncü cevapta “items” yok, kaldı sayıldı.', 'The third answer has no “items”, so it counts as a failure.'), do: { hot: 'rep', in: { ...all, rep: [['✔ items', 'ok'], ['✔ items', 'ok'], ['✘ error', 'bad']] }, result: ['ok', 'Error: 33.33%'] } }] },
            ],
        },
        'advanced-jmeter': {
            title: L('6 kullanıcı aynı anda mı geliyor?', 'Do 6 users all arrive at once?'), file: 'load.jmx', lang: 'text', stage: 'boxes', boxes: [['s0', L('0. saniye', 'Second 0')], ['s1', L('2. saniye', 'Second 2')], ['s2', L('4. saniye', 'Second 4')]], init: {},
            variants: [
                { name: 'Ramp-up: 0', lines: [{ c: 'Number of Threads: 6', say: L('6 sanal kullanıcı hazır.', '6 virtual users are ready.'), do: {} }, { c: 'Ramp-up period: 0', say: L('Altısı da aynı anda başladı. Kapıya bir anda yığıldılar.', 'All six started at once, and crowded the door.'), do: { hot: 's0', in: { s0: users(6).map((u) => [u, 'bad']) }, result: ['bad', L('Ani yük: günlük trafiğe benzemez', 'A spike: not like everyday traffic')] } }] },
                { name: 'Ramp-up: 6', lines: [{ c: 'Number of Threads: 6', say: L('6 sanal kullanıcı hazır.', '6 virtual users are ready.'), do: {} }, { c: 'Ramp-up period: 6', say: L('6 saniyeye yayıldı: her saniye 1 yeni kullanıcı.', 'Spread over 6 seconds: 1 new user every second.'), do: { hot: 's0', in: { s0: users(1) } } }, { c: '# 2 s', say: L('İkinci saniyede 3 kullanıcı var.', 'At second 2, there are 3 users.'), do: { hot: 's1', in: { s0: users(1), s1: users(3) } } }, { c: '# 4 s', say: L('Yük basamak basamak artıyor. Nerede yavaşladığını görebilirsin.', 'The load climbs step by step, so you can see where it slows down.'), do: { hot: 's2', in: { s0: users(1), s1: users(3), s2: users(5) }, result: ['ok', L('Yük kademeli arttı', 'The load went up gradually')] } }] },
            ],
        },
        'real-world-usage': _x('HTTP Request', 'properties', L('6 kullanıcı, hepsi aynı ürüne bakıyor', '6 users, all looking at the same product'), [['u', L('Kullanıcılar', 'Users')], ['c', 'Cache'], ['d', L('Veritabanı', 'Database')]], {},
            _v(L('sabit değer', 'a fixed value'), _l('Path: /products/42', L('Altı kullanıcı da aynı ürünü istiyor.', 'All six users want the same product.'), { hot: 'u', in: { u: ['42', '42 ', '42  '] } }), _l('Run', L('İlk cevap saklandı, kalanlar hazırı aldı. Veritabanını hiç yormadın.', 'The first answer was stored, and the rest got it ready-made. The database had an easy day.'), { hot: 'c', in: { u: ['42', '42 ', '42  '], c: [['42 × 5', 'bad']], d: ['1'] }, result: ['bad', L('12 ms, ama gerçek değil', '12 ms, but it isn’t real')] })),
            _v('CSV Data Set', _l('CSV Data Set: products.csv → product\nPath: /products/${product}', L('Her kullanıcı dosyadan sıradaki satırı alır.', 'Each user takes the next line of the file.'), { hot: 'u', in: { u: ['42', '17', '88'] } }), _l('Run', L('Her ürün için veritabanına inildi. Süre uzadı, çünkü artık gerçek.', 'Every product came from the database. It’s slower, because now it’s real.'), { hot: 'd', in: { u: ['42', '17', '88'], c: [], d: [['6', 'ok']] }, result: ['ok', L('Gerçek süreyi gördün', 'You saw the real time')] }))),
    }
}
