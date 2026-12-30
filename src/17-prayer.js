/* ================= prayer ================= */
R.prayer=function(){
 var t=CUR,p=plog(t),th=S.prayer.tah.target||8,h=dayBar();
 var tt=ptimes(t),np=(t===TODAY()?nextPrayer(t):null);
 h+='<section class="card"><div class="cardhead"><h2>مواقيت النهاردة</h2><span class="pill">'+esc(cityOf().n)+'</span></div>'
  +PKEYS.map(function(k){ return '<div class="kv"><span>'+k.n+'</span><b>'+hhmm(tt[k.k])+'</b></div>'; }).join('')
  +(np?'<div class="hint">الجاي: '+np.n+' الساعة '+np.t+' · فاضل '+minsWord(np.mins)+'.</div>':'')
  +'<div class="hint">'+((S.prayer.alerts!==false)?('فيه تنبيه قبل كل صلاة بـ '+num(S.prayer.before,15)+' دقيقة.'):'تنبيهات الصلاة مقفولة.')+'</div>'
  +'<button class="btn wide" data-act="go" data-scr="settings" style="margin-top:8px">تعديل المدينة والتنبيه</button></section>';
 h+='<section class="card">'+(t===TODAY()?'<div class="cardhead"><h2>فروض النهاردة</h2>':'<div class="cardhead"><h2>فروض '+fmtD(t)+'</h2>')+'<span class="pill'+(fardDone(t)<5?' red':'')+'">'+fardDone(t)+' من 5</span></div>'
  +prayerRows(p)+'<div class="hint">اختار «في الوقت» أو «برا الوقت»، وبعدها جماعة أو منفرد. التكبيرة بتظهر مع الجماعة.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>سنن النهاردة</h2><span class="pill">'+((duhaDone(t)?1:0)+(witrDone(t)?1:0))+' من 2</span></div>'
  +sunnaExtraRows(p)+'</section>';
 h+='<section class="card"><div class="cardhead"><h2>'+stc(sunanDone(t)>=sunanTotal())+'السنن الرواتب</h2><span class="pill">'+sunanDone(t)+' من '+sunanTotal()+'</span></div>'
  +sunanRows(p)+'<div class="hint">دايرة واحدة لكل سنة. دوس عليها لما تخلصها، ودوس تاني عشان تشيلها.</div></section>';
 var tr=remDefault('tahajjud','04:00');
 h+='<section class="card"><div class="cardhead"><h2>'+stc(tahDone(t)>=th)+'قيام الليل</h2><span class="pill">'+tahDone(t)+' من '+th+'</span></div>'
  +tahRow(t)
  +'<form class="form" data-form="tah">'
  +'<div class="frow"><div><div class="lbl">عدد الركعات</div><input class="inp" type="number" inputmode="numeric" name="target" value="'+th+'"></div>'
  +'<div><div class="lbl">وقت التذكير</div><input class="inp t24" type="time" dir="ltr" name="time" value="'+(tr.t||'04:00')+'"></div></div>'
  +'<div class="hint">التذكير بيتفعّل من شاشة التذكيرات.</div>'
  +'<button class="btn solid wide" type="submit">حفظ</button></form></section>';
 h+='<section class="card"><div class="cardhead"><h2>آخر 7 أيام</h2></div>'+hist7(function(d){ return fardDone(d)+'/5'+(jamCount(d)?' · جماعة '+jamCount(d):'')+(takCount(d)?' · تكبيرة '+takCount(d):''); })+'</section>';
 return h;
};