/* ===== L'accroche, à la première ouverture : deux écrans ===== S.intro = 1 une fois vue */
const act6={
 accroche(){poser(`<div class="ac ci"><button class="acx" data-a="acFin">Flemme</button><h2>Une appli sur les émotions ? Flemme.<small>OK. Juste dix secondes, alors.</small></h2><div class="acf"><div class="aco">on se voit samedi ?? j'ai trop hâte 😄</div><div class="aci" style="--d:1">ok.</div></div><p style="--d:2">Tu reçois ça. Tu ressens quoi ?</p><div class="acb" style="--d:2">${['De la colère','Du stress','De la tristesse','Rien de spécial'].map((t,i)=>`<button data-a="ac2" data-k="${i}">${fr(t)}</button>`).join('')}</div></div>`,'accroche')},
 ac2(b){const ok=b.dataset.k=='3';poser(`<div class="ac co"><button class="acx" data-a="acFin">Passer</button><h2>En fait, cette personne courait après son bus.</h2><p>${ok?'Toi, rien de spécial. Quelqu\'un d\'autre aurait été en colère. Le même message ne fait pas le même effet à tout le monde.':'Ton cerveau a interprété le message avant de savoir, et l\'émotion est venue avec. C\'est normal, il va très vite.'}</p><p>Une émotion, ça ne se choisit pas. Ce que tu en fais, ça s'apprend.</p><button class="go" data-a="ac3">Et comment on apprend ?</button></div>`,'accroche')},
 acFin(){S.intro=1;save();S.niv?accueil():act8.niveau()},
 entrer(){S.intro?(S.niv?accueil():act8.niveau()):act6.accroche()},
 /* page de transition, puis l'accueil et la visite */
 ac3(){poser(`<div class="ac tr"><img src="img/bande.webp" alt="Sami, Inès et Alex rient, assis sur le muret du port."><h2>Bon.<br>Tu tentes le coup ?</h2><p>Sami, Inès et Alex t'attendent. C'est toi qui décides de tout, et personne ne regarde.</p><button class="go" data-a="acVis">Allez, je tente</button><button class="gho" data-a="acVis">Flemme… mais montre quand même</button></div>`,'accroche')},
 acVis(){S.intro=1;save();if(!S.niv)return act8.niveau({dataset:{k:'vis'}});accueil();visite(0)},
 quoi(){visite(0)}
};
/* ===== Page d'ouverture, à chaque lancement ===== */
const OV_F=[[62,58],[71,62],[80,55],[88,60],[55,66],[76,70],[92,68],[66,74],[84,78],[58,80]];
function ouverture(){poser(`<div class="ouv"><div class="ovi" role="img" aria-label="Une ville au bord de la mer, au coucher du soleil"><img src="img/ville-soir.webp" alt="">${OV_F.map((p,i)=>`<i style="left:${p[0]}%;top:${p[1]}%;animation-delay:${1+i*.35}s"></i>`).join('')}</div><div class="ovt"><h1>L'éveil<br>de l'île</h1><p>Comprends ce que tu ressens.<br>Choisis ce que tu en fais.</p></div><div class="ovb"><button class="go" data-a="entrer">Entrer sur l'île</button><button class="gho" data-a="refuge">Là, ça déborde</button><p>© 2026 Sophie Garcia – Neuropsychologue. Tous droits réservés.</p></div></div>`,'ouverture')}
