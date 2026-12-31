/* ===== La scène secrète et les cadeaux de la chambre ===== */
const joues=()=>Object.keys(EPS).filter(k=>nFin(k)).length;
const aFin=(...l)=>l.some(x=>S.fins.map(String).includes(x));
/* les phrases changent selon les fins que l'ado a trouvées */
const epBande=()=>({
 a:{s:[
  ['n','Vendredi, 18 h 30. Un message de Sami : « viens au port, j\'ai pris trop de crêpes ».',{bg:'port',e:0}],
  ['sv',aFin('note:2','note:3')?'Douze crêpes pour quatre. Tu vois, ça sert, les fractions.':'J\'en ai pris douze. On est quatre. Aucun regret.',{e:'s-sourire'}],
  ['iv',aFin('3')?'T\'as vu ? Cette fois, je t\'ai écrit avant.':'Ah, te voilà ! On t\'attendait pour commencer.',{e:'sourire'}],
  ['xv',aFin('alex:3')?'J\'ai toujours ton capuchon. Je l\'ai pas revendu, finalement.':'Tiens, je t\'ai gardé la place avec vue.',{e:'a-sourire'}],
  ['sv',aFin('expose:2','expose:3')?'J\'ai encore rêvé que je faisais un exposé en pyjama. Mais là, j\'ai eu 18.':'Mon chat vous dit bonjour. Enfin, il dort.',{e:'s-sourire'}],
  ['n','Le soleil descend. Alex a du chocolat sur le nez. Personne ne lui dit.',{e:0}],
  ['iv',aFin('filtre:3')?'On fait une photo ? Pixel est parti, mais tant pis.':'On fait une photo ?',{e:'sourire'}]],
  q:'C\'est toi qui la prends. Tu leur dis quoi ?',
  ch:[['« Faites votre pire tête ! »','tete'],['« Celui qui rit a perdu. »','rire'],['« Bougez pas. C\'est bien comme ça. »','bien']]},
 tete:{s:[['n','Ils se regardent tous les trois. Ils préparent un truc, c\'est sûr.',{e:0}]],go:'clic'},
 rire:{s:[['n','Trois secondes de silence. Ils se retiennent. Ça ne va pas durer.',{e:0}]],go:'clic'},
 bien:{s:[['xv','On fait rien, là.',{e:'a-sourire'}],['mv','Justement.',{e:0}]],go:'clic'},
 clic:{s:[['n','Tu lèves le téléphone. Tu attends la bonne seconde.',{e:0}],['n','Et là, Sami fait le poisson. Alex louche. Inès explose de rire.'],['n','Clic.']],end:1}});
/* rangée à part : elle ne compte ni dans les dix histoires, ni dans les fins à trouver */
Object.defineProperty(EPS,'bande',{enumerable:false,value:{num:'',n:'Le soir au port',get ep(){return epBande()},fins:{1:{}},fo:'bande:',nom:'Inès',per:['s-sourire','sourire','a-sourire'],finale:1}});

const CADEAUX={
 lecture:['Le chat de Sami','La photo la plus moche. Promis, juré.','<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#ffb7a0"/><path d="M0 84h120v36H0Z" fill="#c9708a"/><path d="M22 120c-4-34 8-52 38-52s42 18 38 52Z" fill="#7f7a96"/><path d="M27 28l7 26 18-12ZM93 28l-7 26-18-12Z" fill="#7f7a96"/><path d="M32 35l5 15 9-7ZM88 35l-5 15-9-7Z" fill="#f59cb0"/><ellipse cx="60" cy="63" rx="36" ry="28" fill="#8e89a6"/><path d="M60 36v13M50 38l2 10M70 38l-2 10" stroke="#5f5a78" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="60" r="10" fill="#fff"/><circle cx="75" cy="58" r="12" fill="#fff"/><circle cx="51" cy="62" r="4.500" fill="#20163f"/><circle cx="68" cy="61" r="5" fill="#20163f"/><path d="M56 71h8l-4 5Z" fill="#f2768f"/><path d="M60 76c-3 5-10 5-13 1M60 76c3 5 10 5 13 1" fill="none" stroke="#3b3355" stroke-width="2.500" stroke-linecap="round"/><path d="M62 79c0 9 11 10 11 1l-2-2Z" fill="#ff6f91"/><path d="M34 70l-19-3M34 75l-18 5M86 70l19-3M86 75l18 5" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><path d="M36 90c14 8 34 8 48 0" fill="none" stroke="#5f5a78" stroke-width="3" stroke-linecap="round"/></svg>'],
 recul:['L\'affiche des volcans','Celle de l\'exposé. Elle a survécu.','<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#ff8a5c"/><circle cx="60" cy="52" r="34" fill="#ffd25c"/><path d="M60 34c-10-14 4-20-2-30 16 6 20 18 12 30Z" fill="#ff4f6d"/><path d="M52 34c-12-2-14-14-8-20 2 8 10 8 14 20ZM70 34c12-4 16-12 12-20-4 8-10 8-14 20Z" fill="#ff7a4d"/><path d="M6 104 46 40c6 5 22 5 28 0l40 64Z" fill="#3b2467"/><path d="M46 40c6 5 22 5 28 0l5 9c-4 6-7-2-10 6-3 9-6-3-9 8-4 11-6-7-10-4-3 3-5-5-9-9Z" fill="#ff5a4a"/><rect y="94" width="120" height="26" fill="#20123f"/><text x="60" y="112" text-anchor="middle" font-family="Titre,sans-serif" font-size="15" fill="#ffd987">LES VOLCANS</text></svg>'],
 maitrise:['La guirlande de couleur','Les ampoules de ta chambre ont changé.','<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#24125f"/><path d="M-4 24c30 30 94 30 128 0M-4 66c30 30 94 30 128 0" fill="none" stroke="#120833" stroke-width="3"/><g stroke="#ffffff80"><ellipse cx="18" cy="48" rx="8" ry="11" fill="#ff6fb3"/><ellipse cx="46" cy="58" rx="8" ry="11" fill="#ffd25c"/><ellipse cx="75" cy="58" rx="8" ry="11" fill="#4df0e0"/><ellipse cx="102" cy="48" rx="8" ry="11" fill="#b79bff"/><ellipse cx="18" cy="90" rx="8" ry="11" fill="#4df0e0"/><ellipse cx="46" cy="100" rx="8" ry="11" fill="#b79bff"/><ellipse cx="75" cy="100" rx="8" ry="11" fill="#ff6fb3"/><ellipse cx="102" cy="90" rx="8" ry="11" fill="#ffd25c"/></g></svg>']};
const cadeaux=()=>`<h3>Mes cadeaux</h3><p style="font-size:16.500px">Cinq points dans un pouvoir, et un cadeau arrive.</p><div class="pola">${Object.entries(CADEAUX).map(([k,c],i)=>{const n=nPv(k),r=`style="--r:${[2,-2,1.5][i]}deg"`;return n>4?`<div class="pol" ${r}><span>${c[2]}</span><b>${c[0]}</b><small>${c[1]}</small></div>`:`<div class="pol vide" ${r}><span aria-hidden="true">?</span><b>${POUV[k][0]}</b><small>${n} sur 5</small></div>`}).join('')}</div>`;
/* petit bandeau quand un cadeau arrive */
const cadeauArrive=k=>{document.getElementById('cado')?.remove();document.body.insertAdjacentHTML('beforeend',nb(`<div id="cado" role="status"><span>${CADEAUX[k][2]}</span><p><b>Un cadeau dans ta chambre</b>${CADEAUX[k][0]}</p></div>`));setTimeout(()=>document.getElementById('cado')?.remove(),4200)};

const bonusListe=()=>{const n=joues();return n>9?`<button class="bon" data-a="episode" data-k="bande"><img src="img/crepes.webp" alt=""><span><i>Scène secrète</i><b>Le soir au port</b></span></button>`:`<div class="bon ferme"><img src="img/crepes.webp" alt=""><span><i>Scène secrète, ${Math.min(n,10)} sur 10</i><b>Termine dix histoires pour l'ouvrir</b></span></div>`};
const bonusAccueil=()=>joues()>9&&!aFin('bande:1')?`<button class="lieu" style="--c:#ffd987" data-a="episode" data-k="bande"><img src="img/port.webp" alt="" style="object-position:70% 50%"><span><i>Scène secrète débloquée</i><b>Le soir au port</b><small>Sami : « viens, j'ai pris trop de crêpes ».</small></span></button>`:'';
function finale(){if(!aFin('bande:1')){S.fins.push('bande:1');save()}
 const E=Object.entries(EPS),tot=E.reduce((a,[,x])=>a+Object.keys(x.fins).length,0),n=E.reduce((a,[k])=>a+nFin(k),0);
 poser(`<div class="pag fdf"><figure class="bande gr"><img src="img/crepes.webp" alt="Devant la cabane à crêpes, Sami fait le poisson, Inès éclate de rire et Alex louche, du chocolat sur le nez."><figcaption>Le soir au port</figcaption></figure>
 <h2>Dix histoires. Et tu es encore là.</h2><p style="font-size:18px">Des messages trop vite envoyés, des silences, des portes qui claquent, des « oui oui ». Et chaque fois, tu as essayé quelque chose.</p>
 <div class="car"><b>À garder en tête</b><p>Ce que tu ressens, tu ne le choisis pas. Ce que tu en fais, ça s'apprend. Et personne n'y arrive à tous les coups, même les adultes.</p></div>
 <button class="go" data-a="mur">Accrocher la photo dans ma chambre</button>${n<tot?`<button class="gho" data-a="histoires">Il reste ${tot-n} fin${tot-n>1?'s':''} à trouver</button>`:''}<button class="gho" data-a="accueil">Retour à la ville</button></div>${haut('')}`,'fin')}
