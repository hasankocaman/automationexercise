/* Konu filmlerine anlatıcı sesi üretir: sahnedeki `voice: L([...], [...])` satırlarını
   okutur, public/films/voice/<film>-<dil>.mp3 ve zaman çizelgesi <film>.js yazar.
   node scripts/lesson-video/narrate.mjs [--tr | --en] <film>...
   Tempoyu ses belirler: cümle, sahnedeki yerinden uzun sürerse film onu bekler (player.js timeline).
   PIPER_DIR: piper kurulu venv'i (v/) ve ses modelini taşıyan klasör, SUPER_DIR: supertonic
   kurulu venv'i (v/) taşıyan klasör, FFMPEG_PATH: ffmpeg.
   Lisans: Türkçe Supertonic 3 (Open RAIL-M; ticari kullanım serbest, sesin yapay zekâ olduğu
   belirtilir), İngilizce Piper en_US-ljspeech-high (kamu malı). */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { createContext, runInContext } from 'node:vm'
import { join } from 'node:path'

const FF = process.env.FFMPEG_PATH, PAUSE = .45
const FILMS = new URL('../../public/films/', import.meta.url)
const only = process.argv.includes('--tr') ? ['tr'] : process.argv.includes('--en') ? ['en'] : ['tr', 'en']
// İngilizce terimler Türkçe okunuşuyla yazılır; ekrandaki metin değişmez. Tablo ölçümle seçildi: aynı sesin
// İngilizce okuyuşuna, modelin kendi okuyuşundan daha yakın çıkanlar burada. Büyük harfli anahtar aynı
// yazımla eşleşir (IP ≠ ip). KEEP: olduğu gibi iyi okunan bitişik adlar; kalan camelCase adlar kelimelere ayrılır.
const SAY = { allow: 'ılav', mobile: 'mobayl', file: 'fayl', client: 'klayınt', passes: 'pasiz', automate: 'otımeyt', flows: 'flouz', mvnw: 'em vi en dabılyu', mvn: 'em vi en', npx: 'en pi eks', readme: 'riidmi', config: 'konfig', policies: 'polisiz', complete: 'kımpliit', permission: 'pırmişın', denied: 'dinayd', generate: 'cenireyt', loading: 'louding', optional: 'opşınıl', origin: 'oricın', surefire: 'şurfayır', brew: 'bruu', booted: 'buutid', components: 'kımponınts', command: 'kımend', uninstall: 'aninstool', bundle: 'bandıl', identifier: 'aydentifayır', general: 'cenırıl', library: 'laybreri', touch: 'taç', applications: 'eplıkeyşıns', rm: 'ar em', raw: 'roo', duplicate: 'dupliket', testdb: 'test di bi', qashop: 'kyu ey şop', suitable: 'suutıbıl', positioned: 'pızişınd', clients: 'klayınts', rs: 'ar es', many: 'meni', IntelliJ: 'İntelicey', WSL: 'dabılyu es el', clean: 'kliin', daemon: 'diimın', exited: 'egzitıd', fails: 'feyls', equal: 'iikwıl', https: 'eyç ti ti pi es', idle: 'aydıl', purchased: 'pörçıst', query: 'kwiri', queued: 'kyuud', regression: 'rigreşın', succeeded: 'saksiidıd', timeout: 'taymaut', tool: 'tuul', visualization: 'vijuılızeyşın', workspace: 'vörkspeys', logging: 'loging', core: 'kor', host: 'houst', Cucumber: 'Kyukambır', IPA: 'ay pi ey', JUnit: 'cey yunit', Linux: 'Linıks', PR: 'pi ar', SDK: 'es di key', UTC: 'yu ti si', Xcode: 'eks koud', always: 'oolveyz', execute: 'eksıkyut', failure: 'feylyır', hosted: 'houstid', installer: 'instolır', merge: 'mörc', pool: 'puul', repo: 'ripo', validation: 'velideyşın', BIOS: 'bayous', NO: 'nou', Studio: 'studiyo', connection: 'kınekşın', continuous: 'kıntinyuıs', create: 'krieyt', device: 'divays', devices: 'divaysiz', erase: 'ireyz', hide: 'hayd', hierarchy: 'hayırarki', manager: 'menicır', more: 'moor', nested: 'nestid', platform: 'pletform', unicode: 'yuni koud', until: 'antil', version: 'vörşın', virtual: 'vörçuıl', welcome: 'velkım', Electron: 'ilektron', cy: 'si vay', debugger: 'dibagır', debug: 'dibag', intercept: 'intersept', matrix: 'meytriks', modules: 'mocuuls', pause: 'pooz', run: 'ran', validate: 'valideyt', visible: 'vizibıl', target: 'targit', binary: 'baynari', jQuery: 'cey kueri', mount: 'maunt', click: 'klik', proxy: 'proksi', JDK: 'cey di key', JRE: 'cey ar ii', JVM: 'cey vi em', POST: 'poust', USB: 'yu es bi', subscription: 'sabskripşın', shard: 'şaard', runner: 'ranır', bytecode: 'baytkoud', launch: 'loonç', clear: 'klir', state: 'steyt', retry: 'riitray', unauthorized: 'an otırayzd', element: 'elımınt', codegen: 'koud cen', stale: 'steyl', private: 'prayvıt', readonly: 'ridonli', implements: 'implıments', Vitest: 'Vaytest', flow: 'flou', staging: 'steycin', agent: 'eycınt', KVM: 'key vi em', MCP: 'em si pi', CDP: 'si di pi', ADB: 'ey di bi', adb: 'ey di bi', BiDi: 'bay day', success: 'sıkses', remove: 'rimuuv', close: 'klouz', subflow: 'sab flow', framework: 'freymwörk', fixture: 'fiksçır', email: 'iimeyl', Azure: 'Ejur', macOS: 'makoues', Chromium: 'Kroumiyım', worker: 'wörkır', package: 'pakic', setup: 'setap', static: 'stetik', float: 'flout', install: 'instool', auth: 'oot', resource: 'rizors', root: 'ruut', global: 'globıl', before: 'bifor', rotate: 'routeyt', bugs: 'bagz', Newman: 'niumen', decimal: 'desimıl', basic: 'beysik', preemptive: 'pri emptiv', npm: 'en pi em', cleanWs: 'kliin dablyu es', fetch: 'feç', stats: 'stets', preserve: 'prizörv', curl: 'körl', authorization: 'otorizeyşın', only: 'onli', queue: 'kyuu', equals: 'ikvıls', array: 'erey', stringify: 'stringifay', entries: 'entriz', object: 'obcekt', allure: 'elur', done: 'dan', resolution: 'rezılüşın', workflow: 'wörkflou', sorted: 'sortid', submit: 'sabmit', unique: 'yunik', enum: 'inam', open: 'oupın', length: 'lenkt', required: 'rikvayırd', button: 'battın', encode: 'enkoud', component: 'kımponınt', total: 'totıl', result: 'rizalt', Jest: 'cest', PostgreSQL: 'postgres kyu el', MySQL: 'may es kyu el', PUT: 'putt', quiz: 'kwiz', double: 'dabıl', rO0: 'ar o sıfır', 'shm size': 'es eyç em sayz', 'shm-size': 'es eyç em sayz', ISTQB: 'ay es ti kyu bi', IDE: 'ay di i', pwd: 'pi dablyu di', RLHF: 'ar el eyç ef', OOMKilled: 'ou ou em kild', OOM: 'ou ou em', shm_size: 'es eyç em sayz', shm: 'es eyç em', capability: 'keypıbiliti', inspect: 'inspekt', UI: 'yu ay', headless: 'hedlıs', home: 'houm', toBeOK: 'tu bi okey', rate: 'reyt', exception: 'eksepşın', forEach: 'for each', BasePage: 'beys peyic', pressSequentially: 'pres sikuenşıli', whitelist: 'vaytlist', sycophancy: 'sikofınsi', BY: 'bay', FROM: 'from', IN: 'in', JOIN: 'join', update: 'apdeyt', NULL: 'null', where: 'weır', OVER: 'ovır', LEFT: 'left', 'e-mail': 'i meyl', emial: 'emiyal', TestNG: 'test en ci', feature: 'fiçır', phone: 'foun', return: 'ritörn', failed: 'feyeld', scheduler: 'skeculır', selector: 'silektr', popup: 'papap', should: 'şud', extends: 'ekstendz', reflog: 'riflog', reset: 'riset', deployment: 'deploymınt', latest: 'leytıst', header: 'hedr', Partial: 'Parşal', rename: 'rineym', constructor: 'kınstraktır', label: 'leeybıl', earliest: 'örliest', 'Content Type': 'kantent tayp', accept: 'eksept', 'cancel order': 'kensıl ordır', frontend: 'fraant end', 'UNION ALL': 'yunyın ol', title: 'taytıl', listener: 'lisınar', replace: 'ripleys', generator: 'cenıreytır', Kubernetes: 'Kubernetis', spy: 'spaay', OK: 'okeey', accessibility: 'eksesibiliti', Cypress: 'Saypırıs', compose: 'kımpoz', topic: 'tapik', mock: 'mak', assertion: 'ısörşın', union: 'yunyın', pipeline: 'paayplayn', Android: 'Endroyd', rebalance: 'ribelıns', context: 'kantekst', dictionary: 'dikşıneri', type: 'tayp', commit: 'kımit', Selenium: 'Sıliniyım', AWS: 'ey dabılyu es', request: 'rikuest', bug: 'bag', locator: 'lokeytır', Python: 'Paytın', JWT: 'cey dabıl yu ti', TypeScript: 'Taypskript', driver: 'drayvır', mouse: 'maus', any: 'eni', status: 'steeytıs', break: 'breyk', main: 'meyn', promise: 'promis', yield: 'yiild', coverage: 'kavırıc', stub: 'staab', image: 'imic', case: 'keys', number: 'nambır', base: 'beys', Postman: 'Postmen', false: 'fols', Dockerfile: 'Dakırfayl', rebase: 'ribeys', async: 'eysink', Jenkinsfile: 'Cenkınsfayl', previous: 'privyıs', trace: 'treys', strict: 'strikt', session: 'seşin', payload: 'peeyloud', fail: 'feeyl', group: 'grup', flaky: 'fleyki', xray: 'eks rey', endpoint: 'end poynt', response: 'rispans', container: 'kınteynır', variable: 'veryıbl', stage: 'steeyc', pass: 'pas', consumer: 'kınsumır', price: 'praays', user: 'yuuuzer', conflict: 'konflikt', JSON: 'ceeysan', undefined: 'an difaynd', smoke: 'smouk', page: 'peyic', executor: 'egzekyutir', unknown: 'aannoun', Docker: 'Dokr', Node: 'Noud', timer: 'taymir', parallel: 'perelel', true: 'tru', service: 'sörvis', localStorage: 'lokıl storıc', except: 'eksept', function: 'fankşen', frame: 'freym', inner: 'inner', interface: 'intırfeys', API: 'eey pi ay', token: 'tokin', IP: 'ay pi', volume: 'voolyum', CV: 'si vi', console: 'kansoul', None: 'naan', data: 'deyta', HTML: 'eyçtiemel', begin: 'bigin', PID: 'pi ay di', RAG: 'reg', assert: 'asört', properties: 'prapırtis', SSRF: 'es es ar ef', exists: 'egzists', XML: 'eks em el', CI: 'si ay', localhost: 'lokaal host', QA: 'kyu ey', key: 'kii', sum: 'sam', iPhone: 'ayfon', name: 'neeym', cart: 'kart', UTF: 'yu ti ef', copy: 'kaapi', rank: 'renk', describe: 'diskraayb', URL: 'yu ar el', raises: 'reyzız', module: 'maacul', CSS: 'si es es', SQL: 'es kü el', delete: 'dilit', JQL: 'cey kü el', id: 'aay di', 'to be': 'tu bi', visible: 'vizıbıl', enabled: 'ineybıld', date: 'deyt', deep: 'dip', storage: 'storıc', default: 'difolt', ramp: 'remp', up: 'ap', race: 'reys', condition: 'kındişın', integer: 'intecer', atomic: 'etamik', iOS: 'ay o es', regex: 'recekıs', environment: 'envayrınmınt' }
const KEEP = /^(JavaScript|HashSet|hashCode|GitHub|iPhone|BrowserStack|JUnit|JMeter|DevOps|TestNG)$/
const RULES = Object.entries(SAY).sort((a, b) => b[0].length - a[0].length).map(([k, v]) => [new RegExp(`(?<![\\p{L}])${k}(?=['’]|(?![\\p{L}]))`, /^[A-Z]+$/.test(k) ? 'gu' : 'giu'), v])
const apply = s => RULES.reduce((r, [re, v]) => r.replace(re, v), s)
const spoken = s => apply(apply(s).replace(/[A-Za-z]+/g, w => KEEP.test(w) ? w : w.replace(/([a-z])(?=[A-Z])/g, '$1 '))).replace(/(\p{L})['’](\p{L})/gu, '$1$2')

const run = (cmd, args, input) => new Promise((ok, no) => {
  const p = spawn(cmd, args, { env: { ...process.env, PYTHONUTF8: '1' } }); let err = ''
  p.stderr.on('data', d => { err += d }); p.on('error', no); p.on('close', c => c ? no(new Error(err.slice(-400))) : ok()); p.stdin.end(input)
})
// Model dil başına bir kez yüklenir; her cümle satır satır JSON ile istenir.
// Tek thread: çok thread'de işlemcinin yarısından fazlası beklemeye gidiyordu. Hızlandırmak için
// film listesini bölüp birkaç süreci yan yana koştur (dört çekirdekte dört süreç).
const ONE = `import onnxruntime as o
class S(o.InferenceSession):
    def __init__(self,path,sess_options=None,**k):
        n=o.SessionOptions(); n.intra_op_num_threads=1; n.inter_op_num_threads=1; super().__init__(path,sess_options=n,**k)
o.InferenceSession=S
`
const PY = {
  tr: `${ONE}import sys,json,base64,numpy as np
from supertonic import TTS
v=TTS(auto_download=True); y=v.get_voice_style(voice_name='M1')
for l in sys.stdin:
    w,_=v.synthesize(json.loads(l),voice_style=y,lang='tr',total_steps=8,speed=1.05,silence_duration=.25)
    w=np.asarray(w).reshape(-1); k=np.flatnonzero(np.abs(w)>.01); w=w[max(0,k[0]-400):k[-1]+2500]
    print(base64.b64encode((np.clip(w,-1,1)*32767).astype('<i2').tobytes()).decode(),flush=True)
`,
  en: `${ONE}import sys,json,base64,os
from piper_tts import PiperVoice, SynthesisConfig
v=PiperVoice.load(os.path.join(os.environ['PIPER_DIR'],'en_US-ljspeech-high.onnx')); q=b'\\0\\0'*4400
for l in sys.stdin:
    print(base64.b64encode(q.join(c.audio_int16_bytes for c in v.synthesize(json.loads(l),SynthesisConfig(length_scale=1)))).decode(),flush=True)
`,
}
const RATE = { tr: 44100, en: 22050 }, HOME = { tr: process.env.SUPER_DIR, en: process.env.PIPER_DIR }
const servers = {}
function server(lang) {
  return servers[lang] ??= (() => {
    const p = spawn(join(HOME[lang], 'v/Scripts/python.exe'), ['-c', PY[lang]], { env: { ...process.env, PYTHONUTF8: '1' }, stdio: ['pipe', 'pipe', 'ignore'] }), wait = []
    createInterface({ input: p.stdout }).on('line', l => wait.shift()(Buffer.from(l, 'base64')))
    p.on('close', c => { if (c) { console.error(`${lang} ses modeli kapandı (${c})`); process.exit(1) } })
    return { ask: q => new Promise(ok => { wait.push(ok); p.stdin.write(JSON.stringify(q) + '\n') }), end: () => p.stdin.end() }
  })()
}
async function speak(text, lang) {
  const b = await server(lang).ask(lang === 'tr' ? spoken(text) : text)
  return Int16Array.from({ length: b.length >> 1 }, (_, i) => b.readInt16LE(i * 2))
}
async function make(film, lang) {
  const src = readFileSync(new URL(`scenes/${film}.js`, FILMS), 'utf8'), a = src.indexOf('voice: L('), z = src.indexOf(']]),', a) + 3, SR = RATE[lang]
  if (a < 0) throw new Error(`${film}: voice yok`)
  const lines = runInContext(src.slice(a + 7, z), createContext({ L: (t, e) => lang === 'tr' ? t : e }))
  const steps = [...src.slice(src.indexOf('steps: ['), src.indexOf('\n  ask: [')).matchAll(/\[(\d+\.?\d*), (\d+\.?\d*), /g)], end = Number(steps.at(-1)[2]) + 3.8, ask = Number(src.match(/^  ask: \[([\d.]+)/m)[1])
  // at: [sahne zamanı, izleme zamanı] düğümleri; said: [cümlenin izleme zamanı, süresi]
  const at = [[0, 0]], said = [], clips = []; let p = lines[0][0]
  for (const [i, [t, text]] of lines.entries()) {
    const pcm = await speak(text, lang), len = pcm.length / SR, next = lines[i + 1]?.[0] ?? end
    clips.push([p, pcm]); said.push([p, len]); at.push([t, p])
    if (t < ask && ask < next) { p += Math.max(ask - t, len + PAUSE); at.push([ask, p]); p += next - ask }
    else p += Math.max(next - t, len + (next === end ? 1.4 : PAUSE))
  }
  at.push([end, p])
  const out = new Int16Array(Math.ceil((said.at(-1)[0] + said.at(-1)[1] + .1) * SR))
  clips.forEach(([q, pcm]) => out.set(pcm, Math.floor(q * SR)))
  mkdirSync(new URL('voice/', FILMS), { recursive: true })
  await run(FF, ['-y', '-f', 's16le', '-ar', String(SR), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '24000', '-b:a', '40k', decodeURIComponent(new URL(`voice/${film}-${lang}.mp3`, FILMS).pathname.slice(1))], Buffer.from(out.buffer))
  const file = new URL(`voice/${film}.js`, FILMS), all = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8').slice(10)) : {}, r = l => l.map(x => x.map(v => Number(v.toFixed(2))))
  all[lang] = { at: r(at), said: r(said) }; writeFileSync(file, `window.VT=${JSON.stringify(all)}`)
  console.log(`${film} ${lang} ${p.toFixed(0)} sn`)
}
if (process.argv.includes('--say')) { process.stdin.on('data', d => console.log(spoken(String(d)))); await new Promise(ok => process.stdin.on('end', ok)); process.exit() }
const films = process.argv.slice(2).filter(f => !f.startsWith('--'))
await Promise.all(only.map(async lang => { for (const f of films) await make(f, lang) }))
Object.values(servers).forEach(s => s.end())
