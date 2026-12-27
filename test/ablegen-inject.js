// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Dateien lassen sich auf jeder Seite ablegen, danach öffnet sich Import. Nicht gespeicherte Eingaben bleiben dabei erhalten. Alle Angaben sind erfunden.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const K=q=>{const b=$(q);if(!b)throw Error('fehlt: '+q);b.click()},warte=async()=>{await IQ;for(let i=0;i<200&&PRG;i++)await new Promise(r=>setTimeout(r,20))};
 const zieh1=(typ,files)=>{const d=new DataTransfer();files.forEach(([n,t])=>d.items.add(new File([t],n)));const e=new DragEvent(typ,{bubbles:true,cancelable:true,dataTransfer:d});($('#v').firstElementChild||document.body).dispatchEvent(e);return e.defaultPrevented};
 const drop=async(...f)=>{const p=zieh1('drop',f);await warte();return p},csv=(m,v)=>['umsatz-'+m+'-'+v+'.csv',`Musterbank Umsatz\nDatum;Text;Betrag\n05.${m.slice(5)}.${m.slice(0,4)};Einkauf;${v},00`];
 const start=()=>{const V=[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro'}],depots:[]}],m=()=>({institute:[{...V[0],konten:[{id:'k',name:'Giro',wert:100}]}],einnahmen:[],ausgaben:[],fertig:false});
  S=norm({version:2,konfig:true,vorlage:V,renten:{},monate:{'2025-01':m(),'2025-02':m(),'2025-03':m()},pdfi:{b:{erk:'Musterbank',arten:[{id:'u',name:'Umsatz',typ:'csv',erk:'Umsatz',monat:'',dcol:1,felder:[{id:'f',ziel:'ausgabe',tag:'Einkauf',suche:'Einkauf',zeile:0,pos:3,agg:'summe',vz:'abs'}]}]}}});
  PDFS=[];UNDO=[];DIRTY=false;ym='2025-01';D=draftFor(ym);goMonth('2025-02');goMonth('2025-03')};
 const stand=v=>{const f=document.querySelector('[data-t=k][data-f=wert]');f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))},giro=M=>M.institute[0].konten[0].wert,kauf=M=>(M.ausgaben.find(x=>x.name==='Einkauf')||{}).betrag;
 start();ok('keine Karte',!!$('#v input[type=file]'),false);
 // Ziehen zeigt den Hinweis, Text aus der Seite nicht
 ok('ziehen',[zieh1('dragover',[csv('2025-03',20)]),document.body.classList.contains('zieh')],[true,true]);document.dispatchEvent(new DragEvent('dragleave',{bubbles:true}));ok('weg',document.body.classList.contains('zieh'),false);ok('ohne Datei',zieh1('dragover',[]),false);
 // Von jeder Seite aus landet man bei der Zusammenfassung
 for(const t of['start','erfassen','auswertung','rente','einst','import']){start();SUBS.import='quell';tab=t;render();ok('drop '+t,[await drop(csv('2025-03',20)),tab,SUBS.import,PDFS.length,/Eingelesene Dateien/.test($('#v').textContent)],[true,'import','pdf',1,true])}
 // Gleicher Monat: eigene Eingaben bleiben beim Übernehmen stehen
 start();stand('555');ok('offen',DIRTY,true);await drop(csv('2025-03',20));K('[data-a=pg2]');ok('gleicher Monat',[tab,ym,giro(D),kauf(D),DIRTY],['erfassen','2025-03',555,20,true]);
 // Anderer Monat: erst die Rückfrage, dann übernehmen
 for(const[a,v]of[['gos',555],['gov',100]]){start();stand('555');await drop(csv('2025-02',30));K('[data-a=pg2]');ok('fragt '+a,[JMP,ym,giro(D)],['2025-02','2025-03',555]);K(`#jb [data-a=${a}]`);ok('danach '+a,[tab,ym,kauf(D),giro(S.monate['2025-03']),JMP],['erfassen','2025-02',30,v,null])}
 start();stand('555');await drop(csv('2025-02',30));K('[data-a=pg2]');K('#jb [data-a=goc]');ok('abgebrochen',[tab,ym,giro(D),DIRTY],['import','2025-03',555,true]);
 // nach dem Abbrechen öffnet ein normaler Sprung nur den Monat
 goMonth('2025-01');K('#jb [data-a=gov]');ok('Sprung',[ym,kauf(D)],['2025-01',undefined]);
 // Alle speichern: eigene Eingaben werden mitgespeichert oder bleiben offen
 start();stand('555');await drop(csv('2025-02',30),csv('2025-03',20));ok('Hinweis',/werden mitgespeichert/.test($('#v').textContent),true);K('[data-a=psa]');ok('alle',[giro(S.monate['2025-03']),kauf(S.monate['2025-03']),kauf(S.monate['2025-02']),DIRTY],[555,20,30,false]);
 start();stand('555');await drop(csv('2025-02',30));K('[data-a=psa]');ok('alle, anderer Monat',[giro(D),DIRTY,giro(S.monate['2025-03']),kauf(S.monate['2025-02'])],[555,true,100,30]);
 // Andere Dateien werden abgefangen und genannt
 start();ok('Bild',[await drop(['bild.png','x']),tab,PDFS.length,/„bild.png“ ist keine PDF- oder CSV-Datei/.test($('#v').textContent)],[true,'import',0,true]);
 await drop(['a.json','{}'],['b.png','x'],csv('2025-03',20));ok('gemischt',[PDFS.length,/2 Dateien sind weder PDF noch CSV/.test($('#v').textContent),/Sicherung und Daten/.test($('#v').textContent)],[1,true,true]);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
