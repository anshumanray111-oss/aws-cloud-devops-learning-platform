# Changelog

## Unreleased — public release candidate (9 December 2026)

### Phase 2 — Technical reliability
- Prevent repeat submission of the same form; reject invalid answer indices and IDs; explicit retry remains allowed.
- Validate v2 backups strictly (canonical day/week IDs, expected question count, integer bounds, actual dates, field types).
- Preserve unreadable original storage, expose original raw data for manual recovery, and prevent stale-tab writes. Require a verified local recovery snapshot before any confirmed restore. Never silently truncate imported history.
- Roadmap shows next incomplete day, and the final lesson no longer has a misleading next-day action.
- Added dependency-free regression suite against the generated main application. 15 groups passed with synthetic storage and a simulated DOM; actual browser behavior remains untested.

### Phase 1 — architecture (historical)
- Canonical standalone Study Hub, legacy entry preservation, current 275-page PDF link and release documentation; see PHASE_1_REPORT.md.

### Phases 3–4 — content and assessment checks
- Audited all 112 daily lesson structures and chapter mappings; manually resolved Day 5's expected exit-status wording. Reviewed 224 answer keys against the topics, checked all choice/index/explanation structures and tested every daily quiz with correct and incorrect answers.
- Preserved all existing course bodies, source JSON, quizzes and PDFs. Added a separate practical companion with 16 weekly worked checkpoints, shorter-lesson examples, a capstone rubric, safety/cleanup guidance and fallback manual advice. It is supplementary and not part of the unchanged printed book.
- Rechecked 122 unique external references: 115 retrieved substantive pages, one dynamic calculator, six GNU references unretrievable by the web tool; no link reachability guarantee.
- Seven portfolio unit tests and loopback capstone health/404/failure/recovery passed. Individual WSL/Docker/Terraform/hosted CI/live AWS labs not executed.
- Extended simulated suite to 17 regression groups, including all daily/weekly scoring, import handler cancel/error/restore and full progress totals.

### Phase 5 — PDFs
- All 38 current PDFs inspected for exact lesson starts, answer sections, per-page numbering and readability sample; complete book 275 pages and original 54-page edition preserved. Static delivery byte-for-byte passed. Actual browser download remains untested.

### Phase 6 — responsive and desktop
- Added responsive layout hardening for grids, controls, fieldsets, recovery text and touch targets. Added professional static landing page leading to the unchanged canonical hub path.
- Direct browser file open retained; native packaging deferred. Real device/browser viewport and visual testing not executable in current environment.

### Phases 7–10 — QA and release preparation
- Added tests, final QA matrix, curriculum/link audit CSVs, updated README and beginner instructions, privacy-aware .gitignore, allowlisted static build script, deployment guide and disabled workflow example.
- Static export served 116 files from a nested HTTP path with exact bytes. Scanned current source and PDF text for common token/key patterns; no matches, not a comprehensive secret audit.
- Verified existing remote HEAD matches original baseline. No remote changes; no license found or selected, no public deployment approved. Drafted honest LinkedIn showcase.

### Final independent QA follow-up
- Reverified all 208 RC archive files, the unchanged 191-entry Phase 1 backup, all 158 protected files and remote baseline.
- Executed 36 isolated local examples; added 112-row individual lab review and supplementary clarifications without modifying original lessons or PDFs.
- Added full 868-page extracted-text PDF geometry check; re-ran regression, unit, static delivery and capstone checks.
- Extended browser QA with weekly assessments, duplicate re-submit and genuine screenshot capture. Browser access still blocked; no browser pass claimed.
- Added a conditional rights/dual-license recommendation and documented pending owner clearance. No license or public release applied.

## Windows acceptance review copy
Added Windows launch and acceptance instructions, a blank browser results register, a 112-day lab worksheet and a per-file rights review register. Runtime and protected learning files are unchanged.

## Pre-push acceptance update
- Expanded real-browser QA to exercise the static public export, all daily quizzes, weekly assessments, chapter navigation and import failure/cancel/restore.
- Added a Windows helper and updated acceptance instructions.
- Verified all 116 exported files and internal links over loopback HTTP. No protected content or production runtime change.

## GitHub source update
- Expanded the README into a full learner and developer guide with the problem statement, architecture, complete weekly roadmap, project links, usage, backup instructions and QA limitations.
- Source publication authorized; the release candidate retains the separate browser-validation and website deployment gates.

## Hosted release quality and responsive fixes
- Added repeatable GitHub Actions validation with a real Chrome/Chromium browser.
- Validated Docker and Compose health, non-root runtime and the local Terraform lifecycle on isolated runners.
- Verified HTTP reachability for the seven previously outstanding resource links.
- Corrected narrow-screen progress controls and tablet roadmap columns.
- Added an application favicon to the static export and missing-resource diagnostics.
- Added actual desktop and mobile screenshots to the README.
- Prepared a manual GitHub Pages workflow gated on automated and browser validation.
