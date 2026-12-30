import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('climbStairs', ['int'], 'int')
const params = [{ name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Climbing Stairs sorusunu tarayıcıda çöz: bir ve ikişer adımlarla n basamağa kaç farklı yoldan çıkılır, dynamic programming ile bul.',
        'Solve Climbing Stairs in your browser: count the ways to reach step n with moves of one or two, using dynamic programming and real tests.',
    ),
    statement: t(
        '`n` basamaklı bir merdivenin başındasın. Her hamlede 1 ya da 2 basamak çıkabilirsin.\n\nEn üste **kaç farklı şekilde** çıkabileceğini döndür. Hamlelerin sırası önemlidir: önce 1 sonra 2 çıkmak ile önce 2 sonra 1 çıkmak iki ayrı yoldur.',
        'You stand at the bottom of a staircase with `n` steps. Each move takes you up 1 or 2 steps.\n\nReturn **how many different ways** there are to reach the top. The order of the moves matters: 1 then 2 and 2 then 1 are two different ways.',
    ),
    qaContext: t(
        'Aynı ekrana farklı uzunlukta adımlarla varılabiliyorsa yol sayısı hızla patlar: 45 adımda 1,8 milyardan fazla yol vardır. Bütün yolları test etmenin neden mümkün olmadığını bu sayı gösterir; o yüzden yolları değil, geçişleri kapsarsın.',
        'When a screen can be reached with steps of different sizes, the number of paths explodes: there are more than 1.8 billion for 45 steps. This number shows why testing every path is impossible, and why you cover transitions instead of paths.',
    ),
    constraints: [t('1 ≤ n ≤ 45', '1 ≤ n ≤ 45')],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Bir önceki ve şimdiki basamağa çıkış sayısı', 'Number of ways to reach the previous and the current step'),
        t('Son hamle ya 1 ya 2 basamaktı', 'The last move was either 1 or 2 steps'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([3], 3, t('üç basamak', 'three steps'), t('1+1+1, 1+2, 2+1', '1+1+1, 1+2, 2+1')),
        example([5], 8, t('beş basamak', 'five steps')),
        hidden([1], 1, t('en küçük n', 'smallest n')),
        hidden([2], 2, t('iki basamak: 1+1 ve 2', 'two steps: 1+1 and 2')),
        hidden([4], 5, t('dört basamak', 'four steps')),
        hidden([10], 89, t('on basamak', 'ten steps')),
        hidden([20], 10_946, t('yirmi basamak', 'twenty steps')),
        hidden([30], 1_346_269, t('otuz basamak', 'thirty steps')),
        generated(() => ({ args: [45], expected: 1_836_311_903 }), t('en büyük n: düz recursion süreyi aşar', 'largest n: plain recursion runs out of time')),
    ],
    hints: [
        t('En üst basamağa gelmeden hemen önce hangi basamaklarda olabilirdin?', 'On which steps could you have been right before reaching the top?'),
        t('Aynı alt soru defalarca hesaplanır. Sonuçları küçükten büyüğe biriktir (dynamic programming).', 'The same subproblem is computed many times. Build up the results from small to large (dynamic programming).'),
        t('ways(n) = ways(n - 1) + ways(n - 2). Bütün listeyi tutmana gerek yok; son iki değeri sakla ve her adımda kaydır.', 'ways(n) = ways(n - 1) + ways(n - 2). You do not need the whole list; keep the last two values and shift them at each step.'),
    ],
    solution: {
        approach: t(
            'n. basamağa son hamle ya n - 1\'den ya n - 2\'den gelir, bu yüzden iki sonucun toplamı cevabı verir. Küçükten başlayıp yalnızca son iki değeri tutmak O(n) zaman ve sabit bellek demektir.',
            'The last move to step n comes from n - 1 or n - 2, so the answer is the sum of those two results. Starting small and keeping only the last two values takes O(n) time and constant memory.',
        ),
        bruteForce: t(
            'Aynı bağıntıyı düz recursion ile yazmak alt soruları tekrar tekrar çözer ve üstel sürer; n = 45 için milyarlarca çağrı yapar.',
            'Writing the same relation as plain recursion solves the subproblems again and again and is exponential: billions of calls for n = 45.',
        ),
        js: `
function climbStairs(n) {
    let [previous, current] = [1, 1] // {{0}}
    for (let step = 2; step <= n; step++) {
        [previous, current] = [current, previous + current] // {{1}}
    }
    return current
}`,
        python: `
def climb_stairs(n):
    previous, current = 1, 1  # {{0}}
    for _ in range(2, n + 1):
        previous, current = current, previous + current  # {{1}}
    return current`,
        java: `
class Solution {
    public int climbStairs(int n) {
        int previous = 1; // {{0}}
        int current = 1;
        for (int step = 2; step <= n; step++) {
            int next = previous + current; // {{1}}
            previous = current;
            current = next;
        }
        return current;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
