// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen (leerer Browser). Übernommene Importe rückgängig machen. Die Seite lädt sich einmal selbst neu. Alle Angaben sind erfunden.
setTimeout(async function(){const R=JSON.parse(sessionStorage.getItem('tR')||'{}'),n=+(sessionStorage.getItem('tN')||0),ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const K=(q,i=0)=>{const b=document.querySelectorAll(q)[i];if(!b)throw Error('fehlt: '+q);b.click()},w=t=>new Promise(r=>setTimeout(r,t)),warte=async()=>{await IQ;for(let i=0;i<200&&PRG;i++)await w(20)};
 const csv=(n,m,v)=>new File([`Musterbank Umsatz\nDatum;Text;Betrag\n05.${m}.2025;Einkauf;${v},00`],n),lies=async(...f)=>{tab='import';SUBS.import='pdf';handlePdfs(f);await warte()};
 const kauf=M=>((M||{ausgaben:[]}).ausgaben.find(x=>x.name==='Einkauf')||{}).betrag,giro=M=>M.institute[0].konten[0].wert,auf=()=>{for(let b;(b=document.querySelector('[data-un] [data-a=mo][aria-expanded=false]'));)b.click()},un=()=>{auf();return document.querySelectorAll('[data-a=un],[data-q^=un]').length},weg=()=>{if(tab==='import'){auf();K('[data-q^=un]');K('[data-a=un]')}else K('[data-a=un]')},meld=()=>document.querySelectorAll('[data-un]').length,imp=()=>{tab='import';SUBS.import='pdf';render()},alles=()=>JSON.stringify(S.monate);
 const start=()=>{const V=[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro'}],depots:[]}],m=f=>({institute:[{...V[0],konten:[{id:'k',name:'Giro',wert:100}]}],einnahmen:[],ausgaben:[{id:'m',name:'Miete',betrag:50}],fertig:f});
  S=norm({version:2,konfig:true,vorlage:V,renten:{},monate:{'2025-01':m(true),'2025-02':m(false)},pdfi:{b:{erk:'Musterbank',arten:[{id:'u',name:'Umsatz',typ:'csv',erk:'Umsatz',monat:'',dcol:1,felder:[{id:'f',ziel:'ausgabe',tag:'Einkauf',suche:'Einkauf',zeile:0,pos:3,agg:'summe',vz:'abs'}]}]}}});PDFS=[];UNDO=[];DIRTY=false;ym='2025-06';D=draftFor(ym);persist();imp()};
 const stand=v=>{const f=document.querySelector('[data-t=k][data-f=wert]');f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))};
 if(n===0){
  // Alle speichern: vorhandener und neuer Monat, die Datei kommt zurück in die Liste
  start();let a=alles();await lies(csv('a.csv','01',10),csv('b.csv','03',30));K('[data-a=psa]');ok('übernommen',[kauf(S.monate['2025-01']),kauf(S.monate['2025-03']),PDFS.length,un()],[10,30,0,1]);
  weg();ok('zurück',[alles()===a,PDFS.length,PDFS.some(e=>e.dup),un()],[true,2,false,0]);K('[data-a=psa]');ok('noch einmal',kauf(S.monate['2025-01']),10);
  // Änderung danach nimmt die Option weg, ein anderer Monat nicht
  goMonth('2025-02');stand('7');K('#sv');imp();ok('anderer Monat',un(),1);goMonth('2025-01');K('[data-a=om]');stand('7');imp();ok('Entwurf geändert',un(),0);goMonth('2025-01');if(!$('#sv'))K('[data-a=om]');K('#sv');imp();ok('geändert',un(),0);
  // Zwei Importe in denselben Monat: erst der spätere, dann der frühere
  start();a=alles();await lies(csv('a.csv','01',10));K('[data-a=psa]');await lies(csv('b.csv','01',15));K('[data-a=psa]');ok('nur der letzte',[un(),kauf(S.monate['2025-01'])],[1,25]);weg();ok('dann der erste',[un(),kauf(S.monate['2025-01'])],[1,10]);weg();ok('beide zurück',alles()===a,true);
  // In die Monatserfassung übernommen: eigene Eingaben bleiben
  start();a=alles();goMonth('2025-02');stand('555');await lies(csv('a.csv','02',20));K('[data-a=pg2]');ok('Knopf im Monat',un(),1);weg();ok('Entwurf zurück',[tab,giro(D),kauf(D),DIRTY,alles()===a],['erfassen',555,undefined,true,true]);
  imp();K('[data-a=pg2]');K('#sv');imp();ok('gespeichert',[un(),kauf(S.monate['2025-02'])],[1,20]);weg();ok('nur der Import weg',[giro(S.monate['2025-02']),kauf(S.monate['2025-02']),kauf(D),DIRTY],[555,undefined,undefined,false]);
  // Abschließen zählt nicht als Änderung
  start();await lies(csv('a.csv','02',20));K('[data-a=pg2]');K('[data-a=fm]');imp();ok('abgeschlossen',un(),1);weg();ok('wieder offen',[S.monate['2025-02'].fertig,kauf(S.monate['2025-02'])],[false,undefined]);
  // Nicht gespeicherte Eingaben eines anderen Monats bleiben beim Rückgängigmachen
  start();await lies(csv('a.csv','01',10));K('[data-a=psa]');goMonth('2025-02');stand('9');imp();weg();ok('Entwurf bleibt',[ym,giro(D),DIRTY,kauf(S.monate['2025-01'])],['2025-02',9,true,undefined]);
  // Meldung ausblenden lässt die Daten stehen, Abbrechen auch
  start();await lies(csv('a.csv','01',10));K('[data-a=psa]');K('[data-q^=un]');K('[data-a=cn]');ok('abgebrochen',[meld(),kauf(S.monate['2025-01'])],[1,10]);a=alles();K('[data-a=unw]');ok('ausgeblendet',[meld(),alles()===a,PDFS.length],[0,true,0]);
  // Geändert: die Meldung bleibt, nur das Entfernen entfällt
  start();await lies(csv('a.csv','02',20));K('[data-a=psa]');goMonth('2025-02');stand('7');K('#sv');imp();ok('Meldung bleibt',[meld(),un()],[1,0]);
  // Übernommen, Entwurf verworfen: keine Meldung, die Datei ist wieder in der Liste
  start();await lies(csv('a.csv','02',20));K('[data-a=pg2]');ok('nicht mehr in der Liste',PDFS.length,0);goMonth('2025-01');K('#jb [data-a=gov]');imp();ok('verworfen',[meld(),PDFS.length,PDFS.some(e=>e.dup)],[0,1,false]);
  // Löschen räumt auf
  start();await lies(csv('a.csv','01',10));K('[data-a=psa]');goMonth('2025-01');delete S.monate['2025-01'];imp();ok('Monat weg',un(),0);
  start();await lies(csv('a.csv','01',10),csv('c.csv','04',40));K('[data-a=psa]');await w(300);sessionStorage.setItem('tR',JSON.stringify(R));sessionStorage.setItem('tN',1);location.reload();return}
 // Nach dem Neuladen
 await w(500);imp();ok('nach Neuladen',[un(),kauf(S.monate['2025-01'])],[1,10]);weg();ok('zurück nach Neuladen',[kauf(S.monate['2025-01']),!!S.monate['2025-04'],S.monate['2025-01'].fertig,un()],[undefined,false,true,0]);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
