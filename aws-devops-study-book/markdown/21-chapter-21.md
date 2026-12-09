# Chapter 21: Career Preparation

Days 106–112 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 21.1 Day 106: AWS interview questions

### Learning objectives

Prepare AWS service and architecture interview answers.

### Concepts

Use a definition, use case, constraint and verification example. AWS interviews often test distinctions: EC2 vs Lambda, S3 vs EBS, SG vs NACL, IAM roles vs users, and cost safeguards. Explain tradeoffs and your practical experience clearly.

### Real-world example

Question: how would you host a static website securely? Explain S3 object origin, CloudFront delivery, least privilege and cost/cleanup.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write 60-second answers for EC2, S3, VPC, IAM and CloudWatch. 2. For each give one example from your actual coursework and one tradeoff. 3. Record yourself explaining private access and budget alerts. 4. Take daily quiz.

### Expected result

Five concise answers with correct service purpose and evidence.

### Troubleshooting and cleanup

If asked about production, state your training experience accurately. Avoid claiming credentials or professional responsibilities you do not have.

### Free resource

[Official or free reference](https://aws.amazon.com/certification/)

### Revision

Which AWS service stores files as objects?

Who manages IAM permission choices?

Take the interactive daily quiz and explicitly save your own study record.

## 21.2 Day 107: Linux and networking interview questions

### Learning objectives

Explain Linux operations and networking troubleshooting verbally.

### Concepts

Entry-level operations interviews often ask about permissions, processes, disk and networking. Explain command purpose, expected output and next step. An incident answer should gather evidence before changes.

### Real-world example

An app is unreachable. Check listener with ss, hostname with getent, request with curl and then relevant filter/route/logs.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Explain chmod 640, ps, df, grep, IP CIDR, DNS, TCP and HTTP in your own words. 2. Rehearse a local 404 versus connection refused. 3. Record a 90-second incident answer and verify the commands used.

```text
ss -ltn
ip route
getent hosts localhost
```

### Expected result

Clear command interpretations and distinct troubleshooting layers.

### Troubleshooting and cleanup

If you do not know a command, explain how you would consult docs and test safely rather than guess.

### Free resource

[Official or free reference](https://ubuntu.com/tutorials/command-line-for-beginners)

### Revision

What does chmod 640 allow group members?

What does a 404 typically indicate?

Take the interactive daily quiz and explicitly save your own study record.

## 21.3 Day 108: DevOps tools interview questions

### Learning objectives

Prepare Python, Git, Docker, Terraform and CI/CD interview answers.

### Concepts

For each tool explain its purpose, an example, one failure mode and safe correction. Python automates logic; Git records versions; Docker packages compatible runtimes; Terraform plans infrastructure; CI validates changes and delivery. Discuss state, secrets, rollback and tests.

### Real-world example

If a Terraform plan shows an unexpected delete, stop and inspect configuration/state and identity before applying.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draft five tool comparisons: Python function vs script, commit vs push, image vs container, plan vs apply, CI vs deployment. 2. Rehearse merge conflict and failed test recovery. 3. Give a precise answer about OIDC and Terraform state. 4. Review actual project evidence.

### Expected result

Five interview-ready explanations and one scenario response.

### Troubleshooting and cleanup

Use evidence from local work if live AWS deployment was optional. Never reveal secret values in demonstrations.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/language)

### Revision

What is the difference between image and container?

What should you do with an unexpected destructive plan?

Take the interactive daily quiz and explicitly save your own study record.

## 21.4 Day 109: Explaining your projects

### Learning objectives

Present projects using a structured problem-action-result narrative.

### Concepts

Interviewers need to understand your contribution, design choices, verification and limitations. A project explanation can follow situation, task, actions and results. Describe specific evidence and next improvement; use measured numbers only when recorded.

### Real-world example

For the local capstone, describe the goal, service, unit tests, local health check, IaC design and cleanup. Mention optional AWS deployment only if actually completed.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Pick three delivered projects. 2. Write a 90-second story for each with problem, action, evidence, challenge and lesson. 3. Record audio or rehearse with a friend. 4. Prepare one diagram or README per project.

### Expected result

Three project narratives grounded in actual practice evidence.

### Troubleshooting and cleanup

Avoid describing hypothetical results as measured. If tooling was unavailable, discuss design and how you would verify.

### Free resource

[Official or free reference](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

### Revision

What makes a project story credible?

How should you explain a failed test?

Take the interactive daily quiz and explicitly save your own study record.

## 21.5 Day 110: Resume preparation

### Learning objectives

Build a truthful entry-level cloud/DevOps resume.

### Concepts

A resume should match role requirements with verified skills and projects. Use action verbs, scope and observable result. Separate employment experience, education, training and personal projects. Quantify only measured outcomes; avoid ATS keyword lists that you cannot explain.

### Real-world example

Example: Built a local Python HTTP service with unit tests and container configuration; verified health endpoint and documented a rollback procedure. Adapt only if performed.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Select one junior job description. 2. Map requirements to actual evidence and gaps. 3. Draft a summary, skills and three project bullets. 4. Remove secrets, private identifiers and unsupported claims. 5. Keep a plain-text-friendly version.

### Expected result

A one-page draft with truthful project bullets and targeted keywords.

### Troubleshooting and cleanup

Do not claim certification, production deployments or proficiency you have not attained. Revise bullets after completing exercises.

### Free resource

[Official or free reference](https://aws.amazon.com/careers/)

### Revision

What belongs in a project bullet?

When should you quantify a result?

Take the interactive daily quiz and explicitly save your own study record.

## 21.6 Day 111: GitHub and LinkedIn portfolio

### Learning objectives

Prepare a clean GitHub portfolio and professional profile.

### Concepts

A portfolio repository should have meaningful names, source, README, architecture, tests and evidence. Remove local environments, state, credentials and private logs. A profile can summarize learning goals and link repositories after review. Publishing is optional and must be authorized by you.

### Real-world example

A README with local run commands and honest validation status makes a beginner project reproducible.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Review three project folders and their ignore rules. 2. Create a checklist of public-safe files and exclude state/keys. 3. Draft repository descriptions and a LinkedIn headline reflecting beginner cloud/DevOps learning. 4. Optional create public repositories and push only reviewed files from your own account.

```text
git status --short
git diff --cached --stat
```

### Expected result

Safe repository checklist and prepared profile text. No publication required.

### Troubleshooting and cleanup

If a secret entered history, stop publication and rotate/revoke through authorized account procedures; deleting only the latest file is insufficient.

### Free resource

[Official or free reference](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github)

### Revision

What should never be uploaded?

What should your profile claim?

Take the interactive daily quiz and explicitly save your own study record.

## 21.7 Day 112: Mock interview and job-search plan

### Learning objectives

Complete final review, mock interview and next learning plan.

### Concepts

Interview readiness combines fundamentals, troubleshooting, explanation and reproducibility. Review questions you missed, practice under time limits and track gaps. Build a weekly application plan with realistic roles and continued learning; certification is optional and exams may cost money.

### Real-world example

A mock interview asks one Linux, one network, one AWS and one DevOps scenario, followed by a project walkthrough.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Take Week 16 assessment and review incorrect answers. 2. Rehearse four technical scenarios and a capstone presentation. 3. Audit all day records and explicitly mark only completed work. 4. Export progress backup. 5. List three target roles, five skill gaps and a four-week practice plan.

### Expected result

A truthful study record, exported backup, mock interview score and next-step plan.

### Troubleshooting and cleanup

A 112-day roadmap builds foundations; it does not guarantee a job. Continue practice where evidence is weak. No paid certification needed.

### Free resource

[Official or free reference](https://aws.amazon.com/training/)

### Revision

What should determine a learner's completion status?

What should you do with missed interview topics?

Take the interactive daily quiz and explicitly save your own study record.
