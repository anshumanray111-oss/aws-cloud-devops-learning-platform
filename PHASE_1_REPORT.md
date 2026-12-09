# Phase 1 report — Release and architecture corrections

**Date:** 9 December 2026  
**Baseline:** ab7d7514e7ad42f76813a3b3b5f8f562b4769665  
**Scope:** staged Integrated-Final-Project only. No GitHub push and no modification of the original source projects.

## 1. Findings and decision

Reviewed PROJECT_AUDIT.md, IMPLEMENTATION_PLAN.md, PROJECT_STATUS.md and CURRICULUM_MAPPING.md. The first two describe the original inspection and React-first proposal; later checkpoints describe the successfully integrated standalone Study Hub. The mapping preserves all 112 days across 16 weeks and records the historical source-availability decisions. The current standalone application and its current combined PDF are canonical:

| Role | Correct path |
|---|---|
| Default website / local launcher | index.html |
| Primary learning application | Study-Hub.html |
| Complete study book | study-packs/complete-study-book.pdf (275 pages) |
| Legacy React reference | legacy-react.html, src/ |
| Historical Release 1 book | aws-devops-study-book/pdf/AWS-DevOps-Study-Book.pdf (54 pages) |

Root index.html previously loaded the legacy reader. The legacy download linked to the old incomplete PDF. Redirecting the root to the existing hub avoids changing its design or progress implementation and keeps its direct file path stable. A fallback link is supplied.

## 2. Changes made

| File | Reason / change |
|---|---|
| index.html | Static relative refresh to Study-Hub.html and fallback link; works without a package manager or server-side redirect configuration. |
| legacy-react.html (new) | Original bootstrap preserved byte-for-byte. |
| vite.config.ts | Explicit legacy HTML build input; existing plugin and dependency list unchanged. |
| src/App.tsx | Legacy-reader label, current complete PDF import and accurate download filename/button. |
| README.md (new) | Canonical paths, run instructions, legacy boundaries, maintenance and storage guidance. |
| START_HERE.md | Clarify launch, legacy build scope, preservation and historical validation. |
| aws-devops-study-book/README.md | Distinguish legacy Release 1 book and generator from current edition. |
| aws-devops-study-book/markdown/00-front-matter.md | Correct obsolete release-status notice only; no lesson material modified. |
| PROJECT_AUDIT.md | Append current release decision; retain historical original audit. |
| IMPLEMENTATION_PLAN.md | Append superseding architecture; retain historical proposal. |
| CURRICULUM_MAPPING.md | Append release checkpoint; mapping and all existing rows preserved. |
| PROJECT_STATUS.md | Record corrections, validation limits and approval gate. |
| PHASE_1_REPORT.md (new) | This change and verification record. |

The old combined Markdown, old PDF, printable tracker and old generator are intentionally retained as historical artifacts. Their old edition labels reflect the preserved snapshot; current documentation explicitly identifies them as such. No PDF was regenerated.

## 3. Verification

| Check | Result |
|---|---|
| Launcher markup target and fallback link | PASS — relative Study-Hub.html target validated by HTML parsing |
| Static HTTP delivery | PASS — 48 URLs returned HTTP 200 with exact local file bytes, including all 38 current PDFs, hub and assets |
| Full PDF and original PDF | PASS — pdfinfo reports 275 and 54 pages respectively; bytes unchanged |
| Curriculum integrity | PASS — 112 concordance rows, all prior text retained, 21 chapters, 112 quiz groups / 224 questions |
| Preservation of teaching/resources | PASS — chapter bodies, quiz JSON, source data, diagrams, project files, hub logic, PDF/HTML packs unchanged byte-for-byte |
| Original bootstrap | PASS — copied without byte changes |
| Dependencies | PASS — all manifests and lockfiles unchanged; no installation |
| JavaScript syntax | PASS — node --check on offline features and course data |
| Existing logic regression checks | PASS — isolated VM checks for zero initial status, weekly calculations, read-back, 16 weekly question sets, normalization, escaping and scoring. Known duplicate-submit and out-of-range-attempt defects reproduced, not fixed |
| Git whitespace checks and original checkout | PASS — no whitespace errors; original audited checkout clean |
| Legacy PDF import / build input | Static inspection verified the file references; runtime not tested |
| Browser redirect, legacy Vite build and GitHub Pages deployment | NOT TESTED — Chromium executable unavailable, Vite dependencies not installed, no remote deployment action |

Passing HTTP delivery is not a browser interaction test. The earlier release's test record remains historical. No live AWS actions or learner history changes were performed.

## 4. Safe use

Extract the archive into a new separate directory, export progress from your existing hub first, then compare before replacing anything. Open index.html (launcher) or Study-Hub.html directly in Edge/Chrome. No npm command is required for the main learning app. If Python is already installed, run `python -m http.server 8000 --bind 127.0.0.1` from the integrated folder and open `http://127.0.0.1:8000/`. Switching browser/origin can require restoring the exported backup.

For hosting, upload the entire corrected project tree, not just index.html, because the hub references local assets. The existing npm scripts are retained for legacy development, not deployment of the static hub.

## 5. Remaining work and approval gate

Phase 1 is complete within the stated static verification scope. Legacy compilation and browser confirmation remain pending. Quiz double-submit, malformed backup/attempt validation and other technical audit defects are deliberately not changed. No new lessons, labs, assessments, design, progress features, PDF generation, dependencies, or desktop packaging were undertaken. Wait for explicit approval before Phase 2.
