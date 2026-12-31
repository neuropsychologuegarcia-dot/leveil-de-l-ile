/* ===== Épisode 8 : L'exposé ===== S / sv = Sami · iv = Maman · pv = le prof (pas dessiné) */
const EP8={
 a:{s:[
  ['n','Mercredi, 21 h. Demain, tu passes à l\'oral. Les volcans. Cinq minutes.',{bg:'chambre',e:0}],
  ['S','t\'as fini ton diapo ?'],
  ['m','oui. mais j\'ai trop peur'],
  ['S','moi j\'ai rêvé que je passais en pyjama'],
  ['n','Rien que d\'y penser, ton corps se met en route.']],
  feel:[
   {q:'Où est-ce que ça se passe ?',w:'lecture',o:[
    ['Dans le ventre','Il se serre, il gargouille, il fait mal parfois. Ce n\'est pas dans ta tête : le stress passe vraiment par le ventre.'],
    ['Le cœur qui cogne','Il envoie plus de sang vers tes muscles et ton cerveau. C\'est désagréable, mais c\'est de l\'énergie.'],
    ['Les mains moites','Très classique. Et de loin, personne ne le voit.'],
    ['La tête vide','Quand le stress monte fort, les mots se cachent. Ils ne sont pas perdus : ils reviennent quand ça redescend.'],
    ['Nulle part, moi ça va','Tant mieux ! Regarde quand même demain matin : ça se réveille parfois au dernier moment.']]},
   {q:'Et ta tête, elle te raconte quoi ?',w:'recul',o:[
    ['« Je vais tout oublier. »','Demain n\'est pas encore arrivé. Et si tu oublies un mot, il y a ta fiche. Elle est là pour ça.'],
    ['« Tout le monde va rire. »','Ça, c\'est ta tête qui l\'imagine. La plupart penseront surtout à leur propre passage.'],
    ['« Si je stresse, c\'est que je vais rater. »','Les deux ne vont pas forcément ensemble. On peut avoir le cœur qui cogne, et y arriver quand même.']]}],
  ch:[['Dire demain que j\'ai mal au ventre','malade'],['Relire jusqu\'à 2 h du matin','nuit'],['Le dire tout haut une fois, puis dormir','repete','maitrise']]},
 malade:{s:[
  ['n','Jeudi, 7 h 20. Ce matin, ton ventre est noué pour de bon.',{bg:'salon',e:'m-ecoute'}],
  ['mv','J\'ai mal au ventre.'],
  ['iv','Tu n\'as pas de fièvre. C\'est l\'exposé ?']],
  ch:[['« Non non. J\'ai juste mal. »','reste'],['« … Oui. »','avoue','lecture']]},
 reste:{s:[
  ['mv','Non non. J\'ai juste mal.'],
  ['n','Tu restes à la maison. À 11 h, le ventre va mieux. Quel soulagement.',{bg:'chambre',e:0}],
  ['S','le prof a dit que tu passes lundi'],
  ['n','Le ventre se renoue. Un peu plus fort qu\'hier.']],end:1},
 avoue:{s:[
  ['mv','… Oui.'],
  ['iv','Merci de me le dire. Et ton ventre ne fait pas semblant : le stress, ça fait mal pour de vrai.'],
  ['iv','Qu\'est-ce qui t\'aiderait ? Garder tes fiches ? Prévenir le prof que tu as le trac ?',{e:'m-sourire'}],
  ['mv','Garder mes fiches.']],go:'couloir'},
 nuit:{s:[
  ['n','2 h. Tu sais tout par cœur. Puis plus rien. Puis tout. Puis plus rien.',{bg:'chambreN'}],
  ['n','Le réveil sonne à 6 h 45. Les mots nagent un peu.']],go:'couloir'},
 repete:{s:[
  ['n','Tu le dis tout haut, devant le chat. Il s\'endort à la deuxième minute.'],
  ['n','Tu butes deux fois. Tu reprends juste ces deux phrases. Puis tu ranges tout, et tu dors.',{bg:'chambreN'}]],go:'couloir'},
 couloir:{s:[
  ['n','Jeudi, 9 h 55. Vous attendez dans le couloir. Ton cœur cogne.',{bg:'couloir',e:'s-mefiant'}],
  ['sv','J\'ai les mains trempées. Touche.'],
  ['mv','Beurk.'],
  ['sv','On passe quand même ?',{e:'s-sourire'}],
  ['n','La sonnerie. Dans cinq minutes, c\'est toi.']],
  ch:[['Me répéter : calme-toi, calme-toi','calme'],['Souffler lentement, et me dire : c\'est mon énergie','energie','maitrise'],['Dire au prof que j\'ai le trac','dire','lecture']]},
 calme:{s:[
  ['n','Calme-toi. Calme-toi. Plus tu te le dis, plus tu surveilles ton cœur. Et il accélère.',{e:0}]],go:'classe'},
 energie:{s:[
  ['n','Tu souffles, longtemps. Le cœur cogne toujours. Tu te dis : OK, il me donne des forces.',{e:0}]],go:'classe'},
 dire:{s:[
  ['mv','Monsieur ? J\'ai vraiment le trac.',{bg:'classe',e:0}],
  ['pv','Merci de me le dire. Garde tes fiches, et regarde Sami si ça t\'aide. On y va ?']],go:'classe'},
 classe:{s:[
  ['n','Le tableau dans le dos. Vingt-six paires d\'yeux.',{bg:'classe',e:0}],
  ['mv','Je vais vous parler des volcans.'],
  ['n','Ta voix tremble sur la première phrase. Un peu moins sur la deuxième.'],
  ['n','Et puis, au milieu : plus rien. Le trou.']],
  ch:[['Foncer jusqu\'à la fin sans respirer','fonce'],['Regarder ma fiche, et reprendre','reprend','maitrise']]},
 fonce:{s:[
  ['n','Toute la fin de l\'exposé, en une minute quinze.'],
  ['pv','Respire ! Tu peux me redire la partie sur la lave ? Elle était intéressante.'],
  ['n','Tu la redis. Plus lentement. Et ça passe.']],end:2},
 reprend:{s:[
  ['n','Trois secondes de silence. Pour toi, c\'est un siècle. Pour les autres, c\'est juste quelqu\'un qui cherche sa phrase.'],
  ['mv','Donc… la lave peut dépasser mille degrés.'],
  ['n','Au fond, quelqu\'un lève la tête, et écoute.'],
  ['pv','Merci. C\'était clair.'],
  ['sv','T\'as vu ? T\'as eu un trou, et t\'as continué.',{e:'s-sourire'}],
  ['n','Après les cours, au port, avec Inès et Alex. Sami raconte son rêve en pyjama. Tout le monde rit, toi aussi.',{bg:'port',e:0}]],end:3}
};
const FINS8={
 1:{t:'Lundi, alors',e:'s-mefiant',x:'Ton ventre avait vraiment mal. Rester à la maison l\'a soulagé tout de suite. Mais la peur a eu quatre jours de plus pour grandir. Lundi, tu pourras garder tes fiches, et prévenir le prof.',k:'Éviter soulage sur le moment. Mais souvent, la fois d\'après fait encore plus peur.',d:'Cette semaine, choisis un petit truc sans danger que tu évites à cause du trac. Fais-en juste un bout. Si c\'est quelqu\'un que tu évites, parles-en d\'abord à un adulte.'},
 2:{t:'Une minute quinze',e:'s-sourire',fond:'classe',x:'C\'était rapide, un peu flou, et tu l\'as fait. La peur te disait que ce serait une catastrophe. C\'était un exposé trop rapide.',k:'Quand ça s\'emballe, une seule phrase dite lentement peut t\'aider à reprendre la main.',d:'La prochaine fois que tu parles devant du monde, écris « respire » en haut de ta fiche. En gros.'},
 3:{t:'Avec le trac',e:'s-sourire',vue:'bande',fond:'classe',x:'Le trac n\'est pas parti. Tu as parlé avec lui, et c\'est très différent. La prochaine fois, ton cerveau se souviendra que c\'est possible.',k:'Le cœur qui cogne, ce n\'est pas le signe que tu vas rater. C\'est ton corps qui se prépare.',d:'Cette semaine, avant un truc qui te stresse, dis-toi : « mon corps se prépare ». Regarde si ça change quelque chose.'}
};
const REEL8='Le stress, tout le monde en a. Mais si tu as mal presque tous les matins avant les cours, si tu n\'arrives plus à y aller, ou si la peur monte d\'un coup très fort et te coupe le souffle, ce n\'est pas de la paresse et ce n\'est pas ta faute. Parles-en à un adulte, à l\'infirmerie ou à ton médecin : ça se soigne, et le collège peut s\'adapter. Si c\'est quelqu\'un qui te fait peur au collège, dis-le aussi, ou appelle le 3018.';
EPS.alex.apres='expose';
EPS.expose={num:8,n:'L\'exposé',d:'Demain, cinq minutes devant toute la classe.',c:'#ffd25c',ep:EP8,fins:FINS8,reel:REEL8,fo:'expose:',nom:'Maman',per:['s-mefiant','s-sourire','m-ecoute','m-sourire'],img:'classe',pos:'50% 55%',alt:'',leg:'',fond:'chambre-soir',deb:['chambre',0],rej:['S','t\'as fini ton diapo ?'],apres:'filtre'};
