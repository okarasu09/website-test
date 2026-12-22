# Erzeugt die Vorher/Nachher-Bilder der Projektseite direkt aus Excel.
# Baut Beispielmappen mit echten Formeln und ausschließlich ERFUNDENEN Daten.
# Aufruf (Windows PowerShell 5.1, Excel muss installiert sein):
#   powershell.exe -ExecutionPolicy Bypass -File bilder\erzeugen.ps1 -Ziel C:\Temp\bilder
# Danach: python bilder\zuschneiden.py C:\Temp\bilder
param([Parameter(Mandatory)][string]$Ziel)
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Ziel | Out-Null
$inv = [Globalization.CultureInfo]::InvariantCulture
function Farbe($hex) { $r = [Convert]::ToInt32($hex.Substring(0, 2), 16); $g = [Convert]::ToInt32($hex.Substring(2, 2), 16); $b = [Convert]::ToInt32($hex.Substring(4, 2), 16); $r + $g * 256 + $b * 65536 }
$GRUEN = Farbe '0b6e40'; $WEISS = Farbe 'ffffff'; $MINT = Farbe 'dcf3e5'; $GELB = Farbe 'fdeebf'; $ROT = Farbe 'fbdcd3'; $GRAU = Farbe 'd3d8d5'; $ROTTEXT = Farbe 'a8280f'

# Zahlenformate und Bereiche stehen in deutscher Schreibweise, so erwartet es das deutsche Excel
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false; $xl.ScreenUpdating = $false
$wb = $xl.Workbooks.Add()
$blaetter = @()
# PowerShell merkt sich sonst den ersten Datentyp und lehnt danach Zahlen ab
function Setze($c, $wert) { [void][System.__ComObject].InvokeMember('Value2', [Reflection.BindingFlags]::SetProperty, $null, $c, @($wert)) }

# Zeilen: Zellen mit | getrennt. "=..." Formel, "d:JJJJ-MM-TT" Datum, "t:..." Text, Zahlen mit Punkt
function Blatt($name, $breiten, $daten) {
  $ws = $script:wb.Worksheets.Add([Type]::Missing, $script:wb.Worksheets.Item($script:wb.Worksheets.Count))
  $ws.Name = $name
  $ws.Cells.Font.Name = 'Calibri'; $ws.Cells.Font.Size = 11; $ws.Cells.VerticalAlignment = -4108
  $sp = $breiten.Count; $z = 0
  foreach ($zeile in ($daten.Trim() -split "`r?`n")) {
    $z++; $s = 0
    foreach ($w in $zeile.Split('|')) {
      $s++; $w = $w.Trim(); if ($w -eq '') { continue }
      $c = $ws.Cells.Item($z, $s)
      if ($w.StartsWith('=')) { Formel $c $w }
      elseif ($w.StartsWith('d:')) { $c.NumberFormat = 'TT.MM.JJJJ'; Setze $c ([datetime]::ParseExact($w.Substring(2), 'yyyy-MM-dd', $inv).ToOADate()) }
      elseif ($w.StartsWith('t:')) { $c.NumberFormat = '@'; Setze $c $w.Substring(2) }
      elseif ($w -match '^-?\d+(\.\d+)?$') { Setze $c ([double]::Parse($w, $inv)) }
      else { Setze $c $w }
    }
  }
  # Alle Bilder gleich groß: 8 Zeilen, zusammen 340 Punkt breit
  $summe = ($breiten | Measure-Object -Sum).Sum
  for ($i = 1; $i -le $sp; $i++) {
    $soll = 340 * $breiten[$i - 1] / $summe; $sp_ = $ws.Columns.Item($i)
    for ($k = 0; $k -lt 4; $k++) { $sp_.ColumnWidth = [Math]::Max(0.5, $sp_.ColumnWidth * $soll / $sp_.Width) }
  }
  $ws.Range('1:8').RowHeight = 23
  $ws.Range($ws.Cells.Item(1, 1), $ws.Cells.Item(8, $sp)).Borders.Color = Farbe 'cfd9d3'
  $script:blaetter += @{ ws = $ws; sp = $sp }
  $ws
}
# Formeln stehen mit englischen Namen da, Excel zeigt sie auf Deutsch an
function Formel($c, $f) { [void][System.__ComObject].InvokeMember('Formula2', [Reflection.BindingFlags]::SetProperty, $null, $c, @($f), $null, [Globalization.CultureInfo]'en-US', $null) }
function Kopf($ws, $sp) { $r = $ws.Range($ws.Cells.Item(1, 1), $ws.Cells.Item(1, $sp)); $r.Interior.Color = $GRUEN; $r.Font.Color = $WEISS; $r.Font.Bold = $true }
function Rechts($r) { $r.HorizontalAlignment = -4152; $r.IndentLevel = 1 }
function Fett($ws, $sp) { $ws.Range($ws.Cells.Item(1, 1), $ws.Cells.Item(1, $sp)).Font.Bold = $true }
# Bedingte Formatierung mit Formel (wie im echten Excel, reagiert auf Änderungen). FormatConditions erwartet deutsche Formeln
function Regel($bereich, $formel, $fuellung, $schrift) { $bereich.Worksheet.Activate(); $bereich.Cells.Item(1, 1).Select() | Out-Null; $f = $bereich.FormatConditions.Add(2, 0, $formel); $f.Interior.Color = $fuellung; if ($null -ne $schrift) { $f.Font.Color = $schrift } }

try {
  # 1 Preislisten vergleichen
  $w = Blatt 'preise-vorher' @(26, 15, 6, 26, 15) @'
Artikel|Preis alt||Artikel neu|Preis neu
Bremsscheibe|48.9||Keilriemen|17.9
Ölfilter|6.4||Luftfilter|11.2
Keilriemen|14.2||Bremsscheibe|52.8
Zündkerze|4.1||Wischerblatt|12.4
Luftfilter|11.8||Ölfilter|6.4
Wischerblatt|9.5||Zündkerze|4.3
'@
  Fett $w 5; $w.Range('B2:B7;E2:E7').NumberFormat = '0,00'; Rechts $w.Range('B1:B7'); Rechts $w.Range('E1:E7')
  $w = Blatt 'preise-nachher' @(27, 15, 15, 16, 18) @'
Artikel|Alt|Neu|t:+/- €|t:+/- %
Wischerblatt|=XLOOKUP(A2,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A2,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C2-B2|=D2/B2
Keilriemen|=XLOOKUP(A3,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A3,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C3-B3|=D3/B3
Bremsscheibe|=XLOOKUP(A4,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A4,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C4-B4|=D4/B4
Zündkerze|=XLOOKUP(A5,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A5,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C5-B5|=D5/B5
Ölfilter|=XLOOKUP(A6,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A6,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C6-B6|=D6/B6
Luftfilter|=XLOOKUP(A7,'preise-vorher'!A:A,'preise-vorher'!B:B)|=XLOOKUP(A7,'preise-vorher'!D:D,'preise-vorher'!E:E)|=C7-B7|=D7/B7
'@
  Kopf $w 5; $w.Range('B2:C7').NumberFormat = '0,00'; $w.Range('D2:D7').NumberFormat = '+0,00;-0,00;0,00'; $w.Range('E2:E7').NumberFormat = '+0,0%;-0,0%;0,0%'; Rechts $w.Range('B1:E7')
  Regel $w.Range('A2:E7') '=$E2>0,1' $ROT $ROTTEXT

  # 2 Fristen
  $w = Blatt 'fristen-vorher' @(56, 34) @'
Was|Gültig bis
Mietvertrag Halle|d:2027-06-30
Wartung Hebebühne|d:2026-11-30
Versicherung Transporter|d:2027-03-31
Prüfung Feuerlöscher|d:2026-10-15
Leasing Drucker|d:2027-01-10
Software-Lizenz|d:2026-12-12
'@
  Fett $w 2; $w.Range('B1:B7').HorizontalAlignment = -4131
  $w = Blatt 'fristen-nachher' @(42, 24, 24) @'
Was|Gültig bis|Status
Prüfung Feuerlöscher|=XLOOKUP(A2,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B2<TODAY(),"abgelaufen",IF(B2<=TODAY()+30,"bald fällig","in Ordnung"))
Wartung Hebebühne|=XLOOKUP(A3,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B3<TODAY(),"abgelaufen",IF(B3<=TODAY()+30,"bald fällig","in Ordnung"))
Software-Lizenz|=XLOOKUP(A4,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B4<TODAY(),"abgelaufen",IF(B4<=TODAY()+30,"bald fällig","in Ordnung"))
Leasing Drucker|=XLOOKUP(A5,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B5<TODAY(),"abgelaufen",IF(B5<=TODAY()+30,"bald fällig","in Ordnung"))
Versicherung Transporter|=XLOOKUP(A6,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B6<TODAY(),"abgelaufen",IF(B6<=TODAY()+30,"bald fällig","in Ordnung"))
Mietvertrag Halle|=XLOOKUP(A7,'fristen-vorher'!A:A,'fristen-vorher'!B:B)|=IF(B7<TODAY(),"abgelaufen",IF(B7<=TODAY()+30,"bald fällig","in Ordnung"))
'@
  Kopf $w 3; $w.Range('B2:B7').NumberFormat = 'TT.MM.JJJJ'; $w.Range('B1:B7').HorizontalAlignment = -4131
  Regel $w.Range('A2:C7') '=$C2="abgelaufen"' $GRAU $null
  Regel $w.Range('A2:C7') '=$C2="bald fällig"' $GELB $null

  # 3 Barcodes
  $w = Blatt 'barcodes-vorher' @(30, 60) @'
Artikel|Barcode
t:10471|t:4012345000016
t:10471|t:4012345000023
t:10388|t:4012345000030
t:10471|t:4012345000016
t:10552|t:4012345000047
t:10388|t:4012345000030
t:10619|t:4012345000047
'@
  Fett $w 2
  $w = Blatt 'barcodes-nachher' @(16, 45, 29) @'
Artikel|Barcodes|Prüfung
t:10388|=TEXTJOIN(" "&CHAR(124)&" ",TRUE,UNIQUE(FILTER('barcodes-vorher'!B$2:B$8,'barcodes-vorher'!A$2:A$8=A2)))|=IF(SUM(--(UNIQUE(FILTER('barcodes-vorher'!A$2:A$8,ISNUMBER(SEARCH('barcodes-vorher'!B$2:B$8,B2))))<>A2))>0,"doppelt vergeben","in Ordnung")
t:10471|=TEXTJOIN(" "&CHAR(124)&" ",TRUE,UNIQUE(FILTER('barcodes-vorher'!B$2:B$8,'barcodes-vorher'!A$2:A$8=A3)))|=IF(SUM(--(UNIQUE(FILTER('barcodes-vorher'!A$2:A$8,ISNUMBER(SEARCH('barcodes-vorher'!B$2:B$8,B3))))<>A3))>0,"doppelt vergeben","in Ordnung")
t:10552|=TEXTJOIN(" "&CHAR(124)&" ",TRUE,UNIQUE(FILTER('barcodes-vorher'!B$2:B$8,'barcodes-vorher'!A$2:A$8=A4)))|=IF(SUM(--(UNIQUE(FILTER('barcodes-vorher'!A$2:A$8,ISNUMBER(SEARCH('barcodes-vorher'!B$2:B$8,B4))))<>A4))>0,"doppelt vergeben","in Ordnung")
t:10619|=TEXTJOIN(" "&CHAR(124)&" ",TRUE,UNIQUE(FILTER('barcodes-vorher'!B$2:B$8,'barcodes-vorher'!A$2:A$8=A5)))|=IF(SUM(--(UNIQUE(FILTER('barcodes-vorher'!A$2:A$8,ISNUMBER(SEARCH('barcodes-vorher'!B$2:B$8,B5))))<>A5))>0,"doppelt vergeben","in Ordnung")
'@
  Kopf $w 3; Regel $w.Range('A2:C5') '=$C2="doppelt vergeben"' $GELB $null

  # 4 Zwei Listen verbinden
  $w = Blatt 'nummern-vorher' @(34, 34, 22) @'
Preisliste|Eigene Liste|Eigene Nr.
t:0030 124.332|t:77.205-4|t:10552
t:ABC-1180|t:0030124332|t:10471
t:77 205/4|t:8148 20|t:10219
t:WX-90.1|t:WX 901|t:10733
t:8148.20|t:abc 1180|t:10388
t:KL 5520|t:wx-901|t:10734
'@
  Fett $w 3
  $w = Blatt 'nummern-nachher' @(30, 22, 38) @'
Preisliste|Eigene Nr.|Ergebnis
t:0030 124.332|t:10471|eindeutig
t:ABC-1180|t:10388|eindeutig
t:77 205/4|t:10552|eindeutig
t:WX-90.1||2 Treffer: prüfen
t:8148.20|t:10219|eindeutig
t:KL 5520||nicht gefunden
'@
  Kopf $w 3; $w.Range('A2:C2;A3:C3;A4:C4;A6:C6').Interior.Color = $MINT; $w.Range('A5:C5').Interior.Color = $GELB

  # 5 Automatische Prüfung
  $w = Blatt 'pruefung-vorher' @(14, 28, 18, 30) @'
Nr.|Artikel|Preis|Lieferant
t:1001|Bremsscheibe|48.9|Lieferant A
t:1002|Ölfilter||Lieferant B
t:1003|Keilriemen|14.2|
t:1004|Zündkerze|4.1|Lieferant A
t:1005|Luftfilter|11.8|Lieferant C
t:1001|Bremsscheibe|48.9|Lieferant A
'@
  Fett $w 4; $w.Range('C2:C7').NumberFormat = '0,00'; Rechts $w.Range('C1:C7')
  $w = Blatt 'pruefung-nachher' @(14, 28, 32, 16) @'
Nr.|Artikel|Zu erledigen|Status
t:1001|Bremsscheibe|Doppelt angelegt|offen
t:1002|Ölfilter|Preis fehlt|erledigt
t:1003|Keilriemen|Lieferant fehlt|offen
'@
  Kopf $w 4; $w.Range('A2:D2;A4:D4').Interior.Color = $ROT; $w.Range('A3:D3').Interior.Color = $MINT

  # 6 Dateien zusammenführen
  $w = Blatt 'dateien-vorher' @(30, 20, 40) @'
Lieferant|Note Anna|Bemerkung
Lieferant A|9|immer pünktlich
Lieferant B|6|
Lieferant C|8|gut erreichbar
Lieferant D|3|oft zu spät
Lieferant E|7|
Lieferant F|5|Rechnung falsch
'@
  Fett $w 3; $w.Range('B1:B7').HorizontalAlignment = -4108
  $w = Blatt 'dateien-nachher' @(28, 13, 13, 13, 13, 14) @'
Lieferant|Anna|Ben|Cem|Dana|Schnitt
Lieferant A|9|8|9|10|=AVERAGE(B2:E2)
Lieferant C|8|8|7|9|=AVERAGE(B3:E3)
Lieferant E|7|8|7|6|=AVERAGE(B4:E4)
Lieferant B|6|7|5|6|=AVERAGE(B5:E5)
Lieferant F|5|5|6|4|=AVERAGE(B6:E6)
Lieferant D|3|4|5|4|=AVERAGE(B7:E7)
'@
  Kopf $w 6; $w.Range('F2:F7').NumberFormat = '0,0'; $w.Range('F2:F7').Font.Bold = $true; $w.Range('B1:F7').HorizontalAlignment = -4108
  Regel $w.Range('A2:F7') '=$F2>=8' $MINT $null
  Regel $w.Range('A2:F7') '=$F2<=5' $ROT $null

  # 7 Bericht (vorher: Liste, nachher: Bericht aus Power BI, dafür gibt es kein Excel-Bild)
  $w = Blatt 'bericht-vorher' @(14, 26, 34, 18) @'
Nr.|Thema|Offener Punkt|Stand
1|Preise|Preis fehlt|offen
2|Lieferanten|Lieferant fehlt|offen
3|Doppelte|Zweimal angelegt|erledigt
4|Preise|Preis veraltet|offen
5|Einheiten|Einheit unklar|offen
6|Lieferanten|Nummer falsch|erledigt
7|Doppelte|Zweimal angelegt|offen
'@
  Fett $w 4; $w.Range('A1:A8').HorizontalAlignment = -4131

  # 8 Eigene Knöpfe
  $w = Blatt 'werkzeuge-vorher' @(14, 9, 7, 60) @'
Artikel|Datum|Betrag|
Bremsscheibe vorne|d:2026-11-05|1248.9|
Ölfilter Diesel|d:2026-11-12|386.4|
Keilriemen 6PK|d:2026-11-19|214.2|
Luftfilter Benziner|d:2026-11-26|1011.8|
Wischerblatt Set|d:2026-12-03|129.5|
'@
  $w.Range('C2:C6').NumberFormat = '#.##0,00'
  $w = Blatt 'werkzeuge-nachher' @(42, 25, 23) @'
Artikel|Datum|Betrag €
Bremsscheibe vorne|d:2026-11-05|1248.9
Ölfilter Diesel|d:2026-11-12|386.4
Keilriemen 6PK|d:2026-11-19|214.2
Luftfilter Benziner|d:2026-11-26|1011.8
Wischerblatt Set|d:2026-12-03|129.5
'@
  Kopf $w 3; $w.Range('C2:C6').NumberFormat = '#.##0,00'; $w.Range('B1:B6').HorizontalAlignment = -4131; Rechts $w.Range('C1:C7')
  $w.Range('A3:C3;A5:C5').Interior.Color = Farbe 'eef7f1'

  # 9 Importdatei (nachher: Textdatei, dafür gibt es kein Excel-Bild)
  $w = Blatt 'import-vorher' @(15, 27, 16, 16, 18) @'
Nr.|Artikel|Preis|Rabatt|Notiz
t:20417|Bremsscheibe|t:52.8|t:5-|Regal 3
t:20422|Ölfilter|t:6.4|t:0|Regal 1
t:20431|Keilriemen|t:17.9|t:10-|bestellt
t:20440|Zündkerze|t:4.3|t:0|Regal 2
t:20456|Luftfilter|t:11.2|t:5-|
t:20463|Wischerblatt|t:12.4|t:0|Regal 3
'@
  Fett $w 5; Rechts $w.Range('C1:D7')

  $xl.Calculate()
  # Kontrolle: berechnete Werte zum Nachlesen
  foreach ($n in 'preise-nachher', 'fristen-nachher', 'barcodes-nachher', 'dateien-nachher') {
    $ws = $wb.Worksheets.Item($n); "== $n"
    for ($z = 2; $z -le 7; $z++) { $t = @(); for ($s = 1; $s -le 6; $s++) { $t += $ws.Cells.Item($z, $s).Text }; ($t -join ' ; ').TrimEnd(' ;') }
  }
  foreach ($b in $blaetter) {
    $ws = $b.ws; $p = $ws.PageSetup
    $p.PrintArea = $ws.Range($ws.Cells.Item(1, 1), $ws.Cells.Item(8, $b.sp)).Address()
    $p.PrintHeadings = $true; $p.LeftMargin = 20; $p.TopMargin = 20; $p.HeaderMargin = 0; $p.FooterMargin = 0; $p.Zoom = 100
    $ws.ExportAsFixedFormat(0, (Join-Path $Ziel ($ws.Name + '.pdf')))
  }
}
catch { "Fehler in Zeile $($_.InvocationInfo.ScriptLineNumber): $($_.InvocationInfo.Line.Trim())"; throw }
finally {
  $wb.Close($false); $xl.Quit()
  [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($xl)
}

# PDF -> PNG mit dem in Windows eingebauten PDF-Leser
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
[void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$m = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asT = ($m | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asA = ($m | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Warte($op, $typ) { $t = $asT.MakeGenericMethod($typ).Invoke($null, @($op)); [void]$t.Wait(15000); $t.Result }
foreach ($f in Get-ChildItem $Ziel -Filter *.pdf) {
  $datei = Warte ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $doc = Warte ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($datei)) ([Windows.Data.Pdf.PdfDocument])
  $seite = $doc.GetPage(0); $strom = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  $opt = New-Object Windows.Data.Pdf.PdfPageRenderOptions; $opt.DestinationWidth = 2000
  [void]$asA.Invoke($null, @($seite.RenderToStreamAsync($strom, $opt))).Wait(15000)
  $lese = [System.IO.WindowsRuntimeStreamExtensions]::AsStream($strom); $lese.Position = 0
  $aus = [IO.File]::Create(($f.FullName -replace '\.pdf$', '.png')); $lese.CopyTo($aus); $aus.Close(); $lese.Close()
}
"fertig: $((Get-ChildItem $Ziel -Filter *.png).Count) Bilder"
