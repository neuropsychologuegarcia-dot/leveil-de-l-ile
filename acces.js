/* ===== accès : un code de 12 mois, même format signé que les autres applis =====
   Types : 15 L'éveil de l'île, 16 le lot L'éveil + Les gardiens, 17 La trilogie de l'île.
   La fin de l'accès n'efface rien, et la page « Aide » reste toujours ouverte.
   MODE : apercu = la version de Sophie, jamais bloquée ; vente = il faut un code. */
const MODE='vente',ACHAT='https://payhip.com/b/hJgcj',PRIX='14,90 €',TYPES=[15,16,17],API='https://neuroquete-acces.neuropsychologue-garcia.workers.dev',PK='uyXZdWh6hIUXddH6llxClPlMTbNWJMI0lRwxG4VqoaQ=',CGV='https://sophiegarcia38200.wixsite.com/neuropsychologue/cgv',KA='eveil-ile-acces';
let rouvre=()=>{};
let SIM='',ac0={};
const lireA=()=>{try{return JSON.parse(localStorage.getItem(KA))||{}}catch(e){return ac0}},ecrireA=a=>{ac0=a;try{localStorage.setItem(KA,JSON.stringify(a))}catch(e){}};
/* l'heure ne revient jamais en arrière, même si l'horloge de l'appareil est reculée */
const heure=()=>{const a=lireA(),n=Date.now();if(!a.vu||n>a.vu){a.vu=n;ecrireA(a);return n}return a.vu};
const finA=m=>{if(m.fin)return m.fin;const d=new Date(m.act);d.setMonth(d.getMonth()+m.mois);return d.getTime()+(m.bonus||0)};
const acces=()=>{if(MODE!='vente')return{k:SIM||'libre',fin:Date.now()};const a=lireA(),n=heure();if(a.m){const f=finA(a.m);return{k:n<f?'code':'fini',fin:f}}return{k:'neuf'}};
const verrou=()=>['fini','neuf'].includes(acces().k),jourL=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const b64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),hx=u=>Array.from(u,x=>x.toString(16).padStart(2,'0')).join('');
const lireCode=t=>{try{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const w=b64(t);if(w.length!=74)return null;const p=w.slice(0,10);if(!nacl.sign.detached.verify(p,w.slice(10),b64(PK))||p[0]!=1)return null;return{type:p[1],mois:p[3],serie:hx(p.slice(6,10))}}catch(e){return null}};
const appareil=()=>{const a=lireA();if(!a.id){a.id=hx(crypto.getRandomValues(new Uint8Array(12)));ecrireA(a)}return a.id};
const appel=async(q,code,avant)=>{try{const x=await fetch(API+'/'+q,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({app:'eveil',appareil:appareil(),code,avant})});if(x.status>=500)throw 0;return await x.json()}catch(e){return null}};
const RES='Il faut internet pour vérifier le code. Regardez votre connexion, puis réessayez.',KOC='Ce code n\'est pas reconnu. Copiez-le en entier depuis votre e-mail.';
const activer=async t=>{t=String(t||'').replace(/\s+/g,'');if(!t)return'Collez d\'abord votre code.';if(MODE!='vente')return'Aperçu : dans l\'application en vente, le code est vérifié ici.';
  if(/^AQ[\w-]*$/.test(t)&&t.length<99)return'Il manque la fin du code. Copiez-le en entier depuis votre e-mail.';const c=lireCode(t);if(!c)return KOC;if(!TYPES.includes(c.type))return'Ce code est prévu pour une autre application.';
  let a=lireA();if(a.m&&a.m.serie==c.serie)return acces().k=='code'?'':'Ce code a déjà servi, et ses 12 mois sont finis.';if((a.vus||[]).includes(c.serie))return'Ce code a déjà servi sur cet appareil.';
  const x=await appel('activer',t,a.m?.code);if(!x)return RES;if(!x.ok)return x.msg||KOC;
  a=lireA();if(x.now){a.vu=x.now;ecrireA(a)}/* la date de fin vient du service en ligne : la même sur tous les appareils */const e=acces(),n=heure();a=lireA();a.vus=[...(a.vus||[]),c.serie];a.m={serie:c.serie,mois:c.mois,fin:x.fin||0,act:n,bonus:e.k=='code'?e.fin-n:0,code:t};ecrireA(a);try{navigator.storage?.persist?.()}catch(e){}return''};
/* accès terminé alors qu'il y a internet : on redemande la date au service, au cas où l'horloge de l'appareil s'est trompée */
const recale=async()=>{if(MODE!='vente'||acces().k!='fini')return;const a=lireA(),x=await appel('etat',a.m.code);if(!x?.ok||!x.now||!x.fin||!x.ici)return;const b=lireA();if(!b.m)return;b.vu=x.now;b.m.fin=x.fin;ecrireA(b);if(!verrou())rouvre()};
const liberer=async()=>{const a=lireA();if(!a.m)return'';const x=await appel('liberer',a.m.code);if(!x)return'Il faut internet pour libérer l\'appareil. Regardez votre connexion, puis réessayez.';if(!x.ok)return x.msg||'Ça n\'a pas marché. Réessayez.';const b=lireA();b.vus=(b.vus||[]).filter(z=>z!=b.m.serie);delete b.m;ecrireA(b);return''};
const IOS=()=>(/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!navigator.standalone;
const garde=()=>{if(MODE=='vente'&&!verrou()&&'serviceWorker'in navigator)navigator.serviceWorker.ready.then(r=>r.active?.postMessage('tout')).catch(()=>{})};
if(MODE=='vente'&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(garde).catch(()=>{});
/* mise à jour : si rien n'a encore été touché, la nouvelle version s'affiche toute seule ; sinon, à la prochaine ouverture */
if(MODE=='vente'&&'serviceWorker'in navigator){let la=!!navigator.serviceWorker.controller,tch=0;addEventListener('pointerdown',()=>tch=1,true);addEventListener('keydown',()=>tch=1,true);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(la&&!tch)location.reload();la=true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})})}

/* ===== les écrans ===== */
const lCgv=`<a href="${CGV}" target="_blank" rel="noopener">Conditions générales de vente</a>`;
const champCode=()=>`<label for="cde" style="font-weight:700">Le code</label><input id="cde" class="cde" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Colle le code ici"><button class="go" data-a="valcode">Valider le code</button><p id="cdm" role="status" style="font-weight:700;color:var(--or)"></p>`;
function porte(){const e=acces(),f=e.k=='fini';poser(`<div class="pag prt"><h2>${f?'L\'accès est terminé':'Il te faut un code'}</h2><p style="font-size:18px">${f?`Il s'est arrêté le ${jourL(e.fin)}. Ce que tu as fait est gardé sur cet appareil : tout revient avec un nouveau code.`:'Un adulte l\'a reçu par e-mail, juste après l\'achat. Demande-lui, et colle-le ici.'}</p>
 ${!f&&IOS()?`<div class="car" style="--c:var(--or)"><b>Sur iPhone ou iPad, commence par ici</b><ol style="margin:0;padding-left:22px;display:grid;gap:6px"><li>Ouvre cette page dans Safari.</li><li>Touche le bouton Partager, un carré avec une flèche vers le haut.</li><li>Touche « Sur l'écran d'accueil ».</li><li>Ouvre l'appli avec sa nouvelle icône, puis colle le code là.</li></ol><p style="font-size:15.500px">Sans ça, Safari peut effacer le code et ta progression après quelques jours.</p></div>`:''}
 <div class="car" style="display:grid;gap:12px">${champCode()}</div>
 <details class="pli" style="--c:#ff8fc4"><summary><b>${f?'Continuer 12 mois de plus':'Pas encore de code ?'}</b><small>Pour les parents</small></summary><div><p>L'accès dure 12 mois, à partir du jour où le code est entré. Il est prévu pour les ados d'un même foyer, sur 3 appareils au maximum. Vous payez une seule fois : rien n'est prélevé à la fin.</p>${ACHAT?`<p><a href="${ACHAT}" target="_blank" rel="noopener">Acheter pour ${PRIX}</a></p>`:''}<p>Une question ? L'adresse de Sophie Garcia est dans les ${lCgv}.</p></div></details>
 <button class="gho" data-a="aide">J'ai besoin d'aide maintenant</button><p style="font-size:13.500px;text-align:center;color:#d8d3ff">© 2026 Sophie Garcia – Neuropsychologue. Tous droits réservés.</p></div>${haut('',0)}`,'porte')}
const lAcces=()=>'<button class="gho" data-a="acces">Mon accès et mon code</button>';
const act9={
 acces(){const e=acces();poser(`<div class="pag"><h2>Mon accès</h2><p style="font-size:18px">${e.k=='code'?`L'accès est ouvert jusqu'au <b>${jourL(e.fin)}</b>. Rien ne sera prélevé à cette date.`:"Aperçu : dans l'application en vente, la date de fin de l'accès s'affiche ici."}</p>
 <details class="pli" style="--c:#4df0e0"><summary><b>J'ai un nouveau code</b><small>Les jours restants s'ajoutent</small></summary><div style="display:grid;gap:12px">${champCode()}</div></details>
 <details class="pli" style="--c:#ffd987"><summary><b>Changer d'appareil</b><small>3 appareils au maximum</small></summary><div><p>Un deuxième navigateur compte comme un appareil de plus. Pour laisser la place à un autre appareil, libère celui-ci.</p><p>Attention : ta progression ne passe pas d'un appareil à l'autre. Elle reste ici.</p><p>Un appareil perdu ? Un adulte peut écrire à Sophie Garcia : son adresse est dans les ${lCgv}.</p><button class="gho" data-a="libere">Libérer cet appareil</button><p id="lbm" role="status" style="font-weight:700;color:var(--or)"></p></div></details></div>${haut('','propos')}`,'acces')},
 async valcode(){if(act9.occ)return;act9.occ=1;$('#cdm').textContent='Un instant, le code est vérifié…';const x=await activer($('#cde').value);act9.occ=0;const m=$('#cdm');if(!m)return;if(x){m.textContent=x;return}garde();if(vue=='porte'){m.style.color='var(--turq)';m.textContent=`C'est bon, l'accès est ouvert jusqu'au ${jourL(acces().fin)}.`;setTimeout(()=>act.entrer(),window.DL===0?50:1800)}else act9.acces()},
 async libere(b){const m=$('#lbm');if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Libérer pour de bon ? Touche encore';return}if(MODE!='vente'){m.textContent="Aperçu : dans l'application en vente, l'appareil est libéré ici.";return}m.textContent='Un instant…';const x=await liberer();if(x){if($('#lbm'))$('#lbm').textContent=x;return}porte()}};
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='cde'){e.preventDefault();act9.valcode()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&verrou()&&!['ouverture','aide','porte'].includes(vue))porte()});
