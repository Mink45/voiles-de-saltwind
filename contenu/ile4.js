// Île 4 — Vine Jungle. Données pures (voir le schéma dans le cahier des charges).
window.ILES = window.ILES || [];
ILES.push({
num:4, id:"vine", nom:"Vine Jungle", sousTitre:"La jungle aux mille lianes",
theme:"Les animaux, la nature, la météo, les verbes d’action",
arrivee:[
 {qui:"juno", en:"A jungle, and no noise? Not one bird? That's very bad music.", fr:"Une jungle, et pas un bruit ? Pas un oiseau ? C’est de la très mauvaise musique."},
 {qui:"kiko", en:"Psst! Up here! I'm Kiko. Don't touch the grey vine, it's asleep.", fr:"Psst ! Là-haut ! Je suis Kiko. Ne touche pas la liane grise, elle dort."},
 {qui:"pip", en:"A vine can't sleep... can it?", fr:"Une liane, ça ne peut pas dormir… si ?"},
 {qui:"kiko", en:"That one can. It's a snake. Its mouth is closed with a zip! Look at the lion!", fr:"Celle-là, oui. C’est un serpent. Sa bouche est fermée par une fermeture éclair ! Regarde le lion !"},
 {qui:"moss", en:"A zip... on a lion. Poor... big... cat.", fr:"Une fermeture éclair… sur un lion. Pauvre… gros… chat."},
 {qui:"kiko", en:"It's Lady Zip. She has got all the animal words in her pockets.", fr:"C’est Lady Zip. Elle a tous les mots des animaux dans ses poches."},
 {qui:"hero", en:"Then open your ears, jungle! We're here, and we can shout!", fr:"Alors ouvre tes oreilles, la jungle ! On est là, et on sait crier !"}
],
lots:[
 {id:"vine-1", nom:"Les animaux", mots:[
  {id:"dog", en:"dog", fr:"chien", e:"🐶", alt:[], ph:"My dog is afraid of cats.", phfr:"Mon chien a peur des chats.", astuce:""},
  {id:"cat", en:"cat", fr:"chat", e:"🐱", alt:[], ph:"The cat is on the captain's bed.", phfr:"Le chat est sur le lit du capitaine.", astuce:""},
  {id:"bird", en:"bird", fr:"oiseau", e:"🐦", alt:[], ph:"A puffin is a small bird.", phfr:"Un macareux est un petit oiseau.", astuce:""},
  {id:"a-fish", en:"fish", fr:"poisson", e:"🐟", alt:[], ph:"Pip has got a fish in his hat.", phfr:"Pip a un poisson dans son chapeau.", astuce:"Un fish, deux fish : le pluriel ne change pas !"},
  {id:"horse", en:"horse", fr:"cheval", e:"🐴", alt:[], ph:"The white horse is fast.", phfr:"Le cheval blanc est rapide.", astuce:"On entend bien le h : « horss »."},
  {id:"rabbit", en:"rabbit", fr:"lapin", e:"🐰", alt:["bunny"], ph:"The rabbit has got long ears.", phfr:"Le lapin a de longues oreilles.", astuce:""},
  {id:"monkey", en:"monkey", fr:"singe", e:"🐵", alt:[], ph:"The monkey has got my hat!", phfr:"Le singe a mon chapeau !", astuce:"Un monkey, plusieurs monkeys. Il ressemble à money, mais il est moins riche."},
  {id:"parrot", en:"parrot", fr:"perroquet", e:"🦜", alt:[], ph:"The green parrot is noisy.", phfr:"Le perroquet vert est bruyant.", astuce:""},
  {id:"snake", en:"snake", fr:"serpent", e:"🐍", alt:[], ph:"This snake is five metres long!", phfr:"Ce serpent mesure cinq mètres !", astuce:"Snake commence par le bruit du serpent : sss !"},
  {id:"frog", en:"frog", fr:"grenouille", e:"🐸", alt:[], ph:"There is a frog in my shoe.", phfr:"Il y a une grenouille dans ma chaussure.", astuce:""},
  {id:"spider", en:"spider", fr:"araignée", e:"🕷️", alt:[], ph:"A spider has got eight legs.", phfr:"Une araignée a huit pattes.", astuce:""},
  {id:"butterfly", en:"butterfly", fr:"papillon", e:"🦋", alt:[], ph:"A blue butterfly is on Pip's nose.", phfr:"Un papillon bleu est sur le nez de Pip.", astuce:"Butter (beurre) + fly (mouche) : la « mouche à beurre » !"},
  {id:"elephant", en:"elephant", fr:"éléphant", e:"🐘", alt:[], ph:"An elephant has got big ears.", phfr:"Un éléphant a de grandes oreilles.", astuce:"-ph- comme en français. Et on dit an elephant."},
  {id:"lion", en:"lion", fr:"lion", e:"🦁", alt:[], ph:"The lion is asleep.", phfr:"Le lion dort.", astuce:"Même mot, mais on dit « LAÏ-eun »."},
  {id:"tiger", en:"tiger", fr:"tigre", e:"🐯", alt:[], ph:"The tiger is orange and black.", phfr:"Le tigre est orange et noir.", astuce:"On dit « TAÏ-gueu »."},
  {id:"crocodile", en:"crocodile", fr:"crocodile", e:"🐊", alt:[], ph:"The crocodile has got sixty teeth.", phfr:"Le crocodile a soixante dents.", astuce:""}
 ]},
 {id:"vine-2", nom:"La nature", mots:[
  {id:"tree", en:"tree", fr:"arbre", e:"🌳", alt:[], ph:"Kiko's house is in a tree.", phfr:"La maison de Kiko est dans un arbre.", astuce:"Ne confonds pas tree (arbre) et three (trois)."},
  {id:"flower", en:"flower", fr:"fleur", e:"🌼", alt:[], ph:"This flower is beautiful.", phfr:"Cette fleur est belle.", astuce:""},
  {id:"leaf", en:"leaf", fr:"feuille (d’arbre)", e:"🍃", alt:[], ph:"There is a leaf in your hair.", phfr:"Il y a une feuille dans tes cheveux.", astuce:"Une leaf, des leaves. La feuille de papier, c’est a sheet."},
  {id:"grass", en:"grass", fr:"herbe", e:null, alt:[], ph:"The snake is in the grass.", phfr:"Le serpent est dans l’herbe.", astuce:""},
  {id:"forest", en:"forest", fr:"forêt", e:null, alt:[], ph:"The forest is dark.", phfr:"La forêt est sombre.", astuce:"L’accent circonflexe de forêt cache un ancien s : forest !"},
  {id:"river", en:"river", fr:"rivière", e:null, alt:[], ph:"There are crocodiles in the river.", phfr:"Il y a des crocodiles dans la rivière.", astuce:""},
  {id:"lake", en:"lake", fr:"lac", e:null, alt:[], ph:"The lake is very cold.", phfr:"Le lac est très froid.", astuce:""},
  {id:"mountain", en:"mountain", fr:"montagne", e:"⛰️", alt:[], ph:"The mountain is white.", phfr:"La montagne est blanche.", astuce:""},
  {id:"sea", en:"sea", fr:"mer", e:"🌊", alt:[], ph:"The sea is blue and green.", phfr:"La mer est bleue et verte.", astuce:"Se prononce comme see (voir)."},
  {id:"beach", en:"beach", fr:"plage", e:"🏖️", alt:[], ph:"The turtle is on the beach.", phfr:"La tortue est sur la plage.", astuce:""},
  {id:"island", en:"island", fr:"île", e:"🏝️", alt:[], ph:"Our island is very small.", phfr:"Notre île est très petite.", astuce:"Le s est muet : « aï-leund »."},
  {id:"rock", en:"rock", fr:"rocher", e:"🪨", alt:[], ph:"Moss is asleep on a rock.", phfr:"Moss dort sur un rocher.", astuce:""},
  {id:"sky", en:"sky", fr:"ciel", e:null, alt:[], ph:"The sky is grey today.", phfr:"Le ciel est gris aujourd’hui.", astuce:""},
  {id:"sun", en:"sun", fr:"soleil", e:"🌞", alt:[], ph:"The sun is yellow.", phfr:"Le soleil est jaune.", astuce:"Sunday, dimanche, est le jour du soleil."},
  {id:"moon", en:"moon", fr:"lune", e:"🌙", alt:[], ph:"The moon is white tonight.", phfr:"La lune est blanche ce soir.", astuce:""},
  {id:"star", en:"star", fr:"étoile", e:"⭐", alt:[], ph:"There is a star above the boat.", phfr:"Il y a une étoile au-dessus du bateau.", astuce:"Une star de cinéma brille comme une étoile."}
 ]},
 {id:"vine-3", nom:"La météo et les saisons", mots:[
  {id:"weather", en:"weather", fr:"temps, météo", e:null, alt:[], ph:"The weather is terrible!", phfr:"Le temps est affreux !", astuce:"Le temps qui passe se dit time ; le temps qu’il fait, weather."},
  {id:"season", en:"season", fr:"saison", e:null, alt:[], ph:"Summer is my favourite season.", phfr:"L’été est ma saison préférée.", astuce:""},
  {id:"spring", en:"spring", fr:"printemps", e:null, alt:[], ph:"There are flowers in spring.", phfr:"Il y a des fleurs au printemps.", astuce:""},
  {id:"summer", en:"summer", fr:"été", e:null, alt:[], ph:"It is hot in summer.", phfr:"Il fait chaud en été.", astuce:""},
  {id:"autumn", en:"autumn", fr:"automne", e:"🍂", alt:["fall"], ph:"The leaves are red in autumn.", phfr:"Les feuilles sont rouges en automne.", astuce:"Le n final est muet. En Amérique, on dit fall."},
  {id:"winter", en:"winter", fr:"hiver", e:"⛄", alt:[], ph:"The mountain is white in winter.", phfr:"La montagne est blanche en hiver.", astuce:""},
  {id:"sunny", en:"sunny", fr:"ensoleillé", e:"☀️", alt:[], ph:"It is sunny on the beach.", phfr:"Il y a du soleil sur la plage.", astuce:"Sun + ny : beaucoup de mots de la météo finissent par -y."},
  {id:"cloudy", en:"cloudy", fr:"nuageux", e:"☁️", alt:[], ph:"It is cloudy today.", phfr:"C’est nuageux aujourd’hui.", astuce:"A cloud = un nuage."},
  {id:"rainy", en:"rainy", fr:"pluvieux", e:"🌧️", alt:[], ph:"It is a rainy day.", phfr:"C’est un jour pluvieux.", astuce:"Rain = la pluie."},
  {id:"windy", en:"windy", fr:"venteux", e:"🌬️", alt:[], ph:"It is windy, hold on to your hat!", phfr:"Il y a du vent, tiens ton chapeau !", astuce:"Wind = le vent."},
  {id:"snowy", en:"snowy", fr:"neigeux", e:"❄️", alt:[], ph:"It is a cold and snowy day.", phfr:"C’est un jour froid et neigeux.", astuce:"Snow = la neige. A snowman = un bonhomme de neige."},
  {id:"stormy", en:"stormy", fr:"orageux", e:"⛈️", alt:[], ph:"It is a stormy night.", phfr:"C’est une nuit orageuse.", astuce:"A storm = un orage ou une tempête."},
  {id:"foggy", en:"foggy", fr:"brumeux", e:"🌫️", alt:["misty"], ph:"It is foggy and I can't see Pip!", phfr:"Il y a du brouillard et je ne vois pas Pip !", astuce:"Fog = le brouillard."},
  {id:"hot", en:"hot", fr:"très chaud", e:"🥵", alt:[], ph:"The sand is hot!", phfr:"Le sable est brûlant !", astuce:"Un hot-dog est un « chien chaud »."},
  {id:"cold", en:"cold", fr:"froid", e:"🥶", alt:[], ph:"The water is cold!", phfr:"L’eau est froide !", astuce:""},
  {id:"rainbow", en:"rainbow", fr:"arc-en-ciel", e:"🌈", alt:[], ph:"Look, a rainbow over the jungle!", phfr:"Regarde, un arc-en-ciel au-dessus de la jungle !", astuce:"Rain (pluie) + bow (arc) : l’arc de la pluie."}
 ]},
 {id:"vine-4", nom:"À l’action !", mots:[
  {id:"run", en:"run", fr:"courir", e:"🏃", alt:[], ph:"Tigers can run very fast.", phfr:"Les tigres peuvent courir très vite.", astuce:""},
  {id:"jump", en:"jump", fr:"sauter", e:null, alt:[], ph:"Frogs can jump very high.", phfr:"Les grenouilles peuvent sauter très haut.", astuce:""},
  {id:"swim", en:"swim", fr:"nager", e:"🏊", alt:[], ph:"Can you swim in the sea?", phfr:"Sais-tu nager dans la mer ?", astuce:""},
  {id:"climb", en:"climb", fr:"grimper", e:"🧗", alt:[], ph:"Kiko can climb this tree.", phfr:"Kiko peut grimper à cet arbre.", astuce:"Le b est muet : « claïm »."},
  {id:"fly", en:"fly", fr:"voler (dans les airs)", e:null, alt:[], ph:"Elephants can't fly.", phfr:"Les éléphants ne peuvent pas voler.", astuce:"A fly, c’est aussi une mouche !"},
  {id:"dive", en:"dive", fr:"plonger", e:"🤿", alt:[], ph:"Pip can dive under the boat.", phfr:"Pip peut plonger sous le bateau.", astuce:""},
  {id:"walk", en:"walk", fr:"marcher", e:"🚶", alt:[], ph:"The baby can walk now.", phfr:"Le bébé sait marcher maintenant.", astuce:"Le l est muet : « wôk »."},
  {id:"dance", en:"dance", fr:"danser", e:"💃", alt:[], ph:"Juno can dance with eight arms.", phfr:"Juno sait danser avec huit bras.", astuce:""},
  {id:"sing", en:"sing", fr:"chanter", e:"🎤", alt:[], ph:"I can sing in English.", phfr:"Je sais chanter en anglais.", astuce:""},
  {id:"sleep", en:"sleep", fr:"dormir", e:"😴", alt:[], ph:"An owl can sleep in a tree.", phfr:"Une chouette peut dormir dans un arbre.", astuce:""},
  {id:"throw", en:"throw", fr:"lancer", e:null, alt:[], ph:"Throw the hat to Pip!", phfr:"Lance le chapeau à Pip !", astuce:""},
  {id:"catch", en:"catch", fr:"attraper", e:null, alt:[], ph:"Catch the monkey!", phfr:"Attrape le singe !", astuce:"Au catch, on s’attrape !"},
  {id:"hide", en:"hide", fr:"se cacher", e:null, alt:[], ph:"Quick, hide behind the tree!", phfr:"Vite, cache-toi derrière l’arbre !", astuce:"Hide and seek = le jeu de cache-cache."},
  {id:"push", en:"push", fr:"pousser", e:null, alt:[], ph:"Push the boat into the water!", phfr:"Pousse le bateau dans l’eau !", astuce:"Sur une porte anglaise, push = pousser. Ne tire pas !"},
  {id:"pull", en:"pull", fr:"tirer", e:null, alt:[], ph:"Don't pull the lion's tail!", phfr:"Ne tire pas la queue du lion !", astuce:"Faux ami : un pull, le vêtement, se dit a jumper."},
  {id:"shout", en:"shout", fr:"crier", e:null, alt:["scream", "yell"], ph:"You can shout into the megaphone!", phfr:"Tu peux crier dans le porte-voix !", astuce:""}
 ]}
],
grammaire:[
 {id:"can", nom:"Can, can’t (savoir, pouvoir)",
  lecon:{regle:"<b>Can</b> veut dire « savoir faire » ou « pouvoir ». Il ne change <b>jamais</b> : I can, he can, they can. Le verbe qui suit reste nu, sans to et sans s : She can <b>swim</b>. Pour dire non : <b>can’t</b>. Pour une question, can passe devant : <b>Can you</b> swim?",
   exemples:[
    {en:"Kiko can climb trees.", fr:"Kiko sait grimper aux arbres."},
    {en:"Moss can't run.", fr:"Moss ne peut pas courir."},
    {en:"Can you swim? Yes, I can.", fr:"Sais-tu nager ? Oui."}
   ],
   piege:"Jamais de to après can : I can swim, et pas I can to swim."},
  trous:[
   {q:"I ___ swim.", r:"can", faux:["am","have"], fr:"Je sais nager.", pourquoi:"Savoir faire quelque chose se dit can.", n:1},
   {q:"Fish ___ fly.", r:"can't", faux:["aren't","haven't"], fr:"Les poissons ne peuvent pas voler.", pourquoi:"Ne pas pouvoir se dit can’t.", n:1},
   {q:"___ you climb this tree?", r:"Can", faux:["Are","Have"], fr:"Peux-tu grimper à cet arbre ?", pourquoi:"La question commence par Can, puis vient le sujet : Can you…?", n:1},
   {q:"Kiko ___ jump very high.", r:"can", faux:["cans","is"], fr:"Kiko peut sauter très haut.", pourquoi:"Can ne prend jamais de s, même avec she.", n:1},
   {q:"Frogs can ___.", r:"jump", faux:["to jump","jumps"], fr:"Les grenouilles peuvent sauter.", pourquoi:"Après can, le verbe reste tout nu : jump.", n:1},
   {q:"Moss ___ run.", r:"can't", faux:["isn't","hasn't"], fr:"Moss ne peut pas courir.", pourquoi:"Ne pas pouvoir se dit can’t, pour tout le monde.", n:1},
   {q:"Can you sing? Yes, I ___.", r:"can", faux:["am","sing"], fr:"Sais-tu chanter ? Oui.", pourquoi:"La réponse courte reprend can : Yes, I can.", n:2},
   {q:"She can ___ like a fish.", r:"swim", faux:["swims","to swim"], fr:"Elle peut nager comme un poisson.", pourquoi:"Après can, pas de s, même avec she : she can swim.", n:2},
   {q:"Can a lion fly? No, it ___.", r:"can't", faux:["isn't","can"], fr:"Un lion peut-il voler ? Non.", pourquoi:"Can it…? donne No, it can’t.", n:2},
   {q:"Pip can't ___ the piano.", r:"play", faux:["plays","to play"], fr:"Pip ne sait pas jouer du piano.", pourquoi:"Après can’t aussi, le verbe reste nu : play.", n:2},
   {q:"___ sing?", r:"Can the parrot", faux:["The parrot can","Cans the parrot"], fr:"Le perroquet sait-il chanter ?", pourquoi:"Dans la question, can passe devant le sujet : Can the parrot…?", n:2},
   {q:"The snake ___ climb trees.", r:"can", faux:["cans","is"], fr:"Le serpent peut grimper aux arbres.", pourquoi:"Can ne change jamais : the snake can.", n:2},
   {q:"Tess can swim, but she ___ fly.", r:"can't", faux:["can","isn't"], fr:"Tess sait nager, mais elle ne peut pas voler.", pourquoi:"But annonce le contraire : she can’t fly. Pour l’instant !", n:3},
   {q:"What ___ do? He can dance.", r:"can he", faux:["he can","can"], fr:"Que sait-il faire ? Il sait danser.", pourquoi:"Mot interrogatif, puis can, puis le sujet : What can he do?", n:3},
   {q:"Kiko and Juno can ___ very well.", r:"dance", faux:["dances","to dance"], fr:"Kiko et Juno savent très bien danser.", pourquoi:"Après can, jamais de to : dance.", n:3},
   {q:"The lion ___ hungry, but he can't open his mouth.", r:"is", faux:["can","has"], fr:"Le lion a faim, mais il ne peut pas ouvrir la bouche.", pourquoi:"« Avoir faim » se dit avec be : he is hungry. Can sert à dire ce qu’on peut faire.", n:3}
  ],
  ordres:[
   {en:"Monkeys can climb trees.", fr:"Les singes savent grimper aux arbres.", n:1},
   {en:"Can you swim?", fr:"Sais-tu nager ?", n:1},
   {en:"I can't fly.", fr:"Je ne peux pas voler.", n:1},
   {en:"Pip can sing.", fr:"Pip sait chanter.", n:1},
   {en:"Can your dog catch a ball?", fr:"Ton chien peut-il attraper une balle ?", n:2},
   {en:"Moss can sleep on a rock.", fr:"Moss peut dormir sur un rocher.", n:2},
   {en:"The elephant can't climb trees.", fr:"L’éléphant ne sait pas grimper aux arbres.", n:2},
   {en:"Can the little monkey swim in the river?", fr:"Le petit singe peut-il nager dans la rivière ?", n:3},
   {en:"Pip can dive but he can't sing.", fr:"Pip sait plonger mais il ne sait pas chanter.", n:3},
   {en:"My grandmother can throw a hat very far.", fr:"Ma grand-mère peut lancer un chapeau très loin.", n:3}
  ]},
 {id:"adjectifs", nom:"L’adjectif avant le nom et it’s",
  lecon:{regle:"En anglais, l’adjectif se place <b>avant</b> le nom : a <b>green</b> snake = un serpent vert. Il ne change <b>jamais</b>, même au pluriel : two <b>green</b> snakes. Pour décrire ou parler du temps qu’il fait, on dit <b>it’s</b> + adjectif : <b>It’s</b> cold = il fait froid.",
   exemples:[
    {en:"It's a black cat.", fr:"C’est un chat noir."},
    {en:"I've got two small dogs.", fr:"J’ai deux petits chiens."},
    {en:"It's sunny today.", fr:"Il y a du soleil aujourd’hui."}
   ],
   piege:"« Il fait froid » se dit It’s cold : on n’utilise ni make ni have pour la météo."},
  trous:[
   {q:"It's a ___.", r:"green snake", faux:["snake green","greens snake"], fr:"C’est un serpent vert.", pourquoi:"L’adjectif se place avant le nom : green snake.", n:1},
   {q:"___ cold today.", r:"It's", faux:["It has","It makes"], fr:"Il fait froid aujourd’hui.", pourquoi:"Pour la météo, on dit it’s + adjectif.", n:1},
   {q:"Kiko has got a ___.", r:"red hat", faux:["hat red","reds hat"], fr:"Kiko a un chapeau rouge.", pourquoi:"La couleur vient avant l’objet : red hat.", n:1},
   {q:"___ sunny on the beach.", r:"It's", faux:["There's","It has"], fr:"Il y a du soleil sur la plage.", pourquoi:"Avec un adjectif de météo comme sunny, on dit it’s.", n:1},
   {q:"The ___ is asleep.", r:"big lion", faux:["lion big","bigs lion"], fr:"Le gros lion dort.", pourquoi:"L’adjectif vient d’abord : big lion.", n:1},
   {q:"They are two ___ birds.", r:"small", aussi:["little"], faux:["smalls","smalles"], fr:"Ce sont deux petits oiseaux.", pourquoi:"L’adjectif ne prend jamais de s, même au pluriel.", n:1},
   {q:"I've got two ___.", r:"black cats", faux:["blacks cats","cats black"], fr:"J’ai deux chats noirs.", pourquoi:"L’adjectif vient avant le nom et reste sans s : black cats.", n:2},
   {q:"What's the weather like? ___ windy.", r:"It's", faux:["It has","He's"], fr:"Quel temps fait-il ? Il y a du vent.", pourquoi:"Pour parler du temps qu’il fait, le sujet est toujours it : It’s windy.", n:2},
   {q:"Look at the ___!", r:"beautiful butterfly", faux:["butterfly beautiful","beautifuls butterfly"], fr:"Regarde le beau papillon !", pourquoi:"Même un adjectif long se place avant le nom.", n:2},
   {q:"The parrots are ___.", r:"noisy", aussi:["loud"], faux:["noisies","noisys"], fr:"Les perroquets sont bruyants.", pourquoi:"L’adjectif ne change pas au pluriel : noisy.", n:2},
   {q:"It's an ___.", r:"old tree", faux:["tree old","olds tree"], fr:"C’est un vieil arbre.", pourquoi:"L’adjectif vient avant le nom, et an va bien devant old.", n:2},
   {q:"___ hot in summer.", r:"It's", faux:["It makes","He's"], fr:"Il fait chaud en été.", pourquoi:"« Il fait » + météo se dit it’s, sans traduire « faire ».", n:2},
   {q:"The elephant has got ___.", r:"big ears", faux:["bigs ears","ears big"], fr:"L’éléphant a de grandes oreilles.", pourquoi:"Le s du pluriel va sur le nom, jamais sur l’adjectif : big ears.", n:3},
   {q:"Look, it's a ___!", r:"small white rabbit", faux:["rabbit small white","small rabbit white"], fr:"Regarde, c’est un petit lapin blanc !", pourquoi:"Tous les adjectifs passent avant le nom, et la taille vient avant la couleur.", n:3},
   {q:"Is it cold? No, ___.", r:"it isn't", faux:["it hasn't","isn't it"], fr:"Fait-il froid ? Non.", pourquoi:"Is it…? donne No, it isn’t.", n:3},
   {q:"The two ___ are friends.", r:"young tigers", faux:["youngs tigers","tigers young"], fr:"Les deux jeunes tigres sont amis.", pourquoi:"Au pluriel, seul le nom prend un s : young tigers.", n:3}
  ],
  ordres:[
   {en:"It's a black cat.", fr:"C’est un chat noir.", n:1},
   {en:"It's a very cold day.", fr:"C’est une journée très froide.", n:1},
   {en:"This green frog is funny.", fr:"Cette grenouille verte est drôle.", n:1},
   {en:"Is it windy?", fr:"Y a-t-il du vent ?", n:1},
   {en:"The lion has got big teeth.", fr:"Le lion a de grandes dents.", n:2},
   {en:"What a beautiful blue butterfly!", fr:"Quel beau papillon bleu !", n:2},
   {en:"It is a very old tree.", fr:"C’est un très vieil arbre.", n:2},
   {en:"Kiko has got a small white rabbit.", fr:"Kiko a un petit lapin blanc.", n:3},
   {en:"There is a big snake in the grass.", fr:"Il y a un gros serpent dans l’herbe.", n:3},
   {en:"The young tiger has got very big feet.", fr:"Le jeune tigre a de très grandes pattes.", n:3}
  ]},
 {id:"imperatif", nom:"Donner un ordre : l’impératif",
  lecon:{regle:"Pour donner un ordre ou un conseil, on utilise le <b>verbe tout seul</b> : <b>Run!</b> (Cours !). Pour interdire, on met <b>Don’t</b> devant : <b>Don’t run!</b> (Ne cours pas !). C’est la même forme pour une ou plusieurs personnes. Pour dire « faisons », on utilise <b>Let’s</b> : <b>Let’s go!</b>",
   exemples:[
    {en:"Listen to the birds!", fr:"Écoute les oiseaux !"},
    {en:"Don't touch the snake!", fr:"Ne touche pas le serpent !"},
    {en:"Let's climb this tree!", fr:"Grimpons à cet arbre !"}
   ],
   piege:"Pour interdire, not tout seul ne suffit pas : Don’t run!, et pas Not run! ni No run!"},
  trous:[
   {q:"___ here, please!", r:"Come", faux:["Comes","To come"], fr:"Viens ici, s’il te plaît !", pourquoi:"L’impératif, c’est le verbe tout seul : Come!", n:1},
   {q:"___ touch the snake!", r:"Don't", faux:["Not","No"], fr:"Ne touche pas le serpent !", pourquoi:"Pour interdire, on commence par Don’t.", n:1},
   {q:"___ to the birds!", r:"Listen", faux:["Listens","Listening"], fr:"Écoute les oiseaux !", pourquoi:"Pour donner un ordre, on utilise le verbe tout seul : Listen!", n:1},
   {q:"Don't ___ in the river!", r:"swim", faux:["swims","to swim"], fr:"Ne nage pas dans la rivière !", pourquoi:"Après Don’t, le verbe reste nu : swim.", n:1},
   {q:"___ go to the beach!", r:"Let's", faux:["Us","Let"], fr:"Allons à la plage !", pourquoi:"Pour proposer « allons-y, faisons », on utilise Let’s.", n:1},
   {q:"___ run! The lion is asleep.", r:"Don't", faux:["Doesn't","Not"], fr:"Ne cours pas ! Le lion dort.", pourquoi:"Pour interdire, c’est toujours Don’t, jamais Doesn’t.", n:1},
   {q:"___ quiet, please!", r:"Be", faux:["Are","Is"], fr:"Sois silencieux, s’il te plaît !", pourquoi:"L’impératif de be est tout simplement be : Be quiet!", n:2},
   {q:"Don't ___ afraid!", r:"be", faux:["are","have"], fr:"N’aie pas peur !", pourquoi:"« Avoir peur » se dit be afraid : Don’t be afraid!", n:2},
   {q:"Let's ___ the monkey!", r:"catch", faux:["to catch","catches"], fr:"Attrapons le singe !", pourquoi:"Après Let’s, le verbe reste nu : catch.", n:2},
   {q:"Please ___ your bags, children.", r:"open", faux:["opens","to open"], fr:"Ouvrez vos sacs, les enfants, s’il vous plaît.", pourquoi:"Même pour plusieurs personnes, l’impératif ne change pas : open.", n:2},
   {q:"It's very cold. ___ the door!", r:"Close", aussi:["Shut"], faux:["Closes","Don't close"], fr:"Il fait très froid. Ferme la porte !", pourquoi:"Un ordre positif : le verbe tout seul, Close!", n:2},
   {q:"___ the tree. It's too old!", r:"Don't climb", faux:["Climb not","No climb"], fr:"Ne grimpe pas à l’arbre. Il est trop vieux !", pourquoi:"L’interdiction se construit avec Don’t + verbe.", n:2},
   {q:"Kiko, ___ the hat to Pip!", r:"throw", faux:["throws","can throw"], fr:"Kiko, lance le chapeau à Pip !", pourquoi:"On s’adresse à Kiko et on lui donne un ordre : throw, sans s.", n:3},
   {q:"___ hide behind this rock. Quick!", r:"Let's", faux:["Let","Us"], fr:"Cachons-nous derrière ce rocher. Vite !", pourquoi:"« Cachons-nous » se dit Let’s hide : le ’s est indispensable.", n:3},
   {q:"___ shout, Juno! The tiger is asleep.", r:"Please don't", faux:["Please not","Don't to"], fr:"S’il te plaît, ne crie pas, Juno ! Le tigre dort.", pourquoi:"Pour être poli, on ajoute please, mais on garde don’t : Please don’t shout!", n:3},
   {q:"Don't ___ noisy, and look at the owl.", r:"be", faux:["are","make"], fr:"Ne sois pas bruyant, et regarde la chouette.", pourquoi:"Devant un adjectif comme noisy, il faut be : Don’t be noisy!", n:3}
  ],
  ordres:[
   {en:"Look at the monkey!", fr:"Regarde le singe !", n:1},
   {en:"Don't touch my hat!", fr:"Ne touche pas à mon chapeau !", n:1},
   {en:"Let's climb this tree!", fr:"Grimpons à cet arbre !", n:1},
   {en:"Don't be afraid!", fr:"N’aie pas peur !", n:1},
   {en:"Don't swim with the crocodiles!", fr:"Ne nage pas avec les crocodiles !", n:2},
   {en:"Let's hide behind the big rock!", fr:"Cachons-nous derrière le gros rocher !", n:2},
   {en:"Don't pull the tiger's tail!", fr:"Ne tire pas la queue du tigre !", n:2},
   {en:"Don't jump on the back of the elephant!", fr:"Ne saute pas sur le dos de l’éléphant !", n:3},
   {en:"Let's climb to the top of this tree!", fr:"Grimpons jusqu’en haut de cet arbre !", n:3},
   {en:"Don't push Pip into the cold river!", fr:"Ne pousse pas Pip dans la rivière froide !", n:3}
  ]}
],
dialogues:[
 {id:"vine-d1", titre:"La leçon de grimpe", qui:"kiko", tours:[
  {qui:"kiko", en:"Welcome to my tree house! Can you climb?", fr:"Bienvenue dans ma cabane dans l’arbre ! Sais-tu grimper ?"},
  {consigne:"Réponds oui, avec une réponse courte.", choix:[
   {en:"Yes, I am.", ok:false, fr:"", pourquoi:"La question commence par Can : on répond Yes, I can."},
   {en:"Yes, I can.", ok:true, fr:"Oui."},
   {en:"Yes, I climb can.", ok:false, fr:"", pourquoi:"La réponse courte est toute simple : Yes, I can."}
  ]},
  {qui:"kiko", en:"Great! And your friend Moss, can he climb?", fr:"Super ! Et ton ami Moss, il sait grimper ?"},
  {consigne:"Non, mais il sait nager.", choix:[
   {en:"No, he can't, but he cans swim.", ok:false, fr:"", pourquoi:"Can ne prend jamais de s : he can swim."},
   {en:"No, he can't, but he can to swim.", ok:false, fr:"", pourquoi:"Après can, pas de to : he can swim."},
   {en:"No, he can't, but he can swim.", ok:true, fr:"Non, mais il sait nager."}
  ]},
  {qui:"kiko", en:"OK, Moss, wait here! Now look up. What can you see?", fr:"D’accord, Moss, attends ici ! Maintenant, regarde en haut. Que vois-tu ?"},
  {consigne:"Tu vois un serpent vert.", choix:[
   {en:"I can see a green snake.", ok:true, fr:"Je vois un serpent vert."},
   {en:"I can see a snake green.", ok:false, fr:"", pourquoi:"L’adjectif vient avant le nom : a green snake."},
   {en:"I can see a green spider.", ok:false, fr:"Je vois une araignée verte.", pourquoi:"Spider, c’est une araignée. Un serpent se dit snake."}
  ]},
  {qui:"kiko", en:"That's Lucy. She's very kind, but her mouth is closed with a zip!", fr:"C’est Lucy. Elle est très gentille, mais sa bouche est fermée par une fermeture éclair !"},
  {consigne:"Pip a peur. Rassure-le !", choix:[
   {en:"Don't have afraid, Pip!", ok:false, fr:"", pourquoi:"« Avoir peur » se dit be afraid : Don’t be afraid!"},
   {en:"Don't be afraid, Pip!", ok:true, fr:"N’aie pas peur, Pip !"},
   {en:"Not be afraid, Pip!", ok:false, fr:"", pourquoi:"Pour interdire ou rassurer, on commence par Don’t."}
  ]},
  {qui:"kiko", en:"Pip is under a leaf! Come on, let's help Lucy. What's your idea?", fr:"Pip est sous une feuille ! Allez, aidons Lucy. C’est quoi, ton idée ?"},
  {consigne:"Propose à Kiko de tirer la fermeture ensemble.", choix:[
   {en:"Let's push the zip!", ok:false, fr:"Poussons la fermeture éclair !", pourquoi:"Push, c’est pousser. Tirer se dit pull."},
   {en:"Let's to pull the zip!", ok:false, fr:"", pourquoi:"Après Let’s, le verbe reste nu : Let’s pull."},
   {en:"Let's pull the zip!", ok:true, fr:"Tirons la fermeture éclair !"}
  ]},
  {qui:"kiko", en:"ZZZIP! Listen! Lucy can sing! Oh... Lucy can't sing very well.", fr:"ZZZIP ! Écoute ! Lucy sait chanter ! Oh… Lucy ne chante pas très bien."}
 ]},
 {id:"vine-d2", titre:"Quel temps fait-il là-haut ?", qui:"kiko", tours:[
  {qui:"kiko", en:"You're at the top of the big tree! What's the weather like?", fr:"Tu es en haut du grand arbre ! Quel temps fait-il ?"},
  {consigne:"Il y a du soleil.", choix:[
   {en:"It's sunny.", ok:true, fr:"Il y a du soleil."},
   {en:"It has sunny.", ok:false, fr:"", pourquoi:"Pour la météo, on utilise it’s : It’s sunny."},
   {en:"It's snowy.", ok:false, fr:"Il y a de la neige.", pourquoi:"Snowy vient de snow, la neige. Le soleil, c’est sun, donc sunny."}
  ]},
  {qui:"kiko", en:"Perfect! What can you see on the beach?", fr:"Parfait ! Que vois-tu sur la plage ?"},
  {consigne:"Il y a deux petits singes.", choix:[
   {en:"There are two smalls monkeys.", ok:false, fr:"", pourquoi:"L’adjectif ne prend jamais de s : small monkeys."},
   {en:"There are two small monkeys.", ok:true, fr:"Il y a deux petits singes."},
   {en:"There is two small monkeys.", ok:false, fr:"", pourquoi:"Deux singes, c’est un pluriel : There are."}
  ]},
  {qui:"kiko", en:"My monkeys! What have they got?", fr:"Mes singes ! Qu’est-ce qu’ils ont ?"},
  {consigne:"Ils ont le chapeau de Pip !", choix:[
   {en:"They've got the hat Pip!", ok:false, fr:"", pourquoi:"On met le propriétaire d’abord, avec ’s : Pip’s hat."},
   {en:"They're got Pip's hat!", ok:false, fr:"", pourquoi:"They’re = they are. Pour « ils ont » : They’ve got (= they have got)."},
   {en:"They've got Pip's hat!", ok:true, fr:"Ils ont le chapeau de Pip !"}
  ]},
  {qui:"kiko", en:"Not again! Can they hear you?", fr:"Encore ! Est-ce qu’ils t’entendent ?"},
  {consigne:"Prends ton porte-voix et dis-leur de ne pas lancer le chapeau.", choix:[
   {en:"Don't throw the hat!", ok:true, fr:"Ne lancez pas le chapeau !"},
   {en:"Throw the hat!", ok:false, fr:"Lancez le chapeau !", pourquoi:"Là, tu leur demandes de le lancer ! Pour interdire : Don’t throw…"},
   {en:"Don't throws the hat!", ok:false, fr:"", pourquoi:"Après Don’t, le verbe reste nu : throw."}
  ]},
  {qui:"kiko", en:"Oh no, the hat is in the river, with the crocodile!", fr:"Oh non, le chapeau est dans la rivière, avec le crocodile !"},
  {consigne:"Préviens Pip : il ne doit pas nager ici.", choix:[
   {en:"Swim here, Pip!", ok:false, fr:"Nage ici, Pip !", pourquoi:"Attention, tu l’envoies vers le crocodile ! Pour interdire : Don’t swim."},
   {en:"Don't swim here, Pip!", ok:true, fr:"Ne nage pas ici, Pip !"},
   {en:"You no swim here, Pip!", ok:false, fr:"", pourquoi:"Pour interdire, on dit Don’t + verbe : Don’t swim here!"}
  ]},
  {qui:"kiko", en:"Look! The crocodile has got the hat on his head. It's very elegant!", fr:"Regarde ! Le crocodile a le chapeau sur la tête. C’est très élégant !"}
 ]}
],
textes:[
 {id:"vine-t1", titre:"Le carnet de Kiko", phrases:[
  {en:"This is my friend Coconut. He's a young monkey.", fr:"Voici mon ami Coconut. C’est un jeune singe."},
  {en:"He has got brown hair and very long arms.", fr:"Il a les poils bruns et de très longs bras."},
  {en:"He can climb trees and he can dance.", fr:"Il sait grimper aux arbres et il sait danser."},
  {en:"But he can't swim. He's afraid of the river!", fr:"Mais il ne sait pas nager. Il a peur de la rivière !"},
  {en:"His house is behind the big waterfall.", fr:"Sa maison est derrière la grande cascade."},
  {en:"When it's rainy, he sleeps under a big leaf.", fr:"Quand il pleut, il dort sous une grande feuille."},
  {en:"Don't show him your hat. He collects them!", fr:"Ne lui montre pas ton chapeau. Il les collectionne !"}
 ], questions:[
  {q:"What animal is Coconut?", qfr:"Quel animal est Coconut ?", r:"a monkey", faux:["a parrot","a rabbit"], preuve:0, pourquoi:"He’s a young monkey : un jeune singe, et pas une noix de coco !"},
  {q:"What can't Coconut do?", qfr:"Que ne sait pas faire Coconut ?", r:"swim", faux:["climb","dance"], preuve:3, pourquoi:"He can’t swim : il ne sait pas nager."},
  {q:"Where is his house?", qfr:"Où est sa maison ?", r:"behind the waterfall", faux:["under a leaf","in the river"], preuve:4, pourquoi:"Behind the big waterfall = derrière la grande cascade."},
  {q:"What does he collect?", qfr:"Que collectionne-t-il ?", r:"hats", faux:["leaves","flowers"], preuve:6, pourquoi:"Them remplace les chapeaux : garde bien le tien sur la tête !"}
 ]},
 {id:"vine-t2", titre:"Les règles de la jungle", phrases:[
  {en:"Welcome to Vine Jungle! Please read this.", fr:"Bienvenue à Vine Jungle ! Lisez ceci, s’il vous plaît."},
  {en:"Don't swim in the river. The crocodiles are hungry.", fr:"Ne nagez pas dans la rivière. Les crocodiles ont faim."},
  {en:"You can swim in the lake. It's cold but beautiful.", fr:"Vous pouvez nager dans le lac. Il est froid mais beau."},
  {en:"Don't touch the blue frogs.", fr:"Ne touchez pas les grenouilles bleues."},
  {en:"You can touch the green frogs. They love it!", fr:"Vous pouvez toucher les grenouilles vertes. Elles adorent ça !"},
  {en:"In winter, the big tree is closed. It's very windy.", fr:"En hiver, le grand arbre est fermé. Il y a beaucoup de vent."},
  {en:"Is that a lion behind you? Run!", fr:"C’est un lion, derrière vous ? Courez !"}
 ], questions:[
  {q:"Where can you swim?", qfr:"Où peut-on nager ?", r:"in the lake", faux:["in the river","in the sea"], preuve:2, pourquoi:"You can swim in the lake. Dans la rivière, c’est interdit : Don’t swim."},
  {q:"What colour are the friendly frogs?", qfr:"De quelle couleur sont les grenouilles gentilles ?", r:"green", faux:["blue","yellow"], preuve:4, pourquoi:"On peut toucher les vertes. Les bleues, surtout pas !"},
  {q:"When is the big tree closed?", qfr:"Quand le grand arbre est-il fermé ?", r:"in winter", faux:["in summer","in autumn"], preuve:5, pourquoi:"In winter = en hiver, à cause du vent."},
  {q:"What animal is behind you?", qfr:"Quel animal est derrière toi ?", r:"a lion", faux:["a crocodile","a frog"], preuve:6, pourquoi:"A lion behind you : un lion derrière toi. Cours !"}
 ]}
],
boss:{id:"zip",
 avant:[
  {qui:"zip", en:"ZZZIP! Look at me, darling. Now look again. New colour!", fr:"ZZZIP ! Regarde-moi, très chère. Maintenant, regarde encore. Nouvelle couleur !"},
  {qui:"kiko", en:"Lady Zip! Open the lion's mouth! He can't eat, he can't sing!", fr:"Lady Zip ! Ouvre la bouche du lion ! Il ne peut pas manger, il ne peut pas chanter !"},
  {qui:"zip", en:"Lions can't sing, darling. A zip is very elegant. Do you want one?", fr:"Les lions ne savent pas chanter, ma chère. Une fermeture éclair, c’est très élégant. Tu en veux une ?"},
  {qui:"pip", en:"No, thank you! I'm a very talkative bird!", fr:"Non merci ! Je suis un oiseau très bavard !"},
  {qui:"hero", en:"You can change colour, Lady Zip, but you can't hide from my voice!", fr:"Tu peux changer de couleur, Lady Zip, mais tu ne peux pas te cacher de ma voix !"}
 ],
 apres:[
  {qui:"zip", en:"My zips! They're all open! And I'm... orange? How horrible!", fr:"Mes fermetures ! Elles sont toutes ouvertes ! Et je suis… orange ? Quelle horreur !"},
  {qui:"kiko", en:"Listen! ROAR! Tweet! Hiss! The jungle can speak again!", fr:"Écoute ! GROAR ! Cui-cui ! Sss ! La jungle peut parler à nouveau !"},
  {qui:"juno", en:"And that, in her last pocket? It's an echo shell! What a beautiful sound!", fr:"Et ça, dans sa dernière poche ? C’est un coquillage-écho ! Quel beau son !"},
  {qui:"pip", en:"Four shells, {NOM}! We're halfway! Don't tell the crocodile about my hat.", fr:"Quatre coquillages, {NOM} ! On est à la moitié ! Ne parle pas de mon chapeau au crocodile."}
 ],
 piques:[
  {en:"Can you see me? No, you can't!", fr:"Tu me vois ? Eh non !"},
  {en:"Zip your mouth, darling!", fr:"Ferme ta bouche, très chère !"},
  {en:"Green is so last season. Purple!", fr:"Le vert, c’est tellement démodé. Violet !"},
  {en:"Don't touch my pockets!", fr:"Ne touche pas à mes poches !"}
 ]},
recrue:{id:"rook", scene:[
 {qui:"rook", en:"Don't move! You're standing on my map.", fr:"Ne bouge plus ! Tu marches sur ma carte."},
 {qui:"hero", en:"Sorry! Oh... your coat is made of maps!", fr:"Pardon ! Oh… ton manteau est fait de cartes !"},
 {qui:"rook", en:"Of course. I'm Rook. I can draw any island. And I can fold it into a bird.", fr:"Évidemment. Je suis Rook. Je peux dessiner n’importe quelle île. Et je peux la plier en oiseau."},
 {qui:"pip", en:"Excuse me! I'm the navigator here! But... can you find my hat?", fr:"Excuse-moi ! C’est moi, le navigateur ici ! Mais… tu peux retrouver mon chapeau ?"},
 {qui:"rook", en:"It's on a crocodile. Easy. Four islands to go, {NOM}. Let's sail!", fr:"Il est sur un crocodile. Facile. Plus que quatre îles, {NOM}. En mer !"}
]}
});
