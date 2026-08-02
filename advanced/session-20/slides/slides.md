---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Flux résiduels et attention sur la profondeur

Comprendre dilution résiduelle, récupération d’états antérieurs et compromis de checkpoints de profondeur.

---

# Objectifs

- Tracer un flux résiduel.
- Calculer un mélange sur la profondeur.
- Évaluer le coût de stockage.

---

# Carte causale

1. Connexion résiduelle → 2. Dilution → 3. États de profondeur → 4. Scores sur la profondeur → 5. Blocage → 6. Ce que cela ne prouve pas

---

# 1. Connexion résiduelle

Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

## `x_{l+1}=x_l+F_l(x_l)`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

---

# 2. Dilution

Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

---

# 3. États de profondeur

Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

---

# 4. Scores sur la profondeur

Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

---

# 5. Blocage

Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

---

# 6. Ce que cela ne prouve pas

Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.

---

# Exemple calculé

Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.

---

# Laboratoire causal

/interactives/curriculum/moe-attnres.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

---

# Synthèse

- 1. Connexion résiduelle
- 2. Dilution
- 3. États de profondeur
- 4. Scores sur la profondeur
- 5. Blocage
- 6. Ce que cela ne prouve pas

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
