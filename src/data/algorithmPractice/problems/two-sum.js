const LARGE = 100_000

/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: 'Two Sum sorusunu tarayıcıda çöz: toplamı hedefi veren iki kalemin index değerini bul, gerçek testlerle dene, kademeli ipucu al.',
        en: 'Solve Two Sum in your browser: find the indices of two items that add up to a target, run real tests and use step-by-step hints.',
    },
    statement: {
        tr: 'Bir siparişin kalem fiyatları `nums` array\'inde duruyor. Müşteri iade formunda yalnızca toplam tutarı yazmış: `target`. İade edilen iki kalemi bulman gerekiyor.\n\nToplamı `target` olan iki elemanın index değerlerini döndür. Aynı kalemi iki kez kullanamazsın, ama fiyatı aynı olan iki farklı kalem kullanılabilir. Her input için tek bir doğru çift vardır. Index sırası önemli değildir.',
        en: 'The line prices of an order are stored in the array `nums`. On the return form the customer only wrote the total: `target`. You need to find the two returned items.\n\nReturn the indices of the two elements that add up to `target`. You cannot use the same item twice, but two different items with the same price are fine. Every input has exactly one valid pair. The order of the indices does not matter.',
    },
    qaContext: {
        tr: 'Rapor toplamı tutmadığında farkı hangi iki kaydın oluşturduğunu ararsın. Aynı fikir, iki listeyi karşılaştıran her veri doğrulama testinde işe yarar: tekrar tekrar taramak yerine gördüğünü bir map\'te tut.',
        en: 'When a report total is off, you look for the two records behind the difference. The same idea helps in every data validation test that compares lists: keep what you have seen in a map instead of scanning again.',
    },
    constraints: [
        { tr: '2 ≤ nums uzunluğu ≤ 100.000', en: '2 ≤ length of nums ≤ 100,000' },
        { tr: 'Değerler negatif olabilir (iade ve indirim satırları)', en: 'Values can be negative (refund and discount lines)' },
        { tr: 'Tam olarak bir geçerli çift vardır', en: 'Exactly one valid pair exists' },
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: 'twoSum',
        python: 'two_sum',
        java: { class: 'Solution', methods: { twoSum: { params: ['int[]', 'int'], returns: 'int[]' } } },
    },
    params: [{ name: 'nums', type: 'json' }, { name: 'target', type: 'json' }],
    compare: 'unordered',
    comments: [
        { tr: 'değer -> index', en: 'value -> index' },
        { tr: 'Önce ara, sonra ekle: eleman kendisiyle eşleşmesin', en: 'Look up first, store later: an item must not match itself' },
    ],
    starter: {
        js: `
function twoSum(nums, target) {
    // {{todo}}
}`,
        python: `
def two_sum(nums, target):
    # {{todo}}
    pass`,
        java: `
import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // {{todo}}
        return new int[0];
    }
}`,
    },
    tests: [
        {
            args: [[12, 45, 30, 8], 38], expected: [2, 3], visible: true,
            label: { tr: 'temel durum', en: 'basic case' },
            note: { tr: 'nums[2] + nums[3] = 30 + 8 = 38', en: 'nums[2] + nums[3] = 30 + 8 = 38' },
        },
        {
            args: [[5, 5], 10], expected: [0, 1], visible: true,
            label: { tr: 'aynı değerde iki farklı kalem', en: 'two different items with the same value' },
            note: { tr: 'Fiyatlar aynı ama kalemler farklı', en: 'Same price, different items' },
        },
        {
            args: [[-4, 9, 3, 11], 5], expected: [0, 1], visible: true,
            label: { tr: 'negatif değer', en: 'negative value' },
            note: { tr: 'Negatif satır bir indirimi temsil eder: -4 + 9 = 5', en: 'The negative line is a discount: -4 + 9 = 5' },
        },
        { args: [[3, 2, 9, 4], 6], expected: [1, 3], visible: false, label: { tr: 'elemanı kendisiyle toplama tuzağı (3 + 3)', en: 'trap: adding an item to itself (3 + 3)' } },
        { args: [[-7, -2, -10, 4], -9], expected: [0, 1], visible: false, label: { tr: 'negatif target', en: 'negative target' } },
        { args: [[0, 6, 0, 9], 0], expected: [0, 2], visible: false, label: { tr: 'target 0 ve sıfır değerler', en: 'target 0 with zero values' } },
        { args: [[1, 20, 30, 40, 9], 10], expected: [0, 4], visible: false, label: { tr: 'ilk ve son eleman', en: 'first and last element' } },
        {
            // Artan dizide hedef en büyük iki sayının toplamı: çift tek ve en sonda.
            make: () => ({
                args: [Array.from({ length: LARGE }, (_, i) => i * 2 + 1), (LARGE - 1) * 4],
                expected: [LARGE - 2, LARGE - 1],
            }),
            visible: false,
            label: { tr: '100.000 eleman: iç içe döngü süreyi aşar', en: '100,000 items: a nested loop runs out of time' },
        },
    ],
    hints: [
        { tr: 'Her eleman için aradığın eşin değeri belli: target eksi o eleman. Soru, bu eşi daha önce görüp görmediğin.', en: 'For every element you already know the partner you need: target minus that element. The question is whether you have seen it before.' },
        { tr: '"Bu değeri gördüm mü, gördüysem hangi index\'te?" sorusuna tek adımda cevap veren yapı hash map\'tir (JS\'te Map, Python\'da dict, Java\'da HashMap).', en: 'The structure that answers "have I seen this value, and at which index?" in one step is a hash map (Map in JS, dict in Python, HashMap in Java).' },
        { tr: 'Array\'i bir kez gez. Her adımda: eşin değerini hesapla, map\'te ara, varsa iki index\'i döndür, yoksa elemanı index\'iyle map\'e ekle.', en: 'Walk the array once. At each step: compute the partner, look it up in the map, return both indices if it is there, otherwise store the element with its index.' },
    ],
    solution: {
        approach: {
            tr: 'Array bir kez gezilir ve görülen her değer index\'iyle birlikte bir hash map\'e yazılır. Her elemanda "eşi daha önce geldi mi?" diye bakılır. Aramayı eklemeden önce yapmak, elemanın kendisiyle eşleşmesini engeller.',
            en: 'Walk the array once and store every value with its index in a hash map. For each element, check whether its partner has already appeared. Looking up before storing prevents an element from matching itself.',
        },
        bruteForce: {
            tr: 'İç içe iki döngüyle bütün çiftleri denemek de doğru sonucu verir ama O(n²) sürer: 100.000 kalemde yaklaşık 5 milyar karşılaştırma.',
            en: 'Trying every pair with two nested loops is also correct but takes O(n²): about 5 billion comparisons for 100,000 items.',
        },
        js: `
function twoSum(nums, target) {
    const seen = new Map() // {{0}}
    for (let i = 0; i < nums.length; i++) {
        const partner = target - nums[i]
        // {{1}}
        if (seen.has(partner)) return [seen.get(partner), i]
        seen.set(nums[i], i)
    }
    return []
}`,
        python: `
def two_sum(nums, target):
    seen = {}  # {{0}}
    for i, value in enumerate(nums):
        partner = target - value
        # {{1}}
        if partner in seen:
            return [seen[partner], i]
        seen[value] = i
    return []`,
        java: `
import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>(); // {{0}}
        for (int i = 0; i < nums.length; i++) {
            int partner = target - nums[i];
            // {{1}}
            if (seen.containsKey(partner)) {
                return new int[] { seen.get(partner), i };
            }
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
