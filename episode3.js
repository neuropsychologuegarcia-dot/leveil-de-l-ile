/* ===== Épisode 3 : Dernière manche ===== iv = Maman · i = Yanis, en message */
const EP3={
 a:{s:[
  ['n','Mardi, 20 h 02. Dernière manche. Il ne reste que toi et un adversaire.',{bg:'salon',e:0}],
  ['iv','À table !'],
  ['mv','J\'arrive !'],
  ['n','20 h 04. Tu n\'arrives pas.'],
  ['iv','Maintenant, s\'il te plaît !'],
  ['n','20 h 06. Tu vises. Tu vas gagner. L\'écran se fige.'],
  ['Y','t\'es où ????'],['Y','on allait GAGNER'],
  ['iv','J\'ai coupé le wifi.',{e:'m-ferme'}]],
  feel:[
   {q:'Où est-ce que ça monte ?',w:'lecture',o:[
    ['Dans les mâchoires','Les dents se serrent toutes seules. C\'est souvent un des premiers signes, avant même de penser « ça m\'énerve ».'],
    ['Dans les poings','Ton corps se prépare à se battre, même quand il n\'y a pas de danger.'],
    ['Dans le visage, ça chauffe','Le cœur accélère, le sang circule plus vite. La colère est déjà bien partie.'],
    ['Dans la gorge','Ça serre, comme si les mots allaient sortir d\'un coup.'],
    ['Je sens rien de spécial','Ça arrive. On repère souvent ces signes après coup. La prochaine fois, regarde tes mains ou ta mâchoire.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Elle a fait exprès de tout gâcher. »','Ce que tu sais : elle a coupé le wifi. Est-ce qu\'elle savait que tu allais gagner ? Ça, tu peux lui demander.'],
    ['« C\'est trop injuste. »','Tu as le droit de trouver ça injuste, et ça peut se dire. Ça passera mieux quand la colère aura baissé.'],
    ['« De toute façon, elle comprend rien. »','« Rien », c\'est beaucoup. Elle ne sait peut-être pas qu\'une partie en ligne ne se met pas en pause.']]}],
  ch:[['Hurler','crier'],['Taper dans un coussin pour évacuer','taper'],['Sortir deux minutes','sortir','maitrise']]},
 crier:{s:[
  ['mv','T\'AS TOUT GÂCHÉ !!!'],
  ['iv','Tu ne me parles pas comme ça. Pas de console demain.',{e:'m-ferme'}]],
  ch:[['Claquer la porte de ma chambre','porte'],['Sortir deux minutes','sortirC','maitrise']]},
 taper:{s:[
  ['n','Tu tapes. Fort. Le coussin perd des plumes. Ton cœur bat encore plus vite.',{e:0}],
  ['n','Cinq minutes après, tu as toujours la rage. Se défouler réveille le corps, alors qu\'il a besoin de ralentir.']],
  ch:[['Y aller tout de suite, avec la rage','crier'],['Sortir et souffler','sortir','maitrise']]},
 sortir:{s:[
  ['mv','J\'ai besoin de deux minutes. Je descends juste en bas.'],
  ['iv','D\'accord. Deux minutes, et tu restes devant.',{e:'m-ferme'}],
  ['n','L\'arrêt de bus, en bas de chez toi. Tu t\'assois. Tu inspires. Tu souffles longtemps, comme dans une paille.',{bg:'arret',e:0}],
  ['n','Petit à petit, ta colère descend. Elle était à 9 sur 10. Elle est à 5. Parfois, il faut plus longtemps. Mais à 5, on trouve ses mots.']],
  ch:[['« Pardon pour le retard. J\'arrive. »','pardon'],['« C\'était la dernière manche. On peut s\'arranger pour les prochaines fois ? »','accord','lecture']]},
 sortirC:{s:[
  ['mv','J\'ai besoin de deux minutes. Je descends juste en bas.'],
  ['iv','D\'accord. Deux minutes, et tu restes devant.',{e:'m-ferme'}],
  ['n','L\'arrêt de bus, en bas de chez toi. Tu t\'assois. Tu inspires. Tu souffles longtemps, comme dans une paille.',{bg:'arret',e:0}],
  ['n','Petit à petit, ta colère descend. Elle était à 9 sur 10. Elle est à 5. Parfois, il faut plus longtemps. Mais à 5, on trouve ses mots.']],
  ch:[['« Pardon d\'avoir crié. J\'arrive. »','pardonC'],['« Pardon d\'avoir crié. On peut en parler ? »','accordC','lecture']]},
 pardon:{s:[
  ['mv','Pardon pour le retard. J\'arrive.',{bg:'cuisine',e:'m-ferme'}],
  ['iv','Merci. Viens, ça refroidit.',{e:'m-sourire'}],
  ['n','Le repas se passe bien. Personne ne reparle de la partie.']],end:2},
 pardonC:{s:[
  ['mv','Pardon d\'avoir crié. J\'arrive.',{bg:'cuisine',e:'m-ferme'}],
  ['iv','Merci de le dire. Viens, ça refroidit.',{e:'m-ecoute'}],
  ['n','Le repas se passe bien. Personne ne reparle de la partie, ni de la console.']],end:2},
 accordC:{s:[
  ['mv','Pardon d\'avoir crié. On peut en parler ?',{bg:'cuisine',e:'m-ferme'}],
  ['iv','Merci de le dire. Pour demain, je ne change pas d\'avis. Mais je t\'écoute.',{e:'m-ecoute'}],
  ['mv','C\'était la dernière manche. Ça m\'a mis la rage.']],go:'suite'},
 accord:{s:[
  ['mv','C\'était la dernière manche. Ça m\'a mis la rage. On peut s\'arranger pour les prochaines fois ?',{bg:'cuisine',e:'m-ferme'}]],go:'suite'},
 suite:{s:[
  ['iv','J\'ai appelé deux fois.',{e:'m-ferme'}],
  ['mv','Je sais. Mais une partie en ligne, ça se met pas en pause.'],
  ['iv','Ah. Ça, je ne savais pas. J\'aurais dû te prévenir avant de couper.',{e:'m-ecoute'}],
  ['iv','OK. Quand j\'appelle, tu me dis combien de minutes il te reste. Et tu viens à la fin de la manche.'],
  ['mv','Ça marche.'],
  ['iv','Et les pâtes froides, c\'est pour toi.',{e:'m-sourire'}]],end:3},
 porte:{s:[
  ['n','BAM. Même le chat a sursauté.',{bg:'chambreN',e:0}],
  ['n','21 h. On frappe tout doucement.'],
  ['iv','Ton assiette est au chaud. On en reparle quand tu veux.',{e:'m-ecoute'}]],end:1}
};
const FINS3={
 1:{t:'La porte claquée',e:'m-ecoute',x:'Ta colère avait une raison. Mais ce soir, on a surtout entendu le cri et la porte. Ce que tu voulais dire, que tu étais à deux doigts de gagner, personne ne l\'a entendu.',k:'Après une dispute, on peut revenir en parler une heure après, ou le lendemain. S\'excuser d\'avoir crié, ça ne veut pas dire que l\'autre avait raison sur tout.',d:'Après la prochaine dispute, reviens dire une seule phrase. Par exemple : « Tout à l\'heure, j\'avais la rage. »'},
 2:{t:'Le calme revient',e:'m-sourire',fond:'cuisine',x:'Tu as réussi à redescendre, et c\'est le plus dur. Il reste à parler du problème, pour que ça ne recommence pas.',k:'Une fois le calme revenu, on peut enfin parler du problème.',d:'Cette semaine, choisis un moment tranquille pour reparler d\'un truc qui coince. Pas pendant la dispute.'},
 3:{t:'Un accord',e:'m-sourire',fond:'cuisine',x:'Tu n\'as pas gagné la partie. Tu as gagné une règle claire pour les prochaines. Elle marchera si chacun la respecte : toi, tu viens à la fin de la manche ; elle, elle te laisse la finir.',k:'Quand tu es en colère, attends que ça redescende, et parle ensuite. Dans l\'autre sens, ça marche rarement.',d:'Cette semaine, propose une règle à la maison sur un truc qui revient tout le temps : écrans, sorties, rangement…'}
};
const REEL3='Dans la vraie vie, un parent ne dit pas toujours oui, et ça peut prendre plusieurs essais. Si tes colères débordent souvent, ça se travaille, et on peut t\'aider. Si quelqu\'un te fait du mal chez toi, ou si tu as peur de sa réaction, ce n\'est pas ta faute et ce n\'est pas à toi d\'arranger ça : ne tente pas ces défis, touche « Aide », en haut. Pareil si tu as peur de faire du mal.';
GENS.Y=['Yanis','#ffd987'];
EPS.groupe.apres='partie';
EPS.partie={num:3,n:'Dernière manche',d:'Tu allais gagner. Et là, plus de wifi.',c:'#ff9dcb',ep:EP3,fins:FINS3,reel:REEL3,fo:'partie:',nom:'Maman',per:['m-ferme','m-ecoute','m-sourire'],img:'salon',pos:'0 62%',fond:'salon',deb:['salon','m-ferme'],apres:'vu'};
