// Wie example-inject.js einfügen. „Wofür“ zählt einen offenen laufenden Monat nicht mit und nennt die Spanne.
setTimeout(function(){const err=[],ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))err.push(n+': '+JSON.stringify(a)+' statt '+JSON.stringify(b))};try{
 const cur=nowKey(),bau=(n,off,offen)=>{S.monate={};for(let i=n;i>=off;i--){const k=mKey(cur,-i);S.monate[k]={institute:[{id:'b',name:'Musterbank',color:'#335577',konten:[{id:'g',name:'Giro',wert:1000}],depots:[]}],einnahmen:[{id:'e',name:'Gehalt',betrag:i>12?1000:2000}],ausgaben:i?[{id:'m',name:'Miete',betrag:i>12?500:800}]:[],importe:[],fertig:!(i<offen)}}};
 const lies=()=>{AZ=12;const d=document.createElement('div');d.innerHTML=awHtml('aus');const c=[...d.querySelectorAll('.card')].find(x=>x.textContent.startsWith('Wofür')),r=[...c.querySelectorAll('tr')].map(x=>[...x.children].map(y=>y.textContent.replace(/\s/g,' ')));return{t:c.querySelector('.m').textContent,mi:r.find(x=>x[0]==='Miete').slice(1,3),v:r[r.length-1].slice(1,3)}};
 const sp=(a,b)=>mLab(mKey(cur,-a))+' bis '+mLab(mKey(cur,-b));
 bau(30,0,1);let r=lies();ok('offen, Miete',r.mi,[eur(800),eur(500)].map(x=>x.replace(/\s/g,' ')));ok('offen, Verbrauch',r.v,[eur(2000),eur(1000)].map(x=>x.replace(/\s/g,' ')));
 ok('offen, Spanne',r.t,sp(12,1)+', verglichen mit '+sp(24,13)+'. '+mLab(cur)+' ist noch offen und zählt hier nicht mit.');
 bau(30,0,0);r=lies();ok('abgeschlossen, Spanne',r.t,sp(11,0)+', verglichen mit '+sp(23,12)+'.');ok('abgeschlossen, Miete',r.mi[0],eur(800*11/12).replace(/\s/g,' '));
 bau(30,1,2);r=lies();ok('Vormonat offen',r.t,sp(13,2)+', verglichen mit '+sp(25,14)+'. '+mLab(mKey(cur,-1))+' ist noch offen und zählt hier nicht mit.');
 bau(6,0,1);r=lies();ok('ohne Vergleich',r.t,sp(5,1)+'. '+mLab(cur)+' ist noch offen und zählt hier nicht mit.');
 for(const n of [0,1,2]){bau(n,0,3);awHtml('aus')} // alles offen: kein Fehler
 document.title=err.length?'ERR '+err.join(' | '):'OK';
}catch(e){document.title='ERR '+e.message}},300);
