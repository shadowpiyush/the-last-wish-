# Functional Areas I: Operations, Quality and Marketing

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NHS-201` — Industrial Economics & Management
> - **Unit:** Unit 4 — Functional Areas of Management I
> - **Topic:** Operations & plant layout, Inventory EOQ/ROP/ABC, Quality control (control charts, TQM, Six Sigma), Marketing mix (4Ps) & PLC
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Operations management transforms inputs into goods/services while balancing cost, speed, quality, and flexibility. Plant layout aligns physically with volume-variety trade-offs: **product layout** (assembly lines for high-volume standard items), **process layout** (functional job shops for low-volume custom items), and **cellular layout** (grouped families combining both advantages).

Inventory protects flow against uncertainty but ties up working capital. The **Economic Order Quantity (EOQ)** model balances **ordering costs** (falling as lot size $Q$ grows) against **holding costs** (rising linearly with $Q$), hitting its optimum exactly where the two annual costs cross. **ABC analysis** directs tightest managerial control to **A-items** (roughly 10–20% of SKUs representing 70–80% of annual consumption value).

Quality control shifts focus from end-of-line inspection to statistical prevention (**SPC control charts**, **TQM**, **Six Sigma DMAIC**). On the revenue side, **Marketing** translates technical capability into customer value using the **4Ps** (**Product, Price, Place, Promotion**), adapting strategy across the **Product Life Cycle (PLC)**: Introduction → Growth → Maturity → Decline.

```mermaid
flowchart LR
    A["Operations & Market Value Chain"] --> B["Plant Layout: Product / Process / Cellular"]
    B --> C["Inventory: ABC + EOQ + Reorder Point"]
    C --> D["Quality: SPC Charts, TQM, Six Sigma (DMAIC)"]
    D --> E["Marketing 4Ps: Product, Price, Place, Promotion"]
```

| Inventory Class (ABC) | % of SKUs | % of Annual Value | Control Policy |
| :--- | :--- | :--- | :--- |
| **A-Items** | ~10–20% | ~70–80% | Tight control, frequent reviews, exact EOQ |
| **B-Items** | ~30% | ~15–20% | Moderate control, periodic reviews |
| **C-Items** | ~50–60% | ~5–10% | Loose control, bulk orders / two-bin system |

---

## 2. Standard Formulas, Models & Code

- **Basic EOQ Model** (annual demand $D$, ordering cost/order $S$, holding cost/unit/year $H$):
  $$Q^* = \text{EOQ} = \sqrt{\frac{2DS}{H}}, \qquad N^* = \frac{D}{Q^*}, \qquad T^* = \frac{Q^*}{D}$$
  $$\text{Total Annual Relevant Cost} = \frac{D}{Q}S + \frac{Q}{2}H \quad \big(\text{at } Q^*:\; \text{Ordering} = \text{Holding} = \sqrt{\tfrac{1}{2}DSH}\text{ each}\big)$$
- **Reorder Point (ROP)** with daily demand $d$, lead time $L$, safety stock $SS$:
  $$\text{ROP} = d \cdot L + SS, \qquad SS = z \cdot \sigma_L$$
- **SPC Control Limits (3-sigma):**
  $$\bar{X}\text{-chart: } \bar{\bar{X}} \pm A_2 \bar{R}, \qquad R\text{-chart: } UCL = D_4 \bar{R},\; LCL = D_3 \bar{R}$$
  $$p\text{-chart (fraction defective): } \bar{p} \pm 3\sqrt{\frac{\bar{p}(1-\bar{p})}{n}}$$
- **Process Capability Indices** (specs $USL, LSL$; spread $\sigma$):
  $$C_p = \frac{USL - LSL}{6\sigma}, \qquad C_{pk} = \min\!\left(\frac{USL - \mu}{3\sigma},\; \frac{\mu - LSL}{3\sigma}\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — EOQ, Order Count & Total Cost
A factory uses $D = 12{,}000$ bearings/year. Ordering cost $S = ₹600$/order; holding cost $H = ₹20$/bearing/year. Lead time $L = 6$ days (300 working days/year), safety stock $= 100$ units.

1. Optimal order size:
   $$Q^* = \sqrt{\frac{2(12{,}000)(600)}{20}} = \sqrt{7{,}20{,}000} \approx 849\text{ units}$$
2. Orders per year: $N^* = 12{,}000 / 849 \approx 14.1$ orders (~every 21.2 working days).
3. Minimum annual inventory cost (ordering + holding): $\sqrt{2DSH} = \sqrt{2(12{,}000)(600)(20)} \approx ₹16{,}971$/year (note: annual ordering ≈ ₹8,485 and holding ≈ ₹8,485).
4. Reorder point: $d = 12{,}000/300 = 40$ units/day $\implies \text{ROP} = 40(6) + 100 = 340$ units.

### Worked Example 2 — $p$-Chart Limits for Defect Monitoring
Across 20 shifts inspecting $n = 200$ units each, mean defect fraction is $\bar{p} = 0.04$.

1. Standard error: $\sigma_p = \sqrt{\dfrac{0.04(0.96)}{200}} = \sqrt{0.000192} = 0.01386$.
2. $UCL = 0.04 + 3(0.01386) = 0.0816$ ($8.16\%$).
3. $LCL = \max\!\big(0,\; 0.04 - 3(0.01386)\big) = \max(0, -0.0016) = 0$.
   Any shift recording $>16$ defectives out of 200 ($>8\%$) signals an **assignable cause** requiring investigation.

### Practice Questions
1. If demand $D$ quadruples while $S$ and $H$ stay fixed, by what factor do EOQ and total relevant inventory cost change?
2. A shaft has $USL = 50.06\text{ mm}$, $LSL = 49.94\text{ mm}$, process mean $\mu = 50.02\text{ mm}$, and $\sigma = 0.015\text{ mm}$. Compute $C_p$ and $C_{pk}$ and interpret centering.
3. Map **price skimming** vs. **penetration pricing** to suitable products and PLC stages.
4. Explain the five phases of **Six Sigma DMAIC** and contrast *common-cause* vs. *special-cause* variation.

---

## 4. Quick Revision Summary

- At $Q = \text{EOQ}$, **annual ordering cost exactly equals annual holding cost**—use this identity as an instant arithmetic check on exams!
- Note the total relevant cost formula is $\sqrt{2DSH}$ (sum of ordering + holding, since each is $\frac{1}{2}\sqrt{2DSH}$).
- Always clamp $LCL$ of a $p$-chart or $c$-chart at **zero**; negative defect rates are meaningless.
- $C_p$ measures potential spread only; **$C_{pk}$ measures actual capability including off-center mean shift** ($C_{pk} \le C_p$ always).
- Do not confuse **ABC** (consumption *value*) with **VED** (Vital, Essential, Desirable — *criticality* to operations, vital for spare parts).

---

## 5. References & Further Reading

- OpenStax, *Principles of Marketing*: https://openstax.org/details/books/principles-marketing
- MIT OpenCourseWare, *15.761 Introduction to Operations Management*: https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/
- NPTEL, *Operations & Quality Management*: https://nptel.ac.in/
- SWAYAM, *Marketing & Operations Management*: https://swayam.gov.in/
