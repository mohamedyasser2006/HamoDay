/* ================= state ================= */
var KEY='yawmi.v1';
function defaults(){return{
 theme:'auto',
 wird:{pages:7,minutes:0,scope:'',log:{}},
 quran:{t:{read:7,review:3,hifz:1,listen:10},log:{}},
 plan:{done:{}},
 prayer:{log:{},tah:{target:8,time:'04:00'},city:'mansoura',alerts:true,before:15},
 lectures:[],tasks:[],tracks:[],books:[],
 gym:{lib:[],sessions:{},done:{}},
 athkar:{log:{}}, sadaqa:{log:{},goal:2}, rec:[], habits:[], fast:{log:{}}, hijri:{c:'مصر',off:-1},
 series:[{id:'ser-iman',name:'شرح كتاب الإيمان من صحيح مسلم',total:0,start:'',end:'',done:{}}],
 rem:{witr:{on:true,t:'22:30'}},
 quiet:{on:true,t:'07:00'},
 notify:true
};}
function merge(d,o){
 for(var k in o){ if(!o.hasOwnProperty(k))continue;
   if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k])&&d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])) merge(d[k],o[k]);
   else d[k]=o[k];
 }
}
var LOAD_FAIL=false, LOAD_RAW='', HAD_DATA=false, DATA_SUSPECT=false;
var S=loadState();
function nativeHas(n){ return typeof AndroidApp!=='undefined' && !!AndroidApp[n]; }
function loadState(){
 var d=defaults(),raw=null;
 try{ raw=nativeHas('read')?AndroidApp.read():localStorage.getItem(KEY); }
 catch(e){ LOAD_FAIL=true; return d; }
 if(raw){
  try{ var o=JSON.parse(raw); if(!o||typeof o!=='object'||Array.isArray(o)) throw new Error('bad'); merge(d,o); HAD_DATA=true; }
  catch(e){ LOAD_FAIL=true; LOAD_RAW=raw; d=defaults(); }
 }
 else DATA_SUSPECT=lastNative().length>10; /* فاضي وفيه نسخة محفوظة */
 return d;
}
function save(){
 /* لا نكتب فوق بيانات لم نستطع قراءتها */
 if(LOAD_FAIL){ toast('الحفظ متوقف لحد ما ترجّع بياناتك'); return false; }
 if(typeof DATA_SUSPECT!=='undefined'&&DATA_SUSPECT) return false;
 try{
  var s=JSON.stringify(S);
  if(nativeHas('write')) AndroidApp.write(s); else localStorage.setItem(KEY,s);
 }catch(e){ toast('⚠️ البيانات ما اتحفظتش — صدّر نسخة احتياطية'); return false; }
 try{ syncReminders(); }catch(e){ toast('⚠️ التنبيهات ما اتحدثتش'); }
 return true;
}
function snapList(){
 var a=[]; try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k&&k.indexOf('hd_snap_')===0) a.push(k); } }catch(e){}
 return a.sort().reverse();
}
/* نسخة يومية إضافية، آخر 5 أيام، تتاخد من البيانات المقروءة قبل أي تعديل */
function takeSnapshot(){
 if(LOAD_FAIL||!HAD_DATA) return;
 try{
  var d=new Date(), k='hd_snap_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  if(!localStorage.getItem(k)) localStorage.setItem(k,JSON.stringify(S));
  snapList().slice(5).forEach(function(x){ localStorage.removeItem(x); });
 }catch(e){}
}
function lastNative(){ try{ return nativeHas('readLastBackup')?(AndroidApp.readLastBackup()||''):''; }catch(e){ return ''; } }
function autoBackupNow(){
 if(LOAD_FAIL||DATA_SUSPECT||!nativeHas('autoBackup')) return;
 try{ AndroidApp.autoBackup(JSON.stringify(S)); }catch(e){ toast('⚠️ النسخة التلقائية فشلت'); }
}
function recoveryBox(){
 var box=document.getElementById('rcbox');
 if(!box){ box=document.createElement('div'); box.id='rcbox'; box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:98;overflow:auto;padding:24px 16px'; document.body.appendChild(box); }
 var h='<div style="background:var(--card);border-radius:16px;padding:14px;max-width:420px;margin:auto">'
  +'<div style="font-weight:800;margin-bottom:8px">'+(LOAD_FAIL?'⚠️ تعذّر قراءة بياناتك':(DATA_SUSPECT?'⚠️ التطبيق فاضي وفيه نسخة محفوظة':'استرجاع نسخة'))+'</div>'
  +'<div class="hint" style="margin-bottom:8px">'+(LOAD_FAIL?'ما كتبناش أي حاجة فوقها. اختار نسخة ترجعها.':'اختار النسخة اللي ترجعها.')+'</div>';
 if(lastNative().length>10) h+='<div class="btnrow"><button class="btn solid" data-rc="native">آخر نسخة تلقائية</button></div>';
 snapList().forEach(function(k){ h+='<div class="btnrow"><button class="btn" data-rc="'+esc(k)+'">نسخة يوم '+esc(k.slice(8))+'</button></div>'; });
 h+='<div class="btnrow"><button class="btn" data-rc="file">استورد ملف</button></div>';
 if(LOAD_RAW) h+='<div class="btnrow"><button class="btn" data-rc="raw">صدّر البيانات التالفة</button></div>';
 h+='<div class="btnrow"><button class="btn" data-rc="'+(LOAD_FAIL||DATA_SUSPECT?'fresh':'close')+'">'+(LOAD_FAIL||DATA_SUSPECT?'ابدأ من جديد':'إلغاء')+'</button></div></div>';
 box.innerHTML=h; box.style.display='block';
 box.onclick=function(ev){
  var b=ev.target.closest('[data-rc]'); if(!b) return; var a=b.getAttribute('data-rc');
  if(a==='close'){ box.style.display='none'; return; }
  if(a==='file'){ box.style.display='none'; importBackup(); return; }
  if(a==='raw'){ if(nativeHas('exportData')) AndroidApp.exportData(LOAD_RAW); else backupBox(LOAD_RAW); return; }
  if(a==='fresh'){
   if(!confirm('متأكد إنك تبدأ من جديد؟')) return;
   try{ if(LOAD_RAW) localStorage.setItem('hd_corrupt',LOAD_RAW); }catch(e){}
   LOAD_FAIL=false; DATA_SUSPECT=false; box.style.display='none'; save(); render(); return;
  }
  var txt=''; try{ txt=a==='native'?lastNative():localStorage.getItem(a); }catch(e){}
  applyBackup(txt);
 };
}
function ensure(obj,k){ if(!obj[k]) obj[k]={}; return obj[k]; }
