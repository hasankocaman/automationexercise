import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('characterReplacement', ['String', 'int'], 'int')
const params = [{ name: 's', type: 'json' }, { name: 'k', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Repeating Character Replacement sorusunu tarayıcıda çöz: en fazla k değişiklikle en uzun aynı harfli parçayı bul ve dene.',
        'Solve Longest Repeating Character Replacement in your browser: find the longest equal run after at most k changes with real tests.',
    ),
    statement: t(
        'Günlük build sonuçları tek harflerle bir string\'e yazılmış: `P` pass, `F` fail, `S` skipped gibi. En fazla `k` günün sonucunu değiştirebilseydin, aynı harften oluşan en uzun **kesintisiz** seri kaç gün olurdu?\n\n`s` içinde en fazla `k` karakteri istediğin büyük harfle değiştirerek elde edebileceğin en uzun aynı harfli parçanın uzunluğunu döndür.',
        'Daily build results are written as single letters in a string: `P` for pass, `F` for fail, `S` for skipped and so on. If you could change the result of at most `k` days, how long would the longest **unbroken** run of one letter be?\n\nReturn the length of the longest run of equal letters you can get by changing at most `k` characters of `s` to any upper case letter.',
    ),
    qaContext: t(
        '"En fazla k hataya izin ver" kuralı, flaky toleransı olan kalite kapılarının mantığıdır: son çalıştırmalarda en fazla iki sapma varsa seriyi sağlam say.',
        'The rule "allow at most k deviations" is how quality gates with a flakiness tolerance work: treat a streak as healthy if the recent runs contain at most two deviations.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 100.000', '1 ≤ length of s ≤ 100,000'),
        t('Yalnızca A-Z arası büyük harfler', 'Upper case letters A-Z only'),
        t('0 ≤ k ≤ s uzunluğu', '0 ≤ k ≤ length of s'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Penceredeki en sık harfin adedi', 'Count of the most frequent letter in the window'),
        t('En sık harf dışındakiler k\'dan fazlaysa pencereyi kaydır', 'Slide the window if the other letters exceed k'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['PPFPSPP', 1], 4, t('tek değişiklik', 'one change'), t('İlk 4 gün: PPFP içindeki F, P yapılır', 'First 4 days: the F in PPFP becomes P')),
        example(['PPFPSPP', 2], 7, t('iki değişiklik bütün seriyi birleştirir', 'two changes join the whole string')),
        hidden(['ABCD', 0], 1, t('değişiklik hakkı yok', 'no changes allowed')),
        hidden(['AABBB', 0], 3, t('değişiklik yok, en uzun seri sonda', 'no changes, the longest run is last')),
        hidden(['Z', 1], 1, t('tek karakter: uzunluk aşılmaz', 'single character: the length cannot be exceeded')),
        hidden(['ABC', 3], 3, t('k, uzunluğa eşit', 'k equals the length')),
        hidden(['ABAB', 2], 4, t('iki harf eşit sayıda', 'two letters equally often')),
        hidden(['AAAABBCBB', 1], 5, t('en sık harf yolda değişiyor', 'the most frequent letter changes on the way')),
        hidden(['ABBBCDDDDDE', 1], 6, t('daha iyi pencere sonradan geliyor', 'a better window comes later')),
        generated(() => ({ args: ['AB'.repeat(50_000), 10], expected: 21 }), t('100.000 karakter, küçük k', '100,000 characters, small k')),
        // 50.001 karakterlik parçada en sık harf 5.001 kez geçer: tam 45.000 değişiklik.
        generated(() => ({ args: ['ABCDEFGHIJ'.repeat(10_000), 45_000], expected: 50_001 }), t('100.000 karakter, büyük k', '100,000 characters, large k')),
    ],
    hints: [
        t('Belirli bir parçayı tek harfe çevirmek kaç değişiklik ister? En sık harfi olduğu gibi bırakmak en ucuzudur.', 'How many changes does it take to turn a given part into one letter? Keeping the most frequent letter is the cheapest.'),
        t('Sliding window ve harf sayaçları kullan. Pencere, uzunluğu eksi en sık harfin adedi k\'yı aşmadığı sürece geçerlidir.', 'Use a sliding window with letter counts. The window is valid as long as its length minus the count of the most frequent letter does not exceed k.'),
        t('Sağ uçtaki harfi say ve en sık adedi güncelle. Pencere geçersizse sol uçtaki harfi sayaçtan düş ve sol ucu bir ilerlet. Pencerenin ulaştığı en büyük uzunluk cevaptır.', 'Count the letter at the right end and update the highest count. If the window is invalid, remove the letter at the left end and move it by one. The largest window length is the answer.'),
    ],
    solution: {
        approach: t(
            'Bir pencereyi tek harfe çevirmenin bedeli, uzunluğu eksi en sık harfin adedidir. Bedel k\'yı aşınca sol uç bir adım ilerler. En sık adet küçülünce güncellenmez: daha uzun bir cevap ancak bu adet büyürse mümkündür, dolayısıyla eski değer sonucu bozmaz.',
            'The cost of turning a window into one letter is its length minus the count of the most frequent letter. When the cost exceeds k, the left end moves one step. The highest count is not lowered again: a longer answer is only possible if that count grows, so the old value does no harm.',
        ),
        bruteForce: t(
            'Her başlangıçtan sağa doğru sayarak ilerlemek O(n²) sürer: 100.000 karakterde 5 milyara kadar adım.',
            'Counting to the right from every start takes O(n²): up to 5 billion steps for 100,000 characters.',
        ),
        js: `
function characterReplacement(s, k) {
    const counts = {}
    let start = 0
    let highest = 0 // {{0}}
    let best = 0
    for (let end = 0; end < s.length; end++) {
        counts[s[end]] = (counts[s[end]] || 0) + 1
        highest = Math.max(highest, counts[s[end]])
        if (end - start + 1 - highest > k) { // {{1}}
            counts[s[start]]--
            start++
        }
        best = Math.max(best, end - start + 1)
    }
    return best
}`,
        python: `
from collections import defaultdict


def character_replacement(s, k):
    counts = defaultdict(int)
    start = best = 0
    highest = 0  # {{0}}
    for end, char in enumerate(s):
        counts[char] += 1
        highest = max(highest, counts[char])
        if end - start + 1 - highest > k:  # {{1}}
            counts[s[start]] -= 1
            start += 1
        best = max(best, end - start + 1)
    return best`,
        java: `
class Solution {
    public int characterReplacement(String s, int k) {
        int[] counts = new int[26];
        int start = 0;
        int highest = 0; // {{0}}
        int best = 0;
        for (int end = 0; end < s.length(); end++) {
            int letter = s.charAt(end) - 'A';
            counts[letter]++;
            highest = Math.max(highest, counts[letter]);
            if (end - start + 1 - highest > k) { // {{1}}
                counts[s.charAt(start) - 'A']--;
                start++;
            }
            best = Math.max(best, end - start + 1);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
