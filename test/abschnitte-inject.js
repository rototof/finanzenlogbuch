// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Jeder Einlesevorgang hat einen eigenen Abschnitt, der sich auf einmal verwerfen lässt. Alle Angaben sind erfunden.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const K=(q,i=0)=>{const b=document.querySelectorAll(q)[i];if(!b)throw Error('fehlt: '+q);b.click()},warte=async()=>{await IQ;for(let i=0;i<200&&PRG;i++)await new Promise(r=>setTimeout(r,20))},w=()=>new Promise(r=>setTimeout(r,5)),ruhe=()=>new Promise(r=>setTimeout(r,500));
 const csv=(n,m,v)=>new File([`Musterbank Umsatz\nDatum;Text;Betrag\n05.${m}.2025;Einkauf;${v},00`],n),lies=async(...f)=>{handlePdfs(f);await warte()};
 const abs=()=>[...document.querySelectorAll('[data-abs]')].map(x=>x.querySelector('strong').textContent.replace(/\d+/,'#')+' '+x.querySelectorAll('.hd .ty')[0].textContent.replace(/^.*· |, noch.*$/g,'')),dup=()=>PDFS.map(e=>!!e.dup),kauf=m=>((S.monate[m]||{ausgaben:[]}).ausgaben.find(x=>x.name==='Einkauf')||{}).betrag;
 const start=()=>{S=norm({version:2,konfig:true,vorlage:[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro'}],depots:[]}],renten:{},monate:{},pdfi:{b:{erk:'Musterbank',arten:[{id:'u',name:'Umsatz',typ:'csv',erk:'Umsatz',monat:'',dcol:1,felder:[{id:'f',ziel:'ausgabe',tag:'Einkauf',suche:'Einkauf',zeile:0,pos:3,agg:'summe',vz:'abs'}]}]}}});PDFS=[];UNDO=[];PFO.clear();DIRTY=false;ym='2025-06';D=draftFor(ym);tab='import';SUBS.import='pdf';render()};
 // Zweimal einlesen, zwei Abschnitte, der neueste oben
 start();ok('leer',abs(),[]);await lies(csv('a.csv','01',10),csv('b.csv','02',20));ok('einer',abs(),['Import # 2 Dateien']);const n1=PDFS[0].imp.nr;
 K('[data-abs] [data-a=fo]');ok('offen',document.querySelectorAll('.fi').length,2);
 await lies(csv('c.csv','03',30));ok('zwei',abs(),['Import # 1 Datei','Import # 2 Dateien']);ok('Nummern',[PDFS[0].imp.nr,PDFS[1].imp.nr],[n1+1,n1]);ok('bleibt offen',[...document.querySelectorAll('[data-abs]')].map(x=>x.querySelectorAll('.fi').length),[0,0]);K('[data-a=mo]',1);ok('gemerkt',document.querySelectorAll('.fi').length,2);
 // Verwerfen betrifft nur den einen Abschnitt, übernommen wird der Rest
 K('[data-a=pab]',1);ok('verworfen',[abs(),PDFS.map(e=>e.file)],[['Import # 1 Datei'],['c.csv']]);K('[data-a=psa]');ok('gespeichert',[Object.keys(S.monate),kauf('2025-03'),abs()],[['2025-03'],30,[]]);
 // Gleicher Inhalt: der spätere ist das Duplikat. Nach dem Verwerfen des früheren zählt er.
 start();await lies(csv('a.csv','01',10));await lies(csv('a.csv','01',10));ok('Duplikat',dup(),[true,false]);K('[data-a=pab]',1);ok('danach frei',dup(),[false]);
 // Gleicher Dateiname, anderer Inhalt: beide überleben das Neuauswerten, auch die Zuordnung und das Duplikat
 start();await lies(csv('a.csv','01',10));await lies(csv('a.csv','02',20));await lies(csv('x.csv','01',10));reanalyze();await ruhe();ok('neu ausgewertet',[abs(),PDFS.map(e=>e.res.monat),dup()],[['Import # 1 Datei','Import # 1 Datei','Import # 1 Datei'],['2025-01','2025-02','2025-01'],[true,false,false]]);
 // Über Abschnitte hinweg wird weiter zusammengezählt
 start();await lies(csv('a.csv','01',10));await lies(csv('b.csv','01',15));K('[data-a=psa]');ok('Summe',kauf('2025-01'),25);
 // „Alle ersetzen“ wirkt nur im eigenen Abschnitt
 S.pdfi.b.arten[0].felder[0].agg='erste';PDFS=[];await lies(csv('a.csv','01',10));await lies(csv('b.csv','01',15));ok('Maske',PDFS.map(pdfGrp),['maske','maske']);K('[data-a=pfr]');ok('nur einer',PDFS.map(e=>!!e.force),[true,false]);
 // Anfangs ist nur die neueste Meldung offen, zugeklappt nennt sie nicht Erkanntes, die eigene Auswahl bleibt
 const offen=()=>[...document.querySelectorAll('[data-a=mo]')].map(b=>b.getAttribute('aria-expanded')==='true');
 start();UNDO=[];await lies(csv('a.csv','01',10),new File(['fremd;1\n'],'z.csv'));ok('eine',offen(),[true]);await w();await lies(csv('b.csv','02',15));ok('nur die neueste',offen(),[true,false]);ok('Hinweis',/1 nicht erkannt/.test(document.querySelectorAll('[data-abs]')[1].textContent),true);
 K('[data-a=mo]',0);ok('zu',offen(),[false,false]);K('[data-a=mo]',1);await w();await lies(csv('c.csv','03',5));ok('Auswahl bleibt',offen(),[true,false,true]);
 await w();K('[data-a=psa]');ok('übernommen ist neuer',[document.querySelectorAll('[data-un]').length,offen()],[1,[true,true]]);
 // Solange gelesen wird, ist Verwerfen gesperrt
 start();handlePdfs([csv('a.csv','01',10)]);ok('gesperrt',$('[data-a=pab]').disabled,true);await warte();ok('frei',$('[data-a=pab]').disabled,false);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
