/* ================= render ================= */
var R={};
function render(){
 try{ if(!GM.open) document.body.classList.remove('gm-modal'); }catch(e){}
 var v=$('#view');
 document.body.setAttribute('data-scr',screen);
 $('#ttl').textContent=TITLES[screen]||'يومي';
 if(screen==='hub'&&HUBS[arg]) $('#ttl').textContent=HUBS[arg].n;
 if(screen==='sec'&&arg) $('#ttl').textContent=arg;
 $('#sub').textContent=subFor(screen);
 $('#backBtn').hidden=stack.length===0;
 $('#gearBtn').hidden=(screen==='settings');
 var __out=(R[screen]||R.today)();
 if(WIRD_SCR[screen]){ var __wc=wirdsSectionCard(WIRD_SCR[screen]);
   if(__wc) __out=(__out.indexOf('<!--DB-->')>=0)?__out.replace('<!--DB-->',__wc):(__out+__wc); }
 v.innerHTML=__out;
 if(typeof gmViewMount==='function') setTimeout(function(){ gmViewMount(); },40);
 var tabs=document.querySelectorAll('#tabs button');
 for(var i=0;i<tabs.length;i++) tabs[i].className=(tabs[i].getAttribute('data-tab')===screen)?'on':'';
}
function subFor(s){
 if(s==='today')return fmtL(CUR);
 if(s==='wird')return 'وردك اليومي';
 if(s==='quran')return 'قراءة · مراجعة · حفظ · سماع';
 if(s==='prayer')return fmtL(CUR);
 if(s==='gym')return fmtL(CUR);
 if(s==='report')return (RP==='w'?'تقرير أسبوعي':(RP==='m'?'تقرير شهري':fmtL(CUR)));
 if(s==='sec')return perLabelLong();
 return '';
}
