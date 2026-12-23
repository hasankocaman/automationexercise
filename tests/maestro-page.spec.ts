import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// /maestro — sayfanın kendine özgü davranışları.
// Genel sekme/düğme denetimi topic-pages-ui.spec.ts'de, EN sızıntı taraması
// i18n-content-toggle.spec.ts'de koşar; burası yalnızca bu sayfaya özgü olanı
// doğrular: ilk sekmedeki film ve banner'daki `maestro test` konsolu.
//
// Konsol için görünürlük değil DAVRANIŞ doğrulanır (CLAUDE.md §23.24): komut
// yazılır, çıktının sonucu ölçülür ve sayfa hatası sayacının sıfır kaldığı
// iddia edilir.

test.describe('/maestro sayfası', () => {
    test('ilk sekmede (Neden Maestro?) film render olur', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await page.goto('/maestro');
        await waitForAppReady(page, { timeout: 30_000 });
        await page.getByRole('button', { name: /Why Maestro\?|Neden Maestro\?/ }).first().click();

        const block = page.getByTestId('video-scene-block');
        await block.scrollIntoViewIfNeeded();
        await expect(block).toBeVisible();
        await expect(page.getByTestId('video-scene-caption')).not.toBeEmpty();

        await context.close();
    });

    test('konsol: maestro test komutu flow\'u koşar ve Passed özeti basar', async ({ page }) => {
        const pageErrors: string[] = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));

        await page.goto('/maestro');
        await waitForAppReady(page);

        const input = page.getByTestId('maestro-console-input');
        const output = page.getByTestId('maestro-console-output');
        await input.fill('maestro test login.yaml');
        await input.press('Enter');

        // Dört komut satırı 380 ms arayla basılır; özet en sonda gelir.
        await expect(output).toContainText('[Passed] login', { timeout: 10_000 });
        await expect(output).toContainText('Launch app');
        expect(pageErrors).toEqual([]);
    });

    test('konsol: tanınmayan komutta ne yazılabileceğini söyler', async ({ page }) => {
        await page.goto('/maestro');
        await waitForAppReady(page);

        const input = page.getByTestId('maestro-console-input');
        await input.fill('gradle test');
        await input.press('Enter');

        await expect(page.getByTestId('maestro-console-output')).toContainText('maestro test login.yaml');
        await expect(page.getByTestId('maestro-console-output')).not.toContainText('[Passed]');
    });

    test('/en/maestro İngilizce başlık ve konsol metniyle açılır', async ({ page }) => {
        await page.goto('/en/maestro');
        await waitForAppReady(page);

        await expect(page.getByRole('button', { name: /Why Maestro\?/ }).first()).toBeVisible();
        await expect(page.getByTestId('maestro-console-output')).toContainText('Welcome to the Maestro console');
    });
});
