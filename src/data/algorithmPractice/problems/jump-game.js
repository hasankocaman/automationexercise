import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('canJump', ['int[]'], 'boolean')
const params = [{ name: 'nums', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Jump Game sorusunu tarayıcıda çöz: her konumdaki en uzun sıçramayla son elemana ulaşılabilir mi, tek geçişte bul ve dene.',
        'Solve Jump Game in your browser: decide in a single pass whether the last position can be reached with the allowed jumps and test it.',
    ),
    statement: t(
        'Bir kayıt sihirbazında kullanıcı bazı adımları atlayabiliyor. `nums[i]`, `i`. adımdan **en fazla** kaç adım ileri gidilebileceğini söylüyor. Daha azını seçmek serbest.\n\nİlk adımdan başlayıp son adıma ulaşmak mümkünse `true`, değilse `false` döndür.',
        'In a registration wizard the user can skip some steps. `nums[i]` tells how many steps forward you can go **at most** from step `i`. Going fewer steps is allowed.\n\nReturn `true` if the last step can be reached from the first one, otherwise `false`.',
    ),
    qaContext: t(
        'Çok adımlı formlarda kullanıcının sıkışıp kalabileceği bir adım ciddi bir hatadır. "Son adıma ulaşılabilir mi?" sorusunu her yolu gezmeden, en uzak ulaşılabilen noktayı izleyerek cevaplayabilirsin.',
        'In a multi-step form, a step where the user gets stuck is a serious bug. You can answer "can the last step be reached?" without walking every path by tracking the farthest reachable point.',
    ),
    constraints: [
        t('1 ≤ nums uzunluğu ≤ 100.000', '1 ≤ length of nums ≤ 100,000'),
        t('0 ≤ nums[i] ≤ 100.000', '0 ≤ nums[i] ≤ 100,000'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Şu ana kadar ulaşılabilen en uzak adım', 'The farthest step reachable so far'),
        t('Bu adıma hiç gelinemiyor', 'This step cannot be reached at all'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[2, 3, 0, 0, 1]], true, t('en uzun sıçrama her zaman doğru değil', 'the longest jump is not always right'), t('1 adım git, oradan 3 adım', 'Go 1 step, then 3 steps')),
        example([[3, 0, 1, 0, 2]], false, t('hiçbir yol dördüncü adımı aşamıyor', 'no path gets past the fourth step')),
        hidden([[0]], true, t('tek adım: zaten sondasın', 'single step: you are already at the end')),
        hidden([[1, 0]], true, t('sonda 0 olması sorun değil', 'a 0 at the end does not matter')),
        hidden([[0, 1]], false, t('başta takılma', 'stuck at the start')),
        hidden([[4, 0, 0, 0, 0]], true, t('tek sıçramayla tam sona', 'one jump exactly to the end')),
        hidden([[3, 0, 0, 0, 0]], false, t('bir adım eksik kalıyor', 'one step short')),
        hidden([[9, 0]], true, t('sıçrama array\'den uzun', 'the jump is longer than the array')),
        hidden([[1, 1, 0, 1]], false, t('ortadaki 0 aşılamıyor', 'the 0 in the middle cannot be passed')),
        generated(() => ({ args: [Array(100_000).fill(1)], expected: true }), t('100.000 adım, birer birer', '100,000 steps, one at a time')),
        generated(() => ({
            args: [Array.from({ length: 100_000 }, (_, i) => Math.max(0, 99_998 - i))], expected: false,
        }), t('100.000 adım: her sıçrama sondan bir önceki adımda bitiyor', '100,000 steps: every jump ends one step before the last')),
    ],
    hints: [
        t('Hangi yoldan geldiğin önemli mi, yoksa yalnızca ne kadar uzağa gidebildiğin mi?', 'Does it matter which path you took, or only how far you can get?'),
        t('Tek bir sayı tut: şu ana kadar ulaşılabilen en uzak index (greedy).', 'Keep a single number: the farthest index reachable so far (greedy).'),
        t('Soldan sağa ilerle. index en uzak noktayı geçtiyse false. Değilse en uzak noktayı max(en uzak, i + nums[i]) yap. Sona geldiysen true.', 'Go from left to right. If the index is beyond the farthest point return false. Otherwise set the farthest point to max(farthest, i + nums[i]). Return true at the end.'),
    ],
    solution: {
        approach: t(
            'Bir adıma ulaşılabiliyorsa ondan önceki her adıma da ulaşılabilir, çünkü daha kısa sıçramak serbesttir. Bu yüzden yalnızca en uzak noktayı tutmak yeterlidir. Tarama bu noktanın ötesine geçerse arada aşılamayan bir boşluk vardır.',
            'If a step can be reached, every step before it can be reached too, because shorter jumps are allowed. So it is enough to keep the farthest point. If the scan moves beyond it, there is a gap that cannot be crossed.',
        ),
        bruteForce: t(
            'Her adımdan bütün sıçramaları denemek, sonuçlar saklansa bile O(n²) sürer: 100.000 adımda milyarlarca deneme.',
            'Trying every jump from every step takes O(n²) even when results are stored: billions of attempts for 100,000 steps.',
        ),
        js: `
function canJump(nums) {
    let farthest = 0 // {{0}}
    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) return false // {{1}}
        farthest = Math.max(farthest, i + nums[i])
    }
    return true
}`,
        python: `
def can_jump(nums):
    farthest = 0  # {{0}}
    for i, jump in enumerate(nums):
        if i > farthest:  # {{1}}
            return False
        farthest = max(farthest, i + jump)
    return True`,
        java: `
class Solution {
    public boolean canJump(int[] nums) {
        int farthest = 0; // {{0}}
        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) return false; // {{1}}
            farthest = Math.max(farthest, i + nums[i]);
        }
        return true;
    }
}`,
        time: 'O(n)',
        space: 'O(1)',
    },
    relatedSection: '5-state-machine-make-ui-waits',
}
