# Funded Startup Finder: Architecture and Docs

Dec 8, 2026 · @Naman

## Overview

Funded Startup Finder tells tech job seekers which startups just raised money, and who to contact there, before jobs are posted publicly.

Startups that raise funding usually hire within weeks, often through referrals and direct messages instead of job portals. This product finds those startups from funding news every day, finds their CTO, founders and engineering heads, and sends the list to users as a daily digest.

- **Users:** software engineers and other tech professionals looking for startup roles, starting in India.
- **Not a job portal:** no job postings. Users get the company, the funding news, and the right people to reach out to directly.
- **Stage:** MVP. Built to be simple and cheap first, then scaled only when real usage needs it.

## MVP architecture

The MVP is one Python pipeline on one small server, with SQLite as the database.

&#91;embedded content: MVP system · one server, four outside services\]

Cron, the pipeline script and SQLite live on the server. News and Apollo feed the script, the email API delivers the digest, and the database is copied to cloud storage every day.

| Component | Job |
| --- | --- |
| Cron | Starts the pipeline once a day |
| Pipeline script | Reads news, filters funding, extracts companies, skips duplicates, calls Apollo |
| SQLite | Stores companies, people and users |
| RSS feeds | Funding news from Inc42 and Entrackr |
| Apollo API | Finds people and reveals LinkedIn and work email |
| Email API | Sends the daily digest to users |
| Backup | Daily copy of the database in cloud storage |

## Data pipeline

The pipeline runs once a day and goes from funding news to a ready-to-send digest in eight steps.

1. **Trigger.** Cron starts the pipeline once a day. Funding news doesn't change fast enough to need more frequent runs.
2. **Read news.** The pipeline reads the RSS feeds of Inc42 and Entrackr. RSS is used instead of scraping web pages because it is cleaner and less likely to break.
3. **Filter funding news.** Only headlines with words like raises, funding, secures, seed or Series A are kept.
4. **Extract the company.** The company name is taken from the headline, for example "Zepto Raises $350 Mn" gives Zepto.
5. **Skip duplicates.** Companies already in the database are skipped, so nothing is processed or paid for twice.
6. **Find people.** Apollo finds the company, then searches for people with titles like CTO, founder, co-founder, VP engineering and head of engineering. This search is free.
7. **Enrich the top 3.** For at most 3 people per company, Apollo reveals the LinkedIn URL and work email. This step costs credits, so it is capped.
8. **Save and send.** Companies and people are saved in the database, and a daily digest goes to users by email.

Personal emails are never requested. Only work emails and public LinkedIn URLs are stored.

## Database design

The MVP needs three tables: companies, people and users. The same design moves to PostgreSQL later without changes.

**companies:** one row per funded startup.

| Field | Meaning |
| --- | --- |
| name | Company name, unique |
| headline | Funding news headline |
| news\_link | Link to the news article |
| found\_on | Date the pipeline found it |

**people:** contacts at each company.

| Field | Meaning |
| --- | --- |
| company | Company name, linked to companies |
| name | Person's full name |
| title | Job title, such as CTO or founder |
| linkedin | Public LinkedIn URL, unique per company |
| email | Work email only |

**users:** people who receive the digest.

| Field | Meaning |
| --- | --- |
| email | Where the digest is sent, unique |
| roles | Roles they want, such as backend or data |
| joined\_on | Sign-up date |
| active | Whether they still get the digest |

## Tech stack

The MVP runs on one small server with SQLite. Each part moves to a bigger tool only when usage needs it.

| Part | MVP | After scaling |
| --- | --- | --- |
| Language | Python | Python |
| Server | One small VPS (DigitalOcean, Hetzner or AWS Lightsail) | Railway, Render or AWS |
| Scheduling | Cron, once a day | Celery beat with a Redis queue |
| Database | SQLite, one file | PostgreSQL (Supabase, Neon or AWS RDS) |
| News source | Inc42 and Entrackr RSS | More RSS sources |
| People data | Apollo API | Apollo API, with cached results |
| Digest delivery | Email API (Resend, Brevo or AWS SES) | Same email API |
| User sign-up | Google Form and Sheet | Next.js frontend with login |
| Backend | None, pipeline only | FastAPI |
| Monitoring | Log file | Sentry for errors |
| Backups | Daily copy of the database to cloud storage | Managed database backups |

Keep all database code in one place and use standard SQL, so the move from SQLite to PostgreSQL is mostly a connection change.

## Scaled architecture

After scaling, the system splits into a user-facing app and background jobs, both using one PostgreSQL database.

&#91;embedded content: Scaled system · app side and job side\]

The left side serves users through a dashboard. The right side runs the same pipeline as the MVP, now as queued jobs that can run in parallel.

| Component | Job |
| --- | --- |
| Next.js frontend | Dashboard where users see startups and contacts |
| FastAPI backend | Login, search and data for the frontend |
| Scheduler | Starts pipeline jobs on a schedule |
| Redis queue | Holds jobs until a worker is free |
| Workers | Run the pipeline steps: fetch news, call Apollo, send digests |
| PostgreSQL | Shared database for app and jobs |
| External APIs | RSS feeds, Apollo and the email API |

## When to scale

Upgrade one part at a time, and only when its trigger happens.

| Upgrade | Trigger |
| --- | --- |
| SQLite to PostgreSQL | Users need logins, or more than one process writes to the database at once |
| Cron to job queue | More sources are added, or the daily run takes too long |
| Add FastAPI and Next.js | Users ask for a dashboard or search instead of an email |
| VPS to managed hosting | One server becomes hard to keep running |
| Add Sentry | Failures start costing users |
| Cache Apollo results | Credit costs grow faster than users |

## Cost and Apollo credits

Apollo is the main running cost. At about 10 funded startups a day, the pipeline uses roughly 40 credits a day.

| Apollo step | Cost |
| --- | --- |
| Company search | Credits per search |
| People search | Free |
| Enrichment (LinkedIn, work email) | Credits per person |

The estimate is 10 startups × (1 company search + 3 enrichments). Check it against your Apollo plan before running daily. The server, email API and storage stay on free or low-cost tiers at MVP scale.

To keep costs down: cap enrichment at 3 people per company, skip companies already processed, and test on 5 companies before the first daily run.

## Privacy, legal and risks

The biggest risk is handling people's contact data, so the MVP stores as little as possible.

| Risk | Mitigation |
| --- | --- |
| Personal data rules (India's DPDP Act) | Store only work emails and public LinkedIn URLs; never sell or share raw data; honour removal requests |
| News site terms of use | Use RSS feeds for headlines and links only, not full articles |
| CTOs get spammed and stop replying | Limit how many users get each contact; help users write better messages |
| Wrong company match in Apollo | Check the first week of digests manually |
| Company name missed from headline | Review misses; improve the extraction step if too many are lost |
| Losing the database | Daily backup to cloud storage |

Add a simple removal request form before the first public launch.

## Roadmap

Each phase starts only when the one before it proves itself.

1. **Validate by hand.** Help 10 job seekers reach 20 funded startups manually and track reply rates.
2. **MVP pipeline.** Run the daily pipeline on one server; review every digest yourself for the first week.
3. **First users.** Send the digest to a small group through the Google Form sign-up; add the removal form.
4. **Better matching.** Match startups to each user's roles and skills instead of sending everyone the same list.
5. **Scale.** Move to PostgreSQL, the job queue, FastAPI and Next.js when the triggers in When to scale are hit.
