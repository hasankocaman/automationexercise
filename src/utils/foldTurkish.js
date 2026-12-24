// Büyük/küçük harf ve Türkçe harf farkını yok sayan katlama: "İş akışı",
// "is akisi" ve "IS AKISI" aynı metne iner.
//
// Kullanıcının yazdığı metni bir anahtar kelime listesiyle karşılaştıran her
// yer (Feynman/pratik cevap puanlama, ana sayfa araması) bunu kullanır. Bu
// fonksiyon tek dosyada durur çünkü sayfalara kopyalanan yerel sürümler "İ"yi
// unutuyordu: `'İ'.toLowerCase()` "i" değil "i + birleşik nokta" (U+0307) verir,
// yani cümleye "İş akışı" diye başlayan kullanıcı "is akisi" anahtarından puan
// alamıyordu.
//
// Metnin UZUNLUĞUNU KORUR: arama önizlemesi katlanmış metinde bulduğu konumu
// özgün metinde kullanır. `toLowerCase()` uzunluğu yalnızca "İ" için
// değiştirdiğinden önce o harf tek karaktere indirilir.

const TURKISH_FOLD = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }

export function foldTurkish(text) {
    return String(text ?? '')
        .replace(/İ/g, 'i')
        .toLowerCase()
        .replace(/[çğıöşü]/g, (ch) => TURKISH_FOLD[ch])
}
