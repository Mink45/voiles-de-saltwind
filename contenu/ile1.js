// Île 1 — Hello Harbour. Données pures (voir le schéma dans le cahier des charges).
window.ILES = window.ILES || [];
ILES.push({
num:1, id:"hello", nom:"Hello Harbour", sousTitre:"Le port des bonjours",
theme:"Saluer, se présenter, compter jusqu’à 20, les couleurs, les pays",
arrivee:[
 {qui:"pip", en:"Finally, a captain! Hello! I'm Pip, the best puffin on this boat.", fr:"Enfin une capitaine ! Bonjour ! Je suis Pip, le meilleur macareux de ce bateau."},
 {qui:"hero", en:"Hello, Pip! I'm {NOM}. But... you are the only puffin on this boat!", fr:"Bonjour, Pip ! Moi, c’est {NOM}. Mais… tu es le seul macareux de ce bateau !"},
 {qui:"pip", en:"Exactly! This old boat is the Marmalade. And this is for you: a brass megaphone!", fr:"Exactement ! Ce vieux bateau, c’est le Marmalade. Et voici pour toi : un porte-voix en laiton !"},
 {qui:"pip", en:"Speak English into it, and your words are giant letters. BOOM!", fr:"Parle anglais dedans, et tes mots deviennent des lettres géantes. BOUM !"},
 {qui:"pip", en:"We need it. The Company of Silence steals words and puts them in bottles!", fr:"On en a besoin. La Compagnie du Silence vole les mots et les met en bouteille !"},
 {qui:"pip", en:"Eight islands, eight echo shells. Find the shells, and the islands can speak again.", fr:"Huit îles, huit coquillages-échos. Trouve les coquillages, et les îles pourront reparler."},
 {qui:"pip", en:"Look, {NOM}! Hello Harbour! But listen... nobody says hello. Oh dear!", fr:"Regarde, {NOM} ! Hello Harbour ! Mais écoute… personne ne dit bonjour. Aïe aïe aïe !"}
],
lots:[
 {id:"hello-1", nom:"Saluer et être poli", mots:[
  {id:"hello", en:"hello", fr:"bonjour (à toute heure)", e:null, alt:[], ph:"Hello, my name is Mia.", phfr:"Bonjour, je m’appelle Mia.", astuce:"Le h se souffle, comme sur une vitre pour faire de la buée."},
  {id:"hi", en:"hi", fr:"salut (pour dire bonjour)", e:null, alt:["hello"], ph:"Hi, Pip! How are you?", phfr:"Salut, Pip ! Comment vas-tu ?", astuce:"Plus décontracté que hello : parfait avec les amis."},
  {id:"good-morning", en:"good morning", fr:"bonjour (le matin)", e:"🌅", alt:[], ph:"Good morning, Captain!", phfr:"Bonjour, capitaine !", astuce:"Morning = le matin. L’après-midi, on change de formule !"},
  {id:"good-afternoon", en:"good afternoon", fr:"bonjour (l’après-midi)", e:null, alt:[], ph:"Good afternoon, Olive!", phfr:"Bonjour, Olive !", astuce:"After = après, noon = midi : after-noon, après-midi !"},
  {id:"good-evening", en:"good evening", fr:"bonsoir", e:null, alt:[], ph:"Good evening, pirates!", phfr:"Bonsoir, les pirates !", astuce:"On le dit en arrivant le soir, pas en allant au lit."},
  {id:"good-night", en:"good night", fr:"bonne nuit", e:"🛌", alt:[], ph:"Good night, little puffin.", phfr:"Bonne nuit, petit macareux.", astuce:"Avant d’aller dormir, ou pour se quitter tard le soir. Pour dire bonsoir en arrivant, c’est good evening."},
  {id:"goodbye", en:"goodbye", fr:"au revoir", e:null, alt:["bye", "good-bye", "bye-bye", "bye bye"], ph:"Goodbye, Captain Muffle!", phfr:"Au revoir, capitaine Muffle !", astuce:"Version courte : bye !"},
  {id:"see-you-soon", en:"see you soon", fr:"à bientôt", e:null, alt:[], ph:"Goodbye, Olive! See you soon!", phfr:"Au revoir, Olive ! À bientôt !", astuce:"Mot à mot : « te voir bientôt »."},
  {id:"please", en:"please", fr:"s’il te plaît", e:null, alt:[], ph:"A big fish, please!", phfr:"Un gros poisson, s’il te plaît !", astuce:"Sert aussi pour « s’il vous plaît » : un seul mot pour tout le monde."},
  {id:"thank-you", en:"thank you", fr:"merci", e:null, alt:["thanks"], ph:"Thank you, Pip!", phfr:"Merci, Pip !", astuce:"Pour th, mets la langue entre les dents (sans la mordre)."},
  {id:"sorry", en:"sorry", fr:"pardon, désolé", e:null, alt:[], ph:"Oh, sorry! Is it your hat?", phfr:"Oh, pardon ! C’est ton chapeau ?", astuce:""},
  {id:"yes", en:"yes", fr:"oui", e:"✅", alt:[], ph:"Yes, I am a pirate.", phfr:"Oui, je suis un pirate.", astuce:""},
  {id:"no", en:"no", fr:"non", e:"❌", alt:[], ph:"No, Pip is not a chicken!", phfr:"Non, Pip n’est pas un poulet !", astuce:""},
  {id:"name", en:"name", fr:"nom, prénom", e:null, alt:[], ph:"My name is Tess.", phfr:"Je m’appelle Tess.", astuce:"Se prononce « néïm » : le e final est muet."},
  {id:"welcome", en:"welcome", fr:"bienvenue", e:null, alt:[], ph:"Welcome to the boat!", phfr:"Bienvenue sur le bateau !", astuce:"Après un merci, « You’re welcome » veut dire « de rien »."},
  {id:"nice-to-meet-you", en:"nice to meet you", fr:"ravi de te rencontrer", e:null, alt:["pleased to meet you"], ph:"Hello, Mia! Nice to meet you!", phfr:"Bonjour, Mia ! Ravi de te rencontrer !", astuce:"On le dit seulement la première fois qu’on rencontre quelqu’un."}
 ]},
 {id:"hello-2", nom:"Compter de 0 à 15", mots:[
  {id:"zero", en:"zero", fr:"zéro", e:"0", alt:[], ph:"The score is zero, Captain Muffle!", phfr:"Le score est de zéro, capitaine Muffle !", astuce:""},
  {id:"one", en:"one", fr:"un (1)", e:"1", alt:[], ph:"I am one minute late.", phfr:"J’ai une minute de retard.", astuce:"Se prononce « ouann », comme s’il y avait un w devant."},
  {id:"two", en:"two", fr:"deux", e:"2", alt:[], ph:"The two boats are red.", phfr:"Les deux bateaux sont rouges.", astuce:"Le w ne s’entend pas : « tou »."},
  {id:"three", en:"three", fr:"trois", e:"3", alt:[], ph:"Three pirates are on the boat.", phfr:"Trois pirates sont sur le bateau.", astuce:"Langue entre les dents pour th, sinon tu dis tree : un arbre !"},
  {id:"four", en:"four", fr:"quatre", e:"4", alt:[], ph:"My parrot is four years old.", phfr:"Mon perroquet a quatre ans.", astuce:""},
  {id:"five", en:"five", fr:"cinq", e:"5", alt:[], ph:"The five hats are for Pip.", phfr:"Les cinq chapeaux sont pour Pip.", astuce:""},
  {id:"six", en:"six", fr:"six", e:"6", alt:[], ph:"It is six o'clock, Captain!", phfr:"Il est six heures, capitaine !", astuce:"S’écrit comme en français, mais on entend bien « siks »."},
  {id:"seven", en:"seven", fr:"sept", e:"7", alt:[], ph:"My brother is seven.", phfr:"Mon frère a sept ans.", astuce:""},
  {id:"eight", en:"eight", fr:"huit", e:"8", alt:[], ph:"The eight islands are beautiful.", phfr:"Les huit îles sont belles.", astuce:"Gh est muet : « éït ». C’est aussi le nombre d’îles de l’archipel !"},
  {id:"nine", en:"nine", fr:"neuf (9)", e:"9", alt:[], ph:"The baby walrus is nine days old.", phfr:"Le bébé morse a neuf jours.", astuce:""},
  {id:"ten", en:"ten", fr:"dix", e:"10", alt:[], ph:"Ten fish, please!", phfr:"Dix poissons, s’il vous plaît !", astuce:""},
  {id:"eleven", en:"eleven", fr:"onze", e:"11", alt:[], ph:"I am eleven years old.", phfr:"J’ai onze ans.", astuce:"L’âge se dit avec be : I am eleven."},
  {id:"twelve", en:"twelve", fr:"douze", e:"12", alt:[], ph:"It is twelve o'clock.", phfr:"Il est douze heures.", astuce:""},
  {id:"thirteen", en:"thirteen", fr:"treize", e:"13", alt:[], ph:"Tess is thirteen.", phfr:"Tess a treize ans.", astuce:"-teen vient de ten (dix) : 13, c’est 3 + 10. Un teenager a entre 13 et 19 ans."},
  {id:"fourteen", en:"fourteen", fr:"quatorze", e:"14", alt:[], ph:"The fourteen boats are in the port.", phfr:"Les quatorze bateaux sont au port.", astuce:"Four + teen, tout simplement."},
  {id:"fifteen", en:"fifteen", fr:"quinze", e:"15", alt:[], ph:"The fifteen bottles are in the boat.", phfr:"Les quinze bouteilles sont dans le bateau.", astuce:"Attention : fif-teen, et pas « fiveteen »."}
 ]},
 {id:"hello-3", nom:"De 16 à 20 et les couleurs", mots:[
  {id:"sixteen", en:"sixteen", fr:"seize", e:"16", alt:[], ph:"My cousin is sixteen.", phfr:"Mon cousin a seize ans.", astuce:""},
  {id:"seventeen", en:"seventeen", fr:"dix-sept", e:"17", alt:[], ph:"The boat is seventeen metres long.", phfr:"Le bateau mesure dix-sept mètres de long.", astuce:""},
  {id:"eighteen", en:"eighteen", fr:"dix-huit", e:"18", alt:[], ph:"The old cat is eighteen.", phfr:"Le vieux chat a dix-huit ans.", astuce:"Un seul t au milieu : eight + een."},
  {id:"nineteen", en:"nineteen", fr:"dix-neuf", e:"19", alt:[], ph:"Page nineteen, please!", phfr:"Page dix-neuf, s’il vous plaît !", astuce:"Garde le e de nine : nineteen."},
  {id:"twenty", en:"twenty", fr:"vingt", e:"20", alt:[], ph:"The scarf is twenty metres long!", phfr:"L’écharpe mesure vingt mètres de long !", astuce:""},
  {id:"red", en:"red", fr:"rouge", e:"🔴", alt:[], ph:"The flag is red.", phfr:"Le drapeau est rouge.", astuce:""},
  {id:"blue", en:"blue", fr:"bleu", e:"🔵", alt:[], ph:"The sea is blue.", phfr:"La mer est bleue.", astuce:"Pas « bleu » mais « blou » : le e et le u changent de place !"},
  {id:"green", en:"green", fr:"vert", e:"🟢", alt:[], ph:"My hat is green.", phfr:"Mon chapeau est vert.", astuce:""},
  {id:"yellow", en:"yellow", fr:"jaune", e:"🟡", alt:[], ph:"Olive's coat is yellow.", phfr:"Le manteau d’Olive est jaune.", astuce:"Pense à un poussin jaune qui crie « yello-o-ow » !"},
  {id:"c-orange", en:"orange", fr:"orange (couleur)", e:"🟠", alt:[], ph:"Pip's feet are orange.", phfr:"Les pattes de Pip sont orange.", astuce:"Même mot, autre musique : « o-rindj »."},
  {id:"black", en:"black", fr:"noir", e:"⚫", alt:[], ph:"The pirate flag is black.", phfr:"Le drapeau pirate est noir.", astuce:""},
  {id:"white", en:"white", fr:"blanc", e:"⚪", alt:[], ph:"The bird is white.", phfr:"L’oiseau est blanc.", astuce:""},
  {id:"pink", en:"pink", fr:"rose (couleur)", e:null, alt:[], ph:"The little house is pink.", phfr:"La petite maison est rose.", astuce:"Faux ami : a rose, en anglais, c’est la fleur."},
  {id:"purple", en:"purple", fr:"violet", e:"🟣", alt:[], ph:"The octopus is purple.", phfr:"La pieuvre est violette.", astuce:""},
  {id:"brown", en:"brown", fr:"marron", e:"🟤", alt:[], ph:"The old boat is brown.", phfr:"Le vieux bateau est marron.", astuce:"Un brownie est un gâteau… marron !"},
  {id:"grey", en:"grey", fr:"gris", e:null, alt:["gray"], ph:"The walrus is grey.", phfr:"Le morse est gris.", astuce:"Grey en Angleterre, gray en Amérique."}
 ]},
 {id:"hello-4", nom:"Pays et nationalités", mots:[
  {id:"england", en:"England", fr:"Angleterre", e:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", alt:[], ph:"London is in England.", phfr:"Londres est en Angleterre.", astuce:""},
  {id:"scotland", en:"Scotland", fr:"Écosse", e:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", alt:[], ph:"Pip is from Scotland.", phfr:"Pip vient d’Écosse.", astuce:""},
  {id:"ireland", en:"Ireland", fr:"Irlande", e:"🇮🇪", alt:[], ph:"Dublin is in Ireland.", phfr:"Dublin est en Irlande.", astuce:"Le début se prononce « aï », comme dans island."},
  {id:"france", en:"France", fr:"France", e:"🇫🇷", alt:[], ph:"I am from France.", phfr:"Je viens de France.", astuce:""},
  {id:"spain", en:"Spain", fr:"Espagne", e:"🇪🇸", alt:[], ph:"My friend is from Spain.", phfr:"Mon ami vient d’Espagne.", astuce:""},
  {id:"italy", en:"Italy", fr:"Italie", e:"🇮🇹", alt:[], ph:"Rome is in Italy.", phfr:"Rome est en Italie.", astuce:""},
  {id:"germany", en:"Germany", fr:"Allemagne", e:"🇩🇪", alt:[], ph:"Berlin is in Germany.", phfr:"Berlin est en Allemagne.", astuce:"Pense aux Germains, les ancêtres des Allemands."},
  {id:"usa", en:"the USA", fr:"États-Unis", e:"🇺🇸", alt:["USA","the US","the United States","United States","America","the United States of America"], ph:"New York is in the USA.", phfr:"New York est aux États-Unis.", astuce:"U.S.A. = United States of America. N’oublie pas the !"},
  {id:"english", en:"English", fr:"anglais", e:null, alt:[], ph:"Fish and chips is an English dish.", phfr:"Le fish and chips est un plat anglais.", astuce:"Majuscule obligatoire, même au milieu d’une phrase."},
  {id:"british", en:"British", fr:"britannique", e:null, alt:[], ph:"The captain is British.", phfr:"La capitaine est britannique.", astuce:"Anglais, Écossais et Gallois sont tous British."},
  {id:"french", en:"French", fr:"français", e:null, alt:[], ph:"I am French.", phfr:"Je suis français.", astuce:""},
  {id:"spanish", en:"Spanish", fr:"espagnol", e:null, alt:[], ph:"The pirate is Spanish.", phfr:"Le pirate est espagnol.", astuce:"Même fin que English et British : -ish."},
  {id:"irish", en:"Irish", fr:"irlandais", e:null, alt:[], ph:"My friend Ben is Irish.", phfr:"Mon ami Ben est irlandais.", astuce:""},
  {id:"american", en:"American", fr:"américain", e:null, alt:[], ph:"The big boat is American.", phfr:"Le gros bateau est américain.", astuce:""},
  {id:"italian", en:"Italian", fr:"italien", e:null, alt:[], ph:"Pizza is Italian.", phfr:"La pizza est italienne.", astuce:""},
  {id:"german", en:"German", fr:"allemand", e:null, alt:[], ph:"My dog is German.", phfr:"Mon chien est allemand.", astuce:""}
 ]}
],
grammaire:[
 {id:"be", nom:"Le verbe be (être)",
  lecon:{regle:"Be veut dire <b>être</b>. Il a trois formes au présent : <b>I am</b>, <b>he / she / it is</b>, <b>you / we / they are</b>. Pour dire non, on ajoute <b>not</b> : is not = <b>isn’t</b>, are not = <b>aren’t</b>. Pour poser une question, le verbe passe devant : <b>Are you</b> a pirate?",
   exemples:[
    {en:"I am a pirate. = I'm a pirate.", fr:"Je suis un pirate."},
    {en:"Pip is not a penguin. = Pip isn't a penguin.", fr:"Pip n’est pas un manchot."},
    {en:"Are you from France? Yes, I am.", fr:"Viens-tu de France ? Oui."}
   ],
   piege:"En anglais, on n’« a » pas son âge, on l’« est » : I am eleven, et jamais I have eleven."},
  trous:[
   {q:"I ___ a pirate.", r:"am", faux:["is","are"], fr:"Je suis un pirate.", pourquoi:"Avec I, le verbe be devient toujours am.", n:1},
   {q:"Pip ___ a puffin.", r:"is", faux:["are","am"], fr:"Pip est un macareux.", pourquoi:"Pip, c’est « il » (he) : on utilise is.", n:1},
   {q:"You ___ my captain.", r:"are", faux:["is","am"], fr:"Tu es ma capitaine.", pourquoi:"Avec you, on utilise toujours are.", n:1},
   {q:"We ___ on the boat.", r:"are", faux:["is","am"], fr:"Nous sommes sur le bateau.", pourquoi:"Avec we (nous), on utilise are.", n:1},
   {q:"The boat ___ very old.", r:"is", faux:["are","have"], fr:"Le bateau est très vieux.", pourquoi:"The boat, c’est une seule chose (it) : on utilise is.", n:1},
   {q:"They ___ from England.", r:"are", faux:["is","am"], fr:"Ils viennent d’Angleterre.", pourquoi:"Avec they (ils, elles), on utilise are.", n:1},
   {q:"I ___ eleven years old.", r:"am", faux:["have","is"], fr:"J’ai onze ans.", pourquoi:"En anglais, on dit son âge avec be : I am eleven years old.", n:2},
   {q:"___ you from Spain?", r:"Are", faux:["Is","Do"], fr:"Viens-tu d’Espagne ?", pourquoi:"Dans une question avec be, le verbe passe devant : Are you…?", n:2},
   {q:"Captain Muffle ___ my friend.", r:"isn't", faux:["aren't","am not"], fr:"Le capitaine Muffle n’est pas mon ami.", pourquoi:"Captain Muffle = he, donc is ; à la forme négative : isn’t.", n:2},
   {q:"___ he a captain?", r:"Is", faux:["Are","Has"], fr:"Est-il capitaine ?", pourquoi:"Avec he, la question commence par Is.", n:2},
   {q:"We ___ late, Pip!", r:"aren't", faux:["isn't","am not"], fr:"Nous ne sommes pas en retard, Pip !", pourquoi:"Avec we, are devient aren’t à la forme négative.", n:2},
   {q:"I ___ cold!", r:"am", faux:["have","are"], fr:"J’ai froid !", pourquoi:"Avoir froid, chaud, faim ou peur : l’anglais utilise be, pas have.", n:2},
   {q:"Tess and Pip ___ on the boat.", r:"are", faux:["is","am"], fr:"Tess et Pip sont sur le bateau.", pourquoi:"Tess and Pip = they : ils sont deux, donc are.", n:3},
   {q:"How old ___ your parrots?", r:"are", faux:["is","have"], fr:"Quel âge ont tes perroquets ?", pourquoi:"Plusieurs perroquets = they, et l’âge se dit avec be : are.", n:3},
   {q:"Is Olive a cat? No, she ___.", r:"isn't", faux:["is","aren't","doesn't"], fr:"Olive est-elle un chat ? Non.", pourquoi:"La réponse courte reprend le verbe de la question : Is she…? No, she isn’t.", n:3},
   {q:"My name ___ Walrus, it's Muffle!", r:"isn't", faux:["aren't","don't","am not"], fr:"Mon nom n’est pas Morse, c’est Muffle !", pourquoi:"My name = it, donc is, et isn’t à la forme négative.", n:3}
  ],
  ordres:[
   {en:"I am a pirate.", fr:"Je suis un pirate.", n:1},
   {en:"The boat is red.", fr:"Le bateau est rouge.", n:1},
   {en:"We are not afraid.", fr:"Nous n’avons pas peur.", n:1},
   {en:"Are you a captain?", fr:"Es-tu capitaine ?", n:1},
   {en:"Are you from Hello Harbour?", fr:"Viens-tu de Hello Harbour ?", n:2},
   {en:"My parrot is not very polite.", fr:"Mon perroquet n’est pas très poli.", n:2},
   {en:"Is the captain on the boat?", fr:"Le capitaine est-il sur le bateau ?", n:2},
   {en:"The captain of the yellow boat is late.", fr:"Le capitaine du bateau jaune est en retard.", n:3},
   {en:"We are not late, we are pirates!", fr:"Nous ne sommes pas en retard, nous sommes des pirates !", n:3},
   {en:"How old is the captain of this boat?", fr:"Quel âge a le capitaine de ce bateau ?", n:3}
  ]},
 {id:"a-an", nom:"A ou an ?",
  lecon:{regle:"« Un » et « une » se disent <b>a</b> ou <b>an</b>. On met <b>a</b> devant un son de consonne : <b>a</b> boat. On met <b>an</b> devant un son de voyelle : <b>an</b> octopus. C’est le mot <b>juste après</b> qui décide : an island, mais a big island.",
   exemples:[
    {en:"Pip is a puffin.", fr:"Pip est un macareux."},
    {en:"It's an octopus!", fr:"C’est une pieuvre !"},
    {en:"She is an inventor.", fr:"Elle est inventrice."},
    {en:"They are pirates.", fr:"Ce sont des pirates."}
   ],
   piege:"Pour dire un métier, le français ne met pas d’article (« elle est pirate »), mais l’anglais si : She is a pirate."},
  trous:[
   {q:"I am ___ pirate.", r:"a", faux:["an","the"], fr:"Je suis un pirate.", pourquoi:"Pirate commence par un son de consonne (p) : on met a.", n:1},
   {q:"It is ___ island.", r:"an", faux:["a","the"], fr:"C’est une île.", pourquoi:"Island commence par un son de voyelle : on met an.", n:1},
   {q:"Pip is ___ puffin.", r:"a", faux:["an","the"], fr:"Pip est un macareux.", pourquoi:"Puffin commence par la consonne p : on met a.", n:1},
   {q:"Olive is ___ otter.", r:"an", faux:["a","the"], fr:"Olive est une loutre.", pourquoi:"Otter commence par la voyelle o : on met an.", n:1},
   {q:"It's ___ red flag.", r:"a", faux:["an","the"], fr:"C’est un drapeau rouge.", pourquoi:"Red commence par la consonne r : on met a.", n:1},
   {q:"It's ___ octopus!", r:"an", faux:["a","the"], fr:"C’est une pieuvre !", pourquoi:"Octopus commence par la voyelle o : on met an.", n:1},
   {q:"It's ___ old boat.", r:"an", faux:["a","the"], fr:"C’est un vieux bateau.", pourquoi:"Le mot juste après est old, qui commence par une voyelle : an old boat.", n:2},
   {q:"It's ___ big island.", r:"a", faux:["an","the"], fr:"C’est une grande île.", pourquoi:"Regarde le mot juste après : c’est big, pas island. Donc a big island.", n:2},
   {q:"She is ___.", r:"a pirate", faux:["pirate","an pirate"], fr:"Elle est pirate.", pourquoi:"Devant un métier, l’anglais met toujours a ou an : a pirate.", n:2},
   {q:"Tess is ___.", r:"an inventor", faux:["inventor","a inventor"], fr:"Tess est inventrice.", pourquoi:"On met un article devant un métier, et inventor commence par une voyelle : an inventor.", n:2},
   {q:"Muffle is ___ angry walrus.", r:"an", faux:["a","the"], fr:"Muffle est un morse en colère.", pourquoi:"Angry commence par la voyelle a : on met an.", n:2},
   {q:"It's ___ yellow umbrella.", r:"a", faux:["an","the"], fr:"C’est un parapluie jaune.", pourquoi:"Le mot juste après est yellow, qui commence par un son de consonne : a yellow umbrella.", n:2},
   {q:"The port is ___ hour from here.", r:"an", faux:["a","the"], fr:"Le port est à une heure d’ici.", pourquoi:"Le h de hour ne se prononce pas : on entend une voyelle, donc an hour.", n:3},
   {q:"It's ___ uniform.", r:"a", faux:["an","the"], fr:"C’est un uniforme.", pourquoi:"Uniform s’entend « you-niform » : ce son compte comme une consonne, donc a.", n:3},
   {q:"They are ___.", r:"pirates", faux:["a pirates","an pirates"], fr:"Ce sont des pirates.", pourquoi:"A et an veulent dire « un seul ». Au pluriel, on ne met rien du tout.", n:3},
   {q:"He is ___ honest pirate.", r:"an", faux:["a","the"], fr:"C’est un pirate honnête.", pourquoi:"Le h de honest est muet : on entend o, donc an honest pirate.", n:3}
  ],
  ordres:[
   {en:"It is an octopus.", fr:"C’est une pieuvre.", n:1},
   {en:"Pip is a puffin.", fr:"Pip est un macareux.", n:1},
   {en:"She is an inventor.", fr:"Elle est inventrice.", n:1},
   {en:"It's an old boat.", fr:"C’est un vieux bateau.", n:1},
   {en:"He is a very angry walrus.", fr:"C’est un morse très en colère.", n:2},
   {en:"It is not an orange boat.", fr:"Ce n’est pas un bateau orange.", n:2},
   {en:"Are you a pirate, little puffin?", fr:"Es-tu un pirate, petit macareux ?", n:2},
   {en:"Captain Muffle is a walrus with an umbrella.", fr:"Le capitaine Muffle est un morse avec un parapluie.", n:3},
   {en:"My name is Olive and I am an otter.", fr:"Je m’appelle Olive et je suis une loutre.", n:3},
   {en:"It is not a ghost, it is an owl!", fr:"Ce n’est pas un fantôme, c’est un hibou !", n:3}
  ]},
 {id:"presentation", nom:"Pronoms et questions pour se présenter",
  lecon:{regle:"<b>He</b> remplace un garçon, <b>she</b> une fille, <b>it</b> une chose ou un animal qu’on ne connaît pas. <b>We</b> = nous, <b>they</b> = ils ou elles. Les quatre questions magiques : <b>What’s your name?</b> (ton nom), <b>How old are you?</b> (ton âge), <b>Where are you from?</b> (d’où tu viens), <b>How are you?</b> (comment tu vas).",
   exemples:[
    {en:"What's your name? My name is Mia.", fr:"Comment t’appelles-tu ? Je m’appelle Mia."},
    {en:"How old are you? I'm eleven.", fr:"Quel âge as-tu ? J’ai onze ans."},
    {en:"Where are you from? I'm from France.", fr:"D’où viens-tu ? Je viens de France."},
    {en:"The map is old. It is yellow.", fr:"La carte est vieille. Elle est jaune."}
   ],
   piege:"Une carte, une table ou une voiture ne sont pas des « elles » en anglais : pour un objet, on dit it."},
  trous:[
   {q:"Tess is thirteen. ___ is an inventor.", r:"She", faux:["He","It"], fr:"Tess a treize ans. Elle est inventrice.", pourquoi:"Tess est une fille : on la remplace par she.", n:1},
   {q:"Pip is my friend. ___ is very funny.", r:"He", faux:["She","They"], fr:"Pip est mon ami. Il est très drôle.", pourquoi:"Pip est un garçon macareux : on le remplace par he.", n:1},
   {q:"The map is old. ___ is yellow.", r:"It", faux:["She","He"], fr:"La carte est vieille. Elle est jaune.", pourquoi:"Un objet n’est ni un garçon ni une fille en anglais : on dit it.", n:1},
   {q:"___ your name?", r:"What's", faux:["How's","Where's"], fr:"Comment t’appelles-tu ?", pourquoi:"L’anglais demande « Quel est ton nom ? » : What’s your name?", n:1},
   {q:"How ___ are you? I'm eleven.", r:"old", faux:["age","years"], fr:"Quel âge as-tu ? J’ai onze ans.", pourquoi:"Pour l’âge, on demande « combien vieux es-tu ? » : How old are you?", n:1},
   {q:"___ are you from?", r:"Where", faux:["What","How"], fr:"D’où viens-tu ?", pourquoi:"Where veut dire « où » : c’est la question sur le lieu.", n:1},
   {q:"___ are you? I'm fine, thank you.", r:"How", faux:["Who","Where"], fr:"Comment vas-tu ? Je vais bien, merci.", pourquoi:"Pour demander si ça va, on dit How are you?", n:2},
   {q:"Olive and I are at the port. ___ are friends.", r:"We", faux:["They","You"], fr:"Olive et moi sommes au port. Nous sommes amies.", pourquoi:"Olive and I, c’est elle + moi = nous : we.", n:2},
   {q:"Muffle and Shush are here. ___ aren't very nice.", r:"They", faux:["We","He"], fr:"Muffle et Shush sont là. Ils ne sont pas très gentils.", pourquoi:"Ils sont deux et je n’en fais pas partie : they.", n:2},
   {q:"I'm ___ France.", r:"from", faux:["of","at"], fr:"Je viens de France.", pourquoi:"Pour dire d’où l’on vient, on utilise from.", n:2},
   {q:"Is Olive a captain? Yes, ___ is.", r:"she", faux:["he","it"], fr:"Olive est-elle capitaine ? Oui.", pourquoi:"Dans la réponse courte, Olive devient she.", n:2},
   {q:"What's your favourite colour? ___ blue.", r:"It's", faux:["He's","Is"], fr:"Quelle est ta couleur préférée ? C’est le bleu.", pourquoi:"Une phrase anglaise a besoin d’un sujet : It’s blue, pas seulement Is blue.", n:2},
   {q:"Where ___ Pip from?", r:"is", faux:["are","does"], fr:"D’où vient Pip ?", pourquoi:"On utilise be avec from : Where is Pip from?", n:3},
   {q:"How old ___? He's twenty.", r:"is he", faux:["he is","has he"], fr:"Quel âge a-t-il ? Il a vingt ans.", pourquoi:"Dans une question, le verbe be passe avant le sujet : is he.", n:3},
   {q:"The scarves are long. ___ are very warm.", r:"They", faux:["It","She"], fr:"Les écharpes sont longues. Elles sont très chaudes.", pourquoi:"Plusieurs objets = they, comme pour les personnes.", n:3},
   {q:"___ from? They're from Spain.", r:"Where are they", faux:["Where they are","Where is they"], fr:"D’où viennent-ils ? Ils viennent d’Espagne.", pourquoi:"Mot interrogatif, puis verbe, puis sujet : Where are they from?", n:3}
  ],
  ordres:[
   {en:"What is your name?", fr:"Comment t’appelles-tu ?", n:1},
   {en:"Where are you from?", fr:"D’où viens-tu ?", n:1},
   {en:"She is from Scotland.", fr:"Elle vient d’Écosse.", n:1},
   {en:"How old is he?", fr:"Quel âge a-t-il ?", n:1},
   {en:"What is your favourite colour, Pip?", fr:"Quelle est ta couleur préférée, Pip ?", n:2},
   {en:"Where is the little puffin from?", fr:"D’où vient le petit macareux ?", n:2},
   {en:"We are from a small island.", fr:"Nous venons d’une petite île.", n:2},
   {en:"What is the name of your old boat?", fr:"Quel est le nom de ton vieux bateau ?", n:3},
   {en:"He is fine, but she is very angry.", fr:"Il va bien, mais elle est très en colère.", n:3},
   {en:"How old is the captain with the long scarf?", fr:"Quel âge a le capitaine à la longue écharpe ?", n:3}
  ]}
],
dialogues:[
 {id:"hello-d1", titre:"Qui va là ?", qui:"olive", tours:[
  {qui:"olive", en:"Good morning! Welcome to Hello Harbour!", fr:"Bonjour ! Bienvenue à Hello Harbour !"},
  {consigne:"C’est le matin. Réponds poliment à son salut.", choix:[
   {en:"Good night, Captain!", ok:false, fr:"Bonne nuit, capitaine !", pourquoi:"Good night se dit le soir, pour se quitter ou avant d’aller dormir. Le matin, c’est good morning."},
   {en:"Good morning, Captain!", ok:true, fr:"Bonjour, capitaine !"},
   {en:"Goodbye, Captain!", ok:false, fr:"Au revoir, capitaine !", pourquoi:"Goodbye sert à partir, et tu viens d’arriver !"}
  ]},
  {qui:"olive", en:"What's your name?", fr:"Comment t’appelles-tu ?"},
  {consigne:"Ton nom de code de pirate est Mia. Présente-toi.", choix:[
   {en:"I name is Mia.", ok:false, fr:"", pourquoi:"On dit « mon nom est… » : My name is Mia."},
   {en:"I'm fine, thank you.", ok:false, fr:"Je vais bien, merci.", pourquoi:"C’est la réponse à How are you? Ici, on te demande ton nom."},
   {en:"My name is Mia.", ok:true, fr:"Je m’appelle Mia."}
  ]},
  {qui:"olive", en:"Nice to meet you, Mia! How are you?", fr:"Ravie de te rencontrer, Mia ! Comment vas-tu ?"},
  {consigne:"Dis que tu vas bien et remercie.", choix:[
   {en:"I'm fine, thank you.", ok:true, fr:"Je vais bien, merci."},
   {en:"I fine, thank you.", ok:false, fr:"", pourquoi:"Il manque le verbe be : I’m fine (= I am fine)."},
   {en:"I'm eleven, thank you.", ok:false, fr:"J’ai onze ans, merci.", pourquoi:"Là, tu donnes ton âge. Pour dire que ça va : I’m fine."}
  ]},
  {qui:"olive", en:"And who is this little penguin?", fr:"Et qui est ce petit manchot ?"},
  {consigne:"Pip est vexé ! Explique que c’est un macareux.", choix:[
   {en:"He aren't a penguin, he's a puffin!", ok:false, fr:"", pourquoi:"Avec he, la forme négative de be est isn’t."},
   {en:"He isn't a penguin, he's a puffin!", ok:true, fr:"Ce n’est pas un manchot, c’est un macareux !"},
   {en:"He isn't a penguin, he's an puffin!", ok:false, fr:"", pourquoi:"Puffin commence par une consonne : a puffin."}
  ]},
  {qui:"olive", en:"Oh, sorry, Pip! And you, Mia, where are you from?", fr:"Oh, pardon, Pip ! Et toi, Mia, d’où viens-tu ?"},
  {consigne:"Dis que tu viens de France.", choix:[
   {en:"I'm of France.", ok:false, fr:"", pourquoi:"Pour dire d’où l’on vient, on utilise from."},
   {en:"I'm France.", ok:false, fr:"Je suis la France.", pourquoi:"Sans from, tu dis que tu es un pays entier ! I’m from France."},
   {en:"I'm from France.", ok:true, fr:"Je viens de France."}
  ]},
  {qui:"olive", en:"Fantastic! Be careful, the seagulls here are very hungry!", fr:"Fantastique ! Attention, les mouettes d’ici ont très faim !"}
 ]},
 {id:"hello-d2", titre:"Le grand livre du port", qui:"olive", tours:[
  {qui:"olive", en:"This is my big book. One question: how old are you?", fr:"Voici mon grand livre. Une question : quel âge as-tu ?"},
  {consigne:"Tu as onze ans. Réponds.", choix:[
   {en:"I'm eleven.", ok:true, fr:"J’ai onze ans."},
   {en:"I have eleven.", ok:false, fr:"", pourquoi:"En anglais, l’âge se dit avec be : I’m eleven."},
   {en:"I'm eleven years.", ok:false, fr:"", pourquoi:"Dis I’m eleven, ou bien la formule complète : I’m eleven years old."}
  ]},
  {qui:"olive", en:"Very good! Are you English?", fr:"Très bien ! Es-tu anglaise ?"},
  {consigne:"Dis non : tu es française.", choix:[
   {en:"No, I'm France.", ok:false, fr:"", pourquoi:"France, c’est le pays. La nationalité, c’est French."},
   {en:"No, I'm French.", ok:true, fr:"Non, je suis française."},
   {en:"Yes, I'm French.", ok:false, fr:"Oui, je suis française.", pourquoi:"On te demande si tu es anglaise : il faut commencer par No."}
  ]},
  {qui:"olive", en:"And what colour is your boat?", fr:"Et de quelle couleur est ton bateau ?"},
  {consigne:"Le Marmalade est orange. Réponds.", choix:[
   {en:"It's an orange.", ok:false, fr:"C’est une orange.", pourquoi:"An orange, c’est le fruit ! Pour la couleur, pas d’article : It’s orange."},
   {en:"Is orange.", ok:false, fr:"", pourquoi:"Il faut toujours un sujet en anglais : It’s orange."},
   {en:"It's orange.", ok:true, fr:"Il est orange."}
  ]},
  {qui:"olive", en:"Orange! Very pretty. Is it a big boat?", fr:"Orange ! Très joli. Est-ce un grand bateau ?"},
  {consigne:"Réponds non, avec une réponse courte.", choix:[
   {en:"No, it isn't.", ok:true, fr:"Non."},
   {en:"No, it aren't.", ok:false, fr:"", pourquoi:"Avec it, on dit isn’t : No, it isn’t."},
   {en:"No, it not.", ok:false, fr:"", pourquoi:"Il manque le verbe : is + not = isn’t."}
  ]},
  {qui:"olive", en:"I see. And is Pip the captain?", fr:"Je vois. Et c’est Pip, le capitaine ?"},
  {consigne:"Dis que c’est toi, la capitaine.", choix:[
   {en:"No, he's the captain!", ok:false, fr:"Non, c’est lui, le capitaine !", pourquoi:"He’s veut dire « il est ». Pour parler de toi : I’m."},
   {en:"No, I'm the captain!", ok:true, fr:"Non, c’est moi, la capitaine !"},
   {en:"No, I'm captain the!", ok:false, fr:"", pourquoi:"The se place toujours avant le nom : the captain."}
  ]},
  {qui:"olive", en:"Welcome to the port, Captain! It's twelve fish a day, please.", fr:"Bienvenue au port, capitaine ! C’est douze poissons par jour, s’il te plaît."}
 ]}
],
textes:[
 {id:"hello-t1", titre:"Le message de Ben", phrases:[
  {en:"Hello! My name is Ben.", fr:"Bonjour ! Je m’appelle Ben."},
  {en:"I am twelve years old.", fr:"J’ai douze ans."},
  {en:"I am from Ireland, but today I am in Spain.", fr:"Je viens d’Irlande, mais aujourd’hui je suis en Espagne."},
  {en:"My boat is small and green.", fr:"Mon bateau est petit et vert."},
  {en:"My best friend is Coco.", fr:"Ma meilleure amie est Coco."},
  {en:"She is a red parrot and she is very noisy.", fr:"C’est un perroquet rouge et elle est très bruyante."},
  {en:"What is your name? Where are you from?", fr:"Comment t’appelles-tu ? D’où viens-tu ?"}
 ], questions:[
  {q:"How old is Ben?", qfr:"Quel âge a Ben ?", r:"twelve", faux:["two","twenty"], preuve:1, pourquoi:"Twelve, c’est douze. Attention à ne pas le confondre avec twenty (vingt)."},
  {q:"Where is Ben from?", qfr:"D’où vient Ben ?", r:"Ireland", faux:["Spain","Scotland"], preuve:2, pourquoi:"From indique d’où il vient : Ireland. L’Espagne, c’est seulement pour aujourd’hui."},
  {q:"What colour is the boat?", qfr:"De quelle couleur est le bateau ?", r:"green", faux:["red","white"], preuve:3, pourquoi:"Le bateau est green (vert) ; c’est le perroquet qui est rouge."},
  {q:"Who is Coco?", qfr:"Qui est Coco ?", r:"a parrot", faux:["a boat","a girl"], preuve:5, pourquoi:"She, c’est Coco : She is a red parrot."}
 ]},
 {id:"hello-t2", titre:"Le journal du capitaine Muffle", phrases:[
  {en:"Good evening. I am Captain Muffle.", fr:"Bonsoir. Je suis le capitaine Muffle."},
  {en:"I am a walrus and I am always cold.", fr:"Je suis un morse et j’ai toujours froid."},
  {en:"My scarf is twenty metres long.", fr:"Mon écharpe mesure vingt mètres de long."},
  {en:"Today, the word 'hello' is in my bottle.", fr:"Aujourd’hui, le mot « hello » est dans ma bouteille."},
  {en:"The port is quiet. Perfect!", fr:"Le port est silencieux. Parfait !"},
  {en:"But where is my red hat?", fr:"Mais où est mon chapeau rouge ?"},
  {en:"Oh no! It is on the little puffin!", fr:"Oh non ! Il est sur le petit macareux !"}
 ], questions:[
  {q:"What animal is Captain Muffle?", qfr:"Quel animal est le capitaine Muffle ?", r:"a walrus", faux:["a puffin","an otter"], preuve:1, pourquoi:"Il l’écrit lui-même : I am a walrus (un morse)."},
  {q:"How long is the scarf?", qfr:"Quelle est la longueur de l’écharpe ?", r:"twenty metres", faux:["twelve metres","ten metres"], preuve:2, pourquoi:"Twenty, c’est vingt : un vrai serpent de laine !"},
  {q:"What is in the bottle?", qfr:"Qu’y a-t-il dans la bouteille ?", r:"a word", faux:["a hat","a scarf"], preuve:3, pourquoi:"Il a enfermé le mot « hello » : word veut dire « mot »."},
  {q:"Where is the red hat?", qfr:"Où est le chapeau rouge ?", r:"on the puffin", faux:["in the bottle","on the walrus"], preuve:6, pourquoi:"It remplace le chapeau : il est sur le petit macareux. Bien joué, Pip !"}
 ]}
],
boss:{id:"muffle",
 avant:[
  {qui:"muffle", en:"Mmmf! Mmf mmmf mmf!", fr:"Mmmf ! Mmf mmmf mmf !"},
  {qui:"hero", en:"Sorry? Your scarf is on your mouth!", fr:"Pardon ? Votre écharpe est sur votre bouche !"},
  {qui:"muffle", en:"Oh. Yes. I am Captain Muffle! All the hellos are in my bottles!", fr:"Ah. Oui. Je suis le capitaine Muffle ! Tous les bonjours sont dans mes bouteilles !"},
  {qui:"pip", en:"And the echo shell is under his scarf! Look!", fr:"Et le coquillage-écho est sous son écharpe ! Regarde !"},
  {qui:"hero", en:"My name is {NOM}, and I am VERY noisy!", fr:"Je m’appelle {NOM}, et je fais BEAUCOUP de bruit !"}
 ],
 apres:[
  {qui:"muffle", en:"Oh no! My scarf is all wet! Goodbye... I mean... mmmf!", fr:"Oh non ! Mon écharpe est toute mouillée ! Au revoir… euh… mmmf !"},
  {qui:"olive", en:"Hello! Hello! HELLO! Oh, it's so good to say hello!", fr:"Bonjour ! Bonjour ! BONJOUR ! Oh, que c’est bon de dire bonjour !"},
  {qui:"pip", en:"The first echo shell! Only seven more, {NOM}!", fr:"Le premier coquillage-écho ! Plus que sept, {NOM} !"}
 ],
 piques:[
  {en:"Is it cold here, or is it me?", fr:"Il fait froid ici, ou c’est moi ?"},
  {en:"Shhh! My scarf is asleep!", fr:"Chut ! Mon écharpe dort !"},
  {en:"No hello for you!", fr:"Pas de bonjour pour toi !"},
  {en:"Mmmf! That's a very bad word, in walrus!", fr:"Mmmf ! C’est un très gros mot, en morse !"}
 ]},
recrue:{id:"tess", scene:[
 {qui:"tess", en:"Wow! Your megaphone is amazing! Is it brass?", fr:"Waouh ! Ton porte-voix est génial ! C’est du laiton ?"},
 {qui:"hero", en:"Yes, it is! Who are you?", fr:"Oui ! Qui es-tu ?"},
 {qui:"tess", en:"I'm Tess. I'm thirteen and I'm an inventor. This glove is my idea!", fr:"Je suis Tess. J’ai treize ans et je suis inventrice. Ce gant, c’est mon idée !"},
 {qui:"pip", en:"Careful! My hat! Your glove is on my hat!", fr:"Attention ! Mon chapeau ! Ton gant est sur mon chapeau !"},
 {qui:"tess", en:"Oops! Sorry, Pip. Your boat is very old, {NOM}. You need me!", fr:"Oups ! Pardon, Pip. Ton bateau est très vieux, {NOM}. Tu as besoin de moi !"}
]}
});
