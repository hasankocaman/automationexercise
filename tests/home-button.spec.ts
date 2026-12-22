import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// 🏠 düğmesi: her sayfada TEK kopya, bulunduğu sayfanın başına kaydırır
// (kullanıcı kararı, 2026-12-22 — sayfadan çıkmaz). Bileşen App.jsx'te tek
// yerde render edilir (src/components/HomeButton.jsx).
//
// Neden var: önceden 12 sayfada ayrı kopyalar vardı; ana sayfada hiç yoktu ve
// ders sayfalarındaki kopya sohbet düğmesiyle aynı köşeye oturup onu örtüyordu.
// Görünürlük tek başına bir şey kanıtlamaz — bu yüzden hem DAVRANIŞ (kaydırma)
// hem KONUM (diğer yüzen düğmelerle kesişmeme) ölçülür.

// Her sayfa türünden bir temsilci: ana sayfa, ortak ders sayfası, kendi
// başlığı olan sayfalar (algoritma, belge okuyucu, karşılaştırma) ve araç sayfası.
const ROUTES = ['/', '/sql', '/algorithms', '/java-document', '/test-frameworks', '/qa-mentor'];

const homeButton = (page: Page) => page.getByTestId('back-to-top-btn');

// Kendi kendine kaydıran sayfalar: hazır olmadan 🏠'a basılırsa sayfanın KENDİ
// kaydırması düğmenin işini geri alır ve test ürünü değil yarışı ölçer.
// /qa-mentor sihirbazı her yeni bot mesajında sohbetin sonuna kaydırır
// (scrollIntoView); ilk soru seçenekleri belirince durulur.
const SETTLED: Record<string, string> = {
    '/qa-mentor': '[data-testid="mentor-option-L_ZERO"]',
};

// Kısa sayfalar (sihirbaz gibi) 2500 px kaydırılamaz; o yüzden "aşağıda mıyız"
// eşiği sayfanın kendi kaydırılabilir yüksekliğinden türetilir.
async function scrollDown(page: Page) {
    const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    expect(max, 'sayfa kaydırılamıyor — test anlamsız olur').toBeGreaterThan(100);
    await page.mouse.wheel(0, 2500);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(Math.min(400, max / 2));
}

function overlaps(a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }) {
    return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
}

for (const route of ROUTES) {
    test(`${route} — tek 🏠 var ve basınca sayfanın başına döner, sayfadan çıkmaz`, async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto(route);
        await waitForAppReady(page, { timeout: 30_000 });

        await expect(homeButton(page)).toHaveCount(1);
        await expect(homeButton(page)).toHaveAttribute('aria-label', 'Sayfanın başına dön');
        if (SETTLED[route]) {
            await expect(page.locator(SETTLED[route])).toBeVisible({ timeout: 30_000 });
            // Son yumuşak kaydırmanın da bitmesini bekle: iki ölçüm arasında scrollY sabit.
            await expect.poll(async () => {
                const a = await page.evaluate(() => window.scrollY);
                await page.waitForTimeout(300);
                return a === (await page.evaluate(() => window.scrollY));
            }).toBe(true);
        }

        await scrollDown(page);
        const urlBefore = page.url();
        await homeButton(page).click();
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
        expect(page.url()).toBe(urlBefore);
    });
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 740 }]) {
    test(`/sql @${viewport.width}px — 🏠 sohbet ve yorum düğmeleriyle çakışmaz, ekranın içinde`, async ({ page }) => {
        test.setTimeout(60_000);
        await page.setViewportSize(viewport);
        await page.goto('/sql');
        await waitForAppReady(page, { timeout: 30_000 });

        const box = await homeButton(page).boundingBox();
        expect(box, '🏠 render edilmedi').not.toBeNull();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.y).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
        expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);

        // Sağ alttaki diğer yüzen düğmeler (sohbet, yorumlar): hiçbiriyle kesişmemeli.
        const others = page.locator('div.fixed.right-4 > button');
        const n = await others.count();
        expect(n, 'karşılaştırılacak yüzen düğme bulunamadı').toBeGreaterThan(0);
        for (let i = 0; i < n; i++) {
            const o = await others.nth(i).boundingBox();
            if (o) expect(overlaps(box!, o), `🏠 yüzen düğme #${i} ile çakışıyor`).toBe(false);
        }

        // Noktasal kanıt: düğmenin ortasında EN ÜSTTE duran öğe düğmenin kendisi.
        const onTop = await page.evaluate(({ x, y }) => {
            const el = document.elementFromPoint(x, y);
            return !!el?.closest('[data-testid="back-to-top-btn"]');
        }, { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 });
        expect(onTop, '🏠 başka bir öğenin altında kalıyor').toBe(true);
    });
}

test('/en/sql — 🏠 İngilizce etiket taşır', async ({ page }) => {
    await page.goto('/en/sql');
    await waitForAppReady(page, { timeout: 30_000 });
    await expect(homeButton(page)).toHaveAttribute('aria-label', 'Back to top of page');
});

test('/qa-shop — site 🏠 yok; sayfanın kendi "başa dön" düğmesi var', async ({ page }) => {
    await page.goto('/qa-shop');
    await waitForAppReady(page, { timeout: 30_000 });
    await expect(page.getByTestId('basa-don')).toHaveCount(1);
    await expect(homeButton(page)).toHaveCount(0);
});
