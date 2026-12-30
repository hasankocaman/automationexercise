// Pratik motorunun değer yardımcıları: düz veri <-> ListNode/TreeNode dönüşümü,
// kullanıcı çıktısını güvenli düz veriye çevirme ve ekranda gösterme.
//
// Hem tarayıcıdaki worker'lar hem scripts/check-algorithm-practice.mjs AYNI
// dosyayı kullanır; "denetimde geçti ama sayfada kaldı" ayrışması olmasın diye.

/** Motorun kullanıcıya açıklayabildiği dönüştürme hataları (metni UI yazar). */
export class HarnessError extends Error {
    constructor(code, detail = '') {
        super(code)
        this.name = 'HarnessError'
        this.code = code
        this.detail = detail
    }
}

export class ListNode {
    constructor(val = 0, next = null) {
        this.val = val
        this.next = next
    }
}

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val
        this.left = left
        this.right = right
    }
}

/** Graph sorularında kullanıcıya `Node` adıyla verilir. */
export class GraphNode {
    constructor(val = 0, neighbors = []) {
        this.val = val
        this.neighbors = neighbors
    }
}

export function arrayToList(values) {
    const dummy = new ListNode()
    let tail = dummy
    for (const value of values) {
        tail.next = new ListNode(value)
        tail = tail.next
    }
    return dummy.next
}

// Hatalı kullanıcı kodu listeyi kendi üstüne bağlayabilir: ziyaret edilen
// düğümler tutulmazsa dönüşüm sonsuza kadar sürer.
export function listToArray(head) {
    const out = []
    const seen = new Set()
    let node = head
    while (node !== null && node !== undefined) {
        if (typeof node !== 'object' || !('val' in node)) throw new HarnessError('not-a-list')
        if (seen.has(node)) throw new HarnessError('list-cycle')
        seen.add(node)
        out.push(node.val)
        node = node.next
    }
    return out
}

export function buildCycleList({ values, pos }) {
    const head = arrayToList(values)
    if (pos < 0 || !head) return head
    let target = null
    let node = head
    for (let i = 0; ; i++) {
        if (i === pos) target = node
        if (!node.next) break
        node = node.next
    }
    node.next = target
    return head
}

/** Seviye sırası: [1, 2, 3, null, 4]. null'ın çocukları yazılmaz. */
export function arrayToTree(values) {
    if (!values.length || values[0] === null) return null
    const root = new TreeNode(values[0])
    const queue = [root]
    let i = 1
    for (let q = 0; q < queue.length && i < values.length; q++) {
        const node = queue[q]
        for (const side of ['left', 'right']) {
            if (i >= values.length) break
            const value = values[i++]
            if (value === null) continue
            node[side] = new TreeNode(value)
            queue.push(node[side])
        }
    }
    return root
}

export function treeToArray(root) {
    if (root === null || root === undefined) return []
    const out = []
    const seen = new Set()
    const queue = [root]
    for (let q = 0; q < queue.length; q++) {
        const node = queue[q]
        if (node === null || node === undefined) { out.push(null); continue }
        if (typeof node !== 'object' || !('val' in node)) throw new HarnessError('not-a-tree')
        if (seen.has(node)) throw new HarnessError('tree-cycle')
        seen.add(node)
        out.push(node.val)
        queue.push(node.left, node.right)
    }
    while (out.length && out[out.length - 1] === null) out.pop()
    return out
}

// Komşuluk listesi: i. eleman, değeri i + 1 olan node'un komşularıdır.
function arrayToGraph(adjacency) {
    const nodes = adjacency.map((_, i) => new GraphNode(i + 1))
    adjacency.forEach((list, i) => { nodes[i].neighbors = list.map((val) => nodes[val - 1]) })
    return nodes[0] || null
}

function graphNodes(start) {
    const seen = new Set(start ? [start] : [])
    for (const node of seen) {
        if (typeof node !== 'object' || node === null || !Array.isArray(node.neighbors)) throw new HarnessError('not-a-graph')
        node.neighbors.forEach((next) => seen.add(next))
    }
    return seen
}

/** Klonu komşuluk listesine çevirir; orijinalden tek node bile kullanılamaz. */
function cloneToArray(clone, original) {
    const nodes = [...graphNodes(clone)]
    const originals = graphNodes(original)
    if (nodes.some((node) => originals.has(node))) throw new HarnessError('graph-shared')
    return nodes.sort((a, b) => a.val - b.val).map((node) => node.neighbors.map((next) => next.val))
}

function findTreeNode(root, val) {
    const stack = [root]
    while (stack.length) {
        const node = stack.pop()
        if (!node) continue
        if (node.val === val) return node
        stack.push(node.left, node.right)
    }
    return null
}

/** `tree-node` parametresi, ilk argüman olan ağacın içindeki node'dur. */
export function buildArgs(params, args) {
    const built = []
    args.forEach((arg, i) => built.push(params[i].type === 'tree-node'
        ? findTreeNode(built[0], arg) : buildArg(params[i].type, arg)))
    return built
}

/** Test verisindeki düz değeri, kullanıcının fonksiyonunun beklediği tipe çevirir. */
export function buildArg(type, value) {
    switch (type) {
        case 'list': return arrayToList(value)
        case 'lists': return value.map(arrayToList)
        case 'cycle-list': return buildCycleList(value)
        case 'tree': return arrayToTree(value)
        case 'graph': return arrayToGraph(value)
        default: return value
    }
}

// Kullanıcının döndürdüğü (ya da değiştirdiği) değeri düz veriye çevirir.
// `undefined` bilerek korunur: "hiçbir şey döndürmedin" ile "boş liste
// döndürdün" farklı hatalardır ve kullanıcı farkı görmelidir.
export function readResult(type, value, built = []) {
    if (value === undefined) return undefined
    if (type === 'list') return listToArray(value)
    if (type === 'tree') return treeToArray(value)
    if (type === 'graph') return cloneToArray(value, built[0])
    if (type === 'tree-node') {
        if (value !== null && (typeof value !== 'object' || !('val' in value))) throw new HarnessError('not-a-tree-node')
        return value && value.val
    }
    return toPlain(value)
}

const MAX_PLAIN_NODES = 2_000_000

export function toPlain(value) {
    let budget = MAX_PLAIN_NODES
    const path = new Set()
    const repr = (text) => ({ $repr: text })
    const visit = (v) => {
        if (--budget < 0) throw new HarnessError('output-too-large')
        if (v === null || v === undefined) return v
        const type = typeof v
        if (type === 'number' || type === 'string' || type === 'boolean') return v
        if (type === 'bigint') return repr(`${v}n`)
        if (type === 'function') return repr(`[Function ${v.name || 'anonymous'}]`)
        if (type === 'symbol') return repr(String(v))
        if (path.has(v)) return repr('[Circular]')
        const isArray = Array.isArray(v) || (ArrayBuffer.isView(v) && !(v instanceof DataView))
        const proto = Object.getPrototypeOf(v)
        if (!isArray && proto !== Object.prototype && proto !== null) {
            return repr(`${v.constructor?.name || 'Object'} {…}`)
        }
        path.add(v)
        const out = isArray
            ? Array.from(v, visit)
            : Object.fromEntries(Object.entries(v).map(([k, item]) => [k, visit(item)]))
        path.delete(v)
        return out
    }
    return visit(value)
}

const LITERALS = {
    js: { null: 'null', undefined: 'undefined', true: 'true', false: 'false' },
    python: { null: 'None', undefined: 'None', true: 'True', false: 'False' },
}

/** Değeri `limit` karaktere kadar yazar; büyük girdide erken durur. */
export function formatValue(value, { lang = 'js', limit = 400 } = {}) {
    const words = LITERALS[lang] || LITERALS.js
    let out = ''
    let cut = false
    const push = (text) => {
        if (cut) return
        if (out.length + text.length > limit) {
            out += text.slice(0, Math.max(0, limit - out.length))
            cut = true
        } else out += text
    }
    const visit = (v) => {
        if (cut) return
        if (v === null) return push(words.null)
        if (v === undefined) return push(words.undefined)
        if (typeof v === 'boolean') return push(words[v])
        if (typeof v === 'string') return push(JSON.stringify(v.length > limit ? v.slice(0, limit) : v))
        if (Array.isArray(v)) {
            push('[')
            for (let i = 0; i < v.length && !cut; i++) { if (i) push(', '); visit(v[i]) }
            return push(']')
        }
        if (typeof v === 'object') {
            if (typeof v.$repr === 'string') return push(v.$repr)
            push('{')
            Object.keys(v).forEach((k, i) => { if (i) push(', '); push(`${JSON.stringify(k)}: `); visit(v[k]) })
            return push('}')
        }
        return push(Object.is(v, -0) ? '0' : String(v))
    }
    visit(value)
    return cut ? `${out}…` : out
}

export const toSnake = (name) => name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)

/** `nums = [2, 7], target = 9` ya da sınıf sorularında `addNum(4), findMedian()`. */
export function formatInput(problem, args, { lang = 'js', limit = 400 } = {}) {
    if (problem.kind === 'class') {
        let out = ''
        const [names, callArgs] = args
        for (let i = 0; i < names.length; i++) {
            const name = lang === 'python' && i > 0 ? toSnake(names[i]) : names[i]
            out += `${i ? ', ' : ''}${name}(${callArgs[i].map((a) => formatValue(a, { lang })).join(', ')})`
            if (out.length > limit) return `${out.slice(0, limit)}…`
        }
        return out
    }
    return problem.params.map((param, i) => {
        if (param.type === 'cycle-list') {
            return `${param.name} = ${formatValue(args[i].values, { lang, limit })}, pos = ${args[i].pos}`
        }
        return `${param.name} = ${formatValue(args[i], { lang, limit })}`
    }).join(', ')
}
