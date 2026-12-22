# Carpentry: Timber, Tools, Joints, and Workshop Safety

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 1 — Carpentry
> - **Topic:** Timber seasoning and defects, hand tools, woodworking joints, workshop safety
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Carpentry shapes seasoned timber into frames, boxes, and foundry patterns using layout, cutting, planing, and interlocking joints. Wood is **anisotropic** and **hygroscopic**: strength peaks along the grain, while tangential shrinkage is roughly double radial shrinkage as moisture drops.

**Seasoning** reduces sap moisture (10–12% indoor joinery; 14–16% exterior): **natural (air) seasoning** stacks spaced planks under shade (6–24 months, low cost); **kiln seasoning** uses controlled heat, humidity, and airflow (1–3 weeks, uniform, risk of case hardening if rushed). Common **defects** include natural flaws (knots, heart/cup/star shakes, twisted grain), fungal rot (dry/wet), insect borers, and seasoning distortion (bow, cup, twist, spring, end checks, honeycombing).

```mermaid
flowchart LR
    A["Seasoned Timber"] --> B["Mark & Check<br/>(Try square, marking gauge)"]
    B --> C["Saw & Plane<br/>(Rip/tenon saw, jack plane)"]
    C --> D["Bore & Chisel<br/>(Brace, firmer/mortise chisel)"]
    D --> E["Joint & Clamp<br/>(Mallet, G-clamp, glue)"]
```

- **Marking/Measuring:** Steel rule, try square (90°), bevel square, marking gauge, mortise gauge.
- **Cutting/Planing:** Rip saw (along grain), crosscut saw (across grain), tenon saw (stiff spine for joints), coping saw (curves); jack, trying, smoothing, and rebate planes.
- **Boring/Striking:** Gimlet, ratchet brace with auger bits, wooden mallet (for chisels), claw hammer (nails only).
- **Joints:** **Mortise-and-tenon** (door frames, resists racking); **dovetail** (drawers, resists pull-out tension); **lap/halving** (light cross-frames); **bridle** (T/corner joints with wide glue area).

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Moisture Content (Oven-Dry Basis):**

$$MC(\%) = \frac{W_{\text{initial}} - W_{\text{oven-dry}}}{W_{\text{oven-dry}}} \times 100$$

**Directional Shrinkage Estimate:** $\Delta L = L_0 \cdot \alpha \cdot (\Delta MC / 100)$, where $\alpha$ is the tangential or radial coefficient.

**Joint Workflow:** Plane a true **face side** and **face edge** → mark shoulders with a try square and knife → set mortise gauge to tenon thickness $t \approx T/3$ → saw on the **waste side** of knife lines → chop mortises halfway from each face to avoid tear-out → test-fit without forcing.

**Safety:** Clamp work rigidly; push chisels *away* from hands/body; never strike wooden chisel handles with steel hammers; keep sawdust cleared; tie loose sleeves near rotating wood lathes.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Timber Moisture Content
A teak block weighs 460 g initially and 385 g after oven drying at 103 °C. Find its moisture content and indoor suitability.

$$MC = \frac{460 - 385}{385} \times 100 = 19.48\%$$

Above the 10–12% indoor target, the timber needs further seasoning to avoid post-assembly shrinkage and loose joints.

### Worked Example 2 — Mortise-and-Tenon Sizing
For a 75 mm × 36 mm frame rail and stile:
- Tenon thickness: $t = T/3 = 36/3 = 12\text{ mm}$ (matches a 12 mm mortise chisel).
- Cheeks per side: $(36 - 12)/2 = 12\text{ mm}$.
- Practical tenon width: ~55 mm (leaving a 20 mm corner haunch/shoulder); blind length ~50–55 mm.

### Practice Questions
1. Compare tooth geometry of a rip saw and a crosscut saw.
2. Why do flat-sawn planks cup away from the heart while drying?
3. Contrast a dovetail joint with a bridle joint under tensile pull-out.
4. State why a wooden mallet replaces a steel hammer during chisel work.

---

## 4. Quick Revision Summary

- Always establish **face side** and **face edge** before layout.
- **Rip** = along grain; **crosscut** = across grain; **tenon saw** = precision cheeks.
- **Dovetail** resists tension; **mortise-tenon** resists racking; **lap** suits light frames.
- **Pitfalls:** Dividing by *initial* wet weight instead of *oven-dry* weight in MC; confusing seasoning checks with growth shakes.

---

## 5. References & Further Reading

- BIS (IS 1141 — Timber Seasoning): https://www.bis.gov.in
- NPTEL Workshop Technology: https://nptel.ac.in
- NDLI Engineering Resources: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Carpentry References: https://search.worldcat.org
