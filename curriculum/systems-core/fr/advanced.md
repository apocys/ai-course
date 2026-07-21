# Optimisation de l’inférence en production — avancé

> Objectif : concevoir et valider une pile d’inférence sous contraintes de qualité, latence, débit, mémoire et coût.

<!-- coverage:tokenization -->
## Exactitude et débit du tokenizer

Figez la révision du tokenizer avec celle du modèle et hachez les artefacts. Validez les identifiants des tokens spéciaux, le gabarit de chat, la normalisation Unicode, le sens de troncature et la longueur maximale. Mesurez séparément le débit CPU du tokenizer : à fort trafic, le prétraitement et la validation JSON peuvent devenir un goulot même si le modèle tourne sur GPU.

Budgétez les entrées multimodales dans les unités natives : tokens texte, patchs visuels, trames audio et tokens vidéo. Le nombre de caractères n’est pas une mesure de capacité.

<!-- coverage:cpu-vs-gpu -->
## Placement matériel et goulots

Le prefill est parallèle et intensif en calcul ; le décodage est séquentiel et souvent limité par la bande passante mémoire. Le batching continu améliore l’utilisation globale en mélangeant les séquences actives, mais peut dégrader la latence de queue si l’ordonnancement n’est pas borné.

Comparez CPU, GPU et placement hybride avec les mêmes artefacts et charges. Incluez la localité NUMA et les canaux mémoire côté CPU, la capacité et la bande passante VRAM côté GPU, puis le trafic PCIe/NVLink en cas d’offload ou de parallélisme tensoriel. Les noyaux réellement disponibles comptent plus que les FLOPS théoriques.

Le parallélisme tensoriel, pipeline ou expert ajoute communications et modes de panne. Préférez un appareil unique s’il atteint l’objectif de service.

<!-- coverage:quantization -->
## La quantification comme livraison sous contrôle qualité

Distinguez quantification des poids, poids et activations, et cache KV. AWQ protège des canaux importants ; GPTQ minimise une erreur après entraînement ; GGUF est un écosystème de fichiers et runtimes avec plusieurs schémas, pas un algorithme unique. FP8 et INT8 dépendent fortement de l’accélérateur et des noyaux.

Porte de livraison :

1. figer modèle, tokenizer, prompts et jeu d’évaluation ;
2. comparer référence et candidat sur succès métier, calibration, sécurité, appels d’outils et formats ;
3. tester mémoire et latence au contexte et à la concurrence cibles ;
4. segmenter les régressions par langue et difficulté ;
5. déployer en canari et conserver le retour arrière.

Un fichier plus petit ne prouve pas une latence plus faible. La déquantification ou une opération non optimisée peut ralentir le modèle.

<!-- coverage:kv-cache -->
## Architecture et optimisation du cache KV

La mémoire KV suit les tokens actifs et le nombre de têtes KV. GQA/MQA réduisent les têtes ; un cache quantifié réduit les octets par élément avec un risque qualité. L’attention paginée stocke le cache par blocs pour réduire la fragmentation. Le batching continu remplit le calcul au fil des arrivées et fins de séquences.

Le cache de préfixe réutilise les blocs KV de préfixes identiques, utile pour un prompt système stable. La clé doit inclure tout ce qui change l’état calculé : révision du modèle, adaptateur, tokens, positions et configuration pertinente. La réutilisation entre clients est une frontière de sécurité.

FlashAttention optimise le calcul et les accès mémoire de l’attention ; ce n’est pas le KV cache. Le décodage spéculatif fait proposer des tokens par un petit modèle puis les vérifie avec le modèle cible.

Télémétrie attendue :

- blocs KV alloués et utilisés ;
- taux de hit et longueur de préfixe réutilisée ;
- préemptions, évictions et recalculs ;
- tokens en attente et actifs ;
- p50/p95/p99 TTFT et ITL par longueur d’entrée ;
- débit et qualité par profil de quantification.

## Expérience de capacité

1. Figer les révisions et hashes du modèle, tokenizer, runtime et artefacts.
2. Tester des entrées de 512, 4k et la limite longue visée.
3. Tester des sorties de 64 et 512 tokens, concurrence 1, 8 et 32.
4. Relever RAM/VRAM, cache, débit, TTFT, ITL et erreurs.
5. Exécuter la même évaluation métier pour chaque précision.
6. Limiter les admissions avant l’OOM selon la capacité mesurée.

## Questions de revue

- Le goulot est-il le calcul prefill, la bande passante decode, la mémoire KV, le tokenizer CPU ou le réseau ?
- La quantification améliore-t-elle l’objectif réel sans régression inacceptable ?
- Les comparaisons CPU/GPU utilisent-elles la même qualité et la même charge ?
- La réutilisation de préfixe est-elle sûre entre utilisateurs et révisions ?
- Le déploiement peut-il revenir à une référence vérifiée ?
