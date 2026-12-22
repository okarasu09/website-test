/* Animierte Vorführungen der Projekte (Startseite und projekte.html).
   Alle Daten sind erfunden. Keine echten Dateien, Namen oder Zahlen aus dem Beruf verwenden.

   So funktioniert es: Jede Vorführung hat Schritte. Elemente reagieren auf den aktuellen Schritt:
     data-in="2"          sichtbar ab Schritt 2 ("1-3" = ab 1, vor 3)
     data-at="2:klasse"   bekommt ab Schritt 2 eine CSS-Klasse
     data-pos="0:4 3:0"   Zeilenposition je Schritt (Sortieren)
     data-w="0:80 1:20"   Balkenbreite in Prozent je Schritt
     data-num="0:0 1:75"  Zahl je Schritt, zählt hoch oder runter
   Ein Schritt mit "klick" bewegt zuerst den Mauszeiger dorthin und klickt. */
(() => {
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
const zahl = v => Math.round(v).toLocaleString('de-DE');
const wert = (plan, s) => { let r; for (const p of plan.split(' ')) { const i = p.indexOf(':'); if (+p.slice(0, i) <= s) r = p.slice(i + 1); } return r; };

/* ---------- Bausteine ---------- */
const f = (ab, inhalt, cls = '') => `<i class="d-f ${cls}" data-in="${ab}">${inhalt}</i>`;
const z = (inhalt, cls = '', attr = '') => `<span class="d-c ${cls}" ${attr}>${inhalt}</span>`;
const zw = (vorher, nachher, ab, cls = '', attr = '') => z(`<i data-in="0-${ab}">${vorher}</i><i data-in="${ab}">${nachher}</i>`, 'zw ' + cls, attr);
const knopf = (text, cls = '') => `<span class="d-btn ${cls}">${text}</span>`;
function blatt(art, kopf, zeilen, kopfCls = '') {
  const abc = kopf.map((_, i) => `<span>${'ABCDEFG'[i]}</span>`).join('');
  return `<div class="d-sheet ${art}" style="--n:${zeilen.length}">
    <div class="d-abc"><span></span>${abc}</div>
    <div class="d-nr">${[...Array(zeilen.length + 1)].map((_, i) => `<span>${i + 1}</span>`).join('')}</div>
    <div class="d-head ${kopfCls}">${kopf.map(k => Array.isArray(k) ? z(k[0], k[1], k[2] || '') : z(k)).join('')}</div>
    <div class="d-body">${zeilen.map((r, i) => `<div class="d-row ${r.cls || ''}" data-pos="${r.pos || '0:' + i}" ${r.at ? `data-at="${r.at}"` : ''} style="--i:${i}">${r.z.join('')}</div>`).join('')}</div>
  </div>`;
}
const tr = '<i class="t">', te = '</i>';
const nummer = t => t.replace(/[ .\-\/]/g, c => `${tr}${c === ' ' ? '&nbsp;' : c}${te}`);

/* ---------- Die Projekte ----------
   Neues Projekt: einen Block kopieren und ausfüllen. Aufbau immer gleich:
     dich = Nutzen für Besucher, lage = Ausgangssituation, problem = Herausforderung, loesung = Umsetzung,
     ergebnis, tags = Technologien, kat = Themen für den Filter (ab zwei Projekten erscheint das Thema)
     bilder = Bildunterschriften für vorher und nachher. Die Bilder heißen immer bilder/<id>-vorher.webp und
     bilder/<id>-nachher.webp und entstehen mit bilder/erzeugen.ps1 aus Excel. nachbau: true = Nachher-Bild stammt nicht
     aus Excel (Bildschirmfoto der Vorführung), das steht dann auch auf der Seite
   Nur schreiben, was wirklich umgesetzt ist. Echte Kundenprojekte bekommen kunde: true
   (nur mit Erlaubnis), dann steht bei allen Projekten dabei, ob es ein eigenes oder ein Kundenprojekt ist. */
const DEMOS = [
{
  id: 'preise', titel: 'Automatischer Preislistenvergleich',
  dich: 'Neue Preisliste rein, und du siehst sofort, was teurer geworden ist.',
  lage: 'Der Lieferant schickt regelmäßig eine neue Preisliste, jedes Mal in anderer Reihenfolge.',
  problem: 'Alt und Neu mussten mit Filtern und Hilfsspalten von Hand verglichen werden. Das dauert, und kleine Erhöhungen gehen unter.',
  loesung: 'Excel sucht zu jedem Artikel den alten und den neuen Preis und rechnet die Änderung in Euro und Prozent aus.',
  ergebnis: 'Die größten Preissprünge stehen oben und sind markiert. Beim nächsten Mal reicht ein Klick auf „Aktualisieren“.',
  tags: ['Power Query', 'Excel-Formeln'], thema: 'Daten aus meinem Programm',
  kat: ['Preise vergleichen', 'Power Query', 'Auswertungen'],
  bilder: { vorher: 'Zwei Listen, jede anders sortiert', nachher: 'Größte Erhöhung oben, über 10 % rot' },
  datei: 'Preisvergleich.xlsx',
  schritte: [
    { t: 'Deine bisherigen Preise', ms: 2200 },
    { t: 'Neue Preisliste dazu, ein Klick', ms: 3400, klick: '.d-btn' },
    { t: 'Die Erhöhung wird ausgerechnet', ms: 3000 },
    { t: 'Sortiert: die größten Sprünge stehen oben', ms: 5200, klick: '.k-sort' }
  ],
  html() {
    const d = [['Bremsscheibe', 48.9, 52.8, 2], ['Ölfilter', 6.4, 6.4, 4], ['Keilriemen', 14.2, 17.9, 1], ['Zündkerze', 4.1, 4.3, 3], ['Luftfilter', 11.8, 11.2, 5], ['Wischerblatt', 9.5, 12.4, 0]];
    const e = v => v.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const vz = v => v > 0 ? '+' : v < 0 ? '−' : '';
    return `<div class="d-tool">${knopf('Alle aktualisieren')}<span class="d-hint">${f('1', 'Preisliste 2027 geladen')}</span></div>` +
      blatt('s-preis', ['Artikel', ['Alt', 'r'], ['Neu', 'r'], ['+/− €', 'r'], ['+/− % <b class="k-sort">▾</b>', 'r']],
        d.map(([n, a, b, p], i) => {
          const u = b - a, q = u / a * 100;
          return { pos: `0:${i} 3:${p}`, at: q > 10 ? '3:warn' : '', z: [z(n), z(e(a), 'r'), z(f('1', e(b)), 'r'), z(f('2', u ? vz(u) + e(Math.abs(u)) : '0,00'), 'r'),
            z(f('2', (q ? vz(q) + Math.abs(q).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '0,0') + ' %', q > 10 ? 'hoch' : q < 0 ? 'runter' : ''), 'r')] };
        })) +
      `<div class="d-foot">${f('3', '<b>2 Artikel</b> über 10 % teurer')}</div>`;
  }
},
{
  id: 'fristen', titel: 'Automatische Fristenüberwachung',
  dich: 'Wartung, Verträge oder Versicherungen: Du siehst, was abgelaufen ist und was bald fällig wird.',
  lage: 'Termine und Enddaten stehen in einer langen Liste, an der mehrere Leute arbeiten.',
  problem: 'Jedes Datum musste einzeln geprüft und eingefärbt werden. Was niemand prüft, wird übersehen.',
  loesung: 'Excel vergleicht jedes Datum mit heute. Abgelaufenes wird grau, was in 30 Tagen fällig ist, gelb. Ein Makro sortiert danach.',
  ergebnis: 'Das Dringende steht oben. Neu Abgelaufenes landet zusätzlich in einer eigenen Datei.',
  tags: ['Excel VBA'], thema: 'Auswertungen & Übersichten',
  kat: ['VBA und Makros', 'Auswertungen'],
  bilder: { vorher: 'Eine Liste ohne Überblick', nachher: 'Dringendes oben, bald Fälliges gelb' },
  datei: 'Fristen.xlsm',
  schritte: [
    { t: 'Eine Liste mit Terminen, bunt gemischt', ms: 2800 },
    { t: 'Ein Klick prüft jedes Datum', ms: 3400, klick: '.k-frist' },
    { t: 'Sortiert: Abgelaufenes oben, dann bald Fälliges', ms: 3600, klick: '.k-farbe' },
    { t: 'Neu Abgelaufenes kommt in eine eigene Datei', ms: 5000 }
  ],
  html() {
    const d = [['Mietvertrag Halle', '30.06.2027', 5], ['Wartung Hebebühne', '30.11.2026', 1], ['Versicherung Transporter', '31.03.2027', 4], ['Prüfung Feuerlöscher', '15.10.2026', 0], ['Leasing Drucker', '10.01.2027', 3], ['Software-Lizenz', '12.12.2026', 2]];
    const alt = d.filter(r => r[2] < 3).sort((a, b) => a[2] - b[2]);
    return `<div class="d-tool">${knopf('Fristen prüfen', 'k-frist')}${knopf('Sortieren', 'k-farbe hell')}</div>` +
      blatt('s-frist', ['Was', 'Gültig bis', 'Status'], d.map(([a, b, p], i) => ({ pos: `0:${i} 2:${p}`, at: p < 3 ? '1:grau' : p === 3 ? '1:bald' : '', z: [z(a), z(b), z(f('1', p < 3 ? 'abgelaufen' : p === 3 ? 'bald fällig' : 'in Ordnung'))] }))) +
      `<div class="d-foot">${f('1', '<b>3 abgelaufen</b>, 1 bald fällig')}</div>
      <div class="d-sheetup d-auszug" data-in="3"><b>Neu abgelaufen.xlsx</b>${alt.map(r => `<span>${r[0]}<em>${r[1]}</em></span>`).join('')}</div>`;
  }
},
{
  id: 'barcodes', titel: 'Doppelte Barcodes erkennen',
  dich: 'Eine saubere Zeile je Artikel, und falsche Zuordnungen fallen auf.',
  lage: 'In einer Artikelliste stehen Artikel mehrfach, mit mehreren oder denselben Barcodes.',
  problem: 'Von Hand sieht man kaum, welche Zeile doppelt ist und welcher Barcode bei zwei Artikeln steht.',
  loesung: 'Excel entfernt doppelte Zeilen, fasst alle Barcodes eines Artikels zusammen und markiert Barcodes, die zweimal vergeben sind.',
  ergebnis: 'Eine Zeile je Artikel in einer neuen Datei, Auffälliges ist gelb. Das Original bleibt, wie es ist.',
  tags: ['Excel VBA'], thema: 'Lager & Material',
  kat: ['VBA und Makros', 'Daten aufbereiten', 'Fehler finden'],
  bilder: { vorher: 'Sieben Zeilen, einige doppelt', nachher: 'Vier Artikel, zwei zum Prüfen' },
  datei: 'Barcodes.xlsx',
  schritte: [
    { t: 'Derselbe Artikel steht mehrfach in der Liste', ms: 2800 },
    { t: 'Ein Klick, und die Doppelten werden erkannt', ms: 3400, klick: '.d-btn' },
    { t: 'Neue Datei: eine Zeile je Artikel, Auffälliges gelb', ms: 5200 }
  ],
  html() {
    const d = [['10471', '4012345000016'], ['10471', '4012345000023'], ['10388', '4012345000030'], ['10471', '4012345000016', 1], ['10552', '4012345000047'], ['10388', '4012345000030', 1], ['10619', '4012345000047']];
    const n = [['10388', '4012345000030'], ['10471', '4012345000016 | 4012345000023'], ['10552', '4012345000047', 1], ['10619', '4012345000047', 1]];
    return `<div class="d-tool">${knopf('Zusammenführen')}<span class="d-hint">${f('1', '2 Doppelte')}</span></div>` +
      blatt('s-code', ['Artikel', 'Barcode'], d.map(([a, b, x]) => ({ at: x ? '1:doppelt' : '', z: [z(a), z(b)] }))) +
      `<div class="d-foot"></div>
      <div class="d-neu" data-in="2"><div class="d-neubar">Ergebnis.xlsx</div>${blatt('s-code', ['Artikel', 'Barcodes'], n.map(([a, b, x]) => ({ at: x ? '2:pruefen' : '', z: [z(a), z(b)] })))}<div class="d-foot"><b>4 Artikel</b>, 1 Barcode zweimal vergeben</div></div>`;
  }
},
{
  id: 'nummern', titel: 'Artikelnummern automatisch zuordnen',
  dich: 'Lieferantenliste und eigene Liste passen zusammen, ohne Suchen von Hand.',
  lage: 'Jeder Lieferant schreibt Artikelnummern anders: mit Punkt, Strich oder Leerzeichen.',
  problem: 'Die normale Suche findet solche Nummern nicht. Jede musste einzeln von Hand gesucht werden.',
  loesung: 'Ein Makro vergleicht nur die Zeichen, die zählen, und trägt die eigene Nummer ein.',
  ergebnis: 'Eindeutige Treffer sind eingetragen, unklare Fälle zum Prüfen markiert.',
  tags: ['Excel VBA'], thema: 'Daten aus meinem Programm',
  kat: ['VBA und Makros', 'Daten aufbereiten'],
  bilder: { vorher: 'Jede Nummer anders geschrieben', nachher: 'Zugeordnet, Unklares gelb' },
  datei: 'Zuordnung.xlsm',
  schritte: [
    { t: 'Zwei Listen, jede Nummer anders geschrieben', ms: 2800 },
    { t: 'Ein Klick startet das Makro', ms: 2600, klick: '.d-btn' },
    { t: 'Leerzeichen, Punkte und Striche zählen nicht', ms: 2600 },
    { t: 'Eigene Nummer eingetragen, Unklares markiert', ms: 5000 }
  ],
  html() {
    const d = [['0030 124.332', '0030124332', '10471'], ['ABC-1180', 'abc 1180', '10388'], ['77 205/4', '77.205-4', '10552'], ['WX-90.1', 'WX 901', '?'], ['8148.20', '8148 20', '10219'], ['KL 5520', '', '-']];
    return `<div class="d-tool">${knopf('Nummern zuordnen')}<span class="d-hint">${f('3', '4 von 6 eindeutig')}</span></div>` +
      blatt('s-num', ['Preisliste', 'Eigene Liste', ['Eigene Nr.', '']], d.map(([a, b, n], i) => ({
        at: n === '?' ? '3:pruef' : n === '-' ? '3:leer' : '3:ok',
        z: [z(nummer(a), 'nr', 'data-at="1:mark 2:zu"'), z(b ? nummer(b) : '<i class="fehlt">fehlt</i>', 'nr', 'data-at="1:mark 2:zu"'),
          z(f('3', n === '?' ? '2 Treffer: prüfen' : n === '-' ? 'nicht gefunden' : '✓ ' + n))] }))) +
      `<div class="d-foot">${f('3', '<b>1 Fall</b> zum Prüfen, <b>1</b> nicht gefunden')}</div>`;
  }
},
{
  id: 'pruefung', titel: 'Fehler in den Daten finden',
  dich: 'Fehlende Rechnungsnummern oder doppelte Kunden fallen auf, bevor sie Ärger machen.',
  lage: 'Ein Artikelbestand mit Zehntausenden Datensätzen.',
  problem: 'Lücken und doppelte Einträge fallen beim Durchsehen von Hand kaum auf.',
  loesung: 'Feste Regeln prüfen jede Zeile automatisch.',
  ergebnis: 'Eine Liste zum Abarbeiten. Die Prüfung läuft in unter 5 Minuten, anfangs waren es über 20.',
  tags: ['Power Query', 'Excel VBA'], thema: 'Daten aus meinem Programm',
  kat: ['Fehler finden', 'Power Query'],
  bilder: { vorher: 'Drei Fehler, kaum zu sehen', nachher: 'Eine Liste zum Abarbeiten' },
  datei: 'Prüfroutine.xlsx',
  schritte: [
    { t: 'Eine Liste, in der drei Fehler stecken', ms: 2600 },
    { t: 'Feste Regeln prüfen jede Zeile', ms: 4200, klick: '.d-btn' },
    { t: 'Daraus wird eine Liste zum Abarbeiten', ms: 3000 },
    { t: 'Erledigt ist erledigt', ms: 4200, klick: '.k-1' }
  ],
  html() {
    const d = [['1001', 'Bremsscheibe', '48,90', 'Lieferant A'], ['1002', 'Ölfilter', '', 'Lieferant B'], ['1003', 'Keilriemen', '14,20', ''], ['1004', 'Zündkerze', '4,10', 'Lieferant A'], ['1005', 'Luftfilter', '11,80', 'Lieferant C'], ['1001', 'Bremsscheibe', '48,90', 'Lieferant A']];
    const rot = 'data-at="1:rot"';
    return `<div class="d-tool">${knopf('Prüfen')}<span class="d-hint">${f('1', '3 Auffälligkeiten', 'spaet')}</span></div>` +
      blatt('s-pruef', ['Nr.', 'Artikel', ['Preis', 'r'], 'Lieferant'], d.map(([n, a, p, l], i) => ({
        z: [z(n, '', i === 5 ? rot : ''), z(a, '', i === 5 ? rot : ''), z(p, 'r', p ? '' : rot), z(l, '', l ? '' : rot)] }))) +
      `<div class="d-scan" data-at="1:los 2:weg"></div><div class="d-foot"></div>
      <div class="d-sheetup" data-in="2"><b>Zu erledigen</b>
        <span class="k-1" data-at="3:fertig"><u></u>Ölfilter: Preis fehlt</span>
        <span><u></u>Keilriemen: Lieferant fehlt</span>
        <span><u></u>Bremsscheibe: doppelt angelegt</span></div>`;
  }
},
{
  id: 'dateien', titel: 'Viele Dateien, eine Übersicht',
  dich: 'Stundenzettel oder Monatsdateien landen in einer Gesamtübersicht.',
  lage: 'Einmal im Jahr bewertet jeder im Team die Lieferanten in einer eigenen Datei.',
  problem: 'Für ein Gesamtbild müsste jemand alle Dateien öffnen und abtippen.',
  loesung: 'Ein Makro liest alle Dateien ein und rechnet den Durchschnitt.',
  ergebnis: 'Eine Übersicht, in der die Besten und die Schwächsten sofort zu sehen sind.',
  tags: ['Excel VBA'], thema: 'Auswertungen & Übersichten',
  kat: ['VBA und Makros', 'Auswertungen'],
  bilder: { vorher: 'Eine von vier Dateien', nachher: 'Alle Noten mit Durchschnitt' },
  datei: 'Gesamtübersicht.xlsm',
  schritte: [
    { t: 'Vier Leute, vier Dateien', ms: 2400 },
    { t: 'Ein Makro liest alle ein', ms: 4200, klick: '.d-btn' },
    { t: 'Der Durchschnitt steht sofort da', ms: 2800 },
    { t: 'Die Besten oben, die Schwächsten unten', ms: 5000 }
  ],
  html() {
    const leute = ['Anna', 'Ben', 'Cem', 'Dana'];
    const d = [['A', 9, 8, 9, 10, 0], ['B', 6, 7, 5, 6, 3], ['C', 8, 8, 7, 9, 1], ['D', 3, 4, 5, 4, 5], ['E', 7, 8, 7, 6, 2], ['F', 5, 5, 6, 4, 4]];
    return `<div class="d-tool d-files">${leute.map((n, i) => `<span class="d-file" data-at="1:gelesen" style="--i:${i}">${n}</span>`).join('')}${knopf('Einlesen')}</div>` +
      blatt('s-dat', ['Lieferant', ...leute.map(n => [n, 'm']), ['Ø', 'r']], d.map(([n, a, b, c, e, p], i) => {
        const s = (a + b + c + e) / 4;
        return { pos: `0:${i} 3:${p}`, at: p < 2 ? '3:top' : p > 3 ? '3:flop' : '', z: [z('<em>Lieferant </em>' + n), ...[a, b, c, e].map((v, k) => z(`<i class="d-f" data-in="1" style="--sp:${k}">${v}</i>`, 'm')), z(f('2', s.toLocaleString('de-DE', { minimumFractionDigits: 1 }), 'schnitt'), 'r')] };
      })) +
      `<div class="d-foot">${f('3', '<b class="p-top">Top</b> A und C &nbsp; <b class="p-flop">Im Blick behalten</b> F und D')}</div>`;
  }
},
{
  id: 'bericht', titel: 'Fortschritt auf einen Blick',
  dich: 'Umsatz, Material oder offene Rechnungen, ohne jedes Mal neu zu rechnen.',
  lage: 'Viele offene Punkte, die über Wochen abgearbeitet werden.',
  problem: 'In einer Liste sieht man nicht, ob es wirklich vorangeht.',
  loesung: 'Ein Bericht in Power BI übernimmt jede Woche den neuen Stand.',
  ergebnis: 'Erledigt und offen auf einen Blick. Ein Klick auf ein Thema filtert alles mit.',
  tags: ['Power BI'], thema: 'Auswertungen & Übersichten',
  kat: ['Auswertungen'],
  bilder: { vorher: 'Lange Liste offener Punkte', nachher: 'Offen und erledigt auf einen Blick', nachbau: true },
  datei: 'Wochenbericht', app: 'bi',
  schritte: [
    { t: 'Der Anfang: 1.240 offene Punkte', ms: 2400 },
    { t: 'Jede Woche kommt ein neuer Stand dazu', ms: 4200 },
    { t: 'Ein Klick auf „Preise“ filtert alles mit', ms: 5400, klick: '.k-preise' }
  ],
  html() {
    const th = [['Preise', 320, 48], ['Lieferanten', 380, 92], ['Einheiten', 210, 34], ['Doppelte', 330, 136]];
    return `<div class="d-dash">
      <div class="d-kpi"><span>Offen</span><b data-num="0:1240 1:310 2:48">1.240</b></div>
      <div class="d-kpi gut"><span>Erledigt</span><b><i data-num="0:0 1:75 2:85">0</i> %</b></div>
      <div class="d-kpi"><span>Auswahl</span><b class="txt"><i data-in="0-2">Alle Themen</i><i data-in="2">Preise</i></b></div>
      <div class="d-chart"><h4>Offene Punkte je Woche</h4>
        <svg viewBox="0 0 320 132"><path class="ax" d="M14 108H306"/><path class="ln" pathLength="1" data-at="1:zeichnen"/>
          <g class="pts" data-in="1"></g><text class="v v0" text-anchor="start"></text><text class="v v1" data-in="1" text-anchor="end"></text>
          <text class="x" x="14" y="125">Woche 1</text><text class="x" x="306" y="125" text-anchor="end">Woche 6</text></svg></div>
      <div class="d-chart"><h4>Offen je Thema</h4><div class="d-bars">${th.map(([n, a, b], i) => `<div class="${i ? '' : 'k-preise'}" data-at="${i ? '2:blass' : '2:aktiv'}"><span>${n}</span><u><s data-w="0:${a / 4} 1:${b / 4}"></s></u><b data-num="0:${a} 1:${b}">${a}</b></div>`).join('')}</div></div>
    </div>`;
  },
  linie: { 0: [[1240], 1300], 1: [[1240, 1010, 790, 560, 420, 310], 1300], 2: [[320, 250, 170, 110, 70, 48], 340] }
},
{
  id: 'werkzeuge', titel: 'Eigene Knöpfe in Excel',
  dich: 'Auch deine Vertretung kommt damit zurecht.',
  lage: 'Mehrere Makros, die das ganze Team regelmäßig braucht.',
  problem: 'Jede Datei einzeln zu verteilen und aktuell zu halten, ist mühsam.',
  loesung: 'Eine eigene Registerkarte in Excel, mit einem Knopf je Aufgabe.',
  ergebnis: 'Alle nutzen dieselbe Version. Zu jedem Knopf gibt es eine Anleitung auf einer Seite.',
  tags: ['Excel VBA', 'Excel-Add-in'], thema: 'Etwas anderes',
  kat: ['VBA und Makros'],
  bilder: { vorher: 'Ein Export, den keiner lesen kann', nachher: 'Dieselbe Liste nach einem Klick' },
  datei: 'Export.xlsx',
  schritte: [
    { t: 'Ein Export, den so keiner lesen kann', ms: 2600 },
    { t: 'Eigene Registerkarte öffnen', ms: 2800, klick: '.k-tab' },
    { t: 'Ein Klick, und die Liste ist lesbar', ms: 3600, klick: '.k-auf' },
    { t: 'Zu jedem Knopf gibt es eine Anleitung', ms: 5000, klick: '.k-anl' }
  ],
  html() {
    const d = [['Bremsscheibe vorne', '05.11.2026', '1.248,90'], ['Ölfilter Diesel', '12.11.2026', '386,40'], ['Keilriemen 6PK', '19.11.2026', '214,20'], ['Luftfilter Benziner', '26.11.2026', '1.011,80'], ['Wischerblatt Set', '03.12.2026', '129,50']];
    const zw = (roh, gut, cls = '') => z(`<i class="roh" data-in="0-2">${roh}</i><i class="gut" data-in="2">${gut}</i>`, 'zw ' + cls);
    return `<div class="d-tabs"><span data-at="1:aus">Start</span><span>Einfügen</span><span>Daten</span><span class="k-tab" data-at="1:an">Meine Werkzeuge</span></div>
      <div class="d-ribbon"><div data-in="0-1" class="std"><u></u><u></u><u></u><u></u><u></u></div>
        <div data-in="1" class="own"><span class="k-auf"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h9"/></svg>Liste aufräumen</span><span><svg viewBox="0 0 24 24"><path d="M9 15l6-6M7 9l-2 2a4 4 0 0 0 6 6M17 15l2-2a4 4 0 0 0-6-6"/></svg>Nummern zuordnen</span><span><svg viewBox="0 0 24 24"><path d="M4 17l5-6 4 3 7-9"/></svg>Preise vergleichen</span><span class="k-anl"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7"/></svg>Anleitung</span></div></div>` +
      blatt('s-roh', [['Artikel', '', ''], ['Datum', ''], ['Betrag €', '']], d.map(([a, b, c]) => ({ z: [zw(a, a), zw('######', b), zw('####', c, 'r')] })), 'filter')
        .replace('class="d-sheet s-roh"', 'class="d-sheet s-roh" data-at="2:sauber"') +
      `<div class="d-page" data-in="3"><small>Anleitung</small><b>Liste aufräumen</b><ol><li>Export öffnen</li><li>„Meine Werkzeuge“ anklicken</li><li>„Liste aufräumen“ anklicken</li></ol><u></u><u></u></div>`;
  }
},
{
  id: 'import', titel: 'Neue Preise fertig zum Einlesen',
  dich: 'Deine Excel-Daten landen in dem Format, das dein Programm braucht. Ohne Abtippen.',
  lage: 'Geänderte Preise sollen aus einer Excel-Liste in ein anderes Programm.',
  problem: 'Das Programm nimmt nur genau festgelegte Spalten und Schreibweisen an.',
  loesung: 'Ein Makro sucht die richtigen Spalten, setzt das neue Datum und meldet Auffälligkeiten.',
  ergebnis: 'Eine fertige Textdatei zum Einlesen. Die Excel-Liste bleibt unverändert.',
  tags: ['Excel VBA'], thema: 'Daten aus meinem Programm',
  kat: ['VBA und Makros', 'Daten aufbereiten'],
  bilder: { vorher: 'Die Excel-Liste mit neuen Preisen', nachher: 'Fertige Textdatei zum Einlesen', nachbau: true },
  datei: 'Preisänderungen.xlsx',
  schritte: [
    { t: 'Eine Excel-Liste mit neuen Preisen', ms: 2600 },
    { t: 'Das Makro fragt, ab wann die Preise gelten', ms: 3200, klick: '.d-btn' },
    { t: 'Nur die nötigen Spalten, einheitlich geschrieben', ms: 3400, klick: '.k-ok' },
    { t: 'Fertig: eine Textdatei zum Einlesen', ms: 5200 }
  ],
  html() {
    const d = [['20417', 'Bremsscheibe', '52.8', '52,80', '5-', '5,00', 'Regal 3'], ['20422', 'Ölfilter', '6.4', '6,40', '0', '0,00', 'Regal 1'], ['20431', 'Keilriemen', '17.9', '17,90', '10-', '10,00', 'bestellt'], ['20440', 'Zündkerze', '4.3', '4,30', '0', '0,00', 'Regal 2'], ['20456', 'Luftfilter', '11.2', '11,20', '5-', '5,00', ''], ['20463', 'Wischerblatt', '12.4', '12,40', '0', '0,00', 'Regal 3']];
    const weg = 'data-at="2:weg"';
    return `<div class="d-tool">${knopf('Importdatei erstellen')}<span class="d-hint">${f('2', 'Gültig ab 01.01.2027')}</span></div>` +
      blatt('s-imp', ['Nr.', ['Artikel', '', weg], ['Preis', 'r'], ['Rabatt', 'r'], ['Notiz', '', weg]], d.map(([n, a, p, pp, r, rr, x]) => ({ z: [z(n, '', 'data-at="2:da"'), z(a, '', weg), zw(p, pp, 2, 'r', 'data-at="2:da"'), zw(r, rr, 2, 'r', 'data-at="2:da"'), z(x, '', weg)] }))) +
      `<div class="d-foot"></div>
      <div class="d-dialog" data-in="1-2"><b>Gültig ab</b><span>01.01.2027</span>${knopf('OK', 'k-ok')}</div>
      <div class="d-neu d-text" data-in="3"><div class="d-neubar">Import.txt</div><pre>${d.map(r => `${r[0]}  01.01.2027  ${r[3].padStart(6)}  ${r[5].padStart(6)}`).join('\n')}</pre></div>`;
  }
}
];

/* ---------- Abspieler ---------- */
const PAUSE = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>', PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';
const KLICK_NACH = 900;
class Abspieler {
  constructor(wurzel, demo) {
    this.w = wurzel; this.sichtbar = false; this.spielt = !ruhig.matches; this.token = 0;
    wurzel.classList.add('player');
    this.lade(demo);
    new IntersectionObserver(e => { this.sichtbar = e[0].isIntersecting; this.lauf(); }, { threshold: .35 }).observe(wurzel);
    addEventListener('resize', () => { if (this.zeigerZiel) this.zeiger(this.zeigerZiel); });
  }
  lade(demo) {
    this.d = demo; this.token++;
    const n = demo.schritte.length;
    this.w.innerHTML = `<div class="d-win ${demo.app || 'xl'}"><div class="d-bar"><svg viewBox="0 0 24 24">${demo.app === 'bi' ? '<path d="M5 20V12M12 20V5M19 20v-6"/>' : '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 10h18M10 3v18"/>'}</svg><b>${esc(demo.datei)}</b><span>Erfundene Daten</span></div>
      <div class="d-stage" role="img" aria-label="${esc('Vorführung: ' + demo.titel + '. ' + demo.schritte.map(s => s.t).join('. '))}">${demo.html()}<svg class="d-cur" viewBox="0 0 24 24"><path d="M5 2l14 12-6.5.5L9.5 21z"/></svg><i class="d-ring"></i></div></div>
      <div class="d-ctrl"><button type="button" class="d-play"></button><div class="d-cap"><p></p><div class="d-segs">${demo.schritte.map((s, i) => `<button type="button" data-s="${i}" aria-label="Schritt ${i + 1} von ${n}: ${esc(s.t)}"><i></i></button>`).join('')}</div></div></div>`;
    this.b = this.w.querySelector('.d-stage');
    this.w.querySelector('.d-play').addEventListener('click', () => { this.spielt = !this.spielt; if (this.spielt && this.ende) this.start(0); this.knopf(); this.lauf(); });
    this.w.querySelectorAll('.d-segs button').forEach(k => k.addEventListener('click', () => { const s = +k.dataset.s; if (this.spielt) this.start(s); else this.zeige(s); }));
    this.knopf();
    if (this.spielt) this.start(0); else this.zeige(n - 1);
    this.lauf();
  }
  knopf() { const k = this.w.querySelector('.d-play'); k.innerHTML = this.spielt ? PAUSE : PLAY; k.setAttribute('aria-label', this.spielt ? 'Vorführung anhalten' : 'Vorführung abspielen'); }
  alle(sel) { return this.b.querySelectorAll(sel); }
  /* Standbild eines Schritts */
  zeige(s) { this.s = s; this.zeit = this.d.schritte[s].ms; this.fertig = true; this.ende = s === this.d.schritte.length - 1; this.stelle(s, true); this.ohneZeiger(); this.text(); this.balken(); }
  /* Schritt abspielen */
  start(s) {
    this.s = s; this.zeit = 0; this.ende = false; this.fertig = false;
    const st = this.d.schritte[s];
    if (s === 0 || this.stand !== s - 1) this.stelle(Math.max(0, s - 1), true);
    if (st.klick) { this.zeigerZiel = st.klick; this.zeiger(st.klick); } else { this.ohneZeiger(); this.fertig = true; if (s) this.stelle(s); }
    this.text(); this.balken();
  }
  text() { this.w.querySelector('.d-cap p').textContent = this.d.schritte[this.s].t; }
  balken() { this.w.querySelectorAll('.d-segs i').forEach((e, i) => { e.style.transform = `scaleX(${i < this.s ? 1 : i > this.s ? 0 : Math.min(1, this.zeit / this.d.schritte[i].ms)})`; }); }
  ohneZeiger() { this.zeigerZiel = null; this.b.querySelector('.d-cur').classList.remove('on'); }
  zeiger(sel) {
    const t = this.b.querySelector(sel), c = this.b.querySelector('.d-cur'); if (!t) return;
    const a = this.b.getBoundingClientRect(), r = t.getBoundingClientRect();
    const x = r.left - a.left + Math.min(r.width * .6, 90), y = r.top - a.top + r.height * .55;
    c.style.transform = `translate(${x}px,${y}px)`; c.classList.add('on');
    this.b.querySelector('.d-ring').style.cssText = `left:${x + 3}px;top:${y + 2}px`;
  }
  klick() {
    const t = this.b.querySelector(this.d.schritte[this.s].klick), r = this.b.querySelector('.d-ring');
    r.classList.remove('los'); void r.offsetWidth; r.classList.add('los');
    if (t) { t.classList.add('gedrueckt'); setTimeout(() => t.classList.remove('gedrueckt'), 260); }
  }
  /* Alle Elemente auf den Stand von Schritt s bringen */
  stelle(s, sofort) {
    const b = this.b; this.stand = s;
    if (sofort) b.classList.add('still');
    this.alle('[data-in]').forEach(e => { const [a, z] = e.dataset.in.split('-'); e.classList.toggle('on', s >= +a && (z === undefined || s < +z)); });
    [...this.alle('[data-at]')].forEach(e => e.dataset.at.split(' ').forEach(p => { const [k, c] = p.split(':'); if (c) e.classList.toggle(c, s >= +k); }));
    this.alle('[data-pos]').forEach(e => e.style.setProperty('--p', wert(e.dataset.pos, s)));
    this.alle('[data-w]').forEach(e => { e.style.width = wert(e.dataset.w, s) + '%'; });
    this.alle('[data-num]').forEach(e => { const z = +wert(e.dataset.num, s), v = e._v ?? z; e._v = z; this.gleite(e, v, z, x => { e.textContent = zahl(x); }, sofort); });
    if (this.d.linie) this.linie(s, sofort);
    if (sofort) { void b.offsetWidth; b.classList.remove('still'); }
  }
  gleite(e, von, bis, setze, sofort) {
    const t = e._t = (e._t || 0) + 1;
    if (sofort || ruhig.matches || von === bis) { setze(bis); return; }
    const t0 = performance.now(), lauf = n => { if (e._t !== t) return; const k = Math.min(1, (n - t0) / 1100), q = 1 - Math.pow(1 - k, 3); setze(von + (bis - von) * q); if (k < 1) requestAnimationFrame(lauf); };
    requestAnimationFrame(lauf);
  }
  linie(s, sofort) {
    const svg = this.b.querySelector('.d-chart svg'); let [w, max] = this.d.linie[s] || this.d.linie[2];
    const voll = w.length === 1 ? this.d.linie[1][0] : w;
    const ziel = voll.map(v => 104 - v / max * 84), alt = svg._y || ziel; svg._y = ziel;
    const x = i => 18 + i * 56.8;
    const male = k => {
      const y = ziel.map((v, i) => alt[i] + (v - alt[i]) * k);
      svg.querySelector('.ln').setAttribute('d', 'M' + y.map((v, i) => `${x(i).toFixed(1)} ${v.toFixed(1)}`).join('L'));
      svg.querySelector('.pts').innerHTML = y.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${v.toFixed(1)}" r="4"/>`).join('');
      const a = svg.querySelector('.v0'), z = svg.querySelector('.v1');
      a.setAttribute('x', x(0) - 5); a.setAttribute('y', y[0] - 11); a.textContent = zahl(voll[0]);
      z.setAttribute('x', x(5) + 6); z.setAttribute('y', y[5] - 11); z.textContent = zahl(voll[5]);
    };
    this.gleite(svg, 0, 1, male, sofort);
  }
  lauf() {
    const t = ++this.token; let vor = 0;
    if (!this.spielt || !this.sichtbar) return;
    const tick = n => {
      if (t !== this.token) return;
      const dt = vor ? Math.min(100, n - vor) : 0; vor = n; this.zeit += dt;
      const st = this.d.schritte[this.s];
      if (!this.fertig && this.zeit >= KLICK_NACH) { this.fertig = true; this.klick(); this.stelle(this.s); }
      if (this.zeit >= st.ms) this.start((this.s + 1) % this.d.schritte.length); else this.balken();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
window.DEMOS = DEMOS;
window.DemoBausteine = { f, z, zw, knopf, blatt };   // für kurse.js
window.Abspieler = Abspieler;
document.querySelectorAll('[data-demo]').forEach(e => { const d = DEMOS.find(x => x.id === e.dataset.demo); if (d) new Abspieler(e, d); });
})();
