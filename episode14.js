/* ===== Saison 2 (lycée), épisode 14 : C'est fini ===== */
const EP14={
 a:{s:[
  ['n','Vendredi, 18 h. Le banc du port. Il pleut un peu.',{bg:'pluie',e:0}],
  ['n','Noa et toi, c\'était devenu une habitude. La plus belle de la semaine. Et là, Noa pleure aussi : « Je t\'aime beaucoup. Mais plus comme ça. »'],
  ['n','Puis Noa se lève, et s\'en va. À côté de toi, le banc est encore sec.']],
  feel:[{q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[['Comme un coup dans le ventre','Ce n\'est pas dans ta tête. Un rejet, ça se sent vraiment dans le corps.'],
    ['De la colère','Elle arrive souvent avec la peine. Elle tient debout quand le reste s\'écroule.'],
    ['Rien. Je suis dans le brouillard','Parfois, le cerveau baisse le son pour encaisser. Ça reviendra par vagues.'],
    ['La honte','Se faire quitter, ça donne envie de se cacher. Pourtant, ça arrive à presque tout le monde un jour.'],
    ['Du soulagement, un peu','Ça existe aussi, et ça n\'empêche pas la tristesse. On peut avoir les deux.']]},
   {q:'Et tu te dis quoi ?',w:'recul',o:[['« Je n\'aimerai plus jamais personne. »','C\'est ce que dit la douleur, ce soir. Elle ne connaît pas la suite.'],
    ['« J\'ai forcément fait un truc. »','Parfois, quelqu\'un change, et personne n\'a rien fait de mal. C\'est dur, parce qu\'il n\'y a pas de bouton pour réparer.'],
    ['« Noa va revenir. »','L\'espoir protège, au début. Il peut aussi t\'empêcher de dormir, téléphone à la main.']]}],
  ch:[['Écrire à Noa, tout de suite','ecrire'],['Rester sous la pluie','pluie'],['Appeler Sami','sami','lecture']]},
 ecrire:{s:[
  ['m','dis-moi ce que j\'ai fait'],
  ['m','je peux changer'],
  ['n','Vu, 18 h 42.'],
  ['n','À 23 h, tu en es à dix-neuf messages.',{bg:'chambreN',e:0}]],
  go:'nuit'},
 pluie:{s:[
  ['n','Tu restes jusqu\'à ce que tes chaussures fassent floc. C\'est idiot. Tu souris presque.']],
  go:'nuit'},
 sami:{s:[
  ['mv','C\'est fini avec Noa.'],
  ['sv','Bouge pas. J\'arrive.',{e:'s-mefiant'}],
  ['n','Douze minutes plus tard, Sami est là. Avec un parapluie cassé, et deux paninis.'],
  ['sv','Je dis rien, hein. Je m\'assois.'],
  ['n','Il ne dit rien. C\'est exactement ce qu\'il fallait.',{e:0}]],
  go:'nuit'},
 nuit:{s:[
  ['n','2 h du matin. Vos photos. Une, puis une autre. Puis son profil. Puis qui a liké.',{bg:'chambreN',e:0}]],
  ch:[['Continuer à regarder','scroll'],['Tout ranger dans un dossier, et fermer','dossier','maitrise'],['C\'est plus que triste. J\'ai des idées noires','noir','lecture']]},
 noir:{s:[
  ['n','Tu ne gardes pas ça pour toi. Tu appelles le 3114. Quelqu\'un répond, même à 2 h du matin.'],
  ['n','La voix est calme. Elle te demande où tu es, qui est là, et si tu es en sécurité. Elle t\'aide à aller réveiller Maman.'],
  ['av','Je suis là. Je reste avec toi cette nuit.',{bg:'salon',e:'m-ecoute'}],
  ['av','Et demain, on appelle le médecin, à deux.']],
  end:4},
 scroll:{s:[
  ['n','Samedi. Dimanche. Tu connais son profil par cœur. Chaque fois, ça pique au même endroit.',{bg:'chambre',e:0}],
  ['iv','Deux jours sans nouvelles. J\'ai apporté un film très nul.',{e:'neutre'}]],
  ch:[['« J\'ai besoin qu\'on me laisse. »','laisse'],['« Reste un peu. »','reste','lecture']]},
 laisse:{s:[
  ['mv','J\'ai besoin qu\'on me laisse.'],
  ['iv','OK. Je repasse demain, cinq minutes. Si tu veux pas, tu me dis.',{e:'sourire'}],
  ['n','Elle repasse le lendemain. Et le jour d\'après.',{e:0}]],
  end:1},
 dossier:{s:[
  ['n','Tu ne supprimes rien. Tu ranges. Le dossier s\'appelle « plus tard ».'],
  ['n','Tu dors un peu. Dimanche, on sonne. C\'est Inès.',{bg:'chambre',e:0}],
  ['iv','Je viens sans conseil. Juste avec un film très nul.',{e:'sourire'}]],
  go:'reste'},
 reste:{s:[
  ['n','Le film est vraiment nul. Tu pleures au moment le moins triste.',{bg:'salon',e:'neutre'}],
  ['mv','Ça dure combien de temps, ce truc ?'],
  ['iv','Je sais pas. Moi, un jour, j\'ai remarqué que j\'y avais pas pensé depuis le matin.',{e:'sourire'}]],
  go:'semaines'},
 semaines:{s:[
  ['n','Trois semaines plus tard. Dans la cour, Noa rit avec des gens.',{bg:'lycee',e:0}],
  ['n','Ça pique. Un peu moins que la semaine d\'avant.']],
  ch:[['Lui demander si on peut réessayer','retour'],['Faire un signe de la main, et continuer','signe','maitrise']]},
 retour:{s:[
  ['n','Noa dit non, doucement. Tu espérais autre chose.'],
  ['n','Ça fait mal, encore. Mais tu ne repars pas de zéro.']],
  end:2},
 signe:{s:[
  ['n','Noa te fait signe aussi. Et voilà. C\'est tout.'],
  ['n','Le soir, au port. Il ne pleut plus.',{bg:'port',e:0}],
  ['sv','J\'ai repris trop de paninis.',{e:'s-sourire'}],
  ['mv','Évidemment.']],
  end:3}
};
const FINS14={
 1:{t:'Porte fermée, mais pas à clé',e:'neutre',fond:'chambre-soir',x:'Tu avais besoin de calme, et tu l\'as dit. Inès a compris, et elle revient. Se mettre à l\'abri quelques jours, c\'est normal. Si ça dure, laisse quelqu\'un entrer.',k:'Un chagrin vient par vagues. Elles s\'espacent, même si on n\'y croit pas au début.',d:'Cette semaine, dis à une personne de quoi tu as besoin : du silence, un film, ou juste une présence.'},
 2:{t:'Encore un non',e:'s-mefiant',fond:'lycee',x:'Tu as essayé, et ça demande du courage. La réponse n\'a pas changé. Elle parle de ce que Noa ressent. Pas de ce que tu vaux.',k:'Un non se respecte, même quand il fait mal. Insister ne ramène pas quelqu\'un.',d:'Choisis un endroit ou une chanson que tu aimais avant cette histoire. Retournes-y, rien que pour toi.'},
 3:{t:'Il ne pleut plus',e:'s-sourire',fond:'port',x:'Tu n\'as pas oublié. Tu as juste recommencé à vivre à côté. Un jour, tu pourras revoir vos photos sans que ça pique. Ou ne pas les revoir.',k:'On guérit rarement d\'un coup. On remarque un jour qu\'on n\'y a pas pensé depuis le matin.',d:'Note un petit moment agréable de ta semaine. Même minuscule. Même un panini.'},
 4:{t:'Quelqu\'un est là',e:'m-ecoute',fond:'salon',x:'Tu as dit le plus dur, au milieu de la nuit. Des adultes sont au courant, et tu n\'as plus à porter ça sans aide. Ça ne disparaît pas en un soir, mais ça se soigne.',k:'Les idées noires peuvent revenir. Si elles reviennent, redis-le tout de suite, même si tu l\'as déjà dit.',d:'Garde le 3114 dans tes contacts. Il répond jour et nuit.'}
};
EPS.fini={num:14,s:2,n:'C\'est fini',d:'Un banc, un peu de pluie, et une phrase.',c:'#a9b8ff',ep:EP14,fins:FINS14,reel:[['Un chagrin d\'amour, c\'est un vrai chagrin','Il peut couper le sommeil et l\'appétit pendant quelques jours. Si ça prend encore toute la place après deux semaines, parles-en à un adulte ou à ton médecin.'],
 ['Si tu as des idées noires','N\'attends pas, même au milieu de la nuit. Appelle le 3114 : c\'est gratuit, jour et nuit. Et réveille quelqu\'un. Si tu es en danger, là, maintenant : le 15 ou le 112.'],
 ['Si l\'autre te dit « si tu pars, je me fais du mal »','Ce n\'est pas à toi de porter ça, et ça ne t\'oblige pas à rester. Préviens un adulte tout de suite, ou appelle le 3114 pour savoir quoi faire. Si c\'est urgent, le 15.']],fo:'fini:',nom:'Inès',per:['neutre','sourire','blesse','s-sourire','s-mefiant','m-ecoute','m-sourire','m-ferme'],img:'pluie',pos:'40% 60%',alt:'',leg:'',fond:'pluie',deb:['pluie',0],apres:'route'};
