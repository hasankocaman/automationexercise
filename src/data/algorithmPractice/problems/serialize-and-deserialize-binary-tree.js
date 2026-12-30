import { example, generated, hidden, randomInts, t } from '../schema.js'

const same = (make, tree, ...rest) => make([tree], tree, ...rest)

/** @type {import('../schema.js').Problem} */
export default {
    kind: 'codec',
    summary: t(
        'Serialize and Deserialize Binary Tree sorusunu tarayıcıda çöz: ağacı metne çevir, metinden aynı ağacı geri kur ve testlerle dene.',
        'Solve Serialize and Deserialize Binary Tree in your browser: turn a tree into text, rebuild the same tree and verify it with real tests.',
    ),
    statement: t(
        'Bir test aracının ekran ağacını dosyaya kaydedip sonraki çalıştırmada aynen geri yüklemesi gerekiyor.\n\nİki fonksiyon yaz:\n\n- `serialize(root)` ağacı tek bir string\'e çevirir\n- `deserialize(text)` bu string\'den aynı ağacı yeniden kurar\n\nString\'in biçimini sen seçersin. Testler yalnızca `deserialize(serialize(root))` sonucunun başlangıçtaki ağaçla aynı yapıda ve aynı değerlerde olduğuna bakar.',
        'A test tool has to save the tree of a screen to a file and load exactly the same tree in the next run.\n\nWrite two functions:\n\n- `serialize(root)` turns the tree into a single string\n- `deserialize(text)` rebuilds the same tree from that string\n\nYou choose the format of the string. The tests only check that `deserialize(serialize(root))` has the same structure and values as the original tree.',
    ),
    qaContext: t(
        'Round-trip testi, ara biçime hiç bakmadan kaydetme ve yükleme çiftini doğrular: yazdığını okuyunca aynısını almalısın. Ayarları dışa ve içe aktaran her özellikte bu tek test birçok hatayı yakalar.',
        'A round-trip test verifies a save and load pair without looking at the format in between: reading back what you wrote must give the same thing. For any feature that exports and imports settings, this single test catches many bugs.',
    ),
    constraints: [
        t('0 ≤ node sayısı ≤ 10.000', '0 ≤ number of nodes ≤ 10,000'),
        t('Değerler negatif ve çok haneli olabilir, tekrar edebilir', 'Values can be negative, have many digits and repeat'),
        t('Ağacın derinliği en fazla 500', 'The depth of the tree is at most 500'),
    ],
    targetComplexity: 'O(n)',
    entry: {
        js: ['serialize', 'deserialize'],
        python: ['serialize', 'deserialize'],
        java: {
            class: 'Codec',
            methods: {
                serialize: { params: ['TreeNode'], returns: 'String' },
                deserialize: { params: ['String'], returns: 'TreeNode' },
            },
        },
    },
    params: [{ name: 'root', type: 'tree' }],
    compare: 'roundtrip',
    comments: [
        t('Boş dalı da yaz: yapı ancak böyle korunur', 'Write empty branches too: only then is the structure kept'),
        t('Parçalar yazıldıkları sırayla tüketilir', 'The parts are consumed in the order they were written'),
    ],
    starter: {
        js: `
// TreeNode: val, left, right
function serialize(root) {
    // {{todo}}
}

function deserialize(text) {
    // {{todo}}
}`,
        python: `
# TreeNode: val, left, right
def serialize(root):
    # {{todo}}
    pass


def deserialize(text):
    # {{todo}}
    pass`,
        java: `
import java.util.*;

// TreeNode: val, left, right
class Codec {
    public String serialize(TreeNode root) {
        // {{todo}}
        return "";
    }

    public TreeNode deserialize(String text) {
        // {{todo}}
        return null;
    }
}`,
    },
    tests: [
        same(example, [4, 2, 9, null, 3], t('eksik çocuklu ağaç', 'a tree with a missing child'), t('3, 2\'nin sağ çocuğudur ve sağda kalmalıdır', '3 is the right child of 2 and must stay on the right')),
        same(example, [-15, 120, -7], t('negatif ve çok haneli değerler', 'negative values and values with many digits')),
        same(hidden, [], t('boş ağaç', 'empty tree')),
        same(hidden, [0], t('tek node, değeri 0', 'single node with value 0')),
        same(hidden, [1, 2, null, 3, null, 4], t('yalnızca sola giden ağaç', 'a tree that only goes left')),
        same(hidden, [1, null, 2, null, 3], t('yalnızca sağa giden ağaç', 'a tree that only goes right')),
        same(hidden, [7, 7, 7, null, 7, 7], t('tekrar eden değerler: sıralama bilgisi yetmez', 'repeated values: traversal orders alone are not enough')),
        same(hidden, [1, 23, 12, 3], t('ayraçsız yazılınca karışan değerler (1, 23 ve 12, 3)', 'values that get mixed up without a separator (1, 23 and 12, 3)')),
        same(hidden, [2147483647, -2147483648], t('en büyük ve en küçük 32-bit değerler', 'largest and smallest 32-bit values')),
        generated(() => {
            const tree = randomInts(35, 10_000, -1_000_000, 1_000_000)
            return { args: [tree], expected: tree }
        }, t('10.000 node', '10,000 nodes')),
    ],
    hints: [
        t('Yalnızca değerleri yazarsan hangi çocuğun nerede olduğunu kaybedersin. Eksik olan bilgi nedir?', 'If you only write the values you lose the position of each child. Which information is missing?'),
        t('Preorder gezinti (node, sol, sağ) kullan, boş dallar için ayrı bir işaret ve değerler arasına bir ayraç koy.', 'Use preorder traversal (node, left, right), write a marker for empty branches and put a separator between values.'),
        t('serialize: node yoksa "#", varsa değer + sol + sağ, aralarında virgül. deserialize: parçaları sırayla oku; "#" ise boş dal döndür, değilse node oluştur, önce solunu sonra sağını aynı fonksiyonla kur.', 'serialize: "#" for a missing node, otherwise value + left + right, joined by commas. deserialize: read the parts in order; return an empty branch for "#", otherwise create a node and build first its left and then its right with the same function.'),
    ],
    solution: {
        approach: t(
            'Preorder yazımda boş dallar da işaretlendiği için metin tek bir ağaca karşılık gelir. Okurken aynı sıra izlenir: her parça ya boş dal ya da hemen ardından solu ve sağı gelen bir node\'dur. İndeksi ilerletmek yerine listeden baştan silmek, uzun metinde gizli bir O(n²) yaratır.',
            'Because the preorder text also marks empty branches, it describes exactly one tree. Reading follows the same order: each part is either an empty branch or a node followed by its left and right. Removing parts from the front of a list instead of advancing an index hides an O(n²) cost.',
        ),
        bruteForce: t(
            'Preorder ve inorder sıralarını birlikte saklamak yalnızca değerler benzersizse işe yarar; tekrar eden değerlerde ağaç geri kurulamaz.',
            'Storing the preorder and inorder sequences together only works when all values are unique; with repeated values the tree cannot be rebuilt.',
        ),
        js: `
function serialize(root) {
    const parts = []
    const write = (node) => {
        if (!node) {
            parts.push('#') // {{0}}
            return
        }
        parts.push(node.val)
        write(node.left)
        write(node.right)
    }
    write(root)
    return parts.join(',')
}

function deserialize(text) {
    const parts = text.split(',')
    let i = 0
    const read = () => { // {{1}}
        const part = parts[i++]
        if (part === '#') return null
        const node = new TreeNode(Number(part))
        node.left = read()
        node.right = read()
        return node
    }
    return read()
}`,
        python: `
def serialize(root):
    parts = []

    def write(node):
        if node is None:
            parts.append('#')  # {{0}}
            return
        parts.append(str(node.val))
        write(node.left)
        write(node.right)

    write(root)
    return ','.join(parts)


def deserialize(text):
    parts = iter(text.split(','))

    def read():  # {{1}}
        part = next(parts)
        if part == '#':
            return None
        node = TreeNode(int(part))
        node.left = read()
        node.right = read()
        return node

    return read()`,
        java: `
class Codec {
    private String[] parts;
    private int next;

    public String serialize(TreeNode root) {
        StringBuilder out = new StringBuilder();
        write(root, out);
        return out.toString();
    }

    private void write(TreeNode node, StringBuilder out) {
        if (node == null) {
            out.append("#,"); // {{0}}
            return;
        }
        out.append(node.val).append(',');
        write(node.left, out);
        write(node.right, out);
    }

    public TreeNode deserialize(String text) {
        parts = text.split(",");
        next = 0;
        return read();
    }

    private TreeNode read() { // {{1}}
        String part = parts[next++];
        if (part.equals("#")) return null;
        TreeNode node = new TreeNode(Integer.parseInt(part));
        node.left = read();
        node.right = read();
        return node;
    }
}`,
        time: 'O(n)',
        space: 'O(n)',
    },
    relatedSection: '4-graph-traversal-cover-user-flows',
}
