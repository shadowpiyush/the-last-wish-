# DC Circuits and Network Theorems

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NEE-101` — Introduction to Electrical Engineering
> - **Unit:** Unit 1 — DC Circuits and Network Theorems
> - **Topic:** Ohm's law, KCL/KVL, nodal & mesh analysis, superposition, Thevenin, Norton, maximum power transfer, star-delta transformation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Direct-current (DC) circuit analysis predicts branch currents and node voltages in linear, bilateral, time-invariant resistive networks. Every systematic theorem descends from two conservation laws: **Kirchhoff's Current Law (KCL)**, enforcing conservation of charge at every node, and **Kirchhoff's Voltage Law (KVL)**, enforcing conservation of energy around every closed loop. **Ohm's law** links each passive resistor's voltage and current linearly ($V = IR$).

**Nodal analysis** selects a reference node (ground, $0\text{ V}$) and writes KCL at the remaining $(n - 1)$ principal nodes to solve for node voltages. **Mesh analysis** applies KVL around independent planar loops to solve for circulating mesh currents. Choosing nodal analysis minimizes equations when nodes outnumber meshes less than meshes outnumber nodes; mesh analysis excels for networks dominated by voltage sources.

Network theorems simplify repeated evaluations of a single target branch or load:

| Theorem / Transform | Core Principle | Typical Exam Application | Restriction |
| :--- | :--- | :--- | :--- |
| **Superposition** | Total response equals algebraic sum of single-source responses (other voltage sources shorted, current sources opened). | Multi-source circuits with independent DC sources. | Linear circuits only; **cannot** superpose power directly ($P \propto I^2$). |
| **Thevenin's Theorem** | Any linear two-terminal network reduces to $V_{\text{th}}$ in series with $R_{\text{th}}$. | Finding current/voltage for multiple values of a load $R_L$. | Linear network; dependent sources stay active during $R_{\text{th}}$. |
| **Norton's Theorem** | Dual of Thevenin: short-circuit current $I_N$ in parallel with $R_N = R_{\text{th}}$. | Parallel loads and current-divider calculations. | Same linearity requirement as Thevenin. |
| **Maximum Power Transfer** | Load receives peak power when $R_L = R_{\text{th}}$ (efficiency $= 50\%$). | Audio stages, sensor matching, source loading. | Purely resistive DC networks. |
| **Star–Delta ($Y\text{–}\Delta$)** | Three-terminal passive equivalence preserving port resistances. | Unbalanced Wheatstone bridges with no pure series/parallel pairs. | Passive bilateral resistances. |

```mermaid
flowchart LR
    A["Original Linear DC Network"] --> B["Identify Unknown"]
    B -->|"All node voltages"| C["Nodal Analysis (KCL)"]
    B -->|"All loop currents"| D["Mesh Analysis (KVL)"]
    B -->|"Single variable load RL"| E["Thevenin / Norton Equivalent"]
    E --> F["Source Matching: RL = Rth"]
    B -->|"Bridge with no series/parallel"| G["Star-Delta Transform"]
    G --> E
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **Fundamental Laws:**
  $$V = IR, \qquad \sum_{k} I_k = 0 \;\text{(KCL)}, \qquad \sum_{m} V_m = 0 \;\text{(KVL)}$$
- **Thevenin–Norton Equivalence:**
  $$I_N = \frac{V_{\text{th}}}{R_{\text{th}}}, \qquad R_N = R_{\text{th}} = \frac{V_{\text{oc}}}{I_{\text{sc}}}$$
- **Maximum Power Transfer Derivation:**
  For load $R_L$ connected across $(V_{\text{th}}, R_{\text{th}})$, $P_L = \left(\frac{V_{\text{th}}}{R_{\text{th}} + R_L}\right)^2 R_L$. Setting $\frac{dP_L}{dR_L} = 0$:
  $$\frac{d}{dR_L}\left[\frac{R_L}{(R_{\text{th}}+R_L)^2}\right] = \frac{(R_{\text{th}}+R_L) - 2R_L}{(R_{\text{th}}+R_L)^3} = 0 \implies R_L = R_{\text{th}}$$
  $$P_{\max} = \frac{V_{\text{th}}^2}{4 R_{\text{th}}}, \qquad \eta = \frac{R_L}{R_{\text{th}} + R_L} = 50\%$$
- **Star–Delta Transformations** (nodes $a, b, c$):
  $$\Delta \to Y:\quad R_a = \frac{R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}$$
  $$Y \to \Delta:\quad R_{ab} = R_a + R_b + \frac{R_a R_b}{R_c}$$
  For equal resistances: $R_\Delta = 3 R_Y$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Thevenin Equivalent and Maximum Power Transfer
A $24\text{ V}$ ideal DC source feeds a $6\,\Omega$ series resistor $R_1$ connected to node $X$. From node $X$, a $12\,\Omega$ resistor $R_2$ goes to ground (terminal $B$), and a $4\,\Omega$ resistor $R_3$ leads to terminal $A$. Determine $V_{\text{th}}$, $R_{\text{th}}$, and the maximum power deliverable to a load $R_L$ across $A\text{–}B$.

**Solution:**
1. Open-circuit $A\text{–}B$: zero current flows through $R_3$, so $V_{\text{th}} = V_X$. By voltage division:
   $$V_{\text{th}} = 24 \times \frac{12}{6 + 12} = 16\text{ V}$$
2. Deactivate the $24\text{ V}$ source (replace with a short circuit). Looking back into $A\text{–}B$:
   $$R_{\text{th}} = (R_1 \parallel R_2) + R_3 = \frac{6 \times 12}{6 + 12} + 4 = 4 + 4 = 8\,\Omega$$
3. Maximum power occurs at $R_L = R_{\text{th}} = 8\,\Omega$:
   $$P_{\max} = \frac{V_{\text{th}}^2}{4 R_{\text{th}}} = \frac{16^2}{4 \times 8} = \frac{256}{32} = 8\text{ W}$$

### Worked Example 2 — Delta-to-Star Conversion
A delta network has branch resistances $R_{ab} = 10\,\Omega$, $R_{bc} = 20\,\Omega$, and $R_{ca} = 30\,\Omega$. Find the equivalent star resistances and verify the resistance across terminals $a\text{–}b$.

**Solution:**
1. Sum of delta resistances: $\Sigma R_\Delta = 10 + 20 + 30 = 60\,\Omega$.
2. Star branches:
   $$R_a = \frac{10 \times 30}{60} = 5\,\Omega, \qquad R_b = \frac{10 \times 20}{60} = 3.33\,\Omega, \qquad R_c = \frac{20 \times 30}{60} = 10\,\Omega$$
3. Verification across $a\text{–}b$ (with $c$ open):
   - Delta: $10 \parallel (20 + 30) = \frac{500}{60} = 8.33\,\Omega$.
   - Star: $R_a + R_b = 5 + 3.33 = 8.33\,\Omega$. Equivalence holds.

### Practice Questions
1. Use nodal analysis to find the voltage across a $10\,\Omega$ resistor connected between two nodes fed by a $12\text{ V}$ source (via $4\,\Omega$) on the left and a $2\text{ A}$ upward current source on the right.
2. Explain with a numerical check why power cannot be calculated directly by superposition of branch powers from two independent sources.
3. Convert a balanced $Y$-connected resistor bank of $9\,\Omega$ per branch into its equivalent $\Delta$ bank and find the resistance between any two terminals.
4. For the circuit in Worked Example 1, find the Norton equivalent $(I_N, R_N)$ and compute the load current when $R_L = 8\,\Omega$.
5. A bridge has top arms $4\,\Omega$ and $6\,\Omega$, bottom arms $6\,\Omega$ and $4\,\Omega$, and a $5\,\Omega$ cross-resistor across the middle nodes. Find the equivalent input resistance using $Y\text{–}\Delta$ transformation.

---

## 4. Quick Revision Summary

- Always convert practical voltage/current sources using $I_s = V_s / R_s$ to shrink multi-loop circuits before writing mesh equations.
- Remember the polarity rule: current flowing *into* a passive element defines its positive voltage terminal.
- **Common Exam Pitfalls:**
  - Opening a voltage source instead of shorting it (or shorting a current source instead of opening it) when deactivating independent sources.
  - Dropping dependent sources while computing $R_{\text{th}}$; always keep them active and use a test source or $V_{\text{oc}}/I_{\text{sc}}$.
  - Swapping numerators in $Y\text{–}\Delta$: for $\Delta \to Y$, multiply the two *adjacent* delta arms; for $Y \to \Delta$, divide the product of the two *attached* star arms by the *opposite* star arm.
  - Adding powers directly during superposition instead of summing currents/voltages first and then computing $P = I^2 R$.

---

## 5. References & Further Reading

- All About Circuits — *DC Network Analysis & Theorems*: https://www.allaboutcircuits.com/textbook/direct-current/
- MIT OpenCourseWare — *Circuits and Electronics (6.002)*: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/
- NPTEL — *Basic Electrical Technology (IIT Kharagpur)*: https://nptel.ac.in/courses/108105053
- Engineering LibreTexts — *DC Electrical Circuit Analysis*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/DC_Electrical_Circuit_Analysis_-_A_Practical_Approach_(Fiore)
