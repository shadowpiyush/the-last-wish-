# Theory of Computation (`DCS503`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DCS503` — Theory of Computation
> - **Unit:** Comprehensive Core Primer
> - **Topic:** DFA/NFA, Regex, Pumping Lemma, CFG/PDA, Turing Machines, and Undecidability
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Theory of computation formalizes what abstract machines can recognize, parse, and compute. The **Chomsky Hierarchy** nests language families by expressive power and automaton memory: **Regular languages** (finite memory: DFA/NFA/regex), **Context-Free Languages** (LIFO stack: PDA/CFG), **Context-Sensitive Languages** (linear bounded automaton), and **Recursively Enumerable** languages (unbounded tape: Turing Machine).

Because DFAs, NFAs, $\varepsilon$-NFAs, and regular expressions recognize the exact same class, subset construction converts any NFA to a DFA (at most $2^n$ states). **Undecidability** proves fundamental limits: no algorithm can decide the **Halting Problem** ($A_{\text{TM}}$ / $HALT_{\text{TM}}$) or any non-trivial semantic property of Turing machines (**Rice's Theorem**).

```mermaid
flowchart TB
    RE["Recursively Enumerable (Turing Machine)"] --> Dec["Decidable / Recursive (Halting TM)"]
    Dec --> CSL["Context-Sensitive (LBA)"]
    CSL --> CFL["Context-Free (CFG / PDA)"]
    CFL --> REG["Regular (DFA / NFA / Regex)"]
```

| Language Class | Automaton | Grammar Production Form | Closed Under Complement? |
| :--- | :--- | :--- | :--- |
| Regular | DFA / NFA | $A \to aB \mid a \mid \varepsilon$ | Yes |
| Context-Free (CFL) | Non-det. PDA | $A \to \alpha$ ($\alpha \in (V \cup T)^*$) | No (DCFL is) |
| Recursive (Decidable) | Always-halting TM | — | Yes |
| Recursively Enumerable | Turing Machine | Unrestricted $\alpha \to \beta$ | No |

## 2. Standard Formulas, Algorithms & Code

The **Pumping Lemma for Regular Languages** proves a language $L$ is *not* regular by contradiction: if $L$ were regular with pumping length $p$, every $s \in L$ with $|s| \ge p$ splits into $s = xyz$ such that:

1. $|xy| \le p$
2. $|y| \ge 1$
3. $xy^i z \in L \quad \forall i \ge 0$

**Myhill–Nerode Theorem:** the minimum number of states in a DFA accepting $L$ equals the exact number of equivalence classes of distinguishability relation $\equiv_L$.

```text
// Classic Non-Regular vs. Non-Context-Free Boundaries
L1 = { a^n b^n : n >= 0 }         -> Context-Free (NOT Regular)
L2 = { a^n b^n c^n : n >= 0 }     -> Context-Sensitive (NOT Context-Free)
L3 = { ww : w in {a,b}* }         -> NOT Context-Free
L4 = { <M,w> : M halts on w }     -> RE, NOT Decidable (Undecidable)
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Proving Non-Regularity via Pumping Lemma
**Problem:** Prove $L = \{0^n 1^n \mid n \ge 0\}$ is not regular.

**Solution:**
- Assume $L$ is regular with pumping length $p$. Pick $s = 0^p 1^p \in L$ ($|s| = 2p \ge p$).
- Since $|xy| \le p$, both $x$ and $y$ consist solely of `0`s; $|y| = k \ge 1$.
- Pump with $i = 2$: $xy^2 z = 0^{p+k} 1^p \notin L$ since $p + k \ne p$. Contradiction $\Rightarrow$ $L$ is not regular.

### Worked Example 2: Designing a CFG & Handling Ambiguity
**Problem:** Give an unambiguous CFG for $L = \{a^n b^n \mid n \ge 1\}$.

**Solution:**
- $S \to aSb \mid ab$.
- Every derivation step uniquely strips one outer `a` and matching `b`, producing exactly one parse tree per valid string.

### Practice Questions
1. Convert the regex `(a|b)*abb` into an equivalent minimized DFA and state the number of states.
2. Prove CFLs are closed under union and concatenation, then give a counterexample showing they are *not* closed under intersection.
3. Explain the difference between deterministic PDA (DPDA) and non-deterministic PDA (NPDA) using palindromes $\{ww^R\}$ vs. marked palindromes $\{wcw^R\}$.
4. Sketch the diagonalization proof showing the Halting Problem is undecidable and explain why **Rice's Theorem** applies only to semantic properties of $L(M)$, not syntactic ones like "has 5 states."

## 4. Quick Revision Summary

- **Pumping Lemma trap:** it can *only* disprove regularity (or context-freeness); satisfying it never proves a language is regular.
- **Closure facts:** Regular is closed under union, intersection, complement, reversal, Kleene star. CFL is *not* closed under intersection or complement, though CFL $\cap$ Regular *is* CFL.
- **Decidable vs. RE:** if both $L$ and $\overline{L}$ are recursively enumerable (semi-decidable), then $L$ is decidable.
- **Ambiguity:** a CFG is ambiguous if some string has $\ge 2$ distinct leftmost derivations (or parse trees); inherently ambiguous CFLs admit no unambiguous grammar.
- **CNF requirement:** CYK parsing requires Chomsky Normal Form ($A \to BC$ or $A \to a$), running in $O(n^3 |G|)$ time.

## 5. References & Further Reading

- MIT OpenCourseWare — Automata, Computability, and Complexity (6.045J): https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/
- NPTEL — Theory of Computation: https://nptel.ac.in/courses/106104028
- arXiv — Computational Complexity Archive: https://arxiv.org/list/cs.CC/recent
