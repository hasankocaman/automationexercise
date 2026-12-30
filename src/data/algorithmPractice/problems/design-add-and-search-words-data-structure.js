import { example, generated, hidden, t } from '../schema.js'

const toArgs = (list) => [['WordDictionary', ...list.map(([name]) => name)], [[], ...list.map(([, word]) => [word])]]
// Beklenen değerler trie'den bağımsız: eklenen kelimeler üzerinde regex.
function expectedFor(list) {
    const words = []
    return [null, ...list.map(([name, word]) => {
        if (name === 'addWord') { words.push(word); return null }
        return words.some((w) => new RegExp(`^${word}$`).test(w))
    })]
}
const run = (make, list, ...rest) => make(toArgs(list), expectedFor(list), ...rest)

/** @type {import('../schema.js').Problem} */
export default {
    kind: 'class',
    summary: t(
        'Design Add and Search Words sorusunu tarayıcıda çöz: nokta joker karakteriyle arama yapan sözlük sınıfını trie ile yaz ve dene.',
        'Solve Design Add and Search Words in your browser: write a dictionary class with wildcard search using a trie and run real tests.',
    ),
    statement: t(
        'Test verisi arayan bir araca joker karakter desteği ekliyorsun: `.` herhangi **tek bir** harfin yerine geçer.\n\n`WordDictionary` sınıfını yaz:\n\n- `addWord(word)` kelimeyi ekler (Python\'da `add_word`)\n- `search(pattern)` eklenmiş bir kelime desenle **baştan sona** eşleşiyorsa `true` döndürür\n\nÖrneğin `t.st`, `test` ile eşleşir ama `tests` ile eşleşmez.',
        'You are adding wildcard support to a tool that searches test data: `.` stands for any **single** letter.\n\nWrite the class `WordDictionary`:\n\n- `addWord(word)` adds the word (`add_word` in Python)\n- `search(pattern)` returns `true` if an added word matches the pattern **from start to end**\n\nFor example `t.st` matches `test` but not `tests`.',
    ),
    qaContext: t(
        'Joker karakterli aramalarda en sık atlanan test case\'ler uzunlukla ilgilidir: desen kelimeden bir harf kısa ya da uzunken sonuç ne olmalı? Aynı soru, URL deseniyle request yakalayan mock\'larda da karşına çıkar.',
        'With wildcard search, the test cases most often missed are about length: what should happen when the pattern is one letter shorter or longer than the word? The same question comes up with mocks that intercept requests by URL pattern.',
    ),
    constraints: [
        t('1 ≤ kelime ve desen uzunluğu ≤ 25', '1 ≤ length of word and pattern ≤ 25'),
        t('Kelimeler a-z; desenler a-z ve nokta', 'Words use a-z; patterns use a-z and the dot'),
        t('Toplam çağrı sayısı en fazla 20.000', 'At most 20,000 calls in total'),
        t('Bir desende en fazla 3 nokta vardır', 'A pattern contains at most 3 dots'),
    ],
    targetComplexity: 'O(L)',
    entry: {
        js: 'WordDictionary',
        python: 'WordDictionary',
        java: {
            class: 'WordDictionary',
            methods: {
                addWord: { params: ['String'], returns: 'void' },
                search: { params: ['String'], returns: 'boolean' },
            },
        },
    },
    params: [],
    compare: 'ops',
    comments: [
        t('Nokta: bütün çocukları dene', 'Dot: try every child'),
        t('Desen bitti: burada bir kelime de bitmeli', 'The pattern ended: a word must end here too'),
    ],
    starter: {
        js: `
class WordDictionary {
    constructor() {
        // {{todo}}
    }

    addWord(word) {
    }

    search(pattern) {
    }
}`,
        python: `
class WordDictionary:
    def __init__(self):
        # {{todo}}
        pass

    def add_word(self, word):
        pass

    def search(self, pattern):
        pass`,
        java: `
import java.util.*;

class WordDictionary {
    public void addWord(String word) {
        // {{todo}}
    }

    public boolean search(String pattern) {
        return false;
    }
}`,
    },
    tests: [
        run(example, [['addWord', 'test'], ['addWord', 'text'], ['search', 'te.t'], ['search', 't.xt'], ['search', 'tent']], t('ortada joker', 'a wildcard in the middle')),
        run(example, [['addWord', 'user'], ['search', 'use'], ['search', 'use.'], ['search', 'user.']], t('uzunluk tam tutmalı', 'the length must match exactly'), t('Nokta boş geçilemez, tam bir harf demektir', 'A dot cannot be empty, it means exactly one letter')),
        run(hidden, [['search', 'a'], ['search', '.']], t('boş sözlük', 'empty dictionary')),
        run(hidden, [['addWord', 'a'], ['search', '.'], ['search', '..'], ['search', 'b']], t('tek harfli kelime', 'a word with one letter')),
        run(hidden, [['addWord', 'bug'], ['search', '...'], ['search', '..g'], ['search', 'b..'], ['search', '..b']], t('birden çok joker', 'several wildcards')),
        run(hidden, [['addWord', 'abx'], ['addWord', 'cdy'], ['search', '.bx'], ['search', '.by']], t('ilk dal tutmazsa diğeri denenir, dallar karışmaz', 'if one branch fails the other is tried, and branches do not mix')),
        run(hidden, [['addWord', 'log'], ['addWord', 'login'], ['search', 'log..'], ['search', 'lo.'], ['search', 'log.']], t('biri diğerinin başlangıcı olan kelimeler', 'words where one is the beginning of the other')),
        run(hidden, [['addWord', 'run'], ['addWord', 'run'], ['search', 'r.n'], ['search', 'r.m']], t('aynı kelime iki kez eklenir', 'the same word is added twice')),
        generated(() => {
            const word = (i) => `${'q'.repeat(20)}${[...String(i).padStart(4, '0')].map((d) => 'abcdefghij'[d]).join('')}`
            const list = []
            const expected = [null]
            for (let i = 0; i < 10_000; i++) { list.push(['addWord', word(i)]); expected.push(null) }
            for (let i = 0; i < 10_000; i++) {
                const found = i % 2 === 0
                list.push(['search', found ? word(i).replace(/.$/, '.') : `${word(i).slice(0, 22)}.z`])
                expected.push(found)
            }
            return { args: toArgs(list), expected }
        }, t('10.000 kelime, 10.000 jokerli arama', '10,000 words and 10,000 wildcard lookups')),
    ],
    hints: [
        t('Joker olmasaydı bu Implement Trie sorusu olurdu. Nokta geldiğinde kaç farklı yol olabilir?', 'Without wildcards this would be Implement Trie. How many ways can the path continue at a dot?'),
        t('Kelimeleri trie\'de tut, aramayı recursive yap: (node, desendeki index).', 'Keep the words in a trie and make the search recursive: (node, index in the pattern).'),
        t('Desen bittiyse node\'un kelime sonu işaretini döndür. Harf ise tek çocuğa in. Nokta ise çocuklardan herhangi biri kalan desenle eşleşiyorsa true döndür.', 'If the pattern ended return the end-of-word mark of the node. For a letter go to that one child. For a dot return true if any child matches the rest of the pattern.'),
    ],
    solution: {
        approach: t(
            'Kelimeler trie\'de saklanır. Harfte arama tek yola devam eder, noktada her çocuğa dallanır. Desen bittiğinde kelime sonu işaretine bakmak, önekin kelime sayılmasını önler. Nokta sayısı az olduğu sürece süre desenin uzunluğuyla orantılıdır; yalnızca noktalardan oluşan bir desen en kötü durumda bütün trie\'yi gezer.',
            'The words are stored in a trie. For a letter the search follows one path, for a dot it branches into every child. Checking the end-of-word mark at the end of the pattern prevents a prefix from counting as a word. With few dots the time is proportional to the length of the pattern; a pattern made only of dots visits the whole trie in the worst case.',
        ),
        bruteForce: t(
            'Her aramada bütün kelimeleri desenle karşılaştırmak O(n · L) sürer: 10.000 kelime ve 10.000 aramada 100 milyon karşılaştırma.',
            'Comparing the pattern with all words on every search takes O(n · L): 100 million comparisons for 10,000 words and 10,000 searches.',
        ),
        js: `
class WordDictionary {
    constructor() {
        this.root = { next: {}, isWord: false }
    }

    addWord(word) {
        let node = this.root
        for (const char of word) {
            node.next[char] ??= { next: {}, isWord: false }
            node = node.next[char]
        }
        node.isWord = true
    }

    search(pattern) {
        const match = (node, i) => {
            if (!node) return false
            if (i === pattern.length) return node.isWord // {{1}}
            if (pattern[i] === '.') { // {{0}}
                return Object.values(node.next).some((child) => match(child, i + 1))
            }
            return match(node.next[pattern[i]], i + 1)
        }
        return match(this.root, 0)
    }
}`,
        python: `
class Node:
    def __init__(self):
        self.next = {}
        self.is_word = False


class WordDictionary:
    def __init__(self):
        self.root = Node()

    def add_word(self, word):
        node = self.root
        for char in word:
            if char not in node.next:
                node.next[char] = Node()
            node = node.next[char]
        node.is_word = True

    def search(self, pattern):
        def match(node, i):
            if node is None:
                return False
            if i == len(pattern):  # {{1}}
                return node.is_word
            if pattern[i] == '.':  # {{0}}
                return any(match(child, i + 1) for child in node.next.values())
            return match(node.next.get(pattern[i]), i + 1)

        return match(self.root, 0)`,
        java: `
class WordDictionary {
    private static class Node {
        Node[] next = new Node[26];
        boolean isWord;
    }

    private final Node root = new Node();

    public void addWord(String word) {
        Node node = root;
        for (char c : word.toCharArray()) {
            if (node.next[c - 'a'] == null) node.next[c - 'a'] = new Node();
            node = node.next[c - 'a'];
        }
        node.isWord = true;
    }

    public boolean search(String pattern) {
        return match(root, pattern, 0);
    }

    private boolean match(Node node, String pattern, int i) {
        if (node == null) return false;
        if (i == pattern.length()) return node.isWord; // {{1}}
        char c = pattern.charAt(i);
        if (c != '.') return match(node.next[c - 'a'], pattern, i + 1);
        for (Node child : node.next) { // {{0}}
            if (match(child, pattern, i + 1)) return true;
        }
        return false;
    }
}`,
        time: 'O(L)',
        space: 'O(n · L)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
