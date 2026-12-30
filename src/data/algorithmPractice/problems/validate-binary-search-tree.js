import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('isValidBST', ['TreeNode'], 'boolean')
entry.python = 'is_valid_bst'
const params = [{ name: 'root', type: 'tree' }]
// 1..n değerli dengeli arama ağacı, seviye sırasıyla (n = 2^k - 1).
const balanced = (n) => {
    const out = Array(n)
    let value = 0
    const fill = (i) => { if (i < n) { fill(2 * i + 1); value += 1; out[i] = value; fill(2 * i + 2) } }
    fill(0)
    return out
}

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Validate Binary Search Tree sorusunu tarayıcıda çöz: ağacın sıralama kuralını her seviyede koruduğunu denetle ve testlerle dene.',
        'Solve Validate Binary Search Tree in your browser: check that a tree keeps its ordering rule at every level and run real tests.',
    ),
    statement: t(
        'Bir arama indeksi binary search tree olarak saklanıyor. İndeks bozulursa arama var olan kayıtları bulamaz; bu yüzden yapıyı doğrulaman gerekiyor.\n\nAğaç geçerliyse `true`, değilse `false` döndür. Geçerli olması için **her node\'da**:\n\n- Sol alt ağacın **bütün** değerleri node\'un değerinden küçük olmalı\n- Sağ alt ağacın **bütün** değerleri node\'un değerinden büyük olmalı\n\nEşit değere izin yoktur.',
        'A search index is stored as a binary search tree. If the index is damaged, searches miss existing records, so you need to validate its structure.\n\nReturn `true` if the tree is valid and `false` otherwise. To be valid, **every node** must satisfy:\n\n- **All** values of the left subtree are smaller than the value of the node\n- **All** values of the right subtree are larger than the value of the node\n\nEqual values are not allowed.',
    ),
    qaContext: t(
        'Yalnızca komşuya bakan kontrol, uzaktaki ihlali kaçırır: her adım tek başına doğru görünürken bütün yanlış olabilir. Uçtan uca testlerin, tek tek geçen birim testlerine rağmen gerekli olmasının nedeni de budur.',
        'A check that only looks at neighbours misses violations further away: every single step can look right while the whole is wrong. This is also why end-to-end tests are needed even when all unit tests pass.',
    ),
    constraints: [
        t('1 ≤ node sayısı ≤ 10.000', '1 ≤ number of nodes ≤ 10,000'),
        t('Değerler 32-bit tam sayıların tamamını kullanabilir', 'Values can use the full range of 32-bit integers'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Sınır yoksa null: gerçek bir değer sınır sanılmasın', 'null means no bound: a real value must not be mistaken for one'),
        t('Sola inince üst sınır, sağa inince alt sınır daralır', 'Going left tightens the upper bound, going right the lower one'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[50, 30, 70, 20, 40]], true, t('geçerli ağaç', 'valid tree')),
        example([[50, 30, 70, null, null, 45, 80]], false, t('ihlal iki seviye aşağıda', 'the violation is two levels down'), t('45, ebeveyni 70\'ten küçük ama 50\'nin sağında duruyor', '45 is smaller than its parent 70, but it sits to the right of 50')),
        example([[5, 5]], false, t('eşit değer geçersizdir', 'equal values are not valid')),
        hidden([[1]], true, t('tek node', 'single node')),
        hidden([[2, 3]], false, t('sol çocuk daha büyük', 'the left child is larger')),
        hidden([[2, null, 2]], false, t('sağda eşit değer', 'an equal value on the right')),
        hidden([[50, 30, 70, 20, 55]], false, t('sol dalda kökten büyük değer', 'a value larger than the root in the left branch')),
        hidden([[0, -1, 1]], true, t('0 ve negatif değerler', '0 and negative values')),
        hidden([[0, 1]], false, t('sınır 0 olduğunda da kontrol gerekir', 'the bound must be checked when it is 0 too')),
        hidden([[2147483647]], true, t('en büyük 32-bit değer', 'largest 32-bit value')),
        hidden([[-2147483648, null, 2147483647]], true, t('32-bit uç değerleri birlikte', 'both 32-bit extremes together')),
        generated(() => ({ args: [balanced(8_191)], expected: true }), t('8.191 node, geçerli', '8,191 nodes, valid')),
        generated(() => {
            const tree = balanced(8_191)
            tree[tree.length - 1] = 1 // en sağ yaprak kökten küçük
            return { args: [tree], expected: false }
        }, t('8.191 node, son yaprak bozuk', '8,191 nodes, the last leaf is wrong')),
    ],
    hints: [
        t('Bir node\'un uyması gereken kural yalnızca ebeveyninden değil, bütün atalarından gelir.', 'The rule a node must follow comes not only from its parent but from all its ancestors.'),
        t('Recursion ile her node\'a izin verilen aralığı (alt sınır, üst sınır) taşı. Alternatif: inorder gezintinin kesin artan olduğunu kontrol et.', 'Use recursion to pass down the allowed range (lower bound, upper bound). Alternative: check that the inorder traversal is strictly increasing.'),
        t('Kökte sınır yoktur. Değer sınırların dışındaysa ya da eşitse false. Sola inerken üst sınır, sağa inerken alt sınır node\'un değeri olur.', 'The root has no bounds. Return false if the value is outside the bounds or equal to one. Going left the value becomes the upper bound, going right the lower bound.'),
    ],
    solution: {
        approach: t(
            'Her node, atalarının belirlediği açık aralığın içinde olmalıdır. Aralık aşağı inerken daralır. "Sınır yok" bilgisini en küçük ya da en büyük tam sayıyla göstermek, ağaçta tam o değer bulunduğunda hata verir; Java\'da long ya da null kullanmak bunu önler.',
            'Each node must lie inside the open range set by its ancestors. The range gets tighter on the way down. Expressing "no bound" as the smallest or largest integer fails when the tree contains exactly that value; using long or null in Java avoids it.',
        ),
        bruteForce: t(
            'Her node\'u yalnızca çocuklarıyla karşılaştırmak kısa ama yanlıştır: iki seviye aşağıdaki ihlali göremez. Her node için alt ağaçların en küçüğünü ve en büyüğünü yeniden aramak doğrudur ama O(n²)\'ye kadar çıkar.',
            'Comparing each node only with its children is short but wrong: it cannot see a violation two levels down. Searching the minimum and maximum of the subtrees again for each node is correct but takes up to O(n²).',
        ),
        js: `
function isValidBST(root, low = null, high = null) { // {{0}}
    if (!root) return true
    if (low !== null && root.val <= low) return false
    if (high !== null && root.val >= high) return false
    // {{1}}
    return isValidBST(root.left, low, root.val) && isValidBST(root.right, root.val, high)
}`,
        python: `
def is_valid_bst(root, low=None, high=None):  # {{0}}
    if root is None:
        return True
    if low is not None and root.val <= low:
        return False
    if high is not None and root.val >= high:
        return False
    # {{1}}
    return is_valid_bst(root.left, low, root.val) and is_valid_bst(root.right, root.val, high)`,
        java: `
class Solution {
    public boolean isValidBST(TreeNode root) {
        return isValid(root, null, null); // {{0}}
    }

    private boolean isValid(TreeNode node, Integer low, Integer high) {
        if (node == null) return true;
        if (low != null && node.val <= low) return false;
        if (high != null && node.val >= high) return false;
        // {{1}}
        return isValid(node.left, low, node.val) && isValid(node.right, node.val, high);
    }
}`,
        time: 'O(n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
