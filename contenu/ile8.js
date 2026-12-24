// Silent Citadel — contenu pédagogique (données pures)
window.ILES = window.ILES || [];
ILES.push({
 num:8,
 id:"citadel",
 nom:"Silent Citadel",
 sousTitre:"La citadelle sans voix",
 theme:"Les sentiments, les voyages, les petits mots qui relient, l’aventure ; raconter au passé",
 arrivee:[
  {qui:"pip", en:"Shh… There it is. The Silent Citadel.", fr:"Chut… La voilà. La Citadelle Silencieuse."},
  {qui:"bolt", en:"Look at that storm! The thunder doesn't make any noise. That's horrible!", fr:"Regardez cet orage ! Le tonnerre ne fait aucun bruit. C’est horrible !"},
  {qui:"iris", en:"Psst! Over here! I'm Iris. I was a singer, before the silence.", fr:"Psst ! Par ici ! Je suis Iris. J’étais chanteuse, avant le silence."},
  {qui:"iris", en:"Last year, Admiral Hush came with his white coat and his mask. He took all our voices.", fr:"L’an dernier, l’Amiral Hush est venu avec son manteau blanc et son masque. Il a pris toutes nos voix."},
  {qui:"juno", en:"All the voices? Where are they now?", fr:"Toutes les voix ? Où sont-elles maintenant ?"},
  {qui:"iris", en:"In white bottles, at the top of the tower. He listens to the silence there, alone.", fr:"Dans des bouteilles blanches, en haut de la tour. Il y écoute le silence, tout seul."},
  {qui:"pip", en:"{NOM}, on the first day, your horn was bigger than your voice. Not any more. Let's go!", fr:"{NOM}, le premier jour, ton porte-voix était plus grand que ta voix. Plus maintenant. En avant !"}
 ],
 lots:[
  {
   id:"citadel-1",
   nom:"Les sentiments",
   mots:[
    {id:"citadel-happy", en:"happy", fr:"heureux, heureuse", e:"😃", alt:[], ph:"I'm happy because you are here.", phfr:"Je suis heureuse parce que tu es là.", astuce:"Comme dans « Happy birthday! »."},
    {id:"citadel-sad", en:"sad", fr:"triste", e:"🙁", alt:[], ph:"The song is sad.", phfr:"La chanson est triste.", astuce:""},
    {id:"citadel-angry", en:"angry", fr:"en colère", e:"😡", alt:[], ph:"Bolt is angry again.", phfr:"Bolt est encore en colère.", astuce:"Ne confonds pas avec hungry (qui a faim) !"},
    {id:"citadel-scared", en:"scared", fr:"effrayé, qui a peur", e:"😱", alt:["afraid", "frightened"], ph:"Are you scared of ghosts?", phfr:"Tu as peur des fantômes ?", astuce:"Avec le verbe be : I’m scared = j’ai peur."},
    {id:"citadel-tired", en:"tired", fr:"fatigué", e:null, alt:[], ph:"I'm too tired to dance.", phfr:"Je suis trop fatiguée pour danser.", astuce:""},
    {id:"citadel-bored", en:"bored", fr:"qui s’ennuie", e:null, alt:[], ph:"Nana was bored at home.", phfr:"Nana s’ennuyait à la maison.", astuce:"I’m bored = je m’ennuie. Mais « I’m boring » = je suis ennuyeuse !"},
    {id:"citadel-surprised", en:"surprised", fr:"surpris", e:"😮", alt:[], ph:"The shark was surprised.", phfr:"Le requin était surpris.", astuce:""},
    {id:"citadel-excited", en:"excited", fr:"enthousiaste, qui a hâte", e:null, alt:[], ph:"I'm excited about the party!", phfr:"J’ai trop hâte d’être à la fête !", astuce:""},
    {id:"citadel-worried", en:"worried", fr:"inquiet, inquiète", e:null, alt:[], ph:"Don't be worried, we have a plan.", phfr:"Ne sois pas inquiète, nous avons un plan.", astuce:"Don’t worry! = Ne t’en fais pas !"},
    {id:"citadel-proud", en:"proud", fr:"fier, fière", e:null, alt:[], ph:"I'm proud of my team.", phfr:"Je suis fière de mon équipe.", astuce:"proud OF : fière DE."},
    {id:"citadel-lonely", en:"lonely", fr:"seul (et triste)", e:null, alt:[], ph:"The Admiral was very lonely.", phfr:"L’Amiral se sentait très seul.", astuce:"alone = seul ; lonely = qui souffre d’être seul."},
    {id:"citadel-feel", en:"feel", fr:"se sentir, ressentir", e:null, alt:[], ph:"I feel better now.", phfr:"Je me sens mieux maintenant.", astuce:"Au passé : felt."},
    {id:"citadel-laugh", en:"laugh", fr:"rire", e:"😂", alt:[], ph:"Your jokes make me laugh.", phfr:"Tes blagues me font rire.", astuce:"Le GH se prononce F : « laaf »."},
    {id:"citadel-cry", en:"cry", fr:"pleurer", e:"😭", alt:[], ph:"Please don't cry.", phfr:"S’il te plaît, ne pleure pas.", astuce:"Au passé : cried."},
    {id:"citadel-smile", en:"smile", fr:"sourire", e:null, alt:[], ph:"You have a lovely smile.", phfr:"Tu as un beau sourire.", astuce:"Le même mot pour le verbe et le nom."},
    {id:"citadel-hug", en:"hug", fr:"câlin, étreinte", e:"🤗", alt:["cuddle"], ph:"Moss gives me a big hug.", phfr:"Moss me fait un gros câlin.", astuce:""}
   ]
  },
  {
   id:"citadel-2",
   nom:"Voyages et vacances",
   mots:[
    {id:"citadel-travel", en:"travel", fr:"voyager", e:null, alt:[], ph:"I want to travel by boat.", phfr:"Je veux voyager en bateau.", astuce:"Faux ami : ce n’est pas « travailler » !"},
    {id:"citadel-holiday", en:"holiday", fr:"vacances", e:null, alt:["holidays", "vacation"], ph:"We are on holiday!", phfr:"Nous sommes en vacances !", astuce:"En anglais américain : vacation."},
    {id:"citadel-trip", en:"trip", fr:"excursion, petit voyage", e:null, alt:["excursion"], ph:"We went on a trip to London.", phfr:"Nous avons fait un petit voyage à Londres.", astuce:""},
    {id:"citadel-world", en:"world", fr:"monde", e:"🌍", alt:[], ph:"Pip knows the whole world.", phfr:"Pip connaît le monde entier.", astuce:""},
    {id:"citadel-suitcase", en:"suitcase", fr:"valise", e:"🧳", alt:["case"], ph:"My suitcase is full of socks.", phfr:"Ma valise est pleine de chaussettes.", astuce:""},
    {id:"citadel-passport", en:"passport", fr:"passeport", e:null, alt:[], ph:"Has a turtle got a passport?", phfr:"Une tortue a-t-elle un passeport ?", astuce:"Presque comme en français, mais sans E."},
    {id:"citadel-airport", en:"airport", fr:"aéroport", e:null, alt:[], ph:"The airport is very big.", phfr:"L’aéroport est très grand.", astuce:"air + port : le port de l’air."},
    {id:"citadel-hotel", en:"hotel", fr:"hôtel", e:"🏨", alt:[], ph:"Our hotel is near the sea.", phfr:"Notre hôtel est près de la mer.", astuce:"On souffle le H, et on appuie sur la fin : ho-TEL."},
    {id:"citadel-tent", en:"tent", fr:"tente", e:"⛺", alt:[], ph:"There is a goat in our tent!", phfr:"Il y a une chèvre dans notre tente !", astuce:""},
    {id:"citadel-visit", en:"visit", fr:"visiter", e:null, alt:[], ph:"We visit a different island every day.", phfr:"Nous visitons une île différente chaque jour.", astuce:"Pour un lieu. Mais aussi « rendre visite à » : visit my aunt."},
    {id:"citadel-leave", en:"leave", fr:"partir, quitter", e:null, alt:[], ph:"We leave tomorrow morning.", phfr:"Nous partons demain matin.", astuce:"Au passé : left… comme « gauche » !"},
    {id:"citadel-camera", en:"camera", fr:"appareil photo", e:"📷", alt:[], ph:"Smile, I've got my camera!", phfr:"Souris, j’ai mon appareil photo !", astuce:"Faux ami : on fait surtout des photos avec !"},
    {id:"citadel-sunglasses", en:"sunglasses", fr:"lunettes de soleil", e:"🕶️", alt:[], ph:"The crab has got cool sunglasses.", phfr:"Le crabe a des lunettes de soleil trop cool.", astuce:"sun = soleil, glasses = lunettes."},
    {id:"citadel-postcard", en:"postcard", fr:"carte postale", e:null, alt:[], ph:"I sent a postcard to my grandma.", phfr:"J’ai envoyé une carte postale à ma grand-mère.", astuce:""},
    {id:"citadel-stay", en:"stay", fr:"rester, séjourner", e:null, alt:[], ph:"Stay with me, please.", phfr:"Reste avec moi, s’il te plaît.", astuce:"Faux ami : rester, ce n’est PAS « rest » (se reposer)."},
    {id:"citadel-arrive", en:"arrive", fr:"arriver", e:null, alt:[], ph:"We arrive at midnight.", phfr:"Nous arrivons à minuit.", astuce:""}
   ]
  },
  {
   id:"citadel-3",
   nom:"Les petits mots qui relient",
   mots:[
    {id:"citadel-and", en:"and", fr:"et", e:null, alt:[], ph:"I've got a hat and a sword.", phfr:"J’ai un chapeau et une épée.", astuce:""},
    {id:"citadel-but", en:"but", fr:"mais", e:null, alt:[], ph:"He is small but strong.", phfr:"Il est petit mais fort.", astuce:"Rien à voir avec un but au football (a goal) !"},
    {id:"citadel-or", en:"or", fr:"ou", e:null, alt:[], ph:"Is it a boy or a girl?", phfr:"C’est un garçon ou une fille ?", astuce:""},
    {id:"citadel-because", en:"because", fr:"parce que", e:null, alt:[], ph:"I'm wet because it's raining.", phfr:"Je suis mouillée parce qu’il pleut.", astuce:"C’est la réponse à Why."},
    {id:"citadel-so", en:"so", fr:"donc, alors", e:null, alt:[], ph:"I was tired, so I went to bed.", phfr:"J’étais fatiguée, donc je suis allée au lit.", astuce:""},
    {id:"citadel-then", en:"then", fr:"puis, ensuite", e:null, alt:[], ph:"We ate, then we danced.", phfr:"Nous avons mangé, puis nous avons dansé.", astuce:""},
    {id:"citadel-first", en:"first", fr:"d’abord, premier", e:null, alt:[], ph:"First, open the box.", phfr:"D’abord, ouvre la boîte.", astuce:""},
    {id:"citadel-finally", en:"finally", fr:"enfin, finalement", e:null, alt:["at last"], ph:"We finally found the key.", phfr:"Nous avons enfin trouvé la clé.", astuce:""},
    {id:"citadel-with", en:"with", fr:"avec", e:null, alt:[], ph:"Come with us!", phfr:"Viens avec nous !", astuce:""},
    {id:"citadel-without", en:"without", fr:"sans", e:null, alt:[], ph:"Tea without milk, please.", phfr:"Un thé sans lait, s’il vous plaît.", astuce:"with + out : l’inverse de with."},
    {id:"citadel-before", en:"before", fr:"avant", e:null, alt:[], ph:"Wash your hands before dinner.", phfr:"Lave-toi les mains avant le dîner.", astuce:""},
    {id:"citadel-after", en:"after", fr:"après", e:null, alt:[], ph:"We play after school.", phfr:"Nous jouons après l’école.", astuce:""},
    {id:"citadel-too", en:"too", fr:"aussi", e:null, alt:["also", "as well"], ph:"I like chocolate too.", phfr:"Moi aussi, j’aime le chocolat.", astuce:"Se place à la fin. Devant un adjectif, too = trop : too big."},
    {id:"citadel-maybe", en:"maybe", fr:"peut-être", e:null, alt:["perhaps"], ph:"Maybe the ghost is hungry.", phfr:"Le fantôme a peut-être faim.", astuce:""},
    {id:"citadel-again", en:"again", fr:"encore (une fois)", e:null, alt:[], ph:"Say it again, please.", phfr:"Redis-le, s’il te plaît.", astuce:""},
    {id:"citadel-yesterday", en:"yesterday", fr:"hier", e:null, alt:[], ph:"Yesterday was Monday.", phfr:"Hier, c’était lundi.", astuce:"Ce mot annonce le passé !"}
   ]
  },
  {
   id:"citadel-4",
   nom:"Mots d’aventure",
   mots:[
    {id:"citadel-treasure", en:"treasure", fr:"trésor", e:null, alt:[], ph:"The treasure is under the tree.", phfr:"Le trésor est sous l’arbre.", astuce:""},
    {id:"citadel-key", en:"key", fr:"clé", e:"🔑", alt:[], ph:"This key opens the tower.", phfr:"Cette clé ouvre la tour.", astuce:"Se prononce « kii »."},
    {id:"citadel-sword", en:"sword", fr:"épée", e:"⚔️", alt:[], ph:"My sword is made of wood.", phfr:"Mon épée est en bois.", astuce:"Le W est muet : « sôôd »."},
    {id:"citadel-rope", en:"rope", fr:"corde", e:null, alt:[], ph:"Hold the rope!", phfr:"Tiens la corde !", astuce:"Faux ami : une robe, c’est « a dress »."},
    {id:"citadel-flag", en:"flag", fr:"drapeau", e:"🏴‍☠️", alt:[], ph:"Our flag is on the tower.", phfr:"Notre drapeau est sur la tour.", astuce:""},
    {id:"citadel-anchor", en:"anchor", fr:"ancre", e:"⚓", alt:[], ph:"The anchor is very heavy.", phfr:"L’ancre est très lourde.", astuce:"Le CH se prononce K."},
    {id:"citadel-compass", en:"compass", fr:"boussole", e:"🧭", alt:[], ph:"My compass points north.", phfr:"Ma boussole indique le nord.", astuce:"Le compas de la trousse, c’est plutôt « a pair of compasses »."},
    {id:"citadel-shell", en:"shell", fr:"coquillage", e:"🐚", alt:["seashell"], ph:"I can hear the sea in this shell.", phfr:"J’entends la mer dans ce coquillage.", astuce:"C’est aussi la carapace de Moss !"},
    {id:"citadel-bottle", en:"bottle", fr:"bouteille", e:null, alt:[], ph:"There is a message in the bottle.", phfr:"Il y a un message dans la bouteille.", astuce:""},
    {id:"citadel-voice", en:"voice", fr:"voix", e:null, alt:[], ph:"Your voice is very strong.", phfr:"Ta voix est très forte.", astuce:""},
    {id:"citadel-steal", en:"steal", fr:"voler (prendre)", e:null, alt:[], ph:"Don't steal my words!", phfr:"Ne vole pas mes mots !", astuce:"Au passé : stole. Voler dans le ciel, c’est « fly »."},
    {id:"citadel-look-for", en:"look for", fr:"chercher", e:null, alt:["search for"], ph:"We look for clues in the tower.", phfr:"Nous cherchons des indices dans la tour.", astuce:"look FOR = chercher ; look AT = regarder."},
    {id:"citadel-find", en:"find", fr:"trouver", e:null, alt:[], ph:"I can't find my left shoe.", phfr:"Je ne trouve pas ma chaussure gauche.", astuce:"Au passé : found."},
    {id:"citadel-save", en:"save", fr:"sauver", e:null, alt:["rescue"], ph:"We must save the prisoners.", phfr:"Nous devons sauver les prisonniers.", astuce:"Faux ami : « savoir » se dit know."},
    {id:"citadel-lose", en:"lose", fr:"perdre", e:null, alt:[], ph:"Don't lose the map!", phfr:"Ne perds pas la carte !", astuce:"Au passé : lost."},
    {id:"citadel-loud", en:"loud", fr:"fort (volume du son)", e:null, alt:[], ph:"Juno's music is very loud.", phfr:"La musique de Juno est très forte.", astuce:"L’inverse de quiet, silencieux."}
   ]
  }
 ],
 grammaire:[
  {
   id:"was",
   nom:"Was et were : le verbe be au passé",
   lecon:{
    regle:"Au passé, le verbe be a deux formes. <b>was</b> avec I, he, she, it ; <b>were</b> avec you, we, they. Pour dire non : <b>wasn’t</b> et <b>weren’t</b>. Pour poser une question, on passe was ou were <b>devant</b> le sujet : <b>Were</b> you scared? « Il y avait » se dit <b>there was</b> (un seul) ou <b>there were</b> (plusieurs).",
    exemples:[
     {en:"I was scared.", fr:"J’avais peur."},
     {en:"We were on the beach.", fr:"Nous étions sur la plage."},
     {en:"It wasn't my shoe.", fr:"Ce n’était pas ma chaussure."},
     {en:"Were you at school yesterday?", fr:"Étais-tu à l’école hier ?"}
    ],
    piege:"you prend toujours were, même quand on parle à une seule personne : you were, jamais you was."
   },
   trous:[
    {q:"I ___ scared yesterday.", r:"was", faux:["were", "am"], fr:"J’avais peur hier.", pourquoi:"Avec I, au passé, le verbe be devient was.", n:1},
    {q:"You ___ very brave last night.", r:"were", faux:["was", "are"], fr:"Tu as été très courageuse hier soir.", pourquoi:"Avec you, c’est toujours were au passé.", n:1},
    {q:"It ___ a dark night.", r:"was", faux:["were", "be"], fr:"C’était une nuit sombre.", pourquoi:"Avec it, le passé de is est was.", n:1},
    {q:"We ___ on the beach yesterday.", r:"were", faux:["was", "are"], fr:"Nous étions sur la plage hier.", pourquoi:"Avec we, on dit were.", n:1},
    {q:"They ___ happy after the party last Saturday.", r:"were", faux:["was", "are"], fr:"Ils étaient heureux après la fête de samedi dernier.", pourquoi:"Avec they, le passé de are est were.", n:1},
    {q:"The treasure ___ under my bed!", r:"was", faux:["were", "be"], fr:"Le trésor était sous mon lit !", pourquoi:"the treasure = it, donc was.", n:1},
    {q:"Last summer, Pip ___ in Scotland.", r:"was", faux:["is", "were"], fr:"L’été dernier, Pip était en Écosse.", pourquoi:"Last summer nous place dans le passé, et Pip = he : was.", n:2},
    {q:"There ___ a ghost on the stairs last night.", r:"was", faux:["were", "is"], fr:"Il y avait un fantôme dans l’escalier hier soir.", pourquoi:"Un seul fantôme, au passé : there was.", n:2},
    {q:"There ___ ten bottles in the chest yesterday.", r:"were", faux:["was", "are"], fr:"Il y avait dix bouteilles dans le coffre hier.", pourquoi:"Dix bouteilles, c’est un pluriel : there were.", n:2},
    {q:"I ___ tired, I was bored!", r:"wasn't", faux:["weren't", "not"], fr:"Je n’étais pas fatiguée, je m’ennuyais !", pourquoi:"La négation de I was est I wasn’t.", n:2},
    {q:"___ you at the castle yesterday?", r:"Were", faux:["Was", "Are"], fr:"Étais-tu au château hier ?", pourquoi:"Avec you au passé, la question commence par Were.", n:2},
    {q:"___ the captain angry yesterday?", r:"Was", faux:["Were", "Is"], fr:"Est-ce que la capitaine était en colère hier ?", pourquoi:"the captain = she, et yesterday annonce le passé : Was.", n:2},
    {q:"The pirates ___ loud last night: they were very quiet.", r:"weren't", faux:["wasn't", "aren't"], fr:"Les pirates n’étaient pas bruyants hier soir : ils étaient très silencieux.", pourquoi:"the pirates = they, au passé et à la forme négative : weren’t.", n:3},
    {q:"“Were you lonely?” “Yes, I ___.”", r:"was", faux:["were", "am"], fr:"– Te sentais-tu seule ? – Oui.", pourquoi:"La question dit you were, mais la réponse parle de I : Yes, I was.", n:3},
    {q:"“Where ___ you born?” “In a lighthouse!”", r:"were", faux:["are", "was"], fr:"– Où es-tu née ? – Dans un phare !", pourquoi:"« Être né » se dit be born, au passé : you were born.", n:3},
    {q:"Bolt and Moss ___ at the airport yesterday.", r:"were", faux:["was", "are"], fr:"Bolt et Moss étaient à l’aéroport hier.", pourquoi:"Bolt and Moss = they : ils sont deux, donc were.", n:3}
   ],
   ordres:[
    {en:"I was very tired.", fr:"J’étais très fatiguée.", n:1},
    {en:"Were you scared?", fr:"Est-ce que tu avais peur ?", n:1},
    {en:"They were on holiday.", fr:"Ils étaient en vacances.", n:1},
    {en:"It wasn't my shoe.", fr:"Ce n’était pas ma chaussure.", n:1},
    {en:"The key was in the soup.", fr:"La clé était dans la soupe.", n:2},
    {en:"Where were you last night?", fr:"Où étais-tu hier soir ?", n:2},
    {en:"The old hotel was very quiet.", fr:"Le vieil hôtel était très calme.", n:2},
    {en:"There were two sharks behind us.", fr:"Il y avait deux requins derrière nous.", n:2},
    {en:"Why was there a sheep in my suitcase?", fr:"Pourquoi y avait-il un mouton dans ma valise ?", n:3},
    {en:"The treasure was not in the old chest.", fr:"Le trésor n’était pas dans le vieux coffre.", n:3}
   ]
  },
  {
   id:"preterit",
   nom:"Le prétérit : raconter une histoire",
   lecon:{
    regle:"Pour raconter ce qui est arrivé et <b>terminé</b>, on ajoute <b>-ed</b> au verbe, avec tous les sujets : I play<b>ed</b>, she play<b>ed</b>. Certains verbes sont <b>irréguliers</b>, à apprendre par cœur : go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, eat → <b>ate</b>, find → <b>found</b>, take → <b>took</b>. Pour les questions et les négations, on utilise <b>did</b> et <b>didn’t</b> + le verbe tout simple.",
    exemples:[
     {en:"We opened the bottle.", fr:"Nous avons ouvert la bouteille."},
     {en:"I went to the island.", fr:"Je suis allée sur l’île."},
     {en:"Pip saw a shark.", fr:"Pip a vu un requin."},
     {en:"Did you find the key?", fr:"As-tu trouvé la clé ?"}
    ],
    piege:"did porte déjà le passé : on dit « I didn’t see » et jamais « I didn’t saw »."
   },
   trous:[
    {q:"Yesterday, we ___ football.", r:"played", faux:["play", "plaied"], fr:"Hier, nous avons joué au football.", pourquoi:"Au prétérit, on ajoute -ed ; après « ay », le y reste : played.", n:1},
    {q:"I ___ to the beach yesterday.", r:"went", faux:["go", "goed"], fr:"Je suis allée à la plage hier.", pourquoi:"go est irrégulier : au passé, il devient went.", n:1},
    {q:"Pip ___ a shark last night.", r:"saw", faux:["sees", "seed"], fr:"Pip a vu un requin hier soir.", pourquoi:"see est irrégulier : au passé, il devient saw.", n:1},
    {q:"She ___ the door and smiled.", r:"opened", faux:["open", "openned"], fr:"Elle a ouvert la porte et a souri.", pourquoi:"On ajoute simplement -ed à open, sans doubler le n : opened.", n:1},
    {q:"We ___ a big party last week.", r:"had", faux:["have", "haved"], fr:"Nous avons fait une grande fête la semaine dernière.", pourquoi:"have est irrégulier : au passé, il devient had.", n:1},
    {q:"The ship ___ at midnight yesterday.", r:"arrived", faux:["arrive", "arriveed"], fr:"Le navire est arrivé à minuit hier.", pourquoi:"arrive finit déjà par un e : on ajoute juste -d, arrived.", n:1},
    {q:"Juno ___ eight cakes yesterday!", r:"ate", faux:["eats", "eated"], fr:"Juno a mangé huit gâteaux hier !", pourquoi:"eat est irrégulier : au passé, il devient ate.", n:2},
    {q:"Moss ___ across Scotland last year.", r:"travelled", faux:["travels", "travel"], fr:"Moss a voyagé à travers l’Écosse l’an dernier.", pourquoi:"last year annonce le passé : travelled, avec deux l en anglais britannique.", n:2},
    {q:"Tess ___ a key in her soup last night.", r:"found", faux:["finded", "finds"], fr:"Tess a trouvé une clé dans sa soupe hier soir.", pourquoi:"find est irrégulier : au passé, il devient found.", n:2},
    {q:"The boat ___ near the island.", r:"stopped", faux:["stoped", "stop"], fr:"Le bateau s’est arrêté près de l’île.", pourquoi:"stop double son p devant -ed : stopped.", n:2},
    {q:"Bolt ___ all night because he was sad.", r:"cried", faux:["cryed", "cry"], fr:"Bolt a pleuré toute la nuit parce qu’il était triste.", pourquoi:"cry finit par consonne + y : le y devient -ied, cried.", n:2},
    {q:"The Admiral ___ our voices last year.", r:"took", faux:["taked", "takes"], fr:"L’Amiral a pris nos voix l’an dernier.", pourquoi:"take est irrégulier : au passé, il devient took.", n:2},
    {q:"We didn't ___ the treasure.", r:"find", faux:["found", "finded"], fr:"Nous n’avons pas trouvé le trésor.", pourquoi:"didn’t porte déjà le passé : le verbe reste tout simple, find.", n:3},
    {q:"___ you see the whale yesterday?", r:"Did", faux:["Do", "Were"], fr:"As-tu vu la baleine hier ?", pourquoi:"Pour une question au passé avec un verbe comme see, on commence par Did.", n:3},
    {q:"I ___ go to the hotel yesterday.", r:"didn't", faux:["don't", "wasn't"], fr:"Je ne suis pas allée à l’hôtel hier.", pourquoi:"Au passé, on dit non avec didn’t + le verbe tout simple.", n:3},
    {q:"Where did they ___ last summer?", r:"go", faux:["went", "going"], fr:"Où sont-ils allés l’été dernier ?", pourquoi:"did a déjà pris le passé, donc go ne change pas.", n:3}
   ],
   ordres:[
    {en:"I saw a ghost.", fr:"J’ai vu un fantôme.", n:1},
    {en:"We went home.", fr:"Nous sommes rentrés à la maison.", n:1},
    {en:"Pip lost his suitcase.", fr:"Pip a perdu sa valise.", n:1},
    {en:"She had an idea.", fr:"Elle a eu une idée.", n:1},
    {en:"We travelled around the whole world.", fr:"Nous avons voyagé dans le monde entier.", n:2},
    {en:"Juno broke my favourite teapot.", fr:"Juno a cassé ma théière préférée.", n:2},
    {en:"My parrot ate the last postcard.", fr:"Mon perroquet a mangé la dernière carte postale.", n:2},
    {en:"Did you see that enormous shell?", fr:"As-tu vu cet énorme coquillage ?", n:2},
    {en:"We didn't see the shark behind our little boat.", fr:"Nous n’avons pas vu le requin derrière notre petit bateau.", n:3},
    {en:"Where did you find that very strange hat?", fr:"Où as-tu trouvé ce chapeau très étrange ?", n:3}
   ]
  },
  {
   id:"revision",
   nom:"La grande révision : quel temps choisir ?",
   lecon:{
    regle:"<b>Habitude</b> (every day, always) : présent simple, she <b>sings</b>. <b>En ce moment</b> (now, look!) : be + -ing, she <b>is singing</b>. <b>Passé terminé</b> (yesterday, last week) : prétérit, she <b>sang</b>, he play<b>ed</b>. Pour les questions : <b>do / does</b> au présent, <b>did</b> au passé, et le verbe <b>be</b> se débrouille tout seul.",
    exemples:[
     {en:"Bolt sleeps every afternoon.", fr:"Bolt dort tous les après-midi."},
     {en:"Look, Bolt is sleeping!", fr:"Regarde, Bolt dort !"},
     {en:"Yesterday, Bolt played chess.", fr:"Hier, Bolt a joué aux échecs."},
     {en:"Did he win?", fr:"Est-ce qu’il a gagné ?"}
    ],
    piege:"Cherche toujours le petit mot de temps (every day, now, yesterday) : c’est lui qui te souffle la réponse !"
   },
   trous:[
    {q:"Look! The Admiral ___ smiling!", r:"is", faux:["are", "does"], fr:"Regarde ! L’Amiral sourit !", pourquoi:"smiling a besoin du verbe be ; l’Amiral = he, donc is.", n:1},
    {q:"Nana ___ a cake every Sunday.", r:"makes", aussi:["bakes"], faux:["make", "making"], fr:"Nana fait un gâteau tous les dimanches.", pourquoi:"every Sunday annonce une habitude : présent simple, avec -s pour she.", n:1},
    {q:"We ___ a party yesterday.", r:"had", faux:["have", "has"], fr:"Nous avons fait une fête hier.", pourquoi:"yesterday annonce le passé : have devient had.", n:1},
    {q:"___ you like crumpets?", r:"Do", faux:["Are", "Does"], fr:"Tu aimes les crumpets ?", pourquoi:"Au présent, avec you et le verbe like, on commence par Do.", n:1},
    {q:"Moss ___ swim very well.", r:"can", faux:["cans", "is"], fr:"Moss sait très bien nager.", pourquoi:"can ne prend jamais de -s, même avec he.", n:1},
    {q:"I ___ got a secret map.", r:"have", faux:["am", "has"], fr:"J’ai une carte secrète.", pourquoi:"« J’ai » se dit I have got.", n:1},
    {q:"Every day, Sam ___ the tram to the castle.", r:"drives", faux:["drive", "driving"], fr:"Tous les jours, Sam conduit le tram jusqu’au château.", pourquoi:"every day, c’est une habitude, et Sam = she : drives.", n:2},
    {q:"“___ did they go?” “To the island!”", r:"Where", faux:["When", "Who"], fr:"– Où sont-ils allés ? – Sur l’île !", pourquoi:"La réponse donne un lieu : on demande où, Where.", n:2},
    {q:"Shh! The pirates ___.", r:"are sleeping", faux:["sleeping", "is sleeping"], fr:"Chut ! Les pirates dorment.", pourquoi:"Ça se passe en ce moment, et ils sont plusieurs : are + sleeping.", n:2},
    {q:"The Admiral ___ like silence any more.", r:"doesn't", faux:["don't", "isn't"], fr:"L’Amiral n’aime plus le silence.", pourquoi:"Avec he et le verbe like, on dit non avec doesn’t.", n:2},
    {q:"Did you ___ that noise?", r:"hear", faux:["heard", "hearing"], fr:"As-tu entendu ce bruit ?", pourquoi:"Après did, le verbe reste tout simple : hear.", n:2},
    {q:"How ___ shells have we got?", r:"many", faux:["much", "any"], fr:"Combien de coquillages avons-nous ?", pourquoi:"Les coquillages se comptent : how many.", n:2},
    {q:"There ___ any noise in the citadel yesterday.", r:"wasn't", faux:["isn't", "weren't"], fr:"Il n’y avait aucun bruit dans la citadelle hier.", pourquoi:"yesterday annonce le passé, et noise est au singulier : there wasn’t.", n:3},
    {q:"Right now, Odette ___ the lamp.", r:"is holding", faux:["holds", "held"], fr:"En ce moment, Odette tient la lampe.", pourquoi:"right now = en ce moment : be + -ing, is holding.", n:3},
    {q:"Yesterday, Bolt ___ angry, but today he is happy.", r:"was", faux:["is", "were"], fr:"Hier, Bolt était en colère, mais aujourd’hui il est heureux.", pourquoi:"yesterday nous place dans le passé, et Bolt = he : was.", n:3},
    {q:"Why ___ the Admiral steal our words last year?", r:"did", faux:["does", "was"], fr:"Pourquoi l’Amiral a-t-il volé nos mots l’an dernier ?", pourquoi:"Au passé, avec un verbe comme steal, la question se fait avec did.", n:3}
   ],
   ordres:[
    {en:"We are sailing home.", fr:"Nous rentrons à la maison en bateau.", n:1},
    {en:"Can you hear me?", fr:"Est-ce que tu m’entends ?", n:1},
    {en:"Is he smiling?", fr:"Est-ce qu’il sourit ?", n:1},
    {en:"What do you want?", fr:"Que veux-tu ?", n:1},
    {en:"The Admiral is laughing with us.", fr:"L’Amiral rit avec nous.", n:2},
    {en:"I want to hear your voice.", fr:"Je veux entendre ta voix.", n:2},
    {en:"Did the pirates find our map?", fr:"Est-ce que les pirates ont trouvé notre carte ?", n:2},
    {en:"How many bottles did you open?", fr:"Combien de bouteilles as-tu ouvertes ?", n:2},
    {en:"Do you want to be part of our crew?", fr:"Veux-tu faire partie de notre équipage ?", n:3},
    {en:"Why did he hide our voices in white bottles?", fr:"Pourquoi a-t-il caché nos voix dans des bouteilles blanches ?", n:3}
   ]
  }
 ],
 dialogues:[
  {
   id:"citadel-d1",
   titre:"La prisonnière de la tour",
   qui:"iris",
   tours:[
    {qui:"iris", en:"Shh! Who are you? Are you a soldier?", fr:"Chut ! Qui es-tu ? Tu es un soldat ?"},
    {
     consigne:"Dis que non, tu es venue pour l’aider.",
     choix:[
      {en:"No, I'm not. I'm here for help you.", ok:false, fr:"", pourquoi:"« Pour » + verbe se dit « to » : I’m here to help you."},
      {en:"No, I'm not. I'm here to help you.", ok:true, fr:"Non. Je suis ici pour t’aider."},
      {en:"No, I don't. I'm here to eat you.", ok:false, fr:"Je suis ici pour te manger.", pourquoi:"« eat » veut dire manger ! Et à « Are you…? », on répond « No, I’m not »."}
     ]
    },
    {qui:"iris", en:"Thank you! I was so lonely here. How did you find me?", fr:"Merci ! Je me sentais si seule ici. Comment m’as-tu trouvée ?"},
    {
     consigne:"Dis que tu as vu ta lumière.",
     choix:[
      {en:"I saw your light.", ok:true, fr:"J’ai vu ta lumière."},
      {en:"I see your light yesterday.", ok:false, fr:"", pourquoi:"yesterday annonce le passé : see devient saw."},
      {en:"I didn't saw your light.", ok:false, fr:"", pourquoi:"Après didn’t, le verbe reste tout simple : didn’t see. Et tu veux dire que tu l’as vue !"}
     ]
    },
    {qui:"iris", en:"Well done! Were you scared in the storm?", fr:"Bravo ! Avais-tu peur dans la tempête ?"},
    {
     consigne:"Dis que oui, mais que tes amis étaient avec toi.",
     choix:[
      {en:"Yes, but my friends was with me.", ok:false, fr:"", pourquoi:"my friends = they, donc were."},
      {en:"Yes, because my friends were angry.", ok:false, fr:"Oui, parce que mes amis étaient en colère.", pourquoi:"« but » = mais ; « because » = parce que. Et « angry » veut dire en colère."},
      {en:"Yes, but my friends were with me.", ok:true, fr:"Oui, mais mes amis étaient avec moi."}
     ]
    },
    {qui:"iris", en:"You're lucky. Now, we need the key. Did you see a guard?", fr:"Tu as de la chance. Maintenant, il nous faut la clé. As-tu vu un garde ?"},
    {
     consigne:"Dis que oui, et qu’il dormait.",
     choix:[
      {en:"Yes, I did. He was asleep.", ok:true, fr:"Oui. Il dormait."},
      {en:"Yes, I saw. He was asleep.", ok:false, fr:"", pourquoi:"Pour répondre à « Did you…? », on reprend « did » : Yes, I did."},
      {en:"Yes, I did. He were asleep.", ok:false, fr:"", pourquoi:"Avec he, on dit was : he was asleep."}
     ]
    },
    {qui:"iris", en:"Perfect! His key is in his left boot. It smells terrible.", fr:"Parfait ! Sa clé est dans sa botte gauche. Ça sent horriblement mauvais."},
    {
     consigne:"Propose d’y aller ensemble.",
     choix:[
      {en:"Let's going together!", ok:false, fr:"", pourquoi:"Après « Let’s », le verbe est tout simple : Let’s go."},
      {en:"Let's go together!", ok:true, fr:"Allons-y ensemble !"},
      {en:"Let's go without you!", ok:false, fr:"Allons-y sans toi !", pourquoi:"« without » veut dire « sans » : pauvre Iris ! Ensemble se dit « together »."}
     ]
    },
    {qui:"iris", en:"Yes! And hold your nose, pirate!", fr:"Oui ! Et bouche-toi le nez, pirate !"}
   ]
  },
  {
   id:"citadel-d2",
   titre:"Raconte ton voyage !",
   qui:"iris",
   tours:[
    {qui:"iris", en:"Tell me about your trip! Where did you go first?", fr:"Raconte-moi ton voyage ! Où es-tu allée en premier ?"},
    {
     consigne:"Dis que d’abord, tu es allée dans un port.",
     choix:[
      {en:"First, I go to a harbour.", ok:false, fr:"", pourquoi:"On raconte le passé : go devient went."},
      {en:"First, I went to a harbour.", ok:true, fr:"D’abord, je suis allée dans un port."},
      {en:"First, I was go to a harbour.", ok:false, fr:"", pourquoi:"Un seul verbe suffit : le passé de go est went, sans was."}
     ]
    },
    {qui:"iris", en:"And then? What did you eat in Crumpet Bay?", fr:"Et ensuite ? Qu’as-tu mangé à Crumpet Bay ?"},
    {
     consigne:"Dis que tu as mangé neuf crumpets.",
     choix:[
      {en:"I eated nine crumpets.", ok:false, fr:"", pourquoi:"eat est irrégulier : au passé, on dit ate."},
      {en:"I hate nine crumpets.", ok:false, fr:"Je déteste neuf crumpets.", pourquoi:"Ça se ressemble, mais « hate » veut dire détester. Le passé de eat est « ate »."},
      {en:"I ate nine crumpets.", ok:true, fr:"J’ai mangé neuf crumpets."}
     ]
    },
    {qui:"iris", en:"Nine! Were you sick?", fr:"Neuf ! Tu as été malade ?"},
    {
     consigne:"Réponds non.",
     choix:[
      {en:"No, I wasn't.", ok:true, fr:"Non."},
      {en:"No, I didn't.", ok:false, fr:"", pourquoi:"La question commence par « Were you…? » : on répond avec was, donc « No, I wasn’t »."},
      {en:"No, I weren't.", ok:false, fr:"", pourquoi:"Avec I, on dit was : No, I wasn’t."}
     ]
    },
    {qui:"iris", en:"Ha ha! And what was your favourite moment?", fr:"Ha ha ! Et quel était ton moment préféré ?"},
    {
     consigne:"Dis que Moss a dansé avec un crocodile.",
     choix:[
      {en:"Moss danced without a crocodile.", ok:false, fr:"Moss a dansé sans crocodile.", pourquoi:"« without » veut dire « sans ». Avec se dit « with » : c’est beaucoup plus drôle !"},
      {en:"Moss danced with a crocodile!", ok:true, fr:"Moss a dansé avec un crocodile !"},
      {en:"Moss dance with a crocodile!", ok:false, fr:"", pourquoi:"Pour raconter, il faut le prétérit : danced."}
     ]
    },
    {qui:"iris", en:"I love your stories! I want to be a pirate too!", fr:"J’adore tes histoires ! Moi aussi, je veux être pirate !"},
    {
     consigne:"Dis-lui de venir avec vous.",
     choix:[
      {en:"Come after us!", ok:false, fr:"Viens après nous !", pourquoi:"« after » veut dire « après ». Avec se dit « with »."},
      {en:"You comes with us!", ok:false, fr:"", pourquoi:"Pour inviter quelqu’un, on utilise le verbe tout simple, sans you ni -s : Come with us!"},
      {en:"Come with us!", ok:true, fr:"Viens avec nous !"}
     ]
    },
    {qui:"iris", en:"Really? Wait, I need my hat, my boots and my guitar!", fr:"C’est vrai ? Attends, il me faut mon chapeau, mes bottes et ma guitare !"}
   ]
  }
 ],
 textes:[
  {
   id:"citadel-t1",
   titre:"Le naufragé pas si malheureux",
   phrases:[
    {en:"My name is Jack, and I was alone on this island for ten days.", fr:"Je m’appelle Jack, et j’ai été seul sur cette île pendant dix jours."},
    {en:"On the first day, I was sad, because my boat was broken.", fr:"Le premier jour, j’étais triste, parce que mon bateau était cassé."},
    {en:"On the second day, I found a goat on the beach.", fr:"Le deuxième jour, j’ai trouvé une chèvre sur la plage."},
    {en:"The goat ate my hat, but we were good friends.", fr:"La chèvre a mangé mon chapeau, mais nous étions bons amis."},
    {en:"Yesterday, a big ship arrived and the captain said, “Come with us!”", fr:"Hier, un grand navire est arrivé et le capitaine a dit : « Venez avec nous ! »"},
    {en:"But there wasn't any space for the goat.", fr:"Mais il n’y avait pas de place pour la chèvre."},
    {en:"So I stayed. We are building a swimming pool now!", fr:"Alors je suis resté. Nous construisons une piscine maintenant !"}
   ],
   questions:[
    {q:"Why was Jack sad on the first day?", qfr:"Pourquoi Jack était-il triste le premier jour ?", r:"Because his boat was broken", faux:["Because he was hungry", "Because the goat was angry"], preuve:1, pourquoi:"« because my boat was broken » : son bateau était cassé."},
    {q:"What did the goat eat?", qfr:"Qu’est-ce que la chèvre a mangé ?", r:"Jack's hat", faux:["Jack's boat", "A crumpet"], preuve:3, pourquoi:"« The goat ate my hat » : ate est le passé de eat."},
    {q:"When did the ship arrive?", qfr:"Quand le navire est-il arrivé ?", r:"Yesterday", faux:["On the second day", "On the first day"], preuve:4, pourquoi:"« Yesterday, a big ship arrived » : yesterday = hier."},
    {q:"What are Jack and the goat doing now?", qfr:"Que font Jack et la chèvre maintenant ?", r:"They're building a swimming pool", faux:["They're travelling by ship", "They're looking for a hat"], preuve:6, pourquoi:"« We are building a swimming pool now » : be + -ing, ça se passe en ce moment."}
   ]
  },
  {
   id:"citadel-t2",
   titre:"Les vacances de Moss",
   phrases:[
    {en:"Dear friends, this is a postcard from Moss.", fr:"Chers amis, voici une carte postale de Moss."},
    {en:"Last summer, I wanted to go to the beach.", fr:"L’été dernier, je voulais aller à la plage."},
    {en:"I started on Monday morning with my suitcase.", fr:"Je suis parti le lundi matin avec ma valise."},
    {en:"On Friday, I arrived at the end of my street.", fr:"Le vendredi, je suis arrivé au bout de ma rue."},
    {en:"I was tired, so I stopped for a cup of tea.", fr:"J’étais fatigué, alors je me suis arrêté pour boire une tasse de thé."},
    {en:"I met a snail there, and he was very fast!", fr:"J’y ai rencontré un escargot, et il était très rapide !"},
    {en:"I didn't see the beach, but it was a wonderful holiday.", fr:"Je n’ai pas vu la plage, mais c’étaient de merveilleuses vacances."}
   ],
   questions:[
    {q:"Where did Moss want to go?", qfr:"Où Moss voulait-il aller ?", r:"To the beach", faux:["To the airport", "To the mountains"], preuve:1, pourquoi:"« I wanted to go to the beach » : beach = plage."},
    {q:"When did he arrive at the end of his street?", qfr:"Quand est-il arrivé au bout de sa rue ?", r:"On Friday", faux:["On Monday", "On Sunday"], preuve:3, pourquoi:"« On Friday, I arrived at the end of my street ». Le lundi, c’était le départ !"},
    {q:"Why did he stop?", qfr:"Pourquoi s’est-il arrêté ?", r:"Because he was tired", faux:["Because he was lost", "Because it was cold"], preuve:4, pourquoi:"« I was tired, so I stopped » : so indique la conséquence, il était fatigué."},
    {q:"Who was very fast?", qfr:"Qui était très rapide ?", r:"A snail", faux:["Moss", "A dog"], preuve:5, pourquoi:"« I met a snail there, and he was very fast » : un escargot… rapide pour Moss !"}
   ]
  }
 ],
 boss:{
  id:"hush",
  avant:[
   {qui:"hush", en:"Shhh. I can hear your shoes. I can hear your hearts. It is too loud.", fr:"Chhht. J’entends vos chaussures. J’entends vos cœurs. C’est trop bruyant."},
   {qui:"iris", en:"Give us back our voices! Why do you want this terrible silence?", fr:"Rends-nous nos voix ! Pourquoi veux-tu cet affreux silence ?"},
   {qui:"hush", en:"Because silence never laughs at you.", fr:"Parce que le silence ne se moque jamais de toi."},
   {qui:"nana", en:"Oh dear. That is a very sad answer.", fr:"Oh là là. Voilà une réponse bien triste."},
   {qui:"pip", en:"{NOM}, don't be scared of mistakes. Speak! Shout! Sing!", fr:"{NOM}, n’aie pas peur des erreurs. Parle ! Crie ! Chante !"}
  ],
  apres:[
   {qui:"hush", en:"My mask! It's broken! Don't look at me. Please, don't laugh…", fr:"Mon masque ! Il est cassé ! Ne me regardez pas. S’il vous plaît, ne riez pas…"},
   {qui:"hush", en:"When I was ten, there was a big dinner with three hundred people. I wanted to say: “I love your SOUP!”", fr:"Quand j’avais dix ans, il y a eu un grand dîner avec trois cents personnes. Je voulais dire : « J’adore votre SOUPE ! »"},
   {qui:"hush", en:"But I said: “I love your SOAP!” Everybody laughed. So I stopped talking. And then I stopped everybody.", fr:"Mais j’ai dit : « J’adore votre SAVON ! » Tout le monde a ri. Alors j’ai arrêté de parler. Et ensuite, j’ai fait taire tout le monde."},
   {qui:"pip", en:"Is that all? On my first day at sea, I saw a ship and I shouted: “SHEEP!”", fr:"C’est tout ? Mon premier jour en mer, j’ai vu un navire (ship) et j’ai crié : « MOUTON ! » (sheep)"},
   {qui:"moss", en:"A mistake is only a word that is learning to swim.", fr:"Une erreur, c’est juste un mot qui apprend à nager."},
   {qui:"hush", en:"So… can I try again? I… love… your… SOAP! Oh no!", fr:"Alors… je peux réessayer ? J’adore… votre… SAVON ! Oh non !"},
   {qui:"iris", en:"Ha ha! It's OK! We aren't laughing at you. We are laughing with you!", fr:"Ha ha ! Ce n’est rien ! On ne rit pas de toi. On rit avec toi !"},
   {qui:"hush", en:"Ha… ha ha! It IS funny! Take the last echo shell, {NOM}. And please, open all the bottles!", fr:"Ha… ha ha ! C’est VRAI que c’est drôle ! Prends le dernier coquillage-écho, {NOM}. Et s’il te plaît, ouvre toutes les bouteilles !"}
  ],
  piques:[
   {en:"Shhh. Even your eyebrows are noisy.", fr:"Chhht. Même tes sourcils font du bruit."},
   {en:"One little mistake, and everybody laughs. Stop talking!", fr:"Une petite erreur, et tout le monde rit. Arrête de parler !"},
   {en:"Is that a drum? Is that an OCTOPUS with a drum?", fr:"C’est un tambour ? C’est une PIEUVRE avec un tambour ?"},
   {en:"Your words are… warm. Stop it at once!", fr:"Tes mots sont… chauds. Arrête ça tout de suite !"}
  ]
 },
 recrue:null,
 epilogue:[
  {qui:"iris", en:"Listen! The voices are flying home. All the islands are singing!", fr:"Écoutez ! Les voix rentrent chez elles. Toutes les îles chantent !"},
  {qui:"hush", en:"Marge and I are opening a little shop: “Soup and Soap”. Please don't eat the wrong one.", fr:"Marge et moi, nous ouvrons une petite boutique : « Soupe et Savon ». Merci de ne pas vous tromper en mangeant."},
  {qui:"bolt", en:"I'm not crying. I'm a cloud. This is rain.", fr:"Je ne pleure pas. Je suis un nuage. C’est de la pluie."},
  {qui:"rook", en:"Wait! There are more bottles out there, on the open sea. And they aren't on my map!", fr:"Attendez ! Il y a encore des bouteilles là-bas, en pleine mer. Et elles ne sont pas sur ma carte !"},
  {qui:"nana", en:"An adventure without a map? That's my favourite kind.", fr:"Une aventure sans carte ? Ce sont mes préférées."},
  {qui:"tess", en:"I repaired the Marmalade. She is ready to go… and only a little bit on fire.", fr:"J’ai réparé le Marmalade. Il est prêt à partir… et il ne brûle qu’un tout petit peu."},
  {qui:"pip", en:"So, Captain, new words are waiting for us. Where are we going?", fr:"Alors, capitaine, de nouveaux mots nous attendent. Où allons-nous ?"},
  {qui:"hero", en:"Everywhere!", fr:"Partout !"}
 ]
});
