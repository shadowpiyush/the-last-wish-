# Tannery Machinery & Chrome Liquor Lab

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NLT-207` — Leather Microscopy & Skin Pre-Tannages Lab
> - **Unit:** Unit 2 — Tannery Machinery and Chrome Liquors
> - **Topic:** Wet-end vessels (drums, paddles, mixers), mechanical machines (fleshing, splitting, shaving, sammying, staking, toggling, buffing), BCS lab analysis ($\text{Cr}_2\text{O}_3$, basicity, precipitation point)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Modern leather manufacturing pairs chemical wet processing in rotating vessels with high-precision mechanical machines that control thickness, flatness, moisture, softness, and surface finish.

**Wet-End Vessels:**
- *Drums:* Large wooden/PP/SS cylinders ($2\text{–}4\text{ m}$ dia.) fitted with internal shelves/pegs. Low float ($30\text{–}150\%$); intense mechanical pounding accelerates diffusion for soaking, liming, tanning, dyeing, and fatliquoring.
- *Paddles:* Open U-shaped vats with a rotating blade wheel. High float ($300\text{–}600\%$); gentle agitation ideal for delicate goat/sheep skins, furs, and hair-on stock.
- *Hide Mixers / Y-Mixers:* Concrete-mixer-style angled vessels allowing easy unloading and low-water soaking/liming.

**Mechanical Tannery Machines (Post-Beamhouse to Crust):**
- *Fleshing Machine:* Helical blunt/sharp knife cylinder strips hypodermis fat/muscle against a rubber bolster roll.
- *Band-Knife Splitting Machine:* Continuous razor-sharp endless steel belt slices wet-blue/limed hide horizontally into uniform **grain layer** + **corium split**.
- *Shaving Machine:* High-speed spiral bladed roller shaves flesh side to exact target thickness ($\pm 0.1\text{ mm}$).
- *Sammying (Squeezing) Machine:* Heavy hydraulic felt rollers wring free water ($\sim 75\% \to 50\text{–}55\%$) prior to splitting/shaving.
- *Vacuum Dryer / Toggling Frame:* Removes water rapidly under low-pressure heated platen (flat grain) or tensioned clips on perforated frames (area yield).
- *Staking / Buffing / Embossing:* Vibratory staking pins break fibre adhesions for softness; abrasive buffing creates suede/nubuck nap; hydraulic heated plates emboss artificial grain prints.

**`NLT-207` Chrome Liquor Lab:** Prepares BCS via acid-dichromate reduction and analyzes three key specs: (1) **$\text{Cr}_2\text{O}_3$ content** (oxidize $\text{Cr}^{3+} \to \text{CrO}_4^{2-}$ with $\text{H}_2\text{O}_2/\text{NaOH}$ or $\text{KMnO}_4$, acidify, titrate iodometrically with standard $\text{Na}_2\text{S}_2\text{O}_3$), (2) **Acidity / Schorlemmer Basicity** (hot NaOH titration to phenolphthalein endpoint), and (3) **Precipitation Point** (mL of $0.1\text{ N Na}_2\text{CO}_3$ causing permanent turbidity in $10\text{ mL}$ liquor — detects masking stability).

```mermaid
flowchart LR
    W["Drums / Paddles (Wet End)"] --> F["Fleshing & Sammying (50-55% H2O)"]
    F --> S["Band-Knife Splitting (Grain + Split)"]
    S --> SH["Shaving (Exact Thickness +/-0.1 mm)"]
    SH --> D["Vacuum / Toggle Drying"]
    D --> ST["Staking (Soften) -> Buffing / Embossing"]
```

| Machine | Processing Stage | Working Principle | Primary Spec / Defect Prevented |
| :--- | :--- | :--- | :--- |
| Drum | Wet-end (all) | Tumbling + shelf drop | Fast penetration, low float |
| Fleshing | Post-soak / Post-lime | Helical blade cylinder | Clean flesh; prevents knife gouges |
| Band-knife splitter | Post-lime / Wet-blue | Endless horizontal steel blade | Uniform grain & split recovery |
| Shaving | Wet-blue | Spiral razor blades + grinder | Final gauge ($\pm 0.1\text{ mm}$) |
| Vibration staking | Crust | Reciprocating blunt pin heads | Softness & break without tearing |

---

## 2. Standard Formulas & Governing Equations

- **Drum Peripheral Speed & Critical Speed Check:**
  $$v = \frac{\pi D N}{60}, \qquad N_{\text{crit}}\;(\text{rpm}) = \frac{42.3}{\sqrt{D\text{ (m)}}}$$
  Normal tanning operates well below $N_{\text{crit}}$ (typically $8\text{–}16\text{ rpm}$ depending on diameter $D$) so pelts cascade cleanly rather than centrifuging to the wall.
- **Iodometric $\text{Cr}_2\text{O}_3$ Estimation (`NLT-207`):**
  $$1\text{ mL of } 0.1\text{ N Na}_2\text{S}_2\text{O}_3 \equiv 0.002533\text{ g Cr}_2\text{O}_3$$
  $$\%\text{Cr}_2\text{O}_3\text{ (w/v)} = \frac{V_{\text{thio}} \times N_{\text{thio}} \times 25.33}{V_{\text{sample}} \times 10}$$
- **Schorlemmer Basicity (Direct Titration Formula):**
  $$\%B = \left(1 - \frac{V_{\text{NaOH}} \times N_{\text{NaOH}} \times 25.33}{\text{mg Cr}_2\text{O}_3\text{ in aliquot}}\right) \times 100\%$$
  (derived from $M_{\text{Cr}_2\text{O}_3}/6 = 152.0/6 = 25.33\text{ g eq}^{-1}$).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Drum Speed Selection
A wooden tanning drum has internal diameter $D = 3.0\text{ m}$. Calculate its critical speed $N_{\text{crit}}$ and verify whether operating at $12\text{ rpm}$ gives proper tumbling action.

**Solution:**
$$N_{\text{crit}} = \frac{42.3}{\sqrt{3.0}} = 24.4\text{ rpm}$$
Operating ratio: $12 / 24.4 = 49\%$. Since optimal leather drum rotation lies between $30\text{–}55\%$ of $N_{\text{crit}}$, $12\text{ rpm}$ gives brisk, uniform cascading without centrifuging.

### Worked Example 2 — Iodometric $\text{Cr}_2\text{O}_3$ Lab Calculation (`NLT-207`)
$5.0\text{ mL}$ of prepared BCS liquor is oxidized with $\text{Na}_2\text{O}_2$ / $\text{H}_2\text{O}_2$, excess peroxide boiled off, acidified with $\text{H}_2\text{SO}_4$, treated with $\text{KI}$, and titrated with $0.100\text{ N Na}_2\text{S}_2\text{O}_3$, consuming $26.4\text{ mL}$. Find $\text{g Cr}_2\text{O}_3$ per $100\text{ mL}$ liquor.

**Solution:**
- Mass $\text{Cr}_2\text{O}_3$ in $5.0\text{ mL} = 26.4 \times 0.100 \times 0.02533 = 0.06687\text{ g}$
- Concentration $= \dfrac{0.06687}{5.0} \times 100 = \mathbf{1.34\text{ g Cr}_2\text{O}_3 / 100\text{ mL}}$ ($13.4\text{ g/L}$).

### Practice Questions
1. Explain why excess **$\text{H}_2\text{O}_2$ must be completely boiled off** before adding $\text{KI}$ during iodometric $\text{Cr}_2\text{O}_3$ titration.
2. Differentiate **lime splitting** vs. **wet-blue splitting** in terms of dimensional accuracy, chemical savings, and hide handling.
3. Why does *wet-blue sammying* directly affect shaving machine blade life and final leather flatness?
4. Define **precipitation point (Flocculation/Procter number)** of a chrome liquor and explain how adding sodium formate changes it.

---

## 4. Quick Revision Summary

- **Safety interlock:** Fleshing, splitting, and shaving drums carry light-curtain guards and emergency kick-bars—never adjust blades during motion.
- **Equivalent weight recall:** $\text{Cr}_2\text{O}_3$ eq. wt. $= 152 / 6 = \mathbf{25.33\text{ g/eq}}$ (since $\text{Cr}^{3+} \leftrightarrow \text{Cr}^{6+}$ transfers $3e^-$ per Cr, $6e^-$ per $\text{Cr}_2\text{O}_3$).
- **Exam pitfalls:**
  - Confusing **sammying** (mechanical water removal) with **setting out** (smoothing grain creases and flattening).
  - Running **band-knife splitters** with dull gauge rollers or uneven moisture (produces wavy thickness).
  - Reading starch-iodine endpoint after standing too long (air re-oxidizes $\text{I}^-$ back to blue $\text{I}_2$).

---

## 5. References & Further Reading

- [BIS Standards — Methods of Chemical Testing of Chrome Tanning Salts](https://www.bis.gov.in)
- [NPTEL — Tannery Engineering & Leather Machinery](https://nptel.ac.in)
- [Chemistry LibreTexts — Iodometric Redox Titrations](https://chem.libretexts.org)
- [NDLI — Leather Lab Practical Manuals](https://ndl.iitkgp.ac.in)
