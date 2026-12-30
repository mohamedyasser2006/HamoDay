/* ================= place picker ================= */
function placeForms(x){
 var f=[x],y;
 if(x.indexOf('ال')===0){ y=x.slice(2); if(y)f.push(y); } else { f.push('ال'+x); }
 if(/ه$/.test(x)){ y=x.replace(/ه$/,''); if(y)f.push(y); }
 return f;
}
function placeHit(cn,gn,q){
 var qf=placeForms(q),cf=[cn],gf=[gn];
 if(/ه$/.test(cn)) cf.push(cn.replace(/ه$/,''));
 if(/ه$/.test(gn)) gf.push(gn.replace(/ه$/,''));
 var best=-1,i,j,k;
 for(i=0;i<qf.length;i++){
  var f=qf[i]; if(!f) continue;
  for(j=0;j<cf.length;j++){
   k=cf[j].indexOf(f);
   if(k===0) return 0;
   if(k>0&&best<0) best=1;
  }
  for(j=0;j<gf.length;j++){
   if(gf[j].indexOf(f)>=0&&best<0) best=2;
  }
 }
 return best;
}
function placeMatch(q){
 var nq=normAr(q),out=[];
 if(!nq) return out;
 for(var i=0;i<EG.length;i++){
  var gn=normAr(EG[i][0]);
  for(var j=0;j<EG[i][1].length;j++){
   var row=EG[i][1][j],cn=normAr(row[0]),hit=placeHit(cn,gn,nq);
   if(hit>=0) out.push({g:EG[i][0],c:row[0],lat:row[1],lng:row[2],hit:hit});
  }
 }
 out.sort(function(a,b){ return a.hit-b.hit; });
 return out;
}
function placeItemHTML(p,cur){
 var on=(cur&&cur.c===p.c&&cur.g===p.g);
 return '<button class="pitem'+(on?' on':'')+'" data-act="ppick" data-g="'+esc(p.g)+'" data-c="'+esc(p.c)+'" data-lat="'+p.lat+'" data-lng="'+p.lng+'">'
  +'<span>'+esc(p.c)+'</span>'+(on?'<span class="pk">✓</span>':'')+'<span class="pg">'+esc(p.g)+'</span></button>';
}
function placeListHTML(q){
 var cur=cityOf(),h='';
 if(q){
  var res=placeMatch(q);
  if(!res.length) return '<div class="empty">مفيش مدينة بالاسم ده. جرّب اسم تاني أو اختار المحافظة.</div>';
  var cap=40;
  h+='<div class="hint">'+res.length+' نتيجة'+(res.length>cap?' — بيّن أول '+cap:'')+'</div><div class="plist">';
  for(var i=0;i<res.length&&i<cap;i++) h+=placeItemHTML(res[i],cur);
  h+='</div>';
  return h;
 }
 if(placeGov){
  h+='<button class="btn wide" data-act="pgovback" style="margin-top:10px">‹ كل المحافظات</button><div class="plist">';
  for(var g=0;g<EG.length;g++){ if(EG[g][0]!==placeGov) continue;
   for(var j=0;j<EG[g][1].length;j++) h+=placeItemHTML({g:EG[g][0],c:EG[g][1][j][0],lat:EG[g][1][j][1],lng:EG[g][1][j][2]},cur);
  }
  h+='</div>';
  return h;
 }
 h+='<div class="hint">اختار المحافظة:</div><div class="plist">';
 for(var i2=0;i2<EG.length;i2++){
  var hit=(cur.g===EG[i2][0]);
  h+='<button class="pitem'+(hit?' on':'')+'" data-act="pgov" data-v="'+esc(EG[i2][0])+'"><span>'+esc(EG[i2][0])+'</span>'+(hit?'<span class="pk">✓</span>':'')+'<span class="pg">'+EG[i2][1].length+' '+(EG[i2][1].length===2?'مدينتين':((EG[i2][1].length>=3&&EG[i2][1].length<=10)?'مدن':'مدينة'))+'</span><span class="ar">‹</span></button>';
 }
 h+='</div>';
 return h;
}
R.place=function(){
 var cur=cityOf();
 var h='<section class="card"><div class="cardhead"><h2>اختار مدينتك</h2><span class="pill">'+esc(cur.n)+'</span></div>'
  +'<input class="inp" id="pq" data-act="psearch" type="search" autocomplete="off" placeholder="اكتب اسم المدينة أو المركز" value="'+esc(placeQ)+'">'
  +'<div id="plist">'+placeListHTML(placeQ)+'</div>'
  +'<div class="hint">المواقيت محسوبة من إحداثيات المدينة على تلفونك، من غير إنترنت.</div></section>';
 return h;
};
