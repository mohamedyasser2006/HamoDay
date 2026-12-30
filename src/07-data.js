/* ================= data helpers ================= */
function plog(d){ return S.prayer.log[d]||{}; }
function qlog(d){ return S.quran.log[d]||{}; }
function qGot(d,k){ return k==='read' ? (wlog(d).p||0) : (qlog(d)[k]||0); }
function pgWord(n){ return n===1?'صفحة':(n===2?'صفحتين':((n>=3&&n<=10)?'صفحات':'صفحة')); }
function unitW(n,u){
 if(u==='صفحة') return n===1?'صفحة':(n===2?'صفحتين':((n>=3&&n<=10)?n+' صفحات':n+' صفحة'));
 if(u==='دقيقة') return n===1?'دقيقة':(n===2?'دقيقتين':((n>=3&&n<=10)?n+' دقايق':n+' دقيقة'));
 return n+' '+u;
}
function qTarget(k,d){
 if(k==='read'&&(S.wird.pages||0)>0) return S.wird.pages;
 if(k==='review'){
  var pd2=planDay(d||CUR);
  if(pd2&&pd2.pages>0) return pd2.pages;
 }
 return S.quran.t[k]||0;
}
function planDoneSync(d,on){
 var dd=d||CUR,pd3=planDay(dd); if(!pd3) return;
 var qq2=ensure(S.quran.log,dd);
 S.plan.done=S.plan.done||{};
 if(on){ S.plan.done[dd]=true; qq2.review=Math.max(qq2.review||0,pd3.pages); }
 else { delete S.plan.done[dd]; qq2.review=0; }
}
function wlog(d){ return S.wird.log[d]||{}; }
function dw(n){ return n===2?"يومين":(n>=3&&n<=10?"أيام":"يوم"); }
function pct(a,b){ b=b||0; if(b<=0)return 0; return Math.round(clamp(a/b,0,1)*100); }
function fardDone(d){ var p=plog(d),n=0; FARDS.forEach(function(f){ if(p[f.k]&&p[f.k].st)n++; }); return n; }
function witrDone(d){ return !!plog(d).witr; }
function duhaDone(d){ return !!plog(d).duha; }
function duhaWindow(d){
 var tt=ptimes(d||TODAY()),a=Math.round(tt.sunrise*60+20),b=Math.round(tt.dhuhr*60);
 function f(x){ var h=Math.floor(x/60)%24,m=x%60; return (h<10?'0':'')+h+':'+(m<10?'0':'')+m; }
 return f(a)+' – '+f(b);
}
function sunanDone(d){ var p=plog(d),o=p.sunan||{},n=0; SUNAN.forEach(function(g){ n+=Math.min(o[g.k]||0,g.u); }); return n; }
function sunanTotal(){ var n=0; SUNAN.forEach(function(g){ n+=g.u; }); return n; }
function tahDone(d){ return plog(d).tah||0; }
function jamCount(d){ var p=plog(d),n=0; FARDS.forEach(function(f){ if(p[f.k]&&p[f.k].j==='j')n++; }); return n; }
function takCount(d){ var p=plog(d),n=0; FARDS.forEach(function(f){ if(p[f.k]&&p[f.k].tk)n++; }); return n; }
function qDone(d){ var n=0; QACTS.forEach(function(a){ var tg=qTarget(a.k,d); if(qGot(d,a.k)>=tg&&tg>0)n++; }); return n; }
function wirdDone(d){ var w=wlog(d); return (S.wird.pages||0)>0 && (w.p||0)>=(S.wird.pages||0); }
function streakWird(){
 var n=0,d=new Date();
 if(!wirdDone(ymd(d))) d=addDays(d,-1);
 for(var i=0;i<400;i++){ if(wirdDone(ymd(d))){ n++; d=addDays(d,-1); } else break; }
 return n;
}
function hist7(fn){
 var h='',d=new Date();
 for(var i=6;i>=0;i--){ var dd=addDays(d,-i),k=ymd(dd);
  h+='<div class="kv"><span>'+AR_D[dd.getDay()]+' '+dd.getDate()+' '+AR_M[dd.getMonth()]+'</span><b>'+fn(k)+'</b></div>'; }
 return h;
}
