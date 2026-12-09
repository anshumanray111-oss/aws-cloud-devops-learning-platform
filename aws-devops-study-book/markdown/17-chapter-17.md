# Chapter 17: Terraform and Project 3: Infrastructure Automation

Days 78–84 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 17.1 Day 78: Infrastructure as Code and Terraform installation

### Learning objectives

Explain infrastructure as code and verify Terraform installation.

### Concepts

IaC stores desired infrastructure definitions as versioned files. Terraform compares desired configuration to state and provider observations, then proposes changes in a plan. Review the plan before apply. Use local resources first; AWS provider actions can create bills.

### Real-world example

A local output or file can teach the plan/apply lifecycle without a cloud account.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run terraform version if installed. 2. Read official install guide for Ubuntu and select approved installation. 3. Explain init, validate, plan, apply and destroy on paper. Do not run Terraform against an AWS account today.

```text
terraform version
```

### Expected result

Terraform version or documented installation blocker; sequence understood.

### Troubleshooting and cleanup

If not installed, use the supplied HCL and paper plan. Avoid copying unknown binaries. Provider downloads require network access.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/tutorials/aws-get-started/install-cli)

### Revision

What does plan do?

Why start with local resources?

Take the interactive daily quiz and explicitly save your own study record.

## 17.2 Day 79: Terraform providers and resources (local first)

### Learning objectives

Use providers/resources and a reusable local Terraform module.

### Concepts

A provider supplies resource operations; resource blocks declare desired objects. Terraform's built-in terraform_data resource supports lifecycle practice without external providers. Modules group a configuration behind inputs and outputs. Modules can be called locally and versioned.

### Real-world example

A module transforms a service name into configuration metadata, making repeated designs consistent.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/terraform-local. 2. Inspect main.tf and modules/service/main.tf. 3. If Terraform is available, run init, validate and plan. 4. Review the output and apply only the local terraform_data resource. Verify output, then destroy this local state when finished.

```text
terraform init
terraform validate
terraform plan -out=local.plan
terraform apply local.plan
terraform output
terraform destroy
```

### Expected result

One local logical resource, output name and port; no cloud provider or fee.

### Troubleshooting and cleanup

Run only from the supplied local project directory. Remove plan/state artifacts after confirmable local cleanup; do not commit state.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/language/modules)

### Revision

What is a module?

Which resource uses Terraform's built-in provider?

Take the interactive daily quiz and explicitly save your own study record.

## 17.3 Day 80: Terraform variables and outputs

### Learning objectives

Parameterize infrastructure using typed variables, validation and outputs.

### Concepts

Variables accept input values, types document accepted values, validation rejects invalid input and outputs expose intended results. Use safe defaults and avoid exposing secret outputs. Variable assignment can be supplied per run without editing module internals.

### Real-world example

A service module accepts port 8080 and name demo; an invalid port should fail validation.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect variables.tf in projects/terraform-local. 2. Run terraform plan -var='service_name=demo-web' -var='port=8081'. 3. Compare with default. 4. Try port=70000 and inspect validation error. Apply is unnecessary.

```text
terraform plan -var='service_name=demo-web' -var='port=8081'
terraform plan -var='port=70000'
```

### Expected result

Valid plan reflects custom name/port; invalid port rejected.

### Troubleshooting and cleanup

Initialize project first. Avoid entering sensitive values on shell command lines, which can persist in history.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/language/values/variables)

### Revision

What does variable validation do?

Why use outputs?

Take the interactive daily quiz and explicitly save your own study record.

## 17.4 Day 81: Terraform state

### Learning objectives

Explain Terraform state, remote backend concepts and locking.

### Concepts

State maps configuration addresses to managed objects and tracks details needed for plans. State files can contain sensitive information even for outputs marked sensitive. Remote backends may support shared storage and locking, depending on backend; preserve access controls and backups. Never edit state casually.

### Real-world example

Two people changing the same state without coordination risk conflicting updates.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Review the local project after apply. 2. Run terraform state list and terraform show on its demo-only state. 3. Draw remote backend, authorized clients and lock. 4. Add .terraform/, state, plans and secrets to .gitignore. Destroy the local exercise from its own directory.

```text
terraform state list
terraform show
# After reviewing this local-only lab:
terraform destroy
```

### Expected result

Expected module.service.terraform_data.config address before destroy; no resources afterward.

### Troubleshooting and cleanup

Do not show real sensitive state to others. A remote backend can incur cost; local project does not need it.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)

### Revision

Why keep state out of Git?

Why use a lock when supported?

Take the interactive daily quiz and explicitly save your own study record.

## 17.5 Day 82: Terraform AWS provider basics

### Learning objectives

Understand AWS provider configuration and safe resource planning.

### Concepts

The AWS provider translates HCL declarations into AWS API operations. Provider settings include Region and credential discovery. Use approved short-lived credentials rather than literal keys. init may fetch the provider; validate checks configuration; planning can call read APIs. Never assume a preview is free of all side effects outside Terraform.

### Real-world example

A project describes tagged VPC and subnets before considering EC2. A local alternative models the same fields with terraform_data.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/terraform-aws-design and inspect main.tf. 2. Identify provider, VPC, subnet and tags. 3. Compare each with a route diagram. 4. Use projects/terraform-local for runnable lifecycle. Optional live: after account/pricing approval configure temporary profile and init/validate/plan only; do not apply blindly.

```text
# In approved AWS design folder only, if provider/network available:
# terraform init
# terraform validate
# terraform plan -out=review.plan
```

### Expected result

A written mapping of HCL to network components. No AWS resources required.

### Troubleshooting and cleanup

Provider credentials come from approved configuration. If AccessDenied, check permissions and account context. Provider download/plan may need internet.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/tutorials/configuration-language/configure-providers)

### Revision

Where should AWS access keys be placed?

What must be reviewed before apply?

Take the interactive daily quiz and explicitly save your own study record.

## 17.6 Day 83: Terraform lab: deploy a small AWS stack

### Learning objectives

Design a small VPC stack and rehearse a safe deployment.

### Concepts

Terraform resources have dependencies when attributes reference another resource. A VPC and subnet with local routes can illustrate topology without paid gateways; cloud resources still require pricing and eligibility review. A live stack should be tagged and explicitly scoped.

### Real-world example

Subnet references vpc_id from the VPC resource; Terraform creates the VPC first and removes subnet before VPC.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Study the provided AWS design HCL. 2. Use the local module to model VPC CIDR and subnet CIDR on paper; validate non-overlap with Day 40. 3. Optional live: confirm account/Region/pricing and clean workspace; terraform init, validate, plan -out=review.plan; inspect exactly VPC/subnet only; apply only if you choose; verify tagged resources in VPC console. Do not add NAT, endpoints, EC2 or public IP. Review destroy plan and destroy only this stack; verify both resources removed and billing.

```text
# Optional live commands in the AWS design folder only:
# terraform plan -out=review.plan
# terraform apply review.plan
# terraform plan -destroy
# terraform destroy
```

### Expected result

A topology design and local evidence, or optional actual tagged VPC/subnet verification and teardown.

### Troubleshooting and cleanup

If validation fails, check CIDR and provider version. If destroy fails, inspect dependencies; do not manually delete shared resources.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-build)

### Revision

What determines dependency order?

What should be removed in optional cleanup?

Take the interactive daily quiz and explicitly save your own study record.

## 17.7 Day 84: Project 3: Terraform automation and destroy

### Learning objectives

Complete Terraform portfolio deliverable with reproducible validation.

### Concepts

IaC evidence includes readable configuration, module structure, declared variables, plan review, validation and teardown. State and plans are sensitive artifacts; screenshots and sanitized output suffice. A project README distinguishes local versus live execution.

### Real-world example

A local module validates flow and a separately labeled AWS design demonstrates infrastructure knowledge.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run local project's init/validate/plan/apply/output if Terraform available. 2. Execute destroy after review. 3. Fill README with evidence, architecture, costs and known limitations. 4. Confirm Git exclusions before optional publishing. 5. Take Week 12 assessment.

```text
terraform validate
terraform plan
# After verifying local-only configuration:
terraform apply
terraform output
terraform destroy
```

### Expected result

Successful local lifecycle with documented results, or clearly labeled review only if tooling unavailable.

### Troubleshooting and cleanup

If plan differs from README, update explanation. Do not upload plan/state or claim AWS deployment unless actually verified.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://developer.hashicorp.com/terraform/tutorials)

### Revision

What should infrastructure portfolio evidence include?

What does destroy use to identify targets?

Take the interactive daily quiz and explicitly save your own study record.
