import { MIN_HEAP } from '../minHeap.js'
import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('mergeKLists', ['ListNode[]'], 'ListNode')
const params = [{ name: 'lists', type: 'lists' }]
const starter = starterFor(entry, params)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Merge k Sorted Lists sorusunu tarayıcıda çöz: k sıralı linked list\'i heap kullanarak tek sıralı listede birleştir ve testlerle dene.',
        'Solve Merge k Sorted Lists in your browser: merge k sorted linked lists into a single sorted one with a heap and run real tests.',
    ),
    statement: t(
        'Paralel çalışan `k` test worker\'ının her biri, bitirdiği testlerin zaman damgalarını artan sırada bir linked list\'e yazıyor. Listeler `lists` array\'inde.\n\nHepsini tek bir **artan sıralı** linked list\'te birleştir ve başını döndür. Bazı listeler boş olabilir, `lists` array\'inin kendisi de boş olabilir; birleştirilecek node yoksa boş liste (null) döndür.',
        'Each of `k` parallel test workers writes the timestamps of its finished tests to a linked list in increasing order. The lists are in the array `lists`.\n\nMerge all of them into one linked list in **increasing order** and return its head. Some lists can be empty and so can the array `lists` itself; return an empty list (null) if there is nothing to merge.',
    ),
    qaContext: t(
        'Paralel koşumun raporunu tek zaman çizgisinde göstermek tam olarak budur. Worker sayısı arttığında "her adımda bütün worker\'lara bak" yaklaşımı raporu testlerin kendisinden yavaş hâle getirebilir.',
        'Showing the report of a parallel run on one timeline is exactly this. As the number of workers grows, "look at every worker at each step" can make the report slower than the tests themselves.',
    ),
    constraints: [
        t('0 ≤ k ≤ 2.000', '0 ≤ k ≤ 2,000'),
        t('Toplam node sayısı en fazla 40.000', 'At most 40,000 nodes in total'),
        t('Her liste artan sıralıdır', 'Every list is in increasing order'),
    ],
    targetComplexity: 'O(n log k)',
    entry,
    params,
    returns: 'list',
    compare: 'list',
    comments: [
        t('Heap\'te her listeden en fazla bir node durur', 'The heap holds at most one node per list'),
        t('Çıkan node\'un devamını sıraya al', 'Queue the node that follows the removed one'),
        t('Eşit değerlerde node\'lar karşılaştırılamaz: araya sıra numarası', 'Nodes cannot be compared on equal values: add an index in between'),
    ],
    starter: {
        ...starter,
        js: `${starter.js}\n${MIN_HEAP}`,
    },
    tests: [
        example([[[10, 40], [20, 30], [5]]], [5, 10, 20, 30, 40], t('üç liste', 'three lists')),
        example([[[], [7], []]], [7], t('boş listeler arasında tek değer', 'one value among empty lists')),
        example([[]], [], t('hiç liste yok', 'no lists at all')),
        hidden([[[]]], [], t('tek liste var ve boş', 'one list, and it is empty')),
        hidden([[[1, 2, 3]]], [1, 2, 3], t('tek liste', 'single list')),
        hidden([[[4, 4], [4], [4, 4]]], [4, 4, 4, 4, 4], t('bütün değerler aynı', 'all values are equal')),
        hidden([[[-8, 0], [-10, 3], [-9]]], [-10, -9, -8, 0, 3], t('negatif değerler', 'negative values')),
        hidden([[[9], [1, 2, 3, 4], [], [0, 10]]], [0, 1, 2, 3, 4, 9, 10], t('farklı uzunluklar', 'different lengths')),
        generated(() => {
            const k = 2_000
            const each = 20
            return {
                args: [Array.from({ length: k }, (_, i) => Array.from({ length: each }, (_, j) => j * k + ((i * 7) % k)))],
                expected: Array.from({ length: k * each }, (_, i) => i),
            }
        }, t('2.000 liste, 40.000 node', '2,000 lists, 40,000 nodes')),
    ],
    hints: [
        t('Sıradaki en küçük değer her zaman listelerin başlarından biridir. Asıl iş, k baş arasından en küçüğü hızlı bulmaktır.', 'The next smallest value is always one of the list heads. The real work is finding the smallest of k heads quickly.'),
        t('Bunun için min heap uygundur: JS\'te verilen MinHeap, Python\'da heapq, Java\'da PriorityQueue. Alternatif: listeleri ikişer ikişer birleştirmek.', 'A min heap fits: the provided MinHeap in JS, heapq in Python, PriorityQueue in Java. Alternative: merge the lists in pairs.'),
        t('Boş olmayan her listenin başını heap\'e koy. Heap boşalana kadar en küçüğü çıkar, sonuca bağla ve varsa onun next\'ini heap\'e ekle.', 'Put the head of every non-empty list into the heap. Until the heap is empty, remove the smallest, attach it to the result and push its next node if there is one.'),
    ],
    solution: {
        approach: t(
            'Heap her an her listeden en fazla bir node tutar, yani boyutu k\'yı geçmez. Bütün node\'lar heap\'e bir kez girip çıktığı için toplam süre O(n log k) olur. Listeleri ikişer ikişer birleştirmek de aynı süreyi verir.',
            'At any time the heap holds at most one node per list, so its size never exceeds k. Every node enters and leaves the heap once, which gives O(n log k) in total. Merging the lists in pairs has the same cost.',
        ),
        bruteForce: t(
            'Her adımda k başın hepsine bakmak O(n · k) sürer: 40.000 node ve 2.000 listede 80 milyon karşılaştırma. Listeleri birinciye sırayla eklemek de aynı tuzağa düşer, çünkü birikmiş liste her seferinde baştan gezilir.',
            'Looking at all k heads at each step takes O(n · k): 80 million comparisons for 40,000 nodes and 2,000 lists. Merging the lists one after another falls into the same trap, because the accumulated list is walked again each time.',
        ),
        js: `
function mergeKLists(lists) {
    const heap = new MinHeap((a, b) => a.val < b.val) // {{0}}
    for (const head of lists) if (head) heap.push(head)

    const dummy = new ListNode()
    let tail = dummy
    while (heap.size) {
        tail.next = heap.pop()
        tail = tail.next
        if (tail.next) heap.push(tail.next) // {{1}}
    }
    return dummy.next
}
${MIN_HEAP}`,
        python: `
import heapq


def merge_k_lists(lists):
    # {{2}}
    heap = [(head.val, i, head) for i, head in enumerate(lists) if head]
    heapq.heapify(heap)  # {{0}}

    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:  # {{1}}
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
        java: `
import java.util.PriorityQueue;

class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        // {{0}}
        PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
        for (ListNode head : lists) if (head != null) heap.add(head);

        ListNode dummy = new ListNode();
        ListNode tail = dummy;
        while (!heap.isEmpty()) {
            tail.next = heap.poll();
            tail = tail.next;
            if (tail.next != null) heap.add(tail.next); // {{1}}
        }
        return dummy.next;
    }
}`,
        time: 'O(n log k)',
        space: 'O(k)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
