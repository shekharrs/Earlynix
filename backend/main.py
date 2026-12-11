import argparse
import datetime

from config import MAX_PEOPLE_PER_COMPANY
from db import database
from pipeline import apollo, digest, news


def parse_args():
    parser = argparse.ArgumentParser(description="Funded Startup Finder")
    parser.add_argument("--dry-run", action="store_true",
                         help="fetch and filter news only, no Apollo calls, no email")
    parser.add_argument("--limit", type=int, default=None,
                         help="process at most N new companies")
    parser.add_argument("--no-email", action="store_true",
                         help="write the CSV but don't send it")
    return parser.parse_args()


def find_new_companies(limit=None):
    seen = set()
    new_companies = []
    for entry in news.fetch_entries():
        if not news.is_funding(entry["title"]):
            continue
        company = news.extract_company(entry["title"])
        if not company or company in seen:
            continue
        seen.add(company)
        if database.company_exists(company):
            continue
        new_companies.append({
            "name": company,
            "headline": entry["title"],
            "news_link": entry["link"],
        })
        if limit and len(new_companies) >= limit:
            break
    return new_companies


def main():
    args = parse_args()
    database.init_db()

    today = datetime.date.today().isoformat()
    new_companies = find_new_companies(limit=args.limit)

    if args.dry_run:
        print(f"Found {len(new_companies)} new funded companies today:")
        for c in new_companies:
            print(f"  - {c['name']}: {c['headline']}")
        return

    people_found = 0
    credits_used = 0
    for company in new_companies:
        try:
            database.save_company(company["name"], company["headline"], company["news_link"], today)

            org = apollo.find_company(company["name"])
            credits_used += 1
            if not org:
                print(f"{company['name']}: not found on Apollo")
                continue

            people = apollo.find_people(org["id"])[:MAX_PEOPLE_PER_COMPANY]
            for person in people:
                enriched = apollo.enrich_person(person["id"])
                credits_used += 1
                if not enriched:
                    continue
                database.save_person(
                    company["name"], enriched["name"], enriched["title"],
                    enriched["linkedin"], enriched["email"],
                )
                people_found += 1
        except Exception as e:
            print(f"Skipping {company['name']}: {e}")
            continue

    csv_path = digest.write_digest(new_companies, today)
    emails_sent = 0
    if not args.no_email:
        emails_sent = digest.send_email(csv_path)

    print(f"Summary: {len(new_companies)} new companies, {people_found} people found, "
          f"{credits_used} credits used, {emails_sent} emails sent")


if __name__ == "__main__":
    main()
