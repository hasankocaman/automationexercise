import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('isSameTree', ['TreeNode', 'TreeNode'], 'boolean')
const params = [{ name: 'p', type: 'tree' }, { name: 'q', type: 'tree' }]
const full = (n) => Array.from({ length: n }, (_, i) => i % 97)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Same Tree sorusunu tarayıcıda çöz: iki binary tree\'nin hem yapısı hem değerleri aynı mı, recursion ile karşılaştır ve testlerle dene.',
        'Solve Same Tree in your browser: compare two binary trees for equal structure and equal values with recursion and run real tests.',
    ),
    statement: t(
        'Bir sayfanın iki sürümünden alınan bileşen ağaçlarını karşılaştırıyorsun: `p` eski sürüm, `q` yeni sürüm.\n\nİki ağacın **yapısı ve bütün değerleri** aynıysa `true`, aksi hâlde `false` döndür. Aynı değerlerin farklı tarafta (sol yerine sağ) durması farklılık sayılır. İki boş ağaç aynıdır.',
        'You are comparing the component trees of two versions of a page: `p` is the old version and `q` the new one.\n\nReturn `true` if both the **structure and all values** of the trees are equal, and `false` otherwise. Having the same value on the other side (right instead of left) counts as a difference. Two empty trees are equal.',
    ),
    qaContext: t(
        'Snapshot testlerinin yaptığı karşılaştırma budur. Yalnızca değerleri düz bir listeye çevirip kıyaslayan test, yeri değişen bir bileşeni göremez.',
        'This is the comparison behind snapshot tests. A test that flattens the values into a list and compares only that list cannot see a component that moved.',
    ),
    constraints: [
        t('0 ≤ her ağaçtaki node sayısı ≤ 10.000', '0 ≤ nodes in each tree ≤ 10,000'),
        t('Ağaçların derinliği en fazla 500', 'The depth of the trees is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('İkisi de bittiyse bu dal aynı', 'Both ended: this branch is equal'),
        t('Biri erken bitti ya da değer farklı', 'One ended early or the values differ'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[1, 2, 3], [1, 2, 3]], true, t('aynı ağaçlar', 'equal trees')),
        example([[1, 2], [1, null, 2]], false, t('aynı değer, farklı taraf', 'same value on the other side'), t('2 birinde solda, diğerinde sağda', '2 is on the left in one and on the right in the other')),
        hidden([[], []], true, t('iki boş ağaç', 'two empty trees')),
        hidden([[1], []], false, t('biri boş', 'one is empty')),
        hidden([[0], []], false, t('kökü 0 olan ağaç boş değildir', 'a tree with root 0 is not empty')),
        hidden([[1, 2, 3], [1, 3, 2]], false, t('çocuklar yer değiştirmiş', 'swapped children')),
        hidden([[5, 4, null, 3], [5, 4, null, null, 3]], false, t('fark en alt seviyede', 'the difference is at the lowest level')),
        hidden([[1, 1, 1], [1, 1]], false, t('bütün değerler aynı, node sayısı farklı', 'equal values, different node counts')),
        hidden([[-1, -2], [-1, -2]], true, t('negatif değerler', 'negative values')),
        generated(() => ({ args: [full(10_000), full(10_000)], expected: true }), t('10.000 node', '10,000 nodes')),
        generated(() => ({ args: [full(10_000), [...full(9_999), 98]], expected: false }), t('10.000 node, son node farklı', '10,000 nodes, the last one differs')),
    ],
    hints: [
        t('İki ağaç ne zaman aynıdır? Kökleri ve alt ağaçları üzerinden tarif et.', 'When are two trees equal? Describe it in terms of their roots and subtrees.'),
        t('İki ağacı aynı anda gezen recursive bir fonksiyon yaz.', 'Write a recursive function that walks both trees at the same time.'),
        t('İki node da yoksa true. Yalnızca biri yoksa ya da değerler farklıysa false. Aksi hâlde hem sol hem sağ alt ağaçlar aynı olmalı.', 'If both nodes are missing return true. If only one is missing or the values differ return false. Otherwise both the left and the right subtrees must be equal.'),
    ],
    solution: {
        approach: t(
            'İki ağaç birlikte gezilir ve ilk farkta durulur. "İkisi de boş" kontrolü "biri boş" kontrolünden önce gelir; sıralama değişirse boş dallar farklı sayılır.',
            'Both trees are walked together, stopping at the first difference. The "both empty" check comes before the "one empty" check; in the other order, empty branches would count as different.',
        ),
        js: `
function isSameTree(p, q) {
    if (!p && !q) return true // {{0}}
    if (!p || !q || p.val !== q.val) return false // {{1}}
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right)
}`,
        python: `
def is_same_tree(p, q):
    if p is None and q is None:  # {{0}}
        return True
    if p is None or q is None or p.val != q.val:  # {{1}}
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`,
        java: `
class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true; // {{0}}
        if (p == null || q == null || p.val != q.val) return false; // {{1}}
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}`,
        time: 'O(n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
