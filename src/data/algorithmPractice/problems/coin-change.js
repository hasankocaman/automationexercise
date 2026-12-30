import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('coinChange', ['int[]', 'int'], 'int')
const params = [{ name: 'coins', type: 'json' }, { name: 'amount', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Coin Change sorusunu tarayıcıda çöz: bir tutarı en az sayıda parayla öde, greedy yaklaşımın nerede yanıldığını testlerle gör.',
        'Solve Coin Change in your browser: pay an amount with the fewest coins and let real tests show you where the greedy idea goes wrong.',
    ),
    statement: t(
        'Bir kiosk para üstü veriyor. `coins` elindeki para birimleri, her birinden sınırsız sayıda var.\n\n`amount` tutarını **tam olarak** ödemek için gereken **en az para sayısını** döndür. Tutar bu paralarla ödenemiyorsa `-1` döndür. Tutar 0 ise para gerekmez, cevap 0\'dır.',
        'A kiosk gives change. `coins` holds the available denominations, and there is an unlimited supply of each.\n\nReturn the **smallest number of coins** that pays `amount` **exactly**. Return `-1` if the amount cannot be paid with these coins. For an amount of 0 no coins are needed and the answer is 0.',
    ),
    qaContext: t(
        '"Her seferinde en büyüğü al" kuralı yaygın para birimlerinde doğru çalıştığı için hatası gözden kaçar. Test verisini alışılmış değerlerden seçersen kusuru göremezsin; bilerek alışılmadık bir set dene.',
        'The rule "always take the largest" works for common currencies, so its bug goes unnoticed. If you only pick familiar values as test data you will not see the defect; try an unusual set on purpose.',
    ),
    constraints: [
        t('1 ≤ coins uzunluğu ≤ 12, değerler pozitif ve farklı', '1 ≤ length of coins ≤ 12, values are positive and different'),
        t('0 ≤ amount ≤ 10.000', '0 ≤ amount ≤ 10,000'),
        t('coins sıralı olmayabilir', 'coins may be unsorted'),
    ],
    targetComplexity: 'O(k · amount)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('fewest[tutar]: o tutar için en az para; başta ulaşılamaz', 'fewest[value]: fewest coins for that value; unreachable at first'),
        t('Son para coin ise geriye value - coin kalır', 'If the last coin is coin, value - coin is left'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[1, 3, 4], 6], 2, t('en büyüğü almak yanıltır', 'taking the largest is misleading'), t('3 + 3 iki para; 4 + 1 + 1 üç para', '3 + 3 is two coins; 4 + 1 + 1 is three')),
        example([[5, 10], 3], -1, t('ödenemeyen tutar', 'an amount that cannot be paid')),
        example([[2, 5], 0], 0, t('tutar 0', 'amount 0')),
        hidden([[4], 8], 2, t('tek para birimi', 'a single denomination')),
        hidden([[4], 10], -1, t('tek para birimi, tam bölünmüyor', 'a single denomination that does not divide the amount')),
        hidden([[9, 1, 6], 12], 2, t('sırasız paralar', 'unsorted coins')),
        hidden([[7, 5], 24], 4, t('en büyükle başlayınca kalan ödenemez (7 + 7 + 5 + 5)', 'starting with the largest leaves an unpayable rest (7 + 7 + 5 + 5)')),
        hidden([[50, 20], 20], 1, t('tutar bir paraya eşit', 'the amount equals one coin')),
        generated(() => ({ args: [[1, 7, 100], 9_999], expected: 114 }), t('büyük tutar', 'large amount')),
        hidden([[2, 500], 9_999], -1, t('büyük ve ödenemeyen tutar', 'large amount that cannot be paid')),
    ],
    hints: [
        t('Son verdiğin paranın ne olduğunu bilseydin geriye hangi soru kalırdı?', 'If you knew the last coin you handed over, which question would be left?'),
        t('0\'dan amount\'a kadar her tutar için en az para sayısını bir array\'de biriktir (dynamic programming).', 'Collect the fewest coins for every value from 0 to amount in an array (dynamic programming).'),
        t('fewest[0] = 0, diğerleri sonsuz. Her tutar için her parayı dene: fewest[value] = min(fewest[value], fewest[value - coin] + 1). Sonda hâlâ sonsuzsa -1.', 'fewest[0] = 0 and infinity elsewhere. For every value try every coin: fewest[value] = min(fewest[value], fewest[value - coin] + 1). If the last entry is still infinity return -1.'),
    ],
    solution: {
        approach: t(
            'Her tutarın en iyi çözümü, bir para eksiğinin en iyi çözümünden türetilir. Küçük tutarlar önce hesaplandığı için her adım hazır sonuca bakar. Ulaşılamayan tutarları sonsuz ile işaretlemek, "ödenemez" bilgisini kendiliğinden ileri taşır.',
            'The best solution for each value is derived from the best solution for the value minus one coin. Because small values come first, every step reads a finished result. Marking unreachable values with infinity carries the information "cannot be paid" forward on its own.',
        ),
        bruteForce: t(
            'Greedy (hep en büyüğü almak) hızlıdır ama yanlıştır. Bütün kombinasyonları denemek doğrudur ama üstel sürer.',
            'Greedy (always the largest) is fast but wrong. Trying all combinations is correct but exponential.',
        ),
        js: `
function coinChange(coins, amount) {
    const fewest = new Array(amount + 1).fill(Infinity) // {{0}}
    fewest[0] = 0
    for (let value = 1; value <= amount; value++) {
        for (const coin of coins) {
            if (coin <= value) { // {{1}}
                fewest[value] = Math.min(fewest[value], fewest[value - coin] + 1)
            }
        }
    }
    return fewest[amount] === Infinity ? -1 : fewest[amount]
}`,
        python: `
def coin_change(coins, amount):
    fewest = [0] + [float('inf')] * amount  # {{0}}
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:  # {{1}}
                fewest[value] = min(fewest[value], fewest[value - coin] + 1)
    return -1 if fewest[amount] == float('inf') else fewest[amount]`,
        java: `
import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int unreachable = amount + 1;
        int[] fewest = new int[amount + 1]; // {{0}}
        Arrays.fill(fewest, unreachable);
        fewest[0] = 0;
        for (int value = 1; value <= amount; value++) {
            for (int coin : coins) {
                if (coin <= value) { // {{1}}
                    fewest[value] = Math.min(fewest[value], fewest[value - coin] + 1);
                }
            }
        }
        return fewest[amount] == unreachable ? -1 : fewest[amount];
    }
}`,
        time: 'O(k · amount)',
        space: 'O(amount)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
