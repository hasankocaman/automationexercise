import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('countSubstrings', ['String'], 'int')
const params = [{ name: 's', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Palindromic Substrings sorusunu tarayıcıda çöz: bir string\'in içindeki bütün palindromları merkezden genişleyerek say ve testlerle dene.',
        'Solve Palindromic Substrings in your browser: count every palindrome inside a string by expanding around centers, with real tests.',
    ),
    statement: t(
        'Bir metin analiz aracının sayacını doğruluyorsun. Araç, metindeki palindromların (tersten de aynı okunan bölümlerin) sayısını veriyor.\n\n`s` içindeki **kesintisiz** palindrom sayısını döndür. Farklı konumdaki parçalar, yazıları aynı olsa da ayrı sayılır. Tek karakter de palindromdur.',
        'You are verifying the counter of a text analysis tool. The tool reports the number of palindromes (sections that read the same backwards) in a text.\n\nReturn how many **contiguous** palindromes `s` contains. Parts at different positions are counted separately even if their text is equal. A single character is a palindrome too.',
    ),
    qaContext: t(
        'Sayaçları test ederken elle hesaplanabilen uç örnekler seç: n tane aynı harfte cevap tam olarak n(n + 1)/2\'dir. Formülü bilinen girdi, beklenen değeri koddan bağımsız üretmenin en güvenli yoludur.',
        'When testing counters, choose extreme inputs you can calculate by hand: for n equal letters the answer is exactly n(n + 1)/2. An input with a known formula is the safest way to get an expected value that does not depend on the code.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 2.000', '1 ≤ length of s ≤ 2,000'),
        t('Yalnızca a-z arası küçük harfler', 'Lower case letters a-z only'),
    ],
    targetComplexity: 'O(n²)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Her genişleme yeni bir palindromdur', 'Every expansion is one more palindrome'),
        t('Önce tek, sonra çift uzunluklu merkez', 'First the odd center, then the even one'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['log'], 3, t('yalnızca tek harfler', 'single letters only'), t('l, o, g', 'l, o, g')),
        example(['aaa'], 6, t('aynı yazı, farklı konum', 'same text, different positions'), t('3 kez a, 2 kez aa, 1 kez aaa', '3 times a, 2 times aa, once aaa')),
        example(['abba'], 6, t('iç içe palindromlar', 'nested palindromes'), t('4 tek harf, bb ve abba', '4 single letters, bb and abba')),
        hidden(['q'], 1, t('tek karakter', 'single character')),
        hidden(['zz'], 3, t('iki eş karakter', 'two equal characters')),
        hidden(['kayak'], 7, t('tek uzunluklu iç içe yapı', 'nested structure of odd length')),
        hidden(['abab'], 6, t('üst üste binen palindromlar', 'overlapping palindromes')),
        hidden(['aabaa'], 9, t('tek ve çift merkezler birlikte', 'odd and even centers together')),
        generated(() => ({ args: ['a'.repeat(2_000)], expected: 2_001_000 }), t('2.000 aynı harf', '2,000 equal letters')),
        generated(() => ({ args: ['abc'.repeat(666)], expected: 1_998 }), t('1.998 harf, uzun palindrom yok', '1,998 letters without longer palindromes')),
    ],
    hints: [
        t('Her palindromun tek bir merkezi vardır. Merkezlere göre sayarsan hiçbirini iki kez saymazsın.', 'Every palindrome has exactly one center. If you count by center, nothing is counted twice.'),
        t('Bir merkezden iki yana genişle. Harfler eşit olduğu sürece attığın her adım yeni bir palindromdur.', 'Expand to both sides from a center. As long as the letters match, every step is a new palindrome.'),
        t('Her i için hem (i, i) hem (i, i + 1) merkezinden başla. Sınır içinde ve harfler eşitken sayacı artır, solu azalt, sağı artır.', 'For each i start from both (i, i) and (i, i + 1). While inside the bounds and the letters match, increase the counter, move left down and right up.'),
    ],
    solution: {
        approach: t(
            '2n - 1 merkezin her birinden dışarı doğru genişlenir ve her başarılı adım bir palindrom olarak sayılır. Genişleme ilk uyuşmazlıkta durur, çünkü dıştaki daha uzun parçalar da artık palindrom olamaz.',
            'From each of the 2n - 1 centers the search expands outwards, counting one palindrome per successful step. It stops at the first mismatch, because no longer part around it can be a palindrome either.',
        ),
        bruteForce: t(
            'Bütün parçaları üretip ters çevirerek karşılaştırmak O(n³) sürer: 2.000 karakterde 2 milyon parça ve her biri için ayrı bir okuma.',
            'Generating every part and comparing it with its reverse takes O(n³): 2 million parts for 2,000 characters, each one read again.',
        ),
        js: `
function countSubstrings(s) {
    let count = 0
    const expand = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            count++ // {{0}}
            left--
            right++
        }
    }
    for (let i = 0; i < s.length; i++) {
        expand(i, i) // {{1}}
        expand(i, i + 1)
    }
    return count
}`,
        python: `
def count_substrings(s):
    count = 0
    for i in range(len(s)):
        for left, right in ((i, i), (i, i + 1)):  # {{1}}
            while left >= 0 and right < len(s) and s[left] == s[right]:
                count += 1  # {{0}}
                left -= 1
                right += 1
    return count`,
        java: `
class Solution {
    public int countSubstrings(String s) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            count += expand(s, i, i) + expand(s, i, i + 1); // {{1}}
        }
        return count;
    }

    private int expand(String s, int left, int right) {
        int count = 0;
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            count++; // {{0}}
            left--;
            right++;
        }
        return count;
    }
}`,
        time: 'O(n²)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
