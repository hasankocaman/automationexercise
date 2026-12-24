import { test, expect, type Page } from '@playwright/test';
import { DATA_MODULES } from '../scripts/lib/topicDataModules.mjs';
import { waitForAppReady } from './helpers/app-ready';

// Ana sayfa araması — dizin build sırasında üretilir (scripts/build-search-index.mjs)
// ve YALNIZCA arama açılınca indirilir.
//
// Bu dosyanın ilk testi asıl korumadır: arama modülü eskiden 28 ders veri
// dosyasını statik import ediyordu ve ana sayfayı açan her ziyaretçi, aramaya
// hiç dokunmasa bile ~12 MB JavaScript indiriyordu (mobil emülasyonda ana
// sayfanın kullanılabilir hâle gelmesi 7,3 sn sürüyordu). Bir bileşen ders veri
// dosyasını ana sayfaya yeniden statik bağlarsa hiçbir build kapısı kırılmaz;
// sayfa yalnızca sessizce yavaşlar. Bunu yakalayan tek şey bu test.

// Vite, her ders veri modülünü kendi adıyla ayrı bir parçaya böler
// (assets/seleniumData-<hash>.js). Liste tek kaynaktan okunur: yeni bir ders
// sayfası eklendiğinde bu test onu da kendiliğinden kapsar.
const LESSON_DATA_NAMES = Object.values(DATA_MODULES)
    .map((config) => config.file.split('/').pop()!.replace(/\.js$/, ''));
const LESSON_DATA_CHUNK = new RegExp(`/assets/(?:${LESSON_DATA_NAMES.join('|')})-[\\w-]+\\.js$`);

function collectRequests(page: Page): string[] {
    const paths: string[] = [];
    page.on('request', (request) => paths.push(new URL(request.url()).pathname));
    return paths;
}

test.describe('Ana sayfa araması', () => {
    test('ana sayfa açılışı arama dizinini ve ders veri dosyalarını İNDİRMEZ', async ({ page }) => {
        const requested = collectRequests(page);

        await page.goto('/');
        await waitForAppReady(page);
        // Geç tetiklenen yüklemeler de sayılsın (boşta bekleyen import'lar vb.).
        await page.waitForLoadState('networkidle');

        expect(LESSON_DATA_NAMES.length, 'ders veri modülü listesi boş okundu').toBeGreaterThan(20);
        expect(requested.filter((path) => path.startsWith('/search-index/'))).toEqual([]);
        expect(requested.filter((path) => LESSON_DATA_CHUNK.test(path))).toEqual([]);
    });

    test('arama açılınca dizin iner; sonuç eşleşmeyi vurgular ve sekmenin kendi adresine götürür', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);

        const indexResponse = page.waitForResponse((response) => response.url().endsWith('/search-index/tr.json'));
        await page.getByTestId('home-search-button').click();
        expect((await indexResponse).ok()).toBe(true);

        await page.getByTestId('home-search-input').fill('dockerfile');
        const result = page.getByTestId('home-search-result').filter({ hasText: '📝 Dockerfile' }).first();
        await expect(result).toBeVisible();
        await expect(result.locator('mark')).toHaveText(/dockerfile/i);

        await result.click();
        await expect(page).toHaveURL(/\/docker\/dockerfile$/);
        await waitForAppReady(page);
        await expect(page.getByRole('heading', { name: /Dockerfile/ }).first()).toBeVisible();
    });

    test('Türkçe karakter ve büyük harf farkı aramayı bozmaz', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('home-search-button').click();

        // Türkçe klavyesi olmayan kullanıcı "gorsel" yazar; "görsel" bulunmalı.
        await page.getByTestId('home-search-input').fill('gorsel');
        await expect(page.getByTestId('home-search-result').first().locator('mark')).toHaveText(/^görsel$/i);

        // "İ" küçültülünce iki karaktere açılır; eşleşme ve vurgu kaymamalı.
        // (Düzenli ifadenin `i` bayrağı İ↔i eşlemesini yapmaz, ikisi açıkça yazılır.)
        await page.getByTestId('home-search-input').fill('İSTEK');
        await expect(page.getByTestId('home-search-result').first().locator('mark')).toHaveText(/^[iİ]stek$/i);
    });

    test('EN modda İngilizce dizin yüklenir ve sonuç /en altındaki sekmeye gider', async ({ page }) => {
        await page.goto('/en/');
        await waitForAppReady(page);

        const indexResponse = page.waitForResponse((response) => response.url().endsWith('/search-index/en.json'));
        await page.getByTestId('home-search-button').click();
        expect((await indexResponse).ok()).toBe(true);

        await page.getByTestId('home-search-input').fill('wait strategies');
        const result = page.getByTestId('home-search-result').filter({ hasText: 'Wait Strategies' }).first();
        await expect(result).toBeVisible();
        await result.click();
        await expect(page).toHaveURL(/\/en\/selenium\/wait-strategies$/);
    });

    test('dizin inemezse hata ve "tekrar dene" gösterilir; tekrar deneme aramayı açar', async ({ browser }) => {
        // Servis çalışanı kapalı: page.route, servis çalışanının ele aldığı
        // isteği kesemez — kesilmesi gereken istek dizinin kendisi.
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();
        let failNext = true;
        await page.route('**/search-index/**', (route) => (failNext
            ? route.fulfill({ status: 503, body: '' })
            : route.continue()));

        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('home-search-button').click();

        const status = page.getByTestId('home-search-status');
        await expect(status).toContainText('Arama yüklenemedi');

        failNext = false;
        await status.getByRole('button', { name: 'Tekrar dene' }).click();
        await page.getByTestId('home-search-input').fill('dockerfile');
        await expect(page.getByTestId('home-search-result').first()).toBeVisible();

        await context.close();
    });
});
