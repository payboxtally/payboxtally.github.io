function list(){return mode=='cust'?custs:sups}
function saveList(){mode=='cust'?saveCusts():saveSups()}
function bal(c){return (c.hist||[]).reduce(function(s,h){return s+(h.got||0)-(h.gave||0)},0)}
function av(c){
 if(c.photo)return '<img class="avatar" src="'+c.photo+'">';
 return '<div class="avatar">'+((c.name||'?').trim()[0]||'?')+'</div>';
}
function showBaki(){mode='cust';renderList()}
function showSup(){mode='sup';renderList()}
function renderList(){
 var L=list(),title=mode=='cust'?'📒 বাকির খাতা':'🚚 সাপ্লায়ার';
 var ph=mode=='cust'?'কাস্টমারের নাম':'সাপ্লায়ারের নাম';
 var totP=0,totG=0;
 L.forEach(function(c){var b=bal(c);if(b>0)totP+=b;if(b<0)totG+=-b});
 var h='<button style="background:#555" onclick="goHome()">⬅ পিছনে যাও</button><h1>'+title+'</h1>'
 +'<div class="tot"><div class="green">পাবো<b>'+bn(totP)+' ৳</b></div>'
 +'<div class="red">দিবো<b>'+bn(totG)+' ৳</b></div></div>'
 +'<input id="newName" placeholder="'+ph+'">'
 +'<input id="newPhone" type="tel" inputmode="numeric" placeholder="মোবাইল নাম্বার (না দিলেও হবে)">'
 +'<button onclick="addCust()">➕ যোগ করো</button>';
 L.forEach(function(c,i){
  var b=bal(c);
  h+='<div class="card cust" onclick="openCust('+i+')">'+av(c)
  +'<div class="nm">'+(c.name||'নাম নাই')+(c.phone?'<div class="small" style="text-align:left">'+c.phone+'</div>':'')+'</div>'
  +'<div class="amt '+(b>0?'green':b<0?'red':'')+'">'+bn(Math.abs(b))+' ৳'
  +'<div class="small">'+(b>0?'পাবো':b<0?'দিবো':'হিসাব শেষ')+'</div></div></div>';
 });
 $('page').innerHTML=h;window.scrollTo(0,0);
}
function addCust(){
 var n=$('newName').value.trim();
 if(!n)return alert('নাম লেখো');
 list().push({name:n,phone:$('newPhone').value.trim(),photo:'',hist:[]});
 saveList();renderList();
}
function openCust(i){cur=i;renderDetail()}
function renderDetail(){
 var c=list()[cur];c.hist=c.hist||[];
 var b=bal(c);
 var h='<button style="background:#555" onclick="renderList()">⬅ পিছনে যাও</button>'
 +'<div class="card" style="text-align:center">'+av(c).replace('class="avatar"','class="avatar" style="width:100px;height:100px;margin:0 auto;font-size:44px"')
 +'<h1 style="margin:8px">'+(c.name||'নাম নাই')+'</h1>'
 +(c.phone?'<a class="btn" href="tel:'+c.phone+'">📞 কল করো: '+c.phone+'</a>':'')
 +'<div class="amt '+(b>0?'green':b<0?'red':'')+'" style="font-size:34px;font-weight:bold">'+bn(Math.abs(b))+' ৳</div>'
 +'<div class="small">'+(b>0?'আমি পাবো':b<0?'আমি দিবো':'হিসাব শেষ')+'</div>'
 +'<label class="btn" style="background:#1565c0">📷 ছবি বসাও<input type="file" accept="image/*" style="display:none" onchange="setPhoto(this)"></label>'
 +'<button class="ed" onclick="editCust()">✏️ নাম/নাম্বার বদলাও</button>'
 +'<button class="del" onclick="delCust()">🗑️ মুছে ফেলো</button></div>'
 +'<div class="card"><div class="two">'
 +'<div><label class="red">দিলাম</label><input id="gave" class="inR" type="number" inputmode="numeric" placeholder="0"></div>'
 +'<div><label class="green">পেলাম</label><input id="got" class="inG" type="number" inputmode="numeric" placeholder="0"></div>'
 +'</div><input id="note" placeholder="কি জন্য (না লিখলেও হবে)">'
 +'<button onclick="addEntry()">সেভ করো</button></div>'
 +'<div class="card"><b>আগের হিসাব</b>';
 if(!c.hist.length)h+='<div class="small">এখনো হিসাব নাই</div>';
 c.hist.slice().reverse().forEach(function(x,j){
  var idx=c.hist.length-1-j;
  h+='<div class="hist"><div>'+(x.date||'')+'<div class="small" style="text-align:left">'+(x.note||'')+'</div></div>'
  +'<b class="'+(x.got?'green':'red')+'">'+(x.got?'পেলাম '+bn(x.got):'দিলাম '+bn(x.gave||0))+' ৳</b>'
  +'<button onclick="delHist('+idx+')">মুছো</button></div>';
 });
 $('page').innerHTML=h+'</div>';window.scrollTo(0,0);
}
function setPhoto(inp){
 var f=inp.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(){list()[cur].photo=r.result;saveList();renderDetail()};
 r.readAsDataURL(f);
}
function editCust(){
 var c=list()[cur];
 var n=prompt('নাম লেখো',c.name||'');if(n===null)return;
 var p=prompt('মোবাইল নাম্বার লেখো',c.phone||'');if(p===null)return;
 if(n.trim())c.name=n.trim();c.phone=p.trim();
 saveList();renderDetail();
}
function delCust(){
 if(!confirm((list()[cur].name||'')+' কে মুছে ফেলবা?'))return;
 list().splice(cur,1);saveList();renderList();
}
function addEntry(){
 var gave=+$('gave').value||0,got=+$('got').value||0;
 if(!gave&&!got)return alert('টাকার পরিমাণ লেখো');
 var c=list()[cur];c.hist=c.hist||[];
 c.hist.push({gave:gave,got:got,note:$('note').value.trim(),date:new Date().toLocaleDateString('bn-BD')});
 saveList();renderDetail();
}
function delHist(i){
 if(!confirm('এই হিসাবটা মুছে ফেলবা?'))return;
 list()[cur].hist.splice(i,1);saveList();renderDetail();
}
