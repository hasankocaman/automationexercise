import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('containsDuplicate', ['int[]'], 'boolean')
const params = [{ name: 'nums', type: 'json' }]
const LARGE = 100_000

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Contains Duplicate sorusunu tarayıcıda çöz: listede tekrar eden kayıt var mı, set kullanarak tek geçişte bul ve gerçek testlerle dene.',
        'Solve Contains Duplicate in your browser: detect whether a list has a repeated record in one pass with a set and run real tests.',
    ),
    statement: t(
        'Bir export dosyasındaki sipariş numaraları `nums` array\'inde duruyor. Her numaranın yalnızca bir kez geçmesi gerekiyor.\n\nEn az bir numara birden fazla kez geçiyorsa `true`, hepsi farklıysa `false` döndür.',
        'The order numbers of an export file are stored in the array `nums`. Every number should appear only once.\n\nReturn `true` if at least one number appears more than once, and `false` if all of them are different.',
    ),
    qaContext: t(
        'Benzersiz olması gereken alanları (id, e-posta, fatura numarası) doğrulayan her veri testinin çekirdeği budur. Büyük bir export\'ta yavaş bir kontrol, testin kendisini timeout\'a düşürür.',
        'This is the core of every data test that checks unique fields (id, e-mail, invoice number). On a large export a slow check pushes the test itself into a timeout.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('Değerler negatif olabilir, liste sıralı değildir', 'Values can be negative and the list is not sorted'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [t('Daha önce gördüysek aramaya gerek kalmadı', 'Seen before: no need to look further')],
    starter: starterFor(entry, params),
    tests: [
        example([[104, 250, 104, 98]], true, t('yan yana olmayan tekrar', 'duplicates that are not adjacent'), t('104 iki kez geçiyor', '104 appears twice')),
        example([[7, 3, 12, 5]], false, t('hepsi farklı', 'all different')),
        hidden([[1]], false, t('tek eleman', 'single element')),
        hidden([[9, 9]], true, t('iki eş eleman', 'two equal elements')),
        hidden([[0, 4, -1, 0]], true, t('tekrar eden değer 0', 'the repeated value is 0')),
        hidden([[-5, 5, -3, 3]], false, t('işareti farklı sayılar tekrar değildir', 'numbers with a different sign are not duplicates')),
        hidden([[8, 1, 2, 3, 8]], true, t('ilk ve son eleman aynı', 'first and last element are equal')),
        hidden([[1, 11, 111, 1111]], false, t('metin olarak benzeyen farklı sayılar', 'different numbers that look alike as text')),
        generated(() => ({ args: [Array.from({ length: LARGE }, (_, i) => (i * 7919) % 1_000_003)], expected: false }), t('100.000 farklı değer', '100,000 distinct values')),
        generated(() => ({ args: [[...Array.from({ length: LARGE - 1 }, (_, i) => i), LARGE - 2]], expected: true }), t('100.000 değer, tekrar en sonda', '100,000 values with the duplicate at the very end')),
    ],
    hints: [
        t('Listeyi okurken her değer için tek bir soru sorarsın: bunu daha önce gördüm mü?', 'While reading the list you ask one question per value: have I seen this before?'),
        t('Bu soruya tek adımda cevap veren yapı set\'tir (JS\'te Set, Python\'da set, Java\'da HashSet).', 'The structure that answers this in one step is a set (Set in JS, set in Python, HashSet in Java).'),
        t('Boş bir set ile başla. Her değer için: set içinde varsa true döndür, yoksa ekle. Liste biterse false döndür.', 'Start with an empty set. For each value: return true if it is in the set, otherwise add it. Return false when the list ends.'),
    ],
    solution: {
        approach: t(
            'Görülen değerler bir set\'te tutulur. İlk tekrar bulununca hemen dönülür; liste sonuna ulaşmak bütün değerlerin farklı olduğu anlamına gelir.',
            'The values seen so far are kept in a set. The function returns as soon as the first duplicate is found; reaching the end means all values are different.',
        ),
        bruteForce: t(
            'Her elemanı diğerleriyle karşılaştırmak O(n²) sürer. Sıralayıp komşulara bakmak O(n log n) ile ek bellek harcamadan çalışır; belleğin kısıtlıysa iyi bir seçenektir.',
            'Comparing each element with all others takes O(n²). Sorting and checking neighbours takes O(n log n) without extra memory, a good option when memory is tight.',
        ),
        js: `
function containsDuplicate(nums) {
    const seen = new Set()
    for (const value of nums) {
        if (seen.has(value)) return true // {{0}}
        seen.add(value)
    }
    return false
}`,
        python: `
def contains_duplicate(nums):
    seen = set()
    for value in nums:
        if value in seen:  # {{0}}
            return True
        seen.add(value)
    return False`,
        java: `
import java.util.HashSet;
import java.util.Set;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int value : nums) {
            // {{0}}
            if (!seen.add(value)) return true;
        }
        return false;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
