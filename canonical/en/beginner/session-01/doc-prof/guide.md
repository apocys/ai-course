# Teacher's Guide — Session 1 🟢
## “What is artificial intelligence? »

**Program:** Applied AI — Beginner Level (from 12 years old, general public)
**Instructor:** Yann Isola
**Duration:** 2 hours (with breaks and practical activities)
**Prerequisites:** None. Zero. Nada. That's the goal!

---

## 🎯 Educational objectives

At the end of this session, each participant should be able to:

1. **Define AI in your own words** — “a program that learns from examples instead of following rules written one by one”
2. **Cite 3 key moments** in the history of AI (among: Turing, ELIZA, Deep Blue, AlphaGo, ChatGPT)
3. **Distinguish the 3 types of AI**: narrow (today), general (science fiction), superintelligence (debate)
4. **Explain the cycle**: data → learning → prediction
5. **Spotting AI in your daily life** (at least 5 examples)
6. **Destroying 3 common myths** about AI
7. **Having your first real conversation** with a chatbot, with a critical eye

> 💡 **Philosophy of the session:** we don't train engineers today. We ignite a spark of curiosity. If a participant leaves saying “ah, actually it’s not magic, and it’s even more interesting than I thought”, it’s a win.

---

## 📋 Materials required

- [ ] Video projector + slides (`slides/slides.md`)
- [ ] Interactive web page (`webpage/index.html`) — works **offline**, open in a browser
- [ ] 1 device for 1-2 participants with access to a chatbot (ChatGPT, Le Chat de Mistral, Claude, Gemini…) — provide accounts or access without an account
- [ ] Printed cards for the game “AI or not AI? » (optional, the digital version is on the web page)
- [ ] Sheets + pens for the timeline activity
- [ ] Whiteboard or flipchart

**Plan B without internet:** the entire session works offline EXCEPT the chatbot activity (part 7). In this case, use the “simulated ELIZA” demonstration: the teacher plays the chatbot on the board following simple rules (rephrase the student's sentence in question). It’s even an excellent educational exercise!

---

## ⏱️ Unfolded minute by minute (120 min)

| Time | Duration | Sequence |
|-------|-------|----------|
| 0:00 | 10 mins | 1. Icebreaker: “What is AI for you?” » |
| 0:10 | 15 mins | 2. Simple definition + the big idea |
| 0:25 | 15 mins | 3. A brief history of AI (interactive timeline) |
| 0:40 | 10 mins | 4. The 3 types of AI |
| 0:50 | 10 mins | ☕ PAUSE |
| 1:00 | 15 mins | 5. How it works: data → learning → prediction |
| 1:15 | 10 mins | 6. Game “AI or not AI?” » (interactive web page) |
| 1:25 | 20 mins | 7. Practical activity: first conversation with a chatbot |
| 1:45 | 10 mins | 8. Myths vs reality + AI professions |
| 1:55 | 5 mins | 9. Quick quiz + conclusion |

---

## 1. Icebreaker (10 min) — “What is AI for you?” »

**Format:** quick round table OR post-its on the board.

Ask the question: **“When I say “artificial intelligence”, what is the FIRST image that comes to mind? »**

Typical responses to expect (and note on the board, we'll come back to that):
- 🤖 Robots (Terminator, Wall-E…)
- 💬 ChatGPT
- 🧠 A computer brain
- 😱 “It will replace us”
- ✨ “It’s magic / I don’t know how it works”

**Animation Tip:** DO NOT correct ANYTHING at this point. Write everything down.At the end of the session, return to this board and ask, “What would we keep?” What would we cross out? » This is the best indicator of learning of the day.

**Second quick question:** “Who has ever used an AI today?” Raise your hand. »
→ Usually 2-3 hands are raised. Then ask: “Who used a GPS?” Watched a recommended video? Used autocorrect? » → all hands go up. **First “wow” moment: you’ve all been using AI for years without knowing it.**

---

## 2. Simple definition (15 min)

### The big idea to get across

Write these two approaches on the board:

**Classic program:**
> A human writes ALL the rules.
> “IF the email contains “won 1 million” THEN it’s spam. »
> Problem: impossible to write a rule for each case.

**Artificial intelligence:**
> THOUSANDS of examples are shown in the program (“that’s spam, that’s not, that’s yes…”)
> and **he finds the rules on his own**.

### Definition to remember (to copy/repeat)

> 🎯 **AI (Artificial Intelligence) is a program that learns from data (examples), instead of being programmed rule by rule.**

### Key analogy: learning to ride a bike 🚲

“Has anyone learned to ride a bike by reading a 500-page rule book? No. You got on it, you fell, you did it again, and your brain adjusted. AI learns the same: by example and error, not by manual. »

**Vocabulary to be introduced naturally (without jargon):**
- **AI** = Artificial Intelligence
- **ML** = Machine Learning, in French “automatic learning” — this is the main technique used by modern AI to learn from examples
- **Data** = the examples given to the machine (photos, texts, sounds, figures, etc.)

**Prompt question for lively groups:** “So if the AI learns from examples… what happens if the examples are bad?” » → Plant the seed of critical thinking (we harvest in sequence 8).

---

## 3. Short history of AI (15 min)

Use the **animated timeline of the web page** (“The great adventure of AI” section) or the slides.

### The 5 dates to tell like stories (not like dates!)

**1950 — Alan Turing asks THE question 🇬🇧**
Tell us: English mathematician, hero of the Second World War (he helped break the Nazi secret codes — Enigma machine). In 1950, he published an article with a crazy question for the time: *“Can machines think? »* He suggests a game: if you chat with someone in writing without knowing if they're a human or a machine, and you can't guess... does that count as "thinking"? This is the famous **Turing test**.
*Important anecdote: at the time, a “computer” was less powerful than a school calculator.*

**1966 — ELIZA, the first chatbot 💬**
A researcher from MIT (Massachusetts Institute of Technology, a large American university), Joseph Weizenbaum, created ELIZA: a program that imitates a psychologist. He just **rephrases** your sentences: “I’m sad” → “Why do you say you’re sad?” » Very stupid tip… and yet people confided in ELIZA for hours! Weizenbaum himself was frightened by this.
*Lesson: Humans easily attribute intelligence to what speaks.***1997 — Deep Blue beats Kasparov in chess ♟️**
Garry Kasparov, considered the best chess player in history, loses against the Deep Blue computer from IBM (International Business Machines, American computer giant). Global shock. But be careful: Deep Blue was not “thinking”, it was calculating around 200 million positions per second ⚠. Brute force, not learning.

**2016 — AlphaGo beats Lee Sedol in the game of go 🀄**
Go: an ancient Chinese game, much more complex than chess — there are more possible positions in go than there are atoms in the observable universe ⚠. Impossible to calculate everything. AlphaGo (created by DeepMind, a company acquired by Google) **learned** by analyzing millions of games, then playing against itself. In the 2nd game, he plays the famous "move 37", a move so strange that experts thought it was bugged... before realizing that it was a stroke of genius that no human would have dared.
*Wow moment: AI surprised its own creators.*

**2022 — ChatGPT: AI is coming to every pocket 🚀**
OpenAI launches ChatGPT (GPT = Generative Pre-trained Transformer - just remember: a program trained on huge amounts of text to predict the next words). 100 million users in 2 months ⚠ — the fastest adoption in technology history at the time. For the first time, anyone can chat with an AI.

### Mini-activity (in the frieze game)

Deal out 5 cards (or use the reordering game on the web page / exercise 2): participants put the events in order. 3 minutes, in pairs.

---

## 4. The 3 types of AI (10 min)

Draw 3 boxes on the board:

| | **Narrow AI** 🎯 | **General AI** 🧠 | **Superintelligence** 🌌 |
|---|---|---|---|
| It's what ? | Very strong on ONE task | As versatile as a human | Surpasses humans in everything |
| Does it exist? | ✅ Yes, everywhere | ❌ No — science fiction (for now) | ❌ No — philosophical debate |
| Example | Translate, recognize a face, play go | The movie robot that does everything | SF stories |

**Analogy that works:** “Today’s AI is like an Olympic swimming champion… who doesn’t know how to walk. AlphaGo crushes humans at Go, but it can't play tic-tac-toe, add up, or say hello. Each AI = a single talent. »

**Point of caution:** some participants will ask “but ChatGPT can do lots of things, right? ". Good question! Answer: ChatGPT is very good at ONE task — producing plausible text. Everything he “does” goes through this. It's not general AI, although it sometimes looks like it. Researchers are also debating where to place the cursor.

---

## ☕ BREAK (10 min)

Leave the web page open for free access: the curious will play with the frieze during the break. It’s intentional.

---

## 5. How it works: data → learning → prediction (15 min)

### The central analogy: learning to recognize cats 🐱

Tell this story (it structures the ENTIRE rest of the course):

> “How did you learn to recognize a cat when you were a baby? No one gave you the definition: “mammal with four legs, whiskers, pointy ears…”. No. We showed you cats. Again and again. “Look, a cat!” And one day you saw a never-before-seen cat — red, tailless, huge — and you said “cat!”Your brain had figured out the pattern on its own. »

**AI does exactly the same, in 3 steps:**

1. **📦 DATA** — We give him thousands of photos labeled: “cat” / “not cat”
2. **🧠 LEARNING** — The program looks for patterns: ear shapes, mustaches, eyes... It makes a mistake, we correct it, it adjusts. Millions of times. Very quickly.
3. **🔮 PREDICTION** — We show him a never-before-seen photo → he says “97% cat”. This is a **prediction**, not a certainty!

### Participatory demonstration (5 min) — “You are the AI”

Board game: draw (or project) simple scribbles. Announce: “I will train you. » Show 4 drawings by giving the label: “this is a *blorp*”, “this is not a *blorp*”… (for example: *blorps* all have points, non-blorps are round — don’t say it!). Then show a 5th drawing: “Blorp or not blorp? »
→ The group guesses. Ask: “How did you know?” Nobody gave you the rule! » **You have just experienced machine learning from the inside.**

### The 3 key messages to hammer home

- Without data, no AI. Data is the fuel.
- The AI ​​finds **statistical patterns**, it does not “understand” like us.
- A prediction can be wrong. Always.

---

## 6. Game “AI or not AI?” » (10 mins)

Launch the interactive game from the web page (`webpage/index.html`, “AI or not AI?” section). As a whole class or in teams: we display an everyday situation, we vote (raised hands, or “left = AI / right = not AI” while moving), then we reveal.

Situations covered (with subtleties to comment):
- Netflix offers you a series → **AI** (recommendation based on millions of profiles)
- Your phone corrects “slaut” to “hi” → **AI** (language model that predicts the desired word)
- Your calculator is 347 × 89 → **NOT AI** (fixed rules, no learning — and it never makes a mistake, unlike AI!)
- Waze helps you avoid a traffic jam → **AI** (traffic prediction based on data from millions of drivers)
- Your oven timer rings after 30 min → **NOT IA** (simple countdown)
- Your photo filter puts rabbit ears on you → **AI** (facial recognition: it must *find* your face)
- The automatic supermarket door opens → **NOT AI** (simple motion sensor — classic trap!)
- Spotify creates your “Discoveries of the week” playlist → **IA**
- Shazam recognizes a song → **AI** (learned sound patterns)
- A red light turns green after 45 seconds → **NOT AI** (timer)… except “smart” lights which adapt to the traffic! Good opportunity to show that the border is moving.

**Rule of thumb to give:** “Did you learn from examples?” Could it be wrong? If yes to both → probably AI. »

---

## 7. Practical activity: first conversation with a chatbot (20 min)

**This is THE highlight of the session.** Objective: to move from “wow, it’s magical” to “interesting, I see what it can do and where it’s cracking”.

**Organization:** pairs, 1 device per pair. Use the Guided Sheet for Exercise 3 (`exercises/exercises.md`).

### The 4 missions (approximately 5 min each)

**Mission 1 — Get to know each other 👋**
Ask the chatbot: “Who are you?” How do you work? Do you think? »
→ Observe: he replies that he is a program, that he does not think like a human.**Mission 2 — Amaze him 🌟**
Ask for something creative: “Write a poem about my pirate dog”, “Explain black holes to a 6 year old”…
→ Objective: see the power. Guaranteed “wow” moment.

**Mission 3 — Trap him 🕵️**
Try to make him make a mistake: questions about very recent events, twisted calculations, absurd questions (“How many “r”s in strawberries?”, “Which is heavier: a kilo of feathers or a kilo of iron?” with trick variations), asking him for information on invented people.
→ Objective: see the limits. He can invent with total aplomb — we call it a **hallucination**.

**Mission 4 — The Reverse Turing Test 🎭**
Ask: "Pretend you're human and try to convince me you're not an AI." »
→ Discussion: is it convincing? For what ? Would Turing be impressed?

### Group debriefing (5 min — NEVER skip it)

Three questions on the board:
1. “What impressed you the most?” »
2. “Where have you seen him make mistakes or make things up?” »
3. “Does the chatbot *think*?” » → perfect transition to myths.

**Point of security vigilance (to be stated explicitly):** never give personal information (full name, address, school, etc.) to a chatbot. Conversations can be saved.

---

## 8. Myths vs reality + professions (10 min)

Use the **flip cards** on the web page, or do it orally in “True or false?” mode. ".

### Myth 1: “AI thinks like us” ❌
Reality: it calculates probabilities and identifies patterns. ChatGPT predicts the next most likely word — brilliantly — but has no awareness, desires, or understanding of the world. The parrot that says “hello” does not wish you a good day.

### Myth 2: “AI will replace everyone” 🤔 (nuanced)
Reality: AI is transforming jobs more than eliminating them altogether. It replaces **tasks** (repetitive, predictable), rarely **entire jobs**. Historically, big technologies have displaced work and created new professions (who had heard of “community manager” in 1990?). But yes, certain professions change quickly, and it is a real social issue. The best defense: understand the tool — exactly what you're doing today.

### Myth 3: “AI is infallible” ❌
Fact: AI is often wrong — and the worst part is that it is confidently wrong. Chatbot hallucinations, facial recognition errors, biases inherited from data. Golden rule to note: **an AI response is verified, it cannot be taken at its word.**

### AI professions (3 min, opening)

- **Data scientist**: the detective who makes the data speak
- **ML Engineer** (Machine Learning): the one who builds and trains the models
- **Prompt engineer** (“request engineer”): the specialist who knows how to *talk* to AI to get the best out of it — a profession that did not exist before 2022!
- **AI ethicist**: the one who asks himself “is it fair?” is it dangerous? who is responsible? » — philosophers and jurists welcome!

Message: **AI is not just for math people.** We need creative people, literary people, the curious, the skeptical.

---

## 9. Flash quiz + conclusion (5 min)- Launch 3-4 quiz questions (`quiz/quiz.md`) freehand, in fast and festive mode.
- **Return to the icebreaker board**: “Look at what you were thinking 2 hours ago. What are we correcting? »
- Suggested ending sentence: *“AI is neither magical nor monstrous. It’s a tool — a powerful, imperfect, fascinating tool. And now you know how he learns. Next time, we'll look under the hood. »*

**Homework (optional and fun):** “By the next session, write down 5 moments when you come across an AI in your day. The most surprising wins. »

---

## 🧯 Teacher FAQ — common trick questions

**“Can AI become evil like in Terminator? »**
→ Today's AI has neither will nor objectives of its own. The real current risks are more boring but very real: errors, bias, misinformation, malicious use by humans. The long-term risks are debated by the researchers themselves — an open question, honesty required.

**“How does ChatGPT know so much?” »**
→ It has been trained on enormous quantities of texts (websites, books, articles). He does not “know”: he has memorized statistical patterns in this text. This is why he can invent: he produces the plausible, not the true.

**“Does AI have feelings?” »**
→ No. She can *write* "I'm happy for you" because that's what a human would write in this context. Simulation, not emotion. (ELIZA, 1966: already the same misunderstanding!)

**“What is the difference between AI and robot? »**
→ The robot is the (mechanical) body. AI is possibly the brain (software). There are robots without AI (repeating factory arm) and AI without robots (ChatGPT has no body).

**“Why do we say that AI has biases? »**
→ It learns from data produced by humans. If the data contains biases or gaps, AI reproduces them — sometimes by amplifying them. Simple example: an AI trained only on photos of ginger cats will say that a black cat is not a cat.

---

## ✅ End of session checklist

- [ ] The icebreaker table has been revisited
- [ ] Each participant has spoken to a chatbot at least once
- [ ] The golden rule “we verify, we don’t take our word for it” has been said at least twice
- [ ] The message “data → learning → prediction” has been repeated at least 3 times
- [ ] No one walks away thinking AI is magical — or terrifying