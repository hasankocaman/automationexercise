import { example, functionEntry, generated, hidden, randomInts, starterFor, t } from '../schema.js'

const entry = functionEntry('maxProfit', ['int[]'], 'int')
const params = [{ name: 'prices', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Best Time to Buy and Sell Stock sorusunu tarayıcıda çöz: tek alış ve tek satışla en yüksek kârı tek geçişte bul, gerçek testlerle dene.',
        'Solve Best Time to Buy and Sell Stock in your browser: find the best profit from one buy and one sell in a single pass with real tests.',
    ),
    statement: t(
        'Bir fiyat takip servisinin günlük kayıtları `prices` array\'inde duruyor: `prices[i]`, i. günün fiyatı.\n\nBir gün alıp **daha sonraki** bir gün satarak elde edilebilecek en yüksek kârı döndür. Yalnızca bir alış ve bir satış yapabilirsin. Hiçbir çift kâr bırakmıyorsa 0 döndür.',
        'The daily records of a price tracking service are stored in the array `prices`: `prices[i]` is the price on day i.\n\nReturn the highest profit you can make by buying on one day and selling on a **later** day. You may buy once and sell once. Return 0 if no pair makes a profit.',
    ),
    qaContext: t(
        'Aynı hesap, uzun süren bir testte bellek kullanımının en çok ne kadar tırmandığını bulur: en düşük noktadan sonraki en yüksek noktaya bakarsın, listenin genel min ve max değerine değil.',
        'The same calculation finds the largest climb in memory usage during a long test run: you look at the highest point after a low point, not at the overall min and max of the list.',
    ),
    constraints: [
        t('1 ≤ prices uzunluğu ≤ 100.000', '1 ≤ length of prices ≤ 100,000'),
        t('0 ≤ fiyat ≤ 10.000', '0 ≤ price ≤ 10,000'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Bugüne kadarki en ucuz gün', 'Cheapest day so far'),
        t('Bugün satsaydık kâr ne olurdu?', 'What would the profit be if we sold today?'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[40, 25, 60, 30, 55]], 35, t('kâr ortadaki günlerde', 'the profit is in the middle'), t('25\'ten al, 60\'tan sat: 60 - 25 = 35', 'Buy at 25, sell at 60: 60 - 25 = 35')),
        example([[90, 70, 50, 20]], 0, t('fiyat hep düşüyor', 'the price only falls'), t('Hiçbir satış kâr bırakmaz', 'No sale makes a profit')),
        example([[50, 80, 10, 25]], 30, t('en düşük fiyat en iyi alış değil', 'the lowest price is not the best buy'), t('10\'dan alınca kâr 15\'te kalır; 50\'den alıp 80\'den satmak 30 bırakır', 'Buying at 10 only makes 15; buying at 50 and selling at 80 makes 30')),
        hidden([[42]], 0, t('tek gün: satacak gün yok', 'single day: no day to sell')),
        hidden([[5, 9]], 4, t('iki gün', 'two days')),
        hidden([[7, 7, 7, 7]], 0, t('fiyat hiç değişmiyor', 'the price never changes')),
        hidden([[100, 1, 2]], 1, t('en yüksek fiyat alıştan önce geliyor', 'the highest price comes before the buy')),
        hidden([[0, 3, 1, 10000]], 10000, t('0 fiyat ve en büyük kâr', 'price 0 and the largest profit')),
        generated(() => {
            // Düşen seride yalnızca sondaki iki gün kâr bırakır.
            const prices = randomInts(11, 99_998, 0, 9).map((noise, i) => 9_999 - Math.floor(i / 11) - noise)
            return { args: [[...prices.sort((a, b) => b - a), 0, 777]], expected: 777 }
        }, t('100.000 gün, kâr yalnızca sonda', '100,000 days, the profit is only at the end')),
    ],
    hints: [
        t('Satış gününü sabitle. O gün için en iyi alış günü hangisidir?', 'Fix the selling day. Which day is the best one to buy for it?'),
        t('Ek bir veri yapısı gerekmez: soldan sağa giderken tek bir değişkende o ana kadarki en düşük fiyatı tut.', 'No extra data structure is needed: walk from left to right and keep the lowest price so far in one variable.'),
        t('Her gün için bugünkü fiyattan en düşük fiyatı çıkar, sonucu en iyi kârla karşılaştır, ardından en düşük fiyatı güncelle.', 'For each day subtract the lowest price from today\'s price, compare the result with the best profit, then update the lowest price.'),
    ],
    solution: {
        approach: t(
            'Her günü satış günü gibi düşünürsek en iyi alış, ondan önceki en düşük fiyattır. Bu değer yürürken güncellendiği için tek geçiş yeter. Başlangıç kârı 0 olduğundan sürekli düşen fiyatlar da doğru sonucu verir.',
            'If every day is treated as the selling day, the best buy is the lowest price before it. That value is updated while walking, so one pass is enough. Because the profit starts at 0, prices that only fall also give the right answer.',
        ),
        bruteForce: t(
            'Bütün alış ve satış günü çiftlerini denemek O(n²) sürer: 100.000 günde yaklaşık 5 milyar çift.',
            'Trying every pair of buy and sell days takes O(n²): about 5 billion pairs for 100,000 days.',
        ),
        js: `
function maxProfit(prices) {
    let lowest = Infinity // {{0}}
    let best = 0
    for (const price of prices) {
        best = Math.max(best, price - lowest) // {{1}}
        lowest = Math.min(lowest, price)
    }
    return best
}`,
        python: `
def max_profit(prices):
    lowest = prices[0]  # {{0}}
    best = 0
    for price in prices:
        best = max(best, price - lowest)  # {{1}}
        lowest = min(lowest, price)
    return best`,
        java: `
class Solution {
    public int maxProfit(int[] prices) {
        int lowest = prices[0]; // {{0}}
        int best = 0;
        for (int price : prices) {
            best = Math.max(best, price - lowest); // {{1}}
            lowest = Math.min(lowest, price);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
