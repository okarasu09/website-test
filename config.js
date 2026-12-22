// Einstellungen der Website. Nur diese Datei muss angepasst werden.
window.SEITE = {
  // Web-App-URL aus Google Apps Script (endet auf /exec)
  ENDPOINT: 'https://script.google.com/macros/s/AKfycbyMNGKCRG3q7MAEkrR46PaTjC62bKZEzTKzQqhFmBmWUwrm-S4i2seJiMz5HAVzNiT-/exec',
  // Name oben links und in der Fußzeile, bis der Gewerbename feststeht
  MARKE: 'Excel-Hilfe von Ömer',
  // WhatsApp-Nummer mit Ländervorwahl ohne + und Leerzeichen, z. B. 4915112345678. Leer = kein WhatsApp-Knopf
  WHATSAPP: '',
  // Geschäftliche E-Mail-Adresse, z. B. 'hallo@meinedomain.de'. Leer = kein E-Mail-Link
  EMAIL: '',
  // Foto für „Über mich“, z. B. 'foto.jpg' (Datei in denselben Ordner legen). Leer = Initiale
  FOTO: '',
  // Preis für alle drei Kurse. Leer = „Wird noch festgelegt“. Inhalte stehen in kurse.js
  KURSE_PREIS: '',
  // Hinweis neben der Kurs-Überschrift. Leer = kein Hinweis (sobald es Termine gibt)
  KURSE_HINWEIS: 'In Vorbereitung',
  // Kostenlose Pilotprojekte: true = Startphase läuft, false = Angebot verschwindet überall von der Startseite
  PILOT: true,
  // Kundenstimmen, nur echte und mit Erlaubnis. Leer = Bereich bleibt ausgeblendet
  // Aufbau: { text: 'Was gesagt wurde', name: 'Vorname', betrieb: 'Kfz-Werkstatt' },
  STIMMEN: []
};
