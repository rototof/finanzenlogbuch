// Vor das letzte schließende script-Tag einer Kopie von index.html einfügen. Jedes Feld hat eine Erklärung, jeder Schlüssel einen Text.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const used=new Set(),F=(id,x)=>({id,ziel:'ausgabe',depot:'',tag:'',suche:'Text',zeile:0,pos:1,agg:'erste',vz:'abs',mod:'',add:'',js:'',...x});
 const felder=p=>[F(p+1),F(p+2,{ziel:'wert',depot:'d'}),F(p+3,{ziel:'stand',depot:'k'}),F(p+4,{ziel:'ein',depot:'d',mod:'js',js:'return 1'})];
 const art=(id,x)=>({id,name:id,erk:id,typ:'pdf',mehr:false,dcol:0,monat:'',felder:felder(id),...x});
 const inst=w=>({id:'b',name:'Bank',color:'#112233',konten:[{id:'k',name:'Giro',wert:w}],depots:[{id:'d',name:'Depot',wert:w,ein:null,aus:null}]});
 S=norm({version:2,konfig:true,vorlage:[inst(null)],renten:{},monate:{'2025-01':{institute:[inst(100)],einnahmen:[],ausgaben:[]},'2025-02':{institute:[inst(120)],einnahmen:[{id:'e',name:'Gehalt',betrag:50}],ausgaben:[{id:'a',name:'Miete',betrag:10}]}},
  regeln:['ein','aus','spar'].map(t=>({id:t,typ:t,name:t,betrag:1,start:'2025-01',ende:null,feld:'',depot:'d'})),pdfi:{b:{erk:'Bank',arten:[art('A'),art('B',{mehr:true}),art('C',{typ:'csv'})]}}});
 S.pdfi.b.arten.forEach(a=>{PFO.add('a:'+a.id);a.felder.forEach(f=>PFO.add('c:'+f.id))});
 const seite=(n,t,sub,ed)=>{tab=t;if(sub)SUBS[t]=sub;ED=ed||null;render();
  document.querySelectorAll('#v [data-h]').forEach(x=>{used.add(x.dataset.h);if(!HILF[x.dataset.h])R[n+' kein Text']=x.dataset.h;else if(!tipHtml(x))R[n+' leer']=x.dataset.h});
  document.querySelectorAll('#v input,#v select,#v textarea').forEach(x=>{if(!x.closest('[data-h]')||!x.getAttribute('aria-description'))R[n+' ohne Erklärung']=x.outerHTML.slice(0,120)});
  document.querySelectorAll('#v label[data-h]').forEach(l=>{if(!l.control||!/INPUT|SELECT|TEXTAREA/.test(l.control.tagName))R[n+' Label']=l.textContent.slice(0,60)})};
 ym='2025-02';D=draftFor(ym);seite('Monat','erfassen');
 for(const e of['i0','k0-0','d0-0'])seite('Monat '+e,'erfassen',null,e);
 ym='2025-03';D=draftFor(ym);seite('neu','erfassen');
 // Schätzung und Erklärung stehen im selben Tooltip, sobald ein Wert eingetragen ist nur noch die Erklärung
 const w=()=>$('[data-est]'),tip=()=>tipHtml(w().closest('label'));
 ok('geschätzt',[/Geschätzt/.test(tip()),/Verrechnungskonto/.test(tip()),/Geschätzt/.test(w().getAttribute('aria-description')),w().title],[true,true,true,'']);
 w().value='130';w().dispatchEvent(new Event('input',{bubbles:true}));ok('eingetragen',[/Geschätzt/.test(tip()),/Geschätzt/.test(w().getAttribute('aria-description'))],[false,false]);
 for(const t in ST)for(const[s]of ST[t])seite(t+' '+s,t,s);seite('Übersicht','start');seite('Mehr','mehr');seite('Label','auswertung','labels','lbegehalt');
 for(const e of['vi0','vk0-0','vd0-0'])seite('Konten '+e,'einst','konten',e);
 // Unter den Feldern der Dokumentarten stehen keine Fließtexte mehr
 tab='einst';SUBS.einst='masken';ED=null;render();ok('Fließtext',document.querySelectorAll('.ca p.m').length,0);
 // Klick auf das Fragezeichen zeigt den Text und aktiviert das Feld nicht
 const q=$('.ca label .qi'),c=q.closest('label').control;q.click();ok('Klick',[$('#tip').hidden,document.activeElement===c],[false,false]);
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));ok('Esc',$('#tip').hidden,true);
 c.focus();c.dispatchEvent(new KeyboardEvent('keydown',{key:'F1',bubbles:true}));ok('F1',$('#tip').hidden,false);
 ok('unbenutzt',Object.keys(HILF).filter(k=>!used.has(k)),['pu','xtext','js.je'].filter(k=>!used.has(k)));
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
