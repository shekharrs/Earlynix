import base64
import csv
import os

import requests

from config import DIGEST_DIR, EMAIL_API_KEY, EMAIL_FROM
from db import database

FIELDNAMES = ["company", "news_link", "person", "title", "linkedin", "email"]


def write_digest(companies, date):
    os.makedirs(DIGEST_DIR, exist_ok=True)
    path = os.path.join(DIGEST_DIR, f"digest_{date}.csv")

    with open(path, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        for company in companies:
            people = database.get_people_for(company["name"])
            for name, title, linkedin, email in people:
                writer.writerow({
                    "company": company["name"],
                    "news_link": company["news_link"],
                    "person": name,
                    "title": title,
                    "linkedin": linkedin,
                    "email": email,
                })

    return path


def send_email(csv_path):
    recipients = database.get_active_users()
    if not recipients:
        return 0

    with open(csv_path, "rb") as f:
        content = base64.b64encode(f.read()).decode()

    resp = requests.post(
        "https://api.resend.com/emails",
        headers={
            "Authorization": f"Bearer {EMAIL_API_KEY}",
            "Content-Type": "application/json",
        },
        json={
            "from": EMAIL_FROM,
            "to": recipients,
            "subject": "Today's funded startup digest",
            "html": "<p>Attached: today's newly funded startups and their CTOs/founders.</p>",
            "attachments": [{
                "filename": os.path.basename(csv_path),
                "content": content,
            }],
        },
    )
    if not resp.ok:
        raise RuntimeError(f"Resend {resp.status_code}: {resp.text[:500]}")
    return len(recipients)
