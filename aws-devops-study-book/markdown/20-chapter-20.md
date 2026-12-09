# Chapter 20: Capstone Project

Days 99–105 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 20.1 Day 99: Capstone: plan and requirements

### Learning objectives

Define capstone requirements, boundaries and acceptance criteria.

### Concepts

A capstone integrates skills into one reproducible delivery. Write a problem statement, users, assumptions, acceptance checks, cost constraints and documentation plan. The supplied capstone combines local Python service, tests, Docker/CI design, Terraform local state, mock inventory and operational evidence. Optional AWS deployment is a distinct extension.

### Real-world example

An internal service answers /health and displays a small portfolio message; local infrastructure metadata describes name and port, and CI verifies changes.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/capstone/README.md. 2. Create a checklist of source, health, tests, IaC, CI, monitoring, security and recovery. 3. Define a local zero-spend route plus optional cloud architecture. 4. Record success as measurable checks.

### Expected result

A project charter with seven verifiable criteria and no paid requirements.

### Troubleshooting and cleanup

Avoid expanding to Kubernetes or multiple paid services. Clearly label local versus cloud results.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

### Revision

What should acceptance criteria be?

What is the primary capstone route?

Take the interactive daily quiz and explicitly save your own study record.

## 20.2 Day 100: Capstone: architecture design

### Learning objectives

Draw capstone architecture and data flow.

### Concepts

Separate development path (Git -> tests -> build) from request path (browser -> app -> response). Draw Terraform desired configuration and state boundary separately from runtime. Add monitoring, health and rollback pathways. Cloud extension can include approved compute/network, IAM role and logs after cost review.

### Real-world example

Local client uses loopback to reach a containerized app; the pipeline runs tests and smoke checks; Terraform owns local demo metadata.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect the capstone README architecture. 2. Draw your own diagram with request path, CI, IaC, logs and recovery. 3. Label local and optional AWS segments, protocol, trust boundaries and cost risks. 4. Explain isolation and failure points.

### Expected result

Diagram traces request and change paths independently.

### Troubleshooting and cleanup

Do not depict Terraform as serving app requests. Private data and credentials stay outside the diagram.

### Free resource

[Official or free reference](https://aws.amazon.com/architecture/)

### Revision

What does the CI path represent?

What is a trust boundary?

Take the interactive daily quiz and explicitly save your own study record.

## 20.3 Day 101: Capstone: build infrastructure

### Learning objectives

Implement and validate local infrastructure metadata.

### Concepts

A local IaC module can describe service name and port without provisioning live AWS resources. It demonstrates configuration, validation, plan and state lifecycle. The AWS design uses separate HCL to prevent accidental cloud changes in the local exercise.

### Real-world example

Change a module input and inspect the resulting plan before apply.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In projects/terraform-local inspect module and variables. 2. If Terraform installed, run init, validate and plan with service_name=capstone. 3. Review local-only resource and apply; inspect output. 4. Record exact output. Destroy when done. If no Terraform, inspect expected plan and mark design reviewed rather than executed.

```text
terraform init
terraform validate
terraform plan -var='service_name=capstone' -out=capstone.plan
terraform apply capstone.plan
terraform output
terraform destroy
```

### Expected result

Local-only state/output, then removal, or labeled design review.

### Troubleshooting and cleanup

Check correct folder and absence of AWS provider before apply. Do not commit state/plan. Any optional AWS stack follows Day 83 approval and cleanup.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/language/modules)

### Revision

Why use distinct local and AWS folders?

What proves the local lifecycle?

Take the interactive daily quiz and explicitly save your own study record.

## 20.4 Day 102: Capstone: application and CI/CD

### Learning objectives

Run the app and connect it to CI evidence.

### Concepts

Automate checks with unit tests and container smoke tests. Maintain consistent port/configuration between local service and image. CI workflow permissions should support checkout and test without cloud deployment rights. Deploying a real artifact requires explicit destination review.

### Real-world example

A commit changes the portfolio message while health stays stable; unit tests detect a mismatched response.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/container-app. 2. Run Python tests and local service, request /health and /. 3. Stop service. Optional Docker build/smoke and GitHub workflow with free allowance review. 4. Inspect CI job dependencies and rollback plan. Attach actual output to capstone evidence.

```text
python3 -m unittest -v
python3 app.py
# Terminal B: curl http://127.0.0.1:8080/health
```

### Expected result

Tests pass, health JSON status ok. Record Docker/CI as executed only if actually run.

### Troubleshooting and cleanup

Use another local port if occupied. Keep secrets outside application, image and logs. Stop named demo resources after checks.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)

### Revision

What should happen when unit tests fail?

What must a release record identify?

Take the interactive daily quiz and explicitly save your own study record.

## 20.5 Day 103: Capstone: monitoring and security

### Learning objectives

Add service-health checking, security review and incident evidence.

### Concepts

Monitoring checks service outputs and maps failures to actionable evidence. A lightweight local check reports success or failure to the terminal. Security review covers bind address, runtime identity, secrets, input validation and logging. Simulated failure can validate detection without affecting external systems.

### Real-world example

A local checker succeeds while service is listening, then gives a controlled failure after the process stops.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In terminal A run container-app/app.py. 2. In terminal B run capstone/check_health.py against the local /health URL. 3. Stop server; repeat checker and observe failure. 4. Restart and verify recovery. 5. Add a threat-control-evidence table and redact logs.

```text
python3 check_health.py http://127.0.0.1:8080/health
# after stopping app, run it again
```

### Expected result

Healthy result first, nonzero failure when stopped, healthy after restart.

### Troubleshooting and cleanup

If timeout, check URL, port and listener. Do not aim this demo checker at third-party endpoints; use loopback. No AWS alarms required.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)

### Revision

What should a health checker return on failure?

Why rehearse recovery?

Take the interactive daily quiz and explicitly save your own study record.

## 20.6 Day 104: Capstone: documentation and README

### Learning objectives

Write a reproducible capstone README and operational runbook.

### Concepts

Documentation should enable a reviewer to reproduce a result without private context. Include architecture, prerequisites, exact commands, expected outputs, evidence, known limitations, cost and cleanup. A runbook describes troubleshooting and rollback steps.

### Real-world example

A reviewer can run Python tests, start service, query health and stop it without access to an AWS account.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Fill projects/capstone/EVIDENCE_TEMPLATE.md. 2. Record OS/tool versions, actual results and known limitations. 3. Include diagram and local rollback instructions. 4. Verify file list contains no secrets, plans or private logs. 5. Ask a reviewer to follow the README from a clean copy if possible.

### Expected result

A sanitized, reproducible README and evidence checklist.

### Troubleshooting and cleanup

Do not include unexecuted commands as completed evidence. Use example account IDs only if required and label them fictional.

### Free resource

[Official or free reference](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

### Revision

What should a runbook include?

What should be recorded if a tool is unavailable?

Take the interactive daily quiz and explicitly save your own study record.

## 20.7 Day 105: Capstone: publish and review

### Learning objectives

Review capstone acceptance, cleanup and presentation.

### Concepts

Final review checks requirements against evidence. Separate passing, failed and untested checks, and report cleanup. A portfolio can be shared once secrets, generated private artifacts and sensitive data are excluded. Present tradeoffs and learning outcomes in a short walkthrough.

### Real-world example

Demonstrate local health, unit tests, diagram and IaC design; explain optional AWS plan and how you would verify deployment safely.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run final local tests and checklist. 2. Confirm no named test processes, containers or local Terraform resources remain. 3. For optional cloud work reconcile every resource and billing; otherwise record no live resources created. 4. Prepare a three-minute presentation. 5. Optional publish only sanitized project files; take Week 15 assessment.

### Expected result

Acceptance checklist with evidence and unresolved issues. No auto-completion.

### Troubleshooting and cleanup

If anything fails, record failing step and revisit it. Do not publish state, secrets or invented metrics.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.github.com/en/repositories/creating-and-managing-repositories)

### Revision

What does an untested check mean?

What belongs in cleanup evidence?

Take the interactive daily quiz and explicitly save your own study record.
