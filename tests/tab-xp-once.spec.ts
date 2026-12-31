import { test, expect, type Page } from '@playwright/test';
import { waitForAppReady } from './helpers/app-ready';
import { TOPIC_FILMS } from '../src/data/topicFilms.js';
import { pythonData } from '../src/data/pythonData.js';
import { sectionSlugForIndex } from '../src/utils/sectionRoutes.js';

test.use({ serviceWorkers: 'block' });

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const USER_ID = '00000000-0000-4000-8000-000000000001';

// Üye oturumu ve sunucu taklit edilir: gerçek hesaba ve liderlik tablosuna
// dokunulmaz. user_progress satırları bellekte tutulur, XP çağrıları sayılır.
async function mockMember(page: Page, rows: Record<string, any> = {}) {
    const calls = { xp: 0, rows };
    const json = (body: unknown, headers = {}) => ({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'content-range', ...headers }, body: JSON.stringify(body) });
    await page.route(`${SUPABASE_URL}/**`, async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        const single = (request.headers().accept || '').includes('pgrst.object');
        if (request.method() === 'OPTIONS') return route.fulfill(json({}));
        if (url.pathname.endsWith('/rpc/increment_user_xp')) { calls.xp += 1; return route.fulfill(json(calls.xp * 10)); }
        if (url.pathname.endsWith('/user_progress')) {
            const key = (l: string, t: string) => `${l}|${t}`;
            if (request.method() === 'POST') {
                const row = request.postDataJSON();
                calls.rows[key(row.lesson_slug, row.topic_slug)] = { ...calls.rows[key(row.lesson_slug, row.topic_slug)], ...row };
                return route.fulfill({ ...json([]), status: 201 });
            }
            // HEAD: rozet sayımı · GET: üyenin tamamladığı konular
            const done = Object.values(calls.rows).filter((row: any) => row.completed_at);
            return route.fulfill(json(single ? null : done, { 'content-range': `*/${done.length}` }));
        }
        return route.fulfill(json(single ? null : []));
    });
    await page.addInitScript(({ key, session }) => localStorage.setItem(key, JSON.stringify(session)), {
        key: `sb-${new URL(SUPABASE_URL!).hostname.split('.')[0]}-auth-token`,
        session: {
            access_token: ['{"alg":"HS256","typ":"JWT"}', JSON.stringify({ sub: USER_ID, exp: 4102444800, role: 'authenticated' }), 'x'].map((p) => Buffer.from(p).toString('base64url')).join('.'),
            refresh_token: 'x', token_type: 'bearer', expires_in: 3600, expires_at: 4102444800,
            user: { id: USER_ID, aud: 'authenticated', role: 'authenticated', email: 'uye@example.com', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' },
        },
    });
    return calls;
}

test.describe('sekme tamamlama XP\'si', () => {
    test.skip(!SUPABASE_URL, 'Supabase yapılandırılmamış');

    // Elle işaretlenebilen sekme: quiz ve mülakat bloğu yok.
    const sections = (pythonData as any).tr.sections;
    const tab = sections.findIndex((s: any) => !s.blocks.some((b: any) => ['quiz', 'quiz-fill', 'interview-questions'].includes(b.type)));

    async function openLesson(page: Page) {
        expect(tab, 'quizsiz sekme bulunamadı').toBeGreaterThanOrEqual(0);
        await page.goto(tab === 0 ? '/python' : `/python/${sectionSlugForIndex('/python', tab)}`);
        await waitForAppReady(page, { timeout: 30_000 });
        return page.locator('button[title] [role="checkbox"]').nth(tab);
    }

    test('işareti kaldırıp yeniden koymak ikinci kez XP vermez', async ({ page }) => {
        const calls = await mockMember(page);
        const checkbox = await openLesson(page);
        for (const state of ['true', 'false', 'true']) {
            await checkbox.click();
            await expect(checkbox).toHaveAttribute('aria-checked', state);
            await page.waitForTimeout(600);
        }
        expect(calls.xp).toBe(1);

        // Yeni oturum (bellekteki kayıt gider): karar sunucudaki kayıttan verilir.
        const again = await openLesson(page);
        await expect(again).toHaveAttribute('aria-checked', 'true');
        await again.click();
        await expect(again).toHaveAttribute('aria-checked', 'false');
        await again.click();
        await expect(again).toHaveAttribute('aria-checked', 'true');
        await page.waitForTimeout(1000);
        expect(calls.xp).toBe(1);
    });

    test('başka cihazda tamamlanmış sekme yeniden XP vermez, "kaldığın yeri kaydet" bunu bozmaz', async ({ page }) => {
        const calls = await mockMember(page);
        const checkbox = await openLesson(page);
        await checkbox.click();
        await expect.poll(() => calls.xp).toBe(1);
        await page.getByTestId('save-progress-btn').click();
        await expect.poll(() => Object.values(calls.rows)[0]?.status).toBe('started');

        // İkinci cihaz: tarayıcıda ilerleme yok, yalnızca sunucudaki kayıt var.
        await page.evaluate(() => Object.keys(localStorage).filter((k) => /^(progress|quizProgress)_/.test(k)).forEach((k) => localStorage.removeItem(k)));
        const other = await openLesson(page);
        await expect(other).toHaveAttribute('aria-checked', 'false');
        await other.click();
        await expect.poll(() => Object.values(calls.rows)[0]?.status).toBe('completed');
        await page.waitForTimeout(800);
        expect(calls.xp).toBe(1);
    });

    test('hızlı art arda işaretlemek de tek XP verir', async ({ page }) => {
        const calls = await mockMember(page);
        const checkbox = await openLesson(page);
        for (let i = 0; i < 3; i += 1) await checkbox.click();
        await expect(checkbox).toHaveAttribute('aria-checked', 'true');
        await page.waitForTimeout(1500);
        expect(calls.xp).toBe(1);
    });
});

test('film, yazı tipleri inemese de hatasız açılır', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    let blocked = 0;
    await page.route(/fonts\.gstatic\.com/, (route) => { blocked += 1; return route.abort(); });
    await page.goto(`/films/player.html?s=${Object.keys(TOPIC_FILMS)[0].replace('/', '--')}&lang=tr`);
    await expect(page.locator('html')).toHaveAttribute('data-ready', '1');
    expect(blocked, 'yazı tipi isteği hiç kesilmedi').toBeGreaterThan(0);
    expect(errors).toEqual([]);
});
