import { example, generated, hidden, t } from '../schema.js'

// [['insert', 'log'], ...] -> { args, expected }; beklenen değerler düz bir listeyle hesaplanır.
function calls(list) {
    const words = new Set()
    const expected = list.map(([name, word]) => {
        if (name === 'insert') { words.add(word); return null }
        if (name === 'search') return words.has(word)
        return [...words].some((w) => w.startsWith(word))
    })
    return {
        args: [['Trie', ...list.map(([name]) => name)], [[], ...list.map(([, word]) => [word])]],
        expected: [null, ...expected],
    }
}
const run = (make, list, ...rest) => {
    const { args, expected } = calls(list)
    return make(args, expected, ...rest)
}

/** @type {import('../schema.js').Problem} */
export default {
    kind: 'class',
    summary: t(
        'Implement Trie sorusunu tarayıcıda çöz: kelime ve önek arayan prefix tree sınıfını yaz, gerçek test çağrılarıyla adım adım dene.',
        'Solve Implement Trie in your browser: write a prefix tree class that finds words and prefixes and check it with real sequences of calls.',
    ),
    statement: t(
        'Arama kutusunun otomatik tamamlaması için bir **trie** (prefix tree) yazıyorsun. Trie, ortak başlangıcı olan kelimeleri aynı yolda saklar.\n\n`Trie` sınıfını yaz:\n\n- `insert(word)` kelimeyi ekler\n- `search(word)` tam olarak bu kelime eklenmişse `true` döndürür\n- `startsWith(prefix)` eklenmiş kelimelerden biri `prefix` ile başlıyorsa `true` döndürür (Python\'da `starts_with`)',
        'You are writing a **trie** (prefix tree) for the autocomplete of a search box. A trie stores words with a shared beginning on the same path.\n\nWrite the class `Trie`:\n\n- `insert(word)` adds the word\n- `search(word)` returns `true` if exactly this word was added\n- `startsWith(prefix)` returns `true` if any added word begins with `prefix` (`starts_with` in Python)',
    ),
    qaContext: t(
        'Otomatik tamamlamayı test ederken en verimli örnek, biri diğerinin başlangıcı olan iki kelimedir: "log" ve "login". Önek ile tam kelimeyi karıştıran hata yalnızca böyle bir veriyle görünür.',
        'When testing autocomplete, the most useful example is two words where one is the beginning of the other: "log" and "login". A bug that confuses a prefix with a full word only shows up with such data.',
    ),
    constraints: [
        t('1 ≤ kelime uzunluğu ≤ 50, yalnızca a-z', '1 ≤ word length ≤ 50, a-z only'),
        t('Toplam çağrı sayısı en fazla 20.000', 'At most 20,000 calls in total'),
    ],
    targetComplexity: 'O(L)',
    entry: {
        js: 'Trie',
        python: 'Trie',
        java: {
            class: 'Trie',
            methods: {
                insert: { params: ['String'], returns: 'void' },
                search: { params: ['String'], returns: 'boolean' },
                startsWith: { params: ['String'], returns: 'boolean' },
            },
        },
    },
    params: [],
    compare: 'ops',
    comments: [
        t('Burada bir kelime bitiyor', 'A word ends here'),
        t('Yolu izle; harf yoksa null', 'Follow the path; null if a letter is missing'),
    ],
    starter: {
        js: `
class Trie {
    constructor() {
        // {{todo}}
    }

    insert(word) {
    }

    search(word) {
    }

    startsWith(prefix) {
    }
}`,
        python: `
class Trie:
    def __init__(self):
        # {{todo}}
        pass

    def insert(self, word):
        pass

    def search(self, word):
        pass

    def starts_with(self, prefix):
        pass`,
        java: `
import java.util.*;

class Trie {
    public void insert(String word) {
        // {{todo}}
    }

    public boolean search(String word) {
        return false;
    }

    public boolean startsWith(String prefix) {
        return false;
    }
}`,
    },
    tests: [
        run(example, [['insert', 'login'], ['search', 'login'], ['search', 'log'], ['startsWith', 'log'], ['insert', 'log'], ['search', 'log']], t('önek ile kelime farkı', 'a prefix is not a word'), t('"log" önce yalnızca önektir, eklenince kelime olur', '"log" is only a prefix at first and becomes a word once added')),
        run(example, [['insert', 'cart'], ['startsWith', 'care'], ['startsWith', 'cart']], t('ortak başlangıçtan sonra ayrılan harf', 'a letter that differs after a shared start')),
        run(hidden, [['search', 'a'], ['startsWith', 'a']], t('boş trie', 'empty trie')),
        run(hidden, [['insert', 'a'], ['search', 'a'], ['search', 'aa'], ['startsWith', 'aa']], t('aranan, eklenenden uzun', 'the searched word is longer than the added one')),
        run(hidden, [['insert', 'test'], ['insert', 'test'], ['search', 'test'], ['search', 'tes']], t('aynı kelime iki kez eklenir', 'the same word is added twice')),
        run(hidden, [['insert', 'order'], ['search', 'rder'], ['startsWith', 'der']], t('ortadan başlayan parça önek değildir', 'a part from the middle is not a prefix')),
        run(hidden, [['insert', 'testing'], ['insert', 'test'], ['search', 'testing'], ['search', 'test'], ['search', 'testin']], t('kısa kelime sonra eklenince uzun kelime kaybolmaz', 'adding a shorter word later does not lose the longer one')),
        run(hidden, [['insert', 'ab'], ['insert', 'cd'], ['search', 'ad'], ['startsWith', 'c']], t('iki kelimenin harfleri karışmaz', 'letters of two words are not mixed')),
        generated(() => {
            const word = (i) => [...String(i)].map((d) => 'abcdefghij'[d]).join('').padStart(40, 'z')
            const list = []
            for (let i = 0; i < 10_000; i++) list.push(['insert', word(i)])
            // Beklenen: ilk 5.000 arama bulunur, sonraki 5.000 önek yoktur.
            for (let i = 0; i < 5_000; i++) list.push(['search', word(i)])
            for (let i = 0; i < 5_000; i++) list.push(['startsWith', `${'z'.repeat(20)}y${word(i).slice(-4)}`])
            return {
                args: [['Trie', ...list.map(([name]) => name)], [[], ...list.map(([, w]) => [w])]],
                expected: [null, ...Array(10_000).fill(null), ...Array(5_000).fill(true), ...Array(5_000).fill(false)],
            }
        }, t('10.000 kelime, 10.000 arama', '10,000 words and 10,000 lookups')),
    ],
    hints: [
        t('"login" ve "logout" aynı üç harfle başlar. Bu harfleri iki kez saklamadan nasıl tutarsın?', '"login" and "logout" start with the same three letters. How can you store them without keeping those letters twice?'),
        t('Her node, harften bir sonraki node\'a giden bir map tutsun. Ayrıca "burada kelime bitiyor" bilgisine ihtiyacın var.', 'Let every node keep a map from a letter to the next node. You also need a mark that says a word ends here.'),
        t('insert: harfleri izle, eksik node\'u oluştur, sonuncuyu işaretle. Arama için ortak bir yardımcı yaz: yolu izleyip son node\'u döndürsün. search işarete de bakar, startsWith yalnızca node\'un varlığına.', 'insert: follow the letters, create missing nodes and mark the last one. Write a shared helper for lookups that follows the path and returns the last node. search also checks the mark, startsWith only whether the node exists.'),
    ],
    solution: {
        approach: t(
            'Her harf bir adım, her node bir önek demektir. Kelime sonu işareti, `search` ile `startsWith` arasındaki tek farktır. Bütün işlemlerin süresi kelimenin uzunluğuna (L) bağlıdır, kaç kelime eklendiğine değil.',
            'Each letter is one step and each node stands for a prefix. The end-of-word mark is the only difference between `search` and `startsWith`. The cost of every operation depends on the length of the word (L), not on how many words were added.',
        ),
        bruteForce: t(
            'Kelimeleri bir set\'te tutmak search için yeterince hızlıdır, ama startsWith bütün kelimeleri tarar: 10.000 kelimede her tuş vuruşu 10.000 karşılaştırma demektir.',
            'Keeping the words in a set is fast enough for search, but startsWith has to scan all of them: with 10,000 words every key press costs 10,000 comparisons.',
        ),
        js: `
class Trie {
    constructor() {
        this.root = { next: {}, isWord: false }
    }

    insert(word) {
        let node = this.root
        for (const char of word) {
            node.next[char] ??= { next: {}, isWord: false }
            node = node.next[char]
        }
        node.isWord = true // {{0}}
    }

    find(text) { // {{1}}
        let node = this.root
        for (const char of text) {
            node = node.next[char]
            if (!node) return null
        }
        return node
    }

    search(word) {
        return this.find(word)?.isWord === true
    }

    startsWith(prefix) {
        return this.find(prefix) !== null
    }
}`,
        python: `
class Node:
    def __init__(self):
        self.next = {}
        self.is_word = False


class Trie:
    def __init__(self):
        self.root = Node()

    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.next:
                node.next[char] = Node()
            node = node.next[char]
        node.is_word = True  # {{0}}

    def find(self, text):  # {{1}}
        node = self.root
        for char in text:
            node = node.next.get(char)
            if node is None:
                return None
        return node

    def search(self, word):
        node = self.find(word)
        return node is not None and node.is_word

    def starts_with(self, prefix):
        return self.find(prefix) is not None`,
        java: `
class Trie {
    private static class Node {
        Node[] next = new Node[26];
        boolean isWord;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node node = root;
        for (char c : word.toCharArray()) {
            if (node.next[c - 'a'] == null) node.next[c - 'a'] = new Node();
            node = node.next[c - 'a'];
        }
        node.isWord = true; // {{0}}
    }

    private Node find(String text) { // {{1}}
        Node node = root;
        for (char c : text.toCharArray()) {
            node = node.next[c - 'a'];
            if (node == null) return null;
        }
        return node;
    }

    public boolean search(String word) {
        Node node = find(word);
        return node != null && node.isWord;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }
}`,
        time: 'O(L)',
        space: 'O(n · L)',
    },
    relatedSection: '5-state-machine-make-ui-waits',
}
