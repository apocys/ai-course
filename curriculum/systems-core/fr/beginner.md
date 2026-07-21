# Comment fonctionne un modèle d’IA — débutant

> Objectif : comprendre quatre notions système sans prérequis en programmation. À la fin, vous saurez poser de meilleures questions sur la vitesse, le coût, la confidentialité et le choix du matériel.

<!-- coverage:tokenization -->
## 1. Tokenisation : le texte devient des identifiants

Un modèle de langage ne reçoit pas directement des mots. Un **tokenizer** découpe le texte en morceaux appelés *tokens* et associe chaque morceau à un nombre. Un token peut être un mot court, une partie de mot, un signe de ponctuation ou des espaces. Deux modèles peuvent utiliser des tokenizers différents : une même phrase peut donc produire des nombres de tokens différents.

Le nombre de tokens influence :

- la **capacité de contexte** : consignes, documents et réponse doivent tenir dans la limite du modèle ;
- le **coût** : les API facturent souvent les tokens en entrée et en sortie ;
- la **vitesse** : plus l’entrée est longue, plus le traitement avant le premier token est important ;
- les **langues** : une même idée peut demander davantage de tokens dans une langue que dans une autre.

Exercice : comparez une phrase, un extrait de code et la même phrase dans deux langues avec le tokenizer officiel du modèle. Notez les résultats au lieu de les estimer à partir des caractères.

<!-- coverage:cpu-vs-gpu -->
## 2. CPU ou GPU : travailleur polyvalent ou équipe parallèle

Le **CPU** est un processeur polyvalent. Il exécute le système, la logique d’une application et de petits modèles. Il est disponible partout et peut utiliser beaucoup de mémoire vive, mais un grand modèle peut générer lentement.

Le **GPU** contient de nombreuses unités capables d’effectuer en parallèle les calculs matriciels des réseaux de neurones. Avec un logiciel compatible, il produit souvent plus de tokens par seconde. Ses limites sont le prix, l’énergie et la mémoire vidéo (VRAM).

| Situation | Premier essai raisonnable |
|---|---|
| Petit modèle local, peu de requêtes | CPU |
| Usage interactif avec un modèle plus grand | GPU |
| Confidentialité stricte, aucun GPU | Modèle quantifié sur CPU |
| Nombreux utilisateurs simultanés | Serveur GPU testé en concurrence |

Il n’existe pas de gagnant universel. Il faut tester le vrai modèle avec les vraies requêtes.

<!-- coverage:quantization -->
## 3. Quantification : des nombres plus petits

Les poids d’un modèle sont des nombres. La **quantification** réduit leur précision, par exemple de 16 bits à 8 ou 4 bits. Elle peut réduire la mémoire et parfois accélérer l’inférence. Elle peut aussi diminuer la qualité ou ne rien accélérer si le matériel ne dispose pas d’un noyau optimisé.

Imaginez des mesures arrondies. Une petite erreur peut être sans conséquence pour une tâche et importante pour une autre. « 4 bits » n’est donc pas une garantie de qualité. Comparez le modèle quantifié au modèle de référence sur un jeu d’évaluation représentatif.

Ne confondez pas la quantification des poids du modèle avec la quantification produit d’une base vectorielle : les données compressées et les métriques de qualité ne sont pas les mêmes.

<!-- coverage:kv-cache -->
## 4. Cache KV : réutiliser le travail d’attention

Un transformer génère un token après l’autre. Le **cache clé-valeur (KV cache)** conserve une partie des calculs d’attention pour les tokens déjà vus afin d’éviter de tout recalculer à chaque étape.

Le cache accélère la génération, mais utilise de la mémoire. Il grandit avec la longueur du contexte et de la réponse, le nombre de requêtes actives, le nombre de couches et les dimensions d’attention. Une grande fenêtre de contexte ne signifie donc pas qu’un serveur peut accepter beaucoup de longues conversations en même temps.

Le KV cache et le « prompt caching » d’un fournisseur ne sont pas identiques. Le premier est l’état d’exécution du décodage ; le second peut réutiliser un préfixe entre plusieurs requêtes selon les règles du fournisseur.

## Liste de décision

1. Mesurer les tokens avec le bon tokenizer.
2. Choisir le modèle adapté à la tâche, pas automatiquement le plus grand.
3. Comparer CPU et GPU avec les mêmes entrées et sorties.
4. Mesurer la qualité avant et après quantification.
5. Tester la mémoire et la latence au contexte et à la concurrence attendus.

## Vérification rapide

- Pourquoi deux modèles comptent-ils différemment le même texte ?
- Dans quel cas le CPU peut-il être préférable ?
- Quelle preuve faut-il avant d’accepter un modèle quantifié ?
- Pourquoi un long contexte peut-il réduire le nombre d’utilisateurs simultanés ?
