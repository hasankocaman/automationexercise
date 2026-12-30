import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('merge', ['int[][]'], 'int[][]')
const params = [{ name: 'intervals', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Merge Intervals sorusunu tarayıcıda çöz: çakışan rezervasyonları sıralayıp birleştir, uç uca değen durumları testlerle dene.',
        'Solve Merge Intervals in your browser: sort and merge overlapping bookings, and let real tests check the cases where ends touch.',
    ),
    statement: t(
        'Ekipler ortak test ortamını saat saat rezerve ediyor. `intervals` listesindeki her eleman bir `[başlangıç, bitiş]` rezervasyonu; liste **sıralı değil** ve rezervasyonlar çakışabiliyor.\n\nOrtamın dolu olduğu zamanları göstermek için çakışan rezervasyonları tek aralıkta birleştir ve kalan aralıkları döndür. **Uç uca değen** aralıklar da birleşir: `[1, 4]` ile `[4, 6]`, `[1, 6]` olur. Sonucun sırası önemli değildir.',
        'Teams book a shared test environment by the hour. Each element of `intervals` is a booking `[start, end]`; the list is **not sorted** and bookings may overlap.\n\nTo show when the environment is busy, merge overlapping bookings into one interval and return the intervals that remain. Intervals that **touch** are merged too: `[1, 4]` and `[4, 6]` become `[1, 6]`. The order of the result does not matter.',
    ),
    qaContext: t(
        'Sıralı test verisi hatayı gizler: rezervasyonları hep saat sırasıyla giren bir test, sıralamayı unutmuş kodu geçirir. Girdiyi karıştırmak bedava bir ek kontroldür.',
        'Sorted test data hides bugs: a test that always enters bookings in time order passes code that forgot to sort. Shuffling the input is a free extra check.',
    ),
    constraints: [
        t('1 ≤ intervals uzunluğu ≤ 50.000', '1 ≤ length of intervals ≤ 50,000'),
        t('0 ≤ başlangıç ≤ bitiş ≤ 1.000.000', '0 ≤ start ≤ end ≤ 1,000,000'),
    ],
    targetComplexity: 'O(n log n)',
    entry,
    params,
    compare: 'unordered',
    comments: [
        t('Başlangıca göre sırala: çakışanlar yan yana gelir', 'Sort by start: overlapping ones become neighbours'),
        t('Biri diğerinin içinde olabilir, büyük bitişi al', 'One may lie inside the other, so take the larger end'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[9, 11], [13, 15], [10, 12]]], [[9, 12], [13, 15]], t('sırasız girdi, bir çakışma', 'unsorted input with one overlap')),
        example([[[1, 4], [4, 6]]], [[1, 6]], t('uç uca değenler birleşir', 'touching intervals are merged')),
        hidden([[[3, 5]]], [[3, 5]], t('tek rezervasyon', 'single booking')),
        hidden([[[1, 10], [2, 3], [4, 5]]], [[1, 10]], t('büyük aralık diğerlerini kapsıyor', 'a large interval covers the others')),
        hidden([[[5, 6], [1, 2], [3, 4]]], [[1, 2], [3, 4], [5, 6]], t('hiç çakışma yok', 'no overlap at all')),
        hidden([[[2, 4], [2, 4]]], [[2, 4]], t('aynı rezervasyon iki kez', 'the same booking twice')),
        hidden([[[6, 8], [1, 3], [2, 7]]], [[1, 8]], t('üçüncü aralık ilk ikisini bağlıyor', 'the third interval connects the first two')),
        hidden([[[100, 110], [20, 30], [9, 10]]], [[9, 10], [20, 30], [100, 110]], t('metin gibi sıralama tuzağı (100, 20, 9)', 'trap: sorting as text (100, 20, 9)')),
        hidden([[[0, 0], [0, 2]]], [[0, 2]], t('0 ve sıfır uzunlukta aralık', '0 and an interval of zero length')),
        generated(() => {
            const n = 50_000
            // Her onlu grup kendi içinde zincirlenir; sıra karıştırılır.
            const intervals = Array.from({ length: n }, (_, k) => {
                const i = (k * 7919) % n
                const base = Math.floor(i / 10) * 20
                return [base + (i % 10), base + (i % 10) + 1]
            })
            return { args: [intervals], expected: Array.from({ length: n / 10 }, (_, g) => [g * 20, g * 20 + 10]) }
        }, t('50.000 rezervasyon, karışık sırada', '50,000 bookings in random order')),
    ],
    hints: [
        t('Rezervasyonlar hangi sırada gelseydi her birini yalnızca bir öncekiyle karşılaştırman yeterdi?', 'In which order would the bookings have to come so that you only need to compare each one with the previous?'),
        t('Başlangıca göre sırala ve sonuç listesindeki son aralığı izle.', 'Sort by start and keep an eye on the last interval in the result.'),
        t('Her aralık için: başlangıcı son aralığın bitişinden büyükse yeni aralık olarak ekle. Değilse son aralığın bitişini ikisinin büyüğü yap.', 'For each interval: if its start is larger than the end of the last one, add it as a new interval. Otherwise set the end of the last interval to the larger of the two.'),
    ],
    solution: {
        approach: t(
            'Başlangıca göre sıralandıktan sonra bir aralık yalnızca sonuçtaki son aralıkla çakışabilir. Bitişte en büyüğü almak şarttır; aksi hâlde içeride kalan kısa bir aralık, büyük olanı yanlışlıkla kısaltır. Süreyi sıralama belirler.',
            'Once sorted by start, an interval can only overlap the last one in the result. Taking the larger end is essential; otherwise a short interval inside a long one would wrongly shorten it. The sort determines the running time.',
        ),
        bruteForce: t(
            'Her çifti karşılaştırıp değişiklik kalmayana kadar birleştirmek O(n²) ya da daha uzun sürer.',
            'Comparing every pair and merging until nothing changes takes O(n²) or longer.',
        ),
        js: `
function merge(intervals) {
    intervals.sort((a, b) => a[0] - b[0]) // {{0}}
    const result = []
    for (const [start, end] of intervals) {
        const last = result[result.length - 1]
        if (!last || start > last[1]) result.push([start, end])
        else last[1] = Math.max(last[1], end) // {{1}}
    }
    return result
}`,
        python: `
def merge(intervals):
    result = []
    for start, end in sorted(intervals):  # {{0}}
        if not result or start > result[-1][1]:
            result.append([start, end])
        else:
            result[-1][1] = max(result[-1][1], end)  # {{1}}
    return result`,
        java: `
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); // {{0}}
        List<int[]> result = new ArrayList<>();
        for (int[] interval : intervals) {
            int[] last = result.isEmpty() ? null : result.get(result.size() - 1);
            if (last == null || interval[0] > last[1]) result.add(interval);
            else last[1] = Math.max(last[1], interval[1]); // {{1}}
        }
        return result.toArray(new int[0][]);
    }
}`,
        time: 'O(n log n)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
