# Quiz — Session 3 : Le langage des machines 🟢

**Programme :** Applied AI — Niveau Débutant · Instructeur : Yann Isola
**10 questions · une seule bonne réponse par question · corrigé en fin de document**

---

**Q1. Quand vous envoyez un message à une IA, que « voit »-elle réellement ?**

- A. Vos mots, exactement comme vous les avez écrits
- B. Une suite de nombres correspondant à des morceaux de texte
- C. Une image de votre écran
- D. Le son de votre voix

---

**Q2. Qu'est-ce qu'un token ?**

- A. Une pièce de monnaie virtuelle pour payer l'IA
- B. Un mot de passe de sécurité
- C. Un morceau de texte (mot entier, bout de mot ou ponctuation) que l'IA traite d'un coup
- D. Le nom du robot qui répond aux questions

---

**Q3. Le mot « aujourd'hui » sera probablement découpé par l'IA en…**

- A. Un seul token, comme tous les mots
- B. Plusieurs tokens, par exemple `aujourd` + `'` + `hui`
- C. Vingt-six tokens, un par lettre de l'alphabet
- D. Zéro token : l'IA ignore les mots avec apostrophe

---

**Q4. Pourquoi l'IA découpe-t-elle les mots en morceaux au lieu de numéroter chaque mot du dictionnaire ?**

- A. Parce que les morceaux se recombinent comme des LEGO et permettent de gérer même les mots jamais vus
- B. Parce que les ordinateurs n'aiment pas les mots longs
- C. Pour rendre les réponses plus lentes et réfléchies
- D. Parce que c'est une loi internationale

---

**Q5. Un embedding, c'est l'idée de…**

- A. Cacher des messages secrets dans le texte
- B. Transformer chaque mot en coordonnées, où les mots proches en sens sont proches sur la carte
- C. Compresser le texte pour qu'il prenne moins de place
- D. Traduire automatiquement le texte en anglais

---

**Q6. Dans la célèbre « équation des mots », roi − homme + femme donne un résultat proche de…**

- A. Château
- B. Prince
- C. Reine
- D. Couronne

---

**Q7. La fenêtre de contexte d'une IA, c'est…**

- A. La petite fenêtre de discussion sur l'écran
- B. Sa mémoire de travail : tout ce qu'elle peut « garder en tête » d'un coup, mesuré en tokens
- C. Sa mémoire infinie de toutes les conversations du monde
- D. Le temps qu'elle met à répondre

---

**Q8. Votre conversation avec l'IA devient très, très longue. Que risque-t-il de se passer ?**

- A. L'IA devient de plus en plus intelligente
- B. L'IA peut « oublier » ce qui a été dit au début, car cela sort de sa fenêtre de contexte
- C. L'ordinateur explose
- D. Rien, l'IA se souvient de tout pour toujours

---

**Q9. L'IA vous cite un livre avec son titre, son auteur et sa date… mais ce livre n'existe pas. Comment appelle-t-on ce phénomène, et pourquoi se produit-il ?**

- A. Un bug d'écran : il suffit de redémarrer l'ordinateur
- B. Un mensonge : l'IA veut vous tromper volontairement
- C. Une hallucination : l'IA produit le texte le plus *plausible*, pas forcément le plus *vrai*
- D. Un virus informatique attrapé sur Internet

---

**Q10. Vous voulez que l'IA traduise fidèlement un document important. Quelle température est la plus adaptée ?**

- A. Une température basse, pour des réponses fiables et prévisibles
- B. Une température très haute, pour une traduction pleine de surprises
- C. La température n'existe pas pour les IA
- D. 37,2 °C, comme le corps humain

---

---

## ✅ Corrigé et explications

| # | Réponse | Explication éclair |
|---|---------|--------------------|
| Q1 | **B** | L'IA ne voit jamais vos lettres : le texte est converti en numéros de tokens avant tout calcul. |
| Q2 | **C** | Un token = une brique de texte. Parfois un mot entier (« chat »), parfois un morceau (« intelli » + « gence »), parfois une ponctuation. |
| Q3 | **B** | Les mots composés ou avec apostrophe sont souvent découpés en plusieurs tokens. ⚠ Le découpage exact varie selon les modèles. |
| Q4 | **A** | Impossible de numéroter toutes les formes possibles (conjugaisons, pluriels, mots inventés). Les morceaux se recombinent à l'infini. |
| Q5 | **B** | Embedding = coordonnées de sens. « Chat » et « chien » sont voisins sur la carte ; « chat » et « facture » sont loin. |
| Q6 | **C** | La direction « masculin → féminin » est une flèche sur la carte : roi − homme + femme ≈ reine. 👑 |
| Q7 | **B** | C'est sa mémoire de travail, limitée et mesurée en tokens. Grande, mais pas infinie. |
| Q8 | **B** | Ce qui sort de la fenêtre est oublié — comme une feuille qui tombe d'une table trop pleine. |
| Q9 | **C** | L'IA calcule la suite la plus probable, pas la plus vraie. Pas d'intention de tromper : c'est une hallucination, et ça se vérifie ! |
| Q10 | **A** | Tâche de précision = température basse. La créativité (température haute), c'est pour le brainstorming et la poésie. |

**Barème suggéré :** 1 point par bonne réponse.
- 9–10 : 🏆 Tokeniseur d'élite — la machine n'a plus de secrets pour vous
- 7–8 : 🥈 Très solide — quelques tokens à consolider
- 5–6 : 🥉 Bonne base — relire les parties fenêtre de contexte et hallucinations
- < 5 : 🔁 On refait un tour de la page interactive et ça repart !
