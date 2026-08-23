# Kimi K3 step-by-step course — bilingual continuation from Chapter 8



> English explanations are followed immediately by French explanations. Exact product specifications remain subject to primary-source verification.



# Chapter 8 — Linear attention and fixed-size matrix memory

## Chapitre 8 — Attention linéaire et mémoire matricielle de taille fixe



## 8.0 Matrix foundations from zero

### 8.0 Les matrices depuis le début

**Goal / But — EN:** Goal: understand the small pieces of mathematics used from this chapter onward. A scalar is one number, such as 3. A vector is an ordered list, such as [2, 5]. A matrix is a rectangular grid of numbers. Its shape is written rows × columns.

**FR :** But : comprendre les petits outils mathématiques utilisés à partir de ce chapitre. Un scalaire est un seul nombre, par exemple 3. Un vecteur est une liste ordonnée, par exemple [2, 5]. Une matrice est une grille rectangulaire de nombres. Sa forme s’écrit lignes × colonnes.

**Intuition — EN:** Think of a vector as one student’s report card and a matrix as the whole class register. Rows can represent students; columns can represent subjects.

**FR :** Imagine un vecteur comme le bulletin d’un élève et une matrice comme le registre de toute la classe. Les lignes peuvent représenter les élèves et les colonnes les matières.

**Step-by-step / Étape par étape**

- EN: A = [[1, 2, 3], [4, 5, 6]] has 2 rows and 3 columns, so its shape is 2 × 3.

  - FR: A = [[1, 2, 3], [4, 5, 6]] possède 2 lignes et 3 colonnes : sa forme est donc 2 × 3.

- EN: The transpose swaps rows and columns: transpose([2, 5]) turns a row into a column.

  - FR: La transposée échange lignes et colonnes : transposer [2, 5] transforme une ligne en colonne.

- EN: A dot product multiplies matching entries and adds them: [2, 3] · [4, 5] = 2×4 + 3×5 = 23.

  - FR: Un produit scalaire multiplie les éléments correspondants puis les additionne : [2, 3] · [4, 5] = 2×4 + 3×5 = 23.

- EN: An outer product makes a grid: column [2, 3] × row [4, 5] = [[8, 10], [12, 15]].

  - FR: Un produit extérieur fabrique une grille : colonne [2, 3] × ligne [4, 5] = [[8, 10], [12, 15]].

- EN: Matrix multiplication is repeated dot products. Shapes must connect: (2 × 3)(3 × 4) gives (2 × 4).

  - FR: La multiplication matricielle répète des produits scalaires. Les formes doivent s’emboîter : (2 × 3)(3 × 4) donne (2 × 4).

**Worked example — EN:** Worked example: x = [2, 1] and W = [[3, 0], [4, 5]]. Then xW = [2×3 + 1×4, 2×0 + 1×5] = [10, 5]. The matrix mixed the two input coordinates into two new coordinates.

**Exemple détaillé — FR:** Exemple détaillé : x = [2, 1] et W = [[3, 0], [4, 5]]. Alors xW = [2×3 + 1×4, 2×0 + 1×5] = [10, 5]. La matrice a mélangé les deux coordonnées d’entrée pour produire deux nouvelles coordonnées.

**Why it matters — EN:** These operations are the grammar of neural networks. We will always state what a matrix stores and check its shape.

**Pourquoi c’est important — FR:** Ces opérations sont la grammaire des réseaux neuronaux. Nous préciserons toujours ce que stocke une matrice et vérifierons sa forme.

**Quick check — EN:** Quick check: What is the shape of a grid with 4 rows and 7 columns? Answer: 4 × 7.

**Vérification rapide — FR:** Vérification rapide : quelle est la forme d’une grille de 4 lignes et 7 colonnes ? Réponse : 4 × 7.



## 8.1 From a growing notebook to a fixed-size summary

### 8.1 D’un carnet qui grandit à un résumé de taille fixe

**Goal / But — EN:** Goal: see why ordinary attention becomes expensive. Exact causal attention keeps a key and value for every earlier token. During generation, the key-value cache therefore grows with the conversation.

**FR :** But : comprendre pourquoi l’attention ordinaire devient coûteuse. L’attention causale exacte conserve une clé et une valeur pour chaque jeton précédent. Pendant la génération, le cache clés-valeurs grandit donc avec la conversation.

**Intuition — EN:** Exact attention is like keeping every receipt. Linear attention tries to maintain one running accounting table instead.

**FR :** L’attention exacte ressemble à la conservation de chaque ticket de caisse. L’attention linéaire essaie plutôt de maintenir un seul tableau comptable mis à jour.

**Step-by-step / Étape par étape**

- EN: Transform each key k with a feature map φ(k). A feature map simply changes coordinates before comparison.

  - FR: Transformer chaque clé k avec une fonction de caractéristiques φ(k). Cette fonction change simplement les coordonnées avant la comparaison.

- EN: Write the key-value association into a state matrix S using an outer product: S ← S + φ(k) vᵀ.

  - FR: Écrire l’association clé-valeur dans une matrice d’état S avec un produit extérieur : S ← S + φ(k) vᵀ.

- EN: Read with a query q: output ≈ φ(q)ᵀS. A normalization term may also be used.

  - FR: Lire avec une requête q : sortie ≈ φ(q)ᵀS. Un terme de normalisation peut aussi être utilisé.

- EN: The dimensions of S depend on representation width, not on the number of tokens.

  - FR: Les dimensions de S dépendent de la largeur de représentation, pas du nombre de jetons.

**Worked example — EN:** Worked example: start with S = [[0,0],[0,0]]. Let k = [1,0] and v = [3,4]. The outer product is [[3,4],[0,0]], so the new S is [[3,4],[0,0]]. Query q = [1,0] reads qᵀS = [3,4]. Query [0,1] reads [0,0].

**Exemple détaillé — FR:** Exemple détaillé : partons de S = [[0,0],[0,0]]. Soit k = [1,0] et v = [3,4]. Le produit extérieur vaut [[3,4],[0,0]], donc le nouvel état S vaut [[3,4],[0,0]]. La requête q = [1,0] lit qᵀS = [3,4]. La requête [0,1] lit [0,0].

**Why it matters — EN:** The memory remains the same size even after many tokens. This can reduce memory growth and make recurrent decoding efficient.

**Pourquoi c’est important — FR:** La mémoire garde la même taille même après de nombreux jetons. Cela peut réduire la croissance de la mémoire et rendre le décodage récurrent efficace.

**Quick check — EN:** Quick check: Does fixed-size memory mean unlimited perfect memory? Answer: No. Many associations must share the same limited grid.

**Vérification rapide — FR:** Vérification rapide : une mémoire de taille fixe signifie-t-elle une mémoire parfaite et illimitée ? Réponse : non. De nombreuses associations doivent partager la même grille limitée.



## 8.2 Interference

### 8.2 Interférence

**Goal / But — EN:** Goal: understand the main weakness of simple additive memory. If two keys point in similar directions, their writes overlap inside S. A later query may retrieve a mixture.

**FR :** But : comprendre la faiblesse principale d’une mémoire additive simple. Si deux clés pointent dans des directions proches, leurs écritures se chevauchent dans S. Une requête ultérieure peut récupérer un mélange.

**Intuition — EN:** Imagine writing several answers in the same small square of a whiteboard. The ink overlaps.

**FR :** Imagine plusieurs réponses écrites dans la même petite case d’un tableau blanc. L’encre se superpose.

**Step-by-step / Étape par étape**

- EN: Write k₁ = [1,0], v₁ = [1,0].

  - FR: Écrire k₁ = [1,0], v₁ = [1,0].

- EN: Write k₂ = [1,1], v₂ = [0,1].

  - FR: Écrire k₂ = [1,1], v₂ = [0,1].

- EN: The state becomes [[1,1],[0,1]].

  - FR: L’état devient [[1,1],[0,1]].

- EN: Reading with q = [1,0] returns [1,1], not the original [1,0]. The second write leaked into the first read.

  - FR: Lire avec q = [1,0] renvoie [1,1], et non la valeur originale [1,0]. La deuxième écriture a contaminé la première lecture.

**Worked example — EN:** This toy example shows cross-talk. Real models use learned projections, gates, normalization and correction rules, but finite memory still creates trade-offs.

**Exemple détaillé — FR:** Ce petit exemple montre la diaphonie. Les vrais modèles utilisent des projections apprises, des portes, une normalisation et des règles de correction, mais une mémoire finie impose toujours des compromis.

**Why it matters — EN:** We need a write rule that can correct what a key currently remembers instead of only adding forever.

**Pourquoi c’est important — FR:** Nous avons besoin d’une règle d’écriture capable de corriger ce qu’une clé mémorise déjà, au lieu d’additionner sans fin.

**Quick check — EN:** Quick check: Why can two memories interfere? Answer: Their key directions are not perfectly separate, so their matrix writes overlap.

**Vérification rapide — FR:** Vérification rapide : pourquoi deux souvenirs peuvent-ils interférer ? Réponse : leurs directions de clé ne sont pas parfaitement séparées ; leurs écritures matricielles se chevauchent.



# Chapter 9 — DeltaNet: correct the memory

## Chapitre 9 — DeltaNet : corriger la mémoire



## 9.1 The delta rule

### 9.1 La règle delta

**Goal / But — EN:** Goal: replace blind addition with error correction. Before writing the desired value v, the model asks what the current memory returns for key k. It writes only the difference.

**FR :** But : remplacer l’addition aveugle par une correction d’erreur. Avant d’écrire la valeur souhaitée v, le modèle demande ce que la mémoire actuelle renvoie pour la clé k. Il n’écrit que la différence.

**Intuition — EN:** A teacher does not rewrite an entire answer when only one line is wrong; the teacher marks the difference to correct.

**FR :** Un professeur ne réécrit pas toute une réponse lorsqu’une seule ligne est fausse ; il indique la différence à corriger.

**Step-by-step / Étape par étape**

- EN: Read old value: v_old = kᵀS.

  - FR: Lire l’ancienne valeur : v_old = kᵀS.

- EN: Compute error: e = v − v_old.

  - FR: Calculer l’erreur : e = v − v_old.

- EN: Choose write strength β between 0 and 1.

  - FR: Choisir une force d’écriture β entre 0 et 1.

- EN: Update: S ← S + β k eᵀ.

  - FR: Mettre à jour : S ← S + β k eᵀ.

**Worked example — EN:** Worked example: S is zero, k=[1,0], desired v=[2,3], β=1. Old value=[0,0], error=[2,3], so S becomes [[2,3],[0,0]]. Now change the desired value to [5,1]. Old value=[2,3], error=[3,−2], and the update changes the first row to [5,1] rather than adding the whole new value.

**Exemple détaillé — FR:** Exemple détaillé : S est nulle, k=[1,0], valeur souhaitée v=[2,3], β=1. L’ancienne valeur=[0,0], l’erreur=[2,3], donc S devient [[2,3],[0,0]]. Changeons ensuite la valeur souhaitée en [5,1]. L’ancienne valeur=[2,3], l’erreur=[3,−2], et la mise à jour transforme la première ligne en [5,1] au lieu d’ajouter toute la nouvelle valeur.

**Why it matters — EN:** DeltaNet treats S as fast weights: temporary numbers that change while reading the current sequence. They differ from ordinary model parameters, which are learned during training and then reused.

**Pourquoi c’est important — FR:** DeltaNet traite S comme des poids rapides : des nombres temporaires qui changent pendant la lecture de la séquence actuelle. Ils diffèrent des paramètres ordinaires du modèle, appris pendant l’entraînement puis réutilisés.

**Quick check — EN:** Quick check: If memory already returns the desired value, what is the error? Answer: zero, so no correction is needed.

**Vérification rapide — FR:** Vérification rapide : si la mémoire renvoie déjà la valeur souhaitée, quelle est l’erreur ? Réponse : zéro ; aucune correction n’est nécessaire.



## 9.2 Orientation and shapes

### 9.2 Orientation et formes

**Goal / But — EN:** Goal: avoid confusion about transposes. In this course S is a key-by-value matrix. A column key k has shape dₖ × 1, a value row has shape 1 × dᵥ, and k vᵀ has shape dₖ × dᵥ.

**FR :** But : éviter la confusion sur les transposées. Dans ce cours, S est une matrice clé-par-valeur. Une clé colonne k a la forme dₖ × 1, une valeur ligne a la forme 1 × dᵥ, et k vᵀ a la forme dₖ × dᵥ.

**Intuition — EN:** Shapes are like connector sizes. If connectors do not fit, the multiplication is not defined.

**FR :** Les formes ressemblent à des tailles de connecteurs. Si les connecteurs ne s’emboîtent pas, la multiplication n’est pas définie.

**Step-by-step / Étape par étape**

- EN: Write: (dₖ×1)(1×dᵥ) → dₖ×dᵥ.

  - FR: Écriture : (dₖ×1)(1×dᵥ) → dₖ×dᵥ.

- EN: Read: (1×dₖ)(dₖ×dᵥ) → 1×dᵥ.

  - FR: Lecture : (1×dₖ)(dₖ×dᵥ) → 1×dᵥ.

- EN: Some papers transpose every object and use a value-by-key convention. The mechanism can still be equivalent.

  - FR: Certains articles transposent tous les objets et utilisent une convention valeur-par-clé. Le mécanisme peut rester équivalent.

**Worked example — EN:** Worked shape example: dₖ=2 and dᵥ=3. Then S has shape 2×3. A 1×2 query multiplied by S produces a 1×3 value.

**Exemple détaillé — FR:** Exemple de formes : dₖ=2 et dᵥ=3. Alors S a la forme 2×3. Une requête 1×2 multipliée par S produit une valeur 1×3.

**Why it matters — EN:** Shape checking lets you read unfamiliar equations safely without memorizing every symbol.

**Pourquoi c’est important — FR:** La vérification des formes permet de lire des équations inconnues sans mémoriser chaque symbole.

**Quick check — EN:** Quick check: What shape results from (1×4)(4×6)? Answer: 1×6.

**Vérification rapide — FR:** Vérification rapide : quelle forme résulte de (1×4)(4×6) ? Réponse : 1×6.



# Chapter 10 — Chunking and parallel prefill

## Chapitre 10 — Découpage en blocs et préremplissage parallèle



## 10.1 Why chunks are needed

### 10.1 Pourquoi utiliser des blocs

**Goal / But — EN:** Goal: combine a recurrent memory rule with fast GPU work. Processing one token after another is easy to describe but fails to use all parallel arithmetic units efficiently during prompt reading, called prefill.

**FR :** But : combiner une règle de mémoire récurrente avec le calcul rapide d’un GPU. Traiter les jetons un par un est simple à décrire, mais utilise mal les nombreuses unités de calcul parallèles pendant la lecture du prompt, appelée préremplissage.

**Intuition — EN:** Instead of carrying groceries one item at a time, place many items in a box and move the box.

**FR :** Au lieu de transporter les courses article par article, place plusieurs articles dans une caisse et déplace la caisse.

**Step-by-step / Étape par étape**

- EN: Split N tokens into chunks, perhaps 64 or 128 tokens in an implementation.

  - FR: Découper N jetons en blocs, par exemple 64 ou 128 dans une implémentation.

- EN: Within a chunk, arrange many reads and updates as large matrix operations.

  - FR: À l’intérieur d’un bloc, organiser de nombreuses lectures et mises à jour sous forme de grandes opérations matricielles.

- EN: Carry the final state S from one chunk to the next.

  - FR: Transmettre l’état final S d’un bloc au suivant.

- EN: Preserve causal order: token t must not use future tokens.

  - FR: Préserver l’ordre causal : le jeton t ne doit pas utiliser les jetons futurs.

**Worked example — EN:** Worked example: 12 tokens split into chunks of 4 gives chunks 1–4, 5–8 and 9–12. The second chunk receives the state summarizing tokens 1–4. Its four tokens can perform much of their arithmetic together, then produce a state for the third chunk.

**Exemple détaillé — FR:** Exemple détaillé : 12 jetons divisés en blocs de 4 donnent les blocs 1–4, 5–8 et 9–12. Le deuxième bloc reçoit l’état résumant les jetons 1–4. Ses quatre jetons peuvent effectuer une grande partie de leurs calculs ensemble, puis produire un état pour le troisième bloc.

**Why it matters — EN:** Chunking does not change the learning goal. It reorganizes equivalent or carefully derived operations so hardware can execute them efficiently.

**Pourquoi c’est important — FR:** Le découpage ne change pas l’objectif d’apprentissage. Il réorganise des opérations équivalentes, ou soigneusement dérivées, afin que le matériel les exécute efficacement.

**Quick check — EN:** Quick check: Why not use one enormous chunk automatically? Answer: larger chunks increase temporary work and storage; the best size depends on hardware and kernels.

**Vérification rapide — FR:** Vérification rapide : pourquoi ne pas choisir automatiquement un bloc gigantesque ? Réponse : les grands blocs augmentent le travail et le stockage temporaires ; la meilleure taille dépend du matériel et des noyaux de calcul.



## 10.2 Causal triangular structure

### 10.2 Structure triangulaire causale

**Goal / But — EN:** Goal: understand the lower-triangular mask used inside a chunk. A lower-triangular matrix has zeros above its main diagonal.

**FR :** But : comprendre le masque triangulaire inférieur utilisé dans un bloc. Une matrice triangulaire inférieure contient des zéros au-dessus de sa diagonale principale.

**Intuition — EN:** It is a school rule saying each student may read only earlier lines, never answers written later.

**FR :** C’est une règle scolaire : chaque élève peut lire seulement les lignes précédentes, jamais les réponses écrites plus tard.

**Step-by-step / Étape par étape**

- EN: For four positions, allowed links form [[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]].

  - FR: Pour quatre positions, les liens autorisés forment [[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]].

- EN: Row 3 may use positions 1, 2 and 3.

  - FR: La ligne 3 peut utiliser les positions 1, 2 et 3.

- EN: Row 1 may use only position 1.

  - FR: La ligne 1 peut utiliser uniquement la position 1.

**Worked example — EN:** The triangle protects next-token prediction from cheating during training and prefill.

**Exemple détaillé — FR:** Le triangle empêche la prédiction du prochain jeton de tricher pendant l’entraînement et le préremplissage.

**Why it matters — EN:** Causality is a correctness condition, not merely an optimization detail.

**Pourquoi c’est important — FR:** La causalité est une condition de correction, pas seulement un détail d’optimisation.

**Quick check — EN:** Quick check: In a causal block, may token 2 use token 4? Answer: No.

**Vérification rapide — FR:** Vérification rapide : dans un bloc causal, le jeton 2 peut-il utiliser le jeton 4 ? Réponse : non.



# Chapter 11 — Forgetting: Gated DeltaNet and the Mamba connection

## Chapitre 11 — Oubli : Gated DeltaNet et lien avec Mamba



## 11.1 Why forgetting helps

### 11.1 Pourquoi l’oubli est utile

**Goal / But — EN:** Goal: prevent old information from occupying memory forever. A gate is a learned number, often between 0 and 1, that controls how much information passes.

**FR :** But : empêcher les anciennes informations d’occuper la mémoire pour toujours. Une porte est un nombre appris, souvent compris entre 0 et 1, qui contrôle la quantité d’information transmise.

**Intuition — EN:** A whiteboard is useful because we can partly erase outdated notes before writing new ones.

**FR :** Un tableau blanc est utile parce qu’on peut effacer partiellement les notes dépassées avant d’en écrire de nouvelles.

**Step-by-step / Étape par étape**

- EN: Apply broad decay: S ← αS, where α is near 1 to remember and near 0 to forget strongly.

  - FR: Appliquer une décroissance générale : S ← αS, où α proche de 1 signifie se souvenir et α proche de 0 oublier fortement.

- EN: Apply the targeted delta correction for the current key.

  - FR: Appliquer la correction delta ciblée pour la clé actuelle.

- EN: Use β to control write strength.

  - FR: Utiliser β pour contrôler la force d’écriture.

**Worked example — EN:** Worked example: if S contains 10 and α=0.8, decay leaves 8 before the new write. Repeating 0.8 decay gives 10, 8, 6.4, 5.12… Old influence fades smoothly.

**Exemple détaillé — FR:** Exemple détaillé : si S contient 10 et α=0,8, la décroissance laisse 8 avant la nouvelle écriture. Une décroissance répétée de 0,8 donne 10, 8, 6,4, 5,12… L’influence ancienne diminue progressivement.

**Why it matters — EN:** Forgetting is selective resource management. It can improve effective capacity when old details are no longer useful.

**Pourquoi c’est important — FR:** L’oubli est une gestion sélective des ressources. Il peut améliorer la capacité effective lorsque les anciens détails ne sont plus utiles.

**Quick check — EN:** Quick check: Does α=1 erase memory? Answer: No; it keeps the old state unchanged before the new write.

**Vérification rapide — FR:** Vérification rapide : α=1 efface-t-il la mémoire ? Réponse : non ; il conserve l’ancien état avant la nouvelle écriture.



## 11.2 Connection to Mamba

### 11.2 Lien avec Mamba

**Goal / But — EN:** Goal: place gated recurrent memory in a broader family. Mamba is a selective state-space model: it carries a fixed-size state through sequence time and lets input-dependent controls decide what to retain and inject.

**FR :** But : situer la mémoire récurrente à portes dans une famille plus large. Mamba est un modèle d’espace d’état sélectif : il transporte un état de taille fixe dans le temps et laisse des contrôles dépendant de l’entrée décider quoi conserver et quoi injecter.

**Intuition — EN:** Both systems resemble a running scientific experiment: keep a state, decay or transform it, add new evidence, and produce an output.

**FR :** Les deux systèmes ressemblent à une expérience scientifique continue : conserver un état, le faire décroître ou le transformer, ajouter de nouvelles preuves et produire une sortie.

**Step-by-step / Étape par étape**

- EN: Shared theme: recurrent fixed-size state.

  - FR: Thème commun : état récurrent de taille fixe.

- EN: Shared theme: learned, input-dependent gates.

  - FR: Thème commun : portes apprises dépendant de l’entrée.

- EN: Important difference: Delta-style memory explicitly uses key-value association and correction; Mamba is usually written with state-space equations.

  - FR: Différence importante : la mémoire de type Delta utilise explicitement des associations clé-valeur et des corrections ; Mamba est généralement formulé avec des équations d’espace d’état.

**Worked example — EN:** The connection is conceptual, not an assertion that the two architectures are identical.

**Exemple détaillé — FR:** Le lien est conceptuel ; il ne signifie pas que les deux architectures sont identiques.

**Why it matters — EN:** Recognizing families helps us compare design choices without collapsing distinct mechanisms into one name.

**Pourquoi c’est important — FR:** Reconnaître les familles aide à comparer les choix de conception sans confondre des mécanismes distincts.

**Quick check — EN:** Quick check: What is the shared central idea? Answer: a learned fixed-size state updated as the sequence advances.

**Vérification rapide — FR:** Vérification rapide : quelle est l’idée centrale commune ? Réponse : un état appris de taille fixe, mis à jour à mesure que la séquence avance.



# Chapter 12 — Kimi Delta Attention

## Chapitre 12 — Kimi Delta Attention



## 12.1 Per-channel decay

### 12.1 Décroissance par canal

**Goal / But — EN:** Goal: make forgetting more precise. A channel is one coordinate in a learned representation. One scalar α treats every channel alike; a vector of decay values can treat channels differently.

**FR :** But : rendre l’oubli plus précis. Un canal est une coordonnée d’une représentation apprise. Un seul scalaire α traite tous les canaux de la même façon ; un vecteur de décroissances peut les traiter différemment.

**Intuition — EN:** Instead of one dimmer switch for an entire building, give each room its own dimmer.

**FR :** Au lieu d’un seul variateur pour tout un bâtiment, donne un variateur à chaque pièce.

**Step-by-step / Étape par étape**

- EN: Let decay vector a=[0.9,0.2].

  - FR: Soit le vecteur de décroissance a=[0,9; 0,2].

- EN: If a memory row is [10,10], channel-wise decay gives [9,2].

  - FR: Si une ligne de mémoire vaut [10,10], la décroissance par canal donne [9,2].

- EN: The first channel retains information; the second refreshes quickly.

  - FR: Le premier canal conserve l’information ; le second se renouvelle rapidement.

- EN: The model learns decay controls from data.

  - FR: Le modèle apprend les contrôles de décroissance à partir des données.

**Worked example — EN:** Different channels may specialize in patterns with different useful lifetimes, such as local syntax versus a longer-running topic signal.

**Exemple détaillé — FR:** Différents canaux peuvent se spécialiser dans des motifs ayant des durées utiles différentes, comme la syntaxe locale ou le thème général.

**Why it matters — EN:** Per-channel decay increases flexibility but adds implementation and optimization complexity.

**Pourquoi c’est important — FR:** La décroissance par canal augmente la flexibilité, mais aussi la complexité de l’implémentation et de l’optimisation.

**Quick check — EN:** Quick check: If a channel’s decay is near zero, what happens? Answer: its previous content is mostly forgotten before the new update.

**Vérification rapide — FR:** Vérification rapide : si la décroissance d’un canal est proche de zéro, que se passe-t-il ? Réponse : son ancien contenu est presque entièrement oublié avant la nouvelle mise à jour.



## 12.2 What we can safely claim

### 12.2 Ce que nous pouvons affirmer prudemment

**Goal / But — EN:** Goal: separate mechanism from uncertain product specifications. Kimi Delta Attention, abbreviated KDA, is described as combining delta-style associative updates with finer learned decay and hardware-aware chunkwise computation.

**FR :** But : séparer le mécanisme des spécifications produit incertaines. Kimi Delta Attention, abrégé KDA, est décrit comme combinant des mises à jour associatives de type delta, une décroissance apprise plus fine et un calcul par blocs adapté au matériel.

**Intuition — EN:** Treat architecture descriptions like a map with confidence labels: roads verified by primary sources are solid; rumors are dotted lines.

**FR :** Traite les descriptions d’architecture comme une carte avec des niveaux de confiance : les routes vérifiées par des sources primaires sont pleines ; les rumeurs sont en pointillés.

**Step-by-step / Étape par étape**

- EN: Established foundation: matrix operations, causal prediction, recurrent state, gates and delta correction.

  - FR: Fondation établie : opérations matricielles, prédiction causale, état récurrent, portes et correction delta.

- EN: Source-dependent claim: the exact way a named Kimi model combines these components.

  - FR: Affirmation dépendant de la source : la manière exacte dont un modèle Kimi nommé combine ces composants.

- EN: Unverified details such as exact layer counts, expert counts or benchmark numbers must be checked against an official report or released code.

  - FR: Les détails non vérifiés — nombre exact de couches, d’experts ou résultats de benchmarks — doivent être contrôlés dans un rapport officiel ou du code publié.

**Worked example — EN:** KDA’s educational value is clear even without trusting every product number: it shows how compressed memory can become more selective and correctable.

**Exemple détaillé — FR:** La valeur pédagogique de KDA reste claire sans croire chaque chiffre produit : il montre comment une mémoire compressée peut devenir plus sélective et corrigible.

**Why it matters — EN:** This course will describe the architecture at the level supported by the supplied source and mark uncertain details instead of inventing them.

**Pourquoi c’est important — FR:** Ce cours décrira l’architecture au niveau soutenu par la source fournie et signalera les détails incertains au lieu de les inventer.

**Quick check — EN:** Quick check: Should a reported benchmark be treated like a mathematical identity? Answer: No. It depends on model version, setup, hardware and measurement method.

**Vérification rapide — FR:** Vérification rapide : faut-il traiter un benchmark annoncé comme une identité mathématique ? Réponse : non. Il dépend de la version du modèle, du protocole, du matériel et de la méthode de mesure.



# Chapter 13 — Full records versus compressed memory

## Chapitre 13 — Enregistrements complets contre mémoire compressée



## 13.1 Two memory strategies

### 13.1 Deux stratégies de mémoire

**Goal / But — EN:** Goal: compare exact token records with summaries. Standard key-value caching stores per-token records. Recurrent linear memory compresses many tokens into a fixed-size state.

**FR :** But : comparer les enregistrements exacts aux résumés. Le cache clés-valeurs standard conserve des données par jeton. La mémoire linéaire récurrente compresse de nombreux jetons dans un état de taille fixe.

**Intuition — EN:** A video archive preserves every frame; meeting notes preserve a compact summary. Each is useful for different questions.

**FR :** Une archive vidéo conserve chaque image ; un compte rendu conserve un résumé compact. Chacun répond mieux à certaines questions.

**Step-by-step / Étape par étape**

- EN: Per-token cache: grows with context; preserves more direct access to individual tokens.

  - FR: Cache par jeton : grandit avec le contexte ; préserve un accès plus direct aux jetons individuels.

- EN: Fixed state: does not grow with token count; risks interference and information loss.

  - FR: État fixe : ne grandit pas avec le nombre de jetons ; risque l’interférence et la perte d’information.

- EN: Hybrid designs can use both mechanisms in different layers or roles.

  - FR: Les conceptions hybrides peuvent employer les deux mécanismes dans des couches ou rôles différents.

**Worked example — EN:** For 1,000 tokens, a per-token method keeps 1,000 records per relevant layer. A fixed-state method keeps one state of predetermined shape. This does not prove it uses less total memory in every implementation, but it explains the scaling difference.

**Exemple détaillé — FR:** Pour 1 000 jetons, une méthode par jeton conserve 1 000 enregistrements par couche concernée. Une méthode à état fixe conserve un état de forme prédéterminée. Cela ne prouve pas qu’elle utilise toujours moins de mémoire au total, mais explique la différence d’échelle.

**Why it matters — EN:** Architecture is a trade-off among fidelity, speed, memory traffic and trainability.

**Pourquoi c’est important — FR:** L’architecture est un compromis entre fidélité, vitesse, trafic mémoire et facilité d’entraînement.

**Quick check — EN:** Quick check: Which strategy is more likely to retrieve one exact old token? Answer: the per-token record, although retrieval quality still depends on learned attention.

**Vérification rapide — FR:** Vérification rapide : quelle stratégie est la plus susceptible de retrouver un ancien jeton précis ? Réponse : l’enregistrement par jeton, même si la qualité dépend toujours de l’attention apprise.



## 13.2 Latent compression and MLA

### 13.2 Compression latente et MLA

**Goal / But — EN:** Goal: reduce cache size without collapsing all history into one recurrent matrix. A latent vector is a smaller learned representation. Multi-head Latent Attention, abbreviated MLA, stores compressed latent information and reconstructs head-specific keys or values when needed.

**FR :** But : réduire la taille du cache sans condenser toute l’histoire dans une seule matrice récurrente. Un vecteur latent est une représentation apprise plus petite. Multi-head Latent Attention, abrégé MLA, stocke une information latente comprimée et reconstruit les clés ou valeurs propres aux têtes lorsque nécessaire.

**Intuition — EN:** Store a zipped folder instead of several expanded copies, then unpack the view needed by each worker.

**FR :** Stocke un dossier compressé au lieu de plusieurs copies déployées, puis décompresse la vue nécessaire à chaque travailleur.

**Step-by-step / Étape par étape**

- EN: Compress hidden representation x into c = xW_down.

  - FR: Comprimer la représentation cachée x en c = xW_down.

- EN: Cache the smaller latent c.

  - FR: Mettre en cache le latent plus petit c.

- EN: Use learned up-projections to create the key/value forms needed by attention heads.

  - FR: Utiliser des projections apprises vers le haut pour créer les formes de clés/valeurs nécessaires aux têtes d’attention.

- EN: A head is one parallel attention subspace; multiple heads can learn different relations.

  - FR: Une tête est un sous-espace d’attention parallèle ; plusieurs têtes peuvent apprendre des relations différentes.

**Worked example — EN:** Worked shape example: x has 8 coordinates. Compressing to 2 gives c with 2 coordinates. Expanding c back to an 8-coordinate key does not magically preserve every possible 8-D vector; it restricts the key to patterns learnable through the 2-D bottleneck.

**Exemple détaillé — FR:** Exemple de formes : x possède 8 coordonnées. La compression à 2 donne c avec 2 coordonnées. Ré-étendre c en une clé à 8 coordonnées ne préserve pas magiquement tous les vecteurs 8-D possibles ; la clé est limitée aux motifs apprenables à travers le goulot de 2 dimensions.

**Why it matters — EN:** MLA is compressed per-token memory, not the same as one fixed recurrent state for the whole past.

**Pourquoi c’est important — FR:** MLA est une mémoire comprimée par jeton, pas un unique état récurrent fixe pour tout le passé.

**Quick check — EN:** Quick check: Does MLA’s cache normally remain constant as token count grows? Answer: No. It can be smaller per token, but still grows with the number of cached tokens.

**Vérification rapide — FR:** Vérification rapide : le cache MLA reste-t-il normalement constant lorsque le nombre de jetons augmente ? Réponse : non. Il peut être plus petit par jeton, mais grandit encore avec le nombre de jetons.



## 13.3 Low-rank factorization and LoRA

### 13.3 Factorisation de faible rang et LoRA

**Goal / But — EN:** Goal: understand narrow intermediate spaces. A full 8×8 matrix has 64 entries. Replacing it with an 8×2 matrix followed by a 2×8 matrix uses 16+16=32 entries in this simplified count.

**FR :** But : comprendre les espaces intermédiaires étroits. Une matrice complète 8×8 contient 64 nombres. La remplacer par une matrice 8×2 suivie d’une matrice 2×8 utilise 16+16=32 nombres dans ce comptage simplifié.

**Intuition — EN:** A narrow hallway limits how many independent flows can pass at once.

**FR :** Un couloir étroit limite le nombre de flux indépendants pouvant passer en même temps.

**Step-by-step / Étape par étape**

- EN: Down-project: h = xA.

  - FR: Projeter vers le bas : h = xA.

- EN: Up-project: y = hB.

  - FR: Projeter vers le haut : y = hB.

- EN: The combined map AB has rank at most the narrow width.

  - FR: La transformation combinée AB a un rang au plus égal à la largeur étroite.

- EN: Low-Rank Adaptation, LoRA, usually adds a trainable low-rank update to a frozen base weight; it is related mathematics but not automatically the same use as architectural compression.

  - FR: Low-Rank Adaptation, LoRA, ajoute généralement une mise à jour de faible rang entraînable à un poids de base gelé ; les mathématiques sont liées, mais l’usage n’est pas automatiquement identique à la compression architecturale.

**Worked example — EN:** This distinction prevents a common confusion: every low-rank factorization is not necessarily a LoRA fine-tuning adapter.

**Exemple détaillé — FR:** Cette distinction évite une confusion fréquente : toute factorisation de faible rang n’est pas nécessairement un adaptateur LoRA de spécialisation.

**Why it matters — EN:** Low rank trades flexibility for fewer parameters, less storage or cheaper computation, depending on where it is used.

**Pourquoi c’est important — FR:** Le faible rang échange une partie de la flexibilité contre moins de paramètres, de stockage ou de calcul, selon son emplacement.

**Quick check — EN:** Quick check: How many entries are in 10×3 plus 3×10 matrices? Answer: 30+30=60.

**Vérification rapide — FR:** Vérification rapide : combien de nombres contiennent des matrices 10×3 et 3×10 ensemble ? Réponse : 30+30=60.



# Chapter 14 — Mixture-of-Experts

## Chapitre 14 — Mélange d’experts



## 14.1 Router and experts

### 14.1 Routeur et experts

**Goal / But — EN:** Goal: give the model many possible feed-forward specialists without running every specialist for every token. Mixture-of-Experts is abbreviated MoE.

**FR :** But : offrir au modèle de nombreux spécialistes possibles sans exécuter chaque spécialiste pour chaque jeton. Mixture-of-Experts s’abrège MoE.

**Intuition — EN:** A hospital has many specialists, but reception sends each patient only to the few most relevant doctors.

**FR :** Un hôpital possède de nombreux spécialistes, mais l’accueil envoie chaque patient seulement vers les médecins les plus pertinents.

**Step-by-step / Étape par étape**

- EN: Compute routing scores r = xW_router.

  - FR: Calculer les scores de routage r = xW_router.

- EN: Select the top-k experts, for example the best 2.

  - FR: Sélectionner les k meilleurs experts, par exemple les 2 meilleurs.

- EN: Run only those experts on token representation x.

  - FR: Exécuter seulement ces experts sur la représentation x du jeton.

- EN: Combine their outputs using routing weights.

  - FR: Combiner leurs sorties avec les poids de routage.

- EN: A shared expert, if used, processes every token and can learn common skills.

  - FR: Un expert partagé, s’il est utilisé, traite tous les jetons et peut apprendre les compétences communes.

**Worked example — EN:** Worked example: scores for four experts are [0.1, 2.0, 1.5, −0.2]. Top-2 routing chooses experts 2 and 3. After a softmax over those two scores, their outputs are blended; experts 1 and 4 do no token-specific work for this token.

**Exemple détaillé — FR:** Exemple détaillé : les scores de quatre experts sont [0,1; 2,0; 1,5; −0,2]. Le routage top-2 choisit les experts 2 et 3. Après un softmax sur ces deux scores, leurs sorties sont mélangées ; les experts 1 et 4 n’effectuent aucun travail spécifique pour ce jeton.

**Why it matters — EN:** MoE can increase total parameter capacity while keeping active computation per token much smaller than running all experts.

**Pourquoi c’est important — FR:** MoE peut augmenter la capacité totale en paramètres tout en gardant le calcul actif par jeton bien inférieur à l’exécution de tous les experts.

**Quick check — EN:** Quick check: If there are 64 experts and top-2 routing, how many routed experts run for one token? Answer: 2, plus any always-on shared experts.

**Vérification rapide — FR:** Vérification rapide : s’il existe 64 experts avec un routage top-2, combien d’experts routés s’exécutent pour un jeton ? Réponse : 2, auxquels s’ajoutent les éventuels experts partagés toujours actifs.



## 14.2 Load balance and communication

### 14.2 Équilibrage de charge et communication

**Goal / But — EN:** Goal: understand why routing is not free. If most tokens choose one expert, that expert becomes overloaded while others wait.

**FR :** But : comprendre pourquoi le routage n’est pas gratuit. Si la plupart des jetons choisissent un seul expert, cet expert devient surchargé tandis que les autres attendent.

**Intuition — EN:** A supermarket with ten cashiers is still slow if everyone queues at one register.

**FR :** Un supermarché avec dix caisses reste lent si tout le monde fait la queue à la même caisse.

**Step-by-step / Étape par étape**

- EN: Training may add balancing objectives.

  - FR: L’entraînement peut ajouter des objectifs d’équilibrage.

- EN: Implementations may limit expert capacity.

  - FR: Les implémentations peuvent limiter la capacité de chaque expert.

- EN: On multiple devices, tokens must be sent to the devices holding their chosen experts.

  - FR: Sur plusieurs appareils, les jetons doivent être envoyés aux appareils contenant les experts choisis.

- EN: Communication time can become a major cost.

  - FR: Le temps de communication peut devenir un coût majeur.

**Worked example — EN:** An architecture with impressive arithmetic savings may still be slow if routing causes heavy network traffic.

**Exemple détaillé — FR:** Une architecture offrant de fortes économies arithmétiques peut rester lente si le routage provoque un trafic réseau important.

**Why it matters — EN:** Real performance depends on hardware placement, batch size, kernels and communication, not parameter counts alone.

**Pourquoi c’est important — FR:** Les performances réelles dépendent du placement matériel, de la taille des lots, des noyaux et de la communication, pas seulement du nombre de paramètres.

**Quick check — EN:** Quick check: What is load imbalance? Answer: work is distributed unevenly, leaving some experts overloaded and others underused.

**Vérification rapide — FR:** Vérification rapide : qu’est-ce que le déséquilibre de charge ? Réponse : le travail est réparti de façon inégale ; certains experts sont surchargés et d’autres sous-utilisés.



## 14.3 SiLU, gated units and SiTU caveat

### 14.3 SiLU, unités à porte et réserve sur SiTU

**Goal / But — EN:** Goal: understand the baseline before a source-specific activation. The Sigmoid Linear Unit, SiLU, is SiLU(a)=a×sigmoid(a). A common gated unit multiplies SiLU(a) by another branch b coordinate by coordinate.

**FR :** But : comprendre la base avant une activation propre à la source. La Sigmoid Linear Unit, SiLU, vaut SiLU(a)=a×sigmoid(a). Une unité à porte courante multiplie SiLU(a) par une autre branche b, coordonnée par coordonnée.

**Intuition — EN:** One branch decides how open the gate is; the other branch carries the information.

**FR :** Une branche décide de l’ouverture de la porte ; l’autre transporte l’information.

**Step-by-step / Étape par étape**

- EN: If a=0, sigmoid(a)=0.5 and SiLU(a)=0.

  - FR: Si a=0, sigmoid(a)=0,5 et SiLU(a)=0.

- EN: If a is strongly positive, SiLU(a) is close to a.

  - FR: Si a est fortement positif, SiLU(a) est proche de a.

- EN: The element-wise product lets each coordinate control information flow.

  - FR: Le produit élément par élément permet à chaque coordonnée de contrôler le flux d’information.

**Worked example — EN:** The supplied source names a SiTU activation. Unless an official equation or released implementation is available, treat its exact formula and claimed benefit as source-dependent rather than established fact.

**Exemple détaillé — FR:** La source fournie nomme une activation SiTU. En l’absence d’une équation officielle ou d’une implémentation publiée, considère sa formule exacte et son avantage annoncé comme dépendants de la source, et non comme des faits établis.

**Why it matters — EN:** Learning the baseline makes it possible to evaluate any proposed modification.

**Pourquoi c’est important — FR:** Comprendre la base permet d’évaluer toute modification proposée.

**Quick check — EN:** Quick check: In a gated unit, what does element-wise multiplication mean? Answer: multiply matching coordinates, not every coordinate with every other coordinate.

**Vérification rapide — FR:** Vérification rapide : dans une unité à porte, que signifie multiplication élément par élément ? Réponse : multiplier les coordonnées correspondantes, et non chaque coordonnée par toutes les autres.



# Chapter 15 — Residual dilution and Attention Residuals

## Chapitre 15 — Dilution résiduelle et Attention Residuals



## 15.1 Residual streams

### 15.1 Flux résiduels

**Goal / But — EN:** Goal: understand how deep Transformers preserve and update information. A residual connection adds a layer’s change to the current representation: x_next = x + F(x).

**FR :** But : comprendre comment les Transformers profonds conservent et mettent à jour l’information. Une connexion résiduelle ajoute la modification d’une couche à la représentation actuelle : x_next = x + F(x).

**Intuition — EN:** Each editor keeps the current draft and adds a revision instead of rewriting from a blank page.

**FR :** Chaque éditeur conserve le brouillon actuel et ajoute une révision au lieu de repartir d’une page blanche.

**Step-by-step / Étape par étape**

- EN: Start x₀=[1,2].

  - FR: Commencer avec x₀=[1,2].

- EN: Layer change F(x₀)=[0.5,−0.2].

  - FR: Modification de couche F(x₀)=[0,5; −0,2].

- EN: Residual result x₁=[1.5,1.8].

  - FR: Résultat résiduel x₁=[1,5; 1,8].

- EN: A later layer receives both the old path and the new change.

  - FR: Une couche ultérieure reçoit à la fois l’ancien chemin et la nouvelle modification.

**Worked example — EN:** In a very deep network, repeatedly mixing everything into one stream may make some earlier signals difficult to recover. This is called residual dilution in the supplied narrative.

**Exemple détaillé — FR:** Dans un réseau très profond, mélanger continuellement toutes les informations dans un seul flux peut rendre certains signaux anciens difficiles à retrouver. Le récit fourni appelle cela dilution résiduelle.

**Why it matters — EN:** Residual connections help optimization, but they do not guarantee every useful earlier feature stays equally accessible.

**Pourquoi c’est important — FR:** Les connexions résiduelles facilitent l’optimisation, mais ne garantissent pas que chaque caractéristique ancienne reste également accessible.

**Quick check — EN:** Quick check: If x=[3,1] and F(x)=[−1,2], what is x+F(x)? Answer: [2,3].

**Vérification rapide — FR:** Vérification rapide : si x=[3,1] et F(x)=[−1,2], que vaut x+F(x) ? Réponse : [2,3].



## 15.2 Attention over depth

### 15.2 Attention sur la profondeur

**Goal / But — EN:** Goal: let a layer choose among earlier representations, not only accept the latest accumulated stream. Attention Residuals, abbreviated AttnRes, use attention-like weighting over depth.

**FR :** But : permettre à une couche de choisir parmi des représentations antérieures, au lieu d’accepter seulement le dernier flux accumulé. Attention Residuals, abrégé AttnRes, utilise une pondération de type attention sur la profondeur.

**Intuition — EN:** A researcher compares several saved drafts and chooses the most relevant passages for the next revision.

**FR :** Un chercheur compare plusieurs brouillons enregistrés et choisit les passages les plus pertinents pour la prochaine révision.

**Step-by-step / Étape par étape**

- EN: Keep selected earlier layer outputs or block summaries.

  - FR: Conserver certaines sorties de couches antérieures ou des résumés de blocs.

- EN: Compute relevance scores for the current layer.

  - FR: Calculer des scores de pertinence pour la couche actuelle.

- EN: Normalize the scores into weights.

  - FR: Normaliser les scores en poids.

- EN: Form a weighted mixture and use it in the new computation.

  - FR: Former un mélange pondéré et l’utiliser dans le nouveau calcul.

**Worked example — EN:** Worked example: three depth states are h₁=[1,0], h₂=[0,2], h₃=[3,1]. Weights [0.2,0.3,0.5] give 0.2h₁+0.3h₂+0.5h₃ = [1.7,1.1].

**Exemple détaillé — FR:** Exemple détaillé : trois états de profondeur sont h₁=[1,0], h₂=[0,2], h₃=[3,1]. Les poids [0,2; 0,3; 0,5] donnent 0,2h₁+0,3h₂+0,5h₃ = [1,7; 1,1].

**Why it matters — EN:** Attention over depth costs storage and computation. Blockwise AttnRes reduces this cost by keeping or attending to coarser checkpoints rather than every layer output.

**Pourquoi c’est important — FR:** L’attention sur la profondeur coûte du stockage et du calcul. Blockwise AttnRes réduit ce coût en conservant ou consultant des points de contrôle plus grossiers plutôt que la sortie de chaque couche.

**Quick check — EN:** Quick check: What do AttnRes weights sum to after softmax? Answer: 1.

**Vérification rapide — FR:** Vérification rapide : à combien s’additionnent les poids AttnRes après softmax ? Réponse : 1.



## 15.3 Evidence boundary

### 15.3 Limite des preuves

**Goal / But — EN:** Goal: avoid treating an architectural sketch as a released specification. Exact checkpoint spacing, equations and layer placement must be verified from the authoritative Kimi K3 source.

**FR :** But : éviter de traiter un schéma architectural comme une spécification publiée. L’espacement exact des points de contrôle, les équations et l’emplacement des couches doivent être vérifiés dans la source officielle Kimi K3.

**Intuition — EN:** A building concept drawing explains the idea but is not the final engineering blueprint.

**FR :** Un dessin conceptuel d’un bâtiment explique l’idée, mais ne constitue pas le plan d’ingénierie final.

**Step-by-step / Étape par étape**

- EN: Mechanism-level lesson: learned access to earlier depth states may fight dilution.

  - FR: Leçon mécanistique : un accès appris aux états de profondeur antérieurs peut lutter contre la dilution.

- EN: Product-level details: exact block sizes and reported gains require primary evidence.

  - FR: Détails produit : les tailles exactes des blocs et les gains annoncés exigent des preuves primaires.

**Worked example — EN:** This distinction keeps the course useful even if future releases revise names or numbers.

**Exemple détaillé — FR:** Cette distinction garde le cours utile même si de futures publications modifient les noms ou les chiffres.

**Why it matters — EN:** Scientific reading means tracking what is derived, what is measured and what is merely reported.

**Pourquoi c’est important — FR:** Lire scientifiquement signifie distinguer ce qui est dérivé, mesuré ou seulement rapporté.

**Quick check — EN:** Quick check: Which source should settle an exact implementation dispute? Answer: official code or an authoritative technical report for the exact model version.

**Vérification rapide — FR:** Vérification rapide : quelle source doit trancher un désaccord sur l’implémentation exacte ? Réponse : le code officiel ou un rapport technique faisant autorité pour la version précise du modèle.



# Chapter 16 — Putting the Kimi K3-style system together

## Chapitre 16 — Assembler un système de type Kimi K3



## 16.1 The backbone as a team

### 16.1 Le réseau principal comme une équipe

**Goal / But — EN:** Goal: combine the pieces without pretending they all do the same job. The supplied architecture narrative describes a hybrid system using token representations, sequence-mixing mechanisms, feed-forward or expert computation, residual pathways, normalization and an output head.

**FR :** But : combiner les éléments sans prétendre qu’ils remplissent tous le même rôle. Le récit architectural fourni décrit un système hybride utilisant des représentations de jetons, des mécanismes de mélange séquentiel, du calcul feed-forward ou expert, des chemins résiduels, de la normalisation et une tête de sortie.

**Intuition — EN:** Think of a newsroom: archives remember, reporters retrieve context, specialists analyze, editors combine drafts, and the publisher chooses the next word.

**FR :** Imagine une rédaction : les archives mémorisent, les journalistes récupèrent le contexte, les spécialistes analysent, les éditeurs combinent les brouillons et l’éditeur choisit le prochain mot.

**Step-by-step / Étape par étape**

- EN: Tokenizer: converts text into token IDs.

  - FR: Tokeniseur : convertit le texte en identifiants de jetons.

- EN: Embedding: converts IDs into vectors.

  - FR: Plongement : convertit les identifiants en vecteurs.

- EN: KDA or another sequence mixer: brings information from earlier tokens into the current representation.

  - FR: KDA ou autre mélangeur de séquence : apporte l’information des jetons précédents dans la représentation actuelle.

- EN: MLA or exact-attention components, if present: preserve more token-specific access in selected places.

  - FR: Composants MLA ou d’attention exacte, s’ils sont présents : conservent un accès plus spécifique à certains jetons.

- EN: MoE/feed-forward component: transforms each token through selected specialists.

  - FR: Composant MoE/feed-forward : transforme chaque jeton par des spécialistes sélectionnés.

- EN: Residual and normalization paths: stabilize and combine updates.

  - FR: Chemins résiduels et normalisation : stabilisent et combinent les mises à jour.

- EN: Output projection: creates one logit per vocabulary token; softmax converts logits to probabilities.

  - FR: Projection de sortie : crée un logit par jeton du vocabulaire ; softmax transforme les logits en probabilités.

**Worked example — EN:** No single component is ‘the intelligence.’ Capability emerges from trained interactions among representations, memory, routing, nonlinear transformations and a large dataset/objective.

**Exemple détaillé — FR:** Aucun composant isolé n’est « l’intelligence ». Les capacités émergent des interactions entraînées entre représentations, mémoire, routage, transformations non linéaires, données et objectif.

**Why it matters — EN:** The architectural lesson is division of labor under hardware constraints.

**Pourquoi c’est important — FR:** La leçon architecturale est la division du travail sous contraintes matérielles.

**Quick check — EN:** Quick check: Which component converts final hidden vectors to vocabulary scores? Answer: the output projection or language-model head.

**Vérification rapide — FR:** Vérification rapide : quel composant convertit les vecteurs cachés finaux en scores de vocabulaire ? Réponse : la projection de sortie, ou tête du modèle de langage.



## 16.2 A token journey during prefill

### 16.2 Le trajet d’un jeton pendant le préremplissage

**Goal / But — EN:** Goal: follow a prompt through the model. Prefill means processing the prompt tokens before generating the first new token.

**FR :** But : suivre un prompt dans le modèle. Le préremplissage désigne le traitement des jetons du prompt avant de générer le premier nouveau jeton.

**Intuition — EN:** It is like reading all pages supplied with an exam before writing the first answer.

**FR :** C’est comme lire toutes les pages fournies avec un examen avant d’écrire la première réponse.

**Step-by-step / Étape par étape**

- EN: Tokenize the prompt and look up embeddings.

  - FR: Tokeniser le prompt et rechercher les plongements.

- EN: Process many prompt positions in parallel where causality permits.

  - FR: Traiter de nombreuses positions du prompt en parallèle lorsque la causalité le permet.

- EN: In chunkwise recurrent layers, use large matrix operations inside chunks and carry state between chunks.

  - FR: Dans les couches récurrentes par blocs, utiliser de grandes opérations matricielles dans chaque bloc et transmettre l’état entre blocs.

- EN: In cached-attention layers, construct compressed or full per-token cache entries.

  - FR: Dans les couches d’attention avec cache, construire des entrées de cache comprimées ou complètes par jeton.

- EN: Route token representations through selected experts.

  - FR: Router les représentations vers les experts sélectionnés.

- EN: Produce logits at each training position or at the final prompt position for inference.

  - FR: Produire des logits à chaque position pendant l’entraînement, ou à la dernière position du prompt pendant l’inférence.

**Worked example — EN:** Example: for 256 prompt tokens and chunk size 64, there are four recurrent chunks. Hardware can process much of each chunk as matrix batches instead of 256 tiny isolated loops.

**Exemple détaillé — FR:** Exemple : pour 256 jetons de prompt et des blocs de 64, il existe quatre blocs récurrents. Le matériel peut traiter une grande partie de chaque bloc comme des lots matriciels, au lieu de 256 petites boucles isolées.

**Why it matters — EN:** Prefill performance often depends heavily on parallel compute and memory bandwidth.

**Pourquoi c’est important — FR:** Les performances du préremplissage dépendent souvent fortement du calcul parallèle et de la bande passante mémoire.

**Quick check — EN:** Quick check: Does prefill generate the whole answer at once? Answer: No. It prepares states/caches; decoding then generates new tokens autoregressively.

**Vérification rapide — FR:** Vérification rapide : le préremplissage génère-t-il toute la réponse en une fois ? Réponse : non. Il prépare les états et caches ; le décodage génère ensuite les nouveaux jetons de façon autorégressive.



## 16.3 A token journey during decode

### 16.3 Le trajet d’un jeton pendant le décodage

**Goal / But — EN:** Goal: follow one newly generated token. Decode means generating tokens one at a time after prefill.

**FR :** But : suivre un nouveau jeton généré. Le décodage consiste à générer les jetons un par un après le préremplissage.

**Intuition — EN:** Write one word, reread the necessary notes, then choose the next word.

**FR :** Écris un mot, relis les notes nécessaires, puis choisis le mot suivant.

**Step-by-step / Étape par étape**

- EN: Embed the most recent token.

  - FR: Plonger le jeton le plus récent.

- EN: At each recurrent layer, read the fixed-size state, compute the layer output and update the state.

  - FR: Dans chaque couche récurrente, lire l’état fixe, calculer la sortie de couche et mettre l’état à jour.

- EN: At each cached-attention layer, compare the current query with cached token records.

  - FR: Dans chaque couche d’attention avec cache, comparer la requête actuelle aux enregistrements de jetons en cache.

- EN: Run routed experts and residual/depth pathways.

  - FR: Exécuter les experts routés et les chemins résiduels/de profondeur.

- EN: Project to logits, obtain a probability distribution, and select the next token.

  - FR: Projeter vers les logits, obtenir une distribution de probabilités et sélectionner le prochain jeton.

- EN: Append the token and repeat until a stopping condition.

  - FR: Ajouter le jeton et répéter jusqu’à une condition d’arrêt.

**Worked example — EN:** A fixed recurrent state has constant shape per layer during decode. A per-token cache grows as more tokens are generated. A hybrid model inherits both behaviors in the layers where they occur.

**Exemple détaillé — FR:** Un état récurrent fixe garde une forme constante par couche pendant le décodage. Un cache par jeton grandit à mesure que de nouveaux jetons sont générés. Un modèle hybride hérite des deux comportements dans les couches concernées.

**Why it matters — EN:** Decode speed depends on active parameters, cache/state traffic, routing communication, kernels and hardware—not only on theoretical operation counts.

**Pourquoi c’est important — FR:** La vitesse de décodage dépend des paramètres actifs, du trafic de cache/état, de la communication du routage, des noyaux et du matériel — pas seulement du nombre théorique d’opérations.

**Quick check — EN:** Quick check: Why is generation called autoregressive? Answer: each newly chosen token becomes part of the input used to choose the next token.

**Vérification rapide — FR:** Vérification rapide : pourquoi la génération est-elle dite autorégressive ? Réponse : chaque jeton nouvellement choisi devient une partie de l’entrée utilisée pour choisir le suivant.



## 16.4 Final mental model

### 16.4 Modèle mental final

**Goal / But — EN:** Goal: compress the whole course into one chain: text → tokens → vectors → layers → memory/context mixing → specialists → logits → next token.

**FR :** But : condenser tout le cours en une chaîne : texte → jetons → vecteurs → couches → mélange mémoire/contexte → spécialistes → logits → prochain jeton.

**Intuition — EN:** The model is a very large learned numerical machine. It does not store sentences as little files; it transforms vectors using learned matrices and temporary states.

**FR :** Le modèle est une très grande machine numérique apprise. Il ne stocke pas les phrases sous forme de petits fichiers ; il transforme des vecteurs au moyen de matrices apprises et d’états temporaires.

**Step-by-step / Étape par étape**

- EN: Exact attention asks individual past records.

  - FR: L’attention exacte interroge des enregistrements passés individuels.

- EN: Linear/KDA-style memory asks a compressed, correctable running state.

  - FR: La mémoire linéaire/de type KDA interroge un état courant comprimé et corrigible.

- EN: MLA compresses per-token records.

  - FR: MLA comprime les enregistrements par jeton.

- EN: MoE activates selected specialists.

  - FR: MoE active des spécialistes sélectionnés.

- EN: AttnRes-style paths can retrieve useful earlier depth representations.

  - FR: Les chemins de type AttnRes peuvent récupérer des représentations utiles de profondeurs antérieures.

- EN: The output head predicts the next token.

  - FR: La tête de sortie prédit le prochain jeton.

**Worked example — EN:** The best design is not the one with the fanciest name. It is the one that reaches the required quality, latency, memory use, training stability and cost on real hardware.

**Exemple détaillé — FR:** La meilleure conception n’est pas celle qui porte le nom le plus impressionnant. C’est celle qui atteint la qualité, la latence, l’usage mémoire, la stabilité d’entraînement et le coût requis sur du matériel réel.

**Why it matters — EN:** You now have enough foundations to read architecture diagrams critically: define every object, check shapes, follow information flow and label evidence strength.

**Pourquoi c’est important — FR:** Tu possèdes maintenant assez de bases pour lire les schémas architecturaux avec esprit critique : définir chaque objet, vérifier les formes, suivre le flux d’information et indiquer la solidité des preuves.

**Quick check — EN:** Quick check: What four questions should you ask about any new mechanism? Answer: What problem does it solve? What information does it store or transform? What are the tensor shapes? What evidence supports the claimed benefit?

**Vérification rapide — FR:** Vérification rapide : quelles quatre questions poser face à un nouveau mécanisme ? Réponse : quel problème résout-il ? Quelle information stocke-t-il ou transforme-t-il ? Quelles sont les formes des tenseurs ? Quelles preuves soutiennent l’avantage annoncé ?



# One-page bilingual recap / Récapitulatif bilingue

- **Matrix:** EN — A rectangular grid; check rows × columns. FR — Une grille rectangulaire ; vérifier lignes × colonnes.

- **Linear attention:** EN — Compresses past key-value writes into a fixed-size state. FR — Compresse les écritures clé-valeur passées dans un état de taille fixe.

- **DeltaNet:** EN — Reads the old value and writes the correction error. FR — Lit l’ancienne valeur et écrit l’erreur de correction.

- **Chunking:** EN — Turns many small sequential operations into larger hardware-friendly matrix work. FR — Transforme de nombreuses petites opérations séquentielles en grands calculs matriciels adaptés au matériel.

- **Gating:** EN — Learns what to retain, forget or write. FR — Apprend ce qu’il faut conserver, oublier ou écrire.

- **KDA:** EN — Uses delta-style memory with finer decay and chunkwise execution in the supplied narrative. FR — Utilise une mémoire de type delta avec une décroissance plus fine et une exécution par blocs dans le récit fourni.

- **MLA:** EN — Compresses per-token attention records into smaller latent representations. FR — Compresse les enregistrements d’attention par jeton en représentations latentes plus petites.

- **MoE:** EN — Routes each token to a small selection of experts. FR — Route chaque jeton vers une petite sélection d’experts.

- **AttnRes:** EN — Lets layers retrieve selected earlier depth representations. FR — Permet aux couches de récupérer certaines représentations de profondeurs antérieures.

- **Output:** EN — Logits → softmax probabilities → selected next token. FR — Logits → probabilités softmax → prochain jeton sélectionné.



# Mini-glossary / Mini-glossaire

- **Attention:** EN — learned retrieval of relevant context. FR — récupération apprise du contexte pertinent.

- **Channel:** EN — one coordinate in a representation. FR — une coordonnée d’une représentation.

- **Decode:** EN — one-at-a-time generation after prefill. FR — génération jeton par jeton après le préremplissage.

- **Feature map:** EN — a function that changes coordinates before matching. FR — une fonction qui change les coordonnées avant la comparaison.

- **Gate:** EN — a learned control on information flow. FR — un contrôle appris du flux d’information.

- **Key:** EN — a vector used to address or match memory. FR — un vecteur utilisé pour adresser ou comparer la mémoire.

- **Latent:** EN — a compact learned internal representation. FR — une représentation interne compacte apprise.

- **Logit:** EN — a raw vocabulary score before softmax. FR — un score brut de vocabulaire avant softmax.

- **Outer product:** EN — every entry of one vector multiplied by every entry of another. FR — chaque élément d’un vecteur multiplié par chaque élément d’un autre.

- **Prefill:** EN — parallel-friendly processing of the supplied prompt. FR — traitement du prompt fourni, favorable au parallélisme.

- **Query:** EN — a vector describing what information is requested. FR — un vecteur décrivant l’information demandée.

- **State:** EN — temporary information carried through sequence time. FR — information temporaire transportée dans le temps de la séquence.

- **Transpose:** EN — swap rows and columns. FR — échanger lignes et colonnes.

- **Value:** EN — the content associated with a key. FR — le contenu associé à une clé.



# Evidence and verification notes / Notes sur les preuves et la vérification

- **EN:** Standard mathematics and widely documented mechanisms—matrix multiplication, softmax attention, causal masking, residual connections, recurrent state, gating and mixture-of-experts routing—are presented as established foundations.

- **FR:** Les mathématiques standard et les mécanismes largement documentés — multiplication matricielle, attention softmax, masque causal, connexions résiduelles, état récurrent, portes et routage MoE — sont présentés comme des fondations établies.

- **EN:** Exact Kimi K3 layer counts, expert counts, block schedules, activation equations and benchmark claims must be verified against an official technical report or released implementation for the exact version.

- **FR:** Le nombre exact de couches et d’experts de Kimi K3, l’organisation des blocs, les équations d’activation et les benchmarks doivent être vérifiés dans un rapport technique officiel ou une implémentation publiée pour la version exacte.

- **EN:** Equivalent equations may use transposed vector conventions. Check shapes and information flow rather than judging an equation only by where a transpose symbol appears.

- **FR:** Des équations équivalentes peuvent utiliser des conventions de vecteurs transposées. Vérifie les formes et le flux d’information plutôt que de juger une équation seulement par la position du symbole de transposition.

- **EN:** Performance is an empirical property of the full implementation and hardware. A lower theoretical complexity does not guarantee lower wall-clock latency in every setting.

- **FR:** Les performances sont une propriété empirique de l’implémentation complète et du matériel. Une complexité théorique plus faible ne garantit pas une latence réelle plus faible dans toutes les situations.



# Final cumulative check / Vérification finale

1. **EN — What is an outer product?** Answer: A vector-by-vector operation that produces a matrix.

   **FR — Qu’est-ce qu’un produit extérieur ?** Réponse : Une opération entre deux vecteurs qui produit une matrice.

2. **EN — Why can fixed-size memory interfere?** Answer: Many associations share the same limited state.

   **FR — Pourquoi une mémoire de taille fixe peut-elle interférer ?** Réponse : De nombreuses associations partagent le même état limité.

3. **EN — What does the delta rule write?** Answer: The error between the desired value and the value currently retrieved.

   **FR — Qu’écrit la règle delta ?** Réponse : L’erreur entre la valeur souhaitée et la valeur actuellement récupérée.

4. **EN — Why use chunks?** Answer: To expose large parallel matrix operations while carrying recurrent state.

   **FR — Pourquoi utiliser des blocs ?** Réponse : Pour permettre de grandes opérations matricielles parallèles tout en transportant l’état récurrent.

5. **EN — How do MLA and fixed recurrent memory differ?** Answer: MLA compresses records per token and still grows with tokens; recurrent memory summarizes history in a fixed-shape state.

   **FR — Quelle différence entre MLA et une mémoire récurrente fixe ?** Réponse : MLA compresse les enregistrements par jeton et grandit encore avec eux ; la mémoire récurrente résume l’histoire dans un état de forme fixe.

6. **EN — What is the central evidence habit?** Answer: Separate established mechanism, source-reported architecture and unverified product numbers.

   **FR — Quelle est l’habitude centrale concernant les preuves ?** Réponse : Séparer le mécanisme établi, l’architecture rapportée par la source et les chiffres produit non vérifiés.