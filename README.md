# Numéria

Jeu d'énigmes de maths et de logique pour Android, dans un cahier d'école : 10 mondes, 100 niveaux, boss en 3 étapes, équation mystère du jour, mots croisés de nombres, contre-la-montre, quêtes, boutique et collection.

- Le jeu : `docs/index.html` (style) et `docs/app.js` (logique)
- Les 100 niveaux : `docs/levels.js` (les réponses sont calculées toutes seules)
- Les règles des modes : `docs/modes.js`, l'écran et l'économie : `docs/app.js` (réglages dans `CONFIG`)
- Le projet Android : dossier `android/`
- Les images de l'icône : dossier `assets/`

---

## 1. Installer la vraie appli sur ton téléphone (gratuit)

À chaque mise à jour, GitHub fabrique tout seul le fichier d'installation `numeria.apk` (2 à 5 minutes).

1. Sur ton téléphone, ouvre : **https://github.com/raydante69/numeria/releases/latest/download/numeria.apk**
2. Ouvre le fichier téléchargé.
3. Si Android bloque : touche **Paramètres** → autorise **Installer des applis inconnues** pour Chrome → reviens en arrière.
4. Touche **Installer**.

L'icône Numéria apparaît sur ton écran d'accueil. Le jeu marche sans internet.

**Mises à jour** : le jeu affiche « Nouvelle version disponible » sur l'accueil. Touche-le, puis installe le fichier : il remplace l'ancienne version et garde ta progression.

> Une seule fois : si ta version a été installée avant le 29 novembre 2026, désinstalle-la avant d'installer la nouvelle (la clé de signature a changé).

## 2. Le faire tester à des amis (Firebase App Tester, gratuit)

1. Va sur **console.firebase.google.com** → **Créer un projet** → nom : `Numeria`.
2. **Ajouter une application** → Android → nom du package : `com.raydante.numeria` → passe les étapes suivantes.
3. Menu **App Distribution** → **Commencer**.
4. Glisse le fichier `numeria.apk` (téléchargé à l'étape 1).
5. Ajoute ton e-mail (celui de ton compte Google) et ceux de tes amis → **Distribuer**.

Numéria apparaît dans l'appli **App Tester** → touche **Télécharger** → **Installer**.
Tes amis reçoivent un e-mail pour installer App Tester, puis Numéria en un clic.

## 3. Version web (sans installer de fichier)

Lien : **https://raydante69.github.io/numeria/**
Dans **Chrome** → menu **⋮** → **Ajouter à l'écran d'accueil** (ou **Installer l'application**).

Pour activer le lien la première fois : sur GitHub → **Settings** → **Pages** → Branch **main** et dossier **/docs** → **Save**.

## 4. Mettre le jeu sur le Play Store

Il faut :
- **Android Studio** (gratuit, sur ordinateur)
- un compte **Google Play Console** (25 $, payé une seule fois)

Attention : avec un **compte personnel**, Google demande d'abord un **test fermé avec au moins 12 testeurs pendant 14 jours de suite**.

Étapes :
1. Sur l'ordinateur : `npm install` puis `npm run android` (Android Studio s'ouvre).
2. Menu **Build** → **Generate Signed App Bundle / APK** → **Android App Bundle** → crée une **nouvelle** clé (pas `numeria-test.keystore`, qui est publique et sert seulement aux tests).
   **Garde cette clé et son mot de passe en lieu sûr : sans elle, plus de mise à jour possible.**
3. Sur **play.google.com/console** : crée l'application et remplis la fiche (captures, description, âge).
   Lien de confidentialité : `https://raydante69.github.io/numeria/confidentialite.html` — données collectées : **aucune**.
4. **Test fermé** : envoie le fichier `.aab`, ajoute tes 12 testeurs, attends 14 jours.
5. Demande l'accès **Production**, puis publie.

## 5. Modifier le jeu

1. Change `docs/app.js`, `docs/levels.js` ou `docs/index.html`.
2. Dans `docs/sw.js`, augmente le numéro de `numeria-v4` (v5, v6…) pour mettre à jour la version web.
3. Envoie sur GitHub : un nouvel APK est fabriqué tout seul.

## 6. Changer l'icône

Remplace les images dans `assets/` (1024 × 1024 px, sans transparence), puis lance `npm run icones`.
