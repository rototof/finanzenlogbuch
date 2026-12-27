// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Permalinks an Überschriften, „latest“ für den aktuellen Monat.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]},w=t=>new Promise(r=>setTimeout(r,t)),L=()=>[...document.querySelectorAll('#v .pl')].map(a=>a.getAttribute('href')),zu=async h=>{location.hash=h;await w(60)};try{
 const cur=nowKey(),alt=mKey(cur,-2),I=()=>[1,2,3,4].map(i=>({id:'b'+i,name:i===2?'Müller & Söhne':'Bank '+i,color:'#112233',konten:[{id:'k'+i,name:'Giro',wert:100*i}],depots:[]})),m=f=>({institute:I(),einnahmen:[{id:'e',name:'Gehalt',betrag:100}],ausgaben:[],fertig:f});
 S=norm({version:2,konfig:true,vorlage:I(),renten:{},monate:{[mKey(cur,-3)]:m(true),[alt]:m(true),[cur]:m(false)}});DIRTY=false;goMonth(cur);
 ok('Links',L(),['',"/dokumente","/einnahmen","/ausgaben","/banken-und-depots","/bank-1","/mueller-soehne","/bank-3","/bank-4","/noch-offen","/vorlaeufiges-ergebnis"].map(x=>'#monate-'+cur+x));
 // nach einer Eingabe bleibt genau ein Symbol je Überschrift
 preview();preview();ok('einmal',L().length,11);
 // Klick setzt die Adresse, bietet „latest“ an und schaltet um
 const b=vFind('mueller-soehne');b.click();await w(60);ok('Klick',[location.hash,b.closest('.bk').open],['#monate-'+cur+'/mueller-soehne',false]);
 $('#tip [data-a=pll]').click();await w(60);ok('latest',[location.hash,L()[0]],['#monate-latest/mueller-soehne','#monate-latest']);
 // öffnen: springt hin und klappt die Bank auf
 await zu('#auswertung-aus');await zu('#monate-latest/bank-4');ok('öffnen',[tab,ym,vFind('bank-4').closest('.bk').open,scrollY>0,location.hash],['erfassen',cur,true,true,'#monate-latest/bank-4']);
 // weiterscrollen nimmt die Stelle aus der Adresse
 scrollTo(0,0);await w(500);ok('gescrollt',location.hash,'#monate-latest');goMonth(alt);ok('fester Monat',location.hash,'#monate-'+alt);
 ok('kein Angebot',(vFind('ergebnis').click(),await w(60),!!$('#tip [data-a=pll]')),false);
 // abgeschlossener Monat: Formular öffnen, wenn die Stelle nur dort vorkommt, und zurück
 await zu('#monate-'+alt+'/banken-und-depots');ok('Formular',[ym,OPENM],[alt,alt]);await zu('#monate-'+alt+'/ergebnis');ok('Ergebnis',OPENM,null);
 await zu('#monate-'+alt+'/gibt-es-nicht');ok('unbekannt',[ym,location.hash],[alt,'#monate-'+alt]);
 // jede Seite: Kürzel eindeutig und nicht leer
 for(const t in V){if(t==='erfassen')continue;for(const[u]of ST[t]||[['']]){tab=t;if(u)SUBS[t]=u;render();const l=L();if(!l.length||new Set(l).size!==l.length)R['Kürzel '+t+u]=l}}
 tab='start';render();ok('Übersicht',L().includes('#uebersicht/letzter-monat'),true);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
