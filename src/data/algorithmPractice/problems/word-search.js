import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('exist', ['char[][]', 'String'], 'boolean')
const params = [{ name: 'board', type: 'json' }, { name: 'word', type: 'json' }]
const grid = (...rows) => rows.map((row) => [...row])

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Word Search sorusunu tarayıcıda çöz: harf tablosunda komşu hücrelerden kelimeyi backtracking ile ara ve gerçek testlerle dene.',
        'Solve Word Search in your browser: look for a word along neighbouring cells of a letter board with backtracking and run real tests.',
    ),
    statement: t(
        'Bir kelime bulmaca oyununu test ediyorsun. `board`, her hücresinde bir harf bulunan tablodur. Oyuncu parmağını kaldırmadan yukarı, aşağı, sola ve sağa kayarak `word` kelimesini yazmaya çalışır.\n\nKelime bu şekilde yazılabiliyorsa `true`, yazılamıyorsa `false` döndür. Çapraz geçiş yoktur ve aynı hücre bir kelimede **iki kez kullanılamaz**. Büyük ve küçük harf farklıdır.',
        'You are testing a word puzzle game. `board` is a table with one letter per cell. The player tries to spell `word` by sliding up, down, left and right without lifting the finger.\n\nReturn `true` if the word can be spelled this way and `false` otherwise. There are no diagonal moves, and the same cell **cannot be used twice** in one word. Upper and lower case letters are different.',
    ),
    qaContext: t(
        'Backtracking, bir akışın bütün yollarını deneyen testlerin mantığıdır: bir adım at, tıkanırsan durumu eski hâline getir ve başka yolu dene. Durumu geri almayı unutmak, testlerin birbirini bozmasıyla aynı hatadır.',
        'Backtracking is the logic behind tests that try every path of a flow: take a step, and if you get stuck, restore the state and try another way. Forgetting to restore the state is the same bug as tests that affect each other.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 60', '1 ≤ rows, columns ≤ 60'),
        t('1 ≤ word uzunluğu ≤ 15', '1 ≤ length of word ≤ 15'),
        t('Yalnızca İngilizce harfler', 'English letters only'),
    ],
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Hücreyi kullanıldı diye işaretle', 'Mark the cell as used'),
        t('Geri dönerken harfi yerine koy', 'Put the letter back on the way out'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([grid('TEK', 'ASL', 'NIP'), 'TESLP'], true, t('köşeli yol', 'a path with turns'), t('T → E → S → L → P', 'T → E → S → L → P')),
        example([grid('AB', 'CD'), 'ABA'], false, t('aynı hücre iki kez kullanılamaz', 'the same cell cannot be used twice'), t('Tabloda tek bir A var', 'There is only one A on the board')),
        example([grid('QX', 'ZA'), 'QA'], false, t('çapraz geçiş yok', 'no diagonal moves')),
        hidden([grid('G'), 'G'], true, t('tek hücre, tek harf', 'single cell, single letter')),
        hidden([grid('G'), 'GG'], false, t('kelime tablodan uzun', 'the word is longer than the board')),
        hidden([grid('LOGIN'), 'NIGOL'], true, t('tek satırda sağdan sola', 'a single row from right to left')),
        hidden([grid('ab', 'cd'), 'AB'], false, t('büyük ve küçük harf farklı', 'upper and lower case differ')),
        hidden([grid('CAA', 'AAA', 'BCD'), 'AAB'], true, t('birçok başlangıç noktası', 'many possible starting points')),
        hidden([grid('CATS', 'AXEO', 'TSPR'), 'CATSOR'], true, t('ilk denenen yol çıkmaz sokak: geri dönmek gerekir', 'the first path is a dead end: you must step back')),
        hidden([grid('AAAA', 'AAAA', 'AAAB'), 'AAAAAAAAAAAB'], true, t('bütün hücreleri bir kez gezen yol', 'a path that visits every cell once')),
        generated(() => {
            const board = Array.from({ length: 60 }, (_, r) => Array.from({ length: 60 }, (_, c) => 'TEST'[(r + c) % 4]))
            board[59][59] = 'Q'
            return { args: [board, 'QA'], expected: false }
        }, t('60 × 60 tablo, kelime yok', '60 × 60 board without the word')),
    ],
    hints: [
        t('Her hücre bir başlangıç olabilir. Bir hücreden başlayınca soru küçülür: kalan harfler komşulardan devam edebiliyor mu?', 'Any cell can be the start. From a cell the question gets smaller: can the remaining letters continue from a neighbour?'),
        t('Recursive DFS ile backtracking kullan. Yol üzerindeki hücreleri işaretle ki aynı yolda ikinci kez girilmesin.', 'Use recursive DFS with backtracking. Mark the cells on the current path so they cannot be entered again.'),
        t('Fonksiyon (satır, sütun, harf sırası) alsın. Tablo dışındaysan ya da harf uymuyorsa false; son harfse true. Hücreyi işaretle, dört komşuyu dene, dönerken işareti mutlaka kaldır.', 'Let the function take (row, column, letter index). Return false outside the board or when the letter differs, true on the last letter. Mark the cell, try the four neighbours, and always remove the mark on the way back.'),
    ],
    solution: {
        approach: t(
            'Her hücreden DFS başlatılır. Yoldaki hücre geçici olarak boş bir işaretle değiştirilir; böylece ayrı bir "ziyaret edildi" tablosu gerekmez. Dört yön de başarısız olursa harf geri yazılır, çünkü aynı hücre başka bir yolda işe yarayabilir.',
            'A DFS starts from every cell. The cell on the path is temporarily replaced with an empty mark, so no separate visited table is needed. If all four directions fail, the letter is written back, because the same cell may be useful on another path.',
        ),
        js: `
function exist(board, word) {
    const search = (r, c, i) => {
        if (board[r]?.[c] !== word[i]) return false
        if (i === word.length - 1) return true
        board[r][c] = '' // {{0}}
        const found = search(r + 1, c, i + 1) || search(r - 1, c, i + 1)
            || search(r, c + 1, i + 1) || search(r, c - 1, i + 1)
        board[r][c] = word[i] // {{1}}
        return found
    }
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[0].length; c++) {
            if (search(r, c, 0)) return true
        }
    }
    return false
}`,
        python: `
def exist(board, word):
    rows, cols = len(board), len(board[0])

    def search(r, c, i):
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[i]:
            return False
        if i == len(word) - 1:
            return True
        board[r][c] = ''  # {{0}}
        found = (search(r + 1, c, i + 1) or search(r - 1, c, i + 1)
                 or search(r, c + 1, i + 1) or search(r, c - 1, i + 1))
        board[r][c] = word[i]  # {{1}}
        return found

    return any(search(r, c, 0) for r in range(rows) for c in range(cols))`,
        java: `
class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (search(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    private boolean search(char[][] board, String word, int r, int c, int i) {
        if (r < 0 || c < 0 || r == board.length || c == board[0].length) return false;
        if (board[r][c] != word.charAt(i)) return false;
        if (i == word.length() - 1) return true;
        board[r][c] = ' '; // {{0}}
        boolean found = search(board, word, r + 1, c, i + 1) || search(board, word, r - 1, c, i + 1)
                || search(board, word, r, c + 1, i + 1) || search(board, word, r, c - 1, i + 1);
        board[r][c] = word.charAt(i); // {{1}}
        return found;
    }
}`,
        time: 'O(m · n · 3^L)',
        space: 'O(L)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
