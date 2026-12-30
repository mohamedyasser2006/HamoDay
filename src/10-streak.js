/* ================= streak + month map ================= */
function dayOk(d){ if(!dayHasData(d)) return false; return dayReport(d).pct>=60; }
function streakNow(){
 var n=0,d=parseD(TODAY());
 if(!dayOk(ymd(d))) d=addDays(d,-1);
 for(var i=0;i<400;i++){ if(dayOk(ymd(d))){n++;d=addDays(d,-1);} else break; }
 return n;
}
function streakBest(){
 var best=0,run=0,d=parseD(TODAY());
 for(var i=0;i<365;i++){
  if(dayOk(ymd(d))){ run++; if(run>best)best=run; } else run=0;
  d=addDays(d,-1);
 }
 return Math.max(best,run);
}
function monthMap(anchor){
 var now=parseD(anchor||TODAY()),y=now.getFullYear(),m=now.getMonth();
 var first=new Date(y,m,1),last=new Date(y,m+1,0);
 var off=(first.getDay()+1)%7,h='<div class="mhdr">';
 ['سبت','أحد','اثن','ثلا','أرب','خمي','جمع'].forEach(function(x){h+='<span>'+x+'</span>';});
 h+='</div><div class="mmap">';
 for(var i=0;i<off;i++) h+='<span class="mcell empty"></span>';
 for(var dd=1;dd<=last.getDate();dd++){
  var ds=ymd(new Date(y,m,dd)),has=dayHasData(ds),r=has?dayReport(ds):null;
  var cls=has?(r.pct>=80?'g3':(r.pct>=60?'g2':'g1')):'';
  h+='<button class="mcell '+cls+(ds===TODAY()?' today':'')+'" data-act="mday" data-d="'+ds+'">'+dd+'</button>';
 }
 return h+'</div>';
}
