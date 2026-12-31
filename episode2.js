/* ===== Épisode 2 : Le groupe =====
 i / iv = Sami (message / en face) · N, J, L = Nathan, Jade, Lou dans le groupe */
const EP2={
 a:{s:[
  ['n','Mercredi, 21 h 12. Le groupe de la classe, 26 personnes.',{bg:'chambre',e:0}],
  ['N','attendez j\'ai un truc'],
  ['p','le hamster 😂'],
  ['J','MDRRR'],['L','j\'en peux plus'],
  ['n','Sami est dans le groupe. Il a vu les messages. Il n\'écrit rien.']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['Le malaise','Cette gêne dans le ventre dit souvent que quelque chose ne va pas, même quand tout le monde rit.'],
    ['La colère','La colère arrive souvent quand on trouve que c\'est injuste. Elle donne de l\'énergie. Reste à choisir ce qu\'on en fait.'],
    ['La peur','Peur que ça tombe sur toi si tu parles ? Beaucoup de gens se taisent pour cette raison.'],
    ['L\'envie de rire','Ça arrive. On peut rire sur le coup, et se rendre compte après que pour Sami, ce n\'est pas drôle.'],
    ['Je sais pas trop','C\'est une vraie réponse. Parfois, le mot vient plus tard.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« C\'est juste une blague. »','Pour savoir si c\'en est une, regarde celui qui est sur la photo. Lui, il n\'écrit rien.'],
    ['« Si je parle, ça va me tomber dessus. »','Cette peur a le droit d\'exister. Et on peut aider sans se mettre devant tout le monde.'],
    ['« Quelqu\'un d\'autre va bien dire un truc. »','Les autres se disent peut-être la même chose. Du coup, tout le monde attend.']]}],
  ch:[['Mettre un 😂, comme les autres','rire'],['Ne rien écrire','rien'],['Écrire à Sami en privé','prive','lecture'],['Répondre dans le groupe','groupe']]},
 rire:{s:[
  ['m','😂'],['N','ah tu vois'],
  ['n','À 23 h, il y a trois autres photos. Sami a quitté le groupe.',{bg:'chambreN'}],
  ['n','Le lendemain matin. La cour se remplit. Sami n\'est pas là.',{bg:'cour'}]],
  ch:[['Lui écrire maintenant','excuse','maitrise'],['Attendre que ça passe','rentre']]},
 rien:{s:[
  ['n','Tu poses ton téléphone. Les 😂 continuent.'],
  ['n','Le lendemain matin. Sami est debout près du mur, loin des autres.',{bg:'cour',e:'s-mal'}]],
  ch:[['Aller le voir','mur','lecture'],['Faire comme si de rien n\'était','rentre']]},
 excuse:{s:[
  ['m','j\'aurais pas dû mettre ce 😂. c\'était nul de ma part. je m\'excuse'],
  ['i','merci',{e:'s-mefiant'}],['i','j\'ai cru que tout le monde pensait pareil',{e:'s-mal'}],
  ['n','Le jour d\'après, il est là. Il garde son sac sur le dos.',{bg:'cour',e:'s-mefiant'}],
  ['iv','Tu peux rester avec les autres, hein.'],
  ['mv','Je sais. Je préfère être ici.'],
  ['iv','OK. Cool.',{e:'s-sourire'}]],
  ch:[['Lui demander si ça dure depuis longtemps','question'],['Parler d\'autre chose','ensemble']]},
 mur:{s:[
  ['n','Au début, vous ne parlez pas de la photo. Vous parlez des vacances et du contrôle d\'anglais.',{e:'s-mefiant'}],
  ['iv','T\'es la première personne à venir me voir aujourd\'hui.',{e:'s-sourire'}]],
  ch:[['Lui demander si ça dure depuis longtemps','question'],['Parler d\'autre chose','ensemble']]},
 question:{s:[['mv','Les photos, ça dure depuis longtemps ?']],go:'suite'},
 prive:{s:[
  ['m','hey. c\'est pas drôle ce qu\'ils font. ça va ?'],
  ['i','bof',{e:'s-mal'}],['i','je t\'explique demain si tu veux'],
  ['n','Le lendemain matin, il t\'attend près du mur.',{bg:'cour',e:'s-mefiant'}]],go:'suite'},
 suite:{s:[
  ['iv','Ça fait des semaines, en fait.',{e:'s-mal'}],
  ['iv','Mais dis rien, s\'te plaît.']],
  ch:[['« OK, je dis rien. »','promesse'],['« Je reste avec toi. On en parle à un adulte ensemble ? »','adulte','lecture']]},
 promesse:{s:[
  ['mv','OK, je dis rien.'],
  ['n','Une semaine passe. Les photos continuent. Et maintenant, tu portes ça, toi aussi.',{e:0}],
  ['n','Il y a des secrets qu\'on peut garder. Pas ceux qui font souffrir quelqu\'un. Là, on a le droit d\'en parler, même après avoir promis.']],
  ch:[['En reparler avec Sami','reparler','maitrise'],['Continuer à me taire','rentre']]},
 reparler:{s:[['mv','J\'ai dit que je dirais rien. Mais ça continue, et je m\'inquiète pour toi.',{e:'s-mefiant'}]],go:'adulte'},
 adulte:{s:[
  ['mv','Je reste avec toi. On choisit ensemble à qui on en parle ?'],
  ['iv','Pas mes parents. Pas tout de suite.',{e:'s-mefiant'}],
  ['iv','La CPE, peut-être.'],
  ['mv','OK. Je viens avec toi.'],
  ['n','Vous notez ce qui s\'est passé, avec les captures si vous en avez. La CPE ferme la porte de son bureau et vous écoute.',{bg:'cpe',e:0}],
  ['n','Elle explique à Sami qu\'elle doit prévenir ses parents, et comment elle va le faire. Puis elle va parler à Nathan.'],
  ['iv','OK.',{e:'s-mefiant'}],
  ['iv','J\'aurais jamais osé y aller sans toi.',{bg:'couloir',e:'s-sourire'}],
  ['n','Quelques jours plus tard, à la récré. Plus de photos. La CPE demande des nouvelles à Sami chaque semaine. Il raconte ses vacances à Inès. Tu les rejoins.',{bg:'cour',e:0}]],end:3},
 groupe:{s:[['n','Tes doigts sont prêts. Tu écris quoi ?']],
  ch:[['« T\'es qu\'un minable, Nathan »','clash'],['« C\'est pas drôle. Supprime. »','calme','maitrise']]},
 clash:{s:[
  ['m','t\'es qu\'un minable, Nathan'],['N','ohhh on se calme'],['J','le drama'],
  ['n','En dix minutes, 50 messages. Plus personne ne parle de la photo. On parle de toi.'],
  ['n','Tu avais raison de réagir. Mais l\'insulte leur a donné un autre sujet.']],
  ch:[['Couper le groupe et écrire à Sami','prive','maitrise'],['Répondre encore','encore']]},
 calme:{s:[
  ['m','c\'est pas drôle. supprime'],
  ['n','Pendant une minute, plus personne n\'écrit.'],
  ['L','ouais c\'est bon Nathan'],['N','oh si on peut plus rigoler'],
  ['n','La photo disparaît du groupe. Un autre message arrive, juste pour toi.'],
  ['i','merci',{e:'s-sourire'}]],
  ch:[['« Normal. Ça arrive souvent ? »','souvent','lecture'],['Lui envoyer un cœur','coeur']]},
 souvent:{s:[
  ['m','normal. ça arrive souvent ?'],['i','ouais',{e:'s-mal'}],['i','je t\'explique demain'],
  ['n','Le lendemain matin, il t\'attend près du mur.',{bg:'cour',e:'s-mefiant'}]],go:'suite'},
 coeur:{s:[['m','💜'],['n','Le lendemain matin, il te fait un signe de loin.',{bg:'cour',e:'s-sourire'}]],end:2},
 ensemble:{s:[['n','La sonnerie. Vous rentrez en cours ensemble.',{bg:'couloir'}]],end:2},
 encore:{s:[['n','À minuit, vous vous insultez encore. Sami a quitté le groupe sans que personne le remarque.',{bg:'chambreN'}]],end:1},
 rentre:{s:[['n','La sonnerie. Tout le monde rentre en cours.',{bg:'couloir',e:0}]],end:1}
};
const FINS2={
 1:{t:'Et Sami ?',e:'s-mal',x:'Pour Sami, ce n\'est pas réglé. Peut-être que tu as ri, ou que tu n\'as pas osé. Ça arrive. Ce n\'est pas à toi d\'arrêter ça sans aide : il faut un adulte. Et pour agir, il doit savoir.',k:'Si quelqu\'un se fait moquer et que tu n\'as rien dit sur le moment, il n\'est jamais trop tard pour lui écrire, ou pour en parler à un adulte.',d:'Cette semaine, envoie un message à quelqu\'un qui est souvent à l\'écart. « Ça va ? » suffit.'},
 2:{t:'Un petit signe',e:'s-sourire',x:'Sami sait maintenant qu\'il n\'est plus seul. Pour lui, ça change la journée. Ça ne règle pas tout : pour que ça s\'arrête, il faut aussi un adulte.',k:'Quand quelqu\'un se fait moquer, un petit message en privé, ça compte vraiment pour cette personne.',d:'Cette semaine, quand quelqu\'un reste dans son coin, va lui dire un truc tout simple. Même « t\'as fait l\'exo ? ».'},
 3:{t:'À deux',e:'s-sourire',vue:'banc',x:'En parler, c\'est dur. À deux, c\'était plus facile. Mais on peut aussi y aller sans personne, ou appeler le 3018. L\'adulte peut maintenant faire ce que des élèves ne peuvent pas régler.',k:'Parler pour protéger quelqu\'un, ce n\'est pas balancer.',d:'Choisis dès maintenant l\'adulte à qui tu parlerais, si un jour ça n\'allait pas, pour toi ou pour quelqu\'un d\'autre.'}
};
const REEL2='Des moqueries qui se répètent, c\'est du harcèlement, et on ne règle pas ça sans aide. Même si la personne t\'a demandé de ne rien dire, tu peux en parler à un adulte. Si le premier ne fait rien, va en voir un autre. Si c\'est toi qu\'on vise, tu n\'y es pour rien. Si tu as participé, tu peux arrêter et t\'excuser. Le 3018 répond à tout le monde, témoins compris : gratuit, anonyme, tous les jours de 9 h à 23 h. Et si toi ou quelqu\'un d\'autre va très mal, touche « Aide », en haut.';

/* ===== la liste des épisodes : id, titre, textes et images =====
 fo = préfixe des fins gardées (épisode 1 : juste le numéro, pour ne pas perdre les parties déjà jouées) */
const EPS={
 vu:{num:1,n:'Vu',d:'Inès ne répond pas. Et puis il y a cette story.',c:'var(--rose)',ep:EP,fins:FINS,reel:REEL,fo:'',nom:'Inès',per:['neutre','blesse','sourire'],img:'story',pos:'18% 22%',alt:'Inès et Maëlle rient, avec une pizza, des ballons et des guirlandes.',leg:'Maëlle',fond:'ville-soir',rej:['m','tu fais quoi ce soir ?'],apres:'groupe'},
 groupe:{num:2,n:'Le groupe',d:'Une photo de Sami tourne dans le groupe de la classe.',c:'#b79bff',ep:EP2,fins:FINS2,reel:REEL2,fo:'groupe:',nom:'Sami',per:['s-mefiant','s-mal','s-sourire'],img:'cantine',pos:'36% 20%',alt:'Sami à la cantine, la bouche pleine, surpris par la photo.',leg:'Nathan',fond:'cour',rej:['N','le hamster 😂'],apres:'vu'}
};
const GENS={N:['Nathan','#ffd987'],J:['Jade','#ff9dcb'],L:['Lou','#4df0e0']};
