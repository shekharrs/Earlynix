import re

import feedparser

from config import FEEDS, FUNDING_WORDS


def fetch_entries(feeds=FEEDS):
    entries = []
    for url in feeds:
        parsed = feedparser.parse(url)
        for e in parsed.entries:
            entries.append({"title": e.get("title", ""), "link": e.get("link", "")})
    return entries


def is_funding(headline):
    headline = headline.lower()
    return any(word in headline for word in FUNDING_WORDS)


def extract_company(headline):
    match = re.match(r"^([A-Za-z0-9&.\- ]+?)\s+(?:raises|raised|secures|bags|gets|lands|closes)\b",
                      headline, re.IGNORECASE)
    if match:
        return match.group(1).strip()
    words = headline.split()
    return " ".join(words[:2]).strip(",.") if words else ""
