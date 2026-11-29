# GAME.md — Numéria

## L'idée
Un jeu d'énigmes de maths et de logique : on trouve le nombre (ou les signes) qui manque, on le tape, on valide.

## Fait ✅
- 10 mondes × 10 niveaux = 100 niveaux (`docs/levels.js`), niveau 10 = boss
  1. Les bases (suites, + −) · 2. Symboles · 3. Multiplier (× ÷, ordre des calculs) · 4. Grilles (totaux, carrés magiques, mini-sudoku)
  5. Chrono (temps limité) · 6. Signes cachés (clavier + − × ÷) · 7. Formes (aires, angles, compter) · 8. Pièges (règles bizarres)
  9. Brouillard (cases cachées ☁) · 10. Maître (tout mélangé)
- Étoiles : 1 = réussi, 2 = sans indice, 3 = sans indice et sans erreur
- Étoiles = clés : il faut 18 ⭐ × numéro du monde pour ouvrir le suivant
- Coffre à la fin de chaque monde : +3 💡, thèmes de couleur (mondes 2, 4, 6, 8, 10)
- Indices 💡 : 3 au départ, gagnés avec le défi du jour, les combos (tous les 5 parfaits) et les coffres
- Défi du jour (le même pour tout le monde) + partage du résultat
- Série de jours 🔥 + gel de série ❄️ (1 gagné tous les 7 jours, max 2)
- Combo de niveaux parfaits, 15 badges
- Mode infini (ouvert après le monde 3) : 3 vies, temps qui diminue, record
- Réglages : son, vibrations, thème, tuto, remise à zéro
- Effets : confettis, tremblement, vibrations, sons faits en code
- Android : APK fabriqué par GitHub à chaque mise à jour, bannière « Nouvelle version » dans le jeu
- Test automatique : `node` vérifie que les 100 niveaux ont une seule bonne réponse

## Idées pour plus tard
- Classement entre amis (demande un serveur)
- Événements du week-end
- Publication sur le Play Store (voir README)
