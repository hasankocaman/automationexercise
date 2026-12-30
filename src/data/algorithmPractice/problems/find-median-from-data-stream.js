import { seededRandom } from '../schema.js'

// Beklenen değer bağımsız bir yöntemle üretilir: sıralı array'e yerleştirme.
function makeStream(count) {
    const random = seededRandom(20261230)
    const names = ['MedianFinder']
    const params = [[]]
    const expected = [null]
    const sorted = []
    for (let i = 0; i < count; i++) {
        const value = Math.floor(random() * 200_001) - 100_000
        let low = 0
        let high = sorted.length
        while (low < high) {
            const mid = (low + high) >> 1
            if (sorted[mid] < value) low = mid + 1
            else high = mid
        }
        sorted.splice(low, 0, value)
        names.push('addNum', 'findMedian')
        params.push([value], [])
        const half = sorted.length >> 1
        expected.push(null, sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2)
    }
    return { args: [names, params], expected }
}

const MIN_HEAP = `
// {{4}}
class MinHeap {
    constructor() { this.items = [] }
    get size() { return this.items.length }
    peek() { return this.items[0] }
    push(value) {
        const a = this.items
        let i = a.push(value) - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (a[parent] <= a[i]) break
            ;[a[parent], a[i]] = [a[i], a[parent]]
            i = parent
        }
    }
    pop() {
        const a = this.items
        const top = a[0]
        const last = a.pop()
        if (a.length) {
            a[0] = last
            let i = 0
            while (true) {
                let child = 2 * i + 1
                if (child >= a.length) break
                if (child + 1 < a.length && a[child + 1] < a[child]) child++
                if (a[i] <= a[child]) break
                ;[a[child], a[i]] = [a[i], a[child]]
                i = child
            }
        }
        return top
    }
}
`

/** @type {import('../schema.js').Problem} */
export default {
    kind: 'class',
    summary: {
        tr: 'Find Median from Data Stream sorusunu tarayıcıda çöz: akan verinin ortanca değerini iki heap ile tut ve gerçek testlerle doğrula.',
        en: 'Solve Find Median from Data Stream in your browser: keep the median of incoming data with two heaps and verify it with real tests.',
    },
    statement: {
        tr: 'Load test sürerken response time değerleri tek tek geliyor. Dashboard\'da her an o ana kadarki **medyanı** göstermek istiyorsun.\n\nMedyan, sayılar sıralandığında ortada kalan değerdir. Sayı adedi çiftse ortadaki iki değerin ortalamasıdır.\n\n`MedianFinder` sınıfını yaz:\n\n- `addNum(num)` yeni bir değer ekler (Python\'da `add_num`)\n- `findMedian()` o ana kadarki medyanı döndürür (Python\'da `find_median`)',
        en: 'During a load test the response times arrive one by one. On the dashboard you want to show the **median** of everything received so far.\n\nThe median is the value in the middle when the numbers are sorted. With an even count it is the average of the two middle values.\n\nWrite the class `MedianFinder`:\n\n- `addNum(num)` adds a new value (`add_num` in Python)\n- `findMedian()` returns the median so far (`find_median` in Python)',
    },
    qaContext: {
        tr: 'Performans raporlarındaki p50 değeri medyandır. Ortalama, tek bir 30 saniyelik timeout yüzünden bozulur; medyan tipik kullanıcının gördüğünü anlatmaya devam eder.',
        en: 'The p50 in performance reports is the median. A single 30 second timeout distorts the average, while the median still describes what a typical user sees.',
    },
    constraints: [
        { tr: 'findMedian en az bir değer eklendikten sonra çağrılır', en: 'findMedian is called only after at least one value was added' },
        { tr: 'Toplam çağrı sayısı en fazla 40.000', en: 'At most 40,000 calls in total' },
        { tr: 'Ondalık sonuçlarda 0,00001 farka kadar kabul edilir', en: 'Decimal results are accepted within 0.00001' },
    ],
    targetComplexity: 'addNum O(log n), findMedian O(1)',
    entry: {
        js: 'MedianFinder',
        python: 'MedianFinder',
        java: {
            class: 'MedianFinder',
            methods: {
                addNum: { params: ['int'], returns: 'void' },
                findMedian: { params: [], returns: 'double' },
            },
        },
    },
    params: [],
    compare: { kind: 'ops', tolerance: 1e-5 },
    comments: [
        { tr: 'Küçük yarı: en büyüğü üstte olsun diye değerler eksi işaretiyle', en: 'Lower half: values are negated so the largest is on top' },
        { tr: 'Büyük yarı: en küçüğü üstte', en: 'Upper half: the smallest is on top' },
        { tr: 'Önce küçük yarıya ekle, en büyüğünü büyük yarıya geçir', en: 'Add to the lower half, then move its largest to the upper half' },
        { tr: 'Küçük yarı hep eşit ya da bir fazla olsun', en: 'Keep the lower half equal or one larger' },
        { tr: 'Hazır yardımcı: push(x), pop(), peek(), size. En küçük değer üsttedir', en: 'Provided helper: push(x), pop(), peek(), size. The smallest value is on top' },
        { tr: 'heapq hazır: heappush(h, x), heappop(h), h[0]. En küçük değer üsttedir', en: 'heapq is available: heappush(h, x), heappop(h), h[0]. The smallest value is on top' },
        { tr: 'PriorityQueue hazır: add(x), poll(), peek(), size(). En küçük değer üsttedir', en: 'PriorityQueue is available: add(x), poll(), peek(), size(). The smallest value is on top' },
    ],
    starter: {
        js: `
class MedianFinder {
    constructor() {
        // {{todo}}
    }

    addNum(num) {
    }

    findMedian() {
    }
}
${MIN_HEAP}`,
        python: `
import heapq  # {{5}}


class MedianFinder:
    def __init__(self):
        # {{todo}}
        pass

    def add_num(self, num):
        pass

    def find_median(self):
        pass`,
        java: `
import java.util.*;

// {{6}}
class MedianFinder {
    public void addNum(int num) {
        // {{todo}}
    }

    public double findMedian() {
        return 0;
    }
}`,
    },
    tests: [
        {
            args: [['MedianFinder', 'addNum', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [120], [80], [], [300], []]],
            expected: [null, null, null, 100, null, 120], visible: true,
            label: { tr: 'çift ve tek adet', en: 'even and odd count' },
            note: { tr: '80 ve 120\'nin ortalaması 100. 300 gelince ortadaki değer 120 olur', en: 'The average of 80 and 120 is 100. After 300 arrives the middle value is 120' },
        },
        {
            args: [['MedianFinder', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [5], [], [8], []]],
            expected: [null, null, 5, null, 6.5], visible: true,
            label: { tr: 'ondalık sonuç', en: 'decimal result' },
        },
        { args: [['MedianFinder', 'addNum', 'findMedian'], [[], [0], []]], expected: [null, null, 0], visible: false, label: { tr: 'tek değer: 0', en: 'single value: 0' } },
        { args: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [-5], [-1], [-9], []]], expected: [null, null, null, null, -5], visible: false, label: { tr: 'negatif değerler', en: 'negative values' } },
        { args: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [7], [7], [7], [1], []]], expected: [null, null, null, null, null, 7], visible: false, label: { tr: 'tekrar eden değerler', en: 'repeated values' } },
        { args: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [40], [30], [20], [10], []]], expected: [null, null, null, null, null, 25], visible: false, label: { tr: 'azalan sırada gelen değerler', en: 'values arriving in descending order' } },
        { args: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [100], [9], [20], []]], expected: [null, null, null, null, 20], visible: false, label: { tr: 'metin gibi sıralama tuzağı (100, 20, 9)', en: 'trap: sorting numbers as text (100, 20, 9)' } },
        { args: [['MedianFinder', 'addNum', 'findMedian', 'findMedian', 'addNum', 'findMedian'], [[], [3], [], [], [4], []]], expected: [null, null, 3, 3, null, 3.5], visible: false, label: { tr: 'art arda findMedian sonucu değiştirmemeli', en: 'calling findMedian twice must not change the result' } },
        { make: () => makeStream(20_000), visible: false, label: { tr: '20.000 değer, her birinden sonra medyan', en: '20,000 values with a median after each one' } },
    ],
    hints: [
        { tr: 'Medyan için bütün sıralamaya ihtiyacın yok, yalnızca ortadaki bir ya da iki değere. Veriyi küçük yarı ve büyük yarı olarak ikiye ayırmayı düşün.', en: 'You do not need the full order for a median, only the one or two values in the middle. Think of splitting the data into a lower half and an upper half.' },
        { tr: 'Küçük yarının en büyüğüne, büyük yarının en küçüğüne hızlı ulaşman gerekiyor: iki heap. Elinde yalnızca min heap varsa değerleri eksi işaretiyle koyarak max heap elde edersin.', en: 'You need fast access to the largest of the lower half and the smallest of the upper half: two heaps. If you only have a min heap, store negated values to get a max heap.' },
        { tr: 'Yeni değeri küçük yarıya koy, küçük yarının en büyüğünü büyük yarıya geçir, büyük yarı daha kalabalıksa en küçüğünü geri al. Medyan: adet tekse küçük yarının tepesi, çiftse iki tepenin ortalaması.', en: 'Put the new value into the lower half, move the largest of the lower half to the upper half, and if the upper half has more items move its smallest back. Median: the top of the lower half for an odd count, the average of both tops for an even count.' },
    ],
    solution: {
        approach: {
            tr: 'Değerler iki heap\'e bölünür: küçük yarının en büyüğü ve büyük yarının en küçüğü her an tepededir. Her eklemede en fazla üç heap işlemi yapılır ve iki yarı dengede tutulur; medyan tepelerden okunur.',
            en: 'Values are split into two heaps, so the largest of the lower half and the smallest of the upper half are always on top. Every insert costs at most three heap operations and keeps the halves balanced; the median is read from the tops.',
        },
        bruteForce: {
            tr: 'Her findMedian çağrısında bütün listeyi sıralamak kısa ve doğrudur ama her çağrıda O(n log n) harcar. JavaScript\'te sort\'a karşılaştırma fonksiyonu vermezsen sayılar metin gibi sıralanır.',
            en: 'Sorting the whole list on every findMedian call is short and correct, but it costs O(n log n) per call. In JavaScript, sort without a compare function orders numbers as text.',
        },
        js: `
class MedianFinder {
    constructor() {
        this.lower = new MinHeap() // {{0}}
        this.upper = new MinHeap() // {{1}}
    }

    addNum(num) {
        // {{2}}
        this.lower.push(-num)
        this.upper.push(-this.lower.pop())
        // {{3}}
        if (this.upper.size > this.lower.size) this.lower.push(-this.upper.pop())
    }

    findMedian() {
        if (this.lower.size > this.upper.size) return -this.lower.peek()
        return (this.upper.peek() - this.lower.peek()) / 2
    }
}
${MIN_HEAP}`,
        python: `
import heapq


class MedianFinder:
    def __init__(self):
        self.lower = []  # {{0}}
        self.upper = []  # {{1}}

    def add_num(self, num):
        # {{2}}
        heapq.heappush(self.lower, -num)
        heapq.heappush(self.upper, -heapq.heappop(self.lower))
        # {{3}}
        if len(self.upper) > len(self.lower):
            heapq.heappush(self.lower, -heapq.heappop(self.upper))

    def find_median(self):
        if len(self.lower) > len(self.upper):
            return -self.lower[0]
        return (self.upper[0] - self.lower[0]) / 2`,
        java: `
import java.util.PriorityQueue;

class MedianFinder {
    private final PriorityQueue<Integer> lower = new PriorityQueue<>((a, b) -> Integer.compare(b, a));
    private final PriorityQueue<Integer> upper = new PriorityQueue<>(); // {{1}}

    public void addNum(int num) {
        // {{2}}
        lower.add(num);
        upper.add(lower.poll());
        // {{3}}
        if (upper.size() > lower.size()) lower.add(upper.poll());
    }

    public double findMedian() {
        if (lower.size() > upper.size()) return lower.peek();
        return (lower.peek() + upper.peek()) / 2.0;
    }
}`,
        time: 'addNum O(log n), findMedian O(1)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
