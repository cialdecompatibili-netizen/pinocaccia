---
layout: single
title: Orari caccia
permalink: /strumenti/orari-caccia/
description: "Calcola alba e tramonto per regione e data, per organizzare l'uscita."
author_profile: false
classes: wide
---
<link rel="stylesheet" href="{{ '/assets/css/enciclopedia.css' | relative_url }}">
<div class="enc" style="max-width:640px">
<p>Scegli regione e data: ti mostro alba, tramonto e l'orario un'ora prima dell'alba, un limite usato in molti calendari. <strong>L'orario valido è sempre quello del calendario venatorio della tua regione.</strong></p>
<p><label>Regione <select id="oc-r"></select></label> <label>Data <input type="date" id="oc-d"></label></p>
<div id="oc-out" class="enc-scheda" style="flex:none"></div>
</div>
<script>
(function(){
var R={{ site.data.regioni | jsonify }};
var sel=document.getElementById('oc-r'),dt=document.getElementById('oc-d'),out=document.getElementById('oc-out');
R.forEach(function(r){var o=document.createElement('option');o.value=r.slug;o.textContent=r.nome+' ('+r.capoluogo+')';sel.appendChild(o)});
var q=(location.search.match(/[?&]r=([a-z0-9-]+)/)||[])[1];if(q)sel.value=q;
var n=new Date();dt.value=n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2);
var rad=Math.PI/180;
function ut(y,m,d,lat,lon,rise){
 var N=Math.floor(275*m/9)-Math.floor((m+9)/12)*(1+Math.floor((y-4*Math.floor(y/4)+2)/3))+d-30;
 var lh=lon/15,t=N+((rise?6:18)-lh)/24,M=0.9856*t-3.289;
 var L=M+1.916*Math.sin(M*rad)+0.020*Math.sin(2*M*rad)+282.634;L=((L%360)+360)%360;
 var RA=Math.atan(0.91764*Math.tan(L*rad))/rad;RA=((RA%360)+360)%360;
 RA=(RA+(Math.floor(L/90)*90-Math.floor(RA/90)*90))/15;
 var sd=0.39782*Math.sin(L*rad),cd=Math.cos(Math.asin(sd));
 var c=(Math.cos(90.833*rad)-sd*Math.sin(lat*rad))/(cd*Math.cos(lat*rad));
 if(c>1||c<-1)return null;
 var H=(rise?360-Math.acos(c)/rad:Math.acos(c)/rad)/15;
 var T=H+RA-0.06571*t-6.622;return (((T-lh)%24)+24)%24;
}
function fmt(ms){return new Date(ms).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Rome'})}
function run(){
 var r=R.filter(function(x){return x.slug===sel.value})[0],p=dt.value.split('-').map(Number);if(!r||p.length<3){return}
 var a=ut(p[0],p[1],p[2],r.lat,r.lon,true),s=ut(p[0],p[1],p[2],r.lat,r.lon,false);
 if(a===null||s===null){out.textContent='Dato non disponibile.';return}
 var base=Date.UTC(p[0],p[1]-1,p[2]),am=base+a*3600000,sm=base+s*3600000;
 out.innerHTML='<dl><div><dt>Alba</dt><dd>'+fmt(am)+'</dd></div><div><dt>Un\'ora prima dell\'alba</dt><dd>'+fmt(am-3600000)+'</dd></div><div><dt>Tramonto</dt><dd>'+fmt(sm)+'</dd></div></dl>';
}
sel.addEventListener('change',run);dt.addEventListener('change',run);run();
})();
</script>
