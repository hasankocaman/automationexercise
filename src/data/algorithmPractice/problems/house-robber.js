import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('rob', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'House Robber sorusunu tarayıcıda çöz: yan yana iki eleman seçmeden en büyük toplamı dynamic programming ile bul ve testlerle dene.',
        'Solve House Robber in your browser: find the largest sum without picking two neighbours, using dynamic programming and real tests.',
    ),
    statement: t(
        'Klasik soruda bir hırsız yan yana iki eve giremez. Aynı kuralı bir test planında düşün: `nums[i]`, uzun yük testini `i`. gece koşmanın sağlayacağı faydadır. Ortam her koşudan sonraki geceyi bakımda geçirir, yani **art arda iki gece** koşamazsın.\n\nElde edebileceğin en büyük toplam faydayı döndür.',
        'In the classic story a robber cannot enter two neighbouring houses. Think of the same rule in a test plan: `nums[i]` is the benefit of running the long load test on night `i`. The environment spends the night after each run in maintenance, so you cannot run on **two nights in a row**.\n\nReturn the largest total benefit you can get.',
    ),
    qaContext: t(
        'Kısıtlı zamanda hangi testlerin koşacağını seçmek bir optimizasyon sorusudur. Tek geceye bakıp en değerlisini seçmek (greedy) iki komşusunun toplamını kaçırabilir.',
        'Choosing which tests to run in limited time is an optimization question. Picking the most valuable single night (greedy) can miss the sum of its two neighbours.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 10.000', '1 ≤ length of nums ≤ 10,000'),
        t('0 ≤ nums[i] ≤ 1.000', '0 ≤ nums[i] ≤ 1,000'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Bir önceki ve iki önceki geceye kadarki en iyi toplam', 'Best total up to the previous night and the one before it'),
        t('Bu geceyi al ya da atla', 'Take this night or skip it'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[6, 9, 4, 1, 8]], 18, t('beş gece', 'five nights'), t('6 + 4 + 8', '6 + 4 + 8')),
        example([[5, 1, 1, 5]], 10, t('iki gece birden atlanabilir', 'two nights can be skipped in a row')),
        hidden([[7]], 7, t('tek gece', 'single night')),
        hidden([[2, 3]], 3, t('iki gece: büyük olan', 'two nights: the larger one')),
        hidden([[0, 0, 0]], 0, t('hepsi 0', 'all zero')),
        hidden([[4, 5, 4]], 8, t('en büyüğü seçmek yanıltır', 'picking the largest is misleading')),
        hidden([[3, 3, 3, 3]], 6, t('eşit değerler', 'equal values')),
        hidden([[10, 1, 1, 10, 1]], 20, t('tek ve çift sıralar karışık', 'odd and even positions mixed')),
        generated(() => ({ args: [Array(10_000).fill(1)], expected: 5_000 }), t('10.000 gece, eşit değerler', '10,000 nights with equal values')),
        generated(() => ({ args: [Array.from({ length: 9_999 }, (_, i) => (i % 3 === 0 ? 5 : 1))], expected: 16_666 }), t('9.999 gece, üçlü desen', '9,999 nights with a pattern of three')),
    ],
    hints: [
        t('Son gece için yalnızca iki seçeneğin var: koş ya da atla. Her seçimde geriye ne kalır?', 'For the last night you only have two choices: run or skip. What is left in each case?'),
        t('Her geceye kadarki en iyi toplamı biriktir; bunun için yalnızca son iki sonuç gerekir.', 'Build up the best total up to each night; you only need the last two results for this.'),
        t('En iyi(i) = max(en iyi(i - 1), en iyi(i - 2) + nums[i]). İki variable ile başla (0, 0) ve her gece kaydır.', 'best(i) = max(best(i - 1), best(i - 2) + nums[i]). Start with two variables (0, 0) and shift them every night.'),
    ],
    solution: {
        approach: t(
            'Her gecede iki seçenek vardır: geceyi atlamak önceki en iyi toplamı korur, almak ise iki önceki en iyi toplama bu geceyi ekler. Büyük olan saklanır. Yalnızca son iki değer gerektiği için bellek sabittir.',
            'There are two choices each night: skipping keeps the previous best total, taking adds this night to the best total from two nights ago. The larger one is kept. Only the last two values are needed, so memory is constant.',
        ),
        bruteForce: t(
            'Bütün geçerli seçimleri recursion ile denemek üstel sürer. Tek ve çift sıraların toplamını karşılaştırmak ise hızlı ama yanlıştır: 5, 1, 1, 5 örneğinde 10 yerine 6 bulur.',
            'Trying all valid selections with recursion is exponential. Comparing the sums of odd and even positions is fast but wrong: for 5, 1, 1, 5 it finds 6 instead of 10.',
        ),
        js: `
function rob(nums) {
    let previous = 0 // {{0}}
    let beforePrevious = 0
    for (const value of nums) {
        const best = Math.max(previous, beforePrevious + value) // {{1}}
        beforePrevious = previous
        previous = best
    }
    return previous
}`,
        python: `
def rob(nums):
    previous = before_previous = 0  # {{0}}
    for value in nums:
        best = max(previous, before_previous + value)  # {{1}}
        before_previous, previous = previous, best
    return previous`,
        java: `
class Solution {
    public int rob(int[] nums) {
        int previous = 0; // {{0}}
        int beforePrevious = 0;
        for (int value : nums) {
            int best = Math.max(previous, beforePrevious + value); // {{1}}
            beforePrevious = previous;
            previous = best;
        }
        return previous;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
