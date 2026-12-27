# One Java repo: Playwright + Cucumber (web + API) and Maestro (mobile)

**Needs:** JDK 17 and Git. Maven is *not* needed: `mvnw` downloads the right version.
Later rows need more: Node.js for the Allure report, Docker for the container and Grafana rows, Maestro for the mobile row, Python for `scripts/junit_to_pg.py`.
Commands are for Windows PowerShell. On macOS/Linux write `./mvnw` instead of `.\mvnw`, and run `chmod +x mvnw` once.

| Goal | Command | You should see |
|---|---|---|
| Check Java | `java -version` | `17` |
| Browser, once per Playwright version | `.\mvnw test-compile exec:java "-Dexec.args=install chromium"` | `Chrome ... downloaded to ...` |
| First green | `.\mvnw clean test "-Dgroups=smoke"` | `Tests run: 3 ... BUILD SUCCESS` |
| Report | `npx allure@3 generate target/allure-results -o target/allure-report` then `npx allure@3 open target/allure-report` | 3 passed |
| Same tests in Docker | `docker compose run --rm tests` | `BUILD SUCCESS` |
| Mobile (needs Maestro and an open emulator) | `.\mvnw clean test "-Dgroups=mobile"` | the name of the flow in the report |
| Web on BrowserStack | set `BROWSER_TARGET=browserstack` and the two keys below, then `.\mvnw clean test "-Dgroups=web"` | the build in the Automate dashboard |
| Maestro on BrowserStack | set `MAESTRO_TARGET=browserstack`, `APP_PATH` and the two keys, then `"-Dgroups=mobile"` | the build in the App Automate dashboard |
| Trend database and Grafana | `docker compose -f report/docker-compose.yml up -d --wait` | `Healthy`, then `http://localhost:3000` (admin / admin) |
| Load results (once: `python -m pip install "psycopg[binary]"`) | `$env:PG_DSN="postgresql://report:report@localhost:5434/report"` then `python scripts/junit_to_pg.py target/surefire-reports` | `3 rows written` |

- The first download is big: about 230 MB for Playwright itself and 300 MB for the browser; the Docker image is 1.2 GB more. A quiet terminal is not a frozen one.
- Choose tests with `-Dgroups=smoke`, without `@`. With `-Dcucumber.filter.tags` a mistyped tag skips every scenario and the build still ends green.
- `playwright.version` in `pom.xml` and the image tag in `docker-compose.yml` must be the same number. If they differ, Docker gives no error: it runs with the old browser in the image and ends green. Before you raise it, check that BrowserStack supports it.
- If the report ends with `EPERM ... rename`, your editor is holding the folder. Use `-o $env:TEMP/allure-report` instead.
- BrowserStack keys are the environment variables `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`. Never write them into a file.
- Other settings: `WEB_URL`, `API_URL`, `HEADLESS`, `BS_BROWSER`, `BS_OS`, `BS_OS_VERSION`, `BS_DEVICE`, `MAESTRO_BIN`, `GRAFANA_PORT`.

---

# Tek Java reposu: Playwright + Cucumber (web + API) ve Maestro (mobil)

**Gerekenler:** JDK 17 ve Git. Maven kurman *gerekmez*: `mvnw` doğru sürümü kendisi indirir.
Sonraki satırlar için ayrıca: Allure raporu için Node.js, container ve Grafana için Docker, mobil için Maestro, `scripts/junit_to_pg.py` için Python.
Komutlar Windows PowerShell içindir. macOS/Linux'ta `.\mvnw` yerine `./mvnw` yaz, bir kez de `chmod +x mvnw` çalıştır.

1. `java -version` yaz, 17 gör.
2. `.\mvnw test-compile exec:java "-Dexec.args=install chromium"` yaz. İlk indirme büyüktür (yaklaşık 230 MB + 300 MB, Docker image'ı ayrıca 1,2 GB); terminalin sessiz kalması donduğu anlamına gelmez.
3. `.\mvnw clean test "-Dgroups=smoke"` yaz, `Tests run: 3` ve `BUILD SUCCESS` gör.
4. Yukarıdaki tablodan sıradaki satıra geç. Bir satır yeşil olmadan sonrakine geçme.

- Testleri `-Dgroups=smoke` ile seç, `@` yazma. `-Dcucumber.filter.tags` ile etiketi yanlış yazarsan bütün senaryolar atlanır ve sonuç yine yeşil çıkar.
- `pom.xml` içindeki `playwright.version` ile `docker-compose.yml` içindeki image etiketi aynı sayı olmalı. Farklıysa Docker hata vermez: image'daki eski tarayıcıyla koşar ve yeşil biter. Yükseltmeden önce BrowserStack'in o sürümü desteklediğine bak.
- Rapor `EPERM ... rename` ile biterse editörün klasörü tutuyordur. `-o $env:TEMP/allure-report` kullan.
- BrowserStack anahtarları `BROWSERSTACK_USERNAME` ve `BROWSERSTACK_ACCESS_KEY` ortam değişkenleridir. Hiçbir dosyaya yazma.
