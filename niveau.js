/* ===== Collège ou lycée ? ===== S.niv = 'c' ou 'l'. Au collège, la saison 2 n'apparaît nulle part ; au lycée, elle passe devant. */
const TOUS={...EPS},SAIS=n=>Object.keys(TOUS).filter(k=>(TOUS[k].s||1)==n);
/* au lycée, on alterne : une histoire du lycée, puis une ou deux d'avant */
const ORDL=['apres','vu','alex','soiree','photo','filtre','controle','groupe','partie','fini','porte','plafond','note','expose','route'];
const suiteDe=(k,d)=>{if(S.niv!='l')return d;const i=ORDL.indexOf(k),l=[...ORDL.slice(i+1),...ORDL.slice(0,i)];return l.find(x=>!nFin(x))||l[0]};
function rangeEPS(){const l=S.niv=='l';for(const k in TOUS)delete EPS[k];
 for(const k of l?ORDL:[...SAIS(1),...SAIS(2)])Object.defineProperty(EPS,k,{value:TOUS[k],enumerable:l||(TOUS[k].s||1)==1,configurable:true,writable:true})}
const act8={
 niveau(b){const d=b&&b.dataset&&b.dataset.k;poser(`<div class="pag nv"><h2>Toi, tu es plutôt…</h2><p style="font-size:18px">Ça change les histoires qu'on te propose. Personne d'autre ne le voit.</p>
 <button class="nvb" style="--c:#4df0e0" data-a="nivOk" data-k="c" data-v="${d||''}"><b>Au collège</b><span>Le groupe de la classe, l'exposé, le premier crush.</span></button>
 <button class="nvb" style="--c:#ff8fc4" data-a="nivOk" data-k="l" data-v="${d||''}"><b>Au lycée, ou après</b><span>L'orientation, les soirées, le couple. Et tout ce que la bande a vécu avant.</span></button></div>${d?haut('','mur'):''}`,'niveau')},
 nivOk(b){const v=b.dataset.v;S.niv=b.dataset.k;save();rangeEPS();if(v=='mur')return act.mur();accueil();if(v=='vis')visite(0)}
};
