// Generates the SVG diagrams used in the book (PDF + web reader share these files).
// Run: node make-diagrams.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "diagrams");
mkdirSync(out, { recursive: true });

const C = {
  navy: "#1e3a5f", blue: "#2563eb", sky: "#dbeafe", skyD: "#93c5fd",
  amber: "#f59e0b", amberL: "#fef3c7", green: "#16a34a", greenL: "#dcfce7",
  red: "#dc2626", redL: "#fee2e2", gray: "#6b7280", grayL: "#f3f4f6", grayM: "#d1d5db",
  purple: "#7c3aed", purpleL: "#ede9fe", white: "#ffffff", ink: "#111827",
};
const FONT = "DejaVu Sans, Verdana, Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const rect = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 6}" fill="${o.fill ?? C.white}" stroke="${o.stroke ?? "none"}" stroke-width="${o.sw ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const text = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${o.size ?? 11}" font-weight="${o.bold ? "bold" : "normal"}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? "start"}">${esc(s)}</text>`;
const line = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke ?? C.gray}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
// arrow from (x1,y1) to (x2,y2) with a filled triangular head at the end
const arrow = (x1, y1, x2, y2, o = {}) => {
  const col = o.stroke ?? C.gray;
  const a = Math.atan2(y2 - y1, x2 - x1), L = 9, W = 4.5;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  const p1 = [bx + W * Math.sin(a), by - W * Math.cos(a)], p2 = [bx - W * Math.sin(a), by + W * Math.cos(a)];
  return line(x1, y1, bx, by, { stroke: col, sw: o.sw ?? 1.8, dash: o.dash }) +
    `<polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${col}"/>`;
};
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0, 0, w, h, { fill: C.white, rx: 0 })}${body}</svg>\n`;
const save = (name, w, h, body) => { writeFileSync(join(out, name), svg(w, h, body)); console.log("wrote", name); };

// ---------------------------------------------------------------- 1. Service models
{
  const layers = ["Applications", "Data", "Runtime", "Middleware", "Operating system", "Virtualization", "Servers", "Storage", "Networking"];
  const cols = [
    { name: "On-premises", you: 9, ex: "Your own server room" },
    { name: "IaaS", you: 5, ex: "Amazon EC2" },
    { name: "PaaS", you: 2, ex: "AWS Elastic Beanstalk" },
    { name: "SaaS", you: 0, ex: "Gmail, Microsoft 365" },
  ];
  const x0 = 20, lw = 140, cw = 125, top = 50, rh = 28;
  let b = text(350, 24, "Who manages what? (blue = you, orange = the provider)", { size: 13, bold: true, anchor: "middle", fill: C.navy });
  cols.forEach((c, i) => {
    const cx = x0 + lw + i * cw;
    b += text(cx + cw / 2 - 2, top - 8, c.name, { bold: true, anchor: "middle", size: 12, fill: C.navy });
    layers.forEach((l, r) => {
      const mine = r < c.you;
      b += rect(cx, top + r * rh, cw - 4, rh - 3, { fill: mine ? C.sky : C.amberL, stroke: mine ? C.skyD : C.amber, rx: 4 });
      b += text(cx + (cw - 4) / 2, top + r * rh + 17, mine ? "You manage" : "Provider", { anchor: "middle", size: 9.5, fill: mine ? C.navy : "#92400e" });
    });
    b += text(cx + (cw - 4) / 2, top + layers.length * rh + 16, c.ex, { anchor: "middle", size: 9.5, fill: C.gray });
  });
  layers.forEach((l, r) => { b += text(x0 + lw - 10, top + r * rh + 17, l, { anchor: "end", size: 11 }); });
  save("01-service-models.svg", 700, top + layers.length * rh + 34, b);
}

// ---------------------------------------------------------------- 2. Shared responsibility
{
  const chip = (x, y, w, s, fill, stroke) => rect(x, y, w, 26, { fill, stroke, rx: 13 }) + text(x + w / 2, y + 17, s, { size: 10, anchor: "middle" });
  let b = "";
  b += rect(20, 16, 660, 130, { fill: C.sky, stroke: C.blue, rx: 10 });
  b += text(40, 40, "CUSTOMER (you): security IN the cloud", { bold: true, size: 13, fill: C.navy });
  b += chip(40, 56, 150, "Your data", C.white, C.skyD) + chip(200, 56, 220, "IAM users, roles and permissions", C.white, C.skyD) + chip(430, 56, 230, "Your application code", C.white, C.skyD);
  b += chip(40, 90, 250, "Guest OS patching (e.g. on EC2)", C.white, C.skyD) + chip(300, 90, 190, "Security group rules", C.white, C.skyD) + chip(500, 90, 160, "Encryption choices", C.white, C.skyD);
  b += text(40, 133, "What you must do depends on the service: more control (EC2) = more responsibility.", { size: 9.5, fill: C.gray });
  b += rect(20, 164, 660, 130, { fill: C.amberL, stroke: C.amber, rx: 10 });
  b += text(40, 188, "AWS: security OF the cloud", { bold: true, size: 13, fill: "#92400e" });
  b += chip(40, 204, 210, "Physical data centers", C.white, C.amber) + chip(260, 204, 160, "Server hardware", C.white, C.amber) + chip(430, 204, 230, "Global network infrastructure", C.white, C.amber);
  b += chip(40, 238, 200, "Virtualization layer", C.white, C.amber) + chip(250, 238, 410, "Software of managed services (e.g. S3, RDS engine hosts)", C.white, C.amber);
  b += text(40, 281, "Based on the AWS Shared Responsibility Model.", { size: 9.5, fill: C.gray });
  save("02-shared-responsibility.svg", 700, 310, b);
}

// ---------------------------------------------------------------- 3. Windows + WSL 2 architecture
{
  let b = "";
  b += rect(14, 14, 672, 330, { fill: C.grayL, stroke: C.gray, rx: 12 });
  b += text(30, 38, "Windows 11 (host)", { bold: true, size: 13, fill: C.navy });
  // Windows apps
  b += rect(30, 56, 210, 270, { fill: C.white, stroke: C.grayM });
  b += text(135, 78, "Windows programs", { bold: true, anchor: "middle", fill: C.navy });
  b += rect(46, 92, 178, 56, { fill: C.sky, stroke: C.skyD }) + text(135, 116, "Visual Studio Code", { anchor: "middle", bold: true }) + text(135, 134, "(the editor window)", { anchor: "middle", size: 9.5, fill: C.gray });
  b += rect(46, 160, 178, 56, { fill: C.sky, stroke: C.skyD }) + text(135, 184, "Windows Terminal", { anchor: "middle", bold: true }) + text(135, 202, "(opens Ubuntu tab)", { anchor: "middle", size: 9.5, fill: C.gray });
  b += rect(46, 228, 178, 80, { fill: C.sky, stroke: C.skyD }) + text(135, 252, "Windows files", { anchor: "middle", bold: true }) + text(135, 270, "C:\\Users\\you\\...", { anchor: "middle", size: 9.5, fill: C.gray }) + text(135, 288, "Browser, Explorer", { anchor: "middle", size: 9.5, fill: C.gray });
  // WSL
  b += rect(300, 56, 370, 270, { fill: C.white, stroke: C.green, sw: 2, dash: "6 4" });
  b += text(485, 78, "WSL 2 (lightweight virtual machine)", { bold: true, anchor: "middle", fill: "#166534" });
  b += rect(316, 90, 338, 40, { fill: C.greenL, stroke: C.green }) + text(485, 115, "Real Linux kernel (managed by Windows)", { anchor: "middle", bold: true });
  b += rect(316, 140, 338, 112, { fill: C.purpleL, stroke: C.purple }) + text(485, 162, "Ubuntu 24.04 LTS", { anchor: "middle", bold: true, size: 12, fill: "#5b21b6" });
  b += text(485, 184, "bash shell   |   apt   |   systemd", { anchor: "middle", size: 10 });
  b += text(485, 202, "Your projects live here:", { anchor: "middle", size: 10, fill: C.gray });
  b += text(485, 220, "/home/<your-user>/", { anchor: "middle", size: 11, bold: true });
  b += text(485, 238, "(fast, Linux-native files)", { anchor: "middle", size: 9.5, fill: C.gray });
  b += rect(316, 262, 338, 50, { fill: C.sky, stroke: C.skyD }) + text(485, 283, "VS Code Server", { anchor: "middle", bold: true }) + text(485, 300, "(installed automatically by the WSL extension)", { anchor: "middle", size: 9.5, fill: C.gray });
  // arrows
  b += arrow(224, 120, 316, 281, { stroke: C.blue }) + text(262, 190, "Remote - WSL", { size: 9.5, fill: C.blue });
  b += arrow(224, 188, 316, 188, { stroke: C.purple }) + text(270, 181, "bash", { size: 9.5, fill: C.purple, anchor: "middle" });
  b += arrow(316, 232, 224, 262, { stroke: C.gray, dash: "4 3" }) + text(266, 258, "/mnt/c", { size: 9.5, fill: C.gray, anchor: "middle" });
  save("03-wsl-architecture.svg", 700, 358, b);
}

// ---------------------------------------------------------------- 4. Linux layers
{
  let b = text(350, 24, "How a Linux system is layered", { size: 13, bold: true, anchor: "middle", fill: C.navy });
  const layers = [
    ["You (the user)", "type commands, click, write scripts", C.grayL, C.grayM],
    ["Applications and tools", "bash, python, nginx, docker, git, apt", C.sky, C.skyD],
    ["Shell and system libraries", "the shell reads your commands; libraries help programs talk to the kernel", C.purpleL, "#c4b5fd"],
    ["Linux kernel", "manages processes, memory, files, devices and networking", C.greenL, "#86efac"],
    ["Hardware", "CPU, RAM, disk, network card (in the cloud: provided by the provider)", C.amberL, "#fcd34d"],
  ];
  layers.forEach((l, i) => {
    const y = 40 + i * 56;
    b += rect(150, y, 400, 46, { fill: l[2], stroke: l[3] });
    b += text(350, y + 20, l[0], { anchor: "middle", bold: true, size: 12 });
    b += text(350, y + 36, l[1], { anchor: "middle", size: 9.2, fill: C.gray });
  });
  b += arrow(110, 210, 110, 70, { stroke: C.blue }) + text(104, 140, "request", { size: 9.5, fill: C.blue, anchor: "end" });
  b += arrow(590, 70, 590, 210, { stroke: C.green }) + text(598, 140, "result", { size: 9.5, fill: "#166534" });
  b += rect(150, 322, 400, 40, { fill: C.white, stroke: C.navy, dash: "5 3" });
  b += text(350, 340, "Ubuntu = Linux kernel + GNU tools + apt packages + defaults", { anchor: "middle", size: 10.5, bold: true, fill: C.navy });
  b += text(350, 355, "maintained and supported by Canonical", { anchor: "middle", size: 9.5, fill: C.gray });
  save("04-linux-layers.svg", 700, 376, b);
}

// ---------------------------------------------------------------- 5. Capacity: traditional vs cloud
{
  const demand = (t) => 38 + 30 * Math.sin(t / 22) + 14 * Math.sin(t / 7 + 1) + (t > 150 && t < 200 ? 24 : 0);
  const mk = (ox, oy, title, cloud) => {
    const W = 290, H = 150;
    let s = text(ox + W / 2, oy - 12, title, { bold: true, anchor: "middle", size: 12, fill: C.navy });
    s += rect(ox, oy, W, H, { fill: C.white, stroke: C.grayM, rx: 2 });
    const pts = [];
    for (let t = 0; t <= W; t += 5) pts.push([ox + t, oy + H - demand(t) * 1.25]);
    if (cloud) {
      const step = [];
      for (let t = 0; t < W; t += 29) {
        const mx = Math.max(...Array.from({ length: 30 }, (_, k) => demand(Math.min(W, t + k))));
        const y = oy + H - Math.ceil((mx * 1.25 + 4) / 12) * 12;
        step.push(`${ox + t},${y}`, `${ox + Math.min(W, t + 29)},${y}`);
      }
      s += `<polyline points="${step.join(" ")}" fill="none" stroke="${C.green}" stroke-width="2.5"/>`;
    } else {
      const y = oy + H - 100 * 1.25 + 14;
      s += line(ox, y, ox + W, y, { stroke: C.red, sw: 2.5 });
      s += text(ox + 6, y - 5, "Fixed capacity (bought in advance)", { size: 9.5, fill: C.red });
      s += rect(ox + 120, oy + H - 38 * 1.25 - 10, 60, 14, { fill: C.redL, rx: 3 }) + text(ox + 150, oy + H - 38 * 1.25 + 1, "wasted", { size: 9, anchor: "middle", fill: C.red });
      s += rect(ox + 186, y + 3, 76, 14, { fill: C.redL, rx: 3 }) + text(ox + 224, y + 14, "too small!", { size: 9, anchor: "middle", fill: C.red });
    }
    s += `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${C.blue}" stroke-width="2"/>`;
    s += text(ox + 4, oy + H + 14, "time", { size: 9.5, fill: C.gray });
    s += text(ox - 6, oy + 10, "load", { size: 9.5, fill: C.gray, anchor: "end" });
    if (cloud) s += text(ox + 6, oy + 14, "Cloud capacity follows demand", { size: 9.5, fill: "#166534" });
    return s;
  };
  let b = mk(50, 46, "Traditional data center", false) + mk(380, 46, "Cloud (elastic)", true);
  b += line(60, 232, 90, 232, { stroke: C.blue, sw: 2 }) + text(96, 236, "Demand (users / traffic)", { size: 10 });
  b += line(260, 232, 290, 232, { stroke: C.red, sw: 2.5 }) + text(296, 236, "Fixed capacity", { size: 10 });
  b += line(420, 232, 450, 232, { stroke: C.green, sw: 2.5 }) + text(456, 236, "Cloud capacity", { size: 10 });
  save("05-capacity-traditional-vs-cloud.svg", 700, 250, b);
}

// ---------------------------------------------------------------- 6. Safe lab loop
{
  const steps = [
    ["1. Plan", "What will I create?\nWhat could cost money?", C.sky, C.skyD],
    ["2. Create", "Use Free Tier /\nsmallest size", C.greenL, "#86efac"],
    ["3. Verify", "Does it work?\nTake notes", C.purpleL, "#c4b5fd"],
    ["4. Clean up", "Delete / terminate\neverything created", C.amberL, "#fcd34d"],
    ["5. Check bill", "Billing console:\nanything left over?", C.redL, "#fca5a5"],
  ];
  let b = text(350, 24, "The safe lab loop: use it for every AWS lab in this book", { bold: true, size: 13, anchor: "middle", fill: C.navy });
  steps.forEach((s, i) => {
    const x = 20 + i * 134;
    b += rect(x, 44, 118, 84, { fill: s[2], stroke: s[3] });
    b += text(x + 59, 66, s[0], { bold: true, anchor: "middle", size: 12 });
    s[1].split("\n").forEach((t, k) => { b += text(x + 59, 88 + k * 15, t, { anchor: "middle", size: 9.5, fill: "#374151" }); });
    if (i < steps.length - 1) b += arrow(x + 120, 86, x + 132, 86, { stroke: C.gray });
  });
  b += line(79, 130, 79, 150, { stroke: C.gray }) + line(79, 150, 631, 150, { stroke: C.gray }) + arrow(631, 150, 631, 131, { stroke: C.gray });
  b += text(355, 166, "Repeat for the next lab. Never leave resources running overnight unless the lab says it is free.", { anchor: "middle", size: 9.5, fill: C.gray });
  save("06-safe-lab-loop.svg", 700, 182, b);
}

// ---------------------------------------------------------------- 7. 16-week roadmap
{
  const wk = 38, x0 = 50, y0 = 70;
  let b = text(350, 24, "Your 16-week roadmap", { bold: true, size: 14, anchor: "middle", fill: C.navy });
  for (let w = 1; w <= 16; w++) {
    b += text(x0 + (w - 0.5) * wk, 52, String(w), { anchor: "middle", size: 10, fill: C.gray });
    b += line(x0 + w * wk - wk, 58, x0 + w * wk - wk, 300, { stroke: "#e5e7eb", sw: 1 });
  }
  b += line(x0 + 16 * wk, 58, x0 + 16 * wk, 300, { stroke: "#e5e7eb", sw: 1 });
  b += text(x0 - 8, 52, "Week", { anchor: "end", size: 9.5, fill: C.gray });
  const rows = [
    [1, 4, "Foundations", C.sky, C.skyD, "Linux, networking, Python, Git"],
    [5, 9, "AWS core", C.amberL, C.amber, "IAM, EC2, EBS, S3, VPC, RDS, Lambda"],
    [10, 13, "Automation and DevOps", C.greenL, "#86efac", "AWS CLI + Boto3, Docker, Terraform, CI/CD"],
    [14, 16, "Operate and prove", C.purpleL, "#c4b5fd", "Cloud ops, capstone, career"],
  ];
  rows.forEach((r, i) => {
    const y = y0 + i * 62, x = x0 + (r[0] - 1) * wk, w = (r[1] - r[0] + 1) * wk;
    b += rect(x + 2, y, w - 4, 34, { fill: r[3], stroke: r[4] });
    b += text(x + w / 2, y + 21, r[2], { anchor: "middle", bold: true, size: 11 });
    const label = `Weeks ${r[0]}-${r[1]}: ${r[5]}`;
    if (r[0] < 10) b += text(x + w + 8, y + 21, label, { size: 9.5, fill: C.gray });
    else b += text(x - 8, y + 21, label, { size: 9.5, fill: C.gray, anchor: "end" });
  });
  const note = [
    "Days 1-112: one hour per day (15 min concepts, 20 min tutorial, 20 min practice, 5 min revision).",
    "Projects: S3 static website (Week 8), Terraform automation (Week 12), Dockerized app + CI/CD (Weeks 11-13).",
  ];
  note.forEach((n, i) => { b += text(350, 326 + i * 16, n, { anchor: "middle", size: 9.5, fill: C.gray }); });
  save("07-roadmap.svg", 700, 372, b);
}
