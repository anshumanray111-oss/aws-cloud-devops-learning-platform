# Windows 11 acceptance run
Download the integrated Final QA Candidate ZIP to Downloads. In PowerShell run the following. Each run creates a separate workspace. Keep the same server, URL and test profile throughout the session and restart check.
```powershell
$zip = Join-Path "$env:USERPROFILE\Downloads" 'AWS-DevOps-PrePush-Candidate.zip'
$run = Join-Path 'D:\AWS-DevOps-Workspace' ("Acceptance-" + [guid]::NewGuid())
Expand-Archive -LiteralPath $zip -DestinationPath $run -ErrorAction Stop
Set-Location (Join-Path $run 'Integrated-Final-Project')
py -3 --version
py -3 -B scripts/build_site.py acceptance-site
py -3 -m http.server 8765 --bind 127.0.0.1 --directory acceptance-site
```
If py is missing, install Python 3 from python.org with its Windows launcher, then reopen PowerShell. If python --version already reports Python 3, substitute python for py -3. The reading app requires no npm install, backend or AWS account. For an occupied port use 8766 in both terminals for the entire run. Leave terminal 1 open.
  
In a second PowerShell window:
```powershell
$url = 'http://127.0.0.1:8765/'
(Invoke-WebRequest $url -UseBasicParsing).StatusCode
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (!$chrome) { throw 'Install Google Chrome or supply the full path to chrome.exe.' }
$profile = Join-Path $env:TEMP ("aws-qa-" + [guid]::NewGuid())
& $chrome "--user-data-dir=$profile" --no-first-run $url
```
Expect HTTP 200. If refused, check terminal 1 is still serving and both port numbers agree. A directory listing means the wrong directory is being served. Use synthetic notes only. Use the browser normally, without signing in. For restart, close every test-profile window and rerun ONLY the last line in terminal 2. Changing the profile, host or port changes the storage being tested. Ctrl+C stops the server at the end.

## Record PASS, FAIL or NOT TESTED per row
Record Chrome version, Windows version, viewport, URL, action, expected/observed and screenshot filename. Capture only the test profile. Record individual days, chapters, assessments and downloads in acceptance-results.csv. A missing result remains NOT TESTED.
1. Landing → Start learning → Hub. Visit every sidebar item, labs, projects and resources. Open project instructions. Navigate back via Hub controls. Record console errors with their view.
2. Curriculum: open every day 1–112 via the UI. Match title/week, visible objectives, practical and navigation. Check first and last boundaries. Open all 21 chapters and check their lesson links. Reading alone keeps the completed count at zero.
3. Search Terraform, a known exact title, then an unmatched string. Clear the search and confirm all 112 return. Exercise each available filter or record the control as missing if required.
4. For each daily quiz, submit both correct answers using the included answer key (offline/quizzes.json) and verify 2/2 and explanations. Retry with one wrong answer to verify 1/2. Try unanswered questions, then double-click Submit. Verify a single attempt is recorded for each intentional submission. Check weekly assessments 1–16 contain 14 questions each and correctly grade all-correct and mixed answers. Reopening results must not add an attempt.
5. Mark Day 1 completed, log 45 minutes, tick the lab, enter a synthetic note, and explicitly save. Expect one of 112 completed (about 0.89%, or 1% rounded), Week 1 one of seven, zero complete weeks. Refresh, then restart Chrome using the same profile. Check notes, attempts, time and completion. Complete days 2–7 manually in this profile; expect one complete week, 7/112 or 6.25%.
6. Export progress JSON outside the project. Change a test note. Cancel a restore and verify the changed note persists. Try a plain text file, malformed JSON and an empty JSON object. Expect useful errors and unchanged progress. Restore the original export, confirm the action and verify the original note, totals and attempts after refresh.
7. Click all 38 current PDF downloads. Open the downloaded bytes in a PDF viewer, match the title/edition and verify page count against the manifest. Inspect first, middle and last pages at normal zoom. Complete book should have 275 pages. Check the separate 54-page historical edition where linked.
8. In Chrome DevTools device toolbar use 320, 390, 768, 1024 and 1440 CSS pixels. Check landing, sidebar, curriculum, a long lesson with code/table, quiz results, progress and PDF library. Check scrolling, readable text, keyboard focus, touch targets and menu close. Wide code may scroll inside its panel. Page must stay within viewport. Screenshots should show landing desktop, lesson desktop and hub mobile.
9. Stop the server and request a new page. Restart it on the original port; reopen the hub and verify saved data. Record errors and recovery. Avoid clearing site data.
10. For optional real-browser automation, run the following from the extracted project in a third PowerShell window. This installs an optional runner only in a disposable environment. Use your installed Chrome path from terminal 2. The test starts its own server, uses synthetic data and writes screenshots to test-results/browser. It complements the manual visual and click checks.
```powershell
py -3 -m venv "$env:TEMP\aws-qa-tools"
& "$env:TEMP\aws-qa-tools\Scripts\python.exe" -m pip install playwright
& "$env:TEMP\aws-qa-tools\Scripts\python.exe" -B tests/browser_qa.py "C:\Program Files\Google\Chrome\Application\chrome.exe"
```
Return the results CSV, failures and sanitized screenshots. Keep exported progress JSON and Chrome profile private.

## Hosting estimate and approval
For an eligible public repository on GitHub Free, budget USD 0/month for GitHub Pages using its provided hostname and staying within service limits. No AWS services or custom domain are required. Keep the source, backups and test evidence out of the public site artifact. Serve only the static export over HTTPS. Review docs/DEPLOYMENT.md and docs/RIGHTS_REVIEW.md before approving the public bundle. Source repository publication and Pages deployment each need explicit approval. See https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits .

### Expanded browser runner
The latest runner exercises the allowlisted static export, not the full source tree. It navigates every day and topic chapter, opens all project guides, checks phase counts and search, submits correct and mixed answers for every daily and weekly assessment (256 attempts using synthetic data), tests invalid/cancelled/confirmed imports, and compares downloaded PDF bytes. Existing 5-width and browser restart checks remain. Run the optional PowerShell helper from the extracted folder after installing Playwright in the disposable venv described above:

```powershell
& .\scripts\windows_browser_qa.ps1 -Python "$env:TEMP\aws-qa-tools\Scripts\python.exe"
```

The helper is syntax-reviewed; PowerShell and real-browser execution are still required. No fake results are prefilled. If script execution is restricted on your PC, use the direct Python command above. Do not change your system policy. If a test fails, retain the console output and screenshots from that run.

## GitHub source version
The repository now contains the complete integrated candidate. If using GitHub's downloaded source ZIP, extract it into a fresh directory and enter the extracted repository root (rather than the older Integrated-Final-Project archive path). Run the same static build and Chrome instructions. The GitHub Actions real-browser check is performed on Linux with a fresh test profile; Windows-specific browser behavior can still be confirmed with this guide.
