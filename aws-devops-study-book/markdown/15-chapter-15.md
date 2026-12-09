# Chapter 15: AWS CLI and Boto3

Days 64–70 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 15.1 Day 64: AWS CLI v2 installation on WSL

### Learning objectives

Understand AWS CLI command syntax and verify installation safely.

### Concepts

AWS CLI v2 translates service commands into authenticated AWS APIs. Command structure is aws service operation options. Installation depends on operating system and architecture. Running --version or help is local; service API calls require correctly scoped credentials and may have effects.

### Real-world example

aws ec2 describe-instances is a read operation, while run-instances creates compute.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In Ubuntu check uname -m and aws --version. 2. If CLI is absent, read official installation instructions, select your architecture, verify source and signature before installing on your own machine. 3. Practice command syntax with --help. Do not execute a cloud operation today.

```text
uname -m
command -v aws && aws --version
# If present:
aws help
```

### Expected result

Architecture and AWS CLI version, or record that installation is pending. Help may require man support.

### Troubleshooting and cleanup

If CLI unavailable, complete the paper syntax exercise. Avoid arbitrary installation scripts; check official guidance and paths.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)

### Revision

What does aws --version require?

Which operation name is read-only in typical EC2 use?

Take the interactive daily quiz and explicitly save your own study record.

## 15.2 Day 65: AWS CLI configuration, profiles and credential safety

### Learning objectives

Separate profiles, Region selection and credential safety.

### Concepts

A named profile stores configuration choices. IAM Identity Center or approved role federation can provide temporary credentials; access keys must not be embedded in code or shared. Confirm account and Region before service calls. Credential providers have precedence rules.

### Real-world example

An engineer uses a learning profile and read-only permission; a separate production profile is never selected accidentally.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write a mock configuration with profile learning and Region ap-south-1. 2. Run aws configure list-profiles if installed; no secret values needed. 3. Optional approved account: use aws configure sso, sign in through the organization's legitimate provider, verify identity with sts get-caller-identity and logout when done. Do not paste identity output into a public portfolio.

```text
aws configure list-profiles
# Optional, after authorization only:
# aws configure sso --profile learning
# aws sts get-caller-identity --profile learning
```

### Expected result

Profile names only, or fictional plan if CLI absent. Check Region explicitly.

### Troubleshooting and cleanup

Do not use root credentials. Expired session requires reauthentication; AccessDenied calls for permission review, not policy widening.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)

### Revision

What should be confirmed before service calls?

What is preferred for daily human access?

Take the interactive daily quiz and explicitly save your own study record.

## 15.3 Day 66: AWS CLI: S3 and EC2 commands

### Learning objectives

Read a CLI JSON inventory and practice filtering commands.

### Concepts

CLI output can be JSON, text or table. JMESPath --query selects nested fields; pagination matters for complete inventories. Read-only list/describe operations are preferable before mutations. A simulated response teaches field navigation with no account.

### Real-world example

An EC2 response contains Reservations, each with Instances and State.Name. Flatten before counting.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the local Python example. 2. Write a hypothetical describe query selecting instance IDs and states. 3. Optional read-only CLI with approved profile: describe-instances and list-buckets. Do not create or delete anything.

```text
data={'Reservations':[{'Instances':[{'InstanceId':'i-demo','State':{'Name':'stopped'}}]}]}
for group in data['Reservations']:
    for instance in group['Instances']:
        print(instance['InstanceId'],instance['State']['Name'])
# Optional CLI example: aws ec2 describe-instances --profile learning --region ap-south-1 --query 'Reservations[].Instances[].[InstanceId,State.Name]'
```

### Expected result

i-demo stopped. A real query should use the approved Region and scope.

### Troubleshooting and cleanup

Nested response keys differ by operation. Handle empty lists and pagination. Avoid displaying confidential resource identifiers publicly.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)

### Revision

What does --query do?

Why handle pagination?

Take the interactive daily quiz and explicitly save your own study record.

## 15.4 Day 67: Boto3 introduction

### Learning objectives

Understand Boto3 sessions, clients and local mock responses.

### Concepts

Boto3 is the AWS SDK for Python. A session discovers configuration and credentials; a client exposes API operations. Use botocore Stubber to test operation responses without network calls. A simple fake object can also model application logic.

### Real-world example

A report calls list_buckets; a fake client's response demonstrates sorting bucket names locally.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the fake-client example using standard Python. 2. Inspect official Boto3 installation docs; optional in a venv install boto3 from trusted package index. 3. Compare fake client and boto3.Session(profile_name='learning').client('s3'). Do not call a real client today.

```python
class FakeS3:
    def list_buckets(self):
        return {'Buckets':[{'Name':'demo-b'},{'Name':'demo-a'}]}
def names(client):
    return sorted(b['Name'] for b in client.list_buckets()['Buckets'])
print(names(FakeS3()))
```

### Expected result

['demo-a','demo-b']; no credentials or network required.

### Troubleshooting and cleanup

API response differs by service. If package installation unavailable, keep the fake client. A mock verifies code logic, not remote authorization.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/quickstart.html)

### Revision

What is a Boto3 client?

What does a fake client test?

Take the interactive daily quiz and explicitly save your own study record.

## 15.5 Day 68: Boto3: S3 automation

### Learning objectives

Process S3 inventory safely with pagination and prefix filters.

### Concepts

Objects may span multiple result pages. list_objects_v2 responses can omit Contents when empty. A script should iterate all pages and sum sizes, filtering explicit prefixes. For live operations use read-only permissions and approved buckets.

### Real-world example

Two sample pages include three objects; total bytes can be calculated without downloading object data.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the fixture-based inventory code. 2. Add an empty page and a different prefix. 3. Compare to the SDK paginator design. 4. Optional live read-only with approved bucket and profile, use get_paginator('list_objects_v2') with Bucket and Prefix; avoid downloading sensitive content.

```python
pages=[{'Contents':[{'Key':'docs/a','Size':20},{'Key':'images/x','Size':40}]},{'Contents':[{'Key':'docs/b','Size':15}]},{}]
items=[o for p in pages for o in p.get('Contents',[]) if o['Key'].startswith('docs/')]
print(len(items),sum(o['Size'] for o in items))
```

### Expected result

2 35 bytes; empty page causes no failure.

### Troubleshooting and cleanup

Handle AccessDenied and absent keys, not broad policy changes. Inventory is read-only but live requests may incur charges.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/services/s3/paginator/ListObjectsV2.html)

### Revision

What should happen for a page missing Contents?

Why use Prefix?

Take the interactive daily quiz and explicitly save your own study record.

## 15.6 Day 69: Boto3: EC2 automation

### Learning objectives

Summarize EC2 state and design guarded automation.

### Concepts

EC2 automation should inspect resources, require explicit IDs/tags and present a proposed action before mutation. A DryRun option on supported EC2 operations checks permissions without performing the requested action; it is not a price or state guarantee.

### Real-world example

A script lists stopped instances, excluding unknown ownership, but never terminates them automatically.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the sample inventory. 2. Add a running and untagged record. 3. Write criteria for cleanup candidates and a manual approval step. Optional authorized read-only describe call; no mutation required.

```python
items=[{'id':'i-demo1','state':'stopped','owner':'lab'},{'id':'i-shared','state':'stopped','owner':'unknown'},{'id':'i-demo2','state':'running','owner':'lab'}]
candidates=[r['id'] for r in items if r['state']=='stopped' and r['owner']=='lab']
print(candidates)
```

### Expected result

['i-demo1'] as a candidate only. Unknown owner excluded.

### Troubleshooting and cleanup

Never use a bulk terminate script for this course. Verify ownership, account, Region, tags, backups and dependencies independently.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/services/ec2/client/describe_instances.html)

### Revision

What should a cleanup candidate list do?

What does DryRun on supported EC2 actions check?

Take the interactive daily quiz and explicitly save your own study record.

## 15.7 Day 70: Project: AWS cleanup and inventory script

### Learning objectives

Deliver an inventory report with a reviewable cleanup plan.

### Concepts

An automation project should separate inventory collection, classification, reporting and actual action. Read-only operation is the default. Include explicit simulation vs live evidence, unit tests and error handling. Cleanup is performed only after separate verified authorization.

### Real-world example

An inventory script flags stopped tagged test resources but generates a report instead of deleting them.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/inventory. 2. Run python3 inventory.py sample.json and python3 -m unittest -v from its folder. 3. Add a sample resource, confirm unknown ownership exclusion. 4. Write a README note on extending pagination for live data, permission limits, cost and manual cleanup. Take Week 10 quiz.

### Expected result

JSON report with candidates and reasons, tests pass, no live cloud API calls.

### Troubleshooting and cleanup

If source JSON invalid, correct the fixture; never add secrets. Retain only sanitized evidence. Any real account inventory should be approved and read-only.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html)

### Revision

What should default automation be?

Why unit-test unknown ownership?

Take the interactive daily quiz and explicitly save your own study record.
