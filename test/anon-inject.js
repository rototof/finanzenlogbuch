// Wie example-inject.js ans Ende des Skripts einer Kopie von index.html einfügen (diesen Kommentar ohne schließendes script-Tag lassen, es beendet sonst das Skript). Prüft anon() mit erfundenen Angaben.
setTimeout(function(){try{
 aSet(aNorm({ts:1,vornamen:['Paul','Erika']}));
 const t=anon(`Herrn    Depotnummer
Theobald Quastenflosser    7003456781
Lindenhain 7b    Kundennr. 123 456 789
12345 Musterstadt    Tel. 069 / 12345-678
IBAN: DE89 3704 0044 0532 0130 00  max.muster@example.com
Lastschrift Quastenflosser 12,50
Konto 1.234,56 EUR  12.345,67 EUR  50000 EUR  31.01.2024
Vanguard FTSE All-World IE00B3RBWM25  Stück 12,345
Paul Hartmann AG  Straßer
Miete Erika Zwackelmann`,['Strasser']);
 const weg=['Quastenflosser','Theobald','7003456781','123 456 789','Lindenhain','Musterstadt','12345-678','DE89','example.com','Straßer','Zwackelmann'],
  bleibt=['12,50','1.234,56','12.345,67','50000 EUR','31.01.2024','Vanguard FTSE All-World IE00B3RBWM25','12,345','Paul Hartmann AG'];
 const f=weg.filter(x=>t.includes(x)).concat(bleibt.filter(x=>!t.includes(x)));
 document.title=f.length?'ERR '+f.join(' | '):'OK';
}catch(e){document.title='ERR'+e.message}},300);
