import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('robCircle', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'House Robber II sorusunu tarayıcıda çöz: ilk ve son elemanın da komşu olduğu dairesel dizide en büyük toplamı bul ve dene.',
        'Solve House Robber II in your browser: find the largest sum in a circular array where the first and last elements are neighbours too.',
    ),
    statement: t(
        'House Robber sorusundaki kuralın aynısı, ama bu kez plan **her hafta baştan tekrar ediyor**: son geceden sonra yine ilk gece geliyor.\n\n`nums[i]`, yük testini `i`. gece koşmanın faydasıdır. Art arda iki gece koşulamaz ve ilk gece ile son gece de art arda sayılır. En büyük toplam faydayı döndür. Tek gece varsa o gecenin faydası cevaptır.',
        'The rule is the same as in House Robber, but this time the plan **repeats from the start every week**: after the last night comes the first one again.\n\n`nums[i]` is the benefit of running the load test on night `i`. You cannot run on two nights in a row, and the first and the last night also count as consecutive. Return the largest total benefit. With a single night, its benefit is the answer.',
    ),
    qaContext: t(
        'Tekrarlayan işlerde hata çoğu zaman dikiş yerindedir: ay sonu ile ay başı, gece yarısı, haftanın son günü. Ortadaki günler doğru çalışırken yalnızca bu geçişi deneyen test sorunu bulur.',
        'With recurring jobs the bug is often at the wrap-around: end and start of the month, midnight, the last day of the week. The days in the middle work, and only a test of this transition finds the problem.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 10.000', '1 ≤ length of nums ≤ 10,000'),
        t('0 ≤ nums[i] ≤ 1.000', '0 ≤ nums[i] ≤ 1,000'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Tek gecenin komşusu yoktur', 'A single night has no neighbour'),
        t('İlk ve son gece birlikte seçilemez: birini dışarıda bırak', 'The first and last night cannot both be chosen: leave one out'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[6, 9, 4, 1, 8]], 17, t('ilk ve son gece birlikte seçilemez', 'the first and last night cannot both be chosen'), t('9 + 8; düz sırada 6 + 4 + 8 = 18 olurdu', '9 + 8; in a straight line it would be 6 + 4 + 8 = 18')),
        example([[5]], 5, t('tek gece', 'single night')),
        hidden([[2, 3]], 3, t('iki gece', 'two nights')),
        hidden([[4, 1, 1, 4]], 5, t('iki uç da büyük', 'both ends are large')),
        hidden([[3, 3, 3]], 3, t('üç gece: hepsi birbirine komşu', 'three nights: all are neighbours')),
        hidden([[0, 0]], 0, t('hepsi 0', 'all zero')),
        hidden([[1, 8, 1, 8]], 16, t('son gece seçilir, ilk seçilmez', 'the last night is chosen, the first is not')),
        hidden([[9, 1, 7, 1]], 16, t('ilk gece seçilir, son seçilmez', 'the first night is chosen, the last is not')),
        hidden([[10, 1, 1, 1, 10]], 11, t('uçlardan yalnızca biri', 'only one of the ends')),
        generated(() => ({ args: [Array(9_999).fill(1)], expected: 4_999 }), t('9.999 gece (tek sayıda)', '9,999 nights (an odd number)')),
    ],
    hints: [
        t('Dairesel olması yalnızca tek bir çifti etkiler. Hangi iki geceyi?', 'Being circular affects only a single pair of nights. Which one?'),
        t('Soruyu, House Robber\'ın iki düz hâline indirge.', 'Reduce the question to two straight versions of House Robber.'),
        t('Bir kez son geceyi, bir kez ilk geceyi dışarıda bırakıp düz çözümü çalıştır ve büyüğünü al. Tek gecede iki liste de boş kalır; bu durumu ayrıca ele al.', 'Run the straight solution once without the last night and once without the first, and take the larger result. With a single night both lists would be empty, so handle that case separately.'),
    ],
    solution: {
        approach: t(
            'İlk ve son gece aynı anda seçilemeyeceği için en iyi plan bunlardan en az birini içermez. İlkini ve sonuncuyu sırayla çıkarmak iki düz soru verir; ikisinin büyüğü cevaptır. Ortadaki planlar iki soruda da bulunduğu için hiçbiri kaçmaz.',
            'The first and last night cannot both be chosen, so the best plan leaves out at least one of them. Removing the last and then the first gives two straight problems, and the larger result is the answer. Plans that use neither appear in both, so none is missed.',
        ),
        js: `
function robCircle(nums) {
    if (nums.length === 1) return nums[0] // {{0}}
    return Math.max(robLine(nums.slice(1)), robLine(nums.slice(0, -1))) // {{1}}
}

function robLine(nums) {
    let previous = 0
    let beforePrevious = 0
    for (const value of nums) {
        [beforePrevious, previous] = [previous, Math.max(previous, beforePrevious + value)]
    }
    return previous
}`,
        python: `
def rob_circle(nums):
    if len(nums) == 1:  # {{0}}
        return nums[0]
    return max(rob_line(nums[1:]), rob_line(nums[:-1]))  # {{1}}


def rob_line(nums):
    previous = before_previous = 0
    for value in nums:
        before_previous, previous = previous, max(previous, before_previous + value)
    return previous`,
        java: `
class Solution {
    public int robCircle(int[] nums) {
        int n = nums.length;
        if (n == 1) return nums[0]; // {{0}}
        return Math.max(robLine(nums, 0, n - 1), robLine(nums, 1, n)); // {{1}}
    }

    private int robLine(int[] nums, int from, int to) {
        int previous = 0;
        int beforePrevious = 0;
        for (int i = from; i < to; i++) {
            int best = Math.max(previous, beforePrevious + nums[i]);
            beforePrevious = previous;
            previous = best;
        }
        return previous;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
