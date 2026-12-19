"""Build a static PubMed index and map owner-provided images by PMID."""
import hashlib, json, time, re, os, sys, urllib.parse, urllib.request, datetime
from pathlib import Path
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parent
dist=root/'dist'
def get(api,**params):
    params.update(tool='averna_portfolio',email='alberto.averna@insel.ch',db='pubmed')
    url='https://eutils.ncbi.nlm.nih.gov/entrez/eutils/'+api+'.fcgi?'+urllib.parse.urlencode(params)
    for attempt in range(4):
        time.sleep(.45+attempt**2)
        try:
            with urllib.request.urlopen(url,timeout=40) as r:return r.read()
        except OSError:
            if attempt==3:raise
def txt(el,path):
    x=el.find(path)
    return ' '.join(''.join(x.itertext()).split()) if x is not None else ''
def parse(xml):
    for mc in ET.fromstring(xml).findall('PubmedArticle/MedlineCitation'):
        a=mc.find('Article')
        if a is None:continue
        id=int(txt(mc,'PMID'))
        year=txt(a,'Journal/JournalIssue/PubDate/Year') or txt(a,'ArticleDate/Year') or txt(a,'Journal/JournalIssue/PubDate/MedlineDate')
        y=re.search(r'\d{4}',year)
        authors=[]
        for person in a.findall('AuthorList/Author'):
            authors.append((txt(person,'LastName')+' '+txt(person,'Initials')).strip() or txt(person,'CollectiveName'))
        title=txt(a,'ArticleTitle').rstrip('.')
        if title and y:
            date=y[0]
            source='Journal/JournalIssue/PubDate/'
            if not txt(a,source+'Month') and txt(a,'ArticleDate/Year')==date:source='ArticleDate/'
            month=txt(a,source+'Month')[:3]
            months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
            if month in months:month=str(months.index(month)+1)
            if month.isdigit():
                date+='-'+month.zfill(2)
                day=txt(a,source+'Day')
                if day.isdigit():date+='-'+day.zfill(2)
            yield [id,int(y[0]),txt(a,'Journal/ISOAbbreviation') or txt(a,'Journal/Title'),title,', '.join(filter(bool,authors)),date]
def fetch():
    cfg=json.loads((root/'pubmed.json').read_text())
    result=json.loads(get('esearch',term=cfg['query'],retmax=5000,retmode='json',sort='pub date'))['esearchresult']
    if len(result['idlist'])!=int(result['count']) or not result['idlist']:raise ValueError('Incomplete PubMed search')
    ids=sorted((set(map(int,result['idlist']))|set(cfg['include']))-set(cfg['exclude']))
    rows={}
    for i in range(0,len(ids),100):
        for row in parse(get('efetch',id=','.join(map(str,ids[i:i+100])),retmode='xml')):
            rows[row[0]]=row
    if set(rows)!=set(ids):raise ValueError('Incomplete PubMed metadata. Previous deployment retained.')
    return sorted(rows.values(),key=lambda r:(r[-1],r[0]),reverse=True)
from linkedin import fetch_posts
def build(rows):
    src=(dist/'data.js').read_text()
    (dist/'publications.js').write_text('const papers='+json.dumps(rows,ensure_ascii=False,indent=2)+';\n')
    src=src.split('const figures=')[0]
    src=src.replace('const linkedinPosts=[];', 'const linkedinPosts='+json.dumps(fetch_posts())+';')
    figures={}
    credits=json.loads((root/'methods.json').read_text())
    for path in sorted((dist/'figures').iterdir()):
        if path.suffix.lower() in ['.png','.jpg','.jpeg','.webp'] and path.stem.isdigit():
            if path.stem in figures:raise ValueError('Duplicate figure '+path.stem)
            original=credits.get(path.stem)
            if original and original['sha']==hashlib.sha256(path.read_bytes()).hexdigest():
                figures[path.stem]={k:v for k,v in original.items() if k!='sha'}
                continue
            alt=path.with_suffix('.txt')
            figures[path.stem]={'src':'figures/'+path.name,'alt':alt.read_text().strip() if alt.exists() else 'Illustration for PMID '+path.stem}
    src+='const figures='+json.dumps(figures)+';\n'
    src=src.replace("preview:true","preview:false")
    endpoint=os.getenv('CONTACT_ENDPOINT','')
    if endpoint:
        if urllib.parse.urlsplit(endpoint).scheme!='https':raise ValueError('Expected HTTPS contact form URL')
        src=src.replace("endpoint:''",'endpoint:'+json.dumps(endpoint))
    snapshot = dist/'openalex.json'
    if snapshot.exists():
        from openalex import validate
        src+='const openAlexStats='+json.dumps(validate(json.loads(snapshot.read_text())))+';\n'
    (dist/'data.js').write_text(src)
    # Give changed assets a fresh URL, even for returning visitors.
    index=dist/'index.html'
    html=index.read_text()
    for asset in ('profile.js','data.js','publications.js','app.js','style.css'):
        version=hashlib.sha256((dist/asset).read_bytes()).hexdigest()[:12]
        html=re.sub('"'+re.escape(asset)+r'(?:\?v=[a-f0-9]+)?"','"'+asset+'?v='+version+'"',html)
    import subprocess
    subprocess.run(['node',str(root/'build.cjs')],input=html,text=True,check=True)
    print(len(rows),'papers,',len(figures),'figures')
if __name__=='__main__':build(fetch())
