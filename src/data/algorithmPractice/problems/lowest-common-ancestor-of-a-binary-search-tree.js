import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('lowestCommonAncestor', ['TreeNode', 'TreeNode', 'TreeNode'], 'TreeNode')
const params = [{ name: 'root', type: 'tree' }, { name: 'p', type: 'tree-node' }, { name: 'q', type: 'tree-node' }]
const TREE = [50, 30, 70, 20, 40, 60, 80, null, null, 35, 45]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Lowest Common Ancestor of a BST sorusunu tarayıcıda çöz: iki node\'un en yakın ortak atasını sıralama kuralıyla bul ve dene.',
        'Solve Lowest Common Ancestor of a BST in your browser: use the ordering rule to find the closest shared ancestor and run real tests.',
    ),
    statement: t(
        'Bir ürün kataloğu, id\'ye göre düzenlenmiş binary search tree olarak saklanıyor. İki ürünün hangi ortak dalda buluştuğunu arıyorsun.\n\n`p` ve `q`, ağacın içindeki iki **node**\'dur (değer değil, TreeNode). İkisini de altında barındıran **en alttaki** node\'u döndür. Bir node kendi kendisinin de atası sayılır: `p`, `q`\'nun üstündeyse cevap `p`\'dir.\n\nTestler, döndürdüğün node\'un değerini kontrol eder.',
        'A product catalog is stored as a binary search tree ordered by id. You want to know in which shared branch two products meet.\n\n`p` and `q` are two **nodes** of the tree (TreeNode objects, not values). Return the **lowest** node that has both of them below it. A node counts as its own ancestor: if `p` is above `q`, the answer is `p`.\n\nThe tests check the value of the node you return.',
    ),
    qaContext: t(
        'İki elemanı birden kapsayan en küçük bölümü bulmak, locator yazarken de yaptığın iştir: ortak ata doğru seçilirse sorgu hem kısa kalır hem de sayfanın geri kalanındaki değişikliklerden etkilenmez.',
        'Finding the smallest section that covers two elements is also what you do when writing locators: with the right common ancestor the query stays short and is not affected by changes elsewhere on the page.',
    ),
    constraints: [
        t('2 ≤ node sayısı ≤ 10.000', '2 ≤ number of nodes ≤ 10,000'),
        t('Bütün değerler birbirinden farklıdır', 'All values are different'),
        t('p ve q farklı node\'lardır ve ikisi de ağaçtadır', 'p and q are different nodes and both are in the tree'),
    ],
    targetComplexity: 'O(h)',
    entry,
    params,
    returns: 'tree-node',
    compare: 'exact',
    comments: [
        t('İkisi de küçükse solda, ikisi de büyükse sağda buluşurlar', 'Both smaller: they meet on the left; both larger: on the right'),
        t('Yollar burada ayrılıyor (ya da node bunlardan biri)', 'The paths split here (or the node is one of them)'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([TREE, 20, 45], 30, t('ortak ata sol dalda', 'the ancestor is in the left branch'), t('20 ve 45, 30\'un iki yanında', '20 and 45 are on the two sides of 30')),
        example([TREE, 40, 35], 40, t('node\'lardan biri diğerinin atası', 'one node is the ancestor of the other')),
        hidden([TREE, 20, 80], 50, t('kökte ayrılıyorlar', 'they split at the root')),
        hidden([TREE, 80, 60], 70, t('p, q\'dan büyük verilmiş', 'p is larger than q')),
        hidden([TREE, 50, 45], 50, t('p kökün kendisi', 'p is the root itself')),
        hidden([TREE, 35, 45], 40, t('en alttaki iki kardeş', 'two siblings at the lowest level')),
        hidden([[2, 1], 2, 1], 2, t('iki node\'lu ağaç', 'a tree with two nodes')),
        hidden([[0, -10, 10, -20, -5], -20, -5], -10, t('negatif değerler', 'negative values')),
        generated(() => ({
            args: [[0, ...Array.from({ length: 499 }, (_, i) => [null, i + 1]).flat()], 498, 300], expected: 300,
        }), t('500 seviyelik zincir', 'a chain of 500 levels')),
    ],
    hints: [
        t('Kökte dur ve p ile q\'nun değerlerine bak. İkisi de aynı taraftaysa ortak ata nerede olabilir?', 'Stand at the root and look at the values of p and q. If both are on the same side, where can the common ancestor be?'),
        t('Ağaç sıralı olduğu için tek bir pointer ile kökten aşağı inmek yeter; bütün ağacı gezmene gerek yok.', 'Because the tree is ordered, walking down from the root with one pointer is enough; you do not need to visit the whole tree.'),
        t('İkisi de node\'dan küçükse sola, ikisi de büyükse sağa git. Aksi hâlde yollar burada ayrılıyordur: bu node\'u döndür (değerini değil, kendisini).', 'If both are smaller than the node go left, if both are larger go right. Otherwise the paths split here: return this node (the node itself, not its value).'),
    ],
    solution: {
        approach: t(
            'p ile q aynı taraftayken ortak ata da o taraftadır. İlk ayrıldıkları node en alttaki ortak atadır; node, p ya da q\'nun kendisi olduğunda da ilerleme durur ve cevap yine doğrudur.',
            'As long as p and q are on the same side, their common ancestor is there too. The first node where they part is the lowest common ancestor; when the node is p or q itself, the walk stops as well and the answer is still correct.',
        ),
        bruteForce: t(
            'Kökten iki node\'a giden yolları ayrı ayrı çıkarıp son ortak node\'u almak da doğrudur ve sıralı olmayan ağaçta da çalışır, ama iki yolu saklamayı gerektirir.',
            'Recording the paths from the root to both nodes and taking the last shared node is also correct and works for unordered trees too, but both paths have to be stored.',
        ),
        js: `
function lowestCommonAncestor(root, p, q) {
    let node = root
    while (true) {
        // {{0}}
        if (p.val < node.val && q.val < node.val) node = node.left
        else if (p.val > node.val && q.val > node.val) node = node.right
        else return node // {{1}}
    }
}`,
        python: `
def lowest_common_ancestor(root, p, q):
    node = root
    while True:
        # {{0}}
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node  # {{1}}`,
        java: `
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode node = root;
        while (true) {
            // {{0}}
            if (p.val < node.val && q.val < node.val) node = node.left;
            else if (p.val > node.val && q.val > node.val) node = node.right;
            else return node; // {{1}}
        }
    }
}`,
        time: 'O(h)',
        space: 'O(1)',
    },
    relatedSection: '3-binary-search-find-a-flaky',
}
