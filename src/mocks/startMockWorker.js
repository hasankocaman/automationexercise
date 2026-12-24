// Sahte API servis çalışanını (MSW) yalnızca GEREKEN yerde ve bir kez başlatır.
//
// NEDEN: Çalışan eskiden src/main.jsx'te, uygulama render edilmeden ÖNCE ve
// HER sayfada başlatılıyordu. Bunun iki maliyeti vardı:
//   1. İlk ziyarette servis çalışanının kaydı ve etkinleşmesi bitmeden hiçbir
//      sayfa açılmıyordu — sahte API'yi hiç kullanmayan ders sayfaları dahil.
//   2. Çalışanın etkin olduğu sayfada indirilen HER dosya (ders parçaları
//      dahil), önce ana iş parçacığına "bunu taklit edeyim mi?" diye
//      soruluyordu; ana iş parçacığı meşgulken bu, indirmeleri sıraya sokar.
// Ölçüm (masaüstü, ilk ziyaret, 2026-12-23): ana sayfa çalışan açıkken
// 8,2 sn'de, kapalıyken 1,2 sn'de kullanılabilir oldu.
//
// Sahte API'yi yalnızca iki yer kullanır: ana sayfadaki API simülasyonu (ve
// onun Swagger paneli) ile QA Shop'un tarayıcı modu. İkisi de istek atmadan
// önce bu fonksiyonu bekler. Yeni bir yer sahte API'ye istek atacaksa o da
// önce bunu çağırmalıdır — aksi hâlde istek gerçek ağa gider ve 404 alır.

let starting = null

/**
 * Çalışanı başlatır; aynı sayfada ikinci çağrı aynı sözü döndürür.
 * ASLA reddedilmez: servis çalışanı olmayan bir ortamda (engelleyen tarayıcı,
 * bazı gizli pencereler) uygulama çökmez, sahte API yalnızca cevap vermez.
 * @returns {Promise<boolean>} çalışan başladıysa true
 */
export function startMockWorker() {
    if (!starting) {
        starting = import('./browser')
            .then(({ worker }) => worker.start({
                onUnhandledRequest: 'bypass',
                serviceWorker: {
                    url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
                    options: { scope: import.meta.env.BASE_URL },
                },
            }))
            .then(() => true)
            .catch((error) => {
                console.error('Failed to start MSW:', error)
                return false
            })
    }
    return starting
}
