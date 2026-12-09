# Final QA and release-readiness report — 9 December 2026

## Executive decision
Release candidate prepared; **public release gate NOT PASSED**. Static and simulated tests passed, and all known Phase 2 defects reproduced by the prior audit were corrected. Actual browser execution, full external-link access, per-lab real-tool execution and license/rights review are not complete. No live site published. No claim of certification, jobs or production AWS operations.

Scope: staged Integrated-Final-Project on existing audited commit ab7d7514e7ad42f76813a3b3b5f8f562b4769665. Phase 1 archive (191 entries) verified byte-for-byte against working files before editing. No D-drive or remote repository edits, no original source folder edits, no dependencies installed, no learner data accessed. All original files remain present. 158 protected curriculum/PDF/diagram/JSON/project files verified byte-identical. New companion adds learning material separately.

## QA matrix

PASS means the specifically described check was performed successfully. FAIL denotes an observed failing test. NOT TESTED means there is no runtime evidence for that check, not that the feature is necessarily broken. A simulated DOM test does not prove browser functionality.

| Requirement / check | Result | Evidence / scope |
|---|---|---|
| Main entry point | PASS | Static index landing page links to Study-Hub.html; localhost HTTP delivers exact bytes. |
| Real landing/reader browser interactions | NOT TESTED | Chromium wrapper present but executable absent. |
| All 112 mappings and 16 weeks | PASS | Sequential IDs, seven days per week; mapping and generated course match. |
| 21 chapters | PASS | Authored chapters partition Days 1–112. |
| Lesson objectives, practice, reference and expected outcome/checklist | PASS | 112 structural checks; Day 5 manually reviewed for explicit expected exit status; see docs/curriculum-audit.csv. |
| All lesson renders | PASS | Generated app rendered all 112 lessons and all 11 non-reader views in simulated DOM; no completion side effect. |
| Educational depth / accuracy of every command | NOT TESTED | Existing source content and answer keys reviewed; no independent instructor review of every paragraph or tool execution. Supplemental examples and evidence guides added. |
| Daily quiz bank | PASS | 224 nonempty questions, distinct choices, valid answer indices and explanations; answer keys reviewed. |
| Daily quiz scoring | PASS | All 112 quizzes submitted with correct and incorrect choices through handler with mock FormData; 224 attempts expected. |
| Weekly assessment scoring | PASS | All 16 weekly assessments scored 14/14 with correct selections; 14 reused daily items each. |
| Duplicate protection | PASS | Repeat invocation of same form ignored; explicit retry recorded. |
| Invalid quiz ID / selection | PASS | Handler and import validation reject out-of-range IDs, indices, impossible totals and dates. |
| Quiz browser radio controls/retry rendering | NOT TESTED | Simulated handler only. |
| Progress and percentages | PASS | Zero, 7/112, 1 complete week, minutes/labs, 112/112, 16 complete weeks and 100% in VM. No automatic completion. |
| Roadmap current position and final-day navigation | PASS | Actual generated code output checked for next incomplete day and removal of next-day button at day 112. |
| Persistence in fresh JS context | PASS | Synthetic storage retained across independent VM initialization. |
| Browser refresh/restart persistence | NOT TESTED | Must run real browser release suite with isolated profile. |
| Backup parsing and round trip | PASS | Strict v2 validation, canonical IDs, calendar date checks, notes/minutes limits, exact round trip. |
| Backup cancel, malformed import, confirmed restore | PASS | Actual async handler invoked with synthetic file and confirmation; invalid/cancel do not alter progress. |
| Recovery copy and restore failure | PASS | Verified snapshot before write; injected failure leaves existing record unchanged; malformed persisted raw record not overwritten. |
| Stale-tab conflict check | PASS | Simulated separate contexts detect storage change and refuse overwrite. Simultaneous actual browser writes not tested. |
| Browser backup download/upload interaction | NOT TESTED | Real file picker/download policy and browser storage quotas untested. |
| Notes escaping | PASS | Synthetic HTML string rendered escaped in VM. |
| Navigation view rendering | PASS | All 11 non-reader views and 112 reader views generated without thrown exception in harness. |
| Search/filter actual browser and keyboard/mobile menu | NOT TESTED | Source retained; browser suite prepared. |
| Static resources and relative assets | PASS | Parsed generated HTML lesson links/assets, all printable HTML packs and landing; files exist. |
| Local HTTP delivery | PASS | 47 source-path requests incl all 38 current PDFs; exact bytes. |
| PDF contents | PASS | 38 current PDFs: exact ordered lesson starts/coverage, answer sections, per-page numbering. Full book 275 pages. Historical 54-page original preserved. |
| PDF layout/readability sample | PASS | Eight representative complete-book pages rendered/inspected (cover, lesson, diagram, code, Terraform, answers and capstone). Full page-by-page visual review NOT TESTED. |
| Real PDF open/download click | NOT TESTED | HTTP bytes passed; browser handling may vary. |
| External resources | PASS | 115 of 122 exact HTTPS references retrieved substantive content via web tool; audit CSV records results. |
| Remaining external links | NOT TESTED | Six GNU sources inaccessible to retrieval tool; one dynamic calculator. Fallback to installed man/help or official Ubuntu/pricing docs added. Do not infer links are dead. |
| Portfolio Python unit tests | PASS | 3 container-service + 4 inventory tests. |
| Capstone local health, 404, failure/recovery | PASS | Safe loopback HTTP and health checker exercised; no AWS resources or secrets. |
| All 112 labs executed | NOT TESTED | Structural review only; WSL, Docker, Terraform, GitHub-hosted CI and optional live AWS not executed. |
| AWS cost and cleanup | PASS | Source guidance reviewed; companion requires account/Region, pricing, authorization, scoped resource inventory, teardown and billing recheck. Budget notifications may lag; no cloud execution. |
| Mobile/tablet/laptop/desktop CSS | PASS | Static review of existing breakpoints and targeted sizing/overflow hardening. |
| Actual responsive visual/layout test | NOT TESTED | 320/390/768/1024/1440 px tests included in browser suite but not run. |
| Browser console | NOT TESTED | VM execution and node syntax tests passed; real console not observed. |
| File URL/offline operation | NOT TESTED | Static dependencies are bundled; actual file-browser policy untested. HTTP preview available. |
| Security basic secret patterns | PASS | Source + extracted PDF text scan found no AWS access key, private key, GitHub token or common secret-assignment pattern. Not comprehensive. |
| Dependency integrity / original assets | PASS | Lockfiles and 158 protected files unchanged; no delete/install. |
| Legacy React/Vite reader | NOT TESTED | Dependencies unavailable, not primary app. |
| Native installer/PWA | NOT TESTED | Not implemented or necessary to read static material; evaluate after browser gate. |
| GitHub-ready source and docs | PASS | Local files reviewed, remote HEAD confirmed, README, changelog, .gitignore, deployment/LinkedIn draft prepared. |
| License/source rights | NOT TESTED | No LICENSE found. Owner must choose license and verify rights before publication/redistribution. |
| Static site artifact | PASS | 116 allowlisted files and root index served under nested local path; exact bytes. |
| Public website and verified URL | NOT TESTED | Explicit publication approval required; no deployment. |
| LinkedIn post | PASS | Prepared draft with verified existing GitHub repo and live URL placeholder; not posted. |

## Reproduce tests
From the integrated folder:
- node tests/test-hub.cjs — 17 regression groups passed.
- python -B tests/test_release.py — static content/asset/HTTP, 7 local unit tests, capstone loopback, 38 PDF coverage/numbering and historical page count passed (PyMuPDF present here; optional in other environments).
- python -B tests/browser_qa.py PATH_TO_CHROMIUM — exit 2 NOT TESTED here, no browser executable. Existing Playwright binding present; no packages installed.
- python -B scripts/build_site.py NEW_OUTPUT_DIRECTORY — static export, no published changes; refuses overwriting an existing directory.

## Required release gate and next actions
1. Run actual Edge/Chrome browser smoke tests in clean profiles, both HTTP and file URL. Check all 112 readers, all sidebar controls, filters, all quiz types, backup export/import/cancel, refresh/restart, all 38 PDF download clicks, console, keyboard navigation and 320/390/768/1024/1440 px widths. Run Firefox or Safari where available; record tested versions. Capture real screenshots (landing, dashboard, lesson, quiz, mobile).
2. Use published link-audit fallback guidance; verify remaining links in ordinary browser and review all labs individually in safe environments. Record actual Docker/Terraform/CI/WSL outcomes; optional AWS remains opt-in after account/price/permission review.
3. Confirm rights and license choice (no license detected), review public artifact for sensitive material, obtain explicit owner approval for public GitHub/site publication. No force-push or visibility change.
4. Only after the browser and publication gates pass, publish the allowlisted static artifact, test deployed HTTPS URL, then replace live URL placeholder.

Known limitations: browser localStorage is device/address specific; no cloud sync; real multi-tab simultaneous race is not atomic across browser processes; recovery snapshots consume quota and may prevent restore until storage is available (failure leaves original state). Export externally. Existing duplicate attempts cannot be distinguished from intentional retries and are not deleted. Course contains local simulations/design tasks, not proof of real AWS deployments. PDF generation remains browser-print based; existing PDFs not rewritten. Full educational peer review and full visual page inspection remain future work.

## Final independent QA follow-up — 9 December 2026

The following observations supersede earlier NOT TESTED entries only for the explicitly checked scope. Public release gate **NOT PASSED**.

| Check | Result | Independent evidence |
|---|---|---|
| Latest RC archive / source | PASS | 208 archived files, valid CRC and every byte matched extracted source before edits. |
| Phase 1 backup | PASS | 191 archive entries, valid CRC; all 158 protected content files match. |
| Original repository | PASS with disclosed historical difference | Remote HEAD unchanged at ab7d7514e7ad42f76813a3b3b5f8f562b4769665; 188 tracked paths; clean original clone. 157/158 protected files match the original commit; the sole difference is the previously documented Phase 1 front-matter release-note paragraph. Its original remains in the unchanged baseline. All 158 match Phase 1. |
| JS logic/structural rerun | PASS | 17 regression groups, 112 lessons, 224 questions, 16 weekly sets, 7 unit tests, 47 exact HTTP paths, local capstone loopback failure/recovery. |
| Per-day educational review | REVIEWED, not full execution | 112 entries in docs/individual-lab-validation.csv include individual objective, exercise, expected outcome and troubleshooting/cleanup; 36 local examples passed in temporary folders; other entries distinguish design review, external requirements and related integration tests. |
| Local example execution | PASS | tests/test_lab_examples.py executes explicitly reviewed snippets only; Bash (including copies/permissions/loops), CIDR, isolated virtualenv, Git commits/merge, Python and SQLite, mock AWS data, recovery examples. No cloud, Docker, Terraform or WSL actions. |
| Lesson clarification | PASS (file review and static validation) | Additive companion clarifies sample re-generation, split files, SSH errors, dynamic cost calculator, volume name collision, Terraform state precondition and safe host-specific steps. No protected content changes. |
| PDF coverage, numbering and text geometry | PASS | All 38 current PDFs, 868 total current pages; all extracted text spans in page bounds and text present. Complete book 275 pages, historical PDF 54 pages. Full human visual review of every page remains NOT TESTED. |
| Real Chrome | NOT TESTED | The terminal launcher could not find its executable; separate Chrome inventory exists but file URL blocked by browser policy, and ordinary localhost HTTP connection refused in that environment. No bypass attempted. |
| Browser downloads, interactions, responsive layouts and browser restart | NOT TESTED | No successful browser load of this release candidate. Actual browser suite extended with weekly assessment and duplicate-submit checks and real screenshot capture; syntax checked, missing-browser exit 2 observed. No fabricated screenshots. |
| Security basic literal scan | PASS | Source and PDF text searched for common AWS/GitHub key IDs, private-key block markers, and secret assignment patterns; no matches. Not a comprehensive assurance or rights check. |
| Rights review | NOT CLEARED | No project license found; ownership cannot be inferred. Conditional MIT code and CC BY 4.0 original educational content recommendation in docs/RIGHTS_REVIEW.md. No license applied. |
| Public deployment | NOT TESTED | No push, public hosting, billing, domain or publication action. Explicit owner approval and rights confirmation still needed. |

Reproduce new local checks: python -B tests/test_lab_examples.py; python -B tests/test_pdf_geometry.py (requires existing PyMuPDF). Browser: python -B tests/browser_qa.py ABSOLUTE_CHROME_PATH, only on a machine with working Chrome/Edge-compatible executable and Playwright. It uses a temporary profile, isolated synthetic data and captures actual screenshots into test-results/browser/. Do not copy or publish real study progress. Run manual browser tests if the harness cannot run. Results of any manual tests must be recorded before release.

Resource follow-up: re-attempted all six previously unverified GNU URLs; the retrieval tool again could not access them. The AWS Pricing Calculator returned a JavaScript-only page without readable lines. Ubuntu Manpages was indexed as an official alternative, but direct retrieval was also unavailable in this tool; use local man/help if needed. Existing references remain byte-preserved; this is not proof of broken links. The other 115 earlier retrieval results are historical evidence, not a fresh successful browser link test.

## Hosted release validation — 10 December 2026 (supersedes earlier browser blocker)

The source repository is published. GitHub Actions made genuine Google Chrome 158.0.8127.88 testing possible on a Linux runner, with fresh synthetic learner records and the exported website. The final tested runtime commit is `8eb70550385ebd12a9dd48480a58fe3250fa775c`.

| Test | Actual result |
| --- | --- |
| All 17 simulated DOM regression groups | PASS |
| 112 lesson reader navigation and 21 chapter links | PASS, actual Chrome |
| Search, all four phase filters, all six project guides and lab entry list | PASS, actual Chrome assertions |
| 112 daily quizzes and 16 weekly assessments, correct and mixed scoring | PASS, 256 intentional submissions, duplicate events rejected |
| Progress, refreshing, reopening persistent Chrome profile, notes and quiz history | PASS |
| Export JSON, reject invalid import, cancel and confirm restore | PASS |
| All 38 PDF download clicks | PASS, exact bytes matched source |
| Mobile, tablet and desktop layouts | PASS, 320/390/768/1024/1440 CSS-pixel widths checked for document overflow across 11 views plus last lesson; mobile menu tested |
| Browser console errors and HTTP 4xx/5xx from tested site | PASS, none reported |
| Whole static export | PASS, 117 files served and compared byte-for-byte locally |
| PDF text coverage/geometry | PASS, 868 current pages, complete book 275 pages; sample visual review only |
| Local Docker/Compose | PASS, image built, health, 404 endpoint, non-root user and cleanup |
| Credential-free Terraform local project | PASS, init, validate, plan, apply, invalid port rejection and destroy |
| Seven outstanding external references | PASS HTTP reachability (all 200); calculator interaction NOT TESTED |
| Actual Windows 11 / other browser engines | NOT TESTED (Windows guide provided) |
| Live AWS resources, cloud Terraform and WSL | NOT TESTED; no AWS account or charges incurred |
| Public website deployment | NOT TESTED; repository Pages configuration and owner redistribution confirmation pending |

Evidence: [Passing browser and release workflow](https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform/actions/runs/48400403466); [Passing local portfolio and resource workflow](https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform/actions/runs/48397732768). Actual screenshots are saved in docs/screenshots/. The browser suite initially encountered rapid download throttling, progress overflow at 320px, roadmap overflow at 768px and a missing asset 404. Individual default-profile downloads, flexible grids/control wrapping and favicon were corrected and the full suite reran successfully. No original curriculum, lesson or PDF files changed. A project-wide license is still pending; the public source repository alone does not grant redistribution rights.
