-- SPDX-License-Identifier: MIT
-- OpenSourceAlternativeEnergy — Free PDF Field Library Subscriber & Download Lead Schema

CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  interest TEXT NOT NULL DEFAULT 'all-kits',
  lang TEXT NOT NULL DEFAULT 'en',
  source_path TEXT NOT NULL DEFAULT '/guides',
  country TEXT NOT NULL DEFAULT '',
  signup_count INTEGER NOT NULL DEFAULT 1,
  subscribed_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_subscribers_interest ON subscribers(interest);
CREATE INDEX IF NOT EXISTS idx_subscribers_lang ON subscribers(lang);
CREATE INDEX IF NOT EXISTS idx_subscribers_created ON subscribers(subscribed_at DESC);
