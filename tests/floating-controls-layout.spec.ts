import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Ders sayfalarının sabit kontrolleri iki yerde birbirini örtüyordu:
// 1) Mobilde başlıktaki uzun "← QA Learning Platform Ana Sayfasına Dön" düğmesi
//    (315 px) dil/giriş/tema/odak düğmelerini ekranın DIŞINA itiyordu — görünür
//    sayılıyorlardı ama dokunulamıyordu.
// 2) 24 sayfanın yuvarlak ilerleme göstergesi sağ alttaki Topluluk ve "kaldığın
//    yeri kaydet" düğmelerinin üstüne biniyordu; kaydet düğmesi de Topluluk'u örtüyordu.
// `toBeVisible()` bunların hiçbirini görmez: konum ölçülmelidir.

const FLOATING = [
    'chat-widget-toggle',
    'save-progress-btn',
    'comments-widget-toggle',
    'back-to-top-btn',
    'roadmap-btn',
    'ocean-progress',
];

type Box = { id: string; x: number; y: number; right: number; bottom: number };

async function floatingBoxes(page: Page): Promise<Box[]> {
    return page.evaluate((ids) => ids.flatMap((id) => {
        const el = document.querySelector(`[data-testid="${id}"]`);
        if (!el || getComputedStyle(el).display === 'none') return [];
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return [];
        return [{ id, x: r.x, y: r.y, right: r.right, bottom: r.bottom }];
    }), FLOATING);
}

function overlaps(a: Box, b: Box) {
    return a.x < b.right && b.x < a.right && a.y < b.bottom && b.y < a.bottom;
}

for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    test(`/docker — ${viewport.width}px: sabit düğmeler birbirini örtmez`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/docker');
        await waitForAppReady(page);
        await page.mouse.wheel(0, 1200);

        const boxes = await floatingBoxes(page);
        // Topluluk ve kaydet düğmeleri her iki genişlikte de ekranda olmalı
        expect(boxes.map((b) => b.id)).toEqual(expect.arrayContaining(['chat-widget-toggle', 'save-progress-btn']));

        const clashes: string[] = [];
        for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
                if (overlaps(boxes[i], boxes[j])) clashes.push(`${boxes[i].id} × ${boxes[j].id}`);
            }
        }
        expect(clashes, 'üst üste binen sabit düğmeler').toEqual([]);
    });
}

test('/docker — 390px: başlıktaki her kontrol ekranın içinde', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/docker');
    await waitForAppReady(page);

    const outside = await page.evaluate(() => {
        const header = document.querySelector('header');
        if (!header) return ['header yok'];
        return [...header.querySelectorAll('button')].flatMap((b) => {
            const r = b.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return []; // bilerek gizlenenler (md:block)
            return r.right > window.innerWidth + 0.5 || r.x < -0.5 ? [`${b.textContent?.trim()} (${Math.round(r.x)}-${Math.round(r.right)})`] : [];
        });
    });
    expect(outside, 'ekran dışında kalan başlık düğmeleri').toEqual([]);

    // Dil, tema ve odak düğmelerine dokunulabilmeli — kutusu ekranda olmak yetmez
    await expect(page.getByTestId('language-toggle').getByRole('button', { name: 'TR' })).toBeInViewport();
    await expect(page.getByTestId('dark-mode-toggle')).toBeInViewport();
    await expect(page.getByTestId('focus-mode-toggle')).toBeInViewport();
});
