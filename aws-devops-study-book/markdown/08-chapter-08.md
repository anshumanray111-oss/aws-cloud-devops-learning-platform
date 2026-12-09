# Chapter 8: AWS Foundations: Account, Global Infrastructure, IAM

Days 29–32 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 8.1 Day 29: Cloud concepts revisited; create a safe AWS account; budgets and MFA

### Learning objectives

Choose a safe account setup and identify cost controls before deployment.

### Concepts

An AWS account is a billing and security boundary. Root identity is powerful; use MFA, avoid root access keys, and use a delegated identity for daily work. Free-plan eligibility and service availability depend on your account; a budget notification may arrive after charges.

### Real-world example

A learning account with a small budget alert can still accrue costs before the alert arrives; the safest default is no deployed resources.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Read AWS Free Tier documentation and the Pricing Calculator. 2. On paper record account plan, allowed Region, proposed services, maximum spend (zero if required) and teardown. 3. Optional: if you already have an account, inspect Billing, enable MFA, configure a budget notification only after reviewing any associated cost, and verify recipient. No cloud resource is required.

### Expected result

A one-page cost guardrail checklist and account protection plan.

### Troubleshooting and cleanup

Never paste passwords or keys into notes. If account eligibility is unclear, stay with local labs. Review billing after cleanup.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier.html)

### Revision

Does a budget alert cap spending?

Which identity should be reserved for necessary account tasks?

Take the interactive daily quiz and explicitly save your own study record.

## 8.2 Day 30: AWS global infrastructure: Regions, AZs, edge locations

### Learning objectives

Distinguish Regions, Availability Zones and edge locations.

### Concepts

A Region is a geographic service area; Availability Zones are isolated locations within a Region connected by low-latency links. Edge locations serve content near users. Resources may be regional, zonal or global. Region selection depends on latency, residency, availability and pricing.

### Real-world example

An app serves India users from Mumbai Region with two Availability Zones, while a CDN caches content near viewers.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw two AZ boxes inside a Region and a CDN edge outside. 2. Add a web server in each AZ and a regional storage service. 3. Simulate failure of one AZ; explain how traffic reaches the other. 4. Compare two Regions on service availability and pricing using official pages.

### Expected result

A diagram and a short justification for region and multi-AZ placement.

### Troubleshooting and cleanup

Do not assume a Region has every service or same price. No live deployment.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://aws.amazon.com/about-aws/global-infrastructure/)

### Revision

Which contains Availability Zones?

What can edge caching improve?

Take the interactive daily quiz and explicitly save your own study record.

## 8.3 Day 31: IAM: users, groups and policies

### Learning objectives

Interpret IAM policy statements, action, resource and condition.

### Concepts

IAM policies describe allowed or denied API actions. An implicit deny applies without an applicable allow. Explicit deny overrides allow. A policy attached to an identity can grant limited access; groups organize permissions for IAM users. Resource policies and other policy layers also affect effective access.

### Real-world example

Allow s3:GetObject on arn:aws:s3:::example-training/readme.txt does not permit s3:PutObject or reading unrelated objects.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write the policy example on paper or in a local JSON file. 2. Decide whether GetObject on readme.txt, PutObject on readme.txt and GetObject on other.txt should pass, assuming no other policies. 3. Add an explicit deny for the example object and reevaluate.

```text
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"s3:GetObject","Resource":"arn:aws:s3:::example-training/readme.txt"}]}
```

### Expected result

Only the first request is allowed before adding the deny. No real policy was attached.

### Troubleshooting and cleanup

Policy simulation assumes the listed policies are the only ones. Real access may depend on resource policy, boundary, organization and session policies.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)

### Revision

What overrides an applicable allow?

What does Resource identify?

Take the interactive daily quiz and explicitly save your own study record.

## 8.4 Day 32: IAM: roles, least privilege and credentials

### Learning objectives

Explain role assumption, temporary credentials and least privilege.

### Concepts

Roles are assumable identities with permission and trust policies. A workload can obtain temporary credentials through a role rather than store keys in files. The trust policy limits who can assume the role; permissions limit what the resulting session can do. Secrets Manager stores secrets and supports rotation patterns but the service can incur charges.

### Real-world example

An EC2 app can receive an instance role permitted to read a specific S3 object, avoiding permanent access keys.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw caller -> role trust check -> temporary session -> S3. 2. List permitted actions and exact resource. 3. Compare a hard-coded secret with a role-based approach. 4. Draft a credential review checklist: MFA, scope, expiration, location and removal.

### Expected result

A least-privilege role design with no real credentials.

### Troubleshooting and cleanup

Never run cloud actions with root credentials or commit .aws files. No role or secret creation is required.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

### Revision

What establishes who may assume a role?

What should a workload prefer?

Take the interactive daily quiz and explicitly save your own study record.
