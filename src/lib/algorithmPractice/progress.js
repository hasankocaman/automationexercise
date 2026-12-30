// Soru ilerlemesi. Tamamlanma ve XP mevcut egzersiz deposunda (lib/xp.js) durur;
// burada yalnızca oranın taşımadığı iki bilgi var: "denendi" ve "çözümü açtı".
// Bütün depolama hataları yutulur: depolama kapalıysa sayfa yine çalışır.
import { addXP, getCompletedExercises, markExerciseComplete, subscribeToXpChanges } from '../xp'

const TOPIC_KEY = 'advanced-algorithms' // dilden bağımsız: XP soru başına bir kez
const STATE_KEY = 'learnqa_algo_practice'
const LANG_KEY = 'learnqa_algo_practice_lang'
const CHANGE_EVENT = 'learnqa-algo-practice-changed'
const exerciseId = (id) => `algo-practice:${id}`
const draftKey = (id, lang) => `learnqa_algo_draft:${id}:${lang}`

export const XP_BY_DIFFICULTY = { easy: 10, medium: 15, hard: 20 }

function read(key) {
    try { return localStorage.getItem(key) } catch { return null }
}

function write(key, value) {
    try {
        if (value === null) localStorage.removeItem(key)
        else localStorage.setItem(key, value)
        return true
    } catch { return false }
}

function readState() {
    try {
        const parsed = JSON.parse(read(STATE_KEY) || '{}')
        const ids = (value) => (Array.isArray(value) ? value.filter((id) => typeof id === 'string') : [])
        return { attempted: ids(parsed?.attempted), revealed: ids(parsed?.revealed) }
    } catch { return { attempted: [], revealed: [] } }
}

function addTo(field, id) {
    const state = readState()
    if (state[field].includes(id)) return
    write(STATE_KEY, JSON.stringify({ ...state, [field]: [...state[field], id] }))
    window.dispatchEvent(new Event(CHANGE_EVENT))
}

export const isSolved = (id) => getCompletedExercises(TOPIC_KEY).includes(exerciseId(id))
export const isRevealed = (id) => readState().revealed.includes(id)
export const markAttempted = (id) => addTo('attempted', id)
export const markRevealed = (id) => addTo('revealed', id)

/** Bütün sorular için tek okuma: Map<id, 'solved' | 'attempted'>. */
export function readStatuses() {
    const statuses = new Map(readState().attempted.map((id) => [id, 'attempted']))
    const prefix = exerciseId('')
    for (const item of getCompletedExercises(TOPIC_KEY)) {
        if (typeof item === 'string' && item.startsWith(prefix)) statuses.set(item.slice(prefix.length), 'solved')
    }
    return statuses
}

/** Soruyu çözüldü yapar. Kazanılan XP'yi döner; ikinci kez çağrılırsa 0. */
export function completeProblem(problem) {
    if (isSolved(problem.id)) return 0
    const xp = isRevealed(problem.id) ? 0 : XP_BY_DIFFICULTY[problem.difficulty]
    if (xp > 0) addXP(xp, TOPIC_KEY)
    markExerciseComplete(exerciseId(problem.id), TOPIC_KEY)
    return xp
}

export function subscribeToProgress(callback) {
    const offXp = subscribeToXpChanges(callback)
    window.addEventListener(CHANGE_EVENT, callback)
    return () => { offXp(); window.removeEventListener(CHANGE_EVENT, callback) }
}

export const readDraft = (id, lang) => read(draftKey(id, lang))
export const writeDraft = (id, lang, code) => write(draftKey(id, lang), code)
export const clearDraft = (id, lang) => write(draftKey(id, lang), null)

export const readLang = () => (['python', 'java'].includes(read(LANG_KEY)) ? read(LANG_KEY) : 'js')
export const writeLang = (lang) => write(LANG_KEY, lang)
