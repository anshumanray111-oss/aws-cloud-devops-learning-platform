import roadmapData from "../../aws-devops-study-book/data/roadmap.json";

const mdFiles = import.meta.glob("../../aws-devops-study-book/markdown/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const svgFiles = import.meta.glob("../../aws-devops-study-book/diagrams/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface Chapter {
  n: number;
  title: string;
  from: number;
  to: number;
  status: "written" | "planned";
}

export const roadmap = roadmapData as { weeks: string[]; chapters: Chapter[]; days: string[] };

export const chapterOfDay = (day: number) =>
  roadmap.chapters.find((c) => day >= c.from && day <= c.to)!;

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Heading id: day sections get a stable id like "day-3". */
export const headingId = (text: string) => {
  const m = text.match(/Day (\d+):/);
  return m ? `day-${m[1]}` : slug(text);
};

export interface Section {
  id: string;
  title: string;
}
export interface Doc {
  id: string;
  title: string;
  short: string;
  markdown: string;
  sections: Section[];
}

function parseDoc(path: string, markdown: string): Doc {
  const file = path.split("/").pop()!.replace(/\.md$/, "");
  const lines = markdown.split("\n");
  let inFence = false;
  let title = file;
  const sections: Section[] = [];
  for (const line of lines) {
    if (line.startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const h1 = line.match(/^# (.+)$/);
    if (h1 && title === file) title = h1[1];
    const h2 = line.match(/^## (.+)$/);
    if (h2) sections.push({ id: headingId(h2[1]), title: h2[1] });
  }
  const m = title.match(/^(Chapter \d+|Appendix [A-Z]):/);
  return { id: file, title, short: m ? m[1] : "Start here", markdown, sections };
}

// The printed daily tracker (Appendix E) is replaced by the interactive tracker in this app.
export const docs: Doc[] = Object.entries(mdFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .filter(([p]) => !p.includes("94-appendix-e"))
  .map(([p, md]) => parseDoc(p, md));

export function diagramSrc(href: string): string | undefined {
  const name = href.split("/").pop()!;
  const key = Object.keys(svgFiles).find((k) => k.endsWith("/" + name));
  return key ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgFiles[key])}` : undefined;
}

/** Which document holds the written lesson for a day (if any). */
export function docForDay(day: number): Doc | undefined {
  const ch = chapterOfDay(day);
  if (ch.status !== "written") return undefined;
  return docs.find((d) => d.title.startsWith(`Chapter ${ch.n}:`));
}
