import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('levelOrder', ['TreeNode'], 'List<List<Integer>>')
const params = [{ name: 'root', type: 'tree' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Binary Tree Level Order Traversal sorusunu tarayıcıda çöz: ağacı queue ile seviye seviye gez, her seviyeyi ayrı döndür ve dene.',
        'Solve Binary Tree Level Order Traversal in your browser: walk a tree level by level with a queue and check the result with real tests.',
    ),
    statement: t(
        'Bir organizasyon şeması binary tree olarak tutuluyor. Raporda her seviyenin ayrı bir satırda, **soldan sağa** listelenmesi isteniyor.\n\n`root` ağacının değerlerini seviye seviye döndür: ilk array yalnızca kökü, ikincisi onun çocuklarını, sonraki de torunlarını içersin. Boş ağaç için boş array döndür.',
        'An organization chart is stored as a binary tree. The report must list each level on its own line, from **left to right**.\n\nReturn the values of the tree `root` level by level: the first array contains only the root, the second its children, the next its grandchildren. Return an empty array for an empty tree.',
    ),
    qaContext: t(
        'Breadth-first gezinti, bir siteyi ana sayfadan başlayıp önce bir tık, sonra iki tık uzaktaki sayfalarla test etmenin yoludur. En çok kullanılan ekranlar böylece ilk dakikalarda kapsanır.',
        'Breadth-first traversal is how you test a site starting from the home page: first the pages one click away, then those two clicks away. The most used screens are covered within the first minutes.',
    ),
    constraints: [t('0 ≤ node sayısı ≤ 10.000', '0 ≤ number of nodes ≤ 10,000')],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [t('Bu seviyenin çocukları bir sonraki seviyeyi oluşturur', 'The children of this level form the next one')],
    starter: starterFor(entry, params),
    tests: [
        example([[8, 3, 10, null, 6, 9]], [[8], [3, 10], [6, 9]], t('eksik çocuklu ağaç', 'a tree with missing children'), t('6, 3\'ün sağ; 9, 10\'un sol çocuğu', '6 is the right child of 3 and 9 is the left child of 10')),
        example([[]], [], t('boş ağaç', 'empty tree')),
        hidden([[4]], [[4]], t('yalnızca kök', 'only a root')),
        hidden([[1, 2, null, 3]], [[1], [2], [3]], t('yalnızca sola giden ağaç', 'a tree that only goes left')),
        hidden([[1, 2, 3, 4, 5, 6, 7]], [[1], [2, 3], [4, 5, 6, 7]], t('dolu ağaç', 'full tree')),
        hidden([[1, 2, 3, null, null, null, 4, 5]], [[1], [2, 3], [4], [5]], t('soldaki dal erken bitiyor', 'the left branch ends early')),
        hidden([[0, 0, 0]], [[0], [0, 0]], t('0 değerleri atlanmamalı', 'zero values must not be skipped')),
        hidden([[-1, -2, -3]], [[-1], [-2, -3]], t('negatif değerler', 'negative values')),
        generated(() => ({
            args: [Array.from({ length: 8_191 }, (_, i) => i)],
            expected: Array.from({ length: 13 }, (_, d) => Array.from({ length: 2 ** d }, (_, i) => 2 ** d - 1 + i)),
        }), t('8.191 node, 13 seviye', '8,191 nodes, 13 levels')),
    ],
    hints: [
        t('Bir seviyeyi okurken bir sonraki seviyenin kimlerden oluştuğunu da öğrenirsin.', 'While reading one level you also learn who forms the next one.'),
        t('Breadth-first search: sıradaki node\'ları bir queue\'da ya da seviye listesinde tut.', 'Breadth-first search: keep the next nodes in a queue or a list per level.'),
        t('Kökü içeren bir listeyle başla. Liste boşalana kadar değerlerini sonuca ekle, bu node\'ların var olan çocuklarını soldan sağa yeni listeye topla ve listeyi onunla değiştir.', 'Start with a list that holds the root. Until the list is empty, add its values to the result, collect the existing children of these nodes from left to right in a new list, and replace the list with it.'),
    ],
    solution: {
        approach: t(
            'Her turda tam bir seviye işlenir: değerleri sonuca yazılır, çocukları bir sonraki turun listesi olur. Seviyeyi ayrı bir liste olarak tutmak, "bu seviye nerede bitiyor?" sorusunu ortadan kaldırır.',
            'Each round handles exactly one level: its values go to the result, and its children become the list for the next round. Keeping a level as its own list removes the question of where a level ends.',
        ),
        bruteForce: t(
            'Recursion ile derinlik bilgisini taşıyıp değeri result[depth] listesine eklemek de O(n) sürer ve doğrudur; gezinti sırası farklıdır ama sonuç aynı çıkar.',
            'Passing the depth through recursion and appending each value to result[depth] is also O(n) and correct; the visiting order differs, but the result is the same.',
        ),
        js: `
function levelOrder(root) {
    const result = []
    let level = root ? [root] : []
    while (level.length) {
        result.push(level.map((node) => node.val))
        // {{0}}
        level = level.flatMap((node) => [node.left, node.right]).filter(Boolean)
    }
    return result
}`,
        python: `
def level_order(root):
    result = []
    level = [root] if root else []
    while level:
        result.append([node.val for node in level])
        # {{0}}
        level = [child for node in level for child in (node.left, node.right) if child]
    return result`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        List<TreeNode> level = new ArrayList<>();
        if (root != null) level.add(root);
        while (!level.isEmpty()) {
            List<Integer> values = new ArrayList<>();
            List<TreeNode> next = new ArrayList<>(); // {{0}}
            for (TreeNode node : level) {
                values.add(node.val);
                if (node.left != null) next.add(node.left);
                if (node.right != null) next.add(node.right);
            }
            result.add(values);
            level = next;
        }
        return result;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
