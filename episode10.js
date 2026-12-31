/* ===== Épisode 10 : De l'autre côté ===== le soir de l'épisode 3, vu par Maman. On joue Maman : av = ce que dit Maman · iv = l'ado (jamais il ou elle) · n = « tu », donc Maman */
const Q10='Tu es Maman. Tu fais quoi ?';
const EP10={
 a:{s:[
  ['n','Dans « Dernière manche », Maman coupe le wifi en pleine partie. Voici le même soir. Mais cette fois, Maman, c\'est toi.',{bg:'salon',e:0}],
  ['n','Mardi, 18 h 50. L\'arrêt de bus. Ta journée a été longue. Au travail, on t\'a encore ajouté un dossier pour demain.',{bg:'arret',e:0}],
  ['n','20 h 02. Les pâtes sont prêtes. C\'est le premier moment de la journée où vous allez vous voir.',{bg:'cuisine',e:'m-sourire'}],
  ['av','À table !'],
  ['iv','J\'arrive !'],
  ['n','20 h 04. Personne.',{e:'m-ecoute'}],
  ['av','Maintenant, s\'il te plaît !'],
  ['n','20 h 06. Les pâtes refroidissent. Dans le salon, ça tire, ça explose, ça rigole.',{e:'m-ferme'}]],
  feel:[
   {q:'Dans la tête de Maman, il y a quoi ?',w:'lecture',o:[
    ['De la fatigue','Quand on est à bout, un petit truc paraît énorme. Ça marche pareil pour les adultes.'],
    ['De la colère','Elle a appelé deux fois. Sous la colère, il y a peut-être autre chose, qu\'on voit moins.'],
    ['De la tristesse','Peut-être. Elle avait envie d\'un moment tranquille à table. Elle aurait pu le dire.'],
    ['Du stress','Le dossier pour demain est toujours dans son sac. Personne ne le sait.'],
    ['Aucune idée','C\'est honnête. On ne peut pas lire dans la tête de quelqu\'un. On peut juste demander.']]},
   {q:'Et Maman, elle se raconte quoi ?',w:'recul',o:[
    ['« C\'est fait exprès pour m\'énerver. »','Elle aussi, elle imagine le pire. Elle ne sait pas que c\'est la dernière manche.'],
    ['« Personne ne m\'écoute, ici. »','« Personne », c\'est beaucoup. Ce qu\'elle sait : elle a appelé, et elle attend depuis quatre minutes.'],
    ['« Une partie, ça se met en pause. »','Elle en est sûre. Et elle se trompe. Personne ne lui a expliqué.']]}],
  q:Q10,ch:[['Couper le wifi','coupe'],['Crier plus fort','crier'],['Aller voir, et demander combien de temps il reste','voir','maitrise']]},
 crier:{s:[
  ['av','J\'AI DIT MAINTENANT !',{e:'m-ferme'}],
  ['iv','DEUX MINUTES !!!'],
  ['n','Ça crie des deux côtés, chacun dans une pièce. Et personne ne sait ce qui se passe pour l\'autre.']],
  q:Q10,ch:[['Couper le wifi','coupe'],['Souffler, et aller voir','voir','maitrise']]},
 coupe:{s:[
  ['n','Clic. Les explosions s\'arrêtent.',{e:'m-ferme'}],
  ['iv','T\'AS TOUT GÂCHÉ !!!'],
  ['n','BAM. La porte de la chambre. Même le chat a sursauté.'],
  ['n','Il reste deux assiettes, et toi. Tu as très envie de crier. Et un peu envie de pleurer.',{e:'m-ecoute'}]],
  q:Q10,ch:[['Crier à travers la porte','porte'],['Attendre que ça redescende','attend','maitrise']]},
 porte:{s:[
  ['av','Si c\'est comme ça, plus de console pendant un mois !',{bg:'salon',e:'m-ferme'}],
  ['n','C\'est sorti plus fort que prévu. Un mois, tu n\'y crois pas toi-même. Derrière la porte, la musique monte.'],
  ['n','23 h. Tu ne dors pas. Tu refais la scène dans ta tête. Dix fois.',{bg:'salonN',e:'m-ecoute'}]],
  q:Q10,ch:[['Éteindre, et ne plus y penser','nuit'],['Glisser un mot sous la porte','mot','lecture']]},
 nuit:{s:[
  ['n','Le matin, vous vous croisez dans la cuisine. « Salut. » « Salut. » Chacun regarde son bol.',{bg:'cuisine',e:'m-ferme'}]],end:1},
 mot:{s:[
  ['n','Tu écris : « J\'ai crié, et un mois, c\'était n\'importe quoi. On en parle demain ? Maman. »'],
  ['n','Le matin, le mot est revenu sur la table de la cuisine. Quelqu\'un a ajouté : « ok. moi aussi j\'ai crié ».',{bg:'cuisine',e:'m-sourire'}],
  ['n','Rien n\'est réglé. Mais ce soir, vous allez pouvoir en parler.']],end:2},
 attend:{s:[
  ['n','Tu ranges trois trucs. Tu souffles. Tu mets l\'assiette au chaud.',{e:'m-ferme'}],
  ['n','21 h. Tu frappes tout doucement. Pas de réponse. Puis : « … Quoi ? »',{bg:'salonN',e:'m-ecoute'}],
  ['av','Ton assiette est au chaud. On en reparle quand tu veux.'],
  ['n','La porte s\'ouvre. Tu ne vois que son dos.',{bg:'chambreS',e:0}],
  ['iv','C\'était la dernière manche. J\'allais gagner.']],
  q:'Tu es Maman. Tu dis quoi ?',ch:[['« C\'est qu\'un jeu ! »','jeu'],['« Je n\'avais pas compris. J\'aurais dû te prévenir avant de couper. »','pardon','lecture']]},
 jeu:{s:[
  ['av','C\'est qu\'un jeu !'],
  ['n','Tu voulais dire : ce n\'est pas grave, ça va passer. Mais ce n\'est pas ce qui a été entendu.'],
  ['iv','Laisse tomber.'],
  ['av','Attends. Je l\'ai mal dit. Mange, et demain, tu m\'expliques ?'],
  ['iv','… OK.']],end:2},
 pardon:{s:[
  ['av','Je n\'avais pas compris. J\'aurais dû te prévenir avant de couper.'],
  ['iv','Et moi, j\'aurais pas dû crier.'],
  ['av','Quand j\'appelle, j\'aimerais que tu répondes combien de temps il te reste. Et que tu viennes après.'],
  ['iv','Et toi, tu coupes plus d\'un coup.'],
  ['av','Promis. Allez, viens. J\'ai remis du fromage.']],go:'table'},
 voir:{s:[
  ['av','Il te reste combien de temps ?',{bg:'salon',e:'m-ecoute'}],
  ['iv','Une manche ! La dernière ! Ça se met pas en pause !'],
  ['av','Ah bon ? Je ne savais pas. OK. Tu finis, et tu viens tout de suite après.'],
  ['n','Cinq minutes. Avec le ventre vide, c\'est long.'],
  ['iv','J\'AI GAGNÉ !']],go:'table'},
 table:{s:[
  ['n','À table. Tu as droit au récit de la partie. Tu n\'as pas tout compris, mais tu aimes bien l\'écouter.',{bg:'cuisine',e:'m-sourire'}],
  ['iv','Et toi, ta journée ?'],
  ['n','Tu ne t\'attendais pas à la question.',{e:'m-ecoute'}]],
  q:'Tu es Maman. Tu dis quoi ?',ch:[['« Oui oui, ça va. »','ouioui'],['« Longue. J\'ai la tête pleine. Mais ce n\'est pas à cause de toi. »','vrai','lecture']]},
 ouioui:{s:[
  ['av','Oui oui, ça va.'],
  ['iv','Mouais. Moi aussi, je dis ça, des fois.'],
  ['n','Vous vous regardez. Vous n\'y croyez pas, ni toi ni l\'autre. Et ça vous fait sourire.',{e:'m-sourire'}]],end:2},
 vrai:{s:[
  ['av','Longue. J\'ai la tête pleine. Mais ce n\'est pas à cause de toi.'],
  ['iv','Je peux faire un truc ?'],
  ['av','Mon travail, c\'est à moi de m\'en occuper. Mais la vaisselle, je veux bien qu\'on la fasse à deux.',{e:'m-sourire'}],
  ['iv','Ah. Je pensais à un truc sans éponge.'],
  ['n','Et là, fou rire.']],end:3}
};
/* si Maman a crié la première, elle s'excuse aussi d'avoir crié */
EP10.crier.ch[0][1]='coupeC';
EP10.coupeC={...EP10.coupe,ch:[EP10.coupe.ch[0],['Attendre que ça redescende','attendC','maitrise']]};
EP10.attendC={...EP10.attend,ch:[EP10.attend.ch[0],[EP10.attend.ch[1][0],'pardonC','lecture']]};
EP10.pardonC={...EP10.pardon,s:[...EP10.pardon.s.slice(0,2),['av','Moi non plus. Et j\'ai commencé.'],...EP10.pardon.s.slice(2)]};
const FINS10={
 1:{t:'Chacun son bol',e:'m-ferme',fond:'cuisine',x:'Maman n\'a pas dormi non plus. Elle regrette d\'avoir crié, mais elle ne l\'a pas dit. De l\'autre côté de la porte, ça, personne ne pouvait le deviner. Ce serait à elle, l\'adulte, de revenir en parler.',k:'Comprendre pourquoi quelqu\'un a crié, ça ne veut pas dire que c\'était bien de crier.',d:'Cette semaine, pense à une petite dispute, et trouve une chose que l\'autre ne savait pas.'},
 2:{t:'Un premier pas',e:'m-ecoute',fond:'cuisine',x:'Tout n\'a pas été dit. Mais quelqu\'un a fait un pas, même maladroit, et ça compte.',k:'Les adultes aussi ont du mal à dire ce qui ne va pas. Tu n\'as pas à tout deviner, et ce n\'est pas à toi de régler ça.',d:'Cette semaine, demande à un adulte de chez toi : « Et toi, ta journée ? » Juste pour voir.'},
 3:{t:'Des deux côtés',e:'m-sourire',fond:'cuisine',x:'Maman a dit que sa journée était dure, et que ce n\'était pas ta faute. Et l\'ado qui jouait dans le salon, c\'était toi. Maintenant, tu connais les deux côtés de la porte.',k:'Tu peux comprendre ton parent, et ne pas être d\'accord avec lui. Les deux vont ensemble.',d:'Cette semaine, explique à un adulte un truc de ta vie qu\'il ne connaît pas : un jeu, une appli, une expression. Il ne peut pas le deviner.'}
};
const REEL10='Dans la vraie vie, les parents font souvent ce qu\'ils peuvent, et ils se trompent aussi. S\'excuser, ça vaut pour eux comme pour toi. La fatigue peut expliquer un cri. Elle n\'excuse jamais la violence. Si un adulte te frappe, t\'insulte, te rabaisse ou te fait peur, ce n\'est pas ta faute, et ce n\'est pas à toi de le comprendre ni de l\'aider. Dans ce cas, laisse tomber les défis, et parles-en à un adulte de confiance, ou appelle le 119 : c\'est gratuit, jour et nuit. Si c\'est urgent, le 17 ou le 112.';
EPS.filtre.apres='porte';
EPS.porte={num:10,n:'De l\'autre côté',d:'Le soir du wifi coupé. Mais cette fois, tu joues Maman.',c:'#ffc46b',ep:EP10,fins:FINS10,reel:REEL10,fo:'porte:',nom:'Ton ado',per:['m-ferme','m-ecoute','m-sourire'],img:'porte',pos:'50% 20%',alt:'',leg:'',fond:'cuisine',deb:['cuisine','m-ferme'],apres:'vu'};
