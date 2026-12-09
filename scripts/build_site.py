"""Create a publishable static-only site, without installing packages or publishing.
Usage: python -B scripts/build_site.py [new-output-directory]
Refuses to overwrite existing directories. Source project remains unchanged.
"""
from pathlib import Path
import shutil, sys
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/'dist'
if out.exists():raise SystemExit('Output already exists. Choose a NEW directory; no files overwritten.')
if out==root or root in out.parents and out.parent!=root:raise SystemExit('Choose a new top-level output directory or a directory outside source tree.')
out.mkdir(parents=True)
files=['index.html','favicon.ico','landing.css','Study-Hub.html','offline/course-data.js','offline/pdf-manifest.js','offline/theme.css','docs/practice-companion.html','docs/companion.css']
files += [str(p.relative_to(root)) for p in (root/'study-packs').glob('*.pdf')]
files += [str(p.relative_to(root)) for p in (root/'study-packs').glob('*.html')]
files += [str(p.relative_to(root)) for p in (root/'aws-devops-study-book/diagrams').glob('*.svg')]
# The historical PDF is kept under its original path, not advertised as current.
files += ['aws-devops-study-book/pdf/AWS-DevOps-Study-Book.pdf']
# Public course project examples: allow known learning source files, exclude private/generated files.
for p in (root/'projects').rglob('*'):
    if p.is_file() and p.name in {'README.md','EVIDENCE_TEMPLATE.md','app.py','test_app.py','compose.yaml','Dockerfile','.dockerignore','ci.yml','inventory.py','test_inventory.py','sample.json','index.html','style.css','main.tf','variables.tf','check_health.py'}:
        files.append(str(p.relative_to(root)))
for name in files:
    dst=out/name;dst.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/name,dst)
(out/'.nojekyll').touch()
print(f'Prepared {len(files)+1} static files in {out}. Nothing published.')
