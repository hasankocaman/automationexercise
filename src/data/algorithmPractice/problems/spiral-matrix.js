import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('spiralOrder', ['int[][]'], 'List<Integer>')
const params = [{ name: 'matrix', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Spiral Matrix sorusunu tarayıcıda çöz: matrix\'i dıştan içe saat yönünde oku, tek satır ve tek sütun gibi edge case\'leri testlerle yakala.',
        'Solve Spiral Matrix in your browser: read a matrix clockwise from the outside in and catch edge cases like a single row with real tests.',
    ),
    statement: t(
        'Bir ekran test robotu, dokunmatik paneldeki kareleri sol üst köşeden başlayıp dıştan içe **saat yönünde sarmal** çizerek test ediyor. Karelerin numaraları `matrix` içinde.\n\nRobotun ziyaret ettiği sırayla bütün değerleri tek bir array olarak döndür: önce üst satır soldan sağa, sonra sağ sütun aşağı, alt satır sağdan sola, sol sütun yukarı ve bir içteki çerçeve.',
        'A screen testing robot checks the squares of a touch panel in a **clockwise spiral**, starting at the top left corner and moving inwards. The numbers of the squares are in `matrix`.\n\nReturn all values as one array in the order the robot visits them: the top row left to right, the right column down, the bottom row right to left, the left column up, then the next frame inside.',
    ),
    qaContext: t(
        'Bu soruda algoritma kolay, sınırlar zordur. Tek satır, tek sütun ve kare olmayan boyut ayrı ayrı test edilmezse hata genellikle bir satırın iki kez okunması olarak ortaya çıkar; sayfalama testlerindeki "son sayfa" hatasının akrabasıdır.',
        'Here the algorithm is easy and the boundaries are hard. If a single row, a single column and a non-square size are not tested separately, the bug usually shows up as a row that is read twice, a relative of the "last page" bug in pagination tests.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 200', '1 ≤ rows, columns ≤ 200'),
        t('Matrix kare olmak zorunda değildir', 'The matrix does not have to be square'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Kalan tek satırı iki kez okuma', 'Do not read a single remaining row twice'),
        t('Kalan tek sütunu iki kez okuma', 'Do not read a single remaining column twice'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], [1, 2, 3, 6, 9, 8, 7, 4, 5], t('3 × 3', '3 × 3')),
        example([[[10, 20, 30, 40], [50, 60, 70, 80]]], [10, 20, 30, 40, 80, 70, 60, 50], t('kare olmayan matrix', 'a matrix that is not square'), t('Üst satır gidiş, alt satır dönüş', 'The top row forward, the bottom row back')),
        hidden([[[7]]], [7], t('tek hücre', 'single cell')),
        hidden([[[1, 2, 3, 4]]], [1, 2, 3, 4], t('tek satır', 'single row')),
        hidden([[[1], [2], [3], [4]]], [1, 2, 3, 4], t('tek sütun', 'single column')),
        hidden([[[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12], [13, 14, 15]]], [1, 2, 3, 6, 9, 12, 15, 14, 13, 10, 7, 4, 5, 8, 11], t('ortada tek sütun kalıyor', 'a single column remains in the center')),
        hidden([[[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15]]], [1, 2, 3, 4, 5, 10, 15, 14, 13, 12, 11, 6, 7, 8, 9], t('ortada tek satır kalıyor', 'a single row remains in the center')),
        hidden([[[4, 4], [4, 4]]], [4, 4, 4, 4], t('tekrar eden değerler', 'repeated values')),
        generated(() => {
            // Beklenen değer bilinen: hücrelere ziyaret sırasını yürüyerek yaz.
            const rows = 200
            const cols = 151
            const matrix = Array.from({ length: rows }, () => Array(cols).fill(-1))
            let [r, c, dr, dc] = [0, 0, 0, 1]
            for (let step = 0; step < rows * cols; step++) {
                matrix[r][c] = step
                if (matrix[r + dr]?.[c + dc] !== -1) [dr, dc] = [dc, -dr]
                r += dr
                c += dc
            }
            return { args: [matrix], expected: Array.from({ length: rows * cols }, (_, i) => i) }
        }, t('200 × 151, büyük matrix', '200 × 151, large matrix')),
    ],
    hints: [
        t('Sarmalı tek uzun bir yol olarak değil, iç içe çerçeveler olarak düşün. Her çerçevede aynı dört hareket tekrarlanır.', 'Do not think of the spiral as one long path but as nested frames. The same four moves repeat for each frame.'),
        t('Kalan bölgeyi dört sınırla tut: top, bottom, left, right. Bir kenarı okuyunca o sınırı içeri al.', 'Keep the remaining area with four bounds: top, bottom, left, right. After reading an edge, move that bound inwards.'),
        t('Üst satırı oku ve top\'u artır, sağ sütunu oku ve right\'ı azalt. Alt satırı yalnızca top ≤ bottom ise, sol sütunu yalnızca left ≤ right ise oku. Sınırlar kesişince dur.', 'Read the top row and increase top, read the right column and decrease right. Read the bottom row only if top ≤ bottom and the left column only if left ≤ right. Stop when the bounds cross.'),
    ],
    solution: {
        approach: t(
            'Dört sınır henüz okunmamış dikdörtgeni tutar. Her turda dört kenar okunur ve sınırlar daralır. Üst satır ile sağ sütun okunduktan sonra dikdörtgen bitmiş olabilir; alt satır ve sol sütundan önceki iki kontrol, aynı hücrelerin ikinci kez yazılmasını önler.',
            'Four bounds describe the rectangle that has not been read yet. Each round reads the four edges and shrinks the bounds. After the top row and the right column the rectangle may already be empty; the two checks before the bottom row and the left column prevent writing the same cells twice.',
        ),
        bruteForce: t(
            'Ziyaret edilen hücreleri ayrı bir matrix\'te işaretleyip "önüm kapalıysa sağa dön" kuralıyla yürümek de O(m · n) sürer ama aynı boyutta ek bellek ister.',
            'Marking visited cells in a second matrix and walking with the rule "turn right when blocked" is also O(m · n), but needs extra memory of the same size.',
        ),
        js: `
function spiralOrder(matrix) {
    const result = []
    let top = 0
    let bottom = matrix.length - 1
    let left = 0
    let right = matrix[0].length - 1
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) result.push(matrix[top][c])
        top++
        for (let r = top; r <= bottom; r++) result.push(matrix[r][right])
        right--
        if (top <= bottom) { // {{0}}
            for (let c = right; c >= left; c--) result.push(matrix[bottom][c])
            bottom--
        }
        if (left <= right) { // {{1}}
            for (let r = bottom; r >= top; r--) result.push(matrix[r][left])
            left++
        }
    }
    return result
}`,
        python: `
def spiral_order(matrix):
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            result.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            result.append(matrix[r][right])
        right -= 1
        if top <= bottom:  # {{0}}
            for c in range(right, left - 1, -1):
                result.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:  # {{1}}
            for r in range(bottom, top - 1, -1):
                result.append(matrix[r][left])
            left += 1
    return result`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        int top = 0;
        int bottom = matrix.length - 1;
        int left = 0;
        int right = matrix[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) result.add(matrix[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) result.add(matrix[r][right]);
            right--;
            if (top <= bottom) { // {{0}}
                for (int c = right; c >= left; c--) result.add(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right) { // {{1}}
                for (int r = bottom; r >= top; r--) result.add(matrix[r][left]);
                left++;
            }
        }
        return result;
    }
}`,
        time: 'O(m · n)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
