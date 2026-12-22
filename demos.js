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

/* ---------- Die sechs Projekte ---------- */
const DEMOS = [
{
  id: 'preise', titel: 'Preiserhöhungen sofort sehen', kurz: 'Preislisten vergleichen',
  text: 'Jeden Monat kommt eine neue Preisliste. Excel gleicht sie mit unseren Preisen ab und rechnet die Erhöhung in Euro und Prozent aus.',
  dich: 'Neue Liste vom Großhändler rein, und du siehst, welche Teile teurer geworden sind.',
  tags: ['Power Query', 'Formeln'], fakt: 'Jeden Monat im Einsatz', thema: 'Daten aus meinem Programm',
  icon: '<path d="M4 17l5-6 4 3 7-9"/><path d="M15 5h5v5"/>', datei: 'Preisvergleich.xlsx',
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
  id: 'nummern', titel: 'Artikelnummern automatisch zuordnen', kurz: 'Zwei Listen verbinden',
  text: 'Jeder Lieferant schreibt Artikelnummern anders. Ein Makro erkennt sie trotzdem und trägt die eigene Nummer ein. Unklare Fälle markiert es zum Prüfen.',
  dich: 'Lieferantenliste und eigene Liste passen zusammen, ohne Suchen von Hand.',
  tags: ['VBA-Makro'], fakt: 'Im Einsatz', thema: 'Daten aus meinem Programm',
  icon: '<path d="M9 15l6-6"/><path d="M11 6l1.5-1.5a4 4 0 0 1 6 6L17 12M13 18l-1.5 1.5a4 4 0 0 1-6-6L7 12"/>', datei: 'Zuordnung.xlsm',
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
  id: 'pruefung', titel: 'Fehler in den Daten finden', kurz: 'Automatische Prüfung',
  text: 'Eine Prüfroutine kontrolliert Zehntausende Datensätze nach festen Regeln. Heraus kommt eine Liste zum Abarbeiten.',
  dich: 'Fehlende Rechnungsnummern oder doppelte Kunden fallen auf, bevor sie Ärger machen.',
  tags: ['Power Query', 'VBA-Makro'], fakt: 'Unter 5 statt über 20 Minuten Laufzeit', thema: 'Daten aus meinem Programm',
  icon: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11l2 2 4-4"/>', datei: 'Prüfroutine.xlsx',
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
  id: 'dateien', titel: 'Viele Dateien, eine Übersicht', kurz: 'Dateien zusammenführen',
  text: 'Jeder im Team bewertet Lieferanten in einer eigenen Datei. Ein Makro liest alle ein, rechnet den Durchschnitt und zeigt die besten und schwächsten.',
  dich: 'Stundenzettel oder Monatsdateien landen in einer Gesamtübersicht.',
  tags: ['VBA-Makro'], fakt: 'Einmal im Jahr, für den ganzen Einkauf', thema: 'Auswertungen & Übersichten',
  icon: '<path d="M3 5h6v5H3zM15 5h6v5h-6zM9 15h6v5H9z"/><path d="M6 10v2h12v-2M12 12v3"/>', datei: 'Gesamtübersicht.xlsm',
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
  id: 'bericht', titel: 'Fortschritt auf einen Blick', kurz: 'Interaktiver Bericht',
  text: 'Der Bericht zeigt Woche für Woche, was erledigt ist und was offen bleibt. Ein Klick auf ein Thema filtert alles andere mit.',
  dich: 'Umsatz, Material oder offene Rechnungen, ohne jedes Mal neu zu rechnen.',
  tags: ['Power BI'], fakt: 'Jede Woche ein neuer Stand', thema: 'Auswertungen & Übersichten',
  icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', datei: 'Wochenbericht', app: 'bi',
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
  id: 'werkzeuge', titel: 'Eigene Knöpfe in Excel', kurz: 'Eigene Knöpfe',
  text: 'Meine Makros liegen in einer eigenen Registerkarte: ein Knopf je Aufgabe, dazu eine Anleitung auf einer Seite.',
  dich: 'Auch deine Vertretung kommt damit zurecht.',
  tags: ['VBA-Makro', 'Excel-Add-in'], fakt: 'Im Einsatz', thema: 'Etwas anderes',
  icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 14h3M14 14h3"/>', datei: 'Export.xlsx',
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
window.DemoBausteine = { f, z, knopf, blatt };   // für kurse.js
window.Abspieler = Abspieler;
document.querySelectorAll('[data-demo]').forEach(e => { const d = DEMOS.find(x => x.id === e.dataset.demo); if (d) new Abspieler(e, d); });
})();
