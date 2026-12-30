import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('mergeTwoLists', ['ListNode', 'ListNode'], 'ListNode')
const params = [{ name: 'a', type: 'list' }, { name: 'b', type: 'list' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Merge Two Sorted Lists sorusunu tarayıcıda çöz: iki sıralı linked list\'i node\'ları yeniden bağlayarak birleştir ve testlerle dene.',
        'Solve Merge Two Sorted Lists in your browser: join two sorted linked lists by relinking their nodes and check it with real tests.',
    ),
    statement: t(
        'İki test sunucusu, log kayıtlarının zaman damgalarını artan sırada tutuyor. Her sunucunun kayıtları bir linked list: `a` ve `b`.\n\nİki listeyi tek bir **artan sıralı** linked list\'te birleştir ve başını (head) döndür. Yeni node oluşturmana gerek yok; var olanları yeniden bağlaman yeterli. Listelerden biri ya da ikisi boş olabilir.',
        'Two test servers keep the timestamps of their log entries in increasing order. The entries of each server form a linked list: `a` and `b`.\n\nMerge the two lists into one linked list in **increasing order** and return its head. You do not need to create new nodes; relinking the existing ones is enough. One or both lists can be empty.',
    ),
    qaContext: t(
        'İki servisin log\'larını tek zaman çizgisinde okumak, aralarındaki hatayı bulmanın ilk adımıdır. İkisi de zaten sıralıysa birleştirip baştan sıralamak gereksiz iştir.',
        'Reading the logs of two services on one timeline is the first step to finding a bug between them. When both are already sorted, joining and sorting again is wasted work.',
    ),
    constraints: [
        t('0 ≤ liste uzunluğu ≤ 20.000', '0 ≤ list length ≤ 20,000'),
        t('İki liste de artan sıralıdır, tekrar olabilir', 'Both lists are in increasing order and may contain repeats'),
    ],
    targetComplexity: 'O(n + m)',
    entry,
    params,
    returns: 'list',
    compare: 'list',
    comments: [
        t('Geçici baş: ilk node için özel durum gerekmez', 'Temporary head: no special case for the first node'),
        t('Biri bitti: kalan zaten sıralı, olduğu gibi bağla', 'One is finished: the rest is already sorted, attach it as it is'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[10, 30, 50], [20, 30, 60]], [10, 20, 30, 30, 50, 60], t('iç içe geçen değerler', 'interleaved values')),
        example([[], [5, 8]], [5, 8], t('bir liste boş', 'one list is empty')),
        hidden([[], []], [], t('iki liste de boş', 'both lists are empty')),
        hidden([[4], []], [4], t('ikinci liste boş', 'the second list is empty')),
        hidden([[7, 8, 9], [1, 2]], [1, 2, 7, 8, 9], t('ikinci listenin tamamı önce gelir', 'the whole second list comes first')),
        hidden([[1], [2, 3, 4, 5]], [1, 2, 3, 4, 5], t('uzunluklar çok farklı', 'very different lengths')),
        hidden([[2, 2], [2, 2, 2]], [2, 2, 2, 2, 2], t('bütün değerler aynı', 'all values are equal')),
        hidden([[-9, -3, 0], [-5, 4]], [-9, -5, -3, 0, 4], t('negatif değerler', 'negative values')),
        generated(() => ({
            args: [Array.from({ length: 20_000 }, (_, i) => 2 * i), Array.from({ length: 20_000 }, (_, i) => 2 * i + 1)],
            expected: Array.from({ length: 40_000 }, (_, i) => i),
        }), t('toplam 40.000 node: derin recursion stack\'i taşırır', '40,000 nodes in total: deep recursion overflows the stack')),
    ],
    hints: [
        t('Birleşik listenin ilk elemanı yalnızca iki yerden gelebilir. Hangi ikisi?', 'The first element of the merged list can come from only two places. Which two?'),
        t('Geçici bir baş node (dummy) ile başla ve listenin sonunu gösteren bir pointer tut. Böylece boş liste için ayrı kod yazmazsın.', 'Start with a temporary head (dummy) node and keep a pointer to the end of the list. Then you need no separate code for an empty list.'),
        t('İki liste de bitmediği sürece küçük olan node\'u sona bağla ve o listede ilerle. Biri bitince diğerinin kalanını tek seferde bağla. dummy.next\'i döndür.', 'While both lists have nodes, attach the smaller one to the end and advance in that list. When one is finished attach the rest of the other at once. Return dummy.next.'),
    ],
    solution: {
        approach: t(
            'İki listenin başları karşılaştırılır, küçük olan sonuca bağlanır ve o listede ilerlenir. Geçici baş node, sonucun ilk elemanını özel durum olmaktan çıkarır. Listelerden biri bittiğinde diğerinin kalanı zaten sıralı olduğu için tek bağlantıyla eklenir.',
            'The heads of both lists are compared, the smaller one is attached to the result, and that list advances. The temporary head removes the special case for the first element. When one list ends, the rest of the other is already sorted and is added with a single link.',
        ),
        bruteForce: t(
            'Bütün değerleri bir array\'e alıp sıralamak ve yeniden liste kurmak O((n + m) log(n + m)) sürer ve ek bellek ister. Recursive çözüm kısadır ama her node için bir çağrı açtığından uzun listelerde stack\'i taşırır.',
            'Collecting all values in an array, sorting them and building a new list takes O((n + m) log(n + m)) and extra memory. The recursive solution is short, but it opens one call per node and overflows the stack on long lists.',
        ),
        js: `
function mergeTwoLists(a, b) {
    const dummy = new ListNode() // {{0}}
    let tail = dummy
    while (a && b) {
        if (a.val <= b.val) {
            tail.next = a
            a = a.next
        } else {
            tail.next = b
            b = b.next
        }
        tail = tail.next
    }
    tail.next = a || b // {{1}}
    return dummy.next
}`,
        python: `
def merge_two_lists(a, b):
    dummy = tail = ListNode()  # {{0}}
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b  # {{1}}
    return dummy.next`,
        java: `
class Solution {
    public ListNode mergeTwoLists(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(); // {{0}}
        ListNode tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = a != null ? a : b; // {{1}}
        return dummy.next;
    }
}`,
        time: 'O(n + m)',
        space: 'O(1)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
