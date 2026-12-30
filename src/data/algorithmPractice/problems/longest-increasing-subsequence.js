import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('lengthOfLIS', ['int[]'], 'int')
entry.python = 'length_of_lis'
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Increasing Subsequence sorusunu tarayıcıda çöz: en uzun artan alt diziyi binary search ile O(n log n) sürede bul ve dene.',
        'Solve Longest Increasing Subsequence in your browser: use binary search to find its length in O(n log n) and check it with real tests.',
    ),
    statement: t(
        'Her build\'in süresi sırayla `nums` array\'ine yazılmış. Aradaki dalgalanmaları yok sayarak yavaşlama eğiliminin ne kadar uzun olduğunu görmek istiyorsun.\n\nEn uzun **kesin artan** subsequence\'in uzunluğunu döndür. Subsequence, sırayı bozmadan bazı elemanlar atlanarak elde edilir; elemanların yan yana olması gerekmez. Eşit değerler artış sayılmaz.',
        'The duration of each build is written to the array `nums` in order. You want to see how long the slowdown trend is, ignoring the fluctuations in between.\n\nReturn the length of the longest **strictly increasing** subsequence. A subsequence is what remains after skipping some elements without changing the order; its elements do not have to be adjacent. Equal values do not count as an increase.',
    ),
    qaContext: t(
        'Performans yavaş yavaş bozulduğunda hiçbir build tek başına alarm vermez. Ardışık iki ölçümü karşılaştırmak yerine uzun eğilime bakmak, küçük artışların birikmesini görünür kılar.',
        'When performance degrades slowly, no single build raises an alarm. Looking at the long trend instead of comparing two neighbouring measurements makes the accumulation of small increases visible.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('Değerler negatif olabilir ve tekrar edebilir', 'Values can be negative and can repeat'),
    ],
    targetComplexity: 'O(n log n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('tails[i]: i + 1 uzunluğundaki artan dizilerin en küçük son değeri', 'tails[i]: smallest last value of an increasing run of length i + 1'),
        t('value\'dan küçük olmayan ilk yeri bul', 'Find the first place that is not smaller than value'),
        t('Ya diziyi uzatır ya da daha iyi bir son değer koyar', 'Either extends the run or stores a better last value'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[40, 12, 25, 18, 30, 21, 35]], 4, t('dalgalı artış', 'an increase with fluctuations'), t('Örneğin 12, 18, 30, 35', 'For example 12, 18, 30, 35')),
        example([[8, 8, 8]], 1, t('eşit değerler artış değildir', 'equal values are not an increase')),
        hidden([[5]], 1, t('tek eleman', 'single element')),
        hidden([[9, 7, 4, 2]], 1, t('sürekli azalan', 'always decreasing')),
        hidden([[1, 2, 3, 4, 5]], 5, t('sürekli artan', 'always increasing')),
        hidden([[-3, -7, -2, 0]], 3, t('negatif değerler', 'negative values')),
        hidden([[1, 50, 2, 3, 4]], 4, t('erken gelen büyük değer atlanmalı', 'an early large value must be skipped')),
        hidden([[5, 6, 7, 1, 2]], 3, t('sonradan gelen küçük değerler uzun diziyi bozmaz', 'small values that come later do not destroy the long run')),
        hidden([[2, 5, 3, 5, 4, 5]], 4, t('tekrar eden değerle birlikte artış', 'an increase with repeated values')),
        generated(() => ({
            args: [Array.from({ length: 100_000 }, (_, i) => Math.floor(i / 100) * 100 + (99 - (i % 100)))], expected: 1_000,
        }), t('100.000 ölçüm: her blok kendi içinde azalıyor', '100,000 measurements: each block decreases')),
        generated(() => ({ args: [Array.from({ length: 100_000 }, (_, i) => i)], expected: 100_000 }), t('100.000 ölçüm, sürekli artan', '100,000 measurements, always increasing')),
    ],
    hints: [
        t('Aynı uzunlukta iki artan dizin varsa hangisini saklamak daha iyidir: küçük sayıyla biten mi, büyük sayıyla biten mi?', 'If you have two increasing runs of the same length, which one is better to keep: the one ending in a small or in a large number?'),
        t('Her uzunluk için en küçük son değeri bir array\'de tut. Bu array hep sıralı kalır, yani binary search kullanabilirsin.', 'Keep the smallest last value for each length in an array. It always stays sorted, so you can use binary search.'),
        t('Her değer için array\'de kendisinden küçük olmayan ilk yeri bul. Yer sondaysa ekle, değilse oradaki değeri değiştir. Cevap array\'in uzunluğudur.', 'For each value find the first place in the array that is not smaller. Append if it is at the end, otherwise replace the value there. The answer is the length of the array.'),
    ],
    solution: {
        approach: t(
            'tails her uzunluk için en küçük son değeri tutar; küçük bir son, diziyi uzatma şansını artırır. Array sıralı kaldığından her değerin yeri binary search ile bulunur. tails\'in kendisi geçerli bir subsequence olmayabilir, yalnızca uzunluğu doğrudur.',
            'tails keeps the smallest last value for each length; a small ending leaves more room to extend. Because the array stays sorted, the place of each value is found with binary search. tails itself may not be a valid subsequence; only its length is correct.',
        ),
        bruteForce: t(
            'Her eleman için öncekilerin hepsine bakan dynamic programming O(n²) sürer. Mülakatta iyi bir ilk cevaptır, 100.000 elemanda süreyi aşar.',
            'Dynamic programming that looks at all earlier elements for each element takes O(n²). It is a good first answer in an interview, but runs out of time for 100,000 elements.',
        ),
        js: `
function lengthOfLIS(nums) {
    const tails = [] // {{0}}
    for (const value of nums) {
        let left = 0
        let right = tails.length
        while (left < right) { // {{1}}
            const middle = (left + right) >> 1
            if (tails[middle] < value) left = middle + 1
            else right = middle
        }
        tails[left] = value // {{2}}
    }
    return tails.length
}`,
        python: `
from bisect import bisect_left


def length_of_lis(nums):
    tails = []  # {{0}}
    for value in nums:
        place = bisect_left(tails, value)  # {{1}}
        if place == len(tails):  # {{2}}
            tails.append(value)
        else:
            tails[place] = value
    return len(tails)`,
        java: `
class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length]; // {{0}}
        int size = 0;
        for (int value : nums) {
            int left = 0;
            int right = size;
            while (left < right) { // {{1}}
                int middle = (left + right) / 2;
                if (tails[middle] < value) left = middle + 1;
                else right = middle;
            }
            tails[left] = value; // {{2}}
            if (left == size) size++;
        }
        return size;
    }
}`,
        time: 'O(n log n)',
        space: 'O(n)',
    },
    relatedSection: '3-binary-search-find-a-flaky',
}
