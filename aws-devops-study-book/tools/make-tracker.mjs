// Generates the daily progress tracker from data/roadmap.json.
//   - tracker/progress-tracker.md                  (standalone, editable checklist)
//   - markdown/94-appendix-e-daily-progress-tracker.md (printed appendix in the PDF)
// Every lesson starts UNCHECKED. Only tick a box when you have really finished the day.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data", "roadmap.json"), "utf8"));
mkdirSync(join(root, "tracker"), { recursive: true });

const chapterOf = (day) => data.chapters.find((c) => day >= c.from && day <= c.to);
const weekOf = (day) => Math.ceil(day / 7);
const status = (day) => (chapterOf(day).status === "written" ? "Available" : "Planned");

// ---------- standalone tracker ----------
let t = `# Daily Progress Tracker (112 days)\n\n`;
t += `> Nothing is marked as completed. Tick a box (\`[x]\`) only after you finish the day's checklist.\n`;
t += `> **Available** = the lesson is written in the book. **Planned** = it is on the roadmap and will be written chapter by chapter.\n\n`;
t += `**Daily routine:** 15 min concepts | 20 min tutorial | 20 min practice | 5 min revision\n\n`;
t += `| Chapter | Title | Days | Lessons |\n|---|---|---|---|\n`;
for (const c of data.chapters) t += `| ${c.n} | ${c.title} | ${c.from}-${c.to} | ${c.status === "written" ? "Available" : "Planned"} |\n`;
t += `\n`;
for (let w = 1; w <= 16; w++) {
  t += `## Week ${w}: ${data.weeks[w - 1]}\n\n`;
  t += `| Done | Day | Topic | Chapter | Lesson | Date | Notes |\n|---|---|---|---|---|---|---|\n`;
  for (let d = (w - 1) * 7 + 1; d <= w * 7; d++) {
    t += `| [ ] | ${d} | ${data.days[d - 1]} | ${chapterOf(d).n} | ${status(d)} | | |\n`;
  }
  t += `\n**Week ${w} review:** [ ] I reviewed my notes   [ ] I can explain this week's topics   [ ] I checked my AWS billing (AWS weeks only)\n\n`;
}
t += `## Milestones\n\n`;
for (const m of [
  "Week 2 done: comfortable with Linux commands and Bash",
  "Week 4 done: Python and Git basics, first GitHub repository",
  "Week 9 done: AWS core services practiced, billing habits in place",
  "Project 1 published: AWS S3 Static Website Hosting",
  "Week 12 done: Project 3 published: AWS Infrastructure Automation using Terraform",
  "Week 13 done: Project 2 published: Dockerized Application with GitHub Actions CI/CD",
  "Week 15 done: Capstone project and README published",
  "Week 16 done: resume, GitHub portfolio and interview answers ready",
]) t += `- [ ] ${m}\n`;
writeFileSync(join(root, "tracker", "progress-tracker.md"), t);

// ---------- printed appendix ----------
let a = `# Appendix E: Daily Progress Tracker and 112-Day Roadmap\n\n`;
a += `Print this appendix or use the editable file \`tracker/progress-tracker.md\`. Write the date when you finish a day, and tick the box only when you have finished the whole daily checklist. **All boxes start empty.**\n\n`;
a += `> **NOTE:** *Available* means the full lesson is in this book. *Planned* means the day is on the roadmap and its chapter will be added later, one chapter at a time.\n\n`;
a += `## E.1 Chapter Map\n\n| Chapter | Title | Days | Weeks | Lessons |\n|---|---|---|---|---|\n`;
for (const c of data.chapters) {
  const w1 = weekOf(c.from), w2 = weekOf(c.to);
  a += `| ${c.n} | ${c.title} | ${c.from}-${c.to} | ${w1 === w2 ? w1 : `${w1}-${w2}`} | ${c.status === "written" ? "Available" : "Planned"} |\n`;
}
a += `\n## E.2 Daily Tracker\n\n`;
for (let w = 1; w <= 16; w++) {
  a += `### Week ${w}: ${data.weeks[w - 1]}\n\n| Day | Topic | Ch. | Lesson | Date | Done |\n|---|---|---|---|---|---|\n`;
  for (let d = (w - 1) * 7 + 1; d <= w * 7; d++) a += `| ${d} | ${data.days[d - 1]} | ${chapterOf(d).n} | ${status(d)} | | ☐ |\n`;
  a += `\n`;
}
writeFileSync(join(root, "markdown", "94-appendix-e-daily-progress-tracker.md"), a);
console.log("tracker files written");
