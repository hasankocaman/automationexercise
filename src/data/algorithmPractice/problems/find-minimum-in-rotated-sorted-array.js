import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('findMin', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]
const rotated = (length, shift) => Array.from({ length }, (_, i) => ((i + shift) % length) * 3 - 5_000)

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Find Minimum in Rotated Sorted Array sorusunu tarayıcıda çöz: döndürülmüş sıralı array\'in en küçüğünü binary search ile bul.',
        'Solve Find Minimum in Rotated Sorted Array in your browser: use binary search to find the smallest value of a rotated sorted array.',
    ),
    statement: t(
        'Dairesel bir log buffer\'ı dolunca en baştan yazmaya devam eder. Bu yüzden artan sıradaki kayıt numaraları dosyada ortadan bölünmüş görünür: `[40, 55, 70, 10, 25]` gibi.\n\n`nums`, artan sıralı ve **bir noktadan döndürülmüş** bir array\'dir (hiç döndürülmemiş de olabilir). En küçük değeri döndür. Hedefin bütün array\'i okumadan, O(log n) adımda bulmak.',
        'When a circular log buffer is full, it continues writing from the start. The increasing record numbers therefore look split in the file, like `[40, 55, 70, 10, 25]`.\n\n`nums` is a sorted array that was **rotated at some point** (or not rotated at all). Return its smallest value. Aim to find it in O(log n) steps, without reading the whole array.',
    ),
    qaContext: t(
        'Dönen log dosyalarında en eski kaydın yerini bulmak bu problemdir. Fikir, bozulan ilk build\'i ararken kullandığın bisect ile aynıdır: her adımda "kırılma hangi yarıda?" diye sorarsın.',
        'Finding the oldest record in a rotating log is this very problem. The idea matches the bisect you use to find the first broken build: at each step you ask which half contains the break.',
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
        t('Kırılma sağda: en küçük mid\'den sonra', 'The break is on the right: the smallest is after mid'),
        t('mid en küçüğün kendisi olabilir, dışarıda bırakma', 'mid itself may be the smallest, so keep it'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[40, 55, 70, 10, 25]], 10, t('ortadan döndürülmüş', 'rotated in the middle'), t('Sıra 70\'ten sonra kırılıyor', 'The order breaks after 70')),
        example([[3, 8, 15, 21]], 3, t('döndürülmemiş array', 'array that was not rotated')),
        hidden([[17]], 17, t('tek eleman', 'single element')),
        hidden([[9, 2]], 2, t('iki eleman, döndürülmüş', 'two elements, rotated')),
        hidden([[2, 9]], 2, t('iki eleman, döndürülmemiş', 'two elements, not rotated')),
        hidden([[20, 30, 40, 50, 1]], 1, t('en küçük değer sonda', 'the smallest value is last')),
        hidden([[50, 1, 20, 30, 40]], 1, t('en küçük değer ikinci sırada', 'the smallest value is second')),
        hidden([[-3, 0, 6, -20, -11]], -20, t('negatif değerler', 'negative values')),
        generated(() => ({ args: [rotated(200_000, 76_543)], expected: -5_000 }), t('200.000 eleman', '200,000 elements')),
        generated(() => ({ args: [rotated(199_999, 0)], expected: -5_000 }), t('döndürülmemiş 199.999 eleman', '199,999 elements, not rotated')),
    ],
    hints: [
        t('Array iki sıralı parçadan oluşur. En küçük eleman, ikinci parçanın başıdır.', 'The array consists of two sorted parts. The smallest element is the start of the second part.'),
        t('Binary search kullan, ama aradığın bir değer değil kırılma noktası. Ortadaki elemanı en sağdaki elemanla karşılaştır.', 'Use binary search, but look for the break instead of a value. Compare the middle element with the rightmost one.'),
        t('nums[mid] > nums[right] ise kırılma sağdadır: left = mid + 1. Değilse right = mid (mid cevap olabilir). left ile right birleşince cevap oradadır.', 'If nums[mid] > nums[right] the break is on the right: left = mid + 1. Otherwise right = mid (mid may be the answer). When left meets right, the answer is there.'),
    ],
    solution: {
        approach: t(
            'Ortadaki değer sağ uçtan büyükse kırılma sağ yarıdadır; değilse sağ yarı düzgün sıralıdır ve en küçük ya mid\'dir ya da onun solundadır. Her adım aralığı yarıya indirir. Sol uçla karşılaştırmak döndürülmemiş array\'de yanıltır, bu yüzden sağ uç seçilir.',
            'If the middle value is larger than the right end, the break is in the right half. Otherwise the right half is in order and the smallest is mid or to its left. Every step halves the range. Comparing with the left end is misleading for an array that was not rotated, so the right end is used.',
        ),
        bruteForce: t(
            'Bütün array\'i gezip en küçüğü almak O(n) sürer ve doğrudur. 200.000 elemanda fark hissedilmez; değerlerin tek tek uzak bir servisten okunduğu durumda ise 200.000 çağrı yerine yaklaşık 18 çağrı yeter.',
            'Walking the whole array and taking the minimum is correct and takes O(n). With 200,000 elements you will not notice. If each value had to be read from a remote service, about 18 calls would replace 200,000.',
        ),
        js: `
function findMin(nums) {
    let left = 0
    let right = nums.length - 1
    while (left < right) {
        const mid = Math.floor((left + right) / 2)
        if (nums[mid] > nums[right]) left = mid + 1 // {{0}}
        else right = mid // {{1}}
    }
    return nums[left]
}`,
        python: `
def find_min(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] > nums[right]:
            left = mid + 1  # {{0}}
        else:
            right = mid  # {{1}}
    return nums[left]`,
        java: `
class Solution {
    public int findMin(int[] nums) {
        int left = 0;
        int right = nums.length - 1;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) left = mid + 1; // {{0}}
            else right = mid; // {{1}}
        }
        return nums[left];
    }
}`,
        time: 'O(log n)',
        space: 'O(1)',
    },
    relatedSection: '3-binary-search-find-a-flaky',
}
