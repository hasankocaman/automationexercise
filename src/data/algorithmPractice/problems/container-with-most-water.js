import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('maxArea', ['int[]'], 'int')
const params = [{ name: 'heights', type: 'json' }]
const LARGE = 100_000

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Container With Most Water sorusunu tarayıcıda çöz: en çok suyu tutan iki duvarı two pointers ile tek geçişte bul ve testlerle dene.',
        'Solve Container With Most Water in your browser: find the two walls that hold the most water in one pass with two pointers and real tests.',
    ),
    statement: t(
        'Eşit aralıklarla dizilmiş dikey duvarların yükseklikleri `heights` array\'inde duruyor. Seçeceğin iki duvar ile zemin bir havuz oluşturur; aradaki duvarlar kaldırılır.\n\nSu, alçak olan duvarın üstünden taşar. Yani havuzun alanı **iki duvar arasındaki mesafe × alçak duvarın yüksekliği** kadardır. Olabilecek en büyük alanı döndür.',
        'The heights of vertical walls standing at equal distances are stored in the array `heights`. The two walls you choose form a pool with the ground; the walls in between are removed.\n\nWater spills over the lower wall. So the area of the pool is **the distance between the two walls × the height of the lower wall**. Return the largest possible area.',
    ),
    qaContext: t(
        'Bir sistemin kapasitesini her zaman en zayıf parça belirler: hızlı bir servis, yavaş database\'in önünde hızlanmaz. Bu sorudaki karar da aynıdır; sonucu iyileştirmek istiyorsan darboğaz olan tarafı değiştirirsin.',
        'The capacity of a system is always set by its weakest part: a fast service does not get faster in front of a slow database. The decision here is the same; to improve the result you change the side that is the bottleneck.',
    ),
    constraints: [
        t('2 ≤ heights uzunluğu ≤ 100.000', '2 ≤ length of heights ≤ 100,000'),
        t('0 ≤ yükseklik ≤ 10.000', '0 ≤ height ≤ 10,000'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Alanı alçak duvar sınırlar: ilerletilecek olan odur', 'The lower wall limits the area, so that is the one to move'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[4, 9, 2, 7, 5]], 16, t('uzak duvarlar yüksek duvarları geçiyor', 'distant walls beat taller ones'), t('4 ve 5: mesafe 4 × yükseklik 4 = 16. 9 ve 7 yalnızca 2 × 7 = 14 tutar', '4 and 5: distance 4 × height 4 = 16. 9 and 7 only hold 2 × 7 = 14')),
        example([[1, 8, 8, 1]], 8, t('yan yana iki yüksek duvar', 'two tall walls side by side'), t('1 × 8 = 8, dıştaki duvarlar 3 × 1 = 3', '1 × 8 = 8, the outer walls give 3 × 1 = 3')),
        hidden([[3, 6]], 3, t('iki duvar', 'two walls')),
        hidden([[0, 5]], 0, t('yüksekliği 0 olan duvar', 'a wall of height 0')),
        hidden([[5, 5, 5, 5]], 15, t('eşit yükseklikler', 'equal heights')),
        hidden([[1, 2, 3, 4, 5]], 6, t('artan yükseklikler', 'increasing heights')),
        hidden([[5, 4, 3, 2, 1]], 6, t('azalan yükseklikler', 'decreasing heights')),
        hidden([[2, 3, 10, 5, 7, 8, 9]], 36, t('en iyi çift içeride', 'the best pair is inside')),
        generated(() => {
            const heights = Array(LARGE).fill(1)
            heights[10] = 10_000
            heights[90_010] = 10_000
            return { args: [heights], expected: 900_000_000 }
        }, t('100.000 duvar', '100,000 walls')),
    ],
    hints: [
        t('En geniş havuzla başla: ilk ve son duvar. İçeri girdikçe mesafe azalır, yani kazanmak için yükseklik artmalıdır.', 'Start with the widest pool: the first and the last wall. Moving inwards reduces the distance, so the height must increase to win.'),
        t('İki uçtan içeri yürüyen two pointers kullan. Asıl soru: hangi ucu hareket ettirmelisin?', 'Use two pointers moving inwards from both ends. The real question is: which end should move?'),
        t('Her adımda alanı hesapla ve en büyüğü sakla. Sonra alçak duvarın tarafındaki pointer\'ı bir adım içeri al; yüksek duvarı hareket ettirmek alanı hiçbir zaman büyütemez.', 'At each step compute the area and keep the largest. Then move the pointer at the lower wall one step inwards; moving the taller wall can never increase the area.'),
    ],
    solution: {
        approach: t(
            'Pointer\'lar iki uçta başlar. Alçak duvarı yerinde bırakıp diğerini yaklaştırmak alanı büyütemez: mesafe azalır, yükseklik de alçak duvarı aşamaz. Yani alçak duvarın kalan bütün çiftleri güvenle elenir ve her adımda bir duvar düşer.',
            'The pointers start at both ends. Keeping the lower wall and moving the other one closer cannot increase the area: the distance shrinks and the height cannot exceed the lower wall. So all remaining pairs of the lower wall can be safely dropped, one wall per step.',
        ),
        bruteForce: t(
            'Bütün duvar çiftlerini denemek O(n²) sürer: 100.000 duvarda yaklaşık 5 milyar çift.',
            'Trying every pair of walls takes O(n²): about 5 billion pairs for 100,000 walls.',
        ),
        js: `
function maxArea(heights) {
    let left = 0
    let right = heights.length - 1
    let best = 0
    while (left < right) {
        const height = Math.min(heights[left], heights[right])
        best = Math.max(best, (right - left) * height)
        // {{0}}
        if (heights[left] < heights[right]) left++
        else right--
    }
    return best
}`,
        python: `
def max_area(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        height = min(heights[left], heights[right])
        best = max(best, (right - left) * height)
        # {{0}}
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best`,
        java: `
class Solution {
    public int maxArea(int[] heights) {
        int left = 0;
        int right = heights.length - 1;
        int best = 0;
        while (left < right) {
            int height = Math.min(heights[left], heights[right]);
            best = Math.max(best, (right - left) * height);
            // {{0}}
            if (heights[left] < heights[right]) left++;
            else right--;
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
