// Dependency-free regression suite; uses real generated JS with simulated DOM/storage.
// This is not a browser rendering or browser-persistence test.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const inline=read('Study-Hub.html').match(/<script>([\s\S]*?)<\/script>/)[1];
const key='aws-study-hub.progress.v2';
function make(store=new Map(), initial={}) {
  const handlers={}, elements=new Map();
  const stub=()=>({dataset:{},style:{},textContent:'',innerHTML:'',value:'',classList:{toggle(){}},setAttribute(){},removeAttribute(){},addEventListener(){},querySelectorAll(){return[]},getAttribute(){return null}});
  const dom={getElementById(id){if(!elements.has(id))elements.set(id,stub());return elements.get(id)},querySelectorAll(){return[]},querySelector(){return null},addEventListener(n,f){(handlers[n]??=[]).push(f)}};
  const storage={get length(){return store.size},key:i=>[...store.keys()][i],getItem:k=>store.get(k)??null,setItem(k,v){if(initial.fail?.(k))throw Error('Storage blocked');store.set(k,String(v))}};
  const c=vm.createContext({window:{scrollTo(){}},document:dom,localStorage:storage,console,Date,URL,Blob,setTimeout,confirm:()=>initial.confirm!==false,FormData:class{constructor(form){this.answers=form.answers}get(k){return this.answers[k]??null}}});
  const run=s=>vm.runInContext(s,c);
  run(read('offline/course-data.js'));run(read('offline/pdf-manifest.js'));run(inline);
  return {run,store,handlers,elements,dom};
}
let count=0; function test(name,fn){fn();count++;console.log('PASS',name)}
const a=make(); const r=a.run;
test('curriculum integrity and zero progress',()=>assert(r('validateCurriculum().valid&&totals().done===0&&COURSE.chapters.length===21&&Object.keys(COURSE.content).length===112')));
test('all eleven views and 112 lesson renders',()=>{for(const v of ['overview','roadmap','curriculum','book','progress','quizzes','labs','projects','notes','pdf','resources'])r('setView('+JSON.stringify(v)+')');for(let d=1;d<=112;d++){r('openStudy('+d+')');assert(a.elements.get('view-container').innerHTML.includes('Study record'));}assert.equal(r('totals().done'),0)});
test('explicit save, week totals, roadmap',()=>{r('for(let d=1;d<=7;d++)updateDay(d,{status:"completed",minutes:45,lab:true,notes:"<img>"})');assert(r('totals().done===7&&totals().completeWeeks===1&&totals().minutes===315&&totals().labs===7&&totals().pct===6'));assert(r('renderRoadmap().includes("Next incomplete day: 08")'));assert(r('renderExtraView("notes").includes("&lt;img&gt;")'))});
test('fresh JS context reads persisted data',()=>assert(make(a.store).run('totals().done===7&&dayRecord(1).notes==="<img>"')));
test('all daily and weekly scoring keys',()=>assert(r('lessons.every(l=>quizQuestions("day-"+l.day).length===2)&&weeks.every(w=>quizQuestions("week-"+w.number).length===14)')));
function submit(app,id,mode='correct',form=null){app.run('activeQuiz='+JSON.stringify(id));const qs=JSON.parse(app.run('JSON.stringify(quizQuestions(activeQuiz))'));form??={id:'quiz-form',dataset:{},answers:{},querySelectorAll(){return[]}};qs.forEach((q,i)=>form.answers['answer-'+i]=mode==='correct'?String(q.correct):mode==='wrong'?String((q.correct+1)%q.choices.length):'999');app.handlers.submit[0]({target:form,preventDefault(){}});return form}
test('duplicate submission rejected, retry accepted, no auto completion',()=>{let f=submit(a,'day-8');submit(a,'day-8','correct',f);assert(r('progress.attempts.length===1&&progress.attempts[0].score===2'));submit(a,'day-8','wrong');assert(r('progress.attempts.length===2&&progress.attempts[1].score===0&&totals().done===7'));});
test('invalid selections and IDs rejected',()=>{submit(a,'day-8','invalid');submit(a,'day-999');assert.equal(r('progress.attempts.length'),2)});
test('all 16 weekly assessments score correctly',()=>{for(let w=1;w<=16;w++)submit(a,'week-'+w);assert(r('progress.attempts.slice(2).every(x=>x.score===14&&x.total===14)&&progress.attempts.length===18'))});
test('strict backup round trip',()=>assert.equal(r('JSON.stringify(safeProgress(JSON.parse(JSON.stringify(progress))))'),r('JSON.stringify(progress)')));
test('reject bad backup schema and dates',()=>{for(const expr of ['null','[]','{version:2,days:[],attempts:[]}','{version:1,days:{},attempts:[]}','{version:2,days:{113:{}},attempts:[]}','{version:2,days:{},attempts:[{id:"day-999",score:1,total:2,date:"2026-12-09"}]}','{version:2,days:{},attempts:[{id:"week-1",score:1,total:2,date:"2026-12-09"}]}','{version:2,days:{},attempts:[{id:"day-1",score:1,total:2,date:"2026-02-30"}]}','{version:2,days:{},attempts:[],activityDates:["bad"]}'])assert.throws(()=>r('safeProgress('+expr+')'));assert(r('validDate("2024-02-29")&&!validDate("2026-02-29")'))});
test('restore preserves prior record in verified snapshot',()=>{const old=a.store.get(key);r('restoreProgress(emptyProgress())');assert.equal(r('totals().done'),0);const snap=[...a.store].find(([k])=>k.startsWith(key+'.recovery.'));assert.equal(JSON.parse(snap[1]).previousStored,old);assert.equal(make(a.store).run('totals().done'),0)});
test('restore failure leaves original record unchanged',()=>{const b=make(new Map([[key,a.store.get(key)]]),{fail:k=>k===key});const old=b.store.get(key);assert.throws(()=>b.run('restoreProgress(emptyProgress())'));assert.equal(b.store.get(key),old);});
test('corrupted stored record is protected',()=>{const b=make(new Map([[key,'{broken']]));b.run('updateDay(1,{status:"completed"})');assert.equal(b.store.get(key),'{broken');assert(b.run('storageIssue.includes("protected")&&recoveryRaw==="{broken"'));});
test('stale tabs cannot overwrite another record',()=>{const b=make(a.store);r('updateDay(3,{status:"completed"})');const old=a.store.get(key);b.run('updateDay(4,{status:"completed"})');assert.equal(a.store.get(key),old);assert(b.run('storageIssue.includes("another tab")'))});
test('full completion and final curriculum day',()=>{r('for(let d=1;d<=112;d++)updateDay(d,{status:"completed"})');assert(r('totals().pct===100&&totals().completeWeeks===16&&renderRoadmap().includes("All days completed")'));r('openStudy(112)');assert(!r('renderLessonPanel().includes("Next day")'));});
test('all 112 daily quizzes accept correct and incorrect choices',()=>{const b=make();for(let d=1;d<=112;d++){submit(b,'day-'+d);submit(b,'day-'+d,'wrong')}assert(b.run('progress.attempts.length===224&&progress.attempts.every((a,i)=>a.score===(i%2?0:2))&&totals().done===0'))});
(async()=>{
 const candidate=JSON.stringify({version:2,days:{'1':{status:'completed',lab:false,minutes:12,notes:'sample',date:'2026-12-09'}},attempts:[],activityDates:[]});
 const upload=async(app,raw)=>{app.run('setView("progress")');const event={target:{id:'import-progress',files:[{size:raw.length,text:async()=>raw}],value:'x'}};await app.handlers.change[0](event);assert.equal(event.target.value,'')};
 const b=make();await upload(b,'{bad');assert(b.run('totals().done===0'));assert(b.elements.get('import-feedback').textContent.includes('Import failed'));
 const c=make(new Map(),{confirm:false});await upload(c,candidate);assert(c.run('totals().done===0'));assert.equal(c.elements.get('import-feedback').textContent,'Import cancelled.');
 await upload(b,candidate);assert(b.run('totals().done===1&&totals().minutes===12'));assert(b.elements.get('import-feedback').textContent.includes('Backup restored'));
 console.log('PASS actual asynchronous import handler: invalid/cancel/confirmed');
 console.log((count+1)+' regression groups passed (simulated DOM, not real browser)');
})().catch(e=>{console.error(e);process.exitCode=1});
