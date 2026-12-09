import { useCallback, useEffect, useState } from "react";
import pdfUrl from "../study-packs/complete-study-book.pdf?url";
import { Markdown } from "./components/Markdown";
import { Tracker } from "./components/Tracker";
import { docs, roadmap } from "./lib/book";
import { cn } from "./utils/cn";

type Tab = "book" | "tracker" | "plan";

export default function App() {
  const [tab, setTab] = useState<Tab>("book");
  const [docId, setDocId] = useState(docs.find((d) => d.title.startsWith("Chapter 1:"))?.id ?? docs[0].id);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);
  const doc = docs.find((d) => d.id === docId)!;

  const goTo = useCallback((id: string, anchor?: string) => {
    setDocId(id);
    setTab("book");
    setPendingScroll(anchor ?? null);
    if (!anchor) window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    if (tab !== "book") return;
    if (!pendingScroll) return;
    const t = setTimeout(() => {
      document.getElementById(pendingScroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setPendingScroll(null);
    }, 60);
    return () => clearTimeout(t);
  }, [tab, docId, pendingScroll]);

  const written = roadmap.chapters.filter((c) => c.status === "written").length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="mr-auto">
            <h1 className="text-base font-bold leading-tight text-slate-900 sm:text-lg">AWS Cloud Engineer + DevOps Engineer Study Book</h1>
            <p className="text-xs text-slate-500">Legacy reader · 16 weeks · 112 daily lessons · use Study-Hub.html for the current platform</p>
          </div>
          <nav className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm font-medium" aria-label="Sections">
            {(
              [
                ["book", "Study book"],
                ["tracker", "Daily tracker"],
                ["plan", "Roadmap"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={cn("rounded-md px-3 py-1.5 transition", tab === k ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900")}
              >
                {label}
              </button>
            ))}
          </nav>
          <a
            href={pdfUrl}
            download="AWS-DevOps-Complete-Study-Book.pdf"
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700"
          >
            Download complete PDF
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {tab === "book" && (
          <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
              <label className="mb-3 block lg:hidden">
                <span className="mb-1 block text-xs font-semibold uppercase text-slate-500">Chapter</span>
                <select
                  value={docId}
                  onChange={(e) => goTo(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {docs.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.short}: {d.title.replace(/^(Chapter \d+|Appendix [A-Z]):\s*/, "")}
                    </option>
                  ))}
                </select>
              </label>
              <div className="hidden space-y-1 lg:block">
                {docs.map((d) => (
                  <div key={d.id}>
                    <button
                      onClick={() => goTo(d.id)}
                      className={cn(
                        "w-full rounded-lg px-3 py-2 text-left text-sm transition",
                        d.id === docId ? "bg-indigo-600 font-semibold text-white" : "text-slate-700 hover:bg-slate-200",
                      )}
                    >
                      <span className={cn("block text-[0.65rem] font-bold uppercase tracking-wider", d.id === docId ? "text-indigo-200" : "text-indigo-600")}>
                        {d.short}
                      </span>
                      {d.title.replace(/^(Chapter \d+|Appendix [A-Z]):\s*/, "")}
                    </button>
                    {d.id === docId && d.sections.length > 0 && (
                      <ul className="my-1 ml-3 space-y-0.5 border-l-2 border-indigo-200 pl-3">
                        {d.sections.map((s) => (
                          <li key={s.id}>
                            <button
                              onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                              className="w-full py-1 text-left text-xs text-slate-600 hover:text-indigo-700"
                            >
                              {s.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <p className="px-3 pt-4 text-xs text-slate-500">
                  Chapters 2-21 are on the roadmap and will be added one at a time.
                </p>
              </div>
            </aside>
            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10">
              <Markdown source={doc.markdown} />
            </article>
          </div>
        )}

        {tab === "tracker" && (
          <div className="mx-auto max-w-3xl">
            <Tracker onOpenDay={(id, day) => goTo(id, `day-${day}`)} />
          </div>
        )}

        {tab === "plan" && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Book roadmap</h2>
              <p className="mt-1 text-slate-600">
                The book is written chapter by chapter, and each chapter is checked before the next begins. {written} of {roadmap.chapters.length} chapters
                are written so far.
              </p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 py-2">Chapter</th>
                    <th className="px-3 py-2">Title</th>
                    <th className="px-3 py-2">Days</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {roadmap.chapters.map((c) => (
                    <tr key={c.n} className="border-t border-slate-100 even:bg-slate-50">
                      <td className="px-3 py-2 font-semibold">{c.n}</td>
                      <td className="px-3 py-2">{c.title}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {c.from}-{c.to}
                      </td>
                      <td className="px-3 py-2">
                        {c.status === "written" ? (
                          <button
                            onClick={() => goTo(docs.find((d) => d.title.startsWith(`Chapter ${c.n}:`))!.id)}
                            className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 hover:bg-green-200"
                          >
                            Written - read
                          </button>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">Planned</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Safety reminder</p>
              <p className="mt-1">
                Local Linux, Python, Git and Docker work is free. When AWS labs begin (Week 5), every lab states its cost level and ends with cleanup. Budget alerts do
                not stop spending, and access keys must never go into code or GitHub.
              </p>
            </div>
          </div>
        )}
      </main>
      <footer className="mx-auto max-w-7xl px-4 pb-10 text-center text-xs text-slate-500">
        Source files: aws-devops-study-book/ (Markdown, diagrams, tracker and PDF build tools).
      </footer>
    </div>
  );
}
