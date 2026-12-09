"""Optional real-browser release gate. Requires an existing Chromium executable and Playwright.
Run: python -B tests/browser_qa.py [absolute chromium executable]
Uses isolated temporary profile and synthetic progress, never existing learner data.
"""
import sys, os, tempfile, threading, functools, http.server, json, subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
exe=sys.argv[1] if len(sys.argv)>1 else '/usr/lib/chromium/chromium'
if not (os.path.isfile(exe) and os.access(exe,os.X_OK)):
    print('NOT TESTED: browser executable unavailable');sys.exit(2)
try:from playwright.sync_api import sync_playwright
except ImportError:print('NOT TESTED: Playwright unavailable');sys.exit(2)
server_errors=[]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,fmt,*args):
        if len(args)>=2 and str(args[1]).startswith(('4','5')):
            server_errors.append('HTTP '+str(args[1])+' '+str(args[0]))
site_temp=tempfile.TemporaryDirectory()
site=Path(site_temp.name)/'site'
subprocess.run([sys.executable,'-B',str(ROOT/'scripts/build_site.py'),str(site)],check=True)
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(site)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
errors=[]
shots=ROOT/'test-results'/'browser'
shots.mkdir(parents=True,exist_ok=True)
try:
 with tempfile.TemporaryDirectory() as profile, sync_playwright() as p:
    def context():return p.chromium.launch_persistent_context(profile,executable_path=exe,headless=True,accept_downloads=True,viewport={'width':1440,'height':900},reduced_motion='reduce')
    def watch(page):
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda m:errors.append(f'{m.text} at {m.location}') if m.type=='error' else None)
        page.on('response',lambda r:errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 else None)
    c=context();page=c.pages[0];watch(page)
    c.on('page',watch)
    page.goto(url);page.screenshot(path=str(shots/'landing-desktop.png'));page.get_by_role('link',name='Start learning →').click();page.wait_for_selector('.week-card');page.screenshot(path=str(shots/'hub-desktop.png'))
    assert page.evaluate('totals().done===0&&lessons.length===112')
    def nav(view):
        page.locator(f'#sidebar [data-view="{view}"]').click()
    # Test ordinary single-file user downloads. Chrome limits rapid repeated downloads
    # from one tab, so exercise each link in a fresh tab with default browser settings.
    page.evaluate('setView("pdf")')
    assert page.locator('.download-link').count()==38
    paths=page.locator('.download-link').evaluate_all("(links)=>links.map(a=>a.getAttribute('href'))")
    for i,path in enumerate(paths,1):
        download_page=c.new_page()
        try:
            download_page.goto(url+'Study-Hub.html')
            download_page.locator('#sidebar [data-view="pdf"]').click()
            link=download_page.locator(f'.download-link[href="{path}"]')
            expected=(site/path).read_bytes()
            print(f"Download {i}/38: {path}",flush=True)
            with download_page.expect_download(timeout=15000) as dl:
                link.click()
            assert Path(dl.value.path()).read_bytes()==expected and expected.startswith(b'%PDF')
        finally:
            download_page.close()
    print('PASS 38 exact-byte browser downloads',flush=True)
    layout_failures=[]
    for width in [320,390,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':900})
        for view in ['overview','roadmap','curriculum','book','progress','quizzes','labs','projects','notes','pdf','resources']:
            page.evaluate('(v)=>setView(v)',view)
            if not page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'):
                page.screenshot(path=str(shots/f'overflow-{width}-{view}.png'))
                details=page.evaluate("""() => [...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,20).map(el=>({tag:el.tagName,cls:el.className,width:Math.round(el.getBoundingClientRect().width),right:Math.round(el.getBoundingClientRect().right)}))""")
                layout_failures.append((width,view,details))
        page.evaluate('openStudy(112)')
        if not page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'):
            page.screenshot(path=str(shots/f'overflow-{width}-lesson.png'))
            layout_failures.append((width,'lesson',page.evaluate('document.documentElement.scrollWidth')))
    assert not layout_failures,layout_failures
    page.set_viewport_size({'width':390,'height':844});page.evaluate('setView("overview")');page.screenshot(path=str(shots/'hub-mobile.png'));page.click('#mobile-menu-button');assert page.locator('#sidebar').evaluate("(el)=>el.classList.contains('is-open')");page.keyboard.press('Escape')
    page.set_viewport_size({'width':1440,'height':900})
    print('PASS five viewport widths and mobile menu',flush=True)
    nav("curriculum")
    page.locator('[data-action="expand-weeks"]').click()
    assert page.locator('.lesson-row').count()==112
    page.locator('.lesson-row').first.click()
    page.locator('.lesson-panel [data-study="1"]').click()
    for day in range(1,113):
        assert page.locator('.article').count()==1 and page.locator('.article').inner_text()
        assert page.locator('.reader-head .pill').inner_text()==f'Day {day} · Week {(day-1)//7+1}'
        if day<112:page.locator(f'.reader-actions [data-study="{day+1}"]').click()
    assert page.locator('.reader-actions [data-study="113"]').count()==0
    assert page.evaluate('totals().done===0')
    print('PASS all 112 reader navigation steps',flush=True)
    chapter_starts=page.evaluate('COURSE.chapters.map(c=>c.from)')
    for start in chapter_starts:
        nav("book")
        page.locator(f'[data-study="{start}"]').click()
        assert page.locator('.reader-head .pill').inner_text().startswith(f'Day {start} ·')
    print('PASS all 21 chapter links',flush=True)
    nav("projects")
    for folder in page.evaluate('COURSE.projects.map(p=>p.folder)'):
        page.locator(f'[data-project="{folder}"]').click()
        assert page.locator('#project-guide article').inner_text()
    nav("labs")
    assert page.locator('[data-study]').count()>=112
    nav("curriculum")
    page.fill('#curriculum-search','terraform')
    assert 0<page.locator('.lesson-row:not([hidden])').count()<112
    page.fill('#curriculum-search','no-such-topic-qa-123')
    assert page.locator('#empty-search').is_visible()
    page.fill('#curriculum-search','')
    for month in range(1,5):
        page.select_option('#month-filter',str(month))
        assert page.locator('.lesson-row:not([hidden])').count()==[28,35,28,21][month-1]
    page.select_option('#month-filter','all')
    assert page.locator('.lesson-row:not([hidden])').count()==112
    page.locator('[data-action="expand-weeks"]').click()
    page.locator('.lesson-row').first.click()
    page.locator('.lesson-panel [data-study="1"]').click()
    page.screenshot(path=str(shots/'lesson-desktop.png'))
    page.select_option('#day-status','completed')
    page.fill('#day-minutes','45')
    page.fill('#day-notes','QA <img>')
    page.check('#day-lab')
    page.click('[data-save-day]')
    page.reload()
    assert page.evaluate('totals().done===1&&totals().minutes===45&&totals().labs===1')
    nav("quizzes")
    def submit_quiz(quiz_id, wrong_first=False):
        page.locator(f'[data-quiz="{quiz_id}"]').click()
        questions=page.evaluate('quizQuestions(activeQuiz)')
        before=page.evaluate('progress.attempts.length')
        for i,q in enumerate(questions):
            answer=(q['correct']+1)%len(q['choices']) if wrong_first and i==0 else q['correct']
            page.locator(f'input[name="answer-{i}"][value="{answer}"]').check()
        page.click('#quiz-form button[type=submit]')
        expected=len(questions)-int(wrong_first)
        assert page.evaluate('progress.attempts.at(-1).score')==expected
        assert page.locator('#quiz-result li').count()==len(questions)
        page.locator('#quiz-form').dispatch_event('submit')
        assert page.evaluate('progress.attempts.length')==before+1
        assert page.evaluate('totals().done===1')
        if quiz_id=="day-1" and not wrong_first:page.screenshot(path=str(shots/'quiz-result.png'))
        page.locator('[data-quiz-list]').first.click()
    for day in range(1,113):
        submit_quiz(f'day-{day}')
        submit_quiz(f'day-{day}',wrong_first=True)
    print('PASS 112 daily quizzes: correct, mixed and duplicate event',flush=True)
    for week in range(1,17):
        submit_quiz(f'week-{week}')
        submit_quiz(f'week-{week}',wrong_first=True)
    print('PASS 16 weekly assessments: correct and mixed',flush=True)
    page.evaluate('setView("notes")');assert page.locator('.note-text').inner_text()=='QA <img>' and page.locator('.note-text img').count()==0
    page.evaluate('setView("progress")')
    with page.expect_download() as dl:page.click('[data-export]')
    backup=Path(profile)/'synthetic.json';backup.write_bytes(Path(dl.value.path()).read_bytes());assert json.loads(backup.read_text())['days']['1']['minutes']==45
    bad_backup=Path(profile)/'bad.json'
    bad_backup.write_text('{}')
    page.locator('#import-progress').set_input_files(str(bad_backup))
    page.wait_for_function("document.getElementById('import-feedback').textContent.includes('Import failed')")
    assert page.evaluate('totals().done===1 && totals().minutes===45')
    page.once('dialog',lambda d:d.dismiss())
    page.locator('#import-progress').set_input_files(str(backup))
    page.wait_for_function("document.getElementById('import-feedback').textContent.includes('Import cancelled')")
    page.once('dialog',lambda d:d.accept())
    page.locator('#import-progress').set_input_files(str(backup))
    page.wait_for_function("document.getElementById('import-feedback').textContent.includes('Backup restored')")
    assert page.evaluate('totals().done===1 && progress.attempts.length===256')
    print('PASS export, invalid import, cancel, restore',flush=True)
    c.close();c=context();page=c.pages[0];watch(page);page.goto(url+'Study-Hub.html');assert page.evaluate('totals().done===1&&totals().minutes===45&&progress.attempts.length===256&&dayRecord(1).notes==="QA <img>"');c.close()
    assert not (errors or server_errors),(errors,server_errors)
    print('PASS browser release gate: all readers, quiz, backup/restore, persistence, PDF downloads, navigation and layouts')
finally:server.shutdown();server.server_close();site_temp.cleanup()
