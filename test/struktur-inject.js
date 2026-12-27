// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Navigation, Jahresleiste, Banken und Übersicht.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const K=q=>{const b=$(q);if(!b)throw Error('fehlt: '+q);b.click()},w=()=>new Promise(r=>setTimeout(r,60));
 // leer: jede Seite und Unterseite lässt sich anzeigen
 const alle=n=>{for(const t in V){tab=t;for(const[u]of ST[t]||[['']]){if(u)SUBS[t]=u;render();if(!$('#v h1')||/undefined|NaN/.test($('#v').textContent))R[n+' '+t+' '+u]=$('#v').textContent.slice(0,200)}}};
 S=norm({version:2,monate:{},renten:{}});ym=defMonth();D=draftFor(ym);alle('leer');
 const inst=(a,b)=>[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro',wert:a}],depots:[]},{id:'c',name:'Musterbroker',color:'#0e6e6e',konten:[],depots:[{id:'d',name:'Depot',wert:b,ein:null,aus:null}]}];
 const mon=(a,b,aus,fertig)=>({institute:inst(a,b),einnahmen:[{id:'e',name:'Gehalt',betrag:100}],ausgaben:aus?[{id:'a',name:'Miete',betrag:aus}]:[],fertig});
 const y=new Date().getFullYear()-1,k=m=>y+'-'+String(m).padStart(2,'0');
 S=norm({version:2,konfig:true,vorlage:inst(null,null),renten:{},monate:{[k(1)]:mon(100,1000,0,true),[k(2)]:mon(150,1010,30,true),[k(3)]:mon(200,1020,900,true),[k(5)]:mon(260,1030,10,false)}});
 ym=k(5);D=draftFor(ym);DIRTY=false;alle('Daten');
 // Status je Monat steht im Tooltip, die Leiste bleibt einzeilig
 tab='erfassen';render();const T=[...document.querySelectorAll('.ys button')];
 ok('Kacheln',T.length,12);ok('Status',[1,2,3,4].map(i=>T[i].title.split(' · ')[1].split(':')[0]),['erfasst','erfasst, bitte prüfen','fehlt','angefangen']);
 ok('eine Zeile',new Set(T.map(b=>b.offsetTop)).size,1);
 K('[data-a=yr][data-n="1"]');ok('Jahr',[$('.yn span').textContent,ym],[String(y+1),k(5)]);
 // Pfeile blättern Monate, auch über den Jahreswechsel, die Jahresleiste folgt
 K('[data-a=gm][data-n="-1"]');ok('zurück',[ym,$('.yn span').textContent,document.activeElement.dataset.n],[k(4),String(y),'-1']);goMonth(k(12));K('[data-a=gm][data-n="1"]');ok('Jahreswechsel',[ym,$('.yn span').textContent,$('.mh h2').textContent],[(y+1)+'-01',String(y+1),mLong((y+1)+'-01')]);
 DIRTY=true;K('[data-a=gm][data-n="-1"]');ok('Rückfrage beim Blättern',[ym,JMP],[(y+1)+'-01',k(12)]);K('[data-a=goc]');DIRTY=false;goMonth(k(5));
 // Einnahmen und Ausgaben vor den Banken, offen ist nur, was noch einen Wert braucht
 ym=k(4);D=draftFor(ym);D.institute[0].konten[0].wert=5;MY=null;render();
 ok('Reihenfolge',!!($('.ea').compareDocumentPosition($('.bk'))&Node.DOCUMENT_POSITION_FOLLOWING),true);
 ok('Banken',[...document.querySelectorAll('.bk')].map(d=>[d.open,d.querySelector('.bg').textContent]),[[false,'fertig'],[true,'geschätzt']]);
 // zugeklappt stehen alle Einzelwerte in der Zeile, Namen nie in der Institutsfarbe
 const bw=document.querySelector('.bk .bw');ok('Einzelwerte',[/Giro\s5,00/.test(bw.textContent),getComputedStyle(bw).display,getComputedStyle(document.querySelector('.bk[open] .bw')).display],[true,'flex','none']);
 S.farben.b='#ffffff';render();ok('weiße Bank',[getComputedStyle($('.bk .nt')).color===getComputedStyle(document.body).color,$('.bk .fp').style.background],[true,'rgb(255, 255, 255)']);
 // zugeklappt bleibt zugeklappt, auch nach dem Neuzeichnen
 K('.bk[open] summary');await w();render();ok('zugeklappt',document.querySelectorAll('.bk')[1].open,false);
 ok('Offen',[...document.querySelectorAll('#of b')].map(b=>b.textContent),['Einnahmen','Depot']);
 K('#of [data-t=d]');ok('Sprung',[document.activeElement.dataset.f,document.activeElement.dataset.t],['wert','d']);
 const g=$('#v input[data-t=k][data-f=wert]');g.value='';g.dispatchEvent(new Event('input',{bubbles:true}));ok('live',$('.bk .bg').textContent,'Stand fehlt');
 // ungespeicherte Eingaben: Rückfrage statt Verwerfen
 K(`.ys [data-m="${k(1)}"]`);ok('Rückfrage',[ym,JMP],[k(4),k(1)]);K('[data-a=gov]');ok('verworfen',[ym,!!$('#stat')],[k(1),true]);
 K('[data-a=om]');ok('bearbeiten',[!!$('.ea'),!!$('#stat')],[true,false]);K('[data-a=om]');ok('Ergebnis',!!$('#stat'),true);
 // Abschließen zeigt das Ergebnis
 goMonth(k(5));ok('kein Diagramm im Formular',!!$('#pie'),false);K('[data-a=fm]');ok('abgeschlossen',[S.monate[k(5)].fertig,!!$('#stat'),!!$('#pie svg')],[true,true,true]);
 // Übersicht verweist auf den verdächtigen Monat
 K('#nav [data-tab=start]');K(`.rw[data-m="${k(3)}"]`);ok('Sprung aus der Übersicht',[tab,ym],['erfassen',k(3)]);
 K('#nav [data-tab=auswertung]');K('[data-sub=labels]');ok('Reiter',[$('.st [aria-selected=true]').textContent,$('#nav [aria-current]').dataset.tab],['Labels','auswertung']);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
