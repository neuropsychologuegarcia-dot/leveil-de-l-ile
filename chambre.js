/* ===== Ta chambre : le mur de souvenirs =====
 une photo par épisode joué, une ampoule par fin trouvée, et les phrases « À garder en tête » que l'ado a gagnées */
const finsDe=(k,x)=>Object.keys(x.fins).filter(i=>S.fins.includes(x.fo?x.fo+i:+i));
const act3={
 mur(){const E2=Object.entries(EPS),tot=E2.reduce((a,[,x])=>a+Object.keys(x.fins).length,0),n=E2.reduce((a,[k,x])=>a+finsDe(k,x).length,0);
  poser(`<div class="mur"><img class="fdm" src="img/nuit.webp" alt=""><div class="pag"><h2>Ta chambre</h2><div class="deux"><button class="bil ros" data-a="defis"><b>Mes défis</b><small>${S.dfc?'1 en cours. Alors ?':'Un petit truc à essayer en vrai'}</small></button><button class="bil" data-a="bilan"><b>Mieux me connaître</b><small>Ce qui revient souvent chez moi</small></button></div><h3>Mes photos</h3><p style="font-size:16.5px">${n?`${n} fin${n>1?'s':''} trouvée${n>1?'s':''} sur ${tot}. Chaque fin allume une ampoule.`:'Joue une histoire : ta première photo arrivera ici, et une ampoule s\'allumera.'}</p>
  <div class="gui${nPv('maitrise')>4?' coul':''}" role="img" aria-label="${n} ampoules allumées sur ${tot}">${Array.from({length:tot},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
  <div class="pola">${E2.map(([k,x],i)=>{const f=finsDe(k,x).length,t=Object.keys(x.fins).length;return f?`<button data-a="souvenir" data-k="${k}" class="${f==t?'or':''}" style="--r:${[-3,2,-1.5,3][i%4]}deg"><img src="img/${im(x.img)}.webp" alt="" style="object-position:${x.pos}"><b>${x.n}</b><small>${f==t?'Tout trouvé':`${f} sur ${t}`}</small></button>`:`<button data-a="episode" data-k="${k}" class="vide" style="--r:${[-3,2,-1.5,3][i%4]}deg"><span aria-hidden="true">?</span><b>${S.niv=='l'?x.n:numE(x)}</b><small>À découvrir</small></button>`}).join('')}</div>
  ${aFin('bande:1')?'<figure class="bande"><img src="img/crepes.webp" alt="Devant la cabane à crêpes, Sami fait le poisson, Inès éclate de rire et Alex louche, du chocolat sur le nez."><figcaption>Le soir au port. Signé : Sami, Inès, Alex, et le chat.</figcaption></figure>':''}${E2.filter(([k,x])=>finsDe(k,x).length).length>2?'<figure class="bande"><img src="img/bande.webp" alt="Sami, Inès et Alex rient, assis sur le muret du port."><figcaption>La bande</figcaption></figure>':'<p class="bandv">Joue trois histoires différentes : une grande photo arrivera sur ton mur.</p>'}
  <h3>Mes pouvoirs</h3>${jauges()}
  ${cadeaux()}
  <button class="gho" data-a="qui">Changer de personnage</button><button class="gho" data-a="niveau" data-k="mur">Collège ou lycée ?</button></div></div>${haut('')}`,'mur')},
 souvenir(b){const k=b.dataset.k,x=EPS[k],f=finsDe(k,x);
  poser(`<div class="mur"><img class="fdm" src="img/nuit.webp" alt=""><div class="pag"><h2>${fr(x.n)}</h2><p style="font-size:18px">Ce que tu as gagné ici. Relis-les un jour où tu en as besoin.</p>
  ${Object.entries(x.fins).map(([i,y])=>f.includes(i)?`<div class="car" style="--c:${x.c}"><b>${fr(y.t)}</b><p>${fr(y.k)}</p></div>`:`<div class="car" style="--c:#d8d3ff;opacity:.75"><b>Une fin encore cachée</b><p>Rejoue l'histoire, et choisis autrement.</p></div>`).join('')}
  <button class="go" data-a="episode" data-k="${k}">Rejouer l'épisode</button><button class="gho" data-a="mur">Retour à ta chambre</button></div></div>${haut('','mur')}`,'souvenir')}
};
