# Systèmes d’inférence — intermédiaire

> Objectif : transformer les notions de tokenisation, matériel, quantification et cache KV en estimations de déploiement et en plan de benchmark.

<!-- coverage:tokenization -->
## Tokenisation et forme de la charge

Utilisez le tokenizer exact associé au checkpoint. Son vocabulaire et sa normalisation modifient la longueur de séquence, la troncature, les tokens spéciaux, le coût multilingue et la fiabilité des sorties structurées. Le checkpoint et le tokenizer forment une paire compatible ; une mauvaise paire peut rendre le modèle inutilisable.

Séparez deux phases :

- le **prefill** traite tous les tokens d’entrée en parallèle et profite généralement du débit GPU ;
- le **decode** produit les tokens successivement, relit les poids et le cache KV, et dépend souvent de la bande passante mémoire.

Mesurez les tokens d’entrée et de sortie, le temps jusqu’au premier token (TTFT), la latence entre tokens (ITL) et les tokens par seconde. Une latence moyenne unique masque ces goulots différents.

<!-- coverage:cpu-vs-gpu -->
## CPU, GPU et offload hybride

Le CPU est rationnel pour les petits modèles quantifiés, un faible trafic, la périphérie, beaucoup de RAM système ou un GPU qui resterait inoccupé. Le GPU gagne souvent pour les grands calculs tensoriels, les modèles plus grands, le batching et la concurrence, à condition que le runtime dispose de noyaux optimisés.

Une estimation minimale des poids est :

`mémoire des poids ≈ nombre de paramètres × bits par poids / 8`

Elle exclut le cache KV, les activations, les buffers et les surcoûts d’allocation. Mesurez la mémoire résidente réelle.

Un runtime hybride peut placer certaines couches sur le GPU et garder les autres en RAM. Cela augmente la capacité, mais les transferts PCIe peuvent réduire le débit. Testez la requête complète, pas seulement un noyau.

<!-- coverage:quantization -->
## Formats de quantification et validation

Les choix courants incluent FP16/BF16, INT8 et des formats de poids 4 bits. GPTQ, AWQ, les variantes GGUF et bitsandbytes ciblent des runtimes et matériels différents. Le nom du format ne garantit ni compatibilité ni accélération.

Évaluez au minimum :

1. la qualité métier face au modèle non quantifié ;
2. la validité des sorties structurées et appels d’outils ;
3. TTFT et débit de génération ;
4. la mémoire maximale au contexte et à la concurrence visés ;
5. le temps de chargement à froid.

La quantification des poids ne réduit pas forcément le cache KV. Un contexte ou une concurrence plus élevée peut consommer toute la marge récupérée.

<!-- coverage:kv-cache -->
## Dimensionnement du cache KV

Pour l’attention multi-têtes standard, une estimation conceptuelle est :

`octets KV ≈ séquences actives × tokens × couches × 2 × têtes KV × dimension de tête × octets par élément`

Le facteur 2 correspond aux clés et valeurs. La disposition exacte dépend de l’architecture et du runtime. MQA et GQA réduisent le nombre de têtes KV et peuvent réduire la mémoire.

Conséquences :

- les contextes longs augmentent la mémoire par requête ;
- la concurrence multiplie la demande ;
- le cache de préfixe aide seulement si les préfixes sont réellement identiques ;
- l’allocation paginée réduit la fragmentation, pas la quantité d’information à conserver ;
- éviction et recalcul protègent la capacité au prix de latence.

## Benchmark reproductible

Figez les révisions du modèle, du tokenizer et du runtime, le hash du fichier quantifié et le matériel. Après échauffement, testez des entrées courtes et longues avec une concurrence de 1, 4 et 16. Relevez p50/p95 TTFT, ITL, débit, pic RAM/VRAM, énergie si possible et qualité métier.

Ne comparez pas CPU et GPU avec des modèles ou longueurs de sortie différents. Une démo isolée ne prouve pas la capacité en production.

## Exercice de déploiement

Servez un modèle 7B avec 4 000 tokens d’entrée et 500 de sortie. Comparez CPU 4 bits, GPU FP16, GPU 4 bits et API hébergée. Recommandez une option pour peu de trafic et une autre pour 20 utilisateurs simultanés. Ajoutez un seuil de retour arrière si la qualité baisse.
