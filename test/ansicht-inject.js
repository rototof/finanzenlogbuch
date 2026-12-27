// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen (leerer Browser). Neuladen behält Seite, Monat, Scrollposition und Aufgeklapptes. Die Seite lädt sich dafür selbst neu.
setTimeout(async function(){const R=JSON.parse(sessionStorage.getItem('tR')||'{}'),n=+(sessionStorage.getItem('tN')||0),ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]},w=t=>new Promise(r=>setTimeout(r,t));
 const neu=async()=>{await w(400);sessionStorage.setItem('tR',JSON.stringify(R));sessionStorage.setItem('tN',n+1);location.reload()},K=q=>{const b=$(q);if(!b)throw Error('fehlt: '+q);b.click()},auf=()=>[...document.querySelectorAll('.bk')].map(d=>d.open);
 try{
 if(n===0){
  const I=[1,2,3,4].map(i=>({id:'b'+i,name:'Bank '+i,color:'#112233',konten:[{id:'k'+i,name:'Giro',wert:100*i}],depots:[]})),m=f=>({institute:JSON.parse(JSON.stringify(I)),einnahmen:[{id:'e',name:'Gehalt',betrag:100}],ausgaben:[{id:'a',name:'Miete',betrag:50}],fertig:f});
  S=norm({version:2,konfig:true,vorlage:I,renten:{},monate:{'2025-01':m(true),'2025-02':m(true),'2025-03':m(false)}});persist();
  goMonth('2025-02');ok('Adresse',location.hash,'#monate-2025-02');K('[data-a=om]');document.querySelectorAll('.bk')[1].open=true;document.querySelectorAll('.bk')[3].open=true;await w(50);scrollTo(0,300);await w(50);sessionStorage.setItem('tY',scrollY);return neu()}
 if(n===1){
  ok('Monat',[tab,ym,!!$('.ea')],['erfassen','2025-02',true]);ok('Banken',auf(),[false,true,false,true]);ok('gescrollt',[Math.abs(scrollY-sessionStorage.getItem('tY'))<=2,scrollY>100],[true,true]); // bis 2 px: Scroll-Verankerung des Browsers
  K('#nav [data-tab=auswertung]');K('[data-sub=aus]');K('[data-a=az][data-n="12"]');K('.lbt');ok('Adresse 2',location.hash,'#auswertung-aus');return neu()}
 if(n===2){
  ok('Auswertung',[tab,SUBS.auswertung,AZ,!!$('.lbt[aria-expanded=true]')],['auswertung','aus',12,true]);
  // von Hand geänderte Adresse, Unsinn bleibt ohne Folgen
  location.hash='#einstellungen-regeln';await w(50);ok('von Hand',[tab,SUBS.einst],['einst','regeln']);location.hash='#quatsch-1';await w(50);ok('Unsinn',[tab,location.hash],['einst','#einstellungen-regeln']);
  location.hash='#monate-2025-01';await w(50);ok('Monat von Hand',ym,'2025-01');return neu()}
 ok('zuletzt',[tab,ym],['erfassen','2025-01']);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
