import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('search', ['int[]', 'int'], 'int')
const params = [{ name: 'nums', type: 'json' }, { name: 'target', type: 'json' }]
const LARGE = 200_000
const SHIFT = 123_456
const large = () => Array.from({ length: LARGE }, (_, i) => ((i + SHIFT) % LARGE) * 2)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Search in Rotated Sorted Array sorusunu tarayıcıda çöz: döndürülmüş sıralı array\'de bir değeri binary search ile ara ve testlerle dene.',
        'Solve Search in Rotated Sorted Array in your browser: look up a value in a rotated sorted array with binary search and run real tests.',
    ),
    statement: t(
        'Dairesel bir buffer\'dan okunan kayıt numaraları `nums` array\'inde: numaralar artan sıradaydı ama buffer başa döndüğü için liste **bir noktadan döndürülmüş** olabilir, `[60, 75, 90, 5, 20, 35]` gibi.\n\n`target` numaralı kaydın index değerini döndür. Kayıt yoksa -1 döndür. Hedefin O(log n).',
        'The array `nums` holds record numbers read from a circular buffer. They were in increasing order, but because the buffer wrapped around, the list may be **rotated at some point**, like `[60, 75, 90, 5, 20, 35]`.\n\nReturn the index of the record numbered `target`, or -1 if it does not exist. Aim for O(log n).',
    ),
    qaContext: t(
        'Verinin "neredeyse sıralı" olduğu durumlar, hazır aramanın sessizce yanlış cevap verdiği yerlerdir. Bir arama özelliğini test ederken sınırları, kırılma noktasını ve olmayan değeri ayrı ayrı denemek bu yüzden önemlidir.',
        'Data that is "almost sorted" is where a ready-made search silently returns wrong answers. When testing a search feature, try the edges, the break point and a missing value separately.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 200.000', '1 ≤ length of nums ≤ 200,000'),
        t('Bütün değerler birbirinden farklıdır', 'All values are different'),
        t('Testler sonucu denetler; O(n) çözüm de geçer ama hedef O(log n)', 'The tests check the result; an O(n) solution passes too, but the target is O(log n)'),
    ],
    targetComplexity: 'O(log n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Sol yarı düzgün sıralı', 'The left half is in order'),
        t('Sağ yarı düzgün sıralı', 'The right half is in order'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[60, 75, 90, 5, 20, 35], 20], 4, t('hedef kırılmanın sağında', 'target to the right of the break')),
        example([[60, 75, 90, 5, 20, 35], 75], 1, t('hedef kırılmanın solunda', 'target to the left of the break')),
        example([[60, 75, 90, 5, 20, 35], 40], -1, t('olmayan değer', 'missing value'), t('40 listede yok', '40 is not in the list')),
        hidden([[4], 4], 0, t('tek eleman, bulunur', 'single element, found')),
        hidden([[4], 7], -1, t('tek eleman, bulunmaz', 'single element, not found')),
        hidden([[1, 3, 5, 7, 9], 7], 3, t('döndürülmemiş array', 'array that was not rotated')),
        hidden([[8, 2], 2], 1, t('iki eleman', 'two elements')),
        hidden([[30, 40, 50, 10, 20], 50], 2, t('hedef kırılmadan hemen önceki en büyük değer', 'target is the largest value, right before the break')),
        hidden([[30, 40, 50, 10, 20], 10], 3, t('hedef kırılmadan hemen sonraki en küçük değer', 'target is the smallest value, right after the break')),
        hidden([[30, 40, 50, 10, 20], 30], 0, t('hedef ilk eleman', 'target is the first element')),
        hidden([[5, 9, -7, -2, 0], 0], 4, t('hedef 0 ve son eleman', 'target is 0 and the last element')),
        generated(() => ({ args: [large(), 1_000], expected: LARGE - SHIFT + 500 }), t('200.000 eleman', '200,000 elements')),
        generated(() => ({ args: [large(), 1_001], expected: -1 }), t('200.000 eleman, değer yok', '200,000 elements, value missing')),
    ],
    hints: [
        t('Array\'i ortadan böl. Kırılma tek bir yerde olduğuna göre iki yarıdan en az biri düzgün sıralıdır.', 'Split the array in the middle. Since there is only one break, at least one of the halves is in order.'),
        t('Binary search yine çalışır: önce hangi yarının sıralı olduğunu bul, sonra hedefin o yarının sınırları arasında olup olmadığına bak.', 'Binary search still works: first find out which half is in order, then check whether the target lies between the bounds of that half.'),
        t('nums[left] ≤ nums[mid] ise sol yarı sıralıdır. Hedef nums[left] ile nums[mid] arasındaysa sola git, değilse sağa. Aksi hâlde aynı kontrolü sağ yarı için yap. Sınırlarda ≤ ve < seçimine dikkat et.', 'If nums[left] ≤ nums[mid], the left half is in order. Go left if the target is between nums[left] and nums[mid], otherwise go right. In the other case do the same check for the right half. Be careful with ≤ and < at the bounds.'),
    ],
    solution: {
        approach: t(
            'Her adımda yarılardan en az biri düzgün sıralıdır. Hedefin o yarıda olup olmadığı iki uç değere bakarak kesin olarak söylenebilir; değilse öbür yarıdadır. Böylece her adımda aralık yarıya iner.',
            'At every step at least one half is in order. Whether the target is in that half can be decided from its two end values; if not, it must be in the other half. The range is halved at each step.',
        ),
        bruteForce: t(
            'Baştan sona aramak O(n) sürer. Diğer bir yol, önce en küçük elemanı bulup sonra doğru parçada normal binary search yapmaktır; o da O(log n) sürer ama iki ayrı arama yazarsın.',
            'Scanning from start to end takes O(n). Another way is to find the smallest element first and then run a normal binary search on the right part; it is also O(log n), but you write two searches.',
        ),
        js: `
function search(nums, target) {
    let left = 0
    let right = nums.length - 1
    while (left <= right) {
        const mid = Math.floor((left + right) / 2)
        if (nums[mid] === target) return mid
        if (nums[left] <= nums[mid]) { // {{0}}
            if (nums[left] <= target && target < nums[mid]) right = mid - 1
            else left = mid + 1
        } else { // {{1}}
            if (nums[mid] < target && target <= nums[right]) left = mid + 1
            else right = mid - 1
        }
    }
    return -1
}`,
        python: `
def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:  # {{0}}
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:  # {{1}}
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1`,
        java: `
class Solution {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[left] <= nums[mid]) { // {{0}}
                if (nums[left] <= target && target < nums[mid]) right = mid - 1;
                else left = mid + 1;
            } else { // {{1}}
                if (nums[mid] < target && target <= nums[right]) left = mid + 1;
                else right = mid - 1;
            }
        }
        return -1;
    }
}`,
        time: 'O(log n)',
        space: 'O(1)',
    },
    relatedSection: '3-binary-search-find-a-flaky',
}
