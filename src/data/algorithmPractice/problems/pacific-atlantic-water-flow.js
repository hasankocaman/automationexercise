import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('pacificAtlantic', ['int[][]'], 'List<List<Integer>>')
const params = [{ name: 'heights', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Pacific Atlantic Water Flow sorusunu tarayıcıda çöz: suyu iki kıyıya da ulaşan hücreleri kıyıdan geriye arayarak bul ve dene.',
        'Solve Pacific Atlantic Water Flow in your browser: find the cells whose water reaches both coasts by searching backwards from the edges.',
    ),
    statement: t(
        'Dikdörtgen bir adanın yükseklik haritası `heights`. Adanın üst ve sol kenarı Pasifik\'e, alt ve sağ kenarı Atlantik\'e bakıyor.\n\nYağmur suyu bir hücreden yukarı, aşağı, sola ve sağa, yüksekliği **aynı ya da daha düşük** olan komşuya akar. Kenardaki hücreden o kenarın okyanusuna dökülür.\n\nSuyu **iki okyanusa da** ulaşabilen hücreleri `[satır, sütun]` çiftleri olarak döndür. Sıra önemli değildir.',
        '`heights` is the height map of a rectangular island. The top and left edges face the Pacific, the bottom and right edges the Atlantic.\n\nRain water flows from a cell up, down, left and right to a neighbour whose height is **equal or lower**. From a cell on the edge it flows into the ocean at that edge.\n\nReturn the cells whose water can reach **both oceans** as `[row, column]` pairs. The order does not matter.',
    ),
    qaContext: t(
        'Aramayı tersine çevirmek test kapsamında da işe yarar: her ekrandan ödeme sayfasına gidilip gidilmediğini tek tek denemek yerine, ödeme sayfasından geriye doğru gidersen ulaşılamayan ekranları bir kerede bulursun.',
        'Reversing the search helps with test coverage too: instead of checking from every screen whether checkout can be reached, walk backwards from checkout and find all unreachable screens at once.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 100', '1 ≤ rows, columns ≤ 100'),
        t('0 ≤ yükseklik ≤ 100.000', '0 ≤ height ≤ 100,000'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    compare: 'unordered',
    comments: [
        t('Kıyıdan geriye: su yalnızca eşit ya da daha yüksek yerden gelebilir', 'Backwards from the coast: water can only come from an equal or higher cell'),
        t('İki kıyıdan da ulaşılan hücreler', 'Cells reached from both coasts'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[1, 2, 3], [2, 9, 2], [3, 2, 1]]], [[0, 2], [1, 1], [2, 0]], t('ortada tepe', 'a peak in the center'), t('Tepe iki yana da akar; iki köşe zaten iki okyanusa da kıyıdır', 'The peak flows both ways; two of the corners touch both oceans')),
        example([[[5, 5], [5, 5]]], [[0, 0], [0, 1], [1, 0], [1, 1]], t('düz arazi: eşit yükseklikte de akar', 'flat land: water also flows between equal heights')),
        hidden([[[7]]], [[0, 0]], t('tek hücre', 'single cell')),
        hidden([[[1, 5, 2]]], [[0, 0], [0, 1], [0, 2]], t('tek satır: her hücre iki kıyıda', 'single row: every cell is on both coasts')),
        hidden([[[1], [9], [4]]], [[0, 0], [1, 0], [2, 0]], t('tek sütun', 'single column')),
        hidden([[[9, 9, 9], [9, 1, 9], [9, 9, 9]]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], t('ortada çukur: su çıkamaz', 'a pit in the center: water cannot leave')),
        hidden([[[1, 2], [4, 3]]], [[0, 1], [1, 0], [1, 1]], t('sol üst köşe Atlantik\'e ulaşamaz', 'the top left corner does not reach the Atlantic')),
        hidden([[[0, 1, 2], [5, 5, 5], [2, 1, 0]]], [[0, 2], [1, 0], [1, 1], [1, 2], [2, 0]], t('ortadaki sırt suyu ikiye ayırır', 'a ridge in the middle divides the water')),
        generated(() => {
            // Köşegen boyunca en yüksek: sırt (r + c = 99) iki tarafa da akar.
            const n = 100
            return {
                args: [Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => n - Math.abs(r + c - (n - 1))))],
                expected: Array.from({ length: n }, (_, r) => [r, n - 1 - r]),
            }
        }, t('100 × 100, köşegen sırt', '100 × 100 with a diagonal ridge')),
        generated(() => {
            const n = 100
            const all = Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n])
            return { args: [Array.from({ length: n }, () => Array(n).fill(3))], expected: all }
        }, t('100 × 100 düz arazi', '100 × 100 flat land')),
    ],
    hints: [
        t('Her hücreden okyanusa inmek yerine, okyanustan yukarı tırmanırsan ne değişir?', 'What changes if you climb up from the ocean instead of going down from every cell?'),
        t('İki ayrı arama yap: biri Pasifik kenarlarından, biri Atlantik kenarlarından başlasın. İki "ulaşıldı" kümesinin kesişimi cevaptır.', 'Run two searches: one starting from the Pacific edges, one from the Atlantic edges. The intersection of the two "reached" sets is the answer.'),
        t('Kenardaki bütün hücreleri stack\'e koy. Bir hücreden, yüksekliği eşit ya da daha büyük olan ve henüz işaretlenmemiş komşulara geç. Sonunda iki aramada da işaretlenen hücreleri topla.', 'Push all edge cells onto the stack. From a cell move to unmarked neighbours whose height is equal or greater. At the end collect the cells marked in both searches.'),
    ],
    solution: {
        approach: t(
            'Akış yönü tersine çevrilir: bir okyanusun kenarından başlayıp eşit ya da daha yüksek komşulara tırmanmak, suyu o okyanusa ulaşan bütün hücreleri tek aramada bulur. Bu iki kez yapılır ve iki sonucun kesişimi alınır. Her hücre her aramada en fazla bir kez işlenir.',
            'The flow is reversed: starting at the edges of one ocean and climbing to equal or higher neighbours finds every cell whose water reaches that ocean in a single search. This is done twice and the results are intersected. Each cell is processed at most once per search.',
        ),
        bruteForce: t(
            'Her hücreden ayrı bir arama başlatmak O((m · n)²) sürer: 100 × 100 düz arazide 100 milyon adım.',
            'Starting a separate search from every cell takes O((m · n)²): 100 million steps for flat land of 100 × 100.',
        ),
        js: `
function pacificAtlantic(heights) {
    const rows = heights.length
    const cols = heights[0].length

    const reach = (starts) => {
        const seen = Array.from({ length: rows }, () => new Array(cols).fill(false))
        for (const [r, c] of starts) seen[r][c] = true
        const stack = [...starts]
        while (stack.length) {
            const [r, c] = stack.pop()
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
                // {{0}}
                if (seen[nr]?.[nc] === false && heights[nr][nc] >= heights[r][c]) {
                    seen[nr][nc] = true
                    stack.push([nr, nc])
                }
            }
        }
        return seen
    }

    const pacificEdge = []
    const atlanticEdge = []
    for (let r = 0; r < rows; r++) {
        pacificEdge.push([r, 0])
        atlanticEdge.push([r, cols - 1])
    }
    for (let c = 0; c < cols; c++) {
        pacificEdge.push([0, c])
        atlanticEdge.push([rows - 1, c])
    }
    const pacific = reach(pacificEdge)
    const atlantic = reach(atlanticEdge)

    const result = []
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) result.push([r, c]) // {{1}}
        }
    }
    return result
}`,
        python: `
def pacific_atlantic(heights):
    rows, cols = len(heights), len(heights[0])

    def reach(starts):
        seen = set(starts)
        stack = list(starts)
        while stack:
            r, c = stack.pop()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= nr < rows and 0 <= nc < cols) or (nr, nc) in seen:
                    continue
                if heights[nr][nc] >= heights[r][c]:  # {{0}}
                    seen.add((nr, nc))
                    stack.append((nr, nc))
        return seen

    pacific = reach([(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)])
    atlantic = reach([(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols)])
    return [list(cell) for cell in pacific & atlantic]  # {{1}}`,
        java: `
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

class Solution {
    private static final int[][] STEPS = { { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } };

    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        int rows = heights.length;
        int cols = heights[0].length;
        List<int[]> pacificEdge = new ArrayList<>();
        List<int[]> atlanticEdge = new ArrayList<>();
        for (int r = 0; r < rows; r++) {
            pacificEdge.add(new int[] { r, 0 });
            atlanticEdge.add(new int[] { r, cols - 1 });
        }
        for (int c = 0; c < cols; c++) {
            pacificEdge.add(new int[] { 0, c });
            atlanticEdge.add(new int[] { rows - 1, c });
        }
        boolean[][] pacific = reach(heights, pacificEdge);
        boolean[][] atlantic = reach(heights, atlanticEdge);

        List<List<Integer>> result = new ArrayList<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pacific[r][c] && atlantic[r][c]) result.add(List.of(r, c)); // {{1}}
            }
        }
        return result;
    }

    private boolean[][] reach(int[][] heights, List<int[]> starts) {
        boolean[][] seen = new boolean[heights.length][heights[0].length];
        Deque<int[]> stack = new ArrayDeque<>(starts);
        for (int[] cell : starts) seen[cell[0]][cell[1]] = true;
        while (!stack.isEmpty()) {
            int[] cell = stack.pop();
            for (int[] step : STEPS) {
                int r = cell[0] + step[0];
                int c = cell[1] + step[1];
                if (r < 0 || c < 0 || r == heights.length || c == heights[0].length || seen[r][c]) continue;
                if (heights[r][c] < heights[cell[0]][cell[1]]) continue; // {{0}}
                seen[r][c] = true;
                stack.push(new int[] { r, c });
            }
        }
        return seen;
    }
}`,
        time: 'O(m · n)',
        space: 'O(m · n)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
