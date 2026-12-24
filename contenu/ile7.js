// Fogtown — contenu pédagogique (données pures)
window.ILES = window.ILES || [];
ILES.push({
 num:7,
 id:"fog",
 nom:"Fogtown",
 sousTitre:"La ville dans la brume",
 theme:"La ville, les transports, les métiers, les directions ; décrire ce qui se passe et poser des questions",
 arrivee:[
  {qui:"pip", en:"I can't see my beak! Is this Fogtown, or the inside of a pillow?", fr:"Je ne vois même plus mon bec ! C’est Fogtown, ou l’intérieur d’un oreiller ?"},
  {qui:"sam", en:"Ding, ding! Careful! A tram is coming! I'm Sam, the driver.", fr:"Ding, ding ! Attention ! Un tram arrive ! Je suis Sam, la conductrice."},
  {qui:"sam", en:"Miss Murk is hiding our street signs in the fog. And our question words, too!", fr:"Miss Murk cache nos panneaux de rue dans le brouillard. Et nos mots interrogatifs aussi !"},
  {qui:"hero", en:"So nobody can ask the way?", fr:"Alors personne ne peut demander son chemin ?"},
  {qui:"sam", en:"Nobody! My passengers are going round and round. That man can't find his house. He left it on Tuesday!", fr:"Personne ! Mes passagers tournent en rond. Cet homme ne trouve plus sa maison. Il l’a quittée mardi !"},
  {qui:"odette", en:"Fog? Lost people? This is a job for a lighthouse keeper.", fr:"Du brouillard ? Des gens perdus ? Voilà un travail pour une gardienne de phare."},
  {qui:"pip", en:"Hold my wing, {NOM}, and let's ask some questions!", fr:"Tiens-moi l’aile, {NOM}, et allons poser des questions !"}
 ],
 lots:[
  {
   id:"fog-1",
   nom:"Les lieux de la ville",
   mots:[
    {id:"fog-town", en:"town", fr:"ville", e:null, alt:["city"], ph:"Fogtown is a strange town.", phfr:"Fogtown est une ville étrange.", astuce:"town = ville, city = grande ville."},
    {id:"fog-street", en:"street", fr:"rue", e:null, alt:[], ph:"Our street is very long.", phfr:"Notre rue est très longue.", astuce:""},
    {id:"fog-market", en:"market", fr:"marché", e:null, alt:[], ph:"I buy fish at the market.", phfr:"J’achète du poisson au marché.", astuce:""},
    {id:"fog-station", en:"station", fr:"gare", e:null, alt:["train station", "railway station"], ph:"The train is at the station.", phfr:"Le train est à la gare.", astuce:"Plus précis : train station."},
    {id:"fog-hospital", en:"hospital", fr:"hôpital", e:"🏥", alt:[], ph:"The hospital is near the park.", phfr:"L’hôpital est près du parc.", astuce:"Notre accent circonflexe cache un S : hôpital, hospital !"},
    {id:"fog-library", en:"library", fr:"bibliothèque", e:null, alt:[], ph:"Be quiet in the library!", phfr:"Ne fais pas de bruit dans la bibliothèque !", astuce:"Faux ami ! Une librairie, c’est « a bookshop »."},
    {id:"fog-bakery", en:"bakery", fr:"boulangerie", e:null, alt:[], ph:"The bakery smells so good!", phfr:"La boulangerie sent si bon !", astuce:""},
    {id:"fog-museum", en:"museum", fr:"musée", e:null, alt:[], ph:"There is a mummy in the museum.", phfr:"Il y a une momie dans le musée.", astuce:"Se prononce « miou-zi-eum »."},
    {id:"fog-church", en:"church", fr:"église", e:"⛪", alt:[], ph:"The church has got two bells.", phfr:"L’église a deux cloches.", astuce:""},
    {id:"fog-castle", en:"castle", fr:"château", e:"🏰", alt:[], ph:"The castle is on the hill.", phfr:"Le château est sur la colline.", astuce:"Le T est muet : « ka-seul »."},
    {id:"fog-bridge", en:"bridge", fr:"pont", e:"🌉", alt:[], ph:"A cat is sleeping on the bridge.", phfr:"Un chat dort sur le pont.", astuce:""},
    {id:"fog-post-office", en:"post office", fr:"poste (bureau de)", e:null, alt:[], ph:"I send letters from the post office.", phfr:"J’envoie des lettres depuis la poste.", astuce:""},
    {id:"fog-swimming-pool", en:"swimming pool", fr:"piscine", e:null, alt:["pool"], ph:"There is a shark in the swimming pool!", phfr:"Il y a un requin dans la piscine !", astuce:""},
    {id:"fog-square", en:"square", fr:"place (en ville)", e:null, alt:[], ph:"We meet in the square.", phfr:"On se retrouve sur la place.", astuce:"square, c’est aussi un carré."},
    {id:"fog-building", en:"building", fr:"bâtiment", e:"🏢", alt:[], ph:"This building has got ten floors.", phfr:"Ce bâtiment a dix étages.", astuce:"Le U est muet : « bil-ding »."},
    {id:"fog-cinema", en:"cinema", fr:"cinéma", e:null, alt:["movie theater"], ph:"Let's go to the cinema!", phfr:"Allons au cinéma !", astuce:"En anglais américain : movie theater."}
   ]
  },
  {
   id:"fog-2",
   nom:"En route !",
   mots:[
    {id:"fog-car", en:"car", fr:"voiture", e:"🚗", alt:[], ph:"My car is very small.", phfr:"Ma voiture est très petite.", astuce:"Faux ami ! Un car, pour voyager, c’est « a coach »."},
    {id:"fog-bus", en:"bus", fr:"bus", e:"🚌", alt:[], ph:"The bus is red.", phfr:"Le bus est rouge.", astuce:"Au pluriel : buses."},
    {id:"fog-bus-stop", en:"bus stop", fr:"arrêt de bus", e:"🚏", alt:[], ph:"I'm waiting at the bus stop.", phfr:"J’attends à l’arrêt de bus.", astuce:""},
    {id:"fog-tram", en:"tram", fr:"tramway", e:"🚋", alt:[], ph:"Sam's tram is late.", phfr:"Le tramway de Sam est en retard.", astuce:""},
    {id:"fog-train", en:"train", fr:"train", e:"🚆", alt:[], ph:"This train goes to the sea.", phfr:"Ce train va à la mer.", astuce:"Même mot, mais on prononce « tréïne »."},
    {id:"fog-plane", en:"plane", fr:"avion", e:"✈️", alt:["aeroplane", "airplane"], ph:"A puffin is not a plane!", phfr:"Un macareux n’est pas un avion !", astuce:""},
    {id:"fog-boat", en:"boat", fr:"bateau", e:"⛵", alt:[], ph:"Our boat is called the Marmalade.", phfr:"Notre bateau s’appelle le Marmalade.", astuce:"Le « oa » se prononce « oh-ou »."},
    {id:"fog-bike", en:"bike", fr:"vélo", e:"🚲", alt:["bicycle"], ph:"I go to school by bike.", phfr:"Je vais à l’école à vélo.", astuce:"by + transport : by bike, by bus, by train."},
    {id:"fog-motorbike", en:"motorbike", fr:"moto", e:"🏍️", alt:["motorcycle"], ph:"Nana has got a fast motorbike.", phfr:"Nana a une moto rapide.", astuce:""},
    {id:"fog-lorry", en:"lorry", fr:"camion", e:"🚚", alt:["truck"], ph:"The lorry is full of cheese.", phfr:"Le camion est plein de fromage.", astuce:"En anglais américain : truck."},
    {id:"fog-underground", en:"underground", fr:"métro", e:"🚇", alt:["tube", "subway", "metro"], ph:"The underground is under the city.", phfr:"Le métro est sous la ville.", astuce:"under + ground : sous le sol. À Londres, on dit aussi « the Tube »."},
    {id:"fog-ticket", en:"ticket", fr:"billet, ticket", e:"🎫", alt:[], ph:"I'd like a ticket to the castle.", phfr:"Je voudrais un billet pour le château.", astuce:""},
    {id:"fog-road", en:"road", fr:"route", e:"🛣️", alt:[], ph:"Look before you cross the road.", phfr:"Regarde avant de traverser la route.", astuce:""},
    {id:"fog-traffic-lights", en:"traffic lights", fr:"feux (de circulation)", e:"🚦", alt:[], ph:"The traffic lights are red.", phfr:"Les feux sont rouges.", astuce:""},
    {id:"fog-drive", en:"drive", fr:"conduire", e:null, alt:[], ph:"I can't drive a tram.", phfr:"Je ne sais pas conduire un tram.", astuce:""},
    {id:"fog-on-foot", en:"on foot", fr:"à pied", e:null, alt:[], ph:"We go to the market on foot.", phfr:"Nous allons au marché à pied.", astuce:"Avec ON, alors qu’on dit BY bus, BY car."}
   ]
  },
  {
   id:"fog-3",
   nom:"Les métiers",
   mots:[
    {id:"fog-job", en:"job", fr:"métier", e:null, alt:[], ph:"I'm a pirate. It's a great job!", phfr:"Je suis pirate. C’est un super métier !", astuce:""},
    {id:"fog-doctor", en:"doctor", fr:"médecin", e:"👩‍⚕️", alt:[], ph:"The doctor is very kind.", phfr:"Le médecin est très gentil.", astuce:"Toujours avec un article : she is A doctor."},
    {id:"fog-nurse", en:"nurse", fr:"infirmier, infirmière", e:null, alt:[], ph:"My brother is a nurse.", phfr:"Mon frère est infirmier.", astuce:"Le même mot pour un homme ou une femme."},
    {id:"fog-vet", en:"vet", fr:"vétérinaire", e:null, alt:["veterinarian"], ph:"The vet likes turtles.", phfr:"Le vétérinaire aime les tortues.", astuce:""},
    {id:"fog-firefighter", en:"firefighter", fr:"pompier, pompière", e:"👩‍🚒", alt:["fireman", "firewoman"], ph:"The firefighter has got a big helmet.", phfr:"Le pompier a un grand casque.", astuce:"fire = feu, fighter = combattant."},
    {id:"fog-police-officer", en:"police officer", fr:"policier, policière", e:"👮", alt:["policeman", "policewoman"], ph:"The police officer is looking for a thief.", phfr:"La policière cherche un voleur.", astuce:""},
    {id:"fog-farmer", en:"farmer", fr:"agriculteur, agricultrice", e:"👩‍🌾", alt:[], ph:"The farmer has got fifty sheep.", phfr:"L’agriculteur a cinquante moutons.", astuce:""},
    {id:"fog-cook", en:"cook", fr:"cuisinier, cuisinière", e:"👩‍🍳", alt:["chef"], ph:"The cook is making soup.", phfr:"La cuisinière prépare une soupe.", astuce:"Piège : « a cooker », c’est l’appareil pour cuire !"},
    {id:"fog-baker", en:"baker", fr:"boulanger, boulangère", e:null, alt:[], ph:"The baker makes hot bread.", phfr:"Le boulanger fait du pain chaud.", astuce:""},
    {id:"fog-driver", en:"driver", fr:"conducteur, conductrice", e:null, alt:[], ph:"Sam is a tram driver.", phfr:"Sam est conductrice de tram.", astuce:"drive + r : celui ou celle qui conduit."},
    {id:"fog-sailor", en:"sailor", fr:"marin", e:null, alt:[], ph:"This sailor can't swim!", phfr:"Ce marin ne sait pas nager !", astuce:"De la même famille que sail, la voile."},
    {id:"fog-builder", en:"builder", fr:"maçon, maçonne", e:"👷", alt:[], ph:"The builder is on the roof.", phfr:"Le maçon est sur le toit.", astuce:"build = construire."},
    {id:"fog-waiter", en:"waiter", fr:"serveur (au restaurant)", e:null, alt:[], ph:"The waiter has got my soup.", phfr:"Le serveur a ma soupe.", astuce:"Pour une femme, on dit « waitress »."},
    {id:"fog-actor", en:"actor", fr:"acteur, actrice", e:null, alt:["actress"], ph:"My cat is a brilliant actor.", phfr:"Mon chat est un acteur génial.", astuce:"Pour une femme : actor ou actress."},
    {id:"fog-hairdresser", en:"hairdresser", fr:"coiffeur, coiffeuse", e:null, alt:[], ph:"Bolt is scared of the hairdresser.", phfr:"Bolt a peur du coiffeur.", astuce:"hair = cheveux."},
    {id:"fog-scientist", en:"scientist", fr:"scientifique", e:"👩‍🔬", alt:[], ph:"The scientist has got a green potion.", phfr:"La scientifique a une potion verte.", astuce:""}
   ]
  },
  {
   id:"fog-4",
   nom:"Demander son chemin",
   mots:[
    {id:"fog-left", en:"left", fr:"gauche", e:"⬅️", alt:[], ph:"Look left, Pip!", phfr:"Regarde à gauche, Pip !", astuce:""},
    {id:"fog-right", en:"right", fr:"droite", e:"➡️", alt:[], ph:"The bank is on the right.", phfr:"La banque est sur la droite.", astuce:"right veut aussi dire « juste ». Le GH est muet."},
    {id:"fog-straight-on", en:"straight on", fr:"tout droit", e:"⬆️", alt:["straight ahead"], ph:"Go straight on to the square.", phfr:"Va tout droit jusqu’à la place.", astuce:""},
    {id:"fog-turn", en:"turn", fr:"tourner", e:null, alt:[], ph:"Turn left at the bakery.", phfr:"Tourne à gauche à la boulangerie.", astuce:""},
    {id:"fog-cross", en:"cross", fr:"traverser", e:null, alt:[], ph:"Cross the bridge, then stop.", phfr:"Traverse le pont, puis arrête-toi.", astuce:"a cross, c’est aussi une croix."},
    {id:"fog-follow", en:"follow", fr:"suivre", e:null, alt:[], ph:"Follow that tram!", phfr:"Suivez ce tram !", astuce:""},
    {id:"fog-corner", en:"corner", fr:"coin (de la rue)", e:null, alt:[], ph:"The café is on the corner.", phfr:"Le café est au coin de la rue.", astuce:"Au football, on tire un « corner » depuis le coin !"},
    {id:"fog-opposite", en:"opposite", fr:"en face de", e:null, alt:[], ph:"The museum is opposite the park.", phfr:"Le musée est en face du parc.", astuce:"Sans « of » : opposite the park."},
    {id:"fog-near", en:"near", fr:"près de", e:null, alt:["close to"], ph:"Is there a bakery near here?", phfr:"Y a-t-il une boulangerie près d’ici ?", astuce:"Sans « of » non plus : near the park."},
    {id:"fog-far", en:"far", fr:"loin", e:null, alt:[], ph:"The castle isn't far.", phfr:"Le château n’est pas loin.", astuce:""},
    {id:"fog-lost", en:"lost", fr:"perdu", e:null, alt:[], ph:"Excuse me, I'm lost.", phfr:"Excusez-moi, je suis perdue.", astuce:""},
    {id:"fog-map", en:"map", fr:"plan, carte (géographique)", e:"🗺️", alt:[], ph:"Rook has got a map in his pocket.", phfr:"Rook a une carte dans sa poche.", astuce:""},
    {id:"fog-north", en:"north", fr:"nord", e:null, alt:[], ph:"It is cold in the north.", phfr:"Il fait froid dans le nord.", astuce:""},
    {id:"fog-south", en:"south", fr:"sud", e:null, alt:[], ph:"The birds fly south.", phfr:"Les oiseaux volent vers le sud.", astuce:""},
    {id:"fog-east", en:"east", fr:"est (direction)", e:null, alt:[], ph:"The sun is in the east.", phfr:"Le soleil est à l’est.", astuce:""},
    {id:"fog-west", en:"west", fr:"ouest", e:null, alt:[], ph:"Our ship is sailing west.", phfr:"Notre navire vogue vers l’ouest.", astuce:""}
   ]
  }
 ],
 grammaire:[
  {
   id:"being",
   nom:"Le présent en be + -ing",
   lecon:{
    regle:"Pour dire ce qui se passe <b>en ce moment</b>, on utilise <b>am / is / are + verbe en -ing</b> : I <b>am waiting</b>. Pour dire non, on ajoute <b>not</b> : he <b>isn’t</b> sleeping. Pour poser une question, on met be <b>devant</b> le sujet : <b>Are</b> you coming? Attention à l’orthographe : danc<b>e</b> → dancing, si<b>t</b> → si<b>tt</b>ing.",
    exemples:[
     {en:"I am looking for the station.", fr:"Je cherche la gare (en ce moment)."},
     {en:"Sam is driving the tram.", fr:"Sam conduit le tram."},
     {en:"They aren't sleeping.", fr:"Ils ne dorment pas."},
     {en:"What are you doing?", fr:"Qu’est-ce que tu fais ?"}
    ],
    piege:"Il faut les DEUX morceaux : « I waiting » ou « I am wait » ne marchent pas, c’est « I am waiting »."
   },
   trous:[
    {q:"I ___ waiting for the tram.", r:"am", faux:["is", "are"], fr:"J’attends le tram.", pourquoi:"Avec I, le verbe be devient am : I am waiting.", n:1},
    {q:"Sam is ___ the tram.", r:"driving", faux:["drive", "drives"], fr:"Sam conduit le tram en ce moment.", pourquoi:"Après is, pour une action en cours, le verbe prend -ing : driving.", n:1},
    {q:"They ___ crossing the bridge.", r:"are", faux:["is", "am"], fr:"Ils traversent le pont.", pourquoi:"Avec they, le verbe be devient are.", n:1},
    {q:"Look! Pip ___ reading the map.", r:"is", faux:["are", "does"], fr:"Regarde ! Pip lit la carte.", pourquoi:"Pip = he, donc he is reading.", n:1},
    {q:"We are ___ left.", r:"turning", faux:["turn", "turns"], fr:"Nous tournons à gauche.", pourquoi:"Après are, l’action en cours se dit avec -ing : turning.", n:1},
    {q:"Rook is ___ a ticket.", r:"buying", faux:["buy", "buys"], fr:"Rook achète un billet en ce moment.", pourquoi:"is + verbe en -ing : he is buying.", n:1},
    {q:"What ___ you doing?", r:"are", faux:["do", "is"], fr:"Qu’est-ce que tu fais ?", pourquoi:"doing se termine par -ing : il lui faut le verbe be, donc are avec you.", n:2},
    {q:"Odette is ___ in the square.", r:"dancing", faux:["danceing", "dance"], fr:"Odette danse sur la place.", pourquoi:"Quand le verbe finit par un e muet, il disparaît devant -ing : dancing.", n:2},
    {q:"Bolt is ___ on my hat!", r:"sitting", faux:["siting", "sit"], fr:"Bolt est assis sur mon chapeau !", pourquoi:"sit double son t devant -ing : sitting.", n:2},
    {q:"I ___ sleeping, I'm thinking!", r:"am not", faux:["don't", "not"], fr:"Je ne dors pas, je réfléchis !", pourquoi:"Avec un verbe en -ing, on dit non avec be + not : I am not sleeping.", n:2},
    {q:"___ Juno singing in the library?", r:"Is", faux:["Does", "Are"], fr:"Est-ce que Juno chante dans la bibliothèque ?", pourquoi:"singing a besoin du verbe be : Is Juno singing?", n:2},
    {q:"Sam ___ working today.", r:"isn't", faux:["doesn't", "aren't"], fr:"Sam ne travaille pas aujourd’hui.", pourquoi:"Sam = she et le verbe est en -ing : she isn’t working.", n:2},
    {q:"Listen! Juno ___ the drums.", r:"is playing", faux:["plays", "playing"], fr:"Écoute ! Juno joue de la batterie.", pourquoi:"Listen! montre que ça se passe maintenant : is + playing.", n:3},
    {q:"Tess usually walks, but today she ___ her bike.", r:"is riding", faux:["rides", "riding"], fr:"D’habitude, Tess marche, mais aujourd’hui elle est à vélo.", pourquoi:"usually parle d’une habitude ; today, c’est en ce moment : is riding.", n:3},
    {q:"“Are you coming?” “Yes, I ___.”", r:"am", faux:["do", "coming"], fr:"– Tu viens ? – Oui.", pourquoi:"On répond avec le verbe be de la question : Are you…? Yes, I am.", n:3},
    {q:"The baker gets up at four every day, but right now he ___.", r:"is sleeping", faux:["sleeps", "sleeping"], fr:"Le boulanger se lève à quatre heures tous les jours, mais là, il dort.", pourquoi:"right now = en ce moment, donc be + -ing : he is sleeping.", n:3}
   ],
   ordres:[
    {en:"I am reading.", fr:"Je suis en train de lire.", n:1},
    {en:"She is driving a bus.", fr:"Elle conduit un bus.", n:1},
    {en:"Are they crossing the road?", fr:"Est-ce qu’ils traversent la route ?", n:1},
    {en:"They aren't working.", fr:"Ils ne travaillent pas.", n:1},
    {en:"Sam is looking for her glasses.", fr:"Sam cherche ses lunettes.", n:2},
    {en:"Is the vet talking to Moss?", fr:"Est-ce que le vétérinaire parle à Moss ?", n:2},
    {en:"The doctor isn't eating his lunch.", fr:"Le médecin ne mange pas son déjeuner.", n:2},
    {en:"The cats are following the baker.", fr:"Les chats suivent le boulanger.", n:2},
    {en:"Why is Bolt hiding under the tram?", fr:"Pourquoi Bolt se cache-t-il sous le tram ?", n:3},
    {en:"Who is playing the drums in the library?", fr:"Qui joue de la batterie dans la bibliothèque ?", n:3}
   ]
  },
  {
   id:"motsinterrogatifs",
   nom:"Les mots interrogatifs",
   lecon:{
    regle:"<b>Who</b> = qui, <b>What</b> = que / quel, <b>Where</b> = où, <b>When</b> = quand, <b>Why</b> = pourquoi, <b>How</b> = comment. Le mot interrogatif se place <b>en premier</b>, puis vient l’auxiliaire (is, are, do, does), puis le sujet : <b>Where does</b> Sam live? Mais quand Who est lui-même le sujet, pas de do ni does : <b>Who drives</b> the tram? How forme aussi des équipes : <b>How old</b>, <b>How far</b>, <b>How often</b>…",
    exemples:[
     {en:"Where is the station?", fr:"Où est la gare ?"},
     {en:"Who is that man?", fr:"Qui est cet homme ?"},
     {en:"Why are you crying?", fr:"Pourquoi pleures-tu ?"},
     {en:"When does the bus leave?", fr:"Quand le bus part-il ?"}
    ],
    piege:"Who et Where se ressemblent, mais Who = QUI et Where = OÙ. Pense à here (ici), caché dans wHERE !"
   },
   trous:[
    {q:"“___ is the station?” “Near the bank.”", r:"Where", faux:["What", "Who"], fr:"– Où est la gare ? – Près de la banque.", pourquoi:"La réponse donne un lieu : on demande où, Where.", n:1},
    {q:"“___ is that woman?” “She's the baker.”", r:"Who", faux:["Where", "When"], fr:"– Qui est cette femme ? – C’est la boulangère.", pourquoi:"La réponse donne une personne : on demande qui, Who.", n:1},
    {q:"“___ are you eating?” “A crumpet.”", r:"What", faux:["When", "Where"], fr:"– Qu’est-ce que tu manges ? – Un crumpet.", pourquoi:"La réponse donne une chose : on demande quoi, What.", n:1},
    {q:"“___ is the next train?” “At ten o'clock.”", r:"When", faux:["Where", "Who"], fr:"– Quand est le prochain train ? – À dix heures.", pourquoi:"La réponse donne une heure : on demande quand, When.", n:1},
    {q:"“___ are you crying?” “Because I'm lost!”", r:"Why", faux:["When", "Where"], fr:"– Pourquoi pleures-tu ? – Parce que je suis perdue !", pourquoi:"Because répond toujours à Why, pourquoi.", n:1},
    {q:"“___ do you go to school?” “By tram.”", r:"How", faux:["Why", "What"], fr:"– Comment vas-tu à l’école ? – En tram.", pourquoi:"La réponse donne un moyen de transport : on demande comment, How.", n:1},
    {q:"___ old is this castle?", r:"How", faux:["What", "Who"], fr:"Quel âge a ce château ?", pourquoi:"Pour demander l’âge, on dit How old, même pour un château.", n:2},
    {q:"___ colour is the bus?", r:"What", faux:["How", "Who"], fr:"De quelle couleur est le bus ?", pourquoi:"« Quelle couleur » se dit What colour.", n:2},
    {q:"___ does the museum open?", r:"When", faux:["Where", "Who"], fr:"Quand le musée ouvre-t-il ?", pourquoi:"« Quand » se dit When.", n:2},
    {q:"___ drives the tram at night?", r:"Who", faux:["Where", "How"], fr:"Qui conduit le tram la nuit ?", pourquoi:"On cherche une personne : Who.", n:2},
    {q:"___ time does the bus leave?", r:"What", faux:["When", "How"], fr:"À quelle heure le bus part-il ?", pourquoi:"« À quelle heure » se dit What time.", n:2},
    {q:"___ far is the castle?", r:"How", faux:["Where", "What"], fr:"À quelle distance est le château ?", pourquoi:"Pour une distance, on dit How far, mot à mot « combien loin ».", n:2},
    {q:"Where ___ you going?", r:"are", faux:["do", "is"], fr:"Où vas-tu ?", pourquoi:"going est en -ing : il lui faut le verbe be, are avec you.", n:3},
    {q:"What ___ your parents do?", r:"do", faux:["are", "does"], fr:"Quel métier font tes parents ?", pourquoi:"your parents = they : on pose la question avec do.", n:3},
    {q:"Why ___ the tram stop here?", r:"does", faux:["is", "do"], fr:"Pourquoi le tram s’arrête-t-il ici ?", pourquoi:"the tram = it, et stop n’a pas de -ing : c’est does.", n:3},
    {q:"Where ___ Sam live?", r:"does", faux:["do", "is"], fr:"Où habite Sam ?", pourquoi:"Sam = she : après le mot interrogatif, on met does.", n:3}
   ],
   ordres:[
    {en:"Where is my octopus?", fr:"Où est ma pieuvre ?", n:1},
    {en:"Who is your dentist?", fr:"Qui est ton dentiste ?", n:1},
    {en:"Why are you lost?", fr:"Pourquoi es-tu perdue ?", n:1},
    {en:"When is the party?", fr:"Quand est la fête ?", n:1},
    {en:"How old is this little church?", fr:"Quel âge a cette petite église ?", n:2},
    {en:"What time does the museum open?", fr:"À quelle heure ouvre le musée ?", n:2},
    {en:"Where are the pirates going?", fr:"Où vont les pirates ?", n:2},
    {en:"Who is driving the red bus?", fr:"Qui conduit le bus rouge ?", n:2},
    {en:"Why is your octopus wearing eight different socks?", fr:"Pourquoi ta pieuvre porte-t-elle huit chaussettes différentes ?", n:3},
    {en:"What are you doing with my best umbrella?", fr:"Que fais-tu avec mon meilleur parapluie ?", n:3}
   ]
  },
  {
   id:"demonstratifs",
   nom:"This, that, these, those",
   lecon:{
    regle:"Pour montrer quelque chose <b>près de soi</b> : <b>this</b> (un seul) et <b>these</b> (plusieurs). Pour montrer quelque chose <b>plus loin</b> : <b>that</b> (un seul) et <b>those</b> (plusieurs). Astuce : <b>here</b> (ici) va avec this et these, <b>over there</b> (là-bas) va avec that et those.",
    exemples:[
     {en:"This is my ticket.", fr:"Voici mon billet."},
     {en:"That tram is old.", fr:"Ce tram, là-bas, est vieux."},
     {en:"These shoes are wet.", fr:"Ces chaussures-ci sont mouillées."},
     {en:"Who are those people?", fr:"Qui sont ces gens, là-bas ?"}
    ],
    piege:"this se dit avec un « i » bref, these avec un long « iii ». En français, « ces » ne dit pas si c’est près ou loin ; l’anglais, si !"
   },
   trous:[
    {q:"___ is my tram, right here!", r:"This", faux:["These", "Those"], fr:"Voici mon tram, juste ici !", pourquoi:"Un seul tram, tout près : this.", n:1},
    {q:"___ are my tickets, right here.", r:"These", faux:["This", "That"], fr:"Voici mes billets, juste ici.", pourquoi:"Plusieurs billets, tout près : these.", n:1},
    {q:"Look at ___ castle over there!", r:"that", faux:["these", "this"], fr:"Regarde ce château, là-bas !", pourquoi:"Un seul château, au loin (over there) : that.", n:1},
    {q:"Look at ___ birds over there!", r:"those", faux:["that", "this"], fr:"Regarde ces oiseaux, là-bas !", pourquoi:"Plusieurs oiseaux, au loin : those.", n:1},
    {q:"___ map here is very old.", r:"This", faux:["Those", "These"], fr:"Cette carte-ci est très vieille.", pourquoi:"Une seule carte, ici : this.", n:1},
    {q:"Are ___ your keys, over there?", r:"those", faux:["this", "that"], fr:"Est-ce que ce sont tes clés, là-bas ?", pourquoi:"Plusieurs clés, là-bas : those.", n:1},
    {q:"I want ___ hat here, not that one.", r:"this", faux:["these", "those"], fr:"Je veux ce chapeau-ci, pas celui-là.", pourquoi:"Un seul chapeau, tout près : this, le contraire de that.", n:2},
    {q:"___ buses over there are very old.", r:"Those", faux:["That", "These"], fr:"Ces bus, là-bas, sont très vieux.", pourquoi:"Plusieurs bus, au loin : those.", n:2},
    {q:"What's ___ in my hand? A frog!", r:"this", faux:["these", "those"], fr:"Qu’est-ce que c’est que ça, dans ma main ? Une grenouille !", pourquoi:"Une seule chose, dans ma main, donc tout près : this.", n:2},
    {q:"These ___ are very heavy.", r:"bags", faux:["bag", "bag's"], fr:"Ces sacs sont très lourds.", pourquoi:"Après these, le nom est au pluriel : bags.", n:2},
    {q:"___ police officers here are lost!", r:"These", faux:["This", "Those"], fr:"Ces policiers-ci sont perdus !", pourquoi:"Ils sont plusieurs et tout près (here) : these.", n:2},
    {q:"This ___ goes to the castle.", r:"street", faux:["streets", "roads"], fr:"Cette rue va au château.", pourquoi:"Après this, le nom est au singulier : street.", n:2},
    {q:"Those ___ the doctor's boots.", r:"are", faux:["is", "be"], fr:"Ce sont les bottes du médecin, là-bas.", pourquoi:"those est un pluriel : il va avec are.", n:3},
    {q:"Who are ___ people over there?", r:"those", faux:["that", "these"], fr:"Qui sont ces gens, là-bas ?", pourquoi:"people est un pluriel (sans -s !) et ils sont loin : those people.", n:3},
    {q:"Is ___ your boat, the small one over there?", r:"that", faux:["those", "these"], fr:"C’est ton bateau, le petit là-bas ?", pourquoi:"Un seul bateau, au loin : that.", n:3},
    {q:"___ trousers here are too big for Pip.", r:"These", faux:["This", "That"], fr:"Ce pantalon-ci est trop grand pour Pip.", pourquoi:"trousers est toujours au pluriel en anglais : these trousers.", n:3}
   ],
   ordres:[
    {en:"This is my street.", fr:"Voici ma rue.", n:1},
    {en:"Those buses are red.", fr:"Ces bus, là-bas, sont rouges.", n:1},
    {en:"Are these your gloves?", fr:"Est-ce que ce sont tes gants ?", n:1},
    {en:"That bridge is old.", fr:"Ce pont, là-bas, est vieux.", n:1},
    {en:"This tram goes to the castle.", fr:"Ce tram va au château.", n:2},
    {en:"Are those strange people your friends?", fr:"Est-ce que ces gens étranges sont tes amis ?", n:2},
    {en:"These sailors are looking for Nana.", fr:"Ces marins cherchent Nana.", n:2},
    {en:"Is that old man a pirate?", fr:"Est-ce que ce vieil homme est un pirate ?", n:2},
    {en:"That man with the umbrella is my dentist.", fr:"Cet homme avec le parapluie est mon dentiste.", n:3},
    {en:"Why are those firefighters wearing pink pyjamas?", fr:"Pourquoi ces pompiers portent-ils des pyjamas roses ?", n:3}
   ]
  }
 ],
 dialogues:[
  {
   id:"fog-d1",
   titre:"Où est la gare ?",
   qui:"sam",
   tours:[
    {qui:"sam", en:"Hello! You look lost. Can I help you?", fr:"Bonjour ! Tu as l’air perdue. Je peux t’aider ?"},
    {
     consigne:"Dis que tu cherches la gare.",
     choix:[
      {en:"Yes, please. I looking for the station.", ok:false, fr:"", pourquoi:"Il manque le verbe be : I’m looking for."},
      {en:"Yes, please. I'm looking for the station.", ok:true, fr:"Oui, s’il te plaît. Je cherche la gare."},
      {en:"Yes, please. I'm looking at the station.", ok:false, fr:"Oui, s’il te plaît. Je regarde la gare.", pourquoi:"« look at » = regarder ; « look for » = chercher."}
     ]
    },
    {qui:"sam", en:"The station? Go straight on, then turn left.", fr:"La gare ? Va tout droit, puis tourne à gauche."},
    {
     consigne:"Vérifie : tout droit, puis à gauche ?",
     choix:[
      {en:"Straight on, then right?", ok:false, fr:"Tout droit, puis à droite ?", pourquoi:"« right » veut dire « droite ». Gauche se dit « left »."},
      {en:"Stairs, then left?", ok:false, fr:"L’escalier, puis à gauche ?", pourquoi:"« stairs », c’est l’escalier. Tout droit se dit « straight on »."},
      {en:"Straight on, then left?", ok:true, fr:"Tout droit, puis à gauche ?"}
     ]
    },
    {qui:"sam", en:"That's it! The station is opposite the bakery.", fr:"C’est ça ! La gare est en face de la boulangerie."},
    {
     consigne:"Demande si c’est loin.",
     choix:[
      {en:"Is it far?", ok:true, fr:"C’est loin ?"},
      {en:"Is it fur?", ok:false, fr:"C’est de la fourrure ?", pourquoi:"« fur », c’est la fourrure ! Loin se dit « far »."},
      {en:"It is far?", ok:false, fr:"", pourquoi:"Dans une question, le verbe be passe devant le sujet : Is it far?"}
     ]
    },
    {qui:"sam", en:"No, it isn't. You can walk. Why are you going to the station?", fr:"Non. Tu peux marcher. Pourquoi vas-tu à la gare ?"},
    {
     consigne:"Dis que c’est parce que ton ami attend.",
     choix:[
      {en:"Why my friend is waiting.", ok:false, fr:"", pourquoi:"Pour répondre à « Why », on commence par « Because » : parce que."},
      {en:"Because my friend is waiting.", ok:true, fr:"Parce que mon ami attend."},
      {en:"Because my friend are waiting.", ok:false, fr:"", pourquoi:"my friend = he ou she : on dit « is waiting »."}
     ]
    },
    {qui:"sam", en:"Oh! Is that your friend over there, with the big wool blanket?", fr:"Oh ! C’est ton ami, là-bas, avec la grosse couverture en laine ?"},
    {
     consigne:"Dis que ce n’est pas une couverture, c’est Bolt.",
     choix:[
      {en:"These aren't a blanket, these are Bolt!", ok:false, fr:"", pourquoi:"these est un pluriel. Pour un seul mouton au loin, on dit « that »."},
      {en:"That's a blanket, that's not Bolt!", ok:false, fr:"C’est une couverture, ce n’est pas Bolt !", pourquoi:"C’est l’inverse ! « not » se place dans la partie qui dit non : that’s not a blanket."},
      {en:"That's not a blanket, that's Bolt!", ok:true, fr:"Ce n’est pas une couverture, c’est Bolt !"}
     ]
    },
    {qui:"sam", en:"Oops! Sorry, Bolt. Very nice hair.", fr:"Oups ! Pardon, Bolt. Très belle coiffure."}
   ]
  },
  {
   id:"fog-d2",
   titre:"Dans le tram de Sam",
   qui:"sam",
   tours:[
    {qui:"sam", en:"Ding, ding! Good evening! Where are you going?", fr:"Ding, ding ! Bonsoir ! Où vas-tu ?"},
    {
     consigne:"Dis que tu vas au château.",
     choix:[
      {en:"I'm going to the castle.", ok:true, fr:"Je vais au château."},
      {en:"I going at the castle.", ok:false, fr:"", pourquoi:"Il faut le verbe be devant going, et « to » pour la destination : I’m going to."},
      {en:"I'm eating the castle.", ok:false, fr:"Je mange le château.", pourquoi:"« eating » veut dire « en train de manger » ! Aller se dit « go » : I’m going."}
     ]
    },
    {qui:"sam", en:"This tram goes to the castle. Would you like a ticket?", fr:"Ce tram va au château. Tu voudrais un billet ?"},
    {
     consigne:"Demande deux billets.",
     choix:[
      {en:"Yes, two ticket, please.", ok:false, fr:"", pourquoi:"Avec deux, le nom prend un -s : two tickets."},
      {en:"Yes, two tickets, please.", ok:true, fr:"Oui, deux billets, s’il te plaît."},
      {en:"Yes, too tickets, please.", ok:false, fr:"", pourquoi:"« too » veut dire « aussi » ou « trop ». Le nombre 2 s’écrit « two »."}
     ]
    },
    {qui:"sam", en:"Here you are. Look out of the window! What can you see?", fr:"Voilà. Regarde par la fenêtre ! Que vois-tu ?"},
    {
     consigne:"Dis qu’un pompier danse dans la rue.",
     choix:[
      {en:"A firefighter dancing is in the street.", ok:false, fr:"", pourquoi:"Dans une phrase, is vient avant dancing : a firefighter is dancing."},
      {en:"A baker is dancing in the street.", ok:false, fr:"Un boulanger danse dans la rue.", pourquoi:"« baker », c’est le boulanger. Pompier se dit « firefighter »."},
      {en:"A firefighter is dancing in the street.", ok:true, fr:"Un pompier danse dans la rue."}
     ]
    },
    {qui:"sam", en:"That's my uncle! He loves dancing. What's your job, young traveller?", fr:"C’est mon oncle ! Il adore danser. Quel est ton métier, jeune voyageuse ?"},
    {
     consigne:"Dis que tu es une pirate.",
     choix:[
      {en:"I'm pirate.", ok:false, fr:"", pourquoi:"Pour dire son métier, l’anglais met « a » (ou « an » devant une voyelle) : I’m a pirate, I’m an actor."},
      {en:"I'm a pirate.", ok:true, fr:"Je suis une pirate."},
      {en:"I have a pirate.", ok:false, fr:"J’ai une pirate.", pourquoi:"« I have » veut dire « j’ai ». Pour ton métier, utilise le verbe be : I’m a pirate."}
     ]
    },
    {qui:"sam", en:"A pirate on my tram! And who are those people behind you?", fr:"Une pirate dans mon tram ! Et qui sont ces gens derrière toi ?"},
    {
     consigne:"Dis que c’est ton équipage.",
     choix:[
      {en:"They're my crew.", ok:true, fr:"C’est mon équipage."},
      {en:"Their my crew.", ok:false, fr:"", pourquoi:"Ça se prononce pareil, mais « their » veut dire « leur ». Ici, il faut « they’re » = they are."},
      {en:"There my crew.", ok:false, fr:"", pourquoi:"« there » veut dire « là ». « Ce sont » se dit « they’re » = they are."}
     ]
    },
    {qui:"sam", en:"All aboard, pirates! Next stop: the castle!", fr:"Tout le monde à bord, les pirates ! Prochain arrêt : le château !"}
   ]
  }
 ],
 textes:[
  {
   id:"fog-t1",
   titre:"Le détective et le voleur",
   phrases:[
    {en:"This is Detective Finn. I'm writing this message in the fog.", fr:"Ici le détective Finn. J’écris ce message dans le brouillard."},
    {en:"I'm hiding behind a lorry, opposite the bakery.", fr:"Je me cache derrière un camion, en face de la boulangerie."},
    {en:"A strange man is walking near the bridge.", fr:"Un homme étrange marche près du pont."},
    {en:"He is wearing a long coat, and he is carrying a very big bag.", fr:"Il porte un long manteau, et il transporte un très gros sac."},
    {en:"Now he is opening the bag…", fr:"Maintenant, il ouvre le sac…"},
    {en:"Oh! There are ten little cats in it!", fr:"Oh ! Il y a dix petits chats dedans !"},
    {en:"He isn't a thief. He is a vet!", fr:"Ce n’est pas un voleur. C’est un vétérinaire !"}
   ],
   questions:[
    {q:"Where is the detective hiding?", qfr:"Où le détective se cache-t-il ?", r:"Behind a lorry", faux:["In the bakery", "Under the bridge"], preuve:1, pourquoi:"« I’m hiding behind a lorry » : il est derrière un camion. La boulangerie est en face."},
    {q:"What is the man wearing?", qfr:"Que porte l’homme ?", r:"A long coat", faux:["A big hat", "A uniform"], preuve:3, pourquoi:"« He is wearing a long coat » : coat = manteau."},
    {q:"What is in the bag?", qfr:"Qu’y a-t-il dans le sac ?", r:"Cats", faux:["Money", "Bread"], preuve:5, pourquoi:"« There are ten little cats in it » : it remplace the bag, le sac."},
    {q:"What is the man's job?", qfr:"Quel est le métier de l’homme ?", r:"He is a vet", faux:["He is a thief", "He is a baker"], preuve:6, pourquoi:"« He isn’t a thief. He is a vet! » : isn’t dit ce qu’il n’est PAS."}
   ]
  },
  {
   id:"fog-t2",
   titre:"Invitation chez le fantôme",
   phrases:[
    {en:"Hello! I'm Betty, and I'm having a party in my castle tonight.", fr:"Bonjour ! Je suis Betty, et je fais une fête dans mon château ce soir."},
    {en:"The party starts at eight o'clock.", fr:"La fête commence à huit heures."},
    {en:"Take tram number five and get off at the church.", fr:"Prends le tram numéro cinq et descends à l’église."},
    {en:"Turn right, cross the bridge and follow the green lights.", fr:"Tourne à droite, traverse le pont et suis les lumières vertes."},
    {en:"Don't go near the swimming pool: my crocodile is sleeping there.", fr:"Ne va pas près de la piscine : mon crocodile y dort."},
    {en:"Please bring some music, because my old piano is broken.", fr:"S’il te plaît, apporte de la musique, parce que mon vieux piano est cassé."},
    {en:"See you tonight! P.S. I'm a ghost, so please don't scream.", fr:"À ce soir ! P.-S. Je suis un fantôme, alors s’il te plaît, ne crie pas."}
   ],
   questions:[
    {q:"When does the party start?", qfr:"Quand la fête commence-t-elle ?", r:"At eight o'clock", faux:["At five o'clock", "At midnight"], preuve:1, pourquoi:"« The party starts at eight o’clock ». Cinq, c’est le numéro du tram !"},
    {q:"Where do you get off the tram?", qfr:"Où descends-tu du tram ?", r:"At the church", faux:["At the bridge", "At the swimming pool"], preuve:2, pourquoi:"« get off at the church » : church = église."},
    {q:"What is near the swimming pool?", qfr:"Qu’y a-t-il près de la piscine ?", r:"A crocodile", faux:["A ghost", "A piano"], preuve:4, pourquoi:"« my crocodile is sleeping there » : le crocodile y fait la sieste."},
    {q:"Why does Betty want some music?", qfr:"Pourquoi Betty veut-elle de la musique ?", r:"Because her piano is broken", faux:["Because she can't dance", "Because the crocodile likes it"], preuve:5, pourquoi:"« because my old piano is broken » : broken = cassé."}
   ]
  }
 ],
 boss:{
  id:"murk",
  avant:[
   {qui:"murk", en:"Who… what… where… Those lovely little words are floating in my fog.", fr:"Qui… que… où… Ces jolis petits mots flottent dans mon brouillard."},
   {qui:"sam", en:"Give us back our questions! My passengers are going crazy!", fr:"Rends-nous nos questions ! Mes passagers deviennent fous !"},
   {qui:"murk", en:"Questions are noisy. The Admiral wants only full stops.", fr:"Les questions, c’est bruyant. L’Amiral ne veut que des points."},
   {qui:"rook", en:"Why does he want silence?", fr:"Pourquoi veut-il le silence ?"},
   {qui:"murk", en:"I don't know… But when he sleeps, he always says one word: “soap”.", fr:"Je ne sais pas… Mais quand il dort, il dit toujours un mot : « savon »."},
   {qui:"pip", en:"Soap?! This is very strange. {NOM}, blow this fog away!", fr:"Savon ?! C’est très étrange. {NOM}, souffle-moi ce brouillard !"}
  ],
  apres:[
   {qui:"murk", en:"The sun! It's shining on my umbrella! It's… it's quite pretty.", fr:"Le soleil ! Il brille sur mon parapluie ! C’est… c’est plutôt joli."},
   {qui:"sam", en:"Look, everybody! Those are our streets! And this is my nose!", fr:"Regardez, tout le monde ! Ce sont nos rues ! Et ça, c’est mon nez !"},
   {qui:"murk", en:"Take the echo shell. And be careful: the Silent Citadel is near.", fr:"Prenez le coquillage-écho. Et soyez prudents : la Citadelle Silencieuse est proche."},
   {qui:"pip", en:"Seven shells. Only one more, {NOM}…", fr:"Sept coquillages. Plus qu’un seul, {NOM}…"}
  ],
  piques:[
   {en:"Are you lost, little pirate? How sad!", fr:"Tu es perdue, petite pirate ? Comme c’est triste !"},
   {en:"I'm not wet, I'm elegant!", fr:"Je ne suis pas mouillée, je suis élégante !"},
   {en:"Don't shout! You are making holes in my fog!", fr:"Ne crie pas ! Tu fais des trous dans mon brouillard !"},
   {en:"Where is my umbrella? Oh no… a question!", fr:"Où est mon parapluie ? Oh non… une question !"}
  ]
 },
 recrue:{
  id:"nana",
  scene:[
   {qui:"nana", en:"You there! Yes, you, with the horn! You are standing on my wool.", fr:"Toi, là ! Oui, toi, avec le porte-voix ! Tu marches sur ma laine."},
   {qui:"pip", en:"That's Nana Brine! The most famous pirate of the seven seas!", fr:"C’est Nana Brine ! La pirate la plus célèbre des sept mers !"},
   {qui:"nana", en:"I'm eighty years old, and I'm bored. Bingo is not dangerous.", fr:"J’ai quatre-vingts ans, et je m’ennuie. Le bingo, ce n’est pas dangereux."},
   {qui:"hero", en:"We're sailing to the Silent Citadel. Are you scared?", fr:"Nous allons à la Citadelle Silencieuse. Tu as peur ?"},
   {qui:"nana", en:"Scared? Ha! I'm knitting jumpers for all of you. It's cold there.", fr:"Peur ? Ha ! Je tricote des pulls pour vous tous. Il fait froid, là-bas."},
   {qui:"nana", en:"Now eat a biscuit, {NOM}. A brave heart needs sugar.", fr:"Et maintenant, mange un biscuit, {NOM}. Un cœur courageux a besoin de sucre."}
  ]
 }
});
