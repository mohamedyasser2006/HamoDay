/* ================= gym ================= */
function session(d){ return S.gym.sessions[d]||{}; }
function gymSetsToday(){ var s=session(CUR),n=0; for(var k in s){ n+=s[k].length; } return n; }
function exName(id){ for(var i=0;i<S.gym.lib.length;i++){ if(S.gym.lib[i].id===id) return S.gym.lib[i].name; } return 'تمرين'; }
function exStats(id){
 var rows=[],dates=Object.keys(S.gym.sessions).sort().reverse();
 dates.forEach(function(d){
  var s=S.gym.sessions[d][id];
  if(!s||!s.length)return;
  var top=0,vol=0;
  s.forEach(function(x){ if(x.w>top)top=x.w; vol+=x.r*x.w; });
  rows.push({d:d,sets:s.length,top:top,vol:vol});
 });
 return rows;
}