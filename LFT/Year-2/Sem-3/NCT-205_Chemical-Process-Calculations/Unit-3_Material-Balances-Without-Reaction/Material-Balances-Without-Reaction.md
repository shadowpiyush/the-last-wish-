# Material Balances without Reaction

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-205` — Chemical Process Calculations
> - **Unit:** Unit 3 — Material Balances Without Reaction
> - **Topic:** General balance equation, degrees of freedom, mixing, drying, evaporation, distillation, recycle, bypass and purge streams
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Without chemical reactions, mass is conserved both **overall** and **species by species** across every steady-state control volume (`Accumulation = 0`, `Generation = Consumption = 0`). Before solving equations, a **Degree-of-Freedom (DOF)** check verifies solvability: subtract independent equations (balances, specified ratios, phase relations) from unknown stream variables. Only `DOF = 0` gives a unique solution.

Complex plants chain multiple units using specialized routing streams:
- **Recycle** returns part of a separator's exit stream to an earlier unit to boost recovery or improve product texture/crystal yield.
- **Bypass** diverts a fraction of feed around a unit to control downstream composition or temperature.
- **Purge** bleeds a small slice of a recycle loop so trace inerts do not accumulate indefinitely.

```mermaid
flowchart LR
    F["Fresh Feed (F)"] --> M["Mixer"]
    M --> U["Process Unit"]
    U --> S["Splitter / Separator"]
    S --> P["Product (P)"]
    S --> R["Recycle (R)"]
    R --> M
    S --> PG["Purge (PG)"]
```

| Unit Operation | Tie Component (Invariant Species) | Typical Independent Balances |
| :--- | :--- | :--- |
| **Dryer / Evaporator** | Bone-dry solid / non-volatile solute | Total mass + dry solid (or water) |
| **Distillation Column** | None (all species appear in both outputs) | Total + $(N - 1)$ component balances |
| **Mixer / Splitter** | Composition unchanged in a splitter | Total + $(N - 1)$ balances (mixer only) |
| **Crystallizer** | Dissolved salt in mother liquor | Total + solute + solubility limit |

---

## 2. Standard Formulas & Governing Equations

- **General Steady-State Balance (no reaction):**
  $$\text{Input} = \text{Output} \implies \sum_{\text{in}} \dot{m}_k = \sum_{\text{out}} \dot{m}_j, \qquad \sum_{\text{in}} \dot{m}_k w_{i,k} = \sum_{\text{out}} \dot{m}_j w_{i,j}$$
- **Degree-of-Freedom Analysis:**
  $$\text{DOF} = N_{\text{unknowns}} - N_{\text{indep. balances}} - N_{\text{specs}}$$
- **Tie-Component Shortcut (e.g., bone-dry solid in drying):**
  $$F(1 - w_{w,F}) = P(1 - w_{w,P})$$
- **Splitter Constraint:** For any splitter leaving stream $S$ into $P$ and $R$: $w_{i,P} = w_{i,R} = w_{i,S}$ (note: species balances around a splitter are *not* independent of the total balance).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Binary Distillation Column Balance
A continuous distillation column separates $F = 1000\text{ kg/h}$ of a $40\text{ wt\%}$ benzene / $60\text{ wt\%}$ toluene feed into a distillate containing $95\text{ wt\%}$ benzene and bottoms containing $5\text{ wt\%}$ benzene. Calculate distillate ($D$) and bottoms ($B$) flow rates.

**Solution:** Check DOF: 2 unknowns ($D, B$), 2 independent balances (overall + benzene) $\implies \text{DOF} = 0$.
- Overall balance: $D + B = 1000 \implies B = 1000 - D$.
- Benzene balance: $0.95D + 0.05B = 0.40(1000) = 400$.
Substitute $B$:
$$0.95D + 0.05(1000 - D) = 400 \implies 0.90D = 350 \implies D = 388.9\text{ kg/h}$$
$$B = 1000 - 388.9 = 611.1\text{ kg/h}$$
*Check (toluene):* $0.05(388.9) + 0.95(611.1) = 19.44 + 580.56 = 600.0\text{ kg/h}$. Exact match.

### Worked Example 2 — Industrial Drying Using a Tie Component
Wet filter cake ($100\text{ kg/h}$, $50\text{ wt\%}$ moisture) enters a rotary dryer and leaves at $10\text{ wt\%}$ moisture. Determine the dried product rate ($P$) and water evaporated ($W$).

**Solution:** Bone-dry solid is the tie component because zero solid exits in the vapour stream $W$.
- Dry solid balance: $100(1 - 0.50) = P(1 - 0.10) \implies 50 = 0.90P \implies P = 55.56\text{ kg/h}$.
- Total mass balance: $100 = P + W \implies W = 100 - 55.56 = 44.44\text{ kg/h}$.
*Check (water):* $5.56\text{ kg/h}$ leaves in product + $44.44\text{ kg/h}$ evaporated $= 50.0\text{ kg/h}$ entering. Exact match.

### Practice Questions
1. A fresh orange juice feed ($12\text{ wt\%}$ solids) is split: a bypass stream merges later with the evaporator outlet ($58\text{ wt\%}$ solids) to produce a final juice at $42\text{ wt\%}$ solids. Find the fraction of fresh feed sent through the bypass.
2. Why does a simple stream splitter with 3 components yield only **1** independent mass balance equation rather than 3?
3. An absorber captures acetone from air using pure water. Entering gas ($100\text{ kmol/h}$) contains $5\text{ mol\%}$ acetone; leaving gas has $0.5\text{ mol\%}$ acetone. Using dry air as a tie component, calculate the acetone absorbed per hour.
4. Sketch a labelled block diagram for a multi-effect evaporator with a recycle loop and outline the sequence of envelopes (overall, mixer, evaporator) used to solve it with minimal algebra.

---

## 4. Quick Revision Summary

- **Envelope order:** Always perform a DOF check on the *overall* system first—internal recycle streams disappear inside the overall boundary.
- **Independent equations:** For a non-reactive unit carrying $N$ species, you have at most $N$ independent balances (either $N$ component balances or 1 total + $N - 1$ component balances).
- **Exam pitfalls:**
  - Writing $N + 1$ equations (total + all $N$ components) and double-counting the total balance.
  - Using "dry-basis" moisture (kg water/kg dry solid) as if it were "wet-basis" mass fraction (kg water/kg total).
  - Forgetting that recycle streams leave the separator with the same composition as the mother liquor/exit stream.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Mass Balances Without Reaction](https://ocw.mit.edu)
- [Engineering LibreTexts — Material Balances](https://eng.libretexts.org)
- [NPTEL — Material Balance in Multi-Unit Processes](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Process Calculations](https://ndl.iitkgp.ac.in)
