// Integration features: local learner data, study reader, assessments and downloads.
const STORAGE_KEY = "aws-study-hub.progress.v2";
let storageIssue = "";
let lastSavedRaw = null;
let recoveryRaw = null;
const RECOVERY_PREFIX = STORAGE_KEY + ".recovery.";
function emptyProgress() { return {version:2, days:{}, attempts:[], activityDates:[]}; }
function isRecord(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}
function validQuizId(id) {
  return typeof id === "string" && /^(day|week)-[1-9]\d{0,2}$/.test(id) &&
    (id.startsWith("day-") ? Number(id.slice(4)) <= 112 : Number(id.slice(5)) <= 16);
}
// Import validation is deliberately strict: never silently discard fields or attempts.
function safeProgress(value) {
  if (!isRecord(value) || value.version !== 2 || !isRecord(value.days) || !Array.isArray(value.attempts))
    throw new Error("Unsupported backup format. Select a Study Hub version 2 JSON backup.");
  const result = emptyProgress();
  for (const [key, data] of Object.entries(value.days)) {
    if (!/^[1-9]\d{0,2}$/.test(key) || Number(key)>112 || !isRecord(data) ||
        !["not-started","in-progress","completed"].includes(data.status) ||
        !Number.isInteger(data.minutes) || data.minutes<0 || data.minutes>100000 ||
        typeof data.lab!=="boolean" || typeof data.notes!=="string" || data.notes.length>20000 ||
        !(data.date==="" || validDate(data.date)))
      throw new Error("Invalid study record for day " + key + ".");
    result.days[key]={status:data.status,minutes:data.minutes,lab:data.lab,notes:data.notes,date:data.date};
  }
  const dates=value.activityDates===undefined?[]:value.activityDates;
  if (!Array.isArray(dates) || !dates.every(validDate)) throw new Error("Invalid activity dates.");
  result.activityDates=[...new Set(dates)];
  for (const a of value.attempts) {
    if (!isRecord(a) || !validQuizId(a.id) || a.total!==quizQuestions(a.id).length ||
        !Number.isInteger(a.score) || a.score<0 || a.score>a.total || !validDate(a.date))
      throw new Error("Invalid quiz attempt in backup.");
    result.attempts.push({id:a.id,score:a.score,total:a.total,date:a.date});
  }
  return result;
}
function readProgress() {
  try {
    lastSavedRaw = localStorage.getItem(STORAGE_KEY);
    if (lastSavedRaw !== null) {
      try { return safeProgress(JSON.parse(lastSavedRaw)); }
      catch {
        recoveryRaw = lastSavedRaw;
        storageIssue = "Saved progress is unreadable or invalid. It has not been overwritten. Copy the original data from Backup and restore, then restore a valid backup.";
        return emptyProgress();
      }
    }
    const legacy = JSON.parse(localStorage.getItem("studybook.progress.v1") || "{}");
    const result = emptyProgress();
    for (const [key, data] of Object.entries(legacy)) {
      const d = Number(key);
      if (Number.isInteger(d) && d>=1 && d<=112 && data?.done===true) result.days[d]={status:"completed",minutes:0,lab:false,notes:"",date:validDate(data.date)?data.date:""};
    }
    return result;
  } catch {
    storageIssue = "Browser storage unavailable. Export a backup before closing.";
    return emptyProgress();
  }
}
let progress = readProgress();
let activeQuiz = null;
function isoDay() {
  const d=new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
function dayRecord(day) { return progress.days[day] || {status:"not-started",minutes:0,lab:false,notes:"",date:""}; }
function saveProgress() {
  try {
    if (recoveryRaw !== null) throw new Error("Original saved data is protected. Restore a valid backup before saving.");
    if (localStorage.getItem(STORAGE_KEY)!==lastSavedRaw) throw new Error("Progress changed in another tab. Export this session before reloading.");
    const raw=JSON.stringify(safeProgress(progress));
    localStorage.setItem(STORAGE_KEY,raw);
    lastSavedRaw=raw;
    storageIssue="";
  } catch(e) { storageIssue=(e.message || "Could not save to browser storage.")+" Export a backup before closing."; }
  const warning=document.getElementById("storage-warning");
  if(warning) warning.textContent=storageIssue;
  return !storageIssue;
}
// Restore only after explicit confirmation and a verified copy of the old data.
// A failed write leaves the current in-memory record unchanged.
function restoreProgress(candidate) {
  const valid=safeProgress(candidate);
  const oldRaw=localStorage.getItem(STORAGE_KEY);
  if (oldRaw!==lastSavedRaw) throw new Error("Progress changed in another tab. Export this session and reload before restoring.");
  const previous=JSON.stringify(progress);
  let key=RECOVERY_PREFIX+Date.now(), i=0;
  while(localStorage.getItem(key)!==null) key=RECOVERY_PREFIX+Date.now()+"-"+(++i);
  const snapshot=JSON.stringify({previousSession:previous,previousStored:oldRaw});
  localStorage.setItem(key,snapshot);
  if(localStorage.getItem(key)!==snapshot) throw new Error("Could not verify the recovery copy. No restore performed.");
  const raw=JSON.stringify(valid);
  localStorage.setItem(STORAGE_KEY,raw);
  lastSavedRaw=raw;
  progress=valid; recoveryRaw=null; storageIssue="";
}
function updateDay(day, patch) {
  if (!COURSE.content[day]) return;
  progress.days[day]={...dayRecord(day),...patch,date:isoDay()};
  if(patch.minutes>0 || patch.lab || patch.status==="completed") progress.activityDates=[...new Set([...progress.activityDates,isoDay()])];
  saveProgress();
}
function esc(s) { return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function statusLabel(day) {return {"not-started":"Not started","in-progress":"In progress","completed":"Completed"}[dayRecord(day).status] || "Not started";}
function totals() {
  const done=lessons.filter(l=>dayRecord(l.day).status==="completed").length;
  const completeWeeks=weeks.filter(w=>w.lessons.every((_,i)=>dayRecord((w.number-1)*7+i+1).status==="completed")).length;
  const minutes=Object.values(progress.days).reduce((s,d)=>s+d.minutes,0);
  const labs=Object.values(progress.days).filter(d=>d.lab).length;
  const activeDates=new Set([...progress.activityDates,...Object.values(progress.days).filter(d=>d.minutes>0||d.status==="completed"||d.lab).map(d=>d.date),...progress.attempts.map(a=>a.date)].filter(Boolean));
  const date=new Date(); let streak=0;
  function dateKey(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
  if(!activeDates.has(dateKey(date))) date.setDate(date.getDate()-1);
  while(activeDates.has(dateKey(date))){streak++;date.setDate(date.getDate()-1);}
  return {done,completeWeeks,minutes,labs,streak,pct:Math.round(done*100/112)};
}
function heading(title, copy="") {return `<section class="page-intro"><h1 class="page-title">${esc(title)}</h1>${copy?`<p class="page-description">${esc(copy)}</p>`:""}</section>`;}
function warning(){return `<p id="storage-warning" role="status" class="storage-warning">${esc(storageIssue)}</p>`;}
function progressSummary(){
  const t=totals();
  return `<section class="card summary"><h2>Your progress</h2><div class="ring" style="--pct:${t.pct}%"><div><strong>${t.pct}%</strong><span>complete</span></div></div>
  <dl class="metrics"><div><dt>Days</dt><dd>${t.done}/112</dd></div><div><dt>Weeks</dt><dd>${t.completeWeeks}/16</dd></div><div><dt>Hours</dt><dd>${(t.minutes/60).toFixed(1)}</dd></div><div><dt>Labs</dt><dd>${t.labs}</dd></div><div><dt>Streak</dt><dd>${t.streak}d</dd></div><div><dt>Quiz attempts</dt><dd>${progress.attempts.length}</dd></div></dl></section>`;
}
function renderOverview(){
  const next=lessons.find(l=>COURSE.content[l.day]&&dayRecord(l.day).status!=="completed");
  const cards=weeks.map(w=>{
    const days=Array.from({length:7},(_,i)=>(w.number-1)*7+i+1);
    const written=days.filter(d=>COURSE.content[d]).length;
    const complete=days.filter(d=>dayRecord(d).status==="completed").length;
    return `<button class="card week-card" data-open-week="${w.number}" type="button"><div class="card-top"><span class="tech-icon">${["☁","⌘","↔","Py","AWS","S3","λ","✓","EC2","CLI","▣","IaC","CI","Ops","◆","CV"][w.number-1]}</span><span class="pill">${written}/7 written</span></div><small>Week ${w.number} · Days ${days[0]}–${days[6]}</small><h3>${esc(w.title)}</h3><p>${esc(w.outcome)}</p><progress max="7" value="${complete}"></progress><span>${complete}/7 completed</span></button>`;
  }).join("");
  return `<section class="hero-panel integrated-hero"><div><p class="hero-eyebrow">AWS CLOUD + DEVOPS</p><h1 class="hero-title">Build real cloud skills.</h1><p class="hero-description">112 days · 16 weeks · one hour daily. Study, practise and review at your pace.</p>${next?`<button type="button" class="button-primary" data-study="${next.day}">Continue Day ${next.day} ${icons.arrow}</button><p class="next-title">${esc(next.title)}</p>`:`<p>All 112 lessons marked complete. Review your notes and assessments.</p>`}</div><div class="hero-art"><div class="hero-stat"><strong>${Object.keys(COURSE.content).length}/112</strong><span>written lessons available</span></div><div class="hero-stat"><strong>${weeks.filter(w=>w.lessons.every((_,i)=>COURSE.content[(w.number-1)*7+i+1])).length} / 16</strong><span>weeks fully authored</span></div></div></section>
  ${warning()}<div class="dashboard-layout"><section><div class="section-heading"><h2>Learning path</h2><button class="text-button" data-view="curriculum">All lessons ${icons.arrow}</button></div><div class="week-grid">${cards}</div></section><aside>${progressSummary()}<section class="card"><h2>Daily routine</h2><p>15 min concepts · 20 min reading · 20 min practice · 5 min review</p><p>Start locally. Check AWS costs before any cloud resource is created.</p><p><a href="index.html">About this learning platform</a></p><button class="text-button" data-view="resources">Free resources ${icons.arrow}</button></section></aside></div>`;
}
function renderLessonPanel(){
  const l=getLessonById(state.selectedLessonId), w=weeks[l.week-1], available=!!COURSE.content[l.day];
  return `<aside class="lesson-panel" aria-live="polite"><p class="lesson-panel-label">Day ${l.day} / Week ${l.week}</p><h3>${esc(l.title)}</h3><p class="lesson-panel-focus">${esc(l.focus)}</p><div class="outline-section"><h4>Weekly outcome</h4><p>${esc(w.outcome)}</p></div><div class="outline-section"><h4>Prerequisites</h4><p>${esc(w.prerequisites)}</p></div><div class="stage-boundary"><strong>${available?"Written · "+statusLabel(l.day):"Planned teaching material"}</strong><p>${available?"Open the full lesson, practice tasks and quiz.":"Full notes, lab and assessment still need authoring."}</p></div>${available?`<button class="button-primary" data-study="${l.day}">Open lesson ${icons.arrow}</button>`:""}${l.day<112?`<button class="panel-next" data-action="next-lesson">Next day ${icons.arrow}</button>`:""}</aside>`;
}
function studyView(){
  const l=getLessonById(state.selectedLessonId), d=dayRecord(l.day);
  if(!COURSE.content[l.day]) return heading(l.title,"Teaching material is planned.")+`<button class="toolbar-button" data-view="curriculum">Back to curriculum</button>`;
  return `<div class="reader-head"><button class="text-button" data-view="curriculum">← Curriculum</button><span class="pill">Day ${l.day} · Week ${l.week}</span></div>${heading(l.title,"Chapter "+COURSE.chapterOfDay[l.day]+" · 60-minute study session")}
  <div class="reader-layout"><article class="card article">${COURSE.content[l.day]}</article><aside class="reader-side"><section class="card"><h2>Study record</h2>${warning()}<label for="day-status">Lesson status</label><select class="control-select" id="day-status"><option value="not-started" ${d.status==="not-started"?"selected":""}>Not started</option><option value="in-progress" ${d.status==="in-progress"?"selected":""}>In progress</option><option value="completed" ${d.status==="completed"?"selected":""}>Completed</option></select><label for="day-minutes">Total study minutes for this day</label><input class="control-input" id="day-minutes" type="number" min="0" max="100000" step="1" value="${d.minutes}"><label class="check-label"><input type="checkbox" id="day-lab" ${d.lab?"checked":""}> Practical exercise verified</label><label for="day-notes">Personal notes and doubts</label><textarea id="day-notes" maxlength="20000" rows="6">${esc(d.notes)}</textarea><button class="button-primary" data-save-day="${l.day}">Save study record</button><p id="record-feedback" role="status"></p></section><section class="card"><h2>Review</h2><p><a href="docs/practice-companion.html" target="_blank" rel="noopener">Practical validation companion</a></p><button class="toolbar-button" data-quiz="day-${l.day}">Take daily quiz</button>${l.day%7===0?`<button class="toolbar-button" data-quiz="week-${l.week}">Take weekly assessment</button>`:""}<button class="text-button" data-view="pdf">Study pack downloads ${icons.arrow}</button></section></aside></div>
  <div class="reader-actions">${l.day>1?`<button class="toolbar-button" data-study="${l.day-1}">Previous day</button>`:""}${COURSE.content[l.day+1]?`<button class="button-primary" data-study="${l.day+1}">Next lesson ${icons.arrow}</button>`:""}</div>`;
}
function quizQuestions(id){
  if (!validQuizId(id)) return [];
  const [type,num]=id.split("-"), n=Number(num);
  if(type==="day") return COURSE.quiz[n]||[];
  if(type==="week") return Array.from({length:7},(_,i)=>COURSE.quiz[(n-1)*7+i+1]||[]).flat();
  return [];
}
function quizView(){
  if(!activeQuiz){
    return heading("Quizzes and assessments","Scores are recorded after submission. Assessments appear as lessons are authored.")+`<div class="week-grid">${Object.keys(COURSE.quiz).map(Number).map(day=>day-1).map(i=>`<section class="card"><h3>Day ${i+1}</h3><p>${esc(lessons[i].title)}</p><button class="toolbar-button" data-quiz="day-${i+1}">Daily quiz</button>${(i+1)%7===0?`<button class="button-primary" data-quiz="week-${(i+1)/7}">Weekly assessment</button>`:""}</section>`).join("")}</div>`;
  }
  const questions=quizQuestions(activeQuiz);
  return heading(activeQuiz.replace("-"," ").replace(/^./,c=>c.toUpperCase())+" assessment","Choose an answer for every question, then submit.")+`<button class="text-button" data-quiz-list>← All assessments</button><form id="quiz-form" class="card quiz-form">${questions.map((q,i)=>`<fieldset><legend>${i+1}. ${esc(q.q)}</legend>${q.choices.map((c,j)=>`<label class="check-label"><input type="radio" name="answer-${i}" value="${j}" required>${esc(c)}</label>`).join("")}</fieldset>`).join("")}<button class="button-primary" type="submit">Submit answers</button></form><div id="quiz-result" aria-live="polite"></div>`;
}
function progressView(){
  const table=weeks.map(w=>{
    const days=Array.from({length:7},(_,i)=>(w.number-1)*7+i+1);
    const done=days.filter(d=>dayRecord(d).status==="completed").length;
    const mins=days.reduce((s,d)=>s+dayRecord(d).minutes,0);
    return `<tr><td><button class="text-button" data-open-week="${w.number}">Week ${w.number} · ${esc(w.title)}</button></td><td>${done}/7</td><td>${mins} min</td><td><progress max="7" value="${done}"></progress></td></tr>`;
  }).join("");
  const monthsRows=months.map(m=>{const days=lessons.filter(l=>l.month===m.number);return `<tr><td>Phase ${m.number} — ${esc(m.shortName)}</td><td>${days.filter(l=>dayRecord(l.day).status==="completed").length}/${days.length}</td><td>${days.reduce((s,l)=>s+dayRecord(l.day).minutes,0)} min</td></tr>`;}).join("");
  const history=progress.attempts.slice().reverse().map(a=>`<li>${esc(a.id)} · ${a.score}/${a.total} · ${esc(a.date)}</li>`).join("");
  return heading("Learning progress","Completion is derived from explicitly saved day statuses. Your data is local to this browser and address.")+warning()+`<div class="progress-layout">${progressSummary()}<section class="card"><h2>Backup and restore</h2><p>Export your record before moving folders, clearing browser data or changing devices. Import replaces the current record after confirmation and a verified local recovery copy. Backups may contain private notes; do not publish them.</p><button class="button-primary" data-export>Export JSON</button><details><summary>Show backup JSON</summary><p>If your browser prevents downloads, copy this text into a .json file.</p><textarea id="backup-text" rows="5" readonly>${esc(JSON.stringify(progress,null,2))}</textarea></details>${recoveryRaw!==null?`<details><summary>Original unreadable saved data (copy before restoring)</summary><textarea rows="5" readonly>${esc(recoveryRaw)}</textarea></details>`:""}<button class="toolbar-button" data-recovery>Show last pre-restore recovery copy</button><div id="recovery-copy"></div><label class="file-label">Import JSON<input id="import-progress" type="file" accept="application/json,.json"></label><p id="import-feedback" role="status"></p></section></div><section class="card article"><h2>Weekly completion</h2><div class="table-wrap"><table><thead><tr><th>Week</th><th>Days</th><th>Study</th><th>Progress</th></tr></thead><tbody>${table}</tbody></table></div><h2>Phase totals</h2><div class="table-wrap"><table><thead><tr><th>Phase</th><th>Days</th><th>Time</th></tr></thead><tbody>${monthsRows}</tbody></table></div><h2>Quiz history</h2>${history?`<ul>${history}</ul>`:"<p>No submitted quizzes yet.</p>"}</section>`;
}
function pdfView(){
  const downloads=window.VERIFIED_PDFS||[];
  const items=downloads.map(p=>`<section class="card"><h3>${esc(p.title)}</h3><p>${esc(p.scope)}</p><a class="button-primary download-link" href="${esc(p.path)}" download>Download PDF</a><a class="text-button" href="${esc(p.path)}" target="_blank" rel="noopener noreferrer">Open PDF</a></section>`).join("");
  return heading("PDF study library","Downloads are shown for available PDF files only. All 16 weekly packs, 21 topic chapters and the complete study book are available.")+`<div class="week-grid">${items}</div>`;
}
function renderExtraView(view){
  if(view==="study") return studyView();
  if(view==="quizzes") return quizView();
  if(view==="progress") return progressView();
  if(view==="pdf") return pdfView();
  if(view==="resources") return heading("Free learning resources","Official documentation and learning references. Check availability and costs before live labs.")+`<article class="card article"><p><a href="docs/practice-companion.html" target="_blank" rel="noopener">Practical validation companion and worked examples</a></p><p>If a GNU documentation link cannot open, use the installed command’s manual (man command or command --help) or Ubuntu’s documentation. AWS pricing calculator may require JavaScript; use the official pricing documentation and account-specific pricing review before deployment.</p>${COURSE.resources}</article>`;
  if(view==="notes") return heading("Personal notes","Open a day to edit or save your private notes.")+`<div class="week-grid">${Object.entries(progress.days).filter(([,d])=>d.notes).map(([day,d])=>`<section class="card"><h3>Day ${day} · ${esc(lessons[Number(day)-1].title)}</h3><p class="note-text">${esc(d.notes)}</p><button class="text-button" data-study="${day}">Open lesson</button></section>`).join("")||"<p>No notes recorded yet.</p>"}</div>`;
  if(view==="projects") return heading("Portfolio projects","Use the project guide and included source files. Record actual results.")+`<div class="week-grid"><section class="card"><h3>Linux system report</h3><button class="button-primary" data-study="14">Open project</button></section>${COURSE.projects.map(p=>`<section class="card"><h3>${esc(p.title)}</h3><p>Source: projects/${esc(p.folder)}/</p><button class="button-primary" data-study="${p.day}">Open lesson</button><button class="toolbar-button" data-project="${esc(p.folder)}">Read project guide</button></section>`).join("")}</div><section id="project-guide"></section>`;
  if(view==="labs"||view==="book") return heading(view==="labs"?"Practical exercises":"Study book",view==="labs"?"Open an available lesson to follow its practical instructions.":"Browse all 21 topic chapters, including their current publication status.")+
  (view==="labs"?`<div class="week-grid">${lessons.filter(l=>COURSE.content[l.day]).map(l=>`<section class="card"><h3>Day ${l.day} · ${esc(l.title)}</h3><p>${dayRecord(l.day).lab?"Verified by learner":"Practice available"}</p><button class="toolbar-button" data-study="${l.day}">Open lesson</button></section>`).join("")}</div>`:`<div class="week-grid">${COURSE.chapters.map(c=>`<section class="card"><small>Chapter ${c.n} · Days ${c.from}–${c.to}</small><h3>${esc(c.title)}</h3><span class="pill">${c.status==="written"?"Available":"Planned"}</span><button class="toolbar-button" ${c.status==="written"?`data-study="${c.from}"`:`data-open-week="${Math.ceil(c.from/7)}"`}>Open ${c.status==="written"?"chapter":"outline"}</button></section>`).join("")}</div><section class="card article"><details><summary>Original Chapter 1 reference, troubleshooting, assessment and answer keys</summary>${COURSE.assessment}</details></section>`);
  return renderOverview();
}
function openStudy(day){
  const lesson=lessons[day-1]; if(!lesson) return;
  state.selectedLessonId=lesson.id;state.selectedWeek=lesson.week;
  setView(COURSE.content[day]?"study":"curriculum");
}
document.addEventListener("click",event=>{
  const project=event.target.closest("[data-project]");
  if(project){const item=COURSE.projects.find(p=>p.folder===project.dataset.project);const guide=document.getElementById("project-guide");if(item&&guide){guide.innerHTML="<article class='card article'>"+item.guide+"</article>";guide.scrollIntoView({behavior:"smooth"});}return;}
  const study=event.target.closest("[data-study]");
  if(study) {openStudy(Number(study.dataset.study));return;}
  const save=event.target.closest("[data-save-day]");
  if(save){
    const minutes=document.getElementById("day-minutes");
    if(!minutes.checkValidity()||minutes.value==="") {minutes.reportValidity();return;}
    updateDay(Number(save.dataset.saveDay),{status:document.getElementById("day-status").value,minutes:Number(minutes.value),lab:document.getElementById("day-lab").checked,notes:document.getElementById("day-notes").value});
    document.getElementById("record-feedback").textContent=storageIssue?"Recorded in this session. Export your data.":"Study record saved.";
    return;
  }
  const quizButton=event.target.closest("[data-quiz]");
  if(quizButton){if(validQuizId(quizButton.dataset.quiz)){activeQuiz=quizButton.dataset.quiz;setView("quizzes");}return;}
  if(event.target.closest("[data-quiz-list]")){activeQuiz=null;setView("quizzes");return;}
  if(event.target.closest("[data-recovery]")){
    const target=document.getElementById("recovery-copy");
    try {
      const keys=Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).filter(k=>k&&k.startsWith(RECOVERY_PREFIX)).sort();
      if(!keys.length){target.textContent="No recovery copy available.";return;}
      const snapshot=JSON.parse(localStorage.getItem(keys.at(-1)));
      target.innerHTML='<p>Previous session JSON (private; copy to a .json file to restore):</p><textarea rows="5" readonly>'+esc(snapshot.previousSession)+'</textarea>'+(snapshot.previousStored!==null?'<details><summary>Previous stored raw data</summary><textarea rows="5" readonly>'+esc(snapshot.previousStored)+'</textarea></details>':"");
    } catch {target.textContent="Recovery copy could not be read.";}
    return;
  }
  if(event.target.closest("[data-export]")){
    const url=URL.createObjectURL(new Blob([JSON.stringify(progress,null,2)],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="aws-study-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
});
document.addEventListener("submit",event=>{
  if(event.target.id!=="quiz-form")return;
  event.preventDefault();
  const form=event.target;
  if(form.dataset.submitted==="true" || !validQuizId(activeQuiz))return;
  const questions=quizQuestions(activeQuiz),data=new FormData(form);
  if(!questions.length || questions.some((q,i)=>{const v=data.get("answer-"+i);return typeof v!=="string"||!/^(0|[1-9]\d*)$/.test(v)||Number(v)>=q.choices.length;})){
    document.getElementById("quiz-result").textContent="Choose a valid answer for every question.";
    return;
  }
  form.dataset.submitted="true";
  let score=0;
  const result=questions.map((q,i)=>{const correct=Number(data.get("answer-"+i))===q.correct;if(correct)score++;return `<li><strong>${correct?"Correct":"Review needed"} · ${esc(q.q)}</strong><p>Answer: ${esc(q.choices[q.correct])}. ${esc(q.explanation)}</p></li>`;});
  progress.attempts.push({id:activeQuiz,score,total:questions.length,date:isoDay()});saveProgress();
  form.querySelectorAll("input,button").forEach(e=>e.disabled=true);
  document.getElementById("quiz-result").innerHTML=`<section class="card article"><h2>Score: ${score}/${questions.length} ( ${Math.round(score*100/questions.length)}% )</h2><ol>${result.join("")}</ol>${warning()}<button class="button-primary" data-quiz="${esc(activeQuiz)}">Retry assessment</button><button class="toolbar-button" data-quiz-list>All assessments</button></section>`;
});
document.addEventListener("change",async event=>{
  if(event.target.id!=="import-progress")return;
  const feedback=document.getElementById("import-feedback");
  try {
    const file=event.target.files[0];if(!file)return;
    if(file.size>8*1024*1024)throw new Error("File is too large.");
    const candidate=safeProgress(JSON.parse(await file.text()));
    if(confirm("Replace this browser's learning record with the imported backup? A verified recovery copy will be retained locally. Export a separate backup first.")){restoreProgress(candidate);setView("progress");document.getElementById("import-feedback").textContent="Backup restored. Previous record retained as a recovery copy.";}
    else feedback.textContent="Import cancelled.";
  } catch(e){feedback.textContent="Import failed: "+e.message;}
  finally{event.target.value="";}
});
