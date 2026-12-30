import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('longestPalindrome', ['String'], 'String')
const params = [{ name: 's', type: 'json' }]
const isPalindrome = (text) => [...text].reverse().join('') === text

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Palindromic Substring sorusunu tarayıcıda çöz: tersten de aynı okunan en uzun parçayı merkezden genişleyerek bul ve dene.',
        'Solve Longest Palindromic Substring in your browser: expand around each center to find the longest palindrome and run real tests.',
    ),
    statement: t(
        'Bir metin alanına yapılan girişte, tersten okunduğunda da aynı kalan bölümler arıyorsun. Örneğin `kayak` böyle bir bölümdür.\n\n`s` içindeki en uzun **kesintisiz** palindromu döndür. Aynı uzunlukta birden fazla palindrom varsa herhangi biri kabul edilir.',
        'You are looking for sections of a text input that read the same backwards. For example, `kayak` is such a section.\n\nReturn the longest **contiguous** palindrome in `s`. If there are several of the same length, any of them is accepted.',
    ),
    qaContext: t(
        'Birden fazla doğru cevabı olan bir özelliği sabit tek bir beklenen değerle test etmek, doğru çalışan kodu kırmızı yapar. Bu sorunun denetleyicisi özelliklere bakar: s\'nin parçası mı, palindrom mu, uzunluğu en büyük mü? Aynı yaklaşım property-based testing\'in temelidir.',
        'Testing a feature that has several correct answers against one fixed value makes working code fail. The checker of this problem looks at properties instead: is it part of s, is it a palindrome, is its length the maximum? The same approach is the basis of property-based testing.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 2.000', '1 ≤ length of s ≤ 2,000'),
        t('İngilizce harf ve rakamlar; büyük ve küçük harf farklıdır', 'English letters and digits; upper and lower case are different'),
    ],
    targetComplexity: 'O(n²)',
    entry,
    params,
    compare: 'custom',
    check: ({ args: [s], actual, expected }) => typeof actual === 'string'
        && actual.length === expected.length && s.includes(actual) && isPalindrome(actual),
    comments: [
        t('İki yandaki harfler aynı olduğu sürece genişle', 'Expand while the letters on both sides are equal'),
        t('Merkez bir harf (tek uzunluk) ya da iki harfin arası (çift uzunluk)', 'The center is a letter (odd length) or between two letters (even length)'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['kayakta'], 'kayak', t('tek uzunlukta palindrom', 'a palindrome of odd length')),
        example(['xabbay'], 'abba', t('çift uzunlukta palindrom', 'a palindrome of even length'), t('Ortası bir harf değil, iki b\'nin arası', 'Its center is between the two b letters')),
        example(['log'], 'l', t('uzun palindrom yok', 'no longer palindrome'), t('Tek harf de palindromdur: l, o ve g kabul edilir', 'A single letter is a palindrome too: l, o and g are accepted')),
        hidden(['z'], 'z', t('tek karakter', 'single character')),
        hidden(['cc'], 'cc', t('iki eş karakter', 'two equal characters')),
        hidden(['aaaaa'], 'aaaaa', t('tek harfin tekrarı', 'one repeated letter')),
        hidden(['Anna'], 'nn', t('büyük harf farklı sayılır', 'upper case counts as different')),
        hidden(['abcxcbayzyabcde'], 'cbayzyabc', t('birden çok aday', 'several candidates')),
        hidden(['abcdaefdcba'], 'a', t('tersi de içinde geçen ama palindrom olmayan parça', 'a part whose reverse appears too, but is not a palindrome')),
        hidden(['12321456654'], '456654', t('uzun olan sonda', 'the longer one is at the end')),
        generated(() => ({ args: [`${'ab'.repeat(300)}${'c'.repeat(700)}${'de'.repeat(250)}`], expected: 'c'.repeat(700) }), t('1.800 karakter', '1,800 characters')),
        generated(() => ({ args: ['a'.repeat(2_000)], expected: 'a'.repeat(2_000) }), t('2.000 aynı karakter', '2,000 equal characters')),
    ],
    hints: [
        t('Bir palindromun ortasını bilseydin uçlarını nasıl bulurdun?', 'If you knew the center of a palindrome, how would you find its ends?'),
        t('Her merkezden iki yana genişle (expand around center). Ek veri yapısı gerekmez.', 'Expand to both sides from every center. No extra data structure is needed.'),
        t('Her i için iki deneme yap: merkez i (tek uzunluk) ve merkez i ile i + 1\'in arası (çift uzunluk). Harfler eşitken genişle, durunca uzunluğu en iyiyle karşılaştır.', 'For each i try two centers: i itself (odd length) and between i and i + 1 (even length). Expand while the letters match, then compare the length with the best.'),
    ],
    solution: {
        approach: t(
            'Her palindromun bir merkezi vardır: ya bir harf ya da iki harfin arası. n harf için 2n - 1 merkez denenir ve her biri en fazla n adım genişler. Çift uzunluktaki merkezleri unutmak en yaygın hatadır.',
            'Every palindrome has a center: a letter or the gap between two letters. For n letters 2n - 1 centers are tried, and each expands at most n steps. Forgetting the even centers is the most common mistake.',
        ),
        bruteForce: t(
            'Bütün parçaları üretip tek tek kontrol etmek O(n³) sürer: 2.000 karakterde milyarlarca adım. String\'i ters çevirip ortak parçayı aramak ise yanlış cevap verebilir: ortak parça palindrom olmak zorunda değildir.',
            'Generating and checking every part takes O(n³): billions of steps for 2,000 characters. Reversing the string and looking for a common part can give a wrong answer, because the common part does not have to be a palindrome.',
        ),
        js: `
function longestPalindrome(s) {
    let best = ''
    const expand = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) { // {{0}}
            left--
            right++
        }
        if (right - left - 1 > best.length) best = s.slice(left + 1, right)
    }
    for (let i = 0; i < s.length; i++) {
        // {{1}}
        expand(i, i)
        expand(i, i + 1)
    }
    return best
}`,
        python: `
def longest_palindrome(s):
    best = ''
    for i in range(len(s)):
        # {{1}}
        for left, right in ((i, i), (i, i + 1)):
            while left >= 0 and right < len(s) and s[left] == s[right]:  # {{0}}
                left -= 1
                right += 1
            if right - left - 1 > len(best):
                best = s[left + 1:right]
    return best`,
        java: `
class Solution {
    public String longestPalindrome(String s) {
        String best = "";
        for (int i = 0; i < s.length(); i++) {
            // {{1}}
            String odd = expand(s, i, i);
            String even = expand(s, i, i + 1);
            if (odd.length() > best.length()) best = odd;
            if (even.length() > best.length()) best = even;
        }
        return best;
    }

    private String expand(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) { // {{0}}
            left--;
            right++;
        }
        return s.substring(left + 1, right);
    }
}`,
        time: 'O(n²)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
