"""Fetch the public OpenAlex author summary for the portfolio."""
import datetime as dt
import json
import urllib.request
from pathlib import Path

ORCID = 'https://orcid.org/0000-0001-9738-1281'
AUTHOR = 'https://openalex.org/A5087220123'
FILE = Path('dist/openalex.json')


def validate(data):
    if data['author'] != AUTHOR or data['orcid'] != ORCID:
        raise ValueError('Wrong author')
    day = dt.date.fromisoformat(data['date'])
    if day > dt.datetime.now(dt.timezone.utc).date():
        raise ValueError('Future date')
    counts = {k:data[k] for k in ('works','citations','h')}
    if any(type(n) is not int or not 0 <= n < 10**9 for n in counts.values()):
        raise ValueError('Invalid count')
    if not counts['works'] or counts['h'] > counts['works'] or counts['h']**2 > counts['citations']:
        raise ValueError('Inconsistent statistics')
    return dict(author=AUTHOR,orcid=ORCID,date=day.isoformat(),**counts)


def fetch():
    req = urllib.request.Request('https://api.openalex.org/authors/'+ORCID,
                                 headers={'Accept':'application/json','User-Agent':'AlbertoAvernaPortfolio/1.0 (https://albertoaverna.github.io/)'})
    with urllib.request.urlopen(req,timeout=25) as response:
        data = json.load(response)
    return validate(dict(author=data['id'],orcid=data['orcid'],works=data['works_count'],
                         citations=data['cited_by_count'],h=data['summary_stats']['h_index'],
                         date=data['updated_date'][:10]))


def refresh():
    row = None
    for source in (FILE,Path('previous-openalex.json')):
        try:
            old = validate(json.loads(source.read_text()))
            if not row or old['date'] > row['date']:
                row = old
        except (OSError,KeyError,TypeError,ValueError):
            pass
    try:
        fresh = fetch()
        if row and row['date'] > fresh['date']:
            raise ValueError('Stale response')
        row = fresh
        print('OpenAlex metrics refreshed for the verified ORCID.')
    except Exception as exc:
        print(f'::warning::OpenAlex refresh failed ({type(exc).__name__}). Retaining last valid snapshot if available.')
    if row:
        FILE.write_text(json.dumps(row)+'\n')
    else:
        FILE.unlink(missing_ok=True)


if __name__ == '__main__':
    refresh()
