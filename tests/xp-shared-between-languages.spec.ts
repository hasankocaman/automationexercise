import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';
import { playwrightData } from '../src/data/playwrightData.js';
import { seleniumData } from '../src/data/seleniumData.js';
import { javaData } from '../src/data/javaData.js';
import { sectionSlugForIndex } from '../src/utils/sectionRoutes.js';

// Aynı ders iki dilde TEK ilerleme ve TEK XP kaydı taşır. Önceden /en sayfaları
// XP'yi ayrı havuza yazıyor, 12 derste de sekme ilerlemesini kendi başlığının
// anahtarına yazıp Türkçe anahtardan okuyordu: ilerleme yenilemede kayboluyor,
// aynı iş ikinci kez XP kazandırıyordu.

test.use({ serviceWorkers: 'block' });

const pool = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), key);

// 10 XP'lik bir egzersiz seçilir; İngilizce sayfada bölüm içindeki yeri Türkçe
// sayfadakinden FARKLIDIR (id'nin sıraya bağlı kaldığı hata ancak böyle görünür).
const exercise = (() => {
    const { en, tr } = seleniumData as any;
    for (let i = 0; i < en.sections.length; i += 1) {
        const enBlocks = en.sections[i].blocks;
        const trBlocks = tr.sections[i].blocks;
        for (const block of enBlocks) {
            if (!/-auto-practice-/.test(block.id || '') || block.xpReward !== 10) continue;
            const twin = trBlocks.find((b: any) => b.id === block.id);
            if (twin && trBlocks.indexOf(twin) !== enBlocks.indexOf(block)) return { id: block.id, slug: sectionSlugForIndex('/selenium', i), en: block, tr: twin };
        }
    }
    throw new Error('iki dilde yeri farklı bir egzersiz bulunamadı');
})();

async function solve(page: Page, lang: 'tr' | 'en') {
    await page.goto(`${lang === 'en' ? '/en' : ''}/selenium/${exercise.slug}`);
    await waitForAppReady(page, { timeout: 30_000 });
    const block = exercise[lang];
    const card = page.getByTestId('code-playground-block').filter({ hasText: block.label[lang] });
    await expect(card.locator('textarea').first()).toBeVisible();
    const values = await card.evaluateAll((nodes) => nodes.map((n) => n.querySelector('textarea')?.value ?? ''));
    const index = values.findIndex((value) => value.trim() === block.starterCode[lang].trim());
    expect(index, 'egzersiz sayfada bulunamadı').toBeGreaterThanOrEqual(0);
    await card.nth(index).locator('textarea').fill(block.solutionCode[lang]);
    await card.nth(index).getByRole('button', { name: /Çalıştır ve Kontrol Et|Run (&|and) Check/i }).click();
    await expect(card.nth(index).getByText(lang === 'tr' ? /Doğru!/ : /Correct!/).first()).toBeVisible();
}

test('aynı egzersiz İngilizce ve Türkçe sayfada yalnızca bir kez XP verir', async ({ page }) => {
    await solve(page, 'en');
    expect(await pool(page, 'learnqa_xp_selenium')).toEqual({ xp: 10, completed: [exercise.id] });
    expect(await pool(page, 'learnqa_xp_en'), 'ortak "en" havuzuna artık yazılmaz').toBeNull();

    await solve(page, 'tr');
    expect(await pool(page, 'learnqa_xp_selenium')).toEqual({ xp: 10, completed: [exercise.id] });
});

test('eski "en" havuzunda tamamlanmış egzersiz yeniden XP vermez, eski XP silinmez', async ({ page }) => {
    const legacy = { xp: 40, completed: [exercise.id] };
    await page.addInitScript((value) => localStorage.setItem('learnqa_xp_en', JSON.stringify(value)), legacy);
    await solve(page, 'tr');
    expect((await pool(page, 'learnqa_xp_selenium'))?.xp ?? 0).toBe(0);
    expect(await pool(page, 'learnqa_xp_en')).toEqual(legacy);
});

test('İngilizce sayfada bitirilen sekme yenilemede ve Türkçe sayfada bitmiş kalır', async ({ page }) => {
    const sections = (playwrightData as any).en.sections;
    const quizzesOf = (s: any) => s.blocks.filter((b: any) => b.type === 'quiz' || b.type === 'quiz-fill');
    const tab = sections.findIndex((s: any, i: number) => i > 0 && quizzesOf(s).length === 1 && quizzesOf(s)[0].type === 'quiz');
    expect(tab).toBeGreaterThan(0);
    const quiz = quizzesOf(sections[tab])[0];
    const slug = sectionSlugForIndex('/playwright', tab);
    const optionIndex = quiz.options.findIndex((o: any) => o.id === quiz.correct);
    const checkbox = page.locator('button[title] [role="checkbox"]').nth(tab);

    await page.goto(`/en/playwright/${slug}`);
    await waitForAppReady(page, { timeout: 30_000 });
    await expect(checkbox).toHaveAttribute('aria-checked', 'false');
    const text = typeof quiz.options[optionIndex].text === 'string' ? quiz.options[optionIndex].text : quiz.options[optionIndex].text.en;
    await page.getByRole('button').filter({ hasText: text.replace(/`/g, '').slice(0, 40) }).first().click();
    await page.getByRole('button', { name: /Check Answer/i }).first().click();
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');

    await page.reload();
    await waitForAppReady(page, { timeout: 30_000 });
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');

    await page.goto(`/playwright/${slug}`);
    await waitForAppReady(page, { timeout: 30_000 });
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');
});

test('görünmeyen eski İngilizce ilerleme bir kez ortak kayda taşınır, Türkçe ilerleme korunur', async ({ page }) => {
    await page.goto('/robots.txt');
    await page.evaluate(() => {
        localStorage.setItem('progress_javaqaengineersguide', JSON.stringify({ 2: true }));
        localStorage.setItem('progress_javaqamhendisirehberi', JSON.stringify({ 1: true }));
    });
    await page.goto('/en/java');
    await waitForAppReady(page, { timeout: 30_000 });
    const checkbox = page.locator('button[title] [role="checkbox"]');
    await expect(checkbox.nth(1)).toHaveAttribute('aria-checked', 'true');
    await expect(checkbox.nth(2)).toHaveAttribute('aria-checked', 'true');
    expect(await pool(page, 'progress_javaqamhendisirehberi')).toEqual({ 1: true, 2: true });
    expect(await pool(page, 'progress_javaqaengineersguide')).toBeNull();
});

test('otomatik üretilen egzersizlerin id\'si iki dilde eşleşir', () => {
    const words = (code: string) => new Set(code.replace(/(#|\/\/|--).*$/gm, '').match(/[A-Za-z_]{3,}/g) || []);
    const alike = (a: Set<string>, b: Set<string>) => {
        const shared = [...a].filter((w) => b.has(w)).length;
        return shared / (a.size + b.size - shared || 1);
    };
    for (const data of [seleniumData, javaData, playwrightData] as any[]) {
        data.en.sections.forEach((section: any, i: number) => {
            const generated = (s: any) => s.blocks.filter((b: any) => /-auto-practice-/.test(b.id || ''));
            const en = generated(section);
            const tr = generated(data.tr.sections[i]);
            expect(new Set(en.map((b: any) => b.id)).size).toBe(en.length);
            for (const block of en.filter((b: any) => !tr.some((t: any) => t.id === b.id))) {
                const twin = tr.find((t: any) => !en.some((e: any) => e.id === t.id) && alike(words(block.solutionCode.en), words(t.solutionCode.tr)) > 0.6);
                expect(twin?.id, `${block.id} aynı egzersizin iki ayrı id'si`).toBeUndefined();
            }
        });
    }
});
