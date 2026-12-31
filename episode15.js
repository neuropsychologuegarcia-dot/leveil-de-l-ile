/* ===== Saison 2 (lycée), épisode 15 : Chacun sa route ===== */
const EP15={
 a:{s:[
  ['n','Septembre. Le bac est passé. Nouveau lycée pour tes études, à deux heures de train du port.',{bg:'lycee',e:0}],
  ['n','Tu ne connais personne. Tout le monde a l\'air de connaître quelqu\'un.'],
  ['S','alors ??? raconte'],
  ['m','trop bien 🎉'],
  ['n','Tu manges ton sandwich à côté des vélos.']],
  feel:[{q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[['De la solitude','On peut la sentir au milieu de trois cents personnes. Elle dit qu\'un lien te manque, pas que tu as un défaut.'],
    ['De la nostalgie','Avoir le mal du port, ça veut dire que tu as aimé quelque chose là-bas.'],
    ['De la honte','On croit que les autres s\'en sortent mieux. Beaucoup mangent leur sandwich en se disant la même chose.'],
    ['De l\'excitation','Tout est à inventer. On peut avoir envie et peur en même temps.'],
    ['Un peu de tout','C\'est souvent ça, un début. Un mélange pas très bien rangé.']]},
   {q:'Et tu te dis quoi ?',w:'recul',o:[['« Ils ont déjà leurs groupes. »','En septembre, beaucoup de groupes ont trois jours. Ils ont l\'air solides, vus de loin.'],
    ['« Les autres vont m\'oublier. »','Tu devines. Eux aussi se demandent peut-être si tu les oublies.'],
    ['« Faut que j\'aie l\'air bien. »','Le problème, c\'est que ça marche. Du coup, personne ne sait que ça ne va pas.']]}],
  ch:[['Poster une photo où tout a l\'air génial','post'],['« en vrai, c\'est dur »','vrai','lecture'],['M\'asseoir à côté de quelqu\'un','oser','maitrise']]},
 post:{s:[
  ['n','Soixante cœurs. Inès écrit : « la chance !! »'],
  ['n','Personne ne te demande si ça va. De loin, ça ne se voit pas.']],
  go:'octobre'},
 vrai:{s:[
  ['m','en vrai, c\'est dur. je connais personne'],
  ['S','ah mince. moi aussi c\'est l\'enfer. hier j\'ai mangé dans l\'escalier'],
  ['S','demain, tu parles à UNE personne. une. et tu me racontes']],
  go:'oser'},
 oser:{s:[
  ['n','En cours, à côté de toi, une fille dessine des poissons dans sa marge.',{bg:'classe',e:0}],
  ['mv','C\'est quoi, comme poisson ?'],
  ['n','« Aucune idée. Moi, c\'est Aya. »'],
  ['n','Ce n\'est pas encore une bande. C\'est un prénom. C\'est déjà ça.']],
  go:'octobre'},
 octobre:{s:[
  ['n','Octobre. Le groupe de la bande se tait. Le dernier message date de neuf jours. C\'était un pouce.',{bg:'chambreN',e:0}],
  ['n','Vendredi, c\'est l\'anniversaire d\'Alex. Personne n\'a rien prévu.']],
  ch:[['Attendre que quelqu\'un se lance','attendre'],['« sympa, le groupe mort »','pique'],['Appeler Alex','appel','maitrise']]},
 attendre:{s:[
  ['n','Vendredi passe. Samedi, Inès écrit : « Alex !! c\'était hier !! » Alex répond : « pas grave ».',{bg:'chambre',e:0}],
  ['n','Tu relis. Pas grave.']],
  ch:[['Mettre un cœur','tomber'],['Appeler Alex, là, maintenant','appel','lecture']]},
 tomber:{s:[
  ['n','Noël arrive. Chacun écrit qu\'il faudrait se voir. Tout le monde met un cœur.'],
  ['n','Personne ne propose de date.',{bg:'ville',e:0}]],
  end:1},
 pique:{s:[
  ['m','sympa, le groupe mort'],
  ['i','wow. t\'écris jamais non plus'],
  ['n','Silence. Tout le monde se vexe, chacun dans sa chambre.'],
  ['S','bon. en fait on se manque, non ?'],
  ['S','et quelqu\'un appelle Alex, c\'est son anniv']],
  go:'appel'},
 appel:{s:[
  ['xv','Allô ? Attends, j\'ai de la sciure partout.',{bg:'chambre',e:'a-sourire'}],
  ['mv','J\'appelle pour ton anniversaire. Et parce que tu me manques. Vous me manquez.'],
  ['xv','… Toi aussi. Je croyais que t\'avais plus le temps pour nous.',{e:'a-gene'}],
  ['mv','Moi, je croyais la même chose de vous.'],
  ['n','Un silence. Puis vous éclatez de rire en même temps.',{e:'a-sourire'}]],
  ch:[['Promettre de s\'écrire tous les jours','promesse'],['Fixer une date. Une seule','date','maitrise']]},
 promesse:{s:[
  ['n','Lundi, tu écris. Mardi aussi. Jeudi, tu oublies, et tu t\'en veux.',{e:0}],
  ['n','Alex répond : « on n\'est pas un devoir. écris quand t\'as envie ».']],
  end:2},
 date:{s:[
  ['n','Un samedi de novembre, au port. Alex a apporté un gâteau, avec un mois de retard. Inès aussi est en retard. Rien n\'a changé.',{bg:'port',e:0}],
  ['iv','Alors, raconte. En vrai.',{e:'sourire'}],
  ['mv','En vrai, c\'est dur. Et c\'est bien aussi.'],
  ['sv','Ça, c\'est une vraie réponse.',{e:'s-sourire'}]],
  end:3}
};
const FINS15={
 1:{t:'Faudrait qu\'on se voie',e:'neutre',fond:'ville-soir',x:'Personne n\'a voulu ça. Tout le monde a juste attendu que quelqu\'un d\'autre commence. Un message aujourd\'hui, ce n\'est pas trop tard.',k:'Les amitiés se perdent plus souvent par silence que par dispute.',d:'Écris à quelqu\'un que tu n\'as pas vu depuis longtemps. Propose un jour, pas « un de ces quatre ».'},
 2:{t:'Pas un devoir',e:'a-sourire',fond:'port',x:'Tu voulais bien faire, et tu t\'es fait un planning. L\'amitié n\'a pas besoin de présence tous les jours. Elle a besoin de savoir que la porte est ouverte.',k:'On peut rester proches en se parlant moins. Ce n\'est pas la même chose que s\'oublier.',d:'Envoie à un ami une photo d\'un truc qui t\'a fait penser à lui. Sans attendre de réponse.'},
 3:{t:'En vrai',e:'sourire',vue:'bande',fond:'port',x:'Vos vies ne se ressemblent plus. Et pourtant, au bout de deux minutes, c\'est comme avant. Tu as gardé les anciens, et tu as de la place pour des nouveaux.',k:'Dire « en vrai, c\'est dur », c\'est souvent ce qui rapproche.',d:'Cette semaine, à la question « ça va ? », donne une fois la vraie réponse.'}
};
EPS.route={num:15,s:2,n:'Chacun sa route',d:'Nouvelle ville. Et le groupe qui ne dit plus rien.',c:'#ffd25c',ep:EP15,fins:FINS15,reel:[['Les premières semaines','Se sentir à part quand on change de ville ou de lycée, c\'est très courant. Les liens mettent souvent des mois à se faire, pas trois jours.'],
 ['Si ça dure','Si tu ne vois presque plus personne, si tu ne sors plus, ou si tu n\'as plus envie de rien depuis deux semaines, parles-en : infirmerie, médecin, Fil Santé Jeunes au 0 800 235 236. À la fac, il y a aussi un service de santé pour les étudiants. Et si tu as des idées noires : 3114, jour et nuit.']],fo:'route:',nom:'Inès',per:['neutre','sourire','blesse','s-sourire','s-mefiant','a-sourire','a-gene'],img:'lycee',pos:'50% 60%',alt:'',leg:'',fond:'lycee',deb:['lycee',0],apres:'vu'};
