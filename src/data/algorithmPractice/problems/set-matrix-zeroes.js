import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('setZeroes', ['int[][]'], 'void')
const params = [{ name: 'matrix', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Set Matrix Zeroes sorusunu tarayıcıda çöz: 0 içeren satır ve sütunları ek matrix kurmadan yerinde sıfırla, gerçek testlerle dene.',
        'Solve Set Matrix Zeroes in your browser: zero out every row and column that contains a 0, in place, and check it with real tests.',
    ),
    statement: t(
        'Bir uyumluluk tablosunda satırlar browser\'ları, sütunlar özellikleri gösteriyor; hücrede o testin puanı var. Puanı 0 olan bir hücre, o browser\'ın ve o özelliğin bütün sonuçlarını geçersiz kılar.\n\n`matrix` içinde **başlangıçta** 0 olan her hücre için, hücrenin bulunduğu satırı ve sütunu tamamen 0 yap. Matrix\'i yerinde değiştir, bir şey döndürme. Sonradan yazdığın 0\'lar yeni satır ve sütunları sıfırlamamalı.',
        'In a compatibility table the rows are browsers and the columns are features; each cell holds a test score. A cell with score 0 invalidates all results of that browser and of that feature.\n\nFor every cell of `matrix` that is 0 **at the start**, set its whole row and column to 0. Change the matrix in place and return nothing. Zeros you write yourself must not clear further rows and columns.',
    ),
    qaContext: t(
        'Okurken değiştirilen veri, testlerde sık görülen bir hata kaynağıdır: listeyi gezerken aynı listeyi güncellersen kendi yazdığın değeri gerçek veri sanırsın. Bu soru "önce işaretle, sonra uygula" alışkanlığını kazandırır.',
        'Changing data while reading it is a common source of bugs in tests: if you update a list while walking it, you mistake your own writes for real data. This problem trains the habit of marking first and applying later.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 200', '1 ≤ rows, columns ≤ 200'),
        t('Değerler negatif olabilir', 'Values can be negative'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    output: 'arg0',
    compare: 'in-place',
    comments: [
        t('İlk satır ve sütun işaret alanı olacak: kendi 0\'larını önce not et', 'The first row and column will hold the marks: note their own zeros first'),
        t('İşaretle', 'Mark'),
        t('İşaretlere göre içeriyi sıfırla', 'Clear the inside based on the marks'),
        t('En son ilk satır ve sütun', 'The first row and column come last'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[5, 8, 2], [4, 0, 7], [1, 3, 6]]], [[5, 0, 2], [0, 0, 0], [1, 0, 6]], t('ortada tek sıfır', 'one zero in the center')),
        example([[[0, 4, 1], [6, 2, 0]]], [[0, 0, 0], [0, 0, 0]], t('iki sıfır bütün tabloyu kapatıyor', 'two zeros cover the whole table'), t('İki satırda da 0 var', 'Both rows contain a 0')),
        hidden([[[9]]], [[9]], t('tek hücre, sıfır yok', 'single cell without a zero')),
        hidden([[[0]]], [[0]], t('tek hücre, sıfır', 'single zero cell')),
        hidden([[[1, 2], [3, 4]]], [[1, 2], [3, 4]], t('sıfır yok: hiçbir şey değişmez', 'no zero: nothing changes')),
        hidden([[[3, 0, 5, 7]]], [[0, 0, 0, 0]], t('tek satır', 'single row')),
        hidden([[[3], [0], [5]]], [[0], [0], [0]], t('tek sütun', 'single column')),
        hidden([[[1, 0, 3], [4, 5, 6], [7, 8, 9]]], [[0, 0, 0], [4, 0, 6], [7, 0, 9]], t('sıfır ilk satırda, ilk sütun korunmalı', 'zero in the first row, the first column must survive')),
        hidden([[[1, 2, 3], [0, 5, 6], [7, 8, 9]]], [[0, 2, 3], [0, 0, 0], [0, 8, 9]], t('sıfır ilk sütunda, ilk satır korunmalı', 'zero in the first column, the first row must survive')),
        hidden([[[-1, -2, -3], [-4, -5, 0]]], [[-1, -2, 0], [0, 0, 0]], t('negatif değerler', 'negative values')),
        generated(() => {
            const zero = (r, c) => r % 40 === 7 && c % 50 === 11
            const build = (cell) => Array.from({ length: 200 }, (_, r) => Array.from({ length: 200 }, (_, c) => cell(r, c)))
            return {
                args: [build((r, c) => (zero(r, c) ? 0 : r + c + 1))],
                expected: build((r, c) => (r % 40 === 7 || c % 50 === 11 ? 0 : r + c + 1)),
            }
        }, t('200 × 200, en büyük boyut', '200 × 200, largest size')),
    ],
    hints: [
        t('Bir hücreyi 0 yaptığın anda onu gerçek 0\'lardan ayıramazsın. Yazmaya başlamadan önce neyi bilmen gerekir?', 'As soon as you write a 0 you cannot tell it from the original ones. What do you need to know before you start writing?'),
        t('Hangi satır ve sütunların sıfırlanacağını iki set\'te tutabilirsin. Ek bellek kullanmamak için bu işaretleri matrix\'in ilk satır ve sütununa da yazabilirsin.', 'You can keep the rows and columns to clear in two sets. To avoid extra memory, write those marks into the first row and the first column of the matrix.'),
        t('İlk geçişte 0 olan hücrelerin satır ve sütununu işaretle. İkinci geçişte satırı ya da sütunu işaretli olan her hücreyi 0 yap. İlk satır ve sütunu işaret için kullanıyorsan onların kendi durumunu ayrı sakla ve en son işle.', 'In the first pass mark the row and column of every 0. In the second pass set each cell to 0 if its row or column is marked. If you use the first row and column for marks, remember their own state separately and handle them last.'),
    ],
    solution: {
        approach: t(
            'İşaretler matrix\'in ilk satır ve sütununda tutulur, böylece ek bellek gerekmez. İlk satır ve sütunun kendisinde 0 olup olmadığı önceden iki değişkene yazılır. İç hücreler işaretlere göre sıfırlanır, ilk satır ve sütun en sona kalır; sırayı bozmak işaretleri siler.',
            'The marks are kept in the first row and column of the matrix, so no extra memory is needed. Whether the first row and column contain a 0 themselves is stored in two variables beforehand. The inner cells are cleared based on the marks, and the first row and column come last; changing this order destroys the marks.',
        ),
        bruteForce: t(
            'İki set (satırlar ve sütunlar) kullanmak daha okunurdur ve O(m + n) bellek harcar. Günlük kodda çoğu zaman doğru tercih budur.',
            'Using two sets (rows and columns) is easier to read and costs O(m + n) memory. In everyday code that is usually the right choice.',
        ),
        js: `
function setZeroes(matrix) {
    const rows = matrix.length
    const cols = matrix[0].length
    // {{0}}
    const firstRow = matrix[0].includes(0)
    const firstCol = matrix.some((row) => row[0] === 0)

    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
            if (matrix[r][c] === 0) matrix[r][0] = matrix[0][c] = 0 // {{1}}
        }
    }
    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
            if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0 // {{2}}
        }
    }
    // {{3}}
    if (firstRow) matrix[0].fill(0)
    if (firstCol) for (const row of matrix) row[0] = 0
}`,
        python: `
def set_zeroes(matrix):
    rows, cols = len(matrix), len(matrix[0])
    # {{0}}
    first_row = 0 in matrix[0]
    first_col = any(row[0] == 0 for row in matrix)

    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][c] == 0:  # {{1}}
                matrix[r][0] = matrix[0][c] = 0
    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][0] == 0 or matrix[0][c] == 0:  # {{2}}
                matrix[r][c] = 0
    # {{3}}
    if first_row:
        matrix[0][:] = [0] * cols
    if first_col:
        for row in matrix:
            row[0] = 0`,
        java: `
class Solution {
    public void setZeroes(int[][] matrix) {
        int rows = matrix.length;
        int cols = matrix[0].length;
        // {{0}}
        boolean firstRow = false;
        boolean firstCol = false;
        for (int c = 0; c < cols; c++) if (matrix[0][c] == 0) firstRow = true;
        for (int r = 0; r < rows; r++) if (matrix[r][0] == 0) firstCol = true;

        for (int r = 1; r < rows; r++) {
            for (int c = 1; c < cols; c++) {
                if (matrix[r][c] == 0) { // {{1}}
                    matrix[r][0] = 0;
                    matrix[0][c] = 0;
                }
            }
        }
        for (int r = 1; r < rows; r++) {
            for (int c = 1; c < cols; c++) {
                if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0; // {{2}}
            }
        }
        // {{3}}
        if (firstRow) for (int c = 0; c < cols; c++) matrix[0][c] = 0;
        if (firstCol) for (int r = 0; r < rows; r++) matrix[r][0] = 0;
    }
}`,
        time: 'O(m · n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
