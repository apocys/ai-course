## Parcours d’apprentissage

- [Le problème : retrouver le bon élément antérieur](#problem)
- [Trois vues apprises : requête, clé et valeur](#projections)
- [Trace résolue : scores → poids → mélange des valeurs](#numeric-trace)
- [Têtes multiples et masque causal](#heads-mask)
- [De l’arithmétique de l’attention au coût d’exécution](#runtime)

## Le problème : retrouver le bon élément antérieur

Utilisons une même phrase : **Maya a ouvert le livre rouge parce qu’elle en avait besoin.** Au niveau du pronom « en », le modèle doit retrouver l’information associée au *livre*, pas seulement le mot le plus proche ni tous les jetons avec le même poids.

**Analogie :** une bibliothécaire reçoit une demande, la compare aux étiquettes du catalogue et renvoie le contenu associé aux meilleures correspondances. L’analogie ne fonctionne que si l’on sépare la demande, l’adresse et le contenu retourné.

## Trois vues apprises : requête, clé et valeur

Chaque jeton possède un vecteur caché `x`. Trois matrices apprises produisent trois projections : `Q = xWQ`, `K = xWK` et `V = xWV`. La **requête** décrit ce que cherche la position courante. La **clé** annonce ce qu’une position antérieure peut faire correspondre. La **valeur** transporte l’information retournée lorsque cette position reçoit un poids.

WQ, WK et WV sont des paramètres appris, pas des étiquettes écrites à la main. « La requête demande, la clé annonce, la valeur répond » est un moyen mnémotechnique, pas une promesse qu’une coordonnée possède un sens humain simple.

## Trace résolue : scores → poids → mélange des valeurs

Utilisons une tête à deux dimensions. La requête au niveau de « en » vaut `q=[1,1]`. Les clés sont Maya `[0,1]`, ouvert `[0.5,0.5]`, livre `[1,1]` et elle `[0,0.8]`. Le score de produit scalaire mis à l’échelle vaut `(q·k)/√d_head` ; ici `√d_head=√2≈1,414`.

Les scores valent environ `[0,707 ; 0,707 ; 1,414 ; 0,566]`. Le softmax les transforme en poids positifs dont la somme vaut un : environ `[0,204 ; 0,204 ; 0,414 ; 0,177]`. Les valeurs Maya `[1,0]`, ouvert `[0,0.5]`, livre `[0,1]` et elle `[0.8,0]` sont combinées par moyenne pondérée. La sortie vaut environ `[0,346 ; 0,516]` : une information forte sur le livre-objet, avec un contexte plus faible sur la personne et l’action.

Le modèle ne choisit pas une ligne unique de base de données. L’attention produit un mélange pondéré. Cette souplesse a une limite : un poids élevé n’est pas à lui seul une explication causale complète.

## Têtes multiples et masque causal

Un seul espace de correspondance peut être insuffisant. L’attention multi-têtes exécute plusieurs systèmes Q/K/V appris en parallèle. Une tête peut devenir utile pour les références, une autre pour la syntaxe locale, une autre pour la continuité du sujet ; ces rôles humains restent illustratifs, jamais garantis. Les sorties sont concaténées puis mélangées par une projection de sortie : `MultiHead(x)=Concat(head₁,…,head_h)Wout`.

La prédiction décodeur-seul exige aussi un **masque causal**. Avant le softmax, les positions futures reçoivent un score proche de moins l’infini, donc un poids nul. La position qui prédit *livre* peut consulter son préfixe, jamais la réponse située à droite. Le masque est une condition de correction, pas une astuce de vitesse.

## De l’arithmétique de l’attention au coût d’exécution

Le **préremplissage** traite le prompt connu et construit des clés et valeurs réutilisables. Le **décodage** produit ensuite un jeton à la fois. Un cache KV conserve les vecteurs clé et valeur antérieurs pour éviter de les recalculer. À chaque nouveau jeton, le modèle écrit un nouvel enregistrement clé-valeur, mais peut devoir relire tout le cache précédent.

**Analogie :** le préremplissage lit et indexe un dossier ; le décodage répond à une question de suivi à la fois. L’index évite de relire toutes les pages, mais l’étagère de fiches continue de grandir avec la conversation. Cela mène à A9 : peut-on conserver une mémoire utile sans garder une fiche complète par jeton ?

## Séquence de diapositives

**01**

### Le problème : retrouver le bon élément antérieur

Utilisons une même phrase : Maya a ouvert le livre rouge parce qu’elle en avait besoin. Au niveau du pronom « en », le modèle doit retrouver l’information associée au livre , pas seulement le mot le plus proche ni tous les jetons avec le même poids. Analogie : une bibliothécaire reçoit une demande, la compare aux étiquettes du catalogue et renvoie le contenu associé aux meilleures correspondances. L’analogie ne fonct

**02**

### Trois vues apprises : requête, clé et valeur

Chaque jeton possède un vecteur caché x . Trois matrices apprises produisent trois projections : Q = xWQ , K = xWK et V = xWV . La requête décrit ce que cherche la position courante. La clé annonce ce qu’une position antérieure peut faire correspondre. La valeur transporte l’information retournée lorsque cette position reçoit un poids. WQ, WK et WV sont des paramètres appris, pas des étiquettes écrites à la main. « L

**03**

### Trace résolue : scores → poids → mélange des valeurs

Utilisons une tête à deux dimensions. La requête au niveau de « en » vaut q=[1,1] . Les clés sont Maya [0,1] , ouvert [0.5,0.5] , livre [1,1] et elle [0,0.8] . Le score de produit scalaire mis à l’échelle vaut (q·k)/√d_head ; ici √d_head=√2≈1,414 . Les scores valent environ [0,707 ; 0,707 ; 1,414 ; 0,566] . Le softmax les transforme en poids positifs dont la somme vaut un : environ [0,204 ; 0,204 ; 0,414 ; 0,177] . L

**04**

### Têtes multiples et masque causal

Un seul espace de correspondance peut être insuffisant. L’attention multi-têtes exécute plusieurs systèmes Q/K/V appris en parallèle. Une tête peut devenir utile pour les références, une autre pour la syntaxe locale, une autre pour la continuité du sujet ; ces rôles humains restent illustratifs, jamais garantis. Les sorties sont concaténées puis mélangées par une projection de sortie : MultiHead(x)=Concat(head₁,…,hea

**05**

### De l’arithmétique de l’attention au coût d’exécution

Le préremplissage traite le prompt connu et construit des clés et valeurs réutilisables. Le décodage produit ensuite un jeton à la fois. Un cache KV conserve les vecteurs clé et valeur antérieurs pour éviter de les recalculer. À chaque nouveau jeton, le modèle écrit un nouvel enregistrement clé-valeur, mais peut devoir relire tout le cache précédent. Analogie : le préremplissage lit et indexe un dossier ; le décodage

## Vérifications rapides

**1. Pourquoi les identifiants de jetons ne servent-ils pas directement de vecteurs de requête ?**

### Réponse et raisonnement

Les identifiants sont des étiquettes arbitraires. Les projections apprises agissent sur des vecteurs cachés afin d’utiliser des coordonnées apprises ; deux numéros voisins n’ont pas forcément des sens voisins.

**2. Pourquoi diviser le produit scalaire par √d_head ?**

### Réponse et raisonnement

Quand la largeur d’une tête augmente, les produits scalaires non corrigés tendent à grandir. La mise à l’échelle évite que le softmax devienne artificiellement très tranché uniquement à cause du nombre de coordonnées.

## Limites probantes et sources primaires

Les mécanismes établis renvoient à des rapports primaires. Les détails d’implémentation et de performance dépendent de la version et du matériel. Le document pédagogique fourni est une source curriculaire, pas une autorité pour des spécifications produit non vérifiées.

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
