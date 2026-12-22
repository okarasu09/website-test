# Website Testbetrieb

Öffentliche Seiten: Startseite mit Anfrageformular (`index.html`, `app.js`), Projekte (`projekte.html`), Schulungen (`schulungen.html`). Dazu das Dashboard (`dashboard.html`, mit Passwort).

| Datei | Wofür |
|---|---|
| `config.js` | Alle Einstellungen: Empfang, Name, WhatsApp, E-Mail, Foto, Kurspreis, Pilotangebot, Kundenstimmen |
| `seite.js` | Gemeinsames für alle öffentlichen Seiten: Name, Kontaktlinks, Handy-Menü |
| `demos.js`, `demos.css` | Projekte: Texte, Themen für den Filter und animierte Vorführungen. Nur erfundene Daten verwenden |
| `bilder/` | Vorher/Nachher-Bilder der Projekte, direkt aus Excel erzeugt (`erzeugen.ps1`, danach `zuschneiden.py`) |
| `kurse.js` | Die drei Kurse. Leere Felder erscheinen als „Folgt noch“ |
| `style.css`, `dashboard.css` | Gestaltung der Website und des Dashboards |
| `google/Code.gs` | Empfang über Google Apps Script. Passwort und Mail-Adresse werden erst im eigenen Google-Konto eingetragen |

**Neues Projekt:** in `demos.js` einen Eintrag nach dem Muster der anderen anlegen (`dich`, `lage`, `problem`, `loesung`, `ergebnis`, `tags`, `thema`, `kat`, `bilder`). Dazu zwei Bilder `bilder/<id>-vorher.webp` und `bilder/<id>-nachher.webp`, 1120 × 560 Pixel. `kunde: true` nur bei echten Kundenprojekten.

**Kundenstimmen:** nur echte und mit Erlaubnis in `config.js` unter `STIMMEN`. Solange leer, bleibt der Bereich ausgeblendet.

Doku und Einrichtungsanleitung: Projektnotiz „Website Testbetrieb“ im Vault.
