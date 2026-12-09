"""Static release checks and safe local lab integration; no network/cloud or dependencies.
Optional PDF inspection requires an already installed PyMuPDF (fitz).
"""
import json, re, subprocess, sys, threading, http.server, functools, urllib.request, urllib.error
from pathlib import Path
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
def load(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))
def jsdata(path,prefix):return json.loads((ROOT/path).read_text().removeprefix(prefix).rstrip().removesuffix(';'))
def check(name,condition):
    if not condition:raise AssertionError(name)
    print('PASS',name)
course=jsdata('offline/course-data.js','const COURSE = ')
quiz=load('offline/quizzes.json')
road=load('aws-devops-study-book/data/roadmap.json')
manifest=jsdata('offline/pdf-manifest.js','window.VERIFIED_PDFS = ')
check('112 unique ordered days and 16 weeks',list(map(int,course['content']))==list(range(1,113)) and [w['number'] for w in course['weeks']]==list(range(1,17)) and all(len(w['lessons'])==7 for w in course['weeks']))
check('21 written chapters partition all days',len(road['chapters'])==21 and [d for c in road['chapters'] for d in range(c['from'],c['to']+1)]==list(range(1,113)) and all(c['status']=='written' for c in road['chapters']))
check('mapping order and lesson headings',len(re.findall(r'^\| \d+ \| O\d+ ',(ROOT/'CURRICULUM_MAPPING.md').read_text(),re.M))==112 and [l[0] for w in course['weeks'] for l in w['lessons']]==road['days'])
check('224 questions with distinct choices and valid answer keys',set(quiz)==set(course['content']) and sum(map(len,quiz.values()))==224 and all(len(q)==2 and all(x['q'].strip() and x['explanation'].strip() and len(set(x['choices']))==len(x['choices']) and 0<=x['correct']<len(x['choices']) for x in q) for q in quiz.values()) and course['quiz']==quiz)
class Links(HTMLParser):
    def __init__(self):super().__init__();self.links=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        for k in ('href','src'):
            if k in a:self.links.append(a[k])
from urllib.parse import urlsplit,unquote
urls=set()
for rel,html in [('Study-Hub.html',''.join(course['content'].values())+course['resources']+''.join(p['guide'] for p in course['projects']))]+[(str(x.relative_to(ROOT)),x.read_text()) for x in [ROOT/'index.html',ROOT/'Study-Hub.html',ROOT/'docs/practice-companion.html',*sorted((ROOT/'study-packs').glob('*.html'))]]:
    parser=Links();parser.feed(html)
    for u in parser.links:
        parsed=urlsplit(u)
        if parsed.scheme=='https':urls.add(u)
        if not parsed.scheme and not parsed.netloc and parsed.path and not parsed.path.startswith('/'):
            path=(ROOT/rel).parent/unquote(parsed.path)
            assert path.exists(),(rel,u)
check('local HTML assets and links',True)
check('manifest contains exactly 38 current PDFs',len(manifest)==38 and len({p['path'] for p in manifest})==38 and all((ROOT/p['path']).is_file() for p in manifest))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
try:
    paths=['','index.html','favicon.ico','landing.css','Study-Hub.html','offline/course-data.js','offline/pdf-manifest.js','offline/theme.css','docs/practice-companion.html','docs/companion.css']+[p['path'] for p in manifest]
    for name in paths:
        with urllib.request.urlopen(f'http://127.0.0.1:{srv.server_port}/'+name,timeout=5) as response:
            assert response.status==200 and response.read()==(ROOT/(name or 'index.html')).read_bytes(),name
    check(f'{len(paths)} static HTTP paths delivered exact bytes',True)
finally:srv.shutdown();srv.server_close()
for p in ['container-app','inventory']:
    subprocess.run([sys.executable,'-B','-m','unittest','-v'],cwd=ROOT/'projects'/p,check=True)
check('7 portfolio Python unit tests',True)
sys.path.insert(0,str(ROOT/'projects/container-app'));from app import Handler
sys.path.insert(0,str(ROOT/'projects/capstone'));from check_health import check as health
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
try:
    assert health(base+'/health')=='Healthy: status ok'
    with urllib.request.urlopen(base+'/') as f:assert f.status==200
    try:urllib.request.urlopen(base+'/missing');raise AssertionError('404 expected')
    except urllib.error.HTTPError as e:assert e.code==404
finally:server.shutdown();server.server_close()
try:health(base+'/health');raise AssertionError('stopped service must fail')
except urllib.error.URLError:pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
try:assert health(f'http://127.0.0.1:{server.server_port}/health')=='Healthy: status ok'
finally:server.shutdown();server.server_close()
check('local capstone health/404/failure/recovery',True)
try:import fitz
except ImportError:print('NOT TESTED PDF inspection: optional PyMuPDF not installed');sys.exit(0)
for item in manifest:
    path=ROOT/item['path'];name=path.stem
    with fitz.open(path) as pdf:
        pages=[p.get_text() for p in pdf]
        headings=[int(m.group(1)) for t in pages if (m:=re.match(r'Day\s+(\d+):',t))]
        if name=='complete-study-book':expected=list(range(1,113));assert len(pdf)==275
        elif name.startswith('week-'):
            w=int(name[-2:]);expected=list(range((w-1)*7+1,w*7+1))
        else:
            c=road['chapters'][int(name[-2:])-1];expected=list(range(c['from'],c['to']+1))
        assert headings==expected,(name,headings,expected)
        assert all(f'{i} / {len(pdf)}' in t and len(t.strip())>40 for i,t in enumerate(pages,1)),name
        assert 'Practice assessment' in '\n'.join(pages) and 'Answers and explanations' in '\n'.join(pages),name
        print(f'PASS {name}: {len(pdf)} pages, {len(headings)} lesson starts, numbered pages, answer section')
with fitz.open(ROOT/'aws-devops-study-book/pdf/AWS-DevOps-Study-Book.pdf') as p:check('historical 54-page edition preserved',len(p)==54)
