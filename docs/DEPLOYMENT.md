# Deployment and publication readiness

## Gate: do not publish yet
This is a release candidate. Real-browser QA remains NOT TESTED in the current environment. No license file found; confirm the rights to all source material/diagrams and select a license before inviting redistribution. Review the complete repository and public artifact for private data. The owner must explicitly approve public publication; no repository visibility change, domain or paid service is required or authorized here.

## Static hosting recommendation
GitHub Pages serves HTML/CSS/JavaScript, and supports public repositories on GitHub Free (subject to limits). It is a natural fit for this educational, non-commercial static app. Alternative: a static web host's free plan, only after checking current terms/quotas. No backend or AWS deployment is needed. Local browser storage is origin-specific; no user login, cross-device sync, server grading or cloud lab provisioning. Users should export private JSON backups before moving from local files to HTTPS. External links need internet.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Prepare locally
1. Preserve the original Phase 1 archive and export your actual progress from the existing hub.
2. Use the corrected integrated directory. Run `node tests/test-hub.cjs` and `python -B tests/test_release.py`. For a browser gate run `python -B tests/browser_qa.py PATH_TO_CHROMIUM` only if Playwright and a compatible browser are already available; otherwise run equivalent checks manually from FINAL_QA_REPORT.md. Do not treat skipped tests as passed.
3. Run `python -B scripts/build_site.py dist`. The script refuses to replace an existing directory; use a new name if needed. It copies only approved categories of static public assets, including the current PDFs, selected project examples and diagrams. It omits source history, internal reports, dependency locks and backup data.
4. Run `python -m http.server 8000 --bind 127.0.0.1 --directory dist`, then open http://127.0.0.1:8000/. Check the landing page, start hub and all downloads. Stop with Ctrl+C.
5. Review the static directory. Verify no private notes, secrets, credentials, personal details or private materials. Keep user backups outside the repository. Confirm license and publication approval.

## GitHub preparation (local only)
Use your existing Git clone so history remains intact. Fetch and review remote changes first. Create a review branch from the correct existing commit; copy reviewed release files or apply the supplied patch only when its base matches. Inspect `git status`, `git diff --stat`, `git diff` and staged changes. Commit only after review. Do not force push. Do not push until you approve public release, including the license/rights check.

## Publish only after explicit approval and browser gate
Recommended GitHub Pages flow: publish the allowlisted static artifact via a manually configured source or a manually dispatched Pages workflow. A reviewed workflow example can be adapted later; do not enable any deploy workflow without approval. For branch publishing, use a dedicated branch containing only the exported site and .nojekyll; do not publish the entire development tree. Pages settings require appropriate owner permissions. Verify HTTPS landing, every relative asset, all PDFs, progress backup/restore, browser console and mobile layouts on the actual URL. Do not advertise any live URL until successful verification.

## Desktop option
Keep the present browser-based local app: open Study-Hub.html directly or index.html then Start learning. Edge/Chrome app shortcuts may be convenient when served over HTTPS; no native installer is supplied. A PWA/offline cache would need a service worker, manifest, update strategy, storage migration and browser compatibility testing. Electron/Tauri packaging adds maintenance, signing and security updates; not necessary for a static learning platform. Do not add those dependencies without a demonstrated need.

## Final QA follow-up
The independent static, regression, local-example and PDF geometry checks passed as recorded in FINAL_QA_REPORT.md. The separate Chrome environment cannot load the candidate (file URL blocked; localhost connection refused), and no local executable is available. Do not publish based on simulated checks. The expanded browser suite captures screenshots only during actual browser execution. See docs/RIGHTS_REVIEW.md for the license and source-rights gate; no license has been applied.

## GitHub Actions release workflows
The repository contains a dedicated release quality workflow and a manual Publish learning platform workflow. The latter runs actual Chromium acceptance and the automated tests before exporting the static site. After the owner confirms the redistribution rights and approves public hosting, open repository Settings → Pages and select GitHub Actions as the source. Then open Actions → Publish learning platform → Run workflow on main. The workflow publishes only the static export, excludes learner data, and will not deploy if the validation job fails. Check the resulting actual Pages URL before announcing it. The connector does not expose the repository Pages settings or workflow dispatch control.
