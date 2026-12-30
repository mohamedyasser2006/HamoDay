/* ================= tracks (courses / series / college) ================= */
function lessonName(tr,n){ return (tr.names&&tr.names[n])||('الدرس '+n); }
function tp(tr){
 var t=TODAY(),start=tr.start||t,total=tr.total||1,done=tr.done||0,totalDays,end;
 if(tr.mode==='days'){ totalDays=total; end=ymd(addDays(parseD(start),total-1)); }
 else if(tr.deadline){ end=tr.deadline; totalDays=Math.max(1,diffDays(start,end)+1); }
 else { totalDays=total; end=ymd(addDays(parseD(start),total-1)); }
 var elapsed=totalDays?clamp(diffDays(start,t)+1,0,totalDays):0;
 var remain=Math.max(0,total-done);
 var expected=totalDays?Math.round(total*clamp(elapsed-1,0,totalDays)/totalDays):0;
 var behind=expected-done;
 var daysLeft=totalDays?Math.max(0,totalDays-elapsed+1):0;
 var perDay=remain<=0?0:(totalDays?Math.ceil(remain/Math.max(1,daysLeft)):1);
 var logged=(tr.log&&tr.log[t])||0;
 var started=diffDays(start,t)>=0;
 var todayNeed=started?Math.max(0,perDay-logged):0;
 return {done:done,total:total,remain:remain,pct:pct(done,total),expected:expected,behind:behind,
   perDay:perDay,end:end,totalDays:totalDays,elapsed:elapsed,complete:remain<=0,loggedToday:logged,
   todayNeed:todayNeed,started:started};
}
function trackCard(tr){
 var p=tp(tr);
 var cls=p.complete?'ok':(p.behind>0?'late':(p.behind<0?'ahead':'ok'));
 var stat;
 if(p.complete) stat='خلصت ✓';
 else if(!p.started) stat='يبدأ '+fmtD(tr.start||TODAY());
 else if(p.behind>0) stat='متأخر '+p.behind+' '+(tr.mode==='days'?dw(p.behind):'درس')+' · محتاج '+p.perDay+' في اليوم';
 else if(p.behind<0) stat='متقدم '+(-p.behind)+' · محتاج '+p.perDay+' في اليوم';
 else stat='ماشي على الجدول · '+p.perDay+' في اليوم';
 return '<div class="track"><div class="th"><span class="tn">'+esc(tr.name)+'</span>'
  +(tr.mode==='days'?'<button class="btn sm" data-act="trackinc" data-id="'+tr.id+'">+1</button>':'<button class="btn sm" data-act="lessons" data-id="'+tr.id+'">الدروس</button>')
  +'<button class="xbtn'+(arm.id===tr.id?' armed':'')+'" data-act="trackdel" data-id="'+tr.id+'">✕</button></div>'
  +'<div class="tm">'+p.done+' من '+p.total+' '+(tr.mode==='days'?'يوم':'درس')+(p.end?' · لآخر '+fmtD(p.end):'')+(tr.mode!=='days'&&!p.complete?' · جاي: '+esc(lessonName(tr,p.done+1)):'')+'</div>'
  +'<div class="bar"><i style="width:'+p.pct+'%"></i></div>'
  +'<div class="tstat '+cls+'">'+stat+'</div></div>';
}
function trackForm(kind,label){
 if(kind==='course'){
  return '<form class="form card" data-form="track" data-kind="course"><div class="lbl">'+label+'</div>'
   +'<input class="inp" name="name" placeholder="اسم الكورس أو السلسلة">'
   +'<div><div class="lbl">عدد الدروس أو الحلقات</div><input class="inp" type="number" inputmode="numeric" name="total" placeholder="مثال: 30"></div>'
   +'<div><div class="lbl">عايز تخلصه في كام يوم؟ (اختياري — لو سيبتها فاضي: درس كل يوم)</div><input class="inp" type="number" inputmode="numeric" name="days" placeholder="مثال: 20"></div>'
   +'<button class="btn solid wide" type="submit">أضف</button></form>';
 }
 return '<form class="form card" data-form="track" data-kind="'+kind+'"><div class="lbl">'+label+'</div>'
  +'<input class="inp" name="name" placeholder="الاسم">'
  +'<div class="frow"><select class="inp" name="mode"><option value="days">المدة بالأيام</option><option value="lessons">المدة بالدروس</option></select>'
  +'<input class="inp" type="number" inputmode="numeric" name="total" placeholder="المدة"></div>'
  +'<div><div class="lbl">آخر يوم (اختياري)</div><input class="inp" type="date" name="deadline"></div>'
  +'<button class="btn solid wide" type="submit">أضف</button></form>';
}
