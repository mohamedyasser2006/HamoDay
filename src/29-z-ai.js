/* ================= المساعد الذكي ================= */
var AI_URL='https://mqpnubmrugpvxxvsqkug.supabase.co';  /* https://xxxx.supabase.co */
var AI_KEY='sb_publishable_UFTVsbdxEfa7r2gHE4lLsA_ST5_m2_T';  /* anon / publishable key - مش مفتاح Gemini */
var AI={busy:false,title:'',text:'',where:'',file:null,info:''};
function aiDevice(){
 var d=''; try{ d=localStorage.getItem('hd_dev'); if(!d){ d=Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem('hd_dev',d); } }catch(e){ d='nostorage-device'; }
 return d;
}
function aiAsk(title,task,text,file){
 if(AI.busy) return;
 if(!AI_URL||!AI_KEY){ toast('المساعد لسه متوصلش بالسيرفر'); return; }
 AI.busy=true; AI.map=task==='mindmap'; AI.title=title; AI.text=''; AI.where=screen; render();
 fetch(AI_URL+'/functions/v1/ai',{method:'POST',headers:{'Content-Type':'application/json',apikey:AI_KEY,Authorization:'Bearer '+AI_KEY},
   body:JSON.stringify({task:task,text:text,file:file||null,device:aiDevice()})})
  .then(function(r){ return r.json(); })
  .then(function(j){ AI.text=j.text||j.error||'حصل خطأ'; })
  .catch(function(){ AI.text='مفيش اتصال بالإنترنت أو السيرفر واقف'; })
  .then(function(){ AI.busy=false; if(screen===AI.where) render(); });
}
function aiPlan(){
 var left=[];
 dayReport(TODAY()).sections.forEach(function(c){ left=left.concat(c.short); });
 (S.tasks||[]).forEach(function(x){ if(!x.done&&left.indexOf(x.title)<0) left.push(x.title); });
 aiAsk('خطة النهاردة','plan','الوقت دلوقتي '+new Date().toTimeString().slice(0,5)+'\nالمدينة: '+S.prayer.city+'\nالمهام المتبقية:\n- '+left.slice(0,40).join('\n- '));
}
function aiGym(){
 var lines=Object.keys(S.gym.sessions||{}).sort().slice(-7).map(function(d){
  var day=S.gym.sessions[d]; return d+': '+Object.keys(day).map(function(id){ var e=gmById(id); return (e?e.n:id)+' '+day[id].map(function(s){ return s.w+'كجم×'+s.r; }).join('، '); }).join(' | ');
 });
 aiAsk('مدرب الجيم','gym',lines.length?'آخر تمارين:\n'+lines.join('\n'):'مفيش سجل لسه، اقترح تمرين مبتدئ.');
}
function aiPage(b){
 var data=hasFiles()&&HamoFiles.pageData?HamoFiles.pageData(b.f,b.page-1):'';
 if(!data){ toast('تعذر تجهيز الصفحة'); return; }
 aiAsk(b.title+' · صفحة '+b.page,'read','كتاب: '+b.title,{mime:'image/jpeg',data:data});
}
function aiFile(x){
 if(!/^(application\/pdf|image\/(jpeg|png|webp))$/.test(x.m)){ toast('المساعد بيقرا PDF والصور بس'); return; }
 if(HamoFiles.read){ HamoFiles.read(x.f,function(d){ aiUse(x,d); }); return; }
 aiUse(x,HamoFiles.data?HamoFiles.data(x.f):'');
}
function aiUse(x,data){
 if(!data){ toast('الملف أكبر من 4 ميجا'); return; }
 AI.file={name:x.n,mime:x.m,data:data}; AI.text=''; render(); window.scrollTo(0,0);
}
function aiBtn(a,label){ return '<button class="btn solid" data-ai="'+a+'">'+label+'</button>'; }
function aiBox(){
 if(AI.where!==screen) return '';
 if(AI.busy) return '<div class="card"><div class="empty">بيفكر…</div></div>';
 if(!AI.text) return '';
 return '<div class="card"><div class="lbl">'+esc(AI.title)+'</div>'+(AI.map?mapHTML(AI.text):'<div style="white-space:pre-wrap;line-height:1.9">'+esc(AI.text)+'</div>')
  +'<div class="hint">رد من ذكاء اصطناعي وممكن يغلط، راجعه.</div></div>';
}
var STUDY={summary:'تلخيص',questions:'أسئلة',exam:'امتحان',points:'أهم النقط',mindmap:'خريطة ذهنية'};
function aiStudyCard(){
 var h='<div class="card"><div class="lbl">✨ مساعد المذاكرة</div><input type="file" id="aiPick" accept="application/pdf,image/jpeg,image/png,image/webp">';
 if(AI.file){
  h+='<div class="hint">'+esc(AI.file.name)+'</div><div class="btnrow">';
  Object.keys(STUDY).forEach(function(k){ h+=aiBtn(k,STUDY[k]); });
  h+=aiBtn('nlm','ابعت لـ NotebookLM')+'</div>';
 }
 return h+'</div>';
}
document.addEventListener('change',function(ev){
 if(ev.target.id!=='aiPick') return;
 var f=ev.target.files[0]; if(!f) return;
 if(!/^(application\/pdf|image\/(jpeg|png|webp))$/.test(f.type)){ toast('المساعد بيقرا PDF والصور بس'); return; }
 if(f.size>4*1024*1024){ toast('الملف أكبر من 4 ميجا'); return; }
 var r=new FileReader();
 r.onload=function(){ AI.file={name:f.name,mime:f.type,data:String(r.result).split(',')[1]}; AI.text=''; render(); };
 r.readAsDataURL(f);
});
document.addEventListener('input',function(ev){ if(ev.target.id==='aiInfo') AI.info=ev.target.value; });
(function(){
 var college=R.college, gym=R.gym, today=R.today, reader=R.reader;
 R.college=function(){ return aiStudyCard()+aiBox()+college(); };
 R.today=function(){ return today()+'<div class="card"><div class="btnrow">'+aiBtn('plan','✨ نظّملي يومي')+'</div></div>'+aiBox(); };
 R.gym=function(){
  var h=gym(); if((GM.view||'hub')!=='hub'||GM.open) return h;
  return h+'<div class="card"><input type="text" id="aiInfo" placeholder="وزنك وطولك وسنك وهدفك" value="'+esc(AI.info).replace(/"/g,'&quot;')+'">'
   +'<div class="btnrow">'+aiBtn('gym','✨ اقترحلي تمرين')+aiBtn('food','✨ نظام تغذية')+'</div></div>'+aiBox();
 };
 if(reader) R.reader=function(){ return reader()+aiBox(); };
})();
document.addEventListener('click',function(ev){
 var el=ev.target.closest&&ev.target.closest('[data-ai]'); if(!el) return;
 var a=el.getAttribute('data-ai'), v=el.getAttribute('data-v');
 if(a==='plan') aiPlan(); else if(a==='gym') aiGym();
 else if(a==='food'){ if(!AI.info.trim()){ toast('اكتب وزنك وطولك وهدفك الأول'); return; } aiAsk('نظام التغذية','food',AI.info); }
 else if(a==='nlm'){ if(AI.file) toNotebook(new File([Uint8Array.from(atob(AI.file.data),function(c){ return c.charCodeAt(0); })],AI.file.name,{type:AI.file.mime})); }
 else if(STUDY[a]){ if(AI.file) aiAsk(STUDY[a]+' · '+AI.file.name,a,'ملف: '+AI.file.name,{mime:AI.file.mime,data:AI.file.data}); }
 else if(a==='page'){ var b=bookById(v); if(b) aiPage(b); }
 else if(a==='file'){ var p=v.split('|'), tr=S.tracks.filter(function(z){ return String(z.id)===p[0]; })[0];
  var x=tr&&(tr.files||[]).filter(function(z){ return z.f===p[1]; })[0]; if(x) aiFile(x); }
});

(function(){
 if(!window.HamoUploadLecture) return;
 var rec=R.rec;
 R.rec=function(){ return '<div class="card"><button class="btn solid wide" onclick="HamoUploadLecture()">+ ارفع تسجيل محاضرة</button></div>'+rec(); };
})();

/* ---------- تفريغ المحاضرة وتلخيصها ---------- */
var LEC={id:'',msg:''};
function recAI(r){
 if(!window.HamoRec) return '';
 var x=HamoRec.info(r.file); if(!x) return '';
 var b=function(a,l){ return '<button class="btn" data-lec="'+a+'" data-v="'+r.id+'">'+l+'</button>'; };
 var block=function(title,t){ return t?'<details class="card"><summary>'+title+'</summary><div style="white-space:pre-wrap;line-height:1.9">'+esc(t)+'</div></details>':''; };
 var done=x.text&&!x.partial;
 var h='<div class="btnrow">'+(done?b('sum','تلخيص المحاضرة')+b('points','أهم النقاط')+b('map','خريطة ذهنية')+b('nlm','ابعت لـ NotebookLM')+b('copy','انسخ النص'):b('text','✨ '+(x.partial?'كمّل التفريغ':'تفريغ المحاضرة')))+'</div>';
 if(LEC.id===r.id&&LEC.msg) h+='<div class="hint">'+esc(LEC.msg)+'</div>';
 return h+block('نص المحاضرة',x.text)+block('الملخص',x.sum)+block('أهم النقاط',x.points)+(x.map?'<details class="card" open><summary>الخريطة الذهنية</summary>'+mapHTML(x.map)+'</details>':'');
}
function lecFetch(q,opts){
 opts.method='POST'; opts.headers.apikey=AI_KEY; opts.headers.Authorization='Bearer '+AI_KEY;
 return fetch(AI_URL+'/functions/v1/ai'+q,opts).then(function(r){ return r.json(); }).then(function(j){
  if(!j.text) throw new Error(j.error||'حصل خطأ'); return j.text; });
}
function lecRun(rec,a){
 var x=HamoRec.info(rec.file); if(!x) return;
 if(a==='nlm'){ toNotebook(new File([x.text],'lecture.txt',{type:'text/plain'})); return; }
 if(a==='copy'){ navigator.clipboard.writeText(x.text).then(function(){ toast('اتنسخ ✓'); }); return; }
 if(LEC.msg.indexOf('…')>=0){ toast('استنى الطلب اللي شغال يخلص'); return; }
 var say=function(m){ LEC.id=rec.id; LEC.msg=m; if(screen==='rec') render(); };
 var keep=function(){ return HamoRec.save(rec.file); };
 var job;
 if(a==='text'){
  var list=HamoRec.parts(rec.file); x.done=x.done||[];
  var step=function(i){
   if(i>=list.length){ x.partial=false; return keep(); }
   say('بيفرّغ الجزء '+(i+1)+' من '+list.length+'… ممكن ياخد كام دقيقة');
   return lecFetch('?task=transcribe',{headers:{'x-mime':list[i].type.split(';')[0]||'audio/mp4','x-size':String(list[i].size),'x-device':aiDevice(),'Content-Type':'application/octet-stream'},body:list[i]})
    .then(function(t){ x.done.push(t); x.text=x.done.join('\n\n'); x.partial=true; return keep().then(function(){ return step(i+1); }); });
  };
  job=step(x.done.length);
 } else {
  say('بيشتغل…');
  job=lecFetch('',{headers:{'Content-Type':'application/json'},body:JSON.stringify({task:{sum:'lecsum',points:'lecpoints',map:'mindmap'}[a],text:x.text,device:aiDevice()})})
   .then(function(t){ x[a]=t; return keep(); });
 }
 job.then(function(){ say(''); },function(e){ say(e&&e.message&&!/fetch|Load failed/i.test(e.message)?e.message:'مفيش اتصال أو السيرفر واقف'); });
}
document.addEventListener('click',function(ev){
 var el=ev.target.closest&&ev.target.closest('[data-lec]'); if(!el) return;
 var rec=recFind(+el.getAttribute('data-v'))||recFind(el.getAttribute('data-v'));
 if(rec) lecRun(rec,el.getAttribute('data-lec'));
});

/* الخريطة الذهنية: سطور بمسافات بادئة تتحول لشجرة */
function mapHTML(t){
 return '<div style="line-height:1.7">'+String(t).split('\n').map(function(l){
  var m=l.match(/^(\s*)[-*•]\s+(.*)$/); if(!m) return '';
  var d=Math.min(4,Math.floor(m[1].replace(/\t/g,'  ').length/2));
  return '<div style="margin:6px 0;margin-inline-start:'+(d*18)+'px;padding:4px 10px;border-inline-start:3px solid currentColor;'+(d?'':'font-weight:700;')+'">'+esc(m[2].replace(/\*\*/g,''))+'</div>';
 }).join('')+'</div>';
}
/* مشاركة الملف مع NotebookLM، ولو المشاركة مش متاحة نفتح الموقع */
function toNotebook(f){
 if(navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f]}).catch(function(){}); return; }
 var a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=f.name; document.body.appendChild(a); a.click(); a.remove();
 window.open('https://notebooklm.google.com','_blank');
 toast('الملف نزل على جهازك، ارفعه في NotebookLM');
}
