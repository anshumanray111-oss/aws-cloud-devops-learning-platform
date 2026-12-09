import { useEffect, useMemo, useState } from "react";
import { chapterOfDay, docForDay, roadmap } from "../lib/book";
import { cn } from "../utils/cn";

const KEY = "studybook.progress.v1";

type Progress = Record<number, { done: boolean; date?: string }>;

function load(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function Tracker({ onOpenDay }: { onOpenDay: (docId: string, day: number) => void }) {
  const [progress, setProgress] = useState<Progress>(load);
  const [openWeek, setOpenWeek] = useState<number>(1);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress));
  }, [progress]);

  const doneCount = useMemo(() => Object.values(progress).filter((p) => p.done).length, [progress]);
  const pct = Math.round((doneCount / 112) * 100);

  const toggle = (day: number) =>
    setProgress((p) => {
      const cur = p[day]?.done;
      return { ...p, [day]: cur ? { done: false } : { done: true, date: new Date().toISOString().slice(0, 10) } };
    });

  const reset = () => {
    if (window.confirm("Clear all progress on this device? This cannot be undone.")) setProgress({});
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-indigo-200">Your progress</p>
            <p className="text-4xl font-bold">
              {doneCount} <span className="text-xl font-medium text-indigo-200">of 112 days</span>
            </p>
          </div>
          <div className="text-right text-sm text-indigo-100">
            <p>{pct}% complete</p>
            <p>Saved only in this browser</p>
          </div>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-sm text-indigo-100">
          Nothing is pre-ticked. Tick a day only after you finish its checklist: 15 min concepts, 20 min tutorial, 20 min practice, 5 min revision.
        </p>
      </div>

      <div className="space-y-3">
        {roadmap.weeks.map((name, i) => {
          const week = i + 1;
          const days = Array.from({ length: 7 }, (_, k) => i * 7 + k + 1);
          const wDone = days.filter((d) => progress[d]?.done).length;
          const open = openWeek === week;
          return (
            <section key={week} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <button
                onClick={() => setOpenWeek(open ? 0 : week)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50"
                aria-expanded={open}
              >
                <span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Week {week}</span>
                  <span className="block font-semibold text-slate-900">{name}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-sm text-slate-500">{wDone}/7</span>
                  <span className={cn("text-slate-400 transition-transform", open && "rotate-90")}>▶</span>
                </span>
              </button>
              {open && (
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {days.map((d) => {
                    const ch = chapterOfDay(d);
                    const doc = docForDay(d);
                    const p = progress[d];
                    return (
                      <li key={d} className="flex items-center gap-3 px-4 py-2.5">
                        <input
                          type="checkbox"
                          checked={!!p?.done}
                          onChange={() => toggle(d)}
                          aria-label={`Mark day ${d} complete`}
                          className="h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
                        />
                        <span className="w-14 shrink-0 text-sm font-semibold text-slate-500">Day {d}</span>
                        <span className={cn("min-w-0 flex-1 text-sm", p?.done ? "text-slate-400 line-through" : "text-slate-800")}>
                          {roadmap.days[d - 1]}
                          {p?.date && <span className="ml-2 text-xs text-slate-400 no-underline">({p.date})</span>}
                        </span>
                        {doc ? (
                          <button
                            onClick={() => onOpenDay(doc.id, d)}
                            className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 hover:bg-green-200"
                          >
                            Open lesson
                          </button>
                        ) : (
                          <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500" title={`Chapter ${ch.n} is planned`}>
                            Ch. {ch.n} planned
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button onClick={reset} className="text-sm text-slate-500 underline hover:text-red-600">
          Reset my progress
        </button>
      </div>
    </div>
  );
}
