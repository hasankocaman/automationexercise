import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('maxDepth', ['TreeNode'], 'int')
const params = [{ name: 'root', type: 'tree' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Maximum Depth of Binary Tree sorusunu tarayıcıda çöz: binary tree\'nin en derin yolunu recursion ile bul ve gerçek testlerle dene.',
        'Solve Maximum Depth of Binary Tree in your browser: find the longest path from root to leaf with recursion and check it with real tests.',
    ),
    statement: t(
        'Bir menü yapısı binary tree olarak tutuluyor: her menünün en fazla iki alt menüsü var. Kullanıcının en derindeki seçeneğe ulaşmak için kaç seviye geçtiğini öğrenmek istiyorsun.\n\n`root`\'tan en uzaktaki yaprağa giden yoldaki **node sayısını** döndür. Yalnızca kökten oluşan ağacın derinliği 1, boş ağacınki 0\'dır.',
        'A menu is stored as a binary tree: every menu has at most two submenus. You want to know how many levels a user passes to reach the deepest option.\n\nReturn the **number of nodes** on the path from `root` to the farthest leaf. A tree with only a root has depth 1 and an empty tree has depth 0.',
    ),
    qaContext: t(
        'DOM da bir ağaçtır. Çok derin iç içe geçmiş bir sayfa hem yavaş çizilir hem de kırılgan locator\'lara yol açar; derinliği ölçen küçük bir kontrol bunu erkenden yakalar.',
        'The DOM is a tree too. A very deeply nested page renders slowly and leads to fragile locators; a small check that measures depth catches this early.',
    ),
    constraints: [
        t('0 ≤ node sayısı ≤ 10.000', '0 ≤ number of nodes ≤ 10,000'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [t('Boş dalın derinliği 0', 'An empty branch has depth 0')],
    starter: starterFor(entry, params),
    tests: [
        example([[1, 2, 3, null, 4]], 3, t('derin dal ortada', 'the deep branch is in the middle'), t('1 → 2 → 4', '1 → 2 → 4')),
        example([[]], 0, t('boş ağaç', 'empty tree')),
        hidden([[9]], 1, t('yalnızca kök', 'only a root')),
        hidden([[1, 2]], 2, t('yalnızca sol çocuk', 'only a left child')),
        hidden([[1, null, 2, null, 3, null, 4]], 4, t('yalnızca sağa giden ağaç', 'a tree that only goes right')),
        hidden([[1, 2, 3, 4, 5, 6, 7]], 3, t('dolu ağaç', 'full tree')),
        hidden([[1, 2, 3, null, null, 4, null, null, 5]], 4, t('sağ dal daha derin', 'the right branch is deeper')),
        hidden([[0, 0, null, 0]], 3, t('değeri 0 olan node\'lar da sayılır', 'nodes with value 0 count too')),
        generated(() => ({ args: [Array.from({ length: 8_191 }, (_, i) => i)], expected: 13 }), t('8.191 node\'lu dolu ağaç', 'full tree with 8,191 nodes')),
        generated(() => ({ args: [[0, ...Array.from({ length: 499 }, (_, i) => [null, i]).flat()]], expected: 500 }), t('500 seviyelik zincir', 'a chain of 500 levels')),
    ],
    hints: [
        t('Alt ağaçların derinliğini bilseydin bütün ağacın derinliğini nasıl hesaplardın?', 'If you knew the depth of the subtrees, how would you compute the depth of the whole tree?'),
        t('Recursion burada doğal bir seçimdir: her node aynı soruyu iki çocuğuna sorar. Queue ile seviye seviye gezmek de olur.', 'Recursion is a natural fit: every node asks its two children the same question. Walking level by level with a queue works as well.'),
        t('Node yoksa 0 döndür. Varsa sol ve sağ derinliğin büyüğüne 1 ekle.', 'Return 0 if there is no node. Otherwise add 1 to the larger of the left and right depths.'),
    ],
    solution: {
        approach: t(
            'Bir ağacın derinliği, derin olan alt ağacından bir fazladır. Boş dalın 0 döndürmesi hem tek çocuklu node\'ları hem de boş ağacı ayrı bir kontrol yazmadan çözer. Recursion stack\'i ağacın yüksekliği (h) kadar büyür.',
            'The depth of a tree is one more than that of its deeper subtree. Returning 0 for an empty branch covers nodes with one child and the empty tree without extra checks. The recursion stack grows with the height (h) of the tree.',
        ),
        js: `
function maxDepth(root) {
    if (!root) return 0 // {{0}}
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}`,
        python: `
def max_depth(root):
    if root is None:  # {{0}}
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
        java: `
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0; // {{0}}
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
        time: 'O(n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
