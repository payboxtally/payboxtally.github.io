var $=function(id){return document.getElementById(id)};
var bn=function(n){return (+n).toLocaleString('bn-BD')};
var users=JSON.parse(localStorage.getItem('payboxUsers')||'[]');
var set=Object.assign({num:'',support:'',messenger:'',trial:30,month:100,monthDur:1,year:1000,yearDur:12,adminPass:'1234'},JSON.parse(localStorage.getItem('payboxSettings')||'{}'));
function saveUsers(){localStorage.setItem('payboxUsers',JSON.stringify(users))}
function saveSet(){localStorage.setItem('payboxSettings',JSON.stringify(set))}
function showAdminLogin(){
 $('page').innerHTML='<h1>👑 অ্যাডমিন</h1>'
 +'<input id="apass" type="password" inputmode="numeric" placeholder="অ্যাডমিন পাসওয়ার্ড">'
 +'<button onclick="adminLogin()">ঢোকো</button>';
}
function adminLogin(){
 if($('apass').value.trim()!=set.adminPass)return alert('পাসওয়ার্ড ভুল');
 showAdmin();
}
function fld(id,label,val,type){
 return '<label>'+label+'</label><input id="'+id+'" type="'+(type||'text')+'" value="'+(val||'')+'">';
}
function showAdmin(){
 var h='<h1>👑 অ্যাডমিন প্যানেল</h1><div class="card"><b>⚙️ সেটিংস</b>'
 +fld('s_num','বিকাশ সেন্ড মানি নাম্বার',set.num,'tel')
 +fld('s_support','কাস্টমার হেল্প নাম্বার',set.support,'tel')
 +fld('s_messenger','Messenger লিংক',set.messenger)
 +fld('s_trial','ফ্রি কয়দিন',set.trial,'number')
 +fld('s_monthDur','১ম প্যাকেজ কয় মাস',set.monthDur,'number')
 +fld('s_month','১ম প্যাকেজের দাম (টাকা)',set.month,'number')
 +fld('s_yearDur','২য় প্যাকেজ কয় মাস',set.yearDur,'number')
 +fld('s_year','২য় প্যাকেজের দাম (টাকা)',set.year,'number')
 +fld('s_adminPass','অ্যাডমিন পাসওয়ার্ড',set.adminPass)
 +'<button onclick="saveSettings()">সেটিংস সেভ করো</button></div>'
 +'<div id="userList"></div>';
 $('page').innerHTML=h;
 renderUsers();
 window.scrollTo(0,0);
}
function saveSettings(){
 set.num=$('s_num').value.trim();
 set.support=$('s_support').value.trim();
 set.messenger=$('s_messenger').value.trim();
 set.trial=+$('s_trial').value||30;
 set.monthDur=+$('s_monthDur').value||1;
 set.month=+$('s_month').value||100;
 set.yearDur=+$('s_yearDur').value||12;
 set.year=+$('s_year').value||1000;
 set.adminPass=$('s_adminPass').value.trim()||'1234';
 saveSet();
 alert('সেভ হইছে');
}
showAdminLogin();
