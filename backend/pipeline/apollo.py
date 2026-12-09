import time

import requests

from config import APOLLO_API_KEY, TITLES

BASE_URL = "https://api.apollo.io/api/v1"


def _post(path, payload=None, params=None, retried=False):
    headers = {
        "x-api-key": APOLLO_API_KEY,
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
    }
    resp = requests.post(f"{BASE_URL}/{path}", json=payload, params=params, headers=headers)

    if resp.status_code in (401, 403):
        raise RuntimeError(
            f"Apollo auth failed ({resp.status_code}): check APOLLO_API_KEY is a master key"
        )
    if resp.status_code == 429:
        if retried:
            raise RuntimeError("Apollo rate limit hit twice, giving up")
        time.sleep(5)
        return _post(path, payload, params=params, retried=True)

    if not resp.ok:
        raise RuntimeError(f"Apollo {resp.status_code} on {path}: {resp.text[:500]}")
    return resp.json()


def find_company(name):
    # shortcut: company search needs query params, not a JSON body, or Apollo returns 422
    data = _post("mixed_companies/search", params={"q_organization_name": name, "per_page": 1})
    orgs = data.get("organizations") or data.get("accounts") or []
    if not orgs:
        return None
    return {"id": orgs[0]["id"], "name": orgs[0]["name"]}


def find_people(organization_id, titles=TITLES):
    data = _post("mixed_people/api_search", {
        "organization_ids": [organization_id],
        "person_titles": titles,
    })
    people = data.get("people") or []
    return [{"id": p["id"], "title": p.get("title")} for p in people]


def enrich_person(person_id):
    data = _post("people/match", {"id": person_id, "reveal_personal_emails": False})
    person = data.get("person") or {}
    if not person:
        return None
    return {
        "name": person.get("name"),
        "title": person.get("title"),
        "linkedin": person.get("linkedin_url"),
        "email": person.get("email"),
    }
