var $=function(id){return document.getElementById(id)};
var bn=function(n){return (+n).toLocaleString('bn-BD')};
var users=JSON.parse(localStorage.getItem('payboxUsers')||'[]');
var set=Object.assign({num:'',support:'',messenger:'',trial:30,month:100,monthDur:1,year:1000,yearDur:12,adminPass:'1234'},JSON.parse(localStorage.getItem('payboxSettings')||'{}'));
var me=null,custs=[],sups=[],stks=[],cur=-1,mode='cust',selPlan=null,shotData='',plans=[];
function saveUsers(){localStorage.setItem('payboxUsers',JSON.stringify(users))}
function saveCusts(){localStorage.setItem('tally_'+me.p,JSON.stringify(custs))}
function saveSups(){localStorage.setItem('sup_'+me.p,JSON.stringify(sups))}
function saveStks(){localStorage.setItem('stk_'+me.p,JSON.stringify(stks))}
function helpHTML(){
 var h='',num=set.support||set.num;
 if(set.messenger)h+='<a class="btn" style="background:#0084ff" href="'+set.messenger+'" target="_blank">💬 Messenger এ মেসেজ দাও</a>';
 if(num)h+='<a class="btn" href="tel:'+num+'">📞 কল করো: '+num+'</a>';
 return h||'<div class="small">সেবার নাম্বার এখনো বসানো নাই</div>';
}
function showLogin(){
 $('page').innerHTML='<img class="logo" src="IMG-20261230-WA0107.webp"><h1>বাকির খাতা</h1>'
 +'<input id="phone" type="tel" inputmode="numeric" placeholder="মোবাইল নাম্বার">'
 +'<input id="pass" type="password" inputmode="numeric" placeholder="পাসওয়ার্ড">'
 +'<button onclick="login()">ঢোকো</button>'
 +'<button style="background:#1565c0" onclick="register()">নতুন অ্যাকাউন্ট খোলো</button>'
 +helpHTML();
}
function register(){
 var p=$('phone').value.trim(),w=$('pass').value.trim();
 if(!p||!w)return alert('নাম্বার আর পাসওয়ার্ড লেখো');
 if(users.find(function(u){return u.p==p}))return alert('এই নাম্বারে অ্যাকাউন্ট আছে, ঢোকো বাটনে চাপ দাও');
 users.push({p:p,w:w,start:Date.now(),exp:Date.now()+set.trial*864e5,blocked:false,req:''});saveUsers();
 alert('অ্যাকাউন্ট হইছে, '+bn(set.trial)+' দিন ফ্রি পাইছো');login();
}
function loadData(){
 custs=JSON.parse(localStorage.getItem('tally_'+me.p)||'[]');
 sups=JSON.parse(localStorage.getItem('sup_'+me.p)||'[]');
 stks=JSON.parse(localStorage.getItem('stk_'+me.p)||'[]');
}
function login(){
 var p=$('phone').value.trim(),w=$('pass').value.trim();
 me=users.find(function(u){return u.p==p&&u.w==w});
 if(!me)return alert('নাম্বার বা পাসওয়ার্ড ভুল');
 if(me.blocked)return alert('তোমার অ্যাকাউন্ট বন্ধ করা হইছে');
 localStorage.setItem('payboxSession',me.p);
 loadData();
 if(Date.now()>me.exp){showSub();return}
 goHome();
}
function logout(){
 localStorage.removeItem('payboxSession');
 me=null;showLogin();
}
function goHome(){
 $('page').innerHTML='<img class="logo" style="width:90px;height:90px" src="IMG-20261230-WA0107.webp"><h1>বাকির খাতা</h1>'
 +'<div class="small">মেয়াদ আছে: '+new Date(me.exp).toLocaleDateString('bn-BD')+' পর্যন্ত</div>'
 +'<div class="grid">'
 +'<div class="icon" onclick="showBaki()"><div class="em">📒</div><div class="tx">বাকির খাতা</div></div>'
 +'<div class="icon" onclick="showSup()"><div class="em">🚚</div><div class="tx">সাপ্লায়ার</div></div>'
 +'<div class="icon" onclick="showStock()"><div class="em">📦</div><div class="tx">স্টক</div></div>'
 +'<div class="icon" onclick="showHelp()"><div class="em">🎧</div><div class="tx">কাস্টমার হেল্প</div></div>'
 +'<div class="icon" onclick="showSub()"><div class="em">⭐</div><div class="tx">সাবস্ক্রিপশন</div></div>'
 +'</div><button style="background:#d33" onclick="logout()">লগআউট</button>';
 window.scrollTo(0,0);
}
function showHelp(){
 $('page').innerHTML='<button style="background:#555" onclick="goHome()">⬅ পিছনে যাও</button>'
 +'<h1>🎧 কাস্টমার হেল্প</h1><div class="card"><div class="small">সমস্যা হলে মেসেজ দাও অথবা কল করো</div>'+helpHTML()+'</div>';
}
function initSession(){
 var sess=localStorage.getItem('payboxSession');
 me=sess?users.find(function(u){return u.p==sess}):null;
 if(me&&!me.blocked){
  loadData();
  if(Date.now()>me.exp)showSub();else goHome();
 }else showLogin();
}
setTimeout(initSession,0);
