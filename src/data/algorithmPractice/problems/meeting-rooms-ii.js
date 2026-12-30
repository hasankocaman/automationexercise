import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('minMeetingRooms', ['int[][]'], 'int')
const params = [{ name: 'intervals', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Meeting Rooms II sorusunu tarayıcıda çöz: aynı anda en çok kaç aralık açık, gereken en az oda sayısını bul ve testlerle dene.',
        'Solve Meeting Rooms II in your browser: find the most intervals open at once, which is the fewest rooms needed, and run real tests.',
    ),
    statement: t(
        'Paralel test koşumları `[başlangıç, bitiş]` olarak `intervals` listesinde. Her koşum süresi boyunca bir makineyi tek başına kullanıyor.\n\nHiçbir koşumu bekletmemek için gereken **en az makine sayısını** döndür. Bir koşum biterken diğeri aynı makinede başlayabilir: `[1, 5]` ile `[5, 8]` için tek makine yeter.',
        'Parallel test runs are stored in the list `intervals` as `[start, end]`. Each run uses one machine on its own for its whole duration.\n\nReturn the **smallest number of machines** needed so that no run has to wait. A run can start on a machine at the moment another one ends there: one machine is enough for `[1, 5]` and `[5, 8]`.',
    ),
    qaContext: t(
        'CI için kaç runner gerektiğini koşum sayısı değil, aynı andaki en yüksek yük belirler. Günde 200 koşum 5 makineye sığabilir; 20 koşum aynı dakikada başlarsa 20 makine ister.',
        'The number of CI runners you need depends on the peak load, not on the number of runs. 200 runs a day may fit on 5 machines, while 20 runs that start in the same minute need 20.',
    ),
    constraints: [
        t('0 ≤ intervals uzunluğu ≤ 50.000', '0 ≤ length of intervals ≤ 50,000'),
        t('0 ≤ başlangıç < bitiş ≤ 1.000.000', '0 ≤ start < end ≤ 1,000,000'),
    ],
    targetComplexity: 'O(n log n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Başlangıçlar ve bitişler ayrı ayrı sıralanır', 'Starts and ends are sorted separately'),
        t('Bu başlangıçtan önce (ya da tam o anda) boşalan makine yeniden kullanılır', 'A machine freed before (or exactly at) this start is reused'),
        t('Boş makine yok, yenisi gerekir', 'No free machine, a new one is needed'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[2, 40], [6, 14], [18, 25]]], 2, t('uzun koşum iki kısa koşumla çakışıyor', 'a long run overlaps two short ones')),
        example([[[1, 5], [5, 8]]], 1, t('biri biterken diğeri başlıyor', 'one starts as the other ends')),
        hidden([[]], 0, t('hiç koşum yok', 'no runs')),
        hidden([[[4, 9]]], 1, t('tek koşum', 'single run')),
        hidden([[[3, 7], [3, 7], [3, 7]]], 3, t('hepsi aynı anda', 'all at the same time')),
        hidden([[[8, 9], [1, 2], [4, 6]]], 1, t('sırasız, çakışma yok', 'unsorted, no overlap')),
        hidden([[[1, 10], [2, 4], [3, 6], [5, 8]]], 3, t('en yüksek yük ortada', 'the peak is in the middle')),
        hidden([[[1, 4], [2, 5], [4, 7], [5, 9]]], 2, t('tam bitiş anında iki devir', 'two handovers exactly at the end')),
        hidden([[[1, 3], [2, 6], [5, 9], [8, 12]]], 2, t('zincirleme çakışma: toplam çakışma sayısı değil, aynı andaki yük', 'a chain of overlaps: the load at one moment counts, not the number of overlaps')),
        generated(() => {
            const n = 50_000
            return { args: [Array.from({ length: n }, (_, k) => { const i = (k * 7919) % n; return [i, i + 100] })], expected: 100 }
        }, t('50.000 koşum, aynı anda 100', '50,000 runs, 100 at a time')),
    ],
    hints: [
        t('Cevap, aynı anda açık olan koşumların en yüksek sayısıdır. Bu sayı hangi anlarda değişir?', 'The answer is the highest number of runs open at the same time. At which moments does this number change?'),
        t('Başlangıçları ve bitişleri iki ayrı sıralı array\'e koy. Alternatif: bitişleri tutan bir min heap.', 'Put starts and ends into two separate sorted arrays. Alternative: a min heap that holds the ends.'),
        t('Her başlangıç için: en erken bitiş bu başlangıçtan büyük değilse o makineyi yeniden kullan ve bitiş pointer\'ını ilerlet. Değilse makine sayısını artır.', 'For each start: if the earliest end is not after this start, reuse that machine and advance the pointer into the ends. Otherwise increase the number of machines.'),
    ],
    solution: {
        approach: t(
            'Hangi koşumun hangi makinede bittiği önemli değildir, yalnızca o ana kadar kaç bitiş olduğu önemlidir. Bu yüzden başlangıç ve bitişler ayrı ayrı sıralanabilir. Boşalan her makine bir sonraki başlangıcı karşılar; karşılayamadığı her başlangıç yeni makine demektir.',
            'It does not matter which run ends on which machine, only how many have ended so far. That is why starts and ends can be sorted separately. Every freed machine serves the next start, and each start that cannot be served needs a new machine.',
        ),
        bruteForce: t(
            'Her koşum için o anda açık olanları saymak O(n²) sürer; en yüksek yük her zaman bir başlangıç anında oluştuğu için sonucu yine doğrudur.',
            'Counting the open runs at the start of each run takes O(n²). The result is still correct, because the peak always occurs at the start of a run.',
        ),
        js: `
function minMeetingRooms(intervals) {
    const starts = intervals.map(([start]) => start).sort((a, b) => a - b) // {{0}}
    const ends = intervals.map(([, end]) => end).sort((a, b) => a - b)
    let machines = 0
    let freed = 0
    for (const start of starts) {
        if (ends[freed] <= start) freed++ // {{1}}
        else machines++ // {{2}}
    }
    return machines
}`,
        python: `
def min_meeting_rooms(intervals):
    starts = sorted(start for start, _ in intervals)  # {{0}}
    ends = sorted(end for _, end in intervals)
    machines = freed = 0
    for start in starts:
        if ends[freed] <= start:  # {{1}}
            freed += 1
        else:
            machines += 1  # {{2}}
    return machines`,
        java: `
import java.util.Arrays;

class Solution {
    public int minMeetingRooms(int[][] intervals) {
        int[] starts = new int[intervals.length]; // {{0}}
        int[] ends = new int[intervals.length];
        for (int i = 0; i < intervals.length; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int machines = 0;
        int freed = 0;
        for (int start : starts) {
            if (ends[freed] <= start) freed++; // {{1}}
            else machines++; // {{2}}
        }
        return machines;
    }
}`,
        time: 'O(n log n)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
