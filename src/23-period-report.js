/* ================= period report: day / week / month ================= */
var RP='d', RPW='', RPM='';
function rpAnchorW(){ return RPW||CUR||TODAY(); }
function rpAnchorM(){ return RPM||String(CUR||TODAY()).slice(0,7); }
function rpSwitch(){
 function b(p,l){ return '<button class="seg'+(RP===p?' on':'')+'" data-act="rper" data-p="'+p+'">'+l+'</button>'; }
 return '<div class="btnrow" style="margin:2px 0 6px">'+b('d','يوم')+b('w','أسبوع')+b('m','شهر')+'</div>';
}
function rpShift(dir){
 if(RP==='w'){ RPW=ymd(addDays(parseD(weekStart(rpAnchorW())),7*dir)); }
 else if(RP==='m'){ var d=parseD(rpAnchorM()+'-01'); RPM=ymd(new Date(d.getFullYear(),d.getMonth()+dir,1)).slice(0,7); }
}
function rpHeader(){
 if(RP==='w'){
  var ws=weekStart(rpAnchorW()),we=ymd(addDays(parseD(ws),6)),cur=(ws<=TODAY()&&TODAY()<=we);
  return '<div class="daybar"><button class="dbtn" data-act="rpstep" data-v="-1">›</button>'
   +'<div class="dchip"><span>'+fmtD(ws)+' – '+fmtD(we)+'</span></div>'
   +'<button class="dbtn" data-act="rpstep" data-v="1">‹</button>'
   +(cur?'':'<button class="dtoday" data-act="rpnow">الأسبوع ده</button>')+'</div>';
 }
 var ma=rpAnchorM(),d2=parseD(ma+'-01'),cur2=(ma===TODAY().slice(0,7));
 return '<div class="daybar"><button class="dbtn" data-act="rpstep" data-v="-1">›</button>'
  +'<div class="dchip"><span>'+AR_M[d2.getMonth()]+' '+d2.getFullYear()+'</span></div>'
  +'<button class="dbtn" data-act="rpstep" data-v="1">‹</button>'
  +(cur2?'':'<button class="dtoday" data-act="rpnow">الشهر ده</button>')+'</div>';
}
function rpDays(){
 if(RP==='d') return [CUR];
 if(RP==='w'){ var ws=weekStart(rpAnchorW()),a=[],i; for(i=0;i<7;i++) a.push(ymd(addDays(parseD(ws),i))); return a; }
 var d=parseD(rpAnchorM()+'-01'),y=d.getFullYear(),m=d.getMonth(),last=new Date(y,m+1,0),out=[],j;
 for(j=1;j<=last.getDate();j++) out.push(ymd(new Date(y,m,j)));
 return out;
}
var PER_ACTS={ptask:1,duha:1,witr:1,qiyam:1,fast:1,wtask:1,wirdt:1,qtask:1,plantick:1,gymtask:1,ath:1,athp:1,sadaqa:1};
function perAgg(days){
 var sec={},item={},sum={done:0,total:0},withData=0,per=[],sad={given:0,weeks:{},wkSet:{}};
 days.forEach(function(d){
  if(d>TODAY()){ per.push({d:d,future:true}); return; }
  var has=dayHasData(d),r=dayReport(d);
  per.push({d:d,pct:r.pct,done:r.done,total:r.total,has:has});
  if(!has) return;
  withData++;
  var sc0=S.sadaqa.log[d]||0,wk0=weekStart(d);
  sad.wkSet[wk0]=1;
  if(sc0>0){ sad.given++; sad.weeks[wk0]=(sad.weeks[wk0]||0)+sc0; }
  dayItems(d).forEach(function(it){
   if(!PER_ACTS[it.act]) return;
   var k=secOf(it);
   if(it.act==='fast'||it.id==='fast'){ sum.total++; if(it.done) sum.done++; return; }
   if(it.act!=='sadaqa'){ sum.total++; if(it.done) sum.done++;
     var so=sec[k]||(sec[k]={name:k,done:0,total:0}); so.total++; if(it.done) so.done++; }
   if(it.act==='sadaqa') return;
   var o=item[it.id]||(item[it.id]={title:(it.id==='plan'?'مراجعة الورد':it.title),sec:k,done:0,total:0});
   o.total++; if(it.done) o.done++;
  });
 });
 var sgoal=S.sadaqa.goal||2,sweeks=Object.keys(sad.wkSet),sok=0;
 sweeks.forEach(function(w){ if((sad.weeks[w]||0)>=sgoal) sok++; });
 return {sec:sec,item:item,sum:sum,withData:withData,per:per,
   sadaqa:{given:sad.given,weeks:sweeks.length,ok:sok,goal:sgoal}};
}
function sadaqaWeekCount(ws){ var n0=0,i0; for(i0=0;i0<7;i0++){ n0+=(S.sadaqa.log[ymd(addDays(parseD(ws),i0))]||0); } return n0; }
function sadaqaRowHTML(given,goal,weeksOk,weeks,scope){
 var ok=(scope==='m')?(weeks>0&&weeksOk>=weeks):(given>=goal);
 var val=(scope==='m')?(weeksOk+' أسبوع من '+weeks):(Math.min(given,goal)+' من '+goal);
 var frac=(scope==='m')?pct(weeksOk,weeks):pct(Math.min(given,goal),goal);
 return '<div class="srow '+(ok?'ok':'bad')+'" data-act="secdet" data-sec="الصدقة"><span class="sn">الصدقة <small style="color:var(--mut);font-weight:600;font-size:11.5px">أسبوعي</small></span>'
  +'<span class="sb"><i style="width:'+frac+'%"></i></span><span class="sv">'+val+'</span></div>';
}
/* الصيام بقى في التقارير: سطر أسبوعي زي الصدقة، وتفاصيله في شاشة القسم */
function weekDays(ds){ var ws=weekStart(ds),a=[],i; for(i=0;i<7;i++) a.push(ymd(addDays(parseD(ws),i))); return a; }
function fastStat(days){
 var past=days.filter(function(d){ return d<=TODAY(); }),sched=past.filter(isFastDay);
 return {done:sched.filter(fastDone).length,total:sched.length,fasted:days.filter(fastDone).length};
}
function fastRowHTML(st){
 var ok=st.total>0&&st.done>=st.total;
 var val=st.total?(st.done+' من '+st.total):'مفيش أيام';
 return '<div class="srow '+(st.total?(ok?'ok':'bad'):'')+'" data-act="secdet" data-sec="الصيام"><span class="sn">الصيام</span>'
  +'<span class="sb"><i style="width:'+pct(st.done,st.total)+'%"></i></span><span class="sv">'+val+'</span></div>';
}
function perSummary(agg,label){
 var p=agg.sum.total?pct(agg.sum.done,agg.sum.total):0;
 var okD=agg.per.filter(function(x){ return x.has&&x.pct>=60; }).length;
 var best=null,worst=null;
 agg.per.forEach(function(x){ if(!x.has) return; if(!best||x.pct>best.pct) best=x; if(!worst||x.pct<worst.pct) worst=x; });
 var h='<div class="hero"><div class="hl">'+label+'</div><div class="hv">'+p+'% <small>· خلصت '+agg.sum.done+' من '+agg.sum.total+'</small></div>'
  +'<div class="bar"><i style="width:'+p+'%"></i></div>'
  +'<div class="hl" style="margin-top:8px">'+agg.withData+' يوم فيه تسجيل · عدّيت 60% في '+okD+' منهم</div></div>'
  +'<div class="hint" style="margin:-2px 0 8px">النسبة دي = اللي علّمته ÷ اللي كان عليك في '+label+'. مفيش رقم هنا محسوب غير من تسجيلك.</div>';
 var lines='';
 if(best) lines+='<div class="kv"><span>أحسن يوم</span><b>'+fmtL(best.d)+' · '+best.pct+'%</b></div>';
 if(worst&&worst!==best) lines+='<div class="kv"><span>أقل يوم</span><b>'+fmtL(worst.d)+' · '+worst.pct+'%</b></div>';
 var ks=SEC_ORDER.filter(function(k){ return agg.sec[k]&&agg.sec[k].total; }),bs=null,ws2=null;
 ks.forEach(function(k){ var sc=agg.sec[k],q=sc.done/sc.total;
  if(!bs||q>bs.q) bs={k:k,q:q,s:sc};
  if(!ws2||q<ws2.q) ws2={k:k,q:q,s:sc}; });
 if(bs&&bs.q>=1) lines+='<div class="kv"><span>أقوى قسم</span><b>'+bs.k+' · كامل</b></div>';
 if(ws2&&ws2.q<1) lines+='<div class="kv"><span>أضعف قسم</span><b>'+ws2.k+' · '+pct(ws2.s.done,ws2.s.total)+'%</b></div>';
 if(lines) h+='<section class="card"><div class="cardhead"><h2>الخلاصة</h2></div>'+lines+'</section>';
 return h;
}
function perMissCard(agg){
 var rows=Object.keys(agg.item).map(function(k){ return agg.item[k]; }).filter(function(x){ var ms=x.total-x.done; return x.total>=2&&ms>=2&&ms/x.total>=0.3; });
 rows.sort(function(a,b){ var ma=a.total-a.done,mb=b.total-b.done; if(mb!==ma) return mb-ma; return (a.done/a.total)-(b.done/b.total); });
 var h='<section class="card"><div class="cardhead"><h2>اللي بتقصّر فيه</h2><span class="pill'+(rows.length?' red':'')+'">'+(rows.length?rows.length+' حاجة':'تمام ✓')+'</span></div>';
 if(!rows.length){ return h+'<div class="hint">مفيش حاجة ثابتة بتفوّتها في الفترة دي.</div></section>'; }
 rows.slice(0,5).forEach(function(x){
  h+='<div class="srow wide bad"><span class="stc no"></span><span class="sn">'+esc(x.title)+'</span><span class="sv">فاتتك '+(x.total-x.done)+' من '+x.total+'</span></div>';
 });
 if(rows.length>5) h+='<div class="hint">وفيه '+(rows.length-5)+' حاجة تانية فاتتك مرة أو أكتر.</div>';
 return h+'<div class="hint">الأرقام من تسجيلك انت في الفترة دي.</div></section>';
}
function perSecCard(agg,days){
 var ks=SEC_ORDER.filter(function(k){ return agg.sec[k]; });
 var okN=ks.filter(function(k){ return agg.sec[k].done>=agg.sec[k].total; }).length;
 var h='<section class="card"><div class="cardhead"><h2>أقسامك</h2><span class="pill">'+okN+' تمام من '+ks.length+'</span></div>';
 ks.forEach(function(k){ h+=repRow(agg.sec[k]); });
 var sd2=agg.sadaqa;
 if(sd2) h+=(RP==='m')?sadaqaRowHTML(sd2.given,sd2.goal,sd2.ok,sd2.weeks,'m'):sadaqaRowHTML(sd2.given,sd2.goal,0,0,'w');
 h+=fastRowHTML(fastStat(days));
 return h+'<div class="hint">الغامق يعني خلصت القسم كله في الفترة، والفاتح يعني فاضل فيه.</div></section>';
}
function periodView(){
 var days=rpDays(),agg=perAgg(days);
 var h=rpHeader()+perSummary(agg,RP==='w'?'تقرير الأسبوع':'تقرير الشهر');
 if(RP==='w'){
  h+='<section class="card"><div class="cardhead"><h2>يوم بيوم</h2><span class="pill">'+agg.withData+' يوم مسجل</span></div><div class="wk">';
  agg.per.forEach(function(x){
   var dd=parseD(x.d),cls=x.future?'off':(!x.has?'no':(x.pct>=60?'on':'no'));
   h+='<button class="wday '+cls+'" data-act="rday" data-d="'+x.d+'"><span>'+WSHORT[dd.getDay()]+'</span><b>'+(x.future?'—':(x.has?x.pct+'%':'—'))+'</b></button>';
  });
  h+='</div><div class="hint">دوس على أي يوم يفتح تقريره. الغامق يعني عدّيت 60% فيه.</div></section>';
 } else {
  h+='<section class="card"><div class="cardhead"><h2>خريطة الشهر</h2><span class="pill">'+agg.withData+' يوم مسجل</span></div>'+monthMap(rpAnchorM()+'-01')
   +'<div class="hint">كل ما اللون يغمق كل ما اليوم كان أحسن. دوس على أي يوم يفتح تقريره.</div></section>';
 }
 h+=perMissCard(agg)+perSecCard(agg,days);
 return h;
}
function dayAnalysisCard(r,t){
 var short=r.sections.filter(function(x){ return x.done<x.total; });
 short.sort(function(a,b){ return (b.total-b.done)-(a.total-a.done); });
 var h='<section class="card"><div class="cardhead"><h2>تحليل اليوم</h2><span class="pill'+(short.length?' red':'')+'">'+(short.length?r.pct+'%':'تمام ✓')+'</span></div>';
 if(!short.length) return h+'<div class="hint">خلصت كل حاجة النهاردة، مفيش حاجة مقصّر فيها.</div></section>';
 var full=r.sections.filter(function(x){ return x.done>=x.total; }).map(function(x){ return x.name; });
 var miss=short.reduce(function(n,x){ return n+x.short.length; },0);
 h+='<div class="kv"><span>أكتر حاجة ناقصة</span><b>'+esc(short[0].name)+' · فاضلك '+(short[0].total-short[0].done)+'</b></div>';
 h+='<div class="kv"><span>فاضل</span><b>'+miss+' حاجة في '+short.length+' أقسام</b></div>';
 if(full.length) h+='<div class="kv"><span>خلصت كامل</span><b>'+esc(full.join(' · '))+'</b></div>';
 var prev=0,pn=0,i,dd;
 for(i=1;i<=7;i++){ dd=ymd(addDays(parseD(t),-i)); if(dayHasData(dd)){ prev+=dayReport(dd).pct; pn++; } }
 if(pn>=2){
  var avg=Math.round(prev/pn),diff=r.pct-avg;
  h+='<div class="kv"><span>متوسط آخر '+pn+' يوم</span><b>'+avg+'%'+(diff===0?' · نفس المستوى':(diff>0?' · أعلى '+diff+' نقطة':' · أقل '+(-diff)+' نقطة'))+'</b></div>';
 }
 return h+'<div class="hint">الأرقام كلها من تسجيلك انت في التطبيق.</div></section>';
}
function dayView(){

 var t=CUR,r=dayReport(t),h=dayBar();
 if(t!==TODAY()&&!dayHasData(t)){
  return h+'<section class="card"><div class="empty">مفيش بيانات مسجلة لليوم ده.<br>أي يوم تعلّم فيه حاجة هيتحسب هنا.</div></section>';
 }
 var short=r.sections.filter(function(x){ return x.done<x.total; });
 var full=r.sections.filter(function(x){ return x.done>=x.total; });
 var miss=short.reduce(function(n,x){ return n+x.short.length; },0);
 h+='<div class="hero"><div class="hl">'+(t===TODAY()?'تقرير النهاردة':'تقرير '+fmtD(t))+'</div>'
  +'<div class="hv">'+r.pct+'% <small>· خلصت '+r.done+' من '+r.total+'</small></div>'
  +'<div class="bar"><i style="width:'+r.pct+'%"></i></div>'
  +'<div class="hl" style="margin-top:8px">'+(miss?('فاضل '+miss+' حاجة في '+short.length+' أقسام'):'تمام كله ✓')+'</div></div>';
 h+=dayAnalysisCard(r,t);
 h+='<section class="card"><div class="cardhead"><h2>أقسامك</h2><span class="pill">'+full.length+' تمام · '+short.length+' فاضل</span></div>';
 h+='<div class="hint" style="margin-bottom:2px">كل قسم فيه اللي علّمته من اللي كان عليك. دوس على أي قسم تشوف تفاصيله.</div>';
 r.sections.forEach(function(x){ h+=repRow(x); });
 h+=sadaqaRowHTML(sadaqaWeekCount(weekStart(t)),(S.sadaqa.goal||2),0,0,'w');
 h+=fastRowHTML(fastStat(weekDays(t)));
 h+='<div class="hint">الغامق يعني القسم كامل، والفاتح يعني فاضل فيه حاجة. دوس على أي قسم تشوف تفاصيله.</div></section>';
 if(short.length){
  h+='<section class="card"><div class="cardhead"><h2>اللي فاضل</h2><span class="pill">'+miss+' حاجة</span></div>';
  short.forEach(function(x){
   var more=x.short.length>3?' وغيرها '+(x.short.length-3):'';
   h+='<div class="kv"><span>'+x.name+'</span><b style="color:var(--gold);text-align:left">'+x.short.slice(0,3).join(' · ')+more+'</b></div>';
  });
  h+='<div class="hint">تقدر تعلّم أي حاجة من «مهام اليوم» في الرئيسية.</div></section>';
 } else {
  h+='<section class="card"><div class="empty">خلصت كل حاجة النهاردة 🌿</div></section>';
 }
 var stn=streakNow(),stb=streakBest();
 h+='<section class="card"><div class="cardhead"><h2>السلسلة</h2><span class="pill'+(stn>0?'':' red')+'">'+stn+' '+(stn===1?'يوم':'أيام')+' ورا بعض</span></div>'
  +'<div class="hint">اليوم بيتحسب في السلسلة لو خلصت فيه 60% أو أكتر. أطول سلسلة عندك: '+stb+' '+(stb===1?'يوم':'أيام')+'.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>خريطة الشهر</h2><span class="pill">'+AR_M[parseD(TODAY()).getMonth()]+'</span></div>'
  +monthMap()
  +'<div class="hint">كل ما اللون يغمق كل ما اليوم كان أحسن. دوس على أي يوم تفتح تقريره.</div></section>';
 var i,dd,kk,rr,rows='',agg={},weak='',weakPct=101;
 for(i=6;i>=0;i--){
  dd=addDays(parseD(TODAY()),-i); kk=ymd(dd); rr=dayReport(kk);
  if(!dayHasData(kk)){
   rows+='<div class="kv"><span>'+AR_D[dd.getDay()]+' '+dd.getDate()+' '+AR_M[dd.getMonth()]+'</span><b style="color:var(--mut)">مفيش بيانات</b></div>';
   continue;
  }
  rows+='<div class="kv"><span>'+AR_D[dd.getDay()]+' '+dd.getDate()+' '+AR_M[dd.getMonth()]+'</span><b>'+rr.pct+'% · '+rr.done+' من '+rr.total+'</b></div>';
  rr.sections.forEach(function(x){
   if(!agg[x.name]) agg[x.name]={d:0,t:0};
   agg[x.name].d+=x.done; agg[x.name].t+=x.total;
  });
 }
 h+='<section class="card"><div class="cardhead"><h2>آخر 7 أيام</h2></div>'+rows+'</section>';
 SEC_ORDER.forEach(function(k){
  if(!agg[k]||!agg[k].t) return;
  var pp=Math.round(agg[k].d/agg[k].t*100);
  if(pp<weakPct){ weakPct=pp; weak=k; }
 });
 if(weak){
  h+='<section class="card"><div class="cardhead"><h2>لو تحب تركّز على</h2><span class="pill">'+weak+'</span></div>'
   +'<div class="hint">'+weak+' خلصت منه '+Math.round(weakPct)+'% في آخر أسبوع، وده أقل قسم عندك. خليه أول حاجة في يومك ولو مرة واحدة.</div></section>';
 }
 return h;
};
R.report=function(){
 if(RP==='w'||RP==='m') return rpSwitch()+periodView();
 return rpSwitch()+dayView();
};