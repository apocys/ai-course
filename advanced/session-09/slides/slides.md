## Parcours d’apprentissage

- [Deux stratégies de mémoire](#two-memories)
- [Interférence et correction DeltaNet](#delta)
- [Portes et blocs : retenir sélectivement, calculer efficacement](#gates-chunks)
- [MLA et MoE résolvent des goulots différents](#mla-moe)
- [Chemins en profondeur et décision d’architecture](#depth)

## Deux stratégies de mémoire

L’attention softmax exacte ressemble à une archive vidéo : chaque jeton antérieur conserve un enregistrement clé-valeur. Un état récurrent d’attention linéaire ressemble à un compte rendu : de nombreux événements partagent une matrice résumée `S` de taille fixe. Les enregistrements exacts grandissent avec les jetons et préservent un accès direct. L’état fixe ne grandit pas, mais plusieurs associations doivent partager la même grille limitée.

L’attention linéaire écrit une association par produit externe, par exemple `S ← S + φ(k)vᵀ`, puis lit avec `φ(q)ᵀS`. Les dimensions de S dépendent de la largeur de représentation, pas de la longueur de l’historique. Taille fixe **ne signifie pas une mémoire parfaite et illimitée** : la compression échange la croissance du stockage contre de l’interférence et une perte possible d’information.

## Interférence et correction DeltaNet

**Analogie du tableau blanc :** une mémoire additive écrit chaque réponse dans une grille limitée. Des clés proches écrivent dans des zones qui se chevauchent ; les lectures suivantes récupèrent alors des mélanges. DeltaNet lit d’abord ce que l’état renvoie : `v_old=kᵀS`, calcule l’erreur `e=v−v_old`, puis écrit seulement la correction : `S ← S + βkeᵀ`.

Si la mémoire renvoie déjà la bonne valeur, l’erreur vaut zéro. Si la réponse passe de `[2,3]` à `[5,1]`, la mise à jour écrit `[3,−2]` au lieu d’ajouter aveuglément `[5,1]`. L’état joue le rôle de poids rapides : des nombres temporaires mis à jour pendant cette séquence, distincts des paramètres appris pendant l’entraînement.

## Portes et blocs : retenir sélectivement, calculer efficacement

Une porte apprise contrôle la conservation et l’écriture. Une décroissance simple `S ← αS` laisse diminuer l’influence ancienne ; une mise à jour delta à porte corrige ensuite l’association pertinente. Une décroissance par canal peut conserver longtemps le sujet dans une coordonnée et renouveler rapidement la syntaxe locale dans une autre. Cette souplesse ne crée pas une capacité gratuite : elle décide comment dépenser une capacité limitée.

Les mises à jour récurrentes sont naturellement séquentielles. Le découpage en blocs regroupe, par exemple, 64 jetons en grands calculs matriciels pendant le préremplissage, puis transmet l’état final au bloc suivant. Une structure triangulaire causale empêche le jeton 12 d’utiliser le jeton 13. Les blocs réorganisent le calcul ; ils n’affaiblissent ni la causalité ni la différence entre mémoire approximative et récupération exacte.

## MLA et MoE résolvent des goulots différents

**MLA** compresse les enregistrements d’attention de chaque jeton dans un latent appris plus petit, puis reconstruit les formes propres aux têtes lorsque nécessaire. C’est un dossier compressé par jeton : plus petit que plusieurs copies déployées, mais le nombre de dossiers augmente encore avec les jetons. MLA n’est donc pas un état récurrent unique et fixe pour tout le passé.

Le **mélange d’experts (MoE)** traite la capacité feed-forward par jeton. Un routeur calcule les scores des experts, choisit un petit top-k, exécute seulement ces spécialistes et mélange leurs sorties. L’analogie de l’hôpital aide : l’accueil oriente chaque patient vers quelques spécialistes. Mais un routeur peut surcharger un expert, et le déplacement des jetons entre appareils peut dominer le temps d’exécution. Paramètres totaux, paramètres actifs et communication sont trois mesures distinctes.

## Chemins en profondeur et décision d’architecture

Les connexions résiduelles conservent un brouillon continu : `x_next=x+F(x)`. Dans une pile très profonde, certaines caractéristiques anciennes peuvent devenir difficiles à retrouver dans le flux accumulé. Attention Residuals (AttnRes) traite les sorties de couches antérieures comme des enregistrements et apprend une récupération pondérée sur la profondeur. Cet accès sélectif coûte toutefois mémoire et communication ; des variantes par blocs ne conservent que des points de contrôle plus grossiers.

Aucun composant ne gagne partout. Le choix dépend de l’échec et du budget matériel : les enregistrements exacts favorisent l’accès précis aux jetons ; la mémoire récurrente borne l’état ; MLA réduit les octets par jeton en cache ; MoE ajoute une capacité conditionnelle de spécialistes ; AttnRes modifie l’accès en profondeur. Un schéma utile nomme ce que chaque mécanisme stocke, comment son état change d’échelle et quelles preuves soutiennent l’avantage annoncé.

## Séquence de diapositives

**01**

### Deux stratégies de mémoire

L’attention softmax exacte ressemble à une archive vidéo : chaque jeton antérieur conserve un enregistrement clé-valeur. Un état récurrent d’attention linéaire ressemble à un compte rendu : de nombreux événements partagent une matrice résumée S de taille fixe. Les enregistrements exacts grandissent avec les jetons et préservent un accès direct. L’état fixe ne grandit pas, mais plusieurs associations doivent partager

**02**

### Interférence et correction DeltaNet

Analogie du tableau blanc : une mémoire additive écrit chaque réponse dans une grille limitée. Des clés proches écrivent dans des zones qui se chevauchent ; les lectures suivantes récupèrent alors des mélanges. DeltaNet lit d’abord ce que l’état renvoie : v_old=kᵀS , calcule l’erreur e=v−v_old , puis écrit seulement la correction : S ← S + βkeᵀ . Si la mémoire renvoie déjà la bonne valeur, l’erreur vaut zéro. Si la r

**03**

### Portes et blocs : retenir sélectivement, calculer efficacement

Une porte apprise contrôle la conservation et l’écriture. Une décroissance simple S ← αS laisse diminuer l’influence ancienne ; une mise à jour delta à porte corrige ensuite l’association pertinente. Une décroissance par canal peut conserver longtemps le sujet dans une coordonnée et renouveler rapidement la syntaxe locale dans une autre. Cette souplesse ne crée pas une capacité gratuite : elle décide comment dépenser

**04**

### MLA et MoE résolvent des goulots différents

MLA compresse les enregistrements d’attention de chaque jeton dans un latent appris plus petit, puis reconstruit les formes propres aux têtes lorsque nécessaire. C’est un dossier compressé par jeton : plus petit que plusieurs copies déployées, mais le nombre de dossiers augmente encore avec les jetons. MLA n’est donc pas un état récurrent unique et fixe pour tout le passé. Le mélange d’experts (MoE) traite la capacit

**05**

### Chemins en profondeur et décision d’architecture

Les connexions résiduelles conservent un brouillon continu : x_next=x+F(x) . Dans une pile très profonde, certaines caractéristiques anciennes peuvent devenir difficiles à retrouver dans le flux accumulé. Attention Residuals (AttnRes) traite les sorties de couches antérieures comme des enregistrements et apprend une récupération pondérée sur la profondeur. Cet accès sélectif coûte toutefois mémoire et communication ;

## Vérifications rapides

**1. Pourquoi deux souvenirs peuvent-ils interférer dans un état de taille fixe ?**

### Réponse et raisonnement

Leurs clés ne sont pas parfaitement séparées ; leurs écritures par produit extérieur se chevauchent dans la même matrice limitée. Une requête ultérieure peut récupérer un mélange.

**2. Qu’écrit la règle delta ?**

### Réponse et raisonnement

Elle écrit la différence entre la valeur souhaitée et la valeur actuellement récupérée pour cette clé. Si la valeur est déjà correcte, la mise à jour vaut zéro.

## Limites probantes et sources primaires

Les mécanismes établis renvoient à des rapports primaires. Les détails d’implémentation et de performance dépendent de la version et du matériel. Le document pédagogique fourni est une source curriculaire, pas une autorité pour des spécifications produit non vérifiées.

- [Parallelizing Linear Transformers with the Delta Rule](https://arxiv.org/abs/2406.06484)
- [Rapport technique DeepSeek-V2](https://arxiv.org/abs/2405.04434)
- [Sparsely-Gated Mixture-of-Experts](https://arxiv.org/abs/1701.06538)
- [Rapport technique Attention Residuals](https://arxiv.org/abs/2603.15031)
