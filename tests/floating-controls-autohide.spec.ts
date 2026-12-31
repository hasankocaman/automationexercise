import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Telefonda sağ alttaki yüzen düğmeler okunan metnin ve kod editörünün üstüne
// biniyordu. `toBeVisible()` opacity:0 öğeyi de görünür sayar; bu yüzden
// parmağın gerçekten NEYE değeceği elementFromPoint ile ölçülür.
const PHONE = { width: 375, height: 740 };
const LESSON = ['chat-widget-toggle', 'comments-widget-toggle', 'back-to-top-btn', 'roadmap-btn', 'save-progress-btn'];

const touchable = (page: Page, ids: string[]) => page.evaluate((list) => list.filter((id) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const shell = el.closest('[data-floating]');
    return getComputedStyle(shell ?? el).opacity === '1'
        && !!document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest(`[data-testid="${id}"]`);
}), ids);

async function open(page: Page, path: string, viewport = PHONE) {
    await page.setViewportSize(viewport);
    await page.goto(path);
    await waitForAppReady(page, { timeout: 30_000 });
}

test('telefonda aşağı kaydırınca beş düğme de çekilir, yukarı kaydırınca döner', async ({ page }) => {
    await open(page, '/sql');
    await expect.poll(() => touchable(page, LESSON)).toEqual(LESSON);

    await page.mouse.wheel(0, 900);
    await expect.poll(() => touchable(page, LESSON)).toEqual([]);

    await page.mouse.wheel(0, -150);
    await expect.poll(() => touchable(page, LESSON)).toEqual(LESSON);

    // Geri gelen düğme çalışır: tek dokunuşla yol haritası açılır.
    await page.getByTestId('roadmap-btn').click();
    await expect(page.getByTestId('roadmap-panel')).toBeVisible();
});

test('telefonda kod yazarken düğmeler editörü örtmez', async ({ page }) => {
    await open(page, '/advanced-algorithms/practice/two-sum');
    const ids = LESSON.filter((id) => id !== 'save-progress-btn');
    const editor = page.locator('.cm-content');
    await editor.scrollIntoViewIfNeeded();
    await editor.click();
    await expect.poll(() => touchable(page, ids)).toEqual([]);
    // Yazarken yukarı kaydırmak da düğmeleri editörün önüne getirmez.
    await page.mouse.wheel(0, -150);
    await page.waitForTimeout(400);
    expect(await touchable(page, ids)).toEqual([]);
});

test('açık sohbet paneli kaydırınca kaybolmaz', async ({ page }) => {
    await open(page, '/sql');
    await page.getByTestId('chat-widget-toggle').click();
    await page.mouse.move(60, 80);
    await page.mouse.wheel(0, 900);
    await expect.poll(() => touchable(page, ['back-to-top-btn'])).toEqual([]);
    expect(await touchable(page, ['chat-widget-toggle'])).toEqual(['chat-widget-toggle']);
});

test('gizliyken klavyeyle odaklanan düğme görünür olur', async ({ page }) => {
    await open(page, '/sql');
    await page.mouse.wheel(0, 900);
    await expect.poll(() => touchable(page, LESSON)).toEqual([]);
    await page.keyboard.press('Tab');
    await page.getByTestId('back-to-top-btn').focus();
    await expect.poll(() => touchable(page, LESSON)).toEqual(['back-to-top-btn']);
});

test('masaüstünde düğmeler kaydırınca yerinde kalır', async ({ page }) => {
    await open(page, '/sql', { width: 1280, height: 800 });
    await page.mouse.wheel(0, 900);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400);
    await page.waitForTimeout(400);
    expect(await touchable(page, LESSON)).toEqual(LESSON);
});
