var curU=-1;
function dstr(t){
 var d=new Date(t);
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function renderUsers(){
 var h='<h1>👥 কাস্টমার ('+bn(users.length)+' জন)</h1>';
 if(!users.length)h+='<div class="small">এখনো কেউ অ্যাকাউন্ট খোলে নাই</div>';
 users.forEach(function(u,i){
  var left=Math.ceil((u.exp-Date.now())/864e5);
  h+='<div class="card'+(u.req?' req':'')+'" onclick="openUser('+i+')" style="cursor:pointer">'
  +'<b style="font-size:20px">'+u.p+'</b>'
  +'<div class="small" style="text-align:left">'
  +(u.start?new Date(u.start).toLocaleDateString('bn-BD')+' থেকে ':'')
  +new Date(u.exp).toLocaleDateString('bn-BD')+' পর্যন্ত'
  +(left>0?' ('+bn(left)+' দিন বাকি)':' (মেয়াদ শেষ)')
  +(u.blocked?' - বন্ধ করা':'')+'</div>'
  +(u.req?'<div><b>💰 বিকাশে টাকা পাঠাইছে:</b> '+u.req+'</div>':'')
  +'<div class="small">এডিট করতে এইটাতে চাপ দাও</div></div>';
 });
 $('userList').innerHTML=h;
}
function openUser(i){
 curU=i;
 var u=users[i];
 var left=Math.max(0,Math.ceil((u.exp-Date.now())/864e5));
 $('userList').innerHTML='<button style="background:#555" onclick="showAdmin()">⬅ পিছনে যাও</button>'
 +'<div class="card"><b style="font-size:24px">'+u.p+'</b>'
 +(u.req?'<div><b>💰 বিকাশে টাকা পাঠাইছে:</b> '+u.req+'</div>':'')
 +'<div style="display:flex;gap:8px">'
 +'<div style="flex:1"><label>কোন তারিখ থেকে</label><input id="u_start" type="date" value="'+dstr(u.start||Date.now())+'"></div>'
 +'<div style="flex:1"><label>কোন তারিখ পর্যন্ত</label><input id="u_end" type="date" value="'+dstr(u.exp)+'"></div>'
 +'</div>'
 +'<label>অথবা আজ থেকে কতদিন দিবা</label>'
 +'<input id="u_days" type="number" inputmode="numeric" value="'+left+'">'
 +'<button onclick="saveExp()">মেয়াদ সেভ করো</button>'
 +'<div class="row">'
 +'<button onclick="extendUser('+set.monthDur+')">+'+bn(set.monthDur)+' মাস</button>'
 +'<button onclick="extendUser('+set.yearDur+')">+'+bn(set.yearDur)+' মাস</button>'
 +'</div><div class="row">'
 +'<button class="orange" onclick="toggleBlock()">'+(u.blocked?'চালু করো':'বন্ধ করো')+'</button>'
 +'<button class="blue" onclick="resetPass()">পাসওয়ার্ড বদলাও</button>'
 +'<button class="red" onclick="delUser()">মুছো</button>'
 +'</div></div>';
 window.scrollTo(0,0);
}
function saveExp(){
 var u=users[curU];
 var s=$('u_start').value,e=$('u_end').value,d=$('u_days').value;
 if(e){
  u.start=s?new Date(s+'T00:00:00').getTime():Date.now();
  u.exp=new Date(e+'T23:59:59').getTime();
 }else if(d!==''){
  u.start=Date.now();
  u.exp=Date.now()+(+d)*864e5;
 }else return alert('তারিখ বসাও');
 if(u.exp<u.start)return alert('শেষের তারিখ শুরুর তারিখের আগে হইছে');
 u.req='';
 saveUsers();
 alert('সেভ হইছে, '+new Date(u.start).toLocaleDateString('bn-BD')+' থেকে '+new Date(u.exp).toLocaleDateString('bn-BD')+' পর্যন্ত');
 openUser(curU);
}
function extendUser(months){
 var u=users[curU];
 u.exp=Math.max(Date.now(),u.exp)+months*30*864e5;
 u.req='';
 saveUsers();openUser(curU);
 alert(bn(months)+' মাস বাড়ানো হইছে');
}
function toggleBlock(){
 users[curU].blocked=!users[curU].blocked;
 saveUsers();openUser(curU);
}
function resetPass(){
 var p=prompt(users[curU].p+' এর নতুন পাসওয়ার্ড লেখো');
 if(!p)return;
 users[curU].w=p.trim();saveUsers();
 alert('পাসওয়ার্ড বদলানো হইছে: '+p.trim());
}
function delUser(){
 if(!confirm(users[curU].p+' কে মুছে ফেলবা?'))return;
 users.splice(curU,1);saveUsers();showAdmin();
}
