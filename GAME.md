# GAME.md — Numéria, le cahier d'énigmes

## L'idée
Un jeu d'énigmes de maths et de logique dans un cahier d'école : on trouve le nombre (ou les signes) qui manque, on le tape, on valide.

## Direction artistique
- Cahier à petits carreaux (Seyès) avec marge rouge, encre bleue, surligneur jaune pour le « ? »
- Corrections au stylo rouge (police Caveat), tampons « Très bien ! », étoiles en gommettes dorées
- Interface en Rubik, icônes SVG dessinées sur mesure (aucun émoji)
- Thèmes : Cahier, Ardoise (gratuits), Plan, Kraft, Menthe, Or (coffres), Nuit, Rose (boutique)

## Fait
- 10 mondes × 10 niveaux, boss en 3 étapes (`docs/levels.js`, réponses calculées, unicité testée)
- 3 erreurs max par niveau ; étoiles : 3 = sans erreur ni aide, 2 = une erreur, 1 = sinon ; après un échec, 2 étoiles max
- Médaille de vitesse ; mondes ouverts avec 20 étoiles × numéro du monde
- Bons points : gagnés selon la qualité ; aides (indice, premier chiffre) de plus en plus chères dans la journée ; boutique
- Récompense de chaque jour sur 7 jours, série de jours, gel de série
- 3 quêtes par jour + bonus ; niveau de joueur avec titres
- Coffre unique par monde + 10 images à collectionner ; 15 badges
- Équation mystère (une par jour, 6 essais, à partager) — `docs/modes.js`
- Mots croisés de nombres (4 difficultés, grilles illimitées) — `docs/modes.js`
- Contre-la-montre 60 s (record, bons points plafonnés par jour)
- Sons rares et doux (notes qui montent avec le combo), volume réglable
- Android : APK fabriqué par GitHub, bannière « Nouvelle version » dans le jeu

## Équilibrage (CONFIG dans `docs/app.js`)
- Niveau : 4 / 8 / 12 bons points (× 2 pour un boss), médaille +5
- Indice 50 (+25 à chaque aide du jour), premier chiffre = 2 × le prix de l'indice
- Jeu parfait complet ≈ 3 700 bons points au total

## Idées pour plus tard
- Classement entre amis (demande un serveur)
- Événements du week-end, nouveaux mondes
