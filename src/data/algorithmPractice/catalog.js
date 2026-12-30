// Algoritma pratiği kataloğu: liste sayfasının ihtiyaç duyduğu hafif bilgi.
// Sorunun kendisi problems/<id>.js içindedir ve yalnızca açılınca iner.
//
// Yeni soru eklemek: 1) buraya bir satır, 2) problems/<id>.js.
// `id` hem adrestir hem ilerleme anahtarıdır: yayınlandıktan sonra DEĞİŞMEZ.
// Sıra, sayfadaki ve önceki/sonraki bağlantılarındaki sıradır.
// Biçimi scripts/check-algorithm-practice.mjs denetler.

export const CATEGORIES = {
    array: 'Array',
    matrix: 'Matrix',
    string: 'String',
    'linked-list': 'Linked List',
    tree: 'Tree',
    heap: 'Heap',
    graph: 'Graph',
    'dynamic-programming': 'Dynamic Programming',
    interval: 'Interval',
    'bit-manipulation': 'Bit Manipulation',
}

export const DIFFICULTIES = ['easy', 'medium', 'hard']

// Denetim tam bu sayıyı ister.
export const PLANNED_TOTAL = 74

/** @type {{ id: string, title: string, categories: string[], difficulty: 'easy'|'medium'|'hard' }[]} */
export const CATALOG = [
    { id: 'two-sum', title: 'Two Sum', categories: ['array'], difficulty: 'easy' },
    { id: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', categories: ['array'], difficulty: 'easy' },
    { id: 'contains-duplicate', title: 'Contains Duplicate', categories: ['array'], difficulty: 'easy' },
    { id: 'product-of-array-except-self', title: 'Product of Array Except Self', categories: ['array'], difficulty: 'medium' },
    { id: 'maximum-subarray', title: 'Maximum Subarray', categories: ['array'], difficulty: 'medium' },
    { id: 'maximum-product-subarray', title: 'Maximum Product Subarray', categories: ['array'], difficulty: 'medium' },
    { id: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', categories: ['array'], difficulty: 'medium' },
    { id: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', categories: ['array'], difficulty: 'medium' },
    { id: 'three-sum', title: '3Sum', categories: ['array'], difficulty: 'medium' },
    { id: 'container-with-most-water', title: 'Container With Most Water', categories: ['array'], difficulty: 'medium' },
    { id: 'set-matrix-zeroes', title: 'Set Matrix Zeroes', categories: ['matrix'], difficulty: 'medium' },
    { id: 'spiral-matrix', title: 'Spiral Matrix', categories: ['matrix'], difficulty: 'medium' },
    { id: 'rotate-image', title: 'Rotate Image', categories: ['matrix'], difficulty: 'medium' },
    { id: 'word-search', title: 'Word Search', categories: ['matrix'], difficulty: 'medium' },
    { id: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', categories: ['string'], difficulty: 'medium' },
    { id: 'longest-repeating-character-replacement', title: 'Longest Repeating Character Replacement', categories: ['string'], difficulty: 'medium' },
    { id: 'minimum-window-substring', title: 'Minimum Window Substring', categories: ['string'], difficulty: 'hard' },
    { id: 'valid-anagram', title: 'Valid Anagram', categories: ['string'], difficulty: 'easy' },
    { id: 'group-anagrams', title: 'Group Anagrams', categories: ['string'], difficulty: 'medium' },
    { id: 'valid-parentheses', title: 'Valid Parentheses', categories: ['string'], difficulty: 'easy' },
    { id: 'longest-palindromic-substring', title: 'Longest Palindromic Substring', categories: ['string'], difficulty: 'medium' },
    { id: 'palindromic-substrings', title: 'Palindromic Substrings', categories: ['string'], difficulty: 'medium' },
    { id: 'encode-and-decode-strings', title: 'Encode and Decode Strings', categories: ['string'], difficulty: 'medium' },
    { id: 'reverse-linked-list', title: 'Reverse Linked List', categories: ['linked-list'], difficulty: 'easy' },
    { id: 'linked-list-cycle', title: 'Linked List Cycle', categories: ['linked-list'], difficulty: 'easy' },
    { id: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', categories: ['linked-list'], difficulty: 'easy' },
    { id: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', categories: ['linked-list', 'heap'], difficulty: 'hard' },
    { id: 'remove-nth-node-from-end-of-list', title: 'Remove Nth Node From End of List', categories: ['linked-list'], difficulty: 'medium' },
    { id: 'reorder-list', title: 'Reorder List', categories: ['linked-list'], difficulty: 'medium' },
    { id: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', categories: ['tree'], difficulty: 'easy' },
    { id: 'same-tree', title: 'Same Tree', categories: ['tree'], difficulty: 'easy' },
    { id: 'invert-binary-tree', title: 'Invert Binary Tree', categories: ['tree'], difficulty: 'easy' },
    { id: 'binary-tree-maximum-path-sum', title: 'Binary Tree Maximum Path Sum', categories: ['tree'], difficulty: 'hard' },
    { id: 'binary-tree-level-order-traversal', title: 'Binary Tree Level Order Traversal', categories: ['tree'], difficulty: 'medium' },
    { id: 'serialize-and-deserialize-binary-tree', title: 'Serialize and Deserialize Binary Tree', categories: ['tree'], difficulty: 'hard' },
    { id: 'subtree-of-another-tree', title: 'Subtree of Another Tree', categories: ['tree'], difficulty: 'easy' },
    { id: 'construct-binary-tree-from-preorder-and-inorder-traversal', title: 'Construct Binary Tree from Preorder and Inorder', categories: ['tree'], difficulty: 'medium' },
    { id: 'validate-binary-search-tree', title: 'Validate Binary Search Tree', categories: ['tree'], difficulty: 'medium' },
    { id: 'kth-smallest-element-in-a-bst', title: 'Kth Smallest Element in a BST', categories: ['tree'], difficulty: 'medium' },
    { id: 'lowest-common-ancestor-of-a-binary-search-tree', title: 'Lowest Common Ancestor of a BST', categories: ['tree'], difficulty: 'medium' },
    { id: 'implement-trie', title: 'Implement Trie', categories: ['tree'], difficulty: 'medium' },
    { id: 'design-add-and-search-words-data-structure', title: 'Design Add and Search Words', categories: ['tree'], difficulty: 'medium' },
    { id: 'word-search-ii', title: 'Word Search II', categories: ['tree'], difficulty: 'hard' },
    { id: 'top-k-frequent-elements', title: 'Top K Frequent Elements', categories: ['heap'], difficulty: 'medium' },
    { id: 'find-median-from-data-stream', title: 'Find Median from Data Stream', categories: ['heap'], difficulty: 'hard' },
    { id: 'clone-graph', title: 'Clone Graph', categories: ['graph'], difficulty: 'medium' },
    { id: 'course-schedule', title: 'Course Schedule', categories: ['graph'], difficulty: 'medium' },
    { id: 'number-of-islands', title: 'Number of Islands', categories: ['graph'], difficulty: 'medium' },
    { id: 'pacific-atlantic-water-flow', title: 'Pacific Atlantic Water Flow', categories: ['graph'], difficulty: 'medium' },
    { id: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', categories: ['graph'], difficulty: 'medium' },
    { id: 'alien-dictionary', title: 'Alien Dictionary', categories: ['graph'], difficulty: 'hard' },
    { id: 'graph-valid-tree', title: 'Graph Valid Tree', categories: ['graph'], difficulty: 'medium' },
    { id: 'number-of-connected-components-in-an-undirected-graph', title: 'Number of Connected Components', categories: ['graph'], difficulty: 'medium' },
    { id: 'climbing-stairs', title: 'Climbing Stairs', categories: ['dynamic-programming'], difficulty: 'easy' },
    { id: 'coin-change', title: 'Coin Change', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'longest-common-subsequence', title: 'Longest Common Subsequence', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'word-break', title: 'Word Break', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'combination-sum-iv', title: 'Combination Sum IV', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'house-robber', title: 'House Robber', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'house-robber-ii', title: 'House Robber II', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'decode-ways', title: 'Decode Ways', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'unique-paths', title: 'Unique Paths', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'jump-game', title: 'Jump Game', categories: ['dynamic-programming'], difficulty: 'medium' },
    { id: 'insert-interval', title: 'Insert Interval', categories: ['interval'], difficulty: 'medium' },
    { id: 'merge-intervals', title: 'Merge Intervals', categories: ['interval'], difficulty: 'medium' },
    { id: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', categories: ['interval'], difficulty: 'medium' },
    { id: 'meeting-rooms', title: 'Meeting Rooms', categories: ['interval'], difficulty: 'easy' },
    { id: 'meeting-rooms-ii', title: 'Meeting Rooms II', categories: ['interval'], difficulty: 'medium' },
    { id: 'sum-of-two-integers', title: 'Sum of Two Integers', categories: ['bit-manipulation'], difficulty: 'medium' },
    { id: 'number-of-1-bits', title: 'Number of 1 Bits', categories: ['bit-manipulation'], difficulty: 'easy' },
    { id: 'counting-bits', title: 'Counting Bits', categories: ['bit-manipulation'], difficulty: 'easy' },
    { id: 'missing-number', title: 'Missing Number', categories: ['bit-manipulation'], difficulty: 'easy' },
    { id: 'reverse-bits', title: 'Reverse Bits', categories: ['bit-manipulation'], difficulty: 'easy' },
]

/** "Buradan başla" sırası. Henüz eklenmemiş sorular listede atlanır. */
export const START_HERE = ['contains-duplicate', 'two-sum', 'valid-anagram', 'valid-parentheses', 'reverse-linked-list']

/** Ders bölümü sonundaki öneriler: /advanced-algorithms bölüm slug'ı -> sorular. */
export const SECTION_PRACTICE = {
    '2-sorting-rank-bugs-by-release': ['merge-intervals', 'top-k-frequent-elements', 'non-overlapping-intervals'],
    '3-binary-search-find-a-flaky': ['find-minimum-in-rotated-sorted-array', 'search-in-rotated-sorted-array', 'longest-increasing-subsequence'],
    '4-graph-traversal-cover-user-flows': ['number-of-islands', 'course-schedule', 'clone-graph'],
    '6-complexity-see-why-a-test': ['contains-duplicate', 'two-sum', 'longest-consecutive-sequence'],
}

export const findInCatalog = (id) => CATALOG.find((item) => item.id === id) || null

/** Soru sayfasının <title>'ı; hem statik gövde hem sayfa bunu kullanır. */
export const practiceTitle = (title, language) => (language === 'en'
    ? `${title}: Solve It in the Browser | LearnQA.dev`
    : `${title} Sorusu: Tarayıcıda Çöz | LearnQA.dev`)
