# Teacher guide — Linear attention and fixed-size matrix memory

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Use dot and outer products.
- Write and read a state matrix.
- Diagnose interference.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Matrix foundations

A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

### 2. Dot product

A dot product summarizes vector alignment in one number. It compares a query and a key.

`q·k=Σqᵢkᵢ`

### 3. Outer product

Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

`S←S+k vᵀ`

### 4. Reading state

A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

`y=qᵀS`

### 5. Fixed memory

S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

### 6. Interference

Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.

## Demonstrated example

With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.
