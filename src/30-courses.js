/* ================= courses ================= */
R.courses=function(){
 var h='',trs=S.tracks.filter(function(x){ return x.kind==='course'; });
 h+='<div class="sechead"><span class="dm"></span><h2>كورساتي وسلاسلي</h2><span class="cnt">'+trs.length+'</span></div>';
 if(!trs.length) h+='<div class="card"><div class="empty">ضيف كورس أو سلسلة، حدد مدتها، وهتلاقي شريط تقدم</div></div>';
 trs.forEach(function(tr){ h+=trackCard(tr); });
 h+=trackForm('course','كورس أو سلسلة جديدة');
 h+='<div class="card"><div class="hint">حدد عدد الدروس، والتطبيق يعمل خطة يومية: درس (أو أكتر) كل يوم. الدرس بتاع النهاردة بيظهر في شاشة اليوم وتعلّمه بضغطة، وتقدر تسمّي أي درس من زرار «الدروس». ولو فاتك يوم، الفاضل بيتوزّع على الأيام الباقية.</div></div>';
 return h;
};
