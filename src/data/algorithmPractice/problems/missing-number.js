import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('missingNumber', ['int[]'], 'int')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Missing Number sorusunu tarayıcıda çöz: 0 ile n arasındaki sayılardan hangisinin eksik olduğunu XOR ile bul ve testlerle dene.',
        'Solve Missing Number in your browser: use XOR to find which number between 0 and n is missing and check your code with real tests.',
    ),
    statement: t(
        'Bir message queue\'ya 0\'dan `n`\'e kadar numaralanmış `n + 1` mesaj gönderildi, ama `nums` içinde yalnızca `n` tanesi var. Mesajlar karışık sırada geldi ve hiçbiri tekrar etmiyor.\n\nKaybolan mesajın numarasını döndür. `n`, `nums` array\'inin uzunluğudur.',
        'A total of `n + 1` messages numbered from 0 to `n` were sent to a message queue, but only `n` of them are in `nums`. They arrived in random order and none is repeated.\n\nReturn the number of the lost message. `n` is the length of the array `nums`.',
    ),
    qaContext: t(
        '"1.000 mesaj gönderdim, 999 geldi" yarım bir bug raporudur. Hangisinin kaybolduğunu söylemek, onu log\'larda aramayı mümkün kılar. İlk ve son mesajın kaybolması ayrı birer sınır durumudur.',
        '"I sent 1,000 messages and 999 arrived" is half a bug report. Saying which one was lost makes it possible to look for it in the logs. Losing the first and losing the last message are separate boundary cases.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('Değerler 0 ile n arasında ve birbirinden farklı', 'Values are between 0 and n and all different'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('n hiçbir index\'e denk gelmez, onunla başla', 'n matches no index, so start with it'),
        t('Eşi olan her sayı kendini götürür', 'Every number with a partner cancels out'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[4, 0, 2, 1]], 3, t('ortadan bir numara eksik', 'a number in the middle is missing')),
        example([[2, 1, 3]], 0, t('ilk mesaj eksik', 'the first message is missing')),
        hidden([[0, 1, 2]], 3, t('son mesaj eksik', 'the last message is missing')),
        hidden([[0]], 1, t('tek mesaj: 1 eksik', 'single message: 1 is missing')),
        hidden([[1]], 0, t('tek mesaj: 0 eksik', 'single message: 0 is missing')),
        hidden([[5, 4, 3, 1, 0]], 2, t('azalan sırada', 'in decreasing order')),
        hidden([[10, 9, 8, 7, 6, 4, 3, 2, 1, 0]], 5, t('iki haneli değerler (metin gibi sıralama tuzağı)', 'two-digit values (trap: sorting as text)')),
        hidden([[0, 2]], 1, t('iki mesaj', 'two messages')),
        generated(() => ({
            args: [Array.from({ length: 100_001 }, (_, i) => (i * 7919) % 100_001).filter((value) => value !== 77_777)], expected: 77_777,
        }), t('100.000 mesaj, karışık sırada', '100,000 messages in random order')),
    ],
    hints: [
        t('Hiç eksik olmasaydı elinde hangi sayılar olurdu? İki grubu karşılaştırmanın ucuz bir yolu var mı?', 'Which numbers would you have if none were missing? Is there a cheap way to compare the two groups?'),
        t('Beklenen toplamdan gerçek toplamı çıkar ya da XOR kullan: bir sayının kendisiyle XOR\'u 0\'dır.', 'Subtract the actual sum from the expected sum, or use XOR: a number XOR itself is 0.'),
        t('Sonucu n ile başlat. Her index i için sonucu hem i hem nums[i] ile XOR\'la. Eşleşen sayılar birbirini götürür, geriye eksik olan kalır.', 'Start the result with n. For each index i XOR the result with both i and nums[i]. Matching numbers cancel out and the missing one remains.'),
    ],
    solution: {
        approach: t(
            '0\'dan n\'e kadar bütün sayılar ile array\'deki sayılar birlikte XOR\'lanır. Array\'de bulunan her sayı iki kez geçer ve yok olur; yalnızca eksik olan bir kez geçer. Toplam formülü n · (n + 1) / 2 de aynı sürede çalışır, ama büyük n için int sınırını aşabilir.',
            'All numbers from 0 to n are XORed together with the numbers in the array. Every number in the array appears twice and vanishes; only the missing one appears once. The sum formula n · (n + 1) / 2 is equally fast, but can exceed the int range for large n.',
        ),
        bruteForce: t(
            'Her sayıyı array\'de tek tek aramak O(n²) sürer: 100.000 mesajda milyarlarca karşılaştırma. Sıralamak O(n log n), set kullanmak O(n) zaman ama ek bellek ister.',
            'Looking up each number in the array takes O(n²): billions of comparisons for 100,000 messages. Sorting takes O(n log n), and a set takes O(n) time but extra memory.',
        ),
        js: `
function missingNumber(nums) {
    let result = nums.length // {{0}}
    for (let i = 0; i < nums.length; i++) result ^= i ^ nums[i] // {{1}}
    return result
}`,
        python: `
def missing_number(nums):
    result = len(nums)  # {{0}}
    for i, value in enumerate(nums):
        result ^= i ^ value  # {{1}}
    return result`,
        java: `
class Solution {
    public int missingNumber(int[] nums) {
        int result = nums.length; // {{0}}
        for (int i = 0; i < nums.length; i++) result ^= i ^ nums[i]; // {{1}}
        return result;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '6-complexity-see-why-a-test',
}
