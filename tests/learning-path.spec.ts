import { test, expect, type Page } from '@playwright/test';
import {
    GUIDED_STAGES,
    GUIDED_PHASES,
    TOTAL_STAGES,
    locateRoute,
} from '../src/utils/guidedLearningPath.js';
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js';
import { waitForAppReady } from './helpers/app-ready';

// Öğrenme yolu TEK KAYNAKTAN gelir (src/utils/guidedLearningPath.js). Bu dosya,
// kullanıcının gördüğü her yüzeyin (ana sayfa hero'su, ana sayfa haritası, ders
// üstü şerit, ders sonu kartı) o kaynakla AYNI şeyi söylediğini doğrular.
// Beklenen sayılar ve etiketler kaynaktan TÜRETİLİR, sabit yazılmaz — yol
// değişince test değil kaynak güncellenir.
//
// Neden var: aynı yol daha önce beş yerde beş farklı sayıyla (4/6/9/10/01-06)
// anlatılıyordu ve hiçbir kapı bunu görmüyordu.

const COMPLETED_ROUTES_KEY = 'learnqa_completed_routes';

const stageOf = (route: string) => {
    const hit = locateRoute(route);
    if (!hit) throw new Error(`${route} yolda değil`);
    return hit.stage;
};

async function seedCompleted(page: Page, routes: string[]) {
    await page.addInitScript(([key, json]) => {
        window.localStorage.setItem(key as string, json as string);
    }, [COMPLETED_ROUTES_KEY, JSON.stringify(routes)]);
}

test.describe('Öğrenme yolu — tek kaynak, her yüzeyde aynı sayılar', () => {
    test('ana sayfa: hero bölümleri ve harita kartları kaynaktaki adımlarla birebir aynı', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);

        const roadmap = page.getByTestId('home-roadmap');
        await expect(roadmap.getByRole('heading', { level: 2 })).toContainText(`${TOTAL_STAGES} Adımlık`);

        const cards = page.locator('[data-testid^="home-stage-"]');
        await expect(cards).toHaveCount(TOTAL_STAGES);
        for (const stage of GUIDED_STAGES) {
            const card = page.getByTestId(`home-stage-${stage.num}`);
            await expect(card).toContainText(stage.label.tr);
            // Her asıl ders kartta bağlantı olarak durur.
            for (const route of stage.lessons) {
                await expect(card.locator(`a[href="${route}"]`)).toHaveCount(1);
            }
        }

        await expect(page.locator('[data-testid^="hero-phase-"]')).toHaveCount(GUIDED_PHASES.length);
        // Eski, çelişen sayı bir daha görünmemeli.
        await expect(page.locator('body')).not.toContainText('6 Aşamalı');
    });

    test('ana sayfa: hero bölümüne tıklamak haritadaki aynı bölüme götürür', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);
        const last = GUIDED_PHASES[GUIDED_PHASES.length - 1];
        await page.getByTestId(`hero-phase-${last.id}`).click();
        await expect(page.locator(`#phase-${last.id}`)).toBeInViewport();
    });

    test('ana sayfa: "1. Adımla Başla" yolun ilk dersini açar', async ({ page }) => {
        await page.goto('/');
        await waitForAppReady(page);
        await page.getByTestId('start-band-step1').click();
        await expect(page).toHaveURL(new RegExp(`${GUIDED_STAGES[0].lessons[0]}$`));
    });
});

test.describe('Ders üstü yol haritası şeridi', () => {
    test('/sql: doğru adım işaretli, bu dersin ilerlemesi ve sıradaki ders görünür', async ({ page }) => {
        const stage = stageOf('/sql');
        const seq = stage.lessons;
        const expectedNext = seq[seq.indexOf('/sql') + 1];

        await page.goto('/sql');
        await waitForAppReady(page);

        const bar = page.getByTestId('learning-path-bar');
        await expect(bar).toBeVisible();
        const current = bar.locator('[aria-current="step"]');
        await expect(current).toHaveCount(1);
        await expect(current).toHaveAttribute('data-stage', String(stage.num));
        await expect(current).toContainText('SQL');
        await expect(bar.getByTestId('roadmap-lesson-progress')).toHaveText(/^\d+\/\d+$/);
        await expect(bar.getByTestId('roadmap-next-link')).toHaveAttribute('href', expectedNext);
    });

    test('/en/sql: şerit İngilizce konuşur', async ({ page }) => {
        await page.goto('/en/sql');
        await waitForAppReady(page);
        const next = page.getByTestId('roadmap-next-link');
        await expect(next).toHaveAttribute('aria-label', /^Next: /);
        await expect(next).toHaveAttribute('href', /\/en\/rest-assured$/);
    });

    test('yardımcı sayfa da yolda yerini bulur (/test-frameworks)', async ({ page }) => {
        const stage = stageOf('/test-frameworks');
        await page.goto('/test-frameworks');
        await waitForAppReady(page);
        await expect(page.getByTestId('learning-path-bar').locator('[aria-current="step"]'))
            .toHaveAttribute('data-stage', String(stage.num));
    });

    test('sıralı adım: tek ders bitince adım bitmiş sayılmaz, kısmi ilerleme görünür', async ({ page }) => {
        const stage = GUIDED_STAGES.find((s) => s.type === 'sequence')!;
        const visitFrom = GUIDED_STAGES[stage.num - 2].lessons[0];

        await seedCompleted(page, [stage.lessons[0]]);
        await page.goto(visitFrom);
        await waitForAppReady(page);
        const pill = page.getByTestId('learning-path-bar').locator(`[data-stage="${stage.num}"]`);
        await expect(pill).toContainText(`1/${stage.lessons.length}`);
        await expect(pill).not.toHaveClass(/emerald/);
    });

    test('sıralı adım: dersin hepsi bitince adım tamamlanmış görünür', async ({ page }) => {
        const stage = GUIDED_STAGES.find((s) => s.type === 'sequence')!;
        const visitFrom = GUIDED_STAGES[stage.num - 2].lessons[0];

        await seedCompleted(page, stage.lessons);
        await page.goto(visitFrom);
        await waitForAppReady(page);
        await expect(page.getByTestId('learning-path-bar').locator(`[data-stage="${stage.num}"]`)).toHaveClass(/emerald/);
    });

    test('sıradaki adım bir seçimse panel açılır, seçim kaydedilir', async ({ page }) => {
        const choice = GUIDED_STAGES.find((s) => s.type === 'choice')!;
        const before = GUIDED_STAGES[choice.num - 2].lessons[0];
        const picked = choice.lessons[1];

        await page.goto(before);
        await waitForAppReady(page);
        await page.getByTestId('roadmap-next-link').click();
        const panel = page.getByTestId(`roadmap-choice-panel-${choice.id}`);
        await expect(panel).toBeVisible();
        for (const route of choice.lessons) {
            await expect(panel.locator(`a[href="${route}"]`)).toHaveCount(1);
        }
        await panel.locator(`a[href="${picked}"]`).click();
        await expect(page).toHaveURL(new RegExp(`${picked}$`));
        expect(await page.evaluate((k) => localStorage.getItem(k), choice.prefKey)).toBe(picked);
    });

    test('masaüstünde şerit sabit başlığın içinde durur', async ({ page }) => {
        await page.goto('/sql');
        await waitForAppReady(page);
        await expect(page.locator('header [data-testid="learning-path-bar"]')).toHaveCount(1);
    });

    test('mobilde şerit sabit başlığın dışındadır ve sayfayla birlikte kayar', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 740 });
        await page.goto('/sql');
        await waitForAppReady(page);
        const bar = page.getByTestId('learning-path-bar');
        await expect(bar).toBeVisible();
        await expect(page.locator('header [data-testid="learning-path-bar"]')).toHaveCount(0);

        await page.mouse.wheel(0, 2000);
        await expect.poll(async () => (await bar.boundingBox())?.y ?? 0).toBeLessThan(0);
    });
});

test.describe('Ders sonu "sıradaki adım" kartı', () => {
    test('son sekmede sıradaki adım ve adımın isteğe bağlı dersleri görünür', async ({ page }) => {
        // Bir sonraki adıma geçilen, isteğe bağlı dersi olan bir sequence'in son dersi.
        const stage = GUIDED_STAGES.find((s) => s.type === 'sequence' && (s.related?.length ?? 0) > 0 && GUIDED_STAGES[s.num])!;
        const lastLesson = stage.lessons[stage.lessons.length - 1];
        const nextStage = GUIDED_STAGES[stage.num];
        const slugs = (SECTION_SLUGS as Record<string, { slug: string }[]>)[lastLesson];
        expect(slugs?.length, `${lastLesson} için bölüm adresi yok`).toBeGreaterThan(0);

        await page.goto(`${lastLesson}/${slugs[slugs.length - 1].slug}`);
        await waitForAppReady(page);

        const bridge = page.getByTestId('next-step-bridge');
        await expect(bridge).toBeVisible();
        await expect(bridge).toContainText(`${nextStage.num}. Adım`);
        await expect(bridge.locator(`a[href="${nextStage.lessons[0]}"]`).first()).toBeVisible();
        const extras = page.getByTestId('next-step-extras');
        for (const route of stage.related!) {
            await expect(extras.locator(`a[href="${route}"]`)).toHaveCount(1);
        }
    });
});
