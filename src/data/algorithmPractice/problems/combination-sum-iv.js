import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('combinationSum4', ['int[]', 'int'], 'int')
entry.python = 'combination_sum4'
const params = [{ name: 'nums', type: 'json' }, { name: 'target', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Combination Sum IV sorusunu tarayıcıda çöz: verilen sayılarla hedef toplama kaç farklı sırayla ulaşılır, bul ve testlerle dene.',
        'Solve Combination Sum IV in your browser: count the ordered ways to reach a target sum with the given numbers and run real tests.',
    ),
    statement: t(
        'Bir yük testi senaryosu, uzunlukları `nums` içinde verilen bloklardan oluşuyor (dakika). Bloklar arka arkaya dizilerek toplam `target` dakika tam doldurulacak; her blok istediğin kadar tekrarlanabilir.\n\nKaç farklı dizilim olduğunu döndür. **Sıra farkı ayrı bir dizilimdir**: önce 1 sonra 2 dakika ile önce 2 sonra 1 dakika iki ayrı sonuçtur. Hiç dizilim yoksa 0 döndür.',
        'A load test scenario is made of blocks whose lengths in minutes are given in `nums`. The blocks are placed one after another to fill exactly `target` minutes, and each block can be repeated as often as you like.\n\nReturn how many different sequences there are. **A different order is a different sequence**: 1 minute then 2 minutes and 2 minutes then 1 minute count separately. Return 0 if there is none.',
    ),
    qaContext: t(
        '"Sıra önemli mi?" sorusu, test case sayısını belirleyen ilk karardır. Bağımsız ayarlar için kombinasyon yeter; önceki adımın sonucuna bağlı işlemlerde her sıra ayrı bir test demektir.',
        '"Does the order matter?" is the first decision that determines the number of test cases. For independent settings combinations are enough; when an action depends on the result of the previous one, every order is a separate test.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 200, değerler pozitif ve farklı', '1 ≤ length of nums ≤ 200, values are positive and different'),
        t('1 ≤ target ≤ 1.000', '1 ≤ target ≤ 1,000'),
        t('Cevap 32-bit tam sayıya sığar', 'The answer fits in a 32-bit integer'),
    ],
    targetComplexity: 'O(k · target)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Toplam 0: hiçbir şey seçmemek tek yoldur', 'Sum 0: choosing nothing is the only way'),
        t('Dıştaki döngü toplam, içteki sayılar: böylece sıra sayılır', 'Sums outside, numbers inside: this is what makes the order count'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[1, 2], 3], 3, t('sıra farkı sayılır', 'a different order counts'), t('1+1+1, 1+2, 2+1', '1+1+1, 1+2, 2+1')),
        example([[2, 4], 3], 0, t('hedefe ulaşılamıyor', 'the target cannot be reached')),
        hidden([[1], 1], 1, t('en küçük girdi', 'smallest input')),
        hidden([[3], 9], 1, t('tek blok tekrarlanır', 'a single block is repeated')),
        hidden([[7], 3], 0, t('blok hedeften büyük', 'the block is larger than the target')),
        hidden([[5, 1, 2], 5], 9, t('sırasız bloklar', 'unsorted blocks')),
        hidden([[2, 3], 7], 3, t('2+2+3 üç farklı sırada', '2+2+3 in three different orders')),
        hidden([[10, 20, 30], 60], 24, t('üç blok', 'three blocks')),
        generated(() => ({ args: [[1, 2], 45], expected: 1_836_311_903 }), t('büyük sonuç: düz recursion süreyi aşar', 'large result: plain recursion runs out of time')),
        hidden([[500, 250, 1000], 1_000], 6, t('en büyük hedef', 'largest target')),
    ],
    hints: [
        t('Son bloğun hangisi olduğunu biliyorsan geriye hangi toplam kalır?', 'If you know which block comes last, which sum is left?'),
        t('0\'dan target\'a kadar her toplam için dizilim sayısını biriktir (dynamic programming).', 'Collect the number of sequences for every sum from 0 to target (dynamic programming).'),
        t('ways[0] = 1. Her toplam için bütün sayıları dene: sayı toplamdan büyük değilse ways[toplam] += ways[toplam - sayı]. Döngülerin sırasını değiştirirsen sırasız kombinasyonları saymış olursun.', 'ways[0] = 1. For every sum try all numbers: if the number is not larger than the sum, ways[sum] += ways[sum - number]. If you swap the loops you count combinations that ignore the order.'),
    ],
    solution: {
        approach: t(
            'Her toplam için son blok sırayla denenir ve kalan toplamın sonucu eklenir. Dış döngünün toplam olması önemlidir: her toplamda bütün bloklar son sıraya gelebilir, bu yüzden farklı sıralar ayrı sayılır.',
            'For every sum each block is tried as the last one and the result for the remaining sum is added. It matters that the outer loop runs over sums: any block can come last at every sum, so different orders are counted separately.',
        ),
        bruteForce: t(
            'Bütün dizilimleri tek tek üretmek, sonuç kadar adım demektir; 45 dakikada 1,8 milyar dizilim vardır.',
            'Generating every sequence takes as many steps as the result; there are 1.8 billion sequences for 45 minutes.',
        ),
        js: `
function combinationSum4(nums, target) {
    const ways = new Array(target + 1).fill(0)
    ways[0] = 1 // {{0}}
    for (let sum = 1; sum <= target; sum++) { // {{1}}
        for (const num of nums) {
            if (num <= sum) ways[sum] += ways[sum - num]
        }
    }
    return ways[target]
}`,
        python: `
def combination_sum4(nums, target):
    ways = [1] + [0] * target  # {{0}}
    for total in range(1, target + 1):  # {{1}}
        for num in nums:
            if num <= total:
                ways[total] += ways[total - num]
    return ways[target]`,
        java: `
class Solution {
    public int combinationSum4(int[] nums, int target) {
        int[] ways = new int[target + 1];
        ways[0] = 1; // {{0}}
        for (int sum = 1; sum <= target; sum++) { // {{1}}
            for (int num : nums) {
                if (num <= sum) ways[sum] += ways[sum - num];
            }
        }
        return ways[target];
    }
}`,
        time: 'O(k · target)',
        space: 'O(target)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
