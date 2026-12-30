/* ================= constants ================= */
var FARDS=[{k:'fajr',n:'الفجر'},{k:'dhuhr',n:'الظهر'},{k:'asr',n:'العصر'},{k:'maghrib',n:'المغرب'},{k:'isha',n:'العشاء'}];
var SUNAN=[{k:'fajr_b',n:'سنة الفجر القبلية',t:2,u:1},{k:'dhuhr_b',n:'سنة الظهر القبلية',t:4,u:2},{k:'dhuhr_a',n:'سنة الظهر البعدية',t:2,u:1},{k:'maghrib_a',n:'سنة المغرب البعدية',t:2,u:1},{k:'isha_a',n:'سنة العشاء البعدية',t:2,u:1}];
function rakahWord(t){ return t===2?'ركعتين':(t===4?'4 ركعات':(t+' ركعة')); }
function migratePrayer(d){
 if(d.pv>=2) return false;
 var log=(d.prayer&&d.prayer.log)||{};
 for(var day in log){ var o=log[day]; if(!o||!o.sunan) continue;
  for(var i=0;i<SUNAN.length;i++){ var g=SUNAN[i],raw=o.sunan[g.k]||0; if(!raw) continue;
   var per=g.t/g.u; o.sunan[g.k]=Math.min(g.u,Math.floor(raw/per)); }
 }
 d.pv=2; return true;
}
var QACTS=[{k:'read',n:'قراءة',u:'صفحة'},{k:'review',n:'مراجعة',u:'صفحة'},{k:'hifz',n:'حفظ',u:'صفحة'},{k:'listen',n:'سماع',u:'دقيقة'}];
var JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402];
function juzOf(p){var j=1;for(var i=0;i<JUZ.length;i++){if(p>=JUZ[i])j=i+1;}return j;}
function revCfg(){
 if(!S.rev||typeof S.rev!=='object') S.rev={from:2,to:401,start:'2026-12-13',end:'2027-02-07',split:'perday',perDay:8};
 var c=S.rev;
 c.from=clamp(num(c.from,2),1,604); c.to=clamp(num(c.to,401),1,604);
 if(c.to<c.from) c.to=c.from;
 if(!c.start||!/^\d{4}-\d{2}-\d{2}$/.test(c.start)) c.start=TODAY();
 if(!c.end||!/^\d{4}-\d{2}-\d{2}$/.test(c.end)) c.end=c.start;
 if(c.split==='equal'&&c.end<c.start) c.end=c.start;
 if(c.split!=='perday') c.split='equal';
 c.perDay=clamp(num(c.perDay,7),1,60);
 return c;
}
function juzPageStart(j){ return JUZ[clamp(num(j,1),1,20)-1]; }
function juzPageEnd(j){ var i=clamp(num(j,1),1,20); return JUZ[i]-1; }
function revPlan(){
 var c=revCfg(),out=[],total=Math.max(1,c.to-c.from+1),d0=parseD(c.start),p=c.from,i;
 if(c.split==='perday'){
  var step=c.perDay,left=total;
  for(i=0;i<400&&left>0;i++){
   var n2=Math.min(step,left),to2=p+n2-1;
   out.push({i:i+1,date:ymd(addDays(d0,i)),from:p,to:to2,pages:n2});
   p=to2+1; left-=n2;
  }
 } else {
  var days=Math.max(1,diffDays(c.start,c.end)+1);
  var base=Math.floor(total/days),extra=total-base*days;
  for(i=0;i<days;i++){
   var n3=base+(i>=days-extra?1:0);
   if(n3<=0){ out.push({i:i+1,date:ymd(addDays(d0,i)),from:p,to:p-1,pages:0}); continue; }
   var to3=p+n3-1;
   out.push({i:i+1,date:ymd(addDays(d0,i)),from:p,to:to3,pages:n3});
   p=to3+1;
  }
 }
 out.forEach(function(x){ x.juz=juzOf(x.from); x.juz2=juzOf(Math.max(x.from,x.to)); });
 return {days:out,n:out.length,total:total};
}
function planDay(date){ var r=revPlan().days; for(var i=0;i<r.length;i++){ if(r[i].date===date) return r[i]; } return null; }
