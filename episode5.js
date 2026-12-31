/* ===== Épisode 5 : La photo ===== i / iv = Inès (message / en face) · T = Tom · av = Maman, en face */
const EP5={
 a:{s:[
  ['n','Vendredi, 17 h 40. Ta chambre. Ton téléphone vibre.',{bg:'chambre',e:0}],
  ['i','euh'],['i','t\'as vu ce que Tom a posté ?'],
  ['p','Ronflements en direct 😴'],
  ['n','C\'est toi, dans le bus, tout à l\'heure. Tu dors contre la vitre, la bouche ouverte. Dessous, une ligne de 😂. 41 partages.'],
  ['n','42. 43.']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['La honte','Pourtant, tu dormais, c\'est tout. La honte se trompe de personne : celui qui a posté, c\'est Tom.'],
    ['La colère','Elle dit qu\'on a passé une limite. Et c\'est vrai : personne ne t\'a demandé ton avis.'],
    ['La peur','Qui l\'a vue ? Et lundi ? C\'est dur de ne pas savoir. Tu ne peux pas tout contrôler, mais il y a des choses à faire.'],
    ['L\'envie de me cacher','C\'est un réflexe pour se protéger. Se mettre à l\'abri un moment, oui. Mais pas sans prévenir quelqu\'un.'],
    ['Rien, comme si j\'avais buggé','Ça arrive quand c\'est trop d\'un coup. Ça ne veut pas dire que tu t\'en fiches.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Tout le monde l\'a vue. »','43 partages, c\'est beaucoup, et ça fait mal. Mais ce n\'est pas tout le monde. Et tu ne sais pas ce que les gens en pensent.'],
    ['« Lundi, ça va être l\'enfer. »','Tu ne sais pas encore comment sera lundi. Ce que tu peux faire, c\'est ne pas y arriver sans soutien.'],
    ['« J\'avais qu\'à pas dormir. »','Dormir dans un bus, ça arrive à tout le monde. Poster quelqu\'un sans son accord, c\'est ça, le problème.']]}],
  ch:[['Poster une photo de Tom, pour me venger','venge'],['Supprimer toutes mes applis','applis'],['Ne pas répondre, et faire des captures','preuve','maitrise']]},
 venge:{s:[
  ['n','Tu retrouves une vieille photo de Tom. Un pyjama licorne, en CM2. Tu postes. 60 partages.'],
  ['T','ok tu veux jouer'],
  ['n','Dix minutes après, un faux compte à ton nom se moque de toi. Et maintenant, deux photos tournent au lieu d\'une.']],
  ch:[['Continuer','engr'],['Stop. Retirer la photo de Tom','retire','maitrise']]},
 engr:{s:[
  ['n','1 h du matin. Trois faux comptes, des messages de gens que tu ne connais même pas. Ta photo tourne toujours.',{bg:'chambreN'}],
  ['i','tu dors ? je m\'inquiète un peu']],end:1},
 retire:{s:[
  ['n','Tu retires la photo de Tom. Ce qu\'il a fait n\'est pas OK pour autant. Mais toi, tu arrêtes là.'],
  ['m','je sais pas quoi faire'],
  ['i','ne lui réponds plus. on garde des preuves, et on signale le faux compte aussi']],go:'preuve'},
 applis:{s:[
  ['n','Le silence fait du bien. Une heure.'],
  ['n','Mais la photo tourne toujours, et tu ne sais plus ce qui se passe. Un SMS arrive.'],
  ['i','t\'es plus en ligne nulle part. ça va ?'],
  ['i','tu veux que je t\'aide ?']],
  ch:[['« Oui. Là, je gère plus. »','aideI','lecture'],['Ne pas répondre','seul']]},
 aideI:{s:[
  ['m','oui. là, je gère plus'],
  ['i','ok. bouge pas'],
  ['i','j\'ai fait les captures : la photo, son compte, la date, l\'heure. je te les envoie'],
  ['i','et j\'ai signalé dans l\'appli'],
  ['i','maintenant faut qu\'un adulte s\'en mêle, non ?']],go:'qui'},
 seul:{s:[
  ['n','Tu retournes le téléphone. Il vibre encore une fois. Puis plus.',{bg:'chambreN'}]],end:2},
 preuve:{s:[
  ['n','Tu fais des captures : la photo, le nom du compte, la date et l\'heure. Puis tu signales la photo dans l\'appli.'],
  ['i','signalée aussi de mon côté'],
  ['i','et j\'ai dit à Maëlle d\'arrêter de la partager'],
  ['i','tu vas en parler à quelqu\'un ?']],go:'qui'},
 qui:{s:[['n','La photo est encore en ligne. Mais il y a des preuves, et Inès est là.']],
  ch:[['Montrer les captures à Maman','adulte','maitrise'],['Écrire au 3018','num','lecture'],['Attendre que ça retombe','attendre']]},
 attendre:{s:[
  ['n','Samedi. Dimanche. Les partages ralentissent. Toi, tu y penses toutes les dix minutes.'],
  ['i','t\'en as parlé à un adulte ?']],
  ch:[['« C\'est bon, laisse. »','laisse'],['« Non. Tu viens voir la CPE avec moi lundi ? »','lundi','lecture']]},
 laisse:{s:[
  ['m','c\'est bon, laisse'],
  ['i','ok. mais je te lâche pas. si ça va pas mieux, j\'en parle à un adulte']],end:2},
 lundi:{s:[
  ['m','non. tu viens voir la CPE avec moi lundi ?'],
  ['i','évidemment'],
  ['n','Lundi, 7 h 50. La cour. Deux élèves te regardent. Inès marche à côté de toi.',{bg:'cour',e:'neutre'}],
  ['mv','J\'ai trop mal au ventre.'],
  ['iv','Normal. On y va à deux. Tu montres les captures, et si tu bloques, je parle.',{e:'sourire'}],
  ['n','Dans son bureau, la CPE regarde les captures une par une. Elle ne rit pas. Elle prévient ta famille, et elle va parler à Tom.',{bg:'cpe',e:0}]],end:3},
 adulte:{s:[
  ['n','Tu tends ton téléphone à Maman. Tu parles vite.',{bg:'salon',e:'m-ecoute'}],
  ['av','Attends. Montre-moi.',{e:'m-ferme'}],
  ['av','Il n\'avait pas le droit de poster ça. Et ce qu\'il a fait, ce n\'est pas ta faute.',{e:'m-ecoute'}],
  ['mv','Tu vas pas débarquer chez lui, hein ?'],
  ['av','Non. On écrit au collège, avec les captures. Ce soir, sans attendre lundi.'],
  ['mv','Je veux lire le message avant.'],
  ['av','Bien sûr. On l\'écrit à deux.',{e:'m-sourire'}]],end:3},
 num:{s:[
  ['n','Tu n\'as pas envie d\'appeler. Alors tu passes par le tchat. Tes mains tremblent un peu.'],
  ['n','Quelqu\'un te répond, calmement. On te demande ce qui s\'est passé, et ce que toi, tu voudrais.'],
  ['n','On t\'explique comment demander le retrait de la photo, et comment en parler à un adulte de chez toi ou du collège.'],
  ['m','j\'ai écrit au 3018. ça va un peu mieux'],
  ['i','trop bien 💜']],end:3}
};
const FINS5={
 1:{t:'L\'engrenage',e:'blesse',x:'Ta colère est normale, et ce que Tom a fait reste grave. Mais te venger n\'a pas arrêté la photo. Les faux comptes, ce n\'est pas toi qui les as créés. Et tu as toujours droit à de l\'aide, même si tu as posté toi aussi.',k:'Même après une vengeance en ligne, tu peux arrêter quand tu veux : tu retires ce que tu as posté, tu ne réponds plus, et tu en parles à un adulte.',d:'Repère ce qui t\'aide à ne pas répondre tout de suite : poser le téléphone dans une autre pièce, sortir, appeler quelqu\'un.'},
 2:{t:'Sans adulte',e:'neutre',x:'Tu voulais que ça s\'arrête, et c\'est normal. Pour l\'instant, aucun adulte ne sait ce que tu vis. Et ça, ça peut changer demain.',k:'Un seul message suffit pour commencer : « Ça va pas trop. T\'es là ? »',d:'Choisis à qui tu écrirais « Ça va pas trop. T\'es là ? », un jour difficile.'},
 3:{t:'Pas sans aide',e:'sourire',x:'La photo t\'a fait du mal, et ça ne s\'efface pas d\'un coup. Mais il y a des preuves, et tu n\'es plus sans aide pour gérer ça. Si aucun adulte autour de toi ne le sait encore, c\'est la prochaine étape.',k:'Si quelqu\'un poste une photo de toi sans ton accord, ne lui réponds pas sur le coup de la colère. Fais d\'abord une capture d\'écran : c\'est ta preuve. Ensuite, signale la photo dans l\'appli, et montre la capture à un adulte.',d:'Cette semaine, demande « je peux la poster ? » avant d\'envoyer ou de poster une photo de quelqu\'un. Et si c\'est non, tu ne la postes pas.'}
};
const REEL5=[
 ['La photo est en ligne','Personne n\'a le droit de poster une photo de toi sans ton accord. Le 3018 peut aider à la faire retirer : par téléphone ou sur 3018.fr, gratuit et anonyme, tous les jours de 9 h à 23 h. Ça peut prendre plusieurs jours. Si le premier adulte ne réagit pas bien, va en voir un autre.'],
 ['C\'est une photo intime','Ce n\'est jamais ta faute, même si c\'est toi qui l\'avais envoyée. Ne la renvoie à personne, même pour la montrer.'],
 ['On te menace de la publier','Ne paie pas, n\'envoie rien d\'autre, garde les messages et contacte le 3018. Si tu as déjà payé ou envoyé quelque chose, ce n\'est pas ta faute, et on peut encore t\'aider.'],
 ['Et si ça te donne envie de disparaître','Touche « Aide », en haut, tout de suite.']];
GENS.T=['Tom','#ffb35c'];
EPS.note.apres='photo';
EPS.photo={num:5,n:'La photo',d:'Quelqu\'un a posté une photo de toi.',c:'#7cc6ff',ep:EP5,fins:FINS5,reel:REEL5,fo:'photo:',nom:'Inès',per:['neutre','blesse','sourire','m-ferme','m-ecoute','m-sourire'],img:'bus',pos:'50% 24%',alt:'Une photo prise dans un bus : quelqu\'un dort contre la vitre, la bouche ouverte, son casque autour du cou.',leg:'Tom',fond:'chambre-soir',rej:['i','t\'as vu ce que Tom a posté ?'],apres:'vu'};
