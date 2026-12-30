import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('maxProduct', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Maximum Product Subarray sorusunu tarayıcıda çöz: çarpımı en büyük olan kesintisiz bölümü, negatif ve sıfır değerlerle birlikte bul.',
        'Solve Maximum Product Subarray in your browser: find the contiguous part with the largest product, including negatives and zeros.',
    ),
    statement: t(
        'Bir sinyal zincirindeki kazanç katsayıları `nums` array\'inde duruyor. Negatif katsayı sinyali ters çevirir, 0 ise tamamen keser.\n\n**Ardışık** elemanlardan oluşan ve en az bir eleman içeren bölümler arasında çarpımı en büyük olanı bul ve bu çarpımı döndür.',
        'The gain factors of a signal chain are stored in the array `nums`. A negative factor inverts the signal, and a 0 cuts it off completely.\n\nAmong all parts made of **consecutive** elements and containing at least one element, find the one with the largest product and return that product.',
    ),
    qaContext: t(
        'İki hatanın birbirini gizlemesi gibi, iki negatif değer de çarpımda birbirini götürür. "Şu an kötü görünen" ara sonucu atarsan bu durumu kaçırırsın; test verisinde çift sayıda negatif bulundurmanın nedeni de budur.',
        'Just like two bugs that hide each other, two negative values cancel out in a product. If you throw away an intermediate result because it looks bad now, you miss this. That is why test data should include an even number of negatives.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 20.000', '1 ≤ length of nums ≤ 20,000'),
        t('-10 ≤ değer ≤ 10', '-10 ≤ value ≤ 10'),
        t('Her bölümün çarpımı 32-bit tam sayıya sığar', 'The product of every part fits in a 32-bit integer'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Negatif sayı en büyükle en küçüğün yerini değiştirir', 'A negative number swaps the largest and the smallest'),
        t('Zinciri uzat ya da buradan yeni başla', 'Extend the chain or start a new one here'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[2, -3, -4, 5]], 120, t('çift sayıda negatif', 'an even number of negatives'), t('İki negatif birbirini götürür: 2 × -3 × -4 × 5 = 120', 'Two negatives cancel out: 2 × -3 × -4 × 5 = 120')),
        example([[3, 2, -1, 4]], 6, t('tek negatif array\'i böler', 'a single negative splits the array'), t('3 × 2 = 6', '3 × 2 = 6')),
        example([[-2, 0, -5]], 0, t('sıfır negatifleri ayırıyor', 'a zero separates the negatives'), t('-2 ile -5 ardışık değil, en iyi sonuç 0', '-2 and -5 are not consecutive, so the best result is 0')),
        hidden([[-6]], -6, t('tek negatif eleman', 'single negative element')),
        hidden([[-3, -2]], 6, t('iki negatif', 'two negatives')),
        hidden([[-2, -3, -4]], 12, t('üç negatif: biri dışarıda kalır', 'three negatives: one is left out')),
        hidden([[0, 0, 0]], 0, t('hepsi sıfır', 'all zeros')),
        hidden([[4, 0, 3, 3]], 9, t('sıfırdan sonra yeniden başlamak', 'starting again after a zero')),
        hidden([[-1, 6, -1, 0, 5]], 6, t('en küçük değer sonradan en büyük oluyor', 'the smallest value later becomes the largest')),
        generated(() => {
            // Sıfırlarla ayrılmış [-1, 1, ...] blokları; tek bir blokta 8 × 9 × 10 var.
            const nums = Array.from({ length: 20_000 }, (_, i) => (i % 10 === 0 ? 0 : i % 3 === 0 ? -1 : 1))
            nums.splice(15_001, 9, 1, -8, 9, 1, -10, 1, 1, 1, 1)
            return { args: [nums], expected: 720 }
        }, t('20.000 eleman', '20,000 elements')),
    ],
    hints: [
        t('Toplamdaki yöntemi aynen kullanırsan negatif bir ara sonucu atarsın. Peki bir sonraki sayı da negatifse?', 'If you reuse the method for sums, you throw away a negative intermediate result. But what if the next number is negative too?'),
        t('Burada biten en büyük çarpımın yanında burada biten en küçük çarpımı da tut.', 'Next to the largest product ending here, also keep the smallest product ending here.'),
        t('Eleman negatifse iki değerin yerini değiştir. Sonra her ikisi için "eleman tek başına" ile "önceki × eleman" arasında seçim yap ve genel en iyiyi güncelle.', 'If the element is negative, swap the two values. Then for both choose between "the element alone" and "previous × element", and update the overall best.'),
    ],
    solution: {
        approach: t(
            'Her pozisyonda orada biten en büyük ve en küçük çarpım tutulur. Negatif bir eleman ikisinin rolünü değiştirir: en küçük (en negatif) çarpım bir anda en büyük olabilir. 0 her iki değeri de sıfırlar, sonraki eleman kendi başına yeni zincir başlatır.',
            'At each position the largest and the smallest product ending there are kept. A negative element swaps their roles: the smallest (most negative) product can suddenly become the largest. A 0 resets both, and the next element starts a new chain on its own.',
        ),
        bruteForce: t(
            'Bütün bölümlerin çarpımını hesaplamak O(n²) sürer: 20.000 elemanda 200 milyon çarpma. Çalışır ama uzunluk arttıkça hızla yavaşlar.',
            'Computing the product of every part takes O(n²): 200 million multiplications for 20,000 elements. It works, but slows down quickly as the length grows.',
        ),
        js: `
function maxProduct(nums) {
    let high = nums[0]
    let low = nums[0]
    let best = nums[0]
    for (let i = 1; i < nums.length; i++) {
        const value = nums[i]
        if (value < 0) [high, low] = [low, high] // {{0}}
        high = Math.max(value, high * value) // {{1}}
        low = Math.min(value, low * value)
        best = Math.max(best, high)
    }
    return best
}`,
        python: `
def max_product(nums):
    high = low = best = nums[0]
    for value in nums[1:]:
        if value < 0:  # {{0}}
            high, low = low, high
        high = max(value, high * value)  # {{1}}
        low = min(value, low * value)
        best = max(best, high)
    return best`,
        java: `
class Solution {
    public int maxProduct(int[] nums) {
        int high = nums[0];
        int low = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int value = nums[i];
            if (value < 0) { // {{0}}
                int previousHigh = high;
                high = low;
                low = previousHigh;
            }
            high = Math.max(value, high * value); // {{1}}
            low = Math.min(value, low * value);
            best = Math.max(best, high);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
