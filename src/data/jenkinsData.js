import { fillMissingCodeTrios } from './interactiveTrioFillers.js'

// 🎯 Giriş — kilitsiz Sık Sorulan Sorular bloğu (SEO Faz 3 §4 B2). %60 quiz
// kilidinin ARKASINDA DEĞİL; sayfa içi FAQPage şemasının TEK kaynağıdır. Her
// iki bölüm ağacına da AYNI referansla konur.
const jenkinsFaqBlock = {
  type: 'faq',
  items: [
    {
      q: { tr: 'Jenkins nedir?', en: 'What is Jenkins?' },
      a: {
        tr: 'Jenkins, yazılım geliştirme sürecinde build, test ve deploy adımlarını otomatikleştiren açık kaynaklı bir CI/CD aracıdır. Bir Jenkinsfile ile tanımlanan pipeline, her commit\'te testleri otomatik çalıştırabilir.',
        en: 'Jenkins is an open-source CI/CD tool that automates the build, test and deploy steps of software development. A pipeline defined in a Jenkinsfile can run tests automatically on every commit.',
      },
    },
    {
      q: { tr: 'Jenkins ile GitHub Actions arasındaki fark nedir?', en: 'What is the difference between Jenkins and GitHub Actions?' },
      a: {
        tr: 'Jenkins kendi sunucunda barındırılır (self-hosted) ve tamamen özelleştirilebilir; GitHub Actions ise GitHub\'a entegre, bulut tabanlı bir hizmettir ve kurulum gerektirmez. Jenkins daha fazla kontrol, GitHub Actions daha hızlı başlangıç sunar.',
        en: 'Jenkins is self-hosted and fully customizable; GitHub Actions is a cloud-based service built into GitHub that requires no setup. Jenkins offers more control, GitHub Actions offers a faster start.',
      },
    },
    {
      q: { tr: 'Jenkins öğrenmek ne kadar sürer?', en: 'How long does it take to learn Jenkins?' },
      a: {
        tr: 'İlk pipeline\'ını birkaç saatte kurabilirsin. Jenkinsfile yazımı, credential yönetimi ve Selenium/pytest entegrasyonu dahil mülakat seviyesine gelmek genelde 2-3 hafta düzenli pratik gerektirir.',
        en: 'You can set up your first pipeline in a few hours. Reaching interview-ready level — including writing Jenkinsfiles, credential management and Selenium/pytest integration — usually takes 2-3 weeks of regular practice.',
      },
    },
    {
      q: { tr: 'Jenkins ücretsiz mi?', en: 'Is Jenkins free?' },
      a: {
        tr: 'Evet, Jenkins tamamen ücretsiz ve açık kaynaklıdır (MIT lisansı). Kendi sunucunda barındırdığın için ödediğin tek maliyet o sunucunun kendisidir.',
        en: 'Yes, Jenkins is completely free and open-source (MIT license). Since you host it yourself, the only cost is the server it runs on.',
      },
    },
    {
      q: { tr: 'Jenkinsfile nedir?', en: 'What is a Jenkinsfile?' },
      a: {
        tr: 'Jenkinsfile, bir pipeline\'ın adımlarını (build, test, deploy) kod olarak tanımlayan bir metin dosyasıdır. Projenin kendisiyle birlikte versiyon kontrolünde (Git) tutulur, böylece pipeline değişiklikleri de kod incelemesinden geçer.',
        en: 'A Jenkinsfile is a text file that defines a pipeline\'s steps (build, test, deploy) as code. It lives in version control (Git) alongside the project itself, so pipeline changes go through code review too.',
      },
    },
    {
      q: { tr: 'En sık karşılaşılan Jenkins hatası nedir?', en: 'What is the most common Jenkins error?' },
      a: {
        tr: '"Permission denied" veya credential hataları — pipeline\'ın erişmeye çalıştığı bir kaynak (Git repo, Docker registry, cloud servis) için doğru credential Jenkins\'e tanımlanmamıştır. Çözüm, Jenkins Credentials Manager\'da doğru anahtarı eklemektir.',
        en: '"Permission denied" or credential errors — the correct credential for a resource the pipeline tries to reach (Git repo, Docker registry, cloud service) has not been configured in Jenkins. The fix is to add the correct key in the Jenkins Credentials Manager.',
      },
    },
  ],
}

const jenkinsJavaVersionStep = {
  type: 'step-animation',
  title: { tr: 'java -version, Jenkins\'in Çalıştığı JDK\'yi Neden Doğrular?', en: 'Why Does java -version Verify the JDK That Jenkins Runs On?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: 'java -version komutu, sistemde kurulu olan…', en: 'java -version checks the JDK…' }, detail: { tr: '`java -version` komutu sistemde KURULU OLAN JDK sürümünü ekrana yazdırır — Jenkins bu JDK\'yi kullanacağından, yükselme ÖNCESİNDE kontrol edilir.', en: '`java -version` prints the JDK version installed on your system — Jenkins will run on this same JDK, so it\'s checked BEFORE installation.' } },
    { id: 2, icon: '2️⃣', label: { tr: 'Beklenen çıktı Java 17 veya 21…', en: 'Expected output: Java 17 or 21…' }, detail: { tr: 'Çıktı `"openjdk version \"17.0.9\""` gibi görünmelidir — Jenkins 17 LTS\'yi ZORUNLU kıldığından daha eski sürüm varsa hata oluşur (Java 8 gibi) ve kurulum başarısız KALIR.', en: 'The output should look like `"openjdk version \"17.0.9\""` — Jenkins REQUIRES Java 17 LTS or newer, so if an older version like Java 8 is installed, the installation will FAIL.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'Java yüklü değilse, adoptium.net…', en: 'If Java is not installed…' }, detail: { tr: 'Komut "command not found" hatası döndürürse Java HIÇBIR ZAMAN yüklenmemiştir — kullanıcı adoptium.net\'ten Java 17+ (LTS sürüm) indirip install etmelidir (Jenkins kurulumu bunu OTOMATIK yapmaz).', en: 'If the command returns "command not found", Java is NOT installed at all — the user must download and install Java 17+ (LTS release) from adoptium.net manually; Jenkins installation does NOT do this AUTOMATICALLY.' } },
  ],
}

const jenkinsPytestPipelineStep = {
  type: 'step-animation',
  title: { tr: 'pytest Jenkinsfile\'ı Neden `--junitxml` VE `--html` Bayrağı Birden Kullanır?', en: 'Why Does the pytest Jenkinsfile Use BOTH `--junitxml` AND `--html` Flags?' },
  steps: [
    { id: 1, icon: '1️⃣', label: { tr: '`--html`, insan için okunabilir…', en: '`--html` creates human-readable…' }, detail: { tr: '`--html=reports/report.html` bayrağı, test sonuçlarını renkli, tıklanabilir, modern HTML raporu olarak yazdırır — bir KIŞI bu raporları açıp tüm hataları, stacktrace\'leri okur.', en: '`--html=reports/report.html` generates a colorful, clickable, modern HTML report of test results — a PERSON opens this report to read all failures and stacktraces.' } },
    { id: 2, icon: '2️⃣', label: { tr: '`--junitxml`, Jenkins\'in PARSING…', en: '`--junitxml` generates results…' }, detail: { tr: '`--junitxml=reports/junit.xml` sonuçları makinenin OKUYABİLECEĞİ XML formatında yazdırır — Jenkins bu XML\'i PARSE eder ve kendi UI\'sinde trend grafikleri (pass/fail sayıları) + geçmiş runları gösteren tablo oluşturur.', en: '`--junitxml=reports/junit.xml` writes results in machine-readable XML format — Jenkins PARSES this XML to build its own UI trend graphs (pass/fail counts) and historical tables.' } },
    { id: 3, icon: '3️⃣', label: { tr: 'İki rapor farklı müşterilere…', en: 'Two reports, two audiences…' }, detail: { tr: 'HTML insan için, XML Jenkins\'in sistemi için — ayrı formatlar ayrı tüketicilerin ihtiyaçlarını karşılar. Sadece HTML yapılırsa Jenkins grafikleri çizememesi, sadece XML yapılırsa insan hata detaylarını okuyamaması KÖTÜ bir CI deneyimi demektir.', en: 'HTML for humans, XML for Jenkins\' automation — separate formats serve separate consumers. Using only HTML means Jenkins can\'t draw trend graphs; using only XML means humans can\'t read error details. Both are REQUIRED for good CI.' } },
  ],
}

const jenkinsIntroInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-intro-ci-flow-practice',
    id: 'jenkins-intro-ci-flow-practice',
    label: { tr: 'Pratik: CI pipeline iskeletini tamamla', en: 'Practice: Complete the CI pipeline skeleton' },
    language: 'groovy',
    task: {
      tr: 'Amaç: Jenkins\'in her commit\'te build ve test çalıştırma mantığını kod üzerinde kurmak. Java analojisi: main method nasıl programın giriş noktasıysa, Jenkinsfile da pipeline\'ın giriş noktasıdır.',
      en: 'Goal: Build the idea of Jenkins running build and tests on every commit in code. Java analogy: just as main is the entry point of a program, Jenkinsfile is the entry point of the pipeline.',
    },
    explanation: {
      tr: 'TODO yerlerini doldur: checkout, build, test ve rapor yayınlama adımları CI\'ın temel omurgasıdır.',
      en: 'Fill the TODO parts: checkout, build, test, and report publishing are the backbone of CI.',
    },
    code: {
      tr: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { TODO } }
        stage('Build') { steps { TODO } }
        stage('Test') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { TODO } }
        stage('Build') { steps { TODO } }
        stage('Test') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
    },
    starterCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { TODO } }
        stage('Build') { steps { TODO } }
        stage('Test') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { TODO } }
        stage('Build') { steps { TODO } }
        stage('Test') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
    },
    solutionCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Build') { steps { sh 'mvn clean package' } }
        stage('Test') { steps { sh 'mvn test' } }
    }
    post {
        always { junit '**/target/surefire-reports/*.xml' }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Build') { steps { sh 'mvn clean package' } }
        stage('Test') { steps { sh 'mvn test' } }
    }
    post {
        always { junit '**/target/surefire-reports/*.xml' }
    }
}`,
    },
    expected: {
      tr: `Checkout kodu alır.
Build artifact üretir.
Test raporu Jenkins tarafından her sonuçta okunur.`,
      en: `Checkout fetches the code.
Build produces the artifact.
The test report is read by Jenkins on every result.`,
    },
    hints: [
      { tr: 'Kaynak kodu almak için checkout scm kullanılır.', en: 'Use checkout scm to fetch the source code.' },
      { tr: 'Maven projesinde build için sh \'mvn clean package\' yaygındır.', en: 'For a Maven project, sh \'mvn clean package\' is common for build.' },
      { tr: 'Rapor yayınlama post { always } içinde olmalı; test fail olsa bile rapor görünmeli.', en: 'Report publishing belongs in post { always }; reports should be visible even if tests fail.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'Commit Jenkins\'te Nasıl Kalite Kararına Dönüşür', en: 'How a Commit Becomes a Quality Decision in Jenkins' },
    steps: [
      { id: 1, icon: '🐙', label: { tr: 'Kod push edilir', en: 'Code pushed' }, detail: { tr: 'Developer veya QA test kodunu Git\'e gönderir; webhook Jenkins\'e haber verir.', en: 'A developer or QA pushes code to Git; a webhook notifies Jenkins.' } },
      { id: 2, icon: '🔧', label: { tr: 'Pipeline başlar', en: 'Pipeline starts' }, detail: { tr: 'Jenkinsfile okunur ve hangi agent, stage ve step\'lerin çalışacağı belirlenir.', en: 'Jenkins reads the Jenkinsfile and decides which agent, stages, and steps will run.' } },
      { id: 3, icon: '🏗️', label: { tr: 'Build alınır', en: 'Build runs' }, detail: { tr: 'Kod derlenir veya dependency kurulumu yapılır; Java\'da mvn clean package gibi.', en: 'Code is compiled or dependencies are installed; in Java this is similar to mvn clean package.' } },
      { id: 4, icon: '🧪', label: { tr: 'Test koşar', en: 'Tests run' }, detail: { tr: 'Unit/API/UI testleri çalışır ve JUnit XML/HTML raporları üretilir.', en: 'Unit/API/UI tests run and produce JUnit XML/HTML reports.' } },
      { id: 5, icon: '🚦', label: { tr: 'Geç/Kal kararı', en: 'Pass/fail decision' }, detail: { tr: 'Jenkins sonucu görünür yapar; merge veya deploy kararı artık kanıta dayanır.', en: 'Jenkins makes the result visible; merge or deploy decisions now depend on evidence.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-ci-flow-order-01',
    question: { tr: 'Bir CI koşumunun temel akışını doğru sıraya diz.', en: 'Arrange the core CI run flow in the correct order.' },
    items: [
      { id: '1', text: { tr: 'Git push/PR webhook ile Jenkins\'i tetikler', en: 'Git push/PR triggers Jenkins through a webhook' }, order: 1 },
      { id: '2', text: { tr: 'Jenkinsfile okunur ve agent seçilir', en: 'Jenkinsfile is read and an agent is selected' }, order: 2 },
      { id: '3', text: { tr: 'Checkout ile kaynak kod alınır', en: 'Source code is fetched with checkout' }, order: 3 },
      { id: '4', text: { tr: 'Build ve test stage\'leri çalışır', en: 'Build and test stages execute' }, order: 4 },
      { id: '5', text: { tr: 'Raporlar yayınlanır ve ekip bilgilendirilir', en: 'Reports are published and the team is notified' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsInstallationInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-install-docker-practice',
    id: 'jenkins-install-docker-practice',
    label: { tr: 'Pratik: Docker ile Jenkins kurulum komutunu tamamla', en: 'Practice: Complete the Jenkins Docker install command' },
    language: 'bash',
    task: {
      tr: 'Amaç: Jenkins\'i kalıcı veriyle container olarak başlatmak. Docker volume, Jenkins restart olsa bile job/config/credential verilerinin kaybolmamasını sağlar.',
      en: 'Goal: Start Jenkins as a container with persistent data. A Docker volume keeps jobs/config/credentials even if Jenkins restarts.',
    },
    explanation: {
      tr: 'TODO alanını web UI portu, agent portu ve jenkins_home volume mount\'u ile tamamla.',
      en: 'Fill TODO with the web UI port, agent port, and jenkins_home volume mount.',
    },
    code: {
      tr: `docker run -d \\
  --name jenkins \\
  TODO \\
  jenkins/jenkins:lts`,
      en: `docker run -d \\
  --name jenkins \\
  TODO \\
  jenkins/jenkins:lts`,
    },
    starterCode: {
      tr: `docker run -d \\
  --name jenkins \\
  TODO \\
  jenkins/jenkins:lts`,
      en: `docker run -d \\
  --name jenkins \\
  TODO \\
  jenkins/jenkins:lts`,
    },
    solutionCode: {
      tr: `docker run -d \\
  --name jenkins \\
  -p 8080:8080 \\
  -p 50000:50000 \\
  -v jenkins_home:/var/jenkins_home \\
  jenkins/jenkins:lts`,
      en: `docker run -d \\
  --name jenkins \\
  -p 8080:8080 \\
  -p 50000:50000 \\
  -v jenkins_home:/var/jenkins_home \\
  jenkins/jenkins:lts`,
    },
    expected: {
      tr: `Jenkins UI: http://localhost:8080
Agent portu: 50000
JENKINS_HOME verisi jenkins_home volume içinde kalır.`,
      en: `Jenkins UI: http://localhost:8080
Agent port: 50000
JENKINS_HOME data remains in the jenkins_home volume.`,
    },
    hints: [
      { tr: 'Web arayüzü için -p 8080:8080 gerekir.', en: 'Use -p 8080:8080 for the web interface.' },
      { tr: 'Agent iletişimi için -p 50000:50000 eklenir.', en: 'Add -p 50000:50000 for agent communication.' },
      { tr: 'Kalıcı Jenkins verisi için -v jenkins_home:/var/jenkins_home kullanılır.', en: 'Use -v jenkins_home:/var/jenkins_home for persistent Jenkins data.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'Jenkins İlk Kurulum Akışı', en: 'Jenkins First Setup Flow' },
    steps: [
      { id: 1, icon: '☕', label: { tr: 'Java hazır', en: 'Java ready' }, detail: { tr: 'Jenkins bir Java uygulamasıdır; Java 17 veya 21 LTS kurulu olmalıdır.', en: 'Jenkins is a Java application; Java 17 or 21 LTS must be installed.' } },
      { id: 2, icon: '🔧', label: { tr: 'Jenkins başlar', en: 'Jenkins starts' }, detail: { tr: 'Servis veya Docker container başlatılır ve Jenkins 8080 portunda dinlemeye başlar.', en: 'The service or Docker container starts and Jenkins begins listening on port 8080.' } },
      { id: 3, icon: '🔐', label: { tr: 'İlk parola alınır', en: 'Initial password read' }, detail: { tr: 'initialAdminPassword dosyası setup wizard için tek seferlik anahtardır.', en: 'The initialAdminPassword file is the one-time key for the setup wizard.' } },
      { id: 4, icon: '🔌', label: { tr: 'Plugin kurulur', en: 'Plugins installed' }, detail: { tr: 'Git, Pipeline, JUnit/HTML Publisher, Docker ve Slack plugin\'leri QA pipeline\'ının temelidir.', en: 'Git, Pipeline, JUnit/HTML Publisher, Docker, and Slack plugins are the base of a QA pipeline.' } },
      { id: 5, icon: '✅', label: { tr: 'Admin oluşturulur', en: 'Admin created' }, detail: { tr: 'Admin user oluşturulunca Jenkins job tanımlamaya ve webhook almaya hazırdır.', en: 'Once the admin user is created, Jenkins is ready to define jobs and receive webhooks.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-install-order-01',
    question: { tr: 'Jenkins\'i ilk kez kurup doğrulama adımlarını sıraya diz.', en: 'Arrange the first-time Jenkins setup and verification steps.' },
    items: [
      { id: '1', text: { tr: 'Java 17/21 kurulu olduğunu doğrula', en: 'Verify Java 17/21 is installed' }, order: 1 },
      { id: '2', text: { tr: 'Jenkins servisini veya Docker container\'ını başlat', en: 'Start the Jenkins service or Docker container' }, order: 2 },
      { id: '3', text: { tr: 'http://localhost:8080 adresini aç', en: 'Open http://localhost:8080' }, order: 3 },
      { id: '4', text: { tr: 'initialAdminPassword dosyasından ilk parolayı al', en: 'Read the first password from initialAdminPassword' }, order: 4 },
      { id: '5', text: { tr: 'Önerilen plugin\'leri kur ve admin user oluştur', en: 'Install suggested plugins and create the admin user' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsPipelineInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-pipeline-stage-practice',
    id: 'jenkins-pipeline-stage-practice',
    label: { tr: 'Pratik: Declarative Pipeline stage sırasını tamamla', en: 'Practice: Complete the Declarative Pipeline stage order' },
    language: 'groovy',
    task: {
      tr: 'Amaç: stage ve steps hiyerarşisini elinle yazmak. Java\'da class → method → statement hiyerarşisi gibi, Jenkins\'te pipeline → stages → stage → steps vardır.',
      en: 'Goal: Write the stage and steps hierarchy yourself. Like class -> method -> statement in Java, Jenkins has pipeline -> stages -> stage -> steps.',
    },
    explanation: {
      tr: 'TODO yerlerine doğru Jenkins syntax\'ını koy; komutlar stage içinde doğrudan değil, steps içinde yaşar.',
      en: 'Put the correct Jenkins syntax in TODO; commands do not live directly inside a stage, they live inside steps.',
    },
    code: {
      tr: `pipeline {
    agent any
    TODO {
        stage('Build') {
            TODO {
                sh 'npm ci'
            }
        }
    }
}`,
      en: `pipeline {
    agent any
    TODO {
        stage('Build') {
            TODO {
                sh 'npm ci'
            }
        }
    }
}`,
    },
    starterCode: {
      tr: `pipeline {
    agent any
    TODO {
        stage('Build') {
            TODO {
                sh 'npm ci'
            }
        }
    }
}`,
      en: `pipeline {
    agent any
    TODO {
        stage('Build') {
            TODO {
                sh 'npm ci'
            }
        }
    }
}`,
    },
    solutionCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'npm ci'
            }
        }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'npm ci'
            }
        }
    }
}`,
    },
    expected: {
      tr: `pipeline -> stages -> stage -> steps hiyerarşisi doğru.
sh komutu doğru yerde çalışır.`,
      en: `pipeline -> stages -> stage -> steps hierarchy is correct.
The sh command runs in the right place.`,
    },
    hints: [
      { tr: 'Tüm stage\'leri saran blok stages adını alır.', en: 'The block wrapping all stages is named stages.' },
      { tr: 'Bir stage içindeki gerçek komutlar steps içinde olmalıdır.', en: 'Actual commands inside a stage must be inside steps.' },
      { tr: 'stage tekil, stages çoğuldur; bu küçük fark syntax hatası üretir.', en: 'stage is singular, stages is plural; this small difference causes syntax errors.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'Jenkinsfile Nasıl Okunur', en: 'How Jenkins Reads a Jenkinsfile' },
    steps: [
      { id: 1, icon: '📄', label: { tr: 'pipeline bloğu', en: 'pipeline block' }, detail: { tr: 'Dosyanın kökü pipeline bloğudur; Declarative Pipeline burada başlar.', en: 'The root of the file is the pipeline block; Declarative Pipeline starts here.' } },
      { id: 2, icon: '🖥️', label: { tr: 'agent seçilir', en: 'agent selected' }, detail: { tr: 'agent any veya agent docker, işin nerede çalışacağını belirler.', en: 'agent any or agent docker decides where the job will run.' } },
      { id: 3, icon: '🏭', label: { tr: 'stages açılır', en: 'stages opened' }, detail: { tr: 'Build, Test, Deploy gibi mantıksal istasyonlar stages altında toplanır.', en: 'Logical stations such as Build, Test, Deploy are grouped under stages.' } },
      { id: 4, icon: '⌨️', label: { tr: 'steps çalışır', en: 'steps execute' }, detail: { tr: 'sh, bat, checkout, junit gibi gerçek işler steps bloğunda çalışır.', en: 'Real work such as sh, bat, checkout, and junit runs inside steps.' } },
      { id: 5, icon: '📦', label: { tr: 'post toparlar', en: 'post wraps up' }, detail: { tr: 'post always/success/failure rapor, temizlik ve bildirim gibi kapanış işlerini yapar.', en: 'post always/success/failure handles wrap-up work such as reports, cleanup, and notifications.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-pipeline-syntax-order-01',
    question: { tr: 'Declarative Jenkinsfile hiyerarşisini doğru sıraya diz.', en: 'Arrange the Declarative Jenkinsfile hierarchy.' },
    items: [
      { id: '1', text: { tr: 'pipeline { ... } kök bloğunu aç', en: 'Open the root pipeline { ... } block' }, order: 1 },
      { id: '2', text: { tr: 'agent ile çalışacak ortamı seç', en: 'Choose the execution environment with agent' }, order: 2 },
      { id: '3', text: { tr: 'stages bloğunu aç', en: 'Open the stages block' }, order: 3 },
      { id: '4', text: { tr: 'stage ile Build/Test/Deploy adımını tanımla', en: 'Define a Build/Test/Deploy step with stage' }, order: 4 },
      { id: '5', text: { tr: 'steps içinde sh/bat/junit gibi gerçek işleri çalıştır', en: 'Run real work such as sh/bat/junit inside steps' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsQaInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-qa-report-practice',
    id: 'jenkins-qa-report-practice',
    label: { tr: 'Pratik: Test fail olsa bile raporu yayınla', en: 'Practice: Publish reports even when tests fail' },
    language: 'groovy',
    task: {
      tr: 'Amaç: QA için en kritik Jenkins alışkanlığını kurmak: test fail olduğunda rapor kaybolmamalı. Rapor yoksa debug kanıtı yoktur.',
      en: 'Goal: Build the most important Jenkins habit for QA: reports must not disappear when tests fail. No report means no debug evidence.',
    },
    explanation: {
      tr: 'TODO alanlarını test çalıştırma ve post always rapor yayınlama ile tamamla.',
      en: 'Fill TODO with test execution and post always report publishing.',
    },
    code: {
      tr: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { TODO }
        }
    }
    post {
        always {
            TODO
        }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { TODO }
        }
    }
    post {
        always {
            TODO
        }
    }
}`,
    },
    starterCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { TODO }
        }
    }
    post {
        always {
            TODO
        }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { TODO }
        }
    }
    post {
        always {
            TODO
        }
    }
}`,
    },
    solutionCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { sh 'pytest tests/api --junitxml=reports/api.xml' }
        }
    }
    post {
        always {
            junit 'reports/*.xml'
        }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('API Tests') {
            steps { sh 'pytest tests/api --junitxml=reports/api.xml' }
        }
    }
    post {
        always {
            junit 'reports/*.xml'
        }
    }
}`,
    },
    expected: {
      tr: `API testleri çalışır.
Test fail olsa bile JUnit raporu Jenkins UI'da görünür.`,
      en: `API tests run.
Even if tests fail, the JUnit report is visible in Jenkins UI.`,
    },
    hints: [
      { tr: 'pytest JUnit XML üretmek için --junitxml kullanabilir.', en: 'pytest can produce JUnit XML with --junitxml.' },
      { tr: 'junit step\'i post { always } içinde olmalı.', en: 'The junit step belongs inside post { always }.' },
      { tr: 'Raporu success içine koyarsan test fail olduğunda raporu kaybedersin.', en: 'If you put reports inside success, you lose them when tests fail.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'QA Raporu Jenkins\'te Nasıl Kanıta Dönüşür', en: 'How a QA Report Becomes Evidence in Jenkins' },
    steps: [
      { id: 1, icon: '🧪', label: { tr: 'Test koşar', en: 'Tests run' }, detail: { tr: 'pytest, Selenium, Playwright veya JMeter testleri agent üzerinde çalışır.', en: 'pytest, Selenium, Playwright, or JMeter tests run on the agent.' } },
      { id: 2, icon: '📄', label: { tr: 'Rapor üretilir', en: 'Report produced' }, detail: { tr: 'Araç JUnit XML, HTML veya Allure çıktısı üretir.', en: 'The tool produces JUnit XML, HTML, or Allure output.' } },
      { id: 3, icon: '📦', label: { tr: 'Artifact arşivlenir', en: 'Artifact archived' }, detail: { tr: 'Jenkins raporu build kaydına bağlar; agent silinse bile sonuç görünür kalır.', en: 'Jenkins attaches the report to the build record; the result stays visible even if the agent disappears.' } },
      { id: 4, icon: '🔍', label: { tr: 'Hata incelenir', en: 'Failure inspected' }, detail: { tr: 'QA engineer failed test, stack trace, screenshot ve log linklerini tek yerden görür.', en: 'The QA engineer sees failed tests, stack traces, screenshots, and logs in one place.' } },
      { id: 5, icon: '💬', label: { tr: 'Ekip uyarılır', en: 'Team notified' }, detail: { tr: 'Slack/email bildirimi build URL ve rapor linkleriyle ekibe gider.', en: 'Slack/email notification reaches the team with build URL and report links.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-qa-report-order-01',
    question: { tr: 'Bir QA test stage\'inde raporu kaybetmeden ilerleme sırasını diz.', en: 'Arrange the QA test stage flow without losing reports.' },
    items: [
      { id: '1', text: { tr: 'Test komutunu JUnit/HTML rapor üretecek şekilde çalıştır', en: 'Run the test command so it produces JUnit/HTML reports' }, order: 1 },
      { id: '2', text: { tr: 'Rapor dosyasının workspace içinde oluştuğunu varsay', en: 'Expect the report file to appear inside the workspace' }, order: 2 },
      { id: '3', text: { tr: 'post { always } içinde junit/archiveArtifacts çalıştır', en: 'Run junit/archiveArtifacts inside post { always }' }, order: 3 },
      { id: '4', text: { tr: 'Failure durumunda Slack/email ile build URL gönder', en: 'Send the build URL through Slack/email on failure' }, order: 4 },
      { id: '5', text: { tr: 'QA debug için rapor, log ve screenshot linklerini açar', en: 'QA opens report, log, and screenshot links for debugging' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsAdvancedInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-advanced-parallel-practice',
    id: 'jenkins-advanced-parallel-practice',
    label: { tr: 'Pratik: Paralel browser stage\'leri kur', en: 'Practice: Build parallel browser stages' },
    language: 'groovy',
    task: {
      tr: 'Amaç: Chrome ve Firefox testlerini sırayla değil, aynı parent stage altında paralel çalıştırmak. Bu, QA suite süresini doğrudan azaltır.',
      en: 'Goal: Run Chrome and Firefox tests in parallel under one parent stage instead of sequentially. This directly reduces QA suite duration.',
    },
    explanation: {
      tr: 'TODO yerine parallel bloğunu ve iki child stage\'i ekle.',
      en: 'Replace TODO with the parallel block and two child stages.',
    },
    code: {
      tr: `stage('Cross Browser Tests') {
    TODO
}`,
      en: `stage('Cross Browser Tests') {
    TODO
}`,
    },
    starterCode: {
      tr: `stage('Cross Browser Tests') {
    TODO
}`,
      en: `stage('Cross Browser Tests') {
    TODO
}`,
    },
    solutionCode: {
      tr: `stage('Cross Browser Tests') {
    parallel {
        stage('Chrome') {
            steps { sh 'npm run test:chrome' }
        }
        stage('Firefox') {
            steps { sh 'npm run test:firefox' }
        }
    }
}`,
      en: `stage('Cross Browser Tests') {
    parallel {
        stage('Chrome') {
            steps { sh 'npm run test:chrome' }
        }
        stage('Firefox') {
            steps { sh 'npm run test:firefox' }
        }
    }
}`,
    },
    expected: {
      tr: `Chrome ve Firefox stage'leri aynı anda başlar.
Toplam süre yaklaşık en uzun branch süresi kadar olur.`,
      en: `Chrome and Firefox stages start at the same time.
Total duration is roughly the duration of the slowest branch.`,
    },
    hints: [
      { tr: 'Declarative Pipeline\'da parallel bir stage içinde kullanılır.', en: 'In Declarative Pipeline, parallel is used inside a stage.' },
      { tr: 'parallel altındaki her child stage kendi steps bloğuna sahip olabilir.', en: 'Each child stage under parallel can have its own steps block.' },
      { tr: 'Paralel çalıştırma hız kazandırır ama agent/executor kapasitesini tüketir.', en: 'Parallel execution is faster but consumes agent/executor capacity.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'Parallel Stage Kaynak Akışı', en: 'Parallel Stage Resource Flow' },
    steps: [
      { id: 1, icon: '📥', label: { tr: 'Parent stage başlar', en: 'Parent stage starts' }, detail: { tr: 'Cross Browser Tests gibi üst stage, parallel branch\'lerini başlatmaya hazırlanır.', en: 'A parent stage such as Cross Browser Tests prepares to start parallel branches.' } },
      { id: 2, icon: '🍴', label: { tr: 'Branch ayrılır', en: 'Branches split' }, detail: { tr: 'Chrome, Firefox, Safari gibi child stage\'ler aynı anda planlanır.', en: 'Child stages such as Chrome, Firefox, Safari are scheduled at the same time.' } },
      { id: 3, icon: '🖥️', label: { tr: 'Executor gerekir', en: 'Executors needed' }, detail: { tr: 'Kendi `agent` bloğunu tanımlayan her paralel branch ayrı bir executor ister; boş executor yoksa o branch kuyrukta bekler. `agent` tanımlamayan branch\'ler üstteki agent\'ı ve workspace\'i paylaşır.', en: 'Every parallel branch that declares its own `agent` needs a separate executor; with none free, that branch waits in the queue. Branches without an `agent` share the parent agent and its workspace.' } },
      { id: 4, icon: '🧪', label: { tr: 'Testler koşar', en: 'Tests run' }, detail: { tr: 'Branch\'ler bağımsız koşar, bu yüzden biri fail olsa bile raporları ayrı yakalamak gerekir.', en: 'Branches run independently, so reports should be captured separately even if one fails.' } },
      { id: 5, icon: '🧾', label: { tr: 'Sonuç birleşir', en: 'Results merge' }, detail: { tr: 'Jenkins parent stage sonucunu branch sonuçlarından üretir; herhangi biri fail ise parent fail olur.', en: 'Jenkins computes the parent result from branch results; if any branch fails, the parent fails.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-parallel-order-01',
    question: { tr: 'Paralel test stage\'ini doğru zihinsel sıraya diz.', en: 'Arrange the mental flow of a parallel test stage.' },
    items: [
      { id: '1', text: { tr: 'Üst stage içinde parallel bloğunu aç', en: 'Open the parallel block inside the parent stage' }, order: 1 },
      { id: '2', text: { tr: 'Her browser/ortam için child stage tanımla', en: 'Define a child stage for each browser/environment' }, order: 2 },
      { id: '3', text: { tr: 'Her child stage için uygun agent/executor ayır', en: 'Allocate a suitable agent/executor for each child stage' }, order: 3 },
      { id: '4', text: { tr: 'Her branch kendi test komutunu ve raporunu üretir', en: 'Each branch runs its own test command and report output' }, order: 4 },
      { id: '5', text: { tr: 'Parent stage tüm branch sonuçlarını tek karara toplar', en: 'The parent stage combines all branch results into one decision' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsRealWorldInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-realworld-pr-gate-practice',
    id: 'jenkins-realworld-pr-gate-practice',
    label: { tr: 'Pratik: PR merge gate pipeline\'ını tamamla', en: 'Practice: Complete a PR merge-gate pipeline' },
    language: 'groovy',
    task: {
      tr: 'Amaç: Pull request merge edilmeden önce build, unit test, E2E ve rapor adımlarını tek Jenkinsfile içinde bağlamak.',
      en: 'Goal: Connect build, unit test, E2E, and report steps in one Jenkinsfile before a pull request is merged.',
    },
    explanation: {
      tr: 'TODO alanları merge kararını etkileyen kalite kapılarını temsil eder.',
      en: 'The TODO fields represent quality gates that affect the merge decision.',
    },
    code: {
      tr: `pipeline {
    agent any
    stages {
        stage('Build') { steps { TODO } }
        stage('Unit Tests') { steps { TODO } }
        stage('E2E Tests') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Build') { steps { TODO } }
        stage('Unit Tests') { steps { TODO } }
        stage('E2E Tests') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
    },
    starterCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('Build') { steps { TODO } }
        stage('Unit Tests') { steps { TODO } }
        stage('E2E Tests') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Build') { steps { TODO } }
        stage('Unit Tests') { steps { TODO } }
        stage('E2E Tests') { steps { TODO } }
    }
    post {
        always { TODO }
    }
}`,
    },
    solutionCode: {
      tr: `pipeline {
    agent any
    stages {
        stage('Build') { steps { sh 'npm ci && npm run build' } }
        stage('Unit Tests') { steps { sh 'npm test -- --reporters=jest-junit' } }
        stage('E2E Tests') { steps { sh 'npx playwright test --reporter=junit' } }
    }
    post {
        always { junit '**/junit*.xml' }
    }
}`,
      en: `pipeline {
    agent any
    stages {
        stage('Build') { steps { sh 'npm ci && npm run build' } }
        stage('Unit Tests') { steps { sh 'npm test -- --reporters=jest-junit' } }
        stage('E2E Tests') { steps { sh 'npx playwright test --reporter=junit' } }
    }
    post {
        always { junit '**/junit*.xml' }
    }
}`,
    },
    expected: {
      tr: `Build, unit test ve E2E kapıları PR merge kararına bağlanır.
Raporlar her sonuçta Jenkins UI'da kalır.`,
      en: `Build, unit test, and E2E gates are connected to the PR merge decision.
Reports remain in Jenkins UI for every result.`,
    },
    hints: [
      { tr: 'PR gate sadece build ile yetinmemeli; test stage\'leri de olmalı.', en: 'A PR gate should not stop at build; it should include test stages.' },
      { tr: 'Playwright gibi UI testleri için reporter çıktısı Jenkins\'e uygun olmalı.', en: 'UI tests such as Playwright should produce reporter output Jenkins can read.' },
      { tr: 'post always içindeki junit, başarısız PR\'da bile kanıtı saklar.', en: 'junit inside post always preserves evidence even for a failing PR.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'PR Merge Kararı Nasıl Oluşur', en: 'How a PR Merge Decision Forms' },
    steps: [
      { id: 1, icon: '🌿', label: { tr: 'PR açılır', en: 'PR opened' }, detail: { tr: 'GitHub webhook Jenkins multibranch pipeline\'ını tetikler.', en: 'A GitHub webhook triggers the Jenkins multibranch pipeline.' } },
      { id: 2, icon: '🏗️', label: { tr: 'Build doğrulanır', en: 'Build verified' }, detail: { tr: 'Kod compile/build edilemiyorsa test koşmaya gerek kalmadan PR bloklanır.', en: 'If code cannot compile/build, the PR is blocked before tests even matter.' } },
      { id: 3, icon: '🧪', label: { tr: 'Testler kanıt üretir', en: 'Tests create evidence' }, detail: { tr: 'Unit, API ve E2E testleri geç/kaldı sinyali ve rapor üretir.', en: 'Unit, API, and E2E tests produce pass/fail signals and reports.' } },
      { id: 4, icon: '🔍', label: { tr: 'Quality gate bakar', en: 'Quality gate checks' }, detail: { tr: 'Coverage, SonarQube veya güvenlik taraması merge kararını güçlendirir.', en: 'Coverage, SonarQube, or security scans strengthen the merge decision.' } },
      { id: 5, icon: '✅', label: { tr: 'Merge izni çıkar', en: 'Merge allowed' }, detail: { tr: 'Tüm kapılar geçerse PR merge edilebilir; fail varsa rapor linkiyle geri döner.', en: 'If all gates pass, the PR can merge; if not, it returns with report links.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-realworld-pr-order-01',
    question: { tr: 'Gerçek bir PR merge gate akışını sırala.', en: 'Arrange a real PR merge-gate flow.' },
    items: [
      { id: '1', text: { tr: 'PR açılır veya güncellenir', en: 'PR is opened or updated' }, order: 1 },
      { id: '2', text: { tr: 'Jenkins checkout ve build stage\'lerini çalıştırır', en: 'Jenkins runs checkout and build stages' }, order: 2 },
      { id: '3', text: { tr: 'Unit/API/UI test stage\'leri rapor üretir', en: 'Unit/API/UI test stages produce reports' }, order: 3 },
      { id: '4', text: { tr: 'Quality gate ve raporlar merge kararına bağlanır', en: 'Quality gates and reports are connected to the merge decision' }, order: 4 },
      { id: '5', text: { tr: 'Başarısızsa PR yorumunda rapor/log linki paylaşılır', en: 'If failing, report/log links are shared back on the PR' }, order: 5 },
    ],
    xpReward: 10,
  },
]

const jenkinsEcosystemInteractiveBlocks = [
  {
    type: 'code-playground',
      relatedTopicId: 'jenkins-ecosystem-notify-practice',
    id: 'jenkins-ecosystem-notify-practice',
    label: { tr: 'Pratik: Jenkins ekosistem bildirim adımını tamamla', en: 'Practice: Complete the Jenkins ecosystem notification step' },
    language: 'groovy',
    task: {
      tr: 'Amaç: Pipeline sonucunu insanlara geri bağlamak. Jenkins tek başına değerli değildir; sonucu Slack/email/PR status ile ekibe ulaştırınca döngü kapanır.',
      en: 'Goal: Connect the pipeline result back to humans. Jenkins is not enough alone; the loop closes when Slack/email/PR status carries the result to the team.',
    },
    explanation: {
      tr: 'TODO alanını failure durumunda Slack kanalına build linki gönderecek şekilde tamamla.',
      en: 'Fill TODO so a failure sends the build link to a Slack channel.',
    },
    code: {
      tr: `post {
    failure {
        TODO
    }
}`,
      en: `post {
    failure {
        TODO
    }
}`,
    },
    starterCode: {
      tr: `post {
    failure {
        TODO
    }
}`,
      en: `post {
    failure {
        TODO
    }
}`,
    },
    solutionCode: {
      tr: `post {
    failure {
        slackSend(
            channel: '#qa-results',
            color: 'danger',
            message: "FAILED: \${env.JOB_NAME} #\${env.BUILD_NUMBER} \${env.BUILD_URL}"
        )
    }
}`,
      en: `post {
    failure {
        slackSend(
            channel: '#qa-results',
            color: 'danger',
            message: "FAILED: \${env.JOB_NAME} #\${env.BUILD_NUMBER} \${env.BUILD_URL}"
        )
    }
}`,
    },
    expected: {
      tr: `Pipeline fail olursa Slack mesajı gider.
Mesajda job adı, build numarası ve build linki bulunur.`,
      en: `When the pipeline fails, a Slack message is sent.
The message includes job name, build number, and build link.`,
    },
    hints: [
      { tr: 'Slack plugin step adı slackSend şeklindedir.', en: 'The Slack plugin step is named slackSend.' },
      { tr: 'Failure bildirimi post { failure } içinde olmalı.', en: 'Failure notification belongs inside post { failure }.' },
      { tr: 'Debug için env.BUILD_URL mesajda mutlaka olmalı.', en: 'For debugging, env.BUILD_URL should be included in the message.' },
    ],
    xpReward: 15,
  },
  {
    type: 'step-animation',
    title: { tr: 'Jenkins Ekosisteminde Araçlar Nasıl Konuşur', en: 'How Tools Talk in the Jenkins Ecosystem' },
    steps: [
      { id: 1, icon: '🐙', label: { tr: 'Git tetikler', en: 'Git triggers' }, detail: { tr: 'GitHub/GitLab webhook, yeni push veya PR bilgisini Jenkins\'e yollar.', en: 'A GitHub/GitLab webhook sends new push or PR information to Jenkins.' } },
      { id: 2, icon: '🔧', label: { tr: 'Jenkins orkestre eder', en: 'Jenkins orchestrates' }, detail: { tr: 'Jenkins stage sırasını, agent seçimini ve hangi aracın ne zaman çağrılacağını yönetir.', en: 'Jenkins manages stage order, agent selection, and which tool is called when.' } },
      { id: 3, icon: '🐳', label: { tr: 'Docker izole eder', en: 'Docker isolates' }, detail: { tr: 'Build ve test agent\'ları sabit image\'larla çalışır; ortam drift\'i azalır.', en: 'Build and test agents run with pinned images; environment drift is reduced.' } },
      { id: 4, icon: '🔍', label: { tr: 'Sonar kapılar', en: 'Sonar gates' }, detail: { tr: 'SonarQube coverage, code smell ve vulnerability sonuçlarını kalite kapısına çevirir.', en: 'SonarQube turns coverage, code smell, and vulnerability findings into quality gates.' } },
      { id: 5, icon: '💬', label: { tr: 'Slack duyurur', en: 'Slack announces' }, detail: { tr: 'Sonuç ekibe linkli mesaj olarak döner; insanlar doğru build\'e tek tıkla gider.', en: 'The result returns to the team as a linked message; people reach the right build in one click.' } },
    ],
  },
  {
    type: 'challenge',
    variant: 'order-sort',
    id: 'ch-jenkins-ecosystem-order-01',
    question: { tr: 'Jenkins ekosisteminde bir commit\'in araçlar arasında dolaşma sırasını diz.', en: 'Arrange how a commit moves through tools in the Jenkins ecosystem.' },
    items: [
      { id: '1', text: { tr: 'Git webhook Jenkins job\'ını tetikler', en: 'Git webhook triggers the Jenkins job' }, order: 1 },
      { id: '2', text: { tr: 'Jenkins Docker veya agent üzerinde build başlatır', en: 'Jenkins starts the build on Docker or an agent' }, order: 2 },
      { id: '3', text: { tr: 'Test ve quality gate araçları çalışır', en: 'Test and quality gate tools run' }, order: 3 },
      { id: '4', text: { tr: 'Başarılı artifact registry veya deploy aşamasına gider', en: 'The passing artifact goes to registry or deploy stage' }, order: 4 },
      { id: '5', text: { tr: 'Slack/email/PR status sonucu ekibe bildirir', en: 'Slack/email/PR status reports the result to the team' }, order: 5 },
    ],
    xpReward: 10,
  },
]

// ─── Dalga 15a — Bölüm 9.5 video-scene filmleri: her 11 dikey sekmeye 1 film.
// jenkinsData EN+TR AYRI AĞAÇLI; her film sabiti dosyanın başında TEK yerde
// tanımlanır ve HEM en.sections[i].blocks HEM tr.sections[i].blocks'a AYNI
// bare identifier referansıyla eklenir. Şema: Documents/video-rollout-plan.md
// / src/data/gaugeData.js `gaugeRunChainFilm`.
const jenkinsCicdFlowFilm = {
  type: 'video-scene',
  id: 'jenkins-cicd-flow-film',
  title: {
    tr: '🎬 Bir Commit Jenkins\'te Nasıl Kalite Kararına Dönüşür',
    en: '🎬 How One Commit Becomes a Quality Decision in Jenkins',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'dev', emoji: '👩‍💻', label: { tr: 'Developer', en: 'Developer' }, color: '#0ea5e9' },
    { id: 'git', emoji: '🐙', label: { tr: 'Git / Webhook', en: 'Git / Webhook' }, color: '#f59e0b' },
    { id: 'jenkins', emoji: '🔧', label: { tr: 'Jenkins Pipeline', en: 'Jenkins Pipeline' }, color: '#8b5cf6' },
    { id: 'tests', emoji: '🧪', label: { tr: 'Test Suite', en: 'Test Suite' }, color: '#6366f1' },
    { id: 'report', emoji: '📊', label: { tr: 'Rapor', en: 'Report' }, color: '#22c55e' },
    { id: 'team', emoji: '👥', label: { tr: 'Ekip', en: 'Team' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Atlanmış Manuel Test', en: 'Skipped Manual Test' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Developer kodu Git\'e push eder — bu tek an, arkasında Jenkins\'in devreye girdiği tam bir kalite kontrol zincirini tetikler.',
        en: 'A developer pushes code to Git — this single moment triggers the full quality-control chain where Jenkins takes over.',
      },
      code: { tr: `git push origin feature/login-fix`, en: `git push origin feature/login-fix` },
      positions: { dev: { x: 16, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Git webhook Jenkins\'i haberdar eder: hiçbir insan build butonuna basmaz, olay otomatik akar.',
        en: 'Step 1 — A Git webhook notifies Jenkins: no human clicks a build button, the event flows automatically.',
      },
      positions: {
        dev: { x: 12, y: 50, opacity: 0.5, scale: 0.85 },
        git: { x: 36, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'dev', to: 'git' }],
    },
    {
      caption: {
        tr: 'Adım 2 — Jenkins pipeline\'ı başlatır: build stage kodu derler veya bağımlılıkları kurar.',
        en: 'Step 2 — Jenkins starts the pipeline: the build stage compiles code or installs dependencies.',
      },
      positions: {
        git: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        jenkins: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'git', to: 'jenkins', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Test Suite çalışır: unit/API/UI testleri koşar, sonuç dakikalar içinde belli olur, günler sonra değil.',
        en: 'Step 3 — The Test Suite runs: unit/API/UI tests execute, and the result is known within minutes, not days.',
      },
      positions: {
        jenkins: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        tests: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'jenkins', to: 'tests', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 4 — Rapor üretilir ve ekip anında bilgilendirilir: geç/kal kararı artık kanıta dayanır, kimsenin hafızasına değil.',
        en: 'Step 4 — A report is generated and the team is notified instantly: pass/fail now rests on evidence, not memory.',
      },
      positions: {
        tests: { x: 24, y: 40, opacity: 0.5, scale: 0.85 },
        report: { x: 48, y: 50, scale: 1.15, pulse: true },
        team: { x: 74, y: 50, scale: 1.1 },
      },
      beams: [{ from: 'tests', to: 'report', color: '#22c55e' }, { from: 'report', to: 'team', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — Jenkins olmasaydı: deadline baskısında biri "manuel testi zaten yaptım" der, test atlanır ve hiç kimse fark etmeden production\'a bug sızar. CI/CD tam olarak bu atlama seçeneğini ortadan kaldırır.',
        en: 'Final (the contrast) — without Jenkins: under deadline pressure someone says "I already tested it manually," the test gets skipped, and a bug silently reaches production. CI/CD removes exactly this option to skip the step.',
      },
      positions: {
        dev: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'dev', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsFirstJobSetupFilm = {
  type: 'video-scene',
  id: 'jenkins-first-job-setup-film',
  title: {
    tr: '🎬 Jenkins İlk Kurulum ve İlk Job Akışı',
    en: '🎬 Jenkins First Install and First Job Flow',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'docker', emoji: '🐳', label: { tr: 'docker run', en: 'docker run' }, color: '#0ea5e9' },
    { id: 'container', emoji: '🔧', label: { tr: 'Jenkins Container', en: 'Jenkins Container' }, color: '#8b5cf6' },
    { id: 'pwfile', emoji: '🔑', label: { tr: 'initialAdminPassword', en: 'initialAdminPassword' }, color: '#f59e0b' },
    { id: 'browser', emoji: '🌐', label: { tr: 'Unlock UI (:8080)', en: 'Unlock UI (:8080)' }, color: '#22c55e' },
    { id: 'plugins', emoji: '🔌', label: { tr: 'Önerilen Plugin\'ler', en: 'Suggested Plugins' }, color: '#6366f1' },
    { id: 'job', emoji: '📋', label: { tr: 'İlk Pipeline Job', en: 'First Pipeline Job' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Yanlış Port (:3000)', en: 'Wrong Port (:3000)' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: '`docker run -p 8080:8080 jenkins/jenkins:lts` komutu Jenkins\'i konteyner içinde ayağa kaldırır — hiçbir yerel JDK/servis kurulumu gerekmez.',
        en: '`docker run -p 8080:8080 jenkins/jenkins:lts` boots Jenkins inside a container — no local JDK/service install needed.',
      },
      code: { tr: `docker run -p 8080:8080 jenkins/jenkins:lts`, en: `docker run -p 8080:8080 jenkins/jenkins:lts` },
      positions: { docker: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Container ayağa kalkar ve ilk açılışta bir güvenlik önlemi olarak rastgele bir parolayı `secrets/initialAdminPassword` dosyasına yazar.',
        en: 'Step 1 — The container starts and, as a first-boot safeguard, writes a random password to `secrets/initialAdminPassword`.',
      },
      positions: {
        docker: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        container: { x: 38, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'docker', to: 'container' }],
    },
    {
      caption: {
        tr: 'Adım 2 — `docker exec` ile o dosyanın içeriği okunur; bu parola SADECE ilk unlock için geçerlidir.',
        en: 'Step 2 — The file\'s contents are read via `docker exec`; this password is valid ONLY for the first unlock.',
      },
      code: { tr: `docker exec <container> cat /var/jenkins_home/secrets/initialAdminPassword`, en: `docker exec <container> cat /var/jenkins_home/secrets/initialAdminPassword` },
      positions: {
        container: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        pwfile: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'container', to: 'pwfile', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — Tarayıcıda `localhost:8080` açılır, parola yapıştırılır ve kilit açılır.',
        en: 'Step 3 — `localhost:8080` opens in the browser, the password is pasted in, and the lock opens.',
      },
      positions: {
        pwfile: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        browser: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'pwfile', to: 'browser', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 4 — "Install suggested plugins" seçilir; Git, Pipeline, Credentials Binding gibi temel plugin\'ler otomatik kurulur.',
        en: 'Step 4 — "Install suggested plugins" is chosen; core plugins like Git, Pipeline, and Credentials Binding install automatically.',
      },
      positions: {
        browser: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        plugins: { x: 50, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'browser', to: 'plugins', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 5 — Admin kullanıcısı oluşturulur, ilk Pipeline job kurulur ve "Build Now" ile ilk YEŞİL build alınır.',
        en: 'Step 5 — The admin user is created, the first Pipeline job is set up, and "Build Now" produces the first GREEN build.',
      },
      positions: {
        plugins: { x: 26, y: 50, opacity: 0.5, scale: 0.85 },
        job: { x: 54, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'plugins', to: 'job', color: '#10b981' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — biri `docker run -p 3000:8080 ...` yazsaydı, tarayıcı `localhost:8080`\'de "connection refused" görürdü: Jenkins container port EŞLEMESİ olmadan dışarıdan görünmez.',
        en: 'Final (the contrast) — if someone typed `docker run -p 3000:8080 ...`, the browser would show "connection refused" at `localhost:8080`: without the container port MAPPING, Jenkins is invisible from outside.',
      },
      positions: {
        docker: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 68, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'docker', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsfileHierarchyFilm = {
  type: 'video-scene',
  id: 'jenkinsfile-hierarchy-film',
  title: {
    tr: '🎬 Jenkinsfile Hiyerarşisi: pipeline → stages → stage → steps',
    en: '🎬 Jenkinsfile Hierarchy: pipeline → stages → stage → steps',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'pipeline', emoji: '🏭', label: { tr: 'pipeline {}', en: 'pipeline {}' }, color: '#0ea5e9' },
    { id: 'agent', emoji: '🖥️', label: { tr: 'agent any', en: 'agent any' }, color: '#f59e0b' },
    { id: 'build', emoji: '🔨', label: { tr: "stage('Build')", en: "stage('Build')" }, color: '#8b5cf6' },
    { id: 'test', emoji: '🧪', label: { tr: "stage('Test')", en: "stage('Test')" }, color: '#6366f1' },
    { id: 'deploy', emoji: '🚀', label: { tr: "stage('Deploy')", en: "stage('Deploy')" }, color: '#22c55e' },
    { id: 'post', emoji: '📮', label: { tr: 'post {}', en: 'post {}' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'SKIPPED Deploy', en: 'SKIPPED Deploy' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Her Jenkinsfile tek bir kök blokla başlar: `pipeline { ... }`. Bunun içindeki HER ŞEY bu tek blok altında yaşar.',
        en: 'Every Jenkinsfile starts with a single root block: `pipeline { ... }`. EVERYTHING inside it lives under this one block.',
      },
      code: { tr: `pipeline { ... }`, en: `pipeline { ... }` },
      positions: { pipeline: { x: 50, y: 50, scale: 1.2, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — `agent any` çalışacağı MAKİNEYİ seçer: pipeline hangi node üzerinde koşacağını bilmeden hiçbir stage başlayamaz.',
        en: 'Step 1 — `agent any` picks WHICH MACHINE it runs on: no stage can start until the pipeline knows which node it will execute on.',
      },
      code: { tr: `agent any`, en: `agent any` },
      positions: {
        pipeline: { x: 20, y: 40, scale: 0.9 },
        agent: { x: 52, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'pipeline', to: 'agent', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: "Adım 2 — `stages {}` içinde `stage('Build')` çalışır: `steps { sh 'npm install' }` bağımlılıkları kurar.",
        en: "Step 2 — inside `stages {}`, `stage('Build')` runs: `steps { sh 'npm install' }` installs dependencies.",
      },
      code: { tr: `stage('Build') { steps { sh 'npm install' } }`, en: `stage('Build') { steps { sh 'npm install' } }` },
      positions: {
        agent: { x: 18, y: 50, opacity: 0.5, scale: 0.85 },
        build: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'agent', to: 'build', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 3 — sırada `stage('Test')` var: `sh 'npm test'` çalışır. Build başarısızsa Jenkins BURADA durur, sıradaki stage hiç başlamaz.",
        en: "Step 3 — next is `stage('Test')`: `sh 'npm test'` runs. If Build fails, Jenkins stops RIGHT HERE — the next stage never starts.",
      },
      code: { tr: `stage('Test') { steps { sh 'npm test' } }`, en: `stage('Test') { steps { sh 'npm test' } }` },
      positions: {
        build: { x: 18, y: 50, opacity: 0.5, scale: 0.85 },
        test: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'build', to: 'test', color: '#6366f1' }],
    },
    {
      caption: {
        tr: "Adım 4 — Test yeşilse `stage('Deploy')` çalışır: sıra, HİYERARŞİ içindeki konuma göre kesindir, rastgele değildir.",
        en: "Step 4 — if Test is green, `stage('Deploy')` runs: order is fixed by position in the HIERARCHY, never random.",
      },
      code: { tr: `stage('Deploy') { steps { sh './scripts/deploy.sh' } }`, en: `stage('Deploy') { steps { sh './scripts/deploy.sh' } }` },
      positions: {
        test: { x: 18, y: 50, opacity: 0.5, scale: 0.85 },
        deploy: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'test', to: 'deploy', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım 5 — pipeline bitince `post {}` devreye girer: `always`/`success`/`failure` sonucun ne olduğuna göre farklı bloklar çalıştırır.',
        en: 'Step 5 — once the pipeline finishes, `post {}` runs: `always`/`success`/`failure` execute different blocks depending on the outcome.',
      },
      code: { tr: `post { always { junit '**/*.xml' } }`, en: `post { always { junit '**/*.xml' } }` },
      positions: {
        deploy: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        post: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'deploy', to: 'post', color: '#10b981' }],
    },
    {
      caption: {
        tr: "Final (kontrast) — `stage('Test')` başarısız olsaydı, `stage('Deploy')` hiç çalışmaz, konsolda SKIPPED olarak işaretlenirdi: hiyerarşi bir sözleşmedir, atlanan stage bir hata değil, tasarımın ta kendisidir.",
        en: "Final (the contrast) — had `stage('Test')` failed, `stage('Deploy')` would never run, marked SKIPPED in the console: the hierarchy is a contract — a skipped stage isn't a bug, it IS the design.",
      },
      positions: {
        pipeline: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'pipeline', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsCredentialsMaskingFilm = {
  type: 'video-scene',
  id: 'jenkins-credentials-masking-film',
  title: {
    tr: '🎬 Credentials Store: Secret Nasıl Şifrelenip Güvenle Enjekte Edilir',
    en: '🎬 Credentials Store: How a Secret Is Encrypted and Safely Injected',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'store', emoji: '🔐', label: { tr: 'Credentials Store', en: 'Credentials Store' }, color: '#0ea5e9' },
    { id: 'envblock', emoji: '📦', label: { tr: 'environment {}', en: 'environment {}' }, color: '#f59e0b' },
    { id: 'vars', emoji: '🔑', label: { tr: 'DB_CREDS_USR/PSW', en: 'DB_CREDS_USR/PSW' }, color: '#8b5cf6' },
    { id: 'step', emoji: '⚙️', label: { tr: 'sh step', en: 'sh step' }, color: '#6366f1' },
    { id: 'log', emoji: '📜', label: { tr: 'Console Log', en: 'Console Log' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Sızan Parola', en: 'Leaked Password' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Credentials Store, `db-id` adıyla kayıtlı bir veritabanı parolasını ŞİFRELİ olarak tutar — hiçbir Jenkinsfile parolayı düz metin olarak görmez.',
        en: 'The Credentials Store holds a database password registered as `db-id` in ENCRYPTED form — no Jenkinsfile ever sees it as plain text.',
      },
      code: { tr: `credentials('db-id')`, en: `credentials('db-id')` },
      positions: { store: { x: 18, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: "Adım 1 — `environment { DB_CREDS = credentials('db-id') }` bu şifreli kaydı pipeline'a bağlar; Jenkins otomatik olarak `DB_CREDS_USR` ve `DB_CREDS_PSW` değişkenlerini oluşturur.",
        en: "Step 1 — `environment { DB_CREDS = credentials('db-id') }` binds this encrypted record to the pipeline; Jenkins auto-creates `DB_CREDS_USR` and `DB_CREDS_PSW` variables.",
      },
      positions: {
        store: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        envblock: { x: 38, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'store', to: 'envblock' }],
    },
    {
      caption: {
        tr: 'Adım 2 — bu değişkenler pipeline\'ın çalışma anında ortam değişkeni olarak canlanır; henüz hiçbir yere yazılmadılar.',
        en: 'Step 2 — these variables come alive as environment variables at pipeline runtime; nothing has been written anywhere yet.',
      },
      positions: {
        envblock: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        vars: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'envblock', to: 'vars', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: "Adım 3 — bir stage `sh 'echo $DB_CREDS_PSW'` çalıştırır: bu komut ham parolayı stdout'a yazmaya ÇALIŞIR.",
        en: "Step 3 — a stage runs `sh 'echo $DB_CREDS_PSW'`: this command TRIES to write the raw password to stdout.",
      },
      code: { tr: `sh 'echo $DB_CREDS_PSW'`, en: `sh 'echo $DB_CREDS_PSW'` },
      positions: {
        vars: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        step: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'vars', to: 'step', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 4 — Jenkins çıktıyı console log'a YAZMADAN ÖNCE tarar: bilinen credential değeriyle eşleşen her alt dizi `****` ile değiştirilir.",
        en: 'Step 4 — Jenkins scans the output BEFORE writing it to the console log: any substring matching a known credential value is replaced with `****`.',
      },
      code: { tr: `**** (masked)`, en: `**** (masked)` },
      positions: {
        step: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        log: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'step', to: 'log', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — biri parolayı parçalara bölüp (`echo ${DB_CREDS_PSW:0:3}` gibi) yeniden oluşturmaya çalışsaydı, maskeleme bu parçaları YAKALAYAMAZ ve gerçek parola herkese açık bir Jenkins konsol logunda kalıcı olarak sızardı — üretimde yaşanmış gerçek olay tam olarak budur.',
        en: 'Final (the contrast) — if someone tried reconstructing the password from fragments (like `echo ${DB_CREDS_PSW:0:3}`), the masking CANNOT CATCH those pieces, and the real password would leak permanently into a publicly readable Jenkins console log — a real production incident happens exactly this way.',
      },
      positions: {
        store: { x: 14, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'store', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsPytestJmeterReportFilm = {
  type: 'video-scene',
  id: 'jenkins-pytest-jmeter-report-film',
  title: {
    tr: '🎬 pytest/JMeter Koşumundan Arşivlenen Rapora',
    en: '🎬 From a pytest/JMeter Run to an Archived Report',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'stage', emoji: '🧪', label: { tr: 'Test Stage', en: 'Test Stage' }, color: '#0ea5e9' },
    { id: 'pytest', emoji: '🐍', label: { tr: 'pytest', en: 'pytest' }, color: '#f59e0b' },
    { id: 'jmeter', emoji: '📈', label: { tr: 'JMeter', en: 'JMeter' }, color: '#8b5cf6' },
    { id: 'reportfile', emoji: '📄', label: { tr: 'report.html / junit.xml', en: 'report.html / junit.xml' }, color: '#6366f1' },
    { id: 'post', emoji: '📮', label: { tr: 'post { always }', en: 'post { always }' }, color: '#22c55e' },
    { id: 'slack', emoji: '📢', label: { tr: 'Slack', en: 'Slack' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Kayıp Rapor (post success)', en: 'Missing Report (post success)' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: "Bir Jenkins stage'i `pytest tests/api/ --html=reports/report.html --junitxml=reports/junit.xml` komutunu tetikler.",
        en: 'A Jenkins stage triggers `pytest tests/api/ --html=reports/report.html --junitxml=reports/junit.xml`.',
      },
      code: { tr: `pytest tests/api/ --html=reports/report.html --junitxml=reports/junit.xml`, en: `pytest tests/api/ --html=reports/report.html --junitxml=reports/junit.xml` },
      positions: { stage: { x: 18, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — pytest API testlerini koşar ve hem HTML hem JUnit XML formatında iki rapor üretir.',
        en: 'Step 1 — pytest runs the API tests and produces two reports: HTML and JUnit XML.',
      },
      positions: {
        stage: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        pytest: { x: 40, y: 40, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'stage', to: 'pytest' }],
    },
    {
      caption: {
        tr: "Adım 2 — paralel bir stage JMeter yük testini çalıştırır, kendi `.jtl`/HTML dashboard raporunu üretir.",
        en: "Step 2 — a parallel stage runs the JMeter load test, producing its own `.jtl`/HTML dashboard report.",
      },
      positions: {
        pytest: { x: 22, y: 40, opacity: 0.5, scale: 0.85 },
        jmeter: { x: 40, y: 62, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'stage', to: 'jmeter', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 3 — her iki araç da dosyalarını workspace içine yazar: `reportfile` artık somut bir kanıt haline geldi.",
        en: 'Step 3 — both tools write their files into the workspace: `reportfile` is now concrete evidence.',
      },
      positions: {
        pytest: { x: 24, y: 40, opacity: 0.4, scale: 0.8 },
        jmeter: { x: 24, y: 62, opacity: 0.4, scale: 0.8 },
        reportfile: { x: 54, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'pytest', to: 'reportfile', color: '#f59e0b' }, { from: 'jmeter', to: 'reportfile', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 4 — `post { always { junit ...; publishHTML(...) } }` bu raporları SONUÇ NE OLURSA OLSUN arşivler ve Jenkins UI'da yayınlar.",
        en: 'Step 4 — `post { always { junit ...; publishHTML(...) } }` archives these reports and publishes them in the Jenkins UI REGARDLESS OF THE OUTCOME.',
      },
      code: { tr: `post { always { junit 'reports/junit.xml'; publishHTML([...]) } }`, en: `post { always { junit 'reports/junit.xml'; publishHTML([...]) } }` },
      positions: {
        reportfile: { x: 26, y: 50, opacity: 0.5, scale: 0.85 },
        post: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'reportfile', to: 'post', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Adım 5 — test başarısızsa `post { failure { slackSend(...) } }` linkli bir uyarı gönderir — ekip raporu açmadan ÖNCE ne olduğunu bilir.",
        en: 'Step 5 — if the test fails, `post { failure { slackSend(...) } }` sends a linked alert — the team knows what happened BEFORE even opening the report.',
      },
      positions: {
        post: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        slack: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'post', to: 'slack', color: '#10b981' }],
    },
    {
      caption: {
        tr: "Final (kontrast) — arşivleme sadece `post { success {...} }` içinde olsaydı, tam da EN ÇOK ihtiyaç duyulan anda — testler BAŞARISIZ olduğunda — rapor asla yayınlanmazdı. Rapor 'her zaman', başarı 'bazen'.",
        en: "Final (the contrast) — if archiving lived only inside `post { success {...} }`, the report would NEVER be published exactly when it's needed most — when tests FAIL. The report is 'always'; success is 'sometimes'.",
      },
      positions: {
        stage: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'stage', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsPlaywrightDockerAgentFilm = {
  type: 'video-scene',
  id: 'jenkins-playwright-docker-agent-film',
  title: {
    tr: '🎬 Playwright Neden Jenkins\'te Docker Agent\'ında Koşmalı',
    en: '🎬 Why Playwright Should Run in a Docker Agent on Jenkins',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'bare', emoji: '🖥️', label: { tr: 'agent any (çıplak node)', en: 'agent any (bare node)' }, color: '#94a3b8' },
    { id: 'docker', emoji: '🐳', label: { tr: 'ms-playwright image', en: 'ms-playwright image' }, color: '#0ea5e9' },
    { id: 'browsers', emoji: '🌐', label: { tr: 'Chromium/Firefox/WebKit', en: 'Chromium/Firefox/WebKit' }, color: '#8b5cf6' },
    { id: 'runner', emoji: '🎭', label: { tr: 'npx playwright test', en: 'npx playwright test' }, color: '#6366f1' },
    { id: 'report', emoji: '📊', label: { tr: 'Playwright Report', en: 'Playwright Report' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'browser executable not found', en: 'browser executable not found' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: "`agent any` ile çıplak bir Linux node üzerinde Playwright testleri doğrudan çalıştırılmaya çalışılır.",
        en: '`agent any` tries to run Playwright tests directly on a bare Linux node.',
      },
      code: { tr: `agent any`, en: `agent any` },
      positions: { bare: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 (kontrast önce) — node üzerinde tarayıcı sürümü Playwright test runner sürümüyle DRIFT eder: "browser executable not found" hatası patlar.',
        en: 'Step 1 (contrast first) — the browser version on the node DRIFTS out of sync with the Playwright test runner version: a "browser executable not found" error explodes.',
      },
      positions: {
        bare: { x: 16, y: 40, opacity: 0.6, scale: 0.9 },
        ghost: { x: 48, y: 55, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'bare', to: 'ghost', color: '#ef4444' }],
    },
    {
      caption: {
        tr: "Adım 2 — çözüm: `agent { docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' } }` ile pipeline'ın kendisi bir konteynerde çalışır.",
        en: "Step 2 — the fix: `agent { docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' } }` makes the pipeline itself run inside a container.",
      },
      code: { tr: `agent { docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' } }`, en: `agent { docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' } }` },
      positions: {
        ghost: { x: 18, y: 55, opacity: 0.3, scale: 0.8 },
        docker: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'bare', to: 'docker', color: '#0ea5e9' }],
    },
    {
      caption: {
        tr: 'Adım 3 — bu image, test runner sürümüyle TAM EŞLEŞEN Chromium/Firefox/WebKit ikili dosyalarını zaten içinde barındırır.',
        en: 'Step 3 — this image already ships Chromium/Firefox/WebKit binaries that EXACTLY MATCH the test runner version.',
      },
      positions: {
        docker: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        browsers: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'docker', to: 'browsers', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 4 — `npx playwright test --reporter=html,junit` artık hiçbir kurulum derdi olmadan temiz çalışır.",
        en: 'Step 4 — `npx playwright test --reporter=html,junit` now runs cleanly with zero install friction.',
      },
      positions: {
        browsers: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        runner: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'browsers', to: 'runner', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Final — `post { always { publishHTML(...) } }` Playwright HTML raporunu ve ekran görüntülerini her koşumda AYNI ortamdan üretir: reproducibility güvenceye alınmış olur.',
        en: 'Final — `post { always { publishHTML(...) } }` produces the Playwright HTML report and screenshots from the SAME environment every run: reproducibility is guaranteed.',
      },
      positions: {
        runner: { x: 26, y: 50, opacity: 0.5, scale: 0.85 },
        report: { x: 54, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'runner', to: 'report', color: '#22c55e' }],
    },
  ],
}

const jenkinsSlackNotifyFilm = {
  type: 'video-scene',
  id: 'jenkins-slack-notify-film',
  title: {
    tr: '🎬 post{success/failure} Slack Webhook\'una Nasıl Akar',
    en: '🎬 How post{success/failure} Flows into a Slack Webhook',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'result', emoji: '🚦', label: { tr: 'Build Sonucu', en: 'Build Result' }, color: '#0ea5e9' },
    { id: 'success', emoji: '✅', label: { tr: 'post { success }', en: 'post { success }' }, color: '#22c55e' },
    { id: 'failure', emoji: '❌', label: { tr: 'post { failure }', en: 'post { failure }' }, color: '#ef4444' },
    { id: 'webhook', emoji: '📢', label: { tr: 'Slack Webhook', en: 'Slack Webhook' }, color: '#8b5cf6' },
    { id: 'channel', emoji: '💬', label: { tr: '#qa-alerts', en: '#qa-alerts' }, color: '#f59e0b' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Sessiz Log Dosyası', en: 'Silent Log File' }, color: '#64748b' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Pipeline biter ve bir sonuç hesaplanır: SUCCESS, FAILURE veya UNSTABLE.',
        en: 'The pipeline finishes and a result is computed: SUCCESS, FAILURE, or UNSTABLE.',
      },
      positions: { result: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: "Sonuç FAILURE ise `post { failure { slackSend(channel: '#qa-alerts', color: 'danger', ...) } }` dalı çalışır.",
        en: "If the result is FAILURE, the `post { failure { slackSend(channel: '#qa-alerts', color: 'danger', ...) } }` branch runs.",
      },
      code: { tr: `slackSend(channel: '#qa-alerts', color: 'danger', message: "❌ FAILED: ...")`, en: `slackSend(channel: '#qa-alerts', color: 'danger', message: "❌ FAILED: ...")` },
      positions: {
        result: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        failure: { x: 40, y: 60, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'result', to: 'failure', color: '#ef4444' }],
    },
    {
      caption: {
        tr: "SUCCESS ise `post { success { slackSend(channel: '#qa-results', color: 'good', ...) } }` dalı çalışır — mesaj içeriği ve renk farklıdır.",
        en: "If SUCCESS, the `post { success { slackSend(channel: '#qa-results', color: 'good', ...) } }` branch runs — different message content and color.",
      },
      positions: {
        result: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        success: { x: 40, y: 40, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'result', to: 'success', color: '#22c55e' }],
    },
    {
      caption: {
        tr: 'Adım — her iki dal da `slackSend` üzerinden Slack Webhook API\'sine bir mesaj gönderir; build URL\'i mesajın içine gömülür.',
        en: 'Step — both branches send a message to the Slack Webhook API via `slackSend`; the build URL is embedded in the message.',
      },
      positions: {
        failure: { x: 42, y: 60, opacity: 0.5, scale: 0.85 },
        success: { x: 42, y: 40, opacity: 0.5, scale: 0.85 },
        webhook: { x: 66, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'failure', to: 'webhook', color: '#8b5cf6' }, { from: 'success', to: 'webhook', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım — mesaj saniyeler içinde `#qa-alerts` kanalına düşer: build\'i kıran kişi henüz masasından kalkmadan konsol linkine tıklayabilir.',
        en: 'Step — the message lands in `#qa-alerts` within seconds: the person who broke the build can click the console link before they even leave their desk.',
      },
      positions: {
        webhook: { x: 30, y: 50, opacity: 0.5, scale: 0.85 },
        channel: { x: 58, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'webhook', to: 'channel', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Final (kontrast) — Slack olmasaydı, sonuç sadece Jenkins konsolunda oturan sessiz bir log dosyasında kalırdı; kimse aramadıkça görünmezdi ve ertesi sabah standup\'ta 3 ekstra merge zaten bloke olmuş olurdu.',
        en: "Final (the contrast) — without Slack, the result would just sit in a silent log file inside the Jenkins console; invisible until someone goes looking, and by next morning's standup, 3 extra merges would already be blocked.",
      },
      positions: {
        result: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'result', to: 'ghost', color: '#64748b' }],
    },
  ],
}

const jenkinsParallelStagesFilm = {
  type: 'video-scene',
  id: 'jenkins-parallel-stages-film',
  title: {
    tr: '🎬 parallel {}: İki Stage Aynı Anda Nasıl Koşar',
    en: '🎬 parallel {}: How Two Stages Run at the Same Time',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'parent', emoji: '🧪', label: { tr: "Run QA Tests", en: 'Run QA Tests' }, color: '#0ea5e9' },
    { id: 'chrome', emoji: '🌐', label: { tr: 'UI Tests - Chrome', en: 'UI Tests - Chrome' }, color: '#f59e0b' },
    { id: 'firefox', emoji: '🦊', label: { tr: 'UI Tests - Firefox', en: 'UI Tests - Firefox' }, color: '#8b5cf6' },
    { id: 'exec1', emoji: '⚙️', label: { tr: 'Executor 1', en: 'Executor 1' }, color: '#22c55e' },
    { id: 'exec2', emoji: '⚙️', label: { tr: 'Executor 2', en: 'Executor 2' }, color: '#22c55e' },
    { id: 'merged', emoji: '🔀', label: { tr: 'Birleşik Sonuç', en: 'Combined Result' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Sıralı Koşum (2x Süre)', en: 'Sequential Run (2x Time)' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: "`stage('Run QA Tests')` içinde bir `parallel {}` bloğu açılır — bu blok, altındaki her child stage'i AYNI ANDA başlatmak için tasarlanmıştır.",
        en: "Inside `stage('Run QA Tests')`, a `parallel {}` block opens — designed to start every child stage under it AT THE SAME TIME.",
      },
      code: { tr: `stage('Run QA Tests') { parallel { ... } }`, en: `stage('Run QA Tests') { parallel { ... } }` },
      positions: { parent: { x: 50, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: "Adım 1 — `stage('UI Tests - Chrome')` ve `stage('UI Tests - Firefox')` iki AYRI child stage olarak tanımlanır.",
        en: "Step 1 — `stage('UI Tests - Chrome')` and `stage('UI Tests - Firefox')` are defined as two SEPARATE child stages.",
      },
      positions: {
        parent: { x: 20, y: 50, opacity: 0.6, scale: 0.9 },
        chrome: { x: 50, y: 32, scale: 1.1, pulse: true },
        firefox: { x: 50, y: 68, scale: 1.1, pulse: true },
      },
      beams: [{ from: 'parent', to: 'chrome' }, { from: 'parent', to: 'firefox' }],
    },
    {
      caption: {
        tr: 'Adım 2 — her child stage kendi `agent` bloğunu tanımlarsa Jenkins Chrome branch\'ine Executor 1\'i, Firefox branch\'ine Executor 2\'yi ayırır. Tepedeki tek `agent any` ile bırakırsan iki branch AYNI agent\'ta ve aynı workspace\'te eşzamanlı koşar: süre yine kısalır, ama rapor dosyaları birbirinin üstüne yazabilir.',
        en: 'Step 2 — when each child stage declares its own `agent`, Jenkins allocates Executor 1 to the Chrome branch and Executor 2 to the Firefox branch. Leave only the top-level `agent any` and both branches run concurrently on the SAME agent and workspace: still faster, but their report files can overwrite each other.',
      },
      code: {
        tr: `stage('UI Tests - Chrome') {\n    agent { label 'linux' }   // bu branch'e ayrı executor\n    steps { ... }\n}`,
        en: `stage('UI Tests - Chrome') {\n    agent { label 'linux' }   // a separate executor for this branch\n    steps { ... }\n}`,
      },
      positions: {
        chrome: { x: 30, y: 32, opacity: 0.6, scale: 0.9 },
        firefox: { x: 30, y: 68, opacity: 0.6, scale: 0.9 },
        exec1: { x: 58, y: 32, scale: 1.15, pulse: true },
        exec2: { x: 58, y: 68, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'chrome', to: 'exec1', color: '#f59e0b' }, { from: 'firefox', to: 'exec2', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 3 — her iki branch de `npx playwright test --project=chromium` ve `--project=firefox` komutlarını AYNI ANDA, aynı wall-clock zamanda çalıştırır.',
        en: 'Step 3 — both branches run `npx playwright test --project=chromium` and `--project=firefox` SIMULTANEOUSLY, in the same wall-clock time.',
      },
      positions: {
        exec1: { x: 30, y: 32, opacity: 0.6, scale: 0.9 },
        exec2: { x: 30, y: 68, opacity: 0.6, scale: 0.9 },
        merged: { x: 62, y: 50, scale: 0.9, opacity: 0.4 },
      },
      beams: [{ from: 'exec1', to: 'merged', color: '#22c55e' }, { from: 'exec2', to: 'merged', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Adım 4 — iki branch de bittiğinde, `parallel {}` bloğu sonuçları TEK bir parent stage kararına toplar: her ikisi de geçtiyse stage geçer.",
        en: "Step 4 — once both branches finish, the `parallel {}` block combines the results into ONE parent-stage decision: if both pass, the stage passes.",
      },
      positions: {
        merged: { x: 55, y: 50, scale: 1.25, pulse: true },
      },
    },
    {
      caption: {
        tr: "Final (kontrast) — `parallel {}` olmadan Firefox branch'i, Chrome TAMAMEN bitene kadar beklerdi; toplam pipeline süresi neredeyse İKİYE katlanırdı. `parallel {}` bu bekleyişi ortadan kaldırır.",
        en: "Final (the contrast) — without `parallel {}`, the Firefox branch would wait until Chrome FULLY finished; total pipeline duration would nearly DOUBLE. `parallel {}` eliminates that wait.",
      },
      positions: {
        parent: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'parent', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsPrToProdFilm = {
  type: 'video-scene',
  id: 'jenkins-pr-to-prod-film',
  title: {
    tr: '🎬 Bir PR Merge\'ünden Production Deploy\'a Tam Pipeline Akışı',
    en: '🎬 The Full Pipeline Flow from PR Merge to Production Deploy',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'pr', emoji: '🔀', label: { tr: 'Pull Request', en: 'Pull Request' }, color: '#0ea5e9' },
    { id: 'jenkins', emoji: '🔧', label: { tr: 'Jenkins Pipeline', en: 'Jenkins Pipeline' }, color: '#8b5cf6' },
    { id: 'tests', emoji: '🧪', label: { tr: 'Unit/API/UI Testleri', en: 'Unit/API/UI Tests' }, color: '#6366f1' },
    { id: 'gate', emoji: '🚦', label: { tr: 'Quality Gate', en: 'Quality Gate' }, color: '#f59e0b' },
    { id: 'merge', emoji: '✅', label: { tr: 'Merge Kararı', en: 'Merge Decision' }, color: '#22c55e' },
    { id: 'prod', emoji: '🚀', label: { tr: 'Production Deploy', en: 'Production Deploy' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Bloke PR', en: 'Blocked PR' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Bir Pull Request açılır veya güncellenir: bu, tam pipeline zincirinin ilk halkasıdır.',
        en: 'A Pull Request is opened or updated: this is the first link in the full pipeline chain.',
      },
      positions: { pr: { x: 16, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — Jenkins pipeline checkout ve build stage\'lerini otomatik çalıştırır; hiç kimse "test ettim" demez, Jenkins bunu kanıtlar.',
        en: 'Step 1 — the Jenkins pipeline automatically runs checkout and build stages; nobody just says "I tested it" — Jenkins proves it.',
      },
      positions: {
        pr: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        jenkins: { x: 38, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'pr', to: 'jenkins' }],
    },
    {
      caption: {
        tr: 'Adım 2 — Unit/API/UI test stage\'leri koşar ve her biri kendi raporunu üretir.',
        en: 'Step 2 — Unit/API/UI test stages run and each produces its own report.',
      },
      positions: {
        jenkins: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        tests: { x: 46, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'jenkins', to: 'tests', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: "Adım 3 — bir Quality Gate bu raporları değerlendirir: coverage eşiği, geçen/kalan test sayısı gibi kriterler kontrol edilir.",
        en: 'Step 3 — a Quality Gate evaluates these reports: criteria like coverage threshold and pass/fail counts are checked.',
      },
      positions: {
        tests: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        gate: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'tests', to: 'gate', color: '#6366f1' }],
    },
    {
      caption: {
        tr: 'Adım 4 — gate geçilirse merge kararı ONAYLANIR ve kod main branch\'ine birleşir.',
        en: 'Step 4 — if the gate passes, the merge decision is APPROVED and the code merges into the main branch.',
      },
      positions: {
        gate: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        merge: { x: 50, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'gate', to: 'merge', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: "Adım 5 — main'e onaylı merge, ayrı bir pipeline koşumunu tetikler: bu koşum production deploy stage'ine kadar ilerler.",
        en: 'Step 5 — an approved merge into main triggers a separate pipeline run: this run proceeds all the way to the production deploy stage.',
      },
      positions: {
        merge: { x: 26, y: 50, opacity: 0.5, scale: 0.85 },
        prod: { x: 54, y: 50, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'merge', to: 'prod', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Final (kontrast) — Quality Gate geçilmeseydi, PR BLOKE kalırdı: merge butonu devre dışı bırakılır ve rapor/log linki doğrudan PR yorumuna yazılır — kod sessizce main'e sızmaz.",
        en: "Final (the contrast) — had the Quality Gate failed, the PR would stay BLOCKED: the merge button is disabled and the report/log link is posted directly on the PR — code never quietly leaks into main.",
      },
      positions: {
        pr: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'pr', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsPluginEcosystemFilm = {
  type: 'video-scene',
  id: 'jenkins-plugin-ecosystem-film',
  title: {
    tr: '🎬 Jenkins Plugin Ekosistemi: Core Aslında Ne Kadar İnce Bir Kabuk',
    en: '🎬 The Jenkins Plugin Ecosystem: How Thin the Core Really Is',
  },
  xpReward: 12,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'core', emoji: '🔧', label: { tr: 'Jenkins Core', en: 'Jenkins Core' }, color: '#0ea5e9' },
    { id: 'pipelinePlugin', emoji: '📜', label: { tr: 'Pipeline Plugin', en: 'Pipeline Plugin' }, color: '#f59e0b' },
    { id: 'blueOcean', emoji: '🌊', label: { tr: 'Blue Ocean', en: 'Blue Ocean' }, color: '#8b5cf6' },
    { id: 'credBinding', emoji: '🔐', label: { tr: 'Credentials Binding', en: 'Credentials Binding' }, color: '#6366f1' },
    { id: 'dockerPlugin', emoji: '🐳', label: { tr: 'Docker Plugin', en: 'Docker Plugin' }, color: '#22c55e' },
    { id: 'slackPlugin', emoji: '📢', label: { tr: 'Slack Plugin', en: 'Slack Plugin' }, color: '#10b981' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Eksik Plugin: Parse Hatası', en: 'Missing Plugin: Parse Error' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: "Jenkins Core tek başına şaşırtıcı derecede sade bir şeydir: bir job zamanlayıcı ve bir shell komut çalıştırıcı. Gerçek gücü 1800+ plugin'den gelir.",
        en: 'Jenkins Core alone is surprisingly plain: a job scheduler and a shell command runner. Its real power comes from 1800+ plugins.',
      },
      positions: { core: { x: 20, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: "Adım 1 — `pipeline { }` sözdiziminin KENDİSİ bile bir plugin'dir: Pipeline Plugin olmadan Jenkinsfile'daki `stages`/`stage`/`steps` DSL'i hiç var olmazdı.",
        en: 'Step 1 — the `pipeline { }` syntax ITSELF is a plugin: without the Pipeline Plugin, the `stages`/`stage`/`steps` DSL in your Jenkinsfile would not exist at all.',
      },
      positions: {
        core: { x: 14, y: 50, opacity: 0.5, scale: 0.85 },
        pipelinePlugin: { x: 40, y: 40, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'core', to: 'pipelinePlugin' }],
    },
    {
      caption: {
        tr: "Adım 2 — Blue Ocean, o aynı Jenkinsfile'ı ekip için görsel bir grafik haline getirir: hangi stage'in nerede takıldığı tek bakışta görünür.",
        en: 'Step 2 — Blue Ocean renders that same Jenkinsfile as a visual graph for the team: which stage got stuck where is visible at a glance.',
      },
      positions: {
        pipelinePlugin: { x: 30, y: 40, opacity: 0.6, scale: 0.9 },
        blueOcean: { x: 56, y: 30, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'pipelinePlugin', to: 'blueOcean', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: "Adım 3 — Credentials Binding, `credentials('db-id')` fonksiyonunun VAR OLMASINI sağlayan plugin'dir; secret enjeksiyonu bu plugin sayesinde çalışır.",
        en: "Step 3 — Credentials Binding is the plugin that makes the `credentials('db-id')` function EXIST at all; secret injection works because of this plugin.",
      },
      positions: {
        core: { x: 16, y: 60, opacity: 0.5, scale: 0.85 },
        credBinding: { x: 42, y: 68, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'core', to: 'credBinding', color: '#6366f1' }],
    },
    {
      caption: {
        tr: "Adım 4 — Docker Plugin, `agent { docker { image '...' } }` bloğunu mümkün kılar: agent'lar isteğe bağlı konteynerlerde ayağa kalkar.",
        en: "Step 4 — the Docker Plugin makes `agent { docker { image '...' } }` possible: agents spin up in containers on demand.",
      },
      positions: {
        credBinding: { x: 30, y: 68, opacity: 0.5, scale: 0.85 },
        dockerPlugin: { x: 58, y: 60, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'credBinding', to: 'dockerPlugin', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Adım 5 — Slack Plugin, `post { }` bloğundaki sonucu gerçek zamanlı bir bildirime çevirir: eksiksiz zincir artık bir ekosistem oldu.",
        en: 'Step 5 — the Slack Plugin turns the `post { }` result into a real-time notification: the complete chain has become an ecosystem.',
      },
      positions: {
        dockerPlugin: { x: 40, y: 60, opacity: 0.5, scale: 0.85 },
        slackPlugin: { x: 66, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'dockerPlugin', to: 'slackPlugin', color: '#10b981' }],
    },
    {
      caption: {
        tr: "Final (kontrast) — Credentials Binding kurulu olmasaydı, `credentials('db-id')` diye bir fonksiyon Jenkins için hiç var olmazdı ve Jenkinsfile ÇALIŞMADAN ÖNCE parse hatasıyla kırılırdı. 'Core Jenkins', 1800+ plugin etrafındaki ince bir kabuktan ibarettir.",
        en: "Final (the contrast) — without Credentials Binding installed, `credentials('db-id')` would not exist as a function for Jenkins at all, and the Jenkinsfile would break with a parse error BEFORE it even ran. 'Core Jenkins' is just a thin shell around 1800+ plugins.",
      },
      positions: {
        core: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'core', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

const jenkinsInterviewBuildLifecycleFilm = {
  type: 'video-scene',
  id: 'jenkins-interview-build-lifecycle-film',
  title: {
    tr: '🎬 Mülakat Klasiği: Bir Build Queue\'dan Executor\'a Nasıl Geçer',
    en: '🎬 Interview Classic: How a Build Moves from the Queue to an Executor',
  },
  xpReward: 13,
  sceneDurationMs: 3400,
  stageHeight: 260,
  actors: [
    { id: 'queue', emoji: '🕒', label: { tr: 'Build Queue', en: 'Build Queue' }, color: '#0ea5e9' },
    { id: 'executor', emoji: '⚙️', label: { tr: 'Executor / Agent', en: 'Executor / Agent' }, color: '#f59e0b' },
    { id: 'workspace', emoji: '📁', label: { tr: 'Workspace', en: 'Workspace' }, color: '#8b5cf6' },
    { id: 'run', emoji: '🔧', label: { tr: 'Pipeline Koşumu', en: 'Pipeline Run' }, color: '#6366f1' },
    { id: 'cleanup', emoji: '🧹', label: { tr: 'post / cleanup', en: 'post / cleanup' }, color: '#22c55e' },
    { id: 'ghost', emoji: '👻', label: { tr: 'Kuyrukta Sıkışmış Build', en: 'Build Stuck in Queue' }, color: '#ef4444' },
  ],
  scenes: [
    {
      caption: {
        tr: 'Mülakatta sık sorulan soru: "Build\'im Jenkins UI\'da BAŞLAMIYOR, neden?" Cevap, pipeline sözdiziminde değil, bu yaşam döngüsünde saklı.',
        en: 'A common interview question: "My build is NOT STARTING in the Jenkins UI, why?" The answer isn\'t in pipeline syntax — it\'s in this lifecycle.',
      },
      positions: { queue: { x: 18, y: 50, scale: 1.15, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 1 — webhook veya manuel tetikleme, build isteğini Jenkins Build Queue\'suna KOYAR; bu an henüz "koşuyor" değil, sadece "bekliyor" demektir.',
        en: 'Step 1 — a webhook or manual trigger PLACES the build request into the Jenkins Build Queue; at this point it is only "waiting," not yet "running."',
      },
      positions: { queue: { x: 30, y: 50, scale: 1.2, pulse: true } },
    },
    {
      caption: {
        tr: 'Adım 2 — Jenkins, gerekli label\'a (örn. `docker`, `linux`) sahip BOŞ bir executor/agent arar.',
        en: 'Step 2 — Jenkins looks for a FREE executor/agent that matches the required label (e.g. `docker`, `linux`).',
      },
      positions: {
        queue: { x: 18, y: 50, opacity: 0.5, scale: 0.85 },
        executor: { x: 44, y: 50, scale: 1.15, pulse: true },
      },
      beams: [{ from: 'queue', to: 'executor', color: '#f59e0b' }],
    },
    {
      caption: {
        tr: 'Adım 3 — uygun bir executor bulununca, o executor kendine ait bir Workspace dizini ayırır ve kaynak kodu oraya checkout eder.',
        en: 'Step 3 — once a matching executor is found, it allocates its own Workspace directory and checks out the source code there.',
      },
      positions: {
        executor: { x: 20, y: 50, opacity: 0.5, scale: 0.85 },
        workspace: { x: 46, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'executor', to: 'workspace', color: '#8b5cf6' }],
    },
    {
      caption: {
        tr: 'Adım 4 — pipeline stage\'leri bu Workspace İÇİNDE çalışır; her `sh`/`pytest`/`npm` komutu bu dizine göre konumlanır.',
        en: 'Step 4 — the pipeline stages run INSIDE this Workspace; every `sh`/`pytest`/`npm` command is positioned relative to this directory.',
      },
      positions: {
        workspace: { x: 22, y: 50, opacity: 0.5, scale: 0.85 },
        run: { x: 48, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'workspace', to: 'run', color: '#6366f1' }],
    },
    {
      caption: {
        tr: "Adım 5 — pipeline biterken `post {}` (always/success/failure) çalışır, artifact'ler arşivlenir; SONRA executor serbest bırakılır ve kuyruktaki bir sonraki build'e geçer.",
        en: 'Step 5 — as the pipeline finishes, `post {}` (always/success/failure) runs, artifacts are archived; THEN the executor is released and moves to the next queued build.',
      },
      positions: {
        run: { x: 24, y: 50, opacity: 0.5, scale: 0.85 },
        cleanup: { x: 52, y: 50, scale: 1.2, pulse: true },
      },
      beams: [{ from: 'run', to: 'cleanup', color: '#22c55e' }],
    },
    {
      caption: {
        tr: "Final (kontrast/mülakat cevabı) — TÜM executor'lar meşgulse, yeni build KUYRUKTA SIKIŞIR: bu bir pipeline hatası değil, agent/executor KAPASİTE sorunudur. Mülakatta doğru cevap tam olarak budur.",
        en: "Final (the contrast / the interview answer) — if ALL executors are busy, the new build gets STUCK IN THE QUEUE: this is not a pipeline bug, it's an agent/executor CAPACITY issue. That is precisely the correct interview answer.",
      },
      positions: {
        queue: { x: 16, y: 30, scale: 0.9 },
        ghost: { x: 70, y: 55, scale: 1.25, pulse: true },
      },
      beams: [{ from: 'queue', to: 'ghost', color: '#ef4444' }],
    },
  ],
}

export const jenkinsData = {
  // CP8 sekme atomikleştirme (2026-07-06): 8 mega-sekme → 11 atomik sekme.
  // Eski [2] "Pipeline Basics" 2'ye (First Jenkinsfile / Environment &
  // Credentials), eski [3] "QA Tool Integration" 3'e (pytest & JMeter /
  // Playwright / Slack & QA Reporting) bölündü; diğer sekmeler aynı index'te
  // kaldı. Eski localStorage ilerlemesi bu haritayla yeni düzene çevrilir —
  // TopicPage.jsx'teki migrateTabProgress bunu okur (Docker CP3 / Git CP6
  // emsali, TopicPage'e dokunulmadı).
  progressMigration: {
    version: 2,
    tabMap: {
      0: [0],        // Introduction → Introduction
      1: [1],        // Installation → Installation
      2: [2, 3],     // Pipeline Basics → First Jenkinsfile / Environment & Credentials
      3: [4, 5, 6],  // QA Tool Integration → pytest & JMeter / Playwright / Slack & QA Reporting
      4: [7],        // Advanced → Advanced
      5: [8],        // Real World → Real World
      6: [9],        // Ecosystem → Ecosystem
      7: [10],       // Interview Q&A → Interview Q&A
    },
  },
  // ══════════════════════════════════════════════════════════════
  // ENGLISH VERSION
  // ══════════════════════════════════════════════════════════════
  en: {
    hero: {
      title: '🔧 Jenkins CI/CD',
      subtitle: 'Continuous Integration & Continuous Delivery',
      intro: 'Master Jenkins from zero to interview level. Automate your builds, run tests on every commit, integrate with JMeter/Selenium/Playwright, and deliver software faster and with confidence.',
    },
    seoAnswer: 'Jenkins is an open-source CI/CD (Continuous Integration/Continuous Delivery) tool that automates the build, test and deploy steps of software development. A pipeline defined in a Jenkinsfile can automatically run Selenium, Playwright or pytest tests on every commit and report the result back to the team. For a QA engineer, its most common use is running the test suite automatically on every pull request to catch regressions before they get merged.',
    tabs: ['🎯 Introduction', '⚙️ Installation', '🔁 First Jenkinsfile', '🔐 Environment & Credentials', '🧪 pytest & JMeter', '🎭 Playwright', '📢 Slack & QA Reporting', '🚀 Advanced', '🛠️ Real World', '🔗 Ecosystem', '💼 Interview Q&A'],
    sections: [
      // ── SECTION 0: INTRODUCTION ────────────────────────────────────────────
      {
        title: '🎯 What is Jenkins & CI/CD?',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🤖',
            content: "Jenkins is like a tireless robot assistant on your team: every time a developer pushes code, it automatically builds it, runs every test, and tells you if something broke — without anyone pressing a button, 24/7, never skipping a step. So why not just trust developers to run the build and tests themselves before pushing? Because under deadline pressure, manual steps are the first thing people skip — and 'it worked on my machine' is unverifiable once ten developers each have a slightly different local setup. It's the same reason a Java team adds a build server instead of trusting every engineer to run `mvn verify` honestly before every commit: automation removes the option to skip the step. The real cost shows up in production — a single commit that 'probably' passed tests, merged without Jenkins actually running them, is exactly how a silent regression reaches your customers.",
          },
          {
            type: 'text',
            content: 'In modern software development, dozens of developers push code multiple times a day. Without automation, someone has to manually build, test, and deploy — slow, error-prone, and expensive. Jenkins solves this with CI/CD (Continuous Integration / Continuous Delivery).',
          },
          { type: 'heading', text: 'Continuous Integration (CI)' },
          {
            type: 'text',
            content: 'CI means every code push triggers an automatic pipeline: build → test → report. The goal is to catch bugs within minutes of committing, not days later. If tests pass, the code is considered "integrated." If they fail, the developer is immediately notified.',
          },
          { type: 'heading', text: 'Continuous Delivery / Deployment (CD)' },
          {
            type: 'text',
            content: 'CD extends CI: after tests pass, code is automatically deployed to staging (Continuous Delivery — needs human approval for prod) or directly to production (Continuous Deployment — fully automatic). In QA, this means your test suite always runs against the latest code.',
          },
          {
            type: 'visual',
            variant: 'flow',
            title: 'CI/CD Pipeline Flow',
            steps: [
              { num: '1', label: 'Code Push', desc: 'Developer commits' },
              { num: '2', label: 'Build', desc: 'Compile / install deps' },
              { num: '3', label: 'Unit Tests', desc: 'Fast feedback' },
              { num: '4', label: 'Integration', desc: 'API + DB checks' },
              { num: '5', label: 'Staging Deploy', desc: 'Auto deploy' },
              { num: '6', label: 'E2E Tests', desc: 'Selenium/Playwright' },
              { num: '7', label: 'Prod Deploy', desc: 'Manual gate' },
            ],
          },
          {
            type: 'grid',
            cols: 3,
            items: [
              { icon: '🆓', label: 'Free & Open Source', desc: 'Apache License 2.0 — no licensing fees, ever.' },
              { icon: '🔌', label: '1800+ Plugins', desc: 'GitHub, Slack, Docker, Kubernetes, Allure, and more.' },
              { icon: '🌐', label: 'Distributed Builds', desc: 'Run tests across multiple agents in parallel.' },
              { icon: '📊', label: 'Rich Reporting', desc: 'Publish JUnit, HTML, Allure, Cobertura reports.' },
              { icon: '🔗', label: 'Any VCS', desc: 'Git, SVN, Mercurial — all version control systems.' },
              { icon: '🐳', label: 'Docker Native', desc: 'Run builds inside Docker containers for isolation.' },
            ],
          },
          { type: 'heading', text: 'Jenkins vs Alternatives' },
          {
            type: 'table',
            headers: ['Tool', 'Hosting', 'Free', 'Plugins', 'Learning Curve', 'Best For'],
            rows: [
              ['Jenkins', 'Self-hosted', '✅ Yes', '1800+', '⭐⭐⭐ High', 'Enterprise, custom pipelines'],
              ['GitHub Actions', 'Cloud', '✅ (limits)', '200+', '⭐ Low', 'GitHub-based projects'],
              ['GitLab CI', 'Cloud / Self', '✅ Yes', '100+', '⭐⭐ Medium', 'GitLab teams'],
              ['CircleCI', 'Cloud', '❌ Paid', '150+', '⭐ Low', 'Fast cloud CI'],
              ['TeamCity', 'Self / Cloud', '❌ Paid', '300+', '⭐⭐ Medium', 'JetBrains ecosystem'],
              ['Azure DevOps', 'Cloud', '❌ Paid', '800+', '⭐⭐ Medium', 'Microsoft/Azure shops'],
            ],
          },
          { type: 'heading', text: 'Real-World Use Cases for QA Engineers' },
          {
            type: 'list',
            icon: '🔹',
            items: [
              'Run JMeter load tests automatically after every deployment',
              'Execute Selenium/Playwright regression suite on every pull request',
              'Run pytest API tests against staging environment after each build',
              'Generate and archive Allure/HTML reports for every test run',
              'Send Slack notifications when tests fail with links to reports',
              'Enforce code quality gates — block merge if test coverage drops',
              'Schedule nightly smoke tests on multiple browsers/environments',
            ],
          },
          ...jenkinsIntroInteractiveBlocks,
          jenkinsCicdFlowFilm,
          jenkinsFaqBlock,
          {
            type: 'quiz',
            question: 'What does "Continuous Integration" primarily mean?',
            options: [
              { id: 'a', text: 'Deploying code to production automatically' },
              { id: 'b', text: 'Automatically building and testing code on every commit' },
              { id: 'c', text: 'Integrating with external APIs' },
              { id: 'd', text: 'Running tests manually every week' },
            ],
            correct: 'b',
            explanation: 'CI means every code commit triggers an automatic build + test cycle, catching bugs immediately. CD (Continuous Delivery/Deployment) handles the deployment part.',
          
        retryQuestion: {
      "question": "Which of the following best describes the purpose of 'Continuous Integration' in a DevOps workflow?",
      "options": [
            {
                  "id": "a",
                  "text": "Continuous deployment of services to the production environment"
            },
            {
                  "id": "b",
                  "text": "Merging development branches to a main repository and verifying them with automated tests"
            },
            {
                  "id": "c",
                  "text": "Using automated scripts to synchronize cloud database schemas"
            },
            {
                  "id": "d",
                  "text": "Manual approval processes for code review before merging"
            }
      ],
      "correct": "b",
      "explanation": "Continuous Integration focuses on the frequent integration of code changes into a shared repository, which are then validated by an automated build and test suite to detect integration errors early."
}

},
        ],
      },

      // ── SECTION 1: INSTALLATION ────────────────────────────────────────────
      {
        title: '⚙️ Jenkins Installation',
        blocks: [
          {
            type: 'simple-box',
            emoji: '📦',
            content: "Installing Jenkins is like setting up a dedicated workspace for your robot assistant — you build it once, and it runs all your automation from that point forward. Three options: install on your OS, run via Docker (fastest), or use the cloud. So why does the Docker route get recommended as 'fastest' instead of a native OS install? Because a native install entangles Jenkins with your machine's Java version, system packages, and file permissions — exactly the dependency-drift problem Docker images solve by bundling everything Jenkins needs into one disposable, reproducible unit, the same way a Maven `pom.xml` pins exact dependency versions instead of trusting whatever JARs happen to be on a developer's classpath. The QA-relevant risk: a Jenkins instance installed directly on a shared server tends to accumulate undocumented plugin versions and OS patches over months, until nobody can reproduce the exact environment that a 'passing' pipeline ran in six months ago.",
          },
          { type: 'heading', text: 'Prerequisites' },
          {
            type: 'list',
            icon: '✅',
            items: [
              'Java 17 or Java 21 LTS — Jenkins is a Java application',
              'Minimum 1 GB RAM (2 GB+ recommended for real projects)',
              'At least 10 GB disk space for builds and artifacts',
              'Port 8080 available (Jenkins default port)',
            ],
          },
          {
            type: 'code',
            language: 'bash',
            label: 'Check Java version',
            code: `java -version
# Expected output: openjdk version "17.0.9" 2023-10-17
# If not installed, download from: https://adoptium.net/`,
          },
          jenkinsJavaVersionStep,
          { type: 'heading', text: 'Option 1: Install on Windows' },
          {
            type: 'installation',
            steps: [
              {
                cmd: '# Step 1: Download Jenkins .msi installer',
                explanation: 'Go to jenkins.io → Download → LTS (Long Term Support) → Windows. Download the .msi file (e.g., jenkins-2.440.3.msi).',
              },
              {
                cmd: '# Step 2: Run the .msi installer as Administrator',
                explanation: 'Double-click the .msi file. The installer creates a Windows Service automatically. Default install: C:\\Program Files\\Jenkins\\',
              },
              {
                cmd: '# Step 3: Open browser → http://localhost:8080',
                explanation: 'Jenkins shows the "Getting Started" wizard on first launch.',
              },
              {
                cmd: 'type "C:\\ProgramData\\Jenkins\\.jenkins\\secrets\\initialAdminPassword"',
                explanation: 'Get the initial admin password from this file. Paste it into the Jenkins web setup.',
              },
              {
                cmd: '# Step 4: Install suggested plugins (2-5 min)',
                explanation: 'Click "Install suggested plugins". Wait for all plugins to install.',
              },
              {
                cmd: '# Step 5: Create admin user → Save and Finish',
                explanation: 'Fill username, password, email. Click "Save and Finish". Jenkins is ready!',
              },
            ],
          },
          { type: 'heading', text: 'Option 2: Install on Linux (Ubuntu/Debian)' },
          {
            type: 'installation',
            steps: [
              {
                cmd: 'sudo apt update && sudo apt install -y fontconfig openjdk-21-jre',
                explanation: 'Install Java 21 (required by Jenkins). fontconfig is needed for rendering reports.',
              },
              {
                cmd: 'sudo wget -O /usr/share/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key',
                explanation: 'Download and add the Jenkins GPG key for package verification.',
              },
              {
                cmd: 'echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list',
                explanation: 'Add the Jenkins repository to apt sources.',
              },
              {
                cmd: 'sudo apt update && sudo apt install -y jenkins',
                explanation: 'Install Jenkins from the official repository.',
              },
              {
                cmd: 'sudo systemctl start jenkins && sudo systemctl enable jenkins',
                explanation: 'Start Jenkins and enable it to auto-start on boot.',
              },
              {
                cmd: 'sudo cat /var/lib/jenkins/secrets/initialAdminPassword',
                explanation: 'Get the initial admin password for the web setup at http://localhost:8080.',
              },
            ],
          },
          { type: 'heading', text: 'Option 3: Run with Docker (Fastest — Recommended for Beginners)' },
          {
            type: 'code',
            language: 'bash',
            label: 'Jenkins with Docker',
            code: `# Pull the official Jenkins LTS image
docker pull jenkins/jenkins:lts

# Run Jenkins container
docker run -d \\
  --name jenkins \\
  -p 8080:8080 \\                           # Web UI port
  -p 50000:50000 \\                         # Agent communication port
  -v jenkins_home:/var/jenkins_home \\      # Persist data between restarts
  jenkins/jenkins:lts

# Get initial admin password
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword

# Open in browser: http://localhost:8080`,
          },
          {
            type: 'tip',
            content: 'The Docker method is the fastest way to start. Data persists in the jenkins_home volume even if you restart. Perfect for learning and small teams.',
          },
          { type: 'heading', text: 'Essential Plugins to Install' },
          {
            type: 'grid',
            cols: 2,
            items: [
              { icon: '🔗', label: 'Git Plugin', desc: 'Connect to GitHub, GitLab, Bitbucket repositories.' },
              { icon: '🔁', label: 'Pipeline Plugin', desc: 'Write Jenkinsfile — the core of modern Jenkins.' },
              { icon: '📊', label: 'HTML Publisher', desc: 'Publish test reports (Allure, Extent Reports, etc.).' },
              { icon: '💬', label: 'Slack Notification', desc: 'Send build status to Slack channels.' },
              { icon: '🐳', label: 'Docker Pipeline', desc: 'Use Docker containers as build agents.' },
              { icon: '📧', label: 'Email Extension', desc: 'Send detailed HTML emails on build failure.' },
            ],
          },
          ...jenkinsInstallationInteractiveBlocks,
          jenkinsFirstJobSetupFilm,
          {
            type: 'quiz',
            question: 'What is the default port for Jenkins web interface?',
            options: [
              { id: 'a', text: '3000' },
              { id: 'b', text: '8080' },
              { id: 'c', text: '443' },
              { id: 'd', text: '9090' },
            ],
            correct: 'b',
            explanation: 'Jenkins runs on port 8080 by default. Port 50000 is for agent-to-controller communication. Both can be changed in Jenkins configuration.',
          
        retryQuestion: {
      "question": "If you are setting up a local Jenkins server, which port is traditionally accessed to reach the dashboard interface?",
      "options": [
            {
                  "id": "a",
                  "text": "80"
            },
            {
                  "id": "b",
                  "text": "8080"
            },
            {
                  "id": "c",
                  "text": "22"
            },
            {
                  "id": "d",
                  "text": "8443"
            }
      ],
      "correct": "b",
      "explanation": "By default, Jenkins is configured to listen on port 8080 for HTTP traffic. While this can be modified during installation or in the configuration file, 8080 is the standard port used."
    }
  },
  {
    type: 'visual',
    variant: 'boxes',
    title: { tr: 'Jenkins Dağıtık Derleme Mimarisi (Master-Agent)', en: 'Jenkins Distributed Build Architecture (Master-Agent)' },
    items: [
      { icon: '🖥️', label: { tr: 'Jenkins Controller (Master)', en: 'Jenkins Controller (Master)' }, desc: { tr: 'İşleri planlar, UI sunar ve konfigürasyonu yönetir.', en: 'Schedules builds, serves UI, and manages configuration.' }, highlight: true },
      { arrow: true },
      { icon: '🐳', label: { tr: 'Agent Node A (Chrome)', en: 'Agent Node A (Chrome)' }, desc: { tr: 'UI testlerini koşan izole test makinesi', en: 'Isolated agent running UI tests on Chrome' } },
      { icon: '🐳', label: { tr: 'Agent Node B (Firefox)', en: 'Agent Node B (Firefox)' }, desc: { tr: 'Paralel koşan Firefox test makinesi', en: 'Isolated agent running Firefox tests' } }
    ],
    note: { tr: 'Tüm testler ve derlemeler Controller üzerinde değil, Agent makineleri üzerinde koşturularak yük dağıtılır.', en: 'All heavy compilation and test execution runs on Agent nodes to prevent overloading the Controller.' }
  }
],
},

      // ── SECTION 2: PIPELINE ────────────────────────────────────────────────
      {
        title: '🔁 First Jenkinsfile',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🏭',
            content: "A Jenkins Pipeline is a factory assembly line: each 'stage' is a workstation (Build, Test, Deploy), items move through in order, and if one station fails, the whole line stops and the team is alerted. You write this assembly line as code, in a file called Jenkinsfile. So why write the pipeline as code instead of clicking through a UI to configure jobs (the old 'Freestyle Job' approach)? Because a UI-configured job lives only on the Jenkins server — nobody reviews it, nobody versions it, and it silently diverges from what the team thinks is running. A Jenkinsfile, by contrast, sits in the same repo as the source code and goes through the same pull-request review as any Java class change. That difference is exactly why a 'pipeline as code' incident is rare but a 'someone clicked a checkbox in the Jenkins UI six months ago and nobody remembers why' incident is common.",
          },
          { type: 'heading', text: 'Freestyle Job vs Declarative Pipeline' },
          {
            type: 'table',
            headers: ['Feature', 'Freestyle Job', 'Declarative Pipeline'],
            rows: [
              ['Configuration', 'GUI (click-through)', 'Code (Jenkinsfile in Git)'],
              ['Version Control', '❌ Not versioned', '✅ In Git with your code'],
              ['Complexity', 'Simple only', 'Complex, conditional logic'],
              ['Parallel Stages', '❌ No', '✅ Yes'],
              ['Code Review', '❌ No', '✅ Yes — PR review'],
              ['Recommended For', 'Quick experiments', 'All production use'],
            ],
          },
          { type: 'heading', text: 'Your First Jenkinsfile' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Minimal Declarative Pipeline',
            code: `pipeline {
    agent any               // Run on any available agent/node

    stages {
        stage('Build') {    // Stage 1: Build
            steps {
                echo 'Building the application...'
                sh 'npm install'   // Shell command (use bat on Windows)
            }
        }

        stage('Test') {     // Stage 2: Run tests
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }

        stage('Deploy') {   // Stage 3: Deploy
            steps {
                echo 'Deploying...'
                sh './scripts/deploy.sh'
            }
        }
    }

    post {                  // Actions AFTER the pipeline finishes
        always {
            echo 'Pipeline finished — clean up resources here'
        }
        success {
            echo '✅ Build succeeded!'
        }
        failure {
            echo '❌ Build failed! Notifying the team...'
        }
    }
}`,
            language: 'groovy',
          },
          {
            type: 'simulation',
            icon: '🔧',
            color: '#ef4444',
            title: { tr: 'CI/CD Pipeline — Canlı Simülasyon', en: 'CI/CD Pipeline — Live Simulation' },
            scenario: 'jenkins-pipeline-visual',
            description: {
              tr: '"▶ Build Başlat" butonuna bas: Checkout → Compile → Run QA Tests → Deploy aşamalarını bir fabrika üretim bandı gibi canlı izle. Paralel çalışan agent\'ları ve hata durumunda çıkan dumanları gözlemle.',
              en: 'Press "▶ Start Build": Watch Checkout → Compile → Run QA Tests → Deploy stages execute live like a factory conveyor belt. Observe parallel agents and smoke rising on failures.'
            },
            code: `// Jenkinsfile — Parallel QA Stages
pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/org/repo.git'
            }
        }
        stage('Compile') {
            steps {
                sh 'npm install'
            }
        }
        stage('Run QA Tests') {
            parallel {
                stage('UI Tests - Chrome') {
                    steps {
                        sh 'npx playwright test --project=chromium'
                    }
                }
                stage('UI Tests - Firefox') {
                    steps {
                        sh 'npx playwright test --project=firefox'
                    }
                }
            }
        }
        stage('Deploy') {
            steps {
                sh './scripts/deploy-staging.sh'
            }
        }
    }
}`,
            language: 'groovy'
          },
          {
            // CP7 (contentplan.md): pasif "▶ Build Başlat" demosunun aksine burada
            // kullanıcı Jenkinsfile'ı KENDİSİ değiştirir — build'i kırar, post{failure}
            // ve SKIPPED stage'leri kendi gözüyle görür, sonra yeşile çevirir.
            type: 'jenkins-sandbox',
            starterFile: `pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building the application...'
                sh 'npm install'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}`,
            missions: [
              { id: 'first-green', text: { tr: "Jenkinsfile'ı olduğu gibi çalıştır: '▶ Build Now' ile ilk YEŞİL build'ini al", en: "Run the Jenkinsfile as-is: get your first GREEN build with '▶ Build Now'" } },
              { id: 'add-deploy', text: { tr: "'Deploy' adında üçüncü bir stage ekle (içinde bir echo adımı yeterli) ve build'i yeşil bitir", en: "Add a third stage named 'Deploy' (an echo step is enough) and finish the build green" } },
              { id: 'break-build', text: { tr: "Test stage'ine sh 'exit 1' ekleyerek build'i KIR — Deploy'un SKIPPED kaldığını gör", en: "Break the build by adding sh 'exit 1' to the Test stage — watch Deploy get SKIPPED" } },
              { id: 'post-failure', text: { tr: "pipeline'a post { failure { echo '...' } } bloğu ekle ve kırık build'de koştuğunu gör", en: "Add a post { failure { echo '...' } } block to the pipeline and see it run on the broken build" } },
              { id: 'back-to-green', text: { tr: "exit 1'i kaldırıp build'i tekrar YEŞİLE çevir — gerçek işte her kırmızı build böyle kapanır", en: "Remove exit 1 and turn the build GREEN again — that's how every red build ends in real work" } },
            ],
          },
          jenkinsfileHierarchyFilm,
          {
            type: 'quiz',
            question: 'In the Jenkins Sandbox, removing the `agent any` line from a Jenkinsfile causes the build to fail with a compile error before any stage even starts. Why is `agent` mandatory at the top of a declarative pipeline?',
            options: [
              { id: 'a', text: 'agent defines WHERE the pipeline executes (any available node, a specific label, or inside a Docker container) — without it Jenkins has no machine to run the stages on' },
              { id: 'b', text: 'agent is only needed for parallel stages' },
              { id: 'c', text: 'agent is optional and only affects logging verbosity' },
              { id: 'd', text: 'agent must be defined inside each individual step, not at the pipeline level' },
            ],
            correct: 'a',
            explanation: "Every declarative pipeline must declare where its stages execute — agent any lets Jenkins pick any available executor, agent { docker { ... } } runs inside a container. Without an agent, there's nothing to schedule the work onto, so Jenkins refuses to even start.",

        retryQuestion: {
      "question": "A team lead pushes back: 'Why should we rewrite our GUI-configured Freestyle Jobs as Jenkinsfile code? The UI works fine.' What is the strongest technical reason to prefer a Jenkinsfile?",
      "options": [
            {
                  "id": "a",
                  "text": "A Jenkinsfile runs faster than a Freestyle Job"
            },
            {
                  "id": "b",
                  "text": "A Jenkinsfile lives in the same repo as the source code and goes through the same pull-request review as any code change, while a GUI-configured job is invisible to version control and code review"
            },
            {
                  "id": "c",
                  "text": "Freestyle Jobs cannot use agents"
            },
            {
                  "id": "d",
                  "text": "A Jenkinsfile is required for Jenkins to start at all"
            }
      ],
      "correct": "b",
      "explanation": "The core advantage isn't speed — it's traceability. A Jenkinsfile is versioned and reviewed like any other code, so nobody can silently change the CI/CD process without a visible diff. A Freestyle Job's configuration only lives on the Jenkins server."
}
},
        ],
      },
      {
        title: '🔐 Environment & Credentials',
        blocks: [
          {
            type: 'simple-box',
            emoji: '✉️',
            content: "A Jenkins `environment` block is like a sealed envelope handed to a courier: the courier (the pipeline) can use what's inside — a password, an API token — to complete the delivery, but they can never open the envelope and read the contents out loud, because Jenkins automatically masks any credential value the moment it would appear in a console log. The thought-provoking question: if `sh 'echo $DB_CREDS_PSW'` would just print the password in plaintext to the log, doesn't the whole masking mechanism fall apart with one careless line? Not quite — Jenkins scans the raw output BEFORE it's written to the log and replaces any substring matching a known credential value with ****, which is exactly why you should never manually construct a secret from fragments. Java analogy: this is the same discipline as never logging a raw `Exception` that might contain a `getMessage()` with an embedded password — the masking has to happen at the sink (the log itself), not by trusting every caller to remember not to print it. In real QA work, a leaked database credential in a public Jenkins console log — visible to anyone with read access to the job — has caused real production incidents; the `credentials()` binding exists specifically so a QA automation engineer writing a Jenkinsfile never has to paste a raw password into version-controlled code in the first place.",
          },
          { type: 'heading', text: 'Environment Variables' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Using variables and credentials in Jenkinsfile',
            code: `pipeline {
    agent any

    environment {
        APP_ENV   = 'staging'              // Custom variable
        DB_CREDS  = credentials('db-id')  // Jenkins Credentials store (masked in logs)
        // Jenkins auto-creates: DB_CREDS_USR, DB_CREDS_PSW
    }

    stages {
        stage('Test') {
            steps {
                sh 'echo Running on \${APP_ENV}'
                sh 'pytest tests/ --env=\${APP_ENV}'

                // Built-in Jenkins variables:
                echo "Build:     \${env.BUILD_NUMBER}"
                echo "Job:       \${env.JOB_NAME}"
                echo "Branch:    \${env.GIT_BRANCH}"
                echo "Workspace: \${env.WORKSPACE}"
                echo "URL:       \${env.BUILD_URL}"
            }
        }
    }
}`,
          },
          { type: 'heading', text: 'Conditional Stages (when directive)' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Only deploy on main branch, require approval for prod',
            code: `pipeline {
    agent any

    stages {
        stage('Test') {
            steps { sh 'pytest tests/' }
        }

        stage('Deploy to Staging') {
            when { branch 'main' }       // Only on main branch
            steps { sh './deploy-staging.sh' }
        }

        stage('Deploy to Production') {
            when {
                branch 'main'
                environment name: 'AUTO_DEPLOY', value: 'false'
            }
            options {
                timeout(time: 1, unit: 'HOURS')  // Auto-abort if no response
            }
            steps {
                input message: 'Deploy to production?',
                      submitter: 'admin,qa-lead'   // Only these users can approve
                sh './deploy-prod.sh'
            }
        }
    }
}`,
          },
          ...jenkinsPipelineInteractiveBlocks,
          jenkinsCredentialsMaskingFilm,
          {
            type: 'quiz',
            question: 'In a Declarative Pipeline, which keyword contains the shell commands to run inside a stage?',
            options: [
              { id: 'a', text: 'steps' },
              { id: 'b', text: 'commands' },
              { id: 'c', text: 'run' },
              { id: 'd', text: 'execute' },
            ],
            correct: 'a',
            explanation: 'The "steps" block inside a stage contains actual commands (sh, echo, git, etc.). Pipeline hierarchy: pipeline → stages → stage → steps.',
          
        retryQuestion: {
      "question": "In the Jenkins Declarative Pipeline syntax, what is the required block that wraps the specific shell commands or functions defined within a single stage?",
      "options": [
            {
                  "id": "a",
                  "text": "steps"
            },
            {
                  "id": "b",
                  "text": "actions"
            },
            {
                  "id": "c",
                  "text": "scripts"
            },
            {
                  "id": "d",
                  "text": "jobs"
            }
      ],
      "correct": "a",
      "explanation": "In Declarative Pipelines, the 'steps' directive is mandatory within a stage block to house the execution of various commands, such as 'sh' for shell scripts, 'echo', or plugin-specific tasks."
}
},
        ],
      },

      // ── SECTION 3: QA INTEGRATION ──────────────────────────────────────────
      {
        title: '🧪 pytest & JMeter in Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🧪',
            content: "QA integration means Jenkins doesn't just run your tests — it publishes the report and pages the right people. Every commit triggers your suite; if something breaks, Jenkins posts a Slack message with a link to the failing report before a human even notices. So why route this through Jenkins instead of having pytest or JUnit just print results to a console log? Because a console log only helps the one engineer who happens to be watching the terminal at that exact moment — everyone else finds out about the failure hours later, if at all. This is the same reasoning behind a Java team wiring JUnit's XML reports into a dashboard instead of trusting developers to scroll through raw `mvn test` output. The QA payoff is concrete: a test failure that surfaces in Slack within two minutes of the commit gets fixed by the person who broke it, while one that nobody sees until the next morning's standup has already blocked three other developers' merges.",
          },
          { type: 'heading', text: 'Running pytest in Jenkins' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Complete pytest pipeline with HTML report + Slack',
            code: `pipeline {
    agent any

    stages {
        stage('Setup') {
            steps {
                sh 'python3 -m venv venv'                                   // Create venv
                sh '. venv/bin/activate && pip install -r requirements.txt' // Install deps
            }
        }

        stage('API Tests') {
            steps {
                sh '''. venv/bin/activate && pytest tests/api/ \\
                    --html=reports/report.html \\   // HTML report
                    --self-contained-html \\        // Single-file report
                    -v \\                           // Verbose output
                    --tb=short \\                  // Short tracebacks
                    -n 4 \\                        // Parallel (pytest-xdist)
                    --junitxml=reports/junit.xml   // JUnit format for Jenkins
                '''
            }
        }
    }

    post {
        always {
            junit 'reports/junit.xml'              // Shows test trend graph in UI
            publishHTML([
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'reports',
                reportFiles: 'report.html',
                reportName: 'pytest Report'
            ])
        }
        failure {
            slackSend(
                channel: '#qa-alerts',
                color: 'danger',
                message: "❌ FAILED: \${env.JOB_NAME} #\${env.BUILD_NUMBER} → \${env.BUILD_URL}"
            )
        }
    }
}`,
          },
          jenkinsPytestPipelineStep,
          { type: 'heading', text: 'Running JMeter Load Tests in Jenkins' },
          {
            type: 'code',
            language: 'groovy',
            label: 'JMeter non-GUI mode with performance trend',
            code: `pipeline {
    agent any

    environment {
        JMETER_HOME = '/opt/jmeter'
        TEST_PLAN   = 'tests/load/api-load-test.jmx'
    }

    stages {
        stage('Load Test') {
            steps {
                sh """
                    \${JMETER_HOME}/bin/jmeter \\
                        -n \\                              // Non-GUI mode (NEVER use GUI in CI)
                        -t \${TEST_PLAN} \\                // Test plan (.jmx file)
                        -l results/results.jtl \\         // Raw results
                        -e \\                             // Generate HTML report
                        -o reports/jmeter/ \\             // HTML report output dir
                        -Jthreads=100 \\                  // Override: thread count
                        -Jrampup=60 \\                   // Override: ramp-up seconds
                        -Jduration=300                    // Override: test duration
                """
            }
        }
    }

    post {
        always {
            perfReport 'results/results.jtl'              // Performance Trend plugin
            publishHTML([
                reportDir: 'reports/jmeter',
                reportFiles: 'index.html',
                reportName: 'JMeter Load Report'
            ])
        }
    }
}`,
          },
          {
            type: 'challenge',
            variant: 'order-sort',
            id: 'jenkins-pytest-jmeter-order-01',
            question: { tr: 'Bir pytest Jenkins stage\'inin rapor kaybetmeyen akışını diz.', en: 'Order a pytest Jenkins stage flow that never loses its report.' },
            items: [
              { id: '1', text: { tr: 'venv oluştur ve bağımlılıkları kur', en: 'Create a venv and install dependencies' }, order: 1 },
              { id: '2', text: { tr: 'pytest\'i --junitxml ve --html bayraklarıyla çalıştır', en: 'Run pytest with the --junitxml and --html flags' }, order: 2 },
              { id: '3', text: { tr: 'post { always } içinde junit ve publishHTML çalıştır', en: 'Run junit and publishHTML inside post { always }' }, order: 3 },
              { id: '4', text: { tr: 'post { failure } içinde Slack\'e hata gönder', en: 'Send the error to Slack inside post { failure }' }, order: 4 },
            ],
            xpReward: 10,
          },
          jenkinsPytestJmeterReportFilm,
          {
            type: 'quiz',
            question: 'A teammate\'s Jenkinsfile runs JMeter with the GUI mode flag inside a CI stage, and the build hangs indefinitely. What is the correct fix?',
            options: [
              { id: 'a', text: 'Increase the pipeline timeout' },
              { id: 'b', text: 'Always run JMeter with the -n (non-GUI) flag in CI — the GUI mode opens an interactive window that has no display and never returns control to the pipeline' },
              { id: 'c', text: 'Switch the agent to a Windows machine' },
              { id: 'd', text: 'Add a post { always { ... } } block' },
            ],
            correct: 'b',
            explanation: "JMeter's GUI mode is for local test authoring only — in a headless CI agent there's no display to render the window, and the pipeline blocks forever waiting for a UI that can never appear. -n is mandatory in any CI/CD JMeter stage.",

        retryQuestion: {
      "question": "Why does the pytest stage in a Jenkinsfile pass --junitxml=reports/junit.xml even when --html is already being used for a human-readable report?",
      "options": [
            {
                  "id": "a",
                  "text": "--junitxml is required syntax and has no functional purpose"
            },
            {
                  "id": "b",
                  "text": "Jenkins' built-in junit post-build step only understands the JUnit XML format to build its test-trend graph and pass/fail count in the UI — the HTML report is for humans, the XML is for Jenkins itself to parse"
            },
            {
                  "id": "c",
                  "text": "--html and --junitxml cannot be used in the same pytest run"
            },
            {
                  "id": "d",
                  "text": "--junitxml makes the tests run faster"
            }
      ],
      "correct": "b",
      "explanation": "Jenkins' junit step parses JUnit-format XML to populate its native test result UI (trend graphs, pass/fail counts per build). The HTML report is a separate, human-facing artifact — they serve different consumers (Jenkins itself vs. a person clicking through the build page)."
}
},
        ],
      },
      {
        title: '🎭 Playwright in Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🎭',
            content: "Running Playwright inside Jenkins with a plain Linux agent is like asking a delivery courier to also personally manufacture the truck, the tires, and the fuel before every single delivery — technically possible, but fragile and slow, and the moment a browser version silently drifts out of sync with the Playwright test runner version, tests start failing for a reason that has nothing to do with your code. Official Docker images solve this by shipping the exact matching browser binaries INSIDE the same image as the test runner, so `agent { docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' } }` guarantees the courier arrives with the correct truck already built. The thought-provoking question: if `npm install` already installs Playwright's own browser binaries locally, why bother with a whole separate Docker image at all? Because a shared Jenkins agent runs MANY different jobs with MANY different Playwright versions over time — without an isolated container, one job's browser install can silently overwrite or conflict with another's, exactly the kind of 'works on my machine but not in CI' bug that has no clean local reproduction. Java analogy: this is the same reasoning behind pinning an exact JDK version inside a Docker image for a build agent instead of trusting whatever JDK happens to be globally installed on a shared build server — reproducibility beats convenience. In real QA work, 'browser executable not found' or a mysteriously different rendering result between two CI runs of the identical test is almost always this exact problem, and it disappears the moment the pipeline runs inside a version-pinned container instead of a bare shared agent.",
          },
          { type: 'heading', text: 'Running Playwright Tests in Jenkins (Best Practice)' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Playwright with official Docker image — no browser install needed',
            code: `pipeline {
    agent {
        docker {
            // Official Microsoft Playwright image — browsers pre-installed!
            image 'mcr.microsoft.com/playwright:v1.42.0-jammy'
            args  '-u root'   // Run as root inside container
        }
    }

    stages {
        stage('Install') {
            steps {
                sh 'npm ci'   // Clean install (faster than npm install in CI)
            }
        }

        stage('E2E Tests') {
            steps {
                sh '''
                    npx playwright test \\
                        --reporter=html \\          // Playwright HTML report
                        --reporter=junit,outputFile=results/junit.xml \\
                        --output=test-results/      // Screenshots on failure
                '''
            }
        }
    }

    post {
        always {
            junit 'results/junit.xml'
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report'
            ])
            archiveArtifacts artifacts: 'test-results/**/*.png',
                             allowEmptyArchive: true
        }
    }
}`,
          },
          {
            type: 'callout',
            icon: '🧪',
            content: { tr: 'Şimdi İlk Jenkinsfile sekmesindeki Jenkins Sandbox\'ta dene: yukarıdaki gibi resmi bir Docker image kullanan bir stage ekle (mevcut \'Deploy\' stage\'ine benzer şekilde, içinde bir echo adımı yeterli) ve build\'i yeşil bitir.', en: 'Try it now in the Jenkins Sandbox on the First Jenkinsfile tab: add a stage that uses an official Docker image like the one above (similar to the existing "Deploy" stage, an echo step is enough) and finish the build green.' },
          },
          jenkinsPlaywrightDockerAgentFilm,
          {
            type: 'quiz',
            question: "A Jenkinsfile runs Playwright tests on a plain `agent any` Linux node and consistently fails with 'browser executable not found'. What is the recommended fix shown in this lesson?",
            options: [
              { id: 'a', text: 'Install Chrome manually with apt-get in every stage' },
              { id: 'b', text: "Use the official mcr.microsoft.com/playwright Docker image as the pipeline's agent — it ships with all browsers pre-installed, so there is nothing to install or drift out of sync" },
              { id: 'c', text: 'Skip the E2E stage entirely' },
              { id: 'd', text: 'Run the tests with --headed instead of headless mode' },
            ],
            correct: 'b',
            explanation: "Manually installing browsers on a shared Jenkins node is fragile — versions drift, and other jobs can conflict. The official Playwright Docker image bundles matching browser binaries with the test runner version, so agent { docker { image 'mcr.microsoft.com/playwright:...' } } guarantees a clean, reproducible environment every run.",

        retryQuestion: {
      "question": "Inside the Playwright Jenkinsfile, why does the Docker agent block include args '-u root'?",
      "options": [
            {
                  "id": "a",
                  "text": "It has no real effect and is a leftover from copy-pasting"
            },
            {
                  "id": "b",
                  "text": "The official Playwright image's default user lacks permission to install/write certain files inside the container during the test run, so running as root avoids permission errors in CI"
            },
            {
                  "id": "c",
                  "text": "It disables headless mode"
            },
            {
                  "id": "d",
                  "text": "It is required to enable networking inside the container"
            }
      ],
      "correct": "b",
      "explanation": "Some CI operations (installing dependencies, writing to certain directories) need elevated permissions inside the container. -u root runs the container's process as root to avoid permission-denied errors — a common, pragmatic CI Docker pattern (though in a production deploy container you'd typically want a non-root user for security)."
}
},
        ],
      },
      {
        title: '📢 Slack & QA Reporting',
        blocks: [
          {
            type: 'simple-box',
            emoji: '📢',
            content: "A Jenkins pipeline that runs tests but never tells anyone the result is like a smoke detector with its battery removed — technically present, technically 'working' in the sense that it would detect smoke if anyone happened to be standing there watching it, but useless the moment nobody is looking. Routing `post { failure { slackSend(...) } }` into a team channel converts a silent log file that only helps whoever happens to be staring at the Jenkins UI at that exact moment into an active page that reaches the person who broke the build within minutes, not hours. The thought-provoking question: if you can already see failures by opening the Jenkins UI, why is a push notification necessary at all? Because a QA engineer or developer only opens Jenkins when they already suspect something is wrong — Slack notifications flip the model from 'pull only when I remember to check' to 'push the moment something breaks', and the difference in mean-time-to-fix is measured in hours, not a matter of taste. Java analogy: this is the same reasoning behind wiring a Java application's uncaught exception handler to page on-call instead of trusting an engineer to notice a stack trace buried in a log file. In real QA work, a test failure that surfaces in Slack within two minutes of the triggering commit gets fixed by the person who broke it before they've moved on to something else, while the same failure discovered at the next morning's standup has already blocked three other people's merges on top of it.",
          },
          { type: 'heading', text: 'Slack Notifications — Rich Format' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Rich Slack notifications with build details',
            code: `// Requires: Slack Notification Plugin + workspace configured in Jenkins settings
pipeline {
    agent any
    stages { /* ...your stages... */ }

    post {
        success {
            slackSend(
                channel: '#qa-results',
                color: 'good',   // green
                message: """
✅ *PASSED*: \${env.JOB_NAME} #\${env.BUILD_NUMBER}
Branch: \${env.GIT_BRANCH}
Duration: \${currentBuild.durationString}
Report: <\${env.BUILD_URL}pytest-Report|Click here>"""
            )
        }
        failure {
            slackSend(
                channel: '#qa-alerts',
                color: 'danger', // red
                message: """
❌ *FAILED*: \${env.JOB_NAME} #\${env.BUILD_NUMBER}
Branch: \${env.GIT_BRANCH} | Commit: \${env.GIT_COMMIT?.take(7)}
Logs: <\${env.BUILD_URL}console|Console Output>"""
            )
        }
        unstable {
            slackSend(
                channel: '#qa-results',
                color: 'warning', // yellow
                message: "⚠️ UNSTABLE: \${env.JOB_NAME} #\${env.BUILD_NUMBER} — some tests flaky"
            )
        }
    }
}`,
          },
          ...jenkinsQaInteractiveBlocks,
          jenkinsSlackNotifyFilm,
          {
            type: 'quiz',
            question: 'In Jenkins post actions, which block should you use to ALWAYS publish test reports — even when the build fails?',
            options: [
              { id: 'a', text: 'post { success { ... } }' },
              { id: 'b', text: 'post { always { ... } }' },
              { id: 'c', text: 'post { failure { ... } }' },
              { id: 'd', text: 'stages { cleanup { ... } }' },
            ],
            correct: 'b',
            explanation: 'post { always {} } runs regardless of result — perfect for publishing reports and cleanup. If you put publishing only in success {}, you lose the report every time a test fails.',
          
        retryQuestion: {
      "type": "quiz",
      "question": "Which Jenkins post-build condition ensures that a specific cleanup script or notification block executes specifically when a build fails?",
      "options": [
            {
                  "id": "a",
                  "text": "post { changed { ... } }"
            },
            {
                  "id": "b",
                  "text": "post { cleanup { ... } }"
            },
            {
                  "id": "c",
                  "text": "post { failure { ... } }"
            },
            {
                  "id": "d",
                  "text": "post { success { ... } }"
            }
      ],
      "correct": "c",
      "explanation": "The 'failure' condition within the 'post' block is specifically designed to run only when the preceding stages result in a non-zero exit code or pipeline failure, making it ideal for error alerts."
    }
  },
  {
    type: 'interleaving-challenge',
    challenges: [
      {
        topic: 'Docker',
        questionTr: 'Bir test ortamını konteynerleştirirken, test raporlarının container kapandıktan sonra da makinenizde kalması için hangi yöntemi seçmelisiniz?',
        questionEn: 'When containerizing a test environment, which method should you choose to ensure test reports persist on your host machine after the container is destroyed?',
        optionsTr: [
          'docker exec komutunu kullanmak',
          'Host dizinini -v veya --volume ile container\'a mount etmek (Volume Bind Mount)',
          'ENV komutuyla ortam değişkeni tanımlamak',
          'Dockerfile içine EXPOSE 8080 eklemek'
        ],
        optionsEn: [
          'Using the docker exec command',
          'Mounting a host directory into the container using -v or --volume (Volume Bind Mount)',
          'Defining an environment variable with the ENV command',
          'Adding EXPOSE 8080 inside the Dockerfile'
        ],
        correct: 1,
        explanationTr: 'Volume bind mount sayesinde, container içindeki test raporları dizini host makinenizdeki bir klasöre yazılır ve container yok olsa bile raporlar kalıcı olur.',
        explanationEn: 'Using a volume bind mount allows the container to write test reports directly to a directory on the host machine, retaining them even after the container is destroyed.'
      },
      {
        topic: 'Jenkins',
        questionTr: 'Jenkinsfile\'da birden fazla QA test aşamasını (örneğin API ve UI testleri) paralel ve bağımsız agent\'lar üzerinde çalıştırmak için hangi direktif kullanılır?',
        questionEn: 'Which directive is used in a Jenkinsfile to run multiple QA test stages (e.g. API and UI tests) in parallel on independent agents?',
        optionsTr: [
          'stages',
          'parallel',
          'agent any',
          'post always'
        ],
        optionsEn: [
          'stages',
          'parallel',
          'agent any',
          'post always'
        ],
        correct: 1,
        explanationTr: 'parallel direktifi, altındaki stage\'leri eş zamanlı olarak farklı agent\'lar üzerinde paralel koşturarak build sürelerini kısaltır.',
        explanationEn: 'The parallel directive executes its child stages concurrently, potentially allocating them to different agents to decrease total build execution time.'
      },
      {
        topic: 'Kubernetes',
        questionTr: 'Kubernetes\'te bir Pod çöktüğünde (CrashLoopBackOff durumuna geldiğinde), Kubernetes\'in bu pod\'u otomatik olarak yeniden başlatmasına ne ad verilir?',
        questionEn: 'When a Pod crashes in Kubernetes (enters CrashLoopBackOff), what is the term for Kubernetes automatically restarting/replacing it?',
        optionsTr: [
          'Self-healing (Kendi kendini iyileştirme)',
          'Port Forwarding (Port yönlendirme)',
          'Horizontal Pod Autoscaling (Yatay ölçekleme)',
          'Rolling Update (Kesintisiz güncelleme)'
        ],
        optionsEn: [
          'Self-healing',
          'Port Forwarding',
          'Horizontal Pod Autoscaling',
          'Rolling Update'
        ],
        correct: 0,
        explanationTr: 'Self-healing (Kendi kendini iyileştirme), Kubernetes\'in istenen durum (desired state) ile mevcut durumu (current state) eşitlemek için çöken pod\'u otomatik olarak silip yenisini ayağa kaldırmasıdır.',
        explanationEn: 'Self-healing is a core Kubernetes capability where the controller manager detects a failed pod and automatically restarts or replaces it to maintain the desired replica count.'
      }
    ]
  },
  {
    type: 'visual',
    variant: 'flow',
    title: { tr: 'QA Otomasyon Pipeline Akışı', en: 'QA Automation Pipeline Flow' },
    steps: [
      { num: '1', label: { tr: 'Kod Değişikliği', en: 'Code Commit' }, desc: { tr: 'Geliştirici veya QA test kodunu GitHub\'a gönderir.', en: 'Developer or QA pushes code to Git repository.' } },
      { num: '2', label: { tr: 'Webhook Tetikleyici', en: 'Webhook Trigger' }, desc: { tr: 'GitHub webhook üzerinden Jenkins\'e otomatik bildirim gönderilir.', en: 'GitHub Webhook notifies Jenkins to start a new build.' } },
      { num: '3', label: { tr: 'Test Koşumu', en: 'Test Execution' }, desc: { tr: 'Jenkins agent üzerinde Playwright veya Selenium testleri başlatılır.', en: 'Runs Playwright/pytest/Newman tests on the build agent.' } },
      { num: '4', label: { tr: 'Rapor Arşivleme', en: 'Report Archiving' }, desc: { tr: 'JUnit XML veya HTML test raporları Jenkins master\'a yüklenir.', en: 'Uploads and stores HTML/Allure test reports on Master.' } },
      { num: '5', label: { tr: 'Slack / E-posta Bildirimi', en: 'Slack Notification' }, desc: { tr: 'Test başarısız olursa post-build ile Slack kanalına anında alarm gönderilir.', en: 'Sends instant Slack alert if any automation test fails.' } }
    ]
  }
],
},

      // ── SECTION 4: ADVANCED ────────────────────────────────────────────────
      {
        title: '🚀 Advanced Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '⚡',
            content: "Think of a basic pipeline as one cook working a single stove, and an advanced one as a professional kitchen at dinner service: several stations cooking at once, each with its own board and its own pans, plates leaving in a steady stream. What makes that kitchen fast is not that the cooks move faster — it is that no two of them are reaching into the same pan. Advanced Jenkins means faster, smarter, more reliable pipelines: run 500 tests in 10 minutes instead of 2 hours with parallelism, use Docker for perfect test isolation, trigger builds automatically from GitHub webhooks instead of polling, and handle flaky tests gracefully instead of ignoring them. So why does parallelism need Docker isolation to actually work safely? Because running 10 test workers on the same shared machine means they all fight over the same database, the same ports, and the same temp files — parallelism without isolation just turns flaky tests into guaranteed failures. It's the same trap as running JUnit tests in parallel against a single shared static field without thread-safety: speed without isolation just produces a faster way to get wrong results. In a real pipeline, this is the difference between a 10-minute CI run engineers trust and a 'just re-run it, it's flaky' culture that quietly erodes confidence in the whole test suite.",
          },
          { type: 'heading', text: 'Parallel Test Execution' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Run cross-browser tests simultaneously',
            code: `pipeline {
    agent any

    stages {
        stage('Cross-Browser Tests') {
            parallel {
                stage('Chrome') {
                    steps {
                        sh 'pytest tests/ --browser=chrome --junitxml=reports/chrome.xml'
                    }
                    post { always { junit 'reports/chrome.xml' } }
                }
                stage('Firefox') {
                    steps {
                        sh 'pytest tests/ --browser=firefox --junitxml=reports/firefox.xml'
                    }
                    post { always { junit 'reports/firefox.xml' } }
                }
                stage('Safari') {
                    agent { label 'mac-agent' }   // Must run on Mac agent
                    steps {
                        sh 'pytest tests/ --browser=webkit --junitxml=reports/safari.xml'
                    }
                    post { always { junit 'reports/safari.xml' } }
                }
            }
        }
    }
}
// Result: 3 browsers test simultaneously — 3x faster!`,
          },
          { type: 'heading', text: 'Docker as Build Agent' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Each stage in its own isolated Docker container',
            code: `pipeline {
    agent none   // No global agent — each stage declares its own

    stages {
        stage('Python API Tests') {
            agent {
                docker {
                    image 'python:3.12-slim'
                    args  '-v /tmp:/tmp'
                }
            }
            steps {
                sh 'pip install pytest requests'
                sh 'pytest tests/api/'
            }
        }

        stage('Playwright E2E Tests') {
            agent {
                docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' }
            }
            steps {
                sh 'npm ci && npx playwright test'
            }
        }
    }
}
// No need to install Python or Node.js on the Jenkins server!
// Each container is isolated — no dependency conflicts.`,
          },
          { type: 'heading', text: 'GitHub Webhook — Auto-Trigger on Push' },
          {
            type: 'steps',
            items: [
              'In Jenkins: Job → Configure → Build Triggers → check "GitHub hook trigger for GITScm polling"',
              'In GitHub: Repository → Settings → Webhooks → Add webhook',
              'Set Payload URL: http://YOUR_JENKINS_URL/github-webhook/',
              'Set Content type: application/json',
              'Select "Just the push event" (add "Pull requests" for PR builds)',
              'Click "Add webhook" — GitHub sends a test ping; verify it shows green ✅',
            ],
          },
          { type: 'heading', text: 'Real-World Scenarios & Solutions' },
          {
            type: 'error-dictionary',
              relatedTopicId: 'jenkins-errors',
            framework: 'Jenkins',
            errors: [
              {
                error: 'Selenium tests pass locally but fail in Jenkins',
                fullMessage: 'org.openqa.selenium.WebDriverException: unknown error: Chrome failed to start',
                cause: {
                  en: 'Jenkins runs on a headless Linux server with no display. Chrome/Firefox try to open a visible window — there\'s no display server (no DISPLAY env var). Also missing: --no-sandbox flag needed inside containers.',
                },
                solution: {
                  en: '1) Add --headless mode to browser options. 2) Add --no-sandbox and --disable-dev-shm-usage flags. 3) Best solution: use the official Playwright or Selenium Docker image where everything is pre-configured.',
                },
                codeWrong: `# ❌ Fails in Jenkins — tries to open a visible window
from selenium import webdriver
driver = webdriver.Chrome()  # No display in CI server!`,
                codeFixed: `# ✅ Works in Jenkins — headless mode
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

opts = Options()
opts.add_argument('--headless')              # No GUI needed
opts.add_argument('--no-sandbox')            # Required in Docker/CI
opts.add_argument('--disable-dev-shm-usage') # Prevent /dev/shm memory issues
opts.add_argument('--window-size=1920,1080') # Set viewport size

driver = webdriver.Chrome(options=opts)
driver.get('https://example.com')`,
              },
              {
                error: 'Flaky tests randomly breaking the pipeline',
                fullMessage: 'Build #45 FAILED — 1 test failed. Build #46 PASSED — same code, same test.',
                cause: {
                  en: 'Flaky test: passes sometimes, fails other times with identical code. Causes: timing/wait issues, test order dependency, race conditions, external service instability, or environment randomness.',
                },
                solution: {
                  en: '1) Add pytest-rerunfailures for automatic retry. 2) Isolate known flaky tests into a separate stage with "unstable" instead of "failure" status. 3) Never let a known flaky test block production deployments.',
                },
                codeWrong: `# ❌ One flaky test breaks the entire pipeline
sh 'pytest tests/'  // No retry — first failure = red build`,
                codeFixed: `# ✅ With automatic retry — flaky tests get 3 chances
sh 'pytest tests/ --reruns 3 --reruns-delay 2'

# Better: isolate in Jenkinsfile
stage('Flaky Tests') {
    steps {
        sh 'pytest tests/ -m flaky --reruns 3'
    }
    post {
        failure { unstable('Flaky tests failed after retries') }
    }
}`,
              },
              {
                error: 'Pipeline stuck waiting for executor',
                fullMessage: 'Still waiting to schedule task — waiting for next available executor.',
                cause: {
                  en: 'All Jenkins executors are busy, the agent with the required label is offline, or an input() step is waiting indefinitely for human approval.',
                },
                solution: {
                  en: '1) Increase executor count on agents (Jenkins admin). 2) Check agent label in pipeline matches an online agent. 3) Always add timeout() to input steps. 4) Use Docker agents to avoid executor starvation.',
                },
                codeWrong: `stage('Approve') {
    steps {
        input 'Deploy to production?'
        // ❌ Hangs forever if no one responds
    }
}`,
                codeFixed: `stage('Approve') {
    options {
        timeout(time: 2, unit: 'HOURS')  // ✅ Auto-abort after 2 hours
    }
    steps {
        input message: 'Deploy to production?',
              submitter: 'admin,qa-lead'  // Restrict who can approve
    }
}`,
              },
            ],
          },
          ...jenkinsAdvancedInteractiveBlocks,
          jenkinsParallelStagesFilm,
          {
            type: 'quiz',
            question: 'How do you run multiple Jenkins stages SIMULTANEOUSLY?',
            options: [
              { id: 'a', text: 'Add "concurrent: true" to each stage' },
              { id: 'b', text: 'Use "parallel { stage(...) }" inside a parent stage' },
              { id: 'c', text: 'Create multiple separate Jenkinsfiles' },
              { id: 'd', text: 'Use "async: true" in the pipeline block' },
            ],
            correct: 'b',
            explanation: 'The "parallel { }" directive inside a stage runs nested stages simultaneously. This is how you test Chrome, Firefox, and Safari at the same time — cutting total time by 3x.',
          
        retryQuestion: {
      "type": "quiz",
      "question": "In a declarative Jenkins pipeline, which syntax is required to execute independent tasks in parallel to improve build performance?",
      "options": [
            {
                  "id": "a",
                  "text": "Using the 'parallel' keyword inside a 'stage' block"
            },
            {
                  "id": "b",
                  "text": "Setting 'parallel: true' in the agent directive"
            },
            {
                  "id": "c",
                  "text": "Defining multiple pipeline blocks"
            },
            {
                  "id": "d",
                  "text": "Wrapping stages in a 'distributed' block"
            }
      ],
      "correct": "a",
      "explanation": "To achieve parallel execution in a declarative pipeline, you use the 'parallel' directive inside a stage. This allows multiple steps or stages to run on different executors at the same time."
    }
  },
  {
    type: 'simulation',
    icon: '🔧',
    color: '#ef4444',
    title: { tr: 'CI/CD Pipeline — Canlı Simülasyon', en: 'CI/CD Pipeline — Live Simulation' },
    scenario: 'jenkins-pipeline',
    description: {
      tr: '"▶ Build Başlat" butonuna bas: Checkout → Build → Test → SonarQube → Deploy aşamalarını canlı izle. Her stage tamamlanınca Jenkinsfile\'da yeşile döner.',
      en: 'Press "▶ Start Build": watch Checkout → Build → Test → SonarQube → Deploy stages execute live. Each stage turns green in the Jenkinsfile on the right as it completes.',
    },
    code: `// Jenkinsfile — Declarative Pipeline
pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { git branch: 'main', url: 'https://github.com/org/repo.git' }
        }
        stage('Build') {
            steps { sh 'mvn clean package -DskipTests' }
        }
        stage('Test') {
            steps {
                sh 'mvn test'
                junit '**/target/surefire-reports/*.xml'
            }
        }
        stage('SonarQube') {
            steps {
                withSonarQubeEnv('SonarCloud') { sh 'mvn sonar:sonar' }
                waitForQualityGate abortPipeline: true
            }
        }
        stage('Deploy') {
            when { branch 'main' }
            steps { sh './scripts/deploy-staging.sh' }
        }
    }
}`,
    language: 'groovy'
  }
],
},

      // ── SECTION 5: REAL WORLD ───────────────────────────────────────────────
      {
        title: '🛠️ Real World Usage',
        blocks: [
          { type: 'simple-box', emoji: '🛠️', content: "Jenkins is the factory assembly-line foreman — the moment a new part (commit) arrives, it automatically routes that part through inspection (build), quality control (tests), and packaging (deploy), without anyone pushing it by hand. So why does this matter more than just being convenient? Because a foreman who never gets tired, distracted, or pressured by a deadline applies the SAME quality checks to the commit pushed at 9am and the one rushed out at 11:58pm before a release freeze — exactly the consistency a Java team gets from a build server enforcing `mvn verify` on every PR instead of trusting a tired developer's judgment call to skip tests 'just this once'. That one skipped step, multiplied across a team, is how 'it worked in my testing' regressions reach production." },
          { type: 'heading', text: 'What Need Does This Fill? Life Without Jenkins' },
          { type: 'text', content: "Without a CI/CD server, every build and test run is a manual ritual: a developer pulls the latest code, runs the build locally, runs the test suite locally (if they remember to), and only then merges. Bugs slip through because 'it worked on my machine' is unverifiable, and nobody runs the full regression suite before every merge because it takes too long to do by hand. Jenkins automates this so every single commit gets built and tested the same way, every time, with no human skipping a step under deadline pressure." },
          { type: 'heading', text: 'Real-World Scenario: Spring Boot + React Monorepo' },
          { type: 'text', content: "A team ships a Spring Boot backend and a React frontend from the same monorepo. The QA lead is asked: 'Set up a pipeline so that every pull request is automatically built, tested, and a preview environment is available for manual review — before any human merges it.'" },
          {
            type: 'steps',
            items: [
              'Create a Jenkinsfile in the repo root with stages: Checkout → Backend Build (Maven) → Frontend Build (npm) → Unit Tests (JUnit + Jest, run in parallel) → Selenium E2E (against a docker-compose stack) → SonarQube scan → Deploy to preview',
              'Configure a GitHub webhook so Jenkins triggers automatically on every PR open/update — no manual "Build Now" click needed',
              'Use the parallel { } directive to run backend and frontend unit tests simultaneously, cutting pipeline time from 12 minutes to 5',
              'Add a Selenium stage that spins up the full stack via docker-compose, runs the E2E suite against it, and tears it down — catching integration bugs unit tests cannot see',
              'Publish JUnit XML + Allure HTML report as build artifacts so any reviewer can click into exactly which test failed and why',
              'Configure the PR status check: Jenkins reports pending/success/failure directly on the GitHub PR, blocking the merge button until the pipeline is green',
              'First real catch: a frontend change broke an API contract the backend test suite didn\'t check — the E2E stage failed, the PR was blocked, and the bug never reached main',
            ]
          },
          { type: 'heading', text: 'Comparing Jenkins to Alternatives — Real-World Trade-offs' },
          {
            type: 'table',
            headers: ['Tool', 'Advantages ✅', 'Disadvantages ❌', 'Choose it when...'],
            rows: [
              ['Jenkins', 'Free, self-hosted (full control), 1800+ plugins, works with any language/stack', 'You manage the server (upgrades, security patches), Groovy DSL has a learning curve', 'Your org needs on-prem/self-hosted CI, complex custom pipelines, or has a huge legacy plugin ecosystem already in place'],
              ['GitHub Actions', 'Zero infrastructure to manage, lives next to the code, huge marketplace of pre-built actions', 'Vendor lock-in to GitHub, can get expensive at high build volume', 'Your repo already lives on GitHub and you want the fastest path to CI with no server maintenance'],
              ['GitLab CI', 'Built into GitLab, excellent built-in Docker registry and Kubernetes integration', 'Best experience requires using GitLab end-to-end', 'Your org is already standardized on GitLab for source control and wants one unified tool'],
            ]
          },
          { type: 'heading', text: 'Real-World Integration Flow' },
          {
            type: 'visual', variant: 'flow',
            title: 'How a Jenkins Pipeline Actually Reaches a Merge Decision',
            steps: [
              { num: '1', label: 'Dev opens PR', desc: 'git push origin feature-branch' },
              { num: '2', label: 'Webhook fires', desc: 'GitHub notifies Jenkins instantly', highlight: true },
              { num: '3', label: 'Pipeline runs', desc: 'Build → Test → Selenium E2E → Scan' },
              { num: '4', label: 'Status posted', desc: 'Green check or red X on the PR' },
              { num: '5', label: 'Reviewer decides', desc: 'Merge button only enabled if green', highlight: true },
              { num: '6', label: 'Deploy stage', desc: 'On merge to main: auto-deploy to staging' },
            ],
            note: 'No human ever runs the test suite by hand — the pipeline is the gatekeeper for every single merge.',
          },
          { type: 'heading', text: 'Hands-On Mini Project — Try It Yourself' },
          { type: 'text', content: 'Paste this into a Jenkinsfile in any small repo with a package.json to see a real multi-stage pipeline run.' },
          {
            type: 'code', code: `pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Install') {
            steps { sh 'npm install' }
        }
        stage('Test') {
            steps { sh 'npm test -- --reporters=default --reporters=jest-junit' }
        }
        stage('Build') {
            steps { sh 'npm run build' }
        }
    }
    post {
        always {
            junit 'junit.xml'
        }
    }
}
// Push this file, create a Jenkins Pipeline job pointing at the repo,
// click "Build Now" — watch each stage light up green/red in real time.`
          },
          ...jenkinsRealWorldInteractiveBlocks,
          jenkinsPrToProdFilm,
          {
            type: 'quiz',
            question: 'An organization needs self-hosted CI with full control and complex custom pipelines, and already has a large legacy plugin ecosystem. Which tool fits best, and why?',
            options: [
              { id: 'a', text: 'GitHub Actions, because it requires zero infrastructure management' },
              { id: 'b', text: 'Jenkins, because it is free, self-hosted with full control, and has 1800+ plugins for any language/stack' },
              { id: 'c', text: 'Neither — manual deployment scripts are always simpler' },
              { id: 'd', text: 'GitLab CI, because it only works with GitHub repos' },
            ],
            correct: 'b',
            explanation: "Jenkins is the right fit precisely when an org needs to run CI on their own infrastructure (on-prem/self-hosted), wants full control over the pipeline, and already depends on its enormous plugin ecosystem. GitHub Actions trades that control for zero infrastructure management and tight GitHub integration, which is great for repos already living on GitHub but introduces vendor lock-in and can get expensive at high build volume — the right tool depends on the org's hosting and ecosystem constraints, not raw popularity.",
            retryQuestion: {
              question: 'A startup with no existing infrastructure team, a repo already on GitHub, and a desire to minimize ops overhead is choosing a CI tool. Which factor most strongly favors GitHub Actions over Jenkins here?',
              options: [
                { id: 'a', text: 'GitHub Actions has more plugins than Jenkins' },
                { id: 'b', text: 'Zero infrastructure to provision or maintain — no one has to run, patch, or scale a Jenkins server' },
                { id: 'c', text: 'GitHub Actions is always free regardless of usage' },
                { id: 'd', text: 'Jenkins cannot integrate with GitHub at all' },
              ],
              correct: 'b',
              explanation: "For a small team with no dedicated infrastructure/ops capacity, the biggest practical cost of Jenkins isn't the tool itself — it's running, patching, and scaling the Jenkins server (and its agents) over time. GitHub Actions removes that entire category of work since GitHub manages the runners, which matters far more for this specific team than Jenkins' larger plugin ecosystem (which this team likely won't need to its full extent anyway).",
            },
          },
        ],
      },

      // ── SECTION 6: ECOSYSTEM ────────────────────────────────────────────────
      {
        title: '🔗 Ecosystem',
        blocks: [
          { type: 'simple-box', emoji: '🔗', content: "Jenkins on its own is a conductor with no orchestra — it knows exactly when to start the music, but it needs Docker to provide the instruments (consistent environments), Git to provide the sheet music (the single source of truth), and Slack to tell the audience how the performance went. So if Jenkins can already run any shell command, why does it need these other tools instead of just scripting everything itself? Because Jenkins's job is orchestration, not state — it shouldn't own your source history, your runtime environment, or your notification channel any more than a Java `@Scheduled` job should also be your database and your logging framework. Each tool stays replaceable and independently testable. The QA cost of skipping this separation shows up fast: a pipeline that hand-rolls its own environment setup instead of using Docker drifts out of sync with what developers run locally, and 'green in Jenkins, red on my machine' becomes a recurring incident instead of a rare one." },
          { type: 'heading', text: 'How Jenkins Fits Into the Bigger Picture' },
          { type: 'text', content: 'On its own, Jenkins is an orchestrator — it does not build, test, or deploy anything itself, it calls out to other tools to do that work on a trigger. Its real value comes from being wired into a version control system that triggers it, a container runtime that gives every build a clean reproducible environment, a code quality scanner that gates merges on more than just "tests passed," and a notification system that closes the loop back to humans.' },
          {
            type: 'visual', variant: 'boxes',
            title: 'Jenkins Ecosystem — Who Talks to Whom',
            items: [
              { icon: '🐙', label: 'Git / GitHub', desc: 'webhook triggers Jenkins on push/PR' },
              { arrow: true },
              { icon: '🔧', label: 'Jenkins', desc: 'orchestrates the pipeline stages' },
              { arrow: true },
              { icon: '🐳', label: 'Docker', desc: 'provides clean, reproducible build agents', highlight: true },
              { arrow: true },
              { icon: '🔍', label: 'SonarQube', desc: 'gates merges on code quality/coverage' },
              { arrow: true },
              { icon: '💬', label: 'Slack / Email', desc: 'notifies the team of pass/fail', highlight: true },
            ],
            note: 'Each tool does one job well — Git triggers, Jenkins orchestrates, Docker isolates, SonarQube gates, Slack notifies.',
          },
          ...jenkinsEcosystemInteractiveBlocks,
          { type: 'heading', text: 'Three Key Relationships' },
          {
            type: 'table',
            headers: ['Relationship', 'How They Work Together', 'What Problem It Solves'],
            rows: [
              ['Jenkins ↔ Git/GitHub', 'A webhook fires on every push/PR, triggering the pipeline automatically with zero manual clicks', 'Removes the human bottleneck — nobody can forget to run the tests before merging'],
              ['Jenkins ↔ Docker', 'Each pipeline run spins up fresh containers as build agents, guaranteeing the same Node/Java/Python version every time', 'Eliminates "works on my machine" — the CI environment is identical for every single build'],
              ['Jenkins ↔ Kubernetes', 'Jenkins can deploy the built Docker image directly to a K8s cluster as the final pipeline stage (kubectl apply)', 'Connects "code merged" to "code running in staging/production" without a manual deploy step'],
              ['Jenkins ↔ SonarQube', 'A pipeline stage runs a SonarQube scan and the Quality Gate decides pass/fail before allowing merge', 'Blocks not just broken code but code with new vulnerabilities, duplication, or dropping test coverage'],
            ]
          },
          { type: 'heading', text: 'Where Jenkins Sits Next to Other QA/DevOps Tools' },
          { type: 'text', content: 'In a typical pipeline: Git triggers Jenkins → Jenkins spins up a Docker container to build the app → runs unit tests, then Selenium/Playwright E2E tests inside another container → SonarQube scans for quality gates → on success, Jenkins pushes the image to a registry and triggers a Kubernetes deploy → Slack announces the result. QA engineers most often touch Jenkins when adding or debugging the test stages of this pipeline.' },
          jenkinsPluginEcosystemFilm,
          {
            type: 'quiz',
            question: 'What is the core benefit of Jenkins spinning up a fresh Docker container as the build agent for every single pipeline run?',
            options: [
              { id: 'a', text: 'It makes the pipeline YAML shorter' },
              { id: 'b', text: 'It guarantees the exact same Node/Java/Python version every time, eliminating "works on my machine" CI failures' },
              { id: 'c', text: 'It removes the need for a Jenkinsfile' },
              { id: 'd', text: 'It automatically deploys to production' },
            ],
            correct: 'b',
            explanation: 'Without fresh containers, a Jenkins agent\'s installed tool versions can drift over time (a plugin update, a manually-installed dependency, an OS patch) — causing a build to pass on one run and mysteriously fail on another with no code change. Spinning up a fresh Docker container pinned to a specific image guarantees every single build starts from byte-identical tooling, the same root cause class that "works on my machine" describes for developer laptops.',
            retryQuestion: {
              question: 'A Jenkins pipeline pins its build container to `maven:3.9.6-eclipse-temurin-17` rather than just `maven:latest`. Why does pinning the exact tag matter?',
              options: [
                { id: 'a', text: 'It makes the build run faster' },
                { id: 'b', text: '`maven:latest` can silently point to a different, newer image over time, reintroducing the exact version-drift problem a pinned image was meant to prevent', },
                { id: 'c', text: 'Jenkins cannot pull images without an exact tag' },
                { id: 'd', text: 'It removes the need for a Dockerfile entirely' },
              ],
              correct: 'b',
      "explanation": "`:latest` is not a fixed version — it is a moving pointer that gets reassigned to whatever image was most recently published under that tag. A pipeline using `maven:latest` can quietly start building with a different Maven/JDK version next month with zero code change, recreating the same \"build passed yesterday, fails today\" drift problem that pinning a Docker image was supposed to solve in the first place.",
    }
  },
  {
    type: 'feynman-checkpoint',
    prompt: 'Explain how parallel test execution in Jenkins affects resource management, and why a test team should care, in simple terms (as if explaining to a 5-year-old).',
    promptTr: 'Jenkins\'te paralel test koşumunun kaynak yönetimini (CPU/Memory/Network) nasıl etkilediğini ve test ekibinin bunu neden önemsemesi gerektiğini, 5 yaşındaki bir çocuğa anlatır gibi (teknik jargon kullanmadan) basit terimlerle açıkla.',
    keywords: [
      ['paralel', 'parallel', 'aynı anda', 'concurrent', 'simultaneous'],
      ['kaynak', 'resource', 'cpu', 'ram', 'hafıza', 'memory', 'sunucu', 'agent', 'executor'],
      ['yavaş', 'slow', 'çökme', 'crash', 'limit', 'darboğaz', 'bottleneck']
    ],
    modelAnswerEn: 'Running tests in parallel is like cooking multiple dishes on a stove at the same time. It makes dinner ready much faster, but if you put too many pots on the stove, you run out of burners or gas (CPU and memory), and everything might burn (crash). Test teams need to balance speed with how much resources they have.',
    modelAnswerTr: 'Paralel test koşmak, ocaktaki tüm gözlerde aynı anda farklı yemekler pişirmek gibidir. Akşam yemeği çok daha hızlı hazır olur, ama ocağa bir anda çok fazla tencere koyarsan gaz yetmeyebilir veya ocak taşabilir (CPU ve RAM tükenir, sistem çöker). Bu yüzden hızı ve kaynakları dengede tutmalıyız.',
    minScore: 2
  }
],
},

      // ── SECTION 7: INTERVIEW Q&A ───────────────────────────────────────────
      {
        title: '💼 Jenkins Interview Questions',
        blocks: [
          jenkinsInterviewBuildLifecycleFilm,
          {
            type: 'step-animation',
            title: { tr: 'Mülakatta Sık Sorulan: Build Neden Kuyrukta Bekliyor', en: 'Common Interview Question: Why Is My Build Waiting in the Queue' },
            steps: [
              { id: 1, icon: '🕒', label: { tr: 'İstek kuyruğa girer', en: 'Request enters the queue' }, detail: { tr: 'Webhook veya manuel tetikleme build isteğini Build Queue\'suna koyar; henüz hiçbir executor tahsis edilmedi.', en: 'A webhook or manual trigger places the build request in the Build Queue; no executor has been assigned yet.' } },
              { id: 2, icon: '⚙️', label: { tr: 'Uygun executor aranır', en: 'A matching executor is searched' }, detail: { tr: 'Jenkins, gerekli label\'a (docker, linux vb.) sahip boş bir agent/executor arar.', en: 'Jenkins looks for a free agent/executor that matches the required label (docker, linux, etc.).' } },
              { id: 3, icon: '📁', label: { tr: 'Workspace ayrılır', en: 'A workspace is allocated' }, detail: { tr: 'Bulunan executor kendi Workspace dizinini oluşturur ve kaynak kodu checkout eder.', en: 'The found executor creates its own Workspace directory and checks out the source code.' } },
              { id: 4, icon: '🔧', label: { tr: 'Pipeline koşar', en: 'The pipeline runs' }, detail: { tr: 'Stage\'ler bu workspace içinde çalışır; post {} ile artifact\'ler arşivlenir.', en: 'Stages run inside this workspace; post {} archives the artifacts.' } },
              { id: 5, icon: '🚦', label: { tr: 'Tüm executor\'lar meşgulse bekleme uzar', en: 'If all executors are busy, the wait grows' }, detail: { tr: 'Bu bir pipeline hatası değildir — agent/executor KAPASİTE sorunudur; mülakatın doğru cevabı budur.', en: 'This is not a pipeline bug — it is an agent/executor CAPACITY issue; that is the correct interview answer.' } },
            ],
          },
          {
            type: 'code-playground',
            relatedTopicId: 'jenkins-ci-cd',
            id: 'jenkins-interview-build-lifecycle-practice',
            label: { tr: 'Pratik: Bir Mülakat Sorusuna Kod Üzerinden Cevap Ver', en: 'Practice: Answer an Interview Question Through Code' },
            language: 'groovy',
            task: {
              tr: 'Amaç: "Build\'im neden başlamıyor?" mülakat sorusuna, agent/executor kapasitesini gösteren bir Jenkinsfile parçasıyla cevap vermek. Java analojisi: bir thread pool\'da tüm thread\'ler meşgulse yeni görev nasıl kuyrukta beklerse, Jenkins executor\'ları da aynı şekilde davranır.',
              en: 'Goal: answer the "Why isn\'t my build starting?" interview question with a Jenkinsfile snippet that shows agent/executor capacity. Java analogy: just as a new task waits in the queue when every thread in a thread pool is busy, Jenkins executors behave the same way.',
            },
            explanation: {
              tr: 'TODO yerlerini doldur: agent label\'ı ile hangi executor havuzunun kullanılacağını belirt, ardından bir stage ekle.',
              en: 'Fill in the TODOs: specify which executor pool to use via the agent label, then add a stage.',
            },
            code: {
              tr: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
              en: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
            },
            starterCode: {
              tr: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
              en: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
            },
            solutionCode: {
              tr: `pipeline {
    agent { label 'linux' }
    stages {
        stage('Test') { steps { sh 'pytest tests/' } }
    }
}`,
              en: `pipeline {
    agent { label 'linux' }
    stages {
        stage('Test') { steps { sh 'pytest tests/' } }
    }
}`,
            },
            expected: {
              tr: `'linux' etiketli bir executor bulunursa build hemen başlar; bulunamazsa kuyrukta bekler.`,
              en: `If an executor labeled 'linux' is found, the build starts immediately; otherwise it waits in the queue.`,
            },
            hints: [
              { tr: 'agent { label \'linux\' } belirli bir executor grubunu hedefler.', en: 'agent { label \'linux\' } targets a specific executor group.' },
              { tr: 'Etiketle eşleşen boş bir executor yoksa build kuyrukta bekler, bu bir hata değildir.', en: 'If there is no free executor matching the label, the build waits in the queue — this is not a bug.' },
              { tr: 'sh adımı steps {} içinde çalışır, agent bloğunun dışında değil.', en: 'The sh step runs inside steps {}, not outside the agent block.' },
            ],
            xpReward: 12,
          },
          {
            type: 'interview-questions',
              relatedTopicId: 'jenkins-ci-cd',
            topic: 'Jenkins CI/CD',
            questions: [
              // ── BASIC ──────────────────────────────────────────
              {
                level: 'basic',
                q: { en: 'What is Jenkins and why is it used in software development?' },
                a: { en: 'Jenkins is an open-source CI/CD automation server written in Java. Every time a developer pushes code, Jenkins automatically builds, tests, and optionally deploys it. It catches bugs within minutes of committing, reduces manual work, and ensures consistent quality on every change. In QA, Jenkins is where our test suites live and run — every commit triggers our Selenium, pytest, or Playwright tests automatically.' },
              },
              {
                level: 'basic',
                q: { en: 'What is the difference between Continuous Integration and Continuous Delivery?' },
                a: { en: 'CI (Continuous Integration) automatically builds and tests every code commit — catching bugs early. CD (Continuous Delivery) extends CI by auto-deploying to staging after tests pass, but requires human approval for production. Continuous Deployment goes further — even production is fully automatic. In QA: CI is where our test suite runs; CD ensures we\'re always testing the latest deployed code.' },
              },
              {
                level: 'basic',
                q: { en: 'What is a Jenkinsfile and where does it live?' },
                a: { en: 'A Jenkinsfile is a text file that defines the entire CI/CD pipeline as code using Groovy-based DSL. It lives in the root of your source repository — versioned in Git, code-reviewed in PRs, and evolving with the codebase. This "Pipeline as Code" approach replaced clicking through Jenkins GUI. Benefits: history, rollback, team review, and consistency across environments.' },
              },
              {
                level: 'basic',
                q: { en: 'What are the main sections of a Declarative Jenkins Pipeline?' },
                a: { en: 'Key sections: "pipeline" (root block), "agent" (where to run — any, docker, label), "stages" (container for all stages), "stage" (one logical step: Build, Test, Deploy), "steps" (actual commands: sh, echo, git), and "post" (actions after completion: always, success, failure, unstable). The "environment" block holds variables and credentials. Think: pipeline = factory, stages = departments, steps = individual actions.' },
              },
              {
                level: 'basic',
                q: { en: 'What is the difference between sh and bat in a Jenkinsfile?' },
                a: { en: '"sh" executes shell commands on Linux/Mac agents. "bat" runs batch commands on Windows agents. For cross-platform pipelines, use isUnix() to branch. In QA automation, "sh" is almost always used since CI servers typically run Linux. Modern teams avoid the OS question entirely by using Docker agents — the container OS is always Linux regardless of where Jenkins runs.' },
              },
              // ── INTERMEDIATE ────────────────────────────────────
              {
                level: 'intermediate',
                q: { en: 'What is the difference between post { always }, post { success }, and post { failure }?' },
                a: { en: 'post { always } runs regardless of result — use for cleanup, archiving artifacts, and publishing test reports (you need reports ESPECIALLY when tests fail). post { success } runs only when all stages pass — use for deployment and success notifications. post { failure } runs only when the build fails — use for Slack alerts. Key QA rule: always archive test reports in "always", never only in "success".' },
              },
              {
                level: 'intermediate',
                q: { en: 'How do you pass credentials (passwords, API tokens) securely in Jenkins?' },
                a: { en: 'Jenkins has a built-in Credentials store (Manage Jenkins → Credentials). You store secrets there (username/password, secret text, SSH key, certificate). In Jenkinsfile, reference them with credentials("id") in the environment block. Jenkins injects them as environment variables masked as "****" in logs. Never hardcode credentials in Jenkinsfile — they get committed to Git and become visible to everyone with repo access.' },
              },
              {
                level: 'intermediate',
                q: { en: 'How do you trigger a Jenkins build only when code is pushed to a specific branch?' },
                a: { en: 'Use the "when" directive inside a stage: when { branch "main" }. For PR builds: when { changeRequest() }. For multiple branches: when { anyOf { branch "main"; branch "develop" } }. Alternatively, use Multibranch Pipeline with Branch Source plugin — Jenkins auto-creates a job per branch that has a Jenkinsfile. In QA: run smoke tests on every branch (2 min), full regression only on main (20 min).' },
              },
              {
                level: 'intermediate',
                q: { en: 'What is a Jenkins Agent and why use multiple agents?' },
                a: { en: 'A Jenkins Agent is a machine that runs the actual build/test work. The Controller (master) orchestrates but shouldn\'t execute jobs. Multiple agents enable: parallel execution across machines, OS-specific testing (Mac for Safari), running on real devices, and load distribution. Agents can be physical machines, VMs, or Docker containers. Label routing: agent { label "linux-docker" } sends the job to a matching agent.' },
              },
              {
                level: 'intermediate',
                q: { en: 'How do you archive test artifacts and make them downloadable from Jenkins?' },
                a: { en: 'Use archiveArtifacts: archiveArtifacts artifacts: "reports/**", allowEmptyArchive: true. This makes files downloadable from the build page. For HTML reports: publishHTML([reportDir: "reports", reportFiles: "index.html", reportName: "Test Report"]). For JUnit: junit "results/junit.xml" — shows trend graph in the job. Always use allowEmptyArchive: true to prevent failure when the build died before tests ran.' },
              },
              // ── ADVANCED ────────────────────────────────────────
              {
                level: 'advanced',
                q: { en: 'How would you design a Jenkins pipeline for 500+ Selenium tests that currently take 2 hours?' },
                a: { en: 'Split tests into parallel stages by module. Use 10 Docker agents each running 50 tests = 12 minutes instead of 2 hours. Use pytest-xdist within each agent for further parallelism. Tag tests: smoke (5 min, every PR), sanity (15 min, daily), regression (full, nightly/main-only). Cache pip dependencies with Docker layer caching or shared workspace. Track test distribution to keep stages balanced — no single stage should be 3x longer than others.' },
              },
              {
                level: 'advanced',
                q: { en: 'What is a Jenkins Shared Library and when would a QA team use it?' },
                a: { en: 'A Shared Library is Groovy code in a separate Git repo importable by any Jenkinsfile organization-wide. QA teams use it to: avoid duplicating Slack notification code across 20 Jenkinsfiles, standardize how reports are published, centralize credential handling, and create reusable pipeline templates. Usage: @Library("qa-lib") _ then call publishReport(dir: "reports") from any Jenkinsfile. Changes to the library immediately affect all pipelines that import it.' },
              },
              {
                level: 'advanced',
                q: { en: 'How do you debug a pipeline that works locally but fails in Jenkins?' },
                a: { en: 'Systematic approach: 1) Add sh "env" to print all environment variables — PATH differences cause 80% of issues. 2) Add sh "pwd && ls -la" to verify working directory and file existence. 3) Reproduce locally using the exact Docker image: docker run -it python:3.12-slim bash. 4) Use Jenkins "Replay" feature to modify Jenkinsfile without committing. 5) Check file permissions — Jenkins user may lack access. 6) Add withCredentials block to test credential injection. 7) Compare Java/Python versions between local and CI.' },
              },
              {
                level: 'advanced',
                q: { en: 'How do you handle flaky tests without blocking deployments?' },
                a: { en: 'Three-layer strategy: 1) Auto-retry: pytest --reruns 3 --reruns-delay 5 — only fails after 3 consecutive failures. 2) Isolation: tag flaky tests with @pytest.mark.flaky, run them in a separate stage using currentBuild.result = "UNSTABLE" instead of letting them fail the build. 3) Tracking: maintain a flaky test registry (JIRA + Allure history) — quarantine any test flaking >3 times/week. The deployment pipeline only uses the non-flaky tests as a hard gate; flaky test results are informational.' },
              },
              {
                level: 'advanced',
                q: { en: 'How do you secure a Jenkins instance in production?' },
                a: { en: 'Key measures: 1) Enable Matrix Authorization — per-user/group permissions (devs can see but not configure). 2) LDAP/Active Directory integration for corporate SSO. 3) Credentials plugin — zero secrets in Jenkinsfile. 4) Run behind nginx with HTTPS and proper headers (X-Frame-Options, CSP). 5) Disable Jenkins CLI or restrict to localhost. 6) Pin and audit plugin versions — unreviewed plugins are an attack surface. 7) Role-Based Strategy plugin for team-level isolation. 8) Enable CSRF protection (on by default in modern Jenkins).' },
              },
              // ── BASIC (extra) ──────────────────────────────────
              { level: 'basic', q: { en: 'Your team wants to quickly prototype a build job without writing Groovy, but later needs it versioned in Git. Which Jenkins job type fits each phase, and how do you migrate?' }, a: { en: "Freestyle jobs are configured entirely through the Jenkins UI — fast to prototype, but configuration lives only in Jenkins' internal XML, not in your repo, so it can't be code-reviewed or rolled back via Git. Pipeline jobs (Jenkinsfile) version the entire CI/CD logic as code in your repository, enabling PR review, history, and reuse across branches. The migration path: prototype quickly with Freestyle to validate the build steps work, then translate those exact steps into a declarative Jenkinsfile and commit it before the job becomes a long-term dependency. In QA, almost every test pipeline should end up as a Jenkinsfile — a Freestyle job for nightly regression becomes invisible technical debt nobody can review." } },
              { level: 'basic', q: { en: 'Your CI takes 2 extra minutes to start testing because Jenkins polls the Git repo for changes every 5 minutes. How do you make builds trigger instantly instead?' }, a: { en: "Replace SCM polling (pollSCM) with a webhook: GitHub/GitLab pings Jenkins' /github-webhook/ endpoint the moment a push happens, triggering the build within seconds instead of waiting for the next poll cycle. Polling also wastes resources by repeatedly checking a repo that hasn't changed, while webhooks are push-based and only fire on actual events. The tradeoff is that webhooks require Jenkins to be reachable from the Git host, whereas polling works even when Jenkins can't be reached externally. For QA pipelines where fast feedback matters, webhooks are the default choice; polling is a fallback for restricted network setups." } },
              { level: 'basic', q: { en: "A new teammate finds the classic Jenkins UI confusing when trying to see which pipeline stage failed. What feature would you point them to, and why?" }, a: { en: "Blue Ocean is Jenkins' modern UI that visualizes a pipeline as a left-to-right flow of stages, with the failed stage highlighted in red and its logs one click away — far easier to scan than the classic UI's flat console log. It's particularly useful for QA pipelines with many parallel stages (unit, smoke, regression, deploy), where the classic UI just shows a wall of text but Blue Ocean shows exactly which parallel branch failed. It doesn't change pipeline behavior, only the visualization layer, so adopting it requires no Jenkinsfile changes. For teams onboarding new QA engineers, Blue Ocean significantly shortens the time to diagnose 'why did the build fail'." } },
              { level: 'basic', q: { en: 'QA wants the same Jenkinsfile to run either a quick smoke suite or the full regression suite, decided at trigger time. How do you implement this without two separate pipelines?' }, a: { en: "Use parameterized builds: declare a parameter (parameters { choice(name: 'SUITE', choices: ['smoke', 'regression'], description: '...') }), then branch the test command based on params.SUITE inside a stage. When triggering manually, Jenkins shows a dropdown to pick the suite; when triggered by a webhook, you can default to 'smoke' for fast feedback. This avoids maintaining two near-identical Jenkinsfiles that drift apart over time. Java analogy: like a single test runner class accepting a command-line argument for which test group to execute, instead of duplicating the whole class per group." } },
              { level: 'basic', q: { en: "Your Jenkinsfile needs to publish JUnit results and send Slack alerts, but you don't want to write that integration code from scratch. What's the Jenkins-native way to get this functionality?" }, a: { en: "Install the relevant plugins — the JUnit plugin adds the junit step to parse and visualize test XML reports with trend graphs, and the Slack Notification plugin adds a slackSend step usable directly in post blocks. Jenkins' plugin ecosystem covers most common integrations (Git, Docker, JIRA, Allure, email) so you rarely need custom Groovy for standard tasks. The catch for QA infra: plugins must be reviewed and version-pinned, since an unreviewed or outdated plugin is both a security and stability risk on a CI server everyone depends on." } },
              { level: 'basic', q: { en: "Two stages in your Jenkinsfile run on different agents, and a file created in stage 1 (a test report) goes missing in stage 2. What's actually happening?" }, a: { en: "Each Jenkins agent has its own separate workspace — files written in stage 1 on Agent A simply don't exist on Agent B's filesystem in stage 2, there's no automatic syncing between agents. The fix is to either pin both stages to the same agent (agent { label 'same-node' } at the top level instead of per-stage), or explicitly use stash in stage 1 and unstash in stage 2 to transfer specific files between agents. For QA, this commonly bites teams running build on one agent and tests on another — test reports generated mid-pipeline need an explicit stash/unstash to survive the agent switch." } },
              { level: 'basic', q: { en: "You need each test run's report to be uniquely named so historical runs don't overwrite each other. What Jenkins environment variable would you use, and how?" }, a: { en: 'BUILD_NUMBER (or BUILD_ID) is automatically injected by Jenkins into every pipeline run, incrementing with each execution — reference it as ${env.BUILD_NUMBER} in a Jenkinsfile to name report files like results-${env.BUILD_NUMBER}.xml. This is more reliable than timestamps for ordering builds, since BUILD_NUMBER is guaranteed strictly increasing and unique per job. Combine with JOB_NAME and GIT_COMMIT for fully traceable artifacts: which job, which run, exactly which commit produced this report. Java analogy: like a database auto-increment primary key versus relying on a wall-clock timestamp that could theoretically collide.' } },
              { level: 'basic', q: { en: "A senior engineer says your team's Jenkinsfile, written with `node { }` blocks and `if/else` Groovy logic, is 'Scripted' style and recommends switching to 'Declarative'. What's actually different, and is the rewrite worth it?" }, a: { en: "Scripted pipelines are essentially full Groovy programs (start with node {}), giving complete programming flexibility but making review and validation harder — syntax errors often only surface at runtime. Declarative pipelines use a fixed, structured syntax (pipeline { agent { } stages { } }) that's more restrictive but easier to read, lint, and validate before running. For QA pipelines that mostly do build → test → report → notify, Declarative covers 95% of needs and is worth the migration; Scripted should be reserved for genuinely complex branching logic that Declarative's `script {}` escape hatch can't cleanly express." } },
              { level: 'basic', q: { en: "What's the difference between the Jenkins Controller and a Jenkins Agent, and why shouldn't your test suite run directly on the Controller?" }, a: { en: "The Controller (formerly master) is the central Jenkins process that schedules jobs, serves the UI, and stores configuration — it's meant to orchestrate, not execute heavy workloads. Agents are separate machines (or containers) that actually run the build/test steps; the Controller dispatches work to them based on labels. Running a 500-test Selenium suite directly on the Controller risks starving the entire Jenkins instance of resources, potentially making the UI unresponsive for everyone or crashing the scheduler for all other teams' jobs. Best practice: keep the Controller job-execution-free (executors: 0) and route all real work to labeled agents." } },
              { level: 'basic', q: { en: "Your QA lead wants a quick visual answer to 'which stage usually takes longest across the last 20 runs' without digging through logs. What Jenkins feature gives this at a glance?" }, a: { en: "The Pipeline Stage View (visible on the classic job page, more polished in Blue Ocean) renders a grid where each row is a build and each column is a stage, color-coded by duration and pass/fail — so a consistently slow 'Regression Tests' column is visible immediately across many runs. This is the fastest way to spot a stage that's degrading over time before it becomes a team complaint. It requires no extra configuration beyond using named stages in a Jenkinsfile — the visualization is automatic." } },
              // ── INTERMEDIATE (extra) ────────────────────────────
              { level: 'intermediate', q: { en: 'Your pipeline runs Chrome and Firefox test suites in parallel, but deploy must wait until BOTH finish, not just whichever finishes first. How do you structure this in a Jenkinsfile?' }, a: { en: "Use the parallel step inside a stage: stage('Tests') { steps { parallel(chrome: { ... }, firefox: { ... }) } } — Jenkins waits for ALL branches inside that parallel block to complete before moving to the next stage, so a 'Deploy' stage placed after it naturally blocks until both browsers finish. If you want the build to fail only when ALL parallel branches fail, wrap individual branches in catchError so one failing branch doesn't immediately abort the others. This is different from fire-and-forget background steps — parallel() is a synchronization point, similar to calling .join() on multiple threads in Java before proceeding." } },
              { level: 'intermediate', q: { en: "Your pipeline auto-deploys to staging, but production deploys must wait for a human to click 'approve' first. How do you implement this gate in a Jenkinsfile?" }, a: { en: "Use the input step inside a stage: input message: 'Deploy to production?', submitter: 'qa-leads' — the pipeline pauses, showing a button in the Jenkins UI, and only continues once an authorized user clicks it. Combine with a timeout() so the pipeline doesn't hang forever waiting for an approval that never comes — e.g., timeout(time: 24, unit: 'HOURS') { input ... }. This is the Jenkins-native equivalent of a manual gate in GitHub Actions' environment protection rules, and it's the standard way QA enforces 'tests must pass AND a human signs off' before prod." } },
              { level: 'intermediate', q: { en: 'A flaky Selenium test occasionally hangs forever instead of failing, blocking the entire pipeline for hours until someone notices. How do you prevent one hung test from blocking CI indefinitely?' }, a: { en: "Wrap the test stage in timeout(time: 15, unit: 'MINUTES') { sh 'pytest tests/' } — if the stage exceeds 15 minutes, Jenkins forcibly aborts it and marks the build as failed instead of hanging until someone manually intervenes. Set the test framework's own internal timeouts too (pytest-timeout, Playwright's test.setTimeout) as a first line of defense, with the Jenkins-level timeout as the safety net catching cases the framework-level timeout missed. Without this, a single hung test can silently occupy an agent for hours, blocking every other build queued behind it." } },
              { level: 'intermediate', q: { en: 'Your Jenkins agents are running out of disk space because old test artifacts and node_modules from past builds accumulate in the workspace. How do you fix this?' }, a: { en: "Add cleanWs() at the start or in a post { always { cleanWs() } } block to wipe the workspace after each build, ensuring every run starts from a truly clean checkout. For more granular control, deleteDir() removes just the current directory's contents. Also configure job-level 'Discard Old Builds' (buildDiscarder in the options block) to limit how many old build records and artifacts Jenkins retains. Without workspace cleanup, QA pipelines that npm install or pip install fresh dependencies each run can silently consume tens of GB across dozens of stale workspaces." } },
              { level: 'intermediate', q: { en: 'Developers keep creating feature branches, and QA wants a dedicated test pipeline auto-created for each one without manually configuring a new Jenkins job every time. What Jenkins feature solves this?' }, a: { en: "Multibranch Pipeline automatically scans the repository and creates a sub-job for every branch (and PR) that contains a Jenkinsfile, removing it automatically once the branch is deleted or merged. This means QA's test pipeline runs identically on main, develop, and every feature/* branch without anyone touching Jenkins configuration. Combine with a when { branch 'main' } guard inside stages that should only run on specific branches (e.g., full regression only on main, quick smoke on feature branches) to avoid running the expensive suite on every throwaway branch." } },
              { level: 'intermediate', q: { en: 'Different microservices in your monorepo need different JDK and Node.js versions for their test suites, but your Jenkins agents only have one version installed globally. How do you handle this per-pipeline without provisioning separate agents?' }, a: { en: "Use the tools block: tools { jdk 'jdk17'; nodejs 'node20' } at the top of the pipeline — Jenkins downloads/configures the specified tool version and adds it to PATH just for that pipeline run, without affecting other concurrent jobs on the same agent. This avoids the fragile alternative of manually managing PATH or using tools like jenv/nvm inside shell steps. For QA test images, an even cleaner approach is a Docker agent pinned to the exact version needed (agent { docker 'node:20' }), sidestepping the host-tools problem entirely." } },
              { level: 'intermediate', q: { en: "QA needs to run the same test suite against Chrome, Firefox, and Edge, across both Windows and Linux agents — that's 6 combinations. Writing 6 near-identical stages would be unmaintainable. What Jenkins feature handles this cleanly?" }, a: { en: "The Matrix directive in a Declarative pipeline generates a stage per combination of axes you define: matrix { axes { axis { name 'BROWSER'; values 'chrome', 'firefox', 'edge' } axis { name 'OS'; values 'linux', 'windows' } } stages { ... } } — Jenkins automatically creates and runs all 6 combinations, each with BROWSER and OS available as environment variables inside the stage. You can exclude invalid combinations with the excludes block. This replaces what would otherwise be 6 copy-pasted stages that inevitably drift out of sync when someone updates one but forgets the others." } },
              { level: 'intermediate', q: { en: 'Two different Jenkins pipelines (one for nightly regression, one for a manual hotfix test) both need exclusive access to the same shared staging environment, and running simultaneously corrupts shared test data. How do you prevent that without manually coordinating via Slack?' }, a: { en: "Install the Lockable Resources plugin and wrap the staging-dependent stage in lock('staging-env') { ... } in both Jenkinsfiles — Jenkins ensures only one pipeline holds the lock at a time, automatically queuing the second pipeline until the first releases it. This is essentially a distributed mutex for CI pipelines, solving the same problem as a database row lock but for a shared external resource Jenkins itself doesn't control. Without it, teams either accept flaky cross-pipeline test pollution or resort to fragile manual scheduling, which inevitably gets violated under deadline pressure." } },
              { level: 'intermediate', q: { en: "Your test stage occasionally fails due to a transient network blip when pulling test data from an external API, not a real bug. You don't want to mask real failures, but also don't want false alarms paging someone at 2am. What's the right Jenkins-native fix?" }, a: { en: "Use the retry() option around just that specific stage: retry(2) { sh 'pytest tests/external_api/' } — Jenkins reruns the stage up to 2 additional times only if it fails, succeeding silently if a retry passes, which absorbs genuinely transient blips without masking a consistently failing test (which will still fail all 3 attempts). Don't apply retry() pipeline-wide, since that would also hide real flaky-test problems that deserve investigation. Separately, disableConcurrentBuilds() in the options block prevents two simultaneous runs of the same pipeline from fighting over the same external resource." } },
              { level: 'intermediate', q: { en: 'Default Jenkins email notifications are a wall of plain text that nobody reads carefully, so flaky test alerts get ignored until something breaks for real. How do you make failure notifications actually actionable?' }, a: { en: "Install the Email Extension (email-ext) plugin, which lets you build HTML email templates with build status color-coding, direct links to the failing stage/console log, and conditional triggers (only send on status CHANGE from green to red, not on every red build in a row) — this cuts notification fatigue dramatically. Combine with Slack notifications (slackSend) for immediate team visibility, reserving email for less time-sensitive summaries. The key UX principle: notify on STATE CHANGE, not on every run, so a persistently red build pages once, not every 15 minutes." } },
              { level: 'intermediate', q: { en: 'Management wants a live dashboard showing pass/fail trends across all QA pipelines, not just whatever Jenkins shows natively. How do you get test result data out of Jenkins programmatically?' }, a: { en: "Jenkins exposes a REST API (GET /job/my-pipeline/lastBuild/testReport/api/json) that returns structured JSON with pass/fail counts, individual test case results, and duration — a dashboard tool (Grafana, a custom script, or Allure's own server) can poll this periodically to build trend charts independent of Jenkins' own UI. Authenticate using an API token generated per-user (Manage Jenkins → Users → Configure → API Token), never a plaintext password, and treat that token like any other credential. This API-plus-external-dashboard pattern is far more flexible than trying to force Jenkins' UI to show executive-level trends." } },
              { level: 'intermediate', q: { en: 'Your build pipeline and your test pipeline are currently one giant Jenkinsfile, but you want to trigger the test pipeline automatically from multiple different build pipelines (Java service, Python service) without duplicating test logic. How?' }, a: { en: "Split them into separate Jenkins jobs, and from each build pipeline's Jenkinsfile, call build job: 'qa-test-pipeline', parameters: [string(name: 'SERVICE', value: 'java-service')] — this triggers the downstream test pipeline as its own job run, passing along whatever parameters it needs, and can optionally wait for its result with wait: true to fail the build pipeline if tests fail. This decouples 'how to build service X' from 'how to test anything', so the test pipeline logic lives in exactly one place regardless of how many upstream build pipelines call it." } },
              { level: 'intermediate', q: { en: 'Your QA team rotates the test database password monthly for security. Currently this means editing the Jenkinsfile every month to update a hardcoded value. How should this actually be handled?' }, a: { en: "It shouldn't be hardcoded at all — store the password in the Jenkins Credentials store once, referenced in the Jenkinsfile by a stable credential ID (credentials('test-db-password')) that never changes. When the password rotates monthly, you update the VALUE in Manage Jenkins → Credentials, not the Jenkinsfile — zero code changes, zero redeploys. This is exactly the problem Jenkins Credentials is designed to solve: decoupling 'which secret' (stable, in code) from 'what is the secret's current value' (rotates, in Jenkins' encrypted store)." } },
              { level: 'intermediate', q: { en: 'Your fixed pool of 5 Jenkins agents is often idle overnight but completely saturated during the day when everyone pushes code, causing long test queue times at peak hours. How do you fix this without buying more permanent hardware?' }, a: { en: "Use the Kubernetes plugin (or Docker Cloud / EC2 plugin) to provision agents dynamically — Jenkins spins up a fresh pod/container as an agent only when a job needs one, and tears it down when the job finishes, instead of maintaining a fixed pool that's idle most of the time. This scales naturally with actual demand: 20 agents spin up during a busy morning, 0 remain overnight, and you only pay for compute while jobs are actually running. Each ephemeral agent also starts from a clean, known-good image every time, eliminating the 'works on agent-3 but not agent-7' class of flaky-environment bugs from long-lived agents accumulating drift." } },
              { level: 'intermediate', q: { en: "You're debugging a Jenkinsfile syntax issue and want to test a fix quickly without committing 10 throwaway commits to the repo. What Jenkins feature lets you iterate fast, and what's its limitation?" }, a: { en: "The Replay feature (available on a completed pipeline run) lets you edit the Jenkinsfile's Groovy script in the Jenkins UI and immediately rerun it with that modification, without touching Git at all — perfect for rapid iteration while debugging. The limitation: Replay changes are NOT saved anywhere permanent — once you've found the fix, you must manually copy it back into the actual Jenkinsfile and commit it, or the next real trigger will run the old, unfixed version from Git. Replay is a debugging scratchpad, not a deployment mechanism — treat it like testing in a REPL before committing the real change to source." } },
              // ── ADVANCED (extra) ────────────────────────────────
              { level: 'advanced', q: { en: "Your Jenkins Controller's disk crashed, and with it 6 months of pipeline history, credentials, and job configs. How do you architect Jenkins to survive this, and what specifically must be backed up?" }, a: { en: "JENKINS_HOME contains everything that matters: job configs, build history, plugins, and the encrypted credentials store — back this entire directory up regularly to external storage (S3, NFS, a separate volume) on a schedule, plus before every Jenkins version upgrade. For true high availability, run the Controller on durable infrastructure with JENKINS_HOME on a persistent network volume rather than ephemeral local disk, so a Controller crash and restart on a new instance can reattach to the same data. Test the restore process periodically in a staging Jenkins instance — a backup nobody has ever successfully restored from is not actually a backup. For QA specifically, losing historical test trend data is often more painful than losing job configs, since it erases the ability to spot flaky-test patterns over time." } },
              { level: 'advanced', q: { en: "Your Jenkins Shared Library has grown to thousands of lines of Groovy used by every team's pipeline, but nobody tests it — bugs are only discovered when they break someone's production deploy. How do you bring this under test?" }, a: { en: "Use the Jenkins Pipeline Unit testing framework to unit test shared library functions in isolation, mocking Jenkins steps like sh or git so tests run fast without a real Jenkins instance. Structure the library so business logic (e.g., 'which stages should run based on branch name') is separated from Jenkins-specific glue code, making the logic itself trivially testable with plain Groovy/Spock tests. Treat the shared library exactly like production code: require PR review, run its own CI pipeline that runs these unit tests before merging changes, and version it (tag releases) so consuming Jenkinsfiles can pin to a known-good version instead of always tracking the library's potentially broken main branch." } },
              { level: 'advanced', q: { en: 'Your single Jenkins Controller handles 300 jobs across 10 teams, and the UI has become noticeably sluggish, builds queue for minutes even when agents are free. How do you diagnose and fix Controller-level performance issues?' }, a: { en: "First check executor count on the Controller itself — it should be 0, with all real work routed to agents; many performance issues trace back to someone running heavy jobs directly on the Controller. Check the plugin list for known-slow or abandoned plugins, since a single misbehaving plugin can degrade the entire UI thread. Tune JVM heap size and GC settings for the Controller process if memory pressure is the bottleneck, and consider splitting into multiple Controllers (one per business unit) if a single instance has genuinely outgrown vertical scaling. Often the real fix is architectural: move from a single shared Controller to Configuration-as-Code-provisioned Controllers per team, reducing blast radius and contention." } },
              { level: 'advanced', q: { en: "You need to upgrade Jenkins core and a dozen plugins, but the Controller is actively running pipelines for multiple teams around the clock — you can't just take it down whenever you want. How do you plan a safe upgrade?" }, a: { en: "Stand up a staging Jenkins instance restored from a recent JENKINS_HOME backup, apply the upgrade there first, and run a representative sample of real pipelines against it to catch plugin-compatibility breakage before touching production. Schedule the actual production upgrade during the lowest-traffic window and communicate it in advance so teams don't have pipelines mid-flight when the Controller restarts. Always read the plugin compatibility warnings Jenkins shows before upgrading — ignoring these is the most common cause of a broken post-upgrade instance. Keep the pre-upgrade JENKINS_HOME backup readily available so a rollback is a known, rehearsed procedure, not something improvised under pressure during an outage." } },
              { level: 'advanced', q: { en: 'Your org wants to let developers add a Jenkinsfile in their own PRs and have it auto-run, but a malicious or careless PR could write Groovy that reads other jobs\' credentials or makes arbitrary host calls. How do you allow this safely?' }, a: { en: "Enable the Script Security plugin's sandbox for untrusted pipeline code — pipelines from PR branches run inside a restricted Groovy sandbox that blocks dangerous operations (filesystem access outside the workspace, arbitrary Java reflection, reading other jobs' credentials) unless an admin explicitly approves a specific script signature. For Multibranch Pipelines built from forks specifically, enable 'discover pull requests from forks' settings carefully and consider requiring a build approval step for first-time external contributors, since fork PRs are the highest-risk category. Credentials should also be scoped — a PR-triggered build pipeline shouldn't have access to production deployment credentials at all, following least-privilege rather than relying solely on the sandbox." } },
              { level: 'advanced', q: { en: 'Your team wants production deploys to be gated not just on test pass/fail, but on live canary metrics (error rate, latency) after a partial rollout. How would you wire this into a Jenkins pipeline?' }, a: { en: "After deploying to a small percentage of traffic (canary), add a stage that polls your monitoring system's API (Prometheus, Datadog) in a loop for N minutes, comparing canary error rate/latency against a baseline threshold — fail the stage and trigger automatic rollback if metrics breach the threshold, or proceed to full rollout if they stay healthy. Implement this as a timeout()-wrapped polling loop rather than a fixed sleep, since waiting a fixed 10 minutes regardless of clearly-bad-early metrics wastes time and delays rollback. This pattern blurs the QA/SRE boundary — the canary stage needs its own alerting independent of the pipeline in case the pipeline itself hangs or crashes mid-rollout." } },
              { level: 'advanced', q: { en: 'Plugin updates keep breaking unrelated pipelines because of compatibility conflicts between plugins maintained by different vendors, and teams have started avoiding upgrades entirely out of fear. How do you establish sane plugin governance?' }, a: { en: "Maintain a tested, pinned plugin Bill of Materials (BOM) — a known-good combination of plugin versions validated together in staging before being rolled out to production, rather than letting each plugin auto-update independently and combinatorially explode the compatibility surface. Use Configuration as Code (JCasC) to declare the exact plugin set and versions as a versioned file, so the Controller's configuration is reproducible and reviewable like any other infrastructure code. Establish a regular (e.g., quarterly) upgrade cadence with a staging soak period, rather than either 'never upgrade' or 'auto-upgrade everything' — predictable cadence lets teams plan around it instead of being surprised." } },
              { level: 'advanced', q: { en: 'Your company has grown to 15 teams, each wanting their own Jenkins jobs, and manually configuring each one through the UI has become an unmaintainable bottleneck for the platform team. How do you scale Jenkins administration itself?' }, a: { en: "Adopt Configuration as Code (JCasC) to define Controller-level settings (security realm, credentials providers, tool installations) as YAML checked into Git, so the entire Controller configuration is reproducible and reviewable via PR, eliminating undocumented UI clicks nobody remembers making. For per-team job creation, use Job DSL or, better, Multibranch Pipeline + a standard Jenkinsfile template each team customizes in their own repo — this turns 'platform team manually creates a job' into 'team self-serves by adding a Jenkinsfile,' removing the platform team as a bottleneck. This is the same evolution as infrastructure moving from manually-clicked cloud consoles to Terraform." } },
              { level: 'advanced', q: { en: 'During long-running parallel Selenium Grid test stages (45+ minutes), agents occasionally go offline mid-test with no clear error, losing all progress for that stage. How do you diagnose and prevent this?' }, a: { en: "Check agent connection type first — JNLP/WebSocket agent connections can silently drop on flaky networks or aggressive corporate proxy idle-timeouts, especially over long-running stages with sparse output; switching to SSH-based agent connections often resolves this. Check the agent host's own resource limits — an agent OOM-killed by the OS due to memory pressure from 50 parallel Chrome instances looks identical to 'agent went offline' in Jenkins logs, but the real fix is resource limits per browser node, not a Jenkins setting. As a resilience measure regardless of root cause, structure long test stages to checkpoint progress (writing partial results to a mounted volume incrementally) so an agent disconnect mid-run doesn't lose 44 minutes of completed results, only the in-flight ones." } },
              { level: 'advanced', q: { en: 'Your cloud bill for ephemeral Jenkins agents (Kubernetes pods spun up per job) has tripled even though job count only grew 20%. How do you investigate and reduce ephemeral agent costs without slowing down CI?' }, a: { en: "First check if agent pods are over-provisioned relative to actual usage — a common mistake is requesting 4 CPU/8GB for every agent pod regardless of whether the job needs it; right-sizing resource requests per job type often cuts cost significantly with zero performance impact. Check agent idle/startup overhead — if image pulls are slow because images aren't cached on the Kubernetes nodes, you're paying for compute time spent just downloading the image; pre-pulling common base images onto nodes reduces this waste. Audit whether jobs are retaining agents longer than needed and consider spot/preemptible instances for the Kubernetes node pool, since CI workloads tolerate occasional preemption far better than production services do." } },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // TURKISH VERSION
  // ══════════════════════════════════════════════════════════════
  tr: {
    hero: {
      title: '🔧 Jenkins CI/CD',
      subtitle: 'Sürekli Entegrasyon ve Sürekli Dağıtım',
      intro: 'Jenkins\'i sıfırdan mülakat seviyesine taşı. Her commit\'te build\'leri otomatikleştir, QA araçlarınla entegre et ve yazılımı daha hızlı ve güvenle teslim et.',
    },
    seoAnswer: 'Jenkins, yazılım geliştirme sürecinde build, test ve deploy adımlarını otomatikleştiren açık kaynaklı bir CI/CD (Sürekli Entegrasyon/Sürekli Dağıtım) aracıdır. Bir Jenkinsfile ile tanımlanan pipeline, her commit\'te otomatik olarak Selenium, Playwright veya pytest testlerini çalıştırabilir ve sonucu ekibe raporlayabilir. QA mühendisi için en yaygın kullanım alanı, test paketini her pull request\'te otomatik koşturup regresyon hatalarını merge öncesinde yakalamaktır.',
    tabs: ['🎯 Giriş', '⚙️ Kurulum', '🔁 İlk Jenkinsfile', '🔐 Environment & Credentials', '🧪 pytest & JMeter', '🎭 Playwright', '📢 Slack & QA Reporting', '🚀 İleri Seviye', '🛠️ Gerçek Hayat', '🔗 Ekosistem', '💼 Mülakat S&C'],
    sections: [
      // ── SECTION 0: INTRODUCTION (TR) ──────────────────────────────────────
      {
        title: '🎯 Jenkins ve CI/CD Nedir?',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🤖',
            content: 'Jenkins, ekipteki yorulmaz bir robot asistan gibidir: bir developer kod push\'ladığında otomatik olarak build eder, her testi çalıştırır ve bir şey bozulduysa söyler — kimsenin butona basmasına gerek kalmadan, 7/24, hiçbir adımı atlamadan. Peki neden developer\'ların push\'lamadan önce build ve testleri kendi başlarına çalıştırmasına güvenmiyoruz? Çünkü deadline baskısı altında manuel adımlar insanların ilk atladığı şeydir — ve on developer\'ın her birinin yerel ortamı biraz farklıysa "benim makinemde çalışıyordu" doğrulanamaz hale gelir. Bu, bir Java ekibinin her commit öncesi `mvn verify`\'ı dürüstçe çalıştıracağına güvenmek yerine bir build server eklemesiyle aynı mantıktır: otomasyon, adımı atlama seçeneğini ortadan kaldırır. Gerçek maliyet production\'da ortaya çıkar — Jenkins\'in gerçekten çalıştırmadığı, "muhtemelen" testleri geçmiş tek bir commit\'in merge edilmesi, sessiz bir regresyonun müşteriye ulaşmasının tam olarak yoludur.',
          },
          {
            type: 'text',
            content: 'Modern yazılım geliştirmede onlarca developer günde birkaç kez kod gönderir. Otomasyon olmadan birisinin elle build alması, testleri çalıştırması ve deploy etmesi gerekir — bu yavaş, hatalı ve pahalıdır. Jenkins, CI/CD (Continuous Integration / Continuous Delivery) ile bunu çözer.',
          },
          { type: 'heading', text: 'Continuous Integration (CI)' },
          {
            type: 'text',
            content: 'CI, her kod push\'unda otomatik pipeline tetiklenmesi demektir: build → test → rapor. Hedef, hataları commit\'ten dakikalar sonra yakalamaktır — günler sonra değil. Testler geçerse kod "entegre" sayılır. Başarısız olursa developer anında bildirim alır.',
          },
          { type: 'heading', text: 'Continuous Delivery / Deployment (CD)' },
          {
            type: 'text',
            content: 'CD, CI\'yı bir adım ileri götürür: testler geçtikten sonra kod otomatik olarak staging\'e deploy edilir (Continuous Delivery — production için insan onayı gerekir) veya production\'a (Continuous Deployment — tamamen otomatik). QA\'da bu, test suite\'nin her zaman en son koda karşı çalıştığı anlamına gelir.',
          },
          {
            type: 'visual',
            variant: 'flow',
            title: 'CI/CD Pipeline Akışı',
            steps: [
              { num: '1', label: 'Kod Push', desc: 'Developer commit eder' },
              { num: '2', label: 'Build', desc: 'Derleme / bağımlılık' },
              { num: '3', label: 'Unit Test', desc: 'Hızlı geri bildirim' },
              { num: '4', label: 'Integration', desc: 'API + DB kontrol' },
              { num: '5', label: 'Staging Deploy', desc: 'Otomatik deploy' },
              { num: '6', label: 'E2E Test', desc: 'Selenium/Playwright' },
              { num: '7', label: 'Prod Deploy', desc: 'Manuel onay kapısı' },
            ],
          },
          {
            type: 'grid',
            cols: 3,
            items: [
              { icon: '🆓', label: 'Ücretsiz ve Açık Kaynak', desc: 'Apache License 2.0 — sınırsız kullanım, hiç lisans ücreti yok.' },
              { icon: '🔌', label: '1800+ Plugin', desc: 'GitHub, Slack, Docker, Kubernetes, Allure ve daha fazlası.' },
              { icon: '🌐', label: 'Dağıtık Build', desc: 'Testleri birden fazla agent\'ta paralel çalıştır.' },
              { icon: '📊', label: 'Zengin Raporlama', desc: 'JUnit, HTML, Allure, Cobertura raporları otomatik yayınla.' },
              { icon: '🔗', label: 'Her VCS', desc: 'Git, SVN, Mercurial — tüm version control sistemleri desteklenir.' },
              { icon: '🐳', label: 'Docker Desteği', desc: 'Build ve testleri Docker container\'larında çalıştır.' },
            ],
          },
          { type: 'heading', text: 'Jenkins vs Alternatifler' },
          {
            type: 'table',
            headers: ['Araç', 'Hosting', 'Ücretsiz', 'Plugin Sayısı', 'Öğrenme Eğrisi', 'En İyi Kullanım'],
            rows: [
              ['Jenkins', 'Self-hosted', '✅ Evet', '1800+', '⭐⭐⭐ Yüksek', 'Özelleştirme gereken enterprise'],
              ['GitHub Actions', 'Cloud', '✅ (Limitli)', '200+', '⭐ Düşük', 'GitHub kullanan projeler'],
              ['GitLab CI', 'Cloud / Self', '✅ Evet', '100+', '⭐⭐ Orta', 'GitLab kullanan ekipler'],
              ['CircleCI', 'Cloud', '❌ Ücretli', '150+', '⭐ Düşük', 'Hızlı cloud CI ihtiyacı'],
              ['TeamCity', 'Self / Cloud', '❌ Ücretli', '300+', '⭐⭐ Orta', 'JetBrains ekosistemi'],
              ['Azure DevOps', 'Cloud', '❌ Ücretli', '800+', '⭐⭐ Orta', 'Microsoft/Azure ortamları'],
            ],
          },
          { type: 'heading', text: 'QA Mühendisleri İçin Gerçek Kullanım Senaryoları' },
          {
            type: 'list',
            icon: '🔹',
            items: [
              'Her deployment sonrasında JMeter load testlerini otomatik çalıştır',
              'Her pull request\'te Selenium/Playwright regression suite çalıştır',
              'Her build sonrasında pytest API testlerini staging\'e karşı çalıştır',
              'Her test çalışması için Allure/HTML raporlarını oluştur ve arşivle',
              'Test başarısız olduğunda rapor linki içeren Slack bildirimi gönder',
              'Test coverage düşerse merge\'yi engelleyen quality gate uygula',
              'Nightly smoke testleri birden fazla browser/ortamda zamanlı çalıştır',
            ],
          },
          ...jenkinsIntroInteractiveBlocks,
          jenkinsCicdFlowFilm,
          jenkinsFaqBlock,
          {
            type: 'quiz',
            question: '"Continuous Integration" öncelikle ne anlama gelir?',
            options: [
              { id: 'a', text: 'Kodu otomatik olarak production\'a deploy etmek' },
              { id: 'b', text: 'Her commit\'te otomatik olarak build alıp test çalıştırmak' },
              { id: 'c', text: 'Harici API\'larla entegrasyon' },
              { id: 'd', text: 'Testleri haftada bir elle çalıştırmak' },
            ],
            correct: 'b',
            explanation: 'CI, her kod commit\'inde otomatik build + test döngüsü tetiklenmesi demektir. CD (Continuous Delivery/Deployment) ise deployment kısmını kapsar.',
          
        retryQuestion: {
      "type": "quiz",
      "question": "Continuous Deployment (CD) süreci, Continuous Integration (CI) sürecinden hangi noktada ayrılır?",
      "options": [
            {
                  "id": "a",
                  "text": "CI kod kalitesini ölçerken, CD kodun yazılmasını sağlar."
            },
            {
                  "id": "b",
                  "text": "CI sadece test yapar, CD ise kodun canlı ortama otomatik aktarılmasını sağlar."
            },
            {
                  "id": "c",
                  "text": "CI sadece yerel bilgisayarda çalışır, CD ise sunucuda çalışır."
            },
            {
                  "id": "d",
                  "text": "Arasında bir fark yoktur, iki terim de aynı şeyi ifade eder."
            }
      ],
      "correct": "b",
      "explanation": "CI (Continuous Integration) kodun derlenmesi ve test edilmesine odaklanır. CD (Continuous Deployment) ise test edilmiş kodun otomatik olarak production ortamına aktarılması aşamasını kapsar."
}
},
        ],
      },

      // ── SECTION 1: INSTALLATION (TR) ──────────────────────────────────────
      {
        title: '⚙️ Jenkins Kurulumu',
        blocks: [
          {
            type: 'simple-box',
            emoji: '📦',
            content: 'Jenkins kurmak, robot asistanın için özel bir çalışma alanı hazırlamak gibidir — bir kez kurarsın, sonrasında tüm otomasyonunu buradan yönetir. Üç seçenek: doğrudan işletim sistemine kur, Docker ile çalıştır (en hızlı) veya cloud kullan. Peki Docker yolu neden işletim sistemine doğrudan kurmaktan "en hızlı" olarak öneriliyor? Çünkü native kurulum Jenkins\'i makinenin Java sürümüne, sistem paketlerine ve dosya izinlerine bağımlı hale getirir — tam olarak Docker image\'larının, Jenkins\'in ihtiyaç duyduğu her şeyi tek, tek kullanımlık ve tekrarlanabilir bir birime paketleyerek çözdüğü bağımlılık kayması sorunu. Bu, bir Maven `pom.xml`\'in, bir developer\'ın classpath\'inde rastgele duran JAR\'lara güvenmek yerine bağımlılıkların tam sürümünü sabitlemesiyle aynı mantıktır. QA açısından risk şu: paylaşılan bir sunucuya doğrudan kurulan bir Jenkins, aylar içinde belgelenmemiş plugin sürümleri ve OS yamaları biriktirir, ta ki altı ay önce "geçen" bir pipeline\'ın tam olarak hangi ortamda çalıştığını kimse hatırlayamayana kadar.',
          },
          { type: 'heading', text: 'Ön Gereksinimler' },
          {
            type: 'list',
            icon: '✅',
            items: [
              'Java 17 veya Java 21 LTS — Jenkins bir Java uygulamasıdır',
              'En az 1 GB RAM (gerçek projeler için 2 GB+ önerilir)',
              'Build ve artifact\'lar için en az 10 GB disk alanı',
              '8080 portu açık olmalı (Jenkins\'in varsayılan portu)',
            ],
          },
          {
            type: 'code',
            language: 'bash',
            label: 'Java versiyonunu kontrol et',
            code: `java -version
# Beklenen çıktı: openjdk version "17.0.9" 2023-10-17
# Kurulu değilse: https://adoptium.net/ adresinden indir`,
          },
          jenkinsJavaVersionStep,
          { type: 'heading', text: 'Seçenek 1: Windows\'a Kurulum' },
          {
            type: 'installation',
            steps: [
              { cmd: '# Adım 1: Jenkins .msi installer\'ı indir', explanation: 'jenkins.io → Download → LTS → Windows seç. .msi dosyasını indir (örn: jenkins-2.440.3.msi).' },
              { cmd: '# Adım 2: .msi\'yi Yönetici olarak çalıştır', explanation: '.msi dosyasına çift tıkla. Installer otomatik olarak Windows Service oluşturur. Varsayılan dizin: C:\\Program Files\\Jenkins\\' },
              { cmd: '# Adım 3: Tarayıcıda http://localhost:8080 aç', explanation: 'Jenkins "Getting Started" sihirbazını gösterir.' },
              { cmd: 'type "C:\\ProgramData\\Jenkins\\.jenkins\\secrets\\initialAdminPassword"', explanation: 'İlk admin parolasını bu dosyadan al. Jenkins web kurulumuna yapıştır.' },
              { cmd: '# Adım 4: Önerilen plugin\'leri kur (2-5 dk)', explanation: '"Install suggested plugins"\'a tıkla. Tüm plugin\'lerin kurulmasını bekle.' },
              { cmd: '# Adım 5: Admin kullanıcısı oluştur → Save and Finish', explanation: 'Kullanıcı adı, parola, email doldur. Jenkins hazır!' },
            ],
          },
          { type: 'heading', text: 'Seçenek 2: Linux (Ubuntu/Debian)\'a Kurulum' },
          {
            type: 'installation',
            steps: [
              { cmd: 'sudo apt update && sudo apt install -y fontconfig openjdk-21-jre', explanation: 'Java 21 kur. fontconfig rapor rendering için gerekli.' },
              { cmd: 'sudo wget -O /usr/share/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key', explanation: 'Jenkins GPG anahtarını indir ve ekle.' },
              { cmd: 'echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list', explanation: 'Jenkins repository\'sini apt kaynaklarına ekle.' },
              { cmd: 'sudo apt update && sudo apt install -y jenkins', explanation: 'Resmi repository\'den Jenkins\'i kur.' },
              { cmd: 'sudo systemctl start jenkins && sudo systemctl enable jenkins', explanation: 'Jenkins\'i başlat ve otomatik başlaması için etkinleştir.' },
              { cmd: 'sudo cat /var/lib/jenkins/secrets/initialAdminPassword', explanation: 'http://localhost:8080 için ilk admin parolasını al.' },
            ],
          },
          { type: 'heading', text: 'Seçenek 3: Docker ile Çalıştır (En Hızlı)' },
          {
            type: 'code',
            language: 'bash',
            label: 'Docker ile Jenkins başlatma',
            code: `# Resmi Jenkins LTS image\'ını çek
docker pull jenkins/jenkins:lts

# Jenkins container\'ı çalıştır
docker run -d \\
  --name jenkins \\
  -p 8080:8080 \\                           # Web UI portu
  -p 50000:50000 \\                         # Agent iletişim portu
  -v jenkins_home:/var/jenkins_home \\      # Veriyi kalıcı yap
  jenkins/jenkins:lts

# İlk admin parolasını al
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword

# Tarayıcıda: http://localhost:8080`,
          },
          { type: 'tip', content: 'Docker yöntemi en hızlı başlangıç yoludur. Container yeniden başlatılsa bile veriler jenkins_home volume\'ünde kalır. Öğrenme ve küçük ekipler için mükemmeldir.' },
          { type: 'heading', text: 'Kurulması Gereken Temel Plugin\'ler' },
          {
            type: 'grid',
            cols: 2,
            items: [
              { icon: '🔗', label: 'Git Plugin', desc: 'GitHub, GitLab, Bitbucket bağlantısı.' },
              { icon: '🔁', label: 'Pipeline Plugin', desc: 'Jenkinsfile yaz — modern Jenkins\'in temeli.' },
              { icon: '📊', label: 'HTML Publisher', desc: 'Test raporlarını yayınla (Allure, Extent Reports vb.).' },
              { icon: '💬', label: 'Slack Notification', desc: 'Build durumunu Slack kanallarına gönder.' },
              { icon: '🐳', label: 'Docker Pipeline', desc: 'Docker container\'larını build agent olarak kullan.' },
              { icon: '📧', label: 'Email Extension', desc: 'Başarısız build\'lerde detaylı HTML email gönder.' },
            ],
          },
          ...jenkinsInstallationInteractiveBlocks,
          jenkinsFirstJobSetupFilm,
          {
            type: 'quiz',
            question: 'Jenkins web arayüzünün varsayılan portu hangisidir?',
            options: [
              { id: 'a', text: '3000' },
              { id: 'b', text: '8080' },
              { id: 'c', text: '443' },
              { id: 'd', text: '9090' },
            ],
            correct: 'b',
            explanation: 'Jenkins varsayılan olarak 8080 portunda çalışır. 50000 portu agent-controller iletişimi içindir. Her ikisi de Jenkins yapılandırmasında değiştirilebilir.',
          
        retryQuestion: {
      "question": "Jenkins kurulumu yapıldıktan sonra tarayıcıdan erişmek için kullanılan varsayılan adres ve port kombinasyonu aşağıdakilerden hangisidir?",
      "options": [
            {
                  "id": "a",
                  "text": "localhost:3000"
            },
            {
                  "id": "b",
                  "text": "localhost:50000"
            },
            {
                  "id": "c",
                  "text": "localhost:8080"
            },
            {
                  "id": "d",
                  "text": "localhost:8443"
            }
      ],
      "correct": "c",
      "explanation": "Jenkins, kurulum sırasında varsayılan olarak 8080 portunu dinler. 50000 portu ise Jenkins agent (slave) node'larının ana makineyle iletişim kurması için ayrılmıştır."
    }
  },
  {
    type: 'visual',
    variant: 'boxes',
    title: { tr: 'Jenkins Dağıtık Derleme Mimarisi (Master-Agent)', en: 'Jenkins Distributed Build Architecture (Master-Agent)' },
    items: [
      { icon: '🖥️', label: { tr: 'Jenkins Controller (Master)', en: 'Jenkins Controller (Master)' }, desc: { tr: 'İşleri planlar, UI sunar ve konfigürasyonu yönetir.', en: 'Schedules builds, serves UI, and manages configuration.' }, highlight: true },
      { arrow: true },
      { icon: '🐳', label: { tr: 'Agent Node A (Chrome)', en: 'Agent Node A (Chrome)' }, desc: { tr: 'UI testlerini koşan izole test makinesi', en: 'Isolated agent running UI tests on Chrome' } },
      { icon: '🐳', label: { tr: 'Agent Node B (Firefox)', en: 'Agent Node B (Firefox)' }, desc: { tr: 'Paralel koşan Firefox test makinesi', en: 'Isolated agent running Firefox tests' } }
    ],
    note: { tr: 'Tüm testler ve derlemeler Controller üzerinde değil, Agent makineleri üzerinde koşturularak yük dağıtılır.', en: 'All heavy compilation and test execution runs on Agent nodes to prevent overloading the Controller.' }
  }
],
},

      // ── SECTION 2: PIPELINE (TR) ───────────────────────────────────────────
      {
        title: '🔁 İlk Jenkinsfile',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🏭',
            content: 'Jenkins Pipeline bir fabrika montaj hattıdır: her "stage" bir iş istasyonudur (Build, Test, Deploy), parçalar sırayla geçer, bir istasyon başarısız olursa hattın tamamı durur ve ekip uyarılır. Bu montaj hattını Jenkinsfile adlı bir dosyada kod olarak yazarsın. Peki neden pipeline\'ı bir arayüzden tıklayarak yapılandırmak yerine (eski "Freestyle Job" yaklaşımı) kod olarak yazıyoruz? Çünkü arayüzden yapılandırılmış bir job sadece Jenkins sunucusunda yaşar — kimse review etmez, kimse versiyonlamaz ve ekibin "çalıştığını sandığı" şeyden sessizce sapar. Jenkinsfile ise kaynak kodla aynı repo\'da durur ve herhangi bir Java class değişikliği gibi aynı pull-request review sürecinden geçer. Bu fark tam olarak şu yüzden önemlidir: "pipeline kod olarak yazılmış" senaryosunda incident nadirdir, ama "biri altı ay önce Jenkins arayüzünde bir kutucuğu işaretlemiş ve kimse nedenini hatırlamıyor" senaryosu yaygındır.',
          },
          {
            type: 'simulation',
            icon: '🔧',
            color: '#ef4444',
            title: { tr: 'CI/CD Pipeline — Canlı Simülasyon', en: 'CI/CD Pipeline — Live Simulation' },
            scenario: 'jenkins-pipeline-visual',
            description: {
              tr: '"▶ Build Başlat" butonuna bas: Checkout → Compile → Run QA Tests → Deploy aşamalarını bir fabrika üretim bandı gibi canlı izle. Paralel çalışan agent\'ları ve hata durumunda çıkan dumanları gözlemle.',
              en: 'Press "▶ Start Build": Watch Checkout → Compile → Run QA Tests → Deploy stages execute live like a factory conveyor belt. Observe parallel agents and smoke rising on failures.'
            },
            code: `// Jenkinsfile — Parallel QA Stages
pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/org/repo.git'
            }
        }
        stage('Compile') {
            steps {
                sh 'npm install'
            }
        }
        stage('Run QA Tests') {
            parallel {
                stage('UI Tests - Chrome') {
                    steps {
                        sh 'npx playwright test --project=chromium'
                    }
                }
                stage('UI Tests - Firefox') {
                    steps {
                        sh 'npx playwright test --project=firefox'
                    }
                }
            }
        }
        stage('Deploy') {
            steps {
                sh './scripts/deploy-staging.sh'
            }
        }
    }
}`,
            language: 'groovy'
          },
          { type: 'heading', text: 'Freestyle Job vs Declarative Pipeline' },
          {
            type: 'table',
            headers: ['Özellik', 'Freestyle Job', 'Declarative Pipeline'],
            rows: [
              ['Yapılandırma', 'GUI (tıklama)', 'Kod (Jenkinsfile — Git\'te)'],
              ['Version Control', '❌ Versiyonlanmaz', '✅ Kodunla birlikte Git\'te'],
              ['Karmaşıklık', 'Sadece basit', 'Karmaşık, koşullu mantık'],
              ['Paralel Stage', '❌ Hayır', '✅ Evet'],
              ['Code Review', '❌ Hayır', '✅ Evet — PR review'],
              ['Önerilen Kullanım', 'Hızlı denemeler', 'Tüm production kullanımı'],
            ],
          },
          { type: 'heading', text: 'İlk Jenkinsfile\'ın' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Minimal Declarative Pipeline',
            code: `pipeline {
    agent any               // Herhangi bir agent/node üzerinde çalıştır

    stages {
        stage('Build') {    // 1. Aşama: Build
            steps {
                echo 'Uygulama build ediliyor...'
                sh 'npm install'   // Shell komutu (Windows\'ta bat kullan)
            }
        }

        stage('Test') {     // 2. Aşama: Testleri çalıştır
            steps {
                echo 'Testler çalıştırılıyor...'
                sh 'npm test'
            }
        }

        stage('Deploy') {   // 3. Aşama: Deploy et
            steps {
                echo 'Deploy ediliyor...'
                sh './scripts/deploy.sh'
            }
        }
    }

    post {                  // Pipeline bittikten SONRA yapılacak eylemler
        always {
            echo 'Pipeline tamamlandı — kaynakları temizle'
        }
        success {
            echo '✅ Build başarılı!'
        }
        failure {
            echo '❌ Build başarısız! Ekip bilgilendiriliyor...'
        }
    }
}`,
          },
          {
            // CP7 (contentplan.md): pasif "▶ Build Başlat" demosunun aksine burada
            // kullanıcı Jenkinsfile'ı KENDİSİ değiştirir — build'i kırar, post{failure}
            // ve SKIPPED stage'leri kendi gözüyle görür, sonra yeşile çevirir.
            type: 'jenkins-sandbox',
            starterFile: `pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building the application...'
                sh 'npm install'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}`,
            missions: [
              { id: 'first-green', text: { tr: "Jenkinsfile'ı olduğu gibi çalıştır: '▶ Build Now' ile ilk YEŞİL build'ini al", en: "Run the Jenkinsfile as-is: get your first GREEN build with '▶ Build Now'" } },
              { id: 'add-deploy', text: { tr: "'Deploy' adında üçüncü bir stage ekle (içinde bir echo adımı yeterli) ve build'i yeşil bitir", en: "Add a third stage named 'Deploy' (an echo step is enough) and finish the build green" } },
              { id: 'break-build', text: { tr: "Test stage'ine sh 'exit 1' ekleyerek build'i KIR — Deploy'un SKIPPED kaldığını gör", en: "Break the build by adding sh 'exit 1' to the Test stage — watch Deploy get SKIPPED" } },
              { id: 'post-failure', text: { tr: "pipeline'a post { failure { echo '...' } } bloğu ekle ve kırık build'de koştuğunu gör", en: "Add a post { failure { echo '...' } } block to the pipeline and see it run on the broken build" } },
              { id: 'back-to-green', text: { tr: "exit 1'i kaldırıp build'i tekrar YEŞİLE çevir — gerçek işte her kırmızı build böyle kapanır", en: "Remove exit 1 and turn the build GREEN again — that's how every red build ends in real work" } },
            ],
          },
          jenkinsfileHierarchyFilm,
          {
            type: 'quiz',
            question: 'Jenkins Sandbox\'ta bir Jenkinsfile\'dan `agent any` satırını silmek, hiçbir stage başlamadan bir derleme hatasıyla build\'i başarısız kılar. `agent` bir declarative pipeline\'ın başında neden zorunludur?',
            options: [
              { id: 'a', text: 'agent, pipeline\'ın NEREDE çalışacağını tanımlar (herhangi bir uygun node, belirli bir label veya bir Docker container içi) — bu olmadan Jenkins\'in stage\'leri çalıştıracağı bir makine yoktur' },
              { id: 'b', text: 'agent sadece paralel stage\'ler için gereklidir' },
              { id: 'c', text: 'agent isteğe bağlıdır ve sadece log ayrıntı seviyesini etkiler' },
              { id: 'd', text: 'agent pipeline seviyesinde değil, her bir step\'in içinde tanımlanmalıdır' },
            ],
            correct: 'a',
            explanation: 'Her declarative pipeline stage\'lerinin nerede çalışacağını bildirmek zorundadır — agent any Jenkins\'in herhangi bir uygun executor seçmesine izin verir, agent { docker { ... } } bir container içinde çalışır. Bir agent olmadan işi zamanlayacak hiçbir şey yoktur, bu yüzden Jenkins başlamayı bile reddeder.',

        retryQuestion: {
      "question": "Bir takım lideri itiraz ediyor: 'Neden GUI ile yapılandırdığımız Freestyle Job\'ları Jenkinsfile koduna çevirelim ki? Arayüz gayet iyi çalışıyor.' Bir Jenkinsfile\'ı tercih etmek için en güçlü teknik neden nedir?",
      "options": [
            {
                  "id": "a",
                  "text": "Bir Jenkinsfile bir Freestyle Job'dan daha hızlı çalışır"
            },
            {
                  "id": "b",
                  "text": "Bir Jenkinsfile kaynak kodla aynı repoda durur ve herhangi bir kod değişikliği gibi aynı pull-request review sürecinden geçer; GUI ile yapılandırılmış bir job ise version control ve code review için görünmezdir"
            },
            {
                  "id": "c",
                  "text": "Freestyle Job'lar agent kullanamaz"
            },
            {
                  "id": "d",
                  "text": "Jenkins'in başlaması için bir Jenkinsfile zorunludur"
            }
      ],
      "correct": "b",
      "explanation": "Asıl avantaj hız değil — izlenebilirliktir. Bir Jenkinsfile diğer her kod gibi versiyonlanır ve review edilir, bu yüzden kimse görünür bir diff olmadan CI/CD sürecini sessizce değiştiremez. Bir Freestyle Job'ın yapılandırması sadece Jenkins sunucusunda yaşar."
}
},
        ],
      },
      {
        title: '🔐 Environment & Credentials',
        blocks: [
          {
            type: 'simple-box',
            emoji: '✉️',
            content: 'Bir Jenkins `environment` bloğu, bir kuryeye verilmiş mühürlü bir zarf gibidir: kurye (pipeline) zarfın içindekini — bir şifre, bir API token\'ı — teslimatı tamamlamak için kullanabilir, ama zarfı açıp içeriğini yüksek sesle okuyamaz, çünkü Jenkins bir credential değeri console log\'da görünmek üzereyken onu otomatik olarak maskeler. Düşündürücü soru şu: `sh \'echo $DB_CREDS_PSW\'` çalıştırırsan şifreyi zaten düz metin olarak log\'a yazdırmış olmaz mısın, peki bütün maskeleme mekanizması neden tek bir dikkatsiz satırla çökmüyor? Tam olarak değil — Jenkins ham çıktıyı log\'a yazılmadan ÖNCE tarar ve bilinen bir credential değerine uyan her alt-diziyi **** ile değiştirir; tam da bu yüzden bir secret\'ı parçalardan elle birleştirmemelisin. Java benzetmesi: bu, içinde şifre geçebilecek bir `getMessage()` barındıran ham bir `Exception`\'ı asla loglamamakla aynı disiplindir — maskeleme sink\'te (log\'un kendisinde) olmalı, her çağıranın onu yazdırmamayı hatırlamasına güvenerek değil. Gerçek QA işinde, herkese açık bir Jenkins console log\'unda sızan bir database credential\'ı — job\'a okuma erişimi olan herkese görünür — gerçek production incident\'larına yol açmıştır; `credentials()` bağlama mekanizması tam olarak bu yüzden var: bir QA automation mühendisinin Jenkinsfile\'a hiçbir zaman ham bir şifre yapıştırmasına gerek kalmasın diye.',
          },
          { type: 'heading', text: 'Environment Variable Kullanımı' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Değişkenler ve credential kullanımı',
            code: `pipeline {
    agent any

    environment {
        APP_ENV   = 'staging'              // Özel değişken
        DB_CREDS  = credentials('db-id')  // Jenkins Credentials (log\'da maskelenir)
        // Jenkins otomatik oluşturur: DB_CREDS_USR, DB_CREDS_PSW
    }

    stages {
        stage('Test') {
            steps {
                sh 'echo \${APP_ENV} ortamında çalışıyor'
                sh 'pytest tests/ --env=\${APP_ENV}'

                // Jenkins\'in yerleşik değişkenleri:
                echo "Build:     \${env.BUILD_NUMBER}"
                echo "Job:       \${env.JOB_NAME}"
                echo "Branch:    \${env.GIT_BRANCH}"
                echo "Workspace: \${env.WORKSPACE}"
                echo "URL:       \${env.BUILD_URL}"
            }
        }
    }
}`,
          },
          { type: 'heading', text: 'Koşullu Stage\'ler (when directive)' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Sadece main branch\'te deploy et, production için onay iste',
            code: `pipeline {
    agent any

    stages {
        stage('Test') {
            steps { sh 'pytest tests/' }
        }

        stage('Staging\'e Deploy') {
            when { branch 'main' }       // Sadece main branch\'te çalışır
            steps { sh './deploy-staging.sh' }
        }

        stage('Production\'a Deploy') {
            when {
                branch 'main'
                environment name: 'AUTO_DEPLOY', value: 'false'
            }
            options {
                timeout(time: 2, unit: 'HOURS')  // 2 saat sonra otomatik iptal
            }
            steps {
                input message: 'Production\'a deploy edilsin mi?',
                      submitter: 'admin,qa-lead'   // Sadece bu kullanıcılar onaylayabilir
                sh './deploy-prod.sh'
            }
        }
    }
}`,
          },
          ...jenkinsPipelineInteractiveBlocks,
          jenkinsCredentialsMaskingFilm,
          {
            type: 'quiz',
            question: 'Declarative Pipeline\'da, stage içinde çalıştırılacak shell komutlarını hangi keyword tanımlar?',
            options: [
              { id: 'a', text: 'steps' },
              { id: 'b', text: 'commands' },
              { id: 'c', text: 'run' },
              { id: 'd', text: 'execute' },
            ],
            correct: 'a',
            explanation: '"steps" bloğu bir stage içinde gerçek komutları (sh, echo, git vb.) içerir. Hiyerarşi: pipeline → stages → stage → steps.',
          
        retryQuestion: {
      "question": "Jenkins Declarative Pipeline yapısında, bir stage içerisindeki mantıksal iş parçacıklarının veya terminal komutlarının yerleştirildiği tanımlayıcı aşağıdakilerden hangisidir?",
      "options": [
            {
                  "id": "a",
                  "text": "actions"
            },
            {
                  "id": "b",
                  "text": "steps"
            },
            {
                  "id": "c",
                  "text": "scripts"
            },
            {
                  "id": "d",
                  "text": "tasks"
            }
      ],
      "correct": "b",
      "explanation": "Declarative Pipeline'da 'steps' bloğu, o stage içinde çalışacak olan betiklerin ve komutların (shell, bat vb.) bulunduğu zorunlu bölümdür."
}
},
        ],
      },

      // ── SECTION 3: QA INTEGRATION (TR) ────────────────────────────────────
      {
        title: '🧪 pytest & JMeter in Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🧪',
            content: 'QA entegrasyonu, Jenkins\'in sadece testleri çalıştırmasından ibaret değildir — raporu yayınlar ve doğru kişileri bilgilendirir. Her commit test suite\'ini tetikler; bir şey bozulursa Jenkins, kimse fark etmeden önce başarısız rapora link içeren bir Slack mesajı gönderir. Peki neden bunu Jenkins üzerinden yapıyoruz da pytest veya JUnit\'in sonuçları konsola yazdırmasına güvenmiyoruz? Çünkü konsol log\'u sadece o anda terminale bakan tek mühendise yardımcı olur — geri kalan herkes hatayı saatler sonra, hatta hiç öğrenmeyebilir. Bu, bir Java ekibinin developer\'ların ham `mvn test` çıktısını kaydırarak okuyacağına güvenmek yerine JUnit\'in XML raporlarını bir dashboard\'a bağlamasıyla aynı mantıktır. QA kazancı somuttur: commit\'ten iki dakika sonra Slack\'te görünen bir test hatası, onu bozan kişi tarafından hemen düzeltilir; ertesi sabahki standup\'a kadar kimsenin görmediği bir hata ise o sırada üç developer\'ın merge\'ini çoktan bloke etmiştir.',
          },
          { type: 'heading', text: 'Jenkins\'te pytest Çalıştırma' },
          {
            type: 'code',
            language: 'groovy',
            label: 'HTML raporlu ve Slack bildirimli tam pytest pipeline',
            code: `pipeline {
    agent any

    stages {
        stage('Kurulum') {
            steps {
                sh 'python3 -m venv venv'                                   // Sanal ortam oluştur
                sh '. venv/bin/activate && pip install -r requirements.txt' // Bağımlılıkları kur
            }
        }

        stage('API Testleri') {
            steps {
                sh '''. venv/bin/activate && pytest tests/api/ \\
                    --html=reports/report.html \\   // HTML raporu
                    --self-contained-html \\        // Tek dosya rapor
                    -v \\                           // Verbose çıktı
                    --tb=short \\                  // Kısa traceback
                    -n 4 \\                        // Paralel (pytest-xdist)
                    --junitxml=reports/junit.xml   // Jenkins için JUnit format
                '''
            }
        }
    }

    post {
        always {
            junit 'reports/junit.xml'              // UI\'da test trend grafiği gösterir
            publishHTML([
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'reports',
                reportFiles: 'report.html',
                reportName: 'pytest Raporu'
            ])
        }
        failure {
            slackSend(
                channel: '#qa-uyarilari',
                color: 'danger',
                message: "❌ BAŞARISIZ: \${env.JOB_NAME} #\${env.BUILD_NUMBER} → \${env.BUILD_URL}"
            )
        }
    }
}`,
          },
          jenkinsPytestPipelineStep,
          { type: 'heading', text: 'Jenkins\'te JMeter Load Testleri' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Performance trend\'li JMeter non-GUI mode',
            code: `pipeline {
    agent any

    environment {
        JMETER_HOME = '/opt/jmeter'
        TEST_PLAN   = 'tests/load/api-load-test.jmx'
    }

    stages {
        stage('Load Test') {
            steps {
                sh """
                    \${JMETER_HOME}/bin/jmeter \\
                        -n \\                              // Non-GUI mod (CI\'da GUI KULLANMA)
                        -t \${TEST_PLAN} \\                // Test planı (.jmx dosyası)
                        -l results/results.jtl \\         // Ham sonuçlar
                        -e \\                             // HTML rapor oluştur
                        -o reports/jmeter/ \\             // HTML rapor dizini
                        -Jthreads=100 \\                  // Thread sayısını override et
                        -Jrampup=60 \\                   // Ramp-up süresini override et
                        -Jduration=300                    // Test süresini override et
                """
            }
        }
    }

    post {
        always {
            perfReport 'results/results.jtl'              // Performance Trend plugin
            publishHTML([
                reportDir: 'reports/jmeter',
                reportFiles: 'index.html',
                reportName: 'JMeter Load Raporu'
            ])
        }
    }
}`,
          },
          {
            type: 'challenge',
            variant: 'order-sort',
            id: 'jenkins-pytest-jmeter-order-01',
            question: { tr: 'Bir pytest Jenkins stage\'inin rapor kaybetmeyen akışını diz.', en: 'Order a pytest Jenkins stage flow that never loses its report.' },
            items: [
              { id: '1', text: { tr: 'venv oluştur ve bağımlılıkları kur', en: 'Create a venv and install dependencies' }, order: 1 },
              { id: '2', text: { tr: 'pytest\'i --junitxml ve --html bayraklarıyla çalıştır', en: 'Run pytest with the --junitxml and --html flags' }, order: 2 },
              { id: '3', text: { tr: 'post { always } içinde junit ve publishHTML çalıştır', en: 'Run junit and publishHTML inside post { always }' }, order: 3 },
              { id: '4', text: { tr: 'post { failure } içinde Slack\'e hata gönder', en: 'Send the error to Slack inside post { failure }' }, order: 4 },
            ],
            xpReward: 10,
          },
          jenkinsPytestJmeterReportFilm,
          {
            type: 'quiz',
            question: 'Bir takım arkadaşının Jenkinsfile\'ı bir CI stage\'inde JMeter\'ı GUI mode bayrağıyla çalıştırıyor ve build sonsuza dek asılı kalıyor. Doğru çözüm nedir?',
            options: [
              { id: 'a', text: 'Pipeline timeout\'unu artır' },
              { id: 'b', text: 'CI\'da JMeter\'ı her zaman -n (non-GUI) bayrağıyla çalıştır — GUI mode, ekranı olmayan interaktif bir pencere açar ve pipeline\'a kontrolü asla geri vermez' },
              { id: 'c', text: 'Agent\'ı bir Windows makinesine çevir' },
              { id: 'd', text: 'Bir post { always { ... } } bloğu ekle' },
            ],
            correct: 'b',
            explanation: 'JMeter\'ın GUI mode\'u sadece local test yazımı içindir — headless bir CI agent\'ında pencereyi render edecek bir ekran yoktur ve pipeline, asla belirmeyecek bir arayüzü bekleyerek sonsuza dek bloklanır. -n, herhangi bir CI/CD JMeter stage\'inde zorunludur.',

        retryQuestion: {
      "question": "Bir Jenkinsfile'daki pytest stage'i, --html zaten insan-okunabilir bir rapor için kullanılıyorken neden ayrıca --junitxml=reports/junit.xml de gönderir?",
      "options": [
            {
                  "id": "a",
                  "text": "--junitxml zorunlu bir syntax'tır ve işlevsel bir amacı yoktur"
            },
            {
                  "id": "b",
                  "text": "Jenkins'in yerleşik junit post-build step'i, test-trend grafiğini ve build başına pass/fail sayısını arayüzde oluşturmak için SADECE JUnit XML formatını anlar — HTML rapor insanlar içindir, XML ise Jenkins'in kendisinin parse etmesi içindir"
            },
            {
                  "id": "c",
                  "text": "--html ve --junitxml aynı pytest koşumunda birlikte kullanılamaz"
            },
            {
                  "id": "d",
                  "text": "--junitxml testlerin daha hızlı çalışmasını sağlar"
            }
      ],
      "correct": "b",
      "explanation": "Jenkins'in junit step'i, kendi yerleşik test sonucu arayüzünü (trend grafikleri, build başına pass/fail sayıları) doldurmak için JUnit formatındaki XML'i parse eder. HTML rapor ayrı, insana yönelik bir artifact'tir — ikisi farklı tüketicilere hizmet eder (Jenkins'in kendisi ile build sayfasında tıklayan bir kişi)."
}
},
        ],
      },
      {
        title: '🎭 Playwright in Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '🎭',
            content: 'Jenkins içinde Playwright\'i düz bir Linux agent üzerinde çalıştırmak, bir kurye şoförüne her tek teslimattan önce kamyonu, lastikleri ve yakıtı bizzat üretmesini istemek gibidir — teknik olarak mümkündür ama kırılgandır ve yavaştır; bir browser sürümü Playwright test runner sürümüyle sessizce senkron dışı kaldığı anda testler, kodunla hiçbir ilgisi olmayan bir nedenle başarısız olmaya başlar. Resmi Docker image\'ları bunu, tam olarak eşleşen browser binary\'lerini test runner\'la AYNI image\'ın İÇİNE koyarak çözer — `agent { docker { image \'mcr.microsoft.com/playwright:v1.42.0-jammy\' } }` kuryenin doğru şekilde inşa edilmiş kamyonla geldiğini garanti eder. Düşündürücü soru şu: `npm install` zaten Playwright\'in kendi browser binary\'lerini local\'e kuruyorsa, neden ayrıca bütün bir Docker image\'a ihtiyaç duyalım ki? Çünkü paylaşılan bir Jenkins agent\'ı zaman içinde ÇOK FARKLI job\'ları ÇOK FARKLI Playwright sürümleriyle çalıştırır — izole bir container olmadan, bir job\'ın browser kurulumu sessizce bir başkasınınkinin üzerine yazabilir veya onunla çakışabilir; tam da \'benim makinemde çalışıyor ama CI\'da çalışmıyor\' tarzı, temiz bir local tekrarı olmayan bug\'lardan biri. Java benzetmesi: bu, bir build agent\'ı için tam bir JDK sürümünü Docker image\'ının içine sabitlemekle aynı mantıktır — paylaşılan bir build sunucusunda global olarak hangi JDK kuruluysa ona güvenmek yerine. Gerçek QA işinde, \'browser executable not found\' hatası veya aynı testin iki CI koşumu arasında gizemli şekilde farklı bir render sonucu, neredeyse her zaman tam olarak bu problemdir ve pipeline çıplak paylaşılan bir agent yerine sürüm-sabitlenmiş bir container içinde çalıştığı anda kaybolur.',
          },
          { type: 'heading', text: 'Jenkins\'te Playwright Testleri (En İyi Pratik)' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Resmi Docker image ile Playwright — browser kurulumuna gerek yok',
            code: `pipeline {
    agent {
        docker {
            // Resmi Microsoft Playwright image — browser\'lar önceden kurulu!
            image 'mcr.microsoft.com/playwright:v1.42.0-jammy'
            args  '-u root'   // Container içinde root olarak çalıştır
        }
    }

    stages {
        stage('Kur') {
            steps {
                sh 'npm ci'   // Temiz kurulum (CI\'da npm install\'dan daha hızlı)
            }
        }

        stage('E2E Testler') {
            steps {
                sh '''
                    npx playwright test \\
                        --reporter=html \\
                        --reporter=junit,outputFile=results/junit.xml \\
                        --output=test-results/
                '''
            }
        }
    }

    post {
        always {
            junit 'results/junit.xml'
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Raporu'
            ])
            archiveArtifacts artifacts: 'test-results/**/*.png',
                             allowEmptyArchive: true
        }
    }
}`,
          },
          {
            type: 'callout',
            icon: '🧪',
            content: { tr: 'Şimdi İlk Jenkinsfile sekmesindeki Jenkins Sandbox\'ta dene: yukarıdaki gibi resmi bir Docker image kullanan bir stage ekle (mevcut \'Deploy\' stage\'ine benzer şekilde, içinde bir echo adımı yeterli) ve build\'i yeşil bitir.', en: 'Try it now in the Jenkins Sandbox on the First Jenkinsfile tab: add a stage that uses an official Docker image like the one above (similar to the existing "Deploy" stage, an echo step is enough) and finish the build green.' },
          },
          jenkinsPlaywrightDockerAgentFilm,
          {
            type: 'quiz',
            question: 'Bir Jenkinsfile, Playwright testlerini düz bir `agent any` Linux node\'unda çalıştırıyor ve sürekli "browser executable not found" hatasıyla başarısız oluyor. Bu derste gösterilen önerilen çözüm nedir?',
            options: [
              { id: 'a', text: 'Her stage\'de apt-get ile Chrome\'u elle kur' },
              { id: 'b', text: 'Pipeline\'ın agent\'ı olarak resmi mcr.microsoft.com/playwright Docker image\'ını kullan — tüm browser\'lar önceden kurulu gelir, kurulacak veya senkron dışı kalacak hiçbir şey yoktur' },
              { id: 'c', text: 'E2E stage\'ini tamamen atla' },
              { id: 'd', text: 'Testleri headless yerine --headed ile çalıştır' },
            ],
            correct: 'b',
            explanation: 'Paylaşılan bir Jenkins node\'unda browser\'ları elle kurmak kırılgandır — sürümler senkron dışı kalır ve diğer job\'lar çakışabilir. Resmi Playwright Docker image\'ı, test runner sürümüyle eşleşen browser binary\'lerini birlikte paketler, bu yüzden agent { docker { image \'mcr.microsoft.com/playwright:...\' } } her koşumda temiz, tekrarlanabilir bir ortam garanti eder.',

        retryQuestion: {
      "question": "Playwright Jenkinsfile'ının içinde, Docker agent bloğu neden args '-u root' içerir?",
      "options": [
            {
                  "id": "a",
                  "text": "Gerçek bir etkisi yoktur ve copy-paste'ten kalma bir kalıntıdır"
            },
            {
                  "id": "b",
                  "text": "Resmi Playwright image'ının varsayılan kullanıcısı, test koşumu sırasında container içinde bazı dosyaları kurma/yazma izninden yoksundur, bu yüzden root olarak çalışmak CI'da izin hatalarını önler"
            },
            {
                  "id": "c",
                  "text": "Headless mode'u devre dışı bırakır"
            },
            {
                  "id": "d",
                  "text": "Container içinde network'ü etkinleştirmek için gereklidir"
            }
      ],
      "correct": "b",
      "explanation": "Bazı CI işlemleri (bağımlılık kurma, belirli dizinlere yazma) container içinde yükseltilmiş izin gerektirir. -u root, container'ın sürecini root olarak çalıştırarak izin-reddedildi hatalarını önler — yaygın, pragmatik bir CI Docker kalıbıdır (ancak production deploy container'ında güvenlik için genelde root olmayan bir kullanıcı tercih edilir)."
}
},
        ],
      },
      {
        title: '📢 Slack & QA Reporting',
        blocks: [
          {
            type: 'simple-box',
            emoji: '📢',
            content: 'Test çalıştıran ama sonucu kimseye söylemeyen bir Jenkins pipeline\'ı, pili çıkarılmış bir duman dedektörü gibidir — teknik olarak oradadır, teknik olarak "çalışır" çünkü biri tam o an durup izliyorsa dumanı algılayabilir, ama kimse bakmıyorsa tamamen işe yaramazdır. `post { failure { slackSend(...) } }`\'i bir takım kanalına yönlendirmek, sadece o anda Jenkins arayüzüne bakan kişiye yardımcı olan sessiz bir log dosyasını, build\'i bozan kişiye dakikalar içinde ulaşan aktif bir uyarıya çevirir — saatler içinde değil. Düşündürücü soru şu: Jenkins arayüzünü açarak zaten hataları görebiliyorsan, neden bir push bildirimine ihtiyaç var ki? Çünkü bir QA mühendisi veya geliştirici Jenkins\'i genelde ancak bir şeyin ters gittiğinden ZATEN şüphelendiğinde açar — Slack bildirimleri modeli "hatırladığımda kontrol ederim (pull)"dan "bir şey bozulduğu an it (push)"e çevirir ve ortalama düzeltme süresindeki fark bir zevk meselesi değil, saatlerle ölçülür. Java benzetmesi: bu, bir Java uygulamasının yakalanmamış exception handler\'ını, bir log dosyasının içine gömülü bir stack trace\'i bir mühendisin fark etmesine güvenmek yerine on-call\'a sayfalama yapacak şekilde bağlamakla aynı mantıktır. Gerçek QA işinde, tetikleyen commit\'ten iki dakika içinde Slack\'te görünen bir test hatası, kişi başka bir işe geçmeden ONU BOZAN kişi tarafından düzeltilir; aynı hata bir sonraki sabahki standup\'ta keşfedilirse üzerine zaten üç kişinin daha merge\'ini bloklamıştır.',
          },
          { type: 'heading', text: 'Zengin Slack Bildirimleri' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Build detaylarıyla Slack bildirimleri',
            code: `// Gerekli: Slack Notification Plugin + Jenkins\'te workspace yapılandırması
pipeline {
    agent any
    stages { /* ...stage\'lerin... */ }

    post {
        success {
            slackSend(
                channel: '#qa-sonuclari',
                color: 'good',   // yeşil
                message: """
✅ *BAŞARILI*: \${env.JOB_NAME} #\${env.BUILD_NUMBER}
Branch: \${env.GIT_BRANCH}
Süre: \${currentBuild.durationString}
Rapor: <\${env.BUILD_URL}pytest-Raporu|Buraya tıkla>"""
            )
        }
        failure {
            slackSend(
                channel: '#qa-uyarilari',
                color: 'danger',
                message: """
❌ *BAŞARISIZ*: \${env.JOB_NAME} #\${env.BUILD_NUMBER}
Branch: \${env.GIT_BRANCH} | Commit: \${env.GIT_COMMIT?.take(7)}
Log: <\${env.BUILD_URL}console|Console Çıktısı>"""
            )
        }
    }
}`,
          },
          ...jenkinsQaInteractiveBlocks,
          jenkinsSlackNotifyFilm,
          {
            type: 'quiz',
            question: 'Jenkins post action\'larında, build başarısız olsa bile test raporlarını HER ZAMAN yayınlamak için hangi blok kullanılır?',
            options: [
              { id: 'a', text: 'post { success { ... } }' },
              { id: 'b', text: 'post { always { ... } }' },
              { id: 'c', text: 'post { failure { ... } }' },
              { id: 'd', text: 'stages { cleanup { ... } }' },
            ],
            correct: 'b',
            explanation: 'post { always {} } build sonucundan bağımsız olarak çalışır — test raporlarını yayınlamak ve temizlik için mükemmeldir. Raporları sadece success{}\'a koyarsan, test başarısız olduğunda raporu kaybedersin.',
          
        retryQuestion: {
      "question": "Bir Jenkins Pipeline'da, build'in sonucu başarılı olsun ya da hata versin, her durumda çalışan bir 'post' bloğu hangisidir?",
      "options": [
            {
                  "id": "a",
                  "text": "post { changed { ... } }"
            },
            {
                  "id": "b",
                  "text": "post { fixed { ... } }"
            },
            {
                  "id": "c",
                  "text": "post { always { ... } }"
            },
            {
                  "id": "d",
                  "text": "post { aborted { ... } }"
            }
      ],
      "correct": "c",
      "explanation": "always koşulu, build'in nihai durumuna (success, failure, unstable, aborted) bakılmaksızın her koşulda çalıştırılmasını sağlar. Bu özellik özellikle log temizleme veya bildirim gönderme süreçlerinde kullanılır."
    }
  },
  {
    type: 'interleaving-challenge',
    challenges: [
      {
        topic: 'Docker',
        questionTr: 'Bir test ortamını konteynerleştirirken, test raporlarının container kapandıktan sonra da makinenizde kalması için hangi yöntemi seçmelisiniz?',
        questionEn: 'When containerizing a test environment, which method should you choose to ensure test reports persist on your host machine after the container is destroyed?',
        optionsTr: [
          'docker exec komutunu kullanmak',
          'Host dizinini -v veya --volume ile container\'a mount etmek (Volume Bind Mount)',
          'ENV komutuyla ortam değişkeni tanımlamak',
          'Dockerfile içine EXPOSE 8080 eklemek'
        ],
        optionsEn: [
          'Using the docker exec command',
          'Mounting a host directory into the container using -v or --volume (Volume Bind Mount)',
          'Defining an environment variable with the ENV command',
          'Adding EXPOSE 8080 inside the Dockerfile'
        ],
        correct: 1,
        explanationTr: 'Volume bind mount sayesinde, container içindeki test raporları dizini host makinenizdeki bir klasöre yazılır ve container yok olsa bile raporlar kalıcı olur.',
        explanationEn: 'Using a volume bind mount allows the container to write test reports directly to a directory on the host machine, retaining them even after the container is destroyed.'
      },
      {
        topic: 'Jenkins',
        questionTr: 'Jenkinsfile\'da birden fazla QA test aşamasını (örneğin API ve UI testleri) paralel ve bağımsız agent\'lar üzerinde çalıştırmak için hangi direktif kullanılır?',
        questionEn: 'Which directive is used in a Jenkinsfile to run multiple QA test stages (e.g. API and UI tests) in parallel on independent agents?',
        optionsTr: [
          'stages',
          'parallel',
          'agent any',
          'post always'
        ],
        optionsEn: [
          'stages',
          'parallel',
          'agent any',
          'post always'
        ],
        correct: 1,
        explanationTr: 'parallel direktifi, altındaki stage\'leri eş zamanlı olarak farklı agent\'lar üzerinde paralel koşturarak build sürelerini kısaltır.',
        explanationEn: 'The parallel directive executes its child stages concurrently, potentially allocating them to different agents to decrease total build execution time.'
      },
      {
        topic: 'Kubernetes',
        questionTr: 'Kubernetes\'te bir Pod çöktüğünde (CrashLoopBackOff durumuna geldiğinde), Kubernetes\'in bu pod\'u otomatik olarak yeniden başlatmasına ne ad verilir?',
        questionEn: 'When a Pod crashes in Kubernetes (enters CrashLoopBackOff), what is the term for Kubernetes automatically restarting/replacing it?',
        optionsTr: [
          'Self-healing (Kendi kendini iyileştirme)',
          'Port Forwarding (Port yönlendirme)',
          'Horizontal Pod Autoscaling (Yatay ölçekleme)',
          'Rolling Update (Kesintisiz güncelleme)'
        ],
        optionsEn: [
          'Self-healing',
          'Port Forwarding',
          'Horizontal Pod Autoscaling',
          'Rolling Update'
        ],
        correct: 0,
        explanationTr: 'Self-healing (Kendi kendini iyileştirme), Kubernetes\'in istenen durum (desired state) ile mevcut durumu (current state) eşitlemek için çöken pod\'u otomatik olarak silip yenisini ayağa kaldırmasıdır.',
        explanationEn: 'Self-healing is a core Kubernetes capability where the controller manager detects a failed pod and automatically restarts or replaces it to maintain the desired replica count.'
      }
    ]
  },
  {
    type: 'visual',
    variant: 'flow',
    title: { tr: 'QA Otomasyon Pipeline Akışı', en: 'QA Automation Pipeline Flow' },
    steps: [
      { num: '1', label: { tr: 'Kod Değişikliği', en: 'Code Commit' }, desc: { tr: 'Geliştirici veya QA test kodunu GitHub\'a gönderir.', en: 'Developer or QA pushes code to Git repository.' } },
      { num: '2', label: { tr: 'Webhook Tetikleyici', en: 'Webhook Trigger' }, desc: { tr: 'GitHub webhook üzerinden Jenkins\'e otomatik bildirim gönderilir.', en: 'GitHub Webhook notifies Jenkins to start a new build.' } },
      { num: '3', label: { tr: 'Test Koşumu', en: 'Test Execution' }, desc: { tr: 'Jenkins agent üzerinde Playwright veya Selenium testleri başlatılır.', en: 'Runs Playwright/pytest/Newman tests on the build agent.' } },
      { num: '4', label: { tr: 'Rapor Arşivleme', en: 'Report Archiving' }, desc: { tr: 'JUnit XML veya HTML test raporları Jenkins master\'a yüklenir.', en: 'Uploads and stores HTML/Allure test reports on Master.' } },
      { num: '5', label: { tr: 'Slack / E-posta Bildirimi', en: 'Slack Notification' }, desc: { tr: 'Test başarısız olursa post-build ile Slack kanalına anında alarm gönderilir.', en: 'Sends instant Slack alert if any automation test fails.' } }
    ]
  }
],
},

      // ── SECTION 4: ADVANCED (TR) ───────────────────────────────────────────
      {
        title: '🚀 İleri Seviye Jenkins',
        blocks: [
          {
            type: 'simple-box',
            emoji: '⚡',
            content: 'İleri seviye Jenkins, daha hızlı, akıllı ve güvenilir pipeline\'lar demektir: paralellikle 500 testi 2 saat yerine 10 dakikada çalıştır, mükemmel izolasyon için Docker kullan, polling yerine GitHub webhook\'larıyla build\'leri otomatik tetikle ve flaky testlerle görmezden gelmek yerine zarif bir şekilde başa çık. Peki paralellik neden güvenli çalışmak için Docker izolasyonuna ihtiyaç duyuyor? Çünkü aynı paylaşılan makinede 10 test worker\'ı çalıştırmak, hepsinin aynı veritabanı, aynı port ve aynı geçici dosyalar için birbirleriyle kapışması demektir — izolasyonsuz paralellik, flaky testleri garantili başarısızlığa çevirir sadece. Bu, thread-safety olmadan tek bir paylaşılan static field\'a karşı JUnit testlerini paralel çalıştırmakla aynı tuzaktır: izolasyonsuz hız, sadece yanlış sonuca daha hızlı ulaşmanın bir yoludur. Gerçek bir pipeline\'da bu, mühendislerin güvendiği 10 dakikalık bir CI koşumu ile tüm test suite\'ine olan güveni sessizce aşındıran "tekrar çalıştır, zaten flaky" kültürü arasındaki farktır.',
          },
          { type: 'heading', text: 'Paralel Test Çalıştırma' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Cross-browser testleri aynı anda çalıştır',
            code: `pipeline {
    agent any

    stages {
        stage('Cross-Browser Testler') {
            parallel {
                stage('Chrome') {
                    steps {
                        sh 'pytest tests/ --browser=chrome --junitxml=reports/chrome.xml'
                    }
                    post { always { junit 'reports/chrome.xml' } }
                }
                stage('Firefox') {
                    steps {
                        sh 'pytest tests/ --browser=firefox --junitxml=reports/firefox.xml'
                    }
                    post { always { junit 'reports/firefox.xml' } }
                }
                stage('Safari') {
                    agent { label 'mac-agent' }   // Sadece Mac agent\'ta çalışmalı
                    steps {
                        sh 'pytest tests/ --browser=webkit --junitxml=reports/safari.xml'
                    }
                    post { always { junit 'reports/safari.xml' } }
                }
            }
        }
    }
}
// Sonuç: 3 browser aynı anda test eder — 3 kat daha hızlı!`,
          },
          { type: 'heading', text: 'Docker Build Agent Olarak Kullanma' },
          {
            type: 'code',
            language: 'groovy',
            label: 'Her stage kendi izole Docker container\'ında çalışır',
            code: `pipeline {
    agent none   // Global agent yok — her stage kendi agent\'ını tanımlar

    stages {
        stage('Python API Testleri') {
            agent {
                docker {
                    image 'python:3.12-slim'
                    args  '-v /tmp:/tmp'
                }
            }
            steps {
                sh 'pip install pytest requests'
                sh 'pytest tests/api/'
            }
        }

        stage('Playwright E2E Testleri') {
            agent {
                docker { image 'mcr.microsoft.com/playwright:v1.42.0-jammy' }
            }
            steps {
                sh 'npm ci && npx playwright test'
            }
        }
    }
}
// Jenkins sunucusuna Python veya Node.js kurmana gerek yok!
// Her container izoledir — bağımlılık çakışması yaşanmaz.`,
          },
          { type: 'heading', text: 'GitHub Webhook — Push\'ta Otomatik Tetikle' },
          {
            type: 'steps',
            items: [
              'Jenkins\'te: Job → Configure → Build Triggers → "GitHub hook trigger for GITScm polling" seç',
              'GitHub\'da: Repository → Settings → Webhooks → Add webhook',
              'Payload URL: http://JENKINS_ADRESIN/github-webhook/ olarak ayarla',
              'Content type: application/json seç',
              '"Just the push event" seç (PR build\'leri için "Pull requests" da ekle)',
              '"Add webhook"\'e tıkla — GitHub test ping\'i gönderir; yeşil ✅ görünmeli',
            ],
          },
          { type: 'heading', text: 'Gerçek Hayat Senaryoları ve Çözümleri' },
          {
            type: 'error-dictionary',
              relatedTopicId: 'jenkins-errors',
            framework: 'Jenkins',
            errors: [
              {
                error: 'Selenium testleri lokalde çalışıyor ama Jenkins\'te başarısız oluyor',
                fullMessage: 'org.openqa.selenium.WebDriverException: unknown error: Chrome failed to start',
                cause: {
                  tr: 'Jenkins headless bir Linux sunucusunda çalışır, ekran yoktur. Chrome/Firefox görsel pencere açmaya çalışır — ama DISPLAY ortam değişkeni yoktur. Container\'ların içinde --no-sandbox flag\'i de gereklidir.',
                },
                solution: {
                  tr: '1) Browser seçeneklerine --headless ekle. 2) --no-sandbox ve --disable-dev-shm-usage flag\'lerini ekle. 3) En iyi çözüm: her şeyin önceden yapılandırıldığı resmi Playwright veya Selenium Docker image\'ını kullan.',
                },
                codeWrong: `# ❌ Jenkins'te başarısız — görsel pencere açmaya çalışır
from selenium import webdriver
driver = webdriver.Chrome()  # CI sunucusunda ekran yok!`,
                codeFixed: `# ✅ Jenkins'te çalışır — headless mode
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

opts = Options()
opts.add_argument('--headless')              # GUI gerekmez
opts.add_argument('--no-sandbox')            # Docker/CI'da zorunlu
opts.add_argument('--disable-dev-shm-usage') # /dev/shm bellek sorunlarını önler
opts.add_argument('--window-size=1920,1080') # Viewport boyutunu ayarla

driver = webdriver.Chrome(options=opts)
driver.get('https://example.com')`,
              },
              {
                error: 'Flaky testler pipeline\'ı rastgele bozuyor',
                fullMessage: 'Build #45 BAŞARISIZ — 1 test başarısız. Build #46 BAŞARILI — aynı kod, aynı test.',
                cause: {
                  tr: 'Flaky test: aynı kodla bazen geçen, bazen başarısız olan test. Sebepler: timing/bekleme sorunları, test sırası bağımlılığı, race condition, dış servis kararsızlığı.',
                },
                solution: {
                  tr: '1) Otomatik retry için pytest-rerunfailures ekle. 2) Bilinen flaky testleri ayrı bir stage\'e al, "failure" yerine "unstable" kullan. 3) Bilinen flaky testin production deployment\'larını engellemesine asla izin verme.',
                },
                codeWrong: `# ❌ Retry yok — bir flaky test tüm pipeline'ı bozar
sh 'pytest tests/'  // İlk başarısızlık = kırmızı build`,
                codeFixed: `# ✅ Otomatik retry ile — flaky testler 3 şans alır
sh 'pytest tests/ --reruns 3 --reruns-delay 2'

# Daha iyisi: Jenkinsfile'da izole et
stage('Flaky Testler') {
    steps {
        sh 'pytest tests/ -m flaky --reruns 3'
    }
    post {
        failure { unstable('Flaky testler 3 denemeden sonra da başarısız') }
    }
}`,
              },
              {
                error: 'Pipeline executor bekleyerek takılıp kalıyor',
                fullMessage: 'Still waiting to schedule task — waiting for next available executor.',
                cause: {
                  tr: 'Tüm Jenkins executor\'ları meşgul, gerekli label\'a sahip agent offline, veya input() adımı insan onayını sonsuza kadar bekliyor.',
                },
                solution: {
                  tr: '1) Agent\'larda executor sayısını artır (Jenkins admin). 2) Pipeline\'daki agent label\'ının online bir agent\'la eşleştiğini kontrol et. 3) Input step\'lere her zaman timeout() ekle. 4) Executor açlığını önlemek için Docker agent kullan.',
                },
                codeWrong: `stage('Onay') {
    steps {
        input 'Production\'a deploy edilsin mi?'
        // ❌ Kimse yanıtlamazsa sonsuza kadar bekler
    }
}`,
                codeFixed: `stage('Onay') {
    options {
        timeout(time: 2, unit: 'HOURS')  // ✅ 2 saat sonra otomatik iptal
    }
    steps {
        input message: 'Production\'a deploy edilsin mi?',
              submitter: 'admin,qa-lead'  // Kimin onaylayabileceğini kısıtla
    }
}`,
              },
            ],
          },
          ...jenkinsAdvancedInteractiveBlocks,
          jenkinsParallelStagesFilm,
          {
            type: 'quiz',
            question: 'Birden fazla Jenkins stage\'ini AYNI ANDA çalıştırmak için hangi directive kullanılır?',
            options: [
              { id: 'a', text: 'Her stage\'e "concurrent: true" ekle' },
              { id: 'b', text: 'Üst stage içinde "parallel { stage(...) }" kullan' },
              { id: 'c', text: 'Birden fazla ayrı Jenkinsfile oluştur' },
              { id: 'd', text: 'Pipeline bloğuna "async: true" ekle' },
            ],
            correct: 'b',
            explanation: '"parallel { }" directive\'i bir stage içinde iç içe stage\'leri eş zamanlı çalıştırır. Bu şekilde Chrome, Firefox ve Safari\'yi aynı anda test edip toplam süreyi 3\'e bölersin.',
          
        retryQuestion: {
      "question": "Jenkins Pipeline üzerinde birden fazla işin (task) birbirini beklemeden eş zamanlı olarak yürütülmesi için doğru yapılandırma hangisidir?",
      "options": [
            {
                  "id": "a",
                  "text": "stage içinde \"multi-thread: true\" parametresini kullanmak"
            },
            {
                  "id": "b",
                  "text": "parallel bloğu içerisinde ayrı stage tanımları yapmak"
            },
            {
                  "id": "c",
                  "text": "Tüm pipeline'ı tek bir stage içine alıp \"sequential: false\" yapmak"
            },
            {
                  "id": "d",
                  "text": "Her job için ayrı bir jenkins agent tanımlayıp pipe ile bağlamak"
            }
      ],
      "correct": "b",
      "explanation": "Jenkins Pipeline'da birden fazla işi paralel çalıştırmak için 'parallel' bloğu kullanılır. Bu blok, içine yazılan stage'leri veya komutları aynı anda başlatarak kaynakların verimli kullanılmasını sağlar."
    }
  },
  {
    type: 'simulation',
    icon: '🔧',
    color: '#ef4444',
    title: { tr: 'CI/CD Pipeline — Canlı Simülasyon', en: 'CI/CD Pipeline — Live Simulation' },
    scenario: 'jenkins-pipeline',
    description: {
      tr: '"▶ Build Başlat" butonuna bas: Checkout → Build → Test → SonarQube → Deploy aşamalarını canlı izle. Her stage tamamlanınca Jenkinsfile\'da yeşile döner.',
      en: 'Press "▶ Start Build": watch Checkout → Build → Test → SonarQube → Deploy stages execute live. Each stage turns green in the Jenkinsfile on the right as it completes.',
    },
    code: `// Jenkinsfile — Declarative Pipeline
pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { git branch: 'main', url: 'https://github.com/org/repo.git' }
        }
        stage('Build') {
            steps { sh 'mvn clean package -DskipTests' }
        }
        stage('Test') {
            steps {
                sh 'mvn test'
                junit '**/target/surefire-reports/*.xml'
            }
        }
        stage('SonarQube') {
            steps {
                withSonarQubeEnv('SonarCloud') { sh 'mvn sonar:sonar' }
                waitForQualityGate abortPipeline: true
            }
        }
        stage('Deploy') {
            when { branch 'main' }
            steps { sh './scripts/deploy-staging.sh' }
        }
    }
}`,
    language: 'groovy'
  }
],
},

      // ── SECTION 5: GERÇEK HAYAT ─────────────────────────────────────────────
      {
        title: '🛠️ Gerçek Hayat',
        blocks: [
          { type: 'simple-box', emoji: '🛠️', content: "Jenkins, fabrika montaj hattı ustabaşıdır — yeni bir parça (commit) geldiği anda onu otomatik olarak muayeneden (build), kalite kontrolden (test) ve paketlemeden (deploy) geçirir, kimsenin elle itmesine gerek kalmadan. Peki bu neden sadece bir kolaylıktan fazlasıdır? Çünkü hiç yorulmayan, dikkati dağılmayan, deadline baskısı hissetmeyen bir ustabaşı, sabah 9'da push'lanan commit'e de release freeze öncesi gece 11:58'de aceleyle gönderilen commit'e de AYNI kalite kontrolünü uygular — tam olarak bir Java ekibinin, yorgun bir developer'ın 'sadece bu sefer' testleri atlama kararına güvenmek yerine her PR'da `mvn verify`'ı zorunlu kılan bir build server'dan elde ettiği tutarlılık. Bir ekip genelinde çarpılan o tek atlanmış adım, 'kendi testimde çalışıyordu' regresyonlarının production'a ulaşmasının yoludur." },
          { type: 'heading', text: 'Hangi İhtiyaca Cevap Verir? Jenkins Olmadan Hayat Nasıl Zordu' },
          { type: 'text', content: "CI/CD sunucusu olmadan, her build ve test çalıştırması manuel bir ayindir: geliştirici en güncel kodu çeker, build\'i lokalde çalıştırır, test süitini lokalde çalıştırır (hatırlarsa) ve ancak ondan sonra merge eder. 'Benim makinemde çalışıyor' doğrulanamaz olduğu için hatalar sızar, ve elle yapması çok uzun sürdüğü için her merge öncesi kimse tam regresyon süitini çalıştırmaz. Jenkins bunu otomatikleştirir — böylece her tek commit her seferinde aynı şekilde build edilir ve test edilir, deadline baskısı altında hiçbir insan bir adımı atlayamaz." },
          { type: 'heading', text: 'Gerçek Senaryo: Spring Boot + React Monorepo' },
          { type: 'text', content: "Bir ekip aynı monorepo\'dan bir Spring Boot backend ve bir React frontend\'i ship ediyor. QA lead\'e şu görev veriliyor: 'Her pull request\'in otomatik olarak build edilip test edildiği ve hiçbir insan merge etmeden önce manuel review için bir preview ortamının hazır olduğu bir pipeline kur.'" },
          {
            type: 'steps',
            items: [
              'Repo köküne şu stage\'leri içeren bir Jenkinsfile oluştur: Checkout → Backend Build (Maven) → Frontend Build (npm) → Unit Tests (JUnit + Jest, paralel çalışır) → Selenium E2E (docker-compose stack\'ine karşı) → SonarQube scan → Preview\'a Deploy',
              'Her PR açıldığında/güncellendiğinde Jenkins\'in otomatik tetiklenmesi için bir GitHub webhook\'u yapılandır — elle "Build Now" tıklamasına gerek yok',
              'Backend ve frontend unit testlerini eş zamanlı çalıştırmak için parallel { } directive\'ini kullan, pipeline süresini 12 dakikadan 5 dakikaya indir',
              'docker-compose ile tüm stack\'i ayağa kaldıran, E2E süitini ona karşı çalıştıran ve sonra söken bir Selenium stage\'i ekle — unit testlerin göremediği entegrasyon hatalarını yakala',
              'Herhangi bir reviewer\'ın tam olarak hangi testin neden başarısız olduğuna tıklayabilmesi için JUnit XML + Allure HTML raporunu build artifact olarak yayınla',
              'PR status check\'i yapılandır: Jenkins doğrudan GitHub PR\'ında pending/success/failure raporlar, pipeline yeşil olana kadar merge butonunu engeller',
              'İlk gerçek yakalama: bir frontend değişikliği backend test süitinin kontrol etmediği bir API sözleşmesini bozdu — E2E stage\'i başarısız oldu, PR engellendi ve hata asla main\'e ulaşmadı',
            ]
          },
          { type: 'heading', text: 'Jenkins\'i Alternatiflerle Karşılaştırma — Gerçek Hayat Trade-off\'ları' },
          {
            type: 'table',
            headers: ['Araç', 'Avantajlar ✅', 'Dezavantajlar ❌', 'Ne zaman tercih edilmeli?'],
            rows: [
              ['Jenkins', 'Ücretsiz, self-hosted (tam kontrol), 1800+ plugin, herhangi bir dil/stack ile çalışır', 'Sunucuyu sen yönetirsin (upgrade, güvenlik yaması), Groovy DSL\'in öğrenme eğrisi var', 'Organizasyon on-prem/self-hosted CI, karmaşık özel pipeline\'lar gerektiriyorsa veya zaten büyük bir legacy plugin ekosistemi varsa'],
              ['GitHub Actions', 'Yönetilecek sıfır altyapı, kodun yanında yaşar, hazır action\'lardan oluşan büyük bir marketplace', 'GitHub\'a vendor lock-in, yüksek build hacminde pahalılaşabilir', 'Repo zaten GitHub\'da yaşıyorsa ve sunucu bakımı olmadan en hızlı CI yoluna ihtiyaç varsa'],
              ['GitLab CI', 'GitLab\'a yerleşik, mükemmel yerleşik Docker registry ve Kubernetes entegrasyonu', 'En iyi deneyim için uçtan uca GitLab kullanmak gerekir', 'Organizasyon zaten kaynak kontrolü için GitLab\'da standartlaşmışsa ve tek bir birleşik araç istiyorsa'],
            ]
          },
          { type: 'heading', text: 'Gerçek Hayat Entegrasyon Akışı' },
          {
            type: 'visual', variant: 'flow',
            title: 'Bir Jenkins Pipeline\'ı Gerçekten Nasıl Bir Merge Kararına Ulaşır',
            steps: [
              { num: '1', label: 'Dev PR açar', desc: 'git push origin feature-branch' },
              { num: '2', label: 'Webhook tetiklenir', desc: 'GitHub Jenkins\'i anında bilgilendirir', highlight: true },
              { num: '3', label: 'Pipeline çalışır', desc: 'Build → Test → Selenium E2E → Scan' },
              { num: '4', label: 'Status gönderilir', desc: 'PR\'da yeşil tik veya kırmızı X' },
              { num: '5', label: 'Reviewer karar verir', desc: 'Merge butonu sadece yeşilse aktif', highlight: true },
              { num: '6', label: 'Deploy stage', desc: 'main\'e merge\'de: staging\'e otomatik deploy' },
            ],
            note: 'Hiçbir insan test süitini elle çalıştırmaz — pipeline her tek merge için kapı bekçisidir.',
          },
          { type: 'heading', text: 'Uygulamalı Mini Proje — Kendin Dene' },
          { type: 'text', content: 'Gerçek bir çok aşamalı pipeline\'ın çalıştığını görmek için bunu package.json olan herhangi bir küçük repo\'da bir Jenkinsfile\'a yapıştır.' },
          {
            type: 'code', code: `pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Install') {
            steps { sh 'npm install' }
        }
        stage('Test') {
            steps { sh 'npm test -- --reporters=default --reporters=jest-junit' }
        }
        stage('Build') {
            steps { sh 'npm run build' }
        }
    }
    post {
        always {
            junit 'junit.xml'
        }
    }
}
// Bu dosyayı push et, repo'yu işaret eden bir Jenkins Pipeline job'u
// oluştur, "Build Now"a tıkla — her stage'in gerçek zamanlı olarak
// yeşil/kırmızı yandığını izle.`
          },
          ...jenkinsRealWorldInteractiveBlocks,
          jenkinsPrToProdFilm,
          {
            type: 'quiz',
            question: 'Bir organizasyon tam kontrole sahip self-hosted CI istiyor, karmaşık özel pipeline\'lara ihtiyacı var ve zaten büyük bir legacy plugin ekosistemine sahip. Hangi araç buna en uygun, ve neden?',
            options: [
              { id: 'a', text: 'GitHub Actions, çünkü sıfır altyapı yönetimi gerektirir' },
              { id: 'b', text: 'Jenkins, çünkü ücretsizdir, self-hosted tam kontrol sağlar ve herhangi bir dil/stack için 1800+ plugin sunar' },
              { id: 'c', text: 'Hiçbiri — manuel deploy scriptleri her zaman daha basittir' },
              { id: 'd', text: 'GitLab CI, çünkü sadece GitHub repo\'larıyla çalışır' },
            ],
            correct: 'b',
            explanation: 'Jenkins, tam olarak bir organizasyonun CI\'ı kendi altyapısında (on-prem/self-hosted) çalıştırması gerektiğinde, pipeline üzerinde tam kontrol istediğinde ve zaten devasa plugin ekosistemine bağımlı olduğunda doğru seçimdir. GitHub Actions bu kontrolü sıfır altyapı yönetimi ve sıkı GitHub entegrasyonuyla takas eder — bu, repo\'su zaten GitHub\'da yaşayanlar için harikadır ama vendor lock-in getirir ve yüksek build hacminde pahalılaşabilir — doğru araç ham popülerliğe değil, organizasyonun hosting ve ekosistem kısıtlarına bağlıdır.',
            retryQuestion: {
              question: 'Var olan bir altyapı ekibi olmayan, repo\'su zaten GitHub\'da olan ve ops yükünü minimize etmek isteyen bir startup bir CI aracı seçiyor. Burada GitHub Actions\'ı Jenkins\'e karşı en güçlü destekleyen faktör hangisidir?',
              options: [
                { id: 'a', text: 'GitHub Actions Jenkins\'ten daha fazla plugin\'e sahiptir' },
                { id: 'b', text: 'Provision veya bakım gerektiren sıfır altyapı — kimsenin bir Jenkins sunucusunu çalıştırması, yamalaması veya ölçeklendirmesi gerekmez' },
                { id: 'c', text: 'GitHub Actions kullanımdan bağımsız her zaman ücretsizdir' },
                { id: 'd', text: 'Jenkins GitHub ile hiç entegre olamaz' },
              ],
              correct: 'b',
              explanation: 'Özel altyapı/ops kapasitesi olmayan küçük bir ekip için Jenkins\'in en büyük pratik maliyeti aracın kendisi değildir — zamanla Jenkins sunucusunu (ve agent\'larını) çalıştırmak, yamalamak ve ölçeklendirmektir. GitHub Actions, GitHub runner\'ları yönettiği için bu işin tamamını ortadan kaldırır — bu, bu spesifik ekip için Jenkins\'in büyük plugin ekosisteminden (ki bu ekip muhtemelen zaten tam kapasitesine ihtiyaç duymayacaktır) çok daha önemlidir.',
            },
          },
        ],
      },

      // ── SECTION 6: EKOSİSTEM ────────────────────────────────────────────────
      {
        title: '🔗 Ekosistem',
        blocks: [
          { type: 'simple-box', emoji: '🔗', content: "Tek başına Jenkins, orkestrası olmayan bir şeftir — müziğin tam olarak ne zaman başlayacağını bilir ama enstrümanları sağlaması için Docker'a (tutarlı ortamlar), notaları sağlaması için Git'e (tek doğruluk kaynağı) ve seyirciye performansın nasıl geçtiğini söylemesi için Slack'e ihtiyacı vardır. Peki Jenkins zaten herhangi bir shell komutunu çalıştırabiliyorsa, neden her şeyi kendi içinde scriptlemiyor da bu araçlara ihtiyaç duyuyor? Çünkü Jenkins'in işi orkestrasyondur, state değil — tıpkı bir Java `@Scheduled` job'ının aynı zamanda kendi veritabanı ve loglama framework'ü olmaması gerektiği gibi, Jenkins de kaynak geçmişini, runtime ortamını veya bildirim kanalını sahiplenmemelidir. Her araç ayrı, değiştirilebilir ve bağımsız test edilebilir kalır. Bu ayrımı atlamanın QA maliyeti hızla ortaya çıkar: kendi ortam kurulumunu Docker kullanmak yerine elle yazan bir pipeline, developer'ların yerelde çalıştırdığından zamanla sapar ve 'Jenkins'te yeşil, benim makinemde kırmızı' nadir değil tekrarlayan bir incident haline gelir." },
          { type: 'heading', text: 'Jenkins Büyük Resme Nasıl Uyuyor' },
          { type: 'text', content: 'Tek başına Jenkins bir orkestratördür — kendisi hiçbir şey build etmez, test etmez veya deploy etmez, bu işi yapması için bir tetikleyici üzerine diğer araçları çağırır. Gerçek değeri onu tetikleyen bir versiyon kontrol sistemine, her build\'e temiz ve tekrarlanabilir bir ortam veren bir container runtime\'a, merge\'leri sadece "testler geçti" den fazlasıyla kapılayan bir kod kalite tarayıcısına ve döngüyü insanlara geri kapatan bir bildirim sistemine bağlanmasından gelir.' },
          {
            type: 'visual', variant: 'boxes',
            title: 'Jenkins Ekosistemi — Kim Kiminle Konuşuyor',
            items: [
              { icon: '🐙', label: 'Git / GitHub', desc: 'push/PR\'da webhook Jenkins\'i tetikler' },
              { arrow: true },
              { icon: '🔧', label: 'Jenkins', desc: 'pipeline aşamalarını orkestre eder' },
              { arrow: true },
              { icon: '🐳', label: 'Docker', desc: 'temiz, tekrarlanabilir build agent\'ları sağlar', highlight: true },
              { arrow: true },
              { icon: '🔍', label: 'SonarQube', desc: 'merge\'leri kod kalitesi/coverage ile kapılar' },
              { arrow: true },
              { icon: '💬', label: 'Slack / Email', desc: 'ekibe pass/fail bildirir', highlight: true },
            ],
            note: 'Her araç kendi işini iyi yapar — Git tetikler, Jenkins orkestre eder, Docker izole eder, SonarQube kapılar, Slack bildirir.',
          },
          ...jenkinsEcosystemInteractiveBlocks,
          { type: 'heading', text: 'Üç Temel İlişki' },
          {
            type: 'table',
            headers: ['İlişki', 'Nasıl Birlikte Çalışırlar', 'Hangi Sorunu Çözer'],
            rows: [
              ['Jenkins ↔ Git/GitHub', 'Her push/PR\'da bir webhook tetiklenir, pipeline\'ı sıfır manuel tıklamayla otomatik başlatır', 'İnsan darboğazını ortadan kaldırır — kimse merge öncesi testleri çalıştırmayı unutamaz'],
              ['Jenkins ↔ Docker', 'Her pipeline çalıştırması build agent olarak taze container\'lar başlatır, her seferinde aynı Node/Java/Python sürümünü garanti eder', '"Benim makinemde çalışıyor" sorununu ortadan kaldırır — CI ortamı her tek build için aynıdır'],
              ['Jenkins ↔ Kubernetes', 'Jenkins build edilen Docker image\'ını pipeline\'ın son aşaması olarak doğrudan bir K8s cluster\'ına deploy edebilir (kubectl apply)', '"Kod merge edildi" ile "kod staging/production\'da çalışıyor" arasını manuel bir deploy adımı olmadan bağlar'],
              ['Jenkins ↔ SonarQube', 'Bir pipeline aşaması bir SonarQube taraması çalıştırır ve Quality Gate merge\'e izin vermeden önce pass/fail karar verir', 'Sadece bozuk kodu değil, yeni güvenlik açığı, kod tekrarı veya düşen test coverage\'ı olan kodu da engeller'],
            ]
          },
          { type: 'heading', text: 'Jenkins Diğer QA/DevOps Araçları Yanında Nerede Duruyor' },
          { type: 'text', content: 'Tipik bir pipeline\'da: Git Jenkins\'i tetikler → Jenkins uygulamayı build etmek için bir Docker container başlatır → unit testleri, ardından başka bir container içinde Selenium/Playwright E2E testlerini çalıştırır → SonarQube kalite kapıları için tarar → başarılı olursa Jenkins image\'ı bir registry\'e push eder ve bir Kubernetes deploy\'u tetikler → Slack sonucu duyurur. QA mühendisleri Jenkins\'e en çok bu pipeline\'ın test aşamalarını eklerken veya debug ederken dokunur.' },
          jenkinsPluginEcosystemFilm,
          {
            type: 'quiz',
            question: 'Jenkins\'in her pipeline çalıştırmasında build agent olarak taze bir Docker container başlatmasının temel avantajı nedir?',
            options: [
              { id: 'a', text: 'Pipeline YAML\'ını kısaltır' },
              { id: 'b', text: 'Her seferinde aynı Node/Java/Python sürümünü garanti eder, "bende çalışıyor" tarzı CI başarısızlıklarını ortadan kaldırır' },
              { id: 'c', text: 'Jenkinsfile ihtiyacını ortadan kaldırır' },
              { id: 'd', text: 'Otomatik olarak production\'a deploy eder' },
            ],
            correct: 'b',
            explanation: 'Taze container olmadan, bir Jenkins agent\'ının kurulu araç sürümleri zamanla kayabilir (bir plugin güncellemesi, manuel kurulan bir bağımlılık, bir OS yaması) — bu da bir build\'in bir çalıştırmada geçip kod değişikliği olmadan başka bir çalıştırmada gizemli şekilde başarısız olmasına yol açar. Belirli bir image\'a sabitlenmiş taze bir Docker container başlatmak, her tek build\'in byte-identik araçlarla başlamasını garanti eder — bu, "bende çalışıyor"un geliştirici laptop\'ları için tanımladığı aynı kök neden sınıfıdır.',
            retryQuestion: {
              question: 'Bir Jenkins pipeline\'ı build container\'ını sadece `maven:latest` yerine `maven:3.9.6-eclipse-temurin-17`a sabitliyor. Tam tag\'i sabitlemek neden önemlidir?',
              options: [
                { id: 'a', text: 'Build\'i daha hızlı çalıştırır' },
                { id: 'b', text: '`maven:latest` zamanla sessizce farklı, daha yeni bir image\'a işaret edebilir, sabitlenmiş bir image\'ın önlemeyi amaçladığı tam sürüm kayması sorununu yeniden ortaya çıkarır' },
                { id: 'c', text: 'Jenkins tam bir tag olmadan image pull edemez' },
                { id: 'd', text: 'Bir Dockerfile ihtiyacını tamamen ortadan kaldırır' },
              ],
              correct: 'b',
      "explanation": "`:latest` sabit bir sürüm değildir — o tag altında en son yayınlanan image\'a yeniden atanan hareketli bir işaretçidir. `maven:latest` kullanan bir pipeline, hiçbir kod değişikliği olmadan gelecek ay farklı bir Maven/JDK sürümüyle sessizce build etmeye başlayabilir, bu da bir Docker image\'ını sabitlemenin başta çözmesi gereken aynı \"dün geçti, bugün başarısız oluyor\" kayma sorununu yeniden yaratır.",
    }
  },
  {
    type: 'feynman-checkpoint',
    prompt: 'Explain how parallel test execution in Jenkins affects resource management, and why a test team should care, in simple terms (as if explaining to a 5-year-old).',
    promptTr: 'Jenkins\'te paralel test koşumunun kaynak yönetimini (CPU/Memory/Network) nasıl etkilediğini ve test ekibinin bunu neden önemsemesi gerektiğini, 5 yaşındaki bir çocuğa anlatır gibi (teknik jargon kullanmadan) basit terimlerle açıkla.',
    keywords: [
      ['paralel', 'parallel', 'aynı anda', 'concurrent', 'simultaneous'],
      ['kaynak', 'resource', 'cpu', 'ram', 'hafıza', 'memory', 'sunucu', 'agent', 'executor'],
      ['yavaş', 'slow', 'çökme', 'crash', 'limit', 'darboğaz', 'bottleneck']
    ],
    modelAnswerEn: 'Running tests in parallel is like cooking multiple dishes on a stove at the same time. It makes dinner ready much faster, but if you put too many pots on the stove, you run out of burners or gas (CPU and memory), and everything might burn (crash). Test teams need to balance speed with how much resources they have.',
    modelAnswerTr: 'Paralel test koşmak, ocaktaki tüm gözlerde aynı anda farklı yemekler pişirmek gibidir. Akşam yemeği çok daha hızlı hazır olur, ama ocağa bir anda çok fazla tencere koyarsan gaz yetmeyebilir veya ocak taşabilir (CPU ve RAM tükenir, sistem çöker). Bu yüzden hızı ve kaynakları dengede tutmalıyız.',
    minScore: 2
  }
],
},

      // ── SECTION 7: INTERVIEW Q&A (TR) ─────────────────────────────────────
      {
        title: '💼 Jenkins Mülakat Soruları',
        blocks: [
          jenkinsInterviewBuildLifecycleFilm,
          {
            type: 'step-animation',
            title: { tr: 'Mülakatta Sık Sorulan: Build Neden Kuyrukta Bekliyor', en: 'Common Interview Question: Why Is My Build Waiting in the Queue' },
            steps: [
              { id: 1, icon: '🕒', label: { tr: 'İstek kuyruğa girer', en: 'Request enters the queue' }, detail: { tr: 'Webhook veya manuel tetikleme build isteğini Build Queue\'suna koyar; henüz hiçbir executor tahsis edilmedi.', en: 'A webhook or manual trigger places the build request in the Build Queue; no executor has been assigned yet.' } },
              { id: 2, icon: '⚙️', label: { tr: 'Uygun executor aranır', en: 'A matching executor is searched' }, detail: { tr: 'Jenkins, gerekli label\'a (docker, linux vb.) sahip boş bir agent/executor arar.', en: 'Jenkins looks for a free agent/executor that matches the required label (docker, linux, etc.).' } },
              { id: 3, icon: '📁', label: { tr: 'Workspace ayrılır', en: 'A workspace is allocated' }, detail: { tr: 'Bulunan executor kendi Workspace dizinini oluşturur ve kaynak kodu checkout eder.', en: 'The found executor creates its own Workspace directory and checks out the source code.' } },
              { id: 4, icon: '🔧', label: { tr: 'Pipeline koşar', en: 'The pipeline runs' }, detail: { tr: 'Stage\'ler bu workspace içinde çalışır; post {} ile artifact\'ler arşivlenir.', en: 'Stages run inside this workspace; post {} archives the artifacts.' } },
              { id: 5, icon: '🚦', label: { tr: 'Tüm executor\'lar meşgulse bekleme uzar', en: 'If all executors are busy, the wait grows' }, detail: { tr: 'Bu bir pipeline hatası değildir — agent/executor KAPASİTE sorunudur; mülakatın doğru cevabı budur.', en: 'This is not a pipeline bug — it is an agent/executor CAPACITY issue; that is the correct interview answer.' } },
            ],
          },
          {
            type: 'code-playground',
            relatedTopicId: 'jenkins-ci-cd',
            id: 'jenkins-interview-build-lifecycle-practice',
            label: { tr: 'Pratik: Bir Mülakat Sorusuna Kod Üzerinden Cevap Ver', en: 'Practice: Answer an Interview Question Through Code' },
            language: 'groovy',
            task: {
              tr: 'Amaç: "Build\'im neden başlamıyor?" mülakat sorusuna, agent/executor kapasitesini gösteren bir Jenkinsfile parçasıyla cevap vermek. Java analojisi: bir thread pool\'da tüm thread\'ler meşgulse yeni görev nasıl kuyrukta beklerse, Jenkins executor\'ları da aynı şekilde davranır.',
              en: 'Goal: answer the "Why isn\'t my build starting?" interview question with a Jenkinsfile snippet that shows agent/executor capacity. Java analogy: just as a new task waits in the queue when every thread in a thread pool is busy, Jenkins executors behave the same way.',
            },
            explanation: {
              tr: 'TODO yerlerini doldur: agent label\'ı ile hangi executor havuzunun kullanılacağını belirt, ardından bir stage ekle.',
              en: 'Fill in the TODOs: specify which executor pool to use via the agent label, then add a stage.',
            },
            code: {
              tr: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
              en: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
            },
            starterCode: {
              tr: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
              en: `pipeline {
    agent { label TODO }
    stages {
        stage('Test') { steps { TODO } }
    }
}`,
            },
            solutionCode: {
              tr: `pipeline {
    agent { label 'linux' }
    stages {
        stage('Test') { steps { sh 'pytest tests/' } }
    }
}`,
              en: `pipeline {
    agent { label 'linux' }
    stages {
        stage('Test') { steps { sh 'pytest tests/' } }
    }
}`,
            },
            expected: {
              tr: `'linux' etiketli bir executor bulunursa build hemen başlar; bulunamazsa kuyrukta bekler.`,
              en: `If an executor labeled 'linux' is found, the build starts immediately; otherwise it waits in the queue.`,
            },
            hints: [
              { tr: 'agent { label \'linux\' } belirli bir executor grubunu hedefler.', en: 'agent { label \'linux\' } targets a specific executor group.' },
              { tr: 'Etiketle eşleşen boş bir executor yoksa build kuyrukta bekler, bu bir hata değildir.', en: 'If there is no free executor matching the label, the build waits in the queue — this is not a bug.' },
              { tr: 'sh adımı steps {} içinde çalışır, agent bloğunun dışında değil.', en: 'The sh step runs inside steps {}, not outside the agent block.' },
            ],
            xpReward: 12,
          },
          {
            type: 'interview-questions',
              relatedTopicId: 'jenkins-ci-cd',
            topic: 'Jenkins CI/CD',
            questions: [
              // ── TEMEL ──────────────────────────────────────────
              {
                level: 'basic',
                q: { tr: 'Jenkins nedir ve yazılım geliştirmede neden kullanılır?' },
                a: { tr: 'Jenkins, Java ile yazılmış açık kaynaklı bir CI/CD otomasyon sunucusudur. Her developer kod push\'ladığında Jenkins otomatik olarak build eder, test eder ve opsiyonel olarak deploy eder. Hataları commit\'ten dakikalar içinde yakalar, manuel işi azaltır ve her değişiklikte tutarlı kalite sağlar. QA\'da Jenkins, test suite\'lerimizin yaşadığı ve çalıştığı yerdir — her commit Selenium, pytest veya Playwright testlerimizi otomatik olarak tetikler.' },
              },
              {
                level: 'basic',
                q: { tr: 'Continuous Integration ile Continuous Delivery arasındaki fark nedir?' },
                a: { tr: 'CI (Continuous Integration), her kod commit\'ini otomatik olarak build edip test eder — hataları erken yakalar. CD (Continuous Delivery), CI\'yı genişletir: testler geçtikten sonra staging\'e otomatik deploy eder, ama production için insan onayı gerekir. Continuous Deployment daha da ileri gider — production deploy da tamamen otomatiktir. QA\'da: CI, test suite\'lerimizin çalıştığı yerdir; CD, her zaman en son deploy edilmiş koda karşı test etmemizi sağlar.' },
              },
              {
                level: 'basic',
                q: { tr: 'Jenkinsfile nedir ve nerede bulunur?' },
                a: { tr: 'Jenkinsfile, tüm CI/CD pipeline\'ını Groovy tabanlı DSL kullanarak kod olarak tanımlayan bir metin dosyasıdır. Kaynak repository\'sinin kökünde (kodunla birlikte) yaşar, böylece versiyonlanır, PR\'larda code review\'dan geçirilir ve kod ile birlikte evrilir. Bu "Pipeline as Code" yaklaşımı, Jenkins GUI\'sinde tıklayarak yapılandırmayı kod öncelikli bir yaklaşımla değiştirdi. Faydaları: geçmiş, rollback, ekip review ve ortamlar arası tutarlılık.' },
              },
              {
                level: 'basic',
                q: { tr: 'Declarative Jenkins Pipeline\'ının ana bölümleri nelerdir?' },
                a: { tr: 'Temel bölümler: "pipeline" (kök blok), "agent" (nerede çalışacak — any, docker, label), "stages" (tüm stage\'lerin container\'ı), "stage" (Build/Test/Deploy gibi bir mantıksal adım), "steps" (gerçek komutlar: sh, echo, git) ve "post" (tamamlandıktan sonra: always, success, failure, unstable). "environment" bloğu değişken ve credential tutar. Analoji: pipeline fabrika, stage\'ler departman, step\'ler bireysel eylemdir.' },
              },
              {
                level: 'basic',
                q: { tr: 'Jenkinsfile\'da sh ile bat arasındaki fark nedir?' },
                a: { tr: '"sh", Linux/Mac agent\'larında shell komutları çalıştırır. "bat", Windows agent\'larında batch komutları çalıştırır. Cross-platform pipeline\'lar için isUnix() ile OS kontrol edilebilir. QA otomasyonunda "sh" neredeyse her zaman kullanılır çünkü CI/CD sunucuları genellikle Linux çalıştırır. Modern ekipler Docker agent kullanarak bu OS sorununu tamamen ortadan kaldırır — container OS her zaman Linux olur.' },
              },
              // ── ORTA SEVİYE ─────────────────────────────────────
              {
                level: 'intermediate',
                q: { tr: 'post { always }, post { success } ve post { failure } arasındaki fark nedir?' },
                a: { tr: 'post { always } build sonucundan bağımsız çalışır — temizlik, artifact arşivleme ve test raporu yayınlamak için kullan (başarısız olsa bile raporları görmek isteriz). post { success } sadece tüm stage\'ler geçtiğinde çalışır — deployment ve başarı bildirimleri için. post { failure } sadece pipeline başarısız olduğunda çalışır — Slack alert için. QA kuralı: raporları her zaman "always"\'de arşivle, asla sadece "success"\'de koyma.' },
              },
              {
                level: 'intermediate',
                q: { tr: 'Credential\'ları (parola, API token) Jenkins\'te güvenli şekilde nasıl geçirirsin?' },
                a: { tr: 'Jenkins\'in yerleşik Credentials store\'u vardır (Manage Jenkins → Credentials). Buraya gizli bilgileri eklersin (kullanıcı adı/parola, gizli metin, SSH anahtarı, sertifika). Jenkinsfile\'da environment bloğunda credentials("id") ile referans alırsın. Jenkins bunları log\'da "****" olarak maskeleyerek environment variable olarak enjekte eder. Asla Jenkinsfile\'a credential hardcode etme — Git\'e commit edilir ve repo erişimi olan herkes görebilir.' },
              },
              {
                level: 'intermediate',
                q: { tr: 'Jenkins build\'ini sadece belirli bir branch\'e kod push edildiğinde nasıl tetiklersin?' },
                a: { tr: 'Stage içinde "when" directive\'ini kullan: when { branch "main" }. PR build\'leri için: when { changeRequest() }. Birden fazla branch için: when { anyOf { branch "main"; branch "develop" } }. Alternatif olarak Multibranch Pipeline + Branch Source plugin kullan — Jenkins, Jenkinsfile\'ı olan her branch için otomatik job oluşturur. QA\'da: her branch\'te smoke test (2 dk), sadece main\'de full regression (20 dk) çalıştırırız.' },
              },
              {
                level: 'intermediate',
                q: { tr: 'Jenkins Agent nedir ve neden birden fazla agent kullanılır?' },
                a: { tr: 'Jenkins Agent, gerçek build/test işini çalıştıran bir makinedir. Controller (master) job\'ları organize eder ama çalıştırmamalıdır. Birden fazla agent şunları sağlar: makineler arası paralel çalışma, OS\'e özgü testler (Mac\'te Safari), gerçek cihazlarda test ve yük dağılımı. Agent fiziksel makine, VM veya Docker container olabilir. Label routing: agent { label "linux-docker" } eşleşen agent\'a işi gönderir.' },
              },
              {
                level: 'intermediate',
                q: { tr: 'Test artifact\'larını nasıl arşivler ve Jenkins\'ten indirilebilir yaparsın?' },
                a: { tr: 'archiveArtifacts kullan: archiveArtifacts artifacts: "reports/**", allowEmptyArchive: true. Bu dosyaları build sayfasından indirilebilir yapar. HTML raporlar için: publishHTML([reportDir: "reports", reportFiles: "index.html", reportName: "Test Raporu"]). JUnit için: junit "results/junit.xml" — job görünümünde trend grafiği gösterir. Her zaman allowEmptyArchive: true kullan; testler çalışmadan build ölürse hata vermez.' },
              },
              // ── İLERİ SEVİYE ────────────────────────────────────
              {
                level: 'advanced',
                q: { tr: '2 saat süren 500+ Selenium testi için Jenkins pipeline\'ını nasıl tasarlarsın?' },
                a: { tr: 'Testleri modüle göre paralel stage\'lere böl. Her birinde 50 test çalışan 10 Docker agent kullan = 2 saat yerine 12 dakika. Her agent içinde daha fazla paralelleşme için pytest-xdist kullan. Test etiketleme: smoke (5 dk, her PR), sanity (15 dk, günlük), regression (tam, gece/sadece main). Docker layer caching veya shared workspace ile pip bağımlılıklarını önbelleğe al. Stage\'leri dengeli tut — hiçbiri diğerinden 3x uzun olmamalı.' },
              },
              {
                level: 'advanced',
                q: { tr: 'Jenkins Shared Library nedir ve bir QA ekibi ne zaman kullanır?' },
                a: { tr: 'Shared Library, organizasyondaki herhangi bir Jenkinsfile\'ın import edebileceği, ayrı bir Git repository\'sinde saklanan Groovy kodudur. QA ekipleri şunlar için kullanır: 20 farklı Jenkinsfile\'a Slack bildirim kodunu kopyalamaktan kaçınmak, raporların nasıl yayınlanacağını standartlaştırmak, credential yönetimini merkezileştirmek ve tekrar kullanılabilir pipeline şablonları oluşturmak. Kullanım: @Library("qa-lib") _ sonra herhangi bir Jenkinsfile\'dan publishReport(dir: "reports") çağır.' },
              },
              {
                level: 'advanced',
                q: { tr: 'Lokalde çalışan ama Jenkins\'te başarısız olan bir pipeline\'ı nasıl debug edersin?' },
                a: { tr: 'Sistematik yaklaşım: 1) sh "env" ekleyerek tüm environment variable\'ları yazdır — PATH farklılıkları sorunların %80\'ine neden olur. 2) sh "pwd && ls -la" ekleyerek doğru dizinde olduğunu doğrula. 3) Tam Docker image ile lokalde reproduce et: docker run -it python:3.12-slim bash. 4) Commit etmeden Jenkinsfile\'ı değiştirmek için "Replay" özelliğini kullan. 5) Dosya izinlerini kontrol et — Jenkins kullanıcısının erişimi olmayabilir. 6) Java/Python versiyonlarını local ve CI arasında karşılaştır.' },
              },
              {
                level: 'advanced',
                q: { tr: 'Deployment\'ları engellemeden flaky testlerle nasıl başa çıkarsın?' },
                a: { tr: 'Üç katmanlı strateji: 1) Otomatik retry: pytest --reruns 3 --reruns-delay 5 — 3 ardışık başarısızlıktan sonra başarısız olarak işaretle. 2) İzolasyon: @pytest.mark.flaky ile etiketle, ayrı stage\'de build\'i fail etmek yerine currentBuild.result = "UNSTABLE" kullan. 3) Takip: flaky test kaydı tut (JIRA + Allure history) — haftada 3\'ten fazla flake eden testi karantinaya al. Deployment pipeline sadece flaky olmayan testleri hard gate olarak kullanır; flaky test sonuçları bilgilendirme amaçlıdır.' },
              },
              {
                level: 'advanced',
                q: { tr: 'Production\'daki bir Jenkins instance\'ını nasıl güvenceye alırsın?' },
                a: { tr: 'Temel önlemler: 1) Matrix Authorization etkinleştir — kullanıcı/grup başına izin (developer\'lar görebilir ama yapılandıramaz). 2) LDAP/Active Directory entegrasyonu kurumsal SSO için. 3) Credentials plugin — Jenkinsfile\'da sıfır gizli bilgi. 4) HTTPS\'li nginx arkasında çalıştır. 5) Jenkins CLI\'ı localhost ile kısıtla veya devre dışı bırak. 6) Plugin versiyonlarını sabitle ve denetle — incelenmemiş plugin\'ler saldırı yüzeyidir. 7) Ekip düzeyinde izolasyon için Role-Based Strategy plugin. 8) CSRF korumasını etkinleştir.' },
              },
              // ── TEMEL (ek) ──────────────────────────────────────
              { level: 'basic', q: { tr: "Takımın Groovy yazmadan hızlıca bir build job'ı prototiplemesi gerekiyor, ama sonra Git'te versiyonlanması lazım. Her aşamaya hangi Jenkins job tipi uyar ve nasıl geçiş yaparsın?" }, a: { tr: "Freestyle job'lar tamamen Jenkins UI üzerinden yapılandırılır — prototiplemek hızlıdır, ama yapılandırma sadece Jenkins'in iç XML'inde durur, repo'nda değil, bu yüzden code review veya Git ile rollback yapılamaz. Pipeline job'lar (Jenkinsfile) tüm CI/CD mantığını repo'da kod olarak versiyonlar, PR review, geçmiş ve branch'ler arası tekrar kullanım sağlar. Geçiş yolu: build adımlarının çalıştığını doğrulamak için Freestyle ile hızlıca prototiple, sonra bu adımları job takım için kalıcı bir bağımlılık olmadan önce declarative bir Jenkinsfile'a çevir ve commit et. QA'da neredeyse her test pipeline'ı Jenkinsfile olarak bitmeli — gece regresyon için bir Freestyle job, kimsenin review edemeyeceği görünmez bir teknik borca dönüşür." } },
              { level: 'basic', q: { tr: "CI'ın test başlatması 2 dakika fazladan sürüyor çünkü Jenkins Git repo'yu her 5 dakikada bir değişiklik için polluyor. Build'leri anında tetiklemeyi nasıl sağlarsın?" }, a: { tr: "SCM polling'i (pollSCM) bir webhook ile değiştir: GitHub/GitLab, push olduğu anda Jenkins'in /github-webhook/ endpoint'ine ping atar, bir sonraki poll döngüsünü beklemek yerine build'i saniyeler içinde tetikler. Polling ayrıca değişmemiş bir repo'yu tekrar tekrar kontrol ederek kaynak israf eder, webhook'lar ise push-bazlıdır ve sadece gerçek olaylarda tetiklenir. Trade-off: webhook'lar Jenkins'in Git host'undan erişilebilir olmasını gerektirir, polling ise Jenkins dışarıdan erişilemese dahi çalışır. Hızlı feedback'in önemli olduğu QA pipeline'larında webhook varsayılan seçimdir; polling kısıtlı network kurulumları için bir fallback'tir." } },
              { level: 'basic', q: { tr: "Yeni bir takım arkadaşı, hangi pipeline stage'inin başarısız olduğunu görmeye çalışırken klasik Jenkins UI'ını kafa karıştırıcı buluyor. Hangi özelliği önerirsin ve neden?" }, a: { tr: "Blue Ocean, Jenkins'in pipeline'ı soldan sağa stage akışı olarak görselleştiren modern UI'ıdır, başarısız stage kırmızıyla işaretlenir ve logları tek tıkla uzaktadır — klasik UI'ın düz console log'undan taramak çok daha kolaydır. Özellikle birçok paralel stage'i olan QA pipeline'ları için (unit, smoke, regression, deploy) faydalıdır; klasik UI sadece metin yığını gösterirken Blue Ocean tam olarak hangi paralel branch'in başarısız olduğunu gösterir. Pipeline davranışını değiştirmez, sadece görselleştirme katmanını, bu yüzden benimsemek hiçbir Jenkinsfile değişikliği gerektirmez. Yeni QA mühendislerini onboard eden takımlar için Blue Ocean 'build neden başarısız oldu' teşhis süresini önemli ölçüde kısaltır." } },
              { level: 'basic', q: { tr: 'QA, aynı Jenkinsfile\'ın tetikleme anında hızlı bir smoke suite\'i veya tam regresyon suite\'ini çalıştırmasını istiyor. Bunu iki ayrı pipeline olmadan nasıl uygularsın?' }, a: { tr: "Parametreli build'leri kullan: bir parametre tanımla (parameters { choice(name: 'SUITE', choices: ['smoke', 'regression'], description: '...') }), sonra bir stage içinde params.SUITE'e göre test komutunu dallandır. Elle tetiklendiğinde Jenkins suite seçmek için bir dropdown gösterir; webhook ile tetiklendiğinde hızlı feedback için varsayılan olarak 'smoke' kullanabilirsin. Bu, zamanla birbirinden uzaklaşan iki neredeyse aynı Jenkinsfile'ı sürdürmekten kaçındırır. Java analojisi: her grup için sınıfı çoğaltmak yerine, hangi test grubunun çalıştırılacağını komut satırı argümanı olarak alan tek bir test runner sınıfı gibi." } },
              { level: 'basic', q: { tr: "Jenkinsfile'ının JUnit sonuçlarını yayınlaması ve Slack uyarıları göndermesi gerekiyor, ama bu entegrasyon kodunu sıfırdan yazmak istemiyorsun. Bu fonksiyonelliği almanın Jenkins-native yolu nedir?" }, a: { tr: "İlgili plugin'leri kur — JUnit plugin'i, test XML raporlarını trend grafikleriyle parse edip görselleştiren junit step'ini ekler, Slack Notification plugin'i ise post bloklarında direkt kullanılabilen bir slackSend step'i ekler. Jenkins'in plugin ekosistemi en yaygın entegrasyonları (Git, Docker, JIRA, Allure, e-posta) kapsar, bu yüzden standart işler için nadiren özel Groovy'e ihtiyaç duyarsın. QA altyapısı için dikkat edilmesi gereken: plugin'ler incelenmeli ve versiyonu sabitlenmelidir, çünkü incelenmemiş veya eski bir plugin, herkesin bağımlı olduğu bir CI sunucusunda hem güvenlik hem stabilite riskidir." } },
              { level: 'basic', q: { tr: "Jenkinsfile'ındaki iki stage farklı agent'larda çalışıyor ve stage 1'de oluşturulan bir dosya (test raporu) stage 2'de kayboluyor. Gerçekte ne oluyor?" }, a: { tr: "Her Jenkins agent'ının kendi ayrı workspace'i vardır — Agent A'da stage 1'de yazılan dosyalar, stage 2'de Agent B'nin dosya sisteminde basitçe yoktur, agent'lar arasında otomatik senkronizasyon yoktur. Çözüm, her iki stage'i de aynı agent'a sabitlemek (her stage başına değil en üst seviyede agent { label 'same-node' }) veya stage 1'de stash, stage 2'de unstash kullanarak belirli dosyaları agent'lar arasında açıkça taşımaktır. QA için bu, build'i bir agent'ta, testleri başka bir agent'ta çalıştıran takımları sıkça ısırır — pipeline ortasında üretilen test raporları, agent değişikliğinden kurtulmak için açık bir stash/unstash gerektirir." } },
              { level: 'basic', q: { tr: "Her test koşumunun raporunun benzersiz isimlendirilmesi gerekiyor, böylece geçmiş koşumlar birbirinin üzerine yazmasın. Hangi Jenkins environment variable'ını nasıl kullanırsın?" }, a: { tr: "BUILD_NUMBER (veya BUILD_ID), Jenkins tarafından her pipeline koşumuna otomatik olarak enjekte edilir, her çalıştırmada artar — Jenkinsfile'da ${env.BUILD_NUMBER} olarak referans alıp results-${env.BUILD_NUMBER}.xml gibi rapor dosyalarını isimlendirebilirsin. Bu, build'leri sıralamak için timestamp'lerden daha güvenilirdir, çünkü BUILD_NUMBER her job için kesinlikle artan ve benzersizdir. Tam izlenebilir artifact'ler için JOB_NAME ve GIT_COMMIT ile birleştir: hangi job, hangi koşum, tam olarak hangi commit bu raporu üretti. Java analojisi: çakışabilecek bir wall-clock timestamp'e güvenmek yerine bir veritabanı auto-increment primary key'i gibi." } },
              { level: 'basic', q: { tr: "Kıdemli bir mühendis, takımının `node { }` blokları ve `if/else` Groovy mantığıyla yazılmış Jenkinsfile'ının 'Scripted' stilde olduğunu söylüyor ve 'Declarative'e geçmeyi öneriyor. Gerçekte fark ne ve yeniden yazmaya değer mi?" }, a: { tr: "Scripted pipeline'lar esasen tam Groovy programlarıdır (node {} ile başlar), tam programlama esnekliği verir ama review ve doğrulamayı zorlaştırır — syntax hataları genellikle sadece runtime'da ortaya çıkar. Declarative pipeline'lar sabit, yapılandırılmış bir syntax kullanır (pipeline { agent { } stages { } }), daha kısıtlayıcıdır ama okuması, lint'lenmesi ve çalıştırmadan önce doğrulanması daha kolaydır. Çoğunlukla build → test → report → notify yapan QA pipeline'ları için Declarative ihtiyaçların %95'ini karşılar ve geçişe değer; Scripted, Declarative'in `script {}` kaçış kapısının temiz ifade edemediği gerçekten karmaşık dallanma mantığı için ayrılmalıdır." } },
              { level: 'basic', q: { tr: "Jenkins Controller ile Jenkins Agent arasındaki fark nedir ve test suite'in neden Controller üzerinde direkt çalışmamalı?" }, a: { tr: "Controller (eski adıyla master), job'ları zamanlayan, UI'ı sunan ve yapılandırmayı saklayan merkezi Jenkins process'idir — orkestre etmesi, ağır iş yükü çalıştırması beklenmez. Agent'lar, gerçek build/test adımlarını çalıştıran ayrı makinelerdir (veya container'lardır); Controller işi label'lara göre onlara dağıtır. 500 testli bir Selenium suite'ini direkt Controller'da çalıştırmak, tüm Jenkins instance'ını kaynaktan aç bırakma riski taşır, UI'ı herkes için yanıtsız hale getirebilir veya diğer takımların job'larının scheduler'ını çökertebilir. En iyi pratik: Controller'ı job-execution'dan arındır (executors: 0) ve tüm gerçek işi label'lı agent'lara yönlendir." } },
              { level: 'basic', q: { tr: "QA liderin, loglara dalmadan 'son 20 koşumda hangi stage genelde en uzun sürüyor' sorusuna hızlı görsel bir cevap istiyor. Hangi Jenkins özelliği bunu bir bakışta verir?" }, a: { tr: "Pipeline Stage View (klasik job sayfasında görünür, Blue Ocean'da daha cilalı), her satırın bir build, her sütunun bir stage olduğu, süreye ve pass/fail durumuna göre renklendirilmiş bir grid çizer — böylece sürekli yavaş bir 'Regression Tests' sütunu, birçok koşumda hemen görünür. Bu, bir takım şikayetine dönüşmeden önce zamanla kötüleşen bir stage'i fark etmenin en hızlı yoludur. Jenkinsfile'da isimli stage'ler kullanmaktan başka ek bir yapılandırma gerektirmez — görselleştirme otomatiktir." } },
              // ── ORTA SEVİYE (ek) ─────────────────────────────────
              { level: 'intermediate', q: { tr: "Pipeline'ın Chrome ve Firefox test suite'lerini paralel çalıştırıyor, ama deploy hangisi önce biterse değil, İKİSİ de bitene kadar beklemeli. Bunu Jenkinsfile'da nasıl yapılandırırsın?" }, a: { tr: "Bir stage içinde parallel step'i kullan: stage('Tests') { steps { parallel(chrome: { ... }, firefox: { ... }) } } — Jenkins, bir sonraki stage'e geçmeden önce o parallel blok içindeki TÜM branch'lerin tamamlanmasını bekler, böylece sonrasına yerleştirilen bir 'Deploy' stage'i her iki browser bitene kadar doğal olarak bloklanır. Build'in sadece TÜM paralel branch'ler başarısız olduğunda başarısız olmasını istiyorsan, tek branch'leri catchError ile sarmalayarak bir branch'in başarısızlığının diğerlerini hemen iptal etmesini önle. Bu, fire-and-forget background step'lerden farklıdır — parallel() bir senkronizasyon noktasıdır, Java'da devam etmeden önce birden fazla thread üzerinde .join() çağırmaya benzer." } },
              { level: 'intermediate', q: { tr: "Pipeline'ın staging'e otomatik deploy ediyor, ama production deploy'ları önce bir insanın 'onayla' tıklamasını beklemeli. Bu gate'i Jenkinsfile'da nasıl uygularsın?" }, a: { tr: "Bir stage içinde input step'ini kullan: input message: 'Production\\'a deploy edilsin mi?', submitter: 'qa-leads' — pipeline durur, Jenkins UI'ında bir buton gösterir, ve sadece yetkili bir kullanıcı tıkladığında devam eder. Asla gelmeyecek bir onayı sonsuza kadar beklememesi için bir timeout() ile birleştir — örn. timeout(time: 24, unit: 'HOURS') { input ... }. Bu, GitHub Actions'ın environment protection rule'larındaki manuel gate'in Jenkins-native eşdeğeridir ve QA'nın prod'dan önce 'testler geçmeli VE bir insan onaylamalı' kuralını uygulamasının standart yoludur." } },
              { level: 'intermediate', q: { tr: 'Flaky bir Selenium testi ara sıra başarısız olmak yerine sonsuza kadar asılı kalıyor, birisi fark edene kadar tüm pipeline\'ı saatlerce bloklıyor. Asılı kalan bir testin CI\'ı süresiz bloklamasını nasıl önlersin?' }, a: { tr: "Test stage'ini timeout(time: 15, unit: 'MINUTES') { sh 'pytest tests/' } içine sar — stage 15 dakikayı aşarsa Jenkins onu zorla iptal eder ve build'i, birisi manuel müdahale edene kadar asılı kalmak yerine başarısız olarak işaretler. İlk savunma hattı olarak test framework'ünün kendi iç timeout'larını da ayarla (pytest-timeout, Playwright'ın test.setTimeout'u), Jenkins seviyesindeki timeout'u framework seviyesinin kaçırdığı durumları yakalayan güvenlik ağı olarak kullan. Bu olmadan, asılı kalan tek bir test bir agent'ı saatlerce sessizce işgal edebilir, o agent'ta kuyrukta bekleyen her build'i bloklayabilir." } },
              { level: 'intermediate', q: { tr: 'Jenkins agent\'larının diski tükeniyor çünkü geçmiş build\'lerden kalan eski test artifact\'leri ve node_modules workspace\'te birikiyor. Bunu nasıl düzeltirsin?' }, a: { tr: "Her build sonrası workspace'i silmek için başlangıçta veya post { always { cleanWs() } } bloğunda cleanWs() ekle, böylece her koşum gerçekten temiz bir checkout'tan başlar. Daha granüler kontrol için deleteDir() sadece mevcut dizinin içeriğini siler. Ayrıca Jenkins'in kaç eski build kaydını ve artifact'ini tuttuğunu sınırlamak için job seviyesinde 'Discard Old Builds'ı (options bloğunda buildDiscarder) yapılandır. Workspace temizliği olmadan, her koşumda taze npm install veya pip install yapan QA pipeline'ları, düzinelerce eski workspace'te sessizce onlarca GB tüketebilir." } },
              { level: 'intermediate', q: { tr: 'Developer\'lar sürekli feature branch oluşturuyor ve QA, her seferinde elle yeni bir Jenkins job\'ı yapılandırmadan her biri için özel bir test pipeline\'ının otomatik oluşturulmasını istiyor. Hangi Jenkins özelliği bunu çözer?' }, a: { tr: "Multibranch Pipeline, repo'yu otomatik tarar ve Jenkinsfile içeren her branch (ve PR) için bir alt-job oluşturur, branch silindiğinde veya merge edildiğinde de otomatik kaldırır. Bu, QA'nın test pipeline'ının main, develop ve her feature/* branch'inde, kimse Jenkins yapılandırmasına dokunmadan aynı şekilde çalışması demektir. Sadece belirli branch'lerde çalışması gereken stage'ler içinde when { branch 'main' } koruması ekle (örn. tam regresyon sadece main'de, hızlı smoke feature branch'lerinde), böylece pahalı suite'i her bir kullan-at branch'te çalıştırmaktan kaçınırsın." } },
              { level: 'intermediate', q: { tr: 'Monorepo\'ndaki farklı microservice\'lerin test suite\'leri için farklı JDK ve Node.js versiyonlarına ihtiyacı var, ama Jenkins agent\'larında global olarak sadece bir versiyon kurulu. Ayrı agent\'lar provision etmeden bunu pipeline başına nasıl yönetirsin?' }, a: { tr: "tools bloğunu kullan: pipeline'ın en üstünde tools { jdk 'jdk17'; nodejs 'node20' } — Jenkins belirtilen tool versiyonunu indirir/yapılandırır ve sadece o pipeline koşumu için PATH'e ekler, aynı agent'taki diğer eşzamanlı job'ları etkilemez. Bu, PATH'i elle yönetmenin veya shell step'leri içinde jenv/nvm gibi araçlar kullanmanın kırılgan alternatifinden kaçındırır. QA test image'ları için daha temiz bir yaklaşım, tam ihtiyaç duyulan versiyona sabitlenmiş bir Docker agent'tır (agent { docker 'node:20' }), host-tools sorununu tamamen baypas eder." } },
              { level: 'intermediate', q: { tr: "QA, aynı test suite'ini Chrome, Firefox ve Edge'e karşı, hem Windows hem Linux agent'larında çalıştırmalı — bu 6 kombinasyon demek. 6 neredeyse aynı stage yazmak sürdürülemez olurdu. Hangi Jenkins özelliği bunu temiz çözer?" }, a: { tr: "Declarative pipeline'daki Matrix direktifi, tanımladığın axis kombinasyonu başına bir stage üretir: matrix { axes { axis { name 'BROWSER'; values 'chrome', 'firefox', 'edge' } axis { name 'OS'; values 'linux', 'windows' } } stages { ... } } — Jenkins otomatik olarak 6 kombinasyonun hepsini oluşturur ve çalıştırır, her biri stage içinde BROWSER ve OS'u environment variable olarak alır. excludes bloğuyla geçersiz kombinasyonları hariç tutabilirsin. Bu, birinin birini güncelleyip diğerlerini unutmasıyla kaçınılmaz olarak senkronizasyondan çıkacak 6 copy-paste stage'in yerini alır." } },
              { level: 'intermediate', q: { tr: 'İki farklı Jenkins pipeline\'ı (biri gece regresyonu, biri elle hotfix testi için) aynı paylaşımlı staging ortamına özel erişime ihtiyaç duyuyor ve eşzamanlı çalışmaları paylaşılan test verisini bozuyor. Slack üzerinden elle koordinasyon yapmadan bunu nasıl önlersin?' }, a: { tr: "Lockable Resources plugin'ini kur ve her iki Jenkinsfile'da staging'e bağlı stage'i lock('staging-env') { ... } içine sar — Jenkins her zaman sadece bir pipeline'ın kilidi tutmasını sağlar, ilki bıraktığında ikinci pipeline'ı otomatik olarak kuyruğa alır. Bu, esasen CI pipeline'ları için bir distributed mutex'tir, bir veritabanı satır kilidiyle aynı problemi çözer ama Jenkins'in kendisinin kontrol etmediği paylaşılan harici bir kaynak için. Bu olmadan takımlar ya flaky cross-pipeline test kirliliğini kabul eder ya da deadline baskısı altında kaçınılmaz olarak ihlal edilen kırılgan manuel planlamaya başvurur." } },
              { level: 'intermediate', q: { tr: "Test stage'in ara sıra harici bir API'den test verisi çekerken geçici bir network kesintisi yüzünden başarısız oluyor, gerçek bir bug değil. Gerçek başarısızlıkları maskelemek istemiyorsun, ama sahte alarmların gece yarısı birini pagelamasını da istemiyorsun. Doğru Jenkins-native düzeltme nedir?" }, a: { tr: "Sadece o belirli stage'in etrafında retry() seçeneğini kullan: retry(2) { sh 'pytest tests/external_api/' } — Jenkins stage'i sadece başarısız olursa en fazla 2 kez daha çalıştırır, bir retry geçerse sessizce başarılı olur, bu gerçekten geçici kesintileri tutarlı şekilde başarısız olan bir testi maskelemeden (3 denemenin de başarısız olacağı için) emer. retry()'yi pipeline genelinde uygulamaktan kaçın, çünkü bu, araştırılmayı hak eden gerçek flaky test sorunlarını da gizler. Ayrıca, options bloğundaki disableConcurrentBuilds(), aynı pipeline'ın iki eşzamanlı koşumunun aynı harici kaynak için çatışmasını önler." } },
              { level: 'intermediate', q: { tr: "Varsayılan Jenkins e-posta bildirimleri kimsenin dikkatlice okumadığı bir düz metin yığını, bu yüzden flaky test uyarıları gerçekten bir şey bozulana kadar görmezden geliniyor. Başarısızlık bildirimlerini gerçekten eyleme geçirilebilir nasıl yaparsın?" }, a: { tr: "Build durumu renk kodlaması, başarısız stage/console log'a direkt link'ler ve koşullu tetikleyiciler (sadece yeşilden kırmızıya STATE DEĞİŞİKLİĞİNDE gönder, art arda her kırmızı build'de değil) ile HTML e-posta şablonları oluşturmanı sağlayan Email Extension (email-ext) plugin'ini kur — bu tek başına bildirim yorgunluğunu önemli ölçüde azaltır. Anlık takım görünürlüğü için Slack bildirimleriyle (slackSend) birleştir, e-postayı daha az zaman-kritik özetler için ayır. Anahtar UX prensibi: her koşumda değil, DURUM DEĞİŞİKLİĞİNDE bildir, böylece sürekli kırmızı bir build her 15 dakikada bir değil, bir kez page'ler." } },
              { level: 'intermediate', q: { tr: 'Yönetim, sadece Jenkins\'in native gösterdiği değil, tüm QA pipeline\'larındaki pass/fail trendlerini gösteren canlı bir dashboard istiyor. Jenkins\'ten test sonucu verisini programatik olarak nasıl çıkarırsın?' }, a: { tr: "Jenkins, pass/fail sayılarını, bireysel test case sonuçlarını ve süreyi içeren yapılandırılmış JSON döndüren bir REST API sunar (GET /job/my-pipeline/lastBuild/testReport/api/json) — bir dashboard aracı (Grafana, özel bir script veya Allure'ın kendi sunucusu) bunu periyodik olarak polling yaparak Jenkins'in kendi UI'ından bağımsız trend grafikleri oluşturabilir. Kullanıcı başına üretilen bir API token ile kimlik doğrula (Manage Jenkins → Users → Configure → API Token), asla düz metin parolayla değil, ve bu token'ı diğer credential'lar gibi muamele et. Jenkins'in native gösterdiğinin ötesinde QA raporlaması için bu API-plus-external-dashboard deseni, Jenkins UI'ını executive seviye trendler göstermeye zorlamaktan çok daha esnektir." } },
              { level: 'intermediate', q: { tr: "Build pipeline'ın ve test pipeline'ın şu an tek bir büyük Jenkinsfile, ama test pipeline'ını test mantığını çoğaltmadan birden fazla farklı build pipeline'ından (Java servisi, Python servisi) otomatik tetiklemek istiyorsun. Nasıl?" }, a: { tr: "Onları ayrı Jenkins job'larına böl, ve her build pipeline'ının Jenkinsfile'ından build job: 'qa-test-pipeline', parameters: [string(name: 'SERVICE', value: 'java-service')] çağır — bu, downstream test pipeline'ını kendi job koşumu olarak tetikler, gereken parametreleri iletir, ve testler başarısız olursa build pipeline'ını başarısız etmek için opsiyonel olarak wait: true ile sonucunu bekleyebilir. Bu, 'servis X nasıl build edilir'i 'herhangi bir şey nasıl test edilir'den ayırır, böylece test pipeline mantığı, kaç upstream build pipeline'ı onu çağırırsa çağırsın tam olarak bir yerde yaşar." } },
              { level: 'intermediate', q: { tr: 'QA takımı güvenlik için test veritabanı parolasını her ay döndürüyor. Şu anda bu, hardcoded bir değeri güncellemek için her ay Jenkinsfile\'ı düzenlemek anlamına geliyor. Bu gerçekte nasıl ele alınmalı?' }, a: { tr: "Hiç hardcode edilmemeli — parolayı Jenkins Credentials store'una bir kez kaydet, Jenkinsfile'da asla değişmeyen sabit bir credential ID ile referans al (credentials('test-db-password')). Parola her ay döndüğünde, Manage Jenkins → Credentials'da DEĞERİ güncellersin, Jenkinsfile'ı değil — sıfır kod değişikliği, sıfır redeploy. Bu, Jenkins Credentials'ın çözmek için tasarlandığı tam problemdir: 'hangi secret' (sabit, kodda) ile 'secret'ın şu anki değeri ne' (döner, Jenkins'in şifreli store'unda) ayrıştırma." } },
              { level: 'intermediate', q: { tr: "Sabit 5 Jenkins agent havuzun gece genelde boşta ama herkes kod push ettiğinde gündüz tamamen doluyor, peak saatlerde uzun test kuyruk sürelerine yol açıyor. Daha kalıcı donanım almadan bunu nasıl düzeltirsin?" }, a: { tr: "Agent'ları dinamik olarak provision etmek için Kubernetes plugin'ini (veya Docker Cloud / EC2 plugin) kullan — Jenkins, çoğunlukla boşta olan sabit bir havuz tutmak yerine, sadece bir job ihtiyaç duyduğunda taze bir pod/container'ı agent olarak başlatır, job bittiğinde de kaldırır. Bu gerçek talebe doğal olarak ölçeklenir: yoğun bir sabahta 20 agent ayağa kalkar, gece 0 kalır, ve sadece job'lar gerçekten çalışırken compute için ödersin. Her geçici agent her seferinde temiz, bilinen-iyi bir image'dan başlar, uzun ömürlü agent'ların biriktirdiği drift'ten kaynaklanan 'agent-3'te çalışıyor ama agent-7'de çalışmıyor' türü flaky-environment bug'larını ortadan kaldırır." } },
              { level: 'intermediate', q: { tr: "Bir Jenkinsfile syntax sorununu debug ediyorsun ve repo'ya 10 kullan-at commit yapmadan hızlıca bir düzeltmeyi test etmek istiyorsun. Hangi Jenkins özelliği hızlı iterasyon sağlar ve sınırlaması nedir?" }, a: { tr: "Replay özelliği (tamamlanmış bir pipeline koşumunda mevcut), Jenkinsfile'ın Groovy script'ini Jenkins UI'ında düzenlemeni ve Git'e hiç dokunmadan o değişiklikle anında yeniden çalıştırmanı sağlar — debug ederken hızlı iterasyon için harika. Sınırlama: Replay değişiklikleri HİÇBİR YERE kalıcı olarak kaydedilmez — düzeltmeyi bulduğunda, onu elle gerçek Jenkinsfile'a geri kopyalamalı ve commit etmelisin, yoksa bir sonraki gerçek tetikleme Git'ten eski, düzeltilmemiş versiyonu çalıştırır. Replay bir deployment mekanizması değil, debug çalışma defteridir — gerçek değişikliği source'a commit etmeden önce bir REPL'de test etmek gibi düşün." } },
              // ── İLERİ SEVİYE (ek) ────────────────────────────────
              { level: 'advanced', q: { tr: "Jenkins Controller'ının diski çöktü ve onunla birlikte 6 aylık pipeline geçmişi, credential'lar ve job konfigürasyonları gitti. Jenkins'i bunu hayatta kalacak şekilde nasıl mimarileştirirsin ve özellikle ne yedeklenmeli?" }, a: { tr: "JENKINS_HOME önemli olan her şeyi içerir: job konfigürasyonları, build geçmişi, plugin'ler ve şifreli credentials store — her Jenkins versiyon yükseltmesinden önce ve düzenli bir takvimle bu dizinin tamamını harici depolamaya (S3, NFS, ayrı bir volume) yedekle. Gerçek yüksek erişilebilirlik için Controller'ı, geçici lokal disk yerine kalıcı bir network volume üzerinde JENKINS_HOME ile dayanıklı altyapıda çalıştır, böylece bir Controller çökmesi ve yeni bir instance'da yeniden başlatma aynı veriye yeniden bağlanabilir. Restore sürecini periyodik olarak bir staging Jenkins instance'ında test et — kimsenin başarıyla restore etmediği bir yedek gerçekte bir yedek değildir. QA için özellikle, geçmiş test trend verisini kaybetmek genellikle job konfigürasyonlarını kaybetmekten daha acı vericidir, çünkü zaman içinde flaky-test desenlerini fark etme yeteneğini siler." } },
              { level: 'advanced', q: { tr: "Jenkins Shared Library'n her takımın pipeline'ının kullandığı binlerce satır Groovy'e büyüdü, ama kimse onu test etmiyor — bug'lar sadece birinin production deploy'unu bozduğunda fark ediliyor. Bunu nasıl test altına alırsın?" }, a: { tr: "Shared library fonksiyonlarını izole olarak unit test etmek için Jenkins Pipeline Unit test framework'ünü kullan, sh veya git gibi Jenkins step'lerini mock'layarak gerçek bir Jenkins instance'ı olmadan testlerin hızlı çalışmasını sağla. Library'i, business mantığının (örn. 'branch adına göre hangi stage'ler çalışmalı') Jenkins'e özel glue koddan ayrıldığı şekilde yapılandır, bu mantığı düz Groovy/Spock testleriyle önemsiz şekilde test edilebilir kılar. Shared library'i tam olarak production kodu gibi muamele et: PR review zorunlu kıl, değişiklikleri merge etmeden önce bu unit testleri çalıştıran kendi CI pipeline'ını çalıştır, ve versiyonla (release tag'le) böylece tüketen Jenkinsfile'lar, library'nin potansiyel olarak bozuk main branch'ini her zaman takip etmek yerine bilinen-iyi bir versiyona sabitlenebilsin." } },
              { level: 'advanced', q: { tr: "Tek Jenkins Controller'ın 10 takımda 300 job'ı yönetiyor ve UI fark edilir şekilde yavaşladı, agent'lar boşta olsa dahi build'ler dakikalarca kuyrukta bekliyor. Controller seviyesindeki performans sorunlarını nasıl teşhis edip düzeltirsin?" }, a: { tr: "Önce Controller'ın kendisindeki executor sayısını kontrol et — 0 olmalı, tüm gerçek iş agent'lara yönlendirilmeli; birçok performans sorunu birinin ağır job'ları direkt Controller'da çalıştırmasına kadar izlenebilir. Bilinen-yavaş veya terk edilmiş plugin'ler için plugin listesini kontrol et, çünkü tek bir hatalı davranan plugin tüm UI thread'ini düşürebilir. Bellek baskısı bottleneck ise Controller process'i için JVM heap boyutunu ve GC ayarlarını ayarla, ve tek bir instance gerçekten vertical scaling'i aştıysa birden fazla Controller'a (iş birimi başına bir tane) bölünmeyi düşün. Genellikle gerçek düzeltme mimaridir: tek bir paylaşılan Controller'dan takım başına Configuration-as-Code ile provision edilmiş Controller'lara geçmek, blast radius'u ve çatışmayı azaltır." } },
              { level: 'advanced', q: { tr: "Jenkins core'u ve bir düzine plugin'i yükseltmen gerekiyor, ama Controller birden fazla takım için saat boyunca aktif olarak pipeline çalıştırıyor — istediğin zaman kapatamazsın. Güvenli bir yükseltmeyi nasıl planlarsın?" }, a: { tr: "Yakın bir JENKINS_HOME yedeğinden restore edilmiş bir staging Jenkins instance'ı kur, yükseltmeyi önce orada uygula, ve production'a dokunmadan önce plugin-uyumluluk bozulmalarını yakalamak için gerçek pipeline'lardan temsili bir örneği ona karşı çalıştır. Gerçek production yükseltmesini en düşük trafik penceresinde planla ve önceden ilet, böylece Controller yeniden başladığında takımların yarı yolda pipeline'ları olmasın. Yükseltmeden önce Jenkins'in gösterdiği plugin uyumluluk uyarılarını her zaman oku — bunları görmezden gelmek yükseltme sonrası bozuk bir instance'ın en yaygın sebebidir. Yükseltme öncesi JENKINS_HOME yedeğini kolay erişilebilir tut, böylece bir rollback, bir kesinti sırasında baskı altında improvize edilen bir şey değil, bilinen, provası yapılmış bir prosedür olsun." } },
              { level: 'advanced', q: { tr: 'Organizasyonun, developer\'ların kendi PR\'larına bir Jenkinsfile eklemesine ve otomatik çalışmasına izin vermek istiyor, ama kötü niyetli veya dikkatsiz bir PR, diğer job\'ların credential\'larını okuyan veya keyfi host çağrıları yapan Groovy yazabilir. Bunu güvenli şekilde nasıl sağlarsın?' }, a: { tr: "Güvenilmeyen pipeline kodu için Script Security plugin'inin sandbox'ını etkinleştir — PR branch'lerinden gelen pipeline'lar, bir admin belirli bir script imzasını açıkça onaylamadıkça tehlikeli işlemleri (workspace dışında dosya sistemi erişimi, keyfi Java reflection, diğer job'ların credential'larını okuma) bloklayan kısıtlı bir Groovy sandbox'ı içinde çalışır. Özellikle fork'lardan build edilen Multibranch Pipeline'lar için 'fork'lardan pull request keşfet' ayarlarını dikkatlice etkinleştir ve ilk kez katkıda bulunan harici kişiler için bir build onay adımı gerektirmeyi düşün, çünkü fork PR'ları en yüksek riskli kategoridir. Credential'lar da kapsamlanmalı — PR-tetikli bir build pipeline'ının, sandboxing'den bağımsız olarak, production deployment credential'larına hiç erişimi olmamalı, sadece sandbox'a güvenmek yerine en az yetki ilkesini takip ederek." } },
              { level: 'advanced', q: { tr: 'Takımın production deploy\'larının sadece test pass/fail durumuna değil, kısmi bir rollout sonrası canlı canary metriklerine (hata oranı, gecikme) de gate edilmesini istiyor. Bunu bir Jenkins pipeline\'ına nasıl bağlarsın?' }, a: { tr: "Trafiğin küçük bir yüzdesine deploy ettikten sonra (canary), izleme sisteminin API'sini (Prometheus, Datadog) N dakika boyunca bir döngüde polling yapan, canary hata oranını/gecikmesini bir baseline eşiğiyle karşılaştıran bir stage ekle — metrikler eşiği aşarsa stage'i başarısız et ve otomatik rollback tetikle, sağlıklı kalırlarsa tam rollout'a geç. Bunu sabit bir sleep yerine timeout() ile sarılmış bir polling döngüsü olarak uygula, çünkü erken belirgin kötü metriklere rağmen sabit 10 dakika beklemek zaman kaybettirir ve rollback'i geciktirir. Bu desen QA/SRE sınırını bulanıklaştırır — canary stage'i, pipeline'ın kendisi rollout ortasında asılı kalırsa veya çökerse diye pipeline'dan bağımsız kendi alerting'ine ihtiyaç duyar." } },
              { level: 'advanced', q: { tr: "Plugin güncellemeleri, farklı vendor'lar tarafından bakımı yapılan plugin'ler arasındaki uyumluluk çatışmaları yüzünden ilgisiz pipeline'ları bozmaya devam ediyor ve takımlar korkudan yükseltmeleri tamamen önlemeye başladı. Sağlıklı bir plugin governance'ı nasıl kurarsın?" }, a: { tr: "Her plugin'in bağımsız ve kombinatoryal olarak uyumluluk yüzeyini patlatacak şekilde otomatik güncellenmesine izin vermek yerine, production'a yayınlanmadan önce staging'de birlikte doğrulanmış, bilinen-iyi bir plugin versiyon kombinasyonu olan test edilmiş, sabitlenmiş bir plugin Bill of Materials (BOM) tut. Tam plugin setini ve versiyonları versiyonlanmış bir dosya olarak deklare etmek için Configuration as Code (JCasC) kullan, böylece Controller'ın konfigürasyonu diğer her altyapı kodu gibi tekrar üretilebilir ve review edilebilir olsun. 'Asla yükseltme' veya 'her şeyi otomatik yükselt' yerine staging soak period'lu düzenli (örn. üç ayda bir) bir yükseltme ritmi kur — öngörülebilir ritim, takımların sürpriz olmak yerine bunun etrafında plan yapmasını sağlar." } },
              { level: 'advanced', q: { tr: "Şirketin 15 takıma büyüdü, her biri kendi Jenkins job'larını istiyor, ve her birini UI üzerinden elle yapılandırmak platform takımı için sürdürülemez bir bottleneck oldu. Jenkins yönetiminin kendisini nasıl ölçeklendirirsin?" }, a: { tr: "Controller seviyesi ayarları (security realm, credentials provider'lar, tool kurulumları) Git'e commit edilmiş YAML olarak tanımlamak için Configuration as Code (JCasC) benimse, böylece tüm Controller konfigürasyonu sıfırdan tekrar üretilebilir ve PR ile review edilebilir olsun, kimsenin hatırlamadığı belgelenmemiş UI tıklamalarını ortadan kaldır. Takım başına job oluşturma için Job DSL veya daha iyisi, her takımın kendi repo'sunda özelleştirdiği bir standart Jenkinsfile şablonuyla Multibranch Pipeline kullan — bu, 'platform takımı elle bir job oluşturur'u 'takım kendi kendine bir Jenkinsfile ekleyerek hizmet alır'a çevirir, platform takımını bottleneck olmaktan çıkarır. Bu, altyapının elle tıklanan cloud konsollarından Terraform'a geçişiyle aynı evrimdir." } },
              { level: 'advanced', q: { tr: 'Uzun süren paralel Selenium Grid test stage\'leri sırasında (45+ dakika), agent\'lar ara sıra net bir hata olmadan testin ortasında çevrimdışı oluyor, o stage için tüm ilerleme kayboluyor. Bunu nasıl teşhis edip önlersin?' }, a: { tr: "Önce agent bağlantı tipini kontrol et — JNLP/WebSocket agent bağlantıları, özellikle az çıktılı uzun süren stage'lerde, kararsız network'lerde veya agresif kurumsal proxy idle-timeout'larında sessizce kopabilir; SSH-tabanlı agent bağlantılarına geçmek (idle dönemlere daha dayanıklı) genellikle bunu çözer. Agent host'unun kendi kaynak limitlerini kontrol et — OS tarafından 50 paralel Chrome instance'ından kaynaklanan bellek baskısıyla OOM-kill edilen bir agent, Jenkins loglarında 'agent çevrimdışı oldu' ile aynı görünür, ama gerçek düzeltme bir Jenkins ayarı değil, browser node'u başına kaynak limitleridir. Kök nedenden bağımsız bir dayanıklılık ölçütü olarak, uzun test stage'lerini ilerlemeyi checkpoint'leyecek şekilde yapılandır (kısmi sonuçları kademeli olarak mount edilmiş bir volume'a yazarak), böylece koşum ortasında bir agent kopması, sadece devam eden işi, tamamlanmış 44 dakikalık sonuçları kaybetmesin." } },
              { level: 'advanced', q: { tr: "Job başına oluşturulan geçici Jenkins agent'ları (Kubernetes pod'ları) için cloud faturan, job sayısı sadece %20 büyümesine rağmen üçe katlandı. CI'ı yavaşlatmadan geçici agent maliyetlerini nasıl araştırıp azaltırsın?" }, a: { tr: "Önce agent pod'larının gerçek kullanıma göre fazla provision edilip edilmediğini kontrol et — yaygın bir hata, job'ın gerçekten ihtiyacı olup olmadığına bakmaksızın her agent pod'u için 4 CPU/8GB istemektir; job tipine göre kaynak isteklerini doğru boyutlandırmak genellikle performans etkisi olmadan maliyeti önemli ölçüde düşürür. Agent idle/başlangıç overhead'ini kontrol et — image pull'ları Kubernetes node'larında cache'lenmediği için yavaşsa, sadece image indirmek için compute süresine para ödüyorsun; yaygın base image'ları node'lara önceden çekmek bu israfı azaltır. Job'ların gerektiğinden uzun süre agent tuttuğunu denetle ve geçici agent'ları besleyen Kubernetes node pool'u için spot/preemptible instance'ları düşün, çünkü CI iş yükleri ara sıra preemption'a production servislerinden çok daha iyi tolerans gösterir." } },
            ],
          },
        ],
      },
    ],
  },
}

fillMissingCodeTrios(jenkinsData, 'jenkins')

// 🎯 CHALLENGE-FIRST GÖREV (Documents/seo-phase-2-plan.md §7.2, S2) — "First
// Jenkinsfile" sekmesine (aksiyon sekmesi). MEVCUT prediction/code-playground
// bloklarını gömer, yeni sandbox yazılmaz. Çift-ağaçlı dosya: TEK bilingual
// sabit, İKİ ağaca da AYNI referansla push edilir (CLAUDE.md §23.4).
const jenkinsPipelineMission = {
  type: 'mission',
  id: 'jenkins-pipeline-mission',
  xpReward: 40,
  relatedTopicId: 'jenkins-first-pipeline',
  persona: { tr: 'QA Engineer · Sprint 3', en: 'QA Engineer · Sprint 3' },
  scenario: {
    tr: 'Şu ana kadar testleri elle "mvn test" diyerek çalıştırıyordun. Bugün, her commit\'te otomatik testleri çalıştıran ve başarısız olursa ekibe HABER VEREN bir Jenkins pipeline\'ı yazacaksın.',
    en: 'So far you have run tests by hand with "mvn test". Today you will write a Jenkins pipeline that runs tests automatically on every commit and NOTIFIES the team when they fail.',
  },
  steps: [
    {
      id: 'jenkins-pipeline-why',
      brief: { tr: '1) Declarative pipeline\'ın (Jenkinsfile) elle "Build" tıklamaya göre asıl avantajını tahmin et.', en: '1) Predict the real advantage of a declarative pipeline (Jenkinsfile) over manually clicking "Build".' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Elle yapılandırılmış bir Jenkins job\'ı (Freestyle), ayarları Jenkins arayüzünde SAKLAR — o job\'ı silip yeniden kursan ayarlar KAYBOLUR. Jenkinsfile, pipeline tanımını KOD olarak repo\'ya yazar: Java\'da konfigürasyonu `application.properties`\'e yazıp Git\'e commit\'lemek gibi — versiyonlanır, gözden geçirilir, geri alınabilir.',
        en: 'A manually configured Jenkins job (Freestyle) STORES its settings in the Jenkins UI — delete and recreate the job and the settings are GONE. A Jenkinsfile writes the pipeline definition as CODE in the repo — like writing configuration into `application.properties` and committing it to Git in Java: it gets versioned, reviewed, and can be rolled back.',
      },
      block: {
        type: 'prediction',
        id: 'jenkins-pipeline-why-choice',
        xpReward: 10,
        relatedTopicId: 'jenkins-first-pipeline',
        prompt: { tr: 'Pipeline tanımını Jenkins arayüzünde elle tıklayarak mı yapılandırmalısın, yoksa repo\'daki bir Jenkinsfile\'da mı? Asıl fark nedir?', en: 'Should you configure the pipeline by clicking in the Jenkins UI, or with a Jenkinsfile in the repo? What is the real difference?' },
        code: {
          tr: '// Seçenek A: Jenkins arayüzünde elle tıklama\n// Seçenek B: repo içinde Jenkinsfile (kod)',
          en: '// Option A: manually clicking in the Jenkins UI\n// Option B: a Jenkinsfile inside the repo (code)',
        },
        codeLanguage: 'text',
        options: [
          { id: 'a', label: { tr: 'Jenkinsfile testleri otomatik olarak daha hızlı çalıştırır', en: 'The Jenkinsfile automatically runs tests faster' }, why: { tr: 'Hız, pipeline formatına değil çalıştırılan komutlara bağlıdır — kazanç HIZ değil, İZLENEBİLİRLİK ve GERİ ALINABİLİRLİK\'tir.', en: 'Speed depends on the commands run, not the pipeline format — the win is not SPEED, it is TRACEABILITY and being able to ROLL BACK.' } },
          { id: 'b', label: { tr: 'Arayüzden yapılandırma zaten Jenkinsfile\'a otomatik yazılır', en: 'UI configuration is automatically written into a Jenkinsfile anyway' }, why: { tr: 'Tam tersi doğru değildir — arayüzden yapılan ayarlar SADECE Jenkins\'in kendi veritabanında yaşar, koda yansımaz.', en: 'The opposite is not true — UI settings live ONLY in Jenkins\'s own database, they are not reflected in code.' } },
          { id: 'c', label: { tr: 'Jenkinsfile versiyonlanır, gözden geçirilir ve Git geçmişiyle birlikte geri alınabilir', en: 'The Jenkinsfile is versioned, reviewed, and can be rolled back together with Git history' }, correct: true },
        ],
        reveal: {
          tr: 'Versiyonlanır ve geri alınabilir doğru: Jenkinsfile repo\'nun bir parçası olduğundan, pipeline\'a yapılan her değişiklik bir commit\'tir — pull request\'te gözden geçirilir, `git revert` ile geri alınabilir. Arayüzden yapılan ayarlar bu izi bırakmaz.',
          en: 'Versioned and revertible is correct: since the Jenkinsfile is part of the repo, every change to the pipeline is a commit — it gets reviewed in a pull request and can be undone with `git revert`. UI-based settings leave no such trail.',
        },
      },
    },
    {
      id: 'jenkins-pipeline-stages',
      brief: { tr: '2) Test çalıştıran bir "Test" stage\'i olan pipeline iskeletini yaz.', en: '2) Write the pipeline skeleton with a "Test" stage that runs tests.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: 'Declarative pipeline\'ın omurgası: `pipeline { agent ... stages { stage(\'İsim\') { steps { ... } } } } }`. `agent` NEREDE çalışacağını, her `stage` MANTIKSAL bir aşamayı (Build, Test, Deploy), `steps` içindeki komutlar da o aşamada GERÇEKTEN çalışacak komutları belirtir.',
        en: 'The backbone of a declarative pipeline is `pipeline { agent ... stages { stage(\'Name\') { steps { ... } } } } }`. `agent` says WHERE it runs, each `stage` is a LOGICAL phase (Build, Test, Deploy), and the commands inside `steps` are what ACTUALLY runs in that phase.',
      },
      block: {
        type: 'code-playground',
        id: 'jenkins-pipeline-stages-code',
        relatedTopicId: 'jenkins-first-pipeline',
        language: 'groovy',
        label: { tr: 'Jenkinsfile — Test stage\'ini tamamla', en: 'Jenkinsfile — complete the Test stage' },
        task: { tr: 'TODO satırını, "mvn test" çalıştıran bir "Test" stage\'i ile tamamla.', en: 'Complete the TODO line with a "Test" stage that runs "mvn test".' },
        explanation: { tr: 'Gerçek runtime değil; amaç declarative pipeline\'ın stage/steps kalıbını kendin yazmayı pekiştirmek.', en: 'Not a real runtime; the goal is to reinforce writing the declarative pipeline\'s stage/steps pattern yourself.' },
        code: {
          tr: `pipeline {\n    agent any\n    stages {\n        stage('Test') {\n            steps {\n                sh 'mvn test'\n            }\n        }\n    }\n}`,
          en: `pipeline {\n    agent any\n    stages {\n        stage('Test') {\n            steps {\n                sh 'mvn test'\n            }\n        }\n    }\n}`,
        },
        starterCode: {
          tr: `pipeline {\n    agent any\n    stages {\n        // TODO: "Test" adinda bir stage ekle, icinde "mvn test" calistir\n    }\n}`,
          en: `pipeline {\n    agent any\n    stages {\n        // TODO: add a "Test" stage that runs "mvn test"\n    }\n}`,
        },
        solutionCode: {
          tr: `pipeline {\n    agent any\n    stages {\n        stage('Test') {\n            steps {\n                sh 'mvn test'\n            }\n        }\n    }\n}`,
          en: `pipeline {\n    agent any\n    stages {\n        stage('Test') {\n            steps {\n                sh 'mvn test'\n            }\n        }\n    }\n}`,
        },
        expected: { tr: 'Pipeline artık her koşumda "mvn test" çalıştıran bir Test aşamasına sahip.', en: 'The pipeline now has a Test stage that runs "mvn test" on every run.' },
        hints: [
          { tr: '`stage(\'Test\') { steps { ... } }` kalıbını kullan.', en: 'Use the `stage(\'Test\') { steps { ... } }` pattern.' },
          { tr: 'Kabuk komutu çalıştırmak için `sh \'mvn test\'` yaz.', en: 'To run a shell command write `sh \'mvn test\'`.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'jenkins-pipeline-silent-fail',
      brief: { tr: '3) Test stage\'i kırmızı olur ama `post` bloğu yoksa ekibe ne olur, tahmin et.', en: '3) Predict what happens to the team when the Test stage goes red but there is no `post` block.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '`post` bloğu olmadan bir pipeline sadece Jenkins panosunda KIRMIZI görünür — kimse otomatik olarak HABERDAR edilmez. Ekip panoyu düzenli kontrol etmiyorsa, kırık bir build GÜNLERCE fark edilmeyebilir. Bu, "sessiz başarısızlık" QA\'in en sinsi hatalarından biridir.',
        en: 'Without a `post` block, a pipeline just shows RED on the Jenkins dashboard — no one is automatically NOTIFIED. If the team is not checking the dashboard regularly, a broken build can go unnoticed for DAYS. This is one of QA\'s most insidious failure modes: silent failure.',
      },
      block: {
        type: 'prediction',
        id: 'jenkins-pipeline-silent-fail-choice',
        xpReward: 10,
        relatedTopicId: 'jenkins-first-pipeline',
        prompt: { tr: 'Test stage\'i başarısız oluyor ama pipeline\'da hiç `post` bloğu yok. Ekip bunu nasıl öğrenir?', en: 'The Test stage fails but the pipeline has no `post` block at all. How does the team find out?' },
        code: {
          tr: '// pipeline { agent any\n//   stages { stage(\'Test\') { steps { sh \'mvn test\' } } }\n//   // post bloğu YOK\n// }',
          en: '// pipeline { agent any\n//   stages { stage(\'Test\') { steps { sh \'mvn test\' } } }\n//   // no post block\n// }',
        },
        codeLanguage: 'groovy',
        options: [
          { id: 'a', label: { tr: 'Jenkins otomatik olarak ekibe e-posta/Slack bildirimi gönderir', en: 'Jenkins automatically sends an email/Slack notification to the team' }, why: { tr: 'Bildirim OTOMATİK gelmez — bunu tetiklemek için `post { failure { ... } }` bloğuna AÇIKÇA yazman gerekir.', en: 'Notifications do not happen AUTOMATICALLY — you must EXPLICITLY write a `post { failure { ... } }` block to trigger one.' } },
          { id: 'b', label: { tr: 'Sadece pano kırmızı görünür; birisi panoyu manuel kontrol etmedikçe kimse haberdar olmaz', en: 'Only the dashboard shows red; no one is notified unless someone checks it manually' }, correct: true },
          { id: 'c', label: { tr: 'Pipeline başarısız stage\'i otomatik olarak atlayıp devam eder', en: 'The pipeline automatically skips the failed stage and continues' }, why: { tr: 'Varsayılan davranış devam etmek değil DURMAKTIR — başarısız bir stage sonraki stage\'lerin çalışmasını engeller.', en: 'The default behavior is to STOP, not continue — a failed stage blocks the following stages from running.' } },
        ],
        reveal: {
          tr: 'Sadece pano kırmızı görünür doğru: bildirim OTOMATİK değildir. Çözüm, `post { failure { mail ... } }` veya bir Slack adımı eklemektir — böylece kırık build PASİF bir renk değil, AKTİF bir uyarı haline gelir.',
          en: 'Only the dashboard shows red is correct: notification is not AUTOMATIC. The fix is adding a `post { failure { mail ... } }` block or a Slack step — turning a broken build from a PASSIVE color into an ACTIVE alert.',
        },
      },
    },
    {
      id: 'jenkins-pipeline-post',
      brief: { tr: '4) Test başarısız olunca ekibe haber veren `post { failure { ... } }` bloğunu yaz.', en: '4) Write the `post { failure { ... } }` block that notifies the team when tests fail.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '`post` bloğu, TÜM stage\'lerden SONRA çalışır ve sonuca göre dallanır: `success`, `failure`, `always`. `failure` içine yazılan adımlar SADECE build kırmızı olduğunda tetiklenir — tam olarak "ekibe haber ver" için doğru yer.',
        en: 'The `post` block runs AFTER all stages and branches on the result: `success`, `failure`, `always`. Steps written inside `failure` are triggered ONLY when the build is red — exactly the right place to "notify the team".',
      },
      block: {
        type: 'code-playground',
        id: 'jenkins-pipeline-post-code',
        relatedTopicId: 'jenkins-first-pipeline',
        language: 'groovy',
        label: { tr: 'post { failure { ... } } bloğunu ekle', en: 'Add the post { failure { ... } } block' },
        task: { tr: 'TODO satırını, sadece başarısızlıkta çalışan bir mail adımıyla tamamla.', en: 'Complete the TODO line with a mail step that runs only on failure.' },
        explanation: { tr: 'Gerçek runtime değil; amaç `post`/`failure` kalıbını kendin yazmayı pekiştirmek.', en: 'Not a real runtime; the goal is to reinforce writing the `post`/`failure` pattern yourself.' },
        code: {
          tr: `post {\n    failure {\n        mail to: 'qa-team@example.com',\n             subject: "Build FAILED: \${env.JOB_NAME}",\n             body: "Detaylar: \${env.BUILD_URL}"\n    }\n}`,
          en: `post {\n    failure {\n        mail to: 'qa-team@example.com',\n             subject: "Build FAILED: \${env.JOB_NAME}",\n             body: "Details: \${env.BUILD_URL}"\n    }\n}`,
        },
        starterCode: {
          tr: `post {\n    // TODO: sadece basarisizlikta calisan bir blok ekle, icine mail adimi yaz\n}`,
          en: `post {\n    // TODO: add a block that runs only on failure, put a mail step inside\n}`,
        },
        solutionCode: {
          tr: `post {\n    failure {\n        mail to: 'qa-team@example.com',\n             subject: "Build FAILED: \${env.JOB_NAME}",\n             body: "Detaylar: \${env.BUILD_URL}"\n    }\n}`,
          en: `post {\n    failure {\n        mail to: 'qa-team@example.com',\n             subject: "Build FAILED: \${env.JOB_NAME}",\n             body: "Details: \${env.BUILD_URL}"\n    }\n}`,
        },
        expected: { tr: 'Testler kırılınca ekip artık panoyu kontrol etmeden e-posta ile haberdar olur.', en: 'When tests break, the team is now notified by email without checking the dashboard.' },
        hints: [
          { tr: '`post` bloğunun içine `failure { ... }` alt bloğunu yaz.', en: 'Write a `failure { ... }` sub-block inside the `post` block.' },
          { tr: '`\${env.JOB_NAME}` ve `\${env.BUILD_URL}` hazır Jenkins ortam değişkenleridir.', en: '`\${env.JOB_NAME}` and `\${env.BUILD_URL}` are built-in Jenkins environment variables.' },
        ],
        xpReward: 10,
      },
    },
    {
      id: 'jenkins-pipeline-agent-any',
      brief: { tr: '5) `agent any`\'nin gizli bir riskini tahmin et.', en: '5) Predict a hidden risk of `agent any`.' },
      successCriterion: 'onFirstSuccess',
      miniLesson: {
        tr: '`agent any`, pipeline\'ı MEVCUT herhangi bir Jenkins node\'unda çalıştırır — hangi node olduğu her koşumda DEĞİŞEBİLİR. Node\'larda farklı Java/Maven sürümleri kuruluysa, "bende geçiyor" sorununu bu kez CI TARAFINDA yaşarsın. Docker sekmesindeki gibi bir container agent\'ı, node\'lar arası bu farkı da ortadan kaldırır.',
        en: '`agent any` runs the pipeline on ANY available Jenkins node — WHICH node can CHANGE on every run. If nodes have different Java/Maven versions installed, you get the "works on my machine" problem again, this time on the CI SIDE. A container agent, like in the Docker tab, removes this drift between nodes too.',
      },
      block: {
        type: 'prediction',
        id: 'jenkins-pipeline-agent-any-choice',
        xpReward: 10,
        relatedTopicId: 'jenkins-first-pipeline',
        prompt: { tr: '`agent any` kullanan bir pipeline bazen Node A\'da, bazen Node B\'de çalışıyor; Node B\'de eski bir Java sürümü kurulu. Bu ne riske yol açar?', en: 'A pipeline using `agent any` sometimes runs on Node A, sometimes on Node B; Node B has an older Java version installed. What risk does this create?' },
        code: {
          tr: '// agent any -> hangi node kullanılacağı değişebilir\n// Node A: Java 21   Node B: Java 17',
          en: '// agent any -> which node is used can change\n// Node A: Java 21   Node B: Java 17',
        },
        codeLanguage: 'groovy',
        options: [
          { id: 'a', label: { tr: 'Build, HANGİ node\'a düştüğüne göre farklı sonuç verebilir — CI\'da "bende geçiyor" versiyonu', en: 'The build can behave differently depending on WHICH node it lands on — a CI version of "it passes on my machine"' }, correct: true },
          { id: 'b', label: { tr: 'Jenkins otomatik olarak tüm node\'ları aynı sürüme günceller', en: 'Jenkins automatically updates all nodes to the same version' }, why: { tr: 'Jenkins node ortamlarını otomatik senkronlamaz — bu bir varsayım, gerçek davranış değil.', en: 'Jenkins does not automatically sync node environments — this is an assumption, not real behavior.' } },
          { id: 'c', label: { tr: 'Hiçbir fark olmaz, Maven her node\'da aynı davranır', en: 'No difference, Maven behaves the same on every node' }, why: { tr: 'Java/Maven sürüm farkları derleme ve testlerin davranışını GERÇEKTEN değiştirebilir — "hiç fark yok" yanlış bir varsayım.', en: 'Java/Maven version differences can REALLY change compilation and test behavior — "no difference" is a false assumption.' } },
        ],
        reveal: {
          tr: 'Doğru: `agent any` node seçimini Jenkins\'e bırakır, bu da ortam farkını CI\'a taşır. Docker sekmesinde gördüğün gibi bir container agent\'ı (`agent { docker { image \'maven:3.9-eclipse-temurin-21\' } }`) kullanmak, HANGİ node\'a düştüğünden bağımsız olarak SABİT bir ortam garanti eder.',
          en: 'Correct: `agent any` leaves node selection to Jenkins, which carries environment drift into CI. Using a container agent like in the Docker tab (`agent { docker { image \'maven:3.9-eclipse-temurin-21\' } }`) guarantees a FIXED environment regardless of which node it lands on.',
        },
      },
    },
  ],
  debrief: {
    tr: 'Bu 5 adım, "elle mvn test çalıştırma"dan gerçek bir CI pipeline\'a geçişin iskeletidir: neden kod-olarak-pipeline (izlenebilirlik) → stage/steps yapısı → sessiz başarısızlık riski → post/failure ile aktif bildirim → agent seçiminin ortam tutarlılığına etkisi. Bir sonraki adım genellikle bu agent\'ı Docker sekmesindeki gibi bir container\'a sabitlemektir.',
    en: 'These 5 steps are the skeleton of moving from "running mvn test by hand" to a real CI pipeline: why pipeline-as-code (traceability) → stage/steps structure → the risk of silent failure → active notification with post/failure → how agent choice affects environment consistency. The natural next step is usually pinning that agent to a container like in the Docker tab.',
  },
}

jenkinsData.en.sections[2].blocks.push(jenkinsPipelineMission)
jenkinsData.tr.sections[2].blocks.push(jenkinsPipelineMission)
