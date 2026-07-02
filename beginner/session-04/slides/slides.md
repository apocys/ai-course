---
marp: true
theme: default
paginate: true
style: |
  section {
    background: #F4F7F6;
    color: #1A2230;
    font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  }
  h1, h2 { color: #0F7A6C; }
  strong { color: #B4612A; }
  blockquote {
    background: #E9F6F3;
    border-left: 6px solid #0F7A6C;
    padding: 0.6em 1em;
    border-radius: 6px;
  }
  section.lead {
    background: #1A2230;
    color: #E9F6F3;
  }
  section.lead h1 { color: #E9F6F3; }
  section.lead h2 { color: #0F7A6C; }
---

<!-- _class: lead -->

# 🗣️ L'art de parler à l'IA
## Le prompting

**Applied AI — Niveau Débutant 🟢 — Session 4**
Yann Isola

---

# 🔮 Expérience de départ

Même IA. Même sujet. Deux questions :

> **A :** « Parle-moi des volcans. »

> **B :** « Tu es un guide de musée qui parle à des enfants de 10 ans. Explique une éruption en 5 étapes numérotées, avec une comparaison amusante par étape. Maximum 10 lignes. »

**Qu'est-ce qui a changé ? Pas l'IA. La question.** 🎯

---

# 📋 Au programme aujourd'hui

1. C'est quoi un **prompt** ?
2. La recette : les **5 ingrédients** d'un bon prompt
3. Les **techniques magiques** : listes, tableaux, rôles, contraintes
4. **Itérer** : améliorer sa demande, c'est normal !
5. **Chaîner** : découper les grosses demandes
6. 🏆 Le grand **concours de prompts**

---

# 💬 C'est quoi, un prompt ?

> Un **prompt** = le message que vous envoyez à l'IA.
> Une question, une consigne, une instruction.

- Mot anglais qui veut dire « invite » / « instruction »
- C'est **tout ce que l'IA sait** de ce que vous voulez
- Elle ne lit **pas dans vos pensées** 🔮❌

---

# 🍕 L'analogie du restaurant

**Client 1 :** « Je veux manger. »
→ Le serveur apporte… n'importe quoi. 🤷

**Client 2 :** « Une pizza margherita, pâte fine, sans olives, s'il vous plaît. »
→ Exactement ce qu'il voulait. 😋

**L'IA est un serveur ultra-doué… mais pas devin.**

---

# 🗑️ « Garbage in, garbage out »

*(« Déchets en entrée, déchets en sortie »)*

- Question **floue** → réponse **floue**
- Question **précise** → réponse **précise**

> Un mauvais résultat, ce n'est pas toujours la faute de l'IA.
> C'est souvent la faute… du **prompt** ! 😅

Bonne nouvelle : **ça s'apprend.** Et c'est aujourd'hui.

---

<!-- _class: lead -->

# 🧑‍🍳 La recette du prompt parfait

## Les 5 ingrédients

---

# 🌍 Ingrédient 1 : le CONTEXTE

**« Voici ma situation »**

Ce que l'IA doit savoir sur vous et votre besoin.

> « Je suis en 5ème et j'ai un exposé sur les abeilles vendredi. »

Sans contexte, l'IA répond « en moyenne », pour personne en particulier.

---

# 🎭 Ingrédient 2 : le RÔLE

**« Tu es… »**

Le personnage que l'IA doit jouer.

> « Tu es un professeur de SVT passionné par les abeilles. »

- Change le **ton**, le **vocabulaire**, les **exemples**
- Un des leviers les plus puissants du prompting !

---

# 🎭 Démo : le pouvoir du rôle

Même question : *« Explique-moi les fractions »*

| Rôle | Résultat |
|---|---|
| *(aucun)* | Réponse standard, ton neutre |
| « Prof de maths de 6ème » | Simple, pédagogue, exemples scolaires |
| « Chef pâtissier » | Fractions expliquées avec des gâteaux 🍰 |

**Trois réponses radicalement différentes !**

---

# 🎯 Ingrédient 3 : la TÂCHE

**« Fais ceci »** — avec un **verbe d'action précis** :

- **Explique**-moi…
- **Résume**-moi…
- **Compare**…
- **Corrige**…
- **Invente**…
- **Liste**…

> « Explique comment les abeilles fabriquent le miel. »

---

# 📐 Ingrédient 4 : le FORMAT

**« Présente-le comme ça »**

- Liste à puces
- **Tableau** avec des colonnes
- Étapes **numérotées**
- Texte court / dialogue / poème…

> « Sous forme de 5 étapes numérotées. »

---

# 🚧 Ingrédient 5 : les CONTRAINTES

**« Avec ces limites »**

- « En **3 phrases** maximum »
- « Pour un **enfant de 10 ans** »
- « Avec des **emojis** » 😄
- « **Sans** mots compliqués »
- « Sur un ton **drôle** / **sérieux** »

**La contrainte sculpte la réponse.** 🗿

---

# 🧩 Tout assemblé !

> « **🌍 Je suis en 5ème et je prépare un exposé sur les abeilles.**
> **🎭 Tu es un professeur de SVT passionné.**
> **🎯 Explique-moi comment les abeilles fabriquent le miel,**
> **📐 en 5 étapes numérotées,**
> **🚧 avec des phrases simples et un emoji par étape.** »

Pas besoin des 5 à chaque fois — mais plus il y en a, mieux c'est !

---

# ✨ Les mots magiques

À demander sans modération :

- « Fais-moi une **liste** de… »
- « Présente ça dans un **tableau** avec les colonnes… »
- « Explique en **étapes numérotées** »
- « **Résume en 3 phrases** »
- « Donne un **exemple** pour chaque point »

**Structure demandée = réponse claire.** 📊

---

# 🔁 Itérer : c'est NORMAL de recommencer

La première réponse n'est pas parfaite ? **Personne ne réussit du premier coup** — même les pros !

- « Trop long → **résume en 5 lignes**. »
- « Trop compliqué → **explique comme si j'avais 10 ans**. »
- « Bien, mais **donne des exemples concrets**. »
- « Recommence avec un **ton plus drôle**. »

L'IA se souvient de la conversation : **inutile de tout répéter.**

---

# 🗿 L'analogie du sculpteur

- **1er prompt** → un bloc grossier
- **Chaque relance** → un coup de ciseau
- **À la fin** → exactement la forme voulue

> Parler à l'IA, ce n'est pas une question unique.
> C'est une **conversation**. 💬

---

# ⛓️ Le chaînage de prompts

**Découper une grande demande en petites étapes**, comme les maillons d'une chaîne.

❌ « Fais-moi tout mon exposé sur les dauphins. »

✅ Maillon par maillon :
1. « Donne-moi **5 idées de plan**. »
2. « **Développe** le plan n°2. »
3. « Rédige **l'introduction**, 5 phrases max. »
4. « Propose **3 questions** que la classe pourrait poser. »

---

# ⛓️ Pourquoi chaîner ?

| Tout d'un coup 😰 | Étape par étape 😎 |
|---|---|
| On subit le résultat | On **garde le contrôle** |
| Réponse moyenne partout | Chaque étape est **soignée** |
| On copie sans comprendre | On **comprend** ce qu'on construit |

⚠ Les outils s'améliorent vite, mais le chaînage reste la méthode la plus fiable pour débuter.

---

# ⚠️ Un bon prompt ne fait pas tout !

Même avec un prompt parfait :

- L'IA peut **se tromper** (les hallucinations, souvenez-vous !)
- Elle peut inventer des détails avec assurance
- **On vérifie toujours** les informations importantes

> Bon prompt = plus de chances d'une bonne réponse.
> Pas une garantie. 🎲

---

# 🔒 Réflexe sécurité

Dans un prompt, on ne met **jamais** :

- 🚫 Son nom complet + adresse
- 🚫 Ses mots de passe
- 🚫 Des infos privées sur soi ou les autres

> Un prompt, c'est un message envoyé sur Internet.
> **On réfléchit avant d'écrire.**

---

<!-- _class: lead -->

# 🏆 Le concours de prompts !

## À vous de jouer

---

# 🏆 Règles du concours

1. **Équipes de 2-3**
2. Un **défi commun** est annoncé
3. Chaque équipe écrit son prompt **sur papier** (5 min)
4. On teste tous les prompts **en direct** 🎬
5. La classe **vote** pour la meilleure **réponse**
6. On analyse le prompt gagnant : combien d'ingrédients sur 5 ?

**Que le meilleur prompt gagne !** 🥇

---

# 📝 À retenir (l'essentiel)

1. **Prompt** = l'instruction qu'on donne à l'IA
2. Question floue → réponse floue (**garbage in, garbage out**)
3. La recette : **Contexte 🌍 Rôle 🎭 Tâche 🎯 Format 📐 Contraintes 🚧**
4. Mots magiques : **liste, tableau, étapes, « en X phrases »**
5. **Itérer, c'est normal** — on précise, on affine
6. Grosses demandes → **une étape à la fois** ⛓️
7. Bon prompt ou pas : **on vérifie toujours** ✅

---

<!-- _class: lead -->

# 🚀 La prochaine fois…

## Vous savez parler à l'IA.
## Découvrons maintenant tout ce qu'elle sait faire !

**Merci ! Des questions ?** 🙋

*Applied AI — Yann Isola — Session 4/10*
