/* ===== L'éveil de l'île : tous les textes =====
 Épisode : chaque nœud a des lignes s = [qui, texte, {bg, e}]
   n = narration · m = message envoyé par le joueur · i = message d'Inès · p = la story
   iv = Inès parle en face · mv = le joueur parle en face
   bg = décor (chambre / ville) · e = expression d'Inès (neutre, blesse, sourire, ou 0 = absente)
 feel = questions · ch = choix [texte, nœud suivant, pouvoir gagné] · go = suite directe · end = fin trouvée */
const EP={
 a:{s:[
  ['n','Samedi, 19 h 40. Le soleil descend sur l\'île.',{bg:'chambre',e:0}],
  ['m','tu fais quoi ce soir ?'],
  ['n','Vu à 19 h 42.'],
  ['n','20 h 30. Toujours rien.'],
  ['n','21 h 05. Maëlle poste une story.'],
  ['p','La meilleure soirée']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['Le rejet','Sentir qu\'on te laisse de côté, ça fait mal pour de vrai. On a tous besoin d\'avoir une place quelque part.'],
    ['La jalousie','La jalousie dit : « j\'ai peur de perdre ma place ». Elle ne fait pas de toi quelqu\'un de mauvais.'],
    ['La tristesse','La tristesse montre que cette amitié compte pour toi.'],
    ['La colère','Sous la colère, il y a souvent autre chose. Ici, peut-être quelque chose qui fait mal.'],
    ['Je sais pas trop','C\'est une vraie réponse. Parfois, le mot vient plus tard.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Elle me remplace. »','Peut-être, peut-être pas. Ce que tu sais : elle n\'a pas répondu et elle est avec Maëlle. Le reste, ta tête le devine.'],
    ['« J\'ai dû faire un truc de mal. »','On cherche souvent la faute de son côté. Ce que tu sais : elle n\'a pas répondu. Pas pourquoi.'],
    ['« Elle a oublié de répondre. »','C\'est possible aussi. Et ça peut faire mal quand même.']]}],
  ch:[['Lui dire tout de suite ce que je pense d\'elle','chaud'],['Regarder la story en boucle','boucle'],['Poser le téléphone et lui écrire demain','demain','maitrise']]},
 chaud:{s:[
  ['m','sympa ta soirée',{e:0}],['m','t\'aurais pu me le dire'],['m','en fait t\'es pas une vraie amie'],
  ['i','??',{e:'neutre'}],['i','t\'abuses',{e:'blesse'}],['i','c\'est l\'anniv de la sœur de Maëlle, elle m\'a proposé au dernier moment']],
  ch:[['« Ouais c\'est ça »','froid'],['« J\'ai écrit trop vite. En vrai, ça m\'a fait mal. »','repare','maitrise']]},
 boucle:{s:[
  ['n','23 h 50. Tu connais la story par cœur.',{bg:'chambreN',e:0}],
  ['n','Tu as regardé qui était là, qui a liké, qui a commenté. Plus tu regardes, plus ça serre.']],
  ch:[['Lui balancer ce que je pense, à minuit','chaud'],['Éteindre et dormir','demain','maitrise']]},
 demain:{s:[
  ['n','Dimanche, fin d\'après-midi. Ça pique encore, mais moins qu\'hier.',{bg:'chambre',e:0}],
  ['i','coucou, désolée pour hier',{e:'neutre'}],['i','ça va toi ?']],
  ch:[['« Oui oui, t\'inquiète »','ouioui'],['« J\'ai vu la story. Ça m\'a fait bizarre de pas savoir. »','dire','lecture']]},
 dire:{s:[
  ['m','j\'ai vu la story. ça m\'a fait bizarre de pas savoir'],
  ['i','oh non, pardon',{e:'neutre'}],['i','c\'était l\'anniv de la sœur de Maëlle, elle m\'a proposé au dernier moment'],['i','j\'ai vu ton message et j\'ai oublié de répondre',{e:'sourire'}]],go:'reponse'},
 repare:{s:[
  ['m','j\'ai écrit trop vite. en vrai, ça m\'a fait mal de voir ça sans avoir de réponse'],
  ['n','Trois petits points. Ils s\'arrêtent. Ils reviennent.'],
  ['i','oh non, pardon',{e:'neutre'}],['i','j\'ai vu ton message et j\'ai oublié de répondre',{e:'sourire'}]],go:'reponse'},
 reponse:{s:[
  ['i','je comprends, j\'aurais dû te répondre',{e:'sourire'}],['m','ok. on se voit mercredi ?'],['i','grave'],
  ['n','Mercredi, 19 h 30. La place au-dessus du port. Il fait encore chaud.',{bg:'ville',e:0}],
  ['iv','J\'étais trop gênée en relisant tes messages.',{e:'sourire'}],
  ['iv','La prochaine fois, je te réponds, même juste deux mots.'],
  ['mv','Et moi, je te dis quand un truc me touche.']],end:3},
 froid:{s:[
  ['m','ouais c\'est ça'],
  ['n','Elle ne répond plus.',{e:0}],
  ['n','Mercredi, 19 h 30. La place au-dessus du port.',{bg:'ville',e:0}],
  ['iv','« Pas une vraie amie ». C\'est vraiment ce que tu penses ?',{e:'blesse'}],
  ['n','Tu cherches tes mots. Ils ne viennent pas. Elle s\'en va.',{e:0}]],end:1},
 ouioui:{s:[
  ['m','oui oui, t\'inquiète'],['i','ok cool'],
  ['n','Mercredi, 19 h 30. La place au-dessus du port.',{bg:'ville',e:0}],
  ['iv','T\'es bizarre, non ? Y a un truc ?',{e:'neutre'}],
  ['mv','Non non, rien.'],
  ['n','Elle n\'insiste pas. Toi, tu y penses encore en rentrant.',{e:0}]],end:2}
};
const FINS={
 1:{t:'Le froid',e:'blesse',x:'Inès a retenu « pas une vraie amie ». Elle ne sait pas que ça t\'a fait mal. Tu peux encore lui dire.',k:'Un message envoyé à chaud dit la colère, et cache souvent la peine.',d:'Cette semaine, si un message t\'énerve, écris ta réponse dans tes notes. Relis-la une heure après, puis décide.'},
 2:{t:'« Oui oui »',e:'neutre',x:'Pas de dispute. Mais Inès ne sait pas, et toi, tu y penses encore. On a le droit de ne pas tout dire. Si ça tourne en boucle, c\'est peut-être que ça mérite d\'être dit.',k:'« Ça va » n\'est pas toujours une réponse. Tu peux y revenir quand tu veux.',d:'Cette semaine, avec quelqu\'un en qui tu as confiance, remplace un « ça va » par la vraie réponse. Même juste « bof ».'},
 3:{t:'Dire ce que ça fait',e:'sourire',x:'Tu as dit ce que ça t\'a fait. Inès n\'a pas eu à deviner, et elle a pu te répondre là-dessus.',k:'« Ça m\'a fait… » passe mieux que « T\'es toujours… ».',d:'Cette semaine, essaie une phrase qui commence par « Ça m\'a fait… », pour un truc agréable ou pas.'}
};
const REEL='Dans la vraie vie, la réponse est parfois moins sympa, et certaines amitiés changent. Ça fait mal, et ça ne veut pas dire que tu vaux moins. En parler à quelqu\'un d\'autre aide.';

/* L'autre scénario : [la situation, le film que se fait la tête, [autre scénario, possible ou même film, retour], pour savoir] */
const FF=[
 ['Ton amie a vu ton message hier. Depuis, rien.','Je ne compte plus pour elle.',[['Elle l\'a lu en marchant, et elle a oublié',1,'Ça arrive tout le temps. À toi aussi, sûrement.'],['Elle ne sait pas quoi répondre',1,'Possible. Parfois on cherche ses mots, et la journée passe.'],['Elle l\'a montré aux autres pour rire',0,'Rien ne le montre. Pour l\'instant, tu sais juste qu\'elle n\'a pas répondu.']],'Renvoie un message tout simple : « T\'as vu mon message ? »'],
 ['Deux élèves rient quand tu passes.','Ils se moquent de moi.',[['Leur blague avait commencé avant',1,'Possible. Tu passais juste à ce moment-là.'],['Tout le monde se moque de moi',0,'Tu as vu deux personnes, pas tout le monde.'],['Je m\'en fiche, c\'est rien',0,'Si ça te touche, tu as le droit de le dire. Et ça n\'explique pas pourquoi ils rient.']],'Regarde si ça recommence. Et si ça te fait mal, parles-en à un adulte, même si c\'est la première fois.'],
 ['Tu as eu 7 sur 20 en maths.','Les maths, c\'est mort pour moi.',[['C\'est ce chapitre-là qui a coincé',1,'Possible. Un chapitre, ça se reprend.'],['J\'ai révisé trop tard',1,'Possible. Et ça, tu peux le changer.'],['Je vais rater mon année',0,'D\'une note à toute l\'année, la tête a fait un sacré saut.']],'Demande au prof ce qui a coincé, ou refais un exercice avec quelqu\'un.'],
 ['Ton groupe est allé au ciné sans toi.','Ils ont fait exprès de m\'oublier.',[['Chacun croyait qu\'un autre m\'avait écrit',1,'Très courant dans un groupe. Ça fait mal quand même, et c\'est normal.'],['Ça s\'est décidé au dernier moment',1,'Possible. Le ciné, ça se décide souvent en dix minutes.'],['En vrai, personne ne m\'aime',0,'D\'un ciné raté à « personne ne m\'aime » : la tête est allée très loin.']],'Dis-leur que tu aurais voulu venir. Leur réponse t\'en dira plus.'],
 ['Ton prof te regarde et soupire.','Il me déteste.',[['Il est fatigué',1,'Possible. Il soupirait peut-être déjà avant.'],['Il pensait à autre chose',1,'Possible. On peut regarder quelqu\'un sans vraiment le voir.'],['Il va me coller, c\'est sûr',0,'Un soupir, ce n\'est pas une punition.']],'Regarde comment il est avec les autres. Et si ça dure, va lui parler à la fin du cours.'],
 ['Tu as posté une photo hier. Quatre personnes l\'ont aimée.','Elle n\'intéresse personne.',[['Beaucoup l\'ont vue sans rien toucher',1,'Possible. La plupart des gens regardent, et passent à la suite.'],['Elle s\'est perdue au milieu des autres',1,'Possible. L\'appli choisit ce qu\'elle montre, et à qui.'],['Tout le monde la trouve moche',0,'Quatre cœurs, ça ne dit pas ce que pensent les autres.']],'Là, tu ne sauras peut-être jamais. La question utile : est-ce qu\'elle te plaît, à toi ?'],
 ['Ton meilleur ami te répond juste « ok ».','Il me fait la tête.',[['Il écrit d\'une main, dans le bus',1,'Possible. Un mot tout seul, ça n\'a pas de ton.'],['Il répond souvent comme ça',1,'Possible. Regarde vos anciens messages.'],['Notre amitié, c\'est fini',0,'Deux lettres, et déjà la fin du monde. La tête va vite.']],'Pose-lui la question : « Tout va bien ? »'],
 ['Tu passes à l\'oral demain. Ton cœur bat vite.','Je vais tout oublier devant la classe.',[['Je perds un mot, je regarde ma fiche, je continue',1,'Oui, et c\'est ce qui se passe le plus souvent.'],['Mon cœur bat vite parce que ça compte pour moi',1,'Possible. Un cœur qui bat vite, c\'est un corps qui se prépare.'],['Tout le monde va se souvenir de ma honte',0,'La plupart penseront à leur propre passage.']],'Entraîne-toi une fois à voix haute, avec ta fiche.'],
 ['Tes parents parlent tout bas dans la cuisine.','Ils parlent de moi.',[['Ils parlent du travail ou d\'une facture',1,'Possible. Les parents baissent souvent la voix pour ça.'],['Ils préparent une surprise',1,'Possible aussi. On n\'y pense jamais en premier.'],['Il se passe un truc très grave',0,'Tu n\'as rien entendu. Quand on n\'entend pas, la tête remplit les blancs.']],'Si ça t\'inquiète, demande-leur : « Vous parliez de quoi ? »'],
 ['Grosse dispute avec ta sœur. Elle claque la porte.','Elle ne me pardonnera jamais.',[['Elle a besoin d\'un moment, toute seule',1,'Possible. La colère met du temps à redescendre.'],['Dans deux heures, elle me pique mon chargeur',1,'Possible. Les disputes entre frères et sœurs finissent souvent comme ça.'],['C\'est toujours moi le problème',0,'« Toujours », « jamais » : ces mots-là exagèrent souvent. Une dispute, ça se fait à deux.']],'Laisse passer un peu de temps, puis va la voir.'],
 /* à partir d'ici : seulement au lycée */
 ['Tu envoies « on se voit ce soir ? ». Réponse : « pas ce soir ».','On va me quitter.',[['Fatigue, tout simplement',1,'Possible. « Pas ce soir » parle de ce soir.'],['Déjà quelque chose de prévu',1,'Possible. On a le droit d\'avoir des soirées à soi.'],['C\'est fini entre nous',0,'Trois mots, et déjà une rupture. Rien ne le dit.']],'Propose un autre jour : « demain, alors ? »'],
 ['Premier entretien pour un petit boulot. Pas de réponse depuis cinq jours.','J\'ai tout raté.',[['Il y a beaucoup de candidatures à lire',1,'Possible. Cinq jours, c\'est long pour toi, et court pour une entreprise.'],['La personne est en congé',1,'Possible. Ça arrive plus souvent qu\'on ne croit.'],['Personne ne voudra jamais de moi',0,'D\'un silence à « personne, jamais » : la tête a sauté dix étapes.']],'Écris un message court pour demander où ça en est.'],
 ['Tes amis parlent d\'un week-end. Personne ne t\'en a parlé.','Je ne compte pas pour eux.',[['Ils croient que tu bosses ce week-end',1,'Possible. Quand on dit souvent non, les gens n\'osent plus proposer.'],['Rien n\'est encore décidé',1,'Possible. Les plans se font souvent n\'importe comment.'],['Je ferais mieux de changer d\'amis',0,'Peut-être un jour. Mais là, tu n\'as encore rien demandé.']],'Dis simplement : « ça me dirait bien, il reste une place ? »'],
 ['Oral blanc du bac. Le prof note quelque chose, sans sourire.','C\'est une catastrophe.',[['Il se concentre',1,'Possible. Écouter, noter et sourire en même temps, c\'est difficile.'],['Il note aussi ce qui va bien',1,'Possible. On ne voit pas sa feuille.'],['Je vais rater le bac',0,'C\'est un oral blanc. Il sert à se tromper avant le vrai.']],'À la fin, demande-lui une chose à garder, et une chose à changer.']
];

const POUV={
 lecture:['Radar','Trouver ce qu\'on ressent'],
 recul:['Recul','Séparer ce qu\'on sait de ce qu\'on imagine'],
 maitrise:['Maîtrise','Laisser redescendre avant d\'agir']};

const PHRASES=['J\'ai un truc à te dire, et c\'est pas facile.','Tu peux juste m\'écouter, sans chercher de solution ?','En ce moment, ça va pas trop. Je sais pas bien pourquoi.','J\'arrive pas à le dire, alors je te l\'écris.'];
const NUM=[
 ['3114','3114','Idées noires, ou peur pour quelqu\'un. Jour et nuit.'],
 ['119','119','Quelqu\'un te fait du mal. Jour et nuit.'],
 ['3018','3018','Harcèlement, photo, chantage. De 9 h à 23 h.'],
 ['112','15 ou 112','Danger, tout de suite. Par SMS : 114.'],
 ['0800235236','0 800 235 236','Fil Santé Jeunes, pour parler de tout. De 9 h à 23 h.']];
