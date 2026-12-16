/**
 * Empfang für die Website (Testbetrieb)
 * Nimmt Anfragen vom Formular an, speichert sie in einer Google-Tabelle,
 * legt Fotos und Sprachnachrichten in Google Drive ab, schickt dir eine Mail
 * und eine Bestätigungs-Mail. Liefert die Daten für dein Dashboard (mit Passwort).
 *
 * Einrichten: siehe Projektnotiz „Website Testbetrieb“ im Vault.
 */

// ===== Deine Einstellungen =====
const PASSWORT = 'HIER-DEIN-PASSWORT';     // Passwort für dein Dashboard, mindestens 12 Zeichen
const BENACHRICHTIGUNG_AN = 'HIER-DEINE-EMAIL'; // An diese Adresse geht bei jeder neuen Anfrage eine Mail
const BESTAETIGUNG_SENDEN = true;          // Bestätigungs-Mail an Kunden, die eine E-Mail angeben
const ABSENDER_NAME = 'Ömer';              // So heißt der Absender der Bestätigungs-Mail
const DASHBOARD_LINK = 'https://okarasu09.github.io/website-test/dashboard.html';

// ===== Ab hier nichts ändern =====
const SPALTEN = ['ID', 'Eingang', 'Status', 'Anliegen', 'Name', 'Betrieb', 'Branche', 'Größe', 'Telefon', 'E-Mail', 'Kontaktweg',
  'Themen', 'Problem', 'Häufigkeit', 'Dauer', 'Ziele', 'Ziel genauer', 'Dringlichkeit',
  'Lernstand', 'Lernthemen', 'Lernziel', 'Lernform', 'Geräte', 'Excel', 'Programme',
  'Dateien', 'Ordner', 'Notiz', 'Wiedervorlage', 'Wiedervorlage Text', 'Geändert'];
const FELDER = ['id', 'eingang', 'status', 'typ', 'name', 'firm', 'branche', 'groesse', 'phone', 'email', 'via',
  'topics', 'problem', 'freq', 'dur', 'goals', 'goal', 'dringlich',
  'level', 'lthemen', 'lernziel', 'lform', 'geraete', 'excel', 'tools',
  'dateien', 'ordner', 'note', 'wv', 'wvText', 'geaendert'];
const LISTEN = ['topics', 'goals', 'lthemen', 'geraete', 'tools'];
const STATUS = ['Neu', 'In Prüfung', 'Angebot gesendet', 'Pilot', 'Abgeschlossen', 'Kein Auftrag'];
const MAX_DATEIEN = 12;
const MAX_BYTES = 25 * 1024 * 1024;

/** Einmal von Hand ausführen: legt Tabelle und Ordner an und prüft die Push-Nachricht. */
function einrichten() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SHEET_ID')) {
    const ss = SpreadsheetApp.create('Website-Test Anfragen');
    const sh = ss.getSheets()[0];
    sh.setName('Anfragen');
    sh.appendRow(SPALTEN);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, SPALTEN.length).setFontWeight('bold');
    props.setProperty('SHEET_ID', ss.getId());
  }
  if (!props.getProperty('FOLDER_ID')) {
    const folder = DriveApp.createFolder('Website-Test Anfragen (Dateien)');
    props.setProperty('FOLDER_ID', folder.getId());
  }
  MailApp.getRemainingDailyQuota();
  const ok = benachrichtigen('Einrichtung erfolgreich', 'Benachrichtigungen kommen an.');
  Logger.log('Tabelle: ' + blatt().getParent().getUrl());
  Logger.log('Ordner: ' + ordner().getUrl());
  Logger.log(ok ? 'Benachrichtigung gesendet. Kam die Mail an?' : 'Benachrichtigung nicht gesendet: BENACHRICHTIGUNG_AN prüfen.');
  if (PASSWORT === 'HIER-DEIN-PASSWORT' || PASSWORT.length < 12) Logger.log('ACHTUNG: Bitte oben ein eigenes Passwort mit mindestens 12 Zeichen eintragen.');
}

function doGet() {
  return ContentService.createTextOutput('Empfang läuft.');
}

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return antwort({ ok: false, fehler: 'Ungültige Anfrage.' });
  }
  try {
    if (d.aktion === 'anfrage') return antwort(neueAnfrage(d));
    pruefePasswort(d.passwort);
    if (d.aktion === 'login') return antwort({ ok: true });
    if (d.aktion === 'liste') return antwort(liste());
    if (d.aktion === 'speichern') return antwort(speichern(d.id, d.felder || {}));
    if (d.aktion === 'datei') return antwort(datei(d.dateiId));
    return antwort({ ok: false, fehler: 'Unbekannte Aktion.' });
  } catch (err) {
    return antwort({ ok: false, fehler: String(err && err.message || err) });
  }
}

// ---------- Anfrage vom Formular ----------
function neueAnfrage(d) {
  const a = d.anfrage || {};
  if (d.website) return { ok: true, id: 'X' };                 // Spam-Falle: unsichtbares Feld ausgefüllt
  if (!(d.dauerMs > 4000)) throw new Error('Bitte das Formular normal ausfüllen.');
  const name = text(a.name, 80);
  const phone = text(a.phone, 40);
  const email = text(a.email, 120);
  if (!name) throw new Error('Name fehlt.');
  if (!phone && !email) throw new Error('Handynummer oder E-Mail fehlt.');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('E-Mail ungültig.');
  if (a.ok !== true) throw new Error('Einverständnis fehlt.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const jetzt = new Date();
    const id = 'A' + Utilities.formatDate(jetzt, 'Europe/Berlin', 'yyMMdd-HHmmss') + '-' + Math.floor(Math.random() * 900 + 100);
    const dateien = [];
    let ordnerUrl = '';
    const liste = Array.isArray(d.dateien) ? d.dateien.slice(0, MAX_DATEIEN) : [];
    let summe = 0;
    if (liste.length) {
      const sub = ordner().createFolder(Utilities.formatDate(jetzt, 'Europe/Berlin', 'yyyy-MM-dd HH-mm') + ' ' + name);
      ordnerUrl = sub.getUrl();
      liste.forEach(function (f, i) {
        const bytes = Utilities.base64Decode(String(f.daten || ''));
        summe += bytes.length;
        if (summe > MAX_BYTES) return;
        const art = ['foto', 'datei', 'sprache'].indexOf(f.art) >= 0 ? f.art : 'datei';
        const dateiname = text(f.name, 120) || ('Datei ' + (i + 1));
        const blob = Utilities.newBlob(bytes, text(f.mime, 80) || 'application/octet-stream', dateiname);
        const datei = sub.createFile(blob);
        dateien.push({ id: datei.getId(), name: dateiname, mime: blob.getContentType(), art: art, zu: text(f.zu, 20), sek: Number(f.sek) || 0 });
      });
    }
    const r = {
      id: id, eingang: Utilities.formatDate(jetzt, 'Europe/Berlin', 'yyyy-MM-dd HH:mm'), status: 'Neu',
      typ: text(a.typ, 60), name: name, firm: text(a.firm, 120), branche: text(a.branche, 60), groesse: text(a.groesse, 40),
      phone: phone, email: email, via: text(a.via, 20),
      topics: liste_(a.topics), problem: text(a.problem, 5000), freq: text(a.freq, 40), dur: text(a.dur, 40),
      goals: liste_(a.goals), goal: text(a.goal, 3000), dringlich: text(a.dringlich, 40),
      level: text(a.level, 40), lthemen: liste_(a.lthemen), lernziel: text(a.lernziel, 3000), lform: text(a.lform, 40),
      geraete: liste_(a.geraete), excel: text(a.excel, 60), tools: liste_(a.tools),
      dateien: JSON.stringify(dateien), ordner: ordnerUrl, note: '', wv: '', wvText: '', geaendert: ''
    };
    blatt().appendRow(FELDER.map(function (k) { return k === 'phone' && r[k] ? "'" + r[k] : zelle(r[k]); }));

    const thema = (r.typ === 'Excel lernen' ? r.lthemen : r.topics) || r.typ;
    benachrichtigen('Neue Anfrage', name + (r.branche ? ' · ' + r.branche : '') + (thema ? ' · ' + thema : ''));
    if (email && BESTAETIGUNG_SENDEN) bestaetigung(r, dateien.length);
    return { ok: true, id: id };
  } finally {
    lock.releaseLock();
  }
}

function bestaetigung(r, anzahl) {
  const lernen = r.typ === 'Excel lernen';
  const zeilen = ['- Anliegen: ' + (r.typ || 'offen')];
  if (lernen) {
    zeilen.push('- Themen: ' + (r.lthemen || 'offen'));
    zeilen.push('- Wie lernen: ' + (r.lform || 'offen'));
  } else {
    zeilen.push('- Thema: ' + (r.topics || 'offen'));
    if (r.freq) zeilen.push('- Wie oft: ' + r.freq + (r.dur ? ', jeweils ' + r.dur : ''));
    zeilen.push('- Fotos, Dateien und Sprachnachrichten: ' + anzahl);
  }
  const body = 'Hallo ' + r.name + ',\n\n' +
    'danke für deine Anfrage! Ich melde mich in der Regel innerhalb von 24 Stunden' + (r.via ? ' per ' + r.via : '') + '.\n\n' +
    'Das hast du mir geschickt:\n' + zeilen.join('\n') + '\n\n' +
    'Du musst nichts weiter tun. Wenn dir noch etwas einfällt, antworte einfach auf diese Mail.\n\n' +
    'Viele Grüße\n' + ABSENDER_NAME;
  try {
    MailApp.sendEmail({ to: r.email, subject: 'Deine Anfrage ist angekommen', body: body, name: ABSENDER_NAME });
  } catch (err) {
    Logger.log('Mail nicht gesendet: ' + err);
  }
}

// ---------- Dashboard ----------
function pruefePasswort(pw) {
  const cache = CacheService.getScriptCache();
  const fehl = Number(cache.get('fehlversuche') || 0);
  if (fehl >= 10) throw new Error('Zu viele Fehlversuche. Bitte in 15 Minuten erneut versuchen.');
  if (PASSWORT === 'HIER-DEIN-PASSWORT' || PASSWORT.length < 12) throw new Error('Im Skript ist noch kein eigenes Passwort eingetragen.');
  if (String(pw || '') !== PASSWORT) {
    cache.put('fehlversuche', String(fehl + 1), 900);
    throw new Error('Passwort falsch.');
  }
}

function liste() {
  const sh = blatt();
  const werte = sh.getDataRange().getValues();
  const kopf = werte.shift();
  const idx = FELDER.map(function (k, i) { return kopf.indexOf(SPALTEN[i]); });
  const rows = werte.filter(function (z) { return z[idx[0]]; }).map(function (z) {
    const o = {};
    FELDER.forEach(function (k, i) {
      let v = idx[i] >= 0 ? z[idx[i]] : '';
      if (Object.prototype.toString.call(v) === '[object Date]') v = Utilities.formatDate(v, 'Europe/Berlin', k === 'wv' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm');
      v = String(v === null || v === undefined ? '' : v);
      if (LISTEN.indexOf(k) >= 0) v = v ? v.split('; ') : [];
      if (k === 'dateien') { try { v = JSON.parse(v || '[]'); } catch (err) { v = []; } }
      o[k] = v;
    });
    return o;
  }).reverse();
  return { ok: true, anfragen: rows, tabelle: sh.getParent().getUrl(), ordner: ordner().getUrl() };
}

function speichern(id, felder) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sh = blatt();
    const werte = sh.getDataRange().getValues();
    const kopf = werte[0];
    const spId = kopf.indexOf('ID');
    for (let i = 1; i < werte.length; i++) {
      if (String(werte[i][spId]) !== String(id)) continue;
      const erlaubt = { status: 'Status', note: 'Notiz', wv: 'Wiedervorlage', wvText: 'Wiedervorlage Text' };
      Object.keys(erlaubt).forEach(function (k) {
        if (!(k in felder)) return;
        let v = text(felder[k], 5000);
        if (k === 'status' && STATUS.indexOf(v) < 0) return;
        if (k === 'wv' && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
        sh.getRange(i + 1, kopf.indexOf(erlaubt[k]) + 1).setValue(k === 'wv' ? v : zelle(v));
      });
      sh.getRange(i + 1, kopf.indexOf('Geändert') + 1).setValue(Utilities.formatDate(new Date(), 'Europe/Berlin', 'yyyy-MM-dd HH:mm'));
      return { ok: true };
    }
    throw new Error('Anfrage nicht gefunden.');
  } finally {
    lock.releaseLock();
  }
}

function datei(id) {
  const f = DriveApp.getFileById(String(id));
  const wurzel = PropertiesService.getScriptProperties().getProperty('FOLDER_ID');
  let erlaubt = false;
  const p1 = f.getParents();
  while (p1.hasNext()) {
    const p = p1.next();
    if (p.getId() === wurzel) erlaubt = true;
    const p2 = p.getParents();
    while (p2.hasNext()) if (p2.next().getId() === wurzel) erlaubt = true;
  }
  if (!erlaubt) throw new Error('Kein Zugriff auf diese Datei.');
  const b = f.getBlob();
  return { ok: true, mime: b.getContentType(), daten: Utilities.base64Encode(b.getBytes()), name: f.getName(), url: f.getUrl() };
}

// ---------- Hilfsfunktionen ----------
function blatt() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) throw new Error('Noch nicht eingerichtet: Funktion „einrichten“ einmal ausführen.');
  return SpreadsheetApp.openById(id).getSheetByName('Anfragen');
}
function ordner() {
  const id = PropertiesService.getScriptProperties().getProperty('FOLDER_ID');
  if (!id) throw new Error('Noch nicht eingerichtet: Funktion „einrichten“ einmal ausführen.');
  return DriveApp.getFolderById(id);
}
function benachrichtigen(titel, nachricht) {
  if (!BENACHRICHTIGUNG_AN || BENACHRICHTIGUNG_AN === 'HIER-DEINE-EMAIL') return false;
  try {
    MailApp.sendEmail({
      to: BENACHRICHTIGUNG_AN, name: 'Website-Test', subject: 'Website: ' + titel,
      body: nachricht + '\n\nDashboard: ' + DASHBOARD_LINK
    });
    return true;
  } catch (err) {
    Logger.log('Benachrichtigung fehlgeschlagen: ' + err);
    return false;
  }
}
function antwort(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function text(v, max) {
  return String(v === null || v === undefined ? '' : v).trim().slice(0, max || 500);
}
function liste_(v) {
  return Array.isArray(v) ? v.map(function (x) { return text(x, 80).replace(/;/g, ','); }).filter(String).join('; ') : '';
}
function zelle(v) {
  const s = String(v === null || v === undefined ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
