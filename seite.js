/* Gemeinsam für alle öffentlichen Seiten: Name, Kontaktlinks und Menü auf dem Handy.
   Name, WhatsApp und E-Mail stehen in config.js. Leere Kontaktwege bleiben ausgeblendet. */
(() => {
const cfg = window.SEITE || {};
const alle = s => document.querySelectorAll(s);
if (cfg.MARKE) alle('.marke').forEach(e => { e.textContent = cfg.MARKE; });

const nummer = String(cfg.WHATSAPP || '').replace(/\D/g, '');
if (nummer) document.body.classList.add('mit-wa');   // Platz für den schwebenden Knopf
if (nummer) alle('[data-wa]').forEach(a => {
  a.href = 'https://wa.me/' + nummer + '?text=' + encodeURIComponent('Hallo Ömer, ich habe eine Frage zu Excel.');
  a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
});
if (cfg.EMAIL) alle('[data-mail]').forEach(a => { a.href = 'mailto:' + cfg.EMAIL; a.hidden = false; });

const knopf = document.querySelector('.menue'), nav = document.querySelector('.navl');
if (knopf && nav) {
  const setze = offen => { nav.classList.toggle('offen', offen); knopf.setAttribute('aria-expanded', String(offen)); };
  knopf.addEventListener('click', () => setze(!nav.classList.contains('offen')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setze(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) setze(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('offen')) { setze(false); knopf.focus(); } });
}
})();
