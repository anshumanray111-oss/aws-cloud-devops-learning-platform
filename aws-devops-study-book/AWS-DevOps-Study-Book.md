# How to Use This Book

## 0.1 What This Book Is

This book is a practical, beginner-friendly study guide for a 16-week journey from complete beginner to entry-level **AWS Cloud Engineer** and **DevOps Engineer**. It is written for a learner who:

- uses **Windows 11** with **Ubuntu 24.04 LTS on WSL 2** and **Visual Studio Code** (already installed, so this book never asks you to reinstall them),
- studies **1 hour per day** for **112 days**,
- uses **free resources only**.

Every chapter explains ideas from zero, defines each technical word, shows commands with expected output, and gives you labs, exercises, interview questions, a summary and a self-test.

![Figure 0.1 - The 16-week roadmap: four stages from foundations to career preparation](diagrams/07-roadmap.svg)

> **NOTE:** This is a **chapter-by-chapter release**. Chapter 1 (Days 1-4) is complete. Chapters 2-21 are listed in the roadmap (Appendix E) and will be written, checked and added one at a time. Nothing in this book is marked as completed for you: every checkbox and tracker row starts empty.

## 0.2 Your One-Hour Daily Schedule

Every daily lesson follows the same rhythm, so you never have to decide how to spend your hour.

| Minutes | Activity | What you do |
|---|---|---|
| 15 | Concept learning | Read the "Concepts to understand" section. Do not memorize; aim to understand. |
| 20 | Tutorial or reading | Work through the free resources listed for the day. |
| 20 | Practical exercises | Do the "Practical activity" and "Hands-on exercise" in your Ubuntu terminal. |
| 5 | Revision and notes | Answer the revision questions out loud, write 3 lines in your notes, tick the checklist. |

**Each daily lesson contains:** learning objectives, concepts to understand, free learning resources, a practical activity, a hands-on exercise, revision questions and a completion checklist.

> **TIP:** If a lesson takes longer than one hour, stop at the hour and continue the next day. Consistency matters more than speed. Weeks end with review material so you can catch up.

## 0.3 Conventions Used in This Book

Boxes mark information that needs extra attention. Learn these labels once and you will recognize them everywhere.

> **NOTE:** Extra explanation or a useful detail.

> **TIP:** A recommendation from the author to help you learn. Tips are teaching suggestions, **not** official requirements of AWS or any vendor.

> **DOCS:** A statement taken from official documentation. The source is named or linked so you can verify it.

> **WARNING:** A step where a mistake can break something or lose data.

> **COST:** An action that **may create charges**. Every AWS lab states its cost level before you start.

> **SECURITY:** A rule that protects your accounts, keys and data.

> **ACCOUNT:** The step needs an AWS account or another online account.

> **FREE:** The step is local and free (Ubuntu, Docker, Python, Git, and so on).

**Where to type a command.** Code blocks show a label above them:

```powershell
wsl --list --verbose
```

- **PowerShell (Windows)** blocks are typed in Windows PowerShell or Windows Terminal (PowerShell tab).
- **Ubuntu terminal** blocks are typed in your Ubuntu 24.04 (WSL) terminal.
- **Output** blocks show what you should *roughly* see. Numbers, dates, names and versions on your computer will differ. That is normal.

Text such as `ls -la` in this style is a command or file name. A line starting with `$` in explanations is the shell prompt; never type the `$` itself.

## 0.4 The Cost-Safety Charter

You do not need to spend money to complete this book. Most weeks use only your own computer. When AWS labs begin (Week 5), these rules apply to **every** lab. Read them now and again before Day 29.

![Figure 0.2 - The safe lab loop](diagrams/06-safe-lab-loop.svg)

1. **Local first.** Linux, Bash, networking tools, Python, Git, Docker and Terraform (local provider) run free on your PC. AWS is only used when the lesson truly needs it.
2. **Protect the account before using it.** Turn on multi-factor authentication (MFA) for the root user, stop using root for daily work, and create a budget alert **before** launching anything (Day 29 walks you through it).
3. **Know your plan.** AWS currently offers new customers a *Free plan* (credits, ends after six months or when credits run out) and a *Paid plan* (pay-as-you-go beyond credits). Check which one your account uses in the Billing console. Details are in Section 1.3.
4. **Read the cost label.** Each lab says whether it is FREE, uses Free Tier-eligible resources, or **may cost money**. Do not skip this label.
5. **Know the usual suspects.** Resources that often surprise beginners: **NAT Gateways** (charged by the hour *and* per GB processed), **public IPv4 addresses and Elastic IPs**, **EBS volumes and snapshots** left behind, **RDS databases** left running, **load balancers**, **data transfer out to the internet**, **CloudWatch logs and custom metrics**, and **Route 53 hosted zones**. Always check the current price on the official pricing page; this book never quotes prices because they change.
6. **Never expose secrets.** Access keys, secret keys, passwords and tokens must never appear in code, GitHub, screenshots, chat messages or notes. Use IAM roles, temporary credentials, environment variables and `.gitignore`. If a key leaks, deactivate and delete it immediately.
7. **Use one Region** for labs and look at other Regions in the billing report: forgotten resources hide there.
8. **Tag everything** you create with `Project = study-book` so you can find and delete it later.
9. **Clean up at the end of every lab**, then verify in the console that nothing is left.
10. **Check billing every week.** Day 35, 42, 49, 56 and 63 include a billing check.

> **SECURITY:** Treat AWS access keys like the password to your bank account. Chapters 15 and 18 show how to avoid long-lived keys (named profiles, temporary credentials and OIDC).

## 0.5 Book Status and Verification Notes

Being honest about what was checked is part of good engineering. This is how the content of this release was verified:

| Item | How it was checked |
|---|---|
| Web links | Every link was requested over HTTP while writing. Two sites (`linuxjourney.com` and `gnu.org`) reject automated checkers with HTTP 403 but open normally in a browser. Links can still change; if one breaks, search the title of the page. |
| AWS Free plan, six advantages of cloud, shared responsibility | Read from the official AWS pages listed in Appendix C. |
| Ubuntu 24.04 support dates | Read from `ubuntu.com/about/release-cycle`. |
| Linux command syntax | Commands were run in a Debian Linux sandbox (same GNU tools as Ubuntu) where possible. Ubuntu-only commands such as `lsb_release` and all WSL and PowerShell commands follow Microsoft and Ubuntu documentation but were **not run on a real Windows 11 + WSL machine** while writing. |
| Command outputs | Outputs are **representative examples**. Version numbers, dates, user names and sizes on your machine will differ. |
| Pricing | No prices are quoted. Use the official AWS pricing pages and the AWS Pricing Calculator. |

> **NOTE:** If a command's output on your computer is very different from this book, do not guess. Read the Troubleshooting section (1.6), search the exact error message, and write the solution in your notes. Solving small problems is the real skill of a cloud engineer.



# Chapter 1: Introduction to Cloud Computing and Ubuntu 24.04 LTS

## 1.1 Chapter Overview

**Days covered:** 1 to 4 (Week 1) | **Total study time:** 4 hours | **Cost:** FREE (no AWS account is needed in this chapter)

Before you launch your first server, you need two foundations. First, you must understand **what the cloud really is** and who is responsible for what. Second, you must feel comfortable in **Linux**, because almost every server you will manage in AWS runs Linux. This chapter gives you both.

| Day | Topic | You will practice | Cost |
|---|---|---|---|
| 1 | What is cloud computing? | Classify services; start your notes folder | FREE |
| 2 | AWS overview, shared responsibility, cost safety | Pricing Calculator (no account); write your safety rules | FREE |
| 3 | Linux and Ubuntu 24.04 LTS | First Linux commands | FREE |
| 4 | Tour your WSL 2 Ubuntu environment | Build a system report; update packages | FREE |

> **FREE:** Everything in Chapter 1 runs on your own PC. You will only *read* about AWS billing; you will not create anything on AWS yet.

**By the end of this chapter you will be able to:**

- explain cloud computing in plain language and name its main benefits,
- tell IaaS, PaaS and SaaS apart and give examples,
- explain the AWS shared responsibility model with real examples,
- explain what Linux, a kernel, a distribution and an LTS release are,
- verify your Ubuntu 24.04 + WSL 2 + VS Code setup and run your first commands,
- create and read a small text report using the terminal.

**What you need:** the Windows 11 + WSL 2 + Ubuntu 24.04 + VS Code environment you already have. Open **Windows Terminal** (or the Ubuntu app) so you have an Ubuntu terminal ready.

> **TIP:** Create a paper or digital notebook now. Each day you will write three lines: *what I learned*, *what confused me*, *one command I used*. These notes become your interview preparation in Week 16.

---

## 1.2 Day 1: What Is Cloud Computing?

| Time | Plan for today |
|---|---|
| 15 min | Read "Concepts to understand" below |
| 20 min | Read the two AWS pages in the resource list |
| 20 min | Practical activity + hands-on exercise |
| 5 min | Revision questions and checklist |

### Learning objectives

By the end of Day 1 you can:

1. Define cloud computing and list its five essential characteristics.
2. Explain the six advantages of cloud computing in your own words.
3. Distinguish IaaS, PaaS and SaaS, and public, private and hybrid deployment.
4. Create a folder and a notes file in Ubuntu and open it in VS Code.

### Concepts to understand

#### The problem the cloud solves

Every website or app runs on a **server**: a computer that is always on, connected to the internet and waiting for requests. Servers live in a **data center**, a building with power, cooling, security and fast network cables.

Before the cloud, a company that wanted to run an app had to:

1. **Guess** how many servers it would need.
2. **Buy** the hardware (a large upfront cost) and wait weeks for delivery.
3. **Install, power, cool and maintain** the machines in its own room or data center.
4. **Replace** broken parts and upgrade the machines every few years.

If the guess was too low, the website crashed when many users arrived. If the guess was too high, expensive machines sat idle.

> **Real-world example:** An online shop expects 100 visitors a day, but on a sale day 50,000 people arrive. With its own servers, the shop either crashes or must own 500 times more servers than it needs on normal days. With the cloud, the shop rents extra computing power for the sale and gives it back afterwards.

![Figure 1.1 - Fixed capacity wastes money or runs out; cloud capacity follows demand](diagrams/05-capacity-traditional-vs-cloud.svg)

#### What is cloud computing?

**Cloud computing** means using computing resources (servers, storage, databases, networking, software) over the internet, **on demand**, and **paying only for what you use**. Instead of owning the machines, you rent them from a provider such as Amazon Web Services (AWS), Microsoft Azure or Google Cloud.

The U.S. National Institute of Standards and Technology (NIST) defines cloud computing with five essential characteristics:

| Characteristic | Plain-language meaning | Example |
|---|---|---|
| On-demand self-service | You create resources yourself, without phoning a salesperson | Launch a server from a web page in minutes |
| Broad network access | You reach resources over the network from many devices | Manage servers from your laptop or phone |
| Resource pooling | The provider shares large pools of hardware among many customers securely | Your virtual server runs on hardware that also serves other customers |
| Rapid elasticity | Resources grow and shrink quickly with demand | Add servers for a sale, remove them afterwards |
| Measured service | Usage is measured, so you pay for what you use | A bill showing server-hours and gigabytes stored |

> **DOCS:** These five characteristics come from the NIST definition of cloud computing (NIST Special Publication 800-145). The link is in the resource list.

#### The six advantages of cloud computing (AWS)

AWS summarizes the benefits in six points. You will meet these in AWS exams and interviews.

| # | Advantage | What it means |
|---|---|---|
| 1 | Trade fixed expense for variable expense | Pay only when you use resources, instead of a big upfront investment |
| 2 | Benefit from massive economies of scale | Providers serve huge numbers of customers, which can lower the price per unit |
| 3 | Stop guessing capacity | Scale up or down with only minutes of notice |
| 4 | Increase speed and agility | New resources are minutes away, not weeks |
| 5 | Stop spending money running and maintaining data centers | Focus on your product, not on racking and powering servers |
| 6 | Go global in minutes | Deploy close to users in many parts of the world |

> **DOCS:** Source: AWS whitepaper "Overview of Amazon Web Services", section "Six advantages of cloud computing".

#### Service models: IaaS, PaaS, SaaS

Cloud services come in layers. The higher the layer, the less you manage, but the less control you have.

- **IaaS (Infrastructure as a Service):** you rent basic building blocks (virtual servers, storage, networks) and manage the operating system and everything above. *Example: Amazon EC2.*
- **PaaS (Platform as a Service):** the provider also manages the operating system and runtime; you deploy your code. *Example: AWS Elastic Beanstalk.*
- **SaaS (Software as a Service):** you simply use finished software. *Examples: Gmail, Microsoft 365.*

![Figure 1.2 - Who manages what in on-premises, IaaS, PaaS and SaaS](diagrams/01-service-models.svg)

> **NOTE:** Real services do not always fit neatly into one box. **Serverless** services such as AWS Lambda hide servers entirely: you upload code and the provider runs it. You will meet Lambda in Week 7.

A simple way to remember it is **pizza**: on-premises is *making pizza at home* (you do everything), IaaS is *buying a take-and-bake pizza* (you only bake), PaaS is *pizza delivery* (you only eat at your table), and SaaS is *dining at a restaurant* (you only enjoy it).

#### Deployment models

| Model | Meaning | Example |
|---|---|---|
| **Cloud (public cloud)** | Everything runs in a provider's cloud such as AWS | A startup that runs its whole app on AWS |
| **On-premises (private cloud)** | Resources run in your own data center, often with virtualization tools | A bank running its own servers |
| **Hybrid** | Cloud and on-premises are connected and used together | A hospital keeps patient records on-premises and runs analytics in the cloud |

> **DOCS:** AWS describes these as the deployment models "cloud", "private cloud (on-premises)" and "hybrid" in its Overview of Amazon Web Services whitepaper.

#### Key terms

| Term | Definition |
|---|---|
| **Server** | A computer that provides a service (such as a website) to other computers |
| **Data center** | A facility that houses servers, storage and networking equipment |
| **Virtualization** | Software technology that splits one physical machine into many isolated virtual machines |
| **Virtual machine (VM)** | A software-based computer that behaves like a real one |
| **Provisioning** | Creating and preparing a resource so it is ready to use |
| **Scalability** | The ability of a system to handle more load by adding resources |
| **Elasticity** | Scaling that happens quickly and automatically, up *and* down, as demand changes |
| **Pay-as-you-go** | Paying only for the resources you actually consume |
| **CapEx** (capital expense) | Large upfront spending on equipment you own |
| **OpEx** (operating expense) | Ongoing spending on services you use |
| **Latency** | The delay between a request and its response; lower is better |
| **High availability** | Designing a system so it keeps working even when a part fails |

### Free learning resources

| Resource | Use it for |
|---|---|
| [What is Cloud Computing? (AWS)](https://aws.amazon.com/what-is-cloud-computing/) | Plain-language overview and benefits (read first) |
| [Six advantages of cloud computing (AWS whitepaper)](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html) | The six benefits in AWS's own words |
| [Types of cloud computing (AWS whitepaper)](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html) | Deployment models |
| [NIST definition of cloud computing](https://csrc.nist.gov/pubs/sp/800/145/final) | The formal definition (optional, 7 pages) |
| [AWS Skill Builder](https://skillbuilder.aws/) | Free account; search "AWS Cloud Practitioner Essentials" and watch the first module (optional) |

### Practical activity: classify the service

Read each item and decide whether it is **On-premises**, **IaaS**, **PaaS** or **SaaS**. Write your answers in your notebook, then compare them with the answer key in Section 1.11.

| # | Item | Your answer |
|---|---|---|
| 1 | A company runs its own servers in a room at its office | |
| 2 | Amazon EC2 (a virtual server you configure yourself) | |
| 3 | Gmail | |
| 4 | AWS Elastic Beanstalk (you upload code; AWS manages the servers) | |
| 5 | Microsoft 365 | |
| 6 | Amazon VPC (virtual network building blocks) | |
| 7 | Dropbox | |
| 8 | A company's own data center that uses virtualization tools | |

### Hands-on exercise: create your study notes folder

> **FREE:** This exercise uses only your Ubuntu terminal and VS Code.

You will create a folder for the whole course and open a notes file in VS Code. If you are not sure where to type, open Windows Terminal and choose the **Ubuntu-24.04** tab.

**Step 1: Create the folder.**

```bash
mkdir -p ~/cloud-journey/week01
```

- `mkdir` means "make directory" (a directory is a folder).
- `-p` means "create parent folders too, and do not complain if the folder already exists".
- `~` is a shortcut for your **home directory**, the personal folder of your Linux user.

If it works, the command prints **nothing**. In Linux, silence usually means success.

**Step 2: Move into the folder.**

```bash
cd ~/cloud-journey/week01
```

`cd` means "change directory".

**Step 3: Create and open a notes file in VS Code.**

```bash
code day01-notes.md
```

`code` opens VS Code. Because you are inside WSL, VS Code connects to Ubuntu automatically (you will see **WSL: Ubuntu-24.04** in the bottom-left corner of VS Code). On the first run, VS Code may install a small helper called VS Code Server; wait a few seconds.

**Step 4: Write three lines in the file and save it** (press `Ctrl+S`):

```markdown
# Day 1 notes
- Cloud computing = renting computing resources on demand and paying for what I use.
- IaaS = I manage the OS; PaaS = I manage my code; SaaS = I just use the software.
```

**Step 5: Check the file from the terminal.**

```bash
ls -l
```

```text
total 4
-rw-r--r-- 1 student student 187 Mar  3 09:15 day01-notes.md
```

`ls -l` lists files in "long" format. You see the file name, its size in bytes and when it was changed. (The owner column and the `-rw-r--r--` permissions are explained on Day 9.)

```bash
cat day01-notes.md
```

`cat` prints the file contents in the terminal.

> **TIP:** If `code day01-notes.md` says `command not found`, see Section 1.6 (VS Code does not open from WSL).

### Revision questions

1. What are the five essential characteristics of cloud computing?
2. Why is "pay only for what you use" attractive for a small startup?
3. What is the difference between scalability and elasticity?
4. In IaaS, who manages the operating system: you or the provider?
5. Give one example each of IaaS, PaaS and SaaS.
6. What is a hybrid cloud?

### Completion checklist

- [ ] I can explain cloud computing in two sentences.
- [ ] I can name at least four of the six advantages of cloud computing.
- [ ] I can explain IaaS, PaaS and SaaS with one example each.
- [ ] I completed the classification activity.
- [ ] I created `~/cloud-journey/week01/day01-notes.md` and opened it in VS Code.
- [ ] I wrote my three-line daily note.

---

## 1.3 Day 2: AWS Overview, Shared Responsibility and Cost Safety

| Time | Plan for today |
|---|---|
| 15 min | Read "Concepts to understand" |
| 20 min | Read the AWS Shared Responsibility page and the Free plan pages |
| 20 min | Pricing Calculator activity + write your safety rules |
| 5 min | Revision questions and checklist |

### Learning objectives

By the end of Day 2 you can:

1. Describe what AWS is and the three ways to interact with it.
2. Name the main categories of AWS services and one service in each.
3. Explain the shared responsibility model with examples for EC2 and S3.
4. Explain the AWS Free plan and Paid plan, and why billing alerts do not stop spending.
5. List the AWS resources that most often cause surprise bills.

### Concepts to understand

#### What is AWS?

**Amazon Web Services (AWS)** is Amazon's cloud platform. It offers hundreds of services that you rent over the internet. You can use them in three main ways:

| Way to use AWS | What it is | When you will learn it |
|---|---|---|
| **AWS Management Console** | A website with buttons and forms | From Week 5 |
| **AWS CLI** (Command Line Interface) | A program where you type commands | Week 10 |
| **SDKs** such as **Boto3** (for Python) | Libraries that let your code create and manage AWS resources | Week 10 |

Later you will also use **Infrastructure as Code** tools (Terraform) that describe your infrastructure in files.

#### Service categories you will study

| Category | Purpose | Services in this book |
|---|---|---|
| Compute | Run programs | EC2, Lambda |
| Storage | Keep files and disks | S3, EBS |
| Databases | Keep structured data | RDS |
| Networking and content delivery | Connect and deliver | VPC, CloudFront |
| Security and identity | Control who can do what | IAM |
| Management and monitoring | Watch and operate | CloudWatch |

#### Two words you will hear constantly

- **Region:** a separate geographic area where AWS has data centers (for example, Europe (Ireland) or US East (N. Virginia)). Each Region is independent.
- **Availability Zone (AZ):** one or more separate data centers inside a Region, with their own power and networking. Using several AZs helps your application survive a failure in one.

You will study these properly in Week 5. For now, remember: **you choose the Region where your resources live**, and most resources exist only in that Region.

#### The shared responsibility model

Security in the cloud is a partnership. AWS protects the cloud itself, and you protect what you put in it.

![Figure 1.3 - AWS secures the cloud; you secure what you put in the cloud](diagrams/02-shared-responsibility.svg)

> **DOCS:** AWS states that it is responsible for protecting the infrastructure that runs AWS services: the hardware, software, networking and facilities. Customer responsibility depends on the services selected. For Amazon EC2, the customer manages the guest operating system (including updates and security patches), installed application software, and the configuration of the AWS-provided firewall called a security group. For abstracted services such as Amazon S3 and Amazon DynamoDB, AWS operates the infrastructure layer, operating system and platforms; customers manage their data (including encryption options), classify their assets and use IAM to set permissions. (Source: AWS Shared Responsibility Model.)

The more control a service gives you, the more you must secure:

| Service | AWS manages | You manage |
|---|---|---|
| **EC2** (virtual server, IaaS) | Data center, hardware, virtualization | Operating system and its patches, software, firewall rules, data, IAM |
| **S3** (object storage) | Data center, hardware, the storage service software | Who may access each bucket, encryption choices, your data |
| **Lambda** (serverless) | Servers, the operating system, the runtime platform | Your function code, its permissions, configuration |

**Shared controls.** Some controls belong to both sides in different ways. AWS patches the infrastructure; you patch your guest operating systems and applications.

> **Real-world example:** An attacker finds an old, unpatched web application on an EC2 server and breaks in. Who was responsible for the patch? **You.** AWS secured the data center and hardware, but the operating system and application on your instance are yours. This is the most common beginner misunderstanding.

#### Paying for AWS: plans and billing tools

> **DOCS:** At the time of writing, AWS offers new customers two account plans. The **Free plan** gives USD 100 in credits at sign-up, and you can earn up to USD 100 more by completing activities. It ends after six months or when credits are used up, whichever comes first. After that, the account closes and AWS retains your content for 90 days; you can upgrade to a Paid plan within that time. The Free plan gives access to select services only. The **Paid plan** gives access to all services and charges standard pay-as-you-go prices beyond your credits. (Sources: AWS Free Tier page and "Choosing a plan" in the AWS Billing documentation.)

> **WARNING:** AWS can change plans, credits and free-usage rules. **Always read the current rules on the AWS Free Tier page** before creating an account, and check which plan your account is on in the Billing console. This book teaches safe habits, not guaranteed prices.

Tools you will use to stay in control:

| Tool | What it does |
|---|---|
| **Billing and Cost Management console** | Shows your bills, credits and Free Tier usage |
| **AWS Budgets** | Sends you an alert (for example by email) when cost or usage passes a limit you set |
| **Cost Explorer** | Graphs your spending by service and Region |
| **AWS Pricing Calculator** | Estimates the cost of an architecture *before* you build it. It works without signing in |

> **WARNING:** A budget is an **alarm, not a brake**. By default a budget alert only notifies you; it does not stop or delete anything. Billing data can also lag by hours, so a surprise may show up a day later. The only reliable protection is to **clean up every lab**.

#### The usual suspects: resources that surprise beginners

| Resource | Why it surprises people | Prevention |
|---|---|---|
| **NAT Gateway** | Charged by the hour it exists *and* per GB of data it processes | Avoid in labs unless required; delete right after the lab |
| **Public IPv4 addresses and Elastic IPs** | AWS charges for public IPv4 addresses; an unused Elastic IP still costs money | Check the VPC pricing page; release Elastic IPs you do not use |
| **EBS volumes and snapshots** | Extra disks and snapshots can remain after an instance is terminated | Check the Volumes and Snapshots lists after every EC2 lab |
| **RDS databases** | Billed while running (and for storage and backups) | Delete the instance after the lab; remember that stopped databases restart automatically after a number of days |
| **Load balancers** | Billed for every hour they exist | Delete after the lab |
| **Data transfer out to the internet** | Data leaving AWS is charged beyond a free allowance | Keep labs small; avoid large downloads |
| **CloudWatch Logs and custom metrics** | Stored logs and custom metrics are billed | Set a short log retention; delete test log groups |
| **Route 53 hosted zones** | A monthly fee per hosted zone | Delete test zones |

> **COST:** Pricing varies by Region and changes over time. For any service, open its official pricing page (for example, search "Amazon VPC pricing") before the lab.

### Free learning resources

| Resource | Use it for |
|---|---|
| [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/) | The official model and examples (read fully, 10 min) |
| [AWS Free Tier](https://aws.amazon.com/free/) | Current free plan, credits and always-free services |
| [Choosing a plan (AWS Billing docs)](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) | Free plan vs Paid plan details |
| [Managing your costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) | How budgets and alerts work (preview; you will build one on Day 29) |
| [AWS Pricing Calculator](https://calculator.aws/) | Estimating costs without an account |
| [AWS global infrastructure](https://aws.amazon.com/about-aws/global-infrastructure/) | Regions and Availability Zones (skim only) |

### Practical activity: who is responsible?

For each situation, decide whether **AWS**, the **customer (you)** or **both (shared)** is responsible. Check your answers in Section 1.11.

| # | Situation | Your answer |
|---|---|---|
| 1 | Physical security of an AWS data center | |
| 2 | Deciding who can read the files in your S3 bucket | |
| 3 | Installing security updates inside the operating system of your EC2 instance | |
| 4 | Replacing a failed hard drive inside an AWS data center | |
| 5 | Turning on MFA for your IAM users | |
| 6 | Opening a port in your instance's security group | |
| 7 | Securing the virtualization layer that runs customer instances | |
| 8 | The code of a Lambda function you wrote | |
| 9 | Patch management in general | |

### Hands-on exercise: estimate a cost and write your safety rules

> **FREE:** The AWS Pricing Calculator needs no account. Do **not** sign up for anything today.

**Part A: Use the AWS Pricing Calculator (10 minutes).**

1. Open <https://calculator.aws/> and choose **Create estimate**.
2. Search for **Amazon EC2** and configure one small Linux instance in one Region.
3. Change the usage from "running all month" to "8 hours per day" and watch how the estimate changes.
4. Write in your notes: *"The estimate changed by about ___ when I ran the server fewer hours."*

> **TIP:** The goal is **not** to predict a real bill. The goal is to learn that cost depends on size, hours, Region and data transfer, and that you can estimate *before* you build.

**Part B: Write your personal safety rules (10 minutes).**

```bash
cd ~/cloud-journey/week01
touch aws-safety-rules.md
code aws-safety-rules.md
```

- `touch file` creates an **empty file** if it does not exist (and updates its time if it does).

In the file, write five rules in your own words, using the Cost-Safety Charter (Section 0.4) as a guide. For example:

```markdown
# My AWS safety rules
1. I will turn on MFA for the root user before anything else.
2. I will create a budget alert before launching any resource.
3. I will clean up every lab and check the bill the next day.
4. I will never put an access key in code or GitHub.
5. I will read the cost label before every lab.
```

Save the file, then count its lines:

```bash
wc -l aws-safety-rules.md
```

```text
6 aws-safety-rules.md
```

`wc -l` prints the number of lines followed by the file name (`wc` means "word count"; `-l` selects lines).

### Revision questions

1. Name the three main ways to interact with AWS.
2. What is the difference between a Region and an Availability Zone?
3. Who patches the operating system of an EC2 instance?
4. Give one example of something AWS is responsible for and one the customer is responsible for.
5. Does an AWS budget alert stop your resources when the limit is reached? Explain.
6. Name three AWS resources that can cause surprise charges.

### Completion checklist

- [ ] I can explain what AWS is and the three ways to use it.
- [ ] I can explain the shared responsibility model with an EC2 example and an S3 example.
- [ ] I know that a budget alert does not stop spending.
- [ ] I can list at least five resources on the "usual suspects" table.
- [ ] I tried the AWS Pricing Calculator without creating an account.
- [ ] I created `aws-safety-rules.md` with my own five rules.

---

## 1.4 Day 3: Linux and Ubuntu 24.04 LTS Explained

| Time | Plan for today |
|---|---|
| 15 min | Read "Concepts to understand" |
| 20 min | Work through the Ubuntu command-line tutorial |
| 20 min | Run the commands in the hands-on exercise |
| 5 min | Revision questions and checklist |

### Learning objectives

By the end of Day 3 you can:

1. Explain what an operating system, a kernel and a Linux distribution are.
2. Explain why Linux is central to cloud and DevOps work.
3. Explain what "Ubuntu 24.04 LTS" means and how long it is supported.
4. Read a shell prompt and split a command into command, options and arguments.
5. Run your first commands and ask the system for help.

### Concepts to understand

#### Operating system, kernel and distribution

An **operating system (OS)** is the software that manages the hardware (processor, memory, disk, network) and runs your programs. Windows, macOS, Android and Linux are operating systems.

The heart of an OS is the **kernel**. The kernel decides which program uses the processor, hands out memory, talks to disks and network cards, and keeps programs separate from each other.

![Figure 1.4 - Layers of a Linux system, from hardware to you](diagrams/04-linux-layers.svg)

**Linux** is, strictly speaking, a *kernel*, started in 1991 by Linus Torvalds and developed today by thousands of contributors. A kernel alone is not usable, so people combine it with tools (many from the GNU project), a package manager and defaults. Such a ready-to-use bundle is called a **distribution** (or **distro**).

#### Open source

Linux is **open source**: its source code is public, and its license lets you use, study, change and share it. This is why Linux is free to download, why it is everywhere (servers, phones, cars, routers) and why a worldwide community fixes bugs quickly.

#### Why Linux matters for AWS and DevOps

- Most cloud servers run Linux, and AWS provides ready-made Linux images (Amazon Linux, Ubuntu, Debian, Red Hat and others).
- It is lightweight, stable and fully controllable from text commands, which makes it **easy to automate**.
- Containers (Docker), Kubernetes, Terraform and most CI/CD tools are built for Linux first.
- Job descriptions for cloud and DevOps roles almost always list Linux skills.

#### Popular distributions

| Distribution | Family | Package tool | Typical use |
|---|---|---|---|
| **Ubuntu** | Debian | `apt` | Beginners, desktops, servers, cloud, WSL (this book) |
| **Debian** | Debian | `apt` | Very stable servers; Ubuntu is built on it |
| **Amazon Linux** | Red Hat style | `dnf` | Optimized for AWS (you will see it on EC2) |
| **RHEL, Rocky Linux, AlmaLinux** | Red Hat | `dnf` | Enterprise servers |
| **Alpine Linux** | Independent | `apk` | Very small container images |

> **NOTE:** The tools you learn on Ubuntu (bash, permissions, processes, networking) work on every distribution. Mainly the package manager changes.

#### Ubuntu and "LTS"

**Ubuntu** is a Linux distribution published by a company called **Canonical**. Version numbers are *year.month*: **24.04** means April 2024. Each release also has a codename; 24.04 is **"Noble Numbat"**.

- **LTS** means **Long Term Support**. A new LTS appears every two years.
- LTS releases are recommended for servers because they receive security updates for years.
- **Interim** releases appear every six months and are supported for a much shorter time.

> **DOCS:** According to Ubuntu's release cycle page, Ubuntu 24.04 LTS (released April 2024) receives standard security maintenance until **May 2029**, and Expanded Security Maintenance through **Ubuntu Pro** until **May 2034**. Ubuntu Pro is free for personal use on up to five machines. (Source: <https://ubuntu.com/about/release-cycle>.)

> **NOTE:** A newer LTS, Ubuntu 26.04, has been released since 24.04. **Stay on 24.04 for this course** so your screens match the book. Everything you learn transfers directly, and 24.04 is supported until 2029.

#### Terminal, shell and prompt

Three words people mix up:

| Term | Meaning |
|---|---|
| **Terminal** | The window where you type (Windows Terminal, the VS Code terminal) |
| **Shell** | The program inside the terminal that reads your commands and runs them. Ubuntu's default is **bash** |
| **CLI** | *Command Line Interface*: controlling a computer by typing commands |

When your terminal opens, it shows a **prompt**:

```text
student@DESKTOP-4F2K9QL:~$
```

| Part | Meaning |
|---|---|
| `student` | Your Linux user name |
| `@` | "at" |
| `DESKTOP-4F2K9QL` | The computer's host name |
| `:` | Separator |
| `~` | Current directory (`~` = your home directory) |
| `$` | You are a normal user. A `#` instead would mean the administrator (root) |

#### Anatomy of a command

Almost every command follows this pattern:

```text
command  [options]  [arguments]
```

Example: `ls -l /etc`

| Piece | Role |
|---|---|
| `ls` | The **command**: list directory contents |
| `-l` | An **option** (also called flag or switch): change how the command behaves (long format) |
| `/etc` | An **argument**: what the command works on |

Rules that save beginners hours:

- Linux is **case-sensitive**: `Notes.txt` and `notes.txt` are different files.
- Short options use one dash (`-l`); long options use two (`--all`). Short ones can be combined: `-la` means `-l -a`.
- Press **Tab** to auto-complete names. Press **Up arrow** to recall earlier commands.
- Press **Ctrl+C** to stop a running command, and **Ctrl+L** (or type `clear`) to clean the screen.
- Spaces separate words; a file name with a space needs quotes: `"my notes.txt"`.
- Linux rarely confirms success. **No output usually means it worked.**

#### Getting help

| Method | Example | Result |
|---|---|---|
| `--help` | `ls --help` | A short usage summary |
| `man` | `man ls` | The full manual page (press `q` to quit, `/word` to search) |

> **NOTE:** Some minimal WSL installs do not include `man`. If you see `man: command not found`, install it later with `sudo apt install man-db` (you will learn `apt` on Day 13). Until then use `--help`.

### Free learning resources

| Resource | Use it for |
|---|---|
| [Ubuntu tutorial: The Linux command line for beginners](https://ubuntu.com/tutorials/command-line-for-beginners) | Main tutorial for today (20 min) |
| [Linux Journey](https://linuxjourney.com/) | "Command Line" section; friendly lessons with quizzes (may block automated checkers but opens in a browser) |
| [Ubuntu release cycle](https://ubuntu.com/about/release-cycle) | LTS dates and support |
| [The Linux Kernel Archives: About Linux](https://www.kernel.org/linux.html) | Kernel background (optional) |
| [Introduction to Linux (The Linux Documentation Project)](https://tldp.org/LDP/intro-linux/html/) | Deeper reading for later (optional) |
| [The Open Source Definition](https://opensource.org/osd) | What "open source" officially means (optional) |

### Practical activity: decode the commands

For each command, identify the **command**, the **options** and the **arguments**. Check your answers in Section 1.11.

| # | Command | Command? | Options? | Arguments? |
|---|---|---|---|---|
| 1 | `ls -l /etc` | | | |
| 2 | `mkdir -p projects` | | | |
| 3 | `cp notes.txt backup.txt` | | | |
| 4 | `uname -r` | | | |
| 5 | `ls -la ~` | | | |

### Hands-on exercise: your first commands

> **FREE:** Type each command in your Ubuntu terminal and compare with the expected output. Your values will differ.

**1. Who am I, and where is this computer?**

```bash
whoami
hostname
pwd
```

```text
student
DESKTOP-4F2K9QL
/home/student
```

- `whoami` prints your user name.
- `hostname` prints the computer's name.
- `pwd` means *print working directory*: the folder you are in right now. `/home/student` is your home directory (`~`).

**2. What time is it, and how do I print text?**

```bash
date
echo "Hello, Linux"
```

```text
Tue Mar  3 09:41:12 UTC 2026
Hello, Linux
```

- `date` prints the current date and time (your time zone may differ).
- `echo` prints the text you give it. You will use it constantly in scripts.

**3. Which Linux am I running?**

```bash
cat /etc/os-release
```

```text
PRETTY_NAME="Ubuntu 24.04.3 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.3 LTS (Noble Numbat)"
VERSION_CODENAME=noble
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=noble
LOGO=ubuntu-logo
```

`cat` prints a file. `/etc/os-release` is a standard file that describes the distribution. The last number in `24.04.3` is the *point release* and may differ on your computer. The key facts: `VERSION_ID="24.04"`, `ID=ubuntu`.

**4. Try options on `ls`.**

```bash
cd ~
ls
ls -a
ls -l
ls -la
```

```text
cloud-journey
.  ..  .bash_logout  .bashrc  .profile  cloud-journey
total 4
drwxr-xr-x 3 student student 4096 Mar  3 09:15 cloud-journey
total 32
drwxr-x--- 5 student student 4096 Mar  3 09:41 .
drwxr-xr-x 3 root    root    4096 Mar  3 09:00 ..
-rw-r--r-- 1 student student  220 Mar  3 09:00 .bash_logout
-rw-r--r-- 1 student student 3771 Mar  3 09:00 .bashrc
-rw-r--r-- 1 student student  807 Mar  3 09:00 .profile
drwxr-xr-x 3 student student 4096 Mar  3 09:15 cloud-journey
```

- `ls` lists names. `-a` (*all*) also shows **hidden files**, whose names start with a dot.
- `-l` (*long*) shows details. `-la` combines both.
- `.` means "this directory" and `..` means "the parent directory".
- Your home folder will contain other items too (for example `.cache`, `.config`, `.vscode-server`).

**5. Practice getting help and shortcuts.**

```bash
ls --help
```

Scroll the output and find the line that describes `-a`. Then press **Up arrow** to bring back an earlier command, press **Tab** after typing `cd cl` to auto-complete `cloud-journey`, and press **Ctrl+L** to clear the screen. Finally:

```bash
history
```

```text
    1  whoami
    2  hostname
    3  pwd
    4  date
    5  echo "Hello, Linux"
```

`history` shows the commands you ran earlier. You can rerun number 4 by typing `!4`.

**6. Save a note.**

```bash
cd ~/cloud-journey/week01
code day03-notes.md
```

Write: what a kernel is, what a distribution is, and what "LTS" means (one line each).

### Revision questions

1. What is the difference between Linux, a Linux distribution and Ubuntu?
2. What does LTS stand for, and why do servers use LTS releases?
3. What is the difference between a terminal and a shell?
4. In `ls -la ~`, which part is the command, the option and the argument?
5. Why does `Notes.txt` differ from `notes.txt` in Linux?
6. How do you ask a command how to use it?

### Completion checklist

- [ ] I can explain kernel, distribution, open source and LTS.
- [ ] I can explain why Linux matters for cloud and DevOps.
- [ ] I can read my shell prompt part by part.
- [ ] I ran `whoami`, `hostname`, `pwd`, `date`, `echo` and `cat /etc/os-release`.
- [ ] I used `ls`, `ls -a`, `ls -l` and `ls -la` and can explain the difference.
- [ ] I used Tab completion, Up arrow, `Ctrl+L` and `history`.
- [ ] I wrote `day03-notes.md`.

---

## 1.5 Day 4: Verify and Tour Your WSL 2 Ubuntu Environment

| Time | Plan for today |
|---|---|
| 15 min | Read "Concepts to understand" |
| 20 min | Read the Microsoft WSL and VS Code pages (skim) |
| 20 min | Lab 1.1: build your system report |
| 5 min | Revision questions and checklist |

> **NOTE:** Your environment is already installed. Today you **verify and understand** it; you do **not** reinstall anything.

### Learning objectives

By the end of Day 4 you can:

1. Explain what WSL 2 is and where your Linux files live.
2. Check your WSL distribution and version from PowerShell.
3. Check your Ubuntu version, kernel, CPU, memory and disk from the Ubuntu terminal.
4. Confirm that VS Code is connected to Ubuntu through WSL.
5. Update your Ubuntu packages safely with `sudo apt update` and `sudo apt upgrade`.
6. Save command output into a file with `>` and `>>`.

### Concepts to understand

#### What is WSL 2?

**WSL** (*Windows Subsystem for Linux*) lets you run Linux directly on Windows, without dual-booting and without managing a separate virtual machine program. **WSL 2** runs a real Linux **kernel** inside a lightweight virtual machine that Windows starts and stops for you. You get real Linux behavior (so Docker, Linux tools and scripts work as on a server) with fast file access inside the Linux file system.

![Figure 1.5 - How Windows 11, WSL 2, Ubuntu and VS Code fit together](diagrams/03-wsl-architecture.svg)

Key ideas from the diagram:

- **Ubuntu 24.04** runs inside WSL 2. You use it through **Windows Terminal** (or the Ubuntu app).
- **VS Code** stays a normal Windows app. The **WSL extension** installs a small **VS Code Server** inside Ubuntu, so the editor window is on Windows but your files, terminal and tools are in Linux.
- Your Linux files live in the Linux file system, for example `/home/student`.
- Your Windows drives are available inside Ubuntu under `/mnt/c`, `/mnt/d`, and so on.

> **DOCS:** Microsoft recommends storing the files you work on with Linux tools in the **Linux file system** (your home directory) instead of the Windows file system (`/mnt/c`), because file access across the two is slower. (Source: Microsoft Learn, "Working across file systems".)

> **TIP:** Rule for this course: **keep all projects under `~/` (for example `~/cloud-journey`)**, never under `/mnt/c/...`.

#### Reaching Linux files from Windows

From the Ubuntu terminal, open the current folder in Windows File Explorer:

```bash
explorer.exe .
```

The address bar will show a path like `\\wsl.localhost\Ubuntu-24.04\home\student\cloud-journey\week01`. You can also type `\\wsl.localhost\Ubuntu-24.04` into File Explorer.

#### WSL commands you run in Windows (PowerShell)

These commands manage WSL itself, so you run them in **PowerShell or Windows Terminal (PowerShell tab)**, not inside Ubuntu.

| Command | Meaning |
|---|---|
| `wsl --list --verbose` (or `wsl -l -v`) | List installed distributions, their state and WSL version |
| `wsl --version` | Show WSL, kernel and Windows component versions |
| `wsl --status` | Show the default distribution and default WSL version |
| `wsl --shutdown` | Stop **all** running distributions and the WSL virtual machine |
| `wsl --terminate <name>` | Stop one distribution |
| `wsl --update` | Update the WSL package |
| `wsl --set-version <name> 2` | Convert a distribution to WSL 2 |

> **DOCS:** These commands are described on Microsoft Learn under "Basic commands for WSL".

#### Administrator rights: `sudo`

Normal users cannot change the system, which protects it from accidents. To run one command with administrator (**root**) rights, put `sudo` (*superuser do*) in front of it. The first time, Ubuntu asks for **your** password.

> **NOTE:** When you type your password, **nothing appears on the screen** (no dots, no stars). That is normal Linux behavior. Type it and press Enter.

> **WARNING:** `sudo` can delete or break anything. Use it only when a command truly needs it, and read the command twice first. Never paste `sudo` commands you do not understand.

#### Keeping packages updated

Ubuntu installs software from online collections called **repositories**, using the **apt** tool (full coverage on Day 13).

| Command | What it does |
|---|---|
| `sudo apt update` | Downloads the latest *list* of available packages. It installs nothing |
| `apt list --upgradable` | Shows which installed packages have newer versions |
| `sudo apt upgrade` | Installs the newer versions of packages you already have |

> **WARNING:** Do **not** run `do-release-upgrade` or accept a "new Ubuntu release is available" prompt during this course. It would move you to a newer Ubuntu version than this book uses.

#### Saving command output with redirection

By default, command output appears on screen. You can send it to a file instead:

| Symbol | Meaning | Example |
|---|---|---|
| `>` | **Write** output to a file (replaces existing content) | `date > report.txt` |
| `>>` | **Append** output to the end of a file | `uname -r >> report.txt` |

> **WARNING:** `>` overwrites the file without asking. Use `>>` when you want to keep what is already there.

### Free learning resources

| Resource | Use it for |
|---|---|
| [Microsoft Learn: Basic commands for WSL](https://learn.microsoft.com/en-us/windows/wsl/basic-commands) | The `wsl` commands in this lesson |
| [Microsoft Learn: Working across file systems](https://learn.microsoft.com/en-us/windows/wsl/filesystems) | Where to store files |
| [Microsoft Learn: Get started using VS Code with WSL](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-vscode) | VS Code and WSL together |
| [VS Code: Developing in WSL](https://code.visualstudio.com/docs/remote/wsl) | How the WSL extension works |
| [Microsoft Learn: Use systemd to manage Linux services with WSL](https://learn.microsoft.com/en-us/windows/wsl/systemd) | systemd in WSL (needed for services on Day 12) |
| [Ubuntu on WSL documentation](https://documentation.ubuntu.com/wsl/latest/) | Ubuntu's own WSL guide |

### Practical activity: environment health check

Open **PowerShell** (Windows Terminal, PowerShell tab). Run each Windows-side command and write the result in your notes.

```powershell
wsl --list --verbose
```

```text
  NAME            STATE           VERSION
* Ubuntu-24.04    Running         2
```

- The `*` marks the default distribution. **VERSION must be `2`.** Your name might be `Ubuntu` instead of `Ubuntu-24.04`; use the name you see everywhere below.

```powershell
wsl --status
```

```text
Default Distribution: Ubuntu-24.04
Default Version: 2
```

Newer WSL versions may print additional lines. Then run:

```powershell
wsl --version
```

```text
WSL version: 2.x.x.x
Kernel version: 6.x.x.x-x
WSLg version: 1.x.xx
Windows version: 10.0.xxxxx.xxxx
```

(The exact numbers differ on every computer and change with updates.)

### Hands-on exercise: Lab 1.1 System Report

> **FREE:** All steps run inside your Ubuntu terminal.

**Objective:** inspect your Linux environment and save the results in a file you can show later.

**Step 1: Open the lab folder.**

```bash
cd ~/cloud-journey/week01
pwd
```

```text
/home/student/cloud-journey/week01
```

**Step 2: Check the system with individual commands.**

```bash
lsb_release -a
```

```text
No LSB modules are available.
Distributor ID: Ubuntu
Description:    Ubuntu 24.04.3 LTS
Release:        24.04
Codename:       noble
```

`lsb_release -a` prints distribution details (`-a` = all). The "No LSB modules" line is normal.

```bash
uname -r
uname -a
```

```text
6.6.87.2-microsoft-standard-WSL2
Linux DESKTOP-4F2K9QL 6.6.87.2-microsoft-standard-WSL2 #1 SMP PREEMPT_DYNAMIC Thu Jun  5 18:30:46 UTC 2025 x86_64 x86_64 x86_64 GNU/Linux
```

`uname` prints kernel information: `-r` the kernel release, `-a` everything. The text `microsoft-standard-WSL2` confirms you are in WSL 2.

```bash
nproc
free -h
df -h /
```

```text
8
               total        used        free      shared  buff/cache   available
Mem:           7.7Gi       612Mi       6.3Gi       3.0Mi       1.0Gi       7.1Gi
Swap:          2.0Gi          0B       2.0Gi
Filesystem      Size  Used Avail Use% Mounted on
/dev/sdd       1007G  3.1G  953G   1% /
```

| Command | Meaning |
|---|---|
| `nproc` | Number of processor cores available |
| `free -h` | Memory usage in human-readable units (`-h` = Gi, Mi). Look at the *Mem* row |
| `df -h /` | Disk usage of the file system mounted at `/` (`df` = *disk free*) |

```bash
echo $SHELL
ps -p 1 -o comm=
```

```text
/bin/bash
systemd
```

- `$SHELL` is a **variable** holding the path of your login shell.
- `ps -p 1 -o comm=` prints the name of process number 1, the first program the system starts (`-p 1` selects process 1; `-o comm=` prints only its command name). `systemd` means the modern service manager is running. If you see `init` instead, see Section 1.6.

**Step 3: Build the report with redirection.** Run these commands one at a time:

```bash
echo "=== System report ===" > system-report.txt
date >> system-report.txt
echo "" >> system-report.txt
echo "--- Ubuntu release ---" >> system-report.txt
lsb_release -ds >> system-report.txt
echo "--- Kernel ---" >> system-report.txt
uname -r >> system-report.txt
echo "--- CPU cores ---" >> system-report.txt
nproc >> system-report.txt
echo "--- Memory ---" >> system-report.txt
free -h >> system-report.txt
echo "--- Disk ---" >> system-report.txt
df -h / >> system-report.txt
```

Notice that the first command uses `>` (start a fresh file) and all the others use `>>` (add to it). `echo ""` adds an empty line. The `lsb_release -ds` option pair prints just the description on one line.

**Step 4: Read the report.**

```bash
cat system-report.txt
```

```text
=== System report ===
Tue Mar  3 10:05:44 UTC 2026

--- Ubuntu release ---
Ubuntu 24.04.3 LTS
--- Kernel ---
6.6.87.2-microsoft-standard-WSL2
--- CPU cores ---
8
--- Memory ---
               total        used        free      shared  buff/cache   available
Mem:           7.7Gi       612Mi       6.3Gi       3.0Mi       1.0Gi       7.1Gi
Swap:          2.0Gi          0B       2.0Gi
--- Disk ---
Filesystem      Size  Used Avail Use% Mounted on
/dev/sdd       1007G  3.1G  953G   1% /
```

Count the lines and view the first and last few:

```bash
wc -l system-report.txt
head -n 5 system-report.txt
tail -n 3 system-report.txt
```

`head -n 5` prints the first 5 lines; `tail -n 3` prints the last 3.

**Step 5: Update Ubuntu safely.**

```bash
sudo apt update
```

```text
[sudo] password for student:
Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease
Get:2 http://archive.ubuntu.com/ubuntu noble-updates InRelease [126 kB]
Get:3 http://security.ubuntu.com/ubuntu noble-security InRelease [126 kB]
Fetched 2,517 kB in 3s (850 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
12 packages can be upgraded. Run 'apt list --upgradable' to see them.
```

The number of upgradable packages will differ. Look at them, then install:

```bash
apt list --upgradable
sudo apt upgrade -y
```

`-y` means "answer yes to the confirmation question". The final lines show how many packages were upgraded. Run `sudo apt update` once more; it should now end with `All packages are up to date.`

**Step 6: Confirm VS Code is connected to Ubuntu.**

```bash
code .
```

In the VS Code window that opens, check these three things:

1. The bottom-left corner shows **WSL: Ubuntu-24.04** (a green or blue box).
2. The Explorer panel shows `system-report.txt`.
3. Open the built-in terminal with **Ctrl+\`** and run `pwd`. It should print `/home/student/cloud-journey/week01`, an Ubuntu path, not a `C:\` path.

**Step 7: Peek at Windows files from Linux** (read-only look; change nothing):

```bash
ls /mnt/c
```

You will see your Windows `C:` drive folders (for example `Users`, `Windows`, `Program Files`). This shows how the two worlds connect.

**Verification table: your environment is healthy when...**

| Check | Command | Healthy result |
|---|---|---|
| Distribution | `wsl -l -v` (PowerShell) | Ubuntu-24.04 with VERSION 2 |
| Ubuntu version | `lsb_release -a` | Release 24.04, codename noble |
| Kernel | `uname -r` | Ends with `microsoft-standard-WSL2` |
| Shell | `echo $SHELL` | `/bin/bash` |
| Packages | `sudo apt update` | Runs with no `Err` lines |
| VS Code | `code .` | Bottom-left shows `WSL: Ubuntu-24.04` |
| Project location | `pwd` | Starts with `/home/` |

### Revision questions

1. What is WSL 2, and what does it run inside a lightweight virtual machine?
2. Which command, and in which program, lists your distributions and WSL versions?
3. Why should projects live in `~/` instead of `/mnt/c`?
4. What is the difference between `sudo apt update` and `sudo apt upgrade`?
5. What is the difference between `>` and `>>`?
6. What does `ps -p 1 -o comm=` tell you?

### Completion checklist

- [ ] `wsl -l -v` shows my Ubuntu with VERSION 2.
- [ ] I ran `lsb_release -a`, `uname -r`, `nproc`, `free -h` and `df -h /`.
- [ ] I created `system-report.txt` using `>` and `>>`.
- [ ] I ran `sudo apt update` and `sudo apt upgrade -y` successfully.
- [ ] `code .` opened VS Code showing `WSL: Ubuntu-24.04`.
- [ ] I know projects belong in `~/`, not `/mnt/c`.
- [ ] I wrote my daily note and updated my progress tracker.

---

## 1.6 Common Errors and Troubleshooting

Errors are normal. Read the **whole message**, copy the key phrase, and search for it. Most messages tell you exactly what is wrong.

### Linux terminal errors

| Message or symptom | Likely cause | What to do |
|---|---|---|
| `bash: lsb-release: command not found` | Typo (`lsb_release` uses an underscore), or the program is not installed | Check the spelling. Use `which <name>` to see if it exists. Install with `sudo apt install <package>` if needed |
| `Permission denied` | You are not allowed to do that as a normal user | Check you typed the right path. If the action truly needs administrator rights, add `sudo`. Do not use `sudo` casually |
| `No such file or directory` | Wrong path, wrong spelling, or wrong letter case | Run `pwd` and `ls` to see where you are. Use **Tab** completion to avoid typos |
| Typing a password shows nothing | Normal Linux behavior | Type the password and press Enter |
| The terminal seems frozen | A command is still running | Press **Ctrl+C** to stop it |
| `man: command not found` or `No manual entry for ...` | Manual pages are not installed in your minimal WSL image | Use `--help`, or install with `sudo apt install man-db` |

### apt (package) errors

| Message or symptom | Likely cause | What to do |
|---|---|---|
| `E: Unable to locate package xyz` | Package lists are outdated, or the name is wrong | Run `sudo apt update`, then check the name |
| `E: Could not get lock /var/lib/dpkg/lock-frontend` | Another apt or update process is running | Wait a minute and retry. **Do not delete lock files** |
| `Temporary failure resolving 'archive.ubuntu.com'` | A DNS or network problem (VPN, firewall, no internet) | Check that Windows has internet. Disconnect a VPN and retry. Run `wsl --shutdown` in PowerShell, reopen Ubuntu, and retry. DNS is explained in Week 3 |
| `Err:` lines or `Failed to fetch` | Temporary mirror or network problem | Retry later; run `sudo apt update` again |

### WSL and VS Code errors

| Message or symptom | Likely cause | What to do |
|---|---|---|
| `code: command not found` inside Ubuntu | VS Code's `code` command is not on the PATH of WSL, or WSL was started before VS Code was installed | Run `wsl --shutdown` in PowerShell and reopen Ubuntu. If it persists, reinstall VS Code on **Windows** with the "Add to PATH" option, or open VS Code on Windows and use the green **><** button (bottom-left) then **Connect to WSL** |
| VS Code shows no `WSL: Ubuntu-24.04` label | The WSL extension is missing or you opened a Windows folder | In VS Code, install the extension named **WSL** (publisher: Microsoft), then use `code .` from the Ubuntu terminal |
| `wsl -l -v` shows VERSION `1` | The distribution uses WSL 1 | In PowerShell: `wsl --set-version Ubuntu-24.04 2` (use your distribution name) |
| Everything feels slow in `/mnt/c/...` | Cross-file-system access is slow | Move projects to `~/` (the Linux file system) |
| `ps -p 1 -o comm=` prints `init`, not `systemd` | systemd is not enabled for this distribution | Edit `/etc/wsl.conf` (see the box below), then run `wsl --shutdown` |
| You forgot your Ubuntu password | | In PowerShell: `wsl -d Ubuntu-24.04 -u root`, then `passwd student` (use your user name), then `exit` |

**Enable systemd in WSL (only if needed).** Open the file with administrator rights:

```bash
sudo nano /etc/wsl.conf
```

Make sure it contains:

```ini
[boot]
systemd=true
```

Save with `Ctrl+O`, Enter, and exit with `Ctrl+X`. Then, in PowerShell, run `wsl --shutdown` and reopen Ubuntu.

> **DOCS:** This is the method described in Microsoft's "Use systemd to manage Linux services with WSL" page.

### A reliable troubleshooting routine

1. **Read** the exact error message. Do not skim.
2. **Reproduce** it: run the command again, slowly.
3. **Check the basics:** am I in the right folder (`pwd`)? Did I spell it right? Do I have internet?
4. **Search** the exact message in quotes. Prefer official docs, Ubuntu forums and AskUbuntu.
5. **Change one thing at a time**, and test after each change.
6. **Write the fix in your notes.** Your notes become your personal knowledge base.

---

## 1.7 Independent Practice Exercises

Try these without looking back at the lessons. Answer hints are in Section 1.11.

1. **Explain it simply.** In about 100 words, explain cloud computing to a friend who has never studied IT. Do not use jargon.
2. **Classify your life.** Pick three apps or services you use every week. Say whether each is SaaS, PaaS or IaaS (or none), and why.
3. **Sale-day problem.** A shop needs 2 servers on normal days but 20 servers for 3 days each month. Compare buying 20 servers with using the cloud. Use the words CapEx, OpEx and elasticity.
4. **Calculator comparison.** In the AWS Pricing Calculator, estimate the same small EC2 instance in two different Regions. Write what changed.
5. **Responsibility.** List three things you are responsible for when you store data in an S3 bucket.
6. **Many files at once.** Create the folder `~/cloud-journey/week01/exercises`, then create three empty files `a.txt`, `b.txt`, `c.txt` with **one** `touch` command, and list them.
7. **Find an option.** Use `ls --help` to find which option sorts by modification time. Run `ls -lt ~` and explain the result.
8. **Extend the report.** Add the sections `--- User ---` (output of `whoami`), `--- Host ---` (`hostname`) and `--- Uptime ---` (`uptime -p`) to `system-report.txt` using `>>`.
9. **Read a manual.** Use `uname --help` to find the option that prints the machine hardware name. Run it.
10. **Restart WSL.** Save all work. In PowerShell run `wsl --shutdown`, reopen Ubuntu, and run `uptime -p`. Explain why the uptime is small.
11. **Support dates.** On the Ubuntu release cycle page, find the end of standard security maintenance for Ubuntu 22.04 LTS and 24.04 LTS.
12. **Draw it.** Without looking at Figure 1.5, draw how Windows 11, WSL 2, Ubuntu and VS Code connect. Check it against the figure.

---

## 1.8 Interview Questions and Answers

**1. What is cloud computing?**
Using computing resources such as servers, storage, databases and networking over the internet, on demand, and paying only for what you use, instead of buying and maintaining your own hardware.

**2. What are the main benefits of the cloud?**
Lower upfront cost (variable instead of fixed expense), the ability to scale up and down quickly, faster delivery (resources in minutes), no need to run data centers, and the ability to deploy globally. AWS summarizes these as its six advantages.

**3. Explain IaaS, PaaS and SaaS with examples.**
IaaS gives you virtual infrastructure (servers, storage, networks) and you manage the OS and above (Amazon EC2). PaaS also manages the OS and runtime so you only deploy code (AWS Elastic Beanstalk). SaaS is finished software you use (Gmail, Microsoft 365).

**4. What is the difference between scalability and elasticity?**
Scalability is the ability to handle more load by adding resources. Elasticity is scaling up *and down* quickly, often automatically, so capacity follows demand and you do not pay for idle resources.

**5. What are public, private and hybrid clouds?**
Public: resources run in a provider's cloud such as AWS. Private (on-premises): resources run in your own data center. Hybrid: the two are connected and used together.

**6. Explain the AWS shared responsibility model.**
AWS is responsible for security *of* the cloud: physical facilities, hardware, networking and the managed service infrastructure. The customer is responsible for security *in* the cloud: data, identity and access (IAM), guest operating system patches on EC2, application code, firewall (security group) rules and encryption choices. The split depends on the service.

**7. A company's EC2 server was hacked because of an unpatched operating system. Whose responsibility was it?**
The customer's. On EC2, the customer manages the guest operating system, including updates and security patches.

**8. What is Linux, and what is the difference between the kernel and a distribution?**
Linux is an open-source kernel that manages hardware, memory, processes and files. A distribution (such as Ubuntu) bundles the kernel with tools, a package manager and default settings into a usable operating system.

**9. Why is Linux so common in the cloud?**
It is free and open source, stable, secure, lightweight, easy to automate through the command line, and the standard platform for containers and DevOps tools.

**10. What does LTS mean, and why use it for servers?**
Long Term Support. LTS releases get security updates for years (five years of standard maintenance for Ubuntu LTS, with more through Ubuntu Pro), which gives servers stability and predictable maintenance.

**11. What is WSL 2?**
A feature of Windows that runs a real Linux kernel in a lightweight virtual machine, so you can run Linux distributions such as Ubuntu directly on Windows with good compatibility and performance.

**12. Why should you keep your project files in the Linux file system under WSL?**
File access between Windows and Linux file systems (such as `/mnt/c`) is slower, and Linux tools behave best on Linux file systems. Microsoft recommends working in the file system that matches the tools you use.

**13. How do you check the Ubuntu version from the command line?**
`cat /etc/os-release` or `lsb_release -a`.

**14. What is the difference between `>` and `>>` in the shell?**
`>` writes output to a file and replaces existing content; `>>` appends to the end of the file.

**15. A budget alert fired at the limit you set. Did AWS stop your resources?**
Not by default. A budget sends notifications; you must stop or delete resources yourself (or configure budget actions deliberately).

---

## 1.9 Chapter Summary

- **Cloud computing** is on-demand computing over the internet with pay-as-you-go pricing. Its five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- The **six advantages** of the cloud: variable expense, economies of scale, no capacity guessing, speed and agility, no data center upkeep, and global reach in minutes.
- **IaaS, PaaS and SaaS** differ in how much you manage. **Deployment models** are cloud, on-premises (private) and hybrid.
- **AWS** is used through the Console, the CLI and SDKs. **Regions** contain **Availability Zones**.
- **Shared responsibility:** AWS secures *of* the cloud; you secure *in* the cloud. On EC2 you patch the operating system.
- **Cost safety:** read the plan rules, create budgets, remember that alerts do not stop spending, watch for NAT Gateways, public IPv4 and Elastic IPs, forgotten EBS volumes, RDS, load balancers and data transfer, and clean up every lab.
- **Linux** is a kernel; a **distribution** such as **Ubuntu** adds tools and packages. **Ubuntu 24.04 LTS** ("Noble Numbat") has standard security maintenance until May 2029.
- The **shell prompt** shows `user@host:directory$`. Commands follow `command [options] [arguments]`. Linux is case-sensitive, and silence usually means success.
- **WSL 2** runs Ubuntu in a lightweight VM. Keep projects in `~/`. Use `wsl -l -v` (PowerShell) and `lsb_release -a` (Ubuntu) to verify your setup.
- **Commands learned:** `mkdir -p`, `cd`, `pwd`, `ls` (`-l -a -la`), `cat`, `touch`, `wc -l`, `head`, `tail`, `echo`, `date`, `whoami`, `hostname`, `uname`, `nproc`, `free -h`, `df -h`, `ps -p`, `history`, `code`, `sudo apt update`, `sudo apt upgrade`, `>` and `>>`.

---

## 1.10 Knowledge Assessment

Answer all 15 questions without notes, then check Section 1.11. **Pass mark: 12 out of 15.** If you score lower, reread the days you missed and try again tomorrow.

**1.** Which of these is **not** one of the five essential characteristics of cloud computing?
A) On-demand self-service  B) Rapid elasticity  C) Fixed monthly pricing  D) Measured service

**2.** In IaaS, which of these do **you** manage?
A) Physical servers  B) The virtualization layer  C) The operating system and applications  D) Nothing

**3.** Which of these is an example of SaaS?
A) Amazon EC2  B) Gmail  C) Amazon VPC  D) A server in your office

**4.** "Stop guessing capacity" means:
A) You must buy more servers than needed  B) You can scale up and down as demand changes  C) Capacity is always fixed  D) You never pay for capacity

**5.** Who patches the guest operating system of an EC2 instance?
A) AWS  B) The customer  C) Canonical  D) Nobody

**6.** By default, what does an AWS budget alert do when the threshold is crossed?
A) Deletes all resources  B) Stops all instances  C) Sends a notification  D) Closes the account

**7.** Which resource is charged by the hour **and** per GB of data processed?
A) NAT Gateway  B) A security group  C) An IAM user  D) A VPC route table

**8.** The Linux kernel is responsible for:
A) Drawing the desktop only  B) Managing hardware, memory, processes and files  C) Browsing the web  D) Editing text

**9.** "Ubuntu 24.04" means:
A) The 24th release of Ubuntu  B) Released in April 2024  C) Released on 4 January 2024  D) 24 gigabytes of RAM required

**10.** LTS stands for:
A) Linux Test System  B) Long Term Support  C) Local Terminal Shell  D) Limited Time Subscription

**11.** In the prompt `student@PC:~$`, the `~` means:
A) The root user  B) The home directory  C) A hidden file  D) An error

**12.** Which command prints the folder you are currently in?
A) `ls`  B) `whoami`  C) `pwd`  D) `date`

**13.** What does `uname -r >> report.txt` do?
A) Replaces the file with the kernel version  B) Appends the kernel version to the file  C) Deletes the file  D) Prints nothing and does nothing

**14.** Where should you keep your development projects when using WSL 2?
A) `/mnt/c/Users/...`  B) The desktop  C) Under `/home/<user>` in Ubuntu  D) A USB drive

**15.** Which PowerShell command lists your WSL distributions and their WSL version?
A) `ls -l`  B) `wsl --list --verbose`  C) `uname -a`  D) `sudo apt update`

---

## 1.11 Answer Keys

### Day 1 revision answers

1. On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
2. There is no big upfront purchase, you pay only for what you use, and you can grow gradually as the business grows.
3. Scalability is the ability to handle more load by adding resources. Elasticity is scaling up *and down* quickly, often automatically, with demand.
4. You do.
5. IaaS: Amazon EC2. PaaS: AWS Elastic Beanstalk. SaaS: Gmail (or Microsoft 365).
6. A setup where cloud resources and on-premises resources are connected and used together.

**Practical activity (classification):** 1 On-premises; 2 IaaS; 3 SaaS; 4 PaaS; 5 SaaS; 6 IaaS; 7 SaaS; 8 On-premises (a private cloud).

### Day 2 revision answers

1. The AWS Management Console, the AWS CLI and SDKs (such as Boto3).
2. A Region is a geographic area with several Availability Zones. An AZ is one or more separate data centers inside a Region.
3. You, the customer.
4. For example: AWS secures the physical data centers; the customer sets IAM permissions or manages the operating system on EC2.
5. No. By default it only notifies you. You must stop or delete resources yourself.
6. Any three of: NAT Gateway, public IPv4 addresses / Elastic IPs, forgotten EBS volumes or snapshots, RDS databases, load balancers, data transfer out, CloudWatch logs, Route 53 hosted zones.

**Practical activity (who is responsible?):** 1 AWS; 2 Customer; 3 Customer; 4 AWS; 5 Customer; 6 Customer; 7 AWS; 8 Customer; 9 Shared (AWS patches the infrastructure, you patch your guest OS and applications).

### Day 3 revision answers

1. Linux is the kernel. A distribution bundles the kernel with tools, a package manager and defaults. Ubuntu is one distribution, published by Canonical.
2. Long Term Support. Servers need years of security updates and stability.
3. The terminal is the window; the shell (such as bash) is the program that reads and runs your commands.
4. Command: `ls`. Option: `-la` (that is `-l` and `-a` combined). Argument: `~`.
5. Linux file names are case-sensitive, so they are two different files.
6. Use `--help` (for example `ls --help`) or `man` (for example `man ls`).

**Practical activity (decode):** 1 `ls` / `-l` / `/etc`; 2 `mkdir` / `-p` / `projects`; 3 `cp` / none / `notes.txt` and `backup.txt`; 4 `uname` / `-r` / none; 5 `ls` / `-la` / `~`.

### Day 4 revision answers

1. WSL 2 is a Windows feature for running Linux; it runs a real Linux kernel inside a lightweight virtual machine.
2. `wsl --list --verbose` (or `wsl -l -v`), typed in PowerShell.
3. File access is faster in the Linux file system, and Linux tools work best there.
4. `update` refreshes the list of available packages; `upgrade` installs newer versions of installed packages.
5. `>` overwrites the file; `>>` appends to it.
6. It prints the name of process 1, the first process of the system. `systemd` means the systemd service manager is running.

### Hints for the independent exercises (Section 1.7)

- **3:** Buying 20 servers is a CapEx purchase that sits idle most of the month. The cloud is OpEx and elastic: you rent 2 servers normally and 20 for 3 days, then release them.
- **5:** For example: who can access the bucket (IAM and bucket policies), whether the data is encrypted, and what data you choose to store (and whether it is public).
- **6:** `mkdir -p ~/cloud-journey/week01/exercises`, then `cd ~/cloud-journey/week01/exercises`, then `touch a.txt b.txt c.txt`, then `ls -l`.
- **7:** `-t` sorts by modification time, newest first.
- **8:** For example `echo "--- User ---" >> system-report.txt` followed by `whoami >> system-report.txt`, and so on.
- **9:** `uname -m` prints the machine hardware name (for example `x86_64`).
- **10:** `wsl --shutdown` stops the WSL virtual machine, so the Linux uptime starts again from zero.
- **11:** Ubuntu 22.04 LTS: May 2027. Ubuntu 24.04 LTS: May 2029 (as listed on the release cycle page at the time of writing).

### Knowledge assessment answers

1 C | 2 C | 3 B | 4 B | 5 B | 6 C | 7 A | 8 B | 9 B | 10 B | 11 B | 12 C | 13 B | 14 C | 15 B

**Scoring:** 14-15 excellent; 12-13 pass; below 12 review the days where you made mistakes. Tick "Chapter 1 complete" in your progress tracker **only when you have actually finished** Days 1-4.




# Appendix A: Glossary of Technical Terms

Terms are listed alphabetically. The **Day** column shows where the term is first explained. This glossary grows with every chapter.

| Term | Definition | Day |
|---|---|---|
| **Argument** | The thing a command works on, such as a file name (`/etc` in `ls /etc`) | 3 |
| **Availability Zone (AZ)** | One or more separate data centers inside an AWS Region, with independent power and networking | 2 |
| **AWS (Amazon Web Services)** | Amazon's cloud platform that rents computing, storage, database and many other services | 2 |
| **AWS Budgets** | An AWS service that alerts you when cost or usage passes a limit you define. It alerts; it does not stop spending by default | 2 |
| **AWS CLI** | AWS Command Line Interface: a program for controlling AWS with typed commands | 2 |
| **AWS Management Console** | The AWS website used to create and manage resources with a browser | 2 |
| **bash** | The default Linux shell on Ubuntu; it reads and runs your commands and scripts | 3 |
| **Boto3** | The AWS SDK for Python | 2 |
| **Canonical** | The company that publishes Ubuntu | 3 |
| **CapEx (capital expense)** | Large upfront spending on equipment you own | 1 |
| **Cloud computing** | On-demand use of computing resources over the internet, paid by usage | 1 |
| **CLI (command line interface)** | Controlling a computer by typing commands | 3 |
| **Data center** | A facility containing servers, storage and networking equipment | 1 |
| **Distribution (distro)** | A ready-to-use bundle of the Linux kernel, tools, a package manager and defaults, such as Ubuntu | 3 |
| **Elasticity** | Quickly scaling resources up and down as demand changes | 1 |
| **Free plan (AWS)** | A new-customer account plan with credits and no charges, which ends after six months or when credits run out. Check current rules on the AWS Free Tier page | 2 |
| **Hidden file** | In Linux, a file whose name starts with a dot, such as `.bashrc` | 3 |
| **High availability** | Designing a system to keep working when part of it fails | 1 |
| **Home directory** | Your personal folder in Linux, written `~`, for example `/home/student` | 1 |
| **Host name** | The name of a computer on a network | 3 |
| **Hybrid cloud** | Cloud and on-premises resources connected and used together | 1 |
| **IaaS (Infrastructure as a Service)** | Renting virtual infrastructure such as servers and storage; you manage the OS and above | 1 |
| **Kernel** | The core of an operating system: manages hardware, memory, processes and files | 3 |
| **Latency** | The delay between a request and its response | 1 |
| **Linux** | An open-source operating system kernel, started in 1991 by Linus Torvalds | 3 |
| **LTS (Long Term Support)** | A release that receives security updates for many years | 3 |
| **NAT Gateway** | An AWS managed service that lets private resources reach the internet. Billed by the hour and per GB processed (explained in Week 6) | 2 |
| **Open source** | Software whose source code is public and may be used, changed and shared under a license | 3 |
| **OpEx (operating expense)** | Ongoing spending on services you use | 1 |
| **Option (flag, switch)** | A modifier that changes how a command behaves, such as `-l` | 3 |
| **PaaS (Platform as a Service)** | A service where the provider also manages the OS and runtime; you deploy code | 1 |
| **Paid plan (AWS)** | An account plan with access to all services and pay-as-you-go charges beyond credits | 2 |
| **Pay-as-you-go** | Paying only for the resources you consume | 1 |
| **Point release** | An update of an LTS version, for example 24.04.3 | 3 |
| **Process** | A running program | 4 |
| **Prompt** | The text shown before your cursor in the terminal, such as `student@PC:~$` | 3 |
| **Provisioning** | Creating and preparing a resource so it is ready to use | 1 |
| **Redirection** | Sending a command's output to a file using `>` or `>>` | 4 |
| **Region (AWS)** | A separate geographic area containing several Availability Zones | 2 |
| **Repository** | An online collection of software packages that `apt` downloads from | 4 |
| **Root** | The administrator account of a Linux system (also the all-powerful account of an AWS account; never use it for daily work) | 3 |
| **SaaS (Software as a Service)** | Finished software used over the internet, such as Gmail | 1 |
| **Scalability** | The ability to handle more load by adding resources | 1 |
| **SDK** | Software Development Kit: a library that lets code use a service | 2 |
| **Server** | A computer that provides services to other computers | 1 |
| **Serverless** | A model where the provider runs the servers and you only provide code or data (for example AWS Lambda) | 1 |
| **Shared responsibility model** | The AWS model that splits security duties: AWS secures the cloud; the customer secures what is in it | 2 |
| **Shell** | The program that reads commands in the terminal, such as bash | 3 |
| **sudo** | A command prefix that runs one command with administrator rights | 4 |
| **systemd** | The system and service manager used by Ubuntu | 4 |
| **Terminal** | The window in which you type commands | 3 |
| **Ubuntu** | A popular Debian-based Linux distribution published by Canonical | 3 |
| **Virtual machine (VM)** | A software-based computer that behaves like a real one | 1 |
| **Virtualization** | Technology that splits one physical machine into many isolated virtual machines | 1 |
| **VS Code Server** | A small helper that the WSL extension installs inside Ubuntu so VS Code can work on Linux files | 4 |
| **WSL (Windows Subsystem for Linux)** | A Windows feature that runs Linux environments; WSL 2 uses a real Linux kernel in a lightweight VM | 4 |



# Appendix B: Command Quick Reference

Commands introduced so far. Syntax: `command [options] [arguments]`. This appendix grows with every chapter.

## B.1 Ubuntu terminal commands

| Command | What it does | Example | Day |
|---|---|---|---|
| `pwd` | Print the current directory | `pwd` | 3 |
| `ls` | List files (`-l` long, `-a` all including hidden, `-t` sort by time) | `ls -la ~` | 3 |
| `cd` | Change directory | `cd ~/cloud-journey` | 1 |
| `mkdir` | Make a directory (`-p` also creates parents) | `mkdir -p ~/cloud-journey/week01` | 1 |
| `touch` | Create an empty file (or update its time) | `touch notes.md` | 2 |
| `cat` | Print a file | `cat /etc/os-release` | 1 |
| `head` / `tail` | Show the first / last lines (`-n` sets the count) | `tail -n 3 report.txt` | 4 |
| `wc` | Count lines (`-l`), words or bytes | `wc -l report.txt` | 2 |
| `echo` | Print text | `echo "Hello"` | 3 |
| `date` | Show date and time | `date` | 3 |
| `whoami` | Show your user name | `whoami` | 3 |
| `hostname` | Show the computer name | `hostname` | 3 |
| `uname` | Kernel information (`-r` release, `-m` hardware, `-a` all) | `uname -r` | 4 |
| `lsb_release` | Distribution details (`-a` all, `-ds` short description) | `lsb_release -a` | 4 |
| `nproc` | Number of CPU cores | `nproc` | 4 |
| `free` | Memory usage (`-h` human-readable) | `free -h` | 4 |
| `df` | Disk space (`-h` human-readable) | `df -h /` | 4 |
| `ps` | Show processes (`-p 1` selects process 1, `-o comm=` prints only the name) | `ps -p 1 -o comm=` | 4 |
| `history` | Show earlier commands | `history` | 3 |
| `clear` | Clear the screen (or press Ctrl+L) | `clear` | 3 |
| `sudo` | Run one command as administrator | `sudo apt update` | 4 |
| `apt update` | Refresh the package list | `sudo apt update` | 4 |
| `apt list --upgradable` | Show packages that can be upgraded | `apt list --upgradable` | 4 |
| `apt upgrade` | Install newer package versions (`-y` auto-confirms) | `sudo apt upgrade -y` | 4 |
| `code` | Open VS Code connected to WSL | `code .` | 1 |
| `explorer.exe` | Open Windows File Explorer at a path (`.` = here) | `explorer.exe .` | 4 |
| `--help` | Ask a command for usage help | `ls --help` | 3 |
| `man` | Open the manual page (`q` quits) | `man ls` | 3 |
| `>` / `>>` | Write / append output to a file | `date >> report.txt` | 4 |

## B.2 Windows PowerShell commands (WSL management)

| Command | What it does | Day |
|---|---|---|
| `wsl --list --verbose` (`wsl -l -v`) | List distributions, state and WSL version | 4 |
| `wsl --status` | Show default distribution and version | 4 |
| `wsl --version` | Show WSL and kernel versions | 4 |
| `wsl --shutdown` | Stop all distributions and the WSL virtual machine | 4 |
| `wsl --terminate <name>` | Stop one distribution | 4 |
| `wsl --update` | Update WSL | 4 |
| `wsl --set-version <name> 2` | Convert a distribution to WSL 2 | 4 |

## B.3 Keyboard shortcuts

| Keys | Action |
|---|---|
| Tab | Auto-complete a file or command name |
| Up / Down arrow | Previous / next command |
| Ctrl+C | Stop the running command |
| Ctrl+L | Clear the screen |
| Ctrl+A / Ctrl+E | Jump to the start / end of the line |



# Appendix C: Free Learning Resources

All resources below are free to read. Official documentation is preferred. Links were checked while writing; sites can change, so if a link breaks, search the page title.

## C.1 Main course resources

| Topic | Resource | Link |
|---|---|---|
| AWS | AWS Skill Builder (free tier of training; many free courses) | <https://skillbuilder.aws/> |
| Linux | Linux Journey (opens in a browser; blocks some automated link checkers) | <https://linuxjourney.com/> |
| Ubuntu | Ubuntu tutorials | <https://ubuntu.com/tutorials> |
| Python | The Python Tutorial | <https://docs.python.org/3/tutorial/> |
| Git | Pro Git book | <https://git-scm.com/book/en/v2> |
| Docker | Docker Get Started | <https://docs.docker.com/get-started/> |
| Terraform | HashiCorp Terraform tutorials | <https://developer.hashicorp.com/terraform/tutorials> |
| GitHub Actions | GitHub Actions documentation | <https://docs.github.com/en/actions> |

## C.2 Chapter 1 resources

| Topic | Resource | Link |
|---|---|---|
| Cloud basics | What is Cloud Computing? (AWS) | <https://aws.amazon.com/what-is-cloud-computing/> |
| Cloud basics | Six advantages of cloud computing (AWS whitepaper) | <https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html> |
| Cloud basics | Types of cloud computing (AWS whitepaper) | <https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html> |
| Cloud basics | NIST definition of cloud computing | <https://csrc.nist.gov/pubs/sp/800/145/final> |
| AWS security | AWS Shared Responsibility Model | <https://aws.amazon.com/compliance/shared-responsibility-model/> |
| AWS cost | AWS Free Tier | <https://aws.amazon.com/free/> |
| AWS cost | Choosing a plan (AWS Billing docs) | <https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html> |
| AWS cost | Managing your costs with AWS Budgets | <https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html> |
| AWS cost | AWS Pricing Calculator | <https://calculator.aws/> |
| AWS | AWS global infrastructure | <https://aws.amazon.com/about-aws/global-infrastructure/> |
| Linux | Ubuntu: The Linux command line for beginners | <https://ubuntu.com/tutorials/command-line-for-beginners> |
| Ubuntu | Ubuntu release cycle and support dates | <https://ubuntu.com/about/release-cycle> |
| Linux | The Linux Kernel Archives | <https://www.kernel.org/linux.html> |
| Linux | Introduction to Linux (TLDP) | <https://tldp.org/LDP/intro-linux/html/> |
| Open source | The Open Source Definition | <https://opensource.org/osd> |
| WSL | Basic commands for WSL | <https://learn.microsoft.com/en-us/windows/wsl/basic-commands> |
| WSL | Working across file systems | <https://learn.microsoft.com/en-us/windows/wsl/filesystems> |
| WSL | Get started using VS Code with WSL | <https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-vscode> |
| WSL | Use systemd to manage Linux services with WSL | <https://learn.microsoft.com/en-us/windows/wsl/systemd> |
| WSL | Ubuntu on WSL documentation | <https://documentation.ubuntu.com/wsl/latest/> |
| VS Code | Developing in WSL | <https://code.visualstudio.com/docs/remote/wsl> |

> **TIP:** Resource lists for each later week are added in that chapter. Prefer official documentation first, then Skill Builder, then community tutorials.



# Appendix D: Interview Preparation Hub

The full interview section (Chapter 21, Days 106-112) covers AWS, Linux, networking, DevOps tools, project explanations, resume and portfolio. Until then, build your answers gradually: every chapter ends with interview questions and answers. This appendix is your running index.

## D.1 How to Answer a Technical Question

Use a simple four-step structure:

1. **Define** the concept in one sentence.
2. **Explain** why it exists or what problem it solves.
3. **Give an example** from something you actually did in a lab.
4. **Mention a trade-off, risk or cost** (interviewers love this).

> **TIP:** Say "In my lab I did..." as often as you honestly can. Hands-on experience with a small project is more convincing than a perfect definition.

## D.2 Question Index by Chapter

| Chapter | Topics covered | Questions | Where |
|---|---|---|---|
| 1 | Cloud computing, IaaS/PaaS/SaaS, scalability vs elasticity, shared responsibility, Linux, kernel vs distribution, LTS, WSL 2, redirection, budgets | 15 | Section 1.8 |
| 2-21 | Added as each chapter is written | | |

## D.3 Self-Rating Sheet

After each chapter, rate yourself from 1 (cannot explain) to 5 (can teach it). Revisit anything below 4 before Week 16.

| Topic | Rating (1-5) | Date reviewed |
|---|---|---|
| Cloud computing basics | | |
| Shared responsibility model | | |
| Linux and Ubuntu basics | | |
| WSL 2 environment | | |



# Appendix E: Daily Progress Tracker and 112-Day Roadmap

Print this appendix or use the editable file `tracker/progress-tracker.md`. Write the date when you finish a day, and tick the box only when you have finished the whole daily checklist. **All boxes start empty.**

> **NOTE:** *Available* means the full lesson is in this book. *Planned* means the day is on the roadmap and its chapter will be added later, one chapter at a time.

## E.1 Chapter Map

| Chapter | Title | Days | Weeks | Lessons |
|---|---|---|---|---|
| 1 | Introduction to Cloud Computing and Ubuntu 24.04 LTS | 1-4 | 1 | Available |
| 2 | The Linux Shell, File System and File Management | 5-8 | 1-2 | Planned |
| 3 | Linux Administration: Permissions, Users, Processes, Packages | 9-12 | 2 | Planned |
| 4 | Bash Scripting | 13-14 | 2 | Planned |
| 5 | Networking Fundamentals | 15-21 | 3 | Planned |
| 6 | Python for Automation | 22-25 | 4 | Planned |
| 7 | Git and GitHub | 26-28 | 4 | Planned |
| 8 | AWS Foundations: Account, Global Infrastructure, IAM | 29-32 | 5 | Planned |
| 9 | Compute and Block Storage: EC2 and EBS | 33-35 | 5 | Planned |
| 10 | Object Storage and Content Delivery: S3 and CloudFront | 36-39 | 6 | Planned |
| 11 | Networking on AWS: VPC | 40-42 | 6 | Planned |
| 12 | Databases and Serverless: RDS and Lambda | 43-47 | 7 | Planned |
| 13 | Monitoring, Security and Cost Awareness on AWS | 48-52 | 7-8 | Planned |
| 14 | AWS Consolidation and Project 1: S3 Static Website | 53-63 | 8-9 | Planned |
| 15 | AWS CLI and Boto3 | 64-70 | 10 | Planned |
| 16 | Docker | 71-77 | 11 | Planned |
| 17 | Terraform and Project 3: Infrastructure Automation | 78-84 | 12 | Planned |
| 18 | CI/CD with GitHub Actions and Project 2 | 85-91 | 13 | Planned |
| 19 | Cloud Operations | 92-98 | 14 | Planned |
| 20 | Capstone Project | 99-105 | 15 | Planned |
| 21 | Career Preparation | 106-112 | 16 | Planned |

## E.2 Daily Tracker

### Week 1: Linux Fundamentals and Administration

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 1 | What is cloud computing? | 1 | Available | | ☐ |
| 2 | AWS overview, shared responsibility and cost safety | 1 | Available | | ☐ |
| 3 | Linux and Ubuntu 24.04 LTS explained | 1 | Available | | ☐ |
| 4 | Verify and tour your WSL 2 Ubuntu environment | 1 | Available | | ☐ |
| 5 | The terminal and the shell | 2 | Planned | | ☐ |
| 6 | File system layout and navigation | 2 | Planned | | ☐ |
| 7 | Creating, copying, moving and deleting files and directories | 2 | Planned | | ☐ |

### Week 2: Linux Fundamentals and Administration

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 8 | Viewing and searching text, pipes and redirection | 2 | Planned | | ☐ |
| 9 | File permissions and ownership | 3 | Planned | | ☐ |
| 10 | Users and groups | 3 | Planned | | ☐ |
| 11 | Processes and services (systemd) | 3 | Planned | | ☐ |
| 12 | Package management with apt | 3 | Planned | | ☐ |
| 13 | Bash scripting basics: variables, input, conditions | 4 | Planned | | ☐ |
| 14 | Bash scripting: loops, functions and Weeks 1-2 review project | 4 | Planned | | ☐ |

### Week 3: Networking Fundamentals

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 15 | IP addresses, subnets and CIDR | 5 | Planned | | ☐ |
| 16 | DNS: how names become addresses | 5 | Planned | | ☐ |
| 17 | TCP and UDP | 5 | Planned | | ☐ |
| 18 | HTTP and HTTPS | 5 | Planned | | ☐ |
| 19 | Ports and firewalls (ufw) | 5 | Planned | | ☐ |
| 20 | Network troubleshooting tools | 5 | Planned | | ☐ |
| 21 | Networking review lab and mini project | 5 | Planned | | ☐ |

### Week 4: Python and Git

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 22 | Python setup, variables and data types | 6 | Planned | | ☐ |
| 23 | Python conditions and loops | 6 | Planned | | ☐ |
| 24 | Python functions and modules | 6 | Planned | | ☐ |
| 25 | Python file handling | 6 | Planned | | ☐ |
| 26 | Git fundamentals: init, add, commit, log | 7 | Planned | | ☐ |
| 27 | Git branches, GitHub repositories and collaboration | 7 | Planned | | ☐ |
| 28 | Basic automation project (Python + Git + GitHub) | 7 | Planned | | ☐ |

### Week 5: AWS Cloud Computing (1): Account, IAM, EC2, EBS

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 29 | Cloud concepts revisited; create a safe AWS account; budgets and MFA | 8 | Planned | | ☐ |
| 30 | AWS global infrastructure: Regions, AZs, edge locations | 8 | Planned | | ☐ |
| 31 | IAM: users, groups and policies | 8 | Planned | | ☐ |
| 32 | IAM: roles, least privilege and credentials | 8 | Planned | | ☐ |
| 33 | EC2 concepts: instances, AMIs, instance types | 9 | Planned | | ☐ |
| 34 | EC2 lab: launch, connect and terminate (safely) | 9 | Planned | | ☐ |
| 35 | EBS volumes, snapshots and Week 5 review | 9 | Planned | | ☐ |

### Week 6: AWS Cloud Computing (2): S3, CloudFront, VPC

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 36 | S3 fundamentals: buckets and objects | 10 | Planned | | ☐ |
| 37 | S3 security, versioning and lifecycle | 10 | Planned | | ☐ |
| 38 | S3 lab: static website hosting | 10 | Planned | | ☐ |
| 39 | CloudFront: CDN basics | 10 | Planned | | ☐ |
| 40 | VPC concepts: CIDR, subnets, route tables | 11 | Planned | | ☐ |
| 41 | VPC components: internet gateway, security groups, NACLs, NAT warning | 11 | Planned | | ☐ |
| 42 | VPC lab and Week 6 review | 11 | Planned | | ☐ |

### Week 7: AWS Cloud Computing (3): RDS, Lambda, CloudWatch

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 43 | RDS concepts: managed databases | 12 | Planned | | ☐ |
| 44 | RDS lab (optional, paid-risk): launch and delete | 12 | Planned | | ☐ |
| 45 | Lambda concepts: serverless functions | 12 | Planned | | ☐ |
| 46 | Lambda lab: first function | 12 | Planned | | ☐ |
| 47 | Lambda triggers: S3 events | 12 | Planned | | ☐ |
| 48 | CloudWatch metrics and alarms | 13 | Planned | | ☐ |
| 49 | CloudWatch Logs and Week 7 review | 13 | Planned | | ☐ |

### Week 8: AWS Cloud Computing (4): Security, Cost, Project 1

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 50 | AWS security fundamentals | 13 | Planned | | ☐ |
| 51 | Cost awareness: pricing, Free plan, Cost Explorer, Budgets | 13 | Planned | | ☐ |
| 52 | Well-Architected Framework overview | 13 | Planned | | ☐ |
| 53 | Project 1 planning: S3 static website architecture | 14 | Planned | | ☐ |
| 54 | Project 1 build: S3 website | 14 | Planned | | ☐ |
| 55 | Project 1 add-on: CloudFront, validation and cleanup | 14 | Planned | | ☐ |
| 56 | Week 8 review and documentation | 14 | Planned | | ☐ |

### Week 9: AWS Cloud Computing (5): Consolidation and Practice

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 57 | EC2 web server (Nginx) with user data | 14 | Planned | | ☐ |
| 58 | Load balancing and Auto Scaling concepts | 14 | Planned | | ☐ |
| 59 | Serverless mini-project | 14 | Planned | | ☐ |
| 60 | Reading and drawing AWS architecture diagrams | 14 | Planned | | ☐ |
| 61 | Cloud Practitioner-style practice questions | 14 | Planned | | ☐ |
| 62 | AWS troubleshooting practice | 14 | Planned | | ☐ |
| 63 | Weeks 5-9 review and cleanup audit | 14 | Planned | | ☐ |

### Week 10: AWS CLI and Boto3

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 64 | AWS CLI v2 installation on WSL | 15 | Planned | | ☐ |
| 65 | AWS CLI configuration, profiles and credential safety | 15 | Planned | | ☐ |
| 66 | AWS CLI: S3 and EC2 commands | 15 | Planned | | ☐ |
| 67 | Boto3 introduction | 15 | Planned | | ☐ |
| 68 | Boto3: S3 automation | 15 | Planned | | ☐ |
| 69 | Boto3: EC2 automation | 15 | Planned | | ☐ |
| 70 | Project: AWS cleanup and inventory script | 15 | Planned | | ☐ |

### Week 11: Docker

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 71 | Containers vs virtual machines | 16 | Planned | | ☐ |
| 72 | Docker Engine installation and first container | 16 | Planned | | ☐ |
| 73 | Docker images and container commands | 16 | Planned | | ☐ |
| 74 | Writing a Dockerfile | 16 | Planned | | ☐ |
| 75 | Docker volumes and networking | 16 | Planned | | ☐ |
| 76 | Docker Compose | 16 | Planned | | ☐ |
| 77 | Docker review and Project 2 start | 16 | Planned | | ☐ |

### Week 12: Terraform

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 78 | Infrastructure as Code and Terraform installation | 17 | Planned | | ☐ |
| 79 | Terraform providers and resources (local first) | 17 | Planned | | ☐ |
| 80 | Terraform variables and outputs | 17 | Planned | | ☐ |
| 81 | Terraform state | 17 | Planned | | ☐ |
| 82 | Terraform AWS provider basics | 17 | Planned | | ☐ |
| 83 | Terraform lab: deploy a small AWS stack | 17 | Planned | | ☐ |
| 84 | Project 3: Terraform automation and destroy | 17 | Planned | | ☐ |

### Week 13: CI/CD with GitHub Actions

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 85 | CI/CD concepts | 18 | Planned | | ☐ |
| 86 | GitHub Actions basics | 18 | Planned | | ☐ |
| 87 | Build and test workflows | 18 | Planned | | ☐ |
| 88 | Secrets and OIDC (no stored AWS keys) | 18 | Planned | | ☐ |
| 89 | Docker build in GitHub Actions | 18 | Planned | | ☐ |
| 90 | Deployment pipelines | 18 | Planned | | ☐ |
| 91 | Project 2 completion: Dockerized app with CI/CD | 18 | Planned | | ☐ |

### Week 14: Cloud Operations

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 92 | Monitoring concepts and tools | 19 | Planned | | ☐ |
| 93 | Logging and log analysis | 19 | Planned | | ☐ |
| 94 | Security fundamentals for operations | 19 | Planned | | ☐ |
| 95 | IAM best practices audit | 19 | Planned | | ☐ |
| 96 | Troubleshooting methodology | 19 | Planned | | ☐ |
| 97 | Cost optimization | 19 | Planned | | ☐ |
| 98 | Cloud operations review | 19 | Planned | | ☐ |

### Week 15: Capstone Project

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 99 | Capstone: plan and requirements | 20 | Planned | | ☐ |
| 100 | Capstone: architecture design | 20 | Planned | | ☐ |
| 101 | Capstone: build infrastructure | 20 | Planned | | ☐ |
| 102 | Capstone: application and CI/CD | 20 | Planned | | ☐ |
| 103 | Capstone: monitoring and security | 20 | Planned | | ☐ |
| 104 | Capstone: documentation and README | 20 | Planned | | ☐ |
| 105 | Capstone: publish and review | 20 | Planned | | ☐ |

### Week 16: Career Preparation

| Day | Topic | Ch. | Lesson | Date | Done |
|---|---|---|---|---|---|
| 106 | AWS interview questions | 21 | Planned | | ☐ |
| 107 | Linux and networking interview questions | 21 | Planned | | ☐ |
| 108 | DevOps tools interview questions | 21 | Planned | | ☐ |
| 109 | Explaining your projects | 21 | Planned | | ☐ |
| 110 | Resume preparation | 21 | Planned | | ☐ |
| 111 | GitHub and LinkedIn portfolio | 21 | Planned | | ☐ |
| 112 | Mock interview and job-search plan | 21 | Planned | | ☐ |

