import { test, expect } from '@playwright/test'
import { LESSON_VIDEOS } from '../src/data/lessonVideos.js'
import { waitForAppReady } from './helpers/app-ready'
import { stubPlausible, recordedEvents } from './helpers/analytics'

// Playwright'ın Chromium'u H.264 çözemez: gerçek oynatma yerine play() çağrısı
// ve dosyaların yayınlandığı doğrulanır.
const recordPlays = () => {
  const w = window as unknown as { plays: string[] }
  w.plays = []
  HTMLMediaElement.prototype.play = function () { w.plays.push(this.getAttribute('src') || ''); return Promise.resolve() }
}
const plays = (page: import('@playwright/test').Page) => page.evaluate(() => (window as unknown as { plays: string[] }).plays)

test.describe('ana sayfa video şeridi', () => {
  test('6 ders gösterir, "Tüm videolar" hepsini açar', async ({ page }) => {
    await page.goto('/')
    await waitForAppReady(page)
    const strip = page.getByTestId('home-video-strip')
    await expect(strip.getByRole('link')).toHaveCount(6)
    await page.getByTestId('home-video-toggle').click()
    await expect(strip.getByRole('link')).toHaveCount(Object.keys(LESSON_VIDEOS).length)
  })

  for (const [prefix, lang] of [['', 'tr'], ['/en', 'en']]) {
    test(`${lang}: karta tıklayınca ders açılır ve kendi dilindeki video başlar`, async ({ page }) => {
      await page.addInitScript(recordPlays)
      await stubPlausible(page)
      await page.goto(prefix || '/')
      await waitForAppReady(page)
      await page.getByTestId('home-video-java').click()
      await expect(page).toHaveURL(new RegExp(`${prefix}/java/?$`))
      await expect(page.getByTestId('lesson-video')).toBeVisible()
      await expect.poll(() => plays(page)).toEqual([`/videos/java-intro-${lang}.mp4`])
      expect((await recordedEvents(page)).some((e) => e.name === 'home_video_click' && e.props.lesson === 'java')).toBe(true)
    })
  }

  test('geniş ekranda şerit solda dikey durur, üstüne gelince aşağı kayar', async ({ page }) => {
    await page.setViewportSize({ width: 1884, height: 870 })
    await page.goto('/')
    await waitForAppReady(page)
    const rail = page.getByTestId('home-video-rail')
    await expect(rail).toBeVisible()
    await expect(page.getByTestId('home-video-strip')).toHaveCount(0)
    // İçeriğin üstüne binmemeli.
    const content = await page.locator('#choose-path').boundingBox()
    const box = (await rail.boundingBox())!
    expect(box.x + box.width).toBeLessThanOrEqual(content!.x + 1)

    const cards = rail.locator('a:not([aria-hidden])')
    const before = await cards.evaluateAll((a) => a.map((x) => x.getAttribute('data-testid')))
    await page.mouse.move(box.x + 100, box.y + 260)
    // Aşağı kayma: üstten yeni ders girer, ilk kart ikinci sıraya iner.
    await expect(cards.nth(1)).toHaveAttribute('data-testid', before[0]!)
    expect(before).not.toContain(await cards.first().getAttribute('data-testid'))

    await page.getByTestId('home-video-rail-all').click()
    await expect(page.getByTestId('home-video-strip').getByRole('link')).toHaveCount(Object.keys(LESSON_VIDEOS).length)
  })

  test('derse doğrudan gelince video kendiliğinden başlamaz', async ({ page }) => {
    await page.addInitScript(recordPlays)
    await page.goto('/java')
    await waitForAppReady(page)
    await expect(page.getByTestId('lesson-video')).toBeVisible()
    expect(await plays(page)).toEqual([])
  })

  test('her dersin kapağı ve önizlemesi iki dilde yayında', async ({ page }) => {
    const missing: string[] = []
    for (const slug of Object.keys(LESSON_VIDEOS)) for (const lang of ['tr', 'en']) for (const [file, type] of [[`thumb-${lang}.jpg`, 'image/jpeg'], [`preview-${lang}.mp4`, 'video/mp4']]) {
      const res = await page.request.head(`/videos/${slug}-${file}`)
      if (!res.ok() || !res.headers()['content-type']?.includes(type)) missing.push(`${slug}-${file}`)
    }
    expect(missing).toEqual([])
  })
})
