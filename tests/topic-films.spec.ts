import { readFileSync } from 'node:fs'
import { test, expect, Page } from '@playwright/test'
import { SITE_FILMS, TOPIC_FILMS } from '../src/data/topicFilms.js'
import { waitForAppReady } from './helpers/app-ready'

// Konu filmleri: public/films/player.html içinde canlı çizilir (MP4 değildir).
const openPlayer = async (page: Page, film: string, lang: string) => {
  await page.goto(`/films/player.html?s=${film}&lang=${lang}`)
  await expect(page.locator('html')).toHaveAttribute('data-ready', '1')
}
// Tempoyu anlatıcı belirler: çubuk sahne zamanını değil izleme zamanını gösterir.
const beforeAsk = (askAt: number) => String(Number((Math.floor(askAt * 20) / 20 - 0.1).toFixed(2)))

for (const key of Object.keys({ ...TOPIC_FILMS, ...SITE_FILMS })) {
  test(`film ${key}: iki dilde baştan sona hatasız çizilir, sorusu tutarlı`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    for (const lang of ['tr', 'en']) {
      await openPlayer(page, key.replace('/', '--'), lang)
      const film = await page.evaluate((lang) => {
        const w = window as any
        const wide: string[] = []
        for (let v = 0; v <= w.DURATION; v += 0.25) {
          w.seek(v)
          // Altyazı tek satırdır: sahneden taşan metin kesilir.
          const cap = document.querySelector('#cap .txt') as HTMLElement
          if (cap.scrollWidth > 1700 && !wide.includes(cap.textContent!)) wide.push(cap.textContent!)
        }
        return { duration: w.DURATION, ask: w.ASK, wide, askAt: w.ASK_AT, total: w.TOTAL, end: w.sceneAt(w.TOTAL), askScene: w.sceneAt(w.ASK_AT), said: w.VT[lang].said }
      }, lang)
      expect(film.wide, 'sığmayan altyazı').toEqual([])
      const [at, question, options, right, why] = film.ask
      expect(at).toBeGreaterThan(3)
      expect(at).toBeLessThan(film.duration)
      expect(question && why).toBeTruthy()
      expect(options).toHaveLength(3)
      // Zaman çizelgesi sahnenin sonuna ulaşır; soru, sürmekte olan bir cümleyi kesmez.
      expect(film.end).toBeCloseTo(film.duration, 0)
      expect(film.askScene).toBeCloseTo(at, 1)
      expect(film.said.filter(([p, len]: number[]) => p < film.askAt - 0.01 && p + len > film.askAt + 0.05)).toEqual([])
      expect(film.said.at(-1)[0] + film.said.at(-1)[1]).toBeLessThanOrEqual(film.total)
      expect(options[right]).toBeTruthy()

      // En dar telefon çerçevesinde soru ve açıklaması kesilmeden sığar.
      await page.setViewportSize({ width: 280, height: 260 })
      await page.locator('#hit').click()
      await page.locator('#bar').fill(beforeAsk(film.askAt))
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

// Deneme alanı: 3D filmin parçaları izleyenin eline geçer. Her görev, sahnedeki çözümüyle gerçekten çözülür.
const labs = Object.keys(TOPIC_FILMS).filter((k) => /^  lab: \{/m.test(readFileSync(`public/films/scenes/${k.replace('/', '--')}.js`, 'utf8')))
for (const key of labs) {
  test(`deneme alanı ${key}: görevler iki dilde çözülür, telefonda sığar`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    for (const lang of ['tr', 'en']) {
      await page.setViewportSize(lang === 'tr' ? { width: 960, height: 540 } : { width: 267, height: 600 })
      await openPlayer(page, key.replace('/', '--'), lang)
      await page.locator('#try').click()
      const lab = page.locator('#lab')
      const goals = await page.evaluate(() => (window as any).LAB.goals.map((g: any[]) => g[2]))
      const ctl: any[][] = await page.evaluate(() => (window as any).LAB.ctl.map((c: any[]) => c.slice(0, 3)))
      expect(goals.length).toBeGreaterThan(1)
      for (const [i, solution] of goals.entries()) {
        await expect(lab.locator('.nx'), 'görev baştan çözülmüş gelmez').toBeHidden()
        for (const [id, , type] of ctl) {
          if (!(id in solution)) continue
          const input = lab.locator(`[data-c="${id}"]`)
          if (type === 'range') await input.fill(String(solution[id]))
          else if (type === 'pick') await input.nth(solution[id]).click()
          else if ((await input.getAttribute('aria-checked')) !== String(solution[id])) await input.click()
        }
        if (await lab.locator('.go').count()) await lab.locator('.go').click()
        await expect(lab.locator('.nx')).toBeVisible({ timeout: 10000 })
        expect(await lab.locator('.lp').evaluate((n) => n.scrollWidth - n.clientWidth), 'yatay taşma').toBeLessThanOrEqual(0)
        if (i < goals.length) await lab.locator('.nx').click()
      }
      await expect(lab, 'son görevden sonra filme dönülür').toHaveCount(0)
    }
    expect(errors).toEqual([])
  })
}

test('film oynar, ortada durup sorar, yanlış cevabı açıklar ve devam eder', async ({ page }) => {
  const voice = page.waitForResponse(/\/films\/voice\/sql--sql-joins-tr\.mp3/)
  await page.goto('/sql/sql-joins')
  await waitForAppReady(page)
  await expect(page.getByTestId('topic-film')).toContainText(TOPIC_FILMS['sql/sql-joins'].tr)
  await expect(page.getByTestId('topic-film')).toContainText('yapay zekâ')
  const film = page.frameLocator('[data-testid="topic-film"] iframe')
  await film.locator('html[data-ready="1"]').waitFor()
  await film.locator('#hit').click()
  expect((await voice).ok(), 'anlatıcı sesi iner').toBeTruthy()
  await expect(film.locator('html')).toHaveClass(/playing/)
  await film.locator('#bar').fill(beforeAsk(await film.locator('html').evaluate(() => (window as any).ASK_AT)))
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
  await page.locator('#bar').fill(await page.evaluate(() => { const w = window as any; let p = 0; while (w.sceneAt(p) < 6) p += 0.05; return String(Number(p.toFixed(2))) }))
  const sub = page.locator('#sub')
  await expect(sub).toHaveText(/Yalnız iki tarafta da/)
  const box = (await sub.boundingBox())!
  expect(box.y).toBeGreaterThanOrEqual(193)
  expect(box.y + box.height).toBeLessThanOrEqual(270)
})

test('ses kapalıyken anlatım metni ekranda okunur, CC ile sesliyken de açılır', async ({ page }) => {
  await openPlayer(page, 'sql--sql-joins', 'tr')
  await page.locator('#hit').click()
  await page.locator('#pp').click()
  await page.locator('#bar').fill('1')
  const sub = page.locator('#sub')
  await expect(sub).toBeHidden()
  await page.locator('#mu').click()
  await expect(sub).toBeVisible()
  await expect(sub).toHaveText(/Üç kullanıcı var/)
  await page.locator('#mu').click()
  await expect(sub).toBeHidden()
  await page.locator('#cc').click()
  await expect(sub).toHaveText(/Üç kullanıcı var/)
})

test('yavaş bağlantıda film anlatıcıyı bekler, ilk cümle kaçmaz', async ({ page }) => {
  let release = () => {}
  const held = new Promise<void>((ok) => { release = ok })
  await page.route('**/voice/sql--sql-joins-tr.mp3', async (route) => { await held; await route.continue() })
  await openPlayer(page, 'sql--sql-joins', 'tr')
  await page.locator('#hit').click()
  await expect(page.locator('html')).toHaveClass(/wait/)
  await page.waitForTimeout(1500)
  await expect(page.locator('#bar')).toHaveValue('0')
  release()
  await expect(page.locator('html')).not.toHaveClass(/wait/)
  await expect.poll(async () => Number(await page.locator('#bar').inputValue())).toBeGreaterThan(0.5)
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

// Kendi bileşeni olan sayfa (İleri Algoritmalar) filmi hiç göstermiyordu: her derste yerinde mi?
for (const key of new Map(Object.keys(TOPIC_FILMS).filter((k) => !k.includes('~')).map((k) => [k.split('/')[0], k])).values()) {
  test(`/${key}: konu filmi sayfada, ekranda ve anlatıcısı iniyor`, async ({ page }) => {
    const voice = page.waitForResponse(/\/films\/voice\/[^/]+-tr\.mp3/)
    await page.goto(`/${key}`)
    await waitForAppReady(page)
    const frame = page.locator(`[data-testid="topic-film"] iframe[src*="s=${key.replace('/', '--')}&"]`)
    await frame.scrollIntoViewIfNeeded()
    const film = frame.contentFrame()
    await film.locator('html[data-ready="1"]').waitFor()
    await film.locator('#hit').click()
    expect((await voice).headers()['content-type']).toContain('audio')
  })
}

// Site turu: ilk kez gelen kullanıcı filmi hoş geldin kartından ve her sayfadaki 🗺️ panelinden açar.
test('site turu açılır, ses iner, harita düğmesi sihirbaza götürür', async ({ page }) => {
  await page.goto('/')
  await waitForAppReady(page)
  const voice = page.waitForResponse(/\/films\/voice\/site--tour-tr\.mp3/)
  await page.getByTestId('onboarding-tour').getByTestId('site-tour-open').click()
  const film = page.frameLocator('[data-testid="site-tour"] iframe')
  await film.locator('html[data-ready="1"]').waitFor()
  await film.locator('#hit').click()
  expect((await voice).ok(), 'anlatıcı sesi iner').toBeTruthy()
  await expect(film.locator('html')).toHaveClass(/playing/)
  await page.getByTestId('site-tour-cta').click()
  await expect(page).toHaveURL(/\/qa-mentor$/)
  await expect(page.getByTestId('site-tour')).toHaveCount(0)
})

test('site turu 🗺️ panelinden İngilizce açılır; Escape yalnız filmi kapatır', async ({ page }) => {
  await page.goto('/en/sql')
  await waitForAppReady(page)
  await page.getByTestId('roadmap-btn').click()
  await page.getByTestId('roadmap-panel').getByTestId('site-tour-open').click()
  await expect(page.locator('[data-testid="site-tour"] iframe')).toHaveAttribute('src', /lang=en/)
  await page.getByTestId('site-tour-close').focus()
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('site-tour')).toHaveCount(0)
  await expect(page.getByTestId('roadmap-panel')).toBeVisible()
})

// QA Shop turu: beş QA Shop sayfasındaki geçiş şeridinden açılır, dükkâna götürür.
test('QA Shop turu geçiş şeridinden açılır, ses iner, düğmesi dükkâna götürür', async ({ page }) => {
  await page.goto('/qa-shop-spec')
  await waitForAppReady(page)
  const voice = page.waitForResponse(/\/films\/voice\/site--qa-shop-tr\.mp3/)
  await page.getByTestId('qa-shop-gecis').getByTestId('qa-shop-tour-open').click()
  const film = page.frameLocator('[data-testid="qa-shop-tour"] iframe')
  await film.locator('html[data-ready="1"]').waitFor()
  await film.locator('#hit').click()
  expect((await voice).ok(), 'anlatıcı sesi iner').toBeTruthy()
  await expect(film.locator('html')).toHaveClass(/playing/)
  await page.getByTestId('qa-shop-tour-cta').click()
  await expect(page).toHaveURL(/\/qa-shop$/)
  await expect(page.getByTestId('qa-shop-tour')).toHaveCount(0)
})

// Bir sekmenin birden fazla filmi varsa sırayla seçilir; adım adım kurulum buna dayanır.
test('film dizisi: ikinci film seçilir, oynar, sekme değişince baştan başlar', async ({ page }) => {
  await page.goto('/maestro/setup')
  await waitForAppReady(page)
  const filmsOf = (tab: string) => Object.keys(TOPIC_FILMS).filter((k) => k.split('~')[0] === tab).length
  const series = page.getByTestId('film-series')
  await expect(series.getByRole('button')).toHaveCount(filmsOf('maestro/setup'))
  const frame = page.locator('[data-testid="topic-film"] iframe')
  await expect(frame).toHaveAttribute('src', /s=maestro--setup~map&/)
  await series.getByRole('button').nth(1).click()
  await expect(frame).toHaveAttribute('src', /s=maestro--setup~java&/)
  await expect(series.locator('[aria-current="true"]')).toHaveCount(1)
  const voice = page.waitForResponse(/maestro--setup~java-tr\.mp3/)
  await frame.scrollIntoViewIfNeeded()
  const film = frame.contentFrame()
  await film.locator('html[data-ready="1"]').waitFor()
  await film.locator('#hit').click()
  expect((await voice).headers()['content-type']).toContain('audio')
  await page.goto('/maestro/setup?film=3')
  await expect(frame).toHaveAttribute('src', /s=maestro--setup~emulator&/)
  await page.goto('/maestro/selectors')
  await expect(frame).toHaveAttribute('src', /s=maestro--selectors&/)
  await expect(series.getByRole('button')).toHaveCount(filmsOf('maestro/selectors'))
})
