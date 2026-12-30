import { test, expect } from '@playwright/test';
import { readFile, access } from 'node:fs/promises';
import { ROUTE_SEO, LOCALES, localizedPath, SITE_URL } from '../src/utils/seo.js';
import { buildSectionSeoIndex } from '../scripts/lib/sectionSeo.mjs';
import { CATALOG as PRACTICE_CATALOG } from '../src/data/algorithmPractice/catalog.js';
import { SECTION_SLUGS } from '../src/data/generated/sectionSlugs.js';
import { waitForAppReady } from './helpers/app-ready';

// SEO Faz 2 — otomasyon dışında kalmış çıktı doğrulamaları.
//
// Bu dosya, `seo-i18n-routing.spec.ts`'in TARAYICI davranışını doğrulamasını
// tamamlar: burada denetlenen şeyler yalnızca BUILD ÇIKTISINDA yaşıyor
// (sitemap, statik shell'lerdeki JSON-LD, chunk bölme) ve daha önce hiçbir
// otomatik kontrol tarafından doğrulanmıyordu:
//
//   - Sitemap + `xhtml:link` alternatifleri: üretiliyordu ama üretilen dosyayı
//     okuyup doğrulayan HİÇBİR ŞEY yoktu — yarım üretilse build yeşil kalırdı.
//   - JSON-LD: `check-dist-seo.mjs` yalnızca SAYIP yazdırıyordu, sayı sıfıra
//     düşse bile build'i KIRMIYORDU.
//   - Kod bölme: büyük veri chunk'ının ilk boyayı bloklamadığı iddiası hiç
//     ölçülmüyordu; testler yalnızca yükleme göstergesini bekliyordu.
//   - Sitemap'e hangi sayfaların GİRMEMESİ gerektiği hiç denetlenmiyordu;
//     korumalı/işlevsel sayfalar indekslenmeye sunuluyordu.
//
// `dist/` gereksinimi: her iki CI workflow'u da E2E'den ÖNCE `npm run build`
// çalıştırır, `pre-push` hook'u da build alır. Yerelde build almadıysan test
// sessizce geçmez — açık bir mesajla başarısız olur.

const DIST = 'dist';
// Sitemap'e giren küme: dinamik route'lar (parametrik) ve `noindex` işaretli
// korumalı/işlevsel sayfalar hariç. Shell'ler yine İKİ dilde üretilir — bu
// ayrım bilinçlidir (bkz. DEPLOY.md §9.2).
const ALL_SHELL_ROUTES = ROUTE_SEO.filter((entry: any) => !entry.dynamic);
const SITEMAP_ROUTES = ALL_SHELL_ROUTES.filter((entry: any) => !entry.noindex);
const NOINDEX_ROUTES = ALL_SHELL_ROUTES.filter((entry: any) => entry.noindex);

async function exists(path: string): Promise<boolean> {
    try { await access(path); return true; } catch { return false; }
}

async function readShell(routePath: string, locale: string): Promise<string> {
    const localized = localizedPath(routePath, locale);
    const file = localized === '/' ? `${DIST}/index.html` : `${DIST}${localized}/index.html`;
    return readFile(file, 'utf8');
}

// Shell'in <script type="application/ld+json"> bloklarını gerçekten PARSE eder —
// "metin içinde FAQPage geçiyor mu" kontrolü bozuk JSON'u yakalayamaz.
function parseJsonLd(html: string): any[] {
    const blocks: any[] = [];
    const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null) {
        const parsed = JSON.parse(m[1]);
        if (Array.isArray(parsed)) blocks.push(...parsed);
        else blocks.push(parsed);
    }
    return blocks;
}

// Sekme (bölüm) URL'leri (Documents/seo-phase-3-plan.md §3): indekslenebilir
// her bölüm de sitemap'e girer. Bu sayı build'den build'e içerik değiştikçe
// oynayabilir — sabit bir sayı YAZILMAZ, `sectionSeo.mjs`'teki AYNI hesaptan
// okunur ki bu test bağımsız bir "doğru sayı" icat etmiş olmasın.
let sectionUrlCount = 0;

test.beforeAll(async () => {
    expect(
        await exists(`${DIST}/index.html`),
        'dist/ bulunamadı — bu testler build ÇIKTISINI doğruluyor. Önce `npm run build` çalıştır.',
    ).toBe(true);

    const { index: sectionIndex } = await buildSectionSeoIndex(SECTION_SLUGS);
    sectionUrlCount = Object.values(sectionIndex).flat().filter((entry: any) => entry.indexable).length;
});

// Sitemap artık TEK dosya değil: `sitemap.xml` bir indeks, URL'ler dil × sayfa
// tipi kırılımıyla altı çocuk dosyada duruyor (bkz. scripts/generate-seo-files.mjs).
// Testler indeksin GÖSTERDİĞİ dosyaları okur — çocuk dosya adlarını burada
// sabitlemek, üretim tarafı değişince testin sessizce eski dosyayı okumasına
// (ve hep yeşil kalmasına) yol açardı.
async function readSitemapIndex(): Promise<string[]> {
    const xml = await readFile(`${DIST}/sitemap.xml`, 'utf8');
    expect(xml, 'sitemap.xml bir sitemapindex olmalı').toContain('<sitemapindex');
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

/** Tüm çocuk sitemap'lerdeki <url> bloklarını tek listede toplar. */
async function readAllSitemapUrlBlocks(): Promise<string[]> {
    const children = await readSitemapIndex();
    const blocks: string[] = [];
    for (const loc of children) {
        const file = loc.replace(SITE_URL, '');
        const xml = await readFile(`${DIST}${file}`, 'utf8');
        expect(xml, `${file} bir urlset olmalı`).toContain('<urlset');
        blocks.push(...xml.split('<url>').slice(1));
    }
    return blocks;
}

test.describe('SEO Faz 2 — sitemap çıktısı (O4)', () => {
    test('sitemap indeksi altı alt sitemap\'i gösterir ve hepsi diskte vardır', async () => {
        const children = await readSitemapIndex();
        // Dil × sayfa tipi kırılımı: bir grup sessizce düşerse Search Console'da
        // o grubun indekslenme oranı ölçülemez hale gelir.
        const expected = [
            `${SITE_URL}/sitemap-tr-hubs.xml`,
            `${SITE_URL}/sitemap-tr-sections.xml`,
            `${SITE_URL}/sitemap-tr-practice.xml`,
            `${SITE_URL}/sitemap-en-hubs.xml`,
            `${SITE_URL}/sitemap-en-sections.xml`,
            `${SITE_URL}/sitemap-en-practice.xml`,
        ];
        expect(children.sort()).toEqual(expected.sort());

        for (const loc of children) {
            const file = `${DIST}${loc.replace(SITE_URL, '')}`;
            expect(await exists(file), `indekste var ama diskte yok: ${file}`).toBe(true);
        }
    });

    test('sitemap her route\'u İKİ dilde içerir ve her girdide hreflang alternatifleri vardır', async () => {
        const urlBlocks = await readAllSitemapUrlBlocks();

        // (Hub route + indekslenebilir sekme + algoritma sorusu) sayısının TAM İKİ KATI — bir dil
        // sessizce düşerse yakalanır.
        expect(urlBlocks, 'sitemap URL sayısı (route + sekme + soru) × dil sayısına eşit olmalı')
            .toHaveLength((SITEMAP_ROUTES.length + sectionUrlCount + PRACTICE_CATALOG.length) * LOCALES.length);

        const locs = urlBlocks.map((b) => b.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '');
        expect(new Set(locs).size, 'sitemap\'te mükerrer <loc> var').toBe(locs.length);

        for (const loc of locs) {
            expect(loc, `<loc> mutlak production URL olmalı: ${loc}`).toContain(SITE_URL);
        }

        // Her URL girdisi hem tr hem en alternatifini göstermeli (hreflang çifti).
        for (const block of urlBlocks) {
            const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '(bilinmiyor)';
            for (const locale of LOCALES) {
                expect(block, `${loc}: hreflang="${locale}" alternatifi eksik`)
                    .toContain(`hreflang="${locale}"`);
            }
        }

        // Her route'un iki dilli URL'i gerçekten listede mi?
        for (const entry of SITEMAP_ROUTES) {
            for (const locale of LOCALES) {
                const expected = `${SITE_URL}${localizedPath(entry.path, locale)}`.replace(/\/$/, '') || SITE_URL;
                const found = locs.some((l) => l.replace(/\/$/, '') === expected);
                expect(found, `sitemap'te eksik URL: ${expected}`).toBe(true);
            }
        }
    });

    test('robots.txt sitemap\'e işaret eder ve crawl\'ı engellemez', async () => {
        const robots = await readFile(`${DIST}/robots.txt`, 'utf8');
        expect(robots).toContain(`${SITE_URL}/sitemap.xml`);
        // Tüm siteyi kapatan bir Disallow kazayla eklenirse tüm SEO işi çöper.
        expect(robots, 'robots.txt tüm siteyi Disallow ediyor').not.toMatch(/^\s*Disallow:\s*\/\s*$/m);
    });

    test('yayınlanan sitemap indeksi ve her çocuğu tarayıcıdan erişilebilir', async ({ request }) => {
        // Diskte doğru üretilmiş olması yetmez: indeks bir URL vaat ediyor ve o
        // URL sunucudan 200 dönmüyorsa arama motoru grubun tamamını kaçırır.
        const res = await request.get('/sitemap.xml');
        expect(res.status()).toBe(200);
        const indexBody = await res.text();
        const children = [...indexBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
        expect(children.length, 'indekste alt sitemap yok').toBe(LOCALES.length * 3);

        let total = 0;
        for (const loc of children) {
            const child = await request.get(loc.replace(SITE_URL, ''));
            expect(child.status(), `alt sitemap sunulamadı: ${loc}`).toBe(200);
            total += (await child.text()).split('<url>').length - 1;
        }
        expect(total).toBe((SITEMAP_ROUTES.length + sectionUrlCount + PRACTICE_CATALOG.length) * LOCALES.length);
    });
});

test.describe('SEO Faz 2 — zengin sonuç şeması (O6)', () => {
    const COURSE_ROUTE = '/selenium';

    // FAQPage kuralı: şemaya giren HER soru, AYNI sayfanın GÖRÜNÜR gövdesinde
    // bulunmalıdır. Bu yalnızca bir stil tercihi değil — arama motoru politikası
    // soru/cevabın kullanıcıya görünür olmasını şart koşar.
    //
    // Geçmiş: şema önce her ders sayfasında mülakat sorularından üretiliyordu ama
    // o sorular sayfada HİÇ görünmüyordu (yalnızca JSON-LD içindeydiler) ve
    // uygulamada %60 quiz barajının arkasındaydılar. Şema kaldırıldı; ana sayfaya
    // gate'siz "Mülakat Isınma Turu" bölümü eklenince koşul gerçekten sağlandı.
    //
    // SEO Faz 3 (Documents/seo-phase-3-plan.md §4 B2): FAQPage artık ana
    // sayfaya ÖZEL DEĞİL — herhangi bir ders sayfası, kilitsiz `faq` bloğu
    // (TopicPage.jsx, quiz/mülakat gating'ine TABİ DEĞİL) üzerinden kendi
    // FAQPage'ini üretebilir. Kural değişmedi: kaynağı ne olursa olsun her
    // soru/cevap aynı sayfada GÖRÜNÜR olmak zorunda — bu test artık TÜM
    // route'larda görünürlüğü doğruluyor, sadece ana sayfada değil.

    // generate-static-routes.mjs'teki escapeHtml ile aynı dönüşüm — görünür gövde
    // escape edilmiş, şema ham metin taşıyor.
    const escapeHtml = (v: string) => String(v)
        .replaceAll('&', '&amp;').replaceAll('"', '&quot;')
        .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

    test('Her FAQPage şemasının sorusu, bulunduğu sayfada GÖRÜNÜR', async () => {
        let homepageFaqCount = 0;
        let totalFaqPages = 0;

        for (const entry of ALL_SHELL_ROUTES) {
            for (const locale of LOCALES) {
                const html = await readShell(entry.path, locale);
                const faq = parseJsonLd(html).find((b) => b['@type'] === 'FAQPage');
                if (!faq) continue;

                totalFaqPages += 1;
                const visibleBody = html.replace(/<script[\s\S]*?<\/script>/g, '');
                expect(faq.mainEntity.length, `FAQPage boş soru listesiyle üretilmiş (${localizedPath(entry.path, locale)})`).toBeGreaterThanOrEqual(3);

                for (const q of faq.mainEntity) {
                    expect(q['@type']).toBe('Question');
                    expect(String(q.acceptedAnswer?.text ?? '').length, 'FAQ cevabı boş').toBeGreaterThan(0);
                    expect(
                        visibleBody.includes(escapeHtml(q.name)),
                        `FAQ sorusu sayfanın görünür gövdesinde YOK (${localizedPath(entry.path, locale)}): "${String(q.name).slice(0, 60)}..."`,
                    ).toBe(true);
                }

                // Dil doğruluğu: EN şemada Türkçeye özgü karakter olmamalı.
                if (locale === 'en') {
                    expect(JSON.stringify(faq), `EN FAQPage şemasında Türkçe sızıntısı (${localizedPath(entry.path, locale)})`).not.toMatch(/[ığşçöüİĞŞÇÖÜ]/);
                }
                if (entry.path === '/') homepageFaqCount += 1;
            }
        }

        // Ana sayfa her iki dilde de üretilmiş olmalı — biri sessizce düşerse yakalanır.
        expect(homepageFaqCount, 'ana sayfada FAQPage şeması iki dilde de bulunmalı').toBe(LOCALES.length);
        expect(totalFaqPages, 'hiçbir sayfada FAQPage şeması bulunamadı').toBeGreaterThanOrEqual(LOCALES.length);
    });

    test('Sekme (bölüm) shell\'lerinde FAQPage şeması ASLA yok', async () => {
        // FAQ, hub sayfasının İLK sekmesindeki `faq` bloğundan üretilir; sekme
        // URL'lerinin kendi shell'i bu şemayı TAŞIMAMALI (aksi hâlde aynı şema
        // birden fazla URL'de tekrarlanır — duplicate structured data sinyali).
        const sample = ['selenium/wait-strategies', 'sql/sql-joins'];
        for (const path of sample) {
            const html = await readFile(`${DIST}/${path}/index.html`, 'utf8');
            expect(html, `Sekme shell'i FAQPage taşımamalı: ${path}`).not.toContain('"@type": "FAQPage"');
        }
    });

    test('Course şeması geçerli ve ders sayfasında üretiliyor', async () => {
        const html = await readShell(COURSE_ROUTE, 'tr');
        const course = parseJsonLd(html).find((b) => b['@type'] === 'Course'); // bozuk JSON burada patlar
        expect(course, 'Course şeması üretilmemiş').toBeTruthy();
        expect(String(course.name).length).toBeGreaterThan(0);
        expect(course.provider?.name ?? course.provider, 'Course.provider eksik').toBeTruthy();
    });

    test('Course şeması sayfanın dilini yansıtır', async () => {
        const en = parseJsonLd(await readShell(COURSE_ROUTE, 'en')).find((b) => b['@type'] === 'Course');
        expect(JSON.stringify(en), 'EN Course şemasında Türkçe sızıntısı').not.toMatch(/[ığşçöüİĞŞÇÖÜ]/);
    });

    test('Course kapsamı sessizce sıfıra düşmez', async () => {
        // `check-dist-seo.mjs` bu sayıyı YAZDIRIYOR ama tek başına build'i kırmıyordu.
        // Alt eşik ölçülen mevcut kapsamın (68) belirgin altında — normal içerik
        // dalgalanmasında değil, gerçek bir üretim regresyonunda kırılır.
        let coursePages = 0;
        for (const entry of ALL_SHELL_ROUTES) {
            for (const locale of LOCALES) {
                if ((await readShell(entry.path, locale)).includes('"@type": "Course"')) coursePages += 1;
            }
        }
        expect(coursePages, 'Course şeması üretimi çöktü').toBeGreaterThanOrEqual(50);
    });
});

test.describe('İç bağlantı grafiği — konu kümeleri', () => {
    // Hub shell'lerinin alt bağlantı bloğu eskiden düz bir "herkes herkese"
    // listesiydi: her sayfa diğer 41 sayfaya link veriyordu. Konu sinyali
    // taşımıyordu ve hiçbir sayfayı öne çıkarmıyordu. Artık iki katmanlı:
    // kendi konu ailesi + her diğer kategoriden bir çapa sayfası.
    //
    // Kümeler UYDURULMUYOR, sitenin görünür site haritasından türetiliyor —
    // bu test tam olarak o eşleşmeyi doğrular. Ayrışırlarsa kullanıcının
    // gördüğü gruplama ile crawler'ın gördüğü grafik farklı şeyler söyler.
    const clusterFor = async (routePath: string) => {
        const { buildTopicClusters, clusterSiblings } = await import('../scripts/lib/topicClusters.mjs');
        return clusterSiblings(await buildTopicClusters(), routePath);
    };

    function fallbackBody(html: string): string {
        return /<main data-seo-fallback[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
    }

    test('hub shell\'i kendi konu ailesindeki sayfaların TAMAMINA link verir', async () => {
        // /selenium'un ailesi birden fazla üyeli — kümeleme burada görünür.
        const siblings = await clusterFor('/selenium');
        expect(siblings?.routes.length, '/selenium tek üyeli bir kümede — test artık bir şey kanıtlamıyor')
            .toBeGreaterThan(1);

        for (const locale of LOCALES) {
            const body = fallbackBody(await readShell('/selenium', locale));
            for (const sibling of siblings!.routes) {
                const href = `href="${localizedPath(sibling, locale)}"`;
                expect(body, `${locale}: /selenium shell'i aile üyesi ${sibling}'a link vermiyor`).toContain(href);
            }
        }
    });

    test('hub shell\'i artık TÜM route\'lara düz link vermiyor (ana sayfa hariç)', async () => {
        // Düz listeye geri dönülürse bu test kırmızıya döner. Ana sayfa
        // bilinçli istisnadır: sitenin dizini odur.
        const body = fallbackBody(await readShell('/selenium', 'tr'));
        const linked = new Set(
            [...body.matchAll(/href="(\/[^"#]*)"/g)]
                .map((m) => m[1])
                .filter((href) => SITEMAP_ROUTES.some((entry: any) => entry.path === href)),
        );
        expect(linked.size, `/selenium hub'ı ${linked.size} route'a link veriyor — düz listeye dönülmüş olabilir`)
            .toBeLessThan(SITEMAP_ROUTES.length - 5);
    });

    test('ana sayfa tam dizini taşımaya devam ediyor', async () => {
        // Bu, bağlantı grafiğinin güvenlik ağı: kümeleme yanlış kurulsa bile
        // her sayfa buradan bir link alır.
        for (const locale of LOCALES) {
            const body = fallbackBody(await readShell('/', locale));
            for (const entry of SITEMAP_ROUTES) {
                if (entry.path === '/') continue;
                expect(body, `${locale}: ana sayfa dizininde eksik route: ${entry.path}`)
                    .toContain(`href="${localizedPath(entry.path, locale)}"`);
            }
        }
    });
});

test.describe('Sitemap dışı bırakılan sayfalar (korumalı/işlevsel)', () => {
    // Bu sayfalar ziyaretçiye içerik göstermiyor (RequireAdmin/ProtectedRoute) ya
    // da işlevsel (login, OAuth callback). Sitemap "bunları indeksle" demektir;
    // oraya konulmaları thin content/soft 404 sinyali üretir ve `/auth/callback`
    // arama sonucundan tıklandığında bozuk bir akışa düşürür (DEPLOY.md §9.2).
    test('korumalı/işlevsel route\'lar sitemap\'te YOK', async () => {
        expect(NOINDEX_ROUTES.length, 'noindex işaretli route kalmamış — filtre kazayla kaldırılmış olabilir')
            .toBeGreaterThan(0);

        // ⚠ Yalnızca `sitemap.xml`'i okumak YETMEZ — o dosya artık bir indeks ve
        // içinde hiç sayfa URL'i yok, yani bu kontrol hep yeşil kalırdı. Sızıntı
        // ancak ÇOCUK sitemap'lerde görünür.
        const blocks = await readAllSitemapUrlBlocks();
        const locs = new Set(blocks.map((b) => b.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? ''));
        for (const entry of NOINDEX_ROUTES) {
            for (const locale of LOCALES) {
                const url = `${SITE_URL}${localizedPath(entry.path, locale)}`;
                expect(locs.has(url), `${entry.path} sitemap'e sızmış — indekslendikten sonra çıkarmak haftalar sürer`)
                    .toBe(false);
            }
        }
    });

    test('shell\'leri yine üretiliyor ama robots=noindex taşıyor', async () => {
        for (const entry of NOINDEX_ROUTES) {
            for (const locale of LOCALES) {
                // Shell ÜRETİLMELİ: GitHub Pages'te derin bağlantıda sert yenileme
                // (ör. /login'e doğrudan giriş) yalnızca statik shell varsa çalışır.
                const html = await readShell(entry.path, locale);
                expect(html, `${localizedPath(entry.path, locale)}: robots noindex eksik`)
                    .toContain('name="robots" content="noindex');
            }
        }
    });

    test('indekslenen sayfalara yanlışlıkla noindex bulaşmamış', async () => {
        for (const entry of SITEMAP_ROUTES.slice(0, 12)) {
            for (const locale of LOCALES) {
                const html = await readShell(entry.path, locale);
                expect(html, `${localizedPath(entry.path, locale)}: indekslenmesi gereken sayfada noindex var`)
                    .not.toContain('name="robots" content="noindex');
            }
        }
    });
});

test.describe('SEO Faz 2 — kod bölme / ilk boya (S1)', () => {
    const SPLIT_PAGES = [
        { route: '/java', chunk: 'JavaPage', data: 'javaData' },
        { route: '/typescript', chunk: 'TypeScriptPage', data: 'typescriptData' },
        { route: '/sql', chunk: 'SQLPage', data: 'sqlData' },
    ];

    for (const { chunk, data } of SPLIT_PAGES) {
        test(`${chunk} chunk'ı ${data}'yı STATİK değil DİNAMİK import ediyor`, async () => {
            const assets = await readFile(`${DIST}/.vite/manifest.json`, 'utf8').catch(() => null);
            // manifest yoksa dosya adından bul (hash'li isimler).
            const { readdir } = await import('node:fs/promises');
            const files = await readdir(`${DIST}/assets`);
            const pageFile = files.find((f) => f.startsWith(`${chunk}-`) && f.endsWith('.js'));
            expect(pageFile, `${chunk} chunk'ı bulunamadı`).toBeTruthy();

            const code = await readFile(`${DIST}/assets/${pageFile}`, 'utf8');
            const dataChunk = files.find((f) => f.startsWith(`${data}-`) && f.endsWith('.js'));
            expect(dataChunk, `${data} chunk'ı bulunamadı`).toBeTruthy();

            // Statik import olsaydı `from"./javaData-xxx.js"` biçiminde görünürdü;
            // ertelenmiş yükleme `import("./javaData-xxx.js")` biçimindedir.
            expect(code, `${chunk} ${data}'yı STATİK import ediyor — ilk boya yine bloklanır`)
                .not.toContain(`from"./${dataChunk}"`);
            expect(code, `${chunk} içinde ${data}'ya dinamik import yok`)
                .toContain(`import("./${dataChunk}")`);
            // manifest varsa sadece bilgi amaçlı; testin sonucu buna bağlı değil.
            void assets;
        });
    }

    for (const { route } of SPLIT_PAGES) {
        test(`${route} — başlık, ağır veri chunk'ı BEKLENMEDEN boyanıyor`, async ({ page }) => {
            test.setTimeout(120_000);
            await page.goto(route);
            // İlk boya: h1 görünür. Ağır veri hâlâ arka planda yükleniyor olabilir.
            await expect(page.locator('h1').first()).toBeVisible({ timeout: 30_000 });

            // Buradaki bekleme ZORUNLU. Üstteki iki koşul da uygulama HİÇ
            // çalışmadan sağlanabilir: yayınlanan sayfanın statik gövdesinin
            // kendi `h1`'i vardır ve o gövdede yükleme göstergesi hiç yoktur —
            // yani "gösterge yok" baştan doğrudur. Beklemeden devam edilirse
            // aşağıdaki `count()` (otomatik tekrarı YOK) boş DOM'u sayar ve
            // test, ürün sağlamken 0 bulur.
            await waitForAppReady(page, { timeout: 60_000 });

            // Arka plan yüklemesi tamamlanınca gösterge kaybolur ve GERÇEK içerik gelir.
            await expect(page.locator('[data-testid="topic-content-loading"]'))
                .toHaveCount(0, { timeout: 60_000 });
            const tabButtons = page.locator('div[class*="flex-shrink-0"][class*="sticky"] button');
            await expect(tabButtons.first(), `${route}: sekmeler yüklenmedi`)
                .toBeVisible({ timeout: 60_000 });
            expect(await tabButtons.count(), `${route}: sekmeler yüklenmedi`).toBeGreaterThan(1);
        });
    }
});
