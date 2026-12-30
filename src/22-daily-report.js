/* ================= daily report ================= */
var SEC_ORDER=['الصلاة','الصيام','الورد','القرآن','المراجعة','الجيم','الأذكار','الصدقة','الكورسات','المهام'];
function secOf(it){
 var a=it.act;
 if(a==='ptask'||a==='duha'||it.id==='witr'||it.id==='duha') return 'الصلاة';
 if(a==='fast'||it.id==='fast') return 'الصيام';
 if(a==='qiyam') return 'الصلاة';
 if(a==='wtask') return 'القرآن';
 if(a==='wirdt'){ var wsc=wirdFind(String(it.id||'').slice(1)); var wsy=wsc?wirdSec(wsc):'الورد'; return wsy==='الورد'?'القرآن':wsy; }
 if(a==='qtask') return 'القرآن';
 if(a==='plantick') return 'المراجعة';
 if(a==='gymtask') return 'الجيم';
 if(a==='ath'||a==='athp') return 'الأذكار';
 if(a==='sadaqa') return 'الصدقة';
 if(a==='lessondone'||a==='trackinc') return 'الكورسات';
 return 'المهام';
}
function dayReport(d){
 var items=dayItems(d),map={},out=[],done=0;
 items.forEach(function(it){
  if(it.act==='sadaqa'||it.act==='fast'||it.id==='fast') return;
  var k=secOf(it);
  if(!map[k]) map[k]={name:k,done:0,total:0,short:[]};
  map[k].total++;
  if(it.done){ map[k].done++; done++; } else map[k].short.push(it.title);
 });
 SEC_ORDER.forEach(function(k){ if(map[k]) out.push(map[k]); });
 return {done:done,total:items.length,pct:pct(done,items.length),sections:out};
}
function dayHasData(d){
 return !!(Object.keys(plog(d)).length||Object.keys(qlog(d)).length||Object.keys(wlog(d)).length
  ||plog(d).duha||fastState(d)||Object.keys(athlog(d)).length||S.plan.done[d]||(S.gym.done&&S.gym.done[d])
  ||Object.keys(S.gym.sessions[d]||{}).length||S.sadaqa.log[d]||S.tasks.some(function(x){return x.done&&x.due===d;}));
}
function repRow(s){
 var ok=s.done>=s.total;
 return '<div class="srow '+(ok?'ok':'bad')+'" data-act="secdet" data-sec="'+esc(s.name)+'"><span class="sn">'+s.name+'</span>'
  +'<span class="sb"><i style="width:'+pct(s.done,s.total)+'%"></i></span>'
  +'<span class="sv">'+(ok?'تمام ✓':s.done+' من '+s.total)+'</span></div>';
}
function reportCard(){
 var t=CUR,r=dayReport(t);
 if(t!==TODAY()&&!dayHasData(t)){
  return '<section class="card"><div class="cardhead"><h2>تقرير النهاردة</h2></div>'
   +'<div class="hint">مفيش بيانات مسجلة لليوم ده.</div></section>';
 }
 var short=r.sections.filter(function(x){ return x.done<x.total; });
 var h='<section class="card"><div class="cardhead"><h2>تقرير النهاردة</h2>'
  +'<span class="pill">'+r.pct+'%</span></div>'
  +'<div class="bar"><i style="width:'+r.pct+'%"></i></div>';
 if(short.length){
  h+='<div class="hint" style="margin-bottom:4px">فاضل '+short.length+' أقسام من '+r.sections.length+' · خلصت '+r.done+' من '+r.total+'</div>';
  short.slice(0,4).forEach(function(x){ h+=repRow(x); });
 } else {
  h+='<div class="hint" style="margin-top:8px">تمام كله النهاردة ✓ خلصت '+r.done+' من '+r.total+'.</div>';
 }
 h+='<div class="btnrow"><button class="btn solid" data-act="go" data-scr="report">التقرير الكامل</button></div></section>';
 return h;
}