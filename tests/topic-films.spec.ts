import { test, expect, Page } from '@playwright/test'
import { TOPIC_FILMS } from '../src/data/topicFilms.js'
import { waitForAppReady } from './helpers/app-ready'

// Konu filmleri: public/films/player.html içinde canlı çizilir (MP4 değildir).
const openPlayer = async (page: Page, film: string, lang: string) => {
  await page.goto(`/films/player.html?s=${film}&lang=${lang}`)
  await expect(page.locator('html')).toHaveAttribute('data-ready', '1')
}

for (const key of Object.keys(TOPIC_FILMS)) {
  test(`film ${key}: iki dilde baştan sona hatasız çizilir, sorusu tutarlı`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    for (const lang of ['tr', 'en']) {
      await openPlayer(page, key.replace('/', '--'), lang)
      const film = await page.evaluate(() => {
        const w = window as any
        const wide: string[] = []
        for (let v = 0; v <= w.DURATION; v += 0.25) {
          w.seek(v)
          // Altyazı tek satırdır: sahneden taşan metin kesilir.
          const cap = document.querySelector('#cap .txt') as HTMLElement
          if (cap.scrollWidth > 1700 && !wide.includes(cap.textContent!)) wide.push(cap.textContent!)
        }
        return { duration: w.DURATION, ask: w.ASK, wide }
      })
      expect(film.wide, 'sığmayan altyazı').toEqual([])
      const [at, question, options, right, why] = film.ask
      expect(at).toBeGreaterThan(3)
      expect(at).toBeLessThan(film.duration)
      expect(question && why).toBeTruthy()
      expect(options).toHaveLength(3)
      expect(options[right]).toBeTruthy()

      // En dar telefon çerçevesinde soru ve açıklaması kesilmeden sığar.
      await page.setViewportSize({ width: 280, height: 260 })
      await page.locator('#hit').click()
      await page.locator('#bar').fill(String(Number((at - 0.1).toFixed(2))))
      const ask = page.locator('#ask')
      await expect(ask).toBeVisible()
      const cut = () => ask.evaluate((n) => {
        const kids = [...n.querySelectorAll('p, button, span')].filter((k) => k.getClientRects().length)
        return kids.filter((k) => { const r = k.getBoundingClientRect(); return r.top < 0 || r.left < 0 || r.right > innerWidth || r.bottom > innerHeight }).map((k) => k.textContent)
      })
      expect(await cut(), 'sığmayan soru').toEqual([])
      await ask.locator('.o button').nth((right + 1) % 3).click()
      expect(await cut(), 'sığmayan açıklama').toEqual([])
    }
    expect(errors).toEqual([])
  })
}

test('film oynar, ortada durup sorar, yanlış cevabı açıklar ve devam eder', async ({ page }) => {
  await page.goto('/sql/sql-joins')
  await waitForAppReady(page)
  await expect(page.getByTestId('topic-film')).toContainText(TOPIC_FILMS['sql/sql-joins'].tr)
  const film = page.frameLocator('[data-testid="topic-film"] iframe')
  await film.locator('html[data-ready="1"]').waitFor()
  await film.locator('#hit').click()
  await expect(film.locator('html')).toHaveClass(/playing/)
  await film.locator('#bar').fill('12.5') // sorudan hemen önce
  const ask = film.locator('#ask')
  await expect(ask).toBeVisible()
  await expect(film.locator('html')).not.toHaveClass(/playing/)
  await ask.getByRole('button', { name: '3', exact: true }).click()
  await expect(ask).toContainText('Tam değil.')
  await ask.getByRole('button', { name: 'Devam et' }).click()
  await expect(ask).toBeHidden()
  await expect(film.locator('html')).toHaveClass(/playing/)
})

test('film sayfanın dilini izler; ders girişinde film listesi doğru sekmeye götürür', async ({ page }) => {
  await page.goto('/en/docker')
  await waitForAppReady(page)
  await page.getByTestId('lesson-film-list').getByRole('link').first().click()
  await expect(page).toHaveURL(/\/en\/docker\/networks$/)
  await expect(page.locator('[data-testid="topic-film"] iframe')).toHaveAttribute('src', /s=docker--networks&lang=en/)
})

test('dar ekranda altyazı gerçek boyutlu şeritte görünür', async ({ page }) => {
  await page.setViewportSize({ width: 343, height: 318 })
  await openPlayer(page, 'sql--sql-joins', 'tr')
  await page.locator('#hit').click()
  await page.locator('#bar').fill('6')
  const sub = page.locator('#sub')
  await expect(sub).toHaveText(/Yalnız iki tarafta da/)
  const box = (await sub.boundingBox())!
  expect(box.y).toBeGreaterThanOrEqual(193)
  expect(box.y + box.height).toBeLessThanOrEqual(270)
})

test('uzun açıklama katlı gelir, istenince açılır', async ({ page }) => {
  await page.goto('/what-is-testing/smoke-and-sanity-testing')
  await waitForAppReady(page)
  const rest = page.getByTestId('folded-rest').first()
  await expect(rest).toBeHidden()
  expect((await rest.textContent())!.length).toBeGreaterThan(100) // metin DOM'da durur
  await page.getByTestId('fold-toggle').first().click()
  await expect(rest).toBeVisible()
})
