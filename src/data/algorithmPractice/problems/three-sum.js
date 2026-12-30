/** @type {import('../schema.js').Problem} */
export default {
    summary: {
        tr: '3Sum sorusunu tarayıcıda çöz: toplamı sıfır olan üçlüleri tekrarsız bul, gerçek testlerle dene, two pointers yaklaşımını öğren.',
        en: 'Solve 3Sum in your browser: find all unique triplets that add up to zero, run real tests and learn the two pointers approach.',
    },
    statement: {
        tr: 'Bir mutabakat raporundaki bakiye farkları `nums` array\'inde duruyor. Birbirini götüren kayıtları arıyorsun: toplamı tam olarak 0 olan üçlüler.\n\nToplamı 0 olan bütün üçlüleri **değer** olarak döndür. Bir üçlüde aynı index iki kez kullanılamaz. Aynı değerlerden oluşan üçlü sonuçta yalnızca bir kez yer alır. Üçlülerin ve içlerindeki sayıların sırası önemli değildir. Uygun üçlü yoksa boş array döndür.',
        en: 'The balance differences of a reconciliation report are stored in the array `nums`. You are looking for records that cancel each other out: triplets that add up to exactly 0.\n\nReturn every triplet that sums to 0 as **values**. The same index cannot be used twice in a triplet. A triplet made of the same values appears only once in the result. The order of the triplets, and of the numbers inside them, does not matter. Return an empty array if there is none.',
    },
    qaContext: {
        tr: 'Tekrarlı sonuç üretmemek, test verisi kombinasyonu üretirken de aynı derttir: aynı senaryoyu üç kez koşmak süreyi uzatır ama yeni bir şey sınamaz.',
        en: 'Avoiding duplicate results is the same problem you face when generating test data combinations: running one scenario three times takes longer but tests nothing new.',
    },
    constraints: [
        { tr: '3 ≤ nums uzunluğu ≤ 2.500', en: '3 ≤ length of nums ≤ 2,500' },
        { tr: 'Değerler negatif, sıfır ya da pozitif olabilir ve tekrar edebilir', en: 'Values can be negative, zero or positive, and can repeat' },
    ],
    targetComplexity: 'O(n²)',
    entry: {
        js: 'threeSum',
        python: 'three_sum',
        java: { class: 'Solution', methods: { threeSum: { params: ['int[]'], returns: 'List<List<Integer>>' } } },
    },
    params: [{ name: 'nums', type: 'json' }],
    compare: 'unordered-deep',
    comments: [
        { tr: 'Sıralama hem two pointers\'ı hem tekrar atlamayı mümkün kılar', en: 'Sorting enables both two pointers and skipping duplicates' },
        { tr: 'En küçük sayı pozitifse toplam 0 olamaz', en: 'If the smallest number is positive the sum cannot be 0' },
        { tr: 'Aynı ilk sayıyla ikinci kez başlama', en: 'Do not start with the same first number twice' },
        { tr: 'Aynı ikinci sayıyı atla', en: 'Skip the same second number' },
    ],
    starter: {
        js: `
function threeSum(nums) {
    // {{todo}}
}`,
        python: `
def three_sum(nums):
    # {{todo}}
    pass`,
        java: `
import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // {{todo}}
        return new ArrayList<>();
    }
}`,
    },
    tests: [
        {
            args: [[-5, 2, 3, 0, -2]], expected: [[-5, 2, 3], [-2, 0, 2]], visible: true,
            label: { tr: 'iki farklı üçlü', en: 'two different triplets' },
            note: { tr: '-5 + 2 + 3 = 0 ve -2 + 0 + 2 = 0', en: '-5 + 2 + 3 = 0 and -2 + 0 + 2 = 0' },
        },
        {
            args: [[0, 0, 0, 0]], expected: [[0, 0, 0]], visible: true,
            label: { tr: 'tekrar eden değerler tek üçlü verir', en: 'repeated values give a single triplet' },
            note: { tr: 'Dört sıfırdan birçok üçlü seçilebilir ama değerler aynı: sonuçta bir tane kalır', en: 'Many triplets can be picked from four zeros, but the values are the same: one remains' },
        },
        {
            args: [[4, 1, 2]], expected: [], visible: true,
            label: { tr: 'uygun üçlü yok', en: 'no matching triplet' },
        },
        { args: [[1, -1, 0]], expected: [[-1, 0, 1]], visible: false, label: { tr: 'en kısa input, tek üçlü', en: 'shortest input, one triplet' } },
        { args: [[-3, -3, 1, 2, 6, 6, 0]], expected: [[-3, -3, 6], [-3, 1, 2]], visible: false, label: { tr: 'hem ilk hem son sayı tekrarlı', en: 'both the first and the last number repeat' } },
        { args: [[-2, 0, 0, 2, 2]], expected: [[-2, 0, 2]], visible: false, label: { tr: 'aynı üçlüye birden çok yol', en: 'several ways to reach the same triplet' } },
        { args: [[-6, -2, -4, 8, 10, 0]], expected: [[-6, -4, 10], [-6, -2, 8]], visible: false, label: { tr: 'aynı ilk sayıyla iki farklı üçlü', en: 'two triplets that share the first number' } },
        { args: [[-1, -2, -3]], expected: [], visible: false, label: { tr: 'tümü negatif', en: 'all negative' } },
        {
            // Üç tek sayının toplamı tektir, yani hiçbir üçlü 0 vermez.
            make: () => ({ args: [Array.from({ length: 2500 }, (_, i) => 2 * i - 2499)], expected: [] }),
            visible: false,
            label: { tr: '2.500 eleman, uygun üçlü yok: bütün aramayı bitirmek gerekir', en: '2,500 items with no match: the whole search must finish' },
        },
    ],
    hints: [
        { tr: 'Bir sayıyı sabitlersen geriye tanıdık bir soru kalır: toplamı belli olan iki sayıyı bulmak.', en: 'Fix one number and a familiar problem remains: find two numbers with a known sum.' },
        { tr: 'Array\'i sırala. Sıralı array\'de iki uçtan içeri yürüyen two pointers ile çift aranır, eş değerler de yan yana geldiği için kolayca atlanır.', en: 'Sort the array. In a sorted array you can search pairs with two pointers moving inwards, and equal values sit next to each other so they are easy to skip.' },
        { tr: 'Her i için left = i + 1, right = son index. Toplam küçükse left\'i, büyükse right\'ı ilerlet. 0 ise üçlüyü kaydet ve aynı değerleri atlayarak devam et. i için de bir önceki değerle aynıysa geç.', en: 'For each i set left = i + 1 and right = last index. Move left if the sum is too small, right if it is too large. On 0 store the triplet and continue past equal values. Skip i as well when it equals the previous value.' },
    ],
    solution: {
        approach: {
            tr: 'Array sıralanır, her eleman sırayla ilk sayı olarak sabitlenir ve kalan bölümde two pointers ile eksik toplam aranır. Sıralama sayesinde eş değerler yan yanadır; aynı değerle ikinci kez başlamamak tekrarları baştan engeller.',
            en: 'Sort the array, fix each element in turn as the first number, and search for the missing sum in the rest with two pointers. Because equal values are adjacent after sorting, never starting twice with the same value prevents duplicates from the beginning.',
        },
        bruteForce: {
            tr: 'Üç iç içe döngü O(n³) sürer ve tekrarları ayrıca bir set ile ayıklaman gerekir.',
            en: 'Three nested loops take O(n³), and you still need a set to remove duplicates.',
        },
        js: `
function threeSum(nums) {
    const sorted = [...nums].sort((a, b) => a - b) // {{0}}
    const result = []
    for (let i = 0; i < sorted.length - 2; i++) {
        if (sorted[i] > 0) break // {{1}}
        if (i > 0 && sorted[i] === sorted[i - 1]) continue // {{2}}
        let left = i + 1
        let right = sorted.length - 1
        while (left < right) {
            const sum = sorted[i] + sorted[left] + sorted[right]
            if (sum < 0) left++
            else if (sum > 0) right--
            else {
                result.push([sorted[i], sorted[left], sorted[right]])
                left++
                right--
                while (left < right && sorted[left] === sorted[left - 1]) left++ // {{3}}
            }
        }
    }
    return result
}`,
        python: `
def three_sum(nums):
    nums = sorted(nums)  # {{0}}
    result = []
    for i, first in enumerate(nums):
        if first > 0:  # {{1}}
            break
        if i > 0 and first == nums[i - 1]:  # {{2}}
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = first + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([first, nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:  # {{3}}
                    left += 1
    return result`,
        java: `
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums); // {{0}}
        List<List<Integer>> result = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break; // {{1}}
            if (i > 0 && nums[i] == nums[i - 1]) continue; // {{2}}
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum < 0) left++;
                else if (sum > 0) right--;
                else {
                    result.add(List.of(nums[i], nums[left], nums[right]));
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) left++; // {{3}}
                }
            }
        }
        return result;
    }
}`,
        time: 'O(n²)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
