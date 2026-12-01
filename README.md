# CoupD’œil — première maquette

Prototype front-end de l’application de vigilance de quartier.

## Lancer le site
Ouvre simplement `index.html` dans un navigateur. La carte utilise Leaflet et OpenStreetMap : une connexion internet est nécessaire pour afficher le fond de carte.

## Ce qui fonctionne
- Navigation entre Carte, Signalements, Alertes locales et Mon compte
- Carte interactive avec quelques signalements fictifs autour de Montreuil
- Fil d’actualité et filtres par catégorie
- Formulaire pour ajouter un signalement de démonstration
- Mise en page adaptée au mobile et à l’ordinateur

## Limites importantes
Les signalements sont conservés uniquement en mémoire pendant l’ouverture de la page. Ils ne sont pas envoyés à un serveur, aux autorités ou aux autres utilisateurs. Il n’y a pas encore de vraie authentification, de notifications, d’envoi de photo ni de géolocalisation. Ne saisis pas de données personnelles réelles.

## Prochaines étapes
Connecter une base de données et une authentification, ajouter la gestion sécurisée des photos et des signalements, puis définir les règles de modération et de confidentialité avant toute mise en ligne publique.
