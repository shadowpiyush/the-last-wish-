# Chemistry of Fats, Oils & Fatty Acids

> **Course Metadata**
> - **Program:** B.Tech — Oil Technology (`OT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `OT-201` — Chemistry of Fats, Oils & Fatty Acids
> - **Unit:** Unit 1 — Core Primer Chemistry of Fats Oils and Fatty Acids
> - **Topic:** Triglycerides, fatty acid structure, analytical values (IV/SV/AV/PV), polymorphism, autoxidation & antioxidants
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Natural fats and oils are primarily **triacylglycerols (triglycerides)**—esters formed when one glycerol molecule condenses with three fatty acid chains. Fats remain solid at room temperature (higher saturated fatty acid share), while oils stay liquid (higher unsaturation and *cis* bends that impede crystal packing).

| Fatty Acid Class | Representative Acid | Shorthand | Melting Point (°C) | Typical Source |
| :--- | :--- | :--- | :---: | :--- |
| Saturated | Palmitic / Stearic | C16:0 / C18:0 | 62.9 / 69.6 | Palm, tallow |
| Monounsaturated | Oleic (*cis*-9) | C18:1 | 13.4 | Olive, canola |
| Polyunsaturated (ω-6) | Linoleic (*cis*,*cis*-9,12) | C18:2 | −5.0 | Soybean, sunflower |
| Polyunsaturated (ω-3) | α-Linolenic | C18:3 | −11.0 | Linseed, flax |

**Polymorphism** describes how a single triglyceride packs into multiple crystal forms with different stabilities and melting points: $\alpha$ (hexagonal, least stable, rapid chill), $\beta'$ (orthorhombic, fine smooth texture ideal for margarine/shortenings), and $\beta$ (triclinic, largest crystals, highest melting point, causes graininess).

```mermaid
flowchart LR
    A["Initiation (RH -> R*)"] --> B["Propagation (R* + O2 -> ROO*)"]
    B --> C["Hydroperoxide (ROOH + R*)"]
    C --> B
    C --> D["Scission (Aldehydes, Ketones, Rancidity)"]
    E["Antioxidant (AH)"] -. "Quenches ROO*" .-> B
```

**Autoxidation** is a free-radical chain reaction accelerated by light, heat, and trace metals ($\text{Fe}^{2+}, \text{Cu}^{2+}$). Primary antioxidants (e.g., BHT, BHA, tocopherols) donate hydrogen to break the chain; synergists like citric acid chelate pro-oxidant metal ions.

---

## 2. Standard Formulas, Values & Process Specs

| Test / Index | Formula | Physical Meaning |
| :--- | :--- | :--- |
| **Iodine Value (IV)** | $\text{IV} = \dfrac{(B - S) \times N \times 12.69}{W}$ | Grams of $\text{I}_2$ absorbed per 100 g oil (degree of unsaturation) |
| **Saponification Value (SV)** | $\text{SV} = \dfrac{(B - S) \times N \times 56.1}{W}$ | mg KOH needed to saponify 1 g oil (inversely tracks mean chain length) |
| **Acid Value (AV)** | $\text{AV} = \dfrac{V \times N \times 56.1}{W}$ | mg KOH to neutralize free fatty acids (hydrolytic rancidity) |
| **Peroxide Value (PV)** | $\text{PV} = \dfrac{(S - B) \times N \times 1000}{W}$ | meq active oxygen per kg oil (early autoxidation) |

- **Ester Value (EV):** $\text{EV} = \text{SV} - \text{AV}$; mean triglyceride molar mass $M_{\text{avg}} \approx \dfrac{168300}{\text{SV}}\text{ g/mol}$.
- **Industrial IV Benchmarks:** Non-drying (coconut 8–10, palm 50–55); semi-drying (groundnut 85–100, soybean 120–140); drying (linseed 175–205).
- **Quality Target:** Refined edible oils typically maintain $\text{AV} \le 0.2\text{ mg KOH/g}$ and fresh $\text{PV} \le 2\text{ meq/kg}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Iodine Value (Wijs Method)
A $0.25\text{ g}$ palm oil sample requires $16.4\text{ mL}$ of $0.10\text{ N}$ $\text{Na}_2\text{S}_2\text{O}_3$; the blank consumes $26.8\text{ mL}$. Compute IV and classify the oil.

$$\text{IV} = \frac{(26.8 - 16.4) \times 0.10 \times 12.69}{0.25} = \frac{13.1976}{0.25} = 52.8\text{ g I}_2/100\text{ g}$$

This falls in the typical non-drying palm oil range (50–55).

### Worked Example 2 — SV, EV & Mean Molecular Weight
For $2.00\text{ g}$ soybean oil, $B = 28.5\text{ mL}$ and $S = 14.8\text{ mL}$ of $0.50\text{ N}$ HCl. Given $\text{AV} = 1.64\text{ mg KOH/g}$, find SV, EV, and $M_{\text{avg}}$.

$$\text{SV} = \frac{(28.5 - 14.8) \times 0.50 \times 56.1}{2.00} = 192.14\text{ mg KOH/g}$$
$$\text{EV} = 192.14 - 1.64 = 190.50\text{ mg KOH/g}$$
$$M_{\text{avg}} = \frac{3 \times 56.1 \times 1000}{192.14} = 875.9\text{ g/mol}$$

### Practice Questions
1. Explain why *trans*-oleic acid (elaidic, m.p. 44 °C) melts much higher than *cis*-oleic acid (13.4 °C).
2. A $5.00\text{ g}$ stored oil uses $3.2\text{ mL}$ of $0.01\text{ N}$ $\text{Na}_2\text{S}_2\text{O}_3$ against a $0.2\text{ mL}$ blank. Calculate PV.
3. Why does coconut oil show a much higher SV (~255) than mustard oil (~172)?
4. Distinguish hydrolytic rancidity from oxidative rancidity in terms of test indices (AV vs PV).

---

## 4. Quick Revision Summary

- **Higher IV** → more double bonds, lower melting point, lower oxidative stability.
- **Higher SV** → shorter fatty acid chains; **never** confuse SV with unsaturation.
- **Exam Pitfall:** In IV titration, blank ($B$) exceeds sample ($S$) because unreacted $\text{I}_2$ is measured; in PV titration, sample ($S$) exceeds blank ($B$).
- **Crystal Control:** Tempered $\beta'$ crystals prevent sandy fat bloom; $\alpha \to \beta' \to \beta$ is irreversible under isothermal storage.
- **Shelf Life:** Combine radical scavengers (tocopherol/TBHQ) with chelators (citric acid) and exclude light/air.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Lipids, Fats and Oils](https://chem.libretexts.org)
- [BIS Standards for Edible Oils & Test Methods (IS 548)](https://www.bis.gov.in)
- [NPTEL — Technology of Oils, Fats & Derivatives](https://nptel.ac.in)
- [National Digital Library of India — Oil Chemistry Modules](https://ndl.iitkgp.ac.in)
