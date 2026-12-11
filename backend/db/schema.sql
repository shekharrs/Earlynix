CREATE TABLE IF NOT EXISTS companies (
  name TEXT PRIMARY KEY,
  headline TEXT,
  news_link TEXT,
  found_on TEXT
);

CREATE TABLE IF NOT EXISTS people (
  company TEXT REFERENCES companies(name),
  name TEXT,
  title TEXT,
  linkedin TEXT,
  email TEXT,
  UNIQUE(company, linkedin)
);

CREATE TABLE IF NOT EXISTS users (
  email TEXT PRIMARY KEY,
  roles TEXT,
  joined_on TEXT,
  active INTEGER DEFAULT 1
);
