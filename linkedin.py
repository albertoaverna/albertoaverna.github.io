"""Optional LinkedIn Posts API reader. Only public posts by the configured author."""
import os, json, re, urllib.parse, urllib.request
from datetime import datetime, timezone
def select_posts(elements,author):
    rows=[]
    for item in elements:
        if item.get('author')!=author or item.get('visibility')!='PUBLIC' or item.get('lifecycleState')!='PUBLISHED':continue
        if item.get('adContext') or item.get('isReshareDisabledByAuthor'):continue
        urn=item.get('id','')
        if not re.fullmatch(r'urn:li:(share|ugcPost):[0-9]+',urn):continue
        text=' '.join(item.get('commentary','').split())
        if not text or not item.get('publishedAt'):continue
        when=datetime.fromtimestamp(item['publishedAt']/1000,timezone.utc)
        if when.date().isoformat()<'2026-12-18':continue
        text=re.sub(r'@\[([^\]]+)\]\([^)]+\)',r'\1',text)
        rows.append([when.strftime('%d %b %Y'),'Post on LinkedIn',text[:280]+('…' if len(text)>280 else ''),urn])
    return rows[:8]
def fetch_posts():
    token=os.getenv('LINKEDIN_TOKEN')
    author=os.getenv('LINKEDIN_AUTHOR')
    if not token or not author:
        print('LinkedIn feed not configured. Using selected posts.')
        return []
    try:
        if not re.fullmatch(r'urn:li:person:[A-Za-z0-9_-]+',author):raise ValueError()
        params=urllib.parse.urlencode(dict(q='author',author=author,count=25,sortBy='CREATED'))
        request=urllib.request.Request('https://api.linkedin.com/rest/posts?'+params,headers={
          'Authorization':'Bearer '+token,'X-Restli-Protocol-Version':'2.0.0',
          'LinkedIn-Version':os.getenv('LINKEDIN_VERSION') or '202606'})
        with urllib.request.urlopen(request,timeout=20) as r:
            return select_posts(json.load(r)['elements'],author)
    except Exception:
        print('::warning::LinkedIn feed unavailable. Check credentials, scope and API version. Showing selected posts.')
        return []
