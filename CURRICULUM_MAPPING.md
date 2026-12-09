# Curriculum mapping for the 112-day AWS and DevOps course

**Decision for review, 8 December 2026.** Retain the original day order as the proposed final sequence. This preserves all four written lessons and keeps the existing tracker’s day numbers meaningful for original learners. Use the newer hub’s focus statements to enrich topics and supply missing activities. Final day numbers describe curriculum order only. No learner progress is assigned here.

**Sources.** O identifies a day in `AWS_Study_Project.zip`, from `aws-devops-study-book/data/roadmap.json`. H identifies a day in `upgrade-aws-devops-learning-system.zip`, from the weekly lesson arrays in `index.html`. The tables group both by their proposed destination. Each of the 112 original titles and 112 hub titles appears with its source number. A dash means the original supplies the primary outline for that day. Several hub entries can share a destination. “Written” means source teaching material exists, with runtime and editorial checks pending. “Draft needed” means the full lesson still needs authoring.

## Decisions on overlap, conflicts and gaps

| Issue | Proposed resolution and reason |
|---|---|
| Conflicting Day 1 entries | Keep O1 on cloud computing as the first lesson. It introduces the reason for learning this toolchain. O2 establishes the shared-responsibility and billing context. Teach H1 Linux orientation with O3 on Day 3, immediately before O4’s WSL environment check. H29 supplies matching cloud-model objectives for Day 1. |
| Day 1 practical prerequisite | The original Day 1 exercise creates a study folder before WSL verification. Keep classification and written notes on Day 1. Offer an ordinary Windows folder or defer the shell portion until Day 4. Day 2’s cost estimate can be a paper exercise. |
| Duplicate Linux and AWS topics | Teach H3–4 together as filesystem navigation on Day 6. Combine H30–31 on Day 30 and H39–40 on Day 35. Keep CloudWatch metrics and logs as separate original lessons. |
| AWS blocks in different positions | Move hub compute and VPC topics to the matching original lessons. Retain the original CloudFront, Well-Architected and scaling topics. H54 API Gateway belongs in the Day 59 serverless mini-project after Lambda and events. |
| Repeated S3 website work | Day 38 is guided practice. Days 53–56 form a distinct project with architecture, build, CDN validation, documentation and cleanup evidence. |
| Gaps across the outlines | Add CloudTrail event history on Day 50, API Gateway on Day 59 and restore verification on Day 98 from the hub. Preserve Bash loops, Docker volumes/networking, Terraform state, CI/CD identity federation and project documentation from the original. |
| Assessment coverage | Attach a weekly assessment to each seventh day using that week’s outcome below. New weekly assessments require authoring. Chapter 1’s written assessment covers only Days 1–4. It is a source for questions, not a complete Week 1 assessment. |
| Authoring and lab safety | Retain Chapter 1 §§1.2–1.5, revision answers, diagrams and troubleshooting for Days 1–4. The remaining 108 full lessons need writing. For AWS labs add a cost check before provisioning, a local or diagram alternative where appropriate, expected results and an end-of-lab teardown check. |

## Day-by-day source concordance

### Week 1 · Cloud and Linux orientation

**Prerequisites.** No prior cloud experience. A Windows machine with access to Ubuntu on WSL for Day 4.

**Weekly outcome.** Explain cloud delivery and responsibility, verify Ubuntu, navigate a filesystem and organize a practice folder.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 1 | O1 What is cloud computing? | H29 Cloud computing fundamentals | Written | Define cloud models as the course orientation. Revisit shared responsibility on Day 2. |
| 2 | O2 AWS overview, shared responsibility and cost safety | — | Written | Retain original scope. |
| 3 | O3 Linux and Ubuntu 24.04 LTS explained | H1 Introduction to Linux and Ubuntu | Written | Retain original scope. |
| 4 | O4 Verify and tour your WSL 2 Ubuntu environment | — | Written | Retain original scope. |
| 5 | O5 The terminal and the shell | H2 Linux terminal and shell | Written | Retain original scope. |
| 6 | O6 File system layout and navigation | H3 Linux filesystem / H4 Navigation commands | Written | Retain original scope. |
| 7 | O7 Creating, copying, moving and deleting files and directories | H5 File and directory management / H7 Revision and practical assessment | Written | Add the hub’s local file-management assessment. |

### Week 2 · Linux administration and Bash

**Prerequisites.** Week 1 shell, paths and file operations.

**Weekly outcome.** Inspect users, permissions, services and packages. Produce a small Bash report using conditions and loops.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 8 | O8 Viewing and searching text, pipes and redirection | H6 Reading and searching files | Written | Retain original scope. |
| 9 | O9 File permissions and ownership | H9 File permissions / H10 Ownership and access control | Written | Retain original scope. |
| 10 | O10 Users and groups | H8 Linux users and groups | Written | Retain original scope. |
| 11 | O11 Processes and services (systemd) | H11 Processes and process management / H12 Services and systemctl | Written | Retain original scope. |
| 12 | O12 Package management with apt | H13 Package management | Written | Retain original scope. |
| 13 | O13 Bash scripting basics: variables, input, conditions | H14 Bash scripting introduction | Written | Retain original scope. |
| 14 | O14 Bash scripting: loops, functions and Weeks 1-2 review project | — | Written | Retain original scope. |

### Week 3 · Networking

**Prerequisites.** Weeks 1–2 terminal and services.

**Weekly outcome.** Trace an HTTPS request through DNS, addressing, transport and firewall rules. Diagnose a connectivity scenario and record the evidence.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 15 | O15 IP addresses, subnets and CIDR | H15 Networking concepts / H16 IP addresses | Written | Introduce hosts, clients, packets and interfaces before CIDR. |
| 16 | O16 DNS: how names become addresses | H17 DNS | Written | Retain original scope. |
| 17 | O17 TCP and UDP | H18 TCP and UDP | Written | Retain original scope. |
| 18 | O18 HTTP and HTTPS | H19 HTTP and HTTPS | Written | Retain original scope. |
| 19 | O19 Ports and firewalls (ufw) | H20 Ports and firewalls | Written | Retain original scope. |
| 20 | O20 Network troubleshooting tools | H21 Networking troubleshooting | Written | Retain original scope. |
| 21 | O21 Networking review lab and mini project | — | Written | Retain original scope. |

### Week 4 · Python, Git and GitHub

**Prerequisites.** Shell navigation, file permissions and a local working folder.

**Weekly outcome.** Write a Python file-processing utility with functions and error handling. Commit it, use a branch and document its use on GitHub.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 22 | O22 Python setup, variables and data types | H22 Python fundamentals / H23 Variables and data types | Written | Include interpreter setup, indentation, collections and common types. |
| 23 | O23 Python conditions and loops | H24 Conditions and loops | Written | Retain original scope. |
| 24 | O24 Python functions and modules | H25 Functions | Written | Retain original scope. |
| 25 | O25 Python file handling | H26 File handling | Written | Retain original scope. |
| 26 | O26 Git fundamentals: init, add, commit, log | H27 Git fundamentals | Written | Retain original scope. |
| 27 | O27 Git branches, GitHub repositories and collaboration | H28 GitHub and version control | Written | Retain original scope. |
| 28 | O28 Basic automation project (Python + Git + GitHub) | — | Written | Retain original scope. |

### Week 5 · AWS identity, compute and storage

**Prerequisites.** Cloud responsibility and cost orientation, Linux and networking.

**Weekly outcome.** Plan a guarded account setup, choose a Region, explain IAM access and demonstrate the EC2 and EBS lifecycle with cleanup evidence.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 29 | O29 Cloud concepts revisited; create a safe AWS account; budgets and MFA | H32 AWS account setup and security / H35 AWS Free Tier and billing awareness | Written | Revisit Day 2 using an account-protection and budget checklist before live AWS work. |
| 30 | O30 AWS global infrastructure: Regions, AZs, edge locations | H30 AWS global infrastructure / H31 AWS Regions and Availability Zones | Written | Retain original scope. |
| 31 | O31 IAM: users, groups and policies | H34 IAM policies | Written | Read action, resource, condition and explicit deny in a sample policy. |
| 32 | O32 IAM: roles, least privilege and credentials | H33 IAM users, groups and roles | Written | Retain original scope. |
| 33 | O33 EC2 concepts: instances, AMIs, instance types | H36 EC2 fundamentals | Written | Retain original scope. |
| 34 | O34 EC2 lab: launch, connect and terminate (safely) | H37 Launching an EC2 instance / H38 Connecting to EC2 | Written | Cover SSH key handling, restricted inbound access and stop versus terminate. |
| 35 | O35 EBS volumes, snapshots and Week 5 review | H39 EBS volumes / H40 Snapshots | Written | Retain original scope. |

### Week 6 · S3, CloudFront and VPC

**Prerequisites.** Week 5 identity, Regions and billing controls. Week 3 CIDR.

**Weekly outcome.** Describe a website delivery path, secure its storage and validate the route and filtering decisions in a VPC diagram.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 36 | O36 S3 fundamentals: buckets and objects | H41 S3 fundamentals | Written | Retain original scope. |
| 37 | O37 S3 security, versioning and lifecycle | — | Written | Retain original scope. |
| 38 | O38 S3 lab: static website hosting | H42 S3 static website hosting | Written | Use a guided S3 hosting example. Save independent project evidence for Days 53–56. |
| 39 | O39 CloudFront: CDN basics | — | Written | Retain original scope. |
| 40 | O40 VPC concepts: CIDR, subnets, route tables | H43 VPC fundamentals / H44 Subnets / H45 Route tables | Written | Retain original scope. |
| 41 | O41 VPC components: internet gateway, security groups, NACLs, NAT warning | H46 Internet gateways / H47 Security groups / H48 Network ACLs | Written | Retain original scope. |
| 42 | O42 VPC lab and Week 6 review | H49 VPC practical lab | Written | Retain original scope. |

### Week 7 · Managed databases, Lambda and CloudWatch

**Prerequisites.** IAM, private networking, storage and Python functions.

**Weekly outcome.** Trace a database connection and an S3-triggered function, then select logs, metrics and alarms that explain the result.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 43 | O43 RDS concepts: managed databases | H50 RDS fundamentals | Written | Retain original scope. |
| 44 | O44 RDS lab (optional, paid-risk): launch and delete | H51 Database connectivity | Written | Trace hostname, port, credentials and security group on paper first. An AWS deployment is optional. |
| 45 | O45 Lambda concepts: serverless functions | H52 Lambda | Written | Retain original scope. |
| 46 | O46 Lambda lab: first function | — | Written | Retain original scope. |
| 47 | O47 Lambda triggers: S3 events | H53 Event-driven architecture | Written | Retain original scope. |
| 48 | O48 CloudWatch metrics and alarms | H57 CloudWatch / H59 AWS monitoring | Written | Pick an operational question, time range and signal. Contrast metrics with logs on Day 49. |
| 49 | O49 CloudWatch Logs and Week 7 review | — | Written | Retain original scope. |

### Week 8 · AWS security, cost and website project

**Prerequisites.** Weeks 5–7 and the S3 website walkthrough.

**Weekly outcome.** Review a design for permissions, cost and reliability. Document a website delivery test and cleanup inventory.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 50 | O50 AWS security fundamentals | H58 CloudTrail / H60 IAM security best practices | Written | Add CloudTrail event history and review role-based access. |
| 51 | O51 Cost awareness: pricing, Free plan, Cost Explorer, Budgets | H61 AWS cost management / H62 Billing alerts | Written | Distinguish estimates, actual usage and budget alerts. Check retained billable resources. |
| 52 | O52 Well-Architected Framework overview | — | Written | Retain original scope. |
| 53 | O53 Project 1 planning: S3 static website architecture | — | Written | Retain original scope. |
| 54 | O54 Project 1 build: S3 website | — | Written | Retain original scope. |
| 55 | O55 Project 1 add-on: CloudFront, validation and cleanup | — | Written | Retain original scope. |
| 56 | O56 Week 8 review and documentation | — | Written | Retain original scope. |

### Week 9 · AWS integration and review

**Prerequisites.** Weeks 5–8, including website project evidence.

**Weekly outcome.** Explain scaling, trace an API through a serverless design, troubleshoot a fault and reconcile remaining lab resources.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 57 | O57 EC2 web server (Nginx) with user data | — | Written | Retain original scope. |
| 58 | O58 Load balancing and Auto Scaling concepts | — | Written | Retain original scope. |
| 59 | O59 Serverless mini-project | H54 API Gateway introduction / H55 Serverless applications / H56 Practical exercises | Written | Add API Gateway, an HTTP request-to-function-to-data trace, permissions, logs and a teardown plan. |
| 60 | O60 Reading and drawing AWS architecture diagrams | — | Written | Retain original scope. |
| 61 | O61 Cloud Practitioner-style practice questions | — | Written | Retain original scope. |
| 62 | O62 AWS troubleshooting practice | — | Written | Retain original scope. |
| 63 | O63 Weeks 5-9 review and cleanup audit | H63 Security revision and assessment | Written | Combine the cleanup audit with scenario questions on identity, network and data controls. |

### Week 10 · AWS CLI and Boto3

**Prerequisites.** Python and Git, AWS identity, S3 and EC2.

**Weekly outcome.** Select a profile and Region, inventory S3 and EC2 using CLI and Python, and produce a report without leaking credentials.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 64 | O64 AWS CLI v2 installation on WSL | H64 AWS CLI installation | Written | Retain original scope. |
| 65 | O65 AWS CLI configuration, profiles and credential safety | H65 AWS CLI configuration | Written | Retain original scope. |
| 66 | O66 AWS CLI: S3 and EC2 commands | H66 AWS CLI commands | Written | Retain original scope. |
| 67 | O67 Boto3 introduction | H67 Boto3 introduction | Written | Retain original scope. |
| 68 | O68 Boto3: S3 automation | H68 Python AWS automation | Written | Retain original scope. |
| 69 | O69 Boto3: EC2 automation | H69 AWS resource automation | Written | Retain original scope. |
| 70 | O70 Project: AWS cleanup and inventory script | H70 Practical project | Written | Inventory first. Produce a cleanup candidate list with explicit review before any removal. |

### Week 11 · Docker

**Prerequisites.** Linux processes, ports and a small application from Week 4.

**Weekly outcome.** Build an image, run a container, inspect its logs and connect a local Compose stack with storage and networking.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 71 | O71 Containers vs virtual machines | H71 Introduction to containers | Written | Retain original scope. |
| 72 | O72 Docker Engine installation and first container | H72 Docker architecture | Written | Trace client, daemon and registry when running the first container. |
| 73 | O73 Docker images and container commands | H73 Images and containers / H74 Docker commands | Written | Retain original scope. |
| 74 | O74 Writing a Dockerfile | H75 Dockerfiles | Written | Retain original scope. |
| 75 | O75 Docker volumes and networking | — | Written | Retain original scope. |
| 76 | O76 Docker Compose | H76 Docker Compose | Written | Retain original scope. |
| 77 | O77 Docker review and Project 2 start | H77 Containerize a simple application | Written | Retain original scope. |

### Week 12 · Terraform

**Prerequisites.** CLI identity checks, AWS networking and Git.

**Weekly outcome.** Read a plan, protect state, parameterize infrastructure and verify the proposed stack can be removed.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 78 | O78 Infrastructure as Code and Terraform installation | H78 Infrastructure as Code / H79 Terraform installation | Written | Verify the Terraform installation before local IaC practice. |
| 79 | O79 Terraform providers and resources (local first) | H80 Providers / H81 Resources | Written | Retain original scope. |
| 80 | O80 Terraform variables and outputs | H82 Variables and outputs | Written | Retain original scope. |
| 81 | O81 Terraform state | H83 State files | Written | Retain original scope. |
| 82 | O82 Terraform AWS provider basics | — | Written | Retain original scope. |
| 83 | O83 Terraform lab: deploy a small AWS stack | — | Written | Retain original scope. |
| 84 | O84 Project 3: Terraform automation and destroy | H84 Terraform AWS infrastructure project | Written | Retain original scope. |

### Week 13 · CI/CD with GitHub Actions

**Prerequisites.** GitHub branches, Docker build and tests for a small app.

**Weekly outcome.** Explain a workflow from trigger to deployment, run tests before build and document permissions and deployment approval.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 85 | O85 CI/CD concepts | H85 CI/CD fundamentals | Written | Retain original scope. |
| 86 | O86 GitHub Actions basics | H86 GitHub Actions | Written | Retain original scope. |
| 87 | O87 Build and test workflows | H87 Workflows / H88 Jobs and steps / H89 Automated testing | Written | Read workflow YAML, trace job dependencies and diagnose a failed test before building. |
| 88 | O88 Secrets and OIDC (no stored AWS keys) | — | Written | Retain original scope. |
| 89 | O89 Docker build in GitHub Actions | — | Written | Retain original scope. |
| 90 | O90 Deployment pipelines | H90 Build and deployment pipeline | Written | Retain original scope. |
| 91 | O91 Project 2 completion: Dockerized app with CI/CD | H91 CI/CD practical project | Written | Retain original scope. |

### Week 14 · Cloud operations

**Prerequisites.** Monitoring, IAM, cost controls and delivery pipelines.

**Weekly outcome.** Investigate an incident using metrics, logs and recent changes. Demonstrate a restore check and identify a cost improvement.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 92 | O92 Monitoring concepts and tools | H92 Cloud monitoring | Written | Retain original scope. |
| 93 | O93 Logging and log analysis | H93 Logging | Written | Retain original scope. |
| 94 | O94 Security fundamentals for operations | H96 Security best practices | Written | Retain original scope. |
| 95 | O95 IAM best practices audit | — | Written | Retain original scope. |
| 96 | O96 Troubleshooting methodology | H94 Troubleshooting | Written | Retain original scope. |
| 97 | O97 Cost optimization | H97 Cost optimization | Written | Retain original scope. |
| 98 | O98 Cloud operations review | H95 Backup and recovery / H98 Cloud operations lab | Written | Add recovery objectives and verify a restore with a local sample during the incident exercise. |

### Week 15 · Integrated AWS DevOps capstone

**Prerequisites.** A containerized application, Terraform plan, CI/CD workflow and operational checklist.

**Weekly outcome.** Deliver a reproducible project with infrastructure, deployment, monitoring, evidence of validation and cleanup.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 99 | O99 Capstone: plan and requirements | H99 Project planning | Written | Retain original scope. |
| 100 | O100 Capstone: architecture design | H100 AWS architecture | Written | Retain original scope. |
| 101 | O101 Capstone: build infrastructure | H101 Infrastructure automation | Written | Retain original scope. |
| 102 | O102 Capstone: application and CI/CD | H102 Docker deployment / H103 CI/CD pipeline | Written | Package the app first, then integrate its pipeline and deployment conditions. |
| 103 | O103 Capstone: monitoring and security | — | Written | Retain original scope. |
| 104 | O104 Capstone: documentation and README | H104 Monitoring and documentation | Written | Reuse Day 103 monitoring evidence in a runbook with setup and cleanup steps. |
| 105 | O105 Capstone: publish and review | H105 Final project validation | Written | Retain original scope. |

### Week 16 · Interview and career preparation

**Prerequisites.** Capstone documentation and lab evidence.

**Weekly outcome.** Explain technical decisions in an interview, present a portfolio and record remaining skill gaps in a job-search plan.

| Final day | Original day and retained topic | Hub day and matching topic | Teaching material | Integration notes |
|---:|---|---|---|---|
| 106 | O106 AWS interview questions | H106 AWS and DevOps interview questions | Written | Include a short delivery-pipeline explanation alongside AWS questions. |
| 107 | O107 Linux and networking interview questions | H107 Linux interview questions / H108 Networking interview questions | Written | Retain original scope. |
| 108 | O108 DevOps tools interview questions | H109 Python and Git interview questions / H110 Docker and Terraform interview questions | Written | Split practice into Python/Git and Docker/Terraform question sets. |
| 109 | O109 Explaining your projects | — | Written | Retain original scope. |
| 110 | O110 Resume preparation | — | Written | Retain original scope. |
| 111 | O111 GitHub and LinkedIn portfolio | H111 Resume and GitHub portfolio | Written | Use Day 110 résumé claims to select evidence for GitHub and LinkedIn. |
| 112 | O112 Mock interview and job-search plan | H112 Final assessment and job preparation | Written | Retain original scope. |

## Coverage check

16 weeks × 7 unique final days = 112. All 112 original entries have one primary destination, and all 112 hub entries have one primary destination. Four final days inherit original written lessons. All remaining lessons have now been authored in the complete edition. Weekly outcomes and integration notes are proposed authoring requirements. Labs, quizzes, PDF coverage and runtime behavior still require separate validation.


## Roadmap conversation reconciliation (8 December 2026)

The 135-page `AWS Engineer Roadmap.pdf` is a transcript of the earlier planning conversation. Pages 6–17 establish a beginner, Windows 11 + WSL/Ubuntu and VS Code, 60-minute daily, free-resources-only course with three portfolio projects. Pages 81–84 enumerate extra curriculum, assessment, tracker and PDF requirements. Preserve the original numbering and four written lessons. The additions below define scope within existing days; they do not indicate that new teaching material has been authored.

| Requested enrichment | Assigned final days | Teaching and verification target |
|---|---|---|
| Linux terminal environment, SSH | 5, 13, 34 | Use command help, environment variables and quoting; distinguish SSH client and server, validate identity and restrict inbound access. |
| Pipes and redirection | 8 | Read and filter sample log files and capture selected output. |
| Disk and system inspection; scheduled jobs | 11, 14 | Read ps/free/df/du output; write a system-information and backup script; explain cron syntax and verify its script manually. |
| Subnetting, routing and DNS troubleshooting | 15, 16, 20, 21 | Work CIDR examples, trace a default route, and distinguish name-resolution failures from HTTP failures using local/test fixtures. |
| Python exceptions and tests | 24, 25, 28 | Handle missing input and malformed files; automate a small system information report, include a unit test. |
| Git branches, conflicts and pull requests | 27, 28 | Use a practice repository, reproduce and resolve a conflict, review a pull request; exclude credentials and private files. |
| Route 53, DNS routing and costs | 16, 39, 60 | Explain records locally and trace a DNS/CDN request; diagram hosted-zone choices and validate the cost risks. No hosted zone or domain purchase is required. |
| AWS Secrets Manager and secure credentials | 32, 50, 65, 88 | Explain roles, temporary credentials, secret rotation concepts and OIDC. Use fake values in examples. A live managed secret is optional and may cost money. |
| ELB and Auto Scaling | 58 | Model load distribution, health checks and scaling without provisioning a paid fleet. |
| Docker volumes, networks, registries, image security | 73–77 | Pull/build a trusted image, inspect tags and layers, cover non-root/container image hygiene, persistent storage and a local network. |
| Terraform modules, remote state and state protection | 79–84 | Refactor a tiny local resource into a module, review state and plan, explain remote backend and locking, keep sensitive state out of repositories. |
| CI/CD security and deployment approvals | 86–91 | Read workflow permissions, test failure behavior, constrain OIDC, design an approval gate and an explicit deploy trigger. Explain any plan-dependent features. |
| Incident response and disaster recovery | 92–98 | Record signals, impact, mitigation and incident timeline; perform a local restore check and explain recovery time and recovery point objectives. |
| Kubernetes | Optional post-course extension | Keep it out of the required 112-day completion denominator. |

### Daily learning routine and evidence

- 15 minutes concepts, 20 minutes guided reading or tutorial, 20 minutes practical activity and 5 minutes revision and recording progress. Day 7 of each week includes review and assessment; the existing seventh-day topic remains in scope. Extra hands-on time is optional for substantial projects.
- The three portfolio projects retain their mapped days. Website (38, 53–56), containerized app and CI/CD (77, 85–91), and Terraform infrastructure automation (78–84). Reuse their outputs in the integrated capstone (99–105). Make each project produce a README, diagram, reproducible instructions, validation evidence, troubleshooting and a cleanup inventory. The learner supplies their own evidence.
- Both a free local/diagram approach and, where appropriate, an optional live AWS lab must explain the difference in outcomes. Check official billing guidance before each live deployment. Budget notifications can be delayed. Route 53 hosted zones and queries may incur charges, and Terraform state must be protected. GitHub Actions plan and usage limits apply to private repositories and nonstandard runners.

Official references checked for these planning decisions: [AWS budget notifications](https://docs.aws.amazon.com/cost-management/latest/userguide/bcm-lite-view-budget.html), [Route 53 pricing and billing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Route53Pricing.html), [Terraform sensitive state](https://developer.hashicorp.com/terraform/language/manage-sensitive-data), [GitHub Actions billing](https://docs.github.com/en/actions/concepts/billing-and-usage). Verify individual assignment links during content authoring.


## Staged release checkpoint (9 December 2026)
Days 1–14 contain written material and local practice. Browser access and scoring passed smoke checks. New labs require hands-on execution and verification by the learner in Ubuntu. Days 15–112 are planned; the topic rows remain mapped. No learner completion is included.

## Complete content release
All 112 days now have authored lessons and questions. Learner completion remains explicit. Tool-dependent labs and optional AWS actions require individual execution.

## Release architecture checkpoint (9 December 2026)

Phase 1 does not alter the 112-day concordance, order, inherited lessons or teaching content. Historical planned/written labels in the original mapping record source availability at that checkpoint; the complete release has authored material for all 112 days. Study-Hub.html is the primary reader and study-packs/complete-study-book.pdf is the full current book. Learner completion remains explicit; authored content is not proof that each practical exercise has been executed.
