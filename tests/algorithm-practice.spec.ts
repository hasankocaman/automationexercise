import { test, expect, Page } from '@playwright/test'
import { waitForAppReady } from './helpers/app-ready'
import twoSum from '../src/data/algorithmPractice/problems/two-sum.js'
import { localizeCode } from '../src/data/algorithmPractice/schema.js'

// Algoritma pratiği uçtan uca. Çözümlerin doğruluğunu burada DEĞİL,
// scripts/check-algorithm-practice.mjs içinde sınıyoruz (build zinciri).
const LIST = '/advanced-algorithms/practice'
const TWO_SUM = `${LIST}/two-sum`
const solution = (lang: 'js' | 'python' | 'java') => localizeCode(twoSum.solution[lang], twoSum, 'tr')

const editor = (page: Page) => page.locator('.cm-content')
const summary = (page: Page) => page.getByTestId('result-summary')
const xp = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('learnqa_xp_advanced-algorithms') || '{"xp":0}').xp)

async function open(page: Page, path: string) {
    await page.goto(path)
    await waitForAppReady(page)
}

async function openProblem(page: Page, path = TWO_SUM) {
    await open(page, path)
    await expect(editor(page)).toBeVisible()
}

async function writeCode(page: Page, code: string) {
    await editor(page).fill(code)
}

test.describe('Algoritma pratiği — liste', () => {
    test('ders sayfasındaki kart ve menü bağlantısı listeye götürür', async ({ page }) => {
        for (const id of ['practice-card', 'practice-nav-link']) {
            await open(page, '/advanced-algorithms')
            const target = page.getByTestId(id)
            await expect(target).toContainText(/\d+/)
            await (id === 'practice-card' ? target.getByRole('link') : target).click()
            await expect(page).toHaveURL(/\/advanced-algorithms\/practice$/)
            await expect(page.getByTestId('problem-list')).toBeVisible()
        }
    })

    test('ders bölümü sonundaki öneriler soruya götürür', async ({ page }) => {
        await open(page, '/advanced-algorithms')
        const groups = page.getByTestId('section-practice')
        await expect(groups).toHaveCount(4)
        await expect(groups.getByRole('link')).toHaveCount(12)
        await groups.getByRole('link', { name: /Number of Islands/ }).click()
        await expect(page).toHaveURL(/practice\/number-of-islands$/)
        await expect(editor(page)).toBeVisible()
    })

    for (const width of [375, 768, 1366]) {
        test(`ders sayfası ${width} px genişlikte sağdan kesilmez`, async ({ page }) => {
            await page.setViewportSize({ width, height: 800 })
            await open(page, '/advanced-algorithms')
            await expect(page.getByTestId('section-practice')).toHaveCount(4)
            // Kendi içinde kayan kod blokları sayılmaz; sayfa kökü taşmayı gizlediği
            // için scrollWidth değil öğelerin sağ kenarı ölçülür.
            const cut = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((el) => {
                if (el.getBoundingClientRect().right <= window.innerWidth + 1) return false
                for (let up = el.parentElement; up && up.tagName !== 'MAIN'; up = up.parentElement) {
                    if (getComputedStyle(up).overflowX !== 'visible') return false
                }
                return true
            }).map((el) => `${el.tagName}.${el.getAttribute('class')}`))
            expect(cut).toEqual([])
        })
    }

    test('filtreler listeyi daraltır, adreste durur ve yenilemede korunur', async ({ page }) => {
        await open(page, '/advanced-algorithms/practice')
        const rows = page.getByTestId('problem-list').getByRole('listitem')
        const total = await rows.count()
        expect(total).toBeGreaterThanOrEqual(8)

        await page.getByTestId('filter-category').selectOption('linked-list')
        await page.getByTestId('filter-search').fill('cycle')
        await expect(rows).toHaveCount(1)
        await expect(page).toHaveURL(/category=linked-list/)
        await expect(page).toHaveURL(/q=cycle/)

        await page.reload()
        await waitForAppReady(page)
        await expect(rows).toHaveCount(1)
        await rows.getByRole('link', { name: 'Linked List Cycle' }).click()
        await expect(page).toHaveURL(/practice\/linked-list-cycle$/)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Linked List Cycle')
    })
})

test.describe('Algoritma pratiği — soru', () => {
    test('doğru çözüm: testler geçer, soru çözüldü olur, XP bir kez artar', async ({ page }) => {
        await openProblem(page)
        await expect(page.getByTestId('problem-status').locator('[data-status="todo"]')).toBeVisible()
        await writeCode(page, solution('js'))

        await page.getByTestId('run').click()
        await expect(summary(page)).toContainText('3 örnek testin hepsi geçti')
        expect(await xp(page)).toBe(0)

        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('+10 XP')
        await expect(page.getByTestId('problem-status').locator('[data-status="solved"]')).toBeVisible()
        expect(await xp(page)).toBe(10)

        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('XP bir kez verilir')
        expect(await xp(page)).toBe(10)

        await open(page, LIST)
        await page.getByTestId('filter-status').selectOption('solved')
        await expect(page.getByTestId('problem-list').getByRole('listitem')).toHaveCount(1)
        await expect(page.getByTestId('overall-progress')).toHaveText(/^1\//)
    })

    test('yanlış çözüm: kalan testin input, beklenen ve gerçek değeri görünür', async ({ page }) => {
        await openProblem(page)
        await writeCode(page, 'function twoSum(nums, target) {\n  console.log("deneme", nums.length)\n  return [0, 1]\n}')
        await page.getByTestId('submit').click()

        const failed = page.locator('[data-testid="test-case"][data-result="fail"]').first()
        await expect(failed.getByTestId('test-input')).toHaveText('nums = [12, 45, 30, 8], target = 38')
        await expect(failed.getByTestId('test-expected')).toHaveText('[2, 3]')
        await expect(failed.getByTestId('test-actual')).toHaveText('[0, 1]')
        await expect(failed.getByTestId('test-logs')).toHaveText('deneme 4')
        await expect(page.getByTestId('problem-status').locator('[data-status="attempted"]')).toBeVisible()
        expect(await xp(page)).toBe(0)
    })

    test('istenmeyen işlem uyarı gösterir ama çözümü engellemez', async ({ page }) => {
        await openProblem(page, `${LIST}/sum-of-two-integers`)
        await writeCode(page, 'function getSum(a, b) { return a + b }')
        await page.getByTestId('submit').click()
        await expect(page.getByTestId('avoid-warning')).toBeVisible()
        await expect(page.getByTestId('problem-status')).toContainText('Çözüldü')
        // Yorumdaki işaret sayılmaz.
        await writeCode(page, 'function getSum(a, b) {\n// a + b\nwhile (b) [a, b] = [a ^ b, (a & b) << 1]\nreturn a\n}')
        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText(/\d/)
        await expect(page.getByTestId('avoid-warning')).toHaveCount(0)
    })

    test('sonsuz döngü: süre aşımı çıkar, sayfa donmaz, sonraki çalıştırma normaldir', async ({ page }) => {
        await openProblem(page)
        await writeCode(page, 'function twoSum() {\n  while (true) {}\n}')
        await page.getByTestId('run').click()
        await expect(summary(page)).toHaveText('Testler çalışıyor…')
        // Döngü sürerken sayfa hâlâ tıklamaya cevap veriyor.
        await page.getByRole('tab', { name: 'İpuçları' }).click()
        await expect(page.getByRole('button', { name: /İpucunu göster/ })).toBeVisible({ timeout: 1500 })
        await expect(summary(page)).toHaveText('Testler çalışıyor…', { timeout: 100 })

        await expect(summary(page)).toContainText('Süre aşıldı')
        await expect(page.locator('[data-result="timeout"]')).toHaveCount(1)

        await writeCode(page, solution('js'))
        await page.getByTestId('run').click()
        await expect(summary(page)).toContainText('hepsi geçti')
    })

    test('syntax ve runtime hatası kullanıcının satır numarasını gösterir', async ({ page }) => {
        await openProblem(page)
        await writeCode(page, 'function twoSum(nums, target) {\n  const a = 1\n  const b = = 2\n  return [a, b]\n}')
        await page.getByTestId('run').click()
        await expect(summary(page)).toHaveText('Syntax hatası, Satır 3')

        await writeCode(page, 'function twoSum(nums, target) {\n  const a = null\n\n  return a.length\n}')
        await page.getByTestId('run').click()
        await expect(page.getByTestId('error-text').first()).toContainText('Runtime hatası, Satır 4')
    })

    test('Python: ilk kullanımda yükleme durumu görünür, sonra çözüm ve hata satırı çalışır', async ({ page }) => {
        await openProblem(page)
        await page.getByTestId('lang-python').click()
        const status = page.getByTestId('runtime-status')
        await expect(status).toHaveAttribute('data-state', 'loading')
        await expect(status).toContainText('Python yükleniyor')
        await expect(status).toHaveAttribute('data-state', 'ready', { timeout: 60_000 })

        await writeCode(page, solution('python'))
        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('+10 XP', { timeout: 30_000 })

        await writeCode(page, 'def two_sum(nums, target):\n    x = 1\n    return x +')
        await page.getByTestId('run').click()
        await expect(summary(page)).toHaveText('Syntax hatası, Satır 3')
    })

    test('Java: yüklenir, doğru çözüm geçer, çıktı ve taslak korunur', async ({ page }) => {
        await openProblem(page)
        await page.getByTestId('lang-java').click()
        await expect(page.getByTestId('runtime-status')).toHaveAttribute('data-state', 'ready', { timeout: 60_000 })
        await expect(editor(page)).toContainText('public int[] twoSum')

        await writeCode(page, solution('java').replace('Map<Integer, Integer> seen', 'System.out.println("ödeme İşlemi ✅ " + target);\n        Map<Integer, Integer> seen'))
        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('+10 XP', { timeout: 45_000 })
        const first = page.getByTestId('test-case').first()
        await first.locator('summary').click()
        await expect(first.getByTestId('test-logs')).toHaveText('ödeme İşlemi ✅ 38')

        await page.reload()
        await expect(editor(page)).toContainText('System.out.println')
    })

    test('Java: compile hatası satırı, exception adı, bozulan imza ve sonsuz döngü ayrı gösterilir', async ({ page }) => {
        await openProblem(page)
        await page.getByTestId('lang-java').click()
        await expect(page.getByTestId('runtime-status')).toHaveAttribute('data-state', 'ready', { timeout: 60_000 })
        const body = (line: string) => `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        ${line}\n    }\n}`
        const runJava = async (code: string) => {
            await writeCode(page, code)
            await page.getByTestId('run').click()
        }

        await runJava(body('return "x";'))
        await expect(summary(page)).toHaveText('Compile hatası, Satır 3', { timeout: 45_000 })
        await expect(page.getByTestId('error-text')).toContainText('incompatible types')

        await runJava(body('return new int[]{ nums[99] };'))
        await expect(page.getByTestId('error-text').first()).toContainText('ArrayIndexOutOfBoundsException', { timeout: 45_000 })

        await runJava('class Solution {\n    public int[] baska(int[] nums) { return nums; }\n}')
        await expect(summary(page)).toContainText('Beklenen: Solution: int[] twoSum(int[], int)', { timeout: 45_000 })

        await runJava(body('while (true) { target++; }'))
        await expect(summary(page)).toContainText('Süre aşıldı', { timeout: 45_000 })

        await runJava(solution('java'))
        await expect(summary(page)).toContainText('hepsi geçti', { timeout: 60_000 })
    })

    test('Python yüklenemezse hata ve "Tekrar dene" çıkar, JavaScript çalışır', async ({ page, context }) => {
        await context.route('**/pyodide/**', (route) => route.abort())
        await openProblem(page)
        await page.getByTestId('lang-python').click()
        await expect(page.getByTestId('runtime-status')).toHaveAttribute('data-state', 'error', { timeout: 30_000 })
        await expect(page.getByTestId('runtime-retry')).toBeVisible()

        await page.getByTestId('lang-js').click()
        await writeCode(page, solution('js'))
        await page.getByTestId('run').click()
        await expect(summary(page)).toContainText('hepsi geçti')

        await context.unroute('**/pyodide/**')
        await page.getByTestId('lang-python').click()
        await expect(page.getByTestId('runtime-status')).toHaveAttribute('data-state', 'ready', { timeout: 60_000 })
    })

    test('taslak yenilemede ve dil değişiminde korunur, Sıfırla onay ister', async ({ page }) => {
        await openProblem(page)
        await writeCode(page, '// benim taslağım')
        await page.reload()
        await expect(editor(page)).toContainText('benim taslağım')

        await page.goto(`/en${TWO_SUM}`)
        await waitForAppReady(page)
        await expect(editor(page)).toContainText('benim taslağım')
        await expect(page.getByTestId('submit')).toHaveText('Submit')

        await page.getByTestId('reset').click()
        await expect(editor(page)).toContainText('benim taslağım')
        await page.getByTestId('reset-confirm').click()
        await expect(editor(page)).toContainText('Write your solution here')
    })

    test('dil düğmesi yazılmış kodu kaybettirmez', async ({ page }) => {
        await openProblem(page)
        await writeCode(page, '// düğme öncesi kod')
        await page.getByTestId('language-toggle').getByRole('button', { name: 'ENG' }).click()
        await expect(page).toHaveURL(/\/en\/advanced-algorithms\/practice\/two-sum/)
        await expect(editor(page)).toContainText('düğme öncesi kod')
    })

    test('çözümü açan kullanıcı uyarılır, soruyu tamamlar ama XP almaz', async ({ page }) => {
        await openProblem(page)
        await page.getByRole('tab', { name: 'Çözüm' }).click()
        await expect(page.getByTestId('solution-gate')).toContainText('XP kazanamazsın')
        await expect(page.getByTestId('solution')).toHaveCount(0)
        await page.getByRole('button', { name: 'Evet, çözümü aç' }).click()
        await page.getByRole('tab', { name: 'Java', exact: true }).click()
        await expect(page.getByTestId('solution')).toContainText('Map<Integer, Integer> seen')
        await page.getByRole('tab', { name: 'Python', exact: true }).click()
        await expect(page.getByTestId('solution')).toContainText('def two_sum')
        await page.getByRole('tab', { name: 'JavaScript', exact: true }).click()
        await expect(page.getByTestId('solution')).toContainText('new Map()')

        await writeCode(page, solution('js'))
        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('XP verilmedi')
        await expect(page.getByTestId('problem-status').locator('[data-status="solved"]')).toBeVisible()
        expect(await xp(page)).toBe(0)
    })

    test('soru adresi doğrudan açılır, kendi başlığını ve açıklamasını taşır', async ({ page, request }) => {
        const html = await (await request.get(`${LIST}/three-sum`)).text()
        expect(html).toContain('<title>3Sum Sorusu: Tarayıcıda Çöz | LearnQA.dev</title>')
        expect(html).not.toContain('content="noindex')

        await openProblem(page, `${LIST}/three-sum`)
        await expect(page).toHaveTitle('3Sum Sorusu: Tarayıcıda Çöz | LearnQA.dev')
        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /toplamı sıfır olan üçlüleri/)
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://learnqa.dev${LIST}/three-sum`)
    })

    test('klavye: Esc sonra Tab editörden çıkar, sonuç canlı bölgede duyurulur', async ({ page }) => {
        await openProblem(page)
        await editor(page).click()
        await page.keyboard.press('Tab')
        await expect(editor(page)).toBeFocused()
        await page.keyboard.press('Escape')
        await page.keyboard.press('Tab')
        await expect(page.getByTestId('run')).toBeFocused()
        await page.keyboard.press('Enter')
        await expect(summary(page)).toHaveAttribute('role', 'status')
        await expect(summary(page)).toContainText('testten')
    })
})

test.describe('Algoritma pratiği — 375 px', () => {
    test.use({ viewport: { width: 375, height: 740 } })

    test('yatay kayma olmadan çözüm yazılıp gönderilir', async ({ page }) => {
        const noOverflow = async () => expect(await page.evaluate(() => {
            // body overflow-x gizli olduğu için taşan öğeyi ayrıca ara.
            const wide = [...document.querySelectorAll('main *')].filter((el) => {
                if (el.closest('.cm-scroller, pre, .sr-only')) return false
                const box = el.getBoundingClientRect()
                return box.width > 0 && box.right > window.innerWidth + 1
            })
            return { page: document.documentElement.scrollWidth <= window.innerWidth, wide: wide.map((el) => el.outerHTML.slice(0, 120)) }
        })).toEqual({ page: true, wide: [] })

        await open(page, LIST)
        await noOverflow()
        await openProblem(page)
        await noOverflow()
        await writeCode(page, solution('js'))
        await page.getByTestId('submit').click()
        await expect(summary(page)).toContainText('+10 XP')
        await noOverflow()
    })
})
