/* ================= reminders screen ================= */
function remRow(id,label,def){
 var r=remDefault(id,def);
 return '<div class="row"><div class="txt"><span class="t">'+esc(label)+'</span><span class="s">'+(r.on?'مفعّل':'مقفول')+'</span></div>'
  +'<input class="inp t24" style="min-height:42px;padding:6px;font-size:13.5px" type="time" dir="ltr" value="'+(r.t||def)+'" data-act="remtime" data-id="'+esc(id)+'">'
  +'<button class="check'+(r.on?' on':'')+'" data-act="remtoggle" data-id="'+esc(id)+'">✓</button></div>';
}
R.rem=function(){
 var h='<div class="card"><div class="hint">فعّل أي تذكير وحدد وقته. الإشعار بيوصلك حتى لو التطبيق مقفول.</div></div>';
 h+='<div class="sechead"><span class="dm"></span><h2>الورد والمراجعة</h2></div>'
  +remRow('wird','ورد النهاردة','07:00')
  +remRow('review','مراجعة القرآن','20:00')
  +remRow('tahajjud','قيام الليل','04:00');
 h+='<div class="sechead"><span class="dm"></span><h2>الصلاة</h2></div>'
  +remRow('witr','الوتر قبل ما تنام','22:30');
 var pt={fajr:'04:45',dhuhr:'12:30',asr:'15:45',maghrib:'17:45',isha:'19:15'};
 FARDS.forEach(function(f){ h+=remRow(f.k,'صلاة '+f.n,pt[f.k]); });
 var tasks=S.tasks.filter(function(x){ return !x.done&&x.due; });
 h+='<div class="sechead"><span class="dm"></span><h2>التاسكات</h2><span class="cnt">'+tasks.length+'</span></div>';
 if(!tasks.length) h+='<div class="card"><div class="empty">ضيف تاسك بمعاد من قسم الكلية وهيظهر هنا</div></div>';
 tasks.forEach(function(x){ h+=remRow('task:'+x.id,x.title+' · '+fmtD(x.due),'09:00'); });
 var trs=S.tracks.filter(function(tr){ return !tp(tr).complete; });
 h+='<div class="sechead"><span class="dm"></span><h2>الكورسات والسلاسل</h2><span class="cnt">'+trs.length+'</span></div>';
 if(!trs.length) h+='<div class="card"><div class="empty">ضيف كورس بمدة وهو هيظهر هنا</div></div>';
 trs.forEach(function(tr){ h+=remRow('track:'+tr.id,tr.name,'20:00'); });
 return h;
};
