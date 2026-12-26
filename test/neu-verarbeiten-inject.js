// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen (leerer Browser). Vorhandene Dokumente neu verarbeiten. Alle Angaben sind erfunden.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};let c=0;try{
 const F=(suche,x)=>({id:uid(),ziel:'ausgabe',depot:'',tag:'Einkauf',suche,zeile:0,pos:1,agg:'erste',vz:'abs',mod:'',add:'',js:'',...x});
 const art=(id,typ,felder,x)=>({id,name:id,erk:id,typ,mehr:false,dcol:0,monat:'',felder,...x});
 const los=async arten=>{await qtx('readwrite',(a,b)=>{a.clear();b.clear()});QM=new Map();qIndex();ALT=null;PDFS=[];S=norm({version:2,monate:{},renten:{},konfig:true,vorlage:[{id:'b',name:'Bank',color:'#112233',konten:[{id:'k',name:'Giro'}],depots:[]}],pdfi:{b:{erk:'Bank',arten}}});ym='2025-03';D=draftFor(ym);tab='import';SUBS.import='pdf'};
 const A=()=>S.pdfi.b.arten[0],geld=(m,t)=>((S.monate[m]||{ausgaben:[]}).ausgaben.find(x=>x.name===(t||'Einkauf'))||{}).betrag;
 const warte=async()=>{await IQ;for(let i=0;i<200&&PRG;i++)await new Promise(r=>setTimeout(r,20))},lies=async(name,t)=>{handlePdfs([new File([t],name,{type:'text/csv'})]);await warte()};
 const pdf=async(name,lines)=>{const text='--- Seite 1 ---\n'+lines.join('\n'),doc={text,pages:[{n:1,lines:lines.map(text=>({text}))}]},e={id:uid(),name,ctx:'d',doc},s=await pdfEntries(e,doc,'d');if(!s.length){e.hash=await pdfHash(text);e.dup=findDup(e)}PDFS.push(...(s.length?s:[e]));await qSave(name,doc,s.length?s:[e],true)};
 const neu=async()=>{tab='import';SUBS.import='quell';render();document.querySelector('[data-a=alt]').click();await warte();return[ALT.err||ALT.n,ALT.neu,ALT.gleich,ALT.orig.length]};
 const T=['Bank Beleg','01.03.2025 Rewe 20,00','05.03.2025 Rewe 30,00'];

 // Unveränderte Maske: nichts zu tun. Danach „Summe aller Treffer“: Nachfrage, dann ersetzt, auch beim zweiten Mal stabil
 await los([art('Beleg','pdf',[F('Rewe')])]);await pdf('a.pdf',T);saveAllPdf();ok('alt',geld('2025-03'),20);
 ok('gleich',await neu(),[1,0,1,0]);
 A().felder[0].agg='summe';ok('maske',[await neu(),PDFS.map(pdfGrp)],[[1,1,0,0],['maske']]);
 ok('ohneOk',[saveAllPdf().ms.length,geld('2025-03')],[0,20]);
 render();document.querySelector('[data-a=pfr]').click();saveAllPdf();ok('ersetzt',[geld('2025-03'),S.monate['2025-03'].importe.length,S.monate['2025-03'].importe[0].name],[50,1,'a.pdf']);
 ok('stabil',await neu(),[1,0,1,0]);
 // Originaldatei danach ist ein Duplikat
 await pdf('a.pdf',T);ok('original',PDFS.map(pdfGrp),['dup']);
 // Maskenänderung ohne Folgen für die Werte
 A().felder.push(F('Edeka'));PDFS=[];ok('gleichWert',await neu(),[1,0,1,0]);

 // Maske sucht einen Namen, der im gespeicherten Text ersetzt ist
 await los([art('Beleg','pdf',[F('Erika Beispiel'),F('Rewe',{tag:'Essen'})])]);await pdf('b.pdf',['Bank Beleg','01.03.2025 Rewe 20,00','02.03.2025 Kontoinhaber: Erika Beispiel 99,00']);saveAllPdf();ok('name0',geld('2025-03'),99);
 ok('nameGleich',await neu(),[1,0,1,0]);A().felder[1].agg='summe';A().felder[1].tag='Lebensmittel';
 ok('name',[await neu(),PDFS.map(pdfGrp),PDFS.map(pdfOk)],[[1,1,0,0],['weniger'],[false]]);saveAllPdf();ok('nameBleibt',[geld('2025-03'),geld('2025-03','Essen')],[99,20]);
 ok('metaBleibt',[...QM.values()][0].e[0].w.length,2);
 // Dokumentart hängt an einem Namen: gar nicht mehr erkannt
 A().erk='Erika Beispiel';ok('erk',await neu(),[1,0,0,1]);ok('erkBleibt',geld('2025-03'),99);
 ok('html',/Nur mit der Originaldatei/.test(altRep()),true);

 // CSV zuerst nicht erkannt, Maske später angelegt, danach die Originaldatei
 const K='Datum;Text;Betrag;Umsatz Bank;Auftraggeber\n01.03.2025;Rewe;-20,00;x;Erika Beispiel\n05.04.2025;Rewe;-30,00;x;Erika Beispiel\n';
 await los([]);await lies('c.csv',K);S.pdfi.b.arten=[art('Umsatz','csv',[F('Rewe',{pos:3,agg:'summe'})])];PDFS=[];
 ok('csv',[await neu(),PDFS.map(pdfGrp)],[[1,2,0,0],['ok','ok']]);
 // Maskenänderung, solange die Einträge in der Liste stehen
 A().felder[0].vz='orig';reanalyze();await new Promise(r=>setTimeout(r,500));ok('reana',[PDFS.length,PDFS.every(e=>e.q),PDFS.map(e=>e.res.werte[0].v)],[2,true,[-20,-30]]);
 A().felder[0].vz='abs';await neu();saveAllPdf();ok('csvWerte',[geld('2025-03'),geld('2025-04')],[20,30]);
 await lies('c.csv',K);ok('csvOriginal',PDFS.map(pdfGrp),['dup','dup']);ok('ohneText',qMissing().length,0);PDFS=[];
 ok('csvDanach',await neu(),[1,0,2,0]);
 // Originaldatei verdrängt den neu verarbeiteten Eintrag in der Liste
 S.monate={};D=draftFor(ym);PDFS=[];await neu();await lies('c.csv',K);ok('vorrang',[PDFS.length,PDFS.some(e=>e.q),PDFS.map(pdfGrp)],[2,false,['ok','ok']]);

 // PDF: von „Ein Monat“ auf „Mehrere Monate“ umgestellt, der alte Import wird ersetzt statt doppelt gezählt
 const T2=['Bank Beleg','01.03.2025 Rewe 20,00','05.04.2025 Rewe 30,00'];
 await los([art('Beleg','pdf',[F('Rewe',{agg:'summe'})])]);await pdf('d.pdf',T2);saveAllPdf();ok('mehr0',geld('2025-03'),50);
 A().mehr=true;await neu();ok('mehr',PDFS.map(pdfGrp),['weniger','ok']);PDFS.forEach(e=>{e.force=true});saveAllPdf();ok('mehrWerte',[geld('2025-03'),geld('2025-04'),S.monate['2025-03'].importe.length],[20,30,1]);
 PDFS=[];ok('mehrDanach',await neu(),[1,0,2,0]);

 // Import ohne Quelltext wird genannt, gekürzter Text nicht ausgewertet
 S.monate['2025-03'].importe.push({name:'alt.pdf',inst:'Bank',art:'Beleg',hash:'abcdef0123',werte:[]});await neu();ok('fehlt',ALT.ohne.map(o=>o.x.name),['alt.pdf']);
 [...QM.values()][0].n=5;ok('kurz',await neu(),[1,0,0,1]);
 const j=await qJson(),h=[...QM.values()][0].hm;QM=new Map();await qMerge(j,true);ok('hm',[...QM.values()][0].hm,h);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
