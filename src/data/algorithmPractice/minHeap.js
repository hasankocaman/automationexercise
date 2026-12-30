// JavaScript'te hazır heap yok: heap isteyen soruların başlangıç koduna ve
// çözümüne eklenen yardımcı sınıf. {{heap}} açıklamayı sayfanın dilinde yazar.
export const MIN_HEAP = `
// {{heap}}
class MinHeap {
    constructor(less = (a, b) => a < b) {
        this.items = []
        this.less = less
    }
    get size() { return this.items.length }
    peek() { return this.items[0] }
    push(value) {
        const a = this.items
        let i = a.push(value) - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (!this.less(a[i], a[parent])) break
            ;[a[parent], a[i]] = [a[i], a[parent]]
            i = parent
        }
    }
    pop() {
        const a = this.items
        const top = a[0]
        const last = a.pop()
        if (a.length) {
            a[0] = last
            let i = 0
            while (true) {
                let child = 2 * i + 1
                if (child >= a.length) break
                if (child + 1 < a.length && this.less(a[child + 1], a[child])) child++
                if (!this.less(a[child], a[i])) break
                ;[a[child], a[i]] = [a[i], a[child]]
                i = child
            }
        }
        return top
    }
}
`
