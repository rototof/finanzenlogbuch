// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen (leerer Browser). Hell oder dunkel: Standard ist das System, eine Auswahl gilt sofort und nach dem Neuladen. Die Seite lädt sich dafür selbst neu.
setTimeout(async function(){const R=JSON.parse(sessionStorage.getItem('tR')||'{}'),n=+(sessionStorage.getItem('tN')||0),ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]},w=t=>new Promise(r=>setTimeout(r,t));
 const neu=async()=>{await w(400);sessionStorage.setItem('tR',JSON.stringify(R));sessionStorage.setItem('tN',n+1);location.reload()},K=q=>{const b=$(q);if(!b)throw Error('fehlt: '+q);b.click()};
 const sys=()=>matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',ist=()=>[document.documentElement.dataset.theme||'',getComputedStyle(document.documentElement).colorScheme,getComputedStyle(document.body).backgroundColor],F={light:'rgb(243, 245, 247)',dark:'rgb(16, 23, 29)'},soll=t=>[t,t||sys(),F[t||sys()]],an=()=>[...document.querySelectorAll('[data-a=th][aria-pressed=true]')].map(b=>b.textContent);
 try{
 if(n===0){
  ok('Standard',ist(),soll(''));K('#nav [data-tab=einst]');K('.st [data-sub=ansicht]');ok('Adresse',location.hash,'#einstellungen-ansicht');ok('gewählt',an(),['System']);
  K('[data-a=th][data-k=light]');ok('hell',[ist(),an()],[soll('light'),['Hell']]);K('[data-a=th][data-k=dark]');ok('dunkel',[ist(),an()],[soll('dark'),['Dunkel']]);
  ok('nicht in der Konfiguration',JSON.stringify(S).includes('dark'),false);return neu()}
 if(n===1){
  ok('nach Neuladen',[ist(),an()],[soll('dark'),['Dunkel']]);K('[data-a=th][data-k=""]');ok('zurück',[ist(),an(),localStorage.getItem('fin2th')],[soll(''),['System'],null]);
  localStorage.setItem('fin2th','quatsch');return neu()}
 ok('Unsinn',[ist(),an()],[soll(''),['System']]);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
