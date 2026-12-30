import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('groupAnagrams', ['String[]'], 'List<List<String>>')
const params = [{ name: 'words', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Group Anagrams sorusunu tarayıcıda çöz: aynı harflerden oluşan kelimeleri ortak bir anahtarla grupla ve sonucunu gerçek testlerle dene.',
        'Solve Group Anagrams in your browser: group words made of the same letters under a shared key and check the result with real tests.',
    ),
    statement: t(
        'Bir export aracı tag adlarının harflerini karıştırmış. Aynı harflerden, aynı adetlerle oluşan kelimeler aynı tag\'e ait.\n\n`words` içindeki kelimeleri grupla: harfleri ve adetleri aynı olanlar aynı gruba girer. Bütün grupları döndür. Grupların ve gruptaki kelimelerin sırası önemli değildir. Aynı kelime iki kez verilmişse grupta da iki kez yer alır.',
        'An export tool scrambled the letters of the tag names. Words made of the same letters with the same counts belong to the same tag.\n\nGroup the words in `words`: those with equal letters and counts go into the same group. Return all groups. The order of the groups and of the words inside them does not matter. If a word is given twice, it appears twice in its group.',
    ),
    qaContext: t(
        'Benzer hataları tek başlıkta toplamak aynı fikirdir: her hata mesajından değişken kısımları (id, tarih) atıp ortak bir anahtar üretirsin, aynı anahtara düşenler aynı hatadır.',
        'Grouping similar failures under one title is the same idea: you strip the variable parts (id, date) from each error message to get a shared key, and everything with that key is the same bug.',
    ),
    constraints: [
        t('1 ≤ words uzunluğu ≤ 10.000', '1 ≤ length of words ≤ 10,000'),
        t('0 ≤ kelime uzunluğu ≤ 100, yalnızca a-z', '0 ≤ word length ≤ 100, a-z only'),
    ],
    targetComplexity: 'O(n · k log k)',
    entry,
    params,
    compare: 'unordered-deep',
    comments: [t('Sıralanmış harfler, gruptaki her kelime için aynıdır', 'The sorted letters are the same for every word of a group')],
    starter: starterFor(entry, params),
    tests: [
        example([['kale', 'elak', 'test', 'leka', 'sett']], [['kale', 'elak', 'leka'], ['test', 'sett']], t('iki grup', 'two groups')),
        example([['bug', 'log']], [['bug'], ['log']], t('ortak harf var ama grup yok', 'shared letters but no group')),
        hidden([['']], [['']], t('tek boş string', 'a single empty string')),
        hidden([['', 'a', '']], [['', ''], ['a']], t('iki boş string aynı gruptadır', 'two empty strings share a group')),
        hidden([['x']], [['x']], t('tek kelime', 'single word')),
        hidden([['ab', 'ab', 'ba']], [['ab', 'ab', 'ba']], t('tekrar eden kelime korunur', 'a repeated word is kept')),
        hidden([['aab', 'abb', 'ab']], [['aab'], ['abb'], ['ab']], t('aynı harf kümesi, farklı adet', 'same set of letters, different counts')),
        hidden([['ad', 'bc', 'da']], [['ad', 'da'], ['bc']], t('harf kodlarının toplamı eşit', 'equal sum of character codes')),
        generated(() => {
            // Her grup: farklı bir "kök" ve onun ters yazılmış hâli.
            const roots = Array.from({ length: 5_000 }, (_, i) => `${[...String(i).padStart(4, '0')].map((d, k) => 'abcdefghijklmnopqrstuvwxyz'[k * 6 % 24 + (Number(d) % 6)].repeat(Number(d) + 1)).join('')}`)
            const reverse = (word) => [...word].reverse().join('')
            const groups = new Map()
            const words = [...roots, ...roots.map(reverse)]
            for (const word of words) {
                const counts = {}
                for (const c of word) counts[c] = (counts[c] || 0) + 1
                const key = Object.keys(counts).sort().map((c) => c + counts[c]).join('')
                groups.set(key, [...(groups.get(key) || []), word])
            }
            return { args: [words], expected: [...groups.values()] }
        }, t('10.000 kelime', '10,000 words')),
    ],
    hints: [
        t('Aynı gruptaki iki kelimenin ortak olan, ama başka gruplarda bulunmayan özelliği nedir?', 'What do two words of the same group share that no other group has?'),
        t('Her kelimeden bir anahtar üret ve hash map\'te anahtar -> kelime listesi tut. Harfleri sıralanmış kelime iyi bir anahtardır.', 'Create a key from each word and keep key -> list of words in a hash map. The word with its letters sorted is a good key.'),
        t('Boş bir map ile başla. Her kelimenin harflerini sırala, bu anahtar yoksa boş liste ekle, kelimeyi listeye koy. Sonunda map\'in değerlerini döndür.', 'Start with an empty map. Sort the letters of each word, add an empty list if the key is new, and put the word in the list. Finally return the values of the map.'),
    ],
    solution: {
        approach: t(
            'Harfleri sıralanmış kelime, gruptaki bütün kelimeler için aynı olan bir anahtardır. Hash map bu anahtara göre kelimeleri toplar. Kelimeler çok uzunsa sıralamak yerine 26 harfin adedinden anahtar üretmek süreyi O(n · k)\'ya indirir.',
            'The word with its letters sorted is a key shared by the whole group. A hash map collects the words by this key. For very long words, building the key from the counts of the 26 letters instead of sorting reduces the time to O(n · k).',
        ),
        bruteForce: t(
            'Her kelimeyi diğer bütün kelimelerle karşılaştırmak O(n² · k) sürer: 10.000 kelimede 50 milyon karşılaştırma.',
            'Comparing each word with all others takes O(n² · k): 50 million comparisons for 10,000 words.',
        ),
        js: `
function groupAnagrams(words) {
    const groups = new Map()
    for (const word of words) {
        const key = [...word].sort().join('') // {{0}}
        if (!groups.has(key)) groups.set(key, [])
        groups.get(key).push(word)
    }
    return [...groups.values()]
}`,
        python: `
from collections import defaultdict


def group_anagrams(words):
    groups = defaultdict(list)
    for word in words:
        key = ''.join(sorted(word))  # {{0}}
        groups[key].append(word)
    return list(groups.values())`,
        java: `
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : words) {
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters); // {{0}}
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}`,
        time: 'O(n · k log k)',
        space: 'O(n · k)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
