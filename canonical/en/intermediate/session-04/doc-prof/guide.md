# Trainer’s Guide — Session 4 (Intermediate level)
## RAG: give memory to the model

**Program:** Applied AI — Yann Isola
**Duration:** 2 hours
**Audience:** professionals who have followed sessions 1 to 3 (embeddings, context window, prompting)
**Source module:** Module 3, part 1

---

## 1. Educational objectives

At the end of the session, each participant should be able to:

1. **Explain** why the knowledge of an LLM (Large Language Model) is limited: frozen at the cut-off date, public only, stored in a compressed manner and with losses in the weights of the model.
2. **Describe** the principle of RAG (Retrieval-Augmented Generation): transform each question into an “open book exam”.
3. **Draw** the two pipelines: ingestion (offline) and query (online), with their respective stages.
4. **Make chunking decisions**: chunk size, overlap, structure cutting, entire tables.
5. **Diagnose** a RAG failure: distinguish a recovery error (bad chunks, missing document) from a generation error (model hallucination).

---

## 2. Prerequisites and materials

| Element | Detail |
|---|---|
| Participant prerequisites | Session 1 (embeddings: meaning becomes geometry), Session 2-3 (context, prompting) |
| Training material | Video projector, session slides, interactive web page `webpage/index.html` (works offline) |
| Participant materials | Laptop recommended for exercises 2 and 3 (paper possible) |
| Documents to print | Worksheet (1 per person), quiz (1 per person), 5 exit tickets |

**Pre-session check:** open `webpage/index.html` in a browser, test the RAG pipeline simulator and the chunking viewer. No internet connection required.

---

## 3. Timed course (120 minutes)

### Block A — The problem: a frozen memory (0:00 → 0:20, 20 min)

| Time | Activity | Slides |
|---|---|---|
| 0:00–0:05 | Home + express reminder Session 1: “meaning becomes geometry” (embeddings) | 1–3 |
| 0:05–0:15 | The three limits of the memory of an LLM | 4–7 |
| 0:15–0:20 | Mini-demo: question about a fictitious internal fact → the model cannot know | 8 |

**Trainer notes:**

- Open with a question to the group: *“If I ask a model the amount of your remaining leave, what will he say? »* Expected answers: he doesn't know, or worse, he's making it up. Both cases illustrate the problem.
- Hammer the **three limits**:
1. **Fixed**: knowledge stops on the training cutoff date (*knowledge cutoff*). Anything later does not exist for the model.
2. **Public**: the model was trained on public data. Your internal documents, contracts, procedures, tickets — never seen before.
3. **Lossy**: even public knowledge is stored *lossy* (lossyly compressed) in weights. Analogy: the model has “read” Wikipedia but cannot recite it word for word — like you after reading a book ten years ago.
- Central analogy to install now: **closed memory exam vs open book exam**. The LLM alone = student who takes the dissertation exam.The RAG = we give him the right to bring the right documents.
- Frequent trap: participants think that *fine-tuning* (partial re-training) is the solution to inject knowledge. Note the objection on the board, come back to it at the end of block B: fine-tuning learns *behaviors* (style, format), not reliable and up-to-date *facts*; it is expensive and must be redone for each document update. The RAG updates the index in seconds.

---

### Block B — The principle of RAG and the two pipelines (0:20 → 0:55, 35 min)

| Time | Activity | Slides |
|---|---|---|
| 0:20–0:30 | Definition of RAG + overview of both pipelines | 9–11 |
| 0:30–0:40 | Ingestion pipeline (offline): slice → vectorize → index | 12–14 |
| 0:40–0:50 | Query pipeline (inline): vectorize the question → retrieve k chunks → assemble the prompt → generate | 15–17 |
| 0:50–0:55 | Interactive demo: pipeline simulator on web page | 17 |

**Trainer notes:**

- **Define each term on first use** — course rule:
- RAG = *Retrieval-Augmented Generation*, Generation Augmented by Recovery.
- Chunk = fragment of document (we will keep the English word, standard in the profession, by translating it once: “piece”).
- Embedding = vector embedding, seen in Session 1: a text becomes a point in a geometric space where proximity = similarity of meaning.
- Top-k = the k closest results (k is a number we choose, often 3 to 10 ⚠).
- **Insist on the temporal separation of the two pipelines**:
- *Ingestion*: is done **once** (then each time the documents are updated), **offline**, without a user. This is the preparation of the library.
- *Query*: is done **with each question**, **online**, in a few hundred milliseconds ⚠. This is the library consultation.
- Diagram on the board (do it by hand, even if it is in the slides — the gesture helps memorize):```
INGESTION (hors ligne, une fois)
Documents → Découpage en chunks → Embedding de chaque chunk → Index vectoriel

REQUÊTE (en ligne, à chaque question)
Question → Embedding de la question → Recherche des k chunks les plus proches
        → Assemblage du prompt (instruction + chunks + question) → Génération
```- **Conceptual key point**: the question and the chunks live in *the same geometric space*. This is why “search for chunks close to the question” makes sense. Link explicitly to Session 1.
- Concrete example to be given orally from start to finish: *“What is the teleworking policy for new hires? »*
1. The question becomes a vector.
2. The index returns 4 chunks: two extracts from the internal regulations, an extract from the 2025 teleworking agreement, an extract from the onboarding guide.
3. The assembled prompt: “Answer only from the following context. [4 chunks] Question: …”
4. The model generates a response citing the telework agreement.
- **Demo** (5 min): project `webpage/index.html`, “Pipeline simulator” tab. Type a question, go through the 4 steps one by one. Ask the group to predict which chunks will come out before clicking.

---

### Break (0:55 → 1:05, 10 min)

---

### Block C — Chunking decisions and metadata (1:05 → 1:30, 25 min)

| Time | Activity | Slides |
|---|---|---|
| 1:05–1:15 | Chunking: size, overlap, structure, tables | 18–21 |
| 1:15–1:20 | Metadata: source, section, date, access level | 22 |
| 1:20–1:30 | Exercise 1 in pairs: strategy for cutting up a real document | — |

**Trainer notes:**

- **Chunking is the #1 quality lever of a RAG.** Tell it like it is.
- The four decisions:
1. **Size**: typically 300 to 800 tokens ⚠ (reminder: 1 token ≈ 0.75 words in English, a little less in French ⚠). Too small = the chunk loses its context (“he” — who is that, “he”?). Too big = the chunk mixes several subjects and its embedding becomes a fuzzy average.
2. **Overlap**: make the chunks overlap by 10 to 20% ⚠ so as not to cut information right at the border.
3. **Cut out on structure**: titles, sections, paragraphs — never in the middle of a sentence. A chunk = ideally a unit of meaning.
4. **Whole tables**: never cut a table in two. A table row without its header is unreadable (example: “42 | 15% | yes” — what are we talking about?).
- Analogy: divide a book into revision sheets. A good sheet is self-contained (understandable on its own), neither too short nor too long, and does not cut a conjugation table in two.
- **Metadata**: each chunk carries a label — *source* (which document), *section*, *date*, *access level*. Three uses:
- **Filtering** before searching: “only search in HR documents after 2024”.
- **Citations**: The answer can point to the source document — essential for trust and verification.
- **Security**: a salesperson must not retrieve chunks from the payroll file. The filter by access level is done **at recovery**, not after generation.
- **Exercise 1** (10 min, pairs): see exercise sheet. Distribute the extract of the document provided. Circulate between pairs. Express debrief: 2 pairs present their division, compare the choices on the integrated table.

---

### Block D — Hybrid search and failure modes (1:30 → 1:50, 20 min)

| Time | Activity | Slides |
|---|---|---|
| 1:30–1:38 | Hybrid search: vectors + keywords | 23–24 |
| 1:38–1:48 | Failure Modes: Blame the Recovery, Not the Model | 25–27 |
| 1:48–1:50 | “Answer only from context” + elegant refusal | 28 |

**Trainer notes:**- **Hybrid search**: embeddings capture the *meaning*, but miss the *exact strings*. Striking example to give: search for “error REF-2024-8812” — semantically, this code “means nothing”, its embedding is close to any other code. A search by keywords (BM25 type, classic lexical search algorithm) finds it instantly. Other cases: rare proper names, product references, legal article numbers. **Solution: combine the two** and merge the results.
- **Failure modes — the most important message of the session:** when a RAG responds poorly, the reflex is to blame the model. In the majority of cases ⚠, it is the *recovery* that has failed:
1. **Bad chunks retrieved**: the question was ambiguous, or the chunks were poorly cut, or k too small. The model generates from off-topic context → off-topic response. The model did its job with bad ingredients.
2. **Missing document**: the information was never ingested. No model can find what is not in the index.
- Analogy: the cook (model) and the clerk (recovery). If the dish is a failure because the clerk brought salt instead of sugar, changing the cook will not solve anything.
- Practical consequence: **always inspect the recovered chunks before accusing the model.** This is the first reflex for debugging a RAG.
- **The framing instruction**: “Answer only from the context provided. If the answer isn't there, say so. » Two effects:
- Significantly reduces hallucinations (the model no longer fills with its internal memory).
- Allows **elegant refusal**: “I can't find this information in the documents provided” is a *good* answer — infinitely better than a plausible invention. Say it explicitly: in a corporate RAG, an honest refusal is a success, not a failure.

---

### Block E — Quiz, summary, exit tickets (1:50 → 2:00, 10 min)

| Time | Activity |
|---|---|
| 1:50–1:56 | Quiz (10 multiple choice questions, quick collective or independent correction) |
| 1:56–1:59 | Summary: the 5 ideas to remember |
| 1:59–2:00 | Exit tickets |

**The 5 ideas to remember (to project or dictate):**
1. The memory of an LLM is fixed, public and with losses → the RAG makes the exam “open book”.
2. Two pipelines: ingestion (offline) and query (online).
3. Chunking is lever #1: 300–800 tokens ⚠, overlap, structural cutting, entire tables.
4. Hybrid = vectors (meaning) + keywords (exact codes).
5. When RAG fails, suspect recovery first — inspect chunks before blaming the model.

---

## 4. Exit tickets (5 questions)

Distribute one ticket per participant (only one question each, rotating), answer in 1–2 sentences, pick up at exit. Objective: measure actual understanding, not grade.

**Ticket 1.** Name the three limits of knowing a language model alone, without RAG.
*Expected: frozen on the cut-off date; only public; stored with losses in weight.*

**Ticket 2.** What is the difference between the ingestion pipeline and the query pipeline? When does each execute?
*Expected: ingestion = offline, preparation (slicing, embedding, indexing), once / with each update; query = inline, for each question (question embedding, retrieval, prompt assembly, generation).***Ticket 3.** Why should you never cut an array in two when chunking? Give an example of what would happen.
*Expected: a line separated from its header becomes unintelligible; ex. « 42 | 15%” without knowing what the columns represent.*

**Ticket 4.** Your RAG gives a wrong answer. What is your first diagnostic reflex, and why?
*Expected: inspect retrieved chunks; the most common cause is faulty retrieval (bad chunks or document missing from the index), not the model.*

**Ticket 5.** Why do we combine vector search and keyword search (hybrid search)? Give an example of a query that vectors alone would miss.
*Expected: vectors capture meaning but miss exact strings; ex. a product code “REF-2024-8812”, a rare proper name, an article number.*

---

## 5. Anticipated difficulties and solutions

| Difficulty | Parade |
|---|---|
| “Why not just put all the documents in the prompt?” » | Limited and expensive context window; quality which deteriorates with a very long context; cost per request. The RAG selects the relevant one. |
| Confusing chunk embedding / question embedding | Remember: same embedding model, same space. This is the condition for proximity to have meaning. |
| “Fine-tuning would do the same” | Fine-tuning = behavior, not actions; expensive; obsolete with each documentary update; no citations; no access control. |
| Participants lost on “lossy” | Analogy of the book read ten years ago: we retain the idea, not the exact text. |
| Over-optimism (“RAG solves hallucinations”) | No: it reduces them with good framing, but poor recovery produces bad responses. The RAG shifts the problem to the quality of recovery. |

---

## 6. Extensions (if the group is fast)

- Discuss the choice of k: small k = risk of missing the information; large k = noise in context and cost. Common values ​​3–10 ⚠.
- Evoking *reranking* (re-ordering of chunks recovered by a second model) as a classic improvement — will be explored in greater detail in the following session.
- Open question: "Which documents from your company would you put in a RAG first, and which metadata would be critical?" »