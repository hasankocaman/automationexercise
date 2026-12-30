import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('lengthOfLongestSubstring', ['String'], 'int')
const params = [{ name: 's', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Longest Substring Without Repeating Characters sorusunu tarayıcıda çöz: tekrarsız en uzun parçayı sliding window ile bul ve dene.',
        'Solve Longest Substring Without Repeating Characters in your browser: use a sliding window and check your code with real tests.',
    ),
    statement: t(
        'Bir oturum token\'ı üreticisini inceliyorsun ve token\'ın içinde hiçbir karakterin tekrar etmediği en uzun parçayı merak ediyorsun.\n\n`s` içinde, her karakterin en fazla bir kez geçtiği en uzun **kesintisiz** parçanın uzunluğunu döndür. Boşluk, rakam ve semboller de karakterdir; büyük ve küçük harf farklıdır.',
        'You are examining a session token generator and want to know the longest stretch of a token in which no character repeats.\n\nReturn the length of the longest **contiguous** part of `s` in which every character appears at most once. Spaces, digits and symbols are characters too, and upper and lower case letters are different.',
    ),
    qaContext: t(
        'Sliding window, log akışında "son N olay içinde tekrar var mı?" sorusunun standart cevabıdır. Aynı request id\'nin kısa bir pencerede iki kez geçmesi, çoğu zaman çift gönderim hatasının izidir.',
        'A sliding window is the standard answer to "is there a repeat among the last N events?" in a log stream. The same request id appearing twice within a short window is often the trace of a double submit bug.',
    ),
    constraints: [
        t('0 ≤ s uzunluğu ≤ 100.000', '0 ≤ length of s ≤ 100,000'),
        t('İngilizce harf, rakam, boşluk ve semboller', 'English letters, digits, spaces and symbols'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('karakter -> son görüldüğü index', 'character -> last index where it was seen'),
        t('Yalnızca pencerenin içindeki tekrar başlangıcı ilerletir', 'Only a repeat inside the window moves the start'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['tokenkey'], 5, t('ortada tekrar', 'a repeat in the middle'), t('"token" 5 karakter; ardından k tekrar eder', '"token" has 5 characters; then k repeats')),
        example(['aaaa'], 1, t('tek karakterin tekrarı', 'one repeated character')),
        example(['ab ba'], 3, t('boşluk da karakterdir', 'a space is a character too'), t('"ab " 3 karakter', '"ab " has 3 characters')),
        hidden([''], 0, t('boş string', 'empty string')),
        hidden(['x'], 1, t('tek karakter', 'single character')),
        hidden(['abcdef'], 6, t('hiç tekrar yok', 'no repeat at all')),
        hidden(['abba'], 2, t('pencerenin dışında kalan eski tekrar', 'an old repeat outside the window')),
        hidden(['aAbB'], 4, t('büyük ve küçük harf farklı', 'upper and lower case differ')),
        hidden(['dvdf'], 3, t('pencereyi tamamen sıfırlama tuzağı', 'trap: resetting the whole window')),
        hidden(['12#1$#4'], 4, t('rakam ve sembol', 'digits and symbols')),
        generated(() => {
            const chars = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i)).join('')
            return { args: ['!'.repeat(30_000) + chars.repeat(700)], expected: 94 }
        }, t('yaklaşık 96.000 karakter', 'about 96,000 characters')),
    ],
    hints: [
        t('Tekrarsız bir parçan var ve sağına yeni bir karakter geliyor. Karakter parçada zaten varsa parçanın başını nereye taşımalısın?', 'You have a part without repeats and a new character arrives on its right. If the character is already in the part, where should the start move?'),
        t('Sliding window ve her karakterin son index\'ini tutan bir hash map kullan.', 'Use a sliding window and a hash map that keeps the last index of each character.'),
        t('Sağ ucu bir bir ilerlet. Karakter daha önce pencerenin içinde görüldüyse sol ucu o index\'in bir sağına al. Son index\'i güncelle ve pencerenin uzunluğunu en iyiyle karşılaştır. Sol uç hiçbir zaman geri gitmemeli.', 'Move the right end one by one. If the character was seen inside the window, move the left end to one after that index. Update the last index and compare the window length with the best. The left end must never move backwards.'),
    ],
    solution: {
        approach: t(
            'Pencere her zaman tekrarsız tutulur. Yeni karakter pencerenin içinde zaten varsa sol uç doğrudan eski konumun bir sağına atlar. "Eski konum pencerenin içinde mi?" kontrolü önemlidir: `abba` örneğinde son a, pencerenin dışında kalmış ilk a ile karşılaştırılmamalıdır.',
            'The window is always kept free of repeats. If the new character is already inside, the left end jumps to one after its old position. Checking that the old position is inside the window matters: in `abba` the last a must not be compared with the first a, which already left the window.',
        ),
        bruteForce: t(
            'Her başlangıçtan ilk tekrara kadar ilerlemek O(n × alfabe boyu) sürer. Bütün parçaları üretip tek tek denetlemek ise O(n³)\'e kadar çıkar.',
            'Walking from every start to the first repeat takes O(n × alphabet size). Generating all parts and checking each one goes up to O(n³).',
        ),
        js: `
function lengthOfLongestSubstring(s) {
    const lastSeen = new Map() // {{0}}
    let start = 0
    let best = 0
    for (let end = 0; end < s.length; end++) {
        const seenAt = lastSeen.get(s[end])
        if (seenAt >= start) start = seenAt + 1 // {{1}}
        lastSeen.set(s[end], end)
        best = Math.max(best, end - start + 1)
    }
    return best
}`,
        python: `
def length_of_longest_substring(s):
    last_seen = {}  # {{0}}
    start = best = 0
    for end, char in enumerate(s):
        if last_seen.get(char, -1) >= start:  # {{1}}
            start = last_seen[char] + 1
        last_seen[char] = end
        best = max(best, end - start + 1)
    return best`,
        java: `
import java.util.HashMap;
import java.util.Map;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>(); // {{0}}
        int start = 0;
        int best = 0;
        for (int end = 0; end < s.length(); end++) {
            char c = s.charAt(end);
            if (lastSeen.getOrDefault(c, -1) >= start) start = lastSeen.get(c) + 1; // {{1}}
            lastSeen.put(c, end);
            best = Math.max(best, end - start + 1);
        }
        return best;
    }
}`,
        time: 'O(n)',
        space: 'O(k)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
