// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Mehrere Monate auswählen und gemeinsam bearbeiten.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const inst=(g,d,ein,ohne)=>[{id:'b',name:'Musterbank',color:'#112233',konten:[{id:'k',name:'Giro',wert:g}],depots:ohne?[]:[{id:'d',name:'Depot',wert:d,ein,aus:null}]}],P=(n,b,i)=>({id:i||n+b,name:n,betrag:b});
 const daten=()=>{S=norm({version:2,konfig:true,vorlage:inst(null,null,null),renten:{},regeln:[],monate:{
  '2025-01':{institute:inst(100,500,5),einnahmen:[P('Gehalt',10)],ausgaben:[P('Miete',1),P('Geschenk',2),P('Geschenk',3)],fertig:true},
  '2025-02':{institute:inst(200,600,6),einnahmen:[P('Gehalt',20)],ausgaben:[P('miete',4),P('Geschenk',5),P('Geschenk',6),P('Strom',7)],fertig:true},
  '2025-03':{institute:inst(300,null,null,1),einnahmen:[],ausgaben:[],fertig:false},
  '2025-05':{institute:inst(400,700,7),einnahmen:[],ausgaben:[P('Miete',9)],fertig:true}}});ym='2025-01';D=draftFor(ym);DIRTY=false;MS=null;OPENM=null;tab='erfassen';render()};
 const K=(q,o={})=>{const b=typeof q==='string'?$(q):q;if(!b)throw Error('fehlt: '+q);b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,...o}))},M=(k,o)=>K(`.ys [data-m="${k}"]`,o);
 const set=(q,v)=>{const e=typeof q==='string'?$(q):q;if(!e)throw Error('fehlt: '+q);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
 const post=(k,F='ausgaben')=>S.monate[k][F].map(x=>x.name+x.betrag),alt=()=>JSON.stringify(S.monate);
 // Auswahl: Strg einzeln, Umschalt als Bereich, ohne Taste wieder ein Monat
 daten();const v0=alt();M('2025-03',{ctrlKey:true});ok('Strg',msSel(),['2025-01','2025-03']);ok('markiert',document.querySelectorAll('.ys .on').length,2);
 M('2025-03',{ctrlKey:true});ok('wieder ab',[msSel(),!!$('#stat')],[[],true]);
 M('2025-05',{shiftKey:true});ok('Bereich',msSel(),['2025-01','2025-02','2025-03','2025-04','2025-05']);
 M('2025-02',{metaKey:true});ok('Bereich ohne einen',msSel().length,4);
 M('2025-02');ok('einfacher Klick',[ym,msSel(),DIRTY],['2025-02',[],false]);ok('nichts gespeichert',alt(),v0);
 // nur geänderte Felder, auch in fehlenden Monaten und wo das Depot noch fehlt; abgeschlossen bleibt abgeschlossen
 daten();M('2025-04',{shiftKey:true});ok('verschieden',[$('[data-t=k][data-f=wert]').classList.contains('mx')],[true]);
 set('[data-t=d][data-f=ein]','25');ok('Liste',/Depot · Depot-Eingänge: 25,00/.test($('#msc').textContent),true);ok('erst beim Speichern',num(S.monate['2025-02'].institute[0].depots[0].ein),6);
 K('#sv');const D1=k=>{const x=S.monate[k].institute[0].depots[0];return[S.monate[k].institute[0].konten[0].wert,x.wert,x.ein,!!S.monate[k].fertig]};
 ok('gesetzt',['2025-01','2025-02','2025-03','2025-04','2025-05'].map(k=>S.monate[k]&&D1(k)),[[100,500,25,true],[200,600,25,true],[300,null,25,false],[null,null,25,false],[400,700,7,true]]);
 ok('Meldung',[$('#msg').textContent,msSel().length,DIRTY,MS.c.size],['In 4 Monaten gespeichert.',4,false,0]);
 // Posten über das Label: ändern, umbenennen, entfernen, neu; zwei gleiche der Reihe nach
 daten();M('2025-03',{shiftKey:true});const A=(f,j)=>document.querySelector(`[data-f=${f}][data-j="${j}"]`);
 set(A('ab',0),'50');set(A('ab',2),'33');set(A('an',1),'Feier');K('[data-a=er][data-j="0"]');K('[data-a=an]');set(A('an',3),'Urlaub');set(A('ab',3),'80');K('#sv');
 ok('Januar',[post('2025-01'),post('2025-01','einnahmen')],[['Miete50','Feier2','Geschenk33','Urlaub80'],[]]);
 ok('Februar',[post('2025-02'),post('2025-02','einnahmen')],[['miete50','Feier5','Geschenk33','Strom7','Urlaub80'],[]]);
 ok('März',post('2025-03'),['Miete50','Geschenk33','Urlaub80']);ok('Mai unberührt',post('2025-05'),['Miete9']);
 // zweites Speichern setzt nur Neues
 S.monate['2025-02'].ausgaben[0].betrag=1;set(A('ab',3),'81');K('#sv');ok('zweites Speichern',post('2025-02'),['miete1','Feier5','Geschenk33','Strom7','Urlaub81']);
 // Eingaben vor der Auswahl gelten nur für den offenen Monat
 daten();OPENM=ym;render();set('[data-t=k][data-f=wert]','111');M('2025-02',{ctrlKey:true});set('[data-t=d][data-f=wert]','999');K('#sv');
 ok('vorher',['2025-01','2025-02'].map(k=>D1(k).slice(0,2)),[[111,999],[200,999]]);
 // Rückfrage beim Wechseln: speichern gilt für alle, verwerfen für keinen
 set('[data-t=k][data-f=wert]','7');M('2025-05');ok('Rückfrage',/2 Monate/.test($('#jb').textContent),true);K('[data-a=gov]');ok('verworfen',[D1('2025-01')[0],D1('2025-02')[0],ym],[111,200,'2025-05']);
 M('2025-02',{ctrlKey:true});set('[data-t=k][data-f=wert]','8');M('2025-01');K('[data-a=gos]');ok('gespeichert',[D1('2025-05')[0],D1('2025-02')[0],D1('2025-01')[0],ym],[8,8,111,'2025-01']);
 // fester Anteil und Importe je Monat
 daten();const I=k=>{S.monate[k].importe=[{name:k,inst:'',art:'',werte:[{depot:'d',ziel:'ein',v:k==='2025-01'?1:2}]}];S.monate[k].institute[0].depots[0].fest=4};I('2025-01');I('2025-02');D=draftFor(ym);M('2025-02',{ctrlKey:true});set('[data-t=d][data-f=ein]','10');K('#sv');
 ok('fest',['2025-01','2025-02'].map(k=>S.monate[k].institute[0].depots[0].fest),[9,8]);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
