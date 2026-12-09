import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { diagramSrc, headingId } from "../lib/book";
import { cn } from "../utils/cn";

const CALLOUT: Record<string, string> = {
  NOTE: "border-blue-500 bg-blue-50 text-blue-900",
  TIP: "border-green-600 bg-green-50 text-green-900",
  DOCS: "border-violet-500 bg-violet-50 text-violet-900",
  WARNING: "border-amber-500 bg-amber-50 text-amber-900",
  COST: "border-red-500 bg-red-50 text-red-900",
  SECURITY: "border-rose-600 bg-rose-50 text-rose-900",
  ACCOUNT: "border-violet-500 bg-violet-50 text-violet-900",
  FREE: "border-green-600 bg-green-50 text-green-900",
  EXAMPLE: "border-teal-600 bg-teal-50 text-teal-900",
};

const CODE_LABEL: Record<string, string> = {
  bash: "Ubuntu terminal",
  powershell: "PowerShell (Windows)",
  text: "Output (example, yours will differ)",
  markdown: "Markdown file",
  ini: "File content",
};

function nodeText(n: any): string {
  if (!n) return "";
  if (n.type === "text") return n.value;
  return (n.children ?? []).map(nodeText).join("");
}

function reactText(n: ReactNode): string {
  if (typeof n === "string") return n;
  if (Array.isArray(n)) return n.map(reactText).join("");
  if (isValidElement(n)) return reactText((n.props as any).children);
  return "";
}

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
      {children}
    </h1>
  ),
  h2: ({ children }) => {
    const text = reactText(children);
    const day = text.match(/Day (\d+):/);
    return (
      <>
        {day && (
          <span className="mt-12 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700">
            DAILY LESSON · DAY {day[1]} OF 112 · 1 HOUR
          </span>
        )}
        <h2
          id={headingId(text)}
          className={cn(
            "scroll-mt-20 border-b-2 border-amber-400 pb-2 text-2xl font-bold text-slate-900",
            day ? "mt-2" : "mt-12",
          )}
        >
          {children}
        </h2>
      </>
    );
  },
  h3: ({ children }) => <h3 className="mb-2 mt-8 text-lg font-semibold text-indigo-700">{children}</h3>,
  h4: ({ children }) => <h4 className="mb-1 mt-6 font-semibold text-slate-900">{children}</h4>,
  p: ({ children }) => <p className="my-3 leading-7 text-slate-700">{children}</p>,
  ul: ({ children, className }) => (
    <ul className={cn("my-3 space-y-1.5 text-slate-700", className?.includes("contains-task-list") ? "list-none pl-0" : "list-disc pl-6 marker:text-amber-500")}>
      {children}
    </ul>
  ),
  ol: ({ children }) => <ol className="my-3 list-decimal space-y-1.5 pl-6 text-slate-700 marker:font-semibold marker:text-indigo-600">{children}</ol>,
  li: ({ children }) => <li className="leading-7">{children}</li>,
  input: ({ type }) =>
    type === "checkbox" ? <input type="checkbox" disabled checked={false} readOnly className="mr-2 h-4 w-4 translate-y-0.5 accent-indigo-600" /> : null,
  hr: () => <hr className="my-8 border-slate-200" />,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className="break-words font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-800">
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
  img: ({ src, alt }) => {
    const data = src ? diagramSrc(src) : undefined;
    return (
      <span className="my-6 block rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <img src={data ?? src} alt={alt} className="mx-auto h-auto w-full max-w-3xl" />
        <span className="mt-2 block text-center text-sm italic text-slate-500">{alt}</span>
      </span>
    );
  },
  blockquote: ({ node, children }) => {
    const p: any = (node as any)?.children?.find((c: any) => c.tagName === "p");
    const strong = p?.children?.find((c: any) => c.type === "element");
    const label = strong?.tagName === "strong" ? nodeText(strong).replace(/:$/, "").toUpperCase() : "";
    const cls = CALLOUT[label] ?? (label ? CALLOUT.EXAMPLE : "border-slate-400 bg-slate-50 text-slate-800");
    return (
      <blockquote className={cn("my-5 rounded-r-lg border-l-4 px-4 py-3 text-[0.95rem] [&_p]:my-1 [&_p]:text-inherit [&_strong]:text-inherit", cls)}>
        {children}
      </blockquote>
    );
  },
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-slate-900 text-white">{children}</thead>,
  th: ({ children }) => <th className="px-3 py-2 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-t border-slate-200 px-3 py-2 align-top text-slate-700">{children}</td>,
  tr: ({ children }) => <tr className="even:bg-slate-50">{children}</tr>,
  code: ({ children }) => <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-rose-700">{children}</code>,
  pre: ({ children }) => {
    const child: any = Array.isArray(children) ? children[0] : children;
    const cls: string = child?.props?.className ?? "";
    const lang = cls.replace("language-", "") || "text";
    const isOut = lang === "text";
    const body = reactText(child?.props?.children).replace(/\n$/, "");
    return (
      <div className={cn("my-4 overflow-hidden rounded-lg border", isOut ? "border-dashed border-slate-300 bg-slate-50" : "border-slate-200 border-l-4 border-l-indigo-500 bg-slate-100")}>
        <div className={cn("px-3 pt-2 text-[0.65rem] font-bold uppercase tracking-widest", isOut ? "text-slate-500" : "text-indigo-600")}>
          {CODE_LABEL[lang] ?? lang}
        </div>
        <pre className="overflow-x-auto px-3 pb-3 pt-1 font-mono text-[0.8rem] leading-5 text-slate-800">{body}</pre>
      </div>
    );
  },
};

export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {source}
    </ReactMarkdown>
  );
}
