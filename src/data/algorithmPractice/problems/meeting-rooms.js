import { example, functionEntry, generated, hidden, starterFor, t } from '../schema.js'

const entry = functionEntry('canAttendMeetings', ['int[][]'], 'boolean')
const params = [{ name: 'intervals', type: 'json' }]

/** @type {import('../schema.js').Problem} */
export default {
    summary: t(
        'Meeting Rooms sorusunu tarayıcıda çöz: bir kişi bütün toplantılara katılabilir mi, çakışmayı sıralayarak bul ve testlerle dene.',
        'Solve Meeting Rooms in your browser: decide whether one person can attend every meeting by sorting and checking neighbours for overlaps.',
    ),
    statement: t(
        'Takvimindeki toplantılar `[başlangıç, bitiş]` olarak `intervals` listesinde, karışık sırada duruyor.\n\nHepsine katılabiliyorsan `true`, iki toplantı çakışıyorsa `false` döndür. Biri biterken diğeri başlayabilir: `[1, 5]` ile `[5, 8]` **çakışmaz**.',
        'The meetings in your calendar are stored in the list `intervals` as `[start, end]`, in no particular order.\n\nReturn `true` if you can attend all of them and `false` if two meetings overlap. One can start as the other ends: `[1, 5]` and `[5, 8]` **do not overlap**.',
    ),
    qaContext: t(
        'Rezervasyon ekranının en önemli sınır değer testi budur: 10:00-11:00 doluyken 11:00-12:00 alınabilmeli. `<` yerine `<=` yazılmış tek bir karakter, geçerli rezervasyonları reddeder.',
        'This is the most important boundary test of a booking screen: when 10:00-11:00 is taken, 11:00-12:00 must still be available. A single character, `<=` instead of `<`, rejects valid bookings.',
    ),
    constraints: [
        t('0 ≤ intervals uzunluğu ≤ 50.000', '0 ≤ length of intervals ≤ 50,000'),
        t('0 ≤ başlangıç < bitiş ≤ 1.000.000', '0 ≤ start < end ≤ 1,000,000'),
    ],
    targetComplexity: 'O(n log n)',
    entry,
    params,
    compare: 'exact',
    comments: [
        t('Sıralayınca yalnızca komşular çakışabilir', 'Once sorted, checking neighbours is enough'),
        t('Aynı anda bitip başlamak serbest', 'Ending and starting at the same time is allowed'),
    ],
    starter: starterFor(entry, params),
    tests: [
        example([[[9, 10], [13, 15], [11, 12]]], true, t('çakışma yok', 'no overlap')),
        example([[[1, 5], [5, 8]]], true, t('uç uca toplantılar', 'back-to-back meetings')),
        example([[[14, 16], [9, 11], [10, 12]]], false, t('sırasız girdide çakışma', 'an overlap in unsorted input')),
        hidden([[]], true, t('boş takvim', 'empty calendar')),
        hidden([[[3, 4]]], true, t('tek toplantı', 'single meeting')),
        hidden([[[1, 10], [3, 4]]], false, t('biri diğerinin içinde', 'one inside the other')),
        hidden([[[2, 6], [2, 6]]], false, t('aynı saatte iki toplantı', 'two meetings at the same time')),
        hidden([[[4, 6], [5, 7], [1, 2]]], false, t('bir saatlik çakışma', 'an overlap of one hour')),
        hidden([[[100, 110], [90, 100], [9, 10]]], true, t('metin gibi sıralama tuzağı (100, 9, 90)', 'trap: sorting as text (100, 9, 90)')),
        generated(() => ({
            args: [Array.from({ length: 50_000 }, (_, k) => { const i = (k * 7919) % 50_000; return [i * 2, i * 2 + 2] })], expected: true,
        }), t('50.000 uç uca toplantı, karışık sırada', '50,000 back-to-back meetings in random order')),
        generated(() => ({
            args: [[...Array.from({ length: 49_999 }, (_, i) => [i * 2, i * 2 + 2]), [99_997, 99_999]]], expected: false,
        }), t('50.000 toplantı, tek çakışma sonda', '50,000 meetings with a single overlap at the end')),
    ],
    hints: [
        t('Toplantılar saat sırasında olsaydı çakışmayı nasıl fark ederdin?', 'If the meetings were in time order, how would you notice an overlap?'),
        t('Başlangıca göre sırala ve yalnızca komşu çiftlere bak.', 'Sort by start and only look at neighbouring pairs.'),
        t('Sıralı listede bir toplantının başlangıcı öncekinin bitişinden küçükse false. Hiç yoksa true.', 'In the sorted list return false if a meeting starts before the previous one ends. If there is no such pair return true.'),
    ],
    solution: {
        approach: t(
            'Başlangıca göre sıralı listede herhangi iki toplantı çakışıyorsa, yan yana iki toplantı da mutlaka çakışır. Bu yüzden n - 1 karşılaştırma yeterlidir ve süreyi sıralama belirler.',
            'If any two meetings overlap in a list sorted by start, then two neighbouring meetings overlap as well. So n - 1 comparisons are enough, and the sort determines the running time.',
        ),
        bruteForce: t(
            'Her çifti karşılaştırmak O(n²) sürer: 50.000 toplantıda 1,25 milyar karşılaştırma.',
            'Comparing every pair takes O(n²): 1.25 billion comparisons for 50,000 meetings.',
        ),
        js: `
function canAttendMeetings(intervals) {
    intervals.sort((a, b) => a[0] - b[0]) // {{0}}
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) return false // {{1}}
    }
    return true
}`,
        python: `
def can_attend_meetings(intervals):
    meetings = sorted(intervals)  # {{0}}
    for before, after in zip(meetings, meetings[1:]):
        if after[0] < before[1]:  # {{1}}
            return False
    return True`,
        java: `
import java.util.Arrays;

class Solution {
    public boolean canAttendMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); // {{0}}
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < intervals[i - 1][1]) return false; // {{1}}
        }
        return true;
    }
}`,
        time: 'O(n log n)',
        space: 'O(n)',
    },
    relatedSection: '2-sorting-rank-bugs-by-release',
}
