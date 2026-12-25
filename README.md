# ClefMath

Un parcours ludique pour revoir la numération de l'école primaire et **aider son enfant en maths**.

👉 **Lancer l'application : https://tdebroc.github.io/clefmath/**

## Le principe

Chaque niveau suit le même rythme :

1. **Le cours** : des fiches courtes, illustrées, avec une question de vérification à presque chaque étape. Le bouton « Écouter » les lit à voix haute. +5 points par bonne réponse au premier passage.
2. **L'atelier** : 12 à 15 exercices. Il faut **80 %** de bonnes réponses pour débloquer le niveau suivant.
3. **Avec votre enfant** : chaque cours se termine par des idées concrètes à faire à la maison.

Un bilan de 15 questions valide chaque période. Les erreurs reviennent dans une liste de révision.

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
