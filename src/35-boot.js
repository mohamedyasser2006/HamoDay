/* ================= boot ================= */
document.getElementById('backBtn').addEventListener('click',back);
document.getElementById('gearBtn').addEventListener('click',function(){ go('settings'); });
var tb=document.querySelectorAll('#tabs button');
for(var ti=0;ti<tb.length;ti++){
 tb[ti].addEventListener('click',function(){ tabTo(this.getAttribute('data-tab')); });
}
window.addEventListener('scroll',function(){
 var h=document.getElementById('hdr');
 if(window.scrollY>4) h.classList.add('sh'); else h.classList.remove('sh');
});
document.documentElement.setAttribute('data-theme',S.theme||'auto');
if(migratePrayer(S)){ save(); }
if(migrateWirds(S)){ save(); }
render();
setTimeout(function(){ if(!LOAD_FAIL&&!DATA_SUSPECT) syncReminders(); },300);
try{ if(typeof AndroidApp!=='undefined'&&AndroidApp.askNotif) AndroidApp.askNotif(); }catch(e){}
window.onerror=function(){ try{ toast('⚠️ حصل خطأ غير متوقع'); }catch(e){} return false; };
takeSnapshot();
if(LOAD_FAIL||DATA_SUSPECT) recoveryBox();
setTimeout(autoBackupNow,1500);
applyZoom();
</script>


