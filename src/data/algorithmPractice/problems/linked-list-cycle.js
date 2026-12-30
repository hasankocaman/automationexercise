const range = (n) => Array.from({ length: n }, (_, i) => i)

/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: 'Linked List Cycle sorusunu tarayıcıda çöz: listede döngü olup olmadığını bul, gerçek testlerle dene, slow ve fast pointer\'ı öğren.',
        en: 'Solve Linked List Cycle in your browser: detect whether a linked list loops, run real tests and learn the slow and fast pointers.',
    },
    statement: {
        tr: 'Bir sayfanın redirect zinciri linked list olarak kaydedilmiş: her node bir sonraki adresi gösteriyor. Zincir ya bir yerde biter ya da daha önce uğradığı bir adrese dönüp sonsuza kadar sürer.\n\nİlk node `head` olarak veriliyor. `next` bağlantılarını izleyince daha önce görülmüş bir node\'a dönülüyorsa `true`, liste bitiyorsa `false` döndür.\n\nÖrneklerdeki `pos`, son node\'un hangi index\'e bağlandığını gösterir; -1 döngü olmadığı anlamına gelir. `pos` yalnızca listeyi kurmak için kullanılır ve fonksiyonuna verilmez.',
        en: 'The redirect chain of a page is recorded as a linked list: each node points to the next address. The chain either ends somewhere or returns to an address it already visited and goes on forever.\n\nYou are given the first node as `head`. Return `true` if following the `next` links leads back to a node you have already seen, and `false` if the list ends.\n\nIn the examples `pos` shows which index the last node connects to; -1 means there is no cycle. `pos` is only used to build the list and is not passed to your function.',
    },
    qaContext: {
        tr: 'ERR_TOO_MANY_REDIRECTS hatası tam olarak budur: login sayfası panele, panel login\'e yönlendirir. Aynı kontrol, sayfalar arasında dolaşan bir crawler testinin takılmasını da engeller.',
        en: 'This is exactly what ERR_TOO_MANY_REDIRECTS means: login redirects to the dashboard and the dashboard redirects to login. The same check keeps a crawler test from getting stuck.',
    },
    constraints: [
        { tr: '0 ≤ node sayısı ≤ 10.000', en: '0 ≤ number of nodes ≤ 10,000' },
        { tr: 'Farklı node\'lar aynı değeri taşıyabilir', en: 'Different nodes can hold the same value' },
        { tr: 'O(1) ek bellekle çözmeyi hedefle', en: 'Aim for O(1) extra memory' },
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: 'hasCycle',
        python: 'has_cycle',
        java: { class: 'Solution', methods: { hasCycle: { params: ['ListNode'], returns: 'boolean' } } },
    },
    params: [{ name: 'head', type: 'cycle-list' }],
    compare: 'exact',
    comments: [
        { tr: 'fast iki, slow bir adım ilerler', en: 'fast moves two steps, slow moves one' },
        { tr: 'Döngü varsa fast, slow\'u arkadan yakalar', en: 'In a cycle, fast catches slow from behind' },
        { tr: 'ListNode hazır: node.val ve node.next', en: 'ListNode is provided: node.val and node.next' },
    ],
    starter: {
        js: `
// {{2}}
function hasCycle(head) {
    // {{todo}}
}`,
        python: `
# {{2}}
def has_cycle(head):
    # {{todo}}
    pass`,
        java: `
// {{2}}
class Solution {
    public boolean hasCycle(ListNode head) {
        // {{todo}}
        return false;
    }
}`,
    },
    tests: [
        { args: [{ values: [8, 3, 5, 2], pos: 1 }], expected: true, visible: true, label: { tr: 'son node ortaya bağlı', en: 'the last node links to the middle' }, note: { tr: '2 değerli son node, index 1\'deki 3\'e geri döner', en: 'The last node (2) goes back to the 3 at index 1' } },
        { args: [{ values: [8, 3, 5], pos: -1 }], expected: false, visible: true, label: { tr: 'döngü yok', en: 'no cycle' } },
        { args: [{ values: [], pos: -1 }], expected: false, visible: false, label: { tr: 'boş liste', en: 'empty list' } },
        { args: [{ values: [1], pos: -1 }], expected: false, visible: false, label: { tr: 'tek node, döngü yok', en: 'single node, no cycle' } },
        { args: [{ values: [1], pos: 0 }], expected: true, visible: false, label: { tr: 'kendine bağlı tek node', en: 'single node linked to itself' } },
        { args: [{ values: [1, 2], pos: 0 }], expected: true, visible: false, label: { tr: 'son node head\'e bağlı', en: 'the last node links to head' } },
        { args: [{ values: [7, 7, 7, 7], pos: -1 }], expected: false, visible: false, label: { tr: 'aynı değerler ama döngü yok (değer değil node karşılaştırılmalı)', en: 'equal values but no cycle (compare nodes, not values)' } },
        { args: [{ values: [1, 2, 3], pos: 2 }], expected: true, visible: false, label: { tr: 'yalnızca son node kendine bağlı', en: 'only the last node links to itself' } },
        { make: () => ({ args: [{ values: range(10_000), pos: -1 }], expected: false }), visible: false, label: { tr: '10.000 node, döngü yok', en: '10,000 nodes, no cycle' } },
        { make: () => ({ args: [{ values: range(10_000), pos: 5000 }], expected: true }), visible: false, label: { tr: '10.000 node, ortadan başlayan döngü', en: '10,000 nodes, cycle starting in the middle' } },
    ],
    hints: [
        { tr: 'Döngü yoksa liste mutlaka biter. Döngü varsa hiç bitmez ama aynı node\'a yeniden gelirsin. Bunu nasıl fark edersin?', en: 'Without a cycle the list always ends. With one it never ends, but you come back to the same node. How would you notice that?' },
        { tr: 'Görülen node\'ları bir set\'te tutmak işe yarar. Ek bellek istemiyorsan farklı hızda yürüyen iki pointer kullan (slow ve fast).', en: 'Keeping visited nodes in a set works. To avoid extra memory, use two pointers that move at different speeds (slow and fast).' },
        { tr: 'İkisi de head\'den başlar. Her turda slow bir, fast iki node ilerler. fast sona ulaşırsa döngü yok, ikisi aynı node\'da buluşursa döngü var. İlerlemeden önce fast\'in ve fast.next\'in var olduğunu kontrol et.', en: 'Both start at head. Each round slow moves one node and fast moves two. If fast reaches the end there is no cycle; if they meet at the same node there is one. Check that fast and fast.next exist before moving.' },
    ],
    solution: {
        approach: {
            tr: 'İki pointer aynı yerden farklı hızla yürür. Liste biterse hızlı olan sona ulaşır. Döngü varsa ikisi de içinde kalır ve aralarındaki mesafe her turda bir azaldığı için mutlaka buluşurlar.',
            en: 'Two pointers walk from the same place at different speeds. If the list ends, the fast one reaches the end. If there is a cycle both stay inside it, and because the gap shrinks by one every round they are bound to meet.',
        },
        bruteForce: {
            tr: 'Görülen her node\'u bir set\'e eklemek aynı sürede çalışır ama O(n) ek bellek ister. Değerleri set\'e koymak ise yanlıştır: farklı node\'lar aynı değeri taşıyabilir.',
            en: 'Adding every visited node to a set takes the same time but needs O(n) extra memory. Putting values in the set is wrong: different nodes can hold the same value.',
        },
        js: `
function hasCycle(head) {
    let slow = head
    let fast = head
    while (fast && fast.next) {
        slow = slow.next // {{0}}
        fast = fast.next.next
        if (slow === fast) return true // {{1}}
    }
    return false
}`,
        python: `
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next  # {{0}}
        fast = fast.next.next
        if slow is fast:  # {{1}}
            return True
    return False`,
        java: `
class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next; // {{0}}
            fast = fast.next.next;
            if (slow == fast) return true; // {{1}}
        }
        return false;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
