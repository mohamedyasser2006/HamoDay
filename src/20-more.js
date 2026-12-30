/* ================= more ================= */
R.lessons=function(){
 var tr=findTrack(arg);
 if(!tr) return '<div class="card"><div class="empty">الكورس مش موجود</div></div>';
 var h='<section class="card"><div class="cardhead"><h2>'+esc(tr.name)+'</h2><span class="pill">'+(tr.done||0)+' من '+tr.total+'</span></div>'
  +'<div class="hint">اكتب اسم أي درس تحبه، والعلامة جنبه بتخليه خلص. اللي جاي بيتحسب لوحده.</div></section>';
 for(var i=1;i<=tr.total;i++){
  var dn=(tr.done||0)>=i;
  h+='<div class="lrow"><span class="lnum">'+i+'</span>'
   +'<input class="inp lname" data-act="lessonname" data-id="'+tr.id+'" data-n="'+i+'" value="'+esc(lessonName(tr,i))+'">'
   +'<button class="check'+(dn?' on':'')+'" data-act="lessondone" data-id="'+tr.id+'" data-n="'+i+'">✓</button></div>';
 }
 return h;
};