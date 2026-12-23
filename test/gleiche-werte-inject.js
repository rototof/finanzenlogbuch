// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Gleiche Werte aus demselben Dokument im selben Feld.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};let c=0;try{
 const F=(suche,x)=>({id:uid(),ziel:'ausgabe',depot:'',tag:'Einkauf',suche,zeile:0,pos:1,agg:'erste',vz:'abs',mod:'',add:'',js:'',...x});
 const art=(id,typ,felder)=>({id,name:id,erk:id,typ,mehr:false,dcol:0,monat:'',felder});
 const los=(arten)=>{S=norm({version:2,monate:{},renten:{},konfig:true,vorlage:[{id:'b',name:'Bank',color:'#112233',konten:[{id:'k',name:'Giro'}],depots:[{id:'d',name:'Depot'}]}],pdfi:{b:{erk:'Bank',arten}}});ym='2025-03';D=draftFor(ym);PDFS=[]};
 const pdf=async(name,lines)=>{const text=lines.join('\n'),doc={text,pages:[{n:1,lines:lines.map(text=>({text}))}]},e={id:uid(),name,ctx:'d',doc,res:await analyze(doc)};e.hash=await pdfHash(text);e.dup=findDup(e);PDFS.push(e);return e};
 const nimm=L=>{const m=mergeDocs(L);applyAgg(m.agg,L);return m},geld=()=>(D.ausgaben.find(x=>x.name==='Einkauf')||{}).betrag;
 const T=['Bank Beleg','01.03.2025 Rewe 20,00','05.03.2025 Edeka 20,00'];

 // Zwei Felder, zwei Buchungen, gleicher Betrag
 los([art('Beleg','pdf',[F('Rewe'),F('Edeka')])]);let e=await pdf('a.pdf',T),m=nimm([e]);
 ok('zwei',[geld(),m.dups.length,m.notes.length,D.importe[0].werte.length],[40,0,0,2]);
 ok('ohneQ',D.importe[0].werte.some(w=>'q'in w),false);
 // Dieselbe Datei noch einmal
 ok('datei',!!(await pdf('b.pdf',T)).dup,true);
 // Nach dem Ersetzen per „Trotzdem übernehmen“ bleibt der Betrag gleich
 e=PDFS[1];e.force=true;nimm([e]);ok('force',[geld(),D.importe.length],[40,1]);
 // Alter Import, der den zweiten Betrag verworfen hat, wird nachgetragen
 D.importe[0].werte.length=1;D.ausgaben.find(x=>x.name==='Einkauf').betrag=20;PDFS=[];e=await pdf('a.pdf',T);ok('alt',e.dup,null);nimm([e]);ok('altWert',[geld(),D.importe.length],[40,1]);
 PDFS=[];ok('altDanach',!!(await pdf('a.pdf',T)).dup,true);

 // Zwei Suchtexte treffen dieselbe Buchung
 los([art('Beleg','pdf',[F('Rewe'),F('Rewe Markt',{pos:-1})])]);e=await pdf('a.pdf',['Bank Beleg','01.03.2025 Rewe Markt 20,00']);m=nimm([e]);ok('stelle',[geld(),m.notes.length],[20,1]);
 PDFS=[];ok('stelleDup',!!(await pdf('a.pdf',['Bank Beleg','01.03.2025 Rewe Markt 20,00'])).dup,true);

 // Eigenes JavaScript: Fundstelle unbekannt, beide zählen
 los([art('Beleg','pdf',[F('',{mod:'js',js:'return 20'}),F('',{mod:'js',js:'return "20,00"'})])]);nimm([await pdf('a.pdf',T)]);ok('js',geld(),40);

 // Mehrere Treffer eines Feldes: Einstellung entscheidet
 for(const[agg,v]of[['erste',20],['summe',40]]){los([art('Beleg','pdf',[F('Rewe',{agg})])]);nimm([await pdf('a.pdf',['Bank Beleg','01.03.2025 Rewe 20,00','05.03.2025 Rewe 20,00'])]);ok(agg,geld(),v)}

 // CSV
 const csv=async(name,t)=>{const e={id:uid(),name,ctx:'d'},s=await csvEntries(e,t,'d');PDFS.push(...s);return s},K='Datum;Text;Betrag;Bank Umsatz\n01.03.2025;Rewe Markt;-20,00;x\n05.03.2025;Edeka;-20,00;x\n05.03.2025;Edeka;-20,00;x\n';
 const U=(...f)=>los([art('Umsatz','csv',f)]),C={pos:3,agg:'summe'};
 U(F('Rewe',C),F('Edeka',{...C,agg:'erste'}));m=nimm(await csv('a.csv',K));ok('csv',[geld(),m.dups.length],[40,0]);
 U(F('',C));nimm(await csv('a.csv',K));ok('csvSumme',geld(),60);
 U(F('Rewe',C),F('Markt',{...C,pos:-1}));m=nimm(await csv('a.csv',K));ok('csvStelle',[geld(),m.notes.length],[20,1]);
 // Gleichnamige Dateien warnen weiterhin
 los([art('Beleg','pdf',[F('Rewe')])]);m=mergeDocs([await pdf('a.pdf',T),await pdf('a.pdf',T.concat('Seite 2'))]);ok('name',[m.dups.length,Object.values(m.agg)],[1,[40]]);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
