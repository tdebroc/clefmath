# Clemaths

Un parcours ludique pour revoir la numération de l'école primaire et **aider son enfant en maths**.

👉 **Lancer l'application : https://tdebroc.github.io/clefmath/**

## Le principe

Chaque niveau suit le même rythme :

1. **Le cours** : des fiches courtes, illustrées, avec une question de vérification à presque chaque étape. Le bouton « Écouter » les lit à voix haute. +5 points par bonne réponse au premier passage.
2. **L'atelier** : 12 à 15 exercices. Il faut **80 %** de bonnes réponses pour débloquer le niveau suivant.
3. **Avec votre enfant** : chaque cours se termine par des idées concrètes à faire à la maison.

Un bilan de 15 questions valide chaque période. Les erreurs reviennent dans une liste de révision.

## Installer l'appli sur son téléphone

Ouvrir le site, puis :

- **iPhone (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : menu ⋮, puis « Installer l'application ».

L'appli s'ouvre alors en plein écran, fonctionne hors ligne et se met à jour toute seule dès qu'il y a du réseau.

## Le programme

Deux années, chacune avec deux parcours de 4 périodes (cours en fiches, ateliers, bilan) :

- **1re année** — Numération : structure des nombres, ordre et repérage, les quatre opérations, multiples et problèmes. Géométrie et mesures : bases de la géométrie, angles et symétrie, quadrilatères et cercle, longueurs, masses et durées.
- **2e année** — Numération : relatifs et nombres premiers, fractions, proportionnalité et pourcentages, grandeurs et puissances. Géométrie : angles et droites, triangles, aires et repérage, solides et volumes.

La 2e année s'ouvre quand tous les bilans de la 1re année sont validés. Points et ceintures se gagnent par année.

## Apprendre pour de bon

- **Cours** : une question ratée se refait ; on ne passe à la fiche suivante qu'après une bonne réponse.
- **Notions du bilan** : cochées automatiquement quand tous les exercices de l'atelier correspondant sont réussis. Avant le bilan, on refait seulement les exercices pas encore réussis, jusqu'à ce qu'ils soient justes.
- **Bilan en répétition espacée** (façon méthode Leitner) : une question ratée revient quelques questions plus loin, puis encore plus loin, et doit être réussie deux fois de suite. Elle revient aussi en tête du bilan suivant.
- **Parents** : chaque cours se termine par les phrases qui aident l'enfant et les pièges à surveiller ; le premier cours explique le rôle du parent.
- **Accueil épuré** : les jeux apparaissent avec les ceintures (défi du jour et dojo à la jaune, coffre et trophées à l'orange, bilans corsés à la verte, Chrono à la noire).

## Ceintures et jeux

- **Ceintures comme au judo** : blanche, jaune, orange, verte, bleue, marron, noire, puis des dans. Chaque ceinture a son nom (« Apprenti compteur », « Dompteur de fractions »…), et l'accueil montre le pourcentage et les points restants avant la suivante.
- **Dojo** : un défi plus difficile par ceinture, avec des exercices tirés au hasard à chaque essai.
- **Chrono** (ceinture noire) : un maximum de bonnes réponses en 60 secondes, avec un record à battre.
- **Bilans à 3 niveaux** : normal (pour valider la période), corsé et expert (exercices générés plus difficiles).
- **Défi du jour** : 5 questions, les mêmes pour tout le monde ce jour-là.
- **Coffre aux curiosités** : les clés gagnées ouvrent des cartes sur l'histoire des nombres.
- **Trophées** : 17 trophées à collectionner (régularité, sans-faute, persévérance…).

## Contenu

**1ère année · Période 1 : la structure des nombres**
Histoire du nombre · Le nombre entier · Notion de fraction · Fraction décimale · Écriture décimale

**1ère année · Période 2 : ordre et repérage**
Comparer et repérer (droite graduée) · Ordonner, encadrer, intercaler · Valeurs approchées et arrondis · Fractions : décomposer, comparer · Fractions égales, demi-droite

**1ère année · Période 3 : les quatre opérations**
Addition et soustraction · La multiplication · La multiplication posée · La division : le sens · La division euclidienne posée · La division décimale

## Technique

- Une seule page HTML (`index.html`), sans dépendance ni étape de build.
- La progression est enregistrée dans le navigateur (`localStorage`), aucun compte n'est nécessaire.
- Sons synthétisés avec Web Audio, lecture à voix haute avec la synthèse vocale du navigateur.
- Animations désactivées si le système demande de réduire les mouvements.

Pour l'utiliser en local, il suffit d'ouvrir `index.html` dans un navigateur.
