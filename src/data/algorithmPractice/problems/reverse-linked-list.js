const ascending = (n) => Array.from({ length: n }, (_, i) => i + 1)

/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: 'Reverse Linked List sorusunu tarayıcıda çöz: tek yönlü listeyi ters çevir, gerçek testlerle dene, üç pointer yaklaşımını öğren.',
        en: 'Solve Reverse Linked List in your browser: reverse a singly linked list, run real tests and learn the three pointer approach.',
    },
    statement: {
        tr: 'Bir testin adımları tek yönlü bir linked list olarak tutuluyor; her node bir sonrakini gösteriyor. Cleanup sırasında adımları sondan başa geri alman gerekiyor.\n\nListenin ilk node\'u `head` olarak veriliyor. Listeyi ters çevir ve yeni ilk node\'u döndür. Liste boşsa `head` boş gelir (JavaScript ve Java\'da `null`, Python\'da `None`).',
        en: 'The steps of a test are kept in a singly linked list; each node points to the next one. During cleanup you need to undo the steps from last to first.\n\nYou are given the first node as `head`. Reverse the list and return the new first node. For an empty list `head` is empty (`null` in JavaScript and Java, `None` in Python).',
    },
    qaContext: {
        tr: 'Test verisini oluşturduğun sırayla silersen foreign key hatası alırsın: önce siparişi, sonra kullanıcıyı silmek gerekir. Teardown, setup\'ın ters sırasıdır.',
        en: 'Deleting test data in the order you created it causes foreign key errors: the order must go before the user. Teardown is setup in reverse.',
    },
    constraints: [
        { tr: '0 ≤ node sayısı ≤ 500', en: '0 ≤ number of nodes ≤ 500' },
        { tr: 'Yeni liste oluşturmadan, bağlantıları değiştirerek çözmeyi hedefle', en: 'Aim to change the links instead of building a new list' },
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: 'reverseList',
        python: 'reverse_list',
        java: { class: 'Solution', methods: { reverseList: { params: ['ListNode'], returns: 'ListNode' } } },
    },
    params: [{ name: 'head', type: 'list' }],
    returns: 'list',
    compare: 'list',
    comments: [
        { tr: 'Bağlantıyı değiştirmeden önce devamını sakla', en: 'Save the rest before changing the link' },
        { tr: 'Oku geriye çevir', en: 'Turn the arrow around' },
        { tr: 'ListNode hazır: node.val ve node.next', en: 'ListNode is provided: node.val and node.next' },
    ],
    starter: {
        js: `
// {{2}}
function reverseList(head) {
    // {{todo}}
}`,
        python: `
# {{2}}
def reverse_list(head):
    # {{todo}}
    pass`,
        java: `
// {{2}}
class Solution {
    public ListNode reverseList(ListNode head) {
        // {{todo}}
        return null;
    }
}`,
    },
    tests: [
        { args: [[4, 7, 1]], expected: [1, 7, 4], visible: true, label: { tr: 'üç node', en: 'three nodes' }, note: { tr: '4 → 7 → 1 listesi 1 → 7 → 4 olur', en: '4 → 7 → 1 becomes 1 → 7 → 4' } },
        { args: [[10, 20]], expected: [20, 10], visible: true, label: { tr: 'iki node', en: 'two nodes' } },
        { args: [[]], expected: [], visible: false, label: { tr: 'boş liste', en: 'empty list' } },
        { args: [[5]], expected: [5], visible: false, label: { tr: 'tek node', en: 'single node' } },
        { args: [[2, 2, 3]], expected: [3, 2, 2], visible: false, label: { tr: 'tekrar eden değer', en: 'repeated value' } },
        { args: [[-1, 0, -3]], expected: [-3, 0, -1], visible: false, label: { tr: 'negatif ve sıfır', en: 'negatives and zero' } },
        { args: [[1, 2, 1]], expected: [1, 2, 1], visible: false, label: { tr: 'tersi kendisiyle aynı liste', en: 'a list equal to its reverse' } },
        { make: () => ({ args: [ascending(500)], expected: ascending(500).reverse() }), visible: false, label: { tr: '500 node', en: '500 nodes' } },
    ],
    hints: [
        { tr: 'Değerlerin yerini değiştirmen gerekmiyor. Her node\'un gösterdiği yön tersine dönerse liste de ters döner.', en: 'You do not need to move the values. If every node points the other way, the list is reversed.' },
        { tr: 'Tek geçişte üç pointer yeter: önceki, şimdiki ve sonraki. Sonrakini saklamazsan bağlantıyı çevirdiğin an listenin devamını kaybedersin.', en: 'Three pointers in one pass are enough: previous, current and next. If you do not save next, you lose the rest of the list the moment you turn the link.' },
        { tr: 'previous boş, current = head ile başla. current boşalana kadar: next\'i sakla, current.next\'i previous yap, previous\'ı current\'a, current\'ı saklanan next\'e taşı. Sonunda previous yeni head\'dir.', en: 'Start with previous empty and current = head. Until current is empty: save next, set current.next to previous, move previous to current and current to the saved next. In the end previous is the new head.' },
    ],
    solution: {
        approach: {
            tr: 'Liste bir kez gezilir. Her node\'da önce devamı saklanır, sonra node\'un oku bir öncekine çevrilir. Gezinti bittiğinde son görülen node yeni head olur.',
            en: 'Walk the list once. At each node save the rest first, then turn its arrow to the previous node. When the walk ends, the last node seen is the new head.',
        },
        bruteForce: {
            tr: 'Değerleri bir array\'e alıp ters sırada yeni liste kurmak da O(n) sürer ama O(n) ek bellek ister.',
            en: 'Copying the values into an array and building a new list in reverse is also O(n) in time, but needs O(n) extra memory.',
        },
        js: `
function reverseList(head) {
    let previous = null
    let current = head
    while (current) {
        const next = current.next // {{0}}
        current.next = previous // {{1}}
        previous = current
        current = next
    }
    return previous
}`,
        python: `
def reverse_list(head):
    previous = None
    current = head
    while current:
        following = current.next  # {{0}}
        current.next = previous  # {{1}}
        previous = current
        current = following
    return previous`,
        java: `
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode previous = null;
        ListNode current = head;
        while (current != null) {
            ListNode next = current.next; // {{0}}
            current.next = previous; // {{1}}
            previous = current;
            current = next;
        }
        return previous;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
