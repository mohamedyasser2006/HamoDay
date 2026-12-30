/* ================= next action ================= */
var nxI=0,nxDay='';
function nextList(){
 var t=CUR,arr=[],isT=(t===TODAY()),hh=curHour(),p=plog(t),tt=ptimes(t);
 if(isT){
  FARDS.forEach(function(f){
   if(tt[f.k]<hh&&!(p[f.k]&&p[f.k].st))
    arr.push({t:'صلّي '+f.n,s:'موعدها كان '+hhmm(tt[f.k]),act:'ptask',k:f.k});
  });
  var np=nextPrayer(t);
  if(np&&np.mins<=45) arr.push({t:np.n+' بعد '+np.mins+' دقيقة',s:'موعدها '+np.t,act:'go',scr:'prayer'});
 }
 FARDS.forEach(function(f){
  if(p[f.k]&&p[f.k].st&&!athPrayDone(t,f.k))
   arr.push({t:'أذكار بعد صلاة '+f.n,s:'صليت '+f.n+' لسه ما قلتهمش',act:'athp',k:f.k});
 });
 if((S.wird.pages||0)>0&&!wirdDone(t))
  arr.push({t:'اقرا وردك',s:(wlog(t).p||0)+' من '+((S.wird.pages||0)===1?'صفحة':((S.wird.pages||0)===2?'صفحتين':(S.wird.pages||0)+' صفحات')),act:'wtask'});
 wirdList().forEach(function(x){ if(wirdOn(x,t)&&!wirdDoneAt(x,t)) arr.push({t:x.title,s:(x.until?('ورد مؤقت · لحد '+fmtD(x.until)):'ورد يومي · كل يوم'),act:'wirdt',id:'w'+x.id}); });
 QACTS.forEach(function(a){
  var need=qTarget(a.k,t),got=qGot(t,a.k);
  if(a.k==='read'&&(S.wird.pages||0)>0) return;
  if(a.k==='review'&&planDay(t)) return;
  if(need>0&&got<need) arr.push({t:a.n,s:'فاضل '+unitW(need-got,a.u),act:'qtask',k:a.k});
 });
 var pd=planDay(t);
 if(pd&&!S.plan.done[t]) arr.push({t:'مراجعة الورد',s:'من صفحة '+pd.from+' إلى '+pd.to,act:'plantick'});
 if(hh<12&&!athDone(t,'morning')) arr.push({t:'أذكار الصباح',s:'لسه ما قلتهمش النهاردة',act:'ath',k:'morning'});
 if(hh>=15&&hh<21&&!athDone(t,'evening')) arr.push({t:'أذكار المساء',s:'لسه ما قلتهمش النهاردة',act:'ath',k:'evening'});
 if(hh>=21&&!athDone(t,'sleep')) arr.push({t:'أذكار النوم',s:'قبل ما تنام',act:'ath',k:'sleep'});
 if(hh>=13&&!(S.gym.done&&S.gym.done[t])) arr.push({t:'تمرين الجيم',s:'لسه ما سجلتش النهاردة',act:'gymtask'});
 if(hh>=8&&!duhaDone(t)) arr.push({t:'صلاة الضحى',s:'من الشروق لحد الظهر · '+duhaWindow(t),act:'duha'});
 if(hh>=20&&!witrDone(t)) arr.push({t:'صلاة الوتر',s:'آخر الليل',act:'witr'});
 var sl=sadaqaLeft(t);
 if(sl>0) arr.push({t:'صدقة الأسبوع',s:'فاضل '+sl+' من '+(S.sadaqa.goal||2),act:'sadaqa'});
 S.tasks.forEach(function(x){ if(x.due&&!x.done&&x.due<=t) arr.push({t:x.title,s:'تاسك مستني من '+fmtD(x.due),act:'taskdone',id:x.id}); });
 return arr;
}
function nextCard(){
 var list=nextList();
 if(nxDay!==CUR){ nxDay=CUR; nxI=0; }
 if(!list.length) return '<section class="card nextcard"><div class="cardhead"><h2>اعمل إيه دلوقتي</h2></div><div class="empty">خلصت كل حاجة النهاردة 🌿</div></section>';
 var i=nxI%list.length,it=list[i];
 return '<section class="card nextcard"><div class="cardhead"><h2>اعمل إيه دلوقتي</h2><span class="pill">'+(i+1)+' من '+list.length+'</span></div>'
  +'<div class="na-title">'+esc(it.t)+'</div><div class="na-sub">'+esc(it.s||'')+'</div>'
  +'<div class="btnrow"><button class="btn solid" data-act="nextdo">'+(it.act==='go'?'افتح':'علّمها ✓')+'</button>'
  +(list.length>1?'<button class="btn" data-act="nextskip">حاجة تانية</button>':'')+'</div></section>';
}
function doAct(it){
 var t=CUR;
 if(!it) return;
 if(it.act==='go'){ go(it.scr); return; }
 if(it.act==='ptask'){ openPrayer=it.k; render();
  var el=document.querySelector('.taskscard [data-act="ptask"][data-k="'+it.k+'"]');
  if(el&&el.scrollIntoView) el.scrollIntoView({block:'center'});
  return; }
 if(it.act==='wtask'){ var w=ensure(S.wird.log,t); if(wirdDone(t)) w.p=0; else w.p=S.wird.pages||0; save(); render(); return; }
 if(it.act==='wirdt'){ var wx0=wirdFind(String(it.id).slice(1)); if(wx0){ wirdToggle(wx0,t); save(); render(); } return; }
 if(it.act==='qtask'){ var tg1=qTarget(it.k,t);
  if(it.k==='read'){ var wq1=ensure(S.wird.log,t); wq1.p=((wq1.p||0)>=tg1?0:tg1); }
  else { var q=ensure(S.quran.log,t);
   if((q[it.k]||0)>=tg1){ q[it.k]=0; if(it.k==='review') planDoneSync(t,false); }
   else { q[it.k]=tg1; if(it.k==='review') planDoneSync(t,true); } }
  save(); render(); return; }
 if(it.act==='plantick'){ if(S.plan.done[t]){ delete S.plan.done[t]; planDoneSync(t,false); } else { S.plan.done[t]=true; planDoneSync(t,true); } save(); render(); return; }
 if(it.act==='ath'){ var al=ensure(S.athkar.log,t); if(al[it.k]) delete al[it.k]; else al[it.k]=true; save(); render(); return; }
 if(it.act==='athp'){ var al2=ensure(S.athkar.log,t); al2.after=al2.after||{};
  if(al2.after[it.k]) delete al2.after[it.k]; else al2.after[it.k]=true; save(); render(); return; }
 if(it.act==='gymtask'){ S.gym.done=S.gym.done||{}; if(S.gym.done[t]) delete S.gym.done[t]; else S.gym.done[t]=true; save(); render(); return; }
 if(it.act==='fast'){ go('fast'); return; }
 if(it.act==='duha'){ var odh=ensure(S.prayer.log,t); if(odh.duha) delete odh.duha; else odh.duha=true; save(); render(); return; }
 if(it.act==='witr'){ var ow=ensure(S.prayer.log,t); if(ow.witr) delete ow.witr; else ow.witr=true; save(); render(); return; }
 if(it.act==='qiyam'){ var oq2=ensure(S.prayer.log,t),th2=S.prayer.tah.target||8; oq2.tah=((oq2.tah||0)>=th2?0:th2); save(); render(); return; }
 if(it.act==='sadaqa'){ var sd=S.sadaqa.log[t]||0; if(sd>0) delete S.sadaqa.log[t]; else S.sadaqa.log[t]=1; save(); render(); return; }
 if(it.act==='taskdone'){ S.tasks.forEach(function(x){ if(x.id===it.id) x.done=!x.done; }); save(); render(); return; }
}
