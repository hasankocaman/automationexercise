import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('alienOrder', ['String[]'], 'String')
const params = [{ name: 'words', type: 'json' }]

// Verilen harf sırası kelime listesini gerçekten sıralı yapıyor mu?
function respectsOrder(order, words) {
    const rank = new Map([...order].map((char, i) => [char, i]))
    for (let i = 1; i < words.length; i++) {
        const [a, b] = [words[i - 1], words[i]]
        const at = [...a].findIndex((char, k) => char !== b[k])
        if (at >= 0 && at < b.length && rank.get(a[at]) > rank.get(b[at])) return false
    }
    return true
}

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Alien Dictionary sorusunu tarayıcıda çöz: sıralı kelimelerden bilinmeyen alfabenin harf sırasını topological sort ile çıkar ve dene.',
        'Solve Alien Dictionary in your browser: derive the letter order of an unknown alphabet from sorted words with topological sort.',
    ),
    statement: t(
        'Bir uygulama kelimeleri kendine özgü bir harf sırasına göre listeliyor. Sıralama kuralı belgelenmemiş; elinde yalnızca **bu sıraya göre dizilmiş** `words` listesi var.\n\nListede geçen bütün harfleri, listeyle uyumlu bir sırada tek bir string olarak döndür. Birden fazla geçerli sıra olabilir, herhangi biri kabul edilir.\n\nŞu iki durumda boş string `""` döndür:\n\n- Kurallar birbiriyle çelişiyorsa (harfler arasında döngü varsa)\n- Uzun bir kelime, kendi başlangıcı olan kısa kelimeden önce geliyorsa (`"logs"`, sonra `"log"`); hiçbir alfabe bunu sıralı yapamaz',
        'An application lists words by its own letter order. The sorting rule is not documented; all you have is `words`, a list that **is sorted by that order**.\n\nReturn all letters that appear in the list as one string, in an order that is consistent with the list. There may be several valid orders and any of them is accepted.\n\nReturn an empty string `""` in these two cases:\n\n- The rules contradict each other (there is a cycle among the letters)\n- A longer word comes before a shorter word that is its beginning (`"logs"`, then `"log"`); no alphabet can make this sorted',
    ),
    qaContext: t(
        'Belgelenmemiş bir kuralı çıktılardan çıkarmak, eski bir sistemi test ederken sık yaptığın iştir. Çelişen iki örnek bulmak da değerli bir sonuçtur: kuralın kendisinin tutarsız olduğunu kanıtlar.',
        'Deriving an undocumented rule from outputs is common work when testing a legacy system. Finding two contradicting examples is a valuable result as well: it proves that the rule itself is inconsistent.',
    ),
    constraints: [
        t('1 ≤ words uzunluğu ≤ 5.000', '1 ≤ length of words ≤ 5,000'),
        t('1 ≤ kelime uzunluğu ≤ 100, yalnızca a-z', '1 ≤ word length ≤ 100, a-z only'),
    ],
    targetComplexity: 'O(C)',
    entry,
    params,
    compare: 'custom',
    check: ({ args: [words], actual, expected }) => {
        if (typeof actual !== 'string') return false
        if (expected === '') return actual === ''
        const letters = new Set(words.join(''))
        return actual.length === letters.size && [...actual].every((char) => letters.has(char))
            && new Set(actual).size === letters.size && respectsOrder(actual, words)
    },
    comments: [
        t('harf -> ondan sonra gelmesi gerekenler', 'letter -> letters that must come after it'),
        t('Yalnızca ilk farklı harf bilgi verir', 'Only the first different letter gives information'),
        t('Uzun kelime kendi başlangıcından önce gelmiş: geçersiz', 'A longer word comes before its own beginning: invalid'),
        t('Döngü varsa bazı harfler hiç serbest kalmaz', 'With a cycle some letters never become free'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([['kc', 'ka', 'ca', 'cb']], 'kcab', t('tek geçerli sıra', 'one valid order'), t('kc < ka: c, a\'dan önce. ka < ca: k, c\'den önce. ca < cb: a, b\'den önce', 'kc < ka: c before a. ka < ca: k before c. ca < cb: a before b')),
        example([['a', 'b', 'a']], '', t('çelişen kurallar', 'contradicting rules'), t('a hem b\'den önce hem sonra gelemez', 'a cannot be both before and after b')),
        example([['logs', 'log']], '', t('uzun kelime kendi başlangıcından önce', 'a longer word before its own beginning')),
        hidden([['z']], 'z', t('tek harf', 'single letter')),
        hidden([['xy']], 'xy', t('tek kelime: her sıra geçerli', 'one word: any order is valid')),
        hidden([['log', 'logs']], 'logs', t('kısa kelime önce: geçerli', 'the shorter word first: valid')),
        hidden([['ab', 'ab']], 'ab', t('aynı kelime iki kez', 'the same word twice')),
        hidden([['xa', 'xb', 'bc', 'cc', 'ca']], '', t('üç harfli döngü', 'a cycle of three letters')),
        hidden([['wx', 'wy', 'zx', 'zy']], 'wzxy', t('bağımsız iki kural', 'two independent rules')),
        hidden([['ab', 'cd', 'eb', 'ed']], 'acebd', t('aynı kural birden çok kez', 'the same rule appears several times')),
        generated(() => {
            // Bilinen bir alfabeye göre sıralanmış 5.000 kelime.
            const order = 'qwertyuiopasdfghjklzxcvbnm'
            const words = Array.from({ length: 5_000 }, (_, i) => (
                order[Math.floor(i / 676)] + order[Math.floor(i / 26) % 26] + order[i % 26] + 'q'.repeat(90)
            ))
            return { args: [words], expected: order }
        }, t('5.000 kelime, 26 harf', '5,000 words, 26 letters')),
    ],
    hints: [
        t('Sıralı iki komşu kelimeden tek bir bilgi çıkar. Hangi harf çiftinden?', 'Two neighbouring words in a sorted list give exactly one piece of information. From which pair of letters?'),
        t('Her bilgi "x, y\'den önce gelir" biçiminde bir ok demektir. Harfleri node yap ve topological sort uygula.', 'Each piece of information is an arrow "x comes before y". Make the letters nodes and apply topological sort.'),
        t('Önce bütün harfleri node olarak ekle. Komşu kelimelerde ilk farklı harften ok çiz; fark yoksa ve ilk kelime daha uzunsa "" döndür. Kahn algoritmasıyla sırala; bütün harfler çıkmadıysa döngü vardır, "" döndür.', 'First add every letter as a node. Draw an arrow from the first different letters of neighbouring words; if there is none and the first word is longer return "". Sort with Kahn\'s algorithm; if not every letter came out there is a cycle, so return "".'),
    ],
    solution: {
        approach: t(
            'Komşu kelimelerin ilk farklı harfi bir sıra kuralı verir; sonraki harfler hiçbir şey söylemez. Kurallar bir graph oluşturur ve topological sort geçerli bir sıra üretir. Aynı kuralı iki kez saymamak gerekir, yoksa harfin sayacı hiç 0\'a inmez. Toplam süre, bütün kelimelerin karakter sayısı (C) ile orantılıdır.',
            'The first different letter of neighbouring words gives one ordering rule; the letters after it say nothing. The rules form a graph, and topological sort produces a valid order. The same rule must not be counted twice, or the counter of a letter never reaches 0. The total time is proportional to the number of characters (C) in all words.',
        ),
        js: `
function alienOrder(words) {
    const after = new Map() // {{0}}
    const waiting = new Map()
    for (const char of words.join('')) {
        after.set(char, new Set())
        waiting.set(char, 0)
    }
    for (let i = 1; i < words.length; i++) {
        const [a, b] = [words[i - 1], words[i]]
        let k = 0
        while (k < a.length && k < b.length && a[k] === b[k]) k++
        if (k === b.length && a.length > b.length) return '' // {{2}}
        if (k < a.length && k < b.length && !after.get(a[k]).has(b[k])) { // {{1}}
            after.get(a[k]).add(b[k])
            waiting.set(b[k], waiting.get(b[k]) + 1)
        }
    }
    const order = [...waiting.keys()].filter((char) => waiting.get(char) === 0)
    for (const char of order) {
        for (const next of after.get(char)) {
            waiting.set(next, waiting.get(next) - 1)
            if (waiting.get(next) === 0) order.push(next)
        }
    }
    return order.length === after.size ? order.join('') : '' // {{3}}
}`,
        python: `
def alien_order(words):
    after = {char: set() for word in words for char in word}  # {{0}}
    waiting = {char: 0 for char in after}
    for a, b in zip(words, words[1:]):
        pair = next(((x, y) for x, y in zip(a, b) if x != y), None)  # {{1}}
        if pair is None:
            if len(a) > len(b):  # {{2}}
                return ''
            continue
        x, y = pair
        if y not in after[x]:
            after[x].add(y)
            waiting[y] += 1

    order = [char for char in waiting if waiting[char] == 0]
    for char in order:
        for following in after[char]:
            waiting[following] -= 1
            if waiting[following] == 0:
                order.append(following)
    return ''.join(order) if len(order) == len(after) else ''  # {{3}}`,
        java: `
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

class Solution {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> after = new HashMap<>(); // {{0}}
        Map<Character, Integer> waiting = new HashMap<>();
        for (String word : words) {
            for (char c : word.toCharArray()) {
                after.putIfAbsent(c, new HashSet<>());
                waiting.putIfAbsent(c, 0);
            }
        }
        for (int i = 1; i < words.length; i++) {
            String a = words[i - 1];
            String b = words[i];
            int shorter = Math.min(a.length(), b.length());
            int k = 0;
            while (k < shorter && a.charAt(k) == b.charAt(k)) k++;
            if (k == shorter) {
                if (a.length() > b.length()) return ""; // {{2}}
            } else if (after.get(a.charAt(k)).add(b.charAt(k))) { // {{1}}
                waiting.merge(b.charAt(k), 1, Integer::sum);
            }
        }
        StringBuilder order = new StringBuilder();
        for (char c : waiting.keySet()) if (waiting.get(c) == 0) order.append(c);
        for (int i = 0; i < order.length(); i++) {
            for (char next : after.get(order.charAt(i))) {
                waiting.merge(next, -1, Integer::sum);
                if (waiting.get(next) == 0) order.append(next);
            }
        }
        return order.length() == after.size() ? order.toString() : ""; // {{3}}
    }
}`,
        time: 'O(C)',
        space: 'O(1)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
