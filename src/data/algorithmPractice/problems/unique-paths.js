import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('uniquePaths', ['int', 'int'], 'int')
const params = [{ name: 'm', type: 'json' }, { name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Unique Paths sorusunu tarayıcıda çöz: ızgarada yalnızca sağa ve aşağı giderek kaç farklı yol olduğunu bul ve testlerle dene.',
        'Solve Unique Paths in your browser: count the paths through a grid when you can only move right or down and check it with real tests.',
    ),
    statement: t(
        'Bir depo robotu, `m` satır ve `n` sütunluk bir alanın sol üst köşesinde duruyor. Hedefi sağ alt köşe ve her adımda yalnızca **sağa** ya da **aşağı** gidebiliyor.\n\nKaç farklı yol olduğunu döndür.',
        'A warehouse robot stands in the top left corner of an area with `m` rows and `n` columns. Its goal is the bottom right corner, and each step can only go **right** or **down**.\n\nReturn how many different paths there are.',
    ),
    qaContext: t(
        '17 × 17\'lik küçük bir alanda bile 600 milyon yol vardır. Her yolu denemek yerine her hücreyi ve her dönüşü en az bir kez kapsayan az sayıda yol seçersin; kapsam ölçütü seçmek tam olarak bu karardır.',
        'Even a small area of 17 × 17 has 600 million paths. Instead of trying them all you choose a few paths that cover every cell and every turn at least once; choosing a coverage criterion is exactly this decision.',
    ),
    constraints: [
        t('1 ≤ m, n ≤ 100', '1 ≤ m, n ≤ 100'),
        t('Cevap 32-bit tam sayıya sığar', 'The answer fits in a 32-bit integer'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('İlk satırdaki her hücreye tek yol var', 'There is one path to each cell in the first row'),
        t('Yukarıdan gelenler + soldan gelenler', 'Paths from above + paths from the left'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([3, 3], 6, t('3 × 3 alan', '3 × 3 area')),
        example([2, 5], 5, t('iki satır: aşağı inilecek sütunu seç', 'two rows: choose the column where you go down')),
        hidden([1, 1], 1, t('robot zaten hedefte', 'the robot is already at the goal')),
        hidden([1, 8], 1, t('tek satır', 'single row')),
        hidden([100, 1], 1, t('tek sütun', 'single column')),
        hidden([4, 5], 35, t('satır ve sütun sayısı farklı', 'different numbers of rows and columns')),
        hidden([5, 4], 35, t('satır ve sütun yer değiştirince sonuç aynı', 'swapping rows and columns gives the same result')),
        hidden([100, 3], 5_050, t('uzun ve dar alan', 'a long and narrow area')),
        generated(() => ({ args: [17, 17], expected: 601_080_390 }), t('büyük sonuç: her yolu saymak süreyi aşar', 'large result: counting each path runs out of time')),
    ],
    hints: [
        t('Hedef hücreye gelmeden hemen önce hangi iki hücrede olabilirsin?', 'In which two cells can you be right before you reach the goal?'),
        t('Her hücre için yol sayısını biriktir. Tek bir satır tutmak yeterlidir.', 'Collect the number of paths for each cell. Keeping a single row is enough.'),
        t('İlk satırı 1 ile doldur. Sonraki her satırda soldan sağa row[c] += row[c - 1] yap. Son hücre cevaptır.', 'Fill the first row with 1. For every further row go left to right and do row[c] += row[c - 1]. The last cell is the answer.'),
    ],
    solution: {
        approach: t(
            'Bir hücreye ya yukarıdan ya soldan gelinir, yani yol sayısı bu iki hücrenin toplamıdır. Tek satırlık array\'de row[c] güncellenmeden önce yukarıdaki, row[c - 1] ise soldaki hücrenin değeridir. Aynı sonuç kombinasyon formülüyle de bulunur, ama orada ara çarpımların taşmamasına dikkat etmek gerekir.',
            'A cell is entered from above or from the left, so its number of paths is the sum of those two cells. In the single-row array row[c] holds the value from above until it is updated and row[c - 1] the value from the left. A formula with combinations gives the same result, but there you must keep intermediate products from overflowing.',
        ),
        bruteForce: t(
            'Her adımda iki yöne de recursion yapmak yolları tek tek sayar; 17 × 17 alanda 600 milyondan fazla çağrı demektir.',
            'Recursing in both directions at each step counts the paths one by one: more than 600 million calls for a 17 × 17 area.',
        ),
        js: `
function uniquePaths(m, n) {
    const row = new Array(n).fill(1) // {{0}}
    for (let r = 1; r < m; r++) {
        for (let c = 1; c < n; c++) row[c] += row[c - 1] // {{1}}
    }
    return row[n - 1]
}`,
        python: `
def unique_paths(m, n):
    row = [1] * n  # {{0}}
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]  # {{1}}
    return row[-1]`,
        java: `
import java.util.Arrays;

class Solution {
    public int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1); // {{0}}
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) row[c] += row[c - 1]; // {{1}}
        }
        return row[n - 1];
    }
}`,
        time: 'O(m · n)',
        space: 'O(n)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
