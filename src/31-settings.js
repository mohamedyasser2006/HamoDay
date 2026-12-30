/* ================= settings ================= */
R.settings=function(){
 var h='';
 h+='<section class="card"><div class="cardhead"><h2>المظهر</h2></div><div class="switch">'
  +[['auto','حسب التلفون'],['light','فاتح'],['dark','غامق']].map(function(v){
    return '<button class="seg'+((S.theme||'auto')===v[0]?' on':'')+'" data-act="theme" data-v="'+v[0]+'">'+v[1]+'</button>';
  }).join('')+'</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>الإشعارات</h2>'
  +'<button class="check'+(S.notify!==false?' on':'')+'" data-act="notify">✓</button></div>'
  +'<div class="hint">لما تقفلها مفيش تنبيهات خالص. وقت كل حاجة تظبطه من شاشة التذكيرات.</div>'
  +'<button class="btn wide" data-act="go" data-scr="rem" style="margin-top:8px">افتح التذكيرات</button></section>';
 h+='<section class="card"><div class="cardhead"><h2>أهداف يومية</h2></div>'
  +'<form class="form" data-form="targets">'
  +'<div class="frow"><div><div class="lbl">صفحات الورد</div><input class="inp" type="number" inputmode="numeric" name="wird" value="'+(S.wird.pages||0)+'"></div></div>'
  +'<div class="frow">'+QACTS.map(function(a){
     return '<div><div class="lbl">'+a.n+'</div><input class="inp" type="number" inputmode="numeric" name="q_'+a.k+'" value="'+(S.quran.t[a.k]||0)+'"></div>';
    }).join('')+'</div>'
  +'<div class="hint">«قراءة» بتاخد عدد صفحات ورد النهاردة أوتوماتيك، و«مراجعة» بتاخد صفحات خطة المراجعة لليوم. الأرقام اللي بتكتبها هنا بتشتغل لو الورد أو الخطة متقفلة.</div>'
  +'<button class="btn solid wide" type="submit">حفظ</button></form></section>';
 h+='<section class="card"><div class="cardhead"><h2>إشعار واحد في اليوم</h2>'
  +'<button class="check'+((S.quiet&&S.quiet.on)?' on':'')+'" data-act="quiet">✓</button></div>'
  +'<div class="hint">لما يكون مفعّل، مش هتجيلك تذكيرات كتير — إشعار واحد بس في الوقت اللي تختاره، فيه اللي فاضل عليك النهاردة.</div>'
  +'<div class="frow" style="margin-top:8px"><div><div class="lbl">وقت الإشعار</div>'
  +'<input class="inp t24" type="time" dir="ltr" value="'+((S.quiet&&S.quiet.t)||'07:00')+'" data-act="quiettime"></div>'
  +'<div><div class="lbl">تذكير الوتر</div><input class="inp t24" type="time" dir="ltr" value="'+((S.rem.witr&&S.rem.witr.t)||'22:30')+'" data-act="wittime"></div></div>'
  +'<div class="hint">الوتر: '+((S.rem.witr&&S.rem.witr.on!==false)?'مفعّل':'مقفول')+' — تقدر تقفله من التذكيرات.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>مواقيت الصلاة</h2><span class="pill">'+esc(cityOf().n)+'</span></div>'
  +'<div class="lbl">المدينة</div>'
  +'<button class="pickrow" data-act="go" data-scr="place"><span class="prt">'+esc(cityOf().n)+'</span><span class="prs">'+esc(cityOf().g)+'</span><span class="ar">‹</span></button>'
  +'<div class="hint">اختار محافظتك وبعدها المدينة، والمواقيت بتتحسب على إحداثياتها على تلفونك.</div>'
  +'<div class="cardhead" style="margin-top:12px"><h2>تنبيه قبل الصلاة</h2><button class="check'+(S.prayer.alerts!==false?' on':'')+'" data-act="palert">✓</button></div>'
  +'<div class="switch" style="margin-top:8px">'+[5,10,15,20,30].map(function(m){
     return '<button class="seg'+((num(S.prayer.before,15))===m?' on':'')+'" data-act="pbefore" data-v="'+m+'">'+m+'</button>';
    }).join('')+'<span class="note" style="align-self:center">دقيقة قبل كل صلاة</span></div>'
  +'<div class="hint">المواقيت محسوبة على تلفونك من غير إنترنت، وبتتظبط كل يوم لوحدها.</div></section>';
 var hj=hijriOf(TODAY()),hjw=fastWhy(TODAY());
 h+='<section class="card"><div class="cardhead"><h2>التقويم الهجري</h2><span class="pill">'+hijriLabel()+'</span></div>'
  +'<div class="lbl">البلد</div>'
  +'<select class="inp" data-act="hijcountry">'+HIJ_COUNTRIES.map(function(c){ return '<option value="'+c[0]+'"'+(hijriCfg().c===c[0]?' selected':'')+'>'+c[0]+'</option>'; }).join('')+'</select>'
  +'<div class="lbl" style="margin-top:10px">الفرق عن أم القرى</div>'
  +'<div class="switch">'+[-2,-1,0,1,2].map(function(o){ return '<button class="seg'+(hijriOff()===o?' on':'')+'" dir="ltr" data-act="hijoff" data-v="'+o+'">'+(o>0?('+'+o):(o===0?'0':o))+'</button>'; }).join('')+'</div>'
  +'<div class="kv" style="margin-top:6px"><span>النهاردة هجري</span><b>'+hj.d+(hj.name?(' '+hj.name):'')+' '+hj.y+'</b></div>'
  +'<div class="kv"><span>النهاردة</span><b>'+(isFastDay(TODAY())?('من أيام الصيام · '+hjw):'مش من أيام الصيام')+'</b></div>'
  +'<div class="hint">التاريخ محسوب على أم القرى (السعودية). أغلب الدول اللي بتعتمد الرؤية بتتأخر عنه يوم، فاختار بلدك ولو التاريخ فوق مش مطابق لتقويم بلدك غيّر الفرق.</div>'
  +'<div class="hint">أيام الصيام: الاتنين والخميس + 13 و14 و15 من كل شهر هجري، وبتتغير مع التعديل ده.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>البيانات</h2></div>'
  +'<div class="hint">كل حاجة محفوظة على تلفونك بس. مفيش حساب ومفيش سيرفر. اعمل نسخة احتياطية كل فترة عشان لو التلفون باظ ما تخسرش حاجة.</div>'
  +'<div class="btnrow"><button class="btn solid" data-act="bexport">صدّر نسخة</button>'
  +'<button class="btn" data-act="bimport">استورد نسخة</button></div>'
  +'<div class="btnrow"><button class="btn" data-act="brestore">استرجع آخر نسخة محفوظة</button></div>'
  +'<button class="btn wide" data-act="reset" style="margin-top:8px;color:var(--red)">مسح كل البيانات</button></section>';
 return h;
};
