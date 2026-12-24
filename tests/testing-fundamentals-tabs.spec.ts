import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// /what-is-testing → "Smoke & Sanity" ve "Regresyon Testi" sekmeleri.
// Bu iki sekme belirli arama sorgularını hedefler ("smoke test nedir",
// "regresyon testi nedir"); bu yüzden kendi bölüm adresleri, elle yazılmış
// arama başlıkları ve kendi filmleri/alıştırmaları vardır. Test, kullanıcının
// aramadan geldiği yolu izler: doğrudan bölüm adresine girer.

async function openSection(page: Page, path: string) {
    await page.goto(path);
    await waitForAppReady(page, { timeout: 30_000 });
}

async function solvePractice(page: Page, title: RegExp, from: string, to: string) {
    const block = page.locator('[data-testid="code-playground-block"]').filter({ hasText: title });
    await expect(block).toHaveCount(1);
    await block.scrollIntoViewIfNeeded();
    // Yalnızca yazma alıştırması olan blokta yazma paneli varsayılan AÇIKTIR;
    // düğme paneli aç/kapa yapar, bu yüzden yalnızca kapalıysa tıklanır.
    const textarea = block.locator('textarea');
    if (await textarea.count() === 0) {
        await block.getByRole('button', { name: /^(Kod Yaz ve Dene|Write Code)$/ }).click();
    }
    const starter = await textarea.inputValue();
    expect(starter, 'başlangıç kodu cevabı içermemeli').toContain(from);
    return { block, textarea, starter, solved: starter.split(from).join(to) };
}

test.describe('Test temelleri — Smoke & Sanity ve Regresyon sekmeleri', () => {
    test('smoke sekmesi: bölüm adresi, arama başlığı, kendi filmi ve alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/what-is-testing/smoke-and-sanity-testing');

        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('h1')).toContainText('Smoke & Sanity Testi');
        // Uygulama açıldıktan sonra da başlık statik sayfadakiyle aynı kalır.
        await expect(page).toHaveTitle('Smoke Test Nedir? Sanity Testten Farkı | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(film).toContainText('Smoke Test: Bu Build Test Edilmeye Değer mi?');
        await expect(page.getByTestId('video-scene-caption')).toContainText('CI yeni bir build üretir');

        // Yanlış cevap kabul edilmez…
        const { block, textarea, starter } = await solvePractice(page, /Bu Kararı Hangi Test Verir/, 'const testTuru = "?"', 'const testTuru = "smoke"');
        await textarea.fill(starter.replace('const testTuru = "?"', 'const testTuru = "regression"'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/Smoke test hata avlamaz, kapı tutar/)).toHaveCount(0);

        // …doğru cevap alıştırmanın KENDİ başarı mesajını gösterir.
        await textarea.fill(starter.replace('const testTuru = "?"', 'const testTuru = "smoke"'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/Smoke test hata avlamaz, kapı tutar/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });

    test('regresyon sekmesi (EN): İngilizce başlık, film ve re-test/regression alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/en/what-is-testing/regression-testing');

        await expect(page.locator('h1')).toContainText('Regression Testing: Did the Change Break Something Else?');
        await expect(page).toHaveTitle('What Is Regression Testing? Examples & Re-test | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(page.getByTestId('video-scene-caption')).toContainText('A developer fixes the 10-off coupon');

        const { block, textarea, solved } = await solvePractice(page, /Re-test or Regression/, '"?"', '"__"');
        await textarea.fill(solved
            .replace('const firstStep = "__"', 'const firstStep = "retest"')
            .replace('const secondStep = "__"', 'const secondStep = "regression"'));
        await block.getByRole('button', { name: /Run and Check/i }).click();
        await expect(block.getByText(/A re-test shows the fix works/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });

    test('kara kutu / beyaz kutu sekmesi: başlık, film ve branch coverage alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/what-is-testing/black-box-and-white-box-testing');

        await expect(page.locator('h1')).toContainText('Kara Kutu ve Beyaz Kutu Testi');
        await expect(page).toHaveTitle('Kara Kutu ve Beyaz Kutu Testi Nedir? Farkları | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(film).toContainText('Biri Görmediğini Öbürü Görür');

        // Statement coverage'ı veren tek test yetmez: cevap 1 kabul edilmez, 2 edilir.
        const { block, textarea, starter } = await solvePractice(page, /Branch Coverage İçin Kaç Test/, 'const minTests = 0;', 'const minTests = 2;');
        await textarea.fill(starter.replace('const minTests = 0;', 'const minTests = 1;'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/iki test her iki dalı da çalıştırır/)).toHaveCount(0);
        await textarea.fill(starter.replace('const minTests = 0;', 'const minTests = 2;'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/iki test her iki dalı da çalıştırır/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });

    test('sınır değer sekmesi (EN): başlık, film ve 2 değerli sınır alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/en/what-is-testing/boundary-value-analysis-equivalence-partitioning');

        await expect(page.locator('h1')).toContainText('Boundary Value Analysis and Equivalence Partitioning');
        await expect(page).toHaveTitle('Boundary Value Analysis & Equivalence Classes | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(page.getByTestId('video-scene-caption')).toContainText('the insurance form accepts ages 18 to 65');

        const { block, textarea, starter } = await solvePractice(page, /Find the 2-Value Boundaries/, 'const belowMin = 0;', 'const belowMin = 17;');
        const answer = (belowMin: number, min: number, max: number, aboveMax: number) => starter
            .replace('const belowMin = 0;', `const belowMin = ${belowMin};`)
            .replace('const min = 0;', `const min = ${min};`)
            .replace('const max = 0;', `const max = ${max};`)
            .replace('const aboveMax = 0;', `const aboveMax = ${aboveMax};`);

        // Sınırın İÇİNDEKİ komşular (3 değerli sürümün ekledikleri) 2 değerli cevap değildir.
        await textarea.fill(answer(19, 18, 65, 64));
        await block.getByRole('button', { name: /Run and Check/i }).click();
        await expect(block.getByText(/17, 18, 65, 66: four tests/)).toHaveCount(0);
        await textarea.fill(answer(17, 18, 65, 66));
        await block.getByRole('button', { name: /Run and Check/i }).click();
        await expect(block.getByText(/17, 18, 65, 66: four tests/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });

    test('bug raporu sekmesi: başlık, film ve yaşam döngüsü alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/what-is-testing/bug-report-and-bug-life-cycle');

        await expect(page.locator('h1')).toContainText('Bug Raporu ve Bug Yaşam Döngüsü');
        await expect(page).toHaveTitle('Bug Raporu Nasıl Yazılır? Örnek ve Yaşam Döngüsü | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(page.getByTestId('video-scene-caption')).toContainText('süresi geçmiş bir kuponun');

        // Kalan hata yeni rapor açtırmaz, aynı bug'ı yeniden açar.
        const { block, textarea, starter } = await solvePractice(page, /Bug Hangi Duruma Geçer/, 'const scenarioB = "?";', 'const scenarioB = "Reopened";');
        const answer = (a: string, b: string) => starter
            .replace('const scenarioA = "?";', `const scenarioA = "${a}";`)
            .replace('const scenarioB = "?";', `const scenarioB = "${b}";`);
        await textarea.fill(answer('Closed', 'New'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/kalan hata aynı bug'ı yeniden açar/)).toHaveCount(0);
        await textarea.fill(answer('Closed', 'Reopened'));
        await block.getByRole('button', { name: /Çalıştır ve Kontrol Et/i }).click();
        await expect(block.getByText(/kalan hata aynı bug'ı yeniden açar/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });

    test('severity/priority sekmesi (EN): başlık, film ve "daha ağır ≠ önce düzeltilen" alıştırması', async ({ browser }) => {
        test.setTimeout(60_000);
        const context = await browser.newContext({ serviceWorkers: 'block' });
        const page = await context.newPage();

        await openSection(page, '/en/what-is-testing/severity-vs-priority');

        await expect(page.locator('h1')).toContainText('Severity and Priority: How Bad, How Urgent?');
        await expect(page).toHaveTitle('Severity vs Priority in Testing, with Examples | LearnQA.dev');

        const film = page.getByTestId('video-scene-block');
        await film.scrollIntoViewIfNeeded();
        await expect(page.getByTestId('video-scene-caption')).toContainText('Two bugs arrive on the same day');

        // İki soruya aynı bug'ı yazmak (severity = priority varsayımı) kabul edilmez.
        const { block, textarea, starter } = await solvePractice(page, /The More Severe One or the First to Fix/, 'const fixFirst = "?";', 'const fixFirst = "BUG-2";');
        const answer = (severe: string, first: string) => starter
            .replace('const higherSeverity = "?";', `const higherSeverity = "${severe}";`)
            .replace('const fixFirst = "?";', `const fixFirst = "${first}";`);
        await textarea.fill(answer('BUG-1', 'BUG-1'));
        await block.getByRole('button', { name: /Run and Check/i }).click();
        await expect(block.getByText(/BUG-1 is more severe \(Critical\), but BUG-2 is fixed first/)).toHaveCount(0);
        await textarea.fill(answer('BUG-1', 'BUG-2'));
        await block.getByRole('button', { name: /Run and Check/i }).click();
        await expect(block.getByText(/BUG-1 is more severe \(Critical\), but BUG-2 is fixed first/)).toBeVisible({ timeout: 5_000 });

        await context.close();
    });
});
