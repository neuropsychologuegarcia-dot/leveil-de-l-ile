/* ===== Épisode 4 : 4 sur 20 ===== iv = Maman · sv = Sami, en face */
const EP4={
 a:{s:[
  ['n','Jeudi, 16 h 55. Le prof de maths a rendu les contrôles juste avant la sonnerie. Dans la cour, tu déplies ta copie.',{bg:'cour',e:0}],
  ['p','Les fractions sont à reprendre.'],
  ['sv','T\'as eu combien ?',{e:'s-mefiant'}],
  ['n','Tu replies la copie, vite. Demain, la note sera en ligne. Maman la verra.']],
  feel:[
   {q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[
    ['La honte','Elle donne envie de se cacher. Elle fait croire que tout le monde te regarde et te juge.'],
    ['Le stress','Le ventre se serre, le cœur accélère. Ton corps se prépare à la suite, alors qu\'elle n\'est pas encore arrivée.'],
    ['La déception','Tu espérais mieux. Ça veut dire que ça compte pour toi, même un peu.'],
    ['La colère','Contre le prof, le contrôle ou toi ? Parfois, la colère arrive en premier et la honte se cache derrière.'],
    ['Rien du tout','Ça arrive. Parfois ça ne touche pas, parfois ça vient plus tard, le soir dans le lit.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Je suis une quiche en maths, c\'est tout. »','Ce que dit la copie : les fractions, ce jeudi-là, ça n\'est pas passé. Elle ne dit pas ce que tu vaux, ni ce que tu sauras faire dans un mois.'],
    ['« Maman va péter un câble. »','Peut-être, peut-être pas : tu ne le sais pas encore. Mais si chez toi, une mauvaise note finit en coups ou en humiliations, ta peur est sérieuse. Touche « Aide », en haut.'],
    ['« Je rate toujours tout. »','« Toujours » et « tout », ce sont les mots préférés de la honte. Cherche un seul truc que tu as réussi cette semaine, même petit.']]}],
  ch:[['« 4. Mais je m\'en fiche. »','mask'],['Cacher la copie et ne rien dire','cache'],['Le dire à Maman ce soir','dire','maitrise']]},
 mask:{s:[
  ['mv','4. Mais je m\'en fiche.'],
  ['sv','Ah.'],
  ['sv','Moi, au dernier, j\'ai eu 5. J\'ai dit pareil.',{e:'s-mal'}],
  ['sv','Si tu veux, je te montre un truc pour les fractions. C\'est pas long.',{e:'s-sourire'}]],
  ch:[['« Non, c\'est bon. »','refus'],['« En vrai, je veux bien. »','aide','lecture']]},
 refus:{s:[
  ['mv','Non, c\'est bon.'],
  ['sv','OK. Tu me dis si tu changes d\'avis.',{e:'s-mefiant'}]],go:'cache'},
 aide:{s:[
  ['mv','En vrai, je veux bien.'],
  ['sv','Imagine une pizza coupée en six. La moitié, ça fait combien de parts ?',{e:'s-sourire'}],
  ['mv','Trois.'],
  ['sv','Et un tiers ?'],
  ['mv','Deux. Donc un demi plus un tiers… cinq parts sur six ?'],
  ['sv','Bah voilà. C\'était la question 2.']],
  ch:[['En parler à Maman ce soir','direA','maitrise'],['Garder la note pour moi','garde']]},
 garde:{s:[
  ['n','Tu rentres. Tu ne parles pas de la note. Mais la copie n\'est pas cachée : elle est dans ton cahier de maths, à la bonne page.',{bg:'chambre',e:0}]],end:2},
 cache:{s:[
  ['n','Tu ranges la copie tout au fond du sac, sous le cahier d\'anglais.',{e:0}],
  ['iv','Ça a été, les maths ?',{bg:'salon',e:'m-ecoute'}],
  ['mv','Ouais, tranquille.'],
  ['n','23 h. Tu refais la scène dans ta tête. Dix fois.',{bg:'chambreN',e:0}],
  ['n','Vendredi soir. Maman pose son téléphone.',{bg:'salon',e:'m-ferme'}],
  ['iv','J\'ai vu le 4 en maths. On peut en parler ?']],
  ch:[['« Lâche-moi ! »','lache'],['« J\'ai rien dit parce que j\'avais honte. »','tard','lecture']]},
 lache:{s:[
  ['mv','Lâche-moi !'],
  ['iv','Hier, tu m\'as dit que ça allait. J\'aimerais comprendre.',{e:'m-ferme'}]],
  ch:[['Partir dans ma chambre','porte'],['Souffler, et revenir','revenir','maitrise']]},
 porte:{s:[
  ['n','Tu mets ton casque. Le son à fond. La copie est toujours au fond du sac.',{bg:'chambre',e:0}]],end:1},
 revenir:{s:[
  ['n','Tu vas boire un verre d\'eau. Tu souffles longtemps. Tu reviens dix minutes après.',{e:0}],
  ['mv','Tout à l\'heure, j\'ai crié. En fait, j\'avais honte.',{e:'m-ecoute'}]],go:'tard2'},
 tard:{s:[
  ['mv','J\'ai rien dit parce que j\'avais honte.',{e:'m-ecoute'}]],go:'tard2'},
 tard2:{s:[
  ['iv','Ah. D\'accord.',{e:'m-ecoute'}],
  ['iv','La note, ça se rattrape. Et moi, je préfère savoir, même quand c\'est raté.'],
  ['iv','Qu\'est-ce qui a coincé ?']],
  ch:[['« J\'ai rien compris aux fractions. »','frac'],['« J\'ai pas révisé. »','rev']]},
 dire:{s:[
  ['n','Le soir. Ça fait cinq minutes que tu ouvres le frigo pour rien.',{bg:'cuisine',e:0}],
  ['mv','J\'ai eu 4 en maths. J\'ai trop honte.',{e:'m-ecoute'}],
  ['iv','Aïe.',{e:'m-ferme'}],
  ['iv','Bon. Merci de me l\'avoir dit. C\'était pas facile.',{e:'m-ecoute'}],
  ['iv','Qu\'est-ce qui a coincé ?']],
  ch:[['« J\'ai rien compris aux fractions. »','frac'],['« J\'ai pas révisé. »','rev']]},
 direA:{s:[
  ['n','Le soir. Ça fait cinq minutes que tu ouvres le frigo pour rien.',{bg:'cuisine',e:0}],
  ['mv','J\'ai eu 4 en maths. J\'ai trop honte.',{e:'m-ecoute'}],
  ['iv','Aïe.',{e:'m-ferme'}],
  ['iv','Bon. Merci de me l\'avoir dit. C\'était pas facile.',{e:'m-ecoute'}],
  ['mv','Sami m\'a expliqué un bout. Avec une pizza.'],
  ['iv','Et ça a marché ?'],
  ['mv','Le début, oui. Le reste, je vais demander au prof.'],
  ['iv','Ça me va. Et demain soir, c\'est pizza.',{e:'m-sourire'}]],end:3},
 frac:{s:[
  ['mv','J\'ai rien compris aux fractions.'],
  ['iv','OK. Alors on commence par là. Tu te vois demander au prof de te réexpliquer ? Ou à quelqu\'un de ta classe ?',{e:'m-ecoute'}],
  ['mv','À Sami, peut-être.'],
  ['iv','Bonne idée.',{e:'m-sourire'}]],end:3},
 rev:{s:[
  ['mv','J\'ai pas révisé.'],
  ['iv','Merci de le dire franchement. Il s\'est passé quoi ?',{e:'m-ecoute'}],
  ['mv','Je savais pas par où commencer. Du coup, j\'ai pas commencé.'],
  ['iv','Ça m\'arrive aussi, avec les papiers. On cherche juste le premier exercice, et tu t\'arrêtes après ?'],
  ['mv','Un seul ?'],
  ['iv','Un seul.',{e:'m-sourire'}]],end:3}
};
const FINS4={
 1:{t:'Au fond du sac',e:'m-ferme',x:'Maman a vu la colère, pas la honte. De l\'extérieur, la honte se voit mal. Ce soir, c\'était trop dur d\'en parler. Tu pourras encore le faire demain, avec elle ou avec quelqu\'un d\'autre.',k:'La honte pousse à se cacher. Souvent, elle devient moins lourde quand on la raconte à quelqu\'un de sûr.',d:'Choisis une personne sûre à qui tu pourrais parler d\'un truc qui te fait honte. Tu n\'as rien à lui dire tout de suite.'},
 2:{t:'Un coup de main',e:'s-sourire',fond:'cour',x:'Sami ne s\'est pas moqué : il était passé par là. Dire « en vrai, je veux bien », ça a pris trois secondes. Et tu as déjà compris la question 2. Maman verra la note demain : tu peux encore lui en parler avant.',k:'Demander de l\'aide, ce n\'est pas avouer qu\'on n\'y arrivera jamais. Se faire réexpliquer, ça fait partie d\'apprendre.',d:'Cette semaine, demande à quelqu\'un de t\'expliquer un seul truc que tu n\'as pas compris. Un seul.'},
 3:{t:'C\'est dit',e:'m-sourire',fond:'cuisine',x:'La note n\'a pas bougé. Mais tu ne la portes plus sans aide, et vous savez par où commencer. Le dire tout de suite ou après coup, les deux comptent.',k:'Un 4, ça parle d\'un contrôle, un jour donné. Ça ne dit pas qui tu es.',d:'La prochaine fois qu\'une note fait mal, cherche ce qui a coincé avant de te juger : la leçon, la méthode, la fatigue, le stress ?'}
};
const REEL4='Si on te frappe, si on t\'humilie, ou si tu as peur que ça arrive à cause d\'une note, ce n\'est pas ta faute : touche « Aide », en haut. Pareil si une note te donne envie de disparaître. Aucune note ne vaut ça. Dans la vraie vie, un parent peut aussi réagir moins bien que cette maman, surtout sur le coup. Tu peux passer d\'abord par un autre adulte : un prof, la vie scolaire, l\'infirmerie. Et si tu travailles et que ça coince quand même, ce n\'est pas forcément un manque d\'efforts : on peut chercher pourquoi avec toi.';
EPS.partie.apres='note';
EPS.note={num:4,n:'4 sur 20',d:'Demain, Maman verra la note.',c:'#ffb35c',ep:EP4,fins:FINS4,reel:REEL4,fo:'note:',nom:'Maman',per:['s-mefiant','s-mal','s-sourire','m-ferme','m-ecoute','m-sourire'],img:'copie',pos:'50% 32%',alt:'Une copie de maths, avec un 4 sur 20 entouré en rouge.',leg:'Au stylo rouge',fond:'salon',deb:['cour','s-mefiant'],apres:'vu'};
