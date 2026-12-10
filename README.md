# AWS Cloud & DevOps Learning Platform

A self-paced, beginner-friendly learning platform for aspiring cloud engineers and DevOps practitioners. Follow a structured 112-day learning path, study the concepts, complete hands-on exercises, assess your understanding and build portfolio projects.

**Project status:** Live on GitHub Pages. Version 1.0 release candidate passed automated, real Chrome and local portfolio validation. Public landing page and Study Hub were opened and verified on 10 December 2026. Redistribution confirmation and live AWS/Windows-specific verification remain pending.

[**Open the live learning platform**](https://anshumanray111-oss.github.io/aws-cloud-devops-learning-platform/) · [Open Study Hub](https://anshumanray111-oss.github.io/aws-cloud-devops-learning-platform/Study-Hub.html) · [Successful deployment workflow](https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform/actions/runs/48480647151)

## Application screenshots

Screenshots captured from a real Chrome run with a fresh test profile and synthetic progress.

![Landing page](docs/screenshots/landing-desktop.png)

![Desktop study hub](docs/screenshots/hub-desktop.png)

<img src="docs/screenshots/hub-mobile.png" alt="Mobile study hub at 390 pixels" width="320">

## Why this project exists

New learners often have to combine scattered tutorials, documentation, exercises and videos without a clear order or a way to measure progress. This project solves that problem by organizing the foundational skills for AWS cloud engineering and DevOps in one place.

| Learning challenge | What the platform provides |
| --- | --- |
| Unclear study order | 112 daily lessons in a 16-week roadmap, with objectives and prerequisites |
| Theory without practice | Local-first exercises, commands, expected outcomes, troubleshooting and worked checkpoints |
| Difficulty measuring understanding | 224 quiz questions, explanations and 16 weekly assessments |
| Losing track of progress | Explicit lesson status, study time, lab records, personal notes and quiz history |
| Lost progress when changing machines | JSON export and validated restore with a recovery copy |
| Scattered revision material | Complete 275-page study book, chapter PDFs and weekly study packs |
| Unexpected AWS costs | Local and simulated exercises, optional cloud extensions, cost and cleanup guidance |
| Limited portfolio experience | Six project source sets, an integrated capstone, and career preparation |

## Who it is for

- Beginners learning Linux, networking, Python, Git, cloud and DevOps.
- Students and self-directed learners building practical foundational skills.
- Learners who want a structured revision plan or a starting point for portfolio projects.

A learner can begin without an AWS account, paid cloud infrastructure, backend or JavaScript package installation. Some later exercises use optional local tools or AWS services, with prerequisites stated in the lesson.

## What is included

| Item | Coverage |
| --- | ---: |
| Learning days | 112 |
| Weeks | 16 |
| Topic chapters | 21 |
| Daily quiz questions | 224 (two per day) |
| Weekly assessments | 16 (14 questions each, reused from the daily bank) |
| Project source sets | 6 |
| Current PDF downloads | 38 |
| Complete study book | 275 pages |
| Historical study book | 54 pages, preserved separately |

### Main application

- **Overview:** learning path, study summary and continuation controls.
- **Roadmap and curriculum:** 16 weeks with day-level navigation, keyword search and phase filters.
- **Study book:** 21 topic chapters and the corresponding daily lessons.
- **Practical exercises:** lesson-specific practice tasks and supporting examples.
- **Quizzes:** score, answer explanations, intentional retries and attempt history.
- **Progress and notes:** explicit status, minutes, lab verification, completion totals and personal notes.
- **Backup and restore:** downloadable JSON, validation of imported records, restore confirmation and recovery snapshots.
- **PDF library:** chapter, weekly and complete study book downloads.
- **Portfolio and resources:** project instructions, included files and learning links.

A responsive layout is implemented for desktop, tablet and mobile. Browser-based storage stays with the particular browser profile and site address. There is no user account, server-side grading or device synchronization.

## Getting started

### Study online

Visit the [live website](https://anshumanray111-oss.github.io/aws-cloud-devops-learning-platform/) and select **Start learning**. No installation or account is required for the core lessons. Study progress is stored in the browser for this website address; use JSON export to keep a private backup.

### 1. Download or clone for local study

Download the repository ZIP using GitHub's **Code → Download ZIP**, extract it, and keep the folder structure together. With Git installed, you can also clone:

```bash
git clone https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform.git
cd aws-cloud-devops-learning-platform
```

### 2. Open the learning platform

Open `index.html` in Chrome or Edge and select **Start learning**. The primary application is `Study-Hub.html`.

For a consistent local address and reliable storage testing, use Python 3's development server from the project folder:

```powershell
py -3 -m http.server 8765 --bind 127.0.0.1
```

On a system where Python is installed as `python3`:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Visit [http://127.0.0.1:8765/](http://127.0.0.1:8765/) in your browser. Keep the terminal open while studying. Press Ctrl+C to stop the server. Keep using the same host, port and browser profile so the browser can find your saved progress.

### 3. Follow a daily learning routine

1. Open the relevant week and day in the curriculum.
2. Read the learning objectives, explanation and examples.
3. Complete the practical task using the indicated tools.
4. Record the actual result and verify it against the expected outcome.
5. Take the daily quiz and review explanations.
6. Save study minutes, notes, practical status and lesson completion explicitly.
7. Take the weekly assessment at the end of each week and revisit missed concepts.

The app never automatically marks a lesson complete. Record practical results truthfully. Use the [practical companion](docs/practice-companion.html) for additional worked examples.

### 4. Save your learning history

Go to **Progress → Export JSON** and keep the file in a private folder outside the repository. To migrate to another browser or a hosted version, use **Import JSON**, review the confirmation and verify the restored progress. Export a separate backup first. Clearing browser storage or changing addresses may make the old record inaccessible.

## 16-week learning roadmap

| Week | Days | Topic |
| ---: | --- | --- |
| 1 | 1–7 | Cloud and Linux orientation |
| 2 | 8–14 | Linux administration and Bash |
| 3 | 15–21 | Networking |
| 4 | 22–28 | Python, Git and GitHub |
| 5 | 29–35 | AWS identity, compute and storage |
| 6 | 36–42 | S3, CloudFront and VPC |
| 7 | 43–49 | Managed databases, Lambda and CloudWatch |
| 8 | 50–56 | AWS security, cost and website project |
| 9 | 57–63 | AWS integration and review |
| 10 | 64–70 | AWS CLI and Boto3 |
| 11 | 71–77 | Docker |
| 12 | 78–84 | Terraform |
| 13 | 85–91 | CI/CD with GitHub Actions |
| 14 | 92–98 | Cloud operations |
| 15 | 99–105 | Integrated AWS DevOps capstone |
| 16 | 106–112 | Interview and career preparation |

For day-by-day source mapping, see [CURRICULUM_MAPPING.md](CURRICULUM_MAPPING.md).

## Study material and practice projects

- [Complete current study book (275 pages)](study-packs/complete-study-book.pdf)
- [Historical study book (54 pages)](aws-devops-study-book/pdf/AWS-DevOps-Study-Book.pdf)
- Chapter and weekly PDFs are available through the Study Hub PDF library and the `study-packs/` folder.
- [Individual lab validation matrix](docs/individual-lab-validation.csv) and [lab worksheet](docs/lab-worksheet.csv) record objectives, instructions, expected outputs and execution scope.

| Project | What you practise |
| --- | --- |
| [Static website](projects/static-site/README.md) | Local web hosting and a static-site delivery design |
| [Inventory automation](projects/inventory/README.md) | Validating and processing synthetic resource inventory |
| [Container application](projects/container-app/README.md) | A small Python service, health endpoints, tests and container workflows |
| [Local Terraform](projects/terraform-local/README.md) | Infrastructure-as-code lifecycle without creating AWS resources |
| [AWS Terraform design](projects/terraform-aws-design/README.md) | Reviewing cloud infrastructure design and cost/cleanup considerations |
| [Capstone](projects/capstone/README.md) | Integrating service health, automation, infrastructure and operational evidence |

Linux and Python examples, Git exercises and mock cloud tasks can be practised locally. Optional AWS resources may incur charges even when the account has free-tier eligibility. Read pricing, set billing alerts, use least-privilege access and verify cleanup. Never commit credentials, private keys, progress exports or Terraform state. The platform does not run AWS commands automatically.

## Architecture and technology

The primary application uses static **HTML, CSS and JavaScript**, with JSON and Markdown for course data and Python build/validation utilities. Browser local storage holds the learner's own progress. The legacy React/TypeScript/Vite reader is retained in a separate entry point and is not required for the primary platform.

```mermaid
flowchart TD
    A[Landing page] --> B[Study Hub]
    B --> C[Course data and quizzes]
    B --> D[Progress and notes]
    B --> E[PDF library and practical projects]
    D --> F[Browser local storage]
    D --> G[JSON export and restore]
    E --> H[Study packs and project guides]
```

| Path | Purpose |
| --- | --- |
| `index.html`, `landing.css` | Main landing page and styles |
| `Study-Hub.html` | Primary learning experience and progress logic |
| `offline/` | Source templates, generated course data, quiz bank, theme and build scripts |
| `aws-devops-study-book/` | Original and integrated Markdown, curriculum data, diagrams and earlier study book |
| `study-packs/` | Printable chapter, weekly and complete study packs |
| `projects/` | Included portfolio exercises and capstone sources |
| `scripts/` | Static packaging and Windows acceptance helpers |
| `tests/` | Automated logic, content, HTTP, PDF, practical and browser checks |
| `docs/` | Learning companion, validation results, release instructions and attribution review |
| `legacy-react.html`, `src/` | Preserved earlier React implementation |

## Developer workflow and testing

The core platform requires no package installation. Python 3 and Node.js are needed for the corresponding development checks.

```bash
node tests/test-hub.cjs
python -B tests/test_release.py
python -B tests/test_lab_examples.py
```

Optional PDF geometry testing requires PyMuPDF already installed:

```bash
python -B tests/test_pdf_geometry.py
```

Real-browser testing requires Playwright and a working Chrome/Chromium or Edge executable. Follow [Windows acceptance instructions](docs/WINDOWS_ACCEPTANCE.md), including the isolated test profile and synthetic test records.

The source rebuild utility is `python -B offline/build.py`. Back up the learning source before regeneration. The authoring utility can overwrite generated lesson material, so use it only when deliberately updating course content.

### Validation status

- All 17 simulated DOM regression groups passed, covering curriculum, scoring, explicit completion, persistence logic and backup handling.
- All 112 days, 21 chapters and 224 questions passed structural checks.
- Seven portfolio Python tests and 36 day-specific local example checks passed.
- All 38 current PDFs passed programmatic coverage and numbering checks, and 868 pages passed text geometry checks.
- The static export passed exact-byte HTTP and extracted internal-link checks. The favicon is included in the current export (117 files).
- Real Google Chrome 158 on a GitHub-hosted Linux runner passed all 112 reader links, 21 chapters, all daily and weekly quiz submissions, persistence after restart, backup/restore, all 38 exact-byte downloads and five viewport widths (320, 390, 768, 1024 and 1440 px), with a clean console and HTTP checks. Docker/Compose and the credential-free local Terraform lifecycle passed. All seven outstanding external links returned HTTP 200; the interactive AWS calculator itself was not exercised. Live AWS, WSL and Windows-specific manual testing remain unverified.

See [Final QA report](FINAL_QA_REPORT.md), [passing browser and release workflow](https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform/actions/runs/48400403466) and [passing local lab and resource workflow](https://github.com/anshumanray111-oss/aws-cloud-devops-learning-platform/actions/runs/48397732768) for evidence and limitations.

## Prepare a static deployment

The recommended production architecture is static hosting, such as GitHub Pages. Create a new output directory:

```bash
python -B scripts/build_site.py site-release
python -m http.server 8765 --bind 127.0.0.1 --directory site-release
```

The build script prepares an allowlisted set of learning assets and refuses to overwrite existing output directories. It does not publish a website. Review [deployment instructions](docs/DEPLOYMENT.md) for future releases. The GitHub Pages deployment is now live at [the project website](https://anshumanray111-oss.github.io/aws-cloud-devops-learning-platform/).

## Contribution, credit and licensing

See [project status](PROJECT_STATUS.md), [changelog](CHANGELOG.md) and [rights review](docs/RIGHTS_REVIEW.md). Report any defects with the lesson number, steps to reproduce, and expected and observed behavior. Do not include learner notes, access tokens, personal details or secret values.

The repository includes references to official vendor documentation and other educational resources. Third-party material retains its applicable terms. No project-wide open-source license has been selected. Public repository access does not itself grant a redistribution license. AWS product names are used for educational reference.

This is an independent learning project. It does not promise certification, jobs or production-level competency. Official documentation remains the reference for service behavior, pricing and security.

### GitHub Actions
The **Release quality checks** workflow uses installed Chrome or managed Chromium on an isolated standard GitHub runner and performs the full browser acceptance suite. **Local portfolio lab validation** checks Docker/Compose and the credential-free Terraform module on isolated runners. **Publish learning platform** is a separate manual workflow with a validation gate; enable Pages in repository settings only after confirming publication rights.
