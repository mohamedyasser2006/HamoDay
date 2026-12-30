/* ================= college ================= */
R.college=function(){
 var t=TODAY(),h='';
 var trs=S.tracks.filter(function(x){ return x.kind==='college'; });
 h+='<div class="sechead"><span class="dm"></span><h2>مواد وخطط بمدة</h2><span class="cnt">'+trs.length+'</span></div>';
 if(!trs.length) h+='<div class="card"><div class="empty">ضيف مادة أو خطة مذاكرة وحدد مدتها</div></div>';
 trs.forEach(function(tr){ h+=trackCard(tr)+colFilesHTML(tr); });
 h+=trackForm('college','مادة أو خطة جديدة');
 var tasks=S.tasks.slice().sort(function(a,b){
  if(a.done!==b.done) return a.done?1:-1;
  if(!a.due&&!b.due) return 0;
  if(!a.due) return 1;
  if(!b.due) return -1;
  return a.due<b.due?-1:1;
 });
 var late=tasks.filter(function(x){ return !x.done&&x.due&&x.due<t; }).length;
 h+='<div class="sechead"><span class="dm"></span><h2>تاسكات ومذاكرة</h2><span class="cnt">'+(late?late+' متأخر':'')+'</span></div>';
 if(!tasks.length) h+='<div class="card"><div class="empty">مفيش تاسكات لسه</div></div>';
 tasks.forEach(function(x){
  var isLate=!x.done&&x.due&&x.due<t;
  h+='<div class="row'+(isLate?' late':'')+'">'
   +'<span class="check'+(x.done?' on':'')+'" data-act="taskdone" data-id="'+x.id+'">✓</span>'
   +'<div class="txt" data-act="taskdone" data-id="'+x.id+'"><span class="t"'+(x.done?' style="text-decoration:line-through;color:var(--mut)"':'')+'>'+esc(x.title)+'</span>'
   +'<span class="s'+(isLate?' red':'')+'">'+(x.sec?(HUBS[x.sec]?HUBS[x.sec].n+' · ':'')+(x.due?fmtD(x.due):'من غير ميعاد'):(x.due?(isLate?'متأخر · ':'ميعاد · ')+fmtD(x.due):'من غير ميعاد'))+'</span></div>'
   +'<button class="xbtn'+(arm.id===x.id?' armed':'')+'" data-act="taskdel" data-id="'+x.id+'">✕</button></div>';
 });
 h+='<form class="form card" data-form="task"><div class="lbl">تاسك جديد</div>'
  +'<input class="inp" name="name" placeholder="اسم التاسك">'
  +'<div class="frow"><input class="inp" type="date" name="due">'
  +'<button class="btn solid" type="submit" style="flex:none">أضف</button></div></form>';
 return h;
};

/* ---------- ملفات وصور المواد ---------- */
function hasFiles(){ return typeof HamoFiles!=='undefined'; }
function colSize(n){ n=+n||0; return n>=1048576?(n/1048576).toFixed(1)+' ميجا':Math.max(1,Math.round(n/1024))+' كيلو'; }
function colFilesHTML(tr){
 var list=tr.files||[];
 var h='<div class="card colfiles"><div class="lbl">ملفات '+esc(tr.name)+(list.length?' ('+list.length+')':'')+'</div>';
 list.forEach(function(x){
  var key=tr.id+'|'+x.f, ext=(x.f.split('.').pop()||'').toUpperCase();
  var pic=x.t&&hasFiles()?'<img loading="lazy" src="'+esc(HamoFiles.url(x.t))+'" alt="">':'<b>'+esc(ext.slice(0,4))+'</b>';
  h+='<div class="colfile"><button class="co" data-col="open" data-v="'+esc(key)+'"><span class="ci">'+pic+'</span>'
    +'<span class="cn"><span>'+esc(x.n)+'</span><small>'+colSize(x.s)+'</small></span></button>'
    +'<button class="xbtn" data-ai="file" data-v="'+esc(key)+'" aria-label="مساعد المذاكرة">✨</button>'
    +'<button class="xbtn'+(arm.id===key?' armed':'')+'" data-col="del" data-v="'+esc(key)+'">✕</button></div>';
 });
 return h+'<button class="btn wide" data-col="pick" data-v="'+esc(tr.id)+'">+ ارفع ملفات أو صور</button></div>';
}
/* بتتنادى بعد الرفع، وعند فتح التطبيق لو كان اتقفل أثناء الاختيار */
window.__colDrain=function(){
 if(!hasFiles()||LOAD_FAIL||DATA_SUSPECT) return;
 var q=[]; try{ q=JSON.parse(HamoFiles.takePending()); }catch(e){}
 if(!q.length) return;
 var added=0,failed=0;
 q.forEach(function(b){
  failed+=b.failed||0;
  if(b.key==='book'){ addBooks(b.files); return; }
  var tr=S.tracks.filter(function(z){ return String(z.id)===String(b.key); })[0];
  if(!tr){ b.files.forEach(colRemoveDisk); return; }
  tr.files=(tr.files||[]).concat(b.files); added+=b.files.length;
 });
 if(added&&save()) toast('اتضاف '+added+' ملف ✓');
 if(failed) toast('⚠️ '+failed+' ملف ما اترفعش');
 render();
};
function colRemoveDisk(x){ if(!hasFiles()) return; HamoFiles.remove(x.f); if(x.t) HamoFiles.remove(x.t); }
document.addEventListener('click',function(ev){
 var b=ev.target.closest&&ev.target.closest('[data-col]'); if(!b) return;
 var a=b.getAttribute('data-col'), v=b.getAttribute('data-v');
 if(!hasFiles()){ toast('رفع الملفات شغال في تطبيق الموبايل بس'); return; }
 if(a==='pick'){ HamoFiles.pick(v); return; }
 var p=v.split('|'), tr=S.tracks.filter(function(z){ return String(z.id)===p[0]; })[0]; if(!tr) return;
 var x=(tr.files||[]).filter(function(z){ return z.f===p[1]; })[0]; if(!x) return;
 if(a==='open'){ HamoFiles.open(x.f,x.m); return; }
 if(a==='del'&&armedOnce(v)){ tr.files=tr.files.filter(function(z){ return z!==x; }); if(save()) colRemoveDisk(x); render(); }
});
setTimeout(function(){ window.__colDrain(); },600);
