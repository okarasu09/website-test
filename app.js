{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const CFG=Object.assign({ENDPOINT:'',MARKE:'Excel-Hilfe',WHATSAPP:'',FOTO:''},window.SEITE||{});
const K_DRAFT='eh-entwurf-v1';
const T_START=Date.now();

/* ---------- Website ---------- */
$$('.marke').forEach(e=>{e.textContent=CFG.MARKE});
if(CFG.FOTO){const f=$('#foto');f.innerHTML='';const im=document.createElement('img');im.src=CFG.FOTO;im.alt='Foto von Ömer';f.appendChild(im)}
if(CFG.WHATSAPP){const n=String(CFG.WHATSAPP).replace(/\D/g,'');$$('[data-wa]').forEach(a=>{a.href='https://wa.me/'+n+'?text='+encodeURIComponent('Hallo Ömer, ich habe eine Frage zu Excel.');a.target='_blank';a.rel='noopener';a.hidden=false})}

const CASES=[
 ['Neue Preisliste, sofort sehen, was teurer wird','Jeden Monat kommt eine neue Preisliste. Ein Abgleich mit unseren Daten zeigt automatisch die Erhöhung in Euro und Prozent. Vorher lief das von Hand mit Filtern, SVERWEIS und Hilfsspalten.','Neue Preisliste vom Großhändler? Du siehst auf einen Blick, welche Teile teurer geworden sind.'],
 ['Zahlen aus vielen Dateien in einer Übersicht','Viele Kolleginnen und Kollegen bewerten Lieferanten, jeder in einer eigenen Datei. Ein Makro sammelt alles ein, rechnet Durchschnitte und erstellt Listen der besten und schwächsten Lieferanten.','Die Stundenzettel deiner Leute oder deine Monatsdateien landen automatisch in einer Gesamtübersicht.'],
 ['Fehler finden, bevor sie Ärger machen','Eine Prüfroutine kontrolliert regelmäßig Zehntausende Datensätze nach festen Regeln. Nach einer Optimierung läuft sie in unter 5 statt über 20 Minuten.','Fehlende Rechnungsnummern, doppelte Einträge oder unvollständige Kundendaten werden automatisch markiert.'],
 ['Export rein, fertige Liste raus','Rohdaten aus dem ERP-System werden automatisch aufbereitet und in eine Importdatei umgewandelt, statt jeden Preis einzeln einzutippen.','Der Export aus Kasse, Shop oder Warenwirtschaft wird mit einem Klick zur fertigen Auswertung.'],
 ['Fristen automatisch im Blick','In einer Vertragsliste werden abgelaufene Einträge automatisch markiert, nach Farben sortiert und separat aufgelistet.','Fällige Termine, Garantien oder Wartungen werden automatisch farbig markiert.'],
 ['Ein Knopf statt zehn Schritte','Alle Werkzeuge meines Teams liegen in einer eigenen Registerkarte in Excel. Zu jedem gibt es eine Anleitung auf einer Seite.','Auch deine Mitarbeiter oder deine Vertretung können die Lösung bedienen.']
];
$('#caselist').innerHTML=CASES.map(([t,a,d])=>`<article class="case"><h3>${esc(t)}</h3><div><small>Im Beruf</small><p>${esc(a)}</p></div><div class="you"><small>Für dich</small><p>${esc(d)}</p></div></article>`).join('');
const FAQ=[
 ['Was kostet das?','Das Erstgespräch und meine Einschätzung sind kostenlos. In der Startphase mache ich die ersten Projekte kostenlos, gegen ehrliches Feedback. Danach bekommst du vor Beginn einen Festpreis.'],
 ['Muss ich mich mit Excel auskennen?','Nein. Ich erkläre dir die Lösung so, dass du sie allein bedienen kannst, und schreibe dir eine Anleitung auf einer Seite dazu. Wenn du selbst sicherer werden willst, gibt es auch Schulungen.'],
 ['Brauche ich neue Software?','Meistens nicht. Ich baue mit dem, was du schon hast, vor allem mit Excel. Wenn eine fertige App oder das Programm deines Steuerberaters besser passt, sage ich dir das ehrlich.'],
 ['Funktioniert das auch auf dem Mac oder Handy?','Das kommt auf die Lösung an. Makros laufen am zuverlässigsten in Excel auf einem Windows-PC. Darum frage ich im Formular nach deinen Geräten und plane die Lösung passend dazu.'],
 ['Was passiert mit meinen Daten?','Ich nutze deine Angaben nur für deine Anfrage und gebe sie nicht weiter. Für die Einschätzung reicht ein Foto, auf dem Kundennamen abgedeckt sind.'],
 ['Was ist, wenn sich später etwas ändert?','Kleine Anpassungen sind kein Problem. Wenn du willst, betreue ich deine Lösung auch dauerhaft.'],
 ['Wie schnell meldest du dich?','In der Regel innerhalb von 24 Stunden, per Anruf, WhatsApp oder E-Mail, wie es dir lieber ist.'],
 ['Kommst du auch vorbei?','Ja, im Raum Würzburg. Sonst geht alles per Telefon oder Videocall mit Bildschirm teilen.']
];
$('#faqlist').innerHTML=FAQ.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
let toastT=null;
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{el.hidden=true},4500)}

/* ---------- Optionen ---------- */
const TYP=[['Etwas automatisieren lassen','Eine Aufgabe soll schneller oder von allein gehen.','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18M13 14l2 2 4-4"/>'],['Excel lernen','Ich will selbst sicherer mit Excel werden.','<path d="M2 8l10-5 10 5-10 5z"/><path d="M6 10v5c3 3 9 3 12 0v-5"/>'],['Weiß ich noch nicht','Ich habe ein Problem und weiß nicht, was passt.','<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>']];
const BRANCHE=['Kfz & Werkstatt','Handwerk & Bau','Handel & Onlineshop','Gastronomie','Dienstleistung & Büro','Verein','Privat','Etwas anderes'];
const GROESSE=['Nur ich','2–5 Personen','6–20 Personen','Mehr als 20'];
const TOPICS=['Rechnungen & Belege','Buchhaltung & Steuerberater','Stundenzettel & Arbeitszeiten','Angebote & Rechnungen schreiben','Lager & Material','Auswertungen & Übersichten','Daten aus meinem Programm','Etwas anderes'];
const FREQ={'Täglich':250,'Jede Woche':52,'Jeden Monat':12,'Jedes Quartal':4,'Unregelmäßig':0};
const DUR={'15 Min.':.25,'30 Min.':.5,'1 Std.':1,'2 Std. oder mehr':2,'Weiß ich nicht':0};
const GOALS=['Eine fertige Liste für den Steuerberater','Weniger abtippen','Alles auf einen Blick','Fehler vermeiden','Weiß ich noch nicht'];
const DRING=['Eilt','In den nächsten Wochen','Kein Zeitdruck'];
const LEVEL=['Ganz am Anfang','Grundlagen sitzen','Fortgeschritten'];
const LTHEMEN=['Grundlagen & Bedienung','Formeln (z. B. SVERWEIS)','Tabellen, Filter & Sortieren','Pivot-Tabellen','Diagramme','Makros & Automatisierung','Power Query'];
const LFORM=['Einzeln vor Ort','Einzeln online','Kleine Gruppe'];
const GERAETE=['Windows-PC oder Laptop','Mac','Tablet','Nur Handy'];
const EXCEL=['Microsoft 365 (Abo)','Ältere Version (2019 oder früher)','Nur im Browser oder am Handy','Kein Excel','Weiß ich nicht'];
const TOOLS=['Papier & Stift','Programm vom Steuerberater (z. B. DATEV)','Branchen-Software','Kasse oder Shopsystem','Handy-Apps'];
const VIA=['Anruf','WhatsApp','E-Mail'];
const P_AUTO=['typ','betrieb','thema','problem','haeufig','ziel','beispiel','technik','kontakt'];
const P_LERN=['typ','betrieb','lernen','lernziel','lernform','technik','kontakt'];
const LERN='Excel lernen';
const pad=n=>String(n).padStart(2,'0');
const tfmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
const hours=(f,d)=>{const a=FREQ[f],b=DUR[d];if(!a||!b)return null;return{h:Math.round(a*b),min:d==='2 Std. oder mehr'}};
const htxt=x=>x?`${x.min?'mind. ':'ca. '}${x.h} Std./Jahr`:'';

/* ---------- Formular ---------- */
const blank=()=>({step:0,typ:'',branche:'',groesse:'',topics:[],problem:'',freq:'',dur:'',goals:[],goal:'',dringlich:'',level:'',lthemen:[],lernziel:'',lform:'',geraete:[],excel:'',tools:[],name:'',firm:'',phone:'',email:'',via:'WhatsApp',ok:false,done:false});
let S=blank();
const AUD={problem:[],goal:[],lernziel:[]};   // Aufnahmen: {blob,url,sek,mime}
let FILES=[];                                  // {file,name,type,url}
let REC=null,SENDING=false;
const path=()=>S.typ===LERN?P_LERN:P_AUTO;

$('#c-typ').innerHTML=TYP.map(([t,d,ic])=>`<button type="button" data-typ="${esc(t)}" aria-pressed="false"><svg viewBox="0 0 24 24">${ic}</svg><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join('');
const groups=[['c-branche','branche',BRANCHE,0],['c-groesse','groesse',GROESSE,0],['c-topics','topics',TOPICS,1],['c-freq','freq',Object.keys(FREQ),0],['c-dur','dur',Object.keys(DUR),0],['c-goals','goals',GOALS,1],['c-dring','dringlich',DRING,0],['c-dring2','dringlich',DRING,0],['c-level','level',LEVEL,0],['c-lthemen','lthemen',LTHEMEN,1],['c-lform','lform',LFORM,0],['c-geraete','geraete',GERAETE,1],['c-excel','excel',EXCEL,0],['c-tools','tools',TOOLS,1],['c-via','via',VIA,0]];
groups.forEach(([id,k,opts,m])=>{$('#'+id).innerHTML=opts.map(o=>`<button type="button" class="chip" data-k="${k}" data-m="${m}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join('')});
const TXT=['problem','goal','lernziel','name','firm','phone','email'];

function save(){store.set(K_DRAFT,S)}
function syncChips(){$$('#form .chip').forEach(b=>{const v=S[b.dataset.k];b.setAttribute('aria-pressed',String(Array.isArray(v)?v.includes(b.dataset.v):v===b.dataset.v))});$$('#c-typ button').forEach(b=>b.setAttribute('aria-pressed',String(S.typ===b.dataset.typ)))}
function syncCalc(){const x=hours(S.freq,S.dur),c=$('#calc');if(!x){c.hidden=true;return}c.hidden=false;c.innerHTML=`Das sind <b>${x.min?'mindestens':'ungefähr'} ${x.h} Stunden im Jahr.</b>${x.h>=40?'Mehr als eine volle Arbeitswoche.':'Zeit, die du für anderes hättest.'}`}
function syncVoice(){Object.keys(AUD).forEach(k=>{$(`[data-vlist="${k}"]`).innerHTML=AUD[k].map((a,i)=>`<li><audio controls preload="metadata" src="${a.url}"></audio><span class="sek">${tfmt(a.sek)}</span><button type="button" data-del="${k}" data-i="${i}">Löschen</button></li>`).join('')})}
function syncFiles(){$('#files').innerHTML=FILES.map((f,i)=>{const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,4);return `<div>${f.url?`<img src="${f.url}" alt="">`:`<span class="ext">${esc(ext)}</span>`}<span>${esc(f.name)}</span><button type="button" data-fdel="${i}">Entfernen</button></div>`}).join('')}
function syncFields(){TXT.forEach(k=>{const el=$('#'+k);if(el.value!==S[k])el.value=S[k]});$('#ok').checked=!!S.ok}
function showStep(){
  const d=S.done,P=path();
  if(S.step>=P.length)S.step=P.length-1;
  const cur=P[S.step];
  $$('#form .step').forEach(s=>s.hidden=d||s.dataset.s!==cur);
  $('#done').hidden=!d;$('#fact').hidden=d;$('#fhead').hidden=d;
  $('#progbar').style.width=((S.step+1)/P.length*100)+'%';
  $('#stepno').textContent=`Frage ${S.step+1} von ${P.length}`;
  $('#back').style.visibility=S.step?'visible':'hidden';
  const last=cur==='kontakt';
  $('#next').textContent=last?'Anfrage absenden':'Weiter';
  $('#skip').hidden=last;
  $('#skip').textContent=cur==='beispiel'?'Habe ich gerade nicht':'Weiß ich nicht';
  if(!SENDING){$('#err').hidden=true;$('#sendinfo').hidden=true}
}
function syncAll(){syncChips();syncCalc();syncVoice();syncFiles();syncFields();showStep()}

$('#form').addEventListener('click',e=>{
  if(SENDING)return;
  const ty=e.target.closest('[data-typ]');
  if(ty){S.typ=ty.dataset.typ;syncChips();save();setTimeout(()=>go(1),180);return}
  const c=e.target.closest('.chip');
  if(c){const k=c.dataset.k,v=c.dataset.v;if(c.dataset.m==='1'){S[k]=S[k].includes(v)?S[k].filter(x=>x!==v):[...S[k],v]}else{S[k]=S[k]===v?'':v}syncChips();syncCalc();save();return}
  const m=e.target.closest('[data-mic]');
  if(m){toggleMic(m.dataset.mic,m);return}
  const dv=e.target.closest('[data-del]');
  if(dv){const a=AUD[dv.dataset.del].splice(+dv.dataset.i,1)[0];if(a)URL.revokeObjectURL(a.url);syncVoice();return}
  const df=e.target.closest('[data-fdel]');
  if(df){const f=FILES.splice(+df.dataset.fdel,1)[0];if(f&&f.url)URL.revokeObjectURL(f.url);syncFiles()}
});

/* Sprachaufnahme */
const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
function pickMime(){for(const m of ['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus']){try{if(MediaRecorder.isTypeSupported(m))return m}catch(e){}}return ''}
function micMsg(k,t){const el=$(`[data-micmsg="${k}"]`);if(!el)return;el.textContent=t;el.hidden=!t}
async function toggleMic(k,btn){
  if(REC){const same=REC.k===k;stopRec();if(same)return}
  micMsg(k,'');
  if(!canRec){micMsg(k,'Aufnehmen klappt auf diesem Gerät leider nicht. Schreib es einfach unten rein.');return}
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(err){micMsg(k,'Kein Zugriff aufs Mikrofon. Erlaube es im Browser oder schreib es einfach unten rein.');return}
  const mime=pickMime();let mr;
  try{mr=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream)}catch(err){mr=new MediaRecorder(stream)}
  const chunks=[],t0=Date.now();
  mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const type=(mr.mimeType||mime||'audio/webm').split(';')[0];const blob=new Blob(chunks,{type});if(blob.size>0)AUD[k].push({blob,url:URL.createObjectURL(blob),sek:Math.max(1,Math.round((Date.now()-t0)/1000)),mime:type});syncVoice()};
  mr.start(1000);
  REC={k,mr,btn,t0,iv:0};btn.classList.add('rec');
  const lab=$(`[data-miclabel="${k}"]`);
  const tick=()=>{if(!REC)return;const s=Math.round((Date.now()-t0)/1000);lab.textContent=`Aufnahme läuft ${tfmt(s)} · Tippen zum Beenden`;if(s>=300)stopRec()};
  tick();REC.iv=setInterval(tick,500);
}
function stopRec(){if(!REC)return;const r=REC;REC=null;clearInterval(r.iv);r.btn.classList.remove('rec');$(`[data-miclabel="${r.k}"]`).textContent='Noch eine aufnehmen';try{r.mr.stop()}catch(e){}}

TXT.forEach(k=>$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;save()}));
$('#ok').addEventListener('change',e=>{S.ok=e.target.checked;save()});
['cam','pick'].forEach(id=>$('#'+id).addEventListener('change',e=>{
  for(const f of e.target.files){if(FILES.length>=10){toast('Höchstens 10 Dateien.');break}if(f.size>15*1024*1024){toast(`${f.name} ist zu groß (max. 15 MB).`);continue}FILES.push({file:f,name:f.name||'Foto.jpg',type:f.type,url:f.type.startsWith('image/')?URL.createObjectURL(f):''})}
  e.target.value='';syncFiles();
}));
function go(n){stopRec();S.step=Math.max(0,Math.min(path().length-1,n));showStep();save();$('#form').scrollIntoView({block:'start'})}
$('#back').addEventListener('click',()=>{if(!SENDING)go(S.step-1)});
$('#skip').addEventListener('click',()=>{if(SENDING)return;if(path()[S.step]==='typ'){S.typ='Weiß ich noch nicht';syncChips()}go(S.step+1)});

/* Absenden */
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(r.error);r.readAsDataURL(blob)});
const loadImg=url=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
async function shrink(f){
  if(!f.type.startsWith('image/')||!f.url)return{blob:f.file,name:f.name,mime:f.type||'application/octet-stream'};
  try{const im=await loadImg(f.url);const sc=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*sc);c.height=Math.round(im.naturalHeight*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(b&&b.size<f.file.size)return{blob:b,name:f.name.replace(/\.[^.]+$/,'')+'.jpg',mime:'image/jpeg'}}catch(e){}
  return{blob:f.file,name:f.name,mime:f.type};
}
function info(t){const el=$('#sendinfo');el.textContent=t;el.hidden=!t}
function fehler(t){const er=$('#err');er.textContent=t;er.hidden=false}
$('#form').addEventListener('submit',async e=>{
  e.preventDefault();
  if(SENDING)return;
  if(path()[S.step]==='typ'&&!S.typ)S.typ='Weiß ich noch nicht';
  if(path()[S.step]!=='kontakt'){go(S.step+1);return}
  $('#err').hidden=true;
  const miss=[];
  if(!S.name.trim())miss.push('dein Vorname');
  if(!S.phone.trim()&&!S.email.trim())miss.push('Handynummer oder E-Mail');
  if(S.email.trim()&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S.email.trim()))miss.push('eine gültige E-Mail');
  if(!S.ok)miss.push('dein Einverständnis');
  if(miss.length){fehler('Es fehlt noch: '+miss.join(', ')+'.');return}
  if(!CFG.ENDPOINT){fehler('Der Empfang ist noch nicht eingerichtet. Bitte versuch es später noch einmal.');return}
  stopRec();
  SENDING=true;const btn=$('#next');btn.disabled=true;btn.textContent='Wird gesendet …';
  try{
    const L=S.typ===LERN;
    const dateien=[];let summe=0;
    if(!L&&FILES.length){info('Fotos werden vorbereitet …');for(const f of FILES){const x=await shrink(f);const d=await b64(x.blob);summe+=d.length;dateien.push({name:x.name,mime:x.mime,art:x.mime.startsWith('image/')?'foto':'datei',daten:d})}}
    const keys=L?['lernziel']:['problem','goal'];
    keys.forEach(k=>AUD[k].forEach((a,i)=>dateien.push({blob:a.blob,name:`Sprachnachricht ${k==='goal'?'Ziel':k==='lernziel'?'Lernziel':'Problem'} ${i+1}.${a.mime.includes('mp4')?'m4a':a.mime.includes('ogg')?'ogg':'webm'}`,mime:a.mime,art:'sprache',zu:k,sek:a.sek})));
    for(const d of dateien){if(d.blob){d.daten=await b64(d.blob);summe+=d.daten.length;delete d.blob}}
    if(summe>24*1024*1024*1.37){throw new Error('Die Dateien sind zusammen zu groß. Bitte lass ein paar weg und versuch es noch einmal.')}
    info(dateien.length?'Wird gesendet … bei vielen Fotos kann das eine Minute dauern.':'Wird gesendet …');
    const a={typ:S.typ||'Weiß ich noch nicht',branche:S.branche,groesse:S.groesse,name:S.name.trim(),firm:S.firm.trim(),phone:S.phone.trim(),email:S.email.trim(),via:S.via,dringlich:S.dringlich,geraete:S.geraete,excel:S.excel,tools:S.tools,ok:S.ok===true};
    if(L)Object.assign(a,{level:S.level,lthemen:S.lthemen,lernziel:S.lernziel.trim(),lform:S.lform});
    else Object.assign(a,{topics:S.topics,problem:S.problem.trim(),freq:S.freq,dur:S.dur,goals:S.goals,goal:S.goal.trim()});
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),180000);
    let j;
    try{
      const res=await fetch(CFG.ENDPOINT,{method:'POST',body:JSON.stringify({aktion:'anfrage',website:$('#website').value,dauerMs:Date.now()-T_START,anfrage:a,dateien}),signal:ctl.signal});
      j=await res.json();
    }finally{clearTimeout(to)}
    if(!j||!j.ok)throw new Error(j&&j.fehler?j.fehler:'Unbekannter Fehler');
    const vc=dateien.filter(d=>d.art==='sprache').length,x=hours(a.freq,a.dur);
    $('#thx').textContent=`Danke, ${a.name}!`;
    $('#thx2').textContent=`Deine Anfrage ist angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden${a.via?' per '+a.via:''}.`+(a.email?` Eine Zusammenfassung geht an ${a.email}.`:'');
    const rows=[['Anliegen',a.typ],['Thema',L?a.lthemen.join(', '):a.topics.join(', ')],['Sprachnachrichten',vc?String(vc):''],['Aufwand heute',x?htxt(x):''],['Wie eilig',a.dringlich],['Fotos und Dateien',(dateien.length-vc)?String(dateien.length-vc):'']].filter(r=>r[1]);
    $('#sum').innerHTML=rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    Object.keys(AUD).forEach(k=>{AUD[k].forEach(x=>URL.revokeObjectURL(x.url));AUD[k]=[]});FILES.forEach(f=>f.url&&URL.revokeObjectURL(f.url));FILES=[];
    SENDING=false;btn.disabled=false;info('');
    S=Object.assign(blank(),{done:true});save();syncAll();
    $('#form').scrollIntoView({block:'start'});
  }catch(err){
    SENDING=false;btn.disabled=false;btn.textContent='Nochmal senden';info('');
    fehler(err&&err.name==='AbortError'?'Das Senden hat zu lange gedauert. Prüf deine Verbindung und versuch es noch einmal.':`Das hat leider nicht geklappt: ${err&&err.message?err.message:err}. Deine Angaben sind noch da, versuch es einfach noch einmal.`);
  }
});
$('#again').addEventListener('click',()=>{S=blank();save();syncAll()});
function preset(p){S=Object.assign(blank(),S.done?{}:S,p);S.done=false;S.step=1;save();syncAll();location.hash='anfrage'}
$$('[data-topic]').forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.topic;const tp=S.done?[]:S.topics;preset({typ:'Etwas automatisieren lassen',topics:tp.includes(t)?tp:[...tp,t]})}));
$$('[data-typ-preset]').forEach(b=>b.addEventListener('click',()=>preset({typ:b.dataset.typPreset})));
$$('[data-to]').forEach(b=>b.addEventListener('click',()=>{if(location.hash==='#anfrage')location.hash='website';setTimeout(()=>{const t=document.getElementById(b.dataset.to);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},30)}));

/* Ansichten */
const VIEWS=['website','anfrage'];
function route(){
  const h=location.hash.slice(1),v=VIEWS.includes(h)?h:'website';
  VIEWS.forEach(n=>{$('#v-'+n).hidden=n!==v});
  if(v!=='anfrage')stopRec();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
const src=store.get(K_DRAFT,null);
if(src&&typeof src==='object')S=Object.assign(blank(),src);
syncAll();route();
}
