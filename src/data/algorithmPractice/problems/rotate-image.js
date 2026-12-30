const rotated = (matrix) => matrix.map((row, i) => row.map((_, j) => matrix[matrix.length - 1 - j][i]))
const grid = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i * n + j - 7))

/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: 'Rotate Image sorusunu tarayıcıda çöz: kare matrix\'i ek matrix açmadan saat yönünde 90 derece döndür ve gerçek testlerle doğrula.',
        en: 'Solve Rotate Image in your browser: rotate a square matrix 90 degrees clockwise in place and verify it with real tests.',
    },
    statement: {
        tr: 'Bir tabletten alınan ekran görüntüsü yan kaydedilmiş. Piksel değerleri n × n boyutundaki `matrix` içinde.\n\nMatrix\'i saat yönünde 90 derece döndür. İşlemi **in-place** yap: verilen matrix\'in kendisini değiştir, ikinci bir matrix oluşturma. Fonksiyonun bir şey döndürmesi gerekmez; testler `matrix`\'in son hâline bakar.',
        en: 'A screenshot taken on a tablet was saved sideways. Its pixel values are in the n × n `matrix`.\n\nRotate the matrix 90 degrees clockwise. Do it **in place**: change the given matrix itself and do not create a second one. The function does not need to return anything; the tests look at the final state of `matrix`.',
    },
    qaContext: {
        tr: 'Visual regression testinde görüntüler farklı yönde kaydedilmişse, karşılaştırmadan önce aynı yöne çevrilmeleri gerekir. In-place değişiklik ayrıca klasik bir test tuzağıdır: fonksiyon girdini değiştirir ve sonraki assertion bozulmuş veriyle çalışır.',
        en: 'In visual regression testing, images saved in different orientations must be aligned before comparison. In-place changes are also a classic test trap: the function modifies your input and the next assertion works with altered data.',
    },
    constraints: [
        { tr: '1 ≤ n ≤ 60, matrix her zaman karedir', en: '1 ≤ n ≤ 60, the matrix is always square' },
        { tr: 'Ek bellek O(1) olmalı (testler bunu ölçmez, hedef olarak düşün)', en: 'Extra memory should be O(1) (the tests do not measure this, treat it as a goal)' },
    ],
    targetComplexity: 'O(n²)',
    entry: {
        js: 'rotate',
        python: 'rotate',
        java: { class: 'Solution', methods: { rotate: { params: ['int[][]'], returns: 'void' } } },
    },
    params: [{ name: 'matrix', type: 'json' }],
    output: 'arg0',
    compare: 'in-place',
    comments: [
        { tr: '1. adım: satır ve sütunları yer değiştir (transpose)', en: 'Step 1: swap rows and columns (transpose)' },
        { tr: 'j, i + 1\'den başlar: her çift bir kez yer değiştirir', en: 'j starts at i + 1: every pair is swapped once' },
        { tr: '2. adım: her satırı ters çevir', en: 'Step 2: reverse each row' },
        { tr: 'matrix\'i yerinde değiştir, bir şey döndürme', en: 'Modify matrix in place, do not return anything' },
    ],
    starter: {
        js: `
function rotate(matrix) {
    // {{3}}
}`,
        python: `
def rotate(matrix):
    # {{3}}
    pass`,
        java: `
class Solution {
    public void rotate(int[][] matrix) {
        // {{3}}
    }
}`,
    },
    tests: [
        {
            args: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]], visible: true,
            label: { tr: '2 × 2', en: '2 × 2' },
            note: { tr: 'Sol sütun (alttan üste 3, 1) yeni üst satır olur', en: 'The left column (bottom to top: 3, 1) becomes the new top row' },
        },
        {
            args: [[[5, 1, 9], [2, 4, 8], [13, 3, 6]]], expected: [[13, 2, 5], [3, 4, 1], [6, 8, 9]], visible: true,
            label: { tr: '3 × 3, ortadaki hücre yerinde kalır', en: '3 × 3, the center cell stays' },
        },
        { args: [[[42]]], expected: [[42]], visible: false, label: { tr: 'tek hücre', en: 'single cell' } },
        { args: [[[7, 7], [7, 7]]], expected: [[7, 7], [7, 7]], visible: false, label: { tr: 'bütün değerler aynı', en: 'all values equal' } },
        { args: [[[-1, 0], [0, -2]]], expected: [[0, -1], [-2, 0]], visible: false, label: { tr: 'negatif ve sıfır', en: 'negatives and zeros' } },
        { make: () => ({ args: [grid(4)], expected: rotated(grid(4)) }), visible: false, label: { tr: '4 × 4, çift boyut', en: '4 × 4, even size' } },
        { make: () => ({ args: [grid(5)], expected: rotated(grid(5)) }), visible: false, label: { tr: '5 × 5, tek boyut', en: '5 × 5, odd size' } },
        { make: () => ({ args: [grid(60)], expected: rotated(grid(60)) }), visible: false, label: { tr: '60 × 60, en büyük boyut', en: '60 × 60, largest size' } },
    ],
    hints: [
        { tr: 'Döndürmeyi tek hamlede düşünmek zor. Aynı sonucu veren iki basit işleme bölebilir misin?', en: 'Rotating in a single move is hard to picture. Can you split it into two simple operations with the same result?' },
        { tr: 'Biri köşegene göre aynalama (transpose), diğeri satırı ters çevirmedir. İkisi de yalnızca yer değiştirmeyle, ek matrix olmadan yapılır.', en: 'One is mirroring along the diagonal (transpose), the other is reversing a row. Both need only swaps and no extra matrix.' },
        { tr: 'Önce matrix[i][j] ile matrix[j][i] değerlerini j > i için yer değiştir. Sonra her satırı kendi içinde ters çevir. j\'yi 0\'dan başlatırsan her çift iki kez değişir ve başa dönersin.', en: 'First swap matrix[i][j] with matrix[j][i] for j > i. Then reverse every row in place. If j starts at 0, every pair is swapped twice and you end up where you started.' },
    ],
    solution: {
        approach: {
            tr: 'Saat yönünde 90 derece dönüş, transpose ile satır ters çevirmenin birleşimidir. Transpose satırları sütun yapar, ters çevirme de sütunları doğru sıraya koyar. İki adım da matrix\'in üzerinde yer değiştirmeyle yapılır.',
            en: 'A 90 degree clockwise rotation is a transpose followed by reversing each row. The transpose turns rows into columns, and the reversal puts the columns in the right order. Both steps are swaps on the matrix itself.',
        },
        bruteForce: {
            tr: 'Yeni bir matrix açıp her hücreyi hedefine kopyalamak daha kolaydır ama O(n²) ek bellek ister ve in-place şartını bozar.',
            en: 'Copying every cell to its target in a new matrix is easier, but it needs O(n²) extra memory and breaks the in-place rule.',
        },
        js: `
function rotate(matrix) {
    const n = matrix.length
    // {{0}}
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) { // {{1}}
            const temp = matrix[i][j]
            matrix[i][j] = matrix[j][i]
            matrix[j][i] = temp
        }
    }
    // {{2}}
    for (const row of matrix) row.reverse()
}`,
        python: `
def rotate(matrix):
    n = len(matrix)
    # {{0}}
    for i in range(n):
        for j in range(i + 1, n):  # {{1}}
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # {{2}}
    for row in matrix:
        row.reverse()`,
        java: `
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        // {{0}}
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) { // {{1}}
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
        // {{2}}
        for (int[] row : matrix) {
            for (int left = 0, right = n - 1; left < right; left++, right--) {
                int temp = row[left];
                row[left] = row[right];
                row[right] = temp;
            }
        }
    }
}`,
        time: 'O(n²)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
