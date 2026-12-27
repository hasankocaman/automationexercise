# One Java repo: web + API + mobile tests

**Needs:** JDK 17, Git, Chrome. Maven is *not* needed: `mvnw` downloads the right version.
Later rows need more: Node.js for the Allure report, Docker for the container and Grafana rows, Python for `scripts/junit_to_pg.py`.
Commands are for Windows PowerShell. On macOS/Linux write `./mvnw` instead of `.\mvnw`, and run `chmod +x mvnw` once.

| Goal | Command | You should see |
|---|---|---|
| Check Java | `java -version` | `17` |
| First green | `.\mvnw clean test "-Dgroups=smoke"` | `Tests run: 2 ... BUILD SUCCESS` |
| Report | `npx allure@3 generate target/allure-results -o target/allure-report` then `npx allure@3 open target/allure-report` | 2 passed |
| Same tests in Docker | `docker compose run --rm tests` | `BUILD SUCCESS` |
| Mobile (needs Maestro and an open emulator) | `.\mvnw clean test "-Dgroups=mobile"` | the name of the flow in the report |
| Check flows without a phone | `maestro check-syntax mobile/flows/contacts.yaml` | `0 errors` |
| Trend database and Grafana | `docker compose -f report/docker-compose.yml up -d --wait` | `Healthy`, then `http://localhost:3000` (admin / admin). The first start takes 1-2 minutes. |
| Load results (once: `python -m pip install "psycopg[binary]"`) | `$env:PG_DSN="postgresql://report:report@localhost:5434/report"` then `python scripts/junit_to_pg.py target/surefire-reports` | `2 rows written` |

Settings come from environment variables: `API_URL`, `WEB_URL`, `HEADLESS`, `SELENIUM_URL`, `MAESTRO_BIN`. If port 3000 is taken, set `GRAFANA_PORT` (for example `$env:GRAFANA_PORT="3001"`) before the trend row.
The passwords in `report/` are for your own computer only. Do not use them on a shared server.

---

# Tek Java reposu: web + API + mobil testler

**Gerekenler:** JDK 17, Git, Chrome. Maven kurman *gerekmez*: `mvnw` doğru sürümü kendisi indirir.
Sonraki satırlar için ayrıca: Allure raporu için Node.js, container ve Grafana için Docker, `scripts/junit_to_pg.py` için Python.
Komutlar Windows PowerShell içindir. macOS/Linux'ta `.\mvnw` yerine `./mvnw` yaz, bir kez de `chmod +x mvnw` çalıştır.

1. `java -version` yaz, 17 gör.
2. `.\mvnw clean test "-Dgroups=smoke"` yaz, `BUILD SUCCESS` gör.
3. Yukarıdaki tablodan sıradaki satıra geç. Bir satır yeşil olmadan sonrakine geçme.
