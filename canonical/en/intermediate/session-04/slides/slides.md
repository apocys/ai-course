---
title: "Session 4 — RAG: giving memory to the model"
author: "Applied AI · Yann Isola"
theme: "Palette: ink #1A2230 · teal #0F7A6C · copper #B4612A · light #E9F6F3 · bg #F4F7F6"
---

# Slide 1 — Title

## RAG: give memory to the model
**Applied AI · Intermediate level · Session 4 · 2 h**

RAG = *Retrieval-Augmented Generation* — Generation Augmented by Recovery

> **Notes:** Welcome. Announce the common thread: at the end of the session, everyone will be able to draw a complete RAG pipeline and diagnose why a RAG responds poorly. Remember that this session builds directly on Session 1 (embeddings).

---

# Slide 2 — What you will be able to do in 2 hours

1. Explain the **three limits** of an LLM memory
2. Draw the **two pipelines** of the RAG (ingestion / request)
3. Make **chunking decisions**
4. Justify **hybrid research**
5. **Diagnose** a failing RAG — without wrongly blaming the model

> **Notes:** LLM = Large Language Model — redefine even if the group knows. Each objective corresponds to a block of the session.

---

# Slide 3 — Reminder Session 1: meaning becomes geometry

- Embedding transforms a text into a **vector** (list of numbers)
- Texts with a close meaning → **near points** in space
- “leave” and “vacation”: neighbors. “holidays” and “SQL server”: distant

> **Notes:** Ask the group for 30 seconds: “Who can redefine an embedding for me? ". This reminder is the foundation of the entire session — vector recovery is ONLY geometry. Without that, the rest is voodoo.

---

# Slide 4 — Thought experiment

## “How many vacation days do I have left? »

What does a language model alone answer?

❌ He doesn’t know… or worse: **he’s inventing**

> **Notes:** Let the group respond. The two outcomes (admission of ignorance / plausible invention) illustrate the problem. Continue: WHY can't he know? → next slide.

---

# Slide 5 — Limit n°1: a frozen memory

- Knowledge ends on the **cutoff date** of the training (*knowledge cutoff*)
- Any subsequent event **does not exist** for the model
- Example: an internal reorganization of March 2026 is invisible for a model trained before

> **Notes:** Analogy: a printed newspaper — excellent on the day, never updated afterwards. Point out that re-training a model costs millions ⚠: we don't do it to refresh facts.

---

# Slide 6 — Limit n°2: a public memory

- Training on **public** data (web, books, code, etc.)
- Your contracts, procedures, tickets, internal wikis: **never seen**
- The model does not know your business — by construction

> **Notes:** This is the most important limit in a professional context. Question to the group: “What documents from YOUR daily life has a model never seen? » — list 3-4 concrete examples, we will reuse them in the chunking block.

---

# Slide 7 — Limit no. 3: a memory with losses

- Knowledge is stored **compressed, with losses** (*lossy*) in weights
- The model has “read” Wikipedia… but cannot **recite** it
- Like you with a book read ten years ago: the idea remains, the exact text does not

> **Notes:** This is the least intuitive limit. Consequence: even on the public, the model can distort details (dates, numbers, names). Hence the plausible hallucinations. The three limits together justify the RAG.

---# Slide 8 — Mini-demo: the wall

**Question to the model (without RAG):** “What is the procedure for reimbursement of expenses at [fictitious company]? »

Answer: generic, invented, or refusal.

**The model passes a closed memory exam.**

> **Notes:** Live demo if a model is available offline, otherwise captures in support. Install the expression “closed memory exam” — the RAG will be “open book”.

---

# Slide 9 — The idea of RAG

## Turn every question into an open book exam

**RAG = Retrieval-Augmented Generation**
(Generation Augmented by Recovery)

Instead of relying on model memory:
we **find** the right documents, we **give** them to the model, he **responds with**.

> **Notes:** THE pivot slide. We do not modify the model, we do not re-train it: we enrich its prompt at the time of the question. The model remains the same — it is its context that changes.

---

# Slide 10 — Why not put everything in the prompt?

- Context window **limited** (and your documents = thousands of pages)
- Very long context = quality which **degrades** + cost per request which explodes
- The RAG **selects**: only the relevant passages enter the prompt

> **Notes:** Frequent objection to defusing right away. Analogy: to answer an exam question, you don't bring the entire library — you bring the 3 correct cards.

---

# Slide 11 — Overview: two pipelines

| | **Ingestion** | **Query** |
|---|---|---|
| When | Offline, Upstream | Online, with every question |
| Frequency | Once + updates | Thousands of times a day |
| Role | Prepare the library | Consult the library |

> **Notes:** Fundamental temporal separation — participants systematically confuse them. Ingestion is done WITHOUT user; the query takes place in a few hundred milliseconds ⚠.

---

# Slide 12 — Ingestion pipeline (1/3): cut

**Documents → chunks**

- An entire document = too big, too heterogeneous
- We cut it into fragments of **300 to 800 tokens ⚠**
- Each chunk = ideally **a unit of meaning**

> **Notes:** Reminder: 1 token ≈ 0.75 words in English, a little less in French ⚠. The word “chunk” will remain in English (trade standard) – translate it once: “piece”. The fine cutting decisions arrive at block C.

---

# Slide 13 — Ingestion pipeline (2/3): vectorize

**Each chunk → one embedding**

- The meaning of each chunk becomes a **point in space** (Session 1)
- Chunks of close direction → neighboring points

> **Notes:** Insist: this is the SAME mechanism as in Session 1, applied to each piece of document. A corpus of 10,000 chunks = 10,000 points in a space of several hundred dimensions ⚠.

---

# Slide 14 — Ingestion pipeline (3/3): index

**Vectors → a vector index**

- Specialized database to quickly answer: “what are the k points closest to this one?” »
- Result of ingestion: a **library searchable by sense**

> **Notes:** Do not go into the details of implementing vector bases — outside the scope. Remember the function: search for nearest neighbors, fast, on a large scale.

---

# Slide 15 — Request pipeline (1/2)

**To each question:**

1. **Vectorize the question** — with the *same* embedding model as the chunks
2. **Recover** the nearest **k chunks** (k ≈ 3 to 10 ⚠)> **Notes:** Key conceptual point: question and chunks must live in the SAME space, otherwise "close" means nothing. Two different embedding models = two incompatible spaces. On k: small = risk of missing the information; big = noise + cost.

---

# Slide 16 — Request pipeline (2/2)

3. **Assemble the prompt**:```
Instruction : « Réponds uniquement à partir du contexte. »
+ Contexte : [chunk 1] [chunk 2] [chunk 3]
+ Question de l'utilisateur
```4. **Generate**: the model responds **open book**, citing its sources

> **Notes:** Show that there is NO magic: RAG is prompt assembly. The model does not “connect” to anything — it reads what is put in front of it, nothing more.

---

# Slide 17 — Demo: the pipeline simulator

🖥️ `webpage/index.html` — **RAG Pipeline Simulator** tab

Question → embedding → top-3 retrieval → assembled prompt → cited answer

> **Notes:** 5 minutes. Type “How many days of teleworking per week?” ". Before each step, ask the group to PREDICTE what will come out. End with the trap question “pricing policy for NGOs” → elegant refusal (teasing from Block D). Then pause.

---

# Slide 18 — Chunking: lever n°1

## The quality of a RAG is first determined by cutting

4 decisions:
**size** · **overlap** · **structure** · **tables**

> **Notes:** Resume after break. Showing the color: a mediocre RAG almost always has mediocre chunking. Red thread analogy: cutting a book into revision sheets.

---

# Slide 19 — Decision 1 & 2: size and overlap

- **Too small**: “It must be validated first. » — who, “he”? The chunk has lost its context
- **Too large**: several subjects mixed → “medium” embedding, blurry, poorly recovered
- **Good range: 300–800 tokens ⚠**
- **10–20% overlap ⚠**: no information dies cut off at the border

> **Notes:** Demo the chunking viewer (tab 2): fixed tiny size → orphan sentences; then enable overlap and show the copper highlighted area.

---

# Slide 20 — Decision 3: cut on the structure

- Cut on **headings, sections, paragraphs** — never in full sentence
- A chunk = an **autonomous** unit of meaning
- Tip: prefix each chunk with its breadcrumbs
(“Chapter 4 > Export > Supported formats”)

> **Notes:** Breadcrumbs make the chunk understandable on its own AND improve its retrieval (the words in the title count in the embedding). Show the “structural” strategy in the viewer: sections remain intact.

---

# Slide 21 — Decision 4: tables remain whole

A line cut from its header:

> “130 € / night | Named invoice » — **what are we talking about?**

**Rule: one table = never cut.** Entire table + its introductory sentence = one chunk.

> **Notes:** Deliberately striking example. In the viewer, the “fixed size” strategy cuts the scale table right in the middle — show it. Real cases: price scales, compatibility matrices, HR scales.

---

# Slide 22 — Metadata: the label of each chunk

Each chunk carries: **source · section · date · access level**

| Usage | Example |
|---|---|
| **Filtering** | “search only in HR docs ≥ 2024” |
| **Quotes** | the answer points to the source document — verifiable |
| **Security** | a salesperson does not retrieve chunks from the payroll file |

> **Notes:** Emphasize security: the filter by access level applies TO RECOVERY, never after generation (if the chunk enters the prompt, the information can leak into the response). Quotes = condition of trust in business. Start exercise 1 just after this slide.

---

# Slide 23 — Vectors miss exact codes

Search for “error **REF-2024-8812**”:- Semantically, this code “means nothing”
- Its embedding ≈ that of **REF-2024-8811**, **ERR-4471**, any code
- Vector search returns…anything

> **Notes:** Shock demo to the similarity explorer (tab 3): click ERR-4471 vs ERR-4472 → similarity almost 1 while they designate different things. Other victims: rare proper names, product references, legal article numbers.

---

# Slide 24 — The solution: hybrid search

**Vectors** (the meaning) **+ keywords** (the exact) → fusion of results

- Vectorial: “paternity leave” finds “birth leave”
- Lexical (type BM25): “ERR-4471” found **exactly**, for sure
- The standard for serious RAGs: **both, combined**

> **Notes:** BM25 = classic keyword search algorithm (cite it without detailing it). Message: vectorial and lexical are not competitors but complementary — each makes up for the other's blind spots.

---

# Slide 25 — When RAG fails… who is guilty?

## Wrong reflex: “the model is hallucinating, let’s change the model”

## Correct reflex: **first inspect the recovered chunks**

In the majority of cases ⚠, the fault is the **recovery**, not the model.

> **Notes:** THE operational message of the session. Analogy of the cook and the clerk: if the clerk brings salt instead of sugar, changing the cook will not save the dessert.

---

# Slide 26 — Failure mode 1: bad chunks recovered

- Ambiguous question, faulty chunking, or k too small
- Model receives **off-topic** context → responds off-topic
- **The model worked well… with bad ingredients**

Fixes: re-trim, adjust k, rephrase, hybrid

> **Notes:** Example: “withdrawal period” question → chunks recovered on electronic signature and archiving. The answer will be inevitably wrong, whatever the model. This is incident A of exercise 3.

---

# Slide 27 — Failure mode 2: missing document

- The information was **never ingested**
- No model can find what is not in the index
- Example: the 2025 leave amendment never indexed → the RAG cites the expired 2022 agreement

Fixes: index update process, date metadata, source age alert

> **Notes:** Vicious case: the answer seems sourced and clean — it's just outdated. Hence the importance of date metadata and a re-ingest process with each document update.

---

# Slide 28 — Framing and elegant refusal

**Instruction:** “Answer **only** from the context provided. If the answer isn't there, **say so**. »

- Cuts off access to internal memory → fewer hallucinations
- “I cannot find this information in the documents provided” = **a good answer**

## An honest refusal is better than a plausible invention.

> **Notes:** In business, elegant refusal is a criterion of quality, not a failure. It triggers the right human action: check if the document exists, ingest it, reformulate. Link to the “NGO question” demo of the simulator.

---

# Slide 29 — Summary: the 5 ideas to remember

1. LLM memory: **fixed, public, with losses** → RAG = open book
2. **Two pipelines**: ingestion (offline) / query (online)
3. **Chunking = leverage #1**: 300–800 tokens ⚠, overlap, structure, entire tables
4. **Hybrid**: vectors (meaning) + keywords (exact)
5.Failure ? **Inspect chunks first** — fetch before model

> **Notes:** Have each point rephrased by a different participant. These are the 5 expected responses to exit tickets.

---

# Slide 30 — Quiz, exit tickets & next session

- 📝 Quiz: 10 questions, 6 minutes
- 🎫 Exit ticket: 1 question, 2 sentences, to be returned when leaving
- **Session 5:** evaluate and improve a RAG — measure the quality of recovery, reranking, advanced pitfalls

> **Notes:** Distribute quizzes then tickets. Teasing session 5: “you know how to build a RAG; Next time, you'll know how to prove it works — and fix it when it doesn't. » Collect tickets at the door.