const EP6={
 a:{s:[
  ['n','Cette histoire parle des jours où le moral est très bas, et d\'idées noires. Tu peux t\'arrêter quand tu veux. Et « Aide » est toujours en haut.',{bg:'chambre',e:0}],
  ['n','Dimanche, 18 h 20. Tu regardes le plafond. Il y a une fissure en forme de requin.',{bg:'chambre',e:0}],
  ['i','ça va ?'],
  ['m','oui oui'],
  ['n','En vrai, tu ne sais pas trop.']],
  feel:[
   {q:'Ça ressemble à quoi ?',w:'lecture',o:[
    ['Du vide','Comme si on avait baissé le son de tout. On ne sent plus grand-chose, ni bien ni mal. Ça arrive, surtout quand on a trop tiré sur la corde.'],
    ['De la fatigue','Quand on dort mal, tout paraît plus gris. Repense à tes nuits de la semaine.'],
    ['De l\'ennui','L\'ennui dit qu\'il te manque quelque chose qui te plaît, ou qui a du sens pour toi.'],
    ['De la solitude','On peut se sentir à part, même avec 200 contacts. Ça dit que tu as besoin d\'un vrai lien.'],
    ['C\'est plus noir que ça','Merci de le dire, même ici. Les idées noires, ça peut arriver, et ce n\'est pas ta faute. Mais c\'est trop lourd à porter sans aide. Dis-le à un adulte ce soir, ou appuie sur le bouton : quelqu\'un peut t\'aider maintenant.',1]]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« J\'ai pas de raison d\'aller mal. »','On n\'a pas besoin d\'une bonne raison pour aller mal. Ni pour en parler.'],
    ['« Ça va durer toujours. »','Quand on va mal, on a du mal à imaginer que ça change. Pourtant, ça peut changer, surtout avec de l\'aide.'],
    ['« Je vais saouler tout le monde. »','C\'est ta tête qui le devine. Et toi, si un ami t\'écrivait « ça va pas », tu te dirais qu\'il te saoule ?']]}],
  ch:[['Scroller jusqu\'à ce que ça passe','scroll'],['Chercher ce qui m\'a manqué cette semaine','point','recul'],['Répondre en vrai à Sami','sami','lecture',1]]},
 scroll:{s:[
  ['n','1 h 10 du matin. Tu as vu 200 vidéos. Tu ne te souviens d\'aucune.',{bg:'chambreN'}],
  ['n','Sur le moment, ça occupait. Mais le vide est toujours là, et le réveil sonne à 6 h 45.']],
  ch:[['Encore une. La dernière.','encore'],['Mettre le téléphone à charger dans le couloir','pose','maitrise']]},
 encore:{s:[
  ['n','2 h 30. Ce n\'était pas la dernière.'],
  ['n','Lundi. Tout est plus lourd qu\'hier : le sac, les yeux, les gens.',{bg:'cour'}]],end:1},
 pose:{s:[
  ['n','Dans le noir, tu repenses au message de Sami.'],
  ['n','Lundi matin, dans la cour.',{bg:'cour',e:'s-sourire'}],
  ['sv','T\'as une tête de zombie.'],
  ['sv','Hier, t\'as mis « oui oui ». C\'était vrai ?',{e:'s-mefiant'}]],
  ch:[['« Oui oui. »','ouioui'],['« Bof. Je me sens vide, en ce moment. »','bof','lecture']]},
 ouioui:{s:[
  ['mv','Oui oui.'],
  ['sv','OK. Si un jour c\'est non, tu me le dis aussi.',{e:'s-sourire'}]],end:1},
 bof:{s:[
  ['mv','Bof. Je me sens vide, en ce moment.'],
  ['sv','Ah ouais.',{e:'s-mal'}],
  ['sv','Moi aussi, ça me l\'a fait.'],
  ['sv','C\'est juste vide, ou t\'as des idées noires ?',{e:'s-mefiant'}]],
  ch:[['« Juste vide. »','videF'],['« Des fois, oui. »','noirF','lecture']]},
 videF:{s:[
  ['mv','Juste vide.'],
  ['sv','OK. Viens, on va marcher un peu après les cours.',{e:'s-sourire'}]],go:'marche'},
 noirF:{s:[
  ['mv','Des fois, oui.'],
  ['sv','Merci de me l\'avoir dit.',{e:'s-mal'}],
  ['sv','Mais ça, je peux pas le garder pour moi. C\'est trop important. On va voir l\'infirmière, maintenant. Je viens avec toi.',{e:'s-mefiant'}],
  ['n','Tu as les jambes en coton. Vous y allez à deux.',{e:0}],
  ['sv','Je t\'attends devant. Je bouge pas.',{e:'s-sourire'}],
  ['n','L\'infirmière ferme la porte. Elle t\'écoute, sans te couper. Elle te demande depuis quand, et si tu es en sécurité.',{bg:'infirmerie',e:0}],
  ['n','Elle te demande aussi quel adulte prévenir, et l\'appelle avec toi.'],
  ['n','Quelqu\'un reste avec toi jusqu\'à l\'arrivée de cet adulte. Et vous cherchez un rendez-vous rapide avec un médecin.']],end:4},
 point:{q:'Qu\'est-ce qui a le plus manqué ?',s:[
  ['n','Tu repasses la semaine dans ta tête.']],
  ch:[['Du sommeil','p1'],['Du temps avec quelqu\'un','p2'],['Prendre l\'air, bouger','p3'],['Je sais pas','p4']]},
 p1:{s:[
  ['n','Trois nuits de six heures. À ton âge, il en faut plutôt neuf.'],
  ['n','Ce soir, le téléphone dort dans le couloir. Toi, dans ton lit.',{bg:'chambreN'}]],go:'petit'},
 p2:{s:[
  ['n','Tu as croisé du monde toute la semaine, sans parler vraiment à personne.'],
  ['m','tu fais quoi mercredi ? on se voit ?'],
  ['i','grave']],go:'petit'},
 p3:{s:[
  ['n','Tu n\'as pas mis le nez dehors du week-end.'],
  ['n','Tu préviens chez toi, et tu sors dix minutes, sans but. L\'air est froid. Ça fait un peu de place dans la tête.',{bg:'ville'}]],go:'petit'},
 p4:{s:[
  ['n','C\'est une réponse aussi. On n\'a pas toujours l\'explication.'],
  ['n','Tu choisis un petit truc qui te fait du bien d\'habitude. Une chanson, une douche, le chat. Sans attendre d\'en avoir envie.']],go:'petit'},
 petit:{s:[
  ['n','Ce n\'est pas magique. Mais c\'est un début.']],end:2},
 sami:{s:[
  ['m','en vrai, non. ça va pas trop'],
  ['i','ah ouais'],
  ['i','moi aussi ça me l\'a fait'],
  ['i','c\'est juste vide, ou t\'as des idées noires ?']],
  ch:[['« Juste vide. »','vide'],['« Des fois, oui. »','noir','lecture',1]]},
 vide:{s:[
  ['m','juste vide'],
  ['i','ok. merci d\'avoir répondu en vrai'],
  ['i','on va marcher un peu demain après les cours ?']],
  ch:[['« Ouais, OK. »','marcheD'],['« J\'ai pas l\'énergie. »','reste']]},
 marcheD:{s:[['m','ouais, ok']],go:'marche'},
 marche:{s:[
  ['n','Lundi, 17 h 15. Vous marchez jusqu\'au port. Vous parlez de tout, sauf de ça. Puis un peu de ça.',{bg:'port',e:'s-mefiant'}],
  ['sv','Et si ça reste, on en parle à un adulte. Je viens avec toi, si tu veux.'],
  ['mv','OK.'],
  ['n','Rien n\'est réglé. Mais c\'est un peu moins lourd qu\'hier.',{e:'s-sourire'}]],end:3},
 reste:{s:[
  ['m','j\'ai pas l\'énergie'],
  ['i','ok pas grave'],
  ['i','je t\'envoie la photo la plus moche de mon chat, alors'],
  ['i','et je te réécris demain. si c\'est encore là, on le dit à un adulte'],
  ['n','Rien n\'est réglé. Mais quelqu\'un sait. Et le chat est vraiment très moche.']],end:3},
 noir:{s:[
  ['m','des fois, oui'],
  ['i','merci de me l\'avoir dit'],
  ['i','mais ça, je peux pas le garder pour moi. c\'est trop important'],
  ['i','y a un adulte avec toi, là ?']],
  ch:[['Aller voir Maman, maintenant','maman','maitrise'],['« Je sais pas comment le dire à Maman. »','num','lecture'],['« À la maison, je peux le dire à personne. »','autre','lecture']]},
 maman:{s:[
  ['n','Maman est dans la cuisine. Tu restes un moment à la porte.',{bg:'cuisine',e:'m-ecoute'}],
  ['mv','Ça va pas. J\'ai des idées noires.'],
  ['iv','Viens là. Merci de me le dire.'],
  ['iv','Je suis inquiète, mais je ne suis pas fâchée. Tu ne restes pas sans moi ce soir.'],
  ['n','Vous appelez le 3114 ensemble. La personne vous pose des questions, à toi et à Maman. Elle vous aide à prévoir la nuit, et la suite.',{e:0}],
  ['iv','Demain, on appelle le médecin. On va s\'en occuper.',{e:'m-ecoute'}],
  ['m','je l\'ai dit à Maman'],
  ['i','c\'est énorme 💜 moi j\'en parle à ma mère aussi']],end:4},
 autre:{s:[
  ['m','à la maison, je peux le dire à personne'],
  ['i','ok. alors appelle le 3114, maintenant. moi j\'en parle à ma mère'],
  ['i','je reste là. si ça répond pas et que c\'est urgent, fais le 15'],
  ['n','Une voix calme répond. Tu expliques aussi pourquoi tu ne peux pas en parler chez toi. On te croit.'],
  ['n','Vous cherchez ensemble un adulte sûr à prévenir dès ce soir, et comment passer la nuit en sécurité.']],end:4},
 num:{s:[
  ['m','je sais pas comment le dire à Maman'],
  ['i','appelle le 3114. ils ont l\'habitude, ils vont t\'aider à trouver les mots'],
  ['i','je reste là, écris-moi quand tu veux. si ça répond pas et que c\'est urgent, fais le 15'],
  ['i','moi j\'en parle à ma mère, pour pas rester avec ça sans adulte'],
  ['n','Une voix calme répond. Tu dis juste : « Ça va pas. » Ça suffit pour commencer.'],
  ['n','On te demande si tu es en sécurité, et qui est là ce soir. On t\'aide à trouver comment le dire à Maman.'],
  ['n','Tu vas la chercher, le téléphone encore à la main.',{bg:'salon',e:'m-ecoute'}],
  ['iv','Je suis là. Mets le haut-parleur, on fait ça ensemble.']],end:4}
};
const FINS6={
 1:{t:'Oui oui',e:'s-mefiant',x:'Les vidéos ont occupé ta tête, et c\'est normal d\'en avoir eu envie. Mais la nuit a été courte, et personne ne sait comment tu vas vraiment. Tu peux encore le dire, dès maintenant. Si c\'est plus noir que du vide, n\'attends pas.',k:'On n\'a pas besoin de trouver les bons mots. « Bof », c\'est déjà une vraie réponse.',d:'Cette semaine, choisis l\'heure où le téléphone va dormir. Avant de commencer à scroller, pas pendant.'},
 2:{t:'Un peu moins gris',e:'s-sourire',x:'Tu as cherché ce qui manquait, et tu as essayé une petite chose. C\'est déjà un pas. Si le vide revient, dis-le à un adulte. Et si tu as des idées noires, dis-le dès ce soir.',k:'Quand on se sent à plat, l\'envie vient souvent après avoir commencé, pas avant.',d:'Cette semaine, fais un petit truc qui te fait du bien d\'habitude, même sans envie. Et regarde si ça change quelque chose, même un peu.'},
 3:{t:'Une vraie réponse',e:'s-sourire',x:'Tu as remplacé « oui oui » par une vraie réponse. Rien ne se règle d\'un coup, mais quelqu\'un sait. Et ça change la suite.',k:'Dire « ça va pas » à quelqu\'un, c\'est difficile. Et c\'est souvent là que ça commence à bouger.',d:'Cette semaine, dis à un adulte comment tu vas, en vrai. Même si c\'est juste « bof ».'},
 4:{t:'Quelqu\'un est là',e:'s-sourire',x:'Tu as dit le plus dur. Des adultes sont au courant, et tu n\'as plus à porter ça sans aide. Ça ne disparaît pas en un soir, mais ça se soigne.',k:'Les idées noires peuvent revenir. Si elles reviennent, redis-le tout de suite, même si tu l\'as déjà dit.',d:'Garde le 3114 dans tes contacts. Il répond jour et nuit.'}
};
const REEL6='Si tu as des idées noires (envie de disparaître, de mourir), dis-le aujourd\'hui à un adulte, ou appelle le 3114 : jour et nuit, gratuit. Si c\'est urgent, tu peux aussi appeler le 15 ou le 112. Si le premier adulte ne réagit pas bien, va en voir un autre. Si le vide, la tristesse ou l\'énervement est là presque tous les jours depuis deux semaines, ou si c\'est trop dur avant, parles-en à un adulte, à l\'infirmerie ou à ton médecin : ça se soigne. Et si c\'est un ami qui te parle d\'idées noires, ne garde pas ce secret, même s\'il te le demande. En parler à un adulte, ce n\'est pas le trahir, et ce n\'est pas à toi de le porter.';
EPS.photo.apres='plafond';
EPS.plafond={num:6,n:'Le plafond',d:'« Ça va ? » « Oui oui. »',c:'#8ef0c0',ep:EP6,fins:FINS6,reel:REEL6,fo:'plafond:',nom:'Maman',per:['s-mefiant','s-mal','s-sourire','m-ecoute'],img:'plafond',pos:'50% 50%',alt:'',leg:'',fond:'chambre-soir',deb:['chambre',0],rej:['S','ça va ?'],aide:1,apres:'vu'};
GENS.S=['Sami','#4df0e0'];
/* en message, « i » est Sami dans cet épisode (« Maman » n'y parle qu'en face) */
Object.values(EP6).forEach(n=>n.s.forEach(l=>{if(l[0]=='i')l[0]='S'}));
