import json,re
from html import escape
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT / "aws-devops-study-book"
OFFLINE = ROOT / "offline"
def read(path): return path.read_text(encoding="utf-8-sig")
def write(path, content): path.write_text(content,encoding="utf-8")
def inline(s,prefix=""):
    saved=[]
    def keep(h):
        saved.append(h)
        return f"\x00{len(saved)-1}\x00"
    def link(m):
        image,label,url=m.groups()
        if image and url.startswith("../diagrams/") and (BOOK/"diagrams"/Path(url).name).is_file():
            return keep(f'<figure><img src="{prefix}aws-devops-study-book/diagrams/{escape(Path(url).name,quote=True)}" alt="{escape(label,quote=True)}"><figcaption>{escape(label)}</figcaption></figure>')
        if not image and url.startswith("https://"):
            return keep(f'<a href="{escape(url,quote=True)}" target="_blank" rel="noopener noreferrer">{escape(label)}</a>')
        return m.group()
    s=re.sub(r'(!?)\[([^\]]+)\]\(([^)\s]+)\)',link,s)
    s=re.sub(r'<(https://[^>\s]+)>',lambda m:keep(f'<a href="{escape(m[1],quote=True)}" target="_blank" rel="noopener noreferrer">{escape(m[1])}</a>'),s)
    tick=chr(96)
    s=re.sub(tick+"([^"+tick+"]+)"+tick,lambda m:keep("<code>"+escape(m[1])+"</code>"),s)
    s=escape(s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<!\*)\*([^*\n]+)\*(?!\*)',r'<em>\1</em>',s)
    return re.sub(r'\x00(\d+)\x00',lambda m:saved[int(m[1])],s)
def render(md,prefix=""):
    lines=md.splitlines(); out=[]; i=0
    while i<len(lines):
        l=lines[i]
        if not l.strip(): i+=1; continue
        if l.startswith(chr(96)*3):
            code=[]; i+=1
            while i<len(lines) and not lines[i].startswith(chr(96)*3):
                code.append(lines[i]); i+=1
            out.append("<pre><code>"+escape("\n".join(code))+"</code></pre>"); i+=1; continue
        m=re.match(r'^(#{1,6}) (.+)',l)
        if m:
            level=max(2,len(m[1]))
            out.append(f'<h{level}>{inline(m[2],prefix)}</h{level}>'); i+=1; continue
        if l.startswith("|") and i+1<len(lines) and re.match(r'^\|\s*[-:]+',lines[i+1]):
            rows=[l]; i+=2
            while i<len(lines) and lines[i].startswith("|"): rows.append(lines[i]); i+=1
            parts=[]
            for n,row in enumerate(rows):
                tag="th" if n==0 else "td"
                parts.append("<tr>"+"".join(f'<{tag}>{inline(c.strip(),prefix)}</{tag}>' for c in row.strip().strip("|").split("|"))+"</tr>")
            out.append('<div class="table-wrap"><table><thead>'+parts[0]+'</thead><tbody>'+"".join(parts[1:])+"</tbody></table></div>"); continue
        m=re.match(r'^\s*([-*]|\d+\.) (.+)',l)
        if m:
            tag="ol" if m[1][-1]=="." else "ul"; items=[]
            while i<len(lines):
                m=re.match(r'^\s*([-*]|\d+\.) (.+)',lines[i])
                if not m or ("ol" if m[1][-1]=="." else "ul")!=tag: break
                items.append("<li>"+inline(m[2],prefix)+"</li>"); i+=1
            out.append(f"<{tag}>"+"".join(items)+f"</{tag}>"); continue
        if l.startswith("> "): out.append("<blockquote>"+inline(l[2:],prefix)+"</blockquote>")
        elif l.strip()=="---": out.append("<hr>")
        elif l.startswith("!["): out.append(inline(l,prefix))
        else: out.append("<p>"+inline(l,prefix)+"</p>")
        i+=1
    return "\n".join(out)
def build():
    road_path=BOOK/"data/roadmap.json"
    road=json.loads(read(road_path))
    chapters={}; notes={}; chapter_days={}
    for f in sorted((BOOK/"markdown").glob("*-chapter-*.md")):
        n=int(f.name.split("-")[0]); raw=read(f); chapters[n]=raw
        for h in re.finditer(r'^## \d+\.\d+ Day (\d+): [^\n]+$',raw,re.M):
            stop=re.search(r'^## ',raw[h.end():],re.M); end=h.end()+stop.start() if stop else len(raw)
            day=int(h[1]); body=raw[h.end():end].strip()
            if day==1: body="**Setup note:** If Ubuntu is not ready, use a Windows folder for your notes and return to the shell activity after Day 4.\n\n"+body
            if day==2: body="**Cost safety:** Check current account eligibility and pricing. AWS budget notifications may arrive after charges. No cloud deployment is required today.\n\n"+body
            if day==4: body="**If Ubuntu is missing:** Follow the [official WSL installation guide](https://learn.microsoft.com/en-us/windows/wsl/install) from Windows before verifying.\n\n"+body
            assert day not in notes
            notes[day]=body; chapter_days[day]=n
    assert sorted(notes)==list(range(1,113))
    mapping=read(ROOT/"CURRICULUM_MAPPING.md")
    heads=re.findall(r'^### Week (\d+) . ([^\n]+)\n\n\*\*Prerequisites\.\*\* ([^\n]+)\n\n\*\*Weekly outcome\.\*\* ([^\n]+)',mapping,re.M)
    rows=re.findall(r'^\| (\d+) \| O\d+ ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$',mapping,re.M)
    assert len(rows)==112 and len(heads)==16
    hub=read(OFFLINE/"hub-template.html")
    focus=re.findall(r'^\s*\["([^"]+)", "([^"]+)"\]',hub.split("const weeks =")[1].split("const lessons =")[0],re.M)
    assert len(focus)==112
    weeks=[]
    for n,title,pre,outcome in heads:
        w=int(n); data=[]
        for ds,original,h,status,detail in rows[(w-1)*7:w*7]:
            day=int(ds); assert road["days"][day-1]==original.strip()
            matches=[int(x) for x in re.findall(r'\bH(\d+) ',h)]
            desc=detail.strip()
            if desc=="Retain original scope.": desc=focus[matches[0]-1][1] if matches else "Study "+original.strip()+" and apply the weekly outcome."
            data.append([original.strip(),desc])
        weeks.append({"number":w,"month":1 if w<=4 else 2 if w<=9 else 3 if w<=13 else 4,"title":title,"outcome":outcome,"prerequisites":pre,"lessons":data})
    for c in road["chapters"]:
        c["status"]="written" if all(d in notes for d in range(c["from"],c["to"]+1)) else "planned"
    write(road_path,json.dumps(road,indent=2,ensure_ascii=False)+"\n")
    quiz=json.loads(read(OFFLINE/"quizzes.json"))
    payload={"weeks":weeks,"content":{k:render(v) for k,v in notes.items()},"chapterOfDay":chapter_days,"chapters":road["chapters"],"quiz":quiz,"assessment":render("## 1.6 "+chapters[1].split("## 1.6 ",1)[1]),"resources":render(read(BOOK/"markdown/92-appendix-c-free-resources.md"))}
    assert sorted(map(int,quiz))==list(range(1,113))
    assert all(len(q)==2 and all(0<=item["correct"]<len(item["choices"]) for item in q) for q in quiz.values())
    projects=[("static-site",53,"Static website hosting"),("container-app",77,"Containerized application and CI/CD"),("terraform-local",78,"Terraform infrastructure automation"),("terraform-aws-design",83,"Optional AWS VPC extension"),("inventory",70,"Read-only inventory automation"),("capstone",99,"Integrated DevOps capstone")]
    payload["projects"]=[{"folder":folder,"day":day,"title":title,"guide":render(read(ROOT/"projects"/folder/"README.md"))} for folder,day,title in projects]
    refs=[]
    for f in sorted((OFFLINE/"lesson-source").glob("week-*.json")):
        for row in json.loads(read(f)):
            refs.append(f'<li>Day {row[0]} — {escape(road["days"][row[0]-1])}: <a href="{escape(row[8],quote=True)}" target="_blank" rel="noopener noreferrer">Reference</a></li>')
    payload["resources"]+="<h2>Daily references</h2><ol>"+"".join(refs)+"</ol><p>Documentation is free to read; cloud usage, exams and some training labs may cost money.</p>"
    write(OFFLINE/"course-data.js","const COURSE = "+json.dumps(payload,ensure_ascii=False)+";\n")
    hub=hub.replace('<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>','<script src="offline/course-data.js"></script><script src="offline/pdf-manifest.js"></script>').replace('</style>','</style>\n<link rel="stylesheet" href="offline/theme.css">',1)
    hub=hub[:hub.index("const weeks =")]+"const weeks = COURSE.weeks;\n    "+hub[hub.index("const lessons ="):]
    for label,view in {"Study book":"book","Daily tracker":"progress","Quizzes":"quizzes","Practical labs":"labs","Portfolio projects":"projects","Notes":"notes","PDF library":"pdf"}.items():
        hub=re.sub(r'disabled aria-label="'+re.escape(label)+r', planned for [^"]+"',f'data-view="{view}"',hub)
    hub=re.sub(r'<span class="nav-stage">[^<]+</span>','',hub)
    hub=hub.replace("Stage 1 - curriculum foundation","Complete study edition - 112 written lessons").replace("Stage 1 / Complete daily mapping","112-day curriculum")
    hub=hub.replace("Search or filter the full 16-week curriculum. Selecting a day shows its mapped focus and weekly outcome. This stage defines what you will learn; complete chapter lessons and practice activities are written in Stage 2.","Find lessons by topic or phase. Open the study reader, labs and assessments.")
    hub=hub.replace("No completion state exists in this Stage 1 build.","Learning progress is recorded through explicit input.").replace("Progress is intentionally not recorded in Stage 1.","Learning status is recorded in your progress tracker.")
    # Keep existing search, selection, responsive sidebar and roadmap.
    for first,last in [("function renderOverview","function renderRoadmap"),("function renderLessonPanel","function renderCurriculum")]:
        hub=hub[:hub.index(first)]+hub[hub.index(last):]
    hub=hub.replace('data-search="${lesson.title.toLowerCase()} ${lesson.focus.toLowerCase()}"','data-search="${esc((lesson.title+\' \'+lesson.focus).toLowerCase())}"')
    hub=hub.replace('${item[0]}</span><span class="lesson-focus">${item[1]}','${esc(item[0])}</span><span class="lesson-focus">${esc(item[1])} · ${COURSE.content[day] ? statusLabel(day) : "Planned"}')
    hub=hub.replace('const labels = { overview: "Overview", roadmap: "Roadmap", curriculum: "Curriculum" };',"const labels = {overview:'Dashboard',roadmap:'Roadmap',curriculum:'Curriculum',study:'Lesson',book:'Study book',progress:'Progress',quizzes:'Quizzes',labs:'Labs',projects:'Projects',notes:'Notes',pdf:'PDF library',resources:'Resources'};")
    hub=hub.replace("else viewContainer.innerHTML = renderOverview();",'else if (view === "overview") viewContainer.innerHTML = renderOverview();\n      else viewContainer.innerHTML = renderExtraView(view);')
    hub=hub.replace("const curriculumValidation = validateCurriculum();",read(OFFLINE/"features.js")+"\nconst curriculumValidation = validateCurriculum();")
    hub=hub.replace('<span class="topbar-stage-mark">01</span>','').replace('<span class="nav-label">Overview</span>','<span class="nav-label">Dashboard</span>')
    hub=hub.replace('<p class="nav-heading">Reference</p>','<p class="nav-heading">Reference</p><button class="nav-link" data-view="resources" type="button">Free resources</button>')
    write(ROOT/"Study-Hub.html",hub)
    print("Generated:",len(notes),"authored lessons,",len(rows),"mapped days")
    packs=ROOT/"study-packs"; packs.mkdir(exist_ok=True)
    css="""@page{size:A4;margin:17mm 15mm}body{font:10.5pt/1.5 'Segoe UI',sans-serif;color:#17243a}h1{font-size:24pt;color:#124c60}h2{font-size:17pt;color:#124c60;break-after:avoid}h3,h4{break-after:avoid}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f1f5f9;padding:10px;border-left:3px solid #0e7490;font:9pt/1.4 Consolas,monospace}code{overflow-wrap:anywhere}table{border-collapse:collapse;width:100%;font-size:9pt}td,th{border:1px solid #cad5e1;padding:5px;vertical-align:top}th{background:#e4edf3}tr{break-inside:avoid}figure{margin:12px 0;break-inside:avoid}img{max-width:100%;max-height:190mm}blockquote{margin-left:0;border-left:3px solid #0e7490;padding-left:10px}a{color:#075985;overflow-wrap:anywhere}article{break-before:page}li{margin-bottom:3px}.cover{break-after:page}.cover h1{font-size:38pt;margin-top:40mm}.cover p{font-size:13pt}"""
    def pack(name,title,days):
        days=list(days)
        toc="".join(f"<li>Day {d} - {escape(road['days'][d-1])}</li>" for d in days)
        body="".join(f"<article><h2>Day {d}: {escape(road['days'][d-1])}</h2>{render(notes[d],'../')}</article>" for d in days)
        questions=[(d,q) for d in days for q in quiz[str(d)]]
        review="".join(f"<li>Day {d}: {escape(q['q'])}<ol type='A'>"+"".join(f"<li>{escape(c)}</li>" for c in q["choices"])+"</ol></li>" for d,q in questions)
        answers="".join(f"<li>{escape(q['choices'][q['correct']])} - {escape(q['explanation'])}</li>" for d,q in questions)
        supplemental=""
        if name in ("chapter-01","complete-study-book"):
            supplemental="<article>"+render("## 1.6 "+chapters[1].split("## 1.6 ",1)[1],"../")+"</article>"
        if name=="complete-study-book":
            for f in sorted((BOOK/"markdown").glob("9[0-3]-*.md")): supplemental+="<article>"+render(read(f),"../")+"</article>"
            for folder,_,_ in projects: supplemental+="<article>"+render(read(ROOT/"projects"/folder/"README.md"),"../")+"</article>"
        write(packs/f"{name}.html",f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{escape(title)}</title><style>{css}</style><body><section class="cover"><p>AWS CLOUD + DEVOPS STUDY HUB</p><h1>{escape(title)}</h1><p>Local practice - Beginner edition</p><p>Practice assessment and answer explanations follow the lessons.</p></section><section><h2>Contents</h2><ul>{toc}</ul></section>{body}<article><h2>Practice assessment</h2><ol>{review}</ol><h2>Answers and explanations</h2><ol>{answers}</ol></article>{supplemental}</body></html>')
    for w in weeks:
        n=w["number"]
        pack(f"week-{n:02d}",f"Week {n}: {w['title']}",range((n-1)*7+1,n*7+1))
    for c in road["chapters"]:
        n=c["n"];pack(f"chapter-{n:02d}",f"Chapter {n}: {c['title']}",range(c["from"],c["to"]+1))
    pack("complete-study-book","AWS Cloud and DevOps - Complete 112-day study book",range(1,113))
if __name__=="__main__": build()
