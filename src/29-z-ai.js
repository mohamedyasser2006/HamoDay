/* ================= المساعد الذكي ================= */
var AI_URL='https://mqpnubmrugpvxxvsqkug.supabase.co';  /* https://xxxx.supabase.co */
var AI_KEY='sb_publishable_UFTVsbdxEfa7r2gHE4lLsA_ST5_m2_T';  /* anon / publishable key - مش مفتاح Gemini */
var AI={busy:false,title:'',text:''};
function aiDevice(){
 var d=''; try{ d=localStorage.getItem('hd_dev'); if(!d){ d=Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem('hd_dev',d); } }catch(e){ d='nostorage-device'; }
 return d;
}
function aiConsent(){
 try{ if(localStorage.getItem('hd_ai_ok')) return true; }catch(e){}
 if(!confirm('المساعد الذكي بيبعت المحتوى اللي هتطلبه لـ Google (Gemini) عن طريق سيرفرنا، وفي الخطة المجانية ممكن يتستخدم للتحسين ويتراجع من بشر. متبعتش حاجة خاصة. موافق؟')) return false;
 try{ localStorage.setItem('hd_ai_ok','1'); }catch(e){}
 return true;
}
function aiAsk(title,task,text,file){
 if(AI.busy) return;
 if(!AI_URL||!AI_KEY){ toast('المساعد لسه متوصلش بالسيرفر'); return; }
 if(!aiConsent()) return;
 AI.busy=true; AI.title=title; AI.text=''; if(screen!=='ai') go('ai'); else render();
 fetch(AI_URL+'/functions/v1/ai',{method:'POST',headers:{'Content-Type':'application/json',apikey:AI_KEY,Authorization:'Bearer '+AI_KEY},
   body:JSON.stringify({task:task,text:text,file:file||null,device:aiDevice()})})
  .then(function(r){ return r.json(); })
  .then(function(j){ AI.text=j.text||j.error||'حصل خطأ'; })
  .catch(function(){ AI.text='مفيش اتصال بالإنترنت أو السيرفر واقف'; })
  .then(function(){ AI.busy=false; if(screen==='ai') render(); });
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
 var data=HamoFiles.data?HamoFiles.data(x.f):'';
 if(!data){ toast('الملف أكبر من 4 ميجا'); return; }
 aiAsk(x.n,'study','ملف: '+x.n,{mime:x.m,data:data});
}
R.ai=function(){
 var h='<div class="card"><div class="btnrow"><button class="btn solid" data-ai="plan">نظّم يومي</button><button class="btn solid" data-ai="gym">مدرب الجيم</button></div>'
  +'<div class="hint">مساعد القراءة تلاقيه في صفحة الكتاب، ومساعد المذاكرة جنب كل ملف في الكلية. محتاج إنترنت.</div></div>';
 if(AI.busy) h+='<div class="card"><div class="empty">بيفكر…</div></div>';
 else if(AI.text) h+='<div class="card"><div class="lbl">'+esc(AI.title)+'</div><div style="white-space:pre-wrap;line-height:1.9">'+esc(AI.text)+'</div>'
   +'<div class="hint">رد من ذكاء اصطناعي وممكن يغلط، راجعه.</div></div>';
 return h;
};
document.addEventListener('click',function(ev){
 var el=ev.target.closest&&ev.target.closest('[data-ai]'); if(!el) return;
 var a=el.getAttribute('data-ai'), v=el.getAttribute('data-v');
 if(a==='plan') aiPlan(); else if(a==='gym') aiGym();
 else if(a==='page'){ var b=bookById(v); if(b) aiPage(b); }
 else if(a==='file'){ var p=v.split('|'), tr=S.tracks.filter(function(z){ return String(z.id)===p[0]; })[0];
  var x=tr&&(tr.files||[]).filter(function(z){ return z.f===p[1]; })[0]; if(x) aiFile(x); }
});
