import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('countBits', ['int'], 'int[]')
const params = [{ name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Counting Bits sorusunu tarayıcıda çöz: 0\'dan n\'e kadar her sayının kaç tane 1 biti olduğunu tek geçişte bul ve testlerle dene.',
        'Solve Counting Bits in your browser: find the number of one bits for every number from 0 to n in a single pass and run real tests.',
    ),
    statement: t(
        '0\'dan `n`\'e kadar (n dahil) her sayının binary yazımında kaç tane 1 olduğunu istiyorsun.\n\nUzunluğu `n + 1` olan bir array döndür: `i`. eleman, `i` sayısındaki 1\'lerin adedi olmalı. Her sayıyı baştan saymadan, önceki sonuçları kullanarak O(n) sürede çözmeye çalış.',
        'You want to know how many ones the binary form of every number from 0 to `n` (including n) has.\n\nReturn an array of length `n + 1` where element `i` is the number of ones in `i`. Try to solve it in O(n) by reusing earlier results instead of counting each number from scratch.',
    ),
    qaContext: t(
        'Bir feature flag setinin bütün kombinasyonları 0\'dan 2^k - 1\'e kadar sayılardır; 1 sayısı, kaç flag\'in açık olduğunu verir. Önce tek flag\'li, sonra iki flag\'li kombinasyonları test etmek için bu liste hazır bir sıralama ölçütüdür.',
        'All combinations of a set of feature flags are the numbers from 0 to 2^k - 1, and the number of ones tells how many flags are on. The list is a ready-made order for testing combinations with one flag first, then with two.',
    ),
    constraints: [t('0 ≤ n ≤ 100.000', '0 ≤ n ≤ 100,000')],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('i\'nin son biti atılınca i >> 1 kalır; onun sonucu hazır', 'Dropping the last bit of i leaves i >> 1, whose result is ready'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([4], [0, 1, 1, 2, 1], t('0\'dan 4\'e', 'from 0 to 4'), t('0, 1, 10, 11, 100', '0, 1, 10, 11, 100')),
        example([0], [0], t('yalnızca 0', 'only 0')),
        hidden([1], [0, 1], t('n = 1', 'n = 1')),
        hidden([2], [0, 1, 1], t('n = 2', 'n = 2')),
        hidden([3], [0, 1, 1, 2], t('n = 3', 'n = 3')),
        hidden([7], [0, 1, 1, 2, 1, 2, 2, 3], t('ikinin kuvvetinden hemen önce', 'just before a power of two')),
        hidden([8], [0, 1, 1, 2, 1, 2, 2, 3, 1], t('tam ikinin kuvveti', 'exactly a power of two')),
        hidden([11], [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3], t('ikinin kuvvetini geçince', 'past a power of two')),
        generated(() => ({
            args: [100_000], expected: Array.from({ length: 100_001 }, (_, i) => i.toString(2).replace(/0/g, '').length),
        }), t('n = 100.000', 'n = 100,000')),
    ],
    hints: [
        t('6 (110) ile 3 (11) arasında nasıl bir ilişki var? Peki 7 (111) ile 3 arasında?', 'How are 6 (110) and 3 (11) related? And 7 (111) and 3?'),
        t('Her sayının sonucunu, daha önce hesapladığın bir sayının sonucundan türet (dynamic programming).', 'Derive the result for each number from a number you already solved (dynamic programming).'),
        t('i >> 1, i\'nin son biti atılmış hâlidir. Öyleyse sonuç[i] = sonuç[i >> 1] + (i & 1).', 'i >> 1 is i without its last bit. So result[i] = result[i >> 1] + (i & 1).'),
    ],
    solution: {
        approach: t(
            'Bir sayının son biti atıldığında kalan sayı daha küçüktür ve sonucu array\'de hazır durur. Geriye yalnızca son bitin 1 olup olmadığını eklemek kalır, yani her sayı tek adımda çözülür.',
            'When the last bit of a number is dropped, the number left is smaller and its result is already in the array. All that remains is to add the last bit, so every number takes a single step.',
        ),
        bruteForce: t(
            'Her sayı için Number of 1 Bits çözümünü çağırmak O(n log n) sürer. Bu sınırlarda o da geçer; fark, önceki sonuçları kullanıp kullanmamaktır.',
            'Calling the solution of Number of 1 Bits for each number takes O(n log n). It passes within these limits too; the difference is whether earlier results are reused.',
        ),
        js: `
function countBits(n) {
    const ones = new Array(n + 1).fill(0)
    for (let i = 1; i <= n; i++) ones[i] = ones[i >> 1] + (i & 1) // {{0}}
    return ones
}`,
        python: `
def count_bits(n):
    ones = [0] * (n + 1)
    for i in range(1, n + 1):
        ones[i] = ones[i >> 1] + (i & 1)  # {{0}}
    return ones`,
        java: `
class Solution {
    public int[] countBits(int n) {
        int[] ones = new int[n + 1];
        for (int i = 1; i <= n; i++) ones[i] = ones[i >> 1] + (i & 1); // {{0}}
        return ones;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
