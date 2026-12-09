# Chapter 9: Compute and Block Storage: EC2 and EBS

Days 33–35 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 9.1 Day 33: EC2 concepts: instances, AMIs, instance types

### Learning objectives

Identify EC2 instance components and launch decisions.

### Concepts

EC2 provides virtual compute. An AMI is a launch image; instance type selects CPU, memory and network characteristics. Storage, security group, subnet, public addressing and IAM role are separate decisions. Running compute, attached disks, public addresses and data transfer can have charges.

### Real-world example

A small web server could start with a modest instance type, a Linux AMI, a scoped security group and no oversized disk.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Fill a launch worksheet with Region, AMI, instance type, storage, subnet, inbound rules, credentials, role and tags. 2. Estimate compute, disk, addresses and network charges in the Pricing Calculator. 3. Draw the basic subnet and security-group relationship. No launch today.

### Expected result

A reviewed worksheet and estimated cost assumptions.

### Troubleshooting and cleanup

Check account plan and recent prices. Avoid assuming a label such as micro guarantees free use.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html)

### Revision

What selects CPU and memory?

What does an AMI provide?

Take the interactive daily quiz and explicitly save your own study record.

## 9.2 Day 34: EC2 lab: launch, connect and terminate (safely)

### Learning objectives

Describe a safe EC2 lifecycle and troubleshoot SSH.

### Concepts

SSH needs a reachable server, correct security-group rule, username and key or an approved session method. Stopping compute can leave storage and addressing charges; termination destroys the instance and may delete configured volumes.

### Real-world example

Connection timeout often signals routing or firewall; permission denied signals identity or key issues.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

Free route: 1. In WSL run ssh -V. 2. Practice reading generated sample SSH errors, inspect the Day 33 launch worksheet, and draw TCP 22 from trusted source. Optional live lab only if account eligibility and all costs are reviewed: open EC2 Launch instance, choose eligible Linux AMI/type, minimal storage, unique lab tag, restrict SSH source to your own IP, and launch. Use console Connect instructions. Record hostname/uptime. Terminate the tagged test instance immediately after confirming it is yours; verify attached volumes, snapshots, public IPs and security groups in the same Region, removing only lab resources. Review Billing afterwards.

```text
ssh -V
hostname
uptime
```

### Expected result

Local version and host output; optional live result is a successful shell connection followed by termination evidence.

### Troubleshooting and cleanup

Do not open SSH to the world or share a private key. If public access is unsafe, skip the live lab.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)

### Revision

Which symptom often indicates authentication failure?

After termination what should be checked?

Take the interactive daily quiz and explicitly save your own study record.

## 9.3 Day 35: EBS volumes, snapshots and Week 5 review

### Learning objectives

Explain block storage, persistence and snapshot restoration.

### Concepts

EBS is network-attached block storage tied to an Availability Zone. A volume has capacity and type; snapshots are point-in-time backups. A snapshot can be used to create another volume, subject to permissions. A stopped instance may retain volumes. Delete-on-termination controls eligible attached volumes.

### Real-world example

A root volume may be deleted on termination while a data volume remains. A snapshot retained for recovery still occupies storage.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a local practice file, then copy it as a snapshot analogue. 2. Change original; compare and restore into a third file. 3. Draw instance-volume-snapshot dependencies and list cleanup order for a fictional lab.

```text
lab=$(mktemp -d "$HOME/ebs35.XXXXXX")
cd "$lab"
printf 'version 1\n' > data.txt
cp data.txt snapshot.txt
printf 'version 2\n' > data.txt
cp snapshot.txt restored.txt
cmp snapshot.txt restored.txt
```

### Expected result

Restored file contains version 1; cmp succeeds.

### Troubleshooting and cleanup

This is a file backup analogue, not a real EBS snapshot. Optional live inspection only; verify billing for retained copies.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html)

### Revision

What can persist after compute is stopped?

Why restore a backup?

Take the interactive daily quiz and explicitly save your own study record.
