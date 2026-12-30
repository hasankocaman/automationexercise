const manyStrings = () => Array.from({ length: 2000 }, (_, i) => `${i}#${'x'.repeat(i % 17)}:${i % 3 ? '' : '\n'}`)

/** @type {import('../schema.js').Problem} */
export default {
    kind: 'codec',
    summary: {
        tr: 'Encode and Decode Strings sorusunu tarayıcıda çöz: string listesini tek string\'e çevir, kayıpsız geri aç, ayraç tuzaklarını dene.',
        en: 'Solve Encode and Decode Strings in your browser: pack a list of strings into one, restore it without loss and test delimiter traps.',
    },
    statement: {
        tr: 'Test adımlarının mesajlarını tek satırlık bir log alanına yazman, sonra oradan aynen geri okuman gerekiyor.\n\nİki fonksiyon yaz: `encode` bir string listesini **tek bir string\'e** çevirir, `decode` o string\'den listeyi geri üretir. Ara biçim tamamen sana ait; testler yalnızca `decode(encode(strs))` sonucunun `strs` ile aynı olduğuna bakar.\n\nMesajların içinde her karakter bulunabilir: seçtiğin ayraç da dahil.',
        en: 'You need to write test step messages into a single log field and read them back exactly as they were.\n\nWrite two functions: `encode` turns a list of strings into **one string**, and `decode` rebuilds the list from it. The format in between is entirely up to you; the tests only check that `decode(encode(strs))` equals `strs`.\n\nMessages can contain any character, including the delimiter you choose.',
    },
    qaContext: {
        tr: 'CSV dosyasında virgül içeren bir isim, URL\'de & içeren bir parametre: ayraç verinin içinde geçince sessizce bozulan testlerin çoğu bu sorunun aynısıdır.',
        en: 'A name with a comma in a CSV file, a parameter with & in a URL: most tests that break silently because the delimiter appears in the data are this exact problem.',
    },
    constraints: [
        { tr: '0 ≤ strs uzunluğu ≤ 2.000', en: '0 ≤ length of strs ≤ 2,000' },
        { tr: 'String\'ler boş olabilir ve her karakteri içerebilir', en: 'Strings can be empty and can contain any character' },
        { tr: 'encode mutlaka string döndürmeli', en: 'encode must return a string' },
        { tr: 'JSON gibi hazır bir format testlerden geçer ama soru kendi biçimini tasarlamanı ister', en: 'A ready-made format such as JSON passes the tests, but the exercise is to design your own' },
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: ['encode', 'decode'],
        python: ['encode', 'decode'],
        java: {
            class: 'Solution',
            methods: {
                encode: { params: ['List<String>'], returns: 'String' },
                decode: { params: ['String'], returns: 'List<String>' },
            },
        },
    },
    params: [{ name: 'strs', type: 'json' }],
    compare: 'roundtrip',
    comments: [
        { tr: 'Her parçanın önüne uzunluğunu yaz: "5#login"', en: 'Prefix each part with its length: "5#login"' },
        { tr: 'Uzunluk ile metni ayıran ilk #', en: 'The first # separates the length from the text' },
        { tr: 'Metni uzunluğu kadar oku; içindeki # önemsiz', en: 'Read exactly that many characters; a # inside does not matter' },
    ],
    starter: {
        js: `
function encode(strs) {
    // {{todo}}
}

function decode(text) {
    // {{todo}}
}`,
        python: `
def encode(strs):
    # {{todo}}
    pass


def decode(text):
    # {{todo}}
    pass`,
        java: `
import java.util.*;

class Solution {
    public String encode(List<String> strs) {
        // {{todo}}
        return "";
    }

    public List<String> decode(String text) {
        // {{todo}}
        return new ArrayList<>();
    }
}`,
    },
    tests: [
        {
            args: [['login', 'ödeme', 'çıkış']], expected: ['login', 'ödeme', 'çıkış'], visible: true,
            label: { tr: 'Türkçe karakterli üç mesaj', en: 'three messages with non-ASCII letters' },
        },
        {
            args: [['a', '', 'b']], expected: ['a', '', 'b'], visible: true,
            label: { tr: 'ortada boş string', en: 'empty string in the middle' },
            note: { tr: 'Boş mesaj da bir mesajdır, kaybolmamalı', en: 'An empty message is still a message and must not disappear' },
        },
        { args: [[]], expected: [], visible: false, label: { tr: 'boş liste', en: 'empty list' } },
        { args: [['']], expected: [''], visible: false, label: { tr: 'tek boş string (boş listeyle karışmamalı)', en: 'a single empty string (must differ from an empty list)' } },
        { args: [['#', '5#abc', ':;', '|', ',']], expected: ['#', '5#abc', ':;', '|', ','], visible: false, label: { tr: 'mesajın içinde ayraç karakterleri', en: 'delimiter characters inside the messages' } },
        { args: [['12', '3', '']], expected: ['12', '3', ''], visible: false, label: { tr: 'yalnızca rakamdan oluşan mesajlar', en: 'messages made only of digits' } },
        { args: [['line1\nline2', '\t', '\\', '"']], expected: ['line1\nline2', '\t', '\\', '"'], visible: false, label: { tr: 'satır sonu, tab, ters eğik çizgi, tırnak', en: 'newline, tab, backslash, quote' } },
        { args: [['✅ passed', '🐞', '日本']], expected: ['✅ passed', '🐞', '日本'], visible: false, label: { tr: 'emoji ve farklı alfabeler', en: 'emoji and other alphabets' } },
        { make: () => ({ args: [manyStrings()], expected: manyStrings() }), visible: false, label: { tr: '2.000 mesaj', en: '2,000 messages' } },
    ],
    hints: [
        { tr: 'Hangi ayracı seçersen seç, o karakter mesajın içinde de geçebilir. Ayracı aramak yerine okuyana nerede duracağını söyleyebilir misin?', en: 'Whatever delimiter you pick, it can also appear inside a message. Instead of searching for it, can you tell the reader where to stop?' },
        { tr: 'Her mesajın önüne uzunluğunu yaz (length prefix). Uzunluk bilinince mesajın içinde ne olduğu önemini kaybeder.', en: 'Write the length in front of every message (length prefix). Once the length is known, the content of the message no longer matters.' },
        { tr: 'encode: her mesaj için uzunluk + # + mesaj. decode: bulunduğun yerden ilk #\'i bul, önündeki sayıyı oku, # sonrasında tam o kadar karakter al, konumu ilerlet, metin bitene kadar tekrarla.', en: 'encode: length + # + message for each one. decode: from the current position find the first #, read the number before it, take exactly that many characters after it, move the position, repeat until the text ends.' },
    ],
    solution: {
        approach: {
            tr: 'Her mesaj "uzunluk#mesaj" biçiminde yazılır. Çözerken önce uzunluk okunur, sonra tam o kadar karakter alınır. Mesajın içindeki # hiçbir zaman ayraç sanılmaz, çünkü oraya ayraç aramak için bakılmaz.',
            en: 'Every message is written as "length#message". When decoding, read the length first and then take exactly that many characters. A # inside a message is never mistaken for a delimiter because nobody searches there.',
        },
        bruteForce: {
            tr: 'Mesajları sabit bir ayraçla birleştirmek (join/split) en kısa yoldur ama ayraç mesajın içinde geçtiği anda ve boş listede yanlış sonuç verir.',
            en: 'Joining messages with a fixed delimiter (join/split) is the shortest way, but it fails as soon as the delimiter appears in a message, and for the empty list.',
        },
        js: `
function encode(strs) {
    // {{0}}
    return strs.map((s) => s.length + '#' + s).join('')
}

function decode(text) {
    const result = []
    let pos = 0
    while (pos < text.length) {
        const hash = text.indexOf('#', pos) // {{1}}
        const length = Number(text.slice(pos, hash))
        // {{2}}
        result.push(text.slice(hash + 1, hash + 1 + length))
        pos = hash + 1 + length
    }
    return result
}`,
        python: `
def encode(strs):
    # {{0}}
    return ''.join(f'{len(s)}#{s}' for s in strs)


def decode(text):
    result = []
    pos = 0
    while pos < len(text):
        hash_at = text.index('#', pos)  # {{1}}
        length = int(text[pos:hash_at])
        # {{2}}
        result.append(text[hash_at + 1:hash_at + 1 + length])
        pos = hash_at + 1 + length
    return result`,
        java: `
import java.util.ArrayList;
import java.util.List;

class Solution {
    public String encode(List<String> strs) {
        StringBuilder text = new StringBuilder();
        // {{0}}
        for (String s : strs) {
            text.append(s.length()).append('#').append(s);
        }
        return text.toString();
    }

    public List<String> decode(String text) {
        List<String> result = new ArrayList<>();
        int pos = 0;
        while (pos < text.length()) {
            int hash = text.indexOf('#', pos); // {{1}}
            int length = Integer.parseInt(text.substring(pos, hash));
            // {{2}}
            result.add(text.substring(hash + 1, hash + 1 + length));
            pos = hash + 1 + length;
        }
        return result;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '1-algorithmic-thinking-split-the-problem',
}
