import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('kthSmallest', ['TreeNode', 'int'], 'int')
const params = [{ name: 'root', type: 'tree' }, { name: 'k', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Kth Smallest Element in a BST sorusunu tarayıcıda çöz: arama ağacında k. küçük değeri inorder gezintiyle bul ve testlerle dene.',
        'Solve Kth Smallest Element in a BST in your browser: find the kth smallest value with an inorder traversal and check it with real tests.',
    ),
    statement: t(
        'Response time ölçümleri bir binary search tree\'de duruyor: her node\'un solunda daha küçük, sağında daha büyük değerler var. Rapor için "en hızlı `k`. ölçüm" gerekiyor.\n\nAğaçtaki `k`. en küçük değeri döndür. `k` 1\'den başlar: `k = 1` en küçük değerdir.',
        'Response time measurements are kept in a binary search tree: each node has smaller values on its left and larger ones on its right. The report needs the `k`th fastest measurement.\n\nReturn the `k`th smallest value of the tree. `k` starts at 1: `k = 1` is the smallest value.',
    ),
    qaContext: t(
        'Percentile hesabı bir sıralama sorusudur: 200 ölçümde p95, 190. küçük değerdir. Sayaçta bir kaymayı (0\'dan mı 1\'den mi başlıyor?) yakalamak için k = 1 ve k = n testleri yeterlidir.',
        'A percentile is a ranking question: with 200 measurements p95 is the 190th smallest value. To catch an off-by-one error (does it start at 0 or 1?), the tests k = 1 and k = n are enough.',
    ),
    constraints: [
        t('1 ≤ k ≤ node sayısı ≤ 10.000', '1 ≤ k ≤ number of nodes ≤ 10,000'),
        t('Bütün değerler birbirinden farklıdır', 'All values are different'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(h + k)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('En sola in: daha küçükler önce gelir', 'Go down to the left: smaller values come first'),
        t('Sıradaki en küçük değer', 'The next smallest value'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[40, 20, 60, 10, 30], 2], 20, t('ortadaki bir sıra', 'a rank in the middle'), t('Sıra: 10, 20, 30, 40, 60', 'Order: 10, 20, 30, 40, 60')),
        example([[40, 20, 60, 10, 30], 1], 10, t('k = 1: en küçük değer', 'k = 1: the smallest value')),
        hidden([[40, 20, 60, 10, 30], 5], 60, t('k = n: en büyük değer', 'k = n: the largest value')),
        hidden([[7], 1], 7, t('tek node', 'single node')),
        hidden([[1, null, 2, null, 3], 3], 3, t('yalnızca sağa giden ağaç', 'a tree that only goes right')),
        hidden([[3, 2, null, 1], 1], 1, t('yalnızca sola giden ağaç', 'a tree that only goes left')),
        hidden([[0, -5, 5, -8, -2], 3], -2, t('negatif değerler', 'negative values')),
        hidden([[50, 20, 80, 10, 40, null, null, null, null, 30], 3], 30, t('cevap bir sağ alt ağacın solunda', 'the answer is on the left inside a right subtree')),
        generated(() => {
            const n = 8_191
            const tree = Array(n)
            let value = 0
            const fill = (i) => { if (i < n) { fill(2 * i + 1); value += 1; tree[i] = value * 3; fill(2 * i + 2) } }
            fill(0)
            return { args: [tree, 8_000], expected: 24_000 }
        }, t('8.191 node', '8,191 nodes')),
    ],
    hints: [
        t('Binary search tree\'yi hangi sırayla gezersen değerler küçükten büyüğe gelir?', 'In which order do you have to walk a binary search tree so the values come from small to large?'),
        t('Inorder gezinti (sol, node, sağ) kullan. Bir stack ile yazarsan k. değerde hemen durabilirsin.', 'Use inorder traversal (left, node, right). Written with a stack, you can stop right at the kth value.'),
        t('Sola gidebildiğin kadar git ve geçtiğin node\'ları stack\'e koy. Stack\'ten bir node çıkar, k\'yı azalt; 0 olduysa cevap odur. Değilse sağ çocuğuna geç ve aynı adımları tekrarla.', 'Go left as far as possible, pushing the nodes you pass. Pop a node and decrease k; if it reaches 0 that is the answer. Otherwise move to its right child and repeat.'),
    ],
    solution: {
        approach: t(
            'Inorder gezinti, arama ağacının değerlerini artan sırada verir. Stack ile yazılan gezinti k. node\'u çıkardığı anda durur, yani ağacın tamamını okumaz: önce en sola inmek h, sonra k node saymak k adımdır.',
            'Inorder traversal yields the values of a search tree in increasing order. Written with a stack it stops as soon as the kth node is popped, so it does not read the whole tree: h steps to reach the far left and k steps to count.',
        ),
        bruteForce: t(
            'Bütün değerleri toplayıp sıralamak O(n log n) sürer ve ağacın zaten sıralı bir yapı olduğu bilgisini boşa harcar.',
            'Collecting and sorting all values takes O(n log n) and wastes the fact that the tree already is an ordered structure.',
        ),
        js: `
function kthSmallest(root, k) {
    const stack = []
    let node = root
    while (true) {
        while (node) { // {{0}}
            stack.push(node)
            node = node.left
        }
        node = stack.pop() // {{1}}
        if (--k === 0) return node.val
        node = node.right
    }
}`,
        python: `
def kth_smallest(root, k):
    stack = []
    node = root
    while True:
        while node:  # {{0}}
            stack.append(node)
            node = node.left
        node = stack.pop()  # {{1}}
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
        java: `
import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (true) {
            while (node != null) { // {{0}}
                stack.push(node);
                node = node.left;
            }
            node = stack.pop(); // {{1}}
            if (--k == 0) return node.val;
            node = node.right;
        }
    }
}`,
        time: 'O(h + k)',
        space: 'O(h)',
    },
    relatedSection: '3-binary-search-find-a-flaky',
}
