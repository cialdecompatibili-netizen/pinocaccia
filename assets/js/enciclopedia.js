(function(){
var q=document.getElementById('enc-q'),L=document.getElementById('enc-lettere'),items=[].slice.call(document.querySelectorAll('.enc-item')),vuoto=document.getElementById('enc-vuoto'),let_='';
function run(){var s=q?q.value.toLowerCase().trim():'',n=0;items.forEach(function(i){var ok=(!s||i.dataset.q.indexOf(s)>-1)&&(!let_||i.dataset.l===let_);i.hidden=!ok;if(ok)n++});if(vuoto)vuoto.hidden=n>0}
if(L&&items.length){var ls={};items.forEach(function(i){ls[i.dataset.l]=1});['Tutte'].concat(Object.keys(ls).sort()).forEach(function(l){var b=document.createElement('button');b.type='button';b.textContent=l;if(l==='Tutte')b.className='on';b.onclick=function(){let_=l==='Tutte'?'':l;[].forEach.call(L.children,function(x){x.className=x===b?'on':''});run()};L.appendChild(b)})}
if(q)q.addEventListener('input',run);
var g=document.getElementById('enc-qq'),r=document.getElementById('enc-ris'),data=null;
if(g){g.addEventListener('input',function(){var s=g.value.toLowerCase().trim();if(!s){r.hidden=true;return}
function show(){var h=data.filter(function(d){return (d.t+' '+d.d).toLowerCase().indexOf(s)>-1}).slice(0,10).map(function(d){return '<a href="'+d.u+'">'+d.t+'</a>'}).join('');r.innerHTML=h||'<a>Nessun risultato</a>';r.hidden=false}
if(data)return show();fetch(g.dataset.json).then(function(x){return x.json()}).then(function(d){data=d;show()})})}
})();
