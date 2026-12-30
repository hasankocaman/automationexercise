import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('countComponents', ['int', 'int[][]'], 'int')
const params = [{ name: 'n', type: 'json' }, { name: 'edges', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Number of Connected Components sorusunu tarayıcıda çöz: bir graph\'ın kaç ayrı parçadan oluştuğunu union-find ile bul ve dene.',
        'Solve Number of Connected Components in your browser: use union-find to count the separate parts of a graph and run real tests.',
    ),
    statement: t(
        'Kayıtlarda aynı kişiye ait olabilecek `n` hesap var, 0\'dan `n - 1`\'e kadar numaralı. `edges` içindeki her `[a, b]` çifti, iki hesabın aynı kişiye ait olduğunun kanıtıdır (örneğin aynı telefon numarası).\n\nKanıtlar zincirlenir: a ile b, b ile c aynı kişiyse a ile c de aynı kişidir. Toplam kaç **farklı kişi** olduğunu döndür.',
        'There are `n` accounts, numbered from 0 to `n - 1`, and some may belong to the same person. Each pair `[a, b]` in `edges` proves that two accounts belong to one person (for example, the same phone number).\n\nProofs form chains: if a and b are the same person and b and c are too, then so are a and c. Return how many **different people** there are.',
    ),
    qaContext: t(
        'Tekrarlanan müşteri kayıtlarını birleştiren bir özelliği test ederken zincir en önemli senaryodur: doğrudan bağlı olmayan iki kayıt, aradaki üçüncü yüzünden birleşmelidir.',
        'When you test a feature that merges duplicate customer records, the chain is the most important scenario: two records without a direct link must be merged because of a third one between them.',
    ),
    constraints: [
        t('1 ≤ n ≤ 20.000', '1 ≤ n ≤ 20,000'),
        t('0 ≤ edges uzunluğu ≤ 40.000', '0 ≤ length of edges ≤ 40,000'),
    ],
    targetComplexity: 'O(V + E)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Başta herkes kendi grubunda', 'At first everyone is in a group of their own'),
        t('Yolu kısalt: sonraki aramalar hızlansın', 'Shorten the path so later lookups are faster'),
        t('İki ayrı grup birleşti', 'Two separate groups were merged'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([5, [[0, 1], [1, 2], [3, 4]]], 2, t('zincir ve çift', 'a chain and a pair'), t('{0, 1, 2} ve {3, 4}', '{0, 1, 2} and {3, 4}')),
        example([4, []], 4, t('hiç kanıt yok: herkes ayrı', 'no proof: everyone is separate')),
        hidden([1, []], 1, t('tek hesap', 'single account')),
        hidden([3, [[0, 1], [1, 2], [2, 0]]], 1, t('döngü grubu iki kez azaltmaz', 'a cycle does not reduce the count twice')),
        hidden([4, [[0, 1], [2, 3], [1, 2]]], 1, t('iki grup sonradan birleşiyor', 'two groups are joined later')),
        hidden([6, [[5, 4], [4, 3]]], 4, t('bağlantısız hesaplar da sayılır', 'accounts without links count too')),
        hidden([3, [[0, 1], [1, 0]]], 2, t('aynı kanıt iki yönde verilmiş', 'the same proof is given in both directions')),
        hidden([7, [[0, 6], [1, 5], [2, 4]]], 4, t('ortadaki hesap tek başına', 'the account in the middle is alone')),
        generated(() => ({ args: [20_000, Array.from({ length: 19_999 }, (_, i) => [i, i + 1])], expected: 1 }), t('20.000 hesaplık zincir', 'a chain of 20,000 accounts')),
        generated(() => ({ args: [20_000, Array.from({ length: 19_990 }, (_, i) => [i, i + 10])], expected: 10 }), t('20.000 hesap, 10 kişi', '20,000 accounts, 10 people')),
    ],
    hints: [
        t('Başta n kişi olduğunu varsay. Bir kanıt bu sayıyı ne zaman azaltır, ne zaman azaltmaz?', 'Assume there are n people at first. When does a proof reduce this number and when does it not?'),
        t('Union-find (disjoint set) grupları hızlı birleştirir. Komşu listesi kurup BFS ya da DFS ile gezmek de olur.', 'Union-find (disjoint set) merges groups quickly. Building an adjacency list and walking it with BFS or DFS works too.'),
        t('Her hesap için bir temsilci tut. Kanıttaki iki hesabın temsilcilerini bul; farklıysa birini diğerine bağla ve sayacı bir azalt.', 'Keep a representative for each account. Find the representatives of the two accounts in a proof; if they differ, link one to the other and decrease the counter by one.'),
    ],
    solution: {
        approach: t(
            'Sayaç n ile başlar ve yalnızca iki farklı grup birleştiğinde azalır; döngüler ve tekrar eden kanıtlar bu yüzden sonucu bozmaz. Temsilciyi ararken yolu kısaltmak, işlemlerin pratikte sabit sürede bitmesini sağlar.',
            'The counter starts at n and only decreases when two different groups are merged, so cycles and repeated proofs do no harm. Shortening the path while looking up a representative makes the operations take practically constant time.',
        ),
        bruteForce: t(
            'Her kanıtta bütün hesapların grup numarasını güncellemek O(V · E) sürer: 20.000 hesaplık zincirde 400 milyon adım.',
            'Updating the group number of every account for each proof takes O(V · E): 400 million steps for a chain of 20,000 accounts.',
        ),
        js: `
function countComponents(n, edges) {
    const parent = Array.from({ length: n }, (_, i) => i) // {{0}}
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]] // {{1}}
            x = parent[x]
        }
        return x
    }
    let groups = n
    for (const [a, b] of edges) {
        const rootA = find(a)
        const rootB = find(b)
        if (rootA !== rootB) {
            parent[rootA] = rootB
            groups-- // {{2}}
        }
    }
    return groups
}`,
        python: `
def count_components(n, edges):
    parent = list(range(n))  # {{0}}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # {{1}}
            x = parent[x]
        return x

    groups = n
    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a != root_b:
            parent[root_a] = root_b
            groups -= 1  # {{2}}
    return groups`,
        java: `
class Solution {
    private int[] parent;

    public int countComponents(int n, int[][] edges) {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i; // {{0}}
        int groups = n;
        for (int[] edge : edges) {
            int rootA = find(edge[0]);
            int rootB = find(edge[1]);
            if (rootA != rootB) {
                parent[rootA] = rootB;
                groups--; // {{2}}
            }
        }
        return groups;
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // {{1}}
            x = parent[x];
        }
        return x;
    }
}`,
        time: 'O(V + E)',
        space: 'O(V)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
