import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('productExceptSelf', ['int[]'], 'int[]')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Product of Array Except Self sorusunu tarayıcıda çöz: her eleman için diğerlerinin çarpımını bölme kullanmadan bul ve gerçek testlerle dene.',
        'Solve Product of Array Except Self in your browser: get the product of all other elements without division and check it with real tests.',
    ),
    statement: t(
        'Bir fiyat hesabı art arda uygulanan çarpanlardan oluşuyor ve bunlar `nums` array\'inde duruyor. Her çarpan için "bu olmasaydı sonuç ne olurdu?" sorusunun cevabını istiyorsun.\n\nAynı uzunlukta bir array döndür: i. eleman, `nums[i]` **dışındaki** bütün elemanların çarpımı olsun. Bölme işlemi kullanma; array\'de 0 varsa bölme zaten çalışmaz.',
        'A price calculation is made of factors applied one after another, stored in the array `nums`. For every factor you want to know: what would the result be without it?\n\nReturn an array of the same length where element i is the product of all elements **except** `nums[i]`. Do not use division; it would not work anyway when the array contains a 0.',
    ),
    qaContext: t(
        'Bir hesaplamada hangi çarpanın sonucu bozduğunu ararken her çarpanı tek tek dışarıda bırakıp sonuca bakarsın. 0 içeren veri, bölme kullanan kestirme çözümlerin ilk kırıldığı edge case\'tir.',
        'When you look for the factor that breaks a calculation, you leave out each one in turn and check the result. Data with a 0 is the first edge case that breaks shortcuts based on division.',
    ),
    constraints: [
        t('2 ≤ nums uzunluğu ≤ 100.000', '2 ≤ length of nums ≤ 100,000'),
        t('-30 ≤ değer ≤ 30', '-30 ≤ value ≤ 30'),
        t('Bütün çarpımlar 32-bit tam sayıya sığar', 'Every product fits in a 32-bit integer'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Önce solundakilerin çarpımı', 'First the product of everything on the left'),
        t('Sonra sağındakilerin çarpımıyla çarp', 'Then multiply by the product of everything on the right'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[2, 5, 3, 4]], [60, 24, 40, 30], t('temel durum', 'basic case'), t('İlk eleman: 5 × 3 × 4 = 60', 'First element: 5 × 3 × 4 = 60')),
        example([[6, 0, 2]], [0, 12, 0], t('tek sıfır', 'one zero'), t('Yalnızca 0\'ın kendi yeri sıfırdan farklıdır: 6 × 2 = 12', 'Only the position of the 0 itself is non-zero: 6 × 2 = 12')),
        hidden([[7, 9]], [9, 7], t('iki eleman', 'two elements')),
        hidden([[0, 5, 0, 3]], [0, 0, 0, 0], t('iki sıfır: her sonuç 0', 'two zeros: every result is 0')),
        hidden([[-1, 2, -3, 4]], [-24, 12, -8, 6], t('negatif değerler', 'negative values')),
        hidden([[0, -4]], [-4, 0], t('sıfır ve negatif (-0 ile 0 aynı sayılır)', 'zero and a negative (-0 counts as 0)')),
        hidden([[1, 1, 1]], [1, 1, 1], t('hepsi 1', 'all ones')),
        hidden([[30, 30, 30, 30, 30, 30]], Array(6).fill(24_300_000), t('en büyük değerler', 'largest values')),
        generated(() => {
            // -1 ve 1'lerden oluşan dizi: beklenen değer toplam işaretten bulunur.
            const nums = Array.from({ length: 100_000 }, (_, i) => (i % 7 === 0 ? -1 : 1))
            const sign = nums.filter((n) => n < 0).length % 2 ? -1 : 1
            return { args: [nums], expected: nums.map((n) => sign * n) }
        }, t('100.000 eleman', '100,000 elements')),
    ],
    hints: [
        t('Bir elemanın dışındakiler iki parçadır: solundakiler ve sağındakiler.', 'Everything except one element is two parts: what is on its left and what is on its right.'),
        t('Soldan sağa ilerleyen bir çarpım ile sağdan sola ilerleyen bir çarpım tut (prefix ve suffix product).', 'Keep one running product from left to right and one from right to left (prefix and suffix products).'),
        t('İlk geçişte her yere solundakilerin çarpımını yaz, sonra çarpımı o elemanla büyüt. İkinci geçişte sağdan başla ve aynı yeri sağındakilerin çarpımıyla çarp.', 'In the first pass write the product of the left side into each position, then extend it with the element. In the second pass start from the right and multiply each position by the product of the right side.'),
    ],
    solution: {
        approach: t(
            'İki geçiş yapılır. İlki her pozisyona solundaki elemanların çarpımını yazar, ikincisi bu değeri sağındakilerin çarpımıyla çarpar. Bölme olmadığı için sıfırlar özel bir durum değildir.',
            'Two passes are made. The first writes the product of the left side into each position, the second multiplies it by the product of the right side. Without division, zeros are not a special case.',
        ),
        bruteForce: t(
            'Her eleman için diğerlerini yeniden çarpmak O(n²) sürer. Toplam çarpımı elemana bölmek ise array\'de 0 olduğunda sonuç vermez.',
            'Multiplying all other elements again for each position takes O(n²). Dividing the total product by the element fails as soon as the array contains a 0.',
        ),
        js: `
function productExceptSelf(nums) {
    const result = new Array(nums.length)
    let left = 1
    for (let i = 0; i < nums.length; i++) {
        result[i] = left // {{0}}
        left *= nums[i]
    }
    let right = 1
    for (let i = nums.length - 1; i >= 0; i--) {
        result[i] *= right // {{1}}
        right *= nums[i]
    }
    return result
}`,
        python: `
def product_except_self(nums):
    result = [1] * len(nums)
    left = 1
    for i, value in enumerate(nums):
        result[i] = left  # {{0}}
        left *= value
    right = 1
    for i in range(len(nums) - 1, -1, -1):
        result[i] *= right  # {{1}}
        right *= nums[i]
    return result`,
        java: `
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] result = new int[nums.length];
        int left = 1;
        for (int i = 0; i < nums.length; i++) {
            result[i] = left; // {{0}}
            left *= nums[i];
        }
        int right = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            result[i] *= right; // {{1}}
            right *= nums[i];
        }
        return result;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
