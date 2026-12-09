# AWS Cloud & DevOps learning platform audit

The source projects are identified by archive contents. `AWS_Study_Project.zip` is the original study project (audited extraction `Original-Study-Project`). `upgrade-aws-devops-learning-system.zip` is the newer learning system (audited extraction `New-Learning-System`). The intended integration destination is `D:\AWS-DevOps-Workspace\Integrated-Final-Project`.

8 December 2026 • Phase 1 • Static inspection of the live D-drive workspace

## Inventory

The destination Integrated-Final-Project was empty at inspection. Original-Study-Project contains 37 files. New-Learning-System contains one file.

| Original path | Contents and role |
|---|---|
| Root | index.html, package.json, package-lock.json, tsconfig.json, vite.config.ts |
| src/ | main.tsx, App.tsx, index.css, vite-env.d.ts |
| src/components/, src/lib/, src/utils/ | Markdown.tsx, Tracker.tsx, book.ts and cn.ts |
| aws-devops-study-book/ | README.md and generated AWS-DevOps-Study-Book.md |
| data/ within the book | roadmap.json assigns 112 day titles to weeks and 21 chapters |
| markdown/ | Front matter, Chapter 1 and appendices A–E covering glossary, commands, resources, interview preparation and the printed tracker |
| diagrams/ | Seven SVGs covering service models, shared responsibility, WSL, Linux layers, capacity, lab safety and the roadmap |
| tracker/, pdf/ | Printable Markdown checklist and AWS-DevOps-Study-Book.pdf |
| tools/ within the book | build-pdf.mjs, make-diagrams.mjs, make-tracker.mjs, package.json and package-lock.json |

New-Learning-System/index.html contains its markup, styles, curriculum arrays and browser JavaScript. It loads Tailwind through a remote browser script. No separate source tree, package manifest, PDF or generation scripts were present.

## What the learner can find in the source

| Area | Original study project | New learning system |
|---|---|---|
| Web interface | React 19, TypeScript, Vite 7, Tailwind 4 and a single-file build plugin. Study book, roadmap, daily tracker, responsive chapter navigation and PDF download | Plain JavaScript dashboard with overview, roadmap, responsive sidebar, expandable weeks, text search, month filter and lesson selection |
| Curriculum | 16 weeks, 112 titles, 21 chapter ranges. Chapter 1 covers Days 1–4. Chapters 2–21 cover Days 5–112 and are planned | Four months, 16 weekly outcomes and seven title/focus pairs per week. Its validator checks counts and fields. It does not check the existence of full teaching materials |
| Written teaching | Cloud models, AWS responsibility and cost safety, Linux/Ubuntu, then WSL environment verification. Includes objectives, worked examples, commands, practical activities, revision and troubleshooting | Daily focus, weekly outcome and phase summary. The selected-day panel identifies the full learning material as future work |
| Practice and assessment | Includes a WSL system-report lab, interview Q&A, revision answers and a 15-question Chapter 1 assessment with an answer key and 12/15 pass mark | Review and assessment topics are scheduled. No interactive assessment engine found |
| Resources | Appendix C contains 29 distinct web links, including AWS Skill Builder, AWS documentation, Microsoft Learn, Ubuntu, Python, Git, Docker, Terraform and GitHub resources | Focus statements help organize resource placement. No comparable resource appendix found |
| Progress | Manual checkbox and date per day in browser localStorage under studybook.progress.v1. Weekly counts and overall percentage. Opening a lesson does not tick the box | View and lesson selection are held in memory. No persistent learner record found |
| Study book | Existing PDF is 564,850 bytes with 54 PDF page objects. The reader links to it. Node tools use marked, PDFKit, SVG rendering and DejaVu fonts to generate the book | No PDF asset or generator |

## Curriculum coverage and conflicts

| Weeks | Coverage in the two outlines | Integration decision needed |
|---|---|---|
| 1–2 | Linux foundations and administration. The original opens with cloud and cost safety. The hub opens with Linux and the terminal | Keep the four written lessons discoverable and map equivalent objectives individually |
| 3–4 | Networking, then Python and Git | Match daily prerequisites and reserve hands-on time for both Python and Git |
| 5–9 | Original sequences IAM/EC2/EBS, S3/CloudFront/VPC, RDS/Lambda/CloudWatch, security/cost/project, then consolidation. Hub sequences foundations, compute/storage, networking, databases/serverless, then monitoring/security | Preserve security, monitoring, cleanup, project work and review when selecting the final order |
| 10–14 | AWS CLI and automation, Docker, Terraform, CI/CD, cloud operations | Verify Boto3 and GitHub Actions explicitly appear in the final objectives and labs |
| 15–16 | Capstone and career preparation | Define the deliverable, verification criteria, interview practice and revision |

## Missing work and integration risks

1. The original has 108 days without full lessons. The hub supplies planning material for these days. A count of 112 outlines cannot establish that lessons are ready.
2. Full-course labs need steps, expected output, troubleshooting and cleanup verification. AWS exercises need a billing warning before creating resources and a clear end-of-lab inventory.
3. The chapter assessment can seed interactive questions. The course still needs scoring, answer explanations and 16 weekly assessments.
4. Neither project supplies the full requested progress model. Add in-progress status, study time, exercise records, scores and completed-week totals. Legacy records use day numbers and a browser origin. A different address or desktop runtime may require an explicit import.
5. The book reader uses chapter titles, written/planned flags and day-heading patterns to resolve links. A renamed or partly authored chapter can break navigation. Separate content availability from learner completion.
6. The PDF builder embeds a Release 1 edition label. The combined Markdown, printable tracker and PDF are generated outputs. Update the sources and deliberately regenerate them in the destination. Check asset paths, diagrams, table of contents, answer keys and PDF download after a production build.
7. Port the hub's interface to components and use locally built styles. Its external script, global DOM handlers and HTML-string rendering need review before reuse. The existing single-file setting may embed a growing PDF and increase load time.
8. Link availability, current free access, runtime behavior, desktop installation and PDF rebuild reproducibility remain unverified. This phase inspected sources and existing artifacts. No packages, builds, tests or cloud labs were run.

## Evidence to reopen

Original: src/App.tsx (tabs and download), src/components/Tracker.tsx (persistence), src/lib/book.ts (chapter lookup), aws-devops-study-book/data/roadmap.json, markdown/01-chapter-01-cloud-and-ubuntu.md, markdown/92-appendix-c-free-resources.md, tools/build-pdf.mjs and pdf/AWS-DevOps-Study-Book.pdf. Hub: index.html, especially weeks, validateCurriculum, renderLessonPanel and applyCurriculumFilters.

## Release correction checkpoint — 9 December 2026

The original audit above records historical source inspection, not the current integrated release. The subsequent complete-edition audit identified the standalone Study-Hub.html as the primary application and study-packs/complete-study-book.pdf as the current full study book. Phase 1 aligns the entry points and references; the original Release 1 artifacts remain preserved. See PHASE_1_REPORT.md for verification scope.
