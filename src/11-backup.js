/* ================= backup ================= */
function applyBackup(txt){
  var o;
  try{ o=JSON.parse(txt); if(!o||typeof o!=='object'||!o.prayer||!o.wird) throw new Error('bad'); }
  catch(e){ toast('الملف مش سليم'); if(LOAD_FAIL||DATA_SUSPECT) recoveryBox(); return; }
  if(!confirm('هتستبدل بياناتك الحالية بالنسخة دي. متأكد؟')) return;
  var d=defaults(); merge(d,o); S=d; LOAD_FAIL=false; DATA_SUSPECT=false; HAD_DATA=true;
  var box=document.getElementById('rcbox'); if(box) box.style.display='none';
  if(save()){ render(); toast('اترجعت النسخة ✓'); }
}
window.__importBackup=function(txt){ applyBackup(txt); };
function exportBackup(){
 var json=JSON.stringify(S);
 try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.exportData){ AndroidApp.exportData(json); return; } }catch(e){}
 backupBox(json);
}
function importBackup(){
 try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.importData){ AndroidApp.importData(); return; } }catch(e){}
 backupBox(null);
}
function restoreAuto(){ recoveryBox(); }
function backupBox(txt){
 var box=document.getElementById('bkbox');
 if(!box){ box=document.createElement('div'); box.id='bkbox';
  box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99;display:flex;align-items:center;justify-content:center;padding:16px';
  document.body.appendChild(box); }
 var inner='<div style="background:var(--card);border-radius:16px;padding:14px;max-width:420px;width:100%">'
  +'<div style="font-weight:800;margin-bottom:8px">'+(txt?'نسختك الاحتياطية':'استرجاع نسخة')+'</div>'
  +'<div class="hint" style="margin-bottom:8px">'+(txt?'انسخ النص ده واحفظه في أي مكان.':'الصق نص النسخة اللي حفظتها قبل كده.')+'</div>'
  +'<textarea id="bktxt" class="inp" style="height:170px;font-size:11px;direction:ltr">'+(txt?esc(txt):'')+'</textarea>'
  +'<div class="btnrow"><button class="btn solid" id="bkgo">'+(txt?'تم':'استرجع')+'</button></div></div>';
 box.innerHTML=inner;
 box.style.display='flex';
 document.getElementById('bkgo').onclick=function(){
  var v=document.getElementById('bktxt').value;
  box.style.display='none';
  if(!txt&&v&&v.length>10) applyBackup(v);
 };
}
