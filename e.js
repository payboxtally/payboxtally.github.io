function renderUsers(){
 var h='<h1>👥 কাস্টমার ('+bn(users.length)+' জন)</h1>';
 if(!users.length)h+='<div class="small">এখনো কেউ অ্যাকাউন্ট খোলে নাই</div>';
 users.forEach(function(u,i){
  var exp=new Date(u.exp).toLocaleDateString('bn-BD');
  var left=Math.ceil((u.exp-Date.now())/864e5);
  h+='<div class="card'+(u.req?' req':'')+'">'
  +'<b style="font-size:20px">'+u.p+'</b>'
  +'<div class="small" style="text-align:left">মেয়াদ: '+exp
  +(left>0?' ('+bn(left)+' দিন বাকি)':' (মেয়াদ শেষ)')
  +(u.blocked?' - বন্ধ করা':'')+'</div>'
  +(u.req?'<div><b>💰 টাকা পাঠাইছে:</b> '+u.req+'</div>':'')
  +'<div class="row">'
  +'<button onclick="extendUser('+i+','+set.monthDur+')">+'+bn(set.monthDur)+' মাস</button>'
  +'<button onclick="extendUser('+i+','+set.yearDur+')">+'+bn(set.yearDur)+' মাস</button>'
  +'</div><div class="row">'
  +'<button class="orange" onclick="toggleBlock('+i+')">'+(u.blocked?'চালু করো':'বন্ধ করো')+'</button>'
  +'<button class="blue" onclick="resetPass('+i+')">পাসওয়ার্ড বদলাও</button>'
  +'<button class="red" onclick="delUser('+i+')">মুছো</button>'
  +'</div></div>';
 });
 $('userList').innerHTML=h;
}
function extendUser(i,months){
 var u=users[i];
 var base=Math.max(Date.now(),u.exp);
 u.exp=base+months*30*864e5;
 u.req='';
 saveUsers();renderUsers();
 alert(u.p+' এর মেয়াদ '+bn(months)+' মাস বাড়ানো হইছে');
}
function toggleBlock(i){
 users[i].blocked=!users[i].blocked;
 saveUsers();renderUsers();
}
function resetPass(i){
 var p=prompt(users[i].p+' এর নতুন পাসওয়ার্ড লেখো');
 if(!p)return;
 users[i].w=p.trim();
 saveUsers();
 alert('পাসওয়ার্ড বদলানো হইছে: '+p.trim());
}
function delUser(i){
 if(!confirm(users[i].p+' কে মুছে ফেলবা?'))return;
 users.splice(i,1);
 saveUsers();renderUsers();
}
