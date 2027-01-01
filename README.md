# WebCreator — Horizon

Première version de travail du site WebCreator, destinée à un dépôt **privé** sur le compte **Nicolas-2A**.

Ce projet est indépendant de Valinco Phone : son code, ses médias et son futur hébergement restent séparés.

## Contenu

Le dossier `site/` contient le site statique complet, sans étape de compilation :

- les trois univers Signal, Studio et Orbite ;
- les maquettes Casa, Objet et Le Large, avec leur affichage agrandi ;
- les fenêtres d’explication et le récapitulatif de projet ;
- la présentation vidéo HeyGen, son affiche et son intégration à fond transparent ;
- la présentatrice réduite de moitié, décalée à droite dans Orbite.

Les liens et médias utilisent des chemins relatifs. Les polices sont chargées depuis Google Fonts ; des polices de remplacement sont prévues.

## Voir le site en local

Depuis la racine du dépôt, avec Python 3 :

```sh
python3 -m http.server 8880 --bind 127.0.0.1 --directory site
```

Ouvrir `http://127.0.0.1:8880/`. Les variantes s’affichent avec `?univers=signal`, `?univers=studio` et `?univers=orbite`.

## État de cette version

Le formulaire est une démonstration : il affiche un récapitulatif, mais **n’envoie aucune demande**. L’adresse de réception et le moyen de transmission restent à définir avant une ouverture commerciale.

Les services présentés sur le site décrivent l’offre WebCreator. Cette version ne contient pas de système de paiement, de messagerie, ni d’agent IA serveur.

La vidéo se lance au clic. L’original et le texte de la présentation restent accessibles dans la fenêtre « Vidéo & texte ».

## Publication

Ce dépôt sert d’abord à conserver et faire évoluer le code en privé. Aucun déploiement automatique, domaine personnalisé ou réglage GitHub Pages n’est activé dans cette copie.

Pour héberger le site plus tard, le dossier à publier est `site/`. Le choix de l’hébergement et la réception des demandes doivent être finalisés au préalable. GitHub Pages comporte des restrictions pour l’hébergement d’activités commerciales : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

L’aperçu existant reste sur https://webcreator-horizon.nicolasadonto.chatgpt.site/ avec ses accès inchangés.

## Médias et provenance

Les vidéos sont issues de la présentation HeyGen validée pour WebCreator ; leur attribution est conservée. Les maquettes sont des images de présentation, pas des sites clients complets.

Aucune licence de redistribution générale n’est accordée par cette copie. Les droits applicables aux médias tiers restent ceux de leurs fournisseurs.

La copie ne contient ni accès de connexion, ni historique de discussion, ni fichiers d’administration, ni métadonnées de déploiement ChatGPT Sites.
