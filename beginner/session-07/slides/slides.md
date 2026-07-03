---
marp: true
theme: default
paginate: true
title: "Applied AI — Session 7 : L'IA dans la vraie vie"
author: "Yann Isola"
style: |
  :root {
    --sk-dark: #1A2230;
    --sk-teal: #0F7A6C;
    --sk-copper: #B4612A;
    --sk-mint: #E9F6F3;
    --sk-bg: #F4F7F6;
  }
  section {
    background: var(--sk-bg);
    color: var(--sk-dark);
    font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  }
  h1, h2 { color: var(--sk-teal); }
  strong { color: var(--sk-copper); }
  blockquote {
    background: var(--sk-mint);
    border-left: 6px solid var(--sk-teal);
    padding: 0.6em 1em;
  }
  table { font-size: 0.85em; }
  section.lead {
    background: var(--sk-dark);
    color: var(--sk-mint);
  }
  section.lead h1 { color: var(--sk-mint); }
  section.lead h2 { color: var(--sk-teal); }
---

<!-- _class: lead -->

# 🌍 L'IA dans la vraie vie

## Applied AI — Niveau Débutant · Session 7

**Yann Isola**

*Aujourd'hui, on part en voyage :
le tour du monde des endroits où l'IA travaille déjà.*

---

# Embarquement immédiat 🗺

**8 escales** au programme :

🏥 Santé · 🚗 Transports · 🎓 Éducation · 🌾 Agriculture
🎬 Divertissement · 🔬 Science · 💰 Finance · 🌍 Environnement

Puis :
⚖ **Les limites** — ce que l'IA ne sait PAS faire
🚀 **Grand final** — vous inventez VOTRE application IA (pitch de 2 min !)

---

# Avant de décoller… 🤔

> **L'IA vous a-t-elle déjà rendu service AUJOURD'HUI ?**

- Regardé la **météo** ce matin ? ✅ IA
- Suivi un itinéraire **Maps/Waze** ? ✅ IA
- Boîte mail sans **spam** ? ✅ IA
- Une vidéo **recommandée** ? ✅ IA
- Payé par **carte** ? ✅ une IA a vérifié la fraude en quelques millisecondes

**L'IA n'est pas « le futur ». Elle est déjà partout — discrète et invisible.**

---

<!-- _class: lead -->

# Escale 1 🏥

## La santé

*Des yeux qui ne fatiguent jamais*

---

# 🏥 Le diagnostic assisté

Un radiologue voit **des centaines d'images par jour**. À la 300ᵉ, l'œil fatigue.
Une IA analyse la 300ᵉ avec la même attention que la 1ʳᵉ.

**Comment elle a appris ?** Comme pour les chats (session 2) :
des **centaines de milliers de radios** étiquetées par des médecins → l'IA repère les motifs.

- Cancers du sein sur mammographies
- Mélanomes sur photos de peau
- Lésions sur scanners

> ⚖ L'IA **signale** les zones suspectes. Le **médecin décide**. Toujours.

---

# 🏥 Découvrir des médicaments

Trouver un médicament = trouver **une clé qui rentre dans une serrure** 🔑
Problème : des **milliards de milliards** de clés possibles…

**L'IA simule** des millions de molécules → propose les meilleures candidates
→ les chercheurs ne testent que le top de la liste. **Des années gagnées.**

⭐ **La star : AlphaFold** — a prédit la forme 3D de **+200 millions de protéines**,
un casse-tête vieux de 50 ans. Prix Nobel de chimie 2024. ⚠

---

# 🏥 Et au quotidien

- ⌚ Montres connectées : détection d'anomalies du **rythme cardiaque**
- 🚨 Surveillance des patients à l'hôpital : l'IA **alerte l'équipe** avant une dégradation
- 💊 Rappels de médicaments, détection de chutes

> **Sondage éclair :** une IA qui lit vos radios, vous dites oui ?
> Une IA qui décide seule du traitement… ? 😬

---

<!-- _class: lead -->

# Escale 2 🚗

## Les transports

*Qui tient (vraiment) le volant ?*

---

# 🚗 Voitures autonomes : les 5 niveaux ⚠

| Niveau | Qui conduit ? | Exemple |
|---|---|---|
| **1** | L'humain, aidé sur UNE chose | Régulateur adaptatif |
| **2** | L'humain, vitesse + direction assistées | La plupart des « autopilotes » actuels |
| **3** | La voiture, sous conditions | Bouchons d'autoroute, rares modèles |
| **4** | La voiture, dans une zone définie | Robotaxis (quelques villes) |
| **5** | La voiture, partout, toujours | **N'existe pas encore !** |

**Mythe à casser :** « c'est pour dans 5 ans »… répété depuis 10 ans. 😅

---

# 🚗 Pourquoi le niveau 5 est si dur ?

Conduire, c'est facile à **99 %**.
Mais le dernier **1 %**…

- 🚧 Travaux imprévus
- 👮 Un agent qui fait des gestes
- ⚽ Un ballon qui traverse

> **L'IA excelle dans le prévisible.
> Beaucoup moins dans l'imprévu.**
> *(Retenez ça — on y revient !)*

Et aussi : 🌐 trafic optimisé (feux intelligents, Waze : chaque téléphone = un capteur !)
📦 livraison par **drones** : réel mais limité — ex. Zipline livre du sang au Rwanda ⚠

---

<!-- _class: lead -->

# Escales 3 & 4 🎓🌾

## L'éducation et l'agriculture

---

# 🎓 L'IA à l'école

1. **Tutorat personnalisé** — un prof particulier 24h/24, qui ne s'agace jamais et s'adapte à VOTRE niveau ⚠
2. **Correction automatique** — le prof gagne du temps sur le répétitif → plus de temps pour l'humain
3. **Détection des difficultés** — l'IA repère TÔT qu'un élève bloque (ex : les fractions) et alerte l'enseignant

> 🤔 **Débat :** une IA pourrait-elle remplacer votre prof préféré ?
> Elle explique… mais elle ne **motive** pas, ne **rassure** pas, ne **croit pas en vous**.

---

# 🌾 L'IA en bottes de caoutchouc

1. **Drones de surveillance** 🛸 — photos des champs → l'IA repère : ici il manque d'eau, là une zone jaunit
2. **Prédiction des récoltes** — météo + sols + satellites → planifier et anticiper
3. **Détection des maladies** 🍃 — une photo de feuille → diagnostic, même sans agronome à 100 km

**= « agriculture de précision »**
Moins d'eau, moins de pesticides, plus de rendement. 🌍

---

<!-- _class: lead -->

# Escales 5 & 6 🎬🔬

## Le divertissement et la science

---

# 🎬 L'IA du canapé

1. **Recommandations** — Netflix, Spotify, TikTok : l'IA prédit ce qui vous plaira
   *(souvenez-vous des bulles de filtre, session 6 !)*
2. **Jeux vidéo** 🎮 — personnages animés, difficulté adaptative, mondes générés ⚠
3. **Cinéma** 🎥 — rajeunissement d'acteurs, foules numériques, doublages synchronisés

> Qui a déjà passé 10 minutes à scroller… ce que l'IA avait choisi pour lui ? 🙋

---

# 🔬 L'IA super-assistante des chercheurs

1. **Nouvelles molécules & matériaux** — meilleures batteries, panneaux solaires plus efficaces
2. **Climat** 🌡 — digérer des montagnes de données pour affiner les modèles et prévoir les extrêmes
3. **Espace** 🚀 — tri de millions d'images de télescopes (exoplanètes trouvées dans des données déjà vues par des humains !), rovers martiens qui choisissent leur chemin

> Humain + IA = équipe gagnante.
> Les volontaires classent des galaxies → l'IA apprend → elle classe les millions restantes.

---

<!-- _class: lead -->

# Escales 7 & 8 💰🌍

## La finance et l'environnement

---

# 💰 L'IA et votre argent

1. **Détection de fraude** 🛡 — l'IA connaît VOS habitudes ; paiement bizarre à 3 h du matin à l'étranger → bloqué en millisecondes
2. **Trading algorithmique** 📈 — une grande partie des ordres en bourse passe par des programmes ultra-rapides
   ⚠ revers : les « krachs éclair » quand les algos s'emballent. **Vitesse ≠ sagesse.**
3. **Chatbots bancaires** 💬 — parfaits pour le simple, frustrants pour le compliqué
   → le fameux bouton *« parler à un conseiller »* 😉

---

# 🌍 L'IA au chevet de la planète

1. **Déforestation** 🌳 — satellites + IA = alerte quasi en temps réel quand des arbres disparaissent (avant : des mois de retard !)
2. **Météo** ⛅ — les IA récentes prédisent à 10 jours plus vite — et souvent mieux — que les superordinateurs classiques ⚠
3. **Énergie** ⚡ — refroidissement des data centers (−40 % chez Google ⚠), équilibrage des réseaux, intégration du solaire et de l'éolien

> ⚖ **Honnêteté oblige :** l'IA consomme elle-même beaucoup d'énergie.
> Elle est une partie de la solution… ET une partie du problème.

---

<!-- _class: lead -->

# ⚖ Dernière escale

## Ce que l'IA ne sait PAS faire

---

# La règle d'or 🥇

> # « L'IA ne remplace pas l'humain —
> # elle l'**assiste**. »

Le même schéma, partout :

| Secteur | L'IA… | L'humain… |
|---|---|---|
| 🏥 Santé | signale | **décide** |
| 🚗 Transports | assiste | **reste responsable** |
| 🎓 Éducation | explique | **motive et accompagne** |
| 💰 Finance | alerte | **gère le délicat** |

---

# Les 3 zones rouges de l'IA 🚫

1. **Le contexte et le bon sens** 🧭
   Ironie, coutumes, sous-entendus… Une IA de recrutement a reproduit les discriminations de ses données passées (cas Amazon, 2018).

2. **Les émotions vraies** ❤
   Elle peut *simuler* l'empathie — elle ne **ressent** rien. Consoler, annoncer, négocier : humain.

3. **La créativité pure et l'imprévu** 💡
   Elle **recombine** ce qui existe. Inventer un genre nouveau, réagir au jamais-vu : elle cale.

---

# La phrase à retenir 📌

> **L'IA est imbattable sur le répétitif, le massif et le rapide.**
> **L'humain reste imbattable sur le contexte, l'émotion et l'inédit.**
> **Les meilleures équipes combinent les deux.**

🎮 *À vous de jouer : l'impact-mètre !*
Pour chaque tâche, placez le curseur entre
« l'IA excelle » ⟷ « l'humain est irremplaçable »

---

<!-- _class: lead -->

# 🚀 Grand final

## Inventez VOTRE application IA

*Pitch de 2 minutes — comme une vraie start-up*

---

# 🛠 Le canevas du pitch

1. **LE PROBLÈME** — réel, concret. Qui en souffre ?
2. **MA SOLUTION IA** — en UNE phrase
3. **LES DONNÉES** — de quoi mon IA apprend-elle ? Vie privée ?
4. **CE QUE L'HUMAIN GARDE** — quelle décision reste humaine ?
5. **NOM + SLOGAN** — qui claque ! ✨

⏱ **2 minutes chrono.** À 2:00 pile : applaudissements, même en pleine phrase.

> La question qui tue (préparez-vous) :
> *« Et qu'est-ce que l'humain garde dans ton système ? »*

---

# Ce qu'on retient aujourd'hui 🎒

- 🏥 L'IA **détecte** des cancers, **accélère** les médicaments — le médecin décide
- 🚗 Niveaux 1 à 5 : le niveau **5 n'existe pas encore**
- 🎓🌾 Tutorat personnalisé, agriculture de précision
- 🎬🔬 Recommandations, effets spéciaux, AlphaFold, exploration spatiale
- 💰🌍 Fraude détectée en millisecondes, forêts surveillées par satellite
- ⚖ **Règle d'or : l'IA assiste, l'humain décide**
- 🚫 Ses zones rouges : contexte, émotions, créativité pure

---

<!-- _class: lead -->

# La prochaine fois… 🧭

## Éthique, vie privée et règles du jeu

*Un outil aussi puissant mérite des garde-fous.
On en parle à la session 8 !*

**Défi de la semaine :** notez 3 moments où vous croisez de l'IA
sans y avoir pensé avant ce cours. 🏆

*Merci ! 🎭*
