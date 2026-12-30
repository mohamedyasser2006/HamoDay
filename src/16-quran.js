/* ================= quran ================= */
R.quran=function(){
 var t=CUR,q=qlog(t),h=dayBar();
 h+='<section class="card">'+(t===TODAY()?'<div class="cardhead"><h2>ورد القرآن النهاردة</h2>':'<div class="cardhead"><h2>ورد يوم '+fmtD(t)+'</h2>')+'<span class="pill">'+qDone(t)+' من 4</span></div><div class="qgrid">';
 QACTS.forEach(function(a){
  var need=qTarget(a.k,t),got=qGot(t,a.k),on=need>0&&got>=need;
  h+='<div class="qcard"><div class="qn"><span class="qnL">'+((a.k==='read'||a.k==='review')?stc(on):'')+(a.k==='read'?'قراءة (ورد النهاردة)':a.n)+'</span><span class="qv">'+got+'/'+need+'</span></div>'
   +'<div class="qv">الهدف '+unitW(need,a.u)+'</div>'
   +'<div class="bar qbar"><i style="width:'+pct(got,need)+'%"></i></div>'
   +'<div style="display:flex;gap:6px;margin-top:8px">'
   +'<button class="qbtn'+(on?' done':'')+'" data-act="qact" data-k="'+a.k+'">'+(on?'تم ✓':'سجّل '+unitW(need,a.u))+'</button>'
   +(got?'<button class="qbtn" style="width:38px;flex:none;padding:0" data-act="qminus" data-k="'+a.k+'">−</button>':'')
   +'</div></div>';
 });
 h+='</div><div class="hint">كل زر بيسجّل هدف اليوم كامل. لو قرأت أكتر، اضغط «−» وبعدها سجّل تاني.</div></section>';
 var lastD='';
 Object.keys(S.plan.done).sort().forEach(function(k){ if(S.plan.done[k]) lastD=k; });
 var lpd=lastD?planDay(lastD):null,RP=revPlan();
 h+='<section class="card"><div class="cardhead"><h2>آخر مكان وقفت فيه</h2>'
  +'<span class="pill">'+(lpd?('صفحة '+lpd.to):'لسه ما بدأتش')+'</span></div>'
  +(lpd?('<div class="hint">آخر مراجعة: من صفحة '+lpd.from+' إلى '+lpd.to+' · '+fmtD(lastD)+'. اللي بعده من صفحة '+(lpd.to+1)+'.</div>')
       :('<div class="hint">الخطة بتبدأ من صفحة '+revCfg().from+'.</div>'))
  +'<div class="btnrow"><button class="btn" data-act="planjump">مراجعة النهاردة</button></div></section>';
 var doneN=0; for(var k in S.plan.done){ if(S.plan.done[k])doneN++; }
 var pd=planDay(t),c0=revCfg();
 h+='<section class="card"><div class="cardhead"><h2>خطة المراجعة</h2><span class="pill">'+doneN+' من '+RP.n+'</span></div>';
 if(pd){
  h+='<div class="planhead"><div><div class="big">من صفحة '+pd.from+' إلى '+pd.to+'</div>'
   +'<div class="hint">'+unitW(pd.pages,'صفحة')+' · الجزء '+pd.juz+(pd.juz2!==pd.juz?' و '+pd.juz2:'')+' · اليوم '+pd.i+' من '+RP.n+' · '+fmtL(t)+'</div></div>'
   +'<button class="btn '+(S.plan.done[t]?'':'solid')+'" data-act="plantick">'+(S.plan.done[t]?'تم ✓':(t===TODAY()?'علّم النهاردة':'علّم اليوم ده'))+'</button></div>';
 } else if(diffDays(c0.start,t)<0){ h+='<div class="empty">الخطة تبدأ '+fmtD(c0.start)+'</div>'; }
 else { h+='<div class="empty">خلصت الخطة كلها · تقبّل الله</div>'; }
 var lastD2=RP.n?RP.days[RP.n-1].date:'';
 h+='<div class="bar"><i style="width:'+pct(doneN,RP.n)+'%"></i></div>'
  +'<div class="hint">من صفحة '+c0.from+' إلى صفحة '+c0.to+' · '+RP.total+' صفحة · '
  +(c0.split==='perday'?('الطريقة: '+c0.perDay+' صفحة كل يوم'):'الطريقة: متوزّعة على '+RP.n+' '+(RP.n===1?'يوم':(RP.n===2?'يومين':'أيام')))
  +(lastD2?(' · تخلص '+fmtD(lastD2)):'')+'.</div>';
 h+='<details style="margin-top:10px"><summary class="btn wide ghost" style="list-style:none">كل الأيام · '+RP.n+'</summary><ul class="days">';
 RP.days.forEach(function(x){
  var dn=!!S.plan.done[x.date];
  h+='<li class="day'+(x.date===t?' today':'')+(dn?' done':'')+'"><span class="d">'+fmtD(x.date)+'</span>'
   +'<span class="pg">'+(x.pages?(x.from===x.to?('صفحة '+x.from):('من '+x.from+' إلى '+x.to)):'يوم راحة')+'</span><span class="jz">ج'+x.juz+'</span>'
   +'<button class="check'+(dn?' on':'')+'" data-act="planday" data-d="'+x.date+'">✓</button></li>';
 });
 h+='</ul></details></section>';
 var isPer=(c0.split!=='equal');
 h+='<section class="card"><div class="cardhead"><h2>ظبط الخطة بنفسك</h2><span class="pill">'+(isPer?('كل يوم '+unitW(c0.perDay,'صفحة')):'على التاريخين')+'</span></div>'
  +'<form class="form" data-form="revplan">'
  +'<div class="frow"><div><div class="lbl">من جزء</div><input class="inp" type="number" inputmode="numeric" name="j1" placeholder="1"></div>'
  +'<div><div class="lbl">إلى جزء</div><input class="inp" type="number" inputmode="numeric" name="j2" placeholder="20"></div></div>'
  +'<div class="hint">أو حدد بالصفحات (سيب الأجزاء فاضية):</div>'
  +'<div class="frow"><div><div class="lbl">من صفحة</div><input class="inp" type="number" inputmode="numeric" name="p1" value="'+c0.from+'"></div>'
  +'<div><div class="lbl">إلى صفحة</div><input class="inp" type="number" inputmode="numeric" name="p2" value="'+c0.to+'"></div></div>'
  +'<div class="switch" style="margin-top:10px">'
  +'<button type="button" class="seg'+(isPer?' on':'')+'" data-act="revsplit" data-v="perday">أنا أحدد كل يوم</button>'
  +'<button type="button" class="seg'+(!isPer?' on':'')+'" data-act="revsplit" data-v="equal">تتوزّع على التاريخين</button></div>'
  +'<div class="frow" style="margin-top:8px"><div><div class="lbl">تبدأ</div><input class="inp" type="date" name="start" value="'+c0.start+'"></div>'
  +(isPer?('<div><div class="lbl">صفحات كل يوم</div><input class="inp" type="number" inputmode="numeric" name="perday" value="'+c0.perDay+'"></div>')
        :('<div><div class="lbl">تخلص</div><input class="inp" type="date" name="end" value="'+c0.end+'"></div>'))
  +'</div>'
  +'<button class="btn solid wide" type="submit" style="margin-top:8px">ظبط الخطة</button>'
  +'<div class="hint">'+(isPer?('تحدد البداية وعدد الصفحات كل يوم، والتطبيق يحسب تاريخ النهاية ('+fmtD(c0.end)+') ويقسّم على الكمية دي.')
     :'الصفحات تتوزّع على الأيام بين التاريخين بالتساوي.')+'</div></form></section>';
 h+=wirdBlocks(t)+wirdListCard();
 return h;
};
