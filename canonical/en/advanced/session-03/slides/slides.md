---
marp:true
theme:default
paginate: true
style: |
:root { --ink:#1A2230; --teal:#0F7A6C; --copper:#B4612A; --teal-light:#E9F6F3; --bg:#F4F7F6; }
section { background: var(--bg); color: var(--ink); font-family: "Segoe UI", system-ui, sans-serif; }
h1, h2 { color: var(--teal); }
strong { color: var(--copper); }
code { background: var(--teal-light); color: var(--ink); }
pre code { background: var(--ink); color: #E6EDF3; }
blockquote { border-left: 5px solid var(--copper); padding-left: 14px; color: #4A5568; }
table { font-size: 0.85em; }
---

<!-- _class: lead -->

#Claude Agent SDK
## Building agentic systems in production

**Applied AI — Advanced level · Session 3**
Yann Isola · Preparation *Claude Certified Architect*

---

## Slide 2 — Session Objectives

At the end of the 2 hours, you will know:

1. **Describe** the SDK architecture: `Agent`, `Runner`, tools, handoffs, guardrails, hooks, context
2. **Implement** typed tools with `@tool`
3. **Design** handoffs and justify the choice vs. tool call
4. **Install** entry/exit guardrails
5. **Orchestrate** coordinator, pipeline, parallel execution
6. **Manage** errors, timeouts, fallbacks

> SDK = Software Development Kit

---

## Slide 3 — Why a dedicated SDK?

Calling the API (Application Programming Interface) “by hand” requires rewriting:

- the sending loop → tool call detection → execution → reinjection → iteration
- serialization of tool diagrams
- management of errors, retries, timeouts
- multi-agent orchestration

**The SDK is not magic: it is the agentic loop from session 1, packaged and equipped for production.**

---

## Slide 4 — The 7 bricks of the SDK

| Brick | Role |
|---|---|
| `Agent` | Configuration: name, model, instructions, tools |
| `Runner` | **The execution loop** |
| `@tool` | Python functions → model capabilities |
| Handoffs | Transfer of control between agents |
| Guardrails | Validation before/after the model |
| Hooks | Lifecycle callbacks (audit, metrics) |
| Typed context | Shared, invisible state of the model |

---

## Slide 5 — The class `Agent`

```python
from claude_agent_sdk import Agent

agent_support = Agent(
    name="support-client",           # routage, logs, handoffs
    model="claude-sonnet-4-5",       # ⚠ identifiant volatile
    instructions=(
        "Tu es l'agent support d'Acme. Réponds en français. "
        "Cite toujours la source interne utilisée."
    ),
    tools=[chercher_kb, creer_ticket],
)
```

`instructions` = **the behavioral contract**. Anything not there is left to interpretation of the model.

---

## Slide 6 — The `Runner`: the agentic loop

```python
from claude_agent_sdk import Runner

res = Runner.run(agent_support, "Facturé deux fois ce mois-ci.")
print(res.final_output)
```

What `Runner.run()` does:

1. Send message + instructions + tool diagrams
2. The model responds: final text **or** tool calls
3. Runs tools, returns results
4. **Loop** until final response, handoff, or `max_turns`

---

## Slide 7 — The complete flow

```
Utilisateur → [Guardrail entrée] → Agent (modèle)
                                     │
                   ┌── appel outil ──┤── handoff ──→ Autre agent
                   ▼                 │
              Exécution outil        ▼
                   │           Réponse finale
                   └── résultat ──→ (boucle)
                                     │
                             [Guardrail sortie] → Utilisateur
```

The **hooks** observe each arrow. The **typed context** circulates everywhere — never in the prompt.

---

## Slide 8 — ⚠ Certification trap: sync vs async

- `Runner.run()` — **synchronous**, simple scripts
- `Runner.run_async()` — **asyncio**, mandatory for parallel

> Typical question: “Five independent analyzes to be launched simultaneously — which method?” » → `run_async` + `asyncio.gather`

---

## Slide 9 — Tools: the decorator `@tool`

```python
@tool
def chercher_kb(requete: str, max_resultats: int = 5) -> str:
    """Recherche dans la base de connaissances interne.

    À utiliser pour toute question produit ou procédure.

    Args:
        requete: termes de recherche en langage naturel.
        max_resultats: nombre maximal de documents.
    """
    ...
```

- **Docstring → description sent to model**
- **Type hints → JSON schema** (JavaScript Object Notation)
- Default value → optional parameter

---

## Slide 10 — The docstring is prompt engineering

❌ `"""Cherche des trucs."""`

✅ Tells **when** to use the tool, describes **each parameter**, specifies the **limits**

> The docstring is not a comment for your colleagues. This is an instruction for the pattern.

---

## Slide 11 — Tool errors: business vs. technical

| Error Type | Treatment | Example |
|---|---|---|
| **Profession** | Return **actionable text** | “No results for X. Check SETL-XXX format. » |
| **Technical** | Raise an **exception** | Database unreachable |

Actionable text allows the model to **self-correct** (rephrase, reask).

---

## Slide 12 — Good tool practices

- One tool = **one responsibility** (no `faire_tout(action)`)
- Naming from a model perspective (`requete`, not `q`)
- **Always limited**: `max_resultats`, timeouts, pagination
- Concise and structured feedback — not a 50 KB JSON dump

---

## Slide 13 — Handoffs: the concept

A **handoff** = transfer of control: agent A passes **the conversation** to agent B.

| | Tool call | Handoff |
|---|---|---|
| Who keeps the hand? | The caller | **The target** |
| Automatic return? | Yes | No |
| Context transmitted | Arguments | **Complete History** |
| Use cases | One-time capacity | Change of specialty |

---

## Slide 14 — Handoffs: implementation

```python
from claude_agent_sdk import Agent, handoff

agent_triage = Agent(
    name="triage",
    model="claude-haiku-4-5",   # ⚠ router = tâche simple → modèle léger
    instructions="Route vers le bon spécialiste. "
                 "Ne résous JAMAIS toi-même.",
    handoffs=[handoff(agent_facturation),
              handoff(agent_conformite)],
)
```

The model sees each handoff as a pseudo-tool `transfer_to_X` — **it is he who decides to route**.

---

## Slide 15 — Handoffs: three architectural points

1. **Target agent inherits history** — a specialist who re-questions = poorly configured handoff
2. **Handoff return** possible (target → source) → risk of ping-pong → **bound with `max_turns`**
3. **Circular reference**: wire the return handoff *after* the instantiation of the agents

---

## Slide 16 — Anti-pattern: the amnesic subagent

❌ **Bad**

```python
Runner.run(agent_redacteur, "Rédige la section 2.")
```

✅ **Good**

```python
Runner.run(agent_redacteur, f"""
Mission : rédiger la section 2 du rapport « {titre} ».
Plan global : {plan}
Sections déjà rédigées (résumé) : {resume}
Ton : formel. Public : direction financière. 400–600 mots.
Livrable : Markdown, sans préambule.
""")
```

> **A subagent does not share your working memory.** #1 cause of multi-agent failure in production.

---

## Slide 17 — Guardrails: hard validation

```python
@input_guardrail
def bloquer_pan(ctx, agent, message: str):
    """Refuse tout numéro de carte bancaire."""
    if PAN_RE.search(message):
        return GuardrailTripwire(triggered=True,
            message="Utilisez le portail sécurisé.")
    return GuardrailTripwire(triggered=False)
```

- **Input guardrail**: before the model · **Output guardrail**: after
- Tripwire triggered → run interrupted + **dedicated exception** to catch

---

## Slide 18 — Guardrails: rules vs LLM-as-judge

| | Rules/regex | Light LLM Judge |
|---|---|---|
| Latency | ~0ms | +200–800ms ⚠ |
| Cost | 0 | 1 call/answer ⚠ |
| False negatives | High (paraphrases) | Weak |

**Production: defense in depth** — rules in 1st line, judge in 2nd line.

---

## Slide 19 — Instructions vs guardrails

> “Where to put: *never disclose personal data*? »

**Both:**
- `instructions` → orients the model (**probabilistic**)
- guardrail → blocking code (**deterministic**)

Regulatory compliance requires the deterministic layer.

---

## Slide 20 — Hooks: lifecycle observability

```python
class HooksAudit(RunHooks):
    async def on_tool_start(self, ctx, agent, tool):
        logger.info("agent=%s outil=%s", agent.name, tool.name)
    async def on_handoff(self, ctx, source, cible):
        logger.info("handoff %s → %s", source.name, cible.name)

Runner.run(agent, msg, hooks=HooksAudit())
```

Uses: regulatory audit, latency/cost metrics, kill-switch.

> **Examination distinction:** hook = observe · guardrail = block. The main safety goes into the guardrails.

---

## Slide 21 — Context variables: shared typed state

```python
@dataclass
class ContexteClient:
    client_id: str
    tier: str

@tool
def consulter_factures(ctx: RunContextWrapper[ContexteClient]) -> str:
    """Liste les factures du client authentifié."""
    return api.factures(ctx.context.client_id)  # jamais demandé au modèle

agent = Agent[ContexteClient](name="support", ...)
Runner.run(agent, msg, context=ContexteClient("C-4812", "premium"))
```

---

## Slide 22 — ⚠ Safety rule (exam classic)

**The identity of the user comes from the application context (authenticated session), NEVER from a parameter filled by the model.**

Otherwise: a prompt injection reads other people's invoices.

The context is **never serialized in the prompt** — only what the tools *return* reaches the model.

---

## Slide 23 — Pattern 1: coordinator + sub-agents

The coordinator breaks down, delegates, aggregates.

```python
options_coordinateur = {
    "allowedTools": ["Read", "Grep", "Task"],  # ⬅ "Task" = droit de déléguer
    "maxTurns": 40,
}
```

> **Examination pitfall:** without `"Task"` in `allowedTools`, no subagents — the coordinator tries everything **himself, silently**. Symptom: “My multi-agent only uses one agent”.

---

## Slide 24 — Pattern 2: pipeline

```python
brut    = Runner.run(agent_extracteur, document).final_output
analyse = Runner.run(agent_analyste,  f"Données :\n{brut}").final_output
rapport = Runner.run(agent_redacteur, f"Analyse :\n{analyse}").final_output
```

✅ Steps testable in isolation, model sized per step
❌ Cumulative latency, upstream error propagated
→ **exit guardrail between stages**

---

## Slide 25 — Pattern 3: parallel

```python
taches = [Runner.run_async(agent_analyste, c) for c in chunks]
resultats = await asyncio.gather(*taches, return_exceptions=True)
ok     = [r.final_output for r in resultats if not isinstance(r, Exception)]
echecs = [r for r in resultats if isinstance(r, Exception)]
```

- **`return_exceptions=True`**: a failure does not cancel the N−1 successes
- Latency ÷ N, but simultaneous tokens × N → be careful of **rate limits** ⚠

---

## Slide 26 — Pattern choice grid

| Need | Pattern |
|---|---|
| Disjoint specialties, routing to entry | **Triage + handoffs** |
| Dependent stages, progressive transformation | **Pipeline** |
| Independent subtasks, volume | **Parallel + aggregator** |
| Dynamic decomposition at runtime | **Coordinator + `Task`** |

---

## Slide 27 — Error management: three families

1. **Tool error** → try/except in tool, actionable text returned to model
2. **Agent failure** → `max_turns` (loops), output guardrail + controlled restart, then **fallback**
3. **Timeout** → `asyncio.wait_for(..., timeout=120)` + **idempotence** of edge effect tools

```python
try:
    res = await asyncio.wait_for(Runner.run_async(agent, msg), timeout=120)
except asyncio.TimeoutError:
    res = reponse_degradee(...)
except OutputGuardrailTripwireTriggered:
    res = escalade_humaine(msg)
```

---

## Slide 28 — Idempotence: the case of reimbursement

> A `initier_remboursement` tool retried after timeout **does not have to pay twice**.

Solution: **idempotence key** — the second call with the same key is ignored on the server side.

**Summary sentence:** In production, the question is not *if* an agent fails, but *what next*. A certifiable architecture defines the behavior of **each** failure.

---

## Slide 29 — Summary: the 8 reflexes of the architect

1. Tool Docstring = prompt engineering
2. Business error in text, technical error in exception
3. Handoff = transfer of control + history
4. Full context in each delegation prompt
5. Identity via typed context, never via model parameter
6. Guardrails = deterministic · instructions = probabilistic · hooks = observation
7. `"Task"` in `allowedTools` to delegate
8. `return_exceptions=True`, `max_turns`, timeouts, idempotence

---

<!-- _class: lead -->

## Slide 30 — And now

**Exercises (to be completed independently):**
1. Agent + typed tools (45 min)
2. Triage + handoffs (60 min)
3. Guardrails + audit hooks (60 min)

**Anchor quiz:** 10 multiple choice questions — objective ≥ 8/10

**Session 4:** *(see program)* — bring your corrected exercises

⚠ Reminder: Model IDs, packet names and rate limits are changing — **always check the official Anthropic documentation**.