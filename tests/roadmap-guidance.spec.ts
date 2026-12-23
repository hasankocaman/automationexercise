// tests/roadmap-guidance.spec.ts
//
// Yol haritası yönlendirmesi (kullanıcı kararı, 2026-12-23):
//   • İlk kez gelen kullanıcı hoş geldin kartını görür; son düğmeye basınca
//     "Kişisel Yol Haritanı Oluştur" yanıp söner ve el işareti onu gösterir.
//   • Kişisel haritasını bir kez oluşturmuş kullanıcı kartı HİÇ görmez; yalnızca
//     harita kartında "Devam Et"i gösteren el işareti vardır.
//   • Kaldığı yer kart satırı değil, kapatılabilir küçük bir bildirimdir.
//   • Hangi sayfada olursa olsun yol haritası tek düğmeyle (🗺️) açılır.
import { test, expect, type Page } from '@playwright/test';
import { MAP_C1 } from '../src/data/qaMentorData.js';
import { PROFILE_VERSION } from '../src/utils/careerMapProfile.js';
import { GUIDED_STAGES } from '../src/utils/guidedLearningPath.js';
import { waitForAppReady } from './helpers/app-ready';

test.use({ serviceWorkers: 'block' });

const PROFILE_KEY = 'qaMentorProfile';
const COMPLETED_KEY = 'learnqa_completed_routes';
const ONBOARDING_KEY = 'learnqa_onboarding_seen';
const LAST_POSITION_KEY = 'learnqa_last_position';

const memberProfile = () => ({
    version: PROFILE_VERSION,
    answers: { level: 'coder', lang: 'java', uiTool: 'selenium', weeklyHours: 8 },
    mapId: 'map_c1',
    nodes: MAP_C1.nodes.map((n: any) => ({ route: n.route, title: n.title, emoji: n.emoji })),
    createdAt: '2026-11-01T10:00:00.000Z',
});

// Yalnızca İLK yüklemede yazar: sayfanın kendi yazdıklarını (görüldü bayrağı,
// kapatılan bildirim) yeniden yüklemede ezmemek için.
async function seed(page: Page, entries: Record<string, string>) {
    await page.addInitScript((e) => {
        if (window.sessionStorage.getItem('__seeded')) return;
        window.sessionStorage.setItem('__seeded', '1');
        for (const [k, v] of Object.entries(e)) window.localStorage.setItem(k, v);
    }, entries);
}

const roadmapBtn = (page: Page) => page.getByTestId('roadmap-btn');

test.describe('Ana sayfa — ilk ziyaret ve dönen kullanıcı', () => {
    test('ilk ziyaret: kart görünür, son düğmeden sonra harita düğmesi yanıp söner ve el işareti onu gösterir', async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        const tour = page.getByTestId('onboarding-tour');
        await expect(tour).toBeVisible();
        await expect(tour).toContainText("LearnQA.dev'e hoş geldin!");
        await expect(tour).toContainText('Python, Selenium, Playwright gibi QA otomasyon araçlarını');

        // Kart açıkken düğme işaretlenmez: kart zaten anlatıyor.
        const cta = page.getByTestId('start-band-roadmap');
        await expect(cta).toHaveAttribute('data-cue', 'off');
        await expect(page.getByTestId('roadmap-hand')).toHaveCount(0);

        await page.getByTestId('onboarding-next').click();
        await page.getByTestId('onboarding-next').click();
        // Son adım artık var olmayan bir karta değil, gerçek düğmeye işaret eder.
        await expect(tour).toContainText('Kişisel Yol Haritanı Oluştur');
        await page.getByTestId('onboarding-next').click();

        await expect(tour).toHaveCount(0);
        await expect(cta).toHaveAttribute('data-cue', 'on');
        await expect(cta).toHaveClass(/roadmap-cue-pulse/);
        const hand = page.getByTestId('start-band').getByTestId('roadmap-hand');
        await expect(hand).toBeVisible();
        await expect(cta).toBeFocused();

        // El işareti düğmenin hemen solunda, aynı satırda.
        const h = (await hand.boundingBox())!;
        const c = (await cta.boundingBox())!;
        expect(h.x + h.width).toBeLessThanOrEqual(c.x + 1);
        expect(c.x - (h.x + h.width)).toBeLessThan(24);
        expect(Math.abs((h.y + h.height / 2) - (c.y + c.height / 2))).toBeLessThan(12);

        // Kart bir daha açılmaz; harita oluşturulana kadar işaret durur.
        await page.reload();
        await waitForAppReady(page, { timeout: 30_000 });
        await expect(page.getByTestId('start-band')).toBeVisible();
        await expect(tour).toHaveCount(0);
        await expect(cta).toHaveAttribute('data-cue', 'on');
    });

    test('haritasını oluşturmuş kullanıcı: hoş geldin kartı HİÇ çıkmaz, el işareti harita kartındaki "Devam Et"i gösterir', async ({ page }) => {
        test.setTimeout(60_000);
        // Görüldü bayrağı YOK (ör. başka bir cihazda oluşturulmuş harita):
        // harita kaydının kendisi kartı kapatmaya yeter.
        await seed(page, {
            [PROFILE_KEY]: JSON.stringify(memberProfile()),
            [COMPLETED_KEY]: JSON.stringify([MAP_C1.nodes[0].route]),
        });
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        const row = page.getByTestId('continue-map-row');
        await expect(row).toBeVisible();
        await expect(page.getByTestId('onboarding-tour')).toHaveCount(0);
        await expect(page.getByTestId('start-band')).toHaveCount(0);
        await expect(row.getByTestId('roadmap-hand')).toBeVisible();
        await expect(row.getByRole('link', { name: /Devam Et/ })).toHaveAttribute('href', MAP_C1.nodes[1].route);
        // Kaldığı yer kaydı yoksa bildirim de yok.
        await expect(page.getByTestId('resume-toast')).toHaveCount(0);
    });

    test('kaldığı yer kapatılabilir bir bildirimdir; kapatılınca aynı oturumda tekrar çıkmaz', async ({ page }) => {
        test.setTimeout(60_000);
        await seed(page, {
            [PROFILE_KEY]: JSON.stringify(memberProfile()),
            [LAST_POSITION_KEY]: JSON.stringify({ route: '/sql', tabIndex: 2, ts: Date.now() }),
        });
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        const toast = page.getByTestId('resume-toast');
        await expect(toast).toBeVisible();
        await expect(toast).toContainText('SQL');
        // Harita kartında kaldığı yer satırı yok: tek yer bildirim.
        await expect(page.getByTestId('continue-banner').getByTestId('resume-link')).toHaveCount(0);

        await page.getByTestId('resume-toast-close').click();
        await expect(toast).toHaveCount(0);
        await page.reload();
        await waitForAppReady(page, { timeout: 30_000 });
        await expect(page.getByTestId('continue-map-row')).toBeVisible();
        await expect(toast).toHaveCount(0);
    });

    test('hoş geldin kartı açıkken kaldığı yer bildirimi beklemede kalır, kart kapanınca çıkar', async ({ page }) => {
        test.setTimeout(60_000);
        await seed(page, { [LAST_POSITION_KEY]: JSON.stringify({ route: '/sql', tabIndex: 2, ts: Date.now() }) });
        await page.goto('/');
        await waitForAppReady(page, { timeout: 30_000 });

        await expect(page.getByTestId('onboarding-tour')).toBeVisible();
        await expect(page.getByTestId('resume-toast')).toHaveCount(0);
        await page.getByTestId('onboarding-close').click();
        await expect(page.getByTestId('resume-toast')).toBeVisible();
    });
});

test.describe('🗺️ — yol haritası her sayfadan tek düğmeyle', () => {
    test('/sql, haritası olmayan kullanıcı: 10 adımlık yol açılır, bulunduğu adım işaretli, Esc kapatır', async ({ page }) => {
        test.setTimeout(60_000);
        await seed(page, { [ONBOARDING_KEY]: 'true' });
        await page.goto('/sql');
        await waitForAppReady(page, { timeout: 30_000 });

        await expect(roadmapBtn(page)).toHaveCount(1);
        await expect(roadmapBtn(page)).toHaveAttribute('aria-label', 'Yol haritanı göster');
        await roadmapBtn(page).click();

        const panel = page.getByTestId('roadmap-panel');
        await expect(panel).toBeVisible();
        await expect(panel.getByTestId('roadmap-stage')).toHaveCount(GUIDED_STAGES.length);
        const sqlStage = GUIDED_STAGES.findIndex((s) => s.lessons.includes('/sql'));
        await expect(panel.getByTestId('roadmap-stage').nth(sqlStage).getByTestId('roadmap-here')).toBeVisible();
        await expect(panel.getByTestId('roadmap-here')).toHaveCount(1);
        await expect(panel.getByTestId('roadmap-panel-cta')).toHaveAttribute('href', '/qa-mentor');
        await expect(panel.getByTestId('roadmap-panel-cta')).toContainText('Kişisel Yol Haritanı Oluştur');

        const urlBefore = page.url();
        await page.keyboard.press('Escape');
        await expect(panel).toHaveCount(0);
        await expect(roadmapBtn(page)).toBeFocused();
        expect(page.url(), 'panel sayfadan çıkarmaz').toBe(urlBefore);
    });

    test('/selenium, haritası olan kullanıcı: kendi adımları, ilerleme ve "Buradasın"; adıma tıklayınca o derse gider', async ({ page }) => {
        test.setTimeout(60_000);
        await seed(page, {
            [PROFILE_KEY]: JSON.stringify(memberProfile()),
            [COMPLETED_KEY]: JSON.stringify([MAP_C1.nodes[0].route]),
        });
        await page.goto('/selenium');
        await waitForAppReady(page, { timeout: 30_000 });
        await roadmapBtn(page).click();

        const panel = page.getByTestId('roadmap-panel');
        await expect(panel).toContainText('Kişisel Yol Haritan');
        const nodes = panel.getByTestId('roadmap-node');
        await expect(nodes).toHaveCount(MAP_C1.nodes.length);
        await expect(panel.getByTestId('roadmap-panel-progress')).toContainText(`1/${MAP_C1.nodes.length}`);
        await expect(nodes.nth(0)).toHaveAttribute('data-state', 'done');
        await expect(nodes.nth(1)).toHaveAttribute('data-state', 'next');

        const seleniumIdx = MAP_C1.nodes.findIndex((n: any) => n.route === '/selenium');
        expect(seleniumIdx, 'haritada /selenium olmalı').toBeGreaterThan(-1);
        await expect(nodes.nth(seleniumIdx).getByTestId('roadmap-here')).toBeVisible();

        const target = MAP_C1.nodes[1].route;
        await nodes.nth(1).click();
        await expect(page).toHaveURL(new RegExp(`${target}$`));
        await expect(panel).toHaveCount(0);
    });

    test('/en/sql — İngilizce etiket ve başlık', async ({ page }) => {
        test.setTimeout(60_000);
        await seed(page, { [ONBOARDING_KEY]: 'true' });
        await page.goto('/en/sql');
        await waitForAppReady(page, { timeout: 30_000 });
        await expect(roadmapBtn(page)).toHaveAttribute('aria-label', 'Show your roadmap');
        await roadmapBtn(page).click();
        await expect(page.getByTestId('roadmap-panel')).toContainText('Learning Path');
        await expect(page.getByTestId('roadmap-panel-cta')).toContainText('Build Your Personal Roadmap');
    });

    test('/qa-shop — otomasyon hedefinde 🗺️ yok', async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto('/qa-shop');
        await waitForAppReady(page, { timeout: 30_000 });
        // Sayfanın kendi "başa dön" düğmesi göründüyse sayfa hazırdır.
        await expect(page.getByTestId('basa-don')).toHaveCount(1);
        await expect(roadmapBtn(page)).toHaveCount(0);
    });

    for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 740 }]) {
        test(`/ @${viewport.width}px — 🗺️ ekranın içinde, 🏠 ile ve kaldığı yer bildirimiyle çakışmaz, en üstte`, async ({ page }) => {
            test.setTimeout(60_000);
            await page.setViewportSize(viewport);
            await seed(page, {
                [ONBOARDING_KEY]: 'true',
                [LAST_POSITION_KEY]: JSON.stringify({ route: '/sql', tabIndex: 2, ts: Date.now() }),
            });
            await page.goto('/');
            await waitForAppReady(page, { timeout: 30_000 });
            await expect(page.getByTestId('resume-toast')).toBeVisible();

            const box = (await roadmapBtn(page).boundingBox())!;
            expect(box.x).toBeGreaterThanOrEqual(0);
            expect(box.y).toBeGreaterThanOrEqual(0);
            expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
            expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);

            const overlaps = (a: any, b: any) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
            for (const id of ['back-to-top-btn', 'resume-toast']) {
                const o = await page.getByTestId(id).boundingBox();
                expect(o, `${id} render edilmedi`).not.toBeNull();
                expect(overlaps(box, o), `🗺️ ${id} ile çakışıyor`).toBe(false);
            }
            // Bildirim de sağ alttaki sohbet düğmesinin üstüne binmemeli.
            const toast = (await page.getByTestId('resume-toast').boundingBox())!;
            const chat = page.locator('div.fixed.right-4 > button');
            for (let i = 0; i < await chat.count(); i++) {
                const o = await chat.nth(i).boundingBox();
                if (o) expect(overlaps(toast, o), `bildirim yüzen düğme #${i} ile çakışıyor`).toBe(false);
            }

            const onTop = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest('[data-testid="roadmap-btn"]'),
                { x: box.x + box.width / 2, y: box.y + box.height / 2 });
            expect(onTop, '🗺️ başka bir öğenin altında kalıyor').toBe(true);
        });
    }
});
