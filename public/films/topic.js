/* Konu filmlerinin (sekme başındaki kısa filmler) ek araçları.
   Sahne alanı 1920×1080; altyazı alta yerleşir, çizimler y = 40-690 arasında kalır. */
/**
 * film() + kapanış cümlesi + izleyene soru.
 * keep: akılda kalacak tek cümle. ask: [t, soru, [seçenekler], doğru sıra, açıklama]
 * voice: [[t, anlatıcının cümlesi]...]; ses dosyası voice/<film>-<dil>.mp3
 * lab: filmden sonra izleyenin oynayacağı 3D deneme alanı (isteğe bağlı, bkz. lab.js)
 */
const topic = o => { window.ASK = o.ask; window.VOICE = o.voice; window.LAB = o.lab; film({ ...o, dur: o.steps.at(-1)[1] + 3.8 }) }
/** Büyük yazı. o.k: renk sınıfı (ok | bad | hot | mute) */
const say = (p, x, y, fs, t, o = {}) => add(p, { x, y, ...o, c: `h ${o.k || ''}`, css: `font-size:${fs}px;${o.css || ''}`, t })
/** Ortalanmış yazılı kutu. o.bg: zemin rengi, o.fs: yazı boyu */
const tile = (p, x, y, w, h, t, o = {}) => add(p, { x, y, w, h, ...o, ...(o.tx && { tx: o.tx.map(([k, s]) => [k, `<div>${s}</div>`]) }), c: `panel ${o.c || ''}`, css: `display:flex;align-items:center;justify-content:center;text-align:center;font-size:${o.fs || 40}px;font-weight:700;line-height:1.2;${o.bg ? `background:${o.bg};` : ''}${o.css || ''}`, t: `<div>${t}</div>` })
