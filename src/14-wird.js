/* ================= wird ================= */
function wirdBlocks(t){
 var w=wlog(t),wp=w.p||0,wt=S.wird.pages||0;
 var h='';
 h+='<div class="hero"><div class="hl">'+stc(wirdDone(t))+(t===TODAY()?'ورد النهاردة':'ورد يوم '+fmtD(t))+'</div><div class="hv">'+wp+' <small>من '+wt+' صفحة</small></div>'
  +'<div class="bar"><i style="width:'+pct(wp,wt)+'%"></i></div>'
  +(S.wird.scope?'<div class="hl" style="margin-top:6px">'+esc(S.wird.scope)+'</div>':'')
  +'<div class="btnrow"><button class="btn" data-act="wird" data-n="1">+1</button><button class="btn" data-act="wird" data-n="5">+5</button>'
  +'<button class="btn solid" data-act="wirddone">'+(wp>=wt?'تم ✓':'خلصت الورد')+'</button></div>'
  +'<div class="btnrow"><button class="btn" data-act="wird" data-n="-1">ناقص 1</button></div></div>';
 var pos=w.p||0;
 h+='<section class="card"><div class="cardhead"><h2>آخر مكان في الورد</h2><span class="pill">صفحة '+clamp(pos+1,1,Math.max(1,wt))+'</span></div>'
  +'<div class="hint">'+(pos>=wt?'خلصت ورد النهاردة ✓ لو كمّلت، العدد هيزيد عادي.':'وقفت عند '+pos+' من '+wt+' صفحة. اللي بعده: صفحة '+(pos+1)+'.')+'</div>'
  +'<div class="btnrow"><button class="btn solid" data-act="wird" data-n="1">كمّلت صفحة</button>'
  +'<button class="btn" data-act="wird" data-n="5">+5</button></div></section>';
 var st=streakWird();
 h+='<section class="card"><div class="cardhead"><h2>أيام متتالية</h2><span class="pill">'+st+' يوم</span></div>'
  +'<div class="hint">كل يوم تخلص فيه وردك بيزيد العدّاد. لو فوّت يوم، العدّاد يبدأ من أول.</div></section>';
 h+='<section class="card"><div class="cardhead"><h2>آخر 7 أيام</h2></div>'+hist7(function(d){ return unitW(wlog(d).p||0,'صفحة'); })+'</section>';
 h+='<section class="card"><div class="cardhead"><h2>ظبط الورد</h2></div>'
  +'<form class="form" data-form="wird">'
  +'<div><div class="lbl">صفحات في اليوم</div><input class="inp" type="number" inputmode="numeric" name="pages" value="'+wt+'"></div>'
  +'<div><div class="lbl">الورد من فين لفين</div><input class="inp" name="scope" value="'+esc(S.wird.scope||'')+'" placeholder="مثال: من صفحة 2، أو جزء تبارك"></div>'
  +'<button class="btn solid wide" type="submit">حفظ</button></form></section>';
 return h;
}
R.wird=function(){ return dayBar()+wirdBlocks(CUR); };
