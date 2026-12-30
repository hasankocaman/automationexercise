import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('buildTree', ['int[]', 'int[]'], 'TreeNode')
const params = [{ name: 'preorder', type: 'json' }, { name: 'inorder', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Construct Binary Tree from Preorder and Inorder sorusunu tarayıcıda çöz: iki gezinti sırasından ağacı geri kur ve testlerle dene.',
        'Solve Construct Binary Tree from Preorder and Inorder in your browser: rebuild a tree from two traversals and verify it with real tests.',
    ),
    statement: t(
        'Bir ağacın kendisi kaybolmuş, geriye iki log kalmış. İkisi de aynı binary tree\'nin bütün değerlerini farklı sırada içeriyor:\n\n- `preorder`: önce node, sonra sol alt ağaç, sonra sağ alt ağaç\n- `inorder`: önce sol alt ağaç, sonra node, sonra sağ alt ağaç\n\nBütün değerler birbirinden farklı. Ağacı yeniden kur ve kökünü döndür.',
        'A tree was lost and only two logs remain. Both contain all values of the same binary tree in a different order:\n\n- `preorder`: first the node, then the left subtree, then the right subtree\n- `inorder`: first the left subtree, then the node, then the right subtree\n\nAll values are different. Rebuild the tree and return its root.',
    ),
    qaContext: t(
        'Tek başına yetmeyen iki kaynağı birleştirip gerçekte ne olduğunu bulmak, hata analizinin günlük işidir: uygulama log\'u "ne oldu" der, ağ kaydı "hangi sırayla" der.',
        'Combining two sources that are not enough on their own to find out what really happened is daily work in failure analysis: the application log tells you what happened, the network trace in which order.',
    ),
    constraints: [
        t('1 ≤ node sayısı ≤ 5.000', '1 ≤ number of nodes ≤ 5,000'),
        t('Bütün değerler birbirinden farklıdır', 'All values are different'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    returns: 'tree',
    compare: 'tree',
    comments: [
        t('değer -> inorder içindeki index', 'value -> index in inorder'),
        t('preorder\'da sıradaki değer bu alt ağacın köküdür', 'The next preorder value is the root of this subtree'),
        t('Önce sol: preorder de o sırayla ilerliyor', 'Left first: preorder continues in that order'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[5, 3, 8, 7, 9], [3, 5, 7, 8, 9]], [5, 3, 8, null, null, 7, 9], t('iki dallı ağaç', 'a tree with two branches'), t('Kök 5; inorder\'da solunda 3, sağında 7, 8, 9 var', 'The root is 5; in inorder 3 is on its left and 7, 8, 9 on its right')),
        example([[1, 2], [2, 1]], [1, 2], t('yalnızca sol çocuk', 'only a left child')),
        hidden([[1, 2], [1, 2]], [1, null, 2], t('yalnızca sağ çocuk', 'only a right child')),
        hidden([[-4], [-4]], [-4], t('tek node', 'single node')),
        hidden([[4, 3, 2, 1], [1, 2, 3, 4]], [4, 3, null, 2, null, 1], t('yalnızca sola giden ağaç', 'a tree that only goes left')),
        hidden([[1, 2, 3, 4], [1, 2, 3, 4]], [1, null, 2, null, 3, null, 4], t('yalnızca sağa giden ağaç', 'a tree that only goes right')),
        hidden([[10, 6, 9, 20, 15], [6, 9, 10, 15, 20]], [10, 6, 20, null, 9, 15], t('iki dalda da tek çocuk', 'a single child in both branches')),
        hidden([[0, -1, 5], [-1, 0, 5]], [0, -1, 5], t('0 ve negatif değerler', '0 and negative values')),
        generated(() => {
            // 0..n-1 değerli dolu ağaç: seviye sırası belli, iki gezinti ondan türer.
            const n = 4_095
            const pre = []
            const ino = []
            const walk = (i) => { if (i < n) { pre.push(i); walk(2 * i + 1); ino.push(i); walk(2 * i + 2) } }
            walk(0)
            return { args: [pre, ino], expected: Array.from({ length: n }, (_, i) => i) }
        }, t('4.095 node', '4,095 nodes')),
    ],
    hints: [
        t('preorder\'ın ilk değeri sana ne söyler? Aynı değerin inorder\'daki yeri ne söyler?', 'What does the first value of preorder tell you? And what does the position of that value in inorder tell you?'),
        t('Recursion ile alt ağaçları inorder aralıklarıyla tarif et. Değerin yerini hızlı bulmak için hash map kur.', 'Use recursion and describe subtrees by ranges of inorder. Build a hash map to find the position of a value quickly.'),
        t('preorder için ilerleyen tek bir index tut. (left, right) aralığı boşsa null döndür. Sıradaki değerle node oluştur, inorder\'daki yerini bul, önce solundaki sonra sağındaki aralığı kur.', 'Keep one advancing index for preorder. Return null for an empty (left, right) range. Create a node from the next value, find its position in inorder, then build the range on its left and after that the one on its right.'),
    ],
    solution: {
        approach: t(
            'preorder kökleri sırayla verir, inorder ise bir kökün soluna ve sağına kaç değer düştüğünü söyler. Aralıklarla çalışmak ve kökün yerini map\'ten okumak her node için sabit iş bırakır. Önce sol alt ağacı kurmak zorunludur; preorder index\'i bu sırayla ilerler.',
            'preorder delivers the roots one by one, while inorder tells how many values fall to the left and right of a root. Working with ranges and reading the position from a map leaves constant work per node. The left subtree must be built first, because the preorder index advances in that order.',
        ),
        bruteForce: t(
            'Her adımda kökü inorder içinde aramak ve array\'leri dilimleyerek kopyalamak daha kısadır, ama tek yöne uzayan ağaçta O(n²) sürer.',
            'Searching the root in inorder and slicing copies of the arrays at each step is shorter, but takes O(n²) for a tree that grows in one direction.',
        ),
        js: `
function buildTree(preorder, inorder) {
    const position = new Map(inorder.map((value, i) => [value, i])) // {{0}}
    let next = 0
    const build = (left, right) => {
        if (left > right) return null
        const node = new TreeNode(preorder[next++]) // {{1}}
        const middle = position.get(node.val)
        node.left = build(left, middle - 1) // {{2}}
        node.right = build(middle + 1, right)
        return node
    }
    return build(0, inorder.length - 1)
}`,
        python: `
def build_tree(preorder, inorder):
    position = {value: i for i, value in enumerate(inorder)}  # {{0}}
    values = iter(preorder)

    def build(left, right):
        if left > right:
            return None
        node = TreeNode(next(values))  # {{1}}
        middle = position[node.val]
        node.left = build(left, middle - 1)  # {{2}}
        node.right = build(middle + 1, right)
        return node

    return build(0, len(inorder) - 1)`,
        java: `
import java.util.HashMap;
import java.util.Map;

class Solution {
    private final Map<Integer, Integer> position = new HashMap<>(); // {{0}}
    private int[] preorder;
    private int next = 0;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder;
        for (int i = 0; i < inorder.length; i++) position.put(inorder[i], i);
        return build(0, inorder.length - 1);
    }

    private TreeNode build(int left, int right) {
        if (left > right) return null;
        TreeNode node = new TreeNode(preorder[next++]); // {{1}}
        int middle = position.get(node.val);
        node.left = build(left, middle - 1); // {{2}}
        node.right = build(middle + 1, right);
        return node;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
