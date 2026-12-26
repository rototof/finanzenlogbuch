// Wie example-inject.js einfügen. Prüft Nummern ohne Beschriftung, das Nachbessern gespeicherter Texte und bereinigte Dateinamen, nur mit erfundenen Angaben.
setTimeout(async function(){const err=[],ok=(b,t)=>{if(!b)err.push(t)};try{
 aSet(aNorm({ts:1,vornamen:['Erika']}));
 const roh=`Girokonto Nummer 7003456781
02.01.2024  Lastschrift VISA MUSTERMARKT  -12,50
02.01.2024  NR6900001234 MUSTERSTADT KAUFUMSATZ 01.01 153421
03.01.2024  Ueberweisung Finanzamt Musterstadt  -618,00
03.01.2024  StNr 12345 67890 verbleibende Steuer
Referenz: 12345/67890 EINK.SG0123456789012345
Mandat: ABCDE00020015392356
04.01.2024  Kfz-Steuer fuer XY AB 1234 fuer die Zeit vom 06.02.2024 bis zum 05.02.2025
05.01.2024  Erstattung MITGL.123456789 example
Kauf US0378331005 (DE0007164600) Kurs 1359,5840000 EUR 1.234,56
34GIRO7003456781_T
--- Seite 2 ---
34GKKA7003456781_T`;
 const weg=['7003456781','6900001234','12345 67890','12345/67890','0123456789012345','00020015392356','XY AB 1234','123456789'],
  bleibt=['US0378331005','DE0007164600','1359,5840000','1.234,56','-618,00','06.02.2024','verbleibende Steuer','--- Seite 2 ---','153421'];
 for(const[n,t]of [['anon',anon(roh,[])],['anonNach',anonNach(roh)]]){
  weg.forEach(x=>ok(!t.includes(x),n+' noch da: '+x));bleibt.forEach(x=>ok(t.includes(x),n+' fehlt: '+x));
  const f=[...t.matchAll(/34(?:GIRO|GKKA)(\[KONTO \d+\])_T/g)];ok(f.length===2&&f[0][1]===f[1][1],n+' Fußzeile');ok(t.includes('Girokonto Nummer '+(f[0]||[])[1]),n+' gleiche Nummer, gleicher Platzhalter');
  ok(anonNach(t)===t,n+' ändert sich beim zweiten Lauf')}
 ok(anonNach('[KONTO 3] 34GIRO7003456781_T')==='[KONTO 3] 34GIRO[KONTO 4]_T','zählt nicht weiter');
 const a='2024-01-31 Musterbank Girokonto_7003456781_Kontoauszug.pdf · 2024-01',b=fName(a);ok(!b.includes('7003456781')&&b.endsWith(' · 2024-01'),'fName '+b);ok(fName(b)===b,'fName zweimal');
 // gespeicherte Texte und Monate
 await qtx('readwrite',(x,y)=>{x.put({id:'ab12cd34',name:'alt_34GIRO7003456781_T.pdf',inst:'',art:'',aid:'',ts:1,n:1,e:[{m:'2024-01',h:'ab12cd34',w:[],miss:[]}]});y.put({id:'ab12cd34',t:roh})});
 QM.clear();await qInit();S.monate['2024-01']={institute:[],einnahmen:[],ausgaben:[],importe:[{name:a,inst:'',art:'',hash:'ffff0000',werte:[]},{name:'alt_34GIRO7003456781_T.pdf',inst:'',art:'',hash:'ab12cd34',werte:[]}],fertig:true};
 const vor=secText('d');await qNach();const t=(await qTexts(['ab12cd34']))[0];
 ok(!t.includes('7003456781'),'Text nicht nachgebessert');ok(QM.get('ab12cd34').av===QAV,'av');ok(!JSON.stringify([S,[...QM.values()]]).includes('7003456781'),'Nummer noch in Dateinamen');
 ok(secSame('d',vor),'bereinigte Dateinamen gelten als Abweichung');ok(findDup({name:a,hash:'ffff0000',res:null}),'Duplikat nicht erkannt');
 document.title=err.length?'ERR '+err.join(' | '):'OK';
}catch(e){document.title='ERR '+e.message}},300);
