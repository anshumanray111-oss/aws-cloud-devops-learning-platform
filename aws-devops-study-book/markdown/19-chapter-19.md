# Chapter 19: Cloud Operations

Days 92–98 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 19.1 Day 92: Monitoring concepts and tools

### Learning objectives

Choose useful service metrics, objectives and alerts.

### Concepts

Monitoring measures behavior over time. Availability, latency, error rate and saturation are useful signals. A service-level indicator is a measured behavior; an objective is a target for that indicator. Alerts should represent actionable symptoms rather than every tiny fluctuation.

### Real-world example

For 1000 requests and five errors, success rate is 99.5%. Compare to your service objective and record error count and latency.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the sample calculation. 2. Change errors to 20 and compare. 3. Draft a dashboard for requests, errors, latency and CPU, and identify which signals need alarms. 4. Decide a reasonable review window.

```python
requests=1000
errors=5
print(f'Success: {(requests-errors)/requests*100:.1f}%')
```

### Expected result

Success: 99.5%; with 20 errors 98.0%.

### Troubleshooting and cleanup

Guard division by zero for no requests and distinguish no data from perfect health. Monitor costs for live metrics and alarms.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)

### Revision

What is a service-level indicator?

Why avoid alerts on every spike?

Take the interactive daily quiz and explicitly save your own study record.

## 19.2 Day 93: Logging and log analysis

### Learning objectives

Analyze structured logs and connect events to incidents.

### Concepts

Useful logs include timestamp, severity, request identifier and safe context. Structured JSON is easier to filter programmatically. Never record passwords, authorization headers or personal data unnecessarily. Select relevant timestamps and correlate with metrics and releases.

### Real-world example

Three sample requests contain one error linked to a request ID. A filter identifies the failed request without revealing payload secrets.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Save the local Python example. 2. Run it to filter errors, then count severity. 3. Write a log retention and redaction policy for a fictional service. 4. If using CloudWatch later, scope query and review ingest/query/retention prices.

```python
logs=[{'time':'10:00','level':'INFO','id':'r1'},{'time':'10:01','level':'ERROR','id':'r2'},{'time':'10:03','level':'INFO','id':'r3'}]
print([r for r in logs if r['level']=='ERROR'])
```

### Expected result

One ERROR record with id r2.

### Troubleshooting and cleanup

Normalize time zone and validate log shape. Do not copy real logs containing secrets into a portfolio.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html)

### Revision

Which field helps correlate requests?

Why redact logs?

Take the interactive daily quiz and explicitly save your own study record.

## 19.3 Day 94: Security fundamentals for operations

### Learning objectives

Apply operational least privilege, patching and secure defaults.

### Concepts

Operational security includes identity control, network restrictions, patched trusted images, encryption, backup verification and auditable changes. Defense in depth assumes one safeguard may fail. Changes should be scoped and validated.

### Real-world example

An internet-facing app uses a non-root container, limited network exposure, private data and monitored failed requests.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Review the provided container-app Dockerfile and README. 2. Identify runtime user, exposed port, build context exclusions and dependencies. 3. Make a threat-control-evidence matrix. 4. Draft a patching change with test and rollback. No real secrets used.

### Expected result

A security review with four concrete improvements and evidence.

### Troubleshooting and cleanup

Do not scan or change systems you do not own. Keep credentials, state, keys and private logs out of public evidence.

### Free resource

[Official or free reference](https://docs.docker.com/build/building/best-practices/)

### Revision

Why run a service as a non-root user?

What is defense in depth?

Take the interactive daily quiz and explicitly save your own study record.

## 19.4 Day 95: IAM best practices audit

### Learning objectives

Audit a least-privilege IAM design and identify risky grants.

### Concepts

Audit identity policies against intended job duties. Look for wildcard actions/resources, unused access, long-lived credentials and unclear trust. Effective access includes other policy layers, so a review must state its scope. CloudTrail can help verify changes.

### Real-world example

A backup reader needs GetObject on a particular prefix; s3:* on * is far broader than required.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draft an imagined broad S3 policy with s3:* on *. 2. Replace it with the limited read-only statement below. 3. List three allowed/denied example requests and identify contexts where additional policy could matter. 4. Write evidence from an imagined CloudTrail change event.

```text
{"Effect":"Allow","Action":"s3:GetObject","Resource":"arn:aws:s3:::example-lab/reports/*"}
```

### Expected result

Read reports/a allowed in simple model; write and unrelated prefix denied.

### Troubleshooting and cleanup

Never modify real IAM policies without owner review, tested fallback and authorization. This is a design exercise.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

### Revision

What violates least privilege?

Why examine trust separately from permissions?

Take the interactive daily quiz and explicitly save your own study record.

## 19.5 Day 96: Troubleshooting methodology

### Learning objectives

Use an incident lifecycle: detect, triage, mitigate, recover and learn.

### Concepts

Incidents require scope and impact assessment, ownership, communication, evidence preservation and a minimal mitigation. Validate recovery with user-facing checks. A post-incident review captures causes, timeline and improvements without hiding uncertainty.

### Real-world example

An API returns 500 after a configuration change; revert only the change, validate health and preserve the before/after evidence.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the local container-app or Day 18 server. 2. Request a missing endpoint and note response. 3. Simulate a deployment mistake by editing a disposable copy of an HTML page. 4. Restore known-good copy and validate response/content. 5. Write a timeline and mitigation/recovery report.

### Expected result

Clear distinction between symptom, cause, corrective action and recovery evidence.

### Troubleshooting and cleanup

Do not intentionally disrupt shared services. Confirm impact and maintain a rollback path before changes.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html)

### Revision

What comes before making changes?

What demonstrates recovery?

Take the interactive daily quiz and explicitly save your own study record.

## 19.6 Day 97: Cost optimization

### Learning objectives

Calculate resource usage scenarios and propose cost optimizations.

### Concepts

Cost optimization matches capacity and retention to need. Measure utilization, use appropriate sizing, avoid unnecessary data transfer and remove unused resources only after approval. Savings plans/reservations are commitments, so verify requirements and pricing before purchasing. A beginner course requires no purchase.

### Real-world example

A fictional job runs 20 instead of 100 hours after scheduling; compute cost reduces under constant unit rate but storage may remain.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Calculate hypothetical compute cost before/after. 2. Add fixed storage cost. 3. Rank three improvements: stop idle compute, reduce unneeded copies, choose caching. 4. Explain tradeoffs with availability and retention.

```python
rate=0.03
for hours in [100,20]:
    print(round(hours*rate+2,2))
```

### Expected result

5.0 and 2.6 hypothetical units. Not an AWS price quote.

### Troubleshooting and cleanup

Check real prices and service eligibility. Do not delete production backups or commit to a paid plan merely to meet a cost target.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://aws.amazon.com/aws-cost-management/)

### Revision

Why can storage cost remain when compute stops?

What is the first optimization step?

Take the interactive daily quiz and explicitly save your own study record.

## 19.7 Day 98: Cloud operations review

### Learning objectives

Validate backup recovery and review disaster recovery concepts.

### Concepts

Recovery Point Objective (RPO) describes tolerated data loss in time; Recovery Time Objective (RTO) describes target time to restore service. A backup is valuable only if it can be restored and verified. Document owner, location, retention, restoration steps and a recovery test.

### Real-world example

Daily backup may imply up to a day of lost changes in a scenario; a restore drill measures if service meets its RTO.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In a new directory create a sample report, copy to backup and calculate hash. 2. Alter the live file. 3. Restore to a separate path and compare. 4. Time your manual steps; record observed recovery and proposed RPO/RTO. 5. Take weekly quiz.

```text
lab=$(mktemp -d "$HOME/recover98.XXXXXX")
cd "$lab"
printf 'important demo\n' > report.txt
cp report.txt backup.txt
printf 'corrupt example\n' > report.txt
cp backup.txt restored.txt
cmp backup.txt restored.txt
sha256sum backup.txt restored.txt
```

### Expected result

Identical hash and cmp success; restore evidence recorded. No AWS snapshots created.

### Troubleshooting and cleanup

Restore to a new path first to protect the original. Check dependencies and permissions; actual disaster recovery includes more than file backup.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html)

### Revision

What does RPO describe?

Why perform restore tests?

Take the interactive daily quiz and explicitly save your own study record.
