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
