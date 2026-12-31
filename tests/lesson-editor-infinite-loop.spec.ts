import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Ders içi "Try it yourself" editörleri: kullanıcının sonsuz döngüsü sayfayı
// dondurmamalı, süre dolunca durmalı ve düzeltilen kod aynı editörde çalışmalı.
// (Kod önceden sayfanın kendi thread'inde çalışıyordu; sekme tamamen kilitleniyordu.)

test.use({ serviceWorkers: 'block' });

const LANGS = [
    { name: 'JavaScript', path: '/javascript/what-is-javascript', loop: 'while (true) {}', ok: 'console.log(6 * 7)' },
    { name: 'JavaScript (sınırsız çıktı)', path: '/javascript/what-is-javascript', loop: 'while (true) console.log("x")', ok: 'console.log(6 * 7)' },
    { name: 'TypeScript', path: '/typescript/simple-and-special-types', loop: 'let n: number = 0; while (true) { n++ }', ok: 'const n: number = 42; console.log(n)' },
    { name: 'Python', path: '/python/syntax-and-comments', loop: 'while True:\n    pass', ok: 'print(6 * 7)' },
    { name: 'SQL', path: '/sql/select-and-sort', loop: 'WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM t) SELECT count(*) FROM t', ok: 'SELECT 6 * 7 AS sonuc' },
];

async function openEditor(page: Page, path: string, name: string) {
    await page.goto(path);
    await waitForAppReady(page, { timeout: 30_000 });
    const label = page.getByText(`${name} — Try it yourself`).first();
    await expect(label).toBeVisible({ timeout: 90_000 });
    return label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
}

for (const { name, path, loop, ok } of LANGS) {
    test(`${name}: sonsuz döngü durur, sayfa donmaz, sonraki kod çalışır`, async ({ page }) => {
        test.setTimeout(180_000);
        const editor = await openEditor(page, path, name.split(' ')[0]);
        const run = editor.getByRole('button').first();

        // Döngü sayfayı kilitleseydi bu mesaj hiç çizilemezdi: sayfanın canlı
        // kaldığının makine hızından bağımsız kanıtı budur.
        await editor.locator('textarea').fill(loop);
        await run.click();
        await expect(editor.locator('pre')).toContainText('Süre doldu', { timeout: 30_000 });

        await editor.locator('textarea').fill(ok);
        await expect(run).toBeEnabled({ timeout: 90_000 });
        await run.click();
        await expect(editor.locator('pre')).toContainText('42', { timeout: 30_000 });
    });
}

test('JavaScript: await sonrasında dönen döngü de sayfayı ve sonraki çalıştırmayı etkilemez', async ({ page }) => {
    const editor = await openEditor(page, '/javascript/what-is-javascript', 'JavaScript');
    const run = editor.getByRole('button').first();
    await editor.locator('textarea').fill('Promise.resolve().then(() => { while (true) {} }); console.log("ilk")');
    await run.click();
    await expect(editor.locator('pre')).toContainText('ilk');
    await editor.locator('textarea').fill('console.log("ikinci")');
    await run.click();
    await expect(editor.locator('pre')).toContainText('ikinci', { timeout: 15_000 });
});

test('JavaScript: sayfa nesnesi kullanan kod ne yapacağını söyleyen bir ipucu alır', async ({ page }) => {
    const editor = await openEditor(page, '/en/javascript/what-is-javascript', 'JavaScript');
    await editor.locator('textarea').fill('alert("hi")');
    await editor.getByRole('button').first().click();
    await expect(editor.locator('pre')).toContainText('alert is not defined');
    await expect(editor.locator('pre')).toContainText('console.log');
});

test('Python: beklenen çıktıyı veren hazır kod "Doğru" sayılır', async ({ page }) => {
    test.setTimeout(120_000);
    const editor = await openEditor(page, '/python/syntax-and-comments', 'Python');
    await editor.getByRole('button').first().click();
    await expect(editor.getByText('Doğru! Çıktı bekleneni karşılıyor.')).toBeVisible({ timeout: 90_000 });

    // input() worker'da klavyeden okuyamaz; ham I/O hatasının yanında yol gösterilir.
    await editor.locator('textarea').fill('ad = input("Adın: ")');
    await editor.getByRole('button').first().click();
    await expect(editor.locator('pre')).toContainText('Değeri doğrudan bir değişkene ata', { timeout: 15_000 });
});
