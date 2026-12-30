/* ================= reminders (native bridge) ================= */
function normT(v){
 v=String(v==null?'':v).replace(/[^0-9:]/g,'');
 if(!v) return '';
 var p=v.split(':'),h,m;
 if(p.length>1){ h=num(p[0],-1); m=num(p[1],0); }
 else { var n=num(v,-1); if(n<0) return '';
   if(v.length<=2){ h=n; m=0; } else { h=Math.floor(n/100); m=n%100; } }
 if(h<0||h>23||m<0||m>59) return '';
 return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;
}
function remDefault(id,t){ if(!S.rem[id]) S.rem[id]={on:false,t:t}; return S.rem[id]; }
function nextAt(hhmm){
 var p=String(hhmm||'09:00').split(':'),h=num(p[0],9),m=num(p[1],0);
 var now=new Date(),d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m,0,0);
 if(d.getTime()<=now.getTime()) d=new Date(d.getTime()+86400000);
 return d.getTime();
}
function buildSchedule(){
 var out=[],now=Date.now();
 function add(id,title,when){
   var r=S.rem[id]; if(!r||!r.on||!r.t)return;
   var at;
   if(when){ var q=String(when).split('-'); at=new Date(+q[0],+q[1]-1,+q[2],num(String(r.t).split(':')[0],9),num(String(r.t).split(':')[1],0),0,0).getTime(); }
   else at=nextAt(r.t);
   if(at<=now)return;
   out.push({id:id,title:title,at:at,repeat:when?0:1,t:r.t});
 }
 if(S.notify!==false){
   var qt=(S.quiet&&S.quiet.t)||'07:00';
   if(S.quiet&&S.quiet.on){
    out.push({id:'digest',title:digestTitle(),at:nextAt(qt),repeat:1,t:qt});
   } else {
    add('wird','ورد النهاردة');
    add('review','مراجعة القرآن');
    add('tahajjud','قيام الليل');
    S.tasks.forEach(function(x){ if(!x.done&&x.due) add('task:'+x.id,'تاسك: '+x.title,x.due); });
    S.tracks.forEach(function(tr){ var p=tp(tr); if(!p.complete) add('track:'+tr.id,tr.name); });
   }
   var wr=S.rem.witr||{on:true,t:'22:30'};
   if(wr.on!==false){ var wt2=wr.t||'22:30'; out.push({id:'witr',title:'الوتر قبل ما تنام',at:nextAt(wt2),repeat:1,t:wt2}); }
   if(S.prayer.alerts!==false){
    var before=num(S.prayer.before,15),di;
    for(di=0;di<7;di++){
     var pd=ymd(addDays(new Date(),di)),pt=ptimes(pd);
     ['fajr','dhuhr','asr','maghrib','isha'].forEach(function(k){
      var at=parseD(pd).getTime()+Math.round((pt[k]*60-before)*60000);
      if(at>now) out.push({id:'pt_'+k+'_'+pd,title:'صلاة '+PNAMES[k]+' بعد '+before+' دقيقة',at:at,repeat:0,t:hhmm(pt[k])});
     });
    }
   }
 }
 var sr=S.secRem||{};
 Object.keys(sr).forEach(function(k){ (sr[k]||[]).forEach(function(r){
  if(r.on&&r.t) out.push({id:'sr:'+r.id,title:r.title,at:nextAt(r.t),repeat:1,t:r.t});
 }); });
 return out;
}
function digestTitle(){
 try{
  var r=dayReport(TODAY()),left=Math.max(0,r.total-r.done);
  if(!left) return 'Hamo Day · خلصت كل حاجة النهاردة ✓';
  return 'Hamo Day · فاضل '+left+' حاجة النهاردة';
 }catch(e){ return 'Hamo Day'; }
}
var __wpKey='';
function widgetData(){
 var days={},i,d;
 for(i=0;i<7;i++){
  d=ymd(addDays(new Date(),i));
  var tt=ptimes(d),arr=[];
  ['fajr','dhuhr','asr','maghrib','isha'].forEach(function(k){ arr.push([k,PNAMES[k],hhmm(tt[k])]); });
  days[d]=arr;
 }
 return {city:cityOf().n,days:days};
}
function pushWidget(){
 try{
  if(typeof AndroidApp==='undefined'||!AndroidApp.setWidget) return;
  var key=TODAY()+'|'+cityOf().k;
  if(key===__wpKey) return;
  __wpKey=key;
  AndroidApp.setWidget(JSON.stringify(widgetData()));
 }catch(e){}
}
function syncReminders(){
 pushWidget();
 try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.setReminders) AndroidApp.setReminders(JSON.stringify(buildSchedule())); }catch(e){}
}