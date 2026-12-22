# Production and Operations Management (`NBA 202`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NBA-202` — Production and Operations Management
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Capacity planning, facility layout, EOQ inventory models, MRP, Lean, and Six Sigma
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Production and Operations Management (POM) converts inputs—raw materials, labour, energy, capital, and information—into goods or services that meet customer expectations on cost, quality, speed, and flexibility. Every operations system balances **efficiency** (minimizing unit cost and waste) against **responsiveness** (adapting rapidly to demand spikes or custom orders).

Key operational decisions cascade from long-term to daily horizons. **Capacity planning** sets the upper ceiling on output through design capacity (ideal maximum) versus effective capacity (realistic ceiling after planned maintenance, shifts, and setup breaks). **Facility layout** arranges workstations to minimize material movement and waiting: product layouts suit high-volume standardized lines, process layouts group similar machines for job-shop variety, fixed-position layouts serve immovable outputs like ships or bridges, and cellular layouts combine both worlds for families of similar parts. **Inventory control** balances holding cost against ordering and stockout costs using Economic Order Quantity (EOQ), while **Material Requirements Planning (MRP)** explodes a Master Production Schedule (MPS) against the Bill of Materials (BOM) and inventory records to calculate exact time-phased purchase and shop orders for dependent-demand items. Modern operations overlay **Lean** (removing the seven wastes—overproduction, waiting, transport, overprocessing, excess inventory, motion, and defects) and **Six Sigma** (reducing process variation through the DMAIC cycle to reach near-zero defects).

```mermaid
flowchart LR
    A["Customer Demand"] --> B["Aggregate Plan and MPS"]
    B --> C["Capacity Planning"]
    B --> D["MRP Explosion"]
    E["Bill of Materials (BOM)"] --> D
    F["Inventory Records"] --> D
    D --> G["Work Orders and Purchasing"]
    G --> H["Facility Execution"]
    H --> I["Lean Waste Removal and Six Sigma DMAIC"]
```

| Layout / Method | Demand Profile | Primary Strength | Key Trade-off |
| :--- | :--- | :--- | :--- |
| Product Layout | High volume, low variety | High throughput, low unit cost | Rigid, line stops if one station fails |
| Process Layout | Low volume, high variety | Flexible routing, shared skills | High work-in-process (WIP), complex scheduling |
| Cellular Layout | Medium volume, part families | Shorter travel, faster setups | Machine duplication across cells |
| EOQ Model | Independent, steady demand | Closed-form optimal batch size | Sensitive to lumpiness and lead-time spikes |
| MRP System | Dependent, discrete demand | Zero guesswork on component timing | Garbage-in/garbage-out if BOM is inaccurate |

---

## 2. Core Equations, Formulas & Frameworks

- **Capacity Utilization and Efficiency:**
  $$\text{Utilization} = \frac{\text{Actual Output}}{\text{Design Capacity}}, \qquad \text{Efficiency} = \frac{\text{Actual Output}}{\text{Effective Capacity}}$$
- **Break-Even Output ($Q_{\text{BE}}$):**
  $$Q_{\text{BE}} = \frac{F}{p - v}$$
  where $F$ is fixed cost, $p$ is selling price per unit, and $v$ is variable cost per unit.
- **Economic Order Quantity (EOQ) & Total Annual Inventory Cost:**
  $$\text{EOQ} = Q^* = \sqrt{\frac{2DS}{H}}, \qquad TC(Q) = \frac{D}{Q}S + \frac{Q}{2}H$$
  where $D$ is annual demand, $S$ is setup/ordering cost per order, and $H$ is annual holding cost per unit. At $Q^*$, annual ordering cost equals annual holding cost.
- **Reorder Point (ROP) with Safety Stock ($SS$):**
  $$\text{ROP} = d \cdot L + z\,\sigma_{dL}$$
  where $d$ is average daily demand, $L$ is lead time in days, $z$ is the service-level factor, and $\sigma_{dL}$ is demand standard deviation over lead time.
- **Six Sigma Quality Benchmark:** 3.4 defects per million opportunities (DPMO), governed by **DMAIC** (Define, Measure, Analyze, Improve, Control).

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — EOQ and Total Cost
A Kanpur pump distributor sells $D = 10{,}000$ valves per year. Each order costs $S = 800$ INR, and annual holding cost is $H = 40$ INR/unit. Compute EOQ, orders per year, and minimum relevant annual inventory cost.

1. $Q^* = \sqrt{\dfrac{2(10{,}000)(800)}{40}} = \sqrt{400{,}000} \approx 632.46 \approx 632$ units.
2. Orders per year $= D/Q^* = 10{,}000/632.46 \approx 15.8$ orders (roughly every 23 days on a 365-day calendar).
3. Ordering cost $= 15.81 \times 800 = 12{,}649$ INR; Holding cost $= (632.46/2) \times 40 = 12{,}649$ INR. Total relevant cost $\approx 25{,}298$ INR.

### Worked Example 2 — Capacity Metrics
A packaging line has a design capacity of 500 cartons/hour, effective capacity of 420 cartons/hour (after planned changeovers), and actual output of 378 cartons/hour.

1. Utilization $= 378/500 = 75.6\%$.
2. Efficiency $= 378/420 = 90.0\%$.
3. Interpretation: The plant runs very efficiently against achievable targets, so boosting output further requires reducing planned changeovers (e.g., via SMED) rather than blaming operators.

### Practice Questions
1. Differentiate between **push** (MRP) and **pull** (Kanban/JIT) production systems using two real-world industrial examples.
2. If daily demand averages 120 units with lead time 5 days and safety stock of 80 units, determine the Reorder Point.
3. Explain why Six Sigma insists on both **process centering** and **variance reduction** before claiming 3.4 DPMO capability.
4. A workshop has fixed costs of 300,000 INR, unit price of 500 INR, and variable cost of 300 INR. Calculate break-even volume and profit at 2,200 units.

---

## 4. Quick Revision Summary

- **Pitfall:** Confusing *design capacity* (engineering ceiling) with *effective capacity* (scheduled achievable output). Utilization always divides by design capacity; efficiency divides by effective capacity.
- **Pitfall:** Applying basic EOQ to dependent-demand assembly parts—use **MRP** instead so lot sizes synchronize with parent item builds.
- Remember the **square-root rule** in EOQ: if demand quadruples, EOQ only doubles.
- Memorize the seven Lean wastes with the mnemonic **TIMWOOD** (Transport, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects).
- In facility layout problems, check whether travel distance matrix calculations use *from-to flow × distance* across adjacent departments.

---

## 5. References & Further Reading

- OpenStax, *Principles of Management (Operations & Quality)*: https://openstax.org/details/books/principles-management
- MIT OpenCourseWare, *15.761 Introduction to Operations Management*: https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/
- NPTEL, *Operations Management*: https://nptel.ac.in/
- SWAYAM, *Production and Operations Management*: https://swayam.gov.in/
