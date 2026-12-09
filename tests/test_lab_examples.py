"""Re-run reviewed, local-only snippets from the distributed curriculum.
No network, sudo, AWS, Docker, Terraform, package installs, or real learner data.
Each command runs from a fresh temporary directory with an isolated HOME.
"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
records={r[0]:r for p in (ROOT/'offline/lesson-source').glob('*.json') for r in json.loads(p.read_text())}
notes={}
for p in (ROOT/'aws-devops-study-book/markdown').glob('*-chapter-*.md'):
    parts=re.split(r'^## \d+\.\d+ Day (\d+): .*$',p.read_text(),flags=re.M)
    for k,v in zip(parts[1::2],parts[2::2]): notes[int(k)]=v.split('\n## ')[0]
def block(day,kind='bash'):
    return re.search(r'^\x60\x60\x60'+kind+r'\n([\s\S]*?)\n\x60\x60\x60',notes[day],re.M).group(1)
results={}
def run(day,code,expected,kind='bash',setup=None,extra=None,input_text=None):
    with tempfile.TemporaryDirectory(prefix=f'course-lab-{day}-') as tmp:
        here=Path(tmp)
        env={'PATH':os.environ['PATH'],'HOME':tmp,'LANG':'C.UTF-8','GIT_CONFIG_NOSYSTEM':'1','GIT_CONFIG_GLOBAL':'/dev/null','PYTHONDONTWRITEBYTECODE':'1'}
        if setup:setup(here)
        cmd=['bash','--noprofile','--norc','-c',code] if kind=='bash' else [sys.executable,'-B','-c',code]
        res=subprocess.run(cmd,cwd=here,env=env,input=input_text,text=True,capture_output=True,timeout=30)
        assert res.returncode==0,(day,res.returncode,res.stderr)
        for s in expected:assert s in res.stdout,(day,s,res.stdout)
        if extra:extra(here,res)
    results[day]='PASS local snippet';print('PASS',day)
# Explicitly reviewed allowlist; do not run unreviewed code or any full cloud lab.
for d,expected in [(5,['example-region']),(6,['notes','labs','.practice']),(8,['Review complete','2']),(9,['600','640']),(13,['Found: report test.txt','Missing: absent.txt']),(14,['Report and backup verified'])]:
    run(d,block(d),expected)
run(7,block(7),['today.txt','report-copy.txt','0'],input_text='y\n')
run(15,records[15][5].splitlines()[-1],['192.168.4.64/26','192.168.4.127','64'])
run(22,records[22][5],['demo',"<class 'int'>"])
for d,expected in [(23,['web, api','2']),(24,['42 42','bad None','-1 None']),(43,["('Asha', 250)"]),(44,["('ok',)"]),(45,['Hello, DevOps','Hello, learner']),(46,["'count': 2","'total': 7"]),(47,['input/hello world.txt']),(48,['ALARM']),(58,["['a', 'c', 'a', 'c', 'a', 'c']"]),(59,["'statusCode': 200","sum"]),(66,['i-demo stopped']),(67,["['demo-a', 'demo-b']"]),(68,['2 35']),(69,["['i-demo1']"]),(92,['99.5%']),(93,['r2']),(97,['5.0','2.6'])]:
    code=records[d][5]
    if d==46:code+="\ntry:\n    handler({'values':['bad']},None)\nexcept ValueError:\n    print('invalid rejected')\nelse:\n    raise AssertionError('invalid input accepted')";expected += ['invalid rejected']
    if d==59:code+="\nassert handler({'body':'not json'},None)['statusCode']==400"
    run(d,code,expected,'python')
run(25,records[25][5],[],'python',extra=lambda p,r: (_ for _ in ()).throw(AssertionError('report mismatch')) if (p/'report.txt').read_text()!='Running: 1\n' else None)
run(26,records[26][5],['Add README','Document test'])
run(27,records[27][5],['CONFLICT','Resolve conflict'])
# The delivered lesson corrects the source's historical indentation and labels two files.
def twofiles(p):
    code=block(28,'python')
    a,b=code.split('# test_tool.py',1)
    (p/'tool.py').write_text(a)
    (p/'test_tool.py').write_text(b)
run(28,'python3 -m unittest -v 2>&1',['Ran 2 tests','OK'],setup=twofiles)
for d,expected in [(35,[]),(36,['assets/logo.png','assets/site.css']),(40,['True True False']),(49,['2','10:04 ERROR denied']),(51,['0.2 2.0']),(98, ['backup.txt','restored.txt'])]:run(d,records[d][5],expected)
print('PASS',len(results),'day-specific local examples; full lesson execution not implied')
if len(sys.argv)>1:Path(sys.argv[1]).write_text(json.dumps(results,indent=2)+'\n')
