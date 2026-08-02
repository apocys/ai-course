## Parcours d’apprentissage

- [La chaîne complète, sans boîte magique](#whole-chain)
- [Un jeton pendant le préremplissage et le décodage](#prefill-decode)
- [Canevas de décision : relier mécanisme et contrainte](#decision-canvas)
- [Étude de cas bornée : un récit d’architecture hybride](#case-study)
- [Projet d’architecture : défendre un trajet complet](#project)

## La chaîne complète, sans boîte magique

Suivons un prompt dans l’architecture : texte → identifiants de jetons → embeddings et position → mélange de séquence et transformations par jeton répétés → chemins résiduels ou en profondeur → normalisation → projection de sortie → logits → probabilités softmax → prochain jeton choisi. Les capacités émergent des interactions apprises entre ces parties ; aucune boîte isolée n’est « l’intelligence ».

**Analogie de la rédaction :** les archives gardent le contexte, les journalistes retrouvent les éléments pertinents, les spécialistes analysent certains sujets, les éditeurs combinent les brouillons et la publication choisit le prochain mot. L’analogie devient trompeuse si l’on oublie que chaque rôle est réalisé par des transformations numériques apprises.

## Un jeton pendant le préremplissage et le décodage

Pendant le préremplissage, le prompt connu permet de grands calculs matriciels parallèles. Les couches d’attention exacte construisent des entrées de cache par jeton ; les couches récurrentes traitent des blocs adaptés au matériel et transportent un état de forme fixe ; les couches feed-forward routées envoient les représentations aux experts choisis. Pendant le décodage, un nouveau jeton met à jour les états récurrents ou ajoute des enregistrements au cache, puis traverse experts et chemins en profondeur avant de produire les logits.

Une architecture hybride hérite des deux comportements d’échelle : état récurrent fixe dans certaines couches, cache croissant avec les jetons dans d’autres. La vitesse de décodage dépend des paramètres actifs, du trafic de cache ou d’état, de la communication entre experts, des noyaux et du matériel, pas d’une seule étiquette de complexité.

## Canevas de décision : relier mécanisme et contrainte

Partir de la contrainte, pas d’une marque : retrouver exactement un ancien jeton, décoder un contexte très long, limiter la mémoire accélérateur, ajouter une capacité conditionnelle ou accéder à des caractéristiques profondes. Remplir ensuite cinq colonnes : mécanisme ; état stocké ; évolution avec jetons ou couches ; échec probable ; mesure nécessaire. Rejeter toute proposition qui empile des composants sans raison causale.

Exemple : un assistant de documents longs exige des citations exactes avec peu de mémoire. Un hybride défendable peut garder quelques couches d’attention exacte pour les enregistrements précis et employer une mémoire récurrente ailleurs. Mesurer la récupération des citations selon la distance, la qualité de tâche, les octets par séquence active, le débit de préremplissage et la latence de décodage. « Linéaire » ou « sparse » ne suffit jamais comme verdict de déploiement.

## Étude de cas bornée : un récit d’architecture hybride

**Kimi est une illustration, pas l’axe du cours.** Le rapport officiel Kimi Linear décrit une architecture hybride centrée sur Kimi Delta Attention, tandis que le document pédagogique fourni utilise l’étiquette plus large « de type Kimi K3 » pour une chaîne qui évoque aussi MLA, MoE et les chemins en profondeur. Le cas sert à demander quelle contrainte traite chaque composant, jamais à transformer une architecture en recette universelle.

Affirmation prudente : KDA est présenté comme une mémoire récurrente de type delta avec une décroissance apprise plus fine et un calcul par blocs adapté au matériel. Affirmations non sûres sans preuve sur la version exacte : inventer le nombre de couches ou d’experts, le calendrier des blocs, les équations d’activation, les gains de benchmark ou l’emplacement précis des composants. Un désaccord se tranche avec un rapport technique officiel ou une implémentation publiée, pas avec un schéma repris d’un commentaire.

## Projet d’architecture : défendre un trajet complet

Livrer un schéma et une défense de quatre minutes. Suivre un jeton de l’entrée à la sortie. Étiqueter chaque état stocké, sa forme et son comportement d’échelle. Pour chaque composant non trivial, nommer la base plus simple, l’échec qui motive l’ajout et la mesure qui justifierait de le conserver. Inclure une suppression volontaire : simplifier l’architecture et prédire ce qui casse.

L’évaluation récompense la simplicité justifiée, la qualité de la trace causale, la clarté des tenseurs et états, la calibration des preuves et les mesures opérationnelles. Elle pénalise la conception guidée par une marque, les chiffres produit sans preuve et les mécanismes ajoutés uniquement parce qu’ils semblent avancés. La question finale reste concrète : quelle architecture atteint la qualité, la latence, la mémoire et le coût requis sur la charge et le matériel réels ?

## Séquence de diapositives

**01**

### La chaîne complète, sans boîte magique

Suivons un prompt dans l’architecture : texte → identifiants de jetons → embeddings et position → mélange de séquence et transformations par jeton répétés → chemins résiduels ou en profondeur → normalisation → projection de sortie → logits → probabilités softmax → prochain jeton choisi. Les capacités émergent des interactions apprises entre ces parties ; aucune boîte isolée n’est « l’intelligence ». Analogie de la ré

**02**

### Un jeton pendant le préremplissage et le décodage

Pendant le préremplissage, le prompt connu permet de grands calculs matriciels parallèles. Les couches d’attention exacte construisent des entrées de cache par jeton ; les couches récurrentes traitent des blocs adaptés au matériel et transportent un état de forme fixe ; les couches feed-forward routées envoient les représentations aux experts choisis. Pendant le décodage, un nouveau jeton met à jour les états récurre

**03**

### Canevas de décision : relier mécanisme et contrainte

Partir de la contrainte, pas d’une marque : retrouver exactement un ancien jeton, décoder un contexte très long, limiter la mémoire accélérateur, ajouter une capacité conditionnelle ou accéder à des caractéristiques profondes. Remplir ensuite cinq colonnes : mécanisme ; état stocké ; évolution avec jetons ou couches ; échec probable ; mesure nécessaire. Rejeter toute proposition qui empile des composants sans raison

**04**

### Étude de cas bornée : un récit d’architecture hybride

Kimi est une illustration, pas l’axe du cours. Le rapport officiel Kimi Linear décrit une architecture hybride centrée sur Kimi Delta Attention, tandis que le document pédagogique fourni utilise l’étiquette plus large « de type Kimi K3 » pour une chaîne qui évoque aussi MLA, MoE et les chemins en profondeur. Le cas sert à demander quelle contrainte traite chaque composant, jamais à transformer une architecture en rec

**05**

### Projet d’architecture : défendre un trajet complet

Livrer un schéma et une défense de quatre minutes. Suivre un jeton de l’entrée à la sortie. Étiqueter chaque état stocké, sa forme et son comportement d’échelle. Pour chaque composant non trivial, nommer la base plus simple, l’échec qui motive l’ajout et la mesure qui justifierait de le conserver. Inclure une suppression volontaire : simplifier l’architecture et prédire ce qui casse. L’évaluation récompense la simpli

## Vérifications rapides

**1. Quel composant transforme le vecteur caché final en scores de vocabulaire ?**

### Réponse et raisonnement

La projection de sortie, souvent appelée tête du modèle de langage, produit un logit par jeton du vocabulaire. Le softmax peut ensuite les transformer en distribution de probabilités.

**2. Pourquoi une architecture hybride n’est-elle pas automatiquement meilleure ?**

### Réponse et raisonnement

Chaque mécanisme ajoute un coût d’implémentation, d’optimisation, de mémoire ou de communication. Un hybride ne se justifie que si des échecs mesurés compensent ces coûts sur la charge cible.

## Limites probantes et sources primaires

Les mécanismes établis renvoient à des rapports primaires. Les détails d’implémentation et de performance dépendent de la version et du matériel. Le document pédagogique fourni est une source curriculaire, pas une autorité pour des spécifications produit non vérifiées.

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Parallelizing Linear Transformers with the Delta Rule](https://arxiv.org/abs/2406.06484)
- [Rapport technique Kimi Linear](https://arxiv.org/abs/2510.26692)
- [Rapport technique DeepSeek-V2](https://arxiv.org/abs/2405.04434)
- [Sparsely-Gated Mixture-of-Experts](https://arxiv.org/abs/1701.06538)
- [Rapport technique Attention Residuals](https://arxiv.org/abs/2603.15031)
