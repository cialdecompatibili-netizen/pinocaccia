---
layout: single
title: Lista di controllo caccia
permalink: /strumenti/checklist-caccia/
description: "Lista da spuntare prima di uscire: documenti, abbigliamento, attrezzatura, cane."
author_profile: false
classes: wide
---
<link rel="stylesheet" href="{{ '/assets/css/enciclopedia.css' | relative_url }}">
<div class="enc" style="max-width:640px" id="cl"></div>
<p style="text-align:center"><button type="button" onclick="window.print()">Stampa</button> <button type="button" id="cl-reset">Azzera</button></p>
<script>
(function(){
var G={'Documenti':['Licenza di porto di fucile','Tesserino venatorio','Assicurazione','Tessera ATC o permessi','Documento d\'identità'],
'Abbigliamento':['Strati traspiranti','Giacca impermeabile','Pantaloni resistenti','Stivali o scarponi','Capi ad alta visibilità se richiesti'],
'Attrezzatura':['Binocolo','Coltello','Torcia o frontale','Power bank','Kit di pronto soccorso','Acqua e cibo'],
'Cane':['Acqua e ciotola','Guinzaglio','Libretto sanitario','Sistema di rintraccio'],
'Dopo':['Annotare i capi sul tesserino','Pulire le attrezzature','Sistemare il cane']};
var box=document.getElementById('cl'),st={};
try{st=JSON.parse(localStorage.getItem('cl')||'{}')}catch(e){}
function save(){try{localStorage.setItem('cl',JSON.stringify(st))}catch(e){}}
Object.keys(G).forEach(function(g){
 var h=document.createElement('h3');h.textContent=g;box.appendChild(h);
 G[g].forEach(function(t){var l=document.createElement('label');l.style.display='block';var c=document.createElement('input');c.type='checkbox';c.checked=!!st[t];
  c.onchange=function(){st[t]=c.checked;save()};l.appendChild(c);l.appendChild(document.createTextNode(' '+t));box.appendChild(l)})
});
document.getElementById('cl-reset').onclick=function(){st={};save();[].forEach.call(box.querySelectorAll('input'),function(i){i.checked=false})};
})();
</script>
