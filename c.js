function showStock(){
 var h='<button style="background:#555" onclick="goHome()">⬅ পিছনে যাও</button><h1>📦 স্টক</h1>'
 +'<input id="stkName" placeholder="মালের নাম, যেমন: চাল">'
 +'<input id="stkQty" type="number" inputmode="numeric" placeholder="কয়টা আছে">'
 +'<button onclick="addStock()">➕ যোগ করো</button>';
 if(!stks.length)h+='<div class="small">এখনো কোনো মাল নাই</div>';
 stks.forEach(function(s,i){
  h+='<div class="card"><div style="font-size:20px;font-weight:bold">'+s.name+'</div>'
  +'<div class="qty"><button onclick="chgQty('+i+',-1)">➖</button>'
  +'<div class="n">'+bn(s.qty)+' টা</div>'
  +'<button onclick="chgQty('+i+',1)">➕</button></div>'
  +'<button class="ed" onclick="editStock('+i+')">✏️ বদলাও</button>'
  +'<button class="del" onclick="delStock('+i+')">🗑️ মুছো</button></div>';
 });
 $('page').innerHTML=h;window.scrollTo(0,0);
}
function addStock(){
 var n=$('stkName').value.trim();
 if(!n)return alert('মালের নাম লেখো');
 stks.push({name:n,qty:+$('stkQty').value||0});
 saveStks();showStock();
}
function chgQty(i,d){
 stks[i].qty=Math.max(0,stks[i].qty+d);
 saveStks();showStock();
}
function editStock(i){
 var n=prompt('মালের নাম',stks[i].name);if(n===null)return;
 var q=prompt('কয়টা আছে',stks[i].qty);if(q===null)return;
 if(n.trim())stks[i].name=n.trim();
 stks[i].qty=+q||0;saveStks();showStock();
}
function delStock(i){
 if(!confirm(stks[i].name+' মুছে ফেলবা?'))return;
 stks.splice(i,1);saveStks();showStock();
}
function showSub(){
 plans=[
  {dur:set.monthDur,price:set.month,label:bn(set.monthDur)+' মাস'},
  {dur:set.yearDur,price:set.year,label:bn(set.yearDur)+' মাস'}
 ];
 selPlan=null;shotData='';
 var expired=Date.now()>me.exp;
 var h='<button style="background:#555" onclick="goHome()">⬅ পিছনে যাও</button><h1>⭐ সাবস্ক্রিপশন</h1>'
 +'<div class="small">'+(expired?'মেয়াদ শেষ হয়ে গেছে':'মেয়াদ আছে: '+new Date(me.exp).toLocaleDateString('bn-BD')+' পর্যন্ত')+'</div>';
 plans.forEach(function(p,i){
  h+='<div class="card plan" id="plan'+i+'" onclick="pickPlan('+i+')">'
  +'<div class="dur">'+p.label+'</div>'
  +'<div class="price">'+bn(p.price)+' ৳</div>'
  +'<div class="small">এইটাতে চাপ দাও</div></div>';
 });
 h+='<div class="card"><div class="small">বিকাশ সেন্ড মানি নাম্বার</div>'
 +'<div class="paynum">'+(set.num||'নাম্বার বসানো নাই')+'</div>'
 +(set.num?'<button onclick="copyNum()">📋 নাম্বার কপি করো</button>':'')
 +'<div class="small">বিকাশে সেন্ড মানি করে স্ক্রিনশটটা বসাও</div>'
 +'<label class="btn" style="background:#1565c0">📷 স্ক্রিনশট বসাও<input type="file" accept="image/*" style="display:none" onchange="setShot(this)"></label>'
 +'<img id="shotPrev">'
 +'<input id="trx" placeholder="TrxID লেখো">'
 +'<button onclick="sendReq()">পাঠাও</button></div>'+helpHTML();
 $('page').innerHTML=h;window.scrollTo(0,0);
}
function pickPlan(i){
 selPlan=plans[i];
 plans.forEach(function(p,j){$('plan'+j).className='card plan'+(j==i?' sel':'')});
}
function copyNum(){
 if(navigator.clipboard)navigator.clipboard.writeText(set.num);
 alert('নাম্বার কপি হইছে: '+set.num);
}
function setShot(inp){
 var f=inp.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(){shotData=r.result;var im=$('shotPrev');im.src=shotData;im.style.display='block'};
 r.readAsDataURL(f);
}
function sendReq(){
 if(!selPlan)return alert('আগে একটা প্যাকেজে চাপ দাও');
 var t=$('trx').value.trim();
 if(!t&&!shotData)return alert('TrxID লেখো অথবা স্ক্রিনশট বসাও');
 me.req=selPlan.label+' - '+selPlan.price+' টাকা বিকাশ সেন্ড মানি'+(t?' - TrxID: '+t:'')+(shotData?' - স্ক্রিনশট দিছে':'');
 saveUsers();
 alert('পাঠানো হইছে, টাকা পাইলে মেয়াদ বাড়িয়ে দেওয়া হবে');
}
