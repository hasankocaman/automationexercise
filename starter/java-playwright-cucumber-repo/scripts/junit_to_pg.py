import glob, os, sys
import xml.etree.ElementTree as ET
import psycopg

rows = []
for path in glob.glob(os.path.join(sys.argv[1], "TEST-*.xml")):
    for suite in ET.parse(path).getroot().iter("testsuite"):
        for tc in suite.iter("testcase"):
            if tc.find("skipped") is not None:
                continue  # not run, so neither green nor red / kosmadi, yesil de sayilmaz
            red = tc.find("failure") is not None or tc.find("error") is not None
            rows.append((os.environ.get("BUILD_BUILDID", "local"), os.environ.get("SYSTEM_STAGENAME", "Local"),
                         suite.get("name"), tc.get("name"), not red, int(float(tc.get("time", "0")) * 1000)))

with psycopg.connect(os.environ["PG_DSN"]) as conn:
    conn.cursor().executemany(
        "INSERT INTO test_runs (run_id, stage, suite, test_name, passed, duration_ms)"
        " VALUES (%s, %s, %s, %s, %s, %s)", rows)
print(f"{len(rows)} rows written")
