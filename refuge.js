/* ===== Le refuge : tous les textes =====
 zone : n = nom, d = description, c = couleur, w = mots [mot, ce qu'il dit, à essayer, exercice proposé ('souffle', 'cinq', 'lettre' ou rien)] */
const ZONES=[
{n:'Ça bout',d:'Beaucoup d\'énergie, et pas agréable',c:'#ff6fb3',w:[
 ['L\'agacement','Une petite colère. Quelque chose te gêne ou se répète.','Dis-le tant que c\'est petit : « Là, ça m\'agace. »','lettre'],
 ['La colère','Une limite a été passée, ou quelque chose te semble injuste.','Fais d\'abord redescendre le corps. Les mots viendront mieux après.','souffle'],
 ['Le stress','Tu as l\'impression que la situation demande plus que ce que tu peux donner.','Souffle un peu. Ensuite, note tout ce que tu as à faire et entoure une seule chose à commencer.','souffle'],
 ['La peur','Ton cerveau sonne l\'alarme. Parfois avec raison, parfois trop tôt.','S\'il y a un vrai danger, éloigne-toi et va vers un adulte en qui tu as confiance, ou touche « Aide ». Sinon, reviens à ce qui est autour de toi, là, maintenant.','cinq'],
 ['La jalousie','Tu as peur de perdre une place, ou tu voudrais ce que quelqu\'un a.','Cherche ce qui te manque vraiment. C\'est de ça qu\'il faut parler.','lettre'],
 ['Le dégoût','Quelque chose te repousse, ou te semble inacceptable.','Prends de la distance avec ce qui te dégoûte. Et si c\'est de toi que tu te dégoûtes, parles-en à quelqu\'un : ça se soulage.',''],
 ['La honte','Tu te vois à travers le regard des autres, et tu te juges durement.','Raconte-le à une personne en qui tu as confiance. La honte pèse souvent moins une fois qu\'on l\'a dite.','']]},
{n:'C\'est à plat',d:'Peu d\'énergie, et pas agréable',c:'#8fb8ff',w:[
 ['La tristesse','Tu as perdu quelque chose qui comptait, ou ça ne s\'est pas passé comme tu voulais.','Tu as le droit d\'être triste sans te dépêcher. Un peu de compagnie peut aider, même sans parler.',''],
 ['Le rejet','Tu te sens de côté.','Écris à une personne avec qui tu te sens bien, même juste « tu fais quoi ? ».',''],
 ['La solitude','Il te manque un vrai lien, pas forcément du monde autour.','Propose un petit truc à quelqu\'un : un trajet, un appel, un jeu.',''],
 ['La déception','Tu espérais autre chose.','Demande-toi ce qui comptait le plus pour toi là-dedans. Ça aide à choisir la suite.','lettre'],
 ['Le vide','Tu ne sens plus grand-chose. Ça arrive quand on est très fatigué, ou quand c\'est trop.','Regarde ton sommeil, l\'air et les gens cette semaine. Si ça dure depuis deux semaines, ou si c\'est trop dur avant, parles-en à un adulte.','cinq'],
 ['Des idées noires','','','']]},
{n:'Ça pétille',d:'Beaucoup d\'énergie, et agréable',c:'#ffd987',w:[
 ['La joie','Quelque chose de bien arrive, là, maintenant.','Raconte-le à quelqu\'un : le partager le fait souvent durer.',''],
 ['La fierté','Tu as fait quelque chose qui compte pour toi.','Note ce que tu as fait pour y arriver. Ça te servira un jour où tu doutes.',''],
 ['La surprise','Il vient de se passer un truc que tu n\'attendais pas.','Laisse passer quelques secondes. Une autre émotion va arriver, et c\'est elle qui t\'en dira plus.',''],
 ['L\'impatience','Tu attends quelque chose et le temps n\'avance pas.','Trouve une petite chose à préparer en attendant.',''],
 ['Le crush','Quelqu\'un prend beaucoup de place dans ta tête.','Profites-en, à ton rythme. Personne n\'a le droit de te presser.','']]},
{n:'C\'est posé',d:'Peu d\'énergie, et agréable',c:'#4df0e0',w:[
 ['Le calme','Ton corps et ta tête sont au repos.','Repère ce qui t\'a mis dans cet état. Tu pourras le refaire.',''],
 ['Le soulagement','Quelque chose de lourd vient de partir.','Prends deux minutes avant de passer à la suite.',''],
 ['La confiance','Tu te sens bien avec toi, ou avec quelqu\'un.','Bon moment pour faire un truc que tu repoussais.',''],
 ['La gratitude','Quelqu\'un ou quelque chose t\'a fait du bien.','Dis merci, même en deux mots.','']]}
];
const EXOS={
 souffle:['Souffler','Deux minutes, avec une voix et une lumière.'],
 cinq:['Revenir ici','Quand les pensées tournent en boucle.'],
 lettre:['Le message pas envoyé','L\'écrire, le transformer, l\'effacer.']};
const SENS=[
 ['5','choses que tu vois','Même des trucs nuls : une prise, une chaussette.'],
 ['4','choses que tu touches','Le tissu, la table, tes cheveux.'],
 ['3','choses que tu entends','Une voiture, le frigo, quelqu\'un qui parle.'],
 ['2','odeurs autour de toi','Même légères : le savon, ton pull.'],
 ['1','chose à faire après','Une petite : boire un verre d\'eau, ouvrir la fenêtre.']];
/* repère un mal-être grave dans le message : tout se passe sur l'appareil, rien n'est envoyé */
const NOIR=/suicid|\bkms\b|me tu[eé]r?\b(?! de rire)|m'? ?ouvrir les veines|(envie de|veu[xt]|voudrais|vais|préfère|aimerais) (mourr?ir|crever|disparaitre|disparaître)(?! de rire)|envie de mort|(être|etre) morte?\b|en finir\b(?! avec (cet|cette|ce|ces|le|la|les|mes|mon|ma)\b)|envie de (plus|ne plus) vivre|plus envie (de vivre|d'(être|etre) l[aà])|veu[xt] (plus|pas) vivre|(me faire|me fais) (du )?mal\b|mutil|scarif|me buter|me pendre|me foutre en l.air|me jeter (par|sous|du)|me coupe\b|me couper(?! (la parole|les cheveux|les ongles|la frange|du|de))|plus (être|etre) l[aà]|plus me réveiller|mieux sans moi|je ser[st]s? [aà] rien/i;
