import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('canFinish', ['int', 'int[][]'], 'boolean')
const params = [{ name: 'n', type: 'json' }, { name: 'requires', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Course Schedule sorusunu tarayıcıda çöz: ön koşullar arasında döngü var mı, topological sort ile bul ve gerçek testlerle dene.',
        'Solve Course Schedule in your browser: detect a cycle among prerequisites with topological sort and check your code with real tests.',
    ),
    statement: t(
        'Bir pipeline\'da 0\'dan `n - 1`\'e kadar numaralanmış `n` job var. `requires` içindeki her `[a, b]` çifti, `a` job\'ının başlaması için önce `b` job\'ının bitmesi gerektiğini söyler.\n\nBütün job\'lar bir sırayla tamamlanabiliyorsa `true` döndür. Job\'lar birbirini bekleyip kilitleniyorsa `false` döndür.',
        'A pipeline has `n` jobs numbered from 0 to `n - 1`. Each pair `[a, b]` in `requires` says that job `b` must finish before job `a` can start.\n\nReturn `true` if all jobs can be completed in some order. Return `false` if jobs wait for each other and block forever.',
    ),
    qaContext: t(
        'CI araçları pipeline dosyasını kabul etmeden önce tam olarak bu kontrolü yapar: "needs" zincirinde döngü varsa hiçbir job başlayamaz. Birbirine bağımlı testler de aynı nedenle paralel koşamaz.',
        'CI tools run exactly this check before accepting a pipeline file: with a cycle in the "needs" chain no job can start. Tests that depend on each other cannot run in parallel for the same reason.',
    ),
    constraints: [
        t('1 ≤ n ≤ 20.000', '1 ≤ n ≤ 20,000'),
        t('0 ≤ requires uzunluğu ≤ 40.000, çiftler farklıdır', '0 ≤ length of requires ≤ 40,000, all pairs are different'),
        t('Bir job kendisini de bekleyebilir; bu bir döngüdür', 'A job may wait for itself; that is a cycle'),
    ],
    targetComplexity: 'O(V + E)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Kaç ön koşul daha bekleniyor?', 'How many prerequisites are still missing?'),
        t('Beklemeyen job\'lar hemen başlayabilir', 'Jobs that wait for nothing can start right away'),
        t('Döngüdekiler hiçbir zaman sıraya giremez', 'Jobs on a cycle never enter the queue'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([4, [[1, 0], [2, 0], [3, 1], [3, 2]]], true, t('iki koldan birleşen sıra', 'two branches that join again'), t('Örnek sıra: 0, 1, 2, 3', 'One possible order: 0, 1, 2, 3')),
        example([3, [[0, 1], [1, 2], [2, 0]]], false, t('üç job birbirini bekliyor', 'three jobs wait for each other')),
        hidden([1, []], true, t('tek job', 'single job')),
        hidden([5, []], true, t('ön koşul yok', 'no prerequisites')),
        hidden([1, [[0, 0]]], false, t('kendisini bekleyen job', 'a job that waits for itself')),
        hidden([2, [[0, 1], [1, 0]]], false, t('karşılıklı bekleme', 'two jobs wait for each other')),
        hidden([5, [[1, 0], [3, 2], [4, 3], [2, 4]]], false, t('döngü ayrı bir parçada', 'the cycle is in a separate part')),
        hidden([4, [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3]]], true, t('aynı job\'a birden çok yol döngü değildir', 'several paths to one job are not a cycle')),
        generated(() => ({ args: [20_000, Array.from({ length: 19_999 }, (_, i) => [i, i + 1])], expected: true }), t('20.000 job\'lık zincir', 'a chain of 20,000 jobs')),
        generated(() => ({ args: [20_000, Array.from({ length: 20_000 }, (_, i) => [i, (i + 1) % 20_000])], expected: false }), t('20.000 job\'lık döngü', 'a cycle of 20,000 jobs')),
    ],
    hints: [
        t('Hiçbir şeyi beklemeyen job\'ları hemen bitir. Sonra kimler serbest kalır?', 'Finish the jobs that wait for nothing. Who becomes free next?'),
        t('Topological sort (Kahn): her job için bekleyen ön koşul sayısını ve o job\'a bağlı olanların listesini tut.', 'Topological sort (Kahn): keep for each job the number of missing prerequisites and the list of jobs that depend on it.'),
        t('Sayısı 0 olanları queue\'ya koy. Çıkan her job için ona bağlı olanların sayısını azalt, 0\'a inenleri ekle. İşlenen job sayısı n\'e ulaşırsa döngü yoktur.', 'Queue the jobs whose count is 0. For each job you take out, decrease the count of its dependents and add those that reach 0. If the number of processed jobs reaches n there is no cycle.'),
    ],
    solution: {
        approach: t(
            'Bekleyen ön koşulu kalmayan job\'lar sırayla işlenir ve kendilerine bağlı olanları serbest bırakır. Döngüdeki job\'ların sayacı hiçbir zaman 0\'a inmez, bu yüzden işlenen job sayısı n\'den küçük kalır. Queue kullanmak, uzun zincirlerde recursion sınırına takılmayı da önler.',
            'Jobs without missing prerequisites are processed in turn and release the jobs that depend on them. The counter of a job on a cycle never reaches 0, so fewer than n jobs are processed. Using a queue also avoids hitting the recursion limit on long chains.',
        ),
        bruteForce: t(
            'Her turda bütün listeyi tarayıp başlayabilecek bir job aramak O(V · E) sürer: 20.000 job\'lık zincirde yüz milyonlarca kontrol.',
            'Scanning the whole list each round for a job that can start takes O(V · E): hundreds of millions of checks for a chain of 20,000 jobs.',
        ),
        js: `
function canFinish(n, requires) {
    const waiting = new Array(n).fill(0) // {{0}}
    const dependents = Array.from({ length: n }, () => [])
    for (const [job, before] of requires) {
        waiting[job]++
        dependents[before].push(job)
    }
    const queue = []
    for (let job = 0; job < n; job++) if (waiting[job] === 0) queue.push(job) // {{1}}
    for (const done of queue) {
        for (const job of dependents[done]) {
            if (--waiting[job] === 0) queue.push(job)
        }
    }
    return queue.length === n // {{2}}
}`,
        python: `
def can_finish(n, requires):
    waiting = [0] * n  # {{0}}
    dependents = [[] for _ in range(n)]
    for job, before in requires:
        waiting[job] += 1
        dependents[before].append(job)

    queue = [job for job in range(n) if waiting[job] == 0]  # {{1}}
    for done in queue:
        for job in dependents[done]:
            waiting[job] -= 1
            if waiting[job] == 0:
                queue.append(job)
    return len(queue) == n  # {{2}}`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    public boolean canFinish(int n, int[][] requires) {
        int[] waiting = new int[n]; // {{0}}
        List<List<Integer>> dependents = new ArrayList<>();
        for (int i = 0; i < n; i++) dependents.add(new ArrayList<>());
        for (int[] pair : requires) {
            waiting[pair[0]]++;
            dependents.get(pair[1]).add(pair[0]);
        }
        List<Integer> queue = new ArrayList<>();
        for (int job = 0; job < n; job++) if (waiting[job] == 0) queue.add(job); // {{1}}
        for (int i = 0; i < queue.size(); i++) {
            for (int job : dependents.get(queue.get(i))) {
                if (--waiting[job] == 0) queue.add(job);
            }
        }
        return queue.size() == n; // {{2}}
    }
}`,
        time: 'O(V + E)',
        space: 'O(V + E)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
