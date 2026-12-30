/* ================= habits ================= */
var HABTYPE='build';
function habitStreak(hb){
 var n=0,d=parseD(TODAY());
 if(!hb.log[ymd(d)]) d=addDays(d,-1);
 for(var i=0;i<400;i++){ if(hb.log[ymd(d)]){ n++; d=addDays(d,-1); } else break; }
 return n;
}
function habitCard(hb){
 var t=CUR,isQ=hb.type==='quit',st=habitStreak(hb),on=!!hb.log[t],h='';
 h+='<section class="card"><div class="cardhead"><h2>'+esc(hb.name)+'</h2>'
  +'<span class="pill">'+(isQ?'عايز أبطلها':'عايز أبنيها')+'</span></div>'
  +'<div class="hint">'+st+' '+(st===1?'يوم':'أيام')+' ورا بعض'+(isQ?' بعيد عنها':'')+'</div>'
  +'<div class="btnrow"><button class="btn'+(on?' solid':'')+'" data-act="habtoggle" data-id="'+hb.id+'">'
  +(on?'✓ ':'')+(isQ?'بعيد عنها':'عملتها')+' '+(t===TODAY()?'النهاردة':'يوم '+fmtD(t))+'</button>'
  +'<button class="btn" data-act="habdel" data-id="'+hb.id+'">امسح</button></div>'
  +'<div class="wk">';
 for(var i=6;i>=0;i--){
  var dd=addDays(parseD(TODAY()),-i),k=ymd(dd),v=!!hb.log[k];
  h+='<button class="wday'+(v?' on':'')+(k===TODAY()?' today':'')+'" data-act="habday" data-id="'+hb.id+'" data-d="'+k+'">'
   +'<span>'+WSHORT[dd.getDay()]+'</span><b>'+(v?'✓':dd.getDate())+'</b></button>';
 }
 h+='</div><div class="hint">دوس على أي يوم في الأسبوع تعلّمه أو تشيله.</div></section>';
 return h;
}
R.habits=function(){
 var t=CUR,h='';
 h+='<section class="card"><div class="cardhead"><h2>عادة جديدة</h2></div>'
  +'<form class="form" data-form="habadd">'
  +'<input class="inp" name="name" placeholder="مثال: أقرا 10 دقايق · مفيش سكر · أنام قبل 12">'
  +'<input type="hidden" name="type" id="habtype" value="'+HABTYPE+'">'
  +'<div class="switch" style="margin-top:8px">'
  +'<button type="button" class="seg'+(HABTYPE==='build'?' on':'')+'" data-act="habtype" data-v="build">عادة عايز أبنيها</button>'
  +'<button type="button" class="seg'+(HABTYPE==='quit'?' on':'')+'" data-act="habtype" data-v="quit">عادة عايز أبطلها</button>'
  +'</div><button class="btn solid wide" type="submit" style="margin-top:8px">ضيف العادة</button></form></section>';
 var list=S.habits||[];
 if(!list.length) return h+'<div class="card"><div class="empty">لسه مفيش عادات. اكتب عادة فوق واضغط «ضيف العادة».</div></div>';
 list.forEach(function(hb){ h+=habitCard(hb); });
 return h;
};

R.more=function(){
 return '<div class="sechead"><span class="dm"></span><h2>أقسام تانية</h2></div>'
  +'<button class="linkrow" data-act="go" data-scr="report">التقرير اليومي<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="athkar">الأذكار<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="rec">تسجيل المحاضرات<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="habits">العادات<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="lectures">العلم والمحاضرات<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="sadaqa">الصدقة<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="college">الكلية والمذاكرة<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="courses">الكورسات ومجالي<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="rem">التذكيرات<span class="ar">‹</span></button>'
  +'<button class="linkrow" data-act="go" data-scr="settings">الإعدادات<span class="ar">‹</span></button>';
};
