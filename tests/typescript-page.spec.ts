import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

test('TypeScript tabs load and render without crash', async ({ page }) => {
    // Set test timeout to 90s to accommodate heavy dev server compilation on first load
    test.setTimeout(90000);

    const errors: string[] = [];
    page.on('pageerror', e => {
        console.error('PAGE ERROR:', e.message);
        errors.push(e.message);
    });
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.error('CONSOLE ERROR:', msg.text());
            errors.push(msg.text());
        }
    });

    await page.goto('/typescript');
    // Wait up to 60s for the first page render to compile
    await waitForAppReady(page, { timeout: 60000 });

    // Performans (SEO Faz 2 S1): sayfa önce küçük bir stub (boş sections) ile
    // render olur, gerçek veri arka planda dynamic import() ile yüklenir
    // (bkz. TypeScriptPage.jsx). Sekmelere tıklamadan önce yüklemenin bittiğinden
    // emin ol — aksi halde "Kurulum" gibi sekmelerde içerik boş görünür (flaky).
    await page.locator('[data-testid="topic-content-loading"]').waitFor({ state: 'attached', timeout: 2000 }).catch(() => {});
    await page.locator('[data-testid="topic-content-loading"]').waitFor({ state: 'detached', timeout: 30000 }).catch(() => {});

    // Find only sidebar navigation buttons
    const tabButtons = page.locator('div[class*="w-52"] button');
    const count = await tabButtons.count();
    console.log(`Found ${count} tabs`);

    // Dedicated mülakat/interview sekmesi her zaman SON sekme DEĞİLDİR — tek
    // güvenilir işaret tab etiketindeki 💼 emoji'sidir (bkz. TopicPage.jsx
    // isDedicatedInterviewTab, CLAUDE.md §10). typescriptData.js'te bu sekme
    // bir önceki oturumda 16'dan 15'e taşındı (tabs[]/sections[] kayma bug fix'i,
    // bkz. NEXT_SESSION.md) — bu yüzden index'i pozisyona göre değil etikete göre bul.
    let interviewTabIndex = -1;
    for (let i = 0; i < count; i++) {
        const label = await tabButtons.nth(i).innerText();
        if (label.includes('💼')) { interviewTabIndex = i; break; }
    }
    expect(interviewTabIndex, 'dedicated 💼 mülakat sekmesi bulunamadı').toBeGreaterThanOrEqual(0);

    for (let i = 0; i < count; i++) {
        const tabButton = tabButtons.nth(i);
        const titleText = await tabButton.innerText();
        console.log(`Clicking tab ${i}: ${titleText.trim()}`);

        await tabButton.click();
        await page.waitForTimeout(500);

        // Check if lock screen or warning is shown, or if there are any rendering exceptions
        const bodyContent = await page.locator('body').innerText();
        const hasErrorText = bodyContent.includes('Objects are not valid') ||
                             bodyContent.includes('Cannot read properties') ||
                             bodyContent.includes('Render Error') ||
                             bodyContent.includes('something went wrong') ||
                             bodyContent.includes('[object Object]');

        expect(hasErrorText).toBe(false);

        // Verify that non-interview tabs do not show the interview locked warning page
        if (i !== interviewTabIndex) {
            const hasLockWarning = bodyContent.includes('Okuma modu — sorular ve model cevaplar açık') ||
                                   bodyContent.includes('Reading mode — questions and model answers are open');
            expect(hasLockWarning).toBe(false);

            // Specific content assertion for the Installation / Kurulum tab
            if (titleText.includes('Kurulum') || titleText.includes('Installation')) {
                const stepTexts = await page.locator('div.mt-4.space-y-2 > div').allInnerTexts();
                expect(stepTexts.length).toBeGreaterThan(0);
                for (const text of stepTexts) {
                    // Check that text contains more than just the step index number
                    expect(text.trim().length).toBeGreaterThan(5);
                }
            }
        } else {
            // The dedicated interview tab opens in reading mode (questions readable, own-answer + AI grading locked) until 60% of quizzes are correct
            const hasLockWarning = bodyContent.includes('Okuma modu — sorular ve model cevaplar açık') ||
                                   bodyContent.includes('Reading mode — questions and model answers are open');
            expect(hasLockWarning).toBe(true);
        }
    }

    // Verify no critical errors occurred
    expect(errors).toHaveLength(0);
});
