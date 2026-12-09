# How to Use This Book

## 0.1 What This Book Is

This book is a practical, beginner-friendly study guide for a 16-week journey from complete beginner to entry-level **AWS Cloud Engineer** and **DevOps Engineer**. It is written for a learner who:

- uses **Windows 11** with **Ubuntu 24.04 LTS on WSL 2** and **Visual Studio Code** (already installed, so this book never asks you to reinstall them),
- studies **1 hour per day** for **112 days**,
- uses **free resources only**.

Every chapter explains ideas from zero, defines each technical word, shows commands with expected output, and gives you labs, exercises, interview questions, a summary and a self-test.

![Figure 0.1 - The 16-week roadmap: four stages from foundations to career preparation](../diagrams/07-roadmap.svg)

> **NOTE:** The current integrated edition contains authored lessons for all 112 days across 21 chapters. Use the root Study-Hub.html for the current learning platform and study-packs/complete-study-book.pdf for the complete PDF. The original Release 1 combined book, PDF and printed tracker are preserved historical artifacts. Authored material is not evidence of learner completion or execution of every lab. Nothing is marked completed for you.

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

![Figure 0.2 - The safe lab loop](../diagrams/06-safe-lab-loop.svg)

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
