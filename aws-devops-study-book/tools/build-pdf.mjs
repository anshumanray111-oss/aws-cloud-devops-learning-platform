// Builds the study book PDF from the Markdown files in ../markdown (pure Node: pdfkit + marked + svg-to-pdfkit).
//   node build-pdf.mjs
// Two passes: pass 1 finds the real page of every heading; pass 2 prints the table of contents with correct numbers.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";
import { marked } from "marked";
import SVGtoPDF from "svg-to-pdfkit";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const MD_DIR = path.join(ROOT, "markdown");
const FONT_DIR = path.join(HERE, "node_modules", "dejavu-fonts-ttf", "ttf");
const PDF_DIR = path.join(ROOT, "pdf");
const OUT = path.join(PDF_DIR, "AWS-DevOps-Study-Book.pdf");
const TMP = path.join(PDF_DIR, ".pass1.tmp.pdf");
const BOOK_TITLE = "AWS Cloud Engineer + DevOps Engineer Study Book";
const EDITION = "Release 1 (Chapter 1 of 21 + appendices)";

const T = {
  ink: "#1f2937", muted: "#6b7280", navy: "#0b1f3a", blue: "#1d4ed8", sky: "#dbeafe", line: "#d1d5db",
  amber: "#f59e0b", code: "#9f1239", codeBg: "#f1f5f9", zebra: "#f8fafc", white: "#ffffff",
};
const CALLOUTS = {
  NOTE: { c: "#1d4ed8", bg: "#eff6ff" }, TIP: { c: "#15803d", bg: "#f0fdf4" }, DOCS: { c: "#6d28d9", bg: "#f5f3ff" },
  WARNING: { c: "#b45309", bg: "#fffbeb" }, COST: { c: "#b91c1c", bg: "#fef2f2" }, SECURITY: { c: "#9f1239", bg: "#fff1f2" },
  ACCOUNT: { c: "#6d28d9", bg: "#f5f3ff" }, FREE: { c: "#15803d", bg: "#f0fdf4" }, EXAMPLE: { c: "#0f766e", bg: "#f0fdfa" },
};
const CODE_LABELS = {
  bash: "UBUNTU TERMINAL", powershell: "POWERSHELL (WINDOWS)", text: "OUTPUT (EXAMPLE - YOURS WILL DIFFER)",
  markdown: "MARKDOWN FILE", ini: "FILE CONTENT", yaml: "YAML", json: "JSON", python: "PYTHON", dockerfile: "DOCKERFILE", hcl: "TERRAFORM",
};

const PAGE = { w: 595.28, h: 841.89 };
const M = { top: 66, bottom: 62, left: 54, right: 54 };
const CW = PAGE.w - M.left - M.right;

// ---------------------------------------------------------------- markdown loading
const files = fs.readdirSync(MD_DIR).filter((f) => f.endsWith(".md")).sort();
const sources = files.map((f) => ({ file: f, text: fs.readFileSync(path.join(MD_DIR, f), "utf8") }));
const blocks = sources.map((s) => ({ file: s.file, tokens: marked.lexer(s.text) }));

const plain = (tokens = []) => tokens.map((t) => (t.tokens ? plain(t.tokens) : t.text ?? t.raw ?? "")).join("");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Pre-scan headings for the table of contents.
const tocEntries = [];
blocks.forEach((b) => b.tokens.forEach((t) => {
  if (t.type === "heading" && t.depth <= 2) {
    const title = plain(t.tokens);
    t.dest = `h-${tocEntries.length}-${slug(title).slice(0, 40)}`;
    tocEntries.push({ level: t.depth, title, dest: t.dest });
  }
}));

// ---------------------------------------------------------------- renderer
class Book {
  constructor(pageMap, outPath) {
    this.pageMap = pageMap;
    this.doc = new PDFDocument({
      size: "A4", margins: { top: M.top, bottom: M.bottom, left: M.left, right: M.right },
      bufferPages: true, autoFirstPage: false,
      info: { Title: BOOK_TITLE, Author: "Study Book Project", Subject: "16-week AWS Cloud Engineer + DevOps Engineer study book", Keywords: "AWS, DevOps, Linux, Ubuntu, WSL, Terraform, Docker" },
    });
    this.stream = fs.createWriteStream(outPath);
    this.doc.pipe(this.stream);
    const f = (n) => path.join(FONT_DIR, n);
    const d = this.doc;
    d.registerFont("Sans", f("DejaVuSansCondensed.ttf"));
    d.registerFont("Sans-Bold", f("DejaVuSansCondensed-Bold.ttf"));
    d.registerFont("Sans-Italic", f("DejaVuSansCondensed-Oblique.ttf"));
    d.registerFont("Sans-BoldItalic", f("DejaVuSansCondensed-BoldOblique.ttf"));
    d.registerFont("Mono", f("DejaVuSansMono.ttf"));
    d.registerFont("Mono-Bold", f("DejaVuSansMono-Bold.ttf"));
    d.registerFont("Wide", f("DejaVuSans.ttf"));
    d.registerFont("Wide-Bold", f("DejaVuSans-Bold.ttf"));
    this.wCache = new Map();
    this.pageChapter = [];
    this.chapter = "";
    this.headings = []; // {dest, page}
    this.y = M.top;
    this.top = M.top;
    this.bottom = PAGE.h - M.bottom;
    this.outlineH1 = null;
    d.on("pageAdded", () => { this.pageChapter[d.bufferedPageRange().count - 1] = this.chapter; });
  }

  get pageNo() { return this.doc.bufferedPageRange().count; }
  newPage() { this.doc.addPage(); this.y = this.top; }
  ensure(h) { if (this.y + h > this.bottom) this.newPage(); }

  w(font, size, text) {
    const k = `${font}|${size}|${text}`;
    let v = this.wCache.get(k);
    if (v === undefined) { v = this.doc.font(font).fontSize(size).widthOfString(text); this.wCache.set(k, v); }
    return v;
  }

  // ------------------------------------------------ inline handling
  inline(tokens = [], st = {}) {
    const out = [];
    for (const t of tokens) {
      switch (t.type) {
        case "text": if (t.tokens?.length) out.push(...this.inline(t.tokens, st)); else out.push({ text: t.text, ...st }); break;
        case "strong": out.push(...this.inline(t.tokens, { ...st, bold: true })); break;
        case "em": out.push(...this.inline(t.tokens, { ...st, italic: true })); break;
        case "del": out.push(...this.inline(t.tokens, st)); break;
        case "codespan": out.push({ text: t.text, ...st, code: true }); break;
        case "link": out.push(...this.inline(t.tokens, { ...st, link: t.href })); break;
        case "br": out.push({ br: true }); break;
        case "escape": out.push({ text: t.text, ...st }); break;
        case "image": out.push({ text: `[${t.text}]`, ...st }); break;
        case "html": break;
        case "checkbox": break;
        default: out.push({ text: t.raw ?? "", ...st });
      }
    }
    return out;
  }
  fontFor(r) {
    if (r.code) return r.bold ? "Mono-Bold" : "Mono";
    if (r.bold && r.italic) return "Sans-BoldItalic";
    if (r.bold) return "Sans-Bold";
    if (r.italic) return "Sans-Italic";
    return "Sans";
  }

  // Break runs into lines that fit in `width`.
  layout(runs, width, size = 9.6) {
    const atoms = [];
    for (const r of runs) {
      if (r.br) { atoms.push({ br: true }); continue; }
      const font = this.fontFor(r);
      const sz = r.size ?? (r.code ? size * 0.9 : size);
      for (const p of String(r.text).split(/(\s+)/).filter((s) => s !== "")) {
        const space = /^\s+$/.test(p);
        const text = space ? " " : p;
        atoms.push({ text, space, r, font, sz, w: this.w(font, sz, text) });
      }
    }
    const lines = [];
    let cur = { items: [], w: 0 };
    let pend = null;
    const flush = () => { lines.push(cur); cur = { items: [], w: 0 }; pend = null; };
    for (const a of atoms) {
      if (a.br) { flush(); continue; }
      if (a.space) { if (cur.items.length) pend = a; continue; }
      let pieces = [a];
      if (a.w > width) { // very long word (URL): split by characters
        pieces = []; let buf = "";
        for (const ch of a.text) {
          if (this.w(a.font, a.sz, buf + ch) > width && buf) { pieces.push({ ...a, text: buf, w: this.w(a.font, a.sz, buf) }); buf = ch; } else buf += ch;
        }
        if (buf) pieces.push({ ...a, text: buf, w: this.w(a.font, a.sz, buf) });
      }
      pieces.forEach((pc, idx) => {
        const sp = pend && idx === 0 ? pend.w ?? this.w(this.fontFor(pend.r), pend.sz, " ") : 0;
        if (cur.items.length && cur.w + sp + pc.w > width + 0.01) flush();
        else if (pend && idx === 0 && cur.items.length) { cur.items.push({ ...pend, text: " ", w: sp, gap: true }); cur.w += sp; }
        pend = null;
        cur.items.push(pc); cur.w += pc.w;
        if (idx < pieces.length - 1) flush();
      });
    }
    if (cur.items.length || !lines.length) lines.push(cur);
    return lines;
  }

  drawLine(line, x, y, lh, o = {}) {
    const d = this.doc;
    let cx = x;
    if (o.align === "center") cx = x + (o.width - line.w) / 2;
    if (o.align === "right") cx = x + (o.width - line.w);
    // merge neighbours that share style to keep underlines and code backgrounds continuous
    for (const it of line.items) {
      const ty = y + (lh - it.sz * 1.16) / 2;
      if (it.r.code && !it.gap) { d.save().rect(cx - 1, ty - 0.5, it.w + 2, it.sz * 1.2).fill(T.codeBg).restore(); }
      d.font(it.font).fontSize(it.sz).fillColor(o.color ?? it.r.color ?? (it.r.link ? T.blue : it.r.code ? T.code : T.ink));
      d.text(it.text, cx, ty, { lineBreak: false });
      if (it.r.link && !it.gap) {
        d.save().moveTo(cx, ty + it.sz * 1.08).lineTo(cx + it.w, ty + it.sz * 1.08).lineWidth(0.5).strokeColor(T.blue).stroke().restore();
        if (/^https?:/.test(it.r.link)) d.link(cx, ty, it.w, it.sz * 1.2, it.r.link);
      }
      cx += it.w;
    }
  }

  // Flow lines across pages at the current y.
  flow(lines, x, width, o = {}) {
    const lh = o.lh ?? (o.size ?? 9.6) * 1.5;
    for (const ln of lines) { this.ensure(lh); this.drawLine(ln, x, this.y, lh, { width, ...o }); this.y += lh; }
  }

  paragraph(runs, x, width, o = {}) {
    const size = o.size ?? 9.6;
    this.flow(this.layout(runs, width, size), x, width, { size, ...o });
    this.y += o.after ?? 6;
  }

  // Draw a list of fixed-height items inside a background box, splitting across pages when needed.
  boxed(items, o) {
    const d = this.doc;
    const pad = o.pad ?? 6, x = o.x ?? M.left, width = o.width ?? CW;
    const total = items.reduce((s, i) => s + i.h, 0) + pad * 2;
    if (total > this.bottom - this.y && total <= (this.bottom - this.top) * 0.55) this.newPage();
    let i = 0;
    while (i < items.length) {
      const avail = this.bottom - this.y;
      let h = pad * 2, j = i;
      while (j < items.length && h + items[j].h <= avail) { h += items[j].h; j++; }
      if (j === i) { this.newPage(); continue; }
      d.save();
      d.roundedRect(x, this.y, width, h, o.radius ?? 4).fill(o.bg ?? T.codeBg);
      if (o.border) d.roundedRect(x, this.y, width, h, o.radius ?? 4).lineWidth(0.6).dash(o.dash ?? 0).stroke(o.border);
      if (o.bar) d.rect(x, this.y, 3, h).fill(o.bar);
      d.restore();
      let yy = this.y + pad;
      for (let k = i; k < j; k++) { items[k].draw?.(x + pad + (o.bar ? 3 : 0), yy, width - pad * 2 - (o.bar ? 3 : 0)); yy += items[k].h; }
      this.y += h; i = j;
      if (i < items.length) this.newPage();
    }
    this.y += o.after ?? 8;
  }

  // ------------------------------------------------ headings
  heading(tok) {
    const d = this.doc;
    const title = plain(tok.tokens);
    const depth = tok.depth;
    if (depth === 1) {
      const m = title.match(/^(Chapter \d+|Appendix [A-Z]):\s*(.+)$/);
      const label = m ? m[1].toUpperCase() : "BEFORE YOU START";
      const main = m ? m[2] : title;
      this.chapter = title;
      this.newPage();
      this.registerDest(tok.dest);
      this.outlineH1 = d.outline.addItem(title, { expanded: false });
      d.rect(M.left, this.y, 46, 4).fill(T.amber);
      this.y += 14;
      d.font("Sans-Bold").fontSize(10.5).fillColor(T.blue).text(label, M.left, this.y, { lineBreak: false, characterSpacing: 1.6 });
      this.y += 20;
      const lines = this.layout([{ text: main, bold: true, size: 25, color: T.navy }], CW, 25);
      this.flow(lines, M.left, CW, { size: 25, lh: 31 });
      this.y += 4;
      d.moveTo(M.left, this.y).lineTo(M.left + CW, this.y).lineWidth(1).strokeColor(T.line).stroke();
      this.y += 16;
    } else if (depth === 2) {
      const dayM = title.match(/Day (\d+):/);
      if (dayM) this.newPage(); else this.ensure(90);
      if (!dayM) this.y += 8;
      this.registerDest(tok.dest);
      (this.outlineH1 ?? d.outline).addItem(title, { expanded: false });
      if (dayM) {
        d.roundedRect(M.left, this.y, 150, 16, 8).fill(T.sky);
        d.font("Sans-Bold").fontSize(8).fillColor(T.blue).text(`DAILY LESSON  |  DAY ${dayM[1]} OF 112  |  1 HOUR`, M.left + 8, this.y + 4.2, { lineBreak: false, characterSpacing: 0.4 });
        this.y += 24;
      }
      const lines = this.layout([{ text: title, bold: true, size: 15.5, color: T.navy }], CW, 15.5);
      this.flow(lines, M.left, CW, { size: 15.5, lh: 20 });
      d.moveTo(M.left, this.y + 1).lineTo(M.left + CW, this.y + 1).lineWidth(1.6).strokeColor(T.amber).stroke();
      this.y += 12;
    } else if (depth === 3) {
      this.ensure(70); this.y += 8;
      const lines = this.layout([{ text: title, bold: true, size: 12, color: T.blue }], CW, 12);
      this.flow(lines, M.left, CW, { size: 12, lh: 16 });
      this.y += 3;
    } else {
      this.ensure(55); this.y += 6;
      const lines = this.layout([{ text: title, bold: true, size: 10.4, color: T.navy }], CW, 10.4);
      this.flow(lines, M.left, CW, { size: 10.4, lh: 14 });
      this.y += 1;
    }
  }
  registerDest(name) {
    if (!name) return;
    this.doc.addNamedDestination(name);
    this.headings.push({ dest: name, page: this.pageNo });
  }

  // ------------------------------------------------ blocks
  renderBlocks(tokens, x, width, ctx = {}) {
    for (const t of tokens) {
      switch (t.type) {
        case "heading": this.heading(t); break;
        case "paragraph": this.paragraphToken(t, x, width, ctx); break;
        case "text": this.paragraph(this.inline(t.tokens ?? [t]), x, width, { after: ctx.tight ? 2 : 6 }); break;
        case "list": this.list(t, x, width, ctx.depth ?? 0); break;
        case "code": this.codeBlock(t, x, width); break;
        case "blockquote": this.blockquote(t, x, width); break;
        case "table": this.table(t, x, width); break;
        case "hr": this.y += 4; break;
        case "space": case "html": break;
        default: if (t.raw?.trim()) this.paragraph([{ text: t.raw.trim() }], x, width);
      }
    }
  }

  paragraphToken(t, x, width, ctx) {
    const kids = t.tokens ?? [];
    const imgs = kids.filter((k) => k.type === "image");
    if (imgs.length === 1 && kids.every((k) => k.type === "image" || (k.type === "text" && !k.text.trim()))) { this.image(imgs[0]); return; }
    this.paragraph(this.inline(kids), x, width, { after: ctx.tight ? 2 : 6 });
  }

  list(tok, x, width, depth) {
    const ordered = tok.ordered;
    const start = Number(tok.start) || 1;
    tok.items.forEach((item, idx) => {
      const lh = 14.4;
      const indent = ordered ? 19 : 15;
      this.ensure(lh * 2);
      const my = this.y;
      const d = this.doc;
      if (item.task) {
        d.save().roundedRect(x + 1, my + 3.2, 8, 8, 1.2).lineWidth(0.9).strokeColor(T.blue).stroke();
        if (item.checked) d.moveTo(x + 2.8, my + 7.4).lineTo(x + 4.6, my + 9.4).lineTo(x + 8, my + 4.8).lineWidth(1.2).stroke();
        d.restore();
      } else {
        const marker = ordered ? `${start + idx}.` : depth % 2 ? "-" : "\u2022";
        d.font(ordered ? "Sans-Bold" : "Sans").fontSize(9.6).fillColor(ordered ? T.blue : T.amber).text(marker, x + (ordered ? 0 : 2), my + 2.2, { lineBreak: false });
      }
      const inner = item.tokens.filter((k) => k.type !== "checkbox");
      this.renderBlocks(inner, x + (item.task ? 17 : indent), width - (item.task ? 17 : indent), { tight: true, depth: depth + 1 });
      this.y += 1.6;
    });
    this.y += depth === 0 ? 4 : 0;
  }

  codeBlock(tok, x, width) {
    const lang = (tok.lang || "text").toLowerCase();
    const label = CODE_LABELS[lang] ?? lang.toUpperCase();
    const isOut = lang === "text";
    const size = 7.7, lh = 11, pad = 7;
    const cw = this.w("Mono", size, "0");
    const maxChars = Math.floor((width - pad * 2 - 2) / cw);
    const rows = [];
    tok.text.replace(/\n+$/, "").split("\n").forEach((ln) => {
      ln = ln.replace(/\t/g, "    ");
      if (!ln.length) { rows.push({ t: "", cont: false }); return; }
      for (let i = 0; i < ln.length; i += maxChars) rows.push({ t: ln.slice(i, i + maxChars), cont: i > 0 });
    });
    const isCmd = lang === "bash" || lang === "powershell";
    const items = [{
      h: 15, draw: (px, py) => {
        this.doc.font("Sans-Bold").fontSize(6.6).fillColor(isOut ? T.muted : T.blue).text(label, px, py + 2, { lineBreak: false, characterSpacing: 0.7 });
      },
    }];
    rows.forEach((r) => items.push({
      h: lh, draw: (px, py) => {
        const d = this.doc;
        if (isCmd && !r.cont && !r.t.trim().startsWith("#")) {
          const m = r.t.match(/^(\s*)(\S+)(.*)$/);
          if (m) {
            const lead = this.w("Mono", size, m[1]);
            const first = this.w("Mono-Bold", size, m[2]);
            d.font("Mono-Bold").fontSize(size).fillColor(T.blue).text(m[2], px + lead, py + 1, { lineBreak: false });
            d.font("Mono").fontSize(size).fillColor(T.ink).text(m[3], px + lead + first, py + 1, { lineBreak: false });
            return;
          }
        }
        const col = r.t.trim().startsWith("#") && isCmd ? "#4d7c0f" : isOut ? "#374151" : T.ink;
        d.font("Mono").fontSize(size).fillColor(col).text(r.t, px, py + 1, { lineBreak: false });
      },
    }));
    this.boxed(items, { x, width, pad, bg: isOut ? "#fafafa" : T.codeBg, border: isOut ? T.line : null, dash: isOut ? [3, 2] : 0, bar: isOut ? null : T.blue, after: 9 });
  }

  blockquote(tok, x, width) {
    let style = null, labelRun = null;
    const paras = tok.tokens.filter((t) => t.type === "paragraph" || t.type === "text");
    const first = paras[0]?.tokens ?? [];
    if (first[0]?.type === "strong") {
      const raw = plain(first[0].tokens).trim();
      const key = raw.replace(/:$/, "").toUpperCase();
      if (CALLOUTS[key]) { style = CALLOUTS[key]; labelRun = { text: key, bold: true, color: style.c }; }
      else if (/:$/.test(raw)) { style = CALLOUTS.EXAMPLE; labelRun = { text: raw.replace(/:$/, "").toUpperCase(), bold: true, color: style.c }; }
    }
    style = style ?? { c: T.muted, bg: "#f9fafb" };
    const inner = width - 12 - 3;
    const items = [];
    paras.forEach((p, i) => {
      let kids = p.tokens ?? [];
      let runs;
      if (i === 0 && labelRun) { runs = [labelRun, { text: "  " }, ...this.inline(kids.slice(1))]; if (runs[2]?.text) runs[2].text = runs[2].text.replace(/^\s+/, ""); }
      else runs = this.inline(kids);
      const lines = this.layout(runs, inner, 9.2);
      lines.forEach((ln) => items.push({ h: 13.6, draw: (px, py) => this.drawLine(ln, px, py, 13.6, { width: inner }) }));
      if (i < paras.length - 1) items.push({ h: 4 });
    });
    this.boxed(items, { x, width, pad: 6, bg: style.bg, bar: style.c, after: 9, radius: 3 });
  }

  table(tok, x, width) {
    const size = 8.3, lh = 11.4, padX = 5, padY = 3.6;
    const head = tok.header.map((c) => this.inline(c.tokens, { bold: true, color: T.white }));
    const body = tok.rows.map((r) => r.map((c) => this.inline(c.tokens)));
    const n = head.length;
    const all = [head, ...body];
    const minW = Array(n).fill(0), natW = Array(n).fill(0);
    all.forEach((row, ri) => row.forEach((runs, ci) => {
      let nat = 0, mn = 0;
      for (const r of runs) {
        if (r.br) continue;
        const font = this.fontFor(r), sz = r.code ? size * 0.9 : size;
        nat += this.w(font, sz, String(r.text));
        for (const wd of String(r.text).split(/\s+/)) mn = Math.max(mn, this.w(font, sz, wd));
      }
      minW[ci] = Math.max(minW[ci], Math.min(mn, 120) + padX * 2);
      natW[ci] = Math.max(natW[ci], nat + padX * 2 + 2);
    }));
    let colW;
    const sumMin = minW.reduce((a, b) => a + b, 0);
    if (sumMin >= width) colW = minW.map((m) => (m * width) / sumMin);
    else {
      const rem = width - sumMin;
      const extra = natW.map((nw, i) => Math.max(0, nw - minW[i]));
      const sumEx = extra.reduce((a, b) => a + b, 0);
      if (sumEx <= rem) { colW = minW.map((m, i) => m + extra[i] + (sumEx ? ((rem - sumEx) * extra[i]) / sumEx : (rem - sumEx) / n)); }
      else colW = minW.map((m, i) => m + (extra[i] * rem) / sumEx);
    }
    const layRow = (row) => row.map((runs, ci) => this.layout(runs, colW[ci] - padX * 2, size));
    const rowH = (cells) => Math.max(...cells.map((l) => l.length)) * lh + padY * 2;
    const hCells = layRow(head), hH = rowH(hCells);
    const rows = body.map((r) => { const c = layRow(r); return { c, h: rowH(c) }; });
    const d = this.doc;
    const drawRow = (cells, h, bg, hdr) => {
      d.save().rect(x, this.y, width, h).fill(bg).restore();
      let cx = x;
      cells.forEach((lines, ci) => {
        lines.forEach((ln, li) => this.drawLine(ln, cx + padX, this.y + padY + li * lh, lh, { width: colW[ci] - padX * 2, color: hdr ? T.white : undefined }));
        cx += colW[ci];
      });
      d.save().rect(x, this.y, width, h).lineWidth(0.4).strokeColor(T.line).stroke();
      let vx = x; for (let ci = 0; ci < n - 1; ci++) { vx += colW[ci]; d.moveTo(vx, this.y).lineTo(vx, this.y + h).lineWidth(0.4).strokeColor(T.line).stroke(); }
      d.restore();
      this.y += h;
    };
    this.ensure(hH + (rows[0]?.h ?? 0) + 4);
    drawRow(hCells, hH, T.navy, true);
    rows.forEach((r, i) => {
      if (this.y + r.h > this.bottom) { this.newPage(); drawRow(hCells, hH, T.navy, true); }
      drawRow(r.c, r.h, i % 2 ? T.zebra : T.white, false);
    });
    this.y += 9;
  }

  image(tok) {
    const d = this.doc;
    const file = path.resolve(MD_DIR, decodeURI(tok.href));
    if (!fs.existsSync(file)) throw new Error(`Missing image: ${tok.href}`);
    const svg = fs.readFileSync(file, "utf8");
    const sw = Number(svg.match(/<svg[^>]*\swidth="([\d.]+)"/)[1]), sh = Number(svg.match(/<svg[^>]*\sheight="([\d.]+)"/)[1]);
    let tw = CW - 12, th = (sh * tw) / sw;
    const maxH = 340;
    if (th > maxH) { th = maxH; tw = (sw * th) / sh; }
    const capLines = this.layout([{ text: tok.text, italic: true, color: T.muted }], CW - 20, 8.6);
    const need = th + 14 + capLines.length * 12 + 14;
    this.ensure(need);
    const bx = M.left + (CW - tw) / 2;
    d.save().roundedRect(M.left, this.y, CW, th + 12, 4).lineWidth(0.6).strokeColor(T.line).stroke().restore();
    SVGtoPDF(d, svg, bx, this.y + 6, {
      width: tw, height: th, preserveAspectRatio: "xMidYMid meet", assumePt: true,
      fontCallback: (family, bold) => (bold ? "Wide-Bold" : "Wide"),
    });
    this.y += th + 12 + 4;
    this.flow(capLines, M.left + 10, CW - 20, { size: 8.6, lh: 12, align: "center", width: CW - 20 });
    this.y += 8;
  }

  // ------------------------------------------------ cover, TOC, header/footer
  cover() {
    const d = this.doc;
    this.chapter = "";
    d.addPage();
    d.rect(0, 0, PAGE.w, 520).fill(T.navy);
    d.save().fillOpacity(0.07).fillColor("#ffffff");
    d.circle(470, 120, 90).fill(); d.circle(380, 150, 70).fill(); d.circle(540, 170, 60).fill(); d.roundedRect(330, 130, 280, 90, 45).fill();
    d.restore();
    d.rect(54, 92, 64, 5).fill(T.amber);
    d.font("Sans-Bold").fontSize(11).fillColor("#93c5fd").text("COMPLETE 16-WEEK STUDY BOOK", 54, 112, { lineBreak: false, characterSpacing: 2 });
    d.font("Sans-Bold").fontSize(38).fillColor("#ffffff").text("AWS Cloud Engineer", 54, 150, { lineBreak: false });
    d.font("Sans-Bold").fontSize(38).fillColor(T.amber).text("+ DevOps Engineer", 54, 196, { lineBreak: false });
    d.font("Sans").fontSize(15).fillColor("#cbd5e1").text("From Linux beginner to job-ready: 112 daily lessons,", 54, 262, { lineBreak: false });
    d.font("Sans").fontSize(15).fillColor("#cbd5e1").text("hands-on labs, portfolio projects and interview prep.", 54, 282, { lineBreak: false });
    // terminal motif
    d.roundedRect(54, 340, 330, 128, 8).fill("#0f2a4d");
    d.circle(70, 354, 3.5).fill("#ef4444"); d.circle(82, 354, 3.5).fill("#f59e0b"); d.circle(94, 354, 3.5).fill("#22c55e");
    const term = [["student@ubuntu:~$ ", "lsb_release -ds"], ["", "Ubuntu 24.04 LTS"], ["student@ubuntu:~$ ", "aws s3 ls"], ["", "2026-01-01 my-first-bucket"], ["student@ubuntu:~$ ", "terraform apply"]];
    term.forEach(([p, c], i) => {
      const yy = 372 + i * 17;
      d.font("Mono").fontSize(8.6).fillColor("#4ade80").text(p, 68, yy, { lineBreak: false });
      d.font("Mono").fontSize(8.6).fillColor(p ? "#e2e8f0" : "#94a3b8").text(c, 68 + (p ? d.widthOfString(p) : 0), yy, { lineBreak: false });
    });
    // white lower half
    const facts = [["112", "daily lessons"], ["16", "weeks"], ["3", "portfolio projects"], ["$0", "free resources only"]];
    facts.forEach(([n, l], i) => {
      const fx = 54 + i * 128;
      d.font("Sans-Bold").fontSize(26).fillColor(T.navy).text(n, fx, 566, { lineBreak: false });
      d.font("Sans").fontSize(9.5).fillColor(T.muted).text(l, fx, 600, { lineBreak: false });
    });
    d.moveTo(54, 636).lineTo(PAGE.w - 54, 636).lineWidth(0.8).strokeColor(T.line).stroke();
    const info = [["Learner setup", "Windows 11  |  Ubuntu 24.04 LTS on WSL 2  |  Visual Studio Code"], ["Daily schedule", "1 hour: 15 min concepts, 20 min tutorial, 20 min practice, 5 min revision"], ["This edition", EDITION], ["Safety", "AWS labs are cost-labelled and end with cleanup. Never share access keys."]];
    info.forEach(([k, v], i) => {
      d.font("Sans-Bold").fontSize(9).fillColor(T.blue).text(k.toUpperCase(), 54, 652 + i * 24, { lineBreak: false, characterSpacing: 0.8 });
      d.font("Sans").fontSize(9.6).fillColor(T.ink).text(v, 160, 651 + i * 24, { lineBreak: false });
    });
  }

  toc() {
    const d = this.doc;
    this.chapter = "Table of Contents";
    this.newPage();
    d.rect(M.left, this.y, 46, 4).fill(T.amber); this.y += 14;
    d.font("Sans-Bold").fontSize(25).fillColor(T.navy).text("Table of Contents", M.left, this.y, { lineBreak: false });
    this.y += 38;
    for (const e of tocEntries) {
      const h1 = e.level === 1;
      const size = h1 ? 10.6 : 9.2, lh = h1 ? 15 : 12.8;
      this.ensure(lh + (h1 ? 8 : 0));
      if (h1) this.y += 8;
      const x = M.left + (h1 ? 0 : 16);
      const font = h1 ? "Sans-Bold" : "Sans";
      const page = String(this.pageMap.get(e.dest) ?? 0);
      const pw = this.w("Sans", size, page);
      const maxTitleW = CW - (h1 ? 0 : 16) - pw - 26;
      let title = e.title;
      while (this.w(font, size, title) > maxTitleW && title.length > 4) title = title.slice(0, -2);
      if (title !== e.title) title = title.trimEnd() + "...";
      d.font(font).fontSize(size).fillColor(h1 ? T.navy : T.ink).text(title, x, this.y, { lineBreak: false });
      const tw = this.w(font, size, title);
      // dot leader
      d.font("Sans").fontSize(size).fillColor("#9ca3af");
      const dotW = this.w("Sans", size, " .");
      const avail = M.left + CW - pw - 4 - (x + tw + 6);
      const count = Math.max(0, Math.floor(avail / dotW));
      if (count > 0) d.text(" .".repeat(count), x + tw + 3, this.y, { lineBreak: false });
      d.font(h1 ? "Sans-Bold" : "Sans").fontSize(size).fillColor(T.ink).text(page, M.left + CW - pw, this.y, { lineBreak: false });
      d.goTo(M.left, this.y - 1, CW, lh, e.dest);
      this.y += lh;
    }
  }

  decorate() {
    const d = this.doc;
    const range = d.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      if (i === 0) continue;
      d.switchToPage(i);
      d.font("Sans").fontSize(8).fillColor(T.muted);
      d.text(BOOK_TITLE, M.left, 30, { lineBreak: false });
      const ch = this.pageChapter[i] || "";
      const short = ch.length > 62 ? ch.slice(0, 60) + "..." : ch;
      d.text(short, M.left + CW - this.w("Sans", 8, short), 30, { lineBreak: false });
      d.moveTo(M.left, 44).lineTo(M.left + CW, 44).lineWidth(0.5).strokeColor(T.line).stroke();
      d.moveTo(M.left, PAGE.h - 44).lineTo(M.left + CW, PAGE.h - 44).lineWidth(0.5).strokeColor(T.line).stroke();
      d.font("Sans").fontSize(8).fillColor(T.muted).text(EDITION, M.left, PAGE.h - 36, { lineBreak: false });
      const pn = `Page ${i + 1} of ${range.count}`;
      d.font("Sans-Bold").fontSize(8).fillColor(T.navy).text(pn, M.left + CW - this.w("Sans-Bold", 8, pn), PAGE.h - 36, { lineBreak: false });
    }
  }

  async finish() {
    this.decorate();
    this.doc.end();
    await new Promise((res, rej) => { this.stream.on("finish", res); this.stream.on("error", rej); });
  }
}

async function build(pageMap, outPath) {
  const b = new Book(pageMap, outPath);
  b.cover();
  b.toc();
  for (const blk of blocks) b.renderBlocks(blk.tokens, M.left, CW);
  const pages = new Map(b.headings.map((h) => [h.dest, h.page]));
  const count = b.pageNo;
  await b.finish();
  return { pages, count };
}

fs.mkdirSync(PDF_DIR, { recursive: true });
const pass1 = await build(new Map(), TMP);
const pass2 = await build(pass1.pages, OUT);
fs.rmSync(TMP, { force: true });
// pass 2 must have identical pagination to pass 1 (the TOC occupies the same number of pages)
let mismatches = 0;
for (const [k, v] of pass1.pages) if (pass2.pages.get(k) !== v) mismatches++;
if (mismatches || pass1.count !== pass2.count) throw new Error(`Pagination changed between passes (${mismatches} headings)`);

// Combined, editable Markdown source of the whole book.
const combined = sources.map((s) => s.text.replace(/\]\(\.\.\/diagrams\//g, "](diagrams/")).join("\n\n\n");
fs.writeFileSync(path.join(ROOT, "AWS-DevOps-Study-Book.md"), combined);
console.log(`PDF written: ${path.relative(process.cwd(), OUT)} (${pass2.count} pages, ${tocEntries.length} TOC entries)`);
