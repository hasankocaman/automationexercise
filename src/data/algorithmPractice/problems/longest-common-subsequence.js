import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('longestCommonSubsequence', ['String', 'String'], 'int')
const params = [{ name: 'a', type: 'json' }, { name: 'b', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Common Subsequence sorusunu tarayıcıda çöz: iki metnin sırası korunan en uzun ortak parçasını tablo ile bul ve dene.',
        'Solve Longest Common Subsequence in your browser: find the longest shared sequence of two texts with a table and check it with real tests.',
    ),
    statement: t(
        'Beklenen çıktı `a`, gerçek çıktı `b`. Bir diff aracı önce iki metinde **değişmeden kalan** karakterleri bulur.\n\n`a` ve `b`\'nin en uzun ortak subsequence\'inin uzunluğunu döndür. Subsequence, bazı karakterler atlanarak ama **sıra bozulmadan** elde edilir; karakterlerin yan yana olması gerekmez. Ortak karakter yoksa 0 döndür.',
        'The expected output is `a` and the actual output is `b`. A diff tool first finds the characters that **stayed the same** in both texts.\n\nReturn the length of the longest common subsequence of `a` and `b`. A subsequence is formed by skipping some characters **without changing the order**; the characters do not have to be adjacent. Return 0 if there is nothing in common.',
    ),
    qaContext: t(
        'Test raporundaki kırmızı ve yeşil satırlar bu hesaptan çıkar: ortak kısım gri kalır, geri kalanı eklenen ya da silinen olarak gösterilir. Git\'in diff çıktısı da aynı fikre dayanır.',
        'The red and green lines of a test report come from this calculation: the common part stays grey and the rest is shown as added or removed. The diff output of Git is based on the same idea.',
    ),
    constraints: [
        t('1 ≤ a, b uzunluğu ≤ 1.000', '1 ≤ length of a, b ≤ 1,000'),
        t('Yalnızca küçük harf a-z', 'Lowercase a-z only'),
    ],
    targetComplexity: 'O(m · n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('best[j]: a\'nın şu ana kadarki kısmı ile b\'nin ilk j karakteri', 'best[j]: the part of a seen so far against the first j characters of b'),
        t('Karakter ortak: ikisinden de birer karakter öncesine ekle', 'Shared character: extend the result without both characters'),
        t('Değilse birini atla, iyi olanı al', 'Otherwise skip one of them and take the better result'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['login', 'logout'], 3, t('ortak başlangıç', 'a shared beginning'), t('"log"', '"log"')),
        example(['bxyz', 'xyzb'], 3, t('ilk eşleşen harfi almak yanıltır', 'taking the first match is misleading'), t('"xyz"; b ile başlamak yalnızca 1 verir', '"xyz"; starting with b gives only 1')),
        hidden(['k', 'k'], 1, t('tek aynı karakter', 'one equal character')),
        hidden(['kl', 'mn'], 0, t('ortak karakter yok', 'nothing in common')),
        hidden(['deploy', 'deploy'], 6, t('iki metin aynı', 'both texts are equal')),
        hidden(['ab', 'ba'], 1, t('sıra korunmalı', 'the order must be kept')),
        hidden(['aaa', 'aa'], 2, t('tekrar eden karakter bir kez eşleşir', 'a repeated character is matched only once')),
        hidden(['pqtest', 'txexsxt'], 4, t('araya karışmış karakterler', 'characters mixed in between')),
        hidden(['r', 'error'], 1, t('uzunlukları çok farklı', 'very different lengths')),
        generated(() => ({ args: ['a'.repeat(1_000), 'b'.repeat(1_000)], expected: 0 }), t('1.000 karakter, hiç ortak yok: düz recursion süreyi aşar', '1,000 characters with nothing in common: plain recursion runs out of time')),
        generated(() => ({ args: ['ab'.repeat(500), 'ba'.repeat(500)], expected: 999 }), t('1.000 karakterlik iki metin', 'two texts of 1,000 characters')),
    ],
    hints: [
        t('İki metnin son karakterleri aynıysa ne yaparsın? Farklıysa hangi iki daha kısa soru kalır?', 'What do you do if the last characters are equal? If they differ, which two shorter questions are left?'),
        t('Her (i, j) önek çifti için sonucu bir tabloda tut (iki boyutlu dynamic programming).', 'Keep the result for every pair of prefixes (i, j) in a table (two-dimensional dynamic programming).'),
        t('Karakterler aynıysa tablo[i][j] = tablo[i-1][j-1] + 1; farklıysa tablo[i-1][j] ile tablo[i][j-1]\'in büyüğü. İlk satır ve sütun 0. Tek satır tutman da yeter.', 'If the characters match, table[i][j] = table[i-1][j-1] + 1, otherwise the larger of table[i-1][j] and table[i][j-1]. The first row and column are 0. Keeping a single row is enough.'),
    ],
    solution: {
        approach: t(
            'Her önek çiftinin cevabı üç komşusundan türetilir: ikisinden de birer karakter eksik, yalnızca a eksik, yalnızca b eksik. Her satır yalnızca bir öncekine baktığı için tek satır saklamak belleği O(n)\'e indirir; soldan sağa giderken çapraz değeri ayrı bir variable\'da tutmak gerekir.',
            'The answer for each pair of prefixes comes from three neighbours: one character less in both, only in a, only in b. Because each row only reads the previous one, keeping a single row reduces memory to O(n); while moving left to right the diagonal value has to be kept in a separate variable.',
        ),
        bruteForce: t(
            'Bir metnin bütün subsequence\'lerini üretip diğerinde aramak üstel sürer: 1.000 karakterde 2^1000 olasılık vardır.',
            'Generating every subsequence of one text and looking for it in the other is exponential: there are 2^1000 possibilities for 1,000 characters.',
        ),
        js: `
function longestCommonSubsequence(a, b) {
    const best = new Array(b.length + 1).fill(0) // {{0}}
    for (const char of a) {
        let diagonal = 0
        for (let j = 1; j <= b.length; j++) {
            const above = best[j]
            if (char === b[j - 1]) best[j] = diagonal + 1 // {{1}}
            else best[j] = Math.max(above, best[j - 1]) // {{2}}
            diagonal = above
        }
    }
    return best[b.length]
}`,
        python: `
def longest_common_subsequence(a, b):
    best = [0] * (len(b) + 1)  # {{0}}
    for char in a:
        diagonal = 0
        for j in range(1, len(b) + 1):
            above = best[j]
            if char == b[j - 1]:
                best[j] = diagonal + 1  # {{1}}
            elif best[j - 1] > above:
                best[j] = best[j - 1]  # {{2}}
            diagonal = above
    return best[-1]`,
        java: `
class Solution {
    public int longestCommonSubsequence(String a, String b) {
        int[] best = new int[b.length() + 1]; // {{0}}
        for (int i = 0; i < a.length(); i++) {
            int diagonal = 0;
            for (int j = 1; j <= b.length(); j++) {
                int above = best[j];
                if (a.charAt(i) == b.charAt(j - 1)) best[j] = diagonal + 1; // {{1}}
                else best[j] = Math.max(above, best[j - 1]); // {{2}}
                diagonal = above;
            }
        }
        return best[b.length()];
    }
}`,
        time: 'O(m · n)',
        space: 'O(n)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
