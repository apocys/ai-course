# Quiz with answers — Linear attention and fixed-size matrix memory

### Question 1

Which statement correctly describes “1. Matrix foundations”?

- A. A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

---

### Question 2

Which statement correctly describes “2. Dot product”?

- A. A dot product summarizes vector alignment in one number. It compares a query and a key.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A dot product summarizes vector alignment in one number. It compares a query and a key.

---

### Question 3

Which statement correctly describes “3. Outer product”?

- A. Outer product k vᵀ produces a matrix: an associative write linking key and value directions.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

---

### Question 4

Which statement correctly describes “4. Reading state”?

- A. A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

---

### Question 5

Which statement correctly describes “5. Fixed memory”?

- A. S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

---

### Question 6

Which statement correctly describes “6. Interference”?

- A. Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination. Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.
