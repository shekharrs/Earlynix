# Funded Startup Finder

A small daily pipeline that finds Indian startups that just raised funding, finds their CTO, founders, and engineering heads through Apollo, and sends a digest to job seekers so they can reach out before jobs are posted publicly.

This is an MVP. It is intentionally simple: one Python file, SQLite, and a cron job.

**Diagram:** [Architecture map on Eraser](https://app.eraser.io/map/5oJLmverXYKOyvEDySIJY?origin=share)
![alt text](image.png)
---

## Architecture

```mermaid
flowchart TD
    A[Cron trigger<br/>once a day] --> B[RSS feeds<br/>Inc42 + Entrackr]
    B --> C[Funding filter<br/>keep funding headlines]
    C --> D[Extract and dedupe<br/>company name, skip seen]
    D --> E[Apollo people search<br/>CTO, founders - free]
    E --> F[Enrich top 3<br/>LinkedIn, work email - credits]
    F --> G[(SQLite database<br/>companies + people)]
    G --> H[Daily digest<br/>CSV / email to users]
```

## How it works

1. **Cron trigger** runs the script once a day. Funding news doesn't change fast enough to justify running more often.
2. **RSS feeds** from Inc42 and Entrackr are read. RSS is used instead of HTML scraping because it is faster, cleaner, and less likely to break.
3. **Funding filter** keeps only headlines containing words like `raises`, `funding`, `secures`, `series a`.
4. **Extract and dedupe** pulls the company name from the headline (e.g. `Zepto Raises $350 Mn` → `Zepto`) and skips companies already in the database.
5. **Apollo people search** finds the company in Apollo, then searches for people with titles like CTO, founder, and head of engineering. This step costs **0 credits**.
6. **Enrich top 3** reveals LinkedIn URL and work email for at most 3 people per company. This step **costs credits**, so it is capped.
7. **SQLite database** stores companies and people.
8. **Daily digest** writes a CSV (`digest_YYYY-MM-DD.csv`) with company, news link, person, title, LinkedIn, and email.

## Setup

**Requirements:** Python 3.9+ and an Apollo account with a **master API key** (People Search needs a master key).

```bash
pip install feedparser requests
export APOLLO_API_KEY=your_master_key
python funded_startups.py
```

### Run it daily

```bash
crontab -e
# every day at 9 AM
0 9 * * * cd /path/to/project && APOLLO_API_KEY=your_key python funded_startups.py >> run.log 2>&1
```

## Configuration

Edit these at the top of `funded_startups.py`:

| Setting | What it does |
| --- | --- |
| `FEEDS` | RSS feeds to read |
| `FUNDING_WORDS` | Words that mark a headline as funding news |
| `TITLES` | Job titles to search for in Apollo |
| `MAX_PEOPLE_PER_COMPANY` | Cap on enriched people per company (controls credit cost) |


## Cost

- **Apollo company search:** uses credits per search
- **Apollo people search:** free
- **Apollo enrichment:** credits per person

Rough estimate: ~10 funded startups a day × (1 company search + 3 enrichments) ≈ 40 credits/day. Check your Apollo plan before running daily.

## Known limitations

- The company-name regex misses unusual headlines. If too many are missed, replace `extract_company()` with a small LLM call.
- Apollo may match the wrong company when names are common. Check the first week of output manually.
- Only Indian funding news is covered for now.

## Data and privacy

- Store only **work** emails and public LinkedIn URLs. Personal emails are not revealed (`reveal_personal_emails: False`).
- Respect each news site's terms of use; RSS feeds are meant for reading headlines and links.
- Keep India's DPDP Act in mind: allow anyone listed to ask for removal, and don't sell or share the raw data.

## Next steps (only when needed)

- Email the digest to users instead of writing a CSV
- Add more RSS sources
