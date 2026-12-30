import { MIN_HEAP } from '../minHeap.js'
import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('topKFrequent', ['int[]', 'int'], 'int[]')
const params = [{ name: 'nums', type: 'json' }, { name: 'k', type: 'json' }]
const starter = starterFor(entry, params)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Top K Frequent Elements sorusunu tarayıcıda çöz: en sık geçen k değeri hash map ve heap ile bul, sonucunu gerçek testlerle dene.',
        'Solve Top K Frequent Elements in your browser: find the k most frequent values with a hash map and a heap and run real tests.',
    ),
    statement: t(
        'Bir gecelik test koşumunda alınan hata kodları `nums` array\'inde duruyor. Sabah toplantısında en çok görülen `k` hatayı konuşacaksınız.\n\nEn sık geçen `k` **farklı** değeri döndür. Sıra önemli değildir. Testlerde cevap her zaman tektir; yani sınırda eşit sıklıkta iki değer bulunmaz.',
        'The error codes of a nightly test run are stored in the array `nums`. In the morning meeting you will discuss the `k` errors seen most often.\n\nReturn the `k` **distinct** values that appear most often. The order does not matter. In the tests the answer is always unique, so there is no tie at the cut-off.',
    ),
    qaContext: t(
        'Flaky test analizinin ilk adımı budur: binlerce hatayı tek tek okumak yerine en sık görülen birkaç nedeni bulup önce onları düzeltirsin.',
        'This is the first step of flaky test analysis: instead of reading thousands of failures one by one, you find the few most common causes and fix those first.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('1 ≤ k ≤ farklı değer sayısı', '1 ≤ k ≤ number of distinct values'),
        t('Değerler negatif olabilir', 'Values can be negative'),
    ],
    targetComplexity: 'O(n log k)',
    entry,
    params,
    compare: 'unordered',
    comments: [
        t('değer -> kaç kez geçti', 'value -> how many times it appears'),
        t('Heap\'te yalnızca en sık k değer kalır; en azı üsttedir', 'Only the k most frequent values stay in the heap; the least frequent is on top'),
    ],
    starter: { ...starter, js: `${starter.js}\n${MIN_HEAP}` },
    tests: [
        example([[500, 404, 500, 403, 404, 500], 2], [500, 404], t('en sık iki kod', 'the two most frequent codes'), t('500 üç kez, 404 iki kez, 403 bir kez', '500 three times, 404 twice, 403 once')),
        example([[7], 1], [7], t('tek eleman', 'single element')),
        hidden([[3, 1, 2], 3], [1, 2, 3], t('k, farklı değer sayısına eşit', 'k equals the number of distinct values')),
        hidden([[9, 9, 1, 1, 1, 5], 1], [1], t('k = 1, en sık değer en büyük değil', 'k = 1, the most frequent value is not the largest')),
        hidden([[-1, -1, 2, 2, 2, 3], 2], [2, -1], t('negatif değer', 'negative value')),
        hidden([[0, 0, 0, 4, 4, 6], 2], [0, 4], t('en sık değer 0', 'the most frequent value is 0')),
        hidden([[8, 8, 8, 8], 1], [8], t('tek farklı değer', 'one distinct value')),
        hidden([[...Array(10).fill(1), ...Array(9).fill(2), ...Array(2).fill(3)], 2], [1, 2], t('adetleri metin gibi sıralama tuzağı (10, 9, 2)', 'trap: sorting counts as text (10, 9, 2)')),
        generated(() => {
            // 0..9 değerleri 2.000'er kez, kalan 80.000 değer birer kez geçer.
            const nums = Array.from({ length: 100_000 }, (_, i) => (i % 5 === 0 ? (i / 5) % 10 : 1_000 + i))
            return { args: [nums, 10], expected: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }
        }, t('100.000 kayıt, 80.010 farklı değer', '100,000 records, 80,010 distinct values')),
    ],
    hints: [
        t('Soru iki parçadır: her değerin kaç kez geçtiğini bulmak ve bunların en büyük k tanesini seçmek.', 'There are two parts: count how often each value appears, and pick the k largest counts.'),
        t('Sayım için hash map kullan. Seçim için bütün adetleri sıralamak yerine boyutu k\'yı geçmeyen bir min heap yeterlidir.', 'Use a hash map to count. To pick, a min heap that never grows beyond k is enough; there is no need to sort all counts.'),
        t('Her (adet, değer) çiftini heap\'e ekle. Boyut k\'yı geçerse en küçüğü çıkar. Sonunda heap\'te kalan değerler cevaptır.', 'Push each (count, value) pair into the heap. If its size exceeds k, remove the smallest. The values left in the heap are the answer.'),
    ],
    solution: {
        approach: t(
            'Önce her değerin adedi bir map\'te toplanır. Sonra boyutu k ile sınırlı bir min heap kullanılır: yeni çift eklenince en az geçen dışarı düşer. Heap küçük kaldığı için her işlem O(log k) sürer. Adetlere göre bucket sort yapmak bunu O(n)\'e indirir ama daha çok kod ister.',
            'First the counts are collected in a map. Then a min heap limited to size k is used: when a new pair is added, the least frequent one drops out. Because the heap stays small, each operation costs O(log k). A bucket sort by count brings this down to O(n) at the price of more code.',
        ),
        bruteForce: t(
            'Bütün farklı değerleri adetlerine göre sıralayıp ilk k tanesini almak O(n log n) sürer. Kısa ve doğrudur; k küçük, farklı değer çokken heap daha az iş yapar.',
            'Sorting all distinct values by count and taking the first k costs O(n log n). It is short and correct; when k is small and there are many distinct values, the heap does less work.',
        ),
        js: `
function topKFrequent(nums, k) {
    const counts = new Map() // {{0}}
    for (const value of nums) counts.set(value, (counts.get(value) || 0) + 1)

    const heap = new MinHeap((a, b) => a.count < b.count) // {{1}}
    for (const [value, count] of counts) {
        heap.push({ value, count })
        if (heap.size > k) heap.pop()
    }
    return heap.items.map((item) => item.value)
}
${MIN_HEAP}`,
        python: `
import heapq
from collections import Counter


def top_k_frequent(nums, k):
    counts = Counter(nums)  # {{0}}
    heap = []  # {{1}}
    for value, count in counts.items():
        heapq.heappush(heap, (count, value))
        if len(heap) > k:
            heapq.heappop(heap)
    return [value for _, value in heap]`,
        java: `
import java.util.HashMap;
import java.util.Map;
import java.util.PriorityQueue;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> counts = new HashMap<>(); // {{0}}
        for (int value : nums) counts.merge(value, 1, Integer::sum);

        // {{1}}
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> counts.get(a) - counts.get(b));
        for (int value : counts.keySet()) {
            heap.add(value);
            if (heap.size() > k) heap.poll();
        }
        int[] result = new int[k];
        for (int i = 0; i < k; i++) result[i] = heap.poll();
        return result;
    }
}`,
        time: 'O(n log k)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
