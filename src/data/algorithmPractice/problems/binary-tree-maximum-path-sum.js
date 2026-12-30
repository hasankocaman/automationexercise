import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('maxPathSum', ['TreeNode'], 'int')
const params = [{ name: 'root', type: 'tree' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Binary Tree Maximum Path Sum sorusunu tarayıcıda çöz: ağaçta toplamı en büyük olan yolu tek geçişte bul ve gerçek testlerle dene.',
        'Solve Binary Tree Maximum Path Sum in your browser: find the path with the largest sum in one traversal and check it with real tests.',
    ),
    statement: t(
        'Bir servis ağında her node bir servisin kazandırdığı ya da kaybettirdiği süreyi (ms) tutuyor. Negatif değer gecikme demek. En kazançlı rotayı arıyorsun.\n\n**Yol**, birbirine bağlı node\'lardan oluşur ve hiçbir node\'dan iki kez geçmez. Kökten geçmek ya da yaprakta bitmek zorunda değildir; bir node\'un solundan gelip sağına inebilir. En az bir node içeren yollar arasındaki en büyük toplamı döndür.',
        'In a tree of services each node holds the time (ms) the service saves or costs. A negative value means a delay. You are looking for the most profitable route.\n\nA **path** consists of connected nodes and never visits a node twice. It does not have to pass through the root or end at a leaf; it can come up from the left of a node and go down to its right. Return the largest sum among all paths with at least one node.',
    ),
    qaContext: t(
        'Bir fonksiyonun döndürdüğü değer ile kaydettiği değer farklı olabilir: burada her node üst tarafa "tek kol" bilgisini verirken cevabı ayrıca günceller. Yan etkisi olan kodu test ederken ikisini de doğrulamak gerekir.',
        'What a function returns and what it records can differ: here each node reports a "single arm" upwards while updating the answer separately. When testing code with side effects you have to verify both.',
    ),
    constraints: [
        t('1 ≤ node sayısı ≤ 10.000', '1 ≤ number of nodes ≤ 10,000'),
        t('-1.000 ≤ değer ≤ 1.000', '-1,000 ≤ value ≤ 1,000'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Zarar ettiren kolu alma', 'Do not take an arm that costs more than it gives'),
        t('Yol bu node\'da dönüyorsa iki kol da kullanılır', 'If the path turns at this node, both arms are used'),
        t('Yukarı yalnızca tek kol taşınabilir', 'Only one arm can continue upwards'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[5, 4, 8]], 17, t('yol kökten dönüyor', 'the path turns at the root'), t('4 + 5 + 8 = 17', '4 + 5 + 8 = 17')),
        example([[-20, 6, 30, null, null, 12, 9]], 51, t('en iyi yol kökten geçmiyor', 'the best path avoids the root'), t('12 + 30 + 9 = 51', '12 + 30 + 9 = 51')),
        example([[-7, -3, -8]], -3, t('tümü negatif', 'all negative'), t('En az bir node seçmek zorundasın', 'You must pick at least one node')),
        hidden([[-4]], -4, t('tek negatif node', 'single negative node')),
        hidden([[0, -1, -2]], 0, t('en iyi toplam 0', 'the best sum is 0')),
        hidden([[2, -1]], 2, t('zarar ettiren çocuk alınmaz', 'a costly child is left out')),
        hidden([[10, 5, 5, 20, 1, null, 7]], 47, t('yalnızca birer kol yukarı taşınabilir', 'only one arm per side can continue upwards')),
        hidden([[1, -2, 3, 9]], 11, t('negatif node\'un üzerinden geçmek kazandırır', 'passing through a negative node pays off')),
        hidden([[-1, 8, 9, -3, -4, -5, -6]], 16, t('negatif kökten geçen yol', 'a path through a negative root')),
        generated(() => ({ args: [Array(8_191).fill(1)], expected: 25 }), t('8.191 node\'lu dolu ağaç', 'full tree with 8,191 nodes')),
    ],
    hints: [
        t('Her yolun tam bir tane en üst node\'u vardır. Yolları bu node\'a göre düşün.', 'Every path has exactly one highest node. Think of paths by that node.'),
        t('Recursion ile her node\'dan aşağı inen en iyi tek kolu hesapla. Cevabı ise ayrı bir değişkende tut.', 'Use recursion to compute the best single arm going down from each node. Keep the answer in a separate variable.'),
        t('Sol ve sağ kolun değerini al, negatifse 0 say. En iyi cevabı node + sol + sağ ile karşılaştır. Yukarıya node + max(sol, sağ) döndür.', 'Get the left and right arms, treating negative ones as 0. Compare the best answer with node + left + right. Return node + max(left, right) upwards.'),
    ],
    solution: {
        approach: t(
            'Her node iki soruya cevap verir. Yol burada dönüyorsa toplam node + sol + sağ olur ve cevapla karşılaştırılır. Yol yukarı devam ediyorsa yalnızca bir kol taşınabilir, bu yüzden üst tarafa büyük kol döner. Cevabı 0\'dan başlatmak tümü negatif ağaçta yanlış sonuç verir.',
            'Each node answers two questions. If the path turns here, the sum is node + left + right and is compared with the answer. If the path continues upwards only one arm can be used, so the larger arm is returned. Starting the answer at 0 gives a wrong result for an all-negative tree.',
        ),
        bruteForce: t(
            'Her node için kollarını baştan hesaplamak, dolu ağaçta O(n log n), zincir gibi uzayan ağaçta O(n²) sürer.',
            'Recomputing the arms for every node takes O(n log n) on a full tree and O(n²) on a tree shaped like a chain.',
        ),
        js: `
function maxPathSum(root) {
    let best = -Infinity
    const arm = (node) => {
        if (!node) return 0
        const left = Math.max(0, arm(node.left)) // {{0}}
        const right = Math.max(0, arm(node.right))
        best = Math.max(best, node.val + left + right) // {{1}}
        return node.val + Math.max(left, right) // {{2}}
    }
    arm(root)
    return best
}`,
        python: `
def max_path_sum(root):
    best = root.val

    def arm(node):
        nonlocal best
        if node is None:
            return 0
        left = max(0, arm(node.left))  # {{0}}
        right = max(0, arm(node.right))
        best = max(best, node.val + left + right)  # {{1}}
        return node.val + max(left, right)  # {{2}}

    arm(root)
    return best`,
        java: `
class Solution {
    private int best = Integer.MIN_VALUE;

    public int maxPathSum(TreeNode root) {
        arm(root);
        return best;
    }

    private int arm(TreeNode node) {
        if (node == null) return 0;
        int left = Math.max(0, arm(node.left)); // {{0}}
        int right = Math.max(0, arm(node.right));
        best = Math.max(best, node.val + left + right); // {{1}}
        return node.val + Math.max(left, right); // {{2}}
    }
}`,
        time: 'O(n)',
        space: 'O(h)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
