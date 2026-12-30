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
 +'<div class="tot"><div class="green">প
