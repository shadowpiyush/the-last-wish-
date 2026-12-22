# Food Chemistry and Nutrition

> **Course Metadata**
> - **Program:** B.Tech — Food Technology (`FT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `FT-201` — Food Chemistry & Nutrition
> - **Unit:** Unit 1 — Core Primer Food Chemistry and Nutrition
> - **Topic:** Water activity ($a_w$), Maillard reaction, macronutrients, lipid rancidity, vitamins & minerals
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Food stability, texture, flavor, and nutritional density hinge on water binding and macronutrient chemistry. Total moisture content poorly predicts spoilage; instead, **water activity ($a_w$)** measures water *available* for microbial growth and chemical reactions. Below $a_w = 0.85$ most pathogenic bacteria halt, below $0.60$ virtually all microbes stop, though lipid oxidation rebounds at ultra-low $a_w < 0.25$ due to loss of protective water monolayers.

```mermaid
flowchart LR
    S["Reducing Sugar (C=O) + Amino Acid (-NH2)"] --> B["Schiff Base & Amadori Compound"]
    B --> M["Strecker Degradation / Melanoidins"]
    M --> F["Roasted Flavor & Golden-Brown Color"]
```

Non-enzymatic **Maillard browning** occurs between reducing sugars and free amino groups (favored at $a_w$ $0.6$–$0.7$, elevated pH, and cooking heat), creating desirable crusts in bread/coffee but reducing bioavailable lysine (and generating acrylamide in over-fried starches). **Caramelization** requires only sugar at high heat (>160°C), whereas **enzymatic browning** relies on polyphenol oxidase (PPO) oxidizing phenolics in cut fruits.

| Lipid Deterioration | Trigger | Primary Product / Effect | Prevention |
| :--- | :--- | :--- | :--- |
| Hydrolytic rancidity | Lipase + moisture | Free fatty acids (soapy/off-odor) | Blanching, low $a_w$, refrigeration |
| Oxidative rancidity | $\text{O}_2$, light, $\text{Fe}^{2+}$/$\text{Cu}^{2+}$ | Hydroperoxides $\to$ volatile aldehydes | Antioxidants (BHT, tocopherols), $\text{N}_2$ flush |

Micronutrients split into **fat-soluble vitamins (A, D, E, K)** stored in liver/adipose tissues and **water-soluble vitamins (B-complex, C)** that readily leach or oxidize during processing. Essential minerals include macrominerals (Ca, P, Mg, Na, K) and trace elements (Fe, Zn, I, Se).

## 2. Standard Formulas, Pathways & Relations

- **Water activity:**
  $$a_w = \frac{p}{p_0} = \frac{\text{ERH}}{100} \approx x_w = \frac{n_{\text{water}}}{n_{\text{water}} + n_{\text{solute}}}\quad (\text{ideal Raoult's law})$$
- **Atwater physiological fuel factors:**
  $$E\,(\text{kcal}) = 4(\text{protein, g}) + 4(\text{available carb, g}) + 9(\text{fat, g}) + 7(\text{alcohol, g})$$
- **Autoxidation radical chain:**
  $$\text{Initiation: } \text{RH}\to \text{R}^\bullet \qquad \text{Propagation: } \text{R}^\bullet + \text{O}_2 \to \text{ROO}^\bullet,\; \text{ROO}^\bullet + \text{RH}\to \text{ROOH} + \text{R}^\bullet$$
- **Peroxide value (PV):** $\text{PV} = \frac{(S-B)\times N \times 1000}{W}\text{ meq O}_2/\text{kg oil}$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Syrup Water Activity (Raoult Approximation)
A sugar syrup contains $180\text{ g}$ glucose ($M = 180\text{ g/mol}$) dissolved in $360\text{ g}$ water ($M = 18\text{ g/mol}$). Estimate $a_w$ and assess microbial risk.

**Solution:**
$$n_{\text{glucose}} = \frac{180}{180} = 1.0\text{ mol}, \qquad n_{\text{water}} = \frac{360}{18} = 20.0\text{ mol}$$
$$a_w \approx \frac{20.0}{20.0 + 1.0} = 0.952$$
At $a_w = 0.952$, most spoilage and pathogenic bacteria can still proliferate; preserving requires further concentration or thermal treatment.

### Worked Example 2 — Caloric Profile Using Atwater Factors
A 100 g nutrition bar contains 12 g protein, 50 g available carbohydrate, and 16 g fat. Compute total energy and percentage of calories from fat.

**Solution:**
$$E = (12 \times 4) + (50 \times 4) + (16 \times 9) = 48 + 200 + 144 = 392\text{ kcal}$$
$$\%\,\text{Fat calories} = \frac{144}{392} \times 100\% = 36.7\%$$

### Practice Questions
1. Explain why dried milk powder develops off-flavors via lipid oxidation even though microbial growth is completely arrested.
2. Contrast Maillard browning, caramelization, and enzymatic browning by substrates, pH optimum, and temperature needs.
3. Why is vitamin C (ascorbic acid) often used as an indicator of nutrient retention during thermal vegetable blanching?
4. Name one deficiency disease each for vitamin D, vitamin B1 (thiamine), iron, and iodine.

## 4. Quick Revision Summary

- Minimum $a_w$ thresholds: most bacteria $\ge 0.91$, *S. aureus* $\ge 0.86$ (aerobic), yeasts $\ge 0.88$, molds $\ge 0.80$, xerophilic molds/osmophilic yeasts $\sim 0.60$.
- Non-reducing sugars like sucrose do **not** initiate Maillard reactions unless inverted first.
- **Exam Pitfall:** Equating moisture content (%) with $a_w$—salt or sugar binds water strongly, lowering $a_w$ sharply even at high moisture.
- **Exam Pitfall:** Applying the 4 kcal/g carb factor to insoluble dietary fiber (contributes ~0–2 kcal/g depending on fermentation).

## 5. References & Further Reading

- [Chemistry LibreTexts — Food Chemistry Modules](https://chem.libretexts.org/)
- [OpenStax — Anatomy, Physiology & Nutrition Basics](https://openstax.org/books/anatomy-and-physiology-2e/pages/24-1-overview-of-metabolic-reactions)
- [NPTEL — Food Chemistry and Technology](https://nptel.ac.in/)
- [NCBI Bookshelf — Dietary Reference Intakes & Nutrients](https://www.ncbi.nlm.nih.gov/books/)
