# Practical validation companion — 112-day edition

This is an additive companion, not a replacement for the existing 275-page study book. Perform the corresponding daily lessons first. Evidence is self-recorded; do not submit private information or credentials.

## A simple lab evidence template (every day)
- Day and objective; environment and whether executed locally, simulated, reviewed only, or optional live.
- Record the exact safe command or design input, observed output, expected outcome, and pass/fail.
- If the result differs, identify one likely cause, test a correction and record the second result.
- Stop local processes you started; remove only explicitly known disposable artifacts. Never use a blanket deletion command.
- Cloud extension only: verify account/Region, current prices/eligibility, IAM scope, resource names/tags and dependencies, and the planned cleanup BEFORE creation. Budget alerts are not a hard spending cap and may lag. After practice, check retained volumes, snapshots, IPs, logs, versions and billing where relevant. Do not run cloud commands from this website.

## Worked checkpoints by week

| Week | Exercise / acceptance evidence | Worked answer or troubleshooting |
|---|---|---|
| 1 (1–7) | Explain cloud service responsibilities; create a local study folder and verify WSL terminal, exact file path and contents. | In IaaS, customer patches guest OS; SaaS provider handles more infrastructure. Use PowerShell for wsl --list --verbose and Ubuntu for uname -r; pwd and ls -a show location. |
| 2 (8–14) | Save a synthetic log, filter lines, inspect permission bits, capture a demo PID and verify it stops; submit a local system report. | If two lines contain ERROR, grep ERROR app.log followed by wc -l returns 2. 640 = rw-r-----; kill only the captured demo PID. Verify bash -n before run. |
| 3 (15–21) | Draw CIDR, DNS and HTTP flow; serve a local health file then test missing file and stopped server. | /26 contains 64 addresses, not necessarily 64 usable host IPs. A 404 means HTTP reached the server; connection refused is a different failure. Check listener with ss -ltn and correct port. |
| 4 (22–28) | Write a small Python inventory script, unit-test empty and invalid inputs, commit to a local Git branch, review diff. | dict maps keys to values; handle ValueError for expected invalid conversion. git diff shows unstaged changes; git diff --cached shows staged changes. |
| 5 (29–35) | On paper identify a role/trust/permissions chain and diagram EC2, AMI, EBS and the account boundary. | Explicit deny overrides allow; role trust determines who can assume it. EBS storage may persist after stopping compute; check retention in the optional teardown plan. |
| 6 (36–42) | Test local static site and diagram private S3 origin + CloudFront, then trace routes and filters with a sample destination. | Key names identify S3 objects. A more-specific route wins; SG stateful, NACL stateless. Do not make a bucket public merely to test a design; no NAT needed. |
| 7 (43–49) | Use local SQLite/fake Lambda payload and sample metrics/log records. Test invalid input and duplicate identity. | Primary key uniquely identifies rows. Handler validates payload, and duplicate events may need idempotency. Record a sample metric with unit/time and an explicit alert threshold. |
| 8 (50–56) | Cost/security review and static website portfolio: serve local HTML/CSS, capture HTTP response, ensure only intended files are packaged. | Budget = notification, not spending cap. Private origin access control lets CloudFront read permitted objects. A missing CSS file usually needs URL/path/HTTP status inspection. |
| 9 (57–63) | Trace bootstrapping, API, health, scaling and cleanup on a diagram or local mock. Create an incident report and a resource inventory. | User data initializes an instance; health checks determine eligible targets. Never delete an unknown resource; verify ownership, dependencies and exact IDs. |
| 10 (64–70) | Inspect a synthetic paginated inventory, test absent Contents and unknown ownership, verify read-only outputs. | Iterate every page; missing Contents is an empty list. A stopped, tagged synthetic candidate is a report for review, not authorization to delete. |
| 11 (71–77) | Run the Python unit tests in container-app; if Docker is already installed, build and test the loopback service, inspect health and stop exact containers. | Image = template; container = running instance or stopped instance. Named volumes may outlive containers. Avoid down -v unless intentionally deleting disposable volume data. |
| 12 (78–84) | Use terraform-local only: version, init, validate, plan, review, apply and destroy if Terraform is available; otherwise annotate the configuration. | terraform_data is local; plan previews proposed actions and state maps tracked objects. Keep state private. No AWS provider in the required local route. |
| 13 (85–91) | Review the nested sample CI YAML, match test/build/smoke dependency, run local tests and document rollback. | CI fails on nonzero status; needs ties job execution to prerequisites. OIDC token permission alone is not AWS permission. No hosted pipeline is automatically deployed. |
| 14 (92–98) | Run local health failure/recovery, write log evidence, estimate RTO and RPO from a fictional incident. | RTO is tolerated recovery time; RPO is tolerated data loss in time. If 98 of 100 requests succeed, availability for that sample is 98%; it is not a production SLA. |
| 15 (99–105) | Complete capstone using evidence template; review exact source, tests, local health, failure/recovery and cleanup. | If the process is stopped, health checker should fail clearly; restart and repeat. Distinguish executed from reviewed Terraform/CI work. |
| 16 (106–112) | Record five honest interview answers, review a portfolio README and redact sensitive data; complete final self-review. | Describe definition, why it matters, local evidence and limitations. Do not claim job placement, certification or an unexecuted AWS deployment. |

## Additional worked examples for shorter lessons

### Day 10 — users and groups
In Ubuntu use `id`, `id -u`, `id -gn` and `groups`. A fictional UID 1000 and primary GID 1000 are numeric identities, not universal values. For a deployment artifact owned by deploy:app, mode 640 means deploy can edit, app members can read, and others have no access. Directory traversal rights still matter. Compare your own command output, not another user's account data. Do not change user/group membership or system files.

### Day 12 — package management
Read `apt-cache policy bash`: Installed is what the machine has; Candidate is the version APT would choose. `apt-get -s install tree` is a simulation, not an install. Read any proposed Inst/Conf lines or missing-package error; record what would change, then stop. Do not refresh indexes or install packages on a shared machine without permission.

### Day 78 — Terraform lifecycle
Before installing anything, read the supplied local module and identify its input (service name/port), output and terraform_data resource. Sketch desired configuration → plan → reviewed apply → output → destroy. With Terraform already available, use the local project only; if not installed, mark review-only. Do not move AWS credentials into HCL or commit state. A plan reporting no changes after apply is evidence of convergence; destroy must refer to the correct local stack.

### Days 106–112 — interview answer model
Question: An application is unreachable. Answer: I would establish scope and time, check the local listener, then DNS and HTTP response, review logs, and verify the same request after correction. In my local practice, a missing route returned 404 while stopping the service caused a connection failure. I would not claim a live incident unless I had actually handled one. Score your answer: correct concept, specific command/evidence, safe troubleshooting order, honest limitation (one point each).

## Capstone self-assessment (20 points; not a certificate)
Award 0 for absent, 1 for incomplete/review only, 2 for verified evidence on each:
1. Architecture and boundaries; 2. reproducible local setup; 3. unit tests; 4. HTTP health and 404; 5. incident detection; 6. recovery/retest; 7. read-only inventory; 8. Terraform/CI design or execution clearly labeled; 9. cost/security/cleanup; 10. clear README and actual limitations.
Target 16/20 for self-review, then remediate missing items. Do not award yourself executed-tool evidence for a paper design.

## Final QA clarifications (original lessons and PDFs retained)
- **Days 1–4:** use a fresh practice folder when replaying commands with output redirection. VS Code/WSL setup and package updates are optional environment-specific actions, not part of QA. Save open WSL work before any shutdown; do not run administrator commands on shared systems. In Day 4 use read-only report checks if unsure.
- **Day 25:** the example recreates sample.json every run; add the third fictional server to the list in the Python script (not only to the emitted JSON) to retain it on rerun. The expected running count changes from 1 to 2 if the added server is running.
- **Day 28:** use the delivered chapter's corrected Python indentation. Copy the tool.py and test_tool.py sections into separate files. The two local tests passed in QA.
- **Day 34:** sample SSH failure interpretations: Connection timed out can indicate routing/firewall/listener reachability; Permission denied (publickey) indicates authentication rejection; host key verification failure requires independent verification of the server's identity, not bypassing the check. These are fictional examples.
- **Days 2, 29, 33 and 51:** use a paper estimate if the dynamic pricing calculator is inaccessible. Official prices and account eligibility must be reviewed before any live action.
- **Day 75:** verify the named lab volume does not already exist before creating it; use a new name for each learner/session, and delete only the owned disposable volume after checking contents.
- **Day 81:** Day 79 destroys its test resource. To inspect state, first repeat Day 79's local-only reviewed init/plan/apply in a new isolated copy; then inspect and destroy it. Do not inspect or publish existing unrelated state.
- **Linux references:** the [Ubuntu 24.04 manpage repository](https://manpages.ubuntu.com/) is an alternative starting point if GNU pages are inaccessible. Search for bash, cp, chmod, or grep; the locally installed command's man page or --help remains useful.
