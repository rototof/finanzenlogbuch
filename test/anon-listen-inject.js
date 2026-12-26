// Einfügen wie anon-inject.js. Listen der Anonymisierung: Speicherung, eigene Datei, Abgleich mit dem Sicherungsordner.
setTimeout(async function(){const R={},ok=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))R[n]=[a,b]};try{
 const N='finanzlogbuch-anonymisierung.json',files={},dir={getFileHandle:async(n,o)=>{if(!(n in files)&&!(o&&o.create)){const e=Error();e.name='NotFoundError';throw e}return{getFile:async()=>({text:async()=>files[n]}),createWritable:async()=>({write:async t=>{files[n]=t},close:async()=>{}})}},getDirectoryHandle:async()=>dir};
 const file=o=>{files[N]=JSON.stringify({version:1,kind:'anonymisierung',...o})},st=()=>{const a=aGet();return[a.vornamen,a.begriffe]},da=()=>{const o=JSON.parse(files[N]);return[o.vornamen,o.begriffe]},leer=()=>{localStorage.removeItem('fin2an');localStorage.removeItem('fin2anon');delete files[N]};
 FSH=dir;FSP='granted';
 leer();ok('leer',[st(),anon('Miete Erika Zwackelmann',[])],[[[],[]],'Miete Erika Zwackelmann']);
 await aFolder();ok('keine leere Datei',N in files,false);
 // Bisherige Begriffe aus dem Browser und Vornamen aus der Datei
 localStorage.setItem('fin2anon','Alt\nMusterweg');file({ts:5,vornamen:['erika','a.*b'],begriffe:['Neu']});await fsCheck();
 ok('zusammen',[st(),da(),localStorage.getItem('fin2anon')],[[['Erika'],['Neu','Alt','Musterweg']],[['Erika'],['Neu','Alt','Musterweg']],null]);
 ok('wirkt',anon('Miete Erika Zwackelmann',[]),'Miete [NAME 1]');
 // Neuerer Stand gilt, auch beim Löschen eines Begriffs
 aSet(aNorm({ts:Date.now()+10,vornamen:['Paul'],begriffe:[]}));await fsSave();ok('Browser neuer',da(),[['Paul'],[]]);
 file({ts:Date.now()+1e6,vornamen:['Paul','Erika'],begriffe:['X1']});await aFolder();ok('Datei neuer',st(),[['Paul','Erika'],['X1']]);
 file({ts:aGet().ts,vornamen:['Paul'],begriffe:['X2']});await aFolder();ok('von Hand',st(),[['Paul'],['X2']]);
 files[N]='kaputt';let e='';try{await aFolder()}catch(x){e=x.message}ok('kaputt',[/nicht lesbar/.test(e),files[N],st()],[true,'kaputt',[['Paul'],['X2']]]);
 // Nicht in den anderen Dateien
 ok('getrennt',/X2|Paul/.test(secText('d')+secText('k')),false);
 // Bedienung
 delete files[N];tab='einst';SUBS.einst='anon';render();$('#qa').value='Begriff Eins\nZwei';$('#qv').value='Erika, Paul Hans-Peter';$('[data-a=qa]').click();await new Promise(r=>setTimeout(r,300));
 ok('Eingabe',st(),[['Erika','Paul','Hans-Peter'],['Begriff Eins','Zwei']]);
 tab='import';SUBS.import='pdf';render();ok('ohne Hinweis',!!$('[data-sub=anon].tb'),false);leer();render();ok('Hinweis',!!$('[data-sub=anon].tb'),true);
 document.title=Object.keys(R).length?'FEHLER '+JSON.stringify(R):'OK'}catch(x){document.title='ERR '+x.stack+JSON.stringify(R)}},300);
