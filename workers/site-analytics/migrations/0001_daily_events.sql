CREATE TABLE daily_events (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  path TEXT NOT NULL,
  locale TEXT NOT NULL,
  store TEXT NOT NULL,
  events INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day, event, path, locale, store)
) WITHOUT ROWID;
