// Canlı Kod sahneleri. Çıktılar Java 17 ile çalıştırılarak doğrulandı.
export default (L) => {
    const [b, p] = [L('Kitap', 'Book'), L('Kalem', 'Pen')]
    const T = 'List<String>'
    const start = [
        { c: `${T} cart = new ArrayList<>();`, say: L('new bellekte boş bir liste yaptı. cart o listeyi gösteriyor.', 'new made an empty list in memory. cart points to it.'), do: { vars: [['cart', T, 'A']], heap: { A: { t: 'ArrayList', items: [] } } } },
        { c: `cart.add("${b}");`, say: L('Oku izledi, listeye bir ürün koydu.', 'It followed the arrow and put an item in the list.'), do: { hot: 'A', heap: { A: { t: 'ArrayList', items: [b] } } } },
    ]
    const vars = (r) => [['cart', T, 'A'], ['copy', T, r]]
    const add = `copy.add("${p}");`
    const print = 'System.out.println(cart.size());'
    const nums = [{ c: 'int total = 7;', say: L('total adında bir kutu, içinde 7.', 'A box called total, with 7 in it.'), do: { vars: [['total', 'int', 7]] } }, { c: 'int n = 2;', say: L('İkinci kutu: 2.', 'A second box: 2.'), do: { vars: [['total', 'int', 7], ['n', 'int', 2]] } }]
    const avg = (v) => ({ vars: [['total', 'int', 7], ['n', 'int', 2], ['avg', 'double', v]] })
    const res = (v) => L(`Sonuç: ${v}`, `Result: ${v}`)
    const out = (v, k, say) => ({ c: 'System.out.println(avg);', say, do: { out: v, result: [k, res(v)] } })
    const str = { c: 'String s = "  Ece ";', say: L('Bellekte bir metin var. ␣ işareti boşluğu gösteriyor.', 'There’s a text in memory. ␣ marks a space.'), do: { vars: [['s', 'String', 'A']], heap: { A: { t: 'String', items: ['␣␣Ece␣'] } } } }
    const strOut = (v, k, say) => ({ c: 'System.out.println("[" + s + "]");', say, do: { hot: null, out: v, result: [k, res(v)] } })
    const pq = (r) => [['p', 'int[]', 'A'], ['q', 'int[]', r]]
    const arr = { c: 'int[] p = {30, 10, 20};', say: L('Üç fiyatlık bir dizi. p onu gösteriyor.', 'An array of three prices. p points to it.'), do: { vars: [['p', 'int[]', 'A']], heap: { A: { t: 'int[3]', items: [30, 10, 20] } } } }
    const arrOut = (v, k, say) => ({ c: 'System.out.println(p[0]);', say, do: { hot: null, out: v, result: [k, res(v)] } })
    const sell = { c: 'static int sell(int x) { x = x - 1; return x; }', say: L('Metot yalnız tarif edildi, henüz çalışmadı.', 'The method is only defined. It hasn’t run yet.'), do: {} }
    const stock = { c: 'int stock = 3;', say: L('Rafta 3 ürün var.', 'There are 3 items on the shelf.'), do: { vars: [['stock', 'int', 3]] } }
    const stockOut = (v, k, say, n) => ({ c: 'System.out.println(stock);', say, do: { vars: [['stock', 'int', n]], out: v, result: [k, res(v)] } })
    const _l = (c, say, d = {}) => ({ c, say, do: d }), _v = (name, ...lines) => ({ name, lines })
    const _j = (file, title, ...variants) => ({ title, file, lang: 'java', stage: 'memory', init: {}, variants })
    const _o = (c, v, k, say) => _l(c, say, { hot: null, out: v, result: [k, res(v)] })
    const _st = _l('String status = "FAIL";', L('Testin sonucu bir yazı: FAIL.', 'The result of the test is a text: FAIL.'), { vars: [['status', 'String', '"FAIL"']] })
    const _pg = _l('class Page {\n  String title = "Page";\n  String name() { return "Page"; }\n}', L('Ana sınıf: bir alan, bir metot.', 'The parent class: one field, one method.'))
    const _lg = _l('class Login extends Page {\n  String title = "Login";\n  String name() { return "Login"; }\n}', L('Alt sınıf ikisini de aynı adla yeniden yazdı.', 'The child class writes both again, with the same names.'))
    const _np = _l('Page p = new Login();', L('Değişkenin türü Page, bellekteki nesne ise Login.', 'The variable’s type is Page. The object in memory is a Login.'), { vars: [['p', 'Page', 'A']], heap: { A: { t: 'Login', items: ['name() → Login', 'title: Login', 'Page.title: Page'] } }, hot: 'A' })
    const _ls = (items) => ({ A: { t: 'ArrayList', items } })
    const _l4 = _l('var tests = new ArrayList<>(\n  List.of("ok", "old", "old", "new"));', L('Dört test var. İki “old” yan yana duruyor.', 'There are four tests. The two “old” ones are side by side.'), { vars: [['tests', 'List<String>', 'A']], heap: _ls(['0: ok', '1: old', '2: old', '3: new']) })
    const _in = (n) => _l(`Integer a = ${n};\nInteger b = ${n};`, n === 100 ? L('Java −128 ile 127 arasını hazır tutar. İkisi de aynı nesneyi aldı.', 'Java keeps −128 to 127 ready-made. Both got the same object.') : L('Bu sayı hazır tutulmaz. İki ayrı nesne yapıldı.', 'This number isn’t kept ready. Two separate objects were made.'), { vars: [['a', 'Integer', 'A'], ['b', 'Integer', n === 100 ? 'A' : 'B']], heap: n === 100 ? { A: { t: 'Integer', items: [n] } } : { A: { t: 'Integer', items: [n] }, B: { t: 'Integer', items: [n] } } })
    const _mp = _l('Map<String, Integer> stock = new HashMap<>();\nstock.put("book", 5);', L('Rafta yalnız book var.', 'There’s only a book on the shelf.'), { vars: [['stock', 'Map', 'A']], heap: { A: { t: 'HashMap', items: ['book → 5'] } } })
    const _x = (file, lang, title, boxes, init, ...variants) => ({ title, file, lang, stage: 'boxes', boxes, init, variants })
    return {
        'oop-and-collections': {
            title: L('copy’ye ekledim, cart neden değişti?', 'I added to copy. Why did cart change?'), file: 'Cart.java', lang: 'java', stage: 'memory', init: {},
            variants: [
                { name: 'copy = cart', lines: [...start,
                    { c: `${T} copy = cart;`, say: L('Yeni liste yapılmadı. İkinci değişken aynı listeyi gösteriyor.', 'No new list was made. The second variable points to the same one.'), do: { hot: null, vars: vars('A') } },
                    { c: add, say: L('copy’nin okunu izledi. Vardığı yer cart’ın listesi.', 'It followed copy’s arrow. That leads to cart’s list.'), do: { hot: 'A', heap: { A: { t: 'ArrayList', items: [b, p] } } } },
                    { c: print, say: L('cart’a hiç dokunmadık ama içinde 2 ürün var.', 'We never touched cart, but it holds 2 items.'), do: { hot: null, out: '2', result: ['bad', L('Sonuç: 2', 'Result: 2')] } }] },
                { name: 'new ArrayList<>(cart)', lines: [...start,
                    { c: `${T} copy = new ArrayList<>(cart);`, say: L('new ikinci bir liste yaptı, içindekileri de kopyaladı.', 'new made a second list, and copied the items over.'), do: { hot: 'B', vars: vars('B'), heap: { A: { t: 'ArrayList', items: [b] }, B: { t: 'ArrayList', items: [b] } } } },
                    { c: add, say: L('Yalnız ikinci liste büyüdü.', 'Only the second list grew.'), do: { hot: 'B', heap: { A: { t: 'ArrayList', items: [b] }, B: { t: 'ArrayList', items: [b, p] } } } },
                    { c: print, say: L('cart olduğu gibi duruyor.', 'cart is just as it was.'), do: { hot: null, out: '1', result: ['ok', L('Sonuç: 1', 'Result: 1')] } }] },
                { name: 'List.copyOf(cart)', lines: [...start,
                    { c: `${T} copy = List.copyOf(cart);`, say: L('Yine ayrı bir liste, ama bu kilitli: değiştirilemez.', 'A separate list again, but this one is locked: it can’t change.'), do: { hot: 'B', vars: vars('B'), heap: { A: { t: 'ArrayList', items: [b] }, B: { t: L('🔒 değişmez liste', '🔒 unmodifiable list'), items: [b] } } } },
                    { c: add, say: L('Kilitli listeye ekleme yapılamaz. Program burada durdu.', 'You can’t add to a locked list. The program stopped here.'), do: { out: 'java.lang.UnsupportedOperationException', result: ['bad', L('Hata fırlattı', 'It threw an exception')] } }] },
            ],
        },
        'java-syntax': {
            title: L('7’yi 2’ye böldüm, neden 3.0?', 'I divided 7 by 2. Why 3.0?'), file: 'Average.java', lang: 'java', stage: 'memory', init: {},
            variants: [
                { name: 'total / n', lines: [...nums, { c: 'double avg = total / n;', say: L('İki int bölündü, sonuç da int: 3. Kutuya girerken 3.0 oldu.', 'Two ints were divided, so the result is an int: 3. It became 3.0 on its way into the box.'), do: avg('3.0') }, out('3.0', 'bad', L('Yarım kayboldu, hata mesajı da yok.', 'The half is gone, and there’s no error message.'))] },
                { name: '(double) total / n', lines: [...nums, { c: 'double avg = (double) total / n;', say: L('Önce total 7.0 oldu. Bölme artık ondalıklı.', 'total became 7.0 first. Now the division keeps the decimals.'), do: avg('3.5') }, out('3.5', 'ok', L('Doğru ortalama.', 'The right average.'))] },
                { name: '(double) (total / n)', lines: [...nums, { c: 'double avg = (double) (total / n);', say: L('Parantez önce çalıştı: 7 / 2 = 3. Çevirme geç kaldı.', 'The brackets ran first: 7 / 2 = 3. The cast came too late.'), do: avg('3.0') }, out('3.0', 'bad', L('Cast var ama yanlış yerde.', 'There is a cast, but in the wrong place.'))] },
            ],
        },
        'strings-and-math': {
            title: L('trim() yazdım, boşluklar neden duruyor?', 'I called trim(). Why are the spaces still there?'), file: 'Name.java', lang: 'java', stage: 'memory', init: {},
            variants: [
                { name: 's.trim();', lines: [str, { c: 's.trim();', say: L('Yeni bir metin yapıldı, ama kimse tutmadı. s eskisini gösteriyor.', 'A new text was made, but nobody kept it. s still points to the old one.'), do: { hot: 'B', heap: { A: { t: 'String', items: ['␣␣Ece␣'] }, B: { t: L('String (sahipsiz)', 'String (nobody holds it)'), items: ['Ece'] } } } }, strOut('[  Ece ]', 'bad', L('Metin hiç değişmedi.', 'The text never changed.'))] },
                { name: 's = s.trim();', lines: [str, { c: 's = s.trim();', say: L('s artık yeni metni gösteriyor.', 's points to the new text now.'), do: { hot: 'B', vars: [['s', 'String', 'B']], heap: { A: { t: L('String (sahipsiz)', 'String (nobody holds it)'), items: ['␣␣Ece␣'] }, B: { t: 'String', items: ['Ece'] } } } }, strOut('[Ece]', 'ok', L('Boşluklar gitti.', 'The spaces are gone.'))] },
            ],
        },
        'arrays': {
            title: L('q’yu sıraladım, p neden değişti?', 'I sorted q. Why did p change?'), file: 'Prices.java', lang: 'java', stage: 'memory', init: {},
            variants: [
                { name: 'q = p', lines: [arr, { c: 'int[] q = p;', say: L('Dizi kopyalanmadı. İki değişken, tek dizi.', 'The array wasn’t copied. Two variables, one array.'), do: { vars: pq('A') } }, { c: 'Arrays.sort(q);', say: L('Sıralanan, p’nin de gösterdiği dizi.', 'What got sorted is the array p points to as well.'), do: { hot: 'A', heap: { A: { t: 'int[3]', items: [10, 20, 30] } } } }, arrOut('10', 'bad', L('İlk fiyat 30’du.', 'The first price used to be 30.'))] },
                { name: 'q = p.clone()', lines: [arr, { c: 'int[] q = p.clone();', say: L('Aynı sayılarla ikinci bir dizi yapıldı.', 'A second array was made with the same numbers.'), do: { hot: 'B', vars: pq('B'), heap: { A: { t: 'int[3]', items: [30, 10, 20] }, B: { t: 'int[3]', items: [30, 10, 20] } } } }, { c: 'Arrays.sort(q);', say: L('Yalnız kopya sıralandı.', 'Only the copy was sorted.'), do: { hot: 'B', heap: { A: { t: 'int[3]', items: [30, 10, 20] }, B: { t: 'int[3]', items: [10, 20, 30] } } } }, arrOut('30', 'ok', L('p’ye dokunulmadı.', 'p wasn’t touched.'))] },
            ],
        },
        'methods-and-scanner-user-input': {
            title: L('Metot stoku azalttı, stok neden aynı?', 'The method lowered the stock. Why is it the same?'), file: 'Stock.java', lang: 'java', stage: 'memory', init: {},
            variants: [
                { name: 'sell(stock);', lines: [sell, stock, { c: 'sell(stock);', say: L('Metoda 3’ün kopyası gitti. x 2 oldu, dönen değeri kimse almadı.', 'The method got a copy of the 3. x became 2, and nobody took what it returned.'), do: { vars: [['stock', 'int', 3], ['x', L('int (metodun içinde)', 'int (inside the method)'), 2]] } }, stockOut('3', 'bad', L('Asıl kutuya hiç dokunulmadı. x de metotla birlikte yok oldu.', 'The real box was never touched. And x went away with the method.'), 3)] },
                { name: 'stock = sell(stock);', lines: [sell, stock, { c: 'stock = sell(stock);', say: L('Dönen 2, stock kutusuna yazıldı.', 'The 2 that came back was written into the stock box.'), do: { vars: [['stock', 'int', 2]] } }, stockOut('2', 'ok', L('Stok gerçekten azaldı.', 'The stock really went down.'), 2)] },
            ],
        },
        'control-flow': _j('Report.java', L('Test kaldı, üç işlem birden yapıldı', 'One failed test, three actions'),
            _v(L('break yok', 'No break'), _st, _l('switch (status) {\n  case "FAIL": out.print("bug ");', L('FAIL eşleşti, bug yazıldı. Ama burada dur diyen yok.', 'FAIL matched, so it printed bug. But nothing tells it to stop here.'), { out: 'bug' }), _o('  case "SKIP": out.print("note ");\n  default:     out.print("ok ");\n}', 'bug note ok', 'bad', L('Altındaki satırlara düştü ve onları da çalıştırdı. Artık case’lere bakmıyor.', 'It fell through to the lines below and ran them too. It doesn’t check the cases any more.'))),
            _v('break', _st, _o('switch (status) {\n  case "FAIL": out.print("bug "); break;\n  case "SKIP": out.print("note "); break;\n  default:     out.print("ok ");\n}', 'bug', 'ok', L('break, switch’ten çıkardı.', 'break took it out of the switch.'))),
            _v('case ->', _st, _o('out.print(switch (status) {\n  case "FAIL" -> "bug";\n  case "SKIP" -> "note";\n  default     -> "ok";\n});', 'bug', 'ok', L('Ok işaretli yazımda alta düşmek yok, break de gerekmez (Java 14 ve üstü).', 'With the arrow there’s no falling through, and no need for break (Java 14 and later).')))),
        'advanced-oop': _j('Pages.java', L('Aynı nesne, iki farklı cevap', 'One object, two different answers'),
            _v('p.name()', _pg, _lg, _np, _o('System.out.println(p.name());', 'Login', 'ok', L('Metotta nesneye bakılır. Nesne Login, onun metodu çalıştı.', 'For a method, Java looks at the object. It’s a Login, so that one ran.'))),
            _v('p.title', _pg, _lg, _np, _o('System.out.println(p.title);', 'Page', 'bad', L('Alanda değişkenin türüne bakılır. Tür Page, ana sınıfın yazısı geldi.', 'For a field, Java looks at the variable’s type. It’s Page, so you got the parent’s text.')))),
        'file-handling-iterator-generics-and-threads': _j('Cleanup.java', L('Eski testleri listeden çıkar', 'Remove the old tests from the list'),
            _v('for-each + remove', _l4, _l('for (String t : tests)\n  if (t.equals("old")) tests.remove(t);', L('Gezerken listeyi değiştirdi. Döngü bunu fark etti ve programı durdurdu.', 'It changed the list while walking through it. The loop noticed, and stopped the program.'), { hot: 'A', heap: _ls(['0: ok', '1: old', '2: new']), out: 'ConcurrentModificationException', result: ['bad', L('Hata fırlattı', 'It threw an exception')] })),
            _v('for (int i…)', _l4, _l('for (int i = 0; i < tests.size(); i++)\n  if (tests.get(i).equals("old")) tests.remove(i);', L('1 silindi, ikinci old onun yerine kaydı. i ise 2’ye geçti ve onu atladı.', 'Item 1 was removed, and the second old moved into its place. But i went on to 2, and skipped it.'), { hot: 'A', heap: _ls(['0: ok', '1: old', '2: new']) }), _o('System.out.println(tests);', '[ok, old, new]', 'bad', L('Hata yok, uyarı yok, bir eski test kaldı.', 'No error, no warning, and one old test is still there.'))),
            _v('removeIf', _l4, _l('tests.removeIf(t -> t.equals("old"));', L('Gezme ve silme işini listenin kendisi yaptı.', 'The list did the walking and the removing itself.'), { hot: 'A', heap: _ls(['0: ok', '1: new']) }), _o('System.out.println(tests);', '[ok, new]', 'ok', L('İkisi de gitti.', 'Both are gone.')))),
        'common-java-qa-errors': _j('Ids.java', L('100 eşit, 1000 eşit değil', '100 is equal, 1000 isn’t'),
            _v('100 == 100', _in(100), _o('System.out.println(a == b);', 'true', 'ok', L('== aynı nesne mi diye sorar. Şansa aynıydı, test yeşil.', '== asks if it’s the same object. By luck it was, so the test is green.'))),
            _v('1000 == 1000', _in(1000), _o('System.out.println(a == b);', 'false', 'bad', L('Değerler aynı, nesneler ayrı. Küçük id ile geçen test büyük id ile kalır.', 'The values are the same, the objects aren’t. A test that passes with a small id fails with a big one.'))),
            _v('equals', _in(1000), _o('System.out.println(a.equals(b));', 'true', 'ok', L('equals değere bakar. Sayı kaç olursa olsun doğru.', 'equals looks at the value. It’s right for any number.')))),
        'real-world': _j('Stock.java', L('null yazmadım, NullPointerException geldi', 'I never wrote null, and got a NullPointerException'),
            _v('get', _mp, _l('int pens = stock.get("pen");', L('pen yok, get null döndürdü. null bir int kutusuna sığmaz.', 'There’s no pen, so get returned null. And null doesn’t fit in an int.'), { hot: 'A', out: 'NullPointerException: … "Integer.intValue()"\nbecause the return value of "Map.get" is null', result: ['bad', 'NullPointerException'] })),
            _v('getOrDefault', _mp, _l('int pens = stock.getOrDefault("pen", 0);', L('Bulamayınca verdiğin 0 geldi.', 'It didn’t find it, so you got the 0 you gave it.'), { hot: 'A', vars: [['stock', 'Map', 'A'], ['pens', 'int', 0]] }), _o('System.out.println(pens);', '0', 'ok', L('Rafta kalem yok, program çalışıyor.', 'There are no pens, and the program still works.')))),
        'junit5-and-testng': _x('OrderTest.java', 'java', L('Üç hata var, rapor birini gösteriyor', 'There are three bugs, and the report shows one'), [['c', L('Kontroller', 'Checks')], ['r', L('Rapor', 'Report')]], {},
            _v('assertEquals × 3', _l('assertEquals("Ece", o.name());', L('İlk kontrol kaldı ve test bu satırda bitti.', 'The first check failed, and the test ended on this line.'), { hot: 'c', in: { c: [['name ✘', 'bad']] } }), _l('assertEquals(90, o.total());\nassertEquals("paid", o.status());', L('Bu ikisi hiç çalışmadı. Adı düzeltince sıradaki hatayla karşılaşacaksın.', 'These two never ran. Fix the name, and you’ll meet the next one.'), { hot: 'r', in: { c: [['name ✘', 'bad'], ['total', 'off'], ['status', 'off']], r: ['name'] }, result: ['bad', L('Raporda 1 hata', '1 bug in the report')] })),
            _v('assertAll', _l('assertAll(\n  () -> assertEquals("Ece", o.name()),\n  () -> assertEquals(90, o.total()),\n  () -> assertEquals("paid", o.status()));', L('Üçü de çalıştı, kalanlar birlikte yazıldı.', 'All three ran, and the failures were listed together.'), { hot: 'r', in: { c: [['name ✘', 'bad'], ['total ✘', 'bad'], ['status ✘', 'bad']], r: ['name', 'total', 'status'] }, result: ['ok', L('Raporda 3 hata', '3 bugs in the report')] }))),
        'cucumber': _x('cart.feature', 'gherkin', L('Cümle yazıldı, adım bulunamadı', 'The sentence is there, and the step wasn’t found'), [['s', L('Adım', 'Step')], ['j', L('Java metodu', 'Java method')], ['r', L('Sonuç', 'Result')]], { in: { j: ['I add {int} books'] } },
            ...[['3 books', 'When I add 3 books', 'I add 3 books', 'ok', L('{int} yerine 3 geldi, metot 3 ile çalıştı.', '3 went in for {int}, and the method ran with 3.'), 'add(3)'], ['three books', 'When I add three books', 'I add three books', 'bad', L('{int} yalnız rakam kabul eder. Cümle hiçbir metoda uymadı.', '{int} only takes digits. The sentence matched no method.'), 'Undefined step']].map(([n, c, s, k, say, r]) => _v(n, _l('Given my cart is empty', L('İlk adımın metodu bulundu.', 'It found the method for the first step.'), { hot: 's' }), _l(c, say, { hot: 'r', in: { s: [s], j: [['I add {int} books', k === 'ok' ? 'ok' : 'off']], r: [[r, k]] }, result: [k, r] })))),
        'selenium-webdriver': _x('DeleteTest.java', 'java', L('Sildikten sonra eski listeye baktım', 'I looked at the old list after the delete'), [['l', L('Java’daki liste', 'The list in Java')], ['p', L('Sayfa', 'Page')]], { in: { p: ['A', 'B', 'C'] } },
            ...[[L('eski liste', 'the old list'), 'assertEquals(2, rows.size());', ['A', 'B', ['C', 'bad']], ['bad', 'expected: <2> but was: <3>'], L('Liste, alındığı andaki fotoğraftır. Sayfa değişince kendini yenilemez.', 'The list is a photo of the moment you took it. It doesn’t update when the page does.')], [L('yeniden bul', 'find again'), 'rows = driver.findElements(By.cssSelector(".row"));\nassertEquals(2, rows.size());', [['A', 'ok'], ['B', 'ok']], ['ok', '2'], L('Sayfaya yeniden sorduk.', 'We asked the page again.')]].map(([n, c, l, r, say]) => _v(n, _l('var rows = driver.findElements(By.cssSelector(".row"));', L('Üç satır bulundu.', 'It found three rows.'), { hot: 'l', in: { l: ['A', 'B', 'C'], p: ['A', 'B', 'C'] } }), _l('deleteLastRow();', L('Sayfada C silindi.', 'C is gone from the page.'), { hot: 'p', in: { l: ['A', 'B', 'C'], p: ['A', 'B'] } }), _l(c, say, { hot: 'l', in: { l, p: ['A', 'B'] }, result: r })))),
        'playwright-java': _x('SaveTest.java', 'java', L('Yazı bir saniye sonra geldi', 'The text came one second later'), [['p', L('Sayfa', 'Page')], ['t', L('Test', 'Test')]], {},
            ...[['assertEquals', 'assertEquals("Saved", page.locator("#msg").textContent());', [['"Saving…"', 'bad']], ['bad', 'expected: <Saved> but was: <Saving…>'], L('JUnit bir kez bakar. O anda “Saving…” yazıyordu.', 'JUnit looks once. At that moment, it said “Saving…”.')], ['assertThat(locator)', 'assertThat(page.locator("#msg")).hasText("Saved");', [['"Saved"', 'ok']], ['ok', L('✓ 1 sn bekledi', '✓ It waited 1 s')], L('Playwright’ın kontrolü 5 saniyeye kadar yeniden bakar.', 'Playwright’s check keeps looking, for up to 5 seconds.')]].map(([n, c, t, r, say]) => _v(n, _l('page.getByText("Save").click();', L('Kayıt başladı, 1 saniye sürecek.', 'It started saving. It’ll take 1 second.'), { hot: 'p', in: { p: ['Saving…'] } }), _l(c, say, { hot: 't', in: { p: [r[0] === 'ok' ? ['Saved', 'ok'] : 'Saving…'], t }, result: r })))),
    }
}
