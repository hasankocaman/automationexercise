import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('validTree', ['int', 'int[][]'], 'boolean')
const params = [{ name: 'n', type: 'json' }, { name: 'edges', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Graph Valid Tree sorusunu tarayıcıda çöz: verilen bağlantılar döngüsüz ve tek parça bir ağaç mı, bul ve gerçek testlerle dene.',
        'Solve Graph Valid Tree in your browser: decide whether the given edges form one connected graph without cycles and run real tests.',
    ),
    statement: t(
        'Bir ağ test ortamında 0\'dan `n - 1`\'e kadar numaralanmış `n` cihaz var. `edges` içindeki her `[a, b]` çifti, iki cihaz arasındaki çift yönlü kabloyu gösterir.\n\nKurulum ancak bir **ağaç** oluşturuyorsa geçerli:\n\n- Bütün cihazlar birbirine ulaşabilmeli (ağ tek parça olmalı)\n- Hiç döngü olmamalı\n\nKurulum geçerliyse `true`, değilse `false` döndür.',
        'A network test environment has `n` devices numbered from 0 to `n - 1`. Each pair `[a, b]` in `edges` is a cable that connects two devices in both directions.\n\nThe setup is valid only if it forms a **tree**:\n\n- All devices can reach each other (the network is in one piece)\n- There is no cycle\n\nReturn `true` if the setup is valid and `false` otherwise.',
    ),
    qaContext: t(
        'İki koşulu olan bir kuralda, her koşulu tek başına bozan ayrı bir test gerekir. Yalnızca döngüyü deneyen test paketi, kopuk bir ağı "geçerli" sayan kodu yakalayamaz.',
        'A rule with two conditions needs a separate test that breaks each one alone. A suite that only tries cycles cannot catch code that accepts a disconnected network.',
    ),
    constraints: [
        t('1 ≤ n ≤ 20.000', '1 ≤ n ≤ 20,000'),
        t('0 ≤ edges uzunluğu ≤ 40.000', '0 ≤ length of edges ≤ 40,000'),
        t('Aynı kablo iki kez verilmez, cihaz kendisine bağlanmaz', 'No cable is listed twice and no device is connected to itself'),
    ],
    targetComplexity: 'O(V + E)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Ağaçta tam n - 1 bağlantı olur: azı kopuk, fazlası döngü', 'A tree has exactly n - 1 edges: fewer means disconnected, more means a cycle'),
        t('Sayı tuttuğuna göre bütün cihazlara ulaşmak yeterli', 'With the right count, reaching every device is enough'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([5, [[0, 1], [0, 2], [2, 3], [2, 4]]], true, t('geçerli ağaç', 'valid tree')),
        example([4, [[0, 1], [1, 2], [2, 0]]], false, t('döngü var ve 3 numaralı cihaz kopuk', 'a cycle, and device 3 is disconnected'), t('Bağlantı sayısı n - 1 = 3 olsa da geçersiz', 'Invalid even though there are n - 1 = 3 edges')),
        example([4, [[0, 1], [2, 3]]], false, t('iki ayrı parça', 'two separate parts')),
        hidden([1, []], true, t('tek cihaz', 'single device')),
        hidden([2, []], false, t('bağlantısız iki cihaz', 'two devices without a cable')),
        hidden([2, [[1, 0]]], true, t('iki cihaz, bir kablo', 'two devices, one cable')),
        hidden([3, [[0, 1], [1, 2], [0, 2]]], false, t('bağlı ama döngülü', 'connected, but with a cycle')),
        hidden([6, [[0, 1], [1, 2], [3, 4], [4, 5], [5, 3]]], false, t('döngü, 0\'dan ulaşılamayan parçada', 'the cycle is in a part that 0 cannot reach')),
        generated(() => ({ args: [20_000, Array.from({ length: 19_999 }, (_, i) => [i + 1, i])], expected: true }), t('20.000 cihazlık zincir', 'a chain of 20,000 devices')),
        generated(() => ({ args: [20_000, [...Array.from({ length: 19_998 }, (_, i) => [i, i + 1]), [0, 19_998]]], expected: false }), t('20.000 cihaz: büyük döngü ve kopuk son cihaz', '20,000 devices: a large cycle and a disconnected last one')),
    ],
    hints: [
        t('n cihazı döngüsüz ve tek parça bağlamak için tam kaç kablo gerekir?', 'Exactly how many cables connect n devices in one piece without a cycle?'),
        t('Bağlantı sayısını kontrol ettikten sonra tek bir BFS ya da DFS yeter. Union-find de iyi bir seçenektir.', 'After checking the number of edges, one BFS or DFS is enough. Union-find is a good option too.'),
        t('edges uzunluğu n - 1 değilse false. Komşu listesini kur, 0\'dan başlayıp ulaşılan cihazları işaretle. İşaretlenen cihaz sayısı n ise true.', 'Return false if the length of edges is not n - 1. Build the adjacency list, start at 0 and mark every device you reach. Return true if n devices are marked.'),
    ],
    solution: {
        approach: t(
            'Bir graph\'ın bağlı olması, döngüsüz olması ve n - 1 bağlantı içermesi koşullarından ikisi doğruysa üçüncüsü de doğrudur. Sayıyı bir satırda kontrol edip bağlılığı tek geziyle doğrulamak bu yüzden yeterlidir; döngüyü ayrıca aramak gerekmez.',
            'Of the three conditions "connected", "no cycle" and "n - 1 edges", any two imply the third. Checking the count in one line and connectivity with one traversal is therefore enough; there is no need to look for a cycle separately.',
        ),
        js: `
function validTree(n, edges) {
    if (edges.length !== n - 1) return false // {{0}}
    const neighbors = Array.from({ length: n }, () => [])
    for (const [a, b] of edges) {
        neighbors[a].push(b)
        neighbors[b].push(a)
    }
    const seen = new Set([0])
    for (const device of seen) {
        for (const next of neighbors[device]) seen.add(next)
    }
    return seen.size === n // {{1}}
}`,
        python: `
def valid_tree(n, edges):
    if len(edges) != n - 1:  # {{0}}
        return False
    neighbors = [[] for _ in range(n)]
    for a, b in edges:
        neighbors[a].append(b)
        neighbors[b].append(a)

    seen = {0}
    stack = [0]
    while stack:
        for device in neighbors[stack.pop()]:
            if device not in seen:
                seen.add(device)
                stack.append(device)
    return len(seen) == n  # {{1}}`,
        java: `
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

class Solution {
    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false; // {{0}}
        List<List<Integer>> neighbors = new ArrayList<>();
        for (int i = 0; i < n; i++) neighbors.add(new ArrayList<>());
        for (int[] edge : edges) {
            neighbors.get(edge[0]).add(edge[1]);
            neighbors.get(edge[1]).add(edge[0]);
        }
        boolean[] seen = new boolean[n];
        seen[0] = true;
        int reached = 1;
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        while (!stack.isEmpty()) {
            for (int device : neighbors.get(stack.pop())) {
                if (seen[device]) continue;
                seen[device] = true;
                reached++;
                stack.push(device);
            }
        }
        return reached == n; // {{1}}
    }
}`,
        time: 'O(V + E)',
        space: 'O(V + E)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
