import { test, expect } from '@playwright/test';
import { ROUTE_SEO } from '../src/utils/seo.js';
import { waitForAppReady } from './helpers/app-ready';

// Ana sayfa footer'ı sitedeki TÜM herkese açık sayfalara bağlanır
// (kullanıcı bulgusu, 2026-12-23: footer elle yazılmış 13 bağlantıydı, 39
// dersin çoğu yoktu). Beklenen liste sitenin SEO kaydından türetilir: arama
// motoruna açılan her sayfa footer'da da olmalı. Yeni bir sayfa eklenip
// footer'a girmezse bu test kırılır.

const INDEXABLE = (ROUTE_SEO as Array<{ path: string; noindex?: boolean; dynamic?: boolean }>)
    .filter((r) => r.path !== '/' && !r.noindex && !r.dynamic)
    .map((r) => r.path);

test('/ — footer her herkese açık sayfaya bağlanır', async ({ page }) => {
    await page.goto('/');
    await waitForAppReady(page);
    const footer = page.getByTestId('home-footer-links');
    await footer.scrollIntoViewIfNeeded();

    const hrefs = new Set(
        await footer.locator('a[href^="/"]').evaluateAll((els) => els.map((a) => a.getAttribute('href'))),
    );
    const missing = INDEXABLE.filter((p) => !hrefs.has(p));
    expect(missing, `footer'da olmayan sayfalar: ${missing.join(', ')}`).toEqual([]);
    expect(INDEXABLE.length).toBeGreaterThan(40);
});

test('/en — footer bağlantıları İngilizce oturumda /en altında kalır', async ({ page }) => {
    await page.goto('/en/');
    await waitForAppReady(page);
    const link = page.getByTestId('home-footer-links').getByRole('link', { name: 'Kafka' });
    await expect(link).toHaveAttribute('href', '/en/kafka');
});
