/* ================= section detail (from the report) ================= */
function perLabel(){ return RP==='w'?'الأسبوع':(RP==='m'?'الشهر':fmtL(CUR)); }
function perLabelLong(){
 if(RP==='w'){ var ws1=weekStart(rpAnchorW()); return 'الأسبوع '+fmtD(ws1)+' – '+fmtD(ymd(addDays(parseD(ws1),6))); }
 if(RP==='m'){ var d0=parseD(rpAnchorM()+'-01'); return AR_M[d0.getMonth()]+' '+d0.getFullYear(); }
 return fmtL(CUR);
}
function prayerPeriod(days){
 var f={},sum={done:0,total:0,jam:0,tak:0,inf:0,outf:0};
 FARDS.forEach(function(fa){ f[fa.k]={n:fa.n,done:0,total:0,jam:0,tak:0,inf:0,outf:0}; });
 var nf={qiyam:{d:0,t:0,rak:0,goal:(S.prayer.tah.target||8)},witr:{d:0,t:0},duha:{d:0,t:0}};
 days.forEach(function(d){
  if(d>TODAY()||!dayHasData(d)) return;
  var p=plog(d);
  FARDS.forEach(function(fa){
   var o=p[fa.k]||{},st=o.st||'',x=f[fa.k];
   x.total++; sum.total++;
   if(st){ x.done++; sum.done++;
    if(st==='in'){ x.inf++; sum.inf++; } else { x.outf++; sum.outf++; }
    if(o.j==='j'){ x.jam++; sum.jam++; }
    if(o.tk){ x.tak++; sum.tak++; }
   }
  });
  nf.qiyam.t++; nf.witr.t++; nf.duha.t++;
  if((p.tah||0)>=nf.qiyam.goal){ nf.qiyam.d++; nf.qiyam.rak+=(p.tah||0); }
  if(p.witr) nf.witr.d++;
  if(p.duha) nf.duha.d++;
 });
 return {f:f,sum:sum,nf:nf};
}
function srowHTML(done,total,title,val){
 var ok=total>0&&done>=total;
 return '<div class="srow wide '+(ok?'ok':'bad')+'"><span class="stc '+(ok?'ok':'no')+'"></span>'
  +'<span class="sn">'+esc(title)+'</span><span class="sb"><i style="width:'+pct(done,total)+'%"></i></span>'
  +'<span class="sv">'+(val||(done+' من '+total))+'</span></div>';
}
R.sec=function(){
 var sec=arg||'الصلاة',days=rpDays(),per=perLabel(),h='';
 if(sec==='الصلاة'){
  var P=prayerPeriod(days);
  var nfD=P.nf.witr.d+P.nf.duha.d+P.nf.qiyam.d,nfT=P.nf.witr.t+P.nf.duha.t+P.nf.qiyam.t;
  h+='<div class="hero"><div class="hl">الصلاة · '+perLabelLong()+'</div>'
   +'<div class="hv">'+(P.sum.done+nfD)+' <small>من '+(P.sum.total+nfT)+'</small></div>'
   +'<div class="bar"><i style="width:'+pct(P.sum.done+nfD,P.sum.total+nfT)+'%"></i></div>'
   +'<div class="hl" style="margin-top:8px">الفروض '+P.sum.done+' من '+P.sum.total+' · النوافل '+nfD+' من '+nfT+'</div>'
   +'<div class="hl" style="margin-top:8px">في الوقت '+P.sum.inf+' · برا الوقت '+P.sum.outf+' · جماعة '+P.sum.jam+' · تكبيرة '+P.sum.tak+'</div></div>';
  h+='<section class="card"><div class="cardhead"><h2>الفروض</h2><span class="pill'+(P.sum.done<P.sum.total?' red':'')+'">'+P.sum.done+' من '+P.sum.total+'</span></div>';
  FARDS.forEach(function(fa){
   var x=P.f[fa.k];
   h+=srowHTML(x.done,x.total,'صلاة '+x.n,x.done+' من '+x.total);
  });
  h+='<div class="hint">الرقم جنب كل صلاة هو اللي علّمته من اللي كان عليها في '+per+'. اليوم اللي مافيهوش أي تسجيل مش محسوب.</div></section>';
  h+='<section class="card"><div class="cardhead"><h2>الجماعة وتكبيرة الإحرام</h2></div>';
  FARDS.forEach(function(fa){
   var x=P.f[fa.k];
   h+='<div class="kv"><span>'+fa.n+'</span><b>جماعة '+x.jam+' · تكبيرة '+x.tak+' <small style="color:var(--mut);font-weight:600">من '+x.done+'</small></b></div>';
  });
  h+='<div class="kv"><span>الإجمالي</span><b>جماعة '+P.sum.jam+' · تكبيرة '+P.sum.tak+' من '+P.sum.done+'</b></div>';
  h+='<div class="hint">العدّ على الفروض اللي علّمتها بس. التكبيرة بتتسجل لما تعلّمها في الشاشة.</div></section>';
  var nf=P.nf;
  h+='<section class="card"><div class="cardhead"><h2>النوافل</h2><span class="pill">'+(nf.witr.d+nf.duha.d+nf.qiyam.d)+' من '+(nf.witr.t+nf.duha.t+nf.qiyam.t)+'</span></div>';
  h+=srowHTML(nf.witr.d,nf.witr.t,'صلاة الوتر',nf.witr.d+' من '+nf.witr.t);
  h+=srowHTML(nf.duha.d,nf.duha.t,'صلاة الضحى',nf.duha.d+' من '+nf.duha.t);
  h+=srowHTML(nf.qiyam.d,nf.qiyam.t,'قيام الليل',nf.qiyam.d+' من '+nf.qiyam.t+' ليلة');
  h+='<div class="hint">الوتر والضحى والقيام كلهم في مهام اليوم، ومحسوبين في رقم الصلاة فوق. ليلة القيام بتتحسب لما توصل للهدف ('+nf.qiyam.goal+' ركعة) · مجموعك '+nf.qiyam.rak+' ركعة في '+per+'.</div></section>';
  return h;
 }
 if(sec==='الصيام'){
  var scopeDays=(RP==='d')?weekDays(CUR):days;
  var schedAll=scopeDays.filter(isFastDay),st=fastStat(scopeDays);
  var scopeWord=(RP==='d')?'الأسبوع':(RP==='w'?'الأسبوع':'الشهر');
  h+='<div class="hero"><div class="hl">الصيام · '+perLabelLong()+'</div>';
  if(RP==='d'){
   h+='<div class="hv">'+(fastDone(CUR)?'1':'0')+' <small>يوم صمت</small></div>'
    +'<div class="hl" style="margin-top:8px">'+(isFastDay(CUR)?('من أيام الصيام · '+fastWhy(CUR)):'مش من أيام الصيام')+'</div></div>';
  } else if(st.total){
   h+='<div class="hv">'+st.done+' <small>من '+st.total+'</small></div>'
    +'<div class="bar"><i style="width:'+pct(st.done,st.total)+'%"></i></div>'
    +'<div class="hl" style="margin-top:8px">أيام الصيام: الاتنين والخميس + 13 و14 و15 هجري</div></div>';
  } else {
   h+='<div class="hv">0 <small>من 0</small></div>'
    +'<div class="hl" style="margin-top:8px">مفيش أيام صيام في الفترة دي</div></div>';
  }
  if(RP==='d'){
   h+='<section class="card"><div class="cardhead"><h2>'+fmtL(CUR)+'</h2><span class="pill">'+(isFastDay(CUR)?fastWhy(CUR):'مش من أيام الصيام')+'</span></div>'
    +(CUR<=TODAY()?fastOpts(CUR):'<div class="hint">اليوم ده لسه ما جاش.</div>')
    +'<div class="hint">تقدر تسجل صيام أي يوم براحتك، مش لازم يكون من الأيام اللي فوق.</div></section>';
  }
  h+='<section class="card"><div class="cardhead"><h2>أيام الصيام في '+scopeWord+'</h2><span class="pill'+(st.done<st.total?' red':'')+'">'+st.done+' من '+st.total+'</span></div>';
  if(!schedAll.length) h+='<div class="empty">مفيش أيام صيام في '+scopeWord+' ده.</div>';
  schedAll.forEach(function(d){
   var fut=d>TODAY(),v=fastState(d);
   h+='<div class="srow wide '+(v==='y'?'ok':(fut?'':'bad'))+'" data-act="fastcyc" data-d="'+d+'">'
    +'<span class="stc '+(v==='y'?'ok':(fut?'na':'no'))+'"></span>'
    +'<span class="sn">'+fmtL(d)+'<br><small style="color:var(--mut);font-weight:600;font-size:11.5px">'+fastWhyShort(d)+'</small></span>'
    +'<span class="sv">'+(fut?'—':fastStateWord(d))+'</span></div>';
  });
  h+='<div class="hint">دوس على أي يوم تحوّل حالته: صمت ← مصمتش ← فاضي. والأيام البيض هي 13 و14 و15 من كل شهر هجري.</div></section>';
  h+='<section class="card"><div class="cardhead"><h2>'+(RP==='d'?'الأسبوع':'كل أيام الفترة')+'</h2></div><div class="wk'+(scopeDays.length>10?' wkbig':'')+'">';
  scopeDays.forEach(function(d){
   var v=fastState(d),dv=parseD(d),fut=d>TODAY();
   h+='<button class="wday'+(v==='y'?' on':'')+(v==='n'?' no':'')+(d===TODAY()?' today':'')+(fut?' off':'')+(isFastDay(d)?' sch':'')+'" data-act="fastcyc" data-d="'+d+'">'
    +'<span>'+WSHORT[dv.getDay()]+'</span><b>'+(fut?'—':(v==='y'?'✓':dv.getDate()))+'</b><i class="fd"></i></button>';
  });
  h+='</div><div class="hint">النقطة تحت اليوم معناها إنه من أيام الصيام. دوس على أي يوم يتحول: صمت ← مصمتش ← فاضي.</div></section>';
  h+='<section class="card"><div class="cardhead"><h2>المجموع</h2></div>'
   +'<div class="kv"><span>في '+scopeWord+'</span><b>'+st.fasted+' يوم صمت</b></div>'
   +'<div class="kv"><span>من الأول خالص</span><b>'+fastCount()+' يوم صمت</b></div>'
   +'<div class="hint">كل يوم علّمته «صمت» محسوب هنا، ومسجل في تقرير اليوم اللي صمته.</div></section>';
  return h;
 }
 var agg=perAgg(days);
 if(sec==='الصدقة'){
  var sd=agg.sadaqa;
  h+='<div class="hero"><div class="hl">الصدقة · '+perLabelLong()+'</div><div class="hv">'+sd.given+' <small>مرة مسجلة</small></div>'
   +'<div class="hl" style="margin-top:8px">الهدف '+sd.goal+' في الأسبوع</div></div>';
  h+='<section class="card"><div class="cardhead"><h2>أسبوع بأسبوع</h2><span class="pill'+(sd.ok<sd.weeks?' red':'')+'">'+sd.ok+' كامل من '+sd.weeks+'</span></div>';
  var wk={};
  days.forEach(function(d){ if(d>TODAY()||!dayHasData(d)) return; var w0=weekStart(d); wk[w0]=(wk[w0]||0); var c=S.sadaqa.log[d]||0; if(c>0) wk[w0]+=c; });
  Object.keys(wk).sort().forEach(function(w){
   var c=wk[w],ok=c>=sd.goal;
   h+='<div class="srow wide '+(ok?'ok':'bad')+'"><span class="stc '+(ok?'ok':'no')+'"></span>'
    +'<span class="sn">أسبوع '+fmtD(w)+' – '+fmtD(ymd(addDays(parseD(w),6)))+'</span>'
    +'<span class="sv">'+c+' من '+sd.goal+'</span></div>';
  });
  h+='<div class="hint">الهدف مرتين في الأسبوع، مش كل يوم، فمش بيتحسب عليك فرق في الأيام اللي مافيهاش صدقة.</div></section>';
  return h;
 }
 var rows=Object.keys(agg.item).map(function(k){ return agg.item[k]; }).filter(function(x){ return x.sec===sec; });
 rows.sort(function(a,b){ return (a.done/a.total)-(b.done/b.total) || b.total-a.total; });
 h+='<div class="hero"><div class="hl">'+esc(sec)+' · '+perLabelLong()+'</div>'
  +'<div class="hv">'+rows.reduce(function(n,x){ return n+x.done; },0)+' <small>من '+rows.reduce(function(n,x){ return n+x.total; },0)+'</small></div></div>';
 h+='<section class="card"><div class="cardhead"><h2>حاجة حاجة</h2><span class="pill">'+rows.length+'</span></div>';
 if(!rows.length) h+='<div class="empty">مفيش حاجة مسجلة في القسم ده في '+per+'.</div>';
 rows.forEach(function(x){ h+=srowHTML(x.done,x.total,x.title,x.done+' من '+x.total); });
 h+='<div class="hint">الأرقام من تسجيلك انت في '+per+'.</div></section>';
 return h;
};
