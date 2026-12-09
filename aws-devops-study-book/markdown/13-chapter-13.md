# Chapter 13: Monitoring, Security and Cost Awareness on AWS

Days 48–52 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 13.1 Day 48: CloudWatch metrics and alarms

### Learning objectives

Distinguish metrics, dimensions, thresholds and alarm states.

### Concepts

A metric is numeric data over time. Dimensions identify a resource or category. An alarm evaluates a metric against a threshold across configured periods; it may be OK, ALARM or insufficient data. Monitoring and notifications can incur costs.

### Real-world example

A CPU alarm with threshold 80% and two consecutive 1-minute breaches ignores an isolated spike.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run a simple local alarm evaluator. 2. Change the sequence to one isolated high sample. 3. Draw a CloudWatch metric and alarm flow. 4. Record metric name, dimension, period, statistic and threshold.

```python
values=[45,82,87,40]
print('ALARM' if any(a>80 and b>80 for a,b in zip(values,values[1:])) else 'OK')
```

### Expected result

ALARM for 82/87; isolated high sample yields OK. This simplified model is illustrative.

### Troubleshooting and cleanup

Real CloudWatch alarms include missing-data treatment and evaluation settings. Avoid creating unnecessary metrics/alarms/SNS subscriptions.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)

### Revision

What does a metric measure?

What helps avoid reacting to a single spike?

Take the interactive daily quiz and explicitly save your own study record.

## 13.2 Day 49: CloudWatch Logs and Week 7 review

### Learning objectives

Filter logs and relate application events to metrics.

### Concepts

Logs capture events and context; metrics summarize counts/latency. CloudWatch Logs organizes streams inside log groups and retention can limit stored history. CloudTrail records supported AWS account and API activities, useful for security investigation. Never log sensitive inputs.

### Real-world example

A spike in failed requests can be investigated by filtering ERROR and comparing timestamps with a deployment.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a synthetic log in a unique practice folder. 2. Count errors and identify last failure. 3. Write a query plan for a log group and CloudTrail event lookup; specify retention and redaction.

```text
lab=$(mktemp -d "$HOME/log49.XXXXXX")
cd "$lab"
printf '%s\n' '10:00 INFO ready' '10:02 ERROR timeout' '10:03 INFO retry' '10:04 ERROR denied' > app.log
grep ERROR app.log | wc -l
grep ERROR app.log | tail -n 1
```

### Expected result

2 and 10:04 ERROR denied. No live ingestion.

### Troubleshooting and cleanup

Time ranges and dimensions must match. Before live logging inspect ingest, retention and query charges; remove only lab log groups after review.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html)

### Revision

What does CloudTrail help answer?

Why set log retention?

Take the interactive daily quiz and explicitly save your own study record.

## 13.3 Day 50: AWS security fundamentals

### Learning objectives

Review cloud security controls and audit evidence.

### Concepts

Shared responsibility means protection differs by service. Apply limited identity permissions, MFA, network boundaries, encryption, patching and logging. CloudTrail event history can support review of changes. Secrets Manager is a managed option with pricing considerations.

### Real-world example

A production bucket should be private, access reviewed and activity investigated when an unexpected policy change appears.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Build a fictitious threat table: stolen key, public bucket, unpatched VM, deleted backup. 2. Match preventive, detective and corrective controls. 3. Draft a CloudTrail event review using actor, action, timestamp, Region and outcome. Never create a public bucket to test exposure.

### Expected result

A security checklist with one control and one evidence item per threat.

### Troubleshooting and cleanup

If a real key is exposed, revoke/rotate through authorized procedures; do not paste the key into a report. Live security tools may incur costs.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

### Revision

Which control protects root account sign-in?

What should you record from an audit event?

Take the interactive daily quiz and explicitly save your own study record.

## 13.4 Day 51: Cost awareness: pricing, Free plan, Cost Explorer, Budgets

### Learning objectives

Estimate cloud costs and understand budget monitoring.

### Concepts

Cloud charges can depend on region, capacity, duration, requests, data movement and retained resources. Free offers are conditional. Pricing Calculator estimates using chosen assumptions; billing data records actual usage. Budget alerts may be delayed and are not hard spending caps.

### Real-world example

Even after stopping a VM, its disk and allocated address might remain billable.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Use Pricing Calculator or a paper table with rows for compute-hours, storage GB-months, requests and transfer. 2. Compare 10 and 100 compute hours using a hypothetical unit price. 3. Record a budget alert plan and cleanup review.

```text
python3 -c "rate=0.02; print(10*rate,100*rate)"
```

### Expected result

0.2 and 2.0 hypothetical currency units; these are arithmetic examples, not current AWS prices.

### Troubleshooting and cleanup

Always check official pricing and account eligibility before launching. Never use estimates as a guarantee of zero cost.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/getting-started.html)

### Revision

What is a budget threshold?

What should cost estimates include?

Take the interactive daily quiz and explicitly save your own study record.

## 13.5 Day 52: Well-Architected Framework overview

### Learning objectives

Apply the six Well-Architected pillars to a small design.

### Concepts

Operational excellence, security, reliability, performance efficiency, cost optimization and sustainability are review perspectives. They help identify tradeoffs and measurable improvements rather than demand the most expensive design.

### Real-world example

For a static website: automate upload, use private origin, track health, cache appropriately, control transfer and remove unused resources.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write one question per pillar for the sample website. 2. Propose one improvement and a verification measure for each. 3. Prioritize two actions by impact and cost.

### Expected result

Six review questions and six actionable checks, with no infrastructure deployed.

### Troubleshooting and cleanup

Avoid assuming every recommendation requires a managed service. Explain tradeoffs for a zero-spend project.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

### Revision

How many pillars are in the framework?

Which pillar focuses on eliminating unused resources?

Take the interactive daily quiz and explicitly save your own study record.
