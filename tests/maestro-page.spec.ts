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

    // Her sekmenin kendi filmi, kendi bölüm adresinde render olur. Başlığın
    // bir parçası doğrulanır: yanlış sekmenin filmi açılsa test düşer.
    // Mülakat sekmesi bilerek dışarıda: içeriği quiz kilidinin arkasındadır.
    const TAB_FILMS: Array<[string, RegExp]> = [
        ['setup', /Kurulum Teşhisi: Kırmızı İlk Koşumdan Yeşile/],
        ['setup-on-macos', /Bir Dokunuşun İki Yolu/],
        ['your-first-test', /Boş Dosyadan Yeşil Teste/],
        ['flow-anatomy', /Flow Satır Satır: Fail-Fast Ne Demek/],
        ['selectors', /Aynı Metin İki Yerde: Yanlış Ürün Nasıl Silinir/],
        ['waiting-and-flakiness', /12 Saniyelik Açılış Ekranı/],
        ['example-flows', /Her Örnekte Aynı Üç Hareket/],
        ['subflows-params-conditions', /Giriş Ekranı Değişti/],
        ['workspace-tags-and-reports', /Aynı Klasör, İki Koşum/],
        ['emulator-docker-and-kvm', /Emülatör Pipeline'da Açılmıyor/],
        ['maestro-on-browserstack', /Üç İstek, Bir Build/],
        ['maestro-in-a-java-repo-adapter', /Aynı Test Sınıfı, İki Hedef/],
        ['pipeline-azure-allure-grafana', /Bir Gece Koşumu, Tek XML, Üç Hedef/],
        ['troubleshooting', /Kırmızı Bir Koşum: Sorun Hangi Katmanda/],
    ];

    for (const [slug, title] of TAB_FILMS) {
        test(`/maestro/${slug} sekmesinde film render olur`, async ({ browser }) => {
            test.setTimeout(60_000);
            const context = await browser.newContext({ serviceWorkers: 'block' });
            const page = await context.newPage();

            await page.goto(`/maestro/${slug}`);
            await waitForAppReady(page, { timeout: 30_000 });

            const block = page.getByTestId('video-scene-block').first();
            await block.scrollIntoViewIfNeeded();
            await expect(block).toBeVisible();
            await expect(block).toContainText(title);
            await expect(block.getByTestId('video-scene-caption')).not.toBeEmpty();

            await context.close();
        });
    }

    test('/en/maestro İngilizce başlık ve konsol metniyle açılır', async ({ page }) => {
        await page.goto('/en/maestro');
        await waitForAppReady(page);

        await expect(page.getByRole('button', { name: /Why Maestro\?/ }).first()).toBeVisible();
        await expect(page.getByTestId('maestro-console-output')).toContainText('Welcome to the Maestro console');
    });
});
