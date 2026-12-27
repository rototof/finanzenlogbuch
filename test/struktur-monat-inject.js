// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Institute, Konten und Depots werden nur in den Einstellungen bearbeitet.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const K=q=>{const b=$(q);if(!b)throw Error('fehlt: '+q);b.click()},gib=(q,v)=>{const f=$(q);if(!f)throw Error('fehlt: '+q);f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}))};
 const konten=()=>{K('#nav [data-tab=einst]');K('.st [data-sub=konten]')},monat=()=>K('#nav [data-tab=erfassen]'),namen=()=>D.institute.map(i=>[i.name,...i.konten.concat(i.depots).map(x=>x.name)]);
 // ohne Struktur führt ein Verweis in die Einstellungen
 S=norm({version:2,monate:{},renten:{}});ym='2025-02';D=draftFor(ym);DIRTY=false;tab='erfassen';render();
 ok('leer',/noch keine Banken/.test($('#v').textContent),true);K('#v [data-tab=einst][data-sub=konten]');ok('Verweis',[tab,SUBS.einst],['einst','konten']);
 const V=[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro'},{id:'t',name:'Tagesgeld'}],depots:[]},{id:'c',name:'Musterbroker',color:'#0e6e6e',konten:[],depots:[{id:'d',name:'Depot'},{id:'e',name:'Altdepot'}]}];
 const alt=JSON.parse(JSON.stringify(V));alt[0].konten[0].wert=100;
 S=norm({version:2,konfig:true,vorlage:V,renten:{},regeln:[{id:'r',typ:'spar',name:'Sparplan',betrag:25,start:'2025-01',depot:'d'},{id:'q',typ:'spar',name:'Sparplan 2',betrag:10,start:'2025-01',depot:'e'}],monate:{'2025-01':{institute:alt,einnahmen:[],ausgaben:[]}}});
 // im Monat gibt es keine Bearbeitung der Struktur, auch nicht im gespeicherten
 for(const m of['2025-01','2025-02']){goMonth(m,1);ok('Felder '+m,document.querySelectorAll('.bk input').length,8);ok('sauber '+m,document.querySelectorAll('.bk .pen,.bk .rm,.bk details,#v .nm,#v .sw').length,0)}
 // angefangener, nicht gespeicherter Monat: Änderungen aus den Einstellungen kommen an, Eingaben bleiben
 gib('.bk input[data-t=k][data-j="0"]','250');gib('.bk input[data-t=k][data-j="1"]','7');ok('angefangen',DIRTY,true);
 konten();K('[data-a=vak][data-i="0"]');gib('[data-vn="0|2|k"]','Festgeld');K('[data-a=ed][data-k="vk0-0"]');gib('[data-vn="0|0|k"]','Girokonto');
 K('[data-q="vrk|0|1"]');K('[data-a=vrk][data-j="1"]');K('[data-q="vrd|1|1"]');K('[data-a=vrd][data-j="1"]');monat();
 ok('angeglichen',namen(),[['Musterbank','Girokonto','Festgeld','Tagesgeld'],['Musterbroker','Depot']]);
 ok('Werte',[D.institute[0].konten.map(x=>x.wert),D.institute[1].depots[0].ein,DIRTY],[[250,null,7],25,true]);
 gib('.bk input[data-t=k][data-j="1"]','5');K('#sv');
 ok('gespeichert',S.monate['2025-02'].institute[0].konten.map(x=>x.wert),[250,5,7]);
 // Speichern ändert die Vorlage nicht, gespeicherte Monate behalten ihre Struktur
 ok('Vorlage',S.vorlage[0].konten.map(x=>x.name),['Girokonto','Festgeld']);
 ok('Januar',S.monate['2025-01'].institute[0].konten.map(x=>x.name),['Giro','Tagesgeld']);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
