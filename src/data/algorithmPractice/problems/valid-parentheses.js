import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('isValid', ['String'], 'boolean')
const params = [{ name: 's', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Valid Parentheses sorusunu tarayıcıda çöz: parantezlerin doğru sırada kapandığını stack ile denetle ve gerçek testlerle dene.',
        'Solve Valid Parentheses in your browser: use a stack to check that brackets close in the right order and run real tests.',
    ),
    statement: t(
        'Bir JSON editörünün parantez denetimini yazıyorsun. `s` yalnızca `(`, `)`, `[`, `]`, `{` ve `}` karakterlerinden oluşuyor.\n\nBütün parantezler doğru kapanıyorsa `true`, aksi hâlde `false` döndür. Doğru kapanma şu demektir:\n\n- Her açılan parantez aynı türden bir parantezle kapanır\n- En son açılan ilk kapanır\n- Karşılığı olmayan kapanış yoktur',
        'You are writing the bracket check of a JSON editor. `s` consists only of the characters `(`, `)`, `[`, `]`, `{` and `}`.\n\nReturn `true` if all brackets close correctly and `false` otherwise. Closing correctly means:\n\n- Every opened bracket is closed by one of the same type\n- The last one opened is the first one closed\n- There is no closing bracket without a partner',
    ),
    qaContext: t(
        'JSON, HTML ve XPath ayrıştırıcıları aynı mantıkla çalışır. İç içe geçen test kurulumlarında da kural budur: en son açılan kaynak (browser, bağlantı, transaction) ilk kapatılır.',
        'Parsers for JSON, HTML and XPath work this way. Nested test setups follow the same rule: the resource opened last (browser, connection, transaction) is closed first.',
    ),
    constraints: [
        t('1 ≤ s uzunluğu ≤ 100.000', '1 ≤ length of s ≤ 100,000'),
        t('Yalnızca altı parantez karakteri', 'Only the six bracket characters'),
    ],
    targetComplexity: 'O(n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Beklenen kapanışı sakla', 'Remember the closing bracket we expect'),
        t('En son açılanla eşleşmeli', 'It must match the one opened last'),
        t('Kapanmamış parantez kaldı mı?', 'Is any bracket still open?'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example(['{[()]}'], true, t('iç içe', 'nested')),
        example(['([)]'], false, t('kapanış sırası yanlış', 'wrong closing order'), t('[ açıkken ) gelmemeli', 'A ) must not come while [ is open')),
        example(['(('], false, t('kapanmayan parantez', 'brackets left open')),
        hidden(['()[]{}'], true, t('yan yana', 'side by side')),
        hidden([']'], false, t('tek kapanış: stack boş', 'a single closing bracket: the stack is empty')),
        hidden(['['], false, t('tek açılış', 'a single opening bracket')),
        hidden(['(]'], false, t('tür uyuşmuyor', 'types do not match')),
        hidden(['())('], false, t('adetler eşit ama sıra yanlış', 'equal counts but the wrong order')),
        hidden(['{}}'], false, t('sonda fazladan kapanış', 'an extra closing bracket at the end')),
        generated(() => ({ args: ['([{'.repeat(16_000) + '}])'.repeat(16_000)], expected: true }), t('48.000 seviye iç içe', '48,000 levels deep')),
        generated(() => ({ args: [`${'()'.repeat(49_999)}(]`], expected: false }), t('100.000 karakter, hata en sonda', '100,000 characters, the error is at the very end')),
    ],
    hints: [
        t('Bir kapanış geldiğinde yalnızca tek bir açılış önemlidir. Hangisi?', 'When a closing bracket arrives, only one opening bracket matters. Which one?'),
        t('Son giren ilk çıkar düzeni stack\'tir. JS ve Python\'da array/list, Java\'da Deque kullanabilirsin.', 'Last in, first out is a stack. Use an array or list in JS and Python, and a Deque in Java.'),
        t('Açılış gelirse stack\'e koy. Kapanış gelirse stack boşsa ya da tepedeki eşi değilse false. Sonunda stack boş olmalı.', 'Push opening brackets. For a closing one, return false if the stack is empty or its top is not the partner. At the end the stack must be empty.'),
    ],
    solution: {
        approach: t(
            'Her açılış için beklenen kapanış stack\'e konur. Kapanış geldiğinde tepedekiyle aynı olmalıdır; boş stack de uyuşmazlık demektir. Sonda stack\'in boş olması, açık parantez kalmadığını gösterir.',
            'For every opening bracket the expected closing one is pushed. A closing bracket must equal the top of the stack; an empty stack also means a mismatch. An empty stack at the end shows that nothing was left open.',
        ),
        bruteForce: t(
            '"()", "[]" ve "{}" çiftlerini string\'den tekrar tekrar silmek de sonuca ulaşır ama derin iç içe yapılarda O(n²) sürer. Yalnızca adetleri saymak ise yanlıştır: ([)] adetçe dengelidir.',
            'Repeatedly removing the pairs "()", "[]" and "{}" also works, but takes O(n²) for deep nesting. Counting only is wrong: ([)] is balanced by count.',
        ),
        js: `
function isValid(s) {
    const closing = { '(': ')', '[': ']', '{': '}' }
    const stack = []
    for (const char of s) {
        if (closing[char]) stack.push(closing[char]) // {{0}}
        else if (stack.pop() !== char) return false // {{1}}
    }
    return stack.length === 0 // {{2}}
}`,
        python: `
def is_valid(s):
    closing = {'(': ')', '[': ']', '{': '}'}
    stack = []
    for char in s:
        if char in closing:
            stack.append(closing[char])  # {{0}}
        elif not stack or stack.pop() != char:  # {{1}}
            return False
    return not stack  # {{2}}`,
        java: `
import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            // {{0}}
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false; // {{1}}
        }
        return stack.isEmpty(); // {{2}}
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '5-state-machine-make-ui-waits',
}
