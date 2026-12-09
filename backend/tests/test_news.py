import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from pipeline.news import is_funding, extract_company

FUNDING_HEADLINES = [
    "Zepto Raises $350 Mn Led By Motilal Oswal",
    "Fintech Startup Slice Secures $20 Mn In Series B",
    "Groww Bags $100 Mn From Existing Investors",
    "Healthcare Platform Curefit Raised $50 Mn",
    "EV Startup Ather Energy Gets Funding Of $30 Mn",
    "SaaS Firm Chargebee Raises Series B Funding",
    "D2C Brand Mamaearth Lands Pre-Series A Round",
    "Logistics Startup Shadowfax Secures Seed Round",
    "Edtech Firm PhysicsWallah Raises Series A Funding",
    "Quick Commerce Player Zepto Raised Funding Again",
]

NON_FUNDING_HEADLINES = [
    "Zepto Launches New Dark Store In Bangalore",
    "Flipkart Lays Off 500 Employees Amid Restructuring",
    "Government Announces New Startup Policy",
    "Ola Electric Stock Falls 10% After Q3 Results",
]


def test_is_funding_accepts_funding_headlines():
    for h in FUNDING_HEADLINES:
        assert is_funding(h), f"expected funding: {h}"


def test_is_funding_rejects_non_funding_headlines():
    for h in NON_FUNDING_HEADLINES:
        assert not is_funding(h), f"expected non-funding: {h}"


def test_extract_company_name():
    assert extract_company("Zepto Raises $350 Mn Led By Motilal Oswal") == "Zepto"
    assert extract_company("Groww Bags $100 Mn From Existing Investors") == "Groww"
    assert extract_company("Curefit Raised $50 Mn") == "Curefit"
