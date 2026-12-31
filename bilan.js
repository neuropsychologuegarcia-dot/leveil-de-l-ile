/* ===== « Et moi, j'aurais dit quoi ? » et « Ce que j'apprends sur moi » =====
 S.mots = [{k,t,g}] : phrases écrites (k épisode, g ce qu'il y a dedans) · S.res = {épisode:{e,p}} : dernier choix d'émotion et de pensée */
const SITU={
 vu:'Inès n\'a pas répondu. Et tu viens de la voir en story, à une fête. Tu lui écris quoi ?',
 groupe:'Nathan se moque de Sami dans le groupe de la classe. Tu écris quoi ? À Nathan, ou juste à Sami.',
 partie:'Maman a coupé le wifi en pleine dernière manche. Tu lui dis quoi ?',
 note:'Tu as eu 4 sur 20 en maths. Tu l\'annonces comment à Maman ?',
 photo:'Tom a posté une photo de toi sans te demander. Tu en parles comment à un adulte ?',
 plafond:'Sami te demande si ça va. Et en vrai, pas trop. Tu lui réponds quoi ?',
 alex:'Alex te dit que c\'est de l\'amitié, pas plus. Tu réponds quoi ?',
 expose:'C\'est bientôt ton tour de passer, et tu as le trac. Tu le dis comment au prof ?',
 filtre:'Inès veut une photo, et aujourd\'hui tu ne t\'aimes pas trop. Tu lui dis quoi ?',
 porte:'Tu es Maman. Tu as appelé deux fois, les pâtes refroidissent. Tu dis quoi ?',
 apres:'« Alors, tu veux faire quoi plus tard ? » Et tu ne sais pas. Tu réponds quoi ?',
 soiree:'On te met un gobelet dans la main, et tu n\'en as pas envie. Tu dis quoi ?',
 controle:'Charlie te demande ton code de téléphone. Tu réponds quoi ?',
 fini:'C\'est fini, et tu as envie d\'en parler à quelqu\'un. Tu commences comment ?',
 route:'Ta bande n\'écrit plus. Elle te manque. Tu envoies quoi ?'};
const DANS=[
 ['f','Ce qui s\'est passé','« Tu n\'as pas répondu samedi »','#4df0e0'],
 ['r','Ce que ça me fait','« Ça m\'a fait bizarre »','#ff8fc4'],
 ['d','Ce que je voudrais','« J\'aimerais que tu me préviennes »','#ffd987'],
 ['o','Une question à l\'autre','« Et toi, tu l\'as vécu comment ? »','#b79bff'],
 ['a','Une attaque, ou une pique','« Comme d\'hab », « tu fais jamais rien »','#ff7a6b'],
 ['c','Je fais comme si de rien n\'était','« Oui oui, t\'inquiète »','#a9b4d8']];
const PLUS={
 f:['ce qui s\'est passé','Décris ce que tu as vu ou entendu, sans juger : « Samedi, tu n\'as pas répondu. » C\'est plus difficile à contester.'],
 r:['ce que ça te fait','Ajoute « ça m\'a fait… ». L\'autre ne peut pas le deviner.'],
 d:['ce que tu voudrais','Ajoute « la prochaine fois, j\'aimerais… ». Sinon, l\'autre ne sait pas quoi faire.']};
/* émotions et pensées des histoires, rangées par famille (null = ne compte pas). Exclus : l'épisode 10 (c'est Maman) et les listes qui n'offrent qu'une seule famille (épisodes 3 et 8) */
const EMF={vu:['p','j','p','c','q'],groupe:[null,'c','s',null,'q'],note:['h','s','p','c',null],photo:['h','c','s','h',null],plafond:[null,null,null,'p',null],alex:[null,'s','h','q',null],filtre:['h','j','p','c',null],apres:['h','s','p','c',null],soiree:[null,'s','s',null,null],controle:[null,'h','s','c','q'],fini:['p','c','q','h',null],route:['p','p','h',null,null]};
const EMN={
 c:['La colère','#ff7a6b','Elle dit souvent qu\'une limite a été passée. Laisse-la redescendre, puis dis laquelle.'],
 p:['La peine','#8fb8ff','Tristesse, rejet, solitude… Elle dit que quelque chose compte pour toi. Un peu de compagnie peut aider, même sans parler.'],
 s:['Le stress, la peur','#ffd987','Ton corps se prépare. Souffler longtemps peut l\'aider à redescendre, et préparer un petit bout aussi.'],
 h:['La honte, la gêne','#ff8fc4','Elle donne envie de se cacher. Elle pèse souvent moins une fois racontée à une personne sûre.'],
 j:['L\'envie, la jalousie','#b79bff','Elle montre ce qui te manque. C\'est une bonne piste pour savoir quoi demander.'],
 q:['Difficile à dire','#a9b4d8','Ne pas savoir, c\'est une vraie réponse. « Quand ça déborde » propose des mots, si tu veux en essayer.']};
const PEF={vu:['a','m',null],groupe:['z','x',null],partie:['a',null,'t'],note:['m','x','t'],photo:['t','x','m'],plafond:['z','x','a'],alex:['a','x','a'],filtre:['t',null,'a'],apres:['t','x','z'],soiree:['x','t','z'],controle:['z',null,'m'],fini:['x','m',null],route:['a','x','z']};
const PEN={
 a:['Deviner ce que l\'autre pense','#ff8fc4','La question qui aide : « Est-ce que je le sais, ou est-ce que je le devine ? »'],
 x:['Prévoir le pire','#ffd987','La question qui aide : « Et si ça se passait moyen, ça donnerait quoi ? »'],
 t:['Dire « tout », « rien », « toujours »','#4df0e0','La question qui aide : « Est-ce qu\'il y a eu une seule fois où c\'était différent ? »'],
 m:['Te mettre la faute dessus','#b79bff','La question qui aide : « Je dirais quoi à quelqu\'un que j\'aime bien, à ma place ? »'],
 z:['Te dire que ce n\'est rien','#a9b4d8','La question qui aide : « Si ça arrivait à Sami, je trouverais ça normal ? »']};
const noteRes=(i,k,noir)=>{if(!EMF[XK]&&!PEF[XK])return;S.res=S.res||{};const r=S.res[XK]=S.res[XK]||{};if(noir)delete r.e;else r[i?'p':'e']=k;save()};
const compte=(F,c)=>{const n={};for(const k in S.res||{}){const v=F[k]&&F[k][S.res[k][c]];if(v)n[v]=(n[v]||0)+1}return Object.entries(n).sort((a,b)=>b[1]-a[1])};
const barres=(l,N,m)=>`<div class="bar">${l.map(([k,n])=>`<div style="--c:${N[k][1]};--w:${Math.round(n/m*100)}%"><span>${fr(N[k][0])}</span><i></i><b>${n}</b></div>`).join('')}</div>`;
/* conseil propre à une situation, à la place du conseil général */
const COND={
 alex:{d:'Tu peux dire que ça te fait quelque chose, sans demander à Alex de changer d\'avis.'},
 groupe:{r:'Si tu écris à Sami : dis-lui que tu as vu, et que tu es là.',d:'Si tu écris à Sami : demande-lui ce qui l\'aiderait. Si tu écris à Nathan : « Supprime », ça suffit.',f:'Dis juste ce que tu as vu, sans insulte.'},
 porte:{d:'Dis ce que Maman voudrait, pour ce soir et pour les prochaines fois.'}};
const PIQ='Garde ce que tu ressens, et enlève la pique.';
let P={};
const act5={
 mots(b){const k=b.dataset.k;P={k,t:'',g:[],i:-1};act5.mEcr()},
 mEcr(tip){ecran(`<p class="pt">${fr(EPS[P.k].n)}</p><h2 style="font-size:25px">${fr(SITU[P.k])}</h2>${typeof tip=='string'?`<div class="car" style="--c:var(--or)"><b>Pour la réécrire</b><p>${fr(tip)}</p></div>`:'<p>Comme ça te vient. Il n\'y a pas de bonne réponse, et personne ne la verra.</p>'}<textarea id="mt" class="zt" maxlength="300" aria-label="Ta réponse"></textarea><button class="go" data-a="mDans">Suivant</button><p class="pt" id="mn" role="status"></p>`,'mEcr','bilan');$('#mt').value=P.t},
 mDans(){const e=$('#mt');if(e){const t=e.value.trim();if(!t){$('#mn').textContent='Écris au moins quelques mots, même « je sais pas ».';return}P.t=t;const v=t.replace(/’/g,'\'');if(NOIR.test(v)||/me (griff|br[uû]l|faire vomir|faire saigner)/i.test(v)){ecran(`<h2 style="margin-top:auto">Ce que tu as écrit compte</h2><p style="font-size:18px;margin-bottom:auto">Ça, ce n'est pas une phrase à améliorer. Montre-la à un adulte de confiance aujourd'hui, ou touche « Voir l'aide ».</p><button class="go" data-a="aide">Voir l'aide</button><button class="gho" data-a="mRe">Revenir à ma phrase</button>`,'mStop','bilan');return aide(2)}}
  ecran(`<div class="msg">${esc(P.t)}</div><h2 style="font-size:25px">Il y a quoi, dans ta phrase ?</h2><p>Relis-la, et touche tout ce que tu y trouves.</p><div class="dan">${DANS.map(x=>`<button data-a="mTag" data-k="${x[0]}" style="--c:${x[3]}" aria-pressed="${P.g.includes(x[0])}"><b>${fr(x[1])}</b><small>${fr(x[2])}</small></button>`).join('')}</div><button class="go" data-a="mFin">Voir</button>`,'mDans','mRe')},
 mTag(b){const k=b.dataset.k,on=P.g.includes(k);P.g=on?P.g.filter(x=>x!=k):[...P.g,k];b.setAttribute('aria-pressed',!on)},
 mRe(){act5.mEcr()},
 manque(){return['r','d','f'].find(x=>!P.g.includes(x))},
 tuyau(){const q=act5.manque();return P.g.includes('a')?PIQ+(q?' '+(COND[P.k]?.[q]||PLUS[q][1]):''):q?COND[P.k]?.[q]||PLUS[q][1]:''},
 mFin(){const g=P.g,q=act5.tuyau(),n=['f','r','d'].filter(x=>g.includes(x)).length;S.mots=S.mots||[];const o={k:P.k,t:P.t,g};if(P.i<0){S.mots.push(o);if(S.mots.length>30)S.mots.shift();P.i=S.mots.length-1}else S.mots[P.i]=o;save();
  const[t,x]=g.includes('a')?['C\'est sorti un peu fort','Ça arrive quand ça touche. Le risque, c\'est que l\'autre réponde à l\'attaque, et passe à côté de ce que tu ressens.']:g.includes('c')&&!n?['Tu gardes ça pour toi','Parfois, c\'est le bon choix, surtout sur le moment. Mais l\'autre ne peut pas deviner que ça compte.']:n==3?['Tout y est','Ce qui s\'est passé, ce que ça te fait, ce que tu voudrais. L\'autre a tout pour comprendre. Ça ne garantit pas sa réponse, mais ta part est faite.']:n?['Il y a déjà du vrai là-dedans',`L'autre sait ${['f','r','d'].filter(x=>g.includes(x)).map(x=>PLUS[x][0]).join(', et ')}. C'est déjà beaucoup.`]:['C\'est ta première version','Souvent, la première sert juste à démarrer.'];
  ecran(`<div class="msg">${esc(P.t)}</div><h2>${fr(t)}</h2><p style="font-size:18px">${fr(x)}</p>${q?`<div class="car" style="--c:var(--or)"><b>Si tu veux aller plus loin</b><p>${fr(q)}</p></div><button class="go" data-a="mPlus">La réécrire</button>`:''}<button class="${q?'gho':'go'}" data-a="bilan">La garder comme ça</button><p class="pt">Si la personne en face te fait peur ou te fait du mal, tu n'as rien à lui expliquer : touche « Aide ».</p>`,'mFin','mDans')},
 mPlus(){act5.mEcr(act5.tuyau())},
 mOte(b){S.mots.splice(+b.dataset.k,1);save();act5.bilan()},

 bilan(){const M=S.mots||[],MM=M.filter(m=>m.k!='porte'),nb=Object.keys(S.res||{}).length,E=compte(EMF,'e'),R=compte(PEF,'p'),f=faits(),mx=l=>l[0]?l[0][1]:1;
  const tete=(l,N,t)=>{if(!l.length)return'<p>Rien qui revient, pour l\'instant.</p>';const h=l.filter(x=>x[1]==l[0][1]);return l[0][1]<3?`<p>C'est encore un peu tôt pour dire ce qui revient. Plus tu joues, plus ça se précise.</p>`:h.length>2?`<p>Ça change selon les histoires. Rien ne revient plus que le reste.</p>`:`<p>${t} : <strong>${h.map(x=>fr(N[x[0]][0])).join('</strong> et <strong>')}</strong>.</p><p>${fr(N[l[0][0]][2])}</p>`};
  const c=DANS.map(x=>[x[0],MM.filter(m=>m.g.includes(x[0])).length]),DN=Object.fromEntries(DANS.map(x=>[x[0],[x[1],x[3]]])),cl=c.filter(x=>x[1]),b3=c.filter(x=>'frd'.includes(x[0])).sort((a,b)=>b[1]-a[1]),na=c[4][1],bas=b3[2];
  ecran(`<h2>Ce que j'apprends sur moi</h2><p>Ça vient de tes choix et de tes phrases. Ce n'est pas un test, et ça ne dit pas qui tu es. Juste ce qui revient souvent, en ce moment.</p>
  <div class="car" style="--c:#ff8fc4"><b>Dans les histoires, je ressens…</b>${nb<3?`<p>Joue encore ${3-nb} histoire${3-nb>1?'s':''} pour voir ce qui revient.</p>`:tete(E,EMN,'Revenu le plus souvent, dans ces histoires')+barres(E,EMN,mx(E))}</div>
  <div class="car" style="--c:var(--or)"><b>Sur le moment, je me dis…</b>${nb<3?'<p>Ça s\'affichera en même temps.</p>':tete(R,PEN,'Revenu le plus souvent, dans ces histoires')+barres(R,PEN,mx(R))}</div>
  <div class="car"><b>Quand je réponds, je dis…</b>${MM.length<3?`<p>${MM.length?`Tu as écrit ${MM.length} phrase${MM.length>1?'s':''}. Encore ${3-MM.length}`:'Écris trois phrases'}, et tu verras ta façon de répondre.</p>`:`${barres(cl,DN,MM.length)}<p>Sur ${MM.length} phrases.${b3[0][1]>bas[1]?` Dans ces phrases, il y a surtout ${PLUS[b3[0][0]][0].replace(/'/g,'’')}. Tu peux essayer d'ajouter ${PLUS[bas[0]][0].replace(/'/g,'’')}.`:bas[1]?' Tu mets un peu de tout, et ça aide l\'autre à comprendre.':''}</p>${b3[0][1]>bas[1]||!bas[1]?`<p>${fr(PLUS[bas[0]][1])}</p>`:''}${na>1?'<p>Il y a une pique dans plusieurs phrases. Souvent, c\'est que ça touche. Souffler trois fois avant d\'écrire peut aider.</p>':''}`}</div>
  ${f.length?`<div class="car" style="--c:var(--rose)"><b>Dans la vraie vie</b><p>${f.length} défi${f.length>1?'s':''} fait${f.length>1?'s':''}${f.filter(x=>x.v<x.a).length?`, dont ${f.filter(x=>x.v<x.a).length} moins dur${f.filter(x=>x.v<x.a).length>1?'s':''} que prévu`:''}.</p></div>`:''}
  <h3>Et moi, j'aurais dit quoi ?</h3><p>Choisis une situation, et écris ta réponse à toi.</p><div class="puc ed" style="--c:#4df0e0">${Object.keys(SITU).filter(k=>Object.keys(EPS).includes(k)).map(k=>`<button data-a="mots" data-k="${k}">${fr(EPS[k].n)}</button>`).join('')}</div>
  ${M.length?`<h3>Mes phrases</h3><div class="his">${M.map((m,i)=>`<div class="ph"><span><small>${fr(EPS[m.k].n)}</small>${esc(m.t)}</span><button data-a="mOte" data-k="${i}">Effacer</button></div>`).reverse().join('')}</div>`:''}
  <p class="pt">Tout reste sur cet appareil. Si quelque chose te pèse là-dedans, tu peux le montrer à un adulte de confiance.</p>`,'bilan','mur')}
};
