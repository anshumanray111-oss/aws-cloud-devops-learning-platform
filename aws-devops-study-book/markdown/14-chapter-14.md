# Chapter 14: AWS Consolidation and Project 1: S3 Static Website

Days 53–63 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 14.1 Day 53: Project 1 planning: S3 static website architecture

### Learning objectives

Plan a static website portfolio project with measurable acceptance criteria.

### Concepts

A project needs users, scope, architecture, requirements, budget and acceptance checks. For a static site, files are the deployable artifact. A private S3 origin behind CloudFront can preserve Block Public Access; CloudFront and S3 usage still need pricing checks.

### Real-world example

A personal portfolio displays a project summary and links, with no personal private data or credentials.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/static-site/README.md in the delivered project. 2. Draw browser -> local web server for free practice and CDN -> private object storage for optional AWS. 3. List acceptance: index 200, CSS 200, no secret files, cleanup inventory. 4. Estimate live service costs before deciding.

### Expected result

A one-page project design and checklist. Use the provided source assets on Day 54.

### Troubleshooting and cleanup

Do not buy a domain or create service resources for the free route. Use only sample portfolio text.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-management.html)

### Revision

Which architecture keeps S3 objects private?

What makes an acceptance criterion useful?

Take the interactive daily quiz and explicitly save your own study record.

## 14.2 Day 54: Project 1 build: S3 website

### Learning objectives

Build, inspect and test the static website locally.

### Concepts

HTML defines structure, CSS controls styling, and a local HTTP server verifies the asset paths. Publishing files to S3 changes the delivery location, not how a browser interprets HTML. Correct content types matter.

### Real-world example

A broken stylesheet path causes plain-looking content even though HTML responds with 200.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Copy the provided projects/static-site files into a fresh WSL folder or navigate to a copy. 2. Run the server from the directory containing index.html. 3. Check the page, stylesheet and a missing path. 4. Stop the server. Optional AWS: after cost review, create a uniquely named private bucket with Block Public Access enabled, upload only index.html and style.css, verify object metadata in console; do not enable public access.

```text
python3 -m http.server 8110 --bind 127.0.0.1
# separate terminal:
curl -I http://127.0.0.1:8110/
curl -I http://127.0.0.1:8110/style.css
```

### Expected result

Both return 200 locally; page renders styled. Optional upload is private and not a public URL.

### Troubleshooting and cleanup

Run from correct folder; if port in use change it. Remove uploaded objects and the tagged lab bucket if you stop before Day 55, including versions, and recheck costs.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html)

### Revision

What should you check when CSS is missing?

Why upload only expected files?

Take the interactive daily quiz and explicitly save your own study record.

## 14.3 Day 55: Project 1 add-on: CloudFront, validation and cleanup

### Learning objectives

Describe secure CDN delivery, validation and cleanup.

### Concepts

CloudFront can serve objects from a private S3 REST origin using origin access control and a bucket policy restricted to that distribution. Configure index.html as default root object and HTTPS behavior. Changes may require time to propagate.

### Real-world example

A viewer fetches index.html through the distribution while direct anonymous object access remains denied.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

Free route: 1. Draw request and cache path. 2. Modify local index.html to add a visible version, reload; explain TTL and invalidation. Optional live only after pricing/account review: use the tagged Day 54 bucket, create a CloudFront distribution with S3 REST origin, OAC and restricted bucket policy, default root index.html, HTTPS redirect; wait for deployment, test distribution hostname, confirm bucket stays private. Disable/delete distribution, remove lab policy/OAC if unused, empty all bucket versions and remove bucket. Check billing/other lab resources.

### Expected result

Local page version changes; optional live validation records HTTPS status and private origin. Cleanup inventory is mandatory.

### Troubleshooting and cleanup

CloudFront deletion may require waiting for disable to deploy. Do not weaken Block Public Access. Skip live if unable to confirm cost and cleanup.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)

### Revision

What does OAC authorize?

Why wait after disabling a distribution?

Take the interactive daily quiz and explicitly save your own study record.

## 14.4 Day 56: Week 8 review and documentation

### Learning objectives

Document Project 1 and evaluate its evidence.

### Concepts

A portfolio README should identify the problem, architecture, prerequisites, run steps, expected result, troubleshooting and cost/cleanup. Label simulations and live deployment accurately. Evidence can be screenshots or command output with sensitive details removed.

### Real-world example

A local website repository can demonstrate HTML asset delivery plus a cloud deployment design without pretending a cloud service was provisioned.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Fill in the Project 1 README template. 2. Record local command output and architecture diagram. 3. Add a cost table and cleanup checklist. 4. Check git status before any optional public push; redact account IDs and sensitive content. 5. Take Week 8 assessment.

### Expected result

A reproducible README and evidence of local tests or actual optional deployment.

### Troubleshooting and cleanup

Never publish keys or false claims about completed AWS deployment. Fix missing steps before marking project verified.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

### Revision

What should a portfolio say about a local simulation?

What is a useful README?

Take the interactive daily quiz and explicitly save your own study record.

## 14.5 Day 57: EC2 web server (Nginx) with user data

### Learning objectives

Explain EC2 bootstrap scripts and verify a local web page.

### Concepts

User data can initialize an EC2 instance at launch. Cloud-init commonly processes scripts on first boot. A bootstrap must handle package prerequisites, log failures and avoid secrets. Nginx is a web server that can serve an index file. Security group and route settings govern reachability.

### Real-world example

A deploy script installs a web server and writes known content, then an HTTP check validates success.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In a fresh folder write a bootstrap example on paper: update package metadata, install nginx, write index and enable service. 2. Use local Python HTTP server to validate the same asset without root. 3. Identify how to inspect cloud-init output in a hypothetical live deploy. Optional live EC2 follows Day 34 cost/termination rules; terminate and check disks/addresses.

```text
lab=$(mktemp -d "$HOME/bootstrap57.XXXXXX")
cd "$lab"
printf '<h1>Bootstrapped</h1>\n' > index.html
python3 -m http.server 8111 --bind 127.0.0.1
# Terminal B: curl http://127.0.0.1:8111/
```

### Expected result

Header visible; explain Nginx vs local Python web server. Stop server.

### Troubleshooting and cleanup

If bootstrap is incomplete, inspect cloud-init status/logs and package repository connectivity before retry. Do not run an install script on an unknown host.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html)

### Revision

What is user data for?

What verifies web delivery?

Take the interactive daily quiz and explicitly save your own study record.

## 14.6 Day 58: Load balancing and Auto Scaling concepts

### Learning objectives

Model load balancing, health checks and automatic scaling.

### Concepts

A load balancer distributes traffic to healthy targets. Health checks remove unhealthy targets from rotation. Auto Scaling adjusts capacity according to policies, health and limits. A scaling design requires minimum, maximum and desired capacity plus a cost review.

### Real-world example

Two targets handle requests; when target B fails health checks only A receives traffic.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Simulate target health using a local script. 2. Assign example desired=2, min=1, max=3 and explain a scale-out condition. 3. Draw ALB listener -> target group -> EC2 instances across AZs. Do not create load balancer or scaling group.

```python
targets={'a':True,'b':False,'c':True}
healthy=[k for k,v in targets.items() if v]
print([healthy[i%len(healthy)] for i in range(6)])
```

### Expected result

['a','c','a','c','a','c']; unhealthy b excluded.

### Troubleshooting and cleanup

A real load balancer algorithm may differ. ELB, EC2 capacity and data may cost money; include deletion dependencies in any live plan.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html)

### Revision

What is the role of a health check?

What does maximum capacity bound?

Take the interactive daily quiz and explicitly save your own study record.

## 14.7 Day 59: Serverless mini-project

### Learning objectives

Connect API Gateway concepts with an event-driven handler.

### Concepts

An API gateway receives requests, routes them to integrations, and can enforce authorization and throttling. Lambda integrations translate a request to an event and return status/body. Separate input validation, response shape and permissions.

### Real-world example

A /sum endpoint accepts JSON values and returns a JSON count and sum.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run the local handler below using a fake event. 2. Try invalid JSON and confirm a 400. 3. Draw HTTP client -> API Gateway -> Lambda -> optional data store. 4. Explain permission, logs and resource cleanup. No API deployment is required.

```python
import json
def handler(event,context):
    try:
        body=json.loads(event.get('body','{}'))
        nums=body['values']
        if not isinstance(nums,list) or not all(type(n) in (int,float) for n in nums): raise ValueError()
        return {'statusCode':200,'body':json.dumps({'sum':sum(nums)})}
    except (ValueError,KeyError,TypeError):
        return {'statusCode':400,'body':'Invalid input'}
print(handler({'body':'{"values":[2,3]}'},None))
```

### Expected result

200 with sum 5, invalid case 400.

### Troubleshooting and cleanup

Check integration contract and payload format before live deployment. API Gateway, Lambda, logs and data services have separate costs; remove routes/API, function, groups and any storage if created.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)

### Revision

What API response indicates invalid client data?

What does an API gateway route to?

Take the interactive daily quiz and explicitly save your own study record.

## 14.8 Day 60: Reading and drawing AWS architecture diagrams

### Learning objectives

Draw and review architecture diagrams and request paths.

### Concepts

An architecture diagram communicates components, boundaries, connections and operational dependencies. Label each arrow with purpose and protocol where meaningful; differentiate deployment permissions from request traffic. An availability boundary matters when evaluating failure.

### Real-world example

A browser resolves a CDN DNS name, obtains content from the edge, and an origin access policy limits direct requests.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make two diagrams: static website and two-tier application. 2. Add region/AZ boundaries, private storage, network routes, logging, IAM and recovery. 3. Trace one normal request and one failure path. 4. Add a cost table and identify any hosted-zone charge.

### Expected result

Readable diagrams with arrows, boundaries and failure explanation. Use paper or a local diagram editor.

### Troubleshooting and cleanup

Avoid implying that every regional service sits in a subnet. Label optional components and Route 53 as potentially billable.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://aws.amazon.com/architecture/)

### Revision

Why label arrows?

What should a diagram reveal?

Take the interactive daily quiz and explicitly save your own study record.

## 14.9 Day 61: Cloud Practitioner-style practice questions

### Learning objectives

Practice foundation questions and explain elimination reasoning.

### Concepts

Exam-style MCQs test service choice, permissions, cost and architecture. Use scenarios: identify the goal, constraints and service responsibilities; eliminate unrelated services. Free practice questions teach reasoning without requiring a paid certification.

### Real-world example

A private object storage use case points to S3; a relational managed database points to RDS, with customer-managed schemas and access.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Answer three scenarios: store images, connect private app to relational DB, alert on high CPU. 2. Name the service, risk and validation evidence for each. 3. Compare your answers with S3, RDS and CloudWatch documentation. 4. Take daily quiz and explain each wrong answer.

### Expected result

S3, RDS, CloudWatch respectively, with an access/cost review for each.

### Troubleshooting and cleanup

If multiple services could work, state assumptions and tradeoffs. Use free material and official exam guide; no exam booking is required.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://aws.amazon.com/certification/certified-cloud-practitioner/)

### Revision

Which service is suited to object storage?

Which service helps alarm on EC2 CPU?

Take the interactive daily quiz and explicitly save your own study record.

## 14.10 Day 62: AWS troubleshooting practice

### Learning objectives

Troubleshoot cloud service issues in a structured order.

### Concepts

Cloud failures can involve identity, network, configuration or application. Use symptom, evidence, hypothesis, smallest safe test and rollback. An AccessDenied error differs from a connection timeout; check identity and exact action/resource before changing permissions.

### Real-world example

An app can reach S3 but GetObject is denied; increasing CPU cannot grant access.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a three-row incident table: S3 403, EC2 SSH timeout, Lambda input error. 2. For each list first read-only check and a safe correction. 3. Rehearse a local 404 with Day 18 server or parse a synthetic log. 4. Record expected verification.

### Expected result

403 -> caller and policy; timeout -> routing/SG/listener; function input -> event/schema/logs.

### Troubleshooting and cleanup

Do not broaden IAM permissions or open all ports to diagnose. Review logs without exposing credentials.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot.html)

### Revision

What first helps diagnose AccessDenied?

What should a fix include?

Take the interactive daily quiz and explicitly save your own study record.

## 14.11 Day 63: Weeks 5-9 review and cleanup audit

### Learning objectives

Review the AWS block and reconcile cleanup inventory.

### Concepts

Cleanup is a dependency-aware lifecycle task. Deleting an instance may leave volume, snapshot, address or log resources. A tagged inventory improves traceability but tags alone are not proof of ownership. Recheck billing after reporting catches up.

### Real-world example

A staged project uses an S3 bucket and CDN; disabling and deleting the distribution precedes removing the origin objects.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Review Days 29–62. 2. Create a fictional inventory with Region, service, resource ID, tag, dependency, created-by and status. 3. Mark unknown or shared resources do-not-remove. 4. Simulate cleanup ordering and document zero remaining lab resources. Optional real account: inspect Billing and tagged resources read-only; remove only confirmed lab resources following service guides. Take weekly quiz.

### Expected result

A reviewed cleanup worksheet with no uncontrolled deletion. Label simulation clearly.

### Troubleshooting and cleanup

Never delete a resource because a name merely resembles yours. Verify backups and dependencies; budget alerts do not stop charges.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/cost-management/latest/userguide/bcm-lite-view-budget.html)

### Revision

What should happen to an unknown resource?

When should you recheck billing?

Take the interactive daily quiz and explicitly save your own study record.
