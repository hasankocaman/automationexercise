// ─── Dalga 20 (3/3) film sabitleri (video-scene — TR + EN section ağaçlarında aynı sabit) ───
// Bu sayfa (algorithmsData -> /advanced-algorithms) TopicPage mimarisini kullanmaz,
// özel bir section/blocks yapısı vardır (video-rollout-plan.md §1 özel sayfa kalıbı).

const algoIntroDecisionFilm = {
    type: 'video-scene',
    id: 'adv-algo-intro-decision-film',
    title: { tr: '🎬 "Checkout\'u Test Et" Neden Yetersiz Bir Talimat?', en: '🎬 Why "Test Checkout" Is Not Enough of an Instruction' },
    xpReward: 12,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'vague',   emoji: '❓', label: { tr: '"Checkout\'u Test Et" (belirsiz)', en: '"Test Checkout" (vague)' }, color: '#ef4444' },
        { id: 'tester1', emoji: '🧍', label: { tr: 'Tester A: Sadece Happy Path', en: 'Tester A: Happy Path Only' }, color: '#f59e0b' },
        { id: 'tester2', emoji: '🧍', label: { tr: 'Tester B: Farklı Edge Case', en: 'Tester B: Different Edge Case' }, color: '#0ea5e9' },
        { id: 'algo',    emoji: '📋', label: { tr: 'Algoritmik Adımlar (net)', en: 'Algorithmic Steps (explicit)' }, color: '#22c55e' },
        { id: 'same',    emoji: '✅', label: { tr: 'İki Kişi, Aynı Sonuç',    en: 'Two People, Same Result' },  color: '#a855f7' },
    ],
    scenes: [
        { caption: { tr: '"Checkout\'u test et" talimatı verilir — kulağa net gelir ama DEĞİLDİR.', en: 'The instruction "test checkout" is given — it sounds clear but ISN\'T.' }, positions: { vague: { x: 50, y: 30, scale: 1.1, pulse: true } } },
        { caption: { tr: 'Tester A bunu okur ve sadece mutlu yolu test eder: geçerli kart, stokta ürün, indirim yok.', en: 'Tester A reads this and only tests the happy path: valid card, item in stock, no discount.' }, code: { tr: `test: geçerli kart + stok var + indirim yok`, en: `test: valid card + in stock + no discount` }, positions: { vague: { x: 44, y: 30, scale: 1.0 }, tester1: { x: 72, y: 18, scale: 1.15, pulse: true } }, beams: [{ from: 'vague', to: 'tester1', color: '#f59e0b' }] },
        { caption: { tr: 'Tester B ise AYNI talimatı okur ama süresi dolmuş kupon senaryosunu test eder — TAMAMEN farklı bir yorumlama.', en: 'Tester B reads the SAME instruction but tests an expired-coupon scenario — a COMPLETELY different interpretation.' }, code: { tr: `test: süresi dolmuş kupon + son stok`, en: `test: expired coupon + last stock item` }, positions: { tester1: { x: 60, y: 18, opacity: 0.5, scale: 0.9 }, tester2: { x: 30, y: 50, scale: 1.15, pulse: true } }, beams: [{ from: 'tester1', to: 'tester2', color: '#0ea5e9' }] },
        { caption: { tr: 'Algoritmik düşünme burada devreye girer: "giriş yapmamış kullanıcı, süresi dolmuş kuponu olan ürünle ödeme denemeli; sistem 400 hatası döndürmeli" gibi NET, sıralı adımlar yazılır.', en: 'Algorithmic thinking kicks in here: EXPLICIT, ordered steps get written like "a logged-out user with an expired coupon attempts payment; the system should return a 400 error".' }, code: { tr: `1) logout 2) expiredCoupon 3) pay() 4) assert 400`, en: `1) logout 2) expiredCoupon 3) pay() 4) assert 400` }, positions: { tester2: { x: 36, y: 50, opacity: 0.6, scale: 0.9 }, algo: { x: 64, y: 55, scale: 1.2, pulse: true } }, beams: [{ from: 'tester2', to: 'algo', color: '#22c55e' }] },
        { caption: { tr: 'Final — NET adımlarla, iki farklı tester AYNI testi çalıştırıp AYNI sonucu üretir. Algoritmik düşünme, "tarif yoksa aynı test iki farklı sonuç üretir" riskini ortadan kaldırır.', en: 'Final — with EXPLICIT steps, two different testers run the SAME test and get the SAME result. Algorithmic thinking eliminates the risk that "without a recipe, the same test produces two different outcomes".' }, positions: { algo: { x: 40, y: 55, scale: 1.0, opacity: 0.6 }, same: { x: 66, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'algo', to: 'same', color: '#a855f7' }] },
    ],
}

const algoSortingTriageFilm = {
    type: 'video-scene',
    id: 'adv-algo-sorting-triage-film',
    title: { tr: '🎬 Beş Bug, Tek Soru: Hangisi Önce?', en: '🎬 Five Bugs, One Question: Which Goes First?' },
    xpReward: 12,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'unsorted', emoji: '📥', label: { tr: '5 Bug, Sırasız',        en: '5 Bugs, Unsorted' },      color: '#64748b' },
        { id: 'criteria', emoji: '📏', label: { tr: 'Kriter: Impact+Sıklık', en: 'Criteria: Impact+Frequency' }, color: '#0ea5e9' },
        { id: 'payment',  emoji: '🔴', label: { tr: 'Ödeme 500 -> Skor 99',  en: 'Payment 500 -> Score 99' }, color: '#ef4444' },
        { id: 'badge',    emoji: '⚪', label: { tr: 'Yanlış Rozet -> Skor 18', en: 'Wrong Badge -> Score 18' }, color: '#94a3b8' },
        { id: 'sorted',   emoji: '✅', label: { tr: 'Savunulabilir Sıra',    en: 'Defensible Order' },       color: '#22c55e' },
    ],
    scenes: [
        { caption: { tr: 'Release öncesi 5 açık bug vardır — hepsi "önemli" görünür, hiçbiri sıralı değildir.', en: 'Before release there are 5 open bugs — all look "important", none are ordered.' }, positions: { unsorted: { x: 50, y: 30, scale: 1.1, pulse: true } } },
        { caption: { tr: '"Kim önce yazdı" veya "kim daha yüksek sesle bağırdı" değil, ÖNCEDEN TANIMLI bir kriter kullanılır: kullanıcı ne kaybeder, ne sıklıkla olur, alternatif var mı?', en: 'Not "who wrote it first" or "who shouted loudest" — a PRE-DEFINED criterion is used: what does the user lose, how often does it happen, is there a workaround?' }, code: { tr: `comparator: impact + frequency + workaround`, en: `comparator: impact + frequency + workaround` }, positions: { unsorted: { x: 44, y: 30, scale: 1.0 }, criteria: { x: 72, y: 20, scale: 1.15, pulse: true } }, beams: [{ from: 'unsorted', to: 'criteria', color: '#0ea5e9' }] },
        { caption: { tr: '"Ödeme 500 hatası veriyor, workaround yok" — bu kritere göre en yüksek skoru alır: 99.', en: '"Payment returns a 500, no workaround" — this scores highest by the criteria: 99.' }, code: { tr: `payment500.score = 99 // revenue blocker`, en: `payment500.score = 99 // revenue blocker` }, positions: { criteria: { x: 60, y: 20, opacity: 0.5, scale: 0.9 }, payment: { x: 30, y: 50, scale: 1.2, pulse: true } }, beams: [{ from: 'criteria', to: 'payment', color: '#ef4444' }] },
        { caption: { tr: '"Rozet rengi yanlış, cosmetic, workaround var" — aynı kritere göre en düşük skoru alır: 18.', en: '"Wrong badge color, cosmetic, has a workaround" — by the same criteria, it scores lowest: 18.' }, code: { tr: `badgeColor.score = 18 // cosmetic`, en: `badgeColor.score = 18 // cosmetic` }, positions: { payment: { x: 36, y: 50, opacity: 0.6, scale: 0.9 }, badge: { x: 64, y: 55, scale: 1.15, pulse: true } }, beams: [{ from: 'payment', to: 'badge', color: '#94a3b8' }] },
        { caption: { tr: 'Final — AYNI kriterle sıralanan 5 bug, stand-up\'ta SAVUNULABİLİR bir liste haline gelir. "Hepsi kritik" demek, hiçbirinin gerçekten ilk sırada bitmemesi demektir.', en: 'Final — 5 bugs sorted by the SAME criteria become a DEFENSIBLE list in stand-up. Saying "everything is critical" means nothing actually finishes first.' }, positions: { badge: { x: 40, y: 55, scale: 1.0, opacity: 0.6 }, sorted: { x: 66, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'badge', to: 'sorted', color: '#22c55e' }] },
    ],
}

const algoBinarySearchFilm = {
    type: 'video-scene',
    id: 'adv-algo-binary-search-film',
    title: { tr: '🎬 50 Commit\'te 6 Adımda: Binary Search ile Flaky Test Avı', en: '🎬 6 Steps Through 50 Commits: Hunting a Flaky Test with Binary Search' },
    xpReward: 13,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'range',   emoji: '📊', label: { tr: '50 Commit\'lik Aralık',  en: 'A Range of 50 Commits' },   color: '#0ea5e9' },
        { id: 'mid',     emoji: '🎯', label: { tr: 'Ortadaki Commit\'i Test Et', en: 'Test the Middle Commit' }, color: '#f97316' },
        { id: 'half',    emoji: '✂️', label: { tr: 'Yarısı Elenir',          en: 'Half Gets Eliminated' },   color: '#a855f7' },
        { id: 'narrow',  emoji: '🔍', label: { tr: 'Aralık Daralıyor',       en: 'Range Narrowing' },        color: '#22c55e' },
        { id: 'found',   emoji: '🎯', label: { tr: 'Kırılma Noktası Bulundu', en: 'Breaking Point Found' },  color: '#ef4444' },
    ],
    scenes: [
        { caption: { tr: 'Bir test 3 hafta önce bir yerde kırılmaya başladı — 50 commit\'lik bir aralıkta arama yapılacak.', en: 'A test started breaking somewhere 3 weeks ago — the search spans a range of 50 commits.' }, positions: { range: { x: 16, y: 40, scale: 1.1, pulse: true } } },
        { caption: { tr: 'Sırayla 50 build koşturmak yerine, TAM ORTADAKİ commit test edilir — 25. commit.', en: 'Instead of running all 50 builds sequentially, the MIDDLE commit gets tested — commit #25.' }, code: { tr: `test(commit_25) -> geçti mi, kaldı mı?`, en: `test(commit_25) -> passed or failed?` }, positions: { range: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, mid: { x: 40, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'range', to: 'mid', color: '#f97316' }] },
        { caption: { tr: 'Commit 25 GEÇERSE, sorun ondan SONRA bir yerde — 1-25 arası TAMAMEN elenir, tek adımda 25 commit atlanır.', en: 'If commit 25 PASSES, the issue is somewhere AFTER it — commits 1-25 are ENTIRELY eliminated, 25 commits skipped in one step.' }, code: { tr: `commit_25: PASS -> 1..25 elendi`, en: `commit_25: PASS -> 1..25 eliminated` }, positions: { mid: { x: 26, y: 40, opacity: 0.6, scale: 0.9 }, half: { x: 52, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'mid', to: 'half', color: '#a855f7' }] },
        { caption: { tr: 'Bu işlem tekrarlanır: 26-50 aralığının ortası (38.) test edilir, sonra onun yarısı — aralık HER adımda yarıya iner.', en: 'This repeats: the middle of the 26-50 range (#38) gets tested, then its half — the range HALVES every step.' }, code: { tr: `test(commit_38) -> aralık: 12 -> 6 -> 3 -> 1`, en: `test(commit_38) -> range: 12 -> 6 -> 3 -> 1` }, positions: { half: { x: 30, y: 40, opacity: 0.6, scale: 0.9 }, narrow: { x: 58, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'half', to: 'narrow', color: '#22c55e' }] },
        { caption: { tr: 'Final — 50 commit\'lik aralık, YAKLAŞIK 6 adımda TEK bir commit\'e daralır. 50 ayrı build koşturmak yerine 6 test — ciddi zaman ve kaynak tasarrufu.', en: 'Final — a range of 50 commits narrows to a SINGLE commit in ABOUT 6 steps. 6 tests instead of running 50 separate builds — serious time and resource savings.' }, positions: { narrow: { x: 34, y: 40, opacity: 0.6, scale: 0.9 }, found: { x: 62, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'narrow', to: 'found', color: '#ef4444' }] },
    ],
}

const algoGraphTraversalFilm = {
    type: 'video-scene',
    id: 'adv-algo-graph-traversal-film',
    title: { tr: '🎬 Checkout Haritasında Kaybolmamak: BFS ile Tüm Yolları Gezmek', en: '🎬 Not Getting Lost in the Checkout Map: Visiting Every Path with BFS' },
    xpReward: 13,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'home',    emoji: '🏠', label: { tr: 'Home (Başlangıç)',     en: 'Home (Start)' },        color: '#0ea5e9' },
        { id: 'cart',    emoji: '🛒', label: { tr: 'Cart (doğrudan yol)',  en: 'Cart (direct path)' },  color: '#22c55e' },
        { id: 'login',   emoji: '🔑', label: { tr: 'Login (alternatif yol)', en: 'Login (alternate path)' }, color: '#f59e0b' },
        { id: 'payment', emoji: '💳', label: { tr: 'Payment',              en: 'Payment' },             color: '#a855f7' },
        { id: 'missed',  emoji: '👻', label: { tr: 'Test Edilmeyen Kenar', en: 'Untested Edge' },       color: '#ef4444' },
    ],
    scenes: [
        { caption: { tr: 'Bir metro haritası gibi: Home\'dan başlayarak hangi sayfalara hangi kapıdan gidilebileceği bilinmelidir.', en: 'Like a metro map: starting from Home, it must be known which pages are reachable through which door.' }, positions: { home: { x: 16, y: 40, scale: 1.1, pulse: true } } },
        { caption: { tr: 'BFS (genişlik öncelikli), Home\'dan DOĞRUDAN ulaşılabilen tüm komşuları önce ziyaret eder: Cart.', en: 'BFS (breadth-first) first visits all neighbors DIRECTLY reachable from Home: Cart.' }, code: { tr: `queue: [Home] -> visit(Cart)`, en: `queue: [Home] -> visit(Cart)` }, positions: { home: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, cart: { x: 42, y: 30, scale: 1.15, pulse: true } }, beams: [{ from: 'home', to: 'cart', color: '#22c55e' }] },
        { caption: { tr: 'Ama Cart\'a AYRICA Login üzerinden de gidilebilir — bu ALTERNATİF yol, sadece happy path\'te hiç görünmez.', en: 'But Cart can ALSO be reached via Login — this ALTERNATE path never shows up if you only test the happy path.' }, code: { tr: `visit(Login) -> Login.next = Cart`, en: `visit(Login) -> Login.next = Cart` }, positions: { cart: { x: 30, y: 30, opacity: 0.6, scale: 0.9 }, login: { x: 58, y: 55, scale: 1.2, pulse: true } }, beams: [{ from: 'cart', to: 'login', color: '#f59e0b' }] },
        { caption: { tr: 'BFS, Payment\'a ulaşana kadar HER olası kenarı gezer — oturumu kapanmış bir kullanıcının Cart davranışı da haritaya girer.', en: 'BFS visits EVERY possible edge until it reaches Payment — a logged-out user\'s Cart behavior also enters the map.' }, code: { tr: `visited: [Home, Cart, Login, Payment]`, en: `visited: [Home, Cart, Login, Payment]` }, positions: { login: { x: 46, y: 55, opacity: 0.6, scale: 0.9 }, payment: { x: 74, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'login', to: 'payment', color: '#a855f7' }] },
        { caption: { tr: 'Final (kontrast) — BFS/DFS çalıştırılmadan sadece happy path test edilseydi, "Login -> Cart" gibi bir kenar HİÇ görülmezdi. Production incident\'lerinin çoğu tam olarak bu görülmeyen kenarlarda çıkar.', en: 'Final (the contrast) — without running BFS/DFS, testing only the happy path would NEVER see an edge like "Login -> Cart". Most production incidents happen exactly on these unseen edges.' }, positions: { payment: { x: 50, y: 40, scale: 1.0, opacity: 0.6 }, missed: { x: 76, y: 25, scale: 1.25, pulse: true } }, beams: [{ from: 'payment', to: 'missed', color: '#ef4444' }] },
    ],
}

const algoStateMachineFilm = {
    type: 'video-scene',
    id: 'adv-algo-state-machine-film',
    title: { tr: '🎬 "Görünür" ≠ "Tıklanabilir": Bir Butonun Gizli Durumları', en: '🎬 "Visible" ≠ "Clickable": A Button\'s Hidden States' },
    xpReward: 12,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'disabled', emoji: '⚪', label: { tr: 'disabled',   en: 'disabled' },   color: '#64748b' },
        { id: 'ready',    emoji: '🟢', label: { tr: 'ready',     en: 'ready' },      color: '#22c55e' },
        { id: 'loading',  emoji: '🟡', label: { tr: 'loading',   en: 'loading' },    color: '#f59e0b' },
        { id: 'submitted', emoji: '✅', label: { tr: 'submitted', en: 'submitted' },  color: '#a855f7' },
        { id: 'flaky',    emoji: '💥', label: { tr: 'Erken Tıklama = Flaky',  en: 'Early Click = Flaky' }, color: '#ef4444' },
    ],
    scenes: [
        { caption: { tr: 'Bir login butonu görünür hale gelir — test kodu wait.until(visible) ile bunu bekler.', en: 'A login button becomes visible — test code waits for it with wait.until(visible).' }, code: { tr: `wait.until(visible(loginButton))`, en: `wait.until(visible(loginButton))` }, positions: { disabled: { x: 16, y: 40, scale: 1.1, pulse: true } } },
        { caption: { tr: 'Ama "görünür" olmak "tıklanabilir" olmak DEĞİLDİR — buton hâlâ disabled durumundadır.', en: 'But "visible" does NOT mean "clickable" — the button is still in the disabled state.' }, code: { tr: `button.isVisible() == true, ama isEnabled() == false`, en: `button.isVisible() == true, but isEnabled() == false` }, positions: { disabled: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, ready: { x: 42, y: 40, scale: 1.15, pulse: true, opacity: 0.4 } } },
        { caption: { tr: 'Test hemen tıklarsa: ElementNotInteractableException fırlatır YA DA sessizce hiçbir şey olmaz — bu %30 oranında FLAKY bir test üretir.', en: 'If the test clicks immediately: it throws ElementNotInteractableException OR silently does nothing — this produces a FLAKY test ~30% of the time.' }, code: { tr: `click() -> ElementNotInteractableException`, en: `click() -> ElementNotInteractableException` }, positions: { ready: { x: 26, y: 40, opacity: 0.6, scale: 0.9 }, flaky: { x: 58, y: 25, scale: 1.2, pulse: true } }, beams: [{ from: 'ready', to: 'flaky', color: '#ef4444' }] },
        { caption: { tr: 'Doğru yaklaşım: state machine\'i modelle — disabled -> ready -> loading -> submitted sırasını BEKLE, sadece görünürlüğü değil.', en: 'The right approach: model the state machine — WAIT for the disabled -> ready -> loading -> submitted sequence, not just visibility.' }, code: { tr: `wait.until(state == "ready") -> click()`, en: `wait.until(state == "ready") -> click()` }, positions: { flaky: { x: 40, y: 25, opacity: 0.5, scale: 0.9 }, loading: { x: 66, y: 45, scale: 1.15, pulse: true } }, beams: [{ from: 'flaky', to: 'loading', color: '#f59e0b' }] },
        { caption: { tr: 'Final — buton doğru sırayla ready\'e geçtiğinde tıklanır, loading\'i bekler, submitted\'a ulaşır. Test artık rastgele sleep değil, GERÇEK state geçişini bekliyor.', en: 'Final — the button gets clicked once it properly reaches ready, waits through loading, reaches submitted. The test now waits for a REAL state transition, not a random sleep.' }, positions: { loading: { x: 42, y: 45, opacity: 0.6, scale: 0.9 }, submitted: { x: 70, y: 45, scale: 1.25, pulse: true } }, beams: [{ from: 'loading', to: 'submitted', color: '#a855f7' }] },
    ],
}

const algoComplexityFilm = {
    type: 'video-scene',
    id: 'adv-algo-complexity-film',
    title: { tr: '🎬 Lokalde 3 Saniye, CI\'da 8 Dakika: Neden?', en: '🎬 3 Seconds Locally, 8 Minutes in CI: Why?' },
    xpReward: 13,
    sceneDurationMs: 3400,
    stageHeight: 260,
    actors: [
        { id: 'local',    emoji: '💻', label: { tr: 'Lokal: 200 Kayıt',    en: 'Local: 200 Records' },   color: '#22c55e' },
        { id: 'nested',   emoji: '🔁', label: { tr: 'Nested Loop O(n²)',   en: 'Nested Loop O(n²)' },    color: '#f97316' },
        { id: 'fast',     emoji: '⚡', label: { tr: 'Lokalde Hızlı: 3sn',   en: 'Fast Locally: 3s' },     color: '#22c55e' },
        { id: 'ci',       emoji: '☁️', label: { tr: 'CI: 50.000 Kayıt',    en: 'CI: 50,000 Records' },   color: '#0ea5e9' },
        { id: 'timeout',  emoji: '💥', label: { tr: 'CI\'da Timeout: 8dk', en: 'Timeout in CI: 8min' },  color: '#ef4444' },
    ],
    scenes: [
        { caption: { tr: 'Lokal makinede test verisi küçüktür: sadece 200 kayıt.', en: 'On the local machine, test data is small: only 200 records.' }, positions: { local: { x: 16, y: 40, scale: 1.1, pulse: true } } },
        { caption: { tr: 'Kod, 100 API kaydını 100 DB kaydıyla karşılaştıran nested bir loop kullanır — bu O(n²) demektir.', en: 'The code uses a nested loop comparing 100 API records against 100 DB records — this is O(n²).' }, code: { tr: `for (api in apiRecords) { for (db in dbRecords) { compare(api, db) } }`, en: `for (api in apiRecords) { for (db in dbRecords) { compare(api, db) } }` }, positions: { local: { x: 14, y: 40, opacity: 0.6, scale: 0.9 }, nested: { x: 42, y: 40, scale: 1.15, pulse: true } }, beams: [{ from: 'local', to: 'nested', color: '#f97316' }] },
        { caption: { tr: '200 kayıtla bu 40.000 karşılaştırma demektir — modern bir makinede bu 3 saniyede biter, kimse sorun görmez.', en: 'With 200 records this means 40,000 comparisons — on a modern machine this finishes in 3 seconds, nobody notices a problem.' }, code: { tr: `200 x 200 = 40.000 karşılaştırma -> 3sn`, en: `200 x 200 = 40,000 comparisons -> 3s` }, positions: { nested: { x: 26, y: 40, opacity: 0.6, scale: 0.9 }, fast: { x: 52, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'nested', to: 'fast', color: '#22c55e' }] },
        { caption: { tr: 'Ama CI, production-benzeri 50.000 kayıtla çalışır — AYNI nested loop artık 2,5 MİLYAR karşılaştırma yapar.', en: 'But CI runs with production-like 50,000 records — the SAME nested loop now does 2.5 BILLION comparisons.' }, code: { tr: `50.000 x 50.000 = 2.5 milyar karşılaştırma`, en: `50,000 x 50,000 = 2.5 billion comparisons` }, positions: { fast: { x: 30, y: 40, opacity: 0.6, scale: 0.9 }, ci: { x: 58, y: 40, scale: 1.2, pulse: true } }, beams: [{ from: 'fast', to: 'ci', color: '#0ea5e9' }] },
        { caption: { tr: 'Final — O(n²), veri boyutuyla KARESEL büyür: 250 kat daha fazla veri, 62.500 kat daha fazla işlem demektir. Test suite CI\'da timeout\'a düşer. Çözüm: HashSet ile O(1) lookup\'a geçmek.', en: 'Final — O(n²) grows QUADRATICALLY with data size: 250x more data means 62,500x more work. The test suite times out in CI. The fix: switch to O(1) lookup with a HashSet.' }, positions: { ci: { x: 34, y: 40, opacity: 0.6, scale: 0.9 }, timeout: { x: 62, y: 40, scale: 1.25, pulse: true } }, beams: [{ from: 'ci', to: 'timeout', color: '#ef4444' }] },
    ],
}

export const algorithmsData = {
    tr: {
        hero: {
            eyebrow: "Gör, Anla, Dene",
            title: "Algoritmalar: QA Mühendisinin Görsel Problem Çözme Atölyesi",
            subtitle: "Sorting, binary search, graph traversal, state machine ve complexity kavramlarını test otomasyonu senaryolarıyla öğren.",
            intro: "Algoritma, bir işi yaparken izlediğin net tarif gibidir. QA'da bu tarif; flaky test bulmak, hata önceliklendirmek, checkout akışlarını gezmek ve test suite'i hızlandırmak için kullanılır.",
            // Bu sayfa opsiyoneldir — kullanici karari 2026-07-21
            optionalNote: {
                badge: "Opsiyonel ders",
                title: "Bu sayfa öncelikli değil — bitirmek zorunda değilsin",
                body: "İleri seviye algoritma bilmeden de Python, Java, JavaScript veya herhangi bir programlama dilini öğrenebilir, Selenium/Playwright ile test otomasyonu yazabilir ve QA mühendisi olarak çalışabilirsin. Buradaki konular (sorting, binary search, graph traversal, complexity) günlük QA işinin ön koşulu DEĞİLDİR; problem çözme refleksini güçlendiren ve mülakatlarda ise yarayan bir bonustur. Sıralı bir yol arıyorsan önce dil sayfalarından ve test framework'lerinden başla; bu sayfaya canın istediği zaman dön. Buradaki hiçbir bölüm başka bir dersi kilitlemez.",
            },
        },
        tabs: ["Başlangıç", "Sorting", "Binary Search", "Graph Traversal", "State Machine", "Complexity"],
        page: {
            navTitle: "Algoritma Haritası",
            markDone: "Tamamlandı olarak işaretle",
            done: "Tamamlandı",
            reset: "Sıfırla",
            run: "Çalıştır",
            again: "Tekrar çalıştır",
            check: "Kontrol et",
            correct: "Doğru",
            moveUp: "Yukarı",
            moveDown: "Aşağı",
            selected: "Seçildi",
            javaCompare: "Java bağlantısı",
            qaUse: "QA'da nerede kullanılır?",
            algorithmIdea: "Algoritma fikri",
            complexity: "Complexity",
            quizTitle: "Mini kontrol",
            answer: "Cevapla",
            quizHint: "Bu quiz\'i doğru cevaplayınca bölüm otomatik tamamlanır (zorunlu değil).",
            quizWrong: "Neredeyse! Bir daha düşün.",
            quizRetry: "Başka bir soru dene",
            quizTryAgain: "Tekrar dene",
            glossaryTitle: "Algoritma sözlüğü",
            visualTitle: "Görsel lab",
        },
        principles: [
            {
                label: "Input",
                text: "Test datası, hata listesi, commit aralığı veya kullanıcı akışı.",
            },
            {
                label: "Steps",
                text: "Aynı sonucu üretecek kadar net sıralı adımlar.",
            },
            {
                label: "Output",
                text: "Öncelikli bug listesi, bulunan kök neden, gezilen flow veya performans kararı.",
            },
        ],
        sections: [
            {
                id: "intro",
                shortTitle: "Başlangıç",
                film: algoIntroDecisionFilm,
                title: "1. Algoritmik düşünme: önce problemi parçalara ayır",
                difficulty: "beginner",
                accent: "violet",
                tag: "Problem solving",
                analogy: "Bir yemek tarifi gibi düşün — ama mekanizma detayı kritik: tarif 'malzemeleri karıştır ve pişir' diyemez, 'yumurtayı şekeriyle 3 dakika küp küp çırp, ardından 180°C fırında 35 dakika pişir' demek zorundadır; aksi hâlde her seferinde farklı bir kek çıkar. QA'da da 'checkout'u test et' demek bu kadar belirsizdir — 'giriş yapmamış kullanıcı, süresi dolmuş kuponu olan ürünle ödeme denemeli; sistem 400 hatası döndürmeli ve kullanıcı bilgilendirilmeli' gibi net, sıralı, edge case'leri belli adımlar olmalıdır. Peki deneyimli bir QA mühendisi adımları zaten biliyor — neden bu kadar detaylı yazmak zorunda? Çünkü yarın o olmayacak ve tarif yoksa aynı test iki kişinin elinde iki farklı sonuç üretir ya da flaky görünür.",
                definition: "Algorithm, belirli bir problemi çözmek için sonlu ve sıralı adımlardan oluşan plandır. İyi algorithm; tekrar edilebilir, gözlemlenebilir ve edge case'leri düşünülmüş plandır.",
                qaUse: "Test case tasarlarken path'leri ayırırsın, bug triage yaparken kriterlere göre sıralarsın, flaky test ararken ihtimal alanını daraltırsın.",
                javaCompare: "Java'da bir method nasıl input alıp sonuç döndürüyorsa, algorithm de aynı zihinsel modeldir. Method body'si adımların kod hali, unit test'ler de bu adımların doğrulamasıdır.",
                visualKind: "flow",
                feynman: {
                    keywords: ['parça', 'problem', 'adım', 'tarif', 'çözüm'],
                    forbiddenWords: ['recursive', 'function', 'class', 'object', 'data'],
                    modelAnswer: 'Algoritmik düşünme, büyük ve karmaşık bir problemi daha küçük, çözülebilir parçalara bölerek adım adım bir tarif oluşturmaktır.'
                },
                recall: {
                    question: 'Algoritmik düşünmede "tarif" (adım adım yaklaşım) neden önemlidir?',
                    answer: 'Çünkü bilgisayar tahmin etmez. Karmaşık bir problemi çözmek için sıralı, net ve edge case\'leri düşünülmüş adımlar tasarlamak zorundayız.'
                },
                complexity: ["Net adım", "Tekrar edilebilir sonuç", "Edge case farkındalığı"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "Algoritma, bir işi kaybolmadan yapmak için izlenen tarif gibidir. QA'da bu tarif sayesinde aynı hatayı tekrar bulabilir, aynı testi güvenle çalıştırabilir ve nerede yavaşladığını görebilirsin.",
                    },
                    {
                        type: "text",
                        content: "Algoritmik düşünme QA mühendisinin günlük kararlarını netleştirir: önce veriyi gör, sonra kuralı seç, sonra sonucu test et.",
                    },
                ],
                code: `public BugDecision classifyBug(BugReport bug) {          // Bug raporunu tek bir karar fonksiyonuna veririz
    if (bug.isBlockingPayment()) {                     // Ödeme akışı duruyorsa en yüksek risk kabul edilir
        return BugDecision.STOP_RELEASE;               // Release durdurma kararı döndürülür
    }                                                  // Kritik koşul bitti
    if (bug.hasWorkaround()) {                         // Kullanıcı için geçici çözüm var mı kontrol edilir
        return BugDecision.FIX_AFTER_RELEASE;          // Release sonrası fix edilebilir
    }                                                  // Workaround kontrolü bitti
    return BugDecision.ADD_TO_BACKLOG;                 // Geri kalanlar backlog'a eklenir
}`,
                quiz: {
                    question: "Bir QA algoritmasında output ne olabilir?",
                    options: [
                        { id: "a", text: "Sadece kod satırı sayısı" },
                        { id: "b", text: "Öncelikli bug listesi veya bulunan kök neden" },
                        { id: "c", text: "Sadece browser adı" },
                    ],
                    correct: "b",
                    explanation: "QA'da algorithm sonucu genellikle karar veya kanıttır: hangi bug önce çözülmeli, hangi commit sorunlu, hangi flow eksik gezildi gibi.",
                    retry: {
                        question: "Algoritmik düşünmenin QA'daki ilk adımı hangisidir?",
                        options: [
                            { id: 'a', text: 'Hemen kod yazmaya başlamak' },
                            { id: 'b', text: 'Problemi girdi, adımlar ve beklenen çıktı olarak parçalara ayırmak' },
                            { id: 'c', text: 'Daha hızlı bir bilgisayar istemek' },
                        ],
                        correct: 'b',
                        explanation: 'Önce problem parçalara ayrılır: elimde ne var (girdi), ne yapacağım (adımlar), neyi kanıt sayacağım (çıktı). Çözüm bundan sonra gelir.',
                    },
                },
            },
            {
                id: "sorting",
                shortTitle: "Sorting",
                film: algoSortingTriageFilm,
                title: "2. Sorting: bug'ları riske göre sırala",
                difficulty: "beginner",
                accent: "emerald",
                tag: "Priority queue",
                analogy: "Hastanede acil servis triajı gibi düşün — ama mekanizma şu: hemşire sırayı yönetirken kronometreye değil, hayati tehlike göstergelerine bakar; solunum problemi olan hasta bekletilmez, baş ağrısı olan bekletilir. Bu 'hissiyat' kararı değil, önceden tanımlı kriter listesidir. Bug triage'da da 'kimin bildirdigi' veya 'kimin daha sesli bagrdiginin' değil, 'kullanıcı ne kaybeder, alternatif var mı, ne sıklıkla olur' sorularının kriterleri belirlemesi gerekir. Neden hepsine ASAP demek yetmez? Çünkü geliştiricinin dikkati tek bir noktaya yönelebilir; hepsi 'kritik' ise hiçbiri gerçekten ilk sırada bitmez ve release riske girer.",
                definition: "Sorting, elemanları bir kurala göre yeniden düzenleme işidir. Kural sayısal olabilir, tarih olabilir, risk skoru olabilir.",
                qaUse: "Release öncesi hata listesini impact, frequency ve workaround durumuna göre sıralamak için kullanılır.",
                javaCompare: "Java'da `Collections.sort(list, comparator)` ile yaptığın şey budur. Comparator QA dünyasında `payment > auth > cosmetic` gibi iş kuralı taşır.",
                visualKind: "sort",
                feynman: {
                    keywords: ['sıralamak', 'kural', 'karşılaştırmak', 'öncelik', 'büyük'],
                    forbiddenWords: ['sort', 'collections', 'comparator', 'complexity', 'array'],
                    modelAnswer: 'Sıralama, elimizdeki elemanları belirli bir kurala (büyüklük, risk, önem derecesi vb.) göre yan yana dizip karşılaştırarak düzene sokma işidir.'
                },
                recall: {
                    question: 'QA mülakatlarında ve triage işlemlerinde sıralama (sorting) nasıl kullanılır?',
                    answer: 'Hataları (bug) risk puanı, frekans ve etki durumlarına göre karşılaştırıp en kritik olandan en hafife doğru sıralamak için kullanılır.'
                },
                complexity: ["Comparison sort: O(n log n)", "Tek tek arama: O(n)", "Yanlış kriter: doğru sıralama değil"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "Bir oyuncak kutusunu boy sırasına dizmek gibi düşün. QA'da oyuncaklar bug'lardır; en tehlikeli olanlar kutunun en üstüne gelmelidir.",
                    },
                    {
                        type: "text",
                        content: "Sorting, ekip dikkatini doğru yere taşır. QA için önceliklendirme sadece 'kim önce yazdı' değil, 'kullanıcıya en çok ne zarar verir' sorusudur.",
                    },
                ],
                lab: {
                    title: "Bug triage sıralama oyunu",
                    prompt: "Kartları en kritik bug en üstte olacak şekilde sırala.",
                    success: "Release risk sırası doğru. Bu liste artık stand-up'ta savunulabilir.",
                    hint: "Kullanıcı parasını, login'i ve veri kaybını cosmetic problemlerden önce düşün.",
                    expectedOrder: ["payment-500", "auth-lock", "data-loss", "checkout-timeout", "visual-badge"],
                    items: [
                        {
                            id: "visual-badge",
                            title: "Badge rengi yanlış",
                            meta: "Cosmetic / workaround var",
                            score: 18,
                            color: "slate",
                        },
                        {
                            id: "checkout-timeout",
                            title: "Checkout 12 sn sürüyor",
                            meta: "Performance / sepet etkileniyor",
                            score: 72,
                            color: "amber",
                        },
                        {
                            id: "payment-500",
                            title: "Ödeme 500 dönüyor",
                            meta: "Revenue blocker / workaround yok",
                            score: 99,
                            color: "red",
                        },
                        {
                            id: "data-loss",
                            title: "Adres kaydı siliniyor",
                            meta: "Data integrity / sıklık düşük",
                            score: 84,
                            color: "orange",
                        },
                        {
                            id: "auth-lock",
                            title: "Login denemesi hesabı kilitliyor",
                            meta: "Access blocker / çok kullanıcı",
                            score: 91,
                            color: "rose",
                        },
                    ],
                },
                code: `List<BugReport> bugs = loadReleaseBugs();              // Release öncesi açık bug listesini al
bugs.sort((left, right) -> {                            // İki bug'ı karşılaştıran comparator yaz
    int byRisk = right.riskScore() - left.riskScore();   // Yüksek risk en üste gelsin
    if (byRisk != 0) return byRisk;                      // Risk farklıysa sıralama tamam
    return left.createdAt().compareTo(right.createdAt()); // Risk eşitse eski bug önce gelsin
});                                                      // Sorting algoritması listeyi yeniden dizer
assert bugs.get(0).isReleaseBlocker();                   // İlk sıradaki bug release blocker olmalı`,
                quiz: {
                    question: "Bug triage için en sağlam sorting kriteri hangisidir?",
                    options: [
                        { id: "a", text: "Bug'ı kimin açtığı" },
                        { id: "b", text: "Impact + frequency + workaround varlığı" },
                        { id: "c", text: "Başlığın uzunluğu" },
                    ],
                    correct: "b",
                    explanation: "QA önceliği kullanıcı etkisi, sıklık ve alternatif çözüm olup olmadığına göre savunulur.",
                    retry: {
                        question: 'İki bug aynı etkiye sahip; biri her kullanıcıda, diğeri sadece Safari 14 kullanıcılarında görülüyor. Hangisi önce çözülmeli?',
                        options: [
                            { id: 'a', text: 'Her kullanıcıda görülen — frequency önceliğe doğrudan etki eder' },
                            { id: 'b', text: 'Safari 14 olan — daha nadir olduğu için daha zordur' },
                            { id: 'c', text: 'Önce açılan bug' },
                        ],
                        correct: 'a',
                        explanation: 'Impact eşitse frequency belirleyici olur. Önceliği "kim açtığı" veya "ne zaman açıldığı" değil, kullanıcıya toplam maliyeti belirler.',
                    },
                },
            },
            {
                id: "binary-search",
                shortTitle: "Binary Search",
                film: algoBinarySearchFilm,
                title: "3. Binary Search: flaky test'in kök nedenini hızlı bul",
                difficulty: "intermediate",
                accent: "cyan",
                tag: "Search space",
                analogy: "Sıcak-soğuk oyununda her tahminden sonra alanın yarısını elemek gibi düşün — ama bu sadece 'soğuk' veya 'sıcak' demek değil; her adımda hangi YARI'yı atabileceğinize karar vermek. Bu karar ancak arama alanının SIRALI olması durumunda doğru çalışır: odalar rastgele dağılmış olsa 'sağa bak' sana yanlış yarı attirir. QA'da da commit'ler zaman sırasında, test data değerleri artarak sıralı olmalıdır — aksi hâlde binary search yanlış tarafı eler ve arama yanlış sonuca varir. Peki son 5 commit'e bakıp bulmak yeterli değil mi? Çünkü bug 3 hafta önce girilmiş olabilir; 50 commit aralığında yaklaşık 6 adımda bulabilirken 50 ayrı build koşturmak ciddi zaman ve kaynak israfıdır.",
                definition: "Binary search, sıralı bir arama alanını her adımda ikiye bölerek hedefe ulaşma algoritmasıdır.",
                qaUse: "Regression hangi commit'te başladı, hangi test data aralığı patlıyor, hangi config değeri timeout üretir gibi durumlarda kullanılır.",
                javaCompare: "Java'daki `Collections.binarySearch` sadece sıralı listede çalışır. QA'daki karşılığı da aynı: commit'ler zaman sırasında, test dataları artan değerde olmalıdır.",
                visualKind: "binary",
                feynman: {
                    keywords: ['arama', 'ikiye', 'orta', 'sıralı', 'eleman'],
                    forbiddenWords: ['binary', 'index', 'pointer', 'search', 'recursion'],
                    modelAnswer: 'İkili arama (binary search), sıralı bir listenin ortasındaki elemana bakıp, aradığımız şeyden büyükse sol yarısını, küçükse sağ yarısını seçerek arama alanını her adımda yarı yarıya daraltma yöntemidir.'
                },
                recall: {
                    question: 'Binary search yapmak için arama yapacağımız listenin en önemli şartı nedir?',
                    answer: 'Listenin mutlaka sıralı (sorted) olması gerekir. Aksi takdirde sağa mı sola mı gideceğimizi belirleyemeyiz.'
                },
                complexity: ["Linear search: O(n)", "Binary search: O(log n)", "Ön koşul: sıralı alan"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "Bir kitapta kelime ararken her sayfaya bakmak yerine ortadan açarsın. Kelime daha ilerideyse sol yarının hepsini elersin.",
                    },
                    {
                        type: "text",
                        content: "Binary search QA'da 'her şeyi dene' paniğini azaltır. Sorunlu alan her adımda yarılanır ve ekip daha az build çalıştırarak kök nedene yaklaşır.",
                    },
                ],
                lab: {
                    title: "Regression commit avcısı",
                    prompt: "12 commit içinde checkout testini bozan commit'i yarılayarak bul.",
                    success: "Kök neden bulundu: commit C07 timeout davranışını değiştirmiş.",
                    targetIndex: 6,
                    targetLabel: "C07",
                    items: ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "C09", "C10", "C11", "C12"],
                },
                code: `int low = 0;                                            // Arama aralığının başlangıcı
int high = commits.size() - 1;                          // Arama aralığının sonu
while (low < high) {                                    // Aralık tek commit'e düşene kadar devam et
    int mid = (low + high) / 2;                         // Ortadaki commit'i seç
    boolean fails = runCheckoutTest(commits.get(mid));  // Test bu commit'te fail oluyor mu bak
    if (fails) {                                        // Fail varsa sorun bu commit veya solundadir
        high = mid;                                     // Sağ yarının tamamını ele
    } else {                                            // Pass varsa sorun daha yeni commit'lerdedir
        low = mid + 1;                                  // Sol yarının tamamını ele
    }                                                   // Bir adımda alan yarıya indi
}                                                       // Döngü bitti
Commit firstBadCommit = commits.get(low);               // İlk bozan commit bulundu`,
                quiz: {
                    question: "Binary search QA'da ne zaman güvenle kullanılır?",
                    options: [
                        { id: "a", text: "Arama alanı sıralı ve sonuç monotonic ise" },
                        { id: "b", text: "Bug raporları rastgele sıradaysa" },
                        { id: "c", text: "Hedef her adımda yer değiştiriyorsa" },
                    ],
                    correct: "a",
                    explanation: "Pass -> fail geçişi gibi sıralı ve monotonic bir davranış yoksa binary search yanlış tarafı eleyebilir.",
                    retry: {
                        question: 'Testi bozan commit\'i 100 commit arasında arıyorsun. Binary search yaklaşımı kaç denemede sonuca ulaşır?',
                        options: [
                            { id: 'a', text: 'Yaklaşık 100 — hepsini tek tek denemek gerekir' },
                            { id: 'b', text: 'Yaklaşık 7 — her adımda arama alanı yarıya iner' },
                            { id: 'c', text: 'Tek denemede' },
                        ],
                        correct: 'b',
                        explanation: 'log2(100) ≈ 7. `git bisect` tam olarak bunu yapar: her adımda kalan aralık yarıya iner, bu yüzden 100 commit 7 denemeye düşer.',
                    },
                },
            },
            {
                id: "graph",
                shortTitle: "Graph",
                film: algoGraphTraversalFilm,
                title: "4. Graph Traversal: kullanıcı akışlarını kapsa",
                difficulty: "intermediate",
                accent: "blue",
                tag: "BFS / DFS",
                analogy: "Metro haritasında istasyon istasyon gezmek gibi düşün — ama mekanizma kritik: harita olmadan hangi hattan nereye geçilebileceğini bilemezsin; bazı istasyonlara sadece aktarma istasyonundan gidilir, doğrudan hat yoktur. QA'da da checkout flow'unda 'Home -> Cart -> Payment' doğrudan gidilebilir ama 'Login -> Cart' alternatif bir yoldur; bu ikinci yolu test etmezsen oturumu kapanmış kullanıcının sepet davranışı kapsamsiz kalır. Happy path'i test ettim, bu yetmez mi? Çünkü production incident'lerinin büyük kısmi istisnai yollarda — payment retry, coupon error, session timeout — ortaya çıkar; bu kenarları coverage haritasında görmeden test tamamlanmış sayılamaz.",
                definition: "Graph, node ve edge'lerden oluşan bağlantı modelidir. Traversal ise bu bağlantıları BFS veya DFS gibi stratejilerle gezmektir.",
                qaUse: "E-commerce checkout, onboarding wizard, role-based menü ve microservice dependency akışları graph gibi modellenebilir.",
                javaCompare: "Java'da `Map<Page, List<Page>>` adjacency list yazarsın. BFS için `Queue`, DFS için `Stack` veya recursion kullanırsın.",
                visualKind: "graph",
                feynman: {
                    keywords: ['ağaç', 'akış', 'gezmek', 'derinlik', 'genişlik'],
                    forbiddenWords: ['dfs', 'bfs', 'node', 'graph', 'tree', 'queue', 'stack'],
                    modelAnswer: 'Graf veya ağaç gezme, birbirine oklarla/bağlarla bağlı noktalar (sayfalar, adımlar) arasında kaybolmadan tüm yolları adım adım tarama işidir.'
                },
                recall: {
                    question: 'Test otomasyonunda web sayfalarındaki checkout akışlarını veya linkleri gezerken DFS ve BFS nasıl kullanılır?',
                    answer: 'Derinlemesine arama (DFS) bir yolu sonuna kadar gidip test etmek için, enlemesine arama (BFS) ise önce tüm yakın sayfaları (ana menü elemanlarını) test etmek için kullanılır.'
                },
                complexity: ["BFS/DFS: O(V + E)", "V: sayfa/state sayısı", "E: geçiş sayısı"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "Bir oyun haritasında odalar ve kapılar vardır. Her odaya uğramak istiyorsan hangi kapıdan nereye gidildiğini takip etmen gerekir.",
                    },
                    {
                        type: "text",
                        content: "Graph traversal, test coverage'ı gözle görülür hale getirir. Sadece happy path değil, login failure, coupon error, payment retry gibi yan yollar da haritada görünür.",
                    },
                ],
                lab: {
                    title: "Checkout flow BFS animasyonu",
                    prompt: "BFS çalıştırıldığında kuyruk ve ziyaret edilen sayfalar nasıl değişir izle.",
                    success: "Tüm ulaşılabilir checkout flow'ları gezildi.",
                    start: "Home",
                    nodes: [
                        { id: "Home", x: 56, y: 46 },
                        { id: "Search", x: 208, y: 46 },
                        { id: "Product", x: 360, y: 46 },
                        { id: "Cart", x: 208, y: 154 },
                        { id: "Login", x: 56, y: 154 },
                        { id: "Payment", x: 360, y: 154 },
                        { id: "Success", x: 208, y: 260 },
                        { id: "Retry", x: 360, y: 260 },
                    ],
                    edges: [
                        ["Home", "Search"],
                        ["Home", "Login"],
                        ["Search", "Product"],
                        ["Product", "Cart"],
                        ["Cart", "Payment"],
                        ["Login", "Cart"],
                        ["Payment", "Success"],
                        ["Payment", "Retry"],
                        ["Retry", "Payment"],
                    ],
                    order: ["Home", "Search", "Login", "Product", "Cart", "Payment", "Success", "Retry"],
                },
                code: `Queue<Page> queue = new ArrayDeque<>();                // BFS için kuyruk oluştur
Set<Page> visited = new HashSet<>();                    // Gezilen sayfaları tekrar etmemek için sakla
queue.add(Page.HOME);                                   // Başlangıç sayfasını kuyruğa ekle
visited.add(Page.HOME);                                 // Home artık ziyaret edildi
while (!queue.isEmpty()) {                              // Kuyruk bosalana kadar devam et
    Page current = queue.remove();                      // Sıradaki sayfayı al
    assertPageLoads(current);                           // Sayfanın yüklendiğini test et
    for (Page next : graph.get(current)) {              // Bu sayfadan gidilebilen sayfaları gez
        if (visited.add(next)) {                        // Daha önce gezilmediyse işaretle
            queue.add(next);                            // Sonra test etmek için kuyruğa ekle
        }                                               // Tekrar ziyaret engellendi
    }                                                   // Komşu sayfalar bitti
}                                                       // Tüm ulaşılabilir flow'lar gezildi`,
                quiz: {
                    question: "Checkout flow'u graph olarak modellemek neyi kolaylaştırır?",
                    options: [
                        { id: "a", text: "Sadece CSS renklerini değiştirmeyi" },
                        { id: "b", text: "Hangi sayfa/state geçişlerinin test edildiğini görmeyi" },
                        { id: "c", text: "Tarayıcıyı tamamen kaldırmayı" },
                    ],
                    correct: "b",
                    explanation: "Graph modeli coverage'ı node ve edge olarak gösterir; eksik path'ler kolay fark edilir.",
                    retry: {
                        question: 'Checkout akışını graph olarak çizdin. Test coverage açısından "edge" neye karşılık gelir?',
                        options: [
                            { id: 'a', text: 'Sayfanın kendisi' },
                            { id: 'b', text: 'İki sayfa/state arasındaki geçiş — yani kullanıcının attığı adım' },
                            { id: 'c', text: 'Sayfadaki buton sayısı' },
                        ],
                        correct: 'b',
                        explanation: 'Node = state (sepet, adres, ödeme), edge = geçiş. Çoğu bug sayfanın kendisinde değil, GEÇİŞTE saklanır — bu yüzden edge coverage node coverage\'dan değerlidir.',
                    },
                },
            },
            {
                id: "state-machine",
                shortTitle: "State Machine",
                film: algoStateMachineFilm,
                title: "5. State Machine: UI testlerinde bekleme stratejisini netleştir",
                difficulty: "advanced",
                accent: "amber",
                tag: "Deterministic UI",
                analogy: "Trafik lambası gibi düşün — ama mekanizma şu: 'kırmızı -> sarı -> yeşil' sıralı ve geçişler kurala bağlıdır; 'kırmızıdan direkt yeşil'e geçmek fiziksel olarak mümkün değil. Butonda da aynı kural geçerli: 'disabled -> ready -> loading -> submitted' sırası vardır; 'disabled' iken tıklamak olur gibi görünse de ElementNotInteractableException veya sessiz no-op ile sonuçlanır. Zaten 'wait.until(visible)' yazıyorum, ne farkı var? Çünkü buton görünür olmak, tıklanabilir olmak anlamına gelmez; test 'ready' state'ini beklemeden click atarsa %30 oranında flaky olur ve bu hata sadece yavaş CI makinelerinde görünür.",
                definition: "State machine, sistemin hangi state'lerde bulunabileceğini ve hangi event ile hangi state'e geçeceğini tanımlar.",
                qaUse: "Button disabled -> loading -> enabled -> submitted akışını modelleyerek flaky click ve premature assertion problemlerini azaltır.",
                javaCompare: "Java'da enum tabanlı state machine yazarsın: `DISABLED`, `LOADING`, `READY`, `SUBMITTED`. Testte her transition için assertion koyarsın.",
                visualKind: "state",
                feynman: {
                    keywords: ['durum', 'geçiş', 'kural', 'tetikleyici', 'makine'],
                    forbiddenWords: ['state', 'machine', 'transition', 'automata', 'enum'],
                    modelAnswer: 'Durum makinesi, bir sistemin o an hangi konumda (durumda) olduğunu ve hangi eylemlerle (tetikleyicilerle) hangi yeni duruma geçebileceğini belirleyen kurallar bütünüdür.'
                },
                recall: {
                    question: 'Bir e-ticaret sepet otomasyonunda durum makinesi (state machine) neden kullanılır?',
                    answer: 'Sipariş durumlarının (Ödeme Bekliyor -> Hazırlanıyor -> Kargoda -> Teslim Edildi) geçersiz geçişler yapmasını (örn: ödenmeden kargoya verilme) engellemek ve testi bu kurallara göre koordine etmek için.'
                },
                complexity: ["State sayısı: kontrollü", "Yanlış transition: bug sinyali", "Flaky test azalır"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "Bir asansör önce kapısını kapatır, sonra hareket eder, sonra tekrar kapısını açar. Sırayı bozarsan yolculuk güvenli olmaz.",
                    },
                    {
                        type: "text",
                        content: "State machine UI otomasyonunda beklemeyi rastgele sleep olmaktan çıkarır. Test, kullanıcının göreceği state değişimlerini doğrular.",
                    },
                ],
                lab: {
                    title: "Login button state machine",
                    prompt: "Doğru event sırası ile login butonunu submitted state'ine götür.",
                    success: "State geçişleri temiz. Bu test sleep yerine state bekliyor.",
                    states: ["disabled", "ready", "loading", "submitted"],
                    events: [
                        { id: "type-email", label: "Email yaz", from: "disabled", to: "disabled" },
                        { id: "type-password", label: "Password yaz", from: "disabled", to: "ready" },
                        { id: "click-login", label: "Login'e tıkla", from: "ready", to: "loading" },
                        { id: "api-200", label: "API 200 döndü", from: "loading", to: "submitted" },
                    ],
                    traps: [
                        { id: "early-click", label: "Disabled iken tıkla", message: "ElementNotInteractableException riski" },
                        { id: "assert-too-soon", label: "Loading bitmeden assert", message: "Flaky assertion riski" },
                    ],
                },
                code: `LoginState state = LoginState.DISABLED;                // Başlangıç state'i form eksik
state = form.typeEmail("qa@learnqa.dev");               // Email yazılır ama password yoksa disabled kalabilir
state = form.typePassword("Secret123");                 // Password yazılınca buton ready olur
wait.until(buttonIsEnabled());                          // Sleep yerine state beklenir
state = form.clickLogin();                              // Click loading state'ini başlatır
wait.until(responseStatusIs(200));                      // API sonucu beklenir
state = LoginState.SUBMITTED;                           // Başarılı geçiş submitted state'idir
assertEquals(LoginState.SUBMITTED, state);              // Beklenen son state doğrulanır`,
                quiz: {
                    question: "State machine neden flaky testleri azaltır?",
                    options: [
                        { id: "a", text: "Her adımı rastgele geciktirdiği için" },
                        { id: "b", text: "Beklenen UI state'lerini ve geçişleri açıkça tanımladığı için" },
                        { id: "c", text: "Assertion kullanmayı gereksiz yaptığı için" },
                    ],
                    correct: "b",
                    explanation: "Test artık '2 saniye bekle' demez; 'button enabled olana kadar bekle' der. Bu daha deterministiktir.",
                    retry: {
                        question: 'CI\'da rastgele kırılan bir testte `Thread.sleep(2000)` var. State machine bakış açısıyla asıl sorun nedir?',
                        options: [
                            { id: 'a', text: 'Bekleme süresi kısa; 5 saniye yapılmalı' },
                            { id: 'b', text: 'Test SÜREYE bağlı; oysa beklenen STATE\'e (button enabled) bağlanmalı' },
                            { id: 'c', text: 'Sorun yok, CI makinesi yavaş' },
                        ],
                        correct: 'b',
                        explanation: 'Sabit bekleme, hızlı makinede zaman kaybı yavaş makinede flaky demektir. Doğru çözüm süreyi uzatmak değil, koşulu state\'e bağlamaktır.',
                    },
                },
            },
            {
                id: "complexity",
                shortTitle: "Complexity",
                film: algoComplexityFilm,
                title: "6. Complexity: test suite yavaşlamadan önce kök nedeni gör",
                difficulty: "advanced",
                accent: "rose",
                tag: "Big O",
                analogy: "Süpermarket kasasında tek sıra gibi düşün — ama mekanizma: 10 müşteri varken 1 kasa yeterlidir; 10.000 müşteride tek kasa çöker çünkü her yeni müşteri için bekleme süresi DOĞRUSAL artar. Nested loop da aynı: 100 API kaydına karşı 100 DB kaydını karşılaştırmak 10.000 işlem demektir, 1.000'e çıkınca 1.000.000 işleme çalışır. Peki lokal 3 saniyede geçen test neden CI'da 8 dakikaya çıkıyor? Çünkü lokal 200 kayıtla, CI production-benzeri 50.000 kayıtla çalıştırılıyor; O(n^2) bu ölçek farkında katlanarak büyür ve test suite timeout'a düşer.",
                definition: "Complexity, input büyüdükçe algoritmanın zaman veya bellek ihtiyacının nasıl büyüdüğünü anlatır.",
                qaUse: "Test data temizleme, locator arama, API response validation ve rapor parsing büyüdükçe test suite süresini kontrol etmek için kullanılır.",
                javaCompare: "Java Collections seçimi burada belirleyicidir. `HashSet.contains` ortalama O(1), `ArrayList.contains` O(n) davranır; test datası büyüyünce fark büyür.",
                visualKind: "complexity",
                feynman: {
                    keywords: ['zaman', 'büyüme', 'hız', 'hafıza', 'ölçek'],
                    forbiddenWords: ['big o', 'notation', 'complexity', 'polynomial', 'logarithmic'],
                    modelAnswer: 'Karmaşıklık, veri miktarı arttıkça yazdığımız tarifin (algoritmanın) çalışma süresinin ve harcadığı hafıza miktarının nasıl büyüdüğünü gösteren ölçüdür.'
                },
                recall: {
                    question: 'O(1), O(N) ve O(N^2) arasındaki farkı zihinsel bir analojiyle açıklayın.',
                    answer: 'O(1) sabit hızdır, veri ne kadar büyük olursa olsun tek adımda çalışır (örn: kutudan eleman alma). O(N) linear hızdır, veri kadar adım gerektirir (örn: tek tek arama). O(N^2) ise veri arttıkça adımların karesiyle artan yavaş hızdır (örn: nested loop).'
                },
                complexity: ["O(1): sabit", "O(log n): çok yavaş büyür", "O(n): input kadar", "O(n^2): hızla pahalanır"],
                blocks: [
                    {
                        type: "simple-box",
                        content: "10 kartı tek tek kontrol etmek kolaydır. Ama 10.000 kartta aynı yöntem çok uzar; daha akıllı bir düzen gerekir.",
                    },
                    {
                        type: "text",
                        content: "Complexity, QA otomasyonunda 'neden lokal test 20 saniye, CI test 12 dakika' sorusunu teknik olarak açıklar.",
                    },
                ],
                lab: {
                    title: "Test data büyüyünce ne olur?",
                    prompt: "Input sayısını değiştir ve farklı complexity eğilimlerini karşılaştır.",
                    success: "Hash tabanlı lookup, büyük test datasında nested loop'tan çok daha sağlamdır.",
                    min: 10,
                    max: 1000,
                    defaultValue: 120,
                },
                code: `Set<String> expectedIds = new HashSet<>(apiIds);       // Beklenen ID'leri HashSet'e koy
for (String dbId : databaseIds) {                         // DB'deki her ID için tek tur gez
    assertTrue(expectedIds.contains(dbId));                // HashSet contains ortalama O(1) çalışır
}                                                         // Toplam davranış yaklaşık O(n)

for (String dbId : databaseIds) {                         // İlk liste tekrar gezilir
    for (String apiId : apiIds) {                          // Her eleman için ikinci liste tekrar gezilir
        compare(dbId, apiId);                              // Nested loop O(n^2) pahalı hale gelir
    }                                                      // İkinci döngü bitti
}                                                          // Büyük datada CI süresi patlayabilir`,
                quiz: {
                    question: "1000 kayıtlık API ve DB listesini karşılaştırırken hangi yaklaşım daha sağlamdır?",
                    options: [
                        { id: "a", text: "Her DB kaydı için tüm API listesini tekrar gezmek" },
                        { id: "b", text: "API ID'lerini HashSet'e alıp contains ile kontrol etmek" },
                        { id: "c", text: "Assertion'ları tamamen kaldırmak" },
                    ],
                    correct: "b",
                    explanation: "HashSet lookup büyük veri setlerinde nested loop'a göre çok daha iyi ölçeklenir.",
                    retry: {
                        question: 'Nested loop ile yazılmış bir doğrulama 100 kayıtta 1 saniye sürüyor. Veri 10 kat artarsa (1000 kayıt) yaklaşık ne olur?',
                        options: [
                            { id: 'a', text: 'Yaklaşık 10 saniye — süre veriyle doğru orantılı artar' },
                            { id: 'b', text: 'Yaklaşık 100 saniye — O(n²) olduğu için süre karesiyle artar' },
                            { id: 'c', text: 'Yine 1 saniye' },
                        ],
                        correct: 'b',
                        explanation: 'Nested loop O(n²)\'dir: veri 10 kat artınca süre 100 kat artar. Test suite\'lerin "bir anda" yavaşlamasının en yaygın sebebi budur.',
                    },
                },
            },
        ],
        glossary: [
            { term: "Algorithm", definition: "Bir problemi çözmek için izlenen sonlu ve sıralı adımlar." },
            { term: "Sorting", definition: "Elemanları belirli bir kurala göre yeniden sıralama." },
            { term: "Binary Search", definition: "Sıralı alanı her adımda ikiye bölerek arama yapma." },
            { term: "Graph", definition: "Node ve edge'lerle bağlantıları modelleyen yapı." },
            { term: "BFS", definition: "Graph'i seviye seviye, queue kullanarak gezme stratejisi." },
            { term: "State Machine", definition: "Sistemin izin verilen state ve transition'larını tanımlama modeli." },
            { term: "Big O", definition: "Input büyüdükçe zaman veya bellek ihtiyacının nasıl arttığını anlatan notasyon." },
        ],
    },
    en: {
        hero: {
            eyebrow: "See, Understand, Try",
            title: "Algorithms: A Visual Problem-Solving Workshop for QA Engineers",
            subtitle: "Learn sorting, binary search, graph traversal, state machines, and complexity through test automation scenarios.",
            intro: "An algorithm is a clear recipe for solving a task. In QA, that recipe helps you find flaky tests, prioritize defects, cover user flows, and speed up a growing test suite.",
            // This page is optional — product decision 2026-07-21
            optionalNote: {
                badge: "Optional lesson",
                title: "This page is not a priority — you do not have to finish it",
                body: "You can learn Python, Java, JavaScript or any other programming language, write test automation with Selenium/Playwright, and work as a QA engineer without knowing advanced algorithms. The topics here (sorting, binary search, graph traversal, complexity) are NOT a prerequisite for day-to-day QA work; they are a bonus that sharpens your problem-solving reflex and helps in interviews. If you want a sequential path, start with the language pages and the test frameworks, and come back here whenever you feel like it. No section on this page locks any other lesson.",
            },
        },
        tabs: ["Start", "Sorting", "Binary Search", "Graph Traversal", "State Machine", "Complexity"],
        page: {
            navTitle: "Algorithm Map",
            markDone: "Mark as completed",
            done: "Completed",
            reset: "Reset",
            run: "Run",
            again: "Run again",
            check: "Check",
            correct: "Correct",
            moveUp: "Move up",
            moveDown: "Move down",
            selected: "Selected",
            javaCompare: "Java connection",
            qaUse: "Where QA uses it",
            algorithmIdea: "Algorithm idea",
            complexity: "Complexity",
            quizTitle: "Mini check",
            answer: "Answer",
            quizHint: "Answering this quiz correctly completes the section automatically (not mandatory).",
            quizWrong: "Almost! Think it through once more.",
            quizRetry: "Try a different question",
            quizTryAgain: "Try again",
            glossaryTitle: "Algorithm glossary",
            visualTitle: "Visual lab",
        },
        principles: [
            { label: "Input", text: "Test data, defect lists, commit ranges, or user flows." },
            { label: "Steps", text: "Ordered steps clear enough to produce the same result again." },
            { label: "Output", text: "A prioritized bug list, root cause, traversed flow, or performance decision." },
        ],
        sections: [
            {
                id: "intro",
                shortTitle: "Start",
                film: algoIntroDecisionFilm,
                title: "1. Algorithmic thinking: split the problem first",
                difficulty: "beginner",
                accent: "violet",
                tag: "Problem solving",
                analogy: "Think of a recipe — but the mechanism matters: a recipe cannot just say 'mix and bake'; it must say 'beat the egg with sugar for 3 minutes until pale, then bake at 180°C for 35 minutes', otherwise every batch comes out differently. In QA, 'test checkout' is just as vague — the step must be 'a logged-out user attempts payment with an expired coupon; the system must return 400 and inform the user'. Why is writing this level of detail mandatory even for an experienced QA engineer? Because they will not always be there; without a clear recipe the same test in two people's hands produces two different results — or looks flaky.",
                definition: "An algorithm is a finite, ordered plan for solving a specific problem. A good algorithm is repeatable, observable, and aware of edge cases.",
                qaUse: "You use it when designing test cases, ranking defects, narrowing flaky test causes, or choosing which flow to automate first.",
                javaCompare: "In Java, a method receives input and returns output. An algorithm is the same mental model: the method body is the coded form of the steps, and unit tests verify those steps.",
                visualKind: "flow",
                feynman: {
                    keywords: ['part', 'problem', 'step', 'recipe', 'solve'],
                    forbiddenWords: ['recursive', 'function', 'class', 'object', 'data'],
                    modelAnswer: 'Algorithmic thinking is breaking down a large, complex problem into smaller, solvable parts to build a step-by-step recipe.'
                },
                recall: {
                    question: 'Why is a "recipe" (step-by-step approach) important in algorithmic thinking?',
                    answer: 'Because computers do not guess. To solve a complex problem, we must design ordered, clear steps that account for edge cases.'
                },
                complexity: ["Clear steps", "Repeatable result", "Edge-case awareness"],
                blocks: [
                    { type: "simple-box", content: "An algorithm is like a recipe that keeps you from getting lost. In QA, it helps you find the same bug again, run the same test reliably, and see where the process slows down." },
                    { type: "text", content: "Algorithmic thinking makes QA decisions concrete: see the data, choose the rule, then test the result." },
                ],
                code: `public BugDecision classifyBug(BugReport bug) {          // Pass the bug report into one decision function
    if (bug.isBlockingPayment()) {                     // If payment is blocked, treat it as the highest risk
        return BugDecision.STOP_RELEASE;               // Return a stop-release decision
    }                                                  // Critical condition is finished
    if (bug.hasWorkaround()) {                         // Check whether users have a temporary workaround
        return BugDecision.FIX_AFTER_RELEASE;          // It can be fixed after release
    }                                                  // Workaround check is finished
    return BugDecision.ADD_TO_BACKLOG;                 // Everything else goes to backlog
}`,
                quiz: {
                    question: "What can be the output of a QA algorithm?",
                    options: [
                        { id: "a", text: "Only the number of code lines" },
                        { id: "b", text: "A prioritized bug list or a discovered root cause" },
                        { id: "c", text: "Only a browser name" },
                    ],
                    correct: "b",
                    explanation: "In QA, the result is often a decision or evidence: which bug is first, which commit broke the flow, or which path remains untested.",
                    retry: {
                        question: 'What is the first step of algorithmic thinking in QA?',
                        options: [
                            { id: 'a', text: 'Start writing code immediately' },
                            { id: 'b', text: 'Break the problem into input, steps and expected output' },
                            { id: 'c', text: 'Ask for a faster computer' },
                        ],
                        correct: 'b',
                        explanation: 'First split the problem: what do I have (input), what will I do (steps), what counts as proof (output). The solution comes after that.',
                    },
                },
            },
            {
                id: "sorting",
                shortTitle: "Sorting",
                film: algoSortingTriageFilm,
                title: "2. Sorting: rank bugs by release risk",
                difficulty: "beginner",
                accent: "emerald",
                tag: "Priority queue",
                analogy: "Think of emergency triage — but the mechanism is key: the nurse does not look at arrival time; they check vitals against a predefined criteria list. A breathing problem skips the queue not by intuition but by explicit rule. In bug triage, 'who reported it' or 'who is loudest in the meeting' should never be the criterion — 'what does the user lose, is there a workaround, how often does it happen' should drive priority. Why can't you just mark everything ASAP? Because developers can focus on one thing at a time; if everything is critical, nothing actually finishes first and release risk compounds silently.",
                definition: "Sorting rearranges items according to a rule. The rule may be numeric value, date, severity, or a calculated risk score.",
                qaUse: "Use sorting to rank release bugs by impact, frequency, and whether a workaround exists.",
                javaCompare: "In Java, this is `Collections.sort(list, comparator)`. The comparator carries the QA business rule, such as `payment > auth > cosmetic`.",
                visualKind: "sort",
                feynman: {
                    keywords: ['sort', 'rule', 'compare', 'priority', 'order'],
                    forbiddenWords: ['collections', 'comparator', 'complexity', 'array', 'index'],
                    modelAnswer: 'Sorting is rearranging elements side-by-side by comparing them based on a specific rule (size, risk, importance, etc.) to put them in order.'
                },
                recall: {
                    question: 'How is sorting used in QA triage and interview scenarios?',
                    answer: 'It is used to compare bugs based on risk score, frequency, and impact to order them from most critical to least critical.'
                },
                complexity: ["Comparison sort: O(n log n)", "Single scan: O(n)", "Wrong rule: wrong priority"],
                blocks: [
                    { type: "simple-box", content: "Imagine sorting toys by size. In QA the toys are bugs, and the most dangerous ones must move to the top of the box." },
                    { type: "text", content: "Sorting moves team attention to the right place. QA priority is not who reported first; it is what can hurt users most." },
                ],
                lab: {
                    title: "Bug triage sorting game",
                    prompt: "Reorder the cards so the most critical defect is at the top.",
                    success: "Release risk order is correct. This list can be defended in stand-up.",
                    hint: "Protect money, access, and data before cosmetic problems.",
                    expectedOrder: ["payment-500", "auth-lock", "data-loss", "checkout-timeout", "visual-badge"],
                    items: [
                        { id: "visual-badge", title: "Wrong badge color", meta: "Cosmetic / workaround exists", score: 18, color: "slate" },
                        { id: "checkout-timeout", title: "Checkout takes 12 seconds", meta: "Performance / cart affected", score: 72, color: "amber" },
                        { id: "payment-500", title: "Payment returns 500", meta: "Revenue blocker / no workaround", score: 99, color: "red" },
                        { id: "data-loss", title: "Address record disappears", meta: "Data integrity / low frequency", score: 84, color: "orange" },
                        { id: "auth-lock", title: "Login attempts lock accounts", meta: "Access blocker / many users", score: 91, color: "rose" },
                    ],
                },
                code: `List<BugReport> bugs = loadReleaseBugs();              // Load open bugs before release
bugs.sort((left, right) -> {                            // Write a comparator for two bugs
    int byRisk = right.riskScore() - left.riskScore();   // Higher risk should appear first
    if (byRisk != 0) return byRisk;                      // If risk differs, sorting is decided
    return left.createdAt().compareTo(right.createdAt()); // If risk ties, older bug goes first
});                                                      // The sorting algorithm reorders the list
assert bugs.get(0).isReleaseBlocker();                   // The first bug must block release`,
                quiz: {
                    question: "Which sorting criterion is strongest for bug triage?",
                    options: [
                        { id: "a", text: "Who created the bug" },
                        { id: "b", text: "Impact + frequency + workaround availability" },
                        { id: "c", text: "Length of the title" },
                    ],
                    correct: "b",
                    explanation: "QA priority is defensible when it is based on user impact, frequency, and available workaround.",
                    retry: {
                        question: 'Two bugs have the same impact; one hits every user, the other only Safari 14 users. Which is fixed first?',
                        options: [
                            { id: 'a', text: 'The one hitting every user — frequency feeds directly into priority' },
                            { id: 'b', text: 'The Safari 14 one — rarer means harder' },
                            { id: 'c', text: 'Whichever was reported first' },
                        ],
                        correct: 'a',
                        explanation: 'When impact ties, frequency decides. Priority is set by total cost to users, not by who filed it or when.',
                    },
                },
            },
            {
                id: "binary-search",
                shortTitle: "Binary Search",
                film: algoBinarySearchFilm,
                title: "3. Binary Search: find a flaky test root cause faster",
                difficulty: "intermediate",
                accent: "cyan",
                tag: "Search space",
                analogy: "It is like a hot-cold game where each guess removes half the remaining space — but the mechanism is precise: each step tells you which HALF to discard, and that decision is only valid when the space is ORDERED. If rooms were placed randomly, 'this half is colder' gives you no useful information at all. In QA, commits must be ordered by time and the pass/fail behavior must have a clear boundary — otherwise binary search discards the wrong half and sends you in the wrong direction. Why isn't it enough to check the last 5 commits? Because a regression may have been introduced 3 weeks ago; across 50 commits you can find it in roughly 6 steps instead of running 50 separate builds.",
                definition: "Binary search splits an ordered search space in half on every step until the target is found.",
                qaUse: "Use it to find the first bad commit, the failing test data boundary, or the configuration value where a timeout starts.",
                javaCompare: "Java's `Collections.binarySearch` works only on sorted lists. QA has the same rule: commits must be ordered, and the pass/fail behavior must have a clear boundary.",
                visualKind: "binary",
                feynman: {
                    keywords: ['search', 'half', 'middle', 'sorted', 'element'],
                    forbiddenWords: ['binary', 'index', 'pointer', 'recursion', 'split'],
                    modelAnswer: 'Binary search is looking at the middle element of a sorted list, then choosing the left half if it is larger or the right half if it is smaller, narrowing the search space by half at each step.'
                },
                recall: {
                    question: 'What is the absolute requirement for running a binary search on a list?',
                    answer: 'The list must be sorted. Otherwise, we cannot determine whether to look at the left half or the right half.'
                },
                complexity: ["Linear search: O(n)", "Binary search: O(log n)", "Requirement: ordered space"],
                blocks: [
                    { type: "simple-box", content: "When searching a word in a book, you do not inspect every page. You open the middle and decide which half can be ignored." },
                    { type: "text", content: "Binary search turns 'try everything' into a controlled investigation. Each run removes half of the remaining suspects." },
                ],
                lab: {
                    title: "Regression commit hunt",
                    prompt: "Find the commit that broke checkout among 12 commits by halving the range.",
                    success: "Root cause found: commit C07 changed timeout behavior.",
                    targetIndex: 6,
                    targetLabel: "C07",
                    items: ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "C09", "C10", "C11", "C12"],
                },
                code: `int low = 0;                                            // Start of the search range
int high = commits.size() - 1;                          // End of the search range
while (low < high) {                                    // Continue until one commit remains
    int mid = (low + high) / 2;                         // Pick the middle commit
    boolean fails = runCheckoutTest(commits.get(mid));  // Check whether the test fails here
    if (fails) {                                        // If it fails, the bad commit is here or earlier
        high = mid;                                     // Remove the right half
    } else {                                            // If it passes, the bad commit is newer
        low = mid + 1;                                  // Remove the left half
    }                                                   // One step halves the search space
}                                                       // Loop is finished
Commit firstBadCommit = commits.get(low);               // First bad commit is found`,
                quiz: {
                    question: "When is binary search safe for QA investigation?",
                    options: [
                        { id: "a", text: "The search space is ordered and the result has a boundary" },
                        { id: "b", text: "Bug reports are in random order" },
                        { id: "c", text: "The target moves on every step" },
                    ],
                    correct: "a",
                    explanation: "Without an ordered and monotonic pass/fail boundary, binary search can discard the wrong half.",
                    retry: {
                        question: 'You are hunting the commit that broke a test among 100 commits. Roughly how many checks does a binary search need?',
                        options: [
                            { id: 'a', text: 'About 100 — you must try each one' },
                            { id: 'b', text: 'About 7 — each step halves the search space' },
                            { id: 'c', text: 'Just one' },
                        ],
                        correct: 'b',
                        explanation: 'log2(100) ≈ 7. This is exactly what `git bisect` does: every step halves the remaining range, so 100 commits collapse to 7 checks.',
                    },
                },
            },
            {
                id: "graph",
                shortTitle: "Graph",
                film: algoGraphTraversalFilm,
                title: "4. Graph Traversal: cover user flows visually",
                difficulty: "intermediate",
                accent: "blue",
                tag: "BFS / DFS",
                analogy: "Think of a metro map — but the mechanism matters: without the map you cannot know which line connects to which station; some stations are only reachable via a transfer hub, with no direct route. In QA, 'Home -> Cart -> Payment' is a direct path, but 'Login -> Cart' is an alternate route; if you skip testing it, a returning user's cart behavior remains uncovered. Why isn't testing the happy path enough? Because most production incidents appear on the exceptional paths — payment retry, coupon error, session timeout — and without the graph model you cannot even see which edges are untested.",
                definition: "A graph is made of nodes and edges. Traversal means visiting those connections with a strategy such as BFS or DFS.",
                qaUse: "E-commerce checkout, onboarding wizards, role-based menus, and microservice dependencies can all be modeled as graphs.",
                javaCompare: "In Java, you can represent this with `Map<Page, List<Page>>`. BFS uses a `Queue`; DFS uses a `Stack` or recursion.",
                visualKind: "graph",
                feynman: {
                    keywords: ['tree', 'flow', 'visit', 'depth', 'breadth'],
                    forbiddenWords: ['dfs', 'bfs', 'node', 'graph', 'queue', 'stack', 'traversal'],
                    modelAnswer: 'Graph traversal is walking step-by-step through connected points (pages, steps) using lines or links to visit all paths without getting lost.'
                },
                recall: {
                    question: 'How are DFS and BFS used when traversing web checkout flows or links in test automation?',
                    answer: 'DFS is used to follow a single path to its very end before backtracking, while BFS is used to test all immediate neighbor pages first.'
                },
                complexity: ["BFS/DFS: O(V + E)", "V: pages/states", "E: transitions"],
                blocks: [
                    { type: "simple-box", content: "A game map has rooms and doors. If you want to visit every room, you need to track which door leads where." },
                    { type: "text", content: "Graph traversal makes test coverage visible. It shows not only the happy path but also login failure, coupon error, and payment retry branches." },
                ],
                lab: {
                    title: "Checkout flow BFS animation",
                    prompt: "Run BFS and watch the queue and visited pages change.",
                    success: "All reachable checkout flows were visited.",
                    start: "Home",
                    nodes: [
                        { id: "Home", x: 56, y: 46 },
                        { id: "Search", x: 208, y: 46 },
                        { id: "Product", x: 360, y: 46 },
                        { id: "Cart", x: 208, y: 154 },
                        { id: "Login", x: 56, y: 154 },
                        { id: "Payment", x: 360, y: 154 },
                        { id: "Success", x: 208, y: 260 },
                        { id: "Retry", x: 360, y: 260 },
                    ],
                    edges: [
                        ["Home", "Search"],
                        ["Home", "Login"],
                        ["Search", "Product"],
                        ["Product", "Cart"],
                        ["Cart", "Payment"],
                        ["Login", "Cart"],
                        ["Payment", "Success"],
                        ["Payment", "Retry"],
                        ["Retry", "Payment"],
                    ],
                    order: ["Home", "Search", "Login", "Product", "Cart", "Payment", "Success", "Retry"],
                },
                code: `Queue<Page> queue = new ArrayDeque<>();                // Create a queue for BFS
Set<Page> visited = new HashSet<>();                    // Store visited pages to avoid repeats
queue.add(Page.HOME);                                   // Add the starting page
visited.add(Page.HOME);                                 // Mark Home as visited
while (!queue.isEmpty()) {                              // Continue until the queue is empty
    Page current = queue.remove();                      // Take the next page
    assertPageLoads(current);                           // Test that the page loads
    for (Page next : graph.get(current)) {              // Visit pages reachable from here
        if (visited.add(next)) {                        // If it was not visited before
            queue.add(next);                            // Add it to the queue for later
        }                                               // Duplicate visit is prevented
    }                                                   // Neighbor pages are done
}                                                       // All reachable flows are covered`,
                quiz: {
                    question: "What does modeling checkout as a graph make easier?",
                    options: [
                        { id: "a", text: "Changing only CSS colors" },
                        { id: "b", text: "Seeing which page/state transitions are tested" },
                        { id: "c", text: "Removing the browser completely" },
                    ],
                    correct: "b",
                    explanation: "A graph shows coverage as nodes and edges, so missing paths are easier to spot.",
                    retry: {
                        question: 'You drew the checkout flow as a graph. In coverage terms, what does an "edge" represent?',
                        options: [
                            { id: 'a', text: 'The page itself' },
                            { id: 'b', text: 'A transition between two pages/states — the step the user takes' },
                            { id: 'c', text: 'The number of buttons on the page' },
                        ],
                        correct: 'b',
                        explanation: 'Node = state (cart, address, payment), edge = transition. Most bugs hide in the TRANSITION rather than the page, which is why edge coverage beats node coverage.',
                    },
                },
            },
            {
                id: "state-machine",
                shortTitle: "State Machine",
                film: algoStateMachineFilm,
                title: "5. State Machine: make UI waits deterministic",
                difficulty: "advanced",
                accent: "amber",
                tag: "Deterministic UI",
                analogy: "Think of traffic lights — but the mechanism is strict: 'red -> yellow -> green' is the legal sequence; going directly from red to green is physically impossible. The same rule applies to a login button: 'disabled -> ready -> loading -> submitted' is the required path; clicking while 'disabled' may appear to succeed but results in an ElementNotInteractableException or a silent no-op. If you are already writing 'wait.until(visible)', what difference does state make? Because visible does not mean clickable; a test that clicks before reaching 'ready' will be flaky roughly 30% of the time — and that failure only appears on slower CI machines, making it hard to reproduce.",
                definition: "A state machine defines possible states and which event can move the system from one state to another.",
                qaUse: "Model disabled -> loading -> enabled -> submitted flows to reduce flaky clicks and premature assertions.",
                javaCompare: "In Java, you often use enums such as `DISABLED`, `LOADING`, `READY`, and `SUBMITTED`. Tests assert each transition.",
                visualKind: "state",
                feynman: {
                    keywords: ['state', 'transition', 'rule', 'trigger', 'machine'],
                    forbiddenWords: ['automata', 'enum', 'switch', 'class', 'object'],
                    modelAnswer: 'A state machine is a set of rules that defines what status a system is currently in, and what triggers are allowed to move it to a new status.'
                },
                recall: {
                    question: 'Why do we use a state machine in an e-commerce cart automation test?',
                    answer: 'To prevent invalid transitions of order states (e.g., shipping a product before payment) and to model the test flow based on these state rules.'
                },
                complexity: ["Controlled states", "Invalid transition: bug signal", "Less flaky automation"],
                blocks: [
                    { type: "simple-box", content: "An elevator closes its door, moves, then opens again. If the order is broken, the ride is unsafe." },
                    { type: "text", content: "A state machine turns waiting into a visible contract. The test waits for the state a user would actually see." },
                ],
                lab: {
                    title: "Login button state machine",
                    prompt: "Use the correct event order to reach the submitted state.",
                    success: "Transitions are clean. This test waits for state, not sleep.",
                    states: ["disabled", "ready", "loading", "submitted"],
                    events: [
                        { id: "type-email", label: "Type email", from: "disabled", to: "disabled" },
                        { id: "type-password", label: "Type password", from: "disabled", to: "ready" },
                        { id: "click-login", label: "Click login", from: "ready", to: "loading" },
                        { id: "api-200", label: "API returned 200", from: "loading", to: "submitted" },
                    ],
                    traps: [
                        { id: "early-click", label: "Click while disabled", message: "ElementNotInteractableException risk" },
                        { id: "assert-too-soon", label: "Assert before loading ends", message: "Flaky assertion risk" },
                    ],
                },
                code: `LoginState state = LoginState.DISABLED;                // Initial state has an incomplete form
state = form.typeEmail("qa@learnqa.dev");               // Typing email may still keep the form disabled
state = form.typePassword("Secret123");                 // Typing password moves the button to ready
wait.until(buttonIsEnabled());                          // Wait for state, not a fixed sleep
state = form.clickLogin();                              // Clicking starts loading state
wait.until(responseStatusIs(200));                      // Wait for the API result
state = LoginState.SUBMITTED;                           // Successful transition reaches submitted
assertEquals(LoginState.SUBMITTED, state);              // Assert the expected final state`,
                quiz: {
                    question: "Why do state machines reduce flaky tests?",
                    options: [
                        { id: "a", text: "They add random delays to every step" },
                        { id: "b", text: "They explicitly define expected UI states and transitions" },
                        { id: "c", text: "They make assertions unnecessary" },
                    ],
                    correct: "b",
                    explanation: "The test no longer says 'wait 2 seconds'; it says 'wait until the button is enabled'. That is more deterministic.",
                    retry: {
                        question: 'A test that breaks randomly in CI contains `Thread.sleep(2000)`. From a state-machine view, what is the real problem?',
                        options: [
                            { id: 'a', text: 'The wait is too short; make it 5 seconds' },
                            { id: 'b', text: 'The test is tied to TIME when it should be tied to the expected STATE (button enabled)' },
                            { id: 'c', text: 'Nothing is wrong, the CI machine is just slow' },
                        ],
                        correct: 'b',
                        explanation: 'A fixed wait is wasted time on a fast machine and flakiness on a slow one. The fix is not a longer wait but binding the condition to state.',
                    },
                },
            },
            {
                id: "complexity",
                shortTitle: "Complexity",
                film: algoComplexityFilm,
                title: "6. Complexity: see why a test suite slows down",
                difficulty: "advanced",
                accent: "rose",
                tag: "Big O",
                analogy: "Think of a supermarket checkout — but the mechanism: with 10 customers one lane is fine; with 10,000 a single lane collapses because wait time grows PROPORTIONALLY for each new arrival. A nested loop works the same way: comparing 100 API records against 100 DB records means 10,000 operations; at 1,000 records each that becomes 1,000,000. Why does a 3-second local test turn into an 8-minute CI job? Because local runs use 200 rows while CI runs production-like data with 50,000 rows; O(n^2) explodes at that scale and the suite times out before it can report results.",
                definition: "Complexity describes how time or memory grows as input gets larger.",
                qaUse: "Use it for test data cleanup, locator search, API response validation, and report parsing as the suite grows.",
                javaCompare: "Java collection choice matters: `HashSet.contains` is average O(1), while `ArrayList.contains` is O(n). The difference grows with test data.",
                visualKind: "complexity",
                feynman: {
                    keywords: ['time', 'growth', 'speed', 'memory', 'scale'],
                    forbiddenWords: ['big o', 'notation', 'complexity', 'polynomial', 'logarithmic'],
                    modelAnswer: 'Complexity is a measure of how the running time and memory usage of our recipe grows as the size of the input data increases.'
                },
                recall: {
                    question: 'Explain the difference between O(1), O(N), and O(N^2) using a simple mental analogy.',
                    answer: 'O(1) is constant speed, taking one step regardless of size. O(N) is linear speed, taking steps equal to the size of data. O(N^2) is quadratic speed, where steps grow by the square of data size (like nested loops).'
                },
                complexity: ["O(1): constant", "O(log n): grows slowly", "O(n): grows with input", "O(n^2): gets expensive fast"],
                blocks: [
                    { type: "simple-box", content: "Checking 10 cards one by one is easy. With 10,000 cards, the same plan becomes slow and needs a smarter structure." },
                    { type: "text", content: "Complexity explains why a local 20-second test can become a 12-minute CI job when data grows." },
                ],
                lab: {
                    title: "What happens when test data grows?",
                    prompt: "Change the input size and compare complexity trends.",
                    success: "Hash-based lookup scales much better than nested loops on large test data.",
                    min: 10,
                    max: 1000,
                    defaultValue: 120,
                },
                code: `Set<String> expectedIds = new HashSet<>(apiIds);       // Put expected IDs into a HashSet
for (String dbId : databaseIds) {                         // Loop through each database ID once
    assertTrue(expectedIds.contains(dbId));                // HashSet contains is average O(1)
}                                                         // Total behavior is roughly O(n)

for (String dbId : databaseIds) {                         // Loop through the first list
    for (String apiId : apiIds) {                          // Loop through the second list for every item
        compare(dbId, apiId);                              // Nested loop becomes O(n^2)
    }                                                      // Inner loop is finished
}                                                          // CI time can explode on large data`,
                quiz: {
                    question: "Which approach is stronger when comparing 1000 API IDs with DB IDs?",
                    options: [
                        { id: "a", text: "Scan the full API list for every DB row" },
                        { id: "b", text: "Put API IDs into a HashSet and use contains" },
                        { id: "c", text: "Remove all assertions" },
                    ],
                    correct: "b",
                    explanation: "HashSet lookup scales far better than a nested loop for large data sets.",
                    retry: {
                        question: 'A nested-loop verification takes 1 second for 100 records. What happens at 1000 records?',
                        options: [
                            { id: 'a', text: 'About 10 seconds — time grows with the data' },
                            { id: 'b', text: 'About 100 seconds — it is O(n²), so time grows with the square' },
                            { id: 'c', text: 'Still 1 second' },
                        ],
                        correct: 'b',
                        explanation: 'A nested loop is O(n²): ten times the data means a hundred times the runtime. This is the most common reason a test suite "suddenly" gets slow.',
                    },
                },
            },
        ],
        glossary: [
            { term: "Algorithm", definition: "A finite, ordered set of steps for solving a problem." },
            { term: "Sorting", definition: "Reordering items according to a rule." },
            { term: "Binary Search", definition: "Searching an ordered range by splitting it in half each step." },
            { term: "Graph", definition: "A structure that models relationships with nodes and edges." },
            { term: "BFS", definition: "A graph traversal strategy that uses a queue and visits level by level." },
            { term: "State Machine", definition: "A model of allowed states and transitions." },
            { term: "Big O", definition: "Notation for how time or memory grows with input size." },
        ],
    },
}
