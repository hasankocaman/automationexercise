import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('wordBreak', ['String', 'List<String>'], 'boolean')
const params = [{ name: 's', type: 'json' }, { name: 'words', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Word Break sorusunu tarayıcıda çöz: bitişik yazılmış bir metin sözlükteki kelimelere tam bölünebiliyor mu, bul ve testlerle dene.',
        'Solve Word Break in your browser: decide whether a text without spaces can be split completely into dictionary words, with real tests.',
    ),
    statement: t(
        'Ekipte test id\'leri boşluksuz yazılmış: `loginbutton`. Bir linter, id\'nin yalnızca izin verilen kelimelerden oluştuğunu kontrol edecek.\n\n`s` metni, `words` listesindeki kelimeler arka arkaya eklenerek **tam olarak** elde edilebiliyorsa `true`, yoksa `false` döndür. Bir kelime birden çok kez kullanılabilir, bütün kelimelerin kullanılması gerekmez.',
        'The test ids of a team are written without spaces: `loginbutton`. A linter has to check that an id consists only of allowed words.\n\nReturn `true` if the text `s` can be built **exactly** by joining words from the list `words`, otherwise `false`. A word can be used several times and not every word has to be used.',
    ),
    qaContext: t(
        'Açgözlü eşleme regex\'lerde de aynı hatayı yapar: önce en uzun parçayı alır, kalan kısım tutmayınca geri dönmesi gerekir. Geri dönüş sayısı patladığında buna "catastrophic backtracking" denir ve tek bir girdi servisi kilitleyebilir.',
        'Greedy matching makes the same mistake in regular expressions: it takes the longest part first and has to go back when the rest does not fit. When the number of retries explodes it is called "catastrophic backtracking", and a single input can block a service.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 2.000', '1 ≤ length of s ≤ 2,000'),
        t('1 ≤ words uzunluğu ≤ 1.000, 1 ≤ kelime uzunluğu ≤ 20', '1 ≤ length of words ≤ 1,000, 1 ≤ word length ≤ 20'),
        t('Yalnızca küçük harf a-z', 'Lowercase a-z only'),
    ],
    targetComplexity: 'O(n · L²)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('reachable[i]: ilk i karakter tam bölünebiliyor', 'reachable[i]: the first i characters can be split completely'),
        t('Son kelime start\'ta başlıyorsa öncesi de bölünebilmeli', 'If the last word begins at start, everything before it must be splittable too'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['loginbutton', ['login', 'button', 'link']], true, t('iki kelime', 'two words')),
        example(['orderid', ['order', 'orde', 'ri']], false, t('sonda harf artıyor', 'letters are left over at the end'), t('order + id ve orde + ri + d: ikisi de tamamlanmıyor', 'order + id and orde + ri + d: neither is complete')),
        hidden(['a', ['a']], true, t('tek harf', 'single letter')),
        hidden(['a', ['b']], false, t('tek harf, sözlükte yok', 'single letter that is not in the list')),
        hidden(['testtest', ['test']], true, t('aynı kelime iki kez', 'the same word twice')),
        hidden(['userid', ['user', 'use', 'rid']], true, t('en uzun kelimeyle başlamak çıkmaza girer', 'starting with the longest word is a dead end')),
        hidden(['abcd', ['a', 'ab', 'cd']], true, t('en kısa kelimeyle başlamak çıkmaza girer', 'starting with the shortest word is a dead end')),
        hidden(['go', ['gone']], false, t('kelime metinden uzun', 'the word is longer than the text')),
        hidden(['xlog', ['log']], false, t('başta fazladan harf', 'an extra letter at the beginning')),
        generated(() => ({
            args: [`${'a'.repeat(1_999)}b`, Array.from({ length: 10 }, (_, i) => 'a'.repeat(i + 1))], expected: false,
        }), t('2.000 karakter, son harf uymuyor: her yolu denemek süreyi aşar', '2,000 characters, the last one does not fit: trying every path runs out of time')),
    ],
    hints: [
        t('Metnin ilk i karakterinin bölünebildiğini bilseydin, bu bilgi sonrasında ne işe yarardı?', 'If you knew that the first i characters can be split, how would that help with what follows?'),
        t('Her konum için "buraya kadar bölünebilir mi?" cevabını bir array\'de tut ve kelimeleri bir set\'e koy.', 'Keep the answer to "can it be split up to here?" for every position in an array and put the words into a set.'),
        t('reachable[0] = true. Her end için geriye doğru start dene (en uzun kelime kadar): reachable[start] doğruysa ve s\'nin start-end arası set\'teyse reachable[end] = true.', 'reachable[0] = true. For each end try start positions backwards (up to the longest word): if reachable[start] is true and the part of s from start to end is in the set, then reachable[end] = true.'),
    ],
    solution: {
        approach: t(
            'Her konumun sonucu bir kez hesaplanır, bu yüzden aynı kalan metin ikinci kez çözülmez. start\'ı en uzun kelimenin uzunluğuyla (L) sınırlamak gereksiz karşılaştırmaları atar; L² çarpanının ikinci L\'si parçayı kesip set\'te aramanın maliyetidir.',
            'The result for each position is computed once, so the same remaining text is never solved twice. Limiting start by the length of the longest word (L) removes useless comparisons; the second L in L² is the cost of cutting out the part and looking it up in the set.',
        ),
        bruteForce: t(
            'Her kelimeyi deneyip kalan için aynı fonksiyonu çağırmak üsteldir. Sonuçları konuma göre saklamak (memoization) aynı kodu hızlandırır.',
            'Trying every word and calling the same function for the rest is exponential. Storing the results by position (memoization) makes the same code fast.',
        ),
        js: `
function wordBreak(s, words) {
    const allowed = new Set(words)
    const longest = Math.max(...words.map((word) => word.length))
    const reachable = new Array(s.length + 1).fill(false) // {{0}}
    reachable[0] = true
    for (let end = 1; end <= s.length; end++) {
        for (let start = end - 1; start >= Math.max(0, end - longest); start--) {
            if (reachable[start] && allowed.has(s.slice(start, end))) { // {{1}}
                reachable[end] = true
                break
            }
        }
    }
    return reachable[s.length]
}`,
        python: `
def word_break(s, words):
    allowed = set(words)
    longest = max(len(word) for word in words)
    reachable = [True] + [False] * len(s)  # {{0}}
    for end in range(1, len(s) + 1):
        for start in range(end - 1, max(0, end - longest) - 1, -1):
            if reachable[start] and s[start:end] in allowed:  # {{1}}
                reachable[end] = True
                break
    return reachable[-1]`,
        java: `
import java.util.HashSet;
import java.util.List;
import java.util.Set;

class Solution {
    public boolean wordBreak(String s, List<String> words) {
        Set<String> allowed = new HashSet<>(words);
        int longest = 0;
        for (String word : words) longest = Math.max(longest, word.length());
        boolean[] reachable = new boolean[s.length() + 1]; // {{0}}
        reachable[0] = true;
        for (int end = 1; end <= s.length(); end++) {
            for (int start = end - 1; start >= Math.max(0, end - longest); start--) {
                if (reachable[start] && allowed.contains(s.substring(start, end))) { // {{1}}
                    reachable[end] = true;
                    break;
                }
            }
        }
        return reachable[s.length()];
    }
}`,
        time: 'O(n · L²)',
        space: 'O(n)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
