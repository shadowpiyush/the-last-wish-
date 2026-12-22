# Compiler Design (`DCS602`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS602` — Compiler Design
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Lexing, LL/LR Parsing, SDT, IR/3AC, Dataflow Optimization, and Code Generation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

A compiler translates source code in a high-level language into target machine code through a modular **front end** (analysis: lexical, syntax, semantic, intermediate code generation) and **back end** (synthesis: optimization, register allocation, instruction selection). A central **symbol table** records identifiers, scopes, types, and memory offsets across phases.

**Lexical analysis** groups character streams into tokens using regular expressions and DFAs. **Syntax analysis** builds parse trees via **top-down (`LL(1)`)** parsers (requiring left-recursion elimination and left factoring) or more expressive **bottom-up (`LR`)** shift-reduce parsers (`SLR(1)`, `LALR(1)`, `CLR(1)`). **Syntax-Directed Translation (SDT)** attaches semantic rules to productions to type-check and emit **Three-Address Code (3AC)**, which undergoes machine-independent **dataflow optimizations** before final target assembly generation.

```mermaid
flowchart LR
    Src["Source Code"] --> Lex["Lexer (Tokens)"]
    Lex --> Par["Parser (LL / LR AST)"]
    Par --> Sem["Semantic & Type Check"]
    Sem --> IR["IR / 3AC Generator"]
    IR --> Opt["Dataflow Optimizer (CFG/SSA)"]
    Opt --> CG["Codegen & Reg. Alloc"]
    CG --> Asm["Machine Code"]
```

| Parser | Direction | Handles Left Recursion? | Table Size | Expressiveness |
| :--- | :--- | :--- | :--- | :--- |
| `LL(1)` | Top-down | No | Small | Subset of LR |
| `SLR(1)` | Bottom-up | Yes | Small | Uses `FOLLOW` for reductions |
| `LALR(1)` | Bottom-up | Yes | Same as SLR | Merges LR(1) cores (Yacc/Bison) |
| `CLR(1)` | Bottom-up | Yes | Large | Most powerful LR(1) |

## 2. Standard Formulas, Algorithms & Code

**Eliminating immediate left recursion** converts $A \to A\alpha \mid \beta$ into right-recursive productions:

$$A \to \beta A', \qquad A' \to \alpha A' \mid \varepsilon$$

A grammar is **`LL(1)`** iff for every pair of productions $A \to \alpha \mid \beta$: (1) $\text{FIRST}(\alpha) \cap \text{FIRST}(\beta) = \emptyset$, and (2) if $\varepsilon \in \text{FIRST}(\alpha)$, then $\text{FIRST}(\beta) \cap \text{FOLLOW}(A) = \emptyset$.

**Reaching Definitions** forward dataflow equations over basic block $B$:

$$\text{OUT}[B] = \text{GEN}[B] \cup \bigl(\text{IN}[B] - \text{KILL}[B]\bigr), \qquad \text{IN}[B] = \bigcup_{P \in \text{pred}(B)} \text{OUT}[P]$$

```text
// 3-Address Code (3AC) for: x = a + b * (c - d)
t1 = c - d
t2 = b * t1
t3 = a + t2
x  = t3
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: FIRST & FOLLOW Sets
**Problem:** Compute `FIRST` and `FOLLOW` for: `E -> T E'`, `E' -> + T E' | ε`, `T -> id`.

**Solution:**
- `FIRST(T) = {id}`, `FIRST(E) = {id}`, `FIRST(E') = {+, ε}`.
- `FOLLOW(E) = {$}` (start symbol), `FOLLOW(E') = {$}` (mirrors `E`).
- `FOLLOW(T) = {+, $}` (from `E'` starting with `+` or nullable `ε` leading to `FOLLOW(E)`).

### Worked Example 2: Basic Block Optimization
**Problem:** Apply constant folding, copy propagation, and dead-code elimination to: `a = 4 * 5; b = a; c = b + 2; d = 99; return c;`.

**Solution:**
- Fold `a = 20`; propagate `b = 20`, `c = 20 + 2 = 22`.
- `d = 99` is never used (dead store). Optimized code: `return 22;`.

### Practice Questions
1. Left-factor the dangling-else style grammar `S -> iEtS | iEtSeS | a` and explain the resulting shift-reduce conflict in LR parsing.
2. Compare **synthesized** vs. **inherited** attributes and distinguish S-attributed from L-attributed SDDs.
3. Describe **graph coloring register allocation** using live-variable interference graphs and what happens on a spill.
4. Show how **Static Single Assignment (SSA)** form inserts $\phi$-functions at control-flow merge points.

## 4. Quick Revision Summary

- **Power hierarchy:** `LL(1)` $\subset$ `SLR(1)` $\subset$ `LALR(1)` $\subset$ `CLR(1)` (ambiguous grammars belong to *none* of them).
- **Conflict trap:** `SLR`/`LALR` merging can introduce *reduce-reduce* conflicts, never new *shift-reduce* conflicts.
- **Optimization rule:** never reorder operations if it alters observable side effects, exceptions, or aliasing semantics.
- **Basic block definition:** a maximal straight-line code sequence with one entry (top) and one exit (bottom)—no internal jumps or labels.
- **Peephole tricks:** strength reduction (`x * 8` $\to$ `x << 3`), algebraic identities (`x + 0` $\to$ `x`), and redundant load/store removal.

## 5. References & Further Reading

- MIT OpenCourseWare — Computer Language Engineering (6.035): https://ocw.mit.edu/courses/6-035-computer-language-engineering-spring-2010/
- NPTEL — Compiler Design: https://nptel.ac.in/courses/106105190
- arXiv — Programming Languages & Compilers: https://arxiv.org/list/cs.PL/recent
