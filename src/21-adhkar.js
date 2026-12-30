/* ================= adhkar + sadaqa ================= */
var ATH=[{k:'morning',n:'أذكار الصباح'},{k:'evening',n:'أذكار المساء'},{k:'sleep',n:'أذكار النوم'}];
var WSHORT={0:'أحد',1:'اثن',2:'ثلا',3:'أرب',4:'خمي',5:'جمع',6:'سبت'};
function athlog(d){ return S.athkar.log[d]||{}; }
function athDone(d,k){ return !!athlog(d)[k]; }
function athPrayDone(d,k){ var a=athlog(d).after||{}; return !!a[k]; }
function athPray(d){ var a=athlog(d).after||{},n=0; FARDS.forEach(function(f){ if(a[f.k])n++; }); return n; }
function athAllDone(d){ var n=athPray(d); ATH.forEach(function(a){ if(athDone(d,a.k))n++; }); return n; }
function weekStart(ds){ var d=parseD(ds),off=(d.getDay()+1)%7; return ymd(addDays(d,-off)); }
function sadaqaWeek(ds){ var ws=weekStart(ds),n=0; for(var i=0;i<7;i++){ n+=S.sadaqa.log[ymd(addDays(parseD(ws),i))]||0; } return n; }
function sadaqaLeft(ds){ return Math.max(0,(S.sadaqa.goal||2)-sadaqaWeek(ds)); }
function athRow(act,k,label,on,sub){
 return '<div class="mrow'+(on?' done':'')+'" data-act="'+act+'" data-k="'+k+'"><span class="mcheck'+(on?' on':'')+'">✓</span>'
  +'<span class="mtxt"><b>'+label+'</b><i>'+(sub||(on?'تم':'لسه'))+'</i></span></div>';
}
R.athkar=function(){
 var t=CUR,h=dayBar();
 h+='<section class="card"><div class="cardhead"><h2>أذكار اليوم</h2><span class="pill">'+athAllDone(t)+' من 8</span></div>';
 ATH.forEach(function(a){ h+=athRow('ath',a.k,a.n,athDone(t,a.k)); });
 h+='<div class="hint">لمسة واحدة على كل ذكر لما تخلصه.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>أذكار بعد الصلاة</h2><span class="pill">'+athPray(t)+' من 5</span></div>';
 FARDS.forEach(function(f){ h+=athRow('athp',f.k,'بعد صلاة '+f.n,athPrayDone(t,f.k)); });
 h+='<div class="hint">علامة لكل صلاة، وكل واحدة ليها سطر لوحده في مهام اليوم.</div></section>';
 return h;
};
R.sadaqa=function(){
 var t=CUR,ws=weekStart(t),nn=sadaqaWeek(t),left=sadaqaLeft(t),goal=S.sadaqa.goal||2,h=dayBar();
 h+='<div class="hero"><div class="hl">'+stc((S.sadaqa.log[t]||0)>0)+'صدقة الأسبوع</div><div class="hv">'+nn+' <small>من '+goal+'</small></div>'
  +'<div class="bar"><i style="width:'+pct(nn,goal)+'%"></i></div>'
  +'<div class="btnrow"><button class="btn solid" data-act="sadaqa">سجّل صدقة النهاردة</button></div></div>';
 h+='<section class="card"><div class="cardhead"><h2>أيام الأسبوع</h2><span class="pill'+(left>0?' red':'')+'">'+(left>0?'فاضل '+left:'خلصت ✓')+'</span></div><div class="wk">';
 for(var i=0;i<7;i++){
  var d=ymd(addDays(parseD(ws),i)),c=S.sadaqa.log[d]||0,dd=parseD(d);
  h+='<button class="wday'+(c?' on':'')+(d===t?' today':'')+'" data-act="sadaqaday" data-d="'+d+'">'
   +'<span>'+WSHORT[dd.getDay()]+'</span><b>'+(c?'✓':dd.getDate())+'</b></button>';
 }
 h+='</div><div class="hint">الهدف مرتين في الأسبوع، والأسبوع يبدأ السبت. دوس على أي يوم تسجّل فيه صدقة، ودوس تاني عشان تشيلها.</div></section>';
 return h;
};