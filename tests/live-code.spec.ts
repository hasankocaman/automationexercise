import { readdirSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { waitForAppReady } from './helpers/app-ready'

// Canlı Kod: her satırın etkisi yandaki uygulamada görünür. Veri tutarlılığını scripts/check-live-code.mjs denetler;
// burada her ders bir dilde, telefon ve masaüstünde, bütün değişkenleriyle gerçekten çizilir.
const files = readdirSync('src/data/liveCode').map((f) => f.replace('.js', ''))
files.forEach((lesson, i) => {
  test(`canlı kod /${lesson}: her değişken sonuca varır, taşmaz`, async ({ page }) => {
    const en = i % 2 === 1
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize(i % 3 === 0 ? { width: 375, height: 800 } : { width: 1280, height: 900 })
    const scenes = (await import(`../src/data/liveCode/${lesson}.js`)).default((tr: string, e: string) => (en ? e : tr))
    test.setTimeout(30_000 + Object.keys(scenes).length * 25_000)
    for (const [tab, scene] of Object.entries<any>(scenes)) {
      await page.goto(`${en ? '/en' : ''}/${lesson}/${tab}`)
      await waitForAppReady(page)
      // İleri Algoritmalar'da bütün bölümler tek sayfadadır, panel başlığıyla ayrılır.
      const live = page.getByTestId('live-code').filter({ hasText: scene.title })
      await expect(live).toContainText(scene.title)
      for (const [v, variant] of scene.variants.entries()) {
        await live.getByTestId('lc-variant').nth(v).click()
        // Değişken seçilince panel kendi oynar; son satıra tıklamak hem onu durdurur hem sonuca götürür.
        await live.locator('ol button').last().click()
        const state = variant.lines.reduce((s: any, l: any) => ({ ...s, ...(typeof l.do === 'function' ? l.do(s) : l.do) }), scene.init)
        await expect(live).toHaveAttribute('data-result', state.result[0])
        await expect(live).toContainText(state.result[1].replace(/\s+/g, ' '))
      }
      expect(await live.evaluate((n) => [n, ...n.querySelectorAll('.lc-code, .lc-win')].filter((k) => k.scrollWidth > k.clientWidth + 1).map((k) => k.className)), `${tab}: yatay taşma`).toEqual([])
    }
    expect(errors).toEqual([])
  })
})

test('canlı kod: satır yazılınca sayfa değişir, geri alınınca eski hâline döner', async ({ page }) => {
  await page.goto('/playwright/basic-actions')
  await waitForAppReady(page)
  const live = page.getByTestId('live-code')
  await expect(live).toContainText('about:blank')
  await live.getByTestId('lc-play').click()
  // İlk satır harf harf yazılır, bitince tarayıcı giriş sayfasını açar.
  await expect(live.locator('.lc-win')).toContainText('https://shop.test/login')
  await expect(live).toHaveAttribute('data-step', /[2-5]/)
  await expect(live.locator('.lc-win')).toContainText('ece@shop.test')
  await live.getByRole('button', { name: /^1\. satıra kadar çalıştır/ }).click()
  await expect(live).toHaveAttribute('data-step', '1')
  await expect(live.locator('.lc-win')).not.toContainText('ece@shop.test')
})
