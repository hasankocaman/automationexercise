CREATE TABLE IF NOT EXISTS test_runs (
    id           BIGSERIAL PRIMARY KEY,
    run_id       TEXT        NOT NULL,
    stage        TEXT        NOT NULL,
    suite        TEXT        NOT NULL,
    test_name    TEXT        NOT NULL,
    passed       BOOLEAN     NOT NULL,
    duration_ms  INTEGER,
    started_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_test_runs_name_time ON test_runs (test_name, started_at);
