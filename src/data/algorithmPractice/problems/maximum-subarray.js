import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('maxSubArray', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Maximum Subarray sorusunu tarayıcıda çöz: toplamı en büyük olan kesintisiz bölümü tek geçişte bul ve sonucunu gerçek testlerle dene.',
        'Solve Maximum Subarray in your browser: find the contiguous part with the largest sum in a single pass and check it with real tests.',
    ),
    statement: t(
        'Bir servisin dakikalık kuyruk değişimleri `nums` array\'inde duruyor: pozitif değer kuyruğun büyüdüğünü, negatif değer küçüldüğünü gösterir. Kuyruğun en çok büyüdüğü kesintisiz zaman aralığını arıyorsun.\n\nEn az bir elemandan oluşan, **ardışık** elemanların en büyük toplamını döndür.',
        'The per-minute changes of a service queue are stored in the array `nums`: a positive value means the queue grew, a negative one means it shrank. You are looking for the unbroken period in which it grew the most.\n\nReturn the largest sum of **consecutive** elements. The part must contain at least one element.',
    ),
    qaContext: t(
        'Load test sonrasında "sorun hangi aralıkta birikti?" sorusunu cevaplar. Tek tek yüksek dakikalara bakmak, araya küçük düşüşler giren uzun bir birikmeyi kaçırır.',
        'It answers "in which period did the problem build up?" after a load test. Looking at single high minutes misses a long build-up with small drops in between.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('-10.000 ≤ değer ≤ 10.000', '-10,000 ≤ value ≤ 10,000'),
        t('Boş bölüm geçerli değildir: hepsi negatifse cevap da negatiftir', 'An empty part is not allowed: if all values are negative, so is the answer'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Öncekine eklemek mi, buradan yeni başlamak mı daha iyi?', 'Is it better to extend the previous part or to start here?'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[3, -5, 6, -1, 4, -8, 2]], 9, t('araya giren küçük düşüş', 'a small drop in between'), t('6 + (-1) + 4 = 9', '6 + (-1) + 4 = 9')),
        example([[-7, -3, -9]], -3, t('tümü negatif', 'all negative'), t('En az bir eleman seçmek zorundasın', 'You must pick at least one element')),
        hidden([[8]], 8, t('tek eleman', 'single element')),
        hidden([[2, 4, 1]], 7, t('tümü pozitif: bütün array', 'all positive: the whole array')),
        hidden([[-2, 0, -1]], 0, t('en iyi toplam 0', 'the best sum is 0')),
        hidden([[10, -20, 11]], 11, t('en iyi bölüm sonda', 'the best part is at the end')),
        hidden([[12, -20, 11]], 12, t('en iyi bölüm başta', 'the best part is at the start')),
        hidden([[5, -4, 5, -4, 5]], 7, t('düşüşlere rağmen devam etmek kazandırır', 'continuing through the drops pays off')),
        generated(() => {
            // Ortadaki 1.000'lik blok dışında her yer negatif.
            const nums = Array.from({ length: 100_000 }, (_, i) => (i >= 50_000 && i < 51_000 ? 3 : -1 - (i % 5)))
            return { args: [nums], expected: 3_000 }
        }, t('100.000 eleman', '100,000 elements')),
        generated(() => ({ args: [Array(100_000).fill(10_000)], expected: 1_000_000_000 }), t('100.000 en büyük değer', '100,000 copies of the largest value')),
    ],
    hints: [
        t('Tam bu elemanda biten en iyi bölümü bilseydin, bir sonraki elemanda biteni nasıl bulurdun?', 'If you knew the best part ending exactly at this element, how would you find the one ending at the next?'),
        t('Bu bir dynamic programming adımıdır (Kadane yöntemi) ve iki sayı yeter: burada biten en iyi toplam ve genel en iyi toplam.', 'This is a dynamic programming step (Kadane\'s method) and two numbers are enough: the best sum ending here and the best sum overall.'),
        t('Her eleman için "önceki toplam + eleman" ile "yalnızca eleman" değerlerinin büyüğünü al, sonra genel en iyiyle karşılaştır. İki değişkeni de 0 ile değil ilk elemanla başlat.', 'For each element take the larger of "previous sum + element" and "element alone", then compare it with the overall best. Start both variables with the first element, not with 0.'),
    ],
    solution: {
        approach: t(
            'Her elemanda iki seçenek vardır: önceki bölümü uzatmak ya da buradan yeni bölüm başlatmak. Önceki toplam negatifse taşımak zarar verir. Görülen en büyük değer cevaptır.',
            'At each element there are two choices: extend the previous part or start a new one here. If the previous sum is negative, carrying it only hurts. The largest value seen is the answer.',
        ),
        bruteForce: t(
            'Bütün başlangıç ve bitiş noktalarını denemek O(n²) sürer. Toplamı 0\'dan başlatan yaygın hata ise tümü negatif array\'de yanlışlıkla 0 döndürür.',
            'Trying all start and end points takes O(n²). A common mistake is to start the best sum at 0, which wrongly returns 0 for an all-negative array.',
        ),
        js: `
function maxSubArray(nums) {
    let current = nums[0]
    let best = nums[0]
    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]) // {{0}}
        best = Math.max(best, current)
    }
    return best
}`,
        python: `
def max_sub_array(nums):
    current = best = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)  # {{0}}
        best = max(best, current)
    return best`,
        java: `
class Solution {
    public int maxSubArray(int[] nums) {
        int current = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            current = Math.max(nums[i], current + nums[i]); // {{0}}
            best = Math.max(best, current);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
