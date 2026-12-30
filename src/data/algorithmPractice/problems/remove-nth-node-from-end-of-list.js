import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('removeNthFromEnd', ['ListNode', 'int'], 'ListNode')
const params = [{ name: 'head', type: 'list' }, { name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Remove Nth Node From End of List sorusunu tarayıcıda çöz: linked list\'te sondan n. node\'u tek geçişte sil ve testlerle dene.',
        'Solve Remove Nth Node From End of List in your browser: delete the nth node from the end in one pass and check it with real tests.',
    ),
    statement: t(
        'Bir test geçmişi linked list olarak tutuluyor: en eski çalıştırma başta, en yenisi sonda. Sondan `n`. çalıştırmanın hatalı kaydedildiği anlaşıldı ve silinmesi gerekiyor.\n\nSondan `n`. node\'u listeden çıkar ve listenin başını döndür. `n = 1` son node demektir. Silinecek node her zaman vardır.',
        'A test history is kept as a linked list: the oldest run first, the newest last. The `n`th run from the end turned out to be recorded incorrectly and has to be removed.\n\nRemove the `n`th node from the end and return the head of the list. `n = 1` means the last node. The node to remove always exists.',
    ),
    qaContext: t(
        '"İlk", "son" ve "tek" eleman, silme işlemi olan her ekranın zorunlu test case\'leridir. Bu soruda da hataların çoğu ortadaki node\'da değil, baştaki node silinirken çıkar.',
        'The first, the last and the only element are mandatory test cases for every screen with a delete action. Here too, most bugs do not appear in the middle but when the first node is removed.',
    ),
    constraints: [
        t('1 ≤ liste uzunluğu ≤ 40.000', '1 ≤ list length ≤ 40,000'),
        t('1 ≤ n ≤ liste uzunluğu', '1 ≤ n ≤ list length'),
    ],
    targetComplexity: 'O(L)',
    entry,
    params,
    returns: 'list',
    compare: 'list',
    comments: [
        t('Baş node silinirse de işe yarar', 'Also works when the head itself is removed'),
        t('Önce arayı n adım aç', 'First open a gap of n steps'),
        t('fast sona gelince slow, silinecek node\'un bir öncesindedir', 'When fast reaches the end, slow is right before the node to remove'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[11, 12, 13, 14, 15], 2], [11, 12, 13, 15], t('sondan ikinci', 'second from the end')),
        example([[11, 12, 13], 3], [12, 13], t('baş node siliniyor', 'the head is removed'), t('Sondan 3. node listenin başıdır', 'The 3rd node from the end is the head')),
        hidden([[8], 1], [], t('tek node\'lu liste boşalır', 'a list with one node becomes empty')),
        hidden([[1, 2], 1], [1], t('son node', 'last node')),
        hidden([[1, 2], 2], [2], t('iki node, baş siliniyor', 'two nodes, the head is removed')),
        hidden([[5, 5, 5, 5], 2], [5, 5, 5], t('bütün değerler aynı', 'all values are equal')),
        hidden([[9, 3, 9, 3], 3], [9, 9, 3], t('silinecek değer listede tekrar ediyor', 'the removed value appears again in the list')),
        hidden([[1, 2, 3, 4, 5, 6], 4], [1, 2, 4, 5, 6], t('ortadaki node', 'a node in the middle')),
        generated(() => {
            const values = Array.from({ length: 40_000 }, (_, i) => i)
            return { args: [values, 39_999], expected: values.filter((v) => v !== 1) }
        }, t('40.000 node', '40,000 nodes')),
    ],
    hints: [
        t('Listenin sonunu görmeden sondan saymak zordur. Aralarında sabit mesafe olan iki pointer bu sorunu nasıl çözer?', 'Counting from the end is hard before you have seen the end. How do two pointers with a fixed distance solve this?'),
        t('fast ve slow adında iki pointer ve başa eklenen geçici bir node (dummy) kullan. Dummy, baş node\'un silinmesini özel durum olmaktan çıkarır.', 'Use two pointers, fast and slow, and a temporary node (dummy) in front of the head. The dummy removes the special case of deleting the head.'),
        t('İkisini de dummy\'de başlat. fast\'i n adım ilerlet, sonra fast son node\'a gelene kadar ikisini birlikte yürüt. slow.next silinecek node\'dur; onu atla ve dummy.next\'i döndür.', 'Start both at the dummy. Move fast n steps, then move both until fast is on the last node. slow.next is the node to remove; skip it and return dummy.next.'),
    ],
    solution: {
        approach: t(
            'İki pointer arasında hep n adım vardır; öndeki son node\'a ulaştığında arkadaki, silinecek node\'un bir öncesinde durur. Dummy node sayesinde baş node\'un da bir öncesi vardır, bu yüzden tek bir silme satırı bütün durumlara yeter.',
            'There are always n steps between the two pointers; when the front one reaches the last node, the back one stands right before the node to remove. Thanks to the dummy, even the head has a predecessor, so one delete line covers every case.',
        ),
        bruteForce: t(
            'Önce listeyi sayıp sonra (uzunluk - n) adım yürümek de O(L) sürer ve doğrudur; yalnızca listeyi iki kez gezer.',
            'Counting the list first and then walking (length - n) steps is also O(L) and correct; it just walks the list twice.',
        ),
        js: `
function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0, head) // {{0}}
    let fast = dummy
    let slow = dummy
    for (let i = 0; i < n; i++) fast = fast.next // {{1}}
    while (fast.next) {
        fast = fast.next
        slow = slow.next
    }
    slow.next = slow.next.next // {{2}}
    return dummy.next
}`,
        python: `
def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)  # {{0}}
    fast = slow = dummy
    for _ in range(n):  # {{1}}
        fast = fast.next
    while fast.next:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next  # {{2}}
    return dummy.next`,
        java: `
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head); // {{0}}
        ListNode fast = dummy;
        ListNode slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next; // {{1}}
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next; // {{2}}
        return dummy.next;
    }
}`,
        time: 'O(L)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
