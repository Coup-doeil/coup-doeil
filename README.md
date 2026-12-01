# CoupD’œil — application fictive interactive

Prototype front-end d'une application de vigilance de quartier. Tout est fictif : les habitants, les signalements et la zone de démonstration.

## Tester la version web

Ouvre `index.html` dans un navigateur récent, ou publie cette branche sur Vercel. Une connexion internet est nécessaire pour charger Leaflet et les cartes OpenStreetMap.

## Préparer l'application Android et iPhone

Le projet utilise Capacitor pour réutiliser l'interface web dans une application mobile Android et iOS.

### Prérequis

- Node.js 24 ou version compatible avec Capacitor 8
- Android : Android Studio et le SDK Android
- iPhone : un Mac avec Xcode et les outils iOS

### Installer et créer les projets natifs

À la racine du dépôt, exécute :

```bash
npm install
npm run build
npx cap add android
npx cap add ios
npx cap sync
```

Les commandes `cap add` sont à exécuter une seule fois par plateforme.

### Ouvrir les projets

```bash
npx cap open android
npx cap open ios
```

Android Studio permet de lancer l'application sur un appareil ou un émulateur Android. Xcode permet de la lancer sur un simulateur ou un iPhone.

Après une modification du HTML, du CSS ou du JavaScript, exécute :

```bash
npm run cap:sync
```

Cela reconstruit les fichiers web dans `www/` puis les synchronise avec les projets natifs.

**Important :** la génération et la signature des fichiers installables (APK/AAB pour Android, archive iOS pour App Store) doivent être faites avec Android Studio et Xcode. Le dépôt contient la configuration de départ, pas encore des fichiers prêts à publier sur les stores.

## Fonctionnalités disponibles

- Navigation entre Accueil, Carte, Signalements, Notifications et Profil
- Carte interactive avec marqueurs fictifs autour de Montreuil
- Création de signalements et affichage dans le fil
- Filtres et recherche dans les signalements
- Confirmation ou retrait d'une confirmation
- Favoris pour enregistrer un signalement
- Détail de chaque signalement
- Notifications de démonstration
- Modification du profil et préférences
- Sauvegarde locale dans le navigateur via `localStorage`
- Interface adaptée aux mobiles et aux ordinateurs

## Limites

C'est une maquette front-end : les données restent sur l'appareil utilisé et ne sont pas partagées entre plusieurs personnes ou appareils. Il n'y a pas de serveur, de vraie authentification, de notifications push, de modération ni de transmission aux services publics. Les photos et la géolocalisation réelle ne sont pas activées. Ne publie pas d'informations personnelles. En cas d'urgence, contacte les services compétents.

## Stack

HTML, CSS, JavaScript, Leaflet, OpenStreetMap et Capacitor.
