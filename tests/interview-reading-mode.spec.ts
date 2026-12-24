import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { dockerData } from '../src/data/dockerData.js';
import { seleniumData } from '../src/data/seleniumData.js';
import { waitForAppReady } from './helpers/app-ready';

// MÜLAKAT SEKMESİ OKUMA MODU
//
// Quiz eşiği (%60) geçilmeden mülakat sekmesi artık KİLİTLİ DEĞİL: sorular ve
// model cevaplar herkese açık. Eşiğe bağlı kalan yalnızca kendi cevabını yazma,
// AI değerlendirmesi ve sekmeyi tamamlama. Gerekçe: sitenin en çok aranan
// içeriği ("X mülakat soruları") kilit yüzünden arama motoruna hiç görünmüyordu.
//
// Bu dosya iki yönü de korur:
//   1. Anonim kullanıcı soruyu açıp model cevabı OKUYABİLİR,
//   2. ama cevap yazma kutusu ve pratik bölümü KAPALI kalır,
//   3. arama motoruna giden sayfa aynı soru-cevapları taşır ve dizine açıktır.

const DOCKER_INTERVIEW_INDEX = 13;
const dockerInterview = dockerData.tr.sections[DOCKER_INTERVIEW_INDEX].blocks
    .find((b: any) => b.type === 'interview-questions')!;
const firstQuestion = dockerInterview.questions[0];

test.describe('Mülakat sekmesi okuma modu — anonim kullanıcı', () => {
    test('sorular ve model cevaplar okunur, cevap yazma ve pratik kapalı', async ({ page }) => {
        test.setTimeout(90_000);
        await page.goto('/docker/docker-interview-questions');
        await waitForAppReady(page, { timeout: 60_000 });

        const banner = page.getByTestId('interview-read-mode');
        await expect(banner).toBeVisible({ timeout: 20_000 });
        await expect(banner).toContainText('%0');

        // Pratik bölümü (5 soruluk AI değerlendirmeli tur) çizilmez
        await expect(page.getByText('Mülakat Pratiği — Sekmeyi Tamamla')).toHaveCount(0);

        // Soru açılır, model cevap okunur
        await page.getByRole('button', { name: firstQuestion.q.tr }).click();
        await expect(page.getByTestId('interview-answer-locked').first()).toBeVisible();
        // Cevap kutuları yok (soru kartındaki ve pratik turundaki). Sekmedeki kod
        // alıştırmasının yazı alanı ayrıdır ve okuma modunda da açık kalır.
        await expect(page.locator('textarea[placeholder^="Cevabını kendi cümlelerinle yaz"]')).toHaveCount(0);
        await expect(page.locator('textarea[placeholder="Kendi cümlelerinle cevabını yaz..."]')).toHaveCount(0);
        await expect(page.getByRole('button', { name: 'AI ile Değerlendir' })).toHaveCount(0);
        await page.getByRole('button', { name: 'Model Cevabı Göster' }).first().click();
        await expect(page.getByText(firstQuestion.a.tr.slice(0, 60), { exact: false }).first()).toBeVisible();
    });

    test('başka bir sekmede okuma modu bandı görünmez', async ({ page }) => {
        test.setTimeout(90_000);
        await page.goto('/docker');
        await waitForAppReady(page, { timeout: 60_000 });
        await expect(page.getByTestId('interview-read-mode')).toHaveCount(0);
    });
});

test.describe('Mülakat sekmesi okuma modu — arama motoruna giden sayfa', () => {
    const seleniumInterview = seleniumData.tr.sections[14].blocks
        .find((b: any) => b.type === 'interview-questions')!;

    test('/selenium/interview-questions dizine açık ve soru-cevapları taşıyor', async () => {
        const html = await readFile('dist/selenium/interview-questions/index.html', 'utf8');
        expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
        expect(html).toContain('Sorular ve model cevaplar');
        // İlk ve son soru (HTML kaçışından bağımsız olsun diye ilk 40 karakter)
        const first = String(seleniumInterview.questions[0].q.tr).slice(0, 40);
        const last = String(seleniumInterview.questions.at(-1).q.tr).slice(0, 40);
        const plain = html.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        expect(plain).toContain(first);
        expect(plain).toContain(last);
    });

    test('mülakat sekmesi site haritasında', async () => {
        const sitemap = await readFile('dist/sitemap-tr-sections.xml', 'utf8');
        expect(sitemap).toContain('https://learnqa.dev/selenium/interview-questions</loc>');
    });
});
