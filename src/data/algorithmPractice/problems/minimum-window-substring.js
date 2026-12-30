import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('minWindow', ['String', 'String'], 'String')
const params = [{ name: 's', type: 'json' }, { name: 't', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Minimum Window Substring sorusunu tarayıcıda çöz: istenen bütün karakterleri içeren en kısa parçayı sliding window ile bul ve dene.',
        'Solve Minimum Window Substring in your browser: find the shortest part that covers all required characters and verify it with real tests.',
    ),
    statement: t(
        'Bir event log\'unda her event tek harfle gösteriliyor: `s`. Bir senaryonun doğrulanması için gereken event\'ler `t` içinde; bir harf `t`\'de iki kez geçiyorsa log parçasında da en az iki kez bulunmalı.\n\n`t`\'deki bütün karakterleri, adetleriyle birlikte içeren en kısa **kesintisiz** `s` parçasını döndür. Karakterlerin sırası önemli değildir, arada başka karakterler olabilir. Böyle bir parça yoksa boş string döndür. Testlerde en kısa parça her zaman tektir.',
        'In an event log each event is shown as a single letter: `s`. The events needed to verify a scenario are in `t`; if a letter appears twice in `t`, the log part must contain it at least twice.\n\nReturn the shortest **contiguous** part of `s` that contains all characters of `t` with their counts. The order does not matter and other characters may appear in between. Return an empty string if there is no such part. In the tests the shortest part is always unique.',
    ),
    qaContext: t(
        'Bir hatayı bildirirken log\'un tamamını değil, olayı kanıtlayan en kısa bölümü eklemek istersin. Bu soru tam olarak o bölümü bulur.',
        'When you report a bug you want to attach not the whole log but the shortest section that proves it. This problem finds exactly that section.',
    ),
    constraints: [
        t('1 ≤ s, t uzunluğu ≤ 100.000', '1 ≤ length of s, t ≤ 100,000'),
        t('Büyük ve küçük harf farklıdır', 'Upper and lower case letters are different'),
    ],
    targetComplexity: 'O(s + t)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('karakter -> hâlâ gereken adet (eksi değer: fazlası var)', 'character -> count still needed (negative: more than enough)'),
        t('Bu karakter gerçekten eksikti', 'This character was really missing'),
        t('Pencere tamam: soldan daraltmayı dene', 'The window is complete: try to shrink it from the left'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['XALOGBPLXG', 'GLP'], 'GBPL', t('sıra önemli değil', 'the order does not matter'), t('G, P ve L en kısa bu parçada bir arada', 'G, P and L are closest together in this part')),
        example(['ABCAAD', 'AA'], 'AA', t('aynı karakterden iki tane gerekiyor', 'two of the same character are required')),
        example(['LOGIN', 'LOGZ'], '', t('eksik karakter: parça yok', 'missing character: no such part')),
        hidden(['Q', 'Q'], 'Q', t('tek karakter', 'single character')),
        hidden(['Q', 'QQ'], '', t('t, s\'den uzun', 't is longer than s')),
        hidden(['ABC', 'CBA'], 'ABC', t('parça bütün string', 'the part is the whole string')),
        hidden(['aAbB', 'AB'], 'AbB', t('büyük ve küçük harf farklı', 'upper and lower case differ')),
        hidden(['XXAYYYYBXAB', 'AB'], 'AB', t('en kısa parça en sonda', 'the shortest part is at the end')),
        hidden(['BAXXAAB', 'ABA'], 'AAB', t('t içinde tekrar, sıra farklı', 'a repeat in t, in another order')),
        generated(() => {
            // B yalnızca bir kez var; en yakın C sağında, en yakın A da C'den sonra.
            const s = `${'A'.repeat(49_990)}XXXBXCA${'C'.repeat(50_000)}`
            return { args: [s, 'ABC'], expected: 'BXCA' }
        }, t('100.000 karakter', '100,000 characters')),
    ],
    hints: [
        t('Bir pencere bütün karakterleri içeriyorsa büyütmek işe yaramaz, yalnızca soldan daraltmak kazandırır. İçermiyorsa tersi.', 'If a window contains all characters, growing it is useless and only shrinking from the left helps. If it does not, the opposite is true.'),
        t('Sliding window ile her karakterden kaç tane daha gerektiğini tutan bir sayaç map\'i kullan. Toplam eksik sayısını ayrı bir değişkende tutarsan "tamam mı?" kontrolü tek adım olur.', 'Use a sliding window and a count map that stores how many of each character are still needed. Keeping the total number missing in a separate variable makes the "is it complete?" check a single step.'),
        t('Sağ ucu ilerlet ve sayacı azalt; değer önceden pozitifse eksik sayısını da azalt. Eksik 0 iken pencereyi kaydet, soldaki karakteri çıkar; sayacı pozitife dönerse eksik sayısını artır ve tekrar sağa geç.', 'Move the right end and decrease the count; if it was positive before, decrease the number missing too. While nothing is missing, record the window and remove the left character; if its count becomes positive, increase the number missing and continue to the right.'),
    ],
    solution: {
        approach: t(
            'Sağ uç, pencere tamamlanana kadar büyür; sol uç, tamam kaldığı sürece daralır. Her karakter pencereye bir kez girer ve bir kez çıkar, bu yüzden toplam iş doğrusaldır. Sayaçların eksiye düşebilmesi, fazladan gelen karakterlerin "gerekli" sanılmasını önler.',
            'The right end grows until the window is complete, and the left end shrinks it as long as it stays complete. Every character enters and leaves once, so the total work is linear. Letting the counts go negative prevents extra characters from being treated as required.',
        ),
        bruteForce: t(
            'Her başlangıç için tamamlanan ilk bitişi aramak O(s²) sürer; karakter adetlerini her parçada baştan saymak bunu daha da büyütür.',
            'Searching the first complete end for every start takes O(s²), and recounting the characters of each part makes it even worse.',
        ),
        js: `
function minWindow(s, t) {
    const need = new Map() // {{0}}
    for (const char of t) need.set(char, (need.get(char) || 0) + 1)
    let missing = t.length
    let start = 0
    let bestStart = 0
    let bestLength = Infinity
    for (let end = 0; end < s.length; end++) {
        const left = need.get(s[end]) || 0
        if (left > 0) missing-- // {{1}}
        need.set(s[end], left - 1)
        while (missing === 0) { // {{2}}
            if (end - start + 1 < bestLength) {
                bestStart = start
                bestLength = end - start + 1
            }
            need.set(s[start], need.get(s[start]) + 1)
            if (need.get(s[start]) > 0) missing++
            start++
        }
    }
    return bestLength === Infinity ? '' : s.slice(bestStart, bestStart + bestLength)
}`,
        python: `
from collections import Counter


def min_window(s, t):
    need = Counter(t)  # {{0}}
    missing = len(t)
    start = 0
    best = None
    for end, char in enumerate(s):
        if need[char] > 0:  # {{1}}
            missing -= 1
        need[char] -= 1
        while missing == 0:  # {{2}}
            if best is None or end - start < best[1] - best[0]:
                best = (start, end)
            need[s[start]] += 1
            if need[s[start]] > 0:
                missing += 1
            start += 1
    return s[best[0]:best[1] + 1] if best else ''`,
        java: `
import java.util.HashMap;
import java.util.Map;

class Solution {
    public String minWindow(String s, String t) {
        Map<Character, Integer> need = new HashMap<>(); // {{0}}
        for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
        int missing = t.length();
        int start = 0;
        int bestStart = 0;
        int bestLength = Integer.MAX_VALUE;
        for (int end = 0; end < s.length(); end++) {
            int left = need.getOrDefault(s.charAt(end), 0);
            if (left > 0) missing--; // {{1}}
            need.put(s.charAt(end), left - 1);
            while (missing == 0) { // {{2}}
                if (end - start + 1 < bestLength) {
                    bestStart = start;
                    bestLength = end - start + 1;
                }
                int back = need.get(s.charAt(start)) + 1;
                need.put(s.charAt(start), back);
                if (back > 0) missing++;
                start++;
            }
        }
        return bestLength == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLength);
    }
}`,
        time: 'O(s + t)',
        space: 'O(k)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
