/* ===== Épisode 9 : Sans filtre ===== i / iv = Inès. Règle : aucun chiffre, aucun régime, aucune partie du corps décrite comme « à changer ». */
const EP9={
 a:{s:[
  ['n','Samedi, 14 h. Ce soir, c\'est l\'anniversaire de Maëlle. En attendant, tu scrolles.',{bg:'chambre',e:0}],
  ['n','Que des visages parfaits. Lumière parfaite. Vacances parfaites.'],
  ['i','on se fait une photo ce soir ? 📸'],
  ['n','L\'écran s\'éteint. Dedans, il y a ton reflet. Et tu ne vois plus que ce qui ne te plaît pas.']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['La honte','Elle fait croire que tout le monde voit ce que toi, tu vois. En général, les autres regardent beaucoup moins que ça.'],
    ['L\'envie','L\'envie compare ta vraie journée avec la meilleure seconde de quelqu\'un d\'autre. Le match n\'est pas équilibré.'],
    ['La tristesse','C\'est lourd de ne pas se sentir bien dans son corps. Tu n\'as pas à faire semblant que ça va.'],
    ['La colère','Contre toi ? Contre les images ? Elle peut servir : on a le droit d\'en avoir marre des photos trop parfaites.'],
    ['Rien, je m\'en fiche','C\'est possible, et tant mieux. Certains jours, ça touche plus que d\'autres.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Tout le monde est mieux que moi. »','Tout le monde ? Tu as vu des photos choisies, retouchées, prises au bon moment. Pas des gens au réveil.'],
    ['« Si je ressemblais à ça, tout irait bien. »','C\'est ce que ces images font croire. Mais une photo ne dit pas si la personne va bien.'],
    ['« Ce soir, on va me regarder. »','Ce soir, les gens vont surtout regarder Maëlle souffler ses bougies.']]}],
  ch:[['Me prendre en photo, avec un filtre','filtre'],['Dire à Inès que je viens pas','pas'],['Poser le téléphone, et appeler Inès','appel','maitrise']]},
 filtre:{s:[
  ['n','Vingt-sept photos. Filtre, lumière, angle. Encore un filtre.'],
  ['n','Sur la dernière, la photo est parfaite. Mais ce n\'est plus vraiment toi.'],
  ['i','c\'est qui ??'],
  ['m','bah moi'],
  ['i','ah. moi je te préfère en vrai']],
  ch:[['Poster la photo filtrée quand même','poster'],['« En vrai, je m\'aime pas trop, en ce moment. »','dire','lecture']]},
 poster:{s:[
  ['n','Les cœurs arrivent. Ça fait du bien. Cinq minutes.'],
  ['n','Et puis tu te dis que ce soir, tout le monde verra la version sans filtre. Tu n\'as plus envie d\'y aller.']],end:1},
 pas:{s:[
  ['m','je viens pas ce soir'],
  ['i','quoi ??'],
  ['i','y a un truc ?']],
  ch:[['« Non, juste la flemme. »','flemme'],['« J\'ai pas envie qu\'on me regarde. »','regarde','lecture']]},
 regarde:{s:[
  ['m','j\'ai pas envie qu\'on me regarde'],
  ['i','ah. tu veux me raconter ?']],go:'dire'},
 flemme:{s:[
  ['m','non, juste la flemme'],
  ['n','21 h. Tu regardes la fête en story. Inès a un bouton sur le front. Elle rit aux éclats. Tout le monde s\'en fiche.',{bg:'chambreN'}]],end:1},
 appel:{s:[
  ['n','Elle décroche tout de suite. En visio. Avec une serviette sur la tête et un bouton sur le front.'],
  ['i','je te présente Pixel'],
  ['m','😂 bonjour Pixel'],
  ['i','il est arrivé ce matin. il a pas été invité'],
  ['n','Tu ris. Ça fait du bien. Vous raccrochez. Puis tu lui écris.']],go:'dire'},
 dire:{s:[
  ['m','en vrai, je m\'aime pas trop, en ce moment'],
  ['i','moi aussi, des fois'],
  ['i','surtout après une heure de vidéos. je ressors de là, je me sens nulle'],
  ['i','merci de me l\'avoir dit 💜']],
  ch:[['Faire le tri dans mes abonnements, avec elle','tri','maitrise'],['Me préparer, et y aller avec elle','fete']]},
 tri:{s:[
  ['n','Vous passez les comptes un par un. Une seule question : après l\'avoir regardé, je me sens comment ?'],
  ['n','Dix-neuf comptes en moins. À la place : des loutres, des dessins, et quelqu\'un qui répare de vieux vélos. Et finalement, vous y allez ensemble.']],go:'fete'},
 fete:{s:[
  ['n','19 h. L\'arrêt de bus. Inès te garde une place sur le banc.',{bg:'arret',e:'sourire'}],
  ['n','Une demi-heure après. La terrasse de Maëlle, au-dessus du port. De la musique, des ballons.',{bg:'fete',e:0}],
  ['iv','Photo ?',{e:'sourire'}],
  ['n','Clic. Quelqu\'un a les yeux fermés. Toi, tu ris de travers. Le bouton d\'Inès, alias Pixel, est en plein milieu.']],
  ch:[['La refaire, jusqu\'à ce qu\'elle soit parfaite','refaire'],['La garder comme ça','garder','maitrise']]},
 refaire:{s:[
  ['n','Onze essais. Derrière vous, on chante, on souffle les bougies. Vous l\'avez raté.',{e:'neutre'}],
  ['iv','Bon. En fait, la première était la mieux.',{e:'sourire'}]],end:2},
 garder:{s:[
  ['iv','Pixel a trop de charisme.'],
  ['mv','On l\'encadre.'],
  ['n','Vous posez le téléphone. Maëlle va souffler ses bougies.',{e:0}]],end:3}
};
const FINS9={
 1:{t:'Pas ce soir',e:'neutre',x:'Ce soir, les images ont décidé à ta place. Ça arrive à plein de gens, et ce n\'est pas un manque de volonté : elles sont faites pour qu\'on se compare. Une fête ratée, ça se rattrape. Inès sera là demain.',k:'Tu compares ton visage dans le miroir avec des images triées et retouchées. Ce n\'est pas un vrai match.',d:'Cette semaine, après dix minutes d\'un compte que tu suis, demande-toi : « Je me sens mieux, pareil ou moins bien ? »'},
 2:{t:'Onze essais',e:'sourire',fond:'fete',x:'Tu as osé y aller, et ce n\'était pas rien. La photo parfaite n\'est pas venue. La soirée, si.',k:'On se souvient rarement de la tête qu\'on avait. On se souvient d\'avec qui on riait.',d:'Cette semaine, pendant un bon moment, laisse le téléphone dans ta poche.'},
 3:{t:'Pixel est sur la photo',e:'sourire',fond:'fete',x:'Ton reflet ne te plaît peut-être pas plus qu\'avant, et ce n\'est pas grave. Tu l\'as dit à quelqu\'un, et tu as passé une bonne soirée sans te cacher.',k:'Rien ne t\'oblige à adorer ton corps tous les jours. Tu peux essayer de lui parler comme tu parlerais à Inès.',d:'Cette semaine, retire un compte qui te fait te sentir moins bien. Et ajoutes-en un qui te fait rire, ou qui t\'apprend un truc.'}
};
const REEL9='À l\'adolescence, le corps change, et chacun à son rythme : il n\'y a pas de bon moment, ni de bon modèle. Personne n\'a le droit de se moquer de ton corps. Si ça arrive, parles-en à un adulte, ou au 3018. Et si penser à ton corps ou à ce que tu manges prend beaucoup de place dans ta journée, ou si tu te caches, ce n\'est pas un caprice et ce n\'est pas ta faute. Parles-en à l\'infirmerie, à ton médecin, ou à Fil Santé Jeunes, au 0 800 235 236. Plus on en parle tôt, plus c\'est facile à soigner.';
EPS.filtre={num:9,n:'Sans filtre',d:'Des photos parfaites, partout. Et toi, au milieu.',c:'#c9a2ff',ep:EP9,fins:FINS9,reel:REEL9,fo:'filtre:',nom:'Inès',per:['neutre','sourire'],img:'filtre',pos:'50% 30%',alt:'',leg:'',fond:'chambre-soir',deb:['chambre',0],rej:['i','on se fait une photo ce soir ? 📸'],apres:'vu'};
