# Pre-push release validation — 10 December 2026

The Windows acceptance candidate is preserved. This copy adds stronger browser acceptance tooling (not production feature changes), Windows execution guidance and Git review steps.

| Check | Result |
|---|---|
| 17 simulated DOM regression groups | PASS, rerun |
| 112 days, 16 weeks, 21 chapters, 224 questions | PASS, static checks |
| Seven portfolio Python tests and local capstone health/error/recovery | PASS, rerun |
| Local practical examples | PASS, 36 explicitly exercised day examples; other exercises reviewed only |
| Current PDF page coverage and geometry | PASS, 38 PDFs and 868 extracted pages; historical 54-page edition retained |
| Static site allowlist | PASS, all 116 exported files returned exact bytes from a loopback HTTP server; all extracted internal lesson/guide/PDF HTML links resolved |
| Real Chromium/Chrome | NOT TESTED: launcher executable missing; official Playwright browser download returned 403 |
| Browser acceptance runner | Syntax validated; browser unavailable. Actual interaction, screenshots, downloads, persistence and layout remain NOT TESTED |
| Windows launcher | Written and reviewed; PowerShell not executed in this environment |
| Seven pending external links | NOT TESTED: six GNU URLs unavailable via retrieval and AWS calculator returned no readable content |
| Live AWS, WSL, Docker, Terraform labs | NOT TESTED; no new cloud resources created |
| GitHub account | No authenticated gh host; remote HEAD independently rechecked and matches local baseline ab7d7514e7ad42f76813a3b3b5f8f562b4769665 |
| Ownership/license | Pending user confirmation, no license applied |
| Public push/deployment | Pending explicit approval; no remote changes |

## Owner acceptance
- Run the expanded browser suite or complete the Windows acceptance guide, record actual evidence and identify failures.
- Complete the redistribution register: confirm original rights, third-party terms and required credits for educational text, diagrams, code, PDFs and external references. Do not apply an automatic license.
- Confirm the intended repository, authenticate locally using GitHub CLI if necessary, and verify permission to push. Never send access tokens to chat.
- Approve the exact reviewed patch/branch and public deployment separately.

## Git review instructions (existing clone, after review)
The patch is based on the previously fetched HEAD above. In your existing clean clone run `git status`, `git fetch origin`, and `git rev-parse HEAD`. If the remote has advanced, review and reconcile changes before applying. Create a local review branch with `git switch -c release/v1-review`. Save the patch outside the clone, then run `git apply --check PATH-TO-PATCH` before `git apply PATH-TO-PATCH`. Inspect `git status --short`, `git diff --stat`, and `git diff`. Stage reviewed paths and inspect the staged diff before committing. Do not push until the owner has approved release and redistribution. No license or deploy workflow is activated by this patch.

## Git preparation result
Remote HEAD was rechecked using git ls-remote. The isolated review branch contains 44 added or changed paths relative to the baseline, with no deleted paths. The binary-capable patch passed git apply --check against the clean original clone. The original clone remains unchanged. The whitespace check passed with intentional Markdown trailing spaces and CSV CRLF permitted.
