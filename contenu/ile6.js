// Clockwork Cay — contenu pédagogique (données pures)
window.ILES = window.ILES || [];
ILES.push({
 num:6,
 id:"clock",
 nom:"Clockwork Cay",
 sousTitre:"L’île aux mille engrenages",
 theme:"La routine, la maison, l’heure, les loisirs ; le présent simple",
 arrivee:[
  {qui:"pip", en:"Listen… No tick, no tock. Clockwork Cay is never this quiet!", fr:"Écoute… Ni tic, ni tac. Clockwork Cay n’est jamais aussi calme !"},
  {qui:"felix", en:"Good morning! Or good night? Oh dear, I don't know any more!", fr:"Bonjour ! Ou bonne nuit ? Oh là là, je ne sais plus !"},
  {qui:"felix", en:"Major Mute has got the words of the clock. My clocks don't work without words.", fr:"Le Major Mute a pris les mots de l’horloge. Mes horloges ne marchent pas sans mots."},
  {qui:"tess", en:"So nobody knows the time?", fr:"Alors personne ne sait l’heure qu’il est ?"},
  {qui:"felix", en:"Nobody! The baker gets up at midnight, and the children have ten lunches a day.", fr:"Personne ! Le boulanger se lève à minuit, et les enfants déjeunent dix fois par jour."},
  {qui:"moss", en:"Ten lunches? Hmm. Let's not hurry.", fr:"Dix déjeuners ? Hmm. Ne nous pressons pas."},
  {qui:"pip", en:"Moss! We help people here. {NOM}, let's wake up this town!", fr:"Moss ! On aide les gens, ici. {NOM}, allons réveiller cette ville !"}
 ],
 lots:[
  {
   id:"clock-1",
   nom:"Du réveil au dodo",
   mots:[
    {id:"clock-wake-up", en:"wake up", fr:"se réveiller", e:null, alt:[], ph:"I wake up at seven.", phfr:"Je me réveille à sept heures.", astuce:"On ouvre les yeux… mais on est encore au lit !"},
    {id:"clock-get-up", en:"get up", fr:"se lever", e:null, alt:[], ph:"I get up when Pip shouts.", phfr:"Je me lève quand Pip crie.", astuce:"« up » = vers le haut : on sort du lit."},
    {id:"clock-get-dressed", en:"get dressed", fr:"s’habiller", e:null, alt:[], ph:"I get dressed in two minutes.", phfr:"Je m’habille en deux minutes.", astuce:"On y voit « dress », la robe."},
    {id:"clock-have-a-shower", en:"have a shower", fr:"prendre une douche", e:"🚿", alt:["take a shower"], ph:"I have a shower in the morning.", phfr:"Je prends une douche le matin.", astuce:"On utilise have (« avoir ») pour prendre une douche ou un repas."},
    {id:"clock-brush-teeth", en:"brush your teeth", fr:"se brosser les dents", e:"🪥", alt:["brush my teeth"], ph:"Brush your teeth, Bolt!", phfr:"Brosse-toi les dents, Bolt !", astuce:"Une dent : a tooth. Des dents : teeth."},
    {id:"clock-go-to-school", en:"go to school", fr:"aller à l’école", e:null, alt:[], ph:"We go to school by boat.", phfr:"Nous allons à l’école en bateau.", astuce:"Sans « the » : go to school."},
    {id:"clock-go-home", en:"go home", fr:"rentrer à la maison", e:null, alt:["come home", "go back home", "get home"], ph:"It's late, let's go home.", phfr:"Il est tard, rentrons à la maison.", astuce:"Pas de « to » devant home : go home."},
    {id:"clock-do-homework", en:"do homework", fr:"faire ses devoirs", e:null, alt:["do my homework", "do your homework", "do his homework", "do her homework"], ph:"I do homework with Rook.", phfr:"Je fais mes devoirs avec Rook.", astuce:"homework n’a jamais de -s."},
    {id:"clock-tidy", en:"tidy", fr:"ranger", e:null, alt:["tidy up"], ph:"I tidy my cabin on Sundays.", phfr:"Je range ma cabine le dimanche.", astuce:""},
    {id:"clock-feed", en:"feed", fr:"nourrir", e:null, alt:[], ph:"We feed the ship's cat.", phfr:"Nous nourrissons le chat du bateau.", astuce:"De la même famille que food, la nourriture."},
    {id:"clock-go-to-bed", en:"go to bed", fr:"aller se coucher", e:null, alt:[], ph:"I go to bed at nine.", phfr:"Je vais me coucher à neuf heures.", astuce:""},
    {id:"clock-relax", en:"relax", fr:"se détendre", e:null, alt:[], ph:"I relax in the evening.", phfr:"Je me détends le soir.", astuce:""},
    {id:"clock-start", en:"start", fr:"commencer", e:null, alt:["begin"], ph:"Lessons start at eight.", phfr:"Les cours commencent à huit heures.", astuce:""},
    {id:"clock-finish", en:"finish", fr:"finir", e:null, alt:["end"], ph:"We finish at four.", phfr:"Nous finissons à quatre heures.", astuce:""},
    {id:"clock-early", en:"early", fr:"tôt", e:null, alt:[], ph:"Puffins get up early.", phfr:"Les macareux se lèvent tôt.", astuce:""},
    {id:"clock-late", en:"late", fr:"tard, en retard", e:null, alt:[], ph:"Hurry up, we are late!", phfr:"Dépêche-toi, nous sommes en retard !", astuce:"I’m late = je suis en retard."}
   ]
  },
  {
   id:"clock-2",
   nom:"Dans la maison",
   mots:[
    {id:"clock-house", en:"house", fr:"maison", e:"🏠", alt:["home"], ph:"Felix has got a tall house.", phfr:"Felix a une maison haute.", astuce:""},
    {id:"clock-room", en:"room", fr:"pièce (de la maison)", e:null, alt:[], ph:"There is a clock in every room.", phfr:"Il y a une horloge dans chaque pièce.", astuce:""},
    {id:"clock-bedroom", en:"bedroom", fr:"chambre", e:null, alt:["room"], ph:"My bedroom is very small.", phfr:"Ma chambre est très petite.", astuce:"bed + room : la pièce du lit."},
    {id:"clock-bathroom", en:"bathroom", fr:"salle de bains", e:null, alt:[], ph:"Who is in the bathroom?", phfr:"Qui est dans la salle de bains ?", astuce:"bath + room : la pièce du bain."},
    {id:"clock-kitchen", en:"kitchen", fr:"cuisine (pièce)", e:null, alt:[], ph:"There is cake in the kitchen.", phfr:"Il y a du gâteau dans la cuisine.", astuce:"Attention : chicken = poulet, kitchen = cuisine !"},
    {id:"clock-living-room", en:"living room", fr:"salon", e:null, alt:["sitting room", "lounge"], ph:"We play in the living room.", phfr:"Nous jouons dans le salon.", astuce:""},
    {id:"clock-garden", en:"garden", fr:"jardin", e:null, alt:[], ph:"Moss has got a garden on his back.", phfr:"Moss a un jardin sur le dos.", astuce:""},
    {id:"clock-door", en:"door", fr:"porte", e:"🚪", alt:[], ph:"Close the door, please.", phfr:"Ferme la porte, s’il te plaît.", astuce:"Rime avec « four »."},
    {id:"clock-window", en:"window", fr:"fenêtre", e:"🪟", alt:[], ph:"I can see the sea from my window.", phfr:"Je vois la mer depuis ma fenêtre.", astuce:"On y voit « wind », le vent."},
    {id:"clock-bed", en:"bed", fr:"lit", e:"🛏️", alt:[], ph:"There is a crab in my bed!", phfr:"Il y a un crabe dans mon lit !", astuce:"Ne confonds pas avec « bad » (mauvais)."},
    {id:"clock-stairs", en:"stairs", fr:"escalier", e:null, alt:["staircase"], ph:"The stairs are very old.", phfr:"L’escalier est très vieux.", astuce:"Au pluriel : on compte toutes les marches."},
    {id:"clock-wall", en:"wall", fr:"mur", e:null, alt:[], ph:"Odette walks through the wall.", phfr:"Odette passe à travers le mur.", astuce:""},
    {id:"clock-roof", en:"roof", fr:"toit", e:null, alt:[], ph:"A seagull lives on the roof.", phfr:"Une mouette vit sur le toit.", astuce:""},
    {id:"clock-fridge", en:"fridge", fr:"réfrigérateur", e:null, alt:["refrigerator"], ph:"The milk is in the fridge.", phfr:"Le lait est dans le réfrigérateur.", astuce:"Presque comme « frigo »."},
    {id:"clock-cupboard", en:"cupboard", fr:"placard", e:null, alt:["closet"], ph:"The plates are in the cupboard.", phfr:"Les assiettes sont dans le placard.", astuce:"Le P est muet : « keu-beud »."},
    {id:"clock-mirror", en:"mirror", fr:"miroir", e:"🪞", alt:[], ph:"Pip loves his mirror.", phfr:"Pip adore son miroir.", astuce:""}
   ]
  },
  {
   id:"clock-3",
   nom:"Quelle heure est-il ?",
   mots:[
    {id:"clock-clock", en:"clock", fr:"horloge", e:"🕰️", alt:[], ph:"The clock is on the wall.", phfr:"L’horloge est au mur.", astuce:""},
    {id:"clock-watch", en:"watch", fr:"montre", e:"⌚", alt:[], ph:"Felix has got a gold watch.", phfr:"Felix a une montre en or.", astuce:"« watch » est aussi un verbe : regarder."},
    {id:"clock-alarm-clock", en:"alarm clock", fr:"réveil (objet)", e:"⏰", alt:[], ph:"My alarm clock is a parrot.", phfr:"Mon réveil, c’est un perroquet.", astuce:""},
    {id:"clock-hour", en:"hour", fr:"heure (60 minutes)", e:null, alt:[], ph:"The film is one hour long.", phfr:"Le film dure une heure.", astuce:"Le H est muet : on dit « an hour »."},
    {id:"clock-minute", en:"minute", fr:"minute", e:null, alt:[], ph:"Wait a minute!", phfr:"Attends une minute !", astuce:"Se prononce « mi-nit »."},
    {id:"clock-oclock", en:"o'clock", fr:"heure pile", e:null, alt:["oclock"], ph:"It is five o'clock.", phfr:"Il est cinq heures pile.", astuce:"Seulement pour une heure juste : five o’clock."},
    {id:"clock-half-past", en:"half past", fr:"et demie", e:null, alt:[], ph:"It is half past six.", phfr:"Il est six heures et demie.", astuce:"Se place devant le nombre : half past six = 6 h 30."},
    {id:"clock-quarter-past", en:"quarter past", fr:"et quart", e:null, alt:["a quarter past"], ph:"It is quarter past two.", phfr:"Il est deux heures et quart.", astuce:"past = après : un quart d’heure après deux heures."},
    {id:"clock-quarter-to", en:"quarter to", fr:"moins le quart", e:null, alt:["a quarter to"], ph:"It is quarter to nine.", phfr:"Il est neuf heures moins le quart.", astuce:"to = vers : un quart d’heure avant neuf heures."},
    {id:"clock-morning", en:"morning", fr:"matin", e:null, alt:[], ph:"Juno plays the drums in the morning.", phfr:"Juno joue de la batterie le matin.", astuce:"in the morning = le matin."},
    {id:"clock-afternoon", en:"afternoon", fr:"après-midi", e:null, alt:[], ph:"We swim in the afternoon.", phfr:"Nous nageons l’après-midi.", astuce:"after = après, noon = midi. Logique !"},
    {id:"clock-evening", en:"evening", fr:"soir", e:null, alt:[], ph:"I read in the evening.", phfr:"Je lis le soir.", astuce:""},
    {id:"clock-night", en:"night", fr:"nuit", e:null, alt:[], ph:"Odette works at night.", phfr:"Odette travaille la nuit.", astuce:"Attention : AT night, mais IN the morning."},
    {id:"clock-midday", en:"midday", fr:"midi", e:null, alt:["noon"], ph:"We have lunch at midday.", phfr:"Nous déjeunons à midi.", astuce:"mid = milieu, day = jour."},
    {id:"clock-midnight", en:"midnight", fr:"minuit", e:null, alt:[], ph:"The ghosts dance at midnight.", phfr:"Les fantômes dansent à minuit.", astuce:"mid = milieu, night = nuit."},
    {id:"clock-every-day", en:"every day", fr:"tous les jours", e:null, alt:[], ph:"I speak English every day.", phfr:"Je parle anglais tous les jours.", astuce:"day reste au singulier après every."}
   ]
  },
  {
   id:"clock-4",
   nom:"Loisirs et sports",
   mots:[
    {id:"clock-hobby", en:"hobby", fr:"passe-temps", e:null, alt:["pastime"], ph:"My hobby is fishing.", phfr:"Mon passe-temps, c’est la pêche.", astuce:"Au pluriel : hobbies."},
    {id:"clock-game", en:"game", fr:"jeu", e:null, alt:[], ph:"This game is very easy.", phfr:"Ce jeu est très facile.", astuce:""},
    {id:"clock-team", en:"team", fr:"équipe", e:null, alt:[], ph:"Our team has got an octopus!", phfr:"Notre équipe a une pieuvre !", astuce:""},
    {id:"clock-win", en:"win", fr:"gagner", e:null, alt:[], ph:"I always win at cards.", phfr:"Je gagne toujours aux cartes.", astuce:""},
    {id:"clock-football", en:"football", fr:"football", e:"⚽", alt:["soccer"], ph:"Juno plays football in eight red boots.", phfr:"Juno joue au football avec huit chaussures rouges.", astuce:"play football : sans « the » ni « at »."},
    {id:"clock-swimming", en:"swimming", fr:"natation", e:"🏊", alt:[], ph:"Pip goes swimming every morning.", phfr:"Pip va nager tous les matins.", astuce:"Deux M : swim, swimming."},
    {id:"clock-horse-riding", en:"horse riding", fr:"équitation", e:"🏇", alt:["riding"], ph:"Horse riding is great fun.", phfr:"L’équitation, c’est très amusant.", astuce:""},
    {id:"clock-cycling", en:"cycling", fr:"cyclisme", e:"🚴", alt:["biking"], ph:"We go cycling in the hills.", phfr:"Nous faisons du vélo dans les collines.", astuce:""},
    {id:"clock-skateboarding", en:"skateboarding", fr:"skate (activité)", e:"🛹", alt:[], ph:"Tess loves skateboarding on the ship.", phfr:"Tess adore faire du skate sur le bateau.", astuce:""},
    {id:"clock-chess", en:"chess", fr:"échecs (jeu)", e:"♟️", alt:[], ph:"Moss is very good at chess.", phfr:"Moss est très fort aux échecs.", astuce:""},
    {id:"clock-video-game", en:"video game", fr:"jeu vidéo", e:"🎮", alt:[], ph:"I've got a new video game.", phfr:"J’ai un nouveau jeu vidéo.", astuce:""},
    {id:"clock-drums", en:"drums", fr:"batterie (musique)", e:"🥁", alt:["drum kit"], ph:"Juno's drums are very loud.", phfr:"La batterie de Juno est très bruyante.", astuce:"play THE drums : avec « the » pour un instrument."},
    {id:"clock-reading", en:"reading", fr:"lecture", e:null, alt:[], ph:"Rook loves reading in his cabin.", phfr:"Rook adore lire dans sa cabine.", astuce:""},
    {id:"clock-drawing", en:"drawing", fr:"dessin (activité)", e:null, alt:[], ph:"My favourite hobby is drawing.", phfr:"Mon passe-temps préféré, c’est le dessin.", astuce:""},
    {id:"clock-dancing", en:"dancing", fr:"danse", e:"💃", alt:["dance"], ph:"Dancing is difficult for a turtle.", phfr:"La danse, c’est difficile pour une tortue.", astuce:""},
    {id:"clock-singing", en:"singing", fr:"chant", e:null, alt:[], ph:"Singing makes me happy.", phfr:"Chanter me rend heureuse.", astuce:""}
   ]
  }
 ],
 grammaire:[
  {
   id:"presentsimple",
   nom:"Le présent simple : he, she, it et leur -s",
   lecon:{
    regle:"Le présent simple sert à parler de ses <b>habitudes</b> et de ce qui est vrai en général. Avec I, you, we, they : le verbe ne change pas. Avec <b>he, she, it</b>, on ajoute un <b>-s</b> : he sleep<b>s</b>. Attention à quelques formes : go → go<b>es</b>, do → do<b>es</b>, wash → wash<b>es</b>, study → stud<b>ies</b>, have → <b>has</b>.",
    exemples:[
     {en:"I get up at seven.", fr:"Je me lève à sept heures."},
     {en:"Pip gets up at six.", fr:"Pip se lève à six heures."},
     {en:"Juno goes to bed late.", fr:"Juno se couche tard."},
     {en:"Bolt has a shower on Sundays.", fr:"Bolt prend une douche le dimanche."}
    ],
    piege:"Le -s du verbe dépend du sujet. Sujet pluriel, pas de -s au verbe : the cats sleep. Sujet he, she ou it, un -s au verbe : the cat sleeps."
   },
   trous:[
    {q:"Pip ___ up at six.", r:"gets", faux:["get", "getting"], fr:"Pip se lève à six heures.", pourquoi:"Pip = he, donc le verbe prend un -s : he gets up.", n:1},
    {q:"I ___ to school by boat.", r:"go", faux:["goes", "going"], fr:"Je vais à l’école en bateau.", pourquoi:"Avec I, le verbe ne change pas : I go.", n:1},
    {q:"Bolt ___ a lot.", r:"sleeps", faux:["sleep", "sleeping"], fr:"Bolt dort beaucoup.", pourquoi:"Bolt = he : on ajoute un -s, he sleeps.", n:1},
    {q:"We ___ in a small house.", r:"live", faux:["lives", "living"], fr:"Nous habitons dans une petite maison.", pourquoi:"Avec we, pas de -s : we live.", n:1},
    {q:"Felix ___ old clocks.", r:"repairs", aussi:["mends", "fixes"], faux:["repair", "repairing"], fr:"Felix répare de vieilles horloges.", pourquoi:"Felix = he, donc repairs avec un -s.", n:1},
    {q:"They ___ football.", r:"play", faux:["plays", "playing"], fr:"Ils jouent au football.", pourquoi:"Avec they, le verbe ne prend pas de -s : they play.", n:1},
    {q:"She ___ her homework in bed.", r:"does", faux:["do", "dos"], fr:"Elle fait ses devoirs au lit.", pourquoi:"Avec she, do devient does, avec -es.", n:2},
    {q:"Tess ___ to bed late.", r:"goes", faux:["go", "gos"], fr:"Tess va se coucher tard.", pourquoi:"Avec she, go devient goes, avec -es.", n:2},
    {q:"My cat ___ fish for breakfast.", r:"has", aussi:["eats"], faux:["have", "haves"], fr:"Mon chat prend du poisson au petit déjeuner.", pourquoi:"have est irrégulier : avec it, he ou she, on dit has.", n:2},
    {q:"Moss ___ his shell on Sundays.", r:"washes", aussi:["cleans"], faux:["wash", "washs"], fr:"Moss lave sa carapace le dimanche.", pourquoi:"Après -sh, on ajoute -es pour pouvoir le prononcer : washes.", n:2},
    {q:"Juno ___ the drums at midnight.", r:"plays", faux:["play", "plaies"], fr:"Juno joue de la batterie à minuit.", pourquoi:"play finit par voyelle + y : on ajoute juste -s, plays.", n:2},
    {q:"My sisters ___ breakfast in the garden.", r:"have", aussi:["eat"], faux:["has", "haves"], fr:"Mes sœurs prennent leur petit déjeuner dans le jardin.", pourquoi:"My sisters = they : have ne change pas.", n:2},
    {q:"Rook ___ maps every evening.", r:"studies", faux:["studys", "study"], fr:"Rook étudie des cartes tous les soirs.", pourquoi:"study finit par consonne + y : le y devient -ies, studies.", n:3},
    {q:"The seagull ___ over the roof.", r:"flies", faux:["flys", "fly"], fr:"La mouette vole au-dessus du toit.", pourquoi:"fly finit par consonne + y : le y devient -ies, flies.", n:3},
    {q:"Moss and Bolt ___ tea every day.", r:"drink", faux:["drinks", "drinking"], fr:"Moss et Bolt boivent du thé tous les jours.", pourquoi:"Moss and Bolt = they (ils sont deux) : pas de -s au verbe.", n:3},
    {q:"My brother ___ films about octopuses.", r:"watches", faux:["watchs", "watch"], fr:"Mon frère regarde des films sur les pieuvres.", pourquoi:"Après -ch, on ajoute -es : he watches.", n:3}
   ],
   ordres:[
    {en:"Pip gets up early.", fr:"Pip se lève tôt.", n:1},
    {en:"She plays the drums.", fr:"Elle joue de la batterie.", n:1},
    {en:"We live on a boat.", fr:"Nous vivons sur un bateau.", n:1},
    {en:"Bolt hates cold showers.", fr:"Bolt déteste les douches froides.", n:1},
    {en:"My sister tidies her big bedroom.", fr:"Ma sœur range sa grande chambre.", n:2},
    {en:"Felix repairs the old town clock.", fr:"Felix répare la vieille horloge de la ville.", n:2},
    {en:"Tess wants a very big clock.", fr:"Tess veut une très grosse horloge.", n:2},
    {en:"My team wins every single game.", fr:"Mon équipe gagne tous les matchs sans exception.", n:2},
    {en:"Felix makes tiny clocks for all his friends.", fr:"Felix fabrique de minuscules horloges pour tous ses amis.", n:3},
    {en:"Moss washes his old green shell with a toothbrush.", fr:"Moss lave sa vieille carapace verte avec une brosse à dents.", n:3}
   ]
  },
  {
   id:"dodoes",
   nom:"Questions et négations : do et does",
   lecon:{
    regle:"Pour poser une question au présent simple, on met <b>do</b> devant le sujet : <b>Do</b> you play? Avec he, she, it, c’est <b>does</b> : <b>Does</b> she play? Pour dire non : <b>don’t</b> ou <b>doesn’t</b> + verbe. Avec does et doesn’t, le verbe <b>perd son -s</b>.",
    exemples:[
     {en:"Do you play chess?", fr:"Tu joues aux échecs ?"},
     {en:"Does Bolt sleep at night?", fr:"Est-ce que Bolt dort la nuit ?"},
     {en:"I don't get up early.", fr:"Je ne me lève pas tôt."},
     {en:"He doesn't like showers.", fr:"Il n’aime pas les douches."}
    ],
    piege:"does a déjà mangé le -s : on dit « Does she play? » et jamais « Does she plays? »."
   },
   trous:[
    {q:"___ you play chess?", r:"Do", faux:["Does", "Are"], fr:"Tu joues aux échecs ?", pourquoi:"Avec you et un verbe d’action, la question commence par Do.", n:1},
    {q:"___ she live here?", r:"Does", faux:["Do", "Is"], fr:"Est-ce qu’elle habite ici ?", pourquoi:"Avec she, la question commence par Does.", n:1},
    {q:"I ___ play tennis.", r:"don't", faux:["doesn't", "am not"], fr:"Je ne joue pas au tennis.", pourquoi:"Avec I, la négation se fait avec don’t devant le verbe.", n:1},
    {q:"He ___ get up early.", r:"doesn't", faux:["don't", "isn't"], fr:"Il ne se lève pas tôt.", pourquoi:"Avec he, la négation se fait avec doesn’t.", n:1},
    {q:"Does Bolt ___ at night?", r:"sleep", faux:["sleeps", "sleeping"], fr:"Est-ce que Bolt dort la nuit ?", pourquoi:"does porte déjà le -s : le verbe reste tout simple, sleep.", n:1},
    {q:"We ___ work on Sundays.", r:"don't", faux:["doesn't", "aren't"], fr:"Nous ne travaillons pas le dimanche.", pourquoi:"Avec we, on dit non avec don’t + verbe.", n:1},
    {q:"Where ___ Felix live?", r:"does", faux:["do", "is"], fr:"Où habite Felix ?", pourquoi:"Le mot interrogatif vient d’abord, puis does, car Felix = he.", n:2},
    {q:"What time ___ you go to bed?", r:"do", faux:["does", "are"], fr:"À quelle heure vas-tu te coucher ?", pourquoi:"Avec you, après What time, on met do.", n:2},
    {q:"Juno doesn't ___ her room.", r:"tidy", faux:["tidies", "tidying"], fr:"Juno ne range pas sa chambre.", pourquoi:"Après doesn’t, le verbe redevient tout simple : tidy.", n:2},
    {q:"___ the clocks work?", r:"Do", faux:["Does", "Are"], fr:"Est-ce que les horloges marchent ?", pourquoi:"the clocks = they (pluriel), donc Do.", n:2},
    {q:"“Does Tess sing?” “No, she ___.”", r:"doesn't", faux:["don't", "isn't"], fr:"– Est-ce que Tess chante ? – Non.", pourquoi:"On répond avec le mot de la question : Does…? No, she doesn’t.", n:2},
    {q:"“Do they play chess?” “Yes, they ___.”", r:"do", faux:["play", "are"], fr:"– Est-ce qu’ils jouent aux échecs ? – Oui.", pourquoi:"La réponse courte reprend do, pas le verbe : Yes, they do.", n:2},
    {q:"When ___ the game start?", r:"does", faux:["do", "is"], fr:"Quand le jeu commence-t-il ?", pourquoi:"the game = it : la question se fait avec does.", n:3},
    {q:"My teeth ___ like cold ice cream!", r:"don't", faux:["doesn't", "aren't"], fr:"Mes dents n’aiment pas la glace bien froide !", pourquoi:"teeth est le pluriel de tooth : my teeth = they, donc don’t.", n:3},
    {q:"Why ___ Moss and Bolt wake up late?", r:"do", faux:["does", "are"], fr:"Pourquoi Moss et Bolt se réveillent-ils tard ?", pourquoi:"Moss and Bolt = they : avec un pluriel, c’est do.", n:3},
    {q:"What ___ Rook do after school?", r:"does", faux:["do", "is"], fr:"Que fait Rook après l’école ?", pourquoi:"Le premier mot aide à poser la question (does) ; le second do veut dire « faire ».", n:3}
   ],
   ordres:[
    {en:"Do you play tennis?", fr:"Tu joues au tennis ?", n:1},
    {en:"I don't sing.", fr:"Je ne chante pas.", n:1},
    {en:"Does he work here?", fr:"Est-ce qu’il travaille ici ?", n:1},
    {en:"Bolt doesn't like baths.", fr:"Bolt n’aime pas les bains.", n:1},
    {en:"What time do you get up?", fr:"À quelle heure te lèves-tu ?", n:2},
    {en:"Where does the old clockmaker live?", fr:"Où habite le vieil horloger ?", n:2},
    {en:"My robot doesn't tidy the kitchen.", fr:"Mon robot ne range pas la cuisine.", n:2},
    {en:"Do your parents play video games?", fr:"Est-ce que tes parents jouent aux jeux vidéo ?", n:2},
    {en:"What does your parrot eat with its tiny fork?", fr:"Que mange ton perroquet avec sa minuscule fourchette ?", n:3},
    {en:"Why doesn't the big clock make any noise?", fr:"Pourquoi la grande horloge ne fait-elle aucun bruit ?", n:3}
   ]
  },
  {
   id:"frequence",
   nom:"Toujours, souvent, jamais : les adverbes de fréquence",
   lecon:{
    regle:"<b>always</b> (toujours), <b>usually</b> (d’habitude), <b>often</b> (souvent), <b>sometimes</b> (parfois), <b>never</b> (jamais). Ils se placent <b>devant le verbe</b> : I <b>never</b> sing. Mais avec le verbe be, ils se placent <b>après</b> : I am <b>never</b> late. Pour demander « tous les combien », on dit <b>How often</b>…?",
    exemples:[
     {en:"Pip always gets up early.", fr:"Pip se lève toujours tôt."},
     {en:"Bolt is often angry.", fr:"Bolt est souvent en colère."},
     {en:"We sometimes play chess.", fr:"Nous jouons parfois aux échecs."},
     {en:"I never have cold showers.", fr:"Je ne prends jamais de douche froide."}
    ],
    piege:"never est déjà négatif : on dit « I never sing », jamais « I don’t never sing »."
   },
   trous:[
    {q:"I ___ brush my teeth after dinner. Every day!", r:"always", faux:["never", "sometimes"], fr:"Je me brosse toujours les dents après le dîner. Tous les jours !", pourquoi:"Tous les jours sans exception, c’est always : toujours.", n:1},
    {q:"Bolt ___ smiles. He is too grumpy!", r:"never", faux:["always", "often"], fr:"Bolt ne sourit jamais. Il est trop grincheux !", pourquoi:"« Ne… jamais » se dit never, sans autre négation.", n:1},
    {q:"We ___ play chess, but not every day.", r:"sometimes", faux:["always", "never"], fr:"Nous jouons parfois aux échecs, mais pas tous les jours.", pourquoi:"Parfois se dit sometimes.", n:1},
    {q:"Felix is ___ late. He has got ten watches!", r:"never", faux:["always", "often"], fr:"Felix n’est jamais en retard. Il a dix montres !", pourquoi:"« N’est jamais » se dit is never.", n:1},
    {q:"Pip ___ talks to his mirror.", r:"often", faux:["never", "always"], fr:"Pip parle souvent à son miroir.", pourquoi:"Souvent se dit often.", n:1},
    {q:"I ___ go to bed at nine.", r:"usually", aussi:["normally", "generally"], faux:["never", "sometimes"], fr:"D’habitude, je me couche à neuf heures.", pourquoi:"D’habitude se dit usually.", n:1},
    {q:"Tess ___ her homework.", r:"always does", faux:["does always", "always do"], fr:"Tess fait toujours ses devoirs.", pourquoi:"L’adverbe se place devant le verbe, et does garde sa forme : always does.", n:2},
    {q:"Moss ___ tired.", r:"is often", faux:["often", "does often"], fr:"Moss est souvent fatigué.", pourquoi:"Il faut le verbe be pour dire « est », et l’adverbe se place après lui.", n:2},
    {q:"I ___ football.", r:"never play", faux:["play never", "don't never play"], fr:"Je ne joue jamais au football.", pourquoi:"never se place devant le verbe et suffit tout seul pour dire non.", n:2},
    {q:"They ___ at home.", r:"are usually", faux:["usually", "do usually"], fr:"D’habitude, ils sont à la maison.", pourquoi:"Avec le verbe be, l’adverbe vient juste après : are usually.", n:2},
    {q:"He ___ up at midnight.", r:"sometimes wakes", faux:["wakes sometimes", "sometimes wake"], fr:"Il se réveille parfois à minuit.", pourquoi:"L’adverbe va devant le verbe, qui garde son -s avec he.", n:2},
    {q:"My cat ___ hungry.", r:"is always", faux:["always has", "always"], fr:"Mon chat a toujours faim.", pourquoi:"« Avoir faim » se dit be hungry, et always se place après is.", n:2},
    {q:"Bolt never ___ a shower in winter.", r:"has", aussi:["takes"], faux:["have", "doesn't have"], fr:"Bolt ne prend jamais de douche en hiver.", pourquoi:"Avec never, le verbe garde son -s : he never has. Pas besoin de doesn’t.", n:3},
    {q:"“How ___ do you go swimming?” “Every day!”", r:"often", faux:["many", "always"], fr:"– Tous les combien vas-tu nager ? – Tous les jours !", pourquoi:"Pour demander la fréquence, on dit How often.", n:3},
    {q:"I brush my teeth twice ___ day.", r:"a", aussi:["per"], faux:["by", "the"], fr:"Je me brosse les dents deux fois par jour.", pourquoi:"« Par jour » se dit a day : twice a day, deux fois par jour.", n:3},
    {q:"Does Juno ___ breakfast?", r:"always have", faux:["always has", "have always"], fr:"Est-ce que Juno prend toujours un petit déjeuner ?", pourquoi:"Après does, le verbe reste simple (have), et always se place devant lui.", n:3}
   ],
   ordres:[
    {en:"I am never late.", fr:"Je ne suis jamais en retard.", n:1},
    {en:"She always wins.", fr:"Elle gagne toujours.", n:1},
    {en:"Bolt never sings.", fr:"Bolt ne chante jamais.", n:1},
    {en:"He is always hungry.", fr:"Il a toujours faim.", n:1},
    {en:"My brother never tidies his room.", fr:"Mon frère ne range jamais sa chambre.", n:2},
    {en:"Do you always wake up early?", fr:"Est-ce que tu te réveilles toujours tôt ?", n:2},
    {en:"How often do you play chess?", fr:"Tous les combien joues-tu aux échecs ?", n:2},
    {en:"The kitchen is always very clean.", fr:"La cuisine est toujours très propre.", n:2},
    {en:"My parrot always sleeps in the big kitchen cupboard.", fr:"Mon perroquet dort toujours dans le grand placard de la cuisine.", n:3},
    {en:"How often does Juno break her drums?", fr:"Tous les combien Juno casse-t-elle sa batterie ?", n:3}
   ]
  }
 ],
 dialogues:[
  {
   id:"clock-d1",
   titre:"Une journée bien réglée",
   qui:"felix",
   tours:[
    {qui:"felix", en:"My clocks need your routine! What time do you get up?", fr:"Mes horloges ont besoin de ta routine ! À quelle heure te lèves-tu ?"},
    {
     consigne:"Dis que tu te lèves à sept heures.",
     choix:[
      {en:"I gets up at seven o'clock.", ok:false, fr:"", pourquoi:"Le -s, c’est seulement pour he, she et it. Avec I : I get up."},
      {en:"I get up at seven o'clock.", ok:true, fr:"Je me lève à sept heures."},
      {en:"I go to bed at seven o'clock.", ok:false, fr:"Je me couche à sept heures.", pourquoi:"« go to bed », c’est aller au lit : l’inverse de se lever !"}
     ]
    },
    {qui:"felix", en:"Tick! And do you have a shower in the morning?", fr:"Tic ! Et est-ce que tu prends une douche le matin ?"},
    {
     consigne:"Réponds oui.",
     choix:[
      {en:"Yes, I do.", ok:true, fr:"Oui."},
      {en:"Yes, I have.", ok:false, fr:"", pourquoi:"La question commence par « Do you…? » : on répond avec « do »."},
      {en:"Yes, I am.", ok:false, fr:"", pourquoi:"« I am » répond à « Are you…? ». Ici, Felix demande « Do you…? »."}
     ]
    },
    {qui:"felix", en:"Tock! How do you go to school?", fr:"Tac ! Comment vas-tu à l’école ?"},
    {
     consigne:"Dis que tu y vas en bateau.",
     choix:[
      {en:"I go to school at eight o'clock.", ok:false, fr:"Je vais à l’école à huit heures.", pourquoi:"C’est une bonne phrase, mais « How » demande comment, pas quand."},
      {en:"I'm go to school by boat.", ok:false, fr:"", pourquoi:"Pas besoin du verbe be ici : « I go » suffit."},
      {en:"I go to school by boat.", ok:true, fr:"Je vais à l’école en bateau."}
     ]
    },
    {qui:"felix", en:"Wonderful! And your friend Moss, does he help you?", fr:"Merveilleux ! Et ton ami Moss, est-ce qu’il t’aide ?"},
    {
     consigne:"Dis qu’il dort toute la journée.",
     choix:[
      {en:"No, he sleep all day.", ok:false, fr:"", pourquoi:"Avec he, le verbe prend un -s : he sleeps."},
      {en:"No, he sleeps all day.", ok:true, fr:"Non, il dort toute la journée."},
      {en:"No, he sleeps never.", ok:false, fr:"", pourquoi:"« never » se place devant le verbe, et il voudrait dire que Moss ne dort jamais. Pas vraiment son genre !"}
     ]
    },
    {qui:"felix", en:"Look! The clock is working! What time is it?", fr:"Regarde ! L’horloge marche ! Quelle heure est-il ?"},
    {
     consigne:"Dis qu’il est trois heures et demie.",
     choix:[
      {en:"It's half past three.", ok:true, fr:"Il est trois heures et demie."},
      {en:"It's three past half.", ok:false, fr:"", pourquoi:"« half past » vient d’abord, puis l’heure : half past three."},
      {en:"I'm three and a half.", ok:false, fr:"J’ai trois ans et demi.", pourquoi:"« I’m three and a half » donne ton âge ! Pour l’heure, on commence par « It’s »."}
     ]
    },
    {qui:"felix", en:"Tick, tock, tick, tock! Thank you, young pirate!", fr:"Tic, tac, tic, tac ! Merci, jeune pirate !"}
   ]
  },
  {
   id:"clock-d2",
   titre:"Le club du samedi",
   qui:"felix",
   tours:[
    {qui:"felix", en:"Welcome to my Saturday club! Do you like sport?", fr:"Bienvenue à mon club du samedi ! Tu aimes le sport ?"},
    {
     consigne:"Dis que tu adores nager.",
     choix:[
      {en:"Yes, I love swim.", ok:false, fr:"", pourquoi:"Après « love », l’activité prend -ing : I love swimming."},
      {en:"Yes, I'm a swimming pool.", ok:false, fr:"Oui, je suis une piscine.", pourquoi:"« swimming pool », c’est la piscine ! Dis plutôt « I love swimming »."},
      {en:"Yes, I love swimming.", ok:true, fr:"Oui, j’adore nager."}
     ]
    },
    {qui:"felix", en:"Great! How often do you go swimming?", fr:"Super ! Tous les combien vas-tu nager ?"},
    {
     consigne:"Dis que tu y vas souvent.",
     choix:[
      {en:"I often go swimming.", ok:true, fr:"Je vais souvent nager."},
      {en:"I never go swimming.", ok:false, fr:"Je ne vais jamais nager.", pourquoi:"« never » veut dire « jamais ». Souvent se dit « often »."},
      {en:"I go often swimming.", ok:false, fr:"", pourquoi:"L’adverbe se place devant le verbe : I often go."}
     ]
    },
    {qui:"felix", en:"And your friend Moss? Does he play football?", fr:"Et ton ami Moss ? Est-ce qu’il joue au football ?"},
    {
     consigne:"Dis que non, il n’y joue pas.",
     choix:[
      {en:"No, he don't.", ok:false, fr:"", pourquoi:"Avec he, on dit « doesn’t » : No, he doesn’t."},
      {en:"No, he doesn't.", ok:true, fr:"Non."},
      {en:"No, she doesn't.", ok:false, fr:"Non, elle n’y joue pas.", pourquoi:"Moss est un « he » : No, he doesn’t."}
     ]
    },
    {qui:"felix", en:"Football is a bit fast for him! What does he do?", fr:"Le football est un peu rapide pour lui ! Que fait-il ?"},
    {
     consigne:"Dis qu’il joue aux échecs.",
     choix:[
      {en:"He plays chess.", ok:true, fr:"Il joue aux échecs."},
      {en:"He play chess.", ok:false, fr:"", pourquoi:"Avec he, le verbe prend un -s : he plays."},
      {en:"He plays chips.", ok:false, fr:"", pourquoi:"« chips », ce sont des frites ! Les échecs, c’est « chess »."}
     ]
    },
    {qui:"felix", en:"Perfect! The club starts at quarter past two.", fr:"Parfait ! Le club commence à deux heures et quart."},
    {
     consigne:"Vérifie que tu as bien compris : à deux heures et quart ?",
     choix:[
      {en:"At quarter to two?", ok:false, fr:"À deux heures moins le quart ?", pourquoi:"« quarter to » = moins le quart. Et quart se dit « quarter past »."},
      {en:"At half past two?", ok:false, fr:"À deux heures et demie ?", pourquoi:"« half past » = et demie. Et quart se dit « quarter past »."},
      {en:"At quarter past two?", ok:true, fr:"À deux heures et quart ?"}
     ]
    },
    {qui:"felix", en:"Yes! Don't be late… or be late, but bring some cake.", fr:"Oui ! Ne sois pas en retard… ou sois en retard, mais apporte du gâteau."}
   ]
  }
 ],
 textes:[
  {
   id:"clock-t1",
   titre:"La routine d’un vampire",
   phrases:[
    {en:"Hello, I'm Victor and I'm a vampire.", fr:"Bonjour, je suis Victor et je suis un vampire."},
    {en:"I live in a big house with twenty bedrooms and no mirrors.", fr:"J’habite dans une grande maison avec vingt chambres et aucun miroir."},
    {en:"I get up at eight o'clock in the evening.", fr:"Je me lève à huit heures du soir."},
    {en:"I don't drink blood: I drink tomato juice!", fr:"Je ne bois pas de sang : je bois du jus de tomate !"},
    {en:"At midnight, I play chess with my cat.", fr:"À minuit, je joue aux échecs avec mon chat."},
    {en:"The cat always wins.", fr:"Le chat gagne toujours."},
    {en:"Then I brush my teeth for one hour, because they are very long.", fr:"Ensuite, je me brosse les dents pendant une heure, parce qu’elles sont très longues."}
   ],
   questions:[
    {q:"What time does Victor get up?", qfr:"À quelle heure Victor se lève-t-il ?", r:"At eight in the evening", faux:["At eight in the morning", "At midnight"], preuve:2, pourquoi:"« I get up at eight o’clock in the evening » : evening = le soir."},
    {q:"What does Victor drink?", qfr:"Que boit Victor ?", r:"Tomato juice", faux:["Blood", "Hot milk"], preuve:3, pourquoi:"« I don’t drink blood: I drink tomato juice » : don’t annonce ce qu’il ne boit PAS."},
    {q:"Who wins at chess?", qfr:"Qui gagne aux échecs ?", r:"The cat", faux:["Victor", "Nobody"], preuve:5, pourquoi:"« The cat always wins » : le chat gagne toujours."},
    {q:"Why does he brush his teeth for one hour?", qfr:"Pourquoi se brosse-t-il les dents pendant une heure ?", r:"Because they are long", faux:["Because he is late", "Because he loves water"], preuve:6, pourquoi:"« because they are very long » : ses dents sont très longues."}
   ]
  },
  {
   id:"clock-t2",
   titre:"Mon robot est paresseux",
   phrases:[
    {en:"Dear Diary, my name is Zoe and I've got a robot.", fr:"Cher journal, je m’appelle Zoe et j’ai un robot."},
    {en:"His name is Rusty and he lives in the kitchen cupboard.", fr:"Il s’appelle Rusty et il vit dans le placard de la cuisine."},
    {en:"Rusty doesn't tidy my bedroom, and he never does my homework.", fr:"Rusty ne range pas ma chambre, et il ne fait jamais mes devoirs."},
    {en:"On Saturday mornings, he goes skateboarding on the stairs.", fr:"Le samedi matin, il fait du skate dans l’escalier."},
    {en:"My parents don't like the noise.", fr:"Mes parents n’aiment pas le bruit."},
    {en:"But every evening, Rusty sings a song for me.", fr:"Mais tous les soirs, Rusty chante une chanson pour moi."},
    {en:"He is a terrible robot, but he is my best friend.", fr:"C’est un robot nul, mais c’est mon meilleur ami."}
   ],
   questions:[
    {q:"Where does Rusty live?", qfr:"Où vit Rusty ?", r:"In a cupboard", faux:["In the bedroom", "In the garden"], preuve:1, pourquoi:"« he lives in the kitchen cupboard » : cupboard = placard."},
    {q:"When does Rusty go skateboarding?", qfr:"Quand Rusty fait-il du skate ?", r:"On Saturday mornings", faux:["Every evening", "On Sunday afternoons"], preuve:3, pourquoi:"« On Saturday mornings, he goes skateboarding » : le samedi matin."},
    {q:"What don't Zoe's parents like?", qfr:"Qu’est-ce que les parents de Zoe n’aiment pas ?", r:"The noise", faux:["The songs", "The homework"], preuve:4, pourquoi:"« My parents don’t like the noise » : noise = bruit."},
    {q:"What does Rusty do every evening?", qfr:"Que fait Rusty tous les soirs ?", r:"He sings a song", faux:["He does Zoe's homework", "He tidies the bedroom"], preuve:5, pourquoi:"« every evening, Rusty sings a song » : il chante une chanson."}
   ]
  }
 ],
 boss:{
  id:"mute",
  avant:[
   {qui:"mute", en:"ATTENTION! I am Major Mute. I press my button. You stop talking.", fr:"GARDE À VOUS ! Je suis le Major Mute. J’appuie sur mon bouton. Vous arrêtez de parler."},
   {qui:"felix", en:"He is my old alarm clock! I know that face!", fr:"C’est mon vieux réveil ! Je reconnais cette tête !"},
   {qui:"mute", en:"I am NOT an alarm clock. I never ring. The Admiral hates noise.", fr:"Je ne suis PAS un réveil. Je ne sonne jamais. L’Amiral déteste le bruit."},
   {qui:"tess", en:"There's a key in his back. When it stops, he stops!", fr:"Il a une clé dans le dos. Quand elle s’arrête, il s’arrête !"},
   {qui:"pip", en:"Ready, {NOM}? Let's ring his bells!", fr:"Prête, {NOM} ? On va lui sonner les cloches !"}
  ],
  apres:[
   {qui:"mute", en:"DRRRRING! Good morning! Good morning! Oh… I'm ringing!", fr:"DRRRRING ! Bonjour ! Bonjour ! Oh… je sonne !"},
   {qui:"felix", en:"I knew it! You ARE my alarm clock! Come home, my friend.", fr:"Je le savais ! Tu ES mon réveil ! Rentre à la maison, mon ami."},
   {qui:"mute", en:"Really? Can I ring at seven every day? Take the echo shell, please!", fr:"C’est vrai ? Je peux sonner à sept heures tous les jours ? Prenez le coquillage-écho, je vous en prie !"},
   {qui:"pip", en:"Six shells, {NOM}! And the town has got its tick-tock again.", fr:"Six coquillages, {NOM} ! Et la ville a retrouvé son tic-tac."}
  ],
  piques:[
   {en:"Silence! It is quiet o'clock!", fr:"Silence ! Il est l’heure pile du calme !"},
   {en:"I never sleep. I never eat. I never laugh. Ha… oops.", fr:"Je ne dors jamais. Je ne mange jamais. Je ne ris jamais. Ha… oups."},
   {en:"Stop! You are not in my timetable!", fr:"Stop ! Vous n’êtes pas dans mon emploi du temps !"},
   {en:"Where is my mute button? WHERE IS IT?", fr:"Où est mon bouton « silence » ? OÙ EST-IL ?"}
  ]
 },
 recrue:{
  id:"bolt",
  scene:[
   {qui:"bolt", en:"Baa! What is all this noise? I'm trying to sleep!", fr:"Bêê ! C’est quoi, tout ce bruit ? J’essaie de dormir !"},
   {qui:"tess", en:"A sheep in a storm cloud! He makes the electricity for the clocks!", fr:"Un mouton dans un nuage d’orage ! C’est lui qui fait l’électricité des horloges !"},
   {qui:"bolt", en:"My name is Bolt. I don't like mornings, I don't like water and I don't like you.", fr:"Je m’appelle Bolt. Je n’aime pas les matins, je n’aime pas l’eau et je ne vous aime pas."},
   {qui:"moss", en:"We've got a warm bed, and carrots.", fr:"Nous avons un lit bien chaud, et des carottes."},
   {qui:"bolt", en:"…Carrots? Fine. I'll come with you, {NOM}. But I'm still angry.", fr:"… Des carottes ? D’accord. Je viens avec toi, {NOM}. Mais je suis toujours en colère."},
   {qui:"pip", en:"Welcome, Bolt! Please don't touch the metal spoons.", fr:"Bienvenue, Bolt ! S’il te plaît, ne touche pas aux cuillères en métal."}
  ]
 }
});
