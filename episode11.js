/* ===== Saison 2 (lycée), épisode 11 : Et après ? ===== S = message de Sami · av = Maman · pv = le prof */
const EP11={
 a:{s:[
  ['n','Terminale. Dans le couloir, une affiche : « Parcoursup : plus que neuf jours pour tes vœux ».',{bg:'couloir',e:0}],
  ['iv','Moi, j\'en ai mis dix. J\'ai fait un tableau.',{e:'sourire'}],
  ['xv','Moi, ébéniste. Je le sais depuis que j\'ai douze ans.',{e:'a-sourire'}],
  ['sv','Moi, j\'ai mis info. Et toi ?',{e:'s-sourire'}],
  ['n','Tu ouvres la bouche. Rien ne sort.',{e:0}]],
  feel:[{q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[['La honte','Comme si tu avais raté une réunion où tout le monde avait reçu le plan. Ce plan n\'existe pas.'],
    ['Le stress','Neuf jours, et un choix qui a l\'air énorme. Ton corps réagit comme devant un danger.'],
    ['La tristesse','Choisir, c\'est aussi laisser d\'autres possibles. Et le lycée qui se termine. Ça peut serrer un peu.'],
    ['L\'énervement','On te pose cette question depuis la troisième. Normal que ça finisse par agacer.'],
    ['Rien, j\'ai le temps','Possible. Ou alors, c\'est trop gros pour y penser maintenant. Les deux existent.']]},
   {q:'Et tu te dis quoi ?',w:'recul',o:[['« Tout le monde sait, sauf moi. »','Tu as entendu trois réponses. Tu n\'as pas entendu les doutes qui vont avec.'],
    ['« Si je me trompe, c\'est fichu. »','On peut changer de formation, et beaucoup le font. C\'est embêtant. Ce n\'est pas la fin.'],
    ['« On verra bien. »','Ça calme, sur le moment. Mais plus la date approche, plus la question revient fort.']]}],
  ch:[['« Droit, sûrement. »','mentir'],['« J\'en sais rien du tout. »','dire','lecture'],['« Quelqu\'un a faim ? »','sujet']]},
 mentir:{s:[
  ['mv','Droit, sûrement.'],
  ['iv','Droit ? Trop bien ! Tu m\'en avais jamais parlé.',{e:'sourire'}],
  ['n','Tout le monde est content pour toi. Tout le monde, sauf toi.',{e:0}]],
  go:'soir'},
 sujet:{s:[
  ['mv','Quelqu\'un a faim ?'],
  ['sv','Toujours.',{e:'s-sourire'}],
  ['n','Personne n\'insiste. La question, elle, te suit jusqu\'à la maison.',{e:0}]],
  go:'soir'},
 dire:{s:[
  ['mv','J\'en sais rien du tout.'],
  ['sv','Ah, ça me rassure.',{e:'s-mefiant'}],
  ['sv','J\'ai mis info parce qu\'il fallait mettre un truc. En vrai, je sais pas non plus.'],
  ['n','Tu ne t\'attendais pas à ça. Vous rigolez, un peu nerveusement.',{e:'s-sourire'}]],
  go:'soir'},
 soir:{s:[
  ['n','20 h. Maman a imprimé des dossiers. Elle a surligné, en trois couleurs.',{bg:'cuisine',e:'m-sourire'}],
  ['av','J\'ai trouvé une école de commerce. Il y a des portes ouvertes samedi !'],
  ['av','Alors ? Tu as réfléchi ?',{e:'m-ecoute'}]],
  ch:[['« Lâche-moi avec ça ! »','lache'],['« Oui oui, c\'est bien, ça. »','oui'],['« Je sais pas. Et ça me fait peur. »','vrai','maitrise']]},
 lache:{s:[
  ['mv','Lâche-moi avec ça !'],
  ['av','Je veux juste t\'aider !',{e:'m-ferme'}],
  ['n','Chacun regarde son assiette. Le dossier reste au milieu de la table.',{e:0}]],
  go:'nuit'},
 oui:{s:[
  ['mv','Oui oui, c\'est bien, ça.'],
  ['av','Je t\'inscris pour samedi, alors !',{e:'m-sourire'}],
  ['n','Tu viens de dire oui à une école dont tu n\'as pas retenu le nom.',{e:0}]],
  go:'nuit'},
 vrai:{s:[
  ['mv','Je sais pas. Et ça me fait peur.'],
  ['av','… Moi aussi. C\'est pour ça que j\'imprime.',{e:'m-ecoute'}],
  ['mv','J\'avais remarqué.'],
  ['av','Il y a des trucs qui te plaisent, quand même ?',{e:'m-sourire'}],
  ['mv','J\'aime bien expliquer des choses aux gens. C\'est pas un métier.'],
  ['av','C\'est un début. Il y a une psychologue au lycée pour ça. Tu veux que je t\'aide à prendre rendez-vous ?']],
  go:'psy'},
 nuit:{s:[
  ['n','1 h 40. Dix-sept onglets ouverts. Un contrôle de philo demain. Et le bac, au bout.',{bg:'bureau',e:0}],
  ['n','Tu relis la même ligne pour la cinquième fois.'],
  ['S','tu dors pas non plus ?']],
  ch:[['Continuer. Il faut que je trouve ce soir','encore'],['Fermer les onglets, et dormir','dort','maitrise'],['« non. je suis en PLS »','pls','lecture']]},
 encore:{s:[
  ['n','3 h 10. Vingt-six onglets. Tu ne sais toujours pas.'],
  ['n','Le lendemain, la tête dans du coton, tu rends une copie à moitié vide.',{bg:'classe',e:0}],
  ['pv','Reste une minute. On dirait que tu n\'as pas dormi. Ça va ?']],
  ch:[['« Oui oui. »','ouioui'],['« Non. Je m\'en sors plus. »','prof','lecture']]},
 ouioui:{s:[
  ['mv','Oui oui.'],
  ['n','Dehors, il fait beau. Il reste huit jours. Tu les comptes.',{bg:'lycee',e:0}]],
  end:1},
 prof:{s:[
  ['mv','Non. Je m\'en sors plus.'],
  ['pv','Merci de me le dire. Tu n\'es pas un cas à part, crois-moi.'],
  ['pv','Pour ta copie, on verra. Pour le reste, il y a une psychologue au lycée, le jeudi. C\'est son travail, d\'aider à chercher.']],
  go:'psy'},
 dort:{s:[
  ['n','Tu fermes tout. Rien n\'est réglé. Mais ton cerveau tournait à vide, et il s\'arrête enfin.'],
  ['n','Le lendemain, tu relis l\'affiche. En bas, en petit : « Un doute ? La psychologue vous reçoit le jeudi. »',{bg:'couloir',e:0}]],
  go:'psy'},
 pls:{s:[
  ['m','non. je suis en PLS'],
  ['S','pareil. j\'ai cherché les métiers de demain. j\'ai fini sur une vidéo de loutres'],
  ['S','y a une psy pour l\'orientation, le jeudi. on y va ?'],
  ['m','ok. maintenant on dort'],
  ['n','Vingt minutes plus tard, tu dors.']],
  go:'psy'},
 psy:{s:[
  ['n','Jeudi. La psychologue ne sort pas de liste de métiers. Elle demande : « Raconte-moi un moment où tu n\'as pas vu le temps passer. »',{bg:'cpe',e:0}],
  ['n','Tu racontes la fois où tu as expliqué un truc à quelqu\'un, et où ça a fait clic dans ses yeux.'],
  ['n','Elle note trois mots : expliquer, écouter, bouger.'],
  ['n','« On ne cherche pas toute ta vie. On cherche la prochaine étape. Et on peut changer de route. »']],
  ch:[['Mettre un seul vœu, et ne plus y penser','vite'],['Garder plusieurs pistes','pistes','maitrise']]},
 vite:{s:[
  ['n','Tu valides. Enfin de l\'air.',{bg:'chambre',e:0}],
  ['n','Puis, dans ton lit : et si c\'est non ?',{bg:'chambreN'}]],
  end:2},
 pistes:{s:[
  ['n','Le dernier soir, tu as cinq vœux. Un que tu adores, trois qui te vont, un au cas où.',{bg:'chambre',e:0}],
  ['n','Le lendemain, au port. Sami a changé d\'avis deux fois. Alex a de la sciure dans les cheveux.',{bg:'port',e:'s-sourire'}],
  ['iv','On se retrouve ici tous les étés, quoi qu\'il arrive. OK ?',{e:'sourire'}],
  ['mv','OK.']],
  end:3}
};
const FINS11={
 1:{t:'Vingt-six onglets',e:'s-mefiant',fond:'bureau',x:'Tu as cherché très fort, et sans personne avec toi. À trois heures du matin, la fatigue rend tout plus gros. Tu peux encore en parler, dès demain.',k:'Ne pas savoir à 17 ans, ce n\'est pas être en retard. Beaucoup d\'adultes ont changé de route.',d:'Cette semaine, choisis une heure où tu fermes tout, travail et recherches. Un seul soir, pour essayer.'},
 2:{t:'Une case cochée',e:'s-mefiant',fond:'bureau',x:'Tu as choisi pour que ça s\'arrête. Ça soulage, et ça se comprend. Mais avec un seul choix, un « non » laisse peu de place. Tu peux en ajouter tant que c\'est ouvert.',k:'Choisir vite calme le stress. Pas toujours la question.',d:'Demande à un adulte comment il est arrivé à son métier. Souvent, ce n\'est pas tout droit.'},
 3:{t:'La prochaine étape',e:'sourire',vue:'bande',x:'Tu ne sais pas où tu seras dans dix ans. Personne ne le sait. Mais tu as des pistes, et tu ne cherches plus sans aide.',k:'On ne choisit pas toute sa vie d\'un coup. On choisit la prochaine étape.',d:'Note trois moments où tu n\'as pas vu le temps passer. Regarde ce qu\'ils ont en commun.'}
};
EPS.apres={num:11,s:2,n:'Et après ?',d:'Parcoursup. Tout le monde a l\'air de savoir. Sauf toi.',c:'#7fc8ff',ep:EP11,fins:FINS11,reel:'Le stress des études, presque tout le monde en a. Mais si tu ne dors presque plus, si tu pleures souvent, si tu n\'as plus faim ou si tu n\'arrives plus à aller en cours, ce n\'est pas de la paresse : c\'est ton corps qui dit stop. Parles-en à un adulte, à l\'infirmerie ou à ton médecin. Pour l\'orientation, tu peux voir gratuitement un psychologue de l\'Éducation nationale, au lycée ou dans un CIO (centre d\'information et d\'orientation). Et si tu te dis que tu n\'as pas d\'avenir, ou que ce serait plus simple sans toi, n\'attends pas : appelle le 3114, gratuit, jour et nuit. Ou touche « Aide », en haut.',fo:'apres:',nom:'Inès',per:['sourire','s-sourire','s-mefiant','a-sourire','m-ecoute','m-sourire','m-ferme'],img:'bureau',pos:'50% 75%',alt:'',leg:'',fond:'chambre-soir',deb:['couloir',0],apres:'soiree'};
