import { test, expect } from '@playwright/test';
import { manualTestingData } from '../src/data/manualTestingData.js';
import { waitForAppReady } from './helpers/app-ready';

// Kullanıcının yazdığı cevap, anahtar kelimelerle Türkçe harf farkı yok
// sayılarak karşılaştırılır. Eskiden sayfalara kopyalanmış yerel bir
// normalize() vardı ve "İ"yi unutuyordu: 'İ'.toLowerCase() "i" değil
// "i + birleşik nokta" verir, yani cümleye "İş akışı" diye başlayan kullanıcı
// "iş akışı" anahtarından puan ALAMIYORDU. Bu test o yolu açıkça yürür.

test.describe('Pratik cevap puanlama — Türkçe harfler', () => {
    test('/manual-testing — cümle başındaki büyük "İ" anahtar kelimeyi kaçırmaz', async ({ page }) => {
        test.setTimeout(90_000);
        await page.goto('/manual-testing');
        await waitForAppReady(page, { timeout: 60_000 });

        const ui = manualTestingData.tr.ui;
        const lesson = manualTestingData.tr.lessons.find((l) => l.id === 'severity');
        expect(lesson, 'severity bölümü veride olmalı').toBeTruthy();
        // Testin anlamlı olması için anahtarlardan biri "i" ile başlamalı
        expect(lesson.practice.keywords).toContain('iş akışı');

        const section = page.locator(`#${lesson.id}`);
        // Pratik kutusu: başlığın ebeveyni (oyun/Feynman alanlarındaki kutularla karışmasın)
        const workspace = section.getByText(ui.practiceTitle, { exact: true }).locator('xpath=..');
        const box = workspace.locator('textarea');
        await box.scrollIntoViewIfNeeded();
        await box.fill('İş akışı tamamen durursa etki büyüktür ve her KULLANICI bundan etkilenir.');
        await workspace.getByRole('button', { name: ui.practiceCheck }).click();

        // Her anahtar ✓ almalı: "İş" (büyük İ), "KULLANICI" (büyük ASCII I) ve düz "etki"
        for (const keyword of lesson.practice.keywords) {
            await expect(workspace.getByText(`${keyword} ✓`, { exact: true })).toBeVisible();
        }
        await expect(workspace.getByText(/ ✗$/)).toHaveCount(0);
    });
});
