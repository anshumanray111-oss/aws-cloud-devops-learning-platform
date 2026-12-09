# Chapter 18: CI/CD with GitHub Actions and Project 2

Days 85–91 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 18.1 Day 85: CI/CD concepts

### Learning objectives

Distinguish continuous integration, delivery and deployment.

### Concepts

CI integrates changes frequently and runs automated checks. Continuous delivery produces a releasable artifact with a deliberate release gate; continuous deployment promotes eligible changes automatically. A pipeline should fail fast and record evidence. A green test does not prove production safety by itself.

### Real-world example

A push triggers Python unit tests, then a Docker build and health check; production deployment is separate and requires authorization.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw commit -> checkout -> test -> build -> smoke test -> publish plan -> approval. 2. Mark which steps need credentials and which run locally. 3. Run the provided container-app Python unit tests. 4. Create a deliberate failing test in a disposable copy and check that it exits nonzero; undo the change.

```text
python3 -m unittest -v
```

### Expected result

Successful baseline and meaningful failing test in disposable copy. Deployment not invoked.

### Troubleshooting and cleanup

Keep test fixtures isolated. Never run deploy commands as part of a local syntax exercise.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)

### Revision

What is CI?

What is continuous delivery?

Take the interactive daily quiz and explicitly save your own study record.

## 18.2 Day 86: GitHub Actions basics

### Learning objectives

Read GitHub Actions workflow structure and define least-privilege permissions.

### Concepts

Workflows are YAML files under .github/workflows. Events trigger jobs; jobs run on runners; steps run commands or actions. Workflow permissions control the token. Public standard hosted runner usage is generally included; private repository quotas and paid features must be reviewed.

### Real-world example

A pull request triggers CI with contents: read, no deployment secret and no cloud credentials.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect projects/container-app/.github/workflows/ci.yml. 2. Identify triggers, jobs, runner, steps and permission scope. 3. Draw how the repository reaches the runner. Optional GitHub publication only after review of content and plan/limits; run local tests first.

```text
# In projects/container-app:
python3 -m unittest -v
```

### Expected result

A labeled workflow breakdown and passing local tests. GitHub execution is optional.

### Troubleshooting and cleanup

YAML indentation matters. Do not run arbitrary third-party workflows with credentials. Review action versions and use pinned commits in sensitive deployments.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)

### Revision

Where does a workflow live?

Why restrict workflow token permissions?

Take the interactive daily quiz and explicitly save your own study record.

## 18.3 Day 87: Build and test workflows

### Learning objectives

Construct build/test workflows and interpret failed jobs.

### Concepts

Steps normally execute in order within a job; a failing command prevents later successful-path steps from running. Jobs can declare dependencies with needs. A test should return nonzero on failure. Artifacts can support debugging but may consume storage and contain sensitive details.

### Real-world example

A build job depends on tests so a failing assertion prevents the image build.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect test/build jobs in the supplied workflow. 2. Run unit tests in a fresh copy. 3. Modify one expected response to fail; rerun and capture exit status. 4. Restore that test; run again. 5. Explain needs: test and why the build should not run on failed tests.

```text
python3 -m unittest -v
echo $?
```

### Expected result

Exit 0 for valid tests, nonzero for intentional mismatch, then 0 after restoration.

### Troubleshooting and cleanup

If discovery reports zero tests, inspect test filenames and working directory. Do not hide failure with continue-on-error.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/using-jobs-in-a-workflow)

### Revision

Why use needs: test?

What exit code typically indicates success?

Take the interactive daily quiz and explicitly save your own study record.

## 18.4 Day 88: Secrets and OIDC (no stored AWS keys)

### Learning objectives

Explain secret handling, OIDC and deployment authorization.

### Concepts

OIDC allows a workflow to exchange a trusted identity token for short-lived AWS role credentials. id-token: write permits requesting a token; the AWS role trust and permissions still govern access. Restrict audience and subject to the intended repository, branch or environment. Avoid storing long-lived AWS keys.

### Real-world example

A deploy role trusts a specific protected branch/environment rather than every repository.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write a fictional repo and branch/environment subject, trust requirement and allowed action/resource set. 2. Review the official OIDC example and identify id-token and contents permissions. 3. Design an approval gate before cloud deployment. Do not create a role or run a deployment.

```text
# Conceptual workflow permissions
permissions:
  contents: read
  id-token: write
```

### Expected result

A trust-and-permissions worksheet. No tokens or keys generated.

### Troubleshooting and cleanup

OIDC trust conditions must match actual GitHub environment/branch configuration. Review plan-dependent environment protection features. Avoid broad wildcard subjects.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)

### Revision

Does id-token: write itself grant AWS resource access?

Why constrain the subject claim?

Take the interactive daily quiz and explicitly save your own study record.

## 18.5 Day 89: Docker build in GitHub Actions

### Learning objectives

Build and smoke-test a container from CI configuration.

### Concepts

A CI job can build an image with a Dockerfile and start a short-lived test container bound to a local port. Use a bounded health check retry and cleanup regardless of result. Build-only artifacts do not need registry credentials. Pin trusted base versions and update deliberately.

### Real-world example

The supplied CI tests /health after container launch and cleans up its test container even when the check fails.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect the build job in ci.yml. 2. If Docker available, run equivalent commands locally; otherwise test app.py and inspect YAML. 3. Use a named disposable container and loopback port. 4. Stop the container and record logs if the check fails.

```text
docker build -t course-ci:local .
docker run -d --rm --name course-ci89 -p 127.0.0.1:8115:8080 course-ci:local
curl --retry 5 --retry-connrefused http://127.0.0.1:8115/health
docker stop course-ci89
```

### Expected result

Health status ok; no remaining named container.

### Troubleshooting and cleanup

If port occupied choose another. Use failure-safe cleanup in CI; avoid pruning unrelated images/volumes.

### Free resource

[Official or free reference](https://docs.docker.com/build/ci/github-actions/)

### Revision

What does a smoke test verify?

Why use cleanup even on failure?

Take the interactive daily quiz and explicitly save your own study record.

## 18.6 Day 90: Deployment pipelines

### Learning objectives

Design a safe release pipeline, environment gate and rollback.

### Concepts

Deployment takes a validated artifact to an environment. Separate build from deployment so the same tested version is promoted. Explicit approval, immutable identifiers, least privilege and rollback steps reduce risk. A rollback should restore compatible app/config and verify health.

### Real-world example

A release candidate image is tagged by commit; deployment approval promotes the exact tested digest; a failed health check restores previous digest.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a release checklist with commit, test evidence, artifact identity, destination, operator approval, cost check and rollback target. 2. Rehearse a local rollback by serving version A then version B in a copy of the static site. 3. Verify content and restore A. 4. Inspect the supplied design-only deployment notes. No cloud deployment.

### Expected result

A before/after verification record and decision gate. No live resources.

### Troubleshooting and cleanup

GitHub environment approvals depend on plan and repo settings. If unavailable, require manual documented review. Never place a deployment credential in PR workflow.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/deployment/targeting-different-environments/managing-environments-for-deployment)

### Revision

What should rollback restore?

Why promote exact artifact identity?

Take the interactive daily quiz and explicitly save your own study record.

## 18.7 Day 91: Project 2 completion: Dockerized app with CI/CD

### Learning objectives

Complete the container/CI portfolio project and document evidence.

### Concepts

A meaningful project contains source, tests, container configuration, workflow, architecture, run instructions, health output and cleanup. GitHub-side validation is optional but should be accurately labeled. CI validates changes without granting cloud deployment permission.

### Real-world example

A portfolio repository demonstrates local Python app, image build and workflow that tests before build.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/container-app and run unit tests. 2. Follow README for local service, optional Docker and CI. 3. Fill evidence section with actual output; check .gitignore and .dockerignore. 4. If choosing GitHub, review billing/settings, publish only safe files and inspect Actions results. 5. Take Week 13 assessment.

```text
python3 -m unittest -v
git status --short
```

### Expected result

A reproducible project README and verified local tests. Git status works only if you initialized a repo.

### Troubleshooting and cleanup

Never claim GitHub workflow executed remotely if it was only reviewed locally. Remove only demo containers/volumes and any optional temporary resources.

### Free resource

[Official or free reference](https://docs.github.com/en/actions/quickstart)

### Revision

What belongs in project evidence?

What should PR CI lack by default?

Take the interactive daily quiz and explicitly save your own study record.
