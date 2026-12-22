{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const CFG=Object.assign({ENDPOINT:'',FOTO:'',STIMMEN:[],PILOT:true},window.SEITE||{});
const K_DRAFT='eh-entwurf-v3';
try{localStorage.removeItem('eh-entwurf-v2')}catch(e){}   // alter Entwurf mit anderem Aufbau

/* ---------- Website ---------- */
if(CFG.FOTO){const f=$('#foto');f.innerHTML='';const im=document.createElement('img');im.src=CFG.FOTO;im.alt='Foto von Ömer';f.appendChild(im)}
/* Kundenstimmen: nur echte, Einträge in config.js. Ohne Einträge bleibt der Bereich ausgeblendet */
if(CFG.STIMMEN.length){
  $('#zitate').innerHTML=CFG.STIMMEN.map(s=>`<figure><blockquote>${esc(s.text)}</blockquote><figcaption><b>${esc(s.name)}</b>${s.betrieb?` · ${esc(s.betrieb)}`:''}</figcaption></figure>`).join('');
  $('#stimmen').hidden=false;$$('[data-ohne-stimmen]').forEach(e=>{e.hidden=true});
}
/* Pilotangebot: zeitlich begrenzt, PILOT in config.js */
$$('[data-pilot]').forEach(e=>{e.hidden=!CFG.PILOT});
$$('[data-ohne-pilot]').forEach(e=>{e.hidden=CFG.PILOT});

const FAQ=[
 ['Muss ich mich mit Excel auskennen?','Nein. Du bekommst eine Lösung, die du allein bedienen kannst, und eine Anleitung auf einer Seite.'],
 ['Brauche ich neue Software?','Meistens nicht. Ich baue mit dem, was du schon hast. Passt eine fertige App besser, sage ich dir das.'],
 ['Was passiert mit meinen Daten?','Sie liegen in meinem Google-Konto, nur ich habe Zugriff. Ich nutze sie nur für deine Anfrage und lösche deine Dateien nach Abschluss. Auf Wunsch unterschreibe ich eine Verschwiegenheitserklärung.'],
 ['Und wenn sich später etwas ändert?','Dann passe ich deine Lösung an. Auf Wunsch betreue ich sie dauerhaft.']
];
$('#faqlist').innerHTML=FAQ.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

/* Kurse: Inhalte stehen in kurse.js */
const KURSE=window.KURSE||[];
const stufe=k=>`<span class="stufe">${[1,2,3].map(i=>`<i${i<=k.n?' class="an"':''}></i>`).join('')}<em>${esc(k.stufe)}</em></span>`;
$('#kgrid').innerHTML=KURSE.map(k=>`<a class="kurs" href="schulungen.html#${k.id}"><svg viewBox="36 0 248 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${k.bild}</svg><div>${stufe(k)}<h3>${esc(k.titel)}</h3><p>${esc(k.kurz)}</p><small>${k.dauer?`<span>${esc(k.dauer)}</span>`:''}${CFG.KURSE_PREIS?` <span>${esc(CFG.KURSE_PREIS)}</span>`:''}</small></div></a>`).join('');
$$('[data-kurshinweis]').forEach(e=>{e.textContent=CFG.KURSE_HINWEIS||'';e.hidden=!CFG.KURSE_HINWEIS});
let toastT=null;
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{el.hidden=true},4500)}

/* ---------- Optionen ---------- */
const AUTO='Etwas automatisieren lassen',REP='Eine Datei reparieren lassen',LERN='Excel lernen',UNKLAR='Weiß ich noch nicht';
const TYP=[[AUTO,'Eine Aufgabe soll schneller oder von allein gehen.','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18M13 14l2 2 4-4"/>'],[REP,'Fehler, falsche Zahlen oder viel zu langsam.','<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-8 8l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 8-8z"/>'],[LERN,'Ich oder mein Team wollen sicherer werden.','<path d="M2 8l10-5 10 5-10 5z"/><path d="M6 10v5c3 3 9 3 12 0v-5"/>'],[UNKLAR,'Ich erzähle dir einfach, worum es geht.','<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>']];
const TOPICS=['Rechnungen & Belege','Buchhaltung & Steuerberater','Stundenzettel & Arbeitszeiten','Angebote & Rechnungen schreiben','Lager & Material','Auswertungen & Übersichten','Daten aus meinem Programm','Etwas anderes'];
const ZIELE=['Eine fertige Liste','Eine Auswertung','Ein ausgefülltes Dokument','Daten für ein anderes Programm','Weniger Fehler','Weiß ich noch nicht'];
const DEFEKT=['Fehlermeldung','Falsche Zahlen','Viel zu langsam','Makro läuft nicht','Datei öffnet nicht','Etwas anderes'];
const SEIT=['Seit heute','Seit ein paar Tagen','Schon länger','Weiß ich nicht'];
const EXCEL=['Microsoft 365','Ältere Kaufversion','Excel am Mac','Nur im Browser','Kein Excel','Weiß ich nicht'];
const FUER=['Für mich','Für mein Team','Für unseren Verein'];
const FREQ={'Täglich':250,'Jede Woche':52,'Jeden Monat':12,'Jedes Quartal':4,'Unregelmäßig':0};
const DUR={'15 Min.':.25,'30 Min.':.5,'1 Std.':1,'2 Std. oder mehr':2,'Weiß ich nicht':0};
const OFFEN='Weiß ich noch nicht';
const LEVEL=[...KURSE.map(k=>k.stufe),OFFEN];
const LEVELTXT=Object.fromEntries([...KURSE.map(k=>[k.stufe,k.kennst]),[OFFEN,'Wir finden es zusammen heraus.']]);
const LTHEMEN=['Grundlagen & Bedienung','Formeln (z. B. SVERWEIS)','Tabellen, Filter & Sortieren','Pivot-Tabellen','Diagramme','Makros & Automatisierung','Power Query'];
const LFORM=['Einzeln vor Ort','Einzeln online','Kleine Gruppe'];
const VIA=['Anruf','WhatsApp','E-Mail'];
/* Welche Schritte je nach Anliegen kommen. Bewusst kurz, den Rest klärt Ömer im Erstgespräch */
const WEGE={[AUTO]:['typ','thema','problem','haeufig','kontakt'],[REP]:['typ','defekt','problem','kontakt'],[LERN]:['typ','lernen','lernform','kontakt'],[UNKLAR]:['typ','problem','kontakt']};
const PROBLEM={
  [AUTO]:['Wie läuft es heute ab?','Erzähl einfach, was du heute von Hand machst.','Zum Beispiel: Ich tippe jede Rechnung am Quartalsende in meine Excel-Liste ab.','Datei auswählen'],
  [REP]:['Was passiert genau?','Ein Foto vom Bildschirm hilft oft am meisten.','Zum Beispiel: Seit dem Update kommt beim Speichern eine Warnung, danach ist die Datei zu.','Beispieldatei auswählen'],
  [UNKLAR]:['Was hält dich auf?','Erzähl einfach drauflos.','Zum Beispiel: Jeden Monat sitze ich zwei Abende an den Zahlen für den Steuerberater.','Datei auswählen']
};
const pad=n=>String(n).padStart(2,'0');
const tfmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
const hours=(f,d)=>{const a=FREQ[f],b=DUR[d];if(!a||!b)return null;return{h:Math.round(a*b),min:d==='2 Std. oder mehr'}};
const htxt=x=>x?`${x.min?'mind. ':'ca. '}${x.h} Std./Jahr`:'';

/* ---------- Formular ---------- */
const blank=()=>({t0:Date.now(),step:0,typ:'',topics:[],ziele:[],problem:'',freq:'',dur:'',defekt:[],seit:'',meldung:'',excel:'',level:'',lthemen:[],lernziel:'',fuer:'',lform:'',name:'',firm:'',phone:'',email:'',via:'',ok:false,anh:0,done:false});
let S=blank();
const AUD={problem:[],lernziel:[]};   // Aufnahmen: {blob,url,sek,mime}
let FILES=[];                                  // {file,name,type,url}
let REC=null,SENDING=false;
const path=()=>WEGE[S.typ]||WEGE[AUTO];

$('#c-typ').innerHTML=TYP.map(([t,d,ic])=>`<button type="button" data-typ="${esc(t)}" aria-pressed="false"><svg viewBox="0 0 24 24">${ic}</svg><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join('');
const groups=[['c-topics','topics',TOPICS,1],['c-ziele','ziele',ZIELE,1],['c-freq','freq',Object.keys(FREQ),0],['c-dur','dur',Object.keys(DUR),0],['c-defekt','defekt',DEFEKT,1],['c-seit','seit',SEIT,0],['c-excel','excel',EXCEL,0],['c-excel2','excel',EXCEL,0],['c-fuer','fuer',FUER,0],['c-level','level',LEVEL,0],['c-lthemen','lthemen',LTHEMEN,1],['c-lform','lform',LFORM,0],['c-via','via',VIA,0]];
groups.forEach(([id,k,opts,m])=>{$('#'+id).innerHTML=opts.map(o=>`<button type="button" class="chip" data-k="${k}" data-m="${m}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}${k==='level'?`<small>${esc(LEVELTXT[o])}</small>`:''}</button>`).join('')});
const TXT=['problem','meldung','lernziel','name','firm','phone','email'];

/* Fotos und Aufnahmen kann der Browser nicht im Entwurf merken, deshalb nur ihre Anzahl (anh) */
function save(){S.anh=FILES.length+AUD.problem.length+AUD.lernziel.length;store.set(K_DRAFT,S)}
function syncChips(){$$('#form .chip').forEach(b=>{const v=S[b.dataset.k];b.setAttribute('aria-pressed',String(Array.isArray(v)?v.includes(b.dataset.v):v===b.dataset.v))});$$('#c-typ button').forEach(b=>b.setAttribute('aria-pressed',String(S.typ===b.dataset.typ)))}
function syncCalc(){const x=hours(S.freq,S.dur),c=$('#calc');if(!x){c.hidden=true;return}c.hidden=false;c.innerHTML=`Das sind <b>${x.min?'mindestens':'ungefähr'} ${x.h} Stunden im Jahr.</b>${x.h>=40?'Mehr als eine volle Arbeitswoche.':'Zeit, die du für anderes hättest.'}`}
function syncVoice(){Object.keys(AUD).forEach(k=>{$(`[data-vlist="${k}"]`).innerHTML=AUD[k].map((a,i)=>`<li><audio controls preload="metadata" src="${a.url}"></audio><span class="sek">${tfmt(a.sek)}</span><button type="button" data-del="${k}" data-i="${i}">Löschen</button></li>`).join('')})}
function syncFiles(){$('#files').innerHTML=FILES.map((f,i)=>{const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,4);return `<div>${f.url?`<img src="${f.url}" alt="">`:`<span class="ext">${esc(ext)}</span>`}<span>${esc(f.name)}</span><button type="button" data-fdel="${i}" aria-label="${esc(f.name)} entfernen">Entfernen</button></div>`}).join('');
  $$('#files img').forEach(im=>im.addEventListener('error',()=>{const s=document.createElement('span');s.className='ext';s.textContent='Foto';im.replaceWith(s)}))}   // z. B. HEIC in Chrome
function syncFields(){TXT.forEach(k=>{const el=$('#'+k);if(el.value!==S[k])el.value=S[k]});$('#ok').checked=!!S.ok}
function showStep(){
  const d=S.done,P=path();
  if(S.step>=P.length)S.step=P.length-1;
  const cur=P[S.step];
  $$('#form .step').forEach(s=>s.hidden=d||s.dataset.s!==cur);
  $('#done').hidden=!d;$('#fact').hidden=d;$('#fhead').hidden=d;
  $('#progbar').style.width=((S.step+1)/P.length*100)+'%';
  $('#stepno').textContent=S.typ?`Frage ${S.step+1} von ${P.length}`:'Frage 1';
  const pt=PROBLEM[S.typ]||PROBLEM[UNKLAR];$('#p-titel').textContent=pt[0];$('#p-hilfe').textContent=pt[1];$('#problem').placeholder=pt[2];$('#p-datei').textContent=pt[3];
  $('#back').style.visibility=S.step?'visible':'hidden';
  const last=cur==='kontakt';
  $('#next').textContent=last?'Anfrage absenden':'Weiter';
  $('#skip').hidden=last||cur==='typ';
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
  if(dv){const a=AUD[dv.dataset.del].splice(+dv.dataset.i,1)[0];if(a)URL.revokeObjectURL(a.url);micMsg(dv.dataset.del,'');syncVoice();save();return}
  const df=e.target.closest('[data-fdel]');
  if(df){const f=FILES.splice(+df.dataset.fdel,1)[0];if(f&&f.url)URL.revokeObjectURL(f.url);upMsg([]);syncFiles();save()}
});

/* Sprachaufnahme */
const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
function pickMime(){for(const m of ['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus']){try{if(MediaRecorder.isTypeSupported(m))return m}catch(e){}}return ''}
function micMsg(k,t){const el=$(`[data-micmsg="${k}"]`);if(!el)return;el.textContent=t;el.hidden=!t}
async function toggleMic(k,btn){
  if(REC){const same=REC.k===k;stopRec();if(same)return}
  micMsg(k,'');
  if(AUD[k].length+(k==='problem'?FILES.length:0)>=MAX_ANHANG){micMsg(k,'Mehr passt nicht in eine Anfrage. Lösch eine Aufnahme oder Datei, dann geht es weiter.');return}
  if(!canRec){micMsg(k,'Aufnehmen klappt auf diesem Gerät leider nicht. Schreib es einfach unten rein.');return}
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(err){micMsg(k,'Kein Zugriff aufs Mikrofon. Erlaube es im Browser oder schreib es einfach unten rein.');return}
  const mime=pickMime();let mr;
  try{mr=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream)}catch(err){mr=new MediaRecorder(stream)}
  const chunks=[],t0=Date.now();
  mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const type=(mr.mimeType||mime||'audio/webm').split(';')[0];const blob=new Blob(chunks,{type});if(blob.size>0)AUD[k].push({blob,url:URL.createObjectURL(blob),sek:Math.max(1,Math.round((Date.now()-t0)/1000)),mime:type});else micMsg(k,'Die Aufnahme war leer. Versuch es bitte noch einmal.');syncVoice();save()};
  mr.start(1000);
  REC={k,mr,btn,t0,iv:0};btn.classList.add('rec');
  const lab=$(`[data-miclabel="${k}"]`);
  const tick=()=>{if(!REC)return;const s=Math.round((Date.now()-t0)/1000);lab.textContent=`Aufnahme läuft ${tfmt(s)} · Tippen zum Beenden`;if(s>=300)stopRec()};
  tick();REC.iv=setInterval(tick,500);
}
function stopRec(){if(!REC)return;const r=REC;REC=null;clearInterval(r.iv);r.btn.classList.remove('rec');$(`[data-miclabel="${r.k}"]`).textContent='Noch eine aufnehmen';try{r.mr.stop()}catch(e){}}

TXT.forEach(k=>$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;save()}));
$('#ok').addEventListener('change',e=>{S.ok=e.target.checked;save()});
/* Fotos und Dateien: Grenzen liegen unter denen im Google-Skript (12 Anhänge, 25 MB), damit dort nichts wegfällt */
const ENDUNG=['xlsx','xlsm','xlsb','xls','ods','csv','pdf'],BILD=['jpg','jpeg','png','webp','gif','heic','heif','bmp'];
const MB=1024*1024,MAX_DATEIEN=10,MAX_ANHANG=12,MAX_DATEI=15*MB,MAX_SUMME=24*MB;
const istBild=f=>f.type.startsWith('image/')&&f.type!=='image/svg+xml'||(!f.type&&BILD.includes(endung(f.name)));
function klein(s){return s.charAt(0).toLowerCase()+s.slice(1)}   // nur der erste Buchstabe
function endung(n){return n.includes('.')?n.split('.').pop().toLowerCase():''}
function upMsg(z){const el=$('#uperr');el.innerHTML=z.map(esc).join('<br>');el.hidden=!z.length}
['cam','pick'].forEach(id=>$('#'+id).addEventListener('change',e=>{
  const nein=[];
  for(const f of e.target.files){
    const n=f.name||'Foto.jpg',bild=istBild(f);
    if(!bild&&!ENDUNG.includes(endung(n)))nein.push(`„${n}“ geht leider nicht. Möglich sind Fotos, Excel, CSV und PDF.`);
    else if(!f.size)nein.push(`„${n}“ ist leer.`);
    else if(f.size>MAX_DATEI)nein.push(`„${n}“ ist zu groß (${Math.ceil(f.size/MB)} MB, erlaubt sind 15 MB).`);
    else if(FILES.length>=MAX_DATEIEN||FILES.length+AUD.problem.length>=MAX_ANHANG){nein.push(`„${n}“ passt nicht mehr dazu. Mehr als ${MAX_DATEIEN} Dateien gehen nicht in eine Anfrage.`)}
    else if(!bild&&FILES.reduce((s,x)=>s+(istBild(x.file)?0:x.file.size),f.size)>MAX_SUMME)nein.push(`„${n}“ passt nicht mehr dazu. Alle Dateien zusammen dürfen 24 MB haben.`);
    else FILES.push({file:f,name:n,type:f.type,url:bild?URL.createObjectURL(f):''});
  }
  e.target.value='';upMsg(nein);syncFiles();save();
}));
function fokus(el){if(el)el.focus({preventScroll:true})}
function go(n){stopRec();S.step=Math.max(0,Math.min(path().length-1,n));showStep();save();$('#form').scrollIntoView({block:'start'});fokus($(`.step[data-s="${path()[S.step]}"] h2`))}
$('#back').addEventListener('click',()=>{if(!SENDING)go(S.step-1)});
$('#skip').addEventListener('click',()=>{if(!SENDING)go(S.step+1)});

/* Absenden */
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(r.error);r.readAsDataURL(blob)});
const loadImg=url=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
async function shrink(f){
  if(!f.url)return{blob:f.file,name:f.name,mime:f.type||'application/octet-stream'};
  try{const im=await loadImg(f.url);const sc=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*sc);c.height=Math.round(im.naturalHeight*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(b&&b.size<f.file.size)return{blob:b,name:f.name.replace(/\.[^.]+$/,'')+'.jpg',mime:'image/jpeg'}}catch(e){}
  return{blob:f.file,name:f.name,mime:f.type||'image/'+(endung(f.name)||'jpeg')};
}
function info(t){const el=$('#sendinfo');el.textContent=t;el.hidden=!t}
function fehler(t){const er=$('#err');er.textContent=t;er.hidden=false}
$('#form').addEventListener('submit',async e=>{
  e.preventDefault();
  if(SENDING)return;
  if(path()[S.step]==='typ'&&!S.typ){S.typ=UNKLAR;syncChips()}
  if(path()[S.step]!=='kontakt'){go(S.step+1);return}
  $('#err').hidden=true;
  const name=S.name.trim(),phone=S.phone.trim(),email=S.email.trim(),miss=[];
  const mailFalsch=!!email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  if(!name)miss.push(['name','dein Vorname']);
  if(!phone&&!email)miss.push(['phone','Handynummer oder E-Mail']);
  else if(!phone&&['Anruf','WhatsApp'].includes(S.via))miss.push(['phone',`deine Handynummer für ${S.via==='Anruf'?'den Anruf':'WhatsApp'}`]);
  else if(!email&&S.via==='E-Mail')miss.push(['email','deine E-Mail-Adresse']);
  if(mailFalsch)miss.push(['email','eine gültige E-Mail-Adresse']);
  if(!S.ok)miss.push(['ok','dein Einverständnis']);
  ['name','phone','email','ok'].forEach(k=>$('#'+k).setAttribute('aria-invalid',String(miss.some(m=>m[0]===k))));
  if(miss.length){fehler('Es fehlt noch: '+miss.map(m=>m[1]).join(', ')+'.');$('#'+miss[0][0]).focus();return}
  if(!CFG.ENDPOINT){fehler('Der Empfang ist noch nicht eingerichtet. Bitte versuch es später noch einmal.');return}
  stopRec();
  SENDING=true;const btn=$('#next');btn.disabled=true;btn.textContent='Wird gesendet …';
  try{
    const L=S.typ===LERN;
    const dateien=[];let summe=0;
    if(!L&&FILES.length){info('Fotos werden vorbereitet …');for(const f of FILES){const x=await shrink(f);const d=await b64(x.blob);summe+=d.length;dateien.push({name:x.name,mime:x.mime,art:x.mime.startsWith('image/')?'foto':'datei',daten:d})}}
    const keys=L?['lernziel']:['problem'];
    keys.forEach(k=>AUD[k].forEach((a,i)=>dateien.push({blob:a.blob,name:`Sprachnachricht ${k==='lernziel'?'Lernziel':'Problem'} ${i+1}.${a.mime.includes('mp4')?'m4a':a.mime.includes('ogg')?'ogg':'webm'}`,mime:a.mime,art:'sprache',zu:k,sek:a.sek})));
    for(const d of dateien){if(d.blob){d.daten=await b64(d.blob);summe+=d.daten.length;delete d.blob}}
    if(summe>MAX_SUMME*4/3){throw new Error('Fotos, Dateien und Aufnahmen sind zusammen größer als 24 MB. Geh zurück und nimm etwas heraus')}
    info(dateien.length?'Wird gesendet … bei vielen Fotos kann das eine Minute dauern.':'Wird gesendet …');
    const a={typ:S.typ||UNKLAR,name,firm:S.firm.trim(),phone,email,via:S.via||(phone?'':'E-Mail'),ok:S.ok===true};
    /* Zusatzfragen ohne eigene Spalte in der Tabelle stehen als Zeilen vor dem Text */
    const zeilen=(...z)=>z.filter(Boolean).join('\n');
    if(L)Object.assign(a,{level:S.level,lthemen:[...KURSE.filter(k=>k.stufe===S.level).map(k=>'Kurs '+k.titel),...S.lthemen],lernziel:zeilen(S.fuer&&'Schulung: '+klein(S.fuer),S.lernziel.trim()),lform:S.lform});
    else if(S.typ===REP)Object.assign(a,{topics:S.defekt,problem:zeilen(S.seit&&'Problem: '+klein(S.seit),S.meldung.trim()&&'Fehlermeldung: '+S.meldung.trim(),S.problem.trim()),excel:S.excel});
    else if(S.typ===AUTO)Object.assign(a,{topics:S.topics,goals:S.ziele,problem:S.problem.trim(),freq:S.freq,dur:S.dur,excel:S.excel});
    else Object.assign(a,{topics:[],problem:S.problem.trim()});
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),180000);
    let j;
    try{
      const res=await fetch(CFG.ENDPOINT,{method:'POST',body:JSON.stringify({aktion:'anfrage',website:$('#website').value,dauerMs:Date.now()-S.t0,anfrage:a,dateien}),signal:ctl.signal});
      j=await res.json();
    }finally{clearTimeout(to)}
    if(!j||!j.ok)throw new Error(j&&j.fehler?j.fehler:'Unbekannter Fehler');
    const vc=dateien.filter(d=>d.art==='sprache').length,x=hours(a.freq,a.dur);
    $('#thx').textContent=`Danke, ${a.name}!`;
    $('#thx2').textContent=`Deine Anfrage ist angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden${a.via?' per '+a.via:''}.`+(a.email?` Eine Zusammenfassung geht an ${a.email}.`:'');
    const rows=[['Anliegen',a.typ],[S.typ===REP?'Fehler':'Thema',(L?a.lthemen:a.topics).join(', ')],['Sprachnachrichten',vc?String(vc):''],['Aufwand heute',x?htxt(x):''],['Fotos und Dateien',(dateien.length-vc)?String(dateien.length-vc):'']].filter(r=>r[1]);
    $('#sum').innerHTML=rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    Object.keys(AUD).forEach(k=>{AUD[k].forEach(x=>URL.revokeObjectURL(x.url));AUD[k]=[]});FILES.forEach(f=>f.url&&URL.revokeObjectURL(f.url));FILES=[];
    SENDING=false;btn.disabled=false;info('');
    S=Object.assign(blank(),{done:true});save();syncAll();
    $('#form').scrollIntoView({block:'start'});fokus($('#thx'));
  }catch(err){
    SENDING=false;btn.disabled=false;btn.textContent='Nochmal senden';info('');
    fehler(err&&err.name==='AbortError'?'Das Senden hat zu lange gedauert. Prüf deine Verbindung und versuch es noch einmal.':`Das hat leider nicht geklappt: ${String(err&&err.message?err.message:err).replace(/\.$/,'')}. Deine Angaben sind noch da, versuch es einfach noch einmal.`);
  }
});
$('#again').addEventListener('click',()=>{S=blank();save();syncAll()});
function preset(p){S=Object.assign(blank(),S.done?{}:S,p);S.done=false;S.step=1;save();syncAll();location.hash='anfrage'}
$$('[data-typ-preset]').forEach(b=>b.addEventListener('click',()=>preset({typ:b.dataset.typPreset})));
/* Ansichten */
const VIEWS=['website','anfrage'];
function route(){
  const h=location.hash.slice(1),v=VIEWS.includes(h)?h:'website';
  VIEWS.forEach(n=>{$('#v-'+n).hidden=n!==v});
  if(v!=='anfrage')stopRec();
  /* #ablauf, #ueber usw. sind Abschnitte der Startseite */
  const ziel=v==='website'&&h&&h!=='website'?document.getElementById(h):null;
  if(ziel&&$('#v-website').contains(ziel))ziel.scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
const src=store.get(K_DRAFT,null);
if(src&&typeof src==='object')S=Object.assign(blank(),src);
if(!LEVEL.includes(S.level))S.level='';
if(S.typ&&!WEGE[S.typ])S.typ='';
/* Nach dem Neuladen (auf dem Handy passiert das nach der Kamera) sind Anhänge weg: sagen statt still ohne sie senden */
if(S.anh&&!S.done){
  const i=path().findIndex(s=>s==='problem'||s==='lernform');
  if(i>=0){S.step=Math.min(S.step,i);const t='Die Seite wurde neu geladen. Bitte füge deine Fotos und Aufnahmen noch einmal hinzu, der Text ist noch da.';if(S.typ===LERN)micMsg('lernziel',t);else upMsg([t])}
  S.anh=0;
}
/* Von der Projektseite: ?thema=… wählt das Thema vor */
const thema=new URLSearchParams(location.search).get('thema');
if(thema&&TOPICS.includes(thema)){S=Object.assign(blank(),S.done?{}:S,{typ:AUTO,step:1,done:false});if(!S.topics.includes(thema))S.topics=[...S.topics,thema];save();history.replaceState(null,'',location.pathname+location.hash)}
/* Von der Kursseite: ?kurs=… wählt den Kurs vor, ?kurs=einzeln nur die Schulung */
const kursId=new URLSearchParams(location.search).get('kurs'),kurs=KURSE.find(k=>k.id===kursId);
if(kurs||kursId==='einzeln'){S=Object.assign(blank(),S.done?{}:S,{typ:LERN,step:1,done:false},kurs?{level:kurs.stufe}:{});save();history.replaceState(null,'',location.pathname+location.hash)}
syncAll();route();
}
