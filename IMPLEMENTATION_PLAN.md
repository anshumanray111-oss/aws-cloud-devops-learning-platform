# Integration and implementation plan

The source projects are identified by archive contents. `AWS_Study_Project.zip` is the original study project (audited extraction `Original-Study-Project`). `upgrade-aws-devops-learning-system.zip` is the newer learning system (audited extraction `New-Learning-System`). The intended integration destination is `D:\AWS-DevOps-Workspace\Integrated-Final-Project`.

Proposed for approval • 8 December 2026

## Architecture

Use the original React, TypeScript and Vite application as the foundation. It already reads Markdown, renders diagrams, exposes a PDF download and stores manual progress. Reuse the newer system's searchable four-month curriculum, weekly outcomes and responsive navigation as React components. Build Tailwind locally with the existing toolchain. A backend, cloud account and paid service are unnecessary for the learning application itself.

Maintain one course manifest with permanent lesson IDs, week and display order, objectives, resource references and availability. Store long-form lessons and labs as Markdown and assessments as structured question data with answers and explanations. Produce the responsive reader and 16 weekly PDF chapters from this content. Keep the existing 21 topic chapters as source references while mapping them into weekly groups.

Keep learner data separate from course content. Use a versioned local browser record for explicit lesson status, study minutes, exercises and quiz attempts. Calculate completed days and weeks from those records. A learner must choose Completed. Reading, elapsed time and assessment results cannot change a day to Completed. Preserve legacy data during migration, map by verified topic and offer manual review for ambiguous matches. Export/import enables transfer between browser origins or devices.

## Work in approval-sized phases

| Phase | Work inside the final project | Acceptance check before review |
|---|---|---|
| 1. Audit | Compare both sources and record gaps, risks and the proposed architecture | Review the audit, plan and status |
| 2. Confirm integration plan | Agree on the course order, legacy mapping approach and the first delivery slice | Review examples for the two conflicting Day 1 entries and the AWS block |
| 3. Foundation | Copy only needed original app and book sources into the destination. Establish a baseline before interface changes | Build and preview from the destination. Open a lesson, diagram, tracker and PDF on phone and desktop widths |
| 4. Curriculum | Cross-reference both outlines, record topic matches, assign stable IDs and wire search and week navigation | Check 16 weeks of seven unique days, all roadmap subjects, prerequisites and correct destinations for all links |
| 5. Lessons | Adapt the four written lessons. Draft missing content one week at a time with objectives, theory, commands, examples and a practical use case | Review every day for substance and test applicable commands. Keep planned material visibly identified |
| 6. Labs | Write steps, expected outputs, failure guidance and cleanup. Prefer local practice where it teaches the same objective | Try each lab from a clean starting state. For AWS labs verify cost guidance, credential handling and resource removal |
| 7. Assessments | Adapt the existing question bank and add topic quizzes and one assessment per week | Check keys, explanations, scoring and retry behavior. Submitting a quiz cannot complete a day |
| 8. Progress | Implement three statuses, daily time, exercise progress, quiz scores, weekly counts and overall percentage. Add safe migration and transfer | Test empty, partial and full weeks, reload, reopening, malformed data and repeated import. Verify 7 completed days produce one completed week |
| 9. Study book | Adapt the Node PDF generator to follow weekly order and include labs, revision, resources and answer keys | Rebuild from source. Verify all 112 days and 16 chapters, contents page, diagrams, readable code and the production download |
| 10. Desktop | Start with an installable progressive web app (PWA) from the same responsive build. Bundle required assets locally and define offline caching and updates | Test install, relaunch, offline lessons, update and progress retention on the target Windows browser. Consider a native wrapper only if an installer or native integration is needed |
| 11. End-to-end release | Fix defects across navigation, accessibility, storage, resource links and downloads | Exercise first visit through completed week, keyboard and small screens, offline relaunch, PDF download and restore. Record tested versions and remaining exceptions |

## First implementation checkpoint after approval

Run the original app baseline from its copy in Integrated-Final-Project. Inspect package engine requirements first. The existing scripts are npm ci, npm run dev, npm run build and npm run preview. The book tools have their own lockfile and an all script that writes generated files. Run that only within the integrated copy at the book-generation checkpoint. Record actual results in PROJECT_STATUS.md. End each phase with changes, tests and an approval pause.


## Reconciled scope from AWS Engineer Roadmap.pdf

The reference transcript confirms a one-hour beginner routine, dark dashboard, three portfolio projects, additional topics listed in the curriculum mapping, and separate chapter PDFs as well as a full book. Keep the original 21 topic chapters and their stable numbering, alongside 16 weekly views. Provide actual downloads for each authored/validated chapter, weekly study packs (16), and the full 112-day book after all content is complete. Generate from the same source material and show accurate availability.

Extend the progress plan with monthly totals, recorded learning streak, notes and doubts per day, quiz attempt history, exercise/project evidence and explicit export/import. Quizzes must have score, retry and explanations after submission. Offer free alternatives when an AWS deployment, resource or training lab would cost money. Do not invoke AWS labs from the learning interface. The learner chooses and runs practice commands.

## Revised development checkpoint

The latest instruction authorizes continuing development in D:\AWS-DevOps-Workspace\Integrated-Final-Project. This destination is still empty and outside the session's writable roots. The previous attempt to request write access was rejected by the filesystem policy. Once access is available, copy the source baseline into that folder, validate the original build and four existing lessons, then author Days 5–7 and the Week 1 assessment as the first content milestone. Preserve both source projects. Use the newer dark dashboard reference and the curriculum enrichment list in subsequent implementation. No application features have yet been integrated in the destination.

## Superseding release architecture — 9 December 2026

The original React-first proposal and empty-destination checkpoint above are historical. The integrated repository now has the complete authored course and a dependency-free static Study Hub. Keep Study-Hub.html canonical, index.html as its launcher, and legacy-react.html/src as the legacy reference reader. The current full book is study-packs/complete-study-book.pdf; the old PDF, combined Markdown, tracker and Node generator are preserved historical outputs. Do not rebuild or merge architectures during release corrections. Phase 2 remains awaiting explicit approval; see PROJECT_STATUS.md and PHASE_1_REPORT.md.
