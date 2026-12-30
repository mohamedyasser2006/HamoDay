/* ================= navigation ================= */
var screen='launch',arg=null,stack=[];
var CUR=TODAY();
var openPrayer='';
var TITLES={today:'Hamo Day',wird:'وردي',quran:'القرآن',prayer:'الصلاة',gym:'الجيم',more:'المزيد',
 place:'المدينة',lectures:'العلم والمحاضرات',college:'الكلية',library:'مكتبتي',ai:'المساعد الذكي',reader:'القراءة',courses:'الكورسات ومجالي',settings:'الإعدادات',rem:'التذكيرات',exprog:'تقدّم التمرين',lessons:'دروس الكورس',athkar:'الأذكار',sadaqa:'الصدقة',report:'التقرير اليومي',sec:'تفاصيل القسم',rec:'المحاضرات',habits:'العادات',series:'سلسلة',fast:'الصيام',launch:'Hamo Day'};
function go(s,a){ if(typeof GM!=='undefined'){GM.open='';GM.ecorMus='';} try{document.body.classList.remove('gm-modal');}catch(e){} stack.push({s:screen,a:arg});screen=s;arg=a;render();window.scrollTo(0,0);}
function back(){ if(typeof GM!=='undefined'){GM.open='';GM.ecorMus='';} try{document.body.classList.remove('gm-modal');}catch(e){} var p=stack.pop();if(p){screen=p.s;arg=p.a;}else{screen='today';arg=null;}render();window.scrollTo(0,0);}
function tabTo(s){ if(typeof GM!=='undefined'){GM.open='';GM.ecorMus='';} try{document.body.classList.remove('gm-modal');}catch(e){} stack=[];screen=s;arg=null;render();window.scrollTo(0,0);}
window.__back=function(){ if(stack.length){back();return true;} if(screen!=='launch'){tabTo('launch');return true;} return false; };

var PRAISE=['تسلم إيدك','كده تمام','برافو عليك','ربنا يبارك','حلو كده','كمّل كده'];
function praise(){ return PRAISE[Math.floor(Math.random()*PRAISE.length)]; }
function toast(msg){
 var t=$('#toast');t.textContent=msg;t.className='show';
 clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.className='';},1700);
}
