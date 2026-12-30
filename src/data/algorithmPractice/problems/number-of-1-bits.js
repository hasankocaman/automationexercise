import { example, functionEntry, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('hammingWeight', ['int'], 'int')
const params = [{ name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Number of 1 Bits sorusunu tarayıcıda çöz: bir sayının binary yazımındaki 1\'leri bit işlemleriyle say ve gerçek testlerle dene.',
        'Solve Number of 1 Bits in your browser: count the ones in the binary form of a number with bit operations and check it with real tests.',
    ),
    statement: t(
        'Bir uygulama kullanıcı izinlerini tek bir sayıda saklıyor: her bit bir izindir, 1 "açık" demektir.\n\n`n` sayısının binary yazımında kaç tane 1 olduğunu, yani kaç iznin açık olduğunu döndür.',
        'An application stores user permissions in a single number: each bit is one permission and 1 means "on".\n\nReturn how many ones there are in the binary form of `n`, that is, how many permissions are on.',
    ),
    qaContext: t(
        'İzinler bit olarak saklandığında ekranda görünen tek sayı hiçbir şey anlatmaz. Beklenen değeri binary yazmak, hangi iznin yanlış açıldığını hemen gösterir: 13 yerine 1101.',
        'When permissions are stored as bits, the single number on the screen tells you nothing. Writing the expected value in binary shows immediately which permission is wrong: 1101 instead of 13.',
    ),
    constraints: [t('0 ≤ n ≤ 2.147.483.647', '0 ≤ n ≤ 2,147,483,647')],
    entry,
    params,
    compare: 'exact',
    comments: [
        t('En sağdaki 1\'i siler', 'Removes the rightmost 1'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([13], 3, t('üç izin açık', 'three permissions on'), t('13 = 1101', '13 = 1101')),
        example([64], 1, t('ikinin kuvveti', 'a power of two'), t('64 = 1000000', '64 = 1000000')),
        hidden([0], 0, t('hiç izin yok', 'no permission at all')),
        hidden([1], 1, t('yalnızca ilk bit', 'only the first bit')),
        hidden([255], 8, t('sekiz bitin hepsi 1', 'all eight bits are 1')),
        hidden([170], 4, t('bir açık bir kapalı', 'on and off alternating')),
        hidden([1_073_741_824], 1, t('yalnızca 31. bit', 'only bit 31')),
        hidden([2_147_483_646], 30, t('en sağdaki bit 0', 'the rightmost bit is 0')),
        hidden([2_147_483_647], 31, t('en büyük değer', 'largest value')),
    ],
    hints: [
        t('Sayının tek mi çift mi olduğu, en sağdaki bit hakkında ne söyler?', 'What does odd or even tell you about the rightmost bit?'),
        t('& 1 ile son bite bak, sayıyı bir sağa kaydır ve tekrarla. JavaScript\'te işaretsiz kaydırma için >>> kullan.', 'Read the last bit with & 1, shift the number one place to the right and repeat. In JavaScript use >>> for an unsigned shift.'),
        t('Daha az adım için: n & (n - 1) işlemi en sağdaki 1\'i siler. Sayı 0 olana kadar bu işlemi tekrarla ve kaç kez yaptığını say.', 'For fewer steps: n & (n - 1) removes the rightmost 1. Repeat it until the number is 0 and count how often you did it.'),
    ],
    solution: {
        approach: t(
            'n - 1, en sağdaki 1\'i 0 yapar ve ondan sonraki 0\'ları 1\'e çevirir; AND sonrası o bölgenin tamamı 0 olur. Döngü bu yüzden bit sayısı kadar değil, 1 sayısı kadar döner.',
            'n - 1 turns the rightmost 1 into 0 and the zeros after it into ones; after the AND that whole part is 0. The loop therefore runs once per 1, not once per bit.',
        ),
        bruteForce: t(
            'Sayıyı binary metne çevirip 1 karakterlerini saymak kısa ve doğrudur, ama gereksiz bir string oluşturur ve mülakatta genellikle bit işlemi beklenir.',
            'Turning the number into binary text and counting the characters is short and correct, but creates an extra string, and interviewers usually expect bit operations.',
        ),
        js: `
function hammingWeight(n) {
    let count = 0
    while (n !== 0) {
        n = n & (n - 1) // {{0}}
        count++
    }
    return count
}`,
        python: `
def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1  # {{0}}
        count += 1
    return count`,
        java: `
class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1); // {{0}}
            count++;
        }
        return count;
    }
}`,
        time: 'O(1)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
