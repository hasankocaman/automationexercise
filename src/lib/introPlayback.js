// "Bu dersin tanıtım videosu açılınca kendiliğinden başlasın" isteği. Bellekte
// tutulur, adrese ya da geçmişe yazılmaz: sayfa yenilenince veya geri gelince
// video kendi kendine yeniden başlamaz.
let requestedSlug = null

export function requestIntroPlayback(slug) {
    requestedSlug = slug
}

export function consumeIntroPlayback(slug) {
    const wanted = requestedSlug === slug
    requestedSlug = null
    return wanted
}
