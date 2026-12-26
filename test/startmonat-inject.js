// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Startmonat von Instituten, Konten und Depots.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const inst=(g,t,d,s)=>[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro',wert:g},{id:'t',name:'Tagesgeld',wert:t,...(s?{start:'2025-03'}:{})}],depots:[]},{id:'c',name:'Musterbroker',color:'#0e6e6e',...(s?{start:'2025-04'}:{}),konten:[],depots:[{id:'d',name:'Depot',wert:d,ein:null,aus:null,...(s?{start:'2025-02'}:{})}]}];
 const mon=(g,t,d)=>({institute:inst(g,t,d),einnahmen:[{id:'e',name:'Gehalt',betrag:100}],ausgaben:[],fertig:true});
 const daten=s=>norm({version:2,konfig:true,vorlage:inst(null,null,null,s),renten:{},regeln:[{id:'r',typ:'spar',name:'Plan',betrag:25,start:'2025-01',ende:null,depot:'d'}],monate:{'2025-01':mon(100,null,null),'2025-02':mon(150,null,null),'2025-03':mon(120,60,null)}});
 const offen=()=>[...document.querySelectorAll('#of b')].map(b=>b.textContent),auf=k=>{ym=k;D=draftFor(k);DIRTY=false;OPENM=k;tab='erfassen';render()};
 // ohne Startmonat wie bisher
 S=daten(0);auf('2025-02');ok('ohne',[offen(),calc(S.monate)[2].unk],[['Tagesgeld','Depot'],true]);
 S=daten(1);ok('norm',JSON.stringify(norm(JSON.parse(JSON.stringify(S))).vorlage),JSON.stringify(S.vorlage));ok('Monate ohne Start',/start/.test(JSON.stringify(S.monate)),false);
 // Depot: der spätere Startmonat (Institut) gilt
 ok('starts',[...starts()],[['t','2025-03'],['c','2025-04'],['d','2025-04']]);
 auf('2025-02');ok('nichts offen',offen(),[]);ok('Banken',[...document.querySelectorAll('.bk')].map(d=>[d.open,d.querySelector('.bg').textContent]),[[false,'fertig']]);
 ok('Hinweis',/noch nicht vorhanden: Musterbank · Tagesgeld \(ab März 2025\), Musterbroker \(ab Apr/.test($('#v').textContent.replace(/Mär /,'März ')),true);
 // erster Stand im Startmonat: Das Konto war vorher leer, der Verbrauch ist bekannt
 const c=calc(S.monate)[2];ok('Verbrauch',[c.unk,c.aus],[false,70]);
 auf('2025-04');ok('ab dem Start',[offen(),D.institute[1].depots[0].ein],[['Einnahmen','Giro','Tagesgeld','Depot'],25]);
 delete S.monate['2025-03'];auf('2025-03');ok('kein Sparplan vor dem Start',D.institute[1].depots[0].ein,null);
 // eingetragene Werte vor dem Start bleiben sichtbar
 S.monate['2025-02'].institute[1].depots[0].wert=500;auf('2025-02');ok('mit Wert',[document.querySelectorAll('.bk').length,calc(S.monate)[1].dw],[2,500]);
 // Strukturänderung im neuesten Monat behält die Startmonate
 auf('2025-02');SD=true;saveMonth();ok('Vorlage',[...starts()],[['t','2025-03'],['c','2025-04'],['d','2025-04']]);
 // Einstellen und leeren
 tab='einst';SUBS.einst='konten';render();const f=q=>document.querySelector(`[data-vs="${q}"]`),set=(q,v)=>{f(q).value=v;f(q).dispatchEvent(new Event('change',{bubbles:true}))};
 ok('Felder',['0||i','0|0|k','0|1|k','1||i','1|0|d'].map(q=>f(q).value),['','','2025-03','2025-04','2025-02']);
 set('1||i','');set('0|0|k','2025-01');ok('geändert',[...starts()],[['k','2025-01'],['t','2025-03'],['d','2025-02']]);
 ok('gespeichert',norm(JSON.parse(localStorage.getItem('fin2'))).vorlage[0].konten[0].start,'2025-01');
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
