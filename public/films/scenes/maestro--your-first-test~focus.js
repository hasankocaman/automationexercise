theme(190, '#ffd166')
/* Form: iki kutu. İmleç (sarı çerçeve) hangi kutudaysa yazı oraya gider. */
const KU = [L('E-posta', 'Email'), L('Şifre', 'Password')], MA = 'ayse@x.com', SI = '1234'
const ek = (st, o = {}) => box3(st, { w: 560, h: 400, d: 20, z: -60, c: '#23425a', r: 22, ...o }), kut = (st, i, o = {}) => box3(st, { w: 460, h: 96, d: 34, y: -70 + i * 150, z: 0, c: '#38617f', t: `<span style="opacity:.55">${KU[i]}</span>`, fs: 34, ...o }), im = (st, o = {}) => box3(st, { w: 484, h: 118, d: 44, y: -70, z: 0, c: '#ffd166', glass: 1, ...o })
const h = S(-1, 3.6); code(h, { x: 110, y: 60, w: 900, title: 'login.yaml', size: 42, in: .3, rows: [L('- tapOn: "E-posta"', '- tapOn: "Email"'), `- inputText: "${MA}"`, { s: `- inputText: "${SI}"`, hl: [1.6, 9] }] }); tile(h, 1060, 60, 600, 200, MA + SI, { fs: 40, in: 2.1, css: 'color:var(--bad)', shk: 2.2 })
const a = S(3.8, 10), A = stage3(a, { x: 660, y: 340, cam: [[3.8, -14, 26, 1.1], [10, -14, 14, 1.1]] })
ek(A, { in: 4 }); kut(A, 0, { in: 4.3, tx: [[6.6, MA], [8.6, MA + SI]], co: [[8.6, '#c94250']] }); kut(A, 1, { in: 4.5 }); im(A, { in: 5.4, from: 'pop' })
say(a, 1250, 90, 40, L('tapOn: imleç kutuda', 'tapOn: the cursor is in'), { in: 5.6, k: 'hot' }); say(a, 1250, 170, 40, L('inputText: imleç<br>neredeyse oraya', 'inputText: goes<br>where the cursor is'), { in: 6.8 }); say(a, 1250, 320, 42, L('şifre de aynı kutuya', 'so the password goes<br>in the same box'), { in: 8.7, k: 'bad' })
const b = S(10.2, 17.8), B = stage3(b, { x: 660, y: 340, cam: [[10.2, -14, 14, 1.1], [17.8, -14, 28, 1.1]] })
ek(B); kut(B, 0, { t: MA }); kut(B, 1, { tx: [[16.2, SI]], co: [[16.2, '#1f9d63']] }); im(B, { mv: [[15, 0, 0, 0], [15.5, 0, 150, 0]] })
say(b, 1250, 90, 40, L('önce Şifre’ye dokun', 'tap Password first'), { in: 15.1, k: 'hot' }); say(b, 1250, 170, 40, L('sonra yaz', 'then type'), { in: 16.2, k: 'ok' })
const c = S(18, 24.2, 'up'); code(c, { x: 110, y: 50, w: 900, title: 'login.yaml', size: 42, rows: [L('- tapOn: "E-posta"', '- tapOn: "Email"'), `- inputText: "${MA}"`, { s: L('- tapOn: "Şifre"', '- tapOn: "Password"'), hl: [18.8, 24] }, `- inputText: "${SI}"`, '- hideKeyboard', L('- tapOn: "Giriş Yap"', '- tapOn: "Log in"')] }); say(c, 1080, 90, 46, L('dokun, yaz<br>dokun, yaz', 'tap, type<br>tap, type'), { in: 20, k: 'hot' })
topic({ voice: L(
  [[0.4, "İlk giriş testimde e-postayı yazdım, şifreyi yazdım. Şifre kutusu boş kaldı. Şifrem e-postanın sonuna yapışmış."], [4.3, "Formda iki kutu var. Sarı çerçeve imleci gösteriyor. E-postaya dokununca imleç oraya geldi."], [6.4, "Input text komutunda bir kutu adı yok. Yalnız ne yazacağını söylüyorsun. Yazı, imleç o an neredeyse oraya gider. Şifre de bu yüzden aynı kutuya girdi."], [10.8, "Şifrenin kendi kutusuna gitmesi için ne eklemelisin? Bir bekleme mi, şifre kutusunun adı mı, başka bir şey mi?"], [14.9, "Bir dokunuş. Şifre kutusuna dokunursan imleç oraya geçer. Sonra yazarsın. Telefonda elinle de tam bunu yapıyorsun."], [18.4, "Formu hep çift adımla yaz: Dokun, yaz. Dokun, yaz. Bitince klavyeyi kapat, çünkü giriş düğmesi onun arkasında kalabilir."], [24.6, "Giriş testi kaldığında hemen şifreye bakma. Önce ekran görüntüsünü aç ve hangi kutuda ne yazdığını oku. Çoğu zaman cevap orada durur."]],
  [[0.4, "In my first login test I typed the email, then the password. The password box stayed empty. My password was stuck to the end of the email."], [4.3, "The form has two boxes. The yellow frame shows the cursor. When I tapped email, the cursor went there."], [6.4, "The input text command doesn't name a box. You only say what to type. The text goes wherever the cursor is right now. That's why the password went into the same box."], [10.8, "What do you have to add so that the password goes into its own box? A wait, the name of the box, or something else?"], [14.9, "A tap. If you tap the password box, the cursor moves there, and then you type. It's exactly what you do with your own finger."], [18.4, "Always write a form in pairs. Tap, type. Tap, type. At the end, close the keyboard, because the login button may be hiding behind it."], [24.6, "When a login test fails, don't look at the password first. Open the screenshot and read what's in each box. Most of the time, the answer is right there."]]),
  mood: 'calm', poster: 9.3, hook: [[.4, L('Şifreyi yazdım.', 'I typed the password.')], [1.8, L('E-postanın sonuna yapıştı.', 'It stuck to the email.'), 1]],
  steps: [[3.8, 10, 'inputText', [4.4, L('Dokununca imleç kutuya gelir.', 'A tap puts the cursor in the box.')], [6.6, L('Yazı, imleç neredeyse oraya gider.', 'The text goes where the cursor is.')]], [10.2, 17.8, L('Şifre kutusu', 'The password box'), [10.8, L('Şifre doğru kutuya nasıl gider?', 'How does it get to the right box?')], [15, L('Önce o kutuya dokun.', 'Tap that box first.')]], [18, 24.2, L('Çift adım', 'In pairs'), [18.6, L('Dokun, yaz. Dokun, yaz.', 'Tap, type. Tap, type.')]]],
  ask: [14.4, L('inputText’ten önce hangi satır eksik?', 'Which line is missing before inputText?'), [L('bekleme', 'a wait'), L('tapOn: “Şifre”', 'tapOn: “Password”'), 'hideKeyboard'], 1, L('inputText kutu seçmez, imlecin olduğu yere yazar. İmleci dokunuş taşır.', 'inputText doesn’t choose a box. It types where the cursor is, and a tap moves it.')],
  keep: L('inputText kutu seçmez.<br>Önce dokun, sonra yaz.', 'inputText doesn’t choose a box.<br>Tap first, then type.'),
  lab: {
    cam: [-14, 22, 1.1], wait: 1700, go: L('Flow’u koştur', 'Run the flow'),
    ctl: [['t1', L('tapOn: "E-posta"', 'tapOn: "Email"'), 'sw', true], ['t2', L('tapOn: "Şifre"', 'tapOn: "Password"'), 'sw', false], ['sw', L('E-posta ve şifre satırlarının yeri değişsin', 'Swap the email and password texts'), 'sw', false]],
    goals: [
      [L('Şifreyi e-posta kutusuna yapıştır.', 'Stick the password to the email.'), v => v.t1 && !v.t2 && !v.sw, { t1: true, t2: false, sw: false }, L('İki yazı da aynı kutuya gitti.', 'Both texts went into the same box.')],
      [L('Her yazı kendi kutusuna gitsin.', 'Get each text into its own box.'), v => v.t1 && v.t2 && !v.sw, { t1: true, t2: true, sw: false }, L('Dokun, yaz. Dokun, yaz.', 'Tap, type. Tap, type.')]],
    make(st) {
      ek(st); const K = N(0, 2, i => kut(st, i)), M = im(st, { o: 0 }), bos = i => `<span style="opacity:.55">${KU[i]}</span>`
      return (v, ran, later) => {
        K.forEach((o, i) => { o.text(bos(i)); o.color('#38617f') }); M.to.o = 0; M.to.y = -70; if (!ran) return ['', L('Satırları aç ya da kapat.', 'Turn the lines on or off.')]
        const w = v.sw ? [SI, MA] : [MA, SI], box = ['', '']; let f = -1
        if (v.t1) { f = 0; later(150, () => { M.to.o = 1; M.to.y = -70 }) }
        if (f >= 0) { box[f] += w[0]; const s = [...box]; later(550, () => K[0].text(s[0] || bos(0))) }
        if (v.t2) { f = 1; later(900, () => { M.to.o = 1; M.to.y = 80 }) }
        if (f >= 0) { box[f] += w[1]; const s = [...box]; later(1300, () => K.forEach((o, i) => { o.text(s[i] || bos(i)); if (s[i]) o.color(s[i] === [MA, SI][i] ? '#1f9d63' : '#c94250') })) }
        const ok = box[0] === MA && box[1] === SI; return ok ? ['ok', L('Giriş yapıldı.', 'Logged in.')] : ['bad', `${KU[0]}: “${box[0]}”, ${KU[1]}: “${box[1]}”`]
      }
    } } })
