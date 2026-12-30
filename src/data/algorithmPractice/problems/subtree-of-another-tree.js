import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('isSubtree', ['TreeNode', 'TreeNode'], 'boolean')
const params = [{ name: 'root', type: 'tree' }, { name: 'sub', type: 'tree' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Subtree of Another Tree sorusunu tarayıcıda çöz: bir binary tree diğerinin içinde aynen geçiyor mu, recursion ile bul ve dene.',
        'Solve Subtree of Another Tree in your browser: check whether one binary tree appears unchanged inside another and run real tests.',
    ),
    statement: t(
        'Bir sayfanın bileşen ağacı `root`, aradığın bileşenin ağacı `sub`. Bileşenin sayfada **hiç değişmeden** yer alıp almadığını kontrol ediyorsun.\n\n`root` içinde öyle bir node varsa ki o node ve **altındaki her şey** `sub` ile birebir aynı, `true` döndür; yoksa `false`. Yalnızca üst kısmın uyuşması yetmez: eşleşen yerde fazladan çocuk olmamalı.',
        'The component tree of a page is `root`, and the tree of the component you are looking for is `sub`. You want to check whether the component appears on the page **unchanged**.\n\nReturn `true` if there is a node in `root` such that the node and **everything below it** are identical to `sub`, otherwise `false`. A match of only the upper part is not enough: there must be no extra children at the matching place.',
    ),
    qaContext: t(
        '"Bileşen sayfada var mı?" ile "bileşen sayfada doğru hâliyle mi var?" farklı testlerdir. İlki yalnızca kökü bulunca geçer, ikincisi içeriği de karşılaştırır.',
        '"Is the component on the page?" and "is the component on the page in its correct form?" are different tests. The first passes once the root is found, the second compares the content too.',
    ),
    constraints: [
        t('1 ≤ root node sayısı ≤ 5.000', '1 ≤ nodes in root ≤ 5,000'),
        t('1 ≤ sub node sayısı ≤ 1.000', '1 ≤ nodes in sub ≤ 1,000'),
        t('Değerler tekrar edebilir', 'Values can repeat'),
    ],
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Bu node\'dan başlayarak birebir aynı mı?', 'Is it identical starting at this node?'),
        t('Değilse çocuklarda ara', 'If not, search in the children'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[6, 4, 8, 1, 5], [4, 1, 5]], true, t('sol dalda eşleşme', 'a match in the left branch')),
        example([[6, 4, 8, 1, 5, null, null, null, null, 0], [4, 1, 5]], false, t('eşleşen yerde fazladan çocuk', 'an extra child at the matching place'), t('5\'in altında 0 olduğu için aynı değil', 'Not identical, because there is a 0 below 5')),
        hidden([[3], [3]], true, t('tek node, aynı', 'single node, equal')),
        hidden([[3], [4]], false, t('tek node, farklı', 'single node, different')),
        hidden([[1, 2, 3], [1, 2, 3]], true, t('ağacın tamamı eşleşiyor', 'the whole tree matches')),
        hidden([[1, 2, 3], [1, 2]], false, t('yalnızca üst kısım uyuşuyor', 'only the upper part matches')),
        hidden([[1, 1, null, 1, 2], [1, 1, 2]], true, t('kök değeri birden çok yerde: ilk aday yanlış', 'the root value appears several times: the first candidate is wrong')),
        hidden([[12], [2]], false, t('metin olarak içeren değer (12 ve 2)', 'a value that contains the other as text (12 and 2)')),
        hidden([[5, null, 7, 6], [7, null, 6]], false, t('çocuk ters tarafta', 'the child is on the other side')),
        generated(() => ({ args: [Array(4_095).fill(1), [...Array(511).fill(1), 2]], expected: false }), t('4.095 eş değerli node, eşleşme yok', '4,095 nodes with equal values and no match')),
    ],
    hints: [
        t('Soruyu ikiye böl: "bu iki ağaç birebir aynı mı?" ve "hangi node\'dan başlayarak bakmalıyım?"', 'Split the question in two: "are these two trees identical?" and "from which node should I look?"'),
        t('Same Tree sorusundaki karşılaştırmayı yardımcı fonksiyon olarak kullan ve root\'un her node\'u için çağır.', 'Use the comparison from Same Tree as a helper and call it for every node of root.'),
        t('root boşsa false. Bu node\'dan başlayan ağaç sub ile aynıysa true. Değilse aynı soruyu sol ve sağ çocuğa sor. Yardımcı fonksiyonda ikisi birden bitmeden eşleşme sayılmaz.', 'Return false if root is empty. Return true if the tree starting at this node equals sub. Otherwise ask the same question for the left and right child. In the helper, it only counts as a match when both end together.'),
    ],
    solution: {
        approach: t(
            'root\'un her node\'u aday başlangıçtır ve her adayda birebir karşılaştırma yapılır. Karşılaştırma çoğu node\'da ilk değerde biter; en kötü durumda süre O(m · n) olur. Ağaçları metne çevirip aramak doğrusal zamana iner, ama ayraç ve boş dal işareti konmazsa 12 içinde 2 bulunmuş sayılır.',
            'Every node of root is a possible start, and each candidate gets an exact comparison. Most comparisons end at the first value; the worst case is O(m · n). Turning the trees into text and searching is linear, but without separators and markers for empty branches a 2 would be found inside 12.',
        ),
        js: `
function isSubtree(root, sub) {
    if (!root) return false
    if (isSame(root, sub)) return true // {{0}}
    return isSubtree(root.left, sub) || isSubtree(root.right, sub) // {{1}}
}

function isSame(a, b) {
    if (!a || !b) return a === b
    return a.val === b.val && isSame(a.left, b.left) && isSame(a.right, b.right)
}`,
        python: `
def is_subtree(root, sub):
    if root is None:
        return False
    if is_same(root, sub):  # {{0}}
        return True
    return is_subtree(root.left, sub) or is_subtree(root.right, sub)  # {{1}}


def is_same(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and is_same(a.left, b.left) and is_same(a.right, b.right)`,
        java: `
class Solution {
    public boolean isSubtree(TreeNode root, TreeNode sub) {
        if (root == null) return false;
        if (isSame(root, sub)) return true; // {{0}}
        return isSubtree(root.left, sub) || isSubtree(root.right, sub); // {{1}}
    }

    private boolean isSame(TreeNode a, TreeNode b) {
        if (a == null || b == null) return a == b;
        return a.val == b.val && isSame(a.left, b.left) && isSame(a.right, b.right);
    }
}`,
        time: 'O(m · n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
