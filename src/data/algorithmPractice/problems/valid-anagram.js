import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('isAnagram', ['String', 'String'], 'boolean')
const params = [{ name: 's', type: 'json' }, { name: 't', type: 'json' }]
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Valid Anagram sorusunu tarayıcıda çöz: iki string aynı harflerden mi oluşuyor, harf sayarak tek geçişte bul ve gerçek testlerle dene.',
        'Solve Valid Anagram in your browser: check whether two strings use exactly the same letters by counting them, with real tests.',
    ),
    statement: t(
        'Bir karıştırma fonksiyonunu test ediyorsun: kelimenin harflerinin yerini değiştirmesi gerekiyor, ama hiçbir harfi kaybetmemeli ve yeni harf eklememeli.\n\n`t`, `s` ile **aynı harflerden ve aynı adetlerle** oluşuyorsa `true`, aksi hâlde `false` döndür. İki string aynıysa da cevap `true`\'dur.',
        'You are testing a shuffle function: it should change the positions of the letters of a word without losing or adding any.\n\nReturn `true` if `t` consists of the **same letters with the same counts** as `s`, and `false` otherwise. The answer is also `true` if both strings are equal.',
    ),
    qaContext: t(
        'Sırası garanti edilmeyen bir API response\'unu doğrularken yaptığın şey budur: elemanların yerini değil, hangilerinden kaç tane olduğunu karşılaştırırsın.',
        'This is what you do when you verify an API response without a guaranteed order: you compare how many of each item there are, not where they are.',
    ),
    constraints: [
        t('1 ≤ s, t uzunluğu ≤ 100.000', '1 ≤ length of s, t ≤ 100,000'),
        t('Yalnızca a-z arası küçük harfler', 'Lower case letters a-z only'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [t('Bu harften kalmadı: fazladan var', 'None of this letter left: there is an extra one')],
    starter: starterFor(entry, params),
    tests: [
        example(['kasap', 'pasak'], true, t('aynı harfler, farklı sıra', 'same letters, different order')),
        example(['test', 'tese'], false, t('harf adetleri farklı', 'different letter counts'), t('İlkinde iki t, ikincisinde iki e var', 'The first has two t, the second has two e')),
        example(['log', 'logo'], false, t('uzunluk farklı', 'different length')),
        hidden(['a', 'a'], true, t('tek harf, aynı', 'single letter, equal')),
        hidden(['a', 'b'], false, t('tek harf, farklı', 'single letter, different')),
        hidden(['aab', 'abb'], false, t('aynı harf kümesi, farklı adet', 'same set of letters, different counts')),
        hidden(['ad', 'bc'], false, t('harf kodlarının toplamı eşit', 'equal sum of character codes')),
        hidden(['logo', 'log'], false, t('ikinci string daha kısa', 'the second string is shorter')),
        generated(() => {
            const s = ALPHABET.repeat(3_800)
            return { args: [s, [...s].reverse().join('')], expected: true }
        }, t('yaklaşık 99.000 harf', 'about 99,000 letters')),
        generated(() => {
            const s = ALPHABET.repeat(3_800)
            return { args: [s, `${s.slice(0, -1)}a`], expected: false }
        }, t('yaklaşık 99.000 harf, tek harf farkı', 'about 99,000 letters, one letter differs')),
    ],
    hints: [
        t('Harflerin yerine değil adetlerine bak.', 'Look at the counts of the letters, not at their positions.'),
        t('Bir hash map ya da 26 elemanlı bir sayaç array\'i yeterli.', 'A hash map or a counter array with 26 entries is enough.'),
        t('Uzunluklar farklıysa hemen false. İlk string\'in harflerini say, ikinci string\'in harflerini sayaçtan düş; bir harf bittiği hâlde tekrar gerekiyorsa false.', 'Return false right away if the lengths differ. Count the letters of the first string, subtract the letters of the second; if a letter is needed but none is left, return false.'),
    ],
    solution: {
        approach: t(
            'İlk string\'in harf adetleri çıkarılır, ikinci string bu adetleri tüketir. Uzunluklar eşit olduğu için hiçbir harfin eksiye düşmemesi, bütün adetlerin aynı olduğunu kanıtlar.',
            'The letters of the first string are counted and the second string consumes those counts. Because the lengths are equal, never running out of a letter proves that all counts match.',
        ),
        bruteForce: t(
            'İki string\'i sıralayıp karşılaştırmak tek satırlık, doğru bir çözümdür ve O(n log n) sürer. Harf kümelerini karşılaştırmak ise yanlıştır: aab ile abb aynı kümeyi verir.',
            'Sorting both strings and comparing them is a correct one-liner that takes O(n log n). Comparing sets of letters is wrong: aab and abb give the same set.',
        ),
        js: `
function isAnagram(s, t) {
    if (s.length !== t.length) return false
    const counts = {}
    for (const char of s) counts[char] = (counts[char] || 0) + 1
    for (const char of t) {
        if (!counts[char]) return false // {{0}}
        counts[char]--
    }
    return true
}`,
        python: `
def is_anagram(s, t):
    if len(s) != len(t):
        return False
    counts = {}
    for char in s:
        counts[char] = counts.get(char, 0) + 1
    for char in t:
        if not counts.get(char):  # {{0}}
            return False
        counts[char] -= 1
    return True`,
        java: `
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] counts = new int[26];
        for (char c : s.toCharArray()) counts[c - 'a']++;
        for (char c : t.toCharArray()) {
            if (counts[c - 'a'] == 0) return false; // {{0}}
            counts[c - 'a']--;
        }
        return true;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
