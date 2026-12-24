# Les Voiles de Saltwind

Aventure de pirates pour réviser l'anglais de 6e, sur téléphone et tablette (iOS, Android). L'archipel de Saltwind parle anglais, mais la Compagnie du Silence vole les mots. Avec son porte-voix, son vieux bateau *Marmalade* et un équipage à recruter, la joueuse les reprend, île après île. Univers, personnages, dessins et musiques originaux.

## Installer
Ouvrir la page GitHub Pages du dépôt.
- iPhone, iPad : dans **Safari**, Partager → « Sur l'écran d'accueil ».
- Android : dans **Chrome**, menu ⋮ → « Installer l'application ».

Le jeu fonctionne ensuite sans internet (laisser le jeu ouvert une minute en Wi-Fi la première fois, le temps de ranger les voix). La progression reste sur l'appareil ; le coin des parents donne un code pour la copier ailleurs.

## Contenu
8 îles, 128 étapes, 511 mots, 24 leçons de grammaire, 16 dialogues, 16 textes, une révision quotidienne et des expéditions sans fin.

## Comment le jeu s'adapte
- **Cinq notes de 1 à 5** (vocabulaire, écoute, orthographe, grammaire, lecture) montent et descendent à chaque réponse pour viser 80 à 85 % de réussite. Elles règlent le nombre de choix, la ressemblance des pièges, la vitesse des navires, les lettres en trop, les traductions affichées, la difficulté des phrases.
- **Première erreur** : un indice et un deuxième essai. **Deuxième erreur** : la réponse, expliquée. La question revient trois tours plus tard, plus simple. Après deux erreurs de suite, une question de confiance.
- **Mémoire espacée** : un mot retrouvé revient après 14 heures, puis 2, 5, 12 et 30 jours. Il compte comme appris quand il a été retrouvé un autre jour. La « pêche aux mots » présente ceux qui sont à revoir.
- Le **coin des parents** (réglages) montre le temps, les mots difficiles et la grammaire, décale la difficulté, et peut ouvrir toutes les îles pour suivre le programme de la classe.

## Fichiers
- `js/noyau.js` : sauvegarde, sons, voix, adaptation. `js/questions.js` : exercices. `js/jeux.js` : mini-jeux. `js/ecrans.js` : écrans et étapes.
- `contenu/ile1.js` à `ile8.js` : tous les mots, règles, dialogues et histoires.
- `art/` : dessins SVG, produits par du code. `voix/` : voix anglaises, fabriquées par `outils/voix.py`.
- `essais/` : robot qui joue les étapes, captures, simulation de l'adaptation. Après une modification du contenu : `node essais/contenu.js` (une seule bonne réponse partout), `node essais/reponses.js` (réponses écrites), `node essais/voix.js` (chaque texte a sa voix).
- Un texte anglais modifié utilise la voix de l'appareil tant que `outils/voix.py` n'a pas été relancé (voir l'aide au début du fichier).
- À chaque mise à jour, augmenter le numéro de `CACHE` dans `sw.js` (et `VOIX` si les voix changent). La nouvelle version apparaît au deuxième lancement.

## Crédits
Voix : [Kokoro 82M](https://github.com/thewh1teagle/kokoro-onnx) (Apache 2.0). Polices : Bangers et Grandstander (SIL Open Font License).
