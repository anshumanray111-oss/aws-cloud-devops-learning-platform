# Project status — Complete learning edition (9 December 2026)

## Deliverables

- Standalone Study-Hub.html: 112 authored daily lessons, 16 weeks, 21 topic chapters, exercises, examples, troubleshooting, references and revision.
- 224 daily multiple-choice questions with explanations; 16 weekly assessments draw from their daily questions.
- Progress starts at zero for a new learner. Explicit status, study time, notes, practical verification, quiz history, weekly and phase totals, streak and JSON backup/restore.
- Six portfolio source folders with guides, including static site, container/CI, Terraform local and optional AWS design, inventory and capstone; local Bash report also covered.
- 38 current PDFs: 21 chapters, 16 weeks and 275-page complete study book. Original PDF and source code preserved as reference.
- Required exercises are local, simulated or design-based where necessary. Optional live AWS exercises require account/price review and cleanup.

## Validation

Edge automated browser checks: zero initial progress, all 112 lessons open, 16 week cards, search, lesson selection, no automatic completion, explicit save/reload, quiz score and retry, 16 weekly assessments with 14 questions each, notes escape safely, progress history, 38 PDF links, project guide opening, mobile menu and no horizontal overflow at 390px. No runtime exceptions during tested interactions. The earlier checkpoint also verified confirmed backup restoration and copyable JSON. Actual click-to-download may be restricted by browser policy; Open PDF and direct files provide a fallback.

All 38 current PDFs have valid PDF page counts; representative cover and lesson pages were rendered and visually inspected. The complete book is 275 pages. Seven Python unit tests passed (container app and inventory); local loopback HTTP health, root, 404 and stopped service detection passed. Resource links were reviewed via web retrieval; dynamic pages may require an ordinary browser. Docker, Terraform, GitHub-hosted CI and live AWS were not executed in this environment. Their exercises and source files are supplied for learner execution; no account credentials or cloud resources were used.

The original React/Vite source is included as a reference; dependencies were unavailable during offline installation. The verified standalone app requires no package installation. The two original source folders were kept read-only. No learner completion was packaged.

## How to use

Extract the archive to a separate location if a previous Integrated-Final-Project exists; export your current progress first. Open Study-Hub.html in Edge/Chrome. Import a prior backup if needed. Open PDF library for downloads; read START_HERE.md for the file layout.
## Phase 1 — Release and architecture corrections (9 December 2026)

**Status: Phase 1 changes completed in the staged integrated checkout; Phase 2 awaiting explicit approval.** Baseline: repository commit ab7d7514e7ad42f76813a3b3b5f8f562b4769665.

- Canonical application: Study-Hub.html. Root index.html is the static launcher; its fallback is a relative link to the same hub.
- Canonical current book: study-packs/complete-study-book.pdf (275 pages). The 38 current PDFs and historical 54-page Release 1 PDF remain unchanged.
- Original React bootstrap preserved verbatim at legacy-react.html. Vite configuration targets that legacy reader. Its download reference now points to the complete book. The React build is not the primary release and was not run; dependencies remain untouched.
- Root README, START_HERE, planning documents and legacy book references clarify current versus historical architecture. The original lesson bodies, quiz bank, diagrams, assets, study packs and progress logic are unchanged.
- Verified static HTTP responses for 48 URLs including the complete book and all 38 current PDFs, correct launcher target/fallback, 112 mapping rows, 21 chapters, 224 questions, JS syntax, byte preservation and unchanged dependency manifests/locks. Prior logic checks rerun with an isolated in-memory record; no actual learner progress altered.
- No browser automation rerun: the available Chromium launcher lacks its executable. Actual browser redirect behavior, legacy Vite compilation/runtime and published GitHub Pages behavior remain unverified. Prior browser-check descriptions above are historical, not new Phase 1 test results.
- No dependency installation, AWS resources, PDF regeneration, original source edits, remote GitHub changes or unrelated feature work. Known quiz retry/backup validation defects remain for a later approved phase.

See PHASE_1_REPORT.md. Stop here pending review and explicit approval for Phase 2.

## Master instruction checkpoint — 9 December 2026
Phase 2 authorized and later phases may proceed without repeated approval, except external/public publication, destructive actions, paid services and credential handling. Source of work: staged Phase 1 integrated checkout. Verified all 191 entries of the existing Phase 1 ZIP exactly matched working files before changes; that archive is the rollback baseline. No live learner progress was accessed or modified.

Phase 2 implementation and simulated regression validation: PASS (15 groups). Browser execution is still pending because the Chromium wrapper lacks its binary; independent content/PDF/QA and release preparation can proceed, but public release gate remains blocked until real browser validation and explicit approval.

### Release candidate checkpoint — 9 December 2026 (supersedes Phase 1 and earlier checkpoints)
- Phases 2–4: correction implementation, all-day structural and assessment checks, companion teaching improvements, 17 simulated regression groups and 7 local Python tests passed. Local capstone health, missing route, failure and recovery passed. Browser persistence (refresh/restart), file-URL behavior and download clicks remain NOT TESTED.
- Phase 5: all 38 current PDFs validated for lesson-start coverage, answer section, numbering and HTTP bytes; 275-page complete and 54-page historical editions unchanged. Representative eight pages visually inspected. External retrieval: 115/122 substantive, 1 dynamic, 6 unverified; fallback guidance supplied.
- Phase 6: landing page and responsive CSS improvements included. Actual mobile/tablet/desktop viewport checks, browser console errors and native/PWA packaging remain untested/not implemented. Browser executable missing. Legacy Vite runtime remains untested; not required.
- Phase 7: final QA report records actual PASS/FAIL/NOT TESTED results. Release gate NOT PASSED because real browser/device tests and source-rights/license decision are pending. Do not publish yet.
- Phase 8: professional README, documentation, .gitignore, local source archive and review-ready files; verified remote HEAD ab7d7514e7ad42f76813a3b3b5f8f562b4769665. No remote changes. Actual app screenshots pending browser run; PDF cover preview included. No license file found; owner confirmation needed.
- Phase 9: static build export prepared and 116 files served byte-identically under nested local HTTP path. No public publication, visibility change or domain purchase. No verified public URL.
- Phase 10: LinkedIn showcase drafted for review, not posted.
- All original course content, source PDF packs, project exercises, diagrams and dependency manifests/locks preserved. Verified 158 protected files byte-identical against Phase 1 and no deletion. No real user progress accessed. No packages installed or cloud actions.

Final status: release candidate staged; public release blocked pending actual browser QA, publication approval and source-rights/license confirmation. See FINAL_QA_REPORT.md and docs/DEPLOYMENT.md. In the final architecture index.html is the new landing page; use Start learning or open Study-Hub.html directly. Keep a separate backup of actual learner data before moving the files.

## Final QA follow-up — 9 December 2026
- Before edits, verified all 208 release-candidate archive entries against extracted source; Phase 1 191 entries CRC valid and 158 protected files unchanged. Original remote HEAD independently confirmed unchanged; 157/158 protected files match original commit, with only the historical Phase 1 front-matter release-note edit. Original clone remains clean.
- Independently reran 17 regression groups, 7 portfolio unit tests, 47 source HTTP paths, local capstone checks and PDF coverage. Added 36 executed local day-specific examples and 112-row individual practical validation matrix; no live AWS/Docker/Terraform or Windows/WSL claims. All 868 current PDF pages passed text geometry/presence checks.
- Supplementary practice clarifications and conditional rights review are additive; no protected source/PDF/quiz/diagram/project changes.
- Real Chrome access blocked: missing local executable; separate Chrome file URL policy blocked access and localhost HTTP refused. Browser suite extended, NOT TESTED; no actual application screenshots generated.
- Gate remains closed pending browser validation, remaining tool-dependent labs, explicit source rights/license confirmation and publication approval. No remote push/deployment or actual learner data changes.

## Windows acceptance handoff
The separate candidate copy passed the simulated Hub, static release, local lab example and PDF geometry suites. Real Windows Chrome acceptance and rights decisions are pending. See docs/WINDOWS_ACCEPTANCE.md. No public release.

## Pre-push validation update — 10 December 2026
The static site export passed exact-byte HTTP delivery and internal link validation. The upgraded real-browser acceptance runner and Windows helper are prepared. Browser installation is blocked by missing executable and HTTP 403; no real-browser status has changed. GitHub CLI is unauthenticated. Redistribution rights, browser acceptance and public push/deployment remain pending. See docs/PRE_PUSH_VALIDATION.md.

## GitHub source publication — 10 December 2026
The repository owner authorized the source update. The comprehensive README includes purpose, problems addressed, learner instructions, curriculum, project guides, architecture, testing and deployment. Browser acceptance and live lab execution remain pending. No new project license or website deployment has been authorized.

## Hosted release validation completed — 10 December 2026
The real Chrome and automated QA workflow passed. All 112 lesson links, 21 chapters, 256 correct/mixed quiz submissions, backup/restore, persistence after restart, 38 PDF downloads and five viewport widths passed with no observed console or HTTP errors. The Docker/Compose, local Terraform and seven external URL reachability checks also passed. The static export contains 117 files. See the hosted validation addendum in FINAL_QA_REPORT.md. Public Pages remains pending owner configuration and rights confirmation; live AWS, WSL and Windows-specific manual tests remain unverified. No original learning materials or progress were changed.
