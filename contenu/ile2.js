// Île 2 — Clan Cove. Données pures (voir le schéma dans le cahier des charges).
window.ILES = window.ILES || [];
ILES.push({
num:2, id:"clan", nom:"Clan Cove", sousTitre:"La crique des grandes familles",
theme:"La famille, le corps, le visage, décrire quelqu’un",
arrivee:[
 {qui:"tess", en:"Look at the houses! They are old boats, upside down!", fr:"Regardez les maisons ! Ce sont de vieux bateaux à l’envers !"},
 {qui:"gus", en:"Hello, hello! I'm Gus. Careful, there's a crab in my beard.", fr:"Bonjour, bonjour ! Je suis Gus. Attention, il y a un crabe dans ma barbe."},
 {qui:"pip", en:"Hello, Gus! What's the problem here?", fr:"Bonjour, Gus ! Quel est le problème, ici ?"},
 {qui:"gus", en:"Madam Shush! She has got our family words. Who is this girl? My sister? My uncle?", fr:"Madam Shush ! C’est elle qui a nos mots de la famille. Qui est cette fille ? Ma sœur ? Mon oncle ?"},
 {qui:"tess", en:"Oh dear. That's a goat, Gus.", fr:"Oh là là. Ça, c’est une chèvre, Gus."},
 {qui:"gus", en:"You see? It's terrible! Please help us, {NOM}!", fr:"Tu vois ? C’est terrible ! Aide-nous, s’il te plaît, {NOM} !"},
 {qui:"pip", en:"Megaphone ready, {NOM}? Then follow the seagulls... and mind the goat!", fr:"Porte-voix prêt, {NOM} ? Alors suis les mouettes… et attention à la chèvre !"}
],
lots:[
 {id:"clan-1", nom:"La famille", mots:[
  {id:"family", en:"family", fr:"famille", e:"👪", alt:[], ph:"My family is very big.", phfr:"Ma famille est très grande.", astuce:""},
  {id:"mother", en:"mother", fr:"mère", e:null, alt:["mum", "mummy", "mom"], ph:"My mother is a pirate.", phfr:"Ma mère est pirate.", astuce:"Pour « maman », on dit mum."},
  {id:"father", en:"father", fr:"père", e:null, alt:["dad","daddy"], ph:"His father is a captain.", phfr:"Son père est capitaine.", astuce:"Pour « papa », on dit dad."},
  {id:"parents", en:"parents", fr:"parents (père et mère)", e:null, alt:[], ph:"My parents are on the island.", phfr:"Mes parents sont sur l’île.", astuce:"On prononce le s final, et l’accent est au début : PArents."},
  {id:"sister", en:"sister", fr:"sœur", e:null, alt:[], ph:"Tess has got a little sister.", phfr:"Tess a une petite sœur.", astuce:""},
  {id:"brother", en:"brother", fr:"frère", e:null, alt:[], ph:"My brother is very noisy.", phfr:"Mon frère est très bruyant.", astuce:"Le th fait vibrer la langue entre les dents."},
  {id:"grandmother", en:"grandmother", fr:"grand-mère", e:"👵", alt:["grandma", "granny", "gran", "nan"], ph:"My grandmother is eighty.", phfr:"Ma grand-mère a quatre-vingts ans.", astuce:"Pour « mamie », on dit granny ou grandma."},
  {id:"grandfather", en:"grandfather", fr:"grand-père", e:"👴", alt:["grandad","granddad","grandpa"], ph:"Her grandfather is a fisherman.", phfr:"Son grand-père est pêcheur.", astuce:"Pour « papi », on dit grandad ou grandpa."},
  {id:"uncle", en:"uncle", fr:"oncle", e:null, alt:[], ph:"My uncle has got a red boat.", phfr:"Mon oncle a un bateau rouge.", astuce:""},
  {id:"aunt", en:"aunt", fr:"tante", e:null, alt:["auntie"], ph:"My aunt is funny.", phfr:"Ma tante est drôle.", astuce:"Le u ne s’entend pas : en Angleterre, on dit « ânnt »."},
  {id:"cousin", en:"cousin", fr:"cousin, cousine", e:null, alt:[], ph:"My cousin is called Ana.", phfr:"Ma cousine s’appelle Ana.", astuce:"Un seul mot pour les garçons et les filles : pratique !"},
  {id:"son", en:"son", fr:"fils", e:null, alt:[], ph:"Their son is five.", phfr:"Leur fils a cinq ans.", astuce:"Se prononce comme sun (soleil)."},
  {id:"daughter", en:"daughter", fr:"fille (de ses parents)", e:null, alt:[], ph:"Gus has got one daughter.", phfr:"Gus a une fille.", astuce:"Le gh est muet : « dô-teu ». Une fille en général, c’est girl."},
  {id:"baby", en:"baby", fr:"bébé", e:"👶", alt:[], ph:"The baby has got one tooth.", phfr:"Le bébé a une dent.", astuce:""},
  {id:"twins", en:"twins", fr:"jumeaux", e:null, alt:[], ph:"The twins have got the same nose.", phfr:"Les jumeaux ont le même nez.", astuce:""},
  {id:"friend", en:"friend", fr:"ami, amie", e:null, alt:[], ph:"Pip is my best friend.", phfr:"Pip est mon meilleur ami.", astuce:"Le i ne s’entend pas : « frènd »."}
 ]},
 {id:"clan-2", nom:"Le corps", mots:[
  {id:"body", en:"body", fr:"corps", e:null, alt:[], ph:"An octopus has got a soft body.", phfr:"Une pieuvre a un corps mou.", astuce:""},
  {id:"head", en:"head", fr:"tête", e:null, alt:[], ph:"The hat is on my head.", phfr:"Le chapeau est sur ma tête.", astuce:"Se prononce « hèd », avec un h bien soufflé."},
  {id:"neck", en:"neck", fr:"cou", e:null, alt:[], ph:"A giraffe has got a long neck.", phfr:"Une girafe a un long cou.", astuce:""},
  {id:"shoulder", en:"shoulder", fr:"épaule", e:null, alt:[], ph:"The parrot is on my shoulder.", phfr:"Le perroquet est sur mon épaule.", astuce:""},
  {id:"arm", en:"arm", fr:"bras", e:"💪", alt:[], ph:"My left arm is very strong.", phfr:"Mon bras gauche est très fort.", astuce:"L’arme se dit weapon ; arm, c’est juste le bras."},
  {id:"elbow", en:"elbow", fr:"coude", e:null, alt:[], ph:"My elbow is blue!", phfr:"Mon coude est bleu !", astuce:""},
  {id:"hand", en:"hand", fr:"main", e:"✋", alt:[], ph:"The map is in my hand.", phfr:"La carte est dans ma main.", astuce:"Le handball se joue… à la main."},
  {id:"finger", en:"finger", fr:"doigt", e:null, alt:[], ph:"The gold ring is on my finger.", phfr:"La bague en or est à mon doigt.", astuce:""},
  {id:"back", en:"back", fr:"dos", e:null, alt:[], ph:"His bag is on his back.", phfr:"Son sac est sur son dos.", astuce:"Backpack = sac à dos."},
  {id:"tummy", en:"tummy", fr:"ventre", e:null, alt:["stomach","belly"], ph:"The baby has got a round tummy.", phfr:"Le bébé a un ventre rond.", astuce:"Le mot plus sérieux est stomach."},
  {id:"leg", en:"leg", fr:"jambe", e:"🦵", alt:[], ph:"The pirate has got a wooden leg.", phfr:"Le pirate a une jambe de bois.", astuce:""},
  {id:"knee", en:"knee", fr:"genou", e:null, alt:[], ph:"My knee is red.", phfr:"Mon genou est rouge.", astuce:"Le k est muet : « nii »."},
  {id:"foot", en:"foot", fr:"pied", e:"🦶", alt:[], ph:"My left foot is cold.", phfr:"Mon pied gauche est froid.", astuce:"Un foot, deux feet. Le football se joue au pied !"},
  {id:"toe", en:"toe", fr:"orteil", e:null, alt:[], ph:"A crab is on my toe!", phfr:"Un crabe est sur mon orteil !", astuce:"Rime avec no : « tôou »."},
  {id:"heart", en:"heart", fr:"cœur", e:"❤️", alt:[], ph:"Moss has got a big heart.", phfr:"Moss a un grand cœur.", astuce:"Se prononce « hart »."},
  {id:"bone", en:"bone", fr:"os", e:"🦴", alt:[], ph:"The dog has got a bone.", phfr:"Le chien a un os.", astuce:""}
 ]},
 {id:"clan-3", nom:"Le visage et les cheveux", mots:[
  {id:"face", en:"face", fr:"visage", e:null, alt:[], ph:"Gus has got a kind face.", phfr:"Gus a un visage gentil.", astuce:"Se prononce « féïss »."},
  {id:"eye", en:"eye", fr:"œil", e:"👁️", alt:[], ph:"The pirate has got one eye.", phfr:"Le pirate a un seul œil.", astuce:"Se prononce exactement comme I (je)."},
  {id:"ear", en:"ear", fr:"oreille", e:"👂", alt:[], ph:"My left ear is cold.", phfr:"Mon oreille gauche est froide.", astuce:"Cherche le mot ear dans hear (entendre) !"},
  {id:"nose", en:"nose", fr:"nez", e:"👃", alt:[], ph:"The dog has got a black nose.", phfr:"Le chien a le nez noir.", astuce:""},
  {id:"mouth", en:"mouth", fr:"bouche", e:"👄", alt:[], ph:"The fish is in his mouth.", phfr:"Le poisson est dans sa bouche.", astuce:""},
  {id:"tooth", en:"tooth", fr:"dent", e:"🦷", alt:[], ph:"The shark has got a gold tooth.", phfr:"Le requin a une dent en or.", astuce:"Une tooth, des teeth."},
  {id:"tongue", en:"tongue", fr:"langue (dans la bouche)", e:"👅", alt:[], ph:"My tongue is blue!", phfr:"Ma langue est bleue !", astuce:"Rime avec young : on n’entend pas le -ue. La langue qu’on parle, c’est language."},
  {id:"hair", en:"hair", fr:"cheveux", e:null, alt:[], ph:"Tess has got brown hair.", phfr:"Tess a les cheveux bruns.", astuce:"Pas de s pour les cheveux : hair reste au singulier."},
  {id:"beard", en:"beard", fr:"barbe", e:"🧔", alt:[], ph:"A crab is in his beard.", phfr:"Un crabe est dans sa barbe.", astuce:""},
  {id:"moustache", en:"moustache", fr:"moustache", e:null, alt:["mustache"], ph:"My uncle has got a moustache.", phfr:"Mon oncle a une moustache.", astuce:""},
  {id:"glasses", en:"glasses", fr:"lunettes", e:"👓", alt:[], ph:"Her glasses are very big.", phfr:"Ses lunettes sont très grandes.", astuce:"Glass = verre. Les lunettes, ce sont deux verres !"},
  {id:"freckles", en:"freckles", fr:"taches de rousseur", e:null, alt:[], ph:"My cousin has got freckles.", phfr:"Ma cousine a des taches de rousseur.", astuce:""},
  {id:"long", en:"long", fr:"long", e:null, alt:[], ph:"Madam Shush has got long legs.", phfr:"Madam Shush a de longues jambes.", astuce:""},
  {id:"short", en:"short", fr:"court", e:null, alt:[], ph:"Pip has got short legs.", phfr:"Pip a les pattes courtes.", astuce:"Un short est un pantalon… court !"},
  {id:"curly", en:"curly", fr:"bouclé, frisé", e:null, alt:[], ph:"My cousin has got curly hair.", phfr:"Mon cousin a les cheveux frisés.", astuce:""},
  {id:"straight", en:"straight", fr:"raide (cheveux)", e:null, alt:[], ph:"My sister has got straight hair.", phfr:"Ma sœur a les cheveux raides.", astuce:"Le gh est muet : « stréït »."}
 ]},
 {id:"clan-4", nom:"Décrire quelqu’un", mots:[
  {id:"big", en:"big", fr:"gros, grand", e:null, alt:["large"], ph:"The whale is big.", phfr:"La baleine est grosse.", astuce:""},
  {id:"small", en:"small", fr:"petit", e:null, alt:["little"], ph:"Pip is small but brave.", phfr:"Pip est petit mais courageux.", astuce:""},
  {id:"tall", en:"tall", fr:"grand (en hauteur)", e:null, alt:[], ph:"My father is tall.", phfr:"Mon père est grand.", astuce:"Pour une personne : tall. Pour une baleine : big !"},
  {id:"young", en:"young", fr:"jeune", e:null, alt:[], ph:"The baby walrus is very young.", phfr:"Le bébé morse est très jeune.", astuce:""},
  {id:"old", en:"old", fr:"vieux, âgé", e:null, alt:[], ph:"Moss is a very old turtle.", phfr:"Moss est une très vieille tortue.", astuce:"Tu le connais déjà : How old are you?"},
  {id:"strong", en:"strong", fr:"fort, costaud", e:"🏋️", alt:[], ph:"My grandmother is very strong.", phfr:"Ma grand-mère est très forte.", astuce:""},
  {id:"beautiful", en:"beautiful", fr:"beau", e:null, alt:["handsome", "pretty", "lovely"], ph:"The sea is beautiful.", phfr:"La mer est belle.", astuce:"Au début, pense à « beauté » : b-e-a-u."},
  {id:"ugly", en:"ugly", fr:"laid, moche", e:null, alt:[], ph:"This hat is ugly!", phfr:"Ce chapeau est moche !", astuce:""},
  {id:"kind", en:"kind", fr:"gentil", e:null, alt:["nice"], ph:"Gus is kind to the goat.", phfr:"Gus est gentil avec la chèvre.", astuce:"Rime avec find : « kaïnd »."},
  {id:"funny", en:"funny", fr:"drôle", e:null, alt:[], ph:"My brother is funny.", phfr:"Mon frère est drôle.", astuce:""},
  {id:"shy", en:"shy", fr:"timide", e:null, alt:[], ph:"The little crab is shy.", phfr:"Le petit crabe est timide.", astuce:""},
  {id:"clever", en:"clever", fr:"intelligent, malin", e:null, alt:["intelligent", "smart"], ph:"Tess is very clever.", phfr:"Tess est très intelligente.", astuce:""},
  {id:"brave", en:"brave", fr:"courageux", e:null, alt:["courageous"], ph:"You are brave, Captain!", phfr:"Tu es courageuse, capitaine !", astuce:"Faux ami : brave ne veut pas dire « brave type », mais courageux."},
  {id:"lazy", en:"lazy", fr:"paresseux", e:null, alt:[], ph:"The cat is lazy today.", phfr:"Le chat est paresseux aujourd’hui.", astuce:""},
  {id:"noisy", en:"noisy", fr:"bruyant", e:"🔊", alt:["loud"], ph:"Pip is a noisy bird.", phfr:"Pip est un oiseau bruyant.", astuce:"Noise = le bruit."},
  {id:"quiet", en:"quiet", fr:"silencieux, calme", e:"🤫", alt:["silent", "calm"], ph:"The cove is very quiet.", phfr:"La crique est très silencieuse.", astuce:"Ne confonds pas avec quite (assez) : ici, le e est avant le t."}
 ]}
],
grammaire:[
 {id:"have-got", nom:"Have got (avoir)",
  lecon:{regle:"Pour dire <b>avoir</b>, on utilise <b>have got</b>. Avec <b>he, she, it</b>, il devient <b>has got</b>. Pour dire non : <b>haven’t got</b> ou <b>hasn’t got</b>. Pour poser une question, have ou has passe devant : <b>Have</b> you <b>got</b> a sister?",
   exemples:[
    {en:"I've got a parrot. (= I have got)", fr:"J’ai un perroquet."},
    {en:"Gus has got a long beard.", fr:"Gus a une longue barbe."},
    {en:"Pip hasn't got any teeth.", fr:"Pip n’a pas de dents."},
    {en:"Have you got a sister? Yes, I have.", fr:"As-tu une sœur ? Oui."}
   ],
   piege:"Avec he, she et it, have devient has : My sister has got, et jamais my sister have got."},
  trous:[
   {q:"I ___ a big nose.", r:"have got", faux:["has got","am"], fr:"J’ai un gros nez.", pourquoi:"Avec I, avoir se dit have got.", n:1},
   {q:"Tess ___ a little sister.", r:"has got", faux:["have got","is"], fr:"Tess a une petite sœur.", pourquoi:"Tess = she, donc has got.", n:1},
   {q:"We ___ a boat.", r:"have got", faux:["has got","are"], fr:"Nous avons un bateau.", pourquoi:"Avec we, on garde have got.", n:1},
   {q:"Pip ___ orange feet.", r:"has got", faux:["have got","is"], fr:"Pip a les pattes orange.", pourquoi:"Pip = he, donc has got.", n:1},
   {q:"They ___ a baby.", r:"have got", faux:["has got","are"], fr:"Ils ont un bébé.", pourquoi:"Avec they, on garde have got.", n:1},
   {q:"Gus ___ a very long beard.", r:"has got", faux:["have got","is"], fr:"Gus a une très longue barbe.", pourquoi:"Gus = he, donc has got.", n:1},
   {q:"I ___ a brother.", r:"haven't got", faux:["hasn't got","am not"], fr:"Je n’ai pas de frère.", pourquoi:"Avec I, la forme négative est haven’t got.", n:2},
   {q:"___ you got a cousin?", r:"Have", faux:["Has","Are"], fr:"As-tu un cousin ?", pourquoi:"La question commence par Have, et got reste après le sujet.", n:2},
   {q:"___ Tess got green eyes?", r:"Has", faux:["Have","Is"], fr:"Tess a-t-elle les yeux verts ?", pourquoi:"Tess = she : la question commence par Has.", n:2},
   {q:"Madam Shush ___ any friends.", r:"hasn't got", faux:["haven't got","isn't"], fr:"Madam Shush n’a pas d’amis.", pourquoi:"Madam Shush = she, donc hasn’t got. Pauvre Madam Shush !", n:2},
   {q:"Moss has ___ a garden on his back.", r:"got", faux:["get","gets"], fr:"Moss a un jardin sur le dos.", pourquoi:"Avoir se dit en deux morceaux : has + got.", n:2},
   {q:"Have you got a sister? Yes, I ___.", r:"have", faux:["got","am","has"], fr:"As-tu une sœur ? Oui.", pourquoi:"La réponse courte reprend le premier mot de la question : Yes, I have.", n:2},
   {q:"Has Gus got a goat? Yes, he ___.", r:"has", faux:["have","got","is"], fr:"Gus a-t-il une chèvre ? Oui.", pourquoi:"Has he…? Yes, he has : on reprend has, sans got.", n:3},
   {q:"She's ___ very big glasses.", r:"got", faux:["have","get"], fr:"Elle a de très grandes lunettes.", pourquoi:"Ici, She’s est l’abréviation de She has : il manque donc got.", n:3},
   {q:"My uncle and my aunt ___ six children.", r:"have got", faux:["has got","are got"], fr:"Mon oncle et ma tante ont six enfants.", pourquoi:"My uncle and my aunt = they : ils sont deux, donc have got.", n:3},
   {q:"How many arms ___ an octopus got?", r:"has", faux:["have","is"], fr:"Combien de bras a une pieuvre ?", pourquoi:"An octopus = it (une seule pieuvre) : on utilise has, même si elle a huit bras !", n:3}
  ],
  ordres:[
   {en:"I have got a sister.", fr:"J’ai une sœur.", n:1},
   {en:"Gus has got a goat.", fr:"Gus a une chèvre.", n:1},
   {en:"Have you got a brother?", fr:"As-tu un frère ?", n:1},
   {en:"We haven't got a dog.", fr:"Nous n’avons pas de chien.", n:1},
   {en:"My grandfather has got a beard.", fr:"Mon grand-père a une barbe.", n:2},
   {en:"Has your cousin got blue eyes?", fr:"Ton cousin a-t-il les yeux bleus ?", n:2},
   {en:"Pip hasn't got a big nose.", fr:"Pip n’a pas un gros nez.", n:2},
   {en:"My little sister has got very long hair.", fr:"Ma petite sœur a les cheveux très longs.", n:3},
   {en:"Has the old pirate got a wooden leg?", fr:"Le vieux pirate a-t-il une jambe de bois ?", n:3},
   {en:"The octopus has got a very small mouth.", fr:"La pieuvre a une très petite bouche.", n:3}
  ]},
 {id:"possessifs", nom:"Mon, ton, son : les possessifs",
  lecon:{regle:"<b>my</b> = mon, ma, mes ; <b>your</b> = ton, ta, tes (ou votre) ; <b>our</b> = notre ; <b>their</b> = leur. Pour « son, sa, ses », regarde <b>à qui</b> appartient la chose : à un garçon, <b>his</b> ; à une fille, <b>her</b> ; à un objet ou à un animal qu’on ne connaît pas, <b>its</b>.",
   exemples:[
    {en:"Tess loves her father.", fr:"Tess aime son père."},
    {en:"Gus loves his mother.", fr:"Gus aime sa mère."},
    {en:"We love our boat.", fr:"Nous aimons notre bateau."},
    {en:"The dog has got a bone in its mouth.", fr:"Le chien a un os dans la gueule."}
   ],
   piege:"En français, on accorde avec la chose (« sa mère ») ; en anglais, on regarde le propriétaire : Gus and his mother."},
  trous:[
   {q:"I've got a hat. It's ___ hat.", r:"my", faux:["me","your"], fr:"J’ai un chapeau. C’est mon chapeau.", pourquoi:"Ce qui est à moi (I) se dit avec my.", n:1},
   {q:"Is this ___ foot, Pip?", r:"your", faux:["you","my"], fr:"Est-ce que c’est ta patte, Pip ?", pourquoi:"Ce qui est à toi (you) se dit avec your.", n:1},
   {q:"Gus loves ___ beard.", r:"his", faux:["her","he"], fr:"Gus aime sa barbe.", pourquoi:"Gus est un homme : ce qui est à lui se dit avec his.", n:1},
   {q:"Tess has got a sister. ___ sister is five.", r:"Her", faux:["His","She"], fr:"Tess a une sœur. Sa sœur a cinq ans.", pourquoi:"Tess est une fille : ce qui est à elle se dit avec her.", n:1},
   {q:"We love ___ old boat.", r:"our", faux:["us","we"], fr:"Nous aimons notre vieux bateau.", pourquoi:"Ce qui est à nous (we) se dit avec our.", n:1},
   {q:"They've got a goat. It's ___ goat.", r:"their", faux:["they","them"], fr:"Ils ont une chèvre. C’est leur chèvre.", pourquoi:"Ce qui est à eux (they) se dit avec their.", n:1},
   {q:"Olive has got a father. ___ father is a captain.", r:"Her", faux:["His","She"], fr:"Olive a un père. Son père est capitaine.", pourquoi:"On regarde le propriétaire : Olive est une fille, donc her, même si father est un homme.", n:2},
   {q:"Pip has got a mother. ___ mother is noisy.", r:"His", faux:["Her","He"], fr:"Pip a une mère. Sa mère est bruyante.", pourquoi:"On regarde le propriétaire : Pip est un garçon, donc his, même si mother est une femme.", n:2},
   {q:"Madam Shush has got a fan. It's ___ fan.", r:"her", faux:["his","she"], fr:"Madam Shush a un éventail. C’est son éventail.", pourquoi:"Madam Shush est une dame : her.", n:2},
   {q:"What's ___ name? He's my cousin.", r:"his", faux:["her","he"], fr:"Comment s’appelle-t-il ? C’est mon cousin.", pourquoi:"He’s my cousin : on parle d’un garçon, donc his name.", n:2},
   {q:"Tess and Moss are with ___ friends.", r:"their", faux:["they","his"], fr:"Tess et Moss sont avec leurs amis.", pourquoi:"Ils sont deux (they) : leurs amis se dit their friends.", n:2},
   {q:"My uncle has got a daughter. ___ daughter is funny.", r:"His", faux:["Her","Him"], fr:"Mon oncle a une fille. Sa fille est drôle.", pourquoi:"Le propriétaire… enfin, le papa, c’est mon oncle : his daughter.", n:2},
   {q:"The boat is old, but ___ flag is new.", r:"its", faux:["it's","it"], fr:"Le bateau est vieux, mais son drapeau est neuf.", pourquoi:"Its, sans apostrophe, montre la possession. It’s veut dire « c’est ».", n:3},
   {q:"Olive has got a brother. ___ name is Oscar.", r:"His", faux:["Her","Its"], fr:"Olive a un frère. Il s’appelle Oscar.", pourquoi:"C’est le nom du frère, donc d’un garçon : his name.", n:3},
   {q:"Gus has got two sisters. ___ names are Rose and Lily.", r:"Their", faux:["They","His"], fr:"Gus a deux sœurs. Elles s’appellent Rose et Lily.", pourquoi:"Ce sont les noms des deux sœurs (they) : their names.", n:3},
   {q:"Tess and I have got a plan. It's ___ plan.", r:"our", faux:["their","we"], fr:"Tess et moi avons un plan. C’est notre plan.", pourquoi:"Tess and I = we : notre se dit our.", n:3}
  ],
  ordres:[
   {en:"Her brother is funny.", fr:"Son frère est drôle.", n:1},
   {en:"Is this your hat?", fr:"Est-ce que c’est ton chapeau ?", n:1},
   {en:"Their boat is small.", fr:"Leur bateau est petit.", n:1},
   {en:"His beard is very long.", fr:"Sa barbe est très longue.", n:1},
   {en:"Our grandmother has got a parrot.", fr:"Notre grand-mère a un perroquet.", n:2},
   {en:"What colour are his eyes?", fr:"De quelle couleur sont ses yeux ?", n:2},
   {en:"My father is in his boat.", fr:"Mon père est dans son bateau.", n:2},
   {en:"Tess has got a crab on her head.", fr:"Tess a un crabe sur la tête.", n:3},
   {en:"Our uncle is short but his son is tall.", fr:"Notre oncle est petit mais son fils est grand.", n:3},
   {en:"My cousin has got a spider in her hair!", fr:"Ma cousine a une araignée dans les cheveux !", n:3}
  ]},
 {id:"genitif", nom:"Le ’s : à qui est-ce ?",
  lecon:{regle:"Pour dire à qui est quelque chose, on écrit <b>le propriétaire + ’s + la chose</b> : Pip’s hat = le chapeau de Pip. C’est l’ordre inverse du français ! Si le propriétaire est un pluriel en -s, on ajoute <b>seulement l’apostrophe</b> : my parents’ boat. Pour demander « à qui ? », on dit <b>Whose</b>.",
   exemples:[
    {en:"This is Pip's hat.", fr:"C’est le chapeau de Pip."},
    {en:"My brother's friend is tall.", fr:"L’ami de mon frère est grand."},
    {en:"My parents' house is a boat.", fr:"La maison de mes parents est un bateau."},
    {en:"Whose glove is this? It's Tess's glove.", fr:"À qui est ce gant ? C’est le gant de Tess."}
   ],
   piege:"On ne met pas the devant un prénom : Pip’s hat, et pas the Pip’s hat ni the hat of Pip."},
  trous:[
   {q:"This is ___ hat.", r:"Pip's", faux:["Pip","the Pip's"], fr:"C’est le chapeau de Pip.", pourquoi:"Le propriétaire prend ’s : Pip’s hat.", n:1},
   {q:"My ___ boat is red.", r:"brother's", faux:["brother","brothers"], fr:"Le bateau de mon frère est rouge.", pourquoi:"Mon frère est le propriétaire : on ajoute ’s, avec l’apostrophe.", n:1},
   {q:"___ beard is very long.", r:"Gus's", aussi:["Gus'"], faux:["Gus","The Gus's"], fr:"La barbe de Gus est très longue.", pourquoi:"Même si le prénom finit par s, on peut ajouter ’s : Gus’s beard.", n:1},
   {q:"Where is ___ glove?", r:"Tess's", aussi:["Tess'"], faux:["Tess","the Tess's"], fr:"Où est le gant de Tess ?", pourquoi:"La propriétaire est Tess : Tess’s glove, sans the devant un prénom.", n:1},
   {q:"My ___ name is Ana.", r:"mother's", faux:["mother","mothers"], fr:"Le nom de ma mère est Ana.", pourquoi:"Le nom appartient à ma mère : my mother’s name.", n:1},
   {q:"It's the ___ hat.", r:"captain's", faux:["captain","captains"], fr:"C’est le chapeau du capitaine.", pourquoi:"Le capitaine est le propriétaire : on ajoute ’s.", n:1},
   {q:"He is ___.", r:"Olive's father", faux:["the father Olive","Olive father"], fr:"C’est le père d’Olive.", pourquoi:"Le propriétaire vient en premier, avec ’s : Olive’s father.", n:2},
   {q:"___ are green.", r:"Tess's eyes", aussi:["Tess' eyes"], faux:["The eyes Tess","Tess eyes"], fr:"Les yeux de Tess sont verts.", pourquoi:"D’abord la propriétaire + ’s, puis la chose : Tess’s eyes.", n:2},
   {q:"The ___ nose is cold.", r:"dog's", faux:["dog","dogs"], fr:"Le museau du chien est froid.", pourquoi:"Les animaux aussi peuvent être propriétaires : the dog’s nose.", n:2},
   {q:"My father's mother is my ___.", r:"grandmother", aussi:["grandma", "granny", "gran", "nan"], faux:["aunt","sister"], fr:"La mère de mon père est ma grand-mère.", pourquoi:"My father’s mother = la mère de mon père : c’est ma grand-mère.", n:2},
   {q:"My mother's brother is my ___.", r:"uncle", faux:["cousin","grandfather"], fr:"Le frère de ma mère est mon oncle.", pourquoi:"My mother’s brother = le frère de ma mère : c’est mon oncle.", n:2},
   {q:"Is this ___ fan?", r:"Madam Shush's", faux:["Madam Shush","the Madam Shush's"], fr:"Est-ce que c’est l’éventail de Madam Shush ?", pourquoi:"On ajoute ’s à la fin du nom complet, sans the devant.", n:2},
   {q:"It's my ___ house.", r:"grandparents'", faux:["grandparents's","grandparents"], fr:"C’est la maison de mes grands-parents.", pourquoi:"Grandparents finit déjà par le s du pluriel : on ajoute seulement l’apostrophe.", n:3},
   {q:"The ___ father is a captain.", r:"twins'", faux:["twins's","twins"], fr:"Le père des jumeaux est capitaine.", pourquoi:"Twins est un pluriel en -s : l’apostrophe suffit.", n:3},
   {q:"___ boat is this? It's Gus's boat.", r:"Whose", faux:["Who","Who's"], fr:"À qui est ce bateau ? C’est le bateau de Gus.", pourquoi:"« À qui ? » se dit whose. Who’s veut dire « qui est ».", n:3},
   {q:"Pip is ___.", r:"my brother's friend", faux:["my friend's brother","the friend my brother"], fr:"Pip est l’ami de mon frère.", pourquoi:"Le propriétaire d’abord : my brother + ’s, puis friend.", n:3}
  ],
  ordres:[
   {en:"It's my sister's cat.", fr:"C’est le chat de ma sœur.", n:1},
   {en:"Where is Pip's hat?", fr:"Où est le chapeau de Pip ?", n:1},
   {en:"Gus's goat is funny.", fr:"La chèvre de Gus est drôle.", n:1},
   {en:"Whose hat is this?", fr:"À qui est ce chapeau ?", n:1},
   {en:"My uncle's house is a boat.", fr:"La maison de mon oncle est un bateau.", n:2},
   {en:"The baby's nose is very small.", fr:"Le nez du bébé est très petit.", n:2},
   {en:"What is your brother's name?", fr:"Comment s’appelle ton frère ?", n:2},
   {en:"The captain's parrot is on my father's head!", fr:"Le perroquet du capitaine est sur la tête de mon père !", n:3},
   {en:"There is a crab in my grandfather's beard.", fr:"Il y a un crabe dans la barbe de mon grand-père.", n:3},
   {en:"Is your best friend's sister in our boat?", fr:"La sœur de ton meilleur ami est-elle dans notre bateau ?", n:3}
  ]}
],
dialogues:[
 {id:"clan-d1", titre:"La famille de Gus", qui:"gus", tours:[
  {qui:"gus", en:"This is a photo of my family. Have you got a brother or a sister?", fr:"Voici une photo de ma famille. As-tu un frère ou une sœur ?"},
  {consigne:"Dis que tu as un frère.", choix:[
   {en:"Yes, I has got a brother.", ok:false, fr:"", pourquoi:"Avec I, on dit have got : I’ve got a brother."},
   {en:"Yes, I am a brother.", ok:false, fr:"Oui, je suis un frère.", pourquoi:"I am veut dire « je suis ». Pour « j’ai » : I’ve got."},
   {en:"Yes, I've got a brother.", ok:true, fr:"Oui, j’ai un frère."}
  ]},
  {qui:"gus", en:"Lovely! What's his name?", fr:"Formidable ! Comment s’appelle-t-il ?"},
  {consigne:"Ton frère s’appelle Leo.", choix:[
   {en:"His name is Leo.", ok:true, fr:"Il s’appelle Leo."},
   {en:"Her name is Leo.", ok:false, fr:"Elle s’appelle Leo.", pourquoi:"Leo est un garçon : on dit his name."},
   {en:"He name is Leo.", ok:false, fr:"", pourquoi:"« Son nom » se dit his name quand on parle d’un garçon."}
  ]},
  {qui:"gus", en:"And how old is he?", fr:"Et quel âge a-t-il ?"},
  {consigne:"Leo a six ans.", choix:[
   {en:"He's got six.", ok:false, fr:"Il en a six.", pourquoi:"L’âge se dit avec be, pas avec have got : He’s six."},
   {en:"He's six.", ok:true, fr:"Il a six ans."},
   {en:"She's six.", ok:false, fr:"Elle a six ans.", pourquoi:"Leo est un garçon : on dit he."}
  ]},
  {qui:"gus", en:"Now look at my photo. Who is the woman with the beard?", fr:"Maintenant, regarde ma photo. Qui est la femme à la barbe ?"},
  {consigne:"C’est la mère de Gus ! Devine et réponds-lui.", choix:[
   {en:"Is she you mother?", ok:false, fr:"", pourquoi:"« Ta mère » se dit your mother."},
   {en:"Is he your mother?", ok:false, fr:"", pourquoi:"On parle d’une femme : même avec une barbe, on dit she !"},
   {en:"Is she your mother?", ok:true, fr:"C’est ta mère ?"}
  ]},
  {qui:"gus", en:"Ha ha! Yes! But it isn't her beard. It's the goat!", fr:"Ha ha ! Oui ! Mais ce n’est pas sa barbe. C’est la chèvre !"},
  {consigne:"Dis que la chèvre de Gus est très drôle.", choix:[
   {en:"Your goat is very funny!", ok:true, fr:"Ta chèvre est très drôle !"},
   {en:"You're goat is very funny!", ok:false, fr:"", pourquoi:"You’re = you are (tu es). « Ta » s’écrit your."},
   {en:"Your goat has very funny!", ok:false, fr:"", pourquoi:"« Être drôle » se dit avec be : is very funny."}
  ]},
  {qui:"gus", en:"Thank you! Her name is Duchess. Please don't touch her hat.", fr:"Merci ! Elle s’appelle Duchesse. S’il te plaît, ne touche pas à son chapeau."}
 ]},
 {id:"clan-d2", titre:"Avez-vous vu Madam Shush ?", qui:"gus", tours:[
  {qui:"gus", en:"Shhh! There's a spy in the cove. Is it a man or a woman?", fr:"Chut ! Quelqu’un nous espionne dans la crique. C’est un homme ou une femme ?"},
  {consigne:"Dis que c’est une femme.", choix:[
   {en:"It's an woman.", ok:false, fr:"", pourquoi:"Woman commence par un son de consonne (w) : a woman."},
   {en:"It's a woman.", ok:true, fr:"C’est une femme."},
   {en:"It's a man.", ok:false, fr:"C’est un homme.", pourquoi:"Man, c’est un homme. Femme se dit woman."}
  ]},
  {qui:"gus", en:"Is she tall or short?", fr:"Est-elle grande ou petite ?"},
  {consigne:"Dis qu’elle est très grande.", choix:[
   {en:"She has very tall.", ok:false, fr:"", pourquoi:"Pour décrire quelqu’un avec un adjectif, on utilise be : She’s very tall."},
   {en:"She's very short.", ok:false, fr:"Elle est très petite.", pourquoi:"Short, c’est petit. Grande se dit tall."},
   {en:"She's very tall.", ok:true, fr:"Elle est très grande."}
  ]},
  {qui:"gus", en:"What colour is her hair?", fr:"De quelle couleur sont ses cheveux ?"},
  {consigne:"Dis qu’elle a les cheveux gris.", choix:[
   {en:"She's got grey hair.", ok:true, fr:"Elle a les cheveux gris."},
   {en:"She's got hair grey.", ok:false, fr:"", pourquoi:"L’adjectif se place avant le nom : grey hair."},
   {en:"She's got grey hairs.", ok:false, fr:"Elle a quelques cheveux gris.", pourquoi:"Pour les cheveux en général, hair ne prend pas de s."}
  ]},
  {qui:"gus", en:"Has she got glasses?", fr:"A-t-elle des lunettes ?"},
  {consigne:"Réponds non, avec une réponse courte.", choix:[
   {en:"No, she isn't.", ok:false, fr:"", pourquoi:"La question commence par Has : on répond avec hasn’t."},
   {en:"No, she hasn't.", ok:true, fr:"Non."},
   {en:"No, she haven't.", ok:false, fr:"", pourquoi:"Avec she, c’est has, donc hasn’t."}
  ]},
  {qui:"gus", en:"And what has she got in her hand?", fr:"Et qu’est-ce qu’elle a dans la main ?"},
  {consigne:"Dis qu’elle a un grand éventail.", choix:[
   {en:"She's a big fan.", ok:false, fr:"C’est une grande fan.", pourquoi:"She’s a… veut dire « c’est une… ». Pour « elle a » : She’s got a…"},
   {en:"She have got a big fan.", ok:false, fr:"", pourquoi:"Avec she, have devient has : She has got, ou She’s got."},
   {en:"She's got a big fan.", ok:true, fr:"Elle a un grand éventail."}
  ]},
  {qui:"gus", en:"Oh no! That's Madam Shush! Quick, hide in my beard!", fr:"Oh non ! C’est Madam Shush ! Vite, cache-toi dans ma barbe !"}
 ]}
],
textes:[
 {id:"clan-t1", titre:"La lettre de Lily", phrases:[
  {en:"Hi! I'm Lily and I'm ten.", fr:"Salut ! Je suis Lily et j’ai dix ans."},
  {en:"I've got two brothers, Tom and Max.", fr:"J’ai deux frères, Tom et Max."},
  {en:"Tom is tall and he has got curly hair.", fr:"Tom est grand et il a les cheveux bouclés."},
  {en:"Max is a baby. He has got one tooth!", fr:"Max est un bébé. Il a une dent !"},
  {en:"Our grandmother is very strong.", fr:"Notre grand-mère est très forte."},
  {en:"She has got a black boat and a white cat.", fr:"Elle a un bateau noir et un chat blanc."},
  {en:"The cat's name is Potato.", fr:"Le chat s’appelle Patate."}
 ], questions:[
  {q:"How many brothers has Lily got?", qfr:"Combien de frères Lily a-t-elle ?", r:"two", faux:["one","ten"], preuve:1, pourquoi:"Elle écrit : two brothers. Ten, c’est son âge."},
  {q:"Who has got curly hair?", qfr:"Qui a les cheveux bouclés ?", r:"Tom", faux:["Max","Lily"], preuve:2, pourquoi:"He reprend Tom : c’est lui qui a les cheveux bouclés."},
  {q:"What colour is the grandmother's boat?", qfr:"De quelle couleur est le bateau de la grand-mère ?", r:"black", faux:["white","blue"], preuve:5, pourquoi:"Le bateau est black ; c’est le chat qui est white."},
  {q:"Who is Potato?", qfr:"Qui est Potato ?", r:"the cat", faux:["the baby","the boat"], preuve:6, pourquoi:"The cat’s name = le nom du chat. Un chat nommé Patate, il fallait oser !"}
 ]},
 {id:"clan-t2", titre:"Chèvre perdue !", phrases:[
  {en:"Help! My goat is not at home!", fr:"À l’aide ! Ma chèvre n’est pas à la maison !"},
  {en:"Her name is Duchess and she is four years old.", fr:"Elle s’appelle Duchesse et elle a quatre ans."},
  {en:"She is small and white, with a black nose.", fr:"Elle est petite et blanche, avec le nez noir."},
  {en:"She has got short legs and a long beard.", fr:"Elle a les pattes courtes et une longue barbe."},
  {en:"She has got my daughter's hat on her head.", fr:"Elle a le chapeau de ma fille sur la tête."},
  {en:"She isn't shy, but she is very lazy.", fr:"Elle n’est pas timide, mais elle est très paresseuse."},
  {en:"Thank you! Gus", fr:"Merci ! Gus"}
 ], questions:[
  {q:"How old is Duchess?", qfr:"Quel âge a Duchesse ?", r:"four", faux:["five","fourteen"], preuve:1, pourquoi:"She is four years old : elle a quatre ans."},
  {q:"What colour is her nose?", qfr:"De quelle couleur est son nez ?", r:"black", faux:["white","pink"], preuve:2, pourquoi:"Elle est blanche, mais avec un nez noir : a black nose."},
  {q:"What is long?", qfr:"Qu’est-ce qui est long ?", r:"her beard", faux:["her legs","her nose"], preuve:3, pourquoi:"Short legs, mais a long beard : la barbe est longue."},
  {q:"Whose hat is it?", qfr:"À qui est le chapeau ?", r:"Gus's daughter's", faux:["Gus's","the goat's"], preuve:4, pourquoi:"My daughter’s hat = le chapeau de ma fille. Et c’est Gus qui écrit !"}
 ]}
],
boss:{id:"shush",
 avant:[
  {qui:"shush", en:"Shhh! Noisy children! Noisy puffin! Noisy goat!", fr:"Chut ! Enfants bruyants ! Macareux bruyant ! Chèvre bruyante !"},
  {qui:"gus", en:"Madam Shush! Give me my family words!", fr:"Madam Shush ! Rends-moi mes mots de la famille !"},
  {qui:"shush", en:"Mother, brother, uncle... such noisy little words. They are mine now, my dear.", fr:"Mère, frère, oncle… de petits mots si bruyants. Ils sont à moi maintenant, mon cher."},
  {qui:"hero", en:"No! They are Gus's words. And I've got a big mouth!", fr:"Non ! Ce sont les mots de Gus. Et moi, j’ai une grande bouche !"},
  {qui:"shush", en:"How rude! Shhh... Prepare for silence, {NOM}!", fr:"Quelle impolitesse ! Chut… Prépare-toi au silence, {NOM} !"}
 ],
 apres:[
  {qui:"shush", en:"My feathers! My fan! This is... this is... NOISY!", fr:"Mes plumes ! Mon éventail ! C’est… c’est… BRUYANT !"},
  {qui:"gus", en:"I remember! My sister! My uncle! And you... you are a goat!", fr:"Je me souviens ! Ma sœur ! Mon oncle ! Et toi… tu es une chèvre !"},
  {qui:"tess", en:"And look in Gus's beard! It's the echo shell!", fr:"Et regardez dans la barbe de Gus ! C’est le coquillage-écho !"},
  {qui:"pip", en:"Two shells! Our boat is going to be very noisy, {NOM}!", fr:"Deux coquillages ! Notre bateau va être très bruyant, {NOM} !"}
 ],
 piques:[
  {en:"Shhh! My ears are very delicate.", fr:"Chut ! Mes oreilles sont très délicates."},
  {en:"You are noisy, and your boat is ugly!", fr:"Tu es bruyante, et ton bateau est moche !"},
  {en:"I've got two words for you: be quiet!", fr:"J’ai deux mots pour toi : silence, enfin !"},
  {en:"One finger, one fan, and shhh!", fr:"Un doigt, un éventail, et chut !"}
 ]},
recrue:{id:"moss", scene:[
 {qui:"pip", en:"{NOM}! This little garden has got feet!", fr:"{NOM} ! Ce petit jardin a des pieds !"},
 {qui:"moss", en:"Good... morning. I am... Moss.", fr:"Bon… jour. Je suis… Moss."},
 {qui:"tess", en:"Wow! You've got mushrooms on your back! How old are you?", fr:"Waouh ! Tu as des champignons sur le dos ! Quel âge as-tu ?"},
 {qui:"moss", en:"Two hundred. Maybe three. My shell is strong. It is for my friends.", fr:"Deux cents ans. Peut-être trois cents. Ma carapace est solide. Elle est pour mes amis."},
 {qui:"hero", en:"Then welcome to our family, Moss!", fr:"Alors bienvenue dans notre famille, Moss !"}
]}
});
