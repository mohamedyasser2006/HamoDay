/* ================= events ================= */
var arm={id:'',t:0};
function armedOnce(id){
 var now=Date.now();
 if(arm.id===id&&now-arm.t<5000){ arm={id:'',t:0}; return true; }
 arm={id:id,t:now}; toast('دوس تاني عشان تمسح'); render(); return false;
}
function findTask(id){ for(var i=0;i<S.tasks.length;i++){ if(S.tasks[i].id===id) return S.tasks[i]; } return null; }
function findTrack(id){ for(var i=0;i<S.tracks.length;i++){ if(S.tracks[i].id===id) return S.tracks[i]; } return null; }
function findLec(id){ for(var i=0;i<S.lectures.length;i++){ if(S.lectures[i].id===id) return S.lectures[i]; } return null; }

document.addEventListener('click',function(e){
 var el=e.target&&e.target.closest?e.target.closest('[data-act]'):null;
 if(!el) return;
 var a=el.getAttribute('data-act'),k=el.getAttribute('data-k'),id=el.getAttribute('data-id'),
     n=num(el.getAttribute('data-n'),0),d=el.getAttribute('data-d'),t=CUR;
 var __bd=dayReport(CUR).done;
 switch(a){
  case 'go': go(el.getAttribute('data-scr'),el.getAttribute('data-h')||null); break;
  case 'lessoninc': { var tl=findTrack(id); if(tl){ var ln2=num(el.getAttribute('data-n'),1);
     tl.done=Math.max(tl.done||0,ln2); tl.log=tl.log||{}; tl.log[t]=(tl.log[t]||0)+1; save(); render(); } break; }
  case 'lessondone': { var tl2=findTrack(id),ln3=num(el.getAttribute('data-n'),1);
     if(tl2){ tl2.log=tl2.log||{};
       if((tl2.done||0)>=ln3){ tl2.done=ln3-1; tl2.log[t]=Math.max(0,(tl2.log[t]||0)-1); }
       else { tl2.done=ln3; tl2.log[t]=(tl2.log[t]||0)+1; }
       save(); render(); } break; }
  case 'lessons': { go('lessons',id); break; }
  case 'dayprev': openPrayer=''; CUR=ymd(addDays(parseD(CUR),-1)); render(); window.scrollTo(0,0); break;
  case 'daynext': openPrayer=''; CUR=ymd(addDays(parseD(CUR),1)); render(); window.scrollTo(0,0); break;
  case 'daytoday': openPrayer=''; CUR=TODAY(); render(); window.scrollTo(0,0); break;
  case 'pray': { var o=ensure(S.prayer.log,t),cur=o[k]||{},st=el.getAttribute('data-st');
    if(cur.st===st) delete cur.st; else cur.st=st; o[k]=cur;
    openPrayer=''; save(); render(); break; }
  case 'ptask': { openPrayer=(openPrayer===k)?'':k; render(); break; }
  case 'wtask': { var ww=ensure(S.wird.log,t);
    if(wirdDone(t)) ww.p=0; else ww.p=S.wird.pages||0; save(); render(); break; }
  case 'qtask': { var tg2=qTarget(k,t);
    if(k==='read'){ var wq2=ensure(S.wird.log,t); wq2.p=((wq2.p||0)>=tg2?0:tg2); }
    else { var qq=ensure(S.quran.log,t);
     if((qq[k]||0)>=tg2){ qq[k]=0; if(k==='review') planDoneSync(t,false); }
     else { qq[k]=tg2; if(k==='review') planDoneSync(t,true); } }
    save(); render(); break; }
  case 'gymtask': { S.gym.done=S.gym.done||{}; if(S.gym.done[t]) delete S.gym.done[t]; else S.gym.done[t]=true; save(); render(); break; }
  case 'ath': { var al=ensure(S.athkar.log,t); if(al[k]) delete al[k]; else al[k]=true; save(); render(); break; }
  case 'athp': { var al2=ensure(S.athkar.log,t); al2.after=al2.after||{}; if(al2.after[k]) delete al2.after[k]; else al2.after[k]=true; save(); render(); break; }
  case 'athnext': { var al3=ensure(S.athkar.log,t); al3.after=al3.after||{};
    var nx=''; FARDS.forEach(function(f){ if(!nx&&!al3.after[f.k]) nx=f.k; });
    if(!nx){ al3.after={}; } else { al3.after[nx]=true; }
    save(); render(); break; }
  case 'gotoday': { tabTo('today'); break; }
  case 'recstart': {
    var nmEl=document.getElementById('recname'),nmv=nmEl?(nmEl.value||'').trim():'';
    var rr='err';
    try{ rr=(typeof AndroidApp!=='undefined'&&AndroidApp.recStart)?AndroidApp.recStart():'demo'; }catch(e){ rr='err'; }
    if(rr==='ok'||rr==='demo'){ REC.on=true; REC.t0=Date.now(); REC.name=nmv||'محاضرة بدون اسم'; startRecTimer(); render(); }
    else if(rr==='wait') toast('بنشغّل الميكروفون…');
    else if(rr==='perm') toast('لازم تسمح للتطبيق إنه يسجل صوت');
    else if(rr==='busy') toast('فيه تسجيل شغال بالفعل');
    else toast('مش قادر أبدأ التسجيل');
    break; }
  case 'recstop': {
    var outp='';
    try{ outp=(typeof AndroidApp!=='undefined'&&AndroidApp.recStop)?AndroidApp.recStop():('demo-'+Date.now()+'.m4a|'+(Date.now()-REC.t0)); }catch(e){ outp=''; }
    stopRecTimer();
    var pp=String(outp||'').split('|');
    REC.on=false;
    if(!pp[0]){ render(); toast('التسجيل مطلعش، جرّب تاني'); break; }
    S.rec=S.rec||[];
    S.rec.push({id:uid(),name:REC.name||'محاضرة بدون اسم',file:pp[0],dur:num(pp[1],Date.now()-REC.t0),ts:Date.now(),day:TODAY(),status:'rec'});
    save(); render(); toast('اتحفظت المحاضرة ✓'); break; }
  case 'recplay': { var rp=recFind(id); if(!rp) break;
    try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.recPlay) AndroidApp.recPlay(rp.file); else toast('التشغيل على التلفون بس'); }catch(e){}
    break; }
  case 'recshare': { var rs=recFind(id); if(!rs) break;
    try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.recShare){ AndroidApp.recShare(rs.file); rs.status='sent'; save(); render(); } else toast('المشاركة على التلفون بس'); }catch(e){}
    break; }
  case 'recdone': { var rd=recFind(id); if(!rd) break;
    rd.status=(rd.status==='done'?'sent':'done'); save(); render();
    if(rd.status==='done') toast(praise()); break; }
  case 'recdel': { var rx=recFind(id); if(!rx) break;
    if(armedOnce('recdel')){ try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.recDelete) AndroidApp.recDelete(rx.file); }catch(e){}
      S.rec=(S.rec||[]).filter(function(x){ return x.id!==id; }); save(); render(); toast('اتمسحت'); }
    break; }
  case 'habtype': { HABTYPE=el.getAttribute('data-v'); var hi=document.getElementById('habtype'); if(hi) hi.value=HABTYPE;
    var segs=document.querySelectorAll('[data-act="habtype"]');
    for(var si=0;si<segs.length;si++) segs[si].className='seg'+(segs[si].getAttribute('data-v')===HABTYPE?' on':'');
    break; }
  case 'habtoggle': { var hb=null; (S.habits||[]).forEach(function(x){ if(x.id===id) hb=x; }); if(!hb) break;
    hb.log=hb.log||{}; var hk=ymd(CUR); if(hb.log[hk]) delete hb.log[hk]; else hb.log[hk]=1; save(); render(); break; }
  case 'habday': { var hb2=null; (S.habits||[]).forEach(function(x){ if(x.id===id) hb2=x; }); if(!hb2) break;
    hb2.log=hb2.log||{}; var hk2=d; if(hb2.log[hk2]) delete hb2.log[hk2]; else hb2.log[hk2]=1; save(); render(); break; }
  case 'habdel': { var hb3=null; (S.habits||[]).forEach(function(x){ if(x.id===id) hb3=x; }); if(!hb3) break;
    if(armedOnce('habdel')){ S.habits=(S.habits||[]).filter(function(x){ return x.id!==id; }); save(); render(); toast('اتمسحت'); }
    break; }
  case 'quiet': { S.quiet=S.quiet||{on:true,t:'07:00'}; S.quiet.on=!S.quiet.on; save(); render(); break; }
  case 'planjump': { CUR=TODAY(); render(); var pc=document.querySelector('.planhead'); if(pc&&pc.scrollIntoView) pc.scrollIntoView({block:'center'}); break; }
  case 'nextdo': { var nl=nextList(); if(nl.length) doAct(nl[nxI%nl.length]); break; }
  case 'nextskip': { nxI++; render(); break; }
  case 'pgov': { placeGov=el.getAttribute('data-v')||''; placeQ=''; render(); window.scrollTo(0,0); break; }
  case 'pgovback': { placeGov=''; placeQ=''; render(); break; }
  case 'ppick': { S.prayer.place={g:el.getAttribute('data-g'),c:el.getAttribute('data-c'),lat:parseFloat(el.getAttribute('data-lat')),lng:parseFloat(el.getAttribute('data-lng'))};
    S.prayer.city=''; PT_CACHE={}; save(); back(); toast('المواقيت على '+S.prayer.place.c); break; }
  case 'palert': { S.prayer.alerts=(S.prayer.alerts===false); save(); render(); break; }
  case 'hijoff': { hijriCfg().off=clamp(num(el.getAttribute('data-v'),0),-2,2); save(); render(); break; }
  case 'pbefore': { S.prayer.before=num(el.getAttribute('data-v'),15); save(); render(); break; }
  case 'mday': { CUR=el.getAttribute('data-d'); RP='d'; go('report'); break; }
  case 'bexport': { exportBackup(); break; }
  case 'bimport': { importBackup(); break; }
  case 'brestore': { restoreAuto(); break; }
  case 'fastset': { fastSet(d,el.getAttribute('data-v')||'y'); save(); render(); break; }
  case 'fasttick': { S.fast=S.fast||{}; S.fast.log=S.fast.log||{};
   if(fastDone(t)) delete S.fast.log[t]; else S.fast.log[t]='y';
   save(); render(); break; }
  case 'fastopen': { CUR=d; go('fast'); break; }
  case 'fastcyc': { var dc=el.getAttribute('data-d'); if(!dc||dc>TODAY()) break;
   S.fast=S.fast||{}; S.fast.log=S.fast.log||{};
   var fc0=S.fast.log[dc]||'',fn0=(fc0===''?'y':(fc0==='y'?'n':''));
   if(fn0) S.fast.log[dc]=fn0; else delete S.fast.log[dc];
   save(); render(); break; }
  case 'duha': { var od=ensure(S.prayer.log,t); if(od.duha) delete od.duha; else od.duha=true; save(); render(); break; }
  case 'witr': { var ow=ensure(S.prayer.log,t); if(ow.witr) delete ow.witr; else ow.witr=true; save(); render(); break; }
  case 'qiyam': { var oq3=ensure(S.prayer.log,t),th3=S.prayer.tah.target||8; oq3.tah=((oq3.tah||0)>=th3?0:th3); save(); render(); break; }
  case 'sadaqa': { var sd=S.sadaqa.log[t]||0; if(sd>0) delete S.sadaqa.log[t]; else S.sadaqa.log[t]=1; save(); render(); break; }
  case 'sadaqaday': { var dd=el.getAttribute('data-d'); var c2=S.sadaqa.log[dd]||0; if(c2>0) delete S.sadaqa.log[dd]; else S.sadaqa.log[dd]=1; save(); render(); break; }
  case 'jam': { var oj=ensure(S.prayer.log,t),cj=oj[k]||{},vj=el.getAttribute('data-v');
    if(cj.j===vj){ delete cj.j; } else { cj.j=vj; if(vj==='f') cj.tk=false; }
    oj[k]=cj; save(); render(); break; }
  case 'takbir': { var o2=ensure(S.prayer.log,t),c=o2[k]||{}; c.tk=!c.tk; o2[k]=c; save(); render(); break; }
  case 'sun': { var o3=ensure(S.prayer.log,t); o3.sunan=o3.sunan||{};
    var i3=num(el.getAttribute('data-i'),1),cur3=o3.sunan[k]||0;
    o3.sunan[k]=(cur3===i3)?i3-1:i3; save(); render(); break; }
  case 'tah': { var o4=ensure(S.prayer.log,t),i4=num(el.getAttribute('data-i'),1);
    o4.tah=(o4.tah===i4)?i4-1:i4; save(); render(); break; }
  case 'wird': { var w=ensure(S.wird.log,t); w.p=Math.max(0,(w.p||0)+n); save(); render(); break; }
  case 'wirddone': { var w2=ensure(S.wird.log,t); w2.p=S.wird.pages||0; save(); render(); toast('تم ورد النهاردة'); break; }
  case 'qact': { var tg3=qTarget(k,t);
    if(k==='read'){ var wq3=ensure(S.wird.log,t); wq3.p=(wq3.p||0)+tg3; }
    else { var q=ensure(S.quran.log,t); q[k]=(q[k]||0)+tg3; if(k==='review'&&(q[k]||0)>=tg3) planDoneSync(t,true); }
    save(); render(); break; }
  case 'qminus': { var tg4=qTarget(k,t);
    if(k==='read'){ var wq4=ensure(S.wird.log,t); wq4.p=Math.max(0,(wq4.p||0)-tg4); }
    else { var q2=ensure(S.quran.log,t); q2[k]=Math.max(0,(q2[k]||0)-tg4); if(k==='review'&&(q2[k]||0)<tg4) planDoneSync(t,false); }
    save(); render(); break; }
  case 'sernext': { var sx=serFind(id); if(sx){ var nx2=serNext(sx); if(nx2){ sx.done[nx2]=true; save(); render(); toast('الدرس '+nx2+' ✓'); } } break; }
  case 'serles': { var sy=serFind(id); if(sy){ var ii=el.getAttribute('data-i'); if(sy.done[ii]) delete sy.done[ii]; else sy.done[ii]=true; save(); render(); } break; }
  case 'serday': { var sd=serFind(id); if(sd){ var pday=serDayPlan(sd,d); if(pday){ var allDone=serDayDone(sd,pday); for(var li=pday.from;li<=pday.to;li++){ if(allDone) delete sd.done[li]; else sd.done[li]=true; } save(); render(); if(!allDone) toast('تمت حصة اليوم ✓'); } } break; }
  case 'serdel': { if(armedOnce(id)){ S.series=serList().filter(function(z){ return z.id!==id; }); save(); back(); toast('اتمسحت'); } break; }
  case 'revsplit': { var c1=revCfg(); c1.split=(el.getAttribute('data-v')==='perday'?'perday':'equal'); if(c1.split==='perday'){ if(!c1.perDay) c1.perDay=8; c1.end=ymd(addDays(parseD(c1.start),Math.ceil((c1.to-c1.from+1)/c1.perDay)-1)); } save(); render(); break; }
  case 'plantick': { if(S.plan.done[t]){ delete S.plan.done[t]; planDoneSync(t,false); } else { S.plan.done[t]=true; planDoneSync(t,true); } save(); render(); break; }
  case 'planday': { if(S.plan.done[d]){ delete S.plan.done[d]; planDoneSync(d,false); } else { S.plan.done[d]=true; planDoneSync(d,true); } save(); render(); break; }
  case 'taskdone': { var x=findTask(id); if(x){ x.done=!x.done; x.doneAt=x.done?t:''; save(); render(); } break; }
  case 'sectask': { S.tasks.forEach(function(z){ if(z.id===id) z.done=!z.done; }); save(); render(); break; }
  case 'sectaskdel': { if(armedOnce(id)){ S.tasks=S.tasks.filter(function(z){ return z.id!==id; }); save(); render(); } break; }
  case 'wirdt': { var wx1=wirdFind(String(id).slice(1)); if(wx1){ wirdToggle(wx1,t); save(); render(); } break; }
 case 'secdet': { go('sec', el.getAttribute('data-sec')); break; }
 case 'rper': { RP=el.getAttribute('data-p')||'d'; if(RP==='w') RPW=RPW||weekStart(CUR); if(RP==='m') RPM=RPM||String(CUR).slice(0,7); render(); window.scrollTo(0,0); break; }
 case 'rpstep': { rpShift(num(el.getAttribute('data-v'),1)>=0?1:-1); render(); window.scrollTo(0,0); break; }
 case 'rpnow': { RPW=''; RPM=''; render(); break; }
 case 'rday': { CUR=el.getAttribute('data-d'); RP='d'; go('report'); break; }
  case 'wirddel': { if(armedOnce(id)){ S.wirds=wirdList().filter(function(z){ return z.id!==id; }); save(); render(); } break; }
  case 'secremtoggle': { secList(arg).forEach(function(r){ if(r.id===id){ r.on=!r.on; } }); save(); render(); break; }
  case 'secremdel': { if(armedOnce(id)){ Object.keys(S.secRem||{}).forEach(function(k2){ S.secRem[k2]=(S.secRem[k2]||[]).filter(function(r){ return r.id!==id; }); }); save(); render(); } break; }
  case 'taskdel': { if(armedOnce(id)){ S.tasks=S.tasks.filter(function(z){ return z.id!==id; }); save(); render(); } break; }
  case 'trackinc': { var tr=findTrack(id); if(tr){ tr.done=Math.min(tr.total,(tr.done||0)+1); tr.log=tr.log||{}; tr.log[t]=(tr.log[t]||0)+1; save(); render(); } break; }
  case 'trackdel': { if(armedOnce(id)){ S.tracks.forEach(function(z){ if(z.id===id) (z.files||[]).forEach(colRemoveDisk); }); S.tracks=S.tracks.filter(function(z){ return z.id!==id; }); save(); render(); } break; }
  case 'lectog': { var l=findLec(id); if(l){ l.done=!l.done; save(); render(); } break; }
  case 'lecdel': { if(armedOnce(id)){ S.lectures=S.lectures.filter(function(z){ return z.id!==id; }); save(); render(); } break; }
  case 'exprog': { go('exprog',id); break; }
  case 'gm': { if(el.tagName==='SELECT') break; gmAct(el.getAttribute('data-a'),el.getAttribute('data-v'),el); break; }
  case 'exdel': { var s=session(t); if(s[id]){ delete s[id]; save(); render(); } break; }
  case 'openGym': { tabTo('gym'); break; }
  case 'theme': { S.theme=el.getAttribute('data-v'); document.documentElement.setAttribute('data-theme',S.theme); save(); render(); break; }
  case 'notify': { S.notify=(S.notify===false); save(); render(); toast(S.notify!==false?'الإشعارات شغالة':'الإشعارات مقفولة'); break; }
  case 'remtoggle': { var r=remDefault(id,'09:00'); r.on=!r.on; save(); render(); break; }
  case 'reset': { if(armedOnce('reset')){ var th=S.theme; S=defaults(); S.theme=th; save(); render(); toast('تم المسح'); } break; }
 }
 try{ if(dayReport(CUR).done>__bd) toast(praise()); }catch(e){}
});

document.addEventListener('input',function(e){
 var el=e.target,a=el&&el.getAttribute&&el.getAttribute('data-act');
 if(a!=='psearch') return;
 placeQ=el.value||'';
 var box=document.getElementById('plist');
 if(box) box.innerHTML=placeListHTML(placeQ);
});
document.addEventListener('change',function(e){
 var el=e.target,a=el.getAttribute&&el.getAttribute('data-act');
 if(!a) return;
 if(a==='recname'){ var rr2=recFind(el.getAttribute('data-id'));
   if(rr2){ var nv=(el.value||'').trim(); rr2.name=nv||'محاضرة بدون اسم'; save(); } return; }
 if(a==='gm'){ gmAct(el.getAttribute('data-a'),el.value,el); return; }
 if(a==='hijcountry'){ var hc=el.value; hijriCfg().c=hc; hijriCfg().off=hijriCountryDef(hc); save(); render(); toast('التقويم: '+hc); return; }
 if(a==='wirdsec'){ var wxs=wirdFind(el.getAttribute('data-id'));
   if(wxs){ var nv2=el.value; wxs.sec=(WIRD_SECS.indexOf(nv2)>=0?nv2:'الورد'); save(); render(); toast('بقى في '+wxs.sec); } return; }
 if(a==='wirdkind'){ var uw=document.getElementById('untilwrap');
   if(uw){ var tmp2=(el.value==='temp'); uw.classList.toggle('on',tmp2);
     if(!tmp2){ var ui2=uw.querySelector('input[name=until]'); if(ui2) ui2.value=''; } } return; }
 if(a==='quiettime'){ S.quiet=S.quiet||{on:true}; S.quiet.t=normT(el.value)||'07:00'; save(); toast('اتظبط على '+S.quiet.t); return; }
 if(a==='wittime'){ S.rem.witr=S.rem.witr||{on:true}; S.rem.witr.t=normT(el.value)||'22:30'; save(); toast('تذكير الوتر '+S.rem.witr.t); return; }
 if(a==='lessonname'){
  var lt=findTrack(el.getAttribute('data-id')),ln4=num(el.getAttribute('data-n'),1),lv=(el.value||'').trim();
  if(lt){ lt.names=lt.names||{};
    if(lv&&lv!==('الدرس '+ln4)) lt.names[ln4]=lv; else delete lt.names[ln4];
    save(); }
  return;
 }
 if(a==='setday'){
  var v=el.value;
  if(v&&/^\d{4}-\d{2}-\d{2}$/.test(v)){ CUR=v; render(); window.scrollTo(0,0); }
  return;
 }
 if(a==='secremtime'){
  var nv=normT(el.value); if(!nv){ toast('اكتب الوقت زي 18:30'); return; }
  secList(arg).forEach(function(r){ if(r.id===id){ r.t=nv; r.on=true; } });
  save(); render(); return;
 }
 if(a==='remtime'){
  var id=el.getAttribute('data-id'),r=remDefault(id,'09:00');
  var nv2=normT(el.value); if(!nv2){ toast('اكتب الوقت زي 18:30'); return; }
  r.t=nv2; r.on=true; save(); render();
 }
});

document.addEventListener('blur',function(e){
 var el=e.target;
 if(el&&el.className&&String(el.className).indexOf('t24')>=0){ var v=normT(el.value); if(v) el.value=v; }
},true);

document.addEventListener('submit',function(e){
 var f=e.target; if(!f.getAttribute)return;
 var kind=f.getAttribute('data-form'); if(!kind)return;
 e.preventDefault();
 var g=function(nm){ var el=f.elements[nm]; return el?el.value:''; };
 var t=TODAY();
 if(kind==='gm'){ gmForm(f); return; }
 if(kind==='wird'){ S.wird.pages=Math.max(1,num(g('pages'),7)); S.wird.scope=(g('scope')||'').trim(); save(); render(); toast('تم حفظ الورد'); }
 else if(kind==='tah'){ S.prayer.tah.target=clamp(num(g('target'),8),1,20);
   var tt=normT(g('time')); if(tt){ remDefault('tahajjud','04:00').t=tt; }
   S.prayer.tah.time=tt||S.prayer.tah.time; save(); render(); toast('تم'); }
 else if(kind==='lecture'){ var n1=(g('name')||'').trim(); if(!n1){ toast('اكتب اسم المحاضرة'); return; }
   S.lectures.unshift({id:uid(),name:n1,group:g('group')||'تزكية',done:false}); save(); render(); }
 else if(kind==='seradd'){
   var sn=(g('name')||'').trim();
   if(!sn){ toast('اكتب اسم السلسلة'); return; }
   var stot=clamp(num(g('total'),0),0,999);
   if(!stot){ toast('اكتب عدد الدروس'); return; }
   var sst=g('start')||TODAY(), sen=g('end')||'';
   if(sen&&sen<sst){ toast('تاريخ النهاية لازم يكون بعد البداية'); return; }
   S.series=serList();
   var ns={id:uid(),name:sn,total:stot,start:sst,end:sen,done:{}};
   S.series.push(ns);
   save(); render();
   var spl=serPlan(ns);
   toast(ns.end?('الخطة: '+stot+' درس على '+spl.n+' '+(spl.n===1?'يوم':(spl.n===2?'يومين':'أيام'))):('الخطة: '+stot+' درس، درس كل يوم'));
 }
 else if(kind==='serplan'){
   var sp=serFind(f.getAttribute('data-id'));
   if(!sp){ toast('السلسلة مش موجودة'); return; }
   var ptot=clamp(num(g('total'),0),0,999);
   if(!ptot){ toast('اكتب عدد الدروس'); return; }
   var pst=g('start')||TODAY(), pen=g('end')||'';
   if(pen&&pen<pst){ toast('تاريخ النهاية لازم يكون بعد البداية'); return; }
   sp.total=ptot; sp.start=pst; sp.end=pen;
   save(); render();
   var spp=serPlan(sp);
   toast(sp.end?('الخطة: '+ptot+' درس على '+spp.n+' '+(spp.n===1?'يوم':(spp.n===2?'يومين':'أيام'))):('الخطة: '+ptot+' درس، درس كل يوم'));
 }
 else if(kind==='revplan'){
   var c2=revCfg();
   var j1=num(g('j1'),0),j2=num(g('j2'),0);
   var f1,p2;
   if(j1&&j2){ f1=juzPageStart(Math.min(j1,j2)); p2=juzPageEnd(Math.max(j1,j2)); }
   else { f1=clamp(num(g('p1'),c2.from),1,604); p2=clamp(num(g('p2'),c2.to),1,604); }
   if(p2<f1){ toast('آخر صفحة لازم تكون بعد أول صفحة'); return; }
   var st=g('start')||TODAY(), en=g('end')||c2.end;
   if(en<st){ toast('تاريخ النهاية لازم يكون بعد البداية'); return; }
   var changed=(f1!==c2.from||p2!==c2.to);
   var pdv=String(g('perday')||'').trim(), per=num(pdv,0);
   c2.from=f1; c2.to=p2; c2.start=st;
   if(per>0){
     c2.split='perday'; c2.perDay=clamp(per,1,60);
     c2.end=ymd(addDays(parseD(st),Math.ceil((p2-f1+1)/c2.perDay)-1));
   } else {
     if(!en){ toast('اكتب عدد الصفحات في اليوم أو حدد تاريخ النهاية'); return; }
     c2.split='equal'; c2.end=en;
   }
   if(changed) S.plan.done={};
   if(S.plan.done[TODAY()]) planDoneSync(TODAY(),true);
   save(); render();
   var rp2=revPlan(),lastD3=rp2.n?rp2.days[rp2.n-1].date:'';
   toast((c2.split==='perday'?(rp2.total+' صفحة · '+c2.perDay+' كل يوم'):(rp2.total+' صفحة على '+rp2.n+' يوم'))+(lastD3?(' · تخلص '+fmtD(lastD3)):''));
 }
 else if(kind==='secTask'){ var n5=(g('name')||'').trim(),sk=f.getAttribute('data-sec')||'awrad';
   if(!n5){ toast('اكتب اسم التاسك'); return; }
   S.tasks.push({id:uid(),title:n5,due:'',done:false,sec:sk}); save(); render(); toast('اتضاف في '+HUBS[sk].n); }
 else if(kind==='wirdadd'){ var wn=(g('name')||'').trim(); if(!wn){ toast('اكتب اسم الورد'); return; }
   var wkind=g('kind')||'perm',wu=(g('until')||'').trim();
   if(wkind==='temp'&&!wu){ toast('حدد تاريخ النهاية'); return; }
   if(wu&&wu<TODAY()){ toast('التاريخ لازم يكون من النهاردة'); return; }
   var wsec=g('sec')||'الورد'; if(WIRD_SECS.indexOf(wsec)<0) wsec='الورد';
   var wdays=[]; Array.prototype.forEach.call(f.querySelectorAll('input[name="wd"]'),function(ck){ if(ck.checked) wdays.push(+ck.value); });
   if(wdays.length>=7) wdays=[];
   wirdList().push({id:uid(),title:wn,sec:wsec,days:wdays,from:TODAY(),until:(wkind==='temp'?wu:''),log:{}});
   save(); render(); toast('اتضاف في مهام اليوم'); }
 else if(kind==='secRem'){ var n6=(g('title')||'').trim(),sk2=f.getAttribute('data-sec')||'awrad';
   if(!n6){ toast('اكتب اسم التذكير'); return; }
   var n6t=normT(g('t'))||'09:00';
   secList(sk2).push({id:uid(),title:n6,t:n6t,on:true}); save(); render(); toast('هيوصلك الساعة '+n6t); }
 else if(kind==='task'){ var n2=(g('name')||'').trim(); if(!n2){ toast('اكتب اسم التاسك'); return; }
   S.tasks.push({id:uid(),title:n2,due:g('due')||'',done:false}); save(); render(); }
 else if(kind==='track'){ var n3=(g('name')||'').trim(); if(!n3){ toast('اكتب الاسم'); return; }
   var kd=f.getAttribute('data-kind')||'course';
   var tot=num(g('total'),0); if(!tot){ toast(kd==='course'?'اكتب عدد الدروس':'حدد المدة'); return; }
   if(kd==='course'){
     var dys=num(g('days'),0);
     var dl=dys>1?ymd(addDays(parseD(t),dys-1)):'';
     S.tracks.push({id:uid(),name:n3,kind:'course',mode:'lessons',total:clamp(tot,1,999),
       start:t,deadline:dl,done:0,log:{},names:{}});
   } else {
     S.tracks.push({id:uid(),name:n3,kind:kd,mode:g('mode')||'days',
       total:clamp(tot,1,999),start:t,deadline:g('deadline')||'',done:0,log:{}});
   }
   save(); render(); toast('تمت الإضافة'); }
 else if(kind==='gymadd'){ var n4=(g('name')||'').trim(); if(!n4){ toast('اكتب اسم التمرين'); return; }
   var ex=null;
   for(var i=0;i<S.gym.lib.length;i++){ if(S.gym.lib[i].name.trim()===n4){ ex=S.gym.lib[i]; } }
   if(!ex){ ex={id:uid(),name:n4}; S.gym.lib.push(ex); }
   if(!S.gym.sessions[t]) S.gym.sessions[t]={};
   if(!S.gym.sessions[t][ex.id]) S.gym.sessions[t][ex.id]=[];
   save(); render(); }
 else if(kind==='exset'){ var eid=f.getAttribute('data-id'),s=session(t);
   if(!s[eid]) s[eid]=[];
   var rp=num(g('reps'),0),wt=num(g('weight'),0);
   if(!rp){ toast('اكتب عدد العدات'); return; }
   s[eid].push({r:rp,w:wt}); save(); render(); toast('تم تسجيل المجموعة'); }
 else if(kind==='habadd'){
   var hn=(g('name')||'').trim();
   if(!hn){ toast('اكتب اسم العادة'); return; }
   S.habits=S.habits||[];
   S.habits.push({id:uid(),name:hn,type:(g('type')==='quit'?'quit':'build'),log:{},created:TODAY()});
   save(); render(); toast('اتضافت ✓'); return;
 }
 else if(kind==='targets'){ S.wird.pages=Math.max(0,num(g('wird'),7));
   QACTS.forEach(function(a){ S.quran.t[a.k]=Math.max(0,num(g('q_'+a.k),0)); });
   save(); render(); toast('تم الحفظ'); }
});
