/* ================= lectures (recordings) ================= */
var REC={on:false,t0:0,timer:null,name:''};
function recDur(ms){ var t=Math.max(0,Math.floor(ms/1000)),m=Math.floor(t/60),s=t%60; return m+':'+pad(s); }
function recStatus(st){ return st==='done'?'خلصت':(st==='sent'?'اتبعتت':'متسجلة'); }
function recFind(id){ var a=S.rec||[]; for(var i=0;i<a.length;i++) if(a[i].id===id) return a[i]; return null; }
function startRecTimer(){
 stopRecTimer();
 REC.timer=setInterval(function(){
  var el=document.getElementById('rectime');
  if(el) el.textContent=recDur(Date.now()-REC.t0);
 },1000);
}
function stopRecTimer(){ if(REC.timer){ clearInterval(REC.timer); REC.timer=null; } }
R.rec=function(){
 var h='';
 h+='<section class="card"><div class="cardhead"><h2>محاضرة جديدة</h2></div>';
 if(REC.on){
  h+='<div class="hero" style="margin-top:8px"><div class="hl">بنسجل دلوقتي</div><div class="hv" id="rectime">'+recDur(Date.now()-REC.t0)+'</div>'
   +'<div class="btnrow"><button class="btn solid" data-act="recstop">وقف واحفظ</button></div></div>'
   +'<div class="hint">'+esc(REC.name||'محاضرة بدون اسم')+' · سيب التطبيق مفتوح أثناء التسجيل.</div>';
 } else {
  h+='<div class="lbl">اسم المحاضرة</div><input class="inp" id="recname" placeholder="مثال: محاضرة الشبكات · المحاضرة 3">'
   +'<div class="btnrow"><button class="btn solid" data-act="recstart">ابدأ التسجيل</button></div>'
   +'<div class="hint">لو سبت الاسم فاضي هنسجلها «محاضرة بدون اسم»، وتقدر تغيّرها في أي وقت من تحت.</div>';
 }
 h+='</section>';
 var list=(S.rec||[]).slice().sort(function(a,b){ return b.ts-a.ts; });
 h+='<section class="card"><div class="cardhead"><h2>محاضراتي</h2><span class="pill">'+list.length+'</span></div>';
 if(!list.length) h+='<div class="empty">لسه مفيش محاضرات مسجلة. اضغط «ابدأ التسجيل» وانت في المحاضرة.</div>';
 list.forEach(function(r){
  h+='<div class="recitem"><div class="rech"><input class="inp rname" data-act="recname" data-id="'+r.id+'" value="'+esc(r.name)+'">'
   +'<span class="pill">'+recStatus(r.status)+'</span></div>'
   +'<div class="hint">'+fmtL(r.day)+' · '+recDur(r.dur)+'</div>'
   +'<div class="btnrow"><button class="btn" data-act="recplay" data-id="'+r.id+'">شغّل</button>'
   +'<button class="btn" data-act="recshare" data-id="'+r.id+'">ابعت</button>'
   +'<button class="btn'+(r.status==='done'?' solid':'')+'" data-act="recdone" data-id="'+r.id+'">'+(r.status==='done'?'خلصت ✓':'خلصت المحاضرة')+'</button></div>'
   +'<div class="btnrow"><button class="btn" data-act="recdel" data-id="'+r.id+'">امسح</button></div>'+(window.recAI?recAI(r):'')+'</div>';
 });
 h+='<div class="hint">«ابعت» بيفتح مشاركة أندرويد: اختار محادثة Instinct أو ChatGPT وابعت الملف، وبعدها علّم «خلصت المحاضرة».</div></section>';
 return h;
};
