/* ================= مكتبتي ================= */
var BK={zoom:100,since:0};
function books(){ if(!S.books) S.books=[]; return S.books; }
function bookById(id){ return books().filter(function(b){ return String(b.id)===String(id); })[0]; }
function bookRead(b){ return b.f?Object.keys(b.seen||{}).length:(+b.page||0); }
function bookToday(b){ var t=TODAY(); if(!b.f) return (b.log||{})[t]||0; return Object.keys(b.seen||{}).filter(function(k){ return b.seen[k]===t; }).length; }
function addBooks(files){
 files.forEach(function(x){
  var n=(x.m==='application/pdf'&&HamoFiles.pages)?HamoFiles.pages(x.f):0;
  if(!n){ colRemoveDisk(x); toast('الملف ده مش PDF سليم'); return; }
  books().push({id:uid(),title:x.n.replace(/\.pdf$/i,''),f:x.f,total:n,page:1,seen:{},log:{}});
  if(save()) toast('اتضاف الكتاب ✓');
 });
}
R.library=function(){
 var h='<div class="card"><button class="btn solid wide" data-bk="upload">+ ارفع كتاب PDF</button>'
  +'<div class="hint">التطبيق بيتابع صفحاتك لوحده وانت بتقرا من جواه.</div></div>';
 if(!books().length) h+='<div class="card"><div class="empty">مكتبتك فاضية</div></div>';
 books().forEach(function(b){
  var read=Math.min(bookRead(b),b.total), pct=b.total?Math.round(read*100/b.total):0;
  h+='<div class="card"><div class="cardhead"><h2>'+esc(b.title)+'</h2><span class="pill">'+pct+'%</span></div>'
   +'<div class="bar"><i style="width:'+pct+'%"></i></div>'
   +'<div class="hint">قرأت '+read+' من '+b.total+' صفحة · النهاردة '+bookToday(b)+' · وقفت عند صفحة '+(b.page||0)+'</div>';
  if(!b.f) h+='<div class="frow"><input class="inp" type="number" inputmode="numeric" id="bp'+b.id+'" placeholder="وصلت لصفحة كام؟"><button class="btn" data-bk="mark" data-v="'+b.id+'" style="flex:none">سجّل</button></div>';
  h+='<div class="btnrow">'+(b.f?'<button class="btn solid" data-bk="read" data-v="'+b.id+'">'+(read?'كمّل القراءة':'ابدأ القراءة')+'</button>':'')
   +'<button class="xbtn'+(arm.id==='bk'+b.id?' armed':'')+'" data-bk="del" data-v="'+b.id+'">✕</button></div></div>';
 });
 h+='<div class="card"><div class="lbl">كتاب ورقي</div><input class="inp" id="bkName" placeholder="اسم الكتاب">'
  +'<div class="frow"><input class="inp" type="number" inputmode="numeric" id="bkTotal" placeholder="عدد الصفحات"><button class="btn" data-bk="paper" style="flex:none">أضف</button></div></div>';
 return h;
};
R.reader=function(){
 var b=bookById(arg); if(!b) return '<div class="card"><div class="empty">الكتاب مش موجود</div></div>';
 var src=typeof HamoFiles!=='undefined'&&HamoFiles.page?HamoFiles.page(b.f,b.page-1):'';
 BK.since=Date.now();
 var nav='<div class="bknav"><button class="btn" data-bk="prev" data-v="'+b.id+'">السابقة</button>'
  +'<span>'+b.page+' / '+b.total+'</span><button class="btn solid" data-bk="next" data-v="'+b.id+'">التالية</button></div>';
 return nav+'<div class="bkpage">'+(src?'<img style="width:'+BK.zoom+'%" src="'+esc(src)+'" alt="صفحة '+b.page+'">':'<div class="empty">تعذر فتح الصفحة</div>')+'</div>'
  +nav+'<button class="btn wide" data-ai="page" data-v="'+b.id+'">✨ اشرح ولخّص الصفحة دي</button>'
  +'<div class="bknav"><button class="btn" data-bk="zoom">تكبير الخط '+BK.zoom+'%</button>'
  +'<input class="inp" type="number" inputmode="numeric" id="bkGo" placeholder="صفحة"><button class="btn" data-bk="goto" data-v="'+b.id+'">روح</button></div>';
};
function bookTurn(b,n){
 b.page=Math.max(1,Math.min(b.total,n)); save(); render(); window.scrollTo(0,0);
}
document.addEventListener('click',function(ev){
 var el=ev.target.closest&&ev.target.closest('[data-bk]'); if(!el) return;
 var a=el.getAttribute('data-bk'), v=el.getAttribute('data-v'), b=v?bookById(v):null;
 if(a==='upload'){ if(!hasFiles()){ toast('الرفع شغال في تطبيق الموبايل بس'); return; } HamoFiles.pick('book'); return; }
 if(a==='paper'){
  var name=($('#bkName').value||'').trim(), tot=parseInt($('#bkTotal').value,10);
  if(!name||!(tot>0)){ toast('اكتب الاسم وعدد الصفحات'); return; }
  books().push({id:uid(),title:name,f:'',total:tot,page:0,log:{}}); save(); render(); return;
 }
 if(a==='zoom'){ BK.zoom=BK.zoom===100?150:(BK.zoom===150?200:100); render(); return; }
 if(!b) return;
 if(a==='read'){ go('reader',b.id); return; }
 if(a==='mark'){
  var p=parseInt($('#bp'+b.id).value,10); if(!(p>=0)) return;
  p=Math.min(p,b.total); b.log=b.log||{}; if(p>b.page) b.log[TODAY()]=(b.log[TODAY()]||0)+p-b.page; b.page=p; save(); render(); return;
 }
 if(a==='next'){
  /* الصفحة بتتحسب مقروءة لو فضلت مفتوحة 5 ثواني على الأقل */
  if(Date.now()-BK.since>=5000){ b.seen=b.seen||{}; if(!b.seen[b.page]) b.seen[b.page]=TODAY(); }
  bookTurn(b,b.page+1); return;
 }
 if(a==='prev'){ bookTurn(b,b.page-1); return; }
 if(a==='goto'){ var g=parseInt($('#bkGo').value,10); if(g>0) bookTurn(b,g); return; }
 if(a==='del'&&armedOnce('bk'+b.id)){ S.books=books().filter(function(z){ return z!==b; }); if(save()&&b.f) colRemoveDisk({f:b.f}); render(); }
});
