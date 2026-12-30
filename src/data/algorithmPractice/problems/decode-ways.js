import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('numDecodings', ['String'], 'int')
const params = [{ name: 's', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Decode Ways sorusunu tarayıcıda çöz: rakamlardan oluşan bir kod kaç farklı şekilde harfe çevrilir, sıfır tuzağıyla birlikte dene.',
        'Solve Decode Ways in your browser: count how many ways a string of digits can be read as letters, including the traps around zero.',
    ),
    statement: t(
        'Eski bir sistem harfleri sayıya çevirip bitişik yazıyor: A = 1, B = 2, ... Z = 26. Arada ayraç olmadığı için aynı kod birden fazla şekilde okunabiliyor.\n\n`s` kodunun kaç farklı şekilde harflere çevrilebileceğini döndür. Bir sayı **0 ile başlayamaz**: "6" geçerlidir, "06" değildir. Hiçbir geçerli okuma yoksa 0 döndür.',
        'A legacy system turns letters into numbers and writes them without a separator: A = 1, B = 2, ... Z = 26. The same code can therefore be read in more than one way.\n\nReturn in how many ways the code `s` can be turned back into letters. A number **cannot start with 0**: "6" is valid, "06" is not. Return 0 if there is no valid reading.',
    ),
    qaContext: t(
        'Ayraçsız yazılan veri belirsizdir; "1" + "12" ile "11" + "2" aynı görünür. Export dosyası ya da cache key test ederken, birleşince aynı metni veren iki farklı kayıt denemek bu tür hataları ortaya çıkarır.',
        'Data written without separators is ambiguous: "1" + "12" looks the same as "11" + "2". When you test an export file or a cache key, try two different records that produce the same text once joined.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 100, yalnızca rakam', '1 ≤ length of s ≤ 100, digits only'),
        t('Cevap 32-bit tam sayıya sığar', 'The answer fits in a 32-bit integer'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Tek haneli okuma: 0 harf değildir', 'Read one digit: 0 is not a letter'),
        t('İki haneli okuma: 10 ile 26 arası', 'Read two digits: 10 to 26'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['25'], 2, t('iki okuma', 'two readings'), t('2, 5 = BE ya da 25 = Y', '2, 5 = BE or 25 = Y')),
        example(['06'], 0, t('0 ile başlayan sayı geçersiz', 'a number that starts with 0 is invalid')),
        example(['10'], 1, t('0 yalnızca önceki rakamla okunur', '0 can only be read with the digit before it')),
        hidden(['0'], 0, t('yalnızca 0', 'only 0')),
        hidden(['7'], 1, t('tek rakam', 'single digit')),
        hidden(['27'], 1, t('26\'dan büyük çift', 'a pair above 26')),
        hidden(['26'], 2, t('sınır değer: 26 geçerlidir', 'boundary value: 26 is valid')),
        hidden(['30'], 0, t('30 harf değildir, 0 tek başına okunamaz', '30 is not a letter and 0 cannot be read alone')),
        hidden(['100'], 0, t('art arda iki 0', 'two zeros in a row')),
        hidden(['1117'], 5, t('üst üste binen seçenekler', 'overlapping options')),
        hidden(['2101'], 1, t('ortadaki 0 seçenekleri kısıtlar', 'a zero in the middle limits the options')),
        generated(() => ({ args: ['1'.repeat(45)], expected: 1_836_311_903 }), t('45 rakam: düz recursion süreyi aşar', '45 digits: plain recursion runs out of time')),
        hidden(['10'.repeat(50)], 1, t('100 rakam, tek okuma', '100 digits, one reading')),
    ],
    hints: [
        t('Kodun son harfi bir rakamdan mı, iki rakamdan mı geldi? Her durumda geriye ne kalır?', 'Did the last letter come from one digit or two? What is left in each case?'),
        t('Climbing Stairs gibi son iki sonucu biriktir, ama her adımı yalnızca geçerliyse ekle.', 'Collect the last two results as in Climbing Stairs, but add each step only if it is valid.'),
        t('Rakam 0 değilse bir önceki sonucu ekle. Son iki rakam 10 ile 26 arasındaysa iki önceki sonucu ekle. İkisi de olmazsa sonuç 0 olur ve öyle devam eder.', 'If the digit is not 0 add the previous result. If the last two digits are between 10 and 26 add the result before that. If neither applies the result is 0 and stays that way.'),
    ],
    solution: {
        approach: t(
            'Her konumda okuma ya tek ya iki haneyle biter. Geçerli olan her seçenek, kendisinden önceki okuma sayısını ekler. "06" gibi çiftleri 10-26 aralığı kendiliğinden eler; 0\'ı ayrıca özel durum yapmaya gerek kalmaz.',
            'At each position the reading ends with one digit or two. Every valid option adds the number of readings before it. The range 10-26 rules out pairs such as "06" on its own, so 0 needs no further special case.',
        ),
        bruteForce: t(
            'Her konumda iki seçeneği de recursion ile denemek üsteldir; 45 tane 1 için 1,8 milyar okuma tek tek sayılır.',
            'Trying both options at each position with recursion is exponential; for 45 ones it counts 1.8 billion readings one by one.',
        ),
        js: `
function numDecodings(s) {
    let beforePrevious = 0
    let previous = 1
    for (let i = 0; i < s.length; i++) {
        let ways = 0
        if (s[i] !== '0') ways += previous // {{0}}
        const pair = i > 0 ? Number(s.slice(i - 1, i + 1)) : 0
        if (pair >= 10 && pair <= 26) ways += beforePrevious // {{1}}
        beforePrevious = previous
        previous = ways
    }
    return previous
}`,
        python: `
def num_decodings(s):
    before_previous, previous = 0, 1
    for i, digit in enumerate(s):
        ways = 0
        if digit != '0':  # {{0}}
            ways += previous
        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:  # {{1}}
            ways += before_previous
        before_previous, previous = previous, ways
    return previous`,
        java: `
class Solution {
    public int numDecodings(String s) {
        int beforePrevious = 0;
        int previous = 1;
        for (int i = 0; i < s.length(); i++) {
            int ways = 0;
            if (s.charAt(i) != '0') ways += previous; // {{0}}
            int pair = i > 0 ? Integer.parseInt(s.substring(i - 1, i + 1)) : 0;
            if (pair >= 10 && pair <= 26) ways += beforePrevious; // {{1}}
            beforePrevious = previous;
            previous = ways;
        }
        return previous;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '5-state-machine-make-ui-waits',
}
