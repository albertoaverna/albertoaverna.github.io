"""Produce a small, dated snapshot for Pages without exposing API credentials."""
import datetime as dt
import json
import os
import re
import urllib.error
import urllib.request
from pathlib import Path

AUTHOR = "57219912392"
FILE = Path("dist/scopus.json")
URL = f"https://api.elsevier.com/content/author/author_id/{AUTHOR}?view=METRICS"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def validate(row):
    if row["author"] != AUTHOR:
        raise ValueError("Unexpected Scopus profile")
    stamp = dt.date.fromisoformat(row["date"])
    if stamp > dt.datetime.now(dt.timezone.utc).date():
        raise ValueError("Unexpected date")
    stats = {k:row[k] for k in ("documents","citations","h")}
    if any(type(n) is not int or not 0 <= n < 10**9 for n in stats.values()):
        raise ValueError("Invalid count")
    if not stats["documents"] or stats["h"] > stats["documents"] or stats["h"]**2 > stats["citations"]:
        raise ValueError("Inconsistent counts")
    return dict(author=AUTHOR, date=stamp.isoformat(), **stats)


def parse(data):
    rows = data["author-retrieval-response"]
    if isinstance(rows, list):
        rows, = rows
    core = rows["coredata"]
    identity = str(core.get("dc:identifier") or core.get("eid") or "")
    if identity not in (AUTHOR, "AUTHOR_ID:"+AUTHOR, "9-s2.0-"+AUTHOR):
        raise ValueError("Wrong or merged author ID")
    def count(*keys):
        for key in keys:
            value = core.get(key, rows.get(key))
            if re.fullmatch(r"[0-9]{1,9}", str(value)):
                return int(value)
        raise ValueError("Missing metric")
    return validate(dict(author=AUTHOR, date=dt.datetime.now(dt.timezone.utc).date().isoformat(),
                         documents=count("document-count"), citations=count("citation-count","citations-count"),
                         h=count("h-index")))


def refresh():
    key = os.getenv("SCOPUS_API_KEY","").strip()
    row = None
    if key:
        headers = {"Accept":"application/json", "X-ELS-APIKey":key}
        if os.getenv("SCOPUS_INST_TOKEN"):
            headers["X-ELS-Insttoken"] = os.environ["SCOPUS_INST_TOKEN"].strip()
        try:
            req = urllib.request.Request(URL, headers=headers)
            with urllib.request.build_opener(NoRedirect).open(req, timeout=20) as response:
                row = parse(json.load(response))
            print("Scopus metrics updated.")
        except urllib.error.HTTPError as exc:
            print(f"::warning::Scopus HTTP {exc.code}. Check API access to Author Retrieval METRICS.")
        except Exception as exc:
            print(f"::warning::Scopus refresh failed ({type(exc).__name__}).")
    else:
        print("::notice::SCOPUS_API_KEY missing. Showing the profile link or the last verified snapshot.")
    if row is None:
        try:
            row = validate(json.loads(Path("previous-scopus.json").read_text()))
            print("Keeping the last verified Scopus snapshot with its original date.")
        except (OSError, ValueError, KeyError, TypeError):
            FILE.unlink(missing_ok=True)
            return
    FILE.write_text(json.dumps(row)+"\n")


if __name__ == "__main__":
    refresh()
