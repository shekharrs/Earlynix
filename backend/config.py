import os
from dotenv import load_dotenv

load_dotenv()

APOLLO_API_KEY = os.getenv("APOLLO_API_KEY")
EMAIL_API_KEY = os.getenv("EMAIL_API_KEY")
EMAIL_FROM = os.getenv("EMAIL_FROM")

DB_PATH = os.path.join(os.path.dirname(__file__), "data", "startups.db")
DIGEST_DIR = os.path.join(os.path.dirname(__file__), "output", "digests")

FEEDS = [
    "https://inc42.com/feed/",
    "https://entrackr.com/feed/",
]

FUNDING_WORDS = [
    "raises", "raised", "funding", "secures", "bags",
    "seed round", "series a", "series b", "pre-series",
]

TITLES = [
    "CTO", "Chief Technology Officer",
    "Founder", "Co-Founder",
    "Head of Engineering", "VP Engineering",
]

MAX_PEOPLE_PER_COMPANY = 3
