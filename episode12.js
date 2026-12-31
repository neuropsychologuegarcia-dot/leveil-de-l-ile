/* ===== Saison 2 (lycée), épisode 12 : La soirée ===== */
const EP12={
 a:{s:[
  ['n','Samedi, 21 h 30. Fête chez Lou. Cinquante personnes, dix chaises.',{bg:'soiree',e:0}],
  ['iv','T\'es là ! J\'ai sauvé des chips.',{e:'sourire'}],
  ['n','Quelqu\'un te met un gobelet dans la main. « Allez, juste un ! »',{e:0}],
  ['n','Ça sent fort. Tu n\'en as pas très envie. Mais tout le monde regarde, enfin, tu crois.']],
  feel:[{q:'Qu\'est-ce que ça te fait ?',w:'lecture',o:[['L\'envie de faire comme eux','Normal. Le besoin de faire partie du groupe est très fort, à tout âge. Encore plus au tien.'],
    ['Le malaise','Ton corps dit « pas trop envie » avant que tu aies trouvé les mots. Il a le droit d\'être écouté.'],
    ['La peur de casser l\'ambiance','Une ambiance qui tient à un gobelet n\'est pas très solide.'],
    ['La curiosité','Ça existe aussi. On peut être curieux d\'un truc, et choisir de ne pas le faire là, comme ça.'],
    ['Rien, je gère','Peut-être. C\'est aussi ce que se disent beaucoup de gens au premier verre.']]},
   {q:'Et tu te dis quoi ?',w:'recul',o:[['« Si je refuse, je plombe tout. »','En général, on insiste deux fois, puis on passe à autre chose. Les gens sont surtout occupés d\'eux-mêmes.'],
    ['« Tout le monde boit. »','Regarde mieux. Il y en a toujours qui ont du jus, du soda, ou rien. Ils ne le crient pas.'],
    ['« Un seul, ça ne change rien. »','Le piège, c\'est que le premier rend le deuxième plus facile à accepter.']]}],
  ch:[['Boire, pour qu\'on me laisse tranquille','boire'],['« Non merci. »','non','maitrise'],['Le prendre, et me balader avec','garder']]},
 boire:{s:[
  ['n','Ça brûle un peu. On t\'applaudit. Trois minutes plus tard, un autre gobelet arrive.'],
  ['iv','Hé. Rien t\'oblige à suivre, tu sais.',{e:'neutre'}]],
  ch:[['Suivre le rythme','suivre'],['Passer au jus de pomme','jus','maitrise']]},
 suivre:{s:[
  ['n','La musique devient trop forte, et le sol un peu mou. Tu ris, mais tu ne sais plus à quoi.',{e:0}],
  ['n','Tu montes chercher ton manteau, pour prendre l\'air.']],
  go:'tom'},
 jus:{s:[
  ['n','Même couleur, même gobelet. Personne ne voit la différence.',{e:0}],
  ['sv','Bienvenue au club. Moi, je dis que je conduis. J\'ai pas le permis.',{e:'s-sourire'}]],
  go:'tom'},
 non:{s:[
  ['mv','Non merci.'],
  ['n','« Allez, quoi ! » Tu redis : non merci. Et c\'est tout. On passe à quelqu\'un d\'autre.'],
  ['sv','Respect. Moi, je dis que je conduis. J\'ai pas le permis.',{e:'s-sourire'}]],
  go:'tom'},
 garder:{s:[
  ['n','Tu te promènes avec, sans y toucher. Personne ne vérifie. Absolument personne.'],
  ['n','Une plante te regarde. Tu lui laisses le gobelet.']],
  go:'tom'},
 tom:{s:[
  ['n','Minuit. Dans la chambre des manteaux, Tom est par terre, contre le lit. Il a beaucoup bu. Il a vomi.',{bg:'chambreN',e:0}],
  ['mv','Tom ? Tu m\'entends ?'],
  ['n','Il grogne, à peine. Sa main est froide.'],
  ['n','Quelqu\'un passe la tête : « Laisse, il cuve. Faut juste qu\'il dorme. »']],
  ch:[['Le laisser dormir','laisser'],['Appeler Inès et Sami, sans le quitter','aide'],['Appeler le 15, tout de suite','appel','maitrise']]},
 laisser:{s:[
  ['n','Tu redescends. La musique reprend. Toi, tu penses à sa main froide.',{bg:'soiree',e:0}],
  ['sv','T\'as une drôle de tête. Il se passe quoi ?',{e:'s-mefiant'}]],
  ch:[['« Rien, ça va. »','rien'],['« C\'est Tom. Il répond presque plus. »','aide','lecture']]},
 rien:{s:[
  ['mv','Rien, ça va.'],
  ['n','Vingt minutes plus tard, Inès monte chercher son écharpe. Elle crie ton prénom.',{e:0}],
  ['n','Les secours arrivent. Tom part avec eux. Il va s\'en sortir.'],
  ['n','Le lendemain, tu refais la scène en boucle. Tu aimerais en parler à quelqu\'un.',{bg:'chambre',e:0}]],
  end:1},
 aide:{s:[
  ['n','Une minute plus tard, vous êtes trois autour de Tom.',{bg:'chambreN',e:0}],
  ['sv','Faut pas qu\'il reste comme ça. On le met sur le côté.',{e:'s-mefiant'}],
  ['n','« Et si les parents de Lou l\'apprennent ? » dit quelqu\'un.',{e:0}],
  ['iv','Tant pis. J\'appelle le 15.',{e:'neutre'}]],
  go:'secours'},
 appel:{s:[
  ['n','Ta voix tremble un peu. Celle du téléphone, non. Elle demande l\'adresse, s\'il respire, s\'il répond.'],
  ['n','Elle te dit de l\'allonger sur le côté, de le couvrir, et de ne pas le laisser.'],
  ['n','Inès et Sami arrivent en courant.']],
  go:'secours'},
 secours:{s:[
  ['n','Tu restes à côté de lui. Tu lui parles, même sans réponse. Douze minutes. On dirait une heure.',{e:0}],
  ['n','Les secours entrent. « Vous avez bien fait d\'appeler. »']],
  ch:[['Rentrer, et ne rien dire','seul'],['Appeler Maman','maman','maitrise']]},
 seul:{s:[
  ['n','Le père de Lou te ramène. Dans la voiture, personne ne parle.'],
  ['n','3 h du matin. Tes mains tremblent encore. Tu fixes le plafond.']],
  end:2},
 maman:{s:[
  ['mv','C\'est moi. Moi, ça va. Tu peux venir me chercher ?'],
  ['av','J\'arrive.'],
  ['n','Sur la route, tu racontes tout. Tom, les gobelets, la peur.'],
  ['av','Merci de m\'avoir appelée. L\'alcool, on en parlera. Demain. Avec des tartines.',{bg:'cuisine',e:'m-sourire'}],
  ['n','Lundi, un message de Tom. Un seul mot : « merci ».',{bg:'chambre',e:0}]],
  end:3}
};
const FINS12={
 1:{t:'Vingt minutes',e:'s-mefiant',fond:'nuit',x:'Tu avais vu que ça n\'allait pas. Et quelqu\'un t\'a dit que ce n\'était rien. On peut toutes et tous hésiter, dans ces moments-là. La prochaine fois, fais confiance à ce que tu as vu.',k:'Quelqu\'un qui a bu et qui répond à peine, ce n\'est pas quelqu\'un qui dort. On appelle le 15 ou le 112, on l\'allonge sur le côté s\'il respire normalement, et on reste.',d:'Enregistre le 15, le 112 et le 114 (par SMS) dans ton téléphone. Deux minutes, et c\'est fait.'},
 2:{t:'Douze minutes',e:'s-sourire',fond:'nuit',x:'Tu étais là quand il fallait. Mais après une nuit pareille, le corps met du temps à redescendre. Ce n\'est pas à toi de garder ça sans en parler.',k:'Après un gros coup de peur, trembler ou mal dormir, c\'est courant. En parler aide souvent.',d:'Raconte un moment qui t\'a fait peur à quelqu\'un de sûr. Même vieux. Même en deux phrases.'},
 3:{t:'Quelqu\'un à appeler',e:'m-sourire',fond:'cuisine',x:'Tu as fait deux choses difficiles dans la même nuit : chercher de l\'aide pour quelqu\'un, et en demander pour toi.',k:'Un parent préfère presque toujours un appel à minuit à une mauvaise nouvelle le matin.',d:'Avec un adulte, choisis une phrase code, comme « j\'ai mal au ventre ». Elle veut dire : viens me chercher, on parlera demain.'}
};
EPS.soiree={num:12,s:2,n:'La soirée',d:'« Allez, juste un ! »',c:'#ff8fc4',ep:EP12,fins:FINS12,reel:[['Quelqu\'un ne va pas bien','Il répond à peine, il a froid ? Appelle le 15 ou le 112 tout de suite, mets le haut-parleur, et fais ce qu\'on te dit. S\'il respire normalement, allonge-le sur le côté, couvre-le, et reste avec lui. S\'il respire bizarrement, ou plus du tout, dis-le en premier au téléphone. Si tu ne peux pas parler : SMS au 114. Appeler, ce n\'est pas balancer.'],
 ['Boire ou pas','Tu as le droit de dire non sans donner de raison. Et on ne monte jamais avec quelqu\'un qui a bu, même un peu.'],
 ['Quelqu\'un a touché ton corps sans ton accord','Que tu aies bu ou non, ce n\'est jamais ta faute. Parles-en vite à un adulte ou à un médecin, si possible dès le lendemain : certains soins marchent mieux tôt. Tu peux aussi appeler le 119, jour et nuit. En danger : 17 ou 112.'],
 ['Si c\'est souvent','Boire ou fumer pour tenir, ça arrive, et on peut t\'aider sans te juger. Les Consultations jeunes consommateurs sont gratuites et confidentielles. Pour en trouver une : 0 800 23 13 13, tous les jours de 8 h à 2 h.']],fo:'soiree:',nom:'Inès',per:['neutre','sourire','blesse','s-sourire','s-mefiant','m-ecoute','m-sourire','m-ferme'],img:'soiree',pos:'50% 45%',alt:'',leg:'',fond:'chambre-soir',deb:['soiree',0],apres:'controle'};
