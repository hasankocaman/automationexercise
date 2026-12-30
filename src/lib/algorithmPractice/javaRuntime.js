// Kullanıcının Java kodunu tarayıcıda derler (TeaVM + OpenJDK javac, WebAssembly)
// ve çalıştırır. Worker ile Node'daki denetim aynı kodu kullanır.
//
// Kullanıcının sınıfı kendi dosyasında kalır (satır numarası kaymaz); çağrıyı,
// JSON'dan üretilen tipli argümanlarla RUNNER sınıfı yapar.
import { createLogSink } from './jsRuntime.js'

const RUNNER = 'LearnQaRunner'
const HELPERS = {
    'ListNode.java': `public class ListNode {
    public int val; public ListNode next;
    public ListNode() {}
    public ListNode(int val) { this.val = val; }
    public ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}`,
    'TreeNode.java': `public class TreeNode {
    public int val; public TreeNode left; public TreeNode right;
    public TreeNode() {}
    public TreeNode(int val) { this.val = val; }
    public TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
}`,
}

// Yalnızca graph sorularında eklenir: `Node` adı kullanıcının kendi sınıfıyla çakışabilir.
const GRAPH_NODE = `import java.util.*;
public class Node {
    public int val; public List<Node> neighbors;
    public Node() { this(0); }
    public Node(int val) { this(val, new ArrayList<>()); }
    public Node(int val, List<Node> neighbors) { this.val = val; this.neighbors = neighbors; }
}`
const GRAPH_LIBRARY = String.raw`
    static Node toGraph(Object v) {
        List<Node> nodes = new ArrayList<>();
        for (int i = 0; i < items(v).size(); i++) nodes.add(new Node(i + 1));
        int i = 0; for (Object row : items(v)) { for (int n : toInts(row)) nodes.get(i).neighbors.add(nodes.get(n - 1)); i++; }
        return nodes.isEmpty() ? null : nodes.get(0);
    }
    static List<Node> graphNodes(Node start) {
        Map<Node, Boolean> seen = new IdentityHashMap<>(); List<Node> nodes = new ArrayList<>();
        if (start != null) { nodes.add(start); seen.put(start, true); }
        for (int q = 0; q < nodes.size(); q++) for (Node n : nodes.get(q).neighbors) if (seen.put(n, true) == null) nodes.add(n);
        return nodes;
    }
    static void writeClone(StringBuilder out, Node clone, Node original) {
        List<Node> nodes = graphNodes(clone); Map<Node, Boolean> originals = new IdentityHashMap<>();
        for (Node n : graphNodes(original)) originals.put(n, true);
        for (Node n : nodes) if (originals.containsKey(n)) throw new Fail("graph-shared", "");
        nodes.sort((a, b) -> Integer.compare(a.val, b.val)); List<List<Integer>> rows = new ArrayList<>();
        for (Node n : nodes) { List<Integer> row = new ArrayList<>(); for (Node m : n.neighbors) row.add(m.val); rows.add(row); }
        write(out, rows);
    }
`
const usesGraph = (spec) => spec.params.some((param) => param.type === 'graph')

// Java tipi -> düz JSON değerini (Object v) o tipe çeviren ifade.
const READ = {
    int: 'toInt(v)',
    long: '((Double) v).longValue()',
    double: '((Double) v).doubleValue()',
    boolean: '((Boolean) v).booleanValue()',
    String: '(String) v',
    'int[]': 'toInts(v)',
    'int[][]': 'toGrid(v)',
    'char[][]': 'toChars(v)',
    'String[]': 'toStrings(v).toArray(new String[0])',
    'List<String>': 'toStrings(v)',
    'List<Integer>': 'toIntList(v)',
    ListNode: 'toList(v)',
    'ListNode[]': 'toLists(v)',
    TreeNode: 'toTree(v)',
    Node: 'toGraph(v)',
}
export const JAVA_TYPES = Object.keys(READ)
const read = (type, source) => READ[type].replaceAll(/\bv\b/g, source)

const RUNNER_LIBRARY = String.raw`
    static class Fail extends RuntimeException {
        final String code; final String detail;
        Fail(String code, String detail) { super(code); this.code = code; this.detail = detail; }
    }

    // ── JSON okuma ──
    static String src; static int at;
    static Object parse(String text) { src = text; at = 0; return value(); }
    static Object value() {
        char c = src.charAt(at);
        if (c == '[') {
            at++; List<Object> out = new ArrayList<>();
            while (src.charAt(at) != ']') { out.add(value()); if (src.charAt(at) == ',') at++; }
            at++; return out;
        }
        if (c == '{') {
            at++; Map<String, Object> out = new HashMap<>();
            while (src.charAt(at) != '}') { String k = string(); at++; out.put(k, value()); if (src.charAt(at) == ',') at++; }
            at++; return out;
        }
        if (c == '"') return string();
        if (c == 't') { at += 4; return Boolean.TRUE; }
        if (c == 'f') { at += 5; return Boolean.FALSE; }
        if (c == 'n') { at += 4; return null; }
        int start = at; boolean plain = true;
        while (at < src.length() && "+-.eE0123456789".indexOf(src.charAt(at)) >= 0) {
            char d = src.charAt(at++); if (d == '.' || d == 'e' || d == 'E') plain = false;
        }
        if (plain && at - start < 16) {
            long n = 0; int i = start; boolean negative = src.charAt(i) == '-'; if (negative) i++;
            for (; i < at; i++) n = n * 10 + (src.charAt(i) - '0');
            return (double) (negative ? -n : n);
        }
        return Double.parseDouble(src.substring(start, at));
    }
    static String string() {
        StringBuilder out = new StringBuilder(); at++;
        while (src.charAt(at) != '"') {
            char c = src.charAt(at++);
            if (c != '\\') { out.append(c); continue; }
            c = src.charAt(at++);
            switch (c) {
                case 'n': out.append('\n'); break;
                case 't': out.append('\t'); break;
                case 'r': out.append('\r'); break;
                case 'b': out.append('\b'); break;
                case 'f': out.append('\f'); break;
                case 'u': out.append((char) Integer.parseInt(src.substring(at, at + 4), 16)); at += 4; break;
                default: out.append(c);
            }
        }
        at++; return out.toString();
    }

    // ── Düz değer -> Java tipi ──
    static List<?> items(Object v) { return (List<?>) v; }
    static int toInt(Object v) { return ((Double) v).intValue(); }
    static int[] toInts(Object v) { int[] out = new int[items(v).size()]; int i = 0; for (Object x : items(v)) out[i++] = toInt(x); return out; }
    static int[][] toGrid(Object v) { int[][] out = new int[items(v).size()][]; int i = 0; for (Object x : items(v)) out[i++] = toInts(x); return out; }
    static char[][] toChars(Object v) {
        char[][] out = new char[items(v).size()][]; int i = 0;
        for (Object row : items(v)) { char[] r = new char[items(row).size()]; int j = 0; for (Object x : items(row)) r[j++] = ((String) x).charAt(0); out[i++] = r; }
        return out;
    }
    static List<String> toStrings(Object v) { List<String> out = new ArrayList<>(); for (Object x : items(v)) out.add((String) x); return out; }
    static List<Integer> toIntList(Object v) { List<Integer> out = new ArrayList<>(); for (Object x : items(v)) out.add(toInt(x)); return out; }
    static ListNode toList(Object v) {
        int pos = -1; Object values = v;
        if (v instanceof Map) { values = ((Map<?, ?>) v).get("values"); pos = toInt(((Map<?, ?>) v).get("pos")); }
        ListNode head = null, tail = null, target = null; int i = 0;
        for (Object x : items(values)) {
            ListNode n = new ListNode(toInt(x));
            if (head == null) head = n; else tail.next = n;
            tail = n; if (i++ == pos) target = n;
        }
        if (tail != null) tail.next = target;
        return head;
    }
    static ListNode[] toLists(Object v) { ListNode[] out = new ListNode[items(v).size()]; int i = 0; for (Object x : items(v)) out[i++] = toList(x); return out; }
    static TreeNode toTree(Object v) {
        List<?> a = items(v); if (a.isEmpty() || a.get(0) == null) return null;
        TreeNode root = new TreeNode(toInt(a.get(0))); List<TreeNode> queue = new ArrayList<>(); queue.add(root);
        for (int q = 0, i = 1; q < queue.size() && i < a.size(); q++) {
            TreeNode n = queue.get(q);
            if (a.get(i) != null) { n.left = new TreeNode(toInt(a.get(i))); queue.add(n.left); }
            i++;
            if (i < a.size() && a.get(i) != null) { n.right = new TreeNode(toInt(a.get(i))); queue.add(n.right); }
            i++;
        }
        return root;
    }

    static TreeNode findNode(TreeNode root, int val) {
        List<TreeNode> stack = new ArrayList<>(); stack.add(root);
        while (!stack.isEmpty()) {
            TreeNode n = stack.remove(stack.size() - 1);
            if (n == null) continue;
            if (n.val == val) return n;
            stack.add(n.left); stack.add(n.right);
        }
        return null;
    }

    // ── Java değeri -> JSON ──
    static void text(StringBuilder out, String s) {
        out.append('"');
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '"' || c == '\\') out.append('\\').append(c);
            else if (c < 32 || c > 126) { String h = Integer.toHexString(c); out.append("\\u"); for (int k = h.length(); k < 4; k++) out.append('0'); out.append(h); }
            else out.append(c);
        }
        out.append('"');
    }
    static void repr(StringBuilder out, String s) { out.append("{\"$repr\":"); text(out, s); out.append('}'); }
    static void write(StringBuilder out, Object v) {
        if (out.length() > 20000000) throw new Fail("output-too-large", "");
        if (v == null) out.append("null");
        else if (v instanceof String) text(out, (String) v);
        else if (v instanceof Character) text(out, String.valueOf(((Character) v).charValue()));
        else if (v instanceof Double || v instanceof Float) {
            double d = ((Number) v).doubleValue();
            if (Double.isNaN(d) || Double.isInfinite(d)) repr(out, String.valueOf(d)); else out.append(d);
        }
        else if (v instanceof Number || v instanceof Boolean) out.append(v.toString());
        else if (v instanceof int[]) { out.append('['); int i = 0; for (int x : (int[]) v) { if (i++ > 0) out.append(','); out.append(x); } out.append(']'); }
        else if (v instanceof char[]) { out.append('['); int i = 0; for (char x : (char[]) v) { if (i++ > 0) out.append(','); write(out, x); } out.append(']'); }
        else if (v instanceof Object[]) { out.append('['); int i = 0; for (Object x : (Object[]) v) { if (i++ > 0) out.append(','); write(out, x); } out.append(']'); }
        else if (v instanceof Collection) { out.append('['); int i = 0; for (Object x : (Collection<?>) v) { if (i++ > 0) out.append(','); write(out, x); } out.append(']'); }
        else if (v instanceof ListNode) writeList(out, (ListNode) v);
        else if (v instanceof TreeNode) writeTree(out, (TreeNode) v);
        else repr(out, v.getClass().getName());
    }
    static void writeList(StringBuilder out, ListNode n) {
        Map<ListNode, Boolean> seen = new IdentityHashMap<>(); out.append('[');
        for (int i = 0; n != null; n = n.next, i++) {
            if (seen.put(n, true) != null) throw new Fail("list-cycle", "");
            if (i > 0) out.append(','); out.append(n.val);
        }
        out.append(']');
    }
    static void writeTree(StringBuilder out, TreeNode root) {
        Map<TreeNode, Boolean> seen = new IdentityHashMap<>(); List<TreeNode> queue = new ArrayList<>(); List<String> vals = new ArrayList<>();
        queue.add(root);
        for (int q = 0; q < queue.size(); q++) {
            TreeNode n = queue.get(q);
            if (n == null) { vals.add("null"); continue; }
            if (seen.put(n, true) != null) throw new Fail("tree-cycle", "");
            vals.add(String.valueOf(n.val)); queue.add(n.left); queue.add(n.right);
        }
        int size = vals.size(); while (size > 0 && vals.get(size - 1).equals("null")) size--;
        out.append('['); for (int i = 0; i < size; i++) { if (i > 0) out.append(','); out.append(vals.get(i)); } out.append(']');
    }
`

function callSource(spec) {
    const { class: className, methods } = spec.entry
    const names = Object.keys(methods)

    if (spec.kind === 'class') {
        const init = (spec.entry.init || []).map((type, i) => read(type, `items(params.get(0)).get(${i})`))
        const branches = names.map((name) => {
            const { params, returns } = methods[name]
            const call = `target.${name}(${params.map((type, i) => read(type, `p.get(${i})`)).join(', ')})`
            return `if (op.equals("${name}")) { ${returns === 'void' ? `${call}; out.append("null");` : `write(out, ${call});`} continue; }`
        })
        return `List<?> ops = items(args.get(0)); List<?> params = items(args.get(1));
            ${className} target = new ${className}(${init.join(', ')});
            out.append("[null");
            for (int i = 1; i < ops.size(); i++) {
                String op = (String) ops.get(i); List<?> p = items(params.get(i)); out.append(',');
                ${branches.join('\n                ')}
            }
            out.append(']');`
    }

    if (spec.kind === 'codec') {
        const [encode, decode] = names
        return `${className} target = new ${className}();
            String text = target.${encode}(${read(methods[encode].params[0], 'args.get(0)')});
            if (text == null) throw new Fail("encode-not-string", "${encode}");
            ${methods[decode].returns} result = new ${className}().${decode}(text);
            ${writeSource(methods[decode].returns, 'result')}`
    }

    const [name] = names
    const { params, returns } = methods[name]
    const value = (type, i) => (spec.params[i].type === 'tree-node'
        ? `findNode(a0, toInt(args.get(${i})))` : read(type, `args.get(${i})`))
    const locals = params.map((type, i) => `${type} a${i} = ${value(type, i)};`).join(' ')
    const call = `new ${className}().${name}(${params.map((_, i) => `a${i}`).join(', ')})`
    if (spec.output === 'arg0') return `${locals} ${call}; ${writeSource(params[0], 'a0')}`
    const write = spec.returns === 'graph' ? 'writeClone(out, result, a0);'
        : spec.returns === 'tree-node' ? 'write(out, result == null ? null : result.val);' : writeSource(returns, 'result')
    return `${locals} ${returns} result = ${call}; ${write}`
}

// null liste/ağaç boş sayılır; tipi ancak burada biliyoruz.
const writeSource = (type, name) => (type === 'ListNode' ? `writeList(out, ${name});`
    : type === 'TreeNode' ? `writeTree(out, ${name});` : `write(out, ${name});`)

const runnerSource = (spec) => `import java.util.*;
public class ${RUNNER} {
    public static void main(String[] input) {
        StringBuilder out = new StringBuilder();
        String kind = "ok";
        try {
            List<?> args = items(parse(input[0]));
            ${callSource(spec)}
        } catch (Fail e) {
            kind = "harness"; out.setLength(0); out.append('['); text(out, e.code); out.append(','); text(out, e.detail); out.append(']');
        } catch (Throwable e) {
            kind = "runtime"; out.setLength(0); out.append('['); text(out, e.getClass().getName()); out.append(','); text(out, String.valueOf(e.getMessage())); out.append(']');
        }
        System.out.println();
        System.out.println(input[1] + kind + out);
    }
${RUNNER_LIBRARY}${usesGraph(spec) ? GRAPH_LIBRARY : ''}
}`

/** `int[] twoSum(int[], int)`: imza hatasında kullanıcıya gösterilir. */
export function javaSignature(entry) {
    return Object.entries(entry.methods)
        .map(([name, { returns, params }]) => `${returns} ${name}(${params.join(', ')})`)
        .join(', ')
}

/**
 * @param {(url: string) => Promise<Int8Array>} readFile  derleyici dosyasını okur
 * @param {Function} load                                 compiler.wasm-runtime.js içindeki load
 */
export async function createJavaRuntime(load, readFile) {
    const [compilerWasm, sdk, classlib] = await Promise.all(
        ['compiler.wasm', 'compile-classlib-teavm.bin', 'runtime-classlib-teavm.bin'].map(readFile),
    )
    const compiler = (await load(compilerWasm)).exports.createCompiler()
    compiler.setSdk(sdk)
    compiler.setTeaVMClasslib(classlib)
    let diagnostics = []
    compiler.onDiagnostic((d) => {
        if (d.severity === 'error') diagnostics.push({ file: d.fileName, line: d.lineNumber, message: d.message })
    })

    let program = null

    return {
        /** Derler; hata yoksa null döner ve program çalışmaya hazırdır. */
        async compile(code, spec) {
            const userFile = `${spec.entry.class}.java`
            diagnostics = []
            program = null
            compiler.clearSourceFiles()
            compiler.clearOutputFiles()
            for (const [name, source] of Object.entries(HELPERS)) compiler.addSourceFile(name, source)
            if (usesGraph(spec)) compiler.addSourceFile('Node.java', GRAPH_NODE)
            compiler.addSourceFile(`${RUNNER}.java`, runnerSource(spec))
            compiler.addSourceFile(userFile, code)

            const ok = compiler.compile() && await compiler.generateWebAssembly({
                outputName: 'app', mainClass: RUNNER, obfuscated: false, asyncEnabled: false,
            })
            if (ok) {
                program = compiler.getWebAssemblyOutputFile('app.wasm')
                return null
            }
            const mine = diagnostics.find((d) => String(d.file || '').endsWith(userFile))
            if (mine) return { type: 'compile', name: 'javac', message: mine.message, line: mine.line > 0 ? mine.line : null }
            // Hata yalnızca bizim çağrı kodumuzda: sınıf ya da metot imzası değişmiş.
            if (diagnostics.some((d) => String(d.file || '').endsWith(`${RUNNER}.java`))) {
                return { type: 'harness', code: 'java-signature', detail: `${spec.entry.class}: ${javaSignature(spec.entry)}` }
            }
            return { type: 'compile', name: 'javac', message: diagnostics[0]?.message || 'compile failed', line: null }
        },

        /** Derlenen programı tek test için sıfırdan kurup çalıştırır (static alanlar taşınmaz). */
        async runTest(args) {
            const mark = `@@${Math.random().toString(36).slice(2)}:`
            const sink = createLogSink()
            let result = null
            let line = ''
            const flush = () => {
                if (line.startsWith(mark)) result = line.slice(mark.length)
                else sink.write(line)
                line = ''
            }
            // TeaVM byte değil karakter kodu verir.
            const put = (code) => { if (code === 10) flush(); else line += String.fromCharCode(code) }
            const app = await load(program, {
                noAutoImports: true,
                onExit: () => {},
                installImports: (imports) => {
                    imports.teavmConsole.putcharStdout = put
                    imports.teavmConsole.putcharStderr = put
                },
            })

            const started = performance.now()
            let error = null
            try {
                app.exports.main([JSON.stringify(args), mark])
            } catch (thrown) {
                // Taşan stack'i Java tarafı yakalayamaz; WebAssembly JS hatası fırlatır.
                error = thrown instanceof RangeError || /stack/i.test(String(thrown?.message))
                    ? { type: 'runtime', name: 'java.lang.StackOverflowError', message: '', line: null }
                    : { type: 'runtime', name: 'Error', message: String(thrown?.message || thrown), line: null }
            }
            const ms = performance.now() - started
            const outcome = { ms, logs: sink.read().replace(/\n$/, '') } // RUNNER sonuçtan önce satır başı yapar
            if (error) return { ...outcome, error }
            if (result === null) return { ...outcome, error: { type: 'harness', code: 'runtime-crashed' } }
            const kind = /^(ok|harness|runtime)/.exec(result)[0]
            const payload = JSON.parse(result.slice(kind.length))
            if (kind === 'ok') return { ...outcome, value: payload }
            const [first, second] = payload
            if (kind === 'harness') return { ...outcome, error: { type: 'harness', code: first, detail: second } }
            return { ...outcome, error: { type: 'runtime', name: first, message: second === 'null' ? '' : second, line: null } }
        },
    }
}
