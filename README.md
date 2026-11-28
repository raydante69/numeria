# Numéria

Jeu d'énigmes de maths et de logique. Monde 1 : 10 niveaux.

- Le jeu : `docs/index.html` (tous les réglages et les niveaux sont dans `CONFIG`, en haut du script)
- Le projet iPhone : dossier `ios/`
- Le projet Android : dossier `android/`
- Les images de l'icône : dossier `assets/`

---

## 1. Avoir le jeu sur ton téléphone (gratuit, tout de suite)

Lien : **https://raydante69.github.io/numeria/**

- **iPhone** : ouvre le lien dans **Safari** → bouton **Partager** (carré avec flèche) → **Sur l'écran d'accueil** → **Ajouter**.
- **Android** : ouvre le lien dans **Chrome** → menu **⋮** → **Ajouter à l'écran d'accueil** (ou **Installer l'application**).

L'icône Numéria apparaît sur ton écran. Le jeu s'ouvre en plein écran et marche sans internet.

**Pour activer le lien la première fois** : sur GitHub, dépôt `numeria` → **Settings** → **Pages** → Source : **Deploy from a branch** → Branch : **main** et dossier **/docs** → **Save**. Attends 1 à 2 minutes.

## 2. Modifier le jeu

1. Change `docs/index.html`.
2. Dans `docs/sw.js`, change `numeria-v1` en `numeria-v2` (puis v3, v4…). Sinon les téléphones gardent l'ancienne version.
3. Envoie sur GitHub : le lien se met à jour tout seul en 1 à 2 minutes.

## 3. Mettre le jeu sur l'App Store (iPhone)

Il faut :
- un **Mac** avec **Xcode** (gratuit sur le Mac App Store)
- un compte **Apple Developer** (99 $ par an, payé en euros en France)
- **Node.js** installé sur le Mac

Étapes :
1. Sur le Mac : `npm install` puis `npm run ios` (Xcode s'ouvre).
2. Dans Xcode : clique sur **App** → onglet **Signing & Capabilities** → choisis ton **Team** (ton compte Apple).
3. Branche ton iPhone et clique sur ▶ pour tester sur ton téléphone.
4. Va sur **appstoreconnect.apple.com** → **Mes apps** → **+** → crée « Numéria » avec l'identifiant `com.raydante.numeria`.
5. Dans Xcode : menu **Product** → **Archive** → **Distribute App** → **App Store Connect**.
6. Dans App Store Connect, remplis la page : captures d'écran, description, catégorie **Jeux > Réflexion**, âge **4+**.
   Lien de confidentialité : `https://raydante69.github.io/numeria/confidentialite.html`
   Données collectées : **aucune**.
7. Teste avec **TestFlight** (conseillé), puis **Soumettre pour vérification**. Apple répond en général en 1 à 3 jours.

## 4. Mettre le jeu sur le Play Store (Android)

Il faut :
- **Android Studio** (gratuit, sur Mac, Windows ou Linux)
- un compte **Google Play Console** (25 $, payé une seule fois)

Attention : avec un **compte personnel**, Google demande d'abord un **test fermé avec au moins 12 testeurs pendant 14 jours de suite**. Prévois 12 amis avec un téléphone Android.

Étapes :
1. `npm install` puis `npm run android` (Android Studio s'ouvre).
2. Branche un téléphone Android et clique sur ▶ pour tester.
3. Menu **Build** → **Generate Signed App Bundle / APK** → **Android App Bundle** → crée une clé (**garde-la bien, elle est obligatoire pour toutes les mises à jour**).
4. Sur **play.google.com/console** : crée l'application, remplis la fiche (captures, description, âge, confidentialité avec le même lien).
5. **Test fermé** : envoie le fichier `.aab`, ajoute tes 12 testeurs, attends 14 jours.
6. Demande l'accès **Production**, puis publie.

## 5. Changer l'icône

Remplace les images dans `assets/` (1024 × 1024 px, sans transparence), puis lance `npm run icones`.
