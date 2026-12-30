import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('cloneGraph', ['Node'], 'Node')
const params = [{ name: 'node', type: 'graph' }]
const sorted = (list) => [...list].sort((a, b) => a - b).join()
const same = (make, graph, ...rest) => make([graph], graph, ...rest)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Clone Graph sorusunu tarayıcıda çöz: döngü içeren bir graph\'ın bağımsız kopyasını çıkar, hiçbir node paylaşılmadığını testlerle dene.',
        'Solve Clone Graph in your browser: make an independent copy of a graph with cycles and let real tests check that no node is shared.',
    ),
    statement: t(
        'Bir uygulamanın ekranları ve aralarındaki geçişler graph olarak tutuluyor. Testin haritayı değiştirecek, ama orijinali bozulmamalı.\n\n`node` graph\'ın ilk node\'u. Her `Node`\'un bir `val` değeri ve komşu node\'larını tutan bir `neighbors` listesi var. Graph\'ın tamamının **derin kopyasını** çıkar ve ilk node\'un kopyasını döndür. Kopyada orijinal graph\'tan tek bir node bile bulunmamalı. `node` null ise null döndür.\n\nÖrneklerde graph, komşuluk listesi olarak yazılır: `i`. eleman, değeri `i + 1` olan node\'un komşularıdır.',
        'The screens of an application and the transitions between them are stored as a graph. Your test will modify the map, but the original must stay intact.\n\n`node` is the first node of the graph. Every `Node` has a value `val` and a list `neighbors` with its neighbouring nodes. Make a **deep copy** of the whole graph and return the copy of the first node. The copy must not contain a single node of the original. Return null if `node` is null.\n\nIn the examples a graph is written as an adjacency list: element `i` holds the neighbours of the node with value `i + 1`.',
    ),
    qaContext: t(
        'Paylaşılan test verisi en sinsi flaky nedenlerinden biridir: bir test nesneyi değiştirir, diğeri bozulmuş hâlini görür. Yüzeysel kopya (shallow copy) bunu çözmez, çünkü içteki nesneler hâlâ ortaktır.',
        'Shared test data is one of the sneakiest causes of flaky tests: one test changes an object and another sees the changed state. A shallow copy does not help, because the inner objects are still shared.',
    ),
    constraints: [
        t('0 ≤ node sayısı ≤ 2.000', '0 ≤ number of nodes ≤ 2,000'),
        t('Bağlantılar çift yönlüdür, graph bağlıdır ve döngü içerebilir', 'Edges go both ways; the graph is connected and may contain cycles'),
        t('Node değerleri benzersizdir', 'Node values are unique'),
    ],
    targetComplexity: 'O(V + E)',
    entry,
    params,
    returns: 'graph',
    compare: 'custom',
    // Orijinalle node paylaşımı motorda ayrıca denetlenir (graph-shared).
    check: ({ actual, expected }) => Array.isArray(actual) && actual.length === expected.length
        && actual.every((neighbors, i) => sorted(neighbors) === sorted(expected[i])),
    comments: [
        t('orijinal node -> kopyası; aynı zamanda "ziyaret edildi" kaydı', 'original node -> its copy; also the record of visited nodes'),
        t('İlk kez görülen komşu: kopyala ve sıraya al', 'A neighbour seen for the first time: copy it and queue it'),
        t('Kopyayı kopyaya bağla, orijinale değil', 'Link the copy to a copy, not to the original'),
    ],
    starter: starterFor(entry, params),
    tests: [
        same(example, [[2, 3], [1, 3], [1, 2]], t('üç ekranlı döngü', 'a cycle of three screens')),
        same(example, [], t('boş graph', 'empty graph'), t('node null gelir, null döndürülür', 'node is null and null is returned')),
        same(hidden, [[]], t('komşusu olmayan tek node', 'a single node without neighbours')),
        same(hidden, [[2], [1]], t('birbirine bağlı iki node', 'two connected nodes')),
        same(hidden, [[2], [1, 3], [2, 4], [3]], t('zincir', 'a chain')),
        same(hidden, [[2, 3, 4, 5], [1], [1], [1], [1]], t('yıldız: bir node hepsine bağlı', 'a star: one node linked to all')),
        same(hidden, [[2, 4], [1, 3], [2, 4], [1, 3]], t('dört node\'lu döngü: bir node\'a iki yoldan ulaşılır', 'a cycle of four: one node is reached in two ways')),
        same(hidden, [[1, 2], [1]], t('kendine bağlı node', 'a node linked to itself')),
        generated(() => {
            const n = 2_000
            const graph = Array.from({ length: n }, (_, i) => [((i + n - 1) % n) + 1, ((i + 1) % n) + 1])
            return { args: [graph], expected: graph }
        }, t('2.000 node\'lu halka: derin recursion Python\'da sınırı aşar', 'a ring of 2,000 nodes: deep recursion hits the limit in Python')),
    ],
    hints: [
        t('Döngü olduğu için aynı node\'a birden çok kez varırsın. İkinci gelişte yeni kopya açmamak için neyi hatırlaman gerekir?', 'Because of cycles you reach the same node several times. What do you have to remember so you do not create a second copy?'),
        t('Orijinal node\'dan kopyasına giden bir hash map ve BFS (ya da DFS) kullan.', 'Use a hash map from the original node to its copy, together with BFS (or DFS).'),
        t('İlk node\'u kopyala, map\'e yaz ve queue\'ya koy. Queue\'dan çıkan node\'un her komşusu için: map\'te yoksa kopyala ve queue\'ya ekle; sonra komşunun kopyasını, node\'un kopyasındaki neighbors listesine ekle.', 'Copy the first node, store it in the map and queue it. For each neighbour of a node taken from the queue: if it is not in the map, copy it and queue it; then add the copy of the neighbour to the neighbors list of the copied node.'),
    ],
    solution: {
        approach: t(
            'Hash map iki işi birden görür: hangi node\'ların gezildiğini tutar ve bağlantı kurarken doğru kopyayı verir. Her node bir kez, her bağlantı iki ucundan birer kez işlenir. Recursive DFS de çalışır, ama uzun zincirlerde Python\'ın recursion sınırına takılır.',
            'The hash map does two jobs: it records which nodes were visited and supplies the right copy when linking. Every node is processed once and every edge once from each end. A recursive DFS works too, but hits the recursion limit of Python on long chains.',
        ),
        js: `
function cloneGraph(node) {
    if (!node) return null
    const copies = new Map([[node, new Node(node.val)]]) // {{0}}
    const queue = [node]
    for (const current of queue) {
        for (const neighbor of current.neighbors) {
            if (!copies.has(neighbor)) { // {{1}}
                copies.set(neighbor, new Node(neighbor.val))
                queue.push(neighbor)
            }
            copies.get(current).neighbors.push(copies.get(neighbor)) // {{2}}
        }
    }
    return copies.get(node)
}`,
        python: `
from collections import deque


def clone_graph(node):
    if node is None:
        return None
    copies = {node: Node(node.val)}  # {{0}}
    queue = deque([node])
    while queue:
        current = queue.popleft()
        for neighbor in current.neighbors:
            if neighbor not in copies:  # {{1}}
                copies[neighbor] = Node(neighbor.val)
                queue.append(neighbor)
            copies[current].neighbors.append(copies[neighbor])  # {{2}}
    return copies[node]`,
        java: `
import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.Map;
import java.util.Queue;

class Solution {
    public Node cloneGraph(Node node) {
        if (node == null) return null;
        Map<Node, Node> copies = new HashMap<>(); // {{0}}
        copies.put(node, new Node(node.val));
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(node);
        while (!queue.isEmpty()) {
            Node current = queue.poll();
            for (Node neighbor : current.neighbors) {
                if (!copies.containsKey(neighbor)) { // {{1}}
                    copies.put(neighbor, new Node(neighbor.val));
                    queue.add(neighbor);
                }
                copies.get(current).neighbors.add(copies.get(neighbor)); // {{2}}
            }
        }
        return copies.get(node);
    }
}`,
        time: 'O(V + E)',
        space: 'O(V)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
