import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Ana sayfadaki API simülasyonu — sahte API (MSW servis çalışanı) artık
// uygulama açılışında DEĞİL, bu bölüm açılınca başlar (src/mocks/startMockWorker.js).
//
// Eskiden çalışan render'dan önce, her sayfada başlatılıyordu: ilk ziyarette
// hiçbir sayfa servis çalışanı kaydı bitmeden açılmıyordu ve çalışanın etkin
// olduğu sayfada her dosya indirmesi ana iş parçacığına uğruyordu. Bu dosya
// iki yönü birden korur:
//  1. Açılışta servis çalışanı KAYDEDİLMEZ (biri main.jsx'e geri koyarsa kırılır).
//  2. Bölüm açılınca sahte API gerçekten cevap verir (geç başlatma, ilk isteği
//     kaçırmaz).

async function registrations(page: import('@playwright/test').Page): Promise<number> {
    return page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length);
}

test('sahte API açılışta başlamaz; API simülasyonu açılınca başlar ve cevap verir', async ({ page }) => {
    await page.goto('/');
    await waitForAppReady(page);
    await page.waitForLoadState('networkidle');
    expect(await registrations(page), 'ana sayfa açılışında servis çalışanı kaydedildi').toBe(0);

    await page.getByRole('button', { name: 'UI Oyun Alanı', exact: true }).click();
    await page.getByTestId('nav-api').click();
    await expect(page.getByTestId('api-simulation-title')).toBeVisible();

    await page.getByRole('button', { name: 'GET /productsList' }).click();
    // "Blue Top" kartın açıklamasında da geçer; kanıt CEVAP GÖVDESİNDEKİ JSON'dur.
    // Sahte API cevap vermeseydi istek gerçek ağa gider, 404/HTML döner ve bu
    // gövde hiç oluşmazdı.
    await expect(page.locator('pre', { hasText: '"responseCode": 200' })).toBeVisible();
    await expect(page.locator('pre', { hasText: '"name": "Blue Top"' })).toBeVisible();
    expect(await registrations(page)).toBe(1);
});
