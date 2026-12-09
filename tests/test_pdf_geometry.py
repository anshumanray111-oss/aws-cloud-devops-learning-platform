"""Checks page geometry and text presence in every current PDF page.
This is not a human visual review of every page or browser download test."""
import fitz
from pathlib import Path
root=Path(__file__).resolve().parents[1]
pages=0
for path in sorted((root/'study-packs').glob('*.pdf')):
    with fitz.open(path) as doc:
        for page in doc:
            pages+=1
            spans=[s for b in page.get_text('dict')['blocks'] if 'lines' in b for l in b['lines'] for s in l['spans'] if s['text'].strip()]
            assert spans,(path,page.number,'no text')
            for s in spans:
                x0,y0,x1,y1=s['bbox'];assert x0>=-1 and y0>=-1 and x1<=page.rect.width+1 and y1<=page.rect.height+1,(path,page.number,'off-page text')
assert pages==868,pages
print('PASS 868 pages: text present and all extracted text spans within page bounds')
