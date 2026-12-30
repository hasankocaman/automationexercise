import { example, functionEntry, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('getSum', ['int', 'int'], 'int')
const params = [{ name: 'a', type: 'json' }, { name: 'b', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Sum of Two Integers sorusunu tarayıcıda çöz: iki sayıyı artı ve eksi kullanmadan, XOR ve AND ile topla ve testlerle dene.',
        'Solve Sum of Two Integers in your browser: add two numbers without plus or minus, using XOR and AND, and check it with real tests.',
    ),
    statement: t(
        'İşlemcinin toplama devresini taklit ediyorsun: elinde yalnızca bit işlemleri var.\n\n`a` ve `b` tam sayılarının toplamını, `+` ve `-` işlemlerini **kullanmadan** döndür. Sayılar negatif olabilir.\n\nTestler yalnızca sonuca bakar. Kodunda `+` ya da `-` görülürse uyarı çıkar ama çözümün reddedilmez.',
        'You are imitating the adder circuit of a processor and only have bit operations.\n\nReturn the sum of the integers `a` and `b` **without using** the operators `+` and `-`. The numbers can be negative.\n\nThe tests only look at the result. If `+` or `-` appears in your code you get a warning, but your solution is not rejected.',
    ),
    qaContext: t(
        'Tam sayı sınırları diller arasında değişir: Java\'da int taşar, Python\'da sayı sınırsız büyür, JavaScript bit işlemlerinde sayıyı 32 bite indirir. Bir id ya da tutar servisler arasında dolaşırken aynı farklar sessiz hatalara dönüşür.',
        'Integer limits differ between languages: an int overflows in Java, numbers grow without limit in Python, and JavaScript cuts numbers to 32 bits in bit operations. When an id or an amount travels between services, the same differences turn into silent bugs.',
    ),
    constraints: [
        t('-1.000.000 ≤ a, b ≤ 1.000.000', '-1,000,000 ≤ a, b ≤ 1,000,000'),
    ],
    entry,
    params,
    compare: 'exact',
    // Engel değil uyarı: testler yalnızca sonucu değerlendirir.
    avoid: {
        pattern: /[+-]/,
        message: t(
            'Kodunda + ya da - var. Sonuç yine değerlendirildi, ama sorunun amacı toplamayı yalnızca bit işlemleriyle yapmak.',
            'Your code contains + or -. The result was still checked, but the point of this problem is to add with bit operations only.',
        ),
    },
    comments: [
        t('Eldeler: iki bit de 1 ise bir sola taşınır', 'Carries: where both bits are 1, one moves to the left'),
        t('Eldesiz toplam', 'Sum without the carries'),
        t('32 bit maske: Python sayıları sınırsız olduğu için elde hiç bitmezdi', '32-bit mask: Python integers are unbounded, so the carry would never end'),
        t('İşaret biti 1 ise sonuç negatiftir', 'If the sign bit is 1 the result is negative'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([5, 3], 8, t('eldeli toplama', 'addition with a carry'), t('101 + 011 = 1000', '101 + 011 = 1000')),
        example([-2, 3], 1, t('negatif ve pozitif', 'negative and positive')),
        hidden([0, 0], 0, t('iki sıfır', 'two zeros')),
        hidden([0, 7], 7, t('biri 0', 'one is 0')),
        hidden([4, 3], 7, t('elde yok', 'no carry')),
        hidden([-5, 5], 0, t('birbirini götüren sayılar', 'numbers that cancel out')),
        hidden([-4, -6], -10, t('iki negatif', 'two negatives')),
        hidden([3, -10], -7, t('sonuç negatif', 'negative result')),
        hidden([65_535, 1], 65_536, t('elde bütün bitlerden geçiyor', 'the carry travels through all bits')),
        hidden([-1_000_000, 999_999], -1, t('sınıra yakın değerler', 'values near the limits')),
        hidden([1_000_000, 1_000_000], 2_000_000, t('en büyük değerler', 'largest values')),
    ],
    hints: [
        t('Tek bitlik toplamayı düşün: 1 + 1 işleminde o basamakta ne kalır, sola ne taşınır?', 'Think of adding single bits: what stays in place for 1 + 1, and what moves to the left?'),
        t('XOR eldesiz toplamı, AND eldelerin yerini verir. Elde bir sola kaydırılıp yeniden eklenir.', 'XOR gives the sum without carries and AND tells where the carries are. The carry is shifted left and added again.'),
        t('Elde 0 olana kadar: elde = (a & b) << 1, a = a ^ b, b = elde. Python\'da sayılar sınırsız olduğu için her adımda 0xFFFFFFFF ile maskele; sonuç 0x7FFFFFFF\'ten büyükse negatif bir sayıdır ve ~(sonuç ^ 0xFFFFFFFF) ile geri çevrilir.', 'Until the carry is 0: carry = (a & b) << 1, a = a ^ b, b = carry. Python integers are unbounded, so mask every step with 0xFFFFFFFF; a result above 0x7FFFFFFF is a negative number and is converted back with ~(result ^ 0xFFFFFFFF).'),
    ],
    solution: {
        approach: t(
            'XOR her bitteki eldesiz toplamı, AND ise eldelerin çıktığı yerleri verir. Elde her turda en az bir basamak sola gittiği için en fazla 32 tur gerekir. JavaScript ve Java bit işlemlerini 32 bitte yaptığından negatif sayılar kendiliğinden çalışır; Python\'da aynı davranışı maske sağlar.',
            'XOR gives the sum of each bit without carries, and AND shows where carries arise. The carry moves at least one place to the left per round, so at most 32 rounds are needed. JavaScript and Java use 32 bits for bit operations, so negative numbers just work; in Python the mask provides the same behaviour.',
        ),
        js: `
function getSum(a, b) {
    while (b !== 0) {
        const carry = (a & b) << 1 // {{0}}
        a = a ^ b // {{1}}
        b = carry
    }
    return a
}`,
        python: `
def get_sum(a, b):
    mask = 0xFFFFFFFF  # {{2}}
    a, b = a & mask, b & mask
    while b:
        carry = ((a & b) << 1) & mask  # {{0}}
        a = a ^ b  # {{1}}
        b = carry
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)  # {{3}}`,
        java: `
class Solution {
    public int getSum(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1; // {{0}}
            a = a ^ b; // {{1}}
            b = carry;
        }
        return a;
    }
}`,
        time: 'O(1)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
