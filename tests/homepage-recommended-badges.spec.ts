import { test, expect } from '@playwright/test';
import { GUIDED_STAGES } from '../src/utils/guidedLearningPath.js';
import { waitForAppReady } from './helpers/app-ready';

// Ana sayfa "önerilen sıra" ipuçları.
//
// Eski tasarımda kategori kartlarının köşesinde dekoratif rozetler vardı
// (🚀 Buradan başla, ①②③). Yeniden tasarımda (2026-12) önerilen sıra rozetle
// değil, iki görünür öğeyle verilir:
//   - en üstteki başlangıç bandındaki "1. Adımla Başla" → yolun ilk dersi
//     (sayfada bu düğmeden YALNIZCA BİR tane olur; hero'daki kopya kaldırıldı)
//   - yol haritası kartları: 1, 2, 3 … numaralı adımlar, her biri kendi dersine bağlı
// Sıra src/utils/guidedLearningPath.js'ten gelir; beklenen değerler oradan
// türetilir. Haritanın tamamı tests/learning-path.spec.ts'te doğrulanır —
// bu dosya ilk adımların sırasına ve iki dildeki metne odaklanır.

const FIRST_STEPS = GUIDED_STAGES.slice(0, 3);

test.describe('Ana sayfa — önerilen sıra ipuçları', () => {
    test('/ — TR: "1. Adımla Başla" ilk derse bağlı, ilk üç adım sırayla numaralı', async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        const start = page.getByTestId('start-band-step1');
        await expect(start).toHaveText('1. Adımla Başla');
        await expect(start).toHaveAttribute('href', GUIDED_STAGES[0].lessons[0]);
        // Aynı işi yapan ikinci bir düğme olmamalı.
        await expect(page.getByRole('link', { name: '1. Adımla Başla' })).toHaveCount(1);
        await expect(page.getByTestId('hero-start-learning')).toHaveCount(0);

        for (const stage of FIRST_STEPS) {
            const card = page.getByTestId(`home-stage-${stage.num}`);
            await expect(card).toContainText(String(stage.num));
            await expect(card).toContainText(stage.label.tr);
            await expect(card.locator(`a[href="${stage.lessons[0]}"]`)).toHaveCount(1);
        }
    });

    test('/ — EN: dil değişince ipuçları İngilizce olur, sıra aynı kalır', async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        await page.getByTestId('language-toggle').getByRole('button', { name: 'ENG', exact: true }).click();

        // Dil değişimi tam sayfa navigasyonudur (window.location.assign('/en/')):
        // önce statik kabuk gelir, uygulama ondan sonra mount olur. Navigasyon
        // beklenmezse doğrulama yüklenmekte olan kabuğu ölçer.
        await page.waitForURL(/\/en\/?$/, { timeout: 30_000 });
        await waitForAppReady(page, { timeout: 30_000 });

        const start = page.getByTestId('start-band-step1');
        await expect(start).toHaveText('Start with Step 1');
        await expect(start).toHaveAttribute('href', `/en${GUIDED_STAGES[0].lessons[0]}`);

        for (const stage of FIRST_STEPS) {
            await expect(page.getByTestId(`home-stage-${stage.num}`)).toContainText(stage.label.en);
        }
    });
});

// Ana sayfanın EN ÜSTÜ (kullanıcı kararı, 2026-12-22): yeni gelen kullanıcı ilk
// olarak başlangıç bandını görür ve oradan devam eder; ilerlemesi olan kullanıcı
// aynı yerde "kaldığın yerden devam" şeridini görür.
test.describe('Ana sayfa — en üstteki başlangıç bandı', () => {
    test('yeni kullanıcı: bant hero\'nun üstünde, ilk ekranda tam görünür ve yol haritası sihirbazına götürür', async ({ page }) => {
        test.setTimeout(60_000);
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        const band = page.getByTestId('start-band');
        await expect(band).toBeVisible();
        await expect(page.getByTestId('continue-banner')).toHaveCount(0);

        const bandBox = (await band.boundingBox())!;
        // main-title menü çubuğundaki logodur; hero'nun ölçüsü sayfadaki tek <h1>'dir.
        const heroBox = (await page.locator('h1').first().boundingBox())!;
        expect(bandBox.y, 'bant hero\'nun üstünde olmalı').toBeLessThan(heroBox.y);
        expect(bandBox.y + bandBox.height, 'bant ilk ekranda tam görünmeli').toBeLessThanOrEqual(800);

        await expect(page.getByTestId('start-band-step1')).toHaveAttribute('href', GUIDED_STAGES[0].lessons[0]);
        await page.getByTestId('start-band-roadmap').click();
        await expect(page).toHaveURL(/\/qa-mentor$/);
    });

    test('haritası olmayan ama bir derse başlamış kullanıcı: bant kalır, kaldığı yer küçük bir bildirimdir', async ({ page }) => {
        test.setTimeout(60_000);
        await page.addInitScript(() => {
            window.localStorage.setItem('learnqa_onboarding_seen', 'true');
            window.localStorage.setItem('learnqa_last_position', JSON.stringify({ route: '/sql', tabIndex: 2, ts: Date.now() }));
        });
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });
        // Ana çağrı hâlâ kişisel haritayı oluşturmak; kaldığı yer bunun yerini almaz.
        await expect(page.getByTestId('start-band')).toBeVisible();
        await expect(page.getByTestId('continue-banner')).toHaveCount(0);
        const toast = page.getByTestId('resume-toast');
        await expect(toast).toBeVisible();
        await expect(toast).toContainText('SQL');
        await expect(toast.getByTestId('resume-link')).toHaveAttribute('href', '/sql');
    });
});
