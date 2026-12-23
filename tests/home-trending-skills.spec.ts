import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// "Bu Hafta En Çok Aranan Skill'ler" kartı ana sayfanın EN ÜSTÜNDE durur:
// başlangıç bandının hemen altında, hero'nun üstünde. Ziyaretçi sayfayı
// açtığında kaydırmadan görmeli (kullanıcı kararı, 2026-12-23 — önceden
// sayfanın en dibinde, yorumların hemen üstündeydi).
//
// Veri Supabase'den gelir; yerel/CI build'in baktığı test projesinde tablo
// yoktur. Bu yüzden iki cevap da burada sabitlenir. Ağ kesme servis
// çalışanının ele aldığı isteklere ulaşamadığı için servis çalışanı kapatılır.

test.use({ serviceWorkers: 'block' });

const SKILLS = ['Selenium', 'Java', 'API Testing', 'SQL', 'Playwright'].map((skill_name, i) => ({
    skill_name,
    frequency: 20 - i,
}));

async function stubTrending(page) {
    await page.route(/\/rest\/v1\/trending_skills_meta/, (route) =>
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                window_start: '2026-12-15',
                window_end: '2026-12-22',
                postings_scanned: 42,
                sources: ['LinkedIn'],
            }),
        }),
    );
    await page.route(/\/rest\/v1\/trending_skills\?/, (route) =>
        route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(SKILLS) }),
    );
}

test.describe("Ana sayfa — Bu Hafta En Çok Aranan Skill'ler", () => {
    for (const [w, h, label] of [
        [1280, 800, 'masaüstü'],
        [375, 812, 'mobil'],
    ] as const) {
        test(`/ — ${label}: kart ilk ekranda, hero başlığının üstünde`, async ({ page }) => {
            await page.setViewportSize({ width: w, height: h });
            // Hoş geldin kartı mobilde alt yarıyı kaplar; burada ölçülen kartın
            // KONUMU, o yüzden karşılama turu bitmiş sayılır.
            await page.addInitScript(() => localStorage.setItem('learnqa_onboarding_seen', 'true'));
            await stubTrending(page);
            await page.goto('/');
            await waitForAppReady(page);

            const card = page.getByTestId('home-trending-skills');
            await expect(card).toContainText(/Bu Hafta En Çok Aranan/i);
            await expect(card.getByRole('link', { name: 'Selenium' })).toHaveAttribute('href', '/selenium');

            // Görünür değil, KONUM doğrulanır: kartın tamamı ilk ekranda olmalı.
            const box = await card.boundingBox();
            expect(box, 'kart render edilmedi').not.toBeNull();
            expect(box!.y).toBeGreaterThanOrEqual(0);
            expect(box!.y + box!.height).toBeLessThanOrEqual(h);

            // Sıra: kart, sayfanın ana başlığından (h1) önce gelir.
            const heroTop = (await page.locator('h1').first().boundingBox())!.y;
            expect(box!.y).toBeLessThan(heroTop);
        });
    }

    test('/ — veri gelmezse boş kutu kalmaz', async ({ page }) => {
        await page.route(/\/rest\/v1\/trending_skills/, (route) =>
            route.fulfill({ status: 404, contentType: 'application/json', body: '{"code":"PGRST205"}' }),
        );
        await page.goto('/');
        await waitForAppReady(page);
        await expect(page.getByTestId('home-trending-skills')).toBeHidden();
    });
});
