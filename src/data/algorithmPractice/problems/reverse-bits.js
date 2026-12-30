import { example, functionEntry, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('reverseBits', ['long'], 'long')
const params = [{ name: 'n', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Reverse Bits sorusunu tarayıcıda çöz: 32 bitlik bir sayının bitlerini tersten diz, işaret biti tuzağını gerçek testlerle gör.',
        'Solve Reverse Bits in your browser: reverse the bits of a 32-bit number and let real tests show you the trap of the sign bit.',
    ),
    statement: t(
        'Bir cihaz, durum bilgisini 32 bitlik işaretsiz bir sayı olarak gönderiyor ama bitleri ters sırada yazıyor: ilk bit sonda, son bit başta.\n\n`n` sayısının **32 bitinin tamamını** ters çevirip sonucu işaretsiz bir sayı olarak döndür. Baştaki sıfırlar da sayılır: `1` ters çevrilince `2.147.483.648` olur.\n\nJava\'da işaretsiz 32 bitlik değer int\'e sığmadığı için parametre ve sonuç `long`\'dur.',
        'A device sends its status as an unsigned 32-bit number, but writes the bits in reverse order: the first bit comes last and the last one first.\n\nReverse **all 32 bits** of `n` and return the result as an unsigned number. Leading zeros count too: `1` reversed is `2,147,483,648`.\n\nIn Java an unsigned 32-bit value does not fit into an int, so the parameter and the result are `long`.',
    ),
    qaContext: t(
        'Sonucun beklenmedik biçimde negatif çıkması, işaretli ve işaretsiz sayıların karıştığını gösterir. Cihaz, dosya biçimi ya da ağ protokolü test ederken en yüksek biti 1 olan bir değer mutlaka test verisinde bulunmalı.',
        'An unexpected negative result shows that signed and unsigned numbers were mixed up. When you test a device, a file format or a network protocol, the data should always contain a value whose highest bit is 1.',
    ),
    constraints: [
        t('0 ≤ n ≤ 4.294.967.295 (işaretsiz 32 bit)', '0 ≤ n ≤ 4,294,967,295 (unsigned 32-bit)'),
    ],
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Sonuca yer aç, n\'nin son bitini ekle', 'Make room in the result and add the last bit of n'),
        t('JavaScript bit işlemleri işaretli sonuç verir; >>> 0 işaretsize çevirir', 'Bit operations in JavaScript give a signed result; >>> 0 makes it unsigned'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([1], 2_147_483_648, t('ilk bit sona gider', 'the first bit moves to the end'), t('00...01, 10...00 olur; sonuç negatif değildir', '00...01 becomes 10...00; the result is not negative')),
        example([6], 1_610_612_736, t('iki bit', 'two bits'), t('...0110, 0110... olur', '...0110 becomes 0110...')),
        hidden([0], 0, t('hiç 1 yok', 'no ones')),
        hidden([4_294_967_295], 4_294_967_295, t('bütün bitler 1', 'all bits are 1')),
        hidden([2_147_483_648], 1, t('yalnızca en yüksek bit', 'only the highest bit')),
        hidden([65_535], 4_294_901_760, t('alt yarı üst yarıya geçer', 'the lower half becomes the upper half')),
        hidden([2_863_311_530], 1_431_655_765, t('bir açık bir kapalı', 'on and off alternating')),
        hidden([2], 1_073_741_824, t('ikinci bit', 'the second bit')),
        hidden([2_147_483_649], 2_147_483_649, t('simetrik değer: iki uç da 1', 'symmetric value: both ends are 1')),
    ],
    hints: [
        t('Sayının son bitini okuyup sonucun sonuna eklersen ve bunu 32 kez yaparsan ne olur?', 'What happens if you read the last bit of the number, append it to the result and repeat this 32 times?'),
        t('Sonucu sola, n\'yi sağa kaydır. Döngü n 0 olunca değil, tam 32 turda bitmeli.', 'Shift the result to the left and n to the right. The loop must run exactly 32 times, not stop when n becomes 0.'),
        t('32 kez: sonuç = (sonuç << 1) | (n & 1), sonra n\'yi işaretsiz olarak bir sağa kaydır. JavaScript\'te en sonda >>> 0 uygula, yoksa en yüksek biti 1 olan sonuç negatif görünür.', '32 times: result = (result << 1) | (n & 1), then shift n one place to the right without sign. In JavaScript apply >>> 0 at the end, otherwise a result whose highest bit is 1 looks negative.'),
    ],
    solution: {
        approach: t(
            'Her turda n\'nin son biti sonuca eklenir; ilk okunan bit 31 kez daha sola kayarak en başa ulaşır. Tur sayısı sabit 32\'dir, çünkü baştaki sıfırlar da yer değiştirir. İşaretsiz sonuç için JavaScript\'te >>> 0, Java\'da long kullanılır.',
            'Each round appends the last bit of n to the result; the bit read first is shifted 31 more times and ends up at the front. The number of rounds is always 32, because leading zeros change places too. For an unsigned result JavaScript needs >>> 0 and Java uses long.',
        ),
        bruteForce: t(
            'Binary metne çevirip 32 karaktere tamamlamak, ters çevirmek ve yeniden sayıya dönüştürmek de doğrudur; 32 karaktere tamamlamayı unutmak en sık hatadır.',
            'Turning it into binary text, padding to 32 characters, reversing and parsing it again is correct too; forgetting the padding is the most common mistake.',
        ),
        js: `
function reverseBits(n) {
    let result = 0
    for (let i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1) // {{0}}
        n = n >>> 1
    }
    return result >>> 0 // {{1}}
}`,
        python: `
def reverse_bits(n):
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)  # {{0}}
        n >>= 1
    return result`,
        java: `
class Solution {
    public long reverseBits(long n) {
        long result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1); // {{0}}
            n >>= 1;
        }
        return result;
    }
}`,
        time: 'O(1)',
        space: 'O(1)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
