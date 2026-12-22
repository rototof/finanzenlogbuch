# Finanzlogbuch

Persönliches Finanz-Tracking als **Single-File-HTML-App** (`index.html`, Vanilla JS, keine Build-Tools). Sprache der UI und der Kommunikation: **Deutsch**. Zahlenformat de-DE (`12.345,12`), alle Werte in €.

## Konzept
Einmal pro Monat werden Kontostände, Depotwerte, Depot-Eingänge/-Ausgänge und Einnahmen erfasst. Daraus wird abgeleitet:
- Ausgaben = Einnahmen + Depotertrag − Vermögensveränderung
- Depotertrag = Wertänderung − (Depot-Eingänge − Depot-Ausgänge)
- Sparquote, Depotrendite, Liquiditätspuffer, Renten-/FI-Planung
Dividenden werden als Depot-Ausgang gebucht (kein eigenes Feld). Statistik zeigt "Ertrag (Dividenden und Kursgewinne)" als eine Zahl.

## Daten
- Speicher: `localStorage['fin2']` = `JSON.stringify(S)`; `norm()` validiert beim Laden/Import (version 2); `persist()` speichert.
- Zwei getrennte JSON-Dateien mit je eigener Lösch-Option (mit Inline-Bestätigung):
  - **Inhaltsdaten** (`kind:"daten"`): `monate`, `renten`
  - **Konfiguration** (`kind:"konfig"`): `rente`-Annahmen, `regeln`, `pdfi`, `vorlage` (Institutsstruktur), `farben`, Flag `konfig`
- State `S`: `{version:2, rente, monate:{'YYYY-MM':{institute:[{id,name,color,konten:[{id,name,wert}],depots:[{id,name,wert,ein,aus}]}],einnahmen:[{id,name,betrag}],ausgaben:[{id,name,betrag}],importe:[{name,inst,art,hash,cfg,aid,werte:[{depot,ziel,v}|{tag,ziel,v}]}],fertig}}, renten:{jahr:{punkte,erwerbsminderung,regelalter,p0,p1,p2}}, regeln:[{id,typ:'ein'|'aus'|'spar',name,betrag,start,ende,feld,depot}], pdfi:{instId:{erk,arten:[{id,name,typ:'pdf'|'csv',mehr,erk,monat,dcol,felder:[{id,ziel,depot,tag,suche,zeile,pos,agg,vz,mod:''|'js',js}]}]}}, vorlage:[...], farben:{instId:'#rrggbb'}, konfig:bool}`
- Struktur: `S.vorlage` ist Quelle der Wahrheit, wenn `S.konfig===true`; gespeicherte Monate behalten Struktur-Snapshots (Historie). Neue Monate starten aus `blank(S.vorlage)`. Strukturänderungen im Monatsformular (`SD=true`) werden nur beim Speichern des neuesten Monats in `vorlage` übernommen (`syncFromMonth`).
- Import Inhaltsdaten: ohne Konfig → Rückfrage "Konfig ableiten?"; Konfig passt nicht → Optionen Namensabgleich / ohne Abgleich / neu ableiten (`importSec`, `impCard`, `commitContent`, `remapByNames`).

## Features (Stand)
- Monatserfassung: Institut-Karten (Konten, Depots), Einnahmen+Ausgaben-Karte mit Kuchendiagramm (inkl. automatischer "Sparen"-Scheibe, Zeile „Verbraucht (ohne Sparen)“ über „Gesamt“), Formeleingabe (`23+40`), Monatsnavigation mit Indikatorleiste (✓ erfasst, ◐ Daten ohne Markierung, ○ rot = fehlt, neutral = Zukunft), "als erfasst markieren" → Statistikansicht, Eingaben eingeklappt.
- Vorbefüllung aus Regeltransaktionen (grau dargestellt bis bearbeitet), Kontostände vom Vormonat (grau).
- Geschätzter Depotwert (`depEst`, `estTip`): fehlt der Gesamtwert, steht ein Vorschlag als `placeholder` im Feld (Tooltip „Geschätzt“), nicht gespeichert und nicht mitgerechnet. Zwischen zwei eingetragenen Werten wird die monatliche Rendite gesucht (Bisektion), die mit allen Bewegungen genau beim späteren Wert ankommt; gibt es keine, wird der Rest linear verteilt. Sonst ist die Basis der letzte eingetragene Gesamtwert plus alle Bewegungen seither, sonst alle Bewegungen, verzinst mit `S.rente.depotWert` % p. a. (Standard 7, einstellbar unter Daten, Konten).
- Depotgewinn (`depGewinn`, `gwHtml`): schreibgeschützt neben dem Gesamtwert, Gesamtwert − alle Eingänge + alle Ausgänge bis zum offenen Monat, Tooltip mit Prozent auf das netto eingezahlte Kapital. Bewegungen vor der ersten Erfassung fehlen; man kann sie als Eingang in einem frühen Monat nachtragen.
- Einnahmen und Ausgaben: beliebig viele Bezeichnung-Betrag-Paare (`postRows`). Bezeichnungen sind Tags: `tagList('e'|'a')` leitet die Vorschläge (`<datalist>`) aus allen bisherigen Verwendungen ab (Monate, Regeln, Importmasken), es gibt keine gespeicherte Tag-Liste und keine Vorgaben. `tagCanon` übernimmt die vorhandene Schreibweise. Das alte Format (`einnahmen` als Objekt mit festen Feldern) wandelt `norm()` um. Bei Regeln ist `feld` der Tag der Einnahme, leer = Bezeichnung (`ruleTag`).
- Labels-Tab (`vLabels`, `labelSums`): alle Labels (in der UI „Label“, im Code `tag`) mit Summe der letzten 12 Monate (bis zum neuesten gespeicherten Monat) und gesamt, getrennt nach Einnahmen und Ausgaben. Umbenennen per ✎ (`renameLabel`) wirkt in allen Monaten, im Entwurf, in Regeln, Importmasken und der Importherkunft; gibt es das Ziel schon, Inline-Rückfrage (`LBM`) und Zusammenführen. Der Fingerabdruck `cfg` bisheriger Importe wird mitgezogen.
- Renten-Tab: Renteninformation pro Jahr, Planungsannahmen, Ergebnis mit Ausgaben-Slider, Vergleich.
- Regeltransaktionen: Einnahmen, Ausgaben, Sparpläne mit Start-/Endmonat.
- Daten-Tab, Unterseiten: **Konten** (Institute/Konten/Depots/Farben verwalten, in Konfig gespeichert), **PDF/CSV-Import** (konfigurierbare Dokumentarten mit Dateityp PDF oder CSV, Dokumentarten sortierbar nach Priorität, Mehrfachimport, Importübersicht), **Inhalt und Konfig** (Export/Import/Löschen). PDF-Upload auch in der Monatserfassung (Monatsprüfung).
- Eingelesene Dateien (`pdfFiles`, `pdfGrp`): eine Karte, gruppiert nach Ergebnis (Fehler, Nicht erkannt, Unvollständig, Maske geändert, Duplikate, Bereit), Gruppen und Dateien anfangs zugeklappt. Aufgeklapptes merkt sich `PFO`, ein neuer Einlesevorgang setzt es zurück. Auch Dokumentarten und Felder der Import-Konfig sind anfangs zugeklappt (`artHead`, `feldHead` als Kopfzeile, neu angelegte sind offen). Ab zwei Monaten ist auch die Liste „Monate einzeln übernehmen“ zugeklappt.
- Duplikaterkennung PDF-Import: `hash` = SHA-256 des normalisierten extrahierten Texts (`pdfHash`, nicht der Dateibytes, damit neu heruntergeladene PDFs mit anderen Metadaten erkannt werden). `findDup` prüft gespeicherte Monate, den offenen Entwurf und die aktuelle Liste; alte Einträge ohne Hash per Dateiname. Duplikate werden nicht übernommen, außer per „Trotzdem übernehmen“ bzw. Häkchen. Löschen der Inhaltsdaten leert auch die Liste eingelesener Dateien; nach dem Löschen eines Monats oder dem Laden anderer Inhaltsdaten prüft `redup()` sie neu.
- PDF-Import „Alle Monate speichern“ (`saveAllPdf`, `saveAllHtml`): speichert alle erkannten Monate direkt in `S.monate` (Addieren siehe unten). Liefern mehrere Dateien mit demselben Namen denselben Wert aufs gleiche Feld, meldet `mergeDocs().dups` mögliche Duplikate; dann Inline-Bestätigung (`SAC`). Dokumente ohne erkannten Monat werden ausgelassen.
- PDF-Herkunft je Feld: `applyAgg` speichert pro Import die tatsächlich übernommenen Beiträge in `importe[].werte` (bei Gesamtwert und Kontostand nur der geltende; dort werden ersetzte Felder aus älteren Einträgen entfernt). `srcTip` zeigt sie als Tooltip (`title`) an den Depotfeldern, gepunktet unterstrichen, ohne den Monatszusatz des CSV-Namens; Hinweis, wenn der Wert danach geändert wurde.
- CSV-Import: Dokumentarten haben `typ` (`pdf` Standard, alte Konfigs werden in `norm()` zu `pdf`). CSV: `parseCsv` (Trennzeichen automatisch, Anführungszeichen), `decodeText` (UTF-8, sonst Windows-1252), Monat je Zeile aus `dcol` (1-basiert, 0 = erste Datumszelle), Felder: `suche` = Zeilenfilter (prüft die Zellen und die Rohzeile `row.raw`, also auch `,"BUY",`), `pos` = Spalte (1-basiert, -1 = letzte Zahl), `cellNum` versteht deutsches und englisches Zahlenformat. Eine CSV wird pro Monat in eigene Einträge aufgeteilt (`Datei · YYYY-MM`, Hash über die Zeilen des Monats). `mergeDocs` warnt bei gleichen Zeilen in mehreren CSVs (überlappende Exporte). Summen-Felder ohne passende Zeile im Monat liefern keinen Wert und keine Warnung. Konfig-Änderungen werten eingelesene Dateien automatisch neu aus (`reanalyze`, CSV über `csvText`, PDF über `doc`).
- Einnahmen/Ausgaben als Importziel: Felder haben `ziel` `einnahme`/`ausgabe` (`TZ`) und `tag` (leer = Suchtext). Der Import setzt den Posten mit demselben Tag. Beim Ziel „Ausgabe“ stellt eine CSV-Maske das Vorzeichen von „Original“ auf „Umkehren“.
- Addieren (`ADD`): Depot-Eingänge, -Ausgänge, Einnahmen und Ausgaben werden über alle Dateien, Dokumentarten und Institute addiert, auch zu früheren Importen (`prev` in `applyAgg`, über `importe[].werte`). Derselbe Wert aus derselben Datei zählt nur einmal. Von Hand eingetragene Werte ersetzt der Import. Priorität der Dokumentarten gilt nur noch für `wert`. `luecke`: Importe ohne übernommene Werte aus der Zeit der alten Prioritätsregel gelten nicht als Duplikat und werden beim erneuten Einlesen nachgetragen.
- Eigene Extraktoren: Felder mit `mod:'js'` ermitteln den Wert mit dem JavaScript in `js` (Funktionsrumpf mit `text` = ganzer Dateitext, `monat` = `YYYY-MM`, Helfer `zahl`). Bei CSV ein Aufruf pro Monat der Datei. Ergebnis Zahl oder Zahlentext, `null` = kein Wert. `jsRun` führt den Code in einem Worker in einem Sandbox-iframe mit CSP aus (kein Zugriff auf Daten und Netz, Abbruch nach `JSTO`), nie direkt in der Seite, weil Konfigurationen importiert werden können. `analyze` ist deshalb asynchron. „Testen“ (`jsTest`) nutzt die eingelesenen Dateien der Dokumentart.
- PDFs mit mehreren Monaten: Dokumentart mit `mehr:true` (`runMehr`, `pdfEntries`). Die App wertet jeden Monat vom frühesten bis zum spätesten Datum im Text aus und legt wie bei CSV einen Eintrag pro Monat an (Hash über Monat und Text). Extraktoren geben für nicht abgedeckte Monate `null` zurück, Suchtext-Felder zählen nur Zeilen, deren erstes Datum im Monat liegt. Monate ohne Werte und Fehler entfallen.
- Kontostand als Importziel: `ziel` `stand`, die Konto-ID steht in `depot` (Feld `wert` des Kontos, `eachTarget`). Stände werden nie addiert, es gilt der neueste nach Datum: in der CSV per `agg` `neu` (`rowDate`, bei gleichem Datum entscheidet die Sortierrichtung der Datei), bei mehreren Dokumenten in `mergeDocs` über das Datum `d`.
- Geänderte Einlesemaske: Jeder Import speichert `cfg` (`cfgHash` der Dokumentart) und `aid`. Ist ein erneut eingelesenes Dokument ein Duplikat, die Maske aber inzwischen anders (`maskChanged`), fragt die App inline „Mit dem neuen Import ersetzen?“ mit alten und neuen Werten. Beim Ersetzen entfernt `dropOld` den alten Eintrag und zieht seine Beiträge von den Feldern ab, danach werden die neuen Werte übernommen.
- Große Mengen (800+ Dateien): `extractPdf` teilt sich wenige `PDFWorker` (`PDFPAR`) und gibt jedes Dokument frei. `readFiles` liest voraus, wertet der Reihe nach aus und aktualisiert dabei nur `.prg`, nicht die ganze Seite. Weitere Dateien während des Einlesens kommen in die Warteschlange `IQ`. Übernehmen ist erst möglich, wenn alles gelesen ist (sonst Teilsummen). `arr()` begrenzt Listen beim Laden (500, `importe` 5000 pro Monat).
- PDF-Parsing lokal im Browser via pdf.js (cdnjs), nur Text-Layer-PDFs.

## UX-Konventionen (Wunsch des Nutzers)
- Keine Popups/`confirm()`: Bestätigungen inline ("Entfernen? Ja | Abbrechen").
- Entfernen-/Hinzufügen-Elemente dezent (kleine Mülleimer-Icons, "+ Hinzufügen"-Menü am Kartenende).
- Alle Eingabefelder 42 px hoch; links Gesamtwerte, rechts Differenzen.
- Labels als "Name (Typ)" mit ✎-Stift zum Umbenennen; Farbwahl nur im Edit-Modus.
- Kontrast der Buttons ausreichend.

## Technische Hinweise
- Rendering per Template-Literals, `render()` baut `#v` neu auf; Draft `D` für den offenen Monat.
- Klick-Handler: der generische `if(a){SD=true;…}`-Fänger muss NACH allen spezifischen `data-a`-Handlern stehen.
- CSS: `*,*::before,*::after{box-sizing:border-box}` (nicht `inherit`, bricht in `<details>`).
- `blank()` muss eine hoisted `function` sein (sonst Startup-Crash).
- "Als Datei speichern" nutzt `dlSave()`: im Claude-Artifact die `downloads`-Capability, sonst normalen Blob-Download (`<a download>`).
- Sicherungsordner (für GitHub Pages): File System Access API (`showDirectoryPicker`, nur Chrome/Edge). Handle liegt in IndexedDB (`finanzlogbuch`/`kv`/`dir`). `persist()` ruft `fsQueue()`, das `finanzlogbuch-daten.json` und `finanzlogbuch-konfig.json` plus Tageskopie in `verlauf/` schreibt. Weichen die Dateien im Ordner beim Verbinden vom Browser ab (`fsCheck`, `FSC`), (Vergleich nach `norm()` in `secSame`, ein älteres Format zählt nicht als Abweichung) wird nicht automatisch überschrieben, sondern gefragt (Aus Ordner laden / überschreiben). Nach Neuladen muss der Zugriff per Klick neu erlaubt werden (Banner `#fsb`).

## Tests
Headless Chrome: `google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=3000 --dump-dom test.html`, wobei ein Testskript vor das letzte `</script>` einer Kopie injiziert wird und das Ergebnis in `document.title` geschrieben wird. Siehe `test/example-inject.js`.

## Offene Punkte
- Warnungen ("Prüfen": Depotrendite >10 %, negative Ausgaben) neben dem Speichern-Button anzeigen.
- Bestätigung beim Löschen von Ausgaben-Posten und Regeltransaktionen.
- Strukturänderungen auf der Konten-Seite wirken nicht in bereits gespeicherten Monaten (Absicht, Historie).
- Prüfen: Namensabgleich-Import mit nicht passender Konfig (nicht getestet), "Ohne Konfiguration importieren".
