import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('longestConsecutive', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Consecutive Sequence sorusunu tarayıcıda çöz: sırasız listedeki en uzun ardışık sayı serisini O(n) sürede bul ve dene.',
        'Solve Longest Consecutive Sequence in your browser: find the longest run of consecutive numbers in an unsorted list in O(n) time.',
    ),
    statement: t(
        'Fatura numaraları `nums` array\'inde karışık sırada duruyor ve aralarında eksikler var. Hiç boşluk olmayan en uzun numara serisini arıyorsun.\n\nArdışık sayılardan (örneğin 7, 8, 9) oluşan en uzun serinin **uzunluğunu** döndür. Sayıların array\'deki yeri önemli değildir. Tekrar eden numara seriyi uzatmaz. Hedefin O(n), yani sıralamadan çözmek.',
        'Invoice numbers are stored in the array `nums` in random order, and some are missing. You are looking for the longest series without a gap.\n\nReturn the **length** of the longest series of consecutive numbers (for example 7, 8, 9). The positions in the array do not matter. A repeated number does not make the series longer. Aim for O(n), that is, without sorting.',
    ),
    qaContext: t(
        'Artan numaralı kayıtlarda boşluk aramak, kaybolan mesajı ya da silinen siparişi ortaya çıkarır. Serilerin başlangıcını bulmak, boşlukların yerini bulmakla aynı şeydir.',
        'Looking for gaps in sequentially numbered records reveals lost messages and deleted orders. Finding where each series starts is the same as finding where the gaps are.',
    ),
    constraints: [
        t('0 ≤ nums uzunluğu ≤ 100.000', '0 ≤ length of nums ≤ 100,000'),
        t('Değerler negatif olabilir ve tekrar edebilir', 'Values can be negative and can repeat'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Tekrarlar kaybolur', 'Duplicates disappear'),
        t('Bir eksiği varsa serinin başı değildir, atla', 'If the number below exists, this is not the start of a series: skip it'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[104, 7, 102, 9, 103, 8, 101]], 4, t('iki seri', 'two series'), t('101, 102, 103, 104', '101, 102, 103, 104')),
        example([[5, 5, 6, 6, 7]], 3, t('tekrar eden numaralar', 'repeated numbers'), t('5, 6, 7: tekrarlar sayılmaz', '5, 6, 7: repeats do not count')),
        hidden([[]], 0, t('boş array', 'empty array')),
        hidden([[42]], 1, t('tek eleman', 'single element')),
        hidden([[10, 30, 20]], 1, t('hiç ardışık yok', 'nothing is consecutive')),
        hidden([[1, 0, -1, -2]], 4, t('0\'dan geçen negatif seri', 'a series that passes through 0 into negatives')),
        hidden([[3, 2, 1]], 3, t('azalan sırada', 'in decreasing order')),
        hidden([[9, 10, 11, 1, 2]], 3, t('metin gibi sıralama tuzağı (10, 11, 9)', 'trap: sorting as text (10, 11, 9)')),
        generated(() => ({ args: [Array.from({ length: 100_000 }, (_, i) => (i * 7919) % 100_000)], expected: 100_000 }), t('100.000 sayılık tek seri, karışık sırada', 'one series of 100,000 numbers in random order')),
        generated(() => ({ args: [Array.from({ length: 100_000 }, (_, i) => i * 2)], expected: 1 }), t('100.000 sayı, hiç ardışık yok', '100,000 numbers, nothing is consecutive')),
    ],
    hints: [
        t('Bir serinin başlangıcını nasıl tanırsın? O sayının hangi komşusu listede yoktur?', 'How do you recognize the start of a series? Which neighbour of that number is missing from the list?'),
        t('Sayıları bir set\'e koy; "bu sayı var mı?" sorusu tek adıma iner.', 'Put the numbers into a set, which makes the question "does this number exist?" a single step.'),
        t('Set\'teki her sayı için: bir eksiği set\'teyse geç. Değilse seri buradan başlar; bir fazlası bulunduğu sürece ilerle ve uzunluğu en iyiyle karşılaştır.', 'For each number in the set: skip it if the number below is in the set. Otherwise a series starts here; continue while the next number exists and compare the length with the best.'),
    ],
    solution: {
        approach: t(
            'Sayma yalnızca serinin ilk sayısından başlar, bu yüzden her sayı en fazla iki kez okunur ve iç içe döngüye rağmen toplam süre O(n) kalır. Bu kontrol olmazsa uzun tek bir seride süre O(n²)\'ye çıkar.',
            'Counting starts only at the first number of a series, so every number is read at most twice and the total stays O(n) despite the nested loop. Without this check, a single long series takes O(n²).',
        ),
        bruteForce: t(
            'Sıralayıp komşuları karşılaştırmak O(n log n) sürer, kısa ve doğrudur; tekrarları atlamayı unutma.',
            'Sorting and comparing neighbours takes O(n log n). It is short and correct, as long as you remember to skip repeats.',
        ),
        js: `
function longestConsecutive(nums) {
    const values = new Set(nums) // {{0}}
    let best = 0
    for (const value of values) {
        if (values.has(value - 1)) continue // {{1}}
        let end = value
        while (values.has(end + 1)) end++
        best = Math.max(best, end - value + 1)
    }
    return best
}`,
        python: `
def longest_consecutive(nums):
    values = set(nums)  # {{0}}
    best = 0
    for value in values:
        if value - 1 in values:  # {{1}}
            continue
        end = value
        while end + 1 in values:
            end += 1
        best = max(best, end - value + 1)
    return best`,
        java: `
import java.util.HashSet;
import java.util.Set;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> values = new HashSet<>(); // {{0}}
        for (int value : nums) values.add(value);
        int best = 0;
        for (int value : values) {
            if (values.contains(value - 1)) continue; // {{1}}
            int end = value;
            while (values.contains(end + 1)) end++;
            best = Math.max(best, end - value + 1);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
