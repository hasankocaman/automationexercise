import { fillMissingCodeTrios } from './interactiveTrioFillers.js'

// ── Dalga A5 (animation-per-topic §3.2): kod-bloğu-başına animasyon açıkları ──

const jmeterJavaVersionCheckStep = {
  type: 'step-animation',
  title: { tr: 'java -version Çıktısı Sana Ne Söylüyor?', en: 'What Does the java -version Output Tell You?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Komut JVM\'e SORAR…', en: 'The command ASKS the JVM…' }, detail: { tr: '`java -version` çalıştırıldığında, terminal bir JMeter komutu ÇALIŞTIRMAZ — sadece kurulu olan JVM\'e kendi sürümünü SORAR.', en: 'Running `java -version` does NOT execute any JMeter command — it simply ASKS the installed JVM to report its own version.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Çıktı satırı sürüm UYUMLULUĞUNU…', en: 'The output line proves version…' }, detail: { tr: '`openjdk version "17.0.9"` satırı, JMeter 5.x\'in gerektirdiği Java 8+ şartının KARŞILANDIĞINI kanıtlar — bu kontrol JMeter\'i indirmeden ÖNCE yapılır.', en: 'The `openjdk version "17.0.9"` line proves the Java 8+ requirement JMeter 5.x needs is MET — this check happens BEFORE downloading JMeter.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Komut TANINMAZSA…', en: 'If the command is NOT recognized…' }, detail: { tr: 'Komut "not recognized"/"command not found" hatası VERİRSE, JMeter\'i indirmek BOŞUNA olur — jmeter.bat/jmeter.sh çalıştığı AN bir JVM arar ve bulamaz.', en: 'If the command errors "not recognized"/"command not found", downloading JMeter is POINTLESS — the moment jmeter.bat/jmeter.sh runs it looks for a JVM and finds NONE.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Adoptium linki YEDEK planı sunar…', en: 'The Adoptium link offers the FALLBACK…' }, detail: { tr: 'Kurulu değilse adoptium.net linki devreye girer — bu, ücretsiz açık kaynak bir JDK dağıtımıdır, Oracle\'ın lisanslı sürümüne bir ALTERNATİFTİR.', en: 'If not installed, the adoptium.net link is the FALLBACK — a free open-source JDK distribution, an ALTERNATIVE to Oracle\'s licensed build.' } },
  ],
}

const jmeterLaunchGuiStep = {
  type: 'step-animation',
  title: { tr: '.bat/.sh Dosyasını Çalıştırmak Perde Arkasında Ne Başlatır?', en: 'What Does Running the .bat/.sh File Actually Launch Behind the Scenes?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'jmeter.bat/.sh bir KURULUM programı DEĞİLDİR…', en: 'jmeter.bat/.sh is NOT an installer…' }, detail: { tr: '`jmeter.bat`/`jmeter.sh`, bir KURULUM programı DEĞİLDİR — sadece kurulu JVM\'i, JMeter\'in Java sınıflarıyla BAŞLATAN bir kabuk (shell) betiğidir.', en: '`jmeter.bat`/`jmeter.sh` is NOT an installer program — it is just a shell script that LAUNCHES the already-installed JVM with JMeter\'s Java classes.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Windows ve Mac/Linux AYNI JAR\'ı…', en: 'Windows and Mac/Linux run the SAME…' }, detail: { tr: 'Windows\'ta çift tıklama, Mac/Linux\'ta `./jmeter.sh` — İKİSİ de AYNI Java JAR dosyalarını çalıştırır, sadece kabuk sözdizimi platforma göre DEĞİŞİR.', en: 'Double-clicking on Windows, `./jmeter.sh` on Mac/Linux — BOTH run the SAME Java JAR files, only the shell syntax differs PER platform.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'İlk açılış 10-20 saniye SÜRER…', en: 'The first launch TAKES 10-20 seconds…' }, detail: { tr: 'İlk açılış 10-20 saniye sürebilir çünkü JVM Swing arayüzünü ve TÜM eklenti sınıflarını bu ANDA yüklüyordur — sonraki açılışlar genelde daha HIZLIDIR.', en: 'The first launch can take 10-20 seconds because the JVM is loading the Swing UI and ALL plugin classes at that MOMENT — later launches are usually FASTER.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Açılan GUI BOŞ bir Test Plan\'dır…', en: 'The opened GUI is an EMPTY Test Plan…' }, detail: { tr: 'Açılan pencere BOŞ bir Test Plan\'dır — bu GUI sadece test KURMAK içindir, büyük yük testlerini ASLA GUI modunda çalıştırma (CLI kullan).', en: 'The window that opens is an EMPTY Test Plan — this GUI is only for BUILDING tests, NEVER run large load tests in GUI mode (use the CLI instead).' } },
  ],
}

const jmeterTestPlanHierarchyStep = {
  type: 'step-animation',
  title: { tr: 'Ağaçtaki Sıralama Neden Bir Config Element\'in Kapsamını Belirler?', en: 'Why Does Tree Order Determine a Config Element\'s Scope?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Test Plan KÖK kapsayıcıdır…', en: 'Test Plan is the ROOT container…' }, detail: { tr: '`Test Plan` en üstteki KÖK kapsayıcıdır — altındaki HER ŞEY (Thread Group, sampler, listener) bu ağacın bir DALIDIR.', en: '`Test Plan` is the top-level ROOT container — EVERYTHING beneath it (Thread Group, sampler, listener) is a BRANCH of this tree.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Thread Group SANAL kullanıcıları TEMSİL eder…', en: 'Thread Group REPRESENTS virtual users…' }, detail: { tr: '`Thread Group`, kaç sanal kullanıcının çalışacağını TANIMLAR — altındaki HER sampler, o kullanıcı sayısı kadar TEKRARLANIR.', en: '`Thread Group` DEFINES how many virtual users run — EVERY sampler beneath it REPEATS that many times.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'CSV Data Set Config KONUMUNA göre kapsam alır…', en: 'CSV Data Set Config scopes by its POSITION…' }, detail: { tr: '`CSV Data Set Config` bir Thread Group İÇİNE konursa SADECE o grubun sampler\'larını etkiler; Test Plan KÖKÜNE konursa TÜM gruplara global olarak UYGULANIR.', en: 'If `CSV Data Set Config` sits INSIDE one Thread Group it affects ONLY that group\'s samplers; placed at the Test Plan ROOT it applies GLOBALLY to all groups.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu, Java\'daki değişken SCOPE\'una BENZER…', en: 'This RESEMBLES Java variable SCOPE…' }, detail: { tr: 'Bu tam olarak Java\'da bir metot İÇİNDE tanımlanan değişkenle sınıf SEVİYESİNDE tanımlanan değişken arasındaki FARKTIR — konum, görünürlüğü BELİRLER.', en: 'This is EXACTLY the difference between a variable declared INSIDE a method versus one declared at the CLASS level in Java — position DETERMINES visibility.' } },
  ],
}

const jmeterHttpRequestSamplerStep = {
  type: 'step-animation',
  title: { tr: 'HTTP Request Sampler\'daki Her Alan Gerçek İsteğin Neresine Karşılık Gelir?', en: 'Which Part of the Real Request Does Each Sampler Field Map To?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Method + Path birlikte İSTEK SATIRINI…', en: 'Method + Path together form the…' }, detail: { tr: '`Method: POST` + `Path: /api/v1/login` birlikte, HTTP protokolündeki gerçek İSTEK SATIRINI ("POST /api/v1/login") OLUŞTURUR.', en: '`Method: POST` + `Path: /api/v1/login` together CONSTRUCT the actual HTTP request line ("POST /api/v1/login").' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Body Data JSON gövdesini TAŞIR…', en: 'Body Data CARRIES the JSON payload…' }, detail: { tr: '`Body Data` alanındaki JSON, isteğin GÖVDESİDİR — burada `username`/`password` gönderilir, tıpkı bir REST Assured `.body(...)` çağrısı GİBİ.', en: 'The JSON in `Body Data` IS the request body — `username`/`password` go here, JUST LIKE a REST Assured `.body(...)` call.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'HTTP Header Manager AYRI bir bileşendir…', en: 'HTTP Header Manager is a SEPARATE…' }, detail: { tr: '`Content-Type: application/json` header\'ı Sampler\'ın İÇİNDE DEĞİL, AYRI bir "HTTP Header Manager" bileşeninde ayarlanır — sunucuya gövdenin JSON olduğunu SÖYLER.', en: 'The `Content-Type: application/json` header is set in a SEPARATE "HTTP Header Manager" component, NOT inside the Sampler itself — it TELLS the server the body is JSON.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Header eksikse sunucu YANLIŞ yorumlar…', en: 'Missing the header, the server…' }, detail: { tr: 'Content-Type header\'ı EKLENMEZSE, bazı sunucular gövdeyi JSON olarak PARSE ETMEZ ve isteği HATALI (400) reddeder — bu sık yapılan bir HATADIR.', en: 'WITHOUT the Content-Type header, some servers do NOT PARSE the body as JSON and reject the request as malformed (400) — a COMMON mistake.' } },
  ],
}

const jmeterCsvDataSetStep = {
  type: 'step-animation',
  title: { tr: 'CSV Data Set Config Her Sanal Kullanıcıya Farklı Veriyi Nasıl Dağıtır?', en: 'How Does CSV Data Set Config Distribute Different Data to Each Virtual User?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'CSV dosyası bir VERİ HAVUZU sağlar…', en: 'The CSV file supplies a data POOL…' }, detail: { tr: '`users.csv` dosyası, `alice`/`bob`/`charlie`/`diana` gibi FARKLI kullanıcı adlarını içeren bir VERİ HAVUZU sağlar — sabit KODLANMIŞ tek bir kullanıcı DEĞİL.', en: 'The `users.csv` file supplies a POOL of DIFFERENT usernames like `alice`/`bob`/`charlie`/`diana` — NOT a single hard-CODED user.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Variable Names sütunları JMeter değişkenine…', en: 'Variable Names map columns to JMeter…' }, detail: { tr: '`Variable Names: username,password` ayarı, CSV\'nin SÜTUNLARINI `${username}`/`${password}` gibi JMeter DEĞİŞKENLERİNE eşler.', en: '`Variable Names: username,password` maps the CSV\'s COLUMNS to JMeter VARIABLES like `${username}`/`${password}`.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Sharing Mode = All threads HERKESE dağıtır…', en: 'Sharing Mode = All threads DISTRIBUTES…' }, detail: { tr: '`Sharing Mode: All threads` (varsayılan), dosyayı TEK bir ortak okuyucudan dağıtır: her SATIR farklı bir sanal kullanıcıya gider. `Current thread` seçilirse her thread dosyayı baştan AÇAR ve HERKES aynı SATIRI okur.', en: '`Sharing Mode: All threads` (the default) hands the file out from ONE shared reader: each ROW goes to a DIFFERENT virtual user. Pick `Current thread` and every thread OPENS the file from the top, so EVERYONE reads the same ROW.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Yanlış paylaşım modu SESSİZ bir hataya…', en: 'The wrong sharing mode leads to a…' }, detail: { tr: 'Bu ayar YANLIŞ yapılırsa, 500 kullanıcılık bir test AYNI kimlik bilgisiyle sunucuyu döver — row-locking/session çakışması hataları PRODUCTION\'a kadar GİZLİ kalır.', en: 'Getting this setting WRONG means a 500-user test hammers the server with the SAME credentials — row-locking/session-contention bugs stay HIDDEN until PRODUCTION.' } },
  ],
}

const jmeterRegexExtractorStep = {
  type: 'step-animation',
  title: { tr: 'Bir Token Bir İstekten Diğerine Nasıl "Correlation" ile Taşınır?', en: 'How Does a Token Travel From One Request to the Next via "Correlation"?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Login isteği CEVAPTA bir token DÖNDÜRÜR…', en: 'The login request RETURNS a token…' }, detail: { tr: 'Login isteğinin YANITINDA `"token":"..."` gibi DİNAMİK bir değer döner — bu değer HER test çalıştırmasında FARKLIDIR.', en: 'The login response RETURNS a DYNAMIC value like `"token":"..."` — this value is DIFFERENT on every test run.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Regular Expression Extractor bu değeri YAKALAR…', en: 'The Regular Expression Extractor CAPTURES…' }, detail: { tr: '`"token":"([^"]+)"` deseni, `Reference Name: authToken` altında bu değeri YAKALAR ve bir JMeter DEĞİŞKENİNE kaydeder.', en: 'The `"token":"([^"]+)"` pattern CAPTURES this value under `Reference Name: authToken` and saves it as a JMeter VARIABLE.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Sonraki istek bu değişkeni HEADER\'A koyar…', en: 'The next request injects the variable…' }, detail: { tr: 'Bir SONRAKİ istekte `Authorization: Bearer ${authToken}` header\'ı, bu YAKALANAN değeri otomatik olarak TAŞIR — elle kopyala-yapıştır GEREKMEZ.', en: 'The NEXT request\'s `Authorization: Bearer ${authToken}` header automatically CARRIES this captured value — no manual copy-paste NEEDED.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu adım ATLANIRSA zincir KOPAR…', en: 'Skip this step and the chain BREAKS…' }, detail: { tr: 'Bu "correlation" adımı ATLANIRSA, ikinci istek BOŞ veya ESKİ bir token ile gider ve 401 ile BAŞARISIZ olur — dinamik değerli her akışta ZORUNLUDUR.', en: 'SKIP this "correlation" step and the second request goes with an EMPTY or STALE token and FAILS with 401 — MANDATORY for any flow with dynamic values.' } },
  ],
}

const jmeterNonGuiCliStep = {
  type: 'step-animation',
  title: { tr: '-n -t -l -e -o Bayrakları Bir Load Testinin Hangi Aşamasını Kontrol Eder?', en: 'Which Phase of a Load Test Does Each of -n -t -l -e -o Control?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: '-n GUI\'yi TAMAMEN devre dışı bırakır…', en: '-n DISABLES the GUI entirely…' }, detail: { tr: '`-n` bayrağı Swing arayüzünü TAMAMEN devre dışı bırakır — TÜM CPU/bellek yük ÜRETMEYE ayrılır, ölçüm aracının KENDİSİ gürültü KATMAZ.', en: 'The `-n` flag DISABLES the Swing UI entirely — ALL CPU/memory goes to GENERATING load, the measurement tool ITSELF adds no noise.' } },
    { id: 2, icon: '2️⃣', label: { tr: '-t HANGİ test planının çalışacağını…', en: '-t specifies WHICH test plan runs…' }, detail: { tr: '`-t my_test.jmx`, GUI\'de İNŞA ettiğin test planını İŞARET eder — CLI bu dosyayı okuyup AYNEN GUI\'deki gibi ÇALIŞTIRIR.', en: '`-t my_test.jmx` POINTS to the test plan you BUILT in the GUI — the CLI reads this file and RUNS it EXACTLY as the GUI would.' } },
    { id: 3, icon: '3️⃣', label: { tr: '-l HAM sonuçları dosyaya YAZAR…', en: '-l WRITES raw results to a file…' }, detail: { tr: '`-l results.jtl`, her tek isteğin HAM sonucunu (yanıt süresi, status code) bir dosyaya YAZAR — bu, SONRAKİ analiz için TEMEL veridir.', en: '`-l results.jtl` WRITES the RAW result of every single request (response time, status code) to a file — this is the FOUNDATION data for LATER analysis.' } },
    { id: 4, icon: '4️⃣', label: { tr: '-e -o HAM veriyi görsel bir DASHBOARD\'a…', en: '-e -o turns the raw data into a…' }, detail: { tr: '`-e -o ./report`, o HAM `.jtl` dosyasını test BİTTİKTEN sonra etkileşimli bir HTML dashboard\'a ÇEVİRİR — `-o` klasörü BOŞ olmalıdır.', en: '`-e -o ./report` CONVERTS that RAW `.jtl` file into an interactive HTML dashboard AFTER the test finishes — the `-o` folder must be EMPTY.' } },
  ],
}

const jmeterUserDefinedVarsStep = {
  type: 'step-animation',
  title: { tr: 'CLI\'dan -J ile Geçilen Değer, GUI\'deki Değeri Neden Ezer?', en: 'Why Does a -J Value Passed From the CLI Override the GUI Value?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'User Defined Variables VARSAYILAN değer…', en: 'User Defined Variables define DEFAULT…' }, detail: { tr: '`BASE_URL`/`USERS`/`RAMPUP`/`DURATION`, Test Plan\'ın "User Defined Variables" bölümünde VARSAYILAN değerler olarak TANIMLANIR.', en: '`BASE_URL`/`USERS`/`RAMPUP`/`DURATION` are DEFINED as DEFAULT values in the Test Plan\'s "User Defined Variables" section.' } },
    { id: 2, icon: '2️⃣', label: { tr: '${USERS} gibi referanslar Thread Group\'a…', en: 'References like ${USERS} feed into…' }, detail: { tr: 'Thread Group\'taki `Number of Threads: ${USERS}` alanı, sabit bir sayı YERİNE bu DEĞİŞKENİ okur — test planı TEK dosya, ama davranışı DEĞİŞKEN.', en: 'The Thread Group\'s `Number of Threads: ${USERS}` field reads this VARIABLE INSTEAD of a hardcoded number — one test plan FILE, VARIABLE behavior.' } },
    { id: 3, icon: '3️⃣', label: { tr: '-JBASE_URL=... CLI\'dan değeri EZER…', en: '-JBASE_URL=... OVERRIDES the value…' }, detail: { tr: '`-JBASE_URL=https://staging.example.com`, GUI\'de tanımlı VARSAYILAN değeri komut satırından EZER — test planını AÇIP DÜZENLEMEDEN ortam değiştirilir.', en: '`-JBASE_URL=https://staging.example.com` OVERRIDES the GUI-defined default from the command line — you switch environments WITHOUT opening and editing the plan.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Bu, CI pipeline\'ında AYNI .jmx\'i…', en: 'This lets CI reuse the SAME .jmx…' }, detail: { tr: 'Bu mekanizma sayesinde CI pipeline\'ı AYNI `.jmx` dosyasını hem staging hem production için, SADECE `-J` bayraklarını DEĞİŞTİREREK kullanabilir.', en: 'Thanks to this mechanism, a CI pipeline can reuse the SAME `.jmx` file for both staging and production, just by CHANGING the `-J` flags.' } },
  ],
}

const jmeterJsr223GroovyStep = {
  type: 'step-animation',
  title: { tr: 'JSR223 Sampler İçindeki Groovy Kodu Diğer Request\'lere Veriyi Nasıl Aktarır?', en: 'How Does Groovy Code in a JSR223 Sampler Pass Data to Other Requests?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'UUID.randomUUID() HER çalıştırmada FARKLI…', en: 'UUID.randomUUID() Produces a DIFFERENT…' }, detail: { tr: '`UUID.randomUUID()` HER örnek/istek için FARKLI benzersiz bir kimlik ÜRETİR — sabit test verisiyle PARALEL testlerdeki çakışmayı ÖNLER.', en: '`UUID.randomUUID()` PRODUCES a different unique ID for EVERY sample/request — PREVENTS collisions in parallel tests that a fixed test value would cause.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'vars.put(...) JMeter DEĞİŞKENİ olarak SAKLAR…', en: 'vars.put(...) STORES it as a JMeter…' }, detail: { tr: '`vars.put("requestId", uuid)` bu değeri bir JMeter DEĞİŞKENİ olarak saklar — Regular Expression Extractor\'ın yaptığı gibi, ama sunucudan ÇEKMEK yerine SEN üretiyorsun.', en: '`vars.put("requestId", uuid)` stores this as a JMeter VARIABLE — like what a Regular Expression Extractor does, except YOU generate it instead of EXTRACTING it from the server.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'HMAC-SHA256 imzası KARMAŞIK mantık örneğidir…', en: 'The HMAC-SHA256 signature is an example…' }, detail: { tr: 'HMAC-SHA256 imza üretimi, JMeter\'in yerleşik fonksiyonlarıyla YAPILAMAYACAK KARMAŞIK bir mantığın Groovy\'de nasıl ÇÖZÜLDÜĞÜNÜ gösterir.', en: 'The HMAC-SHA256 signature generation shows how COMPLEX logic that JMeter\'s built-in functions CANNOT do is SOLVED in Groovy.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Groovy DERLENİR ve ÖNBELLEĞE alınır…', en: 'Groovy is COMPILED and CACHED…' }, detail: { tr: 'JSR223+Groovy, eski BeanShell sampler\'ından daha HIZLIDIR çünkü kod her çalıştırmada YENİDEN yorumlanmaz, DERLENİP ÖNBELLEĞE alınır.', en: 'JSR223+Groovy is FASTER than the old BeanShell sampler because the code is NOT re-interpreted on every run — it is COMPILED and CACHED.' } },
  ],
}

const jmeterBuiltinFunctionsStep = {
  type: 'step-animation',
  title: { tr: '${__threadNum} ve ${__Random(...)} Aynı Anda Neden Farklı Değerler Üretir?', en: 'Why Do ${__threadNum} and ${__Random(...)} Produce Different Values Simultaneously?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: '${__functionName()} sözdizimi HER alanda…', en: 'The ${__functionName()} syntax works…' }, detail: { tr: '`${__functionName()}` sözdizimi, JMeter\'in HERHANGİ bir metin ALANINDA (URL, body, header) çalışan yerleşik bir fonksiyon ÇAĞIRMA yöntemidir.', en: 'The `${__functionName()}` syntax is how JMeter CALLS a built-in function inside ANY text FIELD (URL, body, header).' } },
    { id: 2, icon: '2️⃣', label: { tr: '${__threadNum} HER sanal kullanıcı için SABİT…', en: '${__threadNum} stays FIXED per virtual…' }, detail: { tr: '`${__threadNum}` HER sanal kullanıcı İÇİN sabittir (kullanıcı 1 hep 1 görür) ama kullanıcılar ARASINDA farklıdır — bu, kullanıcı BAŞINA benzersiz veri üretir.', en: '`${__threadNum}` stays FIXED per virtual user (user 1 always sees 1) but DIFFERS between users — this produces per-user unique data.' } },
    { id: 3, icon: '3️⃣', label: { tr: '${__Random(1,1000)} HER çağrıda YENİDEN…', en: '${__Random(1,1000)} re-evaluates on…' }, detail: { tr: '`${__Random(1,1000)}` ise HER çağrıldığında YENİDEN hesaplanır — aynı kullanıcı bile art arda İKİ farklı rastgele sayı GÖREBİLİR.', en: '`${__Random(1,1000)}` RE-EVALUATES on every call — even the same user can see TWO different random numbers back to back.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'İkisi BİRLEŞTİRİLİNCE benzersiz kullanıcı verisi…', en: 'Combined, they produce unique per-user…' }, detail: { tr: '`user_${__threadNum}_${__Random(100,999)}` gibi bir kombinasyon, HEM kullanıcı bazında TUTARLI HEM de çakışma RİSKİ düşük benzersiz veri üretir.', en: 'A combination like `user_${__threadNum}_${__Random(100,999)}` produces data that is BOTH per-user CONSISTENT and low-collision-RISK unique.' } },
  ],
}

const jmeterDistributedTestingStep = {
  type: 'step-animation',
  title: { tr: 'Bir Controller ve Birden Fazla Worker Nasıl Tek Bir Testi Paylaşır?', en: 'How Do One Controller and Multiple Workers Share a Single Test?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'remote_hosts Controller\'a HANGİ makineleri…', en: 'remote_hosts tells the Controller WHICH…' }, detail: { tr: '`jmeter.properties`\'teki `remote_hosts=192.168.1.101,...` satırı, Controller\'a KOMUTA edeceği worker makinelerin IP\'lerini SÖYLER.', en: 'The `remote_hosts=192.168.1.101,...` line in `jmeter.properties` TELLS the Controller which worker machines it will COMMAND.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'jmeter-server HER worker\'da AYRI çalışır…', en: 'jmeter-server runs SEPARATELY on each…' }, detail: { tr: 'HER worker makinede `jmeter-server` ÇALIŞTIRILIR — bu, o makineyi Controller\'dan gelen KOMUTLARI dinleyen bir RMI sunucusuna ÇEVİRİR.', en: '`jmeter-server` is RUN on EACH worker machine — this TURNS that machine into an RMI server LISTENING for commands from the Controller.' } },
    { id: 3, icon: '3️⃣', label: { tr: '-r TÜM worker\'lara, -R SEÇİLİ olanlara…', en: '-r targets ALL workers, -R targets…' }, detail: { tr: '`-r` bayrağı TANIMLI TÜM worker\'larda testi BAŞLATIR; `-R IP1,IP2` ise SADECE belirtilen IP\'lerde çalıştırır — kısmi bir yük dağılımı İÇİN kullanışlıdır.', en: 'The `-r` flag STARTS the test on ALL defined workers; `-R IP1,IP2` runs it ONLY on the specified IPs — useful for a PARTIAL load distribution.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Toplam kullanıcı sayısı worker sayısıyla ÇARPILIR…', en: 'Total user count MULTIPLIES by worker…' }, detail: { tr: 'Thread Group\'ta 100 kullanıcı tanımlıysa ve 5 worker VARSA, GERÇEK toplam sanal kullanıcı sayısı 500\'DÜR — bu ÇARPMA etkisini unutmak testi YANLIŞ boyutlandırır.', en: 'If the Thread Group defines 100 users and there are 5 workers, the ACTUAL total virtual user count is 500 — forgetting this MULTIPLICATION effect MIS-sizes the test.' } },
  ],
}

const jmeterCicdGithubActionsStep = {
  type: 'step-animation',
  title: { tr: 'GitHub Actions Workflow\'u JMeter\'i Otomatik Kalite Kapısına Nasıl Çevirir?', en: 'How Does the GitHub Actions Workflow Turn JMeter Into an Automatic Quality Gate?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'on: push + schedule İKİ TETİKLEYİCİ tanımlar…', en: 'on: push + schedule define TWO…' }, detail: { tr: '`on: push` + `schedule: cron` İKİ AYRI tetikleyici tanımlar — HER main push\'unda VE her Pazartesi 6\'da OTOMATİK olarak load test ÇALIŞIR.', en: '`on: push` + `schedule: cron` define TWO SEPARATE triggers — the load test runs AUTOMATICALLY on every main push AND every Monday at 6am.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'setup-java + wget JMeter\'i sıfırdan İNDİRİR…', en: 'setup-java + wget download JMeter…' }, detail: { tr: '`setup-java` ile Java kurulur, `wget` ile JMeter tarball\'ı İNDİRİLİR — bu, her CI koşumunun SIFIRDAN, HER ZAMAN aynı sürümle başladığı anlamına GELİR.', en: '`setup-java` installs Java, `wget` DOWNLOADS the JMeter tarball — meaning every CI run starts FROM SCRATCH, ALWAYS with the same version.' } },
    { id: 3, icon: '3️⃣', label: { tr: '${{ secrets.STAGING_URL }} gizli bilgiyi KOD DIŞI…', en: '${{ secrets.STAGING_URL }} keeps secrets…' }, detail: { tr: '`-JBASE_URL=${{ secrets.STAGING_URL }}`, staging URL\'sini GitHub Secrets\'tan okur — hassas bir adres KOD İÇİNE hardcode EDİLMEZ.', en: '`-JBASE_URL=${{ secrets.STAGING_URL }}` reads the staging URL from GitHub Secrets — a sensitive address is NEVER hardcoded INTO the code.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Check Error Rate adımı pipeline\'ı BAŞARISIZ yapabilir…', en: 'The Check Error Rate step can FAIL…' }, detail: { tr: 'Son adım `.jtl` dosyasından hata oranını OKUR ve %1\'i AŞARSA `exit 1` ile pipeline\'ı KIRAR — bu, performans regresyonunu MERGE\'DEN önce YAKALAR.', en: 'The final step READS the error rate from the `.jtl` file and BREAKS the pipeline with `exit 1` if it EXCEEDS 1% — this CATCHES a performance regression BEFORE merge.' } },
  ],
}

const jmeterBackendListenerStep = {
  type: 'step-animation',
  title: { tr: 'Backend Listener Bir Testin Sonucunu Neden Beklemeden Grafana\'ya Akıtır?', en: 'Why Does a Backend Listener Stream Results to Grafana Without Waiting for the Test to Finish?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Backend Listener HER örneği ANINDA gönderir…', en: 'The Backend Listener sends every sample…' }, detail: { tr: 'Normal bir listener sonuçları BELLEKTE/DİSKTE tutarken, `InfluxdbBackendListenerClient` HER örneği (sample) OLUŞTUĞU anda InfluxDB\'ye GÖNDERİR.', en: 'While a normal listener holds results in MEMORY/DISK, `InfluxdbBackendListenerClient` SENDS every sample to InfluxDB the MOMENT it is created.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'influxdbUrl + measurement VERİNİN NEREYE…', en: 'influxdbUrl + measurement decide WHERE…' }, detail: { tr: '`influxdbUrl` + `measurement: jmeter` ayarları, verinin HANGİ veritabanına ve HANGİ ölçüm adı altına YAZILACAĞINI belirler.', en: '`influxdbUrl` + `measurement: jmeter` settings decide WHICH database and WHICH measurement name the data gets WRITTEN under.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Grafana AYNI veritabanını SORGULAR…', en: 'Grafana QUERIES that SAME database…' }, detail: { tr: 'Grafana\'da eklenen InfluxDB data source AYNI veritabanını SORGULAR — dashboard ID 5496 içe aktarılınca hazır RPS/hata/gecikme GRAFİKLERİ görünür.', en: 'The InfluxDB data source added in Grafana QUERIES that SAME database — importing dashboard ID 5496 shows ready-made RPS/error/latency GRAPHS.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Sonuç: test HÂLÂ çalışırken CANLI izleme…', en: 'Result: LIVE monitoring while the test…' }, detail: { tr: 'Sonuç: test HÂLÂ çalışırken bile canlı throughput/hata oranı İZLENEBİLİR — HTML raporunu test bitene kadar BEKLEMEK gerekmez.', en: 'Result: LIVE throughput/error rate can be MONITORED while the test is STILL running — no need to WAIT for the test to finish for the HTML report.' } },
  ],
}

// ─── Dalga 16b film sabitleri (video-scene — EN + TR paylaşımlı) ─────────────
// Spesifikasyon kalıbı: Documents/video-rollout-plan.md §2 · CLAUDE.md §9.5

// 🎯 Giriş — bir sanal kullanıcının Thread Group'tan Listener'a yolculuğu
const jmeterVirtualUserJourneyFilm = {
  type: 'video-scene',
  id: 'jmeter-virtual-user-journey-film',
  title: {
    tr: '🎬 Bir Sanal Kullanıcının Yolculuğu: Thread Group\'tan Listener\'a',
    en: '🎬 The Journey of a Virtual User: From Thread Group to Listener',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'threadgroup', emoji: '👥', label: { tr: 'Thread Group', en: 'Thread Group' }, color: '#8b5cf6' },
    { id: 'vuser',       emoji: '🧍', label: { tr: 'Sanal Kullanıcı', en: 'Virtual User' },  color: '#0ea5e9' },
    { id: 'sampler',     emoji: '📡', label: { tr: 'HTTP Sampler',   en: 'HTTP Sampler' },   color: '#f59e0b' },
    { id: 'server',      emoji: '🖥️', label: { tr: 'Sunucu',        en: 'Server' },          color: '#22c55e' },
    { id: 'assertion',   emoji: '🔍', label: { tr: 'Assertion',     en: 'Assertion' },       color: '#6366f1' },
    { id: 'listener',    emoji: '📊', label: { tr: 'Listener',      en: 'Listener' },        color: '#10b981' },
    { id: 'ghost',       emoji: '👻', label: { tr: 'Assertion Fail', en: 'Assertion Fail' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir JMeter testi çalıştığında, ekranda tek bir yeşil ▶ tuşu görürsün — ama arkasında Thread Group\'tan Listener\'a kadar giden tam bir zincir vardır. Bu filmde tek bir sanal kullanıcının bu zinciri nasıl geçtiğini adım adım izleyeceksin.',
        en: 'When a JMeter test runs, you see one green ▶ button on screen — but behind it lies a full chain from Thread Group to Listener. In this film you will watch one virtual user pass through that chain step by step.',
      },
      code: { tr: `Number of Threads = 10`, en: `Number of Threads = 10` },
      positions: { threadgroup: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Thread Group, "Number of Threads" değerine göre gerçek bir JVM thread\'i doğurur. Bu thread, tek bir sanal kullanıcıyı temsil eder — Java\'da yeni bir Thread nesnesi başlatmak gibi düşün.',
        en: 'Step 1 — Thread Group spawns a real JVM thread based on "Number of Threads". This thread represents one virtual user — think of it like starting a new Thread object in Java.',
      },
      code: { tr: `new Thread(virtualUser).start()`, en: `new Thread(virtualUser).start()` },
      positions: {
        threadgroup: { x: 16, y: 50, opacity: 0.6, scale: 0.9 },
        vuser: { x: 40, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'threadgroup', to: 'vuser' }],
    },
    {
      caption: {
        tr: 'Adım 2 — Sanal kullanıcı, kendi sırasındaki HTTP Request Sampler\'a ulaşır. Sampler, gerçek bir HTTP isteği kurar — method, path, body — ve bunu gerçekten gönderir.',
        en: 'Step 2 — The virtual user reaches its HTTP Request Sampler. The Sampler builds a real HTTP request — method, path, body — and actually sends it.',
      },
      code: { tr: `GET /api/posts`, en: `GET /api/posts` },
      positions: {
        vuser: { x: 20, y: 50, opacity: 0.6, scale: 0.9 },
        sampler: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'vuser', to: 'sampler', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — İstek gerçekten ağ üzerinden sunucuya gider ve bir yanıt döner. Bu, Selenium\'daki tek bir tarayıcı tıklaması gibi değil — burada aynı anda binlerce kopyası paralel çalışabilir.',
        en: 'Step 3 — The request actually travels over the network to the server and a response comes back. Unlike a single Selenium browser click, thousands of copies of this can run in parallel at the same time.',
      },
      code: { tr: `200 OK  { "posts": [...] }`, en: `200 OK  { "posts": [...] }` },
      positions: {
        sampler: { x: 24, y: 50, opacity: 0.6, scale: 0.9 },
        server: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'sampler', to: 'server', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — Assertion, dönen yanıtı kontrol eder: durum kodu 200 mü? Body beklenen metni içeriyor mu? Assertion olmadan JMeter yalnızca durum koduna bakar: 4xx ve 5xx yanıtlarını kendiliğinden FAIL sayar, ama 200 ile dönen bir hata sayfası PASS görünür.',
        en: 'Step 4 — The Assertion checks the returned response: is the status code 200? Does the body contain the expected text? Without an assertion, JMeter only looks at the status code: it fails 4xx and 5xx responses on its own, but an error page returned with 200 shows as PASS.',
      },
      code: { tr: `Response Code == 200 ?`, en: `Response Code == 200 ?` },
      positions: {
        server: { x: 26, y: 50, opacity: 0.6, scale: 0.9 },
        assertion: { x: 54, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'server', to: 'assertion' }],
    },
    {
      caption: {
        tr: 'Adım 5 — Sonuç Listener\'a akar: yanıt süresi, durum kodu ve pass/fail bilgisi Aggregate Report\'a bir satır olarak eklenir. 100 kullanıcı × 10 istek çalıştırırsan, bu zincir 1.000 kez tekrar eder.',
        en: 'Step 5 — The result flows into the Listener: response time, status code, and pass/fail get added as one row in the Aggregate Report. Run 100 users × 10 requests, and this chain repeats 1,000 times.',
      },
      code: { tr: `Aggregate Report += 1 satır`, en: `Aggregate Report += 1 row` },
      positions: {
        assertion: { x: 28, y: 50, opacity: 0.6, scale: 0.9 },
        listener: { x: 56, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'assertion', to: 'listener', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — Assertion\'sız bir test hayal et: sunucu 200 OK ile birlikte "Bir hata oluştu" sayfası dönse JMeter bunu PASS sayar, çünkü body\'yi hiç kimse kontrol etmedi. Assertion eklemek, sessiz bir production hatasını erken yakalamakla aynı şeydir.',
        en: 'Final (the contrast) — imagine a test with no Assertion: if the server returns 200 OK with a "Something went wrong" page, JMeter marks it PASS, because nobody checked the body. Adding an Assertion is the difference between catching a production failure early and shipping it silently.',
      },
      positions: {
        server: { x: 24, y: 30, scale: 0.9 },
        assertion: { x: 48, y: 50, scale: 1.0, opacity: 0.4 },
        ghost: { x: 72, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'server', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 📦 Installation — JDK kontrolü + zip çıkarma + ilk GUI başlatma akışı
const jmeterJdkLaunchFilm = {
  type: 'video-scene',
  id: 'jmeter-jdk-launch-film',
  title: {
    tr: '🎬 java -version\'dan Yeşil ▶ Tuşuna: JMeter Neden Kurulum Sihirbazı İstemiyor?',
    en: '🎬 From java -version to the Green ▶: Why JMeter Skips the Installer Wizard',
  },
  xpReward: 11,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'jdkcheck', emoji: '☕', label: { tr: 'java -version', en: 'java -version' }, color: '#0ea5e9' },
    { id: 'zip', emoji: '📦', label: { tr: 'apache-jmeter-5.6.zip', en: 'apache-jmeter-5.6.zip' }, color: '#f59e0b' },
    { id: 'extract', emoji: '🗂️', label: { tr: 'Çıkarılmış klasör', en: 'Extracted folder' }, color: '#8b5cf6' },
    { id: 'gui', emoji: '🖥️', label: { tr: 'JMeter GUI', en: 'JMeter GUI' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'JDK eksik → başlamıyor', en: 'Missing JDK → won\'t start' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'JMeter\'ı indirdiğinde bir kurulum sihirbazı GÖRMEZSİN — sadece bir .zip dosyası. Peki bir "installer" olmadan bu araç nasıl çalışır hale gelir?',
        en: 'When you download JMeter you see NO installer wizard — just a .zip file. So how does this tool become runnable without one?',
      },
      positions: { jdkcheck: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Önce `java -version` çalıştırılır: JMeter\'ın kendisi Java ile yazılmıştır, bu yüzden JVM olmadan HİÇ çalışamaz.',
        en: 'Step 1 — First `java -version` runs: JMeter itself is written in Java, so it cannot run AT ALL without a JVM.',
      },
      code: { tr: `java -version\n# openjdk version "17.0.9"`, en: `java -version\n# openjdk version "17.0.9"` },
      positions: { jdkcheck: { x: 22, y: 40, scale: 1.15, pulse: true }, zip: { x: 55, y: 55, scale: 1.0, opacity: 0.4 } },
    },
    {
      caption: {
        tr: 'Adım 2 — JDK doğrulandıktan sonra .zip dosyası bir klasöre çıkarılır — kayıt defteri değişikliği, sistem servisi YOKTUR, sadece düz bir dizin.',
        en: 'Step 2 — Once the JDK is confirmed, the .zip is extracted to a folder — no registry changes, no system service, just a plain directory.',
      },
      positions: { jdkcheck: { x: 18, y: 30, opacity: 0.4, scale: 0.85 }, zip: { x: 45, y: 50, scale: 1.1 }, extract: { x: 68, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'zip', to: 'extract', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — `jmeter.bat`/`jmeter.sh` çalıştırılır: bu script aslında arka planda `java -jar ApacheJMeter.jar` komutunu tetikler — GUI, bir JVM process\'inden ibarettir.',
        en: 'Step 3 — `jmeter.bat`/`jmeter.sh` runs: this script actually triggers `java -jar ApacheJMeter.jar` under the hood — the GUI is just a JVM process.',
      },
      code: { tr: `./jmeter.sh\n# → java -jar ApacheJMeter.jar`, en: `./jmeter.sh\n# → java -jar ApacheJMeter.jar` },
      positions: { extract: { x: 20, y: 40, opacity: 0.4, scale: 0.85 }, gui: { x: 55, y: 55, scale: 1.25, pulse: true } },
      beams: [{ from: 'extract', to: 'gui', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — CI runner\'da JDK kurulu değilse ya da PATH\'te yoksa, `jmeter -n -t plan.jmx` sessizce ya da anlaşılmaz bir Java hatasıyla başarısız olur — sorun test planında değil, JVM\'in kendisindedir.',
        en: 'Final (the contrast) — if the CI runner has no JDK or it\'s not on PATH, `jmeter -n -t plan.jmx` fails silently or with a confusing Java error — the problem isn\'t the test plan, it\'s the JVM itself.',
      },
      positions: { gui: { x: 22, y: 40, opacity: 0.4, scale: 0.85 }, ghost: { x: 60, y: 55, scale: 1.25, pulse: true } },
      beams: [{ from: 'gui', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 📚 Core Concepts — CSV Data Set Config: konum (kim görür) ile Sharing Mode (kim hangi satırı alır) ayrımı.
// JMeter davranışı: Sharing Mode varsayılanı "All threads"tir ve o kipte dosya tek bir senkronize
// okuyucudan dağıtılır. "Herkes aynı satırı okur" durumu YALNIZCA "Current thread" kipinde oluşur.
const jmeterCsvScopeFilm = {
  type: 'video-scene',
  id: 'jmeter-csv-scope-film',
  title: {
    tr: '🎬 Sharing Mode Yanlış Seçilirse: 500 Kullanıcı, TEK Satır',
    en: '🎬 The Wrong Sharing Mode: 500 Users, ONE Row',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'threadgroup', emoji: '👥', label: { tr: '500 thread', en: '500 threads' }, color: '#0ea5e9' },
    { id: 'file', emoji: '📄', label: { tr: 'users.csv', en: 'users.csv' }, color: '#f59e0b' },
    { id: 'config', emoji: '⚙️', label: { tr: 'CSV Data Set Config', en: 'CSV Data Set Config' }, color: '#8b5cf6' },
    { id: 'shared', emoji: '🔁', label: { tr: 'All threads', en: 'All threads' }, color: '#22c55e' },
    { id: 'own', emoji: '📑', label: { tr: 'Current thread', en: 'Current thread' }, color: '#f97316' },
    { id: 'sampler', emoji: '📡', label: { tr: 'POST /login', en: 'POST /login' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Hepsi AYNI satır', en: 'All on the SAME row' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '`users.csv` içinde 500 hesap var, Thread Group 500 sanal kullanıcı çalıştırıyor. Kimin hangi satırı okuyacağına ne karar verir: config\'in ağaçtaki yeri mi, yoksa içindeki tek bir açılır liste mi?',
        en: '`users.csv` holds 500 accounts and the Thread Group runs 500 virtual users. What decides who reads which row: where the config sits in the tree, or a single dropdown inside it?',
      },
      positions: { threadgroup: { x: 28, y: 50, scale: 1.1 }, file: { x: 72, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Konum yalnızca GÖRÜNÜRLÜĞÜ belirler: config Thread Group\'un içindeyse `${username}` o grubun sampler\'larında tanımlıdır, Test Plan kökündeyse bütün gruplarda. Java\'da metot içindeki değişken ile sınıf seviyesindeki alan arasındaki fark gibi. Satırın KİME gideceğini konum belirlemez.',
        en: 'Step 1 — Position decides VISIBILITY only: inside a Thread Group, `${username}` is defined for that group\'s samplers; at the Test Plan root, for every group. Like a method-local variable versus a class-level field in Java. Position does not decide WHO gets which row.',
      },
      positions: { threadgroup: { x: 22, y: 68, scale: 0.95 }, config: { x: 50, y: 30, scale: 1.2, pulse: true }, sampler: { x: 78, y: 68, scale: 1.0 } },
      beams: [{ from: 'threadgroup', to: 'config' }, { from: 'config', to: 'sampler', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 2 — Satırı kimin alacağını `Sharing Mode` belirler. Varsayılan `All threads`: dosya BİR kez açılır ve her thread, iterasyonun başında SIRADAKİ satırı alır. Java\'da tek bir Iterator\'ı paylaşan thread\'lerin `synchronized` bir blokta sırayla `next()` çağırması gibi.',
        en: 'Step 2 — `Sharing Mode` decides who gets which row. The default is `All threads`: the file is opened ONCE and each thread takes the NEXT row at the start of its iteration. Like threads sharing one Iterator in Java and calling `next()` in turn inside a `synchronized` block.',
      },
      code: { tr: `Sharing Mode: All threads   # varsayılan\n# 500 thread → 500 FARKLI satır`, en: `Sharing Mode: All threads   # the default\n# 500 threads → 500 DIFFERENT rows` },
      positions: { file: { x: 20, y: 32, scale: 0.95 }, shared: { x: 50, y: 62, scale: 1.2, pulse: true }, threadgroup: { x: 80, y: 32, scale: 1.0 } },
      beams: [{ from: 'file', to: 'shared', color: '#f59e0b' }, { from: 'shared', to: 'threadgroup', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Biri "her kullanıcının kendi verisi olsun" diye `Current thread` seçer. Ad kulağa doğru gelir, ama anlamı şudur: her thread dosyayı KENDİSİ açar. 500 ayrı okuyucunun hepsi 1. satırdan başlar.',
        en: 'Step 3 — Someone picks `Current thread` so that "each user has its own data". The name sounds right, but it means every thread opens the file ITSELF. All 500 separate readers start at row 1.',
      },
      code: { tr: `Sharing Mode: Current thread\n# 1. iterasyon → 500 thread, hepsi 1. satır`, en: `Sharing Mode: Current thread\n# iteration 1 → 500 threads, all on row 1` },
      positions: { file: { x: 20, y: 32, scale: 0.95, opacity: 0.6 }, own: { x: 50, y: 62, scale: 1.2, pulse: true }, threadgroup: { x: 80, y: 32, scale: 1.0 } },
      beams: [{ from: 'file', to: 'own', color: '#f59e0b' }, { from: 'own', to: 'threadgroup', color: '#f97316' }],
    },
    {
      caption: {
        tr: 'Adım 4 (hayalet) — 500 sanal kullanıcı aynı anda AYNI hesapla login olur. Sunucu 500 kullanıcının yükünü değil, tek hesabın 500 kopyasını görür: cache hep sıcaktır ve farklı kullanıcıların satırları arasındaki row-locking çekişmesi hiç oluşmaz. Rapor yeşildir ama ölçülen şey production değildir.',
        en: 'Step 4 (the ghost) — 500 virtual users log in at once with the SAME account. The server sees 500 copies of one account, not the load of 500 users: the cache stays warm and row-locking contention between different users\' rows never happens. The report is green, but what it measured is not production.',
      },
      positions: { own: { x: 22, y: 28, scale: 0.9, opacity: 0.5 }, sampler: { x: 42, y: 52, scale: 1.05 }, ghost: { x: 66, y: 74, scale: 1.25, pulse: true } },
      beams: [{ from: 'own', to: 'sampler', color: '#f97316' }, { from: 'sampler', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Ders — `Sharing Mode`u `All threads`te bırak; config\'in yerini yalnızca değişkeni KİMİN göreceğine göre seç. Doğrulamak için tahmin etme, bak: ilk iterasyonda View Results Tree\'deki request body\'lerinde FARKLI `username` değerleri görmelisin.',
        en: 'The lesson — leave `Sharing Mode` on `All threads`, and choose the config\'s position only by WHO should see the variable. To verify, do not guess, look: in the first iteration the request bodies in View Results Tree must show DIFFERENT `username` values.',
      },
      positions: { ghost: { x: 24, y: 30, scale: 0.9, opacity: 0.4 }, shared: { x: 50, y: 62, scale: 1.15, pulse: true }, sampler: { x: 78, y: 30, scale: 1.05 } },
      beams: [{ from: 'shared', to: 'sampler', color: '#22c55e' }],
    },
  ],
}

// 🚀 Advanced — Regular Expression Extractor ile dinamik token zinciri
const jmeterTokenExtractionFilm = {
  type: 'video-scene',
  id: 'jmeter-token-extraction-film',
  title: {
    tr: '🎬 Extractor Olmadan: 500 Kullanıcı, İlk İstekten Sonra Sessizce FAIL',
    en: '🎬 Without an Extractor: 500 Users, Silently Failing After Request 1',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'login', emoji: '🔑', label: { tr: 'POST /login', en: 'POST /login' }, color: '#0ea5e9' },
    { id: 'response', emoji: '📨', label: { tr: 'Response: { token: "..." }', en: 'Response: { token: "..." }' }, color: '#f59e0b' },
    { id: 'extractor', emoji: '🔍', label: { tr: 'Regex/JSON Extractor', en: 'Regex/JSON Extractor' }, color: '#8b5cf6' },
    { id: 'variable', emoji: '📦', label: { tr: '${authToken}', en: '${authToken}' }, color: '#22c55e' },
    { id: 'next', emoji: '📡', label: { tr: 'GET /profile (Authorization Header)', en: 'GET /profile (Authorization Header)' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Extractor YOKSA: boş/eski token', en: 'Without extractor: stale/empty token' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '500 sanal kullanıcı önce login olup, sonra kendi profil sayfasını istiyor. Ama /profile isteği, /login\'in döndürdüğü bir token\'a İHTİYAÇ duyuyor — bu token JMeter\'a nasıl "aktarılır"?',
        en: '500 virtual users log in first, then request their profile page. But the /profile request NEEDS a token returned by /login — how does that token get "passed along" in JMeter?',
      },
      positions: { login: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — POST /login isteği gönderilir ve sunucu bir JSON gövdesinde bir token döner: `{ "token": "eyJhbGci..." }`. Bu token HER kullanıcı için FARKLIDIR.',
        en: 'Step 1 — POST /login is sent and the server returns a token in a JSON body: `{ "token": "eyJhbGci..." }`. This token is DIFFERENT for every user.',
      },
      code: { tr: `POST /login\n→ { "token": "eyJhbGci...user42" }`, en: `POST /login\n→ { "token": "eyJhbGci...user42" }` },
      positions: { login: { x: 20, y: 40, scale: 1.0 }, response: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'login', to: 'response', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 2 — JSON Extractor (ya da Regular Expression Extractor), bu response body\'sini ayrıştırır ve `token` alanını yakalar — bu, response\'a "bak ve şunu al" demektir.',
        en: 'Step 2 — a JSON Extractor (or Regular Expression Extractor) parses this response body and captures the `token` field — it means "look at the response and grab this".',
      },
      code: { tr: `JSON Extractor:\n  Variable name: authToken\n  JSON Path: $.token`, en: `JSON Extractor:\n  Variable name: authToken\n  JSON Path: $.token` },
      positions: { response: { x: 22, y: 40, scale: 0.95 }, extractor: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'response', to: 'extractor', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Yakalanan değer, `${authToken}` adında bir JMeter DEĞİŞKENİNE yazılır — bu, tıpkı bir HTTP response\'undan bir alanı okuyup Java\'da bir local değişkene atamak gibidir.',
        en: 'Step 3 — the captured value is written into a JMeter VARIABLE named `${authToken}` — just like reading a field from an HTTP response and assigning it to a local variable in Java.',
      },
      positions: { extractor: { x: 22, y: 40, scale: 0.95 }, variable: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'extractor', to: 'variable', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — GET /profile isteği, Authorization header\'ında `Bearer ${authToken}` kullanır — her sanal kullanıcı KENDİ token\'ıyla profil isteği atar, doğru kullanıcının verisini görür.',
        en: 'Step 4 — the GET /profile request uses `Bearer ${authToken}` in its Authorization header — each virtual user requests the profile with its OWN token, seeing the correct user\'s data.',
      },
      code: { tr: `Authorization: Bearer \${authToken}`, en: `Authorization: Bearer \${authToken}` },
      positions: { variable: { x: 22, y: 40, scale: 0.95 }, next: { x: 62, y: 55, scale: 1.25, pulse: true } },
      beams: [{ from: 'variable', to: 'next', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — Extractor eklenmezse, `${authToken}` HİÇ tanımlanmaz — Authorization header\'ı boş ya da literal `${authToken}` metnini gönderir. Sunucu 401 döner, ama bunu kimse fark etmez çünkü Assertion da yoksa test yine "PASS" görünür.',
        en: 'Final (the contrast) — without the extractor, `${authToken}` is NEVER defined — the Authorization header sends an empty value or the literal text `${authToken}`. The server returns 401, but nobody notices because without an Assertion too, the test still shows "PASS".',
      },
      positions: { next: { x: 22, y: 40, scale: 0.9, opacity: 0.5 }, ghost: { x: 60, y: 55, scale: 1.3, pulse: true } },
      beams: [{ from: 'next', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

// 🛠️ Real World — flash-sale yük testinde HikariCP havuzu tükenmesi
const jmeterConnectionPoolFilm = {
  type: 'video-scene',
  id: 'jmeter-connection-pool-film',
  title: {
    tr: '🎬 Flaş İndirim Öncesi: P99 14.000ms\'den 1.800ms\'e Nasıl İndi?',
    en: '🎬 Before the Flash Sale: How P99 Dropped From 14,000ms to 1,800ms',
  },
  xpReward: 14,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'campaign', emoji: '📧', label: { tr: '200.000 e-posta gönderilecek', en: '200,000 emails about to send' }, color: '#8b5cf6' },
    { id: 'loadtest', emoji: '⚡', label: { tr: '500 kullanıcı, 60sn ramp-up', en: '500 users, 60s ramp-up' }, color: '#0ea5e9' },
    { id: 'pool', emoji: '🏊', label: { tr: 'HikariCP Pool (boyut: 10)', en: 'HikariCP Pool (size: 10)' }, color: '#f59e0b' },
    { id: 'ghost', emoji: '👻', label: { tr: 'P99 = 14.000ms, %12 hata', en: 'P99 = 14,000ms, 12% errors' }, color: '#ef4444' },
    { id: 'fixed', emoji: '✅', label: { tr: 'Pool: 50 + Redis cache', en: 'Pool: 50 + Redis cache' }, color: '#22c55e' },
    { id: 'result', emoji: '🎉', label: { tr: 'P99 = 1.800ms, %0.2 hata', en: 'P99 = 1,800ms, 0.2% errors' }, color: '#10b981' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Pazarlama, 200.000 aboneye flaş indirim e-postası gönderecek — ilk 10 dakikada 2.000 tıklama bekleniyor. QA\'ya soruluyor: "checkout bu yükü kaldırır mı?" Selenium testleri zaten yeşilken bu soru neden hâlâ açık?',
        en: 'Marketing is about to send a flash-sale email to 200,000 subscribers — 2,000 clicks expected in the first 10 minutes. QA is asked: "will checkout survive this?" Why is this question still open when Selenium tests are already green?',
      },
      positions: { campaign: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Selenium/pytest TEK bir kullanıcıyla çalışır; 500 EŞ ZAMANLI kullanıcıyı hiç simüle etmez. Bu yüzden JMeter ile 500 kullanıcı, 60 saniyelik ramp-up ile yük testi kurulur.',
        en: 'Step 1 — Selenium/pytest run with ONE user; they never simulate 500 CONCURRENT users. So a JMeter load test is set up: 500 users, 60-second ramp-up.',
      },
      code: { tr: `jmeter -n -t flashsale.jmx -l results.jtl -Jusers=500 -Jrampup=60`, en: `jmeter -n -t flashsale.jmx -l results.jtl -Jusers=500 -Jrampup=60` },
      positions: { campaign: { x: 20, y: 40, scale: 0.95 }, loadtest: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'campaign', to: 'loadtest', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 2 (hayalet) — İlk koşum: Aggregate Report P99 = 14.000ms ve %12 hata gösterir. Kök neden: Spring Boot\'un HikariCP bağlantı havuzu sadece 10 boyutunda — 500 eş zamanlı istek bu havuzu TÜKETİYOR.',
        en: 'Step 2 (the ghost) — first run: the Aggregate Report shows P99 = 14,000ms and 12% errors. Root cause: Spring Boot\'s HikariCP connection pool is sized only 10 — 500 concurrent requests EXHAUST it.',
      },
      code: { tr: `# Aggregate Report:\n# P99: 14000ms | Error %: 12`, en: `# Aggregate Report:\n# P99: 14000ms | Error %: 12` },
      positions: { loadtest: { x: 20, y: 40, scale: 0.95 }, pool: { x: 48, y: 55, scale: 1.15 }, ghost: { x: 74, y: 50, scale: 1.25, pulse: true } },
      beams: [{ from: 'loadtest', to: 'pool' }, { from: 'pool', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Sadece Selenium yeşil olsaydı bu darboğaz HİÇ görülmezdi, çünkü Selenium tek bağlantı kullanır, havuzu asla tüketmez. Bu, JMeter\'ın Selenium\'un GÖREMEDİĞİ bir sınıf hatayı yakaladığı andır.',
        en: 'Step 3 — if only Selenium were green, this bottleneck would NEVER surface, because Selenium uses a single connection and never exhausts the pool. This is the moment JMeter catches a class of bug Selenium CANNOT see.',
      },
      positions: { ghost: { x: 30, y: 50, scale: 1.1 }, pool: { x: 58, y: 55, scale: 1.0, opacity: 0.5 } },
    },
    {
      caption: {
        tr: 'Adım 4 (düzeltme) — HikariCP pool boyutu 50\'ye çıkarılır VE her istekte veritabanına giden fiyat sorgusunun önüne bir Redis cache eklenir — veritabanı yükü kaynağında azaltılır.',
        en: 'Step 4 (the fix) — HikariCP pool size is increased to 50 AND a Redis cache is added in front of the price lookup that hit the database on every request — the load is reduced at the source.',
      },
      code: { tr: `hikari.maximum-pool-size: 50\n# + Redis cache: product-price lookup`, en: `hikari.maximum-pool-size: 50\n# + Redis cache: product-price lookup` },
      positions: { pool: { x: 22, y: 40, opacity: 0.4, scale: 0.85 }, fixed: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'pool', to: 'fixed', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 5 (sonuç) — AYNI test planı tekrar koşulur (tek değişken: konfigürasyon) — P99 1.800ms\'e düşer, hata oranı %0.2\'ye iner. Kampanya artık güvenle gönderilebilir.',
        en: 'Step 5 (the result) — the EXACT SAME test plan is re-run (only the config changed) — P99 drops to 1,800ms, error rate to 0.2%. The campaign can now be sent safely.',
      },
      positions: { fixed: { x: 22, y: 40, scale: 0.95 }, result: { x: 58, y: 55, scale: 1.25, pulse: true } },
      beams: [{ from: 'fixed', to: 'result', color: '#10b981' }],
    },
  ],
}

// 🔗 Ecosystem — Jenkins→Docker JMeter→InfluxDB→Grafana zinciri
const jmeterEcosystemChainFilm = {
  type: 'video-scene',
  id: 'jmeter-ecosystem-chain-film',
  title: {
    tr: '🎬 Tek Bir HTML Rapor mu, Yoksa 30 Deploy\'luk Bir Trend mi?',
    en: '🎬 One HTML Report, or a Trend Across 30 Deploys?',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'jenkins', emoji: '🔧', label: { tr: 'Jenkins (cron/PR tetikler)', en: 'Jenkins (cron/PR trigger)' }, color: '#0ea5e9' },
    { id: 'docker', emoji: '🐳', label: { tr: 'JMeter (Docker içinde)', en: 'JMeter (in Docker)' }, color: '#8b5cf6' },
    { id: 'jtl', emoji: '📄', label: { tr: 'results.jtl (ham veri)', en: 'results.jtl (raw data)' }, color: '#f59e0b' },
    { id: 'influx', emoji: '📈', label: { tr: 'InfluxDB (zaman serisi)', en: 'InfluxDB (time series)' }, color: '#22c55e' },
    { id: 'grafana', emoji: '📊', label: { tr: 'Grafana Dashboard', en: 'Grafana Dashboard' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Sadece 1 HTML rapor — tek fotoğraf', en: 'Just 1 HTML report — a single photo' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'JMeter zaten her koşumdan sonra bir HTML rapor üretiyor — peki InfluxDB ve Grafana\'ya neden ek olarak ihtiyaç var?',
        en: 'JMeter already produces an HTML report after every run — so why do you need InfluxDB and Grafana on top of that?',
      },
      positions: { jenkins: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Jenkins, JMeter\'ı her gece ya da her PR\'da otomatik tetikler — kimsenin "yük testi çalıştırmayı unutması" riski ortadan kalkar.',
        en: 'Step 1 — Jenkins automatically triggers JMeter every night or on every PR — the risk of someone "forgetting to run the load test" disappears.',
      },
      positions: { jenkins: { x: 20, y: 40, scale: 1.0 }, docker: { x: 52, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'jenkins', to: 'docker', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 2 — JMeter, `justb4/jmeter` Docker imajı içinde çalışır — her CI runner\'da ve her geliştirici makinesinde BİREBİR AYNI JMeter sürümü ve plugin\'ler garantilenir.',
        en: 'Step 2 — JMeter runs inside the `justb4/jmeter` Docker image — every CI runner and developer machine gets the EXACT SAME JMeter version and plugins.',
      },
      code: { tr: `docker run justb4/jmeter -n -t flashsale.jmx -l results.jtl`, en: `docker run justb4/jmeter -n -t flashsale.jmx -l results.jtl` },
      positions: { docker: { x: 22, y: 40, scale: 0.95 }, jtl: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'docker', to: 'jtl', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 (kontrast) — Backend Listener OLMADAN, `results.jtl` sadece o KOŞUMUN bir "fotoğrafıdır" — geçmiş 30 deploy ile karşılaştırma yapamazsın, bir HTML dosyası açıp kapatırsın.',
        en: 'Step 3 (the contrast) — WITHOUT a Backend Listener, `results.jtl` is just a "photograph" of that ONE run — you cannot compare it against the last 30 deploys, you just open and close one HTML file.',
      },
      positions: { jtl: { x: 22, y: 40, scale: 0.95 }, ghost: { x: 58, y: 55, scale: 1.2, pulse: true, opacity: 0.7 } },
      beams: [{ from: 'jtl', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Adım 4 — Backend Listener eklenirse, her örnek CANLI olarak InfluxDB\'ye akar — artık tek bir koşum değil, ZAMAN İÇİNDE bir seri veriye sahipsin.',
        en: 'Step 4 — with a Backend Listener added, every sample streams LIVE into InfluxDB — now you have a series of data OVER TIME, not just one run.',
      },
      positions: { jtl: { x: 20, y: 30, opacity: 0.4, scale: 0.85 }, influx: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'docker', to: 'influx', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Ders — Grafana, InfluxDB\'yi sorgulayıp P99 gecikmesinin son 30 deploy boyunca SESSİZCE kötüleşip kötüleşmediğini gösterir — kullanıcının fark edeceği eşiği aşmadan ÖNCE. Java\'da bu, tek bir `System.out.println(sonuç)` ile düzgün yapılandırılmış bir Micrometer+Prometheus+Grafana gözlemlenebilirlik yığını arasındaki fark gibidir.',
        en: 'The lesson — Grafana queries InfluxDB to show whether P99 latency has been SILENTLY degrading across the last 30 deploys — BEFORE it crosses the threshold users would notice. In Java terms, this is the difference between a single `System.out.println(result)` and a properly configured Micrometer+Prometheus+Grafana observability stack.',
      },
      positions: { influx: { x: 30, y: 50, scale: 1.0 }, grafana: { x: 62, y: 55, scale: 1.25, pulse: true } },
      beams: [{ from: 'influx', to: 'grafana', color: '#10b981' }],
    },
  ],
}

// 💼 Interview Q&A — ortalama (300ms) vs P99 (12000ms) tanı akışı
const jmeterAveragePercentileFilm = {
  type: 'video-scene',
  id: 'jmeter-average-percentile-film',
  title: {
    tr: '🎬 Ortalama 300ms Ama P99 12.000ms: Sistem İyi mi, Kötü mü?',
    en: '🎬 Average 300ms But P99 12,000ms: Is the System Healthy or Not?',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'requests', emoji: '📊', label: { tr: '1000 istek', en: '1000 requests' }, color: '#8b5cf6' },
    { id: 'average', emoji: '📈', label: { tr: 'Ortalama: 300ms ("iyi" görünür)', en: 'Average: 300ms ("looks fine")' }, color: '#0ea5e9' },
    { id: 'p99', emoji: '🔍', label: { tr: 'P99: 12.000ms', en: 'P99: 12,000ms' }, color: '#f59e0b' },
    { id: 'ghost', emoji: '👻', label: { tr: '1/100 istek 12 saniye donuyor', en: '1 in 100 requests hangs 12 seconds' }, color: '#ef4444' },
    { id: 'cause', emoji: '🔧', label: { tr: 'Pool timeout / GC pause / lock contention', en: 'Pool timeout / GC pause / lock contention' }, color: '#22c55e' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Aggregate Report ortalama yanıt süresini 300ms gösteriyor — "iyi" gibi görünüyor. Ama aynı raporda P99 = 12.000ms de yazıyor. Bu ikisi ÇELİŞKİLİ mi, yoksa aynı hikayenin iki farklı parçası mı?',
        en: 'The Aggregate Report shows an average response time of 300ms — "looks fine". But the same report also shows P99 = 12,000ms. Are these CONTRADICTORY, or two parts of the same story?',
      },
      positions: { requests: { x: 50, y: 50, scale: 1.1, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — 1000 istek çalıştırılır, hepsinin süresi ortalamaya dahil edilir. Ortalama, TÜM değerleri tek bir sayıya "yayarak" hesaplanır.',
        en: 'Step 1 — 1000 requests run, every duration gets folded into the average. The average "smears" ALL values into a single number.',
      },
      positions: { requests: { x: 20, y: 40, scale: 1.0 }, average: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'requests', to: 'average', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 2 — Java\'da bunu düşün: HashMap.get() ortalamada O(1)\'dir — ama hash collision fırtınasında bazı çağrılar O(n)\'e düşer. Ortalama istatistiği bu PATOLOJİK durumu tamamen GİZLER.',
        en: 'Step 2 — think of it like this in Java: HashMap.get() is O(1) on average — but under a hash-collision storm some calls degrade to O(n). The average statistic completely HIDES this pathological case.',
      },
      positions: { average: { x: 22, y: 40, scale: 0.95 }, p99: { x: 55, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'average', to: 'p99', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 (hayalet) — P99 = 12.000ms şunu söyler: 100 istekten 1\'i 12 SANİYE donuyor. 1000 kullanıcılı bir sistemde bu, saniyede 10 kişinin 12 saniyelik bir donma yaşaması demektir.',
        en: 'Step 3 (the ghost) — P99 = 12,000ms means: 1 in 100 requests hangs for 12 SECONDS. In a system with 1,000 users, that translates to 10 people per second experiencing a 12-second freeze.',
      },
      positions: { p99: { x: 22, y: 40, scale: 0.95 }, ghost: { x: 62, y: 55, scale: 1.3, pulse: true } },
      beams: [{ from: 'p99', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: 'Ders — bir mülakatta "ortalama iyi" demek ezberi gösterir; "P99\'daki bu sıçrama pool timeout, GC pause ya da lock contention gibi bir kaynak-tükenmesi olayına işaret eder, şöyle doğrularım" demek seni junior\'dan senior\'a taşır — çünkü metrikleri MİMARİ kök nedene çevirebiliyorsun.',
        en: 'The lesson — in an interview, saying "the average is fine" shows memorization; saying "this P99 spike points to a resource-exhaustion event like a pool timeout, GC pause, or lock contention, here\'s how I\'d confirm it" is what moves you from junior to senior — because you can translate metrics into an ARCHITECTURAL root cause.',
      },
      positions: { ghost: { x: 30, y: 50, scale: 1.0, opacity: 0.4 }, cause: { x: 62, y: 55, scale: 1.2, pulse: true } },
      beams: [{ from: 'ghost', to: 'cause', color: '#22c55e' }],
    },
  ],
}

const jmeterAveragePercentileStep = {
  type: 'step-animation',
  title: { tr: 'P99 Anomalisini Mülakatta Nasıl Teşhis Edersin?', en: 'How to Diagnose a P99 Anomaly in an Interview' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Önce sayıyı ÇEVİR…', en: 'First TRANSLATE the number…' }, detail: { tr: 'Önce sayıyı ÇEVİR: "P99 12000ms" değil, "100 istekten 1\'i 12 saniye bekliyor" de — bu, dinleyeni gerçek etkiye odaklar.', en: 'First TRANSLATE the number: instead of "P99 is 12000ms", say "1 in 100 requests waits 12 seconds" — this focuses the listener on the real impact.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Sonra OLASI kök nedenleri sırala…', en: 'Then list POSSIBLE root causes…' }, detail: { tr: 'Sonra OLASI kök nedenleri sırala: connection pool timeout, GC pause, lock contention, yavaş bir dış servis çağrısı.', en: 'Then list POSSIBLE root causes: connection pool timeout, GC pause, lock contention, a slow external service call.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Nasıl DOĞRULARSIN sorusuna cevap ver…', en: 'Answer how you would VERIFY…' }, detail: { tr: 'Nasıl DOĞRULARSIN sorusuna cevap ver: "GC loglarına bakarım, connection pool metriklerini kontrol ederim, thread dump alırım."', en: 'Answer how you would VERIFY: "I\'d check GC logs, inspect connection pool metrics, take a thread dump."' } },
    { id: 4, icon: '4️⃣', label: { tr: 'Son olarak somut bir DÜZELTME öner…', en: 'Finally propose a concrete FIX…' }, detail: { tr: 'Son olarak somut bir DÜZELTME öner: pool boyutunu artırmak, cache eklemek, ya da circuit breaker eşiği koymak.', en: 'Finally propose a concrete FIX: increasing pool size, adding a cache, or setting a circuit breaker threshold.' } },
  ],
}

const jmeterAveragePercentilePractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-interview-en',
  id: 'jmeter-average-percentile-practice',
  title: { tr: 'Kendin Dene: P99 Anomalisini Yorumla', en: 'Try It Yourself: Interpret a P99 Anomaly' },
  starterCode: `// Aggregate Report:
// Average: 250ms | P99: 9500ms | Error %: 0.1
// TODO: bu sonucu tek cumleyle yorumla (degisken olarak yaz)
const yorum = "";`,
  solutionCode: `// Aggregate Report:
// Average: 250ms | P99: 9500ms | Error %: 0.1
const yorum = "Ortalama saglikli gorunse de P99=9500ms, 100 istekten " +
  "1'inin ~9.5 saniye beklemesi demek -- bu muhtemelen bir kaynak " +
  "tukenmesi (pool timeout/GC pause) belirtisi, sadece 'yavas kod' degil.";`,
  hint: { tr: 'Ortalama tüm değerleri düzleştirir; P99 ile aradaki UÇURUM (250ms vs 9500ms) bir "kuyruk gecikmesi" (tail latency) sorunu olduğunu gösterir.', en: 'The average flattens all values; the GAP between it and P99 (250ms vs 9500ms) signals a "tail latency" problem.' },
  successMessage: { tr: 'Doğru! Bu tür bir yorum, bir mülakatçıya sadece sayıyı okumadığını, sistemin davranışını anladığını gösterir.', en: 'Correct! This kind of interpretation shows an interviewer you don\'t just read the number — you understand the system\'s behavior.' },
}

// Eksik animasyon/sandbox tamamlamaları (bölüm 0-5)
const jmeterAggregateReportStep = {
  type: 'step-animation',
  title: { tr: 'Aggregate Report Nasıl Birikir?', en: 'How Does the Aggregate Report Accumulate?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Her sanal kullanıcının her isteği…', en: 'Every request from every virtual user…' }, detail: { tr: 'Her sanal kullanıcının her isteği, kendi yanıt süresi/durum kodu ile Aggregate Report\'a BİR SATIR ekler.', en: 'Every request from every virtual user adds ONE ROW to the Aggregate Report with its own response time/status code.' } },
    { id: 2, icon: '2️⃣', label: { tr: '100 kullanıcı × 10 istek çalıştırırsan…', en: 'Run 100 users × 10 requests and the…' }, detail: { tr: '100 kullanıcı × 10 istek çalıştırırsan, rapor 1.000 satır biriktirir — Ortalama, Min, Max, P90, P99 bu 1.000 satırdan hesaplanır.', en: 'Run 100 users × 10 requests and the report accumulates 1,000 rows — Average, Min, Max, P90, P99 are all calculated from these 1,000 rows.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Test bitmeden rapora bakarsan sayılar hâlâ…', en: 'If you check the report before the test…' }, detail: { tr: 'Test bitmeden rapora bakarsan sayılar hâlâ DEĞİŞİR — tam sonuç için testin bitmesini beklemek gerekir.', en: 'If you check the report before the test finishes, the numbers are still CHANGING — you must wait for the test to complete for the final result.' } },
  ],
}

const jmeterThreadGroupPractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-intro',
  id: 'jmeter-intro',
  title: { tr: 'Kendin Dene: Thread Group Parametrelerini Ayarla', en: 'Try It Yourself: Configure Thread Group Parameters' },
  starterCode: `// Hedef: 100 kullanici, 50 saniyede kademeli baslasin, her biri 5 kez tekrar etsin
// TODO: asagidaki degerleri doldur
Number of Threads = ?
Ramp-Up Period = ?
Loop Count = ?`,
  solutionCode: `Number of Threads = 100
Ramp-Up Period = 50
Loop Count = 5`,
  hint: { tr: 'Number of Threads = toplam sanal kullanıcı sayısı, Ramp-Up = hepsinin başlaması için geçen saniye, Loop Count = her kullanıcının tekrar sayısı.', en: 'Number of Threads = total virtual users, Ramp-Up = seconds to start them all, Loop Count = repeats per user.' },
  successMessage: { tr: 'Doğru! Bu ayarlarla JMeter 2 saniyede bir yeni kullanıcı başlatır (100 kullanıcı / 50 saniye).', en: 'Correct! With these settings JMeter starts one new user every 2 seconds (100 users / 50 seconds).' },
}

const jmeterMiniProjectStep = {
  type: 'step-animation',
  title: { tr: 'Bu Mini Proje Adımlarının Her Biri Rapordaki Neyi Etkiler?', en: 'What Does Each Step of This Mini Project Actually Affect in the Report?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: '20 threads, 10s ramp-up ayarı…', en: '20 threads, 10s ramp-up…' }, detail: { tr: "20 threads, 10s ramp-up, 1 loop AYARI, toplam 20 SANAL kullanıcının 10 saniyeye YAYILARAK başlamasını sağlar — hepsi AYNI ANDA değil, KADEMELİ olarak İSTEK göndermeye başlar.", en: "The 20 threads, 10s ramp-up, 1 loop setting SPREADS all 20 VIRTUAL users' start across 10 seconds — they don't all start AT ONCE, they begin sending requests GRADUALLY." } },
    { id: 2, icon: '2️⃣', label: { tr: 'HTTP Request Sampler alanları…', en: "The HTTP Request Sampler's fields…" }, detail: { tr: "HTTP Request Sampler'daki Method/Server/Path alanları, her BİR thread'in TAM OLARAK hangi isteği GÖNDERECEĞİNİ tanımlar — 20 thread AYNI bu tanımı KULLANIR.", en: "The HTTP Request Sampler's Method/Server/Path fields DEFINE EXACTLY which request each thread will SEND — all 20 threads USE this SAME definition." } },
    { id: 3, icon: '3️⃣', label: { tr: 'Response Assertion HER isteğin…', en: 'The Response Assertion checks EVERY…' }, detail: { tr: 'Response Assertion (Response Code = 200) HER isteğin yanıtını KONTROL eder — 200 DIŞINDA bir kod dönerse o istek rapor\'da HATA olarak İŞARETLENİR.', en: 'The Response Assertion (Response Code = 200) CHECKS every response — if a code OTHER than 200 comes back, that request gets FLAGGED as an ERROR in the report.' } },
    { id: 4, icon: '4️⃣', label: { tr: 'jmeter -n -t ... -l results.jtl -e -o report/…', en: 'jmeter -n -t ... -l results.jtl -e -o report/…' }, detail: { tr: "jmeter -n -t ... -l results.jtl -e -o report/ komutu, GUI AÇMADAN testi çalıştırır, HAM sonuçları results.jtl'e YAZAR ve AYNI ANDA bir HTML dashboard (report/) ÜRETİR.", en: "jmeter -n -t ... -l results.jtl -e -o report/ RUNS the test WITHOUT opening the GUI, WRITES the raw results to results.jtl, and SIMULTANEOUSLY GENERATES an HTML dashboard (report/)." } },
    { id: 5, icon: '5️⃣', label: { tr: "report/index.html'deki grafikler…", en: "The charts in report/index.html…" }, detail: { tr: "report/index.html'deki APDEX ve \"Response Times Over Time\" grafikleri, SADECE ortalama DEĞİL, P99 gibi UÇ değerleri de GÖSTERİR — 20 kullanıcıyla P99'un ortalamaya YAKIN çıkması, sistemin bu YÜKTE SAĞLIKLI olduğunun kanıtıdır.", en: "The APDEX and \"Response Times Over Time\" charts in report/index.html SHOW not JUST the average, but EDGE values like P99 too — a P99 CLOSE to the average with 20 users is PROOF the system is HEALTHY under this load." } },
  ],
}

const jmeterInstallOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'jmeter-install-order-01',
  question: { tr: "JMeter'ı sıfırdan çalışır hale getirme sırasını diz.", en: 'Order the steps for getting JMeter running from scratch.' },
  items: [
    { id: '1', text: { tr: 'java -version ile JDK\'nın kurulu olduğunu doğrula', en: "Verify the JDK is installed with java -version" }, order: 1 },
    { id: '2', text: { tr: 'jmeter.apache.org\'dan .zip/.tgz arşivini indir', en: 'Download the .zip/.tgz archive from jmeter.apache.org' }, order: 2 },
    { id: '3', text: { tr: 'Arşivi bir klasöre çıkar', en: 'Extract the archive into a folder' }, order: 3 },
    { id: '4', text: { tr: 'JAVA_HOME ortam değişkenini ayarla', en: 'Set the JAVA_HOME environment variable' }, order: 4 },
    { id: '5', text: { tr: 'bin/jmeter.sh (veya jmeter.bat) çalıştır ve GUI\'nin açıldığını doğrula', en: 'Run bin/jmeter.sh (or jmeter.bat) and verify the GUI opens' }, order: 5 },
  ],
  xpReward: 10,
}

const jmeterTestPlanBuildOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'jmeter-test-plan-build-order-01',
  question: { tr: 'Bir JMeter test planını sıfırdan kurma sırasını diz.', en: 'Order the steps for building a JMeter test plan from scratch.' },
  items: [
    { id: '1', text: { tr: 'Thread Group ekle (sanal kullanıcı sayısı, ramp-up, loop count)', en: 'Add a Thread Group (virtual users, ramp-up, loop count)' }, order: 1 },
    { id: '2', text: { tr: 'HTTP Request Sampler ekle (method, URL, parametreler)', en: 'Add an HTTP Request Sampler (method, URL, parameters)' }, order: 2 },
    { id: '3', text: { tr: 'Veri odaklı test için CSV Data Set Config ekle', en: 'Add a CSV Data Set Config for data-driven testing' }, order: 3 },
    { id: '4', text: { tr: 'Sonuçları görmek için bir Listener ekle', en: 'Add a Listener to see the results' }, order: 4 },
    { id: '5', text: { tr: 'Testi çalıştır ve Listener\'daki sonuçları incele', en: "Run the test and review the results in the Listener" }, order: 5 },
  ],
  xpReward: 10,
}

const jmeterGithubActionsOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'jmeter-github-actions-order-01',
  question: { tr: "JMeter'ı GitHub Actions'a bağlama sırasını diz.", en: 'Order the steps for wiring JMeter into GitHub Actions.' },
  items: [
    { id: '1', text: { tr: 'actions/checkout ile kodu klonla', en: 'Clone the code with actions/checkout' }, order: 1 },
    { id: '2', text: { tr: 'setup-java ile JDK kur', en: 'Install the JDK with setup-java' }, order: 2 },
    { id: '3', text: { tr: "JMeter'ı indir ve çıkar", en: 'Download and extract JMeter' }, order: 3 },
    { id: '4', text: { tr: 'Non-GUI modda testi çalıştır: -n -t -l -e -o', en: 'Run the test in non-GUI mode: -n -t -l -e -o' }, order: 4 },
    { id: '5', text: { tr: 'HTML dashboard raporunu artifact olarak yükle', en: 'Upload the HTML dashboard report as an artifact' }, order: 5 },
  ],
  xpReward: 10,
}

const jmeterP99FixOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'jmeter-p99-fix-order-01',
  question: { tr: "Flash-sale yük testinde P99 sorununu çözme sırasını diz.", en: 'Order the steps for fixing a P99 problem in a flash-sale load test.' },
  items: [
    { id: '1', text: { tr: 'Baseline yük testini çalıştır ve P99\'u ölç', en: 'Run the baseline load test and measure P99' }, order: 1 },
    { id: '2', text: { tr: "Dashboard'da darboğazı tespit et (connection pool tükenmiş)", en: 'Identify the bottleneck in the dashboard (connection pool exhausted)' }, order: 2 },
    { id: '3', text: { tr: 'Connection pool boyutunu artır', en: 'Increase the connection pool size' }, order: 3 },
    { id: '4', text: { tr: 'Testi TEKRAR çalıştır', en: 'Run the test AGAIN' }, order: 4 },
    { id: '5', text: { tr: "Yeni P99'un düştüğünü doğrula", en: 'Verify the new P99 has dropped' }, order: 5 },
  ],
  xpReward: 10,
}

const jmeterDockerGrafanaOrder = {
  type: 'challenge',
  variant: 'order-sort',
  id: 'jmeter-docker-grafana-order-01',
  question: { tr: "JMeter'ı Docker + Grafana ile canlı izleme sırasını diz.", en: 'Order the steps for live-monitoring JMeter with Docker + Grafana.' },
  items: [
    { id: '1', text: { tr: "JMeter docker image'ını çek", en: 'Pull the JMeter docker image' }, order: 1 },
    { id: '2', text: { tr: 'Test planını bir volume olarak mount et', en: 'Mount the test plan as a volume' }, order: 2 },
    { id: '3', text: { tr: "Backend Listener'ı InfluxDB'ye yönlendirerek container'ı çalıştır", en: 'Run the container with the Backend Listener pointed at InfluxDB' }, order: 3 },
    { id: '4', text: { tr: "Grafana'da canlı dashboard'ı aç", en: 'Open the live dashboard in Grafana' }, order: 4 },
    { id: '5', text: { tr: '30 deploy boyunca trendi karşılaştır', en: 'Compare the trend across 30 deploys' }, order: 5 },
  ],
  xpReward: 10,
}

const jmeterJavaHomeStep = {
  type: 'step-animation',
  title: { tr: 'JAVA_HOME Neden Ayarlanır?', en: 'Why Set JAVA_HOME?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'jmeter.sh/jmeter.bat…', en: 'jmeter.sh/jmeter.bat checks the…' }, detail: { tr: '`jmeter.sh`/`jmeter.bat`, hangi Java kurulumunu kullanacağını bilmek için `JAVA_HOME` ortam değişkenine bakar.', en: '`jmeter.sh`/`jmeter.bat` checks the `JAVA_HOME` environment variable to know which Java installation to use.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Birden fazla JDK sürümü kuruluysa (örn…', en: 'If multiple JDK versions are installed (e.g…' }, detail: { tr: 'Birden fazla JDK sürümü kuruluysa (örn. 8 ve 17), `JAVA_HOME` YANLIŞ sürüme işaret ederse JMeter beklenmedik şekilde davranabilir.', en: 'If multiple JDK versions are installed (e.g. 8 and 17), JMeter can behave unexpectedly if `JAVA_HOME` points to the WRONG version.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'echo $JAVA_HOME ile doğrulamak…', en: 'Verifying with echo $JAVA_HOME answers…' }, detail: { tr: '`echo $JAVA_HOME` ile doğrulamak, "hangi Java kullanılıyor?" sorusunu test başlamadan ÖNCE cevaplar.', en: 'Verifying with `echo $JAVA_HOME` answers "which Java is being used?" BEFORE the test starts.' } },
  ],
}

const jmeterJavaHomePractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-installation',
  id: 'jmeter-installation',
  title: { tr: 'Kendin Dene: JAVA_HOME Ayarla ve Doğrula', en: 'Try It Yourself: Set and Verify JAVA_HOME' },
  starterCode: `# BUG: JAVA_HOME yanlis yola isaret ediyor
export JAVA_HOME=/opt/java/jdk-8
echo $JAVA_HOME`,
  solutionCode: `# FIX: JMeter 5.x icin JDK 17 gerekli
export JAVA_HOME=/opt/java/jdk-17
export PATH=$JAVA_HOME/bin:$PATH
echo $JAVA_HOME`,
  hint: { tr: 'JMeter 5.x, Java 8 veya üzeri gerektirir ama 17 LTS önerilir — `JAVA_HOME` doğru sürüme işaret etmeli VE `PATH`\'e eklenmelidir.', en: 'JMeter 5.x requires Java 8+, but 17 LTS is recommended — `JAVA_HOME` must point to the right version AND be added to `PATH`.' },
  successMessage: { tr: 'Doğru! Artık `jmeter.sh` doğru JDK sürümünü bulup çalışabilir.', en: 'Correct! Now `jmeter.sh` can find and run with the right JDK version.' },
}

const jmeterRampUpCalcStep = {
  type: 'step-animation',
  title: { tr: 'Ramp-Up Hesabı Nasıl Yapılır?', en: 'How Is Ramp-Up Calculated?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Formül…', en: 'Formula…' }, detail: { tr: 'Formül: saniye başına başlayan kullanıcı = Number of Threads / Ramp-Up Period.', en: 'Formula: users starting per second = Number of Threads / Ramp-Up Period.' } },
    { id: 2, icon: '2️⃣', label: { tr: '100 kullanıcı…', en: '100 users…' }, detail: { tr: '100 kullanıcı, 10 saniye ramp-up = saniyede 10 kullanıcı — bu HIZLI bir başlangıçtır, ani yük oluşturur.', en: '100 users, 10-second ramp-up = 10 users per second — this is a FAST start, creating a sudden spike.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Altın kural…', en: 'Golden rule…' }, detail: { tr: 'Altın kural: Ramp-Up ≥ Duration\'ın %10\'u olmalı — çok kısa ramp-up gerçekçi olmayan yapay bir yük paterni yaratır.', en: 'Golden rule: Ramp-Up should be ≥ 10% of Duration — too short a ramp-up creates an unrealistic, artificial load pattern.' } },
  ],
}

const jmeterRampUpPractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-core-concepts',
  id: 'jmeter-core-concepts',
  title: { tr: 'Kendin Dene: Gerçekçi Bir Ramp-Up Hesapla', en: 'Try It Yourself: Calculate a Realistic Ramp-Up' },
  starterCode: `// Hedef: 10 dakikalik (600s) bir test, 300 kullanici ile
// TODO: altin kurala gore (Ramp-Up >= Duration'in %10'u) bir Ramp-Up degeri sec
Number of Threads = 300
Duration = 600
Ramp-Up = ?`,
  solutionCode: `Number of Threads = 300
Duration = 600
Ramp-Up = 60  // 600'un %10'u = 60, altin kurali karsilar`,
  hint: { tr: '600 saniyenin %10\'u 60 saniyedir — Ramp-Up bu değerin ALTINDA olmamalı, aksi halde yapay bir "ani yük" (spike) oluşur.', en: '10% of 600 seconds is 60 seconds — Ramp-Up should not go BELOW this, otherwise it creates an artificial "spike".' },
  successMessage: { tr: 'Doğru! 60 saniyelik ramp-up ile 300 kullanıcı saniyede 5 kullanıcı hızıyla kademeli başlar — gerçekçi bir trafik paterni.', en: 'Correct! With a 60-second ramp-up, 300 users start gradually at 5 users/second — a realistic traffic pattern.' },
}

const jmeterGroovyExtractStep = {
  type: 'step-animation',
  title: { tr: 'JSR223 Sampler Neden BeanShell\'den Hızlıdır?', en: 'Why Is the JSR223 Sampler Faster Than BeanShell?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'BeanShell script\'i HER İSTEKTE yeniden…', en: 'A BeanShell script is RE-INTERPRETED on…' }, detail: { tr: 'BeanShell script\'i HER İSTEKTE yeniden yorumlanır (interpret edilir) — bu, her seferinde kodu baştan okumak gibidir.', en: 'A BeanShell script is RE-INTERPRETED on every single request — like re-reading the code from scratch each time.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'JSR223 + Groovy…', en: 'JSR223 + Groovy compiles the script ONCE…' }, detail: { tr: 'JSR223 + Groovy, script\'i BİR KEZ derler (compile) ve cache\'ler — sonraki her çağrı, önceden derlenmiş kodu çalıştırır.', en: 'JSR223 + Groovy compiles the script ONCE and caches it — every later call runs the already-compiled code.' } },
    { id: 3, icon: '3️⃣', label: { tr: '500 kullanıcı × 10 istek gibi yüksek…', en: 'In a high-volume test like 500 users × 10…' }, detail: { tr: '500 kullanıcı × 10 istek gibi yüksek hacimli bir testte bu fark, script overhead\'inin testin kendisini yavaşlatıp yavaşlatmadığını belirler.', en: 'In a high-volume test like 500 users × 10 requests, this difference determines whether the script overhead itself slows down the test.' } },
  ],
}

const jmeterGroovyExtractPractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-advanced',
  id: 'jmeter-advanced',
  title: { tr: 'Kendin Dene: JSR223 ile Rastgele Test Verisi Üret', en: 'Try It Yourself: Generate Random Test Data with JSR223' },
  starterCode: `// TODO: rastgele bir kullanici ID'si uret ve JMeter degiskeni olarak sakla
import java.util.UUID
def userId = // ...
vars.put("userId", userId)`,
  solutionCode: `import java.util.UUID
def userId = UUID.randomUUID().toString()
vars.put("userId", userId)
log.info("Generated userId: " + userId)`,
  hint: { tr: '`vars.put(isim, deger)`, üretilen değeri bir JMeter değişkenine yazar — bu değişken sonraki isteklerde `${userId}` ile kullanılabilir.', en: '`vars.put(name, value)` writes the generated value into a JMeter variable — usable in later requests as `${userId}`.' },
  successMessage: { tr: 'Doğru! `vars.put()` ile üretilen değer, aynı thread\'in sonraki tüm isteklerinde `${userId}` olarak erişilebilir hale gelir.', en: 'Correct! The value written with `vars.put()` becomes accessible as `${userId}` in every later request of the same thread.' },
}

const jmeterCsvConfigPractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-real-world',
  id: 'jmeter-real-world',
  title: { tr: 'Kendin Dene: CSV Data Set Config\'i Doğru Kur', en: 'Try It Yourself: Configure CSV Data Set Config Correctly' },
  task: {
    tr: 'Bu config ile 500 sanal kullanıcının hepsi AYNI hesapla login oluyor ve row-locking hataları gizleniyor. Sütunları `username,password` değişkenlerine eşleyen satırı ekle ve satırları kullanıcılara dağıtan kipi seç.',
    en: 'With this config all 500 virtual users log in with the SAME account, and row-locking bugs stay hidden. Add the line that maps the columns to the `username,password` variables and pick the mode that spreads the rows across users.',
  },
  starterCode: `CSV Data Set Config:
  Filename: users.csv
  Sharing Mode: Current thread`,
  solutionCode: `CSV Data Set Config:
  Filename: users.csv
  Variable Names: username,password
  Sharing Mode: All threads`,
  hint: { tr: '`Current thread` her thread\'e dosyayı baştan açtırır, bu yüzden hepsi 1. satırı okur. Dosyayı TEK bir ortak okuyucudan dağıtan kip hangisi? Bir de sütunları `username,password` değişkenlerine eşleyen satır eksik.', en: '`Current thread` makes every thread open the file from the top, so they all read row 1. Which mode hands the file out from ONE shared reader? The line that maps the columns to the `username,password` variables is missing too.' },
  successMessage: { tr: 'Doğru! Artık 500 kullanıcı 500 FARKLI hesapla test ediyor — row-locking ve session-contention hataları artık gizlenmiyor.', en: 'Correct! Now 500 users test with 500 DIFFERENT accounts — row-locking and session-contention bugs are no longer hidden.' },
}

const jmeterDockerCiStep = {
  type: 'step-animation',
  title: { tr: 'Docker\'da JMeter Neden Reprodüklenebilir?', en: 'Why Is JMeter in Docker Reproducible?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'Yerel kurulumda her makine farklı bir…', en: 'With local installs…' }, detail: { tr: 'Yerel kurulumda her makine farklı bir JMeter sürümüne/plugin setine sahip olabilir — "bende çalışıyordu" riski.', en: 'With local installs, every machine can have a different JMeter version/plugin set — the "works on my machine" risk.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'justb4/jmeter Docker imajı…', en: 'The justb4/jmeter Docker image…' }, detail: { tr: '`justb4/jmeter` Docker imajı, TAM olarak aynı JMeter sürümünü her CI runner\'da ve geliştirici makinesinde garanti eder.', en: 'The `justb4/jmeter` Docker image guarantees the EXACT same JMeter version on every CI runner and developer machine.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Sonuç: yük testinin kendisi, test…', en: 'Result…' }, detail: { tr: 'Sonuç: yük testinin kendisi, test ettiği uygulama kadar reprodüklenebilir hale gelir.', en: 'Result: the load generator itself becomes as reproducible as the application it tests.' } },
  ],
}

const jmeterDockerCiPractice = {
  type: 'code-playground',
  relatedTopicId: 'jmeter-ecosystem',
  id: 'jmeter-ecosystem',
  title: { tr: 'Kendin Dene: Docker ile JMeter Çalıştır', en: 'Try It Yourself: Run JMeter via Docker' },
  starterCode: `# TODO: docker run ile flashsale.jmx'i calistir, sonuclari results.jtl'e yaz
docker run --rm -v $(pwd):/tests justb4/jmeter \\
  ?`,
  solutionCode: `docker run --rm -v $(pwd):/tests justb4/jmeter \\
  -n -t /tests/flashsale.jmx \\
  -l /tests/results.jtl \\
  -e -o /tests/report`,
  hint: { tr: '`-n` Non-GUI modu, `-t` test planı yolu, `-l` sonuç dosyası, `-e -o` HTML rapor üretir — Docker dışında kullandığın komutla AYNIDIR.', en: '`-n` non-GUI mode, `-t` test plan path, `-l` results file, `-e -o` generates the HTML report — IDENTICAL to the command you\'d use outside Docker.' },
  successMessage: { tr: 'Doğru! `-v $(pwd):/tests` bind mount\'u, container içindeki JMeter\'ın senin yerel .jmx dosyana erişmesini sağlar.', en: 'Correct! The `-v $(pwd):/tests` bind mount lets JMeter inside the container access your local .jmx file.' },
}

export const jmeterData = {
  en: {
    hero: {
      title: '⚡ Apache JMeter',
      subtitle: 'Performance & Load Testing Tool',
      intro: 'Learn how to measure, analyse, and improve the performance of your web applications and APIs from scratch — no prior knowledge required.',
    },
    tabs: ['🎯 Introduction', '📦 Installation', '📚 Intermediate', '🚀 Advanced', '🛠️ Real World', '🔗 Ecosystem', '💼 Interview Q&A'],
    sections: [
      // ── 0. INTRODUCTION ──────────────────────────────────────────────────
      {
        title: '🎯 What is JMeter and Performance Testing?',
        blocks: [
          { type: 'simple-box', emoji: '⚡', content: "Imagine a highway stress-test: a city engineer doesn't wait for rush hour to discover the bridge collapses under 10,000 cars — they build a simulation first, measure the breaking point in a controlled environment, and reinforce before the real load ever arrives. JMeter does exactly this for your server: it sends thousands of virtual HTTP requests in parallel so you can measure latency, throughput, and failure rates long before real users are affected. But here's the question worth sitting with: if you already have Selenium and pytest catching functional bugs, why do you also need a separate load testing tool? Because those tools only ever run with a single simulated user — they will never reveal that a database connection pool silently exhausts under 500 concurrent logins, or that an innocuous product-price query becomes an N+1 bottleneck that collapses at scale. In Java terms, you already know ExecutorService and CountDownLatch for multi-thread orchestration — JMeter gives you the same parallel-execution power as a zero-code GUI, where Thread Groups replace Runnable classes and Listeners replace your custom metrics collectors. The QA business truth: every flash sale, product launch, or marketing blast that hits production without a prior load test is a gamble where the stakes are downtime, lost revenue, and permanently damaged user trust — and those failures always happen at the worst possible moment." },
          { type: 'text', content: 'Imagine your website works perfectly when only 5 people are using it. But what happens when 10,000 users visit at the same time — say during a flash sale? Does it crash? Slow down? This is exactly what performance testing answers.' },
          { type: 'text', content: 'Performance testing is the process of evaluating a system\'s speed, stability, and scalability under different load conditions. It is NOT about finding bugs in functionality — it\'s about finding how the system BEHAVES under load.' },
          { type: 'heading', text: 'Types of Performance Tests' },
          {
            type: 'grid', cols: 3,
            items: [
              { icon: '📈', label: 'Load Testing', desc: 'Simulate expected number of users. "Can we handle 1,000 users?" — the most common type.' },
              { icon: '💥', label: 'Stress Testing', desc: 'Push beyond limits until the system breaks. Find the breaking point.' },
              { icon: '⚡', label: 'Spike Testing', desc: 'Sudden huge jump in users. "What if 5,000 users arrive in 10 seconds?"' },
              { icon: '📦', label: 'Volume Testing', desc: 'Test with large amounts of data. "What happens with 10 million DB records?"' },
              { icon: '⏳', label: 'Endurance Testing', desc: 'Run at moderate load for hours/days. Find memory leaks and slow degradation.' },
              { icon: '📊', label: 'Scalability Testing', desc: 'Does the system scale horizontally? "Adding 2 servers — does throughput double?"' },
            ]
          },
          { type: 'heading', text: 'What is Apache JMeter?' },
          { type: 'text', content: 'Apache JMeter is a free, open-source Java application specifically designed to load test and measure performance. Originally created in 1998 by Stefano Mazzocchi for web server testing, it has grown into the world\'s most widely used open-source performance testing tool.' },
          {
            type: 'list', icon: '✅',
            title: 'JMeter Key Features:',
            items: [
              '100% free and open-source (Apache License 2.0)',
              'Supports HTTP/S, REST, SOAP, FTP, JDBC, LDAP, SMTP, JMS and more',
              'Powerful GUI for test creation, Non-GUI for execution',
              'Distributed testing: one controller, multiple load generators',
              'Extensible via 600+ plugins',
              'Generates beautiful HTML reports automatically',
              'Runs on any OS (Windows, macOS, Linux) with Java',
            ]
          },
          { type: 'heading', text: 'JMeter vs Other Tools' },
          {
            type: 'table',
            headers: ['Tool', 'Language', 'GUI', 'Free', 'Best For'],
            rows: [
              ['JMeter', 'Java', '✅ Yes', '✅ Yes', 'Enterprise, many protocols'],
              ['Locust', 'Python', '❌ Web UI', '✅ Yes', 'Python teams, real user code'],
              ['k6', 'JavaScript', '❌ CLI', '✅ Yes', 'Developer-friendly, CI/CD'],
              ['Gatling', 'Scala/JS', '❌ CLI', '✅ Yes', 'High-performance, code-first'],
              ['LoadRunner', 'Various', '✅ Yes', '❌ Paid', 'Enterprise, strict compliance'],
            ]
          },
          { type: 'tip', content: 'JMeter is the safest choice for beginners and teams without a programming background. Its GUI makes test creation visual and intuitive.' },
          { type: 'heading', text: 'Real-World Use Cases' },
          {
            type: 'list', icon: '🔹',
            items: [
              'E-commerce: Test checkout flow under Black Friday traffic',
              'Banking: Ensure login and transfer APIs handle peak morning load',
              'Healthcare: Validate patient portal stays responsive at shift change',
              'Gaming: Stress-test game servers before launch',
              'Microservices: Identify which service is the bottleneck',
            ]
          },
          { type: 'heading', text: 'Performance Testing Pyramid' },
          {
            type: 'visual', variant: 'pyramid',
            title: 'Load Testing Strategy — How Much is Enough?',
            levels: [
              { label: 'Endurance (Soak) Tests', color: 'red', desc: 'Hours/days at moderate load — rare, expensive' },
              { label: 'Stress Tests', color: 'orange', desc: 'Push past limits — find breaking point' },
              { label: 'Spike Tests', color: 'yellow', desc: 'Sudden traffic bursts — test elasticity' },
              { label: 'Load Tests', color: 'blue', desc: 'Expected peak users — run every release' },
              { label: 'Smoke / Baseline', color: 'green', desc: '1-5 users — verify system works at all' },
            ],
            note: 'Start at the base. Establish a baseline first, then load test, then stress. Endurance tests run least often but reveal memory leaks.',
          },
          { type: 'heading', text: 'JMeter Test Plan Architecture' },
          {
            type: 'visual', variant: 'boxes',
            title: 'How JMeter Test Components Fit Together',
            items: [
              { icon: '📋', label: 'Test Plan', desc: 'Root container' },
              { arrow: true },
              { icon: '👥', label: 'Thread Group', desc: 'Virtual users', highlight: true },
              { arrow: true },
              { icon: '📡', label: 'Samplers', desc: 'HTTP requests' },
              { arrow: true },
              { icon: '🔍', label: 'Assertions', desc: 'Verify responses' },
              { arrow: true },
              { icon: '📊', label: 'Listeners', desc: 'Collect results' },
            ],
            note: 'Thread Group = users. Samplers = what they do. Assertions = did it work? Listeners = what happened?',
          },
          {
            type: 'visual', variant: 'flow',
            title: 'JMeter Test Execution Flow',
            steps: [
              { num: '1', label: 'Thread Group', desc: 'N users start' },
              { num: '2', label: 'Ramp-up', desc: 'Gradual start' },
              { num: '3', label: 'Send Request', desc: 'HTTP Sampler', highlight: true },
              { num: '4', label: 'Receive Response', desc: 'Status + body' },
              { num: '5', label: 'Assert', desc: 'Check status 200' },
              { num: '6', label: 'Record', desc: 'Store metrics' },
              { num: '7', label: 'Report', desc: 'HTML output' },
            ],
            note: 'Steps 3-6 repeat for every request in every thread. 100 users × 10 requests = 1,000 data points.',
          },
          jmeterVirtualUserJourneyFilm,
          jmeterAggregateReportStep,
          jmeterThreadGroupPractice,
          {
            type: 'quiz',
            question: 'You want to simulate 500 users gradually starting over 60 seconds in JMeter. Which component controls this?',
            options: [
              'HTTP Request Sampler — controls what to test',
              'Thread Group — controls number of users and ramp-up period',
              'Response Assertion — controls pass/fail conditions',
              'Listener — controls result collection',
            ],
            correct: 1,
            explanation: 'Thread Group defines: (1) Number of threads = virtual users, (2) Ramp-up period = seconds to start all users, (3) Loop count = repetitions per user. 500 users with 60s ramp-up means ~8 new users start every second.',
          
        retryQuestion: {
      "question": "You need to configure JMeter to run 200 users that all start executing at the exact same moment and repeat the task 10 times. Which Thread Group settings should you use?",
      "options": [
            {
                  "id": "a",
                  "text": "Number of Threads: 200, Ramp-up: 60, Loop Count: 1"
            },
            {
                  "id": "b",
                  "text": "Number of Threads: 200, Ramp-up: 0, Loop Count: 10"
            },
            {
                  "id": "c",
                  "text": "Number of Threads: 10, Ramp-up: 0, Loop Count: 200"
            },
            {
                  "id": "d",
                  "text": "Number of Threads: 200, Ramp-up: 200, Loop Count: 10"
            }
      ],
      "correct": "b",
      "explanation": "To start users simultaneously, the Ramp-up period must be set to 0. Setting 200 threads with 0 ramp-up ensures immediate execution, and a Loop Count of 10 forces every user to repeat the defined sampler group 10 times."
}
},
        ],
      },

      // ── 1. INSTALLATION ──────────────────────────────────────────────────
      {
        title: '📦 Installation & First Launch',
        blocks: [
          { type: 'simple-box', emoji: '📦', content: "Installing JMeter is structurally identical to setting up a portable Java CLI tool — think of downloading the Apache Maven binary zip, extracting it, adding the bin/ directory to your PATH, and then invoking it from the terminal. JMeter works the same way: no installer wizard, no system-level changes, just a directory you extract and a shell script you invoke. But why does JMeter demand Java as its prerequisite instead of being self-contained? Because JMeter itself is a Java application — every Thread Group spawns real JVM threads, every sampler uses Java's HttpClient or NIO libraries under the hood, and its entire plugin ecosystem is built on Java bytecode. This means if you already have a JDK installed for your Selenium or REST Assured tests, you have zero additional setup cost. Compare this to k6 (requires a Go runtime) or Locust (requires Python + pip dependencies) — JMeter's Java foundation is a direct advantage for Java-first QA teams. The QA operational truth: a misconfigured or wrong-version JDK causes JMeter to fail silently or behave unpredictably at the start of a test run — always verify java -version before pointing it at a staging environment, because a tool that can't start is worse than no tool at all." },
          { type: 'text', content: 'JMeter is a Java application, so Java must be installed first. The installation is simple: download, extract, run. No "install wizard" required.' },
          { type: 'heading', text: 'Step 1: Install Java (JDK 8+)' },
          { type: 'text', content: 'JMeter 5.x requires Java 8 or higher. Java 11 or 17 LTS is recommended.' },
          {
            type: 'code', code: `# Check if Java is installed (run in terminal / command prompt)
java -version

# Expected output:
openjdk version "17.0.9" 2023-10-17
OpenJDK Runtime Environment (build 17.0.9+9)

# If not installed, download from:
# https://adoptium.net  (free, open-source OpenJDK)
# or https://www.oracle.com/java/technologies/downloads/`
          },
          jmeterJavaVersionCheckStep,
          { type: 'heading', text: 'Step 2: Download JMeter' },
          {
            type: 'steps',
            items: [
              'Go to https://jmeter.apache.org/download_jmeter.cgi',
              'Under "Binaries", download apache-jmeter-X.X.zip (Windows) or apache-jmeter-X.X.tgz (macOS/Linux)',
              'Extract to a location like C:\\JMeter\\ or ~/Applications/jmeter/',
              'No installation needed — it\'s ready to run!',
            ]
          },
          { type: 'heading', text: 'Step 3: Launch JMeter GUI' },
          {
            type: 'code', code: `# Windows (double-click or run in cmd):
C:\\JMeter\\apache-jmeter-5.6\\bin\\jmeter.bat

# macOS / Linux:
cd ~/Applications/jmeter/apache-jmeter-5.6/bin
./jmeter.sh

# Or just double-click jmeter.bat (Windows) / jmeter (Mac/Linux)`
          },
          jmeterLaunchGuiStep,
          { type: 'info', content: 'The first launch may take 10-20 seconds. JMeter opens with an empty Test Plan. The GUI is for building tests only — never run large tests in GUI mode (use CLI instead).' },
          { type: 'heading', text: 'JMeter GUI Overview' },
          {
            type: 'list', icon: '📌',
            title: 'Key areas of the JMeter interface:',
            items: [
              { label: 'Test Plan (tree on left)', desc: 'Hierarchical view of your test components' },
              { label: 'Properties panel (right)', desc: 'Configure the selected element' },
              { label: 'Run button (green ▶)', desc: 'Start the test' },
              { label: 'Status bar (bottom)', desc: 'Active threads, elapsed time, error %' },
              { label: 'Log panel (bottom)', desc: 'JMeter logs and errors' },
            ]
          },
          { type: 'heading', text: 'Set JAVA_HOME (if needed)' },
          {
            type: 'code', code: `# Windows (set in System Environment Variables):
JAVA_HOME = C:\\Program Files\\Eclipse Adoptium\\jdk-17.0.9.9-hotspot

# macOS / Linux (add to ~/.bash_profile or ~/.zshrc):
export JAVA_HOME=$(/usr/libexec/java_home)
export PATH=$JAVA_HOME/bin:$PATH

# Verify:
echo $JAVA_HOME`
          },
          { type: 'tip', content: 'Create a shortcut on your desktop to jmeter.bat/jmeter.sh for quick access. You\'ll be opening JMeter often!' },
          jmeterJdkLaunchFilm,
          jmeterJavaHomeStep,
          jmeterJavaHomePractice,
          jmeterInstallOrder,
          {
            type: 'quiz',
            question: 'Why must Java (JDK 8+) be installed before JMeter, even though JMeter has its own installer-free zip download?',
            options: [
              { id: 'a', text: 'JMeter only generates Java test code' },
              { id: 'b', text: 'JMeter itself is written in pure Java and runs on the JVM — there is no native binary' },
              { id: 'c', text: 'Java is only needed for the GUI, not for running tests' },
              { id: 'd', text: 'It is not actually required, just recommended' },
            ],
            correct: 'b',
            explanation: 'JMeter is a Java application distributed as a zip — there is no separate native executable. Unzipping it and running jmeter.bat/jmeter.sh literally launches a JVM process, the same way you would run any other Java program. Without a JDK/JRE present, the JVM has nothing to launch JMeter with.',
            retryQuestion: {
              question: 'A CI runner has JMeter installed but `jmeter -n -t plan.jmx` fails with a Java-related error. What is the first thing to check?',
              options: [
                { id: 'a', text: 'Whether the .jmx file extension is correct' },
                { id: 'b', text: 'Whether a compatible JDK/JRE is actually installed and on the PATH on that runner' },
                { id: 'c', text: 'Whether the test plan has too many threads' },
                { id: 'd', text: 'Whether JMeter has internet access' },
              ],
              correct: 'b',
              explanation: 'Since JMeter is fundamentally a Java application, any Java-related startup error almost always traces back to a missing, wrong-version, or misconfigured JDK/JRE on that machine — not the test plan itself. Checking `java -version` on the runner is the standard first diagnostic step before looking at JMeter-specific configuration.',
            },
          },
        ],
      },

      // ── 2. INTERMEDIATE ──────────────────────────────────────────────────
      {
        title: '📚 Core Concepts & Building Your First Test',
        blocks: [
          { type: 'simple-box', emoji: '📚', content: "Think of a JMeter test plan as a theatrical production with a strict three-role hierarchy. The Thread Group is the casting director — it decides exactly how many actors (virtual users) take the stage and at what pace they walk on (ramp-up). Each Sampler is the script line those actors follow — an HTTP request to /api/login, a POST to /api/checkout, one specific action per call. The Listener is the camera crew in the back, capturing every response time, every status code, and every byte transferred without interfering with the performance itself. But here's the deeper question: if your Thread Group has 500 users and your Sampler hits one endpoint, why does the order of components in the tree actually matter? Because JMeter evaluates the tree top-down in a strict parent-child relationship — a Config Element placed inside a Thread Group applies only to that group's Samplers, while the same element at the Test Plan root applies globally. In Java terms, this is exactly like variable scoping: a field declared inside a method block versus one declared at the class level. The QA risk this creates: a developer adds a CSV Data Set Config at the wrong tree level, every virtual user reads the same credentials row instead of different ones, and your 500-user test is actually hammering the server with a single shared session — completely hiding row-locking and session-contention bugs that would explode in production." },
          { type: 'text', content: 'JMeter tests are organized in a hierarchy. Understanding this hierarchy is the foundation of everything else.' },
          { type: 'heading', text: 'Test Plan Hierarchy' },
          {
            type: 'code', code: `Test Plan
└── Thread Group              ← simulates virtual users
    ├── HTTP Request Sampler  ← what to test
    ├── HTTP Header Manager   ← set headers (e.g. auth)
    ├── CSV Data Set Config   ← load test data from file
    ├── Regular Expr. Extractor ← extract dynamic values
    ├── Response Assertion    ← verify responses
    └── Listeners             ← collect & display results
        ├── View Results Tree
        └── Aggregate Report`
          },
          jmeterTestPlanHierarchyStep,
          { type: 'heading', text: '1. Thread Group — Virtual Users' },
          { type: 'text', content: 'A Thread Group defines how many virtual users (threads) run, how fast they start, and how many times they repeat. It is the heart of every JMeter test.' },
          {
            type: 'list', icon: '🔸',
            title: 'Thread Group parameters:',
            items: [
              { label: 'Number of Threads', desc: 'Total virtual users. Start with 10-50 while building the test.' },
              { label: 'Ramp-Up Period (sec)', desc: 'How many seconds to start all users. 10 users, 10 sec ramp-up = 1 user/second.' },
              { label: 'Loop Count', desc: 'How many times each user repeats the requests. Use -1 for infinite (with duration).' },
              { label: 'Duration (sec)', desc: 'Total test run time. Better than Loop Count for sustained tests.' },
            ]
          },
          {
            type: 'tip', content: 'For a 10-minute test with 100 users ramping up over 60 seconds: Number of Threads=100, Ramp-Up=60, Duration=600.'
          },
          { type: 'heading', text: '2. HTTP Request Sampler' },
          { type: 'text', content: 'The HTTP Request Sampler is what sends the actual HTTP request. Add it with: Right-click Thread Group → Add → Sampler → HTTP Request' },
          {
            type: 'list', icon: '📋',
            title: 'Key fields to configure:',
            items: [
              { label: 'Protocol', desc: 'http or https' },
              { label: 'Server Name', desc: 'e.g. api.example.com (no http://)' },
              { label: 'Port', desc: '80 (http), 443 (https), or your custom port' },
              { label: 'Method', desc: 'GET, POST, PUT, DELETE, PATCH' },
              { label: 'Path', desc: 'e.g. /api/users or /login' },
              { label: 'Body Data', desc: 'JSON body for POST/PUT requests' },
            ]
          },
          {
            type: 'code', code: `# Example: Testing a REST API POST request
# In HTTP Request Sampler:
#   Method: POST
#   Path:   /api/v1/login
#   Body Data (JSON):

{
  "username": "testuser",
  "password": "Password123"
}

# Add HTTP Header Manager with:
#   Content-Type: application/json
#   Accept: application/json`
          },
          jmeterHttpRequestSamplerStep,
          { type: 'heading', text: '3. CSV Data Set Config — Parameterization' },
          { type: 'text', content: 'Real tests don\'t use the same username 100 times. CSV Data Set Config lets you read test data from a CSV file and use different values for each virtual user.' },
          {
            type: 'code', code: `# 1. Create a file: testdata/users.csv
username,password
alice,pass1
bob,pass2
charlie,pass3
diana,pass4

# 2. Add CSV Data Set Config (Right-click Thread Group → Config Element)
#    Filename: testdata/users.csv
#    Variable Names: username,password
#    Sharing Mode: All threads

# 3. Use variables in HTTP Request Body:
{
  "username": "\${username}",
  "password": "\${password}"
}`
          },
          jmeterCsvDataSetStep,
          { type: 'heading', text: '4. Regular Expression Extractor — Correlation' },
          { type: 'text', content: 'Many applications use dynamic values like CSRF tokens, session IDs, or auth tokens that change every request. You must extract these values and reuse them — this is called correlation.' },
          {
            type: 'code', code: `# Scenario: Login returns an auth token, use it in the next request

# Step 1: Add Regular Expression Extractor to the Login request
#   Reference Name:    authToken
#   Regular Expression: "token":"([^"]+)"
#   Template:          $1$
#   Match No.:         1

# Step 2: Use the extracted token in the next request's header
#   HTTP Header Manager → Authorization: Bearer \${authToken}

# Alternative: Use JSON Extractor for JSON responses
#   JSON Path Expression: $.data.token
#   Reference Name: authToken`
          },
          jmeterRegexExtractorStep,
          { type: 'heading', text: '5. Assertions — Validating Responses' },
          { type: 'text', content: 'Without assertions, JMeter marks every response as a success — even if the server returns an error page. Assertions validate that the response is correct.' },
          {
            type: 'code', code: `# Response Assertion (most common):
#   Field to test: Response Code
#   Pattern:       200
#   → Fails if status code is not 200

#   Field to test: Response Body
#   Contains:      "success":true
#   → Fails if body doesn't contain this string

# Duration Assertion:
#   Duration in ms: 2000
#   → Fails if response takes more than 2 seconds

# JSON Assertion:
#   JSON Path:     $.status
#   Expected:      "ok"
#   → Validates specific JSON fields`
          },
          { type: 'heading', text: '6. Listeners — Viewing Results' },
          {
            type: 'list', icon: '📊',
            title: 'Most useful listeners:',
            items: [
              { label: 'View Results Tree', desc: 'See every request/response. Great for debugging. Disable in load tests (heavy memory use).' },
              { label: 'Aggregate Report', desc: 'Summary table: Avg, Min, Max, 90th/95th/99th percentile, Error%, Throughput.' },
              { label: 'Summary Report', desc: 'Lightweight version of Aggregate Report. Good for large tests.' },
              { label: 'Response Time Graph', desc: 'Visual graph of response times over test duration.' },
              { label: 'Active Threads Over Time', desc: 'Shows user ramp-up/ramp-down visually.' },
            ]
          },
          { type: 'warning', content: 'Remove or disable all listeners before running large load tests. Listeners write every result to disk and memory, which can skew results and slow down JMeter itself.' },
          { type: 'heading', text: 'Running Your First Test — Step by Step' },
          {
            type: 'steps',
            items: [
              'Create a new Test Plan: File → New',
              'Add Thread Group: Right-click Test Plan → Add → Threads → Thread Group. Set: 10 users, 10 sec ramp-up, 1 loop',
              'Add HTTP Request: Right-click Thread Group → Add → Sampler → HTTP Request. Set: GET https://jsonplaceholder.typicode.com/posts',
              'Add Response Assertion: Right-click HTTP Request → Add → Assertions → Response Assertion. Set: Response Code = 200',
              'Add View Results Tree: Right-click Thread Group → Add → Listener → View Results Tree',
              'Save the test: Ctrl+S (saves as .jmx file)',
              'Run: Ctrl+R or green ▶ button',
              'Check results in View Results Tree (green = pass, red = fail)',
            ]
          },
          {
            type: 'visual', variant: 'boxes',
            title: 'JMeter Test Plan Anatomy — Component Pipeline',
            items: [
              { icon: '📋', label: 'Test Plan', desc: 'root container' },
              { arrow: true },
              { icon: '👥', label: 'Thread Group', desc: 'virtual users' },
              { arrow: true },
              { icon: '🌐', label: 'HTTP Sampler', desc: 'sends requests' },
              { arrow: true },
              { icon: '✅', label: 'Assertion', desc: 'validates response' },
              { arrow: true },
              { icon: '📊', label: 'Listener', desc: 'collects results' },
            ],
            note: 'Thread Group = how many users & how fast. HTTP Sampler = what to request. Assertion = what counts as pass/fail. Listener = how to view results.',
          },
          {
            type: 'comparison',
            left: {
              label: '🔍 Debug Listeners (use while building)',
              code: `// View Results Tree
// - See every request & response
// - Green = pass, Red = fail
// - Shows headers, body, timing
// - ❌ Disable for load tests
//   (consumes huge memory!)

// Simple Data Writer
// - Write raw results to file
// - Lightweight alternative`,
              note: 'Always disable debug listeners before running real load tests.',
            },
            right: {
              label: '📊 Report Listeners (use in load tests)',
              code: `// Aggregate Report
// - Avg, Min, Max, 90th/95th/99th %ile
// - Error % per endpoint
// - Throughput (req/sec)

// Summary Report
// - Lighter than Aggregate
// - Good for 1000+ users

// HTML Dashboard (--reportonly)
// - Best: generate after test`,
              note: 'Generate HTML dashboard with -e -o report/ flag in CLI mode.',
            },
          },
          {
            type: 'visual', variant: 'flow',
            title: 'Thread Group: Ramp-Up Execution Timeline',
            note: 'Ramp-up spreads user starts evenly over time — prevents a sudden spike from masking real performance behaviour.',
            steps: [
              { num: 'T=0s', label: 'Thread Group starts', desc: 'Number of Threads=100, Ramp-Up=60s, Duration=300s', highlight: true },
              { num: 'T=0–60s', label: 'Ramp-up phase', desc: '~1.67 new users/second start sending requests' },
              { num: 'T=60s', label: 'Full load reached', desc: 'All 100 virtual users running concurrently' },
              { num: 'T=60–300s', label: 'Sustained load', desc: 'Steady-state: measure throughput, latency, errors', highlight: true },
              { num: 'T=300s', label: 'Test ends', desc: 'Threads complete their current request and stop' },
            ],
          },
          {
            type: 'visual', variant: 'boxes',
            title: 'Thread Group Parameters — What Each One Controls',
            items: [
              { icon: '👥', label: 'Number of Threads', desc: 'total virtual users (start with 10–50)' },
              { arrow: true },
              { icon: '⏱️', label: 'Ramp-Up (sec)', desc: 'seconds to start all threads (gradual increase)' },
              { arrow: true },
              { icon: '🔁', label: 'Loop Count / ∞', desc: 'repeats per user (-1 = infinite, use Duration instead)' },
              { arrow: true },
              { icon: '⏰', label: 'Duration (sec)', desc: 'total test run time — preferred over Loop Count' },
            ],
            note: 'Golden rule: Ramp-Up ≥ 10% of Duration. Too short a ramp-up creates an artificial spike — not a realistic load pattern.',
          },
          jmeterCsvScopeFilm,
          jmeterRampUpCalcStep,
          jmeterRampUpPractice,
          jmeterTestPlanBuildOrder,
          {
            type: 'quiz',
            question: 'A Thread Group is set to Number of Threads = 10 and Ramp-Up Period = 10 seconds. What actually happens when the test starts?',
            options: [
              { id: 'a', text: 'All 10 threads start at the same instant' },
              { id: 'b', text: 'Threads start gradually, roughly 1 new thread per second, until all 10 are running' },
              { id: 'c', text: 'Only 1 thread runs for 10 seconds, then the rest start' },
              { id: 'd', text: 'JMeter waits 10 seconds before starting any thread' },
            ],
            correct: 'b',
            explanation: 'Ramp-Up Period spreads the thread startup evenly across the given time: 10 threads over 10 seconds means roughly 1 new virtual user comes online every second. This simulates a realistic traffic increase instead of slamming the server with all users at once — a near-zero ramp-up creates an artificial instant spike, not a realistic load pattern.',
            retryQuestion: {
              question: 'A test plan sets Number of Threads=100 and Ramp-Up Period=1 second. What kind of load pattern does this actually create?',
              options: [
                { id: 'a', text: 'A smooth, gradual increase in traffic over 100 seconds' },
                { id: 'b', text: 'An almost instantaneous spike — all 100 users hit the server within about 1 second' },
                { id: 'c', text: 'JMeter rejects this configuration as invalid' },
                { id: 'd', text: 'Exactly 1 user starts every 100 seconds' },
              ],
              correct: 'b',
              explanation: 'Cramming 100 threads into a 1-second ramp-up means nearly all of them start almost simultaneously — this deliberately creates an instant spike test (useful for testing how a system handles a sudden burst) rather than a gradual ramp. The "golden rule" of Ramp-Up ≥ 10% of Duration exists precisely to avoid accidentally creating this kind of unrealistic instant-spike pattern when a gradual one was intended.',
            },
          },
        ],
      },

      // ── 3. ADVANCED ──────────────────────────────────────────────────────
      {
        title: '🚀 Advanced JMeter',
        blocks: [
          { type: 'simple-box', emoji: '🚀', content: "Running a load test in JMeter's GUI is like running a performance benchmark on a JVM while simultaneously attaching VisualVM, recording a heap dump, and keeping 30 browser tabs open — the measurement tool itself becomes the biggest source of noise. Non-GUI mode strips away the entire Swing rendering layer and dedicates all available threads and memory to generating load, which is why production-grade tests must always run headless via the command line. But why go even further with distributed testing across multiple machines? Because a single JMeter controller node on a 4-core machine can reliably drive roughly 300–500 active threads before its own scheduler starts introducing timing inaccuracies — if your target is 5,000 concurrent users, you need multiple agents, each generating a share of the total load, co-ordinated by one controller. In Java concurrency terms, think of it as replacing a single ThreadPoolExecutor with a fork/join pool where workers live on different physical hosts. The advanced QA skill that separates senior engineers from junior ones: dynamic data extraction with Regular Expression Extractors or JSON Extractors, which capture tokens (CSRF tokens, session IDs, OAuth codes) from one response and inject them automatically into the next request — without this, a test that authenticates 500 users will fail silently after the first request because every subsequent call carries a stale or empty auth token." },
          { type: 'heading', text: 'Non-GUI Mode (CLI) — For Real Tests' },
          { type: 'text', content: 'Never run load tests in the JMeter GUI. The GUI consumes extra CPU and memory, which affects test results. For any real performance test, use the command line (Non-GUI mode).' },
          {
            type: 'code', code: `# Basic non-GUI execution:
jmeter -n -t my_test.jmx -l results.jtl

# Full command with HTML report generation:
jmeter -n -t my_test.jmx -l results.jtl -e -o ./report

# Parameters explained:
#  -n           Non-GUI mode
#  -t           Path to test plan (.jmx file)
#  -l           Path to results file (.jtl or .csv)
#  -e           Generate HTML report after test
#  -o           Output folder for HTML report (must be empty!)
#  -Jproperty   Override a JMeter property
#  -Gfile       Specify global properties file

# Override properties from command line:
jmeter -n -t test.jmx -l res.jtl \\
       -Jusers=500 \\
       -Jrampup=60 \\
       -Jduration=300`
          },
          jmeterNonGuiCliStep,
          { type: 'info', content: 'The -e -o flags generate a beautiful interactive HTML dashboard report in the specified folder. Open ./report/index.html in your browser after the test.' },
          { type: 'heading', text: 'Parameterize Tests with User-Defined Variables' },
          {
            type: 'code', code: `# In Test Plan → User Defined Variables:
#   BASE_URL = https://api.example.com
#   USERS    = 100
#   RAMPUP   = 60
#   DURATION = 300

# Use in Thread Group:
#   Number of Threads: \${USERS}
#   Ramp-Up:           \${RAMPUP}
#   Duration:          \${DURATION}

# Use in HTTP Request:
#   Server: \${BASE_URL}  (JMeter strips the protocol automatically)

# Override from CLI:
jmeter -n -t test.jmx -l res.jtl \\
       -JBASE_URL=https://staging.example.com \\
       -JUSERS=200`
          },
          jmeterUserDefinedVarsStep,
          { type: 'heading', text: 'JSR223 Sampler — Groovy Scripting' },
          { type: 'text', content: 'For complex logic (custom authentication, dynamic data generation, conditional flows), use the JSR223 Sampler with Groovy. It\'s compiled and cached, making it much faster than BeanShell.' },
          {
            type: 'code', code: `// JSR223 Sampler — Generate a random UUID and timestamp
import java.util.UUID

def uuid = UUID.randomUUID().toString()
def timestamp = System.currentTimeMillis()
def randomInt = (int)(Math.random() * 1000) + 1

// Store as JMeter variables for use in subsequent requests
vars.put("requestId", uuid)
vars.put("timestamp", String.valueOf(timestamp))
vars.put("randomUserId", String.valueOf(randomInt))

log.info("Generated requestId: " + uuid)

// Example: Generate HMAC-SHA256 signature
import javax.crypto.Mac
import javax.crypto.spec.SecretKeySpec
import java.util.Base64

def secret = "my-secret-key"
def message = timestamp + ":" + uuid
Mac mac = Mac.getInstance("HmacSHA256")
mac.init(new SecretKeySpec(secret.getBytes(), "HmacSHA256"))
def signature = Base64.getEncoder().encodeToString(mac.doFinal(message.getBytes()))
vars.put("signature", signature)`
          },
          jmeterJsr223GroovyStep,
          { type: 'heading', text: 'JMeter Built-in Functions' },
          {
            type: 'code', code: `# JMeter has 50+ built-in functions — use them in any field with \${__functionName()}

\${__Random(1,1000)}          # Random number between 1 and 1000
\${__time(yyyy-MM-dd)}        # Current date formatted
\${__time()}                  # Current epoch milliseconds
\${__UUID()}                  # Random UUID
\${__threadNum}               # Current thread number (1, 2, 3...)
\${__CSVRead(file.csv,0)}     # Read column 0 from CSV
\${__base64Encode(text)}      # Base64 encode a string
\${__urlencode(text)}         # URL-encode a string
\${__P(property,default)}     # Read a JMeter property
\${__env(VAR_NAME)}           # Read an environment variable

# Example: Unique username per thread
{
  "username": "user_\${__threadNum}_\${__Random(100,999)}",
  "email": "test_\${__time()}\${__Random(1,99)}@example.com"
}`
          },
          jmeterBuiltinFunctionsStep,
          { type: 'heading', text: 'Distributed Load Testing' },
          { type: 'text', content: 'A single machine can only generate so much load. For high concurrency (1000+ users), use JMeter\'s distributed mode: one controller machine, multiple worker (injector) machines.' },
          {
            type: 'code', code: `# ── Controller Machine Setup ──────────────────────────────
# File: jmeter.properties (in JMeter /bin/ directory)
remote_hosts=192.168.1.101,192.168.1.102,192.168.1.103
server.rmi.ssl.disable=true  # (for internal network only)

# ── Worker Machine Setup (run on each worker) ──────────────
# Start the JMeter server (worker mode):
jmeter-server.bat           # Windows
./jmeter-server             # macOS/Linux

# ── Run distributed test from Controller ───────────────────
# CLI: run on ALL remote hosts:
jmeter -n -t test.jmx -r -l results.jtl -e -o report/

# CLI: run on SPECIFIC hosts:
jmeter -n -t test.jmx -R 192.168.1.101,192.168.1.102 -l results.jtl

# GUI: Run → Start Remote All (Ctrl+Shift+R)`
          },
          jmeterDistributedTestingStep,
          { type: 'info', content: 'In distributed mode, the Thread Group user count is multiplied by the number of workers. 100 users on 5 workers = 500 total virtual users.' },
          { type: 'heading', text: 'CI/CD Integration — GitHub Actions' },
          {
            type: 'code', code: `# .github/workflows/performance-test.yml
name: Performance Test

on:
  push:
    branches: [main]
  schedule:
    - cron: '0 6 * * 1'  # Every Monday at 6am

jobs:
  jmeter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Install Java
        uses: actions/setup-java@v3
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Download JMeter
        run: |
          wget https://downloads.apache.org/jmeter/binaries/apache-jmeter-5.6.3.tgz
          tar -xzf apache-jmeter-5.6.3.tgz

      - name: Run Performance Test
        run: |
          apache-jmeter-5.6.3/bin/jmeter \\
            -n -t tests/performance/load_test.jmx \\
            -l results/results.jtl \\
            -e -o results/html-report \\
            -JBASE_URL=\${{ secrets.STAGING_URL }} \\
            -JUSERS=100 \\
            -JDURATION=300

      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: jmeter-report
          path: results/html-report/

      - name: Check Error Rate
        run: |
          ERROR_RATE=$(grep -o '"fail":[0-9]*' results/results.jtl | tail -1 | grep -o '[0-9]*')
          if [ "$ERROR_RATE" -gt "1" ]; then
            echo "Error rate too high: $ERROR_RATE%"
            exit 1
          fi`
          },
          jmeterCicdGithubActionsStep,
          jmeterGithubActionsOrder,
          { type: 'heading', text: 'Understanding HTML Report Metrics' },
          {
            type: 'table',
            headers: ['Metric', 'Good Value', 'Meaning'],
            rows: [
              ['Average Response Time', '< 2000ms', 'Mean time across all requests'],
              ['90th Percentile (P90)', '< 3000ms', '90% of requests faster than this'],
              ['99th Percentile (P99)', '< 5000ms', 'Worst-case for most users'],
              ['Error Rate', '< 1%', 'Percentage of failed requests'],
              ['Throughput', 'Depends on target', 'Requests per second the system handles'],
              ['Apdex Score', '> 0.7 (good)', '0-1 scale: user satisfaction based on response times'],
            ]
          },
          { type: 'heading', text: 'Performance Tuning JMeter Itself' },
          {
            type: 'code', code: `# jmeter.bat / jmeter.sh — increase heap memory for large tests:
# Default is 1GB. For 500+ users, increase to 4-8GB.

# Windows (jmeter.bat):
set HEAP=-Xms4g -Xmx4g -XX:MaxMetaspaceSize=512m

# macOS/Linux (jmeter.sh):
HEAP="-Xms4g -Xmx4g -XX:MaxMetaspaceSize=512m"

# jmeter.properties optimizations:
jmeter.save.saveservice.output_format=csv    # CSV faster than XML
jmeter.save.saveservice.response_data=false  # Don't save response data
jmeter.save.saveservice.samplerData=false    # Save only what you need
jmeter.save.saveservice.requestHeaders=false
summariser.interval=30                        # Log summary every 30 sec`
          },
          {
            type: 'visual', variant: 'flow',
            title: 'Non-GUI CLI Command Pipeline',
            note: 'Always use Non-GUI mode for real load tests. GUI overhead can skew results by 20-30% on large thread counts.',
            steps: [
              { num: '1', label: 'Write test.jmx', desc: 'Create in GUI' },
              { num: '2', label: 'jmeter -n -t test.jmx', desc: 'Non-GUI mode', highlight: true },
              { num: '3', label: '-l results.jtl', desc: 'Raw results file' },
              { num: '4', label: '-e -o ./report', desc: 'HTML dashboard', highlight: true },
              { num: '5', label: 'open report/index.html', desc: 'View metrics' },
            ],
          },
          {
            type: 'comparison',
            left: {
              label: '❌ Debug Listeners (Dev Only)',
              code: `View Results Tree
  → Shows every request/response
  → Full request body visible
  → Full response body visible

⚠ NEVER use in real load tests:
  • Stores ALL data in RAM
  • Slows JMeter itself down
  • Skews your test results
  • Causes OOM crashes at 500+ users`,
              note: 'View Results Tree is for debugging scripts only — disable it before running real tests',
            },
            right: {
              label: '✅ Report Listeners (Production)',
              code: `Aggregate Report
  → Average, Min, Max, P90, P99
  → Error rate, Throughput
  → Memory-efficient counters only

Summary Report
  → Lightweight running totals

HTML Dashboard (-e -o)
  → Full interactive report
  → Generated after test run
  → No runtime overhead`,
              note: 'Aggregate Report + HTML Dashboard is the standard combination for CI/CD pipelines',
            },
          },
          jmeterTokenExtractionFilm,
          jmeterGroovyExtractStep,
          jmeterGroovyExtractPractice,
          {
            type: 'quiz',
            question: 'Why are real load tests run in JMeter\'s Non-GUI (CLI) mode in CI/CD pipelines instead of the GUI mode used to build the test plan?',
            options: [
              { id: 'a', text: 'Non-GUI mode supports more protocols' },
              { id: 'b', text: 'GUI mode consumes significant resources rendering the interface, which skews results and is officially discouraged for actual load generation' },
              { id: 'c', text: 'GUI mode cannot save .jmx files' },
              { id: 'd', text: 'CI runners do not support installing JMeter at all' },
            ],
            correct: 'b',
            explanation: 'The JMeter GUI itself consumes CPU and memory rendering charts, trees, and listeners in real time — resources that should be going toward generating load, not drawing a UI. JMeter\'s own documentation explicitly states the GUI should only be used to build/debug a test plan, while actual load generation should always run via `jmeter -n -t plan.jmx` (Non-GUI mode), which is also what makes JMeter scriptable inside a CI/CD pipeline step.',
            retryQuestion: {
              question: 'A QA engineer runs a 500-user load test directly in JMeter\'s GUI mode and the response times look suspiciously high. What is the most likely explanation?',
              options: [
                { id: 'a', text: 'The target server is definitely broken' },
                { id: 'b', text: 'The GUI itself is competing for CPU/memory with the load generation, skewing the measured response times' },
                { id: 'c', text: 'GUI mode cannot generate more than 10 users' },
                { id: 'd', text: 'JMeter always reports double the real response time in GUI mode' },
              ],
              correct: 'b',
              explanation: 'Running a real load test in GUI mode means the JVM is splitting resources between actually generating load AND continuously rendering live charts/trees/listeners — this overhead can inflate measured response times in a way that has nothing to do with the target server\'s real performance. Switching to Non-GUI mode (`jmeter -n -t plan.jmx`) removes that confound and gives trustworthy numbers.',
            },
          },
        ],
      },

      // ── 4. REAL WORLD ─────────────────────────────────────────────────────
      {
        title: '🛠️ Real World Usage',
        blocks: [
          { type: 'simple-box', emoji: '🛠️', content: "Consider how a Formula 1 team validates a car before race day: they don't drive it at full throttle for the first time on the starting grid in front of 100,000 people — they run it through a controlled stress protocol on a private track, instrument every sensor, and fix the components that overheat or fail under load. A pre-sale JMeter load test is that private track session for your backend. The crucial question to ask yourself before a campaign or launch: if Selenium tests are already green and unit tests pass, isn't the system already validated? No — because functional tests (Selenium, pytest, JUnit) run with exactly one simulated user, which means a Spring Boot application that responds in 200ms for a single request can exhibit 8-second timeouts for 500 concurrent users due to database connection pool exhaustion, N+1 queries that only compound under concurrency, or thread starvation in a misconfigured @Async executor. Java developers familiar with HikariCP pool sizing and Spring's default thread model have an immediate advantage here: JMeter's Aggregate Report directly exposes whether the bottleneck is the pool limit, the query itself, or the application layer. The QA business reality: the cost of discovering a checkout bottleneck in a staging load test is zero downtime and a configuration change; the cost of discovering it during a Black Friday flash sale is lost revenue measured in thousands per minute, a public incident report, and potentially irreversible brand damage." },
          { type: 'heading', text: 'What Need Does This Fill? Life Without Load Testing' },
          { type: 'text', content: "Without load testing, the first time your system meets real concurrent traffic is in production — usually the worst possible moment (Black Friday, a viral post, a marketing blast). A checkout that responds in 200ms for 1 user can become an 8-second timeout for 500 concurrent users, because of database connection pool exhaustion, thread starvation, or an N+1 query that only shows up under load. Functional tests (Selenium, pytest) never catch this — they only ever run with 1 user." },
          { type: 'heading', text: 'Real-World Scenario: E-commerce Flash Sale' },
          { type: 'text', content: "A mid-size e-commerce company (Spring Boot backend + React frontend — sound familiar?) is launching a flash sale email to 200,000 subscribers. Marketing expects 2,000 people to click within the first 10 minutes. The QA team is asked: 'Will checkout survive this?'" },
          {
            type: 'steps',
            items: [
              'Record the critical user journey: login → browse product → add to cart → checkout (via HTTP(S) Test Script Recorder or by hand with HTTP Request samplers)',
              'Build a Thread Group: 500 users, 60s ramp-up, representing the expected 10-minute spike compressed for testing',
              'Add CSV Data Set Config with 500 unique test accounts so each virtual user has its own session — testing with 1 shared account would hide row-locking bugs',
              'Run in Non-GUI mode against a staging environment sized like production: jmeter -n -t flashsale.jmx -l results.jtl -e -o report/',
              'First run: Aggregate Report shows P99 = 14,000ms and 12% errors on /api/checkout — the database connection pool (default size 10) is exhausted',
              'Fix: increase HikariCP pool size to 50, add a Redis cache in front of the product-price lookup that was hitting the DB on every request',
              'Re-run the exact same test plan — P99 drops to 1,800ms, errors drop to 0.2% — now it is safe to send the campaign',
            ]
          },
          { type: 'heading', text: 'Comparing JMeter to Alternatives — Real-World Trade-offs' },
          {
            type: 'table',
            headers: ['Tool', 'Advantages ✅', 'Disadvantages ❌', 'Choose it when...'],
            rows: [
              ['JMeter', 'No-code GUI for building tests, 600+ protocols, huge community, free', 'Heavier resource usage, XML-based .jmx files are not great for code review/diffs', 'Your team has QA engineers without strong coding skills, or you need non-HTTP protocols (JDBC, JMS, FTP)'],
              ['k6', 'Test-as-code (JavaScript), lightweight, excellent CI/CD output, built for developers', 'No built-in GUI for test building, smaller protocol support', 'Your team is developer-heavy and wants load tests to live in the same repo as the app, reviewed like any other code'],
              ['Locust', 'Python-based, very easy to write complex user behavior logic, distributed by default', 'Smaller ecosystem of plugins/listeners than JMeter', 'Your team already writes Python (pytest) and wants performance tests in the same language'],
            ]
          },
          { type: 'heading', text: 'Real-World Integration Flow' },
          {
            type: 'visual', variant: 'flow',
            title: 'How a Load Test Actually Reaches Production Decisions',
            steps: [
              { num: '1', label: 'Write .jmx', desc: 'QA builds test plan in GUI' },
              { num: '2', label: 'Commit to repo', desc: 'tests/performance/flashsale.jmx' },
              { num: '3', label: 'CI triggers nightly', desc: 'GitHub Actions / Jenkins cron', highlight: true },
              { num: '4', label: 'Run Non-GUI', desc: 'jmeter -n -t ... -l results.jtl' },
              { num: '5', label: 'Compare to baseline', desc: 'Is P99 worse than last week?' },
              { num: '6', label: 'Alert or pass', desc: 'Slack message if regression found', highlight: true },
            ],
            note: 'This is exactly the same pipeline shape as functional CI — only the assertion changed from "did it work" to "was it fast enough."',
          },
          {
            type: 'simulation',
            scenario: 'jmeter-load-test',
            icon: '⚡',
            color: '#f5a623',
            title: { en: 'Running the Flash-Sale Load Test', tr: 'Flaş İndirim Yük Testini Çalıştırma' },
            description: { en: 'Click ▶ to run the checkout load test in Non-GUI mode and watch the Aggregate Report build live, just like a CI pipeline would.', tr: '▶ butonuna tıklayarak checkout yük testini Non-GUI modda çalıştır ve bir CI pipeline\'ında olduğu gibi Aggregate Report\'un canlı oluşmasını izle.' },
            code: `# Full CI/CD-ready non-GUI load test run
jmeter -n -t flashsale.jmx \\
       -l results.jtl \\
       -e -o report/ \\
       -Jusers=500 \\
       -Jrampup=60 \\
       -Jduration=300

# Exit code 0 only means "the test plan executed" — NOT "it passed"!
# Real pass/fail comes from parsing results.jtl or the HTML report:
ERROR_RATE=$(grep -c ',false,' results.jtl || true)
if [ "$ERROR_RATE" -gt 0 ]; then
  echo "Load test found failures — blocking the campaign send"
  exit 1
fi`,
            language: 'bash',
          },
          { type: 'heading', text: 'Hands-On Mini Project — Try It Yourself' },
          { type: 'text', content: 'Copy this into a fresh JMeter Test Plan to load test a free public API and see real percentile data in under 5 minutes.' },
          {
            type: 'code', code: `# 1. Thread Group: 20 threads, 10s ramp-up, 1 loop
# 2. HTTP Request Sampler:
#    Method: GET
#    Server: jsonplaceholder.typicode.com
#    Path:   /posts

# 3. Response Assertion: Response Code = 200

# 4. Run from CLI:
jmeter -n -t public_api_test.jmx -l results.jtl -e -o report/

# 5. Open report/index.html — look at the "APDEX" and
#    "Response Times Over Time" charts. With only 20 users
#    against a free public API you should see near-zero errors
#    and a P99 close to the average — that is what a HEALTHY
#    system looks like under modest load.`
          },
          jmeterMiniProjectStep,
          jmeterConnectionPoolFilm,
          jmeterCsvConfigPractice,
          jmeterP99FixOrder,
          {
            type: 'quiz',
            question: 'A team has QA engineers with limited coding skills and needs to test non-HTTP protocols (JDBC, JMS). Why would JMeter be preferred over a code-first tool like k6 here?',
            options: [
              { id: 'a', text: 'JMeter always produces faster test runs' },
              { id: 'b', text: 'JMeter offers a no-code GUI for building tests plus 600+ protocol support, including non-HTTP protocols k6 does not cover well' },
              { id: 'c', text: 'k6 cannot generate HTML reports' },
              { id: 'd', text: 'JMeter is the only free option' },
            ],
            correct: 'b',
            explanation: "JMeter's GUI lets someone build a full test plan by configuring samplers and listeners, with no scripting required, and it has built-in support for a huge range of protocols (HTTP, JDBC, JMS, FTP, and more). k6 is test-as-code (JavaScript) and excels with developer-heavy teams who want lightweight, CI-friendly tests, but it has a narrower protocol surface and no built-in GUI for building tests. The right tool depends on team skill set and protocol needs, not raw speed.",
            retryQuestion: {
              question: 'A team is entirely developer-heavy, comfortable writing JavaScript, and only needs to load test HTTP REST APIs with lightweight CI-friendly tests. Which tool fits better here?',
              options: [
                { id: 'a', text: 'JMeter, because it always has more features' },
                { id: 'b', text: 'k6, because test-as-code in JavaScript suits a developer-heavy team and fits naturally into a lightweight CI pipeline' },
                { id: 'c', text: 'Neither tool can test HTTP APIs' },
                { id: 'd', text: 'JMeter, because k6 requires a GUI to write tests' },
              ],
              correct: 'b',
              explanation: 'k6\'s test-as-code approach (writing tests in JavaScript) plays to the strengths of a developer-heavy team and integrates naturally as lightweight, version-controlled CI steps — there is no GUI to learn, and no protocols beyond HTTP/WebSocket are needed here. JMeter\'s GUI and 600+ protocol support is a strength for non-coding QA teams or non-HTTP protocols, but it is not the better fit for this specific team and use case.',
            },
          },
        ],
      },

      // ── 5. ECOSYSTEM ──────────────────────────────────────────────────────
      {
        title: '🔗 Ecosystem',
        blocks: [
          { type: 'simple-box', emoji: '🔗', content: "Think of JMeter as the sensor module in a scientific measurement system — it is exquisitely good at one thing: generating load and recording raw response data. But a sensor sitting on a bench by itself tells you nothing useful unless it is wired into a system that triggers it on a schedule, stores the readings in a time-series database, and displays trend lines you can act on. That surrounding system is exactly what Jenkins, Docker, InfluxDB, and Grafana provide. Here's the question that exposes a common gap in QA engineers' thinking: if JMeter already generates an HTML report after each run, why do you need InfluxDB and Grafana on top of that? Because a single run's HTML report is a photograph — it tells you how the system performed today. InfluxDB + Grafana gives you a video — it shows you whether P99 latency has been quietly degrading across the last 30 deployments, long before it crosses the threshold that users would notice or any single report would flag. In Java ecosystem terms, this mirrors the difference between a System.out.println(result) debug statement and a properly configured Micrometer + Prometheus + Grafana observability stack — one answers a single question once, the other alerts you before the question needs to be asked. The QA operational consequence: a team that only runs JMeter manually before big releases is flying blind for the 51 weeks of the year when no big release is planned, silently accumulating performance regressions that only surface when it's too late to fix them before the deadline." },
          { type: 'heading', text: 'How JMeter Fits Into the Bigger Picture' },
          { type: 'text', content: 'On its own, JMeter is just a tool that runs once and produces a results file. Its real value in a QA pipeline comes from being wired into three other systems: a CI/CD tool that runs it automatically and on a schedule, a container runtime that makes it portable and distributable, and a time-series dashboard that turns one-off results into trend lines you can alert on.' },
          {
            type: 'visual', variant: 'boxes',
            title: 'JMeter Ecosystem — Who Talks to Whom',
            items: [
              { icon: '🔧', label: 'Jenkins / GitHub Actions', desc: 'triggers JMeter on schedule or on PR' },
              { arrow: true },
              { icon: '🐳', label: 'JMeter (in Docker)', desc: 'runs the .jmx test plan, Non-GUI' },
              { arrow: true },
              { icon: '📄', label: 'results.jtl', desc: 'raw results file' },
              { arrow: true },
              { icon: '📈', label: 'InfluxDB + Grafana', desc: 'stores & visualizes trends over time', highlight: true },
            ],
            note: 'Each tool does one job well — JMeter generates load, Jenkins schedules it, Docker makes it portable, Grafana shows the trend.',
          },
          { type: 'heading', text: 'Three Key Relationships' },
          {
            type: 'table',
            headers: ['Technology', 'Relationship with JMeter', 'Problem Solved Together'],
            rows: [
              ['Jenkins / GitHub Actions', 'CI tool calls `jmeter -n -t ...` as a build step, on a cron schedule or before merging', 'Performance regressions are caught automatically instead of relying on someone remembering to run a manual load test'],
              ['Docker', 'JMeter ships as a container image (e.g. `justb4/jmeter`) so every CI runner uses the exact same JMeter version and plugins', 'No more "works on my machine" — the load generator itself becomes reproducible, just like the app it is testing'],
              ['Grafana + InfluxDB', 'A JMeter Backend Listener streams live metrics into InfluxDB; Grafana queries InfluxDB to render real-time dashboards', 'Turns a single .jtl file from one run into a historical trend line — "is P99 getting worse release over release?"'],
              ['Kubernetes', 'JMeter worker pods can be scaled horizontally as a Kubernetes Job/Deployment for distributed testing', 'A single machine cannot generate enough load for very large tests (5,000+ users); k8s makes spinning up dozens of injectors trivial'],
            ]
          },
          { type: 'heading', text: 'JMeter + Grafana Real-Time Dashboard (Backend Listener)' },
          { type: 'text', content: 'Instead of waiting until the test ends to see results, a Backend Listener streams every sample to InfluxDB as the test runs, so Grafana shows live throughput and response times.' },
          {
            type: 'code', code: `# Add a Backend Listener to your Thread Group:
#   Backend Listener implementation: InfluxdbBackendListenerClient
#   influxdbUrl: http://localhost:8086/write?db=jmeter
#   application: checkout-loadtest
#   measurement: jmeter

# Then in Grafana, add an InfluxDB data source pointing at the
# same database, and import JMeter dashboard ID 5496 from
# grafana.com/dashboards — you get live RPS, error rate and
# response-time percentile graphs while the test is still running.`
          },
          jmeterBackendListenerStep,
          { type: 'heading', text: 'JMeter in Docker' },
          {
            type: 'code', code: `# Run a load test without installing JMeter locally:
docker run --rm -v $(pwd):/tests justb4/jmeter \\
  -n -t /tests/flashsale.jmx \\
  -l /tests/results.jtl \\
  -e -o /tests/report

# Same command every CI runner, every developer machine —
# zero "which JMeter version do you have?" debugging.`
          },
          { type: 'tip', content: 'In a real pipeline these four pieces compose: GitHub Actions triggers a Docker container running JMeter on a schedule, results stream to InfluxDB via a Backend Listener, and Grafana alerts the team in Slack if P99 crosses a threshold — fully automated performance regression detection.' },
          jmeterEcosystemChainFilm,
          jmeterDockerCiStep,
          jmeterDockerCiPractice,
          jmeterDockerGrafanaOrder,
          {
            type: 'quiz',
            question: 'What is the core benefit of running JMeter as a Docker image (e.g. justb4/jmeter) instead of installing it directly on each CI runner?',
            options: [
              { id: 'a', text: 'Docker makes JMeter run tests faster' },
              { id: 'b', text: 'Every CI runner and developer machine guarantees the exact same JMeter version and plugins — no "works on my machine" drift' },
              { id: 'c', text: 'Docker is required to use the Backend Listener' },
              { id: 'd', text: 'It removes the need for a .jmx test plan' },
            ],
            correct: 'b',
            explanation: 'A Docker image pins the exact JMeter version and any installed plugins into one reproducible artifact. Without it, one CI runner might have JMeter 5.4 and another 5.6, or different plugin versions — leading to subtly different results or "works on my machine" debugging. Running `docker run justb4/jmeter ...` guarantees the load generator itself is just as reproducible as the application under test.',
            retryQuestion: {
              question: 'Two CI runners produce slightly different load test results for the identical .jmx test plan, even though the target server and network conditions were the same. What is a likely cause?',
              options: [
                { id: 'a', text: 'Load test results are always random and meaningless' },
                { id: 'b', text: 'The two runners may have different JMeter versions or plugin versions installed locally, producing subtly different behavior' },
                { id: 'c', text: 'The .jmx file format changes randomly between runs' },
                { id: 'd', text: 'JMeter results can never be compared across machines' },
              ],
              correct: 'b',
              explanation: 'If JMeter is installed directly on each runner rather than run from a pinned Docker image, version drift (5.4 vs 5.6, or different plugin versions) between runners is a real and common source of subtly different results — the exact "works on my machine" class of problem. Running JMeter from the same Docker image tag on every runner eliminates this variable entirely.',
            },
          },
        ],
      },

      // ── 6. INTERVIEW Q&A ─────────────────────────────────────────────────
      {
        title: '💼 JMeter Interview Questions & Answers',
        blocks: [
          { type: 'simple-box', emoji: '💼', content: "A JMeter interview is not a vocabulary test — it is a diagnostic simulation. The interviewer is trying to determine whether you can look at a set of numbers from a real load test and reason about what is happening inside the system. Think of it like a doctor reading a blood test: a doctor who can only say 'this number is high' is less useful than one who says 'this P99 value combined with that error rate pattern suggests a resource-exhaustion event, not a slow algorithm — here's how I'd confirm and fix it.' The question that catches most candidates off guard: if your Aggregate Report shows an average response time of 300ms but a P99 of 12,000ms, is the system performing well or poorly? Candidates who memorise definitions say 'the average is fine.' Senior engineers say 'the 12-second P99 means 1 in 100 requests is hanging — that is a connection pool timeout, a GC pause, or a lock contention pattern that the average completely masks, and in a system with 1,000 users that translates to 10 people per second experiencing a 12-second freeze.' In Java terms, this is the difference between knowing that HashMap.get() is O(1) amortised and knowing that under hash collision storms it degrades to O(n) — the average case statistic hides the pathological case entirely. The QA career truth: engineers who can translate JMeter metrics into architectural root causes and propose concrete fixes (HikariCP pool size, GC tuning, index optimisation, circuit breaker thresholds) are the ones who get promoted from QA automation engineer to performance engineering lead." },
          { type: 'text', content: 'These are the most frequently asked JMeter interview questions. Click each question to see the detailed answer.' },
          {
            type: 'error-dictionary',
              relatedTopicId: 'jmeter-interview-en',
            framework: 'JMeter',
            errors: [
              {
                error: 'java.net.ConnectException: Connection refused',
                fullMessage: 'java.net.ConnectException: Connection refused: connect\nat org.apache.jmeter.protocol.http.sampler.HTTPHC4Impl.executeRequest',
                cause: { tr: 'JMeter hedef sunucuya bağlanamıyor. Sunucu kapalı, yanlış port/host ayarlandı veya güvenlik duvarı bağlantıyı engelliyor.', en: 'JMeter cannot connect to the target server. The server is down, wrong host/port is configured, or a firewall is blocking the connection.' },
                solution: { tr: '1) Sunucunun çalıştığını doğrulayın. 2) HTTP Request\'de Host ve Port değerlerini kontrol edin. 3) Tarayıcıdan URL\'e erişebildiğinizi test edin. 4) Güvenlik duvarı kurallarını kontrol edin.', en: '1) Verify the server is running. 2) Check Host and Port in HTTP Request. 3) Test the URL from a browser. 4) Check firewall rules.' },
                codeWrong: `# Wrong host/port — the server listens on 8080
HTTP Request:
  Server Name: localhost
  Port: 3000  ← WRONG`,
                codeFixed: `# Correct port
HTTP Request:
  Server Name: localhost
  Port: 8080
  Path: /api/users`
              },
              {
                error: 'EXTRACTION_FAILED — Variable contains EXTRACTION_FAILED',
                fullMessage: '${authToken} → EXTRACTION_FAILED\nJSON Extractor: No results for expression: $.data.token',
                cause: { tr: 'JSON Extractor veya Regex Extractor belirtilen path/pattern ile yanıtta hiçbir değer bulamadı. Login başarısız olmuş, response yapısı değişmiş veya JSON path yanlış yazılmış.', en: 'JSON Extractor or Regex Extractor could not find a value matching the specified path/pattern in the response. Login failed, response structure changed, or JSON path is wrong.' },
                solution: { tr: '1) View Results Tree ile gerçek yanıtı kontrol edin. 2) JSON path ifadesini doğrulayın (JSONPath online tester kullanın). 3) Önceki isteğin başarılı olduğundan emin olun. 4) Default value olarak EXTRACTION_FAILED yerine boş bırakın — ama assertion ekleyin.', en: '1) Check the actual response in View Results Tree. 2) Verify the JSON path expression (use an online JSONPath tester). 3) Ensure the previous request succeeded. 4) Leave Default Value empty but add an assertion to catch failures.' },
                codeWrong: `# Wrong JSON path — the response structure is different
# Actual response: {"result": {"token": "abc"}}
# Wrong path:
JSON Path: $.data.token  ← there is no "data" key`,
                codeFixed: `# Correct JSON path
JSON Path: $.result.token

# Add an assertion — treat the test as failed if extraction fails
Response Assertion:
  Apply to: JMeter Variable: authToken
  Pattern: EXTRACTION_FAILED
  Not: ✓ (fail the test if this pattern is absent)`
              },
              {
                error: 'OutOfMemoryError: Java heap space',
                fullMessage: 'java.lang.OutOfMemoryError: Java heap space\nat org.apache.jmeter.reporters.ResultCollector.sampleOccurred',
                cause: { tr: 'JMeter\'ın JVM heap alanı doldu. Genellikle View Results Tree gibi çok fazla veri saklayan Listener\'lar büyük testlerde çalıştırıldığında olur.', en: 'JMeter\'s JVM heap space is exhausted. Usually caused by Listeners like View Results Tree storing too much data during large-scale tests.' },
                solution: { tr: '1) View Results Tree\'yi devre dışı bırakın veya kaldırın — yalnızca debug için kullanın. 2) JMeter başlangıç heap boyutunu artırın: jmeter.bat/sh dosyasında -Xmx4g. 3) Büyük testlerde yalnızca Aggregate Report veya Summary Report kullanın.', en: '1) Disable or remove View Results Tree — use only during debug. 2) Increase JMeter heap: set -Xmx4g in jmeter.bat/sh. 3) For large tests, use only Aggregate Report or Summary Report.' },
                codeWrong: `# Wrong — View Results Tree is enabled in a large-scale test
Thread Group: 1000 users × 300 loops
Listener: View Results Tree (stores every response in RAM) ← WRONG`,
                codeFixed: `# Correct — only lightweight listeners in large-scale tests
Thread Group: 1000 users × 300 loops
Listener: Aggregate Report      ← keeps only statistics
CLI flag: -e -o ./report        ← generate the HTML report after the test

# Increase the JVM heap (jmeter.bat/jmeter.sh):
set HEAP=-Xms4g -Xmx4g`
              },
              {
                error: 'Response code: Non HTTP response code — Connection timed out',
                fullMessage: 'Response code: Non HTTP response code: org.apache.http.conn.ConnectTimeoutException\nResponse message: Non HTTP response message: Connect to api.example.com:443 timed out',
                cause: { tr: 'Sunucu, JMeter\'ın beklediği süre içinde bağlantıyı kabul etmedi. Yüksek yükte sunucu kapasitesini aşıyor veya ağ gecikmesi çok yüksek.', en: 'The server did not accept the connection within JMeter\'s timeout window. Under heavy load the server may be at capacity, or network latency is too high.' },
                solution: { tr: '1) Connection timeout\'u artırın: Advanced sekmesinde Connection Timeout. 2) Bu hatanın yüksek yükte çoğalıp çoğalmadığını kontrol edin — bu, sistemin kırılma noktasına işaret eder. 3) Ramp-up süresini uzatın.', en: '1) Increase the connection timeout in the Advanced tab of HTTP Request. 2) Check if this error multiplies under high load — it signals the system breaking point. 3) Increase ramp-up period.' },
                codeWrong: `# Timeout is too short and ramp-up is far too aggressive
HTTP Request Advanced:
  Connection Timeout: 1000ms
Thread Group: 1000 users, Ramp-Up: 5s ← way too fast`,
                codeFixed: `# Realistic timeout and a gradual ramp-up
HTTP Request Advanced:
  Connection Timeout: 10000ms
  Response Timeout:   30000ms

Thread Group:
  Number of Users: 1000
  Ramp-Up: 300s  ← gradual increase over 5 minutes`
              },
              {
                error: 'Test script did not run — FAILED: Assertion failed on variable',
                fullMessage: 'Response code: 200\nAssertion failure message: Test failed: text expected to contain /dashboard',
                cause: { tr: 'Response Assertion beklenen string\'i ya da pattern\'ı yanıtta bulamadı. URL doğru çalışıyor ama içerik beklenenin dışında — örneğin: login başarısız, hata mesajı döndü.', en: 'The Response Assertion could not find the expected string or pattern in the response. The URL works but content is wrong — e.g., login failed and an error page returned instead of the dashboard.' },
                solution: { tr: '1) View Results Tree\'de gerçek response body\'yi inceleyin. 2) Assertion pattern\'ını güncellemeyi düşünün. 3) Bu istek öncesi adımların (login, token extraction) başarılı olduğundan emin olun.', en: '1) Inspect the actual response body in View Results Tree. 2) Consider updating the assertion pattern. 3) Ensure preceding steps (login, token extraction) succeeded.' },
                codeWrong: `# Assertion misses it — login failed but went undetected
Response Assertion:
  Response Field: Response Body
  Pattern: Welcome to Dashboard
  ← Returns "Invalid credentials" because the login request failed`,
                codeFixed: `# Two-layer verification
# 1) Status code assertion
Response Assertion:
  Response Code: 200

# 2) Body assertion
Response Assertion:
  Pattern: Welcome to Dashboard

# 3) Also add an assertion on the login request
Response Assertion on Login:
  Pattern: "token"  ← no token means login failed`
              },
            ]
          },
          {
            type: 'interview-questions',
              relatedTopicId: 'jmeter-interview-en',
            topic: 'JMeter',
            questions: [
              // ── BASIC ──────────────────────────────────────────
              { level: 'basic', q: { en: 'What is JMeter and what is it used for? What protocols does it support?' }, a: { en: 'Apache JMeter is an open-source Java-based performance testing tool used to load test functional behavior and measure performance of web applications, APIs, and services. Primary use cases: load testing (simulate concurrent users), performance testing (measure response times/throughput), stress testing (find the breaking point), and API testing (REST/SOAP). Supported protocols: HTTP/HTTPS, FTP, JDBC, LDAP, SMTP, TCP, JMS, WebSocket (via plugin). Java analogy: similar to writing a custom load-testing harness with thread pools and HTTP clients by hand, except JMeter gives you that infrastructure plus reporting out of the box.' } },
              { level: 'basic', q: { en: 'What is the difference between Load Testing, Stress Testing, and Spike Testing?' }, a: { en: 'Load Testing tests the system under expected (normal and peak) load to verify performance meets SLAs (e.g., response time < 2s for 1000 users). Stress Testing deliberately pushes the system beyond capacity until it fails, to find the breaking point and observe failure behavior. Spike Testing suddenly applies a very large load for a short time then removes it, to verify the system survives sudden traffic surges (a news story goes viral, a flash sale starts). Each answers a different production question, so a single "performance test" without specifying which of these you ran is an incomplete answer in an interview.' } },
              { level: 'basic', q: { en: 'Explain the Thread Group parameters: Number of Threads, Ramp-Up Period, and Loop Count.' }, a: { en: 'Number of Threads is the total virtual users JMeter simulates — each thread runs independently as one simulated real user. Ramp-Up Period is the time (seconds) JMeter takes to start all threads — 100 threads with a 50-second ramp-up starts about 2 users/second, preventing a "thundering herd" that would overwhelm the server instantly. Loop Count is how many times each thread repeats the scenario; set to -1 for infinite when using a Duration setting instead. Getting ramp-up wrong is one of the most common reasons a load test result doesn\'t match real traffic patterns.' } },
              { level: 'basic', q: { en: 'Why should you use Non-GUI mode for load tests, and how do you run it?' }, a: { en: 'The GUI consumes significant CPU and memory, which reduces the load JMeter can generate, skews performance metrics (the JMeter machine itself becomes the bottleneck), and makes results unreliable. For any test with 50+ users, always use Non-GUI (CLI) mode: jmeter -n -t test.jmx -l results.jtl, optionally with -e -o ./html-report for an HTML report, and -Jusers=500 -Jduration=300 to override properties from the command line. The GUI is for building and debugging the test plan with a handful of threads only — never for generating real load.' } },
              { level: 'basic', q: { en: 'How do you record a JMeter test from browser actions?' }, a: { en: 'Method 1: JMeter\'s built-in HTTP(S) Test Script Recorder — add a Recording Controller to a Thread Group, add the recorder to the WorkBench, set its port (commonly 8888), point your browser\'s proxy at localhost:8888, then record, browse, and stop. Method 2: the BlazeMeter Chrome extension, which records and exports directly as a .jmx file, far less fiddly than manual proxy setup. Method 3: record in Postman and convert the exported collection to .jmx with a conversion tool. Recording is a starting point, not a finished test plan — recorded scripts almost always need correlation, parameterization, and assertions added afterward.' } },
              { level: 'basic', q: { en: 'What is a Sampler in JMeter? Name and describe at least 5 types.' }, a: { en: 'A Sampler is the component that actually sends a request and collects the response — the core "worker" of a test plan. Types: HTTP Request (most common, HTTP/HTTPS), JDBC Request (SQL queries against a database), FTP Request (file upload/download), SMTP Sampler (email/mail server testing), TCP Sampler (raw TCP socket communication), JSR223 Sampler (run custom Groovy/Python/JS code), and Debug Sampler (show JMeter variables in results for debugging). Everything else in a test plan (Timers, Controllers, Listeners) exists to configure, control, or observe what Samplers do — Samplers are the only blocks that generate measurable load.' } },
              { level: 'basic', q: { en: 'What is the Aggregate Report and what does each column mean?' }, a: { en: '# Samples is the total requests sent; Average is the mean response time (ms); Min/Max are the fastest/slowest request; 90%/95%/99% Line are percentiles (90th percentile means 90% of requests were faster than this value); Error % is the percentage of failed requests; Throughput is requests processed per second; Received/Sent KB/sec measure network bandwidth. In practice, focus on P90, P99, and Error% — these give the most meaningful picture of real user experience, since the Average alone can hide a long tail of slow outliers that frustrate a meaningful fraction of real users.' } },
              { level: 'basic', q: { en: 'Your test plan needs the Throughput Shaping Timer to precisely control requests/second, but it doesn\'t show up anywhere in JMeter\'s default Add menu. Why, and how do you get it?' }, a: { en: 'JMeter ships with a relatively small set of built-in components — most advanced features (Throughput Shaping Timer, Custom Thread Groups, additional graphs) live in separate plugins distributed through the JMeter Plugins Manager, a separate .jar you install once that then lets you browse and install plugins from inside JMeter\'s UI (Options → Plugins Manager). Almost every serious load test ends up needing at least one plugin — Throughput Shaping Timer for precise RPS control, or PerfMon for server-side resource monitoring being the two most common. Installing plugins is a one-time setup step per machine (or baked into a Docker image for CI), not something to redo per test plan.' } },
              { level: 'basic', q: { en: 'You try to record a test against an HTTPS site using JMeter\'s recording proxy, and the browser shows a certificate warning or the recording captures no traffic at all. What\'s missing from the setup?' }, a: { en: 'JMeter\'s HTTP(S) Test Script Recorder acts as a man-in-the-middle proxy, which means it needs to present its OWN SSL certificate to your browser instead of the real site\'s certificate — without installing JMeter\'s root CA certificate (generated in <jmeter>/bin/ca.crt) into your browser\'s trusted certificate store, the browser correctly refuses the connection as untrusted. Once the CA cert is trusted (a one-time setup per machine), the recorder can transparently intercept and decrypt HTTPS traffic for recording. This is the same trust mechanism corporate proxies use to inspect HTTPS traffic, just running locally for recording purposes.' } },
              { level: 'basic', q: { en: 'A QA engineer asks why your team uses Postman for daily manual API testing but JMeter for the same API\'s load testing, instead of picking one tool for both. What\'s the actual division of labor?' }, a: { en: 'Postman is optimized for functional, one-request-at-a-time API testing with a great UI for inspecting responses and quick manual exploration — it can send many requests via its Runner, but it isn\'t built to simulate thousands of concurrent virtual users or report percentile-based performance metrics. JMeter is purpose-built for load generation and performance reporting (Thread Groups, ramp-up, P90/P99, throughput) but has a clunkier UI for quick exploratory testing. Teams typically use Postman during functional verification and JMeter once correctness is established and performance under load needs measuring — the right tool for each job, not one tool forced to do both.' } },
              { level: 'basic', q: { en: 'Your team wants to code-review changes to a JMeter test plan in a pull request the same way you review application code, but a teammate says ".jmx files are binary, you can\'t really review them." Is that true?' }, a: { en: '.jmx files are actually plain XML text, not binary — they ARE diffable and reviewable in a pull request, git diff shows exactly which elements changed like any text-based config file. The practical challenge isn\'t the format, it\'s readability: JMeter\'s GUI generates verbose, deeply-nested XML harder to scan visually than hand-written YAML, so reviewers often open the file in JMeter\'s GUI alongside the raw diff to understand what a change does. Treating .jmx files as version-controlled, reviewed artifacts is exactly right — the format supports it, the tooling experience just isn\'t as smooth as reviewing application code.' } },
              { level: 'basic', q: { en: 'What\'s the conceptual difference between a Logic Controller (like a Loop Controller) and a Sampler, and why does mixing up their purpose cause confusing test plans?' }, a: { en: 'A Sampler actually DOES something — it sends a real request and produces a result that shows up in reports. A Logic Controller controls HOW its children execute — a Loop Controller repeats its children N times, an If Controller conditionally runs them — but neither generates a request or appears as a row in results. A common beginner confusion is expecting a Logic Controller to "do" something measurable on its own — it\'s purely an organizational/flow-control wrapper around the Samplers that generate measurable load, similar to how a Java for-loop itself produces no output, only the statements inside it do.' } },
              { level: 'basic', q: { en: 'You remove the HTTP Cookie Manager from a test plan "to simplify it," and now every request that depends on being logged in fails even though the login request itself succeeds. What did removing it break?' }, a: { en: 'Without an HTTP Cookie Manager, JMeter doesn\'t automatically store and resend session cookies like a real browser does — login might succeed and the server might respond with Set-Cookie, but JMeter simply discards it and sends the NEXT request with no session information, making the server treat it as an unauthenticated visitor. Adding HTTP Cookie Manager as a Config Element restores this automatic browser-like handling. This is different from explicit token correlation (JSON Extractor + Authorization header) — cookie-based sessions and token-based auth need their own respective handling.' } },
              { level: 'basic', q: { en: 'Your team runs a 10,000-user load test and the resulting .jtl results file is several gigabytes, painfully slow to open afterward. What configuration choice likely caused this, and how do you fix it?' }, a: { en: 'The default .jtl format can log EVERY field for EVERY sample (including full response data) via jmeter.properties or the Listener\'s "Save As" config — for a 10,000-user, long-duration test, this generates enormous redundant data, most of which is never actually inspected. The fix: log only the fields needed for analysis (response time, response code, success/fail, thread name, timestamp) and disable saving the full response body for passing requests, the single biggest space consumer. For huge tests, consider streaming results to a Backend Listener (InfluxDB) instead of a flat file entirely.' } },
              { level: 'basic', q: { en: 'You need to override a test plan\'s thread count from the command line for different CI environments, and you see both -J and -D flags used in different examples online. What\'s the practical difference?' }, a: { en: '-J sets a JMeter PROPERTY (accessible via ${__P(propname)}) — the standard way to parameterize a test plan from outside, e.g., -Jusers=500. -D sets a JVM SYSTEM property instead, for configuring JMeter\'s own runtime behavior (proxy settings, Java-level config), not values your test plan\'s logic typically reads. For CI parameterization (user counts, target hosts per environment), -J is almost always what you want; -D is reserved for genuine JVM-level configuration, far less common in everyday test plan usage.' } },
              // ── INTERMEDIATE ────────────────────────────────────
              { level: 'intermediate', q: { en: 'What is Correlation in JMeter? How do you implement it?' }, a: { en: 'Correlation is extracting dynamic values (CSRF tokens, session IDs, auth tokens) from server responses and reusing them in subsequent requests — without it, tests fail because these values change per session. Implementation: add a JSON Extractor (or Regular Expression Extractor) to the response containing the value, set a Reference Name (e.g., authToken) and JSON Path ($.token), then reference ${authToken} in subsequent request headers (Authorization: Bearer ${authToken}). Correlation is the single most common reason a recorded test plan fails on replay even though it worked perfectly during recording.' } },
              { level: 'intermediate', q: { en: 'What are Timers in JMeter and why are they important?' }, a: { en: 'Timers introduce a delay (think time / pacing) between requests within a thread, simulating real user behavior — real users never fire requests as fast as possible. Without timers, JMeter generates unrealistic load that can saturate the server with request rates no real user population would ever produce. Common timers: Constant Timer (fixed delay), Gaussian Random Timer (variable delay around an average, more realistic), Uniform Random Timer (random delay within a range), and the plugin-based Throughput Shaping Timer (controls exact requests/second). Skipping timers is one of the most common reasons a load test\'s numbers don\'t resemble production reality.' } },
              { level: 'intermediate', q: { en: 'What are the most important metrics in a JMeter report, and what values are typically acceptable?' }, a: { en: 'Average Response Time (mean, target often < 2000ms for web apps), 90th Percentile/P90 (90% of users get this or faster, target < 3000ms), 99th Percentile/P99 (worst case for 99% of users, target < 5000ms), Error Rate % (target < 1% for healthy systems), Throughput (requests/second the system processes, higher is better), and Apdex Score (user satisfaction 0-1: Satisfied > 0.85, Tolerating 0.5-0.85, Frustrated < 0.5). Interviewers specifically probe whether you understand that Average can look fine while P99 is terrible — the percentile, not the average, is what a meaningful fraction of real users actually experience.' } },
              { level: 'intermediate', q: { en: 'How do you handle authentication in JMeter — Basic Auth, OAuth2/Bearer tokens, and session/cookie-based auth?' }, a: { en: 'Basic Auth: add an HTTP Authorization Manager config element with the base URL, username, and password. OAuth2/Bearer tokens: send a login request first, extract the token with a JSON Extractor, then add it via HTTP Header Manager as "Authorization: Bearer ${token}" on subsequent requests. Cookie/session-based: add an HTTP Cookie Manager config element, which automatically handles Set-Cookie headers and resends them, the same way a browser would. Each mechanism needs its own distinct handling — using a Cookie Manager when the app actually uses bearer tokens (or vice versa) is a common setup mistake that silently breaks every authenticated request.' } },
              { level: 'intermediate', q: { en: 'What is the difference between Throughput and Response Time?' }, a: { en: 'Throughput is the number of requests the system processes per unit time (requests/second or TPS) — it measures the server\'s capacity. Response Time is how long a single request takes to complete — it measures the user\'s experience. As you increase users, throughput rises until the server saturates; after saturation, throughput plateaus while response times increase sharply — the "knee" of this curve is the system\'s practical operating limit. A common interview trap is conflating the two: a system can have high throughput and terrible response times simultaneously (lots of slow requests being processed) — they measure different things and must both be reported.' } },
              { level: 'intermediate', q: { en: 'What is Parameterization in JMeter? Name different methods.' }, a: { en: 'Parameterization is using different data values across test iterations instead of hardcoded values, so each virtual user (or each iteration) exercises the application with realistic, varied input rather than always the same fixed value. Methods: CSV Data Set Config (read from CSV files, best for large datasets), User Defined Variables (test-level variables overridable from the CLI with -J), random functions (${__Random(1,1000)}), Counter Config (incrementing counter for sequential IDs), and JSR223/Groovy (programmatic data generation for more complex cases). Skipping parameterization is one of the most common reasons a load test accidentally measures cache performance instead of genuine application capacity.' } },
              { level: 'intermediate', q: { en: 'Your test plan has 5 separate HTTP samplers (login, get-profile, get-cart, add-item, checkout) but your report shows 5 disconnected response times instead of one meaningful "checkout flow" duration. How do you group them into one logical transaction?' }, a: { en: 'Wrap the relevant samplers in a Transaction Controller, which aggregates their combined execution time into a single reported "transaction" — the report shows one row for "checkout-flow" with its own response time, in addition to or instead of individual sampler rows depending on the "Generate parent sample" checkbox. This is essential for reporting business-meaningful metrics (how long the WHOLE checkout takes) rather than only technical metrics (how long one HTTP call took) — stakeholders usually care about the former, engineers need both.' } },
              { level: 'intermediate', q: { en: 'Your test needs to simulate realistic traffic where 80% of virtual users just browse products and 20% complete a checkout, rather than every user doing the exact same fixed sequence. What Logic Controller fits this percentage-based branching?' }, a: { en: 'A Throughput Controller (set to "Percent Executions" mode) executes its children only a configured percentage of the time across iterations — set one wrapping the browse-only flow to 80% and a second wrapping checkout to 20%, and across many iterations JMeter approximates that traffic split. This is more realistic than a fixed sequence every user follows identically, which almost never matches real traffic and can produce misleadingly uniform load test results compared to production\'s actual mixed usage.' } },
              { level: 'intermediate', q: { en: 'A "flash sale" scenario needs to simulate exactly 500 users hitting checkout at the EXACT same instant, not gradually ramped up over time. A standard Thread Group\'s ramp-up period staggers starts — how do you force true simultaneous execution?' }, a: { en: 'A Synchronizing Timer blocks each thread at that point in the test plan until a configured number of threads have ALL arrived at the same timer, then releases them all simultaneously — this creates a genuine "everyone fires at once" spike regardless of how staggered the Thread Group\'s ramp-up was. Set "Number of Simultaneous Users to Group by" to 500 to hold all 500 threads at that barrier until they\'ve all caught up. This specifically tests true concurrent-spike scenarios (flash sales, ticket releases) that a normal ramp-up, by design, never produces.' } },
              { level: 'intermediate', q: { en: 'Your test plan has grown to 2,000 lines of XML maintained by three different QA engineers, and merge conflicts on the single .jmx file are becoming constant. How does JMeter support modularizing a large test plan across a team?' }, a: { en: 'Include Controllers let you split a test plan into separate .jmx fragment files (login-flow.jmx, checkout-flow.jmx, common-config.jmx) assembled into a single run via Include Controller references in a thin "orchestrator" test plan — each engineer owns and edits their fragment independently, dramatically reducing merge conflicts versus everyone editing one massive shared file. Test Fragments (a dedicated element for content meant to be included, not run standalone) make the intent explicit. This is the JMeter equivalent of splitting a monolithic codebase into team-owned modules.' } },
              { level: 'intermediate', q: { en: 'An older test plan uses BeanShell PreProcessors for custom scripting logic, and a teammate suggests migrating to JSR223 with Groovy instead. Is this just a style preference, or is there a real reason to switch?' }, a: { en: 'JSR223 with Groovy is measurably faster than BeanShell for the same logic, because JSR223 compiles and CACHES the script (when "Cache compiled script" is checked), while BeanShell interprets it fresh every iteration — at scale, this compilation overhead becomes a real performance cost that can itself skew load test results. Groovy is also closer to actual Java syntax, easier for a Java-background team to read. There\'s no remaining reason to start new test plans with BeanShell — it\'s effectively legacy, kept only for backward compatibility with old plans.' } },
              { level: 'intermediate', q: { en: 'A server response contains multiple matching values for the same regex pattern (e.g., 10 product IDs on a search results page), but your Regex Extractor only ever captures the first one. How do you extract a specific one, or a random one, instead?' }, a: { en: 'The Regex Extractor\'s "Match No." field controls which occurrence to capture: 1 (default) takes the first match, 2 the second, and so on; setting Match No. to 0 captures ALL matches into indexed variables (productId_1, productId_2, ... productId_matchNr). To pick a genuinely RANDOM match, set Match No. to -1 to capture all, then use ${__Random(1,${productId_matchNr})} to pick a random index. This pattern simulates a real user clicking a random search result rather than always the first, avoiding unrealistically concentrated load on one specific item.' } },
              { level: 'intermediate', q: { en: 'You set a variable in Thread Group A using a JSR223 Sampler, but Thread Group B can\'t see that value at all even though both run in the same test plan execution. Why, and what should you have used instead?' }, a: { en: 'Variables (vars.put(), accessed via ${varname}) are scoped per-THREAD — they don\'t cross Thread Groups or even between threads in the same group, since each thread has its own independent variable space simulating an independent user. Properties (props.put(), accessed via ${__P(propname)}) are scoped at the JVM/test-plan level and ARE visible across all Thread Groups — this is what you need for genuinely global, shared values. The fix is using props for anything that legitimately needs to be shared across Thread Groups, keeping vars for genuinely per-user values like a session token.' } },
              { level: 'intermediate', q: { en: 'Your performance test runs for 3 hours, and you want to watch response times and error rates trending live on a dashboard rather than waiting until the test finishes. What JMeter feature enables this?' }, a: { en: 'A Backend Listener configured with the InfluxDB (or Graphite) implementation streams every sample result to an external time-series database in real-time as the test runs, rather than only writing to a local .jtl file you can\'t meaningfully inspect until completion. Pairing this with a Grafana dashboard querying that InfluxDB instance gives a live, continuously-updating view of response times, error rates, and throughput while the 3-hour test is still running — letting you abort early if something is clearly broken instead of discovering it only after the full 3 hours.' } },
              { level: 'intermediate', q: { en: 'Every single request passes individually when you click through the test plan in GUI mode one at a time, but the same plan fails massively when run with 500 concurrent threads in Non-GUI mode. What are the most likely causes of this gap?' }, a: { en: 'Running one request at a time never exercises concurrency-dependent bugs — shared/incorrectly-scoped variables (one thread overwriting another\'s token due to a vars/props mistake), server-side resource exhaustion (connection pool exhaustion, DB lock contention) only manifesting under real concurrent load, and client-side resource limits (the JMeter machine running out of file handles or memory at 500 threads) are all invisible at 1-thread testing but very real at scale. Never trust a GUI single-click test as sufficient validation — concurrency behavior can only be validated by actually running with realistic concurrency, ideally first at a moderate scale before jumping straight to 500.' } },
              { level: 'intermediate', q: { en: 'Your load test results look unrealistically fast compared to what real users experience, and you suspect JMeter isn\'t modeling browser caching behavior at all. What\'s missing, and what does adding it actually change?' }, a: { en: 'By default, JMeter has no HTTP Cache Manager, meaning every request — including static assets a real browser would cache (CSS, JS, images) — gets fully re-fetched on every request, generating more server load than real traffic would and producing results that don\'t represent actual user experience. Adding an HTTP Cache Manager makes JMeter respect cache-control headers like a real browser, giving a more realistic profile — though for pure backend/API testing this often doesn\'t matter much, while for full-page web testing it can dramatically change both the generated load and the resulting timing.' } },
              { level: 'intermediate', q: { en: 'You configured a CSV Data Set Config with "Sharing Mode: All threads" and 500 unique rows, yet the application log shows the same account logging in more than once during the run. All threads is supposed to hand out a different row each time, so where do the duplicates come from, and how do you fix it?' }, a: { en: '"All threads" reads the file through ONE shared, synchronized reader, so two threads never receive the same line from a single pass over the file — the mode itself is not the cause. The usual cause is arithmetic: 500 threads × 10 iterations is 5,000 reads against 500 rows, and with "Recycle on EOF: True" the reader silently wraps back to row 1. Either supply at least threads × iterations rows, or set "Recycle on EOF: False" with "Stop thread on EOF: True" so the test stops instead of reusing data. The second cause is distributed testing: every remote engine reads its OWN copy of the file, so three engines send each row three times — split the CSV per engine. In Java terms it is one `BufferedReader` shared behind a `synchronized` method: the lock stops two threads getting the same line, but it cannot stop you from reopening the file once it runs out.' } },
              { level: 'intermediate', q: { en: 'Your load test shows response times degrading badly after 20 minutes, but you can\'t tell if the application server is actually struggling or if the JMeter test machine itself is the bottleneck. How do you distinguish these without guessing?' }, a: { en: 'Install the PerfMon plugin\'s server agent on the application-under-test\'s host and add a PerfMon Metrics Collector listener — this correlates CPU, memory, disk I/O, and network usage of the SERVER directly alongside JMeter\'s response-time graph on the same timeline, so you can see whether server CPU genuinely spikes when response times degrade (real server-side bottleneck) or stays flat while only the JMeter machine\'s own CPU/memory climbs (client-side bottleneck). Without this correlation, "response times got worse" is a symptom with at least two very different root causes requiring completely different fixes.' } },
              { level: 'intermediate', q: { en: 'A teammate\'s load test has every one of 1,000 virtual users log in within the first 2 seconds, runs for 10 minutes, then everyone logs out simultaneously. Why is this an unrealistic load shape, and what should a more realistic test look like?' }, a: { en: 'Real traffic essentially never arrives as a near-instant spike followed by a flat plateau and an instant drop — that shape only tests the system\'s response to an artificial login storm, not its behavior under sustained, gradually-varying real-world load. A more realistic shape has three phases: a gradual ramp-up (mimicking organic traffic growth), a steady-state period at target load (long enough to observe stable behavior and GC pauses, not just a snapshot), and a gradual ramp-down rather than instantly killing all sessions at once. The Ultimate Thread Group plugin makes defining multi-phase load shapes far easier than chaining basic Thread Groups manually.' } },
              { level: 'intermediate', q: { en: 'Two engineers disagree about whether a slow load test result reflects a real application problem or a JMeter test machine limitation. What specific evidence would settle this disagreement?' }, a: { en: 'Check JMeter\'s own resource usage during the test (PerfMon on the JMeter machine itself, OS-level monitoring, or JMeter\'s own JVM heap usage) — if the JMeter machine\'s CPU is pegged at 100% or its heap is near max while the application server\'s CPU sits comfortably low, the bottleneck is the LOAD GENERATOR, not the system under test. If the application server shows high CPU/memory/connection-pool saturation correlated exactly with the response time degradation, that\'s a genuine server-side bottleneck. Never trust a degrading response-time graph alone — always correlate against BOTH client-side and server-side resource metrics before concluding where the bottleneck lives.' } },
              // ── ADVANCED ────────────────────────────────────────
              { level: 'advanced', q: { en: 'How do you integrate JMeter with Jenkins/CI-CD pipelines?' }, a: { en: 'Option 1: Jenkins Performance Plugin — add a "Publish Performance Test Result Report" post-build action pointing to the .jtl file, with thresholds that fail the build if error rate or average response time exceed set limits. Option 2: a Shell/Bat build step that runs the JMeter CLI directly and checks the exit code. Option 3: GitHub Actions using actions/setup-java, downloading JMeter, running the CLI, and uploading the HTML report as a build artifact. In every case, run in Non-GUI mode, and gate the build on a meaningful threshold, not just "did JMeter exit successfully."' } },
              { level: 'advanced', q: { en: 'What is Distributed Testing in JMeter, and when do you need it?' }, a: { en: 'Distributed testing uses multiple machines to generate load in coordination — a Controller machine manages multiple Worker (Injector) machines via JMeter\'s built-in RMI-based mechanism. Use it when a single machine can\'t generate enough load (e.g., 5000+ users needed), when you need more realistic geographic user distribution, or when CPU/network limits on one machine cap achievable load. Rule of thumb: a decent server can handle roughly 300-500 HTTP threads on a single machine; beyond that, add workers. Setup: run jmeter-server on each worker, add their IPs to remote_hosts in jmeter.properties on the controller, and run with the -R flag.' } },
              { level: 'advanced', q: { en: 'A distributed test across 5 worker machines shows P99 latency values that look impossibly inconsistent between workers — one reports P99=200ms, another P99=4500ms for the supposedly identical scenario at the same wall-clock time. Before suspecting the application, what infrastructure issue should you rule out first?' }, a: { en: 'Clock skew between worker machines is a classic, often-overlooked cause: if each worker\'s system clock isn\'t precisely synchronized (NTP drift, especially on cloud VMs without reliable time sync), each worker\'s OWN measurements stay internally consistent, but timestamps used to correlate "what was happening across all workers at this moment" become unreliable, and aggregate percentile calculations depending on consistent cross-worker timing can mislead. Ensure all workers (and the controller) run NTP with tight sync before trusting cross-worker aggregate comparisons, and when in doubt, validate by checking each worker\'s OWN local results file in isolation first.' } },
              { level: 'advanced', q: { en: 'You need to design a JMeter architecture capable of simulating 50,000 concurrent users, far beyond what any single machine can generate. What does the actual topology and coordination look like at this scale?' }, a: { en: 'A Controller coordinates many Worker machines via JMeter\'s built-in RMI-based distributed testing — but native distributed mode has practical scaling limits around RMI coordination overhead when worker counts get very large, so beyond a certain scale teams switch to container-orchestrated approaches (a Kubernetes Job per worker, or a cloud load-testing service like BlazeMeter/Azure Load Testing that manages provisioning, coordination, and aggregation natively) rather than hand-managing RMI across 50+ machines. At 50,000 users, per-machine thread limits (realistically a few hundred to low thousands before resource exhaustion) mean you need at minimum dozens of worker machines regardless of orchestration approach — the math drives the worker count, not a guess.' } },
              { level: 'advanced', q: { en: 'A single JMeter machine running 3,000 threads is hitting OutOfMemoryError and degraded performance well before the application server shows any signs of strain. What JVM/HTTP-client-level tuning addresses generating high thread counts from one machine?' }, a: { en: 'Increase JMeter\'s own JVM heap (HEAP=-Xms4g -Xmx8g in jmeter.bat/sh) since each thread carries non-trivial memory overhead and 3,000 threads can exhaust a default-sized heap before any application bottleneck is reached. Switch the HTTP Request implementation to HttpClient4 (more memory-efficient than the legacy implementation) and disable unnecessary result-saving fields (response body, headers) per sample at this scale. If a single machine genuinely can\'t sustain the needed thread count even after tuning, that\'s the signal to switch to distributed testing rather than continuing to fight one machine\'s physical limits.' } },
              { level: 'advanced', q: { en: 'Your application has a suspected memory leak that only manifests after running under moderate load for many hours, not during a typical 30-minute load test. How would you design a JMeter soak/endurance test to catch this, and what would you watch for?' }, a: { en: 'Configure a Thread Group with Duration (not Loop Count) set to 24+ hours at a MODERATE, sustained load — not peak load, since the goal is detecting slow degradation, not finding the breaking point — with realistic pacing via a Timer to avoid artificial peak load for the whole duration. Watch the application server\'s memory trend over the full duration via PerfMon/APM — a genuine leak shows as a slowly, steadily CLIMBING graph that never returns to baseline after GC, distinct from normal sawtooth GC patterns. Also watch JMeter\'s own response-time trend — gradually increasing times over hours at constant load is the classic external symptom of a server-side leak.' } },
              { level: 'advanced', q: { en: 'A load test shows P99 latency doubled compared to last month\'s baseline run, but simply re-running the same JMeter test plan again doesn\'t tell you WHY it got slower. How do you actually root-cause a performance regression rather than just re-confirming it exists?' }, a: { en: 'Correlate the exact time window of the degraded JMeter run with APM tool traces (New Relic, Datadog, Dynatrace) covering the same window — APM shows distributed traces breaking down where time was spent inside a single slow request (a specific slow SQL query, an N+1 pattern, a slow downstream call), which JMeter cannot see since it only measures total round-trip time from OUTSIDE, with zero visibility into server-side processing. Re-running JMeter alone confirms the regression is real but provides no information about WHERE the extra time is spent — that requires combining load generation (JMeter) with observability (APM).' } },
              { level: 'advanced', q: { en: 'Your distributed JMeter setup across cloud VMs works in a private network, but a security review flags the RMI ports between Controller and Workers as a risk if these machines are ever exposed beyond a tightly controlled network. How do you secure this?' }, a: { en: 'JMeter\'s distributed mode RMI communication is unauthenticated and unencrypted by default — fine on a fully private, locked-down network, but risky if any worker or controller has a public IP, since anyone reaching those RMI ports can potentially control the Controller-Worker communication. Mitigations: keep Controller and Workers exclusively on a private network/VPC with security groups restricting RMI ports to only the specific IPs that need them, never expose them to the public internet, and consider SSH tunneling if workers must span network boundaries. Treat the controller-worker RMI link with the same isolation discipline as an unauthenticated database connection — never directly internet-facing.' } },
              { level: 'advanced', q: { en: 'Your team is migrating from running JMeter locally/on a self-managed VM to a cloud load-testing service (BlazeMeter, Azure Load Testing). Beyond "it runs in the cloud now," what actually changes in your test design and workflow?' }, a: { en: 'The .jmx test plan itself typically stays mostly unchanged, since these services are usually JMeter-compatible and run your existing plan. What changes: worker provisioning and coordination become the platform\'s responsibility, test execution becomes a managed, often pay-per-use cloud resource, and result dashboards are typically richer out of the box than self-managed JMeter\'s own reporting. Tradeoffs to evaluate: cost at scale, data residency/security (test traffic and embedded credentials now traverse a third-party platform), and reduced low-level control over exact worker machine specs compared to infrastructure you fully own.' } },
              { level: 'advanced', q: { en: 'Your team wants CI to automatically fail a build if a performance test shows SLA regression, but a naive "fail if P99 > 2000ms" gate keeps producing false-positive failures on a noisy, oversubscribed CI runner unrelated to the application actually being slower. How do you design a gate that\'s actually trustworthy?' }, a: { en: 'A single noisy run\'s absolute threshold is fragile precisely because CI infrastructure introduces variance unrelated to the application — compare against a BASELINE from a comparably-provisioned environment instead, flagging regression only when the new run is significantly worse than its own historical baseline (e.g., P99 up more than 20% versus the trailing N-run average), more robust to general noise than a fixed cutoff. Running performance tests on dedicated, consistently-provisioned CI runners removes a major noise source at the root. For genuinely noisy environments, require the regression to persist across 2 consecutive runs before failing the build, trading immediate signal for fewer false positives.' } },
              { level: 'advanced', q: { en: 'A teammate proposes switching from JMeter to Gatling or k6 for a new project, arguing JMeter\'s thread-per-virtual-user model doesn\'t scale as well as their async/event-loop models. Is this a valid technical concern, and when does it actually matter?' }, a: { en: 'It\'s a genuine architectural difference: JMeter spawns one actual OS thread per virtual user (notable memory/context-switching overhead, limiting practical single-machine concurrency to roughly low-thousands of threads), while Gatling and k6 use an async event-loop model simulating substantially more concurrent users per machine with the same hardware. This matters when you need very high concurrency from limited hardware — JMeter would need proportionally more worker machines. It matters far less at moderate scale (hundreds to low-thousands of users), where JMeter\'s much larger plugin ecosystem, GUI-based recording, and broader protocol support (JDBC, FTP, JMS, not just HTTP) are real advantages — the right tool depends on actual scale and protocol needs, not a blanket "newer is better" assumption.' } },
              { level: 'advanced', q: { en: 'Your load test uses the same hardcoded product ID for all 5,000 virtual users\' "add to cart" requests, and results show suspiciously fast response times compared to what you\'d expect at that scale. How might identical test data be skewing your results, and how do you fix it?' }, a: { en: 'If the application or any layer in front of it (CDN, cache, DB query cache) caches responses keyed by product ID, hammering the SAME ID 5,000 times means most requests are served from a cache HIT rather than exercising the real, uncached path varied real users would trigger — your test is accidentally measuring cache performance, not genuine capacity under realistic traffic. The fix is parameterizing product IDs via CSV Data Set Config with a realistic distribution of many different IDs, ideally matching real production patterns, rather than every user hitting one ID. This is a frequently-missed source of unrealistically optimistic results that only surfaces as a production incident when real traffic doesn\'t enjoy the same cache-hit rate.' } },
              { level: 'advanced', q: { en: 'After a distributed test across 4 workers, the Controller\'s aggregated report shows a total sample count that doesn\'t match the sum of each worker\'s individual local .jtl file sample counts. What are the likely causes, and how do you investigate?' }, a: { en: 'Check whether all 4 workers actually completed and reported back successfully — a worker that crashed, lost network connectivity mid-test, or was still running when results were aggregated would cause its samples to be under-counted or missing entirely, a silent partial-failure easy to miss if you only check the final aggregate. Also verify all workers ran the IDENTICAL test plan and JMeter version — a stale plan or different version on one worker produces a different sample count for legitimate reasons, not an aggregation bug. Always inspect each worker\'s OWN local results file independently before trusting the aggregate, since the aggregate is only as correct as its least-reliable contributing worker.' } },
              { level: 'advanced', q: { en: 'Your application uses a proprietary binary protocol that none of JMeter\'s built-in Samplers (HTTP, JDBC, TCP, etc.) can correctly construct or parse. The team needs to load test it anyway. What\'s the actual path to making this work in JMeter?' }, a: { en: 'JMeter supports custom Samplers written in Java implementing the JavaSamplerClient interface — write a Java class handling the protocol\'s request construction and response parsing, package it as a .jar, drop it into JMeter\'s /lib/ext directory, and it appears under Add → Sampler → Java Request like any built-in sampler. This is a genuine software development task (proper Java development, unit testing the protocol logic, packaging/versioning the plugin), not a quick GUI configuration. Before building this, verify no existing community plugin already supports the protocol — building a custom Sampler is the answer only when nothing existing already solves it.' } },
              { level: 'advanced', q: { en: 'Your load test shows P99 latency of 4 seconds and throughput of 200 requests/second at 1,000 concurrent users — but leadership\'s actual question is "how many application servers do we need for Black Friday traffic of 50,000 concurrent users?" How do you translate JMeter\'s raw numbers into that infrastructure decision?' }, a: { en: 'First confirm whether throughput is genuinely server-limited (confirmed via PerfMon/APM showing high CPU/connection-pool saturation at 1,000 users) versus client-limited — only a genuinely server-limited result is meaningful for extrapolation. If server-limited, the relationship between users and required capacity usually isn\'t perfectly linear (connection pool limits and DB bottlenecks often degrade faster than linearly), so naive math like "50,000 ÷ 1,000 × current server count" tends to UNDER-provision — run additional tests at intermediate points (5,000, 15,000, 30,000) to observe the actual scaling curve, not just two data points, then combine that empirical curve with cost/headroom requirements to land on a defensible server count.' } },
            ],
          },
          {
            type: 'quiz',
            question: 'In JMeter, you send a login request and need to use the returned token in all subsequent requests. Which component extracts the token from the JSON response?',
            options: [
              'Response Assertion — validates the response content',
              'JSON Extractor — extracts values from JSON responses using JSONPath',
              'HTTP Cookie Manager — handles cookies automatically',
              'CSV Data Set Config — reads data from CSV files',
            ],
            correct: 1,
            explanation: 'JSON Extractor is a Post-Processor that reads a server response and extracts values using JSONPath expressions. Set Reference Name (e.g., authToken) and JSON Path (e.g., $.data.token). Then use ${authToken} in subsequent request headers.',
          
        retryQuestion: {
      "question": "You have a test where the server returns a 'userId' inside a nested JSON object. Which JMeter Post-Processor should you add to your HTTP Request to capture this ID for later use?",
      "options": [
            {
                  "id": "a",
                  "text": "XPath Extractor"
            },
            {
                  "id": "b",
                  "text": "Regular Expression Extractor"
            },
            {
                  "id": "c",
                  "text": "JSON Extractor"
            },
            {
                  "id": "d",
                  "text": "BeanShell Pre-Processor"
            }
      ],
      "correct": "c",
      "explanation": "The JSON Extractor is the designated tool for parsing JSON responses. By providing a JSONPath expression (e.g., $.user.id), you can easily extract specific values into a JMeter variable to be referenced later in the test plan as ${userId}."
}
},
          {
            type: 'quiz',
            question: 'A JMeter test shows: average response time 800ms but 99th percentile (P99) is 12,000ms. What does this indicate?',
            options: [
              'The test plan is configured incorrectly',
              'The server performance is consistently good',
              'Most users have good experience but 1% of requests are very slow — likely a tail latency issue',
              'The Ramp-Up period is too short',
            ],
            correct: 2,
            explanation: 'Average hides outliers. P99 = 12s means 1% of users wait 12 seconds — unacceptable for most apps. This is tail latency, often caused by GC pauses, database query variability, or thread pool exhaustion. Always look at P90 and P99 alongside the average.',
          
        retryQuestion: {
      "question": "If your JMeter report displays an average response time of 100ms, but the Median (50th percentile) is 95ms and the P95 is 800ms, what is the correct interpretation?",
      "options": [
            {
                  "id": "a",
                  "text": "The system is performing optimally for all users"
            },
            {
                  "id": "b",
                  "text": "The test plan is invalid because the average is higher than the median"
            },
            {
                  "id": "c",
                  "text": "While half the users have a fast experience, 5% of users are experiencing significant delays"
            },
            {
                  "id": "d",
                  "text": "The server has crashed during the test run"
            }
      ],
      "correct": "c",
      "explanation": "The Median tells you the experience of the middle user. A high P95 (800ms) compared to the median (95ms) indicates that the top 5% of requests are taking significantly longer than the rest, highlighting performance inconsistency or tail latency."
}
},
          jmeterAveragePercentileFilm,
          jmeterAveragePercentileStep,
          jmeterAveragePercentilePractice,
        ],
      },
    ],
  },

  // ── TURKISH ────────────────────────────────────────────────────────────────
  tr: {
    hero: {
      title: '⚡ Apache JMeter',
      subtitle: 'Performans ve Yük Testi Aracı',
      intro: 'Sıfırdan başlayarak web uygulamalarınızın ve API\'lerinizin performansını nasıl ölçeceğinizi, analiz edeceğinizi ve iyileştireceğinizi öğrenin — ön bilgi gerekmez.',
    },
    tabs: ['🎯 Giriş', '📦 Kurulum', '📚 Orta Seviye', '🚀 İleri Seviye', '🛠️ Gerçek Hayat', '🔗 Ekosistem', '💼 Mülakat Soruları'],
    sections: [
      {
        title: '🎯 JMeter ve Performans Testi Nedir?',
        blocks: [
          { type: 'simple-box', emoji: '⚡', content: "Bir köprü mühendisini düşün: köprünün 10.000 araç altında çöküp çökmeyeceğini anlamak için gerçek trafik yoğunluğunu beklemiyor — kontrollü bir ortamda simülasyon yapıyor, kırılma noktasını ölçüyor ve gerçek yük gelmeden önce takviye ediyor. JMeter, sunucun için tam olarak bunu yapar: binlerce sanal HTTP isteğini paralel göndererek latency, throughput ve hata oranlarını gerçek kullanıcılar etkilenmeden ölçer. Ama şu soruyu kafana tak: Selenium ve pytest zaten fonksiyonel hataları yakalıyorsa, neden ayrıca bir yük testi aracına ihtiyaç var? Çünkü bu araçlar her zaman yalnızca tek bir sanal kullanıcıyla çalışır — 500 eş zamanlı kullanıcı altında database connection pool'un sessizce tükendiğini ya da ürün fiyat sorgusunun ölçekte N+1 felakete dönüştüğünü asla ortaya çıkaramazlar. Java açısından bakarsak: ExecutorService ve CountDownLatch ile çok iş parçacıklı orkestrasyon zaten bildiğin bir şey — JMeter, Thread Group'larla aynı paralel yürütme gücünü sıfır kod yazarak, grafik arayüzle sağlar; Runnable sınıflarının yerini Thread Group, özel metrik toplayıcıların yerini Listener alır. QA'nın iş gerçeği şu: öncesinde yük testi yapılmadan production'a çıkan her flash sale, ürün lansmanı veya pazarlama patlaması, kesinti ve kalıcı kullanıcı güveni kaybı riskiyle oynanan bir kumardan başka bir şey değildir." },
          { type: 'text', content: 'Web siteniz sadece 5 kişi kullanırken mükemmel çalışıyor. Peki aynı anda 10.000 kişi ziyaret ettiğinde ne olur — mesela indirim kampanyası sırasında? Çöküyor mu? Yavaşlıyor mu? Performans testi tam olarak buna cevap verir.' },
          { type: 'text', content: 'Performans testi, bir sistemin farklı yük koşulları altında hız, kararlılık ve ölçeklenebilirlik açısından değerlendirilmesi sürecidir. Fonksiyonel hata bulmakla değil, sistemin yük altındaki DAVRANIŞIYLA ilgilenir.' },
          { type: 'heading', text: 'Performans Testi Türleri' },
          {
            type: 'grid', cols: 3,
            items: [
              { icon: '📈', label: 'Yük Testi (Load)', desc: 'Beklenen kullanıcı sayısını simüle eder. "1000 kullanıcıyı kaldırabilir miyiz?" — en yaygın tür.' },
              { icon: '💥', label: 'Stres Testi', desc: 'Sistem çöküne kadar limitin ötesine iter. Kırılma noktasını bulur.' },
              { icon: '⚡', label: 'Spike Testi', desc: 'Ani kullanıcı artışı. "10 saniyede 5000 kullanıcı gelirse ne olur?"' },
              { icon: '📦', label: 'Hacim Testi', desc: 'Büyük veri miktarlarını test eder. "10 milyon DB kaydıyla ne olur?"' },
              { icon: '⏳', label: 'Dayanıklılık Testi', desc: 'Saatler/günler boyunca orta yük. Bellek sızıntısı ve yavaş çöküşü bulur.' },
              { icon: '📊', label: 'Ölçeklenebilirlik', desc: 'Sistem yatay ölçekleniyor mu? "2 sunucu ekleyince throughput iki katına çıkıyor mu?"' },
            ]
          },
          { type: 'heading', text: 'Apache JMeter Nedir?' },
          { type: 'text', content: 'Apache JMeter, yük testi ve performans ölçümü için tasarlanmış ücretsiz, açık kaynaklı bir Java uygulamasıdır. 1998\'de Stefano Mazzocchi tarafından web sunucusu testi için yaratılan JMeter, bugün dünyanın en yaygın kullanılan açık kaynaklı performans test aracı haline gelmiştir.' },
          {
            type: 'list', icon: '✅',
            title: 'JMeter\'ın Öne Çıkan Özellikleri:',
            items: [
              '%100 ücretsiz ve açık kaynak (Apache Lisansı 2.0)',
              'HTTP/S, REST, SOAP, FTP, JDBC, LDAP, SMTP, JMS ve daha fazlasını destekler',
              'Test oluşturma için güçlü GUI, çalıştırma için Non-GUI modu',
              'Dağıtık test: bir kontrolcü, birden fazla yük üreteci',
              '600+ eklenti ile genişletilebilir',
              'Otomatik olarak güzel HTML raporları üretir',
              'Java olan her işletim sisteminde çalışır',
            ]
          },
          { type: 'heading', text: 'JMeter vs Diğer Araçlar' },
          {
            type: 'table',
            headers: ['Araç', 'Dil', 'GUI', 'Ücretsiz', 'En İyi Kullanım'],
            rows: [
              ['JMeter', 'Java', '✅ Evet', '✅ Evet', 'Kurumsal, çok protokol'],
              ['Locust', 'Python', '❌ Web UI', '✅ Evet', 'Python ekipleri'],
              ['k6', 'JavaScript', '❌ CLI', '✅ Evet', 'Geliştirici dostu, CI/CD'],
              ['Gatling', 'Scala/JS', '❌ CLI', '✅ Evet', 'Yüksek performans, kod odaklı'],
              ['LoadRunner', 'Çeşitli', '✅ Evet', '❌ Ücretli', 'Kurumsal, uyumluluk'],
            ]
          },
          { type: 'tip', content: 'JMeter, programlama geçmişi olmayan başlangıç seviyesi ve ekipler için en güvenli seçimdir. GUI\'si test oluşturmayı görsel ve sezgisel hale getirir.' },
          { type: 'heading', text: 'Gerçek Dünya Kullanım Örnekleri' },
          {
            type: 'list', icon: '🔹',
            items: [
              'E-ticaret: Kara Cuma trafiği altında ödeme akışını test etme',
              'Bankacılık: Giriş ve transfer API\'lerinin sabah yoğun saatini kaldırıp kaldırmadığını doğrulama',
              'Sağlık: Vardiya değişiminde hasta portalının yanıt verebildiğini doğrulama',
              'Oyun: Lansmandan önce oyun sunucularını stres testine tabi tutma',
              'Mikro servisler: Hangi servisin darboğaz olduğunu belirleme',
            ]
          },
          { type: 'heading', text: 'Performans Testi Piramidi' },
          {
            type: 'visual', variant: 'pyramid',
            title: 'Yük Testi Stratejisi — Ne Kadarı Yeterli?',
            levels: [
              { label: 'Dayanıklılık (Soak) Testleri', color: 'red', desc: 'Saatler/günler orta yük — nadir, pahalı' },
              { label: 'Stres Testleri', color: 'orange', desc: 'Limiti aş — kırılma noktasını bul' },
              { label: 'Spike Testleri', color: 'yellow', desc: 'Ani trafik artışı — esnekliği test et' },
              { label: 'Yük Testleri', color: 'blue', desc: 'Beklenen zirve kullanıcılar — her sürümde çalıştır' },
              { label: 'Smoke / Baseline', color: 'green', desc: '1-5 kullanıcı — sistemin çalıştığını doğrula' },
            ],
            note: 'Tabandan başla. Önce baseline belirle, sonra yük testi, sonra stres. Dayanıklılık testleri en seyrek çalıştırılır ama bellek sızıntılarını ortaya çıkarır.',
          },
          { type: 'heading', text: 'JMeter Test Planı Mimarisi' },
          {
            type: 'visual', variant: 'boxes',
            title: 'JMeter Test Bileşenleri Nasıl Bir Araya Gelir?',
            items: [
              { icon: '📋', label: 'Test Planı', desc: 'Kök konteyner' },
              { arrow: true },
              { icon: '👥', label: 'Thread Group', desc: 'Sanal kullanıcılar', highlight: true },
              { arrow: true },
              { icon: '📡', label: 'Sampler\'lar', desc: 'HTTP istekleri' },
              { arrow: true },
              { icon: '🔍', label: 'Assertion\'lar', desc: 'Yanıt doğrulama' },
              { arrow: true },
              { icon: '📊', label: 'Listener\'lar', desc: 'Sonuç toplama' },
            ],
            note: 'Thread Group = kullanıcılar. Sampler\'lar = ne yapıyorlar. Assertion\'lar = çalışıyor mu? Listener\'lar = ne oldu?',
          },
          {
            type: 'visual', variant: 'flow',
            title: 'JMeter Test Çalıştırma Akışı',
            steps: [
              { num: '1', label: 'Thread Group', desc: 'N kullanıcı başlar' },
              { num: '2', label: 'Ramp-up', desc: 'Kademeli başlangıç' },
              { num: '3', label: 'İstek Gönder', desc: 'HTTP Sampler', highlight: true },
              { num: '4', label: 'Yanıt Al', desc: 'Durum + gövde' },
              { num: '5', label: 'Doğrula', desc: '200 kontrolü' },
              { num: '6', label: 'Kaydet', desc: 'Metrikleri sakla' },
              { num: '7', label: 'Raporla', desc: 'HTML çıktısı' },
            ],
            note: '3-6. adımlar her thread\'deki her istek için tekrar eder. 100 kullanıcı × 10 istek = test başına 1.000 veri noktası.',
          },
          jmeterVirtualUserJourneyFilm,
          jmeterAggregateReportStep,
          jmeterThreadGroupPractice,
          {
            type: 'quiz',
            question: "JMeter'da 60 saniyede kademeli olarak başlayan 500 kullanıcıyı simüle etmek istiyorsunuz. Bunu hangi bileşen kontrol eder?",
            options: [
              'HTTP Request Sampler — neyin test edileceğini kontrol eder',
              'Thread Group — kullanıcı sayısını ve ramp-up süresini kontrol eder',
              'Response Assertion — geçme/başarısız koşullarını kontrol eder',
              'Listener — sonuç toplamayı kontrol eder',
            ],
            correct: 1,
            explanation: "Thread Group şunları tanımlar: (1) Thread sayısı = sanal kullanıcılar, (2) Ramp-up süresi = tüm kullanıcıları başlatmak için saniye sayısı, (3) Döngü sayısı = her kullanıcı başına tekrar. 60 saniyelik ramp-up ile 500 kullanıcı → saniyede ~8 yeni kullanıcı başlar.",
          
        retryQuestion: {
      "question": "JMeter'da 120 saniyelik bir sürede 1000 kullanıcının sisteme yüklenmesini (ramp-up) yapılandırmak istiyorsunuz. Bu ayar hangi bileşen ile yapılır?",
      "options": [
            {
                  "id": "a",
                  "text": "Logic Controller — mantıksal akışı yönetir"
            },
            {
                  "id": "b",
                  "text": "Thread Group — kullanıcı yükünü ve ramp-up süresini yapılandırır"
            },
            {
                  "id": "c",
                  "text": "Timer — istekler arası bekleme sürelerini ekler"
            },
            {
                  "id": "d",
                  "text": "Configuration Element — genel değişkenleri tanımlar"
            }
      ],
      "correct": "b",
      "explanation": "Thread Group, sanal kullanıcı sayısını ve bu kullanıcıların ne kadar sürede devreye gireceğini (Ramp-up period) belirleyen temel bileşendir. 1000 kullanıcıyı 120 saniyede başlatmak, saniyede yaklaşık 8.3 kullanıcının sisteme dahil olacağı anlamına gelir."
}
},
        ],
      },
      {
        title: '📦 Kurulum ve İlk Başlatma',
        blocks: [
          { type: 'simple-box', emoji: '📦', content: "JMeter kurulumu, taşınabilir bir Java CLI aracı kurmanın yapısal olarak aynısıdır — Apache Maven binary zip'ini indirip çıkarmak, bin/ dizinini PATH'e eklemek ve ardından terminalden çağırmak gibi düşün. JMeter da tamamen aynı şekilde çalışır: kurulum sihirbazı yok, sistem düzeyinde değişiklik yok, sadece açtığın bir dizin ve çağırdığın bir shell script. Peki neden JMeter kendi başına çalışan bir araç yerine Java'yı önkoşul olarak istiyor? Çünkü JMeter'ın kendisi bir Java uygulamasıdır — her Thread Group gerçek JVM thread'leri oluşturur, her sampler kaputun altında Java'nın HttpClient veya NIO kütüphanelerini kullanır ve tüm plugin ekosistemi Java bytecode üzerine inşa edilmiştir. Yani Selenium veya REST Assured testlerin için zaten bir JDK kuruluysa, ek setup maliyetin sıfırdır. Bunu k6 ile karşılaştır (Go runtime gerektirir) ya da Locust ile (Python + pip bağımlılıkları gerektirir) — JMeter'ın Java temeli, Java odaklı QA takımları için doğrudan bir avantajdır. QA operasyon gerçeği: yanlış yapılandırılmış veya hatalı versiyondaki bir JDK, JMeter'ın test çalıştırmanın başında sessizce başarısız olmasına ya da tahmin edilemez davranmasına neden olur — her zaman staging ortamına yönlendirmeden önce java -version komutunu doğrula, çünkü başlayamayan bir araç, hiç araç olmamaktan daha tehlikelidir." },
          { type: 'text', content: 'JMeter bir Java uygulamasıdır, bu nedenle önce Java kurulu olmalıdır. Kurulum basittir: indir, çıkart, çalıştır. "Kurulum sihirbazı" gerekmez.' },
          { type: 'heading', text: 'Adım 1: Java Kurulumu (JDK 8+)' },
          { type: 'text', content: 'JMeter 5.x için Java 8 veya üstü gereklidir. Java 11 veya 17 LTS önerilir.' },
          {
            type: 'code', code: `# Java kurulu mu kontrol et (terminal / komut istemcisinde çalıştır):
java -version

# Beklenen çıktı:
openjdk version "17.0.9" 2023-10-17

# Kurulu değilse, şuradan indir:
# https://adoptium.net  (ücretsiz, açık kaynak OpenJDK)
# veya https://www.oracle.com/java/technologies/downloads/`
          },
          jmeterJavaVersionCheckStep,
          { type: 'heading', text: 'Adım 2: JMeter İndir' },
          {
            type: 'steps',
            items: [
              'https://jmeter.apache.org/download_jmeter.cgi adresine git',
              '"Binaries" altında apache-jmeter-X.X.zip (Windows) veya .tgz (macOS/Linux) indir',
              'C:\\JMeter\\ veya ~/Applications/jmeter/ gibi bir konuma çıkart',
              'Kurulum gerekmez — hazır!',
            ]
          },
          { type: 'heading', text: 'Adım 3: JMeter GUI\'yi Başlat' },
          {
            type: 'code', code: `# Windows (çift tıkla veya cmd\'de çalıştır):
C:\\JMeter\\apache-jmeter-5.6\\bin\\jmeter.bat

# macOS / Linux:
cd ~/Applications/jmeter/apache-jmeter-5.6/bin
./jmeter.sh`
          },
          jmeterLaunchGuiStep,
          { type: 'info', content: 'İlk başlatma 10-20 saniye sürebilir. JMeter boş bir Test Planıyla açılır. GUI yalnızca test oluşturmak içindir — büyük testleri asla GUI modunda çalıştırma (bunun yerine CLI kullan).' },
          { type: 'heading', text: 'JAVA_HOME Ayarı (gerekirse)' },
          {
            type: 'code', code: `# Windows (Sistem Ortam Değişkenlerinde ayarla):
JAVA_HOME = C:\\Program Files\\Eclipse Adoptium\\jdk-17.0.9.9-hotspot

# macOS / Linux (~/. zshrc veya ~/.bash_profile\'e ekle):
export JAVA_HOME=$(/usr/libexec/java_home)
export PATH=$JAVA_HOME/bin:$PATH

# Doğrula:
echo $JAVA_HOME`
          },
          { type: 'tip', content: 'Masaüstünüzde jmeter.bat/jmeter.sh için bir kısayol oluşturun. JMeter\'ı sık açacaksınız!' },
          jmeterJdkLaunchFilm,
          jmeterJavaHomeStep,
          jmeterJavaHomePractice,
          jmeterInstallOrder,
          {
            type: 'quiz',
            question: 'JMeter\'ın installer\'sız bir zip indirme olmasına rağmen kurulumdan önce Java (JDK 8+) kurulması neden zorunludur?',
            options: [
              { id: 'a', text: 'JMeter sadece Java test kodu üretir' },
              { id: 'b', text: 'JMeter\'ın kendisi tamamen Java ile yazılmıştır ve JVM üzerinde çalışır — ayrı bir native binary yoktur' },
              { id: 'c', text: 'Java sadece GUI için gerekir, test çalıştırmak için değil' },
              { id: 'd', text: 'Gerçekte zorunlu değil, sadece tavsiye edilir' },
            ],
            correct: 'b',
            explanation: 'JMeter, zip olarak dağıtılan bir Java uygulamasıdır — ayrı bir native çalıştırılabilir dosya yoktur. Zip\'i açıp jmeter.bat/jmeter.sh çalıştırmak, tıpkı başka bir Java programını çalıştırmak gibi literal olarak bir JVM süreci başlatır. JDK/JRE yoksa, JVM\'in JMeter\'ı başlatacak hiçbir şeyi yoktur.',
            retryQuestion: {
              question: 'Bir CI runner\'da JMeter kurulu ama `jmeter -n -t plan.jmx` Java ile ilgili bir hatayla başarısız oluyor. Önce kontrol edilmesi gereken şey nedir?',
              options: [
                { id: 'a', text: '.jmx dosya uzantısının doğru olup olmadığı' },
                { id: 'b', text: 'O runner\'da uyumlu bir JDK/JRE\'nin gerçekten kurulu ve PATH\'te olup olmadığı' },
                { id: 'c', text: 'Test planında çok fazla thread olup olmadığı' },
                { id: 'd', text: 'JMeter\'ın internet erişimi olup olmadığı' },
              ],
              correct: 'b',
              explanation: 'JMeter temelde bir Java uygulaması olduğu için, Java ile ilgili herhangi bir başlatma hatası neredeyse her zaman o makinedeki eksik, yanlış sürüm veya yanlış yapılandırılmış bir JDK/JRE\'ye kadar geri gider — test planının kendisine değil. Runner\'da `java -version` kontrol etmek, JMeter\'a özgü konfigürasyona bakmadan önceki standart ilk teşhis adımıdır.',
            },
          },
        ],
      },
      {
        title: '📚 Temel Kavramlar ve İlk Testini Oluşturma',
        blocks: [
          { type: 'simple-box', emoji: '📚', content: "Bir JMeter test planını katı bir üç-rol hiyerarşisine sahip tiyatro yapımı gibi düşün. Thread Group, cast direktörüdür — sahneye kaç aktörün (sanal kullanıcı) çıkacağını ve ne hızla yürüyerek gireceğini (ramp-up) tam olarak o belirler. Her Sampler, aktörlerin izlediği senaryo satırıdır: /api/login'e bir HTTP isteği, /api/checkout'a bir POST, her çağrıda tek bir belirli eylem. Listener ise arkadaki kamera ekibidir; performansın kendisini hiç bozmadan her yanıt süresini, her durum kodunu ve her aktarılan byte'ı yakalar. Ama şu daha derin soruyu düşün: Thread Group 500 kullanıcı içeriyorsa ve Sampler tek bir endpoint'e gidiyorsa, bileşenlerin ağaçtaki sırası neden gerçekten önemlidir? Çünkü JMeter ağacı yukarıdan aşağıya katı bir ebeveyn-çocuk ilişkisiyle değerlendirir — Thread Group'un içine yerleştirilen bir Config Element yalnızca o grubun Sampler'larına uygulanırken, aynı eleman Test Plan kökünde küresel olarak geçerlidir. Java'daki değişken kapsam kurallarıyla birebir aynıdır: bir method bloğu içinde tanımlanan alan ile sınıf düzeyinde tanımlanan alan. Bu durumun yarattığı QA riski şudur: bir geliştirici CSV Data Set Config'i yanlış ağaç düzeyine ekler, her sanal kullanıcı farklı satır yerine aynı kimlik bilgileri satırını okur ve 500 kullanıcılık testin aslında tek bir paylaşımlı oturumla sunucuya çarpmaya devam eder — production'da patlayacak olan satır kilitleme ve oturum yarışması hatalarını tamamen gizler." },
          { type: 'text', content: 'JMeter testleri bir hiyerarşide düzenlenir. Bu hiyerarşiyi anlamak her şeyin temelidir.' },
          { type: 'heading', text: 'Test Planı Hiyerarşisi' },
          {
            type: 'code', code: `Test Planı
└── Thread Group              ← sanal kullanıcıları simüle eder
    ├── HTTP Request Sampler  ← neyi test edeceğiz
    ├── HTTP Header Manager   ← başlıkları ayarla (örn. auth)
    ├── CSV Data Set Config   ← dosyadan test verisi yükle
    ├── Regular Expr. Extractor ← dinamik değerleri çıkart
    ├── Response Assertion    ← yanıtları doğrula
    └── Listener\'lar          ← sonuçları topla ve göster
        ├── View Results Tree
        └── Aggregate Report`
          },
          jmeterTestPlanHierarchyStep,
          { type: 'heading', text: '1. Thread Group — Sanal Kullanıcılar' },
          {
            type: 'list', icon: '🔸',
            title: 'Thread Group parametreleri:',
            items: [
              { label: 'Number of Threads (Kullanıcı Sayısı)', desc: 'Toplam sanal kullanıcı. Test oluştururken 10-50 ile başla.' },
              { label: 'Ramp-Up Period (sn)', desc: 'Tüm kullanıcıları başlatmak için kaç saniye. 10 kullanıcı, 10 sn ramp-up = saniyede 1 kullanıcı.' },
              { label: 'Loop Count', desc: 'Her kullanıcının isteği kaç kez tekrarlayacağı. Sonsuz için -1 (Duration ile birlikte kullan).' },
              { label: 'Duration (sn)', desc: 'Toplam test süresi. Sürdürülebilir testler için Loop Count\'tan daha iyidir.' },
            ]
          },
          { type: 'heading', text: '2. HTTP Request Sampler' },
          {
            type: 'code', code: `# Örnek: REST API POST isteği test etme
# HTTP Request Sampler\'da:
#   Metot: POST
#   Yol:   /api/v1/login
#   Body Data (JSON):

{
  "username": "testkullanici",
  "password": "Sifre123"
}

# HTTP Header Manager\'a şunları ekle:
#   Content-Type: application/json
#   Accept: application/json`
          },
          jmeterHttpRequestSamplerStep,
          { type: 'heading', text: '3. CSV Data Set Config — Parameterizasyon' },
          {
            type: 'code', code: `# 1. Dosya oluştur: testdata/kullanicilar.csv
kullanici_adi,sifre
ali,sifre1
veli,sifre2
ayse,sifre3

# 2. CSV Data Set Config ekle
#    Dosya Adı: testdata/kullanicilar.csv
#    Değişken İsimleri: kullanici_adi,sifre

# 3. HTTP Request Body\'de değişkenleri kullan:
{
  "username": "\${kullanici_adi}",
  "password": "\${sifre}"
}`
          },
          jmeterCsvDataSetStep,
          jmeterRegexExtractorStep,
          { type: 'heading', text: '4. Response Assertion — Yanıt Doğrulama' },
          {
            type: 'code', code: `# Response Assertion (en yaygın):
#   Test edilecek alan: Response Code
#   Şablon:            200
#   → Durum kodu 200 değilse başarısız sayar

#   Test edilecek alan: Response Body
#   İçerir:            "success":true
#   → Body bu metni içermiyorsa başarısız sayar

# Duration Assertion:
#   Süre (ms): 2000
#   → Yanıt 2 saniyeden uzun sürerse başarısız sayar`
          },
          { type: 'heading', text: 'İlk Testini Çalıştır — Adım Adım' },
          {
            type: 'steps',
            items: [
              'Yeni Test Planı oluştur: Dosya → Yeni',
              'Thread Group ekle: Test Planı\'na sağ tıkla → Ekle → Threads → Thread Group. 10 kullanıcı, 10 sn ramp-up, 1 döngü ayarla',
              'HTTP Request ekle: Thread Group\'a sağ tıkla → Ekle → Sampler → HTTP Request. GET https://jsonplaceholder.typicode.com/posts yaz',
              'Response Assertion ekle: HTTP Request\'e sağ tıkla → Ekle → Assertions → Response Assertion. Durum Kodu = 200 ayarla',
              'View Results Tree ekle: Thread Group\'a sağ tıkla → Ekle → Listener → View Results Tree',
              'Kaydet: Ctrl+S (.jmx dosyası olarak kaydeder)',
              'Çalıştır: Ctrl+R veya yeşil ▶ düğmesi',
              'Sonuçları View Results Tree\'de kontrol et (yeşil = başarılı, kırmızı = başarısız)',
            ]
          },
          {
            type: 'visual', variant: 'boxes',
            title: 'JMeter Test Planı Anatomisi — Bileşen Hattı',
            items: [
              { icon: '📋', label: 'Test Planı', desc: 'kök kapsayıcı' },
              { arrow: true },
              { icon: '👥', label: 'Thread Group', desc: 'sanal kullanıcılar' },
              { arrow: true },
              { icon: '🌐', label: 'HTTP Sampler', desc: 'istek gönderir' },
              { arrow: true },
              { icon: '✅', label: 'Assertion', desc: 'yanıtı doğrular' },
              { arrow: true },
              { icon: '📊', label: 'Listener', desc: 'sonuçları toplar' },
            ],
            note: 'Thread Group = kaç kullanıcı ve ne kadar hızlı. HTTP Sampler = ne talep edileceği. Assertion = neyin başarı/başarısız sayılacağı. Listener = sonuçların nasıl görüntüleneceği.',
          },
          {
            type: 'comparison',
            left: {
              label: '🔍 Debug Listener\'lar (kurulum aşamasında kullan)',
              code: `// View Results Tree
// - Her istek ve yanıtı gör
// - Yeşil = başarılı, Kırmızı = başarısız
// - Başlıklar, body, zamanlama gösterir
// - ❌ Yük testinde devre dışı bırak
//   (çok fazla bellek tüketir!)

// Simple Data Writer
// - Sonuçları dosyaya yazar
// - Hafif alternatif`,
              note: 'Gerçek yük testleri çalıştırmadan önce debug listener\'ları mutlaka devre dışı bırakın.',
            },
            right: {
              label: '📊 Rapor Listener\'lar (yük testinde kullan)',
              code: `// Aggregate Report
// - Ort, Min, Maks, 90./95./99. yüzdelik
// - Endpoint başına Hata %
// - Throughput (istek/sn)

// Summary Report
// - Aggregate\'den daha hafif
// - 1000+ kullanıcı için uygun

// HTML Dashboard (--reportonly)
// - En iyisi: test sonrası üret`,
              note: 'CLI modunda -e -o rapor/ parametresiyle HTML dashboard üretin.',
            },
          },
          {
            type: 'visual', variant: 'flow',
            title: 'Thread Group: Ramp-Up Zaman Çizelgesi',
            note: 'Ramp-up, kullanıcı başlangıçlarını zamana yayar — ani bir kullanıcı dalgasının gerçek performans davranışını gizlemesini önler.',
            steps: [
              { num: 'T=0sn', label: 'Thread Group başlar', desc: 'Kullanıcı Sayısı=100, Ramp-Up=60sn, Süre=300sn', highlight: true },
              { num: 'T=0–60sn', label: 'Ramp-up aşaması', desc: 'Her saniye ~1.67 yeni kullanıcı istek göndermeye başlar' },
              { num: 'T=60sn', label: 'Tam yüke ulaşıldı', desc: '100 sanal kullanıcının tamamı eşzamanlı çalışıyor' },
              { num: 'T=60–300sn', label: 'Sürdürülen yük', desc: 'Sabit durum: throughput, gecikme, hata oranı ölçülür', highlight: true },
              { num: 'T=300sn', label: 'Test sona erer', desc: 'Thread\'ler mevcut isteği tamamlayıp durur' },
            ],
          },
          {
            type: 'visual', variant: 'boxes',
            title: 'Thread Group Parametreleri — Her Biri Neyi Kontrol Eder',
            items: [
              { icon: '👥', label: 'Number of Threads', desc: 'toplam sanal kullanıcı (10–50 ile başla)' },
              { arrow: true },
              { icon: '⏱️', label: 'Ramp-Up (sn)', desc: 'tüm thread\'leri başlatmak için saniye (kademeli artış)' },
              { arrow: true },
              { icon: '🔁', label: 'Loop Count / ∞', desc: 'kullanıcı başına tekrar (-1 = sonsuz, Duration ile kullan)' },
              { arrow: true },
              { icon: '⏰', label: 'Duration (sn)', desc: 'toplam test süresi — Loop Count yerine tercih edilir' },
            ],
            note: 'Altın kural: Ramp-Up ≥ Sürenin %10\'u olmalı. Çok kısa ramp-up yapay bir ani yük oluşturur — gerçekçi bir yük modeli değildir.',
          },
          jmeterCsvScopeFilm,
          jmeterRampUpCalcStep,
          jmeterRampUpPractice,
          jmeterTestPlanBuildOrder,
          {
            type: 'quiz',
            question: 'Bir Thread Group\'ta Number of Threads=10 ve Ramp-Up Period=10 saniye ayarlandığında test başladığında gerçekte ne olur?',
            options: [
              { id: 'a', text: '10 thread\'in hepsi aynı anda başlar' },
              { id: 'b', text: 'Thread\'ler kademeli olarak başlar, yaklaşık saniyede 1 yeni thread, ta ki 10\'u da çalışana kadar' },
              { id: 'c', text: 'Sadece 1 thread 10 saniye çalışır, sonra diğerleri başlar' },
              { id: 'd', text: 'JMeter herhangi bir thread başlatmadan önce 10 saniye bekler' },
            ],
            correct: 'b',
            explanation: 'Ramp-Up Period, thread başlatmayı verilen süreye eşit olarak yayar: 10 thread, 10 saniyede demek her saniye yaklaşık 1 yeni sanal kullanıcı devreye girer demektir. Bu, sunucuya tüm kullanıcıları bir anda fırlatmak yerine gerçekçi bir trafik artışını simüle eder — sıfıra yakın bir ramp-up, gerçekçi bir yük modeli değil, yapay bir ani sıçrama oluşturur.',
            retryQuestion: {
              question: 'Bir test planında Number of Threads=100 ve Ramp-Up Period=1 saniye ayarlanmış. Bu gerçekte ne tür bir yük modeli oluşturur?',
              options: [
                { id: 'a', text: '100 saniye boyunca yumuşak, kademeli bir trafik artışı' },
                { id: 'b', text: 'Neredeyse anlık bir sıçrama — 100 kullanıcının hepsi yaklaşık 1 saniye içinde sunucuya çarpar' },
                { id: 'c', text: 'JMeter bu konfigürasyonu geçersiz sayıp reddeder' },
                { id: 'd', text: 'Her 100 saniyede tam olarak 1 kullanıcı başlar' },
              ],
              correct: 'b',
              explanation: '100 thread\'i 1 saniyelik bir ramp-up\'a sıkıştırmak, neredeyse hepsinin aynı anda başlaması demektir — bu kasıtlı olarak bir ani sıçrama testi oluşturur (bir sistemin ani bir yük patlamasına nasıl tepki verdiğini test etmek için faydalı), kademeli bir artış yerine. "Ramp-Up ≥ Sürenin %10\'u" altın kuralı, kademeli bir artış istenirken yanlışlıkla bu tür gerçekçi olmayan ani-sıçrama modelini oluşturmayı önlemek için vardır.',
            },
          },
        ],
      },
      {
        title: '🚀 İleri Seviye JMeter',
        blocks: [
          { type: 'simple-box', emoji: '🚀', content: "JMeter'ın GUI'sinde yük testi çalıştırmak, aynı anda VisualVM ekleyerek, heap dump kaydederek ve 30 tarayıcı sekmesini açık tutarak bir JVM üzerinde performans kıyaslaması yapmak gibidir — ölçüm aracının kendisi en büyük gürültü kaynağına dönüşür. Non-GUI modu, tüm Swing render katmanını soyar ve mevcut tüm thread'leri ile belleği yük üretmeye adar; işte bu yüzden production kalitesindeki testler her zaman komut satırından headless çalışmalıdır. Peki neden birden fazla makineye dağıtılmış test yapıya daha da ileriye gidilir? Çünkü tek bir JMeter controller node, 4 çekirdekli bir makinede yaklaşık 300–500 aktif thread'e kadar güvenilir biçimde hizmet verebilir — bunun ötesinde kendi scheduler'ı zamanlama tutarsızlıkları yaratmaya başlar. Hedef 5.000 eş zamanlı kullanıcıysa, her biri toplam yükün bir bölümünü üreten ve tek bir controller tarafından koordine edilen birden fazla agent makinesine ihtiyaç vardır. Java concurrency terimleriyle düşününce: tek bir ThreadPoolExecutor'ı, worker'ların farklı fiziksel sunucularda yaşadığı bir fork/join havuzuyla değiştirmek gibidir. Junior ve senior mühendisleri birbirinden ayıran ileri seviye QA becerisi ise şudur: Regular Expression Extractor veya JSON Extractor ile dinamik veri çıkarma — bu araçlar CSRF token, session ID, OAuth kodu gibi değerleri bir yanıttan yakalayıp bir sonraki isteğe otomatik olarak enjekte eder. Bu olmadan 500 kullanıcıyı doğrulayan bir test, her sonraki çağrı eski veya boş bir auth token taşıdığı için ilk istekten sonra sessizce başarısız olur." },
          { type: 'heading', text: 'Non-GUI Modu (CLI) — Gerçek Testler İçin' },
          { type: 'text', content: 'Yük testlerini asla JMeter GUI\'sinde çalıştırma. GUI ekstra CPU ve bellek tüketir, bu da test sonuçlarını etkiler. Gerçek performans testleri için komut satırını (Non-GUI modu) kullan.' },
          {
            type: 'code', code: `# Temel non-GUI çalıştırma:
jmeter -n -t test.jmx -l sonuclar.jtl

# HTML raporu ile tam komut:
jmeter -n -t test.jmx -l sonuclar.jtl -e -o ./rapor

# Parametreler:
#  -n           Non-GUI modu
#  -t           Test planı yolu (.jmx dosyası)
#  -l           Sonuç dosyası yolu (.jtl veya .csv)
#  -e           Testten sonra HTML raporu oluştur
#  -o           HTML raporu için çıktı klasörü (boş olmalı!)

# Komut satırından özellikleri geçersiz kıl:
jmeter -n -t test.jmx -l sonuc.jtl -Jkullanici=500 -Jsure=300`
          },
          jmeterNonGuiCliStep,
          jmeterUserDefinedVarsStep,
          { type: 'heading', text: 'JSR223 Sampler — Groovy Scripting' },
          {
            type: 'code', code: `// Dinamik veri üretme örneği
import java.util.UUID

def uuid = UUID.randomUUID().toString()
def zaman = System.currentTimeMillis()
def rastgeleId = (int)(Math.random() * 1000) + 1

// JMeter değişkeni olarak kaydet
vars.put("istekId", uuid)
vars.put("zaman", String.valueOf(zaman))
vars.put("rastgeleKullaniciId", String.valueOf(rastgeleId))

log.info("Oluşturulan istekId: " + uuid)`
          },
          jmeterJsr223GroovyStep,
          jmeterBuiltinFunctionsStep,
          jmeterDistributedTestingStep,
          { type: 'heading', text: 'CI/CD Entegrasyonu — GitHub Actions' },
          {
            type: 'code', code: `# .github/workflows/performans-testi.yml
name: Performans Testi

on:
  push:
    branches: [main]

jobs:
  jmeter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-java@v3
        with:
          java-version: '17'
          distribution: 'temurin'
      - name: JMeter İndir
        run: |
          wget https://downloads.apache.org/jmeter/binaries/apache-jmeter-5.6.3.tgz
          tar -xzf apache-jmeter-5.6.3.tgz
      - name: Performans Testini Çalıştır
        run: |
          apache-jmeter-5.6.3/bin/jmeter \\
            -n -t tests/load_test.jmx \\
            -l sonuclar/results.jtl \\
            -e -o sonuclar/html-rapor \\
            -JBASE_URL=\${{ secrets.STAGING_URL }}
      - name: Raporu Yükle
        uses: actions/upload-artifact@v3
        with:
          name: jmeter-raporu
          path: sonuclar/html-rapor/`
          },
          jmeterCicdGithubActionsStep,
          jmeterGithubActionsOrder,
          { type: 'heading', text: 'HTML Rapor Metrikleri' },
          {
            type: 'table',
            headers: ['Metrik', 'İyi Değer', 'Anlamı'],
            rows: [
              ['Ortalama Yanıt Süresi', '< 2000ms', 'Tüm isteklerde ortalama süre'],
              ['90. Persentil (P90)', '< 3000ms', 'İsteklerin %90\'ı bu sürenin altında'],
              ['99. Persentil (P99)', '< 5000ms', 'Çoğu kullanıcı için en kötü durum'],
              ['Hata Oranı', '< %1', 'Başarısız isteklerin yüzdesi'],
              ['Throughput', 'Hedefe göre', 'Sistemin saniyede işlediği istek sayısı'],
              ['Apdex Skoru', '> 0.7 (iyi)', '0-1 ölçeği: yanıt sürelerine göre kullanıcı memnuniyeti'],
            ]
          },
          {
            type: 'visual', variant: 'flow',
            title: 'Non-GUI CLI Komut Pipeline\'ı',
            note: 'Gerçek yük testleri için her zaman Non-GUI modu kullanın. GUI overhead\'i büyük thread sayılarında sonuçları %20-30 çarpıtabilir.',
            steps: [
              { num: '1', label: 'test.jmx yaz', desc: 'GUI\'de oluştur' },
              { num: '2', label: 'jmeter -n -t test.jmx', desc: 'Non-GUI modu', highlight: true },
              { num: '3', label: '-l sonuclar.jtl', desc: 'Ham sonuç dosyası' },
              { num: '4', label: '-e -o ./rapor', desc: 'HTML dashboard', highlight: true },
              { num: '5', label: 'rapor/index.html aç', desc: 'Metrikleri görüntüle' },
            ],
          },
          {
            type: 'comparison',
            left: {
              label: '❌ Debug Listener\'lar (Sadece Geliştirme)',
              code: `View Results Tree
  → Her istek/yanıtı gösterir
  → Tam istek gövdesi görünür
  → Tam yanıt gövdesi görünür

⚠ Gerçek yük testlerinde ASLA kullanma:
  • Tüm veriyi RAM\'de saklar
  • JMeter\'ı yavaşlatır
  • Test sonuçlarını çarpıtır
  • 500+ kullanıcıda OOM çökmesine yol açar`,
              note: 'View Results Tree sadece script hata ayıklama içindir — gerçek testleri çalıştırmadan önce devre dışı bırakın',
            },
            right: {
              label: '✅ Rapor Listener\'lar (Üretim)',
              code: `Aggregate Report
  → Ortalama, Min, Max, P90, P99
  → Hata oranı, Throughput
  → Yalnızca bellek açısından verimli sayaçlar

Summary Report
  → Hafif çalışan toplamlar

HTML Dashboard (-e -o)
  → Tam etkileşimli rapor
  → Test çalışmasından sonra oluşturulur
  → Çalışma zamanı overhead yok`,
              note: 'Aggregate Report + HTML Dashboard, CI/CD pipeline\'ları için standart kombinasyondur',
            },
          },
          jmeterTokenExtractionFilm,
          jmeterGroovyExtractStep,
          jmeterGroovyExtractPractice,
          {
            type: 'quiz',
            question: 'Gerçek yük testleri CI/CD pipeline\'larında neden test planını oluşturmak için kullanılan GUI modu yerine JMeter\'ın Non-GUI (CLI) modunda çalıştırılır?',
            options: [
              { id: 'a', text: 'Non-GUI mod daha fazla protokol destekler' },
              { id: 'b', text: 'GUI modu arayüzü render etmek için önemli kaynak harcar, sonuçları çarpıtır ve gerçek yük üretimi için resmi olarak tavsiye edilmez' },
              { id: 'c', text: 'GUI modu .jmx dosyalarını kaydedemez' },
              { id: 'd', text: 'CI runner\'ları JMeter kurulumunu hiç desteklemez' },
            ],
            correct: 'b',
            explanation: 'JMeter GUI\'sinin kendisi grafikleri, ağaçları ve listener\'ları gerçek zamanlı render etmek için CPU ve bellek harcar — bu kaynaklar yük üretmeye gitmesi gereken kaynaklardır. JMeter\'ın kendi dokümantasyonu, GUI\'nin sadece test planı oluşturmak/debug etmek için kullanılması, gerçek yük üretiminin her zaman `jmeter -n -t plan.jmx` (Non-GUI mod) ile çalıştırılması gerektiğini açıkça belirtir — bu aynı zamanda JMeter\'ı bir CI/CD pipeline adımı içinde script\'lenebilir kılan şeydir.',
            retryQuestion: {
              question: 'Bir QA mühendisi 500 kullanıcılık bir yük testini doğrudan JMeter\'ın GUI modunda çalıştırıyor ve response time\'lar şüpheli derecede yüksek görünüyor. En olası açıklama nedir?',
              options: [
                { id: 'a', text: 'Hedef sunucu kesinlikle bozuk' },
                { id: 'b', text: 'GUI\'nin kendisi yük üretimiyle CPU/bellek için yarışıyor, ölçülen response time\'ları çarpıtıyor' },
                { id: 'c', text: 'GUI modu 10\'dan fazla kullanıcı üretemez' },
                { id: 'd', text: 'JMeter GUI modunda her zaman gerçek response time\'ın iki katını raporlar' },
              ],
              correct: 'b',
              explanation: 'GUI modunda gerçek bir yük testi çalıştırmak, JVM\'in kaynakları gerçekten yük üretmek İLE sürekli canlı grafik/ağaç/listener render etmek arasında bölüştürmesi demektir — bu overhead, hedef sunucunun gerçek performansıyla hiç ilgisi olmayan bir şekilde ölçülen response time\'ları şişirebilir. Non-GUI moda geçmek (`jmeter -n -t plan.jmx`) bu karıştırıcı etkeni ortadan kaldırır ve güvenilir sayılar verir.',
            },
          },
        ],
      },
      // ── 4. GERÇEK HAYAT ───────────────────────────────────────────────────
      {
        title: '🛠️ Gerçek Hayat Kullanımı',
        blocks: [
          { type: 'simple-box', emoji: '🛠️', content: "Bir Formula 1 takımının yarış günü öncesinde arabayı nasıl doğruladığını düşün: 100.000 kişinin önünde start grid'inde ilk kez tam gaz sürmüyorlar — özel bir pistte kontrollü bir stres protokolünden geçiriyorlar, her sensörü ölçümlüyorlar ve yük altında aşınan veya arıza veren parçaları orada düzeltiyorlar. Satış öncesi bir JMeter yük testi, senin backend'in için işte o özel pist seansıdır. Bir kampanya veya lansman öncesinde kendin sorman gereken kritik soru şudur: Selenium testleri zaten yeşilse ve unit testler geçiyorsa, sistem doğrulanmış değil mi? Hayır — çünkü fonksiyonel testler (Selenium, pytest, JUnit) tam olarak bir sanal kullanıcıyla çalışır; yani tek bir istek için 200ms yanıt veren bir Spring Boot uygulaması, database connection pool tükenmesi, eş zamanlılık altında katmerlenen N+1 sorguları veya yanlış yapılandırılmış @Async executor'da thread starvation nedeniyle 500 eş zamanlı kullanıcı için 8 saniyelik timeout sergileyebilir. HikariCP havuz boyutlandırmasına ve Spring'in varsayılan thread modeline aşina Java geliştiricileri burada doğrudan bir avantaja sahiptir: JMeter'ın Aggregate Report'u darboğazın havuz sınırında mı, sorgunun kendisinde mi, yoksa uygulama katmanında mı olduğunu direkt ortaya koyar. QA'nın iş gerçeği: staging yük testinde bir checkout darboğazını keşfetmenin maliyeti sıfır kesinti ve bir konfigürasyon değişikliğidir; bunu Black Friday flash sale sırasında keşfetmenin maliyeti ise dakika başına binlerle ölçülen gelir kaybı, kamuoyuna açık bir incident raporu ve geri dönülmesi zor marka hasarıdır." },
          { type: 'heading', text: 'Hangi İhtiyaca Cevap Verir? Yük Testi Olmadan Hayat' },
          { type: 'text', content: "Yük testi olmadan, sisteminizin gerçek eş zamanlı trafikle ilk karşılaşması production'da olur — genellikle en kötü zamanda (Kara Cuma, viral bir paylaşım, pazarlama e-postası). 1 kullanıcı için 200ms'de yanıt veren checkout, 500 eş zamanlı kullanıcıda 8 saniyelik timeout'a dönüşebilir — veritabanı connection pool tükenmesi, thread starvation veya yalnızca yük altında ortaya çıkan bir N+1 sorgu yüzünden. Fonksiyonel testler (Selenium, pytest) bunu asla yakalamaz — her zaman 1 kullanıcıyla çalışırlar." },
          { type: 'heading', text: 'Gerçek Dünya Senaryosu: E-ticaret Flaş İndirimi' },
          { type: 'text', content: "Orta ölçekli bir e-ticaret şirketi (Spring Boot backend + React frontend — tanıdık geldi mi?) 200.000 aboneye flaş indirim e-postası gönderiyor. Pazarlama ekibi ilk 10 dakikada 2.000 kişinin tıklayacağını öngörüyor. QA ekibine soruluyor: 'Checkout buna dayanır mı?'" },
          {
            type: 'steps',
            items: [
              'Kritik kullanıcı yolculuğunu kaydet: giriş → ürüne bak → sepete ekle → ödeme (HTTP(S) Test Script Recorder ile veya elle HTTP Request sampler ekleyerek)',
              'Thread Group oluştur: 500 kullanıcı, 60sn ramp-up — beklenen 10 dakikalık ani trafiği test için sıkıştırarak temsil eder',
              '500 benzersiz test hesabıyla CSV Data Set Config ekle, böylece her sanal kullanıcının kendi oturumu olur — 1 paylaşılan hesapla test etmek satır kilitleme (row-locking) hatalarını gizler',
              'Production büyüklüğündeki bir staging ortamına karşı Non-GUI modda çalıştır: jmeter -n -t flashsale.jmx -l results.jtl -e -o report/',
              'İlk çalıştırma: Aggregate Report, /api/checkout için P99 = 14.000ms ve %12 hata gösteriyor — veritabanı connection pool (varsayılan boyut 10) tükenmiş',
              'Düzeltme: HikariCP pool boyutunu 50\'ye çıkar, her istekte veritabanına giden ürün fiyat sorgusunun önüne bir Redis cache ekle',
              'Aynı test planını tekrar çalıştır — P99, 1.800ms\'e düşer, hatalar %0.2\'ye iner — artık kampanyayı göndermek güvenli',
            ]
          },
          { type: 'heading', text: 'JMeter\'ı Alternatiflerle Karşılaştırma — Gerçek Dünya Trade-off\'ları' },
          {
            type: 'table',
            headers: ['Araç', 'Avantajlar ✅', 'Dezavantajlar ❌', 'Ne zaman tercih et...'],
            rows: [
              ['JMeter', 'Test oluşturmak için kod yazmadan GUI, 600+ protokol, büyük topluluk, ücretsiz', 'Daha ağır kaynak kullanımı, XML tabanlı .jmx dosyaları kod incelemesi/diff için pek uygun değil', 'Ekibinizde güçlü kodlama becerisi olmayan QA mühendisleri var, veya HTTP olmayan protokollere (JDBC, JMS, FTP) ihtiyacınız var'],
              ['k6', 'Test-as-code (JavaScript), hafif, mükemmel CI/CD çıktısı, geliştiriciler için tasarlanmış', 'Test oluşturmak için yerleşik GUI yok, daha küçük protokol desteği', 'Ekibiniz ağırlıklı geliştiricilerden oluşuyor ve yük testlerinin uygulamayla aynı repoda, diğer kod gibi incelenmesini istiyorsunuz'],
              ['Locust', 'Python tabanlı, karmaşık kullanıcı davranış mantığını yazmak çok kolay, varsayılan olarak dağıtık', 'JMeter\'a göre daha küçük eklenti/listener ekosistemi', 'Ekibiniz zaten Python (pytest) yazıyor ve performans testlerini aynı dilde istiyor'],
            ]
          },
          { type: 'heading', text: 'Gerçek Dünya Entegrasyon Akışı' },
          {
            type: 'visual', variant: 'flow',
            title: 'Bir Yük Testi Gerçekte Production Kararlarına Nasıl Ulaşır?',
            steps: [
              { num: '1', label: '.jmx yaz', desc: 'QA, GUI\'de test planı oluşturur' },
              { num: '2', label: 'Repo\'ya commit et', desc: 'tests/performance/flashsale.jmx' },
              { num: '3', label: 'CI gece tetikler', desc: 'GitHub Actions / Jenkins cron', highlight: true },
              { num: '4', label: 'Non-GUI çalıştır', desc: 'jmeter -n -t ... -l results.jtl' },
              { num: '5', label: 'Baseline ile karşılaştır', desc: 'P99 geçen haftadan kötü mü?' },
              { num: '6', label: 'Uyar ya da geç', desc: 'Regresyon bulunursa Slack mesajı', highlight: true },
            ],
            note: 'Bu, fonksiyonel CI ile tamamen aynı pipeline şeklidir — yalnızca assertion "çalıştı mı"dan "yeterince hızlı mıydı"ya değişti.',
          },
          {
            type: 'simulation',
            scenario: 'jmeter-load-test',
            icon: '⚡',
            color: '#f5a623',
            title: { en: 'Running the Flash-Sale Load Test', tr: 'Flaş İndirim Yük Testini Çalıştırma' },
            description: { en: 'Click ▶ to run the checkout load test in Non-GUI mode and watch the Aggregate Report build live, just like a CI pipeline would.', tr: '▶ butonuna tıklayarak checkout yük testini Non-GUI modda çalıştır ve bir CI pipeline\'ında olduğu gibi Aggregate Report\'un canlı oluşmasını izle.' },
            code: `# CI/CD'ye hazır tam non-GUI yük testi çalıştırması
jmeter -n -t flashsale.jmx \\
       -l results.jtl \\
       -e -o report/ \\
       -Jusers=500 \\
       -Jrampup=60 \\
       -Jduration=300

# Exit code 0 yalnızca "test planı çalıştı" demektir — "geçti" değil!
# Gerçek başarı/başarısızlık results.jtl veya HTML rapordan çıkarılır:
ERROR_RATE=$(grep -c ',false,' results.jtl || true)
if [ "$ERROR_RATE" -gt 0 ]; then
  echo "Yük testi hata buldu — kampanya gönderimi engelleniyor"
  exit 1
fi`,
            language: 'bash',
          },
          { type: 'heading', text: 'Uygulamalı Mini Proje — Kendin Dene' },
          { type: 'text', content: 'Bunu yeni bir JMeter Test Planına kopyala, ücretsiz bir public API\'yi yük testine tabi tut ve 5 dakikadan kısa sürede gerçek persentil verisini gör.' },
          {
            type: 'code', code: `# 1. Thread Group: 20 thread, 10sn ramp-up, 1 döngü
# 2. HTTP Request Sampler:
#    Metot: GET
#    Sunucu: jsonplaceholder.typicode.com
#    Yol:    /posts

# 3. Response Assertion: Response Code = 200

# 4. CLI'dan çalıştır:
jmeter -n -t public_api_test.jmx -l results.jtl -e -o report/

# 5. report/index.html'i aç — "APDEX" ve "Response Times Over
#    Time" grafiklerine bak. Ücretsiz bir public API'ye karşı
#    yalnızca 20 kullanıcıyla neredeyse sıfır hata ve ortalamaya
#    yakın bir P99 görmelisin — SAĞLIKLI bir sistem makul yük
#    altında böyle görünür.`
          },
          jmeterMiniProjectStep,
          jmeterConnectionPoolFilm,
          jmeterCsvConfigPractice,
          jmeterP99FixOrder,
          {
            type: 'quiz',
            question: 'Ekibinizde kodlama becerisi sınırlı QA mühendisleri varsa ve HTTP olmayan protokollere (JDBC, JMS) ihtiyacınız varsa, k6 gibi kod-öncelikli bir araç yerine neden JMeter tercih edilir?',
            options: [
              { id: 'a', text: 'JMeter her zaman daha hızlı test çalıştırır' },
              { id: 'b', text: 'JMeter kod yazmadan test oluşturmaya izin veren bir GUI sunar, ayrıca k6\'nın iyi kapsamadığı non-HTTP protokoller dahil 600+ protokol desteği vardır' },
              { id: 'c', text: 'k6 HTML rapor üretemez' },
              { id: 'd', text: 'JMeter tek ücretsiz seçenektir' },
            ],
            correct: 'b',
            explanation: 'JMeter\'ın GUI\'si, sampler ve listener\'ları yapılandırarak, hiç script yazmadan tam bir test planı oluşturmaya izin verir, ve geniş bir protokol yelpazesi (HTTP, JDBC, JMS, FTP ve daha fazlası) için yerleşik desteği vardır. k6 ise test-as-code (JavaScript) yaklaşımıyla geliştirici-ağırlıklı ekiplerde hafif, CI-uyumlu testler için üstündür ama daha dar bir protokol yüzeyine ve test oluşturmak için yerleşik bir GUI\'ye sahip değildir. Doğru araç ham hıza değil, takım yetkinliğine ve protokol ihtiyacına bağlıdır.',
            retryQuestion: {
              question: 'Bir ekip tamamen geliştirici ağırlıklı, JavaScript yazmaya rahat ve sadece HTTP REST API\'lerini hafif, CI-uyumlu testlerle yük testi yapmaya ihtiyaç duyuyor. Burada hangi araç daha uygundur?',
              options: [
                { id: 'a', text: 'JMeter, çünkü her zaman daha fazla özelliği vardır' },
                { id: 'b', text: 'k6, çünkü JavaScript ile test-as-code geliştirici ağırlıklı bir ekibe uyar ve hafif CI pipeline\'ına doğal olarak entegre olur' },
                { id: 'c', text: 'Hiçbiri HTTP API\'lerini test edemez' },
                { id: 'd', text: 'JMeter, çünkü k6 test yazmak için GUI gerektirir' },
              ],
              correct: 'b',
              explanation: 'k6\'nın test-as-code yaklaşımı (JavaScript ile test yazma), geliştirici ağırlıklı bir ekibin güçlü yanlarına hitap eder ve hafif, versiyon kontrollü CI adımları olarak doğal şekilde entegre olur — öğrenilecek bir GUI yoktur, HTTP/WebSocket dışında protokole de gerek yoktur. JMeter\'ın GUI\'si ve 600+ protokol desteği kod yazmayan QA ekipleri veya non-HTTP protokoller için bir güçtür, ama bu özel ekip ve kullanım durumu için daha uygun seçim değildir.',
            },
          },
        ],
      },

      // ── 5. EKOSİSTEM ──────────────────────────────────────────────────────
      {
        title: '🔗 Ekosistem',
        blocks: [
          { type: 'simple-box', emoji: '🔗', content: "JMeter'ı bir bilimsel ölçüm sistemindeki sensör modülü gibi düşün — tek bir şeyde son derece iyidir: yük üretmek ve ham yanıt verisi kaydetmek. Ama tezgahın üzerinde tek başına oturan bir sensör, onu belirli bir zaman çizelgesinde tetikleyen, okumalarını bir zaman serisi veri tabanında depolayan ve üzerinde harekete geçilebilecek trend çizgileri görüntüleyen bir sisteme bağlanmadıkça sana hiçbir işe yarayan bilgi vermez. İşte bu çevreleyen sistemi tam olarak Jenkins, Docker, InfluxDB ve Grafana sağlar. QA mühendislerinin düşüncesindeki yaygın bir boşluğu ortaya çıkaran soru şudur: JMeter zaten her çalıştırmanın ardından HTML raporu üretiyorsa, neden üstüne bir de InfluxDB ve Grafana'ya ihtiyaç var? Çünkü tek bir çalıştırmanın HTML raporu bir fotoğraftır — sistemin bugün nasıl performans gösterdiğini söyler. InfluxDB + Grafana ise bir video verir — P99 latency'nin son 30 deployment boyunca sessizce bozulup bozulmadığını, kullanıcıların fark edeceği veya herhangi bir raporun işaretleyeceği eşiği çok önce geçip geçmediğini gösterir. Java ekosistemi terimleriyle bu durum, bir System.out.println(result) debug ifadesi ile doğru yapılandırılmış bir Micrometer + Prometheus + Grafana gözlemlenebilirlik yığını arasındaki farkı yansıtır — biri tek bir soruyu bir kez yanıtlar, diğeri soru sorulması gerekmeden önce uyarır. QA operasyon sonucu: JMeter'ı yalnızca büyük sürümler öncesinde manuel olarak çalıştıran bir ekip, büyük sürümün planlanmadığı yılın 51 haftasında kör uçar; sessizce birikim yapan performans regresyonları yalnızca son teslim tarihi öncesinde düzeltmek için çok geç olduğunda yüzeye çıkar." },
          { type: 'heading', text: 'JMeter Büyük Resme Nasıl Oturur?' },
          { type: 'text', content: 'Tek başına JMeter, bir kez çalışıp bir sonuç dosyası üreten bir araçtır. QA pipeline\'ındaki gerçek değeri, üç başka sisteme bağlanmasından gelir: onu otomatik ve belirli bir programda çalıştıran bir CI/CD aracı, onu taşınabilir ve dağıtılabilir yapan bir konteyner çalışma zamanı, ve tek seferlik sonuçları uyarı verebileceğiniz trend çizgilerine dönüştüren bir zaman serisi dashboard\'u.' },
          {
            type: 'visual', variant: 'boxes',
            title: 'JMeter Ekosistemi — Kim Kiminle Konuşur',
            items: [
              { icon: '🔧', label: 'Jenkins / GitHub Actions', desc: 'JMeter\'ı programlı veya PR\'da tetikler' },
              { arrow: true },
              { icon: '🐳', label: 'JMeter (Docker içinde)', desc: '.jmx test planını Non-GUI çalıştırır' },
              { arrow: true },
              { icon: '📄', label: 'results.jtl', desc: 'ham sonuç dosyası' },
              { arrow: true },
              { icon: '📈', label: 'InfluxDB + Grafana', desc: 'trendleri zaman içinde saklar ve görselleştirir', highlight: true },
            ],
            note: 'Her araç bir işi iyi yapar — JMeter yük üretir, Jenkins programlar, Docker taşınabilir kılar, Grafana trendi gösterir.',
          },
          { type: 'heading', text: 'Üç Temel İlişki' },
          {
            type: 'table',
            headers: ['Teknoloji', 'JMeter ile İlişkisi', 'Birlikte Çözülen Sorun'],
            rows: [
              ['Jenkins / GitHub Actions', 'CI aracı, bir cron programında veya merge öncesi `jmeter -n -t ...`\'ı bir build adımı olarak çağırır', 'Birinin manuel yük testi çalıştırmayı hatırlamasına güvenmek yerine performans regresyonları otomatik yakalanır'],
              ['Docker', 'JMeter bir konteyner imajı olarak gönderilir (örn. `justb4/jmeter`), böylece her CI runner aynı JMeter sürümünü ve eklentilerini kullanır', 'Artık "bende çalışıyor" yok — yük üreticinin kendisi de test ettiği uygulama gibi tekrarlanabilir hale gelir'],
              ['Grafana + InfluxDB', 'Bir JMeter Backend Listener canlı metrikleri InfluxDB\'ye akıtır; Grafana, gerçek zamanlı dashboard\'lar oluşturmak için InfluxDB\'yi sorgular', 'Tek bir çalıştırmadan gelen tek bir .jtl dosyasını tarihsel bir trend çizgisine dönüştürür — "P99, sürümden sürüme kötüleşiyor mu?"'],
              ['Kubernetes', 'JMeter worker pod\'ları, dağıtık test için bir Kubernetes Job/Deployment olarak yatay ölçeklenebilir', 'Tek bir makine çok büyük testler için (5.000+ kullanıcı) yeterli yük üretemez; k8s, düzinelerce injector başlatmayı kolaylaştırır'],
            ]
          },
          { type: 'heading', text: 'JMeter + Grafana Gerçek Zamanlı Dashboard (Backend Listener)' },
          { type: 'text', content: 'Sonuçları görmek için testin bitmesini beklemek yerine, bir Backend Listener her örneği test çalışırken InfluxDB\'ye akıtır, böylece Grafana canlı throughput ve yanıt sürelerini gösterir.' },
          {
            type: 'code', code: `# Thread Group'una bir Backend Listener ekle:
#   Backend Listener implementation: InfluxdbBackendListenerClient
#   influxdbUrl: http://localhost:8086/write?db=jmeter
#   application: checkout-loadtest
#   measurement: jmeter

# Sonra Grafana'da, aynı veritabanını gösteren bir InfluxDB
# data source ekle ve grafana.com/dashboards'tan JMeter
# dashboard ID 5496'yı içe aktar — test hâlâ çalışırken
# canlı RPS, hata oranı ve yanıt süresi persentil grafikleri
# elde edersin.`
          },
          jmeterBackendListenerStep,
          { type: 'heading', text: 'Docker İçinde JMeter' },
          {
            type: 'code', code: `# Yerelde JMeter kurmadan yük testi çalıştır:
docker run --rm -v $(pwd):/tests justb4/jmeter \\
  -n -t /tests/flashsale.jmx \\
  -l /tests/results.jtl \\
  -e -o /tests/report

# Her CI runner'da, her geliştirici makinesinde aynı komut —
# "sende hangi JMeter sürümü var?" hata ayıklaması sıfır.`
          },
          { type: 'tip', content: 'Gerçek bir pipeline\'da bu dört parça birleşir: GitHub Actions, belirli bir programda JMeter çalıştıran bir Docker konteynerini tetikler, sonuçlar bir Backend Listener ile InfluxDB\'ye akar ve P99 bir eşiği aşarsa Grafana ekibi Slack\'te uyarır — tamamen otomatik performans regresyon tespiti.' },
          jmeterEcosystemChainFilm,
          jmeterDockerCiStep,
          jmeterDockerCiPractice,
          jmeterDockerGrafanaOrder,
          {
            type: 'quiz',
            question: 'JMeter\'ı her CI runner\'a doğrudan kurmak yerine bir Docker image\'ı (örn. justb4/jmeter) olarak çalıştırmanın temel avantajı nedir?',
            options: [
              { id: 'a', text: 'Docker, JMeter\'ı daha hızlı çalıştırır' },
              { id: 'b', text: 'Her CI runner ve geliştirici makinesi tam olarak aynı JMeter sürümünü ve eklentilerini garanti eder — "bende çalışıyor" sapması olmaz' },
              { id: 'c', text: 'Backend Listener kullanmak için Docker gereklidir' },
              { id: 'd', text: '.jmx test planı ihtiyacını ortadan kaldırır' },
            ],
            correct: 'b',
            explanation: 'Bir Docker image, tam JMeter sürümünü ve kurulu eklentileri tek, tekrarlanabilir bir artifact\'a sabitler. Bu olmadan bir CI runner\'da JMeter 5.4, başka birinde 5.6 olabilir veya eklenti sürümleri farklı olabilir — bu da hafif farklı sonuçlara veya "bende çalışıyor" hata ayıklamasına yol açar. `docker run justb4/jmeter ...` çalıştırmak, yük üreticinin kendisinin de test edilen uygulama kadar tekrarlanabilir olmasını garanti eder.',
            retryQuestion: {
              question: 'İki CI runner, hedef sunucu ve ağ koşulları aynı olsa bile, AYNI .jmx test planı için hafif farklı yük testi sonuçları üretiyor. Olası bir neden nedir?',
              options: [
                { id: 'a', text: 'Yük testi sonuçları her zaman rastgele ve anlamsızdır' },
                { id: 'b', text: 'İki runner\'da yerel olarak farklı JMeter sürümleri veya eklenti sürümleri kurulu olabilir, hafif farklı davranışlar üretebilir' },
                { id: 'c', text: '.jmx dosya formatı çalıştırmalar arasında rastgele değişir' },
                { id: 'd', text: 'JMeter sonuçları makineler arasında asla karşılaştırılamaz' },
              ],
              correct: 'b',
              explanation: 'JMeter sabitlenmiş bir Docker image\'ından çalıştırılmak yerine her runner\'a doğrudan kurulduysa, runner\'lar arasındaki sürüm kayması (5.4 vs 5.6 veya farklı eklenti sürümleri) hafif farklı sonuçların gerçek ve yaygın bir nedenidir — tam olarak "bende çalışıyor" sınıfı bir sorun. Her runner\'da aynı Docker image tag\'inden JMeter çalıştırmak bu değişkeni tamamen ortadan kaldırır.',
            },
          },
        ],
      },

      // ── 6. INTERVIEW Q&A ─────────────────────────────────────────────────
      {
        title: '💼 JMeter Mülakat Soruları ve Cevapları',
        blocks: [
          { type: 'simple-box', emoji: '💼', content: "Bir JMeter mülakatı, kelime bilgisi sınavı değil — teşhis simülasyonudur. Mülakat yapan kişi, gerçek bir yük testinden gelen sayılara bakıp sistemin içinde ne olduğu hakkında akıl yürütüp yürütemediğini anlamaya çalışıyor. Kan tahlili okuyan bir doktoru düşün: yalnızca 'bu değer yüksek' diyebilen doktor, 'bu P99 değeri, o hata oranı paterniyle birleşince bir kaynak tükenme olayına işaret ediyor, yavaş bir algoritmaya değil — işte nasıl doğrularım ve düzeltirim' diyebilen doktordan daha az işe yarar. Adayların çoğunu şaşırtan soru şudur: Aggregate Report ortalama yanıt süresi 300ms, ama P99 12.000ms gösteriyorsa, sistem iyi performans mı gösteriyor, kötü mü? Tanımları ezberleyen adaylar 'ortalama iyi' der. Kıdemli mühendisler şunu söyler: '12 saniyelik P99, 100 istekten birinin takıldığı anlamına geliyor — bu, ortalamanın tamamen maskelediği bir connection pool timeout'u, GC pause'u ya da lock contention paternidir; ve 1.000 kullanıcılı bir sistemde bu, saniyede 10 kişinin 12 saniyelik donma yaşaması demektir.' Java terimleriyle bu, HashMap.get()'in amortize O(1) olduğunu bilmek ile hash çarpışma fırtınaları altında O(n)'e bozunduğunu bilmek arasındaki farka eşdeğerdir — ortalama durum istatistiği patolojik durumu tamamen gizler. QA kariyer gerçeği: JMeter metriklerini mimari kök nedenlere çevirebilen ve somut düzeltmeler önerebilen mühendisler (HikariCP havuz boyutu, GC ayarı, indeks optimizasyonu, circuit breaker eşikleri), QA otomasyon mühendisliğinden performans mühendisliği liderliğine yükselen mühendislerdir." },
          { type: 'text', content: 'En sık sorulan JMeter mülakat soruları. Her soruya tıklayarak detaylı cevabı görebilirsiniz.' },
          {
            type: 'quiz',
            question: "JMeter'da JSON yanıtından token çıkarmak için hangi bileşen kullanılır?",
            options: [
              'Response Assertion — yanıt içeriğini doğrular',
              'JSON Extractor — JSONPath ile JSON yanıtlarından değer çıkarır',
              'HTTP Cookie Manager — çerezleri otomatik yönetir',
              'CSV Data Set Config — CSV dosyasından veri okur',
            ],
            correct: 1,
            explanation: "JSON Extractor, sunucu yanıtını okuyarak JSONPath ifadeleriyle değer çıkaran bir Post-Processor'dır. Referans Adı (örn. authToken) ve JSON Path (örn. $.data.token) ayarlanır. Ardından ${authToken} sonraki istek başlıklarında kullanılır.",
          
        retryQuestion: {
      "question": "JMeter testinde, bir sonraki HTTP isteğinde kullanılmak üzere HTTP yanıtından dinamik bir 'sessionId' değerini yakalamak için en uygun bileşen hangisidir?",
      "options": [
            {
                  "id": "a",
                  "text": "Regex Extractor — metin bazlı desen eşleştirme yapar"
            },
            {
                  "id": "b",
                  "text": "JSON Extractor — JSONPath kullanarak yanıt içinden veri çeker"
            },
            {
                  "id": "c",
                  "text": "BeanShell PreProcessor — istek öncesi hesaplama yapar"
            },
            {
                  "id": "d",
                  "text": "User Defined Variables — statik değişkenleri tanımlar"
            }
      ],
      "correct": "b",
      "explanation": "Modern API'lerde yanıtlar genellikle JSON formatındadır. JSON Extractor, 'JSON Path expression' (örn: $.sessionId) kullanarak yanıt gövdesindeki değeri yakalar ve bunu bir değişkene atayarak sonraki isteklerde kullanılabilir hale getirir."
}
},
          {
            type: 'quiz',
            question: "JMeter testinde: ortalama yanıt süresi 800ms, ancak P99 12.000ms. Bu ne anlama gelir?",
            options: [
              'Test planı yanlış yapılandırılmış',
              'Sunucu performansı tutarlı biçimde iyidir',
              'Kullanıcıların çoğu iyi deneyim yaşıyor ama %1\'lik kesim çok yavaş yanıt alıyor — kuyruk gecikmesi sorunu',
              'Ramp-Up süresi çok kısa',
            ],
            correct: 2,
            explanation: "Ortalama, uç değerleri gizler. P99 = 12sn, kullanıcıların %1'inin 12 saniye beklediği anlamına gelir — çoğu uygulama için kabul edilemez. Bu kuyruk gecikmesidir; genellikle GC durakları, veritabanı sorgu değişkenliği veya thread havuzu tükenmesinden kaynaklanır. Ortalamanın yanı sıra her zaman P90 ve P99'a bakın.",
          
        retryQuestion: {
      "question": "Bir performans testinde ortalama yanıt süresini 200ms olarak görüyorsunuz, fakat P95 değeri 5000ms. Bu veriler bize ne anlatıyor?",
      "options": [
            {
                  "id": "a",
                  "text": "Sistem performansı tüm kullanıcılar için son derece hızlıdır"
            },
            {
                  "id": "b",
                  "text": "P95 metriği testin başarısız olduğunu kanıtlamaz"
            },
            {
                  "id": "c",
                  "text": "Çoğu kullanıcı iyi bir deneyim yaşasa da, kullanıcıların %5'i ciddi yavaşlık yaşamaktadır; bu bir darboğaz işaretidir"
            },
            {
                  "id": "d",
                  "text": "Ramp-up süresinin çok uzun olduğunu gösterir"
            }
      ],
      "correct": "c",
      "explanation": "Ortalama değer (mean), sistemin genel durumu hakkında yanıltıcı olabilir. P95'in ortalamadan çok daha yüksek çıkması, nadir görülen ancak ciddi olan performans sorunlarını veya kuyruk birikimlerini işaret eder ve mutlaka analiz edilmelidir."
}
},
          // JMeter interview-questions blokları
          {
            type: 'interview-questions',
              relatedTopicId: 'jmeter-interview-tr',
            topic: 'JMeter',
            questions: [
              // ── TEMEL ──────────────────────────────────────────
              { level: 'basic', q: { tr: 'JMeter nedir? Ne için kullanılır? Hangi protokolleri destekler?' }, a: { tr: 'Apache JMeter, açık kaynaklı Java tabanlı bir performans test aracıdır. Web uygulamalarının, API\'lerin ve servislerin yük altındaki performansını ölçmek için kullanılır. Temel kullanım alanları: yük testi (eş zamanlı kullanıcı simülasyonu), performans testi (yanıt süresi/throughput ölçümü), stres testi (kırılma noktasını bulma), API testi (REST/SOAP). Desteklenen protokoller: HTTP/HTTPS, FTP, JDBC, LDAP, SMTP, TCP, JMS, WebSocket (eklenti ile). Java analojisi: thread pool ve HTTP client\'ları elle yazmak yerine, JMeter bu altyapıyı raporlamayla birlikte hazır verir.' } },
              { level: 'basic', q: { tr: 'Yük Testi, Stres Testi ve Spike Testi arasındaki fark nedir?' }, a: { tr: 'Yük Testi, sistemi beklenen (normal ve yoğun) yük koşulları altında test eder, SLA\'ların karşılandığını doğrular (örn. 1000 kullanıcı için yanıt süresi < 2sn). Stres Testi, sistemi kapasitesinin ötesine kasıtlı olarak iter, kırılma noktasını ve arıza davranışını bulur. Spike Testi, kısa süreliğine çok büyük bir yük uygular sonra kaldırır, ani trafik artışlarına dayanıp dayanamadığını doğrular (haber viral oldu, flaş indirim başladı). Her biri farklı bir production sorusuna cevap verir, bu yüzden hangisini çalıştırdığını belirtmeden "performans testi yaptım" demek mülakatta eksik bir cevaptır.' } },
              { level: 'basic', q: { tr: 'Thread Group parametrelerini açıklayın: Kullanıcı Sayısı, Ramp-Up, Loop Count.' }, a: { tr: 'Kullanıcı Sayısı (Number of Threads), JMeter\'ın simüle edeceği toplam sanal kullanıcı sayısıdır — her thread bağımsız çalışır, gerçek bir kullanıcıyı temsil eder. Ramp-Up Period, JMeter\'ın tüm thread\'leri başlatması için geçen süredir (saniye) — 100 thread, 50 saniyelik ramp-up = saniyede ~2 kullanıcı başlatılır, sunucuyu anında bunaltacak bir "thundering herd"i önler. Loop Count, her thread\'in senaryoyu kaç kez tekrarlayacağıdır; Duration ayarıyla kullanmak için -1 (sonsuz) yapılır. Ramp-up\'ı yanlış ayarlamak, bir yük testi sonucunun gerçek trafik desenleriyle uyuşmamasının en yaygın sebeplerindendir.' } },
              { level: 'basic', q: { tr: 'Neden Non-GUI modu kullanmalısın? Nasıl çalıştırılır?' }, a: { tr: 'GUI önemli miktarda CPU ve bellek tüketir, bu da JMeter\'ın üretebileceği yükü azaltır, performans metriklerini bozar (JMeter makinesi darboğaz haline gelir) ve sonuçları güvenilmez kılar. 50\'den fazla kullanıcı içeren herhangi bir test için her zaman Non-GUI (CLI) modu kullan: jmeter -n -t test.jmx -l results.jtl, HTML raporu için -e -o ./html-report, ve -Jusers=500 -Jduration=300 ile komut satırından property override. GUI sadece test planını kurmak ve birkaç thread\'le debug etmek içindir — asla gerçek yük üretmek için değil.' } },
              { level: 'basic', q: { tr: 'JMeter\'da Sampler nedir? En az 5 türünü sayıp açıklayın.' }, a: { tr: 'Sampler, isteği gerçekten gönderen ve yanıtı toplayan bileşendir — bir test planının ana "işçisidir". Türler: HTTP Request (en yaygın, HTTP/HTTPS), JDBC Request (veritabanına SQL sorguları), FTP Request (dosya yükleme/indirme), SMTP Sampler (e-posta/mail sunucu testi), TCP Sampler (ham TCP soket iletişimi), JSR223 Sampler (özel Groovy/Python/JS kodu çalıştır), Debug Sampler (debug için JMeter değişkenlerini sonuçlarda göster). Bir test planındaki her diğer şey (Timer\'lar, Controller\'lar, Listener\'lar) Sampler\'ların ne yaptığını yapılandırmak, kontrol etmek veya gözlemlemek için vardır — sadece Sampler\'lar ölçülebilir yük üretir.' } },
              { level: 'basic', q: { tr: 'Assertion nedir? Neden kullanılır?' }, a: { tr: 'Assertion, sunucu yanıtının doğru olduğunu doğrulayan bileşendir. Assertion olmadan JMeter bir hata sayfası dönse bile bunu başarı sayar. Türler: Response Code Assertion (200 bekleniyorsa 500 gelirse başarısız), Duration Assertion (2000ms\'den uzunsa başarısız), Response Body Assertion (belirli bir string içerikte beklenmiyorsa başarısız). Assertion eklemeyi unutmak, bir test planının gerçekte başarısız olan istekleri "başarılı" olarak raporlamasının en yaygın sebebidir — HTTP 200 dönmesi içeriğin doğru olduğu anlamına gelmez.' } },
              { level: 'basic', q: { tr: 'JMeter\'da Listener ne işe yarar? En çok kullanılan hangisidir?' }, a: { tr: 'Listener, test sonuçlarını toplar ve görüntüler. Debug amaçlı: View Results Tree (her istek/yanıtı gösterir — büyük testlerde devre dışı bırakılmalı). Yük testleri için: Aggregate Report (Avg, Min, Max, P90, P99, Error%, Throughput). HTML Dashboard (CLI\'da -e -o flag\'iyle) en kapsamlı raporu üretir. Yaygın bir hata, View Results Tree\'yi büyük ölçekli bir testte açık unutmaktır — bu, her yanıtı RAM\'de saklayarak OutOfMemoryError\'a yol açabilir.' } },
              { level: 'basic', q: { tr: 'Test planın, requests/second\'ı hassas şekilde kontrol etmek için Throughput Shaping Timer\'a ihtiyaç duyuyor, ama bu JMeter\'ın varsayılan Add menüsünde hiçbir yerde görünmüyor. Neden, ve nasıl edinirsin?' }, a: { tr: 'JMeter görece küçük bir yerleşik bileşen seti ile gelir — çoğu ileri özellik (Throughput Shaping Timer, Custom Thread Group\'lar, ek grafikler) JMeter Plugins Manager üzerinden dağıtılan ayrı eklentilerde yaşar, bir kez kurduğun ve sonra JMeter UI\'ı içinden eklenti gözatıp kurmanı sağlayan ayrı bir .jar (Options → Plugins Manager). Neredeyse her ciddi yük testi en az bir eklentiye ihtiyaç duyar — hassas RPS kontrolü için Throughput Shaping Timer, veya sunucu-tarafı kaynak izleme için PerfMon en yaygın ikisidir. Eklenti kurmak makine başına tek seferlik bir kurulum adımıdır (veya CI için bir Docker image\'ına gömülür), test planı başına tekrarlanacak bir şey değildir.' } },
              { level: 'basic', q: { tr: 'JMeter\'ın kayıt proxy\'sini kullanarak bir HTTPS sitesine karşı kayıt yapmaya çalışıyorsun, ve tarayıcı bir sertifika uyarısı gösteriyor veya kayıt hiç trafik yakalamıyor. Kurulumdan eksik olan ne?' }, a: { tr: 'JMeter\'ın HTTP(S) Test Script Recorder\'ı bir man-in-the-middle proxy gibi davranır, bu da tarayıcına gerçek sitenin sertifikası yerine KENDİ SSL sertifikasını sunması gerektiği anlamına gelir — JMeter\'ın root CA sertifikasını (<jmeter>/bin/ca.crt\'de üretilir) tarayıcının güvenilir sertifika deposuna kurmadan, tarayıcı bağlantıyı doğru şekilde güvenilmeyen olarak reddeder. CA sertifikası güvenilir hale getirildikten sonra (makine başına tek seferlik kurulum), recorder kayıt için HTTPS trafiğini şeffaf şekilde araya girip şifresini çözebilir. Bu, kurumsal proxy\'lerin HTTPS trafiğini incelemek için kullandığı aynı güven mekanizmasıdır, sadece lokal olarak kayıt amaçlı çalışır.' } },
              { level: 'basic', q: { tr: 'Bir QA mühendisi, takımının günlük manuel API testi için neden Postman, aynı API\'nin yük testi için neden JMeter kullandığını soruyor, ikisi için de tek bir araç seçmek yerine. Gerçek iş bölümü nedir?' }, a: { tr: 'Postman, bireysel yanıtları incelemek ve hızlı manuel keşif için harika bir UI\'a sahip, fonksiyonel, tek-seferde-bir-istek API testi için optimize edilmiştir — Runner\'ı aracılığıyla birçok istek gönderebilir, ama binlerce eş zamanlı sanal kullanıcı simüle etmek veya percentile-bazlı performans metrikleri raporlamak için inşa edilmemiştir. JMeter, yük üretimi ve performans raporlaması için amaca özel inşa edilmiştir (Thread Group\'lar, ramp-up, P90/P99, throughput) ama hızlı keşifsel test için daha hantal bir UI\'a sahiptir. Takımlar tipik olarak fonksiyonel doğrulama sırasında Postman, doğruluk kanıtlandıktan ve yük altında performans ölçülmesi gerektiğinde JMeter kullanır — her iş için doğru araç, ikisini de yapmaya zorlanan tek bir araç değil.' } },
              { level: 'basic', q: { tr: 'Takımın, uygulama kodunu review ettiğin gibi bir pull request\'te JMeter test planı değişikliklerini review etmek istiyor, ama bir takım arkadaşı ".jmx dosyaları binary, gerçekten review edemezsin" diyor. Bu doğru mu?' }, a: { tr: '.jmx dosyaları gerçekte düz XML metindir, binary değildir — diff\'lenebilir ve bir pull request\'te review edilebilirler, git diff tam olarak hangi elementlerin değiştiğini, herhangi bir metin-tabanlı config dosyası gibi gösterir. Pratik zorluk format değil, okunabilirliktir: JMeter\'ın GUI\'si, elle yazılmış YAML\'dan görsel olarak taramayı daha zor kılan ayrıntılı, derin iç içe geçmiş XML üretir, bu yüzden reviewer\'lar genellikle bir değişikliğin gerçekte ne yaptığını anlamak için dosyayı ham diff\'in yanında JMeter\'ın GUI\'sinde de açar. .jmx dosyalarını versiyon-kontrollü, review edilen artifact\'ler olarak ele almak tam doğru içgüdüdür — format bunu destekler, tooling deneyimi sadece uygulama kodu review etmek kadar akıcı değildir.' } },
              { level: 'basic', q: { tr: 'Bir Logic Controller (Loop Controller gibi) ile bir Sampler arasındaki kavramsal fark nedir, ve amaçlarını karıştırmak neden kafa karıştırıcı test planlarına yol açar?' }, a: { tr: 'Bir Sampler gerçekten BİR ŞEY YAPAR — gerçek bir istek gönderir ve raporlarda görünen bir sonuç üretir. Bir Logic Controller, çocuklarının NASIL çalışacağını kontrol eder — bir Loop Controller çocuklarını N kez tekrarlar, bir If Controller onları koşullu çalıştırır — ama hiçbiri kendisi bir istek üretmez veya sonuçlarda bir satır olarak görünmez. Yaygın bir başlangıç seviyesi kafa karışıklığı, bir Logic Controller\'ın kendi başına ölçülebilir bir şey "yapmasını" beklemektir — bu, ölçülebilir yük üreten Sampler\'ların etrafında salt organizasyonel/akış-kontrol sarmalayıcısıdır, bir Java for-loop\'unun kendisinin hiçbir çıktı üretmemesine, sadece içindeki ifadelerin üretmesine benzer.' } },
              { level: 'basic', q: { tr: 'Test planından HTTP Cookie Manager\'ı "basitleştirmek için" kaldırıyorsun, ve şimdi login isteğinin kendisi başarılı olsa dahi, girişe bağlı her istek başarısız oluyor. Onu kaldırmak neyi bozdu?' }, a: { tr: 'HTTP Cookie Manager olmadan, JMeter gerçek bir tarayıcının yaptığı gibi session cookie\'lerini otomatik olarak saklamaz ve yeniden göndermez — login başarılı olabilir ve sunucu Set-Cookie ile yanıt verebilir, ama Cookie Manager olmadan JMeter onu basitçe atar ve SONRAKİ isteği hiç session bilgisi olmadan gönderir, sunucunun bunu kimliği doğrulanmamış bir ziyaretçi olarak görmesine yol açar. HTTP Cookie Manager\'ı bir Config Element olarak eklemek (temel kullanım için hiç yapılandırma gerektirmez) bu otomatik tarayıcı-benzeri davranışı geri getirir. Bu, açık token korelasyonundan (JSON Extractor + Authorization header) farklı bir mekanizmadır — cookie-bazlı oturumlar ve token-bazlı auth kendi ayrı işlemlerini gerektirir.' } },
              { level: 'basic', q: { tr: 'Takımın 10.000 kullanıcılı bir yük testi çalıştırıyor ve sonuçtaki .jtl dosyası birkaç gigabayt, sonradan açmak acı verici şekilde yavaş. Hangi yapılandırma kararı buna yol açmış olabilir ve nasıl düzeltirsin?' }, a: { tr: 'Varsayılan .jtl formatı, jmeter.properties veya Listener\'ın "Save As" yapılandırması üzerinden HER örnek için HER alanı (tam yanıt verisi dahil) loglayacak şekilde yapılandırılabilir — 10.000 kullanıcılı, uzun süreli bir test için bu, çoğu hiç incelenmeyen devasa miktarda gereksiz veri üretir. Çözüm: sadece analiz için gereken alanları logla (yanıt süresi, yanıt kodu, başarı/başarısızlık, thread adı, zaman damgası) ve geçen istekler için tam yanıt body\'sini saklamayı kapat, en büyük tek alan tüketicisi. Devasa testler için, sonuçları düz bir dosya yerine direkt bir Backend Listener\'a (InfluxDB) stream etmeyi düşün, büyük-dosya sorununu tamamen önler.' } },
              { level: 'basic', q: { tr: 'Farklı CI ortamları için bir test planının thread sayısını komut satırından override etmen gerekiyor, ve online örneklerde hem -J hem -D flag\'lerinin kullanıldığını görüyorsun. Pratik fark nedir?' }, a: { tr: '-J bir JMeter PROPERTY\'si ayarlar (${__P(propname)} ile erişilir) — bir test planını dışarıdan parametrelendirmenin standart yoludur, örn. -Jusers=500. -D ise bunun yerine bir JVM SYSTEM property\'si ayarlar, JMeter\'ın kendi runtime davranışını (proxy ayarları, Java-seviyesi yapılandırma) yapılandırmak içindir, test planının mantığının tipik olarak okuduğu değerler için değil. CI parametrelendirmesi için (ortam başına kullanıcı sayıları, hedef host\'lar), -J neredeyse her zaman istediğindir; -D, günlük test planı kullanımında çok daha az ortaya çıkan gerçek JVM-seviyesi yapılandırma ihtiyaçları için ayrılmıştır.' } },
              // ── ORTA SEVİYE ──────────────────────────────────────
              { level: 'intermediate', q: { tr: 'JMeter\'da Korelasyon nedir? Nasıl uygulanır?' }, a: { tr: 'Korelasyon, sunucu yanıtlarından dinamik değerlerin (CSRF token, session ID, auth token) çıkarılması ve sonraki isteklerde kullanılmasıdır — bu olmadan, bu değerler oturum başına değiştiğinden testler başarısız olur. Uygulama: değeri içeren yanıta bir JSON Extractor (veya Regular Expression Extractor) ekle, bir Referans Adı (örn. authToken) ve JSON Path ($.token) belirle, sonra sonraki isteklerin başlığında ${authToken} kullan (Authorization: Bearer ${authToken}). Korelasyon, kayıt sırasında mükemmel çalışan bir test planının replay\'de başarısız olmasının en yaygın tek sebebidir.' } },
              { level: 'intermediate', q: { tr: 'Rapordaki en önemli metrikler nelerdir? Tipik olarak hangi değerler kabul edilebilir?' }, a: { tr: 'Ortalama Yanıt Süresi (ortalama, web uygulamaları için genellikle < 2000ms hedef), 90. Persentil/P90 (kullanıcıların %90\'ı bu süreyi veya daha hızlısını alır, < 3000ms hedef), 99. Persentil/P99 (kullanıcıların %99\'u için en kötü durum, < 5000ms hedef), Hata Oranı % (sağlıklı sistemler için < %1 hedef), Throughput (sistemin saniyede işlediği istek sayısı, ne kadar yüksekse o kadar iyi), Apdex Skoru (kullanıcı memnuniyeti 0-1: Memnun > 0.85, Tolere edebilir 0.5-0.85, Memnuniyetsiz < 0.5). Mülakatçılar özellikle Average\'ın iyi görünürken P99\'un kötü olabileceğini anlayıp anlamadığını sorar — gerçek kullanıcıların önemli bir kısmının deneyimlediği şey ortalama değil persentildir.' } },
              { level: 'intermediate', q: { tr: 'Parameterizasyon nedir? Farklı yöntemleri sayın.' }, a: { tr: 'Parameterizasyon, hardcoded değerler yerine test iterasyonları boyunca farklı veri değerleri kullanmaktır, böylece her sanal kullanıcı (veya her iterasyon) uygulamayı her zaman aynı sabit değerle değil, gerçekçi, çeşitli girdilerle test eder. Yöntemler: CSV Data Set Config (büyük datasetler için CSV dosyalarından okur), User Defined Variables (CLI\'dan -J ile override edilebilen test-seviyesi değişkenler), random fonksiyonlar (${__Random(1,1000)}), Counter Config (sıralı ID\'ler için artan sayaç), JSR223/Groovy (daha karmaşık durumlar için programatik veri üretimi). Parametrelendirmeyi atlamak, bir yük testinin kazara gerçek uygulama kapasitesi yerine cache performansını ölçmesinin en yaygın sebeplerindendir.' } },
              { level: 'intermediate', q: { tr: 'Test planının 5 ayrı HTTP sampler\'ı var (login, profil-al, sepet-al, ürün-ekle, checkout) ama raporun tek anlamlı bir "checkout akışı" süresi yerine 5 bağlantısız yanıt süresi gösteriyor. Bunları tek bir mantıksal transaction\'a nasıl gruplarsın?' }, a: { tr: 'İlgili sampler\'ları, birleşik çalışma sürelerini tek bir raporlanan "transaction"a toplayan bir Transaction Controller içine sarmala — rapor, "Generate parent sample" onay kutusuna bağlı olarak bireysel sampler satırlarına ek olarak veya onların yerine, kendi yanıt süresiyle "checkout-flow" için tek bir satır gösterir. Bu, sadece teknik metrikler (bir HTTP çağrısı ne kadar sürdü) değil, iş açısından anlamlı metrikler (TÜM checkout ne kadar sürüyor) raporlamak için gereklidir — paydaşlar genellikle ilkiyle ilgilenir, mühendisler ikisine de ihtiyaç duyar.' } },
              { level: 'intermediate', q: { tr: 'Testin, her kullanıcının tam olarak aynı sabit sırayı izlemesi yerine, sanal kullanıcıların %80\'inin sadece ürünlere göz attığı ve %20\'sinin checkout tamamladığı gerçekçi trafiği simüle etmesi gerekiyor. Bu yüzde-bazlı dallanmaya hangi Logic Controller uyar?' }, a: { tr: 'Bir Throughput Controller ("Percent Executions" modunda), çocuklarını iterasyonlar boyunca sadece yapılandırılmış bir yüzde zamanında çalıştırır — sadece-göz-atma akışını sarmalayan birini %80\'e, checkout\'u sarmalayan ikinciyi %20\'ye ayarla, ve birçok iterasyon boyunca JMeter o trafik dağılımına yaklaşır. Bu, her kullanıcının özdeş takip ettiği sabit bir sıradan daha gerçekçidir, ki bu neredeyse hiçbir zaman gerçek trafiğe uymaz ve production\'ın gerçek karışık kullanımına kıyasla yanıltıcı şekilde tek-biçimli yük testi sonuçları üretebilir.' } },
              { level: 'intermediate', q: { tr: 'Bir "flaş indirim" senaryosu, zamanla kademeli olarak değil, TAM AYNI anda checkout\'a vuran tam olarak 500 kullanıcıyı simüle etmeyi gerektiriyor. Standart bir Thread Group\'ın ramp-up süresi başlangıçları kademelendirir — gerçek eşzamanlı çalışmayı nasıl zorlarsın?' }, a: { tr: 'Bir Synchronizing Timer, test planındaki o noktada her thread\'i, yapılandırılmış sayıda thread AYNI timer\'a TÜMÜ ulaşana kadar bloklar, sonra hepsini eşzamanlı olarak serbest bırakır — bu, Thread Group\'ın ramp-up\'ı ne kadar kademeli olursa olsun gerçek bir "herkes aynı anda ateşliyor" sıçraması oluşturur. "Number of Simultaneous Users to Group by"ı 500\'e ayarlamak, tüm 500 thread\'i o bariyerde hepsi yetişene kadar tutar, sonra birlikte serbest bırakır. Bu özellikle normal bir ramp-up\'ın tasarım olarak asla üretmediği gerçek eşzamanlı-sıçrama senaryolarını (flaş indirimler, bilet satışları) test eder.' } },
              { level: 'intermediate', q: { tr: 'Test planın üç farklı QA mühendisi tarafından sürdürülen 2.000 satırlık XML\'e büyümüş, ve tek .jmx dosyasında merge çakışmaları sürekli hale geliyor. JMeter büyük bir test planını takım genelinde modülerleştirmeyi nasıl destekler?' }, a: { tr: 'Include Controller\'lar, bir test planını ayrı .jmx fragment dosyalarına (login-akışı.jmx, checkout-akışı.jmx, ortak-config.jmx) bölmeni sağlar, ince bir "orkestratör" test planındaki Include Controller referansları aracılığıyla tek bir koşuma birleştirilir — her mühendis kendi fragment\'ını bağımsız olarak sahiplenir ve düzenler, herkesin tek bir devasa paylaşılan dosyayı düzenlemesine kıyasla merge çakışmalarını dramatik şekilde azaltır. Test Fragment\'lar (bağımsız çalıştırılmak yerine include edilmesi amaçlanan içerik için ayrılmış bir element türü) niyeti açık kılar. Bu, monolitik bir kod tabanını takım-sahipli modüllere bölmenin JMeter karşılığıdır.' } },
              { level: 'intermediate', q: { tr: 'Eski bir test planı özel scripting mantığı için BeanShell PreProcessor\'lar kullanıyor, ve bir takım arkadaşı bunun yerine JSR223 ile Groovy\'e geçişi öneriyor. Bu sadece bir stil tercihi mi, yoksa geçmek için gerçek bir sebep mi var?' }, a: { tr: 'JSR223 ile Groovy, aynı mantık için BeanShell\'den ölçülebilir şekilde daha hızlıdır, çünkü JSR223 script\'i derler ve CACHE\'ler ("Cache compiled script" işaretliyken), BeanShell ise her iterasyonda script\'i taze yorumlar — ölçekte, bu derleme overhead\'i farkı, kendisi yük testi sonuçlarını çarpıtabilen gerçek bir performans maliyetine dönüşür. Groovy ayrıca gerçek Java syntax\'ına daha yakındır, Java geçmişi olan bir takım için okumak daha kolaydır. Yeni test planlarına BeanShell ile başlamak için kalan bir sebep yoktur — etkin olarak legacy\'dir, sadece eski test planlarıyla geriye dönük uyumluluk için tutulur.' } },
              { level: 'intermediate', q: { tr: 'Bir sunucu yanıtı aynı regex pattern\'ı için birden fazla eşleşen değer içeriyor (örn. bir arama sonuçları sayfasında 10 ürün ID\'si), ama Regex Extractor\'ın her zaman sadece ilkini yakalıyor. Belirli birini, veya rastgele birini, bunun yerine nasıl çıkarırsın?' }, a: { tr: 'Regex Extractor\'ın "Match No." alanı hangi olayın yakalanacağını kontrol eder: 1 (varsayılan) ilk eşleşmeyi alır, 2 ikinciyi alır, ve böyle gider; Match No.\'yu 0 yapmak TÜM eşleşmeleri indeksli değişkenlere (productId_1, productId_2, ... productId_matchNr) yakalar. Gerçekten RASTGELE bir eşleşme seçmek için, Match No.\'yu -1\'e ayarla, tümünü yakala, sonra rastgele bir indeks seçmek için ${__Random(1,${productId_matchNr})} kullan. Bu desen, her zaman ilkine değil, gerçek bir kullanıcının rastgele bir arama sonucuna tıklamasını simüle eder, tek bir belirli ürüne gerçekçi olmayan şekilde yoğunlaşmış yükü önler.' } },
              { level: 'intermediate', q: { tr: 'Thread Group A\'da bir JSR223 Sampler kullanarak bir değişken set ediyorsun, ama Thread Group B aynı test planı koşumunda çalışsa dahi o değeri hiç göremiyor. Neden, ve bunun yerine ne kullanmalıydın?' }, a: { tr: 'Değişkenler (vars.put(), ${varname} ile erişilir) THREAD-başına kapsamlıdır — Thread Group\'lar arasında, hatta aynı grup içindeki farklı thread\'ler arasında dahi geçmezler, çünkü her thread bağımsız bir kullanıcıyı simüle eden kendi bağımsız değişken alanına sahiptir. Property\'ler (props.put(), ${__P(propname)} ile erişilir) JVM/test-planı seviyesinde kapsamlıdır ve TÜM Thread Group\'lar arasında görünürdür — gerçekten global, paylaşılan değerler için ihtiyacın olan budur. Düzeltme, Thread Group\'lar arasında meşru olarak paylaşılması gereken her şey için props kullanmak, gerçekten kullanıcı-başına bir session token gibi değerler için vars\'ı tutmaktır.' } },
              { level: 'intermediate', q: { tr: 'Performans testin 3 saat çalışıyor, ve test bitene kadar beklemek yerine yanıt sürelerini ve hata oranlarını canlı bir dashboard\'da trend olarak izlemek istiyorsun. Bunu hangi JMeter özelliği sağlar?' }, a: { tr: 'InfluxDB (veya Graphite) implementasyonuyla yapılandırılmış bir Backend Listener, test çalışırken her örnek sonucunu gerçek zamanlı olarak harici bir zaman serisi veritabanına stream eder, tamamlanana kadar anlamlı şekilde inceleyemeyeceğin lokal bir .jtl dosyasına yazmak yerine. Bunu, o InfluxDB instance\'ını sorgulayan bir Grafana dashboard\'uyla eşleştirmek, 3 saatlik test hâlâ çalışırken yanıt sürelerinin, hata oranlarının ve throughput\'un canlı, sürekli güncellenen bir görünümünü verir — bir şeyin açıkça bozuk olduğunu sadece tam 3 saati yaktıktan sonra keşfetmek yerine erken iptal etmeni sağlar.' } },
              { level: 'intermediate', q: { tr: 'Test planında tek tek GUI modunda her isteğe tıkladığında her istek tek tek başarılı oluyor, ama aynı plan Non-GUI modunda 500 eşzamanlı thread\'le çalıştırıldığında kitlesel olarak başarısız oluyor. Bu farkın en olası sebepleri nedir?' }, a: { tr: 'Tek bir istekle çalıştırmak hiçbir zaman concurrency-bağımlı bug\'ları test etmez — paylaşılan/yanlış-kapsamlı değişkenler (bir vars/props hatası nedeniyle bir thread\'in başka birinin token\'ını ezmesi), sunucu-tarafı kaynak tükenmesi (connection pool tükenmesi, DB lock çekişmesi) sadece gerçek eşzamanlı yük altında ortaya çıkar, ve client-tarafı kaynak limitleri (JMeter makinesinin 500 thread\'de dosya handle\'ı veya bellek tükenmesi) hepsi 1-thread test etmede görünmezdir ama ölçekte gerçektir. Bir GUI tek-tıklama testini yeterli doğrulama olarak asla güvenme — concurrency davranışı sadece gerçekçi eşzamanlılıkla gerçekten çalıştırarak doğrulanabilir, ideal olarak önce 500\'e direkt atlamadan ılımlı bir ölçekte.' } },
              { level: 'intermediate', q: { tr: 'Yük testi sonuçların gerçek kullanıcıların deneyimlediğine kıyasla gerçekçi olmayacak kadar hızlı görünüyor, ve JMeter\'ın tarayıcı cache davranışını hiç modellemediğinden şüpheleniyorsun. Eksik olan ne, ve eklemek gerçekte neyi değiştirir?' }, a: { tr: 'Varsayılan olarak, JMeter\'da bir HTTP Cache Manager yoktur, bu da gerçek bir tarayıcının cache\'leyeceği statik varlıklar (CSS, JS, görseller) dahil her isteğin her seferinde sunucudan tamamen yeniden çekildiği anlamına gelir, gerçek trafikten daha fazla sunucu yükü üretir ve gerçek kullanıcı deneyimini temsil etmeyen sonuçlar verir. Bir HTTP Cache Manager eklemek, JMeter\'ın gerçek bir tarayıcının yaptığı gibi cache-control header\'larına uymasını sağlar, daha gerçekçi bir profil verir — ama sadece backend/API testi için bu genellikle önemli değildir, tam sayfa web testi için ise üretilen yükü ve sonuçtaki zamanlamayı dramatik şekilde değiştirebilir.' } },
              { level: 'intermediate', q: { tr: 'Bir CSV Data Set Config\'i "Sharing Mode: All threads" ve 500 benzersiz satırla kurdun, ama koşum sırasında uygulama log\'unda aynı hesabın birden fazla kez login olduğunu görüyorsun. All threads her seferinde farklı bir satır dağıtmalıydı; tekrarlar nereden geliyor ve nasıl düzeltirsin?' }, a: { tr: '"All threads" dosyayı TEK bir ortak, senkronize okuyucudan okur; dosyanın üzerinden tek geçişte iki thread asla aynı satırı almaz, yani sebep kipin kendisi değildir. Olağan sebep aritmetiktir: 500 thread × 10 iterasyon, 500 satıra karşı 5.000 okuma demektir ve "Recycle on EOF: True" iken okuyucu sessizce 1. satıra geri sarar. Ya en az thread × iterasyon kadar satır sağlarsın ya da "Recycle on EOF: False" ile "Stop thread on EOF: True" seçersin; böylece test veriyi yeniden kullanmak yerine durur. İkinci sebep distributed testtir: her remote engine dosyanın KENDİ kopyasını okur, yani üç engine her satırı üç kez gönderir; CSV\'yi engine başına bölmek gerekir. Java karşılığı, `synchronized` bir metodun arkasında paylaşılan tek bir `BufferedReader` nesnesidir: lock iki thread\'in aynı satırı almasını engeller, ama dosya bitince onu baştan açmanı engelleyemez.' } },
              { level: 'intermediate', q: { tr: 'Yük testin 20 dakika sonra yanıt sürelerinin kötü şekilde bozulduğunu gösteriyor, ama uygulama sunucusunun gerçekten zorlanıp zorlanmadığını yoksa JMeter test makinesinin kendisinin darboğaz olup olmadığını söyleyemiyorsun. Tahmin etmeden bunları nasıl ayırt edersin?' }, a: { tr: 'Test edilen uygulamanın host\'una PerfMon eklentisinin server agent\'ını kur ve bir PerfMon Metrics Collector listener ekle — bu, SUNUCU\'nun CPU, bellek, disk I/O ve network kullanımını JMeter\'ın kendi yanıt-süresi grafiğiyle aynı zaman çizelgesinde doğrudan ilişkilendirir, böylece sunucu CPU\'sunun yanıt süreleri bozulduğunda gerçekten sıçrayıp sıçramadığını (gerçek sunucu-tarafı darboğaz) yoksa sadece JMeter makinesinin kendi CPU/belleğinin tırmanırken sabit kalıp kalmadığını (client-tarafı darboğaz) görebilirsin. Bu ilişkilendirme olmadan, "yanıt süreleri kötüleşti" en az iki çok farklı kök sebebi olan, tamamen farklı düzeltmeler gerektiren bir semptomdur.' } },
              { level: 'intermediate', q: { tr: 'Bir takım arkadaşının yük testinde 1.000 sanal kullanıcının hepsi ilk 2 saniyede login oluyor, 10 dakika çalışıyor, sonra hepsi eşzamanlı olarak logout oluyor. Bu neden gerçekçi olmayan bir yük şekli, ve daha gerçekçi bir test nasıl görünmeli?' }, a: { tr: 'Gerçek trafik esasen hiçbir zaman düz bir plato ve anlık bir düşüşü takip eden anlık bir sıçrama olarak gelmez — bu şekil sadece sistemin yapay, hepsi-bir-anda bir login fırtınasına tepkisini test eder, sürdürülen, kademeli olarak değişen gerçek-dünya yükü altındaki davranışını değil. Daha gerçekçi bir yük şekli üç aşamaya sahiptir: kademeli bir ramp-up (organik trafik büyümesini taklit eder), hedef yükte bir steady-state periyodu (sadece bir anlık görüntü değil, kararlı davranışı ve GC duraklamalarını gözlemlemek için yeterince uzun), ve hepsini bir anda öldürmek yerine kademeli bir ramp-down. Ultimate Thread Group eklentisi, çoklu-aşamalı yük şekillerini elle temel Thread Group\'ları zincirlemekten çok daha kolay tanımlamanı sağlar.' } },
              { level: 'intermediate', q: { tr: 'İki mühendis, yavaş bir yük testi sonucunun gerçek bir uygulama sorununu mu yoksa bir JMeter test makinesi kısıtlamasını mı yansıttığı konusunda anlaşamıyor. Bu anlaşmazlığı çözecek spesifik kanıt nedir?' }, a: { tr: 'Test sırasında JMeter\'ın kendi kaynak kullanımını kontrol et (JMeter makinesinin kendisinde PerfMon, OS-seviyesi izleme, veya JMeter\'ın kendi JVM heap kullanımı) — JMeter makinesinin CPU\'su %100\'e tutturulmuşsa veya heap\'i maksimuma yakınsa, uygulama sunucusunun CPU\'su rahatça düşükken, darboğaz YÜK ÜRETİCİSİDİR, test edilen sistem değil. Uygulama sunucusu yanıt süresi bozulmasıyla tam olarak ilişkili yüksek CPU/bellek/connection-pool doygunluğu gösteriyorsa, bu gerçek bir sunucu-tarafı darboğazdır. Sadece kötüleşen bir yanıt-süresi grafiğine asla güvenme — darboğazın nerede yaşadığına karar vermeden önce her zaman HEM client-tarafı HEM sunucu-tarafı kaynak metrikleriyle ilişkilendir.' } },
              { level: 'intermediate', q: { tr: 'Her HTTP sampler\'da aynı server/port/protokolü tekrar tekrar yazmak yerine, bunu test planının tek bir yerinde tanımlamak istiyorsun. Hangi config element bunu çözer?' }, a: { tr: 'HTTP Request Defaults config element, sunucu adı, port, protokol ve hatta path prefix\'i gibi değerleri bir kez tanımlar, ve test planındaki HER HTTP Request sampler bu varsayılanları otomatik olarak miras alır, sadece kendine özgü path veya parametreleri belirtmesi gerekir. QA için bu, ortamlar arası geçişi (dev → staging → prod) tek bir yerde bir değeri değiştirmeye indirir, plandaki düzinelerce sampler\'ı elle güncellemek yerine. Java analojisi: her metoda tekrar tekrar geçirmek yerine bir konfigürasyon nesnesinde temel URL\'i bir kez tanımlamak gibi.' } },
              { level: 'intermediate', q: { tr: 'Built-in Constant Throughput Timer ile plugin-bazlı Throughput Shaping Timer arasındaki fark nedir, ve basit olanın yeterli olduğu durum ile eklentiye ihtiyaç duyduğun durumu nasıl ayırt edersin?' }, a: { tr: 'Constant Throughput Timer (yerleşik), tüm test boyunca SABİT bir hedef requests/dakika oranını yaklaşık olarak korumaya çalışır — basit "sabit bir RPS\'de devam et" senaryoları için yeterlidir. Throughput Shaping Timer (eklenti) ise zaman içinde DEĞIŞEN bir hedef throughput eğrisi tanımlamanı sağlar (örn. 5 dakikada 0\'dan 1000 RPS\'e kademeli artış, sonra 1000\'de sabit kal, sonra kademeli düşüş) — gerçekçi ramp-up/steady-state/ramp-down yük şekilleri için gereklidir. Sabit bir hedef oran yeterliyse built-in timer\'ı kullan; zaman içinde değişen bir profile ihtiyacın varsa eklentiye geç.' } },
              { level: 'intermediate', q: { tr: 'HTTP Cookie Manager\'daki "Clear cookies each iteration" seçeneği ne yapar, ve dönen kullanıcıları (mevcut oturumla) mı yoksa her zaman taze ziyaretçileri mi simüle etmek istediğine göre bunu ne zaman açık/kapalı bırakmalısın?' }, a: { tr: 'Bu seçenek işaretliyken, her loop iterasyonu öncesi tüm cookie\'ler temizlenir, böylece her iterasyon her zaman sıfırdan, taze bir cookie durumuyla başlar — her zaman yeni gelen, hiç ziyaret etmemiş kullanıcıları simüle etmek istediğinde doğrudur (örn. her seferinde yeniden login testi). İşaretli değilken, cookie\'ler iterasyonlar arasında kalıcıdır, mevcut bir oturumla geri dönen bir kullanıcıyı simüle eder (login bir kez olur, sonraki iterasyonlar aynı oturumu kullanır). Yanlış ayar, ya gerçekçi olmayan şekilde her iterasyonda yeniden login yapan ya da gerçekte test etmek istediğin "dönen kullanıcı" senaryosunu hiç yakalamayan bir test üretir.' } },
              // ── İLERİ SEVİYE ─────────────────────────────────────
              { level: 'advanced', q: { tr: 'JMeter\'ı Jenkins/CI CD ile nasıl entegre edersiniz?' }, a: { tr: 'Seçenek 1: Jenkins Performance Plugin — .jtl dosyasına işaret eden bir "Publish Performance Test Result Report" post-build action ekle, hata oranı veya ortalama yanıt süresi belirlenen sınırları aşarsa build\'i başarısız sayan eşikler belirle. Seçenek 2: JMeter CLI\'ı direkt çalıştıran ve exit code\'u kontrol eden bir Shell/Bat build adımı. Seçenek 3: actions/setup-java kullanan, JMeter\'ı indiren, CLI\'ı çalıştıran ve HTML raporunu build artifact olarak yükleyen GitHub Actions. Her durumda Non-GUI modda çalıştır, ve build\'i sadece "JMeter başarıyla çıktı mı" değil anlamlı bir eşikte gate et.' } },
              { level: 'advanced', q: { tr: 'JMeter\'da Dağıtık Test nedir, ve ne zaman ihtiyaç duyulur?' }, a: { tr: 'Dağıtık test, yükü koordineli olarak üretmek için birden fazla makine kullanır — bir Controller makinesi, JMeter\'ın yerleşik RMI-bazlı mekanizması aracılığıyla birden fazla Worker (Injector) makinesini yönetir. Bunu, tek bir makine yeterli yük üretemediğinde (örn. 5000+ kullanıcı gerekiyor), daha gerçekçi coğrafi kullanıcı dağılımına ihtiyaç duyduğunda, veya tek bir makinedeki CPU/network limitleri ulaşılabilir yükü sınırladığında kullan. Kural: iyi bir sunucu tek bir makinede kabaca 300-500 HTTP thread\'i kaldırabilir; daha fazlası için worker ekle. Kurulum: her worker\'da jmeter-server çalıştır, controller\'daki jmeter.properties\'de remote_hosts\'a IP\'lerini ekle, -R flag\'iyle çalıştır.' } },
              { level: 'advanced', q: { tr: '5 worker makinesi arasında dağıtık bir test, worker\'lar arasında imkânsız derecede tutarsız görünen P99 gecikme değerleri gösteriyor — biri P99=200ms raporluyor, diğeri aynı duvar-saati zamanında aynı senaryo için P99=4500ms raporluyor. Uygulamadan şüphelenmeden önce, önce hangi altyapı sorununu elemelisin?' }, a: { tr: 'Worker makineleri arasında clock skew, klasik, genellikle gözden kaçan bir sebeptir: her worker\'ın sistem saati hassas şekilde senkronize değilse (NTP drift, özellikle güvenilir zaman senkronizasyonu olmadan cloud VM\'lerde), her worker\'ın KENDİ ölçümleri içsel olarak tutarlı kalır, ama "şu anda tüm worker\'larda ne oluyordu" ilişkilendirmesi için kullanılan zaman damgaları güvenilmez hale gelir, ve worker\'lar arası tutarlı zamanlamaya bağlı toplu persentil hesaplamaları yanıltıcı olabilir. Cross-worker toplu karşılaştırmalara güvenmeden önce tüm worker\'ların (ve controller\'ın) sıkı senkronizasyonla NTP çalıştırdığından emin ol, ve şüpheye düştüğünde önce her worker\'ın KENDİ lokal sonuç dosyasını izole olarak kontrol ederek doğrula.' } },
              { level: 'advanced', q: { tr: 'Herhangi bir tek makinenin üretebileceğinden çok daha fazla, 50.000 eşzamanlı kullanıcıyı simüle edebilen bir JMeter mimarisi tasarlaman gerekiyor. Bu ölçekte gerçek topoloji ve koordinasyon neye benzer?' }, a: { tr: 'Bir Controller, JMeter\'ın yerleşik RMI-bazlı dağıtık testi aracılığıyla birçok Worker makinesini koordine eder — ama native dağıtık mod, worker sayısı çok büyüdüğünde RMI koordinasyon overhead\'i etrafında pratik ölçeklendirme limitlerine sahiptir, bu yüzden belirli bir ölçeğin ötesinde takımlar 50+ makine arasında RMI bağlantılarını elle yönetmek yerine container-orkestreli yaklaşımlara (worker başına bir Kubernetes Job, veya provisioning, koordinasyon ve aggregation\'ı native olarak yöneten BlazeMeter/Azure Load Testing gibi bir cloud yük-testi servisi) geçer. 50.000 kullanıcıda özellikle, makine-başına thread limitleri (kaynak tükenmesinden önce gerçekçi olarak birkaç yüzden düşük binlere) orkestrasyon yaklaşımından bağımsız olarak en az düzinelerce worker makinesine ihtiyacın olduğu anlamına gelir — matematik worker sayısını belirler, bir tahmin değil.' } },
              { level: 'advanced', q: { tr: '3.000 thread çalıştıran tek bir JMeter makinesi, uygulama sunucusu herhangi bir zorlanma belirtisi göstermeden çok önce OutOfMemoryError ve bozulmuş performansla karşılaşıyor. Tek bir makineden yüksek thread sayıları üretmeyi hangi JVM/HTTP-client-seviyesi ayarlama çözer?' }, a: { tr: 'JMeter\'ın kendi JVM heap\'ini artır (jmeter.bat/sh\'de HEAP=-Xms4g -Xmx8g) çünkü her thread önemsiz olmayan bellek overhead\'i taşır ve 3.000 thread, herhangi bir uygulama darboğazına ulaşılmadan önce varsayılan boyutlu bir heap\'i gerçekten tüketebilir. HTTP Request implementasyonunu HttpClient4\'e geçir (legacy implementasyondan daha bellek-verimli) ve bu ölçekte örnek başına gereksiz sonuç-kaydetme alanlarını (yanıt body\'si, header\'lar) kapat. Tek bir makine gerçekten ayarlamadan sonra dahi gereken thread sayısını sürdüremiyorsa, bu, bir makinenin fiziksel limitleriyle savaşmaya devam etmek yerine dağıtık teste geçme sinyalidir.' } },
              { level: 'advanced', q: { tr: 'Uygulamanın, tipik 30 dakikalık bir yük testi sırasında değil, sadece birçok saat ılımlı yük altında çalıştıktan sonra ortaya çıkan şüpheli bir memory leak\'i var. Bunu yakalamak için bir JMeter soak/endurance testini nasıl tasarlarsın, ve neye bakarsın?' }, a: { tr: 'Bir Thread Group\'u Duration (Loop Count değil) 24+ saate ayarlı, MODERAT, sürdürülen yükte (peak yük değil, çünkü hedef kırılma noktasını bulmak değil yavaş bozulmayı tespit etmektir) yapılandır, tüm süre boyunca yapay peak yük üretmemek için bir Timer ile gerçekçi pacing kullan. Uygulama sunucusunun bellek trendini PerfMon/APM ile tüm süre boyunca izle — gerçek bir leak, GC sonrası asla baseline\'a dönmeyen, yavaşça, kararlı şekilde TIRMANAN bir grafik olarak görünür, normal testere-dişi GC desenlerinden farklıdır. Ayrıca JMeter\'ın kendi yanıt-süresi trendini izle — sabit yükte saatler boyunca kademeli olarak artan süreler, bir sunucu-tarafı leak\'in çökmeden önce performansı bozduğunun klasik dışsal semptomudur.' } },
              { level: 'advanced', q: { tr: 'Bir yük testi, geçen ayın baseline koşumuna kıyasla P99 gecikmesinin iki katına çıktığını gösteriyor, ama aynı JMeter test planını tekrar çalıştırmak sana NEDEN daha yavaş olduğunu söylemiyor. Sadece varlığını yeniden doğrulamak yerine bir performans regresyonunu gerçekte nasıl kök-nedenlendirirsin?' }, a: { tr: 'Bozulmuş JMeter koşumunun tam zaman penceresini, aynı pencereyi kapsayan APM aracı trace\'leriyle (New Relic, Datadog, Dynatrace) ilişkilendir — APM, tek bir yavaş istek içinde zamanın gerçekte nerede harcandığını (belirli bir yavaş SQL sorgusu, bir N+1 deseni, yavaş bir downstream çağrısı) gösteren dağıtık trace\'ler gösterir, ki JMeter bunu göremez çünkü sadece DIŞARIDAN toplam round-trip süresini ölçer, sunucu içinde ne olduğuna sıfır görünürlüğü vardır. Sadece JMeter\'ı yeniden çalıştırmak regresyonun gerçek ve tekrarlanabilir olduğunu doğrular ama fazladan sürenin NEREDE harcandığı hakkında hiçbir bilgi vermez — bu, yük üretimini (JMeter) gözlemlenebilirlikle (APM) birleştirmeyi gerektirir.' } },
              { level: 'advanced', q: { tr: 'Cloud VM\'ler arasındaki dağıtık JMeter kurulumun özel bir ağda çalışıyor, ama bir güvenlik incelemesi, bu makineler sıkı kontrollü bir ağın dışına çıkarsa Controller ve Worker\'lar arasındaki RMI portlarını risk olarak işaretliyor. Bunu nasıl güvenceye alırsın?' }, a: { tr: 'JMeter\'ın dağıtık mod RMI iletişimi varsayılan olarak kimlik doğrulamasız ve şifrelenmemiştir — tamamen özel, kilitli bir ağda sorun değildir, ama herhangi bir worker veya controller\'ın genel IP\'si varsa risklidir, çünkü o RMI portlarına ulaşabilen herkes Controller-Worker iletişimini potansiyel olarak kontrol edebilir. Önlemler: Controller ve Worker\'ları sadece RMI portlarını (1099 ve dinamik olarak ayrılan server portu) sadece gereken belirli IP\'lere kısıtlayan security group\'larla özel bir ağda/VPC\'de tut, bunları asla genel internete açma, ve worker\'lar ağ sınırlarını geçmesi gerekiyorsa SSH tünellemeyi düşün. Controller-worker RMI bağlantısını, kimlik doğrulamasız bir veritabanı bağlantısıyla aynı ağ izolasyon disipliniyle ele al — asla direkt internete açık olmasın.' } },
              { level: 'advanced', q: { tr: 'Takımın JMeter\'ı lokalde/kendi yönetilen bir VM\'de çalıştırmaktan cloud-bazlı bir yük testi servisine (BlazeMeter, Azure Load Testing) geçiyor. "Artık cloud\'da çalışıyor"un ötesinde, test tasarımında ve iş akışında gerçekte ne değişir?' }, a: { tr: '.jmx test planının kendisi tipik olarak büyük ölçüde değişmeden kalır, çünkü bu servisler genellikle JMeter-uyumludur ve mevcut planını çalıştırır. Değişen: worker provisioning ve koordinasyon platformun sorumluluğu olur, test çalıştırma yönetilen, genellikle kullanım-bazlı ücretlendirilen bir cloud kaynağı olur, ve sonuç dashboard\'ları tipik olarak kendi-yönetilen JMeter\'ın raporlamasından kutudan çıktığı gibi daha zengindir. Değerlendirilecek trade-off\'lar: ölçekte maliyet, veri konumu/güvenliği (test trafiği ve gömülü test credential\'ları şimdi üçüncü-taraf bir platformdan geçer), ve tamamen sahip olduğun altyapıya kıyasla tam worker makine spesifikasyonları üzerinde azalmış düşük-seviye kontrol.' } },
              { level: 'advanced', q: { tr: 'Takımın, bir performans testi SLA regresyonu gösterirse CI\'ın otomatik olarak build\'i başarısız etmesini istiyor, ama naif bir "P99 > 2000ms ise başarısız et" gate\'i, uygulamanın gerçekte daha yavaş olmasıyla ilgisiz, gürültülü, aşırı yüklenmiş bir CI runner\'da sürekli yanlış-pozitif başarısızlıklar üretiyor. Gerçekten güvenilir bir gate\'i nasıl tasarlarsın?' }, a: { tr: 'Tek bir gürültülü koşumun mutlak eşiği tam olarak bu yüzden kırılgandır çünkü CI altyapısının kendisi uygulamayla ilgisiz değişkenlik getirir — bunun yerine karşılaştırılabilir şekilde provision edilmiş bir ortamdan bir BASELINE\'a karşı karşılaştır, sadece yeni koşum kendi geçmiş baseline\'ından önemli ölçüde daha kötüyse regresyon işaretle (örn. P99, son N-koşum ortalamasına kıyasla %20\'den fazla arttı), genel CI gürültüsüne sabit bir kesimden daha dayanıklıdır. Performans testlerini özel, tutarlı şekilde provision edilmiş CI runner\'larında çalıştırmak, büyük bir gürültü kaynağını kökten kaldırır. Gerçekten gürültülü ortamlar için, build\'i başarısız etmeden önce regresyonun 2 ardışık koşum boyunca sürmesini gerektir, anlık sinyali daha az yanlış-pozitif oranıyla takas et.' } },
              { level: 'advanced', q: { tr: 'Bir takım arkadaşı yeni bir proje için JMeter\'dan Gatling veya k6\'ya geçişi öneriyor, JMeter\'ın thread-per-virtual-user modelinin onların async/event-loop modelleri kadar iyi ölçeklenmediğini savunuyor. Bu geçerli bir teknik kaygı mı, ve gerçekte ne zaman önemli olur?' }, a: { tr: 'Bu gerçek bir mimari farktır: JMeter sanal kullanıcı başına bir gerçek OS thread\'i doğurur (kullanıcı başına önemli bellek/context-switching overhead\'i, pratik tek-makine eşzamanlılığını kabaca düşük-binlerce thread\'e sınırlar), Gatling ve k6 ise aynı donanımla makine başına önemli ölçüde daha fazla eşzamanlı kullanıcı simüle edebilen async, event-loop-bazlı bir model kullanır. Bu, kısıtlı donanımdan çok yüksek eşzamanlılığa ihtiyaç duyduğunda gerçekten önemlidir — JMeter aynı sayılara ulaşmak için orantılı olarak daha fazla worker makinesine ihtiyaç duyardı. Ilımlı ölçekte (yüzlerce-düşük-binlerce kullanıcı) çok daha az önemlidir, ki burada JMeter\'ın çok daha büyük plugin ekosistemi, GUI-bazlı kayıt ve daha geniş protokol desteği (sadece HTTP değil, JDBC, FTP, JMS) Gatling/k6\'nın bu kadar kapsamlı eşleşemediği gerçek avantajlardır — doğru araç gerçek ölçek ve protokol ihtiyaçlarına bağlıdır, körü körüne "daha yeni daha iyidir" varsayımına değil.' } },
              { level: 'advanced', q: { tr: 'Yük testin, tüm 5.000 sanal kullanıcının "sepete ekle" istekleri için aynı hardcoded ürün ID\'sini kullanıyor, ve sonuçlar o ölçekte beklediğinden şüpheli derecede hızlı yanıt süreleri gösteriyor. Özdeş test verisi sonuçlarını nasıl çarpıtabilir, ve nasıl düzeltirsin?' }, a: { tr: 'Uygulama veya önündeki herhangi bir katman (CDN, uygulama-seviyesi cache, veritabanı sorgu cache\'i) ürün ID\'sine göre keyleyen yanıtları cache\'liyorsa, AYNI ID\'yi 5.000 kez dövmek, gerçek çeşitli ürün ilgileriyle gerçek kullanıcıların gerçekte tetikleyeceği gerçek, cache\'lenmemiş kod yolunu çalıştırmak yerine isteklerin büyük çoğunluğunun bir cache HIT\'inden sunulması demektir — testin kazara gerçek kapasiteyi değil cache performansını ölçtüğü anlamına gelir. Düzeltme, ürün ID\'lerini CSV Data Set Config ile birçok farklı ID\'nin gerçekçi bir dağılımıyla parametrelendirmektir, ideal olarak gerçek production desenlerine uyacak şekilde, her kullanıcının tek bir ID\'ye vurması yerine. Bu, gerçek, çeşitli trafiğin testin kazara yararlandığı aynı cache-hit oranından yararlanmadığında sadece bir production olayı olarak ortaya çıkan, sıkça kaçırılan bir gerçekçi-olmayan-iyimser-sonuç kaynağıdır.' } },
              { level: 'advanced', q: { tr: '4 worker arasında dağıtık bir test sonrası, Controller\'ın toplu raporu, her worker\'ın bireysel lokal .jtl dosyası örnek sayılarının toplamıyla eşleşmeyen bir toplam örnek sayısı gösteriyor. Bu tutarsızlığın olası sebepleri nedir, ve nasıl araştırırsın?' }, a: { tr: '4 worker\'ın da gerçekten başarıyla tamamlanıp Controller\'a geri rapor edip etmediğini kontrol et — test ortasında çöken, network bağlantısını kaybeden veya Controller sonuçları toplarken hâlâ çalışan bir worker, örneklerinin az sayılmasına veya tamamen kaybolmasına yol açar, sadece nihai toplu raporu kontrol edersen kaçırılması kolay sessiz bir kısmi-başarısızlıktır. Tüm worker\'ların ÖZDEŞ test planı ve JMeter versiyonunu çalıştırdığını da doğrula — bir worker\'da eski bir plan veya farklı bir versiyon, bir aggregation bug\'ı değil meşru sebeplerle farklı bir örnek sayısı üretir. Araştırma prensibi: toplu rapora güvenmeden önce her worker\'ın KENDİ lokal sonuç dosyasını bağımsız olarak her zaman incele, çünkü toplu rapor en az güvenilir katkıda bulunan worker\'ı kadar doğrudur.' } },
              { level: 'advanced', q: { tr: 'Uygulaman, JMeter\'ın yerleşik Sampler\'larından (HTTP, JDBC, TCP vb.) hiçbirinin doğru şekilde oluşturamadığı veya parse edemediği özel bir binary protokol kullanıyor. Takım onu yine de yük test etmeli. Bunu JMeter\'da çalıştırmanın gerçek yolu nedir?' }, a: { tr: 'JMeter, JavaSamplerClient interface\'ini implemente eden Java\'da yazılmış özel Sampler\'ları destekler — protokolün belirli istek oluşturma ve yanıt parse etme mantığını ele alan bir Java sınıfı yaz, .jar olarak paketle, JMeter\'ın /lib/ext dizinine bırak, ve Add → Sampler → Java Request menüsünde herhangi bir yerleşik sampler gibi görünür. Bu gerçek bir yazılım geliştirme görevidir (düzgün Java geliştirme, protokol mantığını JMeter\'dan bağımsız unit test etme, plugin jar\'ını paketleme/versiyonlama), hızlı bir GUI yapılandırması değil. Bunu inşa etmeden önce, mevcut bir community plugin\'in protokolü zaten desteklemediğini doğrula — özel bir Sampler inşa etmek sadece mevcut hiçbir şey sorunu zaten çözmüyorsa cevaptır.' } },
              { level: 'advanced', q: { tr: 'Yük testin 1.000 eşzamanlı kullanıcıda 4 saniyelik P99 gecikmesi ve saniyede 200 istek throughput gösteriyor — ama yönetimin gerçek sorusu "Black Friday trafiği olan 50.000 eşzamanlı kullanıcı için kaç uygulama sunucusuna ihtiyacımız var?" JMeter\'ın ham sayılarını bu altyapı kararına nasıl çevirirsin?' }, a: { tr: 'Önce throughput\'un gerçekten sunucu-tarafı sınırlı mı (1.000 kullanıcıda yüksek CPU/connection-pool doygunluğu gösteren PerfMon/APM ile doğrulanmış) yoksa client-sınırlı mı (JMeter\'ın kendisinin darboğaz olması) olduğunu doğrula — sadece gerçekten sunucu-sınırlı bir sonuç extrapolasyon için anlamlıdır. Sunucu-sınırlıysa, kullanıcı sayısı ile gereken kapasite arasındaki ilişki genellikle mükemmel doğrusal değildir (connection pool limitleri ve DB darboğazları yük arttıkça genellikle doğrusaldan daha hızlı bozulur), bu yüzden "50.000 ÷ 1.000 × mevcut sunucu sayısı" gibi naif bir matematik AZ-provision etmeye eğilimlidir — sadece iki veri noktası değil, gerçek ölçeklendirme eğrisinin şeklini gözlemlemek için ara noktalarda (5.000, 15.000, 30.000 kullanıcı) ek yük testleri çalıştır, sonra bu ampirik eğriyi maliyet/pay gereksinimleriyle birleştirerek savunulabilir bir sunucu sayısına ulaş.' } },
            ],
          },
          {
            type: 'error-dictionary',
              relatedTopicId: 'jmeter-interview-tr',
            framework: 'JMeter',
            errors: [
              {
                error: 'java.net.ConnectException: Connection refused',
                fullMessage: 'java.net.ConnectException: Connection refused: connect\nat org.apache.jmeter.protocol.http.sampler.HTTPHC4Impl.executeRequest',
                cause: { tr: 'JMeter hedef sunucuya bağlanamıyor. Sunucu kapalı, yanlış port/host ayarlandı veya güvenlik duvarı bağlantıyı engelliyor.', en: 'JMeter cannot connect to the target server. The server is down, wrong host/port configured, or a firewall is blocking the connection.' },
                solution: { tr: '1) Sunucunun çalıştığını doğrulayın. 2) HTTP Request\'de Host ve Port değerlerini kontrol edin. 3) URL\'e tarayıcıdan erişebildiğinizi test edin. 4) Güvenlik duvarı kurallarını kontrol edin.', en: '1) Verify the server is running. 2) Check Host and Port in the HTTP Request sampler. 3) Test the URL from a browser. 4) Check firewall rules.' },
                codeWrong: `# Yanlış port — sunucu 8080'de dinliyor
HTTP Request:
  Server Name: localhost
  Port: 3000  ← YANLIŞ`,
                codeFixed: `# Doğru port
HTTP Request:
  Server Name: localhost
  Port: 8080
  Path: /api/users`
              },
              {
                error: { tr: 'EXTRACTION_FAILED — Değişken EXTRACTION_FAILED içeriyor', en: 'EXTRACTION_FAILED — variable contains EXTRACTION_FAILED' },
                fullMessage: '${authToken} → EXTRACTION_FAILED\nJSON Extractor: No results for expression: $.data.token',
                cause: { tr: 'JSON Extractor belirtilen path ile yanıtta hiçbir değer bulamadı. Login başarısız olmuş, response yapısı değişmiş veya JSON path yanlış yazılmış olabilir.', en: 'JSON Extractor could not find a value matching the JSON path in the response. Login may have failed, the response structure changed, or the JSON path is wrong.' },
                solution: { tr: '1) View Results Tree ile gerçek yanıtı inceleyin. 2) JSON path ifadesini doğrulayın. 3) Önceki isteğin başarılı olduğunu kontrol edin. 4) Extraction başarısız olursa testi başarısız sayan bir assertion ekleyin.', en: '1) Inspect the actual response in View Results Tree. 2) Verify the JSON path expression. 3) Confirm the preceding request succeeded. 4) Add an assertion that fails the test if extraction fails.' },
                codeWrong: `# Yanlış JSON path — yanıt yapısı farklı
# Gerçek yanıt: {"result": {"token": "abc"}}
# Yanlış path: $.data.token  ← "data" anahtarı yok`,
                codeFixed: `# Doğru JSON path
JSON Path: $.result.token

# Ek assertion — extraction başarısız olursa testi durdur
Response Assertion:
  Apply to: JMeter Variable: authToken
  Pattern: EXTRACTION_FAILED
  Not: ✓`
              },
              {
                error: 'OutOfMemoryError: Java heap space',
                fullMessage: 'java.lang.OutOfMemoryError: Java heap space\nat org.apache.jmeter.reporters.ResultCollector.sampleOccurred',
                cause: { tr: 'JMeter JVM heap alanı doldu. Büyük testlerde View Results Tree gibi tüm veriyi RAM\'de saklayan Listener\'lar kullanıldığında olur.', en: "JMeter's JVM heap space is exhausted. Usually caused by Listeners like View Results Tree storing all data in RAM during large-scale tests." },
                solution: { tr: '1) View Results Tree\'yi devre dışı bırakın — yalnızca debug için kullanın. 2) jmeter.bat/sh dosyasında JVM heap\'i artırın: -Xmx4g. 3) Büyük testlerde yalnızca Aggregate Report veya Summary Report kullanın.', en: '1) Disable View Results Tree — use only during debugging. 2) Increase JVM heap in jmeter.bat/sh: -Xmx4g. 3) For large tests use only Aggregate Report or Summary Report.' },
                codeWrong: `# Yanlış — büyük testte View Results Tree etkin
1000 kullanıcı × 300 döngü + View Results Tree
→ Tüm yanıtlar RAM'de saklanır → OOM`,
                codeFixed: `# Doğru — büyük testlerde verimli listener'lar kullan
Aggregate Report       ← sadece istatistik
CLI: -e -o ./rapor    ← HTML rapor test sonrası

# jmeter.bat / jmeter.sh:
set HEAP=-Xms4g -Xmx4g`
              },
              {
                error: 'Non HTTP response code: org.apache.http.conn.ConnectTimeoutException',
                fullMessage: 'Response code: Non HTTP response code: org.apache.http.conn.ConnectTimeoutException\nResponse message: Connect to api.example.com:443 timed out',
                cause: { tr: 'Bağlantı timeout\'u doldu — sunucu, JMeter\'ın beklediği süre içinde bağlantıyı kabul etmedi. Yüksek yük altında sunucu kapasitesini aşıyor.', en: 'Connection timeout exceeded — the server did not accept the connection within JMeter\'s timeout. Under heavy load the server may be at capacity.' },
                solution: { tr: '1) HTTP Request Advanced sekmesinde Connection Timeout\'u artırın. 2) Bu hatanın yüksek yükte çoğalıp çoğalmadığını inceleyin — sistemin kırılma noktasını gösterir. 3) Ramp-up süresini uzatın.', en: '1) Increase Connection Timeout in the HTTP Request Advanced tab. 2) Check if this error multiplies under high load — it signals the system breaking point. 3) Increase ramp-up period.' },
                codeWrong: `# Çok agresif ramp-up ve kısa timeout
Connection Timeout: 1000ms
Thread Group: 1000 kullanıcı, Ramp-Up: 5s`,
                codeFixed: `# Gerçekçi ayarlar
Connection Timeout: 10000ms
Response Timeout:   30000ms
Thread Group:
  1000 kullanıcı
  Ramp-Up: 300s  ← 5 dakikada kademeli artış`
              },
            ]
          },
          // JMeter Glossary
          { type: 'glossary-section', terms: [
            { term: 'Aggregate Report', definition: { tr: 'Her endpoint için Avg, Min, Max, P90, P99, Error% ve Throughput gösteren JMeter Listener bileşeni.', en: 'A JMeter Listener that shows Avg, Min, Max, P90, P99, Error%, and Throughput per endpoint.' } },
            { term: 'Apdex Score', definition: { tr: 'Kullanıcı memnuniyetini 0-1 skalasında ölçen performans metriği. Tatmin edici (>0.85), tolere edilebilir (0.5-0.85), hayal kırıklığı (<0.5).', en: 'A performance metric measuring user satisfaction on a 0-1 scale. Satisfied (>0.85), Tolerating (0.5-0.85), Frustrated (<0.5).' } },
            { term: 'Assertion', definition: { tr: 'Sunucu response\'unun beklenen koşulları (status kodu, içerik, süre) karşılayıp karşılamadığını doğrulayan JMeter bileşeni.', en: 'A JMeter component that validates whether the server response meets expected conditions (status code, content, duration).' } },
            { term: 'Correlation', definition: { tr: 'Sunucu response\'larından dinamik değerlerin (token, session ID) çıkarılması ve sonraki request\'lerde kullanılması süreci.', en: 'The process of extracting dynamic values (tokens, session IDs) from server responses and reusing them in subsequent requests.' } },
            { term: 'CSV Data Set Config', definition: { tr: 'Bir CSV dosyasından test verisi okuyan ve her sanal kullanıcıya farklı satırlar atayan JMeter konfigürasyon öğesi.', en: 'A JMeter config element that reads test data from a CSV file and assigns different rows to each virtual user.' } },
            { term: 'Endurance Testing', definition: { tr: 'Sistemin uzun süre boyunca (saatler/günler) orta yükle çalıştırılarak bellek sızıntılarının ve yavaş yavaş kötüleşen performansın tespit edilmesidir.', en: 'Running a system at moderate load for extended periods (hours/days) to detect memory leaks and slow degradation.' } },
            { term: 'JSON Extractor', definition: { tr: 'JSON Path ifadeleriyle sunucu response\'larından değer çıkarıp JMeter variable\'larına atayan post-processor.', en: 'A post-processor that uses JSON Path expressions to extract values from server responses and store them as JMeter variables.' } },
            { term: 'Load Testing', definition: { tr: 'Sistemin beklenen kullanıcı sayısı altındaki davranışını değerlendiren performans testi türü.', en: 'A type of performance test that evaluates a system behavior under expected user load.' } },
            { term: 'Non-GUI Mode', definition: { tr: 'JMeter\'ı grafik arayüz olmadan çalıştıran CLI modu. Gerçek yük testlerinde kullanılmalıdır.', en: 'CLI mode that runs JMeter without the graphical interface. Must be used for real load tests.' } },
            { term: 'Percentile (P90/P95/P99)', definition: { tr: 'Kullanıcıların %90/%95/%99\'unun o response süresinde veya daha hızlısında yanıt aldığı istatistiksel ölçüt.', en: 'A statistical measure indicating that 90%/95%/99% of users received that response time or faster.' } },
            { term: 'Ramp-Up Period', definition: { tr: 'JMeter\'ın tüm thread\'leri kademeli olarak başlatmak için harcadığı süre (saniye). Thundering herd etkisini önler.', en: 'The time (seconds) JMeter takes to gradually start all threads. Prevents the thundering herd effect.' } },
            { term: 'Sampler', definition: { tr: 'Bir request gönderen ve response\'u toplayan JMeter bileşeni. En yaygını: HTTP Request Sampler.', en: 'A JMeter component that sends a request and collects the response. Most common: HTTP Request Sampler.' } },
            { term: 'Spike Testing', definition: { tr: 'Ani ve büyük bir trafik artışı simüle ederek sistemin elastikliğini test etme türü.', en: 'A type of performance test that simulates a sudden, large surge of traffic to test system elasticity.' } },
            { term: 'Stress Testing', definition: { tr: 'Sistemin kapasitesinin ötesine itilerek kırılma noktasının ve arıza anındaki davranışının belirlenmesi.', en: 'Pushing a system beyond its capacity limits to determine the breaking point and failure behavior.' } },
            { term: 'Thread Group', definition: { tr: 'Sanal kullanıcıları (thread), ramp-up süresini ve döngü sayısını tanımlayan temel JMeter bileşeni.', en: 'The core JMeter component that defines virtual users (threads), ramp-up period, and loop count.' } },
            { term: 'Throughput', definition: { tr: 'Sistemin birim zamanda işleyebildiği request sayısı (request/saniye). Kapasiteyi ölçer.', en: 'The number of requests the system processes per unit time (requests/second). Measures capacity.' } },
            { term: 'Timer', definition: { tr: 'Request\'ler arasına gecikme ekleyen JMeter bileşeni. Gerçekçi kullanıcı davranışını simüle eder.', en: 'A JMeter component that adds delay between requests. Simulates realistic user think time.' } },
          ]},
          jmeterAveragePercentileFilm,
          jmeterAveragePercentileStep,
          jmeterAveragePercentilePractice,
        ],
      },
    ],
  },
}
