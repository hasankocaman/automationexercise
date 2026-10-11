// ─────────────────────────────────────────────────────────────────────────────
// Sosyal medya klipleri — LinkedIn / X / YouTube için kısa tanıtım videolarının
// TANIMI. Videonun kendisi depoda durmaz; scripts/record-social-clip.mjs bu
// tanımı okur, yayınlanan sitedeki GERÇEK film bloğunu kaydeder ve çıktıyı
// social-out/ altına yazar.
//
// Bu dosya uygulamaya GİRMEZ (hiçbir bileşen import etmez).
//
// Her klip:
//   id      — çıktı klasörünün ve ölçüm etiketinin adı (kebab-case)
//   path    — filmin durduğu SEKME adresi: /sayfa/sekme-slug
//   filmId  — o sekmedeki video-scene bloğunun id'si
//   hook    — açılış kartı, en çok 60 karakter: soru ya da çelişki
//   beats   — filmin HER sahnesi için bir satır, en çok 78 karakter.
//             Sayı filmin sahne sayısına eşit olmalı. Filmin kendi altyazısı
//             paragraf uzunluğundadır ve klipte okunmaz; yerine bu gösterilir.
//   cta     — kapanış kartı, en çok 48 karakter
//   tags    — en çok 3 etiket, # işaretsiz
//   post    — gönderi metni. linkedin: paragraf dizisi (toplam en çok 600
//             karakter); x: tek dize (en çok 200). URL ve etiket YAZILMAZ,
//             kaydedici ekler.
//
// TR dizeleri ÇİFT tırnakla yazılır ("Sampler'ına" gibi ekler tek tırnaklı
// dizeyi erken kapatır). Emoji ve em dash yazılmaz.
// ─────────────────────────────────────────────────────────────────────────────

export const socialClipsData = {
    clips: [
        {
            id: 'jmeter-virtual-user',
            path: '/jmeter/what-is-jmeter-and-performance-testing',
            filmId: 'jmeter-virtual-user-journey-film',
            hook: {
                tr: "JMeter'da Start'a bastın. Arkada ne oluyor?",
                en: "You hit Start in JMeter. What happens next?",
            },
            beats: [
                {
                    tr: "Tek bir Start tuşunun arkasında tam bir zincir çalışır.",
                    en: "Behind one Start button, a whole chain is running.",
                },
                {
                    tr: "Thread Group, her sanal kullanıcı için gerçek bir JVM thread'i başlatır.",
                    en: "Thread Group starts a real JVM thread for every virtual user.",
                },
                {
                    tr: "Kullanıcı HTTP Sampler'ına ulaşır; Sampler gerçek bir request kurar.",
                    en: "The user reaches its HTTP Sampler, which builds a real request.",
                },
                {
                    tr: "Request ağdan sunucuya gider. Binlerce kopyası aynı anda çalışabilir.",
                    en: "The request travels to the server. Thousands can run at once.",
                },
                {
                    tr: "Assertion response'u denetler: status kodu ve body beklenen gibi mi?",
                    en: "The Assertion checks the response: status code and body as expected?",
                },
                {
                    tr: "Sonuç Listener'a akar: süre, status kodu ve pass/fail tek satır olur.",
                    en: "The result flows to the Listener: time, status and pass/fail in one row.",
                },
                {
                    tr: "Assertion yoksa 200 ile dönen bir hata sayfası da PASS görünür.",
                    en: "With no Assertion, an error page returned with 200 still shows as PASS.",
                },
            ],
            cta: {
                tr: "Filmin tamamı, sandbox ve mülakat soruları:",
                en: "Full film, sandbox and interview questions:",
            },
            tags: ['JMeter', 'PerformanceTesting', 'QA'],
            post: {
                linkedin: {
                    tr: [
                        "JMeter'da Start'a basınca ekranda tek bir yeşil tuş görürsün. Arkasında Thread Group'tan Listener'a uzanan bir zincir çalışır.",
                        "Bu kısa klip tek bir sanal kullanıcının o zinciri nasıl geçtiğini gösteriyor: thread, sampler, sunucu, assertion, listener. Sondaki ayrıntıya dikkat: Assertion yoksa 200 ile dönen bir hata sayfası da PASS görünür.",
                        "Sitede aynı filmin etkileşimli hâli, sandbox ve mülakat soruları var.",
                    ],
                    en: [
                        "When you hit Start in JMeter you see one green button. Behind it runs a chain that reaches from the Thread Group to the Listener.",
                        "This short clip follows one virtual user through that chain: thread, sampler, server, assertion, listener. Watch the last detail: with no Assertion, an error page returned with 200 still shows as PASS.",
                        "The site has the interactive version of the film, a sandbox and interview questions.",
                    ],
                },
                x: {
                    tr: "JMeter'da Start'a bastın. Arkada ne oluyor? Tek bir sanal kullanıcının Thread Group'tan Listener'a yolculuğu, yarım dakikada.",
                    en: "You hit Start in JMeter. What happens next? One virtual user's trip from Thread Group to Listener, in half a minute.",
                },
            },
        },
    ],
}
