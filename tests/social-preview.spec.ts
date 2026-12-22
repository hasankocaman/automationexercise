import { test, expect } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';

// Paylaşım önizleme görseli (og:image).
//
// Bir link LinkedIn / X / WhatsApp / Slack'te paylaşıldığında görünen kart.
// Sosyal ağ botları JavaScript ÇALIŞTIRMAZ: görseli yalnızca sunucudan gelen
// ham HTML'den okurlar. Bu yüzden asıl doğrulama tarayıcıyla değil, botun
// yaptığı gibi düz bir HTTP isteğiyle yapılır — React'in sonradan yazdığı etiket
// bir bot için YOKTUR.
//
// Build kapısı (check-dist-seo) dosyaların dist/ içinde durduğunu doğrular; bu
// testler bir adım ötesini, yani o dosyaların gerçekten SERVİS edildiğini ve
// etiketteki adresin çözüldüğünü doğrular.

const SITE = 'https://learnqa.dev';

function metaContent(html: string, attr: 'property' | 'name', key: string): string | null {
    const match = html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`));
    return match ? match[1] : null;
}

/** PNG başlığından genişlik/yükseklik: IHDR 16. ve 20. bayttan başlar. */
function pngSize(body: Buffer): { width: number; height: number } {
    expect(body.subarray(1, 4).toString('latin1'), 'dosya PNG olmalı').toBe('PNG');
    return { width: body.readUInt32BE(16), height: body.readUInt32BE(20) };
}

const SHELLS = [
    { url: '/', image: '/og/home-tr.png', why: 'ana sayfa (TR)' },
    { url: '/en', image: '/og/home-en.png', why: 'ana sayfa (EN)' },
    { url: '/jmeter', image: '/og/jmeter-tr.png', why: 'ders sayfası (TR)' },
    { url: '/en/jmeter', image: '/og/jmeter-en.png', why: 'ders sayfası (EN)' },
    { url: '/sql/sql-joins', image: '/og/sql-tr.png', why: 'sekme adresi hub görselini kullanır' },
    { url: '/qa-shop', image: '/og/qa-shop-tr.png', why: 'TopicPage kullanmayan özel sayfa' },
    { url: '/login', image: '/og/home-tr.png', why: 'indekslenmeyen sayfa ana sayfa kartına düşer' },
] as const;

test.describe('Paylaşım önizleme görseli — botun gördüğü ham HTML', () => {
    for (const shell of SHELLS) {
        test(`${shell.url} → ${shell.image} (${shell.why})`, async ({ request }) => {
            const page = await request.get(shell.url);
            expect(page.ok()).toBeTruthy();
            const html = await page.text();

            const ogImage = metaContent(html, 'property', 'og:image');
            expect(ogImage, 'og:image etiketi ham HTML\'de olmalı').not.toBeNull();
            // Mutlak adres + sürüm parametresi: göreli adresi botlar çözmez.
            expect(ogImage).toMatch(new RegExp(`^${SITE}${shell.image.replace('.', '\\.')}\\?v=\\d+$`));
            expect(metaContent(html, 'name', 'twitter:image')).toBe(ogImage);
            expect(metaContent(html, 'name', 'twitter:card')).toBe('summary_large_image');
            expect(metaContent(html, 'property', 'og:image:width')).toBe('1200');
            expect(metaContent(html, 'property', 'og:image:height')).toBe('630');

            // Etiket doğru ama dosya servis edilmiyorsa paylaşım yine görselsiz
            // çıkar — adresi gerçekten iste.
            const image = await request.get(new URL(ogImage!).pathname);
            expect(image.status(), `${shell.image} servis edilmeli`).toBe(200);
            expect(image.headers()['content-type']).toContain('image/png');
            const body = await image.body();
            expect(pngSize(body)).toEqual({ width: 1200, height: 630 });
            // Boş/tek renk bir görsel birkaç KB tutar; gerçek kart on binlerce bayttır.
            expect(body.length).toBeGreaterThan(30_000);
        });
    }

    test('TR ve EN kartı aynı dosya değil', async ({ request }) => {
        const tr = await (await request.get('/og/jmeter-tr.png')).body();
        const en = await (await request.get('/og/jmeter-en.png')).body();
        expect(tr.equals(en)).toBe(false);
    });
});

test.describe('Paylaşım önizleme görseli — istemci içi gezinme', () => {
    test('dil ve sayfa değişince etiket de değişir', async ({ page }) => {
        const ogImage = () => page.locator('meta[property="og:image"]').getAttribute('content');

        await page.goto('/jmeter');
        await waitForAppReady(page);
        await expect.poll(ogImage).toContain('/og/jmeter-tr.png');
        // Tek etiket: çalışma anı kabuğun yazdığını GÜNCELLER, ikincisini eklemez.
        await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
        await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(1);

        await page.locator('[data-testid="language-toggle"] button', { hasText: 'ENG' }).click();
        await expect(page).toHaveURL(/\/en\/jmeter/);
        await expect.poll(ogImage).toContain('/og/jmeter-en.png');

        await page.locator('[data-testid="topic-back-btn"]').click();
        await expect(page).toHaveURL(/\/en\/?$/);
        await expect.poll(ogImage).toContain('/og/home-en.png');
        await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    });
});
