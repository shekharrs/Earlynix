import os
import sqlite3

from config import DB_PATH

SCHEMA_PATH = os.path.join(os.path.dirname(__file__), "schema.sql")


def _connect(db_path):
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    return sqlite3.connect(db_path)


def init_db(db_path=DB_PATH):
    conn = _connect(db_path)
    with open(SCHEMA_PATH) as f:
        conn.executescript(f.read())
    conn.commit()
    conn.close()


def company_exists(name, db_path=DB_PATH):
    conn = _connect(db_path)
    row = conn.execute(
        "SELECT 1 FROM companies WHERE name = ?", (name,)
    ).fetchone()
    conn.close()
    return row is not None


def save_company(name, headline, news_link, found_on, db_path=DB_PATH):
    conn = _connect(db_path)
    conn.execute(
        "INSERT OR IGNORE INTO companies (name, headline, news_link, found_on) "
        "VALUES (?, ?, ?, ?)",
        (name, headline, news_link, found_on),
    )
    conn.commit()
    conn.close()


def save_person(company, name, title, linkedin, email, db_path=DB_PATH):
    conn = _connect(db_path)
    conn.execute(
        "INSERT OR IGNORE INTO people (company, name, title, linkedin, email) "
        "VALUES (?, ?, ?, ?, ?)",
        (company, name, title, linkedin, email),
    )
    conn.commit()
    conn.close()


def get_people_for(company, db_path=DB_PATH):
    conn = _connect(db_path)
    rows = conn.execute(
        "SELECT name, title, linkedin, email FROM people WHERE company = ?",
        (company,),
    ).fetchall()
    conn.close()
    return rows


def get_active_users(db_path=DB_PATH):
    conn = _connect(db_path)
    rows = conn.execute(
        "SELECT email FROM users WHERE active = 1"
    ).fetchall()
    conn.close()
    return [r[0] for r in rows]
