// Île 3 — Bell Island. Données pures (voir le schéma dans le cahier des charges).
window.ILES = window.ILES || [];
ILES.push({
num:3, id:"bell", nom:"Bell Island", sousTitre:"L’école aux cloches géantes",
theme:"L’école, les matières, les jours, les mois, compter jusqu’à 100",
arrivee:[
 {qui:"pip", en:"A school on a rock, with giant bells! But no DING, no DONG. How strange!", fr:"Une école sur un rocher, avec des cloches géantes ! Mais pas de DING, pas de DONG. Comme c’est étrange !"},
 {qui:"bella", en:"Oh, visitors! I'm Bella, the teacher. Is it Monday? Is it July? I don't know!", fr:"Oh, des visiteurs ! Je suis Bella, la maîtresse. On est lundi ? On est en juillet ? Je ne sais pas !"},
 {qui:"tess", en:"The timetable is white. The calendar is white. Even the clock is white!", fr:"L’emploi du temps est blanc. Le calendrier est blanc. Même l’horloge est blanche !"},
 {qui:"bella", en:"It's Professor Blank. He rubs out all our words with his big sponge.", fr:"C’est le professeur Blank. Il efface tous nos mots avec sa grosse éponge."},
 {qui:"moss", en:"A school... without words. That is... very sad.", fr:"Une école… sans mots. C’est… très triste."},
 {qui:"pip", en:"No words, so no homework! Maybe it isn't so bad...", fr:"Pas de mots, donc pas de devoirs ! Ce n’est peut-être pas si mal…"},
 {qui:"hero", en:"Pip! Come on, let's wake up the bells!", fr:"Pip ! Allez, réveillons les cloches !"}
],
lots:[
 {id:"bell-1", nom:"Dans la classe", mots:[
  {id:"pen", en:"pen", fr:"stylo", e:"🖊️", alt:[], ph:"My pen is blue.", phfr:"Mon stylo est bleu.", astuce:""},
  {id:"pencil", en:"pencil", fr:"crayon à papier", e:"✏️", alt:[], ph:"Her pencil is very short.", phfr:"Son crayon est très court.", astuce:"Faux ami : en anglais, a crayon, c’est un crayon de cire !"},
  {id:"rubber", en:"rubber", fr:"gomme", e:null, alt:["eraser"], ph:"The rubber is in my hand.", phfr:"La gomme est dans ma main.", astuce:"Rubber en Angleterre, eraser en Amérique."},
  {id:"ruler", en:"ruler", fr:"règle", e:"📏", alt:[], ph:"This ruler is twenty centimetres long.", phfr:"Cette règle mesure vingt centimètres.", astuce:""},
  {id:"scissors", en:"scissors", fr:"ciseaux", e:"✂️", alt:[], ph:"The scissors are on the desk.", phfr:"Les ciseaux sont sur le bureau.", astuce:"Le c est muet : « sizeuz »."},
  {id:"glue", en:"glue", fr:"colle", e:null, alt:[], ph:"Oh no, glue in my beard!", phfr:"Oh non, de la colle dans ma barbe !", astuce:"Rime avec blue. Très utile pour une chanson sur la colle bleue."},
  {id:"book", en:"book", fr:"livre", e:"📖", alt:[], ph:"This is Bella's favourite book.", phfr:"C’est le livre préféré de Bella.", astuce:""},
  {id:"exercise-book", en:"exercise book", fr:"cahier", e:"📓", alt:["notebook"], ph:"My exercise book is green.", phfr:"Mon cahier est vert.", astuce:"Mot à mot : un livre d’exercices."},
  {id:"pencil-case", en:"pencil case", fr:"trousse", e:null, alt:[], ph:"A crab is in my pencil case!", phfr:"Un crabe est dans ma trousse !", astuce:"Mot à mot : une boîte à crayons."},
  {id:"schoolbag", en:"schoolbag", fr:"cartable", e:"🎒", alt:["school bag", "satchel"], ph:"Your schoolbag is very big.", phfr:"Ton cartable est très grand.", astuce:""},
  {id:"desk", en:"desk", fr:"bureau (meuble)", e:null, alt:[], ph:"The teacher is behind her desk.", phfr:"La maîtresse est derrière son bureau.", astuce:""},
  {id:"chair", en:"chair", fr:"chaise", e:"🪑", alt:[], ph:"The cat is under the chair.", phfr:"Le chat est sous la chaise.", astuce:"Faux ami : rien à voir avec la chair. On dit « tchèr »."},
  {id:"board", en:"board", fr:"tableau (de classe)", e:null, alt:["blackboard","whiteboard"], ph:"The board is white.", phfr:"Le tableau est blanc.", astuce:"Tableau noir = blackboard, tableau blanc = whiteboard."},
  {id:"computer", en:"computer", fr:"ordinateur", e:"💻", alt:[], ph:"Our computer is very old.", phfr:"Notre ordinateur est très vieux.", astuce:""},
  {id:"school", en:"school", fr:"école", e:"🏫", alt:[], ph:"The school is on a rock.", phfr:"L’école est sur un rocher.", astuce:"Le ch se dit « k » : « skoul »."},
  {id:"teacher", en:"teacher", fr:"professeur", e:"👩‍🏫", alt:[], ph:"Our teacher is an owl.", phfr:"Notre professeur est une chouette.", astuce:"Teach = enseigner, teacher = celui ou celle qui enseigne."}
 ]},
 {id:"bell-2", nom:"Matières et consignes", mots:[
  {id:"maths", en:"maths", fr:"mathématiques", e:"➗", alt:["math","mathematics"], ph:"Moss is very good at maths.", phfr:"Moss est très bon en maths.", astuce:"Avec un s en Angleterre ; math, sans s, en Amérique."},
  {id:"science", en:"science", fr:"sciences", e:"🔬", alt:[], ph:"We have got science today.", phfr:"Nous avons sciences aujourd’hui.", astuce:"Au singulier en anglais : « saï-ennss »."},
  {id:"history", en:"history", fr:"histoire (matière)", e:null, alt:[], ph:"History is my favourite subject.", phfr:"L’histoire est ma matière préférée.", astuce:"L’histoire qu’on raconte le soir, c’est a story."},
  {id:"geography", en:"geography", fr:"géographie", e:"🌍", alt:[], ph:"The map is for geography.", phfr:"La carte est pour la géographie.", astuce:""},
  {id:"art", en:"art", fr:"arts plastiques", e:"🎨", alt:[], ph:"Art is on Friday.", phfr:"Les arts plastiques, c’est le vendredi.", astuce:""},
  {id:"music", en:"music", fr:"musique", e:"🎵", alt:[], ph:"Juno loves music.", phfr:"Juno adore la musique.", astuce:""},
  {id:"pe", en:"PE", fr:"EPS (sport à l’école)", e:null, alt:["P.E.", "physical education"], ph:"I have got my trainers for PE.", phfr:"J’ai mes baskets pour l’EPS.", astuce:"Deux lettres à épeler : « pi-i », pour Physical Education."},
  {id:"homework", en:"homework", fr:"devoirs", e:null, alt:[], ph:"The dog has got my homework!", phfr:"Le chien a mes devoirs !", astuce:"Jamais de s : homework = le travail (work) de la maison (home)."},
  {id:"listen", en:"listen", fr:"écouter", e:null, alt:[], ph:"Listen to the bells!", phfr:"Écoute les cloches !", astuce:"Le t est muet. Et on dit listen TO something."},
  {id:"read", en:"read", fr:"lire", e:null, alt:[], ph:"Read page ten, please.", phfr:"Lis la page dix, s’il te plaît.", astuce:""},
  {id:"write", en:"write", fr:"écrire", e:"✍️", alt:[], ph:"Write your name here.", phfr:"Écris ton nom ici.", astuce:"Le w est muet : « raït »."},
  {id:"open", en:"open", fr:"ouvrir", e:null, alt:[], ph:"Open your books, please.", phfr:"Ouvrez vos livres, s’il vous plaît.", astuce:""},
  {id:"close", en:"close", fr:"fermer", e:null, alt:["shut"], ph:"Close the door, Pip!", phfr:"Ferme la porte, Pip !", astuce:"Comme « clore ». On prononce « clôouz »."},
  {id:"sit-down", en:"sit down", fr:"s’asseoir", e:null, alt:[], ph:"Sit down on your chairs, please.", phfr:"Asseyez-vous sur vos chaises, s’il vous plaît.", astuce:"Down = vers le bas."},
  {id:"stand-up", en:"stand up", fr:"se lever, se mettre debout", e:null, alt:["get up"], ph:"Stand up, pirates!", phfr:"Levez-vous, les pirates !", astuce:"Up = vers le haut."},
  {id:"repeat", en:"repeat", fr:"répéter", e:null, alt:[], ph:"Repeat this word after me.", phfr:"Répète ce mot après moi.", astuce:""}
 ]},
 {id:"bell-3", nom:"Les mois de l’année", mots:[
  {id:"january", en:"January", fr:"janvier", e:null, alt:[], ph:"It is cold in January.", phfr:"Il fait froid en janvier.", astuce:"Les mois prennent toujours une majuscule en anglais."},
  {id:"february", en:"February", fr:"février", e:null, alt:[], ph:"February is a short month.", phfr:"Février est un mois court.", astuce:"N’oublie pas le premier r à l’écrit : Feb-r-uary."},
  {id:"march", en:"March", fr:"mars", e:null, alt:[], ph:"My birthday is in March.", phfr:"Mon anniversaire est en mars.", astuce:""},
  {id:"april", en:"April", fr:"avril", e:null, alt:[], ph:"The first of April is a funny day.", phfr:"Le premier avril est un jour drôle.", astuce:"Poisson d’avril se dit April fool!"},
  {id:"may", en:"May", fr:"mai", e:null, alt:[], ph:"Tess's birthday is in May.", phfr:"L’anniversaire de Tess est en mai.", astuce:""},
  {id:"june", en:"June", fr:"juin", e:null, alt:[], ph:"June is my favourite month.", phfr:"Juin est mon mois préféré.", astuce:"June a un n comme juin ; July a un l comme juillet."},
  {id:"july", en:"July", fr:"juillet", e:null, alt:[], ph:"We are on the boat in July.", phfr:"Nous sommes sur le bateau en juillet.", astuce:"L’accent est à la fin : « djou-LAÏ »."},
  {id:"august", en:"August", fr:"août", e:null, alt:[], ph:"The sea is warm in August.", phfr:"La mer est chaude en août.", astuce:""},
  {id:"september", en:"September", fr:"septembre", e:null, alt:[], ph:"School starts in September.", phfr:"L’école commence en septembre.", astuce:""},
  {id:"october", en:"October", fr:"octobre", e:"🎃", alt:[], ph:"Halloween is in October.", phfr:"Halloween est en octobre.", astuce:""},
  {id:"november", en:"November", fr:"novembre", e:null, alt:[], ph:"It is windy in November.", phfr:"Il y a du vent en novembre.", astuce:""},
  {id:"december", en:"December", fr:"décembre", e:"🎄", alt:[], ph:"Christmas is in December.", phfr:"Noël est en décembre.", astuce:""},
  {id:"day", en:"day", fr:"jour", e:null, alt:[], ph:"What a beautiful day!", phfr:"Quelle belle journée !", astuce:"Tous les jours de la semaine finissent par -day."},
  {id:"week", en:"week", fr:"semaine", e:null, alt:[], ph:"A week has got seven days.", phfr:"Une semaine a sept jours.", astuce:"Week-end = la fin (end) de la semaine."},
  {id:"month", en:"month", fr:"mois", e:null, alt:[], ph:"This month is very cold.", phfr:"Ce mois-ci est très froid.", astuce:"Finis avec la langue entre les dents : th."},
  {id:"year", en:"year", fr:"an, année", e:null, alt:[], ph:"A year has got twelve months.", phfr:"Une année a douze mois.", astuce:""}
 ]},
 {id:"bell-4", nom:"Les jours et les dizaines", mots:[
  {id:"monday", en:"Monday", fr:"lundi", e:null, alt:[], ph:"It is always Monday here!", phfr:"Ici, c’est toujours lundi !", astuce:"Moon-day : le jour de la lune, comme lundi !"},
  {id:"tuesday", en:"Tuesday", fr:"mardi", e:null, alt:[], ph:"We have got music on Tuesday.", phfr:"Nous avons musique le mardi.", astuce:"Tuesday est le 2e jour : pense à two."},
  {id:"wednesday", en:"Wednesday", fr:"mercredi", e:null, alt:[], ph:"I have got maths on Wednesday.", phfr:"J’ai maths le mercredi.", astuce:"Le premier d est muet : « ouènnz-déï »."},
  {id:"thursday", en:"Thursday", fr:"jeudi", e:null, alt:[], ph:"PE is on Thursday.", phfr:"L’EPS, c’est le jeudi.", astuce:""},
  {id:"friday", en:"Friday", fr:"vendredi", e:null, alt:[], ph:"Friday is fish day!", phfr:"Le vendredi, c’est le jour du poisson !", astuce:""},
  {id:"saturday", en:"Saturday", fr:"samedi", e:null, alt:[], ph:"The school is closed on Saturday.", phfr:"L’école est fermée le samedi.", astuce:"Le jour de Saturne."},
  {id:"sunday", en:"Sunday", fr:"dimanche", e:null, alt:[], ph:"Moss is lazy on Sunday.", phfr:"Moss est paresseux le dimanche.", astuce:"Le jour du soleil : sun-day."},
  {id:"thirty", en:"thirty", fr:"trente", e:"30", alt:[], ph:"The teacher has got thirty rulers.", phfr:"La maîtresse a trente règles.", astuce:"-ty = une dizaine, -teen = de 13 à 19."},
  {id:"forty", en:"forty", fr:"quarante", e:"40", alt:[], ph:"My father is forty.", phfr:"Mon père a quarante ans.", astuce:"Piège : four a un u, mais forty n’en a pas !"},
  {id:"fifty", en:"fifty", fr:"cinquante", e:"50", alt:[], ph:"The bell is fifty years old.", phfr:"La cloche a cinquante ans.", astuce:""},
  {id:"sixty", en:"sixty", fr:"soixante", e:"60", alt:[], ph:"An hour has got sixty minutes.", phfr:"Une heure a soixante minutes.", astuce:""},
  {id:"seventy", en:"seventy", fr:"soixante-dix", e:"70", alt:[], ph:"My grandfather is seventy.", phfr:"Mon grand-père a soixante-dix ans.", astuce:"Plus simple qu’en français : seven + ty."},
  {id:"eighty", en:"eighty", fr:"quatre-vingts", e:"80", alt:[], ph:"The old captain is eighty.", phfr:"La vieille capitaine a quatre-vingts ans.", astuce:"Un seul t : eight + y."},
  {id:"ninety", en:"ninety", fr:"quatre-vingt-dix", e:"90", alt:[], ph:"Open your book at page ninety.", phfr:"Ouvre ton livre à la page quatre-vingt-dix.", astuce:""},
  {id:"hundred", en:"a hundred", fr:"cent", e:"100", alt:["one hundred"], ph:"Moss has got a hundred books.", phfr:"Moss a cent livres.", astuce:"On dit a hundred ou one hundred, jamais hundred tout seul."}
 ]}
],
grammaire:[
 {id:"pluriels", nom:"Le pluriel des noms",
  lecon:{regle:"En général, on ajoute un <b>-s</b>, et on le prononce : one pen, two pen<b>s</b>. Après s, x, ch ou sh, on ajoute <b>-es</b> : two box<b>es</b>. Après une consonne + y, le y devient <b>-ies</b> : a baby, two bab<b>ies</b>. Quelques rebelles changent tout : child → <b>children</b>, foot → <b>feet</b>, tooth → <b>teeth</b>, man → <b>men</b>.",
   exemples:[
    {en:"I've got three pencils.", fr:"J’ai trois crayons."},
    {en:"The boxes are red.", fr:"Les boîtes sont rouges."},
    {en:"The children are at school.", fr:"Les enfants sont à l’école."}
   ],
   piege:"Les adjectifs ne prennent jamais de s : two red pens, et pas two reds pens."},
  trous:[
   {q:"I've got two ___.", r:"pens", faux:["pen","penes"], fr:"J’ai deux stylos.", pourquoi:"Deux stylos, c’est un pluriel : on ajoute simplement -s.", n:1},
   {q:"The three ___ are old.", r:"bells", faux:["bell","belles"], fr:"Les trois cloches sont vieilles.", pourquoi:"Trois cloches : on ajoute -s à bell.", n:1},
   {q:"Bella has got one ___.", r:"ruler", faux:["rulers","rules"], fr:"Bella a une règle.", pourquoi:"One = un seul : pas de s au singulier.", n:1},
   {q:"Ten ___ are on the desk.", r:"books", faux:["book","bookes"], fr:"Dix livres sont sur le bureau.", pourquoi:"Dix livres, c’est un pluriel : book + s.", n:1},
   {q:"A week has got seven ___.", r:"days", faux:["day","daies"], fr:"Une semaine a sept jours.", pourquoi:"Devant le y, il y a une voyelle (a) : on ajoute simplement -s, days.", n:1},
   {q:"The ___ are noisy today.", r:"pupils", aussi:["students"], faux:["pupil","pupiles"], fr:"Les élèves sont bruyants aujourd’hui.", pourquoi:"Les élèves sont plusieurs : pupil + s.", n:1},
   {q:"Tess has got two ___.", r:"boxes", faux:["boxs","box"], fr:"Tess a deux boîtes.", pourquoi:"Après un x, on ajoute -es : boxes.", n:2},
   {q:"The two ___ are asleep.", r:"babies", faux:["babys","baby"], fr:"Les deux bébés dorment.", pourquoi:"Consonne + y : le y devient -ies, donc babies.", n:2},
   {q:"The school has got four ___.", r:"classes", faux:["class","classs"], fr:"L’école a quatre classes.", pourquoi:"Class finit déjà par s : on ajoute -es, classes.", n:2},
   {q:"Bella has got a lot of ___.", r:"stories", faux:["storys","story"], fr:"Bella a beaucoup d’histoires.", pourquoi:"Consonne + y : story devient stories.", n:2},
   {q:"The ___ are at school.", r:"children", aussi:["kids"], faux:["childs","childrens"], fr:"Les enfants sont à l’école.", pourquoi:"Child est un rebelle : au pluriel, c’est children, sans s.", n:2},
   {q:"Pip has got two orange ___.", r:"feet", faux:["foots","feets"], fr:"Pip a deux pattes orange.", pourquoi:"Foot change de voyelle au pluriel : feet, sans s.", n:2},
   {q:"The shark has got a hundred ___.", r:"teeth", faux:["tooths","teeths"], fr:"Le requin a cent dents.", pourquoi:"Tooth change de voyelle au pluriel, comme foot : teeth.", n:3},
   {q:"Moss has got two ___.", r:"red pens", faux:["reds pens","red pen"], fr:"Moss a deux stylos rouges.", pourquoi:"L’adjectif ne prend jamais de s, seulement le nom : red pens.", n:3},
   {q:"The two ___ are captains.", r:"men", faux:["mans","mens"], fr:"Les deux hommes sont capitaines.", pourquoi:"Man devient men au pluriel, sans s.", n:3},
   {q:"My ___ long.", r:"hair is", faux:["hairs are","hairs is"], fr:"Mes cheveux sont longs.", pourquoi:"Pour toute la chevelure, on dit hair, au singulier : my hair is long.", n:3}
  ],
  ordres:[
   {en:"The boxes are red.", fr:"Les boîtes sont rouges.", n:1},
   {en:"I have got three pens.", fr:"J’ai trois stylos.", n:1},
   {en:"The children are noisy.", fr:"Les enfants sont bruyants.", n:1},
   {en:"Your feet are orange!", fr:"Tes pattes sont orange !", n:1},
   {en:"The babies have got two teeth.", fr:"Les bébés ont deux dents.", n:2},
   {en:"My red pencils are very short.", fr:"Mes crayons rouges sont très courts.", n:2},
   {en:"Are the children at school?", fr:"Les enfants sont-ils à l’école ?", n:2},
   {en:"Bella has got a hundred books about owls.", fr:"Bella a cent livres sur les chouettes.", n:3},
   {en:"The two men have got very long beards.", fr:"Les deux hommes ont de très longues barbes.", n:3},
   {en:"Our classes are small but they are noisy.", fr:"Nos classes sont petites mais elles sont bruyantes.", n:3}
  ]},
 {id:"there-is", nom:"There is, there are (il y a)",
  lecon:{regle:"« Il y a » se dit <b>there is</b> (ou <b>there’s</b>) devant <b>une seule</b> chose et <b>there are</b> devant <b>plusieurs</b>. Pour dire non : <b>there isn’t</b>, <b>there aren’t</b>. Pour poser une question, on inverse : <b>Is there</b>…? <b>Are there</b>…?",
   exemples:[
    {en:"There is a crab on my desk.", fr:"Il y a un crabe sur mon bureau."},
    {en:"There are twelve months in a year.", fr:"Il y a douze mois dans une année."},
    {en:"There isn't a computer.", fr:"Il n’y a pas d’ordinateur."},
    {en:"Are there two bells? Yes, there are.", fr:"Y a-t-il deux cloches ? Oui."}
   ],
   piege:"« Il y a » contient le verbe avoir, mais en anglais on utilise be : there is, jamais it has ni there has."},
  trous:[
   {q:"There ___ a crab on my desk.", r:"is", faux:["are","has"], fr:"Il y a un crabe sur mon bureau.", pourquoi:"Un seul crabe : there is.", n:1},
   {q:"There ___ two bells.", r:"are", faux:["is","have"], fr:"Il y a deux cloches.", pourquoi:"Deux cloches, c’est un pluriel : there are.", n:1},
   {q:"There ___ seven days in a week.", r:"are", faux:["is","have"], fr:"Il y a sept jours dans une semaine.", pourquoi:"Sept jours, c’est un pluriel : there are.", n:1},
   {q:"___ is a cat under the chair.", r:"There", faux:["It","They"], fr:"Il y a un chat sous la chaise.", pourquoi:"« Il y a » commence par there : There is a cat.", n:1},
   {q:"There ___ a pen in my bag.", r:"is", faux:["are","has"], fr:"Il y a un stylo dans mon sac.", pourquoi:"Un seul stylo : there is.", n:1},
   {q:"There ___ thirty pupils in the class.", r:"are", faux:["is","have"], fr:"Il y a trente élèves dans la classe.", pourquoi:"Trente élèves, c’est un pluriel : there are.", n:1},
   {q:"There ___ a computer in the classroom.", r:"isn't", faux:["aren't","hasn't"], fr:"Il n’y a pas d’ordinateur dans la classe.", pourquoi:"Une seule chose et une négation : there isn’t.", n:2},
   {q:"There ___ two teachers here.", r:"aren't", faux:["isn't","haven't"], fr:"Il n’y a pas deux professeurs ici.", pourquoi:"Un pluriel et une négation : there aren’t.", n:2},
   {q:"___ there a map on the board?", r:"Is", faux:["Are","Has"], fr:"Y a-t-il une carte au tableau ?", pourquoi:"Une seule carte : la question commence par Is there.", n:2},
   {q:"___ there four boxes?", r:"Are", faux:["Is","Have"], fr:"Y a-t-il quatre boîtes ?", pourquoi:"Quatre boîtes, c’est un pluriel : Are there…?", n:2},
   {q:"___ a fish in your schoolbag!", r:"There's", faux:["It has","There are"], fr:"Il y a un poisson dans ton cartable !", pourquoi:"There’s est la forme courte de there is.", n:2},
   {q:"Is there a rubber? Yes, there ___.", r:"is", faux:["are","has"], fr:"Y a-t-il une gomme ? Oui.", pourquoi:"La réponse courte reprend la question : Is there…? Yes, there is.", n:2},
   {q:"Are there three clocks? No, there ___.", r:"aren't", faux:["isn't","are"], fr:"Y a-t-il trois horloges ? Non.", pourquoi:"Are there…? donne No, there aren’t.", n:3},
   {q:"How many days ___ in June?", r:"are there", faux:["there are","is there"], fr:"Combien de jours y a-t-il en juin ?", pourquoi:"C’est une question : on inverse, et days est au pluriel : are there.", n:3},
   {q:"There ___ children in the school.", r:"are", faux:["is","have"], fr:"Il y a des enfants dans l’école.", pourquoi:"Children est un pluriel, même sans s : there are.", n:3},
   {q:"There are ___ on the board.", r:"two words", faux:["one word","a word"], fr:"Il y a deux mots au tableau.", pourquoi:"There are annonce toujours un pluriel : two words.", n:3}
  ],
  ordres:[
   {en:"There is a small cat.", fr:"Il y a un petit chat.", n:1},
   {en:"There are three books.", fr:"Il y a trois livres.", n:1},
   {en:"Is there a bell?", fr:"Y a-t-il une cloche ?", n:1},
   {en:"There isn't a computer.", fr:"Il n’y a pas d’ordinateur.", n:1},
   {en:"There are three very big bells.", fr:"Il y a trois très grosses cloches.", n:2},
   {en:"There is a very big crab!", fr:"Il y a un très gros crabe !", n:2},
   {en:"Are there two owls at school?", fr:"Y a-t-il deux chouettes à l’école ?", n:2},
   {en:"There are thirty chairs in the big classroom.", fr:"Il y a trente chaises dans la grande classe.", n:3},
   {en:"Is there an octopus behind the teacher's desk?", fr:"Y a-t-il une pieuvre derrière le bureau du professeur ?", n:3},
   {en:"How many days are there in a week?", fr:"Combien de jours y a-t-il dans une semaine ?", n:3}
  ]},
 {id:"prepositions", nom:"Où est-ce ? Les prépositions de lieu",
  lecon:{regle:"Pour dire où se trouve quelque chose : <b>in</b> = dans, <b>on</b> = sur (ça touche), <b>under</b> = sous, <b>behind</b> = derrière, <b>in front of</b> = devant, <b>next to</b> = à côté de, <b>between… and…</b> = entre… et… La question est <b>Where is…?</b> ou, au pluriel, <b>Where are…?</b>",
   exemples:[
    {en:"The pen is in the pencil case.", fr:"Le stylo est dans la trousse."},
    {en:"The cat is under the desk.", fr:"Le chat est sous le bureau."},
    {en:"Pip is next to Moss.", fr:"Pip est à côté de Moss."},
    {en:"The bell is between the school and the sea.", fr:"La cloche est entre l’école et la mer."}
   ],
   piege:"Next to et in front of sont en plusieurs morceaux : n’oublie ni to, ni of."},
  trous:[
   {q:"The pen is ___ the desk.", r:"on", faux:["in","under"], fr:"Le stylo est sur le bureau.", pourquoi:"Il est posé dessus et il le touche : on.", n:1},
   {q:"The book is ___ my schoolbag.", r:"in", faux:["on","under"], fr:"Le livre est dans mon cartable.", pourquoi:"Il est à l’intérieur : in.", n:1},
   {q:"The cat is ___ the chair.", r:"under", faux:["on","in"], fr:"Le chat est sous la chaise.", pourquoi:"Il est en dessous : under.", n:1},
   {q:"Pip is ___ the door.", r:"behind", faux:["between","under"], fr:"Pip est derrière la porte.", pourquoi:"Derrière se dit behind.", n:1},
   {q:"There's a parrot ___ your head!", r:"on", faux:["in","under"], fr:"Il y a un perroquet sur ta tête !", pourquoi:"Il est posé dessus : on. In your head, il serait dans ton cerveau !", n:1},
   {q:"The rubber is ___ the pencil case.", r:"in", faux:["on","behind"], fr:"La gomme est dans la trousse.", pourquoi:"À l’intérieur, c’est in.", n:1},
   {q:"Moss is ___ the door.", r:"next to", aussi:["beside"], faux:["next","next of"], fr:"Moss est à côté de la porte.", pourquoi:"À côté de se dit next to : n’oublie pas to.", n:2},
   {q:"Bella is ___ the board.", r:"in front of", faux:["in front","behind"], fr:"Bella est devant le tableau.", pourquoi:"Devant se dit in front of, avec of à la fin.", n:2},
   {q:"The ruler is ___ the pen and the book.", r:"between", faux:["behind","next to"], fr:"La règle est entre le stylo et le livre.", pourquoi:"Entre deux choses, on utilise between.", n:2},
   {q:"___ the scissors?", r:"Where are", faux:["Where is","Who are"], fr:"Où sont les ciseaux ?", pourquoi:"Scissors est toujours au pluriel : Where are the scissors?", n:2},
   {q:"The glue is ___ the chair. Don't sit down!", r:"on", faux:["under","behind"], fr:"La colle est sur la chaise. Ne t’assieds pas !", pourquoi:"Posée dessus : on. Aïe, le pantalon !", n:2},
   {q:"The bell is between the school ___ the sea.", r:"and", faux:["to","of"], fr:"La cloche est entre l’école et la mer.", pourquoi:"Between va toujours avec and : between A and B.", n:2},
   {q:"Pip is in front ___ the computer.", r:"of", faux:["to","from"], fr:"Pip est devant l’ordinateur.", pourquoi:"L’expression complète est in front of.", n:3},
   {q:"The boat is next ___ the island.", r:"to", faux:["of","at"], fr:"Le bateau est à côté de l’île.", pourquoi:"L’expression complète est next to.", n:3},
   {q:"Where's my pencil? ___ behind your ear!", r:"It's", faux:["He's","Is"], fr:"Où est mon crayon ? Il est derrière ton oreille !", pourquoi:"My pencil est un objet : on le remplace par it, et on dit It’s.", n:3},
   {q:"Where are the books? ___ under the desk.", r:"They're", faux:["It's","There"], fr:"Où sont les livres ? Ils sont sous le bureau.", pourquoi:"The books = they : They’re under the desk.", n:3}
  ],
  ordres:[
   {en:"Pip is behind Moss.", fr:"Pip est derrière Moss.", n:1},
   {en:"Where is my ruler?", fr:"Où est ma règle ?", n:1},
   {en:"It's under your chair.", fr:"C’est sous ta chaise.", n:1},
   {en:"He is in the box.", fr:"Il est dans la boîte.", n:1},
   {en:"The glue is on the desk.", fr:"La colle est sur le bureau.", n:2},
   {en:"The owl is next to Pip.", fr:"La chouette est à côté de Pip.", n:2},
   {en:"Where are the teacher's scissors?", fr:"Où sont les ciseaux du professeur ?", n:2},
   {en:"Moss is asleep in front of the board.", fr:"Moss dort devant le tableau.", n:3},
   {en:"There is a pirate in front of our school!", fr:"Il y a un pirate devant notre école !", n:3},
   {en:"The little crab is next to your homework.", fr:"Le petit crabe est à côté de tes devoirs.", n:3}
  ]}
],
dialogues:[
 {id:"bell-d1", titre:"Le premier cours de Bella", qui:"bella", tours:[
  {qui:"bella", en:"Good morning, class! Sit down, please. What day is it today?", fr:"Bonjour, la classe ! Asseyez-vous, s’il vous plaît. Quel jour sommes-nous ?"},
  {consigne:"Aujourd’hui, c’est mardi. Réponds.", choix:[
   {en:"It's Tuesday.", ok:true, fr:"C’est mardi."},
   {en:"It's Thursday.", ok:false, fr:"C’est jeudi.", pourquoi:"Thursday, c’est jeudi. Mardi, le 2e jour, ressemble à two : Tuesday."},
   {en:"We are Tuesday.", ok:false, fr:"Nous sommes mardi.", pourquoi:"« Nous sommes mardi » se dit It’s Tuesday, sinon vous ÊTES le mardi !"}
  ]},
  {qui:"bella", en:"Thank you! And what month is it?", fr:"Merci ! Et en quel mois sommes-nous ?"},
  {consigne:"On est en juin.", choix:[
   {en:"It's July.", ok:false, fr:"On est en juillet.", pourquoi:"July, avec un l, c’est juillet. Juin, avec un n : June."},
   {en:"It's June.", ok:true, fr:"On est en juin."},
   {en:"Is June.", ok:false, fr:"", pourquoi:"Il faut un sujet en anglais : It’s June."}
  ]},
  {qui:"bella", en:"Wonderful! Now, what's your favourite subject?", fr:"Merveilleux ! Maintenant, quelle est ta matière préférée ?"},
  {consigne:"Ta matière préférée est l’histoire.", choix:[
   {en:"My subject favourite is history.", ok:false, fr:"", pourquoi:"L’adjectif se place avant le nom : my favourite subject."},
   {en:"My favourite subject is Monday.", ok:false, fr:"Ma matière préférée est lundi.", pourquoi:"Monday est un jour, pas une matière. L’histoire se dit history."},
   {en:"My favourite subject is history.", ok:true, fr:"Ma matière préférée est l’histoire."}
  ]},
  {qui:"bella", en:"Mine too! Have you got a pen and an exercise book?", fr:"La mienne aussi ! As-tu un stylo et un cahier ?"},
  {consigne:"Tu as un stylo, mais pas de cahier.", choix:[
   {en:"I've got a pen, but I haven't got an exercise book.", ok:true, fr:"J’ai un stylo, mais je n’ai pas de cahier."},
   {en:"I've got a pen, but I'm not an exercise book.", ok:false, fr:"J’ai un stylo, mais je ne suis pas un cahier.", pourquoi:"I’m not veut dire « je ne suis pas ». Pour « je n’ai pas » : I haven’t got."},
   {en:"I've got a pen, but I hasn't got an exercise book.", ok:false, fr:"", pourquoi:"Avec I, on dit haven’t got."}
  ]},
  {qui:"bella", en:"No problem. Look, there's an exercise book on my desk.", fr:"Pas de problème. Regarde, il y a un cahier sur mon bureau."},
  {consigne:"Pip est assis dessus ! Dis-le.", choix:[
   {en:"Pip is under the exercise book!", ok:false, fr:"Pip est sous le cahier !", pourquoi:"Under veut dire « sous ». Il est assis dessus : on."},
   {en:"Pip is on the exercise book!", ok:true, fr:"Pip est sur le cahier !"},
   {en:"Pip has on the exercise book!", ok:false, fr:"", pourquoi:"« Être sur » se dit avec be : Pip is on…"}
  ]},
  {qui:"bella", en:"Pip! Stand up! This is a school, not a nest!", fr:"Pip ! Lève-toi ! C’est une école, pas un nid !"}
 ]},
 {id:"bell-d2", titre:"Où sont les ciseaux ?", qui:"bella", tours:[
  {qui:"bella", en:"Oh dear, my classroom! Where are the scissors?", fr:"Oh là là, ma classe ! Où sont les ciseaux ?"},
  {consigne:"Ils sont sous la chaise.", choix:[
   {en:"It's under the chair.", ok:false, fr:"C’est sous la chaise.", pourquoi:"Scissors est un pluriel : on répond avec They’re."},
   {en:"They're behind the chair.", ok:false, fr:"Ils sont derrière la chaise.", pourquoi:"Behind, c’est derrière. Sous se dit under."},
   {en:"They're under the chair.", ok:true, fr:"Ils sont sous la chaise."}
  ]},
  {qui:"bella", en:"Good! And how many rulers are there?", fr:"Bien ! Et combien de règles y a-t-il ?"},
  {consigne:"Il y en a trente.", choix:[
   {en:"There are thirty rulers.", ok:true, fr:"Il y a trente règles."},
   {en:"There is thirty rulers.", ok:false, fr:"", pourquoi:"Trente règles, c’est un pluriel : There are."},
   {en:"There are thirteen rulers.", ok:false, fr:"Il y a treize règles.", pourquoi:"Thirteen, c’est treize. Trente finit par -ty : thirty."}
  ]},
  {qui:"bella", en:"Is there a computer in the box?", fr:"Y a-t-il un ordinateur dans la boîte ?"},
  {consigne:"Réponds non, avec une réponse courte.", choix:[
   {en:"No, it hasn't.", ok:false, fr:"", pourquoi:"La question est Is there…? : on répond No, there isn’t."},
   {en:"No, there isn't.", ok:true, fr:"Non."},
   {en:"No, there aren't.", ok:false, fr:"", pourquoi:"Un seul ordinateur : isn’t, et non aren’t."}
  ]},
  {qui:"bella", en:"Then what is in the box?", fr:"Alors, qu’y a-t-il dans la boîte ?"},
  {consigne:"Il y a deux petites souris.", choix:[
   {en:"There are two smalls mice.", ok:false, fr:"", pourquoi:"L’adjectif ne prend jamais de s : small."},
   {en:"There are two small mouses.", ok:false, fr:"", pourquoi:"Mouse est un rebelle : au pluriel, on dit mice."},
   {en:"There are two small mice.", ok:true, fr:"Il y a deux petites souris."}
  ]},
  {qui:"bella", en:"Mice? Mmm! I mean... poor little things. Where is the blackboard sponge?", fr:"Des souris ? Miam ! Je veux dire… pauvres petites. Où est l’éponge du tableau ?"},
  {consigne:"Elle est devant la porte.", choix:[
   {en:"It's in front of the door.", ok:true, fr:"Elle est devant la porte."},
   {en:"It's in front the door.", ok:false, fr:"", pourquoi:"Il manque of : in front of the door."},
   {en:"She's in front of the door.", ok:false, fr:"Elle (une fille) est devant la porte.", pourquoi:"Une éponge est un objet : on dit it, pas she."}
  ]},
  {qui:"bella", en:"Hmm. A big sponge... with two legs... Oh no! It's Professor Blank!", fr:"Hmm. Une grosse éponge… avec deux jambes… Oh non ! C’est le professeur Blank !"}
 ]}
],
textes:[
 {id:"bell-t1", titre:"L’emploi du temps d’Oscar", phrases:[
  {en:"Hi! My name is Oscar and I'm a pupil on Bell Island.", fr:"Salut ! Je m’appelle Oscar et je suis élève à Bell Island."},
  {en:"On Monday, we have got maths and science.", fr:"Le lundi, nous avons maths et sciences."},
  {en:"On Tuesday, we have got music with Mr Drum.", fr:"Le mardi, nous avons musique avec M. Drum."},
  {en:"On Friday, we have got PE on the beach.", fr:"Le vendredi, nous avons EPS sur la plage."},
  {en:"There are thirty pupils in my class.", fr:"Il y a trente élèves dans ma classe."},
  {en:"There is one small problem: the teacher has got forty owl jokes.", fr:"Il y a un petit problème : la maîtresse a quarante blagues de chouette."},
  {en:"My favourite day is Sunday!", fr:"Mon jour préféré est le dimanche !"}
 ], questions:[
  {q:"When has Oscar got music?", qfr:"Quand Oscar a-t-il musique ?", r:"on Tuesday", faux:["on Monday","on Friday"], preuve:2, pourquoi:"On Tuesday = le mardi, avec Mr Drum."},
  {q:"Where is PE?", qfr:"Où a lieu l’EPS ?", r:"on the beach", faux:["in the classroom","on the boat"], preuve:3, pourquoi:"PE on the beach : du sport sur la plage, quelle chance !"},
  {q:"How many pupils are there in the class?", qfr:"Combien d’élèves y a-t-il dans la classe ?", r:"thirty", faux:["thirteen","forty"], preuve:4, pourquoi:"Thirty = trente. Forty, c’est le nombre de blagues !"},
  {q:"What is Oscar's favourite day?", qfr:"Quel est le jour préféré d’Oscar ?", r:"Sunday", faux:["Friday","Saturday"], preuve:6, pourquoi:"Il préfère Sunday, le dimanche… un jour sans école."}
 ]},
 {id:"bell-t2", titre:"Le mystère du cartable", phrases:[
  {en:"Look at my schoolbag. It is very strange!", fr:"Regarde mon cartable. Il est très étrange !"},
  {en:"There is a fish between my two books.", fr:"Il y a un poisson entre mes deux livres."},
  {en:"There are six crabs in my pencil case.", fr:"Il y a six crabes dans ma trousse."},
  {en:"My blue pen is under a wet sock.", fr:"Mon stylo bleu est sous une chaussette mouillée."},
  {en:"There isn't a ruler, but there is a telescope.", fr:"Il n’y a pas de règle, mais il y a une longue-vue."},
  {en:"Wait... this isn't my schoolbag.", fr:"Attends… ce n’est pas mon cartable."},
  {en:"It's Pip's!", fr:"C’est celui de Pip !"}
 ], questions:[
  {q:"Where is the fish?", qfr:"Où est le poisson ?", r:"between the books", faux:["in the pencil case","under the sock"], preuve:1, pourquoi:"Between my two books = entre mes deux livres."},
  {q:"How many crabs are there?", qfr:"Combien de crabes y a-t-il ?", r:"six", faux:["two","seven"], preuve:2, pourquoi:"There are six crabs : six crabes. Two, ce sont les livres."},
  {q:"What is under the sock?", qfr:"Qu’y a-t-il sous la chaussette ?", r:"a pen", faux:["a ruler","a fish"], preuve:3, pourquoi:"My blue pen is under a wet sock : le stylo est sous la chaussette."},
  {q:"Whose schoolbag is it?", qfr:"À qui est le cartable ?", r:"Pip's", faux:["Bella's","Tess's"], preuve:6, pourquoi:"It’s Pip’s = c’est celui de Pip. Une longue-vue et des crabes : on aurait pu deviner !"}
 ]}
],
boss:{id:"blank",
 avant:[
  {qui:"blank", en:"Good morning, class. Today's lesson is... nothing. Wipe, wipe, wipe!", fr:"Bonjour, la classe. La leçon du jour, c’est… rien. Et j’essuie, et j’essuie !"},
  {qui:"bella", en:"Professor Blank! Give me back my Monday! And my June!", fr:"Professeur Blank ! Rendez-moi mon lundi ! Et mon mois de juin !"},
  {qui:"blank", en:"Words are dirty. A white board is a beautiful board.", fr:"Les mots, c’est sale. Un tableau blanc est un beau tableau."},
  {qui:"tess", en:"Look! His face is a drawing! And where is his nose?", fr:"Regardez ! Son visage est un dessin ! Et où est son nez ?"},
  {qui:"hero", en:"Class is over, Professor! Listen to THIS word!", fr:"Le cours est fini, professeur ! Écoutez CE mot-là !"}
 ],
 apres:[
  {qui:"blank", en:"I'm all wet... and there are words on my face! Where's my chalk?", fr:"Je suis tout mouillé… et il y a des mots sur ma figure ! Où est ma craie ?"},
  {qui:"bella", en:"It's Tuesday! It's June! It's ten o'clock! Oh, what a beautiful timetable!", fr:"C’est mardi ! On est en juin ! Il est dix heures ! Oh, quel bel emploi du temps !"},
  {qui:"moss", en:"And there... in the biggest bell... an echo shell.", fr:"Et là… dans la plus grosse cloche… un coquillage-écho."},
  {qui:"pip", en:"Three shells! Quick, {NOM}, before the homework comes back!", fr:"Trois coquillages ! Vite, {NOM}, avant que les devoirs reviennent !"}
 ],
 piques:[
  {en:"Zero out of twenty! No... zero out of a hundred!", fr:"Zéro sur vingt ! Non… zéro sur cent !"},
  {en:"Oops! Where is your word? Wipe, wipe!", fr:"Oups ! Où est ton mot ? Et j’essuie, et j’essuie !"},
  {en:"Sit down, stand up, sit down, stand up! Ha ha!", fr:"Assis, debout, assis, debout ! Ha ha !"},
  {en:"Is my nose straight? I haven't got a mirror.", fr:"Mon nez est droit ? Je n’ai pas de miroir."}
 ]},
recrue:{id:"juno", scene:[
 {qui:"juno", en:"BOOM! TSS! BOOM! Finally, some noise on this island!", fr:"BOUM ! TSS ! BOUM ! Enfin du bruit sur cette île !"},
 {qui:"pip", en:"An octopus with four drumsticks! My poor ears...", fr:"Une pieuvre avec quatre baguettes ! Mes pauvres oreilles…"},
 {qui:"juno", en:"I'm Juno. No music for a month in this place. A nightmare!", fr:"Je suis Juno. Pas de musique pendant un mois, ici. Un cauchemar !"},
 {qui:"hero", en:"Our boat is small, but it's very, very noisy.", fr:"Notre bateau est petit, mais il est très, très bruyant."},
 {qui:"juno", en:"Noisy? Perfect! There are eight arms ready for your crew, {NOM}!", fr:"Bruyant ? Parfait ! Il y a huit bras prêts pour ton équipage, {NOM} !"}
]}
});
