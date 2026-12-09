import os
import sys
import tempfile

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from db import database


def make_db():
    path = tempfile.mktemp(suffix=".db")
    database.init_db(path)
    return path


def test_company_exists_false_then_true():
    db = make_db()
    assert database.company_exists("Zepto", db_path=db) is False
    database.save_company("Zepto", "Zepto Raises $350 Mn", "http://x", "2026-12-09", db_path=db)
    assert database.company_exists("Zepto", db_path=db) is True


def test_save_company_is_idempotent():
    db = make_db()
    database.save_company("Zepto", "h1", "l1", "2026-12-09", db_path=db)
    database.save_company("Zepto", "h2", "l2", "2026-12-10", db_path=db)
    assert database.company_exists("Zepto", db_path=db) is True


def test_save_person_and_get_people_for():
    db = make_db()
    database.save_company("Zepto", "h", "l", "2026-12-09", db_path=db)
    database.save_person("Zepto", "Aadit Palicha", "CTO", "linkedin.com/a", "aadit@zepto.co", db_path=db)
    people = database.get_people_for("Zepto", db_path=db)
    assert len(people) == 1
    assert people[0][0] == "Aadit Palicha"


def test_save_person_dedupes_on_company_and_linkedin():
    db = make_db()
    database.save_company("Zepto", "h", "l", "2026-12-09", db_path=db)
    database.save_person("Zepto", "Aadit", "CTO", "linkedin.com/a", "a@zepto.co", db_path=db)
    database.save_person("Zepto", "Aadit", "CTO", "linkedin.com/a", "a@zepto.co", db_path=db)
    assert len(database.get_people_for("Zepto", db_path=db)) == 1


def test_get_active_users_excludes_inactive():
    db = make_db()
    conn = database._connect(db)
    conn.execute("INSERT INTO users (email, roles, joined_on, active) VALUES (?,?,?,?)",
                 ("a@x.com", "cto", "2026-12-09", 1))
    conn.execute("INSERT INTO users (email, roles, joined_on, active) VALUES (?,?,?,?)",
                 ("b@x.com", "founder", "2026-12-09", 0))
    conn.commit()
    conn.close()
    assert database.get_active_users(db_path=db) == ["a@x.com"]
