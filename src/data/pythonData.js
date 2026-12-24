import { getPlaygroundBlocksForTopic } from './pythonPlaygroundData.js'
import { fillMissingCodeTrios } from './interactiveTrioFillers.js'

// ─── Dalga 8 — pythonData video-scene filmleri (tek ağaçlı bilingual format,
// gaugeData.js kalıbı). Her final tab (finalEnSections/finalTrSections) için
// 1 film; sections[N]/trSections[N] RAW blocks dizisine DOKUNULMAZ — index
// kaymasını önlemek için her film final tab literal'ına (spread sonrası)
// eklenir. Şema: Documents/video-rollout-plan.md + gaugeData.js. ───────────

// 0. Intro — .py kaynak dosyasından PVM'de çalışan bytecode'a giden zincir
const pyBytecodeJourneyFilm = {
  type: 'video-scene',
  id: 'py-bytecode-journey-film',
  title: {
    tr: '🎬 python hello.py: Bir Kaynak Dosya Nasıl Çalışır?',
    en: '🎬 python hello.py: How Does a Source File Actually Run?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'source', emoji: '📄', label: { tr: 'hello.py', en: 'hello.py' }, color: '#0ea5e9' },
    { id: 'compiler', emoji: '🛠️', label: { tr: 'Derleyici (dahili)', en: 'Compiler (internal)' }, color: '#f59e0b' },
    { id: 'bytecode', emoji: '🧬', label: { tr: '.pyc Bytecode', en: '.pyc Bytecode' }, color: '#8b5cf6' },
    { id: 'pvm', emoji: '⚙️', label: { tr: 'PVM (Python Virtual Machine)', en: 'PVM (Python Virtual Machine)' }, color: '#22c55e' },
    { id: 'output', emoji: '🖥️', label: { tr: 'Terminal Çıktısı', en: 'Terminal Output' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'SyntaxError', en: 'SyntaxError' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '`python hello.py` yazdığında "yorumlanan dil" olduğu için hiç derleme YAPILMADIĞINI mı düşünüyorsun? Yanlış — Python da arka planda bir derleme adımından geçer, sadece bunu SENDEN gizler. Bu filmde o gizli zinciri izleyeceğiz.',
        en: 'When you type `python hello.py`, do you assume nothing gets "compiled" because it is an "interpreted language"? Wrong — Python does go through a compilation step behind the scenes, it just hides it from YOU. In this film we will watch that hidden chain.',
      },
      code: { tr: `python hello.py`, en: `python hello.py` },
      positions: { source: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Kaynak kod okunur: Python önce dosyanın TAMAMINI okur ve söz dizimini (syntax) kontrol eder. Bu aşamada henüz hiçbir satır ÇALIŞTIRILMADI — sadece metin taranıyor.',
        en: 'Step 1 — Source is read: Python first reads the ENTIRE file and checks its syntax. At this point no line has EXECUTED yet — only the text is being scanned.',
      },
      code: { tr: `print("Merhaba")`, en: `print("Hello")` },
      positions: {
        source: { x: 16, y: 50, scale: 1.15, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Adım 2 — Dahili derleyici devreye girer: kaynak kod, PVM\'in doğrudan anlayabileceği düşük seviyeli bir komut kümesine (bytecode) çevrilir. Bu, Java\'daki `.java` → `.class` adımına ŞAŞIRTICI DERECEDE benzer — fark, Python bunu senin `javac` çalıştırmana GEREK KALMADAN otomatik yapar.',
        en: 'Step 2 — The internal compiler kicks in: source code is translated into a low-level instruction set (bytecode) the PVM can understand directly. This is SURPRISINGLY similar to Java\'s `.java` → `.class` step — the difference is Python does it automatically, with no need for you to run `javac`.',
      },
      code: { tr: `LOAD_CONST 'Merhaba'\nCALL print`, en: `LOAD_CONST 'Hello'\nCALL print` },
      positions: {
        source: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        compiler: { x: 38, y: 50, scale: 1.2, pulse: true },
        bytecode: { x: 62, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'source', to: 'compiler' }, { from: 'compiler', to: 'bytecode', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — PVM bytecode\'u satır satır yorumlar: her bytecode komutu, gerçek bir işlem (ekrana yazdırma, toplama, karşılaştırma) haline gelir. Java\'da bu görevi JVM yapar; Python\'da PVM aynı rolü üstlenir.',
        en: 'Step 3 — The PVM interprets the bytecode line by line: each bytecode instruction becomes a real operation (printing, adding, comparing). Java\'s JVM does this same job; Python\'s PVM plays the identical role.',
      },
      positions: {
        bytecode: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        pvm: { x: 50, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'bytecode', to: 'pvm', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — Sonuç terminale yazdırılır: "Merhaba" ekranda görünür. Kaynak koddan çıktıya giden TÜM bu zincir, sen sadece `python hello.py` yazdığın milisaniyeler içinde gerçekleşti.',
        en: 'Step 4 — The result is printed to the terminal: "Hello" appears on screen. This ENTIRE chain from source to output happened in the milliseconds after you typed `python hello.py`.',
      },
      positions: {
        pvm: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        output: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'pvm', to: 'output', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — dosyada bir söz dizimi hatası olsaydı (örn. eksik parantez), zincir Adım 1\'de DURURDU: derleyici hatayı anında yakalar, bytecode\'a hiç geçilmez, PVM hiç çalışmaz. Bu yüzden bir `SyntaxError`, testin YARIM çalışıp çökmesinden farklıdır — kod bir satır bile ÇALIŞMADAN reddedilir.',
        en: 'Final (the contrast) — if the file had a syntax error (say, a missing parenthesis), the chain would STOP at Step 1: the compiler catches it instantly, bytecode is never reached, the PVM never runs. That is why a `SyntaxError` differs from a test crashing halfway through — the code is rejected before a single line ever EXECUTES.',
      },
      code: { tr: `print("Merhaba"`, en: `print("Hello"` },
      positions: {
        source: { x: 20, y: 30, scale: 1.05 },
        compiler: { x: 46, y: 50, scale: 1.05 },
        ghost: { x: 74, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'source', to: 'compiler' }, { from: 'compiler', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 1. Installation — requirements.txt ile bir ortamı başka bir makineye taşımak
const pyRequirementsPortabilityFilm = {
  type: 'video-scene',
  id: 'py-requirements-portability-film',
  title: {
    tr: '🎬 requirements.txt: Bir Ortamı Başka Bir Makineye Taşımak',
    en: '🎬 requirements.txt: Moving an Environment to Another Machine',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'dev', emoji: '💻', label: { tr: 'Geliştirici Makinesi (venv)', en: "Developer Machine (venv)" }, color: '#0ea5e9' },
    { id: 'freeze', emoji: '📸', label: { tr: 'pip freeze', en: 'pip freeze' }, color: '#f59e0b' },
    { id: 'reqfile', emoji: '📋', label: { tr: 'requirements.txt', en: 'requirements.txt' }, color: '#8b5cf6' },
    { id: 'git', emoji: '📦', label: { tr: 'Git Repo', en: 'Git Repo' }, color: '#6366f1' },
    { id: 'ci', emoji: '🤖', label: { tr: 'CI Sunucusu (temiz venv)', en: 'CI Server (fresh venv)' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Sürüm Uyuşmazlığı', en: 'Version Mismatch' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '"Benim makinemde çalışıyor ama CI\'da patlıyor" — QA otomasyonunda en klasik cümle. Bu filmde requirements.txt\'in bu cümleyi nasıl ORTADAN KALDIRDIĞINI adım adım izleyeceksin.',
        en: '"It works on my machine but breaks on CI" — the most classic sentence in QA automation. In this film you\'ll watch step by step how requirements.txt makes that sentence DISAPPEAR.',
      },
      positions: { dev: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — pip freeze: geliştirici, kendi venv\'inde kurulu TÜM paketlerin TAM sürüm numaralarını bir komutla döker: `pytest==7.4.3`, `selenium==4.16.0`. Bu, "yaklaşık aynı" değil, TAM OLARAK aynı sürümdür.',
        en: 'Step 1 — pip freeze: the developer dumps the EXACT version numbers of every package installed in their own venv with one command: `pytest==7.4.3`, `selenium==4.16.0`. This is not "roughly the same" — it is EXACTLY the same version.',
      },
      code: { tr: `pip freeze > requirements.txt`, en: `pip freeze > requirements.txt` },
      positions: {
        dev: { x: 16, y: 50, scale: 1.1 },
        freeze: { x: 42, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'dev', to: 'freeze', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — requirements.txt oluşur: bu dosya artık "bu proje TAM OLARAK bu sürümlerle test edildi" sözleşmesidir. Java\'daki pom.xml/build.gradle\'ın bağımlılık listesiyle aynı görevi görür.',
        en: 'Step 2 — requirements.txt is created: this file is now the contract "this project was tested with EXACTLY these versions." It plays the same role as the dependency list in Java\'s pom.xml/build.gradle.',
      },
      positions: {
        freeze: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        reqfile: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'freeze', to: 'reqfile' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Git\'e commit edilir: requirements.txt, kodla BİRLİKTE repoya gider. Artık bu dosya, projenin bir parçası — kimin makinesinde açılırsa açılsın aynı bilgiyi taşır.',
        en: 'Step 3 — Committed to Git: requirements.txt travels TOGETHER with the code into the repo. It is now part of the project — whoever\'s machine opens it, it carries the same information.',
      },
      positions: {
        reqfile: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        git: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'reqfile', to: 'git', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 4 — CI sunucusu repoyu klonlar ve `pip install -r requirements.txt` çalıştırır: sıfırdan, TAMAMEN temiz bir venv\'e, geliştiricinin makinesindekiyle BİREBİR aynı sürümler kurulur. "Benim makinemde çalışıyordu" artık geçerli bir mazeret değil.',
        en: 'Step 4 — The CI server clones the repo and runs `pip install -r requirements.txt`: into a completely fresh venv, the EXACT SAME versions as the developer\'s machine get installed. "It worked on my machine" is no longer a valid excuse.',
      },
      code: { tr: `pip install -r requirements.txt`, en: `pip install -r requirements.txt` },
      positions: {
        git: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        ci: { x: 54, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'git', to: 'ci', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — requirements.txt OLMASAYDI: CI sunucusu "en son sürümü kur" derdi, ve `pytest 8.0` gibi geliştiricinin hiç test etmediği YENİ bir sürüm gelirdi. Testler CI\'da sebepsiz kırılır, "ama benim makinemde çalışıyordu" cümlesi tam olarak BURADAN doğar — sürüm SABİTLENMEDİĞİ için.',
        en: 'Final (the contrast) — WITHOUT requirements.txt: the CI server would say "install the latest," and a NEW version like `pytest 8.0` the developer never tested against would arrive. Tests break on CI for no obvious reason — "but it worked on my machine" is born EXACTLY here, because the version was never PINNED.',
      },
      positions: {
        ci: { x: 20, y: 30, scale: 0.95 },
        reqfile: { x: 46, y: 55, opacity: 0.4, scale: 0.85 },
        ghost: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'ci', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 2. Syntax & Comments — tab/boşluk karışınca girinti nasıl kırılır
const pyIndentationMixFilm = {
  type: 'video-scene',
  id: 'py-indentation-mix-film',
  title: {
    tr: '🎬 Girinti (Indentation): Tab ile Boşluk Karışınca Ne Olur?',
    en: '🎬 Indentation: What Happens When Tabs and Spaces Mix?',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'editor', emoji: '⌨️', label: { tr: 'Kod Editörü', en: 'Code Editor' }, color: '#0ea5e9' },
    { id: 'line1', emoji: '4️⃣', label: { tr: '4 Boşluk Girinti', en: '4-Space Indent' }, color: '#22c55e' },
    { id: 'line2', emoji: '↹', label: { tr: 'Tab Karakteri', en: 'Tab Character' }, color: '#f59e0b' },
    { id: 'parser', emoji: '🔎', label: { tr: 'Python Ayrıştırıcı', en: 'Python Parser' }, color: '#8b5cf6' },
    { id: 'run', emoji: '✅', label: { tr: 'Çalışır', en: 'Runs' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'IndentationError', en: 'IndentationError' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Python\'da girinti SÜS değil, kod bloğunun SINIRIDIR. Peki gözle "aynı" görünen iki girinti (biri tab, biri 4 boşluk) Python için de aynı mıdır? Bu filmde tam olarak burayı test edeceğiz.',
        en: 'In Python, indentation is not decoration — it IS the block boundary. But do two indents that LOOK identical to the eye (one a tab, one 4 spaces) look identical to Python too? This film tests exactly that.',
      },
      positions: { editor: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — İlk satır 4 BOŞLUK ile girintilenir: `if age >= 18:` sonrası `print(...)` satırı 4 space karakteriyle içeri alınır. Editörde bu görünmez ama dosyanın ham baytlarında SPACE SPACE SPACE SPACE olarak durur.',
        en: 'Step 1 — the first line is indented with 4 SPACES: after `if age >= 18:`, the `print(...)` line is pushed in with 4 space characters. Invisible in the editor, but the file\'s raw bytes literally hold SPACE SPACE SPACE SPACE.',
      },
      code: { tr: `if age >= 18:\n    print("Yetişkin")`, en: `if age >= 18:\n    print("Adult")` },
      positions: {
        editor: { x: 20, y: 50, scale: 1.05 },
        line1: { x: 50, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'editor', to: 'line1', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 2 — bir sonraki satır (`print("Skill:", skill)` gibi) yanlışlıkla bir TAB karakteriyle girintilenir — bazı editörler Tab tuşuna basınca sessizce bunu yapar. Gözle ikisi de "içeri alınmış" görünür.',
        en: 'Step 2 — the next line (like `print("Skill:", skill)`) accidentally gets indented with a TAB character — some editors silently do this when you hit the Tab key. To the eye, both look equally "indented."',
      },
      code: { tr: `if age >= 18:\n    print("Yetişkin")\n\tprint("Devam")`, en: `if age >= 18:\n    print("Adult")\n\tprint("Continuing")` },
      positions: {
        line1: { x: 22, y: 40, opacity: 0.6, scale: 0.9 },
        line2: { x: 50, y: 55, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'line1', to: 'line2', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Python ayrıştırıcısı dosyayı okur: tab ve boşluk KARIŞIK kullanıldığında, Python "bu iki satır aynı girinti seviyesinde mi, değil mi?" sorusunu ARTIK GÜVENİLİR BİÇİMDE cevaplayamaz — çünkü bir tab kaç boşluğa eşdeğer, tutarsızdır.',
        en: 'Step 3 — the Python parser reads the file: once tabs and spaces are MIXED, Python can no longer RELIABLY answer "are these two lines at the same indent level?" — because how many spaces a tab equals becomes inconsistent.',
      },
      positions: {
        line1: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        line2: { x: 20, y: 60, opacity: 0.5, scale: 0.85 },
        parser: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'line1', to: 'parser' }, { from: 'line2', to: 'parser', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 4 (kontrast) — Python bunu SESSİZCE geçmez: `TabError` veya `IndentationError: inconsistent use of tabs and spaces` fırlatır ve program BİR SATIR BİLE çalışmadan durur. Bu, Java\'nın hiç düşünmediği bir hata sınıfıdır — çünkü Java girintiyi hiç UMURSAMAZ.',
        en: 'Step 4 (the contrast) — Python does NOT silently move past this: it raises `TabError` or `IndentationError: inconsistent use of tabs and spaces` and the program stops before EVEN ONE line runs. This is an entire error class Java never has to think about — because Java does not CARE about indentation at all.',
      },
      positions: {
        parser: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'parser', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Final — çözüm basit: editörde "tabları boşluğa çevir" (insert spaces on Tab) ayarını AÇIK tut. O zaman her satır TUTARLI biçimde 4 boşlukla iner, ayrıştırıcı hiç şüpheye düşmez ve kod normal biçimde ÇALIŞIR. Bu ayar, QA otomasyon ekiplerinde standart bir gün-1 kuralıdır.',
        en: 'Final — the fix is simple: keep the editor\'s "insert spaces on Tab" setting ON. Then every line indents CONSISTENTLY with 4 spaces, the parser never has any doubt, and the code RUNS normally. This setting is a standard day-1 rule on QA automation teams.',
      },
      positions: {
        editor: { x: 24, y: 50, scale: 1.05 },
        line1: { x: 50, y: 50, scale: 1.1 },
        run: { x: 76, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'editor', to: 'line1' }, { from: 'line1', to: 'run', color: '#10b981' }],
    },
  ],
}

// 3. Variables & Types — API'den string olarak gelen bir sayıyı unutup casting yapmamak
const pyCastConfigBugFilm = {
  type: 'video-scene',
  id: 'py-cast-config-bug-film',
  title: {
    tr: '🎬 Casting Unutulunca: "3" + 1 Neden 4 Değil "31" Yapar?',
    en: '🎬 Forgetting to Cast: Why Does "3" + 1 Become "31", Not 4?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'config', emoji: '📋', label: { tr: 'config.json', en: 'config.json' }, color: '#0ea5e9' },
    { id: 'parsed', emoji: '📦', label: { tr: "config['retries']", en: "config['retries']" }, color: '#f59e0b' },
    { id: 'strplus', emoji: '➕', label: { tr: '"3" + 1 (yanlış)', en: '"3" + 1 (wrong)' }, color: '#ef4444' },
    { id: 'ghost', emoji: '👻', label: { tr: '"31" (string birleşimi!)', en: '"31" (string concat!)' }, color: '#ef4444' },
    { id: 'cast', emoji: '🔄', label: { tr: 'int(...)', en: 'int(...)' }, color: '#8b5cf6' },
    { id: 'correct', emoji: '✅', label: { tr: '4 (doğru toplam)', en: '4 (correct sum)' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir config dosyasından "retries": "3" okuyorsun. Görünüşte bir sayı ama JSON\'da tırnak İÇİNDE — yani aslında bir STRING. Bu filmde bu tek karakterlik farkın (tırnak) neden tüm matematiği bozduğunu izleyeceğiz.',
        en: 'You read "retries": "3" from a config file. It looks like a number, but in JSON it is INSIDE quotes — meaning it is actually a STRING. In this film we\'ll watch how that single-character difference (the quote) breaks all the math.',
      },
      code: { tr: `{"retries": "3", "timeout": 30}`, en: `{"retries": "3", "timeout": 30}` },
      positions: { config: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — JSON okunur: `config["retries"]` çağrıldığında Python sana `"3"` verir — TIRNAK İÇİNDE, yani str tipinde. Python bunu otomatik sayıya çevirmez, senin ne istediğini VARSAYMAZ.',
        en: 'Step 1 — the JSON is read: calling `config["retries"]` gives you `"3"` — IN QUOTES, meaning type str. Python does not auto-convert this to a number; it never ASSUMES what you meant.',
      },
      code: { tr: `retries = config["retries"]\nprint(type(retries))  # <class 'str'>`, en: `retries = config["retries"]\nprint(type(retries))  # <class 'str'>` },
      positions: {
        config: { x: 18, y: 50, scale: 1.1 },
        parsed: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'config', to: 'parsed', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 (yanlış yol) — bir sonraki denemede 1 eklemeye çalışırsın: `retries + 1`. Python burada HATA fırlatmaz (bu bir tuzak!) — çünkü + operatörü hem sayı toplamı hem string birleştirme anlamına gelebilir, Python seninkini "string" sanır.',
        en: 'Step 2 (the wrong path) — you try to add 1: `retries + 1`. Python does NOT throw an error here (this is the trap!) — because the + operator can mean both numeric addition and string concatenation, and Python assumes yours is a string.',
      },
      code: { tr: `# retries hâlâ "3" (string)\nresult = retries * 1  # yanlış varsayım`, en: `# retries is still "3" (string)\nresult = retries * 1  # wrong assumption` },
      positions: {
        parsed: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        strplus: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'parsed', to: 'strplus', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 (kontrast) — `retries * 10` yazarsan Python ÇÖKMEZ, sessizce `"3333333333"` (10 kez tekrarlanan string!) üretir çünkü string * int Python\'da GEÇERLİ bir işlemdir (tekrar anlamına gelir). Matematik HİÇ gerçekleşmedi ama test yeşil geçebilir — sessiz bir yanlış PASS.',
        en: 'Step 3 (the contrast) — write `retries * 10` and Python does NOT crash, it silently produces `"3333333333"` (the string repeated 10 times!) because string * int is a VALID operation in Python (it means repetition). No math EVER happened, yet the test could still pass green — a silent false PASS.',
      },
      code: { tr: `print(retries * 10)\n# "3333333333"  ← matematik değil, tekrar!`, en: `print(retries * 10)\n# "3333333333"  ← not math, repetition!` },
      positions: {
        strplus: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'strplus', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — `int(config["retries"])` ile açıkça CASTING yaparsan, Python "3" metnini gerçek 3 sayısına çevirir. Artık `retries + 1` işlemi GERÇEK toplama yapar ve 4 sonucunu verir — string uzunluğu değil, matematik.',
        en: 'Step 4 (the fix) — explicitly CAST with `int(config["retries"])` and Python converts the text "3" into a real number 3. Now `retries + 1` performs REAL addition and returns 4 — math, not string length.',
      },
      code: { tr: `retries = int(config["retries"])\nprint(retries + 1)  # 4 ✓`, en: `retries = int(config["retries"])\nprint(retries + 1)  # 4 ✓` },
      positions: {
        config: { x: 16, y: 55, opacity: 0.6, scale: 0.85 },
        cast: { x: 46, y: 50, scale: 1.2, pulse: true },
        correct: { x: 76, y: 50, scale: 1.2 },
      },
      beams: [{ from: 'config', to: 'cast', color: '#8b5cf6' }, { from: 'cast', to: 'correct', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Java bu hatayı ASLA yaşatmaz: `String retries = "3"; retries + 1;` yazarsan derleyici anında hata verir, çünkü tipler SIKI kontrol edilir. Python\'da aynı disiplin sana kalır — her API/JSON/CSV verisini kullanmadan önce TÜRÜNÜ varsaymak yerine kontrol et.',
        en: 'The lesson — Java could NEVER let this happen: write `String retries = "3"; retries + 1;` and the compiler errors instantly, because types are STRICTLY checked. In Python, that same discipline is on you — check the TYPE of every API/JSON/CSV value before using it, instead of assuming it.',
      },
      positions: {
        cast: { x: 30, y: 50, scale: 1.05 },
        correct: { x: 60, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'cast', to: 'correct', color: '#22c55e' }],
    },
  ],
}

// 4. Strings & Booleans — truthy/falsy tuzağı: 0 geçerli bir değer olsa da falsy davranır
const pyTruthyFalsyFilm = {
  type: 'video-scene',
  id: 'py-truthy-falsy-film',
  title: {
    tr: '🎬 "if response:" Tuzağı — 0 da "Boş" Sayılınca Ne Olur?',
    en: '🎬 The "if response:" Trap — When 0 Also Counts as "Empty"',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'api', emoji: '🌐', label: { tr: 'API Yanıtı', en: 'API Response' }, color: '#0ea5e9' },
    { id: 'zero', emoji: '0️⃣', label: { tr: 'retry_count = 0', en: 'retry_count = 0' }, color: '#f59e0b' },
    { id: 'ifcheck', emoji: '❓', label: { tr: 'if retry_count:', en: 'if retry_count:' }, color: '#8b5cf6' },
    { id: 'falsebranch', emoji: '🚫', label: { tr: '"Retry Yok" Dalı', en: '"No Retry" Branch' }, color: '#ef4444' },
    { id: 'fixed', emoji: '✅', label: { tr: 'if retry_count is not None:', en: 'if retry_count is not None:' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Python\'da boş liste, 0, None hepsi "falsy" davranır — yani `if x:` yazınca hepsi False gibi işlenir. Peki 0 gerçekten "yok" mu demektir, yoksa GEÇERLİ bir değer mi? Bu filmde tam bu karışıklığın QA\'de nasıl bir bug\'a dönüştüğünü izleyeceğiz.',
        en: 'In Python, an empty list, 0, and None all behave as "falsy" — writing `if x:` treats all of them as False. But does 0 really mean "nothing," or is it a VALID value? This film watches exactly how that confusion turns into a QA bug.',
      },
      positions: { api: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — API yanıtı gelir: `retry_count` alanı 0 değerini taşıyor — bu, "hiç retry yapılmadı, test ilk denemede geçti" anlamına gelen GEÇERLİ ve ÖNEMLİ bir bilgi, "veri yok" değil.',
        en: 'Step 1 — the API response arrives: the `retry_count` field holds 0 — a VALID and MEANINGFUL piece of information ("no retries happened, the test passed on the first try"), not "no data."',
      },
      code: { tr: `retry_count = response["retry_count"]  # 0`, en: `retry_count = response["retry_count"]  # 0` },
      positions: {
        api: { x: 18, y: 50, scale: 1.1 },
        zero: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'api', to: 'zero', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — kod "eğer retry bilgisi VARSA logla" mantığıyla `if retry_count:` yazar. Python bunu değerlendirirken 0\'ı "boş/yok" sayar ve koşulu False yapar — oysa retry_count GERÇEKTEN vardı, sadece değeri 0\'dı.',
        en: 'Step 2 — the code writes `if retry_count:` meaning "log it IF retry info exists." Python evaluates 0 as "empty/nothing" and makes the condition False — even though retry_count DID exist, it just happened to be 0.',
      },
      code: { tr: `if retry_count:\n    log(f"Retry sayısı: {retry_count}")`, en: `if retry_count:\n    log(f"Retry count: {retry_count}")` },
      positions: {
        zero: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        ifcheck: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'zero', to: 'ifcheck', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 (kontrast) — kod sessizce "else" dalına düşer: log satırı hiç ÇALIŞMAZ, sanki retry bilgisi hiç gelmemiş gibi davranılır. Rapor "0 retry ile geçti" yerine hiçbir şey söylemez — bilgi SESSİZCE kaybolur, hata bile fırlatılmaz.',
        en: 'Step 3 (the contrast) — the code silently falls to the else branch: the log line never RUNS, as if retry info never arrived at all. The report says nothing instead of "passed with 0 retries" — the information SILENTLY disappears, no error is even raised.',
      },
      positions: {
        ifcheck: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        falsebranch: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'ifcheck', to: 'falsebranch', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — asıl niyet "bu alan API\'den hiç GELMEDİ mi?" ise doğru kontrol `if retry_count is not None:`dır — çünkü bu, DEĞERİ değil VARLIĞINI sorar. 0 artık doğru şekilde "var ve loglanmalı" sayılır.',
        en: 'Step 4 (the fix) — if the real intent is "did this field never ARRIVE from the API at all?", the correct check is `if retry_count is not None:` — because it asks about PRESENCE, not VALUE. 0 is now correctly treated as "present and worth logging."',
      },
      code: { tr: `if retry_count is not None:\n    log(f"Retry sayısı: {retry_count}")  # artık 0 da loglanır`, en: `if retry_count is not None:\n    log(f"Retry count: {retry_count}")  # 0 is logged now too` },
      positions: {
        zero: { x: 18, y: 55, opacity: 0.6, scale: 0.85 },
        fixed: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'zero', to: 'fixed', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — "if x:" kısa ve Pythonic görünür, ama x\'in 0, boş string ya da boş liste olarak "geçerli ama falsy" bir değer taşıyabileceği HER yerde bilinçli bir tercih olmalı. Java\'da bu risk yoktur çünkü `if (x)` sadece boolean kabul eder, sayı/liste asla otomatik dönüştürülmez.',
        en: 'The lesson — "if x:" looks short and Pythonic, but anywhere x could hold a "valid but falsy" value like 0, an empty string, or an empty list, it must be a deliberate choice. Java has no such risk because `if (x)` only accepts a boolean — a number or list is never auto-converted.',
      },
      positions: {
        fixed: { x: 40, y: 50, scale: 1.1 },
        ifcheck: { x: 65, y: 50, scale: 1.05, opacity: 0.6 },
      },
    },
  ],
}

// 5. Operators — is vs == : aynı değer, farklı kimlik (identity)
const pyIsVsEqFilm = {
  type: 'video-scene',
  id: 'py-is-vs-eq-film',
  title: {
    tr: '🎬 `is` ile `==` Arasındaki Fark: Aynı Değer, Farklı Kimlik',
    en: '🎬 `is` vs `==`: Same Value, Different Identity',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'original', emoji: '📋', label: { tr: 'original = ["PASS","FAIL"]', en: 'original = ["PASS","FAIL"]' }, color: '#0ea5e9' },
    { id: 'copy', emoji: '📋', label: { tr: 'snapshot = original.copy()', en: 'snapshot = original.copy()' }, color: '#f59e0b' },
    { id: 'eqcheck', emoji: '⚖️', label: { tr: 'original == snapshot', en: 'original == snapshot' }, color: '#22c55e' },
    { id: 'ischeck', emoji: '🆔', label: { tr: 'original is snapshot', en: 'original is snapshot' }, color: '#ef4444' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Yanlış Varsayım', en: 'Wrong Assumption' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir test sonuç listesinin bir "anlık görüntüsünü" (`snapshot`) alıp saklıyorsun. İçerikleri BİREBİR aynı iki liste, aynı NESNE midir? Bu filmde `==` ile `is`in gerçekte NEYİ sorduğunu izleyeceğiz.',
        en: 'You take a "snapshot" of a test-result list and keep it. Are two lists with IDENTICAL contents the same OBJECT? This film watches what `==` and `is` actually ask.',
      },
      positions: { original: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — `original = ["PASS", "FAIL"]` bellekte bir liste nesnesi oluşturur. Bu nesnenin kendine özgü bir "kimliği" (bellek adresi) vardır — Python\'da `id(original)` ile görülebilir.',
        en: 'Step 1 — `original = ["PASS", "FAIL"]` creates a list object in memory. That object has its own unique "identity" (a memory address) — visible in Python via `id(original)`.',
      },
      code: { tr: `original = ["PASS", "FAIL"]\nprint(id(original))  # örn: 140234...`, en: `original = ["PASS", "FAIL"]\nprint(id(original))  # e.g. 140234...` },
      positions: { original: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — `snapshot = original.copy()` YENİ ve AYRI bir liste nesnesi üretir — içeriği birebir aynı ["PASS", "FAIL"] olsa da, bellekte FARKLI bir yerde durur. Bu, orijinal fotoğrafın bir FOTOKOPİSİNİ almak gibi: sayfa aynı görünür ama fiziksel olarak İKİ AYRI kağıttır.',
        en: 'Step 2 — `snapshot = original.copy()` produces a NEW, SEPARATE list object — even though its contents are identically ["PASS", "FAIL"], it sits in a DIFFERENT place in memory. It\'s like photocopying a photo: the page looks the same but they\'re PHYSICALLY two separate sheets.',
      },
      code: { tr: `snapshot = original.copy()`, en: `snapshot = original.copy()` },
      positions: {
        original: { x: 18, y: 40, scale: 1.05 },
        copy: { x: 52, y: 55, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'original', to: 'copy', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — `original == snapshot` sorusu "İÇERİKLERİ aynı mı?" sorar — cevap `True`\'dur, çünkü ikisi de ["PASS", "FAIL"] taşır. Java\'daki `.equals()` ile BİREBİR aynı mantık.',
        en: 'Step 3 — `original == snapshot` asks "are their CONTENTS the same?" — the answer is `True`, since both hold ["PASS", "FAIL"]. IDENTICAL logic to Java\'s `.equals()`.',
      },
      code: { tr: `print(original == snapshot)  # True — içerik aynı`, en: `print(original == snapshot)  # True — same content` },
      positions: {
        copy: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        eqcheck: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'copy', to: 'eqcheck', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 (kontrast) — `original is snapshot` ise "AYNI bellek nesnesi mi?" sorar — cevap `False`\'tur, çünkü .copy() ile YENİ bir nesne üretilmişti. Bu soruyu `==` ile karıştırmak, "bu değişkeni değiştirirsem diğeri de değişir mi?" sorusuna YANLIŞ cevap vermene yol açar.',
        en: 'Step 4 (the contrast) — `original is snapshot` asks "is it the SAME memory object?" — the answer is `False`, since .copy() produced a NEW object. Confusing this with `==` leads you to answer WRONG when asking "if I mutate this variable, does the other one change too?"',
      },
      code: { tr: `print(original is snapshot)  # False — farklı nesne!`, en: `print(original is snapshot)  # False — different object!` },
      positions: {
        eqcheck: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        ischeck: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'eqcheck', to: 'ischeck', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Ders — bu ayrım en çok `None` kontrolünde önem taşır: `x is None` doğru kullanımdır çünkü None Python\'da tek (singleton) bir nesnedir; sayı ve string karşılaştırmalarında ise değeri sorduğun için `==` doğrudur. Yanlış operatörü seçmek, "iki test sonucu AYNI mı?" sorusuna sessizce yanlış cevap verdirir.',
        en: 'The lesson — this distinction matters most for `None` checks: `x is None` is correct because None is a singleton object in Python; for number and string comparisons, you\'re asking about value, so `==` is correct. Picking the wrong operator silently gives the wrong answer to "are these two test results THE SAME?"',
      },
      positions: {
        ischeck: { x: 35, y: 50, scale: 1.05 },
        ghost: { x: 65, y: 50, scale: 1.15, opacity: 0.7 },
      },
    },
  ],
}

// 6. Lists & Tuples — tuple immutability: fonksiyon dönen sonuç neden korunur
const pyTupleImmutabilityFilm = {
  type: 'video-scene',
  id: 'py-tuple-immutability-film',
  title: {
    tr: '🎬 Tuple Neden "Mühürlü Kutu"dur? Sonuç Kazara Değişemez',
    en: '🎬 Why Is a Tuple a "Sealed Box"? A Result Cannot Be Accidentally Changed',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'func', emoji: '🔧', label: { tr: 'get_test_result()', en: 'get_test_result()' }, color: '#0ea5e9' },
    { id: 'tuple', emoji: '📦', label: { tr: '(True, 145, "OK")', en: '(True, 145, "OK")' }, color: '#8b5cf6' },
    { id: 'caller', emoji: '👤', label: { tr: 'Çağıran Kod', en: 'Caller Code' }, color: '#f59e0b' },
    { id: 'attempt', emoji: '✏️', label: { tr: 'result[0] = False', en: 'result[0] = False' }, color: '#ef4444' },
    { id: 'ghost', emoji: '👻', label: { tr: 'TypeError', en: 'TypeError' }, color: '#ef4444' },
    { id: 'listactor', emoji: '📋', label: { tr: 'Bir list Olsaydı...', en: 'If It Were a list...' }, color: '#f59e0b' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir fonksiyon (True, 145, "OK") gibi bir tuple döndürüyor — test geçti mi, ne kadar sürdü, mesaj ne. Peki bu sonucu ALAN kod, yanlışlıkla içeriğini DEĞİŞTİREBİLİR mi? Bu filmde tuple\'ın buna neden İZİN VERMEDİĞİNİ izleyeceğiz.',
        en: 'A function returns a tuple like (True, 145, "OK") — did the test pass, how long did it take, what\'s the message. But can the code RECEIVING this result accidentally CHANGE its contents? This film watches why a tuple does NOT allow that.',
      },
      positions: { func: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — `get_test_result()` çalışır ve `return True, 145, "OK"` satırı, Python\'da OTOMATİK olarak bir tuple\'a paketlenir: (True, 145, "OK"). Bunu sen istemesen de Python virgülle ayrılmış değerleri tuple sayar.',
        en: 'Step 1 — `get_test_result()` runs and `return True, 145, "OK"` gets AUTOMATICALLY packed into a tuple in Python: (True, 145, "OK"). Even without asking for it, Python treats comma-separated return values as a tuple.',
      },
      code: { tr: `def get_test_result():\n    return True, 145, "OK"`, en: `def get_test_result():\n    return True, 145, "OK"` },
      positions: {
        func: { x: 20, y: 50, scale: 1.1 },
        tuple: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'func', to: 'tuple', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 2 — çağıran kod sonucu alır: `result = get_test_result()`. Şimdi elinde (True, 145, "OK") var — ve bu değeri BAŞKA bir yere (örn. bir rapor listesine) güvenle ekleyebilir çünkü kimse bunu SONRADAN bozamayacak.',
        en: 'Step 2 — the caller receives the result: `result = get_test_result()`. Now it holds (True, 145, "OK") — and can safely append it elsewhere (say, a report list), knowing no one can corrupt it LATER.',
      },
      positions: {
        tuple: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        caller: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'tuple', to: 'caller', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 (kontrast) — çağıran kod `result[0] = False` yazarak sonucu "düzeltmeye" çalışsa ne olur? Python HEMEN `TypeError: \'tuple\' object does not support item assignment` fırlatır — mühürlü kutu AÇILAMAZ.',
        en: 'Step 3 (the contrast) — what if the caller tries to "fix" the result with `result[0] = False`? Python IMMEDIATELY raises `TypeError: \'tuple\' object does not support item assignment` — the sealed box CANNOT be opened.',
      },
      code: { tr: `result[0] = False\n# TypeError: 'tuple' object does not support item assignment`, en: `result[0] = False\n# TypeError: 'tuple' object does not support item assignment` },
      positions: {
        caller: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        attempt: { x: 48, y: 55, scale: 1.1 },
        ghost: { x: 76, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'attempt', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (karşı senaryo) — eğer fonksiyon bir LİSTE ([True, 145, "OK"]) döndürseydi, `result[0] = False` SESSİZCE çalışırdı — hiç hata vermeden test SONUCU değişirdi. Bir raporlama koduna eklenmiş bu sonuç, kimse fark etmeden BOZULMUŞ olurdu.',
        en: 'Step 4 (the counter-scenario) — if the function had returned a LIST ([True, 145, "OK"]) instead, `result[0] = False` would run SILENTLY — the test result would change with no error at all. Once appended into reporting code, that result would be CORRUPTED without anyone noticing.',
      },
      positions: {
        listactor: { x: 40, y: 50, scale: 1.2, pulse: true },
        attempt: { x: 68, y: 50, scale: 1.05 },
      },
      beams: [{ from: 'listactor', to: 'attempt', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Ders — tuple\'ın "değiştirilemezliği" bir eksiklik değil, BİLİNÇLİ bir garantidir: "bu sonucu bir kez üret, sonra kimse bozamaz" demenin yoludur. Java\'da bu garanti final değişkenler veya immutable record\'larla verilir — farklı sözdizimi, AYNI güvence.',
        en: 'The lesson — a tuple\'s "immutability" is not a limitation, it is a DELIBERATE guarantee: a way of saying "produce this result once, then no one can corrupt it." Java gives the same guarantee with final variables or immutable records — different syntax, the SAME assurance.',
      },
      positions: {
        tuple: { x: 30, y: 50, scale: 1.1 },
        caller: { x: 60, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'tuple', to: 'caller', color: '#22c55e' }],
    },
  ],
}

// 7. Sets & Dicts — set ile hızlı tekilleştirme (dedup)
const pySetDedupeFilm = {
  type: 'video-scene',
  id: 'py-set-dedupe-film',
  title: {
    tr: '🎬 1000 Testten Kaç FARKLI Hata Mesajı Çıktı? set() ile Tekilleştirme',
    en: '🎬 How Many DISTINCT Errors from 1000 Tests? Deduping with set()',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'errors', emoji: '📜', label: { tr: 'error_messages (1000 satır)', en: 'error_messages (1000 lines)' }, color: '#0ea5e9' },
    { id: 'listcheck', emoji: '🔁', label: { tr: 'list — Tekrar Tekrar Aynı Mesaj', en: 'list — Same Message, Over and Over' }, color: '#f59e0b' },
    { id: 'setbuild', emoji: '🎯', label: { tr: 'set(error_messages)', en: 'set(error_messages)' }, color: '#8b5cf6' },
    { id: 'distinct', emoji: '✅', label: { tr: '3 Farklı Hata Mesajı', en: '3 Distinct Error Messages' }, color: '#22c55e' },
    { id: 'hash', emoji: '#️⃣', label: { tr: 'Hash Tablosu (dahili)', en: 'Hash Table (internal)' }, color: '#6366f1' },
  ],
  scenes: [
    {
      caption: {
        tr: '1000 test çalıştırdın, 340 tanesi hata verdi — ama muhtemelen bu 340 hatanın ÇOĞU aynı kök nedenden kaynaklanıyor. "Kaç FARKLI hata mesajı var?" sorusuna bu filmde `set()` ile tek satırda cevap vereceğiz.',
        en: 'You ran 1000 tests, 340 failed — but most of those 340 failures likely share the SAME root cause. This film answers "how many DISTINCT error messages are there?" in a single line with `set()`.',
      },
      positions: { errors: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — 340 hata mesajı bir listeye toplanmış: "Timeout waiting for element" 210 kez, "Connection refused" 90 kez, "Element not found" 40 kez tekrarlanıyor. list halinde bu SADECE 340 satırlık ham veri.',
        en: 'Step 1 — 340 error messages are collected into a list: "Timeout waiting for element" appears 210 times, "Connection refused" 90 times, "Element not found" 40 times. As a list, this is JUST 340 lines of raw data.',
      },
      code: { tr: `print(len(error_messages))  # 340`, en: `print(len(error_messages))  # 340` },
      positions: {
        errors: { x: 20, y: 50, scale: 1.1 },
        listcheck: { x: 52, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'errors', to: 'listcheck', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — `set(error_messages)` çağrılır: Python her mesajı bir HASH TABLOSUNA yerleştirir. Aynı metin ikinci kez gelince, "bunu daha önce gördüm" der ve SESSİZCE atlar — tıpkı parmak izi okuyan bir kapı gibi.',
        en: 'Step 2 — `set(error_messages)` is called: Python places each message into a HASH TABLE. When the same text arrives a second time, it says "I\'ve seen this before" and SILENTLY skips it — just like a fingerprint-scanning door.',
      },
      code: { tr: `unique = set(error_messages)`, en: `unique = set(error_messages)` },
      positions: {
        listcheck: { x: 20, y: 40, opacity: 0.6, scale: 0.9 },
        hash: { x: 50, y: 55, scale: 1.15 },
        setbuild: { x: 76, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'listcheck', to: 'hash', color: '#6366f1' }, { from: 'hash', to: 'setbuild', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 — sonuç: 340 satırlık ham veri, 3 elemanlı bir set\'e indirgenir — çünkü sadece 3 FARKLI mesaj metni vardı. `len(unique)` tek satırda "3" der; hiç manuel sayaç, hiç döngü yazmana gerek KALMADI.',
        en: 'Step 3 — the result: 340 lines of raw data collapse into a 3-element set — because there were only 3 DISTINCT message texts. `len(unique)` says "3" in one line; you never needed to write a manual counter or a loop.',
      },
      code: { tr: `print(len(unique))  # 3 — sadece 3 farklı kök neden var`, en: `print(len(unique))  # 3 — only 3 distinct root causes` },
      positions: {
        setbuild: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        distinct: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'setbuild', to: 'distinct', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 (bedeli) — bu hız BEDAVA değil: set elemanları SIRASIZDIR, `unique[0]` yazamazsın (IndexError!) çünkü set indeksleme desteklemez — sadece "içinde mi var?" ve "kaç tane FARKLI var?" sorularına hızlı cevap verir.',
        en: 'Step 4 (the cost) — this speed is not FREE: set elements have NO order, you cannot write `unique[0]` (IndexError!) because a set does not support indexing — it only answers "is this in it?" and "how many DISTINCT items?" fast.',
      },
      positions: {
        distinct: { x: 30, y: 50, scale: 1.05 },
        hash: { x: 58, y: 50, scale: 1.1, opacity: 0.7 },
      },
    },
    {
      caption: {
        tr: 'Ders — Java\'da bu tam olarak `HashSet<String>`\'e karşılık gelir, aynı hash tabanlı mantıkla çalışır. QA\'de pratik kural: "bu koleksiyonda TEKRAR var mı önemli değil, sadece FARKLI değerler önemli" dediğin her yerde list yerine set düşün.',
        en: 'The lesson — in Java this maps exactly to `HashSet<String>`, working on the identical hash-based logic. Practical QA rule: anywhere you think "duplicates in this collection don\'t matter, only DISTINCT values do," reach for a set instead of a list.',
      },
      positions: {
        distinct: { x: 40, y: 50, scale: 1.1 },
        errors: { x: 68, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 8. Conditions & Loops — while retry: durma koşulu bilinmeden döngü
const pyRetryWhileFilm = {
  type: 'video-scene',
  id: 'py-retry-while-film',
  title: {
    tr: '🎬 while Retry Döngüsü: "Kaç Kez?" Değil, "Ne Zamana Kadar?"',
    en: '🎬 The while Retry Loop: Not "How Many Times?", "Until When?"',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'service', emoji: '🌐', label: { tr: 'Flaky Servis', en: 'Flaky Service' }, color: '#0ea5e9' },
    { id: 'attempt', emoji: '🔁', label: { tr: 'retry += 1', en: 'retry += 1' }, color: '#f59e0b' },
    { id: 'check', emoji: '❓', label: { tr: 'retry < max_retries?', en: 'retry < max_retries?' }, color: '#8b5cf6' },
    { id: 'success', emoji: '✅', label: { tr: 'Servis UP — break', en: 'Service UP — break' }, color: '#22c55e' },
    { id: 'ghost', emoji: '♾️', label: { tr: 'Sonsuz Döngü (sayaç unutulursa)', en: 'Infinite Loop (if counter forgotten)' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir servisin ayağa kalkmasını beklerken KAÇ deneme yapacağını önceden bilemezsin — sadece "ne zaman durman gerektiğini" bilirsin. Bu, for döngüsünden temelde farklı bir akıl yürütmedir; bu filmde while retry mekanizmasını izleyeceğiz.',
        en: 'While waiting for a service to come up, you cannot know in advance HOW MANY attempts it\'ll take — you only know WHEN to stop. This is a fundamentally different mindset from a for loop; this film watches the while-retry mechanism.',
      },
      positions: { service: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — `retry = 0`, `max_retries = 5` ile başlanır. `while retry < max_retries:` koşulu "hâlâ deneme hakkın var mı?" diye sorar — henüz servisin durumuyla İLGİLİ hiçbir şey bilmiyoruz.',
        en: 'Step 1 — start with `retry = 0`, `max_retries = 5`. The `while retry < max_retries:` condition asks "do you still have attempts left?" — we don\'t yet know ANYTHING about the service\'s state.',
      },
      code: { tr: `retry = 0\nwhile retry < max_retries:`, en: `retry = 0\nwhile retry < max_retries:` },
      positions: { check: { x: 50, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — her turda önce `retry += 1` çalışır (sayaç İLERLER), sonra servis kontrol edilir: `check_service()`. Servis henüz ayakta DEĞİLSE, döngü başa döner ve koşul TEKRAR sorulur.',
        en: 'Step 2 — each turn first runs `retry += 1` (the counter ADVANCES), then the service is checked: `check_service()`. If the service is NOT up yet, the loop returns to the top and the condition is asked AGAIN.',
      },
      code: { tr: `retry += 1\nif check_service():\n    break`, en: `retry += 1\nif check_service():\n    break` },
      positions: {
        check: { x: 20, y: 50, opacity: 0.6, scale: 0.9 },
        attempt: { x: 48, y: 50, scale: 1.15, pulse: true },
        service: { x: 76, y: 50, scale: 1.05 },
      },
      beams: [{ from: 'check', to: 'attempt', color: '#f59e0b' }, { from: 'attempt', to: 'service' }],
    },
    {
      caption: {
        tr: 'Adım 3 (başarı yolu) — servis 3. denemede ayağa kalkar: `check_service()` True döner, `break` çalışır ve döngü DERHAL sona erer — kalan 2 deneme hiç harcanmaz.',
        en: 'Step 3 (the success path) — the service comes up on the 3rd attempt: `check_service()` returns True, `break` runs, and the loop ends IMMEDIATELY — the remaining 2 attempts are never spent.',
      },
      positions: {
        service: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        success: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'service', to: 'success', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 (kontrast — gerçek tehlike) — kodda `retry += 1` satırı YANLIŞLIKLA silinseydi ne olurdu? Koşul HİÇBİR ZAMAN False olmazdı ve döngü SONSUZA dek dönerdi. CI pipeline\'ında bu, "test 2 saat sonra timeout\'a çarptı" şeklinde fark edilir — en pahalı hata türlerinden biri.',
        en: 'Step 4 (the contrast — the real danger) — what if the `retry += 1` line got ACCIDENTALLY deleted? The condition would NEVER become False and the loop would run FOREVER. On a CI pipeline this surfaces as "the test hit a timeout after 2 hours" — one of the most expensive failure types.',
      },
      code: { tr: `# retry += 1  ← unutulursa:\nwhile retry < max_retries:  # SONSUZA kadar True`, en: `# retry += 1  ← if forgotten:\nwhile retry < max_retries:  # True FOREVER` },
      positions: {
        attempt: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'attempt', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Ders — Java\'daki `while (condition) { }` BİREBİR aynı mantıkla çalışır, tek fark Python koşulu yazarken parantez İSTEMEZ. Her while yazdığında kendine sor: "bu koşul GERÇEKTEN her turda bir noktada False olacak mı?"',
        en: 'The lesson — Java\'s `while (condition) { }` runs on the EXACT same logic, the only difference is Python doesn\'t want parentheses around the condition. Every time you write a while, ask yourself: "will this condition REALLY become False at some point, every turn?"',
      },
      positions: {
        success: { x: 35, y: 50, scale: 1.1 },
        check: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 9. Functions & Lambda — mutable default argument tuzağı
const pyMutableDefaultArgFilm = {
  type: 'video-scene',
  id: 'py-mutable-default-arg-film',
  title: {
    tr: '🎬 def f(cases=[]): Neden İkinci Çağrıda Liste Zaten Dolu?',
    en: '🎬 def f(cases=[]): Why Is the List Already Full on the Second Call?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'define', emoji: '📝', label: { tr: 'Fonksiyon Tanımlanır', en: 'Function Defined' }, color: '#0ea5e9' },
    { id: 'defaultbox', emoji: '📦', label: { tr: 'cases=[] (BİR KEZ oluşur)', en: 'cases=[] (created ONCE)' }, color: '#f59e0b' },
    { id: 'call1', emoji: '1️⃣', label: { tr: 'add_case("login")', en: 'add_case("login")' }, color: '#8b5cf6' },
    { id: 'call2', emoji: '2️⃣', label: { tr: 'add_case("checkout")', en: 'add_case("checkout")' }, color: '#8b5cf6' },
    { id: 'ghost', emoji: '👻', label: { tr: '["login","checkout"] (paylaşılan!)', en: '["login","checkout"] (shared!)' }, color: '#ef4444' },
    { id: 'fixed', emoji: '✅', label: { tr: 'cases=None (düzeltme)', en: 'cases=None (the fix)' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: '`def add_case(case, cases=[]):` yazınca, o `[]` her ÇAĞRIDA yeniden mi oluşur, yoksa BİR KEZ mi? Cevap, Python\'un en sinsi tuzaklarından biri — bu filmde tam olarak neden BİR KEZ oluştuğunu izleyeceğiz.',
        en: 'When you write `def add_case(case, cases=[]):`, does that `[]` get recreated on EVERY call, or just ONCE? The answer is one of Python\'s sneakiest traps — this film watches exactly why it\'s created ONCE.',
      },
      positions: { define: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Python bu fonksiyonu İLK okuduğunda (tanımlandığı an, henüz hiç ÇAĞRILMADAN), varsayılan değer `[]` HEMEN oluşturulur ve fonksiyonun kendisine bağlı bir kutuya konur — bu kutu SONRAKİ tüm çağrılar arasında PAYLAŞILACAK.',
        en: 'Step 1 — the FIRST time Python reads this function (at definition time, before it\'s ever CALLED), the default value `[]` is created IMMEDIATELY and stored in a box attached to the function itself — a box that will be SHARED across every future call.',
      },
      code: { tr: `def add_case(case, cases=[]):\n    cases.append(case)\n    return cases`, en: `def add_case(case, cases=[]):\n    cases.append(case)\n    return cases` },
      positions: {
        define: { x: 20, y: 50, scale: 1.1 },
        defaultbox: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'define', to: 'defaultbox', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — `add_case("login")` çağrılır: `cases` parametresi verilmediği için o PAYLAŞILAN kutu kullanılır, "login" eklenir, ["login"] döner. Şimdiye kadar her şey beklenen gibi görünüyor.',
        en: 'Step 2 — `add_case("login")` is called: since `cases` wasn\'t provided, that SHARED box is used, "login" gets appended, ["login"] is returned. So far, everything looks as expected.',
      },
      code: { tr: `add_case("login")\n# → ["login"]`, en: `add_case("login")\n# → ["login"]` },
      positions: {
        defaultbox: { x: 20, y: 40, scale: 1.05 },
        call1: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'defaultbox', to: 'call1', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 (tuzak) — bambaşka bir test `add_case("checkout")` çağırır, YİNE `cases` VERMEDEN. Ama bu SEFERKİ kutu, Adım 1\'deki AYNI paylaşılan kutu — hâlâ içinde "login" duruyor! Sonuç: ["login", "checkout"] — boş liste BEKLENİYORDU.',
        en: 'Step 3 (the trap) — a completely unrelated test calls `add_case("checkout")`, again WITHOUT providing `cases`. But THIS TIME\'s box is the EXACT SAME shared box from Step 1 — "login" is still sitting in it! Result: ["login", "checkout"] — an EMPTY list was expected.',
      },
      code: { tr: `add_case("checkout")\n# BEKLENEN: ["checkout"]\n# GERÇEK:   ["login", "checkout"]  ← paylaşılan kutu!`, en: `add_case("checkout")\n# EXPECTED: ["checkout"]\n# ACTUAL:   ["login", "checkout"]  ← shared box!` },
      positions: {
        call1: { x: 18, y: 40, opacity: 0.5, scale: 0.85 },
        call2: { x: 42, y: 55, scale: 1.1 },
        ghost: { x: 74, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'call2', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — çözüm `cases=None` yazmak, sonra fonksiyon İÇİNDE `if cases is None: cases = []` demek. Bu satır, HER çağrıda TAZE bir liste oluşturur — kutu artık paylaşılmaz.',
        en: 'Step 4 (the fix) — the solution is `cases=None`, then INSIDE the function `if cases is None: cases = []`. This line creates a FRESH list on EVERY call — the box is no longer shared.',
      },
      code: { tr: `def add_case(case, cases=None):\n    if cases is None:\n        cases = []   # her çağrıda taze liste\n    cases.append(case)\n    return cases`, en: `def add_case(case, cases=None):\n    if cases is None:\n        cases = []   # fresh list every call\n    cases.append(case)\n    return cases` },
      positions: {
        ghost: { x: 20, y: 40, opacity: 0.4, scale: 0.8 },
        fixed: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'ghost', to: 'fixed', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Java bu sorunu hiç YAŞAMAZ çünkü varsayılan değerler her metod çağrısında YENİDEN değerlendirilir (aslında Java\'da varsayılan parametre bile yok, overload kullanılır). Python\'da kural basit: varsayılan değer olarak ASLA mutable (list, dict, set) kullanma — sadece immutable (None, sayı, string, tuple) kullan.',
        en: 'The lesson — Java NEVER has this problem because default values are RE-evaluated on every method call (in fact Java has no default parameters at all, it uses overloading). Python\'s rule is simple: NEVER use a mutable (list, dict, set) as a default value — only use immutable ones (None, numbers, strings, tuples).',
      },
      positions: {
        fixed: { x: 35, y: 50, scale: 1.1 },
        define: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 10. Classes & OOP — __init__ constructor: şablondan gerçek nesneye
const pyInitConstructorFilm = {
  type: 'video-scene',
  id: 'py-init-constructor-film',
  title: {
    tr: '🎬 TestResult("login", "PASS"): __init__ Şablonu Nasıl Doldurur?',
    en: '🎬 TestResult("login", "PASS"): How __init__ Fills In the Blueprint',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'class', emoji: '🏗️', label: { tr: 'class TestResult (şablon)', en: 'class TestResult (blueprint)' }, color: '#0ea5e9' },
    { id: 'call', emoji: '☎️', label: { tr: 'TestResult("login","PASS")', en: 'TestResult("login","PASS")' }, color: '#f59e0b' },
    { id: 'init', emoji: '⚙️', label: { tr: '__init__(self, name, status)', en: '__init__(self, name, status)' }, color: '#8b5cf6' },
    { id: 'object', emoji: '📦', label: { tr: 'r1 (kendine özgü nesne)', en: 'r1 (its own object)' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'TypeError: eksik argüman', en: 'TypeError: missing argument' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '`class TestResult:` bir ŞABLON tanımlar ama şablonun kendisinden kimse "bir test sonucu" ÜRETEMEZ. `TestResult("login", "PASS")` yazdığında arka planda ne olur? Bu filmde __init__\'in bu zinciri nasıl yönettiğini izleyeceğiz.',
        en: '`class TestResult:` defines a BLUEPRINT, but no one can PRODUCE "a test result" from the blueprint itself. What happens behind the scenes when you write `TestResult("login", "PASS")`? This film watches how __init__ runs that chain.',
      },
      positions: { class: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — sınıf tanımlanır: `test_name` ve `status` alanlarının VAR OLACAĞI, ama henüz DEĞER TAŞIMADIĞI bir şablon. Java\'daki bir class dosyasının derlenmesi gibi — henüz hiçbir nesne yok.',
        en: 'Step 1 — the class is defined: a blueprint saying `test_name` and `status` fields WILL EXIST, but none of them CARRY a value yet. Like a Java class file being compiled — no object exists yet.',
      },
      code: { tr: `class TestResult:\n    def __init__(self, test_name, status):\n        self.test_name = test_name\n        self.status = status`, en: `class TestResult:\n    def __init__(self, test_name, status):\n        self.test_name = test_name\n        self.status = status` },
      positions: { class: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — `TestResult("login", "PASS")` çağrılır: Python önce YENİ, BOŞ bir nesne oluşturur, sonra bu nesneyi otomatik olarak `self` parametresi olarak `__init__`e GEÇİRİR — sen "new" yazmadın ama Python bunu senin için yaptı.',
        en: 'Step 2 — `TestResult("login", "PASS")` is called: Python first creates a NEW, EMPTY object, then automatically PASSES that object as the `self` parameter into `__init__` — you never wrote "new", but Python did it for you.',
      },
      positions: {
        class: { x: 18, y: 40, opacity: 0.5, scale: 0.85 },
        call: { x: 46, y: 55, scale: 1.15, pulse: true },
        init: { x: 74, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'class', to: 'call' }, { from: 'call', to: 'init', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — `__init__` içinde `self.test_name = "login"` ve `self.status = "PASS"` çalışır: Java\'daki `this.name = name;` ile BİREBİR aynı iş — boş nesneye kendine özgü verileri doldurur.',
        en: 'Step 3 — inside `__init__`, `self.test_name = "login"` and `self.status = "PASS"` run: the EXACT same job as Java\'s `this.name = name;` — filling the empty object with its own data.',
      },
      code: { tr: `self.test_name = "login"\nself.status = "PASS"`, en: `self.test_name = "login"\nself.status = "PASS"` },
      positions: {
        init: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        object: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'init', to: 'object', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 4 — sonuç: `r1` artık KENDİNE ÖZGÜ verilere sahip GERÇEK bir nesne — `r2 = TestResult("checkout", "FAIL")` yazarsan bu, r1\'den TAMAMEN BAĞIMSIZ ikinci bir nesne olur, aynı şablondan üretilmiş ama kendi verisini taşıyan.',
        en: 'Step 4 — the result: `r1` is now a REAL object with its OWN data — write `r2 = TestResult("checkout", "FAIL")` and it becomes a SECOND object, COMPLETELY INDEPENDENT from r1, built from the same blueprint but carrying its own data.',
      },
      positions: {
        object: { x: 30, y: 50, scale: 1.15, pulse: true },
        call: { x: 60, y: 50, scale: 1.0, opacity: 0.5 },
      },
    },
    {
      caption: {
        tr: 'Final (kontrast) — `TestResult("login")` yazıp `status` argümanını UNUTURSAN, Python nesneyi hiç OLUŞTURMAZ: `__init__` "2 argüman bekliyordum, 1 aldım" der ve `TypeError: missing 1 required positional argument` fırlatır — Java\'daki constructor overload eksikliğinin AYNI garantisi.',
        en: 'Final (the contrast) — forget the `status` argument and write `TestResult("login")`, and Python never CREATES the object at all: `__init__` says "I expected 2 arguments, got 1" and raises `TypeError: missing 1 required positional argument` — the SAME guarantee Java gives you when no matching constructor overload exists.',
      },
      positions: {
        init: { x: 30, y: 50, scale: 1.05 },
        ghost: { x: 62, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'init', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 11. Scope & Modules — LEGB kuralı ve "global" unutulunca UnboundLocalError
const pyLegbScopeFilm = {
  type: 'video-scene',
  id: 'py-legb-scope-film',
  title: {
    tr: '🎬 test_counter += 1 Neden "Referenced Before Assignment" Verir?',
    en: '🎬 Why Does test_counter += 1 Raise "Referenced Before Assignment"?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'global', emoji: '🌍', label: { tr: 'test_counter = 0 (global)', en: 'test_counter = 0 (global)' }, color: '#0ea5e9' },
    { id: 'func', emoji: '🚪', label: { tr: 'record_result() Fonksiyonu', en: 'record_result() Function' }, color: '#f59e0b' },
    { id: 'localguess', emoji: '🔍', label: { tr: 'Python: "Bu atama var, YEREL olmalı"', en: 'Python: "There\'s an assignment, must be LOCAL"' }, color: '#8b5cf6' },
    { id: 'ghost', emoji: '👻', label: { tr: 'UnboundLocalError', en: 'UnboundLocalError' }, color: '#ef4444' },
    { id: 'fixed', emoji: '✅', label: { tr: 'global test_counter', en: 'global test_counter' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir fonksiyonun İÇİNDEN dışarıdaki bir değişkeni okuyabilirsin — peki ona YAZABILIR misin? Cevap hiç beklemediğin bir yerde saklı: Python, atama yapan HER satırı otomatik olarak "yerel" sayar. Bu filmde bu kuralın nasıl bir hataya dönüştüğünü izleyeceğiz.',
        en: 'You can READ an outer variable from inside a function — but can you WRITE to it? The answer hides somewhere unexpected: Python automatically treats EVERY line that assigns a value as "local." This film watches how that rule turns into an error.',
      },
      positions: { global: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — dışarıda (global scope\'ta) `test_counter = 0` tanımlıdır. Bu, tüm programın "görebileceği" bir odadaki not gibidir.',
        en: 'Step 1 — outside (in global scope), `test_counter = 0` is defined. This is like a note in a room the whole program can "see."',
      },
      code: { tr: `test_counter = 0`, en: `test_counter = 0` },
      positions: { global: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — `record_result()` fonksiyonu içinde `test_counter += 1` yazılır — niyet "dışarıdaki sayacı bir artır" ama Python bu satırı görür görmez FARKLI bir karar verir: "bu isme bu fonksiyon İÇİNDE bir ATAMA yapılıyor, o zaman bu isim bu fonksiyona ÖZGÜ (yerel) olmalı."',
        en: 'Step 2 — inside `record_result()`, `test_counter += 1` is written — the intent is "increment the outer counter" but the moment Python sees this line, it decides something DIFFERENT: "this name gets ASSIGNED to INSIDE this function, so it must be LOCAL to this function."',
      },
      code: { tr: `def record_result():\n    test_counter += 1  # niyet: dışarıyı artır`, en: `def record_result():\n    test_counter += 1  # intent: increment the outer one` },
      positions: {
        global: { x: 18, y: 40, opacity: 0.5, scale: 0.85 },
        func: { x: 48, y: 55, scale: 1.15, pulse: true },
        localguess: { x: 76, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'func', to: 'localguess', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 (çelişki) — ama `test_counter += 1` aslında ÖNCE test_counter\'ı OKUMAYA çalışır (mevcut değerine 1 eklemek için), SONRA yeni değeri atar. Python bu ismi zaten "yerel" saydığı için, o yerel değişkenin HENÜZ bir değeri YOK — okuma adımı patlar.',
        en: 'Step 3 (the contradiction) — but `test_counter += 1` actually tries to READ test_counter FIRST (to add 1 to its current value), THEN assign the new value. Since Python already decided this name is "local," that local variable has NO value YET — the read step blows up.',
      },
      positions: {
        localguess: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'localguess', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 — hata mesajı tam olarak bunu söyler: `UnboundLocalError: local variable \'test_counter\' referenced before assignment`. Java\'da bu kavram hiç YOK — instance/static field\'lar zaten açıkça tanımlıdır, "atama = otomatik yerel" kuralı Python\'a özgüdür.',
        en: 'Step 4 — the error message says exactly this: `UnboundLocalError: local variable \'test_counter\' referenced before assignment`. Java has NO such concept — instance/static fields are already explicitly declared; the "assignment = automatic local" rule is unique to Python.',
      },
      positions: {
        ghost: { x: 30, y: 50, scale: 1.1 },
        func: { x: 58, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
    {
      caption: {
        tr: 'Final (düzeltme) — fonksiyonun ilk satırına `global test_counter` eklemek, Python\'a "hayır, bu isimden bahsederken dışarıdaki (global) odayı kastediyorum" der. Artık `+= 1` gerçekten dışarıdaki sayacı GÜNCELLER — ama pratikte bu pattern nadiren önerilir, genelde bir parametre/return ile aynı iş daha temiz yapılır.',
        en: 'Final (the fix) — adding `global test_counter` as the function\'s first line tells Python "no, when I mention this name, I mean the outer (global) room." Now `+= 1` genuinely UPDATES the outer counter — though in practice this pattern is rarely recommended; a parameter/return usually does the same job more cleanly.',
      },
      code: { tr: `def record_result():\n    global test_counter\n    test_counter += 1  # artık gerçekten çalışır`, en: `def record_result():\n    global test_counter\n    test_counter += 1  # now it actually works` },
      positions: {
        global: { x: 20, y: 55, opacity: 0.6, scale: 0.85 },
        fixed: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'global', to: 'fixed', color: '#22c55e' }],
    },
  ],
}

// 12. Helper Modules — random.seed() ile QA test verisini reprodüklenebilir kılmak
const pyRandomSeedFilm = {
  type: 'video-scene',
  id: 'py-random-seed-film',
  title: {
    tr: '🎬 random.seed(42): Rastgeleyi "Tekrarlanabilir" Yapmak',
    en: '🎬 random.seed(42): Making "Random" Reproducible',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'norandom', emoji: '🎲', label: { tr: 'random.choice() — Tohumsuz', en: 'random.choice() — No Seed' }, color: '#f59e0b' },
    { id: 'run1', emoji: '🏃', label: { tr: 'CI Koşumu #1', en: 'CI Run #1' }, color: '#0ea5e9' },
    { id: 'run2', emoji: '🏃', label: { tr: 'CI Koşumu #2', en: 'CI Run #2' }, color: '#0ea5e9' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Farklı Sonuç — Flaky!', en: 'Different Result — Flaky!' }, color: '#ef4444' },
    { id: 'seeded', emoji: '🌱', label: { tr: 'random.seed(42)', en: 'random.seed(42)' }, color: '#22c55e' },
    { id: 'same', emoji: '✅', label: { tr: 'Her Koşumda AYNI Veri', en: 'SAME Data Every Run' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Test verisi üretmek için `random.choice(["chrome","firefox"])` kullanıyorsun. Peki bu test, CI\'da HER koşumda aynı senaryoyu mu test ediyor, yoksa her seferinde FARKLI bir tesadüf mü? Bu filmde `random.seed()`in bu soruyu nasıl çözdüğünü izleyeceğiz.',
        en: 'You use `random.choice(["chrome","firefox"])` to generate test data. But does this test exercise the SAME scenario every CI run, or a DIFFERENT coincidence each time? This film watches how `random.seed()` resolves that question.',
      },
      positions: { norandom: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — seed belirtilmeden `random.choice()` çağrılır: Python, sistem saatine bağlı bir başlangıç noktasından rastgele sayı üretir — bu, HER çalıştırmada FARKLI bir başlangıç demektir.',
        en: 'Step 1 — `random.choice()` is called with no seed specified: Python generates random numbers from a starting point tied to the system clock — meaning a DIFFERENT starting point EVERY run.',
      },
      code: { tr: `browser = random.choice(["chrome", "firefox", "webkit"])`, en: `browser = random.choice(["chrome", "firefox", "webkit"])` },
      positions: { norandom: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — CI Koşumu #1: bu seed verilmemiş çağrı "firefox" seçer, test firefox\'a özgü bir hatayı YAKALAR ve KIRMIZI döner.',
        en: 'Step 2 — CI Run #1: this unseeded call picks "firefox", the test CATCHES a firefox-specific bug and goes RED.',
      },
      positions: {
        norandom: { x: 20, y: 40, opacity: 0.6, scale: 0.9 },
        run1: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'norandom', to: 'run1', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 3 (kontrast) — CI Koşumu #2 (kod HİÇ değişmedi!): aynı seed verilmemiş çağrı bu sefer "chrome" seçer — firefox hatası hiç TETİKLENMEZ, test YEŞİL geçer. Ekip "ama dün kırmızıydı, bugün neden yeşil?" diye saatlerce debug eder — bu FLAKY test\'in klasik tarifidir.',
        en: 'Step 3 (the contrast) — CI Run #2 (the code has NOT changed at all!): the same unseeded call picks "chrome" this time — the firefox bug never TRIGGERS, the test goes GREEN. The team spends hours debugging "but it was red yesterday, why is it green today?" — the classic recipe for a FLAKY test.',
      },
      positions: {
        run1: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        run2: { x: 48, y: 55, scale: 1.15 },
        ghost: { x: 76, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'run2', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — test başında `random.seed(42)` çağrılırsa, Python\'un "rastgele" üreteci ARTIK HER ZAMAN aynı sırayla aynı sayıları üretir. `random.choice()` artık HER koşumda birebir aynı elemanı seçer — "rastgele" davranış DETERMİNİSTİK hale gelir.',
        en: 'Step 4 (the fix) — call `random.seed(42)` at the start of the test, and Python\'s "random" generator now ALWAYS produces the same sequence of numbers in the same order. `random.choice()` now picks the IDENTICAL element on EVERY run — "random" behavior becomes DETERMINISTIC.',
      },
      code: { tr: `random.seed(42)\nbrowser = random.choice(["chrome", "firefox", "webkit"])\n# HER koşumda aynı seçim`, en: `random.seed(42)\nbrowser = random.choice(["chrome", "firefox", "webkit"])\n# same pick EVERY run` },
      positions: {
        ghost: { x: 20, y: 40, opacity: 0.4, scale: 0.8 },
        seeded: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'ghost', to: 'seeded', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — CI Koşumu #1 ve #2 artık BİREBİR aynı "rastgele" veriyi üretir: test HER seferinde aynı senaryoyu doğrular, sonuç TUTARLI olur. Java\'da bu, `new Random(42)` ile sabit seed vermeye karşılık gelir — mantık dilden bağımsız aynıdır.',
        en: 'The lesson — CI Run #1 and #2 now produce the IDENTICAL "random" data: the test verifies the same scenario every time, the result is CONSISTENT. In Java, this maps to seeding with `new Random(42)` — the logic is the same regardless of language.',
      },
      positions: {
        seeded: { x: 30, y: 50, scale: 1.1 },
        same: { x: 60, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'seeded', to: 'same', color: '#22c55e' }],
    },
  ],
}

// 13. Files & JSON — "with open() as f" bağlam yöneticisi: dosya hep KAPANIR mı?
const pyWithFileCloseFilm = {
  type: 'video-scene',
  id: 'py-with-file-close-film',
  title: {
    tr: '🎬 with open() as f: Bir Hata Olsa Bile Dosya Neden Hep Kapanır?',
    en: '🎬 with open() as f: Why the File Always Closes, Even on Error',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'manual', emoji: '📂', label: { tr: 'f = open(...) — Manuel', en: 'f = open(...) — Manual' }, color: '#f59e0b' },
    { id: 'crash', emoji: '💥', label: { tr: 'Okuma Sırasında Hata', en: 'Error During Read' }, color: '#ef4444' },
    { id: 'leak', emoji: '🔓', label: { tr: 'f.close() HİÇ ÇALIŞMADI', en: 'f.close() NEVER RAN' }, color: '#ef4444' },
    { id: 'with', emoji: '🔒', label: { tr: 'with open(...) as f:', en: 'with open(...) as f:' }, color: '#8b5cf6' },
    { id: 'closed', emoji: '✅', label: { tr: 'Dosya OTOMATİK Kapandı', en: 'File CLOSED Automatically' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir dosyayı açtıktan sonra okurken bir hata OLUŞURSA, dosya handle\'ı açık mı KALIR? Bu filmde manuel `open()`/`close()` ile `with` bloğunun bu soruya verdiği FARKLI cevabı izleyeceğiz.',
        en: 'If an error occurs while reading a file you\'ve opened, does the file handle STAY open? This film watches the DIFFERENT answer manual `open()`/`close()` gives compared to a `with` block.',
      },
      positions: { manual: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 (manuel yol) — `f = open("results.json")` ile dosya açılır, sonra `data = json.load(f)` ile içerik okunur, en sonunda `f.close()` YAZILMIŞTIR — ama bu satır sadece kodun SONUNA yazılmış bir NİYET, bir GARANTİ değil.',
        en: 'Step 1 (the manual path) — `f = open("results.json")` opens the file, then `data = json.load(f)` reads the content, and `f.close()` is WRITTEN at the end — but that line is just an INTENTION placed at the end of the code, not a GUARANTEE.',
      },
      code: { tr: `f = open("results.json")\ndata = json.load(f)   # burada hata olursa?\nf.close()`, en: `f = open("results.json")\ndata = json.load(f)   # what if this errors?\nf.close()` },
      positions: { manual: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 (kontrast) — dosya bozuk bir JSON içeriyorsa, `json.load(f)` satırında bir hata FIRLAR ve Python bu fonksiyonu HEMEN terk eder — `f.close()` satırına ASLA ULAŞILMAZ.',
        en: 'Step 2 (the contrast) — if the file contains malformed JSON, `json.load(f)` RAISES an error and Python ABANDONS the function IMMEDIATELY — the `f.close()` line is NEVER REACHED.',
      },
      positions: {
        manual: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        crash: { x: 50, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'manual', to: 'crash', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 — sonuç: dosya handle\'ı AÇIK kalır — işletim sistemi bu dosyayı hâlâ "kullanımda" sayar. Yüzlerce test dosyası bu şekilde açılırsa, "too many open files" hatası GÜNLER sonra, en beklenmedik anda patlar.',
        en: 'Step 3 — the result: the file handle stays OPEN — the OS still considers this file "in use." If hundreds of test files get opened this way, a "too many open files" error explodes DAYS later, at the most unexpected moment.',
      },
      positions: {
        crash: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        leak: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'crash', to: 'leak', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — `with open("results.json") as f:` yazınca, Python bir "bağlam yöneticisi" (context manager) devreye sokar: blok İÇİNDE HANGİ SEBEPLE olursa olsun (normal bitişi ya da bir exception) çıkılırken, `f.close()` OTOMATİK ve GARANTİLİ olarak çağrılır.',
        en: 'Step 4 (the fix) — write `with open("results.json") as f:` and Python engages a "context manager": for WHATEVER REASON the block is exited (normal completion or an exception), `f.close()` is called AUTOMATICALLY and GUARANTEED.',
      },
      code: { tr: `with open("results.json") as f:\n    data = json.load(f)   # hata olsa bile\n# buraya gelindiğinde f zaten kapalı — GARANTİLİ`, en: `with open("results.json") as f:\n    data = json.load(f)   # even if this errors\n# by here f is already closed — GUARANTEED` },
      positions: {
        leak: { x: 20, y: 40, opacity: 0.4, scale: 0.8 },
        with: { x: 46, y: 55, scale: 1.15 },
        closed: { x: 74, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'with', to: 'closed', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Java\'daki `try-with-resources` BİREBİR aynı garantiyi verir: `try (var f = new FileReader(...))`. İkisinin de arkasındaki felsefe aynı: "kaynak açan kod, o kaynağı KAPATMA sorumluluğunu ELLE takip etmemeli — dil bunu senin için garanti etmeli."',
        en: 'The lesson — Java\'s `try-with-resources` gives the EXACT same guarantee: `try (var f = new FileReader(...))`. The philosophy behind both is identical: "code that opens a resource shouldn\'t have to MANUALLY track closing it — the language should guarantee that for you."',
      },
      positions: {
        closed: { x: 35, y: 50, scale: 1.1 },
        with: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 14. Exceptions & RegEx — yanlış except tipi hatayı YAKALAMAZ
const pyExceptTypeMatchFilm = {
  type: 'video-scene',
  id: 'py-except-type-match-film',
  title: {
    tr: '🎬 except TypeError Yazdın ama Hata ValueError — Neden Yakalanmıyor?',
    en: '🎬 You Wrote except TypeError but the Error Is ValueError — Why No Catch?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'call', emoji: '🔢', label: { tr: 'int("abc")', en: 'int("abc")' }, color: '#0ea5e9' },
    { id: 'raised', emoji: '💥', label: { tr: 'ValueError Fırlatılır', en: 'ValueError Is Raised' }, color: '#ef4444' },
    { id: 'wrongcatch', emoji: '🥅', label: { tr: 'except TypeError: (yanlış kask)', en: 'except TypeError: (wrong helmet)' }, color: '#f59e0b' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Yakalanmadı — Program Çöker', en: 'Not Caught — Program Crashes' }, color: '#ef4444' },
    { id: 'rightcatch', emoji: '🛡️', label: { tr: 'except ValueError: (doğru kask)', en: 'except ValueError: (right helmet)' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: '`except` bir bisiklet kaskı gibi — ama YANLIŞ kaskı takarsan düşme yine seni yaralar. Bu filmde `int("abc")`nin gerçekte HANGİ hatayı fırlattığını ve yanlış except\'in neden hiç DEVREYE GİRMEDİĞİNİ izleyeceğiz.',
        en: 'An `except` is like a bike helmet — but wear the WRONG one and the fall still hurts. This film watches which error `int("abc")` actually raises, and why the wrong except never ACTIVATES.',
      },
      positions: { call: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — `age = int(user_input)` çalışır, `user_input` "abc" gibi rakam OLMAYAN bir metin taşıyor. Python bunu sayıya çeviremeyeceğini anlar ve bir istisna (exception) HAZIRLAR.',
        en: 'Step 1 — `age = int(user_input)` runs, and `user_input` holds text like "abc" that is NOT a digit. Python realizes it cannot convert this to a number and PREPARES an exception.',
      },
      code: { tr: `age = int(user_input)  # user_input = "abc"`, en: `age = int(user_input)  # user_input = "abc"` },
      positions: { call: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — fırlatılan hata TAM OLARAK `ValueError`dır — "tip DOĞRU (string verildi) ama İÇERİK yanlış (sayısal değil)" anlamına gelir. `TypeError` ise TAMAMEN FARKLI bir durumu ifade eder: yanlış TİPTE bir argüman verilmesi (örn. int(None)).',
        en: 'Step 2 — the exact error raised is `ValueError` — meaning "the TYPE is correct (a string was given) but the CONTENT is wrong (not numeric)." `TypeError` describes a COMPLETELY DIFFERENT situation: an argument of the wrong TYPE entirely (like int(None)).',
      },
      positions: {
        call: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        raised: { x: 52, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'call', to: 'raised', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 (yanlış kask) — kod `except TypeError:` yazmış — ama fırlatılan hata `ValueError`. Python bu iki tipi EŞLEŞTİRMEZ, bu except bloğu HİÇ devreye girmez, sanki hiç yazılmamış gibi ATLANIR.',
        en: 'Step 3 (the wrong helmet) — the code wrote `except TypeError:` — but the raised error is `ValueError`. Python does NOT match these two types, this except block NEVER activates, it gets SKIPPED as if it had never been written.',
      },
      code: { tr: `try:\n    age = int(user_input)\nexcept TypeError:   # eşleşmiyor!\n    print("Yanlış tip")`, en: `try:\n    age = int(user_input)\nexcept TypeError:   # no match!\n    print("Wrong type")` },
      positions: {
        raised: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        wrongcatch: { x: 52, y: 55, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'raised', to: 'wrongcatch', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 4 — eşleşme YOK, hata try-except bloğunu tamamen ATLAR ve programın TAMAMINI çökertir: `ValueError: invalid literal for int() with base 10: \'abc\'`. Saatlerce "except bloğum neden çalışmıyor?" diye debug edilir — kök neden basit bir TİP EŞLEŞTİRME hatasıdır.',
        en: 'Step 4 — there is NO match, the error skips right past the try-except block and crashes the ENTIRE program: `ValueError: invalid literal for int() with base 10: \'abc\'`. Hours get spent debugging "why isn\'t my except block firing?" — the root cause is a simple TYPE MISMATCH.',
      },
      positions: {
        wrongcatch: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'wrongcatch', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Final (doğru kask) — `except ValueError:` yazınca hata TİPİ birebir eşleşir, blok devreye girer, program NAZİKÇE "Geçersiz sayı" der ve devam eder. Java\'daki `catch (SpecificException e)` disiplini BİREBİR aynıdır — genel bir `except:`/`catch(Exception e)` alışkanlığı ise gerçek hatayı GİZLER, bu QA\'de görünür bir hatadan çok daha tehlikelidir.',
        en: 'Final (the right helmet) — write `except ValueError:` and the error TYPE matches exactly, the block activates, the program GRACEFULLY says "Invalid number" and continues. Java\'s `catch (SpecificException e)` discipline is EXACTLY the same — a lazy bare `except:`/`catch(Exception e)` habit HIDES the real error, and in QA that is far more dangerous than a visible one.',
      },
      code: { tr: `except ValueError:\n    print("Geçersiz sayı")  # şimdi yakalanıyor`, en: `except ValueError:\n    print("Invalid number")  # now caught` },
      positions: {
        ghost: { x: 20, y: 40, opacity: 0.4, scale: 0.8 },
        rightcatch: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'ghost', to: 'rightcatch', color: '#22c55e' }],
    },
  ],
}

// 15. Advanced Concepts — @retry decorator: fonksiyonu değiştirmeden davranış SARMAK
const pyDecoratorRetryFilm = {
  type: 'video-scene',
  id: 'py-decorator-retry-film',
  title: {
    tr: '🎬 @retry(times=3): Decorator Flaky Bir Testi Nasıl Sarmalar?',
    en: '🎬 @retry(times=3): How a Decorator Wraps a Flaky Test',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'original', emoji: '🧪', label: { tr: 'unstable_check() (orijinal)', en: 'unstable_check() (original)' }, color: '#0ea5e9' },
    { id: 'decorator', emoji: '🎀', label: { tr: '@retry(times=3)', en: '@retry(times=3)' }, color: '#8b5cf6' },
    { id: 'wrapper', emoji: '📦', label: { tr: 'wrapper() (sarmalanmış)', en: 'wrapper() (wrapped)' }, color: '#f59e0b' },
    { id: 'fail1', emoji: '❌', label: { tr: 'Deneme 1: ConnectionError', en: 'Attempt 1: ConnectionError' }, color: '#ef4444' },
    { id: 'success', emoji: '✅', label: { tr: 'Deneme 2: Başarılı', en: 'Attempt 2: Succeeds' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir decorator, fonksiyonun KENDİSİNE hiç dokunmadan etrafına ek davranış sarar — hediye paketleyici gibi. `@retry(times=3)` yazınca, flaky bir test fonksiyonu arka planda GERÇEKTE neye dönüşür? Bu filmde o sarmalamayı izleyeceğiz.',
        en: 'A decorator wraps extra behavior AROUND a function without ever touching the function ITSELF — like a gift wrapper. When you write `@retry(times=3)`, what does a flaky test function ACTUALLY become behind the scenes? This film watches that wrapping.',
      },
      positions: { original: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — orijinal fonksiyon `unstable_check()` basittir: bağlantıyı dener, %50 ihtimalle `ConnectionError` fırlatır. Bu fonksiyonun kendisi retry mantığından TAMAMEN habersizdir.',
        en: 'Step 1 — the original function `unstable_check()` is simple: it attempts a connection, and 50% of the time raises `ConnectionError`. This function itself is COMPLETELY unaware of any retry logic.',
      },
      code: { tr: `def unstable_check():\n    if random.random() < 0.5:\n        raise ConnectionError("Kararsız ağ")\n    return "OK"`, en: `def unstable_check():\n    if random.random() < 0.5:\n        raise ConnectionError("Flaky network")\n    return "OK"` },
      positions: { original: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — `@retry(times=3)` satırı fonksiyonun ÜSTÜNE eklenince, Python arka planda `unstable_check = retry(times=3)(unstable_check)` çalıştırır: orijinal fonksiyon artık `wrapper` adlı YENİ bir fonksiyonun İÇİNE saklanmıştır.',
        en: 'Step 2 — adding `@retry(times=3)` above the function makes Python run `unstable_check = retry(times=3)(unstable_check)` behind the scenes: the original function is now hidden INSIDE a NEW function called `wrapper`.',
      },
      code: { tr: `@retry(times=3, delay=0.1)\ndef unstable_check():\n    ...`, en: `@retry(times=3, delay=0.1)\ndef unstable_check():\n    ...` },
      positions: {
        original: { x: 18, y: 40, opacity: 0.5, scale: 0.85 },
        decorator: { x: 46, y: 55, scale: 1.15, pulse: true },
        wrapper: { x: 74, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'original', to: 'decorator' }, { from: 'decorator', to: 'wrapper', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 — test kodu `unstable_check()` çağırdığında GERÇEKTE `wrapper()` çalışır: wrapper, orijinal fonksiyonu bir `try` bloğu içine alır, 1. denemede `ConnectionError` yakalanır ve SESSİZCE bir sonraki denemeye geçilir.',
        en: 'Step 3 — when test code calls `unstable_check()`, `wrapper()` ACTUALLY runs: wrapper wraps the original function in a `try` block, catches `ConnectionError` on attempt 1, and SILENTLY moves to the next attempt.',
      },
      positions: {
        wrapper: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        fail1: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'wrapper', to: 'fail1', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 — 2. denemede orijinal fonksiyon "OK" döner: wrapper bu sonucu ALIR ve çağıran koda geri VERİR. Test kodu hiçbir zaman ilk başarısız denemeyi GÖRMEZ — sadece nihai sonucu görür, retry mantığı tamamen decorator\'ın içinde GİZLİDİR.',
        en: 'Step 4 — on attempt 2, the original function returns "OK": wrapper CAPTURES this result and RETURNS it to the caller. Test code never SEES the first failed attempt at all — it only sees the final result, the retry logic stays entirely HIDDEN inside the decorator.',
      },
      positions: {
        fail1: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        success: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'fail1', to: 'success', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — bu sarmalamayı elle 50 test fonksiyonuna kopyala-yapıştır yapmak yerine, tek satır `@retry(times=3)` ile HEPSİNE uygularsın — kod tekrarı sıfıra iner. Java\'da en yakın akraba annotation\'lardır (`@Test`, `@BeforeEach`): onlar da fonksiyonun KENDİSİNİ değiştirmez, framework\'e "bunu nasıl çalıştıracağını" söyler.',
        en: 'The lesson — instead of manually copy-pasting this wrapping into 50 test functions, you apply it to ALL of them with one line, `@retry(times=3)` — duplication drops to zero. Java\'s closest relative is annotations (`@Test`, `@BeforeEach`): they too don\'t change the function ITSELF, they tell the framework how to run it.',
      },
      positions: {
        success: { x: 35, y: 50, scale: 1.1 },
        decorator: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 16. Real World (pytest) — fixture injection zinciri: session vs function scope
const pyPytestFixtureChainFilm = {
  type: 'video-scene',
  id: 'py-pytest-fixture-chain-film',
  title: {
    tr: '🎬 pytest Fixture Zinciri: Test Fonksiyonu Verisini Nereden Alır?',
    en: '🎬 The pytest Fixture Chain: Where Does a Test Get Its Data From?',
  },
  xpReward: 14,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'test', emoji: '🧪', label: { tr: 'test_place_order(sample_order)', en: 'test_place_order(sample_order)' }, color: '#0ea5e9' },
    { id: 'pytest', emoji: '🔎', label: { tr: 'pytest Fixture Çözücü', en: 'pytest Fixture Resolver' }, color: '#f59e0b' },
    { id: 'sampleorder', emoji: '📦', label: { tr: '@pytest.fixture sample_order(db)', en: '@pytest.fixture sample_order(db)' }, color: '#8b5cf6' },
    { id: 'db', emoji: '💾', label: { tr: "@pytest.fixture(scope='session') db", en: "@pytest.fixture(scope='session') db" }, color: '#6366f1' },
    { id: 'runtest', emoji: '✅', label: { tr: 'Test Hazır Veriyle Çalışır', en: 'Test Runs With Ready Data' }, color: '#22c55e' },
    { id: 'reused', emoji: '♻️', label: { tr: 'db 2. Testte TEKRAR KULLANILIR', en: 'db REUSED for 2nd Test' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: '`def test_place_order(sample_order):` yazdığında, bu `sample_order` parametresi NEREDEN geliyor? Sen hiçbir yerde `test_place_order(get_sample_order())` çağırmadın — pytest bunu SENİN YERİNE nasıl buluyor? Bu filmde fixture zincirini izleyeceğiz.',
        en: 'When you write `def test_place_order(sample_order):`, where does that `sample_order` parameter actually COME from? You never called `test_place_order(get_sample_order())` anywhere — how does pytest find it FOR you? This film watches the fixture chain.',
      },
      positions: { test: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — pytest, `test_place_order` fonksiyonunu ÇALIŞTIRMADAN ÖNCE, parametre listesine bakar: "sample_order" adında bir isim görür ve conftest.py\'de bu isimde bir `@pytest.fixture` ARAR.',
        en: 'Step 1 — BEFORE running `test_place_order`, pytest looks at its parameter list: it sees a name called "sample_order" and SEARCHES conftest.py for a `@pytest.fixture` with that exact name.',
      },
      code: { tr: `def test_place_order(sample_order):\n    assert sample_order["status"] == "pending"`, en: `def test_place_order(sample_order):\n    assert sample_order["status"] == "pending"` },
      positions: {
        test: { x: 20, y: 50, scale: 1.1 },
        pytest: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'test', to: 'pytest', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — `sample_order` fixture\'ı bulunur, ama onun KENDİSİ de bir parametre alıyor: `def sample_order(db):`. pytest burada DURMAZ, zinciri takip eder: şimdi "db" adında bir fixture ARANIR.',
        en: 'Step 2 — the `sample_order` fixture is found, but it ITSELF takes a parameter: `def sample_order(db):`. pytest does NOT stop here, it follows the chain: now it SEARCHES for a fixture named "db".',
      },
      code: { tr: `@pytest.fixture\ndef sample_order(db):\n    cursor = db.execute("INSERT INTO orders ...")\n    ...`, en: `@pytest.fixture\ndef sample_order(db):\n    cursor = db.execute("INSERT INTO orders ...")\n    ...` },
      positions: {
        pytest: { x: 20, y: 40, opacity: 0.6, scale: 0.9 },
        sampleorder: { x: 50, y: 55, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'pytest', to: 'sampleorder', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 — `db` fixture\'ı `scope="session"` ile tanımlıdır: "bu SQLite bağlantısını TÜM test dosyası boyunca SADECE BİR KEZ oluştur" demektir. pytest onu ilk ihtiyaç anında kurar ve BELLEKTE tutar.',
        en: 'Step 3 — the `db` fixture is defined with `scope="session"`: meaning "create this SQLite connection ONLY ONCE for the WHOLE test file." pytest builds it the first time it\'s needed and KEEPS it in memory.',
      },
      code: { tr: `@pytest.fixture(scope="session")\ndef db():\n    conn = sqlite3.connect(":memory:")\n    ...\n    return conn`, en: `@pytest.fixture(scope="session")\ndef db():\n    conn = sqlite3.connect(":memory:")\n    ...\n    return conn` },
      positions: {
        sampleorder: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        db: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'sampleorder', to: 'db', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 4 — zincir yukarı doğru ÇÖZÜLÜR: db hazır → sample_order db\'yi kullanıp bir sipariş EKLER → test_place_order artık HAZIR veriyle enjekte edilmiş şekilde ÇALIŞIR. Sen hiçbir yerde bu bağlantıyı elle KURMADIN.',
        en: 'Step 4 — the chain RESOLVES bottom-up: db is ready → sample_order uses it to INSERT an order → test_place_order now RUNS injected with ready data. You never wired up this connection by hand, anywhere.',
      },
      positions: {
        db: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        sampleorder: { x: 45, y: 55, opacity: 0.6, scale: 0.9 },
        runtest: { x: 74, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'db', to: 'sampleorder' }, { from: 'sampleorder', to: 'runtest', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Final — dosyada ikinci bir test (`test_cancel_order`) ÇALIŞTIĞINDA, `db` fixture\'ı YENİDEN OLUŞTURULMAZ (session scope — zaten var), ama `sample_order` fixture\'ı (varsayılan scope="function") HER test için TAZE bir sipariş ekler. Java\'daki JUnit `@BeforeAll` (session) ile `@BeforeEach` (function) ayrımının BİREBİR karşılığıdır.',
        en: 'Final — when a second test (`test_cancel_order`) RUNS, the `db` fixture is NOT recreated (session scope — it already exists), but the `sample_order` fixture (default scope="function") inserts a FRESH order for EACH test. This is the EXACT equivalent of JUnit\'s `@BeforeAll` (session) vs `@BeforeEach` (function) distinction in Java.',
      },
      positions: {
        db: { x: 24, y: 50, scale: 1.05 },
        reused: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'db', to: 'reused', color: '#22c55e' }],
    },
  ],
}

// 17. Ecosystem — bir testin arkasında birden fazla kütüphane nasıl işbirliği yapar
const pyEcosystemCollabFilm = {
  type: 'video-scene',
  id: 'py-ecosystem-collab-film',
  title: {
    tr: '🎬 Bir Testin Arkasında: pytest + Faker + requests Birlikte Çalışırken',
    en: '🎬 Behind One Test: pytest + Faker + requests Working Together',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'pytest', emoji: '🧪', label: { tr: 'pytest (Test Çalıştırıcı)', en: 'pytest (Test Runner)' }, color: '#0ea5e9' },
    { id: 'faker', emoji: '🎭', label: { tr: 'Faker (Sahte Veri)', en: 'Faker (Fake Data)' }, color: '#f59e0b' },
    { id: 'requests', emoji: '🌐', label: { tr: 'requests (HTTP İstemci)', en: 'requests (HTTP Client)' }, color: '#8b5cf6' },
    { id: 'api', emoji: '🖥️', label: { tr: 'API Sunucusu', en: 'API Server' }, color: '#6366f1' },
    { id: 'assertion', emoji: '✅', label: { tr: 'assert response.status == 201', en: 'assert response.status == 201' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Tek bir "kullanıcı oluştur" testi yazarken aslında TEK BİR kütüphane değil, BİRDEN FAZLA kütüphane sırayla iş yapar — hiçbirini sıfırdan yazmazsın. Bu filmde bir testin arkasındaki gerçek ZİNCİRİ izleyeceğiz.',
        en: 'Writing a single "create user" test actually means MULTIPLE libraries doing work in sequence, not just one — you never write any of them from scratch. This film watches the real CHAIN behind one test.',
      },
      positions: { pytest: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — pytest, `test_create_user()` fonksiyonunu KEŞFEDER (dosya adı `test_` ile başladığı için) ve çalıştırmaya başlar. Henüz hiçbir veri ya da ağ isteği YOK.',
        en: 'Step 1 — pytest DISCOVERS the `test_create_user()` function (because the filename starts with `test_`) and begins running it. No data or network request exists YET.',
      },
      code: { tr: `def test_create_user():\n    ...`, en: `def test_create_user():\n    ...` },
      positions: { pytest: { x: 22, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — test içinde `Faker()` çağrılır: `fake.email()`, `fake.name()` GERÇEKÇİ ama SAHTE veri üretir — "aynı email\'i elle 50 kere yazmak" yerine, her çalıştırmada FARKLI ama geçerli formatta veri gelir.',
        en: 'Step 2 — inside the test, `Faker()` is called: `fake.email()`, `fake.name()` generate REALISTIC but FAKE data — instead of "typing the same email 50 times by hand," you get DIFFERENT but validly-formatted data every run.',
      },
      code: { tr: `from faker import Faker\nfake = Faker()\nemail = fake.email()   # örn: "asya.demir42@example.com"`, en: `from faker import Faker\nfake = Faker()\nemail = fake.email()   # e.g. "asya.demir42@example.com"` },
      positions: {
        pytest: { x: 20, y: 40, opacity: 0.6, scale: 0.9 },
        faker: { x: 52, y: 55, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'pytest', to: 'faker', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — üretilen sahte veri `requests.post()` çağrısına GEÇİRİLİR: `requests`, bu Python dict\'ini gerçek bir HTTP isteğine (headers, JSON body) ÇEVİRİR ve API sunucusuna GÖNDERİR. Selenium/Playwright\'ın tarayıcıyla yaptığını, requests network katmanında yapar.',
        en: 'Step 3 — the generated fake data is PASSED into a `requests.post()` call: `requests` TRANSLATES this Python dict into a real HTTP request (headers, JSON body) and SENDS it to the API server. What Selenium/Playwright do for a browser, requests does at the network layer.',
      },
      code: { tr: `response = requests.post(f"{BASE_URL}/users", json={"email": email, "name": fake.name()})`, en: `response = requests.post(f"{BASE_URL}/users", json={"email": email, "name": fake.name()})` },
      positions: {
        faker: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        requests: { x: 50, y: 55, scale: 1.15 },
        api: { x: 78, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'faker', to: 'requests', color: '#8b5cf6' }, { from: 'requests', to: 'api', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 4 — API "201 Created" ile yanıt verir, `requests` bu yanıtı Python nesnesine ÇEVİRİR, ve son olarak pytest\'in `assert` mekanizması "beklenen 201 miydi, GERÇEKTEN 201 mi geldi?" sorusunu KARŞILAŞTIRIR — üç ayrı kütüphane, tek bir sonuç için birleşti.',
        en: 'Step 4 — the API responds with "201 Created", `requests` CONVERTS that response back into a Python object, and finally pytest\'s `assert` mechanism COMPARES "was 201 expected, did 201 ACTUALLY arrive?" — three separate libraries came together for one result.',
      },
      code: { tr: `assert response.status_code == 201, f"Beklenen 201, gelen {response.status_code}"`, en: `assert response.status_code == 201, f"Expected 201, got {response.status_code}"` },
      positions: {
        api: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        assertion: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'api', to: 'assertion', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Python\'un test otomasyonundaki GERÇEK gücü tek bir dilde değil, bu kütüphanelerin BİRBİRİYLE sürtüşmeden çalışabilmesindedir: pip ile hepsini saniyeler içinde kurarsın, hiçbiri diğerinin "kendi diliyle" konuşmasını beklemez. Java\'da benzer bir zincir Maven bağımlılıkları + JUnit + RestAssured ile kurulur — felsefe aynı, sözdizimi farklı.',
        en: 'The lesson — Python\'s REAL strength in test automation is not the language alone, it\'s how these libraries work TOGETHER without friction: pip installs all of them in seconds, none of them needs the others to "speak its own language." Java builds a similar chain with Maven dependencies + JUnit + RestAssured — same philosophy, different syntax.',
      },
      positions: {
        assertion: { x: 35, y: 50, scale: 1.1 },
        pytest: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 18. Troubleshooting — bir traceback'i doğru okuma sırası (aşağıdan yukarı)
const pyTracebackReadingFilm = {
  type: 'video-scene',
  id: 'py-traceback-reading-film',
  title: {
    tr: '🎬 Bir Traceback Nasıl Okunur? Yukarıdan Değil, AŞAĞIDAN Başla',
    en: '🎬 How to Read a Traceback? Start from the BOTTOM, Not the Top',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'panic', emoji: '😱', label: { tr: 'Kırmızı Duvar Dolusu Metin', en: 'A Wall of Red Text' }, color: '#ef4444' },
    { id: 'top', emoji: '⬆️', label: { tr: 'En Üst: İlk Çağrı', en: 'Top: First Call' }, color: '#8b5cf6' },
    { id: 'middle', emoji: '↕️', label: { tr: 'Orta: Çağrı Zinciri', en: 'Middle: Call Chain' }, color: '#f59e0b' },
    { id: 'bottom', emoji: '⬇️', label: { tr: 'En Alt: Gerçek Hata + Satır', en: 'Bottom: Actual Error + Line' }, color: '#22c55e' },
    { id: 'fix', emoji: '🎯', label: { tr: 'Kesin Konum Bulundu', en: 'Exact Location Found' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir traceback ilk bakışta korkutucu bir kırmızı metin duvarı gibi görünür. Ama içinde bir SIRA vardır ve bu sıra Java\'daki stack trace ile AYNI mantıkla işler. Bu filmde onu doğru sırayla okumayı izleyeceğiz.',
        en: 'A traceback looks like a scary wall of red text at first glance. But there IS an order to it, and that order works on the SAME logic as a Java stack trace. This film watches how to read it in the right order.',
      },
      positions: { panic: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — traceback\'in EN ÜSTÜ "Traceback (most recent call last):" satırıyla başlar ve çağrı zincirinin İLK adımını gösterir — genelde test fonksiyonunun kendisi. Buradan başlamak seni YANLIŞ yola sokar çünkü bu satır SORUNUN kendisi değil, sadece BAŞLANGIÇ noktasıdır.',
        en: 'Step 1 — the traceback\'s VERY TOP starts with "Traceback (most recent call last):" and shows the FIRST step of the call chain — usually the test function itself. Starting here sends you down the WRONG path, because this line is not the PROBLEM, just the STARTING point.',
      },
      code: { tr: `Traceback (most recent call last):\n  File "test_login.py", line 12, in test_login`, en: `Traceback (most recent call last):\n  File "test_login.py", line 12, in test_login` },
      positions: { top: { x: 50, y: 25, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — ORTA satırlar çağrı zincirini gösterir: `test_login` → `login_page.submit()` → `wait_for_element()` gibi, fonksiyonun İÇİNDEN İÇİNE giden yolu izler. Bu, "hata NEREDEN buraya geldi" sorusunun CEVABIDIR ama henüz "asıl hata NE" sorusunun değil.',
        en: 'Step 2 — the MIDDLE lines show the call chain: `test_login` → `login_page.submit()` → `wait_for_element()`, tracing the path deeper and deeper INTO the code. This ANSWERS "where did the error come FROM" but not yet "what IS the actual error."',
      },
      code: { tr: `  File "login_page.py", line 34, in submit\n    wait_for_element(self.driver, LOGIN_BUTTON)`, en: `  File "login_page.py", line 34, in submit\n    wait_for_element(self.driver, LOGIN_BUTTON)` },
      positions: {
        top: { x: 20, y: 20, opacity: 0.5, scale: 0.85 },
        middle: { x: 50, y: 45, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'top', to: 'middle', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — traceback\'in EN ALTI, GERÇEK hatayı, tam satır numarasını ve exception tipini gösterir: `TimeoutException: element not found within 10s`. QA mühendisleri için "buradan başla" kuralı TAM OLARAK bu satırdır — kök nedeni burada BULURSUN.',
        en: 'Step 3 — the VERY BOTTOM of the traceback shows the ACTUAL error, the exact line number, and the exception type: `TimeoutException: element not found within 10s`. The "start here" rule for QA engineers is EXACTLY this line — you FIND the root cause here.',
      },
      code: { tr: `selenium.common.exceptions.TimeoutException: element not found within 10s`, en: `selenium.common.exceptions.TimeoutException: element not found within 10s` },
      positions: {
        middle: { x: 20, y: 35, opacity: 0.5, scale: 0.85 },
        bottom: { x: 55, y: 70, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'middle', to: 'bottom', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — doğru okuma sırası: EN ALTTAN başla (hata tipi + mesaj), sonra bir üste bak (hangi satırda fırlatıldı), gerekirse yukarı doğru devam et (nasıl BURAYA gelindi). Panikleyip EN ÜSTTEN okumaya başlamak, sana en az yararlı bilgiyi İLK verir.',
        en: 'Step 4 — the correct reading order: start from the BOTTOM (error type + message), then look one line up (which line raised it), continue upward if needed (how you GOT here). Panicking and reading from the TOP FIRST gives you the least useful information FIRST.',
      },
      positions: {
        bottom: { x: 25, y: 55, scale: 1.1 },
        fix: { x: 60, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'bottom', to: 'fix', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Java\'daki stack trace AYNI mantıkla çalışır: `Caused by:` satırı genelde en ALTTA, gerçek kök nedeni gösterir. Fark sadece format — QA mühendisinin disiplini dilden BAĞIMSIZDIR: önce ALTA bak, sonra yukarı çık.',
        en: 'The lesson — a Java stack trace works on the SAME logic: the `Caused by:` line usually sits at the BOTTOM, showing the real root cause. Only the format differs — a QA engineer\'s discipline is language-INDEPENDENT: look at the BOTTOM first, then work your way up.',
      },
      positions: {
        fix: { x: 35, y: 50, scale: 1.1 },
        panic: { x: 62, y: 50, scale: 1.0, opacity: 0.5 },
      },
    },
  ],
}

// 19. Java → Python — Java constructor'ı ile Python __init__ yan yana
const pyJavaConstructorInitFilm = {
  type: 'video-scene',
  id: 'py-java-constructor-init-film',
  title: {
    tr: '🎬 new LoginTest("chrome") vs LoginTest("chrome"): "new" Nereye Kayboldu?',
    en: '🎬 new LoginTest("chrome") vs LoginTest("chrome"): Where Did "new" Go?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'javasrc', emoji: '☕', label: { tr: 'Java: new LoginTest("chrome")', en: 'Java: new LoginTest("chrome")' }, color: '#f59e0b' },
    { id: 'javaconstr', emoji: '🏗️', label: { tr: 'Java Constructor (this.browser=...)', en: 'Java Constructor (this.browser=...)' }, color: '#f59e0b' },
    { id: 'pysrc', emoji: '🐍', label: { tr: 'Python: LoginTest("chrome")', en: 'Python: LoginTest("chrome")' }, color: '#0ea5e9' },
    { id: 'pyinit', emoji: '⚙️', label: { tr: '__init__(self, browser): self.browser=...', en: '__init__(self, browser): self.browser=...' }, color: '#0ea5e9' },
    { id: 'sameresult', emoji: '✅', label: { tr: 'Aynı Sonuç: Kendine Özgü Nesne', en: 'Same Result: An Object With Its Own Data' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Core Java biliyorsun ve `new LoginTest("chrome")` yazmaya alışkınsın. Python\'da `LoginTest("chrome")` yazılıyor ve "new" kelimesi hiç GÖZÜKMÜYOR — nereye kayboldu? Bu filmde iki dilin AYNI işi nasıl yaptığını yan yana izleyeceğiz.',
        en: 'You know Core Java and are used to writing `new LoginTest("chrome")`. In Python you write `LoginTest("chrome")` and the word "new" never SHOWS UP — where did it go? This film watches the two languages do the SAME job side by side.',
      },
      positions: { javasrc: { x: 30, y: 40, scale: 1.05 }, pysrc: { x: 70, y: 60, scale: 1.05 } },
    },
    {
      caption: {
        tr: 'Adım 1 (Java) — `new LoginTest("chrome")` yazdığında, JVM önce bellekte BOŞ bir nesne AYIRIR, sonra bu nesneyi `this` olarak constructor\'a geçirir: `public LoginTest(String browser) { this.browser = browser; }`.',
        en: 'Step 1 (Java) — writing `new LoginTest("chrome")` makes the JVM first ALLOCATE an empty object in memory, then pass that object as `this` into the constructor: `public LoginTest(String browser) { this.browser = browser; }`.',
      },
      code: { tr: `public LoginTest(String browser) {\n    this.browser = browser;\n}`, en: `public LoginTest(String browser) {\n    this.browser = browser;\n}` },
      positions: {
        javasrc: { x: 20, y: 30, scale: 1.1 },
        javaconstr: { x: 55, y: 30, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'javasrc', to: 'javaconstr', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 (Python) — `LoginTest("chrome")` yazdığında GERÇEKTE aynı iki adım olur: Python önce boş bir nesne oluşturur, sonra bunu `self` olarak `__init__`e geçirir. Fark SADECE "new" kelimesinin yazılmaması — Python bunu SENİN İÇİN otomatik yapar.',
        en: 'Step 2 (Python) — writing `LoginTest("chrome")` ACTUALLY does the same two steps: Python first creates an empty object, then passes it as `self` into `__init__`. The ONLY difference is not typing "new" — Python does it automatically FOR you.',
      },
      code: { tr: `def __init__(self, browser):\n    self.browser = browser`, en: `def __init__(self, browser):\n    self.browser = browser` },
      positions: {
        pysrc: { x: 20, y: 70, scale: 1.1 },
        pyinit: { x: 55, y: 70, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'pysrc', to: 'pyinit', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 3 — yan yana koy: Java\'da `this` her yerde ÖRTÜKTÜR (metot içinde otomatik erişilebilir), Python\'da ise `self` HER instance metoduna AÇIKÇA ilk parametre olarak yazılmalıdır. Bu, "hangisi daha az yazım gerektirir" değil, "hangisi daha AÇIK/explicit" felsefesidir — Python\'ın "explicit is better than implicit" ilkesi tam burada görünür.',
        en: 'Step 3 — put them side by side: in Java, `this` is IMPLICIT everywhere (automatically accessible inside a method); in Python, `self` must be EXPLICITLY written as the first parameter of EVERY instance method. This isn\'t about "which requires less typing," it\'s a philosophy of "which is more EXPLICIT" — Python\'s "explicit is better than implicit" principle shows up exactly here.',
      },
      positions: {
        javaconstr: { x: 30, y: 30, scale: 1.05 },
        pyinit: { x: 30, y: 70, scale: 1.05 },
        sameresult: { x: 70, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'javaconstr', to: 'sameresult', color: '#f59e0b' }, { from: 'pyinit', to: 'sameresult', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 4 — sonuç İKİ dilde de AYNI: kendine özgü `browser` verisini taşıyan bir nesne oluştu. `t1 = LoginTest("chrome")` ve Java\'daki `LoginTest t1 = new LoginTest("chrome");` TAM OLARAK aynı kavramsal işi yapar — sözdizimi farklı, mekanizma AYNI.',
        en: 'Step 4 — the result is IDENTICAL in both languages: an object carrying its own `browser` data was created. `t1 = LoginTest("chrome")` and Java\'s `LoginTest t1 = new LoginTest("chrome");` perform the EXACT same conceptual job — different syntax, the SAME mechanism.',
      },
      positions: {
        sameresult: { x: 50, y: 50, scale: 1.25, pulse: true },
      },
    },
    {
      caption: {
        tr: 'Ders — bu benzerliği bildiğin an, Python OOP\'u sıfırdan öğrenmiyorsun, sadece Java\'da zaten BİLDİĞİN bir mekanizmayı YENİ bir sözdizimine ÇEVİRİYORSUN: constructor→__init__, this→self, new yok→otomatik. QA otomasyon framework\'ü yazarken bu zihinsel köprü seni çok hızlandırır.',
        en: 'The lesson — once you know this parallel, you\'re not learning Python OOP from scratch, you\'re TRANSLATING a mechanism you already KNOW from Java into a NEW syntax: constructor→__init__, this→self, no new→automatic. When writing a QA automation framework, this mental bridge speeds you up enormously.',
      },
      positions: {
        javaconstr: { x: 30, y: 45, scale: 1.0 },
        pyinit: { x: 70, y: 55, scale: 1.0 },
      },
      beams: [{ from: 'javaconstr', to: 'pyinit', color: '#22c55e' }],
    },
  ],
}

// 20. Practice Exercises — parse_results egzersizini adım adım çözmek
const pyParseResultsExerciseFilm = {
  type: 'video-scene',
  id: 'py-parse-results-exercise-film',
  title: {
    tr: '🎬 Alıştırma Çözümü: parse_results() Fonksiyonu Adım Adım',
    en: '🎬 Solving an Exercise: parse_results() Step by Step',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'input', emoji: '📥', label: { tr: 'results listesi (dict\'ler)', en: 'results list (dicts)' }, color: '#0ea5e9' },
    { id: 'init', emoji: '🧮', label: { tr: 'counts = {} (başlangıç)', en: 'counts = {} (start)' }, color: '#f59e0b' },
    { id: 'loop', emoji: '🔁', label: { tr: 'for r in results:', en: 'for r in results:' }, color: '#8b5cf6' },
    { id: 'getdefault', emoji: '🛡️', label: { tr: '.get(status, 0) + 1', en: '.get(status, 0) + 1' }, color: '#6366f1' },
    { id: 'output', emoji: '✅', label: { tr: '{"PASS":2,"FAIL":1,"total":3}', en: '{"PASS":2,"FAIL":1,"total":3}' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Alıştırma: her biri "status" anahtarı taşıyan dict\'lerden oluşan bir listeyi al, kaç PASS/FAIL/SKIP olduğunu SAY. Kağıt üzerinde kolay görünür ama bir sayaç dict\'ini NASIL güvenle büyütürsün? Bu filmde çözümü adım adım izleyeceğiz.',
        en: 'The exercise: take a list of dicts each carrying a "status" key, COUNT how many are PASS/FAIL/SKIP. Sounds easy on paper, but how do you safely grow a counter dict? This film watches the solution step by step.',
      },
      positions: { input: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — girdi: `[{"status":"PASS"}, {"status":"FAIL"}, {"status":"PASS"}]` gibi bir liste. İlk soru şu: sayaçları TUTACAK boş bir dict\'i döngüden ÖNCE mi, İÇİNDE mi oluşturmalısın?',
        en: 'Step 1 — the input: a list like `[{"status":"PASS"}, {"status":"FAIL"}, {"status":"PASS"}]`. The first question: should the empty dict that HOLDS the counters be created BEFORE the loop, or INSIDE it?',
      },
      code: { tr: `def parse_results(results):\n    counts = {}   # döngüden ÖNCE — bir kere oluşturulur`, en: `def parse_results(results):\n    counts = {}   # BEFORE the loop — created once` },
      positions: {
        input: { x: 20, y: 50, scale: 1.1 },
        init: { x: 55, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'input', to: 'init', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — `counts` döngüden ÖNCE oluşturulmalı: içinde oluşturulsaydı, her turda SIFIRLANIRDI ve önceki turların sayımı KAYBOLURDU. `for r in results:` ile her dict\'i sırayla ele alırız.',
        en: 'Step 2 — `counts` must be created BEFORE the loop: if created inside it, it would RESET every turn and previous turns\' counts would be LOST. `for r in results:` walks through each dict in order.',
      },
      code: { tr: `for r in results:\n    status = r["status"]`, en: `for r in results:\n    status = r["status"]` },
      positions: {
        init: { x: 22, y: 40, opacity: 0.6, scale: 0.9 },
        loop: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'init', to: 'loop', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 (tuzak ve çözüm) — `counts[status] += 1` yazarsan ve o status İLK KEZ geliyorsa, Python `KeyError` fırlatır çünkü henüz o anahtar YOK. Çözüm: `counts[status] = counts.get(status, 0) + 1` — `.get()` anahtar yoksa 0 VARSAYAR, hiçbir zaman patlamaz.',
        en: 'Step 3 (the trap and the fix) — write `counts[status] += 1` and if that status arrives for the FIRST time, Python raises `KeyError` because the key doesn\'t exist YET. The fix: `counts[status] = counts.get(status, 0) + 1` — `.get()` ASSUMES 0 if the key is missing, it never blows up.',
      },
      code: { tr: `counts[status] = counts.get(status, 0) + 1`, en: `counts[status] = counts.get(status, 0) + 1` },
      positions: {
        loop: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        getdefault: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'loop', to: 'getdefault', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 4 — döngü tüm dict\'leri işledikten sonra, `counts["total"] = len(results)` eklenir — bu, bilinmeyen status değerleri gelse bile toplam kaydı DOĞRU tutar. Sonuç: `{"PASS": 2, "FAIL": 1, "total": 3}`.',
        en: 'Step 4 — after the loop processes every dict, `counts["total"] = len(results)` is added — this keeps the total record CORRECT even if unknown status values show up. Result: `{"PASS": 2, "FAIL": 1, "total": 3}`.',
      },
      code: { tr: `counts["total"] = len(results)\nreturn counts`, en: `counts["total"] = len(results)\nreturn counts` },
      positions: {
        getdefault: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        output: { x: 55, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'getdefault', to: 'output', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — bu kalıp (`dict.get(key, default) + 1`) QA otomasyonunda son derece yaygındır: hata mesajı sayacı, durum sayacı, tarayıcı bazlı test sayacı — HEPSİ aynı desendir. Java\'da `Map.getOrDefault(key, 0) + 1` BİREBİR aynı işi görür.',
        en: 'The lesson — this pattern (`dict.get(key, default) + 1`) is extremely common in QA automation: error-message counters, status counters, browser-based test counters — ALL the same pattern. Java\'s `Map.getOrDefault(key, 0) + 1` does the EXACT same job.',
      },
      positions: {
        output: { x: 35, y: 50, scale: 1.1 },
        input: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// 21. Manual Testing Lab — bir bug report'un "tekrar üretilebilir" hale gelme zinciri
const pyBugReportReproFilm = {
  type: 'video-scene',
  id: 'py-bug-report-repro-film',
  title: {
    tr: '🎬 "Giriş Çalışmıyor" Neden Yetersiz? Bir Bug Report\'un Zinciri',
    en: '🎬 Why Is "Login Doesn\'t Work" Not Enough? The Chain of a Bug Report',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'tester', emoji: '🧑‍💻', label: { tr: 'Tester', en: 'Tester' }, color: '#0ea5e9' },
    { id: 'vague', emoji: '💬', label: { tr: '"Giriş çalışmıyor"', en: '"Login doesn\'t work"' }, color: '#ef4444' },
    { id: 'dev', emoji: '👩‍💻', label: { tr: 'Geliştirici', en: 'Developer' }, color: '#f59e0b' },
    { id: 'confused', emoji: '❓', label: { tr: 'Ekranımda Sorun Yok!', en: 'Nothing Wrong on My Screen!' }, color: '#ef4444' },
    { id: 'structured', emoji: '📋', label: { tr: 'Adımlar + Beklenen + Gerçek', en: 'Steps + Expected + Actual' }, color: '#22c55e' },
    { id: 'fixed', emoji: '✅', label: { tr: 'Anında Anlaşıldı, Düzeltildi', en: 'Understood Instantly, Fixed' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir bug bulduğunda, "bir şey ters gitti" demek YETER mi? Bu filmde bir bug report\'un neden bir polis tutanağı GİBİ olması gerektiğini — adım adım, kanıtla — izleyeceğiz.',
        en: 'When you find a bug, is saying "something went wrong" ENOUGH? This film watches why a bug report needs to be LIKE a police report — step by step, with evidence.',
      },
      positions: { tester: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — tester login formunda bir sorun BULUR ve raporu yazar: "Giriş çalışmıyor." Bu cümle tester\'ın kendi ekranında GÖRDÜĞÜ bir HİSSİ anlatır — ama geliştiriciye hiçbir SOMUT bilgi TAŞIMAZ.',
        en: 'Step 1 — the tester FINDS an issue in the login form and writes the report: "Login doesn\'t work." This sentence describes a FEELING the tester SAW on their own screen — but carries NO CONCRETE information to the developer.',
      },
      code: { tr: `Başlık: Giriş çalışmıyor`, en: `Title: Login doesn't work` },
      positions: {
        tester: { x: 20, y: 50, scale: 1.1 },
        vague: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'tester', to: 'vague', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 2 (kontrast) — geliştirici raporu okur, KENDİ ekranında login sayfasını açar, normal şifreyle giriş yapar — HER ŞEY ÇALIŞIR. "Ekranımda sorun yok!" der ve raporu "reproduce edilemedi" diye KAPATIR — bug hâlâ oradadır ama GÖRÜNMEZ kalmıştır.',
        en: 'Step 2 (the contrast) — the developer reads the report, opens the login page on THEIR OWN screen, logs in with a normal password — EVERYTHING WORKS. "Nothing wrong on my screen!" they say, and CLOSE the report as "could not reproduce" — the bug is still there but stays INVISIBLE.',
      },
      positions: {
        vague: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        dev: { x: 48, y: 55, scale: 1.15 },
        confused: { x: 76, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'vague', to: 'dev', color: '#f59e0b' }, { from: 'dev', to: 'confused', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 (düzeltme) — tester raporu YENİDEN yazar: "ADIMLAR: 1) Login sayfasını aç, 2) Şifre alanını BOŞ bırak, 3) Giriş Yap\'a tıkla. BEKLENEN: \'Şifre gerekli\' uyarısı. GERÇEK: sayfa sessizce yeniden yükleniyor, hiçbir uyarı yok."',
        en: 'Step 3 (the fix) — the tester REWRITES the report: "STEPS: 1) Open the login page, 2) Leave the password field EMPTY, 3) Click Log In. EXPECTED: a \'Password required\' warning. ACTUAL: the page silently reloads, no warning at all."',
      },
      code: { tr: `Adımlar: 1) Login aç 2) Şifreyi boş bırak 3) Giriş Yap'a tıkla\nBeklenen: "Şifre gerekli" uyarısı\nGerçek: Sayfa sessizce yeniden yükleniyor`, en: `Steps: 1) Open login 2) Leave password empty 3) Click Log In\nExpected: "Password required" warning\nActual: Page silently reloads` },
      positions: {
        confused: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        structured: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'confused', to: 'structured', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — geliştirici bu raporu okur ve EKRANI HİÇ AÇMADAN "ah, boş şifre kontrolü eksik" der — çünkü rapor artık bir HİS değil, bir TEKRAR ÜRETME TARİFİ: kesin adımlar, kesin beklenti, kesin gözlem.',
        en: 'Step 4 — the developer reads this report and says "ah, the empty-password check is missing" WITHOUT EVEN OPENING THE SCREEN — because the report is no longer a FEELING, it\'s a REPRODUCTION RECIPE: exact steps, exact expectation, exact observation.',
      },
      positions: {
        structured: { x: 22, y: 50, opacity: 0.6, scale: 0.9 },
        fixed: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'structured', to: 'fixed', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — bir bug report yazmak, kod yazmaktan TAMAMEN farklı bir beceridir: BELİRSİZLİĞİ ortadan kaldırma disiplini. Aşağıdaki Manual Testing Lab\'da kendi bug report\'unu yaz ve sistemin onu nasıl DEĞERLENDİRDİĞİNİ gör.',
        en: 'The lesson — writing a bug report is a COMPLETELY different skill from writing code: the discipline of eliminating AMBIGUITY. In the Manual Testing Lab below, write your own bug report and see how the system EVALUATES it.',
      },
      positions: {
        fixed: { x: 35, y: 50, scale: 1.1 },
        tester: { x: 62, y: 50, scale: 1.0, opacity: 0.6 },
      },
    },
  ],
}

// step-animation + code-playground for Manual Testing Lab tab (currently has
// NO animation/sandbox at all — CLAUDE.md §9.5 gap being closed here).
const stepAnimationBugReportAnatomy = {
  type: 'step-animation',
  title: { tr: 'İyi Bir Bug Report\'un Anatomisi', en: 'The Anatomy of a Good Bug Report' },
  steps: [
    { id: 1, icon: '🏷️', label: { tr: 'Net Başlık', en: 'Clear Title' }, detail: { tr: '"Giriş çalışmıyor" değil, "Boş şifreyle giriş denendiğinde uyarı gösterilmiyor".', en: 'Not "Login doesn\'t work" but "No warning shown when logging in with empty password".' } },
    { id: 2, icon: '🔢', label: { tr: 'Yeniden Üretme Adımları', en: 'Reproduction Steps' }, detail: { tr: 'Numaralı, sırayla, atlanabilecek hiçbir ayrıntı olmadan.', en: 'Numbered, in order, with no detail left to guesswork.' } },
    { id: 3, icon: '🎯', label: { tr: 'Beklenen Sonuç', en: 'Expected Result' }, detail: { tr: 'Sistemin NE yapması gerektiği — spesifikasyona veya mantığa dayalı.', en: 'What the system SHOULD do — based on spec or logic.' } },
    { id: 4, icon: '📸', label: { tr: 'Gerçek Sonuç', en: 'Actual Result' }, detail: { tr: 'Sistemin GERÇEKTE ne yaptığı — ekran görüntüsü/log ile desteklenirse daha güçlü.', en: 'What the system ACTUALLY did — stronger with a screenshot/log attached.' } },
    { id: 5, icon: '🚦', label: { tr: 'Severity / Önem Derecesi', en: 'Severity' }, detail: { tr: 'Bu bug production\'da ne kadar riskli? Kritik mi, kozmetik mi?', en: 'How risky is this bug in production? Critical or cosmetic?' } },
  ],
}

// 22. Interview Q&A — güçlü bir mülakat cevabının kurulma zinciri
const pyInterviewMindsetFilm = {
  type: 'video-scene',
  id: 'py-interview-mindset-film',
  title: {
    tr: '🎬 Güçlü Bir Mülakat Cevabı Nasıl Kurulur?',
    en: '🎬 How Is a Strong Interview Answer Built?',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'question', emoji: '❓', label: { tr: 'Soru: "list ile tuple farkı?"', en: 'Question: "list vs tuple?"' }, color: '#0ea5e9' },
    { id: 'concept', emoji: '🧠', label: { tr: 'Kavram: Mutable / Immutable', en: 'Concept: Mutable / Immutable' }, color: '#f59e0b' },
    { id: 'javaref', emoji: '☕', label: { tr: 'Java Karşılaştırması', en: 'Java Comparison' }, color: '#8b5cf6' },
    { id: 'qaExample', emoji: '🧪', label: { tr: 'Somut QA Örneği', en: 'Concrete QA Example' }, color: '#6366f1' },
    { id: 'answer', emoji: '✅', label: { tr: 'Yapılandırılmış, Güçlü Cevap', en: 'Structured, Strong Answer' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Tek Cümlelik Ezber Cevap', en: 'One-Line Memorized Answer' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '"list ile tuple arasındaki fark nedir?" sorusuna "biri değişebilir biri değişemez" demek TEKNİK OLARAK doğru ama mülakatta ZAYIF bir cevaptır. Bu filmde güçlü bir cevabın nasıl İNŞA edildiğini izleyeceğiz.',
        en: '"What\'s the difference between list and tuple?" — answering "one can change, one can\'t" is TECHNICALLY correct but a WEAK interview answer. This film watches how a strong answer gets BUILT.',
      },
      positions: { question: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — soru gelir: "list ile tuple arasındaki fark nedir?" İlk adım, altındaki KAVRAMI netleştirmektir: mutable (değiştirilebilir) vs immutable (değiştirilemez) — bu, cevabın İSKELETİDİR.',
        en: 'Step 1 — the question arrives: "what\'s the difference between list and tuple?" The first step is clarifying the underlying CONCEPT: mutable vs immutable — this is the SKELETON of the answer.',
      },
      positions: {
        question: { x: 20, y: 50, scale: 1.1 },
        concept: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'question', to: 'concept', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 (zayıf yol) — sadece "list mutable, tuple immutable" demek ve DURMAK, mülakatçıya "ezberlemiş ama DÜŞÜNMEMİŞ" izlenimi VERİR. Bu tek başına yeterli bir cevap DEĞİLDİR.',
        en: 'Step 2 (the weak path) — just saying "list is mutable, tuple is immutable" and STOPPING gives the interviewer the impression of "memorized but never THOUGHT about it." This alone is NOT a sufficient answer.',
      },
      positions: {
        concept: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        ghost: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'concept', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 (güçlendirme #1) — Java karşılaştırması EKLENİR: "Java\'da List.of() ile immutable bir liste yaratılır, ArrayList ise mutable\'dır — Python\'da bu ayrım list/tuple ile YAPISAL olarak baştan verilir." Bu, bilginin DERİNLİĞİNİ gösterir.',
        en: 'Step 3 (strengthening #1) — a Java comparison gets ADDED: "In Java, List.of() creates an immutable list while ArrayList is mutable — in Python, that distinction is built in STRUCTURALLY from the start via list/tuple." This shows DEPTH of knowledge.',
      },
      positions: {
        ghost: { x: 20, y: 40, opacity: 0.4, scale: 0.8 },
        javaref: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'ghost', to: 'javaref', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 4 (güçlendirme #2) — somut bir QA örneği EKLENİR: "Bir fonksiyondan (status, message) tuple\'ı dönersem, çağıran kod bunu yanlışlıkla DEĞİŞTİREMEZ — bu, test sonucu gibi hassas verilerde bir GÜVENCE sağlar." Bu, bilgiyi GERÇEK dünyaya bağlar.',
        en: 'Step 4 (strengthening #2) — a concrete QA example gets ADDED: "If a function returns a (status, message) tuple, the caller cannot accidentally MUTATE it — this gives a GUARANTEE for sensitive data like a test result." This ties the knowledge to the REAL world.',
      },
      positions: {
        javaref: { x: 20, y: 40, opacity: 0.5, scale: 0.85 },
        qaExample: { x: 55, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'javaref', to: 'qaExample', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Final — üç katman BİRLEŞİR: kavram + Java karşılaştırması + somut QA örneği = yapılandırılmış, güçlü bir cevap. Aşağıdaki mülakat sorularını yanıtlarken, kendi cevabını bu ÜÇ katmanla kur — sistem cevabını tam olarak bu ölçütlerle DEĞERLENDİRİYOR.',
        en: 'Final — three layers COMBINE: concept + Java comparison + concrete QA example = a structured, strong answer. When answering the interview questions below, build your own answer with these THREE layers — the system EVALUATES your answer against exactly these criteria.',
      },
      positions: {
        qaExample: { x: 30, y: 50, scale: 1.05 },
        answer: { x: 65, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'qaExample', to: 'answer', color: '#22c55e' }],
    },
  ],
}

// step-animation + code-playground for Interview tab (currently only had
// `text` + `interview-questions` — no animation/sandbox at all).
const stepAnimationAnswerStructure = {
  type: 'step-animation',
  title: { tr: 'Bir Mülakat Cevabını Yapılandırma Sırası', en: 'The Order for Structuring an Interview Answer' },
  steps: [
    { id: 1, icon: '🧠', label: { tr: 'Kavramı Söyle', en: 'State the Concept' }, detail: { tr: 'Sorunun arkasındaki temel fikri net bir cümleyle özetle.', en: 'Summarize the core idea behind the question in one clear sentence.' } },
    { id: 2, icon: '☕', label: { tr: 'Java ile Karşılaştır', en: 'Compare with Java' }, detail: { tr: 'Java\'da bu nasıl yapılır, Python\'da neden farklı? Bu bilgi derinliğini gösterir.', en: 'How is this done in Java, why is Python different? This shows depth of knowledge.' } },
    { id: 3, icon: '🧪', label: { tr: 'Somut QA Örneği Ver', en: 'Give a Concrete QA Example' }, detail: { tr: 'Gerçek bir otomasyon senaryosuna bağla — flaky test, yanlış PASS, production incident gibi.', en: 'Tie it to a real automation scenario — flaky test, false PASS, production incident.' } },
    { id: 4, icon: '✅', label: { tr: 'Toparla', en: 'Wrap Up' }, detail: { tr: 'Tek cümlede özet yaparak cevabı net bir şekilde bitir.', en: 'Close with a one-sentence summary to end the answer clearly.' } },
  ],
}

// Manual Testing Lab tab — hand-written code-playground (relatedTopicId
// required per CLAUDE.md §9.4/§9.5; this tab had zero sandbox/animation before).
const codePlaygroundBugReportValidator = {
  type: 'code-playground',
  relatedTopicId: 'manual-testing-lab',
  id: 'py-bug-report-validator',
  label: { tr: 'Kendin Yaz: Bir Bug Report Geçerli mi?', en: 'Write It Yourself: Is a Bug Report Valid?' },
  language: 'python',
  code: {
    tr: `def is_valid_report(report):
    # BOZUK: sadece "title" anahtarını kontrol ediyor, adımlar/beklenen/gerçek eksik olsa bile geçerli sayıyor
    return "title" in report

report = {"title": "Giris calismiyor"}
print(is_valid_report(report))  # True olmamali - eksik alanlar var!`,
    en: `def is_valid_report(report):
    # BROKEN: only checks the "title" key, counts it valid even if steps/expected/actual are missing
    return "title" in report

report = {"title": "Login doesn't work"}
print(is_valid_report(report))  # Should NOT be True - fields are missing!`,
  },
  expected: `False`,
  explanation: {
    tr: 'Bir bug report sadece başlığa sahip olmakla "geçerli" sayılamaz — yeniden üretme adımları, beklenen sonuç ve gerçek sonuç da ZORUNLU alanlardır. Fonksiyon bu dört alanın HEPSİNİN mevcut olduğunu kontrol etmeli.',
    en: 'A bug report cannot be "valid" just because it has a title — reproduction steps, expected result, and actual result are also REQUIRED fields. The function must check that ALL four fields are present.',
  },
  hints: [
    { tr: 'is_valid_report sadece bir anahtar kontrol ediyor. Geçerli bir rapor kaç anahtara sahip olmalı?', en: 'is_valid_report only checks one key. How many keys should a valid report have?' },
    { tr: 'all() fonksiyonunu, bir liste anahtarın hepsinin dict içinde olup olmadığını kontrol etmek için kullanabilirsin.', en: 'You can use all() to check whether every key in a list is present in the dict.' },
    { tr: '`return all(key in report for key in ["title", "steps", "expected", "actual"])` yaz.', en: 'Write `return all(key in report for key in ["title", "steps", "expected", "actual"])`.' },
  ],
  buggyCode: `def is_valid_report(report):
    return "title" in report

report = {"title": "Giris calismiyor"}
print(is_valid_report(report))`,
  fixedCode: `def is_valid_report(report):
    required = ["title", "steps", "expected", "actual"]
    return all(key in report for key in required)

report = {"title": "Giris calismiyor"}
print(is_valid_report(report))`,
  starterCode: {
    tr: `def is_valid_report(report):
    # TODO: "title", "steps", "expected", "actual" anahtarlarının HEPSİNİN
    # report dict'inde olup olmadığını kontrol et
    return "title" in report

report = {"title": "Giris calismiyor"}
print(is_valid_report(report))  # Beklenen: False (eksik alanlar var)`,
    en: `def is_valid_report(report):
    # TODO: check that "title", "steps", "expected", "actual" are ALL
    # present in the report dict
    return "title" in report

report = {"title": "Login doesn't work"}
print(is_valid_report(report))  # Expected: False (missing fields)`,
  },
  solutionCode: `def is_valid_report(report):
    required = ["title", "steps", "expected", "actual"]
    return all(key in report for key in required)

report = {"title": "Giris calismiyor"}
print(is_valid_report(report))  # False

full_report = {
    "title": "Bos sifre ile giriste uyari gosterilmiyor",
    "steps": "1) Login ac 2) Sifreyi bos birak 3) Giris Yap'a tikla",
    "expected": "'Sifre gerekli' uyarisi",
    "actual": "Sayfa sessizce yeniden yukleniyor",
}
print(is_valid_report(full_report))  # True`,
  xpReward: 11,
}

// Interview tab — hand-written code-playground (relatedTopicId required;
// this tab had zero sandbox/animation before — just text + interview-questions).
const codePlaygroundAnswerChecklist = {
  type: 'code-playground',
  relatedTopicId: 'python-interview',
  id: 'py-interview-answer-checklist',
  label: { tr: 'Kendin Yaz: Cevabın Üç Katmanı Var mı?', en: 'Write It Yourself: Does Your Answer Have All Three Layers?' },
  language: 'python',
  code: {
    tr: `def score_answer(answer_text):
    # BOZUK: her zaman 1 puan döner, cevabın içeriğine hiç bakmıyor
    return 1

answer = "list mutable, tuple immutable'dir."
print(score_answer(answer))  # Zayif bir cevap - 1 degil daha dusuk bir puan almali`,
    en: `def score_answer(answer_text):
    # BROKEN: always returns 1, never looks at the answer's content
    return 1

answer = "list mutable, tuple immutable'dir."
print(score_answer(answer))  # A weak answer - should score lower than 1`,
  },
  expected: `0`,
  explanation: {
    tr: 'Güçlü bir mülakat cevabı üç katman içerir: kavram, Java karşılaştırması, somut QA örneği. Fonksiyon cevap metninde "java" ve "test" (ya da benzeri QA terimi) geçip geçmediğini kontrol ederek bu katmanları SAYMALI, sabit bir puan DÖNMEMELİ.',
    en: 'A strong interview answer has three layers: the concept, a Java comparison, a concrete QA example. The function should COUNT these layers by checking whether the answer text mentions "java" and "test" (or a similar QA term) — not return a FIXED score.',
  },
  hints: [
    { tr: 'score_answer her zaman 1 döndürüyor — cevap metnine hiç bakmıyor. Metinde "java" kelimesi geçiyor mu diye kontrol etmelisin.', en: 'score_answer always returns 1 — it never looks at the answer text. You need to check if the word "java" appears in it.' },
    { tr: '.lower() ile metni küçük harfe çevirip "java" ve "test" kelimelerini "in" operatörüyle ara.', en: 'Use .lower() to lowercase the text, then search for "java" and "test" with the "in" operator.' },
    { tr: 'score = 1 (kavram var); "java" varsa +1; "test" ya da "qa" varsa +1 şeklinde topla.', en: 'score = 1 (concept present); +1 if "java" is found; +1 if "test" or "qa" is found.' },
  ],
  buggyCode: `def score_answer(answer_text):
    return 1

answer = "list mutable, tuple immutable'dir."
print(score_answer(answer))`,
  fixedCode: `def score_answer(answer_text):
    text = answer_text.lower()
    score = 1  # kavram anlatildi
    if "java" in text:
        score += 1
    if "test" in text or "qa" in text:
        score += 1
    return score

answer = "list mutable, tuple immutable'dir."
print(score_answer(answer))`,
  starterCode: {
    tr: `def score_answer(answer_text):
    text = answer_text.lower()
    score = 1  # kavram anlatildi (taban puan)
    # TODO: "java" kelimesi geçiyorsa +1 puan ekle
    # TODO: "test" ya da "qa" kelimesi geçiyorsa +1 puan ekle
    return score

weak = "list mutable, tuple immutable'dir."
strong = "list mutable'dir tuple immutable'dir; java'da List.of() immutable liste verir; bir test fonksiyonundan tuple donunce sonuc kazara degistirilemez."
print(score_answer(weak))    # Beklenen: 1
print(score_answer(strong))  # Beklenen: 3`,
    en: `def score_answer(answer_text):
    text = answer_text.lower()
    score = 1  # concept was explained (base score)
    # TODO: add +1 if the word "java" appears
    # TODO: add +1 if the word "test" or "qa" appears
    return score

weak = "list is mutable, tuple is immutable."
strong = "list is mutable, tuple is immutable; in java, List.of() gives an immutable list; when a test function returns a tuple, the result can't be accidentally mutated."
print(score_answer(weak))    # Expected: 1
print(score_answer(strong))  # Expected: 3`,
  },
  solutionCode: `def score_answer(answer_text):
    text = answer_text.lower()
    score = 1
    if "java" in text:
        score += 1
    if "test" in text or "qa" in text:
        score += 1
    return score

weak = "list mutable, tuple immutable'dir."
strong = "list mutable'dir tuple immutable'dir; java'da List.of() immutable liste verir; bir test fonksiyonundan tuple donunce sonuc kazara degistirilemez."
print(score_answer(weak))
print(score_answer(strong))`,
  xpReward: 11,
}

// 🎯 What is Python? — kilitsiz Sık Sorulan Sorular bloğu (SEO Faz 3 §4 B2).
// %60 quiz kilidinin ARKASINDA DEĞİL; sayfa içi FAQPage şemasının TEK
// kaynağıdır. Bu dosya applyTr(enSection, overrides) index-eşleşmesi
// kullandığı için (CLAUDE.md §23.4) block'un konumu ÖNEMLİDİR: bu blok
// section[0]'ın override'lı 0-8 indekslerinden SONRA, quiz'den HEMEN ÖNCE
// eklenir — mevcut hiçbir override index'ini kaydırmaz.
const pythonFaqBlock = {
  type: 'faq',
  items: [
    {
      q: { tr: 'Python ile test otomasyonu nasıl yapılır?', en: 'How do you do test automation with Python?' },
      a: {
        tr: 'En yaygın kombinasyon pytest (test runner) + Selenium veya Playwright (tarayıcı otomasyonu) + requests (API testi) üçlüsüdür. Fixture\'lar test verisini/tarayıcı örneğini hazırlar, assertion\'lar sonucu doğrular.',
        en: 'The most common combination is pytest as the test runner, paired with Selenium or Playwright for browser automation and requests for API testing. Fixtures prepare test data or a browser instance, and assertions verify the result.',
      },
    },
    {
      q: { tr: 'Python ile Java arasındaki fark nedir?', en: 'What is the difference between Python and Java?' },
      a: {
        tr: 'Python dinamik tipli ve daha az kod satırıyla aynı işi yaptırır; Java statik tipli olduğu için hataları derleme anında yakalar ve büyük kurumsal projelerde daha katı bir yapı sunar. QA tarafında Python daha hızlı script yazımı, Java daha büyük framework mimarisi için tercih edilir.',
        en: 'Python is dynamically typed and gets the same job done in fewer lines of code; Java is statically typed, catching mistakes at compile time and offering more structure for large enterprise projects. In QA, Python is preferred for fast scripting, Java for larger framework architectures.',
      },
    },
    {
      q: { tr: 'Python öğrenmek ne kadar sürer?', en: 'How long does it take to learn Python?' },
      a: {
        tr: 'Temel söz dizimini (değişkenler, döngüler, fonksiyonlar) bir haftada öğrenebilirsin. pytest fixture\'ları, OOP ve Selenium/Playwright entegrasyonu dahil mülakat seviyesine gelmek genelde 4-6 hafta düzenli pratik gerektirir.',
        en: 'You can learn the basic syntax (variables, loops, functions) in a week. Reaching interview-ready level — including pytest fixtures, OOP and Selenium/Playwright integration — usually takes 4-6 weeks of regular practice.',
      },
    },
    {
      q: { tr: 'Python ücretsiz mi?', en: 'Is Python free?' },
      a: {
        tr: 'Evet, Python tamamen ücretsiz ve açık kaynaklıdır (PSF lisansı). pytest, Selenium, requests dahil bahsedilen tüm kütüphaneler de ücretsizdir.',
        en: 'Yes, Python is completely free and open-source (PSF license). All the libraries mentioned here — pytest, Selenium, requests — are free as well.',
      },
    },
    {
      q: { tr: 'Python yerine ne kullanılır?', en: 'What is used instead of Python?' },
      a: {
        tr: 'Kurumsal ve büyük ölçekli Selenium projelerinde Java, tip güvenli modern Playwright projelerinde TypeScript sıkça Python\'ın yerini alır. Seçim genelde ekibin mevcut dil birikimine göre yapılır.',
        en: 'Java often replaces Python in enterprise-scale Selenium projects, and TypeScript in type-safe, modern Playwright projects. The choice usually comes down to the team\'s existing language expertise.',
      },
    },
    {
      q: { tr: 'En sık karşılaşılan Python hatası nedir?', en: 'What is the most common Python error?' },
      a: {
        tr: '`AttributeError: \'NoneType\' object has no attribute ...` — bir fonksiyonun `None` döndürdüğü ama koddaki devamın gerçek bir nesne beklediği durumlarda oluşur. Genellikle bir elementin bulunamayıp `None` dönmesi ve üzerinde direkt işlem yapılmaya çalışılmasından kaynaklanır.',
        en: '`AttributeError: \'NoneType\' object has no attribute ...` — happens when a function returns `None` but the following code expects a real object. It is usually caused by an element lookup returning `None` and the code trying to act on it directly.',
      },
    },
    {
      q: { tr: 'Python otomasyon mülakatında en çok hangi soru sorulur?', en: 'What is most commonly asked in a Python automation interview?' },
      a: {
        tr: 'pytest fixture kapsamlarının (`function`, `class`, `module`, `session`) farkı ve hangisini ne zaman seçeceğin. Ardından `*args`/`**kwargs` kullanımı, liste comprehension\'ların ne zaman okunabilirliği bozduğu ve mutable/immutable veri tiplerinin fonksiyon argümanlarında yol açtığı sürpriz davranışlar sık sorulan takip sorularıdır.',
        en: 'The difference between pytest fixture scopes (`function`, `class`, `module`, `session`) and when to choose each. Follow-up questions usually cover `*args`/`**kwargs` usage, when a list comprehension hurts readability, and the surprising behavior mutable vs. immutable types cause as function arguments.',
      },
    },
  ],
}

const sections = [
  // ── 0. INTRO & WHY ──────────────────────────────────────────────────────────
  {
    title: '🎯 What is Python & Why Do QA Engineers Need It?',
    blocks: [
      { type: 'text', content: 'Python is a high-level, interpreted programming language known for its clean, readable syntax — it reads almost like plain English. Created in 1991, it has become the world\'s most popular language for automation, data science, and web development.' },
      { type: 'text', content: 'For QA engineers, Python is the Swiss Army knife: you can write UI tests with Selenium/Playwright, API tests with requests, performance tests, data validation scripts, and CI/CD pipelines — all with the same language.' },
      {
        type: 'css-animation',
        kind: 'python-flow',
        label: { tr: 'Python Çalışma Akışı', en: 'Python Execution Flow' },
      },
      { type: 'heading', text: 'Why Python for Test Automation?' },
      {
        type: 'grid', cols: 3,
        items: [
          { icon: '📖', label: 'Readable Syntax', desc: 'Tests read like documentation — even non-developers can understand what\'s being tested.' },
          { icon: '🧰', label: 'Huge Ecosystem', desc: 'pytest, Selenium, Playwright, requests, Faker, pandas — thousands of testing libraries.' },
          { icon: '⚡', label: 'Rapid Scripting', desc: 'Write a data-generation script or API test in minutes, not hours.' },
          { icon: '🔗', label: 'API Testing', desc: 'requests library makes HTTP calls trivial. Great for REST API validation.' },
          { icon: '📊', label: 'Data Manipulation', desc: 'pandas, csv, json — read test data from any format.' },
          { icon: '🔄', label: 'CI/CD Native', desc: 'Python scripts integrate with Jenkins, GitHub Actions, Docker without friction.' },
        ]
      },
      { type: 'heading', text: 'Python vs Other Languages for Testing' },
      {
        type: 'table',
        headers: ['Language', 'Pros', 'Cons', 'Best For'],
        rows: [
          ['Python', 'Readable, fast to write, huge ecosystem', 'Slower execution than compiled', 'Automation scripts, API tests, pytest'],
          ['Java', 'Enterprise scale, strong typing', 'Verbose, slower to write', 'Selenium WebDriver, legacy enterprise'],
          ['JavaScript', 'Same language as web apps, async native', 'Callback complexity', 'Playwright, Cypress, frontend testing'],
          ['C#', 'Microsoft stack, strong typing', 'Windows-centric, less OSS', '.NET apps, SpecFlow, NUnit'],
        ]
      },
      { type: 'heading', text: 'Popular Python Testing Libraries' },
      {
        type: 'table',
        headers: ['Library', 'Purpose', 'Install Command'],
        rows: [
          ['pytest', 'Test runner, fixtures, assertions', 'pip install pytest'],
          ['selenium', 'Browser UI automation', 'pip install selenium'],
          ['playwright', 'Modern browser automation', 'pip install playwright'],
          ['requests', 'HTTP/API testing', 'pip install requests'],
          ['pandas', 'Read CSV/Excel test data', 'pip install pandas'],
          ['faker', 'Generate realistic test data', 'pip install faker'],
          ['allure-pytest', 'Beautiful test reports', 'pip install allure-pytest'],
        ]
      },
      pythonFaqBlock,
      {
        type: 'quiz',
        question: { tr: 'Tabloya göre Python\'ın test otomasyonundaki en büyük artısı/eksisi nedir?', en: "According to the comparison table, what is Python's biggest pro/con for test automation?" },
        options: [
          { id: 'a', text: { tr: 'Artı: derlenmiş dillerden daha hızlı çalışır', en: 'Pro: it runs faster than compiled languages' } },
          { id: 'b', text: { tr: 'Artı: okunabilir syntax + geniş ekosistem; Eksi: derlenmiş dillerden çalışma zamanında daha yavaş', en: 'Pro: readable syntax + huge ecosystem; Con: slower at runtime than compiled languages' } },
          { id: 'c', text: { tr: 'Artı: API testi yapılamaz', en: "Pro: cannot be used for API testing" } },
          { id: 'd', text: { tr: 'Eksi: CI/CD ile uyumlu değildir', en: 'Con: it is not CI/CD compatible' } },
        ],
        correct: 'b',
        explanation: { tr: 'Python\'ın test otomasyonundaki temel değeri okunabilirlik (testler dokümantasyon gibi okunur) ve pytest/Selenium/Playwright/requests/Faker/pandas gibi binlerce kütüphaneden oluşan ekosistemdir. Karşılığında, derlenmiş bir dile (Java gibi) göre çalışma zamanında daha yavaştır — ama otomasyon scriptleri için bu fark genelde önemsizdir.', en: "Python's core value in test automation is readability (tests read like documentation) and its ecosystem of thousands of libraries like pytest/Selenium/Playwright/requests/Faker/pandas. In exchange, it runs slower at runtime than a compiled language like Java — but for automation scripts, that difference rarely matters in practice." },
        retryQuestion: {
          question: { tr: 'Bir ekip, milisaniyeler içinde milyonlarca istek işleyen bir yüksek frekanslı trading sisteminin çekirdek motorunu yazacak. Python burada neden tipik olarak tercih edilmez?', en: 'A team is writing the core engine of a high-frequency trading system processing millions of requests in milliseconds. Why is Python typically not chosen here?' },
          options: [
            { id: 'a', text: { tr: 'Python hiçbir matematiksel işlem yapamaz', en: 'Python cannot do any mathematical operations' } },
            { id: 'b', text: { tr: 'Yorumlanan/dinamik tipli yapısı, bu kadar düşük gecikme gerektiren işler için derlenmiş bir dilden (Java/C++) daha yavaş çalışır', en: "Its interpreted/dynamically-typed nature runs slower than a compiled language (Java/C++) for workloads needing this kind of extreme low latency" } },
            { id: 'c', text: { tr: 'Python kütüphaneleri yoktur', en: 'Python has no libraries' } },
            { id: 'd', text: { tr: 'Python test otomasyonu için tasarlanmamıştır', en: 'Python was not designed for test automation' } },
          ],
          correct: 'b',
          explanation: { tr: 'Otomasyon scriptlerinde Python\'ın çalışma zamanı yavaşlığı genelde önemsizdir (bir test 50ms yerine 60ms sürse kimse fark etmez), ama mikrosaniyelerin önemli olduğu bir sistemin ÇEKİRDEK motorunda bu fark kritik hale gelir — bu yüzden böyle bir sistem genelde Java/C++ gibi derlenmiş bir dilde yazılır. Doğru dil seçimi her zaman kullanım senaryosuna bağlıdır, "Python her zaman yavaştır" gibi mutlak bir kural değildir.', en: "Python's runtime slowness rarely matters for automation scripts (nobody notices if a test takes 60ms instead of 50ms), but in the CORE engine of a system where microseconds matter, that difference becomes critical — which is why such a system is typically written in a compiled language like Java/C++. The right language choice always depends on the use case, not an absolute \"Python is always slow\" rule." },
        },
      },
      {
        type: 'python-memory-visual',
        titleEn: 'Memory Model — QA Engineer Variables Live in RAM',
        titleTr: 'Bellek Modeli — QA Değişkenleri RAM\'e Böyle Yazılır',
        variables: [
          { name: 'test_name', value: 'Login Test', type: 'str', desc: 'Test case label', descTr: 'Test adı' },
          { name: 'pass_count', value: 42, type: 'int', desc: 'Tests passed', descTr: 'Geçen test sayısı' },
          { name: 'pass_rate', value: 0.87, type: 'float', desc: '87% pass rate', descTr: '%87 başarı oranı' },
          { name: 'is_flaky', value: 'False', type: 'bool', desc: 'Unstable test?', descTr: 'Kararsız test mi?' },
          { name: 'error_msg', value: 'None', type: 'None', desc: 'No error yet', descTr: 'Henüz hata yok' },
        ],
      },
      {
        type: 'feynman-checkpoint',
        promptTr: 'Python\'ı test otomasyonunda neden kullanırız? Java da yapabilir, neden Python? Jargon kullanmadan, sektöre yeni giren birine 3 somut nedeni anlat.',
        promptEn: 'Why use Python for test automation? Java can do it too — why Python? Explain 3 concrete reasons to someone new to the field, no jargon.',
        keywords: [['okunabilir', 'readable', 'syntax'], ['ekosistem', 'ecosystem', 'pytest', 'library'], ['hızlı', 'fast', 'rapid', 'script'], ['requests', 'api', 'http'], ['ci', 'jenkins', 'pipeline']],
        minScore: 3,
        modelAnswerTr: 'Python test otomasyonunda 3 nedenden tercih edilir: (1) Okunabilirlik — testler neredeyse İngilizce cümle gibi okunur, ekip içi herkes anlar. (2) Ekosistem zenginliği — pytest, Selenium, Playwright, requests, Faker, pandas gibi binlerce hazır kütüphane var, sıfırdan yazmak gerekmez. (3) Hız ve esneklik — 5 satırda API testi, 10 satırda veri üreteci yazılır; Java\'da aynı iş çok daha fazla kod ister.',
        modelAnswerEn: 'Python is chosen for test automation for 3 reasons: (1) Readability — tests read like English sentences, the whole team can understand them. (2) Ecosystem richness — thousands of ready-made libraries like pytest, Selenium, Playwright, requests, Faker, pandas. (3) Speed & flexibility — a 5-line API test, a 10-line data generator; the same work takes far more code in Java.',
      },
    ],
  },

  // ── 1. INSTALLATION ─────────────────────────────────────────────────────────
  {
    title: '📦 Installing Python & Setting Up Your Environment',
    blocks: [
      { type: 'heading', text: 'Step 1: Download and Install Python 3' },
      {
        type: 'steps',
        items: [
          'Go to python.org/downloads and download the latest Python 3.x (NOT Python 2)',
          'Windows: Run the installer — CRITICAL: check "Add Python to PATH" before clicking Install!',
          'Mac: Use the .pkg installer from python.org, or: brew install python3',
          'Linux (Ubuntu/Debian): sudo apt update && sudo apt install python3 python3-pip',
        ]
      },
      { type: 'warning', content: 'Windows users: If you forget to check "Add Python to PATH", the `python` command won\'t work in the terminal. Re-run the installer and choose "Modify", then check PATH.' },
      { type: 'heading', text: 'Step 2: Verify Installation' },
      {
        type: 'code',
        code: `# In your terminal/command prompt:
python --version       # Windows (usually)
python3 --version      # Mac/Linux

# Why both? On Mac/Linux, "python" may point to Python 2 (legacy).
# "python3" always points to Python 3. Use whichever works on your system.

pip --version          # package manager
pip3 --version         # Mac/Linux alternative`,
        expected: `Python 3.12.0\npip 23.3.1 from /usr/local/lib/python3.12/site-packages/pip (python 3.12)`
      },
      { type: 'heading', text: 'Step 3: Virtual Environments (Critical!)' },
      { type: 'text', content: 'A virtual environment is an isolated Python installation for your project. It prevents dependency conflicts between projects. Project A needs requests==2.28 but Project B needs requests==2.31? Virtual environments solve this.' },
      {
        type: 'code',
        code: `# Create a virtual environment (run inside your project folder):
python -m venv venv          # creates a "venv" folder

# Activate it:
# Windows:
venv\\Scripts\\activate

# Mac/Linux:
source venv/bin/activate

# Your prompt changes to show (venv) when active.
# Now install packages — they go INTO venv, not system Python:
pip install pytest requests playwright

# Deactivate when done:
deactivate`,
        expected: `(venv) C:\\projects\\mytest>`
      },
      { type: 'tip', content: 'Always create a venv for every new project. Add the `venv/` folder to .gitignore — never commit it.' },
      { type: 'heading', text: 'Step 4: requirements.txt Pattern' },
      {
        type: 'code',
        code: `# Save current dependencies to a file:
pip freeze > requirements.txt

# Contents of requirements.txt:
# pytest==7.4.3
# requests==2.31.0
# playwright==1.40.0

# Install from requirements.txt on another machine or CI:
pip install -r requirements.txt`,
      },
      { type: 'heading', text: 'Step 5: First Program' },
      {
        type: 'code',
        label: 'hello_world.py',
        code: `# Your first Python program
name = "QA Engineer"              # variable assignment
print(f"Hello, {name}!")          # f-string: embed variable in string
print("Python version check:", end=" ")
import sys                         # import a built-in module
print(sys.version)                 # print Python version`,
        expected: `Hello, QA Engineer!\nPython version check: 3.12.0 (main, ...) [GCC ...]`
      },
      {
        type: 'simulation',
        scenario: 'python-compile-run',
        icon: '🐍',
        title: { tr: 'Python Yorumlayıcı ve Derleme Adımları', en: 'Python Interpreter and Compilation Steps' },
        description: {
          tr: 'Python kodunun çalışma zamanında (runtime) arka planda nasıl derlendiğini, bytecode\'a çevrildiğini ve PVM (Python Virtual Machine) tarafından nasıl yorumlandığını gör.',
          en: 'Watch how Python code is implicitly compiled to bytecode and interpreted line-by-line by the PVM (Python Virtual Machine) at runtime.'
        },
        code: `name = "QA Engineer"
print(f"Hello, {name}!")`,
        language: 'python'
      },
      {
        type: 'quiz',
        question: { tr: 'Bir Python projesinde virtual environment (venv) kullanmamanın temel riski nedir?', en: 'What is the main risk of not using a virtual environment (venv) in a Python project?' },
        options: [
          { id: 'a', text: { tr: 'Python yorumlayıcısı daha yavaş çalışır', en: 'The Python interpreter runs slower' } },
          { id: 'b', text: { tr: 'Farklı projelerin bağımlılık sürümleri çakışır — sistem genelinde paket kirliliği oluşur', en: "Different projects' dependency versions conflict — you get system-wide package pollution" } },
          { id: 'c', text: { tr: 'pip komutu hiç çalışmaz', en: 'The pip command stops working entirely' } },
          { id: 'd', text: { tr: 'Kod artık import edilemez', en: 'Code can no longer be imported' } },
        ],
        correct: 'b',
        explanation: { tr: 'Virtual environment olmadan, tüm projeler aynı global Python kurulumunun paketlerini paylaşır. Bir proje requests==2.28 isterken başka biri requests==2.31 isterse, sadece biri her seferinde "kazanır" — diğer projenin testleri sebepsiz yere bozulur. venv, her projeye kendi izole bağımlılık kümesini verir; Java\'da her projenin kendi pom.xml/Maven local repository\'sine sahip olmasıyla aynı mantık.', en: "Without a virtual environment, every project shares the same global Python installation's packages. If one project needs requests==2.28 and another needs requests==2.31, only one can \"win\" at a time — the other project's tests break for no obvious reason. A venv gives each project its own isolated dependency set, the same logic as each Java project having its own pom.xml/Maven local repository." },
        retryQuestion: {
          question: { tr: 'Bir venv aktifken `pip install requests` çalıştırıyorsun. Bu paket nereye kurulur?', en: 'You run `pip install requests` while a venv is activated. Where does this package get installed?' },
          options: [
            { id: 'a', text: { tr: 'Global Python kurulumuna, tüm projeleri etkiler', en: 'Into the global Python installation, affecting all projects' } },
            { id: 'b', text: { tr: 'Sadece aktif venv\'in izole klasörüne — diğer projeleri hiç etkilemez', en: "Only into the active venv's isolated folder — it does not affect other projects at all" } },
            { id: 'c', text: { tr: 'Sistem genelinde PATH\'e', en: 'System-wide into PATH' } },
            { id: 'd', text: { tr: 'requirements.txt dosyasının içine doğrudan', en: 'Directly inside the requirements.txt file' } },
          ],
          correct: 'b',
          explanation: { tr: 'Bir venv aktifken çalıştırılan `pip install`, paketi SADECE o venv\'in kendi izole klasörüne kurar (`.venv/lib/...`), global Python kurulumuna veya başka bir projenin venv\'ine asla dokunmaz. Bu izolasyon, venv\'in tüm amacıdır — her proje, başka hiçbir projeyi etkilemeden kendi bağımlılık sürümlerine sahip olabilir.', en: "Running `pip install` while a venv is active installs the package ONLY into that venv's own isolated folder (`.venv/lib/...`) — it never touches the global Python installation or any other project's venv. This isolation is the entire point of a venv: each project can have its own dependency versions without affecting any other project." },
        },
      },
      {
        type: 'python-flow-diagram',
        titleEn: 'Virtual Environment Lifecycle — Step by Step',
        titleTr: 'Sanal Ortam Yaşam Döngüsü — Adım Adım',
        steps: [
          { type: 'action', code: 'python -m venv .venv', desc: 'Creates isolated .venv/ folder', descTr: 'İzole .venv/ klasörü oluşturur' },
          { type: 'action', code: 'source .venv/bin/activate  # (Windows: .venv\\Scripts\\activate)', desc: 'Shell switches to this venv', descTr: 'Shell bu venv\'e geçer' },
          { type: 'condition', code: 'which python → .venv/bin/python?', desc: 'Verify venv is active', descTr: 'Venv\'in aktif olduğunu doğrula', branch: { true: 'venv active ✓', false: 'activate again' } },
          { type: 'action', code: 'pip install pytest selenium requests', desc: 'Installs ONLY inside .venv/ — global Python untouched', descTr: 'Sadece .venv/ içine kurar — global Python dokunulmaz' },
          { type: 'action', code: 'pip freeze > requirements.txt', desc: 'Lock exact versions for teammates', descTr: 'Takım için sürümleri kilitle' },
          { type: 'end', code: 'deactivate', desc: 'Return to global Python', descTr: 'Global Python\'a dön' },
        ],
      },
    ],
  },


  // ── 2. FOUNDATIONS ──────────────────────────────────────────────────────────
  {
    title: '🟢 Python Foundations',
    blocks: [

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 1 — Python Syntax
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Python Söz Dizimi', en: 'Python Syntax' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '📐', content: { tr: `Bir tarif kitabını düşün: adımlar girintiyle gösterilir — ana adım, altına alt adım, onun da altına alt-alt adım. Gözün hangi adımın hangisinin İÇİNDE olduğunu anında görür. Java'nın süslü parantezleri aynı işi parantez SAYARAK yapar; gözün otomatik yapmaz, derleyici sayar. Python'un tasarımcıları şunu sormuş: "Okunabilirlik için zaten girinti kullanıyoruz, neden ayrıca parantez de sayalım?" Cevap: gerek yok — girintinin kendisi blok sınırını belirler. Bedeli ne mi? Bir ekip arkadaşın tab ile boşluğu karıştırırsa, göze görünmeyen bir hata çıkar — bu yüzden "tab'ları boşluğa çevir" ayarı, QA otomasyon ekiplerinde standart bir ilk gün adımıdır.`, en: `Picture a recipe book where steps are shown with indentation — a main step, a sub-step beneath it, a sub-sub-step beneath that. Your eye instantly sees what's nested inside what. Java's curly braces do the same job by COUNTING brackets; your eye doesn't do that automatically, the compiler does. Python's designers asked: "We already use indentation for readability — why also count braces?" Their answer: we don't need to — indentation itself marks the block boundary. The cost? If a teammate mixes tabs and spaces, you get an invisible bug — which is exactly why "convert tabs to spaces" is a standard day-one editor setting on QA automation teams.` } },
      { type: 'text', content: { tr: "Java\'da bloklar {} ile açılır-kapanır ve her satır \";\" ile biter. Python\'da bunların hiçbiri yok. Bloklar \":\" (iki nokta) ile başlar, girintileme ile devam eder.", en: 'In Java, blocks open/close with {} and every statement ends with ";". Python has neither. Blocks start with ":" and continue by indentation.' } },
      { type: 'code', language: 'python', code: `# Python Syntax Basics
# NO semicolons, NO curly braces
name = "Alice"              # Variable — no type declaration
age = 30                    # Integer

if age >= 18:               # Colon starts block
    print("Adult")          # 4-space indent = inside block
    print("Name:", name)    # Still inside block

for i in range(3):          # Loop
    print("Count:", i)      # Loop body (indented)

print("Done")               # Back to top level (no indent)` },
      { type: 'editor', lang: 'python', defaultCode: `# Edit and run this code!
name = "QA Engineer"
experience = 3

if experience >= 2:
    print("Senior:", name)
    print("Years:", experience)
else:
    print("Junior:", name)

for skill in ["Python", "pytest", "Selenium"]:
    print("Skill:", skill)`,
        expected: 'Senior: QA Engineer\nYears: 3\nSkill: Python\nSkill: pytest\nSkill: Selenium' },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Syntax' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Blok açma', en: 'Open block' }, java: 'if (x > 0) {', python: 'if x > 0:' },
        { concept: { tr: 'Blok kapama', en: 'Close block' }, java: '}', python: '(dedent — no symbol needed)' },
        { concept: { tr: 'Satır sonu', en: 'Statement end' }, java: 'int x = 5;', python: 'x = 5' },
        { concept: { tr: 'Koşul parantezi', en: 'Condition parens' }, java: 'if (x > 0)', python: 'if x > 0:' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da bir kod bloğunun sonu nasıl anlaşılır?", en: 'How does Python mark the end of a code block?' }, options: [{ id: 'a', text: '}' ,
        retryQuestion: {
      "question": {
            "tr": "Python\\'da girintileme (indentation) yapısı hakkında aşağıdakilerden hangisi doğrudur?",
            "en": "Which of the following is true about indentation in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Kod bloklarını sınırlamak için süslü parantez {} kullanılır.",
                        "en": "Curly braces {} are used to delimit code blocks."
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Girintileme zorunludur ve kod bloklarını tanımlar.",
                        "en": "Indentation is mandatory and defines code blocks."
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Kod blokları için 'begin' ve 'end' anahtar kelimeleri kullanılır.",
                        "en": "'begin' and 'end' keywords are used for code blocks."
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Sadece okunabilirlik için kullanılır, işlevsel değildir.",
                        "en": "It is only used for readability and is not functional."
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da bir kod bloğunun başlangıcı ve sonu, süslü parantezler yerine girintileme (whitespace/indentation) ile belirlenir.",
            "en": "In Python, the start and end of a code block are determined by indentation instead of curly braces."
      }
}
}, { id: 'b', text: 'end' }, { id: 'c', text: 'Dedenting (going back to outer indentation level)' }, { id: 'd', text: ';' }], correct: 'c', explanation: { tr: "Python, girintinin azalmasıyla bloğun bittiğini anlar. Süslü parantez ya da \"end\" keyword\'ü yoktur.", en: 'Python detects block end by dedenting — moving back to the outer indentation level. No closing symbol needed.' } },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 2 — Comments
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Yorum Satırları', en: 'Comments' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '💬', content: { tr: `Bir yorum satırı, kod kutusunun kapağına yapıştırılmış bir sticky note gibi — kutunun İÇİNDEKİ ürünü (kodun çalışma şeklini) değiştirmez, sadece kutuyu açan bir sonraki kişiye not bırakır. Şunu kendine sor: bir yıl sonra bu testi tekrar açtığında, "neden bu satırı böyle yazdım?" sorusuna kod satırının kendisi mi cevap verecek, yoksa hafızana mı güveneceksin? İyi bir yorum, KODUN NE YAPTIĞINI tekrar etmez (bunu zaten kod söylüyor) — NEDEN bu şekilde yazıldığını söyler. Java'da // ve /* */ aynı işi görür; QA ekiplerinde flaky test workaround'larının yanına "neden bu sleep() burada" notu bırakmak, altı ay sonra o satırı silmeye çalışan birinin günlerce kafa patlatmasını önler.`, en: `A comment is like a sticky note taped to the OUTSIDE of a box — it doesn't change the product INSIDE the box (how the code runs), it just leaves a message for whoever opens it next. Ask yourself: a year from now, when you reopen this test, will the code line itself answer "why did I write it this way?" — or will you be relying on memory? A good comment doesn't repeat WHAT the code does (the code already says that) — it explains WHY it was written this way. Java has the same idea with // and /* */; in QA teams, leaving a "why this sleep() is here" note next to a flaky-test workaround saves whoever tries to delete that line six months later days of head-scratching.` } },
      { type: 'text', content: { tr: "Java\'da // tek satır, /* */ çok satır yorum. Python\'da # tek satır, \"\"\" \"\"\" (docstring) çok satır yorum için kullanılır. Teknik terim değişmez ama sözdizimi farklı.", en: 'Java uses // for single-line and /* */ for multi-line comments. Python uses # for single-line and triple quotes """ for multi-line (docstrings).' } },
      { type: 'code', language: 'python', code: `# Single-line comment — Python ignores this
name = "Alice"  # Inline comment — also ignored

"""
Multi-line comment (docstring).
Often used to document functions and classes.
Python ignores this at runtime.
"""

def greet(name):
    """This is a function docstring — documents what greet() does."""
    return f"Hello, {name}!"` },
      { type: 'editor', lang: 'python', defaultCode: `# Try adding your own comments!
# This calculates a test pass rate

total_tests = 100       # How many tests were run
passed_tests = 87       # How many passed

pass_rate = (passed_tests / total_tests) * 100
print("Pass rate:", pass_rate, "%")`,
        expected: `Pass rate: 87.0 %` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Comments' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Tek satır yorum', en: 'Single-line comment' }, java: '// comment', python: '# comment' },
        { concept: { tr: 'Çok satır yorum', en: 'Multi-line comment' }, java: '/* comment */', python: '"""comment"""' },
        { concept: { tr: 'Dokümantasyon yorumu', en: 'Doc comment' }, java: '/** Javadoc */', python: '"""docstring"""' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da çok satırlı yorum için hangi sözdizimi kullanılır?", en: 'Which syntax creates a multi-line comment in Python?' }, options: [{ id: 'a', text: '/* ... */' }, { id: 'b', text: '// ...' }, { id: 'c', text: '"""..."""' }, { id: 'd', text: '#! ...' }], correct: 'c', explanation: { tr: "Python\'da üçlü tırnak (\"\"\" veya \'\'\'…\'\'\'\') docstring / çok satır yorum için kullanılır.", en: "Triple quotes \"\"\" or \'\'\'\' create multi-line strings / docstrings. Python ignores them if not assigned." } ,
        retryQuestion: {
      "question": {
            "tr": "Python\\'da kod içerisinde geçici olarak devre dışı bırakılan veya açıklama satırı olarak kullanılan yapı aşağıdakilerden hangisidir?",
            "en": "Which structure is used in Python to temporarily disable code or write comments?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "<!-- ... -->",
                        "en": "<!-- ... -->"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "/* ... */",
                        "en": "/* ... */"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "''' ... '''",
                        "en": "''' ... '''"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "@@ ... @@",
                        "en": "@@ ... @@"
                  }
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "Python'da üçlü tek tırnak (''') veya üçlü çift tırnak (\"\"\") çok satırlı açıklamalar veya docstring oluşturmak için tercih edilir.",
            "en": "In Python, triple single quotes (''') or triple double quotes (\"\"\") are preferred for creating multi-line comments or docstrings."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 3 — Variables
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Değişkenler', en: 'Variables' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🏷️', content: { tr: `Bir değişken, üzerine etiket yapıştırılmış bir kutu gibi — name = "Ali" dediğinde, "name" etiketli kutuya "Ali" koymuş olursun. Ama burada gerçek soru şu: Java'da o kutuyu açmadan önce kutunun TÜRÜNÜ söylemen gerekir (String name = "Ali") — Python'da neden gerekmiyor? Çünkü Python kutuyu açıp içine BAKAR, etiketi okumadan da ne olduğunu anlar. Bu hız kazandırır ama bir riski de getirir: aynı kutuya önce bir string, sonra bir sayı koyarsan Python hiç şikayet etmez — derleme zamanında değil, test ÇALIŞIRKEN patlar. QA otomasyonunda "AttributeError: 'int' object has no attribute 'strip'" hatasının kökü neredeyse her zaman budur: kutunun içinde sandığından FARKLI bir tür var.`, en: `A variable is a labeled box — write name = "Ali" and you've put "Ali" in a box labeled "name". But here's the real question: in Java, you must declare the box's TYPE before using it (String name = "Ali") — why doesn't Python ask for that? Because Python peeks INSIDE the box to figure out what's there, instead of trusting a label. That's faster to write, but it carries a risk: put a string in that box today and a number tomorrow, and Python won't complain — not at compile time, but mid-test, when it actually breaks. In QA automation, the root cause behind "AttributeError: 'int' object has no attribute 'strip'" is almost always exactly this: the box held a DIFFERENT type than you assumed.` } },
      { type: 'text', content: { tr: "Java\'da değişken tipi açıkça yazılır: int x = 5. Python\'da sadece x = 5 yazılır — Python tipi otomatik anlar. Bu \"dinamik tipleme\" olarak adlandırılır.", en: 'Java requires explicit type: int x = 5. Python just needs x = 5 — the type is inferred automatically. This is called dynamic typing.' } },
      { type: 'code', language: 'python', code: `# Python Variables — no type declaration needed
name = "Alice"          # str (string)
age = 25                # int (integer)
score = 98.5            # float
is_active = True        # bool
nothing = None          # None (Java: null)

# Multiple assignment
x, y, z = 1, 2, 3      # Assign multiple at once

# Same value to multiple variables
a = b = c = 0

# Type can change (dynamic typing)
x = 10                  # int
x = "hello"             # now str — valid in Python!

# Check type
print(type(name))       # <class 'str'>
print(type(age))        # <class 'int'>` },
      { type: 'editor', lang: 'python', defaultCode: `# Experiment with variables
test_name = "Login Test"
passed = True
duration_ms = 234
error_count = 0

print("Test:", test_name)
print("Passed:", passed)
print("Duration:", duration_ms, "ms")
print("Errors:", error_count)
print("Type of passed:", type(passed))`,
        expected: `Test: Login Test
Passed: True
Duration: 234 ms
Errors: 0
Type of passed: <class 'bool'>` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Variables' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'int değişken', en: 'Integer variable' }, java: 'int x = 5;', python: 'x = 5' },
        { concept: { tr: 'String değişken', en: 'String variable' }, java: 'String s = "hi";', python: 's = "hi"' },
        { concept: { tr: 'Null değer', en: 'Null value' }, java: 'String s = null;', python: 's = None' },
        { concept: { tr: 'Tip kontrolü', en: 'Type check' }, java: 'x instanceof Integer', python: 'type(x) == int  or  isinstance(x, int)' },
        { concept: { tr: 'Sabit (const)', en: 'Constant' }, java: 'final int MAX = 100;', python: 'MAX = 100  # convention: ALL_CAPS' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da bir değişkenin tipini öğrenmek için hangi fonksiyon kullanılır?", en: 'Which function checks the type of a variable in Python?' }, options: [{ id: 'a', text: 'typeof(x)' }, { id: 'b', text: 'x.getClass()' }, { id: 'c', text: 'type(x)' }, { id: 'd', text: 'datatype(x)' }], correct: 'c', explanation: { tr: "type(x) Python\'ın yerleşik fonksiyonudur. isinstance(x, int) ise miras (inheritance) dahil kontrol eder.", en: "type(x) is Python\'s built-in. isinstance(x, int) also works and checks inheritance." } ,
        retryQuestion: {
      "question": {
            "tr": "Bir Python değişkeninin sınıfını (veri tipini) öğrenmek için en yaygın kullanılan yöntem nedir?",
            "en": "What is the most common method to determine the class (data type) of a Python variable?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "x.type()",
                        "en": "x.type()"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "get_type(x)",
                        "en": "get_type(x)"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "type(x)",
                        "en": "type(x)"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "is_instance(x)",
                        "en": "is_instance(x)"
                  }
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "Python'da bir değişkenin türünü doğrudan döndürmek için type() yerleşik fonksiyonu kullanılır.",
            "en": "The built-in type() function is used in Python to directly return the type of a variable."
      }
}
},
      {
        type: 'python-memory-visual',
        titleEn: 'Memory Model — All Basic Types Side by Side',
        titleTr: 'Bellek Modeli — Temel Tipler Yan Yana',
        variables: [
          { name: 'name', value: 'Alice', type: 'str', desc: 'Text / String', descTr: 'Metin / String' },
          { name: 'age', value: 25, type: 'int', desc: 'Whole number', descTr: 'Tam sayı' },
          { name: 'score', value: 98.5, type: 'float', desc: 'Decimal number', descTr: 'Ondalıklı sayı' },
          { name: 'is_qa', value: 'True', type: 'bool', desc: 'True / False', descTr: 'Doğru / Yanlış' },
          { name: 'error', value: 'None', type: 'None', desc: 'Java null', descTr: 'Java null karşılığı' },
        ],
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 4 — Data Types
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Veri Tipleri', en: 'Data Types' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🗂️', content: { tr: `Veri tipleri, bir mutfaktaki farklı çekmece türleri gibi: çatal-bıçak çekmecesine bardak koymazsın, baharat rafına tencere koymazsın — her şeyin "doğru yeri" var. Java'da bu ayrım sıkı bir kuraldır: int çekmecesi sadece tam sayı alır, derleyici buna izin VERMEZ. Python'da ise her şey aslında bir "nesne" — yani aynı çekmece sistemi var ama kilit yok. Şunu düşün: bu özgürlük mü, yoksa risk mi? İkisi de — hızlı prototip yazmanı sağlar ama bir API'den gelen "200" (string) ile 200 (sayı) arasındaki farkı fark etmezsen, test sonucun yanlış "PASS" verebilir. QA mühendisinin işi tam burada başlıyor: veri TÜRÜNÜ varsaymak yerine kontrol etmek.`, en: `Data types are like different drawer types in a kitchen: you don't put glasses in the cutlery drawer, you don't put pots on the spice rack — everything has its "right place." In Java this separation is a strict rule: the int drawer only accepts whole numbers, and the compiler simply won't allow otherwise. In Python, everything is technically an object — so the same drawer system exists, just without a lock. So which is it — freedom or risk? Both: it lets you prototype fast, but if you don't notice the difference between "200" (a string) coming back from an API and 200 (a number), your test can report a false "PASS". This is exactly where a QA engineer's real job begins: checking the data's TYPE instead of assuming it.` } },
      { type: 'text', content: { tr: "Java\'da primitive tipler (int, double, boolean) ve Object tipleri ayrıdır. Python\'da her şey bir object\'tir — int, str, list, dict hepsi birer sınıf örneğidir.", en: 'Java separates primitives (int, double, boolean) from Objects. In Python, everything is an object — int, str, list, dict are all class instances.' } },
      { type: 'table', headers: [{ tr: 'Python Tipi', en: 'Python Type' }, { tr: 'Örnek', en: 'Example' }, { tr: 'Java Karşılığı', en: 'Java Equivalent' }, { tr: 'Değiştirilebilir mi?', en: 'Mutable?' }], rows: [
        ['str', '"hello"', 'String', { tr: 'Hayır', en: 'No' }],
        ['int', '42', 'int / Integer', { tr: 'Hayır', en: 'No' }],
        ['float', '3.14', 'double / Double', { tr: 'Hayır', en: 'No' }],
        ['bool', 'True / False', 'boolean', { tr: 'Hayır', en: 'No' }],
        ['list', '[1, 2, 3]', 'ArrayList<T>', { tr: 'Evet', en: 'Yes' }],
        ['tuple', '(1, 2, 3)', 'List.of()', { tr: 'Hayır', en: 'No' }],
        ['dict', '{"a": 1}', 'HashMap<K,V>', { tr: 'Evet', en: 'Yes' }],
        ['set', '{1, 2, 3}', 'HashSet<T>', { tr: 'Evet', en: 'Yes' }],
        ['NoneType', 'None', 'null', '-'],
      ]},
      { type: 'editor', lang: 'python', defaultCode: `# Explore Python data types
x = 42              # int
y = 3.14            # float
s = "hello"         # str
b = True            # bool
lst = [1, 2, 3]     # list
tpl = (1, 2)        # tuple
d = {"key": "val"}  # dict
st = {1, 2, 3}      # set

for var in [x, y, s, b, lst, tpl, d, st]:
    print(type(var).__name__, ":", var)`,
        expected: `int : 42
float : 3.14
str : hello
bool : True
list : [1, 2, 3]
tuple : (1, 2)
dict : {'key': 'val'}
set : {1, 2, 3}` },
      { type: 'quiz', question: { tr: "Python\'da hangi veri tipi değiştirilemez (immutable)?", en: 'Which Python data type is immutable (cannot be changed after creation)?' }, options: [{ id: 'a', text: 'list' }, { id: 'b', text: 'dict' }, { id: 'c', text: 'tuple' }, { id: 'd', text: 'set' }], correct: 'c', explanation: { tr: "Tuple immutable\'dır — oluşturduktan sonra eleman ekleyip çıkaramazsınız. Java\'daki List.of() gibi.", en: "Tuples are immutable — you cannot add or remove elements after creation. Like Java\'s List.of()." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da aşağıdakilerden hangisi değiştirilebilir (mutable) bir veri tipidir?",
            "en": "Which of the following Python data types is mutable (can be changed after creation)?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "str"
            },
            {
                  "id": "b",
                  "text": "list"
            },
            {
                  "id": "c",
                  "text": "tuple"
            },
            {
                  "id": "d",
                  "text": "frozenset"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Listeler mutable'dır; yani indeksleme yoluyla elemanları güncelleyebilir, yeni elemanlar ekleyebilir veya çıkarabilirsiniz.",
            "en": "Lists are mutable, meaning you can update elements, add new items, or remove them using indexing and built-in methods."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 5 — Numbers
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Sayılar', en: 'Numbers' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🔢', content: { tr: `Java'da int'in bir tavanı var — yaklaşık 2 milyarı geçince taşar (overflow), tıpkı bir bardağın belli bir hacme kadar su tutması gibi. Python'da int sınırsız büyüyebilir, hafıza yettiği kadar — sanki bardağın değil de elastik bir balonun suyunu döküyorsun. Peki bu "bedava" mı? Hayır: o esneklik, çok büyük sayılarla işlem yaparken Python'u Java'dan daha yavaş yapabilir, çünkü her büyük sayı için ekstra hafıza yönetimi gerekir. Bir de float (ondalıklı) var — ve burada gerçek bir tuzak gizli: 0.1 + 0.2 hiçbir dilde tam olarak 0.3 vermez (ikili sayı sistemi yüzünden). Bir test "0.1+0.2 == 0.3" diye assert ederse, rastgele görünen ama HER ZAMAN aynı sebepten kaynaklanan bir flaky test doğmuş olur.`, en: `Java's int has a ceiling — overflow around 2 billion, like a glass that can only hold so much water. Python's int can grow without limit, as long as memory allows — like pouring into a stretchy balloon instead of a fixed glass. Is that "free", though? No: that flexibility can make Python slower than Java for huge numbers, since every big number needs extra memory bookkeeping behind the scenes. Then there's float — and here's a real trap: 0.1 + 0.2 doesn't equal exactly 0.3 in ANY language (binary floating-point math), Python included. If a test asserts "0.1+0.2 == 0.3" directly, you've just created a flaky test that looks random but always fails for the exact same reason.` } },
      { type: 'text', content: { tr: "Java\'da int sınırlı büyüklüktedir (max ~2 milyar). Python\'da int sınırsız büyüyebilir — memory yettikçe. float ise Java\'daki double\'a eşdeğerdir.", en: "Java\'s int has a fixed limit (~2 billion). Python\'s int can grow infinitely — limited only by memory. Python\'s float is equivalent to Java\'s double." } },
      { type: 'code', language: 'python', code: `# Python Numbers
x = 10          # int
y = 3.14        # float
z = 2 + 3j      # complex

# Arithmetic operators
print(10 + 3)   # 13  — addition
print(10 - 3)   # 7   — subtraction
print(10 * 3)   # 30  — multiplication
print(10 / 3)   # 3.333... — true division (always float!)
print(10 // 3)  # 3   — floor division (Java: 10 / 3)
print(10 % 3)   # 1   — modulo
print(2 ** 10)  # 1024 — power (Java: Math.pow(2,10))

# Large numbers — Python handles them natively
big = 2 ** 100   # No overflow!
print(big)` },
      { type: 'editor', lang: 'python', defaultCode: `# Number calculations for QA
total = 250         # Total test cases
passed = 223
failed = total - passed
pass_rate = (passed / total) * 100

print("Total:", total)
print("Passed:", passed)
print("Failed:", failed)
print(f"Pass rate: {pass_rate:.1f}%")  # 1 decimal place
print("Is 100% pass:", pass_rate == 100)`,
        expected: `Total: 250
Passed: 223
Failed: 27
Pass rate: 89.2%
Is 100% pass: False` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Numbers' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Tam bölme', en: 'Integer division' }, java: '10 / 3  // = 3', python: '10 // 3  # = 3' },
        { concept: { tr: 'Gerçek bölme', en: 'True division' }, java: '10.0 / 3  // = 3.333', python: '10 / 3  # = 3.333 (always!)' },
        { concept: { tr: 'Üs alma', en: 'Power' }, java: 'Math.pow(2, 10)', python: '2 ** 10' },
        { concept: { tr: 'Sınırsız int', en: 'Unlimited int' }, java: 'BigInteger', python: 'int (built-in, unlimited)' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da 10 / 3 ifadesinin sonucu nedir?", en: 'What does 10 / 3 return in Python?' }, options: [{ id: 'a', text: '3' }, { id: 'b', text: '3.333...' }, { id: 'c', text: '3.0' }, { id: 'd', text: 'Error' }], correct: 'b', explanation: { tr: "Python\'da / her zaman float döner (3.3333...). Tam bölme için // kullanılır ve 3 döner. Java\'dan büyük fark!", en: 'In Python, / always returns a float (3.3333...). Use // for integer division which returns 3. Big difference from Java!' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 7 // 2 işleminin sonucu nedir?",
            "en": "What is the result of 7 // 2 in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "3.5"
            },
            {
                  "id": "b",
                  "text": "3"
            },
            {
                  "id": "c",
                  "text": "4"
            },
            {
                  "id": "d",
                  "text": "2.5"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "// operatörü tam bölme (floor division) yapar ve sonucun ondalık kısmını atarak en yakın küçük tam sayıya yuvarlar.",
            "en": "The // operator performs floor division and discards the fractional part, returning the largest integer less than or equal to the result."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 6 — Casting
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Casting (Tip Dönüşümü)', en: 'Casting (Type Conversion)' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🔄', content: { tr: `Casting, suyu buza çevirmek gibi: madde (H₂O) aynı kalır, sadece ŞEKLİ değişir. "5" (string) ile 5 (int) aynı bilgiyi taşır ama biri matematik yapamaz, diğeri yapar — int("5") tam olarak bu dönüşümü yapar. Şimdi şunu düşün: bir API'den gelen response her zaman JSON, yani her sayı sana STRING olarak gelir. "retries": "3" yazan bir config'i int() ile çevirmeyi unutursan, Python "3" + 1 işlemini hata vermeden "31" yapar (string birleştirme!) — sayısal toplama hiç gerçekleşmez. Java'da bu hata derleme anında yakalanır; Python'da test ÇALIŞIRKEN, belki de production'da farkına varırsın. Casting'i atlamak, en sinsi QA bug'larından birinin kaynağıdır.`, en: `Casting is like turning water into ice: the substance (H₂O) stays the same, only its SHAPE changes. "5" (a string) and 5 (an int) carry the same information, but only one of them can do math — int("5") performs exactly that conversion. Now consider this: an API response is always JSON, which means every number arrives as a STRING. Forget to cast a config value like "retries": "3" with int(), and Python will silently turn "3" + 1 into "31" (string concatenation!) instead of raising an error — no numeric addition ever happens. Java would catch this mistake at compile time; in Python, you find out while the test is RUNNING — or worse, in production. Skipping a cast is the root of some of the sneakiest QA bugs out there.` } },
      { type: 'code', language: 'python', code: `# Python Casting — converting between types
x = int("5")         # str → int  : 5
y = float(5)         # int → float: 5.0
z = str(3.14)        # float → str: "3.14"
b = bool(0)          # int → bool : False
b2 = bool("hello")   # str → bool : True  (non-empty = True)
b3 = bool("")        # str → bool : False (empty = False)

# Common in QA: reading CSV/JSON data
csv_value = "1500"   # From a CSV file — it\'s a string!
count = int(csv_value)
print(count * 2)     # 3000 — now we can do math

# Truthy / Falsy values
print(bool(0))       # False
print(bool(1))       # True
print(bool([]))      # False (empty list)
print(bool([1,2]))   # True  (non-empty list)` },
      { type: 'editor', lang: 'python', defaultCode: `# Casting exercise
age_str = "25"        # From user input — always a string!
age_int = int(age_str)
print("Age as string:", age_str, type(age_str).__name__)
print("Age as int:", age_int, type(age_int).__name__)
print("Next year:", age_int + 1)

# Truthy/Falsy
values = [0, 1, "", "hello", [], [1,2], None]
for v in values:
    print(f"bool({repr(v)}) = {bool(v)}")`,
        expected: `Age as string: 25 str
Age as int: 25 int
Next year: 26
bool(0) = False
bool(1) = True
bool('') = False
bool('hello') = True
bool([]) = False
bool([1, 2]) = True
bool(None) = False` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Casting' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'String → int', en: 'String to int' }, java: 'Integer.parseInt("5")', python: 'int("5")' },
        { concept: { tr: 'int → String', en: 'int to String' }, java: 'String.valueOf(5)', python: 'str(5)' },
        { concept: { tr: 'int → double', en: 'int to float' }, java: '(double) 5', python: 'float(5)' },
        { concept: { tr: 'Herhangi → bool', en: 'Anything to bool' }, java: '(boolean) — limited', python: 'bool(x) — all values castable' },
      ]},
      { type: 'quiz', question: { tr: 'int("3.14") ifadesi ne döner?', en: 'What does int("3.14") return in Python?' }, options: [{ id: 'a', text: '3' }, { id: 'b', text: '3.14' }, { id: 'c', text: 'ValueError' }, { id: 'd', text: '0' }], correct: 'c', explanation: { tr: "int() doğrudan ondalıklı string\'i çeviremez. Önce float(\"3.14\"), sonra int() kullanmalısınız: int(float(\"3.14\")) = 3", en: 'int() cannot directly convert a decimal string. Use int(float("3.14")) = 3. Direct int("3.14") raises ValueError.' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da float(\"on\") ifadesi nasıl bir sonuç üretir?",
            "en": "What happens when you execute float(\"on\") in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "0.0"
            },
            {
                  "id": "b",
                  "text": "0"
            },
            {
                  "id": "c",
                  "text": "ValueError"
            },
            {
                  "id": "d",
                  "text": "None"
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "float() fonksiyonu, sadece sayısal karakterler içeren string'leri çevirebilir. \"on\" gibi sayısal değer ifade etmeyen bir string geçildiğinde ValueError hatası alınır.",
            "en": "The float() function can only convert strings that represent numeric values. Passing a non-numeric string like \"on\" results in a ValueError."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 7 — Strings
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'String\'ler (Metinler)', en: 'Strings' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '📝', content: { tr: `Bir string'i, üzerine dizilmiş boncuklardan oluşan bir kolye gibi düşün — her boncuk (karakter) sırayla durur ve numarasıyla (index) çağrılabilir. Şimdi şunu sor: neden Python "string1 + string2" yazınca onları YAPIŞTIRIR ama "string1 - string2" yazınca hata verir? Çünkü "+" boncukları art arda dizmek demek (mantıklı), ama bir koleden boncuk "çıkarmak" tanımsız bir işlem (hangi boncuğu çıkaracaksın, nereden?). Java'da String immutable'dır — bir String'i "değiştirdiğinde" aslında YENİ bir String oluşur, eski hafızada durur. Python'da da aynı: s += "x" yazdığında s'in kendisi değişmez, Python yeni bir string yaratıp etiketi ona taşır. QA'de bu, döngü içinde string birleştirmenin (binlerce gizli kopya oluşturarak) neden yavaş olduğunu açıklar.`, en: `Think of a string as a necklace strung with beads — each bead (character) sits in order and can be called by its number (index). Now ask: why does "string1 + string2" glue them together but "string1 - string2" throws an error? Because "+" means lining beads up one after another (that makes sense), but "subtracting" from a necklace is undefined — which bead, from where? In Java, String is immutable — "modifying" a String actually creates a brand NEW String, while the old one sits in memory. Python works the same way: writing s += "x" doesn't change s itself — Python builds a new string and moves the label onto it. In QA, this is exactly why concatenating strings inside a loop quietly creates thousands of hidden copies and slows things down.` } },
      { type: 'text', content: { tr: "Java\'da String.charAt(), substring(), indexOf() gibi metodlar kullanılır. Python\'da aynı işler için daha kısa ve okunabilir sözdizimi var: s[0], s[1:5], \"hello\" in s gibi.", en: 'Java uses String.charAt(), substring(), indexOf(). Python has shorter, more readable syntax: s[0], s[1:5], "hello" in s.' } },
      { type: 'code', language: 'python', code: `# Python Strings
s = "Hello, World!"

# Access characters
print(s[0])         # H  (first character)
print(s[-1])        # !  (last character)

# Slicing  [start:stop:step]
print(s[0:5])       # Hello
print(s[7:])        # World!
print(s[:5])        # Hello
print(s[::2])       # Hlo ol!  (every 2nd char)
print(s[::-1])      # !dlroW ,olleH  (reversed!)

# String methods
print(s.upper())       # HELLO, WORLD!
print(s.lower())       # hello, world!
print(s.replace("World", "Python"))  # Hello, Python!
print(s.split(", "))   # ['Hello', 'World!']
print(len(s))          # 13

# f-strings (most modern — use this!)
name = "Alice"
age = 30
print(f"Name: {name}, Age: {age}")       # Python 3.6+
print(f"Next year: {age + 1}")           # Can do math inside!` },
      { type: 'editor', lang: 'python', defaultCode: `# String operations for QA
url = "https://automationexercise.com/api/users"
method = "GET"
status = 200

# f-string log message
print(f"[{method}] {url} → {status}")

# String methods
print("Upper:", url.upper())
print("Contains 'api':", "api" in url)
print("Split path:", url.split("/"))
print("Starts with https:", url.startswith("https"))
print("Replace:", url.replace("api", "v2"))`,
        expected: `[GET] https://automationexercise.com/api/users → 200
Upper: HTTPS://AUTOMATIONEXERCISE.COM/API/USERS
Contains 'api': True
Split path: ['https:', '', 'automationexercise.com', 'api', 'users']
Starts with https: True
Replace: https://automationexercise.com/v2/users` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Strings' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'İlk karakter', en: 'First character' }, java: 's.charAt(0)', python: 's[0]' },
        { concept: { tr: 'Alt string', en: 'Substring' }, java: 's.substring(0,5)', python: 's[0:5]' },
        { concept: { tr: 'Büyük harf', en: 'To upper' }, java: 's.toUpperCase()', python: 's.upper()' },
        { concept: { tr: 'İçeriyor mu?', en: 'Contains?' }, java: 's.contains("x")', python: '"x" in s' },
        { concept: { tr: 'Parçala', en: 'Split' }, java: 's.split(",")', python: 's.split(",")' },
        { concept: { tr: 'Format (modern)', en: 'String format' }, java: 'String.format("Hi %s", name)', python: 'f"Hi {name}"' },
      ]},
      { type: 'quiz', question: { tr: '"Hello"[::-1] ifadesi ne döner?', en: 'What does "Hello"[::-1] return?' }, options: [{ id: 'a', text: 'Hello' }, { id: 'b', text: 'olleH' }, { id: 'c', text: 'H' }, { id: 'd', text: 'Error' }], correct: 'b', explanation: { tr: "[::-1] slice\'ı stringi tersine çevirir. -1 adım = sondan başa gider. Bu Python\'a özgü çok kullanışlı bir trick.", en: '[::-1] reverses the string. Step -1 means go backwards. This is a very Pythonic trick with no Java equivalent.' } ,
        retryQuestion: {
      "question": {
            "tr": "'Python'[::-2] ifadesi ne döner?",
            "en": "What does 'Python'[::-2] return?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "no"
            },
            {
                  "id": "b",
                  "text": "nhy"
            },
            {
                  "id": "c",
                  "text": "nht"
            },
            {
                  "id": "d",
                  "text": "Pyth"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Slicing'de -2 adımı, stringi sondan başa doğru her iki karakterde bir seçer. 'n', 'h', 'y' karakterlerini alır.",
            "en": "The -2 step in slicing iterates backwards, skipping every second character. It selects 'n', 'h', and 'y'."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 8 — Booleans
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Boolean\'lar', en: 'Booleans' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '✅', content: { tr: `Boolean, bir ışık anahtarı gibi — ya açık ya kapalı, ara hâl yok. "Test geçti mi?" sorusunun cevabı tam olarak budur: True ya da False. Ama Python'da gizli bir kural var ki burada gerçekten düşünmen gerekiyor: boş bir liste ([]), 0 sayısı ve None — hiçbiri "False" YAZILMADIĞI halde if koşulunda False gibi davranır ("truthy/falsy"). Java'da böyle bir şey YOKTUR — if (myList) yazamazsın, derleyici izin vermez, sadece if (myList.size() > 0) çalışır. Peki Python neden buna izin veriyor? Çünkü "if results:" yazmak, "if len(results) > 0:" yazmaktan daha kısa VE daha "Pythonic" sayılıyor. Riski ne? "if response:" yazıp, response'un aslında 0 (geçerli bir HTTP status kodu olmasa da) değerini taşıdığını fark etmemek — sessizce yanlış dala girersin.`, en: `A Boolean is like a light switch — on or off, no in-between. "Did the test pass?" has exactly that kind of answer: True or False. But Python hides a rule here that actually deserves real thought: an empty list ([]), the number 0, and None all behave as False inside an if condition — without ever literally being False ("truthy/falsy"). Java has NOTHING like this — you can't write if (myList), the compiler won't allow it; only if (myList.size() > 0) works. So why does Python allow it? Because "if results:" is shorter — and considered more "Pythonic" — than "if len(results) > 0:". The risk? Writing "if response:" without noticing response might actually hold 0 (even if that's not a valid HTTP status), and silently sliding into the wrong branch.` } },
      { type: 'text', content: { tr: "Java\'da boolean küçük harfle (true/false) yazılır. Python\'da büyük harfle (True/False). Ayrıca Python\'da her değer True ya da False gibi davranır — boş liste, 0, None hepsi False sayılır.", en: 'Java writes boolean lowercase (true/false). Python uses uppercase (True/False). Python also has "truthy/falsy" — empty list, 0, None all behave as False.' } },
      { type: 'code', language: 'python', code: `# Python Booleans
print(True)          # True
print(False)         # False
print(10 > 5)        # True
print(10 == 5)       # False

# Comparison operators return bool
x = 5
print(x == 5)   # True   (equal)
print(x != 3)   # True   (not equal)
print(x > 3)    # True   (greater than)
print(x >= 5)   # True   (greater or equal)

# Logical operators (Python uses words, not symbols!)
print(True and False)    # False  (Java: &&)
print(True or False)     # True   (Java: ||)
print(not True)          # False  (Java: !)

# Truthy / Falsy
print(bool(0))      # False
print(bool(1))      # True
print(bool(""))     # False — empty string
print(bool("hi"))   # True  — non-empty string
print(bool([]))     # False — empty list
print(bool(None))   # False — None is always falsy` },
      { type: 'editor', lang: 'python', defaultCode: `# QA Boolean checks
test_passed = True
response_time = 120   # ms
expected_time = 200   # ms

is_fast = response_time < expected_time
print("Test passed:", test_passed)
print("Is fast:", is_fast)
print("Both OK:", test_passed and is_fast)

# Truthiness check
errors = []  # empty list
if not errors:
    print("No errors — all clear!")
else:
    print("Errors found:", errors)`,
        expected: `Test passed: True
Is fast: True
Both OK: True
No errors — all clear!` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Booleans' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Boolean değerleri', en: 'Boolean values' }, java: 'true, false', python: 'True, False (capital!)' },
        { concept: { tr: 'VE operatörü', en: 'AND operator' }, java: '&&', python: 'and' },
        { concept: { tr: 'VEYA operatörü', en: 'OR operator' }, java: '||', python: 'or' },
        { concept: { tr: 'DEĞİL operatörü', en: 'NOT operator' }, java: '!', python: 'not' },
        { concept: { tr: 'Falsy değerler', en: 'Falsy values' }, java: 'false, null only', python: 'False, None, 0, "", [], {}, ()' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da bool([]) ifadesi ne döner?", en: 'What does bool([]) return in Python?' }, options: [{ id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: 'None' }, { id: 'd', text: 'Error' }], correct: 'b', explanation: { tr: "Boş liste False\'tur. Python\'da boş container\'lar ([], {}, (), set()), 0, None ve \"\" hepsi False sayılır.", en: 'Empty list is falsy. In Python: empty containers ([], {}, (), set()), 0, None, and "" are all False.' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da bool(0) ifadesi ne döner?",
            "en": "What does bool(0) return in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "True"
            },
            {
                  "id": "b",
                  "text": "False"
            },
            {
                  "id": "c",
                  "text": "0"
            },
            {
                  "id": "d",
                  "text": "Error"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da 0 değeri 'falsy' olarak kabul edilir. Bu nedenle bool(0) ifadesi False döndürür.",
            "en": "In Python, the integer 0 is considered 'falsy'. Therefore, the bool(0) expression returns False."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 9 — Operators
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: { tr: 'Operatörler', en: 'Operators' }, difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '⚙️', content: { tr: `Operatörler, okuldaki matematik sembollerinin (+, -, >, <) kod versiyonu — ama "and"/"or" gibi MANTIK operatörleri okulda görmediğin bir şey katıyor: birden fazla koşulu birleştirme gücü. Şunu kendine sor: "or" ile "and" arasındaki fark neden bir QA mühendisi için hayati? Çünkü "server_status == 'UP' or db_status == 'UP'" yazmak, SADECE BİRİNİN ayakta olmasını "her şey hazır" sayar — gerçekte ikisi de UP olmalı, yani doğru operatör "and"dı. Bu tek kelimelik fark, "ortam hazır" diyen ama gerçekte yarısı çökmüş bir sistemde test çalıştırmana yol açabilir. Java'daki && ve || mantığı birebir aynı; sadece sembol farklı, akıl yürütme aynı kalır.`, en: `Operators are the code version of the math symbols from school (+, -, >, <) — but LOGICAL operators like "and"/"or" add something school never covered: the power to combine multiple conditions. Ask yourself: why does the difference between "or" and "and" actually matter for a QA engineer? Because writing "server_status == 'UP' or db_status == 'UP'" treats JUST ONE service being up as "everything's ready" — when really both need to be UP, meaning "and" was the correct operator all along. That one-word difference can make your test run against a half-crashed system while reporting "environment ready." Java's && and || follow the exact same logic — only the symbols differ, the reasoning stays identical.` } },
      { type: 'code', language: 'python', code: `# Python Operators — complete reference

# Arithmetic
print(7 + 2)    # 9  (add)
print(7 - 2)    # 5  (subtract)
print(7 * 2)    # 14 (multiply)
print(7 / 2)    # 3.5 (divide — float)
print(7 // 2)   # 3  (floor divide — int)
print(7 % 2)    # 1  (modulo)
print(7 ** 2)   # 49 (power)

# Comparison (return True or False)
x = 5
print(x == 5)   # True  — equal to
print(x != 3)   # True  — not equal to
print(x > 3)    # True  — greater than
print(x < 10)   # True  — less than
print(x >= 5)   # True  — greater or equal
print(x <= 5)   # True  — less or equal

# Assignment operators (shorthand)
x = 10
x += 3    # x = x + 3  → 13
x -= 2    # x = x - 2  → 11
x *= 2    # x = x * 2  → 22

# Identity & Membership
print(x is None)         # False
print(5 in [1, 3, 5])    # True
print(7 not in [1, 3, 5])# True` },
      { type: 'editor', lang: 'python', defaultCode: `# Operator examples for QA
response_time = 150  # ms
threshold = 200      # ms SLA

# Arithmetic
margin = threshold - response_time
print("Margin:", margin, "ms")
print("50% of threshold:", threshold // 2)

# Comparison + logical
is_ok = response_time < threshold
is_critical = response_time >= threshold * 0.9
print("OK:", is_ok, "| Critical zone:", is_critical)

# Membership
allowed_methods = ["GET", "POST", "PUT", "DELETE"]
method = "PATCH"
print("Method allowed:", method in allowed_methods)`,
        expected: `Margin: 50 ms
50% of threshold: 100
OK: True | Critical zone: False
Method allowed: False` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Operators' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Üs alma', en: 'Power/Exponent' }, java: 'Math.pow(2, 8)', python: '2 ** 8' },
        { concept: { tr: 'Tam bölme', en: 'Floor division' }, java: '7 / 2  // = 3', python: '7 // 2  # = 3' },
        { concept: { tr: 'VE / VEYA / DEĞİL', en: 'AND / OR / NOT' }, java: '&& / || / !', python: 'and / or / not' },
        { concept: { tr: 'İçeriyor mu?', en: 'Contains check' }, java: 'list.contains(x)', python: 'x in list' },
        { concept: { tr: 'Referans eşitliği', en: 'Reference equality' }, java: '==', python: 'is' },
        { concept: { tr: 'Değer eşitliği', en: 'Value equality' }, java: '.equals()', python: '==' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da \"not in\" operatörü ne işe yarar?", en: 'What does the "not in" operator do in Python?' }, options: [{ id: 'a', text: { tr: 'Bir listeyi tersine çevirir', en: 'It reverses a list' } }, { id: 'b', text: { tr: 'Bir değerin bir dizide OLMADIĞINI kontrol eder', en: 'It checks if a value is NOT in a sequence' } }, { id: 'c', text: { tr: 'Bir listeden eleman siler', en: 'It removes an element from a list' } }, { id: 'd', text: { tr: '!= ile aynıdır', en: 'Same as !=' } }], correct: 'b', explanation: { tr: "\"not in\" bir değerin listede, string\'de ya da dict\'te OLMADIĞINI kontrol eder. Java\'da list.contains(x) == false ile eşdeğer.", en: "\"not in\" checks if a value is absent from a sequence. Equivalent to Java\'s !list.contains(x)." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 5 not in [1, 2, 3, 4] ifadesi ne döner?",
            "en": "What does 5 not in [1, 2, 3, 4] return in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "True",
                        "en": "True"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "False",
                        "en": "False"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "None",
                        "en": "None"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Hata",
                        "en": "Error"
                  }
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "'not in' operatörü, eleman listede bulunmadığında True döndürür. 5 değeri listede olmadığı için sonuç True'dur.",
            "en": "The 'not in' operator returns True if the element is not present in the sequence. Since 5 is not in the list, the result is True."
      }
}
},

      // Section quizzes (converted from open-ended interview questions —
      // mülakat-tarzı serbest cevap soruları sadece "Mülakat" sekmesinde olmalı,
      // bu yüzden burada çoktan seçmeli quiz formatına dönüştürüldü)
      { type: 'quiz', question: { tr: 'Python\'da bir değişkene önce x = 5 (int) sonra x = "hello" (string) atarsan ne olur?', en: 'What happens if you assign x = 5 (int) and then x = "hello" (string) to the same variable in Python?' }, options: [{ id: 'a', text: { tr: 'Java\'da olduğu gibi derleme hatası verir', en: 'It raises a compile error, like in Java' } }, { id: 'b', text: { tr: 'Python buna izin verir, x artık bir string olur', en: 'Python allows it, x is now a string' } }, { id: 'c', text: { tr: 'Program çalışma zamanında çöker', en: 'The program crashes at runtime' } }, { id: 'd', text: { tr: 'x hem int hem string olarak kalır', en: 'x stays both an int and a string' } }], correct: 'b', explanation: { tr: 'Python dinamik tipli bir dildir — değişken tipini siz belirtmezsiniz, Python çalışma zamanında anlar. x = 5 dersiniz, x int olur; x = "hello" derseniz, x artık str olur. Java\'da bu bir derleme hatası verirdi çünkü tip sabitlenir.', en: "Python is dynamically typed — you don't declare variable types, Python infers them at runtime. x = 5 makes x an int; x = \"hello\" makes it a str. In Java, this would be a compile error because the type is fixed." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 'y = 10.5' tanımladıktan hemen sonra 'y = [1, 2, 3]' ataması yaparsak ne gerçekleşir?",
            "en": "What happens if you define 'y = 10.5' and then immediately reassign 'y = [1, 2, 3]' in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Tip uyuşmazlığı nedeniyle hata alınır",
                        "en": "It raises a type mismatch error"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Python dinamik yapısı sayesinde y artık bir liste (list) olur",
                        "en": "Thanks to Python's dynamic nature, y becomes a list"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Değişkenin önceki tipi (float) korunur ve atama reddedilir",
                        "en": "The previous type (float) is preserved and the assignment is rejected"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Program derleme aşamasında hata verir",
                        "en": "The program fails at the compilation stage"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da değişkenler nesnelere referanstır, dolayısıyla bir değişkene farklı türde bir nesne atamak tamamen geçerli bir işlemdir. Python çalışma zamanında tip kontrolü yapar ve atanan yeni değerin türünü kabul eder.",
            "en": "In Python, variables are references to objects, so reassigning a variable to a different type of object is a perfectly valid operation. Python checks types at runtime and accepts the type of the newly assigned value."
      }
}
},
      { type: 'quiz', question: { tr: 'Python\'da bir değişkenin None olup olmadığını kontrol etmenin önerilen yolu hangisidir?', en: 'What is the recommended way to check if a Python variable is None?' }, options: [{ id: 'a', text: 'if x == None:' }, { id: 'b', text: 'if x is None:' }, { id: 'c', text: 'if x.equals(None):' }, { id: 'd', text: 'if None(x):' }], correct: 'b', explanation: { tr: 'None, Java\'daki null\'ın karşılığıdır. Karşılaştırma için == yerine "is" kullanılır çünkü None bir SINGLETON\'dır — "is None" kimlik (identity) kontrolü yapar, bu anlam ve performans açısından doğru olandır. Fonksiyon hiçbir şey dönmezse implicit olarak None döner.', en: 'None is Python\'s equivalent of Java\'s null. Use "is" instead of "==" for comparison because None is a SINGLETON — "is None" performs an identity check, which is the semantically and performance-correct choice. A function that returns nothing implicitly returns None.' } ,
        retryQuestion: {
      "question": {
            "tr": "Aşağıdakilerden hangisi Python PEP 8 standartlarına göre bir 'val' değişkeninin değerinin None olup olmadığını kontrol etmek için en doğru sözdizimidir?",
            "en": "Which of the following is the most idiomatic Python syntax according to PEP 8 to check if a 'val' variable is None?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "if val == None:"
            },
            {
                  "id": "b",
                  "text": "if val is None:"
            },
            {
                  "id": "c",
                  "text": "if val.is_null():"
            },
            {
                  "id": "d",
                  "text": "if None == val:"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da 'None' tekil (singleton) bir nesnedir. 'is None' ifadesi, nesnenin kimliğini kontrol eder ve tercih edilen yöntemdir. '== None' kullanımı ise teknik olarak çalışsa da Pythonic bir yaklaşım değildir.",
            "en": "In Python, 'None' is a singleton object. 'is None' checks the identity of the object and is the preferred, idiomatic way. Using '== None' technically works but is not considered Pythonic."
      }
}
},
      { type: 'quiz', question: { tr: 'Python\'da iki değişkenin AYNI bellek nesnesini işaret edip etmediğini (değer eşitliği değil, kimlik eşitliği) kontrol etmek için hangi operatör kullanılır?', en: 'Which operator checks whether two Python variables point to the EXACT SAME object in memory (identity, not value equality)?' }, options: [{ id: 'a', text: '==' }, { id: 'b', text: 'is' }, { id: 'c', text: '.equals()' }, { id: 'd', text: 'compareTo()' }], correct: 'b', explanation: { tr: '"==" değer eşitliğini kontrol eder. "is" ise kimlik (identity) eşitliğini kontrol eder — aynı bellek nesnesi mi? None, True, False için "is" kullanılır. Sayılar ve string\'ler için "==" kullanılır. Java\'daki == (referans) → Python\'da is; Java\'daki .equals() → Python\'da ==.', en: '"==" checks value equality. "is" checks identity — are they the same object in memory? Use "is" for None, True, False. Use "==" for numbers and strings. Java\'s == (reference) maps to Python\'s is; Java\'s .equals() maps to Python\'s ==.' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da iki değişkenin bellekte aynı nesne olup olmadığını sorgulamak için kullanılan operatör hangisidir?",
            "en": "Which operator is used in Python to query if two variables refer to the same object in memory?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "=="
            },
            {
                  "id": "b",
                  "text": "is"
            },
            {
                  "id": "c",
                  "text": "match"
            },
            {
                  "id": "d",
                  "text": "==="
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "'is' operatörü nesne kimliğini (id) karşılaştırırken, '==' operatörü nesne değerlerini karşılaştırır. Aynı bellek konumuna işaret edip etmediklerini anlamak için her zaman 'is' operatörü kullanılmalıdır.",
            "en": "The 'is' operator compares object identity (id), while the '==' operator compares object values. The 'is' operator should always be used to determine if they point to the same location in memory."
      }
}
},
      { type: 'quiz', question: { tr: 'QA otomasyon kodunda `if errors:` yazmak (errors boş bir liste olduğunda False, dolu olduğunda True), Java\'daki hangi kontrolün kısayoludur?', en: 'In QA automation code, writing `if errors:` (False when errors is an empty list, True when non-empty) is shorthand for which Java check?' }, options: [{ id: 'a', text: { tr: 'if (errors == null)', en: 'if (errors == null)' } }, { id: 'b', text: { tr: 'if (errors != null && !errors.isEmpty())', en: 'if (errors != null && !errors.isEmpty())' } }, { id: 'c', text: { tr: 'if (errors.size() > 0)', en: 'if (errors.size() > 0)' } }, { id: 'd', text: { tr: 'try { } catch bloğu', en: 'a try { } catch block' } }], correct: 'b', explanation: { tr: 'Herhangi bir Python değeri bool\'a dönüştürülebilir (truthy/falsy). 0, None, "", [], {}, () False\'tur; geri kalanlar True\'dur. "if errors:" hem null kontrolünü hem "boş değil mi" kontrolünü tek satırda yapar — Java\'daki "if (errors != null && !errors.isEmpty())" yerine çok daha kısadır.', en: 'Any Python value can be coerced to a bool (truthy/falsy). 0, None, "", [], {}, () are False; everything else is True. "if errors:" combines a null check AND a "not empty" check in one line — much shorter than Java\'s "if (errors != null && !errors.isEmpty())".' } ,
        retryQuestion: {
      "question": {
            "tr": "QA otomasyon kodunda bir dictionary'nin dolu olup olmadığını kontrol etmek için kullanılan `if data:` yapısı, Java'daki hangi ifadeye eşdeğerdir?",
            "en": "In QA automation code, the `if data:` construct used to check if a dictionary is not empty is equivalent to which Java expression?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "if (data != null)",
                        "en": "if (data != null)"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "if (data != null && !data.isEmpty())",
                        "en": "if (data != null && !data.isEmpty())"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "if (data.size() == 0)",
                        "en": "if (data.size() == 0)"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "if (data instanceof Map)",
                        "en": "if (data instanceof Map)"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da boş bir koleksiyon (liste, sözlük, küme) 'falsy' olarak değerlendirilir. 'if data:' ifadesi, hem değişkenin None olmadığını hem de koleksiyonun en az bir elemana sahip olduğunu doğrular. Bu, Java'da hem null kontrolü hem de isEmpty() kontrolü gerektiren durumun kısaltılmış halidir.",
            "en": "In Python, empty collections (lists, dicts, sets) are 'falsy'. The expression 'if data:' verifies both that the variable is not None and that the collection contains at least one item. This is the shorthand for the Java requirement to perform both null and isEmpty() checks."
      }
}
},
    ],
  },

  // ── 3. INTERMEDIATE ─────────────────────────────────────────────────────────
  {
    title: '🟡 Intermediate Python',
    blocks: [

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 10 — Lists
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Lists', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🛒', content: { tr: `Bir liste, numaralandırılmış bir alışveriş listesi gibi — her madde bir sırada durur, istediğin maddeyi numarasıyla (index) çağırabilirsin. Java'da bu işi ArrayList<String> yapar — ama "generic" tip yazman, import etmen, kapasiteyi düşünmen gerekir. Python'da [1, 2, 3] yazman yeterli. Bu basitlik nereden geliyor? Python listesi farklı TÜRLERİ aynı anda tutabilir ([1, "iki", True] geçerli!) — Java'nın type-safety'sinden feragat ediyor, karşılığında hız ve esneklik alıyorsun. Peki bunun QA'deki bedeli ne? Bir fonksiyon "test_ids listesi" bekliyorsa ama biri yanlışlıkla içine bir sayı yerine string koyarsa, Python bunu çalışana kadar fark etmez — Java'da derleyici seni anında durdururdu.`, en: `A list is like a numbered shopping list — each item sits in order, and you can call any item by its number (index). In Java, ArrayList<String> does this job — but you need to write a generic type, import it, and think about capacity upfront. In Python, [1, 2, 3] is enough. Where does that simplicity come from? A Python list can hold mixed TYPES at once ([1, "two", True] is valid!) — it trades away Java's type-safety in exchange for speed and flexibility. So what's the cost in QA? If a function expects a "list of test IDs" but someone accidentally slips in a number where a string belonged, Python won't notice until it actually runs — Java's compiler would have stopped you instantly.` } },
      { type: 'text', content: { tr: "Java\'daki ArrayList\'in karşılığı Python\'daki list\'tir. Ama hiçbir import gerekmez, generic tip yazmak gerekmez. [1, 2, 3] yeterli. Farklı tipte elemanlar da tutabilir.", en: "Python list is Java\'s ArrayList. No import needed, no generic types. [1, 2, 3] is all you need. Lists can hold mixed types." } },
      { type: 'code', language: 'python', code: `# Python Lists — most used data structure
tests = ["login", "checkout", "search"]  # Create

# Access
print(tests[0])      # "login"  (first)
print(tests[-1])     # "search" (last)
print(tests[1:])     # ["checkout", "search"] (slice)

# Modify
tests.append("register")    # Add to end
tests.insert(1, "cart")     # Insert at index 1
tests.remove("search")      # Remove by value
popped = tests.pop()        # Remove & return last
tests[0] = "LOGIN"          # Change element

# Info
print(len(tests))           # Count elements
print("login" in tests)     # Membership check
tests.sort()                # Sort in place
tests.reverse()             # Reverse in place

# Iterate
for test in tests:
    print("-", test)` },
      { type: 'editor', lang: 'python', defaultCode: `# Working with test case lists
failed_tests = ["test_login", "test_checkout", "test_payment"]
print("Failed tests:", len(failed_tests))

# Add a new failure
failed_tests.append("test_search")
print("After append:", failed_tests)

# Check if specific test failed
if "test_login" in failed_tests:
    print("ALERT: Login test failed!")

# Sort and print
failed_tests.sort()
print("Sorted:", failed_tests)

# Remove resolved test
failed_tests.remove("test_checkout")
print("After fix:", failed_tests)`,
        expected: `Failed tests: 3
After append: ['test_login', 'test_checkout', 'test_payment', 'test_search']
ALERT: Login test failed!
Sorted: ['test_checkout', 'test_login', 'test_payment', 'test_search']
After fix: ['test_login', 'test_payment', 'test_search']` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Lists' }, columns: ['Java (ArrayList)', 'Python (list)'], rows: [
        { concept: { tr: 'Oluştur', en: 'Create' }, java: 'new ArrayList<>()', python: '[]' },
        { concept: { tr: 'Ekle (sona)', en: 'Append (end)' }, java: 'list.add("x")', python: 'list.append("x")' },
        { concept: { tr: 'İndexle eriş', en: 'Access by index' }, java: 'list.get(0)', python: 'list[0]' },
        { concept: { tr: 'Boyut', en: 'Size' }, java: 'list.size()', python: 'len(list)' },
        { concept: { tr: 'İçeriyor mu?', en: 'Contains?' }, java: 'list.contains(x)', python: 'x in list' },
        { concept: { tr: 'Sırala', en: 'Sort' }, java: 'Collections.sort(list)', python: 'list.sort()' },
      ]},
      { type: 'quiz', question: { tr: 'tests = ["a","b","c"] ise tests[-1] ne döner?', en: 'If tests = ["a","b","c"], what does tests[-1] return?' }, options: [{ id: 'a', text: '"a"' }, { id: 'b', text: '"b"' }, { id: 'c', text: '"c"' }, { id: 'd', text: 'Error' }], correct: 'c', explanation: { tr: "Negatif index sondan sayar. -1 = son eleman, -2 = sondan ikinci. Java\'da bu doğrudan desteklenmez.", en: "Negative indices count from the end. -1 = last, -2 = second to last. Java doesn\'t support negative indexing." } ,
        retryQuestion: {
      "question": {
            "tr": "logs = ['info', 'warning', 'error'] verildiğinde, logs[-2] ifadesi neyi döndürür?",
            "en": "Given logs = ['info', 'warning', 'error'], what does the expression logs[-2] return?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "'info'"
            },
            {
                  "id": "b",
                  "text": "'warning'"
            },
            {
                  "id": "c",
                  "text": "'error'"
            },
            {
                  "id": "d",
                  "text": "None"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python listelerinde negatif indeksleme -1 ile en sondan başlar. -1 'error' değerine, -2 ise sondan ikinci olan 'warning' değerine karşılık gelir.",
            "en": "In Python lists, negative indexing starts from the end with -1. Therefore, -1 corresponds to 'error', and -2 corresponds to the second-to-last item, 'warning'."
      }
}
},
      {
        type: 'python-collection-visual',
        titleEn: 'List Operations — Try Append & Pop Live',
        titleTr: 'Liste İşlemleri — Append & Pop\'u Canlı Dene',
        collectionType: 'list',
        initial: ['login', 'checkout', 'search'],
        appendItems: ['payment', 'logout', 'profile', 'cart'],
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 11 — Tuples
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Tuples', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '📦', content: { tr: `Bir tuple, fabrikada mühürlenmiş ve asla açılmayan bir kutu gibi — (lat, lon) GPS koordinatları gibi, içeriği sonsuza dek aynı kalır. Şimdi gerçek soru: Python'da zaten bir list var, neden AYRICA değiştirilemez bir yapıya ihtiyaç duyalım? Çünkü "değiştirilemezlik" bazen bir ÖZELLİKTİR, bug değil — bir fonksiyondan (x, y) koordinatı döndürdüğünde, çağıran kodun bunu YANLIŞLIKLA değiştiremeyeceğini garanti edersin. Java'da bunun karşılığı final değişkenler veya immutable record'lardır — aynı güvence, farklı sözdizimi. Bir de pratik bir fayda var: tuple'lar dict key'i olabilir (örn. {(0,0): "başlangıç"}), ama list'ler OLAMAZ — çünkü Python, değişebilen bir şeyin key olarak güvenilir olmadığını bilir.`, en: `A tuple is like a box sealed at the factory and never reopened — GPS coordinates (lat, lon) stay exactly as they were, forever. Here's the real question: Python already has a list, so why do we ALSO need an unchangeable structure? Because immutability is sometimes a FEATURE, not a limitation — when a function returns an (x, y) coordinate, you guarantee the caller can't accidentally mutate it later. Java's equivalent is final variables or immutable records — same guarantee, different syntax. There's a practical payoff too: tuples can be dict keys (e.g. {(0,0): "start"}), but lists CANNOT — because Python knows something that can change isn't trustworthy as a key.` } },
      { type: 'text', content: { tr: "Java\'da değiştirilemez liste için List.of() veya Collections.unmodifiableList() kullanırsınız. Python\'da tuple bu işi görür. Tuple() sözdizimi ile [] yerine () kullanılır. Fonksiyondan birden fazla değer döndürmek için ideal.", en: "Java uses List.of() or unmodifiableList() for immutable lists. Python\'s tuple does this. Use () instead of []. Ideal for returning multiple values from a function." } },
      { type: 'code', language: 'python', code: `# Python Tuples — immutable sequences
point = (10, 20)         # x, y coordinates
color = (255, 128, 0)    # RGB — never changes
status = (200, "OK")     # HTTP status + message

# Access (same as list)
print(point[0])          # 10
print(point[-1])         # 20

# Tuple unpacking — very Pythonic!
x, y = point             # x=10, y=20
code, msg = status       # code=200, msg="OK"
print(f"HTTP {code}: {msg}")

# Tuples are immutable — this raises TypeError:
# point[0] = 99  ← ERROR!

# Function returning multiple values (actually a tuple)
def min_max(numbers):
    return min(numbers), max(numbers)   # Returns tuple!

low, high = min_max([3, 1, 4, 1, 5, 9])
print(f"Min: {low}, Max: {high}")

# tuple vs list
print(type((1, 2)))    # <class 'tuple'>
print(type([1, 2]))    # <class 'list'>` },
      { type: 'editor', lang: 'python', defaultCode: `# Tuple use cases
def get_test_result(test_name):
    """Returns (passed: bool, duration_ms: int, message: str)"""
    return True, 145, "Element found successfully"

passed, duration, message = get_test_result("test_login")
print("Passed:", passed)
print("Duration:", duration, "ms")
print("Message:", message)

# Tuple in comparison
result = ("PASS", 200)
if result[0] == "PASS":
    print("Test OK with status", result[1])`,
        expected: `Passed: True
Duration: 145 ms
Message: Element found successfully
Test OK with status 200` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Tuples' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Immutable liste', en: 'Immutable sequence' }, java: 'List.of(1, 2, 3)', python: '(1, 2, 3)' },
        { concept: { tr: 'Çift döndür', en: 'Return pair' }, java: 'return new int[]{a, b}; or Pair', python: 'return a, b  # tuple implicitly' },
        { concept: { tr: 'Unpack', en: 'Destructure' }, java: 'pair.getFirst(), pair.getSecond()', python: 'a, b = pair' },
        { concept: { tr: 'Değiştirmeye çalış', en: 'Try to modify' }, java: 'throws UnsupportedOperationException', python: 'raises TypeError' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da bir fonksiyon \"return a, b\" döndürürse, dönen değer tipi nedir?", en: 'When a Python function does "return a, b", what type is returned?' }, options: [{ id: 'a', text: 'list' }, { id: 'b', text: 'tuple' }, { id: 'c', text: 'dict' }, { id: 'd', text: 'Two separate values' }], correct: 'b', explanation: { tr: "\"return a, b\" aslında bir tuple döndürür: (a, b). Bu Python\'da çok yaygın — değişken unpacking ile x, y = func() şeklinde kullanılır.", en: '"return a, b" returns a tuple (a, b). Very common in Python — use variable unpacking: x, y = func().' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da bir fonksiyon `return x, y, z` ifadesini çalıştırdığında, dönen verinin veri yapısı türü nedir?",
            "en": "When a Python function executes `return x, y, z`, what is the data structure type of the returned value?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "list"
            },
            {
                  "id": "b",
                  "text": "tuple"
            },
            {
                  "id": "c",
                  "text": "set"
            },
            {
                  "id": "d",
                  "text": "sequence"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da virgülle ayrılmış birden fazla değerin döndürülmesi otomatik olarak bir 'tuple' (demet) yapısı oluşturur. Bu, Python'un çoklu değer döndürme mekanizmasıdır.",
            "en": "In Python, returning multiple values separated by commas automatically packs them into a 'tuple'. This is Python's native mechanism for returning multiple values from a function."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 12 — Sets
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Sets', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🎯', content: { tr: `Bir set, kapıda parmak izi okuyan bir giriş sistemi gibi — aynı kişi ikinci kez girmeye çalışsa bile, içeride sadece BİR kayıt vardır. list(bug_ids) yazarsan sadece kopyalarsın, tekrarlar kalır; set(bug_ids) yazarsan Python her elemanı "daha önce gördüm mü?" diye kontrol eder ve tekilleştirir. Bunun bedeli ne? Set'in elemanları SIRASIZDIR ve indeksle erişilemez (set[0] çalışmaz) — çünkü set, hız için bir hash tablosu kullanır, sıralı bir liste değil. Java'da bu HashSet'e karşılık gelir. QA'de pratik kullanımı şu: 1000 test çalıştırıp "kaç FARKLI hata mesajı çıktı?" sorusuna len(set(error_messages)) ile tek satırda cevap verirsin. Peki madem set bu kadar kullanışlı, neden her yerde list yerine set kullanmıyoruz? Çünkü set'in ödediği bedel sadece sırasızlık değil: yalnızca DEĞİŞTİRİLEMEZ (hashable) elemanları kabul eder — bir liste veya sözlüğü set'e koyamazsın, TypeError alırsın. Java'da HashSet'e mutable bir nesne koyup sonra onu değiştirdiğinde nesnenin kaybolması da aynı kuralın başka bir yüzüdür. Kural şu: tekilliğin ve hızlı "var mı?" sorusunun önemli olduğu yerde set, sıranın anlam taşıdığı yerde (örneğin testlerin çalışma sırası) list.`, en: `A set is like a fingerprint scanner at a door — even if the same person tries to enter twice, there's only ONE record inside. Writing list(bug_ids) just copies the list, duplicates stay; writing set(bug_ids) makes Python check "have I seen this before?" for each item and dedupe automatically. The cost? Set items have NO order and can't be indexed (set[0] fails) — because a set uses a hash table for speed, not an ordered list. In Java, this maps to HashSet. A practical QA use case: after running 1000 tests, you can answer "how many DISTINCT error messages came up?" in a single line with len(set(error_messages)). So if a set is this useful, why not use one everywhere instead of a list? Because the price is not only the lost ordering: a set accepts only IMMUTABLE (hashable) items — put a list or a dict in one and you get a TypeError. Java shows you the same rule from another angle: drop a mutable object into a HashSet, mutate it, and the object effectively disappears. The rule of thumb: reach for a set where uniqueness and fast "is it in there?" matter, and for a list where the order itself carries meaning (the execution order of your tests, for instance).` } },
      { type: 'text', content: { tr: "Java\'daki HashSet\'in karşılığı Python\'daki set\'tir. İçe aktarma gerekmez. {1, 2, 3} ile oluşturulur. Sıralama garantisi yoktur.", en: "Python set is Java\'s HashSet. No import needed. Created with {1, 2, 3}. No guaranteed order." } },
      { type: 'code', language: 'python', code: `# Python Sets — unique, unordered
browsers = {"Chrome", "Firefox", "Safari"}
browsers.add("Edge")           # Add element
browsers.add("Chrome")         # Duplicate — ignored silently!
print(len(browsers))           # 4 (no Chrome duplicate)

# Set operations (like math sets)
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)        # {1,2,3,4,5,6}  Union (a OR b)
print(a & b)        # {3, 4}          Intersection (both)
print(a - b)        # {1, 2}          Difference (in a, not b)
print(a ^ b)        # {1,2,5,6}       Symmetric diff (either, not both)

# Remove duplicates from a list
tags = ["smoke", "regression", "smoke", "e2e", "regression"]
unique_tags = list(set(tags))
print(unique_tags)   # each tag only once (order may vary)` },
      { type: 'editor', lang: 'python', defaultCode: `# Set use case: finding duplicate test IDs
test_runs = ["TC001", "TC002", "TC001", "TC003", "TC002"]
print("With duplicates:", test_runs)
print("Unique tests:", set(test_runs))
print("Total runs:", len(test_runs))
print("Unique count:", len(set(test_runs)))

# Find which browsers are NOT yet tested
all_browsers = {"Chrome", "Firefox", "Safari", "Edge"}
tested = {"Chrome", "Safari"}
not_tested = all_browsers - tested
print("Not tested:", not_tested)` },
      { type: 'quiz', question: { tr: "Set\'e aynı eleman iki kez eklenirse ne olur?", en: 'What happens when you add the same element to a set twice?' }, options: [{ id: 'a', text: 'Error is raised' }, { id: 'b', text: 'It appears twice' }, { id: 'c', text: 'The duplicate is silently ignored' }, { id: 'd', text: 'The set is cleared' }], correct: 'c', explanation: { tr: "Set\'ler benzersizdir. Aynı eleman eklendiğinde sessizce görmezden gelinir — hata olmaz.", en: 'Sets are unique. Adding a duplicate is silently ignored — no error, no duplicate.' } ,
        retryQuestion: {
      "question": {
            "tr": "Bir listeye append edilen aynı eleman listeye tekrar eklendiğinde sonuç ne olur?",
            "en": "What happens when you append the same element to a list again?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Hata verir",
                        "en": "Raises an error"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Eleman listede tekrar görünür",
                        "en": "The element appears twice in the list"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Önceki eleman güncellenir",
                        "en": "The previous element is updated"
                  }
            },
            {
                  "id": "d",
                  "text": { "tr": "İşlem iptal edilir", "en": "The operation is cancelled" }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Listeler sıralı ve yinelenebilir yapılardır. Listeye aynı elemanı tekrar eklerseniz, bu eleman listede yeni bir indeksle tekrar yer alır.",
            "en": "Lists are ordered and allow duplicates. If you append the same element again, it will simply be added as a new entry at the end of the list."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 13 — Dictionaries
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Dictionaries', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '📖', content: { tr: `Bir dictionary, telefon rehberi gibi — ama kâğıt rehberden FARKI şu: kâğıtta "Ali"yi bulmak için A harfine kadar sayfa çevirirsin (yavaş), dict'te ise Python doğrudan o sayfaya "atlar" (hash tablosu sayesinde, neredeyse anlık). Java'daki HashMap<String, String> tam olarak bu işi yapar — sözdizimi farklı, fikir aynı. Şimdi gerçek bir QA senaryosu: bir API config dict'inde "headless" key'i TANIMLI DEĞİLSE, config["headless"] yazmak KeyError ile testi çökertir — ama config.get("headless", False) yazarsan, "yoksa varsayılan değeri kullan" demiş olursun, test akmaya devam eder. Bu tek metod farkı, "config eksik" ile "test crash oldu" arasındaki çizgiyi belirler.`, en: `A dictionary is like a phone book — but here's the difference from a paper one: in paper, finding "Ali" means flipping pages to the A section (slow); in a dict, Python jumps STRAIGHT to that page (thanks to a hash table, nearly instant). Java's HashMap<String, String> does the exact same job — different syntax, same idea. Now a real QA scenario: if a config dict's "headless" key is NOT defined, writing config["headless"] crashes the test with a KeyError — but config.get("headless", False) says "if it's missing, use this default instead," and the test keeps running. That one method choice is the line between "config was missing" and "test crashed."` } },
      { type: 'text', content: { tr: 'Java\'daki HashMap<K,V>\'nin karşılığı Python\'daki dict\'tir. İçe aktarma gerekmez. {"key": value} ile oluşturulur. Python 3.7\'den itibaren ekleme sırasını korur.', en: "Python dict is Java\'s HashMap<K,V>. No import. Created with {\"key\": value}. Since Python 3.7, dicts preserve insertion order." } },
      { type: 'code', language: 'python', code: `# Python Dictionaries
test = {
    "name": "Login Test",
    "status": "PASSED",
    "duration": 1243,
    "tags": ["smoke", "auth"],
}

# Access
print(test["name"])               # "Login Test" — KeyError if missing
print(test.get("name"))           # Same but safer
print(test.get("owner", "N/A"))   # Default if key missing → "N/A"

# Modify
test["status"] = "FAILED"         # Update
test["retry"] = 2                 # Add new key

# Check key existence
print("name" in test)             # True
print("owner" in test)            # False

# Iterate
for key, value in test.items():   # .items() = key-value pairs
    print(f"  {key}: {value}")

print(list(test.keys()))    # all keys
print(list(test.values()))  # all values

# Delete
del test["retry"]                 # Remove key
test.pop("duration", None)        # Remove & return (safe)` },
      { type: 'editor', lang: 'python', defaultCode: `# API response as dictionary
api_response = {
    "status": 200,
    "message": "OK",
    "data": {"user_id": 42, "username": "testuser"},
    "elapsed_ms": 87
}

print("Status:", api_response["status"])
print("Message:", api_response.get("message"))
print("User ID:", api_response["data"]["user_id"])

# Check all expected keys are present
required_keys = ["status", "message", "data"]
for key in required_keys:
    if key not in api_response:
        print(f"MISSING KEY: {key}")
    else:
        print(f"✓ {key} present")`,
        expected: `Status: 200
Message: OK
User ID: 42
✓ status present
✓ message present
✓ data present` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Dictionaries' }, columns: ['Java (HashMap)', 'Python (dict)'], rows: [
        { concept: { tr: 'Oluştur', en: 'Create' }, java: 'new HashMap<>()', python: '{}  or  dict()' },
        { concept: { tr: 'Ekle / güncelle', en: 'Put / update' }, java: 'map.put("k", v)', python: 'map["k"] = v' },
        { concept: { tr: 'Değer al', en: 'Get value' }, java: 'map.get("k")', python: 'map["k"]  or  map.get("k")' },
        { concept: { tr: 'Güvenli al', en: 'Get with default' }, java: 'map.getOrDefault("k", def)', python: 'map.get("k", default)' },
        { concept: { tr: 'Anahtar var mı?', en: 'Contains key?' }, java: 'map.containsKey("k")', python: '"k" in map' },
        { concept: { tr: 'Tüm girişler', en: 'All entries' }, java: 'map.entrySet()', python: 'map.items()' },
      ]},
      { type: 'quiz', question: { tr: 'Sözlükte olmayan bir key için dict.get("key") ne döner?', en: "What does dict.get(\"missing_key\") return when the key doesn\'t exist?" }, options: [{ id: 'a', text: 'KeyError' }, { id: 'b', text: 'None' }, { id: 'c', text: '0' }, { id: 'd', text: 'False' }], correct: 'b', explanation: { tr: '.get() varsayılan olarak None döner. dict["key"] ise KeyError fırlatır. QA kodunda .get() tercih edilir — crash olmaz.', en: ".get() returns None by default. dict[\"key\"] raises KeyError. In QA code, prefer .get() — it won\'t crash on missing data." } ,
        retryQuestion: {
      "question": {
            "tr": "Sözlükte bulunmayan bir anahtar için dict[\"key\"] kullanımının sonucu nedir?",
            "en": "What is the result of accessing a non-existent key using dict['key']?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "KeyError"
            },
            {
                  "id": "b",
                  "text": "None"
            },
            {
                  "id": "c",
                  "text": "False"
            },
            {
                  "id": "d",
                  "text": "0"
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "Köşeli parantez ile erişim (dict[key]) anahtar bulunamadığında KeyError fırlatır. Hata yönetimi yapılmıyorsa programın durmasına sebep olur.",
            "en": "Accessing with square brackets (dict[key]) raises a KeyError if the key is missing. This will crash the script unless handled."
      }
}
},
      {
        type: 'python-collection-visual',
        titleEn: 'Dictionary — Add Entries & Lookup Keys Live',
        titleTr: 'Dictionary — Kayıt Ekle & Key Ara (Canlı)',
        collectionType: 'dict',
        initialDict: { name: 'Login Test', status: 'PASSED', duration: '1.2s' },
        newEntry: { key: 'env', value: 'staging' },
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 14 — If...Else
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'If...Else (Conditions)', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🚦', content: { tr: `If-else, bir trafik ışığı gibi karar verir: yeşil → git, kırmızı → dur. Ama gerçek hayatta üçten fazla seçenek olabilir (sarı, yanıp sönen kırmızı, arızalı ışık) — kodda da öyle: elif zinciri bunun karşılığıdır. Şimdi şunu sor: "attempt > max_attempts" ile "attempt >= max_attempts" arasındaki TEK karakterlik fark neden önemli? Çünkü deneme sayısı tam olarak limite ULAŞTIĞINDA (eşit olduğunda), ">" bunu "henüz aşılmadı" sayar ve bir deneme daha yaptırır — oysa istenen davranış "limite ulaşınca DUR"dur. Bu sınır değer (boundary) hatası, test otomasyonunda retry mantığının en sık kırıldığı yerdir; QA'de "boundary value testing" diye bilinen tekniğin tam karşılığıdır.`, en: `If-else makes decisions like a traffic light: green → go, red → stop. But real life often has more than two options (yellow, a flashing red, a broken light) — in code, an elif chain handles exactly that. Now ask: why does the ONE-character difference between "attempt > max_attempts" and "attempt >= max_attempts" matter so much? Because the moment the attempt count exactly REACHES the limit, ">" treats it as "not exceeded yet" and allows one more try — when the intended behavior was "stop once the limit is reached." This boundary mistake is one of the most common ways retry logic breaks in test automation — it's the real-world face of what QA calls "boundary value testing."` } },
      { type: 'code', language: 'python', code: `# Python If...Else
score = 87

# Basic if-else
if score >= 90:
    print("A grade")
elif score >= 80:      # "elif" — not "else if"!
    print("B grade")
elif score >= 70:
    print("C grade")
else:
    print("Below C")

# One-line ternary (inline if)
result = "PASS" if score >= 70 else "FAIL"
print(result)

# Nested conditions
user = "admin"
logged_in = True

if logged_in:
    if user == "admin":
        print("Admin dashboard")
    else:
        print("User dashboard")
else:
    print("Please login")

# Multiple conditions
status = 200
body = {"user": "alice"}

if status == 200 and "user" in body:
    print("Valid response")

# None check (use 'is', not ==)
value = None
if value is None:
    print("No value")` },
      { type: 'editor', lang: 'python', defaultCode: `# QA decision logic
def validate_response(status_code, body):
    if status_code == 200:
        if "error" in body:
            return "FAIL — body has error key"
        return "PASS"
    elif status_code == 401:
        return "FAIL — Unauthorized"
    elif status_code == 404:
        return "FAIL — Not Found"
    elif status_code >= 500:
        return "FAIL — Server Error"
    else:
        return f"UNKNOWN — status {status_code}"

print(validate_response(200, {"data": "ok"}))
print(validate_response(200, {"error": "oops"}))
print(validate_response(401, {}))
print(validate_response(503, {}))`,
        expected: `PASS
FAIL — body has error key
FAIL — Unauthorized
FAIL — Server Error` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Conditions' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Else-if', en: 'Else-if' }, java: 'else if (cond)', python: 'elif cond:' },
        { concept: { tr: 'Ternary', en: 'Ternary operator' }, java: 'cond ? a : b', python: 'a if cond else b' },
        { concept: { tr: 'Switch', en: 'Switch statement' }, java: 'switch(x) { case 1: ... }', python: 'match x:  case 1:  (Python 3.10+)' },
        { concept: { tr: 'Null kontrolü', en: 'Null check' }, java: 'if (x == null)', python: 'if x is None:' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da \"else if\" yerine hangi keyword kullanılır?", en: 'Which keyword does Python use instead of "else if"?' }, options: [{ id: 'a', text: 'else if' }, { id: 'b', text: 'elsif' }, { id: 'c', text: 'elif' }, { id: 'd', text: 'elseif' }], correct: 'c', explanation: { tr: "Python \"elif\" kullanır — \"else if\"nin kısaltması. Bu Python\'a özgüdür; Java\'da \"else if\" (iki kelime) kullanılır.", en: 'Python uses "elif" — short for "else if". This is Python-specific; Java uses "else if" (two words).' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da birden fazla koşulu kontrol etmek için kullanılan doğru yapı nedir?",
            "en": "Which structure is the correct way to check multiple conditions in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "switch-case"
            },
            {
                  "id": "b",
                  "text": "elif"
            },
            {
                  "id": "c",
                  "text": "elsif"
            },
            {
                  "id": "d",
                  "text": "else-if"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python, koşullu dallanmalarda 'if', 'elif' ve 'else' anahtar kelimelerini kullanır. 'elif' (else if) ile ikinci ve sonraki koşullar kontrol edilir.",
            "en": "Python uses 'if', 'elif', and 'else' for conditional branching. 'elif' (else if) is the keyword used to evaluate subsequent conditions."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 15 — While Loops
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'While Loops', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🔁', content: { tr: `While döngüsü, "alarm çalana kadar uyu" demektir — KAÇ KEZ tekrarlanacağını ÖNCEDEN bilmiyorsun, sadece DURMA koşulunu biliyorsun. Bu, for döngüsünden temelde farklı bir akıl yürütme gerektirir: for "5 elemanlık listede 5 kere dön" der, while "sunucu ayağa kalkana kadar dön, kaç deneme süreceğini bilmiyorum" der. İşte burada gerçek bir tehlike var: koşulu bir noktada False yapmazsan (sayacı unutursan), döngü SONSUZA kadar döner — CI pipeline'ında bu, "test 2 saat takıldı, timeout'a çarptı" şeklinde fark edilir. Java'daki while (condition) { } ile birebir aynı mantık; tek fark Python'un koşulu yazarken parantez İSTEMEMESİ.`, en: `A while loop means "sleep until the alarm rings" — you DON'T know in advance how many times it'll repeat, you only know the STOPPING condition. That's a fundamentally different mindset from a for loop: a for loop says "go through these 5 items," a while loop says "keep going until the server is up, however many tries that takes." Here's the real danger: if you never make the condition False (forget to update a counter), the loop runs FOREVER — in a CI pipeline, that shows up as "the test hung for 2 hours and hit a timeout." Java's while (condition) { } follows the identical logic; the only difference is Python doesn't want parentheses around the condition.` } },
      { type: 'code', language: 'python', code: `# Python While Loop
count = 0
while count < 5:
    print("Count:", count)  # 0, 1, 2, 3, 4
    count += 1               # MUST increment — else infinite loop!

# break — exit loop early
attempt = 0
while True:                  # Infinite loop
    attempt += 1
    if attempt >= 3:
        print("Max retries reached")
        break                # Exit loop

# continue — skip rest, go to next iteration
i = 0
while i < 5:
    i += 1
    if i == 3:
        continue             # Skip printing 3
    print(i)                 # Prints 1, 2, 4, 5

# else clause (runs when loop finishes normally — unique to Python!)
n = 0
while n < 3:
    n += 1
else:
    print("Loop finished normally")` },
      { type: 'editor', lang: 'python', defaultCode: `# Retry pattern — common in QA automation
import random  # for simulation

def check_service():
    return random.choice([False, False, True])  # Simulates flaky service

max_retries = 5
retry = 0

while retry < max_retries:
    retry += 1
    print(f"Attempt {retry}...")
    if check_service():
        print("Service is UP!")
        break
else:
    print(f"Service still DOWN after {max_retries} retries")` },
      { type: 'quiz', question: { tr: "Python\'da while döngüsünde \"else\" bloğu ne zaman çalışır?", en: 'When does the "else" block of a Python while loop execute?' }, options: [{ id: 'a', text: 'When the loop body throws an exception' }, { id: 'b', text: 'When the condition was never True' }, { id: 'c', text: 'When the loop completes normally (without break)' }, { id: 'd', text: 'Java has the same feature' }], correct: 'c', explanation: { tr: "Python\'a özgü: while...else bloğu döngü break ile sonlanmadıysa (normal bitti) çalışır. Java\'da bu özellik yoktur.", en: 'Python-specific: while...else runs only if the loop finished without hitting break. Java has no equivalent.' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da for döngüsündeki 'else' bloğunun çalışma mantığı nedir?",
            "en": "What is the execution logic of the 'else' block in a Python for loop?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Döngü her çalıştığında çalışır",
                        "en": "It runs every time the loop executes"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Döngü bir break komutuyla kesilmediği sürece çalışır",
                        "en": "It runs only if the loop is not terminated by a break statement"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Sadece hata oluştuğunda çalışır",
                        "en": "It runs only if an error occurs"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Döngü boşsa çalışır",
                        "en": "It runs if the loop is empty"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da döngü (for veya while) eğer break komutuyla kesilmeden tüm öğeleri tüketirse veya koşul yanlışlanırsa else bloğu çalıştırılır.",
            "en": "In Python, the else block executes if the loop (for or while) finishes iterating through all items or the condition becomes false without being interrupted by a break statement."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 16 — For Loops
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'For Loops', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🎢', content: { tr: `For döngüsü, bir trenin her vagonuna sırayla binip aynı kontrolü yapan bir denetçi gibi — vagon (eleman) bitince tur da biter, KAÇ vagon olduğunu önceden bilmen gerekmez. Java'da klasik "for (int i=0; i<n; i++)" yazman gerekirken, Python doğrudan "for endpoint in api_endpoints:" der — sayaç değişkeni, sınır kontrolü, artırma işlemi YOK, çünkü Python listenin kendisini geziyor, indeksini değil. Peki bu neden önemli? Çünkü range(1, 6) gibi bir aralık yazarken bitiş değeri HER ZAMAN dışlanır (1,2,3,4,5 üretir, 6'yı asla) — Java'nın "i < 6" mantığıyla birebir aynı, ama bu "off-by-one" tuzağı, "neden son test ID'm eksik?" diye soran QA mühendislerinin en sık düştüğü çukurdur.`, en: `A for loop is like an inspector walking through every car of a train, doing the same check in order — once the cars (items) run out, the round is over, and you never needed to know the count upfront. Java forces you to write "for (int i=0; i<n; i++)", while Python just says "for endpoint in api_endpoints:" — no counter variable, no bound check, no increment, because Python walks the list itself, not an index into it. Why does that matter? Because a range like range(1, 6) ALWAYS excludes its stop value (produces 1,2,3,4,5, never 6) — the same logic as Java's "i < 6", but this exact off-by-one trap is the most common pit QA engineers fall into when asking "why is my last test ID missing?"` } },
      { type: 'text', content: { tr: "Java\'da for-each: \"for (String s : list)\". Python\'da: \"for s in list:\". Çok benzer ama Python\'da index olmaz — index lazımsa enumerate() kullan.", en: 'Java for-each: "for (String s : list)". Python: "for s in list:". Very similar but Python has no index — if you need one, use enumerate().' } },
      { type: 'code', language: 'python', code: `# Python For Loops
tests = ["login", "checkout", "search"]

# Basic for-each
for test in tests:
    print("Running:", test)

# range() — Java equivalent: for(int i=0; i<5; i++)
for i in range(5):        # 0, 1, 2, 3, 4
    print(i)

for i in range(2, 8, 2):  # 2, 4, 6 (start, stop, step)
    print(i)

# enumerate() — index + value
for i, test in enumerate(tests):
    print(f"{i}: {test}")   # 0: login, 1: checkout, ...

# zip() — parallel iteration (Java: no direct equivalent)
names = ["Alice", "Bob", "Carol"]
scores = [95, 87, 92]
for name, score in zip(names, scores):
    print(f"{name}: {score}")

# List comprehension — compact for loop
squares = [x**2 for x in range(1, 6)]  # [1, 4, 9, 16, 25]
evens = [x for x in range(20) if x % 2 == 0]

# break and continue work same as while` },
      { type: 'editor', lang: 'python', defaultCode: `# For loop QA examples
api_endpoints = ["/users", "/products", "/orders", "/cart"]
expected_status = 200

print("Testing endpoints:")
for i, endpoint in enumerate(api_endpoints, start=1):
    # Simulating a check
    result = "PASS" if endpoint != "/cart" else "FAIL"
    print(f"  {i}. GET {endpoint} → {result}")

# Count failures
results = ["PASS", "FAIL", "PASS", "PASS", "FAIL"]
failures = [r for r in results if r == "FAIL"]
print(f"\\nTotal: {len(results)}, Failed: {len(failures)}")`,
        expected: `Testing endpoints:
  1. GET /users → PASS
  2. GET /products → PASS
  3. GET /orders → PASS
  4. GET /cart → FAIL

Total: 5, Failed: 2` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — For Loops' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'For-each', en: 'For-each' }, java: 'for (String s : list)', python: 'for s in list:' },
        { concept: { tr: 'Sayaçlı döngü', en: 'Indexed loop' }, java: 'for(int i=0; i<n; i++)', python: 'for i in range(n):' },
        { concept: { tr: 'Index + değer', en: 'Index + value' }, java: 'IntStream.range(0,n).forEach(i→...)', python: 'for i, v in enumerate(lst):' },
        { concept: { tr: 'Paralel iterasyon', en: 'Parallel iteration' }, java: 'Iterator + two lists manually', python: 'for a, b in zip(lst1, lst2):' },
      ]},
      { type: 'quiz', question: { tr: 'range(2, 10, 3) hangi sayıları üretir?', en: 'What numbers does range(2, 10, 3) produce?' }, options: [{ id: 'a', text: '2, 3, 4, 5, 6, 7, 8, 9' }, { id: 'b', text: '2, 5, 8' }, { id: 'c', text: '2, 4, 6, 8' }, { id: 'd', text: '3, 6, 9' }], correct: 'b', explanation: { tr: 'range(start, stop, step) → 2\'den başla, 10\'dan önce dur, 3 adım at: 2, 5, 8. Java\'daki for(i=2; i<10; i+=3)\'e eşdeğer.', en: "range(start, stop, step) → start at 2, stop before 10, step 3: 2, 5, 8. Equivalent to Java's for(i=2; i<10; i+=3)." } ,
        retryQuestion: {
      "question": {
            "tr": "range(1, 10, 2) fonksiyonu hangi sayı dizisini döndürür?",
            "en": "What sequence of numbers does range(1, 10, 2) return?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "1, 2, 3, 4, 5, 6, 7, 8, 9",
                        "en": "1, 2, 3, 4, 5, 6, 7, 8, 9"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "1, 3, 5, 7, 9",
                        "en": "1, 3, 5, 7, 9"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "1, 4, 7",
                        "en": "1, 4, 7"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "2, 4, 6, 8",
                        "en": "2, 4, 6, 8"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "range(start, stop, step) fonksiyonu 1'den başlar, 10'dan küçük olan değerleri 2'şer artışla sıralar: 1, 3, 5, 7, 9.",
            "en": "The range(start, stop, step) function starts at 1, goes up to but not including 10, incrementing by 2: 1, 3, 5, 7, 9."
      }
}
},
      {
        type: 'python-flow-diagram',
        titleEn: 'For Loop — How Python Iterates Step by Step',
        titleTr: 'For Döngüsü — Python Adım Adım Nasıl İterler',
        steps: [
          { type: 'action', code: 'tests = ["login", "checkout", "search"]', desc: 'Define the list to iterate', descTr: 'İtere edilecek liste tanımlanır' },
          { type: 'loop', code: 'for test in tests:', desc: 'Pick first item: "login"', descTr: 'İlk eleman alınır: "login"' },
          { type: 'action', code: '    print("Running:", test)', desc: 'Execute body with current item', descTr: 'Döngü gövdesi çalışır' },
          { type: 'condition', code: 'More items?', desc: 'Next: "checkout", then "search"', descTr: 'Sıradaki: "checkout", sonra "search"', branch: { true: 'next item ↑ loop', false: 'exit loop →' } },
          { type: 'end', code: 'Loop ends — all 3 items processed', desc: 'Code after the loop continues', descTr: 'Döngü sonrası kod devam eder' },
        ],
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 17 — Functions
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Functions', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '🔧', content: { tr: `Bir fonksiyon, "çay yap" tarifi gibi: su kaynat, demle, koy. Tarifi bir kere yazarsın, sonra her çay isteğinde sadece ÇAĞIRIRSIN — adımları tekrar yazmana gerek yok. Ama gerçek bir QA tuzağı tam burada gizli: def add_test_case(case, cases=[]) yazarsan, o [] varsayılan değeri SADECE BİR KEZ (fonksiyon tanımlanırken) oluşturulur ve TÜM çağrılar arasında PAYLAŞILIR — yani bir testte listeye eleman eklersen, bir sonraki çağrıda "boş liste" beklerken önceki çağrının kalıntılarını bulursun. Java'da bu sorun hiç YOKTUR çünkü varsayılan değerler her çağrıda yeniden değerlendirilir. Çözüm: cases=None yaz, fonksiyon içinde "if cases is None: cases = []" ile her seferinde TAZE bir liste oluştur — bu, Python'a özgü en sinsi bug kalıplarından biridir. Peki Python neden böyle "tehlikeli" bir tasarım seçmiş — varsayılan değeri her çağrıda yeniden oluşturmak daha güvenli olmaz mıydı? Olurdu, ama Python'da def satırı bir bildirim değil, çalışan bir İFADEDİR: fonksiyon tanımlandığı anda varsayılanlar bir kez hesaplanıp fonksiyon nesnesine iliştirilir. Bu, dilin tutarlılığının bedelidir — aynı kural sayesinde varsayılan olarak pahalı bir hesabın sonucunu da bir kez hesaplatabilirsin. QA açısından bu tuzağın yüzü tanıdıktır: bir test dosyasında tek tek geçen testler, hep birlikte koşulduğunda kırılır ve sen "test sırası bozuk" diye ararsın; oysa paylaşılan bir varsayılan liste, bir testin verisini diğerine sızdırmıştır. Bu yüzden pytest'te de fixture'lar her test için yeniden kurulur — aynı sorunun çerçeve düzeyindeki çözümü budur.`, en: `A function is like a "make tea" recipe: boil water, steep, pour. Write the recipe once, then every time you want tea you just CALL it — no rewriting the steps. But a real QA trap hides right here: write def add_test_case(case, cases=[]) and that [] default is created ONLY ONCE (when the function is defined) and SHARED across every call — meaning if one test appends to that list, the next call expecting "an empty list" finds leftovers from the previous one. Java has NO such problem, because default values are re-evaluated on every call. The fix: use cases=None, then inside the function do "if cases is None: cases = []" to build a FRESH list each time — this is one of the sneakiest Python-specific bug patterns out there. So why did Python pick such a \"dangerous\" design — wouldn't re-evaluating the default on every call be safer? It would, but in Python a def line is not a declaration, it is an EXPRESSION that runs: the moment the function is defined, its defaults are evaluated once and attached to the function object. That is the price of the language's consistency — and the same rule is what lets you compute an expensive value once and hold it as a default. For QA the trap has a familiar face: tests that pass individually break when the whole file runs, and you go looking for \"test ordering problems\" — when in fact a shared default list leaked one test's data into the next. It is also exactly why pytest rebuilds fixtures for every test: that is the same problem solved at framework level.` } },
      { type: 'text', content: { tr: "Java\'da metod tanımlarken erişim belirleyici, dönüş tipi yazılır: public String greet(String name). Python\'da sadece \"def\" yeterli: def greet(name):. Tip ipuçları opsiyonel ama önerilen.", en: 'Java methods need access modifier and return type: public String greet(String name). Python just needs "def": def greet(name):. Type hints are optional but recommended.' } },
      { type: 'code', language: 'python', code: `# Python Functions
# Basic function
def greet(name):
    return f"Hello, {name}!"

print(greet("Alice"))    # Hello, Alice!

# Default parameters
def run_test(url, method="GET", timeout=30):
    return f"{method} {url} (timeout: {timeout}s)"

print(run_test("/api/users"))                # GET /api/users (timeout: 30s)
print(run_test("/api/login", "POST", 60))   # POST /api/login (timeout: 60s)

# Keyword arguments — call in any order
print(run_test(method="DELETE", url="/api/item/5"))

# *args — variable number of arguments
def sum_all(*numbers):
    return sum(numbers)

print(sum_all(1, 2, 3, 4, 5))    # 15

# **kwargs — variable keyword arguments
def log(**kwargs):
    for k, v in kwargs.items():
        print(f"  {k}={v}")

log(test="login", status="PASS", time=234)

# Type hints (Python 3.5+, recommended!)
def add(a: int, b: int) -> int:
    return a + b` },
      { type: 'editor', lang: 'python', defaultCode: `# Function exercises
def validate_email(email: str) -> bool:
    """Returns True if email looks valid."""
    return "@" in email and "." in email.split("@")[-1]

def calculate_pass_rate(passed: int, total: int) -> float:
    """Returns pass rate as percentage."""
    if total == 0:
        return 0.0
    return round((passed / total) * 100, 2)

# Test the functions
emails = ["user@test.com", "bad-email", "admin@example.co.uk"]
for email in emails:
    print(f"{email}: {validate_email(email)}")

print()
print(f"Pass rate: {calculate_pass_rate(87, 100)}%")
print(f"Pass rate: {calculate_pass_rate(0, 50)}%")`,
        expected: `user@test.com: True
bad-email: False
admin@example.co.uk: True

Pass rate: 87.0%
Pass rate: 0.0%` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Functions' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Metod tanımla', en: 'Define method' }, java: 'public String greet(String name)', python: 'def greet(name: str) -> str:' },
        { concept: { tr: 'Default parametre', en: 'Default parameter' }, java: 'Overloading only', python: 'def f(x=10):' },
        { concept: { tr: 'Varargs', en: 'Variable args' }, java: 'String... args', python: '*args' },
        { concept: { tr: 'Named args', en: 'Named args (kwargs)' }, java: 'No equivalent', python: '**kwargs or name=value calls' },
        { concept: { tr: 'Çoklu dönüş', en: 'Return multiple' }, java: 'array or wrapper class', python: 'return a, b  (tuple)' },
      ]},
      { type: 'quiz', question: { tr: "Python\'da fonksiyon tanımlamak için hangi keyword kullanılır?", en: 'Which keyword defines a function in Python?' }, options: [{ id: 'a', text: 'function' }, { id: 'b', text: 'def' }, { id: 'c', text: 'func' }, { id: 'd', text: 'method' }], correct: 'b', explanation: { tr: "\"def\" (define\'ın kısası) Python\'da fonksiyon tanımlar. JavaScript\'te \"function\", Java\'da tip ve isim yeterlidir.", en: '"def" (short for define) creates a Python function. JavaScript uses "function", Java just needs type and name.' } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da isimsiz (lambda) fonksiyonları oluşturmak için kullanılan anahtar kelime nedir?",
            "en": "Which keyword is used to create anonymous (lambda) functions in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "anon",
                        "en": "anon"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "lambda",
                        "en": "lambda"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "def",
                        "en": "def"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "inline",
                        "en": "inline"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da 'lambda' anahtar kelimesi, 'def' anahtar kelimesiyle tanımlanan standart fonksiyonların aksine, tek satırlık isimsiz fonksiyonlar oluşturmak için kullanılır.",
            "en": "The 'lambda' keyword in Python is used to create small, anonymous functions in a single line, unlike standard functions defined with the 'def' keyword."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 18 — Lambda
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Lambda Functions', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '⚡', content: { tr: `Lambda, "tek kullanımlık bir hesap makinesi" gibi — basarsın, sonucu alırsın, ona isim koymaya değmez. Şimdi gerçek soru: zaten def ile fonksiyon yazabiliyorken, neden ayrıca isimsiz bir fonksiyon türüne ihtiyaç var? Çünkü sorted(results, key=lambda x: x[1]) yazdığında, "sıralama anahtarı" sadece BİR satırlık, başka hiçbir yerde kullanılmayacak bir mantık — ona ayrı bir def bloğu açmak, kod okuyana "bu önemli, tekrar kullanılacak" yanlış sinyalini verir. Java'da bunun karşılığı lambda expression'lardır (örn. list.sort((a,b) -> ...)) — Java 8'den sonra eklendi, Python'da baştan beri var. Riski: lambda içine if-else'den fazla mantık sıkıştırmaya çalışırsan okunaksızlaşır — o zaman gerçek bir def yazmanın vakti gelmiştir.`, en: `A lambda is like a one-use calculator — you press it, get the result, and it's not worth naming. Here's the real question: if def already lets you write functions, why do we need a nameless function type at all? Because writing sorted(results, key=lambda x: x[1]) means the "sort key" is just ONE line of logic, used nowhere else — giving it its own def block would falsely signal to a reader "this is important, it gets reused elsewhere." Java's equivalent is the lambda expression (e.g. list.sort((a,b) -> ...)) — added in Java 8, while Python has had it from the start. The risk: cram more than a simple if-else into a lambda and it becomes unreadable — that's your signal it's time to write a real def instead.` } },
      { type: 'text', content: { tr: "Java\'da lambda: x -> x * 2. Python\'da: lambda x: x * 2. Çok benzer! Python lambda\'sı tek ifade ile sınırlıdır — birden fazla satıra ihtiyaç varsa normal def kullanılır.", en: 'Java lambda: x -> x * 2. Python: lambda x: x * 2. Very similar! Python lambda is limited to one expression — need multiple lines? Use def instead.' } },
      { type: 'code', language: 'python', code: `# Python Lambda Functions
# Basic lambda — anonymous function
square = lambda x: x ** 2
print(square(5))    # 25

double = lambda x: x * 2
add = lambda x, y: x + y

# Real use: sorted() with key
tests = [
    {"name": "login", "duration": 1200},
    {"name": "search", "duration": 340},
    {"name": "checkout", "duration": 890},
]

# Sort by duration (ascending)
tests.sort(key=lambda t: t["duration"])
for t in tests:
    print(t["name"], t["duration"])

# Sort by name (descending)
tests.sort(key=lambda t: t["name"], reverse=True)

# filter() — keep only matching items
durations = [1200, 340, 890, 450, 2100]
slow = list(filter(lambda x: x > 1000, durations))
print("Slow tests:", slow)   # [1200, 2100]

# map() — transform each item
doubled = list(map(lambda x: x * 2, [1, 2, 3]))
print(doubled)               # [2, 4, 6]` },
      { type: 'editor', lang: 'python', defaultCode: `# Lambda sorting exercise
test_results = [
    {"test": "test_login", "status": "FAIL", "time": 1500},
    {"test": "test_api", "status": "PASS", "time": 200},
    {"test": "test_ui", "status": "FAIL", "time": 3200},
    {"test": "test_db", "status": "PASS", "time": 150},
]

# Sort by time (fastest first)
by_time = sorted(test_results, key=lambda r: r["time"])
print("By speed:")
for r in by_time:
    print(f"  {r['test']}: {r['time']}ms")

# Filter only failures
failures = list(filter(lambda r: r["status"] == "FAIL", test_results))
print("\\nFailures:", [r["test"] for r in failures])`,
        expected: `By speed:
  test_db: 150ms
  test_api: 200ms
  test_login: 1500ms
  test_ui: 3200ms

Failures: ['test_login', 'test_ui']` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Lambda' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Lambda sözdizimi', en: 'Lambda syntax' }, java: 'x -> x * 2', python: 'lambda x: x * 2' },
        { concept: { tr: 'İki parametre', en: 'Two params' }, java: '(x, y) -> x + y', python: 'lambda x, y: x + y' },
        { concept: { tr: 'Sort ile kullan', en: 'Use with sort' }, java: 'list.sort(Comparator.comparing(t -> t.name))', python: 'list.sort(key=lambda t: t["name"])' },
        { concept: { tr: 'Filter ile kullan', en: 'Use with filter' }, java: 'stream().filter(x -> x > 5)', python: 'filter(lambda x: x > 5, list)' },
      ]},
      { type: 'quiz', question: { tr: 'lambda x, y: x + y ifadesi ne işe yarar?', en: 'What does lambda x, y: x + y do?' }, options: [{ id: 'a', text: 'Returns x only' }, { id: 'b', text: 'Creates an anonymous function that returns x + y' }, { id: 'c', text: 'Prints x + y' }, { id: 'd', text: 'Creates a list' }], correct: 'b', explanation: { tr: "Lambda, iki parametre alan ve toplamlarını döndüren isimsiz bir fonksiyon oluşturur. Java\'daki (x, y) -> x + y ile aynı.", en: "Lambda creates an anonymous function with two parameters that returns their sum. Same as Java\'s (x, y) -> x + y." } ,
        retryQuestion: {
      "question": {
            "tr": "lambda a, b: a * b ifadesi neyi temsil eder?",
            "en": "What does lambda a, b: a * b represent?"
      },
      "options": [
            {
                  "id": "a",
                  "text": { "tr": "İki sayının çarpımını döndüren isimsiz bir fonksiyon", "en": "An anonymous function that returns the product of two numbers" }
            },
            {
                  "id": "b",
                  "text": { "tr": "İki sayıyı çarpan bir sınıf", "en": "A class that multiplies two numbers" }
            },
            {
                  "id": "c",
                  "text": { "tr": "İki sayının çarpımını ekrana yazdıran bir metod", "en": "A method that prints the product of two numbers" }
            },
            {
                  "id": "d",
                  "text": { "tr": "a ve b değişkenlerini içeren bir tuple", "en": "A tuple containing the variables a and b" }
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "Lambda fonksiyonları tek satırda isimsiz (anonim) fonksiyonlar tanımlamaya yarar. Burada a ve b parametreleri çarpılarak sonuç döndürülmektedir.",
            "en": "Lambda functions are used to define anonymous functions in a single line. Here, it multiplies the parameters a and b and returns the result."
      }
}
},

      // Section interview questions
      { type: 'interview-questions', topic: 'Python Intermediate', relatedTopicId: 'python-intermediate', questions: [
        { level: 'basic', q: { tr: "Python\'da list ve tuple arasındaki fark nedir?", en: 'What is the difference between a list and a tuple in Python?' }, a: { tr: 'List değiştirilebilir (mutable) — append, remove, değiştirme yapabilirsiniz. Tuple değiştirilemez (immutable) — oluşturduktan sonra element ekleyip çıkaramazsınız. List [] ile, tuple () ile tanımlanır. Tuple daha hızlıdır çünkü Python onu optimize edebilir.', en: 'List is mutable — you can append, remove, and change elements. Tuple is immutable — you cannot change it after creation. List uses [], tuple uses (). Tuples are faster because Python can optimize them.' } },
        { level: 'basic', q: { tr: "Python\'da dictionary\'ye vs listelere erişimin zaman karmaşıklığı nedir?", en: 'What is the time complexity of dict vs list lookup in Python?' }, a: { tr: 'Dict lookup O(1) — anahtarı hash\'ler ve direkt gider. List lookup by index de O(1)\'dir. Ama "x in list" O(n)\'dir — her eleman kontrol edilir. "x in dict" ise O(1). Bu yüzden QA\'da büyük veri setlerinde dict tercih edilir.', en: "Dict lookup is O(1) — it hashes the key and jumps directly. List by index is also O(1). But \"x in list\" is O(n) — checks every element. \"x in dict\" is O(1). That\'s why dict is preferred for large datasets in QA." } },
        { level: 'intermediate', q: { tr: "Python\'da *args ve **kwargs ne işe yarar?", en: 'What are *args and **kwargs in Python?' }, a: { tr: '*args, belirsiz sayıda pozisyonel argüman alır — tuple olarak gelir. **kwargs, belirsiz sayıda keyword argüman alır — dict olarak gelir. def log(*args, **kwargs) hem log("msg1", "msg2") hem de log(level="INFO", test="login") çağrılarını kabul eder.', en: '*args accepts a variable number of positional arguments — arrives as a tuple. **kwargs accepts variable keyword arguments — arrives as a dict. def log(*args, **kwargs) can accept both log("msg1", "msg2") and log(level="INFO", test="login").' } },
        { level: 'advanced', q: { tr: 'List comprehension ne zaman kullanılmalı, for döngüsü ne zaman?', en: 'When should you use list comprehension vs a for loop?' }, a: { tr: 'List comprehension tek bir dönüşüm veya filtreleme işlemi için kullanılır — [x*2 for x in lst if x>0]. Okunabilir ve genellikle daha hızlıdır. For döngüsü ise birden fazla işlem, yan etkiler (print, IO, state değişikliği) veya iç içe karmaşık mantık için kullanılır. Kural: if comprehension anlaşılmaz görünüyorsa, for döngüsü yaz.', en: 'List comprehension is for single transformations or filters — [x*2 for x in lst if x>0]. Readable and usually faster. For loops are for multiple operations, side effects (print, IO, state changes), or complex nested logic. Rule: if the comprehension looks hard to read, use a for loop.' } },
      ]},
    ],
  },

  // ── 4. ADVANCED ─────────────────────────────────────────────────────────────
  {
    title: '🔴 Level 3: Advanced Python',
    blocks: [

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 19 — Classes / Objects
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Classes / Objects', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🏗️', content: { tr: `Class, bir araba fabrikasının ŞABLONU gibi — renk, hız, model alanları tanımlıdır, ama şablonun kendisinden hiç kimse araba SÜREMEZ. __init__ metodu, fabrikadan çıkan her arabaya bu alanları doldurma görevidir: TestRunner("Login Test", "Chrome") dediğinde, Python "yeni bir araba üret, rengini Chrome yap" der gibi çalışır. Şimdi gerçek bir soru: neden __init__'in beklediği parametre sayısından AZ argüman verirsen Python hata fırlatır? Çünkü şablon "her arabada bir motor OLMALI" diyorsa, motoru eksik bir araba üretmek anlamsızdır — Java'da constructor'lar aynı garantiyi verir, sadece "constructor" adıyla çağrılır. Class = şablon, object = şablondan üretilen, KENDİNE ÖZGÜ verilere sahip gerçek araba.`, en: `A class is like a car factory's BLUEPRINT — fields for color, speed, model are defined, but no one can ever drive the blueprint itself. The __init__ method is the job of filling in those fields for every car that rolls off the line: write TestRunner("Login Test", "Chrome") and Python effectively does "produce a new car, make its color Chrome." Here's a real question: why does Python raise an error if you give __init__ FEWER arguments than it expects? Because if the blueprint says "every car MUST have an engine," producing a car without one is meaningless — Java's constructors give the exact same guarantee, just under a different name. Class = blueprint, object = an actual car built from it, carrying its OWN specific data.` } },
      { type: 'text', content: { tr: "Java'da constructor açıkça yazılır: public Car(String color) {...}. Python'da __init__ metodu constructor görevi görür. Python'daki 'self', Java'daki 'this' gibidir — ama Python'da her metoda açıkça yazılmalıdır.", en: "Java constructors are explicit: public Car(String color) {}. Python uses __init__ as the constructor. Python's 'self' is like Java's 'this' — but must be written explicitly in every method." } },
      { type: 'code', language: 'python', code: `# Python Classes — QA Engineer Example
class TestResult:
    # Class attribute — shared by all instances
    company = "QA Corp"

    def __init__(self, test_name, status):  # __init__ = constructor
        self.test_name = test_name          # instance attribute
        self.status = status                # instance attribute
        self.duration = 0.0                 # default value

    def set_duration(self, ms):             # instance method
        self.duration = ms

    def summary(self):                      # method using self
        return f"[{self.status}] {self.test_name} ({self.duration}ms)"

    def __str__(self):                      # like Java toString()
        return self.summary()

# Create instances
r1 = TestResult("login_test", "PASS")      # calls __init__
r1.set_duration(342)

r2 = TestResult("checkout_test", "FAIL")
r2.set_duration(1205)

print(r1)                                   # [PASS] login_test (342ms)
print(r2)                                   # [FAIL] checkout_test (1205ms)
print(TestResult.company)                   # QA Corp` },
      { type: 'editor', lang: 'python', defaultCode: `# Create a BankAccount class
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        print(f"Deposited {amount}. Balance: {self.balance}")

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient funds!")
        else:
            self.balance -= amount
            print(f"Withdrew {amount}. Balance: {self.balance}")

acc = BankAccount("Alice", 1000)
acc.deposit(500)
acc.withdraw(200)
acc.withdraw(2000)`,
        expected: `Deposited 500. Balance: 1500
Withdrew 200. Balance: 1300
Insufficient funds!` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Classes' }, columns: ['Java', 'Python'], rows: [
        { concept: 'Constructor', java: 'public MyClass(int x) { this.x = x; }', python: 'def __init__(self, x): self.x = x' },
        { concept: 'Instance method', java: 'public void doIt() { ... }', python: 'def do_it(self): ...' },
        { concept: 'toString', java: '@Override public String toString()', python: 'def __str__(self):' },
        { concept: 'Access modifier', java: 'private int x; (enforced)', python: '_x or __x (convention only)' },
      ]},
      { type: 'quiz', question: { tr: "Python'da __init__ metodunun ilk parametresi nedir?", en: 'What is the first parameter of a Python __init__ method?' }, options: [{ id: 'a', text: 'this' }, { id: 'b', text: 'self' }, { id: 'c', text: 'cls' }, { id: 'd', text: 'me' }], correct: 'b', explanation: { tr: "'self' bu sınıfın o anki instance'ını temsil eder — Java'daki 'this' gibi. Python'da her instance metoduna açıkça yazılır.", en: "'self' represents the current instance of the class — like Java's 'this'. It must be written explicitly in every instance method in Python." } ,
        retryQuestion: {
      "question": {
            "tr": "Python sınıf metodlarında (instance methods) nesnenin kendisini ifade eden standart parametre adı nedir?",
            "en": "What is the standard parameter name for the object itself in Python instance methods?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "instance"
            },
            {
                  "id": "b",
                  "text": "self"
            },
            {
                  "id": "c",
                  "text": "this"
            },
            {
                  "id": "d",
                  "text": "current"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python'da instance metodlarının ilk parametresi, nesnenin kendisine referans verir ve geleneksel olarak 'self' adıyla tanımlanır.",
            "en": "In Python, the first parameter of instance methods refers to the object itself and is conventionally named 'self'."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 20 — Inheritance
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Inheritance', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🧬', content: { tr: `Kalıtım, bir ailenin DNA'sını çocuğa aktarması gibi — ElectricCar, Car'dan türetilirse, Car'ın tüm özellikleri (renk, hız) otomatik olarak ElectricCar'da da vardır, üstüne pil kapasitesi eklenir. Ama burada düşünmeye değer bir tuzak var: Dog(Animal) sınıfının __init__ metodunda super().__init__(name) çağırmayı UNUTURSAN, ne olur? Animal'ın kendi __init__'i hiç çalışmaz — yani self.name asla atanmaz, ve bark() metodu çağrıldığında "AttributeError: no attribute 'name'" patlar. Java'da super(name) çağırmazsan derleyici seni otomatik olarak (eğer parametresiz bir constructor varsa) kurtarır veya hata verir — Python'da bu SESSİZCE atlanır, sadece metod çağrıldığında patlar. Yani kalıtım miras alır ama hiçbir şeyi OTOMATİK başlatmaz — sen tetiklemezsen, üst sınıfın kurulumu hiç çalışmaz.`, en: `Inheritance is like a family passing down DNA — if ElectricCar inherits from Car, all of Car's properties (color, speed) automatically exist in ElectricCar too, with battery capacity added on top. But here's a trap worth thinking through: if Dog(Animal)'s __init__ FORGETS to call super().__init__(name), what happens? Animal's own __init__ never runs — meaning self.name is never set, and calling bark() later blows up with "AttributeError: no attribute 'name'". In Java, skipping a super() call either gets auto-handled (if a no-arg constructor exists) or flagged by the compiler — in Python it's SILENTLY skipped, and only explodes once that method actually gets called. So inheritance passes down properties, but it doesn't AUTOMATICALLY initialize anything — if you don't trigger it, the parent's setup simply never runs.` } },
      { type: 'text', content: { tr: "Java'da 'extends' keyword'ü kullanılır: class Dog extends Animal. Python'da parantez içinde yazılır: class Dog(Animal). Her iki dilde de 'super()' ile parent constructor çağrılır.", en: "Java uses 'extends': class Dog extends Animal. Python puts the parent in parentheses: class Dog(Animal). Both languages use super() to call the parent constructor." } },
      { type: 'code', language: 'python', code: `# Python Inheritance — Test Framework Example
class BaseTest:
    """Parent class with shared test behavior."""
    def __init__(self, browser="chrome"):
        self.browser = browser              # inherited by all subclasses
        self.results = []

    def log(self, msg):                     # shared method — all tests can use this
        print(f"[{self.browser.upper()}] {msg}")
        self.results.append(msg)

    def teardown(self):
        self.log("Test complete.")

class LoginTest(BaseTest):                  # inherits from BaseTest
    def __init__(self, browser, base_url):
        super().__init__(browser)           # call parent __init__ — like super() in Java
        self.base_url = base_url

    def run(self):
        self.log(f"Navigating to {self.base_url}/login")
        self.log("Filling credentials...")
        self.log("Asserting redirect to dashboard")
        self.teardown()                     # inherited method

class ApiTest(BaseTest):                    # different child, same parent
    def run(self, endpoint):
        self.log(f"GET {endpoint}")
        self.log("Asserting 200 OK")
        self.teardown()

t1 = LoginTest("firefox", "https://shop.example.com")
t1.run()
t2 = ApiTest("chrome")
t2.run("/api/users")` },
      { type: 'editor', lang: 'python', defaultCode: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} makes a sound"

class Dog(Animal):
    def speak(self):                        # override parent method
        return f"{self.name} says: Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says: Meow!"

animals = [Dog("Rex"), Cat("Whiskers"), Animal("Unknown")]
for a in animals:
    print(a.speak())`,
        expected: `Rex says: Woof!
Whiskers says: Meow!
Unknown makes a sound` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Inheritance' }, columns: ['Java', 'Python'], rows: [
        { concept: 'Extend class', java: 'class Dog extends Animal {}', python: 'class Dog(Animal): ...' },
        { concept: 'Call parent', java: 'super(name);', python: 'super().__init__(name)' },
        { concept: 'Override', java: '@Override void speak()', python: 'def speak(self): (no annotation)' },
        { concept: 'Multiple inheritance', java: 'Not supported (use interface)', python: 'class C(A, B): # supported!' },
      ]},
      { type: 'quiz', question: { tr: "Python'da parent class constructor'ını çağırmak için ne kullanılır?", en: 'How do you call the parent class constructor in Python?' }, options: [{ id: 'a', text: 'parent().__init__()' }, { id: 'b', text: 'super().__init__()' }, { id: 'c', text: 'this.__init__()' }, { id: 'd', text: 'base.__init__()' }], correct: 'b', explanation: { tr: "super().__init__() parent class'ın constructor'ını çağırır. Java'daki super() gibi — ama Python'da açıkça super().__init__() yazılır.", en: "super().__init__() calls the parent class constructor. Like Java's super() — but in Python you must explicitly call super().__init__()." } ,
        retryQuestion: {
      "question": {
            "tr": "Bir alt sınıf (child class) içinde üst sınıfın (parent class) constructor metodunu tetiklemek için hangi yapı kullanılır?",
            "en": "Which structure is used to trigger the parent class constructor within a child class?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "parent.init()"
            },
            {
                  "id": "b",
                  "text": "super().__init__()"
            },
            {
                  "id": "c",
                  "text": "base.constructor()"
            },
            {
                  "id": "d",
                  "text": "self.parent()"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "super() fonksiyonu, üst sınıfın metodlarına erişmemizi sağlar. Constructor'ı çağırmak için __init__ metodunu super() üzerinden çağırmamız gerekir.",
            "en": "The super() function allows access to parent class methods. To call the constructor, we must invoke the __init__ method via super()."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 21 — Scope
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Scope', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🔭', content: { tr: `Scope, bir odanın görüş alanı gibi — odanın İÇİNDE bıraktığın bir not, dışarıdan görünmez; bir fonksiyon içindeki değişken de aynı şekilde dışarıdan erişilemez. Ama tersi soru daha ilginç: dışarıdaki (global) bir değişkene fonksiyon İÇİNDEN dokunabilir misin? test_counter = 0 yazıp fonksiyon içinde test_counter += 1 dersen, Python bunu SESSİZCE yerel bir değişken sayar ve "referenced before assignment" hatası fırlatır — çünkü atama yapan her satır, Python'a "bu artık YEREL" der, sen istemesen de. Çözüm: fonksiyonun ilk satırına "global test_counter" eklemek, yani Python'a "hayır, dışarıdaki odadan bahsediyorum" demek. Java'da bu kavram bile yok — instance/static field'lar zaten açıkça tanımlıdır, Python'un bu "varsayılan yerel" davranışı bambaşka bir akıl yürütme ister.`, en: `Scope is like a room's line of sight — a note left INSIDE the room is invisible from outside; a variable inside a function is just as unreachable from outside it. But the more interesting question runs backward: can a function reach OUT and touch a global variable? Write test_counter = 0, then test_counter += 1 inside a function, and Python SILENTLY treats it as a local variable and throws "referenced before assignment" — because any line that assigns to a name tells Python "this is now LOCAL," whether you meant it or not. The fix: add "global test_counter" as the function's first line, telling Python "no, I mean the one out in the outer room." Java doesn't even have this concept — instance/static fields are always explicitly declared, so Python's "assignment makes it local by default" rule demands a genuinely different way of thinking.` } },
      { type: 'text', content: { tr: "Python LEGB kuralını kullanır: Local → Enclosing → Global → Built-in. Java'da benzer kural: yerel değişken → metod → sınıf → paket. 'global' keyword'ü ile Python'da global değişkene yazılabilir — ama bu pratikte kaçınılması gereken bir pattern.", en: "Python uses the LEGB rule: Local → Enclosing → Global → Built-in. Java has a similar rule. The 'global' keyword allows writing to a global variable — but this pattern is generally avoided in practice." } },
      { type: 'code', language: 'python', code: `# Python Scope — LEGB Rule
x = "global"                    # Global scope — visible everywhere

def outer():
    x = "enclosing"             # Enclosing scope

    def inner():
        x = "local"             # Local scope — shadows outer x
        print(f"inner: {x}")    # local

    inner()
    print(f"outer: {x}")        # enclosing

outer()
print(f"global: {x}")           # global

# global keyword — modify global from inside function
counter = 0

def increment():
    global counter              # declare we want to write to global
    counter += 1

increment()
increment()
print(f"Counter: {counter}")    # 2

# nonlocal — modify enclosing scope variable
def make_counter():
    count = 0
    def tick():
        nonlocal count          # modify enclosing count
        count += 1
        return count
    return tick

c = make_counter()
print(c(), c(), c())            # 1 2 3` },
      { type: 'editor', lang: 'python', defaultCode: `# Test scope understanding
total = 0

def add(n):
    global total
    total += n

add(5)
add(3)
add(2)
print(f"Total: {total}")        # Should print 10`,
        expected: `Total: 10` },
      { type: 'quiz', question: { tr: "Python'da LEGB kuralında 'E' neyi temsil eder?", en: "In Python's LEGB rule, what does 'E' stand for?" }, options: [{ id: 'a', text: 'External' }, { id: 'b', text: 'Enclosing' }, { id: 'c', text: 'Exported' }, { id: 'd', text: 'Extended' }], correct: 'b', explanation: { tr: "LEGB = Local, Enclosing, Global, Built-in. Python değişkeni bu sırayla arar. Enclosing, iç içe fonksiyonlarda dıştaki fonksiyonun kapsamını ifade eder.", en: "LEGB = Local, Enclosing, Global, Built-in. Python searches for variables in this order. Enclosing refers to the scope of outer functions in nested function definitions." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'daki LEGB kuralına göre, bir değişken tanımlı olduğu yerel kapsama (local) sahip değilse, Python değişkeni bir sonraki aşamada nerede arar?",
            "en": "According to the LEGB rule in Python, if a variable is not found in the local scope, where does Python search for it next?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Global kapsam",
                        "en": "Global scope"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Enclosing kapsam",
                        "en": "Enclosing scope"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Built-in kapsam",
                        "en": "Built-in scope"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "External kapsam",
                        "en": "External scope"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Python, değişkenleri LEGB sırasıyla arar: Local (Yerel), Enclosing (Kapsayan), Global ve Built-in. Yerel kapsamda bulunamayan bir değişken önce bir dış fonksiyonun kapsamında (Enclosing) aranır.",
            "en": "Python searches for variables in the LEGB order: Local, Enclosing, Global, and Built-in. If a variable is not found in the local scope, it is next searched for in the Enclosing (outer function) scope."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 22 — Modules
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Modules', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '📦', content: { tr: `Bir modül, etiketli bir araç kutusu gibi — matematik için "math" kutusunu, tarih için "datetime" kutusunu açarsın, içindeki aletleri sıfırdan üretmen gerekmez. Ama burada gerçekten düşünmeye değer bir ayrım var: "from math import sqrt" ile "import math" arasındaki fark nedir? Birincisi SADECE sqrt aletini kutudan çıkarıp masana koyar — math.sqrt(16) YAZAMAZSIN, çünkü "math" adı hiç tanımlı değil, sadece sqrt çağrılabilir. İkincisi TÜM kutuyu masaya koyar, her aleti math.şu_şekilde çağırırsın. Java'da import java.util.List sadece o sınıfı görünür yapar — birebir aynı mantık. Karıştırırsan "NameError: name 'math' is not defined" hatası alırsın; bu, hangi import stilini seçtiğini HATIRLAMAN gerektiğini gösterir.`, en: `A module is like a labeled toolbox — open "math" for math operations, "datetime" for date work, and you never build those tools from scratch. But here's a distinction genuinely worth thinking through: what's the difference between "from math import sqrt" and "import math"? The first ONLY takes the sqrt tool out of the box and puts it on your desk — you CANNOT write math.sqrt(16), because the name "math" was never defined, only sqrt itself is callable. The second puts the WHOLE box on your desk, and you call every tool as math.something. Java's import java.util.List works the same way — it only makes that one class visible. Mix the two up and you get "NameError: name 'math' is not defined" — a reminder that you need to remember which import style you actually chose.` } },
      { type: 'text', content: { tr: "Java'da import java.util.List gibi paket import edilir. Python'da import math veya from math import sqrt. Python'da kendi modülünü yazmak da çok kolay — .py dosyası oluştur, import et.", en: "Java imports packages like import java.util.List. Python uses import math or from math import sqrt. Writing your own module in Python is simple — just create a .py file and import it." } },
      { type: 'code', language: 'python', code: `import os                       # operating system interface
import sys                      # system-specific parameters
import json                     # JSON encode/decode
from datetime import datetime   # import specific class from module
from math import sqrt, pi       # import multiple names

# os module — file system operations
print(os.getcwd())              # current working directory
print(os.path.exists("/tmp"))   # True/False — check if path exists

# sys module — interpreter info
print(sys.version)              # Python version string
print(sys.platform)             # 'linux', 'win32', 'darwin'

# math module
print(sqrt(144))                # 12.0
print(round(pi, 4))             # 3.1416

# datetime module
now = datetime.now()
print(now.strftime("%Y-%m-%d %H:%M"))  # 2024-01-15 14:30

# Custom module (if you had a file qa_helpers.py):
# import qa_helpers
# qa_helpers.take_screenshot(driver)
print("Modules loaded successfully")` },
      { type: 'editor', lang: 'python', defaultCode: `import random
import string

# Generate a random test user
def generate_user():
    suffix = ''.join(random.choices(string.digits, k=4))
    email = f"testuser{suffix}@qa.example.com"
    return {"email": email, "id": int(suffix)}

for i in range(3):
    user = generate_user()
    print(user)` },
      { type: 'quiz', question: { tr: "Python'da math modülünden sadece sqrt fonksiyonunu import etmek için hangi syntax kullanılır?", en: 'Which syntax imports only sqrt from the math module?' }, options: [{ id: 'a', text: 'import math.sqrt' }, { id: 'b', text: 'from math import sqrt' }, { id: 'c', text: 'include math: sqrt' }, { id: 'd', text: 'using math import sqrt' }], correct: 'b', explanation: { tr: "'from math import sqrt' sadece sqrt'yi import eder. Java'daki static import gibi: import static java.lang.Math.sqrt; Python'da bu şekilde kullanılır.", en: "'from math import sqrt' imports only sqrt. Like Java's static import: import static java.lang.Math.sqrt; This is the Python equivalent." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 'random' modülü içerisinden 'randint' fonksiyonunu doğrudan çağırmak için doğru import ifadesi hangisidir?",
            "en": "Which import statement allows you to call the 'randint' function directly from the 'random' module?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "import random.randint",
                        "en": "import random.randint"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "from random import randint",
                        "en": "from random import randint"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "get random.randint",
                        "en": "get random.randint"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "include random: randint",
                        "en": "include random: randint"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "'from module_name import function_name' yapısı, belirtilen fonksiyonu mevcut isim uzayına doğrudan aktarır, böylece modül adını belirtmeden çağırabiliriz.",
            "en": "The 'from module_name import function_name' structure imports the specified function directly into the current namespace, allowing you to call it without prefixing the module name."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 23 — Try...Except (Error Handling)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Try...Except', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🛡️', content: { tr: `Try-except, bisiklet kaskı gibi — düşebilirsin ama kask varsa ciddi bir şey olmaz; except bloğu, kodun "düşmesini" yakalar. Ama gerçek beceri, HANGİ kaskı takacağını bilmek: "except TypeError" yazıp gerçekte fırlatılan hata ValueError ise, except hiç DEVREYE GİRMEZ — yanlış kaskı takmışsın, düşme yine de seni yaralar. int("abc") çalıştığında Python ValueError fırlatır, TypeError değil — bu ayrımı bilmemek, "except bloğum çalışmıyor" diye saatlerce debug etmene yol açar. Java'da catch (SpecificException e) aynı disiplini ister; genel bir "catch hepsini yakalar" alışkanlığı (except: veya catch (Exception e)) ise gerçek hatayı GİZLER — QA'de sessizce yutulan bir bug, görünür bir hatadan çok daha tehlikelidir.`, en: `Try-except is like a bike helmet — you might fall, but with the helmet nothing serious happens; the except block catches the code's "fall." But the real skill is knowing WHICH helmet to wear: write "except TypeError" when the actual error raised is ValueError, and the except block never ACTIVATES at all — wrong helmet, the fall still hurts. Running int("abc") raises ValueError, not TypeError — not knowing that distinction is exactly why people spend hours debugging "why isn't my except block catching this?" Java's catch (SpecificException e) demands the same discipline; a lazy catch-all habit (bare except: or catch (Exception e)) HIDES the real error — and in QA, a silently swallowed bug is far more dangerous than a visible one.` } },
      { type: 'text', content: { tr: "Java'da try-catch-finally kullanılır. Python'da da aynı yapı var: try-except-finally. Java'da Exception sınıfından türetme — Python'da da aynı. Fark: Python'da as keyword'ü ile exception nesnesine erişilir.", en: "Java uses try-catch-finally. Python has the same structure: try-except-finally. Both inherit from a base Exception class. Difference: Python uses the 'as' keyword to access the exception object." } },
      { type: 'code', language: 'python', code: `# Python Error Handling — QA Patterns
def safe_divide(a, b):
    try:
        result = a / b              # might raise ZeroDivisionError
        return result
    except ZeroDivisionError:       # specific exception — like catch(ArithmeticException e)
        print("Cannot divide by zero!")
        return None
    except TypeError as e:          # 'as e' gives access to error object
        print(f"Wrong type: {e}")
        return None
    else:                           # runs only if NO exception (no Java equivalent)
        print("Division OK")        # Note: this is after return, so only runs if not returned
    finally:
        print("Division attempted") # ALWAYS runs — like Java finally

# Multiple exception types
def read_config(path):
    try:
        with open(path) as f:
            return f.read()
    except FileNotFoundError:
        print(f"Config not found: {path}")
    except PermissionError:
        print("No read permission")
    except (IOError, OSError) as e:  # catch multiple types at once
        print(f"IO error: {e}")
    return None

# Custom exception
class TestFailedError(Exception):
    def __init__(self, test_name, expected, actual):
        super().__init__(f"Test '{test_name}' failed: expected={expected}, actual={actual}")
        self.test_name = test_name

try:
    raise TestFailedError("login_test", "dashboard", "error_page")
except TestFailedError as e:
    print(f"Caught: {e}")

print(safe_divide(10, 2))` },
      { type: 'editor', lang: 'python', defaultCode: `# Practice: handle multiple errors gracefully
def get_user_age(data, key):
    try:
        age = data[key]
        return int(age)
    except KeyError:
        print(f"Key '{key}' not found in data")
    except ValueError:
        print(f"Cannot convert '{data.get(key)}' to integer")
    return -1

print(get_user_age({"age": "25"}, "age"))         # 25
print(get_user_age({"age": "abc"}, "age"))        # ValueError
print(get_user_age({"name": "Ali"}, "age"))       # KeyError`,
        expected: `25
Cannot convert 'abc' to integer
-1
Key 'age' not found in data
-1` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Error Handling' }, columns: ['Java', 'Python'], rows: [
        { concept: 'Try block', java: 'try { ... }', python: 'try: ...' },
        { concept: 'Catch', java: 'catch (IOException e) { }', python: 'except IOError as e:' },
        { concept: 'Finally', java: 'finally { }', python: 'finally:' },
        { concept: 'Multiple catches', java: 'catch (A | B e)', python: 'except (A, B) as e:' },
        { concept: 'Else (no exception)', java: 'not available', python: 'else: (runs if no exception)' },
      ]},
      { type: 'quiz', question: { tr: "Python'da exception olmadığında çalışan blok hangisidir?", en: 'Which block in Python runs only when no exception occurs?' }, options: [{ id: 'a', text: 'finally' }, { id: 'b', text: 'else' }, { id: 'c', text: 'clean' }, { id: 'd', text: 'ok' }], correct: 'b', explanation: { tr: "'else' bloğu try bloğu exception fırlatmadan tamamlandığında çalışır. Java'da bu bloğun karşılığı yok — Python'a özgü.", en: "The 'else' block runs only when the try block completes without raising an exception. Java has no equivalent — this is unique to Python." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'daki 'try-except-else-finally' yapısında, hata oluşsa da oluşmasa da kodun her zaman çalışmasını istediğimiz blok hangisidir?",
            "en": "In the 'try-except-else-finally' structure in Python, which block is guaranteed to run regardless of whether an exception occurs?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "finally",
                        "en": "finally"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "else",
                        "en": "else"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "catch",
                        "en": "catch"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "except",
                        "en": "except"
                  }
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "'finally' bloğu, try-except süreci nasıl sonuçlanırsa sonuçlansın (hata olsa da olmasa da) kaynakları serbest bırakmak veya temizlik yapmak için her zaman çalıştırılır.",
            "en": "The 'finally' block is always executed regardless of how the try-except block finishes, making it ideal for cleanup operations or closing resources."
      }
}
},
      {
        type: 'python-flow-diagram',
        titleEn: 'Try / Except / Else / Finally — Full Error Handling Flow',
        titleTr: 'Try / Except / Else / Finally — Hata Yönetimi Akışı',
        steps: [
          { type: 'action', code: 'try:\n    response = requests.get(url)', desc: 'Attempt the risky operation', descTr: 'Riskli işlem denenir' },
          { type: 'condition', code: 'Exception raised?', desc: 'Did the code inside try fail?', descTr: 'try bloğu hata verdi mi?', branch: { true: 'except block', false: 'else block' } },
          { type: 'error', code: 'except RequestException as e:\n    log(e)', desc: 'Handle the specific error', descTr: 'Belirli hatayı yakala ve işle' },
          { type: 'action', code: 'else:\n    assert response.status_code == 200', desc: 'Runs ONLY when no exception', descTr: 'SADECE hata yoksa çalışır' },
          { type: 'end', code: 'finally:\n    session.close()', desc: 'ALWAYS runs — cleanup resources', descTr: 'HER ZAMAN çalışır — kaynak temizliği' },
        ],
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 24 — JSON
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'JSON', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🔄', content: { tr: `JSON, bir Python programı ile bir Java programının ortak konuştuğu nötr bir dil gibi — ikisi de kendi "ana dilini" (dict, HashMap) bırakıp ortak bir formata geçer. Ama burada gerçek bir tuzak var: '{"retries": "3", "timeout": 30}' JSON'ını okuduğunda, "retries" tırnak İÇİNDE yazıldığı için Python'a STRING olarak gelir, "timeout" tırnaksız olduğu için sayı olarak gelir — ikisi de aynı satırda, farklı davranır. config["retries"] * config["timeout"] yazarsan, Python hata FIRLATMAZ ama "3" * 30 işlemini "333333..." (30 kez tekrarlanan string) yapar — matematik hiç gerçekleşmez! json.dump() ile yazarken de aynı dikkat gerekir: bir dosyayı "with open(...) as f:" ile açıp kapatmak, dosyanın YARIM yazılmış halde kalmasını engeller. Peki JSON madem "ortak dil", neden hâlâ tip sürprizleriyle uğraşıyoruz — format standart değil mi? Format standart, ama JSON'ın tip kümesi bilerek FAKİRDİR: string, number, boolean, null, array, object. Tarih tipi yoktur, ondalık hassasiyet garantisi yoktur, tam sayı ile ondalık ayrımı yoktur. Yani JSON'a yazdığın her zengin tip, karşı tarafta yeniden yorumlanmak zorundadır — Java'da Jackson ile bir POJO'ya map ederken LocalDate için ayrı bir formatter yazmanın sebebi tam olarak budur. Python'da ise dict esnek olduğu için bu dönüşüm ATLANIR ve hata çalışma zamanına ertelenir. QA açısından kural: API response'undan gelen bir değeri assert etmeden önce tipini de doğrula — assert config["retries"] == 3 ile assert config["retries"] == "3" arasındaki fark, gerçek bir contract bug'ı ile geçen bir test arasındaki farktır.`, en: `JSON is like a neutral language a Python program and a Java program both happen to speak — each sets aside its "native tongue" (dict, HashMap) and switches to a shared format. But there's a real trap here: parse '{"retries": "3", "timeout": 30}' and "retries" arrives as a STRING (because it's quoted in the JSON), while "timeout" arrives as a number (unquoted) — same line, different behavior. Write config["retries"] * config["timeout"] and Python won't raise an error — it'll happily turn "3" * 30 into a string repeated 30 times, and no math ever happens! The same care applies when writing with json.dump(): opening and closing a file with "with open(...) as f:" prevents it from being left HALF-written if something goes wrong mid-write. So if JSON is a \"shared language\", why are we still fighting type surprises — isn't the format standardised? The format is; JSON's type set is deliberately POOR: string, number, boolean, null, array, object. There is no date type, no decimal-precision guarantee, no integer-versus-float distinction. Every rich type you write into JSON must therefore be re-interpreted on the other side — which is exactly why mapping to a POJO with Jackson in Java makes you write a formatter for LocalDate. In Python, because dict is so flexible, that conversion step gets SKIPPED and the error is deferred to runtime. The QA rule: before asserting a value from an API response, assert its type too — the gap between assert config[\"retries\"] == 3 and assert config[\"retries\"] == \"3\" is the gap between catching a real contract bug and shipping it.` } },
      { type: 'text', content: { tr: "Java'da Jackson veya Gson kütüphanesi kullanılır. Python'da standart kütüphane 'json' modülü yeterli — import etmek yeterli. json.dumps() Python'u JSON string'e, json.loads() JSON string'i Python'a çevirir.", en: "Java requires Jackson or Gson library. Python's built-in 'json' module is sufficient — just import it. json.dumps() converts Python to JSON string, json.loads() converts JSON string back to Python." } },
      { type: 'code', language: 'python', code: `import json

# Python dict → JSON string (dumps = dump string)
test_result = {
    "test_name": "login_test",
    "status": "PASS",
    "duration_ms": 342,
    "tags": ["regression", "smoke"],
    "metadata": None           # None → null in JSON
}

json_str = json.dumps(test_result, indent=2)   # indent=2 for pretty print
print(json_str)

# JSON string → Python dict (loads = load string)
api_response = '''
{
  "users": [
    {"id": 1, "email": "alice@example.com", "active": true},
    {"id": 2, "email": "bob@example.com", "active": false}
  ],
  "total": 2
}
'''

data = json.loads(api_response)
print(type(data))              # <class 'dict'>
print(data["total"])           # 2
print(data["users"][0]["email"])  # alice@example.com

# Filter active users — common QA pattern
active = [u for u in data["users"] if u["active"]]
print(f"Active users: {len(active)}")` },
      { type: 'editor', lang: 'python', defaultCode: `import json

# Parse this API response and check all tests passed
response = """
{
  "suite": "Regression Suite",
  "results": [
    {"name": "login", "status": "PASS", "ms": 342},
    {"name": "checkout", "status": "PASS", "ms": 891},
    {"name": "profile", "status": "FAIL", "ms": 1205}
  ]
}
"""

data = json.loads(response)
failed = [r for r in data["results"] if r["status"] != "PASS"]
print(f"Suite: {data['suite']}")
print(f"Total: {len(data['results'])}, Failed: {len(failed)}")
if failed:
    for f in failed:
        print(f"  FAIL: {f['name']} ({f['ms']}ms)")`,
        expected: `Suite: Regression Suite
Total: 3, Failed: 1
  FAIL: profile (1205ms)` },
      { type: 'quiz', question: { tr: "Python'da dict'i JSON string'e dönüştüren fonksiyon hangisidir?", en: 'Which function converts a Python dict to a JSON string?' }, options: [{ id: 'a', text: 'json.stringify()' }, { id: 'b', text: 'json.encode()' }, { id: 'c', text: 'json.dumps()' }, { id: 'd', text: 'json.serialize()' }], correct: 'c', explanation: { tr: "json.dumps() (dump string) Python nesnesini JSON string'e çevirir. json.loads() (load string) tersini yapar. JavaScript'teki JSON.stringify() ve JSON.parse() gibi.", en: "json.dumps() (dump string) converts Python objects to JSON string. json.loads() (load string) does the reverse. Like JavaScript's JSON.stringify() and JSON.parse()." } ,
        retryQuestion: {
      "question": {
            "tr": "Bir JSON string'ini Python sözlüğüne (dict) dönüştüren fonksiyon hangisidir?",
            "en": "Which function converts a JSON string to a Python dictionary?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "json.loads()"
            },
            {
                  "id": "b",
                  "text": "json.load()"
            },
            {
                  "id": "c",
                  "text": "json.parse()"
            },
            {
                  "id": "d",
                  "text": "json.decode()"
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "json.loads() (load string) bir JSON verisini Python nesnesine dönüştürür. json.dump() veya json.dumps() ise tersi yönde, Python nesnesini JSON verisine dönüştürür.",
            "en": "json.loads() (load string) converts JSON data into a Python object. Conversely, json.dump() or json.dumps() convert Python objects into JSON data."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 25 — RegEx
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'RegEx', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🔍', content: { tr: `Regex, "e-posta bul" gibi kaba bir arama değil — "@ işareti olan, sonrasında nokta geçen, belirli bir uzunluk aralığında olan metni bul" diyebilen hassas bir filtre. Şunu kendine sor: neden re.search(pattern, text) çağırmadan ÖNCE pattern'i tanımlamak ZORUNDASIN? Çünkü Python, pattern'i her arama için YENİDEN derler (compile eder) — onu önceden tanımlamazsan, "neyi arayacağımı bilmiyorum" der ve NameError fırlatır. r"TC-\\d+" gibi bir pattern yazarken \\d+ "bir veya daha fazla rakam" anlamına gelir — "+" işaretini unutursan, sadece TEK rakamla eşleşir ve TC-00452 yerine sadece "TC-0" bulursun. QA'de regex, form validation testlerinde ("e-posta formatı doğru mu?") ve log dosyalarından hata kodu ÇIKARMADA günlük kullanılan bir araçtır.`, en: `Regex isn't a vague "find an email" search — it's a precise filter that can say "find text with an '@', followed later by a dot, within a specific length range." Ask yourself: why MUST you define the pattern BEFORE calling re.search(pattern, text)? Because Python compiles the pattern fresh for every search — skip defining it and Python has no idea what to look for, and raises a NameError. Writing a pattern like r"TC-\\d+", the \\d+ means "one or more digits" — forget the "+" and it matches only a SINGLE digit, returning just "TC-0" instead of TC-00452. In QA, regex is an everyday tool for form validation testing ("is this email format valid?") and for EXTRACTING error codes out of log files.` } },
      { type: 'code', language: 'python', code: `import re   # regular expressions module

# Basic patterns:
# \d = digit, \w = word char, \s = whitespace
# .  = any char, * = 0+, + = 1+, ? = 0 or 1
# ^  = start of string, $ = end

# --- Email validation (common QA use case) ---
email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'

emails = ["alice@example.com", "not-an-email", "user@.com", "test@qa.org"]
for email in emails:
    is_valid = bool(re.match(email_pattern, email))
    print(f"{email}: {'VALID' if is_valid else 'INVALID'}")

# --- Extract data from text ---
log = "2024-01-15 14:32:01 ERROR test_login.py:42 Timeout after 30s"
date = re.search(r'\d{4}-\d{2}-\d{2}', log)    # find date
level = re.search(r'(ERROR|WARN|INFO)', log)      # find log level

print(f"Date: {date.group()}")                    # 2024-01-15
print(f"Level: {level.group()}")                  # ERROR

# --- Find all matches ---
text = "Test IDs: TC-001, TC-042, TC-099 passed"
ids = re.findall(r'TC-\d{3}', text)
print(f"Found: {ids}")                            # ['TC-001', 'TC-042', 'TC-099']

# --- Replace ---
masked = re.sub(r'\b\d{4}\b', '****', "Card: 1234 expires 2025")
print(masked)                                     # Card: **** expires ****` },
      { type: 'editor', lang: 'python', defaultCode: `import re

# Validate phone numbers: format must be +90-555-123-4567 or 05551234567
phone_pattern = r'^(\\+90-\\d{3}-\\d{3}-\\d{4}|0\\d{10})$'

phones = ["+90-555-123-4567", "05551234567", "5551234", "+1-555-123-4567"]
for phone in phones:
    valid = bool(re.match(phone_pattern, phone))
    print(f"{phone}: {'VALID' if valid else 'INVALID'}")`,
        expected: `+90-555-123-4567: VALID
05551234567: VALID
5551234: INVALID
+1-555-123-4567: INVALID` },
      { type: 'quiz', question: { tr: "re.findall() ve re.search() arasındaki fark nedir?", en: 'What is the difference between re.findall() and re.search()?' }, options: [{ id: 'a', text: { tr: 'Hiçbir fark yok', en: 'No difference' } }, { id: 'b', text: { tr: 'findall tüm eşleşmeleri listeler, search ilkini bulur', en: 'findall returns all matches as list, search returns first match object' } }, { id: 'c', text: { tr: 'search sadece başlangıçta arar', en: 'search only checks at the start' } }, { id: 'd', text: { tr: 'findall büyük/küçük harf duyarsız', en: 'findall is case-insensitive' } }], correct: 'b', explanation: { tr: "re.findall() tüm eşleşmeleri string listesi olarak döner. re.search() ilk eşleşmeyi Match nesnesi olarak döner — veya None. .group() ile eşleşen metni alırsın.", en: "re.findall() returns all matches as a list of strings. re.search() returns the first match as a Match object — or None. Use .group() to get the matched text." } ,
        retryQuestion: {
      "question": {
            "tr": "re.match() ve re.search() metodları arasındaki temel fark nedir?",
            "en": "What is the main difference between re.match() and re.search() methods?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Hiçbir fark yoktur",
                        "en": "There is no difference"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "re.match() sadece string'in başındaki eşleşmeleri kontrol eder",
                        "en": "re.match() only checks for a match at the beginning of the string"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "re.match() tüm eşleşmeleri döndürür",
                        "en": "re.match() returns all matches"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "re.search() sadece ilk karakteri kontrol eder",
                        "en": "re.search() only checks the first character"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "re.match() yalnızca string'in başlangıcında bir eşleşme arar. re.search() ise tüm string içerisinde herhangi bir yerdeki ilk eşleşmeyi tarar.",
            "en": "re.match() only checks for a match at the beginning of the string. re.search() scans through the entire string to find the first occurrence of the pattern."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 26 — Comprehensions
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Comprehensions', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '⚡', content: { tr: `List comprehension, "sepetteki meyvelerden sadece kırmızı olanları al" cümlesini TEK satırda yazabilmek — [tc for tc, status in results if status == "FAIL"] tam olarak bunu söyler: "results'taki her çift için, status FAIL ise tc'yi al." Ama burada düşünmeye değer bir hata kalıbı var: değişkenin adı "failed" diye yazıp koşulu YANLIŞLIKLA "if status == 'PASS'" yaparsan, Python hiçbir uyarı vermez — değişken adı sadece bir İSİMDİR, koşulu kontrol etmez. Sonuç: "failed" listesi aslında BAŞARILI testleri tutar, ve bunu fark etmeden raporlarsan yanlış bir QA metriği üretirsin. Java'da Stream API'nin .filter() metodu aynı işi yapar ama daha çok satırla — Python'un kısalığı hız kazandırır, dikkatsizlik ise sessizce ters sonuç üretir. Peki kısalık gerçekten her zaman iyi mi — bir satıra sığdırmak neden bazen kötü bir karar olur? Şu sınırı düşün: iki iç içe döngü ve iki koşul içeren bir comprehension teknik olarak geçerlidir, ama okuyan kişinin gözü artık soldan sağa değil, içeriden dışarıya gitmek zorundadır. Java'da uzun bir Stream zincirinde .filter().map().collect() en azından alt alta yazılıp adlandırılabilir; Python'da tek satıra yayıldığında bu ayrım kaybolur. Pratik ölçüt: comprehension'ı sesli okuyabiliyorsan kalsın, okumak için durup parantez saymak zorunda kaldıysan normal for döngüsüne çevir. QA açısından bu, review edilebilirlik meselesidir — test kodunu bir başkasının doğrulayamadığı yerde, testin kendisi doğrulanmamış demektir.`, en: `A list comprehension lets you write "from all fruits in the basket, take only the red ones" in ONE line — [tc for tc, status in results if status == "FAIL"] says exactly that: "for each pair in results, take tc if status is FAIL." But there's a mistake pattern genuinely worth thinking about: name the variable "failed" and then accidentally write the condition as "if status == 'PASS'", and Python won't warn you at all — the variable's NAME is just a label, it doesn't check the condition. The result: your "failed" list actually holds the PASSING tests, and reporting that without noticing produces a wrong QA metric. Java's Stream API .filter() does the same job with more lines — Python's brevity buys speed, but carelessness silently flips the result. So is brevity always a win — when does squeezing it into one line become the wrong call? Consider the boundary: a comprehension with two nested loops and two conditions is perfectly valid, but the reader's eye can no longer travel left to right, it has to go inside-out. A long Java Stream chain can at least be broken across lines and named as .filter().map().collect(); flattened into one Python line, that structure disappears. A practical test: if you can read the comprehension aloud, keep it; if you have to stop and count parentheses, turn it into a plain for loop. For QA this is a reviewability question — where a colleague cannot verify your test code, the test itself is unverified.` } },
      { type: 'code', language: 'python', code: `# List Comprehension — [expression for item in iterable if condition]
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Without comprehension (Java-style):
evens_java = []
for n in numbers:
    if n % 2 == 0:
        evens_java.append(n)

# With list comprehension:
evens = [n for n in numbers if n % 2 == 0]
squares = [n**2 for n in range(1, 6)]
print(evens)    # [2, 4, 6, 8, 10]
print(squares)  # [1, 4, 9, 16, 25]

# QA Use Case: filter test results
results = [
    {"name": "login", "status": "PASS", "ms": 342},
    {"name": "checkout", "status": "FAIL", "ms": 891},
    {"name": "profile", "status": "PASS", "ms": 215},
    {"name": "payment", "status": "FAIL", "ms": 3201},
]

failed_tests = [r["name"] for r in results if r["status"] == "FAIL"]
slow_tests = [r["name"] for r in results if r["ms"] > 500]
print(f"Failed: {failed_tests}")   # ['checkout', 'payment']
print(f"Slow: {slow_tests}")       # ['checkout', 'payment']

# Dict comprehension
durations = {r["name"]: r["ms"] for r in results}
print(durations)   # {'login': 342, 'checkout': 891, ...}

# Set comprehension (unique statuses)
statuses = {r["status"] for r in results}
print(statuses)    # {'PASS', 'FAIL'}` },
      { type: 'editor', lang: 'python', defaultCode: `# Use comprehensions to process this test data
tests = [
    {"id": "TC-001", "duration": 120, "passed": True},
    {"id": "TC-002", "duration": 2500, "passed": False},
    {"id": "TC-003", "duration": 89, "passed": True},
    {"id": "TC-004", "duration": 1800, "passed": False},
    {"id": "TC-005", "duration": 342, "passed": True},
]

# 1. Get IDs of failed tests
failed = [t["id"] for t in tests if not t["passed"]]

# 2. Get avg duration of passed tests
passed = [t["duration"] for t in tests if t["passed"]]
avg = sum(passed) / len(passed) if passed else 0

print(f"Failed: {failed}")
print(f"Avg duration of passed tests: {avg:.0f}ms")`,
        expected: `Failed: ['TC-002', 'TC-004']
Avg duration of passed tests: 184ms` },
      { type: 'quiz', question: { tr: "[x*2 for x in range(5) if x % 2 == 0] ne üretir?", en: 'What does [x*2 for x in range(5) if x % 2 == 0] produce?' }, options: [{ id: 'a', text: '[0, 2, 4, 6, 8]' }, { id: 'b', text: '[0, 4, 8]' }, { id: 'c', text: '[0, 2, 4]' }, { id: 'd', text: '[2, 4, 6, 8, 10]' }], correct: 'b', explanation: { tr: "range(5) = 0,1,2,3,4. x%2==0 filtrelemesi: 0,2,4 kalır. x*2 işlemi: 0,4,8. Sonuç: [0, 4, 8].", en: "range(5) = 0,1,2,3,4. Filter x%2==0 keeps 0,2,4. Then x*2 gives 0,4,8. Result: [0, 4, 8]." } ,
        retryQuestion: {
      "question": {
            "tr": "[x+1 for x in range(4) if x > 1] ifadesinin sonucu nedir?",
            "en": "What is the result of [x+1 for x in range(4) if x > 1]?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "[2, 3, 4]"
            },
            {
                  "id": "b",
                  "text": "[1, 2, 3]"
            },
            {
                  "id": "c",
                  "text": "[3, 4]"
            },
            {
                  "id": "d",
                  "text": "[2, 3]"
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "range(4) değerleri 0, 1, 2, 3'tür. x > 1 koşulu sağlandığında sadece 2 ve 3 değerleri kalır. x+1 işlemi uygulandığında sonuç [3, 4] olur.",
            "en": "range(4) produces 0, 1, 2, 3. The condition x > 1 filters these to only 2 and 3. Applying x+1 to these results in [3, 4]."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 27 — Iterators
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Iterators', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🎡', content: { tr: `Bir generator (yield kullanan fonksiyon), bir dondurma kuyruğu gibi — her seferinde SIRADAKI kişiyi çağırırsın, kuyruktaki HERKESİ aynı anda hafızada tutmazsın. Ama burada gerçekten önemli bir davranış var: bu kuyruk SADECE BİR KEZ baştan sona dolaşılabilir. list(ids) çağırıp kuyruğun tamamını bir kere tükettiysen, AYNI "ids" nesnesini ikinci kez list()'e çevirmek BOŞ bir sonuç verir — kuyruk zaten boşalmış, kimse kalmamış. Çözüm: ikinci geçiş için get_test_ids() fonksiyonunu YENİDEN çağırman gerekir, taze bir kuyruk açman gerekir. Java'da bunun en yakın karşılığı Stream'lerdir — bir Stream da SADECE BİR KEZ tüketilebilir, ikinci kullanım denemesi IllegalStateException fırlatır. Fikir aynı: tek seferlik tüketim, farklı hata mesajı.`, en: `A generator (a function using yield) is like an ice cream queue — each time you ask, it gives you the NEXT person, without holding everyone in the queue in memory at once. But here's a behavior that genuinely matters: that queue can only be walked through ONCE, start to finish. Call list(ids) and exhaust the whole queue, then try converting that SAME "ids" object to a list a second time, and you get nothing back — the queue is already empty, nobody's left. The fix: call get_test_ids() AGAIN for the second pass, opening a fresh queue. Java's closest equivalent is a Stream — it too can only be consumed ONCE, and a second attempt throws IllegalStateException. Same idea, different error message.` } },
      { type: 'code', language: 'python', code: `# Python Iterators and Generators
# Iterator protocol: __iter__() and __next__()

# Simple counter iterator
class TestCounter:
    def __init__(self, max_count):
        self.max = max_count
        self.current = 0

    def __iter__(self):             # returns the iterator object itself
        return self

    def __next__(self):             # returns next value
        if self.current >= self.max:
            raise StopIteration    # signals end — like Java's hasNext() returning False
        self.current += 1
        return f"TC-{self.current:03d}"

# Use in for loop — Python calls __next__ automatically
for tc in TestCounter(5):
    print(tc)                      # TC-001, TC-002, ..., TC-005

# Built-in iterators
lst = [10, 20, 30]
it = iter(lst)                     # get iterator from list
print(next(it))                    # 10
print(next(it))                    # 20
print(next(it))                    # 30

# Generator function — simpler way to create iterators
def test_ids(prefix, count):
    for i in range(1, count + 1):
        yield f"{prefix}-{i:03d}"  # yield pauses and returns value

for id in test_ids("SMOKE", 3):
    print(id)                      # SMOKE-001, SMOKE-002, SMOKE-003` },
      { type: 'editor', lang: 'python', defaultCode: `# Generator that yields test data lazily
def generate_test_users(count):
    for i in range(1, count + 1):
        yield {
            "id": i,
            "email": f"user{i:03d}@test.com",
            "role": "admin" if i == 1 else "user"
        }

# Only processes one user at a time — memory efficient!
for user in generate_test_users(5):
    print(user)`,
        expected: `{'id': 1, 'email': 'user001@test.com', 'role': 'admin'}
{'id': 2, 'email': 'user002@test.com', 'role': 'user'}
{'id': 3, 'email': 'user003@test.com', 'role': 'user'}
{'id': 4, 'email': 'user004@test.com', 'role': 'user'}
{'id': 5, 'email': 'user005@test.com', 'role': 'user'}` },
      { type: 'quiz', question: { tr: "Python'da bir generator fonksiyonu oluşturmak için hangi keyword kullanılır?", en: 'Which keyword is used to create a generator function in Python?' }, options: [{ id: 'a', text: 'return' }, { id: 'b', text: 'generate' }, { id: 'c', text: 'yield' }, { id: 'd', text: 'next' }], correct: 'c', explanation: { tr: "'yield' ile normal fonksiyon generator'a dönüşür. Her yield çağrısında değer döner ve fonksiyon duraklar. Java'da bu pattern için Iterator interface'i implement edilir.", en: "'yield' turns a normal function into a generator. Each yield returns a value and pauses the function. In Java, you'd implement the Iterator interface for this pattern." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da bir generator nesnesi döndüren bir fonksiyon yazarken değerleri teker teker üretmek için hangi anahtar kelime tercih edilir?",
            "en": "Which keyword is preferred to produce values one by one when writing a function that returns a generator object in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "def"
            },
            {
                  "id": "b",
                  "text": "return"
            },
            {
                  "id": "c",
                  "text": "yield"
            },
            {
                  "id": "d",
                  "text": "emit"
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "'yield' anahtar kelimesi fonksiyonun durumunu kaydeder ve bir sonraki çağrıya kadar bekletir. Bu, hafıza yönetimi açısından verimli bir şekilde veri akışı sağlar.",
            "en": "The 'yield' keyword saves the state of the function and pauses it until the next call. This allows for memory-efficient data streaming."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 28 — Decorators
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Decorators', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🎀', content: { tr: `Bir decorator, hediye paketleyici gibi — çikolatanın (fonksiyonun) KENDİSİNE dokunmaz, sadece etrafına bir paket (ek davranış) sarar. @pytest.fixture'ı düşün: fixture fonksiyonunun içine "bu bir fixture'dır, testlere otomatik enjekte edilsin" mantığını YAZMAZSIN — bu mantığı decorator senin için EKLER. Şimdi gerçek soru: bunu neden manuel yapmıyoruz? Çünkü "her test fonksiyonunun başına aynı log/retry/setup kodunu kopyala-yapıştır yap" yerine, bir kez "@log_call" yazıp aynı sarmalamayı 50 fonksiyona uygulayabilirsin — kod tekrarı sıfıra iner. Java'da bu kavramın en yakın akrabası annotation'lardır (@Test, @BeforeEach) — onlar da fonksiyonun KENDİSİNİ değiştirmez, framework'e "bunu nasıl çalıştıracağını" söyler.`, en: `A decorator is like a gift wrapper — it never touches the chocolate (the function) ITSELF, it just wraps extra behavior AROUND it. Think of @pytest.fixture: you don't write "this is a fixture, auto-inject me into tests" logic inside the fixture function — the decorator ADDS that behavior for you. Here's the real question: why not just do this manually? Because instead of copy-pasting the same log/retry/setup code at the top of every test function, you write "@log_call" once and apply that exact wrapping to 50 functions — duplication drops to zero. Java's closest relative to this idea is annotations (@Test, @BeforeEach) — they too don't change the function ITSELF, they tell the framework how to run it.` } },
      { type: 'text', content: { tr: "Java'da Aspect Oriented Programming (AOP) veya @annotation + proxy pattern ile benzer şeyler yapılır. Python'da decorator çok daha basit — sadece @ ile fonksiyon üstüne yaz. QA'de retry, timer, log gibi cross-cutting concerns için idealdir.", en: "Java does similar things with AOP or @annotation + proxy pattern. Python decorators are much simpler — just write @ above the function. In QA, ideal for cross-cutting concerns like retry, timer, and logging." } },
      { type: 'code', language: 'python', code: `import functools
import time

# Basic decorator — logs function calls
def log_call(func):
    @functools.wraps(func)           # preserves function metadata
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}({args}, {kwargs})")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned: {result}")
        return result
    return wrapper

@log_call                            # equivalent to: add = log_call(add)
def add(a, b):
    return a + b

add(3, 5)                            # prints call info + 8

# Decorator with parameters (factory pattern)
def retry(times=3, delay=1.0):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    print(f"Attempt {attempt}/{times} failed: {e}")
                    if attempt < times:
                        time.sleep(delay)
            raise RuntimeError(f"{func.__name__} failed after {times} attempts")
        return wrapper
    return decorator

@retry(times=3, delay=0.1)           # QA pattern: retry flaky tests
def unstable_check():
    import random
    if random.random() < 0.5:
        raise ConnectionError("Flaky network")
    return "OK"

try:
    print(unstable_check())
except RuntimeError as e:
    print(e)` },
      { type: 'editor', lang: 'python', defaultCode: `import time
import functools

# Write a timer decorator that measures execution time
def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {(end-start)*1000:.1f}ms")
        return result
    return wrapper

@timer
def slow_function(n):
    total = 0
    for i in range(n):
        total += i
    return total

result = slow_function(100000)
print(f"Result: {result}")` },
      { type: 'quiz', question: { tr: "@functools.wraps(func) ne işe yarar?", en: 'What does @functools.wraps(func) do in a decorator?' }, options: [{ id: 'a', text: { tr: 'Fonksiyonu kopyalar', en: 'Copies the function' } }, { id: 'b', text: { tr: "Wrapper'ın orijinal fonksiyonun adını ve docstring'ini korumasını sağlar", en: "Preserves the original function's name and docstring on the wrapper" } }, { id: 'c', text: { tr: 'Decorator olmadan çağrılmasını sağlar', en: 'Allows calling without the decorator' } }, { id: 'd', text: { tr: 'Performansı artırır', en: 'Improves performance' } }], correct: 'b', explanation: { tr: "@functools.wraps(func) olmadan, wrapper.__name__ 'wrapper' olur. Wraps ile orijinal fonksiyonun adı ve docstring'i korunur — debugging ve logging için önemli.", en: "Without @functools.wraps(func), wrapper.__name__ would be 'wrapper'. Wraps preserves the original name and docstring — important for debugging and logging." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da dekoratör yazarken dekoratörün meta verileri bozmasını engellemek için kullanılan standart araç nedir?",
            "en": "What is the standard tool used in Python to prevent a decorator from corrupting the metadata of the wrapped function?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "@functools.lru_cache",
                        "en": "@functools.lru_cache"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "@functools.wraps",
                        "en": "@functools.wraps"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "@staticmethod",
                        "en": "@staticmethod"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "@classmethod",
                        "en": "@classmethod"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "@functools.wraps, orijinal fonksiyonun niteliklerini (name, docstring, vb.) wrapper fonksiyonuna kopyalayarak fonksiyonun sanki orijinal haliymiş gibi davranmasını sağlar.",
            "en": "@functools.wraps copies the attributes (name, docstring, etc.) of the original function to the wrapper, ensuring the function behaves as its original self."
      }
}
},
      {
        type: 'python-flow-diagram',
        titleEn: 'Decorator — How the Wrapper Wraps the Function',
        titleTr: 'Decorator — Wrapper Fonksiyonu Nasıl Sarar',
        steps: [
          { type: 'action', code: '@retry(max=3)\ndef test_login():', desc: 'Python sees @ — starts wrapping', descTr: 'Python @ görür — sarmaya başlar' },
          { type: 'action', code: 'retry(test_login) → wrapper()', desc: 'Decorator returns a new wrapper function', descTr: 'Decorator yeni bir wrapper fonksiyonu döndürür' },
          { type: 'action', code: 'wrapper() called instead of test_login()', desc: 'All future calls go through wrapper', descTr: 'Bundan sonra test_login() yerine wrapper() çağrılır' },
          { type: 'loop', code: 'try: test_login()  # attempt 1,2,3', desc: 'Wrapper controls retry logic', descTr: 'Wrapper retry mantığını yönetir' },
          { type: 'condition', code: 'Exception raised?', desc: 'If fail: retry up to max times', descTr: 'Hata varsa max kez dene', branch: { true: 'retry ↑', false: 'return result' } },
          { type: 'end', code: 'Original test_login unmodified', desc: 'Function stays clean — decorator handles cross-cutting concerns', descTr: 'Fonksiyon sade kalır — decorator genel davranışı yönetir' },
        ],
      },

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 29 — Context Managers
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Context Managers', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🚪', content: { tr: `Context manager (with ifadesi), bir süpermarketin OTOMATİK kapısı gibi — girerken açılır, çıkarken KENDİLİĞİNDEN kapanır, sen elle iteklemek zorunda değilsin. Şimdi şunu sor: kapıyı elle kapatman gerekseydi (f = open(...) ... f.close()) ve araya bir hata girseydi ne olurdu? f.close() satırına asla ULAŞILMAZDI — dosya açık kalırdı, kaynak sızıntısı oluşurdu. with open(...) as f: yazdığında Python, blok içinde hata OLSA DA OLMASA DA dosyayı kapatmayı GARANTİ eder — try/finally'nin otomatik hali. Java'da bunun karşılığı try-with-resources'tur (try (var f = ...) { }) — aynı garanti, farklı sözdizimi. QA'de bu, "test crash oldu ama dosya handle açık kaldı, sonraki test dosyaya erişemiyor" gibi sinsi arıza zincirlerini önler.`, en: `A context manager (the with statement) is like a supermarket's AUTOMATIC door — it opens as you walk in, closes ON ITS OWN as you leave, and you never have to push it shut yourself. Now ask: what if you HAD to close it manually (f = open(...) ... f.close()) and an error happened in between? The f.close() line would NEVER be reached — the file would stay open, leaking a resource. Write with open(...) as f: and Python GUARANTEES the file gets closed whether or not an error occurred inside the block — it's try/finally, automated. Java's equivalent is try-with-resources (try (var f = ...) { }) — same guarantee, different syntax. In QA, this prevents sneaky failure chains like "the test crashed but the file handle stayed open, so the NEXT test can't access the file."` } },
      { type: 'code', language: 'python', code: `from contextlib import contextmanager
import time

# 'with' statement — guaranteed cleanup (like try-finally)
# Instead of:
# f = open("test.txt")
# try:
#     data = f.read()
# finally:
#     f.close()   # must remember to close!

# Use 'with' — auto-closes even if exception occurs:
# with open("test.txt") as f:
#     data = f.read()

# Custom context manager using @contextmanager
@contextmanager
def test_timer(test_name):
    start = time.perf_counter()
    print(f"Starting: {test_name}")
    try:
        yield                          # code inside 'with' runs here
    finally:
        elapsed = (time.perf_counter() - start) * 1000
        print(f"Finished: {test_name} ({elapsed:.1f}ms)")

# Usage
with test_timer("login_test"):
    time.sleep(0.01)                  # simulate test work
    print("  Executing login test...")

# Class-based context manager
class DatabaseConnection:
    def __init__(self, db_name):
        self.db_name = db_name

    def __enter__(self):              # setup — called on 'with' entry
        print(f"Connecting to {self.db_name}")
        return self                   # returned as 'as' variable

    def __exit__(self, exc_type, exc_val, exc_tb):  # teardown
        print(f"Closing connection to {self.db_name}")
        return False                  # False = don't suppress exceptions

with DatabaseConnection("test_db") as db:
    print("  Running queries...")` },
      { type: 'editor', lang: 'python', defaultCode: `from contextlib import contextmanager

@contextmanager
def assert_raises(exception_type):
    """Context manager that passes only if the expected exception is raised."""
    try:
        yield
        # If we get here, no exception was raised
        raise AssertionError(f"Expected {exception_type.__name__} but no exception raised")
    except exception_type:
        print(f"OK: {exception_type.__name__} was raised as expected")
    except Exception as e:
        raise AssertionError(f"Expected {exception_type.__name__}, got {type(e).__name__}: {e}")

# Test it
with assert_raises(ZeroDivisionError):
    result = 1 / 0

with assert_raises(ValueError):
    int("not a number")`,
        expected: `OK: ZeroDivisionError was raised as expected
OK: ValueError was raised as expected` },
      { type: 'quiz', question: { tr: "Python'da with statement kullanmanın temel avantajı nedir?", en: 'What is the main advantage of using a with statement in Python?' }, options: [{ id: 'a', text: { tr: 'Daha hızlı çalışır', en: 'It runs faster' } }, { id: 'b', text: { tr: 'Exception olsa bile cleanup kodu garanti çalışır', en: 'Cleanup code runs guaranteed even if an exception occurs' } }, { id: 'c', text: { tr: 'Sadece dosya işlemleri için kullanılır', en: 'Can only be used with files' } }, { id: 'd', text: { tr: "try/except'e gerek bırakmaz", en: "Eliminates the need for try/except" } }], correct: 'b', explanation: { tr: "with statement, __exit__ metodunun exception durumunda bile çalışmasını garanti eder. Java'daki try-with-resources gibi: try (Resource r = new Resource()). Kaynak sızıntısını önler.", en: "The with statement guarantees __exit__ runs even if an exception occurs. Like Java's try-with-resources: try (Resource r = new Resource()). Prevents resource leaks." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da bağlam yöneticilerinin (context managers) 'with' bloğu ile kullanılmasının sağladığı temel teknik kazanç nedir?",
            "en": "What is the core technical benefit of using context managers with the 'with' block in Python?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Kodun satır sayısını azaltması",
                        "en": "Reduces lines of code"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Kaynakların otomatik ve güvenli bir şekilde kapatılması (Resource management)",
                        "en": "Automatic and safe resource management"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Değişkenlerin kapsamını kısıtlaması",
                        "en": "Limits variable scope"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Tip güvenliğini artırması",
                        "en": "Improves type safety"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "with bloğu, __enter__ ve __exit__ metodlarını tetikleyerek hata oluşsa dahi kaynakların (dosya, socket, veritabanı bağlantısı) serbest bırakılmasını sağlar.",
            "en": "The with block triggers __enter__ and __exit__ methods, ensuring that resources (files, sockets, database connections) are released even if an error occurs."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 30 — Type Hints
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Type Hints', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🏷️', content: { tr: `Type hint, bir tarife "şekeri bardakla değil, gramla ölç" notunu eklemek gibi — tarif YİNE çalışır eklemesen de, ama eklersen kimse "bardak" derken hangi bardağı kastettiğini TAHMİN ETMEK zorunda kalmaz. Şimdi şunu sor: Python zaten dinamik tipliyken, neden type hint ekleyelim? Çünkü def parse_response(data: dict) -> bool: yazdığında, IDE'n fonksiyonu YANLIŞ bir tiple çağırdığında seni UYARIR — derleme zamanında değil ama yazarken. Java'da bu zorunludur (her parametre tiplenmek ZORUNDADIR); Python'da OPSİYONELDİR ve hiçbir şeyi ÇALIŞTIRMA ZAMANINDA zorlamaz — yani type hint'i yazıp yanlış tip geçirsen bile Python hata vermez, sadece statik analiz araçları (mypy gibi) seni uyarır. Yani bu bir "öneri sistemi", bir "kural" değil.`, en: `A type hint is like adding "measure sugar in grams, not cups" to a recipe — the recipe still works without it, but with it, nobody has to GUESS which cup you meant. Now ask: if Python is already dynamically typed, why bother adding type hints at all? Because writing def parse_response(data: dict) -> bool: makes your IDE WARN you the moment you call the function with the wrong type — not at compile time, but as you're typing. Java makes this MANDATORY (every parameter MUST be typed); Python makes it OPTIONAL and enforces NOTHING at runtime — write a type hint, pass the wrong type anyway, and Python won't complain; only static analysis tools (like mypy) will flag it. So it's a suggestion system, not a rule.` } },
      { type: 'text', content: { tr: "Java statically-typed — her değişkene tip belirtmek zorunlu: String name = 'Ali'. Python dynamically-typed — tip opsiyonel ama type hint ekleyebilirsin: name: str = 'Ali'. Çalışma zamanında fark yaratmaz, sadece IDE ve mypy gibi araçlar kullanır.", en: "Java is statically-typed — types are mandatory: String name = 'Ali'. Python is dynamically-typed — types are optional but you can add hints: name: str = 'Ali'. No runtime difference, only IDEs and tools like mypy use them." } },
      { type: 'code', language: 'python', code: `from typing import Optional, List, Dict, Union, Tuple, Callable

# Basic type hints
name: str = "Alice"             # string
age: int = 25                   # integer
score: float = 98.5             # float
active: bool = True             # boolean

# Function with type hints
def greet(name: str, times: int = 1) -> str:    # -> return type
    return (f"Hello, {name}! " * times).strip()

print(greet("Bob", 3))

# Complex types
def process_results(
    results: List[Dict[str, str]],  # list of string-keyed dicts
    filter_by: Optional[str] = None  # Optional = can be None or str
) -> Tuple[int, int]:               # returns (pass_count, fail_count)
    passed = sum(1 for r in results if r.get("status") == "PASS")
    failed = sum(1 for r in results if r.get("status") == "FAIL")
    return (passed, failed)

# Union type — accepts multiple types
def get_id(identifier: Union[int, str]) -> str:
    if isinstance(identifier, int):
        return f"TC-{identifier:04d}"
    return identifier

print(get_id(42))           # TC-0042
print(get_id("TC-007"))     # TC-007

# Python 3.10+ shorthand: X | Y instead of Union[X, Y]
def newer(val: int | str) -> str:
    return str(val)` },
      { type: 'editor', lang: 'python', defaultCode: `from typing import Optional, List

class TestSuite:
    def __init__(self, name: str) -> None:
        self.name = name
        self.tests: List[str] = []

    def add_test(self, test_name: str) -> None:
        self.tests.append(test_name)

    def get_test(self, index: int) -> Optional[str]:
        if 0 <= index < len(self.tests):
            return self.tests[index]
        return None

    def summary(self) -> str:
        return f"Suite '{self.name}': {len(self.tests)} tests"

suite = TestSuite("Regression")
suite.add_test("test_login")
suite.add_test("test_checkout")
print(suite.summary())
print(suite.get_test(0))
print(suite.get_test(99))   # Should return None`,
        expected: `Suite 'Regression': 2 tests
test_login
None` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Type System' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Tip zorunlu mu?', en: 'Types required?' }, java: 'Yes — compile error if missing', python: 'No — hints are optional' },
        { concept: 'Optional', java: 'Optional<String>', python: 'Optional[str] or str | None' },
        { concept: 'List type', java: 'List<String>', python: 'List[str] or list[str]' },
        { concept: 'Map type', java: 'Map<String, Integer>', python: 'Dict[str, int]' },
        { concept: 'Type check tool', java: 'javac (compile time)', python: 'mypy (separate tool)' },
      ]},
      { type: 'quiz', question: { tr: "Python'da Optional[str] ne anlama gelir?", en: 'What does Optional[str] mean in Python type hints?' }, options: [{ id: 'a', text: { tr: 'Sadece string olabilir', en: 'Can only be a string' } }, { id: 'b', text: { tr: 'String veya None olabilir', en: 'Can be a string or None' } }, { id: 'c', text: { tr: 'Tip belirtmek isteğe bağlı', en: 'The type hint is optional' } }, { id: 'd', text: { tr: 'Birden fazla string', en: 'Multiple strings' } }], correct: 'b', explanation: { tr: "Optional[str] = Union[str, None] — değer str veya None olabilir. Java'daki Optional<String> ile benzer ama Python'da None döndürebilecek fonksiyonlarda yaygın.", en: "Optional[str] = Union[str, None] — the value can be str or None. Similar to Java's Optional<String> but commonly used in Python for functions that might return None." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da Union[int, float] ifadesi neyi ifade eder?",
            "en": "What does Union[int, float] signify in Python type hints?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Sadece tamsayılar kabul edilir",
                        "en": "Only integers are accepted"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Değer bir int veya float olabilir",
                        "en": "The value can be an int or a float"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Değerlerin toplamı tipidir",
                        "en": "It is the sum of both types"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Değer None olamaz",
                        "en": "The value cannot be None"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Union, bir değişkenin belirtilen tiplerden herhangi birine sahip olabileceğini gösterir. Union[int, float], değerin ya bir tamsayı ya da bir kayan noktalı sayı olabileceği anlamına gelir.",
            "en": "Union indicates that a variable can be any of the specified types. Union[int, float] means the value can be either an integer or a floating-point number."
      }
}
},

      // ─── Interview Questions for Advanced Topics ───────────────────────────
      { type: 'interview-questions', topic: 'Python Advanced', relatedTopicId: 'python-advanced', questions: [
        { level: 'basic', q: { tr: "Python'da decorator ne işe yarar? Bir örnek ver.", en: 'What does a decorator do in Python? Give an example.' }, a: { tr: "Decorator, bir fonksiyonun davranışını değiştirmek veya genişletmek için kullanılır — orijinal fonksiyona dokunmadan. @retry, @timer, @cache gibi. def retry(func): wrapper(*args): try: func(*args) except: retry... Bir QA test framework'ünde flaky testler için @retry(times=3) dekoratörü kullanılabilir.", en: "A decorator modifies or extends a function's behavior without touching the original. Examples: @retry, @timer, @cache. In a QA test framework, @retry(times=3) can automatically retry flaky tests." } },
        { level: 'basic', q: { tr: "Python'da 'with' statement ne zaman kullanılır?", en: "When do you use the 'with' statement in Python?" }, a: { tr: "Kaynak yönetimi gereken yerlerde: dosya açma, veritabanı bağlantısı, network bağlantısı. with open('file.txt') as f: otomatik kapatır. Hata olsa bile __exit__ çalışır — Java'daki try-with-resources gibi.", en: "When resource management is needed: file operations, database connections, network connections. with open('file.txt') as f: closes automatically. __exit__ runs even if an error occurs — like Java's try-with-resources." } },
        { level: 'intermediate', q: { tr: "Python'da generator ve list arasındaki fark nedir? QA'de neden generator kullanırsın?", en: 'What is the difference between a generator and a list in Python? Why use generators in QA?' }, a: { tr: "List tüm elemanları bellekte tutar. Generator lazy — her seferinde bir eleman üretir, bellekte hepsi tutulmaz. QA'de 100.000 test verisi üretmek için generator idealdir: def gen_users(): for i in range(100000): yield {...}. Bellek tasarrufu büyük.", en: "A list holds all elements in memory. A generator is lazy — produces one element at a time, not all in memory. In QA, generators are ideal for producing large test datasets: def gen_users(): for i in range(100000): yield {...}. Significant memory savings." } },
        { level: 'advanced', q: { tr: "Python type hints runtime'da nasıl çalışır? Tip hatası olursa ne olur?", en: 'How do Python type hints work at runtime? What happens if there is a type mismatch?' }, a: { tr: "Python type hints runtime'da enforce edilmez — sadece documentation ve tool'lar (mypy, IDE) için var. def foo(x: int): pass; foo('string') çalışır, hata vermez. Hata almak için mypy ile statik analiz veya pydantic gibi bir validation kütüphanesi gerekir. Java'nın static typing'ından bu farkı bilmek önemli.", en: "Python type hints are not enforced at runtime — they are only for documentation and tools like mypy and IDEs. def foo(x: int): pass; foo('string') works without error. To get errors, use mypy for static analysis or a validation library like pydantic. This difference from Java's static typing is important to understand." } },
      ]},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 31 — Polymorphism
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Polymorphism', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🎭', content: { tr: `Polimorfizm, "ses çıkar" komutuna kedinin miyavlayıp köpeğin havlamasıdır — AYNI metod ismi (make_sound()), HER sınıfa göre farklı davranış. Şimdi gerçek soru: bu, neden sadece "şirin bir OOP özelliği" değil, QA'de PRATİK bir araç? Çünkü bir test framework'ünde her tarayıcı sınıfı (ChromeBrowser, FirefoxBrowser) aynı open() metodunu FARKLI şekilde implemente edebilir — test kodun "browser.open()" der, HANGİ tarayıcı olduğunu BİLMEK ZORUNDA değildir. Bu, "Liskov Substitution" prensibinin temelidir: bir üst sınıfın yerine HER ALT SINIF konulabilmeli, kod kırılmamalı. Java'da bu method overriding ile birebir aynı çalışır — interface tanımlar "ne" yapılacağını, her sınıf kendi "nasıl"ını yazar.`, en: `Polymorphism is a cat meowing and a dog barking at the SAME "make a sound" command — the SAME method name (make_sound()), DIFFERENT behavior per class. Here's the real question: why is this more than just a "cute OOP feature" — why does it matter PRACTICALLY in QA? Because in a test framework, each browser class (ChromeBrowser, FirefoxBrowser) can implement the same open() method DIFFERENTLY — your test code just says "browser.open()" and never needs to KNOW which browser it actually is. This is the foundation of the Liskov Substitution principle: any subclass should be swappable in place of its parent without breaking the code. Java handles this identically through method overriding — an interface defines "what" gets done, and each class writes its own "how."` } },
      { type: 'text', content: { tr: "Java'da polimorfizm interface veya abstract class ile sağlanır. Python'da duck typing ile çalışır — bir nesne gerekli metodu sağladığı sürece tip önemli değildir: 'eğer ördek gibi yürüyorsa ve ördek gibi vaklıyorsa, o bir ördektir'.", en: "In Java, polymorphism uses interfaces or abstract classes. Python uses duck typing — if an object has the required method, its type doesn't matter: 'If it walks like a duck and quacks like a duck, it's a duck'." } },
      { type: 'code', language: 'python', code: `# Python Polymorphism — Duck Typing
class Dog:
    def speak(self):
        return "Woof!"

class Cat:
    def speak(self):
        return "Meow!"

class Duck:
    def speak(self):
        return "Quack!"

# Polymorphic function — works with ANY object that has .speak()
def make_sound(animal):
    print(animal.speak())     # no type check needed!

# Same function, different behaviors:
make_sound(Dog())    # Woof!
make_sound(Cat())    # Meow!
make_sound(Duck())   # Quack!

# For loops work too — completely polymorphic
animals = [Dog(), Cat(), Duck(), Dog()]
for animal in animals:
    print(animal.speak())

# QA Example: different reporters with same interface
class HTMLReporter:
    def report(self, results): return f"<html>{results}</html>"

class JSONReporter:
    def report(self, results): return f'{{"results": "{results}"}}'

class ConsoleReporter:
    def report(self, results): print(f"[REPORT] {results}")

reporters = [HTMLReporter(), JSONReporter(), ConsoleReporter()]
for reporter in reporters:
    reporter.report("PASS: 87, FAIL: 3")` },
      { type: 'editor', lang: 'python', defaultCode: `# Polymorphism with abstract base class
from abc import ABC, abstractmethod

class TestRunner(ABC):
    @abstractmethod
    def run(self, test_name: str) -> str:
        pass

class SeleniumRunner(TestRunner):
    def run(self, test_name: str) -> str:
        return f"Selenium: {test_name} → PASS"

class PlaywrightRunner(TestRunner):
    def run(self, test_name: str) -> str:
        return f"Playwright: {test_name} → PASS"

runners = [SeleniumRunner(), PlaywrightRunner()]
for runner in runners:
    print(runner.run("test_login"))`,
        expected: `Selenium: test_login → PASS
Playwright: test_login → PASS` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Polymorphism' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Polimorfizm mekanizması', en: 'Polymorphism mechanism' }, java: 'interface / abstract class required', python: 'Duck typing — no interface needed' },
        { concept: { tr: 'Abstract metod', en: 'Abstract method' }, java: 'abstract void speak();', python: '@abstractmethod def speak(self): pass' },
        { concept: { tr: 'Runtime type check', en: 'Runtime type check' }, java: 'instanceof', python: 'isinstance(obj, ClassName)' },
        { concept: { tr: 'Override', en: 'Method override' }, java: '@Override annotation', python: 'Just define same method name' },
      ]},
      { type: 'quiz', question: { tr: "Python'da duck typing ne anlama gelir?", en: 'What does duck typing mean in Python?' }, options: [{ id: 'a', text: { tr: 'Sadece Duck sınıfıyla çalışır', en: 'Works only with Duck class' } }, { id: 'b', text: { tr: 'Nesnenin tipi değil, hangi metodları sağladığı önemlidir', en: "An object's type doesn't matter — only whether it has the required methods" } }, { id: 'c', text: { tr: 'Interface zorunludur', en: 'Interface is required' } }, { id: 'd', text: { tr: 'Java polymorphism ile aynıdır', en: 'Same as Java polymorphism' } }], correct: 'b', explanation: { tr: "Duck typing: 'Eğer ördek gibi yürüyorsa ve vaklıyorsa, o bir ördektir.' Python nesnelerin tipini değil, çağrılan metodun varlığını kontrol eder. Java'da interface zorunluyken Python'da duck typing ile herhangi bir sınıf çalışır.", en: "Duck typing: 'If it walks like a duck and quacks like a duck, it's a duck.' Python checks if the method exists, not the object's type. Java requires an interface; Python's duck typing works with any class that has the method." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 'Polimorfizm' kavramı nesne yönelimli programlamada nasıl işler?",
            "en": "How does the concept of 'Polymorphism' work in Python OOP?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Sadece miras alınan sınıflarda çalışır",
                        "en": "It works only with inherited classes"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Farklı nesnelerin aynı isimli metodları kendi türlerine göre farklı davranabilir",
                        "en": "Objects of different types can have methods with the same name that behave differently"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Metodların ismi her zaman benzersiz olmalıdır",
                        "en": "Method names must always be unique"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Nesnelerin hiçbir metodu olmamalıdır",
                        "en": "Objects must not have any methods"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Polimorfizm, duck typing ile iç içe geçer. Bir nesnenin tipi ne olursa olsun, belirli bir metodu (örneğin .calculate()) varsa, Python bu metodu çalıştırır ve nesne kendi mantığına göre sonuç üretir.",
            "en": "Polymorphism is closely related to duck typing. Regardless of the object's type, if it has a specific method (e.g., .calculate()), Python executes it, and the object behaves according to its own implementation."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 32 — Arrays (array module)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Arrays (array module)', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '📊', content: { tr: `Python'daki array, sıkı bir bagaj düzenleyicisi gibi — sadece BİR tür eşya kabul eder (hep int, hep float), karışık koyamazsın; normal bir list ise "her şeyi atabileceğin" gelişigüzel bir çanta. Şimdi şunu sor: bu kısıtlama neden bir DEZAVANTAJ değil, bir AVANTAJ? Çünkü Python her şeyi sabit tipte tutarsa, her elemanın boyutunu ÖNCEDEN bilir — hafızada yan yana sıkıca dizebilir, "bu eleman ne tip, ne kadar yer tutuyor" diye tek tek kontrol etmesi gerekmez. Sonuç: binlerce sayısal veriyle (örn. performans test sonuçları) çalışırken array, normal listeden daha az hafıza kullanır. Java'nın int[] dizisi tam olarak bu disipliniyle çalışır — Python'un array modülü, Java geliştiricisine zaten tanıdık gelen "homojen dizi" mantığını opsiyonel olarak sunar.`, en: `Python's array module is like a strict luggage organizer — it accepts only ONE kind of item (always int, always float), no mixing allowed; a regular list is a loose bag you can throw anything into. Now ask: why is that restriction an ADVANTAGE, not a downside? Because if Python knows every element is the same fixed type, it knows each element's size IN ADVANCE — it can pack them tightly side-by-side in memory instead of checking "what type is this, how much space does it need" one by one. The payoff: working with thousands of numeric values (say, performance test results), array uses less memory than a regular list. Java's int[] array works with exactly this discipline — Python's array module offers that same "homogeneous array" logic, already familiar to a Java developer, as an opt-in choice.` } },
      { type: 'text', content: { tr: "Python'da normal list zaten dinamik ve esnek. array modülü çok sayısal veriyle çalışırken bellek optimizasyonu için kullanılır. QA'de büyük performans ölçümü verisi işlerken yararlı olabilir. Java'daki primitive array (int[]) kavramına yakın.", en: "Python's regular list is already flexible. The array module is for memory optimization when working with large numeric data. Useful in QA for processing large performance measurement datasets. Similar to Java's primitive arrays (int[])." } },
      { type: 'code', language: 'python', code: `import array

# Create typed arrays (must specify type code)
# 'i' = signed int, 'f' = float, 'd' = double
int_arr = array.array('i', [1, 2, 3, 4, 5])
float_arr = array.array('f', [1.5, 2.5, 3.5])

# Access and modify (same as list)
print(int_arr[0])       # 1
int_arr.append(6)       # Add element
int_arr.remove(3)       # Remove value 3

# Type codes reference:
# 'b' = signed char (int, 1 byte)
# 'i' = signed int  (int, 2-4 bytes)
# 'f' = float       (4 bytes)
# 'd' = double      (8 bytes)

# QA Use: store 1M response times efficiently
response_times = array.array('f')
for _ in range(1_000_000):
    response_times.append(142.5)   # much less memory than list

print(f"Count: {len(response_times)}")
print(f"Type: {response_times.typecode}")

# Convert to list when needed
as_list = response_times.tolist()` },
      { type: 'editor', lang: 'python', defaultCode: `import array

# Typed array for test durations (milliseconds as integers)
durations = array.array('i', [120, 340, 89, 450, 220, 180])

print("Durations:", list(durations))
print("Count:", len(durations))
print("Min:", min(durations))
print("Max:", max(durations))
print("Average:", sum(durations) / len(durations))

# Add new measurement
durations.append(295)
print("After append:", list(durations))`,
        expected: `Durations: [120, 340, 89, 450, 220, 180]
Count: 6
Min: 89
Max: 450
Average: 233.16666666666666
After append: [120, 340, 89, 450, 220, 180, 295]` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Arrays' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Primitive dizi', en: 'Primitive array' }, java: 'int[] arr = {1, 2, 3};', python: "array.array('i', [1, 2, 3])" },
        { concept: { tr: 'Dinamik dizi', en: 'Dynamic array' }, java: 'ArrayList<Integer>', python: 'list (built-in, use this)' },
        { concept: { tr: 'Bellek verimliliği', en: 'Memory efficiency' }, java: 'int[] (very efficient)', python: "array.array('i') — efficient for numbers" },
        { concept: { tr: 'Tip kısıtlaması', en: 'Type restriction' }, java: 'Compile-time enforced', python: 'Runtime (typecode enforced)' },
      ]},
      { type: 'quiz', question: { tr: "Python'da array.array('i', [...]) ile list arasındaki temel fark nedir?", en: "What is the key difference between array.array('i', [...]) and a list in Python?" }, options: [{ id: 'a', text: { tr: 'array daha hızlıdır', en: 'array is faster' } }, { id: 'b', text: { tr: "array yalnızca aynı tipte veri tutar, list her tipi tutar", en: 'array holds only one data type, list holds any type' } }, { id: 'c', text: { tr: 'array değiştirilemez (immutable)', en: 'array is immutable' } }, { id: 'd', text: { tr: 'array sırasız', en: 'array is unordered' } }], correct: 'b', explanation: { tr: "array.array tek bir tip (int, float vb.) tutar ve bu sayede bellekte daha verimlidir. Python list her tipte veri tutabilir. QA'de büyük sayısal veri setlerinde array kullanmak bellek tasarrufu sağlar.", en: "array.array holds only one type (int, float, etc.) making it memory efficient. Python's list holds any type. Using array for large numeric datasets in QA saves memory." } ,
        retryQuestion: {
      "question": {
            "tr": "Python'da 'list' veri yapısının 'array.array' ile kıyaslandığında dezavantajı nedir?",
            "en": "What is the downside of using a 'list' in Python compared to an 'array.array'?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Daha az metot içerir",
                        "en": "It contains fewer methods"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Bellekte daha fazla yer kaplar ve çoklu tip desteği nedeniyle daha az verimlidir",
                        "en": "It consumes more memory and is less efficient due to multi-type support"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Eleman eklemek daha yavaştır",
                        "en": "Appending elements is slower"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Sadece okunabilir bir yapıdır",
                        "en": "It is a read-only structure"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "Listeler, Python'daki esnekliği sağlamak için her elemanın tipini ayrı ayrı saklar, bu da 'array.array'in aksine daha fazla bellek kullanımına ve büyük sayısal işlemlerde yavaşlığa yol açar.",
            "en": "Lists store the type of each element separately to maintain Python's flexibility, leading to higher memory consumption and slower performance in large numerical operations compared to array.array."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 33 — Dates (datetime module)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Dates (datetime module)', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '📅', content: { tr: `datetime, "bu test ne zaman çalıştı, ne kadar sürdü?" sorularına cevap veren bir kronometre + takvim ikilisi. Ama gerçek bir QA tuzağı şurada: end = "2024-01-10" gibi bir tarihi STRING olarak tutup, sonra (end - start).days yazarsan, Python "bir datetime nesnesinden bir string ÇIKARAMAZSIN" der ve patlar — çünkü çıkarma işlemi, iki tarafın da AYNI TÜRDEN olmasını ister, tıpkı 5 elmadan 3 armut çıkaramayacağın gibi. end'i de datetime(2024, 1, 10) yaparsan, ikisi de "aynı dilde" konuşur ve fark hesaplanabilir hale gelir. Java'da bu LocalDate/LocalDateTime ile aynı disiplini gerektirir — bir String'i bir LocalDate'ten çıkarmaya çalışsan derleyici seni anında durdurur; Python'da bu hata sadece çalışma zamanında (test sırasında) ortaya çıkar.`, en: `datetime is a stopwatch-and-calendar duo that answers "when did this test run, how long did it take?" But a real QA trap hides here: keep a date like end = "2024-01-10" as a STRING, then write (end - start).days, and Python blows up with "you can't subtract a string from a datetime" — because subtraction demands both sides be the SAME type, the same way you can't subtract 3 pears from 5 apples. Make end a datetime(2024, 1, 10) too, and suddenly both sides "speak the same language," and the difference becomes computable. Java demands the same discipline with LocalDate/LocalDateTime — try subtracting a String from a LocalDate and the compiler stops you instantly; in Python, that same mistake only surfaces at runtime, mid-test.` } },
      { type: 'code', language: 'python', code: `from datetime import datetime, date, timedelta

# Current date and time
now = datetime.now()
print(now)                          # 2024-01-15 14:30:25.123456
print(now.year, now.month, now.day) # 2024 1 15
print(now.hour, now.minute)         # 14 30

# Format dates as strings (strftime)
print(now.strftime("%Y-%m-%d"))          # 2024-01-15
print(now.strftime("%d/%m/%Y %H:%M"))    # 15/01/2024 14:30
print(now.strftime("%B %d, %Y"))         # January 15, 2024

# Parse string to datetime (strptime)
date_str = "2024-03-25"
parsed = datetime.strptime(date_str, "%Y-%m-%d")
print(parsed.year)   # 2024

# Date arithmetic with timedelta
today = date.today()
yesterday = today - timedelta(days=1)
next_week = today + timedelta(weeks=1)
print("Yesterday:", yesterday)
print("Next week:", next_week)

# QA: measure test duration
start = datetime.now()
# ... run test ...
end = datetime.now()
duration = end - start
print(f"Test took: {duration.total_seconds():.2f} seconds")

# QA: generate timestamped filename
timestamp = now.strftime("%Y%m%d_%H%M%S")
filename = f"report_{timestamp}.json"
print(filename)  # report_20240115_143025.json` },
      { type: 'editor', lang: 'python', defaultCode: `from datetime import datetime, timedelta

# Generate test report with timestamp
def create_report_filename(prefix="test_report"):
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    return f"{prefix}_{ts}.json"

# Check if a date is within the last 7 days
def is_recent(date_str: str, days: int = 7) -> bool:
    date = datetime.strptime(date_str, "%Y-%m-%d")
    cutoff = datetime.now() - timedelta(days=days)
    return date >= cutoff

print(create_report_filename())
print(create_report_filename("smoke"))

# Test recent check
print(is_recent("2020-01-01"))  # False - too old
print(is_recent(datetime.now().strftime("%Y-%m-%d")))  # True - today` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Dates' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Şimdiki zaman', en: 'Current time' }, java: 'LocalDateTime.now()', python: 'datetime.now()' },
        { concept: { tr: 'Tarih formatla', en: 'Format date' }, java: 'DateTimeFormatter.ofPattern(...)', python: 'strftime("%Y-%m-%d")' },
        { concept: { tr: 'String → tarih', en: 'Parse string' }, java: 'LocalDate.parse(str)', python: 'strptime(str, format)' },
        { concept: { tr: 'Tarih farkı', en: 'Date difference' }, java: 'ChronoUnit.DAYS.between()', python: 'timedelta and .total_seconds()' },
      ]},
      { type: 'quiz', question: { tr: "datetime.now().strftime('%Y%m%d') ne döner?", en: "What does datetime.now().strftime('%Y%m%d') return?" }, options: [{ id: 'a', text: '2024-01-15' }, { id: 'b', text: '20240115' }, { id: 'c', text: 'January 15' }, { id: 'd', text: '15/01/2024' }], correct: 'b', explanation: { tr: "'%Y' 4 haneli yıl, '%m' 2 haneli ay, '%d' 2 haneli gün döner — birleşik: '20240115'. Bu format log dosyaları ve report isimlendirmesi için yaygın kullanılır.", en: "'%Y' = 4-digit year, '%m' = 2-digit month, '%d' = 2-digit day. Combined: '20240115'. This format is commonly used for log files and report naming." } ,
        retryQuestion: {
      "question": {
            "tr": "datetime.now().strftime('%d/%m/%Y') kodu ne döndürür?",
            "en": "What does the code datetime.now().strftime('%d/%m/%Y') return?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "2024-01-15"
            },
            {
                  "id": "b",
                  "text": "15012024"
            },
            {
                  "id": "c",
                  "text": "15/01/2024"
            },
            {
                  "id": "d",
                  "text": "01/15/2024"
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "'%d' gün, '%m' ay ve '%Y' yıl değerlerini belirtilen '/' ayırıcısı ile birleştirir. Örn: 15/01/2024.",
            "en": "It combines the '%d' day, '%m' month, and '%Y' year values with the specified '/' separator. E.g., 15/01/2024."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 34 — Math (math module)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Math (math module)', difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🧮', content: { tr: `math modülü, hesap makinenin "ek fonksiyon" tuşları gibi — temel +, -, *, / için zaten dokunmadığın, ama karekök veya pi sayısı gerektiğinde açtığın bir bölüm. Peki neden bu fonksiyonlar yerleşik (built-in) DEĞİL de bir modülde? Çünkü Python, "her programın HER aracı kullanması gerekmez" felsefesini benimser — math'i import etmezsen, o kod hiç hafızaya yüklenmez, programın daha hafif kalır. Java'da Math sınıfı (Math.sqrt(), Math.PI) hiçbir import GEREKTİRMEDEN her yerde hazır durur — bu, "varsayılan olarak her şey görünür olsun" tasarım felsefesinin tam tersidir. QA'de performans testi sonuçlarının standart sapmasını hesaplarken math.sqrt() günlük kullanılan bir araçtır.`, en: `The math module is like your calculator's "extra function" panel — untouched for plain +, -, *, /, but opened the moment you need a square root or the pi constant. So why aren't these built in directly instead of living in a module? Because Python follows the philosophy "not every program needs every tool" — skip importing math, and that code never even loads into memory, keeping your program leaner. Java's Math class (Math.sqrt(), Math.PI) sits available everywhere with NO import required at all — the exact opposite design philosophy of "everything visible by default." In QA, math.sqrt() is an everyday tool when calculating the standard deviation of performance test results.` } },
      { type: 'code', language: 'python', code: `import math

# Constants
print(math.pi)          # 3.141592653589793
print(math.e)           # 2.718281828459045
print(math.inf)         # inf (infinity)

# Rounding
print(math.ceil(4.2))   # 5  — round UP always
print(math.floor(4.8))  # 4  — round DOWN always
print(round(4.5))       # 4  — banker's rounding (built-in)

# Power and roots
print(math.sqrt(16))    # 4.0 — square root
print(math.pow(2, 10))  # 1024.0 — power (returns float)
print(2 ** 10)          # 1024   — power (returns int)

# Logarithm
print(math.log(100))          # 4.60... — natural log (ln)
print(math.log(100, 10))      # 2.0     — log base 10
print(math.log10(1000))       # 3.0     — convenient shorthand

# Absolute value
print(abs(-5))          # 5 (built-in, no import needed)
print(math.fabs(-5.0))  # 5.0 (math version, always float)

# QA: calculate pass percentages
total = 150
passed = 137
pass_rate = (passed / total) * 100
print(f"Pass rate: {math.floor(pass_rate)}%")  # always round down for safety` },
      { type: 'editor', lang: 'python', defaultCode: `import math

# QA statistical calculations
response_times = [120, 340, 89, 450, 220, 180, 95, 510]

avg = sum(response_times) / len(response_times)
variance = sum((x - avg) ** 2 for x in response_times) / len(response_times)
std_dev = math.sqrt(variance)

print(f"Count: {len(response_times)}")
print(f"Average: {avg:.1f} ms")
print(f"Std deviation: {std_dev:.1f} ms")
print(f"Min: {min(response_times)} ms")
print(f"Max: {max(response_times)} ms")

# SLA check: all times must be under 500ms
sla_threshold = 500
violations = [t for t in response_times if t > sla_threshold]
print(f"SLA violations: {len(violations)}")`,
        expected: `Count: 8
Average: 250.5 ms
Std deviation: 153.4 ms
Min: 89 ms
Max: 510 ms
SLA violations: 1` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Math' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Karekök', en: 'Square root' }, java: 'Math.sqrt(16)', python: 'math.sqrt(16)' },
        { concept: { tr: 'Yuvarla yukarı', en: 'Round up' }, java: 'Math.ceil(4.2)', python: 'math.ceil(4.2)' },
        { concept: { tr: 'Yuvarla aşağı', en: 'Round down' }, java: 'Math.floor(4.8)', python: 'math.floor(4.8)' },
        { concept: { tr: 'Pi sabiti', en: 'Pi constant' }, java: 'Math.PI', python: 'math.pi' },
        { concept: { tr: 'Mutlak değer', en: 'Absolute value' }, java: 'Math.abs(-5)', python: 'abs(-5) or math.fabs(-5)' },
      ]},
      { type: 'quiz', question: { tr: "math.ceil(4.1) ve math.floor(4.9) sırasıyla ne döner?", en: "What do math.ceil(4.1) and math.floor(4.9) each return?" }, options: [{ id: 'a', text: '4 ve 4' }, { id: 'b', text: '5 ve 5' }, { id: 'c', text: '5 ve 4' }, { id: 'd', text: '4 ve 5' }], correct: 'c', explanation: { tr: "ceil() her zaman yukarı yuvarlar: ceil(4.1) = 5. floor() her zaman aşağı yuvarlar: floor(4.9) = 4. Java'daki Math.ceil() ve Math.floor() ile aynı davranış.", en: "ceil() always rounds UP: ceil(4.1) = 5. floor() always rounds DOWN: floor(4.9) = 4. Same behavior as Java's Math.ceil() and Math.floor()." } ,
        retryQuestion: {
      "question": {
            "tr": "math.ceil(2.9) ve math.floor(2.1) işlemleri sırasıyla ne döndürür?",
            "en": "What do the operations math.ceil(2.9) and math.floor(2.1) return respectively?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "2 ve 2"
            },
            {
                  "id": "b",
                  "text": "3 ve 2"
            },
            {
                  "id": "c",
                  "text": "3 ve 3"
            },
            {
                  "id": "d",
                  "text": "2 ve 3"
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "math.ceil(2.9) değeri yukarı yuvarlayarak 3 sonucunu verir; math.floor(2.1) ise aşağı yuvarlayarak 2 sonucunu verir.",
            "en": "math.ceil(2.9) rounds up to 3; while math.floor(2.1) rounds down to 2."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 35 — PIP (Package Manager)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'PIP — Python Package Manager', difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '📦', content: { tr: `pip, bir uygulama mağazası gibi — "pip install requests" yazarsın, başkalarının yıllarca emek verdiği bir kütüphane saniyeler içinde senin projende kullanıma hazır olur. Ama gerçek bir ekip sorunu burada gizli: bugün "pip install pytest" yaparsan en GÜNCEL sürüm kurulur — ama bir ay sonra bir teknik arkadaşın AYNI komutu çalıştırırsa, pytest'in DAHA YENİ bir sürümü çıkmış olabilir, ve onun makinesinde testler farklı davranabilir. Çözüm: "pip freeze > requirements.txt" ile TAM sürüm numaralarını dondurmak, sonra herkesin "pip install -r requirements.txt" ile AYNI sürümleri kurması. Java'da Maven/Gradle'ın pom.xml/build.gradle dosyaları zaten bu sürüm kilitlemesini zorunlu kılar — Python'da bu disiplin, OPSİYONEL ama hayati bir alışkanlıktır.`, en: `pip is like an app store — type "pip install requests" and a library other people spent years building is ready in your project within seconds. But a real team problem hides here: run "pip install pytest" today and you get the LATEST version — but if a teammate runs the SAME command a month from now, a NEWER pytest version might exist, and tests could behave differently on their machine. The fix: freeze EXACT version numbers with "pip freeze > requirements.txt", then everyone installs the SAME versions with "pip install -r requirements.txt". Java's Maven/Gradle already force this version-locking through pom.xml/build.gradle — in Python, that discipline is OPTIONAL, yet absolutely vital.` } },
      { type: 'code', language: 'python', code: `# PIP — Python Package Installer
# ─────────────────────────────────────────
# Install a package
# pip install requests

# Install specific version
# pip install requests==2.31.0

# Install minimum version
# pip install requests>=2.28.0

# Install multiple packages
# pip install pytest requests playwright faker

# Uninstall
# pip uninstall requests

# List installed packages
# pip list

# Show package details
# pip show requests

# Upgrade pip itself
# python -m pip install --upgrade pip

# Save dependencies to file
# pip freeze > requirements.txt

# Install from requirements file
# pip install -r requirements.txt

# ─────────────────────────────────────────
# Example requirements.txt:
# pytest==7.4.3
# playwright==1.40.0
# requests==2.31.0
# faker==20.1.0
# allure-pytest==2.13.2

# QA Essential packages:
PACKAGES = {
    "pytest":         "Test runner, assertions, fixtures",
    "playwright":     "Browser automation (modern)",
    "selenium":       "Browser automation (classic)",
    "requests":       "HTTP/API testing",
    "faker":          "Generate realistic test data",
    "allure-pytest":  "Beautiful HTML reports",
    "pandas":         "Read/process CSV/Excel test data",
}

for pkg, desc in PACKAGES.items():
    print(f"  pip install {pkg:15} # {desc}")` },
      { type: 'editor', lang: 'python', defaultCode: `# Simulate reading a requirements.txt file
requirements_txt = """pytest==7.4.3
requests==2.31.0
playwright==1.40.0
faker==20.1.0
allure-pytest==2.13.2"""

print("Packages from requirements.txt:")
for line in requirements_txt.strip().split("\\n"):
    if line and not line.startswith("#"):
        name, version = line.split("==")
        print(f"  {name} version {version}")`,
        expected: `Packages from requirements.txt:
  pytest version 7.4.3
  requests version 2.31.0
  playwright version 1.40.0
  faker version 20.1.0
  allure-pytest version 2.13.2` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Package Management' }, columns: ['Java (Maven)', 'Python (pip)'], rows: [
        { concept: { tr: 'Bağımlılık dosyası', en: 'Dependency file' }, java: 'pom.xml', python: 'requirements.txt' },
        { concept: { tr: 'Paket indir', en: 'Install package' }, java: 'mvn install', python: 'pip install package' },
        { concept: { tr: 'Belirli sürüm', en: 'Specific version' }, java: '<version>2.31</version>', python: 'pip install pkg==2.31' },
        { concept: { tr: 'Paket deposu', en: 'Package registry' }, java: 'Maven Central', python: 'PyPI (pypi.org)' },
        { concept: { tr: 'Sanal ortam', en: 'Virtual environment' }, java: 'N/A (global or project scope)', python: 'venv + pip (per project)' },
      ]},
      { type: 'quiz', question: { tr: "pip freeze > requirements.txt komutu ne yapar?", en: "What does the command 'pip freeze > requirements.txt' do?" }, options: [{ id: 'a', text: { tr: 'requirements.txt dosyasını siler', en: 'Deletes requirements.txt' } }, { id: 'b', text: { tr: 'Mevcut ortamdaki tüm paketleri ve sürümlerini requirements.txt dosyasına yazar', en: 'Writes all installed packages and their exact versions to requirements.txt' } }, { id: 'c', text: { tr: 'Tüm paketleri günceller', en: 'Updates all packages' } }, { id: 'd', text: { tr: 'Pip\'i günceller', en: 'Updates pip' } }], correct: 'b', explanation: { tr: "pip freeze tüm kurulu paketleri ve tam sürümlerini (pkg==x.y.z formatında) listeler. > operatörü çıktıyı requirements.txt dosyasına yönlendirir. Başka bir ortamda pip install -r requirements.txt ile aynı ortam oluşturulur.", en: "pip freeze lists all installed packages with exact versions (pkg==x.y.z format). > redirects output to requirements.txt. Run 'pip install -r requirements.txt' on another machine to recreate the exact same environment." } ,
        retryQuestion: {
      "question": {
            "tr": "pip install -r requirements.txt komutunun temel amacı nedir?",
            "en": "What is the primary purpose of the command 'pip install -r requirements.txt'?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "requirements.txt içindeki tüm paketleri kurar",
                        "en": "Installs all packages listed in requirements.txt"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Paketleri kaldırır",
                        "en": "Uninstalls packages"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "requirements.txt dosyasını oluşturur",
                        "en": "Creates a requirements.txt file"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Paketleri günceller",
                        "en": "Updates packages"
                  }
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": "Bu komut, requirements.txt dosyasında belirtilen tüm bağımlılıkları ve bunların sürüm numaralarını mevcut sanal ortama yükler.",
            "en": "This command installs all dependencies and their specific versions listed in the requirements.txt file into the current environment."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 36 — User Input
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'User Input', difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '⌨️', content: { tr: `input(), bir resepsiyonist gibi — kullanıcıya soru sorar, cevabı alır, ve sana TESLİM eder. Ama burada herkesin gözden kaçırdığı bir kural var: input() ne yazılırsa yazılsın, SONUCU HER ZAMAN string olarak döner. Kullanıcı "25" yazsa bile, age = input("Yaşınız: ") sonrası age bir SAYI değil, "25" METNİDİR — age + 1 yazarsan Python hata fırlatır ("can only concatenate str"), age bir sayı GİBİ göründüğü için bu hata kafa karıştırır. Çözüm: int(input(...)) ile dönüşümü hemen yapmak. Java'da Scanner sınıfı nextInt() ve nextLine() diye AYRI metodlar sunarak bu ayrımı zorunlu kılar — Python ise "her şey string, çevirmek senin işin" der, esnekliği sana, sorumluluğu da sana bırakır.`, en: `input() is like a receptionist — it asks the user a question, takes the answer, and HANDS it to you. But there's a rule almost everyone overlooks: no matter what gets typed, input() ALWAYS returns a string. Even if the user types "25", age = input("Your age: ") leaves age holding the TEXT "25", not a NUMBER — write age + 1 and Python throws "can only concatenate str", which is confusing precisely because age LOOKS like a number. The fix: convert immediately with int(input(...)). Java's Scanner class forces this distinction by offering SEPARATE methods, nextInt() and nextLine() — Python instead says "everything's a string, converting is your job," handing you the flexibility and the responsibility together.` } },
      { type: 'code', language: 'python', code: `# Python User Input
# input() always returns a STRING

name = input("Enter your name: ")
print(f"Hello, {name}!")

# Converting input to number
age_str = input("Enter your age: ")
age = int(age_str)    # Must convert! input() gives string
print(f"Next year you'll be {age + 1}")

# Safe conversion with error handling
def get_int_input(prompt: str) -> int:
    while True:
        raw = input(prompt)
        try:
            return int(raw)
        except ValueError:
            print(f"  Invalid: '{raw}' is not a number. Try again.")

# QA CLI tool pattern
def run_interactive_test():
    url     = input("Test URL (default: http://localhost:3000): ").strip()
    url     = url or "http://localhost:3000"
    browser = input("Browser [chromium/firefox/webkit]: ").strip().lower()
    browser = browser if browser in ["chromium", "firefox", "webkit"] else "chromium"
    headless_str = input("Headless? [y/N]: ").strip().lower()
    headless = headless_str == "y"

    print(f"\\nStarting: {browser} → {url} | headless={headless}")
    # ... launch playwright here ...

# Note: In automated tests (pytest, CI), input() is NOT used.
# Use argparse or environment variables instead.` },
      { type: 'editor', lang: 'python', defaultCode: `# Simple input example (run in a regular Python file, not pytest)
# In browser sandbox we simulate input:

def simulate_qa_config():
    """Simulates what an interactive CLI config script might do."""
    # In real code: these would be input() calls
    test_url = "https://automationexercise.com"
    browser = "chromium"
    workers = 4

    config = {
        "url": test_url,
        "browser": browser,
        "workers": workers,
        "headless": True,
    }

    print("Test Configuration:")
    for key, value in config.items():
        print(f"  {key}: {value}")
    return config

config = simulate_qa_config()
print(f"\\nReady to run {config['workers']} parallel tests!")`,
        expected: `Test Configuration:
  url: https://automationexercise.com
  browser: chromium
  workers: 4
  headless: True

Ready to run 4 parallel tests!` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — User Input' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Kullanıcıdan oku', en: 'Read from user' }, java: 'Scanner sc = new Scanner(System.in); sc.nextLine()', python: 'input("prompt: ")' },
        { concept: { tr: 'Integer oku', en: 'Read integer' }, java: 'sc.nextInt()', python: 'int(input("prompt: "))' },
        { concept: { tr: 'Tip dönüşümü', en: 'Type conversion' }, java: 'Automatic for nextInt()', python: 'Always manual: int(), float()' },
        { concept: { tr: 'CLI araçları için', en: 'For CLI tools' }, java: 'Apache Commons CLI', python: 'argparse (built-in)' },
      ]},
      { type: 'quiz', question: { tr: "age = input('Yaşınız: ') sonrası age + 1 yazmak hata verir. Neden?", en: "After age = input('Your age: '), writing age + 1 causes an error. Why?" }, options: [{ id: 'a', text: { tr: 'input() None döner', en: 'input() returns None' } }, { id: 'b', text: { tr: "input() her zaman string döner, int ile toplama yapılamaz", en: "input() always returns a string, you can't add int to a string" } }, { id: 'c', text: { tr: 'input() sayı döner', en: 'input() returns a number' } }, { id: 'd', text: { tr: 'Syntax hatası', en: 'Syntax error' } }], correct: 'b', explanation: { tr: "input() her zaman str döner. '25' + 1 TypeError verir. Önce int(age) dönüştürmeliyiz. Bu Python'da çok yaygın bir hata kaynağı.", en: "input() always returns str. '25' + 1 raises TypeError. We must convert first: int(age). This is a very common mistake in Python." } ,
        retryQuestion: {
      "question": {
            "tr": "price = input('Fiyat: ') sonrası price * 2 işlemi neden hata verir veya beklenmedik sonuç doğurur?",
            "en": "After price = input('Price: '), why does price * 2 cause an error or unexpected results?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "input() boş değer (None) döndürür",
                        "en": "input() returns a null (None) value"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "input() veriyi string olarak alır, sayısal çarpma işlemi yapılamaz",
                        "en": "input() retrieves data as a string, numerical multiplication cannot be performed"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "input() her zaman float döndürür",
                        "en": "input() always returns a float"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Python input() fonksiyonunda tip güvenliği zorunludur",
                        "en": "Type safety is mandatory in Python's input() function"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "input() fonksiyonu her zaman str döner. Eğer '10' girerseniz, '10' * 2 işlemi '1010' sonucunu verir. Matematiksel işlem için float(price) veya int(price) kullanarak tip dönüşümü yapmanız gerekir.",
            "en": "The input() function always returns a str. If you input '10', the operation '10' * 2 results in '1010'. For mathematical operations, you must perform type casting using float(price) or int(price)."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 37 — String Formatting
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'String Formatting', difficulty: '🟢 Beginner' },
      { type: 'simple-box', emoji: '🖨️', content: { tr: `String formatting, "Merhaba ___! Puanın: ___" şablonuna ad ve puan doldurduğun bir form mektup gibi. Ama Python'da bunu yapmanın ÜÇ farklı yolu var, ve bu sadece "tercih" meselesi değil — bir GEÇMİŞ hikayesi: eski "%s" stili Java'nın printf'inden ilham alır, .format() metodu daha okunaklı bir ara adımdır, f-string ("merhaba {ad}") ise en yeni VE en hızlı yoldur (çünkü Python onu derleme anında optimize eder). Şimdi şunu sor: neden hâlâ eski kod tabanlarında %s görüyorsun? Çünkü 10 yıllık bir QA framework'ünü f-string'e geçirmek BÜYÜK bir refactor — yeni kod f-string yazar, eski kod yaşamaya devam eder. Bu, "neden aynı işi yapan üç sözdizimi var" sorusuna verilebilecek en gerçekçi cevaptır: dilin evrimi, geriye dönük uyumluluk pahasına asla tüm eski kodu silmez.`, en: `String formatting is like filling in a form letter: "Hello ___! Your score: ___." But Python has THREE different ways to do this, and that's not just "preference" — it's a HISTORY lesson: the old "%s" style takes inspiration from Java's printf, .format() is a more readable middle step, and the f-string ("hello {name}") is the newest AND fastest way (because Python optimizes it at compile time). So why do you still see %s in old codebases? Because migrating a 10-year-old QA framework to f-strings is a MAJOR refactor — new code uses f-strings, old code keeps living. That's the honest answer to "why does this language have three syntaxes for the same job": a language's evolution rarely deletes all the old code, for the sake of backward compatibility.` } },
      { type: 'code', language: 'python', code: `# Python String Formatting — 4 methods (newest to oldest)

name = "Alice"
score = 95.5

# 1. f-strings (Python 3.6+) — RECOMMENDED
print(f"Hello {name}! Score: {score:.1f}%")   # Hello Alice! Score: 95.5%
print(f"Next year: {2024 + 1}")                # Can do math inside!
print(f"Upper: {name.upper()}")                # Can call methods!

# Format specifiers in f-strings:
pi = 3.14159
print(f"{pi:.2f}")          # 3.14   — 2 decimal places
print(f"{1000000:,}")       # 1,000,000 — thousand separator
print(f"{0.876:.1%}")       # 87.6%  — percentage
print(f"{'left':<10}|")     # left       | — left-aligned, 10 wide
print(f"{'right':>10}|")    #      right| — right-aligned, 10 wide
print(f"{42:05d}")          # 00042  — zero-padded integer

# 2. .format() method (Python 3.0+)
msg = "Hello {}! Score: {:.1f}%".format(name, score)
named = "Hello {name}! Score: {s:.1f}%".format(name=name, s=score)

# 3. % operator (old style — avoid)
old = "Hello %s! Score: %.1f%%" % (name, score)

# QA Reporting example:
def format_test_result(test_name, passed, failed, total, duration_s):
    pass_rate = (passed / total) * 100 if total else 0
    return (
        f"{'='*50}\\n"
        f"  Suite: {test_name}\\n"
        f"  Passed:  {passed:>3}/{total} ({pass_rate:.1f}%)\\n"
        f"  Failed:  {failed:>3}/{total}\\n"
        f"  Duration: {duration_s:.2f}s\\n"
        f"{'='*50}"
    )

print(format_test_result("Regression Suite", 87, 3, 90, 142.5))` },
      { type: 'editor', lang: 'python', defaultCode: `# Practice string formatting
test_results = [
    {"name": "test_login",    "status": "PASS", "ms": 234},
    {"name": "test_checkout", "status": "FAIL", "ms": 891},
    {"name": "test_search",   "status": "PASS", "ms": 156},
    {"name": "test_register", "status": "SKIP", "ms": 0},
]

icons = {"PASS": "✅", "FAIL": "❌", "SKIP": "⏭️"}

print(f"{'Test Name':<20} {'Status':<8} {'Duration':>10}")
print("-" * 42)
for r in test_results:
    icon = icons[r["status"]]
    ms_str = f"{r['ms']}ms" if r["ms"] > 0 else "-"
    print(f"{r['name']:<20} {icon} {r['status']:<6} {ms_str:>10}")`,
        expected: `Test Name            Status     Duration
------------------------------------------
test_login           ✅ PASS        234ms
test_checkout        ❌ FAIL        891ms
test_search          ✅ PASS        156ms
test_register        ⏭️ SKIP            -` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — String Formatting' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Modern format', en: 'Modern format' }, java: 'String.format("Hi %s", name)', python: 'f"Hi {name}"' },
        { concept: { tr: 'Math içinde', en: 'Math in template' }, java: 'String.format("n=%d", n+1)', python: 'f"n={n+1}"' },
        { concept: { tr: 'Decimal places', en: 'Decimal places' }, java: 'String.format("%.2f", pi)', python: 'f"{pi:.2f}"' },
        { concept: { tr: 'Zero-padding', en: 'Zero-padding' }, java: 'String.format("%05d", 42)', python: 'f"{42:05d}"' },
        { concept: { tr: 'Multi-line template', en: 'Multi-line template' }, java: 'String.format with \\n', python: 'f-string + triple quotes' },
      ]},
      { type: 'quiz', question: { tr: "f\"{0.856:.1%}\" ifadesi ne döner?", en: 'What does f"{0.856:.1%}" return?' }, options: [{ id: 'a', text: '85.6' }, { id: 'b', text: '0.856%' }, { id: 'c', text: '85.6%' }, { id: 'd', text: '86%' }], correct: 'c', explanation: { tr: ":.1% format specifier: sayıyı 100 ile çarpar, % ekler, 1 ondalık hane gösterir. 0.856 → 85.6%. Java'da String.format(\"%.1f%%\", 85.6) gerekir; f-string çok daha temiz.", en: ":.1% format specifier: multiplies by 100, adds %, shows 1 decimal. 0.856 → 85.6%. Java needs String.format(\"%.1f%%\", 85.6); f-string is much cleaner." } ,
        retryQuestion: {
      "question": {
            "tr": "f\\\"{0.1234:.2%}\\\" ifadesi çalıştırıldığında sonuç ne olur?",
            "en": "What is the result when f\"{0.1234:.2%}\" is executed?"
      },
      "options": [
            {
                  "id": "a",
                  "text": "12.34%"
            },
            {
                  "id": "b",
                  "text": "0.12%"
            },
            {
                  "id": "c",
                  "text": "123.40%"
            },
            {
                  "id": "d",
                  "text": "12.3%"
            }
      ],
      "correct": "a",
      "explanation": {
            "tr": ":.2% format belirleyicisi, sayıyı 100 ile çarpar, sonuna % işareti ekler ve noktadan sonra 2 basamak gösterir. 0.1234 değeri 12.34% olarak biçimlendirilir.",
            "en": "The :.2% format specifier multiplies the number by 100, appends a % sign, and displays 2 decimal places. The value 0.1234 is formatted as 12.34%."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // W3Schools Topic 38 — File Handling
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'File Handling', difficulty: '🟡 Intermediate' },
      { type: 'simple-box', emoji: '📁', content: { tr: `Dosya işleme, bir not defterini açıp yazmak/okumak gibi — open() defteri açar, with otomatik kapatır. Ama gerçek bir QA sorusu şu: bir CSV'den 10.000 satır test verisi okurken, TÜM dosyayı tek seferde belleğe mi alırsın, yoksa SATIR SATIR mı işlersin? "for line in f:" yazarsan Python dosyayı satır satır okur — bellek dostu. f.readlines() yazarsan TÜM dosyayı tek seferde bir listeye yükler — küçük dosyalarda sorun yok, ama büyük log dosyalarında bellek taşmasına yol açabilir. Java'da BufferedReader.readLine() ile Files.readAllLines() arasındaki seçim BİREBİR aynı ikilemdir — "ne kadarını aynı anda hafızada tutmaya değer?" sorusu, dil değişse de aynı kalır.`, en: `File handling is like opening a notebook to read and write — open() opens the notebook, with closes it automatically. But here's a real QA question: reading 10,000 rows of test data from a CSV, do you load the WHOLE file into memory at once, or process it LINE BY LINE? Write "for line in f:" and Python reads line by line — memory-friendly. Write f.readlines() and it loads the ENTIRE file into a list at once — fine for small files, but can blow up memory on huge log files. Java's choice between BufferedReader.readLine() and Files.readAllLines() is the IDENTICAL dilemma — "how much is worth holding in memory at once" stays the same question, no matter which language you're in.` } },
      { type: 'code', language: 'python', code: `# Python File Handling — Read, Write, Append, Delete

# WRITE — create or overwrite a file
with open("test_results.txt", "w") as f:
    f.write("Test Suite: Login\\n")
    f.write("Status: PASS\\n")
    f.write("Duration: 1.23s\\n")

# READ — read all content at once
with open("test_results.txt", "r") as f:
    content = f.read()
    print(content)

# READ — line by line (memory efficient for large files)
with open("test_results.txt", "r") as f:
    for line in f:
        print(line.strip())   # strip() removes trailing \\n

# READ — all lines as a list
with open("test_results.txt", "r") as f:
    lines = f.readlines()     # ['Test Suite: Login\\n', ...]

# APPEND — add to existing file without overwriting
with open("test_results.txt", "a") as f:
    f.write("\\nRun #2 added\\n")

# WRITE CSV with csv module
import csv
results = [
    ["login_test", "PASS", 234],
    ["checkout_test", "FAIL", 891],
]
with open("results.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Test", "Status", "Duration"])  # header
    writer.writerows(results)

# READ CSV
with open("results.csv", "r") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["Test"], row["Status"])

# DELETE a file
import os
os.remove("test_results.txt")  # delete
os.path.exists("test_results.txt")  # check existence` },
      { type: 'editor', lang: 'python', defaultCode: `import csv, io

# Simulate writing and reading CSV test data
csv_content = io.StringIO()
writer = csv.writer(csv_content)
writer.writerow(["test_name", "status", "duration_ms"])
writer.writerow(["test_login", "PASS", 234])
writer.writerow(["test_checkout", "FAIL", 891])
writer.writerow(["test_search", "PASS", 156])

# Read it back
csv_content.seek(0)
reader = csv.DictReader(csv_content)

passed = failed = 0
for row in reader:
    status = row["status"]
    if status == "PASS":
        passed += 1
    else:
        failed += 1
    print(f"  {row['test_name']}: {status} ({row['duration_ms']}ms)")

print(f"\\nTotal: {passed + failed}, Passed: {passed}, Failed: {failed}")`,
        expected: `  test_login: PASS (234ms)
  test_checkout: FAIL (891ms)
  test_search: PASS (156ms)

Total: 3, Passed: 2, Failed: 1` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — File Handling' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Dosya aç ve oku', en: 'Open and read file' }, java: 'Files.readString(Path.of("f.txt"))', python: 'open("f.txt").read() or with open()' },
        { concept: { tr: 'Dosyaya yaz', en: 'Write to file' }, java: 'Files.writeString(path, content)', python: 'open("f.txt", "w").write(content)' },
        { concept: { tr: 'Auto-close', en: 'Auto-close' }, java: 'try-with-resources', python: 'with open() as f:' },
        { concept: { tr: 'CSV oku', en: 'Read CSV' }, java: 'OpenCSV library', python: 'csv.DictReader (built-in)' },
        { concept: { tr: 'Dosya var mı?', en: 'File exists?' }, java: 'Files.exists(path)', python: 'os.path.exists("f.txt")' },
      ]},
      { type: 'quiz', question: { tr: "open(\"file.txt\", \"a\") modu ne yapar?", en: 'What does open("file.txt", "a") mode do?' }, options: [{ id: 'a', text: { tr: 'Dosyayı okur', en: 'Reads the file' } }, { id: 'b', text: { tr: 'Dosyayı siler ve yeniden oluşturur', en: 'Deletes and recreates the file' } }, { id: 'c', text: { tr: 'Dosyanın sonuna ekler (varsa siler, yoksa oluşturur)', en: 'Appends to end of file (creates if not exists)' } }, { id: 'd', text: { tr: 'Dosyayı sadece okuma modunda açar', en: 'Opens file in read-only mode' } }], correct: 'c', explanation: { tr: "\"a\" (append) modu: dosya varsa sonuna ekler, yoksa oluşturur. \"r\" okuma, \"w\" yazma (sıfırlar), \"a\" ekleme, \"x\" sadece yeni oluşturma (varsa hata). QA log dosyaları için \"a\" modu idealdir.", en: "\"a\" (append) mode: adds to end if exists, creates if not. \"r\" = read, \"w\" = write (overwrites), \"a\" = append, \"x\" = create only new (error if exists). \"a\" mode is ideal for QA log files." } ,
        retryQuestion: {
      "question": {
            "tr": "open(\\\"test.log\\\", \\\"w\\\") modu dosyada ne yapar?",
            "en": "What does open(\"test.log\", \"w\") mode do to the file?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Dosyanın sonuna yeni veriler ekler",
                        "en": "Appends new data to the end of the file"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Dosyayı sadece okuma modunda açar",
                        "en": "Opens the file in read-only mode"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Dosyayı açar ve içindeki mevcut verileri silip sıfırlar",
                        "en": "Opens the file and truncates (clears) its existing content"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Dosyayı sadece yazılabilir ancak mevcut veriyi koruyarak açar",
                        "en": "Opens for writing while preserving existing data"
                  }
            }
      ],
      "correct": "c",
      "explanation": {
            "tr": "\\\"w\\\" (write) modu dosyayı sıfırlar. Eğer dosya zaten varsa içini boşaltır, yoksa yeni bir dosya oluşturur. Veri kaybetmemek için dikkatli kullanılmalıdır.",
            "en": "\\\"w\\\" (write) mode truncates the file. If the file exists, it empties it; if not, it creates a new one. It should be used with caution to avoid data loss."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // QA Topic — Dataclasses
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'Dataclasses (@dataclass)', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🏗️', content: { tr: `@dataclass, "sadece veri tutacak bu sınıfın sıradan kısımlarını SEN YAZMA, ben yazarım" diyen bir asistan gibi. Normalde bir TestCase sınıfı için __init__ (alanları ata), __repr__ (print'te düzgün görünsün), __eq__ (iki nesne aynı verilere sahipse eşit say) — üçünü de TEK TEK yazman gerekirdi. @dataclass bunları OTOMATİK üretir, sen sadece alan isimlerini bildirirsin. Şimdi şunu sor: bu neden sadece "az yazmak" değil, gerçek bir KALİTE kazancı? Çünkü __eq__'i elle yazıp bir alanı unutursan, iki FARKLI test verisini "aynı" sanan sessiz bir bug yaratırsın — @dataclass bunu senin için doğru üretir. Java'da record (Java 14+) BİREBİR aynı motivasyondan doğdu: "veri tutan sınıflar için boilerplate yazmayı bırakalım."`, en: `@dataclass is like an assistant saying "don't write the boring parts of this data-only class yourself, I'll handle it." Normally, a TestCase class needs __init__ (assign the fields), __repr__ (look right when printed), and __eq__ (treat two objects as equal if their data matches) — all three written BY HAND. @dataclass generates them AUTOMATICALLY; you just declare the field names. Now ask: why is this more than just "less typing" — why is it a real QUALITY win? Because hand-writing __eq__ and forgetting one field creates a silent bug where two DIFFERENT test records get treated as "the same" — @dataclass generates it correctly for you, every time. Java's record (Java 14+) was born from the EXACT same motivation: "stop writing boilerplate for data-holding classes."` } },
      { type: 'code', language: 'python', code: `from dataclasses import dataclass, field
from typing import List, Optional

# Basic dataclass — auto-generates __init__, __repr__, __eq__
@dataclass
class TestResult:
    name: str
    status: str                # "PASS", "FAIL", "SKIP"
    duration_ms: int
    error_msg: Optional[str] = None   # optional, default None

# Using it:
t1 = TestResult("test_login", "PASS", 234)
t2 = TestResult("test_checkout", "FAIL", 891, "AssertionError: expected 200, got 404")

print(t1)    # TestResult(name='test_login', status='PASS', duration_ms=234, error_msg=None)
print(t1 == TestResult("test_login", "PASS", 234))  # True — __eq__ auto-generated

# Field with default_factory (for mutable defaults like lists)
@dataclass
class TestSuite:
    name: str
    browser: str = "chromium"
    tests: List[TestResult] = field(default_factory=list)

    def add(self, result: TestResult) -> None:
        self.tests.append(result)

    def pass_rate(self) -> float:
        if not self.tests: return 0.0
        passed = sum(1 for t in self.tests if t.status == "PASS")
        return round(passed / len(self.tests) * 100, 1)

suite = TestSuite("Login Suite")
suite.add(t1)
suite.add(t2)
print(f"Pass rate: {suite.pass_rate()}%")  # 50.0%

# frozen=True — makes dataclass immutable (like Java final class)
@dataclass(frozen=True)
class Config:
    base_url: str
    timeout_ms: int = 5000
    headless: bool = True

cfg = Config("https://automationexercise.com")
# cfg.base_url = "other"  # ERROR: frozen dataclass!` },
      { type: 'editor', lang: 'python', defaultCode: `from dataclasses import dataclass, field
from typing import List

@dataclass
class ApiTestCase:
    name: str
    method: str
    endpoint: str
    expected_status: int
    tags: List[str] = field(default_factory=list)

    def is_auth_required(self) -> bool:
        return "auth" in self.tags

    def __str__(self) -> str:
        return f"[{self.method}] {self.endpoint} → {self.expected_status}"

# Create test cases
cases = [
    ApiTestCase("Get users", "GET", "/api/users", 200, ["auth", "smoke"]),
    ApiTestCase("Create user", "POST", "/api/users", 201, ["auth"]),
    ApiTestCase("Login", "POST", "/api/login", 200),
]

for case in cases:
    auth_label = "🔐" if case.is_auth_required() else "🌍"
    print(f"{auth_label} {case}")`,
        expected: `🔐 [GET] /api/users → 200
🔐 [POST] /api/users → 201
🌍 [POST] /api/login → 200` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — Dataclasses' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'Veri sınıfı', en: 'Data class' }, java: 'record (Java 16+) or POJO with Lombok', python: '@dataclass' },
        { concept: { tr: 'Constructor otomatik', en: 'Auto constructor' }, java: 'record auto / @AllArgsConstructor (Lombok)', python: '@dataclass auto __init__' },
        { concept: { tr: 'equals() otomatik', en: 'Auto equals' }, java: 'record auto / @EqualsAndHashCode', python: '@dataclass auto __eq__' },
        { concept: { tr: 'toString() otomatik', en: 'Auto toString' }, java: 'record auto / @ToString', python: '@dataclass auto __repr__' },
        { concept: { tr: 'Immutable', en: 'Immutable' }, java: 'record (final fields)', python: '@dataclass(frozen=True)' },
      ]},
      { type: 'quiz', question: { tr: "@dataclass dekoratörü hangi metodları otomatik oluşturur?", en: 'Which methods does the @dataclass decorator auto-generate?' }, options: [{ id: 'a', text: 'Sadece __init__' }, { id: 'b', text: '__init__, __repr__ ve __eq__' }, { id: 'c', text: '__init__ ve __str__' }, { id: 'd', text: 'Sadece __repr__' }], correct: 'b', explanation: { tr: "@dataclass varsayılan olarak __init__ (constructor), __repr__ (print için string gösterimi) ve __eq__ (== operatörü) metodlarını otomatik oluşturur. frozen=True ile __hash__ da eklenir.", en: "@dataclass by default auto-generates __init__ (constructor), __repr__ (string representation for printing), and __eq__ (== operator). With frozen=True, __hash__ is also added." } ,
        retryQuestion: {
      "question": {
            "tr": "@dataclass ile tanımlanan bir sınıfta, varsayılan olarak eklenen __eq__ metodu neyi sağlar?",
            "en": "What does the __eq__ method, added by default in a @dataclass, provide?"
      },
      "options": [
            {
                  "id": "a",
                  "text": { "tr": "Sınıfın hafızadaki adresini kontrol eder", "en": "Checks the class's address in memory" }
            },
            {
                  "id": "b",
                  "text": { "tr": "Nesne içindeki tüm alanların değerlerinin eşitliğini karşılaştırır", "en": "Compares the values of all fields inside the object for equality" }
            },
            {
                  "id": "c",
                  "text": { "tr": "Sadece sınıf isimlerinin eşitliğini kontrol eder", "en": "Only checks whether the class names are equal" }
            },
            {
                  "id": "d",
                  "text": { "tr": "Nesnenin boş olup olmadığını denetler", "en": "Checks whether the object is empty" }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "@dataclass, __eq__ metodunu otomatik olarak ekleyerek, iki farklı nesne örneğinin aynı alana (field) sahip olup olmadığının '==' operatörü ile kolayca karşılaştırılmasını sağlar.",
            "en": "@dataclass automatically adds the __eq__ method, allowing two different instances to be easily compared for equality of their fields using the '==' operator."
      }
}
},

      // ═══════════════════════════════════════════════════════════════════════
      // QA Topic — argparse (CLI Arguments)
      // ═══════════════════════════════════════════════════════════════════════
      { type: 'heading', text: 'argparse — CLI Arguments', difficulty: '🔴 Advanced' },
      { type: 'simple-box', emoji: '🖥️', content: { tr: `argparse, scriptine bir "uzaktan kumanda" eklemek gibi — "python run_tests.py --browser chromium --headless --env staging" yazdığında, scriptin DIŞARIDAN ayarlanabilir hale gelir. Şimdi gerçek soru: bu farkı neden hardcoded BROWSER = "chrome" yazmaktan daha güçlü kılıyor? Çünkü hardcode edilmiş bir değer, bir kod DEĞİŞİKLİĞİ ve yeniden COMMIT gerektirir; argparse ile aynı script CI pipeline'ında "--env staging", senin makinende "--env dev" ile çalışabilir — TEK SATIR kod değişmeden. Java'da bu, main(String[] args) ile manuel parse etmek veya Apache Commons CLI gibi bir kütüphaneyle yapılır — Python'un argparse'ı standart kütüphanede HAZIR gelir, ekstra bağımlılık gerekmez. QA scriptlerini "esnek" yapan tam olarak bu: aynı kodu, FARKLI ortamlarda, hiç dokunmadan çalıştırabilmek.`, en: `argparse is like adding a "remote control" to your script — write "python run_tests.py --browser chromium --headless --env staging" and the script becomes configurable FROM OUTSIDE. Here's the real question: why does that make it more powerful than just hardcoding BROWSER = "chrome"? Because a hardcoded value demands a code CHANGE and a fresh COMMIT to update; with argparse, the exact same script can run with "--env staging" in your CI pipeline and "--env dev" on your own machine — with ZERO lines of code changed. Java handles this by manually parsing main(String[] args) or pulling in a library like Apache Commons CLI — Python's argparse comes READY in the standard library, no extra dependency needed. That's exactly what makes QA scripts "flexible": running the same code across DIFFERENT environments without touching it at all.` } },
      { type: 'code', language: 'python', code: `import argparse

# Create the argument parser
parser = argparse.ArgumentParser(
    description="QA Test Runner — runs Playwright tests with configurable options"
)

# Required positional argument
parser.add_argument(
    "env",
    choices=["dev", "staging", "prod"],
    help="Target environment to test against"
)

# Optional arguments with defaults
parser.add_argument(
    "--browser",
    default="chromium",
    choices=["chromium", "firefox", "webkit"],
    help="Browser to run tests in (default: chromium)"
)

parser.add_argument(
    "--workers",
    type=int,
    default=1,
    help="Number of parallel workers (default: 1)"
)

parser.add_argument(
    "--headless",
    action="store_true",     # if flag present → True, absent → False
    help="Run in headless mode (no browser window)"
)

parser.add_argument(
    "--tags",
    nargs="+",               # accepts 1 or more values: --tags smoke login
    help="Test tags to run (e.g. --tags smoke regression)"
)

# Parse arguments
# In a real script: args = parser.parse_args()
# For demo, we parse a sample:
args = parser.parse_args(["staging", "--browser", "firefox",
                           "--workers", "4", "--headless",
                           "--tags", "smoke", "login"])

print(f"Environment: {args.env}")
print(f"Browser:     {args.browser}")
print(f"Workers:     {args.workers}")
print(f"Headless:    {args.headless}")
print(f"Tags:        {args.tags}")

# Usage in test script:
def run_tests(args):
    base_urls = {
        "dev":     "http://localhost:3000",
        "staging": "https://staging.example.com",
        "prod":    "https://example.com",
    }
    base_url = base_urls[args.env]
    print(f"\\nRunning {args.workers} worker(s) against {base_url}")
    print(f"Browser: {args.browser} | Headless: {args.headless}")

run_tests(args)` },
      { type: 'editor', lang: 'python', defaultCode: `import argparse

# Simulate a test runner script
parser = argparse.ArgumentParser(description="API Test Runner")

parser.add_argument("--base-url", default="https://automationexercise.com",
                    help="Base URL for API tests")
parser.add_argument("--timeout", type=int, default=30,
                    help="Request timeout in seconds")
parser.add_argument("--verbose", action="store_true",
                    help="Enable verbose output")
parser.add_argument("--output", choices=["json", "html", "console"],
                    default="console", help="Report output format")

# Simulate running: python test_runner.py --verbose --output html
args = parser.parse_args(["--verbose", "--output", "html", "--timeout", "60"])

print("Test Runner Config:")
print(f"  Base URL: {args.base_url}")
print(f"  Timeout:  {args.timeout}s")
print(f"  Verbose:  {args.verbose}")
print(f"  Output:   {args.output}")`,
        expected: `Test Runner Config:
  Base URL: https://automationexercise.com
  Timeout:  60s
  Verbose:  True
  Output:   html` },
      { type: 'comparison', title: { tr: 'Java ile Karşılaştırma', en: 'Java vs Python — CLI Arguments' }, columns: ['Java', 'Python'], rows: [
        { concept: { tr: 'CLI parsing kütüphanesi', en: 'CLI parsing library' }, java: 'Apache Commons CLI or picocli', python: 'argparse (built-in, no install)' },
        { concept: { tr: 'Argüman tanımlama', en: 'Define arguments' }, java: 'options.addOption("b", "browser", true, "desc")', python: 'parser.add_argument("--browser", ...)' },
        { concept: { tr: 'Flag (boolean)', en: 'Boolean flag' }, java: 'hasOption("headless")', python: 'action="store_true"' },
        { concept: { tr: 'Tip dönüşümü', en: 'Type conversion' }, java: 'Manual parseInt', python: 'type=int (automatic)' },
        { concept: { tr: 'Yardım mesajı', en: 'Help message' }, java: 'Manual or HelpFormatter', python: '--help auto-generated' },
      ]},
      { type: 'quiz', question: { tr: "argparse'te action='store_true' ne işe yarar?", en: "What does action='store_true' do in argparse?" }, options: [{ id: 'a', text: { tr: 'Argümana "true" string değeri verir', en: 'Gives the argument the string "true"' } }, { id: 'b', text: { tr: 'Flag mevsa True, yoksa False değerini atar — değer gerektirmez', en: 'Sets to True when flag is present, False when absent — no value required' } }, { id: 'c', text: { tr: 'Zorunlu argüman yapar', en: 'Makes the argument required' } }, { id: 'd', text: { tr: 'Argümanı true tipine çevirir', en: 'Converts argument to true type' } }], correct: 'b', explanation: { tr: "store_true: --headless yazarsan args.headless = True, yazmazsan False. Değer yazman gerekmez — flag'in varlığı yeterli. --headless true yazmak yanlıştır. Java'daki boolean flag'lere eşdeğer.", en: "store_true: if --headless is present, args.headless = True; if absent, False. No value needed — just the flag's presence. Writing --headless true is wrong. Equivalent to boolean flags in Java." } ,
        retryQuestion: {
      "question": {
            "tr": "argparse kütüphanesinde action='store_const' seçeneğinin temel amacı nedir?",
            "en": "What is the primary purpose of action='store_const' in the argparse library?"
      },
      "options": [
            {
                  "id": "a",
                  "text": {
                        "tr": "Belirli bir argüman verilmediğinde varsayılan bir değer atar",
                        "en": "Assigns a default value if the argument is not provided"
                  }
            },
            {
                  "id": "b",
                  "text": {
                        "tr": "Argüman kullanıldığında önceden tanımlanmış sabit bir değeri değişkene atar",
                        "en": "Assigns a predefined constant value to the variable when the argument is present"
                  }
            },
            {
                  "id": "c",
                  "text": {
                        "tr": "Argümanı salt okunur (read-only) yapar",
                        "en": "Makes the argument read-only"
                  }
            },
            {
                  "id": "d",
                  "text": {
                        "tr": "Kullanıcıdan bir girdi almayı zorunlu kılar",
                        "en": "Forces the user to provide an input"
                  }
            }
      ],
      "correct": "b",
      "explanation": {
            "tr": "store_const, argüman komut satırında yazıldığında, belirtilen 'const' değerini değişkene atar. Özellikle `--verbose` gibi flag'lerin belirli bir sayısal değer (örneğin 1) almasını sağlamak için kullanılır.",
            "en": "store_const assigns the specified 'const' value to the variable when the argument is used in the command line. It is often used to assign a specific numeric value (e.g., 1) to flags like --verbose."
      }
}
},
    ],
  },

  // ── 5. QA USE CASES ─────────────────────────────────────────────────────────
  {
    title: '🧪 Python in QA — Real Automation Scenarios',
    blocks: [
      {
        type: 'pytest-execution-visual',
        titleEn: 'pytest Execution Flow — From Discovery to Report',
        titleTr: 'pytest Yürütme Akışı — Keşiften Rapora',
        tests: [
          { name: 'test_user_api_returns_200', result: 'pass' },
          { name: 'test_user_email_format_valid', result: 'pass' },
          { name: 'test_data_driven_login_csv', result: 'pass' },
          { name: 'test_retry_on_flaky_network', result: 'fail' },
          { name: 'test_compare_staging_vs_prod', result: 'pass' },
        ],
      },
      {
        type: 'simulation',
        scenario: 'pytest-interactive-run',
        icon: '🧪',
        title: { tr: 'pytest ile İnteraktif Test Çalıştırma', en: 'pytest Interactive Test Runner' },
        description: {
          tr: 'pytest test suite\'in çalıştırılma akışını, test keşfini (discovery), flaky testler için retry/rerun mekanizmasını ve HTML raporunun üretilmesini adım adım izle.',
          en: 'Watch how pytest discovers and runs tests, retries flaky tests, catches assertion failures, and generates an HTML test report.'
        },
        code: `def test_login_flaky_network():
    # Flaky test simulation (succeeds on retry)
    assert check_network_connection() == "OK"

def test_invalid_password_error():
    # Expected assertion failure
    assert get_error_message() == "Wrong password"`,
        language: 'python'
      },
      {
        type: 'http-flow-animation',
        method: 'GET',
        endpoint: '/users/1',
        dbQuery: 'SELECT id, name, email FROM users WHERE id = 1',
        statusCode: 200,
        expectedValue: '500',
        actualValue: '200',
      },
      { type: 'heading', text: 'Use Case 1: Parse JSON API Response & Assert Values' },
      {
        type: 'code',
        code: `import requests

def test_user_api():
    """Validate API response structure and data types."""
    response = requests.get(
        "https://jsonplaceholder.typicode.com/users/1",
        timeout=10
    )

    assert response.status_code == 200, f"Expected 200, got {response.status_code}"

    data = response.json()

    # Assert required fields exist:
    assert "id"    in data, "Response missing 'id'"
    assert "name"  in data, "Response missing 'name'"
    assert "email" in data, "Response missing 'email'"

    # Assert correct data types:
    assert isinstance(data["id"],    int), "id must be integer"
    assert isinstance(data["name"],  str), "name must be string"

    # Assert business rules:
    assert data["id"] == 1
    assert "@" in data["email"], "email must contain @"

    print(f"OK: {data['name']} ({data['email']})")`,
      },
      { type: 'heading', text: 'Use Case 2: Data-Driven Tests from CSV' },
      {
        type: 'code',
        code: `import csv, pytest

def load_credentials(filepath: str) -> list:
    """Load test data from CSV for parametrize."""
    with open(filepath) as f:
        # CSV: username,password,expected_result
        return [(r["username"], r["password"], r["expected_result"])
                for r in csv.DictReader(f)]

@pytest.mark.parametrize(
    "username, password, expected",
    load_credentials("test_data/credentials.csv")
)
def test_login(username, password, expected, page):
    page.goto("/login")
    page.fill("#username", username)
    page.fill("#password", password)
    page.click("button[type='submit']")

    if expected == "PASS":
        assert page.url.endswith("/dashboard"), "Expected dashboard URL"
    else:
        assert page.locator(".error-msg").is_visible(), "Expected error message"`,
      },
      { type: 'heading', text: 'Use Case 3: Retry Decorator for Flaky Tests' },
      {
        type: 'code',
        code: `import functools, time

def retry(max_retries=3, delay=1.0, exceptions=(Exception,)):
    """Retry a function on specified exceptions with configurable delay."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_retries + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    if attempt == max_retries:
                        raise           # exhausted retries
                    print(f"Attempt {attempt}/{max_retries} failed: {e}")
                    time.sleep(delay * attempt)   # exponential backoff
        return wrapper
    return decorator

@retry(max_retries=3, delay=1.0, exceptions=(ConnectionError, TimeoutError))
def fetch_auth_token() -> str:
    """Fetch auth token — may be slow on staging."""
    response = requests.post("/auth/token", json={"grant_type": "client_credentials"})
    response.raise_for_status()
    return response.json()["access_token"]`,
      },
      { type: 'heading', text: 'Use Case 4: Compare Two API Responses' },
      {
        type: 'code',
        code: `import requests

def compare_responses(url_v1: str, url_v2: str) -> dict:
    """Diff two API endpoints — returns dict of differences."""
    r1 = requests.get(url_v1).json()
    r2 = requests.get(url_v2).json()
    diffs = {}

    for key in set(r1.keys()) | set(r2.keys()):
        val1 = r1.get(key, "<MISSING>")
        val2 = r2.get(key, "<MISSING>")
        if val1 != val2:
            diffs[key] = {"v1": val1, "v2": val2}

    return diffs

diffs = compare_responses(
    "https://api.example.com/v1/config",
    "https://api.example.com/v2/config"
)

if diffs:
    print("Differences found between v1 and v2:")
    for field, values in diffs.items():
        print(f"  {field}: v1={values['v1']}  v2={values['v2']}")
else:
    print("APIs return identical responses")`,
      },
      { type: 'heading', text: 'Use Case 5: Pytest DB Fixture with Setup/Teardown' },
      {
        type: 'code',
        code: `import pytest, sqlite3

@pytest.fixture(scope="session")
def db():
    """Session-scoped SQLite DB — one connection for all tests."""
    conn = sqlite3.connect(":memory:")
    conn.execute("""CREATE TABLE orders (
        id     INTEGER PRIMARY KEY AUTOINCREMENT,
        user   TEXT    NOT NULL,
        amount REAL    NOT NULL,
        status TEXT    DEFAULT 'pending'
    )""")
    conn.commit()
    yield conn
    conn.close()

@pytest.fixture
def sample_order(db):
    """Insert a test order before each test, delete after."""
    cursor = db.execute(
        "INSERT INTO orders (user, amount, status) VALUES (?,?,?)",
        ("alice", 99.99, "pending")
    )
    db.commit()
    order_id = cursor.lastrowid
    yield order_id                 # test receives the order ID
    db.execute("DELETE FROM orders WHERE id = ?", (order_id,))
    db.commit()

def test_order_exists(db, sample_order):
    row = db.execute("SELECT status FROM orders WHERE id=?",
                     (sample_order,)).fetchone()
    assert row is not None
    assert row[0] == "pending"`,
      },
      { type: 'heading', text: 'Use Case 6: Validate Test Data with Regex' },
      {
        type: 'code',
        code: `import re, csv

VALIDATORS = {
    "email": re.compile(r'^[^@]+@[^@]+\\.[a-zA-Z]{2,}$'),
    "phone": re.compile(r'^[+]?[\\d\\s\\-()]{7,15}$'),
    "date":  re.compile(r'^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$'),
}

def validate_row(row: dict) -> list:
    errors = []
    for field, pattern in VALIDATORS.items():
        value = row.get(field, "")
        if not pattern.match(value):
            errors.append(f"Invalid {field}: '{value}'")
    return errors

# Validate entire CSV:
all_errors = []
with open("test_users.csv") as f:
    for i, row in enumerate(csv.DictReader(f), 1):
        row_errors = validate_row(row)
        if row_errors:
            all_errors.append({"row": i, "errors": row_errors})

if all_errors:
    for e in all_errors:
        print(f"Row {e['row']}: {', '.join(e['errors'])}")
else:
    print("All test data is valid")`,
      },
      { type: 'heading', text: 'Use Case 7: Generate Test Report with Timestamp' },
      {
        type: 'code',
        code: `import json
from datetime import datetime
from pathlib import Path

def generate_report(results: list, output_dir: str = "reports") -> str:
    Path(output_dir).mkdir(exist_ok=True)

    report = {
        "generated_at": datetime.now().isoformat(),
        "total":   len(results),
        "passed":  sum(1 for r in results if r["status"] == "PASS"),
        "failed":  sum(1 for r in results if r["status"] == "FAIL"),
        "skipped": sum(1 for r in results if r["status"] == "SKIP"),
        "results": results
    }
    if report["total"]:
        report["pass_rate"] = round(report["passed"] / report["total"] * 100, 1)

    filename = f"{output_dir}/report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    with open(filename, "w") as f:
        json.dump(report, f, indent=2)

    print(f"Report: {filename} | Pass rate: {report.get('pass_rate', 0)}%")
    return filename`,
      },
      { type: 'heading', text: '🗂️ How pytest Finds and Injects Fixtures' },
      {
        type: 'visual', variant: 'flow',
        title: 'pytest Fixture Discovery & Injection Flow',
        note: 'Fixtures are discovered bottom-up: local conftest.py first, then parent folders, then built-ins like `page` and `tmp_path`.',
        steps: [
          { num: '1', label: 'Test file', desc: '@pytest.fixture or @pytest.mark.xxx in test_*.py', highlight: true },
          { num: '2', label: 'conftest.py (local)', desc: 'Same folder as the test — most specific' },
          { num: '3', label: 'conftest.py (parent)', desc: 'Parent folders searched upward' },
          { num: '4', label: 'Plugin fixtures', desc: 'pytest-playwright, pytest-django, etc.' },
          { num: '5', label: 'Built-in fixtures', desc: 'tmp_path, monkeypatch, capsys, caplog' },
          { num: '6', label: 'Inject & run', desc: 'Matched fixtures injected, test executes', highlight: true },
        ],
      },
      {
        type: 'comparison',
        left: {
          label: '❌ Anti-pattern: Manual Setup in Every Test',
          code: `def test_order_placed():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE orders ...")
    db.execute("INSERT INTO orders ...")

    # actual test
    row = db.execute("SELECT ...").fetchone()
    assert row[0] == "pending"

    db.close()   # easy to forget!

def test_order_cancelled():
    db = sqlite3.connect(":memory:")  # duplicated!
    db.execute("CREATE TABLE orders ...")
    ...`,
          note: 'Repeated setup, easy to forget teardown, hard to maintain',
        },
        right: {
          label: '✅ Fixture: DRY, Automatic Teardown',
          code: `@pytest.fixture(scope="session")
def db():
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE orders ...")
    yield conn
    conn.close()  # auto teardown — always runs

@pytest.fixture
def sample_order(db):
    cid = db.execute("INSERT ...").lastrowid
    yield cid
    db.execute("DELETE FROM orders WHERE id=?", (cid,))

def test_order_placed(sample_order, db):
    row = db.execute("SELECT status FROM orders WHERE id=?",
                     (sample_order,)).fetchone()
    assert row[0] == "pending"   # clean, focused`,
          note: 'Setup once, inject everywhere, teardown guaranteed',
        },
      },
      {
        type: 'quiz',
        question: 'A pytest fixture decorated with scope="session" runs setup code how many times per test run?',
        options: [
          'Once per test function',
          'Once per test class',
          'Once per test file',
          'Once for the entire test session',
        ],
        correct: 3,
        explanation: 'scope="session" creates the fixture once for the entire pytest session and shares it across ALL tests. Use it for expensive resources like DB connections and browser instances. The teardown (after yield) runs once at the very end.',
      
        retryQuestion: {
      "question": "If you define a pytest fixture with scope=\"module\", how often is that fixture initialized?",
      "options": [
            {
                  "id": "a",
                  "text": "Once for the entire suite execution"
            },
            {
                  "id": "b",
                  "text": "Once per individual test function"
            },
            {
                  "id": "c",
                  "text": "Once for every Python test file (module)"
            },
            {
                  "id": "d",
                  "text": "Once for every test class defined"
            }
      ],
      "correct": "c",
      "explanation": "With scope=\"module\", the fixture is set up once per test file. Any test within that file can reuse the same instance, and the cleanup (teardown) runs after the last test in that module completes."
}
},
      { type: 'heading', text: '🚨 Common Errors & How to Fix Them' },
      {
        type: 'error-dictionary',
          relatedTopicId: 'selenium-errors',
        framework: 'Selenium',
        errors: [
          {
            error: 'NoSuchElementException',
            fullMessage: 'selenium.common.exceptions.NoSuchElementException: Message: no such element: Unable to locate element',
            cause: { tr: 'Locator yanlış yazılmış, element henüz yüklenmemiş (dynamic content), ya da element başka bir iframe içinde.', en: 'Wrong locator, element not yet loaded (dynamic content), or element is inside an iframe.' },
            solution: { tr: '1) DevTools ile elementi kontrol et. 2) Explicit wait ekle. 3) iframe içindeyse driver.switch_to.frame() kullan.', en: '1) Inspect element in DevTools. 2) Add explicit wait. 3) Use driver.switch_to.frame() if inside iframe.' },
            codeWrong: `# WRONG — element may not be ready
driver.find_element(By.ID, "submit-btn").click()`,
            codeFixed: `# CORRECT — wait for element to be clickable
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)         # wait up to 10 sec
btn = wait.until(
    EC.element_to_be_clickable((By.ID, "submit-btn"))
)
btn.click()`,
          },
          {
            error: 'StaleElementReferenceException',
            fullMessage: 'selenium.common.exceptions.StaleElementReferenceException: Message: stale element reference: element is not attached to the page document',
            cause: { tr: 'DOM yenilendi (sayfa reload, AJAX, React re-render) ve eski element referansı artık geçersiz.', en: 'The DOM was refreshed (page reload, AJAX, React re-render) and the old element reference is no longer valid.' },
            solution: { tr: 'Elementi tekrar bul (find_element çağrısını döngü içine al). Ya da her kullanımdan önce yeniden sorgula.', en: 'Re-find the element after the DOM changes. Wrap find_element in a retry loop or re-query before each use.' },
            codeFixed: `# CORRECT — re-find element each time
for item in driver.find_elements(By.CSS_SELECTOR, "li.product"):
    # DON\'T store the list, re-query inside the loop
    name = item.find_element(By.CLASS_NAME, "name").text
    print(name)`,
          },
          {
            error: 'TimeoutException',
            fullMessage: 'selenium.common.exceptions.TimeoutException: Message: Timeout waiting for condition',
            cause: { tr: 'WebDriverWait bekleme süresi doldu ama koşul gerçekleşmedi. Element hiç gelmedi ya da farklı bir locator.', en: 'WebDriverWait timed out before the condition was met. Element never appeared or locator is wrong.' },
            solution: { tr: '1) Bekleme süresini artır. 2) Locator\'ı DevTools\'da test et. 3) Network yavaşsa implicit wait de ekle.', en: '1) Increase timeout. 2) Test locator in DevTools. 3) Add implicit wait if network is slow.' },
          },
          {
            error: 'ElementClickInterceptedException',
            fullMessage: 'selenium.common.exceptions.ElementClickInterceptedException: Element <button> is not clickable at point (x,y) because another element obscures it',
            cause: { tr: 'Başka bir element (overlay, modal, cookie banner, navbar) tıklanmak istenen butonun üzerinde.', en: 'Another element (overlay, modal, cookie banner, sticky nav) is on top of the target element.' },
            solution: { tr: '1) Overlay\'i kapat/bekle. 2) Elemana scroll et. 3) JavaScript ile tıkla.', en: '1) Close/wait for the overlay. 2) Scroll element into view. 3) Use JavaScript click as last resort.' },
            codeFixed: `# Use JavaScript click as a last resort
driver.execute_script("arguments[0].click();", element)`,
          },
        ],
      },
      {
        type: 'error-dictionary',
          relatedTopicId: 'pytest-errors',
        framework: 'pytest',
        errors: [
          {
            error: "fixture 'X' not found",
            fullMessage: "fixture 'driver' not found\n  available fixtures: ...",
            cause: { tr: 'Fixture conftest.py\'de tanımlanmamış ya da scope uyumsuz.', en: 'The fixture is not defined in conftest.py or the scope is incompatible.' },
            solution: { tr: 'conftest.py dosyasına @pytest.fixture ile fixture\'ı ekle. Test dosyasıyla aynı dizinde ya da üst dizinde olmalı.', en: 'Add the fixture to conftest.py with @pytest.fixture. The conftest.py must be in the same or parent directory as the test file.' },
          },
          {
            error: { tr: 'FAILED vs ERROR ayrımı', en: 'FAILED vs ERROR distinction' },
            fullMessage: 'FAILED tests/test_login.py::test_login — AssertionError\nERROR tests/test_login.py::test_login — Exception',
            cause: { tr: 'FAILED = assertion başarısız (test çalıştı ama beklenen sonuç gelmedi). ERROR = exception fırlattı (test setup/teardown\'da ya da test içinde beklenmedik hata).', en: 'FAILED = assertion failed (test ran but expected result not met). ERROR = unexpected exception (in setup/teardown or test body).' },
            solution: { tr: 'Stack trace\'e bak: AssertionError = test logic hatası. Başka exception = kod/fixture hatası.', en: 'Check the stack trace: AssertionError = logic bug in test. Other exception = bug in code or fixture.' },
          },
        ],
      },
    ],
  },

  // ── 6. INTERVIEW Q&A ────────────────────────────────────────────────────────
  {
    title: '💼 Python Interview Questions & Answers',
    blocks: [
      { type: 'text', content: { tr: 'Model cevabı görmek için her soruya tıklayın. Zorluk düzeyine göre sıralanmıştır.', en: 'Click each question to expand the model answer. Organized by difficulty.' } },
      {
        type: 'interview-questions',
          relatedTopicId: 'python',
        topic: 'Python',
        questions: [
      // ── BASIC ──────────────────────────────────────────
      {"level":"basic","q":{"tr":"S1: Python ile Java arasındaki temel tip belirleme (typing) farkı nedir? Test otomasyonuna etkisi nasıldır?","en":"Q1: What is the main typing difference between Python and Java? How does it affect test automation?"},"a":{"tr":"Python dinamik tipli (dynamically typed) bir dildir; değişken tanımlarken tip belirtilmez ve tip çalışma zamanında (runtime) belirlenir. Java ise statik tiplidir (statically typed) ve derleme zamanında tip kontrolü yapar. Dinamik tipleme, otomasyon testlerini çok daha hızlı yazmayı sağlar; ancak çalışma zamanında tip hataları (TypeError) alma riskini artırır. Bunu önlemek için tip ipuçları (type hints) ve mypy gibi statik analiz araçları kullanılır.","en":"Python is dynamically typed (types are inferred at runtime; no explicit declaration needed), whereas Java is statically typed (types checked at compile-time). In test automation, dynamic typing enables rapid scripting and less boilerplate. However, it increases the risk of runtime TypeErrors, which we mitigate using type hints and static analyzers like mypy."},"code":"# Python: dynamic typing\nx = 10\nx = \"Passed\"       # OK: variable type can change dynamically\n\n# Java: static typing (compile error if type changes)\n// int x = 10;\n// x = \"Passed\";   // Compile Error: incompatible types"},
      {"level":"basic","q":{"tr":"S2: Python'da list ile tuple arasındaki fark nedir? Selenium locator'larını tanımlarken hangisi tercih edilir?","en":"Q2: What is the difference between a list and a tuple? Which is preferred for Selenium locators?"},"a":{"tr":"List değiştirilebilir (mutable) bir yapıdır ve [] ile tanımlanır (eleman ekleme/silme yapılabilir). Tuple ise değiştirilemez (immutable) bir yapıdır ve () ile tanımlanır. Test otomasyonunda Selenium locator'ları gibi sabit kalması gereken verileri tanımlarken tuple tercih edilir. Bu, locator değerinin çalışma zamanında yanlışlıkla değiştirilmesini dil seviyesinde engeller. Java'daki karşılığı List.of(...) veya final List kullanımıdır.","en":"A list is mutable (can be changed after creation) and uses []. A tuple is immutable (cannot be modified) and uses (). In test automation, tuples are preferred for defining locators (e.g., By.ID, \"submit\") to prevent accidental runtime modifications at the language level. Equivalent to Java's List.of(...) or final lists."},"code":"# List (mutable)\nresults = [\"PASS\", \"FAIL\"]\nresults.append(\"SKIP\")       # OK\n\n# Tuple (immutable)\nLOGIN_LOCATOR = (\"id\", \"username\")\n# LOGIN_LOCATOR[1] = \"email\" # TypeError: object does not support item assignment"},
      {"level":"basic","q":{"tr":"S3: Python'da None nedir? Java'daki null ile farkı nedir ve nasıl kontrol edilmelidir?","en":"Q3: What is None in Python? How does it differ from null in Java and how should you check for it?"},"a":{"tr":"None, Python'da bir değerin yokluğunu temsil eden özel bir singleton nesnesidir (NoneType tipindedir). Java'daki null bir referans yokluğu iken, None gerçek bir nesnedir. None kontrolü yapılırken her zaman \"is None\" veya \"is not None\" kimlik operatörleri kullanılmalıdır; \"== None\" kullanılmamalıdır. Çünkü \"==\" nesnenin __eq__ metodunu tetikler ve bu metod override edilmişse yanlış sonuç verebilir.","en":"None is a singleton object in Python representing the absence of a value. Unlike Java's null (which is a reference pointing to nothing), None is a real object of NoneType. You should always check for None using identity operators \"is None\" or \"is not None\" rather than \"== None\", because \"==\" invokes __eq__ which could be overridden."},"code":"result = None\nif result is None:\n    print(\"No test results found\")\n\n# Avoid: result == None (style guide violation and risky if __eq__ is overridden)"},
      {"level":"basic","q":{"tr":"S4: == ile is operatörleri arasındaki fark nedir? Somut bir otomasyon örneğiyle açıklayın.","en":"Q4: What is the difference between == and is? Explain with a concrete automation example."},"a":{"tr":"\"==\" operatörü değer eşitliğini (value equality) kontrol eder (iki nesnenin içeriği aynı mı?). \"is\" operatörü ise referans/kimlik eşitliğini (identity) kontrol eder (iki değişken bellekte tamamen aynı nesneyi mi işaret ediyor?). Test doğrulamalarında (assertion) her zaman değer karşılaştırması yapan \"==\" kullanılmalıdır. \"is\" sadece None, True ve False gibi singleton değerleri kontrol etmek için kullanılır.","en":"\"==\" checks value equality (do they contain the same data?), equivalent to Java's .equals(). \"is\" checks object identity (do they point to the exact same memory address?), equivalent to Java's \"==\". In assertions, always use \"==\". Use \"is\" only for singleton checks like None or booleans."},"code":"a = [\"test_login\", \"test_logout\"]\nb = [\"test_login\", \"test_logout\"]\nc = a\n\nprint(a == b)  # True  (same elements)\nprint(a is b)  # False (different objects in memory)\nprint(a is c)  # True  (same reference)"},
      {"level":"basic","q":{"tr":"S5: *args ve **kwargs ne anlama gelir? Test kütüphanelerinde nerede kullanılır?","en":"Q5: What do *args and **kwargs mean? Where are they used in test libraries?"},"a":{"tr":"*args, bir fonksiyona belirsiz sayıda pozisyonel argüman gönderilmesini sağlar ve bunları bir tuple olarak toplar. **kwargs ise belirsiz sayıda anahtar kelime (keyword) argümanı alır ve bunları bir dict olarak toplar. Test otomasyonunda, test metodlarını sarmalayan decorator'larda (örn. retry, loglama) orijinal parametreleri koruyarak iletmek için kullanılır.","en":"*args collects variable positional arguments into a tuple. **kwargs collects variable keyword arguments into a dictionary. In test automation, they are extensively used in decorators (e.g., logging or retrying test cases) to forward arguments dynamically to the wrapped function."},"code":"def log_api_call(url, *args, **headers):\n    print(f\"Calling: {url}\")\n    print(f\"Params: {args}\")\n    print(f\"Headers: {headers}\")\n\nlog_api_call(\"https://api.com\", \"GET\", 200, Authorization=\"Bearer token\")"},
      {"level":"basic","q":{"tr":"S6: List comprehension nedir? Java karşılığı nedir ve ne zaman tercih edilmelidir?","en":"Q6: What is a list comprehension? What is its Java equivalent and when should you use it?"},"a":{"tr":"List comprehension, mevcut bir koleksiyondan yeni bir liste üretmek için kullanılan tek satırlı, kısa ve performanslı bir Python söz dizimidir: [ifade for x in iterable if koşul]. Java'daki karşılığı Streams API (.stream().filter().map().collect()) zinciridir. Basit filtreleme ve haritalama işlemleri için okunabilirliği artırdığı için tercih edilir.","en":"List comprehension is a concise syntax to create a new list from an existing iterable: [expression for x in iterable if condition]. Its Java equivalent is the Streams API. Use it for straightforward loops that transform or filter data, as it is faster and more readable than standard loops."},"code":"results = [{\"name\": \"T1\", \"status\": \"FAIL\"}, {\"name\": \"T2\", \"status\": \"PASS\"}]\n\n# Get failed test names\nfailed_names = [r[\"name\"] for r in results if r[\"status\"] == \"FAIL\"]\nprint(failed_names)  # ['T1']"},
      {"level":"basic","q":{"tr":"S7: Python'da dict (sözlük) nedir? Listelerden farkı nedir ve ne zaman tercih edilir?","en":"Q7: What is a dict (dictionary) in Python? How does it differ from a list and when should you prefer it?"},"a":{"tr":"Dict, anahtar-değer (key-value) çiftlerini tutan sırasız (Python 3.7+ için ekleme sıralı) bir koleksiyondur. Listeler indis bazlı arama yaparken O(n) zaman harcayabilir. Dict ise hash tablosu kullandığı için anahtara göre aramayı O(1) zaman karmaşıklığı ile çok hızlı yapar. Test otomasyonunda test datalarını, konfigürasyonları veya API response gövdelerini eşleştirmek için tercih edilir. Java'daki HashMap karşılığıdır.","en":"A dict is an unordered key-value mapping (insertion-ordered in Python 3.7+). Unlike lists which search by scanning elements in O(n) time, dict uses hash lookups in O(1) constant time. In test automation, it is preferred for managing configuration properties, test data fixtures, or parsing API responses. Java HashMap equivalent."},"code":"# Dict definition\nconfig = {\"env\": \"staging\", \"timeout\": 30}\nprint(config.get(\"env\"))  # staging\n\n# Fast check (O(1))\nif \"timeout\" in config:\n    print(\"Timeout configured\")"},
      {"level":"basic","q":{"tr":"S8: Python'da docstring nedir ve test otomasyon raporlarında nasıl kullanılır?","en":"Q8: What is a docstring in Python and how is it used in test automation reports?"},"a":{"tr":"Docstring, üçlü çift tırnak (\"\"\") ile fonksiyon, sınıf veya modüllerin hemen altına yazılan dokümantasyon yorumudur. Standart yorum satırlarından (#) farkı, runtime'da __doc__ niteliği ile erişilebilir olmasıdır. pytest ve Allure gibi raporlama araçları, test fonksiyonlarının docstring'lerini otomatik okuyarak test raporlarında \"Test Senaryosu Açıklaması\" olarak yansıtır.","en":"A docstring is a documentation literal written with triple double quotes (\"\"\") directly under a function, class, or module. Unlike standard comments, it remains in memory and is accessible via the __doc__ attribute. Test runners like pytest and Allure automatically extract docstrings to serve as test case descriptions in HTML reports."},"code":"def test_user_login():\n    \"\"\"Verify that a registered user can successfully log in with valid credentials.\"\"\"\n    # Test code here\n    assert True\n\n# Accessing it programmatically:\n# print(test_user_login.__doc__)"},
      {"level":"basic","q":{"tr":"S9: Python'da yerel (local) ve global kapsam (scope) farkı nedir? Bir fonksiyon içinden global değişken nasıl güncellenir?","en":"Q9: What is the difference between local and global scope in Python? How do you modify a global variable inside a function?"},"a":{"tr":"Yerel kapsam (local scope) bir fonksiyon içinde tanımlanan değişkenleri kapsar; bu değişkenlere dışarıdan erişilemez. Global kapsam ise modül düzeyindedir. Bir fonksiyon içinden global bir değişkeni güncellemeye çalışırsanız, Python lokalde yeni bir değişken tanımlar. Global değişkeni güncellemek için fonksiyon içinde `global` anahtar kelimesi ile bildirilmesi gerekir. Java'daki sınıf seviyesindeki static değişken güncellemelerine benzer.","en":"Local scope applies to variables defined inside a function (inaccessible from outside). Global scope applies to module-level variables. Attempting to modify a global variable inside a function will define a new local variable unless you declare it using the `global` keyword. Similar to modifying static class variables in Java."},"code":"status = \"READY\"\n\ndef start_test():\n    global status\n    status = \"RUNNING\"  # Modifies the global variable\n\nstart_test()\nprint(status)  # \"RUNNING\""},
      {"level":"basic","q":{"tr":"S10: Python'da string formatlama yöntemleri nelerdir? En modern ve önerilen yöntem hangisidir?","en":"Q10: What are the string formatting methods in Python? Which is the most modern and recommended method?"},"a":{"tr":"Python'da üç ana yöntem vardır: % operatörü (eski C tarzı), .format() metodu (orta dönem) ve f-string (en modern, Python 3.6+). f-string (`f\"Metin {değişken}\"`), hem en hızlı çalışan hem de okunabilirliği en yüksek olan yöntemdir. Doğrudan süslü parantez içine Python kodu veya matematiksel işlemler yazılmasına izin verir. Java'daki `String.format()` veya + ile birleştirmeye göre çok daha temizdir.","en":"Python has three main string formatting methods: % formatting (old C-style), .format() (legacy), and f-strings (modern, Python 3.6+). f-strings (e.g. f\"Text {variable}\") are the fastest and most readable method, allowing you to embed expressions directly in string literals. Much cleaner than Java's String.format()."},"code":"test_id = 404\nstatus = \"FAILED\"\n\n# f-string formatting (Recommended)\nlog_msg = f\"Test TC-{test_id} has finished with status: {status}\"\nprint(log_msg)"},
      {"level":"basic","q":{"tr":"S11: Python'da set (küme) nedir? Liste ve sözlüklerden farkı nedir?","en":"Q11: What is a set in Python? How does it differ from lists and dictionaries?"},"a":{"tr":"Set, sırasız (unordered) ve benzersiz (unique) elemanlar tutan bir koleksiyondur. Süslü parantezlerle {} tanımlanır. Sözlüklerden farkı, key-value çiftleri yerine sadece tekil değerler tutmasıdır. Listelerden farkı ise mükerrer (duplicate) elemana izin vermemesi ve arama işlemlerini O(1) hızında yapmasıdır. Test otomasyonunda test sonuçlarındaki mükerrer logları temizlemek veya benzersiz ID listelerini doğrulamak için kullanılır. Java'daki HashSet karşılığıdır.","en":"A set is an unordered collection of unique elements defined using {}. It differs from dicts by not holding key-value pairs, and from lists by prohibiting duplicate values and providing O(1) membership lookups. In testing, it is used to filter duplicates or verify unique dataset fields. Java HashSet equivalent."},"code":"duplicated_logs = [\"401\", \"200\", \"401\", \"500\", \"200\"]\nunique_codes = set(duplicated_logs)\nprint(unique_codes)  # {'200', '401', '500'}\n\n# Fast check (O(1))\nprint(\"401\" in unique_codes)  # True"},
      {"level":"basic","q":{"tr":"S12: Python'da \"pass\" ifadesi ne işe yarar? Test otomasyonunda nerede kullanılır?","en":"Q12: What does the \"pass\" statement do in Python? Where is it used in test automation?"},"a":{"tr":"\"pass\" ifadesi, Python'da söz dizimsel olarak bir kod bloğu yazılması zorunlu olan ancak hiçbir işlem yapılmak istenmeyen yerlerde kullanılan bir yer tutucudur (null statement). Python boş kod bloklarına izin vermediği ve indentation hatası verdiği için pass kurtarıcıdır. Test otomasyonunda henüz içi doldurulmamış taslak test case'leri veya içi boş mock sınıfları tanımlarken kullanılır.","en":"The \"pass\" statement is a null placeholder in Python. Since Python relies on indentation and does not allow empty code blocks, pass is used to satisfy syntax requirements without executing code. In test automation, it is used for writing skeleton/draft test cases, empty helper classes, or mock methods."},"code":"class MockDatabaseConnector:\n    def connect(self):\n        pass  # Will implement connection details later\n\ndef test_draft_feature():\n    pass  # Placeholder test to be coded"},
      {"level":"basic","q":{"tr":"S13: Python'daki \"del\" keyword'ünün amacı nedir? Java'daki çöp toplayıcı (Garbage Collector) ile nasıl karşılaştırılır?","en":"Q13: What is the purpose of \"del\" keyword in Python? How does it compare to Java's Garbage Collector?"},"a":{"tr":"\"del\" ifadesi, Python'da bir değişken referansını, liste elemanını veya sözlük anahtarını silmek için kullanılır. \"del x\" yazıldığında, değişkenin kendisine ait isim referansı silinir ve nesnenin referans sayacı (reference count) bir azaltılır. Referans sayacı 0'a düştüğünde Python'ın Garbage Collector'ı belleği temizler. Java'da nesneler doğrudan manuel silinemez, GC arka planda otomatik çalışır; Python'da ise del ile referansı manuel koparabiliriz.","en":"The \"del\" keyword in Python deletes references to variables, list indices, or dict keys. Using \"del x\" removes the name binding and decrements the object's reference count. When the count reaches zero, Python's garbage collector reclaims the memory. Unlike Java, where you cannot manually delete references directly, Python allows reference removal."},"code":"# Delete list element by index\ntests = [\"T1\", \"T2\", \"T3\"]\ndel tests[1]\nprint(tests)  # ['T1', 'T3']\n\n# Delete global variable reference\nx = \"driver\"\ndel x\n# print(x)  # NameError: name 'x' is not defined"},
      {"level":"basic","q":{"tr":"S14: Python'da dinamik tipleme (dynamic typing) ne demektir?","en":"Q14: What does dynamic typing mean in Python?"},"a":{"tr":"Değişken tipini siz belirtmezsiniz — Python çalışma zamanında anlar. x = 5 dersiniz, Python x'i int olarak işler. Sonra x = \"hello\" derseniz, x artık str olur. Java'da bu bir derleme hatası verirdi çünkü tip sabitlenir. Bu esneklik testleri hızlı yazmanı sağlar ama tip uyumsuzluklarına dikkat etmen gerekir.","en":"You don't declare variable types — Python infers them at runtime. x = 5 makes x an int. Then x = \"hello\" makes it a str. In Java, this would be a compile error because the type is fixed. This flexibility lets you write tests fast, but you need to watch for type mismatches."}},
      {"level":"basic","q":{"tr":"S15: Python'da truthy/falsy kavramını açıklayın ve QA'da ne zaman kullanışlıdır?","en":"Q15: Explain Python's truthy/falsy concept and when it's useful in QA."},"a":{"tr":"Herhangi bir Python değeri bool'a dönüştürülebilir. 0, None, \"\", [], {}, () False'tur; geri kalanlar True'dur. QA'da: \"if errors:\" veya \"if response.json():\" şeklinde kullanılır — Java'daki \"if (errors != null && !errors.isEmpty())\" yerine çok daha kısadır.","en":"Any Python value can be coerced to bool. 0, None, \"\", [], {}, () are False; everything else True. In QA: \"if errors:\" or \"if response.json()\" is much shorter than Java's \"if (errors != null && !errors.isEmpty())\"."}},
      // ── INTERMEDIATE ────────────────────────────────────
      {"level":"intermediate","q":{"tr":"S16: Decorator nedir ve nasıl yazılır? Test otomasyonunda gerçek bir kullanım örneği verin.","en":"Q16: What is a decorator and how do you write one? Give a real test automation example."},"a":{"tr":"Decorator, bir fonksiyonun kodunu değiştirmeden ona ek özellikler kazandırmak için kullanılan `@` söz dizimli bir tasarım kalıbıdır. Arka planda bir fonksiyonu girdi olarak alıp yeni bir wrapper fonksiyon döndürür. Test otomasyonunda loglama, test süresi ölçme veya başarısız testleri otomatik yeniden deneme (retry) gibi çapraz kesen kaygıları (cross-cutting concerns) çözmek için kullanılır. Java'daki karşılığı Spring AOP (Aspects) veya proxy sınıflarıdır.","en":"A decorator is a design pattern represented by `@` that wraps a function to extend its behavior without modifying the original code. In test automation, decorators are commonly used for logging, measurement of test execution times, or retrying failed tests. Java equivalent is Spring AOP or proxy wrappers."},"code":"import functools, time\n\ndef log_test(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f\"--- Starting test: {func.__name__} ---\")\n        start = time.time()\n        res = func(*args, **kwargs)\n        print(f\"--- Finished test: {func.__name__} in {time.time()-start:.2f}s ---\")\n        return res\n    return wrapper\n\n@log_test\ndef test_payment():\n    time.sleep(0.5)"},
      {"level":"intermediate","q":{"tr":"S17: Pytest fixture scope'larını açıklayın. Hangi scope ne zaman tercih edilmelidir?","en":"Q17: Explain pytest fixture scopes. Which scope should be chosen when?"},"a":{"tr":"pytest fixture scope'ları, fixture ömrünü ve paylaşım düzeyini belirler: (1) function (varsayılan): Her test fonksiyonu öncesi ve sonrası çalışır (yüksek izolasyon). (2) class: Her test sınıfı için bir kez. (3) module: Her python test dosyası (.py) için bir kez. (4) session: Tüm test çalıştırması boyunca sadece bir kez. DB bağlantıları veya WebDriver instance başlatma gibi maliyetli işlemler için \"session\" veya \"module\" scope tercih edilerek test hızı artırılır.","en":"pytest fixture scopes define the lifecycle of setup/teardown resources: (1) function (default): runs for every single test. (2) class: runs once per test class. (3) module: runs once per python file (.py). (4) session: runs once for the entire test run. Use \"session\" for expensive operations like spawning browser drivers or connecting databases to speed up test execution."},"code":"# Database connection fixture shared across all test files\n@pytest.fixture(scope=\"session\")\ndef db_conn():\n    conn = connect_db()\n    yield conn\n    conn.close()  # runs once at the very end of the test execution"},
      {"level":"intermediate","q":{"tr":"S18: Test otomasyonunda exception handling (hata yönetimi) nasıl yapılır? \"except:\" kullanımı neden risklidir?","en":"Q18: How do you handle exceptions in test automation? Why is generic \"except:\" risky?"},"a":{"tr":"Hata yönetimi try/except/finally bloklarıyla yapılır. Testlerde network veya element bulunamama hatalarını yakalamak için try/except kullanılır; veritabanı veya tarayıcı kapatma gibi temizlik kodları finally bloğuna yazılır. \"except:\" (spesifik hata belirtmeden) kullanımı çok risklidir çünkü KeyboardInterrupt, AssertionError gibi testin başarısız olmasını veya durmasını gerektiren kritik hataları da yakalayıp yutar, debug yapmayı zorlaştırır.","en":"Exceptions are handled via try/except/finally blocks. Teardown tasks are placed in finally to guarantee execution. Generic \"except:\" is risky because it catches and swallows all exceptions — including KeyboardInterrupt or AssertionError — hiding real test failures and blocking debugging."},"code":"from selenium.common.exceptions import TimeoutException\n\ntry:\n    element = wait.until(EC.presence_of_element_located((By.ID, \"alert\")))\nexcept TimeoutException:\n    print(\"Optional alert did not appear, continuing test...\")\nfinally:\n    driver.quit()  # Always close driver"},
      {"level":"intermediate","q":{"tr":"S19: Python'da instance, class ve static metodlar arasındaki farklar nelerdir? Otomasyonda neye göre seçilir?","en":"Q19: What is the difference between instance, class, and static methods? How are they chosen in automation?"},"a":{"tr":"Instance metodlar normal sınıf metodlarıdır, \"self\" parametresi alır ve nesne durumuna (instance state) erişir. Class metodlar (@classmethod), \"cls\" parametresi alır ve sınıf durumuna erişir; genellikle alternatif constructor oluşturmak için kullanılır. Static metodlar (@staticmethod) ise sınıf veya nesne durumuna erişmez, bağımsız bir yardımcı fonksiyondur. Otomasyonda Page Object sınıflarında genelde instance; konfigürasyon/API client gibi yardımcı araçlarda static metodlar seçilir.","en":"Instance methods take \"self\" and access instance variables. Class methods (@classmethod) take \"cls\" and access class variables (often used for custom builders). Static methods (@staticmethod) do not access self/cls and behave like plain functions inside class namespaces. In automation, Page Objects use instance methods, while helper classes use static methods."},"code":"class APIClient:\n    def __init__(self, token):\n        self.token = token  # Instance state\n\n    def get_data(self):\n        return f\"Headers: Bearer {self.token}\"  # Instance method\n\n    @staticmethod\n    def validate_url(url):\n        return url.startswith(\"https\")  # Static method (utility)"},
      {"level":"intermediate","q":{"tr":"S20: Python ile modern bir test otomasyon projesinin klasör yapısı nasıl olmalıdır?","en":"Q20: How should you structure a modern Python test automation project?"},"a":{"tr":"Modern bir Python otomasyon projesi şu katmanları içerir: pages/ (Sayfa nesneleri, POM), tests/ (pytest test dosyaları), conftest.py (ortak fixture ve kancalar), config/ (.env ve konfigürasyon sınıfları), utils/ (API ve veritabanı yardımcıları), requirements.txt (bağımlılık yönetimi) ve reports/ (test çıktıları). Bu yapı kod tekrarını önler (DRY), bakım maliyetlerini azaltır ve CI/CD süreçleriyle kolayca entegre olur.","en":"A standard directory layout: pages/ (POM classes), tests/ (pytest files), conftest.py (shared fixtures), config/ (.env and parser classes), utils/ (DB/API helpers), requirements.txt (dependencies), and reports/. This keeps the framework modular, compliant with DRY, and easily integrable into CI/CD."},"code":"my_framework/\n├── config/\n│   └── settings.py\n├── pages/\n│   ├── base_page.py\n│   └── login_page.py\n├── tests/\n│   ├── conftest.py\n│   └── test_auth.py\n└── requirements.txt"},
      {"level":"intermediate","q":{"tr":"S21: Python'da sığ kopyalama (copy) ile derin kopyalama (deepcopy) arasındaki fark nedir?","en":"Q21: What is the difference between shallow copy (copy) and deep copy (deepcopy) in Python?"},"a":{"tr":"Sığ kopyalama (`copy.copy()`), nesnenin kendisini kopyalar ancak içindeki iç içe geçmiş (nested) nesnelerin referanslarını kopyalar (yani alt nesneler orijinaliyle paylaşılır). Derin kopyalama (`copy.deepcopy()`) ise nesneyi ve içindeki tüm alt nesneleri özyinelemeli olarak tamamen kopyalar, hafızada bağımsız yeni nesneler oluşturur. Test otomasyonunda şablon bir test datası üzerinden veri türetirken alt nesnelerin bozulmaması için deepcopy tercih edilir.","en":"Shallow copy (`copy.copy()`) duplicates the top-level object but references the nested child elements from the original. Deep copy (`copy.deepcopy()`) recursively clones the parent and all nested objects, creating completely independent memory addresses. In testing, use deepcopy when generating variants of template test datasets."},"code":"import copy\n\noriginal = [[1, 2], [3, 4]]\nshallow = copy.copy(original)\ndeep = copy.deepcopy(original)\n\noriginal[0][0] = 99\nprint(shallow[0][0])  # 99 (affected by shallow reference!)\nprint(deep[0][0])     # 1  (isolated copy)"},
      {"level":"intermediate","q":{"tr":"S22: Python'da dunder (double underscore) metodları nedir? __init__ ve __str__ metodlarını açıklayın.","en":"Q22: What are dunder (double underscore) methods in Python? Explain __init__ and __str__."},"a":{"tr":"Dunder metodları (magic methods), Python'da çift alt çizgiyle başlayan ve biten, belirli dil işlemlerinde (aritmetik işlemler, stringe dönüştürme, karşılaştırma) otomatik tetiklenen özel metodlardır. `__init__`, bir sınıftan nesne üretildiğinde çağrılan constructor (kurucu) metodudur. `__str__` ise nesne `print()` veya `str()` ile çağrıldığında okunabilir bir string çıktısı vermesini sağlar (Java'daki toString() karşılığıdır).","en":"Dunder (double underscore) methods, or magic methods, are built-in methods called implicitly by Python operations. `__init__` acts as the object constructor. `__str__` defines the human-readable string representation of the object, equivalent to Java's `toString()` method."},"code":"class TestCase:\n    def __init__(self, name, priority):\n        self.name = name\n        self.priority = priority\n\n    def __str__(self):\n        return f\"TestCase: {self.name} [Priority: {self.priority}]\"\n\ntc = TestCase(\"LoginTest\", \"High\")\nprint(tc)  # Prints: TestCase: LoginTest [Priority: High]"},
      {"level":"intermediate","q":{"tr":"S23: Python'da JSON verileriyle nasıl çalışılır? json.loads() ile json.dumps() farkı nedir?","en":"Q23: How do you work with JSON data in Python? What is the difference between json.loads() and json.dumps()?"},"a":{"tr":"Python yerleşik \"json\" modülünü kullanır. `json.loads()`, bir JSON string'ini parse ederek Python dictionary veya list yapısına dönüştürür (De-serialization). `json.dumps()` ise Python dictionary veya listesini JSON formatında bir string'e dönüştürür (Serialization). API test otomasyonunda requests ile gönderilen payload'ları oluştururken dumps, response gövdelerini parse ederken loads kullanılır.","en":"Python handles JSON via the built-in \"json\" module. `json.loads()` deserializes a JSON string into a Python dictionary/list. `json.dumps()` serializes a Python dictionary/list into a JSON string. In API test automation, dumps formats payload strings and loads parses responses."},"code":"import json\n\n# json.loads: String to dict\njson_str = '{\"status\": \"PASS\", \"duration\": 120}'\ndata = json.loads(json_str)\nprint(data[\"status\"])  # PASS\n\n# json.dumps: Dict to String\npayload = {\"test\": \"login\", \"passed\": True}\npayload_str = json.dumps(payload)\nprint(type(payload_str))  # <class 'str'>"},
      {"level":"intermediate","q":{"tr":"S24: yield anahtar kelimesi nedir? pytest fixture'larında setup ve teardown işlemlerini nasıl yönetir?","en":"Q24: What is the yield keyword? How does it manage setup and teardown inside pytest fixtures?"},"a":{"tr":"`yield`, bir fonksiyonu generator'a çeviren ve değeri döndürüp fonksiyon durumunu donduran bir kelimedir. pytest fixture'larında yield, setup (kurulum) ile teardown (temizlik) kodlarını ayırmak için kullanılır. yield satırına kadar olan kodlar testten ÖNCE (setup) çalışır. yield değeri teste iletir ve duraklar. Test başarıyla tamamlansa da çökmüş olsa da, testten SONRA (teardown) yield altındaki kodlar çalışır.","en":"`yield` returns a value from a generator and pauses its execution. In pytest fixtures, it divides setup and teardown logic. Code before yield executes BEFORE the test runs (setup). yield yields the resource to the test. Code after yield executes AFTER the test finishes (teardown), guaranteed."},"code":"@pytest.fixture\ndef browser():\n    # SETUP\n    driver = webdriver.Chrome()\n    yield driver  # hand over control to test\n    # TEARDOWN\n    driver.quit()  # executed after the test finishes"},
      {"level":"intermediate","q":{"tr":"S25: Python'da list dilimleme (slicing) nasıl çalışır? [::2] veya [-1] ne yapar?","en":"Q25: How does list slicing work in Python? What does [::2] or [-1] do?"},"a":{"tr":"Dilimleme, `liste[başlangıç:bitiş:adım]` formatında bir listenin alt kümesini kopyalar. `[-1]`, listenin son elemanını döndürür. `[::2]` ise en baştan en sona ikişer adım atlayarak her ikinci elemanı alır. Otomasyonda test log dosyalarını sondan okumak (`[-10:]` ile son 10 satırı alma) veya veri setlerinden örnekleme yapmak için sıkça kullanılır. Java'da bunun için alt listeler oluşturmak (subList) gerekir.","en":"Slicing copies a sub-segment using `list[start:stop:step]` syntax. `[-1]` accesses the last element directly. `[::2]` extracts every second element from start to finish. In automation, it is handy for fetching recent log rows (`logs[-10:]`) or sampling test records. Java requires subList boilerplate."},"code":"cases = [\"T1\", \"T2\", \"T3\", \"T4\", \"T5\"]\n\nprint(cases[-1])    # T5 (last element)\nprint(cases[1:4])   # ['T2', 'T3', 'T4'] (index 1 to 3)\nprint(cases[::2])   # ['T1', 'T3', 'T5'] (every second element)"},
      {"level":"intermediate","q":{"tr":"S26: Lambda fonksiyonu nedir? Test otomasyonunda (örneğin Selenium beklemelerinde) nerede kullanılır?","en":"Q26: What is a lambda function? Where is it used in test automation (e.g. Selenium waits)?"},"a":{"tr":"Lambda, tek satırlık ve isimsiz (anonymous) küçük fonksiyonlar tanımlamak için kullanılan bir yapıdır. `lambda argümanlar: ifade` şeklinde yazılır. Test otomasyonunda özellikle Selenium WebDriverWait kullanırken, belirli bir durumun gerçekleşmesini (örneğin bir elementin özniteliğinin değişmesi) beklemek için kısa süreli koşul fonksiyonu olarak kullanılır.","en":"A lambda is an anonymous, single-line function defined as `lambda args: expression`. In test automation, it is commonly used with Selenium's WebDriverWait to declare inline conditions (e.g. waiting for a specific attribute value) without writing full function definitions."},"code":"# Wait until page title changes to \"Dashboard\"\nwait = WebDriverWait(driver, 10)\nwait.until(lambda d: d.title == \"Dashboard\")\n\n# Sort test results by duration key\nresults = [{\"name\": \"T1\", \"time\": 200}, {\"name\": \"T2\", \"time\": 50}]\nresults.sort(key=lambda x: x[\"time\"])"},
      {"level":"intermediate","q":{"tr":"S27: Python'da bir modül (module) ile paket (package) arasındaki fark nedir?","en":"Q27: What is the difference between a module and a package in Python?"},"a":{"tr":"Modül, `.py` uzantılı tek bir Python kod dosyasıdır. Paket ise içinde birden fazla modül ve dizin barındıran ve Python'ın bunu bir paket olarak algılamasını sağlayan (eski sürümlerde zorunlu, yenilerde opsiyonel olan) `__init__.py` dosyasını içeren klasör yapısıdır. Otomasyonda pages/ klasörü bir paket, altındaki login_page.py ise bir modüldür.","en":"A module is a single Python file (.py). A package is a directory structure containing multiple modules and an optional `__init__.py` file (mandatory in older Python versions) that namespaces the directory. In automation frameworks, pages/ behaves as a package and login_page.py acts as a module."},"code":"# Importing a function from a module inside a package\n# Structure: pages/login_page.py -> login()\nfrom pages.login_page import login"},
      {"level":"intermediate","q":{"tr":"S28: pytest ile testleri paralel olarak nasıl çalıştırırsınız? Çakışmaları önlemek için ne yapmalısınız?","en":"Q28: How do you run tests in parallel using pytest? How do you prevent conflicts?"},"a":{"tr":"pytest testlerini paralel koşturmak için `pytest-xdist` eklentisi kullanılır (`pytest -n auto` veya `pytest -n 4` komutuyla). Paralel çalışmada paylaşılan kaynak (veritabanı, tekil test kullanıcıları) çakışmalarını önlemek için: (1) Her testin kendi izole test verisini üretmesi sağlanmalı, (2) Fixture scope'ları doğru kurgulanmalı ve (3) WebDriver oturumları thread-safe şekilde tasarlanmalıdır.","en":"To execute tests concurrently, install and use the `pytest-xdist` plugin with the command `pytest -n auto` (or specify workers: `pytest -n 4`). To avoid parallel conflicts: (1) Ensure test data isolation, (2) check fixture lifetimes, and (3) verify that driver instances are thread-safe and isolated."},"code":"# Install pytest-xdist: pip install pytest-xdist\n# CLI execution using 4 parallel workers:\n# pytest -n 4"},
      {"level":"intermediate","q":{"tr":"S29: conftest.py dosyasının pytest'teki amacı nedir? Java test kütüphanelerindeki karşılığı nedir?","en":"Q29: What is the purpose of conftest.py in pytest? What is its Java equivalent?"},"a":{"tr":"`conftest.py`, pytest tarafından otomatik olarak algılanan ve içine yazılan ortak fixture'ların, hook'ların (kancalar) ve eklentilerin tüm test dosyaları tarafından import edilmeden paylaşılmasını sağlayan özel bir konfigürasyon dosyasıdır. Java JUnit/TestNG dünyasında doğrudan bir dosya karşılığı yoktur; bunun yerine ortak BaseTest sınıfları veya Test Listener'lar yazılır.","en":"`conftest.py` is a special pytest file used to share setup fixtures, command-line hook definitions, and helper plug-ins across test files without explicit imports. It has no direct file counterpart in JUnit/TestNG; Java developers write BaseTest classes or Listener hooks instead."},"code":"# Defined inside conftest.py:\n@pytest.fixture\ndef api_token():\n    return \"secret-token\"\n\n# Any test file in the directory can use api_token directly:\n# def test_get_profile(api_token): ..."},
      {"level":"intermediate","q":{"tr":"S30: pytest'te test parametrizasyonu (@pytest.mark.parametrize) nedir? Neden tercih edilir?","en":"Q30: What is test parametrization (@pytest.mark.parametrize) in pytest? Why is it preferred?"},"a":{"tr":"Parametrizasyon, aynı test fonksiyonunu farklı girdi ve beklenen çıktılardan oluşan veri kümeleriyle tekrar tekrar çalıştırmayı sağlayan bir özelliktir. Kod tekrarını önler (DRY) ve test kapsamını artırır. Bir test verisi kümesindeki tek bir satır başarısız olsa bile diğer parametreler etkilenmez ve bağımsız olarak koşmaya devam eder. Java TestNG'deki @DataProvider karşılığıdır.","en":"Parametrization runs the same test logic multiple times with different inputs and expected outputs. It adheres to DRY principles and scales test coverage. If one dataset fails, the others continue running independently. Java TestNG DataProvider equivalent."},"code":"@pytest.mark.parametrize(\"username,password,expected_error\", [\n    (\"invalid_user\", \"password123\", \"User not found\"),\n    (\"admin\", \"wrong_pass\", \"Invalid credentials\"),\n    (\"\", \"pass\", \"Username cannot be empty\")\n])\ndef test_login_failures(username, password, expected_error):\n    # execute login and assert error message\n    pass"},
      {"level":"intermediate","q":{"tr":"S31: \"requests\" kütüphanesi nedir? Bir API response'unun durum kodunu ve JSON içeriğini nasıl doğrularsınız?","en":"Q31: What is the \"requests\" library? How do you assert the status code and JSON body of an API response?"},"a":{"tr":"requests, Python'da HTTP istekleri göndermek için kullanılan en popüler kütüphanedir. Oldukça temiz ve okunabilir bir API sunar. Bir API çağrısının sonucunu doğrulamak için `response.status_code` ile durum kodu kontrol edilir; `response.json()` metoduyla da response gövdesi bir Python dict/list nesnesine dönüştürülerek assert edilir. Java REST Assured karşılığıdır.","en":"requests is the most popular Python HTTP library. To validate API responses, check `response.status_code` and decode JSON payloads using `response.json()` to assert fields as native Python dicts. Equivalent to Java REST Assured."},"code":"import requests\n\nresponse = requests.get(\"https://api.com/users/1\")\nassert response.status_code == 200\n\ndata = response.json()\nassert data[\"username\"] == \"admin\"\nassert \"email\" in data"},
      {"level":"intermediate","q":{"tr":"S32: RegEx kütüphanesindeki re.match() ile re.search() arasındaki fark nedir? Otomasyonda ne zaman kullanılır?","en":"Q32: What is the difference between re.match() and re.search() in RegEx? When to use in automation?"},"a":{"tr":"`re.match()`, düzenli ifadenin (RegEx) string'in en başından başlayarak eşleşip eşleşmediğini kontrol eder. `re.search()` ise string'in herhangi bir yerinde eşleşme arar. Test otomasyonunda dinamik olarak üretilen onay kodlarını (OTP), e-posta formatlarını, fatura numaralarını veya veritabanı log formatlarını doğrulamak için sıkça kullanılır.","en":"`re.match()` checks for a regex match only at the very beginning of a string. `re.search()` scans the entire string looking for the first location where a match occurs. In automation, it is used to extract dynamic OTP codes, validate email formats, or check logs."},"code":"import re\n\nlog_line = \"ERROR: Connection timeout on port 8080\"\n\n# re.match starts at index 0 (Returns None because log starts with E, not C)\nprint(re.match(r\"Connection\", log_line))  # None\n\n# re.search scans the string (Finds the match)\nmatch = re.search(r\"port (\\d+)\", log_line)\nprint(match.group(1))  # 8080"},
      {"level":"intermediate","q":{"tr":"S33: Python otomasyon projelerinde farklı test ortamlarının konfigürasyonları (dev, staging, prod) nasıl yönetilir?","en":"Q33: How do you manage configurations for different test environments (dev, staging, prod) in Python?"},"a":{"tr":"En yaygın yöntem, ortam değişkenlerini `.env` dosyalarında tutmak ve bunları `python-dotenv` kütüphanesiyle okumaktır. pytest ile çalışırken komut satırından `--env` argümanı eklenerek conftest.py içinde konfigürasyon dinamik olarak yüklenir (örn: dev.json veya staging.json okunur). Java dünyasında bu işlem maven profile'ları veya spring profiles (application.yml) ile yönetilir.","en":"The industry standard is storing environment variables in a `.env` file and reading them using `python-dotenv`. With pytest, you can register a custom `--env` CLI option in conftest.py to load staging or production configs dynamically. Equivalent to Maven profiles or Spring profiles."},"code":"# env_config.py\nimport os\nfrom dotenv import load_dotenv\n\nload_dotenv()  # loads .env file\nBASE_URL = os.getenv(\"BASE_URL\", \"https://dev.api.com\")\nTIMEOUT = int(os.getenv(\"TIMEOUT\", \"30\"))"},
      {"level":"intermediate","q":{"tr":"S34: Sözlük kapsamı (dictionary comprehension) nedir? QA veri hazırlık aşamasında nasıl kullanılır?","en":"Q34: What is a dictionary comprehension? How is it used in QA test data setup?"},"a":{"tr":"Dictionary comprehension, mevcut bir koleksiyondan hızlıca yeni bir sözlük (dict) oluşturmaya yarayan tek satırlı bir Python söz dizimidir: `{key_ifadesi: value_ifadesi for x in iterable if koşul}`. Test otomasyonunda ham verileri (örn: bir API listesinden gelen kullanıcı nesnelerini) test doğrulamalarında kolayca sorgulamak amacıyla ID-nesne eşleştirmesi şeklinde indekslemek için kullanılır.","en":"Dict comprehension creates a new dictionary from an iterable: `{key: value for x in iterable if condition}`. In test automation, it is heavily used to index raw API responses or database row lists into quick-lookup mappings (e.g. mapping user IDs to profiles)."},"code":"raw_users = [{\"id\": 101, \"name\": \"Bob\"}, {\"id\": 102, \"name\": \"Alice\"}]\n\n# Index users by ID for O(1) lookups in test assertions\nuser_map = {u[\"id\"]: u[\"name\"] for u in raw_users}\nprint(user_map)  # {101: 'Bob', 102: 'Alice'}\nprint(user_map[101])  # 'Bob'"},
      {"level":"intermediate","q":{"tr":"S35: \"pathlib\" modülü nedir? Neden eski \"os.path\" yerine tercih edilmelidir?","en":"Q35: What is the \"pathlib\" module? Why should it be preferred over legacy \"os.path\"?"},"a":{"tr":"`pathlib`, dosya yolu işlemlerini işletim sisteminden bağımsız (cross-platform), nesne yönelimli (OOP) ve güvenli bir şekilde yapmayı sağlayan modern bir standart kütüphanedir. Eski `os.path` kütüphanesi yolları düz string olarak ele alır ve Windows (\\) ile Mac/Linux (/) slash uyumsuzluklarında kolayca hata üretebilir. `pathlib.Path` nesneleri ise bu slash farklılıklarını arka planda otomatik yönetir.","en":"`pathlib` is a modern, object-oriented module for filesystem path operations. Legacy `os.path` treats paths as raw strings, making them prone to slash syntax errors between Windows (\\\\) and Unix (/). `pathlib.Path` objects resolve these platform differences automatically."},"code":"from pathlib import Path\n\n# Combine directory paths safely (slash division operator /)\nproject_root = Path(__file__).resolve().parent.parent\ndata_file = project_root / \"test_data\" / \"users.csv\"\n\nprint(data_file.exists())  # True/False (works on Windows & Linux)"},
      // ── ADVANCED ────────────────────────────────────────
      {"level":"advanced","q":{"tr":"S36: Generator nedir? Büyük test log dosyalarını okurken veya veri üretirken test otomasyonunda neden tercih edilir?","en":"Q36: What is a generator? Why is it preferred in test automation when reading large log files or generating data?"},"a":{"tr":"Generator, belleğe (RAM) tüm elemanları tek seferde yüklemek yerine, \"yield\" ifadesiyle her seferinde tek bir eleman üreten (lazy evaluation) özel bir fonksiyon / yineleyicidir. Test otomasyonunda 10GB boyutunda bir log dosyasını satır satır analiz ederken veya test verisi üretirken belleği tüketmemek için kullanılır. Java dünyasındaki karşılığı Iterator veya Custom Iterable sınıfları yazmaktır.","en":"A generator is a special function that yields values one at a time using the \"yield\" keyword, instead of loading the entire list into RAM (lazy evaluation). In test automation, generators prevent OutOfMemory errors when parsing gigabytes of log files or spawning massive test datasets. Java equivalent is implementing custom Iterators."},"code":"def log_reader(file_path):\n    with open(file_path, \"r\") as f:\n        for line in f:\n            if \"ERROR\" in line:\n                yield line.strip()  # lazy output\n\n# Memory footprint is constant regardless of file size\nfor err_log in log_reader(\"huge_run.log\"):\n    print(err_log)"},
      {"level":"advanced","q":{"tr":"S37: Kararsız (flaky) testler için yeniden deneme (retry) decorator'ı arka planda nasıl çalışır?","en":"Q37: How does a retry decorator for flaky tests work behind the scenes?"},"a":{"tr":"Yeniden deneme decorator'ı, test fonksiyonunu bir wrapper içine alır ve test gövdesini bir try-except bloğu ile döngü (loop) içinde çalıştırır. Test hata fırlatırsa (AssertionError veya WebDriverException), belirlenen maksimum deneme sayısına ulaşılana kadar hata yutulur ve araya bekleme (delay) eklenerek test tekrar çağrılır. Maksimum denemede de başarısız olursa son fırlatılan hata dışarıya fırlatılır.","en":"A retry decorator wraps the test case, executing it inside a try-except statement wrapped in a loop. If a failure (AssertionError/WebDriverException) is caught, the error is suppressed, it pauses for a delay, and retries. If the maximum attempt count is reached, it bubbles the last exception up."},"code":"import time, functools\n\ndef retry_test(max_attempts=3, delay=1):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            attempts = 0\n            while attempts < max_attempts:\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    attempts += 1\n                    if attempts == max_attempts:\n                        raise e  # Bubble up on last failure\n                    time.sleep(delay)\n        return wrapper\n    return decorator"},
      {"level":"advanced","q":{"tr":"S38: Context manager nedir? Özel bir context manager (@contextmanager veya __enter__/__exit__) otomasyonda ne amaçla yazılır?","en":"Q38: What is a context manager? Why write a custom one (@contextmanager or __enter__/__exit__) in automation?"},"a":{"tr":"Context manager, \"with\" ifadesiyle kullanılan ve kod bloğuna girerken kurulum (setup), çıkarken ise otomatik temizlik (teardown) işlemlerini garanti eden nesnedir. Test çökmüş olsa bile temizlik işlemi (__exit__ veya yield sonrası) her zaman çalışır. Otomasyonda geçici veritabanı bağlantısı açma, mock sunucu başlatma, test öncesi dosya kopyalama/test sonrası silme gibi kaynak temizliği senaryolarında yazılır. Java try-with-resources (AutoCloseable) karşılığıdır.","en":"A context manager handles setup and cleanup using the \"with\" statement. Even if the block raises an exception, the teardown code (__exit__ or code after yield) is guaranteed to execute. In automation, they manage temporary database sessions, server mocks, or file copying/deleting. Java try-with-resources equivalent."},"code":"from contextlib import contextmanager\n\n@contextmanager\ndef temporary_file(path, content):\n    # Setup\n    with open(path, \"w\") as f:\n        f.write(content)\n    try:\n        yield path  # hands over control to the \"with\" block\n    finally:\n        # Teardown (always runs!)\n        import os\n        if os.path.exists(path):\n            os.remove(path)"},
      {"level":"advanced","q":{"tr":"S39: Global Interpreter Lock (GIL) nedir? Python test otomasyonunda paralel çalışmayı ve multi-threading mimarisini nasıl etkiler?","en":"Q39: What is the Global Interpreter Lock (GIL)? How does it affect multi-threading and parallel runs in Python testing?"},"a":{"tr":"GIL, CPython yorumlayıcısının aynı anda yalnızca tek bir işletim sistemi thread'i üzerinde Python bytecode çalıştırmasına izin veren bir kilit mekanizmasıdır (mutex). Bu durum, Python'da `threading` kütüphanesi kullanılsa bile CPU-bound işlerin gerçek anlamda paralel çalışmasını engeller. Ancak ağ (network I/O) veya disk (file I/O) gibi I/O-bound otomasyon işlerinde (örn: API testleri veya Selenium istekleri) GIL bekleme anlarında serbest bırakıldığı için multi-threading hız kazandırır. CPU-bound gerçek paralellik için multiprocessing veya pytest-xdist (ayrı prosesler açar) tercih edilmelidir.","en":"GIL is a mutex in CPython that ensures only one OS thread executes Python bytecodes at a time, limiting true parallel execution of CPU-bound multi-threaded programs. However, for I/O-bound tasks typical in QA (e.g. HTTP requests, WebDriver commands), GIL is released during I/O waits, so threading still provides speedups. For true CPU-bound parallelism, use multiprocessing or pytest-xdist."},"code":"# For I/O-bound test runs (like parallel Web API checks), threading is useful:\n# import threading\n# t1 = threading.Thread(target=run_api_check)\n# t1.start()"},
      {"level":"advanced","q":{"tr":"S40: Python belleği nasıl yönetir? Referans sayımı (reference counting) ve Çöp Toplayıcı (Garbage Collector) çalışma mantığı nedir?","en":"Q40: How does Python manage memory? What is reference counting and Garbage Collection?"},"a":{"tr":"Python'da temel bellek yönetimi referans sayımına dayanır. Bir nesneyi işaret eden her yeni değişken referans sayısını bir artırır; kapsam dışı kalma veya \"del\" ile referans silindiğinde sayaç bir azalır. Sayaç 0 olduğunda bellek anında serbest bırakılır. Ancak, iki nesnenin birbirini referans gösterdiği dairesel referans (circular reference) durumlarında referans sayısı asla 0'a düşmez. Python bu sızıntıları önlemek için arka planda periyodik olarak çalışan ve dairesel referansları tespit edip temizleyen bir Garbage Collector (gc modülü) barındırır.","en":"Python's primary memory management is reference counting. Each variable pointing to an object increments its reference count, and dropping the variable decrements it. When the count hits zero, the object is immediately deallocated. To solve circular references (where objects reference each other, preventing count from hitting zero), Python runs a generational garbage collector in the background."},"code":"import sys\n\na = []\nprint(sys.getrefcount(a))  # 2 (a reference + reference passed to getrefcount)\nb = a\nprint(sys.getrefcount(a))  # 3 (shared reference)"},
      {"level":"advanced","q":{"tr":"S41: @dataclass nedir? Standart sınıflardan farkı nedir ve test verisi modellerken neden tercih edilir?","en":"Q41: What is a @dataclass? How does it differ from standard classes and why use it for test data modeling?"},"a":{"tr":"`@dataclass` (Python 3.7+), sadece veri depolamak için yazılan sınıflarda boilerplate (şablon) kodları azaltan bir dekoratördür. Sınıfa yazılan alanlara göre `__init__` (constructor), `__repr__` (okunabilir string çıktı) ve `__eq__` (nesneleri == ile karşılaştırma) metodlarını otomatik olarak üretir. `frozen=True` yapılarak değiştirilemez (immutable) veri modelleri oluşturulabilir. Java'daki `record` (Java 16+) veya Lombok kütüphanesinin doğrudan karşılığıdır.","en":"`@dataclass` is a decorator introduced in Python 3.7 that auto-generates constructor (`__init__`), representation (`__repr__`), and equality (`__eq__`) methods for data-holding classes. Setting `frozen=True` makes the fields immutable. It is the direct equivalent of Java `record` classes or Lombok annotations."},"code":"from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass UserPayload:\n    username: str\n    email: str\n    role: str = \"user\"  # Default value\n\nuser1 = UserPayload(\"bob\", \"bob@test.com\")\nuser2 = UserPayload(\"bob\", \"bob@test.com\")\nprint(user1)       # UserPayload(username='bob', email='bob@test.com', role='user')\nprint(user1 == user2)  # True (compares values, not memory addresses)"},
      {"level":"advanced","q":{"tr":"S42: Python'da __new__ ile __init__ arasındaki fark nedir? Singleton tasarım kalıbında hangisi kullanılır?","en":"Q42: What is the difference between __new__ and __init__ in Python? Which is used in Singleton pattern?"},"a":{"tr":"`__new__`, sınıfın yeni bir nesnesini fiilen oluşturan (bellekte yer ayıran) kurucu metoddur ve statik bir metoddur; geriye oluşturulan nesne örneğini döndürür. `__init__` ise oluşturulmuş nesneye başlangıç değerlerini (attributes) atayan başlatıcı (initializer) metoddur. Singleton tasarım kalıbında (örneğin sadece tek bir WebDriver instance'ı paylaşırken) nesnenin ikinci kez oluşturulmasını engelleyip mevcut olanı döndürmek için `__new__` metodu override edilir.","en":"`__new__` is the static method that actually instantiates (allocates memory for) the class object and returns the instance. `__init__` is the initializer that runs after instantiation to set attributes. In the Singleton pattern (e.g., sharing a single WebDriver driver), we override `__new__` to intercept instantiation and return the existing instance."},"code":"class WebDriverSingleton:\n    _instance = None\n\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            print(\"Allocating driver instance...\")\n        return cls._instance\n\ndriver1 = WebDriverSingleton()\ndriver2 = WebDriverSingleton()\nprint(driver1 is driver2)  # True (both point to the exact same instance)"},
      {"level":"advanced","q":{"tr":"S43: \"argparse\" kütüphanesi nedir? Test otomasyonunu CI/CD (Jenkins/GitHub Actions) ile entegre ederken nasıl yardımcı olur?","en":"Q43: What is the \"argparse\" library? How does it help when integrating test automation with CI/CD?"},"a":{"tr":"argparse, Python'da komut satırı argümanlarını (CLI parameters) parse etmek için kullanılan yerleşik bir kütüphanedir. Otomasyon scriptlerinize `--browser chrome --env staging --headless` gibi parametreler geçebilmenizi sağlar. CI/CD araçları (Jenkins, GitHub Actions) testlerinizi çalıştırırken bu parametreleri CLI üzerinden gönderir, böylece test kodunu değiştirmeden farklı ortamlar ve tarayıcılar hedeflenebilir. Java dünyasında bu parametreler Maven `-Dbrowser=chrome` parametreleriyle alınır.","en":"argparse is a built-in library for parsing CLI options. It lets your scripts accept flags like `--browser chrome --env staging`. CI/CD systems leverage CLI flags to execute tests across different settings dynamically, without modifying the code repository. Equivalent to Java Maven CLI parameters."},"code":"# run_tests.py\nimport argparse\n\nparser = argparse.ArgumentParser(description=\"Test Runner CLI\")\nparser.add_argument(\"--browser\", default=\"chrome\", help=\"Browser type\")\nparser.add_argument(\"--headless\", action=\"store_true\", help=\"Run without UI\")\nargs = parser.parse_args()\n\nprint(f\"Running tests on: {args.browser} (Headless: {args.headless})\")"},
      {"level":"advanced","q":{"tr":"S44: Python'da metaprogramlama nedir? Metaclass (metasınıf) kavramı ne amaçla kullanılır?","en":"Q44: What is metaprogramming in Python? What is the purpose of a metaclass?"},"a":{"tr":"Metaprogramlama, kodun çalışma zamanında kendi kendisini inceleyebilmesi, değiştirebilmesi veya üretebilmesi yeteneğidir (kod yazan kod). Metaclass, sınıfların nasıl oluşturulacağını tanımlayan \"sınıfın sınıfıdır\" (Python'da her sınıf `type` metaclass'ından türetilir). Otomasyon kütüphanelerinde (örn: ORM modelleri veya custom test runner API'leri), sınıflar oluşturulurken (derleme/yükleme anında) tüm metod adlarını doğrulamak, otomatik loglama eklemek veya locator yapılarını validate etmek amacıyla yazılır.","en":"Metaprogramming allows code to manipulate, inspect, or generate code at runtime. A metaclass is a blueprint for creating class objects (\"class of a class\"). In testing frameworks, metaclasses enforce rules (e.g. validating method naming rules, auto-injecting logs, checking database schemas) during class creation."},"code":"class ForceTestPrefixMeta(type):\n    def __new__(cls, name, bases, attrs):\n        # Validate that all methods in a test class start with \"test_\"\n        for attr_name in attrs:\n            if callable(attrs[attr_name]) and not attr_name.startswith(\"test_\") and not attr_name.startswith(\"__\"):\n                raise TypeError(f\"Method '{attr_name}' in class '{name}' must start with 'test_'\")\n        return super().__new__(cls, name, bases, attrs)\n\n# Usage: class MyTests(metaclass=ForceTestPrefixMeta): ..."},
      {"level":"advanced","q":{"tr":"S45: Unit test mocklama nedir? pytest'teki monkeypatch ile unittest.mock arasındaki farklar nelerdir?","en":"Q45: What is unit test mocking? What are the differences between monkeypatch and unittest.mock in pytest?"},"a":{"tr":"Mocklama, test sırasında dış bağımlılıkları (API servisleri, veritabanları, zamanlayıcılar) sahte nesnelerle değiştirerek testi izole etmektir. `monkeypatch`, pytest ile gelen yerleşik bir fixture'dur; nitelikleri, sözlükleri ve ortam değişkenlerini güvenli bir şekilde (test sonunda otomatik temizlenecek şekilde) çalışma zamanında değiştirir. `unittest.mock` ise daha kapsamlı mocklama, çağrı sayılarını doğrulama (assert_called_once) ve karmaşık davranışlar (side_effect) tanımlamak için kullanılan standart Python kütüphanesidir.","en":"Mocking replaces external dependencies (APIs, databases) with controlled objects to isolate code under test. `monkeypatch` is a built-in pytest fixture that patches attributes/env vars and automatically restores them after each test. `unittest.mock` is standard Python library providing rich Mock classes to assert calls and simulate exceptions."},"code":"import requests\n\ndef test_api_mock(monkeypatch):\n    class MockResponse:\n        def json(self): return {\"status\": \"mocked\"}\n    \n    # Mock requests.get globally for this test\n    monkeypatch.setattr(requests, \"get\", lambda url: MockResponse())\n    \n    resp = requests.get(\"https://realapi.com\")\n    assert resp.json()[\"status\"] == \"mocked\""},
      {"level":"advanced","q":{"tr":"S46: Veritabanı testlerinde transaction (işlem) yönetimi nasıl yapılır? Her testten sonra veritabanı nasıl temizlenir?","en":"Q46: How do you handle database transaction management in testing? How is DB cleaned up after each test?"},"a":{"tr":"Veritabanı testlerinin hızı ve izolasyonu için her testin kendi transaction'ı içinde çalışması sağlanır. pytest fixture setup kısmında transaction başlatılır (BEGIN), test bu kapsamda çalışır; test bittikten sonra ise teardown kısmında `ROLLBACK` komutu çalıştırılarak veritabanına yazılan tüm geçici veriler geri alınır ve temizlenir. Bu sayede veritabanına fiziksel yazma/silme maliyetleri önlenir ve testler birbirini etkilemez.","en":"To speed up database testing and ensure isolation, execute each test inside a dedicated transaction. The pytest fixture starts the transaction (BEGIN) in setup, passes the connection to the test, and executes a `ROLLBACK` in the teardown phase. This discards modifications without performing expensive deletes."},"code":"@pytest.fixture\ndef db_transaction():\n    conn = sqlite3.connect(\"test.db\")\n    cursor = conn.cursor()\n    cursor.execute(\"BEGIN TRANSACTION;\")\n    yield cursor\n    # Teardown\n    conn.rollback()  # Undo all modifications made in test\n    conn.close()"},
      {"level":"advanced","q":{"tr":"S47: Asenkron (async/await) programlama nedir? Playwright Python kütüphanesinde neden iki farklı API (Sync ve Async) bulunur?","en":"Q47: What is asynchronous (async/await) programming? Why does Playwright Python provide both Sync and Async APIs?"},"a":{"tr":"Asenkron programlama, tek bir thread üzerinde I/O bekleme sürelerinde (ağ çağrıları, dosya okuma) CPU'yu bloke etmeden başka görevleri çalıştırmayı sağlayan bir eşzamanlılık modelidir. Playwright Python, test yazarlarının tercihlerine göre iki sürüm sunar: (1) Sync API: Geleneksel Selenium/Cypress tarzı senkron akışlar yazmak için (arka planda asyncio döngüsünü gizler). (2) Async API: Asenkron ağ geçitleri veya web scraping gibi yüksek performanslı ve eşzamanlı koşan async test senaryolarını desteklemek için.","en":"Asynchronous programming is a concurrency model executing non-blocking I/O tasks on a single thread. Playwright Python exposes two APIs: (1) Sync API: hides asyncio loop under the hood, enabling standard blocking test flows. (2) Async API: targets high-performance execution patterns where async assertions run concurrently."},"code":"# Sync Playwright API\nfrom playwright.sync_api import sync_playwright\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto(\"https://test.com\")\n    browser.close()"},
      {"level":"advanced","q":{"tr":"S48: Test otomasyon süresini optimize etmek ve bellek sızıntılarını (memory leak) tespit etmek için Python'da hangi araçlar kullanılır?","en":"Q48: What tools are used in Python to profile test execution times and detect memory leaks?"},"a":{"tr":"Test otomasyon sürelerini analiz etmek için pytest'in `--durations=N` parametresi en hızlı araçtır (en yavaş koşan N testi raporlar). Kod seviyesinde darboğaz tespiti için `cProfile` modülü kullanılır. Bellek sızıntılarını ve RAM tüketimini izlemek için `tracemalloc` standart kütüphanesi veya `memory_profiler` eklentisi tercih edilir. Bunlar, kapatılmayan driver veya dosya referanslarının sızıntı yaptığını doğrulamada kritik öneme sahiptir.","en":"To profile test duration, run pytest with the `--durations=N` flag. For code profiling, use the built-in `cProfile` module. To analyze memory consumption and detect object memory leaks, leverage the `tracemalloc` standard library or `memory_profiler`. Extremely useful to spot unclosed webdrivers."},"code":"# CLI profiling of top 5 slowest tests\n# pytest --durations=5\n\n# Simple memory tracking in code\nimport tracemalloc\ntracemalloc.start()\n# run driver setup/teardown\nsnapshot = tracemalloc.take_snapshot()"},
      {"level":"advanced","q":{"tr":"S49: Python'da çoklu kalıtımda (multiple inheritance) Method Resolution Order (MRO) nedir ve super() çağrısını nasıl etkiler?","en":"Q49: What is Method Resolution Order (MRO) in Python multiple inheritance? How does it affect super() calls?"},"a":{"tr":"MRO (Metod Çözümleme Sırası), bir sınıfın birden fazla sınıftan kalıtım alması durumunda, Python'un çağrılan metodun hangi sınıfa ait olduğunu çözmek için kullandığı hiyerarşik sıralamadır (C3 Linearization algoritması kullanılır). `super()` çağrıları bu MRO sırasına göre zincirleme olarak üst sınıflara iletilir. Sınıfın `.mro()` veya `.__mro__` niteliği okunarak sıra görüntülenebilir. Java'da çoklu kalıtım yasak olduğu için MRO konsepti Java geliştiricileri için yeni bir kavramdır.","en":"MRO is the hierarchical path Python follows to resolve method lookups in multiple inheritance setups (calculated using the C3 Linearization algorithm). `super()` calls execute class lookups sequentially based on this order. Accessible via Class.mro(). Concept does not exist in Java due to single inheritance rules."},"code":"class A:\n    def test(self): print(\"A\")\n\nclass B(A):\n    def test(self):\n        print(\"B\")\n        super().test()\n\nclass C(A):\n    def test(self):\n        print(\"C\")\n        super().test()\n\nclass D(B, C):\n    def test(self):\n        print(\"D\")\n        super().test()\n\nprint(D.__mro__)  # (D, B, C, A, object)\nD().test()        # Prints D -> B -> C -> A"},
      {"level":"advanced","q":{"tr":"S50: Test projelerinde Singleton tasarım kalıbı kullanarak tekil WebDriver veya APIClient örneği nasıl paylaşılır? Thread-safe Singleton nasıl yazılır?","en":"Q50: How do you share a single WebDriver/APIClient instance using Singleton pattern? How is thread-safe Singleton implemented?"},"a":{"tr":"Singleton, projenin tamamında bir sınıftan yalnızca bir nesne örneği oluşturulmasını garanti eder. Otomasyonda tüm testler boyunca tek bir WebDriver instance'ını paylaşmak için kullanılır. Paralel test çalıştırma senaryolarında (pytest-xdist vb.) yarış durumunu (race condition) engellemek ve thread-safe bir yapı kurmak amacıyla `threading.Lock()` mekanizması kullanılarak nesne kilit altına alınır.","en":"The Singleton pattern restricts instantiation of a class to a single object instance, commonly used in automation to share a driver session. In multi-threaded execution (pytest-xdist), we implement thread-safe instantiation using a `threading.Lock()` to prevent race conditions during instance allocation."},"code":"import threading\n\nclass ThreadSafeDriver:\n    _instance = None\n    _lock = threading.Lock()\n\n    def __new__(cls):\n        with cls._lock:  # Thread-safe lock acquisition\n            if cls._instance is None:\n                # Initialize driver here\n                cls._instance = super().__new__(cls)\n        return cls._instance"},
        ],
      },

    ]
  },
  // ── 7. PRACTICE & REFERENCE ─────────────────────────────────────────────────
  {
    title: '📝 Practice Exercises & Quick Reference',
    blocks: [
      { type: 'heading', text: 'Practice Exercises' },
      {
        type: 'exercise',
        difficulty: '🟢 Beginner',
        title: 'Exercise 1: Parse Test Results',
        description: 'Write a function parse_results(results) that takes a list of dicts (each with a "status" key: "PASS", "FAIL", or "SKIP") and returns a dict with counts: {"PASS": N, "FAIL": N, "SKIP": N, "total": N}.',
        hint: 'Initialize counts dict before the loop. Use .get(status, "UNKNOWN") for safety.',
        solution: `def parse_results(results: list) -> dict:
    counts = {"PASS": 0, "FAIL": 0, "SKIP": 0}

    for result in results:
        status = result.get("status", "UNKNOWN")
        if status in counts:
            counts[status] += 1

    counts["total"] = len(results)
    return counts

# Test it:
data = [
    {"test": "login",    "status": "PASS"},
    {"test": "checkout", "status": "FAIL"},
    {"test": "signup",   "status": "PASS"},
    {"test": "profile",  "status": "SKIP"},
]
print(parse_results(data))
# {'PASS': 2, 'FAIL': 1, 'SKIP': 1, 'total': 4}`,
        explanation: 'Initialize counts before the loop. .get() with default avoids KeyError. Add "total" at the end so it reflects all items including unknowns.',
      },
      {
        type: 'exercise',
        difficulty: '🟡 Intermediate',
        title: 'Exercise 2: APIClient Class',
        description: 'Create class APIClient with base_url, and get(path) / post(path, data) methods returning parsed JSON. Handle ConnectionError (return None), Timeout (return None), HTTPError (raise). Use requests.Session for connection reuse.',
        hint: 'Use requests.Session() in __init__. response.raise_for_status() auto-raises on 4xx/5xx.',
        solution: `import requests

class APIClient:
    def __init__(self, base_url: str, timeout: int = 10):
        self.base_url = base_url.rstrip("/")
        self.timeout  = timeout
        self.session  = requests.Session()

    def get(self, path: str) -> dict | None:
        try:
            r = self.session.get(
                f"{self.base_url}/{path.lstrip('/')}",
                timeout=self.timeout
            )
            r.raise_for_status()
            return r.json()
        except requests.ConnectionError:
            print(f"Cannot connect to {self.base_url}")
            return None
        except requests.Timeout:
            print(f"Request timed out after {self.timeout}s")
            return None
        except requests.HTTPError as e:
            raise RuntimeError(f"HTTP {e.response.status_code}: {path}")

    def post(self, path: str, data: dict) -> dict | None:
        try:
            r = self.session.post(
                f"{self.base_url}/{path.lstrip('/')}",
                json=data, timeout=self.timeout
            )
            r.raise_for_status()
            return r.json()
        except requests.ConnectionError:
            return None

# Usage:
client = APIClient("https://jsonplaceholder.typicode.com")
user = client.get("/users/1")
print(user["name"])   # Leanne Graham`,
        explanation: 'Session reuses TCP connections reducing overhead. Separating network errors (return None) from HTTP errors (raise) gives callers different options.',
      },
      {
        type: 'exercise',
        difficulty: '🔴 Advanced',
        title: 'Exercise 3: pytest conftest with Session DB + CSV Parametrize',
        description: 'Write conftest.py with session-scoped SQLite fixture (creates users table). Write test_users.py that loads test data from CSV via parametrize and validates each user\'s email in the DB.',
        hint: 'conftest.py scope="session". Use load_csv() inside @pytest.mark.parametrize([...]).',
        solution: `# conftest.py
import pytest, sqlite3, csv

def load_user_csv():
    with open("test_data/users.csv") as f:
        return [(r["email"], r["role"]) for r in csv.DictReader(f)]

@pytest.fixture(scope="session")
def db():
    conn = sqlite3.connect(":memory:")
    conn.execute("""CREATE TABLE users (
        id    INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT    NOT NULL UNIQUE,
        role  TEXT    DEFAULT 'user'
    )""")
    conn.commit()
    yield conn
    conn.close()

# test_users.py
import re

EMAIL_RE = re.compile(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')

@pytest.mark.parametrize("email,role", [
    ("alice@test.com", "admin"),
    ("bob@test.com",   "user"),
])
def test_user_validation(db, email, role):
    assert EMAIL_RE.match(email), f"Invalid email: {email}"

    db.execute("INSERT INTO users (email, role) VALUES (?,?)", (email, role))
    db.commit()

    row = db.execute("SELECT role FROM users WHERE email=?", (email,)).fetchone()
    assert row is not None
    assert row[0] == role

    db.execute("DELETE FROM users WHERE email=?", (email,))
    db.commit()`,
        explanation: 'Session scope: DB persists across all tests (efficient). Each test cleans up its own data to avoid state leaking between tests. parametrize drives multiple scenarios from one function.',
      },
      { type: 'heading', text: 'Quick Reference Card' },
      {
        type: 'table',
        headers: ['Concept', 'Syntax', 'Example'],
        rows: [
          ['f-string', 'f"{var}"', 'f"Test {name}: {status}"'],
          ['List comprehension', '[expr for x in lst if cond]', '[r["name"] for r in res if r["status"]=="FAIL"]'],
          ['Dict safe get', 'dict.get(key, default)', 'row.get("status", "UNKNOWN")'],
          ['Unpacking', 'a, b = iterable', 'width, height = (1920, 1080)'],
          ['Type hint', 'param: type', 'def fn(name: str) -> bool:'],
          ['Optional', 'Optional[T]', 'def fn(x: Optional[str] = None)'],
          ['Decorator', '@decorator', '@retry(max_attempts=3)'],
          ['Context manager', 'with expr as var:', 'with open("f.txt") as f:'],
          ['Generator', 'yield value', 'def gen(): yield item'],
          ['Fixture (pytest)', '@pytest.fixture(scope=...)', '@pytest.fixture(scope="session")'],
          ['Parametrize', '@pytest.mark.parametrize()', '@pytest.mark.parametrize("x,y", [(1,2)])'],
          ['Assert with msg', 'assert expr, "msg"', 'assert status == "PASS", f"Got {status}"'],
          ['Regex match', 're.match(pattern, s)', 're.match(r"^\\d+$", "123")'],
          ['JSON parse', 'json.loads(str)', 'data = json.loads(response.text)'],
          ['CSV read', 'csv.DictReader(f)', 'for row in csv.DictReader(f):'],
        ]
      },
      { type: 'tip', content: 'Run "python -m pytest -v --tb=short" for verbose output with compact tracebacks. Add "--headed" to Playwright to see the browser while debugging.' },
      {
        type: 'quiz',
        question: { tr: '`with open("f.txt") as f:` gibi bir context manager kullanmanın temel avantajı nedir?', en: 'What is the main benefit of using a context manager like `with open("f.txt") as f:`?' },
        options: [
          { id: 'a', text: { tr: 'Dosyayı daha hızlı okur', en: 'It reads the file faster' } },
          { id: 'b', text: { tr: 'Blok bittiğinde (hata olsa da olmasa da) kaynağı otomatik kapatır, try/finally yazmaya gerek kalmaz', en: 'It automatically closes the resource when the block ends (even on error), so you never write try/finally' } },
          { id: 'c', text: { tr: 'Dosyayı salt-okunur yapar', en: 'It makes the file read-only' } },
          { id: 'd', text: { tr: 'Sadece dosyalarla kullanılabilir', en: 'It can only be used with files' } },
        ],
        correct: 'b',
        explanation: { tr: '`with` ifadesi, Java\'daki try-with-resources ile birebir aynı şeyi yapar: blok normal bitse de bir exception fırlatsa da kaynağı (dosya, DB bağlantısı, vb.) garanti olarak kapatır. Bu, manuel `try/finally: f.close()` yazmaktan kurtarır ve bir kaynağı açık unutma hatasını dilin kendisi seviyesinde ortadan kaldırır.', en: "The `with` statement does exactly what Java's try-with-resources does: it guarantees the resource (file, DB connection, etc.) is closed whether the block finishes normally or throws an exception. This eliminates manually writing `try/finally: f.close()` and removes the class of bug where a resource is accidentally left open." },
        retryQuestion: {
          question: { tr: '`with open("data.txt") as f:` bloğu içinde, dosyayı okumaya çalışırken bir exception fırlatılırsa dosyaya ne olur?', en: 'Inside a `with open("data.txt") as f:` block, if an exception is raised while reading the file, what happens to the file?' },
          options: [
            { id: 'a', text: { tr: 'Açık kalır, çünkü exception bloğu kesintiye uğrattı', en: 'It stays open, because the exception interrupted the block' } },
            { id: 'b', text: { tr: 'Exception fırlatılsa bile dosya garanti olarak kapatılır, sonra exception normal şekilde yukarı yayılır', en: 'The file is guaranteed to be closed even though the exception was raised, then the exception propagates normally' } },
            { id: 'c', text: { tr: 'Program çökmeden önce dosyayı siler', en: 'It deletes the file before the program crashes' } },
            { id: 'd', text: { tr: 'with bloğu exception\'ları yutar, hiçbir hata görünmez', en: 'The with block swallows exceptions, no error is ever seen' } },
          ],
          correct: 'b',
          explanation: { tr: '`with` ifadesinin garantisi tam olarak budur: blok İÇİNDE bir exception fırlatılsa bile, dosyanın `__exit__` metodu (kapatma işlemini yapan) MUTLAKA çalışır, sonra exception normal akışına devam ederek yukarı yayılır. Bu, Java\'daki try-with-resources\'ın bir exception fırlatıldığında da kaynağı kapatmasıyla birebir aynıdır — exception\'ı yutmaz, sadece kaynağın sızmadığını garanti eder.', en: "This is exactly the `with` statement's guarantee: even if an exception is raised INSIDE the block, the file's `__exit__` method (which performs the close) ALWAYS runs, and then the exception continues propagating normally. This is identical to Java's try-with-resources closing the resource even when an exception is thrown — it doesn't swallow the exception, it just guarantees the resource doesn't leak." },
        },
      },
    ],
  },

  // ── 8. JAVA → PYTHON ────────────────────────────────────────────────────────
  {
    title: '☕ Java → Python: Bildiğini Kullan',
    blocks: [
      { type: 'text', content: { tr: 'Core Java biliyorsan Python öğrenmek çok daha hızlı! Konseptler aynı — sözdizimi ve bazı kurallar farklı. Bu bölüm her Python kavramını tanıdık Java perspektifinden açıklar: neden gerekli, Java\'da nasıldı, Python\'da nasıl.', en: 'Knowing Core Java makes learning Python much faster! The concepts are the same — only the syntax and some rules differ. This section explains every Python concept from a familiar Java perspective: why it\'s needed, how it worked in Java, and how it works in Python.' } },
      // 1
      { type: 'heading', text: { tr: '1. Değişkenler ve Tipler', en: '1. Variables and Types' } },
      // 2
      {
        type: 'java-compare',
        topic: 'Variables & Types',
        why: 'Java\'da her değişkenin tipi derleme zamanında sabitlenir. Python\'da tipler dinamik — aynı değişken farklı tipler tutabilir. Testleri daha hızlı yazarsın ama dikkatli olman gerekir.',
        why_en: 'In Java every variable\'s type is fixed at compile time. In Python types are dynamic — the same variable can hold different types. Tests are faster to write but require care.',
        java: `// Java: explicit type declaration
int count = 5;
String name = "Alice";
boolean active = true;
double score = 98.5;
// count = "hello"; // ❌ COMPILE ERROR`,
        python: `# Python: type inferred, can change
count = 5
name = "Alice"
active = True      # capital T!
score = 98.5
count = "hello"    # ✅ valid (but bad practice!)

# Optional type hints (not enforced at runtime):
count: int = 5
name: str = "Alice"`,
        note: 'Python type hints (count: int) Java gibi görünür ama çalışma zamanında zorlanmaz. Statik kontrol için mypy kullan.',
        note_en: 'Python type hints (count: int) look like Java but are NOT enforced at runtime. Use mypy for static checking.',
      },
      // 3
      { type: 'heading', text: { tr: '2. None — null\'ın Karşılığı', en: '2. None — the Equivalent of null' } },
      // 4
      {
        type: 'java-compare',
        topic: 'null → None',
        why: 'Java\'da null NullPointerException\'a yol açar. Python\'da aynı risk var ama None olarak adlandırılır. "is None" kullanımı Java\'nın Objects.equals() kullanımı gibi en iyi pratiktir.',
        why_en: 'Java null causes NullPointerException. Python has the same risk but calls it None. "is None" is best practice, similar to Java\'s Objects.equals() for null checks.',
        java: `// Java null
String value = null;
if (value == null) {
    System.out.println("No value");
}
// value.length() → NullPointerException!

// Java 8+ Optional:
Optional.ofNullable(value).orElse("default");`,
        python: `# Python None (equivalent of null)
value = None
if value is None:    # NOT: value == None
    print("No value")
# value.upper() → AttributeError (same risk!)

# Python idiom (equivalent of Optional.orElse):
result = value if value is not None else "default"
result = value or "default"  # shorter`,
        note: '"is None" kullan, "== None" değil — aynı nesne kontrolü yapar, __eq__ değil. value or "default" falsy check yapar (0, "", [] da default döner), dikkatli kullan.',
        note_en: 'Use "is None" not "== None" — checks object identity, not __eq__. "value or \'default\'" does a falsy check (0, "", [] also trigger default), use carefully.',
      },
      // 5
      { type: 'heading', text: { tr: '3. List — ArrayList\'in Karşılığı', en: '3. List — the Equivalent of ArrayList' } },
      // 6
      {
        type: 'java-compare',
        topic: 'ArrayList → list',
        why: 'Java ArrayList ve Python list aynı amaca hizmet eder: dinamik boyutlu sıralı koleksiyon. Python sözdizimi çok daha kısadır — new yoktur, import yoktur, generic tip yoktur.',
        why_en: 'Java ArrayList and Python list serve the same purpose: a dynamically-sized ordered collection. Python syntax is much shorter — no new, no import, no generic type.',
        java: `// Java ArrayList<String>
import java.util.ArrayList;

ArrayList<String> tests = new ArrayList<>();
tests.add("login");
tests.add("checkout");
tests.remove("login");
System.out.println(tests.get(0)); // "checkout"
System.out.println(tests.size()); // 1
tests.contains("checkout");       // true

for (String t : tests) {
    System.out.println(t);
}`,
        python: `# Python list (no import, no generic type!)
tests = []
tests.append("login")
tests.append("checkout")
tests.remove("login")
print(tests[0])      # "checkout"
print(len(tests))    # 1 — len(), not .size()
"checkout" in tests  # True

for t in tests:
    print(t)

# Index + value (Java's indexed for equivalent):
for i, t in enumerate(tests):
    print(f"{i}: {t}")`,
        note: 'Python list mixed type destekler: [1, "hello", True]. append() = add(), remove() = remove(), len() = size(), in = contains(). "new ArrayList<>()" yok — sadece [].',
        note_en: 'Python list supports mixed types: [1, "hello", True]. append() = add(), remove() = remove(), len() = size(), in = contains(). No "new ArrayList<>()" — just [].',
      },
      // 7
      { type: 'heading', text: { tr: '4. Dict — HashMap\'in Karşılığı', en: '4. Dict — the Equivalent of HashMap' } },
      // 8
      {
        type: 'java-compare',
        topic: 'HashMap → dict',
        why: 'Java HashMap ve Python dict aynı konsept: key-value eşlemeleri. Python sözdizimi çok daha temizdir — put/get yerine [] veya {} kullanılır, import gerekmez.',
        why_en: 'Java HashMap and Python dict are the same concept: key-value mappings. Python syntax is much cleaner — use [] or {} instead of put/get, no import needed.',
        java: `// Java HashMap<String, Object>
import java.util.HashMap;
import java.util.Map;

Map<String, Object> result = new HashMap<>();
result.put("status", "PASS");
result.put("duration", 1200);
result.get("status");             // "PASS"
result.getOrDefault("err", "");   // safe access
result.containsKey("status");     // true

for (Map.Entry<String, Object> e : result.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}`,
        python: `# Python dict (no import needed!)
result = {}
result["status"] = "PASS"
result["duration"] = 1200
result["status"]               # "PASS"
result.get("err", "")          # equivalent of getOrDefault
"status" in result             # equivalent of containsKey

# Literal syntax (most common):
result = {"status": "PASS", "duration": 1200}

for key, value in result.items():  # equivalent of entrySet
    print(f"{key}: {value}")`,
        note: 'Python dict Python 3.7\'den itibaren ekleme sırasını korur. Java HashMap sıra garantisi vermez. put() = result["k"] = v, get() = result.get("k"), entrySet() = .items().',
        note_en: 'Python dict preserves insertion order since Python 3.7. Java HashMap gives no order guarantee. put() = result["k"] = v, get() = result.get("k"), entrySet() = .items().',
      },
      // 9
      { type: 'heading', text: { tr: '5. Set — HashSet\'in Karşılığı', en: '5. Set — the Equivalent of HashSet' } },
      // 10
      {
        type: 'java-compare',
        topic: 'HashSet → set',
        why: 'Tekrar eden öğeleri elemek ve O(1) üyelik kontrolü için — Java\'da HashSet, Python\'da set. Hem sözdizimi hem performans karakteristiği aynıdır.',
        why_en: 'For eliminating duplicates and O(1) membership testing — Java has HashSet, Python has set. Same syntax pattern and same performance characteristics.',
        java: `// Java HashSet<String>
import java.util.HashSet;
Set<String> seen = new HashSet<>();
seen.add("login");
seen.add("login");      // no duplicate
seen.size();            // 1
seen.contains("login"); // true, O(1)

// Union: seen.addAll(other)
// Intersection: seen.retainAll(other)
// Difference: seen.removeAll(other)`,
        python: `# Python set (no import!)
seen = set()
seen.add("login")
seen.add("login")  # duplicate ignored
len(seen)          # 1
"login" in seen    # True, O(1)

# Literal syntax:
seen = {"login", "checkout"}

# Operators:
seen | other       # Union (addAll)
seen & other       # Intersection (retainAll)
seen - other       # Difference (removeAll)
seen ^ other       # Symmetric difference`,
        note: 'O(1) lookup için list yerine set kullan (QA\'da: test tag\'leri, gezilen URL\'ler, görülen hata kodları). Python set ve Java HashSet aynı Big-O garantileri.',
        note_en: 'Use set instead of list for O(1) lookup (QA: test tags, visited URLs, seen error codes). Python set and Java HashSet have the same Big-O guarantees.',
      },
      // 11
      { type: 'heading', text: { tr: '6. Tuple — Java\'da Doğrudan Karşılığı Yok', en: '6. Tuple — No Direct Equivalent in Java' } },
      // 12
      {
        type: 'java-compare',
        topic: 'tuple (Java\'da yok!)',
        why: 'Python tuple immutable (değiştirilemez) sıralı koleksiyondur. Java\'da buna en yakın List.of() veya record\'dur ama tuple daha yaygın ve daha çok idiomatik: birden fazla değer döndürmek için kullanılır.',
        why_en: 'Python tuple is an immutable ordered collection. The closest Java equivalent is List.of() or a record, but tuple is more idiomatic — used for returning multiple values without a wrapper class.',
        java: `// Java: no built-in tuple
// Closest: List.of() (Java 9+):
List<String> pair = List.of("user", "admin");
// pair.add("x"); // ❌ UnsupportedOperationException

// Java 16+ record:
record Point(int x, int y) {}
Point p = new Point(3, 5);
p.x();  // 3

// Return multiple values: must wrap in class/record
record Result(String data, int code) {}
return new Result("OK", 200);`,
        python: `# Python tuple: immutable ordered collection
pair = ("user", "admin")
# pair[0] = "x"  # ❌ TypeError: immutable!

# Multiple return values (killer feature!):
def check_response(url: str):
    resp = requests.get(url)
    return resp.status_code, resp.text  # tuple!

code, body = check_response("/api/health")  # unpacking

# Named tuple (record equivalent):
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 5)
print(p.x)  # 3`,
        note: 'Python\'ın en güçlü özelliklerinden biri: birden fazla değer döndürmek için tuple kullan. Java\'da Result/Pair sarmalayıcı gerekir; Python\'da sadece "return a, b".',
        note_en: 'One of Python\'s best features: use a tuple to return multiple values. In Java you need a Result/Pair wrapper class; in Python just "return a, b".',
      },
      // 13
      { type: 'heading', text: { tr: '7. String Formatting — f-string vs String.format()', en: '7. String Formatting — f-string vs String.format()' } },
      // 14
      {
        type: 'java-compare',
        topic: 'String formatting',
        why: 'Test logları ve raporlarında sık kullanılır. Python f-string, Java String.format()\'un çok daha okunabilir versiyonudur. Süslü parantez içine doğrudan değişken veya ifade yazarsın.',
        why_en: 'Frequently used in test logs and reports. Python f-string is the far more readable version of Java\'s String.format(). Write variables or expressions directly inside curly braces.',
        java: `// Java String.format()
String name = "Alice";
int count = 5;

String msg = String.format(
    "User %s ran %d tests", name, count);
// "User Alice ran 5 tests"

// Java 15+ text block:
String report = """
    User: %s
    Tests: %d
    """.formatted(name, count);`,
        python: `# Python f-string (Python 3.6+) — much cleaner!
name = "Alice"
count = 5

msg = f"User {name} ran {count} tests"
# "User Alice ran 5 tests"

# Any kind of expression works inside {}:
status = f"Pass: {count-1}, Fail: {1}"
result = f"{'PASS' if count > 0 else 'FAIL'}"
obj_val = f"Status: {resp.status_code}"

# Multiline:
report = f"""
User: {name}
Tests: {count}
"""`,
        note: 'f-string süslü parantezleri içine method çağrısı, hesaplama, koşul da yazabilirsin. %s veya String.format kullanma — f-string her zaman daha okunabilir.',
        note_en: 'Inside f-string braces you can write method calls, calculations, or ternary expressions. Avoid %s or String.format — f-string is always more readable.',
      },
      // 15
      { type: 'heading', text: { tr: '8. Döngüler — for-each → for-in', en: '8. Loops — for-each → for-in' } },
      // 16
      {
        type: 'java-compare',
        topic: 'for loops',
        why: 'Python for-in, Java\'nın enhanced for-each döngüsüne çok benzer. Tek önemli fark: Python\'da index VE değer için enumerate() kullanılır; Java\'da iki ayrı döngü kurman gerekir.',
        why_en: 'Python for-in is very similar to Java\'s enhanced for-each loop. The key difference: use enumerate() to get both index AND value; Java needs two separate loop constructs.',
        java: `// Java enhanced for
for (String test : testList) {
    System.out.println(test);
}

// Indexed loop:
for (int i = 0; i < testList.size(); i++) {
    System.out.println(i + ": " + testList.get(i));
}

// Range-based:
for (int i = 0; i < 5; i++) {
    System.out.println(i);  // 0,1,2,3,4
}`,
        python: `# Python for-in (Java enhanced for equivalent)
for test in test_list:
    print(test)

# Index + value (enumerate = Java's indexed for):
for i, test in enumerate(test_list):
    print(f"{i}: {test}")

# Range-based:
for i in range(5):       # 0,1,2,3,4
    print(i)

# range(start, end, step):
for i in range(0, 10, 2):   # 0,2,4,6,8
    print(i)`,
        note: 'Python\'da süslü parantez yok — GIRINTI blokları tanımlar! Eksik girinti = döngü gövdesi yok. Java\'dan geçişte en büyük sözdizimi şoku budur.',
        note_en: 'Python has no curly braces — INDENTATION defines blocks! Missing indent = no loop body. This is the biggest syntax shock when coming from Java.',
      },
      // 17
      { type: 'heading', text: { tr: '9. Fonksiyonlar — Method → def', en: '9. Functions — Method → def' } },
      // 18
      {
        type: 'java-compare',
        topic: 'methods → functions',
        why: 'Java\'da her metod bir class içinde olmak zorundadır. Python\'da fonksiyonlar serbest (standalone) olabilir — küçük yardımcı araçlar için class yazmaya gerek yoktur. Default parametreler Java method overloading\'in yerini alır.',
        why_en: 'In Java every method must be inside a class. Python functions can be standalone — no need to write a class for small utility helpers. Default parameters replace Java method overloading.',
        java: `// Java: methods must be inside a class
public class TestUtils {
    public static boolean isValidEmail(String email) {
        return email != null && email.contains("@");
    }
}
// Usage: TestUtils.isValidEmail("t@t.com")

// Overloading (for default params):
public static User create(String name) {
    return create(name, "tester");
}
public static User create(String name, String role) {
    return new User(name, role);
}`,
        python: `# Python: standalone functions (no class needed!)
def is_valid_email(email: str) -> bool:
    return email is not None and "@" in email

is_valid_email("t@t.com")  # call directly

# Default params (Java overloading equivalent):
def create_user(name: str, role: str = "tester", active: bool = True):
    return {"name": name, "role": role, "active": active}

create_user("Alice")              # role="tester"
create_user("Bob", role="admin")  # keyword arg`,
        note: 'Python keyword arguments güçlüdür: create_user("Bob", active=False, role="admin") — sıra önemli değil. @staticmethod ile class içi utility method da yazabilirsin.',
        note_en: 'Python keyword arguments are powerful: create_user("Bob", active=False, role="admin") — order doesn\'t matter. Use @staticmethod for utility methods inside a class.',
      },
      // 19
      { type: 'heading', text: { tr: '10. Exception Handling — try/catch → try/except', en: '10. Exception Handling — try/catch → try/except' } },
      // 20
      {
        type: 'java-compare',
        topic: 'Exception handling',
        why: 'Aynı konsept, farklı anahtar kelimeler: "catch" Python\'da "except" olur. Python\'da checked/unchecked exception ayrımı yoktur — tüm exception\'lar Java\'nın RuntimeException\'ı gibi davranır. throws bildirimi yoktur.',
        why_en: 'Same concept, different keywords: "catch" becomes "except" in Python. There are no checked/unchecked exceptions — all exceptions behave like Java\'s RuntimeException. No throws declaration needed.',
        java: `// Java try-catch-finally
try {
    Response r = httpClient.get(url);
    process(r);
} catch (IOException e) {
    System.err.println("IO Error: " + e.getMessage());
} catch (TimeoutException e) {
    throw e;  // re-throw
} finally {
    System.out.println("Always runs");
}
// Method signature: void fetch() throws IOException`,
        python: `# Python try-except-finally (same concept!)
try:
    r = requests.get(url)
    process(r)
except requests.exceptions.ConnectionError as e:
    print(f"Connection Error: {e}")
except requests.exceptions.Timeout as e:
    raise  # re-raise (no arg = same exception)
finally:
    print("Always runs")
# No "throws" declaration needed!`,
        note: '"raise" (argümansız) = Java "throw e" (re-throw). "except Exception as e" = Java "catch (Exception e)". Python\'da checked exceptions yok — "throws IOException" bildirimi gerekmez.',
        note_en: '"raise" (no argument) = Java "throw e" (re-throw). "except Exception as e" = Java "catch (Exception e)". No checked exceptions — no "throws IOException" declaration.',
      },
      // 21
      { type: 'heading', text: { tr: '11. Sınıflar ve OOP — class (Çok Benzer!)', en: '11. Classes and OOP — class (Very Similar!)' } },
      // 22
      {
        type: 'java-compare',
        topic: 'class & OOP',
        why: 'Python class yapısı Java\'ya çok benzer: constructor, instance fields, methods. İki kritik fark: (1) her method "self" parametresi alır (Java\'da "this" gizlidir), (2) access modifier\'lar kural — zorunluluk değil.',
        why_en: 'Python class structure is very similar to Java: constructor, instance fields, methods. Two critical differences: (1) every method takes an explicit "self" parameter (Java\'s "this" is implicit), (2) access modifiers are convention — not enforced.',
        java: `// Java class
public class TestResult {
    private String name;
    private String status;

    public TestResult(String name, String status) {
        this.name = name;
        this.status = status;
    }
    public String getName() { return name; }

    public boolean isPassed() {
        return "PASS".equals(status);
    }
    @Override public String toString() {
        return name + ": " + status;
    }
}`,
        python: `# Python class (very similar!)
class TestResult:
    def __init__(self, name: str, status: str):
        self.name = name      # self = Java's implicit 'this'
        self.status = status

    @property
    def is_passed(self) -> bool:   # getter (no () to call)
        return self.status == "PASS"

    def __str__(self) -> str:      # toString()
        return f"{self.name}: {self.status}"

result = TestResult("login_test", "PASS")
result.is_passed  # True — no parentheses, @property!
print(result)     # "login_test: PASS"`,
        note: '"self" Python\'da explicit (Java\'nın implicit "this"i). @property = getter (parantez olmadan çağrılır). __init__ = constructor. __str__ = toString(). @Override yok — sadece metodu yeniden tanımla.',
        note_en: '"self" is explicit in Python (Java\'s implicit "this"). @property = getter (called without parentheses). __init__ = constructor. __str__ = toString(). No @Override — just redefine the method.',
      },
      // 23
      { type: 'heading', text: { tr: '12. Erişim Belirleyicileri — Kural, Zorunluluk Değil!', en: '12. Access Modifiers — Convention, Not Enforcement!' } },
      // 24
      {
        type: 'java-compare',
        topic: 'access modifiers (convention only!)',
        why: 'Java\'da private/public/protected derleyici tarafından zorlanır. Python\'da bu kavramlar sadece kuraldır (convention) — _ ve __ prefix kullanılır ama dışarıdan hala erişilebilir! Bu Java\'dan geçişin en büyük şokudur.',
        why_en: 'In Java, private/public/protected are enforced by the compiler. In Python these are just conventions — _ and __ prefixes are used but access is never truly blocked! This is the biggest shock coming from Java.',
        java: `// Java: enforced by compiler
public class User {
    private String password;   // ENFORCED
    protected String email;    // ENFORCED
    public String name;        // ENFORCED
}
// user.password → ❌ compile error (HARD BLOCK)`,
        python: `# Python: convention only, NOT enforced!
class User:
    def __init__(self):
        self.name = "Alice"       # public (default)
        self._email = "x@x.com"  # _ = "please don\'t use"
        self.__password = "..."   # __ = name mangling

u = User()
u.name            # ✅ public
u._email          # ✅ works! (just a warning by convention)
u._User__password # ✅ still accessible via mangled name!
# Python cannot enforce private like Java`,
        note: '__ (double underscore) ismi karıştırır: self.__password _User__password olur. Erişimi zorlaştırır ama engellemez. Python felsefesi: "Hepimiz yetişkiniz, gizlemeye gerek yok."',
        note_en: '__ (double underscore) triggers name mangling: self.__password becomes _User__password. Makes access harder but NOT impossible. Python philosophy: "We\'re all adults here, no need to hide."',
      },
      // 25
      { type: 'heading', text: { tr: '13. Java Streams → List Comprehension', en: '13. Java Streams → List Comprehension' } },
      // 26
      {
        type: 'java-compare',
        topic: 'Streams → List Comprehensions',
        why: 'Java 8 Streams ve Python list comprehension aynı amaca hizmet eder: koleksiyonları filtrele ve dönüştür. Python versiyonu çok daha kısadır ve okunabilirdir. QA\'da sık kullanılır: başarısız testleri filtrele, isim listesi oluştur vs.',
        why_en: 'Java 8 Streams and Python list comprehensions serve the same purpose: filter and transform collections. Python version is far shorter and more readable. Used often in QA: filter failed tests, build name lists, etc.',
        java: `// Java Streams (Java 8+)
List<String> failed = tests.stream()
    .filter(t -> t.getStatus().equals("FAIL"))
    .map(t -> t.getName())
    .collect(Collectors.toList());

long failCount = tests.stream()
    .filter(t -> t.getStatus().equals("FAIL"))
    .count();

int total = tests.stream()
    .mapToInt(t -> t.getDuration()).sum();`,
        python: `# Python list comprehension (much more concise!)
failed = [t["name"] for t in tests
          if t["status"] == "FAIL"]
# [expression for item in list if condition]

# Count:
fail_count = sum(1 for t in tests
                 if t["status"] == "FAIL")

# Sum:
total = sum(t["duration"] for t in tests)

# Dict comprehension (not available in Streams!):
status_map = {t["name"]: t["status"] for t in tests}`,
        note: '[x for x in list if cond] = stream().filter().map().collect(). Bu idiom Python\'da her yerde kullanılır — mutlaka öğren. Generator expressions (parantez) lazy evaluation yapar, list comp (köşeli) hemen değerlendirir.',
        note_en: '[x for x in list if cond] = stream().filter().map().collect(). This idiom is everywhere in Python — you must learn it. Generator expressions (parentheses) are lazy; list comp (brackets) evaluates immediately.',
      },
      // 27
      { type: 'heading', text: { tr: '14. try-with-resources → with', en: '14. try-with-resources → with' } },
      // 28
      {
        type: 'java-compare',
        topic: 'try-with-resources → with',
        why: 'Dosya, DB bağlantısı, tarayıcı gibi kaynakları güvenli kapatmak için. Java\'da try-with-resources, Python\'da "with". Aynı güvence: hata olsa bile kaynak kapanır.',
        why_en: 'For safely closing resources like files, DB connections, and browsers. Java uses try-with-resources; Python uses "with". Same guarantee: the resource closes even if an exception occurs.',
        java: `// Java try-with-resources
try (FileReader fr = new FileReader("data.csv");
     BufferedReader br = new BufferedReader(fr)) {
    String line = br.readLine();
} // auto-closes fr and br

// DB connection:
try (Connection conn = ds.getConnection()) {
    conn.prepareStatement("SELECT 1").execute();
} // auto-closes conn`,
        python: `# Python 'with' (context manager)
with open("data.csv", "r") as f:
    line = f.readline()
# f automatically closed — even if exception!

# Multiple resources:
with open("in.csv") as fin, open("out.csv","w") as fout:
    fout.write(fin.read())

# Database:
with db.connect() as conn:
    conn.execute("SELECT 1")
# conn auto-committed and closed

# Playwright (uses a context manager!):
with sync_playwright() as p:
    browser = p.chromium.launch()`,
        note: '"with" AutoCloseable implement eden her nesneyle çalışır (__enter__ + __exit__). Dosya, bağlantı, kilit, Playwright browser — hepsi with ile kullanılır. "finally: f.close()" yazmak artık eski tarz.',
        note_en: '"with" works with any object implementing __enter__ + __exit__ (like AutoCloseable). Files, connections, locks, Playwright browser — all work with "with". Writing "finally: f.close()" is now old-fashioned.',
      },
      // 29
      { type: 'heading', text: { tr: '15. Kalıtım — extends/implements → Python', en: '15. Inheritance — extends/implements → Python' } },
      // 30
      {
        type: 'java-compare',
        topic: 'inheritance & abstract class',
        why: 'Python\'da extends ve implements arasında ayrım yoktur — ikisi de class parantezi içinde yapılır. Abstract class için ABC kullanılır, interface için normal class yeterlidir. Multiple inheritance doğal desteklenir.',
        why_en: 'Python has no separate extends and implements keywords — both are done inside class parentheses. Use ABC for abstract classes; a regular class is enough for interfaces. Multiple inheritance is natively supported.',
        java: `// Java: explicit extends & implements
interface Loggable { void log(String msg); }

abstract class BasePage {
    protected WebDriver driver;
    public BasePage(WebDriver d) { this.driver = d; }
    public abstract void open();  // must implement
}

class LoginPage extends BasePage implements Loggable {
    public LoginPage(WebDriver d) { super(d); }
    @Override public void open() { driver.get("/login"); }
    @Override public void log(String m) { System.out.println(m); }
}`,
        python: `# Python: all in one mechanism
from abc import ABC, abstractmethod

class Loggable:             # "interface" = plain class
    def log(self, msg: str):
        print(msg)

class BasePage(ABC):        # abstract class
    def __init__(self, driver):
        self.driver = driver

    @abstractmethod
    def open(self): ...     # must implement

class LoginPage(BasePage, Loggable):  # extends + implements!
    def open(self):
        self.driver.get("/login")
    # log() inherited from Loggable ✅`,
        note: 'Python multiple inheritance destekler: (BasePage, Loggable). @abstractmethod metodu override etmezsen instantiate edemezsin — Java abstract class ile aynı kural. @Override yok — sadece metodu yeniden tanımla.',
        note_en: 'Python supports multiple inheritance: (BasePage, Loggable). If you don\'t override an @abstractmethod you can\'t instantiate — same rule as Java abstract class. No @Override — just redefine the method.',
      },
      // 31
      { type: 'heading', text: { tr: 'Hızlı Karşılaştırma Tablosu', en: 'Quick Comparison Table' } },
      // 32
      {
        type: 'table',
        headers: [
          { tr: 'Kavram', en: 'Concept' }, 'Java', 'Python', { tr: 'Not', en: 'Note' },
        ],
        rows: [
          [{ tr: 'Değişken', en: 'Variable' }, 'int x = 5;', 'x = 5', { tr: 'Python: dynamic typing', en: 'Python: dynamic typing' }],
          ['Null', 'null', 'None', { tr: '"is None" kullan, "== None" değil', en: 'Use "is None", not "== None"' }],
          [{ tr: 'Dinamik dizi', en: 'Dynamic array' }, 'ArrayList<T>', 'list', { tr: 'Import yok, generic tip yok', en: 'No import, no generic type' }],
          [{ tr: 'Key-value map', en: 'Key-value map' }, 'HashMap<K,V>', 'dict', { tr: 'Import yok, literal: {k: v}', en: 'No import, literal: {k: v}' }],
          [{ tr: 'Benzersiz set', en: 'Unique set' }, 'HashSet<T>', 'set', { tr: 'Import yok, literal: {v1, v2}', en: 'No import, literal: {v1, v2}' }],
          [{ tr: 'Immutable liste', en: 'Immutable list' }, 'List.of() / record', 'tuple', { tr: 'Birden fazla değer dönüşü için', en: 'For returning multiple values' }],
          [{ tr: 'String format', en: 'String format' }, 'String.format()', 'f"...{var}..."', { tr: 'f-string çok daha temiz', en: 'f-string is much cleaner' }],
          [{ tr: 'For-each', en: 'For-each' }, 'for (T x : list)', 'for x in list:', { tr: 'Index için enumerate()', en: 'Use enumerate() for the index' }],
          [{ tr: 'Constructor', en: 'Constructor' }, 'ClassName(args)', '__init__(self, args)', { tr: 'self explicit this', en: 'self is explicit this' }],
          ['toString()', 'toString()', '__str__(self)', { tr: '@Override yok', en: 'No @Override' }],
          [{ tr: 'Getter', en: 'Getter' }, 'getX()', '@property', { tr: 'Parantez olmadan çağrılır', en: 'Called without parentheses' }],
          [{ tr: 'Private field', en: 'Private field' }, 'private int x;', 'self.__x', { tr: 'ZORUNLU DEĞİL! Sadece kural', en: 'NOT enforced! Just convention' }],
          [{ tr: 'Streams filter', en: 'Streams filter' }, '.stream().filter()', '[x for x in ... if ...]', 'List comprehension'],
          ['try-catch', 'try {} catch (E e)', 'try: ... except E as e:', '"catch" → "except"'],
          ['try-resources', 'try (Res r = ...)', 'with Res() as r:', { tr: '"with" auto-close', en: '"with" auto-closes' }],
          [{ tr: 'Abstract class', en: 'Abstract class' }, 'abstract class', 'class X(ABC)', 'from abc import ABC'],
          [{ tr: 'Interface', en: 'Interface' }, 'interface I {}', 'class I: (plain class)', { tr: 'Interface keyword yok', en: 'No interface keyword' }],
          [{ tr: 'Inheritance', en: 'Inheritance' }, 'extends Base', 'class X(Base):', { tr: 'Parantez içinde', en: 'In parentheses' }],
        ],
      },
      { type: 'glossary-section', terms: [
        { term: 'Assertion', definition: { tr: 'Test sonucunu doğrulayan ifade. pytest\'te assert keyword\'ü kullanılır.', en: 'A statement that verifies a test result. pytest uses the assert keyword.' } },
        { term: 'conftest.py', definition: { tr: 'pytest\'in fixture ve hook\'larının paylaşıldığı dosya. Bir dizindeki tüm test dosyaları bu dosyadaki fixture\'lara erişebilir.', en: 'The file where pytest fixtures and hooks are shared. All test files in a directory can access fixtures defined here.' } },
        { term: 'Context Manager', definition: { tr: 'with ifadesiyle kullanılan, kaynak açma/kapama işlemlerini yöneten nesne. try-finally ile elle yazılan temizliği tek blokta yapar; Java\'daki try-with-resources\'a karşılık gelir.', en: 'An object used with the with statement to manage resource open/close. Replaces hand-written try-finally cleanup with a single block; the Python counterpart of Java\'s try-with-resources.' } },
        { term: 'Decorator', definition: { tr: 'Bir fonksiyonu veya sınıfı saran ve davranışını değiştiren @ söz dizimi. @pytest.mark.parametrize, @pytest.fixture gibi.', en: 'A @ syntax that wraps a function or class to modify its behaviour. Examples: @pytest.mark.parametrize, @pytest.fixture.' } },
        { term: 'f-string', definition: { tr: 'f\"...{variable}...\" ile tanımlanan Python string interpolasyon söz dizimi. Java\'daki String.format() veya + ile birleştirmenin alternatifidir.', en: 'Python string interpolation syntax: f"...{variable}...". Alternative to Java String.format() or + concatenation.' } },
        { term: 'fixture', definition: { tr: 'pytest\'te @pytest.fixture ile tanımlanan, testler için kurulum/temizlik (setup/teardown) sağlayan yeniden kullanılabilir fonksiyon.', en: 'A reusable function defined with @pytest.fixture in pytest that provides setup/teardown for tests.' } },
        { term: 'GIL (Global Interpreter Lock)', definition: { tr: 'Python interpreter\'ın aynı anda yalnızca bir thread\'in bytecode çalıştırmasına izin veren mutex. CPU-bound paralel işler için bir sınırlamadır.', en: 'A mutex that prevents the Python interpreter from running more than one thread at a time. Limits CPU-bound parallelism.' } },
        { term: 'Generator', definition: { tr: 'yield keyword\'üyle değer üreten ve tüm listeyi bellekte saklamayan fonksiyon. Büyük veri kümeleri için verimlidir.', en: 'A function that produces values with yield without storing the entire list in memory. Efficient for large data sets.' } },
        { term: 'List Comprehension', definition: { tr: '[ifade for x in iterable if koşul] söz dizimiyle liste oluşturma. Java\'daki stream().filter().map() zincirine benzer ama daha kısadır.', en: '[expression for x in iterable if condition] syntax for creating lists. Similar to Java Streams.filter().map() but more concise.' } },
        { term: 'locator', definition: { tr: 'Playwright\'ta page.locator(\"CSS veya XPath\") ile tanımlanan, bir UI elementini seçen nesne.', en: 'In Playwright, an object defined with page.locator("CSS or XPath") that selects a UI element.' } },
        { term: 'parametrize', definition: { tr: '@pytest.mark.parametrize decorator\'ıyla bir testi birden fazla veri kümesiyle çalıştırma özelliği.', en: 'The ability to run a test with multiple data sets using the @pytest.mark.parametrize decorator.' } },
        { term: 'pip', definition: { tr: 'Python paket yükleyicisi: pip install pytest, pip install playwright. Java\'da bu işi Maven (pom.xml) yapar.', en: 'Python package installer. pip install pytest, pip install playwright. Equivalent to Java Maven pom.xml.' } },
        { term: 'pytest', definition: { tr: 'Python\'un standart test framework\'ü. Test keşfini, fixture\'ları, parametrizasyonu ve raporlamayı sağlar.', en: 'The standard Python testing framework. Provides test discovery, fixtures, parametrization, and reporting.' } },
        { term: 'requirements.txt', definition: { tr: 'Proje bağımlılıklarını listeleyen dosya. pip install -r requirements.txt ile yüklenir. Java\'daki pom.xml\'in karşılığıdır.', en: 'A file listing project dependencies. Install with pip install -r requirements.txt. Java pom.xml equivalent.' } },
        { term: 'Selenium', definition: { tr: 'Tarayıcı otomasyonu için kullanılan Python kütüphanesi. WebDriver API ile tarayıcıyı kontrol eder.', en: 'A Python library for browser automation. Controls the browser via the WebDriver API.' } },
        { term: 'type hint', definition: { tr: 'def func(x: int) -> str: söz dizimiyle Python fonksiyon parametrelerine tip bilgisi ekleme. Java\'daki tip bildirimine benzer ama çalışma anında zorlanmaz.', en: 'Adding type information to Python function parameters with def func(x: int) -> str: syntax. Similar to Java type declarations, but not enforced at runtime.' } },
        { term: 'virtual environment (venv)', definition: { tr: 'python -m venv .venv ile oluşturulan, proje bağımlılıklarını global Python\'dan izole eden klasör yapısı.', en: 'A folder structure created with python -m venv .venv that isolates project dependencies from the global Python.' } },
      ]},
      {
        type: 'quiz',
        question: { tr: 'Python\'da None, Java\'daki null\'a eşdeğerdir. Bunu kontrol etmenin doğru yolu nedir?', en: "Python's None is the equivalent of Java's null. What is the correct way to check for it?" },
        options: [
          { id: 'a', text: { tr: '`value == None`', en: '`value == None`' } },
          { id: 'b', text: { tr: '`value is None`', en: '`value is None`' } },
          { id: 'c', text: { tr: '`value.equals(None)`', en: '`value.equals(None)`' } },
          { id: 'd', text: { tr: '`None(value)`', en: '`None(value)`' } },
        ],
        correct: 'b',
        explanation: { tr: 'None Python\'da SİNGLETON bir nesnedir, bu yüzden kimlik karşılaştırması (`is None`) anlam ve performans açısından doğru olanıdır — `==` teorik olarak çalışır (çünkü `__eq__` override edilmemiş özel sınıflar için kimliğe düşer) ama bir sınıf `__eq__`\'i override ederse `== None` beklenmedik şekilde davranabilir. Java\'da bunun karşılığı `value == null` (referans karşılaştırması) kullanmaktır, `value.equals(null)` değil — `equals` null referans üzerinde NullPointerException fırlatır.', en: "None is a SINGLETON object in Python, so identity comparison (`is None`) is the semantically and performance-correct choice — `==` technically works for most objects (it falls back to identity unless `__eq__` is overridden) but can behave unexpectedly if a class overrides `__eq__`. The Java equivalent is using `value == null` (reference comparison), not `value.equals(null)` — calling `equals` on a null reference throws a NullPointerException." },
        retryQuestion: {
          question: { tr: 'Bir `Money` sınıfı `__eq__`\'i override ederek iki farklı `Money` nesnesini değer bazında karşılaştırıyor. Bu sınıfın bir instance\'ını `instance == None` ile kontrol etmek neden riskli olabilir?', en: 'A `Money` class overrides `__eq__` to compare two different `Money` instances by value. Why can checking an instance with `instance == None` be risky?' },
          options: [
            { id: 'a', text: { tr: 'Hiçbir risk yok, `==` her zaman `is None` ile birebir aynı sonucu verir', en: '`==` always gives identical results to `is None`, there is no risk at all' } },
            { id: 'b', text: { tr: '`__eq__` override\'ı None ile karşılaştırmayı da ele alabilir ve beklenmedik bir sonuç (örn. exception veya yanlış True/False) üretebilir', en: 'The `__eq__` override might also handle the None comparison and produce an unexpected result (e.g. an exception or a wrong True/False)' } },
            { id: 'c', text: { tr: '`==` operatörü None ile asla kullanılamaz', en: 'The `==` operator can never be used with None' } },
            { id: 'd', text: { tr: 'Python bunu otomatik olarak `is None`a çevirir', en: 'Python automatically converts this to `is None`' } },
          ],
          correct: 'b',
          explanation: { tr: '`__eq__` override edildiğinde, `==` artık varsayılan kimlik kontrolüne düşmez — sınıfın kendi karşılaştırma mantığını çalıştırır. Eğer bu mantık `None` ile karşılaştırmayı düzgün ele almıyorsa (örn. `other.amount` gibi bir attribute\'a erişmeye çalışırsa), `instance == None` beklenmedik bir AttributeError fırlatabilir. `is None`, sınıfın `__eq__`\'inden tamamen bağımsız çalıştığı için bu riski hiç taşımaz.', en: "Once `__eq__` is overridden, `==` no longer falls back to the default identity check — it runs the class's own comparison logic. If that logic doesn't handle comparison against `None` properly (e.g. it tries to access `other.amount`), `instance == None` can raise an unexpected AttributeError. `is None` carries none of this risk because it operates completely independently of the class's `__eq__`." },
        },
      },
    ],
  },
]

function applyTr(enSection, overrides) {
  return {
    title: overrides.title ?? enSection.title,
    blocks: enSection.blocks.map((block, i) => {
      const o = overrides.blocks?.[i]
      if (!o) return block
      return { ...block, ...o }
    })
  }
}

const trSections = [
  applyTr(sections[0], {
    title: '🎯 Python Nedir & QA Mühendisleri Neden Kullanmalı?',
    blocks: {
      0: { content: "Python, temiz ve okunabilir söz dizimiyle tanınan yüksek seviyeli, yorumlanan bir programlama dilidir — neredeyse düz İngilizce gibi okunur. 1991\'de oluşturulan Python, otomasyon, veri bilimi ve web geliştirme için dünyanın en popüler dili haline gelmiştir." },
      1: { content: "QA mühendisleri için Python bir İsviçre çakısıdır: Selenium/Playwright ile UI testleri, requests ile API testleri, performans testleri, veri doğrulama scriptleri ve CI/CD pipeline\'ları — hepsini aynı dilde yazabilirsiniz." },
      // index 2 = css-animation (python-flow) — çeviri gerektirmez, label zaten bilingual
      3: { text: 'Test Otomasyonu için Neden Python?' },
      4: { items: [
        { icon: '📖', label: 'Okunabilir Söz Dizimi', desc: "Testler dokümantasyon gibi okunur — geliştirici olmayanlar bile neyin test edildiğini anlayabilir." },
        { icon: '🧰', label: 'Geniş Ekosistem', desc: 'pytest, Selenium, Playwright, requests, Faker, pandas — binlerce test kütüphanesi.' },
        { icon: '⚡', label: 'Hızlı Scripting', desc: 'Veri üretme scripti veya API testi dakikalar içinde yazılır.' },
        { icon: '🔗', label: 'API Testi', desc: 'requests kütüphanesi HTTP çağrılarını kolaylaştırır. REST API doğrulaması için idealdir.' },
        { icon: '📊', label: 'Veri İşleme', desc: 'pandas, csv, json — test verilerini herhangi bir formattan okuyun.' },
        { icon: '🔄', label: 'CI/CD Uyumlu', desc: "Python scriptleri Jenkins, GitHub Actions ve Docker\'la sorunsuz çalışır." },
      ]},
      5: { text: 'Test için Python vs Diğer Diller' },
      6: {
        headers: ['Dil', 'Artılar', 'Eksiler', 'En İyi Kullanım'],
        rows: [
          ['Python', 'Okunabilir, hızlı yazım, geniş ekosistem', 'Derlenmiş dillerden yavaş çalışma', 'Otomasyon scriptleri, API testleri, pytest'],
          ['Java', 'Kurumsal ölçek, güçlü tipleme', 'Ayrıntılı, yazmak daha yavaş', 'Selenium WebDriver, kurumsal legacy uygulamalar'],
          ['JavaScript', 'Web uygulamalarıyla aynı dil, async native', 'Callback karmaşıklığı', 'Playwright, Cypress, frontend testi'],
          ['C#', 'Microsoft stack, güçlü tipleme', 'Windows merkezli, daha az OSS', '.NET uygulamaları, SpecFlow, NUnit'],
        ]
      },
      7: { text: 'Popüler Python Test Kütüphaneleri' },
      8: {
        headers: ['Kütüphane', 'Amaç', 'Kurulum Komutu'],
        rows: [
          ['pytest', 'Test runner, fixture\'lar, assertion\'lar', 'pip install pytest'],
          ['selenium', 'Tarayıcı UI otomasyonu', 'pip install selenium'],
          ['playwright', 'Modern tarayıcı otomasyonu', 'pip install playwright'],
          ['requests', 'HTTP/API testi', 'pip install requests'],
          ['pandas', 'CSV/Excel test verisi okuma', 'pip install pandas'],
          ['faker', 'Gerçekçi test verisi üretme', 'pip install faker'],
          ['allure-pytest', 'Güzel test raporları', 'pip install allure-pytest'],
        ]
      },
    }
  }),
  applyTr(sections[1], {
    title: '📦 Python Kurulumu & Ortam Hazırlama',
    blocks: {
      0: { text: 'Adım 1: Python 3 İndirme ve Kurulum' },
      1: { items: [
        "python.org/downloads adresine gidin ve en son Python 3.x\'i indirin (Python 2 DEĞİL)",
        'Windows: Yükleyiciyi çalıştırın — KRİTİK: Yükle\'ye tıklamadan önce "Add Python to PATH" seçeneğini işaretleyin!',
        'Mac: python.org\'dan .pkg yükleyicisini kullanın veya: brew install python3',
        'Linux (Ubuntu/Debian): sudo apt update && sudo apt install python3 python3-pip',
      ]},
      2: { content: 'Windows kullanıcıları: "Add Python to PATH" seçeneğini işaretlemeyi unutursanız terminalde `python` komutu çalışmaz. Yükleyiciyi yeniden çalıştırın, "Modify" seçin ve PATH seçeneğini işaretleyin.' },
      3: { text: 'Adım 2: Kurulumu Doğrulama' },
      5: { text: 'Adım 3: Virtual Environment (Sanal Ortam) — Kritik!' },
      6: { content: "Virtual environment, projenize özgü izole bir Python kurulumudur. Projeler arası bağımlılık çakışmalarını önler. Proje A\'da requests==2.28, Proje B\'de requests==2.31 gerekiyorsa? Sanal ortamlar bunu çözer." },
      8: { content: 'Her yeni proje için venv oluşturun. `venv/` klasörünü .gitignore dosyasına ekleyin — asla commit etmeyin.' },
      9: { text: 'Adım 4: requirements.txt Kalıbı' },
      11: { text: 'Adım 5: İlk Program' },
    }
  }),
  applyTr(sections[2], {
    title: '🟢 Seviye 1: Python Temelleri',
    // Not: Bu sekmenin TÜM içeriği (heading/simple-box/text/comparison/table/quiz)
    // artık master `sections[2]` içinde doğrudan bilingual {tr,en} alanlar olarak
    // tanımlı — bu yüzden burada blok bazlı override'a gerek yok. Önceki override
    // burada (index 15-28) tamamen FARKLI/eski bir içerik kümesini (list/dict/set/
    // tuple görselleri) hedefliyordu; master içerik genişleyince index'ler kaymış
    // ve override yanlış bloklara (örn. index 19'daki gerçek Java karşılaştırma
    // tablosunun "rows" alanını) çarpıp veriyi bozuyordu (2026-06-23'te bulunan
    // gerçek kullanıcı bug raporu — boş görünen "Java ile Karşılaştırma" tablosu).
    blocks: {}
  }),
  applyTr(sections[3], {
    title: '🟡 Seviye 2: Orta Seviye Python',
    blocks: {
      0: { text: 'List Comprehension\'lar', difficulty: '🟡 Orta Seviye' },
      2: { text: 'Exception Handling (Hata Yönetimi)', difficulty: '🟡 Orta Seviye' },
      4: { text: 'Class\'lar ve OOP', difficulty: '🟡 Orta Seviye' },
      6: { text: 'Regular Expression\'lar (Regex)', difficulty: '🟡 Orta Seviye' },
      8: { text: 'JSON ile Çalışma', difficulty: '🟡 Orta Seviye' },
      10: { text: 'Page Object Model (Orta Seviye Örnek)', difficulty: '🟡 Orta Seviye' },
      12: { text: 'Pythonic Stil — Daha Temiz Kod Yazın' },
      13: {
        left: {
          label: '❌ Uzun — Geleneksel for döngüsü',
          code: `# Başarısız testlerin adlarını al
failed = []
for r in results:
    if r["status"] == "FAIL":
        failed.append(r["name"])`,
          note: '5 satır, geçici değişken, ekstra append çağrısı',
        },
        right: {
          label: '✅ Pythonic — List comprehension',
          code: `# Aynı sonuç tek okunabilir satırda:
failed = [r["name"] for r in results
          if r["status"] == "FAIL"]`,
          note: '1 satır, geçici değişken yok, daha hızlı çalışır',
        },
      },
      14: {
        left: {
          label: '❌ Tehlikeli — Genel except',
          code: `try:
    response = requests.get(url)
    data = response.json()
except:
    # KeyboardInterrupt ve SystemExit dahil
    # HER ŞEYİ yakalar!
    print("bir şeyler yanlış gitti")`,
          note: 'Tüm hataları gizler, debug edilemez',
        },
        right: {
          label: '✅ Güvenli — Belirli exception\'lar',
          code: `try:
    response = requests.get(url, timeout=5)
    response.raise_for_status()
    data = response.json()
except requests.exceptions.Timeout:
    print("İstek 5 saniye sonra zaman aşımına uğradı")
except requests.exceptions.HTTPError as e:
    print(f"HTTP {e.response.status_code}")`,
          note: 'Her hata türü ayrı işlenir, net mesajlar',
        },
      },
      15: {
        question: 'Hangi Python koleksiyon tipi en HIZLI "bu değer burada mı?" kontrolünü sağlar (O(1) karmaşıklık)?',
        options: ['list', 'tuple', 'set', 'string'],
        correct: 2,
        explanation: 'set dahili olarak hash tablosu kullanır. "değer in my_set" kontrolü O(1)\'dir — boyuttan bağımsız sabit süre. list ve tuple her öğeyi tek tek kontrol eder (O(n)). Hızlı üyelik testi için her zaman set kullanın.',
      },
      16: { text: '☕ Java Biliyorsan: Kontrol Akışı Köprüsü' },
      17: { topic: 'for döngüleri', why: 'Python for-in, Java\'nın enhanced for-each döngüsüne çok benzer. Temel fark: Python\'da index VE değer için enumerate() kullanılır; Java\'da iki ayrı döngü stili gerekir.', note: 'Python\'da süslü parantez yok — GIRINTI blokları tanımlar! Eksik girinti = döngü gövdesi yok. Java\'dan geçişte en büyük sözdizimi şoku budur.' },
      18: { topic: 'method → fonksiyon', why: 'Java\'da her metod bir class içinde olmak zorundadır. Python fonksiyonları bağımsız (standalone) olabilir — küçük yardımcı araçlar için class yazmaya gerek yoktur. Varsayılan parametreler Java\'nın method overloading\'ini karşılar.', note: 'Python keyword argümanları güçlüdür: create_user("Bob", active=False, role="admin") — sıra önemli değil.' },
      19: { topic: 'Exception handling', why: 'Aynı konsept, farklı anahtar kelimeler: "catch" Python\'da "except" olur. Python\'da checked/unchecked exception ayrımı yoktur — tüm exception\'lar Java\'nın RuntimeException gibi davranır. throws bildirimi yoktur.', note: '"raise" (argümansız) = Java "throw e" (re-throw). "except Exception as e" = Java "catch (Exception e)". Python\'da checked exception yok — "throws IOException" bildirimi gerekmez.' },
    }
  }),
  applyTr(sections[4], {
    title: '🔴 Seviye 3: İleri Seviye Python',
    blocks: {
      0: { text: 'Decorator\'lar', difficulty: '🔴 İleri' },
      1: { content: "Decorator'ı bir hediye paketleme tezgâhı gibi düşün: kutunun içindekine hiç dokunmazsın, etrafına bir katman eklersin ve paket artık farklı davranır — üstünde kime gittiği yazar, kırılacak etiketi taşır. Kod tarafında da aynısı olur: decorator, başka bir fonksiyonu sarıp davranış ekleyen bir fonksiyondur, orijinali DEĞİŞTİRMEDEN. @ söz dizimiyle uygulanır; herhangi bir fonksiyon çağrısı etrafında 'ön işleme + son işleme' olarak düşünebilirsin. Peki aynı kodu fonksiyonun içine yazmak varken neden bu dolambaç? Çünkü 'ne yapıldığı' ile 'nasıl gözlendiği' iki ayrı sorumluluktur: 50 test fonksiyonuna tek tek log/retry/süre ölçümü kodu eklersen, bir gün o davranışı değiştirmek 50 dosyaya dokunmak demektir. Java'da bunun karşılığı annotation + AOP'tur (`@Transactional`, `@Retryable`) — Python'da ise aynı fikir dilin kendisine gömülüdür, ayrı bir framework gerekmez. QA'de bunu zaten her gün kullanıyorsun: pytest'in `@pytest.mark.parametrize`'ı, `@pytest.fixture`'ı ve Selenium suite'lerinde flaky testleri saran `@retry` decorator'ları hep bu mekanizmadır — test gövdesi sade kalır, tekrar/raporlama katmanı dışarıda durur." },
      3: { text: 'Context Manager\'lar', difficulty: '🔴 İleri' },
      5: { text: 'Type Hint\'ler (Tip İpuçları)', difficulty: '🔴 İleri' },
      7: { text: 'Pytest Temelleri', difficulty: '🔴 İleri' },
      9: {
        title: 'Bir Decorator Nasıl Çalışır — Adım Adım',
        note: 'Decorator, fonksiyondan ÖNCE ve SONRA çalışır — proxy/wrapper kalıbı gibi. @timer söz dizimi şunun kısaltmasıdır: load_data = timer(load_data)',
        steps: [
          { num: '1', label: 'def timer(func)', desc: 'decorator fonksiyonu alır' },
          { num: '2', label: 'def wrapper()', desc: 'bir wrapper closure oluşturur' },
          { num: '3', label: 'ÖN: süreyi başlat', desc: 'func() çağrısından önceki kod', highlight: true },
          { num: '4', label: 'func(*args)', desc: 'ORİJİNAL fonksiyonu çağırır' },
          { num: '5', label: 'SON: süreyi logla', desc: 'func() döndükten sonraki kod', highlight: true },
          { num: '6', label: 'return wrapper', desc: 'decorator wrapper\'ı döndürür' },
        ],
      },
      10: {
        title: 'pytest Fixture Scope\'ları — Yaşam Döngüsü Piramidi',
        note: 'Kapsam ne kadar yüksekse o kadar az çalışır. session fixture tüm test çalıştırması için bir kez çalışır. function fixture her test için çalışır.',
        levels: [
          { label: 'session', desc: 'tüm test çalıştırması için bir kez', color: 'red' },
          { label: 'module', desc: 'her .py test dosyası için bir kez', color: 'orange' },
          { label: 'class', desc: 'her test sınıfı için bir kez', color: 'yellow' },
          { label: 'function', desc: 'her test öncesi ve sonrası (varsayılan)', color: 'green' },
        ],
      },
    }
  }),
  applyTr(sections[5], {
    title: '🧪 QA\'da Python — Gerçek Otomasyon Senaryoları',
    blocks: {
      2: { text: 'Senaryo 1: JSON API Yanıtını Parse Et & Değerleri Doğrula' },
      4: { text: "Senaryo 2: CSV\'den Data-Driven Testler" },
      6: { text: 'Senaryo 3: Kararsız Testler için Retry Decorator' },
      8: { text: 'Senaryo 4: İki API Yanıtını Karşılaştır' },
      10: { text: 'Senaryo 5: Setup/Teardown ile Pytest DB Fixture' },
      12: { text: 'Senaryo 6: Regex ile Test Verisi Doğrulama' },
      14: { text: 'Senaryo 7: Zaman Damgalı Test Raporu Oluştur' },
      16: { text: '🗂️ pytest Fixture\'ları Nasıl Bulur ve Enjekte Eder?' },
      17: {
        title: 'pytest Fixture Keşif & Enjeksiyon Akışı',
        note: 'Fixture\'lar aşağıdan yukarıya keşfedilir: önce yerel conftest.py, sonra üst klasörler, en son `page` ve `tmp_path` gibi yerleşikler.',
        steps: [
          { num: '1', label: 'Test dosyası', desc: 'test_*.py içindeki @pytest.fixture veya @pytest.mark.xxx', highlight: true },
          { num: '2', label: 'conftest.py (yerel)', desc: 'Testle aynı klasör — en özgün' },
          { num: '3', label: 'conftest.py (üst)', desc: 'Üst klasörler yukarı doğru aranır' },
          { num: '4', label: 'Plugin fixture\'ları', desc: 'pytest-playwright, pytest-django vb.' },
          { num: '5', label: 'Yerleşik fixture\'lar', desc: 'tmp_path, monkeypatch, capsys, caplog' },
          { num: '6', label: 'Enjekte et & çalıştır', desc: 'Eşleşen fixture\'lar enjekte edilir, test çalışır', highlight: true },
        ],
      },
      18: {
        left: {
          label: '❌ Anti-pattern: Her Testte Manuel Kurulum',
          code: `def test_order_placed():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE orders ...")
    db.execute("INSERT INTO orders ...")

    # asıl test
    row = db.execute("SELECT ...").fetchone()
    assert row[0] == "pending"

    db.close()   # unutmak çok kolay!

def test_order_cancelled():
    db = sqlite3.connect(":memory:")  # tekrar!
    db.execute("CREATE TABLE orders ...")
    ...`,
          note: 'Tekrarlanan kurulum, unutulan teardown, bakımı zor',
        },
        right: {
          label: '✅ Fixture: DRY, Otomatik Teardown',
          code: `@pytest.fixture(scope="session")
def db():
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE orders ...")
    yield conn
    conn.close()  # otomatik teardown — her zaman çalışır

@pytest.fixture
def sample_order(db):
    cid = db.execute("INSERT ...").lastrowid
    yield cid
    db.execute("DELETE FROM orders WHERE id=?", (cid,))

def test_order_placed(sample_order, db):
    row = db.execute("SELECT status FROM orders WHERE id=?",
                     (sample_order,)).fetchone()
    assert row[0] == "pending"   # temiz, odaklı`,
          note: 'Bir kez kur, her yerde kullan, teardown garantili',
        },
      },
      19: {
        question: 'scope="session" ile işaretlenmiş bir pytest fixture, test çalışması boyunca kurulum kodunu kaç kez çalıştırır?',
        options: [
          'Her test fonksiyonu için bir kez',
          'Her test sınıfı için bir kez',
          'Her test dosyası için bir kez',
          'Tüm test oturumu için yalnızca bir kez',
        ],
        correct: 3,
        explanation: 'scope="session", fixture\'ı tüm pytest oturumu için yalnızca bir kez oluşturur ve TÜM testlerle paylaşır. DB bağlantıları ve tarayıcı örnekleri gibi pahalı kaynaklar için kullanın. Teardown (yield sonrası) en sonda yalnızca bir kez çalışır.',
      },
    }
  }),
  applyTr(sections[6], {
    title: '💼 Python Mülakat Soruları & Cevapları',
    blocks: {}
  }),
  applyTr(sections[7], {
    title: '📝 Pratik Alıştırmalar & Hızlı Referans',
    blocks: {
      0: { text: 'Pratik Alıştırmalar' },
      1: {
        difficulty: '🟢 Başlangıç',
        title: 'Alıştırma 1: Test Sonuçlarını Parse Et',
        description: 'Her biri "status" anahtarı ("PASS", "FAIL" veya "SKIP") olan dict\'lerin listesini alan parse_results(results) fonksiyonunu yazın. Döndürsün: {"PASS": N, "FAIL": N, "SKIP": N, "total": N}.',
        hint: 'Döngüden önce counts dict\'ini başlatın. Güvenlik için .get(status, "UNKNOWN") kullanın.',
        explanation: 'Döngüden önce counts\'ı başlatın. .get() ile varsayılan değer KeyError\'ı önler. "total" değerini sonunda ekleyin; bilinmeyenler dahil tüm öğeleri yansıtsın.',
      },
      2: {
        difficulty: '🟡 Orta',
        title: 'Alıştırma 2: APIClient Class\'ı',
        description: "base_url, get(path) ve post(path, data) metodlarına sahip APIClient class\'ı oluşturun; parse edilmiş JSON dönsün. ConnectionError (None döndür), Timeout (None döndür), HTTPError (fırlat) durumlarını yönetin. Bağlantı yeniden kullanımı için requests.Session kullanın.",
        hint: '__init__ içinde requests.Session() kullanın. response.raise_for_status() otomatik olarak 4xx/5xx için exception fırlatır.',
        explanation: "Session TCP bağlantılarını yeniden kullanarak overhead\'i azaltır. Ağ hatalarını (None döndür) HTTP hatalarından (fırlat) ayırmak çağıran koda farklı seçenekler sunar.",
      },
      3: {
        difficulty: '🔴 İleri',
        title: 'Alıştırma 3: Session DB + CSV Parametrize ile pytest conftest',
        description: "Session-scoped SQLite fixture ile conftest.py yazın (users tablosu oluşturun). parametrize ile CSV\'den test verisi yükleyip her kullanıcının e-postasını DB\'de doğrulayan test_users.py dosyası yazın.",
        hint: 'conftest.py scope="session". load_csv() fonksiyonunu @pytest.mark.parametrize([...]) içinde kullanın.',
        explanation: 'Session scope: DB tüm testler boyunca kalıcıdır (verimli). Her test kendi verilerini temizleyerek testler arası durum sızıntısını önler. parametrize tek fonksiyondan birden fazla senaryo çalıştırır.',
      },
      4: { text: 'Hızlı Referans Kartı' },
      5: {
        headers: ['Kavram', 'Söz Dizimi', 'Örnek'],
        rows: [
          ['f-string', 'f"{değişken}"', 'f"Test {name}: {status}"'],
          ['List comprehension', '[ifade for x in liste if koşul]', '[r["name"] for r in res if r["status"]=="FAIL"]'],
          ['Dict güvenli get', 'dict.get(anahtar, varsayılan)', 'row.get("status", "UNKNOWN")'],
          ['Unpacking', 'a, b = iterable', 'width, height = (1920, 1080)'],
          ['Type hint', 'parametre: tip', 'def fn(name: str) -> bool:'],
          ['Optional', 'Optional[T]', 'def fn(x: Optional[str] = None)'],
          ['Decorator', '@decorator', '@retry(max_attempts=3)'],
          ['Context manager', 'with ifade as değişken:', 'with open("f.txt") as f:'],
          ['Generator', 'yield değer', 'def gen(): yield öğe'],
          ['Fixture (pytest)', '@pytest.fixture(scope=...)', '@pytest.fixture(scope="session")'],
          ['Parametrize', '@pytest.mark.parametrize()', '@pytest.mark.parametrize("x,y", [(1,2)])'],
          ['Assert mesajlı', 'assert ifade, "mesaj"', 'assert status == "PASS", f"Alındı {status}"'],
          ['Regex match', 're.match(kalıp, s)', 're.match(r"^\\d+$", "123")'],
          ['JSON parse', 'json.loads(str)', 'data = json.loads(response.text)'],
          ['CSV okuma', 'csv.DictReader(f)', 'for row in csv.DictReader(f):'],
        ]
      },
      6: { content: 'Ayrıntılı çıktı ve kısa hata izleri için "python -m pytest -v --tb=short" çalıştırın. Hata ayıklarken tarayıcıyı görmek için Playwright\'a "--headed" ekleyin.' },
    }
  }),
  applyTr(sections[8], {
    title: '☕ Java → Python: Bildiğini Kullan',
    blocks: {
      0: { content: 'Core Java biliyorsan Python öğrenmek çok daha hızlı! Konseptler aynı — sözdizimi ve bazı kurallar farklı. Bu bölüm her Python kavramını tanıdık Java perspektifinden açıklar: neden gerekli, Java\'da nasıldı, Python\'da nasıl.' },
      1: { text: '1. Değişkenler ve Tipler' },
      2: { topic: 'Değişkenler ve Tipler', why: 'Java\'da her değişkenin tipi derleme zamanında sabitlenir. Python\'da tipler dinamik — aynı değişken farklı tipler tutabilir. Testleri daha hızlı yazarsın ama dikkatli olman gerekir.', note: 'Python type hints (count: int) Java gibi görünür ama çalışma zamanında zorlanmaz. Statik kontrol için mypy kullan.' },
      3: { text: '2. None — null\'ın Karşılığı' },
      4: { topic: 'null → None', why: 'Java\'da null NullPointerException\'a yol açar. Python\'da aynı risk var ama None olarak adlandırılır. "is None" kullanımı en iyi pratiktir.', note: '"is None" kullan, "== None" değil. value or "default" falsy check yapar (0, "", [] da default döner), dikkatli kullan.', python: `# Python None (null karşılığı)
value = None
if value is None:    # NOT: value == None
    print("No value")
# value.upper() → AttributeError (same risk!)

# Python idiom (Optional.orElse karşılığı):
result = value if value is not None else "default"
result = value or "default"  # shorter` },
      5: { text: '3. List — ArrayList\'in Karşılığı' },
      6: { topic: 'ArrayList → list', why: 'Java ArrayList ve Python list aynı amaca hizmet eder: dinamik boyutlu sıralı koleksiyon. Python sözdizimi çok daha kısadır — new yoktur, import yoktur, generic tip yoktur.', note: 'Python list mixed type destekler. append()=add(), remove()=remove(), len()=size(), in=contains(). "new ArrayList<>()" yok — sadece [].', python: `# Python list (no import, no generic type!)
tests = []
tests.append("login")
tests.append("checkout")
tests.remove("login")
print(tests[0])      # "checkout"
print(len(tests))    # 1 — len(), not .size()
"checkout" in tests  # True

for t in tests:
    print(t)

# Index + value (Java'nın indexed for'u):
for i, t in enumerate(tests):
    print(f"{i}: {t}")` },
      7: { text: '4. Dict — HashMap\'in Karşılığı' },
      8: { topic: 'HashMap → dict', why: 'Java HashMap ve Python dict aynı konsept: key-value eşlemeleri. Python sözdizimi çok daha temizdir — put/get yerine [] kullanılır, import gerekmez.', note: 'Python dict Python 3.7\'den itibaren ekleme sırasını korur. put()=d["k"]=v, get()=d.get("k"), entrySet()=.items().', python: `# Python dict (no import needed!)
result = {}
result["status"] = "PASS"
result["duration"] = 1200
result["status"]               # "PASS"
result.get("err", "")          # getOrDefault karşılığı
"status" in result             # containsKey karşılığı

# Literal syntax (en yaygın):
result = {"status": "PASS", "duration": 1200}

for key, value in result.items():  # entrySet karşılığı
    print(f"{key}: {value}")` },
      9: { text: '5. Set — HashSet\'in Karşılığı' },
      10: { topic: 'HashSet → set', why: 'Tekrar eden öğeleri elemek ve O(1) üyelik kontrolü için — Java\'da HashSet, Python\'da set. Hem sözdizimi hem performans karakteristiği aynıdır.', note: 'O(1) lookup için list yerine set kullan. Python set ve Java HashSet aynı Big-O garantileri sunar.', python: `# Python set (no import!)
seen = set()
seen.add("login")
seen.add("login")  # duplicate ignored
len(seen)          # 1
"login" in seen    # True, O(1)

# Literal syntax:
seen = {"login", "checkout"}

# Operatörler:
seen | other       # Union (addAll)
seen & other       # Intersection (retainAll)
seen - other       # Difference (removeAll)
seen ^ other       # Symmetric difference` },
      11: { text: '6. Tuple — Java\'da Doğrudan Karşılığı Yok' },
      12: { topic: 'tuple (Java\'da yok!)', why: 'Python tuple immutable sıralı koleksiyondur. Java\'da en yakın List.of() veya record\'dur. Python\'da birden fazla değer döndürmek için tuple kullanılır.', note: 'Python\'ın en güçlü özelliklerinden biri: birden fazla değer döndürmek için tuple kullan. Java\'da Result/Pair sarmalayıcı gerekir; Python\'da sadece "return a, b".', python: `# Python tuple: immutable ordered collection
pair = ("user", "admin")
# pair[0] = "x"  # ❌ TypeError: immutable!

# Multiple return values (killer feature!):
def check_response(url: str):
    resp = requests.get(url)
    return resp.status_code, resp.text  # tuple!

code, body = check_response("/api/health")  # unpacking

# Named tuple (record karşılığı):
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 5)
print(p.x)  # 3` },
      13: { text: '7. String Formatting — f-string vs String.format()' },
      14: { topic: 'String formatting', why: 'Test logları ve raporlarında sık kullanılır. Python f-string, Java String.format()\'un çok daha okunabilir versiyonudur.', note: 'f-string {} içine method çağrısı, hesaplama, koşul da yazabilirsin. %s veya String.format kullanma — f-string her zaman daha okunabilir.', python: `# Python f-string (Python 3.6+) — much cleaner!
name = "Alice"
count = 5

msg = f"User {name} ran {count} tests"
# "User Alice ran 5 tests"

# Her türlü ifade {} içinde çalışır:
status = f"Pass: {count-1}, Fail: {1}"
result = f"{'PASS' if count > 0 else 'FAIL'}"
obj_val = f"Status: {resp.status_code}"

# Multiline:
report = f"""
User: {name}
Tests: {count}
"""` },
      15: { text: '8. Döngüler — for-each → for-in' },
      16: { topic: 'for loops', why: 'Python for-in, Java\'nın enhanced for-each döngüsüne çok benzer. Tek fark: Python\'da index için enumerate() kullanılır.', note: 'Python\'da süslü parantez yok — GİRİNTİ blokları tanımlar! Eksik girinti = döngü gövdesi yok. Java\'dan geçişte en büyük sözdizimi şoku budur.', python: `# Python for-in (Java enhanced for karşılığı)
for test in test_list:
    print(test)

# Index + value (enumerate = Java'nın indexed for):
for i, test in enumerate(test_list):
    print(f"{i}: {test}")

# Range-based:
for i in range(5):       # 0,1,2,3,4
    print(i)

# range(start, end, step):
for i in range(0, 10, 2):   # 0,2,4,6,8
    print(i)` },
      17: { text: '9. Fonksiyonlar — Method → def' },
      18: { topic: 'methods → functions', why: 'Java\'da her metod bir class içinde olmak zorundadır. Python\'da fonksiyonlar serbest (standalone) olabilir. Default parametreler Java method overloading\'in yerini alır.', note: 'Python keyword arguments güçlüdür: create_user("Bob", active=False, role="admin") — sıra önemli değil.', java: `// Java: methods must be inside a class
public class TestUtils {
    public static boolean isValidEmail(String email) {
        return email != null && email.contains("@");
    }
}
// Usage: TestUtils.isValidEmail("t@t.com")

// Overloading (default params için):
public static User create(String name) {
    return create(name, "tester");
}
public static User create(String name, String role) {
    return new User(name, role);
}`, python: `# Python: standalone functions (no class needed!)
def is_valid_email(email: str) -> bool:
    return email is not None and "@" in email

is_valid_email("t@t.com")  # doğrudan çağır

# Default params (overloading yerine):
def create_user(name: str, role: str = "tester", active: bool = True):
    return {"name": name, "role": role, "active": active}

create_user("Alice")              # role="tester"
create_user("Bob", role="admin")  # keyword arg` },
      19: { text: '10. Exception Handling — try/catch → try/except' },
      20: { topic: 'Exception handling', why: 'Aynı konsept, farklı anahtar kelimeler: "catch" Python\'da "except" olur. Python\'da checked/unchecked exception ayrımı yoktur — throws bildirimi yoktur.', note: '"raise" (argümansız) = Java "throw e". Python\'da checked exceptions yok — "throws IOException" bildirimi gerekmez.' },
      21: { text: '11. Sınıflar ve OOP — class (Çok Benzer!)' },
      22: { topic: 'class & OOP', why: 'Python class yapısı Java\'ya çok benzer. İki kritik fark: (1) her method "self" parametresi alır, (2) access modifier\'lar kural — zorunluluk değil.', note: '"self" Python\'da explicit. @property = getter (parantez olmadan çağrılır). __init__ = constructor. __str__ = toString().', python: `# Python class (very similar!)
class TestResult:
    def __init__(self, name: str, status: str):
        self.name = name      # self = Java'nın 'this'i
        self.status = status

    @property
    def is_passed(self) -> bool:   # getter (no () to call)
        return self.status == "PASS"

    def __str__(self) -> str:      # toString()
        return f"{self.name}: {self.status}"

result = TestResult("login_test", "PASS")
result.is_passed  # True — parantez yok, @property!
print(result)     # "login_test: PASS"` },
      23: { text: '12. Erişim Belirleyicileri — Kural, Zorunluluk Değil!' },
      24: { topic: 'access modifiers (kural, zorunluluk değil!)', why: 'Java\'da private/public/protected derleyici tarafından zorlanır. Python\'da sadece kuraldır — _ ve __ prefix kullanılır ama dışarıdan hala erişilebilir!', note: '__ (double underscore) ismi karıştırır ama engellemez. Python felsefesi: "Hepimiz yetişkiniz, gizlemeye gerek yok."' },
      25: { text: '13. Java Streams → List Comprehension' },
      26: { topic: 'Streams → List Comprehensions', why: 'Java 8 Streams ve Python list comprehension aynı amaca hizmet eder: filtrele ve dönüştür. Python versiyonu çok daha kısadır.', note: '[x for x in list if cond] = stream().filter().map().collect(). Bu idiom Python\'da her yerde kullanılır — mutlaka öğren.', python: `# Python list comprehension (daha özlü!)
failed = [t["name"] for t in tests
          if t["status"] == "FAIL"]
# [ifade for öğe in liste if koşul]

# Count:
fail_count = sum(1 for t in tests
                 if t["status"] == "FAIL")

# Sum:
total = sum(t["duration"] for t in tests)

# Dict comprehension (Streams'de yok!):
status_map = {t["name"]: t["status"] for t in tests}` },
      27: { text: '14. try-with-resources → with' },
      28: { topic: 'try-with-resources → with', why: 'Dosya, DB bağlantısı gibi kaynakları güvenli kapatmak için. Java\'da try-with-resources, Python\'da "with". Aynı güvence: hata olsa bile kaynak kapanır.', note: '"with" AutoCloseable implement eden her nesneyle çalışır. "finally: f.close()" artık eski tarz.', python: `# Python 'with' (context manager)
with open("data.csv", "r") as f:
    line = f.readline()
# f automatically closed — even if exception!

# Multiple resources:
with open("in.csv") as fin, open("out.csv","w") as fout:
    fout.write(fin.read())

# Database:
with db.connect() as conn:
    conn.execute("SELECT 1")
# conn auto-committed and closed

# Playwright (context manager kullanır!):
with sync_playwright() as p:
    browser = p.chromium.launch()` },
      29: { text: '15. Kalıtım — extends/implements → Python' },
      30: { topic: 'inheritance & abstract class', why: 'Python\'da extends ve implements arasında ayrım yoktur. Abstract class için ABC kullanılır. Multiple inheritance doğal desteklenir.', note: 'Python multiple inheritance destekler: (BasePage, Loggable). @Override yok — sadece metodu yeniden tanımla.' },
      31: { text: 'Hızlı Karşılaştırma Tablosu' },
      32: {
        headers: ['Kavram', 'Java', 'Python', 'Not'],
        rows: [
          ['Değişken', 'int x = 5;', 'x = 5', 'Python: dinamik tipleme'],
          ['Null', 'null', 'None', '"is None" kullan, "== None" değil'],
          ['Dinamik dizi', 'ArrayList<T>', 'list', 'Import yok, generic tip yok'],
          ['Key-value map', 'HashMap<K,V>', 'dict', 'Import yok, literal: {k: v}'],
          ['Benzersiz set', 'HashSet<T>', 'set', 'Import yok, literal: {v1, v2}'],
          ['Immutable liste', 'List.of() / record', 'tuple', 'Birden fazla değer dönüşü için'],
          ['String format', 'String.format()', 'f"...{var}..."', 'f-string çok daha temiz'],
          ['For-each', 'for (T x : list)', 'for x in list:', 'Index için enumerate()'],
          ['Constructor', 'ClassName(args)', '__init__(self, args)', 'self explicit this'],
          ['toString()', 'toString()', '__str__(self)', '@Override yok'],
          ['Getter', 'getX()', '@property', 'Parantez olmadan çağrılır'],
          ['Private field', 'private int x;', 'self.__x', 'ZORUNLU DEĞİL! Sadece kural'],
          ['Streams filter', '.stream().filter()', '[x for x in ... if ...]', 'List comprehension'],
          ['try-catch', 'try {} catch (E e)', 'try: ... except E as e:', '"catch" → "except"'],
          ['try-resources', 'try (Res r = ...)', 'with Res() as r:', '"with" auto-close'],
          ['Abstract class', 'abstract class', 'class X(ABC)', 'from abc import ABC'],
          ['Interface', 'interface I {}', 'class I: (plain class)', 'Interface keyword yok'],
          ['Kalıtım', 'extends Base', 'class X(Base):', 'Parantez içinde'],
        ],
      },
    },
  }),
]

// --- TRANSLATION MAP & HELPERS ---
const translationMap = {
  'Lists': { tr: 'Listeler', en: 'Lists' },
  'Tuples': { tr: 'Demetler (Tuples)', en: 'Tuples' },
  'Sets': { tr: 'Setler (Kümeler)', en: 'Sets' },
  'Dictionaries': { tr: 'Sözlükler (Dictionaries)', en: 'Dictionaries' },
  'If...Else (Conditions)': { tr: 'Koşul Durumları (If...Else)', en: 'If...Else (Conditions)' },
  'While Loops': { tr: 'While Döngüleri', en: 'While Loops' },
  'For Loops': { tr: 'For Döngüleri', en: 'For Loops' },
  'Functions': { tr: 'Fonksiyonlar', en: 'Functions' },
  'Lambda Functions': { tr: 'Lambda Fonksiyonları', en: 'Lambda Functions' },
  'Classes / Objects': { tr: 'Sınıflar & Nesneler', en: 'Classes / Objects' },
  'Inheritance': { tr: 'Kalıtım (Inheritance)', en: 'Inheritance' },
  'Scope': { tr: 'Kapsam (Scope)', en: 'Scope' },
  'Modules': { tr: 'Modüller', en: 'Modules' },
  'Try...Except': { tr: 'Hata Yönetimi (Try...Except)', en: 'Try...Except' },
  'JSON': { tr: 'JSON İşlemleri', en: 'JSON' },
  'RegEx': { tr: 'Düzenli İfadeler (RegEx)', en: 'RegEx' },
  'Comprehensions': { tr: 'Comprehensions (Kapsamlar)', en: 'Comprehensions' },
  'Iterators': { tr: 'Iterators (Yineleyiciler)', en: 'Iterators' },
  'Decorators': { tr: 'Dekoratörler (Decorators)', en: 'Decorators' },
  'Context Managers': { tr: 'Context Managers', en: 'Context Managers' },
  'Type Hints': { tr: 'Type Hints (Tip İpuçları)', en: 'Type Hints' },
  'Polymorphism': { tr: 'Polimorfizm (Çok Biçimlilik)', en: 'Polymorphism' },
  'Arrays (array module)': { tr: 'Arrays (Diziler)', en: 'Arrays (array module)' },
  'Dates (datetime module)': { tr: 'Tarihler (datetime)', en: 'Dates (datetime module)' },
  'Math (math module)': { tr: 'Matematik (math)', en: 'Math (math module)' },
  'PIP — Python Package Manager': { tr: 'PIP Paket Yöneticisi', en: 'PIP — Python Package Manager' },
  'User Input': { tr: 'Kullanıcı Girdisi (User Input)', en: 'User Input' },
  'String Formatting': { tr: 'String Formatlama', en: 'String Formatting' },
  'File Handling': { tr: 'Dosya Yönetimi (File Handling)', en: 'File Handling' }
};

// "Önce Tahmin Et" referans blokları — bu dosyada blocks composition satırlarına
// (translateBlocks([...]) çağrıları, ~11354-11370 civarı) dizi elemanı olarak
// eklenir; base section array'lerine (sections/trSections) DOKUNULMAZ (slice
// offsetlerini kırar). Her obje tek `{tr,en}` alanlı bilingual sabit; hem EN hem
// TR composition satırında AYNI referansla kullanılır.
const predPyIsVsEquals = {
  type: 'prediction',
  id: 'py-is-vs-eq-pred',
  xpReward: 15,
  relatedTopicId: 'python-operators',
  prompt: {
    tr: 'İçerikleri AYNI olan iki liste. `==` ve `is` ikisi de `True` mu döner?',
    en: 'Two lists with the SAME content. Do both `==` and `is` return `True`?',
  },
  code: `original = [1, 2, 3]
copy = original.copy()

print(original == copy)
print(original is copy)`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: 'True, True', en: 'True, True' }, why: {
      tr: '`==` içerik karşılaştırır, evet True — ama `is` KİMLİK (aynı nesne mi?) sorar, o farklı sonuç verir.',
      en: '`==` compares content, so True — but `is` asks IDENTITY (same object?), which gives a different answer.' } },
    { id: 'b', label: { tr: 'True, False', en: 'True, False' }, correct: true },
    { id: 'c', label: { tr: 'False, False', en: 'False, False' }, why: {
      tr: 'İçerikler birebir aynı ([1,2,3] == [1,2,3]) — `==` bunu True olarak görür.',
      en: 'The contents are identical ([1,2,3] == [1,2,3]) — `==` sees that as True.' } },
    { id: 'd', label: { tr: 'False, True', en: 'False, True' }, why: {
      tr: '`.copy()` YENİ bir liste nesnesi üretir — `original` ve `copy` aynı bellek adresini paylaşmaz, `is` bu yüzden False döner.',
      en: '`.copy()` produces a NEW list object — `original` and `copy` do not share the same memory address, so `is` returns False.' } },
  ],
  output: 'True\nFalse',
  reveal: {
    tr: '`==` DEĞER eşitliğini sorar: "içerikleri aynı mı?" — `[1,2,3] == [1,2,3]` her zaman `True`. `is` ise KİMLİK eşitliğini sorar: "aynı bellek nesnesi mi?" — `.copy()` orijinalin bağımsız bir kopyasını (yeni nesne) yarattığı için `original is copy` `False` döner, içerikleri birebir aynı olsa bile. Java analojisi: Python\'daki `==` Java\'daki `.equals()`\'e, Python\'daki `is` ise Java\'daki `==` (referans karşılaştırması)\'na karşılık gelir — isimler ters gibi görünse de mantık aynı. QA otomasyonunda bu ayrım kritik: `if response.json() is expected_dict` yazan biri neredeyse HER ZAMAN `False` alır çünkü iki ayrı dict nesnesi asla aynı kimliğe sahip olmaz — doğru kontrol `==`dir. `is` sadece `None`, `True`, `False` gibi tekil (singleton) değerler için kullanılmalıdır.',
    en: '`==` asks about VALUE equality: "is the content the same?" — `[1,2,3] == [1,2,3]` is always `True`. `is` asks about IDENTITY: "is it the same object in memory?" — since `.copy()` creates an independent copy (a new object), `original is copy` is `False`, even with identical content. Java analogy: Python\'s `==` maps to Java\'s `.equals()`, and Python\'s `is` maps to Java\'s `==` (reference comparison) — the names look swapped but the logic matches. This distinction is critical in QA automation: writing `if response.json() is expected_dict` will ALMOST ALWAYS return `False` because two separate dict objects never share identity — the correct check is `==`. Reserve `is` for singleton values like `None`, `True`, `False`.',
  },
}

const predPyMutableDefaultArg = {
  type: 'prediction',
  id: 'py-mutable-default-arg-pred',
  xpReward: 15,
  relatedTopicId: 'python-functions',
  prompt: {
    tr: 'Bu fonksiyon İKİ KEZ çağrılıyor. İkinci çağrının çıktısı ne olur?',
    en: 'This function is called TWICE. What does the second call print?',
  },
  code: `def add_case(case, cases=[]):
    cases.append(case)
    return cases

print(add_case("login_test"))
print(add_case("logout_test"))`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: "['logout_test']", en: "['logout_test']" }, why: {
      tr: 'Bu, `cases=[]`\'in HER çağrıda sıfırdan oluştuğu varsayımıyla doğru olurdu — ama Python öyle çalışmaz.',
      en: 'This would be correct if `cases=[]` were recreated fresh on EVERY call — but Python does not work that way.' } },
    { id: 'b', label: { tr: "['login_test', 'logout_test']", en: "['login_test', 'logout_test']" }, correct: true },
    { id: 'c', label: { tr: 'TypeError fırlatılır', en: 'TypeError is raised' }, why: {
      tr: 'Kod tamamen geçerli — sadece BEKLENMEDİK, sinsi bir davranış üretir, hata değil.',
      en: 'The code is entirely valid — it just produces unexpected, sneaky behavior, not an error.' } },
    { id: 'd', label: { tr: "['logout_test', 'login_test'] (ters sıra)", en: "['logout_test', 'login_test'] (reversed)" }, why: {
      tr: 'append() sıralı ekler — sıra karışmaz, sadece BİRİKİR.',
      en: 'append() adds in order — order does not scramble, it just ACCUMULATES.' } },
  ],
  output: "['login_test']\n['login_test', 'logout_test']",
  reveal: {
    tr: 'Python\'da `def` bir bildirim değil, ÇALIŞAN bir ifadedir: varsayılan değerler (`cases=[]`) fonksiyon TANIMLANDIĞI anda BİR KEZ hesaplanır ve fonksiyon nesnesine iliştirilir — her ÇAĞRIDA yeniden oluşmaz. Yani `cases=[]` ile oluşan liste, TÜM çağrılar arasında PAYLAŞILAN tek bir nesnedir. İlk çağrı ("login_test") o paylaşılan listeye ekler → `[\'login_test\']`. İkinci çağrı ("logout_test") AYNI listeye ekler (yeni boş liste DEĞİL) → `[\'login_test\', \'logout_test\']`. Java\'da bu sorun hiç YOKTUR çünkü varsayılan parametre değerleri her çağrıda yeniden değerlendirilir. Düzeltme: `cases=None` yaz, fonksiyon içinde `if cases is None: cases = []` ile HER çağrıda taze bir liste oluştur. QA\'da bu tuzak, tek başına geçen testlerin suite ile birlikte koştuğunda kırılmasının klasik nedenidir — "test sırası bozuk" sanılır ama aslında paylaşılan mutable default, bir testin verisini diğerine sızdırır.',
    en: 'In Python, `def` is not a declaration, it is a RUNNING statement: default values (`cases=[]`) are evaluated ONCE, at the moment the function is DEFINED, and attached to the function object — they are not recreated on every CALL. So the list created by `cases=[]` is a single object SHARED across all calls. The first call ("login_test") appends to that shared list → `[\'login_test\']`. The second call ("logout_test") appends to the SAME list (not a fresh empty one) → `[\'login_test\', \'logout_test\']`. Java has NO such problem because default parameter values are re-evaluated on every call. The fix: use `cases=None`, then inside the function do `if cases is None: cases = []` to build a fresh list on EVERY call. In QA this trap is the classic reason tests that pass individually break when run with the full suite — it looks like "broken test ordering" but is actually a shared mutable default leaking one test\'s data into the next.',
  },
}

const predPyFloatPrecision = {
  type: 'prediction',
  id: 'py-float-precision-pred',
  xpReward: 15,
  relatedTopicId: 'python-data-types',
  prompt: {
    tr: 'Bu karşılaştırma `True` mu `False` mu döner?',
    en: 'Does this comparison return `True` or `False`?',
  },
  code: `result = 0.1 + 0.2
print(result == 0.3)`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: 'True', en: 'True' }, why: {
      tr: 'Matematiksel olarak 0.1 + 0.2 = 0.3 gibi görünür — ama ikili (binary) floating-point gösterimde bu tam olarak doğru değildir.',
      en: 'Mathematically 0.1 + 0.2 looks like 0.3 — but in binary floating-point representation it is not exactly true.' } },
    { id: 'b', label: { tr: 'False', en: 'False' }, correct: true },
    { id: 'c', label: { tr: 'TypeError fırlatılır', en: 'TypeError is raised' }, why: {
      tr: 'Float karşılaştırması tamamen geçerli Python kodudur — hata fırlatmaz, sadece beklenmeyen bir sonuç üretir.',
      en: 'Comparing floats is perfectly valid Python — it does not raise an error, it just produces a surprising result.' } },
    { id: 'd', label: { tr: "'0.1' + '0.2' gibi string birleştirir", en: "Concatenates like '0.1' + '0.2'" }, why: {
      tr: '0.1 ve 0.2 float\'tır, string değil — `+` burada aritmetik toplamadır.',
      en: '0.1 and 0.2 are floats, not strings — `+` here is arithmetic addition.' } },
  ],
  output: 'False',
  reveal: {
    tr: 'Ondalıklı sayılar bilgisayarda ikili (binary) tabanda saklanır ve `0.1` ile `0.2` gibi ondalık kesirlerin çoğu ikili tabanda TAM olarak temsil edilemez (tıpkı 1/3\'ün ondalık tabanda 0.333... diye sonsuza gitmesi gibi). `0.1 + 0.2` gerçekte `0.30000000000000004` gibi ÇOK KÜÇÜK bir hata payıyla sonuçlanır — bu Python\'a özgü değildir, IEEE 754 floating-point standardını kullanan HER dilde (Java, JavaScript, C++ dahil) aynı şey olur. QA otomasyonunda bu, "rastgele" görünen ama HER ZAMAN aynı sebepten kaynaklanan klasik bir flaky test kalıbıdır: bir toplam/ortalama testi `assert total == 0.3` diye doğrudan eşitlik kontrolü yaparsa arada bir (ya da hep) patlar. Doğru yaklaşım: `math.isclose(result, 0.3)` gibi bir TOLERANS (epsilon) ile karşılaştırma yapmak — hiçbir zaman float\'ları `==` ile doğrudan karşılaştırma.',
    en: 'Decimal numbers are stored in binary on a computer, and most decimal fractions like `0.1` and `0.2` cannot be represented EXACTLY in binary (just like 1/3 goes on forever as 0.333... in decimal). `0.1 + 0.2` actually results in a TINY error like `0.30000000000000004` — this is not Python-specific, it happens in EVERY language using the IEEE 754 floating-point standard (including Java, JavaScript, C++). In QA automation this is a classic flaky-test pattern that looks "random" but always stems from the exact same cause: a sum/average test that does a direct equality check like `assert total == 0.3` will fail intermittently (or always). The correct approach: compare with a TOLERANCE (epsilon), like `math.isclose(result, 0.3)` — never compare floats directly with `==`.',
  },
}

// Görev S2 — code-trace + heap-stack referansları (feedback #2/#3/#4). Aynı
// composition-injection kuralı geçerli: base sections/trSections'a DOKUNULMAZ,
// translateBlocks([...]) satırlarına eklenir.
const tracePyForLoop = {
  type: 'code-trace',
  title: { tr: 'for Döngüsü Adım Adım — Toplam Hesaplama', en: 'for Loop Step by Step — Computing a Sum' },
  code: `durations = [120, 340, 90]
total = 0
for d in durations:
    total += d
print(total)`,
  codeLanguage: 'python',
  steps: [
    { line: 1, vars: { durations: '[120, 340, 90]' }, output: '', note: { tr: '`durations` listesi belleğe yazılır — 3 eleman.', en: 'The `durations` list is created in memory — 3 elements.' } },
    { line: 2, vars: { durations: '[120, 340, 90]', total: '0' }, output: '', note: { tr: '`total` sıfırdan başlatılır.', en: '`total` is initialized to 0.' } },
    { line: 3, vars: { durations: '[120, 340, 90]', total: '0', d: '120' }, output: '', note: { tr: '`for d in durations` listenin İLK elemanını `d`\'ye atar — Java\'daki `for (int x : list)` ile birebir aynı mantık.', en: '`for d in durations` binds `d` to the FIRST element — exactly like Java\'s `for (int x : list)`.' } },
    { line: 4, vars: { durations: '[120, 340, 90]', total: '120', d: '120' }, output: '', note: { tr: '`total += d` → total = 0 + 120 = 120.', en: '`total += d` → total = 0 + 120 = 120.' } },
    { line: 3, vars: { durations: '[120, 340, 90]', total: '120', d: '340' }, output: '', note: { tr: 'Döngü ikinci elemana geçer: `d = 340`.', en: 'The loop moves to the second element: `d = 340`.' } },
    { line: 4, vars: { durations: '[120, 340, 90]', total: '460', d: '340' }, output: '', note: { tr: '`total += d` → total = 120 + 340 = 460.', en: '`total += d` → total = 120 + 340 = 460.' } },
    { line: 3, vars: { durations: '[120, 340, 90]', total: '460', d: '90' }, output: '', note: { tr: 'Döngü üçüncü (son) elemana geçer: `d = 90`.', en: 'The loop moves to the third (last) element: `d = 90`.' } },
    { line: 4, vars: { durations: '[120, 340, 90]', total: '550', d: '90' }, output: '', note: { tr: '`total += d` → total = 460 + 90 = 550.', en: '`total += d` → total = 460 + 90 = 550.' } },
    { line: 5, vars: { durations: '[120, 340, 90]', total: '550', d: '—' }, output: '550', note: { tr: 'Liste tükendi, döngü biter, `total` = 550 yazdırılır. Python\'da `d` döngü sonrasında da erişilebilir kalır (Java\'nın aksine — Java\'da for-each değişkeni bloktan çıkınca kapsam dışına çıkar).', en: 'The list is exhausted, the loop ends, `total` = 550 is printed. In Python, `d` remains accessible after the loop (unlike Java — Java\'s for-each variable goes out of scope when the block ends).' } },
  ],
}

const heapStackPyMutableDefault = {
  type: 'heap-stack',
  title: { tr: 'Mutable Default Argument — Heap\'te Paylaşılan Liste', en: 'Mutable Default Argument — A Shared List on the Heap' },
  code: `def add_case(case, cases=[]):
    cases.append(case)
    return cases

r1 = add_case("login_test")
r2 = add_case("logout_test")`,
  codeLanguage: 'python',
  steps: [
    {
      line: 1,
      note: { tr: '`def` çalıştırıldığında `cases=[]` varsayılanı BİR KEZ değerlendirilir ve Heap\'te TEK bir liste nesnesi (`defaultList`) oluşur — fonksiyon nesnesine iliştirilir.', en: 'When `def` runs, the `cases=[]` default is evaluated ONCE, creating a SINGLE list object (`defaultList`) on the Heap — attached to the function object.' },
      stack: [],
      heap: [{ id: 'defaultList', type: 'list', fields: { items: '[]' } }],
    },
    {
      line: 5,
      note: { tr: '`add_case("login_test")` çağrılır. `case` yerel değişkeni "login_test"\'i tutar; `cases` parametresi verilmediği için Heap\'teki PAYLAŞIMLI `defaultList`\'e referans olur.', en: '`add_case("login_test")` is called. Local `case` holds "login_test"; since `cases` was not provided, it references the SHARED `defaultList` on the Heap.' },
      stack: [{ name: 'case', value: '"login_test"', kind: 'primitive' }, { name: 'cases', ref: 'defaultList', kind: 'ref' }],
      heap: [{ id: 'defaultList', type: 'list', fields: { items: '["login_test"]' } }],
    },
    {
      line: 5,
      note: { tr: '`r1 = add_case(...)` sonucu `r1` de AYNI `defaultList` nesnesine işaret eder. Fonksiyon çağrısı biter, yerel `case`/`cases` kapsam dışına çıkar — ama Heap\'teki nesne YAŞAMAYA devam eder (fonksiyona iliştirili).', en: '`r1 = add_case(...)` makes `r1` point to that SAME `defaultList` object too. The call ends, local `case`/`cases` go out of scope — but the Heap object KEEPS LIVING (attached to the function).' },
      stack: [{ name: 'r1', ref: 'defaultList', kind: 'ref' }],
      heap: [{ id: 'defaultList', type: 'list', fields: { items: '["login_test"]' } }],
    },
    {
      line: 6,
      note: { tr: '`add_case("logout_test")` TEKRAR çağrılır. `cases` yine AYNI `defaultList`\'e bağlanır — YENİ bir liste OLUŞMAZ, çünkü varsayılan değer sadece `def` anında bir kez hesaplanmıştı.', en: '`add_case("logout_test")` is called AGAIN. `cases` binds to that SAME `defaultList` once more — NO new list is created, because the default was only computed once, at `def` time.' },
      stack: [{ name: 'r1', ref: 'defaultList', kind: 'ref' }, { name: 'case', value: '"logout_test"', kind: 'primitive' }, { name: 'cases', ref: 'defaultList', kind: 'ref' }],
      heap: [{ id: 'defaultList', type: 'list', fields: { items: '["login_test"]' } }],
    },
    {
      line: 2,
      note: { tr: '`cases.append(case)` `defaultList`\'e "logout_test" ekler. `r1` de AYNI nesneyi gösterdiği için, `r1` artık ["login_test", "logout_test"] görünür — `r1`\'e hiç dokunulmadığı hâlde İÇERİĞİ DEĞİŞTİ!', en: '`cases.append(case)` adds "logout_test" to `defaultList`. Since `r1` points to that SAME object, `r1` now shows ["login_test", "logout_test"] — its CONTENT changed even though `r1` was never touched again!' },
      stack: [{ name: 'r1', ref: 'defaultList', kind: 'ref' }, { name: 'r2', ref: 'defaultList', kind: 'ref' }],
      heap: [{ id: 'defaultList', type: 'list', fields: { items: '["login_test", "logout_test"]' } }],
    },
  ],
}

// "1, 1.0 ve True ayrı dict anahtarı mı?" — HAYIR. Üçü de eşit (==) ve aynı hash'e
// sahip → dict için AYNI anahtar; değer ezilir, anahtar ilk hâliyle kalır.
const predPyDictIntFloatKey = {
  type: 'prediction',
  id: 'py-dict-int-float-key-pred',
  xpReward: 15,
  relatedTopicId: 'py-sets-dicts',
  prompt: {
    tr: 'Bu kodun çıktısı ne olur? `1`, `1.0` ve `True` ayrı ayrı anahtar mı olur?',
    en: 'What does this print? Do `1`, `1.0`, and `True` become separate keys?',
  },
  code: `d = {1: "a"}
d[1.0] = "b"
d[True] = "c"
print(d)`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: "{1: 'a', 1.0: 'b', True: 'c'}", en: "{1: 'a', 1.0: 'b', True: 'c'}" }, why: {
      tr: '`1`, `1.0` ve `True` Python\'da birbirine EŞİTTİR ve aynı hash\'e sahiptir — dict için üçü de tek anahtardır, üç ayrı değil.',
      en: '`1`, `1.0`, and `True` are EQUAL in Python and share the same hash — for a dict they are a single key, not three separate ones.' } },
    { id: 'b', label: { tr: "{1: 'c'}", en: "{1: 'c'}" }, correct: true },
    { id: 'c', label: { tr: "{1: 'a'}", en: "{1: 'a'}" }, why: {
      tr: 'Sonraki atamalar aynı anahtarı EZER — değer "a"\'da kalmaz, en son yazılan "c" olur.',
      en: 'The later assignments OVERWRITE the same key — the value does not stay "a", it becomes the last written, "c".' } },
    { id: 'd', label: { tr: 'Hata: karışık anahtar tipleri', en: 'Error: mixed key types' }, why: {
      tr: 'Dict farklı tipte anahtarları rahatça kabul eder — burada zaten hepsi eşit olduğu için tek anahtara iner, hata yok.',
      en: 'A dict happily accepts keys of different types — and here they are all equal anyway, so they collapse to one key; no error.' } },
  ],
  output: "{1: 'c'}",
  reveal: {
    tr: 'Python\'da dict anahtarları KİMLİĞE (identity) değil, hash + eşitliğe (`==`) göre karşılaştırılır. `1 == 1.0` `True`\'dur ve `hash(1) == hash(1.0)`; ayrıca `bool`, `int`\'in bir alt sınıfı olduğu için `True == 1` ve `hash(True) == hash(1)`\'dir. Yani `1`, `1.0` ve `True` dict açısından AYNI anahtardır. `d[1.0] = "b"` mevcut `1` anahtarının değerini "b" yapar, `d[True] = "c"` yine aynı anahtarı "c" yapar — sonuçta tek bir giriş kalır ve ilk yazılan anahtar gösterimi (`1`) korunurken değer en son yazılan "c" olur: `{1: \'c\'}`. Bu, sık şaşırtan bir davranıştır. QA otomasyonunda bir sonuç sözlüğünde HTTP durum kodlarını `200` (int) ve `True` (bir bayrak) gibi değerleri anahtar olarak karıştırırsan, beklemediğin şekilde birbirini ezebilirler ve veri sessizce kaybolur. Java analojisi: Java\'da `HashMap<Object,String>` içinde `Integer 1`, `Double 1.0` ve `Boolean.TRUE` AYRI anahtarlardır (çünkü `equals` farklı tipler için `false` döner) — Python\'ın sayısal eşitliği burada Java\'dan ayrışır.',
    en: 'In Python, dict keys are compared not by IDENTITY but by hash + equality (`==`). `1 == 1.0` is `True` and `hash(1) == hash(1.0)`; also, since `bool` is a subclass of `int`, `True == 1` and `hash(True) == hash(1)`. So `1`, `1.0`, and `True` are the SAME key as far as the dict is concerned. `d[1.0] = "b"` sets the value of the existing `1` key to "b", and `d[True] = "c"` sets that same key to "c" — leaving a single entry, where the first-written key representation (`1`) is kept while the value is the last written, "c": `{1: \'c\'}`. This is a frequently surprising behavior. In QA automation, if you mix keys like `200` (int) and `True` (a flag) in a results dict, they can overwrite each other unexpectedly and data is silently lost. Java analogy: in Java a `HashMap<Object,String>` treats `Integer 1`, `Double 1.0`, and `Boolean.TRUE` as SEPARATE keys (because `equals` returns `false` across different types) — Python\'s numeric equality diverges from Java here.',
  },
}

// "Class seviyesindeki liste her instance'a ayrı mı?" — HAYIR. Class değişkeni TÜM
// instance'larda PAYLAŞILIR; birinden append edince ötekilerde de görünür.
const predPyClassVarShared = {
  type: 'prediction',
  id: 'py-class-var-shared-pred',
  xpReward: 15,
  relatedTopicId: 'py-classes-oop',
  prompt: {
    tr: 'Bu kod ne yazar? `items` her nesnede ayrı bir liste mi?',
    en: 'What does this print? Is `items` a separate list per object?',
  },
  code: `class Cart:
    items = []
    def add(self, x):
        self.items.append(x)

a = Cart()
b = Cart()
a.add("apple")
print(b.items)`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: '[] (b kendi listesine sahip)', en: '[] (b has its own list)' }, why: {
      tr: '`items` class seviyesinde tanımlı — her instance\'a kopyalanmaz, hepsi AYNI listeyi paylaşır.',
      en: '`items` is defined at the class level — it is not copied per instance; they all share the SAME list.' } },
    { id: 'b', label: { tr: "['apple']", en: "['apple']" }, correct: true },
    { id: 'c', label: { tr: 'Hata: b\'ye hiç ekleme yapılmadı', en: 'Error: nothing was added to b' }, why: {
      tr: 'Hata yok — `a.add` ile eklenen öğe paylaşılan listede olduğu için `b.items` üzerinden de görünür.',
      en: 'No error — the item added via `a.add` is in the shared list, so it is visible through `b.items` too.' } },
    { id: 'd', label: { tr: "['apple', 'apple']", en: "['apple', 'apple']" }, why: {
      tr: '`add` yalnızca bir kez, `a` üzerinden çağrıldı — liste paylaşılsa da öğe tek eklenir.',
      en: '`add` was called only once, via `a` — even though the list is shared, the item is added just once.' } },
  ],
  output: "['apple']",
  reveal: {
    tr: 'Bir class gövdesinde doğrudan tanımlanan `items = []` bir CLASS değişkenidir (class attribute) — o class\'ın TÜM instance\'ları tarafından PAYLAŞILAN tek bir liste nesnesidir, her nesne için ayrı yaratılmaz. `a.add("apple")` çağrıldığında `self.items.append(...)` bu tek paylaşımlı listeyi değiştirir; `b` de aynı listeyi işaret ettiği için `b.items` artık `[\'apple\']` görünür — `b`\'ye hiç dokunmadın ama içeriği değişti. Bu, mutable default argument tuzağının (bkz. o prediction) class hâlidir. Doğru yol: değiştirilebilir (mutable) durumu `__init__` içinde INSTANCE değişkeni olarak tanımlamaktır: `def __init__(self): self.items = []` — böylece her nesne kendi listesini alır. (Not: `int`/`str` gibi immutable class değişkenlerinde bu tuzak görünmez çünkü onları "değiştirmek" aslında instance\'a yeni bir değişken atar.) QA otomasyonunda bu, bir Page Object veya test-veri sınıfında paylaşılan mutable durum tutmanın neden tehlikeli olduğunu gösterir: bir testin biriktirdiği veri diğer testlere sızar ve sıraya bağlı, tekrarı zor flaky hatalara yol açar. Java analojisi: `static List<String> items = new ArrayList<>()` alanı gibidir — instance değil, class düzeyinde paylaşılır; instance başına ayrı istiyorsan `static` olmayan bir alan + constructor\'da başlatma gerekir.',
    en: 'An `items = []` defined directly in a class body is a CLASS variable (class attribute) — a single list object SHARED by ALL instances of that class, not created separately per object. When `a.add("apple")` is called, `self.items.append(...)` mutates this one shared list; since `b` points to the same list, `b.items` now shows `[\'apple\']` — you never touched `b` but its content changed. This is the class-level version of the mutable default argument trap (see that prediction). The correct way is to define mutable state as an INSTANCE variable inside `__init__`: `def __init__(self): self.items = []` — so each object gets its own list. (Note: with immutable class variables like `int`/`str` this trap is invisible, because "changing" them actually assigns a new variable on the instance.) In QA automation this shows why holding shared mutable state in a Page Object or test-data class is dangerous: data accumulated by one test leaks into others, causing order-dependent, hard-to-reproduce flaky failures. Java analogy: it is like a `static List<String> items = new ArrayList<>()` field — shared at the class level, not per instance; if you want per-instance you need a non-static field initialized in the constructor.',
  },
}

// "Fonksiyon içinde bir global'i önce okuyup sonra atarsan?" — UnboundLocalError.
// Atama, ismi TÜM fonksiyon boyunca local yapar; atamadan önceki okuma patlar.
const predPyUnboundLocal = {
  type: 'prediction',
  id: 'py-unbound-local-pred',
  xpReward: 15,
  relatedTopicId: 'py-scope-modules',
  prompt: {
    tr: 'Bu kod ne yapar? Fonksiyon global `count`\'u önce yazdırıp sonra ona atama yapıyor.',
    en: 'What does this code do? The function prints the global `count`, then assigns to it.',
  },
  code: `count = 10

def increment():
    print(count)
    count = count + 1

increment()`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: '10 yazdırır, sonra global 11 olur', en: 'Prints 10, then the global becomes 11' }, why: {
      tr: 'Fonksiyon içinde `count`\'a atama olduğu için `count` TÜM fonksiyonda local sayılır — global\'e hiç erişilmez.',
      en: 'Because `count` is assigned inside the function, `count` is treated as local throughout — the global is never accessed.' } },
    { id: 'b', label: { tr: 'UnboundLocalError fırlatır', en: 'Throws UnboundLocalError' }, correct: true },
    { id: 'c', label: { tr: '11 yazdırır', en: 'Prints 11' }, why: {
      tr: '`print(count)` satırı, henüz atanmamış LOCAL `count`\'a baktığı için çalışamadan hata fırlar.',
      en: 'The `print(count)` line refers to the not-yet-assigned LOCAL `count`, so it errors before running.' } },
    { id: 'd', label: { tr: '10 yazdırır, global 10 kalır', en: 'Prints 10, global stays 10' }, why: {
      tr: 'Fonksiyon en baştaki `print`\'te bile çökeceği için hiçbir şey yazdıramaz.',
      en: 'The function crashes even at the first `print`, so it prints nothing at all.' } },
  ],
  output: "UnboundLocalError: local variable 'count' referenced before assignment",
  reveal: {
    tr: 'Python bir fonksiyonu derlerken, gövdesinde bir isme ATAMA yapılıp yapılmadığına bakar. `count = count + 1` satırı `count`\'a atama yaptığı için Python `count`\'u fonksiyonun TAMAMINDA yerel (local) bir değişken olarak işaretler — sadece atamadan sonra değil, ilk satırdan itibaren. Bu yüzden `print(count)` satırı çalıştığında, yerel `count`\'a HENÜZ bir değer atanmamıştır ve Python global `count = 10`\'a düşmek yerine `UnboundLocalError: local variable referenced before assignment` fırlatır. Yani fonksiyon 10 bile yazdıramaz. Bunu düzeltmenin yolları: (1) global\'i değiştireceğini açıkça bildirmek için fonksiyon başına `global count` eklemek; (2) daha temizi, global\'i hiç değiştirmeyip değeri parametre olarak alıp yeni değeri `return` etmek (`def increment(c): return c + 1`). QA otomasyonunda bu tuzak, test durumunu global bir sayaçla takip etmeye çalışırken sık görülür ve testin beklenmedik yerde çökmesine yol açar; global durum yerine fonksiyonlara veri geçirmek her zaman daha güvenlidir. Java analojisi: Java\'da bir metot, sınıf alanı (`this.count`) ile aynı isimli bir yerel değişkeni gölgeleyebilir ama okuma/yazma karışıklığı derleme zamanında farklıdır — Python\'ın "atama ismi baştan local yapar" kuralı Java\'da yoktur.',
    en: 'When Python compiles a function, it checks whether a name is ASSIGNED anywhere in its body. Because the line `count = count + 1` assigns to `count`, Python marks `count` as a local variable for the ENTIRE function — not just after the assignment, but from the first line. So when `print(count)` runs, the local `count` has NOT been assigned a value yet, and instead of falling back to the global `count = 10`, Python throws `UnboundLocalError: local variable referenced before assignment`. So the function cannot even print 10. Ways to fix it: (1) add `global count` at the top of the function to explicitly declare you will modify the global; (2) more cleanly, do not modify the global at all — take the value as a parameter and `return` the new value (`def increment(c): return c + 1`). In QA automation this trap is common when trying to track test state with a global counter and causes the test to crash unexpectedly; passing data into functions instead of using global state is always safer. Java analogy: in Java a method can shadow a field (`this.count`) with a same-named local variable, but the read/write confusion is different at compile time — Python\'s "an assignment makes the name local from the start" rule does not exist in Java.',
  },
}

// `b = a` referans kopyalar, `a[:]` gerçek (shallow) kopya yaratır. Bir listeyi
// iki değişkene atayıp birinden değiştirdiğinde ötekinin de değişmesi — QA'da en
// sık aliasing bug'ı. Slice (`[:]`) bunu neden çözer, Heap'te görünür kılar.
const heapStackPyListCopy = {
  type: 'heap-stack',
  title: { tr: 'b = a mı, b = a[:] mi? — Referans vs Kopya', en: 'b = a or b = a[:]? — Reference vs Copy' },
  code: `a = [1, 2]
b = a
c = a[:]
b.append(3)`,
  codeLanguage: 'python',
  steps: [
    {
      line: 1,
      note: { tr: '`a = [1, 2]` Heap\'te bir liste nesnesi (`list1`) yaratır; `a` onu işaret eder. Python\'da her liste Heap\'te yaşar, değişken sadece adresi tutar (Java\'daki referans gibi).', en: '`a = [1, 2]` creates a list object (`list1`) on the Heap; `a` points to it. In Python every list lives on the Heap, and the variable only holds the address (like a reference in Java).' },
      stack: [{ name: 'a', ref: 'list1', kind: 'ref' }],
      heap: [{ id: 'list1', type: 'list', fields: { items: '[1, 2]' } }],
    },
    {
      line: 2,
      note: { tr: '`b = a` yeni liste YARATMAZ — sadece referansı kopyalar. `a` ve `b` artık AYNI `list1` nesnesini işaret eder (aliasing).', en: '`b = a` does NOT create a new list — it only copies the reference. `a` and `b` now point to the SAME `list1` object (aliasing).' },
      stack: [{ name: 'a', ref: 'list1', kind: 'ref' }, { name: 'b', ref: 'list1', kind: 'ref' }],
      heap: [{ id: 'list1', type: 'list', fields: { items: '[1, 2]' } }],
    },
    {
      line: 3,
      note: { tr: '`c = a[:]` slice, Heap\'te YENİ ve AYRI bir liste (`list2`) yaratır — içeriği kopyalanır. `c` bu bağımsız kopyayı işaret eder; `a`/`b` ile bağı yoktur.', en: '`c = a[:]` slicing creates a NEW, SEPARATE list (`list2`) on the Heap — its contents are copied. `c` points to this independent copy; it has no link to `a`/`b`.' },
      stack: [{ name: 'a', ref: 'list1', kind: 'ref' }, { name: 'b', ref: 'list1', kind: 'ref' }, { name: 'c', ref: 'list2', kind: 'ref' }],
      heap: [{ id: 'list1', type: 'list', fields: { items: '[1, 2]' } }, { id: 'list2', type: 'list', fields: { items: '[1, 2]' } }],
    },
    {
      line: 4,
      note: { tr: '`b.append(3)` `list1`\'i değiştirir. `a` da AYNI nesneyi gösterdiği için `a` artık `[1, 2, 3]` — `a`\'ya hiç dokunmadın ama içeriği değişti! `c` (list2) gerçek kopya olduğu için hâlâ `[1, 2]`. Kopya gerektiğinde `a[:]` (veya `list(a)`, `a.copy()`) kullan.', en: '`b.append(3)` mutates `list1`. Since `a` points to the SAME object, `a` is now `[1, 2, 3]` — you never touched `a` but its content changed! `c` (list2) is a real copy, so it stays `[1, 2]`. When you need a copy, use `a[:]` (or `list(a)`, `a.copy()`).' },
      stack: [{ name: 'a', ref: 'list1', kind: 'ref' }, { name: 'b', ref: 'list1', kind: 'ref' }, { name: 'c', ref: 'list2', kind: 'ref' }],
      heap: [{ id: 'list1', type: 'list', fields: { items: '[1, 2, 3]' } }, { id: 'list2', type: 'list', fields: { items: '[1, 2]' } }],
    },
  ],
}

// "[[0]] * 3 üç bağımsız liste mi yaratır?" — HAYIR. Çarpım iç listenin
// REFERANSINI 3 kez kopyalar; hepsi AYNI listeyi işaret eder. Birine append
// edince üçü birden değişir. Python'un en klasik "paylaşılan iç liste" tuzağı.
const predPyListMultiplication = {
  type: 'prediction',
  id: 'py-list-multiplication-pred',
  xpReward: 15,
  relatedTopicId: 'py-lists-tuples',
  prompt: {
    tr: 'Bu kodun çıktısı ne olur? `[[0]] * 3` üç ayrı iç liste mi yaratır?',
    en: 'What does this print? Does `[[0]] * 3` create three separate inner lists?',
  },
  code: `grid = [[0]] * 3
grid[0].append(9)
print(grid)`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: '[[0, 9], [0], [0]]', en: '[[0, 9], [0], [0]]' }, why: {
      tr: 'Bu, üç iç listenin BAĞIMSIZ olduğunu varsayar — ama `* 3` yeni liste yaratmaz, AYNI listenin referansını 3 kez koyar.',
      en: 'This assumes the three inner lists are INDEPENDENT — but `* 3` creates no new lists, it places the SAME list\'s reference 3 times.' } },
    { id: 'b', label: { tr: '[[0, 9], [0, 9], [0, 9]]', en: '[[0, 9], [0, 9], [0, 9]]' }, correct: true },
    { id: 'c', label: { tr: '[[9], [0], [0]]', en: '[[9], [0], [0]]' }, why: {
      tr: '`append` mevcut `[0]`\'a ekler, üzerine yazmaz — ve üç konum da aynı listeyi paylaştığı için hepsi `[0, 9]` olur.',
      en: '`append` adds to the existing `[0]`, it does not overwrite — and since all three slots share the same list, they all become `[0, 9]`.' } },
    { id: 'd', label: { tr: 'Hata verir', en: 'It raises an error' }, why: {
      tr: '`[[0]] * 3` tamamen geçerli Python\'dır — hata yok, sadece beklenmedik paylaşımlı davranış.',
      en: '`[[0]] * 3` is perfectly valid Python — no error, just surprising shared behavior.' } },
  ],
  output: '[[0, 9], [0, 9], [0, 9]]',
  reveal: {
    tr: '`[[0]] * 3` dıştaki listeyi 3 elemanlı yapar ama iç listeyi KOPYALAMAZ — sadece TEK bir `[0]` nesnesinin referansını üç konuma da yerleştirir. Yani `grid[0]`, `grid[1]` ve `grid[2]` bellekte AYNI liste nesnesini işaret eder (aliasing). Bu yüzden `grid[0].append(9)` o tek listeyi değiştirir ve üç konum da aynı nesneyi gösterdiği için çıktı `[[0, 9], [0, 9], [0, 9]]` olur — sadece birine ekledin ama üçü birden değişti! Bağımsız iç listeler istiyorsan liste kavraması (list comprehension) kullanmalısın: `[[0] for _ in range(3)]` — bu her tur YENİ bir liste yaratır. QA otomasyonunda bu tuzak, test verisi matrisleri veya "her test için ayrı config" kurarken sinsi bug\'lara yol açar: `[default_config] * n` ile n kopya sandığın şey aslında tek paylaşımlı config\'tir; bir testte yaptığın değişiklik diğer tüm testlere sızar (flaky, sıraya bağlı hatalar). Java analojisi: `Arrays.fill(row, sharedList)` ile aynı liste referansını her hücreye koymak gibi — yeni nesne yaratmak için her hücrede `new ArrayList<>()` gerekir.',
    en: '`[[0]] * 3` makes the outer list 3 elements long but does NOT copy the inner list — it places the reference of a SINGLE `[0]` object into all three slots. So `grid[0]`, `grid[1]`, and `grid[2]` point to the SAME list object in memory (aliasing). That is why `grid[0].append(9)` mutates that one list, and since all three slots show the same object, the output is `[[0, 9], [0, 9], [0, 9]]` — you appended to only one but all three changed! If you want independent inner lists you must use a list comprehension: `[[0] for _ in range(3)]` — which creates a NEW list each iteration. In QA automation this trap causes sneaky bugs when building test-data matrices or "separate config per test": what you think is n copies via `[default_config] * n` is actually one shared config; a change in one test leaks into all others (flaky, order-dependent failures). Java analogy: it is like `Arrays.fill(row, sharedList)` putting the same list reference in every cell — to create new objects you need `new ArrayList<>()` in each cell.',
  },
}

// "for döngüsünün else'i ne zaman çalışır?" — break OLMADAN normal biten döngüden
// SONRA. Java'da for'un else'i yoktur; Python'a özgü, sık şaşırtan bir yapı.
const predPyForElse = {
  type: 'prediction',
  id: 'py-for-else-pred',
  xpReward: 15,
  relatedTopicId: 'py-conditions-loops',
  prompt: {
    tr: 'Bu kod ne yazar? `for` döngüsünün `else` bloğu ne zaman çalışır?',
    en: 'What does this print? When does a `for` loop\'s `else` block run?',
  },
  code: `for x in [1, 2, 3]:
    if x == 5:
        break
else:
    print("not found")
print("done")`,
  codeLanguage: 'python',
  options: [
    { id: 'a', label: { tr: 'Sadece "done"', en: 'Just "done"' }, why: {
      tr: '`else`, döngü `break`\'e UĞRAMADAN normal bittiğinde çalışır — burada hiç break olmadı, bu yüzden "not found" da yazılır.',
      en: 'The `else` runs when the loop finishes WITHOUT hitting `break` — here no break occurred, so "not found" is printed too.' } },
    { id: 'b', label: { tr: '"not found" ve "done" (iki satır)', en: '"not found" and "done" (two lines)' }, correct: true },
    { id: 'c', label: { tr: 'Sadece "not found"', en: 'Just "not found"' }, why: {
      tr: 'Döngüden sonraki `print("done")` her koşulda çalışır — o girintili değil, döngünün dışındadır.',
      en: 'The `print("done")` after the loop runs unconditionally — it is not indented, it is outside the loop.' } },
    { id: 'd', label: { tr: 'Hata: `for`\'un `else`\'i olmaz', en: 'Error: `for` cannot have `else`' }, why: {
      tr: 'Python\'da `for`/`while` döngülerinin `else` bloğu OLABİLİR — Java\'nın aksine bu geçerli bir yapıdır.',
      en: 'In Python `for`/`while` loops CAN have an `else` block — unlike Java, this is valid syntax.' } },
  ],
  output: 'not found\ndone',
  reveal: {
    tr: 'Python\'da bir `for` (veya `while`) döngüsüne bağlı `else` bloğu, çoğu kişinin sandığı gibi "döngü boşsa" değil — döngü `break` ile KESİLMEDEN, elemanları normal şekilde tükettiğinde çalışır. Buradaki döngü 1, 2, 3 üzerinde döner, hiçbiri 5\'e eşit olmadığı için `break` HİÇ tetiklenmez; döngü doğal olarak biter ve `else` bloğu çalışıp "not found" yazar. Ardından girintisiz `print("done")` her hâlükârda çalışır. Bu yapıyı "arama döngüsü" olarak düşünmek en kolayı: döngü içinde aradığını bulunca `break` edersin; `else` ise "hiç break olmadı = bulunamadı" durumunu yakalar. Java\'da for döngüsünün `else`\'i YOKTUR — orada aynı mantığı bir `found` boolean bayrağıyla kurarsın (`if (!found) {...}`). QA otomasyonunda bu okunması güç bir yapıdır: bir test listesinde belirli bir hata arayan döngüde `else` bloğunu yanlış anlarsan (örn. "eleman yoksa çalışır" sanmak), doğrulama mantığın tersine döner ve testin sessizce yanlış dalı çalıştırır.',
    en: 'In Python, an `else` block attached to a `for` (or `while`) loop runs — not "if the loop is empty" as many assume — but when the loop finishes consuming its items normally, WITHOUT being interrupted by `break`. The loop here iterates over 1, 2, 3, and since none equals 5, `break` is NEVER triggered; the loop ends naturally and the `else` block runs, printing "not found". Then the non-indented `print("done")` runs regardless. The easiest way to think about this construct is as a "search loop": inside the loop you `break` when you find what you are looking for; the `else` then catches the "no break happened = not found" case. Java has NO `else` on a for loop — there you build the same logic with a `found` boolean flag (`if (!found) {...}`). In QA automation this is a hard-to-read construct: in a loop searching a test list for a specific error, if you misread the `else` block (e.g. thinking it runs "when the element is absent"), your validation logic inverts and the test silently takes the wrong branch.',
  },
}

function translateBlocks(blocks) {
  return blocks.map(block => {
    if (block.type === 'heading' && typeof block.text === 'string') {
      const trans = translationMap[block.text];
      if (trans) {
        return { ...block, text: trans };
      }
    }
    return block;
  });
}

// --- FEYNMAN CHECKPOINTS ---
const feynman1 = {
  type: 'feynman-checkpoint',
  promptTr: 'Sanal ortam (venv) nedir ve test otomasyonunda neden her proje için ayrı bir venv kullanırız?',
  promptEn: 'What is a virtual environment (venv) and why do we use a separate venv for each test automation project?',
  keywords: [['venv', 'sanal', 'virtual'], ['izole', 'isolate', 'isolation'], ['çakışma', 'conflict', 'version', 'sürüm'], ['bağımlılık', 'dependency', 'package', 'paket']],
  minScore: 2,
  modelAnswerTr: 'Sanal ortam (venv), Python projelerimizin bağımlılıklarını izole eden bir yapıdır. Her proje için ayrı venv kullanırız çünkü farklı projeler farklı paket sürümleri (örn. requests 2.28 vs 2.31) gerektirebilir ve bu sayede sistem genelinde çakışmaları önlemiş oluruz.',
  modelAnswerEn: 'A virtual environment (venv) is an isolated folder structure for a project\'s dependencies. We use a separate venv for each project to prevent dependency version conflicts (e.g. requests 2.28 vs 2.31) and keep global Python clean.'
};

const feynman2A = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da kod bloklarının başlangıcı ve sonu süslü parantezler olmadan nasıl anlaşılır? Girintileme hatası (IndentationError) aldığında ne yaparsın?",
  promptEn: 'How does Python mark the start and end of code blocks without curly braces? What do you do when you get an IndentationError?',
  keywords: [['girinti', 'indentation', 'indent'], ['iki nokta', 'colon', ':'], ['boşluk', 'space', 'tab'], ['blok', 'block']],
  minScore: 2,
  modelAnswerTr: "Python'da kod blokları süslü parantezler yerine girintileme (genelde 4 boşluk) ve iki nokta (:) işareti ile başlar. Girinti azaldığında blok biter. IndentationError aldığımda hizalamayı ve boşluk sayılarını kontrol ederim.",
  modelAnswerEn: 'Python uses indentation (usually 4 spaces) and colons (:) to define blocks. Moving back to the outer indent level marks block end. On IndentationError, I verify alignment and space counts.'
};

const feynman2B = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da dinamik tipleme (dynamic typing) ne anlama gelir? Bir değişkenin tipini kod çalışırken nasıl doğrularsın?",
  promptEn: "What does dynamic typing mean in Python? How can you verify a variable's type at runtime?",
  keywords: [['dinamik', 'dynamic'], ['tip', 'type'], ['type()', 'isinstance'], ['çalışma zamanı', 'runtime']],
  minScore: 2,
  modelAnswerTr: "Dinamik tipleme, değişkenlerin tipinin önceden beyan edilmemesi ve çalışma zamanında otomatik belirlenmesidir. Tipi doğrulamak için type() veya isinstance() fonksiyonlarını kullanırım.",
  modelAnswerEn: 'Dynamic typing means variables do not need explicit type declarations; Python infers them at runtime. I verify types at runtime using type() or isinstance().'
};

const feynman2C = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da string slicing (dilimleme) nedir? s[::-1] ifadesinin ne işe yaradığını anlat.",
  promptEn: 'What is string slicing in Python? Explain what s[::-1] does.',
  keywords: [['dilim', 'slice', 'slicing'], ['ters', 'reverse', 'backward'], ['adım', 'step', '-1']],
  minScore: 2,
  modelAnswerTr: "String slicing, metnin belirli bir kısmını [başlangıç:bitiş:adım] formatında seçmektir. s[::-1] ifadesi, -1 adım değeriyle stringi sondan başa doğru okuyarak tersine çevirir.",
  modelAnswerEn: 'String slicing extracts a substring using [start:stop:step] syntax. The s[::-1] expression uses step -1 to traverse the string backward, reversing it.'
};

const feynman2D = {
  type: 'feynman-checkpoint',
  promptTr: "Python'daki 'is' operatörü ile '==' operatörü arasındaki farkı, referans ve değer bazlı karşılaştırma kavramlarıyla açıkla.",
  promptEn: 'Explain the difference between the "is" and "==" operators in Python using reference and value comparison concepts.',
  keywords: [['is', 'identity', 'kimlik'], ['==', 'değer', 'value'], ['referans', 'reference'], ['hafıza', 'memory', 'address', 'adres']],
  minScore: 2,
  modelAnswerTr: "'==' operatörü iki nesnenin içindeki değerlerin eşit olup olmadığını kontrol eder. 'is' operatörü ise iki değişkenin bellekte tamamen aynı nesneyi (aynı referans adresini) işaret edip etmediğini kontrol eder.",
  modelAnswerEn: "'==' compares values for equality. 'is' checks object identity, verifying if both variables point to the exact same object reference in memory."
};

const feynman3A = {
  type: 'feynman-checkpoint',
  promptTr: "List ile tuple arasındaki temel fark nedir? Selenium locator'larını tanımlarken neden tuple tercih ederiz?",
  promptEn: 'What is the key difference between a list and a tuple? Why do we prefer tuples for defining Selenium locators?',
  keywords: [['mutable', 'değiştirilebilir', 'change'], ['immutable', 'sabit', 'değiştirilemez'], ['locator'], ['tuple']],
  minScore: 2,
  modelAnswerTr: "Listeler değiştirilebilir (mutable), tuple'lar ise değiştirilemezdir (immutable). Selenium locator'ları sabit kalması gerektiği için kazara değiştirilmelerini önlemek amacıyla tuple tercih edilir.",
  modelAnswerEn: 'Lists are mutable (can change), while tuples are immutable (constant). We prefer tuples for Selenium locators to ensure they stay constant and prevent accidental runtime modifications.'
};

const feynman3B = {
  type: 'feynman-checkpoint',
  promptTr: "Set veri tipinin listelerden farkı nedir? QA'de test verisi ararken set veya dict kullanmanın hız avantajı nedir?",
  promptEn: 'How does a set differ from a list? What is the speed advantage of using a set or dict for test data lookup in QA?',
  keywords: [['benzersiz', 'unique'], ['hash'], ['O(1)', 'sabit', 'constant'], ['hızlı', 'fast', 'hız']],
  minScore: 2,
  modelAnswerTr: "Set elemanları benzersizdir ve sırasızdır. Listelerde arama yapmak O(n) zaman alırken, set ve dict yapıları hash tablosu kullandığı için arama hızı O(1) düzeyindedir ve çok daha hızlıdır.",
  modelAnswerEn: 'Sets hold unique, unordered elements. Searching in a list takes O(n) time, whereas sets and dicts use hash lookups which take O(1) constant time, making them extremely fast.'
};

const feynman3C = {
  type: 'feynman-checkpoint',
  promptTr: "Bir test senaryosunda dinamik bir bekleme (wait loop) yaparken while döngüsünü break ile nasıl kurgularsın?",
  promptEn: 'How would you construct a dynamic wait loop in a test using a while loop and break?',
  keywords: [['while'], ['break'], ['koşul', 'condition', 'timeout', 'zaman'], ['döngü', 'loop']],
  minScore: 2,
  modelAnswerTr: "Döngüyü 'while True' ile başlatır, her iterasyonda elementi kontrol ederim. Element bulunursa veya maksimum süre aşılırsa 'break' ile döngüyü sonlandırırım. Araya küçük bir time.sleep koyarım.",
  modelAnswerEn: 'I start a "while True" loop, check for the element, and trigger a "break" once it is found or the timeout is reached. I add time.sleep to avoid high CPU usage.'
};

const feynman3D = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da fonksiyonlara varsayılan parametre (default argument) nasıl verilir ve bu özellik Java'daki method overloading'in yerini nasıl tutar?",
  promptEn: 'How do you provide default arguments to Python functions, and how does this feature replace Java\'s method overloading?',
  keywords: [['varsayılan', 'default'], ['overload', 'overloading'], ['parametre', 'argument'], ['def']],
  minScore: 2,
  modelAnswerTr: "Fonksiyon tanımında parametreye eşittir ile değer atanarak varsayılan değer verilir (def log(msg, level='INFO')). Bu sayede tek fonksiyon farklı parametre sayılarıyla çağrılabilir, Java'daki gibi ayrı metodlar overload etmeye gerek kalmaz.",
  modelAnswerEn: 'Default arguments are set using assignment in definition: def log(msg, level="INFO"). This allows calling the function with varying parameter counts, replacing the need for Java method overloading.'
};

const feynman4A = {
  type: 'feynman-checkpoint',
  promptTr: "Python'daki __init__ ve self kavramlarını Java'daki constructor ve this ile kıyaslayarak anlat.",
  promptEn: 'Explain the concepts of __init__ and self in Python by comparing them with constructor and this in Java.',
  keywords: [['init', 'constructor'], ['self', 'this'], ['instance', 'örnek'], ['açık', 'explicit']],
  minScore: 2,
  modelAnswerTr: "__init__ Python'daki constructor metodudur. 'self' ise Java'daki 'this' gibidir, nesnenin kendisini işaret eder; ancak Python'da her metodun ilk parametresi olarak açıkça (explicit) yazılmalıdır.",
  modelAnswerEn: '__init__ is Pythons constructor method. self is like Javas this, representing the object instance, but in Python it must be explicitly declared as the first parameter of every instance method.'
};

const feynman4B = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da global ve nonlocal keyword'leri ne zaman gereklidir ve modül import ederken import module ile from module import func arasındaki fark nedir?",
  promptEn: 'When are global and nonlocal keywords needed in Python, and what is the difference between import module and from module import func?',
  keywords: [['global'], ['nonlocal'], ['import'], ['kapsam', 'scope'], ['isim alanı', 'namespace']],
  minScore: 2,
  modelAnswerTr: "global, lokal bir alandan dış kapsamdaki global değişkeni değiştirmek için kullanılır; nonlocal ise iç içe fonksiyonlarda üst kapsamdaki değişkeni değiştirmek içindir. 'import module' tüm modülü isim alanıyla getirirken, 'from module import func' sadece ilgili fonksiyonu direkt getirir.",
  modelAnswerEn: 'global modifies a variable in the module-level scope from a local scope; nonlocal modifies a variable in the enclosing outer function scope. import module imports the module namespace, while from module import func imports the function directly.'
};

const feynmanHelper = {
  type: 'feynman-checkpoint',
  promptTr: "Python'da Dates (datetime) ve Math modüllerini test otomasyonunda hangi amaçlarla kullanırız? Somut örnekler ver.",
  promptEn: 'For what purposes do we use Dates (datetime) and Math modules in test automation in Python? Give concrete examples.',
  keywords: [['datetime', 'tarih', 'date'], ['math', 'matematik'], ['rapor', 'report', 'timestamp'], ['yuvarla', 'round', 'ceil', 'floor']],
  minScore: 2,
  modelAnswerTr: "datetime modülünü test raporlarına zaman damgası eklemek veya dinamik gelecek/geçmiş tarihli test verisi üretmek için kullanırız. math modülünü ise sayfa sayılama hesaplamalarında (örn. ceil(total_items / page_size)) kullanırız.",
  modelAnswerEn: 'We use datetime for generating dynamic test data (timestamps, past/future dates) and logging test execution times. We use math for calculations like page count paging (e.g. math.ceil(items / limit)).'
};

const feynman4C = {
  type: 'feynman-checkpoint',
  promptTr: "QA'de test verisi okurken neden open() fonksiyonunu with (context manager) bloğu ile kullanmalıyız?",
  promptEn: 'Why should we use the open() function with a with statement (context manager) when reading test data in QA?',
  keywords: [['with'], ['close', 'kapat'], ['open'], ['context manager'], ['hata', 'error', 'exception']],
  minScore: 2,
  modelAnswerTr: "with bloğu bir context manager'dır. Dosya okurken with kullanırsak, işlem bitince veya kod hata fırlatıp çökse bile dosya otomatik olarak kapatılır (close edilir). Bu, bellek ve dosya kilidi sızıntılarını önler.",
  modelAnswerEn: 'The with statement acts as a context manager. It guarantees that the file is automatically closed (close() is called) when the block exits, even if exceptions occur, preventing resource leaks.'
};

const feynman4D = {
  type: 'feynman-checkpoint',
  promptTr: "QA testlerinde genel bir except: (veya except Exception:) kullanmanın yaratacağı riski ve neden spesifik exception tiplerini yakalamamız gerektiğini anlat.",
  promptEn: 'Explain the risk of using a generic except: (or except Exception:) block in QA tests and why we should catch specific exception types.',
  keywords: [['spesifik', 'specific'], ['risk'], ['except'], ['exception', 'hata'], ['gizle', 'hide', 'debug']],
  minScore: 2,
  modelAnswerTr: "Genel bir except bloğu, beklenmedik hataları (örn. syntax hatası, Assertion ve KeyboardInterrupt) da yakalayıp yutar. Bu, gerçek hataları gizler ve debug etmeyi imkansızlaştırır. Sadece beklediğimiz spesifik hataları (örn. TimeoutException) yakalamalıyız.",
  modelAnswerEn: 'Generic except blocks catch and swallow everything, including syntax errors, assertions, or system exits. This hides real bugs and makes debugging impossible. We should always target specific exceptions.'
};

const feynman4E = {
  type: 'feynman-checkpoint',
  promptTr: "Bir decorator'ın (@decorator) çalışma mantığını anlat. Test otomasyonunda @retry mekanizması kurarken arka planda ne döner?",
  promptEn: 'Explain the working logic of a decorator (@decorator). What happens behind the scenes when setting up a @retry mechanism in test automation?',
  keywords: [['wrapper', 'sar', 'wrap'], ['decorator'], ['retry'], ['fonksiyon', 'function']],
  minScore: 2,
  modelAnswerTr: "Decorator, bir fonksiyonu girdi olarak alıp onu yeni bir wrapper fonksiyon ile saran ve bu wrapper'ı döndüren bir fonksiyondur. @retry kullandığımızda, wrapper fonksiyon orijinal testi bir try-except içinde döngüyle çağırır ve hata alınca tekrar dener.",
  modelAnswerEn: 'A decorator takes a function as input, wraps it inside another function (wrapper) that adds behavior, and returns the wrapper. @retry wraps the test function in a loop with try-except to rerun on failure.'
};

const feynman5 = {
  type: 'feynman-checkpoint',
  promptTr: "pytest fixture'larında yield anahtar kelimesi ne işe yarar? setup ve teardown işlemlerinin yield ile nasıl ayrıldığını açıkla.",
  promptEn: 'What does the yield keyword do in pytest fixtures? Explain how setup and teardown operations are separated by yield.',
  keywords: [['yield'], ['setup', 'kurulum'], ['teardown', 'yıkım', 'temizlik', 'cleanup'], ['fixture']],
  minScore: 2,
  modelAnswerTr: "yield kelimesinden önceki kodlar test başlamadan önce çalışır (setup). yield testi çalıştıracak değeri döner ve testi başlatır. Test bittikten sonra ise yield'dan sonraki temizlik kodları çalışır (teardown).",
  modelAnswerEn: 'The code before yield runs before the test (setup). yield passes data to the test and pauses. Once the test finishes, code after yield runs to clean up resources (teardown).'
};

const feynmanEcosystem = {
  type: 'feynman-checkpoint',
  promptTr: "Bir Python test otomasyon projesinin ekosistemini (pip, virtualenv, requirements.txt) Java dünyasındaki Maven/Gradle ile eşleştirerek açıkla.",
  promptEn: 'Explain the ecosystem of a Python test automation project (pip, virtualenv, requirements.txt) by mapping it to Maven/Gradle in the Java world.',
  keywords: [['pip'], ['maven', 'pom.xml'], ['requirements.txt'], ['ekosistem', 'ecosystem'], ['bağımlılık', 'dependency']],
  minScore: 2,
  modelAnswerTr: "pip, Java'daki Maven'ın paket indirme aracına eşdeğerdir. requirements.txt ise pom.xml'in bağımlılık listesi gibidir. virtualenv (venv) ise bağımlılıkları projeye özel izole eder, Java'da genelde bağımlılıklar global maven repository'de (.m2) tutulur.",
  modelAnswerEn: 'pip is like Mavens dependency downloader. requirements.txt is similar to dependencies in pom.xml. venv isolates dependencies per project, whereas Java holds dependencies globally in the .m2 repository.'
};

const feynmanTroubleshooting = {
  type: 'feynman-checkpoint',
  promptTr: "Selenium'da StaleElementReferenceException hatasının nedeni nedir ve bu hatayı engellemek için kodunda nasıl bir strateji izlersin?",
  promptEn: 'What causes a StaleElementReferenceException in Selenium and what strategy do you follow in your code to prevent this error?',
  keywords: [['stale', 'eskimiş'], ['dom'], ['refind', 'yeniden bul', 're-find'], ['reload', 'yenile', 'refresh']],
  minScore: 2,
  modelAnswerTr: "StaleElementReferenceException, referans alınan elementin DOM yenilendiği için (re-render, sayfa yenileme) artık sayfada fiziksel olarak bulunmamasıdır. Çözüm için element referansını saklamak yerine her kullanımdan önce yeniden sorgulayıp (find_element) buluruz.",
  modelAnswerEn: 'StaleElementReferenceException happens when the referenced element is no longer attached to the DOM (due to page reload or re-render). To fix it, we must re-query the element (find_element) right before using it instead of reusing stale references.'
};

const feynman8 = {
  type: 'feynman-checkpoint',
  promptTr: "Java'dan Python'a geçen bir QA otomasyon mühendisinin en çok dikkat etmesi gereken 3 felsefi/sözdizimsel farkı özetle.",
  promptEn: 'Summarize 3 philosophical/syntactic differences that a QA automation engineer transitioning from Java to Python should pay closest attention to.',
  keywords: [['dinamik', 'dynamic'], ['girinti', 'indentation'], ['boilerplate', 'standalone', 'fonksiyon', 'function']],
  minScore: 2,
  modelAnswerTr: "(1) Python dinamik tiplidir, tip tanımlanmaz. (2) Süslü parantez yoktur, bloklar girinti (hizalama) ile ayrılır. (3) boilerplate kod çok azdır; bağımsız fonksiyonlar yazılabilir, her şey için class zorunlu değildir.",
  modelAnswerEn: '(1) Python is dynamically typed, so no type declarations. (2) Indentation defines blocks, not curly braces. (3) Extremely low boilerplate; standalone functions are fully supported, no classes required for everything.'
};

const feynman7 = {
  type: 'feynman-checkpoint',
  promptTr: "Yazdığın APIClient sınıfında requests.get çağrısı yaparken oluşabilecek network zaman aşımlarını (Timeout) nasıl handle ettin ve kodunu nasıl test ettin?",
  promptEn: 'How did you handle potential network timeouts when calling requests.get in your APIClient class, and how did you test your code?',
  keywords: [['timeout', 'zaman aşımı'], ['requests'], ['try'], ['except'], ['client']],
  minScore: 2,
  modelAnswerTr: "requests.get çağrısına timeout=X parametresi ekledim. Bunu try-except bloğu içine alarak requests.exceptions.Timeout hatasını yakaladım ve kullanıcıya uygun bir mesaj/log döndürdüm.",
  modelAnswerEn: 'I added timeout=X parameter to requests.get call. I wrapped it in try-except catching requests.exceptions.Timeout, and returned an appropriate message/log or raised a custom exception.'
};

// --- NEW ECOSYSTEM BLOCKS ---
const pythonEcosystemBlocks = [
  {
    type: 'heading',
    text: { tr: 'Python Test Ekosistemi', en: 'Python Test Ecosystem' },
    difficulty: '🟢 Beginner'
  },
  {
    type: 'simple-box',
    emoji: '🌐',
    content: {
      tr: `Java dünyasında Maven/Gradle TEK bir şefe benzer — bağımlılık, derleme, test çalıştırma, hepsi BİR aracın elinde. Python ekosistemi ise her biri TEK bir işte uzmanlaşmış bir mutfak ekibi gibidir: pip sadece malzeme getirir, pytest sadece pişirme testini yapar, black sadece tabağı düzgün dizer. Şimdi şunu sor: bu PARÇALANMIŞLIK bir zayıflık mı, yoksa bir güç mü? Güç — çünkü her aracı, daha iyisi çıkana kadar İSTEDİĞİN zaman değiştirebilirsin (flake8'i ruff ile değiştirmek, Maven'i değiştirmekten çok daha kolay). Bedeli: yeni bir QA mühendisi "hangi araç ne işe yarıyor" diye 5 farklı aracı öğrenmek zorunda kalır — Java'da tek bir Maven dokümantasyonunu okumak yeterliyken.`,
      en: `In the Java world, Maven/Gradle acts like a SINGLE head chef — dependencies, compilation, test running, all in ONE tool's hands. Python's ecosystem is more like a kitchen crew where each person specializes in ONE job: pip just fetches ingredients, pytest just runs the taste test, black just arranges the plate neatly. Now ask: is this FRAGMENTATION a weakness or a strength? A strength — because you can swap out any single tool the moment a better one appears (replacing flake8 with ruff is far easier than replacing Maven itself). The cost: a new QA engineer has to learn "what does each of these 5 tools actually do" — where in Java, reading one Maven doc would have been enough.`
    }
  },
  {
    type: 'text',
    content: {
      tr: 'Java dünyasında Maven ve Gradle projenin her şeyini (bağımlılık yönetimi, derleme, test çalıştırma) yönetir. Python\'da ise bu görevler araçlar arasında bölünmüştür: bağımlılıklar için pip/requirements, test çalıştırma için pytest, kod kalitesi için black/flake8 kullanılır.',
      en: 'In Java, Maven or Gradle manages everything (dependencies, compilation, test running). In Python, these roles are split among tools: pip/requirements for dependencies, pytest for running, black/flake8 for code style.'
    }
  },
  {
    type: 'comparison',
    title: { tr: 'Test Araçları Karşılaştırması', en: 'Ecosystem Comparison — Java vs Python' },
    columns: ['Java / Maven Stack', 'Python / pytest Stack'],
    rows: [
      { concept: { tr: 'Test Runner', en: 'Test Runner' }, java: 'JUnit / TestNG', python: 'pytest' },
      { concept: { tr: 'Dependency Manager', en: 'Dependency Manager' }, java: 'Maven (pom.xml) / Gradle', python: 'pip (requirements.txt) / Poetry' },
      { concept: { tr: 'API Testing', en: 'API Testing' }, java: 'REST Assured / HttpClient', python: 'requests' },
      { concept: { tr: 'HTML Reporting', en: 'HTML Reporting' }, java: 'Extent Reports / Allure', python: 'pytest-html / allure-pytest' },
      { concept: { tr: 'Code Formatter', en: 'Code Formatter' }, java: 'Black / Flake8' , python: 'black / flake8' },
      { concept: { tr: 'Data Generation', en: 'Data Generation' }, java: 'JavaFaker', python: 'Faker' }
    ]
  },
  {
    type: 'diagram-svg',
    title: { tr: 'Python Test Pipeline Akışı', en: 'Python Test Pipeline Flow' },
    svg: `<svg viewBox="0 0 600 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#6b7280" />
        </marker>
      </defs>
      <rect width="100%" height="100%" fill="none" />
      <rect x="20" y="70" width="100" height="60" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
      <text x="70" y="100" fill="#f8fafc" font-family="monospace" font-size="12" text-anchor="middle">Git / CI</text>
      <text x="70" y="118" fill="#94a3b8" font-family="sans-serif" font-size="9" text-anchor="middle">Trigger</text>
      
      <rect x="160" y="70" width="100" height="60" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2" />
      <text x="210" y="100" fill="#f8fafc" font-family="monospace" font-size="12" text-anchor="middle">venv &amp; pip</text>
      <text x="210" y="118" fill="#94a3b8" font-family="sans-serif" font-size="9" text-anchor="middle">Install Deps</text>
      
      <rect x="300" y="70" width="100" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2" />
      <text x="350" y="100" fill="#f8fafc" font-family="monospace" font-size="12" text-anchor="middle">pytest</text>
      <text x="350" y="118" fill="#94a3b8" font-family="sans-serif" font-size="9" text-anchor="middle">Run Tests</text>
      
      <rect x="440" y="70" width="140" height="60" rx="8" fill="#1e293b" stroke="#a855f7" stroke-width="2" />
      <text x="510" y="100" fill="#f8fafc" font-family="monospace" font-size="12" text-anchor="middle">Allure / HTML</text>
      <text x="510" y="118" fill="#94a3b8" font-family="sans-serif" font-size="9" text-anchor="middle">Generate Reports</text>
      
      <line x1="120" y1="100" x2="155" y2="100" stroke="#6b7280" stroke-width="2" marker-end="url(#arrow)" />
      <line x1="260" y1="100" x2="295" y2="100" stroke="#6b7280" stroke-width="2" marker-end="url(#arrow)" />
      <line x1="400" y1="100" x2="435" y2="100" stroke="#6b7280" stroke-width="2" marker-end="url(#arrow)" />
    </svg>`
  }
];

// --- CODE PLAYGROUND BLOCKS (Run / Show Expected Output / Fix the Failing Test / Hint) ---
const playgroundSyntax = {
  type: 'code-playground',
    relatedTopicId: 'py-syntax-01',
  id: 'py-syntax-01',
  xpReward: 15,
  label: { tr: 'Dene: Girinti ve İki Nokta', en: 'Try it: Indentation and Colon' },
  language: 'python',
  code: `def check_status(code):
    if code == 200:
        print("OK")
    else:
        print("FAIL")

check_status(200)`,
  expected: 'OK',
  explanation: {
    tr: '200 değeri "code == 200" koşulunu sağladığı için if bloğu çalışır ve "OK" yazdırılır. Python\'da bloğun sınırını süslü parantez değil girinti belirler.',
    en: '200 satisfies "code == 200", so the if-block runs and prints "OK". In Python, indentation — not curly braces — marks where a block ends.',
  },
  hints: [
    { tr: 'check_status fonksiyon tanımının sonunda ne eksik olabilir?', en: 'What might be missing at the end of the check_status function signature?' },
    { tr: 'Python\'da bir fonksiyon/if/else satırı her zaman ne ile bitmeli?', en: 'What must a function/if/else line always end with in Python?' },
    { tr: 'def check_status(code) satırına iki nokta (:) eklemeyi dene.', en: 'Try adding a colon (:) to the end of the def check_status(code) line.' },
  ],
  buggyCode: `def check_status(code)
    if code == 200:
        print("OK")
    else:
        print("FAIL")

check_status(200)`,
  fixedCode: `def check_status(code):
    if code == 200:
        print("OK")
    else:
        print("FAIL")

check_status(200)`,
  starterCode: {
    tr: `def check_status(code):
    # TODO: code 200 ise "OK", değilse "FAIL" yazdır

check_status(200)`,
    en: `def check_status(code):
    # TODO: print "OK" if code is 200, otherwise print "FAIL"

check_status(200)`,
  },
  solutionCode: `def check_status(code):
    if code == 200:
        print("OK")
    else:
        print("FAIL")

check_status(200)`,
}

const playgroundVariables = {
  type: 'code-playground',
    relatedTopicId: 'py-variables-01',
  id: 'py-variables-01',
  xpReward: 15,
  label: { tr: 'Dene: String vs Int Karşılaştırma', en: 'Try it: String vs Int Comparison' },
  language: 'python',
  code: `status_code = "200"
if status_code == "200":
    print("Test passed")
else:
    print("Test failed")`,
  expected: 'Test passed',
  explanation: {
    tr: 'status_code bir string ("200") olarak tanımlandı ve "200" string\'i ile karşılaştırıldığı için eşleşir. Java\'da "200".equals("200") gibi düşünebilirsin — burada == string içerik eşitliğine bakar.',
    en: 'status_code is a string ("200") and is compared against the string "200", so it matches. Think of it like Java\'s "200".equals("200") — here == checks string value equality.',
  },
  hints: [
    { tr: 'status_code hangi veri tipinde tanımlandı?', en: 'What data type is status_code defined as?' },
    { tr: 'if satırının sonunda ne eksik olabilir?', en: 'What might be missing at the end of the if line?' },
    { tr: 'if status_code == "200" satırına iki nokta (:) ekle.', en: 'Add a colon (:) to the end of the if status_code == "200" line.' },
  ],
  buggyCode: `status_code = "200"
if status_code == "200"
    print("Test passed")
else:
    print("Test failed")`,
  fixedCode: `status_code = "200"
if status_code == "200":
    print("Test passed")
else:
    print("Test failed")`,
  starterCode: {
    tr: `status_code = "200"
# TODO: status_code "200" stringine eşitse "Test passed", değilse "Test failed" yazdır`,
    en: `status_code = "200"
# TODO: print "Test passed" if status_code equals the string "200", otherwise "Test failed"`,
  },
  solutionCode: `status_code = "200"
if status_code == "200":
    print("Test passed")
else:
    print("Test failed")`,
}

const playgroundLoops = {
  type: 'code-playground',
    relatedTopicId: 'py-loops-01',
  id: 'py-loops-01',
  xpReward: 15,
  label: { tr: 'Dene: range() ile Off-by-One Hatası', en: 'Try it: Off-by-One Error with range()' },
  language: 'python',
  code: `test_ids = []
for i in range(1, 6):
    test_ids.append(f"TC-{i}")

print(test_ids)`,
  expected: "['TC-1', 'TC-2', 'TC-3', 'TC-4', 'TC-5']",
  explanation: {
    tr: 'range(1, 6) sayıları 1\'den başlatır ama 6\'yı DAHİL ETMEZ — yani 1,2,3,4,5 üretir. Java\'daki "for (i=1; i<6; i++)" ile aynı mantık: bitiş değeri her zaman dışlanır.',
    en: 'range(1, 6) starts at 1 but does NOT include 6 — it produces 1,2,3,4,5. Same logic as Java\'s "for (i=1; i<6; i++)": the stop value is always exclusive.',
  },
  hints: [
    { tr: '5 test ID üretmek istiyorsun ama kod kaç tane üretiyor?', en: 'You want 5 test IDs — how many does the buggy code actually produce?' },
    { tr: 'range(start, stop) içinde "stop" değeri dahil mi, dışlanır mı?', en: 'In range(start, stop), is the "stop" value inclusive or exclusive?' },
    { tr: '5 eleman için range(1, 6) kullanman gerekiyor, range(1, 5) sadece 4 üretir.', en: 'For 5 elements you need range(1, 6) — range(1, 5) only produces 4.' },
  ],
  buggyCode: `test_ids = []
for i in range(1, 5):
    test_ids.append(f"TC-{i}")

print(test_ids)`,
  fixedCode: `test_ids = []
for i in range(1, 6):
    test_ids.append(f"TC-{i}")

print(test_ids)`,
  starterCode: {
    tr: `test_ids = []
# TODO: range() kullanarak TC-1'den TC-5'e kadar 5 test ID üret ve test_ids'e ekle

print(test_ids)`,
    en: `test_ids = []
# TODO: use range() to generate 5 test IDs from TC-1 to TC-5 and append them to test_ids

print(test_ids)`,
  },
  solutionCode: `test_ids = []
for i in range(1, 6):
    test_ids.append(f"TC-{i}")

print(test_ids)`,
}

const playgroundFunctions = {
  type: 'code-playground',
    relatedTopicId: 'py-functions-01',
  id: 'py-functions-01',
  xpReward: 20,
  label: { tr: 'Dene: Mutable Default Argument Tuzağı', en: 'Try it: The Mutable Default Argument Trap' },
  language: 'python',
  code: `def add_test_case(case, cases=None):
    if cases is None:
        cases = []
    cases.append(case)
    return cases

print(add_test_case("login"))
print(add_test_case("logout"))`,
  expected: "['login']\n['logout']",
  explanation: {
    tr: 'cases=None ile başlatıp fonksiyon içinde yeni bir liste oluşturduğumuz için her çağrı kendi temiz listesiyle başlar. Bu, Python\'a özgü bir tuzağı (mutable default argument) önler — Java\'da bu sorun zaten oluşmaz çünkü default değerler her çağrıda yeniden değerlendirilir.',
    en: 'Because we start with cases=None and create a fresh list inside the function, every call gets its own clean list. This avoids a Python-specific trap (the mutable default argument) — Java doesn\'t have this problem since default values are re-evaluated per call.',
  },
  hints: [
    { tr: 'Varsayılan parametre değeri cases=[] ne zaman oluşturulur — her çağrıda mı, yoksa bir kere mi?', en: 'When is the default parameter cases=[] created — once, or on every call?' },
    { tr: '[] varsayılan değeri SADECE BİR KEZ oluşturulur ve tüm çağrılar arasında PAYLAŞILIR.', en: 'The [] default value is created ONLY ONCE and is SHARED across every call.' },
    { tr: 'cases=None kullan, fonksiyon içinde "if cases is None: cases = []" ile her çağrıda taze bir liste oluştur.', en: 'Use cases=None, then inside the function do "if cases is None: cases = []" to create a fresh list on every call.' },
  ],
  buggyCode: `def add_test_case(case, cases=[]):
    cases.append(case)
    return cases

print(add_test_case("login"))
print(add_test_case("logout"))`,
  fixedCode: `def add_test_case(case, cases=None):
    if cases is None:
        cases = []
    cases.append(case)
    return cases

print(add_test_case("login"))
print(add_test_case("logout"))`,
  starterCode: {
    tr: `def add_test_case(case, cases=None):
    # TODO: cases None ise her çağrıda taze bir liste oluştur, sonra case'i ekle ve döndür

print(add_test_case("login"))
print(add_test_case("logout"))`,
    en: `def add_test_case(case, cases=None):
    # TODO: if cases is None, create a fresh list per call, then append case and return it

print(add_test_case("login"))
print(add_test_case("logout"))`,
  },
  solutionCode: `def add_test_case(case, cases=None):
    if cases is None:
        cases = []
    cases.append(case)
    return cases

print(add_test_case("login"))
print(add_test_case("logout"))`,
}

const playgroundClasses = {
  type: 'code-playground',
    relatedTopicId: 'py-classes-01',
  id: 'py-classes-01',
  xpReward: 20,
  label: { tr: 'Dene: super().__init__() Unutmak', en: 'Try it: Forgetting super().__init__()' },
  language: 'python',
  code: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
  expected: 'Rex says Woof!',
  explanation: {
    tr: 'Dog.__init__ kendi self.name değerini hiç atamıyor; bunu Animal sınıfının __init__\'ine devretmek için super().__init__(name) çağırmak gerekir — Java\'daki super(name) ile aynı mantık.',
    en: "Dog.__init__ never sets self.name itself; it must delegate to Animal's __init__ via super().__init__(name) — same idea as Java's super(name) call.",
  },
  hints: [
    { tr: 'Dog.__init__ içinde self.name hiç atanıyor mu?', en: 'Inside Dog.__init__, is self.name ever assigned?' },
    { tr: 'Animal sınıfının __init__ metodu nasıl çağrılır?', en: "How do you call the Animal class's __init__ method?" },
    { tr: 'Dog.__init__ içine super().__init__(name) satırını ekle.', en: 'Add the line super().__init__(name) inside Dog.__init__.' },
  ],
  buggyCode: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        pass

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
  fixedCode: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
  starterCode: {
    tr: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        # TODO: Animal sınıfının __init__'ini çağırarak self.name'i ata

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
    en: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        # TODO: call the Animal class's __init__ to set self.name

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
  },
  solutionCode: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)

    def bark(self):
        return f"{self.name} says Woof!"

print(Dog("Rex").bark())`,
}

// --- GOOD VS BAD BLOCKS ---
const goodVsBadAssertPrint = {
  type: 'good-vs-bad',
  title: { tr: 'Debug: assert vs print', en: 'Debugging: assert vs print' },
  bad: {
    code: `result = calculate_total(cart)
print(result)`,
    explanation: {
      tr: 'print() sadece konsola yazar — testi otomatik FAIL ETMEZ, sonucu elle kontrol etmen gerekir.',
      en: "print() only writes to the console — it doesn't automatically FAIL the test; you'd have to check the result by hand.",
    },
  },
  good: {
    code: `result = calculate_total(cart)
assert result == 42, f"Expected 42, got {result}"`,
    explanation: {
      tr: "assert, koşul yanlışsa testi otomatik olarak FAILED yapar ve CI/CD'de hemen yakalanır.",
      en: 'assert automatically marks the test FAILED when the condition is false, so CI/CD catches it immediately.',
    },
  },
}

const goodVsBadWaitStrategy = {
  type: 'good-vs-bad',
  title: { tr: 'Sabit Bekleme vs Akıllı Bekleme', en: 'Hardcoded Sleep vs Smart Wait' },
  bad: {
    code: `driver.find_element("id", "submit").click()
time.sleep(5)
result = driver.find_element("id", "result").text`,
    explanation: {
      tr: 'time.sleep(5) her zaman 5 saniye bekler — yavaş sistemde yetersiz, hızlı sistemde gereksiz yavaş kalır.',
      en: 'time.sleep(5) always waits a fixed 5 seconds — not enough on a slow system, needlessly slow on a fast one.',
    },
  },
  good: {
    code: `driver.find_element("id", "submit").click()
WebDriverWait(driver, 10).until(
    EC.visibility_of_element_located(("id", "result"))
)
result = driver.find_element("id", "result").text`,
    explanation: {
      tr: 'WebDriverWait, element gerçekten görünür olduğu anda devam eder — hem daha hızlı hem daha güvenilir.',
      en: 'WebDriverWait continues the moment the element actually becomes visible — both faster and more reliable.',
    },
  },
}

const goodVsBadFixture = {
  type: 'good-vs-bad',
  title: { tr: 'Hardcoded Test Verisi vs Fixture', en: 'Hardcoded Test Data vs Fixture' },
  bad: {
    code: `def test_login():
    user = {"email": "test@test.com", "password": "12345"}
    response = login(user["email"], user["password"])
    assert response.status_code == 200`,
    explanation: {
      tr: 'Test verisi fonksiyonun içine gömülü — birden fazla testte tekrar tekrar kopyalanır, değiştirmek zor.',
      en: 'Test data is baked into the function — it gets copy-pasted across many tests and is hard to change.',
    },
  },
  good: {
    code: `@pytest.fixture
def test_user():
    return {"email": "test@test.com", "password": "12345"}

def test_login(test_user):
    response = login(test_user["email"], test_user["password"])
    assert response.status_code == 200`,
    explanation: {
      tr: "Fixture, veriyi tek bir yerden yönetir; birden fazla test aynı test_user'ı paylaşır, bakım tek noktadan yapılır.",
      en: 'A fixture manages the data in one place; multiple tests share the same test_user, so maintenance happens in a single spot.',
    },
  },
}

const goodVsBadExceptionHandling = {
  type: 'good-vs-bad',
  title: { tr: 'Genel except vs Spesifik Exception', en: 'Bare except vs Specific Exception' },
  bad: {
    code: `try:
    response = requests.get(url, timeout=5)
except:
    print("Something went wrong")`,
    explanation: {
      tr: 'Çıplak "except:" HER hatayı (KeyboardInterrupt dahil!) yutar ve gerçek sebebi gizler — debug etmek imkansızlaşır.',
      en: 'A bare "except:" swallows EVERY error (even KeyboardInterrupt!) and hides the real cause — debugging becomes impossible.',
    },
  },
  good: {
    code: `try:
    response = requests.get(url, timeout=5)
except requests.exceptions.Timeout:
    print("Request timed out — retrying")
except requests.exceptions.ConnectionError:
    print("Server unreachable")`,
    explanation: {
      tr: "Spesifik exception'ları yakalamak, her hata türüne uygun bir tepki vermeni sağlar ve beklenmeyen hataları gizlemez.",
      en: 'Catching specific exceptions lets you respond appropriately to each error type, without hiding unexpected ones.',
    },
  },
}

// --- STEP ANIMATION BLOCKS ---
const stepAnimationPytestFlow = {
  type: 'step-animation',
  title: { tr: 'pytest Çalışma Akışı', en: 'pytest Execution Flow' },
  steps: [
    {
      id: 1,
      icon: '🔍',
      label: { tr: 'Toplama (Collect)', en: 'Collect' },
      detail: {
        tr: 'pytest, test_ ile başlayan tüm dosyaları ve fonksiyonları tarar ve çalıştırılacak test listesini oluşturur.',
        en: 'pytest scans every file and function starting with test_ and builds the list of tests to run.',
      },
    },
    {
      id: 2,
      icon: '⚙️',
      label: { tr: "Fixture'lar Çalışır (Setup)", en: 'Fixtures Run (Setup)' },
      detail: {
        tr: 'Test fonksiyonunun ihtiyaç duyduğu fixture\'lar (setup kodu) sırayla tetiklenir — örneğin tarayıcı açılır, test verisi hazırlanır.',
        en: 'The fixtures (setup code) a test function depends on run in order — e.g. opening a browser, preparing test data.',
      },
    },
    {
      id: 3,
      icon: '▶',
      label: { tr: 'Test Çalışır (Run)', en: 'Test Runs' },
      detail: {
        tr: 'Test fonksiyonunun kendisi çalışır; içindeki assert ifadeleri değerlendirilir.',
        en: "The test function itself executes; the assert statements inside it are evaluated.",
      },
    },
    {
      id: 4,
      icon: '🧹',
      label: { tr: 'Teardown', en: 'Teardown' },
      detail: {
        tr: "Fixture'ların temizlik (cleanup) kodu çalışır — tarayıcı kapatılır, geçici veriler silinir.",
        en: "Each fixture's cleanup code runs — closing the browser, deleting temporary data.",
      },
    },
    {
      id: 5,
      icon: '📊',
      label: { tr: 'Rapor Üretilir', en: 'Report Generated' },
      detail: {
        tr: 'Her test için PASSED / FAILED / ERROR durumu belirlenir ve terminale veya bir HTML rapora yazılır.',
        en: 'A PASSED / FAILED / ERROR status is recorded for each test and printed to the terminal or an HTML report.',
      },
    },
  ],
}

const stepAnimationImportFlow = {
  type: 'step-animation',
  title: { tr: 'Python import Mekanizması', en: 'Python Import Mechanism' },
  steps: [
    {
      id: 1,
      icon: '🔎',
      label: { tr: 'Modül Aranır', en: 'Module Is Searched' },
      detail: {
        tr: 'Python, import edilen modülü sys.path listesindeki klasörlerde sırayla arar.',
        en: "Python searches for the imported module across the folders listed in sys.path, in order.",
      },
    },
    {
      id: 2,
      icon: '📦',
      label: { tr: 'Yüklenir (Load)', en: 'Module Is Loaded' },
      detail: {
        tr: 'Modül dosyası bulunur ve byte-code\'a derlenir (.pyc önbelleği oluşur).',
        en: 'The module file is found and compiled to bytecode (cached as a .pyc file).',
      },
    },
    {
      id: 3,
      icon: '▶',
      label: { tr: 'Çalıştırılır (Execute)', en: 'Module Code Executes' },
      detail: {
        tr: "Modülün İÇİNDEKİ TÜM KOD üstten alta BİR KEZ çalıştırılır — fonksiyon/class tanımları da bu sırada oluşturulur.",
        en: 'ALL of the code inside the module runs top-to-bottom EXACTLY ONCE — function/class definitions are created during this pass too.',
      },
    },
    {
      id: 4,
      icon: '💾',
      label: { tr: "sys.modules'e Kaydedilir", en: 'Cached in sys.modules' },
      detail: {
        tr: "Modül, sys.modules sözlüğüne kaydedilir. Aynı modülü TEKRAR import edersen, kod tekrar ÇALIŞMAZ — direkt cache'den okunur.",
        en: "The module gets cached in the sys.modules dict. Importing the SAME module AGAIN does NOT re-run its code — it's read straight from the cache.",
      },
    },
  ],
}

// --- INTERACTIVE DIAGRAM BLOCKS ---
const interactiveDiagramTestPyramid = {
  type: 'interactive-diagram',
  variant: 'pyramid',
  title: { tr: 'Test Piramidi', en: 'Test Pyramid' },
  nodes: [
    {
      id: 'e2e',
      label: { tr: 'E2E Testler', en: 'E2E Tests' },
      color: '#ef4444',
      detail: {
        tr: 'Gerçek bir kullanıcı gibi tüm uygulamayı baştan sona test eder (örn. Selenium/Playwright ile giriş yap → sepete ekle → ödeme yap). Yavaş ve pahalıdır — az sayıda olmalı.',
        en: 'Tests the whole application end-to-end like a real user (e.g. with Selenium/Playwright: log in → add to cart → checkout). Slow and expensive — there should be few of these.',
      },
      stats: {
        count: '~10',
        speed: { tr: 'Yavaş', en: 'Slow' },
        cost: { tr: 'Yüksek', en: 'High' },
      },
    },
    {
      id: 'integration',
      label: { tr: 'Integration', en: 'Integration' },
      color: '#f59e0b',
      detail: {
        tr: 'Servisler arası etkileşimi test eder (örn. API çağrısının veritabanına doğru yazıp yazmadığı). E2E\'den hızlı, unit\'ten daha yavaştır.',
        en: 'Tests interaction between services (e.g. whether an API call writes correctly to the database). Faster than E2E, slower than unit.',
      },
      stats: {
        count: '~100',
        speed: { tr: 'Orta', en: 'Medium' },
        cost: { tr: 'Orta', en: 'Medium' },
      },
    },
    {
      id: 'unit',
      label: { tr: 'Unit Testler', en: 'Unit Tests' },
      color: '#22c55e',
      detail: {
        tr: 'Tek bir fonksiyonu/metodu izole şekilde test eder — dış bağımlılık yoktur (mock kullanılır). Hızlı, ucuz ve çok sayıda olmalı.',
        en: 'Tests a single function/method in isolation — no external dependencies (mocks are used instead). Fast, cheap, and there should be lots of them.',
      },
      stats: {
        count: '~1000',
        speed: { tr: 'Hızlı', en: 'Fast' },
        cost: { tr: 'Düşük', en: 'Low' },
      },
    },
  ],
}

// --- CHALLENGE BLOCKS (mini görevler) ---
const challengeAssertVsIs = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-assert-01',
  question: {
    tr: "Python'da iki string'in İÇERİK olarak eşit olup olmadığını kontrol etmek için hangi operatörü kullanmalısın?",
    en: 'Which operator should you use to check if two strings are equal in VALUE in Python?',
  },
  options: [
    {
      id: 'a',
      text: 'is',
      correct: false,
      explanation: {
        tr: '"is" kimlik (aynı bellek nesnesi) kontrolü yapar, değer eşitliğini değil. Bazen string\'ler için işe yarar gibi görünse de (interning yüzünden) güvenilir değildir.',
        en: '"is" checks identity (same memory object), not value equality. It may seem to work for strings due to interning, but it\'s unreliable.',
      },
    },
    {
      id: 'b',
      text: '==',
      correct: true,
      explanation: {
        tr: '"==" iki nesnenin İÇERİĞİNİN eşit olup olmadığını kontrol eder — değer karşılaştırması için doğru operatör budur.',
        en: '"==" checks whether the CONTENTS of two objects are equal — this is the correct operator for value comparison.',
      },
    },
    {
      id: 'c',
      text: '=',
      correct: false,
      explanation: {
        tr: '"=" atama operatörüdür, karşılaştırma yapmaz. "if x = 5" yazmak SyntaxError verir.',
        en: '"=" is the assignment operator, not comparison. Writing "if x = 5" raises a SyntaxError.',
      },
    },
  ],
  xpReward: 10,
}

const challengeFixtureScope = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-fixture-scope-01',
  question: {
    tr: 'Aynı veritabanı bağlantısını TÜM test dosyaları arasında bir kere kurup paylaşmak istiyorsun (performans için). Hangi fixture scope\'unu seçersin?',
    en: 'You want to set up the same database connection ONCE and share it across ALL test files (for performance). Which fixture scope do you choose?',
  },
  options: [
    {
      id: 'a',
      text: { tr: 'function (varsayılan)', en: 'function (default)' },
      correct: false,
      explanation: {
        tr: '"function" scope\'u her TEK test fonksiyonu için fixture\'ı yeniden çalıştırır — paylaşım yok, en yavaş seçenek.',
        en: '"function" scope re-runs the fixture for EVERY single test function — no sharing, the slowest option.',
      },
    },
    {
      id: 'b',
      text: 'session',
      correct: true,
      explanation: {
        tr: '"session" scope, fixture\'ı TÜM test çalıştırması boyunca sadece BİR KEZ kurar ve tüm dosyalar arasında paylaşır — tam istediğin bu.',
        en: '"session" scope sets up the fixture only ONCE for the entire test run and shares it across all files — exactly what you want.',
      },
    },
    {
      id: 'c',
      text: 'class',
      correct: false,
      explanation: {
        tr: '"class" scope sadece aynı test CLASS\'ı içindeki testler arasında paylaşılır, dosyalar arası paylaşım sağlamaz.',
        en: '"class" scope is only shared between tests in the same test CLASS — it won\'t share across files.',
      },
    },
  ],
  xpReward: 15,
}

const challengeParametrize = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-parametrize-01',
  question: {
    tr: 'Aynı test fonksiyonunu 3 farklı email girdisiyle (geçerli, boş, @ işaretsiz) çalıştırmak istiyorsun. En doğru pytest yaklaşımı hangisi?',
    en: "You want to run the same test function with 3 different email inputs (valid, empty, missing @). What's the correct pytest approach?",
  },
  options: [
    {
      id: 'a',
      text: { tr: '3 ayrı test fonksiyonu yazmak (test_email_1, test_email_2, test_email_3)', en: 'Write 3 separate test functions (test_email_1, test_email_2, test_email_3)' },
      correct: false,
      explanation: {
        tr: 'Çalışır ama kod tekrarına yol açar — mantık aynı, sadece veri değişiyor. Bakımı zorlaşır.',
        en: 'It works, but duplicates logic — only the data changes. Harder to maintain.',
      },
    },
    {
      id: 'b',
      text: { tr: '@pytest.mark.parametrize ile tek fonksiyon, 3 veri seti', en: 'A single function with @pytest.mark.parametrize and 3 data sets' },
      correct: true,
      explanation: {
        tr: 'parametrize, aynı test mantığını farklı girdilerle ÇOĞALTIR — kod tekrarı olmaz, her girdi ayrı bir test olarak raporlanır.',
        en: 'parametrize MULTIPLIES the same test logic across different inputs — no duplication, and each input is reported as its own test.',
      },
    },
    {
      id: 'c',
      text: { tr: 'Bir for döngüsü içinde 3 assert yazmak', en: 'Write 3 asserts inside a for loop' },
      correct: false,
      explanation: {
        tr: 'İlk assert fail ettiğinde döngü durur — diğer 2 girdi hiç test edilmemiş gibi görünür, hangi girdinin başarısız olduğu raporda görünmez.',
        en: "When the first assert fails, the loop stops — the other 2 inputs look untested, and the report won't show which input actually failed.",
      },
    },
  ],
  xpReward: 15,
}

const challengeConftest = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-conftest-01',
  question: {
    tr: "conftest.py dosyasının pytest projelerindeki temel amacı nedir?",
    en: 'What is the main purpose of a conftest.py file in pytest projects?',
  },
  options: [
    {
      id: 'a',
      text: { tr: 'Test sonuçlarının raporlandığı HTML dosyası', en: 'The HTML file where test results get reported' },
      correct: false,
      explanation: {
        tr: 'Hayır, raporlama pytest-html gibi eklentilerle yapılır. conftest.py rapor üretmez.',
        en: 'No, reporting is done via plugins like pytest-html. conftest.py does not generate reports.',
      },
    },
    {
      id: 'b',
      text: { tr: "Birden fazla test dosyasının paylaştığı fixture'ları tanımlamak için özel bir dosya", en: 'A special file for defining fixtures shared across multiple test files' },
      correct: true,
      explanation: {
        tr: "conftest.py, pytest tarafından otomatik keşfedilen özel bir dosyadır — içindeki fixture'lar import etmeden, aynı klasördeki/alt klasördeki TÜM test dosyalarına otomatik olarak erişilebilir olur.",
        en: 'conftest.py is a special file pytest auto-discovers — fixtures defined in it become automatically available to ALL test files in the same or nested folders, without any import.',
      },
    },
    {
      id: 'c',
      text: { tr: 'Projenin bağımlılıklarını listeleyen dosya', en: "The file that lists the project's dependencies" },
      correct: false,
      explanation: {
        tr: "Bağımlılıklar requirements.txt veya pyproject.toml'da listelenir, conftest.py'da değil.",
        en: 'Dependencies are listed in requirements.txt or pyproject.toml, not conftest.py.',
      },
    },
  ],
  xpReward: 10,
}

const challengeMark = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-mark-01',
  question: {
    tr: 'Yavaş çalışan (örn. 30 saniye süren) bir E2E testini, hızlı CI koşumlarında ATLAMAK istiyorsun ama gerektiğinde manuel çalıştırabilmek istiyorsun. Doğru yaklaşım nedir?',
    en: "You want to SKIP a slow E2E test (e.g. 30 seconds) during fast CI runs, but still be able to run it manually when needed. What's the right approach?",
  },
  options: [
    {
      id: 'a',
      text: { tr: 'Testi yorum satırı yapmak (# ile baştan kapatmak)', en: 'Comment the test out (disable it with #)' },
      correct: false,
      explanation: {
        tr: 'Yorum satırı yapılan kod pytest tarafından hiç görülmez/toplanmaz — testi tamamen kaybedersin, geri açmak da kolay unutulur.',
        en: "Commented-out code is invisible to pytest entirely — you effectively lose the test, and it's easy to forget to re-enable it.",
      },
    },
    {
      id: 'b',
      text: { tr: "@pytest.mark.slow ile işaretlemek ve CI'da \"-m 'not slow'\" ile çalıştırmak", en: 'Mark it with @pytest.mark.slow and run CI with "-m \'not slow\'"' },
      correct: true,
      explanation: {
        tr: "mark, testi etiketler ama SİLMEZ. CI'da \"-m 'not slow'\" ile bu testleri atlarsın, ama \"pytest -m slow\" ile istediğinde manuel çalıştırabilirsin.",
        en: 'A mark labels the test without deleting it. CI can skip it with "-m \'not slow\'", while you can still run it manually with "pytest -m slow".',
      },
    },
    {
      id: 'c',
      text: { tr: "Testi başka bir Git branch'ine taşımak", en: 'Move the test to a different Git branch' },
      correct: false,
      explanation: {
        tr: 'Bu testi ana koddan tamamen ayırır ve bakımını/senkronizasyonunu çok daha karmaşık hale getirir — mark kullanmak çok daha basit.',
        en: 'This completely separates the test from the main codebase and makes maintenance far more complex — a mark is much simpler.',
      },
    },
  ],
  xpReward: 15,
}

const challengeExceptionBestPractice = {
  type: 'challenge',
  variant: 'multiple-choice',
  id: 'ch-py-exception-01',
  question: {
    tr: 'Bir API çağrısı zaman aşımına (timeout) uğrayabilir. En iyi pratik hangisidir?',
    en: 'An API call might time out. What is the best practice here?',
  },
  options: [
    {
      id: 'a',
      text: { tr: "try/except hiç kullanmamak, hata olursa program çöksün", en: 'Skip try/except entirely — let the program crash on error' },
      correct: false,
      explanation: {
        tr: 'Beklenen bir senaryo (network sorunları) için programın çökmesi kötü bir kullanıcı/test deneyimi yaratır ve gerçek sorunu maskeler.',
        en: 'Letting the program crash for an expected scenario (network issues) creates a bad experience and can mask the real underlying issue.',
      },
    },
    {
      id: 'b',
      text: 'except requests.exceptions.Timeout:',
      correct: true,
      explanation: {
        tr: 'Spesifik exception yakalamak, SADECE beklediğin hatayı (timeout) ele almanı sağlar; beklenmeyen başka hatalar (örn. programlama hatası) gizlenmez.',
        en: "Catching a specific exception means you handle ONLY the error you expect (timeout); other unexpected errors (like a programming bug) won't be silently hidden.",
      },
    },
    {
      id: 'c',
      text: 'except:',
      correct: false,
      explanation: {
        tr: 'Çıplak "except:" HER hatayı yutar (KeyboardInterrupt dahil) ve gerçek sebebi gizleyerek debug etmeyi imkansızlaştırır.',
        en: 'A bare "except:" swallows EVERY error (even KeyboardInterrupt) and hides the real cause, making debugging very hard.',
      },
    },
  ],
  xpReward: 15,
}

const challengePytestOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-pytest-01',
  question: {
    tr: 'pytest bir testi çalıştırırken adımları doğru sıraya diz.',
    en: 'Arrange the steps in the correct order for how pytest runs a test.',
  },
  items: [
    { id: '1', text: { tr: 'Test Toplanır (Collect)', en: 'Collect' }, order: 1 },
    { id: '2', text: { tr: "Fixture'lar Çalışır (Setup)", en: 'Setup (fixtures run)' }, order: 2 },
    { id: '3', text: { tr: 'Test Çalışır (Run)', en: 'Run' }, order: 3 },
    { id: '4', text: { tr: 'Teardown', en: 'Teardown' }, order: 4 },
    { id: '5', text: { tr: 'Rapor Üretilir', en: 'Report' }, order: 5 },
  ],
  xpReward: 20,
}

const challengeInheritanceOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-inheritance-01',
  question: {
    tr: "SportsCar(Car), Car(Vehicle) şeklinde tanımlanmış. Python, SportsCar üzerinde olmayan bir metodu ararken hangi sırayla sınıfları tarar?",
    en: 'SportsCar(Car) and Car(Vehicle) are defined. When Python looks for a method not found on SportsCar, in what order does it search the classes?',
  },
  items: [
    { id: '1', text: { tr: 'SportsCar (kendisi)', en: 'SportsCar (itself)' }, order: 1 },
    { id: '2', text: { tr: 'Car (ebeveyn)', en: 'Car (parent)' }, order: 2 },
    { id: '3', text: { tr: 'Vehicle (büyük ebeveyn)', en: 'Vehicle (grandparent)' }, order: 3 },
    { id: '4', text: { tr: "object (Python'daki en temel sınıf)", en: "object (Python's base class)" }, order: 4 },
  ],
  xpReward: 20,
}

const challengeCiOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-ci-01',
  question: {
    tr: "Tipik bir CI/CD pipeline'ında adımları doğru sıraya diz.",
    en: 'Arrange the steps in a typical CI/CD pipeline in the correct order.',
  },
  items: [
    { id: '1', text: { tr: 'Kod push edilir / PR açılır', en: 'Code is pushed / PR opened' }, order: 1 },
    { id: '2', text: { tr: 'Bağımlılıklar kurulur (pip install)', en: 'Dependencies are installed (pip install)' }, order: 2 },
    { id: '3', text: { tr: 'Testler çalıştırılır (pytest)', en: 'Tests run (pytest)' }, order: 3 },
    { id: '4', text: { tr: 'Build/Deploy adımı tetiklenir (testler geçtiyse)', en: 'Build/Deploy step triggers (if tests passed)' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeFillAssert = {
  type: 'challenge',
  variant: 'fill-blank',
  id: 'ch-py-fill-assert-01',
  instruction: {
    tr: 'Aşağıdaki assert ifadesini tamamla: sonucun beklenen değere EŞİT olduğunu kontrol et.',
    en: 'Complete the assert statement: check that the result EQUALS the expected value.',
  },
  codeTemplate: 'assert result {BLANK} expected',
  answer: '==',
  alternatives: [],
  explanation: {
    tr: '"==" iki değerin eşit olup olmadığını kontrol eder — assert ifadelerinde en yaygın kullanılan karşılaştırma budur.',
    en: '"==" checks whether two values are equal — this is the most common comparison used in assert statements.',
  },
  xpReward: 10,
}

const challengeFillFixture = {
  type: 'challenge',
  variant: 'fill-blank',
  id: 'ch-py-fill-fixture-01',
  instruction: {
    tr: "Bu fonksiyonu bir pytest fixture'ı yapan decorator'ı yaz.",
    en: 'Write the decorator that turns this function into a pytest fixture.',
  },
  codeTemplate: '@pytest.{BLANK}\ndef db_connection():\n    return connect_to_test_db()',
  answer: 'fixture',
  alternatives: ['fixture()'],
  explanation: {
    tr: '@pytest.fixture (parantezsiz) ve @pytest.fixture() (parantezli, argüman yoksa) ikisi de geçerlidir — pytest bu fonksiyonu bir fixture olarak tanır.',
    en: '@pytest.fixture (no parens) and @pytest.fixture() (with parens, when there are no arguments) are both valid — pytest recognizes this function as a fixture either way.',
  },
  xpReward: 15,
}

const challengeFillParametrize = {
  type: 'challenge',
  variant: 'fill-blank',
  id: 'ch-py-fill-parametrize-01',
  instruction: {
    tr: "Aynı testi farklı değerlerle birden çok kez çalıştıran decorator'ı tamamla.",
    en: 'Complete the decorator that runs the same test multiple times with different values.',
  },
  codeTemplate: '@pytest.mark.{BLANK}("value", [1, 2, 3])\ndef test_is_positive(value):\n    assert value > 0',
  answer: 'parametrize',
  alternatives: [],
  explanation: {
    tr: '@pytest.mark.parametrize, aynı test fonksiyonunu listede verilen her değer için bir kez çalıştırır — burada test 3 kez çalışır (1, 2 ve 3 için).',
    en: '@pytest.mark.parametrize runs the same test function once for each value in the list — here the test runs 3 times (for 1, 2, and 3).',
  },
  xpReward: 15,
}

const challengeFillWith = {
  type: 'challenge',
  variant: 'fill-blank',
  id: 'ch-py-fill-with-01',
  instruction: {
    tr: 'Bir dosyayı açıp, blok bittiğinde otomatik olarak kapatan yapıyı tamamla.',
    en: 'Complete the construct that opens a file and automatically closes it when the block ends.',
  },
  codeTemplate: '{BLANK} open("data.json") as f:\n    data = f.read()',
  answer: 'with',
  alternatives: [],
  explanation: {
    tr: '"with" bir context manager başlatır — blok bittiğinde (hata olsa da olmasa da) dosyayı otomatik kapatır. f.close() yazmana gerek kalmaz.',
    en: '"with" starts a context manager — it automatically closes the file when the block ends (whether or not an error occurred). You never need to write f.close().',
  },
  xpReward: 10,
}

const challengeBugSpotAssert = {
  type: 'challenge',
  variant: 'bug-spot',
  id: 'ch-py-bugspot-assert-01',
  instruction: { tr: 'Bu test fonksiyonunda hatalı satıra tıkla.', en: 'Click the line that contains the bug.' },
  lines: [
    { id: 1, code: 'def test_user_count():', hasBug: false },
    { id: 2, code: '    users = get_all_users()', hasBug: false },
    {
      id: 3,
      code: '    assert len(users) = 5',
      hasBug: true,
      explanation: {
        tr: '"=" atama operatörüdür, karşılaştırma için "==" kullanılmalı. "assert len(users) = 5" SyntaxError verir.',
        en: '"=" is the assignment operator; comparison needs "==". "assert len(users) = 5" raises a SyntaxError.',
      },
    },
    { id: 4, code: '    return True', hasBug: false },
  ],
  xpReward: 15,
}

const challengeBugSpotFixture = {
  type: 'challenge',
  variant: 'bug-spot',
  id: 'ch-py-bugspot-fixture-01',
  instruction: { tr: 'Bu fixture tanımında hatalı satıra tıkla.', en: 'Click the line that contains the bug.' },
  lines: [
    { id: 1, code: '@pytest.fixture(scope="function")', hasBug: false },
    { id: 2, code: 'def browser():', hasBug: false },
    { id: 3, code: '    driver = webdriver.Chrome()', hasBug: false },
    {
      id: 4,
      code: '    return driver',
      hasBug: true,
      explanation: {
        tr: '"return" kullanmak, fixture\'ın testten sonra çalışması gereken temizlik (driver.quit()) kodunu ASLA ÇALIŞTIRMAZ. "yield driver" kullanılmalı — test bitince kontrol fixture\'a geri döner ve yield sonrası gelen temizlik kodu çalışır.',
        en: 'Using "return" means any cleanup code (driver.quit()) meant to run AFTER the test NEVER EXECUTES. Use "yield driver" instead — control returns to the fixture after the test, running the cleanup code that follows the yield.',
      },
    },
  ],
  xpReward: 20,
}

const challengeBugSpotException = {
  type: 'challenge',
  variant: 'bug-spot',
  id: 'ch-py-bugspot-exception-01',
  instruction: { tr: 'Bu API çağrısı kodunda hatalı satıra tıkla.', en: 'Click the line that contains the bug.' },
  lines: [
    { id: 1, code: 'def fetch_user_profile(user_id):', hasBug: false },
    { id: 2, code: '    response = requests.get(f"/users/{user_id}", timeout=5)', hasBug: false },
    {
      id: 3,
      code: '    data = response.json()',
      hasBug: true,
      explanation: {
        tr: 'response.json() çağrısından önce status_code kontrol edilmiyor. İstek 404/500 dönerse .json() anlamsız bir hata gövdesini parse eder — response.raise_for_status() veya bir status_code kontrolü eklenmeli.',
        en: "response.json() is called without checking status_code first. If the request returns 404/500, .json() ends up parsing a meaningless error body — add response.raise_for_status() or a status_code check.",
      },
    },
    { id: 4, code: '    return data["profile"]', hasBug: false },
  ],
  xpReward: 20,
}

// --- PILOT: drag-and-drop exercises placed right after their matching code
// block (not bunched at tab-end) — see Operators / Conditions & Loops /
// Functions & Lambda tab assembly below.
const challengeOperatorPrecedenceOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-operator-precedence-01',
  question: {
    tr: 'result = 7 + 2 * 3 ** 2 % 5 satırını Python\'ın gerçekte hesapladığı sırayla diz (önce hangi operatör çalışır?).',
    en: 'Arrange the steps in the order Python actually evaluates result = 7 + 2 * 3 ** 2 % 5 (which operator runs first?).',
  },
  items: [
    { id: '1', text: { tr: '3 ** 2 → 9   (üs alma EN YÜKSEK önceliğe sahiptir)', en: '3 ** 2 → 9   (exponent has the HIGHEST precedence)' }, order: 1 },
    { id: '2', text: { tr: '2 * 9 → 18   (çarpma, üsten sonra soldan sağa çalışır)', en: '2 * 9 → 18   (multiplication runs left-to-right, after exponent)' }, order: 2 },
    { id: '3', text: { tr: '18 % 5 → 3   (mod, çarpma ile aynı önceliktedir, soldan sağa)', en: '18 % 5 → 3   (modulo shares precedence with *, evaluated left-to-right)' }, order: 3 },
    { id: '4', text: { tr: '7 + 3 → 10   (toplama EN SON çalışır)', en: '7 + 3 → 10   (addition runs LAST)' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeForLoopOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-forloop-01',
  question: {
    tr: 'Bir for döngüsüyle API endpoint\'lerini test eden script\'i yazma adımlarını doğru sıraya diz.',
    en: 'Arrange the steps for writing a for-loop that tests a list of API endpoints, in the correct order.',
  },
  items: [
    { id: '1', text: { tr: 'Test edilecek endpoint\'leri bir liste içinde tanımla', en: 'Define the endpoints to test as a list' }, order: 1 },
    { id: '2', text: { tr: "\"for endpoint in api_endpoints:\" ile döngüyü başlat", en: 'Start the loop with "for endpoint in api_endpoints:"' }, order: 2 },
    { id: '3', text: { tr: 'Döngü GÖVDESİNDE (girintili) her endpoint için isteği çalıştır ve sonucu kontrol et', en: "Inside the loop BODY (indented), make the request for each endpoint and check the result" }, order: 3 },
    { id: '4', text: { tr: 'Sonucu bir results listesine ekle veya print ile raporla', en: 'Append the result to a results list, or report it with print' }, order: 4 },
    { id: '5', text: { tr: 'Döngü BİTTİKTEN SONRA (girintisiz), toplam pass/fail sayısını hesapla', en: 'AFTER the loop ends (no indent), calculate the total pass/fail count' }, order: 5 },
  ],
  xpReward: 15,
}

const challengeFunctionArgsOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-function-args-01',
  question: {
    tr: 'run_test(url, method="GET", timeout=30) çağrılırken Python parametreleri hangi sırayla eşleştirir?',
    en: 'When calling run_test(url, method="GET", timeout=30), in what order does Python match the parameters?',
  },
  items: [
    { id: '1', text: { tr: 'Önce pozisyonel (positional) argümanlar sırayla eşleştirilir', en: 'Positional arguments are matched first, in order' }, order: 1 },
    { id: '2', text: { tr: 'Sonra keyword argümanlar isimlerine göre eşleştirilir', en: 'Then keyword arguments are matched by name' }, order: 2 },
    { id: '3', text: { tr: 'Eşleşmeyen parametreler için tanımdaki varsayılan (default) değerler kullanılır', en: "Parameters still unmatched fall back to their default values from the definition" }, order: 3 },
    { id: '4', text: { tr: 'Varsayılanı olmayan zorunlu bir parametre hâlâ karşılanmadıysa TypeError fırlatılır', en: 'If a required parameter with no default is still unfilled, Python raises a TypeError' }, order: 4 },
  ],
  xpReward: 15,
}

// --- BATCH 2: step-animation + order-sort for Intro, Installation, Syntax,
// Variables&Types, Strings&Booleans, Operators, Lists&Tuples, Sets&Dicts,
// Conditions&Loops, Functions&Lambda, Classes&OOP (one of each per tab,
// placed right after that tab's taught content, before the Feynman/playground
// appendix already in the assembly line). ---

const stepAnimationScriptRun = {
  type: 'step-animation',
  title: { tr: 'Bir Python Scripti Çalıştırıldığında Ne Olur', en: 'What Happens When a Python Script Runs' },
  steps: [
    { id: 1, icon: '💾', label: { tr: 'Dosya Kaydedilir', en: 'File Is Saved' }, detail: { tr: 'Kod ".py" uzantılı bir dosyaya kaydedilir, örneğin test_login.py.', en: 'Code is saved to a file ending in ".py", e.g. test_login.py.' } },
    { id: 2, icon: '⌨️', label: { tr: 'Terminalden Çalıştırılır', en: 'Run From the Terminal' }, detail: { tr: 'Terminalde "python test_login.py" yazılır ve Enter\'a basılır.', en: 'You type "python test_login.py" in the terminal and press Enter.' } },
    { id: 3, icon: '📖', label: { tr: 'Yorumlayıcı Satır Satır Okur', en: 'Interpreter Reads Line by Line' }, detail: { tr: 'Python yorumlayıcısı dosyayı üstten alta, satır satır okur — Java\'daki gibi önce derleme adımı yoktur.', en: 'The Python interpreter reads the file top-to-bottom, line by line — there is no separate compile step like in Java.' } },
    { id: 4, icon: '⚙️', label: { tr: 'Kod Sırayla Çalışır', en: 'Code Executes in Order' }, detail: { tr: 'Her satır okunduğu anda hemen çalıştırılır; fonksiyon/class tanımları bu sırada belleğe alınır ama henüz çalışmaz.', en: 'Each line executes as soon as it is read; function/class definitions are stored in memory at this point but not run yet.' } },
    { id: 5, icon: '✅', label: { tr: 'Program Sona Erer', en: 'Program Finishes' }, detail: { tr: 'Dosyanın sonuna gelindiğinde program sona erer ve çıktı terminalde görünür olur.', en: 'When the end of the file is reached, the program finishes and its output is visible in the terminal.' } },
  ],
}

const challengeScriptRunOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-script-run-01',
  question: { tr: 'Bir Python scriptini sıfırdan çalıştırma adımlarını doğru sıraya diz.', en: 'Arrange the steps for running a Python script from scratch, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'Kodu bir .py dosyasına kaydet (örn. test_login.py)', en: 'Save the code to a .py file (e.g. test_login.py)' }, order: 1 },
    { id: '2', text: { tr: 'Terminali aç ve dosyanın bulunduğu klasöre git', en: 'Open a terminal and navigate to the file\'s folder' }, order: 2 },
    { id: '3', text: { tr: '"python test_login.py" komutunu yaz ve Enter\'a bas', en: 'Type "python test_login.py" and press Enter' }, order: 3 },
    { id: '4', text: { tr: 'Çıktıyı terminalde oku', en: 'Read the output in the terminal' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationInstallFlow = {
  type: 'step-animation',
  title: { tr: 'Python Kurulum Akışı', en: 'Python Installation Flow' },
  steps: [
    { id: 1, icon: '⬇️', label: { tr: 'İndir', en: 'Download' }, detail: { tr: 'python.org/downloads adresinden işletim sistemine uygun yükleyici indirilir (Python 2 DEĞİL, Python 3.x).', en: 'Download the installer for your OS from python.org/downloads (Python 3.x, NOT Python 2).' } },
    { id: 2, icon: '⚙️', label: { tr: 'Yükle', en: 'Install' }, detail: { tr: 'Yükleyici çalıştırılır. Windows\'ta KRİTİK adım: "Add Python to PATH" kutusu işaretlenmelidir.', en: 'Run the installer. On Windows, the CRITICAL step is checking "Add Python to PATH".' } },
    { id: 3, icon: '✅', label: { tr: 'Doğrula', en: 'Verify' }, detail: { tr: 'Terminalde "python --version" çalıştırılır — bir sürüm numarası dönmelidir.', en: 'Run "python --version" in the terminal — it should print a version number.' } },
    { id: 4, icon: '📦', label: { tr: 'Sanal Ortam Oluştur', en: 'Create a Virtual Environment' }, detail: { tr: '"python -m venv venv" ile her proje için izole bir ortam oluşturulur, bağımlılık çakışmaları önlenir.', en: 'Run "python -m venv venv" to create an isolated environment per project, avoiding dependency conflicts.' } },
    { id: 5, icon: '⬇️', label: { tr: 'Bağımlılıkları Kur', en: 'Install Dependencies' }, detail: { tr: 'Sanal ortam aktifken "pip install -r requirements.txt" ile gerekli paketler kurulur.', en: 'With the virtual environment active, run "pip install -r requirements.txt" to install required packages.' } },
  ],
}

const challengeVenvOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-venv-01',
  question: { tr: 'Bir sanal ortam (venv) oluşturup aktifleştirme adımlarını doğru sıraya diz.', en: 'Arrange the steps for creating and activating a virtual environment (venv), in the correct order.' },
  items: [
    { id: '1', text: { tr: '"python -m venv venv" komutuyla sanal ortamı oluştur', en: 'Create the virtual environment with "python -m venv venv"' }, order: 1 },
    { id: '2', text: { tr: 'Mac/Linux\'ta "source venv/bin/activate" ile aktifleştir', en: 'Activate it on Mac/Linux with "source venv/bin/activate"' }, order: 2 },
    { id: '3', text: { tr: 'Terminal isteminde "(venv)" önekinin göründüğünü doğrula', en: 'Confirm the "(venv)" prefix now appears in the terminal prompt' }, order: 3 },
    { id: '4', text: { tr: '"pip install -r requirements.txt" ile bağımlılıkları kur', en: 'Install dependencies with "pip install -r requirements.txt"' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationIndentationBlock = {
  type: 'step-animation',
  title: { tr: 'Python Bir Kod Bloğunu Nasıl Tanır', en: 'How Python Recognizes a Code Block' },
  steps: [
    { id: 1, icon: '🔹', label: { tr: 'Satır ":" ile Biter', en: 'Line Ends With ":"' }, detail: { tr: 'if, for, def, class gibi bir satır iki nokta (:) ile sona erer — bu, "bir blok başlıyor" sinyalidir.', en: 'A line like if, for, def, class ends with a colon (:) — this signals "a block is starting".' } },
    { id: 2, icon: '➡️', label: { tr: 'Alt Satır Girintilenir', en: 'Next Line Is Indented' }, detail: { tr: 'Bir sonraki satır 4 boşluk (veya 1 tab) içeri kaydırılır — Java\'daki { ile aynı görevi görür.', en: 'The next line is indented by 4 spaces (or 1 tab) — this does the same job as { in Java.' } },
    { id: 3, icon: '🟰', label: { tr: 'Aynı Girinti = Aynı Blok', en: 'Same Indent = Same Block' }, detail: { tr: 'Aynı girinti seviyesindeki ardışık satırlar aynı bloğa aittir.', en: 'Consecutive lines at the same indent level belong to the same block.' } },
    { id: 4, icon: '⬅️', label: { tr: 'Girinti Azalınca Blok Biter', en: 'Block Ends on Dedent' }, detail: { tr: 'Girinti seviyesi geri azaldığında (dedent) blok sona erer — Java\'daki } ile aynı görevi görür.', en: 'When the indent level decreases (dedent), the block ends — this does the same job as } in Java.' } },
    { id: 5, icon: '🚫', label: { tr: 'Tutarsız Girinti = Hata', en: 'Inconsistent Indent = Error' }, detail: { tr: 'Aynı blok içinde girintiler tutarsızsa (örn. 4 ve 5 boşluk karışık) Python IndentationError fırlatır.', en: 'If indentation within the same block is inconsistent (e.g. mixing 4 and 5 spaces), Python raises an IndentationError.' } },
  ],
}

const challengeIfElseOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-ifelse-01',
  question: { tr: 'Aşağıdaki satırları geçerli bir if/else bloğu oluşturacak şekilde sıraya diz.', en: 'Arrange the lines below into a valid if/else block, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'if age >= 18:', en: 'if age >= 18:' }, order: 1 },
    { id: '2', text: { tr: '    print("Adult")   ← girintili', en: '    print("Adult")   ← indented' }, order: 2 },
    { id: '3', text: { tr: 'else:   ← if ile aynı girinti', en: 'else:   ← same indent as if' }, order: 3 },
    { id: '4', text: { tr: '    print("Minor")   ← girintili', en: '    print("Minor")   ← indented' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationVariableAssignment = {
  type: 'step-animation',
  title: { tr: 'Python\'da Değişken Ataması Ne Yapar', en: 'What a Python Variable Assignment Actually Does' },
  steps: [
    { id: 1, icon: '🆕', label: { tr: 'Nesne Oluşturulur', en: 'Object Is Created' }, detail: { tr: 'x = 5 yazıldığında Python bellekte bir int nesnesi (5) oluşturur.', en: 'When you write x = 5, Python creates an int object (5) in memory.' } },
    { id: 2, icon: '🔗', label: { tr: 'İsim Nesneye Bağlanır', en: 'Name Is Bound to the Object' }, detail: { tr: '"x" bir kutu DEĞİLDİR — bu nesneye işaret eden bir ETİKETtir (referans).', en: '"x" is not a box — it is a LABEL (reference) pointing at that object.' } },
    { id: 3, icon: '🔁', label: { tr: 'Yeniden Atama Yeni Nesne Oluşturur', en: 'Reassignment Creates a New Object' }, detail: { tr: 'x = "hello" yazıldığında Python YENİ bir string nesnesi oluşturur — eski int nesnesi değişmez.', en: 'When you write x = "hello", Python creates a NEW string object — the old int object is not modified.' } },
    { id: 4, icon: '➡️', label: { tr: 'Etiket Yeni Nesneye Kayar', en: 'Label Moves to the New Object' }, detail: { tr: '"x" etiketi artık string nesnesine işaret eder; int nesnesine artık hiçbir isim bakmıyordur.', en: 'The "x" label now points at the string object; nothing points at the int object anymore.' } },
    { id: 5, icon: '🗑️', label: { tr: 'Eski Nesne Çöp Toplanır', en: 'Old Object Gets Garbage Collected' }, detail: { tr: 'Kendisine bakan hiçbir isim kalmayan eski int nesnesi, Python\'ın garbage collector\'ı tarafından bellekten silinir.', en: 'With no names pointing at it, the old int object is eventually removed from memory by Python\'s garbage collector.' } },
  ],
}

const challengeCastingOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-casting-01',
  question: { tr: '"3.14" string\'ini güvenle bir tam sayıya çevirme adımlarını doğru sıraya diz.', en: 'Arrange the steps for safely converting the string "3.14" into an integer, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'user_input = "3.14"   ← bir string', en: 'user_input = "3.14"   ← a string' }, order: 1 },
    { id: '2', text: { tr: 'as_float = float(user_input)   ← önce ondalıklı sayıya çevir', en: 'as_float = float(user_input)   ← convert to a decimal first' }, order: 2 },
    { id: '3', text: { tr: 'as_int = int(as_float)   ← sonra tam sayıya çevir', en: 'as_int = int(as_float)   ← then convert to an integer' }, order: 3 },
    { id: '4', text: { tr: 'int(user_input) doğrudan denenirse ValueError fırlatılır', en: 'Trying int(user_input) directly would raise a ValueError' }, order: 4 },
  ],
  xpReward: 15,
}

const stepAnimationStringSlicing = {
  type: 'step-animation',
  title: { tr: 'Python String Slicing Nasıl Çalışır', en: 'How Python String Slicing Works' },
  steps: [
    { id: 1, icon: '✂️', label: { tr: 'Sözdizimi: [start:stop:step]', en: 'Syntax: [start:stop:step]' }, detail: { tr: 'text[start:stop:step] ile string\'in bir parçası alınır.', en: 'text[start:stop:step] extracts a piece of the string.' } },
    { id: 2, icon: '▶', label: { tr: 'start DAHİLDİR', en: 'start Is INCLUDED' }, detail: { tr: 'Kesme, start index\'indeki karakterle BAŞLAR (o karakter sonuca dahildir).', en: 'The slice STARTS at the start index (that character IS included).' } },
    { id: 3, icon: '⏹', label: { tr: 'stop HARİÇ TUTULUR', en: 'stop Is EXCLUDED' }, detail: { tr: 'Kesme, stop index\'inden ÖNCE durur — o indexteki karakter sonuca dahil EDİLMEZ. En yaygın off-by-one hatası kaynağı budur.', en: 'The slice stops BEFORE the stop index — that character is NOT included. This is the most common off-by-one mistake.' } },
    { id: 4, icon: '↔️', label: { tr: 'step Varsayılan 1\'dir', en: 'step Defaults to 1' }, detail: { tr: 'step belirtilmezse her karakter alınır; step=2 her ikinci karakteri atlar.', en: 'If step is omitted every character is taken; step=2 skips every other character.' } },
    { id: 5, icon: '↩️', label: { tr: 'Negatif Index Sondan Sayar', en: 'Negative Index Counts From the End' }, detail: { tr: 'text[-1] son karakteri, text[-3:] son 3 karakteri verir.', en: 'text[-1] gives the last character, text[-3:] gives the last 3 characters.' } },
  ],
}

const challengeStringCleanupOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-string-cleanup-01',
  question: { tr: 'Bir test sonucu string\'ini temizleyip kontrol etme adımlarını doğru sıraya diz.', en: 'Arrange the steps for cleaning up and checking a test-result string, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'raw = "  PASSED  \\n"   ← ham, kirli veri', en: 'raw = "  PASSED  \\n"   ← raw, messy data' }, order: 1 },
    { id: '2', text: { tr: 'cleaned = raw.strip()   ← baş/son boşlukları sil', en: 'cleaned = raw.strip()   ← remove leading/trailing whitespace' }, order: 2 },
    { id: '3', text: { tr: 'normalized = cleaned.lower()   ← küçük harfe çevir', en: 'normalized = cleaned.lower()   ← convert to lowercase' }, order: 3 },
    { id: '4', text: { tr: 'if normalized == "passed": ...   ← artık güvenle karşılaştır', en: 'if normalized == "passed": ...   ← now compare safely' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationShortCircuit = {
  type: 'step-animation',
  title: { tr: 'and / or Kısa Devre (Short-Circuit) Değerlendirmesi', en: 'and / or Short-Circuit Evaluation' },
  steps: [
    { id: 1, icon: '👈', label: { tr: 'Soldan Başlar', en: 'Starts From the Left' }, detail: { tr: 'Python bir "and"/"or" ifadesini SOLDAN SAĞA değerlendirir.', en: 'Python evaluates an "and"/"or" expression from LEFT to RIGHT.' } },
    { id: 2, icon: '🛑', label: { tr: '"and" İlk False\'ta Durur', en: '"and" Stops at the First False' }, detail: { tr: 'a and b ifadesinde a False ise, b HİÇ ÇALIŞTIRILMAZ — sonuç zaten False olacaktır.', en: 'In a and b, if a is False, b is NEVER EVALUATED — the result is already known to be False.' } },
    { id: 3, icon: '🛑', label: { tr: '"or" İlk True\'da Durur', en: '"or" Stops at the First True' }, detail: { tr: 'a or b ifadesinde a True ise, b HİÇ ÇALIŞTIRILMAZ — sonuç zaten True olacaktır.', en: 'In a or b, if a is True, b is NEVER EVALUATED — the result is already known to be True.' } },
    { id: 4, icon: '🔒', label: { tr: 'Güvenli Kontrol İçin Kullanılır', en: 'Used for Safe Guard Checks' }, detail: { tr: 'Bu sayede "user is not None and user.is_active" güvenlidir — user None ise ikinci kısım HİÇ çalışmaz, AttributeError oluşmaz.', en: "This is why \"user is not None and user.is_active\" is safe — if user is None, the second part NEVER runs, avoiding an AttributeError." } },
    { id: 5, icon: '📤', label: { tr: 'Son Değerlendirilen Değer Döner', en: 'The Last Evaluated Value Is Returned' }, detail: { tr: 'and/or, True/False yerine DURDUĞU noktadaki gerçek değeri döndürür (örn. "" or "default" → "default").', en: 'and/or return the actual value where they stopped, not just True/False (e.g. "" or "default" → "default").' } },
  ],
}

const stepAnimationListAppend = {
  type: 'step-animation',
  title: { tr: 'append() Bir Listeye Eleman Eklerken Ne Olur', en: "What Happens When append() Adds to a List" },
  steps: [
    { id: 1, icon: '📋', label: { tr: 'Liste Bellekte Saklanır', en: 'List Lives in Memory' }, detail: { tr: 'Bir Python listesi, elemanlara işaret eden bir referans dizisi olarak saklanır.', en: 'A Python list is stored as an array of references pointing at its elements.' } },
    { id: 2, icon: '➕', label: { tr: 'append(x) Çağrılır', en: 'append(x) Is Called' }, detail: { tr: 'results.append("PASS") çağrıldığında Python listenin SONUNA yeni bir referans eklemeye çalışır.', en: 'When results.append("PASS") is called, Python tries to add a new reference at the END of the list.' } },
    { id: 3, icon: '📦', label: { tr: 'Yer Varsa Direkt Eklenir', en: 'If There Is Room, It Just Fits' }, detail: { tr: 'Listenin ayrılmış kapasitesinde yer varsa, ekleme anında (O(1)) gerçekleşir.', en: "If the list's reserved capacity has room, the addition happens instantly (O(1))." } },
    { id: 4, icon: '🔄', label: { tr: 'Yer Yoksa Büyütülür', en: 'If Not, It Grows' }, detail: { tr: 'Yer yoksa Python daha büyük bir alan ayırır ve TÜM mevcut elemanları yeni alana kopyalar.', en: "If not, Python allocates a bigger block and copies ALL existing elements into it." } },
    { id: 5, icon: '📈', label: { tr: 'len() Bir Artar', en: 'len() Increases by One' }, detail: { tr: 'İşlem bittiğinde liste artık x\'i de içerir ve len(results) bir artmıştır.', en: 'Once done, the list now contains x too, and len(results) has increased by one.' } },
  ],
}

const challengeListFilterOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-list-filter-01',
  question: { tr: 'Bir sonuç listesi oluşturup başarısızları filtreleme adımlarını doğru sıraya diz.', en: 'Arrange the steps for building a results list and filtering out failures, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'results = []   ← boş liste ile başla', en: 'results = []   ← start with an empty list' }, order: 1 },
    { id: '2', text: { tr: 'for ile her test çalıştırılır, sonuç results.append() ile eklenir', en: 'A for loop runs each test and appends its result with results.append()' }, order: 2 },
    { id: '3', text: { tr: 'failed = [r for r in results if r == "FAIL"]   ← list comprehension ile filtrele', en: 'failed = [r for r in results if r == "FAIL"]   ← filter with a list comprehension' }, order: 3 },
    { id: '4', text: { tr: 'print(f"Failed: {len(failed)}")   ← sonucu raporla', en: 'print(f"Failed: {len(failed)}")   ← report the result' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationSetDedup = {
  type: 'step-animation',
  title: { tr: "Bir Set'e Eleman Eklerken Tekrarlar Nasıl Elenir", en: 'How Adding to a Set Eliminates Duplicates' },
  steps: [
    { id: 1, icon: '🆕', label: { tr: 'Boş Set Oluşturulur', en: 'Empty Set Is Created' }, detail: { tr: 'bug_ids = set() ile boş, sırasız ve tekrarsız bir koleksiyon oluşturulur.', en: 'bug_ids = set() creates an empty, unordered, duplicate-free collection.' } },
    { id: 2, icon: '➕', label: { tr: 'add(x) Çağrılır', en: 'add(x) Is Called' }, detail: { tr: 'bug_ids.add(101) çağrıldığında Python 101\'in hash değerini hesaplar.', en: 'When bug_ids.add(101) is called, Python computes a hash value for 101.' } },
    { id: 3, icon: '🔍', label: { tr: 'Hash Tablosunda Aranır', en: 'Looked Up in the Hash Table' }, detail: { tr: 'Python bu hash değerinin set içinde zaten var olup olmadığını O(1) sürede kontrol eder.', en: 'Python checks in O(1) time whether that hash already exists in the set.' } },
    { id: 4, icon: '🚫', label: { tr: 'Aynı Hash Varsa Eklenmez', en: 'If the Hash Exists, Nothing Is Added' }, detail: { tr: 'Aynı değer zaten set\'teyse, add() sessizce hiçbir şey yapmaz — hata FIRLATMAZ.', en: 'If the value is already in the set, add() silently does nothing — it does NOT raise an error.' } },
    { id: 5, icon: '✅', label: { tr: 'Set Sadece Benzersizleri İçerir', en: 'The Set Only Holds Uniques' }, detail: { tr: 'Sonuçta set\'in boyutu (len) her zaman BENZERSİZ eleman sayısına eşittir.', en: "As a result, the set's size (len) always equals the number of UNIQUE elements." } },
  ],
}

const challengeDictGetOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-dict-get-01',
  question: { tr: 'dict.get() ile güvenli bir sözlük erişiminin adımlarını doğru sıraya diz.', en: 'Arrange the steps of a safe dictionary lookup with dict.get(), in the correct order.' },
  items: [
    { id: '1', text: { tr: 'config = {"timeout": 30}   ← "retries" key\'i YOK', en: 'config = {"timeout": 30}   ← no "retries" key' }, order: 1 },
    { id: '2', text: { tr: 'config.get("retries", 3) çağrılır', en: 'config.get("retries", 3) is called' }, order: 2 },
    { id: '3', text: { tr: 'Python "retries" key\'ini sözlükte arar, bulamaz', en: 'Python looks for the "retries" key, does not find it' }, order: 3 },
    { id: '4', text: { tr: 'KeyError FIRLATMAZ — varsayılan değeri (3) döner', en: 'It does NOT raise KeyError — it returns the default value (3)' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationWhileLoop = {
  type: 'step-animation',
  title: { tr: 'Bir while Döngüsü Nasıl Çalışır', en: 'How a while Loop Executes' },
  steps: [
    { id: 1, icon: '❓', label: { tr: 'Koşul Kontrol Edilir', en: 'Condition Is Checked' }, detail: { tr: 'while koşul: satırına gelindiğinde koşul ÖNCE kontrol edilir.', en: 'When execution reaches while condition:, the condition is checked FIRST.' } },
    { id: 2, icon: '▶', label: { tr: 'True İse Gövde Çalışır', en: 'If True, the Body Runs' }, detail: { tr: 'Koşul True ise girintili gövde bir kez çalıştırılır.', en: 'If the condition is True, the indented body executes once.' } },
    { id: 3, icon: '↩️', label: { tr: 'Koşula Geri Dönülür', en: 'Control Returns to the Condition' }, detail: { tr: 'Gövde bittikten sonra Python OTOMATİK olarak koşula geri döner.', en: 'After the body finishes, Python AUTOMATICALLY jumps back to the condition.' } },
    { id: 4, icon: '🔁', label: { tr: 'Tekrar Kontrol Edilir', en: 'Condition Is Checked Again' }, detail: { tr: 'Koşul tekrar değerlendirilir — hâlâ True ise gövde yeniden çalışır.', en: 'The condition is evaluated again — if still True, the body runs again.' } },
    { id: 5, icon: '🛑', label: { tr: 'False Olunca Döngü Biter', en: 'Loop Ends When False' }, detail: { tr: 'Koşul False olduğu anda döngü durur ve sıradaki satıra geçilir — gövde içinde koşulu False yapan bir satır (örn. sayaç artırma) olmazsa döngü SONSUZA döner.', en: "The moment the condition is False, the loop stops and execution continues after it — if nothing inside the body ever makes the condition False (e.g. incrementing a counter), the loop runs FOREVER." } },
  ],
}

const stepAnimationFunctionCall = {
  type: 'step-animation',
  title: { tr: 'Bir Fonksiyon Çağrıldığında Ne Olur', en: 'What Happens When a Function Is Called' },
  steps: [
    { id: 1, icon: '📞', label: { tr: 'Fonksiyon Çağrılır', en: 'The Function Is Called' }, detail: { tr: 'run_test("/api/login", "POST") yazıldığında Python o fonksiyonun tanımına atlar.', en: 'When you write run_test("/api/login", "POST"), Python jumps to that function\'s definition.' } },
    { id: 2, icon: '📥', label: { tr: 'Argümanlar Parametrelere Kopyalanır', en: 'Arguments Are Copied to Parameters' }, detail: { tr: 'Verilen değerler, fonksiyon tanımındaki parametre isimlerine sırayla (veya keyword\'e göre) atanır.', en: 'The given values are assigned to the parameter names in the definition, by position (or by keyword).' } },
    { id: 3, icon: '🆕', label: { tr: 'Yeni Bir Local Scope Açılır', en: 'A New Local Scope Opens' }, detail: { tr: 'Fonksiyon gövdesi, çağıran kodu ETKİLEMEYEN kendine ait yeni bir değişken alanında çalışır.', en: "The function body runs in its own fresh variable space that does NOT affect the calling code." } },
    { id: 4, icon: '↩️', label: { tr: 'return Değeri Çağrı Noktasına Gönderir', en: 'return Sends the Value Back' }, detail: { tr: 'return ifadesi çalıştığı anda fonksiyon durur ve değeri çağrıldığı yere gönderir.', en: 'The moment return executes, the function stops and sends its value back to the call site.' } },
    { id: 5, icon: '🗑️', label: { tr: 'Local Scope Silinir', en: 'The Local Scope Is Discarded' }, detail: { tr: 'Fonksiyon bitince içindeki tüm local değişkenler silinir — çağıran kodun değişkenleri ETKİLENMEZ.', en: "Once the function ends, all its local variables are discarded — the caller's variables are NOT affected." } },
  ],
}

const stepAnimationObjectCreation = {
  type: 'step-animation',
  title: { tr: 'Bir Nesne (Object) Oluşturulduğunda Ne Olur', en: 'What Happens When an Object Is Created' },
  steps: [
    { id: 1, icon: '📞', label: { tr: 'Sınıf Çağrılır', en: 'The Class Is Called' }, detail: { tr: 'TestRunner("Login Test", "Chrome") yazıldığında Python o sınıftan yeni bir nesne oluşturmaya başlar.', en: 'Writing TestRunner("Login Test", "Chrome") tells Python to start creating a new object from that class.' } },
    { id: 2, icon: '🆕', label: { tr: 'Boş Nesne Oluşturulur', en: 'An Empty Object Is Allocated' }, detail: { tr: 'Bellekte henüz hiçbir özelliği (attribute) olmayan boş bir nesne ayrılır.', en: 'An empty object with no attributes yet is allocated in memory.' } },
    { id: 3, icon: '⚙️', label: { tr: '__init__ Otomatik Çağrılır', en: '__init__ Runs Automatically' }, detail: { tr: 'Python __init__ metodunu otomatik çağırır; verilen argümanlar parametrelere atanır.', en: "Python automatically calls __init__; the given arguments are assigned to its parameters." } },
    { id: 4, icon: '🏷️', label: { tr: 'self ile Özellikler Atanır', en: 'Attributes Are Set via self' }, detail: { tr: '__init__ içindeki self.name = name gibi satırlar, değerleri YENİ nesneye yapıştırır.', en: 'Lines like self.name = name inside __init__ attach the values onto the NEW object.' } },
    { id: 5, icon: '✅', label: { tr: 'Nesne Değişkene Atanır', en: 'The Object Is Assigned to a Variable' }, detail: { tr: 'Hazır nesne, çağrı noktasındaki değişkene (örn. runner = TestRunner(...)) bağlanır.', en: 'The finished object is bound to the variable at the call site (e.g. runner = TestRunner(...)).' } },
  ],
}

// --- BATCH 3: step-animation + order-sort for Scope&Modules (order-sort only),
// Helper Modules, Files&JSON, Exceptions&RegEx, Advanced Concepts, Ecosystem
// (step-animation only), Troubleshooting, Java→Python, Practice Exercises. ---

const challengeScopeLegbOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-scope-legb-01',
  question: { tr: "Python bir değişkeni ararken hangi sırayla (LEGB) kapsamları tarar?", en: 'In what order (LEGB) does Python search scopes when looking up a variable?' },
  items: [
    { id: '1', text: { tr: 'Local — şu an çalışan fonksiyonun kendi içi', en: 'Local — inside the currently running function' }, order: 1 },
    { id: '2', text: { tr: 'Enclosing — sarmalayan (varsa) dış fonksiyon', en: 'Enclosing — the surrounding outer function, if any' }, order: 2 },
    { id: '3', text: { tr: 'Global — modülün en üst seviyesi', en: "Global — the module's top level" }, order: 3 },
    { id: '4', text: { tr: 'Built-in — Python\'ın kendi yerleşik isimleri (len, print, ...)', en: "Built-in — Python's own built-in names (len, print, ...)" }, order: 4 },
  ],
  xpReward: 15,
}

const stepAnimationRandomChoice = {
  type: 'step-animation',
  title: { tr: "random.choice() Bir Listeden Eleman Seçerken Ne Olur", en: 'What Happens When random.choice() Picks From a List' },
  steps: [
    { id: 1, icon: '📥', label: { tr: "Modül import Edilir", en: 'The Module Is Imported' }, detail: { tr: 'import random satırı, standart kütüphanedeki random modülünü kullanılabilir hale getirir.', en: 'The line import random makes the standard-library random module available.' } },
    { id: 2, icon: '📞', label: { tr: 'choice(liste) Çağrılır', en: 'choice(list) Is Called' }, detail: { tr: 'random.choice(["a","b","c"]) çağrıldığında Python listenin uzunluğunu (3) alır.', en: 'When random.choice(["a","b","c"]) is called, Python takes the length of the list (3).' } },
    { id: 3, icon: '🎲', label: { tr: 'Rastgele Bir Index Üretilir', en: 'A Random Index Is Generated' }, detail: { tr: '0 ile len-1 arasında (burada 0, 1 veya 2) sözde-rastgele bir tam sayı üretilir.', en: 'A pseudo-random integer between 0 and len-1 (here 0, 1, or 2) is generated.' } },
    { id: 4, icon: '📍', label: { tr: 'O Index\'teki Eleman Bulunur', en: 'The Element at That Index Is Found' }, detail: { tr: "Üretilen index, listenin o pozisyonundaki elemana karşılık gelir.", en: "The generated index maps to the element at that position in the list." } },
    { id: 5, icon: '✅', label: { tr: 'Eleman Döndürülür', en: 'The Element Is Returned' }, detail: { tr: 'Seçilen eleman çağrı noktasına döndürülür — orijinal liste DEĞİŞMEZ.', en: 'The chosen element is returned to the call site — the original list is NOT modified.' } },
  ],
}

const challengeDatetimeOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-datetime-01',
  question: { tr: 'Bir test raporuna zaman damgası (timestamp) ekleme adımlarını doğru sıraya diz.', en: 'Arrange the steps for adding a timestamp to a test report, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'import datetime   ← modülü içe aktar', en: 'import datetime   ← import the module' }, order: 1 },
    { id: '2', text: { tr: 'now = datetime.datetime.now()   ← şu anki zamanı al', en: 'now = datetime.datetime.now()   ← get the current time' }, order: 2 },
    { id: '3', text: { tr: 'formatted = now.strftime("%Y-%m-%d %H:%M")   ← biçimlendir', en: 'formatted = now.strftime("%Y-%m-%d %H:%M")   ← format it' }, order: 3 },
    { id: '4', text: { tr: 'report += f"Run at: {formatted}"   ← rapora ekle', en: 'report += f"Run at: {formatted}"   ← add it to the report' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationJsonRead = {
  type: 'step-animation',
  title: { tr: 'Bir JSON Dosyası Okunurken Ne Olur', en: 'What Happens When a JSON File Is Read' },
  steps: [
    { id: 1, icon: '📂', label: { tr: 'Dosya Açılır', en: 'The File Is Opened' }, detail: { tr: 'with open("data.json") as f: ile dosya güvenle açılır.', en: 'with open("data.json") as f: opens the file safely.' } },
    { id: 2, icon: '📞', label: { tr: 'json.load(f) Çağrılır', en: 'json.load(f) Is Called' }, detail: { tr: 'Dosya içeriği (ham metin) json modülüne verilir.', en: "The file's raw text content is handed to the json module." } },
    { id: 3, icon: '🔍', label: { tr: 'Metin Ayrıştırılır (Parse)', en: 'The Text Is Parsed' }, detail: { tr: 'json modülü metni karakter karakter okuyup yapısını (obje, dizi, sayı, string) anlar.', en: 'The json module reads the text character by character and figures out its structure (object, array, number, string).' } },
    { id: 4, icon: '🔄', label: { tr: 'Python Tiplerine Eşlenir', en: 'Mapped to Python Types' }, detail: { tr: 'JSON object → dict, JSON array → list, JSON string/number/bool → aynı Python karşılığı.', en: 'JSON object → dict, JSON array → list, JSON string/number/bool → the matching Python type.' } },
    { id: 5, icon: '✅', label: { tr: 'Dict/List Olarak Döner', en: 'Returned as a dict/list' }, detail: { tr: 'Sonuç bir Python dict veya list olarak değişkene atanır; with bloğu bitince dosya OTOMATİK kapanır.', en: 'The result is assigned to a variable as a Python dict or list; the file is AUTOMATICALLY closed when the with block ends.' } },
  ],
}

const challengeWithFileOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-with-file-01',
  question: { tr: 'Bir dosyayı "with" bloğuyla güvenle okuma adımlarını doğru sıraya diz.', en: 'Arrange the steps for safely reading a file with a "with" block, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'with open("results.json") as f:   ← dosya açılır, f\'e bağlanır', en: 'with open("results.json") as f:   ← file opens, bound to f' }, order: 1 },
    { id: '2', text: { tr: 'data = json.load(f)   ← blok içinde içerik okunur', en: 'data = json.load(f)   ← content is read inside the block' }, order: 2 },
    { id: '3', text: { tr: 'Blok biter (girinti sona erer)', en: 'The block ends (indentation ends)' }, order: 3 },
    { id: '4', text: { tr: 'Dosya OTOMATİK kapanır — f.close() yazmaya gerek yoktur', en: 'The file closes AUTOMATICALLY — no need to write f.close()' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationTryExcept = {
  type: 'step-animation',
  title: { tr: 'Bir try/except Bloğu Hata Yakalarken Ne Olur', en: 'What Happens When a try/except Block Catches an Error' },
  steps: [
    { id: 1, icon: '▶', label: { tr: 'try Bloğu Çalışır', en: 'The try Block Runs' }, detail: { tr: 'try: altındaki kod normal şekilde çalışmaya başlar.', en: 'The code under try: starts executing normally.' } },
    { id: 2, icon: '💥', label: { tr: 'Bir Satırda Hata Oluşur', en: 'A Line Raises an Error' }, detail: { tr: 'Bir satır bir exception fırlatır (örn. requests.get() zaman aşımına uğrar).', en: 'A line raises an exception (e.g. requests.get() times out).' } },
    { id: 3, icon: '⏭️', label: { tr: 'Kalan try Kodu ATLANIR', en: 'The Rest of try Is SKIPPED' }, detail: { tr: 'Hata oluşan satırdan sonraki tüm try satırları ÇALIŞTIRILMAZ.', en: 'Every line in try after the failing one is NOT executed.' } },
    { id: 4, icon: '🔍', label: { tr: 'Uyan except Aranır', en: 'A Matching except Is Searched For' }, detail: { tr: 'Python, hatanın TİPİNE uyan ilk except bloğunu sırayla arar.', en: "Python looks, in order, for the first except block matching the error's TYPE." } },
    { id: 5, icon: '✅', label: { tr: 'Uyan Blok Çalışır (veya Hata Yukarı Çıkar)', en: 'The Matching Block Runs (or the Error Propagates)' }, detail: { tr: 'Uyan bir except bulunursa o blok çalışır; hiçbiri uymazsa hata yukarıya fırlatılır ve program (yakalanmazsa) durur.', en: 'If a match is found, that block runs; if none match, the error propagates up and (if uncaught) stops the program.' } },
  ],
}

const challengeRegexSearchOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-regex-search-01',
  question: { tr: 're.search() ile bir pattern arama adımlarını doğru sıraya diz.', en: 'Arrange the steps for searching with re.search(), in the correct order.' },
  items: [
    { id: '1', text: { tr: 'import re   ← regex modülünü içe aktar', en: 'import re   ← import the regex module' }, order: 1 },
    { id: '2', text: { tr: 'pattern = r"TC-\\d+"   ← aranacak kalıbı tanımla', en: 'pattern = r"TC-\\d+"   ← define the pattern to search for' }, order: 2 },
    { id: '3', text: { tr: 'match = re.search(pattern, text)   ← metinde ara', en: 'match = re.search(pattern, text)   ← search inside the text' }, order: 3 },
    { id: '4', text: { tr: 'if match: print(match.group())   ← bulunduysa eşleşeni al', en: 'if match: print(match.group())   ← if found, get the matched text' }, order: 4 },
  ],
  xpReward: 15,
}

const stepAnimationDecorator = {
  type: 'step-animation',
  title: { tr: 'Bir Decorator Bir Fonksiyonu Sarmalarken Ne Olur', en: 'What Happens When a Decorator Wraps a Function' },
  steps: [
    { id: 1, icon: '🏷️', label: { tr: '@decorator Satırı Görülür', en: 'The @decorator Line Is Seen' }, detail: { tr: '@my_decorator, hemen altındaki fonksiyon tanımının ÜSTÜNE yazılır.', en: '@my_decorator is written directly above the function definition.' } },
    { id: 2, icon: '📥', label: { tr: 'Orijinal Fonksiyon Argüman Olarak Verilir', en: 'The Original Function Is Passed In' }, detail: { tr: 'Python orijinal fonksiyonu (örn. test_login) decorator\'a bir argüman olarak verir.', en: 'Python passes the original function (e.g. test_login) into the decorator as an argument.' } },
    { id: 3, icon: '🆕', label: { tr: 'wrapper Fonksiyonu Tanımlanır', en: 'A wrapper Function Is Defined' }, detail: { tr: 'Decorator içinde, orijinal fonksiyonu çağırmadan önce/sonra ek kod çalıştıran bir wrapper fonksiyonu tanımlanır.', en: 'Inside the decorator, a wrapper function is defined that runs extra code before/after calling the original.' } },
    { id: 4, icon: '🔁', label: { tr: 'İsim wrapper\'ı İşaret Eder', en: 'The Name Now Points to wrapper' }, detail: { tr: 'test_login ismi artık ORİJİNAL fonksiyonu değil, wrapper\'ı işaret eder.', en: 'The name test_login now refers to wrapper, not the original function.' } },
    { id: 5, icon: '▶', label: { tr: 'Çağrıldığında wrapper Çalışır', en: 'Calling It Runs wrapper' }, detail: { tr: 'test_login() çağrıldığında önce wrapper\'ın ek kodu, sonra (genellikle) orijinal fonksiyon çalışır.', en: "Calling test_login() runs wrapper's extra code first, then (typically) the original function." } },
  ],
}

const challengeGeneratorOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-generator-01',
  question: { tr: 'Bir generator fonksiyonunun çalışma adımlarını doğru sıraya diz.', en: 'Arrange the steps of how a generator function executes, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'def my_gen(): içinde "yield" kullanılır', en: 'def my_gen(): contains a "yield"' }, order: 1 },
    { id: '2', text: { tr: 'my_gen() çağrılır — kod HENÜZ çalışmaz, bir generator nesnesi döner', en: 'my_gen() is called — the code does NOT run yet, a generator object is returned' }, order: 2 },
    { id: '3', text: { tr: 'next() çağrılır — kod yield\'e kadar çalışır ve DURAKLAR', en: 'next() is called — code runs up to yield and PAUSES' }, order: 3 },
    { id: '4', text: { tr: 'Tekrar next() çağrılınca durduğu yerden devam eder', en: 'Calling next() again resumes right where it paused' }, order: 4 },
  ],
  xpReward: 15,
}

const stepAnimationPipInstall = {
  type: 'step-animation',
  title: { tr: 'pip install Bir Paket Kurarken Ne Olur', en: 'What Happens When pip install Installs a Package' },
  steps: [
    { id: 1, icon: '⌨️', label: { tr: 'Komut Yazılır', en: 'The Command Is Typed' }, detail: { tr: 'Terminalde "pip install requests" yazılır.', en: 'You type "pip install requests" in the terminal.' } },
    { id: 2, icon: '🌐', label: { tr: 'PyPI\'a Bağlanılır', en: 'Connects to PyPI' }, detail: { tr: 'pip, Python Package Index (PyPI) sunucusuna bağlanır.', en: 'pip connects to the Python Package Index (PyPI) server.' } },
    { id: 3, icon: '🔎', label: { tr: 'Uygun Sürüm Bulunur', en: 'A Compatible Version Is Found' }, detail: { tr: "Paketin ve bağımlılıklarının, kullandığın Python sürümüyle uyumlu en güncel hali bulunur.", en: "The latest version of the package (and its dependencies) compatible with your Python version is found." } },
    { id: 4, icon: '⬇️', label: { tr: 'İndirilir ve Kurulur', en: 'Downloaded and Installed' }, detail: { tr: "Paket indirilir ve sanal ortamın (varsa) site-packages klasörüne kurulur.", en: "The package is downloaded and installed into the (virtual) environment's site-packages folder." } },
    { id: 5, icon: '✅', label: { tr: 'import İçin Hazır', en: 'Ready to import' }, detail: { tr: 'Kurulum bitince "import requests" satırı artık hata vermeden çalışır.', en: 'Once installed, "import requests" now works without error.' } },
  ],
}

const stepAnimationTracebackReading = {
  type: 'step-animation',
  title: { tr: 'Bir Python Hatasını (Traceback) Okuma Sırası', en: 'How to Read a Python Error (Traceback)' },
  steps: [
    { id: 1, icon: '⬇️', label: { tr: 'EN ALTTAN Başla', en: 'Start From the BOTTOM' }, detail: { tr: "Traceback'in en altındaki satır, hatanın TİPİNİ ve mesajını gösterir — burası en önemli kısımdır.", en: "The bottom line of a traceback shows the error's TYPE and message — this is the most important part." } },
    { id: 2, icon: '🏷️', label: { tr: 'Hata Tipine Bak', en: 'Look at the Error Type' }, detail: { tr: 'KeyError, TypeError, AttributeError gibi tip, sorunun NE OLDUĞUNU söyler.', en: 'The type (KeyError, TypeError, AttributeError, ...) tells you WHAT kind of problem it is.' } },
    { id: 3, icon: '🔼', label: { tr: 'Yukarı Doğru Çağrı Zincirini Takip Et', en: 'Follow the Call Chain Upward' }, detail: { tr: 'Üstteki her satır, bir fonksiyonun bir öncekini ÇAĞIRDIĞINI gösterir — en üst, en dıştaki çağrıdır.', en: 'Each line above shows one function CALLING the next — the topmost is the outermost call.' } },
    { id: 4, icon: '📍', label: { tr: 'Dosya + Satır Numarasını Not Al', en: 'Note the File + Line Number' }, detail: { tr: 'Her satır "File ... line N" formatında hangi dosyada, hangi satırda olduğunu gösterir.', en: 'Each line shows "File ... line N" — exactly where in your code that step happened.' } },
    { id: 5, icon: '🎯', label: { tr: 'SENİN Kodunu Bul', en: 'Find YOUR Code' }, detail: { tr: 'Genellikle senin yazdığın dosyaya ait en alttaki satır, hatanın gerçek kaynağıdır — kütüphane içi satırlar genelde sadece çağrı zincirini gösterir.', en: 'Usually the lowest line pointing at YOUR file is the real source — library-internal lines mostly just show the call chain.' } },
  ],
}

// 🎯 CHALLENGE-FIRST İKİNCİ GÖREV (challenge-first-experience-plan.md §3'ün
// devamı — kullanıcı onayıyla mevcut 6 sayfanın aksiyon sekmelerine +1
// görev). "CI'da patlayan testin traceback'ini oku, kök nedeni bul, düzelt" —
// diğer Python mission'ının (API test) fixture/parametrize temasından FARKLI
// bir gerçek-QA aksiyonu: hata teşhisi. stepAnimationTracebackReading'in
// "en alttan oku" kalıbını UYGULAMALI hale getirir. MEVCUT prediction/
// code-playground bloklarını gömer, yeni sandbox yazılmaz. GÜVENLİK NOTU:
// bu sabit SADECE finalEnSections/finalTrSections'a eklenir (Dalga A8 kalıbı).
const pyTracebackDebugMission = {
  type: 'mission',
  id: 'python-traceback-debug-mission',
  xpReward: 45,
  relatedTopicId: 'troubleshooting',
  persona: { tr: 'QA Engineer · Sprint 5', en: 'QA Engineer · Sprint 5' },
  scenario: {
    tr: 'Bugün CI\'da başarısız olan bir testin traceback\'ini okuyup kök nedeni bulacak, sonra kodu düzelteceksin. Ders okumayacaksın — bir QA gibi adım adım gerçek bir hata teşhisi yapacaksın. Takıldığın adımda "Mini-lesson aç" ile ipucu alabilirsin.',
    en: 'Today you will read the traceback of a test that failed in CI, find the root cause, and then fix the code. You will not read a lesson — you will do a real bug diagnosis step by step, like a QA. If you get stuck, open the mini-lesson for a hint.',
  },
  steps: [
    {
      id: 'py-debug-step-read',
      brief: { tr: '1) Bir traceback\'te asıl hatanın (tip + mesaj) NEREDE göründüğünü tahmin et.', en: '1) Predict WHERE the actual error (type + message) appears in a traceback.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Python traceback\'i yukarıdan aşağıya bir ÇAĞRI ZİNCİRİ gösterir (kim kimi çağırdı), ama asıl hatanın TİPİ ve mesajı her zaman EN ALTTAKİ satırdadır. Üstteki satırlar sadece "nasıl buraya gelindiğini" gösterir — kök neden aramaya EN ALTTAN başlanır.',
        en: 'A Python traceback shows a CALL CHAIN top to bottom (who called whom), but the error\'s actual TYPE and message are always on the BOTTOM line. The lines above just show "how we got here" — root-cause hunting starts from the BOTTOM.',
      },
      block: {
        type: 'prediction',
        id: 'py-debug-read-choice',
        xpReward: 10,
        relatedTopicId: 'troubleshooting',
        prompt: { tr: 'Bir Python traceback\'inde asıl hata mesajı (tip + açıklama) nerede görünür?', en: 'In a Python traceback, where does the actual error message (type + description) appear?' },
        code: {
          tr: 'Traceback (most recent call last):\n  File "test_checkout.py", line 12, in test_checkout\n    process_order(config)\n  File "checkout.py", line 8, in process_order\n    email = config[\'email\']\nKeyError: \'email\'',
          en: 'Traceback (most recent call last):\n  File "test_checkout.py", line 12, in test_checkout\n    process_order(config)\n  File "checkout.py", line 8, in process_order\n    email = config[\'email\']\nKeyError: \'email\'',
        },
        codeLanguage: 'text',
        options: [
          { id: 'a', label: { tr: 'En üstteki satırda ("Traceback (most recent call last):")', en: 'On the top line ("Traceback (most recent call last):")' }, why: { tr: 'Bu sadece bir başlıktır — hatanın kendisi değil, traceback\'in NE olduğunu söyler.', en: 'This is just a header — it says WHAT a traceback is, not the error itself.' } },
          { id: 'b', label: { tr: 'En alttaki satırda ("KeyError: \'email\'")', en: 'On the bottom line ("KeyError: \'email\'")' }, correct: true },
          { id: 'c', label: { tr: 'Ortadaki dosya/satır numaralarında', en: 'In the middle file/line numbers' }, why: { tr: 'Bunlar çağrı zincirini (hangi dosya, hangi satır) gösterir — hatanın TİPİNİ değil.', en: 'These show the call chain (which file, which line) — not the error TYPE itself.' } },
        ],
        reveal: {
          tr: 'En alttaki satır doğru: "KeyError: \'email\'" hem hatanın TİPİNİ (KeyError) hem de neyin eksik olduğunu (\'email\' anahtarı) söyler. Üstteki satırlar sadece oraya nasıl gelindiğini (test_checkout → process_order) gösterir.',
          en: 'The bottom line is correct: "KeyError: \'email\'" tells you both the error\'s TYPE (KeyError) and what was missing (the \'email\' key). The lines above just show how we got there (test_checkout → process_order).',
        },
      },
    },
    {
      id: 'py-debug-step-locate',
      brief: { tr: '2) Traceback\'e göre hangi satırın hataya sebep olduğunu bul ve neden olduğunu yaz.', en: '2) Find which line caused the error according to the traceback and write why.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '`config[\'email\']` satırı, `config` sözlüğünde \'email\' anahtarı YOKSA KeyError fırlatır — Java\'daki `map.get("email")` `null` döndürürken, Python\'da köşeli parantezle erişim (`dict[key]`) anahtar yoksa DOĞRUDAN exception fırlatır.',
        en: 'The line `config[\'email\']` raises a KeyError if the \'email\' key does NOT exist in the `config` dict — while Java\'s `map.get("email")` returns `null`, Python\'s bracket access (`dict[key]`) DIRECTLY raises an exception when the key is missing.',
      },
      block: {
        type: 'code-playground',
        id: 'py-debug-locate-code',
        relatedTopicId: 'python-traceback-debug-mission',
        language: 'python',
        label: { tr: 'Hatalı satırı köşeli parantezden .get()\'e çevir', en: 'Change the buggy line from bracket access to .get()' },
        task: { tr: 'TODO satırını, \'email\' anahtarı yoksa hata fırlatmak yerine None döndürecek şekilde tamamla.', en: 'Complete the TODO line so it returns None instead of raising when the \'email\' key is missing.' },
        explanation: { tr: 'Gerçek runtime değil; amaç KeyError\'a yol açan satırı güvenli bir erişimle değiştirmeyi kendin yazmayı pekiştirmek.', en: 'Not a real runtime; the goal is to reinforce replacing the line that causes KeyError with a safe access yourself.' },
        code: {
          tr: `def process_order(config):\n    email = config.get('email')\n    return email`,
          en: `def process_order(config):\n    email = config.get('email')\n    return email`,
        },
        starterCode: {
          tr: `def process_order(config):\n    # TODO: config['email'] yerine .get('email') kullan\n    email = config['email']\n    return email`,
          en: `def process_order(config):\n    # TODO: use .get('email') instead of config['email']\n    email = config['email']\n    return email`,
        },
        solutionCode: {
          tr: `def process_order(config):\n    email = config.get('email')\n    return email`,
          en: `def process_order(config):\n    email = config.get('email')\n    return email`,
        },
        expected: { tr: '\'email\' anahtarı olmasa bile artık KeyError fırlamaz, None döner.', en: 'Even without the \'email\' key, this no longer raises KeyError — it returns None.' },
        hints: [
          { tr: '.get(key) bir sözlükte anahtar yoksa hata fırlatmak yerine None (veya verdiğin varsayılanı) döndürür.', en: '.get(key) returns None (or a default you provide) instead of raising when the key is missing from a dict.' },
          { tr: 'Köşeli parantez erişimi (dict[key]) ile .get(key) arasındaki fark budur: biri fırlatır, diğeri döndürür.', en: 'This is the difference between bracket access (dict[key]) and .get(key): one raises, the other returns.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'py-debug-step-default',
      brief: { tr: '3) None dönmesi de yeterli değil — hangi yaklaşımın daha güvenli olduğunu tahmin et.', en: '3) Returning None is not enough either — predict which approach is safer.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'email None dönerse, kodun ilerisinde "None\'a e-posta gönder" gibi SESSİZ bir hataya yol açabilir — KeyError en azından GÖRÜNÜR bir hataydı. `.get(\'email\', \'no-reply@example.com\')` gibi anlamlı bir VARSAYILAN vermek, hem çökmeyi önler hem de sessiz None hatasını engeller.',
        en: 'If email returns None, further down the code it could silently cause a bug like "sending an email to None" — a KeyError was at least a VISIBLE error. Providing a meaningful DEFAULT like `.get(\'email\', \'no-reply@example.com\')` both prevents the crash and avoids the silent None bug.',
      },
      block: {
        type: 'prediction',
        id: 'py-debug-default-choice',
        xpReward: 10,
        relatedTopicId: 'python-traceback-debug-mission',
        prompt: { tr: '\'email\' anahtarı eksik olduğunda hangi yaklaşım en güvenli?', en: 'When the \'email\' key is missing, which approach is safest?' },
        code: {
          tr: '# secenek A: config.get(\'email\')\n# secenek B: config.get(\'email\', \'no-reply@example.com\')\n# secenek C: config[\'email\']',
          en: '# option A: config.get(\'email\')\n# option B: config.get(\'email\', \'no-reply@example.com\')\n# option C: config[\'email\']',
        },
        codeLanguage: 'python',
        options: [
          { id: 'a', label: { tr: "config.get('email') — None dönsün, ilerideki kod None'ı ele alsın", en: "config.get('email') — return None, let downstream code handle None" }, why: { tr: 'None sessizce ilerler; "None\'a e-posta gönder" gibi görünmez bir hataya yol açabilir.', en: 'None silently propagates; it can cause an invisible bug like "sending email to None".' } },
          { id: 'b', label: { tr: "config.get('email', 'no-reply@example.com') — anlamlı bir varsayılan ver", en: "config.get('email', 'no-reply@example.com') — provide a meaningful default" }, correct: true },
          { id: 'c', label: { tr: "config['email'] — köşeli parantezle bırak", en: "config['email'] — leave it with brackets" }, why: { tr: 'Bu, zaten CI\'da patlayan ORİJİNAL hatalı koddur.', en: 'This is the ORIGINAL buggy code that already crashed in CI.' } },
        ],
        reveal: {
          tr: 'Anlamlı bir varsayılan doğru: `.get(\'email\', \'no-reply@example.com\')` hem çökmeyi önler hem de "None ile devam et" gibi sessiz bir hatayı engeller — kodun geri kalanı her zaman GEÇERLİ bir e-posta string\'iyle çalışır.',
          en: 'A meaningful default is correct: `.get(\'email\', \'no-reply@example.com\')` both prevents the crash and avoids a silent bug like "continue with None" — the rest of the code always works with a VALID email string.',
        },
      },
    },
    {
      id: 'py-debug-step-fix',
      brief: { tr: '4) Düzeltmeyi anlamlı bir varsayılan değerle tamamla.', en: '4) Complete the fix with a meaningful default value.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '.get(key, default) iki parametre alır: anahtar ve anahtar bulunamazsa dönecek değer. Bu tek satır, hem KeyError\'ı hem de "None ile devam etme" riskini AYNI ANDA çözer.',
        en: '.get(key, default) takes two arguments: the key and the value to return if the key is not found. This one line solves BOTH the KeyError and the "continuing with None" risk AT THE SAME TIME.',
      },
      block: {
        type: 'code-playground',
        id: 'py-debug-fix-code',
        relatedTopicId: 'python-traceback-debug-mission',
        language: 'python',
        label: { tr: 'Varsayılan değerli düzeltmeyi yaz', en: 'Write the fix with a default value' },
        task: { tr: 'TODO satırını, \'email\' anahtarı yoksa \'no-reply@example.com\' dönecek şekilde tamamla.', en: 'Complete the TODO line so it returns \'no-reply@example.com\' when the \'email\' key is missing.' },
        explanation: { tr: 'Amaç: bir önceki adımda seçtiğin yaklaşımı gerçek kodla yazmayı pekiştirmek.', en: 'Goal: reinforce writing the approach you picked in the previous step as real code.' },
        code: {
          tr: `def process_order(config):\n    email = config.get('email', 'no-reply@example.com')\n    return email`,
          en: `def process_order(config):\n    email = config.get('email', 'no-reply@example.com')\n    return email`,
        },
        starterCode: {
          tr: `def process_order(config):\n    # TODO: 'email' yoksa 'no-reply@example.com' dondur\n    email = config.get('email')\n    return email`,
          en: `def process_order(config):\n    # TODO: return 'no-reply@example.com' if 'email' is missing\n    email = config.get('email')\n    return email`,
        },
        solutionCode: {
          tr: `def process_order(config):\n    email = config.get('email', 'no-reply@example.com')\n    return email`,
          en: `def process_order(config):\n    email = config.get('email', 'no-reply@example.com')\n    return email`,
        },
        expected: { tr: '\'email\' anahtarı olsun olmasın, fonksiyon her zaman GEÇERLİ bir string döner, asla None veya exception değil.', en: 'Whether the \'email\' key exists or not, the function always returns a VALID string, never None or an exception.' },
        hints: [
          { tr: '.get(anahtar, varsayılan) ikinci parametre olarak varsayılanı alır.', en: '.get(key, default) takes the default as its second argument.' },
          { tr: 'Varsayılan değer test verisiyle tutarlı, anlamlı bir e-posta string\'i olmalı.', en: 'The default should be a meaningful email string, consistent with the test data.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'py-debug-step-test',
      brief: { tr: '5) Bu hatayı gelecekte YAKALAYACAK bir test yaz.', en: '5) Write a test that WOULD CATCH this bug in the future.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Sadece kodu düzeltmek yetmez — bu hatanın GERİ GELMEYECEĞİNİ garanti eden bir test yazman gerekir. \'email\' anahtarı olmayan bir config ile process_order\'ı çağırıp, exception FIRLAMADIĞINI ve anlamlı bir varsayılan döndüğünü doğrulayan bir test, aynı bug\'ın CI\'da bir daha PATLAMASINI önler.',
        en: 'Fixing the code is not enough — you need a test that guarantees this bug will NOT come back. A test that calls process_order with a config missing the \'email\' key, verifying it does NOT raise and returns a meaningful default, prevents the same bug from CRASHING CI again.',
      },
      block: {
        type: 'code-playground',
        id: 'py-debug-test-code',
        relatedTopicId: 'python-traceback-debug-mission',
        language: 'python',
        label: { tr: 'Regresyon testini yaz', en: 'Write the regression test' },
        task: { tr: 'TODO satırını, \'email\' anahtarı OLMAYAN bir config ile process_order çağırıp sonucun beklenen varsayılana eşit olduğunu doğrulayan bir assert ile tamamla.', en: 'Complete the TODO line with an assert that calls process_order with a config MISSING \'email\' and verifies the result equals the expected default.' },
        explanation: { tr: 'Amaç: bir düzeltmenin ardından onu KORUYAN bir regresyon testi yazmayı pekiştirmek.', en: 'Goal: reinforce writing a regression test that PROTECTS a fix after it is made.' },
        code: {
          tr: `def test_process_order_eksik_email():\n    config = {}\n    assert process_order(config) == 'no-reply@example.com'`,
          en: `def test_process_order_missing_email():\n    config = {}\n    assert process_order(config) == 'no-reply@example.com'`,
        },
        starterCode: {
          tr: `def test_process_order_eksik_email():\n    config = {}\n    # TODO: process_order(config)'in 'no-reply@example.com' dondugunu dogrula\n`,
          en: `def test_process_order_missing_email():\n    config = {}\n    # TODO: verify process_order(config) returns 'no-reply@example.com'\n`,
        },
        solutionCode: {
          tr: `def test_process_order_eksik_email():\n    config = {}\n    assert process_order(config) == 'no-reply@example.com'`,
          en: `def test_process_order_missing_email():\n    config = {}\n    assert process_order(config) == 'no-reply@example.com'`,
        },
        expected: { tr: 'Bu test CI\'da koşacak ve email anahtarı eksik olduğunda kodun asla exception fırlatmadığını sürekli doğrulayacak.', en: 'This test will run in CI and continuously verify the code never raises when the email key is missing.' },
        hints: [
          { tr: 'Boş bir sözlük ({}) \'email\' anahtarını İÇERMEZ — tam da hatayı tetikleyen durum.', en: 'An empty dict ({}) does NOT contain the \'email\' key — exactly the condition that triggers the bug.' },
          { tr: 'assert process_order(config) == beklenen_deger şeklinde tek satırlık bir doğrulama yeterlidir.', en: 'A one-line assert process_order(config) == expected_value is enough.' },
        ],
        xpReward: 15,
      },
    },
  ],
  debrief: {
    tr: 'Az önce bir ders okumadın — 5 adımda gerçek bir hata teşhisi ve düzeltme sürecini uçtan uca yaşadın: traceback\'i en alttan okuma → hatalı satırı bulma → None dönmenin de yetmediğini anlama → anlamlı bir varsayılanla düzeltme → bu hatanın bir daha PATLAMASINI önleyen bir regresyon testi yazma. Gerçek bir QA\'nın CI\'da kırmızı bir build gördüğünde izlediği yol tam olarak budur.',
    en: 'You did not just read a lesson — in 5 steps you went through a real bug diagnosis and fix end to end: reading the traceback from the bottom → finding the buggy line → understanding that returning None is not enough either → fixing it with a meaningful default → writing a regression test that prevents this bug from EVER crashing again. This is exactly the path a real QA follows when they see a red build in CI.',
  },
}

const challengeFlakyDebugOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-flaky-debug-01',
  question: { tr: '"Flaky" (kararsız) bir testi debug etme adımlarını doğru sıraya diz.', en: 'Arrange the steps for debugging a "flaky" test, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'Testi art arda birkaç kez çalıştır, gerçekten kararsız mı doğrula', en: 'Run the test several times in a row to confirm it really is flaky' }, order: 1 },
    { id: '2', text: { tr: 'Hata mesajını ve traceback\'i dikkatlice oku', en: 'Read the error message and traceback carefully' }, order: 2 },
    { id: '3', text: { tr: 'Zamanlamaya bağlı bir sorun mu kontrol et (race condition, sabit sleep)', en: 'Check if it is timing-related (a race condition, a fixed sleep)' }, order: 3 },
    { id: '4', text: { tr: 'Sabit sleep() yerine WebDriverWait/retry mekanizması ekle', en: 'Replace the fixed sleep() with a WebDriverWait/retry mechanism' }, order: 4 },
  ],
  xpReward: 15,
}

const stepAnimationJavaToPythonMethod = {
  type: 'step-animation',
  title: { tr: 'Bir Java Metodu Python Fonksiyonuna Çevrilirken Ne Değişir', en: 'What Changes When a Java Method Becomes a Python Function' },
  steps: [
    { id: 1, icon: '🚫', label: { tr: 'Erişim Belirleyici Kaldırılır', en: 'Access Modifier Is Dropped' }, detail: { tr: 'public/private/protected Python\'da YOKTUR — kaldırılır (isim "_" ile başlarsa "özel" kabul edilir, ama zorunlu değildir).', en: 'public/private/protected do not exist in Python — they are dropped (a leading "_" signals "private" by convention, not enforcement).' } },
    { id: 2, icon: '↩️', label: { tr: 'Dönüş Tipi Opsiyonel Olur', en: 'Return Type Becomes Optional' }, detail: { tr: 'String yerine sadece "def greet(name):" yazılır; "-> str" type hint OPSİYONELDİR.', en: 'Instead of String, you just write "def greet(name):"; a "-> str" type hint is OPTIONAL.' } },
    { id: 3, icon: '🏛️', label: { tr: '"static" Kaldırılır', en: '"static" Is Removed' }, detail: { tr: 'Python fonksiyonları class içine HAPSEDİLMEK ZORUNDA değildir — bağımsız (standalone) yazılabilir.', en: "Python functions don't have to live inside a class — they can be standalone." } },
    { id: 4, icon: '📐', label: { tr: 'Süslü Parantez → Girinti', en: 'Curly Braces → Indentation' }, detail: { tr: '{ } yerine girinti (indentation) blok sınırını belirler.', en: '{ } is replaced by indentation to mark the block boundary.' } },
    { id: 5, icon: '🔚', label: { tr: 'Noktalı Virgül Kaldırılır', en: 'Semicolons Are Dropped' }, detail: { tr: 'Her satırın sonundaki ";" Python\'da kullanılmaz — satır sonu yeterlidir.', en: 'The ";" at the end of each line is not used in Python — the line break is enough.' } },
  ],
}

const challengeJavaForEachToPythonOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-java-foreach-01',
  question: { tr: 'Bir Java for-each döngüsünü Python\'a çevirme adımlarını doğru sıraya diz.', en: 'Arrange the steps for converting a Java for-each loop to Python, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'Java: for (String s : list) { ... }   ← başlangıç noktası', en: 'Java: for (String s : list) { ... }   ← starting point' }, order: 1 },
    { id: '2', text: { tr: 'Süslü parantezler { } kaldırılır', en: 'The curly braces { } are removed' }, order: 2 },
    { id: '3', text: { tr: '":" ile "for s in list:" yazılır', en: 'It becomes "for s in list:" with a colon' }, order: 3 },
    { id: '4', text: { tr: 'Gövde 4 boşlukla girintilenir', en: 'The body is indented by 4 spaces' }, order: 4 },
  ],
  xpReward: 10,
}

const stepAnimationProblemSolvingStrategy = {
  type: 'step-animation',
  title: { tr: 'Bir Pratik Egzersizi Çözme Stratejisi', en: 'A Strategy for Solving a Practice Exercise' },
  steps: [
    { id: 1, icon: '📖', label: { tr: 'Soruyu Net Oku', en: 'Read the Problem Clearly' }, detail: { tr: 'Girdi ve çıktının TAM olarak ne olduğunu, hangi formatta beklendiğini netleştir.', en: 'Clarify exactly what the input and output are, and in what format.' } },
    { id: 2, icon: '✍️', label: { tr: 'Küçük Bir Örnek Üzerinde Elle Çöz', en: 'Solve a Small Example by Hand' }, detail: { tr: 'Kod yazmadan önce kalem-kağıtla küçük bir örnek üzerinde adımları elle takip et.', en: 'Before writing code, walk through a small example by hand on paper first.' } },
    { id: 3, icon: '🧩', label: { tr: 'Küçük Parçalar Halinde Yaz', en: 'Write It in Small Pieces' }, detail: { tr: 'Tüm çözümü tek seferde yazmak yerine, her parçayı yazıp print() ile test et.', en: 'Instead of writing the whole solution at once, write and print()-test each piece.' } },
    { id: 4, icon: '⚠️', label: { tr: 'Sınır Durumlarını (Edge Case) Kontrol Et', en: 'Check Edge Cases' }, detail: { tr: 'Boş liste, None, 0, negatif sayı gibi sınır durumlarını ayrıca dene.', en: 'Separately try edge cases like an empty list, None, 0, or a negative number.' } },
    { id: 5, icon: '✨', label: { tr: 'Çalışan Kodu Sadeleştir', en: 'Simplify the Working Code' }, detail: { tr: 'Çözüm doğru çalıştıktan SONRA, list comprehension veya yerleşik fonksiyonlarla sadeleştir.', en: 'Only AFTER it works correctly, simplify it with a list comprehension or built-in functions.' } },
  ],
}

const challengeTestDataFunctionOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-test-data-fn-01',
  question: { tr: 'Bir test verisi üretme fonksiyonu yazma adımlarını doğru sıraya diz.', en: 'Arrange the steps for writing a test-data-generating function, in the correct order.' },
  items: [
    { id: '1', text: { tr: 'Fonksiyonun parametrelerini ve ne döndüreceğini tanımla', en: "Define the function's parameters and what it will return" }, order: 1 },
    { id: '2', text: { tr: 'Gerekli modülleri import et (örn. random, string)', en: 'Import the modules you need (e.g. random, string)' }, order: 2 },
    { id: '3', text: { tr: 'Mantığı yaz ve küçük bir girdiyle test et', en: 'Write the logic and test it with a small input' }, order: 3 },
    { id: '4', text: { tr: 'Sınır durumlarıyla (0, negatif, çok büyük) tekrar dene', en: 'Re-test it with edge cases (0, negative, very large)' }, order: 4 },
  ],
  xpReward: 10,
}

// --- TABS & HERO DEFINITIONS ---
const trHero = {
  title: '🐍 Python',
  subtitle: 'QA Mühendisleri için Python ve Test Otomasyonu',
  intro: 'Python\'u sıfırdan öğrenin, test otomasyonuna odaklanın. Temel kodlamadan gelişmiş pytest çerçevelerine kadar — modern bir QA mühendisinin ihtiyaç duyduğu her şey burada.',
};

const enHero = {
  title: '🐍 Python',
  subtitle: 'Python for QA Engineers & Test Automation',
  intro: 'Learn Python from scratch with a focus on test automation. From basic scripting to advanced pytest frameworks — everything a modern QA engineer needs to write reliable, maintainable tests.',
};

const trSeoAnswer = 'Python, temiz ve okunabilir söz dizimiyle bilinen, yüksek seviyeli ve yorumlanan bir programlama dilidir. Test otomasyonunda en çok pytest çerçevesiyle birlikte kullanılır; Selenium ve Playwright ile tarayıcı otomasyonu, requests kütüphanesiyle API testi yazmak için tercih edilir. Java\'ya göre daha az kod satırıyla aynı testi yazdırması, onu QA mühendisleri arasında en yaygın script dillerinden biri yapar.';

const enSeoAnswer = 'Python is a high-level, interpreted programming language known for its clean, readable syntax. In test automation it is most commonly paired with the pytest framework, used with Selenium and Playwright for browser automation, and with the requests library for API testing. Writing the same test in noticeably fewer lines than Java is a big part of why it has become one of the most widely used scripting languages among QA engineers.';

const enTabs = [
  '🎯 Intro & Why',
  '📦 Installation',
  '📐 Syntax & Comments',
  '📦 Variables & Types',
  '🔤 Strings & Booleans',
  '➕ Operators',
  '📋 Lists & Tuples',
  '🗂️ Sets & Dicts',
  '🔁 Conditions & Loops',
  '⚙️ Functions & Lambda',
  '🏗️ Classes & OOP',
  '🌐 Scope & Modules',
  '📊 Helper Modules',
  '📂 Files & JSON',
  '🚨 Exceptions & RegEx',
  '⚡ Advanced Concepts',
  '🛠️ Real World (pytest)',
  '🔗 Ecosystem',
  '🚨 Troubleshooting',
  '☕ Java → Python',
  '📝 Practice Exercises',
  '🐞 Manual Testing Lab',
  '💼 Interview Q&A'
];

const trTabs = [
  '🎯 Giriş',
  '📦 Kurulum',
  '📐 Sözdizimi & Yorumlar',
  '📦 Değişkenler & Tipler',
  '🔤 Metinler & Mantıksal',
  '➕ Operatörler',
  '📋 Listeler & Demetler',
  '🗂️ Setler & Sözlükler',
  '🔁 Koşul & Döngüler',
  '⚙️ Fonksiyonlar & Lambda',
  '🏗️ Sınıflar & OOP',
  '🌐 Kapsam & Modüller',
  '📊 Yardımcı Modüller',
  '📂 Dosya & JSON',
  '🚨 Hata & RegEx',
  '⚡ İleri Seviye',
  '🛠️ Gerçek Hayat (pytest)',
  '🔗 Ekosistem',
  '🚨 Yaygın Hatalar',
  '☕ Java → Python',
  '📝 Pratik & Alıştırma',
  '🐞 Manuel Test Lab',
  '💼 Mülakat Soruları'
];

// --- BATCH 4: second drag-and-drop (order-sort) challenge per tab, on a
// different sub-topic than the tab's existing order-sort, so every tab has
// at least two distinct hands-on drag-and-drop exercises. Appended at the
// END of each tab's block array (no slicing of shared sections[n].blocks
// arrays), so existing tab boundaries are never shifted. ---
const challengePrintFlowOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-print-flow-01',
  question: {
    tr: 'Bir print() çağrısının terminalde görünmesine kadar izlediği adımları sırala.',
    en: 'Arrange the steps a print() call goes through before it appears in the terminal.',
  },
  items: [
    { id: '1', text: { tr: 'Python kodu bir .py dosyasına yazılır', en: 'Python code is written into a .py file' }, order: 1 },
    { id: '2', text: { tr: 'Yorumlayıcı (interpreter) dosyayı satır satır okur', en: 'The interpreter reads the file line by line' }, order: 2 },
    { id: '3', text: { tr: 'print("...") satırına gelindiğinde fonksiyon çağrılır', en: 'When it reaches print("..."), the function is called' }, order: 3 },
    { id: '4', text: { tr: 'Argüman standart çıkışa (stdout) yazılır', en: 'The argument is written to standard output (stdout)' }, order: 4 },
    { id: '5', text: { tr: 'Terminal stdout\'u okuyup metni ekranda gösterir', en: 'The terminal reads stdout and displays the text on screen' }, order: 5 },
  ],
  xpReward: 15,
}

const challengePipInstallOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-pip-install-01',
  question: {
    tr: 'pip ile bir paket kurup test ortamında kullanıma hazır hale getirme adımlarını sırala.',
    en: 'Arrange the steps for installing a package with pip and getting it ready to use in a test environment.',
  },
  items: [
    { id: '1', text: { tr: 'Sanal ortamı (venv) aktive et', en: 'Activate the virtual environment (venv)' }, order: 1 },
    { id: '2', text: { tr: '"pip install <paket>" komutunu çalıştır', en: 'Run "pip install <package>"' }, order: 2 },
    { id: '3', text: { tr: '"pip list" ile paketin kurulduğunu doğrula', en: 'Verify the package was installed with "pip list"' }, order: 3 },
    { id: '4', text: { tr: 'Kodda "import <paket>" ile kullanmaya başla', en: 'Start using it in code with "import <package>"' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeIndentationNestingOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-indentation-nesting-01',
  question: {
    tr: 'Bir fonksiyon içindeki if bloğunun girinti seviyelerini, dıştan içe doğru sırala.',
    en: 'Arrange the indentation levels inside a function\'s if block, from outermost to innermost.',
  },
  items: [
    { id: '1', text: { tr: 'def check(value):   (girinti seviyesi 0)', en: 'def check(value):   (indentation level 0)' }, order: 1 },
    { id: '2', text: { tr: '    if value > 0:   (girinti seviyesi 1)', en: '    if value > 0:   (indentation level 1)' }, order: 2 },
    { id: '3', text: { tr: '        return "positive"   (girinti seviyesi 2)', en: '        return "positive"   (indentation level 2)' }, order: 3 },
    { id: '4', text: { tr: 'check(5)   (fonksiyon dışı, girinti seviyesi 0)', en: 'check(5)   (outside the function, indentation level 0)' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeTypeCheckOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-type-check-01',
  question: {
    tr: 'Bir değişkenin tipini güvenle kontrol edip ona göre davranma adımlarını sırala.',
    en: 'Arrange the steps for safely checking a variable\'s type and acting on it.',
  },
  items: [
    { id: '1', text: { tr: 'Değişkeni tanımla (örn. response_code = "200")', en: 'Define the variable (e.g. response_code = "200")' }, order: 1 },
    { id: '2', text: { tr: 'type(response_code) ile gerçek tipini öğren', en: 'Find its actual type with type(response_code)' }, order: 2 },
    { id: '3', text: { tr: 'isinstance(response_code, str) ile beklenen tiple karşılaştır', en: 'Compare it to the expected type with isinstance(response_code, str)' }, order: 3 },
    { id: '4', text: { tr: 'Sonuca göre dönüştür veya işlemi devam ettir', en: 'Convert it or continue processing based on the result' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeFStringOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-fstring-01',
  question: {
    tr: 'Bir f-string ile dinamik bir test mesajı oluşturma adımlarını sırala.',
    en: 'Arrange the steps for building a dynamic test message with an f-string.',
  },
  items: [
    { id: '1', text: { tr: 'Mesajda kullanılacak değişkenleri tanımla (örn. test_name, status)', en: 'Define the variables the message will use (e.g. test_name, status)' }, order: 1 },
    { id: '2', text: { tr: 'String\'i f" ile başlat', en: 'Start the string with f"' }, order: 2 },
    { id: '3', text: { tr: 'Değişkenleri {test_name} gibi süslü parantezle göm', en: 'Embed the variables with curly braces, like {test_name}' }, order: 3 },
    { id: '4', text: { tr: 'String\'i " ile kapat ve print() ile yazdır', en: 'Close the string with " and print() it' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeListAppendOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-list-append-01',
  question: {
    tr: 'Boş bir listeye eleman ekleyip kontrol etme adımlarını sırala.',
    en: 'Arrange the steps for adding an element to an empty list and checking it.',
  },
  items: [
    { id: '1', text: { tr: 'Boş bir liste oluştur: results = []', en: 'Create an empty list: results = []' }, order: 1 },
    { id: '2', text: { tr: 'append() ile bir eleman ekle: results.append("PASS")', en: 'Add an element with append(): results.append("PASS")' }, order: 2 },
    { id: '3', text: { tr: 'len(results) ile eleman sayısını kontrol et', en: 'Check the element count with len(results)' }, order: 3 },
    { id: '4', text: { tr: 'results[0] ile ilk elemana indeksle eriş', en: 'Access the first element by index with results[0]' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeSetOperationOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-set-operation-01',
  question: {
    tr: 'İki test sonucu kümesinin kesişimini bulma adımlarını sırala.',
    en: 'Arrange the steps for finding the intersection of two test-result sets.',
  },
  items: [
    { id: '1', text: { tr: 'İki set tanımla: run1 = {"TC-1", "TC-2"}, run2 = {"TC-2", "TC-3"}', en: 'Define two sets: run1 = {"TC-1", "TC-2"}, run2 = {"TC-2", "TC-3"}' }, order: 1 },
    { id: '2', text: { tr: '& operatörünü kullan: common = run1 & run2', en: 'Use the & operator: common = run1 & run2' }, order: 2 },
    { id: '3', text: { tr: 'Sonucu bir değişkende sakla', en: 'Store the result in a variable' }, order: 3 },
    { id: '4', text: { tr: 'print(common) ile ortak elemanları yazdır', en: 'print(common) to show the shared elements' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeWhileLoopOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-while-loop-01',
  question: {
    tr: 'Bir retry mekanizmasını while döngüsüyle yazma adımlarını sırala.',
    en: 'Arrange the steps for writing a retry mechanism with a while loop.',
  },
  items: [
    { id: '1', text: { tr: 'Sayaç değişkenini başlat: attempt = 0', en: 'Initialize the counter: attempt = 0' }, order: 1 },
    { id: '2', text: { tr: 'Koşulu yaz: while attempt < max_attempts:', en: 'Write the condition: while attempt < max_attempts:' }, order: 2 },
    { id: '3', text: { tr: 'Döngü içinde isteği yap ve sonucu kontrol et', en: 'Inside the loop, make the request and check the result' }, order: 3 },
    { id: '4', text: { tr: 'Sayacı güncelle: attempt += 1', en: 'Update the counter: attempt += 1' }, order: 4 },
    { id: '5', text: { tr: 'Koşul False olunca döngü kendiliğinden durur', en: 'The loop stops on its own once the condition is False' }, order: 5 },
  ],
  xpReward: 15,
}

const challengeLambdaOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-lambda-01',
  question: {
    tr: 'Bir test sonucu listesini lambda ile sıralama adımlarını sırala.',
    en: 'Arrange the steps for sorting a list of test results with a lambda.',
  },
  items: [
    { id: '1', text: { tr: 'Sıralanacak listeyi tanımla: results = [("TC-1", 3), ("TC-2", 1)]', en: 'Define the list to sort: results = [("TC-1", 3), ("TC-2", 1)]' }, order: 1 },
    { id: '2', text: { tr: 'sorted() fonksiyonunu çağır', en: 'Call the sorted() function' }, order: 2 },
    { id: '3', text: { tr: 'key=lambda x: x[1] ile hangi alana göre sıralanacağını belirt', en: 'Use key=lambda x: x[1] to specify which field to sort by' }, order: 3 },
    { id: '4', text: { tr: 'Sonucu bir değişkende sakla ve yazdır', en: 'Store the result in a variable and print it' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeMethodOverrideOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-method-override-01',
  question: {
    tr: 'Bir alt sınıfta üst sınıfın metodunu override etme adımlarını sırala.',
    en: 'Arrange the steps for overriding a parent class\'s method in a subclass.',
  },
  items: [
    { id: '1', text: { tr: 'Üst sınıfı ve metodunu tanımla: class Browser: def open(self): ...', en: 'Define the parent class and its method: class Browser: def open(self): ...' }, order: 1 },
    { id: '2', text: { tr: 'Alt sınıfı üst sınıftan miras al: class ChromeBrowser(Browser):', en: 'Inherit the subclass from the parent: class ChromeBrowser(Browser):' }, order: 2 },
    { id: '3', text: { tr: 'Aynı isimli metodu alt sınıfta yeniden tanımla: def open(self): ...', en: 'Redefine the same-named method in the subclass: def open(self): ...' }, order: 3 },
    { id: '4', text: { tr: 'Alt sınıftan bir nesne oluştur ve metodu çağır', en: 'Create an object of the subclass and call the method' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeModuleImportOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-module-import-01',
  question: {
    tr: 'Kendi yazdığın bir yardımcı fonksiyonu başka bir dosyada modül olarak kullanma adımlarını sırala.',
    en: 'Arrange the steps for using a helper function you wrote, as a module in another file.',
  },
  items: [
    { id: '1', text: { tr: 'Yardımcı fonksiyonu helpers.py dosyasına yaz', en: 'Write the helper function into helpers.py' }, order: 1 },
    { id: '2', text: { tr: 'Ana dosyada "import helpers" ile modülü içeri al', en: 'Import the module in the main file with "import helpers"' }, order: 2 },
    { id: '3', text: { tr: 'Fonksiyonu modül adıyla çağır: helpers.my_function()', en: 'Call the function via the module name: helpers.my_function()' }, order: 3 },
    { id: '4', text: { tr: 'Çıktıyı çalıştırıp doğrula', en: 'Run it and verify the output' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeRandomSeedOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-random-seed-01',
  question: {
    tr: 'Testlerde tekrarlanabilir (deterministik) rastgele veri üretme adımlarını sırala.',
    en: 'Arrange the steps for generating repeatable (deterministic) random data in tests.',
  },
  items: [
    { id: '1', text: { tr: 'random modülünü import et', en: 'Import the random module' }, order: 1 },
    { id: '2', text: { tr: 'random.seed(42) ile sabit bir başlangıç değeri ver', en: 'Set a fixed starting value with random.seed(42)' }, order: 2 },
    { id: '3', text: { tr: 'random.randint(1, 100) çağır ve sonucu sakla', en: 'Call random.randint(1, 100) and store the result' }, order: 3 },
    { id: '4', text: { tr: 'Aynı seed ile tekrar çalıştırıp aynı sonucu doğrula', en: 'Run it again with the same seed and verify the same result' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeDecoratorOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-decorator-01',
  question: {
    tr: 'Bir fonksiyona decorator uygulama adımlarını sırala.',
    en: 'Arrange the steps for applying a decorator to a function.',
  },
  items: [
    { id: '1', text: { tr: 'Decorator fonksiyonunu tanımla: def log_call(func): ...', en: 'Define the decorator function: def log_call(func): ...' }, order: 1 },
    { id: '2', text: { tr: 'Hedef fonksiyonun üstüne "@log_call" satırını ekle', en: 'Add the "@log_call" line above the target function' }, order: 2 },
    { id: '3', text: { tr: 'Fonksiyonu normal şekilde çağır: run_test()', en: 'Call the function normally: run_test()' }, order: 3 },
    { id: '4', text: { tr: 'Decorator\'ın eklediği davranışı (loglama vb.) gözlemle', en: 'Observe the behavior the decorator added (e.g. logging)' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeVirtualenvWorkflowOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-virtualenv-workflow-01',
  question: {
    tr: 'Bir CI pipeline\'ında Python bağımlılıklarını kurup testleri çalıştırma adımlarını sırala.',
    en: 'Arrange the steps for installing Python dependencies and running tests in a CI pipeline.',
  },
  items: [
    { id: '1', text: { tr: 'requirements.txt dosyasındaki paket listesini oku', en: 'Read the package list in requirements.txt' }, order: 1 },
    { id: '2', text: { tr: '"pip install -r requirements.txt" çalıştır', en: 'Run "pip install -r requirements.txt"' }, order: 2 },
    { id: '3', text: { tr: '"pytest" ile testleri çalıştır', en: 'Run the tests with "pytest"' }, order: 3 },
    { id: '4', text: { tr: 'Sonucu (pass/fail) CI raporuna yansıt', en: 'Reflect the result (pass/fail) in the CI report' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeTracebackReadOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-traceback-read-01',
  question: {
    tr: 'Bir Python Traceback hata mesajını okuma adımlarını doğru sırayla diz.',
    en: 'Arrange the steps for reading a Python Traceback error message in the right order.',
  },
  items: [
    { id: '1', text: { tr: 'En ALTTAKİ satırdan hata tipini ve mesajını oku (örn. KeyError)', en: 'Read the error type and message from the BOTTOM line (e.g. KeyError)' }, order: 1 },
    { id: '2', text: { tr: 'Hatanın hangi dosya ve satırda oluştuğunu bul', en: 'Find which file and line the error occurred on' }, order: 2 },
    { id: '3', text: { tr: 'Çağrı zincirini (call stack) yukarı doğru takip et', en: 'Follow the call stack upward' }, order: 3 },
    { id: '4', text: { tr: 'Hatayı tetikleyen kök nedeni belirle', en: 'Identify the root cause that triggered the error' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeJavaTryCatchToPythonOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-java-trycatch-01',
  question: {
    tr: 'Java\'daki bir try-catch-finally bloğunu Python\'a çevirme adımlarını sırala.',
    en: 'Arrange the steps for translating a Java try-catch-finally block into Python.',
  },
  items: [
    { id: '1', text: { tr: 'Java\'daki try { ... } bloğunu bul', en: 'Find the Java try { ... } block' }, order: 1 },
    { id: '2', text: { tr: 'Python\'da "try:" yaz ve aynı kodu altına yerleştir', en: 'Write "try:" in Python and place the same code under it' }, order: 2 },
    { id: '3', text: { tr: 'Java\'daki "catch (Exception e)" yerine "except Exception as e:" yaz', en: 'Replace Java\'s "catch (Exception e)" with "except Exception as e:"' }, order: 3 },
    { id: '4', text: { tr: 'Varsa Java\'daki finally { ... } bloğunu Python\'da "finally:" olarak ekle', en: 'If present, add Java\'s finally { ... } block as "finally:" in Python' }, order: 4 },
  ],
  xpReward: 15,
}

// --- BATCH 5: a THIRD drag-and-drop (order-sort) challenge for every tab
// (the 16 tabs from BATCH 4 get a 3rd; the 5 tabs that already had other
// challenge variants — Operators, Files & JSON, Exceptions & RegEx,
// Real World/pytest, Practice Exercises — only had ONE order-sort each, so
// they get TWO more here to reach 3 too). Same safe append-only pattern as
// BATCH 4: appended at the END of each tab's array, shared sections[n].blocks
// arrays untouched. ---
const challengeVariableAssignUseOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-variable-assign-use-01',
  question: {
    tr: 'Bir değişken tanımlayıp bir ifadede kullanma adımlarını sırala.',
    en: 'Arrange the steps for defining a variable and using it in an expression.',
  },
  items: [
    { id: '1', text: { tr: 'Bir değişken adı seç (örn. retry_count)', en: 'Pick a variable name (e.g. retry_count)' }, order: 1 },
    { id: '2', text: { tr: '"=" ile bir değer ata: retry_count = 3', en: 'Assign a value with "=": retry_count = 3' }, order: 2 },
    { id: '3', text: { tr: 'Değişkeni bir ifadede kullan: retry_count + 1', en: 'Use the variable in an expression: retry_count + 1' }, order: 3 },
    { id: '4', text: { tr: 'Sonucu print() ile ekrana yazdır', en: 'Print the result with print()' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeRequirementsTxtOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-requirements-txt-01',
  question: {
    tr: 'Bir projenin bağımlılıklarını requirements.txt ile paylaşma adımlarını sırala.',
    en: 'Arrange the steps for sharing a project\'s dependencies with requirements.txt.',
  },
  items: [
    { id: '1', text: { tr: 'Kurulu paketleri görmek için "pip freeze" çalıştır', en: 'Run "pip freeze" to see the installed packages' }, order: 1 },
    { id: '2', text: { tr: 'Çıktıyı bir dosyaya yönlendir: pip freeze > requirements.txt', en: 'Redirect the output to a file: pip freeze > requirements.txt' }, order: 2 },
    { id: '3', text: { tr: 'requirements.txt dosyasını başka bir makineye/CI\'a taşı', en: 'Move requirements.txt to another machine/CI' }, order: 3 },
    { id: '4', text: { tr: '"pip install -r requirements.txt" ile aynı paketleri kur', en: 'Install the same packages with "pip install -r requirements.txt"' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeCommentToggleOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-comment-toggle-01',
  question: {
    tr: 'Bir kod satırını yorum satırı yaparak geçici olarak devre dışı bırakma adımlarını sırala.',
    en: 'Arrange the steps for temporarily disabling a line of code by commenting it out.',
  },
  items: [
    { id: '1', text: { tr: 'Devre dışı bırakılacak satırı bul', en: 'Find the line to disable' }, order: 1 },
    { id: '2', text: { tr: 'Satırın başına "#" ekle', en: 'Add "#" at the start of the line' }, order: 2 },
    { id: '3', text: { tr: 'Kodu çalıştır, satırın atlandığını gözlemle', en: 'Run the code and observe that the line is skipped' }, order: 3 },
    { id: '4', text: { tr: 'İş bitince "#" işaretini kaldırıp satırı geri etkinleştir', en: 'Remove the "#" afterward to re-enable the line' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeStringToIntMathOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-string-to-int-math-01',
  question: {
    tr: 'Bir string olarak gelen sayıyı çevirip matematiksel işlem yapma adımlarını sırala.',
    en: 'Arrange the steps for converting a numeric string and doing math with it.',
  },
  items: [
    { id: '1', text: { tr: 'String bir sayı tanımla: count = "42"', en: 'Define a numeric string: count = "42"' }, order: 1 },
    { id: '2', text: { tr: 'int() ile sayıya çevir: int(count)', en: 'Convert it to a number with int(): int(count)' }, order: 2 },
    { id: '3', text: { tr: 'Sayısal işlemi yap: int(count) + 1', en: 'Do the math: int(count) + 1' }, order: 3 },
    { id: '4', text: { tr: 'Sonucu bir değişkende sakla ve yazdır', en: 'Store the result in a variable and print it' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeSplitJoinOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-split-join-01',
  question: {
    tr: 'Virgülle ayrılmış bir string\'i parçalara ayırıp tekrar birleştirme adımlarını sırala.',
    en: 'Arrange the steps for splitting a comma-separated string and joining it back together.',
  },
  items: [
    { id: '1', text: { tr: 'Virgüllü string\'i tanımla: ids = "TC-1,TC-2,TC-3"', en: 'Define the comma-separated string: ids = "TC-1,TC-2,TC-3"' }, order: 1 },
    { id: '2', text: { tr: 'split(",") ile parçalara ayır', en: 'Split it with split(",")' }, order: 2 },
    { id: '3', text: { tr: 'Sonucu bir liste olarak sakla', en: 'Store the result as a list' }, order: 3 },
    { id: '4', text: { tr: '" | ".join(liste) ile farklı bir ayraçla yeniden birleştir', en: 'Rejoin it with a different separator using " | ".join(list)' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeChainedComparisonOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-chained-comparison-01',
  question: {
    tr: '"1 < x < 10" gibi zincirli bir karşılaştırmanın değerlendirilme adımlarını sırala.',
    en: 'Arrange the evaluation steps for a chained comparison like "1 < x < 10".',
  },
  items: [
    { id: '1', text: { tr: 'En soldaki karşılaştırma değerlendirilir: 1 < x', en: 'The leftmost comparison is evaluated: 1 < x' }, order: 1 },
    { id: '2', text: { tr: 'Sonuç "and" ile bir sonraki karşılaştırmaya bağlanır', en: 'The result is linked with "and" to the next comparison' }, order: 2 },
    { id: '3', text: { tr: 'Sağdaki karşılaştırma değerlendirilir: x < 10', en: 'The right comparison is evaluated: x < 10' }, order: 3 },
    { id: '4', text: { tr: 'İki sonuç birleşip nihai True/False değeri ortaya çıkar', en: 'Both results combine into the final True/False value' }, order: 4 },
  ],
  xpReward: 15,
}

const challengePlusEqualsOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-plus-equals-01',
  question: {
    tr: '"counter += 1" ifadesinin arka planda çalışma adımlarını sırala.',
    en: 'Arrange the behind-the-scenes steps of "counter += 1".',
  },
  items: [
    { id: '1', text: { tr: 'counter\'ın MEVCUT değeri okunur', en: 'The CURRENT value of counter is read' }, order: 1 },
    { id: '2', text: { tr: 'Okunan değere 1 eklenir', en: '1 is added to the value that was read' }, order: 2 },
    { id: '3', text: { tr: 'Sonuç tekrar counter değişkenine atanır', en: 'The result is assigned back to counter' }, order: 3 },
    { id: '4', text: { tr: 'Güncellenmiş counter bir sonraki satırda kullanılabilir', en: 'The updated counter is available on the next line' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeTupleUnpackOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-tuple-unpack-01',
  question: {
    tr: 'Bir tuple\'ı iki değişkene unpack etme adımlarını sırala.',
    en: 'Arrange the steps for unpacking a tuple into two variables.',
  },
  items: [
    { id: '1', text: { tr: 'Bir tuple tanımla: point = (4, 7)', en: 'Define a tuple: point = (4, 7)' }, order: 1 },
    { id: '2', text: { tr: 'Sol tarafa, tuple ile aynı sayıda değişken yaz: x, y =', en: 'Write the same number of variables on the left: x, y =' }, order: 2 },
    { id: '3', text: { tr: 'Python her elemanı sırayla ilgili değişkene atar', en: 'Python assigns each element to the matching variable in order' }, order: 3 },
    { id: '4', text: { tr: 'x ve y\'yi artık ayrı ayrı kullanabilirsin', en: 'You can now use x and y separately' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeDictItemsLoopOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-dict-items-loop-01',
  question: {
    tr: 'Bir dict üzerinde for döngüsüyle key-value çiftlerini gezme adımlarını sırala.',
    en: 'Arrange the steps for looping over a dict\'s key-value pairs with for.',
  },
  items: [
    { id: '1', text: { tr: 'Bir dict tanımla: config = {"timeout": 30, "retries": 3}', en: 'Define a dict: config = {"timeout": 30, "retries": 3}' }, order: 1 },
    { id: '2', text: { tr: '"for key, value in config.items():" yaz', en: 'Write "for key, value in config.items():"' }, order: 2 },
    { id: '3', text: { tr: 'Döngü her key-value çifti için bir kez çalışır', en: 'The loop runs once per key-value pair' }, order: 3 },
    { id: '4', text: { tr: 'key ve value\'yu döngü gövdesinde kullan', en: 'Use key and value inside the loop body' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeBreakLoopOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-break-loop-01',
  question: {
    tr: 'Bir döngüde "break" ile hedef bulununca çıkma adımlarını sırala.',
    en: 'Arrange the steps for exiting a loop early with "break" once a target is found.',
  },
  items: [
    { id: '1', text: { tr: 'Döngüyü başlat: for test_id in test_ids:', en: 'Start the loop: for test_id in test_ids:' }, order: 1 },
    { id: '2', text: { tr: 'Her elemanı hedefle karşılaştır: if test_id == target:', en: 'Compare each element to the target: if test_id == target:' }, order: 2 },
    { id: '3', text: { tr: 'Eşleşme bulununca "break" çalıştır', en: 'Run "break" once a match is found' }, order: 3 },
    { id: '4', text: { tr: 'Döngüden hemen çıkılır, kalan elemanlar kontrol edilmez', en: 'The loop exits immediately, remaining elements are not checked' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeMultiReturnUnpackOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-multi-return-unpack-01',
  question: {
    tr: 'Bir fonksiyondan birden fazla değer döndürüp kullanma adımlarını sırala.',
    en: 'Arrange the steps for returning multiple values from a function and using them.',
  },
  items: [
    { id: '1', text: { tr: 'Fonksiyon içinde "return passed, failed" yaz', en: 'Inside the function, write "return passed, failed"' }, order: 1 },
    { id: '2', text: { tr: 'Python bu iki değeri otomatik olarak bir tuple yapar', en: 'Python automatically packs these two values into a tuple' }, order: 2 },
    { id: '3', text: { tr: 'Çağrıda "p, f = get_results()" ile unpack et', en: 'Unpack it at the call site: "p, f = get_results()"' }, order: 3 },
    { id: '4', text: { tr: 'p ve f değişkenlerini ayrı ayrı kullan', en: 'Use the p and f variables separately' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeInstanceMethodCallOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-instance-method-call-01',
  question: {
    tr: 'Bir nesnenin metodunu çağırma adımlarını sırala.',
    en: 'Arrange the steps for calling a method on an object.',
  },
  items: [
    { id: '1', text: { tr: 'Sınıftan bir nesne oluştur: runner = TestRunner()', en: 'Create an object from the class: runner = TestRunner()' }, order: 1 },
    { id: '2', text: { tr: 'Nesne üzerinden metodu çağır: runner.run()', en: 'Call the method on the object: runner.run()' }, order: 2 },
    { id: '3', text: { tr: 'Python "runner" nesnesini otomatik olarak self parametresine geçirir', en: 'Python automatically passes the "runner" object as the self parameter' }, order: 3 },
    { id: '4', text: { tr: 'Metod çalışır ve sonucunu döner', en: 'The method runs and returns its result' }, order: 4 },
  ],
  xpReward: 15,
}

const challengePackageImportOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-package-import-01',
  question: {
    tr: 'Kendi yazdığın bir paket (package) içindeki modülü import etme adımlarını sırala.',
    en: 'Arrange the steps for importing a module from a package you wrote.',
  },
  items: [
    { id: '1', text: { tr: '__init__.py içeren bir klasör (paket) oluştur: utils/', en: 'Create a folder (package) with __init__.py: utils/' }, order: 1 },
    { id: '2', text: { tr: 'Paket içine bir .py dosyası ekle: utils/helpers.py', en: 'Add a .py file inside the package: utils/helpers.py' }, order: 2 },
    { id: '3', text: { tr: '"from utils import helpers" ile modülü import et', en: 'Import the module with "from utils import helpers"' }, order: 3 },
    { id: '4', text: { tr: 'helpers.my_function() ile modüldeki fonksiyonu çağır', en: 'Call the module\'s function with helpers.my_function()' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeOsEnvironOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-os-environ-01',
  question: {
    tr: 'os modülüyle bir ortam değişkenini güvenle okuma adımlarını sırala.',
    en: 'Arrange the steps for safely reading an environment variable with the os module.',
  },
  items: [
    { id: '1', text: { tr: 'os modülünü import et', en: 'Import the os module' }, order: 1 },
    { id: '2', text: { tr: 'os.environ.get("BASE_URL") çağır', en: 'Call os.environ.get("BASE_URL")' }, order: 2 },
    { id: '3', text: { tr: 'Sonucu bir değişkende sakla', en: 'Store the result in a variable' }, order: 3 },
    { id: '4', text: { tr: 'Değer tanımlı değilse .get()\'in ikinci argümanıyla varsayılan bir değer kullan', en: 'If undefined, use a default value via .get()\'s second argument' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeJsonLoadOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-json-load-01',
  question: {
    tr: 'Bir JSON dosyasını okuyup Python dict\'ine çevirme adımlarını sırala.',
    en: 'Arrange the steps for reading a JSON file into a Python dict.',
  },
  items: [
    { id: '1', text: { tr: 'json modülünü import et', en: 'Import the json module' }, order: 1 },
    { id: '2', text: { tr: 'Dosyayı "with open(\\"config.json\\") as f:" ile aç', en: 'Open the file with "with open(\\"config.json\\") as f:"' }, order: 2 },
    { id: '3', text: { tr: 'json.load(f) çağır', en: 'Call json.load(f)' }, order: 3 },
    { id: '4', text: { tr: 'Dönen dict\'i normal bir Python dict gibi kullan', en: 'Use the returned value like a normal Python dict' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeJsonDumpOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-json-dump-01',
  question: {
    tr: 'Bir test sonucunu JSON dosyasına yazma adımlarını sırala.',
    en: 'Arrange the steps for writing a test result to a JSON file.',
  },
  items: [
    { id: '1', text: { tr: 'Sonucu bir dict olarak hazırla: result = {"status": "PASS"}', en: 'Prepare the result as a dict: result = {"status": "PASS"}' }, order: 1 },
    { id: '2', text: { tr: 'Dosyayı yazma modunda aç: with open("result.json", "w") as f:', en: 'Open the file in write mode: with open("result.json", "w") as f:' }, order: 2 },
    { id: '3', text: { tr: 'json.dump(result, f) çağır', en: 'Call json.dump(result, f)' }, order: 3 },
    { id: '4', text: { tr: 'with bloğu bitince Python dosyayı otomatik kapatır', en: 'Python automatically closes the file when the with block ends' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeMultiExceptOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-multi-except-01',
  question: {
    tr: 'Birden fazla exception tipini ayrı ayrı yakalama adımlarını sırala.',
    en: 'Arrange the steps for catching multiple exception types separately.',
  },
  items: [
    { id: '1', text: { tr: '"try:" bloğunu yaz, riskli kodu içine koy', en: 'Write "try:" and put the risky code inside it' }, order: 1 },
    { id: '2', text: { tr: '"except ValueError:" ekle, o hatayı ele al', en: 'Add "except ValueError:" to handle that error' }, order: 2 },
    { id: '3', text: { tr: '"except TypeError:" ekle, farklı bir hatayı ele al', en: 'Add "except TypeError:" to handle a different error' }, order: 3 },
    { id: '4', text: { tr: 'Hangi hata oluşursa ona uyan except bloğu çalışır', en: 'Whichever error occurs, the matching except block runs' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeRegexFindallOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-regex-findall-01',
  question: {
    tr: 're.findall() ile bir metindeki TÜM eşleşmeleri bulma adımlarını sırala.',
    en: 'Arrange the steps for finding ALL matches in text with re.findall().',
  },
  items: [
    { id: '1', text: { tr: 're modülünü import et ve bir pattern tanımla', en: 'Import the re module and define a pattern' }, order: 1 },
    { id: '2', text: { tr: 're.findall(pattern, text) çağır', en: 'Call re.findall(pattern, text)' }, order: 2 },
    { id: '3', text: { tr: 'Sonuç, bulunan TÜM eşleşmelerin bir listesi olarak döner', en: 'The result is a list of ALL matches found' }, order: 3 },
    { id: '4', text: { tr: 'Listeyi "for match in matches:" ile gez', en: 'Loop over the list with "for match in matches:"' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeContextManagerOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-context-manager-01',
  question: {
    tr: 'Bir dosyayı "with" ile (context manager) açıp kullanma adımlarını sırala.',
    en: 'Arrange the steps for opening and using a file with "with" (a context manager).',
  },
  items: [
    { id: '1', text: { tr: '"with open(\\"data.txt\\") as f:" yaz', en: 'Write "with open(\\"data.txt\\") as f:"' }, order: 1 },
    { id: '2', text: { tr: 'Blok içinde dosyayı oku/işle: f.read()', en: 'Read/process the file inside the block: f.read()' }, order: 2 },
    { id: '3', text: { tr: 'with bloğu biter', en: 'The with block ends' }, order: 3 },
    { id: '4', text: { tr: 'Python dosyayı otomatik kapatır, close() çağırmaya gerek kalmaz', en: 'Python closes the file automatically — no need to call close()' }, order: 4 },
  ],
  xpReward: 15,
}

const challengePytestFixtureOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-pytest-fixture-01',
  question: {
    tr: 'Bir pytest fixture\'ı tanımlayıp bir testte kullanma adımlarını sırala.',
    en: 'Arrange the steps for defining a pytest fixture and using it in a test.',
  },
  items: [
    { id: '1', text: { tr: 'Fonksiyonun üstüne "@pytest.fixture" ekle', en: 'Add "@pytest.fixture" above the function' }, order: 1 },
    { id: '2', text: { tr: 'Fixture fonksiyonunu yaz, bir test verisi döndür', en: 'Write the fixture function, returning test data' }, order: 2 },
    { id: '3', text: { tr: 'Test fonksiyonuna fixture\'ın adını parametre olarak ver', en: 'Pass the fixture\'s name as a parameter to the test function' }, order: 3 },
    { id: '4', text: { tr: 'pytest fixture\'ı otomatik çalıştırıp sonucu enjekte eder', en: 'pytest automatically runs the fixture and injects the result' }, order: 4 },
  ],
  xpReward: 20,
}

const challengePytestRunOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-pytest-run-01',
  question: {
    tr: 'Bir testin pytest ile yazılıp çalıştırılma adımlarını sırala.',
    en: 'Arrange the steps for writing and running a test with pytest.',
  },
  items: [
    { id: '1', text: { tr: '"test_" ile başlayan bir fonksiyon yaz', en: 'Write a function whose name starts with "test_"' }, order: 1 },
    { id: '2', text: { tr: 'Fonksiyon içine bir veya daha fazla assert satırı ekle', en: 'Add one or more assert lines inside the function' }, order: 2 },
    { id: '3', text: { tr: 'Terminalde "pytest" komutunu çalıştır', en: 'Run the "pytest" command in the terminal' }, order: 3 },
    { id: '4', text: { tr: 'pytest test_ ile başlayan fonksiyonları bulur, çalıştırır ve PASS/FAIL raporlar', en: 'pytest finds functions starting with test_, runs them, and reports PASS/FAIL' }, order: 4 },
  ],
  xpReward: 15,
}

const challengePyPiVersionCheckOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-pypi-version-check-01',
  question: {
    tr: 'PyPI\'dan bir paket kurup sürümünü kontrol etme adımlarını sırala.',
    en: 'Arrange the steps for installing a package from PyPI and checking its version.',
  },
  items: [
    { id: '1', text: { tr: '"pip install <paket>" çalıştır', en: 'Run "pip install <package>"' }, order: 1 },
    { id: '2', text: { tr: '"pip show <paket>" ile kurulu sürümü gör', en: 'See the installed version with "pip show <package>"' }, order: 2 },
    { id: '3', text: { tr: 'Kodda "import <paket>" yap', en: 'Do "import <package>" in code' }, order: 3 },
    { id: '4', text: { tr: '<paket>.__version__ ile sürümü kod içinden de doğrula', en: 'Verify the version from code too, with <package>.__version__' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeFlakyInvestigateOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-flaky-investigate-01',
  question: {
    tr: 'Bir testin neden flaky (kararsız) olduğunu araştırma adımlarını sırala.',
    en: 'Arrange the steps for investigating why a test is flaky.',
  },
  items: [
    { id: '1', text: { tr: 'Testi birkaç kez arka arkaya çalıştır', en: 'Run the test several times in a row' }, order: 1 },
    { id: '2', text: { tr: 'Hep aynı noktada mı başarısız olduğunu kontrol et', en: 'Check whether it always fails at the same point' }, order: 2 },
    { id: '3', text: { tr: 'Zamanlama/bekleme (timing) sorunu olup olmadığını incele', en: 'Investigate whether it\'s a timing/wait issue' }, order: 3 },
    { id: '4', text: { tr: 'Sabit sleep() yerine explicit wait kullanmayı dene', en: 'Try using an explicit wait instead of a fixed sleep()' }, order: 4 },
  ],
  xpReward: 20,
}

const challengeJavaForRangeToPythonOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-java-for-range-01',
  question: {
    tr: 'Java\'daki "for (int i=0; i<n; i++)" döngüsünü Python\'a çevirme adımlarını sırala.',
    en: 'Arrange the steps for translating Java\'s "for (int i=0; i<n; i++)" loop into Python.',
  },
  items: [
    { id: '1', text: { tr: 'Java\'daki başlangıç ve bitiş değerlerini belirle (0\'dan n\'e)', en: 'Identify Java\'s start and end values (0 to n)' }, order: 1 },
    { id: '2', text: { tr: 'Python\'da aynı aralık için range(n) kullan', en: 'Use range(n) in Python for the same range' }, order: 2 },
    { id: '3', text: { tr: '"for i in range(n):" satırını yaz', en: 'Write the line "for i in range(n):"' }, order: 3 },
    { id: '4', text: { tr: 'Java\'daki {} blok yerine girinti kullan', en: 'Use indentation instead of Java\'s {} block' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeTestHelperFunctionOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-test-helper-function-01',
  question: {
    tr: 'Tekrar eden test verisini bir yardımcı fonksiyona taşıma adımlarını sırala.',
    en: 'Arrange the steps for moving repeated test data into a helper function.',
  },
  items: [
    { id: '1', text: { tr: 'Birden fazla testte tekrar eden veriyi/kodu fark et', en: 'Notice the data/code that repeats across multiple tests' }, order: 1 },
    { id: '2', text: { tr: 'O kodu parametreli bir fonksiyona taşı', en: 'Move that code into a parameterized function' }, order: 2 },
    { id: '3', text: { tr: 'Her testte fonksiyonu farklı argümanlarla çağır', en: 'Call the function with different arguments in each test' }, order: 3 },
    { id: '4', text: { tr: 'Kod tekrarı azalır, testler daha okunaklı olur', en: 'Code duplication drops and the tests become more readable' }, order: 4 },
  ],
  xpReward: 15,
}

const challengeBugReportWriteOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'ch-py-order-bug-report-write-01',
  question: {
    tr: 'Bir bug raporu yazarken izlenecek adımları sırala.',
    en: 'Arrange the steps for writing a bug report.',
  },
  items: [
    { id: '1', text: { tr: 'Kısa, açık bir başlık yaz', en: 'Write a short, clear title' }, order: 1 },
    { id: '2', text: { tr: 'Hatanın nasıl tekrar edileceğini adım adım yaz', en: 'Write step-by-step how to reproduce the bug' }, order: 2 },
    { id: '3', text: { tr: 'Beklenen ve gerçek sonucu ayrı ayrı belirt', en: 'State the expected and actual results separately' }, order: 3 },
    { id: '4', text: { tr: 'Önem derecesini (severity) ekle', en: 'Add the severity level' }, order: 4 },
  ],
  xpReward: 15,
}

// --- Dalga A8 devamı: pythonData.js kod-blogu-basina animasyon acigi kapatma
// (2026-07-18). GUVENLIK NOTU: bu sabitler SADECE asagidaki finalEnSections/
// finalTrSections dizi ifadelerine eklenir; `sections[N]`/`trSections[N]`
// kaynagina veya oradaki applyTr/slice mantigina HICBIR sekilde dokunulmaz —
// boylece hicbir sekmenin index haritasi kaymaz (bkz. animation-per-topic-plan.md
// pythonData.js riski).
const pyRequirementsFreezeStep = {
  type: 'step-animation', id: 'py-requirements-freeze-step-01',
  title: { tr: 'pip freeze > requirements.txt Aslında Neyi Kaydeder?', en: 'What Does pip freeze > requirements.txt Actually Record?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'pip freeze komutu…', en: 'pip freeze lists…' }, detail: { tr: 'pip freeze komutu, AKTİF venv içine kurulu TÜM paketlerin isim+SÜRÜM numarasını (örn. pytest==7.4.3) listeler — global Python\'daki paketleri DEĞİL, SADECE bu venv\'inkileri gösterir.', en: 'pip freeze LISTS the name+VERSION of every package installed in the ACTIVE venv (e.g. pytest==7.4.3) — NOT the global Python packages, ONLY this venv\'s.' } },
    { id: 2, icon: '2️⃣', label: { tr: '> requirements.txt ile…', en: '> requirements.txt writes…' }, detail: { tr: '> requirements.txt ile bu liste bir DOSYAYA yazılır — bu dosya artık projenin "hangi paket, hangi SÜRÜM" sözleşmesi haline gelir.', en: '> requirements.txt WRITES this list into a file — that file now becomes the project\'s "which package, which VERSION" contract.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Sürüm numarasının KESİN sabitlenmesi…', en: 'Pinning the exact version…' }, detail: { tr: 'Sürüm numarasının (==7.4.3) KESİN olarak sabitlenmesi TESADÜF değildir: "pytest" yazsaydın, 6 ay sonra farklı bir makinede pip EN GÜNCEL sürümü kurar ve testler AÇIKLANAMAZ şekilde farklı davranabilirdi.', en: 'Pinning the exact version (==7.4.3) is NOT an accident: if you had just written "pytest", 6 months later a different machine would install the LATEST version and tests could behave differently for NO obvious reason.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Başka bir makinede pip install -r…', en: 'On another machine, pip install -r…' }, detail: { tr: 'Başka bir makinede (veya CI\'da) pip install -r requirements.txt çalıştırıldığında, dosyadaki HER satır TEK TEK okunur ve TAM O sürüm kurulur — "çalışıyor bende" sorununun EN yaygın çözümü budur.', en: 'On another machine (or in CI), running pip install -r requirements.txt READS every line ONE BY ONE and installs THAT EXACT version — this is the MOST common fix for "works on my machine".' } },
    { id: 5, icon: '5️⃣', label: { tr: 'requirements.txt dosyası GİT\'e commit edilir…', en: 'requirements.txt gets committed to git…' }, detail: { tr: 'requirements.txt dosyası GİT\'e commit edilir (venv/ klasörünün AKSİNE, ki o asla commit edilmez) — böylece takım arkadaşın senin ORTAMINI değil, sadece PAKET LİSTENİ indirir ve kendi venv\'inde kurar.', en: 'requirements.txt gets committed to git (UNLIKE the venv/ folder, which is NEVER committed) — so a teammate downloads your PACKAGE LIST, not your ENVIRONMENT, and installs it into their own venv.' } },
  ],
}

const pyDynamicTypingStep = {
  type: 'step-animation', id: 'py-dynamic-typing-step-01',
  title: { tr: 'name = "Alice" Satırında Tip Nereye Yazılır?', en: 'Where Does the Type Actually Go in name = "Alice"?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'name = "Alice" çalıştırıldığında…', en: 'Running name = "Alice"…' }, detail: { tr: 'name = "Alice" çalıştırıldığında Python ÖNCE sağ taraftaki "Alice" string NESNESİNİ bellekte OLUŞTURUR, SONRA name ETİKETİNİ o nesneye BAĞLAR — Java\'daki gibi ÖNCE bir tip KUTUSU (String name) TANIMLANMAZ.', en: 'Running name = "Alice" makes Python FIRST CREATE the "Alice" string OBJECT in memory, THEN ATTACH the name LABEL to that object — unlike Java, there is no type BOX (String name) DECLARED first.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Tip bilgisi DEĞİŞKENDE değil…', en: 'The type lives on the OBJECT…' }, detail: { tr: "Tip bilgisi DEĞİŞKENDE (name) DEĞİL, NESNENİN KENDİSİNDE yaşar — type(name) çağrıldığında Python o an name'in İŞARET ETTİĞİ nesneye BAKAR ve tipini SÖYLER.", en: "The type information lives on the OBJECT ITSELF, NOT on the variable (name) — calling type(name) makes Python LOOK AT whatever object name currently POINTS TO and REPORT its type." } },
    { id: 3, icon: '3️⃣', label: { tr: 'name = 42 YAZILSAYDI…', en: 'If you wrote name = 42 NEXT…' }, detail: { tr: 'name = 42 YAZILSAYDI, name ETİKETİ artık bir int nesnesine BAĞLANIRDI — Java\'da String name = 42 bir DERLEME hatası verirken, Python\'da bu tamamen GEÇERLİDİR çünkü DEĞİŞKENİN kendisi hiçbir zaman bir tipe KİLİTLENMEMİŞTİR.', en: 'If you wrote name = 42 next, the name LABEL would simply REBIND to an int object — while String name = 42 is a COMPILE error in Java, this is completely VALID in Python because the VARIABLE itself is never LOCKED to a type.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'is_active = True gibi satırlar…', en: 'Lines like is_active = True…' }, detail: { tr: 'is_active = True gibi satırlar da AYNI mekanizmayı izler — bool, Python\'da AYRI bir "sınıf" gibi ele alınır (aslında int\'in bir ALT SINIFIDIR), bu yüzden True == 1 gibi GARİP ama GEÇERLİ karşılaştırmalar mümkündür.', en: 'Lines like is_active = True follow the SAME mechanism — bool is treated as its OWN "class" in Python (it\'s actually a SUBCLASS of int), which is why odd-but-valid comparisons like True == 1 are possible.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Bu dinamik davranış YAZMAYI hızlandırır…', en: 'This dynamic behavior speeds up WRITING…' }, detail: { tr: 'Bu dinamik davranış YAZMAYI hızlandırır ama bir BEDELİ vardır: bir fonksiyona YANLIŞ tipte bir argüman geçmek, RUNTIME\'a kadar (test çalışana kadar) FARK EDİLMEYEBİLİR — Java\'da bu hatayı DERLEYİCİ, Python\'da genelde bir TEST veya type hint aracı (mypy) YAKALAR.', en: 'This dynamic behavior speeds up WRITING but has a COST: passing the WRONG type of argument to a function may go UNNOTICED until RUNTIME (until a test runs) — in Java the COMPILER catches this, in Python it\'s usually caught by a TEST or a type-hint tool like mypy.' } },
  ],
}

const pyForLoopStep = {
  type: 'step-animation', id: 'py-for-loop-step-01',
  title: { tr: 'for test in tests: Java\'daki for Döngüsünden Nasıl Farklı Çalışır?', en: 'How Does for test in tests: Actually Differ From Java\'s for Loop?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'for test in tests: yazıldığında…', en: 'Writing for test in tests:…' }, detail: { tr: 'for test in tests: yazıldığında Python bir SAYAÇ (i=0, i<len, i++) TUTMAZ — doğrudan tests listesinin İÇİNDEKİ her ELEMANI, sırayla, test DEĞİŞKENİNE ATAR.', en: 'Writing for test in tests: means Python does NOT maintain a COUNTER (i=0, i<len, i++) — it directly ASSIGNS each ELEMENT inside the tests list, in order, to the test variable.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Bu, Java\'daki for(String test : tests)…', en: 'This is the EQUIVALENT of Java\'s…' }, detail: { tr: "Bu, Java'daki for(String test : tests) (enhanced/for-each döngüsü) ile BİREBİR AYNI mekanizmadır — Java'daki klasik for(int i=0;...) INDEX'e Python'da genelde HİÇ İHTİYAÇ duyulmaz.", en: "This is the EXACT SAME mechanism as Java's for(String test : tests) (enhanced for-each loop) — Python usually has NO NEED for the INDEX that Java's classic for(int i=0;...) requires." } },
    { id: 3, icon: '3️⃣', label: { tr: 'for i in range(5): kullanıldığında…', en: 'Using for i in range(5):…' }, detail: { tr: "for i in range(5): kullanıldığında, range(5) 0'DAN BAŞLAYIP 5'E KADAR (5 HARİÇ) SIRALI bir sayı DİZİSİ ÜRETİR — bu, Java'nın for(int i=0; i<5; i++) YAPISININ Python karşılığıdır.", en: "Using for i in range(5): makes range(5) GENERATE a sequence of numbers STARTING at 0, UP TO (but NOT including) 5 — this is the Python EQUIVALENT of Java's for(int i=0; i<5; i++) structure." } },
    { id: 4, icon: '4️⃣', label: { tr: 'range(5) TÜM sayıları ÖNCEDEN…', en: 'range(5) does NOT pre-generate…' }, detail: { tr: "range(5) TÜM sayıları ÖNCEDEN bir listeye ÜRETİP bellekte TUTMAZ — bir 'lazy' (tembel) dizi nesnesidir, her turda SIRADAKİ sayıyı İSTENDİĞİNDE üretir; range(1_000_000) yazsan bile bellek PATLAMAZ.", en: "range(5) does NOT pre-generate all numbers into a list held in memory — it's a 'lazy' sequence object that produces the NEXT number ON DEMAND each turn; even range(1_000_000) won't BLOW UP memory." } },
    { id: 5, icon: '5️⃣', label: { tr: 'Döngü BİTTİĞİNDE test DEĞİŞKENİ…', en: 'After the loop ENDS, the test variable…' }, detail: { tr: "Döngü BİTTİĞİNDE test DEĞİŞKENİ (Java'nın aksine) HÂLÂ scope İÇİNDE ve SON değeriyle ERİŞİLEBİLİR durumdadır — Java'da for-each değişkeni döngü DIŞINDA hiç YOKTUR, bu Python-Java arasındaki ÖNEMLİ bir scope farkıdır.", en: "After the loop ENDS, the test variable (unlike Java) is STILL in scope and ACCESSIBLE with its LAST value — in Java, a for-each variable simply doesn't EXIST outside the loop, which is an IMPORTANT scope difference between Python and Java." } },
  ],
}

const pyPolymorphismStep = {
  type: 'step-animation', id: 'py-polymorphism-step-01',
  title: { tr: 'Dog, Cat ve Duck Ortak Bir Arayüz OLMADAN Nasıl Aynı Şekilde Kullanılır?', en: 'How Do Dog, Cat, and Duck Get Used Identically WITHOUT a Shared Interface?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Dog, Cat ve Duck sınıflarının HİÇBİRİ…', en: 'NONE of the Dog, Cat, or Duck classes…' }, detail: { tr: "Dog, Cat ve Duck sınıflarının HİÇBİRİ ortak bir üst sınıftan (base class) veya interface'ten TÜREMEZ — Java'daki gibi bir Animal interface'i implement ETMEK zorunda DEĞİLLERDİR.", en: "NONE of the Dog, Cat, or Duck classes INHERIT from a shared base class or interface — unlike Java, they don't have to IMPLEMENT an Animal interface." } },
    { id: 2, icon: '2️⃣', label: { tr: 'Her sınıf sadece KENDİ speak() metodunu…', en: 'Each class just DEFINES its own speak()…' }, detail: { tr: "Her sınıf sadece KENDİ speak() metodunu TANIMLAR — Python bu üç sınıfı BİRBİRİNE hiç BAĞLAMAZ, sadece AYNI İSİMDE bir metotları OLDUĞUNU bilir.", en: "Each class just DEFINES its own speak() method — Python never LINKS these three classes TOGETHER, it just happens that they SHARE a method with the SAME NAME." } },
    { id: 3, icon: '3️⃣', label: { tr: 'animal.speak() çağrıldığında…', en: 'When animal.speak() is called…' }, detail: { tr: 'animal.speak() çağrıldığında Python, animal DEĞİŞKENİNİN o ANDA hangi NESNEYE işaret ettiğine BAKAR ve O NESNENİN speak() metodunu ÇALIŞTIRIR — çağrı zamanı KARARIDIR, derleme zamanı DEĞİL.', en: "When animal.speak() is called, Python LOOKS AT whichever object the animal variable CURRENTLY points to and RUNS that object's OWN speak() method — this is a call-time DECISION, not a compile-time one." } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu yüzden [Dog(), Cat(), Duck()] listesi…', en: 'This is why a [Dog(), Cat(), Duck()] list…' }, detail: { tr: "Bu yüzden [Dog(), Cat(), Duck()] listesi üzerinde for animal in animals: print(animal.speak()) yazıldığında, HER biri KENDİ DOĞRU sesini ÜRETİR — hiçbir if isinstance(...) kontrolü GEREKMEZ.", en: "This is why writing for animal in animals: print(animal.speak()) over a [Dog(), Cat(), Duck()] list makes EACH one PRODUCE its OWN correct sound — no if isinstance(...) check is NEEDED." } },
    { id: 5, icon: '5️⃣', label: { tr: 'Buna "duck typing" DENMESİNİN sebebi…', en: 'The reason this is called "duck typing"…' }, detail: { tr: 'Buna "duck typing" DENMESİNİN sebebi tam olarak BUDUR: "eğer bir şey ÖRDEK gibi ses çıkarıyorsa, ÖRDEK muamelesi GÖR" — nesnenin HANGİ sınıftan olduğu değil, hangi METODLARA SAHİP olduğu ÖNEMLİDİR.', en: 'This is EXACTLY why it\'s called "duck typing": "if it QUACKS like a duck, TREAT it like a duck" — what MATTERS is not which class an object IS, but which METHODS it HAS.' } },
  ],
}

const pyLegbScopeStep = {
  type: 'step-animation', id: 'py-legb-scope-step-01',
  title: { tr: "Python x Değişkenini Ararken Hangi 4 Katmanı SIRAYLA Tarar?", en: 'Which 4 Layers Does Python Search THROUGH to Find x?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'x = "global" satırı MODÜL seviyesinde…', en: 'x = "global" at the MODULE level…' }, detail: { tr: 'x = "global" satırı MODÜL seviyesinde (hiçbir fonksiyonun içinde OLMADAN) tanımlandığı için Global KATMANA yazılır — dosyadaki HER fonksiyon buraya OKUMA erişimi ile ULAŞABİLİR.', en: 'x = "global" is defined at the MODULE level (not inside any function), so it\'s written to the Global LAYER — EVERY function in the file can READ it.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'outer() İÇİNDEKİ x = "enclosing"…', en: 'x = "enclosing" inside outer()…' }, detail: { tr: 'outer() İÇİNDEKİ x = "enclosing" satırı, GLOBAL x\'i DEĞİL, outer() fonksiyonuna ÖZEL YENİ bir x oluşturur — bu, Enclosing (SARMALAYAN) KATMANDIR.', en: 'x = "enclosing" inside outer() does NOT touch the GLOBAL x — it creates a BRAND NEW x SCOPED to outer(), this is the Enclosing LAYER.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'inner() İÇİNDEKİ x = "local"…', en: 'x = "local" inside inner()…' }, detail: { tr: 'inner() İÇİNDEKİ x = "local" satırı da AYNI şekilde YENİ, en İÇ (Local) KATMANDA bir x OLUŞTURUR — outer()\'ın x\'ine hiç DOKUNMAZ.', en: 'x = "local" inside inner() likewise creates a BRAND NEW x in the innermost (Local) LAYER — it never TOUCHES outer()\'s x.' } },
    { id: 4, icon: '4️⃣', label: { tr: "Python bir x'i OKURKEN LEGB sırasını…", en: 'When READING x, Python follows LEGB…' }, detail: { tr: "Python bir x'i OKURKEN LEGB sırasını izler: ÖNCE Local (en içteki fonksiyon), sonra Enclosing (SARMALAYAN fonksiyon), sonra Global, EN SON Built-in — İLK bulduğu katmanda DURUR, daha DIŞARI bakmaz.", en: 'When READING x, Python follows the LEGB order: FIRST Local (innermost function), then Enclosing (WRAPPING function), then Global, LAST Built-in — it STOPS at the FIRST layer where it finds x, it never looks FURTHER OUT.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Bir fonksiyon İÇİNDE x += 1 YAZILIRSA…', en: 'Writing x += 1 INSIDE a function…' }, detail: { tr: "Bir fonksiyon İÇİNDE x += 1 YAZILIRSA (global veya nonlocal ANAHTAR KELİMESİ olmadan), Python bunu 'x'e YENİ bir LOCAL değişken OLUŞTUR' olarak yorumlar — bu YÜZDEN 'referenced before assignment' hatası SIKÇA görülür: okuma İÇİN dışarı BAKAR ama yazma İÇİN yeni bir LOCAL var SAYAR.", en: "Writing x += 1 INSIDE a function (without the global or nonlocal KEYWORD) makes Python interpret it as 'CREATE a new LOCAL x' — this is WHY the 'referenced before assignment' error is SO common: it looks OUTWARD to read but ASSUMES a new LOCAL for writing." } },
  ],
}

const pyArrayModuleStep = {
  type: 'step-animation', id: 'py-array-module-step-01',
  title: { tr: "array.array('i', ...) Normal Bir list()'ten Nasıl Farklı Davranır?", en: "How Does array.array('i', ...) Actually Behave Differently From a Normal list()?" },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: "array.array('i', [1,2,3,4,5]) çağrıldığında…", en: "Calling array.array('i', [1,2,3,4,5])…" }, detail: { tr: "array.array('i', [1,2,3,4,5]) çağrıldığında, 'i' TİP KODU bu dizinin SADECE işaretli (signed) TAM SAYI tutabileceğini BELİRLER — normal bir Python list()'in AKSİNE, bu dizi TİP-SINIRLIDIR.", en: "Calling array.array('i', [1,2,3,4,5]) — the 'i' TYPE CODE DETERMINES that this array can ONLY hold signed INTEGERS — unlike a normal Python list(), this array is TYPE-CONSTRAINED." } },
    { id: 2, icon: '2️⃣', label: { tr: "int_arr.append('hello') gibi bir DENEME…", en: "Trying int_arr.append('hello')…" }, detail: { tr: "int_arr.append('hello') gibi bir DENEME bir TypeError FIRLATIR — normal bir list [1,2,'hello',True] gibi FARKLI tipleri KARIŞIK tutabilirken, array.array bunu KESİNLİKLE İZİN VERMEZ.", en: "Trying int_arr.append('hello') RAISES a TypeError — while a normal list [1,2,'hello',True] can happily MIX different types, array.array STRICTLY FORBIDS this." } },
    { id: 3, icon: '3️⃣', label: { tr: "Bu tip-KISITLAMASI sayesinde array.array…", en: "Thanks to this type CONSTRAINT, array.array…" }, detail: { tr: "Bu tip-KISITLAMASI sayesinde array.array, bellekte C dizisine YAKIN, KOMPAKT bir FORMATTA saklanır — büyük SAYISAL veri kümeleri için normal list'ten çok daha AZ BELLEK kullanır.", en: "Thanks to this type CONSTRAINT, array.array is stored in memory in a COMPACT format CLOSE to a C array — it uses much LESS MEMORY than a normal list for large NUMERIC datasets." } },
    { id: 4, icon: '4️⃣', label: { tr: "'f' (float) ile OLUŞTURULAN bir dizi…", en: "An array created with 'f' (float)…" }, detail: { tr: "'f' (float) ile OLUŞTURULAN bir dizi, 'i' (int) ile OLUŞTURULAN bir diziden FARKLI bir bellek DÜZENİ kullanır — TİP KODU sadece bir ETİKET değil, dizinin GERÇEK bayt YAPISINI BELİRLER.", en: "An array created with 'f' (float) uses a DIFFERENT memory LAYOUT than one created with 'i' (int) — the TYPE CODE is not just a LABEL, it DETERMINES the array's ACTUAL byte STRUCTURE." } },
    { id: 5, icon: '5️⃣', label: { tr: "QA otomasyonunda array modülü NADİREN…", en: "In QA automation, the array module is RARELY…" }, detail: { tr: "QA otomasyonunda array modülü NADİREN doğrudan KULLANILIR — ama Java'daki int[] gibi TİPLİ dizilerle DÜŞÜNMEYE alışkın biri için, Python list() ile array.array ARASINDAKİ bu fark, 'her ikisi de dizi GİBİ görünüyor ama AYNI ŞEY DEĞİL' kavramını NET gösterir.", en: "In QA automation, the array module is RARELY used directly — but for someone used to THINKING in typed arrays like Java's int[], this difference between Python's list() and array.array CLEARLY illustrates that 'both LOOK like arrays but are NOT the same thing'." } },
  ],
}

const pyJsonDumpsStep = {
  type: 'step-animation', id: 'py-json-dumps-step-01',
  title: { tr: 'json.dumps() Bir Python Dict\'i Nasıl Metne Çevirir?', en: 'How Does json.dumps() Turn a Python Dict Into Text?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'test_result bir Python dict\'idir…', en: 'test_result is a Python dict…' }, detail: { tr: "test_result bir Python dict'idir — bellekte YAŞAYAN, henüz bir DOSYAYA veya AĞA gönderilmeye HAZIR olmayan canlı bir VERİ yapısıdır.", en: 'test_result is a Python dict — a live DATA structure that LIVES in memory, not yet READY to be sent to a FILE or over the NETWORK.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'json.dumps(test_result) çağrıldığında…', en: 'Calling json.dumps(test_result)…' }, detail: { tr: "json.dumps(test_result) çağrıldığında (dumps = 'dump STRING'), Python bu dict'i GEZER ve her anahtar/değeri JSON SÖZDİZİMİNE uygun bir METİN string'ine ÇEVİRİR.", en: "Calling json.dumps(test_result) (dumps = 'dump STRING') makes Python WALK the dict and CONVERT each key/value into a text string following JSON SYNTAX." } },
    { id: 3, icon: '3️⃣', label: { tr: "İç İçe bir liste (tags: [...]) …", en: 'A NESTED list (tags: [...])…' }, detail: { tr: "İç İçe bir liste (tags: ['regression','smoke']) JSON'da bir DİZİYE ([...]) DÖNÜŞÜR — dönüşüm İÇ İÇE yapılara kadar REKÜRSİF olarak DEVAM eder, sadece EN ÜST seviye anahtarları DEĞİL.", en: "A NESTED list (tags: ['regression','smoke']) TURNS INTO a JSON array ([...]) — the conversion RECURSES into nested structures, not just the TOP-level keys." } },
    { id: 4, icon: '4️⃣', label: { tr: 'Python\'a ÖZGÜ bazı tipler (örn. datetime)…', en: 'Some PYTHON-specific types (e.g. datetime)…' }, detail: { tr: "Python'a ÖZGÜ bazı tipler (örn. datetime nesnesi) json.dumps() tarafından DOĞRUDAN desteklenmez — 'Object of type datetime is not JSON serializable' hatası, tam olarak bu YÜZDEN çıkar; ÖNCE bir string'e (.isoformat()) ÇEVİRMEN gerekir.", en: "Some PYTHON-specific types (e.g. a datetime object) are NOT directly supported by json.dumps() — the 'Object of type datetime is not JSON serializable' error happens EXACTLY because of this; you must CONVERT it to a string (.isoformat()) FIRST." } },
    { id: 5, icon: '5️⃣', label: { tr: 'Ters yönde json.loads(json_string)…', en: 'In reverse, json.loads(json_string)…' }, detail: { tr: "Ters yönde json.loads(json_string) çağrıldığında, METİN tekrar bir Python dict/list'e PARSE edilir — dumps ve loads bu YÜZDEN her zaman ÇİFT olarak DÜŞÜNÜLÜR: biri Python'dan DIŞARI, diğeri DIŞARIDAN Python'a.", en: "In reverse, calling json.loads(json_string) PARSES the text back into a Python dict/list — dumps and loads are THEREFORE always thought of as a PAIR: one goes OUT of Python, the other comes back IN." } },
  ],
}

const pyUserInputStep = {
  type: 'step-animation', id: 'py-user-input-step-01',
  title: { tr: 'input() Neden Her Zaman Bir STRING Döndürür, Sayı Değil?', en: 'Why Does input() Always Return a STRING, Never a Number?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'input("Enter your name: ") çalıştığında…', en: 'Running input("Enter your name: ")…' }, detail: { tr: 'input("Enter your name: ") çalıştığında ÖNCE ekrana o METİN yazdırılır, SONRA program KULLANICI Enter\'a BASANA kadar TAMAMEN DURUR — bu BLOKLAYICI (senkron) bir bekleyiştir.', en: 'Running input("Enter your name: ") FIRST prints that text to the screen, THEN the program COMPLETELY PAUSES until the USER presses Enter — this is a BLOCKING (synchronous) wait.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Kullanıcı NE YAZARSA yazsın…', en: 'NO MATTER what the user types…' }, detail: { tr: 'Kullanıcı NE YAZARSA yazsın (bir isim, "25", hatta boş bırakıp Enter\'a bassa bile), input()\'un DÖNÜŞ DEĞERİ HER ZAMAN bir str\'DİR — Python bunu ASLA otomatik olarak sayıya ÇEVİRMEZ.', en: 'NO MATTER what the user types (a name, "25", or even nothing at all), input()\'s RETURN VALUE is ALWAYS a str — Python NEVER auto-converts it to a number.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'age_str = input(...) satırından SONRA…', en: 'After age_str = input(...)…' }, detail: { tr: 'age_str = input(...) satırından SONRA age_str "25" (TIRNAK İÇİNDE, bir METİN) DEĞERİNİ TUTAR — age_str + 5 yazmak burada bir TypeError FIRLATIR, çünkü string ile int TOPLANAMAZ.', en: 'After age_str = input(...), age_str HOLDS "25" (IN QUOTES, as TEXT) — writing age_str + 5 here RAISES a TypeError, because you cannot ADD a string to an int.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'age = int(age_str) çağrıldığında…', en: 'Calling age = int(age_str)…' }, detail: { tr: 'age = int(age_str) çağrıldığında Python "25" METNİNİ GERÇEK bir 25 TAM SAYISINA çevirmeye ÇALIŞIR — kullanıcı "yirmi beş" gibi SAYI OLMAYAN bir şey YAZARSA, int() bir ValueError FIRLATIR.', en: 'Calling age = int(age_str) makes Python TRY to convert the "25" text into a REAL 25 integer — if the user typed something NON-NUMERIC like "twenty-five", int() RAISES a ValueError.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Bu YÜZDEN gerçek bir programda…', en: 'This is WHY a real program…' }, detail: { tr: "Bu YÜZDEN gerçek bir programda int(age_str) HER ZAMAN bir try/except İÇİNE alınır — kullanıcı girdisi (Java'daki Scanner.nextInt() gibi) ASLA güvenilir kabul EDİLMEMELİDİR, HER ZAMAN doğrulanmalı veya yakalanmalıdır.", en: "This is WHY a real program ALWAYS wraps int(age_str) in a try/except — user input (like Java's Scanner.nextInt()) should NEVER be TRUSTED blindly, it must ALWAYS be validated or caught." } },
  ],
}

const pyListComprehensionStep = {
  type: 'step-animation', id: 'py-list-comprehension-step-01',
  title: { tr: '[x for x in y if z] Aslında Hangi Sırayla Çalışır?', en: 'In What Order Does [x for x in y if z] Actually Execute?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Python İÇTEN DIŞA değil…', en: 'Python does NOT read inside-out…' }, detail: { tr: 'Python İÇTEN DIŞA değil, yazıldığı SIRAYLA okur: ÖNCE "for item in iterable" kısmı çalışır — listedeki her elemanı TEK TEK dolaşır.', en: 'Python does NOT read inside-out — it reads in WRITTEN order: the "for item in iterable" part runs FIRST, walking through every element ONE BY ONE.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Her elemanda "if condition" kısmı…', en: 'For each element, the "if condition"…' }, detail: { tr: 'Her elemanda "if condition" kısmı KONTROL edilir — koşul False dönerse o eleman TAMAMEN atlanır, expression kısmına HİÇ ulaşmaz.', en: 'For each element, the "if condition" part is CHECKED — if it returns False, that element is SKIPPED entirely, it NEVER reaches the expression part.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Koşul True olan her eleman için…', en: 'For each element where the condition is True…' }, detail: { tr: 'Koşul True olan her eleman için "expression" kısmı (örn. n*2) HESAPLANIR — bu hesaplanan DEĞER, yeni oluşan listeye EKLENİR, orijinal liste DEĞİŞMEZ.', en: 'For each element where the condition is True, the "expression" part (e.g. n*2) is COMPUTED — that computed VALUE gets ADDED to the new list being built, the original list stays UNCHANGED.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu TEK satır…', en: 'This ONE line…' }, detail: { tr: "Bu TEK satır, Java'daki for-döngüsü + if + yeni ArrayList().add(...) kombinasyonunun tamamını YERİNE geçirir — ama sonuç AYNI: filtrelenmiş ve dönüştürülmüş yeni bir liste.", en: "This ONE line REPLACES the entire combination of a Java for-loop + if + new ArrayList().add(...) — but the RESULT is the SAME: a new, filtered and transformed list." } },
    { id: 5, icon: '5️⃣', label: { tr: 'List comprehension\'ın performans AVANTAJI…', en: "List comprehension's performance ADVANTAGE…" }, detail: { tr: "List comprehension'ın performans AVANTAJI da buradan gelir: Python bunu İÇERİDE optimize edilmiş bir bytecode döngüsü olarak ÇALIŞTIRIR — elle yazılan for+append döngüsünden genellikle DAHA HIZLIDIR.", en: "List comprehension's performance ADVANTAGE comes from exactly this: Python RUNS it as an internally optimized bytecode loop — it's usually FASTER than a hand-written for+append loop." } },
  ],
}

const pyIteratorProtocolStep = {
  type: 'step-animation', id: 'py-iterator-protocol-step-01',
  title: { tr: '__iter__() ve __next__() Bir for Döngüsünü Nasıl Besler?', en: 'How Do __iter__() and __next__() Actually Feed a for Loop?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'for x in some_object yazıldığında…', en: 'Writing for x in some_object…' }, detail: { tr: 'for x in some_object yazıldığında Python İLK önce some_object.__iter__() metodunu ÇAĞIRIR — bu, "sana bir iterator nesnesi vereyim" DEMEKTİR.', en: 'Writing for x in some_object makes Python FIRST call some_object.__iter__() — this MEANS "let me give you an iterator object".' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Döngünün HER turunda…', en: 'On EVERY turn of the loop…' }, detail: { tr: 'Döngünün HER turunda Python, o iterator nesnesinin __next__() metodunu ÇAĞIRIR — metot bir DEĞER döndürür ve döngü gövdesi o değerle ÇALIŞIR.', en: "On EVERY turn of the loop, Python CALLS that iterator object's __next__() method — the method RETURNS a value and the loop body RUNS with it." } },
    { id: 3, icon: '3️⃣', label: { tr: '__next__() içindeki current değişkeni…', en: 'The current variable inside __next__()…' }, detail: { tr: '__next__() içindeki current değişkeni HER çağrıda GÜNCELLENİR (self.current += 1) — bu, iterator\'ın "nerede kaldığını" HATIRLAMASINI sağlayan İÇ DURUMDUR.', en: 'The current variable inside __next__() gets UPDATED on every call (self.current += 1) — this is the INTERNAL STATE that lets the iterator REMEMBER "where it left off".' } },
    { id: 4, icon: '4️⃣', label: { tr: 'current, max_count\'a ULAŞTIĞINDA…', en: 'When current REACHES max_count…' }, detail: { tr: "current, max_count'a ULAŞTIĞINDA __next__() bir StopIteration EXCEPTION'ı FIRLATIR — bu, Java'daki hasNext() == false gibi bir SİNYAL DEĞİL, gerçek bir İSTİSNADIR ve for döngüsü bunu OTOMATİK yakalayıp DURUR.", en: "When current REACHES max_count, __next__() RAISES a StopIteration EXCEPTION — this is NOT a boolean SIGNAL like Java's hasNext() == false, it's a REAL exception, and the for loop AUTOMATICALLY catches it and STOPS." } },
    { id: 5, icon: '5️⃣', label: { tr: 'Bu iki metotluk PROTOKOL sayesinde…', en: 'Thanks to this two-method PROTOCOL…' }, detail: { tr: "Bu iki metotluk PROTOKOL sayesinde HERHANGİ bir kendi sınıfın for x in my_object ile döngüye SOKULABİLİR — Java'daki Iterable/Iterator arayüzlerinin AYNI mantığı, sadece isimlendirme farklı.", en: "Thanks to this two-method PROTOCOL, ANY custom class can be LOOPED with for x in my_object — the SAME logic as Java's Iterable/Iterator interfaces, just with different naming." } },
  ],
}

const pyContextManagerStep = {
  type: 'step-animation', id: 'py-context-manager-step-01',
  title: { tr: "with Statement'ı Aslında try/finally'den Farklı Yapan Ne?", en: 'What Actually Makes the with Statement Different From try/finally?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'with open("test.txt") as f: ÇALIŞTIĞINDA…', en: 'When with open("test.txt") as f: RUNS…' }, detail: { tr: 'with open("test.txt") as f: satırı ÇALIŞTIĞINDA, Python dosya nesnesinin __enter__() metodunu ÇAĞIRIR — bu metodun DÖNÜŞ değeri f DEĞİŞKENİNE atanır.', en: 'When with open("test.txt") as f: RUNS, Python CALLS the file object\'s __enter__() method — that method\'s RETURN value gets ASSIGNED to the f variable.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'with bloğu İÇİNDEKİ kod…', en: 'The code INSIDE the with block…' }, detail: { tr: 'with bloğu İÇİNDEKİ kod NORMAL şekilde çalışır — data = f.read() gibi satırlar dosyayı KULLANIR.', en: 'The code INSIDE the with block runs NORMALLY — lines like data = f.read() USE the file.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Blok BİTTİĞİNDE (normal ya da hatalı)…', en: 'When the block ENDS (normally or with an error)…' }, detail: { tr: 'Blok BİTTİĞİNDE (normal şekilde VEYA bir exception FIRLATILDIĞINDA bile), Python OTOMATİK olarak __exit__() metodunu ÇAĞIRIR — bu, f.close()\'u SEN çağırmasan bile GARANTİ EDİLİR.', en: 'When the block ENDS (normally OR even when an exception is RAISED), Python AUTOMATICALLY calls __exit__() — this is GUARANTEED even if YOU never call f.close() yourself.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Manuel try/finally versiyonunda…', en: 'In a manual try/finally version…' }, detail: { tr: "Manuel try/finally versiyonunda f.close()'u finally BLOĞUNA YAZMAYI UNUTURSAN dosya AÇIK kalabilir — with, bu unutma RİSKİNİ tamamen ORTADAN kaldırır.", en: 'In a manual try/finally version, FORGETTING to put f.close() in the finally BLOCK can leave the file OPEN — with ELIMINATES this forgetting RISK entirely.' } },
    { id: 5, icon: '5️⃣', label: { tr: '@contextmanager dekoratörü…', en: 'The @contextmanager decorator…' }, detail: { tr: "@contextmanager dekoratörü, KENDİ context manager'ını bir SINIF yazmadan, tek bir generator FONKSİYONUYLA (yield'den ÖNCESİ __enter__, SONRASI __exit__) TANIMLAMANI sağlar — kısa ömürlü kaynak yönetimi için YAYGIN kullanılır.", en: 'The @contextmanager decorator lets you DEFINE your OWN context manager with a single generator FUNCTION instead of a CLASS (before yield = __enter__, after yield = __exit__) — COMMONLY used for short-lived resource management.' } },
  ],
}

const pyTypeHintsStep = {
  type: 'step-animation', id: 'py-type-hints-step-01',
  title: { tr: 'name: str = "Alice" Python\'u Java Gibi Statik Tipli Yapar mı?', en: 'Does name: str = "Alice" Make Python Statically Typed Like Java?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'name: str = "Alice" yazdığında…', en: 'Writing name: str = "Alice"…' }, detail: { tr: 'name: str = "Alice" yazdığında Python bu ipucunu ÇALIŞMA ZAMANINDA HİÇ KONTROL ETMEZ — name = 42 yazsan bile RUNTIME\'da hiçbir HATA fırlamaz, Python HÂLÂ dinamik tipli KALIR.', en: 'Writing name: str = "Alice" — Python NEVER CHECKS this hint AT RUNTIME — even writing name = 42 afterward throws NO error at RUNTIME, Python REMAINS dynamically typed.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Bu tip ipuçları SADECE editörler için…', en: 'These type hints are ONLY for editors…' }, detail: { tr: "Bu tip ipuçları SADECE editörler (VS Code, PyCharm) ve statik analiz araçları (mypy) için bir DÖKÜMANTASYON+UYARI katmanıdır — Java'nın DERLEYİCİ seviyesinde ZORLADIĞI tip güvenliğiyle AYNI ŞEY DEĞİLDİR.", en: "These type hints are ONLY a DOCUMENTATION+WARNING layer for editors (VS Code, PyCharm) and static analysis tools (mypy) — this is NOT the same as the type safety Java's COMPILER ENFORCES." } },
    { id: 3, icon: '3️⃣', label: { tr: 'Optional[str] ifadesi…', en: 'The Optional[str] expression…' }, detail: { tr: 'Optional[str] ifadesi "bu ya bir str YA DA None OLABİLİR" der — bu, bir fonksiyonun bazen None DÖNDÜREBİLECEĞİNİ açıkça İŞARETLEMENİN standart yoludur.', en: 'The Optional[str] expression says "this is EITHER a str OR it CAN BE None" — this is the standard way to explicitly FLAG that a function might sometimes RETURN None.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'List[Dict[str, int]] gibi İÇ İÇE tipler…', en: 'Nested types like List[Dict[str, int]]…' }, detail: { tr: 'List[Dict[str, int]] gibi İÇ İÇE tipler, KARMAŞIK veri yapılarının ŞEKLİNİ okuyan biri için AÇIKÇA belgeler — bu bir sözlük LİSTESİ, her sözlük string anahtar/int değer İÇERİR.', en: 'Nested types like List[Dict[str, int]] EXPLICITLY document the SHAPE of a complex data structure for whoever reads it — this is a LIST of dicts, each dict CONTAINING string keys/int values.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'mypy gibi bir araç CI\'a EKLENİRSE…', en: 'If a tool like mypy is ADDED to CI…' }, detail: { tr: "mypy gibi bir araç CI pipeline'ına EKLENİRSE, bu ipuçlarıyla ÇELİŞEN kod test ÇALIŞMADAN ÖNCE, statik analiz AŞAMASINDA YAKALANIR — Java'nın derleme-zamanı hatasına en YAKIN Python eşdeğeri budur.", en: 'If a tool like mypy is ADDED to the CI pipeline, code that CONTRADICTS these hints gets CAUGHT at the static-analysis STAGE, BEFORE tests even run — this is the CLOSEST Python equivalent to a Java compile-time error.' } },
  ],
}

const pyArgparseStep = {
  type: 'step-animation', id: 'py-argparse-step-01',
  title: { tr: 'argparse.ArgumentParser() Terminal Komutunu Nasıl Python Değişkenine Çevirir?', en: 'How Does argparse.ArgumentParser() Turn a Terminal Command Into Python Variables?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'parser = argparse.ArgumentParser(...) SADECE…', en: 'parser = argparse.ArgumentParser(...) ONLY…' }, detail: { tr: 'parser = argparse.ArgumentParser(...) SADECE bir parser NESNESİ oluşturur — henüz HİÇBİR argüman TANIMLANMAMIŞTIR, komut satırı HENÜZ okunmamıştır.', en: 'parser = argparse.ArgumentParser(...) ONLY creates a parser OBJECT — NO argument has been DEFINED yet, the command line has NOT been read yet.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'parser.add_argument(...) her ÇAĞRILDIĞINDA…', en: 'Every time parser.add_argument(...) is CALLED…' }, detail: { tr: 'parser.add_argument(...) her ÇAĞRILDIĞINDA, parser\'a "böyle bir argüman BEKLE" der — zorunlu (positional) veya opsiyonel (--flag ile) OLABİLİR, bir tip (type=int gibi) BELİRTİLEBİLİR.', en: 'Every time parser.add_argument(...) is CALLED, it tells the parser "EXPECT an argument like this" — it can be required (positional) or optional (with --flag), and can SPECIFY a type (like type=int).' } },
    { id: 3, icon: '3️⃣', label: { tr: 'parser.parse_args() ÇAĞRILDIĞINDA…', en: 'When parser.parse_args() is CALLED…' }, detail: { tr: "parser.parse_args() ÇAĞRILDIĞINDA, Python GERÇEKTEN sys.argv'yi (terminalden gelen ham metin listesini) OKUR ve her argümanı TANIMLANAN kurallara göre EŞLEŞTİRİR.", en: 'When parser.parse_args() is CALLED, Python ACTUALLY READS sys.argv (the raw text list from the terminal) and MATCHES each argument against the DEFINED rules.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Eşleşme BAŞARISIZ olursa…', en: 'If the matching FAILS…' }, detail: { tr: 'Eşleşme BAŞARISIZ olursa (zorunlu bir argüman EKSİKSE veya yanlış TİPTEYSE), argparse OTOMATİK olarak bir HATA mesajı ve kullanım (usage) METNİ yazdırıp PROGRAMI sonlandırır — sen bunu ELLE kontrol etmek ZORUNDA kalmazsın.', en: 'If the matching FAILS (a required argument is MISSING or has the WRONG type), argparse AUTOMATICALLY prints an ERROR message and a usage TEXT, then TERMINATES the program — you don\'t have to check this MANUALLY.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Başarılı EŞLEŞMEDE dönen nesnenin ALANLARINA…', en: 'On a successful match, the ATTRIBUTES…' }, detail: { tr: 'Başarılı EŞLEŞMEDE dönen nesnenin ALANLARINA (örn. args.browser) doğrudan ERİŞİLİR — terminaldeki ham metin string\'i ARTIK tip-dönüştürülmüş, doğrulanmış bir Python DEĞİŞKENİ haline GELMİŞTİR.', en: 'On a successful match, the ATTRIBUTES of the returned object (e.g. args.browser) are ACCESSED directly — the raw terminal text string has NOW BECOME a type-converted, validated Python VARIABLE.' } },
  ],
}

const pyApiAssertStep = {
  type: 'step-animation', id: 'py-api-assert-step-01',
  title: { tr: 'assert response.status_code == 200 Başarısız Olursa Ne Görürsün?', en: 'What Do You Actually See When assert response.status_code == 200 Fails?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'requests.get(url, timeout=10) çağrısı…', en: 'requests.get(url, timeout=10)…' }, detail: { tr: 'requests.get(url, timeout=10) çağrısı GERÇEK bir HTTP isteği GÖNDERİR ve timeout=10 ile en fazla 10 SANİYE yanıt BEKLER — süre AŞILIRSA bir exception FIRLAR, sonsuza kadar TAKILI kalmaz.', en: 'requests.get(url, timeout=10) SENDS a real HTTP request and, with timeout=10, WAITS at most 10 SECONDS for a response — if it TIMES OUT, an exception is RAISED, it never hangs FOREVER.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'response.status_code, sunucudan dönen…', en: 'response.status_code carries…' }, detail: { tr: 'response.status_code, sunucudan dönen HTTP durum kodunu (200, 404, 500...) TAŞIR — assert ile bu değerin TAM OLARAK 200 olup OLMADIĞI kontrol edilir.', en: 'response.status_code CARRIES the HTTP status code (200, 404, 500...) returned by the server — assert CHECKS whether this value is EXACTLY 200.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'assert ifadesindeki f-string…', en: "The f-string in the assert…" }, detail: { tr: "assert ifadesindeki f-string (f\"Expected 200...\") SADECE assertion BAŞARISIZ olduğunda DEĞERLENDİRİLİR ve hata mesajına EKLENİR — bu, 'Expected 200 got 404' gibi OKUNABILIR bir pytest hata çıktısı ÜRETİR.", en: "The f-string in the assert (f\"Expected 200...\") is ONLY EVALUATED when the assertion FAILS and gets ADDED to the error message — this PRODUCES a READABLE pytest failure like 'Expected 200 got 404'." } },
    { id: 4, icon: '4️⃣', label: { tr: 'response.json() çağrıldığında…', en: 'Calling response.json()…' }, detail: { tr: "response.json() çağrıldığında, HAM metin YANIT gövdesi bir Python dict/list'e PARSE edilir — yanıt geçerli JSON DEĞİLSE burada bir exception FIRLAR.", en: 'Calling response.json() PARSES the raw text response body into a Python dict/list — if the response is NOT valid JSON, an exception is RAISED here.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Bu iki katmanlı DOĞRULAMA…', en: 'This two-layer VERIFICATION…' }, detail: { tr: "Bu iki katmanlı DOĞRULAMA (önce status_code, sonra body içeriği) bir API TESTİNİN standart İSKELETİDİR — status kontrolü BAŞARISIZ olursa body kontrolüne HİÇ GEÇİLMEZ, hata mesajı da HANGİ katmanda patladığını NET gösterir.", en: 'This two-layer VERIFICATION (status_code first, then body content) is the STANDARD SKELETON of an API test — if the status check FAILS, the body check is NEVER reached, and the error message CLEARLY shows WHICH layer broke.' } },
  ],
}

const pyCsvParametrizeStep = {
  type: 'step-animation', id: 'py-csv-parametrize-step-01',
  title: { tr: 'with open(filepath) as f: Satırı CSV\'yi Parametrize İçin Nasıl Hazırlar?', en: 'How Does with open(filepath) as f: Prepare a CSV for Parametrize?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'with open(filepath) as f: ile…', en: 'with open(filepath) as f: opens…' }, detail: { tr: 'with open(filepath) as f: ile dosya AÇILIR, csv modülü bu dosyayı SATIR SATIR okuyabilecek bir OKUYUCUYA çevirir.', en: 'with open(filepath) as f: OPENS the file, and the csv module turns it into a READER that can read it LINE BY LINE.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Fonksiyon dönüş TİPİ list olarak…', en: 'The function\'s return TYPE is marked…' }, detail: { tr: 'Fonksiyon dönüş TİPİ list olarak İŞARETLENMİŞTİR (-> list) — bu, pytest.mark.parametrize\'ın BEKLEDİĞİ formattır: her elemanı bir TEST ÇALIŞTIRMASINA karşılık gelen bir liste.', en: 'The function\'s return TYPE is marked as list (-> list) — this is the format pytest.mark.parametrize EXPECTS: a list where each element CORRESPONDS to one TEST run.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Her CSV SATIRI bir TUPLE\'a…', en: 'Each CSV ROW converts into a TUPLE…' }, detail: { tr: 'Her CSV SATIRI (r["username"], r["password"], r["expected_result"]) gibi bir TUPLE\'A dönüştürülür — sütun İSİMLERİ CSV\'nin İLK satırından (header) OTOMATİK okunur.', en: 'Each CSV ROW converts into a TUPLE like (r["username"], r["password"], r["expected_result"]) — the column NAMES are AUTOMATICALLY read from the CSV\'s FIRST row (header).' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu fonksiyonun dönüş değeri parametrize\'a…', en: 'When this function\'s return value is passed…' }, detail: { tr: 'Bu fonksiyonun dönüş değeri @pytest.mark.parametrize("username,password,expected", load_credentials(...)) gibi bir SÜSLEMEYE VERİLDİĞİNDE, pytest CSV\'deki HER satır için AYRI bir test ÇALIŞTIRMASI OLUŞTURUR.', en: 'When this function\'s return value is passed to something like @pytest.mark.parametrize("username,password,expected", load_credentials(...)), pytest CREATES a SEPARATE test run for EVERY row in the CSV.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'Yeni bir test SENARYOSU eklemek için…', en: 'Adding a new test SCENARIO…' }, detail: { tr: 'Yeni bir test SENARYOSU eklemek için KOD DEĞİŞTİRMEK gerekmez — sadece CSV dosyasına yeni bir SATIR eklemek YETERLİDİR, test SUITE\'İ otomatik BÜYÜR.', en: 'Adding a new test SCENARIO requires NO code changes — just adding a new ROW to the CSV file is ENOUGH, the test SUITE grows AUTOMATICALLY.' } },
  ],
}

const pyRetryDecoratorStep = {
  type: 'step-animation', id: 'py-retry-decorator-step-01',
  title: { tr: '@retry(max_retries=3) Bir Testi Kaç Kez Gerçekten Çalıştırır?', en: 'How Many Times Does @retry(max_retries=3) Actually Run a Test?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'retry(max_retries=3, ...) ÇAĞRILDIĞINDA…', en: 'Calling retry(max_retries=3, ...)…' }, detail: { tr: 'retry(max_retries=3, ...) ÇAĞRILDIĞINDA parametreleri ALIR ve GERÇEK dekoratör olan decorator fonksiyonunu DÖNDÜRÜR — bu, "parametreli dekoratör" DESENİDİR.', en: 'Calling retry(max_retries=3, ...) TAKES the parameters and RETURNS the decorator function that is the REAL decorator — this is the "parametrized decorator" PATTERN.' } },
    { id: 2, icon: '2️⃣', label: { tr: '@functools.wraps(func) EKLENMEZSE…', en: 'Without @functools.wraps(func)…' }, detail: { tr: '@functools.wraps(func) EKLENMEZSE, sarmalanmış fonksiyonun __name__ ve docstring\'i KAYBOLUR — pytest test raporlarında test ADI yerine "wrapper" gibi ANLAMSIZ bir isim GÖRÜNÜRDÜ.', en: 'Without @functools.wraps(func), the wrapped function\'s __name__ and docstring get LOST — pytest reports would SHOW a MEANINGLESS name like "wrapper" instead of the real test NAME.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'wrapper İÇİNDEKİ döngü…', en: 'The loop INSIDE wrapper…' }, detail: { tr: 'wrapper İÇİNDEKİ döngü, func(*args, **kwargs)\'ı ÇAĞIRIR — bir exceptions listesindeki bir HATA fırlarsa, BEKLEME (delay) SÜRESİ kadar durur ve TEKRAR dener, max_retries\'e KADAR.', en: 'The loop INSIDE wrapper CALLS func(*args, **kwargs) — if it RAISES an error from the exceptions list, it WAITS for the delay DURATION and TRIES AGAIN, UP TO max_retries.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Fonksiyon HERHANGİ bir denemede BAŞARILI olursa…', en: 'If the function SUCCEEDS on ANY attempt…' }, detail: { tr: 'Fonksiyon HERHANGİ bir denemede BAŞARILI olursa, kalan yeniden deneme HAKLARI kullanılmadan SONUÇ hemen DÖNDÜRÜLÜR — gereksiz yere en SONA kadar BEKLENMEZ.', en: 'If the function SUCCEEDS on ANY attempt, the RESULT is RETURNED immediately WITHOUT using the remaining retry attempts — it does NOT needlessly wait until the LAST one.' } },
    { id: 5, icon: '5️⃣', label: { tr: 'TÜM denemeler TÜKENDİĞİNDE…', en: 'Once ALL attempts are EXHAUSTED…' }, detail: { tr: 'TÜM denemeler TÜKENDİĞİNDE, SON hata YENİDEN fırlatılır — bu, testin sessizce "PASS" GÖRÜNMESİNİ değil, GERÇEKTEN kalıcı bir sorun olduğunda hâlâ FAIL vermesini GARANTİ eder; retry sadece GEÇİCİ hataları GİDERİR.', en: 'Once ALL attempts are EXHAUSTED, the LAST error is RE-RAISED — this GUARANTEES the test still FAILS when there is a GENUINELY persistent problem, instead of silently APPEARING to "PASS"; retry only SMOOTHS OVER temporary failures.' } },
  ],
}

const pyDbFixtureScopeStep = {
  type: 'step-animation', id: 'py-db-fixture-scope-step-01',
  title: { tr: 'scope="session" Bir Fixture\'ı Kaç Kez Çalıştırır?', en: 'How Many Times Does scope="session" Actually Run a Fixture?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: '@pytest.fixture(scope="session") İŞARETİ…', en: 'The @pytest.fixture(scope="session") mark…' }, detail: { tr: '@pytest.fixture(scope="session") İŞARETİ, bu fixture\'ın TÜM test session\'ında SADECE BİR KEZ çalışacağını BELİRTİR — her test kendi VERSİYONUNU almaz, HEPSİ AYNI conn nesnesini PAYLAŞIR.', en: 'The @pytest.fixture(scope="session") mark STATES that this fixture runs ONLY ONCE for the ENTIRE test session — no test gets its OWN version, ALL of them SHARE the SAME conn object.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'sqlite3.connect(":memory:") gerçek bir dosya…', en: 'sqlite3.connect(":memory:") opens…' }, detail: { tr: 'sqlite3.connect(":memory:") gerçek bir dosya YERİNE RAM\'de geçici bir veritabanı AÇAR — test SÜİTİ bittiğinde bu veri OTOMATİK olarak YOK OLUR, diskte hiçbir İZ kalmaz.', en: 'sqlite3.connect(":memory:") OPENS a temporary database in RAM INSTEAD of a real file — this data AUTOMATICALLY DISAPPEARS once the test SUITE ends, leaving NO trace on disk.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'CREATE TABLE ifadesi SADECE…', en: 'The CREATE TABLE statement runs…' }, detail: { tr: 'CREATE TABLE ifadesi SADECE bu fixture İLK çağrıldığında (session BAŞINDA) BİR KEZ çalışır — sonraki her test AYNI, zaten OLUŞTURULMUŞ tabloyu KULLANIR.', en: 'The CREATE TABLE statement runs ONLY ONCE, the FIRST time this fixture is called (at the session START) — every SUBSEQUENT test USES the SAME, already-CREATED table.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'scope="function" (varsayılan) OLSAYDI…', en: 'If scope="function" (the default) were used…' }, detail: { tr: 'scope="function" (varsayılan) OLSAYDI, her TEST kendi TAZE veritabanını ALIRDI — daha YAVAŞ ama testler arası VERİ SIZINTISI riski SIFIRDIR; scope="session" HIZLIDIR ama testler AYNI veriyi PAYLAŞTIĞI için birbirini ETKİLEYEBİLİR.', en: 'If scope="function" (the default) were used, EVERY test would get its OWN fresh database — SLOWER, but with ZERO risk of data LEAKING between tests; scope="session" is FASTER but tests can AFFECT each other since they SHARE the same data.' } },
    { id: 5, icon: '5️⃣', label: { tr: "Fixture'ın SONUNDA…", en: 'At the END of the fixture…' }, detail: { tr: "Fixture'ın SONUNDA (yield'den SONRA) conn.close() gibi bir TEARDOWN adımı OLMALIDIR — session bitince BAĞLANTIYI kapatmamak KAYNAK SIZINTISINA yol AÇAR.", en: 'At the END of the fixture (AFTER yield), a TEARDOWN step like conn.close() should EXIST — failing to CLOSE the connection when the session ends LEADS TO a resource LEAK.' } },
  ],
}

// 🎯 CHALLENGE-FIRST GÖREVİ (challenge-first-experience-plan.md §3.3 P1-S1)
// "Kullanıcı API'sini pytest ile test et" — fixture + assert + parametrize
// mantığını içeren gerçek bir QA senaryosu. Selenium/Playwright/Cypress
// referans görevlerinin pytest karşılığı. GÜVENLİK NOTU: bu sabit SADECE
// aşağıdaki finalEnSections/finalTrSections dizi ifadelerine eklenir (index
// 16, Real World/pytest); sections[N]/trSections[N] kaynağına veya applyTr
// mantığına DOKUNULMAZ (bkz. yukarıdaki Dalga A8 notu). MEVCUT prediction/
// code-playground bloklarını gömer, yeni sandbox yazılmaz.
const pyApiTestMission = {
  type: 'mission',
  id: 'python-api-test-mission',
  xpReward: 45,
  relatedTopicId: 'real-world-pytest',
  persona: { tr: 'QA Engineer · Sprint 4', en: 'QA Engineer · Sprint 4' },
  scenario: {
    tr: 'Bugün bir kullanıcı API\'sini (GET /users/1) pytest ile test edeceksin. Ders okumayacaksın — bir QA gibi adım adım gerçek bir pytest testi kuracaksın. Takıldığın adımda "Mini-lesson aç" ile ipucu alabilirsin.',
    en: 'Today you will test a user API (GET /users/1) with pytest. You will not read a lesson — you will build a real pytest test step by step, like a QA. If you get stuck, open the mini-lesson for a hint.',
  },
  steps: [
    {
      id: 'py-mission-step-fixture',
      brief: { tr: '1) Aynı base URL\'i her testte tekrar yazmak yerine ne kullanmalısın?', en: '1) What should you use instead of repeating the same base URL in every test?' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Her testin başına aynı base_url = "https://api.example.com" satırını kopyalamak, aynı malzemeyi her yemek için ayrı ayrı almak gibidir. Bir @pytest.fixture, malzemeleri BİR KEZ tezgaha diz, sonra tüm testler onu parametre olarak kullansın der — Java\'daki @BeforeEach ile aynı amacı taşır ama fixture bir DEĞER de döndürebilir.',
        en: 'Copying the same base_url = "https://api.example.com" line at the top of every test is like buying the same ingredient separately for every meal. A @pytest.fixture says: lay out the ingredients ONCE, then let every test receive it as a parameter — it serves the same purpose as Java\'s @BeforeEach, but a fixture can also RETURN a value.',
      },
      block: {
        type: 'prediction',
        id: 'py-mission-fixture-choice',
        xpReward: 10,
        relatedTopicId: 'real-world-pytest',
        prompt: { tr: '5 farklı test dosyasında aynı base URL\'e ihtiyacın var. Doğru yaklaşım hangisi?', en: 'You need the same base URL in 5 different test files. Which approach is correct?' },
        code: {
          tr: '# 5 farklı test fonksiyonu, hepsi ayni base URL\'e ihtiyac duyuyor\n# hangi yaklasim?',
          en: '# 5 different test functions, all need the same base URL\n# which approach?',
        },
        codeLanguage: 'python',
        options: [
          { id: 'a', label: { tr: 'Her test fonksiyonunun içine base_url = "..." satırını kopyala', en: 'Copy base_url = "..." into every test function' }, why: { tr: 'URL değişirse 5 yeri tek tek güncellemen gerekir — unutma riski yüksek.', en: 'If the URL changes you must update all 5 places by hand — high risk of missing one.' } },
          { id: 'b', label: { tr: '@pytest.fixture ile bir kez tanımla, testlere parametre olarak geç', en: 'Define it once with @pytest.fixture, pass it as a parameter to tests' }, correct: true },
          { id: 'c', label: { tr: 'Global bir Python değişkeni yap', en: 'Make it a global Python variable' }, why: { tr: 'Çalışır ama pytest\'in setup/teardown ve scope (function/session) yönetiminden faydalanamazsın.', en: 'It works, but you lose pytest\'s setup/teardown and scope (function/session) management.' } },
        ],
        reveal: {
          tr: '@pytest.fixture doğru: tek bir yerde tanımlanır, testler onu fonksiyon parametresi olarak alır, pytest bağımlılık enjeksiyonunu kendisi yönetir. URL değişirse TEK satırı güncellersin, 5 testin hepsi otomatik güncel olur.',
          en: '@pytest.fixture is correct: it is defined in one place, tests receive it as a function parameter, and pytest manages the dependency injection itself. If the URL changes you update ONE line, and all 5 tests are automatically up to date.',
        },
      },
    },
    {
      id: 'py-mission-step-write-fixture',
      brief: { tr: '2) base_url\'i döndüren fixture\'ı yaz.', en: '2) Write the fixture that returns base_url.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '@pytest.fixture dekoratörü bir fonksiyonu fixture\'a çevirir; fonksiyon bir değer return eder (veya yield ile teardown da yapabilir). Testler bu fixture\'ı fonksiyon parametresi olarak ADIYLA alır — pytest ismi eşleştirip otomatik çağırır.',
        en: 'The @pytest.fixture decorator turns a function into a fixture; the function returns a value (or can also do teardown with yield). Tests receive this fixture by NAME as a function parameter — pytest matches the name and calls it automatically.',
      },
      block: {
        type: 'code-playground',
        id: 'py-mission-fixture-code',
        relatedTopicId: 'python-api-test-mission',
        language: 'python',
        label: { tr: 'base_url fixture\'ını yaz', en: 'Write the base_url fixture' },
        task: { tr: 'TODO satırını, "https://api.example.com" döndüren bir fixture fonksiyonuyla tamamla.', en: 'Complete the TODO line with a fixture function that returns "https://api.example.com".' },
        explanation: { tr: 'Gerçek runtime değil; amaç @pytest.fixture + return zincirini kendin yazmayı pekiştirmek.', en: 'Not a real runtime; the goal is to reinforce writing the @pytest.fixture + return chain yourself.' },
        code: {
          tr: `import pytest\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"`,
          en: `import pytest\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"`,
        },
        starterCode: {
          tr: `import pytest\n\n# TODO: base_url adinda bir fixture yaz, "https://api.example.com" dondursun\n`,
          en: `import pytest\n\n# TODO: write a fixture named base_url that returns "https://api.example.com"\n`,
        },
        solutionCode: {
          tr: `import pytest\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"`,
          en: `import pytest\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"`,
        },
        expected: { tr: 'base_url adında, çağrıldığında URL string\'ini döndüren bir fixture tanımlanır.', en: 'A fixture named base_url is defined that returns the URL string when called.' },
        hints: [
          { tr: '@pytest.fixture dekoratörü fonksiyonun HEMEN üstüne yazılır.', en: 'The @pytest.fixture decorator is written DIRECTLY above the function.' },
          { tr: 'Fonksiyon adı (base_url) testlerin onu nasıl çağıracağını belirler — pytest ismiyle eşleştirir.', en: 'The function name (base_url) determines how tests will call it — pytest matches by name.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'py-mission-step-assert',
      brief: { tr: '3) API\'nin 200 durum kodu döndürdüğünü doğrulayan assert satırını yaz.', en: '3) Write the assert line that verifies the API returns a 200 status code.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'İstek atmak yetmez; test bir ŞEYİ doğrulamalı yoksa hiçbir bug yakalamaz. Python\'da assert bir DAHİLİ anahtar kelimedir (Java\'daki assertEquals gibi ayrı bir kütüphaneden import etmene gerek yok) — koşul False ise pytest testi otomatik FAIL eder ve okunabilir bir hata mesajı üretir.',
        en: 'Sending a request is not enough; a test must verify SOMETHING or it catches no bugs. In Python, assert is a BUILT-IN keyword (unlike Java\'s assertEquals, you do not import it from a separate library) — if the condition is False, pytest automatically FAILs the test and produces a readable error message.',
      },
      block: {
        type: 'code-playground',
        id: 'py-mission-assert-code',
        relatedTopicId: 'python-api-test-mission',
        language: 'python',
        label: { tr: 'Durum kodunu assert et', en: 'Assert the status code' },
        task: { tr: 'TODO satırını, response.status_code\'un 200 olduğunu doğrulayan bir assert ile tamamla.', en: 'Complete the TODO line with an assert that response.status_code is 200.' },
        explanation: { tr: 'Amaç: istek attıktan sonra sonucu doğrulayan bir kontrol yazmayı pekiştirmek.', en: 'Goal: reinforce writing a check that verifies the result after the request.' },
        code: {
          tr: `assert response.status_code == 200`,
          en: `assert response.status_code == 200`,
        },
        starterCode: {
          tr: `response = requests.get(f"{base_url}/users/1")\n# TODO: status_code'un 200 oldugunu dogrula\n`,
          en: `response = requests.get(f"{base_url}/users/1")\n# TODO: verify status_code is 200\n`,
        },
        solutionCode: {
          tr: `response = requests.get(f"{base_url}/users/1")\nassert response.status_code == 200`,
          en: `response = requests.get(f"{base_url}/users/1")\nassert response.status_code == 200`,
        },
        expected: { tr: 'Durum kodu 200 ise test PASS, farklı bir kod (404, 500 gibi) dönerse FAIL verir.', en: 'The test passes if the status code is 200, and fails if a different code (like 404, 500) is returned.' },
        hints: [
          { tr: 'assert ifade == beklenen şeklinde çalışır — Java\'daki assertEquals(beklenen, ifade)\'nin ters sırası gibi düşünebilirsin.', en: 'assert works as expression == expected — you can think of it as the reverse order of Java\'s assertEquals(expected, expression).' },
          { tr: 'response.status_code, requests kütüphanesinin HTTP durum kodunu tuttuğu attribute\'tur.', en: 'response.status_code is the attribute where the requests library holds the HTTP status code.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'py-mission-step-parametrize',
      brief: { tr: '4) Aynı testi 3 farklı kullanıcı ID\'siyle (1, 2, 3) çalıştırman gerekiyor. Doğru yaklaşımı seç.', en: '4) You need to run the same test with 3 different user IDs (1, 2, 3). Pick the correct approach.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'test_user_1, test_user_2, test_user_3 diye üç ayrı fonksiyon kopyalamak, aynı tarifi üç kez elle yazmak gibidir — biri bug\'lıysa üçünü de düzeltmen gerekir. @pytest.mark.parametrize("user_id", [1, 2, 3]) TEK bir test fonksiyonunu üç kez, her seferinde farklı user_id ile çalıştırır; yeni bir ID eklemek için kod DEĞİL, listeye bir sayı eklemek yeterlidir.',
        en: 'Copying three separate functions like test_user_1, test_user_2, test_user_3 is like writing the same recipe by hand three times — if one has a bug, you must fix all three. @pytest.mark.parametrize("user_id", [1, 2, 3]) runs ONE test function three times, each time with a different user_id; adding a new ID needs NO code change, just adding a number to the list.',
      },
      block: {
        type: 'prediction',
        id: 'py-mission-parametrize-choice',
        xpReward: 10,
        relatedTopicId: 'real-world-pytest',
        prompt: { tr: 'Aynı testi 3 farklı user_id ile çalıştırman gerekiyor. En sürdürülebilir yaklaşım hangisi?', en: 'You need to run the same test with 3 different user_ids. Which is the most maintainable approach?' },
        code: {
          tr: '# ayni test, 3 farkli user_id ile calismali (1, 2, 3)\n# hangi yaklasim?',
          en: '# same test needs to run with 3 different user_ids (1, 2, 3)\n# which approach?',
        },
        codeLanguage: 'python',
        options: [
          { id: 'a', label: { tr: 'test_user_1(), test_user_2(), test_user_3() diye 3 fonksiyon yaz', en: 'Write test_user_1(), test_user_2(), test_user_3() as 3 functions' }, why: { tr: 'Kod tekrarı: mantık değişirse 3 yeri de güncellemen gerekir, dördüncü ID eklemek yeni fonksiyon demektir.', en: 'Code duplication: if the logic changes you must update all 3, and adding a 4th ID means a new function.' } },
          { id: 'b', label: { tr: '@pytest.mark.parametrize("user_id", [1, 2, 3]) kullan', en: 'Use @pytest.mark.parametrize("user_id", [1, 2, 3])' }, correct: true },
          { id: 'c', label: { tr: 'Test içinde bir for döngüsüyle 3 ID\'yi sırayla dene', en: 'Loop over the 3 IDs inside the test with a for loop' }, why: { tr: 'ID=2 başarısız olursa test raporu "hangi ID?" bilgisini net vermez; parametrize her ID\'yi AYRI bir test satırı olarak raporlar.', en: 'If ID=2 fails, the test report does not clearly show "which ID?"; parametrize reports each ID as a SEPARATE test entry.' } },
        ],
        reveal: {
          tr: '@pytest.mark.parametrize doğru: tek fonksiyon, listedeki her değer için AYRI bir test çalıştırması üretir ve pytest raporunda her biri ayrı ayrı PASS/FAIL gösterir. Yeni bir senaryo eklemek listeye bir eleman eklemekten ibarettir — kod değişmez.',
          en: '@pytest.mark.parametrize is correct: one function produces a SEPARATE test run for each value in the list, and the pytest report shows each one as an individual PASS/FAIL. Adding a new scenario is just adding an element to the list — the code does not change.',
        },
      },
    },
    {
      id: 'py-mission-step-full',
      brief: { tr: '5) Testi baştan sona birleştir: fixture kullan + istek at + assert et, parametrize ile.', en: '5) Combine it end-to-end: use the fixture + send the request + assert, with parametrize.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Bir pytest API testi genelde şu üçlüden oluşur: hazırlık (fixture) → istek (requests.get) → doğrulama (assert). Bu üçlü, gerçek bir API smoke testin en küçük tekrarlanabilir birimidir — Selenium/Playwright/Cypress\'te gördüğün "git → aksiyon → doğrula" deseninin API dünyasındaki karşılığı.',
        en: 'A pytest API test usually consists of this trio: setup (fixture) → request (requests.get) → verification (assert). This trio is the smallest repeatable unit of a real API smoke test — the API-world equivalent of the "navigate → action → verify" pattern you saw in Selenium/Playwright/Cypress.',
      },
      block: {
        type: 'code-playground',
        id: 'py-mission-full-code',
        relatedTopicId: 'python-api-test-mission',
        language: 'python',
        label: { tr: 'API testini tamamla', en: 'Complete the API test' },
        task: { tr: 'TODO satırlarını, fixture + parametrize kullanan tam bir test ile tamamla.', en: 'Complete the TODO lines with a full test using the fixture + parametrize.' },
        explanation: { tr: 'Amaç: önceki 3 adımı tek bir çalışan test fonksiyonunda birleştirmek.', en: 'Goal: combine the previous 3 steps into one working test function.' },
        code: {
          tr: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n@pytest.mark.parametrize("user_id", [1, 2, 3])\ndef test_kullanici_getirilir(base_url, user_id):\n    response = requests.get(f"{base_url}/users/{user_id}")\n    assert response.status_code == 200`,
          en: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n@pytest.mark.parametrize("user_id", [1, 2, 3])\ndef test_user_is_fetched(base_url, user_id):\n    response = requests.get(f"{base_url}/users/{user_id}")\n    assert response.status_code == 200`,
        },
        starterCode: {
          tr: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n# TODO: parametrize ile user_id=1,2,3 icin isaretle\ndef test_kullanici_getirilir(base_url, user_id):\n    # TODO: base_url ve user_id kullanarak istek at\n    # TODO: status_code'un 200 oldugunu dogrula\n`,
          en: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n# TODO: mark with parametrize for user_id=1,2,3\ndef test_user_is_fetched(base_url, user_id):\n    # TODO: send a request using base_url and user_id\n    # TODO: verify status_code is 200\n`,
        },
        solutionCode: {
          tr: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n@pytest.mark.parametrize("user_id", [1, 2, 3])\ndef test_kullanici_getirilir(base_url, user_id):\n    response = requests.get(f"{base_url}/users/{user_id}")\n    assert response.status_code == 200`,
          en: `import pytest\nimport requests\n\n@pytest.fixture\ndef base_url():\n    return "https://api.example.com"\n\n@pytest.mark.parametrize("user_id", [1, 2, 3])\ndef test_user_is_fetched(base_url, user_id):\n    response = requests.get(f"{base_url}/users/{user_id}")\n    assert response.status_code == 200`,
        },
        expected: { tr: 'Test 3 kez çalışır (user_id=1,2,3), her biri fixture\'dan base_url alır ve durum kodunu ayrı ayrı doğrular.', en: 'The test runs 3 times (user_id=1,2,3), each getting base_url from the fixture and verifying the status code separately.' },
        hints: [
          { tr: '@pytest.mark.parametrize("user_id", [1, 2, 3]) fonksiyonun HEMEN üstüne yazılır.', en: '@pytest.mark.parametrize("user_id", [1, 2, 3]) is written DIRECTLY above the function.' },
          { tr: 'Fonksiyon hem base_url (fixture) hem user_id (parametrize) parametrelerini birlikte alır.', en: 'The function takes both base_url (fixture) and user_id (parametrize) as parameters together.' },
        ],
        xpReward: 15,
      },
    },
  ],
  debrief: {
    tr: 'Az önce bir ders okumadın — 5 adımda gerçek bir API smoke testinin iskeletini kurdun: fixture ile tekrarı önleme → hazırlık → assert ile doğrulama → parametrize ile aynı testi çoklu veriyle koşma → hepsini tek testte birleştirme. Bu dört kavram (fixture, assert, parametrize, birleştirme) gerçek bir pytest test suite\'inin omurgasıdır — Selenium/Playwright/Cypress\'te gördüğün "kur → aksiyon → doğrula" deseninin API test dünyasındaki karşılığı.',
    en: 'You did not just read a lesson — in 5 steps you built the skeleton of a real API smoke test: avoiding repetition with a fixture → setup → verifying with assert → running the same test with multiple data using parametrize → combining it all into one test. These four concepts (fixture, assert, parametrize, combination) are the backbone of a real pytest test suite — the API-testing equivalent of the "setup → action → verify" pattern you saw in Selenium/Playwright/Cypress.',
  },
}

// --- FINAL SECTION MAPPING ---
const finalEnSections = [
  { ...sections[0], blocks: [...sections[0].blocks, pyBytecodeJourneyFilm, stepAnimationScriptRun, challengeScriptRunOrder, ...getPlaygroundBlocksForTopic('intro'), challengePrintFlowOrder, challengeVariableAssignUseOrder] },
  { title: '📦 Installation', blocks: translateBlocks([...sections[1].blocks, pyRequirementsPortabilityFilm, stepAnimationInstallFlow, pyRequirementsFreezeStep, challengeVenvOrder, feynman1, ...getPlaygroundBlocksForTopic('installation'), challengePipInstallOrder, challengeRequirementsTxtOrder]) },
  { title: '📐 Syntax & Comments', blocks: translateBlocks([...sections[2].blocks.slice(0, 14), pyIndentationMixFilm, stepAnimationIndentationBlock, challengeIfElseOrder, feynman2A, playgroundSyntax, ...getPlaygroundBlocksForTopic('syntax-comments'), challengeIndentationNestingOrder, challengeCommentToggleOrder]) },
  { title: '📦 Variables & Types', blocks: translateBlocks([...sections[2].blocks.slice(14, 41), pyDynamicTypingStep, pyCastConfigBugFilm, predPyFloatPrecision, stepAnimationVariableAssignment, challengeCastingOrder, feynman2B, playgroundVariables, ...getPlaygroundBlocksForTopic('variables-types'), challengeTypeCheckOrder, challengeStringToIntMathOrder]) },
  { title: '🔤 Strings & Booleans', blocks: translateBlocks([...sections[2].blocks.slice(41, 55), pyTruthyFalsyFilm, stepAnimationStringSlicing, challengeStringCleanupOrder, feynman2C, ...getPlaygroundBlocksForTopic('strings-booleans'), challengeFStringOrder, challengeSplitJoinOrder]) },
  { title: '➕ Operators', blocks: translateBlocks([...sections[2].blocks.slice(55, 58), challengeOperatorPrecedenceOrder, ...sections[2].blocks.slice(58, 65), pyIsVsEqFilm, predPyIsVsEquals, stepAnimationShortCircuit, feynman2D, ...getPlaygroundBlocksForTopic('operators'), challengeAssertVsIs, challengeFillAssert, challengeBugSpotAssert, challengeChainedComparisonOrder, challengePlusEqualsOrder]) },
  { title: '📋 Lists & Tuples', blocks: translateBlocks([...sections[3].blocks.slice(0, 15), pyTupleImmutabilityFilm, stepAnimationListAppend, heapStackPyListCopy, predPyListMultiplication, challengeListFilterOrder, feynman3A, ...getPlaygroundBlocksForTopic('lists-tuples'), challengeListAppendOrder, challengeTupleUnpackOrder]) },
  { title: '🗂️ Sets & Dicts', blocks: translateBlocks([...sections[3].blocks.slice(15, 29), pySetDedupeFilm, stepAnimationSetDedup, predPyDictIntFloatKey, challengeDictGetOrder, feynman3B, ...getPlaygroundBlocksForTopic('sets-dicts'), challengeSetOperationOrder, challengeDictItemsLoopOrder]) },
  { title: '🔁 Conditions & Loops', blocks: translateBlocks([...sections[3].blocks.slice(29, 45), pyForLoopStep, tracePyForLoop, predPyForElse, challengeForLoopOrder, ...sections[3].blocks.slice(45, 48), pyRetryWhileFilm, stepAnimationWhileLoop, feynman3C, playgroundLoops, ...getPlaygroundBlocksForTopic('conditions-loops'), challengeWhileLoopOrder, challengeBreakLoopOrder]) },
  { title: '⚙️ Functions & Lambda', blocks: translateBlocks([...sections[3].blocks.slice(48, 52), challengeFunctionArgsOrder, ...sections[3].blocks.slice(52, 63), pyMutableDefaultArgFilm, predPyMutableDefaultArg, heapStackPyMutableDefault, stepAnimationFunctionCall, feynman3D, playgroundFunctions, ...getPlaygroundBlocksForTopic('functions-lambda'), challengeLambdaOrder, challengeMultiReturnUnpackOrder]) },
  { title: '🏗️ Classes & OOP', blocks: translateBlocks([...sections[4].blocks.slice(0, 14), ...sections[4].blocks.slice(75, 82), pyPolymorphismStep, predPyClassVarShared, pyInitConstructorFilm, stepAnimationObjectCreation, feynman4A, playgroundClasses, ...getPlaygroundBlocksForTopic('classes-oop'), challengeInheritanceOrder, challengeMethodOverrideOrder, challengeInstanceMethodCallOrder]) },
  { title: '🌐 Scope & Modules', blocks: translateBlocks([...sections[4].blocks.slice(14, 26), pyLegbScopeStep, predPyUnboundLocal, ...sections[4].blocks.slice(101, 107), pyLegbScopeFilm, challengeScopeLegbOrder, feynman4B, stepAnimationImportFlow, ...getPlaygroundBlocksForTopic('scope-modules'), challengeModuleImportOrder, challengePackageImportOrder]) },
  { title: '📊 Helper Modules', blocks: translateBlocks([...sections[4].blocks.slice(82, 101), pyArrayModuleStep, pyRandomSeedFilm, stepAnimationRandomChoice, challengeDatetimeOrder, feynmanHelper, ...getPlaygroundBlocksForTopic('helper-modules'), challengeRandomSeedOrder, challengeOsEnvironOrder]) },
  { title: '📂 Files & JSON', blocks: translateBlocks([...sections[4].blocks.slice(34, 40), pyJsonDumpsStep, pyUserInputStep, ...sections[4].blocks.slice(107, 125), pyWithFileCloseFilm, stepAnimationJsonRead, challengeWithFileOrder, feynman4C, ...getPlaygroundBlocksForTopic('files-json'), challengeFillWith, challengeJsonLoadOrder, challengeJsonDumpOrder]) },
  { title: '🚨 Exceptions & RegEx', blocks: translateBlocks([...sections[4].blocks.slice(26, 34), ...sections[4].blocks.slice(40, 45), pyExceptTypeMatchFilm, stepAnimationTryExcept, challengeRegexSearchOrder, feynman4D, goodVsBadExceptionHandling, ...getPlaygroundBlocksForTopic('exceptions-regex'), challengeExceptionBestPractice, challengeBugSpotException, challengeMultiExceptOrder, challengeRegexFindallOrder]) },
  { title: '⚡ Advanced Concepts', blocks: translateBlocks([...sections[4].blocks.slice(45, 75), pyListComprehensionStep, pyIteratorProtocolStep, pyContextManagerStep, pyTypeHintsStep, ...sections[4].blocks.slice(125, 137), pyArgparseStep, pyDecoratorRetryFilm, stepAnimationDecorator, challengeGeneratorOrder, feynman4E, ...getPlaygroundBlocksForTopic('advanced-concepts'), challengeDecoratorOrder, challengeContextManagerOrder]) },
  { title: '🛠️ Real World (pytest)', blocks: translateBlocks([...sections[5].blocks.slice(0, 21), pyApiAssertStep, pyCsvParametrizeStep, pyRetryDecoratorStep, pyDbFixtureScopeStep, pyPytestFixtureChainFilm, feynman5, interactiveDiagramTestPyramid, stepAnimationPytestFlow, goodVsBadAssertPrint, goodVsBadFixture, ...getPlaygroundBlocksForTopic('real-world-pytest'), challengeFixtureScope, challengeParametrize, challengePytestOrder, challengeFillFixture, challengeFillParametrize, challengeBugSpotFixture, challengePytestFixtureOrder, challengePytestRunOrder, pyApiTestMission]) },
  { title: '🔗 Ecosystem', blocks: translateBlocks([...pythonEcosystemBlocks, pyEcosystemCollabFilm, stepAnimationPipInstall, feynmanEcosystem, ...getPlaygroundBlocksForTopic('ecosystem'), challengeCiOrder, challengeVirtualenvWorkflowOrder, challengePyPiVersionCheckOrder]) },
  { title: '🚨 Troubleshooting', blocks: translateBlocks([...sections[5].blocks.slice(21, 24), pyTracebackReadingFilm, stepAnimationTracebackReading, challengeFlakyDebugOrder, feynmanTroubleshooting, goodVsBadWaitStrategy, ...getPlaygroundBlocksForTopic('troubleshooting'), challengeTracebackReadOrder, challengeFlakyInvestigateOrder, pyTracebackDebugMission]) },
  { title: '☕ Java → Python', blocks: translateBlocks([...sections[8].blocks, pyJavaConstructorInitFilm, stepAnimationJavaToPythonMethod, challengeJavaForEachToPythonOrder, feynman8, ...getPlaygroundBlocksForTopic('java-to-python'), challengeJavaTryCatchToPythonOrder, challengeJavaForRangeToPythonOrder]) },
  { title: '📝 Practice Exercises', blocks: translateBlocks([...sections[7].blocks, pyParseResultsExerciseFilm, stepAnimationProblemSolvingStrategy, challengeTestDataFunctionOrder, feynman7, ...getPlaygroundBlocksForTopic('practice-exercises'), challengeConftest, challengeMark, challengeTestHelperFunctionOrder, challengeBugReportWriteOrder]) },
  {
    title: '🐞 Manual Testing Lab',
    blocks: [
      {
        type: 'simple-box',
        emoji: '🐞',
        content: {
          tr: `Bir bug report, bir polis tutanağı gibi — "bir şey ters gitti" demek YETMEZ, BAŞKA BİRİNİN (geliştiricinin) senin görmediğin ekrandan, sadece yazdıklarınla aynı hatayı YENİDEN ÜRETEBİLMESİ gerekir. Şimdi gerçek soru: neden "Giriş çalışmıyor" gibi bir başlık YETERSİZ ama "Boş şifreyle giriş denendiğinde 'Geçersiz email' hatası gösteriliyor" yeterli? Çünkü ilki bir HİS, ikincisi bir TEKRAR ÜRETME TARİFİDİR — adımlar, beklenen sonuç, gerçek sonuç içerir. Bu, kod yazmaktan tamamen farklı bir beceri ister: BELİRSİZLİĞİ ortadan kaldırma disiplini. Bir geliştirici senin raporunu okuyup ekranını AÇMADAN bile "ah, anladım, sorun şu" diyebiliyorsa, o rapor işini yapmıştır.`,
          en: `A bug report is like a police report — saying "something went wrong" is NOT enough; ANOTHER PERSON (a developer), looking at a screen you can't see, must be able to REPRODUCE the exact same failure using only what you wrote. Here's the real question: why is a title like "Login doesn't work" insufficient, but "Attempting login with an empty password shows 'Invalid email' instead" is enough? Because the first is a FEELING, the second is a REPRODUCTION RECIPE — it has steps, an expected result, and an actual result. This demands a completely different skill from writing code: the discipline of eliminating AMBIGUITY. If a developer can read your report and say "ah, I see the problem" without even opening the screen themselves, that report has done its job.`,
        },
      },
      { type: 'heading', text: { tr: 'Manual Testing Lab — Bug Avı', en: 'Manual Testing Lab — Bug Hunt' } },
      {
        type: 'text',
        content: {
          tr: 'Aşağıdaki giriş formunda kasıtlı olarak en az 5 farklı bug var. Formu farklı girdilerle dene (boş şifre, geçersiz email, "Şifremi Unuttum" linki, Giriş Yap butonuna art arda tıklama gibi), bulduğun her sorun için sağdaki forma yapılandırılmış bir bug report yaz. Sistem raporunu başlık, yeniden üretme adımları, beklenen/gerçek sonuç ve severity seçimine göre otomatik puanlar ve XP verir.',
          en: 'The login form below intentionally contains at least 5 different bugs. Try it with different inputs (empty password, invalid email, the "Forgot password" link, clicking Log In repeatedly), then write a structured bug report for each issue you find. The system automatically scores your report based on the title, repro steps, expected/actual result, and severity — and awards XP.',
        },
      },
      pyBugReportReproFilm,
      stepAnimationBugReportAnatomy,
      codePlaygroundBugReportValidator,
      { type: 'manual-testing-lab' },
    ],
  },
  { ...sections[6], blocks: [sections[6].blocks[0], pyInterviewMindsetFilm, stepAnimationAnswerStructure, codePlaygroundAnswerChecklist, sections[6].blocks[1]] } // Interview Q&A
];

const finalTrSections = [
  { ...trSections[0], blocks: [...trSections[0].blocks, pyBytecodeJourneyFilm, stepAnimationScriptRun, challengeScriptRunOrder, ...getPlaygroundBlocksForTopic('intro'), challengePrintFlowOrder, challengeVariableAssignUseOrder] },
  { title: '📦 Kurulum', blocks: translateBlocks([...trSections[1].blocks, pyRequirementsPortabilityFilm, stepAnimationInstallFlow, pyRequirementsFreezeStep, challengeVenvOrder, feynman1, ...getPlaygroundBlocksForTopic('installation'), challengePipInstallOrder, challengeRequirementsTxtOrder]) },
  { title: '📐 Sözdizimi & Yorumlar', blocks: translateBlocks([...trSections[2].blocks.slice(0, 14), pyIndentationMixFilm, stepAnimationIndentationBlock, challengeIfElseOrder, feynman2A, playgroundSyntax, ...getPlaygroundBlocksForTopic('syntax-comments'), challengeIndentationNestingOrder, challengeCommentToggleOrder]) },
  { title: '📦 Değişkenler & Tipler', blocks: translateBlocks([...trSections[2].blocks.slice(14, 41), pyDynamicTypingStep, pyCastConfigBugFilm, predPyFloatPrecision, stepAnimationVariableAssignment, challengeCastingOrder, feynman2B, playgroundVariables, ...getPlaygroundBlocksForTopic('variables-types'), challengeTypeCheckOrder, challengeStringToIntMathOrder]) },
  { title: '🔤 Metinler & Mantıksal', blocks: translateBlocks([...trSections[2].blocks.slice(41, 55), pyTruthyFalsyFilm, stepAnimationStringSlicing, challengeStringCleanupOrder, feynman2C, ...getPlaygroundBlocksForTopic('strings-booleans'), challengeFStringOrder, challengeSplitJoinOrder]) },
  { title: '➕ Operatörler', blocks: translateBlocks([...trSections[2].blocks.slice(55, 58), challengeOperatorPrecedenceOrder, ...trSections[2].blocks.slice(58, 65), pyIsVsEqFilm, predPyIsVsEquals, stepAnimationShortCircuit, feynman2D, ...getPlaygroundBlocksForTopic('operators'), challengeAssertVsIs, challengeFillAssert, challengeBugSpotAssert, challengeChainedComparisonOrder, challengePlusEqualsOrder]) },
  { title: '📋 Listeler & Demetler', blocks: translateBlocks([...trSections[3].blocks.slice(0, 15), pyTupleImmutabilityFilm, stepAnimationListAppend, heapStackPyListCopy, predPyListMultiplication, challengeListFilterOrder, feynman3A, ...getPlaygroundBlocksForTopic('lists-tuples'), challengeListAppendOrder, challengeTupleUnpackOrder]) },
  { title: '🗂️ Setler & Sözlükler', blocks: translateBlocks([...trSections[3].blocks.slice(15, 29), pySetDedupeFilm, stepAnimationSetDedup, predPyDictIntFloatKey, challengeDictGetOrder, feynman3B, ...getPlaygroundBlocksForTopic('sets-dicts'), challengeSetOperationOrder, challengeDictItemsLoopOrder]) },
  { title: '🔁 Koşul & Döngüler', blocks: translateBlocks([...trSections[3].blocks.slice(29, 45), pyForLoopStep, tracePyForLoop, predPyForElse, challengeForLoopOrder, ...trSections[3].blocks.slice(45, 48), pyRetryWhileFilm, stepAnimationWhileLoop, feynman3C, playgroundLoops, ...getPlaygroundBlocksForTopic('conditions-loops'), challengeWhileLoopOrder, challengeBreakLoopOrder]) },
  { title: '⚙️ Fonksiyonlar & Lambda', blocks: translateBlocks([...trSections[3].blocks.slice(48, 52), challengeFunctionArgsOrder, ...trSections[3].blocks.slice(52, 63), pyMutableDefaultArgFilm, predPyMutableDefaultArg, heapStackPyMutableDefault, stepAnimationFunctionCall, feynman3D, playgroundFunctions, ...getPlaygroundBlocksForTopic('functions-lambda'), challengeLambdaOrder, challengeMultiReturnUnpackOrder]) },
  { title: '🏗️ Sınıflar & OOP', blocks: translateBlocks([...trSections[4].blocks.slice(0, 14), ...trSections[4].blocks.slice(75, 82), pyPolymorphismStep, predPyClassVarShared, pyInitConstructorFilm, stepAnimationObjectCreation, feynman4A, playgroundClasses, ...getPlaygroundBlocksForTopic('classes-oop'), challengeInheritanceOrder, challengeMethodOverrideOrder, challengeInstanceMethodCallOrder]) },
  { title: '🌐 Kapsam & Modüller', blocks: translateBlocks([...trSections[4].blocks.slice(14, 26), pyLegbScopeStep, predPyUnboundLocal, ...trSections[4].blocks.slice(101, 107), pyLegbScopeFilm, challengeScopeLegbOrder, feynman4B, stepAnimationImportFlow, ...getPlaygroundBlocksForTopic('scope-modules'), challengeModuleImportOrder, challengePackageImportOrder]) },
  { title: '📊 Yardımcı Modüller', blocks: translateBlocks([...trSections[4].blocks.slice(82, 101), pyArrayModuleStep, pyRandomSeedFilm, stepAnimationRandomChoice, challengeDatetimeOrder, feynmanHelper, ...getPlaygroundBlocksForTopic('helper-modules'), challengeRandomSeedOrder, challengeOsEnvironOrder]) },
  { title: '📂 Dosya & JSON', blocks: translateBlocks([...trSections[4].blocks.slice(34, 40), pyJsonDumpsStep, pyUserInputStep, ...trSections[4].blocks.slice(107, 125), pyWithFileCloseFilm, stepAnimationJsonRead, challengeWithFileOrder, feynman4C, ...getPlaygroundBlocksForTopic('files-json'), challengeFillWith, challengeJsonLoadOrder, challengeJsonDumpOrder]) },
  { title: '🚨 Hata & RegEx', blocks: translateBlocks([...trSections[4].blocks.slice(26, 34), ...trSections[4].blocks.slice(40, 45), pyExceptTypeMatchFilm, stepAnimationTryExcept, challengeRegexSearchOrder, feynman4D, goodVsBadExceptionHandling, ...getPlaygroundBlocksForTopic('exceptions-regex'), challengeExceptionBestPractice, challengeBugSpotException, challengeMultiExceptOrder, challengeRegexFindallOrder]) },
  { title: '⚡ İleri Seviye', blocks: translateBlocks([...trSections[4].blocks.slice(45, 75), pyListComprehensionStep, pyIteratorProtocolStep, pyContextManagerStep, pyTypeHintsStep, ...trSections[4].blocks.slice(125, 137), pyArgparseStep, pyDecoratorRetryFilm, stepAnimationDecorator, challengeGeneratorOrder, feynman4E, ...getPlaygroundBlocksForTopic('advanced-concepts'), challengeDecoratorOrder, challengeContextManagerOrder]) },
  { title: '🛠️ Gerçek Hayat (pytest)', blocks: translateBlocks([...trSections[5].blocks.slice(0, 21), pyApiAssertStep, pyCsvParametrizeStep, pyRetryDecoratorStep, pyDbFixtureScopeStep, pyPytestFixtureChainFilm, feynman5, interactiveDiagramTestPyramid, stepAnimationPytestFlow, goodVsBadAssertPrint, goodVsBadFixture, ...getPlaygroundBlocksForTopic('real-world-pytest'), challengeFixtureScope, challengeParametrize, challengePytestOrder, challengeFillFixture, challengeFillParametrize, challengeBugSpotFixture, challengePytestFixtureOrder, challengePytestRunOrder, pyApiTestMission]) },
  { title: '🔗 Ekosistem', blocks: translateBlocks([...pythonEcosystemBlocks, pyEcosystemCollabFilm, stepAnimationPipInstall, feynmanEcosystem, ...getPlaygroundBlocksForTopic('ecosystem'), challengeCiOrder, challengeVirtualenvWorkflowOrder, challengePyPiVersionCheckOrder]) },
  { title: '🚨 Yaygın Hatalar', blocks: translateBlocks([...trSections[5].blocks.slice(21, 24), pyTracebackReadingFilm, stepAnimationTracebackReading, challengeFlakyDebugOrder, feynmanTroubleshooting, goodVsBadWaitStrategy, ...getPlaygroundBlocksForTopic('troubleshooting'), challengeTracebackReadOrder, challengeFlakyInvestigateOrder, pyTracebackDebugMission]) },
  { title: '☕ Java → Python', blocks: translateBlocks([...trSections[8].blocks, pyJavaConstructorInitFilm, stepAnimationJavaToPythonMethod, challengeJavaForEachToPythonOrder, feynman8, ...getPlaygroundBlocksForTopic('java-to-python'), challengeJavaTryCatchToPythonOrder, challengeJavaForRangeToPythonOrder]) },
  { title: '📝 Pratik & Alıştırma', blocks: translateBlocks([...trSections[7].blocks, pyParseResultsExerciseFilm, stepAnimationProblemSolvingStrategy, challengeTestDataFunctionOrder, feynman7, ...getPlaygroundBlocksForTopic('practice-exercises'), challengeConftest, challengeMark, challengeTestHelperFunctionOrder, challengeBugReportWriteOrder]) },
  {
    title: '🐞 Manuel Test Lab',
    blocks: [
      {
        type: 'simple-box',
        emoji: '🐞',
        content: {
          tr: `Bir bug report, bir polis tutanağı gibi — "bir şey ters gitti" demek YETMEZ, BAŞKA BİRİNİN (geliştiricinin) senin görmediğin ekrandan, sadece yazdıklarınla aynı hatayı YENİDEN ÜRETEBİLMESİ gerekir. Şimdi gerçek soru: neden "Giriş çalışmıyor" gibi bir başlık YETERSİZ ama "Boş şifreyle giriş denendiğinde 'Geçersiz email' hatası gösteriliyor" yeterli? Çünkü ilki bir HİS, ikincisi bir TEKRAR ÜRETME TARİFİDİR — adımlar, beklenen sonuç, gerçek sonuç içerir. Bu, kod yazmaktan tamamen farklı bir beceri ister: BELİRSİZLİĞİ ortadan kaldırma disiplini. Bir geliştirici senin raporunu okuyup ekranını AÇMADAN bile "ah, anladım, sorun şu" diyebiliyorsa, o rapor işini yapmıştır.`,
          en: `A bug report is like a police report — saying "something went wrong" is NOT enough; ANOTHER PERSON (a developer), looking at a screen you can't see, must be able to REPRODUCE the exact same failure using only what you wrote. Here's the real question: why is a title like "Login doesn't work" insufficient, but "Attempting login with an empty password shows 'Invalid email' instead" is enough? Because the first is a FEELING, the second is a REPRODUCTION RECIPE — it has steps, an expected result, and an actual result. This demands a completely different skill from writing code: the discipline of eliminating AMBIGUITY. If a developer can read your report and say "ah, I see the problem" without even opening the screen themselves, that report has done its job.`,
        },
      },
      { type: 'heading', text: { tr: 'Manual Testing Lab — Bug Avı', en: 'Manual Testing Lab — Bug Hunt' } },
      {
        type: 'text',
        content: {
          tr: 'Aşağıdaki giriş formunda kasıtlı olarak en az 5 farklı bug var. Formu farklı girdilerle dene (boş şifre, geçersiz email, "Şifremi Unuttum" linki, Giriş Yap butonuna art arda tıklama gibi), bulduğun her sorun için sağdaki forma yapılandırılmış bir bug report yaz. Sistem raporunu başlık, yeniden üretme adımları, beklenen/gerçek sonuç ve severity seçimine göre otomatik puanlar ve XP verir.',
          en: 'The login form below intentionally contains at least 5 different bugs. Try it with different inputs (empty password, invalid email, the "Forgot password" link, clicking Log In repeatedly), then write a structured bug report for each issue you find. The system automatically scores your report based on the title, repro steps, expected/actual result, and severity — and awards XP.',
        },
      },
      pyBugReportReproFilm,
      stepAnimationBugReportAnatomy,
      codePlaygroundBugReportValidator,
      { type: 'manual-testing-lab' },
    ],
  },
  { ...trSections[6], blocks: [trSections[6].blocks[0], pyInterviewMindsetFilm, stepAnimationAnswerStructure, codePlaygroundAnswerChecklist, trSections[6].blocks[1]] } // Interview Q&A
];

export const pythonData = {
  en: { hero: enHero, tabs: enTabs, sections: finalEnSections, seoAnswer: enSeoAnswer },
  tr: { hero: trHero, tabs: trTabs, sections: finalTrSections, seoAnswer: trSeoAnswer },
}

fillMissingCodeTrios(pythonData, 'python')
