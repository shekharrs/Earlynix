# Funded Startup Finder

Daily pipeline: RSS funding news → company name → Apollo (CTO/founders) → SQLite → CSV digest emailed to users.

See [`docs/algo-Architecture.md`](../docs/algo-Architecture.md) for the full architecture and rationale.

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in APOLLO_API_KEY (master key), EMAIL_API_KEY, EMAIL_FROM
```

## Running

```bash
python main.py --dry-run          # fetch + filter news only, no Apollo/email calls
python main.py --limit 5          # process at most 5 new companies, full pipeline
python main.py --limit 5 --no-email   # full pipeline, write CSV but don't send it
python main.py                    # full daily run
```

Running it twice in a row adds no duplicate companies/people and spends no extra Apollo credits — company and person rows are deduped in SQLite.

## Config

Edit `config.py`:

| Setting | What it does |
| --- | --- |
| `FEEDS` | RSS feeds to read |
| `FUNDING_WORDS` | Words that mark a headline as funding news |
| `TITLES` | Job titles to search for in Apollo |
| `MAX_PEOPLE_PER_COMPANY` | Cap on enriched people per company (controls credit cost) |

## Tests

```bash
pip install pytest
pytest
```

## Cron

```bash
crontab -e
# every day at 9 AM
0 9 * * * cd /path/to/backend && .venv/bin/python main.py >> run.log 2>&1
# weekly backup, Sundays at 10 AM
0 10 * * 0 cd /path/to/backend && BACKUP_DEST=s3://your-bucket/backups ./scripts/backup.sh >> backup.log 2>&1
```

## Cost

- Apollo company search: ~1 credit per company
- Apollo people search: free
- Apollo enrichment: 1-9 credits per person, capped at `MAX_PEOPLE_PER_COMPANY`

Rough estimate: ~10 funded startups/day × (1 search + 3 enrichments) ≈ 40 credits/day. Check your Apollo plan.

## Data and privacy

- Only work emails and public LinkedIn URLs are stored (`reveal_personal_emails: false`).
- `.env` and `data/` (the SQLite DB) are git-ignored and never committed.
- Keep India's DPDP Act in mind: honor removal requests, don't sell or share the raw data.
