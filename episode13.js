/* ===== Saison 2 (lycée), épisode 13 : T'es où ? ===== */
const EP13={
 a:{s:[
  ['n','Trois mois avec Charlie. Trois mois à sourire bêtement à ton téléphone.',{bg:'cafe',e:0}],
  ['C','t\'es où ?'],
  ['m','au café avec Inès'],
  ['C','encore ?'],
  ['C','envoie une photo pour voir'],
  ['iv','C\'est Charlie ? Ça vibre depuis tout à l\'heure.',{e:'neutre'}]],
  feel:[{q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[['Ça me fait plaisir','C\'est agréable de compter pour quelqu\'un. Regarde juste si le plaisir reste quand tu ne réponds pas tout de suite.'],
    ['Ça me gêne','La gêne arrive souvent quand on passe une limite qu\'on n\'avait pas encore dite.'],
    ['Ça me stresse','Si ton ventre se serre quand ton téléphone vibre, ça compte. Le corps remarque des choses avant nous.'],
    ['Ça m\'énerve','Sentir qu\'on te surveille, ça agace. La colère te dit que ton espace compte.'],
    ['Je sais pas','C\'est normal de ne pas savoir. Quand on aime, on voit mal les choses de près.']]},
   {q:'Et tu te dis quoi ?',w:'recul',o:[['« C\'est parce qu\'on s\'aime. »','On peut aimer très fort, et faire confiance sans demander de preuve.'],
    ['« Si je réponds vite, ça ira. »','Ça calme, sur le moment. Puis la question revient, un peu plus vite à chaque fois.'],
    ['« C\'est moi qui exagère. »','Beaucoup de gens se disent ça quand on leur met la pression. Imagine Inès à ta place, avec ces messages. Tu lui dirais quoi ?']]}],
  ch:[['Envoyer la photo','photo'],['« je te réponds ce soir »','pose','maitrise'],['Montrer les messages à Inès','ines','lecture']]},
 photo:{s:[
  ['m','📷'],
  ['C','ok. et la personne derrière c\'est qui'],
  ['n','Tu n\'avais même pas vu qu\'il y avait quelqu\'un derrière.',{e:0}],
  ['n','Inès a raconté toute son histoire. Tu n\'as rien entendu.']],
  go:'soir'},
 pose:{s:[
  ['m','je te réponds ce soir'],
  ['n','Tu retournes ton téléphone. Il vibre. Il vibre. Il vibre.',{e:0}],
  ['iv','Ça fait onze.',{e:'neutre'}],
  ['mv','Tu comptes ?'],
  ['iv','Oui. Parce que ça m\'inquiète un peu.',{e:'blesse'}]],
  go:'soir'},
 ines:{s:[
  ['n','Tu lui tends ton téléphone. Elle lit longtemps, sans rien dire.',{e:0}],
  ['iv','C\'est tous les jours, comme ça ?',{e:'blesse'}],
  ['mv','… Depuis un mois.'],
  ['iv','C\'est pas toi, le problème. Et je suis là, quoi que tu décides.',{e:'neutre'}]],
  go:'soir'},
 soir:{s:[
  ['n','22 h. Vingt-trois messages.',{bg:'chambreN',e:0}],
  ['C','pardon. j\'ai trop peur de te perdre'],
  ['C','donne-moi ton code, comme ça je stresse plus'],
  ['C','si tu m\'aimes, t\'as rien à cacher'],
  ['n','La semaine dernière, Charlie voulait une photo de toi que tu n\'avais pas envie d\'envoyer. Ça avait commencé pareil.']],
  ch:[['Donner mon code, pour avoir la paix','code'],['« non. mon téléphone, c\'est à moi »','non','maitrise'],['Ne pas répondre, et appeler Inès','parler','lecture']]},
 code:{s:[
  ['n','Le lendemain, Charlie te rend ton téléphone après la pause. Trois contacts ont disparu. Dont Sami.',{bg:'lycee',e:0}],
  ['sv','T\'as supprimé mon numéro ?',{e:'s-mefiant'}]],
  ch:[['« Non, c\'est un bug. »','bug'],['« C\'est pas moi. C\'est Charlie. »','parler','lecture']]},
 bug:{s:[
  ['mv','Non, c\'est un bug.'],
  ['n','Sami hoche la tête. Il ne te croit pas. Toi non plus.',{e:0}]],
  end:1},
 non:{s:[
  ['m','non. mon téléphone, c\'est à moi'],
  ['C','donc tu me caches un truc'],
  ['C','je le savais'],
  ['n','Ton cœur cogne. Tu relis ta phrase. Elle est calme. Elle est même très correcte.']],
  ch:[['M\'excuser','excuse'],['Appeler Inès','parler','lecture']]},
 excuse:{s:[
  ['m','pardon. je voulais pas'],
  ['C','c\'est bon pour cette fois'],
  ['n','Pour cette fois. Tu relis ces trois mots. Longtemps.']],
  end:1},
 parler:{s:[
  ['n','Ce soir-là, tu appelles Inès. En dix minutes, tout sort. Les messages, le code, la photo, le ventre qui se serre.',{bg:'chambre',e:0}],
  ['iv','Je connais un tchat pour ça. Des gens dont c\'est le métier. On y va demain, à deux ?',{e:'neutre'}],
  ['n','Le lendemain, quelqu\'un vous répond : « Ce que tu décris, ça s\'appelle du contrôle. Ce n\'est pas de l\'amour en trop. »',{e:0}]],
  ch:[['Faire une pause, pour y voir clair','pause'],['Arrêter, et le dire à Maman','stop','maitrise']]},
 pause:{s:[
  ['n','Tu écris : « j\'ai besoin d\'une semaine sans messages. » Le premier soir, tu regardes quand même ton téléphone toutes les deux minutes.'],
  ['n','Le quatrième, tu l\'oublies dans ta veste.'],
  ['n','Tu ne sais pas encore ce que tu veux. Mais tu respires mieux.']],
  end:2},
 stop:{s:[
  ['n','Tu le dis à Maman dans la cuisine, en regardant tes chaussettes.',{bg:'cuisine',e:'m-ecoute'}],
  ['av','Merci de me le dire. Tu n\'as pas à le faire en face. Un message suffit. Je reste à côté.',{e:'m-sourire'}],
  ['m','c\'est fini. s\'il te plaît, ne m\'écris plus.'],
  ['n','Vous gardez les messages, au cas où. Tu changes tes codes, celui du téléphone et ceux des applis. Puis tu bloques.',{e:0}],
  ['n','Samedi, au café. Tu cherches ton téléphone. Il est au fond de ton sac depuis deux heures.',{bg:'cafe',e:0}],
  ['iv','Bon. Je reprends mon histoire depuis le début ?',{e:'sourire'}]],
  end:3}
};
const FINS13={
 1:{t:'Pour cette fois',e:'blesse',fond:'nuit',x:'Tu voulais que ça se calme. Beaucoup de gens feraient pareil. Mais pour que l\'autre se calme, tu prends un peu moins de place chaque semaine. Tu peux en parler, même si tu restes, même si tu doutes.',k:'La jalousie peut expliquer une question. Elle ne donne pas le droit de surveiller.',d:'Cette semaine, vois quelqu\'un que tu ne vois plus beaucoup. Regarde comment tu te sens après.'},
 2:{t:'De l\'air',e:'neutre',fond:'chambre-soir',x:'Tu n\'as pas encore décidé, et tu en as le droit. Tu as juste remis un peu de silence, pour t\'entendre. Si les messages reprennent de plus belle, ne reste pas sans soutien.',k:'Quelqu\'un qui te respecte supporte que tu ne répondes pas tout de suite.',d:'Coupe tes notifications deux heures. Remarque ce que ça te fait, au début et à la fin.'},
 3:{t:'Au fond du sac',e:'sourire',fond:'cafe',x:'Tu as arrêté, et tu ne l\'as pas fait sans aide. Ça peut quand même faire mal, et te manquer certains soirs. Ça ne veut pas dire que c\'était une erreur. Et si Charlie insiste, t\'attend quelque part ou te fait peur, dis-le tout de suite à un adulte.',k:'Dans une relation qui va bien, tu gardes tes amis, ton téléphone, et le droit de dire non.',d:'Pense à trois personnes avec qui tu n\'as jamais besoin de te justifier. Écris à l\'une d\'elles.'}
};
GENS.C=['Charlie','#ff9dcb'];
EPS.controle={num:13,s:2,n:'T\'es où ?',d:'Trois mois avec Charlie. Vingt-trois messages ce soir.',c:'#7df3ea',ep:EP13,fins:FINS13,reel:[['C\'est du contrôle quand…','On lit tes messages, on choisit tes amis, on exige des photos, on te fait peur ou on te fait sentir coupable. Même sans un seul coup, c\'est de la violence. Ça arrive aux filles comme aux garçons, et ce n\'est jamais ta faute.'],
 ['Pour en parler','Le tchat de commentonsaime.fr est anonyme et gratuit, fait pour les jeunes, du lundi au samedi à partir de 10 h. Tu peux aussi en parler à un adulte, ou appeler le 119.'],
 ['On te menace, ou on te demande des photos','Ne paie pas, n\'envoie rien de plus, garde les messages, et contacte le 3018. Tu as déjà envoyé une photo ? Ce n\'est pas ta faute si quelqu\'un s\'en sert contre toi. Le 3018 peut t\'aider à la faire retirer. Si on te frappe ou si tu es en danger : 17 ou 112, ou SMS au 114.'],
 ['Et si c\'est toi qui surveilles ?','La peur de perdre quelqu\'un peut faire très mal. Mais contrôler l\'autre ne la calme jamais longtemps. Tu peux en parler, toi aussi : Fil Santé Jeunes, 0 800 235 236.']],fo:'controle:',nom:'Inès',per:['neutre','sourire','blesse','s-sourire','s-mefiant','m-ecoute','m-sourire','m-ferme'],img:'cafe',pos:'50% 62%',alt:'',leg:'',fond:'cafe',deb:['cafe',0],apres:'fini'};
