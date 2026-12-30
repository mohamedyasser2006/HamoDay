/* ================= lectures ================= */
R.lectures=function(){
 var h='',sl=serList();
 h+='<div class="sechead"><span class="dm"></span><h2>سلاسل</h2><span class="cnt">'+sl.length+'</span></div>';
 if(!sl.length) h+='<div class="card"><div class="empty">مفيش سلاسل لسه · ضيف سلسلة تحت وحدد عدد دروسها وتواريخها.</div></div>';
 if(sl.length){
  h+='<div class="card">';
  sl.forEach(function(x){ h+=serRow(x); });
  h+='</div>';
 }
 h+='<form class="form card" data-form="seradd"><div class="lbl">سلسلة جديدة</div>'
  +'<input class="inp" name="name" placeholder="اسم السلسلة">'
  +'<div class="frow"><div><div class="lbl">عدد الدروس</div><input class="inp" type="number" inputmode="numeric" name="total" placeholder="20"></div>'
  +'<div><div class="lbl">تبدأ</div><input class="inp" type="date" name="start" value="'+TODAY()+'"></div></div>'
  +'<div class="frow"><div><div class="lbl">تخلص (اختياري)</div><input class="inp" type="date" name="end"></div>'
  +'<button class="btn solid" type="submit" style="flex:none;margin-top:18px">أضف</button></div>'
  +'<div class="hint">لو حددت تاريخ نهاية، الدروس تتوزّع على الأيام بين التاريخين. ولو سبتها فاضية، درس كل يوم من تاريخ البداية.</div></form>';
 h+='<form class="form card" data-form="lecture"><div class="lbl">محاضرة أو سلسلة جديدة</div>'
  +'<input class="inp" name="name" placeholder="اسم المحاضرة">'
  +'<div class="frow"><select class="inp" name="group"><option value="تزكية">تزكية</option><option value="علمية">علمية</option></select>'
  +'<button class="btn solid" type="submit">أضف</button></div></form>';
 ['تزكية','علمية'].forEach(function(g){
  var list=S.lectures.filter(function(x){ return x.group===g; });
  var dn=list.filter(function(x){ return x.done; }).length;
  h+='<div class="sechead"><span class="dm"></span><h2>محاضرات '+g+'</h2><span class="cnt">'+dn+'/'+list.length+'</span></div>';
  if(!list.length) h+='<div class="card"><div class="empty">مفيش محاضرات هنا لسه</div></div>';
  list.forEach(function(x){
   h+='<div class="row"><span class="check'+(x.done?' on':'')+'" data-act="lectog" data-id="'+x.id+'">✓</span>'
    +'<div class="txt" data-act="lectog" data-id="'+x.id+'"><span class="t"'+(x.done?' style="text-decoration:line-through;color:var(--mut)"':'')+'>'+esc(x.name)+'</span>'
    +'<span class="s">'+(x.done?'خلصتها':'لسه')+'</span></div>'
    +'<button class="xbtn" data-act="lecdel" data-id="'+x.id+'">✕</button></div>';
  });
 });
 return h;
};