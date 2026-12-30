// Kullanıcının Python kodunu Pyodide içinde çalıştırır. Tarayıcıda worker
// içinden, denetimde Node'dan aynı kod çağrılır.
import { HarnessError } from './values.js'

export const PYODIDE_VERSION = '0.26.2' // sitedeki diğer Python editörleriyle aynı
export const PYODIDE_BASE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`

const BOOTSTRAP = String.raw`
import io, json, math, re, sys, time, traceback

_FILE = 'user-code.py'
_MAX_LOG = 4000
_MAX_NODES = 2000000
_SAFE_INT = 2 ** 53

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []

class _HarnessError(Exception):
    def __init__(self, code, detail=''):
        super().__init__(code)
        self.code = code
        self.detail = detail

class _Log(io.TextIOBase):
    def __init__(self):
        self.text = ''
        self.cut = False
    def writable(self):
        return True
    def write(self, s):
        if not self.cut:
            if len(self.text) + len(s) > _MAX_LOG:
                self.text += s[:_MAX_LOG - len(self.text)] + '…'
                self.cut = True
            else:
                self.text += s
        return len(s)

def _to_list(values):
    head = tail = None
    for v in values:
        node = ListNode(v)
        if tail is None:
            head = node
        else:
            tail.next = node
        tail = node
    return head

def _from_list(head):
    out, seen, node = [], set(), head
    while node is not None:
        if not hasattr(node, 'val'):
            raise _HarnessError('not-a-list')
        if id(node) in seen:
            raise _HarnessError('list-cycle')
        seen.add(id(node))
        out.append(_plain(node.val))
        node = node.next
    return out

def _cycle_list(spec):
    head = _to_list(spec['values'])
    if spec['pos'] < 0 or head is None:
        return head
    nodes, node = [], head
    while node is not None:
        nodes.append(node)
        node = node.next
    nodes[-1].next = nodes[spec['pos']]
    return head

def _to_tree(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue, i, q = [root], 1, 0
    while q < len(queue) and i < len(values):
        node = queue[q]
        q += 1
        for side in ('left', 'right'):
            if i >= len(values):
                break
            v = values[i]
            i += 1
            if v is not None:
                child = TreeNode(v)
                setattr(node, side, child)
                queue.append(child)
    return root

def _from_tree(root):
    if root is None:
        return []
    out, seen, queue, q = [], set(), [root], 0
    while q < len(queue):
        node = queue[q]
        q += 1
        if node is None:
            out.append(None)
            continue
        if not hasattr(node, 'val'):
            raise _HarnessError('not-a-tree')
        if id(node) in seen:
            raise _HarnessError('tree-cycle')
        seen.add(id(node))
        out.append(_plain(node.val))
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out

def _to_graph(adjacency):
    nodes = [Node(i + 1) for i in range(len(adjacency))]
    for node, values in zip(nodes, adjacency):
        node.neighbors = [nodes[v - 1] for v in values]
    return nodes[0] if nodes else None

def _graph_nodes(start):
    nodes = [start] if start is not None else []
    seen = {id(start)}
    for node in nodes:
        if not isinstance(getattr(node, 'neighbors', None), list):
            raise _HarnessError('not-a-graph')
        for other in node.neighbors:
            if id(other) not in seen:
                seen.add(id(other))
                nodes.append(other)
    return nodes

def _clone_to_array(clone, original):
    nodes = _graph_nodes(clone)
    originals = {id(n) for n in _graph_nodes(original)}
    if any(id(n) in originals for n in nodes):
        raise _HarnessError('graph-shared')
    return [[_plain(o.val) for o in n.neighbors] for n in sorted(nodes, key=lambda n: n.val)]

def _find_tree_node(root, val):
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if node.val == val:
            return node
        stack += [node.left, node.right]
    return None

def _build_args(params, args):
    built = []
    for p, a in zip(params, args):
        built.append(_find_tree_node(built[0], a) if p['type'] == 'tree-node' else _build(p['type'], a))
    return built

def _plain(value):
    budget = [_MAX_NODES]
    path = set()
    def tag(v):
        text = repr(v)
        return {'$repr': text if len(text) <= 400 else text[:400] + '…'}
    def visit(v):
        budget[0] -= 1
        if budget[0] < 0:
            raise _HarnessError('output-too-large')
        if v is None or isinstance(v, (bool, str)):
            return v
        if isinstance(v, int):
            return v if -_SAFE_INT <= v <= _SAFE_INT else tag(v)
        if isinstance(v, float):
            return v if math.isfinite(v) else tag(v)
        if isinstance(v, (list, tuple)):
            if id(v) in path:
                return {'$repr': '[...]'}
            path.add(id(v))
            out = [visit(x) for x in v]
            path.discard(id(v))
            return out
        return tag(v)
    return visit(value)

def _build(kind, v):
    if kind == 'list':
        return _to_list(v)
    if kind == 'lists':
        return [_to_list(x) for x in v]
    if kind == 'cycle-list':
        return _cycle_list(v)
    if kind == 'tree':
        return _to_tree(v)
    if kind == 'graph':
        return _to_graph(v)
    return v

def _read(kind, v, built=(None,)):
    if kind == 'list':
        return _from_list(v)
    if kind == 'tree':
        return _from_tree(v)
    if kind == 'graph':
        return _clone_to_array(v, built[0])
    if kind == 'tree-node':
        if v is not None and not hasattr(v, 'val'):
            raise _HarnessError('not-a-tree-node')
        return None if v is None else _plain(v.val)
    return _plain(v)

def _snake(name):
    return re.sub(r'[A-Z]', lambda m: '_' + m.group(0).lower(), name)

def _call(spec, ns, load, args):
    names = spec['entry'] if isinstance(spec['entry'], list) else [spec['entry']]
    for name in names:
        if not callable(ns.get(name)):
            raise _HarnessError('missing-entry', name)
    kind = spec['kind']
    if kind == 'class':
        ops, op_args = args
        instance = ns[names[0]](*op_args[0])
        out = [None]
        for op, params in zip(ops[1:], op_args[1:]):
            method = getattr(instance, _snake(op), None) or getattr(instance, op, None)
            if not callable(method):
                raise _HarnessError('missing-method', _snake(op))
            out.append(_plain(method(*params)))
        return {'value': out}
    if kind == 'codec':
        t = spec['params'][0]['type']
        encoded = ns[names[0]](_build(t, args[0]))
        if not isinstance(encoded, str):
            raise _HarnessError('encode-not-string', names[0])
        return {'value': _read(t, load()[names[1]](encoded))}
    built = _build_args(spec['params'], args)
    returned = ns[names[0]](*built)
    if spec.get('output') == 'arg0':
        return {'value': _read(spec['params'][0]['type'], built[0]), 'returned': returned is not None}
    return {'value': _read(spec.get('returns') or 'json', returned, built)}

def _user_line(error):
    lines = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == _FILE]
    return lines[-1] if lines else None

def find_syntax_error(code):
    try:
        compile(code, _FILE, 'exec')
        return None
    except SyntaxError as e:
        total = code.count('\n') + 1
        return json.dumps({'type': 'syntax', 'name': type(e).__name__, 'message': e.msg,
                           'line': min(e.lineno or 1, total)})
    except ValueError as e:
        return json.dumps({'type': 'syntax', 'name': 'ValueError', 'message': str(e), 'line': None})

def _load(code):
    ns = {'__name__': '__main__', 'ListNode': ListNode, 'TreeNode': TreeNode, 'Node': Node}
    exec(compile(code, _FILE, 'exec'), ns)
    return ns

def run_test(code, payload):
    data = json.loads(payload)
    log = _Log()
    saved = sys.stdout, sys.stderr
    phase = 'load'
    started = time.perf_counter()
    try:
        sys.stdout = sys.stderr = log
        ns = _load(code)
        phase = 'call'
        result = _call(data['spec'], ns, lambda: _load(code), data['args'])
    except _HarnessError as e:
        result = {'error': {'type': 'harness', 'code': e.code, 'detail': e.detail},
                  'fatal': e.code == 'missing-entry'}
    except BaseException as e:
        result = {'error': {'type': 'runtime', 'name': type(e).__name__, 'message': str(e),
                            'line': _user_line(e)},
                  'fatal': phase == 'load'}
    finally:
        sys.stdout, sys.stderr = saved
    result['ms'] = (time.perf_counter() - started) * 1000
    result['logs'] = log.text.rstrip('\n')
    return json.dumps(result)
`

export function createPyRuntime(pyodide) {
    pyodide.runPython(BOOTSTRAP)
    const runTest = pyodide.globals.get('run_test')
    const findError = pyodide.globals.get('find_syntax_error')
    return {
        findSyntaxError(code) {
            const found = findError(code)
            return found ? JSON.parse(found) : null
        },
        runTest(code, spec, args) {
            const raw = runTest(code, JSON.stringify({ spec, args }))
            if (typeof raw !== 'string') throw new HarnessError('runtime-crashed')
            return JSON.parse(raw)
        },
    }
}
