import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('eraseOverlapIntervals', ['int[][]'], 'int')
const params = [{ name: 'intervals', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Non-overlapping Intervals sorusunu tarayıcıda çöz: çakışma kalmaması için en az kaç aralık silinmeli, greedy ile bul ve dene.',
        'Solve Non-overlapping Intervals in your browser: find the fewest intervals to remove so that none overlap, using a greedy choice.',
    ),
    statement: t(
        'Tek bir gerçek cihazda koşacak testler `[başlangıç, bitiş]` olarak planlanmış, ama bazıları çakışıyor. Cihaz aynı anda tek test çalıştırabiliyor.\n\nÇakışma kalmaması için iptal edilmesi gereken **en az** test sayısını döndür. **Uç uca değen** testler çakışmaz: `[1, 3]` biter bitmez `[3, 5]` başlayabilir.',
        'Tests that run on a single real device are scheduled as `[start, end]`, but some of them overlap. The device can run only one test at a time.\n\nReturn the **smallest** number of tests that must be cancelled so that no overlap is left. Tests that **touch** do not overlap: `[3, 5]` can start as soon as `[1, 3]` ends.',
    ),
    qaContext: t(
        'Sınırlı cihazda en çok testi koşmak için en erken biteni seçersin, en kısa ya da en erken başlayanı değil. Sezgiye yakın duran bu iki kuralın yanlış olduğunu birer küçük örnek kanıtlar; iyi bir karşı örnek, uzun bir tartışmadan hızlıdır.',
        'To run the most tests on a limited device you pick the one that ends first, not the shortest or the one that starts first. One small example each proves these two intuitive rules wrong; a good counterexample is faster than a long discussion.',
    ),
    constraints: [
        t('1 ≤ intervals uzunluğu ≤ 50.000', '1 ≤ length of intervals ≤ 50,000'),
        t('0 ≤ başlangıç < bitiş ≤ 1.000.000', '0 ≤ start < end ≤ 1,000,000'),
        t('Liste sıralı olmayabilir', 'The list may be unsorted'),
    ],
    targetComplexity: 'O(n log n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('En erken biten, sonrakilere en çok yeri bırakır', 'The one that ends first leaves the most room for the rest'),
        t('Değmek çakışma değildir', 'Touching is not an overlap'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[1, 3], [2, 5], [4, 6]]], 1, t('ortadaki test iptal edilir', 'the test in the middle is cancelled')),
        example([[[1, 3], [3, 5]]], 0, t('uç uca değenler çakışmaz', 'touching tests do not overlap')),
        hidden([[[7, 9]]], 0, t('tek test', 'single test')),
        hidden([[[2, 4], [2, 4], [2, 4]]], 2, t('aynı aralık üç kez', 'the same interval three times')),
        hidden([[[1, 20], [2, 4], [5, 7], [8, 10]]], 1, t('en erken başlayanı tutmak yanıltır', 'keeping the one that starts first is misleading')),
        hidden([[[1, 5], [6, 10], [4, 7]]], 1, t('en kısayı tutmak yanıltır', 'keeping the shortest is misleading')),
        hidden([[[8, 9], [1, 2], [4, 5]]], 0, t('sırasız, çakışma yok', 'unsorted, no overlap')),
        hidden([[[0, 10], [9, 12], [11, 20], [10, 11]]], 1, t('bir test iki komşusuyla çakışıyor', 'one test overlaps two neighbours')),
        hidden([[[90, 100], [5, 20], [15, 95]]], 1, t('metin gibi sıralama tuzağı (100, 20, 95)', 'trap: sorting as text (100, 20, 95)')),
        generated(() => {
            const n = 50_000
            return {
                args: [Array.from({ length: n }, (_, k) => { const i = (k * 7919) % n; return [i, i + 2] })], expected: n / 2,
            }
        }, t('50.000 test, her biri komşusuyla çakışıyor', '50,000 tests, each overlapping its neighbour')),
    ],
    hints: [
        t('En az kaç test silinir sorusu, en çok kaç test tutulur sorusuyla aynıdır.', 'The fewest tests to remove is the same question as the most tests to keep.'),
        t('Bitişe göre sırala ve her adımda en erken biteni tut (greedy).', 'Sort by end and always keep the one that ends first (greedy).'),
        t('Son tutulan testin bitişini sakla. Yeni testin başlangıcı bu bitişten küçük değilse tut ve bitişi güncelle, küçükse iptal sayacını artır.', 'Remember the end of the last kept test. If the start of the new one is not before that end keep it and update the end, otherwise increase the cancel counter.'),
    ],
    solution: {
        approach: t(
            'En erken biten test her zaman güvenle tutulabilir: onun yerine başka birini seçmek, geriye kalan süreyi uzatamaz. Kalanlar içinde aynı seçim tekrarlanır. Süreyi sıralama belirler.',
            'The test that ends first can always be kept safely: choosing another one instead cannot leave more time for the rest. The same choice is repeated among the remaining tests. The sort determines the running time.',
        ),
        bruteForce: t(
            'Bütün alt kümeleri denemek üsteldir. Başlangıca göre sıralayıp dynamic programming uygulamak doğrudur ama basit hâliyle O(n²) sürer.',
            'Trying all subsets is exponential. Sorting by start and applying dynamic programming is correct, but takes O(n²) in its simple form.',
        ),
        js: `
function eraseOverlapIntervals(intervals) {
    intervals.sort((a, b) => a[1] - b[1]) // {{0}}
    let cancelled = 0
    let lastEnd = -Infinity
    for (const [start, end] of intervals) {
        if (start >= lastEnd) lastEnd = end // {{1}}
        else cancelled++
    }
    return cancelled
}`,
        python: `
def erase_overlap_intervals(intervals):
    cancelled = 0
    last_end = float('-inf')
    for start, end in sorted(intervals, key=lambda pair: pair[1]):  # {{0}}
        if start >= last_end:  # {{1}}
            last_end = end
        else:
            cancelled += 1
    return cancelled`,
        java: `
import java.util.Arrays;

class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1])); // {{0}}
        int cancelled = 0;
        int lastEnd = Integer.MIN_VALUE;
        for (int[] interval : intervals) {
            if (interval[0] >= lastEnd) lastEnd = interval[1]; // {{1}}
            else cancelled++;
        }
        return cancelled;
    }
}`,
        time: 'O(n log n)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
