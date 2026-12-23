import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Ana sayfa — sağ üstteki "Giriş Yap" düğmesinin üstüne gelince üyelik kartı
// ("Ücretsiz üye ol, öğrenmeni kişiselleştir") düğmenin hemen altında belirir;
// fare çekilince kaybolur (kullanıcı kararı, 2026-12-23). Aynı kart sayfanın
// aşağısında da durur; bu, ziyaretçinin ona kaydırmadan ulaşmasını sağlar.

test.beforeEach(async ({ page }) => {
    // Hoş geldin kartı kapalı: burada ölçülen, üyelik kartının konumu.
    await page.addInitScript(() => localStorage.setItem('learnqa_onboarding_seen', 'true'));
});

test.describe('Ana sayfa — Giriş Yap üstünde üyelik kartı', () => {
    test('fare üstüne gelince açılır, karta geçince açık kalır, çekilince kapanır', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto('/');
        await waitForAppReady(page);

        const promo = page.getByTestId('nav-login-promo');
        // Üstüne gelinmeden sayfada gizli bir kopya durmaz.
        await expect(promo).toHaveCount(0);

        await page.getByTestId('nav-login').hover();
        await expect(promo).toHaveAttribute('data-open', 'true');
        await expect(promo).toContainText(/Ücretsiz üye ol/);
        await expect(promo).toContainText(/Kaldığın yeri kaydet/);

        // Okunabilirlik: kartın dört kenarı da ekranın içinde.
        const box = (await promo.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(1280);
        expect(box.y + box.height).toBeLessThanOrEqual(800);

        // Düğmeden karta inerken kapanmamalı (aradaki boşluk dahil).
        await page.mouse.move(box.x + box.width / 2, box.y + 60, { steps: 8 });
        await page.waitForTimeout(400);
        await expect(promo).toHaveAttribute('data-open', 'true');
        // Kartın üstünde başka bir katman yok: tıklanacak düğme en üstte.
        const cta = page.getByTestId('nav-login-promo-cta');
        const ctaBox = (await cta.boundingBox())!;
        const topmost = await page.evaluate(
            ([x, y]) => document.elementFromPoint(x, y)?.closest('[data-testid]')?.getAttribute('data-testid'),
            [ctaBox.x + ctaBox.width / 2, ctaBox.y + ctaBox.height / 2],
        );
        expect(topmost).toBe('nav-login-promo-cta');

        // Fare çekilince kapanır.
        await page.mouse.move(200, 700, { steps: 5 });
        await expect(promo).toHaveAttribute('data-open', 'false');
        await expect(promo).toBeHidden();
    });

    test('kartın düğmesi giriş sayfasına götürür', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('nav-login').hover();
        await page.getByTestId('nav-login-promo-cta').click();
        await expect(page).toHaveURL(/\/login$/);
    });

    test('klavyeyle odaklanınca açılır, Escape kapatır', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('nav-login').focus();
        const promo = page.getByTestId('nav-login-promo');
        await expect(promo).toHaveAttribute('data-open', 'true');
        await page.keyboard.press('Escape');
        await expect(promo).toHaveAttribute('data-open', 'false');
    });
});

test('açık temada "Giriş Yap" düğmesi beyaz başlıkta okunur', async ({ page }) => {
    // Önceden düğme ders sayfalarının koyu başlığına göre boyanıyordu: beyaz
    // yazı + yarı saydam beyaz zemin. Ana sayfanın beyaz başlığında yazı
    // tamamen kayboluyor, yalnızca 🔑 görünüyordu.
    await page.addInitScript(() => localStorage.setItem('darkMode', 'false'));
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await waitForAppReady(page);
    const bg = await page.getByTestId('nav-login').evaluate((el) => getComputedStyle(el).backgroundColor);
    // rgb(a) bileşenlerinden parlaklık: beyaz yazının okunması için zemin koyu olmalı.
    const [r, g, b, a = 1] = bg.match(/[\d.]+/g)!.map(Number);
    expect(a, `zemin saydam: ${bg}`).toBeGreaterThan(0.9);
    expect((0.299 * r + 0.587 * g + 0.114 * b), `zemin çok açık: ${bg}`).toBeLessThan(160);
});

test.describe('Ana sayfa — dokunmatik cihazda', () => {
    test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

    test('dokunma doğrudan giriş sayfasına götürür', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('nav-login').tap();
        await expect(page).toHaveURL(/\/login$/);
    });
});
