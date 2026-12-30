/* ================= helpers ================= */
var $=function(s,r){return (r||document).querySelector(s);};
var AR_D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var AR_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function pad(n){return n<10?'0'+n:''+n;}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function TODAY(){return ymd(new Date());}
function parseD(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;}
function diffDays(a,b){return Math.round((parseD(b)-parseD(a))/86400000);}
function fmtD(s){var d=parseD(s);return d.getDate()+' '+AR_M[d.getMonth()];}
function fmtL(s){var d=parseD(s);return AR_D[d.getDay()]+' '+d.getDate()+' '+AR_M[d.getMonth()];}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function uid(){return Math.random().toString(36).slice(2,9);}
function num(v,d){var n=parseInt(v,10);return isNaN(n)?d:n;}
function stc(d){ return '<span class="stc '+(d?'ok':'no')+'"></span>'; }
function fastStc(d){ return '<span class="stc '+(fastDone(d)?'ok':'no')+'"></span>'; }
