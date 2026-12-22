# Oil Refining, Hydrogenation & By-products

> **Course Metadata**
> - **Program:** B.Tech — Oil Technology (`OT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `OT-301` — Oil Refining, Hydrogenation & By-products
> - **Unit:** Unit 1 — Core Primer Oil Refining Hydrogenation and By-Products
> - **Topic:** Degumming, neutralization, bleaching, deodorization, catalytic hydrogenation, interesterification & by-products
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Crude vegetable oils contain gums (phosphatides), free fatty acids (FFA), pigments, trace metals, and volatile odorants that impair flavor, smoke point, and shelf life. **Chemical (alkali) refining** follows four core stages; **physical refining** skips alkali neutralization and strips FFA during steam deodorization.

```mermaid
flowchart LR
    A["Crude Oil"] --> B["Degumming (Hydratable + Non-hydratable Gums)"]
    B --> C["Neutralization (NaOH -> Soapstock)"]
    C --> D["Bleaching (Activated Clay, Vacuum)"]
    D --> E["Deodorization (Steam Stripping, High Vacuum)"]
    E --> F["RBD Oil"]
```

| Unit Operation | Impurity Removed | Core Mechanism / Operating Media |
| :--- | :--- | :--- |
| **Degumming** | Phospholipids (lecithin) | Hot water (hydratable); phosphoric/citric acid (non-hydratable) |
| **Neutralization** | FFA, residual gums | Dilute $\text{NaOH}$ forms separable soapstock |
| **Bleaching** | Chlorophyll, carotenoids, soaps | Acid-activated bleaching earth ± activated carbon |
| **Deodorization** | Aldehydes, ketones, FFA | Superheated steam distillation under vacuum |

**Catalytic hydrogenation** adds $\text{H}_2$ across double bonds using supported nickel (Ni) catalyst to raise melting point and oxidative stability. Side isomerization converts *cis* bonds to unhealthy ***trans* fatty acids (TFAs)**—especially under high temperature, low $\text{H}_2$ pressure, and poor agitation. To minimize TFAs, processors adopt low-temperature/high-pressure conditions, fully hydrogenate to hardstock, or switch to **interesterification** (chemical via sodium methoxide or enzymatic via sn-1,3 specific lipases), which rearranges fatty acids on the glycerol backbone with zero *trans* formation.

**Value-Added By-products:** Soapstock yields acid oil and distilled fatty acids; saponification/splitting generates **glycerol**; transesterification with methanol produces **biodiesel (FAME)** plus crude glycerol.

---

## 2. Standard Formulas, Values & Process Specs

| Stage / Parameter | Typical Industrial Spec | Formula / Relation |
| :--- | :--- | :--- |
| **Degumming** | 70–85 °C; 0.05–0.2% $\text{H}_3\text{PO}_4$ | Target residual $\text{P} < 5\text{ ppm}$ (physical refining) |
| **Neutralization** | 65–85 °C; 10–20% excess NaOH | $\text{NaOH}_{\text{theo}} = m_{\text{oil}} \cdot \frac{\% \text{FFA}}{100} \cdot \frac{40}{282}$ |
| **Bleaching** | 95–110 °C; 50–80 mbar; 0.5–2% earth | Contact time 20–30 min |
| **Deodorization** | 230–260 °C; 2–5 mbar; 1–3% steam | Smoke point $\ge 230\ ^\circ\text{C}$ |
| **Hydrogenation** | 140–200 °C; 1–5 bar $\text{H}_2$; 0.05–0.2% Ni | $\text{H}_2 \approx 0.883\text{ Nm}^3\text{ per tonne per }\Delta\text{IV}$ |

- **Refining Loss (Wesson/Cup):** $\text{RL} = \frac{m_{\text{crude}} - m_{\text{refined}}}{m_{\text{crude}}} \times 100\%$.
- **Selectivity Ratio ($S_{\text{ln}}$):** Ratio of rate constants $k_{\text{linoleic} \to \text{oleic}} / k_{\text{oleic} \to \text{stearic}}$; high selectivity improves spreadability but raises TFA risk unless carefully balanced.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Alkali Charge for Neutralization
Compute the mass of 10% w/w $\text{NaOH}$ lye needed to neutralize $1000\text{ kg}$ crude oil containing $2.4\%$ FFA (as oleic acid, $M = 282\text{ g/mol}$) with 15% excess alkali.

$$\text{FFA mass} = 1000 \times 0.024 = 24.0\text{ kg}$$
$$\text{Pure NaOH}_{\text{theo}} = 24.0 \times \frac{40}{282} = 3.404\text{ kg}$$
$$\text{With 15\% excess} = 3.404 \times 1.15 = 3.915\text{ kg}$$
$$\text{10\% Lye required} = \frac{3.915}{0.10} = 39.15\text{ kg}$$

### Worked Example 2 — Hydrogen Gas Requirement
Estimate the mass and STP volume of $\text{H}_2$ to drop $1000\text{ kg}$ soybean oil from $\text{IV}_1 = 130$ to $\text{IV}_2 = 80$.

$$\Delta\text{IV} = 50\text{ g I}_2/100\text{ g} \implies \text{I}_2\text{ equivalent} = 500\text{ kg}$$
$$n_{\text{H}_2} = n_{\text{I}_2} = \frac{500000}{253.8} = 1970.1\text{ mol}$$
$$m_{\text{H}_2} = 1970.1 \times 2.016 = 3.97\text{ kg}, \qquad V_{\text{STP}} = 1970.1 \times 22.414 = 44.16\text{ Nm}^3$$

### Practice Questions
1. Why must phosphorus be dropped below 5 ppm before physical refining?
2. State two operational changes during hydrogenation that lower *trans*-fat formation.
3. Contrast chemical versus enzymatic interesterification in terms of regioselectivity.
4. Write the balanced transesterification equation converting a triglyceride with methanol into biodiesel and glycerol.

---

## 4. Quick Revision Summary

- **Order Matters:** Always degum before bleaching/deodorizing; gums foul bleaching clay and darken oil under vacuum heat.
- **TFA Control Rule:** High pressure + low temperature + fresh active catalyst suppress *cis-trans* isomerization.
- **Exam Pitfall:** Physical refining saves soapstock disposal and boosts yield, but fails for high-phosphatide oils like crude cottonseed without deep degumming.
- **By-product Loop:** Acidulation of soapstock recovers acid oil for soapmaking; FAME plants generate ~10 wt% crude glycerol relative to biodiesel.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Chemical Process Separations](https://eng.libretexts.org)
- [NPTEL — Processing of Edible Oils & Hydrogenation](https://nptel.ac.in)
- [BIS Standards — Refined Edible Oils & Vanaspati Specifications](https://www.bis.gov.in)
- [National Digital Library of India — Oil Refining Notes](https://ndl.iitkgp.ac.in)
