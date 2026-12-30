import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('numIslands', ['int[][]'], 'int')
const params = [{ name: 'grid', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Number of Islands sorusunu tarayıcıda çöz: ızgaradaki bağlı bölgeleri BFS ya da DFS ile say ve kodunu gerçek testlerle dene.',
        'Solve Number of Islands in your browser: count the connected regions of a grid with BFS or DFS and check your code with real tests.',
    ),
    statement: t(
        'Visual regression aracı iki ekran görüntüsünü karşılaştırıp `grid` üretiyor: `1` farklı piksel, `0` aynı piksel. Birbirine değen farklı pikseller tek bir değişiklik bölgesidir.\n\nKaç ayrı bölge olduğunu döndür. Pikseller yalnızca yukarı, aşağı, sola ve sağa komşudur; **çapraz temas sayılmaz**.',
        'A visual regression tool compares two screenshots and produces `grid`: `1` is a different pixel, `0` an equal one. Different pixels that touch each other form one region of change.\n\nReturn the number of separate regions. Pixels are neighbours only up, down, left and right; **touching diagonally does not count**.',
    ),
    qaContext: t(
        '"4.312 piksel farklı" raporu kimseye yardım etmez, "3 bölge değişmiş" ise incelenebilir. Pikselleri bölgelere toplamak, görsel karşılaştırma araçlarının farkları kutu içinde göstermesinin arkasındaki adımdır.',
        'A report saying "4,312 pixels differ" helps nobody, but "3 regions changed" can be reviewed. Grouping pixels into regions is the step that lets visual comparison tools draw boxes around differences.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 200', '1 ≤ rows, columns ≤ 200'),
        t('Hücreler 0 ya da 1', 'Cells are 0 or 1'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Yeni bir bölge bulundu', 'Found a new region'),
        t('Sıraya koyarken işaretle: aynı hücre iki kez girmesin', 'Mark when adding: the same cell must not be added twice'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[1, 1, 0, 0], [0, 1, 0, 1], [0, 0, 0, 1]]], 2, t('iki ayrı bölge', 'two separate regions')),
        example([[[1, 0], [0, 1]]], 2, t('çapraz temas sayılmaz', 'touching diagonally does not count')),
        hidden([[[0]]], 0, t('tek hücre, fark yok', 'single cell, no difference')),
        hidden([[[1]]], 1, t('tek hücre, fark var', 'single cell, different')),
        hidden([[[0, 0], [0, 0]]], 0, t('hiç fark yok', 'no difference at all')),
        hidden([[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], 1, t('ortası boş halka', 'a ring with an empty center')),
        hidden([[[1, 0, 1], [1, 0, 1], [1, 1, 1]]], 1, t('alttan birleşen iki kol', 'two arms joined at the bottom')),
        hidden([[[1, 0, 1, 1, 0, 1]]], 3, t('tek satır', 'single row')),
        hidden([[[1, 1, 1], [0, 0, 1], [1, 1, 1], [1, 0, 0], [1, 1, 1]]], 1, t('geri dönen kıvrımlı bölge', 'a winding region that turns back')),
        generated(() => ({ args: [Array.from({ length: 200 }, () => Array(200).fill(1))], expected: 1 }), t('200 × 200 tek bölge: derin recursion sınırı aşabilir', '200 × 200 single region: deep recursion may hit the limit')),
        generated(() => ({ args: [Array.from({ length: 200 }, (_, r) => Array.from({ length: 200 }, (_, c) => (r + c) % 2))], expected: 20_000 }), t('200 × 200 dama deseni', '200 × 200 checkerboard')),
    ],
    hints: [
        t('Bir farklı piksel bulduğunda, ona bağlı bütün pikselleri tek seferde işaretlersen her bölgeyi yalnızca bir kez sayarsın.', 'If you mark all connected pixels at once when you find a different one, every region is counted only once.'),
        t('Tabloyu baştan sona tara; işaretlenmemiş her 1\'de BFS ya da DFS başlat (flood fill).', 'Scan the whole grid and start a BFS or DFS at every unmarked 1 (flood fill).'),
        t('1 bulunca sayacı artır, hücreyi 0 yap ve stack\'e koy. Stack boşalana kadar bir hücre çıkar, sınır içindeki 1 olan dört komşusunu 0 yapıp stack\'e ekle.', 'On a 1 increase the counter, set the cell to 0 and push it on a stack. Until the stack is empty pop a cell and push its four neighbours that are inside the grid and equal to 1, setting them to 0.'),
    ],
    solution: {
        approach: t(
            'Tarama sırasında bulunan her 1 yeni bir bölgedir, çünkü daha önce bulunan bölgelerin bütün hücreleri 0\'a çevrilmiştir. Her hücre en fazla bir kez stack\'e girer. Kendi stack\'ini kullanmak, büyük bir bölgede call stack\'in taşmasını önler.',
            'Every 1 found during the scan is a new region, because all cells of earlier regions were already set to 0. Each cell enters the stack at most once. Using your own stack prevents a call stack overflow for a large region.',
        ),
        js: `
function numIslands(grid) {
    let regions = 0
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if (grid[r][c] !== 1) continue
            regions++ // {{0}}
            grid[r][c] = 0
            const stack = [[r, c]]
            while (stack.length) {
                const [y, x] = stack.pop()
                for (const [ny, nx] of [[y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]]) {
                    if (grid[ny]?.[nx] === 1) {
                        grid[ny][nx] = 0 // {{1}}
                        stack.push([ny, nx])
                    }
                }
            }
        }
    }
    return regions
}`,
        python: `
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    regions = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1:
                continue
            regions += 1  # {{0}}
            grid[r][c] = 0
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] == 1:
                        grid[ny][nx] = 0  # {{1}}
                        stack.append((ny, nx))
    return regions`,
        java: `
import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    private static final int[][] STEPS = { { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } };

    public int numIslands(int[][] grid) {
        int regions = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] != 1) continue;
                regions++; // {{0}}
                grid[r][c] = 0;
                Deque<int[]> stack = new ArrayDeque<>();
                stack.push(new int[] { r, c });
                while (!stack.isEmpty()) {
                    int[] cell = stack.pop();
                    for (int[] step : STEPS) {
                        int y = cell[0] + step[0];
                        int x = cell[1] + step[1];
                        if (y < 0 || x < 0 || y == grid.length || x == grid[0].length || grid[y][x] != 1) continue;
                        grid[y][x] = 0; // {{1}}
                        stack.push(new int[] { y, x });
                    }
                }
            }
        }
        return regions;
    }
}`,
        time: 'O(m · n)',
        space: 'O(m · n)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
