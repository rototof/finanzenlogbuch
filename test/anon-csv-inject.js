// Einfügen wie anon-inject.js. Prüft die Anonymisierung von CSV-Dateien mit erfundenen Angaben.
setTimeout(function(){try{
 const f=[],pr=(t,weg,bleibt)=>{const o=anon(t,['Zwirbel'],null,true),A=parseCsv(t),B=parseCsv(o);
  weg.forEach(x=>{if(o.includes(x))f.push('noch da: '+x)});bleibt.forEach(x=>{if(!o.includes(x))f.push('fehlt: '+x)});
  if(A.sep!==B.sep||A.rows.length!==B.rows.length||A.rows.some((r,i)=>r.length!==B.rows[i].length))f.push('Aufbau geändert');window.OUT=(window.OUT||'')+o+'\n\n'};
 pr(`Kontoinhaber;Theobald Quastenflosser
Kontonummer;4711223

Buchungstag;Auftraggeber/Empfänger;IBAN;Kundenreferenz;Verwendungszweck;Betrag;Saldo
01.02.2024;Kunigunde Flick;DE89370400440532013000;AB-123456;"Miete Kunigunde Flick; Februar";-850,00;12.345,67
02.02.2024;Beispiel Handels GmbH;;;Einkauf 4711223;-12,50;12.333,17
03.02.2024;"QUASTENFLOSSER, THEOBALD";;;Sparen Frau Zwirbel;100000;112.333,17
`,['Theobald','Quastenflosser','QUASTENFLOSSER','Kunigunde','Flick','4711223','DE89','AB-123456','Zwirbel'],['Buchungstag;Auftraggeber/Empfänger;IBAN','-850,00;12.345,67','Beispiel Handels GmbH','"Miete ','; Februar"','02.02.2024','100000']);
 pr(`"datetime","type","name","symbol","shares","price","amount","counterparty_name","counterparty_iban"
"2024-05-01T09:15:22.123456Z","BUY","Vanguard FTSE All-World","IE00B3RBWM25","1.2345","101.23","-125.00","",""
"2024-05-02T00:00:00Z","CUSTOMER_INBOUND","","","","","500.00","Theobald Quastenflosser","AT611904300234573201"
`,['Theobald','Quastenflosser','AT61'],['"2024-05-01T09:15:22.123456Z","BUY","Vanguard FTSE All-World","IE00B3RBWM25","1.2345","101.23","-125.00","",""','"500.00"']);
 document.title=f.length?'ERR '+f.join(' | '):'OK';
}catch(e){document.title='ERR'+e.message}},300);
