import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('findWords', ['char[][]', 'String[]'], 'List<String>')
const params = [{ name: 'board', type: 'json' }, { name: 'words', type: 'json' }]
const grid = (...rows) => rows.map((row) => [...row])

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Word Search II sorusunu tarayıcıda çöz: harf tablosunda yüzlerce kelimeyi trie ve backtracking ile tek aramada bul ve testlerle dene.',
        'Solve Word Search II in your browser: find many words on a letter board in a single search with a trie and backtracking, with real tests.',
    ),
    statement: t(
        'Kelime bulmaca oyununun doğru cevap listesini üretiyorsun. `board` harf tablosu, `words` ise oyunun sözlüğü.\n\nTabloda yazılabilen bütün kelimeleri döndür. Kelime, yukarı, aşağı, sol ve sağ komşulara geçerek yazılır; bir kelimede aynı hücre iki kez kullanılamaz. Bir kelime tabloda birden çok yerde bulunsa da sonuçta **bir kez** yer alır. Sonucun sırası önemli değildir.',
        'You are generating the list of correct answers for a word puzzle game. `board` is the letter board and `words` is the dictionary of the game.\n\nReturn every word that can be spelled on the board. A word is spelled by moving to the neighbour above, below, left or right; the same cell cannot be used twice in one word. A word appears **once** in the result even if it can be found in several places. The order of the result does not matter.',
    ),
    qaContext: t(
        'Çok sayıda beklentiyi tek geçişte doğrulamak, her beklenti için aynı sayfayı baştan yüklemekten hızlıdır. Buradaki trie, ortak adımları bir kez yürüten paylaşılmış bir test kurulumu gibi çalışır.',
        'Verifying many expectations in one pass is faster than loading the same page again for each one. The trie here works like a shared test setup that performs the common steps only once.',
    ),
    constraints: [
        t('1 ≤ satır, sütun ≤ 12', '1 ≤ rows, columns ≤ 12'),
        t('1 ≤ words uzunluğu ≤ 3.000, kelimeler farklıdır', '1 ≤ length of words ≤ 3,000, all words are different'),
        t('1 ≤ kelime uzunluğu ≤ 10, yalnızca a-z', '1 ≤ word length ≤ 10, a-z only'),
    ],
    entry,
    params,
    compare: 'unordered',
    comments: [
        t('Bütün kelimeleri tek trie\'de topla', 'Collect all words in one trie'),
        t('Hiçbir kelime bu harfle devam etmiyor: dalı kes', 'No word continues with this letter: cut the branch'),
        t('Bir kez ekle', 'Add it only once'),
        t('Biten dalı sil: aynı yer tekrar aranmasın', 'Remove finished branches so they are not searched again'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([grid('buz', 'gop', 'tel'), ['bug', 'bgt', 'let', 'top']], ['bgt', 'let'], t('bazı kelimeler yazılabiliyor', 'some words can be spelled'), t('b → g → t aşağı doğru, l → e → t sola doğru', 'b → g → t goes down, l → e → t goes left')),
        example([grid('ab', 'ba'), ['ab', 'aba', 'aab']], ['ab', 'aba'], t('birden çok yerde geçen kelime bir kez döner', 'a word found in several places is returned once'), t('İki a yan yana değil, aab yazılamaz', 'The two a letters are not neighbours, so aab cannot be spelled')),
        hidden([grid('x'), ['x', 'y']], ['x'], t('tek hücre', 'single cell')),
        hidden([grid('abc'), ['cba', 'ac']], ['cba'], t('tek satır, sağdan sola', 'a single row, right to left')),
        hidden([grid('ab', 'cd'), ['xyz', 'ad']], [], t('hiçbir kelime yok', 'no word found')),
        hidden([grid('test'), ['test', 'tes', 'te']], ['test', 'tes', 'te'], t('biri diğerinin başlangıcı olan kelimeler', 'words where one is the beginning of the other')),
        hidden([grid('aa'), ['aaa', 'aa', 'a']], ['aa', 'a'], t('aynı hücre tekrar kullanılamaz', 'the same cell cannot be reused')),
        hidden([grid('log', 'zni'), ['login', 'gol', 'nigol', 'gigol']], ['login', 'gol', 'nigol'], t('dönen yollar', 'paths with turns')),
        generated(() => {
            const board = Array.from({ length: 10 }, () => Array(10).fill('a'))
            board[0][0] = 'b'
            const letters = 'cdefghijklmnopqr'
            const missing = Array.from({ length: 2_998 }, (_, i) => `aaaaaaa${letters[i % 16]}${letters[(i >> 4) % 16]}${letters[(i >> 8) % 16]}`)
            return { args: [board, [...missing, 'baaaaaaaaa', 'aaab']], expected: ['baaaaaaaaa', 'aaab'] }
        }, t('10 × 10 tablo, 3.000 kelime: kelimeleri tek tek aramak süreyi aşar', '10 × 10 board, 3,000 words: searching them one by one runs out of time')),
    ],
    hints: [
        t('Her kelime için tabloyu baştan aramak, ortak başlangıçları defalarca yürümek demektir.', 'Searching the board again for each word means walking the shared beginnings over and over.'),
        t('Kelimeleri bir trie\'ye koy ve tabloda gezerken trie\'de de aynı anda ilerle.', 'Put the words into a trie and move through the trie while you move across the board.'),
        t('Her hücreden DFS başlat. Harf trie node\'unun çocuklarında yoksa dön. Node bir kelimenin sonuysa kelimeyi ekle ve işaretini sil. Hücreyi işaretle, komşuları dene, işareti geri al.', 'Start a DFS from every cell. Go back if the letter is not among the children of the trie node. If the node ends a word, add the word and remove its mark. Mark the cell, try the neighbours, then restore it.'),
    ],
    solution: {
        approach: t(
            'Bütün kelimeler tek bir trie\'de birleşir; tabloda atılan her adım trie\'de de atılır ve hiçbir kelimenin gitmediği yol hemen kesilir. Bulunan kelimenin işareti silindiği için aynı kelime ikinci kez eklenmez. Boşalan dalları silmek sonraki aramaları da kısaltır.',
            'All words are merged into one trie. Each step on the board is also a step in the trie, and a path that no word follows is cut immediately. Because the mark of a found word is removed, it is not added twice. Removing empty branches shortens later searches as well.',
        ),
        bruteForce: t(
            'Word Search çözümünü her kelime için çağırmak doğru sonucu verir, ama süre kelime sayısıyla çarpılır.',
            'Calling the Word Search solution for every word gives the right result, but multiplies the time by the number of words.',
        ),
        js: `
function findWords(board, words) {
    const root = {}
    for (const word of words) { // {{0}}
        let node = root
        for (const char of word) node = node[char] ??= {}
        node.word = word
    }

    const found = []
    const search = (r, c, parent) => {
        const char = board[r]?.[c]
        const node = char && parent[char]
        if (!node) return // {{1}}
        if (node.word) {
            found.push(node.word) // {{2}}
            delete node.word
        }
        board[r][c] = ''
        search(r + 1, c, node)
        search(r - 1, c, node)
        search(r, c + 1, node)
        search(r, c - 1, node)
        board[r][c] = char
        if (Object.keys(node).length === 0) delete parent[char] // {{3}}
    }
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[0].length; c++) search(r, c, root)
    }
    return found
}`,
        python: `
def find_words(board, words):
    root = {}
    for word in words:  # {{0}}
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node['word'] = word

    rows, cols = len(board), len(board[0])
    found = []

    def search(r, c, parent):
        char = board[r][c]
        node = parent.get(char)
        if node is None:  # {{1}}
            return
        if 'word' in node:  # {{2}}
            found.append(node.pop('word'))
        board[r][c] = ''
        if r + 1 < rows:
            search(r + 1, c, node)
        if r > 0:
            search(r - 1, c, node)
        if c + 1 < cols:
            search(r, c + 1, node)
        if c > 0:
            search(r, c - 1, node)
        board[r][c] = char
        if not node:  # {{3}}
            del parent[char]

    for r in range(rows):
        for c in range(cols):
            search(r, c, root)
    return found`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    private static class Node {
        Node[] next = new Node[26];
        String word;
    }

    private final List<String> found = new ArrayList<>();

    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String word : words) { // {{0}}
            Node node = root;
            for (char c : word.toCharArray()) {
                if (node.next[c - 'a'] == null) node.next[c - 'a'] = new Node();
                node = node.next[c - 'a'];
            }
            node.word = word;
        }
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) search(board, r, c, root);
        }
        return found;
    }

    private void search(char[][] board, int r, int c, Node parent) {
        if (r < 0 || c < 0 || r == board.length || c == board[0].length || board[r][c] == '#') return;
        char letter = board[r][c];
        Node node = parent.next[letter - 'a'];
        if (node == null) return; // {{1}}
        if (node.word != null) {
            found.add(node.word); // {{2}}
            node.word = null;
        }
        board[r][c] = '#';
        search(board, r + 1, c, node);
        search(board, r - 1, c, node);
        search(board, r, c + 1, node);
        search(board, r, c - 1, node);
        board[r][c] = letter;
    }
}`,
        time: 'O(m · n · 3^L)',
        space: 'O(w · L)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
