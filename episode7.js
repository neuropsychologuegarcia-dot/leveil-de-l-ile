/* ===== Épisode 7 : Alex ===== A = Alex, en message · xv = Alex, en face (on ne dit jamais il ou elle) · i / iv = Inès */
const EP7={
 a:{s:[
  ['n','Jeudi, 16 h 40. La sortie des cours. Alex te rend ton stylo, et sourit.',{bg:'cour',e:'a-sourire'}],
  ['n','C\'était juste un stylo. Ton cœur n\'est pas au courant.'],
  ['n','20 h 15. Ton téléphone vibre.',{bg:'chambre',e:0}],
  ['A','oups j\'ai gardé ton capuchon 😅'],
  ['n','Tu as relu ce message onze fois.']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['Des papillons','Le cœur accélère, le ventre chatouille. C\'est de l\'excitation : ton corps dit que ça compte.'],
    ['Le trac','Le trac et la joie se ressemblent beaucoup dans le corps. Parfois, on a les deux en même temps.'],
    ['La peur d\'avoir l\'air ridicule','Presque tout le monde connaît ça quand quelqu\'un lui plaît. Ça ne veut pas dire que tu l\'es.'],
    ['Je sais pas si c\'est de l\'amitié ou plus','Tu n\'as pas besoin de le savoir ce soir. Ça peut devenir plus clair avec le temps. Ou changer.'],
    ['Rien, moi les crushs…','Ça arrive aussi, et c\'est très bien. Il n\'y a pas d\'âge pour ça, ni d\'obligation. Tu peux jouer l\'histoire quand même.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Alex pense à moi aussi, c\'est sûr. »','Ce que tu sais : un sourire, un message, un emoji. C\'est agréable. Le reste, pour l\'instant, c\'est ta tête qui l\'écrit.'],
    ['« Ça marchera jamais. »','Ça, tu n\'en sais rien encore. Tu ne connais pas la fin.'],
    ['« Tout le monde a deviné. »','C\'est souvent l\'impression qu\'on a. En général, les autres remarquent moins de choses qu\'on croit.']]}],
  ch:[['Tout dire, là, en dix messages','dix'],['Demander à Inès d\'enquêter','ines'],['Répondre un truc simple','simple','maitrise']]},
 dix:{s:[
  ['m','garde-le'],
  ['m','en fait garde tout'],
  ['m','je pense à toi genre tout le temps'],
  ['m','depuis septembre'],
  ['n','Il y en a six autres. Vu à 20 h 31.'],
  ['n','21 h. Toujours rien.']],
  ch:[['En envoyer encore','encore'],['Poser le téléphone','pose','maitrise']]},
 encore:{s:[
  ['m','allô ?'],
  ['m','t\'as vu mes messages ?'],
  ['m','réponds stp'],
  ['n','23 h 40. Vingt-trois messages. Alex n\'est plus en ligne.',{bg:'chambreN'}]],end:1},
 pose:{s:[
  ['n','Vendredi, 7 h 55. Alex est devant la grille. Tu voudrais disparaître dans ton écharpe.',{bg:'cour',e:'a-gene'}],
  ['xv','Salut. Hier, j\'ai pas su quoi répondre.'],
  ['mv','C\'est ma faute. J\'ai envoyé un roman.'],
  ['xv','Dix chapitres.',{e:'a-sourire'}]],
  ch:[['« On peut recommencer juste par salut ? »','salut'],['« Mais c\'est vrai. Tu me plais. »','plait','lecture']]},
 salut:{s:[
  ['mv','On peut recommencer juste par salut ?'],
  ['xv','Salut.'],
  ['mv','Salut.'],
  ['n','Vous riez en même temps. Personne n\'a rien décidé. C\'est un début, ou juste un bon moment.']],end:3},
 ines:{s:[
  ['n','Vendredi, à la récré.',{bg:'cour',e:'neutre'}],
  ['iv','Donc tu veux que j\'aille demander à Alex si tu lui plais. Comme en CM1.',{e:'sourire'}],
  ['mv','Dit comme ça…'],
  ['iv','Je peux. Mais à midi, toute la classe sera au courant.',{e:'neutre'}]],
  ch:[['« Vas-y quand même. »','vasy'],['« OK. Je vais lui parler moi-même. »','jyvais','maitrise']]},
 vasy:{s:[
  ['mv','Vas-y quand même.'],
  ['n','12 h 10, à la cantine. Trois personnes te font des clins d\'œil. Quelqu\'un fait des bruits de bisous.',{bg:'cantine-midi',e:0}],
  ['n','Alex regarde ses chaussures, et change de table.',{e:'a-gene'}]],end:4},
 jyvais:{s:[
  ['mv','OK. Je vais lui parler moi-même.'],
  ['iv','Voilà. Et si ça tourne mal, je suis là, avec des gâteaux.',{e:'sourire'}],
  ['n','Tes jambes hésitent. Tu y vas.',{e:0}],
  ['mv','Salut, Alex. T\'as deux minutes ?',{e:'a-sourire'}],
  ['xv','Oui ?']],go:'plait'},
 plait:{s:[
  ['mv','Tu me plais. Je préfère te le dire en face.',{e:'a-gene'}],
  ['n','Trois secondes. Elles durent un an.'],
  ['xv','C\'est gentil de me le dire. Moi, c\'est de l\'amitié. Je préfère te le dire franchement.',{e:'a-serieux'}]],
  ch:[['« Allez, laisse-moi une chance. »','insiste'],['« OK. Ça pique un peu. Mais merci de me le dire. »','ok','maitrise']]},
 insiste:{s:[
  ['mv','Allez, laisse-moi une chance.'],
  ['xv','J\'ai dit non.',{e:'a-serieux'}],
  ['n','Alex recule d\'un pas.',{e:'a-gene'}]],
  ch:[['Insister encore un peu','lourd'],['« Pardon. J\'ai compris. »','pardon','maitrise']]},
 lourd:{s:[
  ['mv','Mais pourquoi ?'],
  ['n','Alex s\'en va sans répondre. À la récré suivante, Alex t\'évite.',{e:0}]],end:1},
 pardon:{s:[
  ['mv','Pardon. J\'ai compris.'],
  ['xv','Merci. Mais le premier non suffisait.',{e:'a-serieux'}]],go:'soir'},
 ok:{s:[
  ['mv','OK. Ça pique un peu. Mais merci de me le dire.'],
  ['xv','Merci à toi de pas le prendre mal.',{e:'a-sourire'}]],go:'soir'},
 soir:{s:[
  ['n','Le soir. Tu as mis la chanson la plus triste que tu connais. Deux fois.',{bg:'chambre',e:0}],
  ['i','alors, ta journée ?'],
  ['m','j\'ai dit à Alex ce que je ressens. c\'est non'],
  ['i','aïe. je suis là 💜'],
  ['i','tu veux en parler, ou tu veux une vidéo de loutre ?']],
  ch:[['« En parler. »','parler','lecture'],['« Loutre. »','loutre']]},
 parler:{s:[
  ['m','en parler. j\'ai le ventre en boule'],
  ['i','normal. t\'as osé, et ça fait mal'],
  ['i','je t\'appelle ?'],
  ['n','Vous parlez une heure. Tu pleures un peu. Tu ris un peu, aussi.']],end:2},
 loutre:{s:[
  ['m','loutre'],
  ['n','Elle dort sur le dos en tenant la patte d\'une autre loutre. Tu regardes ça quatre fois.'],
  ['i','et lundi, j\'apporte des gâteaux']],end:2},
 simple:{s:[
  ['m','garde-le, c\'est un capuchon très rare 😎'],
  ['A','ah mince, je l\'ai déjà revendu'],
  ['n','Vous vous écrivez jusqu\'à 21 h. De capuchons, de chats, et du prof de maths.']],
  ch:[['Dire bonne nuit, et garder ça pour moi','nuit'],['Proposer une crêpe au port, mercredi','crepe','lecture']]},
 nuit:{s:[
  ['m','bonne nuit 🌙'],
  ['A','bonne nuit. à demain'],
  ['n','Tu ne lui as rien dit. Rien ne t\'y oblige. Ce soir, ça te va comme ça.']],end:3},
 crepe:{s:[
  ['m','ça te dit une crêpe au port mercredi ?'],
  ['n','Trois petits points. Ils s\'arrêtent. Ils reviennent.'],
  ['A','ok ! mais je prends celle au chocolat'],
  ['n','Mercredi, 16 h. Le port. Alex a du chocolat sur le nez. Tu hésites à le dire.',{bg:'port',e:'a-sourire'}],
  ['xv','J\'aime bien être avec toi. Je sais pas encore si c\'est de l\'amitié, ou plus.',{e:'a-gene'}],
  ['mv','Moi non plus, je sais pas trop.'],
  ['xv','On peut aller doucement ?'],
  ['mv','Doucement, ça me va. Et t\'as du chocolat sur le nez.',{e:'a-sourire'}]],end:3}
};
const FINS7={
 1:{t:'Trop vite, trop fort',e:'a-serieux',x:'Tu avais envie que ça avance, et ça se comprend. Mais pour Alex, ça a fait beaucoup d\'un coup. Ça ne fait pas de toi une mauvaise personne. Tu peux t\'excuser une fois, puis laisser de l\'air.',k:'Un silence ou un non, ça se respecte. Insister met la pression. Et dire oui sous la pression, ce n\'est pas un vrai oui.',d:'Cette semaine, quand quelqu\'un ne répond pas ou dit non, arrête-toi là. Et regarde ce que ça te fait.'},
 2:{t:'Ça pique',e:'sourire',x:'Tu as osé le dire, et tu as entendu le non. Les deux demandent du courage, et le dire n\'était pas une erreur. Ça fait mal, et ça va passer petit à petit. Pas forcément ce soir.',k:'Un non parle de ce que l\'autre ressent. Il ne dit pas ce que tu vaux.',d:'Pense à la personne que tu appellerais un jour où ça pique. Et dis-lui, juste comme ça, que c\'est elle.'},
 3:{t:'Doucement',e:'a-sourire',fond:'port',x:'Personne ne sait encore ce que ça va devenir, et c\'est OK. Vous vous parlez, vous riez, et chacun peut aller à son rythme.',k:'Il n\'y a pas d\'heure pour dire ce qu\'on ressent, ni d\'obligation. Le bon rythme, c\'est celui qui convient aux deux.',d:'Cette semaine, envoie un message simple à quelqu\'un de ton âge que tu connais en vrai, et que tu aimes bien. En amitié, ça compte aussi.'},
 4:{t:'Tout le monde sait',e:'a-gene',fond:'cantine-midi',x:'Tu voulais de l\'aide, et ça se comprend. Mais c\'est allé trop vite, pour Alex et pour toi. Les moqueries, ce n\'est pas ta faute.',k:'Qui te plaît, c\'est à toi de le dire : à qui tu veux, quand tu veux. Et pareil pour les autres : le crush de quelqu\'un, ça ne se raconte pas.',d:'Si un secret t\'a été confié, garde-le, sauf si la personne est en danger. Et si les moqueries continuent, parles-en à un adulte de confiance.'}
};
const REEL7='On peut avoir un crush sur une fille, sur un garçon, sur les deux, sur personne, ou ne pas savoir : tout ça est normal. Quelqu\'un qui tient à toi ne te met pas la pression. Tu peux dire non à un bisou, à une photo, à un rendez-vous, même si tu avais dit oui avant, et sans donner de raison. Si quelqu\'un insiste, te demande des photos ou te demande de garder vos messages secrets, surtout si la personne est plus âgée, ce n\'est pas ta faute : parles-en à un adulte, ou touche « Aide », en haut. Et si un chagrin prend toute la place pendant des jours, parles-en aussi.';
GENS.A=['Alex','#ff9dcb'];
EPS.plafond.apres='alex';
EPS.alex={num:7,n:'Alex',d:'Un stylo, un sourire. Et onze relectures.',c:'#ff8fb0',ep:EP7,fins:FINS7,reel:REEL7,fo:'alex:',nom:'Inès',per:['neutre','blesse','sourire','a-sourire','a-gene','a-serieux'],img:'alex',pos:'50% 18%',alt:'',leg:'',fond:'ville-soir',deb:['chambre',0],rej:['A','oups j\'ai gardé ton capuchon 😅'],apres:'vu'};
