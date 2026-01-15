# TP JavaScript — Chess Move Visualizer ♟️

## Contexte
Vous travaillez pour un laboratoire de formation aux échecs numériques.  
Votre mission consiste à développer une **application web** permettant de :
- visualiser un échiquier,
- sélectionner une pièce,
- afficher tous les coups possibles pour cette pièce,
- déplacer la pièce si le coup est autorisé,
- conserver l’historique des coups.

Ce TP n’est **pas** un jeu d’échecs complet.  
Il s’agit d’un **outil pédagogique** centré sur la logique et la manipulation du DOM.

---

## Objectifs pédagogiques
À l’issue de ce TP, vous devrez être capables de :
- générer une interface dynamiquement en JavaScript,
- manipuler le DOM proprement,
- utiliser la délégation d’événements,
- implémenter une logique algorithmique non triviale,
- structurer un code JavaScript lisible et maintenable.

---

## Contraintes techniques
- Travail en binôme
- JavaScript natif uniquement
- Aucun framework
- Aucun moteur d’échecs externe
- Code clair, commenté et structuré

---

## Fonctionnalités attendues

### 1️⃣ Échiquier
- Échiquier 8×8 généré en JavaScript
- Alternance de couleurs
- Chaque case est cliquable

### 2️⃣ Pièces
- Certaines pièces sont placées au départ
- Chaque pièce appartient à un joueur (blanc ou noir)

### 3️⃣ Sélection
- Cliquer sur une pièce la sélectionne
- Les coups possibles sont affichés visuellement

### 4️⃣ Calcul des coups
Vous devez calculer les coups possibles **selon le type de la pièce**. 

Dans la version de base, **on ne joue que les pièces blanches** (l'alternance des tours est un bonus). La capture est également traitée séparément (bonus).

#### Pièces à implémenter (Mouvements standards)
- **Cavalier ♞** : Se déplace en "L" (2 cases dans une direction, puis 1 case perpendiculairement). Il peut sauter par-dessus les autres pièces.
- **Tour ♜** : Se déplace horizontalement ou verticalement d'autant de cases qu'elle veut. Elle est bloquée par les autres pièces.
- **Fou ♝** : Se déplace en diagonale d'autant de cases qu'il veut. Il est bloqué par les autres pièces.
- **Pion ♟** : Avance d'une case vers l'avant (ou deux au départ).
- **Roi ♚** : Se déplace d'une case dans toutes les directions.
- **Reine ♛** : Combine les mouvements de la Tour et du Fou.

#### Règles de mouvement de base
- Une pièce ne peut pas traverser une autre pièce (sauf le cavalier).
- Une pièce ne peut pas s'arrêter sur une case occupée par une pièce de son propre camp.

#### Bonus (Expert)
- **Captures** : Permettre de prendre une pièce ennemie (la pièce disparaît et on prend sa place). Indiquer visuellement la capture (classe `.capture`).
- **Alternance des tours** : Ne permettre de jouer que la couleur dont c'est le tour (`white`, puis `black`, etc.).
- **Prise en passant** : Règle spéciale pour les pions.
- **Roque** : Déplacement spécial impliquant le Roi et la Tour.
- **Échec et Mat** : Détecter quand la partie est finie.

---

### 5️⃣ Déplacement
- Cliquer sur une case valide (mise en évidence) déplace la pièce.
- Le plateau (structure de données) est mis à jour.
- Le DOM est rafraîchi.
- Les coups précédents sont effacés de l'affichage.

---

### 6️⃣ Historique
- Chaque coup est ajouté à un journal.
- Format lisible (ex : `Blanc : Cavalier b1 → c3`).
- Le journal doit rester visible pendant toute la partie.

---

## Guide pour bien démarrer

Dans le fichier `app.js`, vous trouverez une structure prête à l'emploi. 

1. **Structure de données** : Le plateau est un tableau 2D (`board`). Chaque case contient soit `null`, soit un objet pièce : `{ type: 'R', color: 'white' }`. Les types sont 'P', 'R', 'N', 'B', 'Q', 'K'.
2. **Exemple fourni** : La logique pour le **Cavalier** et la **Tour** est partiellement implémentée. Analysez comment elles vérifient les limites de l'échiquier. Notez la différence entre une pièce qui "saute" (Cavalier) et une qui "glisse" (Tour).
3. **Comment continuer** : 
   - Implémentez les mouvements manquants (Fou, Pion, Reine, Roi).
   - Inspirez-vous de la Tour pour le Fou et la Reine.
   - Attention pour le Pion : il ne se déplace que dans un sens !
4. **Les bonus** : Une fois les déplacements de base fonctionnels, attaquez-vous à la gestion des captures et à l'alternance des tours (`currentPlayer`).

---

## Règles de développement
- Le plateau en mémoire (`board`) est la **source de vérité**.
- Le DOM ne doit jamais contenir de logique métier (pas de coordonnées stockées dans les classes CSS par exemple).
- Un seul gestionnaire d’événements pour l’échiquier (délégation d'événements).
- Le code doit être clair et commenté.

---

## Livrables
- `index.html`
- `style.css`
- `app.js`
- Une capture d’écran de l’application avec des coups possibles affichés.

---

## Critères d’évaluation
- Algorithmes de calcul des coups (Exactitude).
- Propreté du code (DRY, lisibilité).
- Qualité de l'interface utilisateur.
- Capacité à expliquer vos choix techniques.

---

## Bonus (facultatif)
- Implémentation complète de toutes les pièces.
- Gestion du tour par tour et des captures.
- Prise en passant, roques.
- Détection de l'échec ... et du mat.

Bon courage ♟️
