# AWS Cloud & DevOps Study Hub

## Start learning (Windows)

1. Extract the ZIP into D:\AWS-DevOps-Workspace. The archive contains the Integrated-Final-Project folder. If that folder already has files, extract separately and compare to avoid overwriting them.
2. Open Integrated-Final-Project.
3. Double-click Study-Hub.html in Microsoft Edge or Chrome. No npm installation or internet connection is required for the local app, notes, assessments, progress or PDF files. Internet is required to visit external resources.
4. Select Continue Day 1. Read the lesson and try the local exercises in Ubuntu yourself. Save study minutes, notes, practice verification and status from the Study record panel.
5. Visit Daily tracker to see your saved progress and export a JSON backup. Keep the backup before moving the folder, changing browsers or clearing browser data. Import replaces the current browser record after confirmation.

The complete edition contains 112 written lessons, 224 daily questions, 16 weekly assessments, 21 topic chapters, 16 weekly PDF packs and a 275-page combined study book. Project guides and sources are in projects/. No lesson is marked complete automatically.

## Developer reference

The original React/Vite entry point (index.html and src/) is preserved for future integration. Its offline install failed because the dependency cache did not contain the locked tarballs. The working entry is Study-Hub.html. It requires no packages.

- offline/hub-template.html: newer source hub's navigation and CSS base.
- offline/build.py: generates Study-Hub.html, course-data.js and printable HTML study packs from the original Markdown source and reconciled curriculum.
- offline/features.js, theme.css: dashboard, reader, tracking, quizzes, theme.
- offline/quizzes.json: editable assessment question bank.
- offline/pdf-manifest.js: links only to PDF files generated and checked for this release.
- aws-devops-study-book/markdown: authored lesson text. All content is editable; keep stable day IDs.
- study-packs/: downloadable PDF and corresponding printable HTML packs. Browser Print > Save as PDF can regenerate an edited pack. Update the manifest after generating and checking any new PDF.

Python 3 is needed only to regenerate HTML from the Markdown sources. From the integrated folder, run python offline/author.py followed by python offline/build.py. This build does not run lab commands or deploy infrastructure. For changes to the original React app, npm ci and npm run build will need access to the locked dependencies.

The app uses localStorage. Tested in Edge using the actual file URL. Browser storage behavior can differ by browser and file location, so backup/export is important. If saving fails, the app reports the problem.

See PROJECT_STATUS.md for test scope and outstanding work. All local practice is free; no AWS resource is provisioned by the app.
If the browser prevents a direct download, use Open PDF or open the file inside study-packs. For progress, use Show backup JSON to save a backup manually.