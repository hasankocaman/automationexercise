import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('insert', ['int[][]', 'int[]'], 'int[][]')
const params = [{ name: 'intervals', type: 'json' }, { name: 'added', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Insert Interval sorusunu tarayıcıda çöz: sıralı aralıklara yeni bir aralık ekle, kesişenleri birleştir ve sonucu testlerle dene.',
        'Solve Insert Interval in your browser: add a new interval to a sorted list, merge the overlapping ones and check it with real tests.',
    ),
    statement: t(
        'Test ortamının bakım saatleri `intervals` listesinde `[başlangıç, bitiş]` olarak duruyor. Liste başlangıca göre sıralı ve aralıklar birbiriyle kesişmiyor.\n\nYeni bir bakım `added` ekleniyor. Onu listeye yerleştir ve kesişen aralıkları tek aralıkta birleştir. Sonuç yine sıralı ve kesişmesiz olmalı. **Uç uca değen** aralıklar da birleşir: `[1, 3]` ile `[3, 5]`, `[1, 5]` olur.',
        'The maintenance hours of a test environment are stored in the list `intervals` as `[start, end]`. The list is sorted by start and the intervals do not overlap.\n\nA new maintenance window `added` arrives. Put it into the list and merge overlapping intervals into one. The result must again be sorted and free of overlaps. Intervals that **touch** are merged too: `[1, 3]` and `[3, 5]` become `[1, 5]`.',
    ),
    qaContext: t(
        'Aralık içeren her özellikte aynı küçük durum listesi işe yarar: tamamen önce, tamamen sonra, uca değen, kısmen kesişen, içinde kalan ve hepsini kapsayan. Bu altı durum çoğu takvim hatasını yakalar.',
        'For every feature with intervals the same short list of cases helps: completely before, completely after, touching, partly overlapping, inside, and covering everything. These six cases catch most calendar bugs.',
    ),
    constraints: [
        t('0 ≤ intervals uzunluğu ≤ 50.000', '0 ≤ length of intervals ≤ 50,000'),
        t('0 ≤ başlangıç ≤ bitiş ≤ 1.000.000', '0 ≤ start ≤ end ≤ 1,000,000'),
        t('intervals sıralıdır, içindeki aralıklar kesişmez ve değmez', 'intervals is sorted, and its intervals neither overlap nor touch'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Yeni aralıktan önce bitenler aynen kalır', 'Those that end before the new one stay as they are'),
        t('Kesişenler yeni aralığı genişletir', 'Overlapping ones widen the new interval'),
        t('Sonra başlayanlar aynen kalır', 'Those that start later stay as they are'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[1, 2], [4, 6], [8, 9], [12, 15]], [5, 8]], [[1, 2], [4, 9], [12, 15]], t('iki aralığı birleştiriyor', 'joins two intervals'), t('[5, 8], [4, 6] ile kesişir, [8, 9]\'a değer', '[5, 8] overlaps [4, 6] and touches [8, 9]')),
        example([[], [3, 7]], [[3, 7]], t('boş liste', 'empty list')),
        hidden([[[5, 6]], [1, 2]], [[1, 2], [5, 6]], t('hepsinden önce', 'before everything')),
        hidden([[[1, 2]], [5, 6]], [[1, 2], [5, 6]], t('hepsinden sonra', 'after everything')),
        hidden([[[1, 2], [9, 10]], [4, 6]], [[1, 2], [4, 6], [9, 10]], t('boşluğa tam giriyor', 'fits into a gap')),
        hidden([[[1, 10]], [3, 4]], [[1, 10]], t('var olan aralığın içinde', 'inside an existing interval')),
        hidden([[[2, 3], [5, 6], [8, 9]], [1, 20]], [[1, 20]], t('hepsini kapsıyor', 'covers everything')),
        hidden([[[1, 3]], [3, 5]], [[1, 5]], t('uç uca değiyor', 'touching ends')),
        hidden([[[4, 6]], [2, 4]], [[2, 6]], t('soldan uca değiyor', 'touching on the left')),
        hidden([[[0, 1]], [0, 0]], [[0, 1]], t('0 ve sıfır uzunlukta aralık', '0 and an interval of zero length')),
        generated(() => {
            const intervals = Array.from({ length: 50_000 }, (_, i) => [i * 10, i * 10 + 5])
            return {
                args: [intervals, [100_003, 400_002]],
                expected: [...intervals.slice(0, 10_000), [100_000, 400_005], ...intervals.slice(40_001)],
            }
        }, t('50.000 aralık, 30.001 tanesi birleşiyor', '50,000 intervals, 30,001 of them are merged')),
    ],
    hints: [
        t('Aralıkları yeni aralığa göre üç gruba ayır. Hangi gruplar hiç değişmez?', 'Split the intervals into three groups relative to the new one. Which groups do not change at all?'),
        t('Liste zaten sıralı; tek geçiş yeterli, yeniden sıralamaya gerek yok.', 'The list is already sorted, so one pass is enough and there is no need to sort again.'),
        t('Bitişi yeni başlangıçtan küçük olanları ekle. Başlangıcı yeni bitişten büyük olmayanlarda min başlangıç ve max bitiş ile yeni aralığı genişlet ve onu ekle. Kalanları ekle.', 'Add those whose end is before the new start. While the start is not after the new end, widen the new interval with the min start and max end, then add it. Add the rest.'),
    ],
    solution: {
        approach: t(
            'Sıralı listede önce tamamen önde kalanlar, sonra kesişenler, en son tamamen arkada kalanlar gelir. Üç döngü bu üç grubu sırayla işler. Kesişme koşulundaki eşitlik, uç uca değen aralıkların birleşmesini sağlar.',
            'In a sorted list the intervals completely before the new one come first, then the overlapping ones, then those completely after. Three loops process these groups in turn. The equality in the overlap condition makes touching intervals merge.',
        ),
        bruteForce: t(
            'Aralığı sona ekleyip Merge Intervals çözümünü çağırmak doğrudur ama yeniden sıralama yüzünden O(n log n) sürer.',
            'Appending the interval and calling the Merge Intervals solution is correct, but takes O(n log n) because of the sort.',
        ),
        js: `
function insert(intervals, added) {
    const result = []
    let [start, end] = added
    let i = 0
    while (i < intervals.length && intervals[i][1] < start) result.push(intervals[i++]) // {{0}}
    while (i < intervals.length && intervals[i][0] <= end) { // {{1}}
        start = Math.min(start, intervals[i][0])
        end = Math.max(end, intervals[i][1])
        i++
    }
    result.push([start, end])
    while (i < intervals.length) result.push(intervals[i++]) // {{2}}
    return result
}`,
        python: `
def insert(intervals, added):
    result = []
    start, end = added
    i = 0
    while i < len(intervals) and intervals[i][1] < start:  # {{0}}
        result.append(intervals[i])
        i += 1
    while i < len(intervals) and intervals[i][0] <= end:  # {{1}}
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    result.append([start, end])
    return result + intervals[i:]  # {{2}}`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    public int[][] insert(int[][] intervals, int[] added) {
        List<int[]> result = new ArrayList<>();
        int start = added[0];
        int end = added[1];
        int i = 0;
        while (i < intervals.length && intervals[i][1] < start) result.add(intervals[i++]); // {{0}}
        while (i < intervals.length && intervals[i][0] <= end) { // {{1}}
            start = Math.min(start, intervals[i][0]);
            end = Math.max(end, intervals[i][1]);
            i++;
        }
        result.add(new int[] { start, end });
        while (i < intervals.length) result.add(intervals[i++]); // {{2}}
        return result.toArray(new int[0][]);
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
