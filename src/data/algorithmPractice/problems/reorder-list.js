import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('reorderList', ['ListNode'], 'void')
const params = [{ name: 'head', type: 'list' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Reorder List sorusunu tarayıcıda çöz: linked list\'i bir baştan bir sondan olacak şekilde yerinde yeniden bağla ve testlerle dene.',
        'Solve Reorder List in your browser: relink a linked list in place so it alternates between front and back, and run real tests.',
    ),
    statement: t(
        'Testler süreye göre sıralı bir linked list\'te: en kısası başta, en uzunu sonda. Worker\'ların yükünü dengelemek için sırayı "en kısa, en uzun, ikinci en kısa, ikinci en uzun..." yapmak istiyorsun.\n\nListeyi **yerinde** şu sıraya getir: ilk, son, ikinci, sondan ikinci ve böyle devam. Node\'ların değerlerini değiştirme, yalnızca `next` bağlantılarını değiştir. Bir şey döndürme; testler `head`\'in son hâline bakar.',
        'The tests are in a linked list sorted by duration: the shortest first, the longest last. To balance the load of the workers you want the order "shortest, longest, second shortest, second longest...".\n\nReorder the list **in place**: first, last, second, second to last, and so on. Do not change the values of the nodes, only the `next` links. Return nothing; the tests look at the final state of `head`.',
    ),
    qaContext: t(
        'Uzun testleri kısalarla karıştırarak dağıtmak, paralel koşumda "bir worker hâlâ çalışıyor, diğerleri boş bekliyor" durumunu azaltır. Soru ayrıca üç küçük parçayı ayrı ayrı test etmenin değerini gösterir: ortayı bul, ters çevir, birleştir.',
        'Mixing long tests with short ones reduces the "one worker is still running while the others wait" situation in parallel runs. The problem also shows the value of testing three small parts separately: find the middle, reverse, merge.',
    ),
    constraints: [
        t('1 ≤ liste uzunluğu ≤ 40.000', '1 ≤ list length ≤ 40,000'),
        t('Değerleri kopyalama; bunu testler ölçmez, hedef olarak düşün', 'Do not copy values; the tests do not measure this, treat it as a goal'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    output: 'arg0',
    compare: 'in-place',
    comments: [
        t('1. adım: ortayı bul', 'Step 1: find the middle'),
        t('2. adım: ikinci yarıyı ayır ve ters çevir', 'Step 2: cut off the second half and reverse it'),
        t('3. adım: iki yarıyı sırayla bağla', 'Step 3: link the two halves alternately'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[1, 2, 3, 4]], [1, 4, 2, 3], t('çift uzunluk', 'even length')),
        example([[10, 20, 30, 40, 50]], [10, 50, 20, 40, 30], t('tek uzunluk', 'odd length'), t('Ortadaki 30 en sona kalır', 'The middle one, 30, ends up last')),
        hidden([[6]], [6], t('tek node', 'single node')),
        hidden([[6, 7]], [6, 7], t('iki node: değişmez', 'two nodes: no change')),
        hidden([[1, 2, 3]], [1, 3, 2], t('üç node', 'three nodes')),
        hidden([[4, 4, 9, 9]], [4, 9, 4, 9], t('tekrar eden değerler', 'repeated values')),
        hidden([[-3, 0, 5, -8, 2, 7]], [-3, 7, 0, 2, 5, -8], t('sıralı olmayan değerler', 'values that are not sorted')),
        generated(() => {
            const n = 40_000
            return {
                args: [Array.from({ length: n }, (_, i) => i)],
                expected: Array.from({ length: n }, (_, i) => (i % 2 ? n - 1 - (i >> 1) : i >> 1)),
            }
        }, t('40.000 node', '40,000 nodes')),
    ],
    hints: [
        t('Sonuçta iki parça birbirine geçiyor: listenin ilk yarısı ve ikinci yarısının tersi.', 'The result interleaves two parts: the first half of the list and the reverse of the second half.'),
        t('Ortayı bulmak için slow/fast pointer, ikinci yarı için bildiğin ters çevirme işlemi yeterli. Ek veri yapısı gerekmez.', 'Slow and fast pointers find the middle, and the reversal you already know handles the second half. No extra data structure is needed.'),
        t('slow bir, fast iki adım ilerlesin; fast bitince slow ortadadır. slow.next\'ten sonrasını ayır (slow.next = null), ters çevir, sonra iki yarıdan sırayla birer node bağla.', 'Let slow move one step and fast two; when fast ends, slow is in the middle. Cut the list after slow (slow.next = null), reverse the cut part, then link one node from each half in turn.'),
    ],
    solution: {
        approach: t(
            'Üç adım vardır: ortayı bulmak, ikinci yarıyı ters çevirmek ve iki yarıyı birbirine geçirmek. İlk yarının sonunu null yapmak şarttır; unutulursa liste kendi üstüne döner ve sonsuz döngü oluşur.',
            'There are three steps: find the middle, reverse the second half, and interleave the halves. Ending the first half with null is essential; if you forget it, the list loops back onto itself.',
        ),
        bruteForce: t(
            'Node\'ları bir array\'e koyup iki uçtan bağlamak da O(n) sürer ve daha kolay yazılır, ama O(n) ek bellek ister. Her adımda sondaki node\'u baştan aramak ise O(n²)\'dir.',
            'Putting the nodes into an array and linking them from both ends is also O(n) and easier to write, but needs O(n) extra memory. Searching for the last node from the start each time is O(n²).',
        ),
        js: `
function reorderList(head) {
    // {{0}}
    let slow = head
    let fast = head
    while (fast.next && fast.next.next) {
        slow = slow.next
        fast = fast.next.next
    }
    // {{1}}
    let node = slow.next
    slow.next = null
    let second = null
    while (node) {
        const next = node.next
        node.next = second
        second = node
        node = next
    }
    // {{2}}
    let first = head
    while (second) {
        const nextFirst = first.next
        const nextSecond = second.next
        first.next = second
        second.next = nextFirst
        first = nextFirst
        second = nextSecond
    }
}`,
        python: `
def reorder_list(head):
    # {{0}}
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next
    # {{1}}
    node, slow.next = slow.next, None
    second = None
    while node:
        following = node.next
        node.next = second
        second = node
        node = following
    # {{2}}
    first = head
    while second:
        next_first, next_second = first.next, second.next
        first.next = second
        second.next = next_first
        first, second = next_first, next_second`,
        java: `
class Solution {
    public void reorderList(ListNode head) {
        // {{0}}
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // {{1}}
        ListNode node = slow.next;
        slow.next = null;
        ListNode second = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = second;
            second = node;
            node = next;
        }
        // {{2}}
        ListNode first = head;
        while (second != null) {
            ListNode nextFirst = first.next;
            ListNode nextSecond = second.next;
            first.next = second;
            second.next = nextFirst;
            first = nextFirst;
            second = nextSecond;
        }
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
