/* بديل الويب لكود الأندرويد */
window.AndroidApp={
 recStart:function(){ return 'err'; },
 exportData:function(j){
  var f=new File([j],'HamoDay-backup.json',{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f]}).catch(function(){}); return; }
  var a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=f.name; document.body.appendChild(a); a.click(); a.remove();
 },
 importData:function(){
  var i=document.createElement('input'); i.type='file';
  i.onchange=function(){ if(i.files[0]) i.files[0].text().then(window.__importBackup); };
  i.click();
 }
};
if(navigator.storage&&navigator.storage.persist) navigator.storage.persist();

/* ===== التسجيل والملفات في نسخة الويب (محفوظة في IndexedDB على الجهاز) ===== */
(function(){
 if(!window.indexedDB) return;
 var files={},urls={},pend=[],PAGES={},docs={},mr=null,recName='',t0=0,lock=null,starting=false;
 function say(m){ if(window.toast) toast(m); else alert(m); }
 var db=new Promise(function(res,rej){ var q=indexedDB.open('hamoday-files',1);
  q.onupgradeneeded=function(){ q.result.createObjectStore('f'); };
  q.onsuccess=function(){ res(q.result); }; q.onerror=function(){ rej(q.error); }; });
 function store(mode,fn){ return db.then(function(d){ return new Promise(function(res,rej){
  var tx=d.transaction('f',mode); fn(tx.objectStore('f')); tx.oncomplete=res; tx.onerror=tx.onabort=function(){ rej(tx.error); }; }); }); }
 function put(id,v){ files[id]=v; return store('readwrite',function(s){ s.put(v,id); }).catch(function(){ say('⚠️ الملف ما اتحفظش، ممكن المساحة خلصت'); throw 0; }); }
 function drop(id){ delete files[id]; if(urls[id]) URL.revokeObjectURL(urls[id]); delete urls[id]; store('readwrite',function(s){ s.delete(id); }); }
 store('readonly',function(s){ s.openCursor().onsuccess=function(e){ var c=e.target.result; if(c){ files[c.key]=c.value; c.continue(); } }; })
  .then(function(){ if(window.render) render(); });
 function url(id){ if(!files[id]) return ''; return urls[id]||(urls[id]=URL.createObjectURL(files[id].blob)); }
 function newId(name){ var e=(name.split('.').pop()||'bin').toLowerCase(); return 'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)+'.'+e; }
 function choose(accept,multi,cb){ var i=document.createElement('input'); i.type='file'; i.accept=accept; i.multiple=multi; i.style.display='none';
  i.onchange=function(){ cb([].slice.call(i.files)); i.remove(); }; document.body.appendChild(i); i.click(); }
 function pdfDoc(id){ return docs[id]||(docs[id]=files[id].blob.arrayBuffer().then(function(a){
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  return pdfjsLib.getDocument({data:a,isEvalSupported:false}).promise; })); }
 window.HamoFiles={
  pick:function(key){ choose(key==='book'?'application/pdf':'',key!=='book',function(list){
   var out=[],failed=0;
   Promise.all(list.map(function(f){ var id=newId(f.name), m=f.type||'application/octet-stream';
    return put(id,{blob:f,name:f.name}).then(function(){
     if(key==='book') return pdfDoc(id).then(function(d){ files[id].pages=d.numPages; return put(id,files[id]); });
    }).then(function(){ out.push({f:id,n:f.name,m:m,s:f.size}); }).catch(function(){ failed++; });
   })).then(function(){ pend.push({key:key,files:out,failed:failed}); window.__colDrain(); });
  }); },
  takePending:function(){ var j=JSON.stringify(pend); pend=[]; return j; },
  url:url,
  remove:drop,
  pages:function(id){ return (files[id]&&files[id].pages)||0; },
  open:function(id){ if(!files[id]){ say('الملف مش موجود على الجهاز ده'); return; }
   var a=document.createElement('a'); a.href=url(id); a.target='_blank'; a.download=/pdf|image/.test(files[id].blob.type)?'':files[id].name;
   if(!a.download) a.removeAttribute('download'); document.body.appendChild(a); a.click(); a.remove(); },
  read:function(id,cb){ var x=files[id]; if(!x||x.blob.size>4*1048576){ cb(''); return; }
   var r=new FileReader(); r.onload=function(){ cb(String(r.result).split(',')[1]); }; r.readAsDataURL(x.blob); },
  page:function(id,i){ var k=id+':'+i; if(PAGES[k]) return PAGES[k];
   if(PAGES[k]===undefined&&files[id]&&window.pdfjsLib){ PAGES[k]='';
    pdfDoc(id).then(function(d){ return d.getPage(i+1); }).then(function(pg){
     var v=pg.getViewport({scale:1}), vp=pg.getViewport({scale:1400/v.width}), c=document.createElement('canvas');
     c.width=vp.width; c.height=vp.height;
     return pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise.then(function(){ PAGES[k]=c.toDataURL('image/jpeg',.85); render(); });
    }).catch(function(){ delete PAGES[k]; say('تعذر عرض الصفحة'); }); }
   return ''; },
  pageData:function(id,i){ return (PAGES[id+':'+i]||'').split(',')[1]||''; }
 };
 var A=window.AndroidApp;
 A.recStart=function(){
  if(mr||starting) return 'busy';
  if(!navigator.mediaDevices||!window.MediaRecorder) return 'err';
  var el=document.getElementById('recname'), label=(el&&el.value.trim())||'محاضرة بدون اسم';
  starting=true;
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
   var all=[], name='';
   /* كل 20 دقيقة جزء مستقل بيتحفظ لوحده، عشان التفريغ وعشان ما يضيعش كله */
   function segment(){
    var parts=[], n=all.length, r=new MediaRecorder(stream,{audioBitsPerSecond:32000}), type=r.mimeType||'audio/mp4';
    all.push(null);
    if(!name) name=newId('a.'+(type.indexOf('mp4')>=0?'m4a':type.indexOf('ogg')>=0?'ogg':'webm'));
    r.ondataavailable=function(e){ if(e.data.size) parts.push(e.data); };
    r.onstop=function(){ all[n]=new Blob(parts,{type:type}); var done=all.filter(Boolean); put(name,{blob:done[0],parts:done,name:name}); };
    r.start(1000); return r;
   }
   var cur=segment(); recName=name; t0=Date.now(); starting=false;
   var timer=setInterval(function(){ var old=cur; cur=segment(); old.stop(); },window.HAMO_SEG||20*60000);
   mr={stop:function(){ clearInterval(timer); cur.stop(); stream.getTracks().forEach(function(t){ t.stop(); }); if(lock){ lock.release(); lock=null; } }};
   if(navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){ lock=l; }).catch(function(){});
   REC.on=true; REC.t0=t0; REC.name=label; startRecTimer(); render();
  }).catch(function(){ starting=false; say('لازم تسمح للموقع يستخدم الميكروفون'); });
  return 'wait';
 };
 A.recStop=function(){ if(!mr) return ''; var d=Date.now()-t0; mr.stop(); mr=null; return recName+'|'+d; };
 function partsOf(id){ var x=files[id]; return x?(x.parts||[x.blob]):[]; }
 window.HamoRec={ parts:partsOf, info:function(id){ return files[id]||null; },
  save:function(id){ return files[id]?put(id,files[id]):Promise.resolve(); } };
 A.recPlay=function(id){ var list=partsOf(id); if(!list.length){ say('التسجيل مش موجود على الجهاز ده'); return; }
  var a=document.getElementById('webplayer');
  if(!a){ a=document.createElement('audio'); a.id='webplayer'; a.controls=true; a.style.cssText='position:fixed;left:8px;right:8px;bottom:90px;width:calc(100% - 16px);z-index:999'; document.body.appendChild(a); }
  var i=0; function next(){ if(a.src) URL.revokeObjectURL(a.src); a.src=URL.createObjectURL(list[i]); a.play(); }
  a.onended=function(){ if(++i<list.length) next(); }; next(); };
 A.recShare=function(id){ var list=partsOf(id); if(!list.length){ say('التسجيل مش موجود على الجهاز ده'); return; }
  var ext=id.split('.').pop();
  var fs=list.map(function(b,i){ return new File([b],list.length>1?'lecture-'+(i+1)+'.'+ext:files[id].name,{type:b.type}); });
  if(navigator.canShare&&navigator.canShare({files:fs})){ navigator.share({files:fs}).catch(function(){}); return; }
  fs.forEach(function(f){ var a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); }); };
 A.recDelete=drop;
 window.addEventListener('beforeunload',function(e){ if(mr){ e.preventDefault(); e.returnValue=''; } });
 /* رفع تسجيل محاضرة جاهز */
 window.HamoUploadLecture=function(){ choose('audio/*,video/mp4',true,function(list){
  list.forEach(function(f){ var id=newId(f.name);
   put(id,{blob:f,name:f.name}).then(function(){ S.rec=S.rec||[];
    S.rec.push({id:uid(),name:f.name.replace(/\.[^.]+$/,''),file:id,dur:0,ts:Date.now(),day:TODAY(),status:'rec'}); save(); render(); toast('اتضافت المحاضرة ✓'); }); });
 }); };
})();
