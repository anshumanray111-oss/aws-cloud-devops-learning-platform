"""Render the authored day records to chapter Markdown and question bank."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
BOOK=ROOT/"aws-devops-study-book"
SOURCE=ROOT/"offline"/"lesson-source"
road=json.loads((BOOK/"data"/"roadmap.json").read_text(encoding="utf-8"))
records={}
for f in sorted(SOURCE.glob("week-*.json")):
    for row in json.loads(f.read_text(encoding="utf-8-sig")):
        assert len(row)==11, (f,row[0])
        day=row[0]
        assert day not in records
        records[day]=row
assert sorted(records)==list(range(15,113))
quiz_path=ROOT/"offline"/"quizzes.json"
quiz=json.loads(quiz_path.read_text(encoding="utf-8"))
# Keep the original Day 1-14 bank from Checkpoint 1.
for d,row in records.items():
    _,objective,theory,example,practice,code,expected,trouble,url,*questions=row
    assert all((objective,theory,example,practice,expected,trouble,url))
    assert url.startswith("https://")
    quiz[str(d)]=[]
    for i,(q,right,wrong1,wrong2,explanation) in enumerate(questions):
        options=[right,wrong1,wrong2]
        shift=(d+i)%3
        options=options[shift:]+options[:shift]
        quiz[str(d)].append({"q":q.strip(),"choices":[c.strip() for c in options],"correct":options.index(right),"explanation":explanation})
assert sorted(map(int,quiz))==list(range(1,113))
quiz_path.write_text(json.dumps(quiz,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
for chapter in road["chapters"][4:]:
    n=chapter["n"]
    parts=[f"# Chapter {n}: {chapter['title']}",f"Days {chapter['from']}–{chapter['to']} · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice."]
    for d in range(chapter["from"],chapter["to"]+1):
        _,objective,theory,example,practice,code,expected,trouble,url,*questions=records[d]
        if d==28:
            code=code.replace("\n def","\ndef").replace("\n     return","\n    return")
            expected="Two tests pass. Save the two labeled code sections in separate files."
        parts.extend([f"## {n}.{d-chapter['from']+1} Day {d}: {road['days'][d-1]}",
            "### Learning objectives",objective,"### Concepts",theory,"### Real-world example",example,
            "### One-hour study plan","15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.",
            "### Practical exercise",practice])
        if code:
            kind="text"
            if d in [22,23,24,25,28,43,44,45,46,47,48,58,59,67,68,69,92,93,97]:
                kind="python"
            parts.append(chr(96)*3+kind+"\n"+code+"\n"+chr(96)*3)
        parts.extend(["### Expected result",expected,"### Troubleshooting and cleanup",trouble])
        if 29<=d<=70 or d in (82,83,84,88,90,95,97,101,103,105):
            parts.append("> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.")
        parts.extend(["### Free resource",f"[Official or free reference]({url})",
            "### Revision",questions[0][0],questions[1][0],"Take the interactive daily quiz and explicitly save your own study record."])
    path=BOOK/"markdown"/f"{n:02d}-chapter-{n:02d}.md"
    path.write_text("\n\n".join(parts)+"\n",encoding="utf-8")
print("Authored",len(records),"additional days; total question bank:",sum(map(len,quiz.values())))
