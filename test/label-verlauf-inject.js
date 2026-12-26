// Wie example-inject.js einfügen. Klick auf ein Label zeigt seinen Verlauf, unter Labels und unter „Wofür“.
setTimeout(function(){const err=[],ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))err.push(n+': '+JSON.stringify(a)+' statt '+JSON.stringify(b))};try{
 const cur=nowKey();S.monate={};for(let i=20;i>=0;i--){if(i===5)continue;S.monate[mKey(cur,-i)]={institute:[{id:'b',name:'Musterbank',color:'#335577',konten:[{id:'g',name:'Giro',wert:1000}],depots:[]}],einnahmen:[{id:'e',name:'Gehalt',betrag:2000}],ausgaben:[{id:'m',name:'Miete',betrag:800},...(i===18?[{id:'x',name:'<b>Möbel</b>',betrag:300},{id:'y',name:'<b>möbel</b>',betrag:60}]:[])],importe:[],fertig:i>0}}
 delete S.monate[cur].ausgaben[0];S.monate[cur].ausgaben=[];
 tab='auswertung';SUBS.auswertung='labels';render();
 const b=t=>[...document.querySelectorAll('.lbt')].find(x=>x.textContent===t),klick=t=>b(t).click(),ch=()=>CH[document.querySelector('.lbv .ch').dataset.ch];
 ok('anfangs zu',document.querySelectorAll('.lbv').length,0);klick('Miete');
 ok('offen',[document.querySelectorAll('.lbv').length,b('Miete').getAttribute('aria-expanded'),document.activeElement===b('Miete')],[1,'true',true]);
 let c=ch();ok('Achse',[c.x[0],c.x[c.x.length-1],c.x.length],[mKey(cur,-20),cur,21]);
 ok('Säulen',[c.bars[0].v[0],c.bars[0].v[15],c.bars[0].v[20]],[800,null,0]);
 ok('Schnitt',[c.lines[0].v[10],c.lines[0].v[11],c.lines[0].v[19],c.lines[0].v[20]],[null,800,800,null]);ok('Hinweise',[c.zus[15],c.zus[20],c.zus[19]],['nicht erfasst','noch offen','']);
 klick('<b>Möbel</b>');ok('nur eins offen',document.querySelectorAll('.lbv').length,1);c=ch();ok('zusammengefasst',[c.x[0],c.bars[0].v[0],c.bars[0].v[1]],[mKey(cur,-18),360,0]);ok('Text maskiert',!!document.querySelector('.lbv b, .lbt b'),false);
 klick('Gehalt');ok('Einnahme',ch().bars[0].v[0],2000);klick('Gehalt');ok('wieder zu',document.querySelectorAll('.lbv').length,0);
 SUBS.auswertung='aus';AZ=12;render();klick('Miete');ok('Wofür',[document.querySelectorAll('.lbv').length,ch().bars[0].v[0]],[1,800]);ok('Nicht zugeordnet nicht anklickbar',!!b('Nicht zugeordnet'),false);
 document.title=err.length?'ERR '+err.join(' | '):'OK';
}catch(e){document.title='ERR '+e.message}},300);
