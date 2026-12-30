/* ================= today ================= */
function dayBar(){
 var isT=(CUR===TODAY()),past=(CUR<TODAY());
 return '<div class="daybar'+(isT?'':' notoday')+'">'
  +'<button class="dbtn" data-act="dayprev" aria-label="اليوم السابق">›</button>'
  +'<div class="dchip"><span>'+(past?'يوم سابق · ':(isT?'':'يوم قادم · '))+fmtL(CUR)+'</span>'
  +'<input class="dinput" type="date" value="'+CUR+'" data-act="setday" aria-label="اختار يوم"></div>'
  +'<button class="dbtn" data-act="daynext" aria-label="اليوم التالي">‹</button>'
  +(isT?'':'<button class="dtoday" data-act="daytoday">اليوم</button>')
  +'</div><!--DB-->';
}
function tile(lbl,val,frac,scr){
 return '<button class="tile" data-act="go" data-scr="'+scr+'"><div class="tv">'+val+'</div><div class="tl">'+lbl+'</div>'
  +'<div class="tbar"><i style="width:'+Math.round(clamp(frac,0,1)*100)+'%"></i></div></button>';
}
function prayerRows(p){
 var h='';
 FARDS.forEach(function(f){
  var o=p[f.k]||{},s=o.st||'';
  h+='<div class="prow"><span class="pname">'+f.n+'<small class="pt">'+ptimeOf(CUR,f.k)+'</small></span>'
   +'<button class="seg'+(s==='in'?' on':'')+'" data-act="pray" data-k="'+f.k+'" data-st="in">في الوقت</button>'
   +'<button class="seg'+(s==='out'?' on out':'')+'" data-act="pray" data-k="'+f.k+'" data-st="out">برا الوقت</button></div>';
  if(s){
   h+='<div class="prow2">'
    +'<button class="seg sm'+(o.j==='j'?' on':'')+'" data-act="jam" data-k="'+f.k+'" data-v="j">جماعة</button>'
    +'<button class="seg sm'+(o.j==='f'?' on':'')+'" data-act="jam" data-k="'+f.k+'" data-v="f">منفرد</button>'
    +(o.j==='j'
      ?'<button class="seg sm tk'+(o.tk?' on':'')+'" data-act="takbir" data-k="'+f.k+'">تكبيرة الإحرام</button>'
      :(s==='out'?'<span class="ptag">فايت</span>':'<span class="note">'+(o.j==='f'?'التكبيرة بتتحسب مع الجماعة بس':'جماعة ولا منفرد؟')+'</span>'))
    +'</div>';
  }
 });
 return h;
}
function sunnaExtraRows(p){
 var du=!!p.duha,w=!!p.witr,h='';
 h+='<div class="prow duha">'+stc(du)+'<span class="pname">الضحى</span>'
  +'<button class="seg'+(du?' on':'')+'" data-act="duha" data-k="duha">'+(du?'صليتها ✓':'علّم إن صليت الضحى')+'</button></div>';
 h+='<div class="prow witr">'+stc(w)+'<span class="pname">الوتر</span>'
  +'<button class="seg'+(w?' on':'')+'" data-act="witr" data-k="witr">'+(w?'صليتها ✓':'علّم إن صليت الوتر')+'</button></div>';
 h+='<div class="hint">الضحى من '+duhaWindow(CUR)+'، والوتر آخر الليل. الاتنين سُنة، مش من الفروض الخمسة، ومش بيدخلوا في عدّاد الفروض ولا في عدّاد الجماعة والتكبيرة.</div>';
 return h;
}
function sunanRows(p){
 var h='',o=p.sunan||{};
 SUNAN.forEach(function(g){
  var c=o[g.k]||0;
  h+='<div class="sunrow"><span class="lab">'+g.n+'<span class="tnum">'+rakahWord(g.t)+'</span></span><div class="dots">';
  for(var i=1;i<=g.u;i++) h+='<button class="dot'+(i<=c?' on':'')+'" data-act="sun" data-k="'+g.k+'" data-i="'+i+'" aria-label="'+g.n+'"></button>';
  h+='</div></div>';
 });
 return h;
}
function tahRow(t){
 var th=S.prayer.tah.target||8,td=tahDone(t),h='';
 h+='<div class="sunrow tah"><span class="lab">قيام الليل<b class="tnum">'+td+'/'+th+'</b></span><div class="dots">';
 for(var i=1;i<=th;i++) h+='<button class="dot'+(i<=td?' on':'')+'" data-act="tah" data-i="'+i+'"></button>';
 h+='</div></div>';
 return h;
}
function prayerSheet(k){
 var t=CUR,o=plog(t)[k]||{},st=o.st||'';
 var h='<div class="psheet"><div class="prow2">'
  +'<button class="seg sm'+(st==='in'?' on':'')+'" data-act="pray" data-k="'+k+'" data-st="in">في الوقت</button>'
  +'<button class="seg sm'+(st==='out'?' on out':'')+'" data-act="pray" data-k="'+k+'" data-st="out">برا الوقت</button>'
  +'</div>';
 if(st){
  h+='<div class="prow2">'
   +'<button class="seg sm'+(o.j==='j'?' on':'')+'" data-act="jam" data-k="'+k+'" data-v="j">جماعة</button>'
   +'<button class="seg sm'+(o.j==='f'?' on':'')+'" data-act="jam" data-k="'+k+'" data-v="f">منفرد</button>'
   +(o.j==='j'?'<button class="seg sm tk'+(o.tk?' on':'')+'" data-act="takbir" data-k="'+k+'">تكبيرة الإحرام</button>':(st==='out'?'<span class="ptag">فايت</span>':''))
   +'</div>';
 }
 return h+'</div>';
}
function tasksCard(){
 var items=dayItems();
 if(!items.length) return '';
 var done=items.filter(function(x){ return x.done; });
 var pend=items.filter(function(x){ return !x.done; });
 pend.sort(function(a,b){ return (b.late?1:0)-(a.late?1:0); });
 var all=pend.concat(done);
 var h='<section class="card taskscard"><div class="cardhead"><h2>مهام اليوم</h2>'
  +'<span class="pill">خلصت '+done.length+' من '+items.length+'</span></div>'
  +'<div class="bar"><i style="width:'+pct(done.length,items.length)+'%"></i></div><div class="mlist">';
 all.forEach(function(it){
  h+='<div class="mitem"><div class="mrow'+(it.late?' late':'')+(it.done?' done':'')+'" data-act="'+it.act+'" data-id="'+esc(it.id)+'"'
   +(it.k?' data-k="'+it.k+'"':'')+(it.n?' data-n="'+it.n+'"':'')+'>'
   +'<span class="mcheck'+(it.done?' on':'')+'">✓</span>'
   +'<span class="mtxt"><b>'+esc(it.title)+'</b><i>'+esc(it.sub)+'</i></span></div>'
   +((it.act==='ptask'&&openPrayer===it.k)?prayerSheet(it.k):'')
   +'</div>';
 });
 h+='</div>';
 if(!pend.length) h+='<div class="hint">خلصت كل حاجة النهاردة 🌿</div>';
 return h+'</section>';
}
function dayItems(dd){
 var t=dd||CUR,arr=[],q=qlog(t),p=plog(t);
 FARDS.forEach(function(f){
  var o=p[f.k]||{},st=o.st||'';
  var sub=st?((st==='in'?'في الوقت':'برا الوقت')+(o.j==='j'?' · جماعة':(o.j==='f'?' · منفرد':''))+(o.tk?' · تكبيرة':'')):'لسه';
  arr.push({id:'f_'+f.k,k:f.k,act:'ptask',title:'صلاة '+f.n,sub:sub,done:!!st,late:false});
  if(f.k==='fajr'){
 var dh=duhaDone(t);
   arr.push({id:'duha',act:'duha',title:'صلاة الضحى',sub:dh?'تم':('سُنة · '+duhaWindow(t)),done:dh,late:false});
  }
 });
 var wt=witrDone(t);
 arr.push({id:'witr',act:'witr',title:'صلاة الوتر',sub:wt?'تم':'لسه',done:wt,late:false});
 var fst0=fastState(t),fsch0=isFastDay(t),fsub0=fsch0?fastWhy(t):'مش من أيام الصيام · تقدر تصومه براحتك';
 if(fst0==='y') fsub0='صمت · '+fsub0; else if(fst0==='n') fsub0='مصمتش · '+fsub0;
 arr.push({id:'fast',act:'fasttick',title:'الصيام',sub:fsub0,done:fst0==='y',late:false});
 var thq=S.prayer.tah.target||8,tnq=plog(t).tah||0;
 arr.push({id:'qiyam',act:'qiyam',title:'قيام الليل',sub:(tnq>=thq?'تم · ':'')+tnq+' من '+thq+' ركعة',done:tnq>=thq,late:false});
 if((S.wird.pages||0)>0){
  var wp=wlog(t).p||0,wt=S.wird.pages||0,wd=wirdDone(t);
  arr.push({id:'wird',act:'wtask',title:'ورد النهاردة',sub:wd?'تم':(wp+' من '+(wt===1?'صفحة':(wt===2?'صفحتين':wt+' صفحات'))),done:wd,late:false});
 }
 wirdList().forEach(function(x){
  if(!wirdOn(x,t)) return;
  var wdn=wirdDoneAt(x,t);
  var wsc2=wirdSec(x),wpre=(wsc2==='الورد'?'':(wsc2+' · '));
  var wper=wirdPeriodTxt(x);
  arr.push({id:'w'+x.id,act:'wirdt',title:x.title,sub:wdn?'تم':(wpre+((x.until||(x.days&&x.days.length))?wper:'ورد يومي')),done:wdn,late:false});
 });
 QACTS.forEach(function(a){
  var need=qTarget(a.k,t),got=qGot(t,a.k);
  if(need<=0) return;
  if(a.k==='read'&&(S.wird.pages||0)>0) return;   /* «ورد النهاردة» هو نفسه القراءة */
  if(a.k==='review'&&planDay(t)) return;          /* سطر خطة المراجعة هو نفسه المراجعة */
  var dn=got>=need;
  arr.push({id:'q_'+a.k,k:a.k,act:'qtask',title:a.n,sub:dn?'تم النهاردة':('فاضل '+unitW(need-got,a.u)),done:dn,late:false});
 });
 var pd=planDay(t);
 if(pd) arr.push({id:'plan',act:'plantick',title:'مراجعة من صفحة '+pd.from+' إلى '+pd.to,sub:(S.plan.done[t]?'تم · ':'')+unitW(pd.pages,'صفحة')+' · الجزء '+pd.juz+(pd.juz2!==pd.juz?' و '+pd.juz2:''),done:!!S.plan.done[t],late:false});
 var gs=gymSetsToday(),gd=!!(S.gym.done&&S.gym.done[t]);
 arr.push({id:'gym',act:'gymtask',title:'تمرين الجيم',sub:gd?'تم':(gs?gs+' مجموعة مسجلة':'لسه'),done:gd,late:false});
 ATH.forEach(function(a){
  var on=athDone(t,a.k);
  arr.push({id:'ath_'+a.k,k:a.k,act:'ath',title:a.n,sub:on?'تم':'لسه',done:on,late:false});
 });
 FARDS.forEach(function(f){
  var ap=athPrayDone(t,f.k);
  arr.push({id:'athp_'+f.k,k:f.k,act:'athp',title:'أذكار بعد صلاة '+f.n,sub:ap?'تم':'لسه',done:ap,late:false});
 });
 var sl=sadaqaLeft(t),sdT=(S.sadaqa.log[t]||0)>0;
 if(sl>0||sdT) arr.push({id:'sadaqa',act:'sadaqa',title:'صدقة الأسبوع',sub:sdT?'تم النهاردة':('فاضل '+sl+' من '+(S.sadaqa.goal||2)),done:sdT,late:false});
 S.tasks.forEach(function(x){
  if(!x.due)return;
  var dn=!!x.done,late=!dn&&x.due<t;
  arr.push({id:x.id,act:'taskdone',title:x.title,sub:dn?'تم':(late?'متأخر · ':'النهاردة · ')+fmtD(x.due),done:dn,late:late});
 });
 S.tracks.forEach(function(tr){
  var pp=tp(tr); if(pp.complete)return;
  if(tr.mode==='days'){
   if(pp.todayNeed<=0&&pp.loggedToday>0)return;
   arr.push({id:tr.id,act:'trackinc',title:tr.name,sub:'محتاج '+pp.todayNeed+' '+dw(pp.todayNeed)+' النهاردة'+(pp.behind>0?' · متأخر '+pp.behind:''),done:false,late:pp.behind>0});
  } else {
   var i,ln;
   var st0=Math.max(0,pp.done-pp.loggedToday);
   for(i=st0+1;i<=pp.done;i++) arr.push({id:tr.id,act:'lessondone',n:i,title:lessonName(tr,i),sub:tr.name+' · تم',done:true,late:false});
   for(i=1;i<=Math.max(pp.todayNeed,0);i++){
    ln=pp.done+i; if(ln>tr.total) break;
    arr.push({id:tr.id,act:'lessondone',n:ln,title:lessonName(tr,ln),
      sub:tr.name+(pp.todayNeed>1?' · درس '+i+' من '+pp.todayNeed+' النهاردة':' · درس النهاردة')+(pp.behind>0?' · متأخر '+pp.behind:''),
      done:false,late:pp.behind>0});
   }
  }
 });
 return arr;
}
function itemRow(it){
 return '<div class="row'+(it.late?' late':'')+'" data-act="'+it.act+'" data-id="'+esc(it.id)+'"'+(it.k?' data-k="'+it.k+'"':'')+(it.n?' data-n="'+it.n+'"':'')+'>'
  +'<span class="check'+(it.done?' on':'')+'">✓</span>'
  +'<div class="txt"><span class="t">'+esc(it.title)+'</span><span class="s'+(it.late?' red':'')+'">'+esc(it.sub)+'</span></div></div>';
}
function athChip(act,k,label,on){
 return '<button class="achip'+(on?' on':'')+'" data-act="'+act+'" data-k="'+k+'">'
  +'<span class="ac">✓</span><span class="alb">'+esc(label)+'</span></button>';
}
function athStrip(){
 var t=CUR,n=athAllDone(t),h='';
 h+='<section class="card"><div class="cardhead"><h2>الأذكار</h2><span class="pill">'+n+' من 8</span></div><div class="athgrid">';
 ATH.forEach(function(a){ h+=athChip('ath',a.k,a.n,athDone(t,a.k)); });
 FARDS.forEach(function(f){ h+=athChip('athp',f.k,'بعد '+f.n,athPrayDone(t,f.k)); });
 h+='</div><div class="hint">لمسة على كل ذكر تخلصه. <a data-act="go" data-scr="athkar">تفاصيل الأذكار</a></div></section>';
 return h;
}
function minsWord(m){
 if(m<1) return 'دلوقتي';
 if(m<60){ if(m===1)return 'دقيقة'; if(m===2)return 'دقيقتين'; if(m>=3&&m<=10)return m+' دقايق'; return m+' دقيقة'; }
 var hh=Math.floor(m/60),r=m%60;
 var hw=hh===1?'ساعة':(hh===2?'ساعتين':hh+' ساعات');
 return hw+(r?(' و'+r+' دقيقة'):'');
}
function nextPrayerCard(){
 var t=CUR,isT=(t===TODAY()),tt=ptimes(t),np=isT?nextPrayer(t):null,h='';
 h+='<section class="card"><div class="cardhead"><h2>الصلاة الجاية</h2><span class="pill">'+esc(cityOf().n)+'</span></div>';
 if(np) h+='<div class="npwrap"><div class="npn">'+np.n+'</div><div class="npt">'+np.t+'</div></div><div class="na-sub">فاضل '+minsWord(np.mins)+'</div>';
 else h+='<div class="npwrap"><div class="npn">خلصت صلوات النهاردة</div></div><div class="na-sub">الفجر بكرة '+hhmm(ptimes(ymd(addDays(parseD(t),1))).fajr)+'</div>';
 h+='<div class="hint" style="margin-top:8px">'+['fajr','dhuhr','asr','maghrib','isha'].map(function(k){return PNAMES[k]+' '+hhmm(tt[k]);}).join(' · ')+'</div>'
  +'<div class="btnrow"><button class="btn" data-act="go" data-scr="prayer">مواقيت الصلاة</button></div></section>';
 return h;
}
var HUBICON={
 awrad:'<svg viewBox="0 0 48 48"><path d="M24 9c5 4 8 8 8 12v3H16v-3c0-4 3-8 8-12z" fill="currentColor" opacity=".28"/><path d="M24 9c5 4 8 8 8 12v3H16v-3c0-4 3-8 8-12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="12" y="24" width="24" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 39v-6a4 4 0 018 0v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 20v19M41 20v19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="7" cy="17" r="2.2" fill="currentColor" opacity=".5"/><circle cx="41" cy="17" r="2.2" fill="currentColor" opacity=".5"/></svg>',
 uni:'<svg viewBox="0 0 48 48"><path d="M24 12l17 7-17 7-17-7z" fill="currentColor" opacity=".28"/><path d="M24 12l17 7-17 7-17-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 22v8c0 3.5 6 6.5 13 6.5s13-3 13-6.5v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M41 19v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 gym:'<svg viewBox="0 0 48 48"><rect x="6" y="19" width="5" height="10" rx="2" fill="currentColor"/><rect x="12" y="14" width="7" height="20" rx="2.5" fill="currentColor" opacity=".55"/><rect x="29" y="14" width="7" height="20" rx="2.5" fill="currentColor" opacity=".55"/><rect x="37" y="19" width="5" height="10" rx="2" fill="currentColor"/><path d="M19 24h10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
 habits:'<svg viewBox="0 0 48 48"><path d="M33.5 15.5A13 13 0 1 0 36 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M30 9.5l4 6.5 6.5-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 24.5l4.2 4.2L30 21" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 rep:'<svg viewBox="0 0 48 48"><rect x="9" y="29" width="6.5" height="10" rx="2" fill="currentColor" opacity=".4"/><rect x="20.7" y="23" width="6.5" height="16" rx="2" fill="currentColor" opacity=".62"/><rect x="32.5" y="15" width="6.5" height="24" rx="2" fill="currentColor"/><path d="M7 41.5h34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 field:'<svg viewBox="0 0 48 48"><rect x="8" y="17" width="32" height="21" rx="3.5" fill="currentColor" opacity=".24"/><rect x="8" y="17" width="32" height="21" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19 17v-3a3 3 0 013-3h4a3 3 0 013 3v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 26h32" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 26v3h4v-3" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};
var HUBS={
 awrad:{n:'أوراد',items:[['prayer','الصلاة'],['quran','القرآن'],['athkar','الأذكار'],['sadaqa','الصدقة'],['lectures','العلم ودروس التزكية']]},
 uni:{n:'الجامعة',items:[['rec','تسجيل المحاضرات'],['college','الكلية والمواد']]},
 gym:{n:'الجيم',items:[['gym','الجيم'],['exprog','تقدّم التمرين']]},
 field:{n:'مجالي',items:[['courses','الكورسات ومجالي']]},
 habits:{n:'العادات',items:[['habits','كل العادات · إضافة وتعديل']]}
};
function secList(k){ S.secRem=S.secRem||{}; if(!S.secRem[k]) S.secRem[k]=[]; return S.secRem[k]; }
function secTasks(k){ return (S.tasks||[]).filter(function(x){ return x.sec===k; }); }
/* ---- ورود يومية: دائم أو مؤقت، بتظهر في مهام اليوم والتقرير ---- */
function wirdList(){ if(!S.wirds) S.wirds=[]; return S.wirds; }
function wirdFind(id){ var a=wirdList(); for(var i=0;i<a.length;i++){ if(a[i].id===id) return a[i]; } return null; }
function wirdOn(x,d){ return (!x.from||x.from<=d)&&(!x.until||d<=x.until)&&wirdDayOn(x,d); }
function wirdDayOn(x,d){ var a=x.days; if(!a||!a.length) return true; return a.indexOf(parseD(d).getDay())>=0; }
var WDAY_N=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var WDAY_S=['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'];
function wirdDaysTxt(x){
 var a=(x.days||[]).slice().sort(function(p,q){ return p-q; });
 if(!a.length||a.length>=7) return 'كل يوم';
 if(a.length===1) return 'كل يوم '+WDAY_S[a[0]];
 if(a.length>=5) return a.length+' أيام في الأسبوع';
 return a.map(function(k){ return WDAY_N[k]; }).join(' و');
}
function wirdPeriodTxt(x){
 if(x.until) return 'مؤقت · '+wirdDaysTxt(x)+' · لحد '+fmtD(x.until);
 return 'دائم · '+wirdDaysTxt(x);
}
var WIRD_SECS=['الورد','الأذكار','القرآن','الصلاة','الصيام','الصدقة','الجيم'];
var WIRD_SCR={wird:'الورد',athkar:'الأذكار',prayer:'الصلاة',fast:'الصيام',sadaqa:'الصدقة',gym:'الجيم'};
function wirdSec(x){ var v=x&&x.sec; return (v&&WIRD_SECS.indexOf(v)>=0)?v:'الورد'; }
function wirdsIn(sec){ return wirdList().filter(function(x){ return wirdSec(x)===sec; }); }
function wirdsSectionCard(sec){
 var ws=wirdsIn(sec).filter(function(x){ return wirdOn(x,CUR); });
 if(!ws.length) return '';
 var h='<section class="card"><div class="cardhead"><h2>ورودك</h2><span class="pill">'+ws.length+'</span></div>';
 ws.forEach(function(x){
  var dn=wirdDoneAt(x,CUR);
  h+='<div class="row"><span class="stc '+(dn?'ok':'no')+'"></span>'
   +'<div class="txt" data-act="wirdt" data-id="w'+x.id+'"><span class="t">'+esc(x.title)+'</span>'
   +'<span class="s">'+wirdPeriodTxt(x)+'</span></div>'
   +'<button class="check'+(dn?' on':'')+'" data-act="wirdt" data-id="w'+x.id+'">✓</button></div>';
 });
 return h+'<div class="hint">تضيف وتشيل من «ورود يومية» في قسم القرآن.</div></section>';
}
function wirdListCard(){
 var wl=wirdList(),wOn=0,h='';
 wl.forEach(function(x){ if(wirdOn(x,CUR)) wOn++; });
 h+='<section class="card"><div class="cardhead"><h2>ورود يومية</h2><span class="pill">'+(wl.length?wOn+' شغال':'فاضية')+'</span></div>';
 if(!wl.length) h+='<div class="hint">ضيف ورد دائم أو مؤقت بمدة تحددها، وهتلاقيه كل يوم في «مهام اليوم» وفي التقرير.</div>';
 wl.forEach(function(x){
  var dn=wirdDoneAt(x,CUR),off=!wirdOn(x,CUR),expd=!!(x.until&&CUR>x.until);
  h+='<div class="row'+(off?' dimrow':'')+'"><span class="stc '+(off?'na':(dn?'ok':'no'))+'"></span>'
   +'<div class="txt" data-act="wirdt" data-id="w'+x.id+'"><span class="t">'+esc(x.title)+'</span>'
   +'<span class="s"><select class="inp tsel" data-act="wirdsec" data-id="'+x.id+'" aria-label="نوع الورد">'
   +WIRD_SECS.map(function(sc2){ return '<option value="'+sc2+'"'+(wirdSec(x)===sc2?' selected':'')+'>'+sc2+'</option>'; }).join('')
   +'</select>'+wirdPeriodTxt(x)+(expd?' · خلص':(off?' · مش النهاردة':''))+'</span></div>'
   +'<button class="check'+(dn?' on':'')+'" data-act="wirdt" data-id="w'+x.id+'">✓</button>'
   +'<button class="xbtn'+(arm.id===x.id?' armed':'')+'" data-act="wirddel" data-id="w'+x.id+'">✕</button></div>';
 });
 h+='<form class="form" data-form="wirdadd"><input class="inp" name="name" placeholder="مثال: قراءة سورة الملك كل يوم">'
  +'<div class="frow"><div><div class="lbl">نوع الورد</div><select class="inp" name="sec">'
  +WIRD_SECS.map(function(sc3){ return '<option value="'+sc3+'"'+(sc3==='الورد'?' selected':'')+'>'+sc3+'</option>'; }).join('')
  +'</select></div>'
  +'<div><div class="lbl">المدة</div><select class="inp" name="kind" data-act="wirdkind"><option value="perm">دائم</option><option value="temp">مؤقت</option></select></div>'
  +'</div><div class="untilwrap" id="untilwrap"><div class="lbl">لحد تاريخ</div><input class="inp" type="date" name="until"></div>'
  +'<div class="lbl" style="margin-top:6px">أيام الأسبوع</div>'
  +'<div class="wrow">'+[6,0,1,2,3,4,5].map(function(wd){ return '<label class="wchk"><input type="checkbox" name="wd" value="'+wd+'"><span>'+WDAY_S[wd]+'</span></label>'; }).join('')+'</div>'
  +'<div class="hint" style="margin-top:-2px">من غير ما تعلّم حاجة = كل يوم.</div>'
  +'<button class="btn solid wide" type="submit" style="margin-top:8px">زوّد ورد</button></form></section>';
 return h;
}
function wirdDoneAt(x,d){ return !!((x.log||{})[d]); }
function wirdToggle(x,d){ x.log=x.log||{}; if(x.log[d]) delete x.log[d]; else x.log[d]=true; }
function migrateWirds(s){
 if(!s.wirds) s.wirds=[];
 if(!s.tasks||!s.tasks.length) return false;
 var moved=false;
 s.tasks=s.tasks.filter(function(x){
  if(x.sec==='awrad'){ s.wirds.push({id:x.id||uid(),title:x.title,sec:'الورد',from:TODAY(),until:'',log:{}}); moved=true; return false; }
  return true;
 });
 return moved;
}
var SECPH={awrad:'مثال: أخلص الورد قبل الفجر',uni:'مثال: أسلم تقرير المادة',gym:'مثال: تمرين ظهر وبطن',field:'مثال: أخلص درس الكورس'};
var SECPH2={awrad:'مثال: ورد القرآن',uni:'مثال: مذاكرة المادة',gym:'مثال: الجيم',field:'مثال: درس الكورس'};
function hubGrid(){
 var items=[['awrad','أوراد'],['uni','الجامعة'],['gym','الجيم'],['field','مجالي'],['habits','العادات']];
 var h='<div class="hubs">';
 items.forEach(function(it){
  h+='<button class="hub'+(it[0]==='gym'?' gym-tile':'')+'" data-act="go" data-scr="hub" data-h="'+it[0]+'"><span class="hi">'+HUBICON[it[0]]+'</span>'
   +'<span class="hn">'+it[1]+'</span></button>';
 });
 return h+'</div>';
}
R.launch=function(){
 var items=[['awrad','أوراد'],['uni','الجامعة'],['gym','الجيم'],['field','مجالي'],['habits','العادات']];
 var t=TODAY(),r=dayReport(t),left=Math.max(0,r.total-r.done);
 var h='<button class="todaystrip" data-act="gotoday"><span class="tsc">'+(left?left:'✓')+'</span>'
  +'<span><span class="tsn">'+(left?('فاضل '+left+' حاجة النهاردة'):'خلصت كل حاجة النهاردة ✓')+'</span>'
  +'<span class="tss">خلصت '+r.done+' من '+r.total+' · افتح مهام اليوم</span></span>'
  +'<span class="tsar">‹</span></button><div class="lgrid">';
 items.forEach(function(it){
  h+='<button class="ltile'+(it[0]==='gym'?' gym-tile':'')+'" data-act="go" data-scr="hub" data-h="'+it[0]+'"><span class="li">'+HUBICON[it[0]]+'</span>'
   +'<span class="ln">'+it[1]+'</span></button>';
 });
 h+='<button class="ltile" data-act="go" data-scr="library"><span class="li"><svg viewBox="0 0 48 48"><path d="M10 12h10c2 0 4 2 4 4v22c0-2-2-3-4-3H10zM38 12H28c-2 0-4 2-4 4v22c0-2 2-3 4-3h10z" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg></span>'
   +'<span class="ln">مكتبتي</span></button>';
 h+='<button class="ltile" data-act="go" data-scr="ai"><span class="li" style="font-size:40px">✨</span><span class="ln">المساعد</span></button>';
 h+='<button class="ltile" data-act="go" data-scr="report"><span class="li">'+HUBICON.rep+'</span>'
  +'<span class="ln">التقارير</span></button>';
 h+='</div>';
 return h;
};
/* أيام الصيام: الاتنين والخميس + الأيام البيض 13 و14 و15 من كل شهر هجري */
var HIJ_CACHE={};
/* التقويم الهجري: محسوب على أم القرى، والبلد يحدد الفرق بالأيام عن أم القرى */
var HIJ_COUNTRIES=[['السعودية',0],['الإمارات',0],['الكويت',0],['قطر',0],['البحرين',0],['عمان',-1],
 ['مصر',-1],['الأردن',-1],['فلسطين',-1],['سوريا',-1],['لبنان',-1],['العراق',-1],['اليمن',-1],
 ['السودان',-1],['ليبيا',-1],['تونس',-1],['الجزائر',-1],['المغرب',-1],['موريتانيا',-1],
 ['الصومال',-1],['جيبوتي',-1],['جزر القمر',-1]];
function hijriCfg(){ if(!S.hijri) S.hijri={c:'مصر',off:-1}; if(!S.hijri.c) S.hijri.c='مصر'; return S.hijri; }
function hijriOff(){ return clamp(num(hijriCfg().off,0),-2,2); }
function hijriCountryDef(c){ for(var i=0;i<HIJ_COUNTRIES.length;i++){ if(HIJ_COUNTRIES[i][0]===c) return HIJ_COUNTRIES[i][1]; } return 0; }
function hijriLabel(){ var o=hijriOff(); if(o===0) return 'أم القرى'; return 'معدّل '+Math.abs(o)+(Math.abs(o)===1?' يوم':' أيام'); }
function hijriFallback(dt){
 var days=Math.floor((Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())-Date.UTC(622,6,19))/86400000);
 var mo=Math.floor(days/29.530588);
 return {d:(days-Math.floor(mo*29.530588))+1,m:(mo%12)+1,y:Math.floor(mo/12)+1,name:''};
}
function hijriOf(ds){
 var off=hijriOff(),ck=off+':'+ds;
 if(HIJ_CACHE[ck]) return HIJ_CACHE[ck];
 var d=addDays(parseD(ds),off),r=null;
 try{
  var f=new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'});
  var g={}; f.formatToParts(d).forEach(function(x){ if(x.type!=='literal') g[x.type]=x.value; });
  var hd=parseInt(g.day,10),hy=parseInt(g.year,10);
  if(hd>0&&hy>0) r={d:hd,m:0,y:hy,name:String(g.month||'').replace(/\s*هـ\s*$/,'')};
 }catch(e){}
 if(!r) r=hijriFallback(d);
 HIJ_CACHE[ck]=r; return r;
}
function hijriWhite(ds){ var hd=hijriOf(ds).d; return hd===13||hd===14||hd===15; }
function isFastDay(d){ var w=parseD(d).getDay(); if(w===1||w===4) return true; return hijriWhite(d); }
function fastWhyShort(d){
 var w=parseD(d).getDay(),h=hijriOf(d),out=[];
 if(w===1) out.push('الاتنين');
 if(w===4) out.push('الخميس');
 if(hijriWhite(d)) out.push(h.d+(h.name?(' '+h.name):' هجري'));
 return out.join(' · ');
}
function fastWhy(d){
 var w=parseD(d).getDay(),h=hijriOf(d),out=[];
 if(w===1) out.push('الاتنين');
 if(w===4) out.push('الخميس');
 if(hijriWhite(d)) out.push('الأيام البيض · '+h.d+(h.name?(' '+h.name):' هجري'));
 return out.join(' · ');
}
function fastState(d){ return ((S.fast&&S.fast.log&&S.fast.log[d])||''); }
function fastDone(d){ return fastState(d)==='y'; }
function fastSet(d,v){
 S.fast=S.fast||{}; S.fast.log=S.fast.log||{};
 if(S.fast.log[d]===v) delete S.fast.log[d]; else S.fast.log[d]=v;
}
function fastCount(){
 var n=0,o=(S.fast&&S.fast.log)||{};
 for(var k in o){ if(o[k]==='y') n++; }
 return n;
}
function nextFastDay(from){
 var base=from||TODAY(),d=parseD(base);
 for(var i=0;i<10;i++){
  var k=ymd(addDays(d,i));
  if(k>base&&isFastDay(k)) return k;
 }
 return '';
}
function fastOpts(d){
 var st=fastState(d);
 return '<div class="fopts">'
  +'<button class="fopt'+(st==='y'?' on':'')+'" data-act="fastset" data-d="'+d+'" data-v="y">صمت</button>'
  +'<button class="fopt'+(st==='n'?' on':'')+'" data-act="fastset" data-d="'+d+'" data-v="n">مصمتش</button></div>';
}
function fastRow(){
 return fastOpts(CUR);
}
function fastStateWord(d){
 var st=fastState(d);
 return st==='y'?'صمت':(st==='n'?'مصمتش':'مش متسجل');
}
R.fast=function(){
 var t=CUR,isF=isFastDay(t),st=fastState(t),h='';
 h+='<div class="sechead">'+fastStc(t)+'<h2>الصيام</h2><span class="cnt">'+fastCount()+' يوم صمت</span></div>';
 h+='<section class="card">';
 h+='<div class="hint">'+(t===TODAY()?'النهاردة':'يوم '+fmtD(t))+' · تقدر تسجل صيام أي يوم. المستحب الاتنين والخميس.</div>';
 h+=fastOpts(t);
 h+='</section>';
 h+='<section class="card"><div class="cardhead"><h2>الأسبوع</h2></div><div class="wk">';
 for(var i=6;i>=0;i--){
  var dd=addDays(parseD(TODAY()),-i),k=ymd(dd),v=fastState(k);
  h+='<button class="wday'+(v==='y'?' on':'')+(v==='n'?' no':'')+(k===TODAY()?' today':'')+'" data-act="fastopen" data-d="'+k+'">'
   +'<span>'+WSHORT[dd.getDay()]+'</span><b>'+(v==='y'?'✓':(v==='n'?'✕':dd.getDate()))+'</b></button>';
 }
 h+='</div><div class="hint">الأسبوع كله مفتوح. دوس على أي يوم تعلّمه.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>آخر 4 أسابيع</h2></div>';
 var rows=[],d0=parseD(TODAY());
 for(var j=27;j>=0;j--){ var kk=ymd(addDays(d0,-j)); if(fastState(kk)) rows.push(kk); }
 if(!rows.length) h+='<div class="empty">لسه ما سجلتش صيام في آخر 4 أسابيع</div>';
 else {
  h+='<ul class="days">';
  rows.forEach(function(kk){
   var v=fastState(kk);
   h+='<li class="day'+(v==='y'?' done':'')+'"><span class="d">'+fmtL(kk)+'</span><span class="pg">'+fastStateWord(kk)+'</span>'
    +'<button class="check'+(v==='y'?' on':'')+'" data-act="fastopen" data-d="'+kk+'">✓</button></li>';
  });
  h+='</ul>';
 }
 h+='</section>';
 return h;
};
function serList(){ if(!S.series) S.series=[]; return S.series; }
function serFind(id){ var a=serList(); for(var i=0;i<a.length;i++){ if(a[i].id===id) return a[i]; } return null; }
function serTotal(s){ return clamp(num(s&&s.total,0),0,999); }
function serDoneN(s){ var n=0,t=serTotal(s); if(!s||!s.done) return 0; for(var k in s.done){ if(s.done[k]&&num(k,0)<=t&&num(k,0)>0) n++; } return n; }
function serPlanned(s){ return serTotal(s)>0 && !!s.start; }
function serOpen(s){ return serPlanned(s) && !s.end; }
function serPlan(s){
 var out=[],total=serTotal(s),i;
 if(!serPlanned(s)) return {days:[],n:0,total:total,open:false};
 var d0=parseD(s.start);
 if(!s.end){
  for(i=0;i<total;i++) out.push({i:i+1,date:ymd(addDays(d0,i)),from:i+1,to:i+1,lessons:1});
  return {days:out,n:out.length,total:total,open:true};
 }
 var days=Math.max(1,diffDays(s.start,s.end)+1);
 if(days>total) days=total;
 var base=Math.floor(total/days),extra=total-base*days,p=1;
 for(i=0;i<days;i++){
  var n=base+(i>=days-extra?1:0),to=p+n-1;
  out.push({i:i+1,date:ymd(addDays(d0,i)),from:p,to:to,lessons:n});
  p=to+1;
 }
 return {days:out,n:out.length,total:total,open:false};
}
function serDayPlan(s,date){ var d=serPlan(s).days,i; for(i=0;i<d.length;i++){ if(d[i].date===date) return d[i]; } return null; }
function serDayDone(s,d){ if(!d) return false; for(var i=d.from;i<=d.to;i++){ if(!s.done[i]) return false; } return true; }
function serNext(s){ var t=serTotal(s),i; for(i=1;i<=t;i++){ if(!s.done[i]) return i; } return 0; }
function serBehind(s){
 if(!serPlanned(s)||serOpen(s)) return 0;
 var pl=serPlan(s),today=TODAY(),n=0;
 pl.days.forEach(function(d){ if(d.date<today){ for(var i=d.from;i<=d.to;i++){ if(!s.done[i]) n++; } } });
 return n;
}
function serRow(s){
 var t=serTotal(s),dn=serDoneN(s),nx=serNext(s),sub,bar=false;
 if(!serPlanned(s)) sub='لسه محتاج تحدد عدد الدروس والتاريخ';
 else if(!nx){ sub='خلصت السلسلة · '+dn+' من '+t; bar=true; }
 else if(serOpen(s)){ sub='الدرس '+nx+' من '+t+' · فاضل '+(t-dn); bar=true; }
 else { sub='الدرس '+nx+' من '+t; bar=true; }
 return '<button class="serrow" data-act="go" data-scr="series" data-h="'+s.id+'">'
  +'<span class="sern">'+esc(s.name)+'</span><span class="sers">'+sub+'</span>'
  +(bar?'<span class="sbar"><i style="width:'+pct(dn,t)+'%"></i></span>':'')
  +'</button>';
}
R.series=function(){
 var s=serFind(arg),h='';
 if(!s) return '<div class="card"><div class="empty">السلسلة مش موجودة</div></div>';
 var t=serTotal(s),dn=serDoneN(s),nx=serNext(s),pl=serPlan(s),isOpen=serOpen(s),behind=serBehind(s),i;
 var td=isOpen?(nx?{from:nx,to:nx,lessons:1,date:TODAY(),open:true}:null):serDayPlan(s,TODAY());
 h+='<div class="sechead"><span class="dm"></span><h2>'+esc(s.name)+'</h2><span class="cnt">'+dn+' من '+t+'</span></div>';
 h+='<section class="card">';
 if(!serPlanned(s)){
  h+='<div class="empty">حدد عدد الدروس وتاريخ البداية والنهاية تحت، والتطبيق يقسّمهم عليك كل يوم.</div>';
 } else {
  h+='<div class="hero"><div class="hl">'+(td?('النهاردة · '+(td.from===td.to?('الدرس '+td.from):('من الدرس '+td.from+' إلى '+td.to))):(!nx?'خلصت السلسلة ✓':(TODAY()<s.start?'الخطة تبدأ '+fmtD(s.start):'خلصت أيام الخطة')))+'</div>'
   +'<div class="hv">'+dn+' <small>من '+t+' درس</small></div>'
   +'<div class="bar"><i style="width:'+pct(dn,t)+'%"></i></div></div>';
  if(td){
   if(td.open){
    h+='<button class="btn solid wide" data-act="sernext" data-id="'+s.id+'">علّم الدرس '+td.from+' خلص</button>';
   } else {
    h+='<button class="btn'+(serDayDone(s,td)?'':' solid')+' wide" data-act="serday" data-id="'+s.id+'" data-d="'+td.date+'">'+(serDayDone(s,td)?'حصة النهاردة تمت ✓':'علّم حصة النهاردة ('+td.lessons+' '+(td.lessons===1?'درس':'دروس')+')')+'</button>';
   }
  }
  if(nx&&!(td&&td.open)) h+='<button class="btn wide" data-act="sernext" data-id="'+s.id+'" style="margin-top:8px">علّم الدرس '+nx+' خلص</button>';
  if(isOpen) h+='<div class="hint">'+(nx?('فاضل '+(t-dn)+' '+(t-dn===1?'درس':'دروس')+' · درس كل يوم، وتقدر تعلّم أكتر من درس في اليوم لو حبيت.'):'خلصت السلسلة كلها ✓')+'</div>';
  else h+='<div class="hint">'+(behind?('فاضل '+behind+' '+(behind===1?'درس':'دروس')+' من أيام فاتت، كمّل من مكانك عادي.'):'ماشي على الخطة.')+'</div>';
 }
 h+='</section>';
 h+='<section class="card"><div class="cardhead"><h2>ظبط السلسلة</h2></div><form class="form" data-form="serplan" data-id="'+s.id+'">'
  +'<div class="frow"><div><div class="lbl">عدد الدروس</div><input class="inp" type="number" inputmode="numeric" name="total" value="'+(t||'')+'" placeholder="20"></div>'
  +'<div><div class="lbl">خلصت لحد دلوقتي</div><div class="hint" style="margin-top:10px">'+dn+' درس</div></div></div>'
  +'<div class="frow"><div><div class="lbl">تبدأ</div><input class="inp" type="date" name="start" value="'+(s.start||TODAY())+'"></div>'
  +'<div><div class="lbl">تخلص (اختياري)</div><input class="inp" type="date" name="end" value="'+(s.end||'')+'"></div></div>'
  +'<button class="btn solid wide" type="submit" style="margin-top:8px">حفظ الخطة</button></form></section>';
 if(t>0){
  h+='<section class="card"><div class="cardhead"><h2>الدروس</h2><span class="pill">'+t+'</span></div>'
   +'<details><summary class="btn wide ghost" style="list-style:none">افتح كل الدروس · '+t+'</summary>';
  for(i=1;i<=t;i++){
   var dd=!!s.done[i];
   h+='<div class="row"><span class="check'+(dd?' on':'')+'" data-act="serles" data-id="'+s.id+'" data-i="'+i+'">✓</span>'
    +'<div class="txt" data-act="serles" data-id="'+s.id+'" data-i="'+i+'"><span class="t"'+(dd?' style="text-decoration:line-through;color:var(--mut)"':'')+'>الدرس '+i+'</span></div></div>';
  }
  h+='</details></section>';
 }
 if(pl.n){
  h+='<section class="card"><div class="cardhead"><h2>سجل الأيام</h2><span class="pill">'+pl.n+' يوم</span></div><ul class="days">';
  pl.days.forEach(function(x){
   var dn2=serDayDone(s,x);
   h+='<li class="day'+(x.date===TODAY()?' today':'')+(dn2?' done':'')+'"><span class="d">'+fmtD(x.date)+'</span>'
    +'<span class="pg">'+(x.from===x.to?('الدرس '+x.from):('من '+x.from+' إلى '+x.to))+'</span>'
    +'<button class="check'+(dn2?' on':'')+'" data-act="serday" data-id="'+s.id+'" data-d="'+x.date+'">✓</button></li>';
  });
  h+='</ul></section>';
 }
 h+='<section class="card"><div class="btnrow"><button class="btn" data-act="serdel" data-id="'+s.id+'">امسح السلسلة</button></div></section>';
 return h;
};
R.hub=function(){
 var k=(arg&&HUBS[arg])?arg:'awrad',H=HUBS[k],h='';
 if(k==='gym'){
  h=R.gym();
 } else {
 h+='<div class="sechead"><span class="dm"></span><h2>'+H.n+'</h2></div>';
 H.items.forEach(function(it){ h+='<button class="linkrow" data-act="go" data-scr="'+it[0]+'">'+it[1]+'<span class="ar">‹</span></button>'; });
 }
 if(k==='awrad'){
  h+='<section class="card"><div class="cardhead"><h2>'+fastStc(CUR)+'الصيام</h2><span class="pill">أي يوم</span></div>'
   +fastRow()
   +'<div class="hint">'+fastCount()+' يوم صمت · <a data-act="go" data-scr="fast">سجل الصيام</a></div></section>';
 }
 if(k==='habits'){
  var allH=S.habits||[];
  var bl=allH.filter(function(x){ return x.type!=='quit'; });
  var ql=allH.filter(function(x){ return x.type==='quit'; });
  h+='<div class="sechead"><span class="dm"></span><h2>عادات عايز أبنيها</h2><span class="cnt">'+bl.length+'</span></div>';
  if(!bl.length) h+='<div class="card"><div class="empty">مفيش عادات هنا لسه · ضيفها من «كل العادات»</div></div>';
  bl.forEach(function(hb){ h+=habitCard(hb); });
  h+='<div class="sechead"><span class="dm"></span><h2>عادات عايز أبطلها</h2><span class="cnt">'+ql.length+'</span></div>';
  if(!ql.length) h+='<div class="card"><div class="empty">مفيش عادات بتوقفها دلوقتي</div></div>';
  ql.forEach(function(hb){ h+=habitCard(hb); });
 }
 if(k!=='awrad'&&k!=='gym'){
 var st=secTasks(k),dn=st.filter(function(x){return x.done;}).length;
 h+='<section class="card"><div class="cardhead"><h2>تاسكات '+H.n+'</h2><span class="pill">'+(st.length?dn+' من '+st.length:'فاضية')+'</span></div>';
 st.forEach(function(x){
  h+='<div class="row'+(x.done?'':'')+'"><span class="check'+(x.done?' on':'')+'" data-act="sectask" data-id="'+x.id+'">✓</span>'
   +'<div class="txt" data-act="sectask" data-id="'+x.id+'"><span class="t"'+(x.done?' style="text-decoration:line-through;color:var(--mut)"':'')+'>'+esc(x.title)+'</span>'
   +'<span class="s">'+H.n+'</span></div>'
   +'<button class="xbtn'+(arm.id===x.id?' armed':'')+'" data-act="sectaskdel" data-id="'+x.id+'">✕</button></div>';
 });
 h+='<form class="form" data-form="secTask" data-sec="'+k+'"><input class="inp" name="name" placeholder="'+SECPH[k]+'">'
  +'<button class="btn solid wide" type="submit" style="margin-top:8px">زوّد تاسك</button></form></section>';
 }
 if(k!=='gym'){
 var rl=secList(k);
 h+='<section class="card"><div class="cardhead"><h2>تذكيرات '+H.n+'</h2><span class="pill">'+rl.filter(function(r){return r.on;}).length+' شغال</span></div>';
 if(!rl.length) h+='<div class="hint">مفيش تذكيرات هنا. زوّد تذكير بيخص القسم ده بس.</div>';
 rl.forEach(function(r){
  h+='<div class="srow2"><div class="srow2t">'+esc(r.title)+'</div>'
   +'<input class="inp t24" type="time" dir="ltr" value="'+esc(r.t||'09:00')+'" data-act="secremtime" data-id="'+r.id+'">'
   +'<button class="btn small'+(r.on?' solid':'')+'" data-act="secremtoggle" data-id="'+r.id+'">'+(r.on?'شغال':'مقفول')+'</button>'
   +'<button class="xbtn'+(arm.id===r.id?' armed':'')+'" data-act="secremdel" data-id="'+r.id+'">✕</button></div>';
 });
 h+='<form class="form" data-form="secRem" data-sec="'+k+'"><div class="frow"><div><div class="lbl">تذكير جديد</div>'
  +'<input class="inp" name="title" placeholder="'+SECPH2[k]+'"></div>'
  +'<div><div class="lbl">الساعة</div><input class="inp t24" type="time" dir="ltr" name="t" value="09:00"></div></div>'
  +'<button class="btn solid wide" type="submit">زوّد التذكير</button></form></section>';
 h+='<div class="hint">تذكيرات القسم ده بتوصل كإشعار على التلفون في الميعاد اللي تحدده، وبتفضل كل يوم.</div>';
 }
 return h;
};
R.today=function(){
 var t=CUR,h=dayBar();
 h+=nextCard();
 h+=nextPrayerCard();
 h+=tasksCard();
 return h;
};
