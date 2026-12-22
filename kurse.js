/* Die drei Kurse (Startseite, schulungen.html und Formular).
   PLATZHALTER: Inhalte und Dauer sind geplant, nicht endgültig. Hier ändern, dann stimmt es überall.
   stufe = Niveau, fuer = Zielgruppe, ziel = Lernziel, kennst = Text im Formular bei „Wie gut kennst du Excel?“
   Leere Felder ('' oder []) zeigt die Kursseite als „Folgt noch“. Gleich viele Inhalte je Kurs, dann bleiben die Karten gleich hoch.
   Preis und Hinweis für alle Kurse stehen in config.js. Musterübungen nur mit erfundenen Daten.
   Die Musterübungen nutzen die Bausteine aus demos.js, dort steht auch, was data-in, data-at usw. bedeuten. */
(() => {
const { f, z, zw, knopf, blatt } = window.DemoBausteine;

window.KURSE = [
{
  id: 'grundlagen', stufe: 'Anfänger', n: 1, titel: 'Excel Grundlagen',
  kurz: 'Listen anlegen, rechnen und sortieren.',
  fuer: 'Du hast bisher wenig oder gar nicht mit Excel gearbeitet.',
  kennst: 'Bisher kaum oder gar nicht benutzt.',
  voraus: 'Keine',
  dauer: 'Geplant: 3 × 90 Minuten',
  format: 'Einzeln oder kleine Gruppe',
  inhalte: ['Grundlagen der Bedienung', 'Tabellen anlegen und formatieren', 'Einfache Formeln', 'Erste Berechnungen', 'Sortieren und filtern', 'Erste kleine Auswertung'],
  ziel: 'Du führst deine eigene Kassen- oder Ausgabenliste.',
  bild: '<rect x="70" y="14" width="180" height="112" rx="12" class="s-c"/><rect x="70" y="14" width="180" height="112" rx="12" fill="none" stroke="var(--line)" stroke-width="2"/><path d="M82 14h156a12 12 0 0 1 12 12v12H70V26a12 12 0 0 1 12-12z" class="s-g"/><g class="s-l"><rect x="84" y="50" width="62" height="7" rx="3"/><rect x="200" y="50" width="36" height="7" rx="3"/><rect x="84" y="68" width="48" height="7" rx="3"/><rect x="206" y="68" width="30" height="7" rx="3"/><rect x="84" y="86" width="70" height="7" rx="3"/><rect x="196" y="86" width="40" height="7" rx="3"/></g><rect x="172" y="99" width="104" height="34" rx="10" class="s-g"/><text x="224" y="121" text-anchor="middle" class="t-w" style="font-size:14px">=SUMME</text>',
  datei: 'Vereinskasse.xlsx',
  schritte: [
    { t: 'Eine Liste, wie sie jeder anfängt', ms: 2400 },
    { t: 'Ein Klick macht daraus eine Tabelle', ms: 3000, klick: '.d-btn' },
    { t: 'Eine Formel für die Summe', ms: 2600 },
    { t: 'Enter drücken, fertig gerechnet', ms: 2600 },
    { t: 'Sortiert: die größte Ausgabe steht oben', ms: 4600, klick: '.k-sort' }
  ],
  html() {
    const d = [['03.11.', 'Porto', '8,40', 4], ['05.11.', 'Hallenmiete', '120,00', 1], ['12.11.', 'Getränke', '64,50', 3], ['19.11.', 'Trikots', '186,00', 0], ['26.11.', 'Bälle', '89,90', 2]];
    return `<div class="d-tool">${knopf('Als Tabelle formatieren')}</div>` +
      blatt('s-kasse', ['Datum', 'Wofür', ['Betrag € <b class="k-sort" data-in="1">▾</b>', 'r']], [
        ...d.map(([a, b, c, p], i) => ({ pos: `0:${i} 4:${p}`, cls: 'zeile', z: [z(a), z(b), z(c, 'r', 'data-at="2:bereich 3:frei"')] })),
        { pos: '0:5', at: '2:summe', z: [z(f('2', 'Summe')), z(''), zw('', '<i data-in="2-3">=SUMME(C2:C6)</i><i data-in="3">468,80</i>', 2, 'r')] }
      ]).replace('class="d-sheet s-kasse"', 'class="d-sheet s-kasse" data-at="1:tabelle"') +
      `<div class="d-foot"></div>`;
  }
},
{
  id: 'fortgeschritten', stufe: 'Mittelstufe', n: 2, titel: 'Excel für Fortgeschrittene',
  kurz: 'XVERWEIS, Pivot und Power Query.',
  fuer: 'Du arbeitest schon mit Excel und willst mehr herausholen.',
  kennst: 'Ich arbeite regelmäßig damit.',
  voraus: 'Einfache Formeln wie SUMME',
  dauer: 'Geplant: 3 × 90 Minuten',
  format: 'Einzeln oder kleine Gruppe',
  inhalte: ['Fortgeschrittene Formeln', 'XVERWEIS und WENN', 'Pivot-Tabellen', 'Bedingte Formatierung', 'Daten bereinigen', 'Erste Schritte in Power Query'],
  ziel: 'Du baust deine Monatsübersicht selbst und aktualisierst sie nur noch.',
  bild: '<rect x="60" y="14" width="200" height="112" rx="12" class="s-c"/><rect x="60" y="14" width="200" height="112" rx="12" fill="none" stroke="var(--line)" stroke-width="2"/><rect x="74" y="26" width="34" height="16" rx="8" class="s-g"/><g class="s-m"><rect x="114" y="26" width="34" height="16" rx="8"/><rect x="154" y="26" width="34" height="16" rx="8"/></g><g class="s-g"><rect x="80" y="92" width="24" height="22" rx="4"/><rect x="114" y="76" width="24" height="38" rx="4"/><rect x="148" y="84" width="24" height="30" rx="4"/><rect x="182" y="58" width="24" height="56" rx="4"/></g><rect x="216" y="46" width="24" height="68" rx="4" class="s-co"/>',
  datei: 'Aufträge 2026.xlsx',
  schritte: [
    { t: 'Eine lange Liste mit 480 Aufträgen', ms: 2600 },
    { t: 'Pivot: nach Gruppe zusammengefasst', ms: 3200, klick: '.d-btn' },
    { t: 'Balken zeigen, was wirklich zählt', ms: 3000 },
    { t: 'Ein Klick filtert auf das letzte Quartal', ms: 5000, klick: '.k-q4' }
  ],
  html() {
    const l = [['12.01.', 'Reifen', '412,00'], ['15.01.', 'Bremsen', '286,50'], ['21.01.', 'Öl und Filter', '94,90'], ['02.02.', 'Reifen', '398,00'], ['09.02.', 'Elektrik', '152,30'], ['11.02.', 'Bremsen', '301,00']];
    const p = [['Reifen', 18400, 8200], ['Bremsen', 12600, 3100], ['Öl und Filter', 9200, 2400], ['Elektrik', 6800, 1900]];
    return `<div class="d-tool">${knopf('PivotTable einfügen')}<span class="d-hint">480 Zeilen</span></div>` +
      blatt('s-auf', ['Datum', 'Gruppe', ['Betrag €', 'r']], l.map(r => ({ z: [z(r[0]), z(r[1]), z(r[2], 'r')] }))) +
      `<div class="d-foot">… und 474 weitere</div>
      <div class="d-pivot" data-in="1">
        <div class="d-slicer"><span class="alle" data-at="3:aus">Ganzes Jahr</span><span>Q1</span><span>Q2</span><span>Q3</span><span class="k-q4" data-at="3:an">Q4</span></div>
        <div class="d-prow kopf"><span>Gruppe</span><u></u><b>Umsatz €</b></div>
        ${p.map(([n, a, b]) => `<div class="d-prow"><span>${n}</span><u><s data-w="0:0 2:${a / 184} 3:${b / 82}"></s></u><b data-num="0:${a} 3:${b}">${a}</b></div>`).join('')}
        <div class="d-prow summe"><span>Gesamt</span><u></u><b data-num="0:47000 3:15600">47000</b></div>
      </div>`;
  }
},
{
  id: 'automatisierung', stufe: 'Fortgeschrittene', n: 3, titel: 'Excel Automatisierung',
  kurz: 'Eigene Makros und Schaltflächen.',
  fuer: 'Du willst wiederkehrende Arbeiten in Excel automatisieren.',
  kennst: 'Sicher, jetzt will ich automatisieren.',
  voraus: 'Sicherer Umgang mit Formeln',
  dauer: 'Geplant: 4 × 90 Minuten',
  format: 'Einzeln oder kleine Gruppe',
  inhalte: ['Grundlagen von VBA', 'Makros aufzeichnen und bearbeiten', 'Eigene Makros entwickeln', 'Schaltflächen einbauen', 'Fehler abfangen', 'Beispiele aus der Praxis'],
  ziel: 'Eine deiner wiederkehrenden Aufgaben läuft auf Knopfdruck.',
  bild: '<g class="s-c" stroke="var(--line)" stroke-width="2"><rect x="44" y="18" width="46" height="30" rx="7"/><rect x="44" y="55" width="46" height="30" rx="7"/><rect x="44" y="92" width="46" height="30" rx="7"/></g><g class="s-m"><rect x="53" y="30" width="28" height="6" rx="3"/><rect x="53" y="67" width="28" height="6" rx="3"/><rect x="53" y="104" width="28" height="6" rx="3"/></g><path d="M96 33c26 0 18 37 44 37M96 70h44M96 107c26 0 18-37 44-37" fill="none" stroke="var(--g)" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/><rect x="146" y="40" width="130" height="60" rx="16" class="s-g"/><path d="M172 58l20 12-20 12z" class="s-on"/><g class="s-on"><rect x="204" y="59" width="52" height="7" rx="3"/><rect x="204" y="74" width="36" height="7" rx="3"/></g>',
  datei: 'Export bereinigen.xlsm',
  schritte: [
    { t: 'Ein Export, mit dem man nicht rechnen kann', ms: 2800 },
    { t: 'Dein Makro wirft leere Zeilen raus', ms: 2800, klick: '.k-ber' },
    { t: 'Datum, Namen und Beträge werden einheitlich', ms: 3200 },
    { t: 'Nächster Monat: ein Klick holt die neuen Zeilen', ms: 5200, klick: '.k-akt' }
  ],
  html() {
    const d = [['5.11.26', '05.11.2026', 'meier', 'Meier', '120 EUR', '120,00', '0:0'], null, ['2026-11-12', '12.11.2026', 'SCHULZ', 'Schulz', '89.5', '89,50', '0:2 1:1'], ['19/11/26', '19.11.2026', '&nbsp; Yilmaz', 'Yilmaz', '1240,-', '1.240,00', '0:3 1:2']];
    const neu = [['03.12.2026', 'Becker', '64,90', 3], ['10.12.2026', 'Meier', '210,00', 4]];
    return `<div class="d-tool">${knopf('Bereinigen', 'k-ber')}${knopf('Neue Daten', 'k-akt hell')}<span class="d-hint">${f('3', '2 neue Zeilen')}</span></div>` +
      blatt('s-pq', ['Datum', 'Kunde', ['Betrag €', 'r']], [
        ...d.map(r => r ? { pos: r[6], at: '2:sauber', z: [zw(r[0], r[1], 2), zw(r[2], r[3], 2), zw(r[4], r[5], 2, 'r')] } : { pos: '0:1', at: '1:raus', z: [z(''), z(''), z('')] }),
        ...neu.map(([a, b, c, p]) => ({ pos: `0:${p}`, cls: 'neu', at: '3:da', z: [z(a), z(b), z(c, 'r')] }))
      ]) +
      `<div class="d-foot d-haken">${f('1', '✓ Leere Zeilen')}${f('2', '✓ Datum')}${f('2', '✓ Namen')}${f('2', '✓ Beträge')}</div>`;
  }
}
];
})();
