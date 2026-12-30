// 9 seviyelik tam ağaç: her seviye kendi içinde ters döner.
const FULL_SIZE = 511
const fullTree = () => Array.from({ length: FULL_SIZE }, (_, i) => i)
const fullTreeInverted = () => {
    const out = []
    for (let start = 0, width = 1; start < FULL_SIZE; start += width, width *= 2) {
        for (let i = start + width - 1; i >= start; i--) out.push(i)
    }
    return out
}

/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: 'Invert Binary Tree sorusunu tarayıcıda çöz: ağacın sol ve sağ dallarını aynala, gerçek testlerle dene ve recursion\'ı pekiştir.',
        en: 'Solve Invert Binary Tree in your browser: mirror the left and right branches of a tree, run real tests and practice recursion.',
    },
    statement: {
        tr: 'Bir sayfanın yerleşimi binary tree olarak tutuluyor: her node\'un en fazla bir `left` ve bir `right` çocuğu var. Sayfa sağdan sola yazılan bir dilde açılınca bütün yerleşimin aynalanması gerekiyor.\n\nAğacın kökü `root` olarak veriliyor. Her node\'un sol ve sağ çocuğunu yer değiştir ve kökü döndür. Ağaç boşsa boş değer döndür (JavaScript ve Java\'da `null`, Python\'da `None`).\n\nÖrneklerde ağaç seviye seviye, soldan sağa yazılır; `null` o yerde çocuk olmadığını gösterir.',
        en: 'The layout of a page is kept as a binary tree: every node has at most one `left` and one `right` child. When the page opens in a right-to-left language, the whole layout has to be mirrored.\n\nYou are given the root as `root`. Swap the left and right child of every node and return the root. Return the empty value for an empty tree (`null` in JavaScript and Java, `None` in Python).\n\nIn the examples the tree is written level by level from left to right; `null` means there is no child in that place.',
    },
    qaContext: {
        tr: 'RTL (Arapça, İbranice) arayüz testinde kontrol edilen şey budur: menü sağa, ikon sola geçmiş mi? Yalnızca en üst seviyenin aynalanıp iç bileşenlerin unutulması sık görülen bir bug\'dır.',
        en: 'This is what you check when testing an RTL (Arabic, Hebrew) interface: did the menu move to the right and the icon to the left? Mirroring only the top level and forgetting the inner components is a common bug.',
    },
    constraints: [
        { tr: '0 ≤ node sayısı ≤ 511', en: '0 ≤ number of nodes ≤ 511' },
        { tr: 'Ağaç dengeli olmak zorunda değildir', en: 'The tree does not have to be balanced' },
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: 'invertTree',
        python: 'invert_tree',
        java: { class: 'Solution', methods: { invertTree: { params: ['TreeNode'], returns: 'TreeNode' } } },
    },
    params: [{ name: 'root', type: 'tree' }],
    returns: 'tree',
    compare: 'tree',
    comments: [
        { tr: 'Boş dal: yapılacak iş yok', en: 'Empty branch: nothing to do' },
        { tr: 'Çocukları aynala ve yer değiştir', en: 'Invert the children and swap them' },
        { tr: 'left değişmeden önce saklanmalı', en: 'left must be saved before it changes' },
        { tr: 'TreeNode hazır: node.val, node.left, node.right', en: 'TreeNode is provided: node.val, node.left, node.right' },
    ],
    starter: {
        js: `
// {{3}}
function invertTree(root) {
    // {{todo}}
}`,
        python: `
# {{3}}
def invert_tree(root):
    # {{todo}}
    pass`,
        java: `
// {{3}}
class Solution {
    public TreeNode invertTree(TreeNode root) {
        // {{todo}}
        return null;
    }
}`,
    },
    tests: [
        { args: [[6, 3, 9, 1, 4]], expected: [6, 9, 3, null, null, 4, 1], visible: true, label: { tr: 'iki seviye çocuk', en: 'two levels of children' }, note: { tr: '3 ile 9 yer değiştirir, 3\'ün altındaki 1 ile 4 de', en: '3 and 9 swap places, and so do 1 and 4 under the 3' } },
        { args: [[1, 2]], expected: [1, null, 2], visible: true, label: { tr: 'yalnızca sol çocuk', en: 'left child only' }, note: { tr: 'Sol çocuk sağa geçer, sol taraf boş kalır', en: 'The left child moves to the right and the left side becomes empty' } },
        { args: [[]], expected: [], visible: false, label: { tr: 'boş ağaç', en: 'empty tree' } },
        { args: [[1]], expected: [1], visible: false, label: { tr: 'tek node', en: 'single node' } },
        { args: [[1, 2, 3, 4, null, null, 5]], expected: [1, 3, 2, 5, null, null, 4], visible: false, label: { tr: 'iç seviyede eksik çocuklar', en: 'missing children on the inner level' } },
        { args: [[1, 2, null, 3, null, 4]], expected: [1, null, 2, null, 3, null, 4], visible: false, label: { tr: 'tek yöne uzayan ağaç', en: 'a tree that grows in one direction' } },
        { args: [[5, 5, 5, -1]], expected: [5, 5, 5, null, null, null, -1], visible: false, label: { tr: 'tekrarlı ve negatif değer', en: 'repeated and negative values' } },
        { make: () => ({ args: [fullTree()], expected: fullTreeInverted() }), visible: false, label: { tr: '9 seviyelik tam ağaç (511 node)', en: 'full tree with 9 levels (511 nodes)' } },
    ],
    hints: [
        { tr: 'Tek bir node için yapılacak iş çok küçük: iki çocuğu yer değiştir. Aynı iş altındaki her node için de geçerli.', en: 'The work for a single node is tiny: swap its two children. The same work applies to every node below it.' },
        { tr: 'Kendini alt dallar için çağıran bir fonksiyon (recursion) bu yapıya tam oturur. Recursion istemezsen node\'ları bir queue ile gezebilirsin.', en: 'A function that calls itself for the branches (recursion) fits this structure perfectly. Without recursion you can visit the nodes with a queue.' },
        { tr: 'Node boşsa hemen dön. Değilse sol ve sağ dalı aynalayıp sonuçlarını çapraz ata, sonra node\'u döndür. Atamayı sırayla yaparken eski left değerini kaybetmediğinden emin ol.', en: 'Return right away for an empty node. Otherwise invert both branches, assign the results crosswise and return the node. While assigning one after the other, make sure you do not lose the old left value.' },
    ],
    solution: {
        approach: {
            tr: 'Fonksiyon her node\'da aynı şeyi yapar: iki dalı kendisi için çağırır ve sonuçları çapraz bağlar. Boş dal durma koşuludur. Her node bir kez ziyaret edilir.',
            en: 'The function does the same thing at every node: it calls itself for both branches and links the results crosswise. An empty branch is the stop condition. Every node is visited once.',
        },
        js: `
function invertTree(root) {
    if (!root) return null // {{0}}
    // {{1}}
    const left = invertTree(root.left) // {{2}}
    root.left = invertTree(root.right)
    root.right = left
    return root
}`,
        python: `
def invert_tree(root):
    if root is None:  # {{0}}
        return None
    # {{1}}
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`,
        java: `
class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null; // {{0}}
        // {{1}}
        TreeNode left = invertTree(root.left); // {{2}}
        root.left = invertTree(root.right);
        root.right = left;
        return root;
    }
}`,
        time: 'O(n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
