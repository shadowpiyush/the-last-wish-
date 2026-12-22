# Digital Logic and Boolean Algebra

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NET-102` — Introduction to Electronics Engineering
> - **Unit:** Unit 4 — Digital Logic and Boolean Algebra
> - **Topic:** Logic gates, De Morgan's theorems, SOP/POS, K-map simplification up to 4 variables, half/full adder, MUX/DEMUX, flip-flops SR/JK/D/T basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Digital systems encode information in binary levels (`0` = LOW, `1` = HIGH), providing strong noise immunity and exact algebraic synthesis via **Boolean algebra**. Basic gates include **AND** ($AB$), **OR** ($A+B$), and **NOT** ($A'$); derived gates include **XOR** ($A \oplus B = A'B + AB'$) and **XNOR** ($A \odot B$). **NAND** and **NOR** are *universal gates*—every Boolean function can be built solely from NANDs or solely from NORs.

**Canonical Forms & K-Maps:** Any truth table translates into **Sum of Products (SOP)** using minterms ($m_i$, rows where $F = 1$) or **Product of Sums (POS)** using maxterms ($M_i$, rows where $F = 0$). **Karnaugh maps (K-maps)** arrange minterms in **Gray code** order (`00, 01, 11, 10`) so adjacent cells—including wrap-around edges and corners—differ by exactly one bit. Grouping adjacent `1`s in maximal powers of two ($1, 2, 4, 8, 16$) eliminates changing variables to yield minimal SOP expressions.

**Combinational vs Sequential Circuits:**
- **Combinational circuits** depend strictly on *present* inputs:
  - **Half Adder:** Adds 2 bits ($A, B$); $S = A \oplus B$, $C = AB$.
  - **Full Adder:** Adds 3 bits ($A, B, C_{\text{in}}$); $S = A \oplus B \oplus C_{\text{in}}$, $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$.
  - **Multiplexer (MUX):** $2^n$-to-$1$ data selector driven by $n$ select lines; universally implements any $n$- or $(n+1)$-variable logic function.
  - **Demultiplexer (DEMUX):** $1$-to-$2^n$ data distributor routing one input to one selected output.
- **Sequential circuits** store state using **flip-flops** (edge-triggered 1-bit memory elements):

| Flip-Flop | Characteristic Equation $Q_{n+1}$ | Invalid State? | Core Behavior |
| :--- | :--- | :--- | :--- |
| **SR** | $S + R' Q_n$ ($SR = 0$) | Yes ($S=R=1$) | Set / Reset / Hold |
| **JK** | $J Q_n' + K' Q_n$ | No ($J=K=1$ toggles) | Universal flip-flop (beware race-around in level-triggered) |
| **D** | $D$ | No | Data latch / delay / shift registers |
| **T** | $T \oplus Q_n$ | No | Toggle / binary frequency divider |

```mermaid
flowchart LR
    A["Truth Table / Minterms"] --> B["Gray-Code K-Map (2–4 vars)"]
    B --> C["Group Powers of 2 (include wrap-around)"]
    C --> D["Minimal SOP / NAND-only Gate Network"]
    D --> E["Combinational: Adders, MUX/DEMUX"]
    E --> F["Add Edge-Triggered Flip-Flops → Sequential"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **De Morgan's Theorems & Core Identities:**
  $$(A \cdot B)' = A' + B', \qquad (A + B)' = A' \cdot B'$$
  $$A + A'B = A + B \;\text{(absorption)}, \qquad AB + A'C + BC = AB + A'C \;\text{(consensus)}$$
- **Half & Full Adder Outputs:**
  $$\text{Half Adder: } S = A \oplus B, \quad C = AB$$
  $$\text{Full Adder: } S = A \oplus B \oplus C_{\text{in}}, \quad C_{\text{out}} = AB + BC_{\text{in}} + AC_{\text{in}}$$
- **4:1 MUX Output** (select lines $S_1, S_0$):
  $$Y = S_1' S_0' I_0 + S_1' S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — 4-Variable K-Map Simplification
Simplify $F(A, B, C, D) = \Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ into minimal SOP form.

**Solution:**
1. Arrange the 4-variable Gray-code K-map (`AB` rows, `CD` columns):

| $AB \backslash CD$ | `00` | `01` | `11` | `10` |
| :--- | :---: | :---: | :---: | :---: |
| **`00`** | **1** ($m_0$) | 0 | 0 | **1** ($m_2$) |
| **`01`** | 0 | **1** ($m_5$) | **1** ($m_7$) | 0 |
| **`11`** | 0 | **1** ($m_{13}$) | **1** ($m_{15}$) | 0 |
| **`10`** | **1** ($m_8$) | 0 | 0 | **1** ($m_{10}$) |

2. Identify maximal groups of $4$:
   - **Corner quad** $\{m_0, m_2, m_8, m_{10}\}$: $A$ and $C$ change; $B = 0$ and $D = 0$ stay constant $\implies B'D'$.
   - **Center quad** $\{m_5, m_7, m_{13}, m_{15}\}$: $A$ and $C$ change; $B = 1$ and $D = 1$ stay constant $\implies BD$.
3. Minimal SOP expression:
   $$F(A, B, C, D) = B'D' + BD = B \odot D \;\text{(XNOR)}$$

### Worked Example 2 — Implementing a Function with a 4:1 MUX
Implement $F(A, B, C) = \Sigma m(1, 2, 5, 7)$ using a $4\text{:}1$ multiplexer with select inputs $S_1 = A$ and $S_0 = B$.

**Solution:**
1. Partition the truth table by $(A, B)$ pairs and express each data input in terms of $C$:
   - $(A, B) = 00$: minterms $m_0\,(C')$, $m_1\,(C)$. Only $m_1$ is active $\implies I_0 = C$.
   - $(A, B) = 01$: minterms $m_2\,(C')$, $m_3\,(C)$. Only $m_2$ is active $\implies I_1 = C'$.
   - $(A, B) = 10$: minterms $m_4\,(C')$, $m_5\,(C)$. Only $m_5$ is active $\implies I_2 = C$.
   - $(A, B) = 11$: minterms $m_6\,(C')$, $m_7\,(C)$. Only $m_7$ is active $\implies I_3 = C$.
2. Connecting $I_0 = I_2 = I_3 = C$ and $I_1 = C'$ reproduces $F = A'B'C + A'BC' + AB'C + ABC$ using a single MUX and one inverter.

### Practice Questions
1. Prove algebraically using De Morgan's law how to construct an XOR gate using only **4 NAND gates**.
2. Minimize $F(A,B,C,D) = \Sigma m(1,3,7,11,15) + d(0,2,5)$ using don't-care conditions.
3. Show how two **half adders** and one **OR gate** combine to form a **full adder**.
4. Explain the **race-around condition** in a level-triggered JK flip-flop and list two methods used to eliminate it (master–slave, edge triggering).
5. Convert a JK flip-flop into a D flip-flop and into a T flip-flop by drawing their excitation connections.

---

## 4. Quick Revision Summary

- Always check **wrap-around** adjacencies in K-maps (top row touches bottom row; left column touches right column; all 4 corners form a quad).
- **Don't-care (`X`)** cells may be grouped as `1`s *only* when they enlarge a group; never force a separate group covering only `X`s.
- **Common Exam Pitfalls:**
  - Writing K-map columns in binary order (`00, 01, 10, 11`) instead of **Gray code** (`00, 01, 11, 10`), which destroys adjacency!
  - Confusing SOP (group `1`s) with POS (group `0`s and complement each literal).
  - Forgetting that `01` on $A, B$ corresponds to $m_2, m_3$ (MSB = $A$).
  - Confusing a **latch** (level-sensitive) with a **flip-flop** (edge-triggered).

---

## 5. References & Further Reading

- All About Circuits — *Digital Logic & Boolean Algebra*: https://www.allaboutcircuits.com/textbook/digital/
- NPTEL — *Digital Electronic Circuits (IIT Kharagpur)*: https://nptel.ac.in/courses/108105132
- Engineering LibreTexts — *Introduction to Digital Logic*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics
- MIT OpenCourseWare — *Computation Structures (6.004)*: https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
